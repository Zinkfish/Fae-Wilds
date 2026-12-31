// A single Nether visit. The timer pauses while offline and ends on exit or death.
const beckon = global.faePlayers.beckon
const exposureKey = 'FaeNetherTicks'
const beckonEffect = 'kubejs:hells_beckon'
const hellStats = {
  health: ['minecraft:generic.max_health', 'max health'],
  roll: ['combat_roll:recharge', 'roll recharge'],
  air: ['minecraft:generic.oxygen_bonus', 'oxygen bonus'],
  healing: ['attributecore:incoming_healing', 'incoming healing'],
  luck: ['minecraft:generic.luck', 'luck']
}
const hellModifier = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier')
const hellOp = Java.loadClass('net.minecraft.world.entity.ai.attributes.AttributeModifier$Operation')
const hellId = Java.loadClass('net.minecraft.resources.ResourceLocation')
const stageTicks = Math.max(1, Math.round(beckon.seconds * 20))

function setBeckon(p, stage, notify) {
  let penalties = beckon.stages[stage - 1] || {}
  let lines = []
  Object.keys(hellStats).forEach(key => {
    let attribute = p.getAttribute(hellStats[key][0])
    let id = hellId.parse('kubejs:beckon_' + key)
    let value = penalties[key]
    if (!attribute) return
    p.removeAttribute(hellStats[key][0], id)
    if (!value) return
    let op = key == 'roll' ? hellOp.ADD_MULTIPLIED_TOTAL : hellOp.ADD_VALUE
    attribute.addTransientModifier(new hellModifier(id, value, op))
    let amount = key == 'roll' || key == 'healing' ? Math.round(100 * value) + '%' : String(value)
    lines.push((value > 0 ? '+' : '') + amount + ' ' + hellStats[key][1])
  })
  if (p.getHealth() > p.getMaxHealth()) p.setHealth(p.getMaxHealth())
  if (!stage) {
    p.removeEffect(beckonEffect)
    p.persistentData.remove(exposureKey)
    p.sendData('fae_beckon', { stage: 0 })
    return
  }
  p.potionEffects.add(beckonEffect, -1, stage - 1, false, true)
  if (notify) p.sendData('fae_beckon', { stage: stage, details: lines.join('  /  ') })
}

function clearBeckon(p) {
  if (p.persistentData.contains(exposureKey) || p.hasEffect(beckonEffect)) setBeckon(p, 0, false)
}

PlayerEvents.tick(event => {
  let p = event.player
  let data = p.persistentData
  if (String(p.level.dimension) != 'minecraft:the_nether' || !p.isAlive()) {
    if (data.contains(exposureKey)) clearBeckon(p)
    return
  }
  let limit = stageTicks * beckon.stages.length
  let previous = data.getInt(exposureKey)
  let ticks = Math.min(previous + 1, limit)
  if (previous != ticks) data.putInt(exposureKey, ticks)
  let stage = Math.floor(ticks / stageTicks)
  if (!stage) return
  let changed = previous < ticks && ticks % stageTicks == 0
  if (changed || (p.tickCount % 20 == 0 && !p.hasEffect(beckonEffect))) setBeckon(p, stage, changed)
})

PlayerEvents.loggedIn(event => {
  let p = event.player
  if (String(p.level.dimension) != 'minecraft:the_nether') return clearBeckon(p)
  let stage = Math.min(beckon.stages.length, Math.floor(p.persistentData.getInt(exposureKey) / stageTicks))
  if (stage) setBeckon(p, stage, false)
})

PlayerEvents.respawned(event => clearBeckon(event.player))
EntityEvents.death('minecraft:player', event => clearBeckon(event.entity))
