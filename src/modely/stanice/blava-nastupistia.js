// Bratislava hlavná stanica, nástupištia 1 až 5: strechy, stĺpy, lavičky, stánky, tabule, výťahy a schody do podchodov.
// Dĺžky, šírky a výšky striech sú z laserového skenovania (© ÚGKK SR), tvar striech, stĺpov, tabúľ, lavičiek, výťahov a stánku na 3. nástupišti podľa verejných fotografií.
// ODHAD: presné miesta stánkov, výťahov a schodov, počet lavičiek. Názvy stánkov sú vymyslené. Schody do podchodu sú len naznačené, podchod nie je vymodelovaný.
import * as THREE from 'three';
import { TYCE } from '../../build.js';
import { textura } from './spolocne.js';
import { PERONY } from './blava-perony.js';

const MOD = 0x2f4f94, KOV = 0x8b9296, SKLO = 0xa9bfc6, PI = Math.PI;
/** strecha nástupišťa: od, do (os x modelu), farba zhora; do = predmety v poliach medzi stĺpmi [druh, x, názov, farba] */
const STRECHY = {
  1: { od: 1.5, do: 192, hore: 0x858985, V: [] },
  2: { od: -11, do: 188, hore: 0xa38a80, V: [['schody', 45], ['vytah', 57], ['stanok', 96, 'KÁVA NA KOĽAJI', 0x2f6b52], ['schody', 138], ['voda', 118]] },
  3: { od: -58, do: 226, hore: 0x8d857a, V: [['schody', 45], ['vytah', 57], ['stanok', 154, 'BUFET U VÝHYBKÁRA', 0xb5261e], ['schody', 138], ['voda', 84], ['stanok', 4, 'TLAČ A KNIHY', 0x2c5c8f]] },
  4: { od: -10, do: 158, hore: 0xb9b29f, V: [['schody', 45], ['vytah', 57], ['stanok', 84, 'PAGÁČ NA CESTU', 0xd2611f], ['schody', 138]] },
  5: { od: 36, do: 145, hore: 0xc2bcaa, V: [['schody', 50], ['vytah', 62], ['schody', 133]] },
};
/** pre world.js: kde sú nástupištia kryté pred dažďom */
export const KRYTE = Object.fromEntries(Object.entries(STRECHY).map(([n, q]) => [n, [q.od, q.do]]));

/** nástupište s dĺžkou s pozdĺž osi a odstupom o naprieč (záporný = od budovy) */
function peron(n) {
  let s = 0; const R = PERONY[n].map(([a, b, c, d, y], i, L) => { const x = (a + c) / 2, z = (b + d) / 2; if (i) { const p = L[i - 1]; s += Math.hypot(x - (p[0] + p[2]) / 2, z - (p[1] + p[3]) / 2); } const W = Math.hypot(c - a, d - b); return { x, z, y, W, ax: (c - a) / W, az: (d - b) / W, s }; });
  const na = (u, k) => { let i = 1; while (i < R.length - 1 && R[i][k] < u) i++; const a = R[i - 1], b = R[i], t = Math.max(0, Math.min(1, (u - a[k]) / (b[k] - a[k]))), l = (v) => a[v] + (b[v] - a[v]) * t, h = Math.hypot(l('ax'), l('az')); return { x: l('x'), z: l('z'), y: l('y'), W: l('W'), s: l('s'), ax: l('ax') / h, az: l('az') / h, ry: Math.atan2(l('ax'), l('az')) }; };
  const naS = (q) => na(q, 's'); return { naS, s: (x) => na(x, 'x').s, bod: (q, o, h) => { const r = naS(q); return [r.x + r.ax * o, r.y + h, r.z + r.az * o]; } };
}
/** rozdelenie strechy na polia medzi stĺpmi a predmety v nich */
function rozvrh(n) { const { od, do: po, V } = STRECHY[n], P = peron(n), s0 = P.s(od), N = Math.max(2, Math.round((P.s(po) - s0) / 9.2)), kr = (P.s(po) - s0) / N, pole = new Map(); for (const q of V) { let k = Math.max(0, Math.min(N - 1, Math.floor((P.s(q[1]) - s0) / kr))); while (pole.has(k)) k++; pole.set(k, q); } return { P, s0, s1: s0 + N * kr, N, kr, pole }; }
const ROZMER = { schody: [8, 2.1], vytah: [2.1, 1.8], stanok: [4.2, 1.6] }; // dĺžka a šírka toho, cez čo sa neprechádza
/** stánky, výťahy a schody ako prekážky v osiach modelu [x0, x1, z0, z1] */
export const PREKAZKY = Object.keys(STRECHY).flatMap((n) => { const { P, s0, kr, pole } = rozvrh(n); return [...pole].filter(([, q]) => ROZMER[q[0]]).map(([k, q]) => { const r = P.naS(s0 + (k + 0.5) * kr), c = Math.abs(r.az), d = Math.abs(r.ax), [l, w] = ROZMER[q[0]], u = (l * c + w * d) / 2, v = (w * c + l * d) / 2; return [r.x - u, r.x + u, r.z - v, r.z + v].map((e) => Math.round(e * 100) / 100); }); });

