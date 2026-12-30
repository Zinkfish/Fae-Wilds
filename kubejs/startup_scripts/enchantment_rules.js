// KubeJS, Minecraft, Immersive Enchanting
// Read the pack rules once and filter the two types of enchanted book.
const RULES = global.enchantmentRules
const BLOCKED = []
const HIDDEN = []
Object.keys(RULES).forEach(id => {
  let mode = RULES[id]
  if (mode == 'normal') return
  if (mode != 'survival_blocked' && mode != 'hidden') {
    throw new Error('Unknown enchantment setting for ' + id + ' (' + mode + ')')
  }
  BLOCKED.push(id)
  if (mode == 'hidden') HIDDEN.push(id)
})
global.blockedEnchantments = BLOCKED
global.hiddenEnchantments = HIDDEN
global.hasHiddenEnchant = stack => hasRestrictedEnchant(stack, HIDDEN)
const $BookComponents = Java.loadClass('net.minecraft.core.component.DataComponents')
function hasRestrictedEnchant(stack, ids) {
  if (!stack || stack.isEmpty()) return false
  for (let component of [$BookComponents.STORED_ENCHANTMENTS, $BookComponents.ENCHANTMENTS]) {
    let values = stack.get(component)
    if (!values || values.isEmpty()) continue
    let keys = values.keySet().iterator()
    while (keys.hasNext()) {
      let id = String(keys.next().getRegisteredName())
      if (ids.includes(id)) return true
    }
  }
  return false
}
global.hideEnchantedBook = stack => {
  if (stack.id != 'minecraft:enchanted_book' && stack.id != 'immersiveenchanting:ancient_book') return false
  return hasRestrictedEnchant(stack, HIDDEN)
}
if (HIDDEN.length) {
  let $Visibility = Java.loadClass('net.minecraft.world.item.CreativeModeTab$TabVisibility')
  NativeEvents.onEvent('net.neoforged.neoforge.event.BuildCreativeModeTabContentsEvent', event => {
    let filter = (entries, visibility) => {
      let remove = []
      entries.forEach(stack => {
        if (global.hideEnchantedBook(stack)) remove.push(stack)
      })
      remove.forEach(stack => event.remove(stack, visibility))
    }
    filter(event.getParentEntries(), $Visibility.PARENT_TAB_ONLY)
    filter(event.getSearchEntries(), $Visibility.SEARCH_TAB_ONLY)
  })
}

// Only check the incoming material. Ordinary repair materials are allowed.
global.restrictedResult = stack => hasRestrictedEnchant(stack, BLOCKED)
if (BLOCKED.length) {
  NativeEvents.onEvent('net.neoforged.neoforge.event.AnvilUpdateEvent', event => {
    if (event.getPlayer().isCreative()) return
    if (global.restrictedResult(event.getRight())) event.setCanceled(true)
  })
}

// Check an individual loot result after the table has applied its normal enchantments.
if (BLOCKED.length) {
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
