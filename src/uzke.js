// Úzkorozchodné trate: Tatry (TEŽ a ozubnica Štrba – Štrbské Pleso, 1000 mm) Čiernohronská železnica (760 mm) a banská železnica v Kremnici (600 mm): koľajnice, podvaly a ozubnica. Údaje robí tools/uzkorozchodne.py.
import * as THREE from 'three';
import { Builder } from './build.js';

/** úzkorozchodná hrana siete */
export const uzka = (E) => !!E && E.rz < 1435;
/** rozchod vozidla v mm */
export const rozchod = (m) => (m && m.spec && m.spec.rozchod) || 1435;
/** stanice, ku ktorým vedie len ozubnica; kde: smie vozidlo m do stanice s (pole net.stations) */
const LEN_OZUB = new Set(['Štrba OŽ', 'Tatranský Lieskovec']);
export const ozubova = (s) => LEN_OZUB.has(s.name);
export const smie = (m, s) => rozchod(m) === s.rz && (!ozubova(s) || !!m.spec.ozub);
/** ozubnica na mieste s hrany E */
export const naOzube = (E, s) => !!E && E.oz.length > 0 && E.oz.some((q) => s >= q[0] && s <= q[1]);
/** sústava pre tvar trolejového vedenia: 1 = jednosmerná (3 kV a 1,5 kV), 2 = striedavá */
export const sustava = (nap) => (nap === 2 || nap === 3 ? 2 : 1);

/** [polovica rozchodu a hlavy koľajnice, rozostup podvalov, dĺžka podvalu, mierka koľajnice, polovica lôžka] */
const TVAR = { 1000: [0.532, 0.61, 1.8, 1, 1.45], 760: [0.405, 0.7, 1.5, 0.78, 1.15], 600: [0.32, 0.75, 1.05, 0.55, 0.72] };
/** [vzdialenosť stredu koľajnice od osi koľaje, polovica šírky hlavy] */
export const kolajnica = (rz) => { const t = TVAR[rz]; return t ? [t[0], 0.032 * t[3]] : [0.754, 0.032]; };
const podvG = {}; let zubG = null;
/** meter ozubnice: zuby po 10 cm medzi dvomi lamelami */
const zuby = () => {
  if (zubG) return zubG; const b = new Builder(), c = 0x6e6a64, w = 0.03, y0 = -0.03, y1 = 0.055;
  for (let i = 0; i < 10; i++) { const z = -0.45 + i * 0.1, a = 0.036, d = 0.016; b.quad([-w, y0, z + a], [w, y0, z + a], [w, y1, z + d], [-w, y1, z + d], c); b.quad([-w, y1, z + d], [w, y1, z + d], [w, y1, z - d], [-w, y1, z - d], 0x9a958c); b.quad([-w, y1, z - d], [w, y1, z - d], [w, y0, z - a], [-w, y0, z - a], c); }
  zubG = b.build(); zubG.userData.spol = 1; return zubG;
};

/** úseky koľají bez splietky: tam leží úzka koľaj na podvaloch normálnej */
const bezSplietky = (net, runs) => runs.flatMap((r) => { const sp = net.edges[r.e].sp; if (!sp.length) return [r]; const o = []; let c = null; for (let i = 1; i < r.pts.length; i++) { const m = (r.pts[i - 1][2] + r.pts[i][2]) / 2; if (sp.some((q) => m > q[0] && m < q[1])) { c = null; continue; } if (!c) o.push(c = { e: r.e, pts: [r.pts[i - 1]] }); c.pts.push(r.pts[i]); } return o; });

/** nakreslí úzke koľaje štvorca mapy; W = World, runs = úseky koľají, add = pridá sieť do štvorca */
export function* uzkeKolaje(W, runs, G, ox, oz, add) {
  const net = W.net, GY = -0.6, rz = net.edges[runs[0].e].rz, [R, PODV, DP, m, LO] = TVAR[rz] || TVAR[1000]; add(W.sweep(bezSplietky(net, runs), [[-LO - 1.05, GY - 0.05, -LO, -0.2], [-LO, -0.2, LO, -0.2], [LO, -0.2, LO + 1.05, GY - 0.05]], ox, oz, true), W.m.ballast, false); yield;
  const top = [], side = []; for (const s of [-R, R]) { const h = 0.032 * m, t = 0.01 * m, u = 0.062 * m; top.push([s - h, 0, s + h, 0]); side.push([s - h, -0.04, s - h, 0], [s - t, -0.13, s - t, -0.04], [s - u, -0.17, s - t, -0.13], [s + h, 0, s + h, -0.04], [s + t, -0.04, s + t, -0.13], [s + t, -0.13, s + u, -0.17]); }
  add(W.sweep(runs, top, ox, oz), W.m.top, false); yield; add(W.sweep(runs, side, ox, oz), W.m.side, false);
  const S = [], O = [], lista = []; for (const r of runs) {
    yield; const e = net.edges[r.e], oz1 = (s) => e.oz.some((q) => s >= q[0] && s <= q[1]); let rad = null;
    for (let i = 1; i < r.pts.length; i++) {
      const a = r.pts[i - 1], b = r.pts[i], L = b[2] - a[2]; if (L <= 0) continue; const h = Math.atan2(b[0] - a[0], b[1] - a[1]), sk = Math.atan2(a[5] - b[5], L), daj = (o, s, y) => { const k = (s - a[2]) / L; o.push([a[0] + (b[0] - a[0]) * k - ox, a[5] + (b[5] - a[5]) * k + y, a[1] + (b[1] - a[1]) * k - oz, h, sk]); };
      for (let s = Math.ceil(a[2] / PODV) * PODV; s < b[2]; s += PODV) if (!e.sp.some((q) => s > q[0] && s < q[1])) daj(S, s, -0.002 * (r.e % 6)); if (!e.oz.length) continue;
      for (let s = Math.ceil(a[2]); s < b[2]; s++) if (oz1(s)) daj(O, s, 0);
      if (oz1((a[2] + b[2]) / 2)) { if (!rad) lista.push(rad = { e: r.e, pts: [a] }); rad.pts.push(b); } else rad = null;
    }
  }
  podvG[rz] = podvG[rz] || (() => { const g = new THREE.BoxGeometry(DP, 0.18, rz < 900 ? 0.2 : 0.24); g.translate(0, -0.26, 0); g.userData.spol = 1; return g; })();
  const rad = function* (g, m, P, f) { const M = new THREE.InstancedMesh(g, m, P.length), q = new THREE.Quaternion(), e = new THREE.Euler(0, 0, 0, 'YXZ'), x = new THREE.Matrix4(), v = new THREE.Vector3(), j = new THREE.Vector3(1, 1, 1); for (let i = 0; i < P.length; i++) { const s = P[i]; if (!(i & 255)) yield; x.compose(v.set(s[0], s[1], s[2]), q.setFromEuler(e.set(s[4], s[3], 0)), j); M.setMatrixAt(i, x); if (f) M.setColorAt(i, f); } M.receiveShadow = true; M.computeBoundingSphere(); G.add(M); return M; };
  G.userData.podvalyUz = yield* rad(podvG[rz], W.m.sleeper, S, new THREE.Color(0x8d8a83));
  if (!O.length) return; const w = 0.047; add(W.sweep(lista, [[-w, -0.16, -w, 0.03], [-w, 0.03, -0.03, 0.03], [0.03, 0.03, w, 0.03], [w, 0.03, w, -0.16]], ox, oz), W.m.side, false);
  G.userData.zuby = yield* rad(zuby(), W.m.stat, O);
}
