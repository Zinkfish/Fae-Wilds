// BetterEnd, Enderscape, Create, Hearth & Timber
// Keep the End ingredient groups identical for placed blocks and inventory items.
function addMaterialGroups(event, groups) {
  Object.keys(groups).forEach(tag => event.add(tag, groups[tag]))
}

ServerEvents.tags('block', event => {
  addMaterialGroups(event, global.faeEndMaterials)
})

ServerEvents.tags('item', event => {
  addMaterialGroups(event, global.faeEndMaterials)
  addMaterialGroups(event, global.faeItemGroups)
  let permits = Object.keys(global.faeCurrency.metals).map(metal => 'kubejs:' + metal + '_mint_permit')
  event.add('faewilds:minting_permits', permits)
})