// ---------------------------------------------------------------- nápisy: všetky na jednom obrázku, kreslia sa naraz
const NAZOV = 'BRATISLAVA HLAVNÁ STANICA', BI = '#ffffff', MO = '#1f4f9c';
const NAPISY = { nazov: [NAZOV, 1000, 92, MO, BI], odchody: ['ODCHODY  ·  DEPARTURES', 760, 92, '#15181b', '#f2c230'], vychod: ['VÝCHOD  EXIT', 480, 92, '#1d7a43', BI], ...Object.fromEntries([1, 2, 3, 4, 5].map((n) => ['p' + n, ['Nástupište ' + n, 480, 92, MO, BI]])), ...Object.fromEntries(['A', 'B', 'C'].map((c) => [c, [c, 92, 92, '#f1efe6', '#1b2d4a']])), pokladne: ['POKLADNE  TICKETS', 620, 92, MO, BI], cakaren: ['ČAKÁREŇ', 330, 92, MO, BI] };
for (const q of Object.values(STRECHY)) for (const [d, , t, c] of q.V) if (d === 'stanok') NAPISY[t] = [t, 700, 92, '#' + c.toString(16).padStart(6, '0'), BI];
const MIESTO = {}, SI = 1024, VY = 1024; { let x = 0, y = 0; for (const [k, [, w, h]] of Object.entries(NAPISY)) { if (x + w > SI) { x = 0; y += h + 4; } MIESTO[k] = [x, y, w, h]; x += w + 4; } }
let MAT = null;
const material = () => MAT || (MAT = new THREE.MeshStandardMaterial({ roughness: 0.7, map: textura(SI, VY, (g) => { g.textAlign = 'center'; g.textBaseline = 'middle'; for (const [k, [t, , , bg, fg]] of Object.entries(NAPISY)) { const [x, y, w, h] = MIESTO[k]; g.fillStyle = bg; g.fillRect(x, y, w, h); g.fillStyle = fg; let s = h * 0.66; do g.font = `700 ${s--}px Arial, sans-serif`; while (g.measureText(t).width > w * 0.92); g.fillText(t, x + w / 2, y + h * 0.54); } }) }));

