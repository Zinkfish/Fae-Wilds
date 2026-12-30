// KubeJS, NeoForge
// Keep listed items out of tabs, merchant offers, open storage and mob equipment.
const REMOVED_ITEMS = new Set(global.removedItems)
if (REMOVED_ITEMS.has('minecraft:air')) throw new Error('Air cannot be restricted.')
global.isRemovedId = id => REMOVED_ITEMS.has(String(id))
global.isRemovedItem = stack => !!stack && !stack.isEmpty() && global.isRemovedId(stack.id)

if (REMOVED_ITEMS.size) {
  let $Visibility = Java.loadClass('net.minecraft.world.item.CreativeModeTab$TabVisibility')
  let $Merchant = Java.loadClass('net.minecraft.world.inventory.MerchantMenu')
  let $Container = Java.loadClass('net.minecraft.world.RandomizableContainer')
  let $Simple = Java.loadClass('net.minecraft.world.SimpleContainer')
  let $Double = Java.loadClass('net.minecraft.world.CompoundContainer')
  let $Mob = Java.loadClass('net.minecraft.world.entity.Mob')
  let $Empty = Java.loadClass('net.minecraft.world.item.ItemStack').EMPTY
  let blocked = global.isRemovedItem

  NativeEvents.onEvent('net.neoforged.neoforge.event.BuildCreativeModeTabContentsEvent', event => {
    let hide = (entries, visibility) => {
      let remove = []
      entries.forEach(stack => {
        if (blocked(stack)) remove.push(stack)
      })
      remove.forEach(stack => event.remove(stack, visibility))
    }
    hide(event.getParentEntries(), $Visibility.PARENT_TAB_ONLY)
    hide(event.getSearchEntries(), $Visibility.SEARCH_TAB_ONLY)
  })

  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerContainerEvent$Open', event => {
    if (!event.getEntity().server) return
    let menu = event.getContainer()
    if (menu instanceof $Merchant) {
      menu.getOffers().removeIf(offer =>
        blocked(offer.getResult()) || blocked(offer.getCostA()) || blocked(offer.getCostB()))
      return
    }
    menu.slots.forEach(slot => {
      let store = slot.container
      if (!(store instanceof $Container || store instanceof $Simple || store instanceof $Double)) return
      if (blocked(slot.getItem())) slot.set($Empty)
    })
  })

  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.LivingEquipmentChangeEvent', event => {
    let mob = event.getEntity()
    if (mob instanceof $Mob && mob.server && blocked(event.getTo())) {
      mob.setItemSlot(event.getSlot(), $Empty)
    }
  })
}
