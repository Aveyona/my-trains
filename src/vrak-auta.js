// Vrak auta po zrážke s vlakom: karoséria sa preliači na strane, kam vlak narazil, okná sa rozbijú a odletia kusy plechu.
// Tvar závisí len od druhu auta, smeru, sily a semena, takže ho každý hráč vidí rovnaký. Ľudia sa v aute nikdy neukazujú.
import { silaAutaVlak } from './naraz-model.js';
import * as THREE from 'three';
import { model, DRUHY } from './vozidla.js';

/** hmotnosť vozidiel v kg podľa druhu (src/vozidla.js) */
export const HMOT = [1250, 1450, 2600, 12000, 13000, 1500, 1700, 1000, 2100, 24000, 14000, 250, 5000, 2900, 14000, 1600, 90, 15000, 26000, 24000, 2200, 700, 17000];
export const tazke = (k) => HMOT[k] >= 7000;
const JEDNO = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches, CAS = performance.now.bind(performance), BEZ = [11, 16]; // motorka a bicykel sa nekrčia, len odletia
const med = (v, a, b) => Math.max(a, Math.min(b, v)), hl = (t) => { t = med(t, 0, 1); return t * t * (3 - 2 * t); }, sum0 = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
const sum = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), f = hl(x - i), g = hl(y - j), q = (a, b) => sum0(i + a, j + b, s); return ((q(0, 0) * (1 - f) + q(1, 0) * f) * (1 - g) + (q(0, 1) * (1 - f) + q(1, 1) * f) * g) * 2 - 1; };
/** sila nárazu do auta 0 až 1 podľa rýchlosti vlaku v m/s; ťažké vozidlo sa krčí menej */
export const silaAuta = (r, k) => silaAutaVlak(r, tazke(k)); // spoločný výpočet nárazu (src/naraz-model.js)

