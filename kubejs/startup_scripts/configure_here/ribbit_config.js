// Wandering Ribbit
// Restart after editing. Changes apply when a merchant first rolls stock.
// The Ribbit rolls fresh stock when paid a shard while crouching.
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

global.wanderingStock['wandering_ribbit:wandering_ribbit'] = {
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
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:umbrella_leaf', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_door', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:toadstool', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:swamp_daisy', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:swamp_lantern', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:toadstool_stem', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:red_toadstool', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:brown_toadstool', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_stairs', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_slab', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_fence', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:mossy_oak_planks_fence_gate', count: 8, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:maraca', count: 1, maxUses: 5 },
        { enabled: false, currency: 'minecraft:amethyst_shard', cost: 5, result: 'ribbits:giant_lilypad', count: 8, maxUses: 5 }
      ]
    }
  ],

  // 3. Optional pools roll in addition to normal stock. Leave unused lists empty.
  // Add rows to trades using the format above. Set enabled to false to pause a pool.
  // Picks are independent. A short pool never takes choices from the next one.
  extraPools: [
    { // Pool 1 - Common Artifacts
      enabled: true, picks: 3, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        // { currency: 'minecraft:emerald', cost: 1, result: 'minecraft:bread', count: 2, maxUses: 6 },
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 2, result: 'caverns_and_chasms:zirconia', count: 4, maxUses: 4},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 2, result: 'minecraft:ominous_bottle', count: 1, maxUses: 4},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'minecraft:wither_skeleton_skull', count: 1, maxUses: 4},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 1, result: 'minecraft:wind_charge', count: 32, maxUses: 2},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 1, result: 'minecraft:shulker_shell', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'caverns_and_chasms:turquoise', count: 8, maxUses: 4},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 1, result: 'caverns_and_chasms:spinel', count: 16, maxUses: 4},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 20, result: 'minecraft:netherite_scrap', count: 2, maxUses: 2},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 1, result: 'fantasy_armor:moon_crystal', count: 2, maxUses: 2}
      ]
    },
    { // Pool 2 - Armor Trims
      enabled: true, picks: 2, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:sentry_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:vex_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:wild_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:coast_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:dune_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:wayfinder_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:raiser_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:shaper_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:host_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:tide_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:eye_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:spire_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:flow_armor_trim_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:bolt_armor_trim_smithing_template', count: 1, maxUses: 1}
      ]
    },
    { // Pool 3 - Music Discs
      enabled: true, picks: 2, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_13', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_cat', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_blocks', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_chirp', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_far', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_mall', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_melohi', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_stal', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_strad', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_ward', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_11', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_wait', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_creator', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_creator_music_box', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_precipice', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_otherside', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_relic', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_pigstep', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:music_disc_tears', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'species:music_disc_dial', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'species:music_disc_lapidarian', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'caverns_and_chasms:music_disc_epilogue', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'caverns_and_chasms:music_disc_analogue', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'netherexp:music_disc_buckshot_wonderland', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'enderscape:music_disc_glare', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'enderscape:music_disc_decay', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'enderscape:music_disc_bliss', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'infernalexp:music_disc_flush', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'supplementaries:music_disc_heave_ho', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'immersiveenchanting:music_disc_arcane_memories', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'immersiveenchanting:music_disc_biblioclasm', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'croaks:songoftheribbits', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'naturalist:music_disc_wild_ones', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'naturalist:music_disc_death_by_hogs', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'furniture:letsdo_theme', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'furniture:cphs_pride', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'alpinewhispers:winter_magic_music_disc', count: 1, maxUses: 1}
      ]
    },
    { // Pool 4 - Ultra-rare artifacts
      enabled: true, picks: 1, randomize: true, allowRepeats: false,
      xp: 1, multiplier: 0.05,
      trades: [
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'minecraft:heart_of_the_sea', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 5, result: 'minecraft:echo_shard', count: 2, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 10, result: 'minecraft:totem_of_undying', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:platinum_coin', cost: 1, result: 'minecraft:netherite_upgrade_smithing_template', count: 1, maxUses: 1},
        {enabled:true, currency: 'dotcoinmod:gold_coin', cost: 50, result: 'minecraft:enchanted_book[stored_enchantments={levels:{"minecraft:mending":1}}]', count: 1, maxUses: 1}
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
