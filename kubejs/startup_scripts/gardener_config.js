// Wandering Lapin Gardener
// Restart after editing. Each merchant keeps its stock after the first visit.
// picks = 0 shows the full pool. With randomize off, picks are taken in order.
// To require a second payment, add secondCurrency and secondCost to the same row.
global.wanderingStock['bloomingnature:wandering_gardener'] = {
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
