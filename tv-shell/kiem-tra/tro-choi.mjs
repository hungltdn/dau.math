/* Plays the packed game on a TV emulator with the remote's keys only (arrows, OK, Back), sent by adb.
   Reads what is on screen through the test build's debug door; it never clicks or changes anything through it.
   node kiem-tra/tro-choi.mjs            needs Node 22 and the debug build made with -PwebDir installed
   MODE=file   the TV has no internet: the copy in the file must be played
   MODE=site   the TV has internet: says which copy is played, then waits for the offline copy
   MODE=again  the TV was restarted with no internet after MODE=site */
import { execFileSync as run } from 'node:child_process';
const APP = 'com.bunchuyenthanhly.dautv.thu', wait = ms => new Promise(r => setTimeout(r, ms));
const adb = (...a) => { try { return run('adb', a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() } catch (e) { return String(e.stdout || '') } };
const CODE = { L: 'DPAD_LEFT', R: 'DPAD_RIGHT', U: 'DPAD_UP', D: 'DPAD_DOWN', O: 'DPAD_CENTER', B: 'BACK' };
const real = {
  key: async (k, ms = 1500) => { adb('shell', 'input', 'keyevent', 'KEYCODE_' + CODE[k]); await wait(ms) },
  hold: async (k, ms = 1500) => { adb('shell', 'input', 'keyevent', '--longpress', 'KEYCODE_' + CODE[k]); await wait(ms) },
  start: async () => {
    /* A TV that has just gone online updates its web engine by itself, and Android then closes every app that uses it.
       So one more try is allowed, and why the app was gone is always printed. */
    for (let go = 1; go <= 3; go++) {
      const m = adb('shell', 'monkey', '-p', APP, '-c', 'android.intent.category.LEANBACK_LAUNCHER', '1'); await wait(9000);
      const pid = adb('shell', 'pidof', APP);
      if (pid) {
        adb('forward', 'tcp:9333', 'localabstract:webview_devtools_remote_' + pid);
        for (let i = 0; i < 20; i++) try { const l = await (await fetch('http://127.0.0.1:9333/json')).json(), t = l.find(x => x.type === 'page'); if (t) return await door(t.webSocketDebuggerUrl); await wait(1500) } catch (e) { if (!adb('shell', 'pidof', APP)) break; await wait(1500) }
      }
      console.log('NOTE  start ' + go + ' found no page. pid before "' + pid + '", now "' + adb('shell', 'pidof', APP) + '" ' + m.split('\n').slice(-2).join(' '));
      console.log(adb('shell', 'dumpsys', 'activity', 'exit-info', APP).split('\n').filter(l => /timestamp|reason|description|importance/.test(l)).slice(0, 8).join('\n'));
      console.log(adb('shell', 'dumpsys', 'webviewupdate').split('\n').filter(l => /Current WebView package/.test(l)).join(''));
      console.log(adb('logcat', '-b', 'crash', '-d').split('\n').slice(-12).join('\n'));
    }
    throw Error('no page to read');
  },
  stop: async () => { adb('shell', 'am', 'force-stop', APP); await wait(1000) },
  front: () => /mCurrentFocus=.*dautv/.test(adb('shell', 'dumpsys', 'window')),
  /* the shell's own panel; an animated page can keep the reader from finishing, and then there is no panel to read */
  says: t => { for (let i = 0; i < 2; i++) { adb('shell', 'rm', '-f', '/sdcard/u.xml'); adb('shell', 'uiautomator', 'dump', '/sdcard/u.xml'); const x = adb('shell', 'cat', '/sdcard/u.xml'); if (x.includes('<node')) return x.includes(t) } return false },
};
let ev;
async function door(url) {
  const ws = new WebSocket(url), wants = new Map(); let n = 0;
  await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = e => no(Error('door: ' + (e.message || 'closed'))) });
  ws.onmessage = m => { const d = JSON.parse(m.data); if (wants.has(d.id)) { wants.get(d.id)(d); wants.delete(d.id) } };
  ev = async s => { const id = ++n, d = await new Promise(ok => { wants.set(id, ok); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression: s, returnByValue: true, awaitPromise: true } })); setTimeout(() => ok({}), 15000) }); return d.result?.result?.value };
}
const T = globalThis.TV || real; if (T.ev) ev = T.ev;
let bad = 0; const ok = (name, yes, more = '') => { console.log((yes ? 'ok    ' : 'FAIL  ') + name + (yes ? '' : '   ' + more)); if (!yes) bad = 1 };
const at = async () => JSON.parse(await ev('JSON.stringify(window.ddTV?ddTV.state():{top:"no ddTV"})') || '{}');
const until = async (f, ms = 15000) => { for (let t = 0; t < ms; t += 700) { if (await f()) return true; await wait(700) } return false };
const is = n => until(async () => (await at()).top === n);
const saved = () => ev('JSON.stringify(Object.keys(localStorage).sort())');
const label = async () => JSON.stringify(await at());

