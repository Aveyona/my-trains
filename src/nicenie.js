// Poškodenie vlakov: pokrčené skrine, rozbité okná, sadze, iskry a odhodené plechy po náraze aj po zásahu kanónom.
// Tvar mení len na kópii siete a dá sa vrátiť. Výsledok závisí len od záznamu nehody, takže ho každý hráč vidí rovnaký.
import * as THREE from 'three';
import { vykolaj, vyboc } from './havarie.js';
import { zlozRohy } from './narazniky.js';

const JEDNO = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches; // telefón a tablet
const sum0 = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); }, hl = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
/** hladký šum −1 až 1 */
const sum = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), f = hl(x - i), g = hl(y - j), q = (a, b) => sum0(i + a, j + b, s); return ((q(0, 0) * (1 - f) + q(1, 0) * f) * (1 - g) + (q(0, 1) * (1 - f) + q(1, 1) * f) * g) * 2 - 1; };
export const ZNICENE = 2.4; // súčet síl zásahov do jedného vozidla, pri ktorom je vlak zničený (rovnako ráta includes/nicenie.php)
const DOSAH = 1.7; // metre okolo zásahu, kde sa plech prehne
/** celé číslo z miesta nehody, pre všetkých hráčov rovnaké */
export const seme = (h) => Math.abs(Math.round((h.x || 0) * 1e5) * 31 + Math.round((h.y || 0) * 1e5)) % 9973;
/** sila nárazu pre jeden vlak podľa hmotnosti: ľahší si odnesie viac */
export const podlaHmotnosti = (vr, moja, jeho) => Math.max(0.3, Math.min(1, 0.2 + vr * Math.max(0.5, Math.min(1.5, 2 * jeho / Math.max(1, moja + jeho))) / 22));

/** ako veľmi sa v bode (x, y, z) skrine poškodí plech */
const vaha = (z, o) => Math.max(o.a && hl(1 - (o.l - z * o.k) / o.za), o.b && hl(1 - (o.l + z * o.k) / o.zb));
const p3 = [0, 0, 0], CAS = performance.now.bind(performance); // skutočný čas, skúšky hodiny hry posúvajú umelo
/** posunie bod p (v súradniciach skrine); vráti { w = váha, c = začiernenie } cez W */
const W = { w: 0, c: 0 };
function prehni(p, o) {
  let [x, y, z] = p, w = 0, c = 0; const s = o.s;
  for (const [q, zona, kon] of [[o.a, o.za, o.k], [o.b, o.zb, -o.k]]) if (q) {
    const u = hl(1 - (o.l - z * kon) / zona); if (u < 0.004) continue; const n1 = sum(x * 1.3 + 4, y * 1.2, s + kon), n2 = sum(z * 1.7, y * 1.4 + 7, s + 3 * kon), n3 = sum(z * 1.9 + 5, x * 1.3, s + 5), vr = 0.55 + 0.45 * hl((2.9 - y) / 2.2);
    const zah = Math.sin(z * 5.2 + n1 * 2.2) * Math.min(1, u * 1.6), bok = 0.4 + 0.6 * hl((x * (sum0(s, 2, 3) > 0.5 ? 1 : -1) + 1.7) / 3), n4 = sum(z * 4.1 + x, y * 3.7, s + 17), n5 = sum(y * 3.9 + 3, z * 3.6 + x * 2, s + 23); // záhyby plechu, jeden bok vždy horšie
    z -= kon * u * q * (u * zona * 0.5 * vr * bok * (0.8 + 0.9 * n1) + 0.16 * n5); x += u * q * (0.55 * n2 + 0.2 * n4 + Math.sign(x) * (0.2 * zah + 0.3 * n3 - 0.12)); y += u * q * (0.34 * n3 + 0.16 * n5 + (y > 1.6 ? (y - 1.6) * (0.2 * zah - 0.42 * u * bok) : 0)); w = Math.max(w, u * q); c = Math.max(c, Math.min(0.94, u * q * (0.85 + 1.1 * n2 + 0.7 * n4)));
  }
  for (const h of o.zas) { const dx = x - h[0], dy = y - h[1], dz = z - h[2], d = Math.hypot(dx, dy, dz); if (d >= DOSAH) continue; const u = hl(1 - d / DOSAH), n = sum(dz * 2.6, dy * 2.6, s + 11); x += h[3] * u * h[6] * (0.55 + 0.25 * n); y += h[4] * u * h[6] * 0.3 + u * n * 0.07; z += h[5] * u * h[6] * (0.55 + 0.25 * n); w = Math.max(w, u); c = Math.max(c, hl(1.55 - d / DOSAH * 1.55 + 0.25 * n)); }
  p[0] = x; p[1] = y; p[2] = z; W.w = w; W.c = Math.max(0, Math.min(0.96, c)); return W;
}
/** je bod v časti skrine, ktorá sa bude krčiť? */
const vZone = (x, y, z, o) => vaha(z, o) > 0.004 || o.zas.some((h) => (x - h[0]) ** 2 + (y - h[1]) ** 2 + (z - h[2]) ** 2 < DOSAH * DOSAH);

