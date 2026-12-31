// Wandering Lapin Vinemaker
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

global.wanderingStock['vinery:wandering_winemaker'] = {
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
    // Vineyard stock
    {
      picks: 8, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        { enabled: false, currency: 'minecraft:emerald', cost: 5, result: 'vinery:apple_tree_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:cherry_wine', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:coarse_dirt_slab', count: 3, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'vinery:dark_cherry_planks', count: 4, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'vinery:dark_cherry_sapling', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:grass_slab', count: 3, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:jungle_grape_seeds_red', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:jungle_grape_seeds_white', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'vinery:red_grape', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:red_grape_seeds', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 4, result: 'vinery:red_grapejuice', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 4, result: 'vinery:red_jungle_grapejuice', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 4, result: 'vinery:red_savanna_grapejuice', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:savanna_grape_seeds_red', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:savanna_grape_seeds_white', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:taiga_grape_seeds_red', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:taiga_grape_seeds_white', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 1, result: 'vinery:white_grape_seeds', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 4, result: 'vinery:white_grapejuice', count: 1, maxUses: 8 },
        { enabled: false, currency: 'minecraft:emerald', cost: 4, result: 'vinery:white_taiga_grapejuice', count: 1, maxUses: 8 }
      ]
    }
  ],

  // 3. Optional pools roll in addition to normal stock. Leave unused lists empty.
  // Add rows to trades using the format above. Set enabled to false to pause a pool.
  // Picks are independent. A short pool never takes choices from the next one.
  extraPools: [
    { // Pool 1
      enabled: true, picks: 3, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        // { currency: 'minecraft:emerald', cost: 1, result: 'minecraft:bread', count: 2, maxUses: 6 },
      ]
    },
    { // Pool 2
      enabled: true, picks: 3, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
      ]
    },
    { // Pool 3
      enabled: true, picks: 2, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
      ]
    },
    { // Pool 4
      enabled: true, picks: 1, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
      ]
    }
  ],

  // 4. Guaranteed picks. Each selected group adds all its eligible offers.
  guaranteedTrades: {
    picks: 1, randomize: true, allowRepeats: false,
    xp: 1, multiplier: 0.05,
    trades: [
      // Copy trade rows here. An empty list adds nothing.
    ]
  }
}
