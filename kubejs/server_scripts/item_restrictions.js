// priority: -50
// KubeJS, Minecraft
// Remove recipe sources, drops and restricted stacks entering player inventories.
const ITEM_BLOCKLIST = new Set(global.removedItems)
const ITEM_SOURCES = JSON.parse(JsonIO.readString('kubejs/config/removed_item_sources.json'))

ServerEvents.recipes(event => {
  global.removedItems.forEach(id => {
    if (Item.exists(id)) event.remove({ output: id })
  })
  // Only exact required ingredients count. Keep recipes with usable alternatives.
  Object.keys(ITEM_SOURCES.ingredients).forEach(id => {
    if (ITEM_SOURCES.ingredients[id].some(item => ITEM_BLOCKLIST.has(item))) event.remove({ id: id })
  })
})

function filterRemovedLoot(node) {
  if (!node || typeof node != 'object') return
  if (node.type == 'minecraft:item' && ITEM_BLOCKLIST.has(node.name)) {
    node.type = 'minecraft:empty'
    delete node.name
    delete node.functions
    return
  }
  Object.keys(node).forEach(key => filterRemovedLoot(node[key]))
}

ServerEvents.generateData('after_mods', event => {
  Object.keys(ITEM_SOURCES.loot).forEach(path => {
    let table = JSON.parse(JSON.stringify(ITEM_SOURCES.loot[path]))
    let original = JSON.stringify(table)
    filterRemovedLoot(table)
    if (JSON.stringify(table) == original) return
    // The same fishing table also supplies enchanted rewards.
    if (path == 'betterend:loot_table/gameplay/fishing/treasure' && global.blockedEnchantments.length) {
      if (!table.functions) table.functions = []
      table.functions.push({ function: 'kubejs:enchantment_rewards' })
    }
    event.json(path, table)
  })
})

EntityEvents.spawned('minecraft:item', event => {
  if (global.isRemovedItem(event.entity.getItem())) event.cancel()
})

PlayerEvents.inventoryChanged(event => {
  if (event.slot < 0 || !global.isRemovedItem(event.item)) return
  let menu = event.player.containerMenu
  if (event.slot >= menu.slots.size()) return
  let slot = menu.getSlot(event.slot)
  if (slot.container == event.player.getInventory() && global.isRemovedItem(slot.getItem())) {
    slot.set(Item.empty)
  }
})

PlayerEvents.loggedIn(event => {
  let inventory = event.player.getInventory()
  for (let i = 0; i < inventory.getContainerSize(); i++) {
    if (global.isRemovedItem(inventory.getItem(i))) inventory.setItem(i, Item.empty)
  }
})

ItemEvents.rightClicked(event => {
  if (global.isRemovedItem(event.item)) event.cancel()
})
BlockEvents.placed(event => {
  if (ITEM_BLOCKLIST.has(String(event.block.id))) event.cancel()
})
