NetworkEvents.dataReceived('fae_hud_style', event => {
  global.selectPartyStyle(String(event.data.getString('style')))
})

NetworkEvents.dataReceived('fae_team_hud', event => {
  global.setPartyRows(JSON.parse(String(event.data.getString('payload'))))
})

ClientEvents.loggedOut(() => {
  global.selectPartyStyle('wildwood')
  global.setPartyRows([])
  global.pausePartyHud(0)
})

// Keep the stars cinematic clear of party cards.
NetworkEvents.dataReceived('sign_sky', event => {
  let item = String(event.data.getString('sign'))
  global.pausePartyHud(global.signTitles[item] ? global.altarConfig.sky.duration : 0)
})
