// Personal scale and Bondstone upgrades are saved on the player.
// Only our own modifiers are replaced. Equipment and other mods keep theirs.
const progression = global.faePlayers
const statModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const statOperation = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const statId = Java.loadClass('net.minecraft.resources.ResourceLocation')
const chosenSize = 'FaeWildsHeight'
const earnedBonds = 'FaeWildsBonds'
const scaleStat = 'minecraft:generic.scale'

function setFaeBonus(player, attribute, key, value, multiply) {
  let instance = player.getAttribute(attribute)
  if (!instance) return
  let id = statId.parse('kubejs:' + key)
  let old = instance.getModifier(id)
  if (!value) {
    if (old) player.removeAttribute(attribute, id)
    return
  }
  if (old && old.amount() == value) return
  let operation = multiply ? statOperation.ADD_MULTIPLIED_TOTAL : statOperation.ADD_VALUE
  instance.addOrUpdateTransientModifier(new statModifier(id, value, operation))
}

function updateHeight(player) {
  let size = player.persistentData.getInt(chosenSize)
  if (!size) return
  // At 1.5x the vanilla crouch box would be 2.25 blocks high.
  // Keep it under two while crouched, including when a low ceiling holds the pose.
  let limit = progression.size.crouchLimit
  if (size > limit && (player.isShiftKeyDown() || player.isCrouching())) size = limit
  setFaeBonus(player, scaleStat, 'chosen_height', size / 100 - 1, true)
}

function updateBonds(player) {
  let cfg = progression.bonds
  let bonus = player.persistentData.getInt(earnedBonds)
  let stat = player.getAttribute(cfg.attribute)
  if (!stat) return
  setFaeBonus(player, cfg.attribute, 'bondstone', Math.min(bonus, Math.max(0, cfg.cap - stat.getBaseValue())), false)
}

ItemEvents.rightClicked('kubejs:bondstone', event => {
  let player = event.player
  if (player.level.isClientSide()) return
  let cfg = progression.bonds
  let current = player.getAttributeTotalValue(cfg.attribute)
  if (current + 1 > cfg.cap) {
    player.displayClientMessage(Text.gold('Companion bond limit reached.'), true)
    return
  }
  let previous = player.persistentData.getInt(earnedBonds)
  player.persistentData.putInt(earnedBonds, previous + 1)
  updateBonds(player)
  let next = player.getAttributeTotalValue(cfg.attribute)
  if (next > cfg.cap || next <= current) {
    player.persistentData.putInt(earnedBonds, previous)
    updateBonds(player)
    return
  }
  event.item.shrink(1)
  player.displayClientMessage(Text.gold('Companion bonds  ' + next + ' / ' + cfg.cap), true)
})

function offerHeight(player) {
  if (!player.persistentData.contains(chosenSize)) player.sendData('fae_size_open', {})
  else player.tell(Text.gold('Your height is already set to ' + player.persistentData.getInt(chosenSize) + '%.'))
}

ServerEvents.commandRegistry(event => {
  event.register(event.commands.literal('playerscale').executes(context => {
    offerHeight(context.source.getPlayerOrException())
    return 1
  }))
})

NetworkEvents.dataReceived('fae_size_choose', event => {
  let player = event.player
  let cfg = progression.size
  let value = event.data.getInt('percent')
  if (player.persistentData.contains(chosenSize) || value < cfg.min || value > cfg.max ||
      (value - cfg.min) % cfg.step != 0 || !player.isAlive()) return
  player.persistentData.putInt(chosenSize, value)
  updateHeight(player)
  player.tell(Text.gold('Height set to ' + value + '%.'))
})

PlayerEvents.loggedIn(event => {
  let p = event.player
  updateHeight(p)
  event.server.scheduleInTicks(20, () => {
    if (p.isRemoved()) return
    updateBonds(p)
    if (!p.persistentData.contains(chosenSize)) offerHeight(p)
  })
})

PlayerEvents.respawned(event => {
  updateHeight(event.player)
  updateBonds(event.player)
})

PlayerEvents.tick(event => {
  let p = event.player
  if (p.persistentData.getInt(chosenSize) > progression.size.crouchLimit) updateHeight(p)
})