/** pokrčená sieť auta, skladá sa po kúskoch (generátor). o = { x, z = smer nárazu v súradniciach auta, bok = kde naprieč smerom vlak narazil, sila, s = semeno } */
export function* pokrcAuto(k, o, dl = 0.42) {
  const g0 = model(k, true), g1 = g0.index ? g0.toNonIndexed() : g0, A = ['position', 'normal', 'color', 'kl', 'mt'].map((n) => g1.attributes[n]), P = A[0].array, KL = A[3].array, MT = A[4].array, n = P.length / 3; yield;
  const l = Math.hypot(o.x, o.z) || 1, dx = o.x / l, dz = o.z / l, ex = -dz, ez = dx; let s0 = 1e9, s1 = -1e9; for (let i = 0; i < n; i++) { const s = P[i * 3] * dx + P[i * 3 + 2] * dz; if (s < s0) s0 = s; if (s > s1) s1 = s; }
  const R = s1 - s0, hlb = Math.min(R * 0.6, 1.5) * o.sila, W = [0, 0, 0, 0];
  /** posunie bod; vráti [x, y, z, ako veľmi je poškodený] */
  const prehni = (x, y, z) => {
    const s = x * dx + z * dz, q = x * ex + z * ez - o.bok, u = (s - s0) / R, kraj = hl(1 - (Math.abs(q) - 1.1) / 1.5), w = o.sila * (0.35 + 0.65 * kraj) * (1 - 0.75 * u), n1 = sum(q * 2.3, y * 2.1, o.s), n2 = sum(s * 2.7 + 5, q * 2.2, o.s + 3), n3 = sum(q * 5.1, y * 4.7 + s, o.s + 9);
    let S = s + hlb * (0.25 + 0.75 * kraj) * (1 - u) ** 1.25 + w * (0.16 * n1 + 0.07 * n3) - o.sila * 0.3 * Math.max(0, Math.abs(q) - 1.45), Q = q + w * (0.17 * n2 + 0.06 * n3); // konce dlhého vozidla sa ohnú okolo čela vlaku
    let Y = y + w * (0.1 * n2 + 0.05 * n3) - (y > 0.95 ? (y - 0.95) * w * (0.42 + 0.3 * n1) : 0); if (y < 0.4) Y = Math.max(0.03, Y); Q += o.bok; W[0] = S * dx + Q * ex; W[1] = Y; W[2] = S * dz + Q * ez; W[3] = w; return W;
  };
  const VP = [], VN = [], VC = [], VK = [], VM = [], a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), nr = new THREE.Vector3();
  const list = (T) => { // T = 3 vrcholy [poloha 3, normála 3, farba 3, mt]
    const D = T.map((t) => { const w = prehni(t[0], t[1], t[2]); return [w[0], w[1], w[2], w[3]]; }), w = (D[0][3] + D[1][3] + D[2][3]) / 3; let mt = T[0][9]; a.fromArray(D[0]); b.fromArray(D[1]); c.fromArray(D[2]); nr.copy(b).sub(a).cross(c.clone().sub(a)); const l3 = nr.length(); if (l3 < 1e-9) return; nr.divideScalar(l3);
    const rozb = mt > 0.5 && mt < 1.5 && sum0(Math.round((T[0][0] + T[1][0] + T[2][0]) * 1.1), Math.round((T[0][2] + T[1][2] + T[2][2]) * 0.8), o.s) < 0.25 + w * 1.7; if (rozb || (mt > 2.5 && mt < 11.5 && mt !== 7 && w > 0.25)) mt = 2;
    T.forEach((t, i) => { VP.push(D[i][0], D[i][1], D[i][2]); a.set(nr.x + t[3] * 0.35, nr.y + t[4] * 0.35, nr.z + t[5] * 0.35).normalize(); VN.push(a.x, a.y, a.z); const f = rozb ? 0.12 : 1 - med(w * (0.35 + 0.55 * sum(D[i][0] * 3 + D[i][2] * 2, D[i][1] * 3, o.s + 21)), 0, 0.7); VC.push(t[6] * f, t[7] * f, t[8] * f); VK.push(0, 0, 0); VM.push(mt); });
  };
  const str = (p, q) => p.map((v, i) => (i === 9 ? v : (v + q[i]) / 2)), dlh = (p, q) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 > dl * dl;
  const tri = (p, q, r, h) => { // hranu delia oba susedné trojuholníky rovnako, škára nevznikne
    const pq = h && dlh(p, q), qr = h && dlh(q, r), rp = h && dlh(r, p); if (!pq && !qr && !rp) return list([p, q, r]); const x = pq && str(p, q), y = qr && str(q, r), z = rp && str(r, p); h--;
    if (pq && qr && rp) { tri(p, x, z, h); tri(x, q, y, h); tri(z, y, r, h); tri(x, y, z, h); } else if (pq && qr) { tri(x, q, y, h); tri(p, x, y, h); tri(p, y, r, h); } else if (qr && rp) { tri(y, r, z, h); tri(q, y, z, h); tri(q, z, p, h); } else if (rp && pq) { tri(z, p, x, h); tri(r, z, x, h); tri(r, x, q, h); } else if (pq) { tri(p, x, r, h); tri(x, q, r, h); } else if (qr) { tri(q, y, p, h); tri(y, r, p, h); } else { tri(r, z, q, h); tri(z, p, q, h); }
  };
  for (let i = 0; i < n; i += 3) {
    if (i % 180 === 0) yield; const kz = KL[i * 3 + 2]; if (kz < -1.5) continue; // stierač odletel
    if (kz > 0) { const x = P[i * 3], w = prehni(Math.sign(x) * 0.75, KL[i * 3], KL[i * 3 + 1]), vx = w[0] - Math.sign(x) * 0.75, vy = Math.max(-0.05, w[1] - KL[i * 3]), vz = w[2] - KL[i * 3 + 1]; for (let j = i; j < i + 3; j++) { VP.push(P[j * 3] + vx, P[j * 3 + 1] + vy, P[j * 3 + 2] + vz); VN.push(A[1].array[j * 3], A[1].array[j * 3 + 1], A[1].array[j * 3 + 2]); VC.push(A[2].getX(j), A[2].getY(j), A[2].getZ(j)); VK.push(0, 0, 0); VM.push(MT[j]); } continue; } // koleso ostane celé, len sa posunie
    const v = (j) => [P[j * 3], P[j * 3 + 1], P[j * 3 + 2], A[1].array[j * 3], A[1].array[j * 3 + 1], A[1].array[j * 3 + 2], A[2].getX(j), A[2].getY(j), A[2].getZ(j), MT[j]]; tri(v(i), v(i + 1), v(i + 2), 5);
  }
  const g = new THREE.BufferGeometry(); for (const [m, q, z] of [['position', VP, 3], ['normal', VN, 3], ['color', VC, 3], ['kl', VK, 3], ['mt', VM, 1]]) g.setAttribute(m, new THREE.Float32BufferAttribute(q, z)); g.computeBoundingSphere(); if (g1 !== g0) g1.dispose(); g0.dispose(); return g;
}

