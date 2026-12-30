// KubeJS, Minecraft, Immersive Enchanting
// Catch direct enchantment rolls on dropped items and gear entering Survival inventories.
if (global.blockedEnchantments.length) {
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


