// The preview renders the local skin and two oak blocks at 32 pixels per block.
// The player keeps their actual size until the server accepts the choice.
if (Platform.isClientEnvironment()) {
  let MC = Java.loadClass('net.minecraft.client.Minecraft')
  let Message = Java.loadClass('net.minecraft.client.gui.screens.GenericMessageScreen')
  let Inventory = Java.loadClass('net.minecraft.client.gui.screens.inventory.InventoryScreen')
  let Id = Java.loadClass('net.minecraft.resources.ResourceLocation')
  let plank = Id.parse('minecraft:textures/block/oak_planks.png')
  let cfg = global.faePlayers.size
  let picker = null
  let value = cfg.normal
  let gold = 0xffedc886 | 0
  let pale = 0xfff8ead3 | 0
  let sage = 0xffb1d999 | 0
  let buttons = [
    [156, 77, 36, '-'],
    [250, 77, 36, '+'],
    [156, 110, 130, 'Confirm height'],
    [156, 135, 130, 'Decide later']
  ]
  global.openHeightPicker = () => {
    value = cfg.normal
    picker = new Message(Text.of(''))
    MC.getInstance().setScreen(picker)
  }
  let inside = (b, x, y) => x >= b[0] && x < b[0] + b[2] && y >= b[1] && y < b[1] + 20
  let finish = save => {
    let client = MC.getInstance()
    if (save) client.player.sendData('fae_size_choose', { percent: value })
    else client.player.tell(Text.gold('Use /playerscale when you are ready.'))
    picker = null
    client.setScreen(null)
  }

  NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$MouseButtonPressed$Pre', event => {
    if (!picker || event.getScreen() != picker || event.getButton() != 0) return
    event.setCanceled(true)
    let x = event.getMouseX() - Math.floor((picker.width - 304) / 2)
    let y = event.getMouseY() - Math.floor((picker.height - 212) / 2)
    let index = buttons.findIndex(b => inside(b, x, y))
    if (index == 0) value = Math.max(cfg.min, value - cfg.step)
    if (index == 1) value = Math.min(cfg.max, value + cfg.step)
    if (index >= 2) finish(index == 2)
  })

  NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$KeyPressed$Pre', event => {
    if (picker && event.getScreen() == picker && event.getKeyCode() == 256) {
      event.setCanceled(true)
      finish(false)
    }
  })

  NativeEvents.onEvent('net.neoforged.neoforge.client.event.ScreenEvent$Render$Post', event => {
    if (!picker || event.getScreen() != picker) return
    let client = MC.getInstance()
    if (!client.player) return
    let g = event.getGuiGraphics()
    let x = Math.floor((picker.width - 304) / 2)
    let y = Math.floor((picker.height - 212) / 2)
    let box = (a, b, w, h, c) => g.fill(x + a, y + b, x + a + w, y + b + h, c | 0)
    let label = (msg, a, b, c) => g.drawCenteredString(client.font, Text.of(msg), x + a, y + b, c)
    box(0, 0, 304, 212, 0xffa68956)
    box(1, 1, 302, 210, 0xff17192b)
    box(4, 4, 296, 204, 0xff26263a)
    label('Choose your height', 152, 14, gold)
    label('This choice is permanent in this world.', 152, 28, pale)
    box(14, 44, 130, 115, 0xff151927)
    box(19, 143, 120, 1, gold)
    for (let i = 0; i < 2; i++) {
      g.blit(plank, x + 26, y + 79 + i * 32, 0, 0, 32, 32, 32, 32)
    }
    box(26, 110, 32, 1, 0xff543921)
    box(26, 111, 32, 1, 0xffdac585)
    label('2 blocks', 42, 148, pale)
    let size = Math.round(32 * value / 100)
    let mid = y + 143 - Math.round(0.9 * size)
    Inventory.renderEntityInInventoryFollowsAngle(g, x + 64, mid - 48, x + 140, mid + 48,
      size, 0, 0, 0, client.player)
    label('Player scale', 221, 49, gold)
    label((1.8 * value / 100).toFixed(2) + ' blocks tall', 221, 62, pale)
    label(value + '%', 221, 83, sage)
    buttons.forEach((b, i) => {
      let hover = inside(b, event.getMouseX() - x, event.getMouseY() - y)
      box(b[0], b[1], b[2], 20, hover ? pale : i == 2 ? sage : gold)
      box(b[0] + 1, b[1] + 1, b[2] - 2, 18, i == 2 ? 0xff35523f : 0xff373951)
      label(b[3], b[0] + b[2] / 2, b[1] + 6, pale)
    })
    label('At any height you can still crawl through', 152, 169, sage)
    label('one-block gaps and crouch through two-block gaps.', 152, 181, sage)
    label('Use /playerscale if you decide later.', 152, 196, gold)
  })
}
