// Renders real screenshots of game/index.html's own canvas code headlessly
// (Skia via @napi-rs/canvas) for environments without a desktop browser.
// Usage: npm i @napi-rs/canvas && node tools/shot.mjs [1|2|3|4|title]
import {readFileSync, writeFileSync, mkdirSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
const require = createRequire(import.meta.url);
let napi;
try { napi = require('@napi-rs/canvas'); }
catch { napi = require('/tmp/shot-tools/node_modules/@napi-rs/canvas'); }
const {createCanvas, loadImage} = napi;
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(join(root, 'game/index.html'), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];
const which = process.argv[2] || '1';
mkdirSync(join(root, 'screenshots'), {recursive: true});

const main = createCanvas(1280, 800);
main.addEventListener = () => {};
const errStub = {style: {}, textContent: ''};
let rafCb = null;
globalThis.document = {
  getElementById: id => (id === 'game' ? main : errStub),
  createElement: () => { const c = createCanvas(300, 150); c.addEventListener = () => {}; return c; },
};
globalThis.Image = class { constructor() { this.complete = false; this.naturalWidth = 0; } set src(v) {} };
globalThis.localStorage = {getItem: () => null, setItem: () => {}};
globalThis.location = {search: which === 'title' ? '' : `?shot=${which}`};
globalThis.innerWidth = 1280; globalThis.innerHeight = 800;
globalThis.devicePixelRatio = 1;
globalThis.addEventListener = () => {};
globalThis.requestAnimationFrame = cb => { rafCb = cb; };
globalThis.window = globalThis;

globalThis.__textures = {};
for (const n of ['grass','water','forest','desert','snow','rock'])
  __textures[n] = await loadImage(join(root, `game/assets/${n}.webp`));
eval(script);
let t = 1000;
for (let i = 0; i < 110 && rafCb; i++) { const cb = rafCb; rafCb = null; t += 16.7; cb(t); }
if (errStub.textContent) { console.error(errStub.textContent); process.exit(1); }
const out = join(root, 'screenshots', which === 'title' ? 'title.jpg' : `shot${which}.jpg`);
writeFileSync(out, main.toBuffer('image/jpeg', 78));
console.log('wrote', out);
