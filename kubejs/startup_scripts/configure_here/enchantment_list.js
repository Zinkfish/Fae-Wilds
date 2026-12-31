// priority: 100
// Minecraft, KubeJS
// Change the value beside each enchantment. Restart both the server and the client.

// normal           Keep the existing pack rules.
// survival_blocked Filter sources, drops and Survival inventory changes.
// hidden           Also hide matching books from Creative and JEI.

global.enchantmentRules = {

  // Minecraft
  'minecraft:aqua_affinity': 'normal',
  'minecraft:bane_of_arthropods': 'normal',
  'minecraft:binding_curse': 'normal',
  'minecraft:blast_protection': 'normal',
  'minecraft:breach': 'normal',
  'minecraft:channeling': 'normal',
  'minecraft:density': 'normal',
  'minecraft:depth_strider': 'normal',
  'minecraft:efficiency': 'normal',
  'minecraft:feather_falling': 'normal',
  'minecraft:fire_aspect': 'normal',
  'minecraft:fire_protection': 'normal',
  'minecraft:flame': 'normal',
  'minecraft:fortune': 'normal',
  'minecraft:frost_walker': 'normal',
  'minecraft:impaling': 'normal',
  'minecraft:infinity': 'normal',
  'minecraft:knockback': 'normal',
  'minecraft:looting': 'normal',
  'minecraft:loyalty': 'normal',
  'minecraft:luck_of_the_sea': 'normal',
  'minecraft:lure': 'normal',
  'minecraft:mending': 'normal',
  'minecraft:multishot': 'normal',
  'minecraft:piercing': 'normal',
  'minecraft:power': 'normal',
  'minecraft:projectile_protection': 'normal',
  'minecraft:protection': 'hidden',
  'minecraft:punch': 'normal',
  'minecraft:quick_charge': 'normal',
  'minecraft:respiration': 'normal',
  'minecraft:riptide': 'normal',
  'minecraft:sharpness': 'hidden',
  'minecraft:silk_touch': 'normal',
  'minecraft:smite': 'normal',
  'minecraft:soul_speed': 'normal',
  'minecraft:sweeping_edge': 'normal',
  'minecraft:swift_sneak': 'normal',
  'minecraft:thorns': 'normal',
  'minecraft:unbreaking': 'normal',
  'minecraft:vanishing_curse': 'normal',
  'minecraft:wind_burst': 'normal',

  // Betterend
  'betterend:end_veil': 'hidden',
  'betterend:resonance': 'hidden',

  // Caverns And Chasms
  'caverns_and_chasms:conceal': 'normal',
  'caverns_and_chasms:extending': 'hidden',
  'caverns_and_chasms:obscurity': 'normal',
  'caverns_and_chasms:sky_set': 'normal',

  // Combat Roll
  'combat_roll:acrobat': 'hidden',
  'combat_roll:longfooted': 'hidden',
  'combat_roll:multi_roll': 'hidden',

  // Create
  'create:capacity': 'normal',
  'create:potato_recovery': 'normal',

  // Enderscape
  'enderscape:lightspeed': 'normal',
  'enderscape:rebound': 'hidden',
  'enderscape:transdimensional': 'hidden',

  // Fight Club
  'fight_club:backstab': 'normal',
  'fight_club:concussive': 'normal',
  'fight_club:cyclone': 'normal',
  'fight_club:lunge': 'normal',
  'fight_club:reach': 'normal',
  'fight_club:relentless': 'normal',
  'fight_club:riposte': 'normal',
  'fight_club:skewer': 'normal',

  // Galosphere
  'galosphere:enfeeble': 'normal',
  'galosphere:rupture': 'normal',
  'galosphere:sifting': 'normal',
  'galosphere:sustain': 'normal',

  // Icys-Better-Horses
  'icys-better-horses:momentum': 'normal',

  // Infernalexp
  'infernalexp:disarming': 'normal',
  'infernalexp:illuminating': 'normal',
  'infernalexp:lashing': 'normal',
  'infernalexp:leaping': 'normal',

  // Netherexp
  'netherexp:counterforce': 'normal',
  'netherexp:longshot': 'normal',
  'netherexp:recoil': 'normal',
  'netherexp:volley': 'normal',

  // Redomesticate
  'redomesticate:amphibious': 'normal',
  'redomesticate:blazing_protection': 'hidden',
  'redomesticate:blight_curse': 'hidden',
  'redomesticate:bubbling': 'normal',
  'redomesticate:chain_lightning': 'hidden',
  'redomesticate:charisma': 'hidden',
  'redomesticate:deflection': 'hidden',
  'redomesticate:defusal': 'hidden',
  'redomesticate:disc_jockey': 'hidden',
  'redomesticate:fireproof': 'normal',
  'redomesticate:frost_fang': 'normal',
  'redomesticate:gluttonous': 'normal',
  'redomesticate:healing_aura': 'normal',
  'redomesticate:health_boost': 'normal',
  'redomesticate:health_siphon': 'normal',
  'redomesticate:herding': 'normal',
  'redomesticate:immaturity_curse': 'hidden',
  'redomesticate:immunity_frame': 'normal',
  'redomesticate:infamy_curse': 'hidden',
  'redomesticate:intimidation': 'normal',
  'redomesticate:linked_inventory': 'normal',
  'redomesticate:magnetic': 'normal',
  'redomesticate:muffled': 'normal',
  'redomesticate:ore_scenting': 'normal',
  'redomesticate:poison_resistance': 'normal',
  'redomesticate:psychic_wall': 'normal',
  'redomesticate:rejuvenation': 'normal',
  'redomesticate:shadow_hands': 'hidden',
  'redomesticate:speedster': 'hidden',
  'redomesticate:tethered_teleport': 'normal',
  'redomesticate:total_recall': 'normal',
  'redomesticate:undead_curse': 'hidden',
  'redomesticate:vampire': 'hidden',
  'redomesticate:void_cloud': 'normal',
  'redomesticate:warping_bite': 'hidden',

  // Species
  'species:capacity': 'normal',
  'species:quick_crank': 'hidden',
  'species:scattershot': 'normal',
  'species:sparing': 'normal',

  // Supplementaries
  'supplementaries:carousel': 'normal',
  'supplementaries:stasis': 'normal',
  'supplementaries:whimsy': 'normal'
}

// Source exceptions for otherwise normal enchantments. Remove a row to restore default sources.
// Keep these separate from hidden and survival_blocked, which apply across the pack.
// Supports: 'on_random_loot', 'tradeable', 'in_enchanting_table', 'on_mob_spawn_equipment'
global.faeSourceExceptions = {
  'minecraft:mending': ['on_random_loot', 'tradeable']
}
