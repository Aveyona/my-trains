// Areály a okolie staníc pre prehľad modelov v administrácii: stavba na svojom mieste aj s plochami, stromami, plotmi a autami z tých istých údajov, aké používa hra.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

const KY = 111200 / 1e7, TRAVA = 0x7f9a58, POVRCH = { strk: 0x9b958a, svetly: 0xb9b5aa };
const stred = (P) => P.reduce((a, q) => [a[0] + q[0] / P.length, a[1] + q[1] / P.length], [0, 0]);
/** stred okolia, keď stanica nemá vlastný model budovy */
export const miestoOkolia = (d) => { const L = [...(d.dlazba || []).flat(), ...(d.parkoviska || []).flatMap((q) => q.p), ...(d.vysadba || []).map((q) => q.p), ...(d.auta || []).map((q) => q.p), ...(d.prechody || [])]; return L.length ? stred(L).map(Math.round) : null; };

/** jednoduchý materiál: herný skrýva stromy podľa vzdialenosti od hráča */
const LM = new Map(), prosty = (m, list) => { if (!LM.has(m)) LM.set(m, new THREE.MeshLambertMaterial({ map: m.map, vertexColors: true, alphaTest: list ? 0.4 : 0, side: list ? THREE.DoubleSide : THREE.FrontSide })); return LM.get(m); };
/** M = predloha stavby alebo null, o = jej model, d = okolie, p = zemepisný stred, strom(druh) = { leaf, trunk, leafM, trunkM }, auto(druh, farba) = model auta */
export function areal(M, o, d, p, strom, auto) {
  const G = new THREE.Group(), kx = KY * Math.cos(p[1] / 1e7 * Math.PI / 180) * 1.0011, os = M ? M.os : [1, 0], l = Math.hypot(...os), ux = os[0] / l, uz = os[1] / l, xy = (q) => [(q[0] - p[0]) * kx, (p[1] - q[1]) * KY];
  if (o) { const H = new THREE.Group(); H.add(o); H.rotation.y = Math.atan2(-uz, ux); G.add(H); }
  const L = (M && M.plochy) || [], dno = L.length ? Math.min(...L.map((q) => q[4])) : (M && M.zem) || 0, Y = (x, z) => { const u = x * ux + z * uz, v = -x * uz + z * ux, q = L.find((q) => u >= q[0] && u <= q[1] && v >= q[2] && v <= q[3]); return q ? q[4] : dno; };
  const MA = new Map(), mat = (c) => { if (!MA.has(c)) MA.set(c, new THREE.MeshLambertMaterial({ color: c })); return MA.get(c); };
  const plocha = (P, c, h, y) => { if (P.length < 3) return; y ??= Y(...stred(P)); const g = new THREE.ExtrudeGeometry(new THREE.Shape(P.map((q) => new THREE.Vector2(q[0], -q[1]))), { depth: y - dno + h, bevelEnabled: false }).rotateX(-Math.PI / 2); g.translate(0, dno, 0); G.add(new THREE.Mesh(g, mat(c))); };
  const pas = (P, w, c, h) => { for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x = -(b[1] - a[1]) / n * w / 2, z = (b[0] - a[0]) / n * w / 2; plocha([[a[0] + x, a[1] + z], [b[0] + x, b[1] + z], [b[0] - x, b[1] - z], [a[0] - x, a[1] - z]], c, h); } };
  for (const q of L) if (q[4] > dno + 0.05) plocha([[q[0], q[2]], [q[1], q[2]], [q[1], q[3]], [q[0], q[3]]].map(([u, v]) => [u * ux - v * uz, u * uz + v * ux]), TRAVA, 0, q[4]); // vyššie položené časti areálu
  for (const q of d.povrchy || []) { if (M && M.druh === 'priehrada' && !(q.w > 6)) continue; /* z hrádze len cesta na korune, svah je terén */ const P = q.p.map(xy); q.w ? pas(P, q.w, q.farba, 0.03) : plocha(P, q.farba, 0.02); }
  for (const q of d.piesok || []) plocha(q.map(xy), 0xd9c48f, 0.03); for (const q of d.parkoviska || []) plocha(q.p.map(xy), POVRCH[q.povrch] || 0x6b6c6e, 0.03);
  for (const q of d.chodniky || []) pas(q.p.map(xy), q.s || 1.8, 0xa9a59b, 0.05); for (const q of d.dlazba || []) plocha(q.map(xy), 0xa58d79, 0.04);
  const b = new Builder(); for (const q of [...(d.ploty || []), ...(d.zvodidla || [])]) { const P = q.p.map(xy), t = q.t ? 0.75 : 2; for (let i = 1; i < P.length; i++) { const [a, c] = [P[i - 1], P[i]], n = Math.max(1, Math.round(Math.hypot(c[0] - a[0], c[1] - a[1]) / 3)); let m = null; for (let k = 0; k <= n; k++) { const x = a[0] + (c[0] - a[0]) * k / n, z = a[1] + (c[1] - a[1]) * k / n, y = Y(x, z); b.rod([x, y, z], [x, y + t, z], q.t ? 0.06 : 0.03, 0x7f8a85, 5); if (m) for (const h of q.t ? [0.6] : [0.15, 1.05, 1.95]) b.rod([m[0], m[1] + h, m[2]], [x, y + h, z], q.t ? 0.12 : 0.01, q.t === 'beton' ? 0xc3beb1 : 0x8b9691, 4); m = [x, y, z]; } } }
  for (const q of d.zastavky || []) { const [x, z] = xy(q.p), y = Y(x, z); b.rod([x, y, z], [x, y + 2.7, z], 0.04, 0x8f9598).box(x, y + 2.45, z, 0.5, 0.5, 0.04, 0xe8c21c).box(x + 1.9, y + 0.45, z, 1.6, 0.06, 0.4, 0x8a5a2c); }
  for (const k of d.kontajnery || []) { const [x, z] = xy(k), y = Y(x, z); [0x2f7a3a, 0x2b62a8, 0xd8b01e].forEach((c, i) => b.box(x + i * 1.35, y + 0.65, z, 1.15, 1.3, 1.0, c)); }
  if (!b.empty) G.add(new THREE.Mesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })));
  for (const c of d.auta || []) { const [x, z] = xy(c.p), a = c.a * Math.PI / 180, g = auto(c.k || 0, c.c); g.position.set(x, Y(x, z) + 0.05, z); g.rotation.y = Math.atan2(-Math.sin(a), Math.cos(a)); G.add(g); }
  const svah = M && (M.jamy || M.druh === 'priehrada' || (M.nm && M.oblast && !L.length && !M.casti.length) || /^(hrad|zámok|zrúcanina)/.test(M.druh || '')); // stoja vo svahu, rovná zem by ich zakryla
  const S = new Map(); for (const q of (svah && !M.jamy ? [] : d.vysadba) || []) { if (!S.has(q.t)) S.set(q.t, []); S.get(q.t).push([...xy(q.p), q.s || 1]); }
  const X = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), W = new THREE.Vector3(), HORE = new THREE.Vector3(0, 1, 0);
  for (const [t, Z] of S) { const T = strom(t); if (T) for (const [g, m] of [[T.leaf, prosty(T.leafM.material, 1)], [T.trunk, prosty(T.trunkM.material)]]) { const I = new THREE.InstancedMesh(g, m, Z.length); I.userData.spolocne = true; Z.forEach(([x, z, s], i) => I.setMatrixAt(i, X.compose(V.set(x, Y(x, z), z), Q.setFromAxisAngle(HORE, i * 2.4), W.setScalar(s)))); G.add(I); } }
  if (!svah) G.userData.zem = dno; if (o && M && !M.druh) { G.updateMatrixWorld(true); G.userData.ram = new THREE.Box3().setFromObject(o).expandByVector(new THREE.Vector3(14, 0, 14)); } return G;
}
