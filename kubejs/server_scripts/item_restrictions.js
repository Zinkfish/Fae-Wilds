// priority: -50
// KubeJS, Minecraft
// Remove recipe sources, drops and restricted stacks entering player inventories.
const REQUIRED_ITEMS = JSON.parse(JsonIO.readString('kubejs/config/removed_item_sources.json')).ingredients

ServerEvents.recipes(event => {
  global.removedItems.forEach(id => {
    if (Item.exists(id)) event.remove({ output: id })
  })
  // Only exact required ingredients count. Keep recipes with usable alternatives.
  Object.keys(REQUIRED_ITEMS).forEach(id => {
    if (REQUIRED_ITEMS[id].some(item => global.isRemovedId(item))) event.remove({ id: id })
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
  if (global.isRemovedId(String(event.block.id))) event.cancel()
})
