// Wandering Lapin Adventurer
// Restart after editing. Changes apply when a merchant first rolls stock.
// Reopening the menu keeps the same prices, offers and remaining uses.
//
// Pool settings apply separately to each trades list.
//   picks         Number of choices to draw. One stockGroup counts as one choice.
//                 Each ungrouped row is a separate choice. Use 0 to show all choices once.
//   randomize     true gives every choice equal odds. false uses the first eligible
//                 row of each group to determine its position in the list.
//   allowRepeats  With randomize on and picks above 0, true allows another draw of
//                 the same choice, including all its payment options. The default is false.
//   xp            Merchant XP per sale. Player XP orbs are handled separately.
//   multiplier    Scales demand-based increases to the first payment. Use 0 to ignore
//                 demand. These merchants start at zero demand, so base prices usually hold.
// A row can override xp and multiplier for that offer alone.
//
// Each entry in trades describes one offer.
//   enabled                  false skips that row. Omit it or use true to include it.
//   currency, cost           Item ID and quantity for the first payment.
//   maxCost                  Optional upper price. The roll includes both cost and maxCost.
//   secondCurrency, secondCost   Both fields together require an additional payment.
//   result, count            Item ID and quantity the player receives per purchase.
//   maxUses                  Purchases available before this offer sells out.
//   stockGroup               Optional name linking payment options and their stock.
// Keep alternatives in the same trades list. Drawing the group shows all its eligible
// rows together. Disabled and out-of-season rows are skipped before the draw.
// Separate lists draw independently, but matching group names still share stock.
// Give all rows in a group the same maxUses. Each purchase spends one use, regardless
// of currency or output count. Omit stockGroup to give an offer independent stock.
// Keep each payment and result within one stack. Leave at least one eligible offer
// across all sections. An empty final selection falls back to the original stock.
//
// Example with two equally likely choices. Set picks to 1 and randomize to true.
// Copy the three rows into one trades list and remove their comment marks.
// A draw gives either both apple prices (six purchases total) or the bread offer.
//   { currency: 'minecraft:diamond', cost: 1, result: 'minecraft:apple', count: 4, maxUses: 6, stockGroup: 'apples' },
//   { currency: 'minecraft:emerald', cost: 3, result: 'minecraft:apple', count: 4, maxUses: 6, stockGroup: 'apples' },
//   { currency: 'minecraft:iron_ingot', cost: 1, result: 'minecraft:bread', count: 1, maxUses: 3 },

