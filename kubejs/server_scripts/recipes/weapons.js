// Create, Clockwork, Iron's Artifice, Galosphere, Species
// Each firearm repeats its deployment sequence twice, pressing after each pass.
ServerEvents.generateData('after_mods', event => {
  let gear = 'clockwork:clockwork_gear'
  let barrel = 'clockwork:crossbow_barrel'
  let components = 'irons_artifice:clockwork_components'
  let iron = 'createdeco:industrial_iron_ingot'

  function firearm(name, parts) {
    let steps = parts.map(part => ({
      type: 'create:deploying',
      ingredients: [{ item: components }, { item: part }],
      results: [{ id: components }]
    }))
    steps.push({
      type: 'create:pressing',
      ingredients: [{ item: components }],
      results: [{ id: components }]
    })
    event.json('irons_artifice:recipe/' + name, {
      type: 'create:sequenced_assembly',
      ingredient: { tag: 'quark:posts' },
      loops: 2,
      transitional_item: { id: components },
      sequence: steps,
      results: [{ id: 'irons_artifice:' + name, chance: 1 }]
    })
  }

  firearm('flintlock', [gear, components, iron])
  firearm('blunderbuss', [barrel, barrel, components, iron])
  firearm('musket', [iron, components, barrel, barrel])
  firearm('arquebus', [components, iron, gear, barrel])

  event.json('kubejsstudio:recipe/haunting/blue_bomb', {
    type: 'create:haunting',
    ingredients: [ { item: 'supplementaries:bomb' } ],
    results: [ { id: 'supplementaries:bomb_blue' } ]
  })

  event.json('kubejsstudio:recipe/deploying/bomb', {
    type: 'create:deploying',
    ingredients: [ { item: 'supplementaries:cannonball' }, { tag: 'c:gunpowders' } ],
    results: [ { id: 'supplementaries:bomb' } ]
  })

  event.json('galosphere:recipe/palladium_bomb', {
    type: 'minecraft:crafting_shaped',
    category: 'equipment',
    pattern: [
      '###',
      '#A#',
      '###'
    ],
    key: {
      '#': { item: 'galosphere:palladium_nugget' },
      A: { item: 'supplementaries:bomb' }
    },
    result: { id: 'galosphere:palladium_bomb', count: 2 }
  })

  event.json('species:recipe/smoke_bomb', {
    type: 'minecraft:crafting_shapeless',
    ingredients: [
      { item: 'species:wicked_wax' },
      { item: 'betterend:ender_dust' },
      { item: 'supplementaries:bomb' }
    ],
    result: { id: 'species:smoke_bomb', count: 2 }
  })

  event.json('clockwork:recipe/barrel_crossbow', {
    type: 'minecraft:crafting_shaped',
    pattern: [
      '#A#',
      'BCB',
      ' D '
    ],
    key: {
      '#': { item: 'clockwork:clockwork_gear' },
      A: { item: 'create:precision_mechanism' },
      B: { tag: 'c:plates/brass' },
      C: { item: 'minecraft:crossbow' },
      D: { item: 'irons_artifice:clockwork_components' }
    },
    result: { id: 'clockwork:barrel_crossbow', count: 1 }
  })

  event.json('clockwork:recipe/clockwork_arrow', {
    type: 'minecraft:crafting_shaped',
    pattern: [
      ' # ',
      ' A ',
      'BCB'
    ],
    key: {
      '#': { item: 'create:brass_ingot' },
      A: { item: 'minecraft:stick' },
      B: { item: 'minecraft:feather' },
      C: { item: 'clockwork:clockwork_gear' }
    },
    result: { id: 'clockwork:clockwork_arrow', count: 8 }
  })
})
