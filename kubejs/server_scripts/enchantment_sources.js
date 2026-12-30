// KubeJS, Minecraft, Immersive Enchanting, BetterEnd
// Filter enchantment pools, costs, and recipes.
const RESTRICTED = global.blockedEnchantments
// Leave trader and loot pools populated. Their results are checked after the roll.
const SOURCES = ['minecraft:in_enchanting_table', 'quark:pickarang_enchantments']
ServerEvents.tags('enchantment', event => {
  if (!RESTRICTED.length) return
  SOURCES.forEach(tag => {
    // Expand nested tags here so changing the table cannot empty a merchant's source pool.
    let pool = event.get(tag)
    let entries = pool.getObjectIds()
    pool.removeAll()
    entries.forEach(id => {
      if (!RESTRICTED.includes(String(id))) pool.add(String(id))
    })
  })
})
ServerEvents.generateData('after_mods', event => {
  RESTRICTED.forEach(id => {
    event.json('immersiveenchanting:enchantment_costs/' + id.replace(':', '/'), {
      enabled: false, levels: { '1': [{ item_cost: { item: 'minecraft:book', count: 1 } }] }
    })
  })
})
ServerEvents.recipes(event => {
  RESTRICTED.forEach(id => {
    if (id.startsWith('minecraft:') || id.startsWith('betterend:')) {
      let name = id.split(':')[1].replace('luck_of_the_sea', 'luck_of_sea').replace('sweeping_edge', 'sweeping')
      if (id == 'betterend:resonance') {
        event.remove({ id: 'betterend:resonance_1_book' })
        event.remove({ id: 'betterend:resonance_2_book' })
      } else {
        event.remove({ id: 'betterend:' + name + '_book' })
      }
    }
  })
})
