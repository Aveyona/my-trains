// Padákový klzák hráča: plachta zo src/padak-plachta.js, pilot, ktorý pri štarte beží a vo vzduchu si sadne do sedačky, brzdy v rukách, nafúknutie plachty pri rozbehu a zaklopenie v turbulencii.
// Rozhranie ako ZavesModel (src/zaves-model.js), preto ho vie použiť let z kopca (LetZ) aj kokpit bez zmeny: { G, kr, telo, pilot, hr, U, trieda, farba, daj(T, dt, zem), odlozene(), skry(), uprac() }.
// Počiatok = nohy stojaceho pilota, nos k −z, metre. Tvar, farby a letové vlastnosti sú zo src/planes/padaky.js, hra ich číta ako pri rogalách (h.rogalo()).
import * as THREE from 'three';
import { PadakPlachta, VISI } from './padak-plachta.js';
import { PADAKY, najdiPadak, farbyPadaka, letovePadaka } from './planes/padaky.js';
import { Ruky } from './pilot.js';

/** záznam pre h.rogalo(): { padak, letove, model(scene) }. moje = { id, d: { f farby }, op } z Hangára, bez neho školský padák. Letové vlastnosti a tvar sú zo src/planes/padaky.js. */
export function padakStroj(moje = null) { const r = najdiPadak(moje && moje.id) || PADAKY[0], F = farbyPadaka(r, moje && moje.d); return { padak: true, id: r.id, n: r.n, letove: letovePadaka(r), model: (scene) => new PadakHrac(scene, [F.hlavna, F.pas, F.konce], r, { pos: F.pos, pri: F.pri }) }; }
/** farby padákov cudzích hráčov, kým sa farba neposiela: [hlavná, pás, konce] */
export const FARBY_PADAK = [[0xe8541e, 0xf4f4ef, 0x1f3f7a], [0x2a86c8, 0xf4f4ef, 0xd23a2a], [0x2f8f5a, 0xf0d040, 0x23262b], [0x7a3fa0, 0xf4f4ef, 0xe07a1e], [0xe8b21e, 0xf4f4ef, 0x1f5fa8]];

const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const t = med((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }, NIC = { y: 0, p: 0, a: 0, r: 0 }, HORE = new THREE.Vector3(0, 1, 0);
const KRY = 1.4 + 6.45, V = [0, 1, 2, 3, 4, 5, 6, 7].map(() => new THREE.Vector3());
let TV = null;
function tvary() {
  if (TV) return TV; const val = new THREE.CylinderGeometry(1, 1, 1, 8).translate(0, 0.5, 0), m = (c) => new THREE.MeshLambertMaterial({ color: c });
  return (TV = { val, gula: new THREE.SphereGeometry(1, 14, 10), kv: new THREE.BoxGeometry(1, 1, 1), m, tien: new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), tm: new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.26, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }) });
}
/** valec medzi dvoma bodmi */
function kost(mesh, A, B, w) { const q = V[7].subVectors(B, A), n = Math.max(0.01, q.length()); mesh.position.copy(A); mesh.quaternion.setFromUnitVectors(HORE, q.divideScalar(n)); mesh.scale.set(w, n, w); }
/** noha z dvoch kostí: bedro R, chodidlo D, koleno vybočí v smere L */
function noha([a, b], R, D, L, w) { const d = V[4].subVectors(D, R), l = Math.min(0.87, Math.max(0.1, d.length())), k = 0.44, v = Math.sqrt(Math.max(0.0004, k * k - l * l / 4)); d.normalize(); const p = V[5].copy(L).addScaledVector(d, -L.dot(d)).normalize(), E = V[6].copy(R).addScaledVector(d, l / 2).addScaledVector(p, v); kost(a, R, E, w); kost(b, E, D, w * 0.82); }

