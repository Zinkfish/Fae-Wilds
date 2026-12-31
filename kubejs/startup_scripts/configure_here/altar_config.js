// priority: 100
// Add a sign inside the list below and restart the client and server.
// The key links the Curio to both altar sizes. Keep existing keys stable in saved worlds.
// A minimal entry such as owl: { name: 'Owl' }, uses a nether star icon and a diamond plaque.
// For custom art, set icon to 'kubejs:item/constellation_owl' and put constellation_owl.png
// in assets/kubejs/textures/item. For the plaque use assets/kubejs/textures/block/altar_owl.png.
// crystal sets the altar's gem and inlays. lore appears in the sky. Use title to override the sky title.
// Amounts add points by default (2 health = 1 heart). With scaled: true, 0.10 means +10%.
// Order matters. Put the four blue bonuses first, followed by the two red penalties.
// Add enchantable: false to omit a sign from the equippable enchantment tag.
// A sign can override the number of blue lines with benefits. Corruption uses zero.

global.constellations = {
  hare: {
    name: 'Hare',
    icon: 'kubejs:item/constellation_hare',
    crystal: 'minecraft:block/amethyst_block',
    lore: 'Only the moon keeps pace with your footsteps.',
    effects: [
      { attribute: 'minecraft:generic.movement_speed', amount: 0.20, scaled: true },
      { attribute: 'minecraft:generic.jump_strength', amount: 0.20, scaled: true },
      { attribute: 'minecraft:generic.luck', amount: 1.0 },
      { attribute: 'combat_roll:count', amount: 2.0 },
      { attribute: 'minecraft:generic.max_health', amount: -4.0 },
      { attribute: 'minecraft:generic.knockback_resistance', amount: -0.25, scaled: true }
    ]
  },
  wolf: {
    name: 'Wolf',
    icon: 'kubejs:item/constellation_wolf',
    crystal: 'minecraft:block/diamond_block',
    lore: 'The howling one is never alone amidst a myriad of stars.',
    effects: [
      { attribute: 'attributecore:heal_on_kill', amount: 6.0 },
      { attribute: 'attributecore:tamed_damage', amount: 1.0, scaled: true },
      { attribute: 'attributecore:tamed_speed', amount: 1.0, scaled: true },
      { attribute: 'attributecore:stealth', amount: 0.2, scaled: true },
      { attribute: 'attributecore:debuff_duration', amount: 0.2, scaled: true },
      { attribute: 'combat_roll:recharge', amount: -5.0 }
    ]
  },
  bird: {
    name: 'Bird',
    icon: 'kubejs:item/constellation_bird',
    crystal: 'minecraft:block/redstone_block',
    lore: 'Aim twice, strike once. The stars hunt true.',
    effects: [
      { attribute: 'attributecore:ranged_damage_percent', amount: 1.2, scaled: true },
      { attribute: 'attributecore:critical_strike_bonus_damage', amount: 0.5, scaled: true },
      { attribute: 'attributecore:critical_strike_chance', amount: 0.25, scaled: true },
      { attribute: 'attributecore:pierce', amount: 1.0 },
      { attribute: 'attributecore:melee_damage_percent', amount: -0.2, scaled: true },
      { attribute: 'attributecore:critical_strike_resistance', amount: -0.5 }
    ]
  },
  mortal: {
    name: 'Mortal',
    icon: 'kubejs:item/constellation_mortal',
    crystal: 'minecraft:block/quartz_block_side',
    lore: 'Your path is yours to choose.',
    effects: []
  },
  bear: {
    name: 'Bear',
    icon: 'kubejs:item/constellation_bear',
    crystal: 'minecraft:block/copper_block',
    lore: 'A steadfast bulwark, steady as the celestials.',
    effects: [
      { attribute: 'minecraft:generic.max_health', amount: 6 },
      { attribute: 'attributecore:damage_reduction', amount: 0.25, scaled: true },
      { attribute: 'minecraft:generic.knockback_resistance', amount: 0.25 },
      { attribute: 'attributecore:eating_speed', amount: 1.0, scaled: true },
      { attribute: 'attributecore:aggro_force', amount: 5.0 },
      { attribute: 'minecraft:generic.movement_speed', amount: -0.2, scaled: true }
    ]
  },
  stag: {
    name: 'Stag',
    icon: 'kubejs:item/constellation_stag',
    crystal: 'minecraft:block/emerald_block',
    lore: 'A crown of thorns parts the stars.',
    effects: [
      { attribute: 'attributecore:debuff_duration', amount: -0.5, scaled: true },
      { attribute: 'attributecore:debuff_transfer_chance', amount: 0.25 },
      { attribute: 'attributecore:experience_bonus', amount: 0.2, scaled: true },
      { attribute: 'minecraft:generic.attack_knockback', amount: 2.0 },
      { attribute: 'attributecore:aggro_force', amount: 1.0 },
      { attribute: 'attributecore:buff_duration', amount: -0.2, scaled: true }
    ]
  },
  fish: {
    name: 'Fish',
    icon: 'kubejs:item/constellation_fish',
    crystal: 'minecraft:block/lapis_block',
    lore: 'A second sky sleeps beneath the tide.',
    effects: [
      { attribute: 'minecraft:generic.oxygen_bonus', amount: 3 },
      { attribute: 'minecraft:generic.water_movement_efficiency', amount: 1.00 },
      { attribute: 'minecraft:player.submerged_mining_speed', amount: 1.00 },
      { attribute: 'attributecore:magic_damage_reduction', amount: 0.5 },
      { attribute: 'minecraft:generic.movement_speed', amount: -0.2, scaled: true },
      { attribute: 'attributecore:physical_damage_reduction', amount: -0.2 }
    ]
  },
  corruption: {
    name: 'Corruption',
    benefits: 0,
    icon: 'kubejs:item/constellation_corruption',
    crystal: 'minecraft:block/sculk',
    lore: 'The mark of the Starstruck disease.',
    effects: [
      { attribute: 'minecraft:generic.attack_speed', amount: -0.1, scaled: true },
      { attribute: 'minecraft:generic.max_health', amount: -0.5, scaled: true },
      { attribute: 'minecraft:generic.movement_speed', amount: -0.2, scaled: true },
      { attribute: 'minecraft:player.block_break_speed', amount: -0.2, scaled: true }
    ]
  },
}

