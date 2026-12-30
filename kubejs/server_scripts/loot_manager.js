// Minecraft, BetterEnd, Galosphere, Design n' Decor, Mob Towers
// Apply item restrictions before enchantment rerolls and write each loot table once.

function filterRemovedLoot(node) {
  if (!node || typeof node != 'object') return
  if (node.type == 'minecraft:item' && global.isRemovedId(node.name)) {
    node.type = 'minecraft:empty'
    delete node.name
    delete node.functions
    return
  }
  Object.keys(node).forEach(key => filterRemovedLoot(node[key]))
}

function checkRewardPools(node) {
  if (!node || typeof node != 'object') return
  if (Array.isArray(node.functions)) {
    node.functions.forEach(fn => {
      let fallback = '#minecraft:in_enchanting_table'
      let blocked = global.blockedEnchantments
      if (fn.function == 'minecraft:enchant_randomly' || fn.function == 'minecraft:enchant_with_levels') {
        if (typeof fn.options == 'string' && blocked.includes(fn.options)) fn.options = fallback
        if (Array.isArray(fn.options) && fn.options.some(id => blocked.includes(id))) {
          let allowed = fn.options.filter(id => !blocked.includes(id))
          fn.options = allowed.length ? allowed : fallback
        }
        return
      }
      if (node.name != 'minecraft:book' || fn.function != 'minecraft:set_enchantments') return
      let ids = Object.keys(fn.enchantments)
      if (!ids.length || !ids.every(id => global.blockedEnchantments.includes(id))) return
      fn.function = 'minecraft:enchant_randomly'
      fn.options = fallback
      delete fn.enchantments
      delete fn.add
    })
  }
  Object.keys(node).forEach(key => checkRewardPools(node[key]))
}

function skipInvalidBlockLoot(event) {
  let skip = { 'neoforge:conditions': [{ type: 'neoforge:false' }] }

  // Mob Towers 1.0.8 includes a file named .json with no block or item name.
  event.json('mobtowers:loot_table/blocks/', skip)

  // Design n' Decor 2.2b gates its recipes on Dye Depot but ships the loot unconditionally.
  let colors = [
    'amber', 'aqua', 'beige', 'coral', 'forest', 'ginger', 'indigo', 'maroon',
    'mint', 'navy', 'olive', 'rose', 'slate', 'tan', 'teal', 'verdant'
  ]
  let variants = [
    'cogwheel', 'container', 'dark_metal_block', 'dark_metal_plating', 'display_board',
    'flywheel', 'industrial_cogwheel', 'large_cogwheel', 'large_fan',
    'large_industrial_cogwheel', 'large_metal_girder', 'sheet_metal',
    'small_deepslate_tiles', 'stone_metal', 'velvet_block'
  ]

  function skipMissing(name) {
    if (!Item.exists('dndecor:' + name)) event.json('dndecor:loot_table/blocks/' + name, skip)
  }

  colors.forEach(color => {
    variants.forEach(variant => skipMissing(color + '_' + variant))
    skipMissing('solid_' + color + '_container')
  })
}

