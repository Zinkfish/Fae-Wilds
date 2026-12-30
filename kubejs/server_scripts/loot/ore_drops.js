// Minecraft, Meadow, Resource Nether Ores
// Roll the base amount first so Fortune and explosion decay affect the final stack.
ServerEvents.generateData('after_mods', event => {
  global.faeOreDrops.forEach(ore => {
    let path = ore.ore.replace(':', ':loot_table/blocks/')
    let silkTouch = {
      condition: 'minecraft:match_tool',
      predicate: {
        predicates: {
          'minecraft:enchantments': [{ enchantments: 'minecraft:silk_touch', levels: { min: 1 } }]
        }
      }
    }
    let drops = {
      type: 'minecraft:item',
      name: ore.drop,
      functions: [
        {
          function: 'minecraft:set_count',
          count: { type: 'minecraft:uniform', min: ore.min, max: ore.max }
        },
        {
          function: 'minecraft:apply_bonus',
          enchantment: 'minecraft:fortune',
          formula: 'minecraft:ore_drops'
        },
        { function: 'minecraft:explosion_decay' }
      ]
    }
    event.json(path, {
      type: 'minecraft:block',
      pools: [{
        name: 'main',
        rolls: 1,
        entries: [{
          type: 'minecraft:alternatives',
          children: [
            { type: 'minecraft:item', name: ore.ore, conditions: [silkTouch] },
            drops
          ]
        }]
      }]
    })
  })
})