global.wanderingStock['minecraft:wandering_trader'] = {
  // Set to false to leave this merchant entirely under its original trading rules.
  enabled: true,

  // 1. Custom trades. With picks set to 0, all enabled rows are added.
  // The example below stays inactive until you change its enabled flag to true.
  customTrades: {
    picks: 0, randomize: false, xp: 1, multiplier: 0.05,
    trades: [
      { enabled: false, currency: 'dotcoinmod:copper_coin', cost: 2, secondCurrency: 'minecraft:gold_ingot', secondCost: 1, result: 'minecraft:apple', count: 4, maxUses: 6 }
    ]
  },

  // 2. Original trades. Set enabled to false to exclude an offer.
  normalTrades: [
    // Common offers
    {
      picks: 5, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:acacia_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:allium', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:azure_bluet', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:beetroot_seeds', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:birch_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:black_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:blue_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:blue_orchid', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:brain_coral_block', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:brown_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:brown_mushroom', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:bubble_coral_block', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:cactus', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:cherry_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:cornflower', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:cyan_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:dandelion', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:dark_oak_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:fern', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:fire_coral_block', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'minecraft:glowstone', count: 1, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:gray_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:green_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:horn_coral_block', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:jungle_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:kelp', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:light_blue_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:light_gray_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:lily_of_the_valley', count: 1, maxUses: 7 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:lily_pad', count: 2, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:lime_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:magenta_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:mangrove_propagule', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:melon_seeds', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:moss_block', count: 2, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:nautilus_shell', count: 1, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:oak_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:orange_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:orange_tulip', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:oxeye_daisy', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:pink_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:pink_tulip', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:pointed_dripstone', count: 2, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:poppy', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:pumpkin', count: 1, maxUses: 4 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:pumpkin_seeds', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:purple_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:red_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:red_mushroom', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:red_sand', count: 4, maxUses: 6 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:red_tulip', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:rooted_dirt', count: 2, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:sand', count: 8, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'minecraft:sea_pickle', count: 1, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 4, result: 'minecraft:slime_ball', count: 1, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:small_dripleaf', count: 2, maxUses: 5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:spruce_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:sugar_cane', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:tube_coral_block', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:vine', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:wheat_seeds', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:white_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:white_tulip', count: 1, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:yellow_dye', count: 3, maxUses: 12 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'natures_spirit:anemone', count: 2, maxUses: 12, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:aspen_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'natures_spirit:black_iris', count: 2, maxUses: 12, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'natures_spirit:blue_iris', count: 2, maxUses: 12, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:blue_wisteria_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:cedar_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:cypress_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:fir_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:ghaf_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'natures_spirit:hibiscus', count: 2, maxUses: 12, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:joshua_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:larch_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'natures_spirit:lotus_flower', count: 2, maxUses: 12, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:mahogany_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:olive_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:orange_maple_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:palo_verde_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:pink_wisteria_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:purple_wisteria_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:red_maple_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'natures_spirit:red_moss_block', count: 2, maxUses: 5, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:redwood_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:saxaul_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:sugi_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:white_wisteria_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:willow_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'natures_spirit:yellow_maple_sapling', count: 5, maxUses: 8, multiplier: 0.5 },
        { enabled: false, currency: 'minecraft:emerald', cost: 6, result: 'supplementaries:flax_seeds', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 10, result: 'supplementaries:globe', count: 1, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 12, result: 'supplementaries:globe_sepia', count: 1, maxUses: 3 }
      ]
    },
    // Rare offers
    {
      picks: 1, randomize: false, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        { enabled: false, currency: 'minecraft:emerald', cost: 6, result: 'minecraft:blue_ice', count: 1, maxUses: 6 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'minecraft:gunpowder', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:packed_ice', count: 1, maxUses: 6 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:podzol', count: 3, maxUses: 6 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:pufferfish_bucket', count: 1, maxUses: 4 },
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'minecraft:tropical_fish_bucket', count: 1, maxUses: 4 },
        // start and end limit an offer to a range of Ecliptic Seasons solar terms.
        // Remove both to make it eligible year-round.
        { enabled: false, currency: 'minecraft:wheat', cost: 64, result: 'eclipticseasons:spring_greenhouse_essence', count: 1, maxUses: 1, xp: 100, multiplier: 0, start: 'SPRING_EQUINOX', end: 'BEGINNING_OF_SUMMER' },
        { enabled: false, currency: 'minecraft:melon', cost: 48, result: 'eclipticseasons:summer_greenhouse_essence', count: 1, maxUses: 1, xp: 100, multiplier: 0, start: 'SUMMER_SOLSTICE', end: 'BEGINNING_OF_AUTUMN' },
        { enabled: false, currency: 'minecraft:pumpkin', cost: 64, secondCurrency: 'minecraft:carrot', secondCost: 64, result: 'eclipticseasons:autumn_greenhouse_essence', count: 1, maxUses: 1, xp: 100, multiplier: 0, start: 'AUTUMNAL_EQUINOX', end: 'BEGINNING_OF_WINTER' },
        { enabled: false, currency: 'minecraft:sweet_berries', cost: 64, result: 'eclipticseasons:winter_greenhouse_essence', count: 1, maxUses: 1, xp: 100, multiplier: 0, start: 'WINTER_SOLSTICE', end: 'BEGINNING_OF_SPRING' }
      ]
    }
  ],

  // 3. Optional pools roll in addition to normal stock. Leave unused lists empty.
  // Add rows to trades using the format above. Set enabled to false to pause a pool.
  // Picks are independent. A short pool never takes choices from the next one.
  extraPools: [
    { // Pool 1 - Surface explorer maps
      enabled: true, picks: 2, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        // { currency: 'minecraft:emerald', cost: 1, result: 'minecraft:bread', count: 2, maxUses: 6 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'minecraft:mangrove_swamp', color: -6034924, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'minecraft:badlands', color: -6034924, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'minecraft:mushroom_fields', color: -6034924, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'minecraft:cherry_grove', color: -6034924, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'natures_spirit:windswept_sugi_forest', color: -6034924, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'minecraft:wisteria_forest', color: -6034924, count: 1, maxUses: 1, xp: 15 }
      ]
    },
    { // Pool 2 - Cave explorer maps
      enabled: true, picks: 2, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'minecraft:lush_cave', color: -5542892, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'minecraft:dripstone_cave', color: -5542892, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'galosphere:pink_salt_caves', color: -5542892, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'galosphere:crystal_canyons', color: -5542892, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'galosphere:lichen_caves', color: -5542892, count: 1, maxUses: 1, xp: 15 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 50, maxCost: 50, result: 'quark:pathfinders_quill', biome: 'quark:glimmering_weald', color: -5542892, count: 1, maxUses: 1, xp: 15 }
      ]
    },
    { // Pool 3 - Common knick knacks
      enabled: true, picks: 5, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled:true, currency: 'dotcoinmod:copper_coin', cost: 50, secondCurrency: 'dotcoinmod:iron_coin', secondCost: 2, result: 'create:asurine', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:copper_coin', cost: 50, secondCurrency: 'dotcoinmod:iron_coin', secondCost: 2, result: 'create:ochrum', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:copper_coin', cost: 50, secondCurrency: 'dotcoinmod:iron_coin', secondCost: 2, result: 'create:crimsite', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:copper_coin', cost: 50, secondCurrency: 'dotcoinmod:iron_coin', secondCost: 2, result: 'create:veridium', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:copper_coin', cost: 50, secondCurrency: 'dotcoinmod:iron_coin', secondCost: 2, result: 'create:limestone', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 1, result: 'natures_spirit:white_chalk', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 1, result: 'naturalist:shellstone', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 1, result: 'mobtowers:seeping_grimstone', count: 32, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:red_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:orange_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:yellow_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:green_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:blue_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:indigo_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:violet_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:white_corundum', count: 4, maxUses: 20},
        {enabled:true, currency: 'dotcoinmod:iron_coin', cost: 5, result: 'quark:black_corundum', count: 4, maxUses: 20}
      ]
    },
    { // Pool 4 - Treasure
      enabled: true, picks: 1, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 20, result: 'netherexp:sanctum_compass', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 20, result: 'betterend:enchanted_membrane', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 20, result: 'minecraft:sniffer_egg', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'quark:diamond_heart', count: 1, maxUses: 1}
      ]
    }
  ],

  // 4. Guaranteed picks. Each selected group adds all its eligible offers.
  // The Adventurer always offers one of Quark's biome quills.
  // biome sets the destination ID. color is the signed ARGB tint for the quill.
  // Remove maxCost for a fixed price. The compass is the second payment.
  guaranteedTrades: {
    picks: 1, randomize: true, allowRepeats: false,
    xp: 15, multiplier: 0.2,
    trades: [
      { enabled: false, currency: 'minecraft:emerald', cost: 8, maxCost: 14, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:snowy_plains', color: -8395521, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 8, maxCost: 14, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:windswept_hills', color: -7697782, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 8, maxCost: 14, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:dark_forest', color: -16754422, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 8, maxCost: 14, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:desert', color: -3360434, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 8, maxCost: 14, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:savanna', color: -6576798, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 12, maxCost: 18, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:swamp', color: -14534897, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 12, maxCost: 18, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:mangrove_swamp', color: -14534897, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 12, maxCost: 18, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:old_growth_pine_taiga', color: -10796513, count: 1, maxUses: 12, xp: 15 },
      { enabled: false, currency: 'minecraft:emerald', cost: 16, maxCost: 22, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:flower_forest', color: -3258654, count: 1, maxUses: 12, xp: 20 },
      { enabled: false, currency: 'minecraft:emerald', cost: 16, maxCost: 22, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:jungle', color: -14502400, count: 1, maxUses: 12, xp: 20 },
      { enabled: false, currency: 'minecraft:emerald', cost: 16, maxCost: 22, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:bamboo_jungle', color: -12721641, count: 1, maxUses: 12, xp: 20 },
      { enabled: false, currency: 'minecraft:emerald', cost: 16, maxCost: 22, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:badlands', color: -3768542, count: 1, maxUses: 12, xp: 20 },
      { enabled: false, currency: 'minecraft:emerald', cost: 20, maxCost: 26, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:mushroom_fields', color: -11713933, count: 1, maxUses: 12, xp: 20 },
      { enabled: false, currency: 'minecraft:emerald', cost: 20, maxCost: 26, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:ice_spikes', color: -14761783, count: 1, maxUses: 12, xp: 20 },
      { enabled: false, currency: 'minecraft:emerald', cost: 20, maxCost: 26, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'quark:pathfinders_quill', biome: 'minecraft:cherry_grove', color: -1463832, count: 1, maxUses: 12, xp: 20 }
    ]
  }
}
