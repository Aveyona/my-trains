// Rovnaké značky tesne pri sebe na všetkých tratiach: node tools/kontrola-dvojic.mjs [výstup.json]
// Načíta celú sieť do skutočného sveta hry (src/world.js bez kreslenia) a každú značku umiestni skutočným pravidlom (volneMiesto v src/znacky.js).
// Chyba = dve značky toho istého druhu, hodnoty a smeru do 14 m od seba v tom istom páse popri koľaji (naprieč do 2,2 m). Dvojice po stranách dvoch koľají a pre opačné smery sú v poriadku.
// Pri chybe skončí kódom 1. Domy z mapy a stožiare tu nie sú, tie overuje tools/kontrola.py v prehliadači.
import { writeFileSync } from 'node:fs';
import { W, kde, volneMiesto } from './svet.mjs';
const G = new Map(), V = [], P = {}, bez = {}, spolu = {}; for (const c of W.pieces.values()) for (const z of c.zn) { if (z.t === 'a') continue; P[z.t] = (P[z.t] || 0) + 1; const [m, , , jedna] = volneMiesto(W, z, z.t === 's' ? 2.75 : 2.45); if (!m) { const o = jedna ? spolu : bez; o[z.t] = (o[z.t] || 0) + 1; continue; } V.push({ ...z, X: m[0], Z: m[1] }); }
for (const q of V) { const k = Math.floor(q.X / 14) + ',' + Math.floor(q.Z / 14); if (!G.has(k)) G.set(k, []); G.get(k).push(q); }
const zle = {}, vedla = {}; let n = 0; for (const q of V) for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (const r of G.get(Math.floor(q.X / 14) + a + ',' + (Math.floor(q.Z / 14) + b)) || []) {
  if (r === q || r.t !== q.t || r.v !== q.v || r.fx * q.fx + r.fz * q.fz < 0.7 || (q.X - r.X || q.Z - r.Z) < 0) continue; const x = q.X - r.X, z = q.Z - r.Z; if (Math.hypot(x, z) > 14) continue; const np = Math.abs(x * q.fz - z * q.fx);
  if (np < 2.2) { n++; (zle[q.t] || (zle[q.t] = [])).push([kde(q.X, q.Z), q.v, +Math.hypot(x, z).toFixed(1), +np.toFixed(1)]); } else vedla[q.t] = (vedla[q.t] || 0) + 1; }
console.log('značiek v údajoch', P, '\nbez miesta', bez, '\nspoločná s vedľajšou koľajou', spolu, '\nkaždá koľaj svoju (v poriadku)', vedla); console.log('ROVNAKÉ PRI SEBE', n); for (const [t, l] of Object.entries(zle)) console.log(' ', t, l.length, l.slice(0, 6).map((q) => q.join(' ')).join(' | '));
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(zle)); process.exit(n ? 1 : 0);
