// Letiská a letové zóny pre Mapu v oboch hrách: z assets/letiska.json (tools/letiska.py) a data/letove-zony.json urobí malý súbor assets/letiska-mapa.json.
// node tools/letiska-mapa.mjs [letiska.json]   Po zmene údajov zvýšiť VERZIA v src/letecka.js.
// L = [{ id, n, i: ICAO, t: typ, p: [dĺžka, šírka], v: m n. m., st: najbližšia stanica, d: [[dĺžka, šírka stredu, dĺžka m, šírka m, uhol od severu °, povrch, označenie]] }]
// Z = [{ n, t: 'CTR' | 'ATZ' | 'LZP' | 'LZR' | 'LZD', od, do: ft nad morom (od 0 = zem), odT, doT: spresnenie výšky, c: kedy platí, pr: 1 = tvar približný, b: [dĺžka, šírka, …] }]; zóny z data/letove-zony.json (tools/letove-zony.mjs)
// Bez súboru letísk sa v doterajšom výsledku obnovia len zóny.
import fs from 'node:fs';
const vstup = process.argv[2] || 'assets/letiska.json'; const je = fs.existsSync(vstup); if (!je) console.log('letiska-mapa: ' + vstup + ' nie je, ostávajú doterajšie letiská'); const VYS = 'assets/letiska-mapa.json';
const D = je ? JSON.parse(fs.readFileSync(vstup, 'utf8')).L : [], Q = JSON.parse(fs.readFileSync('data/letove-zony.json', 'utf8')), r4 = (x) => Math.round(x * 1e4) / 1e4, r5 = (x) => Math.round(x * 1e5) / 1e5;
const L = !je ? JSON.parse(fs.readFileSync(VYS, 'utf8')).L : D.filter((a) => !a.zr).map((a) => ({ id: a.id, n: a.n, i: a.icao || '', t: a.typ, p: [r5(a.p[0] / 1e7), r5(a.p[1] / 1e7)], v: Math.round(a.vyska), st: a.st || '', d: (a.dr || a.prvky).filter((q) => q.q === 0).sort((q, w) => w.l - q.l).map((q) => [r5(q.p[0] / 1e7), r5(q.p[1] / 1e7), Math.round(q.l / 10), Math.round(q.w / 10), Math.round(q.a / 10), q.po, q.n || '']) }));
/** kruh s polomerom r km */
const kruh = ([x, y], r) => { const b = [], kx = 111.32 * Math.cos(y * Math.PI / 180); for (let i = 0; i < 48; i++) { const u = i / 24 * Math.PI; b.push(r4(x + Math.sin(u) * r / kx), r4(y + Math.cos(u) * r / 111.2)); } return b; };
const Z = []; for (const a of L) { const b = Q.ctr.b[a.id]; if (b) Z.push({ n: 'CTR ' + a.n.replace('-Tatry', ''), t: 'CTR', od: 0, do: Q.ctr.strop[a.id], b }); else if (a.t === 'sportove') Z.push({ n: 'ATZ ' + a.n, t: 'ATZ', od: 0, do: Q.atz.strop, b: kruh(a.p, Q.atz.polomer) }); }
if (Z.filter((z) => z.t === 'CTR').length !== 5) throw new Error('letiská s CTR nesedia'); Z.push(...Q.zony);
fs.writeFileSync(VYS, JSON.stringify({ src: '© prispievatelia OpenStreetMap', L, Z })); console.log('letiska-mapa:', L.length, 'letísk,', Z.length, 'zón,', Math.round(fs.statSync(VYS).size / 1024), 'kB');
