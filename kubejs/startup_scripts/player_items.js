StartupEvents.registry('item', event => {
  event.create('bondstone').displayName('Bondstone').rarity('rare')
    .tooltip(Text.gold('Right-click to gain one companion bond.'))
    .tooltip(Text.gray('Maximum of ' + global.faePlayers.bonds.cap + ' bonds.'))
})

StartupEvents.registry('mob_effect', event => {
  event.create('hells_beckon').displayName("Hell's Beckon").harmful().color(0xb52721)
})