/** postaví výbavu nástupíšť do skladačky b */
export function nastupistia(S) {
  const { b, G, svetla, lampy } = S, malo = TYCE.hrube, np = [], nu = [], nn = [];
  /** nápis so stredom p, pozerá smerom th (0 = +z) */
  const napis = (k, w, p, th, doska = 1) => { const [x, y, pw, ph] = MIESTO[k], h = w * ph / pw, c = Math.cos(th), s = Math.sin(th), e = doska ? 0.045 : 0.02, q = (i, j) => [p[0] + s * e + c * w / 2 * i, p[1] + h / 2 * j, p[2] + c * e - s * w / 2 * i]; const u = (i, j) => [(x + (i > 0 ? pw : 0)) / SI, 1 - (y + (j > 0 ? 0 : ph)) / VY]; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { np.push(...q(i, j)); nu.push(...u(i, j)); nn.push(s, 0, c); } return h; };
  const obojstranne = (k, w, p, th) => { const h = w * MIESTO[k][3] / MIESTO[k][2]; b.box(p[0], p[1], p[2], w + 0.08, h + 0.08, 0.07, 0x55606a, th); napis(k, w, p, th); napis(k, w, p, th + PI); };
  /** štvoruholník otočený lícom na smer v */
  const stena = (a, q, c, d, v, col) => { const u = [q[0] - a[0], q[1] - a[1], q[2] - a[2]], w = [d[0] - a[0], d[1] - a[1], d[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; n[0] * v[0] + n[1] * v[1] + n[2] * v[2] >= 0 ? b.quad(a, q, c, d, col) : b.quad(d, c, q, a, col); };
  for (const [n, { hore }] of Object.entries(STRECHY)) {
    const { P, s0, s1, N, kr, pole } = rozvrh(n), prve = n === '1', { bod, naS } = P;
    const kv = (s, o, h, dl, vy, si, c) => { const r = naS(s); b.box(r.x + r.ax * o, r.y + h, r.z + r.az * o, dl, vy, si, c, r.ry); };
    // strecha: na ostrovoch dve plochy klesajúce do stredu, pri budove rovná
    const rez = (s) => { const W = naS(s).W, a = -W / 2 + 0.2, c = W / 2 - (prve ? 0.02 : 0.2); return prve ? { a, c, m: 0, ha: 4.95, hm: 4.95, da: 4.52, dm: 4.52 } : { a, c, m: 0, ha: 5, hm: 4.74, da: 4.6, dm: 4.42 }; };
    const HO = [0, 1, 0], DO = [0, -1, 0], pod = prve ? [0xb0846f, 0xa37a66] : [0xd2bdd2, 0xc6b2c6] /* zem odráža zelené svetlo, preto má spodok nádych do ružova */, lem = prve ? 0x97a49a : 0xb7bcbd;
    for (let k = 0; k < N; k++) {
      const a = s0 + k * kr, e = a + kr, A = rez(a), E = rez(e), r = naS((a + e) / 2), von = [r.ax, 0, r.az], dnu = [-r.ax, 0, -r.az];
      for (const [i, hi, di] of [['a', 'ha', 'da'], ['c', 'ha', 'da']]) {
        stena(bod(a, A[i], A[hi]), bod(e, E[i], E[hi]), bod(e, 0, E.hm), bod(a, 0, A.hm), HO, hore);
        const m = malo ? 1 : 4; for (let j = 0; j < m; j++) { const p = a + kr * j / m, q = a + kr * (j + 1) / m, X = rez(p), Y = rez(q); stena(bod(p, X[i], X[di]), bod(q, Y[i], Y[di]), bod(q, 0, Y.dm), bod(p, 0, X.dm), DO, pod[j % 2]); }
        const v = i === 'a' ? dnu : von; stena(bod(a, A[i], A[di]), bod(e, E[i], E[di]), bod(e, E[i], E[hi]), bod(a, A[i], A[hi]), v, lem);
        if (!prve) { const o = i === 'a' ? -0.012 : 0.012; stena(bod(a + 0.25, A[i] + o, 4.68), bod(e - 0.25, E[i] + o, 4.68), bod(e - 0.25, E[i] + o, 4.92), bod(a + 0.25, A[i] + o, 4.92), v, 0x27416f); }
      }
      if (!prve && !malo) stena(bod(a, -0.16, 4.77), bod(e, -0.16, 4.77), bod(e, 0.16, 4.77), bod(a, 0.16, 4.77), HO, 0x6f7375);
    }
    for (const [s, k] of [[s0, -1], [s1, 1]]) { const X = rez(s), r = naS(s), v = [r.az * k, 0, -r.ax * k]; for (const i of ['a', 'c']) stena(bod(s, X[i], X.da), bod(s, X[i], X.ha), bod(s, 0, X.hm), bod(s, 0, X.dm), v, lem); if (!prve) napis('nazov', Math.min(4.4, r.W - 1), bod(s + k * 0.05, 0, 4.2), Math.atan2(v[0], v[2]), 0); }
    // stĺpy s ramenami
    const stlp = (s, o, dvoj) => { for (const e of dvoj ? [-0.32, 0.32] : [0]) kv(s + e, o, 2.18, 0.22, 4.6, 0.26, MOD); kv(s, o, 0.12, dvoj ? 1 : 0.42, 0.24, 0.44, 0x6e7072); if (!malo) kv(s + (dvoj ? 0 : 0.17), o, 2.2, 0.1, 4.4, 0.1, 0x3a3634); };
    const rameno = (s, o0, o1, h1) => { const r = naS(s), v = [r.az, 0, -r.ax], w = [-v[0], 0, -v[2]], t = 0.07, Q = [[o0, 3.86], [o0, 4.44], [o1, h1], [o1, h1 - 0.14]]; for (const [d, q] of [[t, v], [-t, w]]) stena(...Q.map(([o, h]) => bod(s + d, o, h)), q, MOD); stena(bod(s - t, o0, 3.86), bod(s + t, o0, 3.86), bod(s + t, o1, h1 - 0.14), bod(s - t, o1, h1 - 0.14), DO, 0x27427d); };
    for (let k = 0; k <= N; k++) {
      const s = Math.max(s0 + 0.6, Math.min(s1 - 0.6, s0 + k * kr)), X = rez(s);
      if (prve) { stlp(s, X.a + 1.35, 0); if (X.c - X.a > 7.6) stlp(s, X.c - 1.5, 0); kv(s, 0, 4.42, 0.18, 0.2, X.c - X.a - 0.3, MOD); } else { stlp(s, 0, k % 3 === 1); rameno(s, 0.1, X.c - 0.25, 4.6); rameno(s, -0.1, X.a + 0.25, 4.6); }
    }
    // predmety v poliach medzi stĺpmi
    const lavicka = (s, o, k, w = 2) => { for (const e of [0.12, 0.27, 0.42]) kv(s, o + k * e, 0.46, w, 0.045, 0.12, 0x6d4a34); for (const e of [0.66, 0.83]) kv(s, o + k * 0.03, e, w, 0.11, 0.04, 0x6d4a34); for (const e of [-0.42, 0.42]) { kv(s + w * e, o + k * 0.27, 0.23, 0.06, 0.46, 0.4, KOV); kv(s + w * e, o + k * 0.04, 0.6, 0.06, 0.7, 0.05, KOV); } };
    const kos = (s, o) => { const [x, y, z] = bod(s, o, 0); b.rod([x, y, z], [x, y + 0.8, z], 0.2, 0xe4e6e4, 10).rod([x, y + 0.8, z], [x, y + 0.98, z], 0.21, 0x2d5fa6, 10); };
    const svetlo = (s, o, h, lampa) => { kv(s, o, h, 1.5, 0.09, 0.2, 0xe9e9e4); const p = bod(s, o, h - 0.06); svetla.push([...p, 0.7, 0.16]); if (lampa) { const w = naS(s).W / 2 - 0.1; lampy.push([p[0], p[1] - 0.08, p[2], [[-7, -w], [7, -w], [7, w], [-7, w]].map(([d, k]) => bod(s + d, k, 0.05))]); } };
    for (let k = 0; k < N; k++) {
      const s = s0 + (k + 0.5) * kr, r = naS(s), th = r.ry, X = rez(s), q = pole.get(k), kolmo = th + PI / 2;
      if (prve) { svetlo(s, X.a + 1.6, 4.46, k % 2); if (X.c > 3.2) svetlo(s, X.c - 1.6, 4.46, 0); } else for (const o of [-1.3, 1.3]) svetlo(s, o, 4.4, k % 2 === (o > 0 ? 1 : 0));
      const zaves = (kl, w, o, sm, h = 3.75) => { const p = bod(s, o, h); obojstranne(kl, w, p, sm); for (const e of [-0.4, 0.4]) { const c = Math.cos(sm) * w * e, d = -Math.sin(sm) * w * e; b.box(p[0] + c, p[1] + 0.42, p[2] + d, 0.04, 0.72, 0.04, KOV); } };
      const so = prve ? X.a + 2.4 : 0;
      const plne = q && (q[0] === 'vytah' || q[0] === 'stanok'); if (plne) ; else if (k % 5 === 2) zaves('nazov', 5.2, prve ? X.a + 1.35 : 0, th); else if (k % 5 === 4) zaves('odchody', 2.6, so, kolmo); else if (k % 5 === 0) zaves('p' + n, 2.3, so, kolmo);
      else if (k % 5 === 1 && !q) { const c = 'ABC'[Math.min(2, Math.floor(k / N * 3))]; zaves(c, 0.62, so, kolmo, 3.7); }
      if (prve) continue;
      if (!q) { if (malo && k % 2) continue; lavicka(s, 0.02, 1); lavicka(s, -0.02, -1); if (k % 2) kos(s + 1.9, 0); continue; }
      const [druh, , meno, farba] = q;
      if (druh === 'schody') { // zábradlie so sklom okolo otvoru, stupne klesajú do tmy
        const L = ROZMER.schody[0], m = malo ? 6 : 14; for (let i = 0; i < m; i++) { const t = Math.round(0x86 * (1 - i / m) ** 1.5 + 0x0c), c = t << 16 | t << 8 | t; kv(s - L / 2 + L * (i + 0.5) / m, 0, 0.012, L / m + 0.004, 0.02, 1.96, c); if (!malo) kv(s - L / 2 + L * i / m + 0.03, 0, 0.026, 0.06, 0.012, 1.96, i ? c * 1 : 0xe6c43a); }
        for (const o of [-1.02, 1.02]) { kv(s, o, 0.6, L, 0.86, 0.03, SKLO); kv(s, o, 1.08, L, 0.06, 0.07, KOV); for (let i = 0; i <= 5; i++) kv(s - L / 2 + L * i / 5, o, 0.55, 0.06, 1.1, 0.07, KOV); } kv(s + L / 2, 0, 0.6, 0.03, 0.86, 2, SKLO); kv(s + L / 2, 0, 1.08, 0.07, 0.06, 2.1, KOV);
        const p = bod(s - L / 2 + 0.2, 0, 2.9); obojstranne('vychod', 1.7, p, kolmo); for (const e of [-0.6, 0.6]) kv(s - L / 2 + 0.2, e, 3.75, 0.04, 1.35, 0.04, KOV);
      } else if (druh === 'vytah') { kv(s, 0, 2.16, 1.96, 4.3, 1.66, SKLO); for (const e of [-1, 1]) for (const o of [-0.85, 0.85]) kv(s + e, o, 2.18, 0.12, 4.36, 0.12, KOV); for (const h of [0.08, 2.35, 3.4, 4.3]) kv(s, 0, h, 2.08, 0.12, 1.78, KOV); kv(s - 1.03, 0, 1.12, 0.06, 2.1, 1.1, 0x6f777b); kv(s - 1.07, 0, 1.12, 0.03, 2.1, 0.03, 0x2f3436); kv(s - 1.06, 0.72, 1.15, 0.04, 0.3, 0.12, 0x2d5fa6);
      } else if (druh === 'voda') { lavicka(s - 1.8, 0.02, 1); lavicka(s - 1.8, -0.02, -1); kv(s + 1.4, 0, 0.45, 0.36, 0.9, 0.36, 0x9b9c98); kv(s + 1.4, 0, 0.93, 0.5, 0.08, 0.5, 0xb7b8b3); { const [x, y, z] = bod(s + 1.4, 0, 0.97); b.rod([x, y, z], [x, y + 0.16, z], 0.025, 0xd5d8d8, 6); }
      } else { // stánok: pult a markíza na obe strany
        const L = 4.2, B = 0.8; kv(s, 0, 1.3, L, 2.5, B * 2, farba); kv(s, 0, 0.12, L + 0.06, 0.24, B * 2 + 0.06, 0x4a4d4f); kv(s, 0, 2.62, L + 0.3, 0.14, B * 2 + 0.3, 0xd9d6cc); kv(s - L / 2 - 0.02, 0, 1.15, 0.05, 2, 0.8, 0xc9c5ba);
        for (const e of [-1, 1]) { const o = e * B, von = [r.ax * e, 0, r.az * e]; kv(s + 0.15, o, 1.62, L - 1, 1, 0.05, 0x23292c); kv(s + 0.15, o + e * 0.1, 1.08, L - 0.9, 0.06, 0.32, 0xcfd2d0); for (const [i, c] of [[-1.2, 0xe0b23a], [-0.75, 0xc8452f], [-0.3, 0x5e9a4a], [0.5, 0xe9e2cf], [1, 0x4d7fb5], [1.5, 0xd98a3a]]) kv(s + i, o + e * 0.015, 1.32, 0.34, 0.36, 0.06, c);
          const m = malo ? 1 : 7, za = s - 1.75, dl = 3.8; for (let i = 0; i < m; i++) { const a = za + dl * i / m, d = za + dl * (i + 1) / m, c = i % 2 ? 0xf2efe4 : 0xe9b91f, Q = [bod(a, o, 2.46), bod(d, o, 2.46), bod(d, o + e * 0.62, 2.16), bod(a, o + e * 0.62, 2.16)]; stena(...Q, HO, c); stena(...Q.map((p) => [p[0], p[1] - 0.012, p[2]]), DO, c); stena(Q[3], Q[2], [Q[2][0], Q[2][1] - 0.14, Q[2][2]], [Q[3][0], Q[3][1] - 0.14, Q[3][2]], von, c); }
          const p = bod(s, e * (B + 0.16), 2.9); napis(meno, 3.2, p, Math.atan2(von[0], von[2]), 0); }
        kv(s, 0, 2.9, 3.3, 0.46, B * 2 + 0.3, farba); { const p = bod(s, 0, 2.4); svetla.push([p[0], p[1], p[2], 0.3, 1.75]); }
      }
    }
    if (prve) { // pri stene budovy: lavičky, koše, stánok s tlačou a automaty
      const st = (x) => { const s = P.s(x); return [s, naS(s).W / 2 - 0.12]; }; for (const x of malo ? [8, 40, 72, 104, 150] : [8, 22, 40, 56, 72, 86, 104, 116, 134, 150]) { const [s, o] = st(x); lavicka(s, o - 0.1, -1); if (x % 4 === 0) kos(s + 1.6, o - 0.3); }
      for (const [x, c] of [[29, 0xb5261e], [30.2, 0x2c5c8f], [110, 0x2c5c8f]]) { const [s, o] = st(x); kv(s, o - 0.42, 0.95, 0.95, 1.86, 0.78, c); kv(s - 0.12, o - 0.82, 1.15, 0.6, 1.2, 0.04, 0x23292c); kv(s + 0.33, o - 0.82, 1.2, 0.14, 0.4, 0.04, 0xcfd2d0); }
      for (const [k, x, w] of [['pokladne', 95, 2.6], ['cakaren', 76, 1.5], ['vychod', 90, 1.9]]) { const [s] = st(x), X = rez(s), r = naS(s); obojstranne(k, w, bod(s, X.c - 1.2, 3.5), r.ry + PI / 2); for (const e of [-0.4, 0.4]) kv(s, X.c - 1.2 + e, 4.05, 0.04, 0.8, 0.04, KOV); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(np, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nn, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(nu, 2)); const m = new THREE.Mesh(g, material()); m.receiveShadow = true; G.add(m);
}
