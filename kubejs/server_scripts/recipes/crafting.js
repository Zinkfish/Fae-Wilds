// Minecraft, BetterEnd, Create, Galosphere, Supplementaries, Protect My Pets
// Crafting changes for armor, utilities, End materials and ammunition.
ServerEvents.generateData('after_mods', event => {
  let slots = ['helmet', 'chestplate', 'leggings', 'boots']
  slots.forEach(slot => {
    event.json('kubejsstudio:recipe/crystalite_' + slot + '_smithing', {
      type: 'minecraft:smithing_transform',
      template: { item: 'minecraft:netherite_upgrade_smithing_template' },
      base: { item: 'betterend:terminite_' + slot },
      addition: { item: 'betterend:eternal_crystal' },
      result: { id: 'betterend:crystalite_' + slot, count: 1 }
    })
  })

  event.json('protect_my_pets:recipe/golden_tag_crafting', {
    type: 'minecraft:crafting_shaped',
    category: 'misc',
    pattern: [
      ' #A',
      ' B#',
      'C  '
    ],
    key: {
      '#': { item: 'minecraft:gold_ingot' },
      A: { item: 'minecraft:totem_of_undying' },
      B: { item: 'minecraft:name_tag' },
      C: { item: 'minecraft:diamond' }
    },
    result: { id: 'protect_my_pets:golden_tag', count: 1 }
  })

  event.json('kubejsstudio:recipe/enchanted_golden_apple', {
    type: 'create:filling',
    ingredients: [
      { item: 'minecraft:golden_apple' },
      { type: 'neoforge:tag', amount: 1000, tag: 'c:experience' }
    ],
    results: [ { id: 'minecraft:enchanted_golden_apple' } ]
  })
})

ServerEvents.recipes(event => {
  // Keep Fantasy Armor's moon crystal and remove its smithing upgrades.
  event.remove({ mod: 'fantasy_armor', type: 'minecraft:smithing_transform' })
  event.remove({ id: 'betterend:mending_book' })
  event.remove({ id: 'supplementaries:cannonball' })

  event.shapeless('create:schematicannon', [
    'create:empty_schematic', 'supplementaries:cannon'
  ]).id('create:crafting/schematics/schematicannon')

  event.shaped(Item.of('supplementaries:cannonball', 8), [
    ' I ',
    'ISI',
    ' I '
  ], { I: 'minecraft:iron_ingot', S: '#c:stones' }).id('kubejsstudio:cannonball')

  event.shapeless(Item.of('minecraft:wind_charge', 4), [
    '#faewilds:end_activator', '#faewilds:end_mushroom_caps',
    'minecraft:chorus_fruit', 'minecraft:charcoal'
  ]).id('kubejsstudio:wind_charge_bio')

  event.shaped(Item.of('galosphere:rope_dart', 8), [
    'I',
    'S'
  ], { I: 'enderscape:shadoline_ingot', S: '#c:strings' }).id('kubejsstudio:rope_dart_end')

  event.shapeless(Item.of('minecraft:string', 2), ['#faewilds:end_stringy'])
    .id('kubejsstudio:end_strings')
  event.shapeless(Item.of('caverns_and_chasms:cupric_torch', 4), [
    '#minecraft:coals', 'minecraft:stick', '#c:nuggets/copper'
  ]).id('caverns_and_chasms:cupric_torch')
})
