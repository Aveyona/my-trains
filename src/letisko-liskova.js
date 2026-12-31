// Letisko Lisková naživo: vetrový rukáv, tabule „POZOR LETISKO!“, rogalo na stojisku a let hráča s ním. Každý majiteľ letiska má svoje rogalo, preto ho nikto nemôže obsadiť.
// Areál je v src/modely/stavby/letisko-liskova.js, Cessna a vírnik v src/letisko-lety.js, misie v src/rogalo-misie.js. Lietať smie len majiteľ letiska.
import * as THREE from 'three';
import { Builder } from './build.js';
import { textMat } from './world.js';
import { REF } from './letisko-udaje.js';
import { zoStavby, KX, KY } from './letisko-lety.js';
import { RogaloModel } from './rogalo-model.js';
import { RogaloMisie } from './rogalo-misie.js';

const stred = (x, a, b) => Math.max(a, Math.min(b, x)), uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const STOJ = [8, -45], SMER = 0.285; // stojisko v súradniciach areálu a smer k dráhe
export const DOLET = 20000, VAROVANIE = 18000, STROP = 350; // m od letiska a m nad terénom
const V_VZLET = 13.5, V_LET = 24, RUKAV = [22.6, 4.85], TABULE = [[71, 109.3, 2.05], [113.1, -32.6, -1.05]];
const km = (d) => (d < 950 ? Math.round(d / 10) * 10 + ' m' : (d / 1000).toFixed(1).replace('.', ',') + ' km');
const CSS = '.mt-rog{position:absolute;right:16px;bottom:16px;z-index:3;min-width:150px;padding:10px 14px;border-radius:14px;background:rgba(12,15,10,.72);color:#f4f1e8;text-align:center;pointer-events:none}.mt-rog b{font:600 30px/1 BarlowC,sans-serif;font-variant-numeric:tabular-nums}.mt-rog small{display:block;font-size:12px;color:#c3cbb9}.mt-rog .r{display:flex;gap:16px;justify-content:center}.mt-rog .s{display:flex;gap:8px;align-items:center;justify-content:center;margin-top:7px;font-size:13px}.mt-rog svg{width:20px;height:20px;fill:#ffd84a}@media(max-height:480px){.mt-rog{padding:6px 10px;min-width:130px}.mt-rog b{font-size:23px}}';

