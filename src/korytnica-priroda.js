// Kúpele Korytnica: drevená kaplnka sv. Ondreja (1859) a stromy. Kreslí sa len s areálom kúpeľov, spúšťa ho kód areálu.
// Pôdorys kaplnky je z OpenStreetMap, výšky z laserového povrchu DMP 1.0 (© ÚGKK SR). Vzhľad podľa dnešnej fotografie, okná na bokoch a záver sú odhad. Na pohľadnici zo začiatku 20. storočia je z nenatretého dreva, kedy ju natreli, nevieme.
// Stromy: data/korytnica-stromy.json, vyrába tools/stromy-korytnica.py.
import * as THREE from 'three';
export const KAPLNKA = { lon: 192836600, lat: 488892120, smer: 27 };   // stred na mape × 1e7 a azimut priečelia
const F = { biela: 0xe8e6dc, biela2: 0xdfdcd1, tma: 0x3d2a22, dvere: 0x4a3127, okno: 0x20262a, strecha: 0x4b3a33, med: 0x7a4a3c, podhlad: 0x9a968a, kamen: 0x8d8a82 };

/** Jeden spojený model, x = šírka, z = dĺžka (priečelie na +z), y = 0 je podlaha. Základ ide 3 m pod zem, kaplnka stojí na svahu.
 *  Podľa fotografie: biele dosky (na priečelí šikmé), tmavohnedé hrany, predsadený štít s mriežkou, vežička na jeho hrane, zvonovitá medenohnedá strecha. */
