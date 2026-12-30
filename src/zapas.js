// Futbalový zápas: cez víkend hrajú na veľkom ihrisku dve mužstvá, diváci so šálmi fandia a po góle sa radujú. Po zápase idú fanúšikovia na vlak.
// Kde kto beží a komu ide prihrávka, vychádza z ihriska a zo spoločného času (plan-aut.js), všetci hráči vidia ten istý zápas. Ľudí kreslí Cestujuci.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { nah, cislo, miesto, skDatum } from './plan-aut.js';
import { chlad } from './dav-model.js';
import { POC } from './rocne.js';

const HRA = 2.3, CYK = 29, VIDNO = 300, NAJ = 40, mod = (a, n) => ((a % n) + n) % n, hl = (k) => k * k * (3 - 2 * k), f3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const DRESY = [[0xc42b24, 0x2f5fa0], [0xf2f2ee, 0x2f7a3f], [0xe9b21a, 0x23262e], [0x7a2f8a, 0xf2f2ee], [0xe0701c, 0x1f3f7a]], TREN = [0xf2f2ee, 0x1f2a44];
const POST = [[-0.95, 0], ...[-0.62, -0.22, 0.22, 0.62].map((v) => [-0.56, v]), ...[-0.66, -0.24, 0.24, 0.66].map((v) => [-0.12, v]), [0.34, -0.26], [0.34, 0.26]]; // brankár, obrana, záloha, útok
/** hrá sa teraz na ihrisku id? sobota alebo nedeľa, dve hodiny od začiatku */
const zapas = (id, cas, H) => { const d = skDatum(cas), k = d.getDay(); if (k !== 0 && k !== 6) return false; const h = cislo(id, d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(), 871), z = k === 0 ? [10.5, 14.5, 15.5][nah(h, 1) * 3 | 0] : [10, 14, 16][nah(h, 1) * 3 | 0]; return nah(h, 2) < 0.75 && H > z && H < z + 2 ? h || 1 : false; };
/** kedy po zápase čakajú fanúšikovia na vlak (cestujuci.js) */
export const SANCA = (cas, H) => { const k = skDatum(cas).getDay(); return (k === 0 || k === 6) && H > 12.3 && H < 20 ? 0.77 : 0.68; };
export function oblec(q, k) { q.fl = nah(q.h, 71) < 0.25 ? 1 : 0; q.sal = DRESY[(cislo(q.p ? q.p.st : 0, 73) >>> 0) % DRESY.length][0]; q.dieta = k > 2 && nah(q.h, 74) < 0.15; if (nah(q.h, 75) < 0.5) q.c1 = f3(q.sal); }

function sal() { const b = new Builder(), F = 0xffffff; b.geo(new THREE.TorusGeometry(0.088, 0.032, 7, 16).rotateX(Math.PI / 2), F, new THREE.Matrix4().makeScale(1, 0.95, 1).setPosition(0, 1.475, 0.004)); for (let i = 0; i < 6; i++) b.box(0.055, 1.41 - i * 0.075, -0.118 - Math.min(i, 2) * 0.012, 0.095, 0.075, 0.02, i % 2 ? 0xf4f4ee : F); return b.build(); }

