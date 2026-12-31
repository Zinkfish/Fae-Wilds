if (Platform.isClientEnvironment()) {
  let MC = Java.loadClass('net.minecraft.client.Minecraft')
  let cfg = global.faePlayers.beckon
  let Id = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let Event = Java.loadClass('net.minecraft.sounds.SoundEvent')
  let Instance = Java.loadClass('net.minecraft.client.resources.sounds.SimpleSoundInstance')
  let Render = Java.loadClass('com.mojang.blaze3d.systems.RenderSystem')
  let overlay = Id.parse(cfg.overlay)
  let cue = Event.createVariableRangeEvent(Id.parse(cfg.sound))
  let playing = null
  let warning = null
  global.showBeckon = (stage, details) => {
    warning = null
    let mc = MC.getInstance()
    let sounds = mc.getSoundManager()
    if (playing) sounds.stop(playing)
    playing = null
    if (!stage) return
    playing = Instance.forUI(cue, cfg.pitch, cfg.volume)
    sounds.play(playing)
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
    // Stretch the transparent border to the viewport and restore the HUD tint.
    Render.enableBlend()
    Render.defaultBlendFunc()
    try {
      g.setColor(1, 1, 1, alpha)
      g.blit(overlay, 0, 0, 0, 0, w, h, w, h)
    } finally {
      g.setColor(1, 1, 1, 1)
      Render.disableBlend()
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
