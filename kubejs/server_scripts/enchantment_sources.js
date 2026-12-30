// Minecraft, Immersive Enchanting, BetterEnd, Combat Roll, Fantasy Armor
// Apply source and equipment rules, then catch restricted enchantments on incoming stacks.
const RESTRICTED = global.blockedEnchantments

ServerEvents.tags('enchantment', event => {
  let exclusions = {}
  function exclude(tag, id) {
    if (!exclusions[tag]) exclusions[tag] = []
    exclusions[tag].push(id)
  }

  // Keep loot and trade pools populated. Their rewards are checked after the roll.
  RESTRICTED.forEach(id => {
    exclude('minecraft:in_enchanting_table', id)
    exclude('quark:pickarang_enchantments', id)
  })
  Object.keys(global.faeCompatibility).forEach(group => {
    exclude('minecraft:exclusive_set/' + group, global.faeCompatibility[group])
  })
  Object.keys(global.faeSourceExceptions).forEach(id => {
    global.faeSourceExceptions[id].forEach(source => exclude('minecraft:' + source, id))
  })

  // A direct removal misses entries inherited through another tag.
  Object.keys(exclusions).forEach(tag => {
    let pool = event.get(tag)
    let entries = pool.getObjectIds()
    pool.removeAll()
    entries.forEach(entry => {
      let id = String(entry)
      if (!exclusions[tag].includes(id)) pool.add(id)
    })
  })
})

ServerEvents.tags('item', event => {
  let pieces = { head: 'helmet', chest: 'chestplate', leg: 'leggings', foot: 'boots' }
  Object.keys(pieces).forEach(slot => {
    let items = global.faeArmorSets.map(set => 'fantasy_armor:' + set + '_' + pieces[slot])
    event.remove('minecraft:enchantable/armor', items)
    event.remove('minecraft:enchantable/' + slot + '_armor', items)
  })
  global.faeToolMaterials.forEach(material => {
    let prefix = 'onlyhammersandexcavators:' + material
    event.remove('minecraft:enchantable/mining_loot', prefix + '_hammer', prefix + '_excavator')
  })
})

ServerEvents.generateData('after_mods', event => {
  RESTRICTED.forEach(id => {
    event.json('immersiveenchanting:enchantment_costs/' + id.replace(':', '/'), {
      enabled: false, levels: { '1': [{ item_cost: { item: 'minecraft:book', count: 1 } }] }
    })
  })
})

ServerEvents.recipes(event => {
  RESTRICTED.forEach(id => {
    if (id.startsWith('minecraft:') || id.startsWith('betterend:')) {
      let name = id.split(':')[1].replace('luck_of_the_sea', 'luck_of_sea').replace('sweeping_edge', 'sweeping')
      if (id == 'betterend:resonance') {
        event.remove({ id: 'betterend:resonance_1_book' })
        event.remove({ id: 'betterend:resonance_2_book' })
      } else {
        event.remove({ id: 'betterend:' + name + '_book' })
      }
    }
  })
})

// Catch direct enchantment rolls on dropped items and gear entering Survival inventories.
if (RESTRICTED.length) {
  let filterStack = (stack, server, random) => {
    if (!global.restrictedResult(stack)) return stack
    return global.rerollReward(stack.copy(), server, random)
  }

  EntityEvents.spawned('minecraft:item', event => {
    let drop = event.entity
    let stack = drop.getItem()
    let result = filterStack(stack, event.server, drop.getRandom())
    if (result !== stack) drop.setItem(result)
  })

  PlayerEvents.inventoryChanged(event => {
    if (event.player.isCreative() || event.slot < 0 || !global.restrictedResult(event.item)) return
    // The event stack may be a snapshot. Read the actual slot before writing.
    let menu = event.player.containerMenu
    if (event.slot >= menu.slots.size()) return
    let slot = menu.getSlot(event.slot)
    if (slot.container != event.player.getInventory()) return
    let stack = slot.getItem()
    let result = filterStack(stack, event.server, event.player.getRandom())
    if (result !== stack) slot.set(result)
  })
}
