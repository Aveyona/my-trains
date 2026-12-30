// Kúpele Korytnica: drevená kaplnka sv. Ondreja (1859) a stromy. Kreslí sa len s areálom kúpeľov, spúšťa ho kód areálu.
// Pôdorys kaplnky je z OpenStreetMap, výšky z laserového povrchu DMP 1.0 (© ÚGKK SR). Odhad: rozdelenie okien, dverí a drobné ozdoby.
// Stromy: data/korytnica-stromy.json, vyrába tools/stromy-korytnica.py.
import * as THREE from 'three';
export const KAPLNKA = { lon: 192836600, lat: 488892120, smer: 27 };   // stred na mape × 1e7 a azimut priečelia
const F = { stena: 0x9a6b3f, stena2: 0x8f623a, tma: 0x5b3a22, biela: 0xe9e2d0, okno: 0x2c3a44, strecha: 0x6b4a35, kamen: 0x8d8a82, zlato: 0xc9a544 };

/** Jeden spojený model, x = šírka, z = dĺžka (priečelie na +z), y = 0 je podlaha. Základ ide 3 m pod zem, kaplnka stojí na svahu. */
export function kaplnka() {
  const P = [], C = [], c = new THREE.Color();
  const tri = (f, ...B) => { c.set(f); for (const b of B) { P.push(...b); C.push(c.r, c.g, c.b); } }, st = (f, a, b, d, e) => { tri(f, a, b, d); tri(f, a, d, e); };
  const kv = (f, x, y, z, w, h, l) => { const X = [x - w / 2, x + w / 2], Y = [y, y + h], Z = [z - l / 2, z + l / 2], q = (i, j, k) => [X[i], Y[j], Z[k]]; st(f, q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)); st(f, q(1, 0, 0), q(0, 0, 0), q(0, 1, 0), q(1, 1, 0)); st(f, q(1, 0, 1), q(1, 0, 0), q(1, 1, 0), q(1, 1, 1)); st(f, q(0, 0, 0), q(0, 0, 1), q(0, 1, 1), q(0, 1, 0)); st(f, q(0, 1, 1), q(1, 1, 1), q(1, 1, 0), q(0, 1, 0)); };
  const S = 3.05, Z = 4.35, A = -2.65, R = 4.4, V = 7.2, N = [[-S, Z], [S, Z], [S, A], [1.3, A - 2.3], [-1.3, A - 2.3], [-S, A]].reverse(); // loď a trojboký záver, v smere vonkajších strán
  const pas = (y0, y1, k, f) => N.forEach((a, i) => { const b = N[(i + 1) % N.length], m = (p, y) => [p[0] * k, y, p[1] * k]; st(f, m(b, y0), m(a, y0), m(a, y1), m(b, y1)); });
  pas(-3, 0, 1.03, F.kamen); pas(R - 0.55, R - 0.33, 1.012, F.biela);
  N.forEach((a, i) => { const b = N[(i + 1) % N.length], n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.38), m = (k, y) => [a[0] + (b[0] - a[0]) * k / n, y, a[1] + (b[1] - a[1]) * k / n]; for (let k = 0; k < n; k++) st(k % 2 ? F.stena : F.stena2, m(k + 1, 0), m(k, 0), m(k, R), m(k + 1, R)); }); // zvislé dosky pas(0, 0.25, 1.015, F.tma);
  tri(F.stena, [-S, R, Z], [S, R, Z], [0, V, Z]);                                               // štít
  { const d = 0.35, x = S + d, y = R - d * (V - R) / S, z = Z + d, e = [0, V, A]; for (const s of [1, -1]) { const p = [[s * x, y, z], [s * x, y, A], [0, V, A], [0, V, z]]; s > 0 ? st(F.strecha, ...p) : st(F.strecha, ...p.reverse()); }
    const z2 = A - 2.3 - d, K = [[x, y, A], [1.45, y, z2], [-1.45, y, z2], [-x, y, A]]; for (let i = 0; i < 3; i++) tri(F.strecha, K[i], K[i + 1], e); 
    for (const s of [1, -1]) { const a = [s * x, y - 0.22, z + 0.02], b = [s * x, y + 0.02, z + 0.02], g = [0, V + 0.03, z + 0.02], h = [0, V - 0.24, z + 0.02]; s > 0 ? st(F.biela, a, b, g, h) : st(F.biela, h, g, b, a); } }  // biele lemy štítu
  const okno = (x, z, ux, uz) => { const nx = uz, nz = -ux, q = (u, y, o) => [x + ux * u + nx * o, y, z + uz * u + nz * o], obl = (r, y0, y1, o, f) => { st(f, q(r, y0, o), q(-r, y0, o), q(-r, y1, o), q(r, y1, o)); for (let i = 0; i < 6; i++) { const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6; tri(f, q(0, y1, o), q(r * Math.cos(b), y1 + r * Math.sin(b), o), q(r * Math.cos(a), y1 + r * Math.sin(a), o)); } }; return obl; };
  for (const s of [1, -1]) for (const z of [2.6, 0.3, -1.6]) { const o = okno(s * S, z, 0, s); o(0.5, 1.35, 2.75, 0.03, F.biela); o(0.38, 1.47, 2.75, 0.05, F.okno); }
  { const o = okno(0, Z, -1, 0); o(0.85, 0, 2.25, 0.04, F.biela); o(0.7, 0, 2.25, 0.06, F.tma); const k = okno(0, Z, -1, 0); k(0.4, 4.3, 4.6, 0.04, F.biela); k(0.28, 4.4, 4.6, 0.06, F.okno); }
  kv(F.tma, 0, 3.3, Z + 0.1, 0.07, 0.85, 0.05); kv(F.tma, 0, 3.8, Z + 0.1, 0.45, 0.07, 0.05);                              // kríž nad vchodom
  for (const [i, w] of [[0, 2.6], [1, 2.2]]) kv(F.kamen, 0, -0.5 - (1 - i) * 0.17, Z + 0.7 - i * 0.35, w, 0.33 + 0.17, 0.7); // schody
  const T = Z - 0.95, W = 0.82; kv(F.stena, 0, V - 1.3, T, W * 2, 3, W * 2); kv(F.biela, 0, V + 1.62, T, W * 2 + 0.22, 0.16, W * 2 + 0.22); // vežička
  for (const [x, z, a, b] of [[0, T + W, -1, 0], [0, T - W, 1, 0], [W, T, 0, 1], [-W, T, 0, -1]]) { const o = okno(x, z, a, b); o(0.36, V + 0.35, V + 1, 0.03, F.biela); o(0.27, V + 0.42, V + 1, 0.05, F.tma); }
  { const y = V + 1.75, w = W + 0.22, k = 0.36, Q = [[w, w], [w, -w], [-w, -w], [-w, w]], p = (q, u, h) => [q[0] * u, y + h, T + q[1] * u]; Q.forEach((a, i) => { const b = Q[(i + 1) % 4]; st(F.strecha, p(a, 1, 0), p(b, 1, 0), p(b, k, 0.85), p(a, k, 0.85)); tri(F.strecha, p(a, k, 0.85), p(b, k, 0.85), [0, y + 2.5, T]); }); kv(F.zlato, 0, y + 2.4, T, 0.06, 0.75, 0.06); kv(F.zlato, 0, y + 2.8, T, 0.42, 0.06, 0.06); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; m.name = 'kaplnka sv. Ondreja'; return m;
}

