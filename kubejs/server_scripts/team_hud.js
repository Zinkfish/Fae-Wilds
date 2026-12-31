// Open Parties and Claims owns membership. Read revival and health on the server,
// including for players outside the client's entity tracking range.
const partySettings = global.teamHudConfig
const openParties = Java.loadClass('xaero.pac.common.server.api.OpenPACServerAPI')
const revivalApi = Java.loadClass('net.blay09.mods.hardcorerevival.api.HardcoreRevivalAPI')
const lastPartyView = new Map()

// Preview replaces only the operator's own view. No party membership changes.
const previewViewers = new Set()
const previewRows = [
  { name: 'Briar', id: 'f5f39006-e83e-3338-a131-9e5efe00ac2f', health: 16, max: 20,
    extra: 4, distance: 12, remote: false, dead: false, down: false },
  { name: 'Juniper', id: 'd18df165-c705-3db8-b182-aeed8b8d6cd2', health: 1, max: 20,
    extra: 0, distance: 7, remote: false, dead: false, down: true }
]

function partyMember(player) {
  return {
    id: String(player.getGameProfile().getId()),
    name: String(player.getGameProfile().getName()),
    dimension: String(player.level.dimension),
    health: Math.ceil(player.getHealth() * 10) / 10,
    max: Math.ceil(player.getMaxHealth() * 10) / 10,
    extra: Math.ceil(player.getAbsorptionAmount()),
    down: revivalApi.isKnockedOut(player),
    dead: !player.isAlive()
  }
}

function sendPartyView(viewer, members, tick) {
  let rows = []
  for (let member of members) {
    let other = member.player
    if (!partySettings.includeSelf && other == viewer) continue
    let same = viewer.level == other.level
    if (!same && !partySettings.acrossDimensions) continue
    let distance = same && partySettings.showDistance ? Math.round(viewer.distanceTo(other)) : -1
    rows.push(Object.assign({ distance: distance, remote: !same }, member.stats))
  }

  let name = String(viewer.getGameProfile().getName())
  if (previewViewers.has(name)) {
    if (viewer.createCommandSourceStack().hasPermission(2)) rows = previewRows
    else previewViewers.delete(name)
  }
  let previous = lastPartyView.get(name)
  if (!rows.length && !previous) return
  let payload = JSON.stringify(rows.slice(0, Math.max(1, partySettings.maxRows)))
  if (previous && previous.payload == payload && tick - previous.tick < 60) return
  viewer.sendData('fae_team_hud', { payload: payload })
  if (rows.length) lastPartyView.set(name, { payload: payload, tick: tick })
  else lastPartyView.delete(name)
}

PlayerEvents.loggedOut(event => {
  let name = String(event.player.getGameProfile().getName())
  lastPartyView.delete(name)
  previewViewers.delete(name)
})

ServerEvents.tick(event => {
  let tick = event.server.getTickCount()
  if (!partySettings.enabled || tick % Math.max(1, partySettings.updateTicks) != 0) return
  let manager = openParties.get(event.server).getPartyManager()
  let parties = new Map()

  // Only actual members count. Invites, allies and claim permissions are separate.
  event.server.getPlayerList().getPlayers().forEach(player => {
    let party = manager.getPartyByMember(player.getGameProfile().getId())
    if (!party) {
      let name = String(player.getGameProfile().getName())
      if (previewViewers.has(name) || lastPartyView.has(name)) sendPartyView(player, [], tick)
      return
    }
    let id = String(party.getId())
    if (!parties.has(id)) parties.set(id, [])
    parties.get(id).push({ player: player, stats: partyMember(player) })
  })

  parties.forEach(members => {
    members.sort((a, b) => Number(b.stats.down) - Number(a.stats.down) ||
      a.stats.name.localeCompare(b.stats.name))
    members.forEach(member => sendPartyView(member.player, members, tick))
  })
})

// A choice belongs to the player in this save. Reset follows the pack default.
const hudStyleKey = 'FaeWildsTeamHud'
const hudStyles = ['wildwood', 'portrait', 'starfall', 'vanguard', 'halo']

function currentHudStyle(player) {
  let saved = String(player.persistentData.getString(hudStyleKey))
  if (hudStyles.includes(saved)) return saved
  return hudStyles.includes(partySettings.layout) ? partySettings.layout : 'wildwood'
}

function syncHudStyle(player) {
  player.sendData('fae_hud_style', { style: currentHudStyle(player) })
}

PlayerEvents.loggedIn(event => syncHudStyle(event.player))

ServerEvents.commandRegistry(event => {
  let commands = event.commands
  event.register(commands.literal('previewparty')
    .requires(source => source.hasPermission(2))
    .executes(context => {
      let player = context.source.getPlayerOrException()
      let name = String(player.getGameProfile().getName())
      if (previewViewers.has(name)) {
        previewViewers.delete(name)
        player.tell(Text.gold('Party preview off.'))
      } else {
        previewViewers.add(name)
        player.tell(Text.gold('Party preview on. Use /teamhud to change styles.'))
      }
      return 1
    }))

  let choices = hudStyles.concat(['reset'])
  let title = id => id.charAt(0).toUpperCase() + id.slice(1)
  let command = commands.literal('teamhud').executes(context => {
    let player = context.source.getPlayerOrException()
    let current = currentHudStyle(player)
    player.tell(Text.gold('Party HUD  ').append(Text.gray('Click a style to switch')))
    let menu = Text.of('')
    choices.forEach((id, i) => {
      if (i) menu.append(Text.of(i == 3 ? '\n' : '  '))
      let label = '[' + title(id) + ']'
      let button = id == current ? Text.green(label) : Text.aqua(label)
      menu.append(button.clickRunCommand('/teamhud ' + id))
    })
    player.tell(menu)
    return 1
  })

  choices.forEach(id => {
    command.then(commands.literal(id).executes(context => {
      let player = context.source.getPlayerOrException()
      if (id == 'reset') player.persistentData.remove(hudStyleKey)
      else player.persistentData.putString(hudStyleKey, id)
      syncHudStyle(player)
      player.tell(Text.gold('Party HUD  ').append(Text.white(title(currentHudStyle(player)))))
      return 1
    }))
  })
  event.register(command)
})
