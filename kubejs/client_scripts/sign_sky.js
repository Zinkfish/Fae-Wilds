// KubeJS, Minecraft
// Build the title, lore and stat lines for the sky animation.

const sky = global.altarConfig.sky

function describeEffect(effect) {
  let id = effect.attribute
  let label = global.altarConfig.labels[id] || id
  let amount = effect.amount
  let prefix = amount > 0 ? '+' : ''

  if (effect.scaled) {
    let percent = Math.round(amount * 10000) / 100
    if (percent < 0 && (id == 'minecraft:generic.gravity' || id == 'minecraft:generic.fall_damage_multiplier')) {
      return -percent + '% less ' + label
    }
    return prefix + percent + '% ' + label
  }

  if (id == 'minecraft:generic.max_health') {
    amount /= 2
    if (Math.abs(amount) == 1) label = 'maximum heart'
  }
  let number = amount % 1 == 0 || id == 'minecraft:generic.step_height' ? String(amount) : amount.toFixed(2)
  return prefix + number + ' ' + label
}

NetworkEvents.dataReceived('sign_sky', event => {
  let item = String(event.data.getString('sign'))
  let sign = item.replace('kubejs:constellation_', '')
  let config = global.constellations[sign]
  if (!config || !global.signTitles[item]) {
    global.showSignSky(null)
    return
  }

  let effects = config.effects || []
  let icon = Item.of(item)
  global.showSignSky({
    icon: icon,
    title: config.title || icon.hoverName.getString(),
    lore: config.lore || '',
    stats: effects.length ? effects.map(describeEffect) : [sky.noEffects],
    drawbacks: effects.map((effect, index) => index >= global.signBenefits(config)),
    mark: sky.mark
  })
})
