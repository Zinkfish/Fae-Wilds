// KubeJS, Curios, Minecraft
// Apply the equipped sign's effects and share the values with the sky animation.

const $Registries = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries')
const $Location = Java.loadClass('net.minecraft.resources.ResourceLocation')
const $Modifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const $Operation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')

function addSignEffect(event, item, effect) {
  let attribute = $Registries.ATTRIBUTE.getHolder($Location.parse(effect.attribute))
  if (!attribute.isPresent()) return

  // Stable IDs let Curios remove the old modifiers when the sign changes.
  let key = $Location.parse(item + '/' + effect.attribute.replace(':', '/'))
  let operation = effect.scaled ? $Operation.ADD_MULTIPLIED_TOTAL : $Operation.ADD_VALUE
  event.addModifier(attribute.get(), new $Modifier(key, effect.amount, operation))
}

NativeEvents.onEvent('top.theillusivec4.curios.api.event.CurioAttributeModifierEvent', event => {
  let slot = event.getSlotContext()
  if (slot.identifier() != 'constellation' || slot.index() != 0 || slot.cosmetic()) return

  let item = String(event.getItemStack().id)
  if (!item.startsWith('kubejs:constellation_')) return
  let sign = global.constellations[item.slice('kubejs:constellation_'.length)]
  if (sign && sign.effects) sign.effects.forEach(effect => addSignEffect(event, item, effect))
})
