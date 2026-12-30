// Minecraft, Caverns & Chasms, Galosphere, Iron's Lib
// Replace each body modifier by attribute and ID so unrelated bonuses survive.
ItemEvents.modification(event => {
  function applyArmor(id, stats) {
    event.modify(id, item => {
      function setBonus(attribute, amount, scaled) {
        item.addAttributeModifier(attribute, {
          id: 'minecraft:armor.body',
          amount: amount,
          operation: scaled ? 'add_multiplied_total' : 'add_value'
        }, 'body')
      }
      setBonus('minecraft:generic.armor', stats.armor, false)
      setBonus('minecraft:generic.armor_toughness', stats.toughness, false)
      if (stats.bonuses) {
        stats.bonuses.forEach(bonus => setBonus(bonus.attribute, bonus.amount, bonus.scaled))
      }
    })
  }

  Object.keys(global.faeHorseArmor).forEach(id => applyArmor(id, global.faeHorseArmor[id]))
  Object.keys(global.faeCopperArmor).forEach(stage => {
    let stats = global.faeCopperArmor[stage]
    applyArmor('caverns_and_chasms:' + stage + '_horse_armor', stats)
    applyArmor('caverns_and_chasms:waxed_' + stage + '_horse_armor', stats)
  })
})
