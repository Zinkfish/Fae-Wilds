// Wandering Ribbit
// Restart after editing. Changes apply when a merchant first rolls stock.
// The Ribbit rolls fresh stock when paid a shard while crouching.
// Reopening the menu keeps the same prices, offers and remaining uses.
//
// Pool settings apply separately to each trades list.
//   picks         How many offers to draw. Use 0 for every eligible row once.
//   randomize     true draws at random. false takes rows in file order.
//   allowRepeats  true lets one row fill multiple slots in a random draw with picks > 0.
//                 Defaults to false. Without repeats, draws stop when the list runs out.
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
//   stockGroup               Optional name for a shared purchase limit on this merchant.
// Give all rows in a group the same maxUses. Each purchase spends one use, regardless
// of currency or output count. Omit stockGroup to give an offer independent stock.
// Keep each payment and result within one stack. Leave at least one eligible offer
// across all sections. An empty final selection falls back to the original stock.
//
// Example: sell four apples for one diamond OR three emeralds, six purchases total.
// Copy both rows into customTrades.trades without the comment marks. Keep picks at 0
// to show both prices. The limit is shared by everyone trading with this merchant.
//   { currency: 'minecraft:diamond', cost: 1, result: 'minecraft:apple', count: 4, maxUses: 6, stockGroup: 'apples' },
//   { currency: 'minecraft:emerald', cost: 3, result: 'minecraft:apple', count: 4, maxUses: 6, stockGroup: 'apples' },

global.wanderingStock['wandering_ribbit:wandering_ribbit'] = {
  // Set to false to leave this merchant entirely under its original trading rules.
  enabled: true,

  // 1. Custom trades. With picks set to 0, all enabled rows are added.
  // The example below stays inactive until you change its enabled flag to true.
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