const MODE = process.env.MODE || 'file';
const source = () => ev('fetch("tv.js").then(r=>r.headers.get("x-dau-den")==="file"?"file":"site").catch(()=>"none")');
await T.start();
if (MODE === 'again') {
  for (let i = 0; i < 14; i++) {      // what the TV goes through, second by second
    const x = await ev('location.href.slice(0,60)+" ready:"+document.readyState+" worker:"+!!(navigator.serviceWorker&&navigator.serviceWorker.controller)+" tv:"+!!window.ddTV');
    console.log('      +' + (9 + i * 3) + ' s  ' + x + '  ' + adb('logcat', '-d', '-s', 'DauTV:I').split('\n').filter(l => /DauTV/.test(l)).slice(-1)); if (/tv:true/.test(x)) break; await wait(3000);
  }
  ok('opens after a restart with no internet, no age question', await until(async () => ['intro', 'page'].includes((await at()).top)), await label());
  const from = await source(); console.log('      played from the ' + from);
  if (process.env.WANT) ok('played from the ' + process.env.WANT, from === process.env.WANT);
  if ((await at()).top === 'intro') await T.key('O', 2500);
  ok('the map is there', await is('page'), await label());
  ok('the child\'s progress is still there', JSON.parse(await saved() || '[]').length > 2, await saved());
  if (bad) console.log(adb('logcat', '-d').split('\n').filter(l => /chromium|cr_|dautv/.test(l)).slice(-40).map(l => l.slice(0, 200)).join('\n'), adb('shell', 'dumpsys', 'activity', 'exit-info', APP).split('\n').filter(l => /timestamp|reason|description/.test(l)).slice(0, 6).join('\n'));
  process.exit(bad);
}
ok('opens on the age question', await is('age'), await label());
console.log('      screen', await ev('innerWidth+"x"+innerHeight+" "+(navigator.userAgent.match(/Chrome\\S+/)||[])[0]+" gl:"+!!document.createElement("canvas").getContext("webgl")'));
const from = await source(); console.log('      played from the ' + from + ', version ' + await ev('window.__ver||""'));
if (MODE === 'file') ok('played from the file', from === 'file');
if (process.env.WANT) ok('played from the ' + process.env.WANT, from === process.env.WANT);
ok('no file is missing', !(await ev('performance.getEntriesByType("resource").filter(r=>r.responseStatus>=400&&!/sw\\.js/.test(r.name)).map(r=>r.name).join()')));
if (from === 'file') ok('no offline worker beside the file', await ev('navigator.serviceWorker.getRegistrations().then(r=>r.length===0)'));
await T.key('O'); ok('OK chooses the age', await is('intro'), await label());
await T.key('O', 2500); ok('OK enters the map', await is('page'), await label());
const a = JSON.stringify((await at()).f); await T.key('R'); const b = JSON.stringify((await at()).f); await T.key('L');
ok('arrows move the ring', a !== b, a + ' ' + b);
for (let i = 0; i < 6 && !/node/.test(JSON.stringify((await at()).f)); i++) await T.key('D', 900);
await T.key('O'); ok('OK opens a station', await is('modal'), await label());
await T.key('O', 2500); ok('OK starts the lesson', await is('play'), await label());
ok('the recorded voice was read', await until(() => ev('performance.getEntriesByType("resource").some(r=>/vo-\\w+\\.mp3/.test(r.name))')));
const q = () => ev('(document.querySelector("#ov")||{}).innerText||""'), q0 = await q();
await T.key('O'); ok('OK writes a digit', (await q()) !== q0);
await T.key('B'); ok('Back asks before leaving the lesson', await is('quit'), await label());
for (const k of ['L', 'R', 'R', 'U', 'D']) { if (!/quitNo/.test(await label())) break; await T.key(k, 900) }
await T.key('O');
ok('Back leaves the lesson for the map', await is('page'), await label());
const keys = await saved();
await T.key('B', 2500); ok('Back on the map: the shell asks', T.front() && T.says('Con muốn nghỉ chơi'));
await T.key('O'); ok('OK plays on', T.front() && !T.says('Con muốn nghỉ chơi') && (await at()).top === 'page', await label());
await T.key('R'); await T.key('B', 2500); await T.key('R'); await T.key('O', 2500); ok('"Nghỉ thôi" closes the app', !T.front());
await T.stop(); await T.start();
ok('opened again: no age question', await until(async () => ['intro', 'page'].includes((await at()).top)), await label());
ok('the child\'s progress is still there', await (async () => { const was = JSON.parse(keys), has = JSON.parse(await saved()); return was.length > 2 && was.every(k => has.includes(k)) })(), keys);
if ((await at()).top === 'intro') await T.key('O', 2500);
ok('back on the map', await is('page'), await label());
if (MODE === 'site' && from === 'site') ok('the offline copy is ready', await until(() => ev('navigator.serviceWorker.getRegistrations().then(async r=>!!(r[0]&&r[0].active)&&(await caches.keys()).some(k=>k.startsWith("hatdau-")))'), 90000));
process.exit(bad);