/** Postaví kaplnku na miesto. xy = prevod súradníc mapy × 1e7 na metre hry, zem( x, z ) = výška terénu. */
export function postavKaplnku(xy, zem) {
  const m = kaplnka(), [x, z] = xy([KAPLNKA.lon, KAPLNKA.lat]), [sx, sz] = xy([KAPLNKA.lon, KAPLNKA.lat + 1000]), sever = Math.atan2(sx - x, sz - z);
  m.rotation.y = sever - KAPLNKA.smer * Math.PI / 180; const s = Math.sin(m.rotation.y), k = Math.cos(m.rotation.y); m.position.set(x, zem(x + s * 5.2, z + k * 5.2) + 0.3, z); return m; // podlaha podľa zeme pred vchodom
}

/** Zapíše stromy kúpeľov do výsadby krajiny. D = data/korytnica-stromy.json. Volať pred stavbou krajiny, land.sadene a land.vysadba čistí Okolie.reset(). */
export function pridajStromy(land, xy, D) {
  const T = land.trees.types, IH = [0, 1, 0, 19], LI = [3, 2, 3, 18]; // smreky a horský smrek; javor, jaseň a lipa
  (land.sadene ||= []).push(...D.v.map((P) => P.map(xy)));
  (land.vysadba ||= []).push(...D.s.map(([a, b, i, h]) => { const t = (i ? IH : LI)[(a * 7 + b) % 4]; return [...xy([a, b]), t, Math.max(0.5, Math.min(2, h / 10 / T[t].H))]; }));
}
