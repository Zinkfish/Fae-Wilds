// MoreJS, Minecraft
// Add the pack's armorer offers alongside the normal trades at each level.
MoreJS.villagerTrades(event => {
  let $Cost = Java.loadClass('net.minecraft.world.item.trading.ItemCost')
  let $Offer = Java.loadClass('net.minecraft.world.item.trading.MerchantOffer')
  let $Listing = Java.loadClass('net.minecraft.world.entity.npc.VillagerTrades$ItemListing')
  let $Optional = Java.loadClass('java.util.Optional')
  let $Registries = Java.loadClass('net.minecraft.core.registries.Registries')
  let $Id = Java.loadClass('net.minecraft.resources.ResourceLocation')

  let cost = (id, count) => new $Cost(Item.of(id).getItem(), count)
  let trade = (input, output, uses, xp, multiplier, extra) =>
    new $Offer(input, $Optional.ofNullable(extra || null), output, 0, uses, xp, multiplier, 0)
  let add = (level, factory) => {
    event.addTrade('minecraft:armorer', level, Java.cast($Listing, { getOffer: factory }))
  }
  let registry = villager => villager.server.registryAccess().registryOrThrow($Registries.ENCHANTMENT)
  let enchant = (stack, villager, id, level) => {
    stack.enchant(registry(villager).getHolder($Id.parse(id)).get(), level)
  }

  add(1, (villager, random) => {
    let dirt = Item.of('minecraft:dirt', 3)
    enchant(dirt, villager, 'minecraft:knockback', 2)
    enchant(dirt, villager, 'minecraft:sharpness', 1 + random.nextInt(5))
    return trade(cost('minecraft:cobblestone', 1), dirt, 10, 3, 0.1)
  })

  // Immersive Enchanting still decides whether villagers may sell enchanted books.
  add(1, (villager, random) => {
    let excluded = ['minecraft:protection', 'minecraft:fire_protection']
    let choices = registry(villager).holders().filter(holder => {
      let id = String(holder.getRegisteredName())
      return !excluded.includes(id) && !global.blockedEnchantments.includes(id)
    }).toList()
    let book = Item.of('minecraft:book')
    if (!choices.isEmpty()) {
      book = Item.of('minecraft:enchanted_book')
      book.enchant(choices.get(random.nextInt(choices.size())), 2)
    }
    return trade(cost('minecraft:emerald', 3), book, 10, 3, 0.1)
  })

  add(2, () => trade(cost('minecraft:iron_ingot', 2), Item.of('minecraft:emerald', 2),
    10, 6, 0.1, cost('minecraft:gold_ingot', 1)))

  // One trade slot chooses the tool and its matching iron price together.
  let axes = [['iron', 3], ['golden', 6], ['diamond', 10]]
  add(3, (villager, random) => {
    let axe = axes[random.nextInt(axes.length)]
    return trade(cost('minecraft:iron_ingot', axe[1]), Item.of('minecraft:' + axe[0] + '_axe'), 5, 15, 0.1)
  })

  let swordOptions = [['mending', 1], ['looting', 3], ['sweeping_edge', 2]]
  add(4, (villager, random) => {
    let sword = Item.of('minecraft:wooden_sword')
    let choice = swordOptions[random.nextInt(swordOptions.length)]
    enchant(sword, villager, 'minecraft:' + choice[0], choice[1])
    return trade(cost('minecraft:quartz', 5), sword, 5, 20, 0)
  })
})
