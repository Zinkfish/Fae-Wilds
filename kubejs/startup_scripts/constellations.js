// Registry names stay stable when display names change in altar_config.js.
const settings = global.altarConfig

// Share the same titles with the server log, which has no client language files.
global.signTitles = {}
Object.keys(global.constellations).forEach(sign => {
  global.signTitles['kubejs:constellation_' + sign] = settings.signPrefix + global.constellations[sign].name
})

StartupEvents.registry('item', event => {
  Object.keys(global.constellations).forEach(sign => {
    event.create('constellation_' + sign)
      .displayName(global.signTitles['kubejs:constellation_' + sign])
      .texture(global.constellations[sign].icon || settings.defaultIcon)
      .rarity(settings.rarity)
      .unstackable()
      .fireResistant(true)
  })
})

// Both sizes use the same base and crown. Only the base has an inventory item.
// The boxes below are collision and selection shapes, in sixteenths of a block.
function registerAltarBlocks(event, sign, tall) {
  let base = 'altar_' + sign + (tall ? '_tall' : '')
  let title = (tall ? settings.tallPrefix : settings.shortPrefix) + global.constellations[sign].name

  let section = (id, part) => event.create(id)
    .displayName(title)
    .modelGenerator(model => global.buildAltarModel(model, sign, part))
    .stoneSoundType()
    .hardness(settings.hardness)
    .resistance(settings.blastResistance)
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
    .lightLevel(settings.light)
    .box(1, 0, 1, 15, 3, 15)
    .box(3, 3, 3, 13, 12, 13)
    .box(6, 12, 6, 10, 16, 10)
}

StartupEvents.registry('block', event => {
  Object.keys(global.constellations).forEach(sign => {
    registerAltarBlocks(event, sign, false)
    registerAltarBlocks(event, sign, true)
  })
})
