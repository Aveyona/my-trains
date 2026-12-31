// Rozloženie návestidiel na celej sieti podľa predpisu Ž 1, čl. 45: node tools/kontrola-strany.mjs [výstup.json]
// Chyby: vysoké návestidlo menej než 2,1 m od osi susednej koľaje (v priechodnom priereze), traťové návestidlo medzi dvomi koľajami dvojkoľajnej trate, rovnaké návestidlo dvakrát pri sebe. Pri chybe v rozložení na dvojkoľajke skončí kódom 1.
import { writeFileSync } from 'node:fs';
import { W, net, kde } from './svet.mjs';
const O = {}, zap = (d, n, x, z) => (O[d] || (O[d] = [])).push([n.ref, n.kind, kde(x, z)]); let N = 0, vlavo = 0, spolu = 0;
const L = []; for (const l of W.navest.values()) for (const n of l) if (!n.kopia) L.push([n, n.x - n.fz * n.o, n.z + n.fx * n.o]);
const G = new Map(); for (const q of L) { const k = Math.floor(q[1] / 10) + ',' + Math.floor(q[2] / 10); if (!G.has(k)) G.set(k, []); G.get(k).push(q); }
for (const q of L) { const [n, x, z] = q; N++; if (n.o < 0) vlavo++; if (n.par) spolu += 0.5; if (n.dwarf) continue; const d = net.near(x, z, 6); if (d < 2.1) zap('v priechodnom priereze', n, x, z);
  const vedla = (s) => { for (let o = 3; o <= 6; o += 0.2) if (net.near(n.x - n.fz * s * o, n.z + n.fx * s * o, 1) < 0.35) return true; return false; }, a = Math.sign(n.o); if (n.trat && vedla(a) && !vedla(-a)) zap('traťové medzi koľajami dvojkoľajky', n, x, z);
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (const u of G.get(Math.floor(x / 10) + i + ',' + (Math.floor(z / 10) + j)) || []) { const m = u[0]; if (m === n || m.dwarf || m.fx * n.fx + m.fz * n.fz < 0.5) continue; const D = Math.hypot(u[1] - x, u[2] - z); if (D < 8 && m.ref === n.ref && m.kind === n.kind) zap('rovnaké dvakrát pri sebe', n, x, z); else if (D < 1.2) zap('dve rôzne na jednom mieste', n, x, z); } }
console.log('návestidiel', N, 'vľavo od koľaje', vlavo, 'dvojíc na spoločnom stožiari', spolu); for (const [k, l] of Object.entries(O)) console.log(l.length, k, '|', l.slice(0, 8).map((q) => q.join(' ')).join(' | ')); if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(O)); process.exit(O['traťové medzi koľajami dvojkoľajky'] ? 1 : 0);
