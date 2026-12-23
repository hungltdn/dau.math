// Travel world: takes in cities and stamps versions. Run it after every change under public/du-lich/.
//   node tools/du-lich/dong-goi.mjs                          stamp what is there
//   node tools/du-lich/dong-goi.mjs path/to/c/tokyo [...]    copy these city folders in first (city.js + pictures, sounds, models), then stamp
// A city is open when its folder is in public/du-lich/c/. The list and the versions in cities.js are written here, never by hand.
// Then give public/sw.js a new V and set __ver in public/index.html, as for any change (see CLAUDE.md).
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../public/du-lich');
// every stop of the four grades in school-year order (journey.js): a new student starts at the first one that is open
const J = {}; new Function('window', fs.readFileSync(path.join(ROOT, 'journey.js'), 'utf8'))(J);
const ORDER = [8, 6, 7, 9].flatMap(g => J.JOURNEY[g].map(j => j[1]));
const LIMIT = 4.5 * 1024 * 1024;
const hash = b => createHash('sha256').update(b).digest('hex').slice(0, 10);
const die = m => { console.error(m); process.exit(1); };

for (const from of process.argv.slice(2)) {
  const id = path.basename(path.resolve(from));
  if (!ORDER.includes(id)) die(`"${id}" is not a stop in journey.js`);
  const files = fs.readdirSync(from).filter(f => f === 'city.js' || /^[\w-]+\.(webp|mp3|glb|json|svg)$/.test(f));
  if (!files.includes('city.js')) die(`${from}: no city.js`);
  const to = path.join(ROOT, 'c', id); fs.mkdirSync(to, { recursive: true });
  for (const f of fs.readdirSync(to)) if (!files.includes(f)) fs.unlinkSync(path.join(to, f));
  for (const f of files) fs.copyFileSync(path.join(from, f), path.join(to, f));
  console.log('took in', id, files.length, 'files');
}

const ids = fs.readdirSync(path.join(ROOT, 'c')).filter(d => fs.existsSync(path.join(ROOT, 'c', d, 'city.js')));
ids.forEach(d => { if (!ORDER.includes(d)) die(`"${d}" is not a stop in journey.js`); });
ids.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
/* the notch and the home bar reach a frame as --sa* from travel.js; env() is what is left when the page stands alone */
for (const f of ['style.css', 'app.css', ...ids.map(i => `c/${i}/city.js`)]) {
  const p = path.join(ROOT, f), s = fs.readFileSync(p, 'utf8');
  const n = s.replace(/(?<!var\(--sa\w+,\s*)env\(safe-area-inset-(top|right|bottom|left)(?:,\s*0px)?\)/g, 'var(--sa$1,env(safe-area-inset-$1,0px))');
  if (n !== s) fs.writeFileSync(p, n);
}
const F = {};
for (const id of ids) {
  const dir = path.join(ROOT, 'c', id), f = fs.readdirSync(dir).sort(), h = createHash('sha256'); let size = 0;
  for (const x of f) { const b = fs.readFileSync(path.join(dir, x)); size += b.length; h.update(x).update(b); }
  if (size > LIMIT) die(`${id} weighs ${(size / 1048576).toFixed(1)} MB, more than ${LIMIT / 1048576}`);
  /* a picture the city names but does not bring would be an empty hole on screen */
  const js = fs.readFileSync(path.join(dir, 'city.js'), 'utf8');
  for (const m of js.matchAll(/['"`](?:([\w-]+):)?([\w-]+\.webp)['"`]/g)) if (!fs.existsSync(path.join(ROOT, 'c', m[1] || id, m[2]))) die(`${id}: city.js names ${m[0]}, which is not there`);
  F[id] = { v: h.digest('hex').slice(0, 10), f };
  console.log(id.padEnd(12), (size / 1048576).toFixed(1) + ' MB', F[id].v);
}
/* pictures, sounds and models of the page itself, not of a city: du-lich/a/ */
const A = path.join(ROOT, 'a'), S = Object.fromEntries(fs.existsSync(A) ? fs.readdirSync(A).sort().map(f => [f, hash(fs.readFileSync(path.join(A, f)))]) : []);
fs.writeFileSync(path.join(ROOT, 'cities.js'), `// written by tools/du-lich/dong-goi.mjs: the open cities in school-year order, their version and files\nwindow.CITIES = ${JSON.stringify(ids)};\nwindow.CITY_FILES = {\n${ids.map(i => `  ${JSON.stringify(i)}: ${JSON.stringify(F[i])}`).join(',\n')}\n};\nwindow.SHELL_FILES = ${JSON.stringify(S)};\n`);

/* every script and style is asked for by version, so a phone never mixes two of them */
const page = path.join(ROOT, 'index.html');
fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace(/(src|href)="([\w-]+\.(?:js|css))(?:\?v=\w+)?"/g, (_, a, f) => `${a}="${f}?v=${hash(fs.readFileSync(path.join(ROOT, f)))}"`));
