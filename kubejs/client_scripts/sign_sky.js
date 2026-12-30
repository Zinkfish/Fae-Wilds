// KubeJS, Minecraft
// Build the title, lore and stat lines for the sky animation.

// Sky text. Change a quote here, or set a title to override the item's display name.
// Example: bear: 'The Great Bear'. Leave the override list empty to use the item names.
const SKY_TITLES = {}
const SKY_LORE = {
  hare: 'Only the moon keeps pace with your footsteps.',
  wolf: 'The howling one is never alone amidst a myriad of stars.',
  bird: 'Aim twice, strike once. The stars hunt true.',
  mortal: 'Your path is yours to choose.',
  bear: 'A steadfast bulwark, steady as the celestials.',
  stag: 'A crown of thorns parts the stars.',
  fish: 'A second sky sleeps beneath the tide.',
  corruption: 'The mark of the Starstruck disease.'
}

const NO_EFFECTS = 'No attribute changes'
const SKY_MARK = '✦'

// Change the words after each number here. Add a label when adding a new attribute.
// The numbers come from startup_scripts/sign_attributes.js.
const STAT_LABELS = {
  'minecraft:generic.movement_speed': 'movement speed',
  'minecraft:generic.jump_strength': 'jump strength',
  'minecraft:player.sneaking_speed': 'sneaking speed',
  'minecraft:generic.max_health': 'maximum hearts',
  'minecraft:generic.attack_damage': 'attack damage',
  'minecraft:generic.attack_speed': 'attack speed',
  'minecraft:player.sweeping_damage_ratio': 'sweeping damage ratio',
  'minecraft:generic.gravity': 'gravity',
  'minecraft:generic.fall_damage_multiplier': 'fall damage',
  'minecraft:generic.safe_fall_distance': 'safe fall distance',
  'minecraft:generic.armor_toughness': 'armor toughness',
  'minecraft:generic.knockback_resistance': 'knockback resistance',
  'minecraft:generic.step_height': 'step height',
  'minecraft:generic.oxygen_bonus': 'oxygen bonus',
  'minecraft:generic.water_movement_efficiency': 'water movement efficiency',
  'minecraft:player.submerged_mining_speed': 'submerged mining speed',
  'minecraft:player.block_break_speed': 'block breaking speed',
  'minecraft:generic.luck': 'luck',
  'combat_roll:count': 'dodge rolls',
  'combat_roll:recharge': 'dodge roll recharge rate',
  'attributecore:aggro_force': 'monster aggression priority',
  'attributecore:critical_strike_bonus_damage': 'critical damage',
  'attributecore:critical_strike_chance': 'critical chance',
  'attributecore:critical_strike_resistance': 'chance to deflect critical strike',
  'attributecore:damage_reduction': 'damage reduction',
  'attributecore:debuff_duration': 'negative effect duration',
  'attributecore:debuff_transfer_chance': 'chance to transfer negative effect',
  'attributecore:eating_speed': 'eating speed',
  'attributecore:experience_bonus': 'experience bonus',
  'attributecore:heal_on_kill': 'health restored on kill',
  'attributecore:magic_damage_reduction': 'magic damage reduction',
  'attributecore:melee_damage_percent': 'melee damage',
  'attributecore:physical_damage_reduction': 'physical damage reduction',
  'attributecore:pierce': 'projectile piercing',
  'attributecore:ranged_damage_percent': 'ranged damage',
  'attributecore:tamed_damage': 'tamed ally damage',
  'attributecore:tamed_speed': 'tamed ally speed',
  'attributecore:stealth': 'stealth',
  'attributecore:buff_duration': 'positive effect duration'
}

function describeEffect(effect) {
  let id = effect.attribute
  let label = STAT_LABELS[id] || id
  let amount = effect.amount
  let prefix = amount > 0 ? '+' : ''

  if (effect.scaled) {
    let percent = Math.round(amount * 10000) / 100
    if (percent < 0 && (id == 'minecraft:generic.gravity' || id == 'minecraft:generic.fall_damage_multiplier')) {
      return -percent + '% less ' + label
    }
    return prefix + percent + '% ' + label
  }

  if (id == 'minecraft:generic.max_health') {
    amount /= 2
    if (Math.abs(amount) == 1) label = 'maximum heart'
  }
  let number = amount % 1 == 0 || id == 'minecraft:generic.step_height' ? String(amount) : amount.toFixed(2)
  return prefix + number + ' ' + label
}

NetworkEvents.dataReceived('sign_sky', event => {
  let item = String(event.data.getString('sign'))
  let sign = item.replace('kubejs:constellation_', '')
  let effects = global.signEffects[sign]
  if (!effects || !SKY_LORE[sign]) {
    global.showSignSky(null)
    return
  }

  let icon = Item.of(item)
  global.showSignSky({
    icon: icon,
    title: SKY_TITLES[sign] || icon.hoverName.getString(),
    lore: SKY_LORE[sign],
    stats: effects.length ? effects.map(describeEffect) : [NO_EFFECTS],
    mark: SKY_MARK
  })
})
