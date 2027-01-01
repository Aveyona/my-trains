// Život na letisku Lisková: mechanik pri sude s benzínom, inštruktor s papiermi, človek s fotoaparátom, upratovač pri garážach a traktor s kosačkou, ktorý kosí popri dráhe.
// Nad trávou visí vo vzduchu sokol myšiar a vysoko krúži myšiak lesný, oba druhy sú na slovenských letiskách bežné. K tomu zvuky: traktor, spev škovránka nad lúkou a volanie sokola.
// Kde kto je, vychádza zo spoločného času, všetci hráči vidia to isté a serverom sa nič neposiela. Na telefóne (úsporná podoba) je všetko vypnuté, v noci a v daždi je letisko prázdne.
// Rovnaké pre My Trains aj My Planes. Ďalšie letisko: pridať mu miesta do MIESTA a zavolať z jeho triedy krok(dt).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { ZivotDepa } from './zivot-depa.js';
import { monterky, papier, metla } from './odev.js';
import { model } from './vozidla.js';
import { nah } from './plan-aut.js';
import { zoStavby, KX, KY } from './letisko-lety.js';
import { REF, DRAHY } from './letisko-udaje.js';
import { geom } from './letisko-prvky.js';
import { vysielacka, kombineza } from './odev.js';

const DOSAH = 420, V_TRAKTOR = 2.4, SLOT = 3600, mat = new THREE.MeshLambertMaterial({ vertexColors: true }), mat2 = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
/** miesta v súradniciach areálu (x = pozdĺž haly na východ, z = od dráhy na juh, src/modely/stavby/letisko-liskova.js) */
const MIESTA = { sud: [-33, -48.6], garaze: [[-16.6, -8.5], [-16.6, 2.5]], dvere: [5, -12.6], stojisko: [11.6, -42.5], vyhliad: [[15, -17.5], [24, -21]], dvor: [-31, 1.5] };
/** nad ktorými miestami visí sokol [východ, sever od vzťažného bodu letiska] a okolo čoho krúži myšiak */
const LOV = [[-60, -110], [20, -90], [70, -150], [-120, -70], [-10, -170]], KRUH = [-40, -160]; // v súradniciach areálu: lúka medzi halou a dráhou
/** sud s benzínom na dvojkolesovom vozíku s ručnou pumpou, bedňa s náradím, kliny a kužele */
export function veci() {
  const b = new Builder(); b.rod([-0.45, 0.62, 0], [0.45, 0.62, 0], 0.29, 0x2c5fa3, 14).rod([-0.46, 0.62, 0], [-0.44, 0.62, 0], 0.3, 0xd9d9d4, 14).rod([0.44, 0.62, 0], [0.46, 0.62, 0], 0.3, 0xd9d9d4, 14);
  for (const z of [-0.36, 0.36]) b.rod([-0.1, 0.24, z - 0.04], [-0.1, 0.24, z + 0.04], 0.24, 0x1c1d1f, 12).rod([-0.5, 0.3, z * 0.8], [0.75, 0.3, z * 0.8], 0.02, 0x6d7478, 5); b.rod([0.75, 0.3, -0.29], [0.75, 0.3, 0.29], 0.02, 0x6d7478, 5).rod([0.55, 0, 0], [0.55, 0.3, 0], 0.025, 0x6d7478, 5).rod([-0.5, 0.3, 0], [-1.1, 0.75, 0], 0.02, 0x6d7478, 5);
  b.rod([0.2, 0.9, 0], [0.2, 1.35, 0], 0.03, 0xb5312c, 7).rod([0.2, 1.3, 0], [0.42, 1.38, 0], 0.014, 0x2b2d30, 5).rod([0.2, 1.1, 0], [0.5, 0.95, 0.3], 0.018, 0x17181a, 5).rod([0.5, 0.95, 0.3], [0.9, 0.12, 0.55], 0.018, 0x17181a, 5);
  b.box(1.5, 0.16, -0.7, 0.55, 0.3, 0.28, 0xb5312c).box(1.5, 0.33, -0.7, 0.57, 0.04, 0.3, 0x8a2622).box(2.2, 0.09, 0.2, 0.22, 0.18, 0.14, 0xe9b52c).box(2.55, 0.09, 0.2, 0.22, 0.18, 0.14, 0xe9b52c);
  for (let i = 0; i < 3; i++) b.rod([3.2 + i * 1.6, 0, 1.6], [3.2 + i * 1.6, 0.5, 1.6], 0.14, 0xe8601c, 8).box(3.2 + i * 1.6, 0.02, 1.6, 0.36, 0.04, 0.36, 0x1c1d1f);
  const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; return m;
}
/** traktor so žacím strojom vzadu */
export function traktor() { const G = new THREE.Group(), t = new THREE.Mesh(model(12, true), mat), b = new Builder(); b.box(0, 0.32, 2.9, 2.7, 0.22, 1.5, 0xb5312c).box(0, 0.5, 2.1, 0.5, 0.16, 0.6, 0x2b2d30).box(0, 0.14, 2.9, 2.74, 0.12, 1.54, 0x1c1d1f); for (const x of [-1.2, 1.2]) b.rod([x - 0.05, 0.16, 3.5], [x + 0.05, 0.16, 3.5], 0.16, 0x1c1d1f, 8); const k = new THREE.Mesh(b.build(), mat); t.castShadow = k.castShadow = true; G.add(t, k); return G; }
/** vták zhora hnedý, zdola svetlý: telo s chvostom a dve krídla na pántoch; r = rozpätie v m, c = farby [chrbát, brucho, konce krídel] */
export function vtak(r, c) {
  const G = new THREE.Group(), b = new Builder(), l = r * 0.42; b.rod([0, 0, -l * 0.5], [0, 0, l * 0.25], r * 0.045, c[0], 6).rod([0, 0.005, -l * 0.62], [0, 0, -l * 0.5], r * 0.035, c[1], 6).tri([0, 0, l * 0.2], [-r * 0.07, 0, l * 0.62], [r * 0.07, 0, l * 0.62], c[0]); G.add(new THREE.Mesh(b.build(), mat2));
  const K = [-1, 1].map((s) => { const k = new Builder(), w = r / 2, h = r * 0.13; k.quad([0, 0, -h], [0, 0, h], [s * w * 0.55, 0, h * 0.9], [s * w * 0.55, 0, -h * 0.8], c[0]); k.tri([s * w * 0.55, 0, -h * 0.8], [s * w * 0.55, 0, h * 0.9], [s * w, 0, h * 0.25], c[2]); const m = new THREE.Mesh(k.build(), mat2); G.add(m); return m; });
  G.visible = false; return { G, K };
}

