// Hearth & Timber, Let's Do Every Compat, Meadow, Create, Quark, Caverns & Chasms
// Replaces full shingle recipes with cutting, pressing, spout filling and patchwork crafting.
// Keep the full tag for compatibility. Only plank discovery skips patchwork and terracotta.
const WOODEN_SHINGLES = /^(?:hearth_and_timber:|letsdoeverycompat:ldh\/).*_shingles$/

ServerEvents.tags('item', event => {
  event.add('hearth_and_timber:wooden_shingles', WOODEN_SHINGLES)
})

ServerEvents.recipes(event => {
  let honeyPerShingleMb = 125
  let waterPerShingleMb = 125
  let fullShingles = /^.+[:_\/]shingles$/
  let materials = {}

  // Read resolved ingredients before removal so generated wood swaps use their actual planks.
  event.forEachRecipe({ output: WOODEN_SHINGLES, input: /_(planks|slab)$/ }, recipe => {
    let output = recipe.originalRecipeResult.id
    if (output == 'hearth_and_timber:patchwork_shingles' ||
        output == 'hearth_and_timber:terracotta_shingles') return

    let wood = materials[output] || { planks: [], slabs: [] }
    let ingredients = recipe.originalRecipeIngredients
    for (let i = 0; i < ingredients.length; i++) {
      let ids = ingredients[i].itemIds
      for (let j = 0; j < ids.length; j++) {
        let id = ids[j]
        if (id.endsWith('_planks') && !wood.planks.includes(id)) wood.planks.push(id)
        if (id.endsWith('_slab') && !wood.slabs.includes(id)) wood.slabs.push(id)
      }
    }
    materials[output] = wood
  })

  // Includes quark:shingles and all *_shingles, leaving shape recipes intact.
  event.remove({ output: fullShingles })

  event.custom({
    type: 'create:pressing',
    ingredients: [{ item: 'create:copper_sheet' }],
    results: [{ id: 'create:copper_shingles', count: 2 }]
  }).id('kubejs:pressing/copper_shingles')

  function fillShingle(input, fluid, output) {
    event.custom({
      type: 'create:filling',
      ingredients: [{ item: input }, fluid],
      results: [{ id: output, count: 1 }]
    }).id('kubejs:filling/' + output.replace(':', '/'))
  }

  let copperStages = ['', 'exposed_', 'weathered_', 'oxidized_']
  copperStages.forEach(stage => {
    fillShingle(
      `create:${stage}copper_shingles`,
      { type: 'neoforge:tag', tag: 'c:honey', amount: honeyPerShingleMb },
      `create:waxed_${stage}copper_shingles`
    )
  })

  // The original flooded recipe uses one bucket for eight shingles.
  fillShingle(
    'caverns_and_chasms:dripstone_shingles',
    { type: 'neoforge:single', fluid: 'minecraft:water', amount: waterPerShingleMb },
    'caverns_and_chasms:flooded_dripstone_shingles'
  )

  function cutShingles(input, output) {
    event.custom({
      type: 'minecraft:stonecutting',
      ingredient: { item: input },
      result: { id: output, count: 1 }
    }).id('kubejs:stonecutting/' + output.replace(':', '/'))
  }

  cutShingles('minecraft:terracotta', 'hearth_and_timber:terracotta_shingles')
  cutShingles('minecraft:terracotta', 'quark:shingles')
  cutShingles('minecraft:dripstone_block', 'caverns_and_chasms:dripstone_shingles')
  cutShingles('minecraft:dripstone_block', 'caverns_and_chasms:chiseled_dripstone_shingles')

  let colors = [
    'white', 'orange', 'magenta', 'light_blue', 'yellow', 'lime', 'pink', 'gray',
    'light_gray', 'cyan', 'purple', 'blue', 'brown', 'green', 'red', 'black'
  ]
  colors.forEach(color => {
    cutShingles(`minecraft:${color}_terracotta`, `quark:${color}_shingles`)
  })

  let woodenShingles = []
  Object.keys(materials).forEach(output => {
    let wood = materials[output]
    if (!wood.planks.length && wood.slabs.length == 1) {
      let plank = wood.slabs[0].replace(/_slab$/, '_planks')
      if (Item.exists(plank)) wood.planks.push(plank)
    }
    if (wood.planks.length != 1) {
      console.warn(`No unique plank for ${output}, found [${wood.planks}]`)
      return
    }
    event.custom({
      type: 'meadow:woodcutting',
      inputItem: { item: wood.planks[0] },
      outputItem: { id: output, count: 1 }
    }).id('kubejs:woodcutting/' + output.replace(':', '/'))
    woodenShingles.push({ item: output })
  })

  if (!woodenShingles.length) {
    console.warn('Skipping patchwork shingles because no wooden shingles were found')
    return
  }
  event.custom({
    type: 'minecraft:crafting_shaped',
    pattern: [
      'WT',
      'TW'
    ],
    key: {
      W: woodenShingles,
      T: { item: 'hearth_and_timber:terracotta_shingles' }
    },
    result: { id: 'hearth_and_timber:patchwork_shingles', count: 4 }
  }).id('kubejs:crafting/patchwork_shingles')
})
