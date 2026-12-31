// Rozdelí sieť hlavných ciest (assets/cesty-sr.json z tools/cesty-sr.mjs) na kostru a kúsky podľa miesta, aby hra sťahovala len to, čo treba. Údaje © OpenStreetMap contributors, ODbL.
//   node tools/cesty-kusky.mjs
//   assets/cesty/kostra.json   uzly a úseky s dĺžkou (hľadanie trasy po celom Slovensku), tvar majú len tunely
//   assets/cesty/<x>_<y>.json  tvary úsekov v štvorci asi 36 km: { číslo úseku: [rozdiely súradníc v 1e-5 stupňa] }; úsek je v každom štvorci, ktorého sa dotýka
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
const A = path.resolve(import.meta.dirname, '../assets'), D = A + '/cesty', j = JSON.parse(fs.readFileSync(A + '/cesty-sr.json')), DX = 50000, DY = 32000, N = []; let a = 0, b = 0;
for (let i = 0; i < j.N.length; i += 2) N.push([(a += j.N[i]), (b += j.N[i + 1])]);
const K = new Map(), E = j.E.map(([p, q, t, o, tu, r, g], i) => {
  let [x, y] = N[p], l = 0; const Z = new Set(), bod = (u, v) => { l += Math.hypot((u - x) * 0.732, (v - y) * 1.112); const n = Math.ceil(Math.max(Math.abs(u - x) / DX, Math.abs(v - y) / DY) * 20) || 1; for (let k = 0; k <= n; k++) Z.add(Math.floor((x + (u - x) * k / n) / DX) + '_' + Math.floor((y + (v - y) * k / n) / DY)); x = u; y = v; };
  for (let k = 0; k < g.length; k += 2) bod(x + g[k], y + g[k + 1]); bod(...N[q]); for (const z of Z) { if (!K.has(z)) K.set(z, {}); K.get(z)[i] = g; } return tu ? [p, q, t, o, tu, r, Math.round(l), g] : [p, q, t, o, tu, r, Math.round(l)];
});
fs.rmSync(D, { recursive: true, force: true }); fs.mkdirSync(D, { recursive: true }); const h = createHash('md5'); for (const [z, o] of [...K].sort()) { const s = JSON.stringify(o); h.update(z + s); fs.writeFileSync(`${D}/${z}.json`, s); }
fs.writeFileSync(D + '/kostra.json', JSON.stringify({ v: 2, zdroj: j.zdroj, ver: h.digest('hex').slice(0, 8), d: [DX, DY], K: [...K.keys()].sort(), T: j.T, N: j.N, R: j.R, E }));
console.log('kúskov', K.size, 'úsekov', E.length);
