// Misia Elektrina šteklí (data/misie-elektrina.json, hkarci7): lazníčky zapájajú na lesnej železnici svetlo z elektrárne.
// Cestou sa z bubna na zadnej plošine odvíja drôt (drotvoz, súčasť src/radio-misie.js). Na mieste Karči pustí motor priskoro a lazníčku postriasa, potom vodič drží napätie v zelenom páse, kým sa rozsvecujú žiarovky, a nakoniec sa mu lazníčka odplatí.
// Je to rozprávka na smiech: nikto sa nezraní a na konci to lazníčka sama povie. Kroky druhého hráča sú v src/karci.js, miesta v src/domino.js.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Clen, POZY } from './clen.js';
import { HV, HM } from './modely/vagony/materialy.js';

/** odvíjanie drôtu: najviac km/h a na koľkých metroch */
export const DROT = { v: 8, dl: 300 };
/** úlohy so zapájaním: čo na mieste svieti a hrá */
export const SCENY = { xele13: { co: 'hrá rádio', mne: 'Korytárskom' }, xele14: { co: 'zvoní zvonček', mne: 'Dobroči' } };
/** priebeh v sekundách práce: lazníčka berie drôt, iskra, držanie napätia, odplata, záver */
export const CAS = { drot: 17, iskra: 25, drz: 55, kvit: 62, spolu: 66 };
const ZIAROVKY = 5, POISTKA_S = 5, POISTKA_DVAJA = 14;

/** napätie podľa plynu; väčšia obtiažnosť má užší zelený pás a motor viac kolíše */
export const PAS = { lahka: [185, 250, 4], normalna: [198, 246, 8], narocna: [206, 242, 11] };
export class Napatie {
  constructor(ob) { [this.od, this.po, this.kol] = PAS[ob] || PAS.normalna; this.plyn = 0.4; this.U = 0; this.z = 0; this.t = 0; this.vela = 0; this.poistka = 0; }
  pridaj(k) { if (this.poistka) return; this.plyn = Math.max(0.1, Math.min(1, this.plyn + k * 0.05)); }
  get ok() { return !this.poistka && this.U >= this.od && this.U <= this.po; }
  /** z = koľko žiaroviek svieti, každá motor trochu priškrtí; vráti true, keď práve vyletela poistka */
  krok(dt, z) { this.t += dt; this.z = z; const C = this.poistka ? 0 : 335 * this.plyn - 14 * z + Math.sin(this.t * 0.75) * this.kol; this.U += (C - this.U) * Math.min(1, dt * 1.8); this.vela = this.U > 268 ? this.vela + dt : 0; if (this.vela > 1.2 && !this.poistka) { this.poistka = 1; this.plyn = 0.4; this.vela = 0; return true; } return false; }
  oprav() { this.poistka = 0; }
}

/** hlásenie druhého hráča: 0 až 6 = hotové kroky, od 8 vyššie = práve vymenil poistku (párna a nepárna výmena sa líšia, aby sa dali rozoznať) */
export const krokD = (r) => (r < 8 ? r : (r - 8) % 6);
const m0 = (d) => Math.max(0, Math.round(d / 10) * 10);
/** časť vysielačky: drôt sa odvíja posledných 300 m pred cieľom */
export function pridajDrot(P) {
  P.z_drotvoz = function () { const k = this.h.trat.h.koniec(), d = k - DROT.dl - 25; if (!(k < 9000)) return null; const b = this.h.trat.bod(Math.max(60, d)); return b && { ...b, d: Math.max(60, d), dl: Math.min(DROT.dl, k - Math.max(60, d) - 25), t: `Drôt pripevníme pri trati a budeme ho odvíjať až do stanice. Posledných ${DROT.dl} m choďte krokom, najviac ${DROT.v} km/h, inak sa zamotá.` }; };
  P.k_drotvoz = function (s, dt, v, d) {
    if (d > 0) { s.txt = `Drôt sa začne odvíjať o ${m0(d)} m. Spomaľ na ${DROT.v} km/h.`; return; } s.odv = 1; s.pod = Math.min(1, -d / s.dl);
    if (this.rychlo(s, dt, DROT.v, 'Bubon sa roztočil a drôt sa zamotal. Lazníčky ho v stanici rozmotajú, ale nahlas pri tom rozprávajú.')) return;
    s.txt = v * 3.6 > DROT.v + 2 ? `Spomaľ na ${DROT.v} km/h, bubon sa točí príliš rýchlo!` : `Drôt sa pekne odvíja, ešte ${m0(s.dl + d)} m. Choď najviac ${DROT.v} km/h.`;
    if (d < -s.dl) this.hotovo(true, 'Drôt leží rovno popri trati. Teraz zastav v stanici.');
  };
}

