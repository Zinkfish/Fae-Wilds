// priority: 20
global.wanderingStock = {}

// The four wandering merchants share this stock builder. Edit their individual configs.
const $TradeCost = Java.loadClass('net.minecraft.world.item.trading.ItemCost')
const $WanderingOffer = Java.loadClass('net.minecraft.world.item.trading.MerchantOffer')
const $OptionalCost = Java.loadClass('java.util.Optional')

function tradeStack(id, count) {
  if (!id || id == 'minecraft:air' || !Item.exists(id)) throw new Error('Unknown item ' + id)
  let stack = Item.of(id)
  if (!Number.isInteger(count) || count < 1 || count > stack.getMaxStackSize()) {
    throw new Error('Invalid quantity for ' + id + ' (' + count + ')')
  }
  return Item.of(id, count)
}

function tradePayment(currency, cost) {
  let stack = tradeStack(currency, cost)
  return new $TradeCost(stack.getItem(), cost)
}

function buildOffer(trade, pool, random) {
  let price = trade.cost
  if (trade.maxCost != null) {
    if (!Number.isInteger(trade.maxCost) || trade.maxCost < price) throw new Error('Invalid price range')
    tradeStack(trade.currency, trade.maxCost)
    price += random.nextInt(trade.maxCost - price + 1)
  }
  let payment = tradePayment(trade.currency, price)
  let extra = null
  if (trade.secondCurrency != null || trade.secondCost != null) {
    extra = tradePayment(trade.secondCurrency, trade.secondCost)
  }
  let result = tradeStack(trade.result, trade.count)
  // Quark stores the destination and tint on the quill. A plain item has no target.
  if (trade.result == 'quark:pathfinders_quill' && trade.biome) {
    let Quill = Java.loadClass('org.violetmoon.quark.content.tools.item.PathfindersQuillItem')
    result = Quill.forBiome(trade.biome, trade.color)
    result.setCount(trade.count)
  }
  if (!Number.isInteger(trade.maxUses) || trade.maxUses < 1 || trade.maxUses > 2147483647) {
    throw new Error('Invalid maxUses for ' + trade.result)
  }

  let xp = trade.xp == null ? pool.xp : trade.xp
  let multiplier = trade.multiplier == null ? pool.multiplier : trade.multiplier
  return new $WanderingOffer(payment, $OptionalCost.ofNullable(extra), result, 0, trade.maxUses, xp, multiplier, 0)
}

function selectOffers(merchant, pool, groups) {
  let eligible = pool.trades.filter(trade => {
    if (trade.enabled === false) return false
    if (!trade.start) return true
    let Seasons = Java.loadClass('com.teamtea.eclipticseasons.api.EclipticSeasonsApi')
    let Term = Java.loadClass('com.teamtea.eclipticseasons.api.constant.solar.SolarTerm')
    let today = Seasons.getInstance().getSolarTerm(merchant.level)
    return today.isInTerms(Term.valueOf(trade.start), Term.valueOf(trade.end))
  })

  // A group gets one chance per draw, regardless of how many payment options it has.
  // Keep the first eligible row's position when the pool uses file order.
  let choices = []
  let byGroup = new Map()
  eligible.forEach(trade => {
    let group = trade.stockGroup
    if (group && byGroup.has(group)) {
      byGroup.get(group).push(trade)
      return
    }
    let choice = [trade]
    choices.push(choice)
    if (group) byGroup.set(group, choice)
  })

  let picks = pool.picks
  if (!Number.isInteger(picks) || picks < 0) throw new Error('Invalid number of picks')
  let count = picks || choices.length
  let stock = []
  for (let i = 0; i < count && choices.length; i++) {
    let index = pool.randomize ? merchant.getRandom().nextInt(choices.length) : 0
    choices[index].forEach(trade => {
      stock.push(buildOffer(trade, pool, merchant.getRandom()))
      groups.push(trade.stockGroup || '')
    })
    if (!pool.allowRepeats || !pool.randomize || !picks) choices.splice(index, 1)
  }
  return stock
}

// Remember the groups that actually rolled. The offers themselves hold the use counts.
// Weak keys let discarded merchants and old Ribbit rolls be collected.
const $StockMenu = Java.loadClass('net.minecraft.world.inventory.MerchantMenu')
const sharedOffers = new (Java.loadClass('java.util.WeakHashMap'))()
const GROUPS_KEY = 'FaeWildsStockGroups'

function validateStockGroups(pools) {
  let limits = new Map()
  pools.forEach(pool => pool.trades.forEach(trade => {
    if (trade.enabled === false || trade.stockGroup == null) return
    let group = trade.stockGroup
    if (typeof group != 'string' || !group.trim()) throw new Error('stockGroup needs a name')
    if (limits.has(group) && limits.get(group) != trade.maxUses) {
      throw new Error('All offers in stockGroup ' + group + ' must have the same maxUses')
    }
    limits.set(group, trade.maxUses)
  }))
}

