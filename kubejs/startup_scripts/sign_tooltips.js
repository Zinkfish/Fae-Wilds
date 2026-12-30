// KubeJS, Curios
// Hide the untranslated heading while keeping the slot name and every modifier.
if (Platform.isClientEnvironment()) {
  let $Translation = Java.loadClass('net.minecraft.network.chat.contents.TranslatableContents')
  let isSignHeading = line => {
    let text = line.getContents()
    return text instanceof $Translation && text.getKey() == 'curios.modifiers.constellation'
  }

  NativeEvents.onEvent('lowest', 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', event => {
    let id = String(event.getItemStack().id)
    if (id.startsWith('kubejs:constellation_')) event.getToolTip().removeIf(isSignHeading)
  })
}