export class LetiskoZivot {
  /** L = LetiskoLiskova (jeho h: scene, net, land, snd, center, cas(), E(), rok(), poc(), lahke()) */
  constructor(L) { this.L = L; this.h = L.h; this.G = null; this.raw = null; this.t = 0; this.tS = 0; this.tV = 8; this.tK = 40; this.zd = new ZivotDepa(this.h.scene, { postupne: 1, zem: (x, z, y) => this.h.land.y(x, z, null) ?? y }); }
  /** bod areálu → scéna */
  P([u, v]) { return this.W(zoStavby([u, v])); }
  /** [východ, sever] od vzťažného bodu → scéna */
  W([E, N]) { const { net } = this.h; return [net.X((REF[0] + E / KX) * 1e7), net.Z((REF[1] + N / KY) * 1e7)]; }
  reset() { this.zd.reset(); for (const g of this.G || []) { this.h.scene.remove(g); g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } this.G = null; this.tr = this.so = this.my = null; this.ticho(); }
  /** je deň a neprší? V noci a v daždi na letisku nikto nie je a vtáky nelovia. */
  den() { const { E, poc } = this.h, a = poc && poc(); return (E ? E() : 1) > 0.12 && !(a && (a.dazd > 0.25 || a.sneh > 0.25)); }
  postav() {
    const { scene, land } = this.h, [sx, sz] = this.P(MIESTA.sud), y = land.y(sx, sz, null); if (y === null) return false; this.y0 = y;
    const v = veci(); v.position.set(sx, y, sz); v.rotation.y = Math.atan2(-0.2814, 0.9596) + 0.5; this.tr = traktor(); this.so = vtak(0.75, [0x7d4a2b, 0xd8c6a4, 0x2a2420]); this.my = vtak(1.25, [0x5a4632, 0xcdbb9c, 0x2e261e]); this.G = [v, this.tr, this.so.G, this.my.G]; for (const g of this.G) scene.add(g);
    const B = (p, a) => [...this.P(p), a], [g0, g1] = MIESTA.garaze, [f0, f1] = MIESTA.vyhliad, kDrahe = Math.atan2(-(this.P([0, -60])[0] - this.P([0, 0])[0]), -(this.P([0, -60])[1] - this.P([0, 0])[1]));
    const q = (o, vyb, B0, r, co) => { const c = this.zd.clen(y, o, vyb, B0[0][0], B0[0][1], B0[0][2] || 0); this.zd.slucka(c, B0, r, co); };
    q({ hore: 0x2a4f86, dole: 0x2a4f86 }, { doplnky: monterky(0) }, [[sx + 1.1, sz + 0.9, kDrahe + 2.2], B([-17.5, -6], kDrahe + 1.6), [sx + 1.1, sz + 0.9, kDrahe + 2.2]], 1.15, [26, 'klaci']);
    q({ hore: 0x6a7a4a, dole: 0x3a3a3c, vlasy: 0x8a857c }, { nastroj: papier }, [B(MIESTA.dvere, kDrahe), B(MIESTA.stojisko, kDrahe - 1.5), B([2, -30], kDrahe)], 1.1, [14, 'zapisuje']);
    q({ hore: 0xb5312c, dole: 0x33415a, vlasy: 0x3a2618 }, {}, [B(f0, kDrahe), B(f1, kDrahe + 0.3)], 0.9, [18, 'foti']);
    q({ hore: 0x3a6a4a, dole: 0x3a6a4a }, { doplnky: monterky(0), nastroj: metla }, [B(g0, kDrahe + 1.57), B(g1, kDrahe + 1.57)], 0.32, [1.2, 'zameta']); this.zd.C[this.zd.C.length - 1].c.vzdy = 'zameta';
    return true;
  }
  /** traktor: v hodinách, keď sa kosí, ide popri južnom okraji dráhy tam a späť, inak stojí na dvore */
  /** pás pri dráhe, ktorý traktor kosí: dva konce v scéne */
  pas() {
    const { a, b, w } = DRAHY[0], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n = [dy / l, -dx / l], o = w / 2 + 7, A = this.W([a[0] + n[0] * o + dx * 0.04, a[1] + n[1] * o + dy * 0.04]), B = this.W([b[0] + n[0] * o - dx * 0.04, b[1] + n[1] * o - dy * 0.04]); return [A, B];
  }
  dvor() { return [...this.P(MIESTA.dvor), 0.4]; }
  lovBod(i) { return this.P(LOV[i % LOV.length]); }
  kruhBod() { return this.P(KRUH); }
  traktorKde(T) {
    const [A, B] = this.pas(), [dvx, dvz, dva] = this.dvor();
    if (nah(Math.floor(T / SLOT), 611) > 0.45) return { x: dvx, z: dvz, a: dva, v: 0 };
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]), P = 2 * L / V_TRAKTOR, e = (T % P) / P, k = e < 0.5 ? e * 2 : 2 - e * 2, s = e < 0.5 ? 1 : -1; return { x: A[0] + (B[0] - A[0]) * k, z: A[1] + (B[1] - A[1]) * k, a: Math.atan2(-(B[0] - A[0]) * s, -(B[1] - A[1]) * s), v: V_TRAKTOR };
  }
  /** sokol myšiar: 26 s visí na mieste s rýchlym trepotom, potom preletí na ďalšie miesto; myšiak krúži bez mávania */
  vtaky(T, dt, den) {
    const { land } = this.h, S = this.so, M = this.my; S.G.visible = M.G.visible = den; if (!den) return;
    const k = Math.floor(T / 34), e = T - k * 34, i = (n) => this.lovBod(Math.floor(nah(n, 907) * 5)), A = i(k), B = i(k + 1), u = e < 26 ? 0 : (e - 26) / 8, h = u * u * (3 - 2 * u), x = A[0] + (B[0] - A[0]) * h, z = A[1] + (B[1] - A[1]) * h, y0 = land.y(x, z, this.y0); { // kde krajina ešte nie je načítaná, letí vo výške letiska
      const visi = e < 26, vy = 16 + 5 * Math.sin(k * 1.7) + (visi ? 0.25 * Math.sin(T * 2.1) : 3 * Math.sin(u * Math.PI)); S.G.position.set(x, y0 + vy, z); S.G.rotation.set(visi ? 0.5 : 0.08, visi ? 0.6 + 0.2 * Math.sin(T * 0.3) : Math.atan2(-(B[0] - A[0]), -(B[1] - A[1])), 0, 'YXZ'); const m = visi ? Math.sin(T * 44) * 0.55 : Math.sin(T * 24) * 0.45; S.K[0].rotation.z = m; S.K[1].rotation.z = -m; this.sokol = [x, y0 + vy, z];
    }
    const [cx, cz] = this.kruhBod(), f = T * 0.11, R = 55 + 15 * Math.sin(T * 0.013), mx = cx + Math.cos(f) * R, mz = cz + Math.sin(f) * R, my = land.y(cx, cz, this.y0);
    M.G.position.set(mx, my + 150 + 25 * Math.sin(T * 0.02), mz); M.G.rotation.set(0, Math.atan2(Math.sin(f), -Math.cos(f)), -0.3, 'YXZ'); M.K[0].rotation.z = -0.16; M.K[1].rotation.z = 0.16; // krídla do plytkého V
  }
  // ------------------------------------------------------------ zvuky
  ticho() { const Z = this.Z; this.Z = null; if (!Z || Z.c.state === 'closed') return; Z.g.gain.setTargetAtTime(0, Z.c.currentTime, 0.2); for (const o of Z.o) o.stop(Z.c.currentTime + 1.5); setTimeout(() => Z.g.disconnect(), 1800); }
  /** krátke tóny vtáka: n slabík od hz so stúpaním alebo klesaním, do skupiny Príroda */
  spev(hz, n, dl, medzera, sila, sklz = 0, chvenie = 0) {
    const { snd } = this.h, c = snd.c; if (!c || !snd.g) return; let t = c.currentTime + 0.03; for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = c.createGain(), f = hz * (1 + (Math.random() - 0.5) * chvenie); o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.linearRampToValueAtTime(f * (1 + sklz), t + dl); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(sila, t + dl * 0.25); g.gain.linearRampToValueAtTime(0.0001, t + dl); o.connect(g); g.connect(snd.g.priroda); o.start(t); o.stop(t + dl + 0.02); t += dl + medzera * (0.7 + Math.random() * 0.6); }
  }
  zvuky(dt, den, tr, c) {
    const { snd, rok } = this.h, a = snd.c; if (!a || !snd.g || !snd.buf) return; if (this.Z && this.Z.c !== a) this.Z = null;
    if (!this.Z) { const o1 = a.createOscillator(), o2 = a.createOscillator(), s = a.createBufferSource(), f = a.createBiquadFilter(), fs = a.createBiquadFilter(), gs = a.createGain(), g = a.createGain(); o1.type = 'sawtooth'; o1.frequency.value = 31; o2.type = 'square'; o2.frequency.value = 62.5; s.buffer = snd.buf; s.loop = true; f.type = 'lowpass'; f.frequency.value = 420; fs.type = 'bandpass'; fs.frequency.value = 1700; fs.Q.value = 0.8; gs.gain.value = 0.5; g.gain.value = 0; o1.connect(f); o2.connect(f); s.connect(fs); fs.connect(gs); gs.connect(g); f.connect(g); g.connect(snd.g.okolie); for (const o of [o1, o2, s]) o.start(); this.Z = { c: a, g, o: [o1, o2, s] }; }
    const d = Math.hypot(tr.x - c.x, tr.z - c.z); this.Z.g.gain.setTargetAtTime(den && tr.v ? 0.16 / (1 + (d / 28) ** 2) : 0, a.currentTime, 0.3); // traktor počuť asi do 200 m
    if (!den) return; const r = rok ? rok() : 'leto', D = Math.hypot(this.x - c.x, this.z - c.z), bl = Math.max(0, 1 - D / DOSAH);
    if ((r === 'jar' || r === 'leto') && (this.tV -= dt) < 0) { this.tV = 1.2 + Math.random() * 5; this.spev(3600 + Math.random() * 1500, 5 + (Math.random() * 9 | 0), 0.07, 0.035, 0.012 * bl, (Math.random() - 0.5) * 0.5, 0.25); } // škovránok: dlhé trilky vysoko nad lúkou
    if (this.sokol && (this.tK -= dt) < 0) { this.tK = 35 + Math.random() * 70; const s = Math.hypot(this.sokol[0] - c.x, this.sokol[2] - c.z); if (s < 160) this.spev(2700, 7, 0.09, 0.05, 0.03 / (1 + s / 40), 0.12, 0.03); } // sokol: ostré „kli-kli-kli“
  }
  krok(dt) {
    (this.ine ||= new LetiskaZivot(this.L)).krok(dt); // ostatné letiská z mapy
    const { h, L } = this, { net, center } = h; if (!net.raw || !L.miesta() || L.id !== 'liskova' || (h.lahke && h.lahke())) { if (this.G) this.reset(); return; }
    if (this.raw !== net.raw) { this.reset(); this.raw = net.raw; [this.x, this.z] = this.P([0, -30]); } // pri štarte v inej stanici sa posunie počiatok krajiny
    if ((this.t -= dt) <= 0) { this.t = 1.1; const D = Math.hypot(center.x - this.x, center.z - this.z); this.bl = D < DOSAH + 600; if (!this.bl && this.G) this.reset(); else if (this.bl && !this.G && !this.postav()) this.G = null; this.d = this.den(); }
    this.zije(dt);
  }
  /** pohyb všetkého, čo je postavené */
  zije(dt) {
    const { h } = this, { center, cas } = h; if (!this.G) return; const T = cas(), den = this.d, tr = this.traktorKde(T), y = h.land.y(tr.x, tr.z, null);
    this.tr.visible = y !== null; if (y !== null) { this.tr.position.set(tr.x, y, tr.z); this.tr.rotation.y = den || !tr.v ? tr.a : this.tr.rotation.y; if (!den && tr.v) { const [x, z, a] = this.dvor(), yd = h.land.y(x, z, null); if (yd !== null) this.tr.position.set(x, yd, z); this.tr.rotation.y = a; } }
    for (const q of this.zd.C) q.c.g.visible = den && !q.c.prec; if (den) this.zd.krok(dt); this.vtaky(T, dt, den); this.zvuky(dt, den, den ? tr : { ...tr, v: 0 }, center);
  }
}

