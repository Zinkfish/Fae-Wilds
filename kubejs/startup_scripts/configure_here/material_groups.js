// priority: 100
// BetterEnd, Enderscape, Create, Fantasy Armor, Hearth & Timber
// These ingredients work as both block and item tags.
global.faeEndMaterials = {
  'faewilds:end_mushroom_caps': [
    'betterend:mossy_glowshroom_cap',
    'betterend:mossy_glowshroom_hymenophore',
    'betterend:umbrella_tree_cluster',
    'betterend:umbrella_tree_cluster_empty',
    'betterend:jellyshroom_cap_purple',
    'betterend:amaranita_cap',
    'betterend:umbrella_tree_membrane',
    'betterend:amaranita_hymenophore',
    'betterend:helix_tree_leaves'
  ],
  'faewilds:end_activator': [
    'betterend:amaranita_lantern',
    'betterend:blue_vine_lantern',
    'betterend:glowing_pillar_luminophor',
    'betterend:filalux_lantern',
    'betterend:umbrella_tree_cluster',
    'betterend:mossy_glowshroom_hymenophore',
    'enderscape:wisp_flower'
  ],
  'faewilds:end_stringy': [
    'enderscape:wisp_flower',
    'enderscape:wisp_growth',
    'enderscape:wisp_sprouts',
    'enderscape:veiled_vines',
    'enderscape:veiled_leaves',
    'enderscape:veiled_leaf_pile'
  ]
}

// These groups are used only as items.
global.faeItemGroups = {
  'betterend:alloying_copper': [ 'create:crushed_raw_copper' ],
  'betterend:alloying_gold': [ 'create:crushed_raw_gold' ],
  'betterend:alloying_iron': [ 'create:crushed_raw_iron' ],
  'betterend:alloying_zinc': [
    'create:crushed_raw_zinc',
    'create:deepslate_zinc_ore',
    'create:raw_zinc',
    'create:zinc_ore'
  ],
  'betterend:alloying_silver': [
    'caverns_and_chasms:raw_silver',
    'create:crushed_raw_silver',
    'caverns_and_chasms:soul_silver_ore',
    'caverns_and_chasms:deepslate_silver_ore',
    'caverns_and_chasms:silver_ore'
  ],
  'betterend:alloying_palladium': [
    'galosphere:deepslate_palladium_ore',
    'galosphere:palladium_ore',
    'galosphere:raw_palladium'
  ],
  'betterend:alloying_tin': [
    'caverns_and_chasms:cassiterite_tin_ore',
    'caverns_and_chasms:cylindrite_tin_ore',
    'caverns_and_chasms:deepslate_tin_ore',
    'caverns_and_chasms:tin_ore',
    'caverns_and_chasms:raw_tin',
    'create:crushed_raw_tin'
  ],
  'faewilds:regeneration_potion_items': [
    'minecraft:ghast_tear',
    'minecraft:white_tulip',
    'minecraft:lily_of_the_valley',
    'minecraft:azure_bluet',
    'minecraft:oxeye_daisy',
    'alpinewhispers:hoarfrost_grass',
    'bloomingnature:mountain_snowbell',
    'meadow:eriophorum',
    'ribbits:swamp_daisy',
    'natures_spirit:gardenia',
    'betterend:hydralux_petal'
  ]
}

// Sets excluded from armor enchantments, without the slot suffix.
global.faeArmorSets = [
  'chess_board_knight',
  'crucible_knight',
  'dark_cover',
  'dark_lord',
  'dawncrest',
  'dead_gladiator',
  'dragonslayer',
  'eclipse_soldier',
  'evening_ghost',
  'flesh_of_the_feaster',
  'fog_guard',
  'forgotten_trace',
  'gilded_hunt',
  'golden_execution',
  'golden_horns',
  'grave_sentinel',
  'hero',
  'lady_maria',
  'malenia',
  'old_knight',
  'ornstein',
  'redeemer',
  'ronin',
  'silver_knight',
  'sunset_wings',
  'spark_of_dawn',
  'wind_worshipper',
  'wandering_wizard',
  'thief',
  'twinned'
]

// Both hammers and excavators are excluded from mining loot enchantments.
global.faeToolMaterials = [
  'lapis', 'diamond', 'emerald', 'gold', 'iron', 'netherite', 'obsidian', 'redstone', 'stone', 'wooden'
]