export function kaplnka() {
  const P = [], C = [], c = new THREE.Color();
  const tri = (f, ...B) => { c.set(f); for (const b of B) { P.push(...b); C.push(c.r, c.g, c.b); } }, st = (f, a, b, d, e) => { tri(f, a, b, d); tri(f, a, d, e); }, obe = (f, a, b, d, e) => { st(f, a, b, d, e); st(f, e, d, b, a); };
  const kv = (f, x, y, z, w, h, l) => { const X = [x - w / 2, x + w / 2], Y = [y, y + h], Z = [z - l / 2, z + l / 2], q = (i, j, k) => [X[i], Y[j], Z[k]]; st(f, q(0, 0, 1), q(1, 0, 1), q(1, 1, 1), q(0, 1, 1)); st(f, q(1, 0, 0), q(0, 0, 0), q(0, 1, 0), q(1, 1, 0)); st(f, q(1, 0, 1), q(1, 0, 0), q(1, 1, 0), q(1, 1, 1)); st(f, q(0, 0, 0), q(0, 0, 1), q(0, 1, 1), q(0, 1, 0)); st(f, q(0, 1, 1), q(1, 1, 1), q(1, 1, 0), q(0, 1, 0)); st(f, q(0, 0, 0), q(1, 0, 0), q(1, 0, 1), q(0, 0, 1)); };
  const pol = (f, Q, z) => { for (let i = 1; i + 1 < Q.length; i++) tri(f, [...Q[0], z], [...Q[i], z], [...Q[i + 1], z]); };                       // plocha rovnobežná s priečelím
  const rez = (Q, a, b, d) => { const o = []; Q.forEach((p, i) => { const q = Q[(i + 1) % Q.length], u = a * p[0] + b * p[1] - d, v = a * q[0] + b * q[1] - d; if (u <= 0) o.push(p); if (u * v < 0) { const t = u / (u - v); o.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } }); return o; };
  const pruh = (f, Q, a, b, d, w, z) => { const o = rez(rez(Q, a, b, d + w), -a, -b, -d); if (o.length > 2) pol(f, o, z); };                     // pás a·x + b·y od d po d + w orezaný tvarom Q
  const S = 3.05, Z = 4.35, A = -2.65, V = 6.95, B = 3.95, sk = (V - 4) / B, Rs = V - sk * S, H = Z + 1.15, N = [[-S, Z], [S, Z], [S, A], [1.3, A - 2.3], [-1.3, A - 2.3], [-S, A]].reverse(); // loď a trojboký záver; Rs = výška steny pod strechou, H = predsadený štít
  N.forEach((a, i) => { const b = N[(i + 1) % N.length], k = 1.03; st(F.kamen, [b[0] * k, -3, b[1] * k], [a[0] * k, -3, a[1] * k], [a[0] * k, 0, a[1] * k], [b[0] * k, 0, b[1] * k]); if (i === N.length - 2) return; // priečelie zvlášť
    const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.42), m = (j, y) => [a[0] + (b[0] - a[0]) * j / n, y, a[1] + (b[1] - a[1]) * j / n]; for (let j = 0; j < n; j++) st(j % 2 ? F.biela : F.biela2, m(j + 1, 0), m(j, 0), m(j, Rs), m(j + 1, Rs)); });
  { const Q = [[-S, 0], [S, 0], [S, Rs], [2.75, 4.75], [-2.75, 4.75], [-S, Rs]], w = 0.4; pol(F.tma, [[-2.75, 4.75], [2.75, 4.75], [0, V - 0.05]], Z); for (let k = -8, i = 0; k < 11; k += w, i++) pruh(i % 2 ? F.biela : F.biela2, Q, 1, 1, k, w, Z); }
  for (const [x, z] of N) kv(F.tma, x, 0, z, 0.26, Rs - 0.12, 0.26);                             // rohové stĺpy
  for (const s of [1, -1]) kv(F.tma, s * (S + 0.03), Rs - 0.38, (Z + A) / 2, 0.06, 0.3, Z - A);
  { const y = V - sk * B, z2 = A - 3.2, e = [0, V, A]; for (const s of [1, -1]) { const p = [[s * B, y, H], [s * B, y, A], e, [0, V, H]]; s > 0 ? st(F.strecha, ...p) : st(F.strecha, ...p.slice().reverse()); const q = p.map((v) => [v[0], v[1] - 0.08, v[2]]); s > 0 ? st(F.podhlad, ...q.reverse()) : st(F.podhlad, ...q); }
    const K = [[B, y, A], [1.7, y, z2], [-1.7, y, z2], [-B, y, A]]; for (let i = 0; i < 3; i++) { tri(F.strecha, K[i], K[i + 1], e); tri(F.podhlad, K[i + 1], K[i], e); }
    for (const s of [1, -1]) obe(F.tma, [s * (B + 0.05), y - 0.26, H + 0.01], [s * (B + 0.05), y + 0.03, H + 0.01], [0, V + 0.05, H + 0.01], [0, V - 0.26, H + 0.01]); }           // tmavé lemy
  { const y = 4.95, x = (V - 0.2 - y) / sk; kv(F.tma, 0, y - 0.2, H - 0.02, 2 * x + 0.5, 0.2, 0.16); for (const s of [1, -1]) { const Q = s > 0 ? [[0.62, y], [x, y], [0.62, V - 0.2 - sk * 0.62]] : [[-x, y], [-0.62, y], [-0.62, V - 0.2 - sk * 0.62]]; for (let k = -8; k < 12; k += 0.36) for (const z of [H, H - 0.03]) { pruh(F.biela, Q, 0.7071, 0.7071, k, 0.15, z); pruh(F.biela, Q, -0.7071, 0.7071, k, 0.15, z); } } // mriežka v štíte
    for (const s of [1, -1]) for (const [x1, h] of [[1.9, 4.8], [2.95, V - sk * 3.1 - 0.12]]) obe(F.tma, [s * x1, h - 1.1, Z + 0.05], [s * (x1 + 0.14), h - 1.1, Z + 0.05], [s * (x1 + 0.14), h, H - 0.05], [s * x1, h, H - 0.05]); // vzpery
    const T0 = [[-0.6, y - 0.2, H - 0.6], [0.6, y - 0.2, H - 0.6], [0.6, y - 0.2, H + 0.05], [-0.6, y - 0.2, H + 0.05]], hr = [0, 3.75, Z + 0.35]; T0.forEach((a, i) => { const b = T0[(i + 1) % 4]; tri(i === 2 ? F.tma : F.biela2, a, b, hr); tri(i === 2 ? F.tma : F.biela2, b, a, hr); }); } // ihlan pod vežičkou
  const hrot = (x, z, ux, uz) => { const nx = uz, nz = -ux, q = (u, y, o) => [x + ux * u + nx * o, y, z + uz * u + nz * o]; return (r, y0, y1, h, o, f) => { st(f, q(r, y0, o), q(-r, y0, o), q(-r, y1, o), q(r, y1, o)); const L = [[r, y1], [r * 0.72, y1 + h * 0.55], [0, y1 + h], [-r * 0.72, y1 + h * 0.55], [-r, y1]]; for (let i = 1; i < 4; i++) tri(f, q(...L[0], o), q(...L[i + 1], o), q(...L[i], o)); }; }; // lomený oblúk
  for (const s of [1, -1]) for (const z of [2.7, 0.6, -1.5]) { const o = hrot(s * S, z, 0, s); o(0.46, 1.1, 2.5, 0.75, 0.03, F.tma); o(0.33, 1.23, 2.5, 0.55, 0.05, F.okno); }
  { const z = Z + 0.04; kv(F.tma, 0, 2.72, z + 0.04, 2.35, 0.16, 0.2); for (const s of [1, -1]) kv(F.tma, s * 1.02, 0, z, 0.18, 2.75, 0.12); kv(F.biela, 0, 0, z - 0.03, 1.9, 2.72, 0.06); const o = hrot(0, z + 0.02, -1, 0); o(0.86, 0, 1.75, 0.62, 0.02, F.dvere); for (const s of [1, -1]) { kv(F.biela, s * 0.4, 0.35, z + 0.04, 0.32, 1.35, 0.03); kv(F.biela, s * 0.4, 1.85, z + 0.04, 0.42, 0.14, 0.03); } }
  for (const [i, w] of [[0, 2.6], [1, 2.2]]) kv(F.kamen, 0, -0.5 - (1 - i) * 0.17, Z + 0.7 - i * 0.35, w, 0.5, 0.7);        // schody
  const T = H - 0.56, W = 0.55, y0 = 4.75, y1 = 8.75; kv(F.biela, 0, y0, T, W * 2, y1 - y0, W * 2); for (const a of [1, -1]) for (const b of [1, -1]) kv(F.tma, a * W, y0, T + b * W, 0.15, y1 - y0, 0.15); // vežička
  for (const [x, z, a, b] of [[0, T + W, -1, 0], [0, T - W, 1, 0], [W, T, 0, 1], [-W, T, 0, -1]]) { const o = hrot(x, z, a, b); o(0.15, 7.05, 7.65, 0.4, 0.04, F.okno); o(0.07, 6.42, 6.5, 0.08, 0.04, F.okno); }
  kv(F.tma, 0, 5.05, T + W + 0.02, W * 2, 0.5, 0.05); kv(F.tma, 0, y1 - 0.12, T, W * 2 + 0.3, 0.14, W * 2 + 0.3);
  { const L = [[0.92, 0], [0.62, 0.3], [0.4, 0.85], [0.23, 1.5], [0.07, 2.2]], Q = [[1, 1], [1, -1], [-1, -1], [-1, 1]], p = (q, [u, h]) => [q[0] * u, y1 + h, T + q[1] * u]; Q.forEach((a, i) => { const b = Q[(i + 1) % 4]; for (let k = 0; k < 4; k++) st(F.med, p(a, L[k]), p(b, L[k]), p(b, L[k + 1]), p(a, L[k + 1])); }); obe(F.tma, ...Q.map((q) => p(q, L[0]))); // zvonovitá strecha
    kv(F.podhlad, 0, y1 + 2.15, T, 0.08, 0.85, 0.08); kv(F.podhlad, 0, y1 + 2.6, T, 0.5, 0.08, 0.08); }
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
