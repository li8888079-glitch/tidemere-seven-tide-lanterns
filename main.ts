// Tidemere — The Seven Tide Lanterns
// Entry program (Node 22): copies the playable game and its screenshots to
// out/ and writes out/dossier.json describing the entry for the judge.
import {cpSync, mkdirSync, writeFileSync, existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'out');
mkdirSync(out, {recursive: true});
cpSync(join(root, 'game'), join(out, 'game'), {recursive: true});
cpSync(join(root, 'screenshots'), join(out, 'screenshots'), {recursive: true});

const screenshots = ['shot1.jpg', 'shot2.jpg', 'shot3.jpg', 'shot4.jpg']
  .filter(f => existsSync(join(root, 'screenshots', f)))
  .map(f => `screenshots/${f}`);

const dossier = {
  title: 'Tidemere — The Seven Tide Lanterns',
  summary:
    'A complete original open-world game that plays offline in a desktop browser ' +
    'from static files. You are the lantern courier of Tidemere: cross a 4800x3200 ' +
    'world of harbor village, pine wilds, singing crystals, gilded dunes, a ' +
    'snow-crowned observatory and a shining mere — on foot, on horseback, or under ' +
    'sail — relight the seven Tide Lanterns, then ring the Tide Bell.',
  how_to_play: 'Open game/index.html in a desktop browser. No network, no build step.',
  controls: {
    move: 'WASD / arrow keys',
    sprint: 'Shift (stamina)',
    interact: 'E — talk, relight lanterns, mount horse, board / leave the skiff',
    sword: 'Space or mouse click',
    map_and_route: 'M — full map, click to plot your route (gold dashes)',
    route_toggle: 'R',
    sound: 'N',
  },
  world: {
    size: '4800x3200, one seamless map',
    biomes: ['harbor village', 'pine forest', 'meadows and fields', 'crystal hollow',
             'gilded desert dunes', 'snow peak', 'lake with island', 'river', 'sea coast'],
    landmarks: ['Port Saffron', 'Lantern Lighthouse', 'Frostbell Peak', 'Pinewatch Camp',
                'Crystal Hollow', 'Dune Shrine', 'Old Windmill', 'Tidebell Dock'],
    travel: ['on foot', 'horse (mount anywhere, gallop with Shift)',
             'sail skiff (board at Tidebell Dock, sail the mere and coast)'],
    quest: 'Relight 7 Tide Lanterns at the landmarks; beams converge on the ' +
           'lighthouse; ring the Tide Bell to win. Free-roam continues after.',
    systems: ['day/night cycle with stars, moon and lantern glow', 'NPC villagers with dialogue',
              'gloom wisp enemies and sword combat', '36 glow shards to collect',
              'minimap + compass + plotted route', 'region banners',
              'rich scenery: festival bunting, cherry/bamboo groves, sunflower and lavender fields, mushroom ring, stone circle, tide ruins, waterfall with rainbow, desert oasis and camel caravan, igloo and snowman, sea stacks, rock arch, tide pools, coral, lily pads, island treasure chest, tall ship, giant pearl shell',
              'animals: deer, fox, rabbits, sheep, camels, ducks, goat, village cat',
              'hot-air balloon, butterflies, aurora at night',
              'western-fantasy realms: Orc War Camp, Sylvan Elf Enclave, Dwarf Deep Mine, Wizard Tower, Castle Tidewatch, Dragon Roost, Goblin Market, Haunted Graveyard, Unicorn Glade, Griffin Eyrie, Fairy Ring, Troll Bridge, with orc/elf/dwarf/wizard/knight/goblin NPCs',
              'mountain ridges, tributary rivers, carved gorges with bridges, hillshade relief and contour lines',
              'every NPC carries their profession tool: blacksmith hammer, ranger bow, wizard staff, knight sword and shield, bard lute, and more',
              'eight danger zones with skull warning signs, pulsing borders, map overlays and elite horned wisps',
              'western-fantasy novel landmarks: Sword in the Stone (interactive), fire-breathing dragon, dwarf tribe, World Tree, Adventurers Guild, tavern, dungeon, lich crypt, ent, centaurs, mermaid, kraken, phoenix, moonwell, summoning circle, giant statues, troll bridge toll',
              'photorealistic aerial textures per biome: grassland, pine canopy, desert dunes, snow-rock, cliff rock, water', 'synthesized ambient audio (WebAudio, offline)',
              'localStorage save', 'deterministic seeded world'],
  },
  screenshots,
  entry_point: 'game/index.html',
  offline: true,
  network_requests: 0,
};
writeFileSync(join(out, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log(`Tidemere dossier written: ${screenshots.length} screenshots, game copied to out/game`);