/** nová sieť s prehnutým plechom, skladá sa po kúskoch (generátor). M = poloha siete v skrini, o = poškodenie, dl = najdlhšia hrana (0 = plechy sa nedelia), sklo = okná sa rozbijú. Vráti null, keď sa siete nič netýka. */
function* tvar(g0, M, o, dl, sklo) {
  const p0 = g0.attributes.position, ix = g0.index, vse = ix ? ix.count : p0.count, od = Math.max(0, g0.drawRange.start), po = Math.min(vse, od + g0.drawRange.count), J = M.clone().invert(), nz = M.determinant() < 0 ? -1 : 1, v = new THREE.Vector3(), nn = g0.attributes.normal;
  const A = Object.entries(g0.attributes).filter(([k]) => k !== 'position' && k !== 'normal'), S = 6 + A.reduce((n, [, a]) => n + a.itemSize, 0), N3 = new THREE.Matrix3().getNormalMatrix(M), V = new Array(p0.count), X = new Float32Array(p0.count * 3), Z = new Uint8Array(p0.count);
  let zm = 0; for (let i = 0; i < p0.count; i++) { v.fromBufferAttribute(p0, i).applyMatrix4(M); X[i * 3] = v.x; X[i * 3 + 1] = v.y; X[i * 3 + 2] = v.z; if (vZone(v.x, v.y, v.z, o)) Z[i] = 1; if (!(i & 1023)) yield; }
  const bod = (i) => { if (V[i]) return V[i]; const q = new Float64Array(S); q[0] = X[i * 3]; q[1] = X[i * 3 + 1]; q[2] = X[i * 3 + 2]; if (nn) { v.fromBufferAttribute(nn, i).applyMatrix3(N3).normalize(); q[3] = v.x; q[4] = v.y; q[5] = v.z; } let k = 6; for (const [, a] of A) for (let j = 0; j < a.itemSize; j++) q[k++] = a.array[i * a.itemSize + j]; return (V[i] = q); };
  const VON = [], CELE = [], stred = (a, b) => { const q = new Float64Array(S); for (let i = 0; i < S; i++) q[i] = (a[i] + b[i]) / 2; return q; }, zona = (q) => vZone(q[0], q[1], q[2], o), dl2 = dl * dl;
  // hranu delia oba susedné trojuholníky rovnako, lebo rozhoduje len ona sama; medzi plechmi preto nevznikne škára
  const dlha = (a, b) => dl && (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2 > dl2 && (zona(a) || zona(b) || vZone((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, o));
  const tri = (a, b, c, h) => {
    const ab = h && dlha(a, b), bc = h && dlha(b, c), ca = h && dlha(c, a); if (!ab && !bc && !ca) { if (!sklo && diera(a, b, c)) zm = 1; else VON.push(a, b, c); return; } const x = ab && stred(a, b), y = bc && stred(b, c), z = ca && stred(c, a); h--;
    if (ab && bc && ca) { tri(a, x, z, h); tri(x, b, y, h); tri(z, y, c, h); tri(x, y, z, h); } else if (ab && bc) { tri(x, b, y, h); tri(a, x, y, h); tri(a, y, c, h); } else if (bc && ca) { tri(y, c, z, h); tri(b, y, z, h); tri(b, z, a, h); } else if (ca && ab) { tri(z, a, x, h); tri(c, z, x, h); tri(c, x, b, h); } else if (ab) { tri(a, x, c, h); tri(x, b, c, h); } else if (bc) { tri(b, y, a, h); tri(y, c, a, h); } else { tri(c, z, b, h); tri(z, a, b, h); }
  };
  /** roztrhnutý plech: v najhoršej časti chýbajú celé kusy */
  const diera = (a, b, c) => { const z = (a[2] + b[2] + c[2]) / 3, w = vaha(z, o) * o.q; return w > 0.42 && sum((a[0] + b[0] + c[0]) * 0.8 + z * 1.3, (a[1] + b[1] + c[1]) * 0.75 + z, o.s + 31) > 1.02 - w * 0.75; };
  for (let i = od, n = 0; i + 2 < po; i += 3) {
    if (!(n++ & 63)) yield; const a = ix ? ix.getX(i) : i, b = ix ? ix.getX(i + 1) : i + 1, c = ix ? ix.getX(i + 2) : i + 2, y = (X[a * 3 + 1] + X[b * 3 + 1] + X[c * 3 + 1]) / 3, z = (X[a * 3 + 2] + X[b * 3 + 2] + X[c * 3 + 2]) / 3, x = (X[a * 3] + X[b * 3] + X[c * 3]) / 3;
    if (sklo) { const w = Math.max(vaha(z, o) * o.q, o.zas.some((h) => Math.hypot(x - h[0], y - h[1], z - h[2]) < DOSAH * 1.5) ? 1 : 0, o.lezi ? 0.45 : 0); if (w > 0.03 && sum0(Math.floor(z / 1.15), x > 0 ? 1 : 0, o.s) < 0.2 + w * 1.6) { zm = 1; continue; } }
    // ďaleko od poškodenia ostane trojuholník, aký bol; dlhý plech môže zónu pretínať aj bez vrcholu v nej
    if (Z[a] || Z[b] || Z[c]) tri(bod(a), bod(b), bod(c), 6); else { let d = 0; if (dl && o.zas.length) { const A3 = bod(a), B3 = bod(b), C3b = bod(c); d = dlha(A3, B3) || dlha(B3, C3b) || dlha(C3b, A3); if (d) tri(A3, B3, C3b, 6); } if (!d) CELE.push(a, b, c); }
  }
  if (!VON.length && !zm) return null;
  const n1 = CELE.length, n = n1 + VON.length, P = new Float32Array(n * 3), Q = new Float32Array(n * 3), g = new THREE.BufferGeometry(), out = A.map(([k, a]) => [k, a, new a.array.constructor(n * a.itemSize)]), H = new Map(), J3 = new THREE.Matrix3().getNormalMatrix(J), a1 = new THREE.Vector3(), a2 = new THREE.Vector3(), a3 = new THREE.Vector3(); let farba = -1, kk = 6; A.forEach(([k, a]) => { if (k === 'color') farba = kk; kk += a.itemSize; });
  for (let i = 0; i < n1; i++) { const q = CELE[i]; v.fromBufferAttribute(p0, q).toArray(P, i * 3); if (nn) v.fromBufferAttribute(nn, q).toArray(Q, i * 3); for (const [, a, F] of out) for (let j = 0, z = a.itemSize; j < z; j++) F[i * z + j] = a.array[q * z + j]; if (!(i & 1023)) yield; }
  for (let i = 0; i < VON.length; i += 3) {
    if (i % 192 === 0) yield; let hybe = 0; const T = [0, 1, 2].map((j) => { const q = VON[i + j]; let r = H.get(q); if (!r) { p3[0] = q[0]; p3[1] = q[1]; p3[2] = q[2]; const m = prehni(p3, o); r = { p: [p3[0], p3[1], p3[2]], w: m.w, c: m.c }; H.set(q, r); } if (r.w > 0.02) hybe = 1; return [q, r]; }); if (hybe) zm = 1;
    a1.fromArray(T[0][1].p); a2.fromArray(T[1][1].p); a3.fromArray(T[2][1].p); let nx = 0, ny = 0, nzz = 0; if (hybe) { a2.sub(a1); a3.sub(a1); a2.cross(a3).normalize(); const q = T[0][0], s = nn ? Math.sign(a2.x * q[3] + a2.y * q[4] + a2.z * q[5]) || 1 : nz; nx = a2.x * s; ny = a2.y * s; nzz = a2.z * s; }
    T.forEach(([q, r], j) => {
      const u0 = n1 + i + j, e = u0 * 3; v.fromArray(r.p).applyMatrix4(J).toArray(P, e); if (hybe) v.set(nx, ny, nzz).lerp(a3.set(q[3], q[4], q[5]), 0.3); else v.set(q[3], q[4], q[5]); v.applyMatrix3(J3).normalize().toArray(Q, e);
      let k = 6; for (const [, a, F] of out) { for (let u = 0; u < a.itemSize; u++) F[u0 * a.itemSize + u] = q[k + u] * (k === farba && u < 3 ? 1 - r.c : 1); k += a.itemSize; }
    });
  }
  if (!zm) return null; g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(Q, 3)); for (const [k, a, F] of out) g.setAttribute(k, new THREE.BufferAttribute(F, a.itemSize, a.normalized)); g.computeBoundingSphere(); g.userData = { ...g0.userData, hned: 1 }; return g;
}

const I4 = new THREE.Matrix4();
/** vráti skrini pôvodný tvar */
export function oprav(G) {
  const u = G.userData.nic; if (!u) return; zlozRohy(G); for (const [m, g0, g] of u.S) { if (m.geometry === g) m.geometry = g0; g.dispose(); } for (const m of u.skry) m.visible = true; for (const [m, x] of u.nal) m.visible = x; delete G.userData.nic;
}
/** poškodí skriňu G; o = { l = polovica dĺžky, k = ktorým koncom narazila, a, b = sila na oboch koncoch, zas = zásahy, s = semeno }. Generátor: nový tvar sa ukáže, až keď je celý hotový. */
export function* pokrc(G, o, dl) {
  zlozRohy(G); const stare = G.userData.nic, POV = new Map(stare ? stare.S.map((q) => [q[0], q[1]]) : []), S = [], nal = [], T = [];
  const chod = (m, M) => { for (const c of m.children) { c.updateMatrix(); const N = new THREE.Matrix4().multiplyMatrices(M, c.matrix); if (c.isMesh && !c.isInstancedMesh && !c.userData.roh && c.geometry && c.geometry.attributes.position) T.push([c, N, POV.get(c) || c.geometry]); chod(c, N); } }; chod(G, I4);
  for (const [m, M, g0] of T) {
    const A = g0.attributes; if (Array.isArray(m.material) || m.isSkinnedMesh || Object.values(A).some((a) => a.isInterleavedBufferAttribute || a.isInstancedBufferAttribute)) continue; if (!g0.boundingBox) g0.computeBoundingBox(); const B = g0.boundingBox.clone().applyMatrix4(M); if (B.isEmpty()) continue; const sklo = m.material.transparent;
    if (!(vaha(B.min.z, o) > 0.004 || vaha(B.max.z, o) > 0.004 || (sklo && o.lezi) || o.zas.some((h) => B.distanceToPoint(new THREE.Vector3(h[0], h[1], h[2])) < DOSAH * (sklo ? 1.5 : 1)))) continue;
    // malé nálepky a nápisy na pokrčenom mieste zmiznú, na prehnutom plechu by viseli vo vzduchu
    if (m.userData.nalepka || (m.material.map && A.position.count <= 8)) { const c = B.getCenter(new THREE.Vector3()); if (vZone(c.x, c.y, c.z, o)) nal.push(m); continue; }
    const g = yield* tvar(g0, M, o, dl, sklo); if (g) S.push([m, g0, g]);
  }
  oprav(G); const u = (G.userData.nic = { kl: o.kl, S, skry: [], nal: nal.map((m) => [m, m.visible]) }); zlozRohy(G); for (const m of nal) m.visible = false; for (const [m, , g] of S) m.geometry = g; return u;
}

const M4 = new THREE.Matrix4(), QT = new THREE.Quaternion(), EU = new THREE.Euler(), V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), C3 = new THREE.Color();
let PLECH = null; function plech() { // pokrútený kus plechu asi 1 × 1 m
  if (PLECH) return PLECH; const g = new THREE.PlaneGeometry(1, 1, 3, 3), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x * (0.8 + 0.3 * sum0(i, 1, 2)), 0.16 * sum(x * 3, y * 3, 4) + 0.12 * x * x, y * (0.8 + 0.3 * sum0(i, 3, 2))); } const h = g.toNonIndexed(); h.computeVertexNormals(); return (PLECH = h);
}
const FARBY = [0x9a9fa3, 0x2a2d30, 0x7d3a2a, 0x54585c, 0xb9bec2];

