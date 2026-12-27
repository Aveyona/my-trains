// Priestor pred stanicou podľa šablóny: druhy stromov podľa kraja, živý plot, stojan na bicykle, kvetináče, kôš a zábradlie.
// Šablóna = dve plochy dlažby (prvá pri koľaji, druhá pri ulici, budova medzi nimi) a najviac 14 stromov. Druhy sa menia len tam, kde sú samé jasene a javory; ručne upravené stanice ostávajú, ako sú.
import { hash2 } from './nature.js';

const KER = 4, KVETY = [0xd8342c, 0xe8b21e, 0xd55a9a, 0xf0ede4, 0x7a4fb0, 0xe0702a];
/** rovnomerné číslo 0…1 z čísla stanice a poradia */
const nah = (h, i) => hash2(h & 0xffff, (h >>> 16) + i * 131) % 9973 / 9973;
const jeSablona = (d) => (d.dlazba || []).length === 2 && d.dlazba.every((p) => p.length === 5) && (d.vysadba || []).length <= 14, obycajne = (d) => (d.vysadba || []).length <= 8 && (d.vysadba || []).every((q) => (q.t === 2 || q.t === 3) && q.s >= 1 && q.s <= 1.1);

/** osi priestoru: u pozdĺž budovy, v od koľaje k ulici; A = plocha pri koľaji, B = plocha pri ulici */
export function ram(d, xy, st) {
  if (!jeSablona(d)) return null; const pl = d.dlazba.map((p) => { const q = p.slice(0, 4).map(xy), a = Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]), b = Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]); return { x: (q[0][0] + q[2][0]) / 2, z: (q[0][1] + q[2][1]) / 2, L: a, W: b, u: [(q[1][0] - q[0][0]) / (a || 1), (q[1][1] - q[0][1]) / (a || 1)] }; });
  const [A, B] = pl, u = A.u; let v = [-u[1], u[0]]; if ((B.x - A.x) * v[0] + (B.z - A.z) * v[1] < 0) v = [-v[0], -v[1]];
  const D = (B.x - A.x) * v[0] + (B.z - A.z) * v[1], h = hash2(d.dlazba[0][0][0] & 0xffff, d.dlazba[0][0][1] & 0xffff); if (D < 3 || A.L < 5) return null;
  return { A, B, u, v, D, h, halt: !!(st && st.halt), n: (i) => nah(h, i), bod: (s, t) => [A.x + u[0] * s + v[0] * t, A.z + u[1] * s + v[1] * t] }; // t = 0 stred plochy pri koľaji, D = stred plochy pri ulici
}
/** záznamy výsadby [x, z, druh, veľkosť, šablóna]: druh stromu doplní krajina, keď pozná kraj a výšku */
export function vysadba(d, xy, st) {
  const R = ram(d, xy, st), o = (d.vysadba || []).map((s) => [...xy(s.p), s.t, s.s, R && obycajne(d) && { h: R.h, halt: R.halt }]); if (!R || R.n(1) > (R.halt ? 0.5 : 0.7)) return o;
  for (const s of R.n(2) < 0.45 ? [-1, 1] : [R.n(3) < 0.5 ? -1 : 1]) for (let t = 0.6, i = 0; t < R.D + R.B.W / 2; t += 0.72, i++) o.push([...R.bod(s * (R.A.L / 2 + 0.95), t), KER, 0.36 + hash2(i, R.h & 0xffff) % 100 / 1600, { plot: true }]);
  return o;
}
/** druh a veľkosť stromu pri stanici: každá stanica má dva hlavné druhy svojho kraja, na zastávkach sú kríky a nižšie stromy */
export function druhStromu(vz, x, z, kr, W) {
  const h = hash2(Math.round(x * 3), Math.round(z * 3)), q = h % 1000 / 1000, w = (h >>> 10) % 1000 / 1000, L = (vz.halt ? [...kr.o, ...kr.m, 21, 6, KER] : [...kr.l, 18, 19, 18, ...(kr.p > 0.25 ? kr.i : [])]).filter((t) => t === KER || W(t) <= (vz.halt ? 8 : 11)); if (!L.length) return [KER, 1];
  const t = vz.halt && q < 0.3 ? KER : L[(q < 0.75 ? hash2(vz.h & 0xffff, q < 0.5 ? 7 : 8) : h >>> 7) % L.length]; return [t, t === KER ? 0.65 + w * 0.6 : (vz.halt ? 0.62 : 0.7) + w * 0.4];
}

