// priority: -10
// Minecraft, Ribbits, MoreJS, Immersive Enchanting
// Reroll restricted rewards without replacing the trade or its price.
if (global.blockedEnchantments.length) {
  let $ChestMenu = Java.loadClass('net.minecraft.world.inventory.ChestMenu')
  let $MerchantMenu = Java.loadClass('net.minecraft.world.inventory.MerchantMenu')
  let $Helper = Java.loadClass('net.minecraft.world.item.enchantment.EnchantmentHelper')
  let $Tags = Java.loadClass('net.minecraft.tags.EnchantmentTags')
  let $Registries = Java.loadClass('net.minecraft.core.registries.Registries')
  let $Components = Java.loadClass('net.minecraft.core.component.DataComponents')
  let $Mutable = Java.loadClass('net.minecraft.world.item.enchantment.ItemEnchantments$Mutable')

  // Only change enchantment components. The merchant keeps prices, uses and demand.
  global.rerollReward = (stack, server, random) => {
    if (!global.restrictedResult(stack)) return stack
    let registry = server.registryAccess().registryOrThrow($Registries.ENCHANTMENT)
    let pool = registry.getTag($Tags.IN_ENCHANTING_TABLE)
    let eligible = holder => !global.blockedEnchantments.includes(String(holder.getRegisteredName()))
    for (let key of [$Components.ENCHANTMENTS, $Components.STORED_ENCHANTMENTS]) {
      let original = stack.get(key)
      if (!original || original.isEmpty()) continue
      let kept = new $Mutable(original)
      kept.removeIf(holder => !eligible(holder))
      let remaining = kept.toImmutable()
      if (remaining.size() == original.size()) continue
      stack.set(key, remaining)
      if (!remaining.isEmpty() || !pool.isPresent()) continue

      // A stored enchantment needs a book roll even when the display item is an Ancient Book.
      let stored = key == $Components.STORED_ENCHANTMENTS
      let rod = stack.id == 'minecraft:fishing_rod'
      let maxPower = rod ? 19 : 30
      let choices = () => pool.get().stream().filter(eligible)
      let base = stored ? Item.of('minecraft:book') : stack.copy()
      let replacement = null
      for (let attempt = 0; attempt < 5; attempt++) {
        let power = 5 + random.nextInt(maxPower - 4)
        let result = $Helper.enchantItem(random, base.copy(), power, choices())
        let rolled = result.get(key)
        if (!rolled || rolled.isEmpty() || global.restrictedResult(result)) continue
        // Immersive Enchanting splits each stored enchantment into a separate Ancient Book.
        if (stored && rolled.size() > 1) continue
        replacement = rolled
        break
      }
      if (replacement) {
        stack.set(key, replacement)
        continue
      }
      // A bounded search also handles an empty pool without hanging the server.
      for (let power = maxPower; power >= 1; power--) {
        let options = $Helper.getAvailableEnchantmentResults(power, base, choices())
        if (options.isEmpty()) continue
        let pick = options.get(random.nextInt(options.size()))
        kept.set(pick.enchantment, pick.level)
        stack.set(key, kept.toImmutable())
        break
      }
    }
    let stored = stack.get($Components.STORED_ENCHANTMENTS)
    if ((stack.id == 'minecraft:enchanted_book' || stack.id == 'immersiveenchanting:ancient_book')
        && !stack.isEnchanted() && (!stored || stored.isEmpty())) {
      let book = stack.transmuteCopy(Item.of('minecraft:book').getItem())
      book.remove($Components.STORED_ENCHANTMENTS)
      return book
    }
    return stack
  }

  NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerContainerEvent$Open', event => {
    let menu = event.getContainer()
    let player = event.getEntity()
    if (!player.server) return
    if (menu instanceof $ChestMenu) {
      // Some mods add rewards after the loot table has finished.
      let chest = menu.getContainer()
      for (let i = 0; i < chest.getContainerSize(); i++) {
        let stack = chest.getItem(i)
        if (!global.restrictedResult(stack)) continue
        chest.setItem(i, global.rerollReward(stack.copy(), player.server, player.getRandom()))
      }
    }
    if (!(menu instanceof $MerchantMenu)) return
    menu.getOffers().forEach(offer => {
      let stack = offer.getResult()
      if (!global.restrictedResult(stack)) return
      global.rerollReward(stack, player.server, player.getRandom())
    })
  })
}