// Names and defaults for all signs and both altar sizes.
// The plaque uses the altar key, independent of the name shown in game.
global.altarConfig = {
  signPrefix: 'Sign of the ',
  shortPrefix: 'Altar of the ',
  tallPrefix: 'Tall Altar of the ',
  defaultBenefits: 4,
  rarity: 'epic',
  defaultIcon: 'minecraft:item/nether_star',
  defaultCrystal: 'minecraft:block/amethyst_block',
  plaquePrefix: 'block/altar_',
  missingPlaque: 'minecraft:item/diamond',
  hardness: 3,
  blastResistance: 1200,
  light: 0.65,

  // Block textures shared by both heights.
  palette: {
    particle: 'minecraft:block/polished_blackstone',
    stone: 'minecraft:block/polished_blackstone',
    slate: 'minecraft:block/polished_deepslate',
    gold: 'minecraft:block/gold_block',
    night: 'minecraft:block/black_concrete',
    light: 'minecraft:block/sea_lantern'
  },

  // Timing in seconds. Use a registered sound event for music.
  sky: {
    duration: 7,
    fadeIn: 0.5,
    fadeOut: 1,
    stars: 145,
    music: 'kubejs:attune',
    noEffects: 'No attribute changes',
    mark: '✦',
    colors: {
      horizon: 0x211842,
      zenith: 0x020617,
      star: 0xb4d9ff,
      goldStar: 0xffdc91,
      title: 0xffdc90,
      lore: 0xc7c7ec,
      divider: 0xc99e61,
      accent: 0xffe3a2,
      benefit: 0x5555ff,
      drawback: 0xff5555
    }
  },

  // Words shown beside the effect values in the sky.
  labels: {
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
    'attributecore:buff_duration': 'positive effect duration',
    'minecraft:generic.attack_knockback': 'attack knockback'
  }
}
