// Create, Clockwork, Iron's Artifice, Critters and Companions
// Keep the smithing option under its own name so Clockwork supplies the scoped crossbow.
ServerEvents.generateData('after_mods', event => {
  event.json('faewilds:recipe/clockwork_components_smithing', {
    type: 'minecraft:smithing_transform',
    template: { item: 'clockwork:crossbow_barrel' },
    base: { item: 'create:precision_mechanism' },
    addition: { item: 'clockwork:clockwork_gear' },
    result: { id: 'irons_artifice:clockwork_components', count: 1 }
  })

  event.json('irons_artifice:recipe/clockwork_components', {
    type: 'create:mechanical_crafting',
    accept_mirrored: false,
    pattern: [
      ' A ',
      'ABC',
      ' C '
    ],
    key: {
      A: { tag: 'c:ingots/brass' },
      B: { item: 'create:precision_mechanism' },
      C: { item: 'clockwork:clockwork_gear' }
    },
    result: { id: 'irons_artifice:clockwork_components', count: 1 }
  })

  event.json('clockwork:recipe/crossbow_barrel', {
    type: 'create:item_application',
    ingredients: [ { tag: 'quark:posts' }, { tag: 'c:plates/brass' } ],
    results: [ { id: 'clockwork:crossbow_barrel' } ]
  })

  event.json('clockwork:recipe/clockwork_gear', {
    type: 'create:item_application',
    ingredients: [ { item: 'create:cogwheel' }, { tag: 'c:plates/brass' } ],
    results: [ { id: 'clockwork:clockwork_gear' } ]
  })

  event.json('kubejsstudio:recipe/mechanical_dragonfly', {
    type: 'create:sequenced_assembly',
    ingredient: { item: 'caverns_and_chasms:living_flesh' },
    loops: 2,
    results: [ { chance: 1, id: 'clockwork:dragonfly_spawn_egg' } ],
    sequence: [
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'crittersandcompanions:gold_dragonfly_armor' },
          { item: 'crittersandcompanions:gold_dragonfly_armor' }
        ],
        results: [ { id: 'crittersandcompanions:gold_dragonfly_armor' } ]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'crittersandcompanions:gold_dragonfly_armor' },
          { item: 'irons_artifice:clockwork_components' }
        ],
        results: [ { id: 'crittersandcompanions:gold_dragonfly_armor' } ]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'crittersandcompanions:gold_dragonfly_armor' },
          { item: 'clockwork:clockwork_gear' }
        ],
        results: [ { id: 'crittersandcompanions:gold_dragonfly_armor' } ]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'crittersandcompanions:gold_dragonfly_armor' },
          { item: 'clockwork:clockwork_gear' }
        ],
        results: [ { id: 'crittersandcompanions:gold_dragonfly_armor' } ]
      },
      {
        type: 'create:filling',
        ingredients: [
          { item: 'crittersandcompanions:gold_dragonfly_armor' },
          {
            type: 'neoforge:single',
            amount: 500,
            fluid: 'supplementaries:lumisene'
          }
        ],
        results: [ { id: 'crittersandcompanions:gold_dragonfly_armor' } ]
      },
      {
        type: 'create:deploying',
        ingredients: [
          { item: 'crittersandcompanions:gold_dragonfly_armor' },
          { item: 'crittersandcompanions:dragonfly_wing' }
        ],
        results: [ { id: 'crittersandcompanions:gold_dragonfly_armor' } ]
      }
    ],
    transitional_item: { id: 'crittersandcompanions:gold_dragonfly_armor' }
  })
})
