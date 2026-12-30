// KubeJS, Curios
// Keep the sign in its slot until an altar or command replaces it.
const $CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')
const $Objects = Java.loadClass('java.util.Objects')
const $TriState = Java.loadClass('net.neoforged.neoforge.common.util.TriState')
const $DropRule = Java.loadClass('top.theillusivec4.curios.api.type.capability.ICurio$DropRule')

function isSignSlot(slot) {
  return slot.identifier() == 'constellation' && slot.index() == 0 && !slot.cosmetic()
}

NativeEvents.onEvent('top.theillusivec4.curios.api.event.CurioCanEquipEvent', event => {
  let slot = event.getSlotContext()
  if (!isSignSlot(slot)) return

  // Curios needs to validate saved items while rebuilding the inventory on login or respawn.
  let player = slot.entity()
  if (!player.isAddedToLevel()) return
  let inventory = $CuriosApi.getCuriosInventory(player).orElse(null)
  if (!inventory || !inventory.getStacksHandler('constellation').isPresent()) return
  event.setEquipResult($TriState.FALSE)
})

NativeEvents.onEvent('top.theillusivec4.curios.api.event.CurioCanUnequipEvent', event => {
  if (isSignSlot(event.getSlotContext())) event.setUnequipResult($TriState.FALSE)
})

NativeEvents.onEvent('top.theillusivec4.curios.api.event.DropRulesEvent', event => {
  let slot = event.getCurioHandler().getStacksHandler('constellation').orElse(null)
  if (!slot || slot.getStacks().getSlots() < 1) return

  let sign = slot.getStacks().getStackInSlot(0)
  if (sign.isEmpty()) return
  event.addOverride(stack => $Objects.equals(stack, sign), $DropRule.ALWAYS_KEEP)
})
