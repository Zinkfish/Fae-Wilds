// priority: 100
// Minecraft, Caverns & Chasms, Galosphere, Iron's Lib
// Each entry sets the body armor points, toughness and optional bonuses.
global.faeHorseArmor = {
  'minecraft:leather_horse_armor': { armor: 8, toughness: 0 },
  'minecraft:iron_horse_armor': { armor: 8, toughness: 0 },
  'galosphere:sterling_horse_armor': { armor: 12, toughness: 5 },
  'caverns_and_chasms:silver_horse_armor': { armor: 12, toughness: 5 },
  'minecraft:golden_horse_armor': {
    armor: 12, toughness: 5,
    bonuses: [
      { attribute: 'irons_lib:dodge_chance', amount: 0.5 },
      { attribute: 'minecraft:generic.movement_speed', amount: 0.2 }
    ]
  },
  'minecraft:diamond_horse_armor': {
    armor: 12, toughness: 5,
    bonuses: [
      { attribute: 'minecraft:generic.water_movement_efficiency', amount: 1 },
      { attribute: 'minecraft:generic.oxygen_bonus', amount: 10 }
    ]
  },
  'caverns_and_chasms:netherite_horse_armor': {
    armor: 15, toughness: 10,
    bonuses: [
      { attribute: 'minecraft:generic.knockback_resistance', amount: 0.4 }
    ]
  },
  'caverns_and_chasms:necromium_horse_armor': {
    armor: 12, toughness: 5,
    bonuses: [
      // A total multiplier of -1 cancels fall damage.
      { attribute: 'minecraft:generic.fall_damage_multiplier', amount: -1, scaled: true },
      { attribute: 'minecraft:generic.jump_strength', amount: 0.8 }
    ]
  }
}

// Wax locks the current oxidation stage. Both versions use the same stats.
global.faeCopperArmor = {
  copper: { armor: 8, toughness: 5 },
  exposed_copper: { armor: 8, toughness: 0 },
  weathered_copper: { armor: 8, toughness: 0 },
  oxidized_copper: { armor: 8, toughness: 0 }
}
