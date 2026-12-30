// KubeJS, Minecraft
// Only the equipped Curio should survive. Leave altar items and container storage alone.
const SIGN_ITEMS = Object.keys(global.signTitles)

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
