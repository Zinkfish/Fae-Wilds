// KubeJS, Minecraft
// Keep the original rolls, weights and conditions. Check each result at the end of the table.
// An exhausted pool can leave a plain item before the final function gets a chance to reroll it.
function checkRewardPools(node) {
  if (!node || typeof node != 'object') return
  if (Array.isArray(node.functions)) {
    node.functions.forEach(fn => {
      let fallback = '#minecraft:in_enchanting_table'
      let blocked = global.blockedEnchantments
      if (fn.function == 'minecraft:enchant_randomly' || fn.function == 'minecraft:enchant_with_levels') {
        if (typeof fn.options == 'string' && blocked.includes(fn.options)) fn.options = fallback
        if (Array.isArray(fn.options) && fn.options.some(id => blocked.includes(id))) {
          let allowed = fn.options.filter(id => !blocked.includes(id))
          fn.options = allowed.length ? allowed : fallback
        }
        return
      }
      if (node.name != 'minecraft:book' || fn.function != 'minecraft:set_enchantments') return
      let ids = Object.keys(fn.enchantments)
      if (!ids.length || !ids.every(id => global.blockedEnchantments.includes(id))) return
      fn.function = 'minecraft:enchant_randomly'
      fn.options = fallback
      delete fn.enchantments
      delete fn.add
    })
  }
  Object.keys(node).forEach(key => checkRewardPools(node[key]))
}

ServerEvents.generateData('after_mods', event => {
  if (!global.blockedEnchantments.length) return
  let tables = JSON.parse(JsonIO.readString('kubejs/config/enchantment_loot.json'))
  Object.keys(tables).forEach(path => {
    let table = tables[path]
    checkRewardPools(table)
    if (!table.functions) table.functions = []
    table.functions.push({ function: 'kubejs:enchantment_rewards' })
    event.json(path, table)
  })
})
