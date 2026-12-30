// Minecraft, KubeJS, Create Deco
// Register currencies, mint permits and the Emperor's armor under the pack name.
Platform.mods.kubejs.name = 'Fae Wilds'

StartupEvents.registry('item', event => {
  function register(id, name, rarity) {
    event.create(id)
      .displayName(name)
      .rarity(rarity)
      .fireResistant(true)
  }

  register('adventure_coin', 'Adventure Coin', 'uncommon')
  register('adventure_coin_stack', 'Adventure Coin Stack', 'uncommon')
  register('adventure_coin_pouch', 'Adventure Coin Pouch', 'uncommon')

  let metals = global.faeCurrency.metals
  Object.keys(metals).forEach(metal => {
    register(metal + '_mint_permit', metals[metal] + ' Coin Minting Permit', 'epic')
  })

  // Preserve the original spelling in saved inventories.
  let pieces = { helmet: 'Helmet', chestplate: 'Chestplate', leggings: 'Leggings', boots: 'Boots' }
  Object.keys(pieces).forEach(piece => {
    event.create('faewilds:emporers_new_' + piece, piece)
      .displayName("Emperor's New " + pieces[piece])
      .texture('minecraft:item/golden_' + piece)
      .unstackable()
      .rarity('uncommon')
      .tooltip('Armor invisible to fools and the uneducated')
  })
})
