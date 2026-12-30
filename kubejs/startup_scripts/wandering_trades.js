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

function selectOffers(merchant, pool) {
  let choices = pool.trades.filter(trade => {
    if (trade.enabled === false) return false
    if (!trade.start) return true
    let Seasons = Java.loadClass('com.teamtea.eclipticseasons.api.EclipticSeasonsApi')
    let Term = Java.loadClass('com.teamtea.eclipticseasons.api.constant.solar.SolarTerm')
    let today = Seasons.getInstance().getSolarTerm(merchant.level)
    return today.isInTerms(Term.valueOf(trade.start), Term.valueOf(trade.end))
  })
  let picks = pool.picks
  if (!Number.isInteger(picks) || picks < 0) throw new Error('Invalid number of picks')
  let count = picks || choices.length
  let stock = []
  for (let i = 0; i < count && choices.length; i++) {
    let index = pool.randomize ? merchant.getRandom().nextInt(choices.length) : 0
    stock.push(buildOffer(choices[index], pool, merchant.getRandom()))
    if (!pool.allowRepeats || !pool.randomize || !picks) choices.splice(index, 1)
  }
  return stock
}

function setWanderingStock(merchant, config) {
  try {
    // Prepare the entire roll first so bad entries leave the original offers intact.
    let stock = selectOffers(merchant, config.customTrades)
    config.normalTrades.forEach(pool => {
      stock = stock.concat(selectOffers(merchant, pool))
    })
    stock = stock.concat(selectOffers(merchant, config.guaranteedTrades))
    if (!stock.length || stock.length > 255) throw new Error('Expected 1 to 255 offers')
    let offers = merchant.getOffers()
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
  if (merchant.persistentData.getBoolean('FaeWildsStock')) return
  let offers = merchant.getOffers()
  for (let i = 0; i < offers.size(); i++) {
    if (offers.get(i).getUses() > 0) return
  }
  setWanderingStock(merchant, config)
})
