// Render from the last server snapshot. The tab list supplies skin textures.
if (Platform.isClientEnvironment()) {
  let MinecraftClient = Java.loadClass('net.minecraft.client.Minecraft')
  let UUID = Java.loadClass('java.util.UUID')
  let Face = Java.loadClass('net.minecraft.client.gui.components.PlayerFaceRenderer')
  let Resource = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let cfg = global.teamHudConfig
  let background = cfg.background ? Resource.tryParse(cfg.background) : null
  let style = 'wildwood'
  let heights = { wildwood: 31, starfall: 31, vanguard: 27, halo: 31 }
  global.selectPartyStyle = choice => {
    style = choice
    failed = false
  }
  let Skin = Java.loadClass('net.minecraft.client.resources.DefaultPlayerSkin')
  let failed = false
  let rows = []
  let expires = 0
  let pausedUntil = 0

  global.setPartyRows = data => {
    rows = data
    expires = Date.now() + Math.max(10000, cfg.updateTicks * 200)
  }
  global.pausePartyHud = seconds => {
    pausedUntil = Date.now() + seconds * 1000
  }

  let color = (rgb, alpha) => (Math.round(alpha * 255) << 24) | rgb
  let fit = (font, text, width) => {
    if (font.width(text) <= width) return text
    while (text.length && font.width(text + '..') > width) text = text.slice(0, -1)
    return text + '..'
  }

  let card = (g, client, row, x, y, w, h, now) => {
    let fill = (left, top, right, bottom, rgb, alpha) =>
      g.fill(x + left, y + top, x + right, y + bottom, color(rgb, alpha))
    let label = (text, left, top, width, rgb) =>
      g.drawString(client.font, fit(client.font, text, width), x + left, y + top, color(rgb, 1))
    let edge = row.down ? cfg.warning : cfg.frame
    if (background) {
      g.blit(background, x, y, 0, 0, w, h, w, h)
    } else {
      fill(1, 0, w - 1, 1, edge, 0.95)
      fill(1, h - 1, w - 1, h, edge, 0.95)
      fill(0, 1, 1, h - 1, edge, 0.95)
      fill(w - 1, 1, w, h - 1, edge, 0.95)
      fill(1, 1, w - 1, h - 1, cfg.panel, cfg.opacity)
      fill(2, 1, w - 2, 2, cfg.name, 0.16)
    }

    let end = w - 5
    if (cfg.portraitLayout != 'compact') {
      let size = h - 8
      let left = w - size - 4
      end = left - 5
      fill(left - 1, 3, w - 3, h - 3, edge, 1)
      let info = client.getConnection().getPlayerInfo(UUID.fromString(row.id))
      if (info) Face.draw(g, info.getSkin().texture(), x + left, y + 4, size, true, false)
      else label(row.name.charAt(0), left + 3, 6, size, cfg.panel)
    }

    label(row.name, 5, 4, end - 5, cfg.name)
    let top = h - (row.down || row.dead ? 9 : cfg.portraitLayout == 'compact' ? 7 : 9)
    if (cfg.portraitLayout == 'detailed') {
      let detail = Math.ceil(row.health) + '/' + Math.ceil(row.max)
      if (row.extra) detail += ' +' + row.extra
      if (row.remote) {
        let place = row.dimension.split(':').pop().replace(/^the_/, '').replace(/_/g, ' ')
        place = place.charAt(0).toUpperCase() + place.slice(1)
        let combined = detail + '  ' + place
        detail = client.font.width(combined) <= end - 5 ? combined : place
      } else if (row.distance >= 0) detail += '  ' + row.distance + 'm'
      label(detail, 5, 14, end - 5, cfg.detail)
    }
    if (row.down || row.dead) {
      label(row.down ? cfg.downLabel : cfg.deadLabel, 5, top - 2, end - 5, 0xffffff)
    } else {
      let unit = (end - 5) / Math.max(1, row.max + row.extra)
      let hp = 5 + Math.round(Math.min(row.health, row.max) * unit)
      fill(4, top - 1, end + 1, top + 6, 0x090917, 1)
      fill(5, top, end, top + 5, 0x522637, 1)
      if (hp > 5) {
        fill(5, top, hp, top + 5, cfg.health, 1)
        fill(5, top, hp, top + 1, 0xffffff, 0.36)
      }
      if (row.extra) fill(hp, top, hp + Math.round(row.extra * unit), top + 5, cfg.absorption, 1)
    }
    if (row.down) {
      let pulse = cfg.pulse ? Math.sin((now * 0.006283185) / Math.max(0.5, cfg.pulseSeconds)) : 0
      g.flush()
      fill(0, 0, w, h, cfg.warning, 0.32 + 0.19 * pulse)
    }
  }

  // Precompute the circular meter once. Merge horizontal runs of the same
  // colour so the renderer never has to draw the whole disc pixel by pixel.
  let rings = new Map()
  let ring = (health, extra) => {
    let key = health + '/' + extra
    if (rings.has(key)) return rings.get(key)
    let spans = []
    for (let j = -14; j <= 14; j++) {
      let span = null
      for (let i = -14; i <= 14; i++) {
        let radius = i * i + j * j
        if (radius > 210) continue
        let fraction = (Math.atan2(i, -j) / (2 * Math.PI) + 1) % 1
        let layer = 0
        if (radius >= 144 && radius < 196) layer = fraction < health / 100 ? 1 : 2
        if (radius >= 196 && fraction < extra / 100) layer = 3
        if (span && span.layer == layer) span.width++
        else {
          span = { x: i, y: j, width: 1, layer: layer }
          spans.push(span)
        }
      }
    }
    if (rings.size >= 64) rings.clear()
    rings.set(key, spans)
    return spans
  }

  let draw = (g, client, style, row, x, y, now) => {
    let rect = (a, b, w, h, c, o) => g.fill(x + a, y + b, x + a + w, y + b + h, color(c, o == null ? 1 : o))
    let text = (msg, a, b, c) => g.drawString(client.font, msg, x + a, y + b, color(c, 1))
    let right = (msg, a, b, c) => text(msg, a - client.font.width(msg), b, c)
    let face = (a, b, size) => {
      let id = UUID.fromString(row.id)
      let info = client.getConnection().getPlayerInfo(id)
      let skin = info ? info.getSkin() : Skin.get(id)
      Face.draw(g, skin.texture(), x + a, y + b, size, true, false)
    }
    let sprite = (a, b, lines, palette) =>
      lines.forEach((line, j) => {
        for (let i = 0; i < line.length; i++) {
          let c = palette[line[i]]
          if (c != null) rect(a + i, b + j, 1, 1, c)
        }
      })
    let star = (a, b, c) => {
      rect(a - 1, b, 3, 1, c)
      rect(a, b - 2, 1, 5, c)
      rect(a, b, 1, 1, 0xffffff)
    }
    let down = row.down || row.dead
    let status = row.down ? cfg.downLabel : cfg.deadLabel
    let nameWidth =
      style == 'halo'
        ? 82
        : style == 'vanguard'
          ? 76 - client.font.width(row.health + '/' + row.max)
          : row.extra
            ? 68 - client.font.width('+' + row.extra)
            : 73
    let name = fit(client.font, row.name, Math.max(20, nameWidth))
    let hot = 0xff697c
    let gold = 0xffcf62
    let pale = 0xfff5e1
    let pulse =
      0.24 +
      (cfg.pulse && row.down ? 0.13 * Math.sin((now * 0.006283185) / Math.max(0.5, cfg.pulseSeconds)) : 0)
    let ratio = Math.max(0, Math.min(1, row.health / Math.max(1, row.max)))
    let cross = (a, b) => {
      rect(a, b + 2, 7, 3, hot)
      rect(a + 2, b, 3, 7, hot)
      rect(a + 3, b + 1, 1, 5, 0xffd9d0)
    }
    if (style == 'wildwood') {
      // Cut timber plaque, brass studs, paired leaves, ten heart sockets.
      rect(4, 3, 113, 26, 0x1a120e)
      rect(3, 5, 115, 22, 0x1a120e)
      rect(5, 4, 111, 23, 0x955936)
      rect(6, 5, 109, 20, 0x47291e)
      rect(7, 6, 107, 18, 0x30231c)
      rect(7, 5, 107, 1, 0xdeab62)
      rect(7, 25, 107, 1, 0x673b25)
      rect(4, 3, 26, 25, 0x271c15)
      rect(5, 4, 24, 23, 0xbc8c4d)
      rect(6, 5, 22, 21, 0x3e3321)
      face(8, 7, 18)
      let leaves = [
        '.....bgg',
        '....bgg.',
        'bb..gg..',
        'bgg.g...',
        '.ggha...',
        '...ha...',
        '...aa...',
        '..aa....'
      ]
      let leaf = (a, b) => sprite(a, b, leaves, { b: 0xc6e984, g: 0x679649, h: 0xffcc72, a: 0x926336 })
      leaf(1, 0)
      leaf(109, 1)
      leaf(23, 21)
      rect(114, 23, 2, 2, gold)
      text(name, 34, 7, 0xffdfa5)
      if (down) {
        cross(35, 17)
        text(status, 46, 17, 0xffb5a4)
      } else {
        for (let i = 0; i < 10; i++) {
          let active = i < Math.round(10 * ratio)
          sprite(
            34 + i * 8,
            17,
            ['.rr.rr.', 'rhrrrrr', 'rrrrrrr', '.rrrrs.', '..rrs..', '...s...'],
            active ? { r: 0xec5251, h: 0xffb491, s: 0xb63632 } : { r: 0x684641, h: 0x80544b, s: 0x4d3833 }
          )
        }
        if (row.extra) right('+' + row.extra, 106, 7, gold)
      }
      if (down) {
        g.flush()
        rect(4, 4, 112, 23, cfg.warning, pulse)
      }
    }
    if (style == 'starfall') {
      // Hanging crystal and a strand of luminous stars.
      let ink = down ? hot : 0xb59cff
      rect(10, 3, 102, 24, 0x120e32, 0.92)
      for (let i = 0; i < 12; i++) {
        rect(111, 3 + i, 1 + i, 1, 0x120e32)
        rect(111, 26 - i, 1 + i, 1, 0x120e32)
        rect(111 + i, 3 + i, 1, 1, ink)
        rect(111 + i, 26 - i, 1, 1, ink)
      }
      rect(16, 3, 96, 1, ink, 0.72)
      rect(16, 26, 96, 1, ink, 0.72)
      for (let i = 0; i < 16; i++) {
        rect(16 - i, i, 2 * i + 1, 1, ink)
        rect(16 - i, 30 - i, 2 * i + 1, 1, ink)
        if (i > 1) {
          rect(18 - i, i, 2 * i - 3, 1, 0x38285d)
          rect(18 - i, 30 - i, 2 * i - 3, 1, 0x38285d)
        }
      }
      face(8, 7, 16)
      star(16, 2, pale)
      star(16, 28, pale)
      star(114, 15, ink)
      text(name, 35, 7, 0xf3e6ff)
      if (down) {
        cross(35, 17)
        text(status, 47, 17, 0xffc3d7)
      } else {
        if (row.extra) right('+' + row.extra, 105, 7, gold)
        rect(36, 20, 69, 1, 0x6459a5)
        for (let i = 0; i < 10; i++) {
          let a = 37 + i * 7
          if (i < Math.round(10 * ratio)) {
            rect(a - 2, 20, 5, 1, 0xd9abff)
            rect(a - 1, 19, 3, 3, 0x996aff)
            star(a, 20, 0xe7c6ff)
          } else {
            rect(a - 1, 19, 3, 3, 0x665593)
            rect(a, 20, 1, 1, 0x191332)
          }
        }
      }
      if (down) {
        g.flush()
        rect(9, 4, 103, 22, cfg.warning, pulse)
      }
    }
    if (style == 'vanguard') {
      let tint = down ? hot : 0x5ae6de
      for (let i = 0; i < 27; i++) {
        let a = 8 - Math.floor(i / 4)
        rect(a, i, 120 - a, 1, down ? 0x481826 : 0x0a1721, 0.94)
        rect(a, i, 2, 1, tint)
      }
      rect(98, 3, 20, 21, 0x3f5666)
      face(99, 4, 18)
      text(name, 14, 4, 0xf5faff)
      if (down) {
        cross(15, 15)
        text(status.toUpperCase(), 27, 15, 0xffc5cc)
      } else {
        right(row.health + '/' + row.max, 93, 4, tint)
        rect(12, 15, 82, 7, 0x344854)
        let u = 82 / (row.max + row.extra)
        let n = Math.round(u * row.health)
        rect(12, 15, n, 7, tint)
        rect(12, 15, n, 1, 0xc5ffff)
        if (row.extra) rect(12 + n, 15, Math.round(u * row.extra), 7, gold)
        for (let i = 1; i < 5; i++) rect(12 + Math.round((i * 82) / 5), 15, 1, 7, 0x0a1721)
      }
      rect(118, 0, 2, 27, tint)
      if (down) {
        g.flush()
        rect(9, 0, 111, 27, cfg.warning, pulse)
      }
    }
    if (style == 'halo') {
      let tint = down ? hot : ratio < 0.5 ? 0xffac62 : 0x7ef2be
      let cx = 104,
        cy = 15
      for (let i = 0; i < 16; i++) rect(37 + 4 * i, 3, 4, 24, 0x06171d, i * 0.041)
      let palette = [0x0c1b29, tint, 0x3e515e, gold]
      let meter = ring(
        down ? 100 : Math.round(ratio * 100),
        down ? 0 : Math.min(100, Math.round((row.extra * 100) / Math.max(1, row.max)))
      )
      meter.forEach(span => rect(cx + span.x, cy + span.y, span.width, 1, palette[span.layer]))
      face(cx - 8, cy - 8, 16)
      right(name, 85, 5, 0xffffff)
      right(down ? status : Math.round(100 * ratio) + '%' + (row.extra ? ' +' + row.extra : ''), 85, 16, tint)
      if (down) {
        g.flush()
        rect(cx - 9, cy - 9, 18, 18, cfg.warning, pulse)
      }
    }
  }

  NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiEvent$Post', event => {
    if (failed || !cfg.visible || !rows.length) return
    let now = Date.now()
    let client = MinecraftClient.getInstance()
    if (!client.player || client.options.hideGui || now >= expires || now < pausedUntil) return
    let g = event.getGuiGraphics()
    let w = Math.min(
      g.guiWidth(),
      Math.max(
        80,
        cfg.width + (cfg.portraitLayout == 'detailed' ? 24 : cfg.portraitLayout == 'compact' ? -24 : 0)
      )
    )
    let h =
      cfg.portraitLayout == 'detailed'
        ? 35
        : cfg.portraitLayout == 'compact' && !rows.some(row => row.down || row.dead)
          ? 21
          : 25
    if (style != 'portrait') {
      w = 120
      h = heights[style]
    }
    let x = Math.max(0, Math.min(g.guiWidth() - w, cfg.inset))
    if (cfg.side == 'right') x = g.guiWidth() - w - x
    let bottom = cfg.anchor == 'bottom'
    let start = Math.max(0, Math.round(g.guiHeight() * cfg.offset))
    for (let i = 0; i < rows.length; i++) {
      let offset = start + i * (h + Math.max(0, cfg.gap))
      if (offset + h > g.guiHeight()) break
      try {
        let y = bottom ? g.guiHeight() - offset - h : offset
        if (style == 'portrait') card(g, client, rows[i], x, y, w, h, now)
        else draw(g, client, style, rows[i], x, y, now)
      } catch (error) {
        failed = true
        console.error('Party HUD paused after a drawing error: ' + error)
        break
      }
    }
  })
}