ServerEvents.generateData('after_mods', event => {
  skipInvalidBlockLoot(event)

  let reroll = global.blockedEnchantments.length > 0
  let rewards = JSON.parse(JsonIO.readString('kubejs/config/enchantment_loot.json'))
  let drops = JSON.parse(JsonIO.readString('kubejs/config/removed_item_sources.json')).loot

  // The fishing reward lives in rewards. Both filters see it even with rerolls disabled.
  function register(path, table, enchanted, custom) {
    let original = JSON.stringify(table)
    filterRemovedLoot(table)
    if (enchanted && reroll) {
      checkRewardPools(table)
      if (!table.functions) table.functions = []
      table.functions.push({ function: 'kubejs:enchantment_rewards' })
    }
    if (custom || JSON.stringify(table) != original) event.json(path, table)
  }

  Object.keys(rewards).forEach(path => register(path, rewards[path], true, false))
  Object.keys(drops).forEach(path => register(path, drops[path], false, false))

  // The pack defines these quest tables even when both restriction lists are empty.
  function request(id, weight, min, max) {
    let entry = {
      type: 'minecraft:item',
      name: id,
      weight: weight,
      functions: [{
        function: 'minecraft:set_count',
        count: { type: 'minecraft:uniform', min: min, max: max }
      }]
    }
    if (!id.startsWith('#')) return entry

    // Roll the group once, then pick one member so larger tags have no extra weight.
    let member = { type: 'minecraft:tag', name: id.substring(1), expand: true }
    return {
      type: 'minecraft:loot_table',
      weight: weight,
      functions: entry.functions,
      value: { pools: [{ rolls: 1, entries: [member] }] }
    }
  }

  function requests(tier, entries) {
    let path = 'gameplay/mining_quests/requests/' + tier
    register('galosphere:loot_table/' + path, {
      type: 'minecraft:chest',
      random_sequence: 'galosphere:' + path,
      pools: [{ name: 'main', rolls: 1, entries: entries }]
    }, false, true)
  }

  requests('common', [
    request('minecraft:dirt', 12, 12, 24),
    request('#c:stones', 10, 8, 16),
    request('minecraft:rotten_flesh', 7, 2, 5),
    request('minecraft:raw_copper', 7, 8, 15),
    request('minecraft:pointed_dripstone', 5, 1, 5)
  ])

  requests('epic', [
    request('galosphere:raw_palladium', 12, 3, 10),
    request('minecraft:copper_block', 12, 1, 2),
    request('minecraft:iron_block', 10, 1, 2),
    request('minecraft:lapis_lazuli', 10, 6, 10),
    request('minecraft:redstone', 10, 6, 10),
    request('galosphere:pink_salt_shard', 7, 1, 5),
    request('galosphere:lumiere_shard', 7, 1, 5),
    request('caverns_and_chasms:tin_block', 10, 1, 2)
  ])

  requests('rare', [
    request('minecraft:glow_ink_sac', 12, 3, 8),
    request('minecraft:tuff', 10, 3, 10),
    request('minecraft:spider_eye', 10, 2, 4),
    request('minecraft:raw_iron', 10, 3, 10),
    request('minecraft:raw_gold', 7, 3, 10),
    request('minecraft:amethyst_shard', 7, 8, 20),
    request('caverns_and_chasms:raw_silver', 7, 3, 10),
    request('create:raw_zinc', 10, 3, 10)
  ])

  register('galosphere:loot_table/gameplay/mining_quests/gifts/epic', {
    type: 'minecraft:gift',
    random_sequence: 'galosphere:gameplay/mining_quests/gifts/epic',
    pools: [
      {
        rolls: 1.0,
        bonus_rolls: 0.0,
        name: 'main',
        entries: [
          {
            name: 'minecraft:enchanted_golden_apple',
            weight: 10,
            type: 'minecraft:item'
          },
          {
            functions: [
              {
                count: { min: 5.0, max: 8.0, type: 'minecraft:uniform' },
                add: false,
                function: 'minecraft:set_count'
              }
            ],
            name: 'galosphere:opal_flakes',
            weight: 7,
            type: 'minecraft:item'
          },
          {
            name: 'minecraft:book',
            type: 'minecraft:item',
            functions: [ { function: 'minecraft:enchant_randomly' } ]
          },
          {
            name: 'galosphere:faith_armor_trim_smithing_template',
            weight: 5,
            type: 'minecraft:item'
          },
          { name: 'galosphere:broken_echo_bell', weight: 5, type: 'minecraft:item' },
          {
            functions: [
              {
                zoom: 4,
                skip_existing_chunks: false,
                destination: 'galosphere:on_ancient_city_map',
                decoration: 'galosphere:ancient_city',
                function: 'minecraft:exploration_map'
              },
              {
                name: { translate: 'filled_map.galosphere.ancient_city' },
                target: 'item_name',
                function: 'minecraft:set_name'
              }
            ],
            name: 'minecraft:map',
            weight: 5,
            type: 'minecraft:item'
          }
        ]
      }
    ]
  }, true, true)
})
