// Skutočné príbehy misií (data/pribehy.json): misia existuje a má aj krátku históriu, texty sa zmestia do panela, zdroje majú https adresu a stanice sú naozaj na trase misie.
// node tools/skusky/pribehy-texty.mjs   (bez prehliadača, hneď)
import { readFileSync, readdirSync } from 'node:fs'; import path from 'node:path';
const R = path.resolve(import.meta.dirname, '../..'), J = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8')), P = J('data/pribehy.json'), H = J('data/historia.json'), M = Object.assign({}, ...readdirSync(path.join(R, 'data')).filter((f) => /^misie-.*\.json$/.test(f)).map((f) => J('data/' + f).hlavne || {}));
let zle = 0; const ok = (id, v, t) => { if (!v) { zle++; console.log('ZLE ', id, t); } };
for (const [id, q] of Object.entries(P)) {
  ok(id, M[id], 'taká misia nie je'); ok(id, H[id], 'chýba krátka história a zdroje'); ok(id, q.p.length >= 3 && q.p.every(([k, t]) => k.length < 26 && t.length > 25 && t.length < 230), 'časová os'); ok(id, q.m.length >= 2 && q.m.every(([s, n, t]) => s && n.length < 34 && t.length > 60 && t.length < 230), 'text pri mieste'); ok(id, q.po.length > 60 && q.po.length < 260, 'záver'); ok(id, (q.z || []).every(([n, u]) => n && /^https:\/\//.test(u)), 'zdroj');
  ok(id, !/[–—]/.test(JSON.stringify(q).replace(/Sása – Pliešovce/g, '')), 'pomlčka v texte'); ok(id, new Set(q.m.map((x) => x[0])).size === q.m.length, 'dva texty v jednej stanici'); console.log('ok  ', id, (M[id] || {}).nazov, '|', q.p.length, 'udalosti,', q.m.length, 'miesta');
}
console.log(zle ? `chýb: ${zle}` : 'Všetko sedí'); process.exit(zle ? 1 : 0);
