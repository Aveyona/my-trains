// Ukážky staničných hlásení na vypočutie: tie isté nahrávky, znelka a ozvena ako v hre, bez spustenia hry.
// node tools/hlasenia/ukazky.mjs priečinok_na_wav [priečinok s hlasmi, inak assets/hlasy]   (balíky esbuild a playwright); wav na mp3: ffmpeg -i a.wav -b:a 128k a.mp3
import http from 'node:http'; import { readFile, writeFile, mkdir } from 'node:fs/promises'; import { createRequire } from 'node:module'; import path from 'node:path';
const rq = createRequire(import.meta.url), { chromium } = rq('playwright'), { build } = rq('esbuild'), R = path.resolve(import.meta.dirname, '../..'), [kam = '/tmp/hlasenia', H = path.join(R, 'assets/hlasy')] = process.argv.slice(2); await mkdir(kam, { recursive: true });
const U = [ // [súbor, stanica so znelkou, veľkosť stanice, druh, údaje, nové vety?]
  ['0-ako-je-teraz', 'Ružomberok', 1, 'prichod', { cislo: 'Ex 616', do: '@Bratislava hlavná stanica' }, false],
  ['1-prichod', 'Ružomberok', 1, 'prichod', { cislo: 'Ex 616', zo: '@Košice', do: '@Bratislava hlavná stanica', kol: '2' }, true],
  ['2-odchod-o-chvilu', 'Žilina osobná stanica', 2, 'caka', { cislo: 'Ex 614', do: '@Bratislava hlavná stanica', kol: '3', cas: '14:28' }, true],
  ['3-meskanie', 'Liptovský Mikuláš', 1, 'meska', { cislo: 'Os 3924', do: '@Skalité', cas: '14:49', m: 15 }, true],
  ['4-zmena-kolaje', 'Zvolen osobná stanica', 2, 'zmena', { cislo: 'Os 7320', do: '@Banská Bystrica', kol: '1' }, true],
];
const js = (await build({ stdin: { contents: "export { Rozhlas } from './rozhlas.js'; export { znelka } from './znelky.js'; export { veta } from './hlasenia.js';", resolveDir: path.join(R, 'src') }, bundle: true, write: false, format: 'iife', globalName: 'X' })).outputFiles[0].text;
const srv = http.createServer(async (q, o) => { const u = q.url.split('?')[0]; if (u === '/') { o.setHeader('Content-Type', 'text/html'); return o.end('<!doctype html><meta charset=utf-8>'); } try { o.end(await readFile(path.join(H, path.basename(u)))); } catch { o.statusCode = 404; o.end(); } }).listen(0, '127.0.0.1'); await new Promise((r) => srv.once('listening', r));
const b = await chromium.launch({ args: ['--no-sandbox'] }), g = await b.newPage(); await g.goto(`http://127.0.0.1:${srv.address().port}/`); await g.addScriptTag({ content: js });
for (const u of U) {
  const v = await g.evaluate(async ([, st, vel, druh, q, nove]) => { const c = new OfflineAudioContext(1, 48000 * 40, 48000), Z = new X.Rozhlas({ snd: { c, g: { stan: c.destination }, stVel: vel }, url: '/hlasy/index.json' }), I = await Z.index(), K = X.veta(druh, q, nove), chyba = K.filter((k) => k !== ',' && !(k[0] === '@' ? I.s[k.slice(1)] : I.f[k])); Z.prehraj(K, 'stan', 0.9, X.znelka(st)); await new Promise((r) => setTimeout(r, 1500)); const B = (await c.startRendering()).getChannelData(0); let n = B.length; while (n && Math.abs(B[n - 1]) < 3e-4) n--; let m = 0; const o = new Int16Array(n); for (let i = 0; i < n; i++) m = Math.max(m, Math.abs(B[i])); for (let i = 0; i < n; i++) o[i] = B[i] / m * 26000; let s = ''; const y = new Uint8Array(o.buffer); for (let i = 0; i < y.length; i += 32768) s += String.fromCharCode(...y.subarray(i, i + 32768)); return { d: btoa(s), s: n / 48000, chyba }; }, u);
  const d = Buffer.from(v.d, 'base64'), h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + d.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(48000, 24); h.writeUInt32LE(96000, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(d.length, 40); await writeFile(`${kam}/${u[0]}.wav`, Buffer.concat([h, d])); console.log(u[0], v.s.toFixed(1) + ' s', v.chyba.length ? 'CHÝBA ' + v.chyba : 'ok');
}
await b.close(); srv.close();