/** let rogalom; správa sa ako auto hráča (peso.auto), kláves E alebo tlačidlo vystúpiť volá von() */
export class Let {
  constructor(l, T, m = null) {
    Object.assign(this, { l, h: l.h, T, m, vz: 0, let: 0, dl: 9, dk: 9, tret: 1, tM: 1, mys: 9, ly: T.a, lp: -0.12, cas: 0, naj: 0, km: 0, dom: 0, zv: 0, ag: 0, vr: 0 });
    if (!document.getElementById('mt-rog-css')) { const c = document.createElement('style'); c.id = 'mt-rog-css'; c.textContent = CSS; document.head.append(c); }
    const e = (this.hud = document.createElement('div')); e.className = 'mt-rog'; e.innerHTML = '<div class="r"><span><b></b><small>km/h</small></span><span><b></b><small>m nad zemou</small></span></div><div class="s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l7 19-7-4-7 4z"/></svg><span></span></div>'; this.h.ui.append(e); this.mo = new RogaloModel(this.h.scene); this.zvukZap();
  }
  uprac() { this.uz = 1; this.hud.remove(); this.mo.uprac(); this.h.volby.ukaz('auto', null); this.zvukVyp(); }
  dnu() { return !this.tret; }
  vidno() { return false; }
  // ------------------------------------------------------------ zvuk dvojtaktného motora
  zvukZap() { const { snd } = this.h, c = snd.c; if (!c || !snd.out) return; const o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'square'; f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(snd.out); o.start(); o2.start(); this.Z = { c, o, o2, f, g }; }
  zvukVyp() { const Z = this.Z; this.Z = null; if (!Z || Z.c.state === 'closed') return; Z.g.gain.setTargetAtTime(0, Z.c.currentTime, 0.15); Z.o.stop(Z.c.currentTime + 1); Z.o2.stop(Z.c.currentTime + 1); setTimeout(() => Z.g.disconnect(), 1200); }
  zvuk() { if (this.h.snd.c && (!this.Z || this.Z.c !== this.h.snd.c)) { this.Z = null; this.zvukZap(); } const Z = this.Z; if (!Z) return; const t = Z.c.currentTime, k = this.zv, hz = 42 + 62 * k; Z.o.frequency.setTargetAtTime(hz, t, 0.12); Z.o2.frequency.setTargetAtTime(hz * 1.51, t, 0.12); Z.f.frequency.setTargetAtTime(260 + 520 * k, t, 0.15); Z.g.gain.setTargetAtTime((0.025 + 0.06 * k) * (this.h.snd.rad ? 0.35 : 1), t, 0.12); }
  // ------------------------------------------------------------ let
  /** zem pod rogalom v m scény; null = krajina tam ešte nie je */
  zem(x, z) { const { land } = this.h, m = land.t && land.at(x, z); return m ? m[0] : null; }
  /** prečo sa tu nedá bezpečne pristáť; '' = dá sa */
  zle(x, z) {
    const { land, net } = this.h, m = land.at(x, z); if (!m) return ''; if (m[2] > 140) return 'voda'; if (land.vDome(x, z, 1.2)) return 'dom'; if (net.near(x, z, 5) < 3.5) return 'kolaj'; if (m[3] > 120) return 'les'; const s = Math.sin(this.T.a), k = Math.cos(this.T.a), a = this.zem(x - s * 6, z - k * 6), b = this.zem(x + s * 6, z + k * 6), c = this.zem(x + k * 6, z - s * 6), d = this.zem(x - k * 6, z + s * 6); return Math.max(Math.abs((a ?? m[0]) - (b ?? m[0])), Math.abs((c ?? m[0]) - (d ?? m[0]))) > 3.4 ? 'svah' : '';
  }
  krok(dt, f, r) {
    const T = this.T, p = this.h.peso(), { look } = this.h; dt = Math.min(dt, 0.1); this.cas += dt; if (this.caka) f = r = 0; const a0 = T.a, g = this.zem(T.x, T.z), dal = Math.max(20, T.v * 3), g1 = this.zem(T.x - Math.sin(T.a) * dal, T.z - Math.cos(T.a) * dal);
    if (g === null || (!this.let && g1 === null)) { this.nac = 1; if (g !== null) T.v *= Math.exp(-dt * 5); } else { this.nac = 0; if (this.let) this.vzduch(dt, f, r, g, g1 ?? g); else this.poZemi(dt, f, r, g); }
    if (this.uz) return; const mo = this.let ? (f > 0 ? 1 : f < 0 ? 0.3 : 0.66) : f > 0 ? 1 : 0.08; this.zv += (mo - this.zv) * Math.min(1, dt * 2.5); T.ot = 0.35 + this.zv; this.zvuk(); this.mo.G.visible = true; this.mo.daj(T, dt, g); this.mo.telo.visible = this.mo.di.visible = !!this.tret; if (!this.tret) this.mo.vr.visible = false; this.ag = g === null ? this.ag : T.y - g; this.naj = Math.max(this.naj, this.ag);
    Object.assign(p, { x: T.x, y: T.y, z: T.z, oko: T.y, px: T.x, pz: T.z, vy: 0 });
    if (Math.abs(look.yaw - this.ly) + Math.abs(look.pitch - this.lp) > 1e-4) this.mys = 0; else this.mys += dt; look.yaw += uhol(T.a - a0); if (this.mys > 2.2 && T.v > 2) { const j = Math.min(1, dt * 1.6); look.yaw += uhol(T.a - look.yaw) * j; look.pitch += ((this.let ? -0.2 : -0.13) - look.pitch) * j; } this.ly = look.yaw; this.lp = look.pitch;
    if ((this.tM += dt) > 0.2) { this.tM = 0; const W = []; for (let n = 0; n < 4500; n += 150) W.push([T.x - Math.sin(T.a) * n, T.z - Math.cos(T.a) * n, n]); p.way = W; if (this.m) this.m.krok(this); if (!this.uz) this.panel(); }
  }
  poZemi(dt, f, r, g) {
    const T = this.T; let a = -T.v * 0.05 - (T.v > 0 ? 0.35 : 0); if (f > 0) a += 4.4 * f * Math.max(0, 1 - (T.v / 17) ** 2); else if (f < 0) a += 5.5 * f; T.v = Math.max(0, T.v + a * dt); if (T.v < 0.05 && f <= 0) T.v = 0;
    T.a -= r * dt * 0.75 * Math.min(1, T.v / 3) * (T.v > 9 ? 9 / T.v : 1); const d = T.v * dt, x = T.x - Math.sin(T.a) * d, z = T.z - Math.cos(T.a) * d, w = d ? this.zle(x - Math.sin(T.a) * 1.6, z - Math.cos(T.a) * 1.6) : '';
    if (w && w !== 'svah' && !this.zle(T.x, T.z)) { if (T.v > 1.5) this.h.toast({ voda: 'Ďalej je voda, otoč sa.', dom: 'Pozor, budova! Otoč sa.', kolaj: 'Cez koľaje rogalo po zemi neprejde.', les: 'Ďalej je les, otoč sa.' }[w]); T.v = 0; if (r) T.a -= r * dt * 0.8; } else { T.x = x; T.z = z; this.km += d; }
    if (T.v < 0.2 && f > 0 && w) T.a -= (r || 0) * dt * 0.8; const y = this.zem(T.x, T.z) ?? g; T.y += (y - T.y) * Math.min(1, dt * 14); const L = this.zem(T.x - Math.sin(T.a) * 1.5, T.z - Math.cos(T.a) * 1.5) ?? y; T.p += (stred(Math.atan2(L - y, 1.5), -0.3, 0.3) - T.p) * Math.min(1, dt * 6); T.r += (r * T.v * 0.008 - T.r) * Math.min(1, dt * 4);
    if (T.v > V_VZLET && f > 0) { this.let = 1; this.vz = 0.8; this.tV = this.cas; this.vzlet = (this.vzlet || 0) + 1; }
  }
  vzduch(dt, f, r, g, g1) {
    const T = this.T, { land } = this.h, D = this.odLetiska(), H = T.y - g, dolu = f < -0.2;
    if (D > DOLET) this.dom = 1; else if (D < DOLET - 900) this.dom = 0; if (this.dom) { const u = uhol(this.kLetisku() - T.a); if (Math.abs(u) > 0.15) r = u > 0 ? -1 : 1; }
    T.r += (r * 0.52 - T.r) * Math.min(1, dt * 1.8); T.a -= 9.81 * Math.tan(T.r) / Math.max(14, T.v) * dt * 1.15; const vm = dolu ? (H < 14 ? 16 : 27) : f > 0.2 ? 20 : V_LET; T.v += stred(vm - T.v, -2.2 * dt, 2 * dt);
    // nad kopcom rogalo stúpa samo, nízko nad zemou mäkko dosadne
    const dom = !dolu && land.vDome(T.x - Math.sin(T.a) * 45, T.z - Math.cos(T.a) * 45, 4), min = dom ? 32 : 13, H1 = T.y - Math.max(g, g1); let vc = f > 0.2 ? 4 * f : dolu ? -4.2 : 0; if (dolu) vc = Math.max(vc, -Math.max(0.7, H * 0.32)); else if (H1 < min) vc = Math.max(vc, Math.min(9, 1.5 + (min - H1) * 0.6)); if (dolu && H1 < 4 && H > 12) vc = Math.max(vc, -0.5); if (H > STROP && vc > 0) vc = 0; if (H > STROP + 25) vc = Math.min(vc, -2.5);
    this.vz += stred(vc - this.vz, -5 * dt, 5 * dt); const d = T.v * dt; T.x -= Math.sin(T.a) * d; T.z -= Math.cos(T.a) * d; T.y += this.vz * dt; this.km += d; T.p += (stred(this.vz * 0.05, -0.22, 0.24) - T.p) * Math.min(1, dt * 2.5); const z = this.zem(T.x, T.z) ?? g;
    if (!dolu && T.y < z + 1.5 && this.cas - this.tV > 4) T.y = z + 1.5; const w = T.y - z < 9 && (T.y - z < 0.4 || land.vDome(T.x, T.z, 1)) ? this.zle(T.x, T.z) : ''; if (w) return void this.nudzove(w); if (T.y <= z + 0.05 && (dolu || this.vz <= 0) && this.cas - this.tV > 1) { T.y = z; this.let = 0; this.vz = 0; T.r *= 0.3; this.h.snd.hit(0.25, 70); this.pristal = 1; }
  }
  odLetiska() { return Math.hypot(this.T.x - this.l.x, this.T.z - this.l.z); }
  kLetisku() { return this.k(this.l.sx, this.l.sz); }
  k(x, z) { return Math.atan2(-(x - this.T.x), -(z - this.T.z)); }
  /** pristátie tam, kde sa nedá: nikomu sa nič nestane, hráč je späť na letisku */
  nudzove(w) { const t = { voda: 'Pod tebou bola voda', dom: 'Priletel si príliš nízko k budove', kolaj: 'Na koľajach sa pristávať nedá', les: 'Medzi stromami sa pristávať nedá', svah: 'Svah bol príliš strmý' }[w]; this.h.snd.hit(0.5, 60); this.spat(`${t}, bolo to núdzové pristátie. Nič sa ti nestalo, záchranári ťa odviezli späť na letisko.`, 'bad'); }
  /** koniec letu a návrat pešo na letisko */
  async spat(t, c = 'ok') { if (this.caka) return; this.caka = 1; const { l, h } = this; if (this.m) this.m.prerus(c === 'bad' ? 'nudz' : 'spat'); l.koniec(); try { await l.naLetisko(); h.toast(t, c); } catch { h.toast('Letisko sa nepodarilo načítať, skús to znova.', 'bad'); } }
  von() {
    const T = this.T, { toast } = this.h; if (this.caka) return; if (this.let) return toast('Vystúpiť môžeš, až keď pristaneš.'); if (T.v > 0.6) return toast('Vystúpiť môžeš, až keď rogalo stojí.'); if (this.m && this.m.drzi && this.m.drzi(this)) return;
    const p = this.h.peso(), s = Math.sin(T.a), k = Math.cos(T.a), x = T.x - k * 1.9, z = T.z + s * 1.9, doma = Math.hypot(T.x - this.l.sx, T.z - this.l.sz) < 1200, y = this.zem(x, z) ?? T.y; if (this.m) this.m.prerus('vystup'); this.l.koniec(doma ? null : { x: T.x, y: T.y, z: T.z, a: T.a, p: 0, r: 0 }); Object.assign(p, { x, y, z, oko: y, vy: 0, px: x, pz: z, tri: null, L: [], dk: 0.8, pa: T.a }); this.h.look.pitch = p.tretia ? -0.08 : 0; toast(doma ? 'Vystúpil si. Mechanik odtlačí rogalo na jeho miesto pri hangári.' : 'Vystúpil si, rogalo ťa tu počká.');
  }
  // ------------------------------------------------------------ pohľad a panel
  kamera(cam) {
    const T = this.T, { look } = this.h, cp = Math.cos(look.pitch), fx = -Math.sin(look.yaw) * cp, fy = Math.sin(look.pitch), fz = -Math.cos(look.yaw) * cp; cam.rotation.order = 'YXZ'; cam.rotation.set(look.pitch, look.yaw, this.tret ? 0 : -(T.r || 0) * 0.5); if (!this.tret) { cam.position.set(T.x, T.y + 1.5, T.z); return; }
    const d = this.dl, y = T.y + 1.8 - fy * d + 0.08 * d, x = T.x - fx * d, z = T.z - fz * d, g = this.zem(x, z); cam.position.set(x, Math.max(y, (g ?? -1e9) + 0.5), z);
  }
  pohlad() { this.tret = this.tret ? 0 : 1; this.h.toast(this.tret ? 'Pohľad na rogalo zvonku.' : 'Pohľad pilota.'); }
  priblizenie(k) { if (!this.tret) return false; this.dl = stred(this.dl * k, 6, 30); return true; }
  popis() { return ['Rogalo', this.let ? '' : this.T.v < 0.6 ? 'Vystúpiť' : '']; }
  stav() { return { cas: Math.round(this.cas), km: +(this.km / 1000).toFixed(2), vyska: Math.round(this.ag) }; }
  /** čo má hráč teraz urobiť */
  teraz() {
    const { touch } = this.h, T = this.T, D = this.odLetiska(), h = touch ? 'kruh vľavo hore' : 'W', d = touch ? 'kruh dole' : 'S', b = touch ? 'kruhom do strán' : 'A a D'; if (this.nac) return 'Pripravuje sa krajina…'; if (this.dom) return 'Ďalej palivo nestačí, rogalo sa samo otáča k letisku.'; if (this.let && D > VAROVANIE) return `Palivo sa míňa, otoč sa späť k letisku. Zatáčaš ${b}.`;
    if (!this.let) return T.v > 2 ? this.pristal && T.v < 13 ? `Brzdi: drž ${d}. Ak chceš letieť ďalej, drž ${h}.` : `Drž ${h}, pri 50 km/h sa rogalo samo odlepí. Smer drž ${b}.` : `Na vzlet drž ${h} a mier na voľnú lúku alebo dráhu.${this.vzlet ? '' : ' Pri 50 km/h sa rogalo samo zdvihne.'}`;
    if (this.ag < 25 && this.vz < 0) return `Pristávaš. Drž ${d}, tesne nad zemou rogalo samo spomalí.`; if (this.cas - (this.tV || 0) < 14) return `Letíš! Drž ${h} a stúpaj, zatáčaš ${b}. Keď pustíš, rogalo drží výšku.`; return `Výšku drží samo. ${h} stúpa, ${d} klesá a pristane, ${b} zatáčaš.`;
  }
  panel() {
    const T = this.T, B = this.hud.querySelectorAll('b'), s = this.hud.querySelector('.s'), C = (this.m && this.m.ciel && this.m.ciel()) || { x: this.l.sx, z: this.l.sz, n: 'letisko' }, D = Math.hypot(C.x - T.x, C.z - T.z), da = (e, t) => { if (e.textContent !== t) e.textContent = t; }; da(B[0], '' + Math.round(T.v * 3.6)); da(B[1], '' + Math.max(0, Math.round(this.ag))); s.firstChild.style.transform = `rotate(${-uhol(this.k(C.x, C.z) - this.h.look.yaw)}rad)`; da(s.lastChild, `${C.n} ${km(D)}`);
    if (this.caka) return this.h.volby.ukaz('auto', null); const dom = { t: 'Vrátiť sa na letisko', f: () => this.spat('Si späť na letisku.') }, ra = { t: 'Rádio', f: () => this.h.radio() }, M = this.m; if (M) return this.h.volby.ukaz('auto', M.panel(this, [dom, ra]));
    const V = this.l.misie.vysledok(); if (V) return this.h.volby.ukaz('auto', V); this.h.volby.ukaz('auto', { nadpis: 'Motorové rogalo', text: '<b>Teraz:</b> ' + this.teraz(), volby: [...(this.let ? [] : this.l.misie.tlacidla()), dom, ra] });
  }
}

