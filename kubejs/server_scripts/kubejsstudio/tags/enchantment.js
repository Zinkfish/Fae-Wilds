// kubejsstudio enchantment tags; re-apply merges by tag id
ServerEvents.tags('enchantment', event => {
    event.remove('minecraft:exclusive_set/armor', 'minecraft:protection')
    event.remove('minecraft:exclusive_set/damage', 'minecraft:sharpness')
    event.remove('minecraft:in_enchanting_table', 'betterend:resonance', 'caverns_and_chasms:extending', 'combat_roll:acrobat', 'combat_roll:longfooted', 'combat_roll:multi_roll', 'enderscape:rebound', 'species:quick_crank')
    event.remove('minecraft:on_random_loot', 'caverns_and_chasms:extending', 'combat_roll:acrobat', 'combat_roll:longfooted', 'combat_roll:multi_roll', 'species:quick_crank')
    event.remove('minecraft:on_mob_spawn_equipment', 'species:quick_crank', 'caverns_and_chasms:extending', 'combat_roll:acrobat', 'combat_roll:longfooted', 'combat_roll:multi_roll')
    event.remove('minecraft:tradeable', 'betterend:resonance', 'caverns_and_chasms:extending', 'combat_roll:acrobat', 'combat_roll:longfooted', 'combat_roll:multi_roll', 'species:quick_crank')
    event.remove('minecraft:treasure', 'enderscape:transdimensional')
})
