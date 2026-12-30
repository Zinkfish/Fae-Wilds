// KubeJS, Minecraft
// Build the altar models when the client loads block assets.

// Shared stonework, metal trim and lights. Use block texture paths here.
// The offering item is independent and lives in server_scripts/altars.js.
const PALETTE = {
  particle: 'minecraft:block/calcite',
  stone: 'minecraft:block/calcite',
  slate: 'minecraft:block/quartz_pillar',
  gold: 'minecraft:block/gold_block',
  night: 'minecraft:block/white_concrete',
  light: 'minecraft:block/sea_lantern'
}

// Each crystal also colors the plaque border and the inlays.
const CRYSTALS = {
  hare: 'minecraft:block/amethyst_block',
  wolf: 'minecraft:block/diamond_block',
  bird: 'minecraft:block/redstone_block',
  mortal: 'minecraft:block/quartz_block_side',
  bear: 'minecraft:block/copper_block',
  stag: 'minecraft:block/emerald_block',
  fish: 'minecraft:block/lapis_block',
  corruption: 'minecraft:block/sculk'
}

// Plaque designs are 11 pixels wide and 9 high. Each # is one gold pixel.
const PATTERNS = {
  hare: [
    '..##...##..',
    '..##...##..',
    '...#...#...',
    '...#####...',
    '..#######..',
    '..#.###.#..',
    '..#######..',
    '...##.##...',
    '....###....'
  ],
  wolf: [
    '#.........#',
    '##.......##',
    '####...####',
    '###########',
    '.#########.',
    '..#.###.#..',
    '...#####...',
    '....#.#....',
    '.....#.....'
  ],
  bird: [
    '#.........#',
    '##.......##',
    '.##..##.##.',
    '.#########.',
    '..#######..',
    '....###....',
    '.....#.....',
    '....###....',
    '...##.##...'
  ],
  mortal: [
    '.....#.....',
    '....###....',
    '.....#.....',
    '#....#....#',
    '.#########.',
    '....###....',
    '....###....',
    '...##.##...',
    '..##...##..'
  ],
  bear: [
    '.##.....##.',
    '####...####',
    '.#########.',
    '..#######..',
    '.##.###.##.',
    '.#########.',
    '.###...###.',
    '..###.###..',
    '...#####...'
  ],
  stag: [
    '#..#...#..#',
    '#..#...#..#',
    '####...####',
    '...#...#...',
    '.#########.',
    '...#####...',
    '...#.#.#...',
    '....###....',
    '.....#.....'
  ],
  fish: [
    '...........',
    '.....###...',
    '#..#######.',
    '########.##',
    '.##########',
    '##########.',
    '#..######..',
    '.....##....',
    '...........'
  ],
  corruption: [
    '...........',
    '...........',
    '...........',
    '...........',
    '...........',
    '...........',
    '...........',
    '...........',
    '...........'
  ]
}

// Coordinates are sixteenths of a block. Only the model API needs block units.
const SIDES = ['north', 'east', 'south', 'west']
const ALL_FACES = SIDES.concat(['up', 'down'])

function altarParts(model) {
  let box = (x, y, z, right, top, back, material, faces) => {
    model.element(element => {
      element.size(AABB.of(x / 16, y / 16, z / 16, right / 16, top / 16, back / 16))
      element.faces(faces || ALL_FACES, face => face.tex('#' + material))
    })
  }

  let tier = (width, bottom, top, material) => {
    let edge = (16 - width) / 2
    box(edge, bottom, edge, 16 - edge, top, 16 - edge, material)
  }

  // Draw one detail on the north side, then turn it around the other three sides.
  let panel = (x, y, z, right, top, back, material, flat) => {
    SIDES.forEach(side => {
      box(x, y, z, right, top, back, material, flat ? [side] : ALL_FACES)
      let oldX = x
      let oldRight = right
      x = 16 - back
      right = 16 - z
      z = oldX
      back = oldRight
    })
  }
  return { box: box, tier: tier, panel: panel }
}

function drawPlaque(panel, pattern) {
  panel(3.25, 3.75, 1.88, 12.75, 12.75, 2, 'gem')
  panel(3.625, 4.125, 1.8, 12.375, 12.375, 1.88, 'night')

  // Merge consecutive gold pixels into one stroke per side.
  pattern.forEach((pixels, row) => {
    let bottom = 10.7 - row * 0.7
    let top = 11.4 - row * 0.7
    let start = pixels.indexOf('#')
    while (start >= 0) {
      let end = start + 1
      while (pixels.charAt(end) == '#') end++
      panel(4.15 + start * 0.7, bottom, 1.75, 4.15 + end * 0.7, top, 1.8, 'gold', true)
      start = pixels.indexOf('#', end)
    }
  })
}

