# Constellations

Minecraft Java 1.21.1 • NeoForge 21.1.268 • KubeJS 2101.7.2-build.381 • Curios 9.6.1

## Installation

Copy the `kubejs` folder into both game directories and restart the client and server. Keep the existing folder structure. If you used the old five-ring example, remove its `server_scripts/constellation_tags.js` before starting. No additional KubeJS addon is required.

When upgrading, archive the old `data/curios/tags/item/constellation.json` and `assets/kubejs/sounds/attune_exit.ogg`. The slot tag now follows the sign list. The supplied `constellation_bgm.ogg` replaces the old `attune.ogg`.

## Adding a sign

In `startup_scripts/configure_here/altar_config.js`, add this entry immediately inside `global.constellations` and restart both sides.

```js
  owl: { name: 'Owl' },
```

This creates the sign, both altar sizes and their models. Try `/give @s kubejs:altar_owl` or `/give @s kubejs:altar_owl_tall`. Use a unique lowercase key. Keep saved keys stable when changing display names.

For a custom sign, copy a full entry instead. Change `name`, `lore`, `effects`, `icon` and `crystal`. An optional `title` changes just the sky title. Without custom art the sign uses a nether star, a diamond plaque and an amethyst crystal. For an icon named `kubejs:item/constellation_owl`, put the PNG at `assets/kubejs/textures/item/constellation_owl.png`.

### Optional altar artwork

Save a square PNG at `kubejs/assets/kubejs/textures/block/altar_owl.png` for the Owl example. Match the altar's registry name, even if you change its display name. Both heights use the same image on all four sides of the base. Transparency shows the black plaque underneath. Without a PNG the plaque displays the vanilla diamond item. Restart after changing art.

## Settings

Edit only `startup_scripts/configure_here/altar_config.js` for normal changes. Keep it on both sides and restart after editing. The file contains plain settings. Registration, rendering and interaction code live separately.

| Setting | Section |
| --- | --- |
| Names, icons, crystals, quotes, sky titles and attributes | `global.constellations` |
| Display name prefixes, fallback artwork, rarity and block properties | `global.altarConfig` |
| Shared textures | `palette` |
| Timing, colors, star count and music event | `sky` |
| Attribute wording | `labels` |

## Gameplay

Each sign is epic, fire resistant and limited to one per stack. The eight PNGs are the original 16×16 item icons. The default Curios slot icon is unchanged. The one functional `constellation` slot is locked against manual insertion and extraction. It retains the equipped sign through death. Operators can equip, replace and clear it. The slot tag includes all configured signs. Commands with elevated permissions can override slot restrictions.

### Loose signs

A sign belongs in the functional Curios slot. Dropped signs cannot be picked up and have a one-tick lifespan. The server removes loose signs from ordinary player inventory on login and inventory changes, including copies made with `/give`. Use the Curios commands below to equip a sign. Chests, hoppers and other storage are outside this cleanup. Altar blocks are unaffected.

The cleanup script reads the sign names from `startup_scripts/configure_here/altar_config.js`. Each sign it destroys produces a server console entry with the name, registry ID and cause. Every entry includes the dimension and block coordinates. Despawn entries use the dropped item's location. Inventory entries give the player's username and the block at their feet. Search the server log for `[Constellations]`.

## Altars

Give yourself a base using the commands below. Leave one block of air above a normal altar or two above a tall one. Breaking any section by hand removes the matching sections. No recipes or drops are added. Commands that place individual blocks bypass assembly.

Right-click any part of a complete altar with an empty hand or any item. Changing signs replaces the equipped Curio and leaves the held stack untouched. Clicking the current sign does nothing. Mortal restores baseline attributes.

The seven-second reveal and `assets/kubejs/sounds/attune.ogg` start together. The music continues after the sky fades away, with ordinary background music suppressed during playback. Changing signs starts the track again. Clearing the slot stops it. To change the music, replace the file with an Ogg Vorbis track and reload client resources.

## Tuning

Edit `kubejs/startup_scripts/configure_here/altar_config.js` on both sides and restart. Amounts add raw attribute units by default. With `scaled: true`, the amount is a fraction of the total. These are starting balance values. Extra maximum health creates capacity and does not instantly heal the player.

| Sign | Modifiers |
| --- | --- |
| Hare | +20% movement speed, +20% jump strength, +1 luck, +2 dodge rolls, -4 maximum health points, -25% knockback resistance |
| Wolf | +6 health restored on kill, +100% tamed ally damage, +100% tamed ally speed, +20% stealth, +20% negative effect duration, -5 dodge roll recharge rate |
| Bird | +120% ranged damage, +50% critical damage, +25% critical chance, +1 projectile piercing, -20% melee damage, -0.5 chance to deflect critical strike |
| Mortal | No attribute changes |
| Bear | +6 maximum health points, +25% damage reduction, +0.25 knockback resistance, +100% eating speed, +5 monster aggression priority, -20% movement speed |
| Stag | -50% negative effect duration, +0.25 chance to transfer negative effect, +20% experience bonus, +2 attack knockback, +1 monster aggression priority, -20% positive effect duration |
| Fish | +3 oxygen bonus, +1 water movement efficiency, +1 submerged mining speed, +0.5 magic damage reduction, -20% movement speed, -0.2 physical damage reduction |
| Corruption | +90% attack speed, +50% maximum health points, +80% movement speed, +80% block breaking speed |

## Commands

Run as an authorized player. Substitute a player name for `@s` from the server console. Each equip command replaces the current sign.

```mcfunction
/curios replace constellation 0 @s with kubejs:constellation_hare
/curios replace constellation 0 @s with kubejs:constellation_wolf
/curios replace constellation 0 @s with kubejs:constellation_bird
/curios replace constellation 0 @s with kubejs:constellation_mortal
/curios replace constellation 0 @s with kubejs:constellation_bear
/curios replace constellation 0 @s with kubejs:constellation_stag
/curios replace constellation 0 @s with kubejs:constellation_fish
/curios replace constellation 0 @s with kubejs:constellation_corruption
/curios replace constellation 0 @s with minecraft:air
```

Give the placeable altar items to yourself.

```mcfunction
/give @s kubejs:altar_hare
/give @s kubejs:altar_wolf
/give @s kubejs:altar_bird
/give @s kubejs:altar_mortal
/give @s kubejs:altar_bear
/give @s kubejs:altar_stag
/give @s kubejs:altar_fish
/give @s kubejs:altar_corruption
/give @s kubejs:altar_hare_tall
/give @s kubejs:altar_wolf_tall
/give @s kubejs:altar_bird_tall
/give @s kubejs:altar_mortal_tall
/give @s kubejs:altar_bear_tall
/give @s kubejs:altar_stag_tall
/give @s kubejs:altar_fish_tall
/give @s kubejs:altar_corruption_tall
```

## Models

KubeJS builds the altar models in memory from `startup_scripts/altar_models.js`. The short and tall altars share a base and crown. The tall variant adds a shaft. Edit the palette in `startup_scripts/configure_here/altar_config.js`, or change the shapes in `drawBase`, `drawShaft` and `drawCrown`.

Keep the collision boxes in `startup_scripts/constellations.js` in sync with any major shape changes. Restart after editing startup scripts.