/** Iskry (jedna sieť bodov) a odhodené plechy (jedna sieť na nehodu). */
class Efekty {
  constructor(scene, slabe) { this.scene = scene; this.slabe = slabe; this.U = new Map(); this.zive = 0; }
  iskry(p, sm, sila, n = 1) {
    if (this.slabe() && n < 1) return; if (!this.I) { const N = (this.N = JEDNO ? 70 : 320), g = new THREE.BufferGeometry(); this.P = new Float32Array(N * 3); this.F = new Float32Array(N * 3); this.R = new Float32Array(N * 3); this.T = new Float32Array(N); this.Z = new Float32Array(N).fill(1); g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.F, 3)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9); this.I = new THREE.Points(g, new THREE.PointsMaterial({ size: 0.13, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); this.I.frustumCulled = false; this.i = 0; this.scene.add(this.I); }
    const k = Math.round((this.slabe() ? 12 : 44) * n * (0.4 + sila)); for (let j = 0; j < k; j++) { const i = this.i++ % this.N, a = Math.random() * 6.28, r = Math.random() * 5 * (0.4 + sila); this.P.set([p.x, p.y, p.z], i * 3); this.R.set([sm.x * (2 + Math.random() * 9 * sila) + Math.cos(a) * r, sm.y * 4 + 1 + Math.random() * 6 * sila, sm.z * (2 + Math.random() * 9 * sila) + Math.sin(a) * r], i * 3); this.T[i] = 0; this.Z[i] = 0.35 + Math.random() * 0.9; } this.zive = 1.4;
  }
  /** plechy odletia od miesta p; seme = rovnaké pre všetkých, t = koľko sekúnd už letia; farby = nátery vlaku */
  plechy(kl, p, sm, sila, s, t, farby) {
    if (this.U.has(kl)) return; const n = Math.round((this.slabe() ? 9 : 34) * (0.35 + sila)), m = new THREE.InstancedMesh(plech(), this.mat || (this.mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide })), n), L = []; m.castShadow = !this.slabe(); m.frustumCulled = false; const F = [...farby, ...FARBY], r = (i, j) => sum0(i, j, s);
    for (let i = 0; i < n; i++) { const a = r(i, 1) * 6.28, v = (1.5 + r(i, 2) * 6.5) * (0.4 + sila * 0.8), vy = 2 + r(i, 3) * 6 * (0.3 + sila), y0 = 0.6 + r(i, 4) * 2, dol = y0 + 0.28, tl = (vy + Math.sqrt(vy * vy + 19.62 * dol)) / 9.81, w = 0.2 + r(i, 5) ** 2 * 1.5; L.push({ v: [Math.cos(a) * v + sm.x * v * 0.7, vy, Math.sin(a) * v + sm.z * v * 0.7], y0, tl, o: [r(i, 6) * 9 - 4.5, r(i, 7) * 8 - 4, r(i, 8) * 9 - 4.5], f: r(i, 9) * 6.28, s: [w, 0.5 + w * 0.5, 0.15 + r(i, 10) * 1.1] }); m.setColorAt(i, C3.set(F[Math.floor(r(i, 11) * F.length)])); }
    m.position.copy(p); this.scene.add(m); const u = { m, L, t, stoji: 0 }; this.U.set(kl, u); this.poloz(u);
  }
  poloz(u) { let zije = 0; u.L.forEach((q, i) => { const t = Math.min(u.t, q.tl), lezi = u.t >= q.tl; if (!lezi) zije = 1; EU.set(lezi ? 0.12 * Math.sin(q.f * 3) : q.o[0] * t, q.f + q.o[1] * t, lezi ? 0.12 * Math.cos(q.f * 5) : q.o[2] * t); V1.set(q.v[0] * t, q.y0 + q.v[1] * t - 4.905 * t * t, q.v[2] * t); u.m.setMatrixAt(i, M4.compose(V1, QT.setFromEuler(EU), V2.fromArray(q.s))); }); u.m.instanceMatrix.needsUpdate = true; u.stoji = !zije; }
  prec(kl) { const u = this.U.get(kl); if (!u) return; this.scene.remove(u.m); u.m.dispose(); this.U.delete(kl); }
  krok(dt) {
    for (const u of this.U.values()) if (!u.stoji) { u.t += dt; this.poloz(u); }
    if (this.I) { this.I.visible = this.zive > 0; if (this.zive > 0) { this.zive -= dt; const { P, R, F, T, Z } = this; for (let i = 0; i < this.N; i++) { T[i] += dt; const j = i * 3, k = Math.max(0, 1 - T[i] / Z[i]); if (k) { R[j + 1] -= 9.81 * dt; for (let q = 0; q < 3; q++) P[j + q] += R[j + q] * dt; } F[j] = k * 1.2; F[j + 1] = k * k * 0.85; F[j + 2] = k * k * k * 0.4; } this.I.geometry.attributes.position.needsUpdate = this.I.geometry.attributes.color.needsUpdate = true; } }
  }
}

