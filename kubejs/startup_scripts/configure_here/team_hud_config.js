// priority: 100
// Restart after editing. Match the server settings on clients and the server.
global.teamHudConfig = {
  // Server: only online Open Parties and Claims party members can see one another.
  enabled: true,
  updateTicks: 5,       // 20 ticks = one second
  includeSelf: false,
  acrossDimensions: true,
  showDistance: true,   // Send rounded distances only. No coordinates.
  maxRows: 8,           // Downed members take priority when space runs out.

  // Default for new players and /teamhud reset. Players can use /teamhud
  // to choose wildwood, portrait, starfall, vanguard or halo for themselves.
  layout: 'wildwood',

  // Client settings. Portrait also supports 'compact' and 'detailed'.
  portraitLayout: 'portrait',
  visible: true,
  side: 'right',        // 'right' or 'left'
  anchor: 'top',        // 'bottom' stacks upward
  inset: 4,             // GUI pixels from the side
  offset: 0.20,         // Fraction of screen height from the anchor
  gap: 3,
  width: 120,           // Portrait width. Other styles use fixed pixel art.
  pulse: true,          // Off keeps a steady red tint and the label
  pulseSeconds: 1.5,
  downLabel: 'Downed',
  deadLabel: 'Dead',

  // Portrait only: optional full card PNG. Example: 'kubejs:textures/gui/party.png'
  // Leave blank for the built-in night blue and gold frame.
  background: '',
  // Portrait palette. The warning colour is shared across styles.
  panel: 0x161b33,
  opacity: 0.86,
  frame: 0xa88b58,
  name: 0xffdf91,
  detail: 0xe1def5,
  health: 0xdb4559,
  absorption: 0xffca50,
  warning: 0xf02437
}