export class LetiskoLiskova {
  static Let = Let;
  /** h = rozhranie šoféra z main.js (src/sofer.js) a cas() = spoločný čas servera */
  constructor(h) { Object.assign(this, { h, J: null, t: 0, blizko: 0, O: [], cudzie: new Map(), nechane: null }); this.misie = new RogaloMisie(h, this); this.lon = REF[0] + zoStavby(STOJ)[0] / KX; this.lat = REF[1] + zoStavby(STOJ)[1] / KY; }
  /** miesta v súradniciach scény, až keď je načítaná sieť */
  miesta() { const { net } = this.h; if (this.x !== undefined || !net.raw) return !!net.raw; const P = (q) => { const [E, N] = zoStavby(q); return [net.X((REF[0] + E / KX) * 1e7), net.Z((REF[1] + N / KY) * 1e7)]; }; this.x = net.X(REF[0] * 1e7); this.z = net.Z(REF[1] * 1e7); [this.sx, this.sz] = P(STOJ); [this.rx, this.rz] = P(RUKAV); return true; }
  /** vetrový rukáv na stožiari a dve tabule pri poľnej ceste cez dráhu */
  postav() {
    const { scene, net, land } = this.h, b = new Builder(); b.rod([0, 0, 0], [0, 6.2, 0], 0.06, 0xe8e8e4, 8); b.rod([0, 6.1, 0], [0.5, 6.1, 0], 0.025, 0x8a8f94); b.rod([0, 0, 0], [0, 0.25, 0], 0.25, 0xb9b6ad, 10); const m = new THREE.MeshLambertMaterial({ vertexColors: true }), G = new THREE.Group(); G.add(new THREE.Mesh(b.build(), m)); G.position.set(this.rx, land.y(this.rx, this.rz) + 4.4, this.rz); scene.add(G); // stojí na hrebeni haly
    this.kus = []; let p = G, d = 0; const km2 = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const g = new THREE.CylinderGeometry(0.36 - i * 0.045, 0.32 - i * 0.045, 0.56, 12, 1, true).rotateZ(Math.PI / 2).translate(0.28, 0, 0), k = new Builder(); k.geo(g, i % 2 ? 0xf6f6f2 : 0xe8601c); const q = new THREE.Mesh(k.build(), km2), u = new THREE.Group(); u.add(q); u.position.set(d, i ? 0 : 6.1, 0); p.add(u); this.kus.push(u); p = u; d = 0.55; } this.O.push(G);
    this.tm ||= textMat(['POZOR', 'LETISKO!'], { bg: '#fff', fg: '#c01818', w: 512, h: 320 }); for (const [E, N, a] of TABULE) { const x = net.X((REF[0] + E / KX) * 1e7), z = net.Z((REF[1] + N / KY) * 1e7), t = new Builder(); t.rod([-0.55, 0, 0], [-0.55, 2, 0], 0.035, 0x8a8f94); t.rod([0.55, 0, 0], [0.55, 2, 0], 0.035, 0x8a8f94); t.box(0, 1.6, 0, 1.36, 0.86, 0.03, 0xb01616); const g = new THREE.Group(), n = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.78), this.tm); n.position.set(0, 1.6, 0.022); g.add(new THREE.Mesh(t.build(), m), n); g.rotation.y = a; g.position.set(x, land.y(x, z), z); scene.add(g); this.O.push(g); }
  }
  zmaz() { for (const g of this.O) { this.h.scene.remove(g); g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } this.O = []; this.kus = null; }
  /** rogalo smie obsluhovať len majiteľ letiska (majiteľ hry 31. 12.); server polohu cudzieho rogala nezapíše */
  moj() { return !!(this.misie.D && this.misie.D.ma); }
  /** rogalo, ku ktorému hráč pešo prišiel */
  pri(x, z, y) { const p = this.h.peso(); if (this.J || !this.moj() || !p.on || p.vo || !this.miesta() || this.h.zamknute()) return null; const n = this.nechane && Math.hypot(x - this.nechane.x, z - this.nechane.z) < 3.2, s = !n && Math.hypot(x - this.sx, z - this.sz) < 3.4; return (n || s) && Math.abs(this.h.land.y(x, z, y) - y) < 2.5 ? { meno: 'Motorové rogalo', co: 'Sadnúť si a letieť', vojdi: () => this.sadni() } : null; }
  /** chodec na letisku: čo má urobiť, aby letel */
  pesi(p) {
    const { volby, S, touch, klaves } = this.h, D = Math.hypot(p.x - this.sx, p.z - this.sz), tu = S.run && p.on && !p.vo && !p.auto && this.blizko && D < 260 && !this.h.zamknute(); if (!tu) { if (this.pan) { this.pan = 0; volby.ukaz('rogalo', null); } return; } this.pan = 1; const pri = D < 3.4, V = this.misie.vysledok(); if (V) return volby.ukaz('rogalo', V);
    const spat = S.cest ? [{ t: 'Späť na nástupište', f: () => p.naPeron() }] : [];
    if (!this.moj()) return volby.ukaz('rogalo', { nadpis: 'Letisko Lisková', text: this.h.uid && !this.misie.D ? 'Overujem, či je letisko tvoje…' : 'Lietať na rogale môže len majiteľ letiska. Letisko si kúpiš v Mojom biznise, na mape klikni na Letisko Lisková.', volby: spat });
    volby.ukaz('rogalo', { nadpis: 'Letisko Lisková', text: `<b>Teraz:</b> ${pri ? `Sadni si do rogala ${touch ? 'tlačidlom dole' : 'klávesom ' + klaves('ukon')} a leť.${this.misie.veta()}` : `Choď k motorovému rogalu na tráve za budovou, je ${km(Math.max(10, D))} od teba.`}`, volby: [...(pri ? [{ t: 'Letieť', main: 1, f: () => this.sadni() }, ...this.misie.tlacidla()] : [{ t: 'Prejsť k rogalu', f: () => this.naLetisko() }]), ...spat] });
  }
  /** m = misia zo src/rogalo-misie.js */
  sadni(m = null) {
    const p = this.h.peso(), { land, look, online, toast } = this.h; if (this.J || !this.moj() || !p.on || p.vo) return null; const n = !m && this.nechane && Math.hypot(p.x - this.nechane.x, p.z - this.nechane.z) < 6 ? this.nechane : null, x = n ? n.x : this.sx, z = n ? n.z : this.sz; this.nechane = null; this.pan = 0; this.h.volby.ukaz('rogalo', null); this.J = p.auto = new Let(this, { x, z, y: land.y(x, z, p.y), a: n ? n.a : SMER, v: 0, p: 0, r: 0, ot: 0 }, m); look.yaw = this.J.T.a; look.pitch = -0.13; this.h.zmena(); if (online()) online().skor(); if (!m) toast(this.h.touch ? 'Kruhom vľavo dole letíš: hore plyn a stúpanie, dole klesanie a brzda, do strán zatáčanie.' : 'W = plyn a stúpanie, S = klesanie a brzda, A a D = zatáčanie, C = pohľad.'); return this.J;
  }
  koniec(nechaj = null) { const J = this.J, p = this.h.peso(); if (!J) return; this.J = p.auto = null; J.uprac(); p.way = null; this.nechane = nechaj; this.h.zmena(); const on = this.h.online(); if (on) on.skor(); }
  /** z karty v Mojom biznise alebo zo stanice: rozbehnutú jazdu to nesmie prerušiť */
  async letiet() { const { S, toast, esc } = this.h, p = this.h.peso(); if (this.J) return; if (S.run && !(S.cest && p.on && !p.vo && !p.auto)) return toast('Najprv dokonči jazdu alebo vystúp z vlaku, potom môžeš ísť na letisko.', 'bad'); toast('Ideš na letisko Lisková…'); this.misie.tN = 0; /* možno ho práve kúpil */ try { await this.naLetisko(); } catch (e) { toast(esc(e.message || 'Skús to znova.'), 'bad'); } }
  /** tlačidlo do panela cestujúceho v stanici Lisková zastávka */
  tlacidlo() { const p = this.h.peso(); if (this.J || !this.moj() || !this.miesta() || !p.on || p.vo || p.auto) return null; const s = (this.sta ||= this.h.net.stations.find((q) => q.name === 'Lisková zastávka')); return s && Math.hypot(s.x - p.x, s.z - p.z) < 300 ? { t: 'Na letisko k rogalu', f: () => this.letiet() } : null; }
  /** hráč sa ocitne pešo pri rogale na letisku */
  async naLetisko() { const { S, net, land, cestStart, presunBod, peso, look } = this.h; this.miesta(); if (!S.run || !peso().on || peso().vo) await cestStart(net.stations.findIndex((s) => s.name === 'Lisková zastávka')); await presunBod(this.lon - 2.2 / KX, this.lat + 1.6 / KY); look.yaw = Math.atan2(-(this.sx - peso().x), -(this.sz - peso().z)); this.nechane = null;
    const p = peso(); for (let i = 0; i < 200 && p.on && !p.auto && !land.at(p.x, p.z); i++) { p.y = p.oko = 0; p.vy = 0; p.drzY = 1; await new Promise((r) => setTimeout(r, 100)); } if (p.on && !p.auto && land.at(p.x, p.z)) { p.y = p.oko = land.y(p.x, p.z); p.vy = 0; p.drzY = 0; } }
  // ------------------------------------------------------------ každý snímok
  krok(dt) {
    const { S, center, land, cas } = this.h, p = this.h.peso(); if (!this.miesta()) return; if (!S.run && this.J) { if (this.J.m) this.J.m.prerus('koniec'); this.koniec(); } if ((this.t -= dt) <= 0) { this.t = 0.7; const D = Math.hypot(center.x - this.x, center.z - this.z), b = D < 2600 && !!land.at(this.sx, this.sz) && !!land.at(this.rx, this.rz); if (b && !this.O.length && land.at(this.x + 71, this.z - 109)) this.postav(); else if (D > 3200 && this.O.length) this.zmaz(); this.blizko = b; this.okolie = D < 3200; if (this.nechane && !p.on) this.nechane = null; this.misie.tik(0.7); this.pesi(p); }
    if (this.kus && this.blizko) { const t = cas(), v = 0.55 + 0.25 * Math.sin(t * 0.21) + 0.12 * Math.sin(t * 1.3); this.kus.forEach((k, i) => { k.rotation.set(0, i ? 0.06 * Math.sin(t * 2.6 - i) : 0.5 + 0.25 * Math.sin(t * 0.13), -(1 - v) * (i ? 0.16 : 0.75) + 0.05 * Math.sin(t * 5 - i * 0.9)); }); }
    const st = this.J ? null : this.nechane, vid = this.blizko || st; if (vid) { this.stoj ||= new RogaloModel(this.h.scene); if (st || !this.J) { const x = st ? st.x : this.sx, z = st ? st.z : this.sz; this.stoj.daj({ x, z, y: land.y(x, z), a: st ? st.a : SMER, p: 0, r: 0, ot: 0 }, 0, null); } else this.stoj.skry(); } else if (this.stoj) this.stoj.skry();
    if (this.stoj && !this.J && !p.on && !this.blizko) this.stoj.skry(); this.ostatni(dt);
  }
  /** rogalá ostatných hráčov, medzi správami letia ďalej svojou rýchlosťou */
  ostatni(dt) {
    const on = this.h.online(), { net, center, land } = this.h, je = new Set(); for (const q of (on && on.auta) || []) { if (q.t !== 'rogalo') continue; const vek = q.vek + (performance.now() - (on.tAuta || 0)) / 1000; if (vek > 25) continue; const e = Math.min(vek, 5) * q.v, X = net.X(q.x * 1e7) - Math.sin(q.a) * e, Z = net.Z(q.y * 1e7) - Math.cos(q.a) * e; if (Math.hypot(X - center.x, Z - center.z) > 4000) continue; je.add(q.id); let g = this.cudzie.get(q.id); if (!g) this.cudzie.set(q.id, (g = { M: new RogaloModel(this.h.scene), T: { x: X, z: Z, y: (q.h || 0) - net.raw.h0, a: q.a, p: 0, r: 0, ot: 1 } })); const T = g.T, j = 1 - Math.exp(-dt * 1.8), da = uhol(q.a - T.a); T.x += -Math.sin(T.a) * q.v * dt; T.z += -Math.cos(T.a) * q.v * dt; T.x += (X - T.x) * j; T.z += (Z - T.z) * j; T.y += ((q.h || 0) - net.raw.h0 - T.y) * j; T.a += da * Math.min(1, dt * 2); T.r += (stred(-da * 1.4, -0.5, 0.5) - T.r) * Math.min(1, dt * 2); const m = land.at(T.x, T.z), z = m ? m[0] : null; if (z !== null && T.y < z) T.y = z; T.ot = q.v > 2 ? 1 : 0.4; g.M.daj(T, dt, z); }
    for (const [id, g] of this.cudzie) if (!je.has(id)) { g.M.uprac(); this.cudzie.delete(id); }
  }
  /** rogalo hráča pre server a mapu v tvare auta */
  moje() { const J = this.J; if (!J) return null; const r = this.h.net.raw, T = J.T, on = this.h.online(); return { id: this.h.uid || 0, meno: this.h.meno || '', x: +(r.lon + T.x / r.kx).toFixed(6), y: +(r.lat - T.z / r.ky).toFixed(6), a: +uhol(T.a).toFixed(3), v: +T.v.toFixed(1), t: 'rogalo', k: 0, c: 0, n: 'Rogalo', h: Math.round(T.y + r.h0), z: J.let, ciel: -1, vek: 0, ...(on && !on.ukaz ? { taj: 1 } : {}) }; }
}