/** motorka a bicykel po zrážke: celé, prázdne a ležia na boku */
function* lezi(k) { return model(k, true, true); }

/** vraky áut v scéne; kreslia sa materiálom premávky, každý má vlastnú sieť */
export class VrakyAut {
  /** h = { scene, cars, nic() = Nicenie (iskry, plechy, dym), zvuk(názov, miesto, sila), slabe() } */
  constructor(h) { this.h = h; this.L = []; this.n = 0; h.cars.vrak = (c) => this.kresli(c); }
  /** auto c práve zasiahol vlak smerom (vx, vz); T = bod na osi vlaku, r = rýchlosť v m/s, ticho = bez iskier a zvuku (vrak starší než príchod hráča) */
  novy(c, vx, vz, T, r, ticho) {
    const l = Math.hypot(vx, vz) || 1, ca = Math.cos(c.a), sa = Math.sin(c.a), lok = (x, z) => [x * ca - z * sa, x * sa + z * ca], [x, z] = lok(vx / l, vz / l), [tx, tz] = T ? lok(T.x - c.x, T.z - c.z) : [0, 0], pol = DRUHY[c.k].l / 2, sila = silaAuta(r, c.k); this.zo(c, [x, z, T ? med(-tx * z + tz * x, -pol, pol) * 0.85 : 0, sila], ticho);
    if (ticho) return; const n = this.h.nic(), p = new THREE.Vector3(c.x, c.y + 0.7, c.z), sm = new THREE.Vector3(vx / l, 0.25, vz / l), kl = c.vrk.kl; n.ef.iskry(p, sm, sila, 1.3); if (!BEZ.includes(c.k)) { n.drz.add(kl); n.ef.plechy(kl, new THREE.Vector3(c.x, c.y, c.z), sm, sila * 0.55, c.vrk.o.s, 0, [c.c, c.c, 0x1b1d20]); if (sila > 0.45) n.D.push({ kl, p: p.clone(), s: 0.12 + sila * 0.12, do: performance.now() + 25000 }); }
    this.h.zvuk('plech', p, sila);
  }
  /** vrak podľa uloženého tvaru U = [smer x, smer z, bok, sila], rovnaký ako u ostatných hráčov */
  zo(c, U) { const o = { x: U[0], z: U[1], bok: U[2], sila: U[3], s: Math.abs(Math.round((c.h || 1) % 9973)) }; c.vrk = { U, o, kl: 'auto' + ++this.n, it: BEZ.includes(c.k) ? lezi(c.k) : pokrcAuto(c.k, o, JEDNO || this.h.slabe() ? 0.8 : tazke(c.k) ? 0.65 : 0.42), m: null }; this.L.push(c); }
  sprav(v, c, g) {
    const m = (v.m = new THREE.InstancedMesh(g, this.h.cars.fl.mat, 1)); g.setAttribute('st', new THREE.InstancedBufferAttribute(new Float32Array(4), 4)); m.setMatrixAt(0, new THREE.Matrix4()); m.setColorAt(0, new THREE.Color(c.c)); m.rotation.order = 'YXZ'; m.castShadow = !this.h.slabe(); m.receiveShadow = true; m.frustumCulled = false; this.h.scene.add(m);
  }
  /** volá premávka namiesto kreslenia auta; kým tvar nie je hotový, vráti false a auto sa kreslí celé */
  kresli(c) { const v = c.vrk; if (!v || !v.m) return false; const l = BEZ.includes(c.k) ? hl(c.zr ? c.zr.t * 1.6 : 1) * (v.U[0] < 0 ? 1 : -1) : 0; v.m.position.set(c.x, c.y + Math.abs(l) * 0.2, c.z); v.m.rotation.set(c.p || 0, c.a, (c.r || 0) + l * 1.45); return true; }
  krok() {
    const t = CAS(), max = this.h.slabe() ? 3 : 6, ziju = new Set(this.h.cars.cars); for (const c of this.L.slice()) { const v = c.vrk; if (c.dead || !ziju.has(c)) { this.L.splice(this.L.indexOf(c), 1); this.zrus(c); continue; } while (v.it && CAS() - t < max) { const q = v.it.next(); if (q.done) { v.it = null; this.sprav(v, c, q.value); } } }
  }
  zrus(c) { const v = c.vrk; if (!v) return; const n = this.h.nic(); n.drz.delete(v.kl); v.it = null; if (v.m) { this.h.scene.remove(v.m); v.m.geometry.dispose(); v.m.dispose(); v.m = null; } c.vrk = null; }
}
