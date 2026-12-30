// Wandering Ribbit
// Restart after editing. Each merchant keeps its stock after the first visit.
// picks = 0 shows the full pool. With randomize off, picks are taken in order.
// To require a second payment, add secondCurrency and secondCost to the same row.
global.wanderingStock['wandering_ribbit:wandering_ribbit'] = {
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
    // Guaranteed offers
    {
      picks: 0, randomize: false, allowRepeats: false,
      xp: 5, multiplier: 1,
      trades: [
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, secondCurrency: 'minecraft:compass', secondCost: 1, result: 'wandering_ribbit:ribbit_map', count: 1, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 3, result: 'wandering_ribbit:ribbit_umbrella', count: 1, maxUses: 5 }
      ]
    },
    // Random Ribbits items
    {
      picks: 3, randomize: true, allowRepeats: true,
      xp: 5, multiplier: 1,
      trades: [
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:umbrella_leaf', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_door', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:toadstool', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:swamp_daisy', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:swamp_lantern', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:toadstool_stem', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:red_toadstool', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:brown_toadstool', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_stairs', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_slab', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_fence', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_fence_gate', count: 8, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:maraca', count: 1, maxUses: 5 },
        { enabled: true, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:giant_lilypad', count: 8, maxUses: 5 }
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