export class Zapas {
  /** h = { scene, net, land, ces, plan, hod(), domoch } */
  constructor(h) { this.h = h; this.tH = 0; this.m = null; this.T = 0; const mt = new THREE.MeshLambertMaterial({ vertexColors: true }); this.S = new THREE.InstancedMesh(sal(), mt, NAJ); this.S.setColorAt(0, new THREE.Color(1, 1, 1)); this.S.count = 0; this.S.visible = false; this.S.frustumCulled = false; this.lopta = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 2), new THREE.MeshLambertMaterial({ color: 0xf6f4ee })); this.lopta.castShadow = true; this.lopta.visible = false; h.scene.add(this.S, this.lopta); this.M = new THREE.Matrix4(); this.C = new THREE.Color(); this.V = new THREE.Vector3(); }
  reset() { if (this.m) this.m.q.zapas = 0; this.m = null; this.tH = 0; this.lopta.visible = false; this.S.count = 0; }
  W(q, u, v) { return [q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c]; }
  hladaj(c) {
    const { land, net, plan, hod, ces, domoch } = this.h, cas = plan.cas(), H = hod(); let n = null, D = VIDNO; if (this.m) { const { q, id } = this.m, d = Math.hypot(q.x - c.x, q.z - c.z); this.m.D = d; if (d > VIDNO + 60 || (d > 130 && (zapas(id, cas, H) !== this.m.h && !this.vzdy || ces.prsi))) { q.zapas = 0; this.m = null; this.lopta.visible = false; } else return; }
    if (ces.prsi || (POC.uRok.value.x > 0.5 && !this.vzdy) || !land.t) return; for (const ch of land.ch.values()) for (const q of ch.ih || []) { if (q.k > 1 || q.L < 55 || q.W < 34) continue; const d = Math.hypot(q.x - c.x, q.z - c.z); if (d < D) { const id = miesto(net, q.x, q.z), h = this.vzdy ? 5 : zapas(id, cas, H), y = land.y(q.x, q.z, null); if (h && y !== null && (this.vzdy || !domoch.sneh(y))) { n = { q, id, h }; D = d; } } }
    if (n && (D > 90 || !this.bol)) this.postav(n, D); this.bol = 1;
  }
  hrac(m, h, u, v, c1, c2) { const [x, z] = this.W(m.q, u, v), q = this.h.domoch.clovek(h, { x, z, y: 0, a: 0, typ: 0, dieta: false, r: 0 }); q.y = this.h.land.y(x, z, 0) + 0.02; q.fl = 0; if (c1) { q.c1 = f3(c1); q.c2 = f3(c2); q.drs = 1; } return q; }
  postav({ q, id, h }, D) {
    const m = (this.m = { q, id, h, D, H: [], P: [] }), F = DRESY[nah(h, 3) * DRESY.length | 0], G = [0x3fae5a, 0xe8d23a]; q.zapas = 1; for (const t of [0, 1]) POST.forEach((_, i) => { const p = this.hrac(m, cislo(h, t, i, 5), 0, 0, i ? F[t] : G[t], TREN[t]); p.t = t; p.i = i; m.H.push(p); }); m.r = this.hrac(m, cislo(h, 6), 0, 0, 0x16181b, 0x16181b);
    const { land, net } = this.h; for (let i = 0; i < 26 && m.P.length < 15; i++) { const s = nah(h, 7) < 0.5 ? 1 : -1, u = (nah(h, i, 8) - 0.5) * q.L * 0.62, v = s * (q.W / 2 + 1.8 + nah(h, i, 9) * 1.7), [x, z] = this.W(q, u, v); if (land.vDome(x, z, 0.6) || net.near(x, z, 9) < 7 || m.P.some((p) => Math.hypot(p.x - x, p.z - z) < 0.75)) continue; const p = this.hrac(m, cislo(h, i, 10), u, v); p.fl = nah(p.h, 1) < 0.35 ? 1 : 0; p.dieta = nah(p.h, 2) < 0.22; if (nah(p.h, 3) < 0.7) p.sal = F[nah(p.h, 4) < 0.7 ? 0 : 1]; p.i = i; m.P.push(p); }
  }
  /** kam sa hra v kroku k presunula: −1 až 1 pozdĺž a naprieč */
  tah(m, k) { const e = mod(k, CYK); if (e < 3) return [0, 0]; const n = Math.min(1, (e - 2) / 4), h = m.h, a = nah(h, 21) * 6.3, z = Math.floor(k / CYK), sm = nah(h, z, 22) < 0.5 ? -1 : 1, g = Math.max(0, (e - CYK + 7) / 6); return [(0.52 * Math.sin(k * 0.33 + a) * (1 - g) + sm * 0.8 * g) * n, 0.5 * Math.sin(k * 0.47 + a * 2) * (1 - g * 0.7) * n]; }
  /** miesto hráča t, i v kroku k v metroch ihriska */
  kde(m, t, i, k) { const [bu, bv] = POST[i], s = t ? -1 : 1, [du, dv] = this.tah(m, k), w = i ? 0.62 : 0.06, r = i ? 0.09 : 0.02, { L, W } = m.q, e = mod(k, CYK) < 3 && i > 8 ? -0.28 : 0; return [Math.max(-0.97, Math.min(0.97, (bu + e) * s + du * w + (nah(m.h, t, i, k) - 0.5) * r * 2)) * L / 2, Math.max(-0.95, Math.min(0.95, bv * s * 0.9 + dv * w * 0.8 + (nah(m.h, t, i, k, 1) - 0.5) * r * 2.4)) * W / 2]; }
  /** lopta v kroku k: je pri hráčovi najbližšie k ťažisku hry; posledný krok kola je strela do brány */
  lopt(m, k) { if (m.lk && m.lk.has(k)) return m.lk.get(k); const e = mod(k, CYK), z = Math.floor(k / CYK), sm = nah(m.h, z, 22) < 0.5 ? -1 : 1; let o; if (e === CYK - 1) o = { u: sm * (m.q.L / 2 * 0.975 + 0.6), v: (nah(m.h, z, 23) - 0.5) * 4.6, gol: 1 }; else if (e < 3) o = { u: 0, v: 0 }; else { const [du, dv] = this.tah(m, k), U = du * m.q.L / 2 * 1.05 + (nah(m.h, k, 24) - 0.5) * 16, V = dv * m.q.W / 2 * 1.1 + (nah(m.h, k, 25) - 0.5) * 18; let d = 1e9; for (const t of [0, 1]) for (let i = 1; i < 11; i++) { const [u, v] = this.kde(m, t, i, k), l = Math.hypot(u - U, v - V); if (l < d) { d = l; o = { u, v, t, i }; } } } if (!m.lk || m.lk.size > 60) m.lk = new Map(); m.lk.set(k, o); return o; }
  krok(dt, c) {
    this.T += dt; if ((this.tH -= dt) <= 0) { this.tH = 1.3; this.hladaj(c); } const { plan, domoch, land, ces } = this.h, m = this.m, P = []; if (m) this.hraj(m, dt, plan.cas(), P, domoch, land); if (P.length) domoch.navyse = (domoch.navyse || []).concat(P);
    let n = 0; const cc = this.C; for (const q of P.concat(ces.on === false ? [] : ces.L)) { if (q.sal === undefined || q.skry || n >= NAJ) continue; if (q.sk === 'fanusikovia' && q.stav === 'stoji') { const t = Math.sin(this.T * 0.35 + nah(q.h, 76) * 6.3) > 0.55 ? 10 : 0; if (t !== q.typ) { q.typ = t; q.iv = null; } if (t) q.f = this.T * 9; } const s = q.m * (q.iv ? q.iv[4] : 1); this.S.setMatrixAt(n, this.M.makeRotationY(q.a).scale(this.V.setScalar(s)).setPosition(q.x, q.y, q.z)); this.S.setColorAt(n++, cc.set(q.sal)); } this.S.count = n; this.S.visible = n > 0; if (n) { this.S.instanceMatrix.needsUpdate = true; this.S.instanceColor.needsUpdate = true; }
  }
  hraj(m, dt, T, P, domoch, land) {
    const k = Math.floor(T / HRA), u = T / HRA - k, e = hl(u), A = this.lopt(m, k), B = this.lopt(m, k + 1), be = A.gol ? 1 : Math.min(1, u / 0.8), bl = 1 - (1 - be) ** 1.6, bu = A.gol ? A.u : A.u + (B.u - A.u) * bl, bv = A.gol ? A.v : A.v + (B.v - A.v) * bl, [bx, bz] = this.W(m.q, bu, bv), d = Math.hypot(B.u - A.u, B.v - A.v), ko = mod(k, CYK), ra = ko === CYK - 1 || ko < 2, sm = nah(m.h, Math.floor((k + 1) / CYK) - (ko < 2 ? 1 : 0), 22) < 0.5 ? -1 : 1, z = chlad();
    this.lopta.position.set(bx, land.y(bx, bz, 0) + 0.13 + (A.gol || d < 3 ? 0 : Math.sin(be * Math.PI) * Math.min(2.6, Math.max(0, d - 9) * 0.12)), bz); this.lopta.rotation.set(bu * 5, 0, bv * 5); this.lopta.visible = m.D < VIDNO + 40; if (m.k !== k) { if (m.k !== undefined && domoch.kop && ko > 2) domoch.kop(...this.W(m.q, A.u, A.v), false); m.k = k; }
    const oblek = (q, iv) => { if (!q.iv || q.ivz !== z) { q.iv = iv; q.ivz = z; } }; for (const q of m.H) { const a = this.kde(m, q.t, q.i, k), b = this.kde(m, q.t, q.i, k + 1); let x = a[0] + (b[0] - a[0]) * e, y = a[1] + (b[1] - a[1]) * e; const raduje = ra && (q.t ? -1 : 1) === sm && q.i > 4; if (q.typ !== (raduje ? 10 : 0)) { q.typ = raduje ? 10 : 0; q.iv = null; } oblek(q, [nah(q.h, 5) < 0.2 ? 5 : 0, 0, 2 + 4 * q.typ, 0.95 + nah(q.h, 6) * 0.12, 1]); const [X, Z] = this.W(m.q, x, y); domoch.posun(q, X, Z, dt, bx, bz); if (raduje) q.f = T % 1000 * 11; P.push(q); }
    { const [X, Z] = this.W(m.q, bu * 0.8 + 5, bv * 0.7 - 6), q = m.r, l = Math.hypot(X - q.x, Z - q.z), s = Math.min(l, 4.2 * dt); oblek(q, [0, 0, 2, 1, 1]); domoch.posun(q, l > 40 ? X : q.x + (X - q.x) / (l || 1) * s, l > 40 ? Z : q.z + (Z - q.z) / (l || 1) * s, dt, bx, bz); P.push(q); }
    for (const q of m.P) { const r = ra ? nah(q.h, k >> 2, 7) < 0.8 : nah(q.h, k >> 1, 8) < 0.06, t = r ? 10 : 0; if (q.typ !== t) { q.typ = t; q.iv = null; } if (t) q.f = T % 1000 * (8 + nah(q.h, 9) * 4); let a = Math.atan2(-(bx - q.x), -(bz - q.z)) - q.a; a = Math.atan2(Math.sin(a), Math.cos(a)); q.a += a * Math.min(1, dt * 3); P.push(q); }
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { sal };