// Include the price and result so a removed offer cannot shift its group onto another row.
function offerKey(offer) {
  let key = [offer.getMaxUses()]
  for (let stack of [offer.getBaseCostA(), offer.getCostB(), offer.getResult()]) {
    key.push(String(stack.id), stack.getCount())
  }
  return key.join('|')
}

function rememberGroups(merchant, stock, groups) {
  let saved = []
  groups.forEach((group, index) => {
    if (!group) return
    sharedOffers.put(stock[index], group)
    saved.push({ index: index, key: offerKey(stock[index]), group: group })
  })
  if (saved.length) merchant.persistentData.putString(GROUPS_KEY, JSON.stringify(saved))
  else merchant.persistentData.remove(GROUPS_KEY)
}

function restoreGroups(merchant) {
  let saved = merchant.persistentData.getString(GROUPS_KEY)
  if (!saved) return
  let offers = merchant.getOffers()
  JSON.parse(saved).forEach(row => {
    if (row.index >= offers.size()) return
    let offer = offers.get(row.index)
    if (offerKey(offer) == row.key) sharedOffers.put(offer, row.group)
  })
}

// All four merchants award this stat after taking payment, before the next shift-click sale.
// The Ribbit skips the villager trade event. Only inspect the buyer's current merchant menu.
NativeEvents.onEvent('highest', 'net.neoforged.neoforge.event.StatAwardEvent', event => {
  if (sharedOffers.isEmpty() || String(event.getStat().getValue()) != 'minecraft:traded_with_villager') return
  let player = event.getEntity()
  let menu = player.containerMenu
  if (player.level.isClientSide() || !(menu instanceof $StockMenu)) return

  let offers = menu.getOffers()
  let used = new Map()
  offers.forEach(offer => {
    let group = sharedOffers.get(offer)
    if (group) used.set(group, Math.max(used.get(group) || 0, offer.getUses()))
  })

  let changed = false
  offers.forEach(offer => {
    let group = sharedOffers.get(offer)
    if (group && offer.getUses() < used.get(group)) {
      offer.increaseUses()
      changed = true
    }
  })
  if (changed) {
    player.sendMerchantOffers(menu.containerId, offers, menu.getTraderLevel(),
      menu.getTraderXp(), menu.showProgressBar(), menu.canRestock())
  }
})

function setWanderingStock(merchant, config) {
  try {
    // Prepare the entire roll first so bad entries leave the original offers intact.
    let extra = config.extraPools || []
    if (!Array.isArray(extra) || extra.length > 4) throw new Error('Expected up to four extra pools')
    let pools = [config.customTrades].concat(config.normalTrades,
      extra.filter(pool => pool.enabled !== false), [config.guaranteedTrades])
    validateStockGroups(pools)
    let groups = []
    let stock = []
    pools.forEach(pool => {
      stock = stock.concat(selectOffers(merchant, pool, groups))
    })
    // If every list is empty or disabled, leave the merchant's original offers alone.
    if (!stock.length) return
    if (stock.length > 255) throw new Error('Expected at most 255 offers')
    let offers = merchant.getOffers()
    rememberGroups(merchant, stock, groups)
    offers.clear()
    stock.forEach(offer => offers.add(offer))
    merchant.persistentData.putBoolean('FaeWildsStock', true)
  } catch (error) {
    console.error('[Wandering trades] ' + merchant.type + ' - ' + error)
  }
}

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract', event => {
  if (event.getLevel().isClientSide()) return
  let merchant = event.getTarget()
  let config = global.wanderingStock[merchant.type]
  if (!config || !config.enabled || merchant.getTradingPlayer()) return

  // The Ribbit charges a shard and replaces its list. Wait for that payment to succeed.
  let player = event.getEntity()
  if (merchant.type == 'wandering_ribbit:wandering_ribbit' &&
      player.isCrouching() && player.getMainHandItem().id == 'minecraft:amethyst_shard') {
    let previous = merchant.getOffers()
    player.server.scheduleInTicks(1, () => {
      if (!merchant.isRemoved() && merchant.getOffers() !== previous) setWanderingStock(merchant, config)
    })
    return
  }

  // Never restock on reopen, including merchants saved before these configs were installed.
  if (merchant.persistentData.getBoolean('FaeWildsStock')) {
    restoreGroups(merchant)
    return
  }
  let offers = merchant.getOffers()
  for (let i = 0; i < offers.size(); i++) {
    if (offers.get(i).getUses() > 0) return
  }
  setWanderingStock(merchant, config)
})
