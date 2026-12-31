if (Platform.isClientEnvironment()) {
  let MC = Java.loadClass('net.minecraft.client.Minecraft')
  let cfg = global.faePlayers.beckon
  let Id = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let Event = Java.loadClass('net.minecraft.sounds.SoundEvent')
  let Instance = Java.loadClass('net.minecraft.client.resources.sounds.SimpleSoundInstance')
  let laugh = Event.createVariableRangeEvent(Id.parse(cfg.sound))
  let warning = null
  global.showBeckon = (stage, details) => {
    warning = null
    if (!stage) return
    let mc = MC.getInstance()
    mc.getSoundManager().play(Instance.forUI(laugh, cfg.pitch, 0.7))
    let width = mc.getWindow().getGuiScaledWidth() - 36
    let lines = ['']
    details.split('  /  ').forEach(term => {
      let n = lines.length - 1
      let combined = lines[n] ? lines[n] + '  /  ' + term : term
      if (mc.font.width(combined) > width) lines.push(term)
      else lines[n] = combined
    })
    warning = { start: Date.now(), stage: stage, lines: lines }
  }

  NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiEvent$Post', event => {
    if (!warning) return
    let mc = MC.getInstance()
    let t = (Date.now() - warning.start) / 1000
    if (t > 6 || !mc.player || !mc.player.isAlive()) {
      warning = null
      return
    }
    if (mc.options.hideGui) return
    let g = event.getGuiGraphics()
    let w = g.guiWidth()
    let h = g.guiHeight()
    let alpha = Math.min(1, t * 4, 6 - t)
    let ink = (rgb, a) => (Math.round(alpha * a) << 24) | rgb
    let glow = ink(0x980d08, 182)
    g.fillGradient(0, 0, w, 47, glow, 0x00980d08)
    g.fillGradient(0, h - 47, w, h, 0x00980d08, glow)
    for (let i = 0; i < 22; i++) {
      let border = ink(0x990b06, 166 - 7 * i)
      g.fill(i, 0, i + 1, h, border)
      g.fill(w - i - 1, 0, w - i, h, border)
    }
    let y = h - 86 - warning.lines.length * 11
    let center = Math.floor(w / 2)
    let line = (s, dy, c) => g.drawCenteredString(mc.font, Text.of(s), center, y + dy, ink(c, 255))
    if (alpha < 0.03) return
    g.fill(12, y - 5, w - 12, h - 62, ink(0x170309, 190))
    line("Hell's Beckon " + ['I','II','III','IV','V'][warning.stage - 1], 0, 0xff8b50)
    line(cfg.warning, 11, 0xffdbc0)
    warning.lines.forEach((text, index) => line(text, 23 + 11 * index, 0xffbf98))
  })
}