const ruky = (G, a, b, za, zb) => { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); };
POZY.trasie = (G, t) => { const s = Math.sin(t * 47), c = Math.cos(t * 39); ruky(G, 1.35 + s * 0.22, 1.35 + c * 0.22, 0.5 + c * 0.16, -0.5 + s * 0.16); G.position.y += Math.abs(s) * 0.045; G.rotation.z = c * 0.055; G.rotation.x = s * 0.04; G.children[1].rotation.set(c * 0.1, s * 0.12, s * 0.09); };
POZY.smeje = (G, t) => { const s = Math.sin(t * 13); ruky(G, 0.75 + s * 0.05, 0.75 - s * 0.05, 0.42, -0.42); G.rotation.x = 0.1 + s * 0.035; G.children[1].rotation.x = 0.22 + s * 0.05; };
POZY.hrozi = (G, t) => { ruky(G, 0.15, 1.9 + Math.sin(t * 9) * 0.22, 0.25, -0.1); G.children[1].rotation.x = -0.05; };
const KARCI = { hore: 0x4a5a6a, dole: 0x2f3440, topanky: 0x211c18, ciapka: 0x5a4632, vlasy: 0x2a1c14, plet: 0xdca683, uniforma: 0, civil: 1 };

let ZI = null; const ziara = () => { if (ZI) return ZI; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,0.9)'); r.addColorStop(0.3, 'rgba(255,255,255,0.3)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return (ZI = new THREE.CanvasTexture(c)); };
let GD = null; const bubonG = () => { if (GD) return GD; const b = new Builder(); b.rod([-0.24, 0, 0], [0.24, 0, 0], 0.27, 0x2b2622, 18); for (const s of [-1, 1]) { b.rod([s * 0.24, 0, 0], [s * 0.29, 0, 0], 0.4, 0x9a7448, 20); for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3, c = Math.cos(a) * 0.36, d = Math.sin(a) * 0.36; b.rod([s * 0.3, c, d], [s * 0.3, -c, -d], 0.022, 0x6b4a2c, 6); } } b.rod([-0.36, 0, 0], [0.36, 0, 0], 0.03, 0x4a4d50, 8); return (GD = b.build()); };
/** dva stĺpiky so šnúrou žiaroviek, skrinka s poistkou a stolík s rádiom alebo zvončekom; pozdĺž osi z */
function stlpiky(zvonec) {
  const b = new Builder(); for (const s of [-1, 1]) b.rod([0, -0.3, s * 2.4], [0, 2.75, s * 2.4], 0.055, 0x6b4a2c, 8); let p = null; for (let i = 0; i <= 12; i++) { const z = -2.4 + i * 0.4, q = [0, 2.66 - (1 - (z / 2.4) ** 2) * 0.24, z]; if (p) b.rod(p, q, 0.011, 0x1c1c1e, 5); p = q; }
  b.box(0.11, 1.35, -2.4, 0.13, 0.42, 0.3, 0x8a8f88); b.box(0.185, 1.42, -2.4, 0.02, 0.1, 0.12, 0xc9b23a); b.rod([0, 1.56, -2.4], [0, 2.66, -2.4], 0.02, 0x1c1c1e, 6);
  b.box(0, 0.76, 1.55, 0.6, 0.05, 0.9, 0x8a6a42); for (const x of [-0.25, 0.25]) for (const z of [1.18, 1.92]) b.rod([x, -0.2, z], [x, 0.74, z], 0.025, 0x6b4a2c, 6); if (zvonec) { b.box(0, 0.84, 1.55, 0.2, 0.12, 0.24, 0x4a3524); b.rod([0, 0.9, 1.48], [0, 0.96, 1.48], 0.075, 0xc9a23a, 14); b.rod([0, 0.9, 1.65], [0, 0.96, 1.65], 0.06, 0xc9a23a, 14); } else { b.box(0, 0.94, 1.55, 0.24, 0.32, 0.5, 0x6b4326); b.box(0.125, 0.94, 1.66, 0.012, 0.22, 0.2, 0xb49a6a); for (const z of [1.38, 1.5]) b.rod([0.12, 0.86, z], [0.15, 0.86, z], 0.028, 0x2a1c14, 10); }
  return b.build();
}