/** vozidlá vlaku od čela: O = telesá, ktoré sa hýbu spolu, l = polovica dĺžky, d = poradie (0 = rušeň, 1 a viac = vozne) */
export function vozidla(L, V) {
  const s = (V && V.loko) || L.spec || { len: 17 }, U = []; if (L && L.body && L.bogies.length) { const r = { G: L.body, O: [L.body, L.head, ...L.bogies], l: s.len / 2, d: 0 }, p = L.par; if (p && p.body && p.bogies && p.bogies.length === 2 && !L.mod && !(p.stred && [p.stred].flat().length)) { const q = { G: p.body, O: [p.body, ...p.bogies], l: s.len / 2, d: 0 }, w = V.voz[0]; if (w && p.body.position.distanceToSquared(w.G.position) > L.body.position.distanceToSquared(w.G.position)) U.push(q, r); else U.push(r, q); } else U.push(r); }
  V.voz.forEach((w, i) => { if (w.G) U.push({ G: w.G, O: [w.G, ...w.B], l: w.z.len / 2, d: i + 1, w }); }); return U;
}
const OS = new THREE.Vector3();
export class Nicenie {
  /** h = { scene, slabe() = slabé zariadenie, vlak(id) = { L, V } alebo null, ja() = id hráča, api() alebo null, miesto(p) = [dĺžka, šírka], usek(id, p), znic(id, o) = zničenie bez servera } */
  constructor(h) { this.h = h; this.zas = new Map(); this.ef = new Efekty(h.scene, () => JEDNO || !!(this.h.slabe && this.h.slabe())); this.videl = new Map(); this.D = []; this.upr = new Set(); this.stav = null; this.rad = []; this.zv = new Map(); this.tu = new Set(); this.drz = new Set(); /* plechy, ktoré si stráži niekto iný (src/vrak-auta.js) */ }
  dl() { return this.ef.slabe() ? 0 : 0.75; }
  /** farby laku vlaku pre odhodené plechy */
  farby(U) { const F = []; for (const u of U.slice(0, 2)) { let m = null; u.G.traverse((q) => { if (q.isMesh && q.geometry.attributes.color && (!m || q.geometry.attributes.position.count > m.geometry.attributes.position.count)) m = q; }); if (m) { const c = m.geometry.attributes.color; for (let i = 0; i < 4; i++) { const j = Math.floor(c.count * (0.1 + 0.22 * i)); F.push(C3.setRGB(c.getX(j), c.getY(j), c.getZ(j)).getHex()); } } } return F; }
  /** vrak vlaku, volá sa v každej snímke po postavení vlaku na koľaj. s = stav vlaku zo záznamu, o = { kl, sila, x, y, t } (t = sekundy od nárazu) */
  vrak(L, V, s, o) {
    let U = vozidla(L, V); if (s.zad) U.reverse(); if (s.diel > 0) { const i = U.findIndex((u) => u.d === s.diel); if (i > 0) U = U.slice(i); } if (!U.length) return; const sm = seme(o), sila = s.s || o.sila || 0.5, t = o.t ?? 99;
    U.forEach((u, i) => { const A = u.G.position, B = U[i ? i - 1 : 1]; OS.set(0, 0, 1).applyQuaternion(u.G.quaternion); u.k = B ? Math.sign((i ? 1 : -1) * ((B.G.position.x - A.x) * OS.x + (B.G.position.z - A.z) * OS.z)) || 1 : s.zad ? 1 : -1; if (!i) { V1.copy(OS).multiplyScalar(u.k); u.n = new THREE.Vector3(A.x + V1.x * u.l, A.y, A.z + V1.z * u.l); u.sm = V1.clone(); } });
    vykolaj(U.length > 1 ? U.map((u) => u.O) : [U[0].O], sila, s.strana || 1, t, sm);
    const q = Math.max(0, Math.min(1, (sila - 0.3) / 0.6)), max = this.ef.slabe() ? 2 : 5, H = this.pre(o.zasId, s);
    U.forEach((u, i) => {
      const k = vyboc(i, sila), sl = s.diel > 0 ? 0.35 : 1, a = i < max ? Math.min(1, (0.08 + 0.95 * q ** 1.25) * [1, 0.8, 0.6, 0.45, 0.3][i] * (0.85 + 0.3 * sum0(i, 1, sm))) * sl : 0, b = i < max - 1 && U.length > 1 ? a * 0.6 * q : 0, zas = H.filter((h) => h[0] === u.d && (!u.d || !u.w || 1)).map((h) => h.slice(1)); if (!a && !zas.length) return; if (t < i * 0.13) return; // ďalšie vozidlo sa pokrčí, až keď naň príde náraz
      this.uprav(u, { l: u.l, k: u.k, a, b, za: 1.2 + a * 4.2, zb: 1 + b * 3.4, q: a, zas, s: sm + i * 13, lezi: k > 0.45, kl: [o.kl, i, a.toFixed(2), zas.length].join() }); this.bezLudi(u);
    });
    const kl = 'n' + o.kl; if (!this.ef.U.has(kl)) this.ef.plechy(kl, u0(U).n, u0(U).sm, s.diel > 0 ? 0.8 : q, sm, t, this.farby(U)); this.tu.add(kl);
    this.zvuky(o.kl, U, sila, t);
    if (t < 2.4) { const u = U[Math.min(U.length - 1, Math.floor(Math.random() * Math.min(U.length, 1 + 5 * q)))]; if (Math.random() < 0.55) { const p = u.G.position; V1.set(p.x + (Math.random() - 0.5) * 3, p.y + 0.25, p.z + (Math.random() - 0.5) * 3); this.ef.iskry(V1, u0(U).sm, sila * (1 - t / 3), t < 0.15 ? 2 : 0.35); } }
  }
  zvuk(n, p, sila, x) { if (this.h.zvuk) this.h.zvuk(n, p, Math.max(0, Math.min(1, sila)), x); }
  /** zvuky vykoľajenia: plech a šmyk pri náraze, dopad v okamihu, keď sa vozidlo prevráti */
  zvuky(kl, U, sila, t) {
    if (t > 6) { this.zv.delete(kl); return; } let z = this.zv.get(kl); if (!z) { this.zv.set(kl, (z = new Set())); if (t < 0.5) { this.zvuk('plech', U[0].n, sila); if (sila > 0.45) this.zvuk('vykolajenie', U[0].G.position, sila, { dlzka: 1.7 }); } else z.add('neskoro'); }
    if (z.has('neskoro')) return; if (t > 0.25 && sila > 0.6 && U[1] && !z.has('p2')) { z.add('p2'); this.zvuk('plech', U[1].G.position, sila * 0.8); } U.forEach((u, i) => { if (Math.abs(u.G.rotation.z) > 0.85 && t > i * 0.13 + 0.8 && !z.has(i)) { z.add(i); this.zvuk('prevratenie', u.G.position, sila); } });
  }
  /** poškodenie skrine sa zaradí a počíta po kúskoch, aby náraz obraz nezasekol */
  uprav(u, o) { const n = u.G.userData.nic, R = this.rad; if (n && n.kl === o.kl) return; const q = R.find((z) => z.G === u.G); if (q && q.kl === o.kl) return; if (q) R.splice(R.indexOf(q), 1); R.push({ G: u.G, kl: o.kl, g: pokrc(u.G, o, this.dl()) }); this.upr.add(u.G); }
  pracuj() { const t = CAS(), max = this.ef.slabe() ? 4 : this.rad.length > 2 ? 13 : 7; /* pri náraze sa prvé vozidlá pokrčia hneď */ while (this.rad.length && CAS() - t < max) if (this.rad[0].g.next().done) this.rad.shift(); }
  /** z vraku ľudia odišli, svetlá nesvietia */
  bezLudi(u) { const w = u.w; if (!w || !w.vnut) return; for (const m of [w.lu, w.vnut[2]]) if (m && m.visible) { m.visible = false; const n = u.G.userData.nic; if (n && !n.skry.includes(m)) n.skry.push(m); } }
  /** zásahy zo záznamu nehody, inak tie, ktoré o vlaku vieme */
  pre(id, s) { return (s && s.zas) || (id !== undefined && this.zas.get(String(id))) || []; }
  /** sekundy od nárazu: kto ho videl, vidí aj pohyb, kto prišiel neskôr, hneď výsledok */
  cas(kl, cerstvy) { let v = this.videl.get(kl); if (v === undefined) this.videl.set(kl, (v = cerstvy ? performance.now() : -1e6)); return (performance.now() - v) / 1000; }
  /** začiatok snímky */
  zaciatok() { this.tu = new Set(); this.pracuj(); for (const G of this.upr) if (!G.parent) { this.zahod(G); oprav(G); this.upr.delete(G); } }
  zahod(G) { this.rad = this.rad.filter((q) => q.G !== G); }
  /** koniec snímky: zásahy na vlakoch, ktoré ešte idú, efekty a upratanie */
  krok(dt) {
    const t = performance.now(); for (const [id, H] of this.zas) { if (t - H.t > 9e5) { this.zas.delete(id); continue; } const g = this.h.vlak(id); if (!g || g.vrak || !g.L) continue; for (const u of vozidla(g.L, g.V)) { const z = H.filter((h) => h[0] === u.d).map((h) => h.slice(1)); if (z.length) this.uprav(u, { l: u.l, k: -1, a: 0, b: 0, za: 1, zb: 1, q: 0, zas: z, s: 7, lezi: false, kl: ['z', id, u.d, z.length].join() }); } }
    for (const kl of [...this.ef.U.keys()]) if (!this.tu.has(kl) && !this.drz.has(kl)) this.ef.prec(kl); this.D = this.D.filter((q) => t < q.do); this.ef.krok(dt); if (this.videl.size > 60) this.videl.delete(this.videl.keys().next().value);
  }
  /** vráti všetkým vozidlám vlaku pôvodný tvar */
  opravVlak(L, V) { if (!this.upr.size) return; for (const G of [L && L.body, L && L.par && L.par.body, ...(V ? V.voz.map((w) => w.G) : [])]) if (G && this.upr.has(G)) { this.zahod(G); oprav(G); this.upr.delete(G); } }
  /** dym z miest zásahov v tvare pre Dym.update */
  dymy() { return this.D.map((q) => [q.kl, q.p.x, q.p.y - 2, q.p.z, q.s, 0]); }
  naraz(p, sm, sila) { this.ef.iskry(p, sm, sila, 1.6); }