export class PadakHrac {
  constructor(scene, f = FARBY_PADAK[0], tvar = null, far = {}) {
    const t = tvary(), c = far.pos ?? f[2], o = (g, mat) => { const m = new THREE.Mesh(g, mat); m.castShadow = true; return m; }; this.scene = scene; this.G = new THREE.Group(); this.G.rotation.order = 'YXZ';
    this.zakS = tvar && tvar.zak !== undefined ? tvar.zak : 0.3; /* ochota zaklápať */ this.P = new PadakPlachta(f, tvar || undefined); this.U = this.P.U; this.kr = this.P.G; this.kr.position.set(0, KRY, 0.3); this.telo = new THREE.Group();
    const mk = t.m(c), mt = t.m(0x23272d), mn = t.m(0x2a3444); this.trup = o(t.val, mk); this.sed = o(t.kv, mt); this.hlava = o(t.gula, t.m(far.pri ?? 0xf0f0ea)); this.hlava.scale.setScalar(0.15); this.nohy = [0, 1].map(() => [o(t.val, mn), o(t.val, mn)]); this.topky = [0, 1].map(() => { const m = o(t.kv, mt); m.scale.set(0.11, 0.09, 0.27); return m; }); this.pop = [0, 1].map(() => o(t.val, mt)); this.ruky = new Ruky(c, mk);
    this.telo.add(this.trup, this.sed, this.hlava, ...this.nohy.flat(), ...this.topky, ...this.pop, this.ruky.G); this.G.add(this.kr, this.telo); this.tien = new THREE.Mesh(t.tien, t.tm); this.tien.renderOrder = 2; scene.add(this.G, this.tien);
    const my = this; this.trieda = 2; this.farba = c; this.pilot = { hop: 0 }; this.hr = { bx: 0.3, get by() { return 0.52 - my.kr.position.y; }, bz: -0.2 }; /* kde má kokpit prístroj: na kolenách pilota */ this.di = this.vr = { visible: false };
    Object.assign(this, { s: 0, n: 0, fz: 0, cl: 0, vy: 0, tur: 0, zak: 0, zs: 1, zt: 99, bl: 0, br: 0, f: 0, k: 0, tah: 0, kriz: 0, mats: [mk, mt, mn, this.hlava.material] }); this.U.uN.value = 0;
  }
  /** zaklopí stranu plachty (1 pravá, −1 ľavá) na pár sekúnd */
  zaklop(strana = Math.random() < 0.5 ? -1 : 1) { if (this.zt < 6) return; this.zt = 0; this.zs = strana; this.U.uZs.value = strana; }
  daj(T, dt, zem) {
    const l = !!T.let, P = T.po, o = P || NIC, v = T.v || 0, h = zem === null || zem === undefined ? 1e9 : T.y - zem, U = this.U, J = (r) => Math.min(1, dt * r); dt = Math.min(dt, 0.1);
    if (this.y0 !== undefined && dt > 0) { const vy = med((T.y - this.y0) / dt, -9, 9), zr = Math.abs(vy - this.vy0) / dt; this.vy0 = vy; this.vy += (vy - this.vy) * J(3); this.tur += ((l ? med((zr - 1.2) / 7, 0, 1) : 0) - this.tur) * J(zr > 4 ? 4 : 0.7); } else this.vy0 = 0; this.y0 = T.y; if (l && !this.bol) this.cl = this.cl0 === undefined ? 9 : 0; this.cl0 = 1; this.bol = l; if (l) this.cl += dt;
    const pris = l && this.cl > 3 && h < 8 && this.vy < -0.1, dosad = pris && h < 2.6 ? 1 - med(h / 2.6, 0, 1) : 0; this.pris = pris;
    this.s += ((l && this.cl > 1.3 && !pris ? 1 : 0) - this.s) * J(2.2);
    // štart: T.pk = { n zdvihnutie, f naplnenie, k pád nabok (−1 až 1), tah: pilot ťahá, sklon zeme } dáva let; bez neho sa plachta dvíha podľa rýchlosti behu
    const S = T.pk; if (l) { this.n += (1 - this.n) * J(4); this.f = 1; this.k = 0; } else if (S) { this.n = S.n; this.f = S.f; this.k = S.k || 0; } else { const c = hl(0.5, 3.2, v); this.n += (c - this.n) * J(v > 0.5 ? 1.5 : 0.8); this.f += ((v > 0.3 ? 1 : 0) - this.f) * J(1.2); this.k = 0; }
    this.tah = !l && S ? S.tah || 0 : 0; U.uN.value = this.n; U.uF.value = this.f; U.uK.value = this.k; U.uG.value = l ? -1e3 : -this.kr.position.y; U.uS.value = S && !l ? S.sklon || 0 : 0;
    // zaklopenie: len u hráča, vysoko a v silnej turbulencii; na pár sekúnd krídlo stočí a prepadne sa
    this.zt += dt; if (P && l && h > 30 && this.tur > 0.75 - 0.5 * this.zakS && Math.random() < dt * (0.08 + 0.6 * this.zakS)) this.zaklop(); this.zak = this.zt < 3.2 ? hl(0, 0.5, this.zt) * (1 - hl(2.2, 3.2, this.zt)) : 0; U.uZ.value = this.zak * 0.58; if (this.zak > 0 && P && l) { T.r += this.zs * 0.9 * this.zak * dt; if (T.vz !== undefined) T.vz -= 2 * this.zak * dt; }
    // brzdy: pribrzdenie oboma, zatáčanie jednou, pri dosadnutí obe naplno
    const fi = P ? P.fi : 0, ri = P ? P.ri : med((T.r || 0) * 1.6, -1, 1), pd = l ? T.pad || 0 : 0 /* pretiahnutý padák: obe brzdy dole, plachta sa trepe */, zak = l ? Math.max(0, -fi) * 0.8 + dosad + pd : 0, bl = med(zak + Math.max(0, -ri) * 0.75, 0, 1), br = med(zak + Math.max(0, ri) * 0.75, 0, 1); this.bl += (bl - this.bl) * J(5); this.br += (br - this.br) * J(5); U.uBL.value = this.bl * this.n; U.uBR.value = this.br * this.n;
    this.kriz += ((!l && S && S.kriz && this.n < 0.9 ? 1 : 0) - this.kriz) * J(3.5); U.uV.value = l ? 0.14 + pd * 0.9 + (T.pt || 0) * 0.4 + this.tur * 0.95 + Math.max(0, fi) * 0.2 + this.zak * 0.5 : 0.25 + 1.1 * this.n * (1 - this.n) * 4 * this.f; U.uD.value = l ? 1 : 0.4; this.P.daj(dt);
    this.G.visible = true; this.G.position.set(T.x, T.y + o.y, T.z); this.G.rotation.set((T.p || 0) * 0.35 + o.p * 0.6, T.a + o.a, -(T.r || 0) - o.r + this.zs * this.zak * 0.12); this.kr.position.y = KRY - 0.5 * this.s; 
    this.postav(dt, l ? 0 : v, l && this.cl < 1.3 ? 1 : pris ? 0.3 + dosad * 0.5 : 0); { const a = Math.PI * this.kriz, z = 0.33; this.telo.rotation.y = a; this.telo.position.set(-z * Math.sin(a), 0, z - z * Math.cos(a)); } // krížový štart: pilot stojí tvárou k plachte a otočí sa, keď je nad hlavou
    this.tien.visible = h > 0.4 && h < 160; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); const s = 3.4 + h * 0.012; this.tien.scale.set(s, 1, s * 0.5); this.tien.rotation.y = T.a; }
  }
  /** postava: s = 0 stojí a beží, 1 sedí v sedačke */
  postav(dt, v, kmit) {
    const s = this.s * this.s * (3 - 2 * this.s), beh = v > 0.3 ? 1 : kmit, nakl = Math.min(0.55, v * 0.06 + (this.tah || 0) * 0.4) * (1 - s); this.fz += dt * (4 + Math.min(9, v) * 1.1) * (beh > 0 ? 1 : 0); this.pilot.hop = beh * (1 - s) * Math.abs(Math.sin(this.fz)) * 0.05;
    const B = V[0].set(0, 0.93 + (0.28 - 0.93) * s + this.pilot.hop, 0.33 - 0.06 * s), zk = -nakl + 0.3 * s, K = V[1].set(0, Math.cos(zk) * 0.5, Math.sin(zk) * 0.5).add(B); kost(this.trup, B, K, 0.16); this.trup.scale.x = 0.2; this.hlava.position.copy(K).addScaledVector(V[2].subVectors(K, B).normalize(), 0.2);
    // sedačka: v stoji batoh na chrbte, v sede doska pod pilotom s opierkou
    this.sed.position.set(0, B.y + 0.22 - 0.24 * s, B.z + 0.2 + 0.02 * s); this.sed.rotation.x = zk - 0.5 * s; this.sed.scale.set(0.4, 0.5 + 0.1 * s, 0.16 + 0.3 * s);
    for (const i of [0, 1]) { const k = i ? 1 : -1, f = this.fz + i * Math.PI, R = V[2].set(k * 0.1, B.y, B.z), D = V[3].set(k * 0.11, 0.05 + Math.max(0, Math.cos(f)) * 0.2 * beh, B.z + Math.sin(f) * 0.36 * beh).lerp(V[4].set(k * 0.13, B.y - 0.16 + Math.sin(f) * 0.05 * kmit, B.z - 0.72), s); if (this.bol && s < 1) D.y = Math.max(D.y, 0.05 + (B.y - 0.9) * (1 - s)); /* po odlepení nohy visia */
      noha(this.nohy[i], R, D, V[5].set(0, 0.5 * s, -1), 0.075); this.topky[i].position.copy(D).add(V[5].set(0, 0, -0.07)); this.topky[i].rotation.x = -0.5 * s;
      const kar = V[2].set(k * 0.2, B.y + 0.34, B.z - 0.02), pop = V[3].set(k * 0.22, this.kr.position.y - 6.45, this.kr.position.z); kost(this.pop[i], kar, pop, 0.014); // popruh od sedačky k šnúram
      const ram = V[4].set(k * 0.2, K.y - 0.06, K.z), b = i ? this.br : this.bl, ruka = V[5].set(k * (0.3 - 0.04 * b), pop.y + 0.12 - 0.5 * b - 0.12 * (1 - this.n), pop.z - 0.12 + 0.05 * b); this.ruky.poloz(i, ram, ruka, V[6].set(k, -0.4, 0.5), 0.05); }
  }
  /** pohľad z očí: kokpit sa pýta, kde má pilot ruky; drží brzdy pred sebou a ťahá ich dole. i = 0 ľavá, 1 pravá, D = dlaň (mení sa), E = oko */
  rukyKok(i, R, D, E) { const k = i ? 1 : -1, b = i ? this.br : this.bl; D.set(E.x + k * (0.3 - 0.05 * b), E.y + 0.24 - 0.5 * b, E.z - 0.3 + 0.06 * b); }
  /** bez pilota: padák rozprestretý na zemi pred štartom */
  odlozene(x, y, z, a) { this.telo.visible = this.tien.visible = false; this.G.visible = true; this.G.position.set(x, y, z); this.G.rotation.set(0, a, 0); this.kr.position.y = KRY; this.n = this.f = 0; const U = this.U; U.uN.value = U.uF.value = U.uK.value = 0; U.uG.value = -KRY; U.uV.value = 0.25; this.P.daj(0.016); }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.P.uprac(); for (const m of this.mats) m.dispose(); }
}
export { VISI };