export class Elektrina {
  /** h = { S, app, scene, ces, net, land, udal, radioM, dom() → Domino, karci() → Karci, volby, snd, toast, misia() = rozbehnutá misia, ob() = obtiažnosť, spol(), pes() = hráč chodí mimo vlaku } */
  constructor(h) { this.h = h; this.T = 0; this.key = ''; this.B = []; this.n = 0; this.pohlad = 0; this.tras = 0; this.o = new THREE.Object3D(); this.v = new THREE.Vector3(); }
  // ---------------------------------------------------------------- bubon a drôt
  /** je bubon naložený? vodič podľa úloh, druhý hráč podľa hlásenia vlaku */
  naloz(s) { const m = this.h.misia(); if (!this.h.S.sleduj) return !!(m && m.vl === 'hkarci7' && !m.koniec && m.kroky && m.kroky.L[0] && m.kroky.L[0].s && m.kroky.L[0].s !== 'ide'); const k = this.h.karci(), d = k.d; return !!(s && s.ja && d && d.kark && /^xele1[15]$/.test(d.kark[0] || '') && d.kar & 1); }
  krokBubon(s, dt) {
    const ano = this.naloz(s), B = ano && this.h.dom().h.loco().body; if (!ano) { if (this.bub) this.bub.visible = false; return; }
    if (!this.bub) { this.bub = new THREE.Mesh(bubonG(), HM); this.bub.castShadow = true; } if (this.bub.parent !== B) B.add(this.bub); this.bub.visible = true; this.bub.position.set(0.72, 1.24, 3.22); const r = this.h.radioM.s; if (r && r.k === 'drotvoz' && r.odv && !r.vys) { this.bub.rotation.x += Math.abs(this.h.S.v) * dt / 0.35; this.poloz(); }
  }
  /** ďalší kúsok drôtu na zem vedľa koľaje */
  poloz() {
    const w = this.h.dom().W(1.75, 3.3), y = this.h.ces.zem(w.x, w.z, w.y) + 0.03, p = this.pd; if (p && Math.hypot(w.x - p.x, w.z - p.z) < 1.5) return; this.pd = { x: w.x, y, z: w.z }; if (!p || Math.hypot(w.x - p.x, w.z - p.z) > 9) return;
    if (!this.dr) { this.dr = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.016, 0.016, 1, 5).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x1b1b1d }), 260); this.dr.count = 0; this.dr.frustumCulled = false; this.h.scene.add(this.dr); } if (this.dr.count >= 260) return; this.usek(this.dr, this.dr.count++, p, this.pd);
  }
  usek(M, i, a, b) { const { o } = this; o.position.set((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2); o.lookAt(b.x, b.y, b.z); o.scale.set(1, 1, Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z)); o.updateMatrix(); M.setMatrixAt(i, o.matrix); M.instanceMatrix.needsUpdate = true; }

  // ---------------------------------------------------------------- miesto zapájania
  postav(key) {
    const D = this.h.dom(), { net, land, scene, ces } = this.h, sm = D.sm || D.strana(); let naj = null; for (const s of [sm, -sm]) for (const [x, z] of [[4.4, 7.6], [4.4, 11], [6, 7.6], [4.4, -8], [7.5, 9]]) { let zle = 0; for (const u of [-2.6, 0, 2.6]) { const w = D.W(x * s, z + u); if (net.near(w.x, w.z, 4) < 2.6 || (land.vDome && land.vDome(w.x, w.z, 0.5))) zle++; } if (!naj || zle < naj.zle) naj = { zle, x: x * s, z, s }; if (!zle) break; }
    const w = D.W(naj.x, naj.z), y = ces.zem(w.x, w.z, w.y), G = (this.G = new THREE.Group()), m = new THREE.Mesh(stlpiky(key === 'xele14'), HV); m.castShadow = m.receiveShadow = true; G.add(m); G.position.set(w.x, y, w.z); G.rotation.y = D.uholVlaku() + (naj.s > 0 ? Math.PI : 0); scene.add(G); this.mi = naj;
    const g = new THREE.SphereGeometry(0.07, 12, 10); this.B = []; for (let i = 0; i < ZIAROVKY; i++) { const z = -1.8 + i * 0.9, q = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x5a5648 })), z0 = new THREE.Sprite(new THREE.SpriteMaterial({ map: ziara(), fog: false, color: 0xffd98a, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); z0.scale.setScalar(0.95); q.position.set(0, 2.56 - (1 - (z / 2.4) ** 2) * 0.24, z); q.add(z0); q.userData.z = z0; G.add(q); this.B.push(q); }
    this.isk = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.03, 0.03), new THREE.MeshBasicMaterial({ color: 0xfff0a0 }), 26); this.isk.frustumCulled = false; this.isk.visible = false; scene.add(this.isk); this.I = Array.from({ length: 26 }, () => ({ t: 9 })); this.dym = []; this.kab = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.016, 0.016, 1, 5).rotateX(Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x1b1b1d }), 16); this.kab.frustumCulled = false; scene.add(this.kab);
  }
  uprac() {
    this.vratPohlad(); const zah = (o) => { if (!o) return; o.removeFromParent(); o.traverse((q) => { if (q.geometry && !q.isSprite) q.geometry.dispose(); if (q.material && q.material !== HV && q.material !== HM) q.material.dispose(); }); };
    zah(this.G); zah(this.isk); zah(this.kab); for (const q of this.dym || []) zah(q.m); if (this.vl) for (const m of this.vl) zah(m); if (this.K) this.K.zahod(); this.G = this.isk = this.kab = this.K = this.vl = null; this.B = []; this.dym = []; this.key = ''; this.nap = null; this.anna = null; this.kon = 0; if (this.h.volby.je('elek')) this.h.volby.ukaz('elek', null);
  }
  reset() { this.uprac(); if (this.dr) { this.dr.removeFromParent(); this.dr.geometry.dispose(); this.dr.material.dispose(); this.dr.dispose(); this.dr = null; } this.pd = null; if (this.bub) this.bub.visible = false; }

  // ---------------------------------------------------------------- efekty
  iskry(x, y, z) { let n = 7; for (const q of this.I) if (q.t > 0.5 && n-- > 0) Object.assign(q, { t: 0, x, y, z, a: (Math.random() - 0.5) * 3.4, b: 1 + Math.random() * 2.2, c: (Math.random() - 0.5) * 3.4 }); this.isk.visible = true; }
  krokEfekty(dt) {
    if (!this.isk) return; const { o } = this; let zije = 0; this.I.forEach((q, i) => { q.t += dt; const a = q.t < 0.5; if (a) { zije = 1; q.b -= 9 * dt; q.x += q.a * dt; q.y += q.b * dt; q.z += q.c * dt; } o.position.set(q.x || 0, q.y || 0, q.z || 0); o.rotation.set(0, 0, 0); o.scale.setScalar(a ? 1 : 0.0001); o.updateMatrix(); this.isk.setMatrixAt(i, o.matrix); }); this.isk.visible = !!zije; this.isk.instanceMatrix.needsUpdate = true;
    for (const q of this.dym) { q.t += dt; const k = q.t / 2.4; q.m.visible = k < 1; if (k >= 1) continue; q.m.position.set(q.x + q.s * (0.12 + k * 0.28), q.y + k * 0.95, q.z); q.m.scale.setScalar(0.5 + k * 1.9); q.m.material.opacity = 0.55 * (1 - k); }
  }
  /** dym z uší: s = strana */
  dymi(c) { const g = c.g, r = Math.cos(c.a), z = -Math.sin(c.a); for (const s of [-1, 1]) { let q = this.dym.find((x) => x.t > 2.4); if (!q) { if (this.dym.length > 15) return; q = { m: new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), new THREE.MeshLambertMaterial({ color: 0xb9b6ae, transparent: true, depthWrite: false })) }; this.h.scene.add(q.m); this.dym.push(q); } Object.assign(q, { t: 0, s: s * r, x: c.x + r * s * 0.1, y: c.y + 1.52 * g.scale.y, z: c.z + z * s * 0.1 }); } }
  /** vlasy (a pri žene cíp šatky) dohora; k = 0 až 1 */
  vlasy(c, k, zena) {
    const H = c.g.children[1]; if (!H) return; let m = H.userData.elek; if (!m) { if (k <= 0) return; H.geometry && H.geometry.computeBoundingBox && H.geometry.computeBoundingBox(); const bx = new THREE.Box3(); H.traverse((q) => { if (q.isMesh) { q.geometry.computeBoundingBox(); bx.union(q.geometry.boundingBox); } }); const y = bx.max.y - 0.05, vl = zena ? 0x4a3020 : 0x2a1c14, b = new Builder(); for (let i = 0; i < 60; i++) { const a = i * 2.4, k = Math.sqrt((i + 0.5) / 60), r = k * 0.1, n = 0.19 - k * 0.06 + (i * 7 % 5) * 0.012; b.rod([Math.cos(a) * r, -k * k * 0.06, Math.sin(a) * r], [Math.cos(a) * (r + k * 0.13), n - k * k * 0.06, Math.sin(a) * (r + k * 0.13)], 0.0045, i % 3 ? vl : vl + 0x101010, 4); } if (zena) for (const s of [-1, 1]) b.rod([s * 0.02, 0, 0.13], [s * 0.1, 0.13, 0.22], 0.012, 0xb8362c, 5).rod([s * 0.1, 0.13, 0.22], [s * 0.15, 0.17, 0.26], 0.018, 0xb8362c, 5); m = new THREE.Mesh(b.build(), HV); m.position.y = y; H.add(m); H.userData.elek = m; (this.vl ||= []).push(m); }
    m.visible = k > 0.02; m.scale.set(1, Math.max(0.02, k), 1);
  }
  /** drôt vo vzduchu alebo na zemi: z bubna k ruke lazníčky alebo ku skrinke, jemne previsnutý */
  kabel(a, b) { let p = null; for (let i = 0; i <= 16; i++) { const k = i / 16, q = { x: a.x + (b.x - a.x) * k, y: Math.max(Math.min(a.y, b.y) - 1.2, a.y + (b.y - a.y) * k - Math.sin(k * Math.PI) * 0.7), z: a.z + (b.z - a.z) * k }; if (p) this.usek(this.kab, i - 1, p, q); p = q; } }

  // ---------------------------------------------------------------- pohľad na scénu
  ukaz() { const { S, app } = this.h; if (this.pohlad || S.sleduj || this.h.pes()) return; this.bolo = S.view; S.view = 1; app.dataset.view = 1; this.pohlad = 1; }
  vratPohlad() { if (!this.pohlad) return; const { S, app } = this.h; this.pohlad = 0; if (S.view === 1 && this.bolo !== undefined) { S.view = this.bolo; app.dataset.view = this.bolo; } }
  kamera(cam) {
    this.svetlo();
    if (!this.pohlad || !this.G) return; if (this.h.S.view !== 1) { this.pohlad = 0; return; } const { land } = this.h, A = this.anna; this.G.updateMatrixWorld(); if (!this.kam) { /* spredu na tvár lazníčky, spoza skrinky s poistkou */ const w = (x, z) => this.G.localToWorld(new THREE.Vector3(x, 0, z)); this.kam = [[-0.9, -5.4], [-2.3, -4.3], [-3, -3.4], [3.6, -5]].map(([x, z]) => w(x, z)).find((p) => !(land.vDome && land.vDome(p.x, p.z, 0.8))) || w(-0.9, -5.4); this.stred = w(0, -1); }
    const p = this.kam, c = this.stred, k = A ? 0.6 : 0, x = c.x + ((A ? A.x : 0) - c.x) * k, z = c.z + ((A ? A.z : 0) - c.z) * k, y0 = this.G.position.y; cam.position.set(p.x, Math.max(this.h.ces.zem(p.x, p.z, y0), y0) + 1.95, p.z); cam.fov = 44; cam.near = 0.2; const t = this.tras > 0 ? this.tras * 0.03 : 0; cam.lookAt(x + (Math.random() - 0.5) * t, y0 + 1.4 + (Math.random() - 0.5) * t, z + (Math.random() - 0.5) * t); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  }

  /** v noci svieti pri skrinke lampa, žiarovky ju zosilnia a iskra ňou blikne */
  svetlo() { const l = this.h.lampa, noc = this.h.noc(); if (!l || !this.G || noc < 0.25) return; const v = this.G.localToWorld(this.v.set(-1.3, 2.5, -2.6)); l.position.copy(v); l.intensity = (2.2 + this.n * 0.7 + (this.tras > 0 ? Math.random() * 6 : 0)) * noc; }
  // ---------------------------------------------------------------- priebeh
  /** rozpráva lazníčka alebo Karči */
  hovor(kto, t, ms = 6500) { this.h.toast(`<b>${kto}:</b> ${t}`, '', ms); }
  /** pokyn do riadku Teraz, kým sa zapája */
  pokyn() {
    if (!this.key || !this.u) return null; const g = this.u.g, N = this.nap; if (g < CAS.drot) return { t: 'Stoj a počkaj, lazníčka berie koniec drôtu.', p: 'Potom sa pripája elektrina.' }; if (g < CAS.iskra) return { t: 'Stoj, Karči pustil motor priskoro.', p: 'Nikomu sa nič nestalo.' };
    if (g < CAS.drz) return N && N.poistka ? { t: 'Počkaj, vymieňa sa poistka.', p: 'Napätie bolo priveľké. Skúsi sa to znova, bez trestu.' } : N && N.ok ? { t: 'Drž napätie v zelenom páse.', p: 'Ako sa žiarovky pripájajú, napätie klesá, trochu pridaj plyn.' } : { t: N && N.U > N.po ? 'Uber plyn, napätie je privysoké.' : 'Pridaj plyn, napätie je nízke.', p: 'Ručička má byť v zelenom páse.' }; return { t: 'Stoj, lazníčka má pre Karčiho ešte jednu úlohu.', p: 'Misia je skoro hotová.' };
  }
  panel() {
    const { volby } = this.h, u = this.u, N = this.nap, g = u.g; if (g < CAS.iskra || g >= CAS.drz || !N) { if (volby.je('elek')) volby.ukaz('elek', null); return; } const zn = (k) => () => { N.pridaj(k); this.h.snd.beep(k > 0 ? 620 : 480, 0.04); this.kresli(); };
    const P = (U) => Math.max(0, Math.min(100, (U - 60) / 2.6)); volby.ukaz('elek', { nadpis: 'Napätie elektrárne', pod: '', text: N.poistka ? '<b>Teraz:</b> Poistka vyletela, vymieňa sa nová. Potom to skús s menším plynom.' : `<b>Teraz:</b> Drž ručičku v zelenom páse, kým svieti celá šnúra a ${SCENY[this.key].co}.<span class="mt-elu" style="display:block;position:relative;height:16px;margin:8px 0 2px;border-radius:8px;background:linear-gradient(90deg,#3b5f86 0 ${P(N.od)}%,#3d9a55 ${P(N.od)}% ${P(N.po)}%,#b8862f ${P(N.po)}% ${P(266)}%,#b23b30 ${P(266)}%)"><i style="position:absolute;top:-4px;width:4px;height:24px;margin-left:-2px;border-radius:2px;background:#fff;box-shadow:0 0 3px #000;left:0"></i></span><span class="mt-eluv" style="display:block;font-variant-numeric:tabular-nums"></span>`, volby: N.poistka ? [] : [{ t: 'Pridať plyn', main: 1, f: zn(1) }, { t: 'Ubrať plyn', f: zn(-1) }] }); this.kresli();
  }
  kresli() { const N = this.nap, E = this.h.volby.el, i = N && E.querySelector('.mt-elu i'), t = N && E.querySelector('.mt-eluv'); if (i) i.style.left = Math.max(0, Math.min(100, (N.U - 60) / 2.6)) + '%'; if (t) { const x = `${Math.round(N.U / 2) * 2} V, plyn ${Math.round(N.plyn * 100)} %, svieti ${this.n} z ${ZIAROVKY}`; if (t.textContent !== x) t.textContent = x; } }
  /** druhý hráč vo dvojici: { i, n } = koľko krokov svojej práce už urobil */
  druhy() { const K = this.h.karci(), d = K.d, i = d && d.vediem && d.rola === 'domino' && this.h.spol.druhy() ? K.teraz() : -1; const r = d && d.karp && d.karp[0] === i ? d.karp[1] : 0; return i >= 0 ? { d, i, r, n: krokD(r) } : null; }
  /** časová os vodiča; u.g je práca udalosti, ktorú pridáva src/udalosti.js */
  vodic(u, dt) {
    const D = this.druhy(), g0 = this.g0 ?? 0; this.u = u; if (g0 < CAS.drot && u.g >= CAS.drot && D && D.n < 2 && (this.tc = (this.tc || 0) + dt) < 45) u.g = CAS.drot - 0.01; /* najprv musí druhý hráč podať drôt */
    if (u.g >= CAS.iskra && u.g < CAS.drz + 1 && !this.drzane) {
      const N = (this.nap ||= new Napatie(this.h.ob())); if (N.krok(dt, this.n)) { this.h.snd.beep(140, 0.35); this.h.snd.hit(0.35, 120); this.pc = (this.pc || 0) + 1; this.tp = 0; this.pr = D ? D.r : 0; const c = this.miestoSkrinky(); this.iskry(c.x, c.y, c.z); this.h.toast('Poistka vyletela. Nič sa nestalo, vymení sa a skúsi sa to znova.'); if (D) this.h.karci().posli({ akcia: 'karstoj', i: D.i, n: this.pc, hvizd: 1 }); }
      if (N.poistka) { this.tp += dt; if (this.tp > (D ? POISTKA_DVAJA : POISTKA_S) || (D && D.r >= 8 && D.r !== this.pr && this.tp > 1)) N.oprav(); } if (!N.ok) u.g = Math.max(CAS.iskra, Math.min(u.g, g0)); this.n = N.poistka ? 0 : Math.min(ZIAROVKY, Math.floor((u.g - CAS.iskra) / (CAS.drz - CAS.iskra) * (ZIAROVKY + 0.6) + (N.ok || u.g > CAS.iskra ? 0.3 : 0))); if (u.g >= CAS.drz) { this.drzane = 1; this.n = ZIAROVKY; }
    }
    if (this.drzane && !this.kv && u.g >= CAS.drz && this.h.karci().caka()) u.g = CAS.drz + 0.01; else if (this.drzane && u.g >= CAS.drz) this.kv = 1; this.g0 = u.g; return u.g;
  }
  miestoSkrinky() { this.G.updateMatrixWorld(); const v = this.G.localToWorld(this.v.set(0.2, 1.4, -2.4)); return { x: v.x, y: v.y, z: v.z }; }
  krok(dt) {
    this.T += dt; const D = this.h.dom(), s = D && D.s, { S } = this.h; if (!D) return; if (s || this.bub) this.krokBubon(s, dt); if (this.dr && !this.naloz(s) && !this.key) { this.dr.removeFromParent(); this.dr.dispose(); this.dr = null; this.pd = null; }
    const key = s && s.stoji && SCENY[s.key] ? s.key : ''; if (!key) { if (this.key) { this.kon += dt; if (this.kon > 25 || Math.abs(S.v) > 2.5 || !S.run) this.uprac(); else { this.vratPohlad(); if (this.h.volby.je('elek')) this.h.volby.ukaz('elek', null); this.postavy(dt, 99); this.krokEfekty(dt); } } return; }
    if (key !== this.key) { this.uprac(); this.key = key; this.n = 0; this.g0 = 0; this.tc = this.pc = this.kv = this.drzane = this.faza = this.kon = 0; this.kam = null; this.gv = 0; this.postav(key); }
    let g; if (S.sleduj) { /* druhý hráč: podľa vlastnej práce */ const p = s.p || 0; this.gv = Math.max(p < 2 ? 0 : p < 6 ? CAS.drot : CAS.drz, Math.min(p < 2 ? CAS.drot - 0.1 : p < 6 ? CAS.drz - 0.1 : 99, this.gv + dt)); g = this.gv; this.n = Math.max(0, Math.min(ZIAROVKY, p < 3 ? 0 : p < 6 ? (p - 2) * 1.5 | 0 : ZIAROVKY)); } else { const u = this.h.udal.u; if (!u || u.k !== key) return; g = this.vodic(u, dt); this.panel(); const p = this.pokyn(); if (p && u.q.stoji !== p.t) { u.q = { ...u.q, stoji: p.t, nav: p }; this.h.udal.kresli(1); } }
    this.postavy(dt, g); this.krokEfekty(dt); this.B.forEach((q, i) => { const a = i < this.n; q.material.color.setHex(a ? 0xffe9b0 : 0x5a5648); q.userData.z.material.opacity = a ? 0.8 + Math.sin(this.T * 21 + i) * 0.02 : 0; });
    if (this.n >= ZIAROVKY && g > CAS.iskra && !this.hralo) { this.hralo = 1; const t = key === 'xele14' ? [1320, 1320, 1320, 1320] : [523, 659, 784, 659, 523, 659, 784, 1046]; t.forEach((f, i) => setTimeout(() => this.h.snd.beep(f, 0.14), i * 190)); } if (!this.n) this.hralo = 0;
  }
  postavy(dt, g) {
    const D = this.h.dom(), q = D.L && D.lk === this.key && D.L[0], c = q && q.dnu === -1 ? q.c : null, { mi } = this; if (!this.G) return; if (c && !this.anna) { this.anna = c; this.faza = 0; } const A = c && this.anna; const sk = this.miestoSkrinky(), F = this.faza;
    if (!A) { this.kab.visible = false; return; } const bub = D.W(0.72, 3.3); bub.y += 0; const by = D.h.loco().body.position.y + 1.2, sv = D.uholVlaku(), kam = (x, z) => D.W(x, z), otoc = (p) => Math.atan2(-(p.x - A.x), -(p.z - A.z)); void sv;
    if (F < 1) { this.faza = 1; A.zrus(); const w = kam(1.95 * mi.s, 4.1); A.chod(w.x, w.z); A.cakaj(1e6, 'tlaci', undefined); if (!this.h.S.sleduj) this.ukaz(); this.hovor('Lazníčka Anna', 'Podajte mi ten drôt, ja ho zapojím. A motor nechajte na pokoji, kým nepoviem!'); }
    if (F === 1 && g > CAS.drot - 5.5) { this.faza = 2; A.zrus(); const w = kam(mi.x - mi.s * 0.75, mi.z + (mi.s > 0 ? 2.4 : -2.4)); /* skrinka je na konci šnúry */ const z = { x: sk.x + (kam(mi.x - mi.s, mi.z).x - kam(mi.x, mi.z).x) * 0.55, z: sk.z + (kam(mi.x - mi.s, mi.z).z - kam(mi.x, mi.z).z) * 0.55 }; void w; A.chod(z.x, z.z, 2.1); A.cakaj(1e6, 'praca', Math.atan2(-(sk.x - z.x), -(sk.z - z.z))); }
    if (F === 2 && g >= CAS.drot && !(A.U[0] && A.U[0].u === 'chod')) { this.faza = 3; this.tf = 0; A.zrus(); A.cakaj(1e6, 'trasie', otoc(sk)); this.hovor('Karči', 'Počul som „zapoj“? Tak zapájam!', 3500); if (this.h.snd.radio) this.h.snd.radio(0.5); }
    this.tf = (this.tf || 0) + dt; if (F === 3) { this.tras = 1; if ((this.ti = (this.ti || 0) - dt) < 0) { this.ti = 0.11; this.iskry(sk.x, sk.y, sk.z); this.h.snd.beep(70 + Math.random() * 60, 0.09); this.h.snd.beep(1500 + Math.random() * 1700, 0.03); } this.vlasy(A, Math.min(1, this.tf * 3), 1); if (this.tf > 2.9) { this.faza = 4; this.tf = 0; this.tras = 0; A.zrus(); A.cakaj(1e6, 'smeje'); this.hovor('Lazníčka Anna', 'Karči! Veď som ešte nič nepovedala! Ale také šteklenie nemajú ani v kúpeľoch.'); } }
    if (F === 4) { if ((this.ti = (this.ti || 0) - dt) < 0 && this.tf < 3.4) { this.ti = 0.45; this.dymi(A); } this.vlasy(A, Math.max(0.35, 1 - this.tf * 0.09), 1); if (this.tf > 3 && A.U[0] && A.U[0].poza === 'smeje' && this.tf < 6) { A.zrus(); const w = kam(3, 1); A.cakaj(1e6, 'hrozi', otoc(w)); } if (this.tf > 6 && A.U[0] && A.U[0].poza === 'hrozi') { A.zrus(); A.cakaj(1e6, 'volny', otoc(this.G.position)); } if (g >= CAS.drz && g < 98) { this.faza = 5; this.tf = 0; A.zrus(); A.cakaj(1e6, 'tlaci'); if (!this.K) { const w = kam(0, 3.35); this.K = new Clen({ scene: this.h.scene, ces: this.h.ces }, HV, KARCI); this.K.na(w.x, w.z, w.y); this.K.r = 2.6; } const w = { x: A.x + (A.x - sk.x) * 1.5, z: A.z + (A.z - sk.z) * 1.5 }; this.K.chod(w.x, w.z); this.K.cakaj(1e6, 'tlaci', Math.atan2(-(A.x - w.x), -(A.z - w.z))); this.hovor('Lazníčka Anna', 'Svieti to krásne. Karči, poď sem na chvíľku a len mi podrž tento drôt.', 4500); this.ukaz(); } }
    if (F === 5) { A.U[0] && this.K && (A.U[0].a = otoc(this.K)); if (g > CAS.drz + 4.2 && this.K && this.K.U[0] && this.K.U[0].u !== 'chod') { this.faza = 6; this.tf = 0; this.K.zrus(); this.K.cakaj(1e6, 'trasie'); A.zrus(); A.cakaj(1e6, 'smeje', otoc(this.K)); } }
    if (F === 6) { this.tras = 1; const k = this.K; if ((this.ti = (this.ti || 0) - dt) < 0) { this.ti = 0.11; this.iskry(k.x + (A.x - k.x) * 0.4, k.y + 1.15, k.z + (A.z - k.z) * 0.4); this.h.snd.beep(70 + Math.random() * 60, 0.09); this.h.snd.beep(1500 + Math.random() * 1700, 0.03); } this.vlasy(k, Math.min(1, this.tf * 3), 0); if (this.tf > 2.3) { this.faza = 7; this.tf = 0; this.tras = 0; k.zrus(); k.cakaj(1e6, 'volny'); this.hovor('Lazníčka Anna', 'Tak, a sme si kvit! Ale zapamätajte si: v skutočnosti sa drôtu pod prúdom nikdy nedotýkajte.', 9000); } }
    if (F === 7 && this.K) { if ((this.ti = (this.ti || 0) - dt) < 0 && this.tf < 3) { this.ti = 0.45; this.dymi(this.K); } this.vlasy(this.K, Math.max(0.5, 1 - this.tf * 0.05), 0); if (this.tf > 4) this.vratPohlad(); }
    if (this.K) { this.K.krok(dt, this.T); const m = D.h.loco().body.userData.karci; if (m) m.visible = false; } this.kab.visible = this.faza >= 1; this.kabel({ x: bub.x, y: by, z: bub.z }, this.faza < 3 ? { x: A.x, y: A.y + 1.05, z: A.z } : sk);
  }
}
