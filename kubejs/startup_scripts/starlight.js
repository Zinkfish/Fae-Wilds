// KubeJS, Curios, NeoForge
// Tell the wearer when their sign changes, then draw the sky and start the music.
NativeEvents.onEvent('top.theillusivec4.curios.api.event.CurioChangeEvent', event => {
  let player = event.getEntity()
  if (!player.isPlayer() || player.level.isClientSide()) return
  if (event.getIdentifier() != 'constellation' || event.getSlotIndex() != 0) return
  if (player.tickCount < 3 || event.getFrom().id == event.getTo().id) return

  player.sendData('sign_sky', {sign: String(event.getTo().id)})
})

const reveal = global.altarConfig.sky
const colors = reveal.colors

function skyOpacity(elapsed) {
  let remaining = reveal.duration - elapsed
  let progress = Math.max(0, Math.min(1, elapsed / reveal.fadeIn, remaining / reveal.fadeOut))
  return progress * progress * (3 - 2 * progress)
}

function drawStars(graphics, elapsed, color) {
  let width = graphics.guiWidth()
  let height = graphics.guiHeight()
  graphics.fillGradient(0, 0, width, height, color(colors.zenith, 1), color(colors.horizon, 1))

  // Give each star a fixed starting point so it drifts smoothly between frames.
  for (let i = 1; i <= reveal.stars; i++) {
    let x = Math.floor((i * 0.618034 % 1) * width)
    let y = Math.floor(((i * i * 0.1371 % 1) * height + height - elapsed * 1.6) % height)
    if (Math.abs(x - width / 2) < 110 && y > height / 2 - 35 && y < height / 2 + 95) continue

    let light = 0.61 + 0.35 * Math.sin(i + 3 * elapsed)
    let tint = color(i % 4 ? colors.star : colors.goldStar, light)
    graphics.fill(x, y, x + 1, y + 1, tint)
    if (i % 11 == 0) {
      graphics.fill(x - 1, y, x + 2, y + 1, tint)
      graphics.fill(x, y - 2, x + 1, y + 3, tint)
    }
  }
}

function drawSign(graphics, icon, elapsed) {
  let pose = graphics.pose()
  let burst = Math.min(1, elapsed / 0.64)
  let zoom = (1 - Math.pow(1 - burst, 3)) * (3 + 3 * Math.sin(burst * Math.PI))
  zoom *= Math.min(1, (reveal.duration - elapsed) * 2)

  pose.pushPose()
  try {
    pose.translate(0, -62 * burst + Math.sin(elapsed * 3) * 1.5, 0)
    pose.scale(zoom, zoom, 1)
    graphics.renderItem(icon, -8, -8)
  } finally {
    pose.popPose()
  }
}

function drawSkyText(graphics, font, sky, elapsed, fade, color) {
  let line = (text, y, tint, delay) => {
    let opacity = Math.min(1, (elapsed - delay) * 4)
    if (opacity * fade < 0.03) return
    let rise = Math.floor(4 * (1 - opacity))
    graphics.drawCenteredString(font, Text.of(String(text)), 0, y + rise, color(tint, opacity))
  }

  line(sky.title, -28, colors.title, 0.55)
  line(sky.lore, -12, colors.lore, 0.78)
  graphics.fill(-52, 4, 53, 5, color(colors.divider, 0.7))
  graphics.fill(-1, 3, 2, 6, color(colors.accent, 1))

  let spacing = Math.min(15, 60 / Math.max(1, sky.stats.length - 1))
  sky.stats.forEach((text, index) => {
    let tint = sky.drawbacks[index] ? colors.drawback : colors.benefit
    line(text, 15 + spacing * index, tint, 1 + index * 0.17)
  })
  line(sky.mark, Math.max(80, 30 + spacing * (sky.stats.length - 1)), colors.title, Math.max(1.7, 1 + sky.stats.length * 0.17))
}

function renderSky(graphics, client, sky, elapsed) {
  let pose = graphics.pose()
  let fade = skyOpacity(elapsed)
  let color = (rgb, opacity) => (Math.floor(255 * fade * opacity) << 24) | rgb
  pose.pushPose()
  try {
    // Cover the HUD without changing the player's F1 setting.
    graphics.flush()
    // Stay inside NeoForge's GUI depth range, leaving room for the item icon.
    let front = Math.max(10000, 200 * client.gui.getLayerCount())
    pose.translate(0, 0, front - 200 - pose.last().pose().m32())
    drawStars(graphics, elapsed, color)

    let width = graphics.guiWidth()
    let height = graphics.guiHeight()
    let textWidth = Math.max(250, client.font.width(String(sky.lore)) + 24)
    sky.stats.forEach(text => {
      textWidth = Math.max(textWidth, client.font.width(String(text)) + 24)
    })
    let fit = Math.min(1, height / 210, width / textWidth)
    pose.translate(Math.floor(width / 2), Math.floor(height / 2), 0)
    pose.scale(fit, fit, 1)
    drawSign(graphics, sky.icon, elapsed)
    drawSkyText(graphics, client.font, sky, elapsed, fade, color)
  } finally {
    pose.popPose()
  }
}

if (Platform.isClientEnvironment()) {
  let $Minecraft = Java.loadClass('net.minecraft.client.Minecraft')
  let $Sound = Java.loadClass('net.minecraft.client.resources.sounds.SimpleSoundInstance')
  let $Event = Java.loadClass('net.minecraft.sounds.SoundEvent')
  let $Id = Java.loadClass('net.minecraft.resources.ResourceLocation')

  let music = $Event.createVariableRangeEvent($Id.parse(reveal.music))
  let playing = null
  let sky = null
  let startedAt = 0

  let play = sound => {
    let manager = $Minecraft.getInstance().getSoundManager()
    if (playing) manager.stop(playing)
    playing = sound
    if (playing) manager.play(playing)
  }

  global.showSignSky = sign => {
    sky = sign
    startedAt = Date.now()
    play(sign ? $Sound.forMusic(music) : null)
  }

  // Pause background music for the full track. Leave the player's volume sliders alone.
  NativeEvents.onEvent('net.neoforged.neoforge.client.event.SelectMusicEvent', event => {
    if (!sky && !playing) return
    let client = $Minecraft.getInstance()
    if (!client.player) {
      sky = null
      play(null)
      return
    }
    if (playing && !client.getSoundManager().isActive(playing)) playing = null
    if (sky || playing) event.overrideMusic(null)
  })

  NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiEvent$Post', event => {
    if (!sky) return
    let client = $Minecraft.getInstance()
    let elapsed = (Date.now() - startedAt) / 1000
    if (!client.player || elapsed >= reveal.duration) {
      sky = null
      if (!client.player) play(null)
      return
    }

    try {
      renderSky(event.getGuiGraphics(), client, sky, elapsed)
    } catch (error) {
      sky = null
      console.error(String(error))
    }
  })
}