/** postaví drobné objekty; H = { b, dvere [x, z, polovica šírky], ox, oz, Y, NIE, je, volno(x, z, r), zelen(x, z), zima }. Vráti prekážky [{ x, z, r }] a miesto stojana */
export function postav(R, H) {
  const { b, dvere, ox, oz, Y, NIE, je, volno, zelen, zima } = H, ry = Math.atan2(-R.u[1], R.u[0]), prek = []; let stojan = null;
  const daj = (k, s, t, r, h) => { const [x, z] = R.bod(s, t), y = Y(x, z); return y !== NIE && volno(x, z, Math.min(0.5, r * 0.6)) && !dvere.some((q) => Math.hypot(q[0] - x, q[1] - z) < q[2] + r + (k === 'kvetinac' ? 0.5 : 0.35)) && je(k, x, y, z, r, h) ? [x - ox, y, z - oz, x, z] : null; }, ku = (p, a, c) => [p[0] + R.u[0] * a + R.v[0] * c, p[2] + R.u[1] * a + R.v[1] * c];
  let kraj = R.n(4) < 0.5 ? -1 : 1; const t0 = R.D - R.B.W / 2 + 0.95; // stojan je pri stene na kraji plochy, dvere ostávajú voľné
  if (!R.halt || R.n(5) < 0.6) {
    const n = R.halt ? 2 : 3 + (R.n(6) * 3 | 0), kde = (k) => { for (let i = 0; i < 4; i++) { const p = daj('stojan', k * (R.B.L / 2 - 0.4 - n * 0.4 - i * 1.3), t0, n * 0.4, 1); if (p) { kraj = k; return p; } } return null; }, p = kde(kraj) || kde(-kraj); if (p) {
      for (let i = 0; i < n; i++) { const a = (i - (n - 1) / 2) * 0.8, [x0, z0] = ku(p, a, -0.42), [x1, z1] = ku(p, a, 0.42), y = p[1]; b.rod([x0, y - 0.1, z0], [x0, y + 0.72, z0], 0.025, 0x9aa2a6).rod([x1, y - 0.1, z1], [x1, y + 0.72, z1], 0.025, 0x9aa2a6).rod([x0, y + 0.72, z0], [x1, y + 0.72, z1], 0.025, 0x9aa2a6).rod([x0, y + 0.35, z0], [x1, y + 0.35, z1], 0.018, 0x9aa2a6); }
      stojan = { x: p[3], z: p[4], u: R.u, v: R.v, n }; prek.push({ x: p[3], z: p[4], r: n * 0.4 + 0.5 }); }
  }
  { let p = null; for (let i = 0; i < 5 && !p; i++) p = daj('kos', -kraj * (R.B.L / 2 - 0.6 - i * 0.9), R.D - R.B.W / 2 + 0.45, 0.35, 1); if (p) { const c = [0x2f5a3c, 0x4a4f53, 0x2b4f86][R.h % 3]; b.rod([p[0], p[1] - 0.05, p[2]], [p[0], p[1] + 0.8, p[2]], 0.21, c, 10).rod([p[0], p[1] + 0.8, p[2]], [p[0], p[1] + 0.84, p[2]], 0.235, 0x25282a, 10); prek.push({ x: p[3], z: p[4], r: 0.6 }); } }
  // kvetináče po stranách vchodu
  for (const s of R.halt ? (R.n(7) < 0.45 ? [1] : []) : R.n(7) < 0.8 ? [-1, 1] : []) {
    const p = daj('kvetinac', s * Math.min(2.1, R.B.L / 4), R.D + R.B.W / 2 - 0.4, 0.6, 1); if (!p) continue; const drevo = R.n(8) < 0.4; b.box(p[0], p[1] + 0.2, p[2], 1.1, 0.5, 0.5, drevo ? 0x7d5a38 : 0xb4b0a6, ry).box(p[0], p[1] + 0.455, p[2], 0.98, 0.03, 0.38, 0x3a2b1e, ry); prek.push({ x: p[3], z: p[4], r: 0.9 });
    for (let i = 0; i < 16; i++) { const e = nah(R.h, 40 + i * 3 + s), f = nah(R.h, 41 + i * 3 + s * 7), [x, z] = ku(p, (i % 8 - 3.5) * 0.12 + (e - 0.5) * 0.06, i < 8 ? -0.09 : 0.09), v = 0.1 + f * 0.12; b.box(x, p[1] + 0.46 + v / 2, z, 0.12, v, 0.12, zima ? 0x4b5238 : e < 0.5 ? 0x3f6a2c : 0x51803a, e * 6, 0.2); if (!zima) b.box(x, p[1] + 0.48 + v, z, 0.075, 0.055, 0.075, KVETY[(R.h + (f < 0.35 ? 1 : 0)) % KVETY.length], f * 6, 0.35); } }
  // zábradlie medzi ulicou a koľajou: vedľa budovy ostáva prechod, končí pri ceste, dome a na konci zelene
  if (R.n(9) < (R.halt ? 0.45 : 0.75)) for (const s of [-1, 1]) {
    const B = [], typ = R.n(10) < 0.4, c = typ ? 0xd9d6cc : [0x3f6b4a, 0x8f979a, 0x35618f][R.h % 3]; for (let i = 0; i < 9; i++) { const [x, z] = R.bod(s * (R.A.L / 2 + 1.7 + i * 2), R.D * 0.35), y = Y(x, z); if (y === NIE || !volno(x, z, 0.6) || !zelen(x, z) || (B.length && (Math.abs(B[B.length - 1][1] - y) > 0.45 || !zelen(...[0, 1].map((k) => (B[B.length - 1][3 + k] + [x, z][k]) / 2))))) break; if (!je('zabradlie', x, y, z, 1, 1.1)) break; B.push([x - ox, y, z - oz, x, z]); }
    if (B.length < 3) continue; for (let i = 0; i < B.length; i++) { const p = B[i], n = B[i + 1], P = (q, h) => [q[0], q[1] + h, q[2]]; if (typ) b.box(p[0], p[1] + 0.45, p[2], 0.12, 1.1, 0.12, c, ry); else b.rod(P(p, -0.2), P(p, 1.02), 0.03, c); if (n) for (const h of typ ? [0.5, 0.9] : [0.12, 0.55, 1]) b.rod(P(p, h), P(n, h), typ ? 0.045 : 0.022, c, 5); }
  }
  return { prek, stojan };
}
