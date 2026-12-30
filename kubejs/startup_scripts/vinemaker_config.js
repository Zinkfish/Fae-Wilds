// Wandering Lapin Vinemaker
// Restart after editing. Each merchant keeps its stock after the first visit.
// picks = 0 shows the full pool. With randomize off, picks are taken in order.
// To require a second payment, add secondCurrency and secondCost to the same row.
global.wanderingStock['vinery:wandering_winemaker'] = {
  enabled: true,

  // 1. Custom trades. Every enabled row here is added to the normal stock.
  // Remove both second payment fields for a single currency.
  customTrades: {
    picks: 0, randomize: false, xp: 1, multiplier: 0.05,
    trades: [
      { enabled: false, currency: 'kubejs:adventure_coin', cost: 2, secondCurrency: 'minecraft:gold_ingot', secondCost: 1, result: 'minecraft:apple', count: 4, maxUses: 6 }
    ]
  },

  // 2. Original trades. Set enabled to false to exclude an offer.
  normalTrades: [
    // Vineyard stock
    {
      picks: 8, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        { enabled: true, currency: 'minecraft:emerald', cost: 5, result: 'vinery:apple_tree_sapling', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:cherry_wine', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:coarse_dirt_slab', count: 3, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 3, result: 'vinery:dark_cherry_planks', count: 4, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 3, result: 'vinery:dark_cherry_sapling', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:grass_slab', count: 3, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:jungle_grape_seeds_red', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:jungle_grape_seeds_white', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'vinery:red_grape', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:red_grape_seeds', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 4, result: 'vinery:red_grapejuice', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 4, result: 'vinery:red_jungle_grapejuice', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 4, result: 'vinery:red_savanna_grapejuice', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:savanna_grape_seeds_red', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:savanna_grape_seeds_white', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:taiga_grape_seeds_red', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:taiga_grape_seeds_white', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 1, result: 'vinery:white_grape_seeds', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 4, result: 'vinery:white_grapejuice', count: 1, maxUses: 8 },
        { enabled: true, currency: 'minecraft:emerald', cost: 4, result: 'vinery:white_taiga_grapejuice', count: 1, maxUses: 8 }
      ]
    }
  ],

  // 3. Guaranteed slots. Randomly draw this many extra offers from this list.
  guaranteedTrades: {
    picks: 1, randomize: true, allowRepeats: false,
    xp: 1, multiplier: 0.05,
    trades: [
      // Copy trade rows here. An empty list adds nothing.
    ]
  }
}
