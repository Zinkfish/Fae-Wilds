// Create, Caverns & Chasms
// Raw blocks yield nine times the single ore output, including experience.
ServerEvents.generateData('after_mods', event => {
  function crush(metal, block) {
    let count = block ? 9 : 1
    let tag = (block ? 'c:storage_blocks/raw_' : 'c:raw_materials/') + metal
    let crushed = 'create:crushed_raw_' + metal
    let xp = metal == 'gold' ? count * 2 : count
    let recipe = {
      type: 'create:crushing',
      ingredients: [{ tag: tag }],
      results: [
        { id: crushed, count: count },
        { id: 'create:experience_nugget', count: xp, chance: 0.75 },
        { id: crushed, count: count, chance: 0.5 }
      ],
      processing_time: 400
    }
    if (metal == 'silver' || metal == 'tin') {
      recipe['neoforge:conditions'] = [{
        type: 'neoforge:not',
        value: { type: 'neoforge:tag_empty', tag: tag }
      }]
    }
    event.json('create:recipe/crushing/raw_' + metal + (block ? '_block' : ''), recipe)
  }

  let metals = ['copper', 'gold', 'iron', 'silver', 'tin', 'zinc']
  metals.forEach(metal => {
    crush(metal, false)
    crush(metal, true)
  })

  event.json('create:recipe/splashing/soul_sand', {
    type: 'create:splashing',
    ingredients: [ { item: 'minecraft:soul_sand' } ],
    results: [ { id: 'minecraft:quartz', count: 4, chance: 0.125 } ]
  })
})

ServerEvents.recipes(event => {
  event.remove({ id: 'create:crushing/tuff' })
  event.remove({ id: 'create:crushing/tuff_recycling' })
  event.remove({ id: 'create:splashing/gravel' })
})
