// priority: 100
// Add a sign inside the list below and restart the client and server.
// The key links the Curio to both altar sizes. Keep existing keys stable in saved worlds.
// A minimal entry such as owl: { name: 'Owl' }, uses a nether star icon and a diamond plaque.
// For custom art, set icon to 'kubejs:item/constellation_owl' and put constellation_owl.png
// in assets/kubejs/textures/item. For the plaque use assets/kubejs/textures/block/altar_owl.png.
// crystal sets the altar's gem and inlays. lore appears in the sky. Use title to override the sky title.
// Amounts add points by default (2 health = 1 heart). With scaled: true, 0.10 means +10%.
// List the drawback fourth so the reveal colors it red.

global.constellations = {
  hare: {
    name: 'Hare',
    icon: 'kubejs:item/constellation_hare',
    crystal: 'minecraft:block/amethyst_block',
    lore: 'The moon keeps pace with your footsteps.',
    effects: [
      { attribute: 'minecraft:generic.movement_speed', amount: 0.12, scaled: true },
      { attribute: 'minecraft:generic.jump_strength', amount: 0.15, scaled: true },
      { attribute: 'minecraft:player.sneaking_speed', amount: 0.15 },
      { attribute: 'minecraft:generic.max_health', amount: -2 }
    ]
  },
  wolf: {
    name: 'Wolf',
    icon: 'kubejs:item/constellation_wolf',
    crystal: 'minecraft:block/diamond_block',
    lore: 'One howl calls a hundred stars.',
    effects: [
      { attribute: 'minecraft:generic.attack_damage', amount: 2 },
      { attribute: 'minecraft:generic.attack_speed', amount: 0.10, scaled: true },
      { attribute: 'minecraft:player.sweeping_damage_ratio', amount: 0.25 },
      { attribute: 'minecraft:generic.max_health', amount: -2 }
    ]
  },
  bird: {
    name: 'Bird',
    icon: 'kubejs:item/constellation_bird',
    crystal: 'minecraft:block/redstone_block',
    lore: 'The wind remembers your wings.',
    effects: [
      { attribute: 'minecraft:generic.gravity', amount: -0.20, scaled: true },
      { attribute: 'minecraft:generic.fall_damage_multiplier', amount: -0.40, scaled: true },
      { attribute: 'minecraft:generic.safe_fall_distance', amount: 3 },
      { attribute: 'minecraft:generic.attack_damage', amount: -0.15, scaled: true }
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
    lore: 'Winter breaks against your shoulders.',
    effects: [
      { attribute: 'minecraft:generic.max_health', amount: 6 },
      { attribute: 'minecraft:generic.armor_toughness', amount: 3 },
      { attribute: 'minecraft:generic.knockback_resistance', amount: 0.25 },
      { attribute: 'minecraft:generic.movement_speed', amount: -0.08, scaled: true }
    ]
  },
  stag: {
    name: 'Stag',
    icon: 'kubejs:item/constellation_stag',
    crystal: 'minecraft:block/emerald_block',
    lore: 'A crown of stars parts the thorns.',
    effects: [
      { attribute: 'minecraft:generic.step_height', amount: 0.50 },
      { attribute: 'minecraft:generic.movement_speed', amount: 0.08, scaled: true },
      { attribute: 'minecraft:generic.knockback_resistance', amount: 0.20 },
      { attribute: 'minecraft:generic.attack_speed', amount: -0.10, scaled: true }
    ]
  },
  fish: {
    name: 'Fish',
    icon: 'kubejs:item/constellation_fish',
    crystal: 'minecraft:block/lapis_block',
    lore: 'A second sky sleeps beneath the tide.',
    effects: [
      { attribute: 'minecraft:generic.oxygen_bonus', amount: 3 },
      { attribute: 'minecraft:generic.water_movement_efficiency', amount: 0.65 },
      { attribute: 'minecraft:player.submerged_mining_speed', amount: 0.60 },
      { attribute: 'minecraft:generic.movement_speed', amount: -0.05, scaled: true }
    ]
  },
}

// Names and defaults for all signs and both altar sizes.
// The plaque uses the altar key, independent of the name shown in game.
global.altarConfig = {
  signPrefix: 'Sign of the ',
  shortPrefix: 'Altar of the ',
  tallPrefix: 'Tall Altar of the ',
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
      benefit: 0xa4f3da,
      drawback: 0xff999b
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
    'minecraft:player.submerged_mining_speed': 'submerged mining speed'
  }
}
