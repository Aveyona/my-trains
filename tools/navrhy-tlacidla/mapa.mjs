// Vytiahne skutočnú mapu okolo trate pri Liskovej (OpenFreeMap) a uloží ju do /tmp/tl/mapa.js v metroch od vlaku, smer jazdy hore.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
const Z = 14, n = 2 ** Z, st = [19.35379, 49.08779];
const tx = (lon) => (lon + 180) / 360 * n, ty = (lat) => (1 - Math.asinh(Math.tan(lat * Math.PI / 180)) / Math.PI) / 2 * n;
const M = 40075016.7 * Math.cos(st[1] * Math.PI / 180) / n, cx = Math.floor(tx(st[0])), cy = Math.floor(ty(st[1]));
const sx = tx(st[0]), sy = ty(st[1]);
const get = (u) => execFileSync('curl', ['-sf', '--compressed', u], { maxBuffer: 1e8 });
const url = JSON.parse(get('https://tiles.openfreemap.org/planet')).tiles[0], O = {}, ZASTAVKY = [];
for (let x = cx - 2; x <= cx + 2; x++) for (let y = cy - 2; y <= cy + 2; y++) {
  const t = new VectorTile(new Pbf(get(url.replace('{z}', Z).replace('{x}', x).replace('{y}', y))));
  for (const l of ['landcover', 'landuse', 'water', 'waterway', 'building', 'transportation', 'place', 'poi']) { const L = t.layers[l]; if (!L) continue;
    for (let i = 0; i < L.length; i++) { const f = L.feature(i), g = f.loadGeometry().map((r) => r.map((p) => [(x + p.x / L.extent - sx) * M, (y + p.y / L.extent - sy) * M])), c = f.properties.class;
      if (l === 'poi') { if (c === 'railway') ZASTAVKY.push([f.properties.name, g[0][0]]); continue; }
      (O[l] ||= []).push({ c, n: f.properties.name, g }); } } }
console.log(ZASTAVKY);
// trasa: koľaje rozdelené po 12 m, body bližšie než 14 m sú spojené, najkratšia cesta z východu na západ
const B = []; for (const f of O.transportation) if (f.c === 'rail') for (const r of f.g) for (let i = 1; i < r.length; i++) { const [a, b] = [r[i - 1], r[i]], k = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12)); for (let j = 0; j <= k; j++) B.push([a[0] + (b[0] - a[0]) * j / k, a[1] + (b[1] - a[1]) * j / k]); }
const G = new Map(), kl = (p) => Math.floor(p[0] / 14) + ',' + Math.floor(p[1] / 14); B.forEach((p, i) => { const k = kl(p); (G.get(k) || G.set(k, []).get(k)).push(i); });
const D = new Float64Array(B.length).fill(1e9), P = new Int32Array(B.length).fill(-1), bl = (q) => B.reduce((m, p, i) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); return d < m[0] ? [d, i] : m; }, [1e9, -1])[1];
const zast = (ZASTAVKY.find((q) => /Liskov/.test(q[0] || '')) || [0, [0, 0]])[1], S0 = bl(zast), Q = [[0, S0]]; D[S0] = 0;
while (Q.length) { Q.sort((a, b) => b[0] - a[0]); const [d, i] = Q.pop(); if (d > D[i]) continue; const p = B[i], X = Math.floor(p[0] / 14), Y = Math.floor(p[1] / 14); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const j of G.get((X + a) + ',' + (Y + b)) || []) { const e = Math.hypot(B[j][0] - p[0], B[j][1] - p[1]); if (e < 14 && d + e + 0.4 * (e > 0) < D[j]) { D[j] = d + e + 0.4; P[j] = i; Q.push([D[j], j]); } } }
let vl = -1; B.forEach((p, i) => { if (p[0] > zast[0] && D[i] < 1e8 && Math.abs(D[i] - 1560) < Math.abs((D[vl] ?? 1e9) - 1560)) vl = i; });
const T = []; for (let i = vl; i >= 0; i = P[i]) T.push(B[i]); // vlak → zastávka
let za = -1; B.forEach((p, i) => { if (p[0] < zast[0] && D[i] < 1e8 && Math.abs(D[i] - 1500) < Math.abs((D[za] ?? 1e9) - 1500)) za = i; }); const T2 = []; for (let i = za; i >= 0; i = P[i]) T2.push(B[i]); T.push(...T2.reverse());
const v = T[0], w = T[Math.min(10, T.length - 1)], u = -Math.PI / 2 - Math.atan2(w[1] - v[1], w[0] - v[0]), c = Math.cos(u), s = Math.sin(u), r1 = (x) => Math.round(x * 10) / 10, R = ([x, y]) => { x -= v[0]; y -= v[1]; return [r1(x * c - y * s), r1(x * s + y * c)]; };
for (const l in O) for (const f of O[l]) f.g = f.g.map((r) => r.map(R));
fs.writeFileSync('/tmp/tl/mapa.js', 'window.MAPA=' + JSON.stringify({ O, T: T.map(R), sever: u, st: R(zast) })); console.log('trasa', T.length, 'bodov, zastávka', R(zast), 'dĺžka', D[vl]);
