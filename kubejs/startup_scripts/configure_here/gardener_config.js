// Wandering Lapin Gardener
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

global.wanderingStock['bloomingnature:wandering_gardener'] = {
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
    // Garden stock
    {
      picks: 8, randomize: true, allowRepeats: false,
      xp: 15, multiplier: 0.05,
      trades: [
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:begonie', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:bird_of_paradise', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:bluebell', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:bottlebrushes', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:cardinal', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:cattail', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:daphne', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:dry_bush', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:dry_bush_tall', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:dry_grass', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:flowering_lily_pad', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:foxglove_pink', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:foxglove_white', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:freesia_pink', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:freesia_yellow', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:genisteae', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:goatsbeard', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:hyssop', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:joe_pye', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:jungle_fern', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:lupine_blue', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:lupine_purple', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:mountain_laurel', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:mountain_snowbell', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:pampas_grass', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:reed', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:white_orchid', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 2, result: 'bloomingnature:wild_vines', count: 4, maxUses: 3 },
        { enabled: false, currency: 'minecraft:emerald', cost: 3, result: 'minecraft:sunflower', count: 2, maxUses: 10 }
      ]
    }
  ],

  // 3. Optional pools roll in addition to normal stock. Leave unused lists empty.
  // Add rows to trades using the format above. Set enabled to false to pause a pool.
  // Picks are independent. A short pool never takes choices from the next one.
  extraPools: [
    { // Pool 1 - Saplings
      enabled: true, picks: 3, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        // { currency: 'minecraft:emerald', cost: 1, result: 'minecraft:bread', count: 2, maxUses: 6 },
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'minecraft:oak_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'minecraft:spruce_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'minecraft:flowering_azalea_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'natures_spirit:saxual_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'natures_spirit:fir_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'natures_spirit:cedar_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'natures_spirit:larch_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'natures_spirit:mahagony_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'natures_spirit:aspen_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'natures_spirit:yellow_maple_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'bloomingnature:baobab_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 20, result: 'meadow:yellow_pine_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'quark:blue_blossom_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'quark:lavender_blossom_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'quark:orange_blossom_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'quark:yellow_blossom_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'quark:red_blossom_sapling', count: 8, maxUses: 1}
      ]
    },
    { // Pool 2 - Seeds
      enabled: true, picks: 3, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:wheat_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:pumpkin_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:melon_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:sugar_cane', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:potato', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:carrot', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:cocoa_beans', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:bamboo', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'minecraft:sweet_berries', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'supplementaries:flax_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:oat_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'vinery:red_grape_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'vinery:white_grape_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:kernels', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:barley_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:lettuce_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:tomato_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:strawberry_seeds', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:onion', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'simplesoy:soybeans', count: 16, maxUses: 1},
      ]
    },
    { // Pool 3 - Knick Knacks
      enabled: true, picks: 3, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 25, result: 'farm_and_charm:fertilized_soil', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:cat_food', count: 8, maxUses: 2},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'farm_and_charm:horse_fodder', count: 8, maxUses: 2},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 2, result: 'herbalbrews:hibiscus', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 2, result: 'herbalbrews:lavender', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 2, result: 'herbalbrews:tea_blossom', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 2, result: 'herbalbrews:green_tea_leaf', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 2, result: 'herbalbrews:yerba_mate_leaf', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 2, result: 'herbalbrews:rooibos_leaf', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 2, result: 'herbalbrews:coffee_beans', count: 16, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'crittersandcompanions:dragonfly_wing', count: 2, maxUses: 1},
      ]
    },
    { // Pool 4 - Treasure
      enabled: true, picks: 1, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled: true, currency: 'dotcoinmod:platinum_coin', cost: 10, result: 'quark:ancient_sapling', count: 8, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 10, result: 'betterend:enchanted_petal', count: 1, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:iron_coin', cost: 30, result: 'envelope:pigeon_spawn_egg', count: 1, maxUses: 2},
        {enabled: true, currency: 'dotcoinmod:platinum_coin', cost: 1, result: 'minecraft:sniffer_egg', count: 1, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:platinum_coin', cost: 1, result: 'species:springling_egg', count: 1, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:platinum_coin', cost: 1, result: 'species:cruncher_egg', count: 1, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:platinum_coin', cost: 1, result: 'species:petrified_egg', count: 1, maxUses: 1},
        {enabled: true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'species:youth_potion', count: 1, maxUses: 1}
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
