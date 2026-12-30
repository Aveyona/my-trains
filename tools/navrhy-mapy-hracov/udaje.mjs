// Údaje pre návrhy mapy hráčov: skutočné polohy a časy vlakov z assets/grafikon.json, 30. 12. 2026 o 18:30.
import { Grafikon, TYP } from '../../src/grafikon.js';
import { cestaStanic } from '../../src/cestovny.js';
import fs from 'fs';
const A = process.env.REPO + '/assets/', J = (f) => JSON.parse(fs.readFileSync(A + f)), VON = process.argv[2];
const g = new Grafikon(J('grafikon.json')), m = J('mapa-sr.json'), idx = J('siet/index.json'), now = Date.parse('2026-12-30T18:30:00+01:00');
const st = idx.st.map((s) => [s[0], s[1] / 1e7, s[2] / 1e7, s[3] ? 1 : 0]), cum = (a, i0) => { const o = []; let x = 0, y = 0; for (let i = i0; i < a.length; i += 2) { x += a[i]; y += a[i + 1]; o.push([x / 1e4, y / 1e4]); } return o; };
const V = [], MES = [3, 5, 8, 4, 12, 6, 7, 15, 22]; let c = 0; // meškania sú ukážkové, dáva ich server
for (const T of g.dnes(now)) { const p = g.poloha(T, now); if (!p) continue; V.push({ id: T.id, c: T.cislo.trim(), n: T.nazov, t: T.typ, x: p.x, y: p.y, a: p.a, v: Math.round(p.v * 3.6), i: p.i, f: p.f || 0, s: p.stoji, z: T.z, k: T.ciel, m: (T.id * 7919) % 100 < 11 ? MES[c++ % 9] : 0, Z: T.Z.map((q) => [q.st, q.pr, q.od]) }); }
const den = g.dnes(now).map((T) => ({ c: T.cislo.trim(), t: T.typ, id: T.id, Z: T.Z.map((q) => [q.st, q.pr, q.od]) })).filter((T) => T.Z.at(-1)[1] > now - 36e5 && T.Z[0][2] < now + 5 * 36e5);
const id = (n) => st.findIndex((s) => s[0] === n), gl = ['Žilina osobná stanica', 'Vrútky', 'Kraľovany', 'Ružomberok', 'Liptovský Mikuláš', 'Štrba', 'Poprad-Tatry', 'Spišská Nová Ves', 'Margecany', 'Kysak', 'Košice'].map(id);
let km = 0; const G = []; for (let i = 1; i < gl.length; i++) { const P = [0, 1].map((s) => cestaStanic(m.g, gl[i - 1] * 2 + s, gl[i])).filter(Boolean).sort((a, b) => a.at(-1).d - b.at(-1).d)[0]; P.forEach((p, j) => { if (j || i === 1) G.push([p.k >> 1, km + p.d / 1000]); }); km += P.at(-1).d / 1000; }
const SEL = V.find((v) => v.c === (process.argv[3] || 'Ex 624')), T = g.vlak(SEL.id); SEL.m = 0;
const cesta = T.Z.slice(1).map((q, i) => g.trat(T.Z[i].st, q.st).P);
fs.writeFileSync(VON, 'window.D=' + JSON.stringify({ now, st, V, den, G, gl, cesta, sel: V.indexOf(SEL), hr: cum(m.h, 0), tr: m.t.map((t) => ({ m: t[0], p: cum(t, 1) })) }));
const hm = (t) => new Date(t).toLocaleTimeString('sk-SK', { timeZone: 'Europe/Bratislava', hour: '2-digit', minute: '2-digit' });
console.log(V.length, 'vlakov,', km.toFixed(0), 'km'); for (const v of V) if (/^(Ex|EC|IC|RJ|R)\b/.test(v.c)) console.log(v.c, v.n, v.z, '>', v.k, v.s ? 'stojí' : v.v, v.Z.map((q, i) => (i === v.i ? '*' : '') + st[q[0]][0] + ' ' + hm(q[1])).join(' | '));
