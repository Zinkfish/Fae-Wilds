// Minecraft, Curios
// Register altar interactions and keep each sign in its dedicated slot.
const SIGN_ITEMS = Object.keys(global.signTitles)

ServerEvents.tags('item', event => {
  event.removeAll('curios:constellation')
  event.add('curios:constellation', SIGN_ITEMS)
  event.add('faewilds:constellations', SIGN_ITEMS)
  event.add('minecraft:enchantable/equippable', SIGN_ITEMS.filter(id => {
    let key = id.substring('kubejs:constellation_'.length)
    return global.constellations[key].enchantable !== false
  }))
})

const $CuriosApi = Java.loadClass('top.theillusivec4.curios.api.CuriosApi')

function getConstellationSlot(player) {
  let inventory = $CuriosApi.getCuriosInventory(player).orElse(null)
  if (!inventory) return null

  let handler = inventory.getStacksHandler('constellation').orElse(null)
  if (!handler || handler.getStacks().getSlots() < 1) return null
  return handler.getStacks()
}

function activateAltar(player, sign) {
  let slot = getConstellationSlot(player)
  if (!slot) return

  let item = 'kubejs:constellation_' + sign
  if (slot.getStackInSlot(0).id == item) return
  slot.setStackInSlot(0, Item.of(item))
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
Object.keys(global.constellations).forEach(sign => {
  let base = 'kubejs:altar_' + sign
  let tall = base + '_tall'
  registerAltar(sign, [base, base + '_top'])
  registerAltar(sign, [tall, tall + '_shaft', tall + '_top'])
})

// Only the equipped sign survives. Leave altar blocks and container storage alone.
EntityEvents.spawned('minecraft:item', event => {
  let drop = event.entity
  if (drop.level.isClientSide() || !SIGN_ITEMS.includes(String(drop.getItem().id))) return
  drop.setNeverPickUp()
  drop.lifespan = 1
})

function logDestroyedSign(stack, cause, entity) {
  let name = global.signTitles[stack.id]
  // Log the block occupied by the dropped sign or the player's feet.
  let pos = entity.blockPosition()
  let location = `${entity.level.dimension} | X=${pos.getX()} Y=${pos.getY()} Z=${pos.getZ()}`
  console.info(`[Constellations] Destroyed ${name} (${stack.id}) | ${cause} | ${location}`)
}

// Only report expired drops. A pickup, a chunk unload and an altar swap are not despawns.
NativeEvents.onEvent('net.neoforged.neoforge.event.entity.EntityLeaveLevelEvent', event => {
  let drop = event.entity
  if (drop.type != 'minecraft:item' || drop.level.isClientSide()) return
  if (drop.lifespan != 1 || drop.getAge() < 1) return
  if (String(drop.getRemovalReason()) != 'DISCARDED') return

  let stack = drop.getItem()
  if (stack.isEmpty() || !SIGN_ITEMS.includes(String(stack.id))) return
  // /give also creates a short-lived pickup animation at the normal expiration age.
  if (drop.getAge() == stack.getEntityLifespan(drop.level)) return
  logDestroyedSign(stack, 'Despawned in the world', drop)
})

function removeLooseSigns(player) {
  // Menu slot numbers can differ from inventory indexes. Check the actual player slots.
  let inventory = player.getInventory()
  for (let slot = 0; slot < inventory.getContainerSize(); slot++) {
    let stack = inventory.getItem(slot)
    if (!stack.isEmpty() && SIGN_ITEMS.includes(String(stack.id))) {
      let removed = inventory.removeItemNoUpdate(slot)
      inventory.setChanged()
      if (!removed.isEmpty()) {
        logDestroyedSign(removed, 'Inventory of ' + player.getGameProfile().getName(), player)
      }
    }
  }
}

PlayerEvents.loggedIn(event => removeLooseSigns(event.player))
SIGN_ITEMS.forEach(item => {
  PlayerEvents.inventoryChanged(item, event => {
    let player = event.player
    removeLooseSigns(player)
    // /give can refill the same slot with an identical sign before the menu syncs.
    event.server.scheduleInTicks(1, () => {
      if (!player.isRemoved()) removeLooseSigns(player)
    })
  })
})