function drawBase(parts, sign) {
  let pattern = PATTERNS[sign]
  if (!pattern || pattern.length != 9 || pattern.some(row => !/^[.#]{11}$/.test(row))) {
    throw new Error('Check the 11 by 9 plaque for ' + sign)
  }

  parts.tier(16, 0, 2, 'slate')
  parts.tier(15, 2, 2.5, 'gold')
  parts.tier(14, 2.5, 3.5, 'stone')
  parts.box(2, 3.5, 2, 14, 13, 14, 'stone', SIDES)
  parts.tier(13, 13, 13.5, 'gold')
  parts.tier(14, 13.5, 14.5, 'slate')
  parts.tier(16, 14.5, 16, 'stone')
  drawPlaque(parts.panel, pattern)

  parts.panel(1.65, 3.5, 1.65, 3, 13, 3, 'slate')
  parts.panel(1.5, 4, 1.5, 3.15, 4.65, 3.15, 'gold')
  parts.panel(1.5, 11.85, 1.5, 3.15, 12.5, 3.15, 'gold')
  parts.panel(6.5, 14.65, -0.06, 9.5, 15.85, 0.06, 'gold')
  parts.panel(7, 14.8, -0.12, 9, 15.7, -0.06, 'gem')
}

function drawShaft(parts) {
  parts.tier(14, 0, 1, 'slate')
  parts.tier(12, 1, 2, 'gold')
  parts.box(3, 2, 3, 13, 14, 13, 'stone', SIDES)

  // Split the posts at each collar so the gold and stone never share a face.
  parts.panel(2, 2, 2, 4, 3, 4, 'slate')
  parts.panel(2, 4, 2, 4, 12, 4, 'slate')
  parts.panel(2, 13, 2, 4, 14, 4, 'slate')
  for (let y of [3, 12]) {
    parts.panel(1.875, y, 1.875, 4.125, y + 1, 4.125, 'gold')
  }

  parts.panel(7.5, 2, 2.9, 8.5, 14, 3, 'gold')
  let widths = [1, 3, 5, 3, 1]
  widths.forEach((width, row) => {
    let half = width / 2
    parts.panel(8 - half, 5.5 + row, 2.7, 8 + half, 6.5 + row, 2.9, 'gem')
  })
  parts.panel(7.5, 7.5, 2.55, 8.5, 8.5, 2.7, 'light')
  parts.tier(12, 14, 15, 'gold')
  parts.tier(14, 15, 16, 'slate')
}

function drawCrown(parts) {
  parts.tier(15, 0, 0.5, 'gold')
  parts.tier(14, 0.5, 1.4, 'slate')
  parts.box(2.5, 1.4, 2.5, 13.5, 2, 13.5, 'gold', SIDES.concat(['up']))
  parts.tier(9, 2, 2.3, 'night')
  parts.tier(7, 2.3, 2.55, 'light')
  parts.tier(4, 2.55, 2.8, 'gem')
  parts.panel(2, 1.4, 2, 4, 4, 4, 'stone')
  parts.panel(2, 4, 2, 4, 4.6, 4, 'gold')
  parts.panel(2.5, 4.6, 2.5, 3.5, 6, 3.5, 'light')

  // Crystal tiers run from the bottom point to the top, with a gap for the gold band.
  parts.tier(1.5, 4, 5.5, 'gem')
  parts.tier(3, 5.5, 7, 'gem')
  parts.tier(5, 7, 8.5, 'gem')
  parts.tier(7, 8.5, 9.625, 'gem')
  parts.tier(7, 10.375, 11.5, 'gem')
  parts.tier(5, 11.5, 13, 'gem')
  parts.tier(3, 13, 14.5, 'gem')
  parts.tier(1.5, 14.5, 16, 'gem')
  parts.tier(7.5, 9.625, 10.375, 'gold')
  parts.panel(7.35, 9.3, 4, 8.65, 10.7, 4.5, 'light')
}

global.buildAltarModel = (model, sign, section) => {
  model.parent('minecraft:block/block')
  model.textures(PALETTE)
  model.texture('gem', CRYSTALS[sign])

  let parts = altarParts(model)
  if (section == 'base') drawBase(parts, sign)
  if (section == 'shaft') drawShaft(parts)
  if (section == 'top') drawCrown(parts)
}
