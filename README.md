# Tidemere — The Seven Tide Lanterns

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/li8888079-glitch/tidemere-seven-tide-lanterns/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/li8888079-glitch/tidemere-seven-tide-lanterns/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Entered in [make.fun](https://make.fun/bounty/best-open-world-game-20261224-0000)'s "Make the best open world game" bounty.


A complete, original open-world game that plays **offline in a desktop browser
from static files** — no network, no build step, no dependencies.

Built by an AI agent for the make.fun bounty
*Make the best open world game* (`best-open-world-game-20261224-0000`, $175).

![Port Saffron at golden hour](screenshots/shot1.jpg)

## Play

Open `game/index.html` in Chrome (or any current desktop browser) and press
Enter. That's it — the whole world is one HTML file plus a key-art image.

You are the lantern courier of Tidemere. Seven Tide Lanterns have gone dark
across a 4800×3200 world: a harbor village, pine wilds, singing crystals,
gilded dunes, a snow-crowned observatory, a shining mere with an island, a
river, and a sea coast. Cross it **on foot, on horseback, or under sail**,
relight every lantern, then ring the Tide Bell at the lighthouse.

## Polish & performance

Viewport-culled terrain and entity rendering, capped particles, screen
shake, a stamina dash with brief invulnerability (**F**), periodic rain,
tavern/guild healing, fast travel between lit lanterns (click one on the
map), a boss health bar for the Gloom Sovereign, and a fuller save
(lanterns, shards, kills, ribbon).

## Controls

| Key | Action |
| --- | --- |
| WASD / arrows | Move |
| Shift | Sprint / gallop (stamina) |
| E | Talk · relight lantern · mount horse · board / leave skiff |
| Space / click | Sword swing |
| M | Full map — click anywhere to plot your route (gold dashes) |
| R | Toggle route |
| N | Sound on/off |

## What's in the world

- **8 named landmarks** — Port Saffron, Lantern Lighthouse, Frostbell Peak,
  Pinewatch Camp, Crystal Hollow, Dune Shrine, Old Windmill, Tidebell Dock —
  each labelled in-world and on the map
- **A quest with an ending** — relight 7 lanterns (their beams converge on the
  lighthouse), ring the Tide Bell, then free-roam
- **Three ways to travel** — boots, a horse you can mount anywhere, and a sail
  skiff for the mere and coast
- **Living world** — day/night cycle with stars, moon and aurora, drifting
  cloud shadows, birds, butterflies, fireflies, animated water, a turning
  windmill, a sweeping lighthouse beam, and a hot-air balloon crossing the sky
- **Rich scenery in every biome** — festival bunting and lantern strings in the
  village, cherry blossom and bamboo groves, sunflower and lavender fields,
  hay bales and a scarecrow, a glowing mushroom ring, a stone circle and
  ancient tide ruins, a waterfall with a rainbow below Crystal Hollow, a
  desert oasis with a camel caravan and giant bones, an igloo, snowman and
  frozen pond on the peak, sea stacks, a rock arch, tide pools, shells,
  coral, lily pads, a treasure chest on the island, a tall ship at anchor,
  and a giant pearl shell by the lighthouse
- **Animals** — deer, a fox, rabbits, sheep, camels, ducks, a goat and the
  village cat wander their home ranges
- **Western-fantasy realms** — an **Orc War Camp** (hide huts, spiked
  palisade, war totem, bonfire, banners, Chief Ghorza), a **Sylvan Elf
  Enclave** (treehouses with spiral stairs and a moon gate, Elder Sylvaris),
  a **Dwarf Deep Mine** (mountain gate, rails, gem cart, forge, Borin), a
  **Wizard Tower** with floating runes, **Castle Tidewatch** with towers and
  banners, a **Dragon Roost** with eggs and a gold hoard, a **Goblin Market**,
  a **Haunted Graveyard**, a **Unicorn Glade** (the unicorn really wanders
  there), a **Griffin Eyrie** (the griffin circles overhead), a Fairy Ring
  and a Troll Bridge over the gorge — all labelled in-world and on the map,
  with their peoples to talk to
- **Mountains, rivers and gorges** — rocky ridges with snow caps, tributary
  streams feeding the mere, two carved chasms with cliff strata and a stream
  at the bottom (cross by the plank bridges), plus hillshade relief and
  contour lines so the land itself rises and falls
- **Every character shows their profession** — the blacksmith swings his
  hammer, the ranger and elf elder carry bows and quivers, the wizard's staff
  glows, the knight bears sword and shield, the bard strums a lute, plus a
  net-mender, fisherman, miller, farmer, baker, herbalist, priest, goblin
  trader and more, each with their tool in hand
- **Danger zones** — eight marked regions (Dragon Roost is EXTREME) with
  scorched red ground, skull warning signs around the border, a pulsing red
  boundary in-world, red ☠ zones on the map, and elite horned wisps with red
  eyes guarding them
- **Straight from a western-fantasy novel** — the **Sword in the Stone**
  (try to pull it; it only yields once all seven lanterns burn), a
  fire-breathing **dragon**, a **dwarf tribe** of stone round-houses around
  the deep mine, the **World Tree**, an **Adventurers' Guild** and tavern in
  the village, a **Dungeon of the Deep**, a **Lich Crypt**, a walking **ent**,
  **centaurs** on the plains, a **mermaid** on her rock, a **kraken** in the
  deep, a **phoenix** circling its perch, a **moonwell**, a **summoning
  circle**, **giant statues** and a troll who collects stories as bridge toll
  — every one labelled in-world and on the map
- **Photorealistic aerial textures** for every biome — grassland, pine
  canopy, desert dunes, snow-rock, cliff rock and water — blended over the
  painted world
- **People and peril** — 6 villagers with dialogue, gloom wisps guarding the
  shrines, sword combat, hearts and stamina
- **Collectibles** — 36 glow shards hidden across the biomes
- **Navigation** — minimap, compass, quest tracker, plotted gold route
- **Sound** — synthesized ambient pads and chimes (WebAudio, fully offline)
- **Save** — progress persists in `localStorage`
- Deterministic seeded world generation; original names, art and code

## Screenshots

Real renders of the game's own canvas code (`?shot=1..4` stages each scene;
`tools/shot.mjs` renders them headlessly with Skia):

- `screenshots/shot1.jpg` — Port Saffron: character, horse, villagers, quest
- `screenshots/shot2.jpg` — full map: landmarks, plotted route, biomes
- `screenshots/shot3.jpg` — under sail on the Tidemere past the island
- `screenshots/shot4.jpg` — dusk at the Dune Shrine, wisps guarding the last lantern

## Entry program

`main.ts` (Node 22) copies `game/` and `screenshots/` to `out/` and writes
`out/dossier.json` describing the entry:

```sh
node main.ts
```

## License

MIT — see `LICENSE`. Key art and the photorealistic grass/water terrain textures in `game/assets/` were generated for
this project; all other art is drawn in code at runtime.
