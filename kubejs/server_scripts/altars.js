// KubeJS, Minecraft, Curios
// Build each altar and trade one offering for the sign it represents.

// Change the offering here. Use a full item ID, including the mod name.
const OFFERINGS = {
  hare: 'minecraft:amethyst_shard',
  wolf: 'minecraft:diamond',
  bird: 'minecraft:redstone',
  mortal: 'minecraft:quartz',
  bear: 'minecraft:copper_ingot',
  stag: 'minecraft:emerald',
  fish: 'minecraft:lapis_lazuli'
}

const $CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')

function getConstellationSlot(player) {
  let inventory = $CuriosApi.getCuriosInventory(player).orElse(null)
  if (!inventory) return null

  let handler = inventory.getStacksHandler('constellation').orElse(null)
  if (!handler || handler.getStacks().getSlots() < 1) return null
  return handler.getStacks()
}

function activateAltar(player, sign) {
  let offering = OFFERINGS[sign]
  let held = player.mainHandItem
  if (held.isEmpty() || held.id != offering) {
    let hint = Text.of('Offer 1 ').append(Item.of(offering).hoverName)
    player.displayClientMessage(hint, true)
    return
  }

  let slot = getConstellationSlot(player)
  if (!slot) return

  let item = 'kubejs:constellation_' + sign
  if (slot.getStackInSlot(0).id == item) {
    player.displayClientMessage(Text.of('This sign is already yours.'), true)
    return
  }

  // Only spend the offering once Curios confirms the swap, even in Creative.
  slot.setStackInSlot(0, Item.of(item))
  if (slot.getStackInSlot(0).id == item) held.shrink(1)
}

function getColumn(block, height, size) {
  for (let step = 0; step < height; step++) block = block.down
  let column = [block]
  while (column.length < size) column.push(column[column.length - 1].up)
  return column
}

function placeAltar(event, parts) {
  let blocks = getColumn(event.block, 0, parts.length)

  // Check the entire space before placing the first extra block.
  for (let i = 1; i < parts.length; i++) {
    if (event.level.isOutsideBuildHeight(blocks[i].pos)) return event.cancel()
    if (!blocks[i].blockState.isAir()) return event.cancel()
  }
  for (let i = 1; i < parts.length; i++) blocks[i].set(parts[i])
}

function registerAltar(sign, parts) {
  BlockEvents.placed(parts[0], event => placeAltar(event, parts))

  parts.forEach((part, height) => {
    BlockEvents.broken(part, event => {
      let blocks = getColumn(event.block, height, parts.length)
      // Leave any unrelated blocks in a damaged altar alone.
      parts.forEach((id, i) => {
        if (i != height && blocks[i].id == id) blocks[i].set('minecraft:air')
      })
    })

    BlockEvents.rightClicked(part, event => {
      if (event.level.isClientSide() || event.hand != 'MAIN_HAND') return event.cancel()
      if (event.player.spectator) return event.cancel()

      let blocks = getColumn(event.block, height, parts.length)
      if (parts.every((id, i) => blocks[i].id == id)) activateAltar(event.player, sign)
      event.cancel()
    })
  })
}

// Block IDs run from bottom to top. Keep them in sync with constellations.js.
Object.keys(OFFERINGS).forEach(sign => {
  let base = 'kubejs:altar_' + sign
  let tall = base + '_tall'
  registerAltar(sign, [base, base + '_top'])
  registerAltar(sign, [tall, tall + '_shaft', tall + '_top'])
})
