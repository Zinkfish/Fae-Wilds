// priority: -20
// NeoForge, Minecraft
// Check an individual loot result after the table has applied its normal enchantments.
if (global.blockedEnchantments.length) {
  StartupEvents.registry('minecraft:loot_function_type', event => {
    let $Function = Java.loadClass('net.minecraft.world.level.storage.loot.functions.LootItemFunction')
    let $Type = Java.loadClass('net.minecraft.world.level.storage.loot.functions.LootItemFunctionType')
    let $Codec = Java.loadClass('com.mojang.serialization.MapCodec')
    let type
    let reward = Java.cast($Function, {
      getType: () => type,
      getReferencedContextParams: () => Java.loadClass('java.util.Collections').emptySet(),
      validate: context => {},
      apply: (stack, context) => {
        if (!global.restrictedResult(stack)) return stack
        return global.rerollReward(stack.copy(), context.getLevel().getServer(), context.getRandom())
      }
    })
    type = new $Type($Codec.unit(reward))
    event.createCustom('kubejs:enchantment_rewards', () => type)
  })
}