  // ---------------------------------------------------------------- kanón
  /** smie sa na vlak strieľať? { ok, preco } */
  smie(id) {
    id = String(id); if (id === 'ja') return { ok: false, preco: 'Do vlastného vlaku sa strieľať nedá.' }; if (id[0] !== 'h') return { ok: true }; const s = this.stav, u = +id.slice(1); if (!s) return { ok: false, preco: 'Vlaky hráčov sa dajú zasiahnuť len v jazde online.' };
    if ((s.povol || []).includes(u)) return { ok: true, povolil: 1 }; if ((s.znicil || []).includes(u)) return { ok: false, preco: 'Tento vlak si už raz zničil, teraz je pre teba nepriestrelný.' }; return s.ostava > 0 ? { ok: true, ostava: s.ostava } : { ok: false, preco: 'Vlaky iných hráčov sú už pre teba nepriestrelné. Zničiť môžeš len vlak, ktorého majiteľ to povolil.' };
  }
  /** stav zo servera: { ostava, znicil: [hráči], povol: [hráči], zas: { vlak: zásahy } } */
  zoServera(s) { if (!s) return; this.stav = s; for (const id in s.zas || {}) { const H = this.zas.get(id); if (!H || H.length < s.zas[id].length) { this.uloz(id, s.zas[id]); if (this.cas0) for (const z of s.zas[id].slice(H ? H.length : 0)) this.blesk(id, z); } } this.cas0 = 1; }
  /** strela iného hráča: iskry a zvuk na mieste zásahu */
  blesk(id, z) { const g = this.h.vlak(id), u = g && g.L && vozidla(g.L, g.V).find((q) => q.d === z[0]); if (!u) return; u.G.updateMatrixWorld(true); const p = u.G.localToWorld(new THREE.Vector3(z[1], z[2], z[3])); this.ef.iskry(p, new THREE.Vector3(-z[4], -z[5], -z[6]).transformDirection(u.G.matrixWorld), z[7], 1.8); this.zvuk('zasah', p, z[7]); }
  uloz(id, H) { H = H.slice(-12); H.t = performance.now(); this.zas.set(String(id), H); return H; }
  /** projektil zasiahol vlak: id = 'ja' | číslo vlaku | 'h' + hráč, dielec 0 = rušeň, P = [x, y, z] v scéne, smer = jednotkový vektor letu, sila 0–1. Vráti { ok, znicene, preco, ostava }. */
  async zasah({ id, dielec = 0, P, smer, sila = 1, kto = 'ja' }) {
    id = String(id); const p = new THREE.Vector3(...P), sm = new THREE.Vector3(...smer).normalize(), g = this.h.vlak(id), od = sm.clone().multiplyScalar(-1), m = this.smie(id); this.ef.iskry(p, od, sila, 1.8); this.zvuk('zasah', p, sila); if (!g || !g.L) return { ok: false, preco: 'Vlak už nie je na dohľad.' };
    if (kto === 'ja' && !m.ok) return { ok: false, preco: m.preco }; const u = vozidla(g.L, g.V).filter((q) => q.d === dielec).sort((a, b) => a.G.position.distanceToSquared(p) - b.G.position.distanceToSquared(p))[0]; if (!u) return { ok: false, preco: 'Strela vlak nezasiahla.' };
    this.D.push({ kl: 'zas' + Math.random(), p: p.clone(), s: 0.12 + 0.2 * sila, do: performance.now() + 5000 }); if (g.vrak) return { ok: true, znicene: false }; u.G.updateMatrixWorld(true); const a = u.G.worldToLocal(p.clone()), b = sm.clone().transformDirection(M4.copy(u.G.matrixWorld).invert()), z = [dielec, ...[a.x, a.y, a.z, b.x, b.y, b.z, Math.max(0, Math.min(1, sila))].map((q) => +q.toFixed(2))];
    if (kto !== 'ja') return { ok: true, znicene: false }; const H = this.uloz(id, [...(this.zas.get(id) || []), z]); // plech sa prehne hneď, server zásah potvrdí
    const api = this.h.api && this.h.api(); if (api) { try { const r = await api({ akcia: 'kanon', ciel: id, z, ...this.h.usek(id, p) }); if (r.stav) this.zoServera(r.stav); if (r.ok) return r; this.uloz(id, H.filter((q) => q !== z)); return r; } catch (e) { const T = this.zas.get(id); if (T) this.uloz(id, T.filter((q) => q !== z)); return { ok: false, preco: e.message }; } }
    if (H.filter((q) => q[0] === dielec).reduce((n, q) => n + q[7], 0) < ZNICENE) return { ok: true, znicene: false }; this.h.znic(id, { p, od: dielec, zas: H.slice(), strana: b.x > 0 ? 1 : -1 }); this.zas.delete(id); return { ok: true, znicene: true };
  }
}
const u0 = (U) => U[0];
