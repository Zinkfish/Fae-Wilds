// Minecraft, KubeJS, Create Deco
// Register Creative-only mint permits and the Emperor's cosmetic armor.
Platform.mods.kubejs.name = 'Fae Wilds'

// This material has its own transparent worn layers and offers no armor points.
StartupEvents.registry('minecraft:armor_material', event => {
  event.create('faewilds:emperors_new').enchantmentValue(0)
})

StartupEvents.registry('item', event => {
  let metals = global.faeCurrency.metals
  Object.keys(metals).forEach(metal => {
    event.create(metal + '_mint_permit')
      .displayName(metals[metal] + ' Coin Minting Permit')
      .rarity('epic')
      .fireResistant(true)
  })

  // Preserve the original spelling in saved inventories.
  let pieces = { helmet: 'Helmet', chestplate: 'Chestplate', leggings: 'Leggings', boots: 'Boots' }
  Object.keys(pieces).forEach(piece => {
    event.create('faewilds:emporers_new_' + piece, piece)
      .displayName("Emperor's New " + pieces[piece])
      .material('faewilds:emperors_new')
      .texture('kubejs:item/emporers_new_' + piece)
      .unstackable()
      .rarity('uncommon')
      .tooltip('Armor invisible to fools and the uneducated')
  })
})
