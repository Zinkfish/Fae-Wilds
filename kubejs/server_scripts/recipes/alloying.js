// BetterEnd, BCLib, Create, Galosphere, Caverns & Chasms
// Two inputs from the same metal group yield three ingots.
ServerEvents.generateData('after_mods', event => {
  function alloy(metal, ingot, experience) {
    let group = { tag: 'betterend:alloying_' + metal }
    event.json('kubejsstudio:recipe/additional_' + metal, {
      type: 'bclib:alloying',
      experience: experience,
      ingredients: [group, group],
      result: { item: ingot, count: 3 }
    })
  }

  alloy('silver', 'caverns_and_chasms:silver_ingot', 3)
  alloy('tin', 'caverns_and_chasms:tin_ingot', 2.1)
  alloy('palladium', 'galosphere:palladium_ingot', 2.1)
  alloy('zinc', 'create:zinc_ingot', 3)

  event.json('kubejsstudio:recipe/nebulite_alloy', {
    type: 'bclib:alloying',
    experience: 2.5,
    ingredients: [ { item: 'enderscape:raw_shadoline' }, { item: 'betterend:crystal_shards' } ],
    result: { item: 'enderscape:nebulite_shards' },
    smelttime: 450
  })

  event.json('kubejsstudio:recipe/totem_of_undying', {
    type: 'betterend:infusion',
    catalysts: {
      east: { item: { item: 'betterend:enchanted_membrane' } },
      north: { item: { item: 'minecraft:enchanted_golden_apple' } },
      north_east: { item: { item: 'create:experience_block' } },
      north_west: { item: { item: 'create:experience_block' } },
      south: { item: { item: 'betterend:enchanted_petal' } },
      south_east: { item: { item: 'create:experience_block' } },
      south_west: { item: { item: 'create:experience_block' } },
      west: { item: { item: 'betterend:eternal_crystal' } }
    },
    input: { item: { item: 'minecraft:clock' } },
    result: { item: 'minecraft:totem_of_undying' },
    time: 300
  })
})
