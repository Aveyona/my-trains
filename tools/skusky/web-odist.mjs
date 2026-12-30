// Skúšobné účty odídu z jazdy na webe, aby po skúške neobsadzovali koľaj ani stanicu, a vypíše vlaky hráčov online (stanica, rýchlosť, vek hlásenia, či server čaká na návrat). LEN=zoznam nič neruší.
// KOPIA=priečinok s vydanou hrou node tools/skusky/web-odist.mjs
import { readFileSync } from 'node:fs';
import { W, cas, prehliadac, hrac } from './web-spojenie.mjs';
const b = await prehliadac(), SIET = JSON.parse(readFileSync(process.env.KOPIA + '/assets/siet/index.json', 'utf8'));
const ST = []; (function h(q) { if (Array.isArray(q)) { if (typeof q[0] === 'string' && q[1] > 1e8 && q[2] > 4e8) ST.push(q); else q.forEach(h); } else if (q && typeof q === 'object') Object.values(q).forEach(h); })(SIET);
const pri = (x, y) => { let n = '', m = 1e9; for (const s of ST) { const d = Math.hypot((s[1] / 1e7 - x) * 73.2, (s[2] / 1e7 - y) * 111.2); if (d < m) { m = d; n = s[0]; } } return `${n} (${m.toFixed(1)} km)`; };
for (const u of [1, 2]) {
  const P = await hrac(b, u, process.env.KOPIA), { g } = P; const t = await (await g.goto(W, { waitUntil: 'commit', timeout: 60000 })).text(); const nonce = (t.match(/"nonce":"([a-f0-9]+)"/) || [])[1], sync = (t.match(/"sync":"([^"]+)"/) || ['', ''])[1].replace(/\\/g, '');
  const p = (d) => g.evaluate(async ([s, n, d]) => { const r = await fetch(s, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': n }, body: JSON.stringify(d) }); return [r.status, await r.json().catch(() => 0)]; }, [sync, nonce, d]);
  const zoz = async (co) => { const r = await p({ rezim: 'mapa', ja: null, od: -1, poslat: [] }); console.log(cas(), co, r[0], 'vlakov', ((r[1] || {}).hraci || []).length); for (const q of (r[1] || {}).hraci || []) console.log('    ', JSON.stringify({ id: q.id, meno: q.meno, rezim: q.rezim, pri: pri(q.d.x, q.d.y), kmh: Math.round(Math.abs(q.d.v || 0) * 3.6), vek: q.vek, sod_min: q.d.sod ? Math.round((Date.now() - q.d.sod) / 60000) : null, rus: q.d.rus, misia: q.d.misia, vlak: q.d.vlak, ine: Object.fromEntries(Object.entries(q).filter(([k]) => !['d', 'id', 'meno', 'rezim', 'vek', 'fa', 'ka'].includes(k))) }).slice(0, 600)); const o = Object.fromEntries(Object.entries(r[1] || {}).filter(([k]) => /vozne|stan|navr|obs|havar/.test(k))); console.log('     iné', JSON.stringify(o).slice(0, 1500)); };
  if (u === 1) await zoz('pred'); if (process.env.LEN !== 'zoznam') console.log(cas(), 'tester', u, 'odišiel z jazdy', JSON.stringify(await p({ koniec: 1, opustil: 1 }))); if (u === 2) await zoz('po'); if (process.env.LEN === 'zoznam') break;
}
await b.close();
