// KubeJS, Curios, Minecraft
// Apply the equipped sign's effects and share the values with the sky animation.

// Edit effects here. Use raw points for flat bonuses and fractions for multipliers.
// A multiplier of 0.12 adds 12%. Two health points give one heart.
// Keep the drawback last. Edit the wording for these attributes in client_scripts/sign_sky.js.
const SIGN_EFFECTS = {
  corruption: [
    scale('minecraft:generic.attack_speed', 0.9),
    scale('minecraft:generic.max_health', 0.5),
    scale('minecraft:generic.movement_speed', 0.8),
    scale('minecraft:player.block_break_speed', 0.8)
  ],
  hare: [
    scale('minecraft:generic.movement_speed', 0.20),
    scale('minecraft:generic.jump_strength', 0.20),
    flat('minecraft:generic.luck', 1.0),
    flat('combat_roll:count', 2.0),
    flat('minecraft:generic.max_health', -4.0),
    scale('minecraft:generic.knockback_resistance', -0.25)
  ],
  wolf: [
    flat('attributecore:heal_on_kill', 6.0),
    scale('attributecore:tamed_damage', 1.0),
    scale('attributecore:tamed_speed', 1.0),
    scale('attributecore:stealth', 0.2),
    scale('attributecore:debuff_duration', 0.2),
    flat('combat_roll:recharge', -5.0)
  ],
  bird: [
    scale('attributecore:ranged_damage_percent', 1.2),
    scale('attributecore:critical_strike_bonus_damage', 0.5),
    scale('attributecore:critical_strike_chance', 0.25),
    flat('attributecore:pierce', 1.0),
    scale('attributecore:melee_damage_percent', -0.2),
    flat('attributecore:critical_strike_resistance', -0.5)
  ],
  mortal: [], // The default sign restores the player's normal stats.
  bear: [
    flat('minecraft:generic.max_health', 6),
    scale('attributecore:damage_reduction', 0.25),
    flat('minecraft:generic.knockback_resistance', 0.25),
    scale('attributecore:eating_speed', 1.0),
    flat('attributecore:aggro_force', 5.0),
    scale('minecraft:generic.movement_speed', -0.2)
  ],
  stag: [
    scale('attributecore:debuff_duration', -0.5),
    flat('attributecore:debuff_transfer_chance', 0.25),
    scale('attributecore:experience_bonus', 0.2),
    flat('minecraft:generic.attack_knockback', 2.0),
    flat('attributecore:aggro_force', 1.0),
    scale('attributecore:buff_duration', -0.2)
  ],
  fish: [
    flat('minecraft:generic.oxygen_bonus', 3),
    flat('minecraft:generic.water_movement_efficiency', 1.00),
    flat('minecraft:player.submerged_mining_speed', 1.00),
    flat('attributecore:magic_damage_reduction', 0.5),
    scale('minecraft:generic.movement_speed', -0.2),
    flat('attributecore:physical_damage_reduction', -0.2)
  ]
}

function flat(attribute, amount) {
  return { attribute: attribute, amount: amount, scaled: false }
}

function scale(attribute, amount) {
  return { attribute: attribute, amount: amount, scaled: true }
}

global.signEffects = SIGN_EFFECTS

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
  let effects = SIGN_EFFECTS[item.slice('kubejs:constellation_'.length)]
  if (effects) effects.forEach(effect => addSignEffect(event, item, effect))
})
