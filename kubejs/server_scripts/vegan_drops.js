// Vegan Mob Drops by notblue, CC BY-NC-SA 4.0. See CREDITS-vegan-drops.txt.
// Keep recipe unlocks, advancements and the flower tag together under their original names.
ServerEvents.generateData('after_mods', event => {
  let data = JSON.parse(JsonIO.readString('kubejs/config/vegan_drops.json'))
  Object.keys(data).forEach(key => event.json(key, data[key]))
})
