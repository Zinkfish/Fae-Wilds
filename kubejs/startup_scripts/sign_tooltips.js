// The modifier's position in altar_config.js determines its color on both displays.
global.signBenefits = sign => sign.benefits == null ? global.altarConfig.defaultBenefits : sign.benefits

if (Platform.isClientEnvironment()) {
  let Translation = Java.loadClass('net.minecraft.network.chat.contents.TranslatableContents')
  let Component = Java.loadClass('net.minecraft.network.chat.Component')
  let attributes = Java.loadClass('net.minecraft.core.registries.BuiltInRegistries').ATTRIBUTE
  let Id = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let colors = global.altarConfig.sky.colors

  // Curios may sort the attributes. Match their translation keys before putting them back in sign order.
  let translationIndex = (line, keys) => {
    let text = line.getContents()
    if (text instanceof Translation) {
      let index = keys.indexOf(String(text.getKey()))
      if (index >= 0) return index
      for (let arg of text.getArgs()) {
        if (!(arg instanceof Component)) continue
        index = translationIndex(arg, keys)
        if (index >= 0) return index
      }
    }
    for (let child of line.getSiblings()) {
      let index = translationIndex(child, keys)
      if (index >= 0) return index
    }
    return -1
  }

  NativeEvents.onEvent('lowest', 'net.neoforged.neoforge.event.entity.player.ItemTooltipEvent', event => {
    let id = String(event.getItemStack().id)
    if (!global.signTitles[id]) return
    let sign = global.constellations[id.slice('kubejs:constellation_'.length)]
    let effects = sign.effects || []
    if (!effects.length) return

    let lines = event.getToolTip()
    lines.removeIf(line => {
      let text = line.getContents()
      return text instanceof Translation && text.getKey() == 'curios.modifiers.constellation'
    })
    let keys = effects.map(effect => {
      let attribute = attributes.get(Id.parse(effect.attribute))
      return attribute ? String(attribute.getDescriptionId()) : ''
    })
    let positions = []
    let modifiers = []
    for (let i = 0; i < lines.size(); i++) {
      let line = lines.get(i)
      let index = translationIndex(line, keys)
      if (index < 0) continue
      let color = index < global.signBenefits(sign) ? colors.benefit : colors.drawback
      positions.push(i)
      modifiers.push({ index: index, line: Component.literal(line.getString()).withColor(color) })
    }
    modifiers.sort((a, b) => a.index - b.index)
    modifiers.forEach((entry, i) => lines.set(positions[i], entry.line))
  })
}