const vnutri = (P, x, z) => { let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v; };
/**
 * Život na ostatných letiskách z mapy (assets/letiska.json): žije vždy to najbližšie do 1,8 km. Miesta sa vyberú z údajov letiska:
 * ľudia a veci stoja na najväčšej odstavnej ploche (bez nej pri okraji dráhy), traktor kosí pás pri hlavnej dráhe, sokol loví na druhej strane dráhy.
 * Medzinárodné a vojenské letisko má riadiaceho vo veste s vysielačkou a servisnú dodávku, športové pilota v kombinéze pri sude s benzínom.
 */
export class LetiskaZivot extends LetiskoZivot {
  constructor(L) { super(L); this.a = null; this.pl = null; }
  /** miesta podľa údajov letiska, null = letisko bez dráhy */
  plan(a) {
    const { net, land } = this.h, lt = land.up.let, G = (a.prvky || []).map((u) => lt.prvok(u.k)).filter(Boolean).map((u) => geom(net, u)), R = G.filter((g) => g.q === 0).sort((p, q) => q.L - p.L), r = R[0]; if (!r) return null;
    const AP = G.filter((g) => g.q === 2).map((g) => { const n = g.pts.length, x = g.pts.reduce((s, p) => s + p[0], 0) / n, z = g.pts.reduce((s, p) => s + p[1], 0) / n; return { g, x, z, S: (g.x1 - g.x0) * (g.z1 - g.z0), ok: vnutri(g.pts, x, z) }; }).filter((q) => q.ok && q.S > 300).sort((p, q) => q.S - p.S);
    const velke = a.typ === 'medzinarodne' || a.typ === 'vojenske', ap = AP[0], k = nah(net.X(a.p[0]) * 0.01 | 0, 433) < 0.5 ? -1 : 1, s = ap ? Math.sign((ap.x - r.x) * r.nx + (ap.z - r.z) * r.nz) || 1 : k, o = r.W + 7;
    const kde = ap ? [ap.x, ap.z] : [r.x + r.dx * r.L * 0.55 * k + r.nx * s * (r.W + 16), r.z + r.dz * r.L * 0.55 * k + r.nz * s * (r.W + 16)], bok = (u, d) => [r.x + r.dx * r.L * u + r.nx * d, r.z + r.dz * r.L * u + r.nz * d];
    return { r, s, velke, kde, ap2: AP[1] ? [AP[1].x, AP[1].z] : null, smer: Math.atan2(-r.dx, -r.dz), pas: [bok(-0.92, s * o), bok(0.92, s * o)], dvor: [...bok(-0.92, s * (o + 9)), Math.atan2(-r.dx, -r.dz) + 0.3], lov: [-140, -60, 10, 80, 150].map((m, i) => bok(Math.max(-0.9, Math.min(0.9, m / r.L)), -s * (r.W + 25 + i * 9))), kruh: bok(0.2, -s * (r.W + 120)) };
  }
  pas() { return this.pl.pas; }
  dvor() { return this.pl.dvor; } // keď nekosí, stojí v tráve na konci pásu
  lovBod(i) { return this.pl.lov[i % 5]; }
  kruhBod() { return this.pl.kruh; }
  postav() {
    const { scene, land } = this.h, { kde: [sx, sz], smer, velke, ap2 } = this.pl, y = land.y(sx, sz, null); if (y === null) return false; this.y0 = y;
    const v = veci(); v.position.set(sx, y, sz); v.rotation.y = smer + 0.5; this.tr = traktor(); this.so = vtak(0.75, [0x7d4a2b, 0xd8c6a4, 0x2a2420]); this.my = vtak(1.25, [0x5a4632, 0xcdbb9c, 0x2e261e]); this.G = [v, this.tr, this.so.G, this.my.G];
    if (velke) { const d = new THREE.Mesh(model(2, true), mat), c = Math.cos(smer), s = Math.sin(smer), x = sx - c * 7 + s * 5, z = sz + s * 7 + c * 5, yd = land.y(x, z, y); d.position.set(x, yd, z); d.rotation.y = smer + 1.2; d.castShadow = true; this.G.push(d); } // servisná dodávka
    for (const g of this.G) scene.add(g);
    const c = Math.cos(smer), s = Math.sin(smer), M = (u, w, a = 0) => [sx + c * u - s * w, sz - s * u - c * w, smer + a], q = (o, vyb, B, r, co) => { const e = this.zd.clen(y, o, vyb, B[0][0], B[0][1], B[0][2] || 0); this.zd.slucka(e, B, r, co); };
    if (velke) {
      q({ hore: 0x2a4f86, dole: 0x2a4f86 }, { doplnky: monterky(0, null, 0xd8f028), nastroj: vysielacka }, [M(8, 10, 0), M(8, 22, 0), M(-4, 16, 1.57)], 1.1, [16, 'volny']); // riadiaci plochy vo veste
      q({ hore: 0x3a6a4a, dole: 0x3a6a4a }, { doplnky: monterky(0, null, 0xff7a1a) }, [M(1.1, 0.9, 2.2), M(-7, 5, 1.6), M(1.1, 0.9, 2.2)], 1.15, [24, 'klaci']); // mechanik pri náradí
      if (ap2) { const [x, z] = ap2; q({ hore: 0x4a5866, dole: 0x2b3440, vlasy: 0x9a958c }, { doplnky: monterky(0xf1f1ec, null, 0xd8f028), nastroj: papier }, [[x, z, smer], [x + c * 14, z - s * 14, smer + 1.57], [x - s * 9, z - c * 9, smer]], 1, [12, 'zapisuje']); } // kontrola na druhej ploche
    } else {
      q({}, { doplnky: kombineza(0x56684a) }, [M(1.1, 0.9, 2.2), M(6, 7, 0), M(1.1, 0.9, 2.2)], 1.1, [22, 'klaci']); // pilot si chystá stroj
      q({ hore: 0x6a7a4a, dole: 0x3a3a3c, vlasy: 0x8a857c }, { nastroj: papier }, [M(-5, 3, 0), M(7, 12, -1.2), M(-3, 10, 0)], 1.05, [14, 'zapisuje']); // inštruktor
    }
    return true;
  }
  krok(dt) {
    const { h } = this, { net, center, land } = h, lt = land.up && land.up.let; if (!net.raw || !lt || (h.lahke && h.lahke())) { if (this.G) this.reset(); return; }
    if ((this.t -= dt) <= 0) {
      this.t = 1.3; let a = null, m = 1800; for (const l of lt.L) { if (l.zr || l.id === 'liskova' || !l.p) continue; const d = Math.hypot(net.X(l.p[0]) - center.x, net.Z(l.p[1]) - center.z); if (d < m) { m = d; a = l; } }
      if (a !== this.a || this.raw !== net.raw || this.ver !== lt.ver) { this.reset(); this.a = a; this.raw = net.raw; this.ver = lt.ver; this.pl = a ? this.plan(a) : null; if (this.pl) [this.x, this.z] = this.pl.kde; }
      if (this.pl && !this.G && !this.postav()) this.G = null; this.d = this.den();
    }
    if (this.pl) this.zije(dt);
  }
}
