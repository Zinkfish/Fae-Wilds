// Registry names stay stable when display names change in altar_config.js.
const settings = global.altarConfig

// Share the same titles with the server log, which has no client language files.
global.signTitles = {}
Object.keys(global.constellations).forEach(sign => {
  global.signTitles['kubejs:constellation_' + sign] = settings.signPrefix + global.constellations[sign].name
})

StartupEvents.registry('item', event => {
  Object.keys(global.constellations).forEach(sign => {
    event.create('constellation_' + sign)
      .displayName(global.signTitles['kubejs:constellation_' + sign])
      .texture(global.constellations[sign].icon || settings.defaultIcon)
      .rarity(settings.rarity)
      .unstackable()
      .fireResistant(true)
  })
})

// Both sizes use the same base and crown. Only the base has an inventory item.
// The boxes below are collision and selection shapes, in sixteenths of a block.
function registerAltarBlocks(event, sign, tall) {
  let base = 'altar_' + sign + (tall ? '_tall' : '')
  let title = (tall ? settings.tallPrefix : settings.shortPrefix) + global.constellations[sign].name

  let section = (id, part) => event.create(id)
    .displayName(title)
    .modelGenerator(model => global.buildAltarModel(model, sign, part))
    .stoneSoundType()
    .hardness(settings.hardness)
    .resistance(settings.blastResistance)
    .fullBlock(false)
    .opaque(false)
    .noDrops()

  section(base, 'base')
    .box(0, 0, 0, 16, 3, 16)
    .box(2, 3, 2, 14, 14, 14)
    .box(0, 14, 0, 16, 16, 16)

  if (tall) {
    section(base + '_shaft', 'shaft')
      .noItem()
      .box(2, 0, 2, 14, 16, 14)
  }

  section(base + '_top', 'top')
    .noItem()
    .lightLevel(settings.light)
    .box(1, 0, 1, 15, 3, 15)
    .box(3, 3, 3, 13, 12, 13)
    .box(6, 12, 6, 10, 16, 10)
}

StartupEvents.registry('block', event => {
  Object.keys(global.constellations).forEach(sign => {
    registerAltarBlocks(event, sign, false)
    registerAltarBlocks(event, sign, true)
  })
})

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
  if (!isSignSlot(slot)) return

  let item = String(event.getItemStack().id)
  if (!item.startsWith('kubejs:constellation_')) return
  let sign = global.constellations[item.slice('kubejs:constellation_'.length)]
  if (sign && sign.effects) sign.effects.forEach(effect => addSignEffect(event, item, effect))
})
