// priority: 100
// Restart the game and server after editing.
global.faePlayers = {
  // Sizes are hundredths of normal height. The initial choice is permanent per save.
  size: { min: 50, max: 150, step: 5, normal: 100, crouchLimit: 132 },
  bonds: { cap: 10, attribute: 'kindred:max_companion_bonds' },
  beckon: {
    seconds: 180, // First stage after 3 minutes, last stage after 15.
    // Sound event from assets/kubejs/sounds.json. A pitch of 1 keeps the original recording.
    sound: 'kubejs:hells_beckon',
    pitch: 1,
    volume: 0.7,
    overlay: 'kubejs:textures/misc/hells_beckon_screen_effect.png',
    warning: 'The grip of hell on your mind grows stronger...',
    // Each row is the full penalty for that stage. Roll is a percentage of total.
    // AttributeCore expresses healing as an adjustment to the normal healing rate.
    stages: [
      { health: -2 },
      { health: -4, roll: -0.5 },
      { health: -6, roll: -0.5, air: -1 },
      { health: -8, roll: -0.5, air: -2, healing: -0.5 },
      { health: -10, roll: -0.5, air: -2, healing: -0.5, luck: 2 }
    ]
  }
}
