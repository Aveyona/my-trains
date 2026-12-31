// Rýchlosti na Korytničke (kor_*) a Čiernohronskej železnici (chz_*) podľa oblúkov, ako ich počíta hra: node tools/uzke-rychlosti.mjs [assets/siet] [--zapis]
// Majiteľ 31. 12. 2026: misie na úzkych koľajach sú zbytočne pomalé. Najviac 60 a 40 km/h je herná úprava, v skutočnosti sa jazdilo najviac 30 a 15 km/h.
// Púšťať po tools/uzkorozchodne.py --kor a --chz, ten zapíše staré rýchlosti. Bočné zrýchlenie A je na Čiernohronskej menšie, než pri akom hra hlási nakláňanie elektrárne (bezpecne() v src/vykolajenie.js). Vedľajšie koľaje sa nemenia.
import fs from 'node:fs'; import { buildSync } from 'esbuild';
const zdroj = (f) => import('data:text/javascript;base64,' + Buffer.from(buildSync({ entryPoints: [new URL('../src/' + f, import.meta.url).pathname], bundle: true, format: 'esm', write: false, logLevel: 'error' }).outputFiles[0].contents).toString('base64'));
globalThis.MYTN_CONFIG = { korytnica: { zap: 1, ma: 1 } };
const { Net } = await zdroj('net.js'), { krivost } = await zdroj('vykolajenie.js'), D = process.argv.slice(2).find((q) => !q.startsWith('--')) || new URL('../assets/siet', import.meta.url).pathname, ZAPIS = process.argv.includes('--zapis');
const TRAT = { kor_: { max: 60, min: 20, A: 0.8, kraj: 20 }, chz_: { max: 40, min: 15, A: 0.55 } }, OKO = 40 /* m pred oblúkom aj za ním, aby ním prešiel celý vlak */, KRATKE = 160 /* m, na kratšom kuse sa nezrýchľuje */;
const ix = JSON.parse(fs.readFileSync(D + '/index.json')), F = ix.c.map((c) => c[0]).filter((n) => /^(kor|chz)_/.test(n)), T = new Map(F.map((n) => [n, JSON.parse(fs.readFileSync(D + '/' + n + '.json'))])), net = new Net(ix, '', '');
net.setOrigin(net.stations.find((s) => s.name === 'Podbrezová') || net.stations.find((s) => s.name === 'Hronec')); for (const d of T.values()) net.add(structuredClone(d));
const konce = net.stations.filter((q) => /^(Ružomberok, Korytnička|Korytnica kúpele)$/.test(q.name)); // koncové stanice Korytničky
for (const [nm, d] of T) {
  const P = TRAT[nm.slice(0, 4)]; let zm = 0;
  d.e.forEach((e, j) => {
    if (!e.m) return; const id = d.g + j, E = net.edges[id], K = [...krivost(net, { e: id, s: 0.1, d: -1 }, 1, OKO).map(([s, k]) => [-s, k]), ...krivost(net, { e: id, s: 0.1, d: 1 }, 1, E.len + OKO)]; let O = [];
    for (let s = 0; s < E.len; s += 10) { let k = 0; for (const [q, c] of K) if (Math.abs(q - s) <= OKO) k = Math.max(k, Math.abs(c)); let v = Math.max(P.min, Math.min(P.max, Math.floor(Math.sqrt(P.A / Math.max(1e-6, k)) * 3.6 / 5) * 5)); { const p = net.at(id, s); if (konce.some((q) => Math.hypot(q.x - p.x, q.z - p.z) < 220)) v = Math.min(v, P.kraj); } if (!O.length || O[O.length - 1][1] !== v) O.push([s, v]); }
    for (let zn = 1; zn;) { zn = 0; for (let i = 1; i < O.length - 1; i++) if (O[i][1] > O[i - 1][1] && O[i][1] > O[i + 1][1] && O[i + 1][0] - O[i][0] < KRATKE) { O[i][1] = Math.max(O[i - 1][1], O[i + 1][1]); zn = 1; } O = O.filter((o, i) => !i || o[1] !== O[i - 1][1]); }
    e.v = O.map(([s, v]) => [Math.round(s / E.len * 1e5), v]); zm++;
  });
  if (ZAPIS) fs.writeFileSync(D + '/' + nm + '.json', JSON.stringify(d)); console.log(nm, 'hlavných koľají', zm);
}
