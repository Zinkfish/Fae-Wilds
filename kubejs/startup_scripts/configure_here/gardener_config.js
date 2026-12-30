// Wandering Lapin Gardener
// Restart after editing. Changes apply when a merchant first rolls stock.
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

global.wanderingStock['bloomingnature:wandering_gardener'] = {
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
    // Garden stock
    {
      picks: 8, randomize: true, allowRepeats: false,
      xp: 15, multiplier: 0.05,
      trades: [
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:begonie', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:bird_of_paradise', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:bluebell', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:bottlebrushes', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:cardinal', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:cattail', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:daphne', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:dry_bush', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:dry_bush_tall', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:dry_grass', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:flowering_lily_pad', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:foxglove_pink', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:foxglove_white', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:freesia_pink', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:freesia_yellow', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:genisteae', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:goatsbeard', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:hyssop', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:joe_pye', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:jungle_fern', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:lupine_blue', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:lupine_purple', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:mountain_laurel', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:mountain_snowbell', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:pampas_grass', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:reed', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:white_orchid', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:wild_vines', count: 4, maxUses: 3 },
        { enabled: true, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:sunflower', count: 2, maxUses: 10 }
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
