let waitingForHeight = false

NetworkEvents.dataReceived('fae_size_open', () => {
  waitingForHeight = true
})

ClientEvents.tick(() => {
  if (!waitingForHeight || !Client.player || Client.screen || !Client.player.isAlive()) return
  waitingForHeight = false
  global.openHeightPicker()
})

NetworkEvents.dataReceived('fae_beckon', event => {
  global.showBeckon(event.data.getInt('stage'), String(event.data.getString('details')))
})

ClientEvents.loggedOut(() => {
  waitingForHeight = false
  global.showBeckon(0, '')
})
