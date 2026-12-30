// KubeJS, Minecraft
// Register the signs and the two altar sizes.

// Change the names on the right. The keys on the left are part of saved item and block IDs.
// Item names also appear in the sky. Change the two name templates below for different titles.
const SIGN_NAMES = {
  hare: 'Hare',
  wolf: 'Wolf',
  bird: 'Bird',
  mortal: 'Mortal',
  bear: 'Bear',
  stag: 'Stag',
  fish: 'Fish',
  corruption: 'Corruption'
}

// Share the same titles with the server log, which has no client language files.
global.signTitles = {}
Object.keys(SIGN_NAMES).forEach(sign => {
  global.signTitles['kubejs:constellation_' + sign] = 'Sign of the ' + SIGN_NAMES[sign]
})

StartupEvents.registry('item', event => {
  Object.keys(SIGN_NAMES).forEach(sign => {
    event.create('constellation_' + sign)
      .displayName(global.signTitles['kubejs:constellation_' + sign])
      .rarity('epic')
      .unstackable()
      .fireResistant(true)
  })
})

// Both sizes use the same base and crown. Only the base has an inventory item.
// Change the stone, trim and crystal textures in altar_models.js.
// The boxes below are collision and selection shapes, in sixteenths of a block.
function registerAltarBlocks(event, sign, tall) {
  let base = 'altar_' + sign + (tall ? '_tall' : '')
  let title = (tall ? 'Tall Altar of the ' : 'Altar of the ') + SIGN_NAMES[sign]

  let section = (id, part) => event.create(id)
    .displayName(title)
    .modelGenerator(model => global.buildAltarModel(model, sign, part))
    .stoneSoundType()
    .hardness(3)
    .resistance(1200)
    .fullBlock(false)
    .opaque(false)
    .noDrops()

  section(base, 'base')
    .box(0, 0, 0, 16, 3, 16)
    .box(2, 3, 2, 14, 14, 14)
    .box(0, 14, 0, 16, 16, 16)

  if (tall) {
    section(base + '_shaft', 'shaft')
      .noItem()
      .box(2, 0, 2, 14, 16, 14)
  }

  section(base + '_top', 'top')
    .noItem()
    .lightLevel(0.65)
    .box(1, 0, 1, 15, 3, 15)
    .box(3, 3, 3, 13, 12, 13)
    .box(6, 12, 6, 10, 16, 10)
}

StartupEvents.registry('block', event => {
  Object.keys(SIGN_NAMES).forEach(sign => {
    registerAltarBlocks(event, sign, false)
    registerAltarBlocks(event, sign, true)
  })
})
