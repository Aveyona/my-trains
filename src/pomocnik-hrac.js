// Druhý hráč v misiách pre dvoch pri bežnom vlaku: má vlastnú postavu, za jazdy je v rušni alebo vo vozňoch, v zastávke vystúpi, chodí okolo vlaku a prácu robí na mieste klávesom E alebo tlačidlom v paneli.
// Vonku chodí ako rušňovodič (src/peso.js), vo vozňoch hýbe postavou main.js (S.wx, S.wz) a tu sa kreslí telo a kamera za chrbtom. Vodič vidí druhého hráča podľa polohy hr v stave dvojice. Elektráreň s Dominom má vlastné ovládanie v src/domino-hrac.js.
import { somTu } from './vyhybanie.js';
import * as THREE from 'three';
import { Peso } from './peso.js';
import { Clen, POZY } from './clen.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM, HV } from './modely/vagony/materialy.js';
import { PODLAHA } from './vlak.js';
import { menovka } from './spoluhraci.js';
import { pozaDo, pozaZ } from './domino-poloha.js';
import { tmaV } from './tma.js';
import { miestoKroku, pozaPrace } from './pomocnik-miesta.js';

const OKO = 1.66, RAD = 1.35, RADDNU = 1.25, RADDV = 1.7, DALEKO = 80, MEDZERA = 2.2, uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), kamA = (dx, dz) => Math.atan2(-dx, -dz);
const v = new THREE.Vector3(), eu = new THREE.Euler();
const ZAKLAD = { dole: 0x26303c, topanky: 0x1c1a19, vlasy: 0x3a281a, plet: 0xe0ae8a, uniforma: 0, civil: 1, sem: 0.42 };
/** oblečenie a slovo, kým hráč je */
export const POSTAVY = {
  vozmajster: ['vozmajster', { ...ZAKLAD, hore: 0xd8641a, ciapka: 0xe0b52a }], veterinar: ['veterinár', { ...ZAKLAD, hore: 0xe8ecec, dole: 0x3f5a4a, ciapka: 0 }], strazca: ['strážca zlata', { ...ZAKLAD, hore: 0x20262e, dole: 0x1a1f26, ciapka: 0x20262e }],
  pomocnik: ['pomocník', { ...ZAKLAD, hore: 0xe8741a, ciapka: 0xf0f0ea }], sprievodca: ['sprievodca', { ...ZAKLAD, hore: 0x1d2b4a, dole: 0x1a2238, ciapka: 0x1d2b4a, uniforma: 1, civil: 0 }], strelec: ['strelec', { ...ZAKLAD, hore: 0x4b5a3a, dole: 0x3a442e, ciapka: 0x4b5a3a }],
  usporiadatel: ['usporiadateľ', { ...ZAKLAD, hore: 0xe0c52a, ciapka: 0 }], tunelar: ['pomocník z Handlovej', { ...ZAKLAD, hore: 0x33424f, ciapka: 0xe0b52a }],
  vapenkar: ['vápenkár', { ...ZAKLAD, hore: 0xe9e6dc, dole: 0x8a8f92, ciapka: 0xf0f0ea }], agent: ['tajný agent', { ...ZAKLAD, hore: 0x4a4236, dole: 0x2a2622, ciapka: 0x3a342a }], stopar: ['stopár', { ...ZAKLAD, hore: 0xe8741a, dole: 0x2f3a33, ciapka: 0x2f3a33 }], dozorca: ['dozorca', { ...ZAKLAD, hore: 0x2f4638, dole: 0x24332a, ciapka: 0x2f4638 }],
};

/** chôdza po zemi a nástupišti: prevzatá od rušňovodiča, do vlaku sa nastupuje cez HracPomocnik a postava sa kreslí tam */
class Chodza extends Peso {
  constructor(p) { const h = Object.create(p.h); Object.defineProperties(h, Object.fromEntries(Object.entries({ S: Object.create(p.h.S), cest: () => false, zrazeny: null, vylez: () => 0 }).map(([k, x]) => [k, { value: x, writable: true }]))); super(h); this.on = true; this.tretia = 1; this.dl = 3.4; }
  panel() {} vkroc() { return false; } postava() {}
  /** kamera ide poza to plece, ktoré je ďalej od vlaku, aby ju vlak netlačil do postavy */
  kamera(cam, c, fov) {
    const y = this.h.look.yaw, X = Math.cos(y), Z = -Math.sin(y); let n = null; for (const q of this.L) { const m = this.miestne(q), d = Math.abs(m.x) + Math.max(0, Math.abs(m.z) - q.L) * 3; if (d < 5 && (!n || d < n.d)) { const g = q.G.matrixWorld.elements, s = m.x < 0 ? -1 : 1, k = (X * g[0] + Z * g[2]) * s; n = { d, k }; } }
    const chce = n && n.k < -0.2 ? -0.42 : 0.42; this.bokK = (this.bokK ?? chce) + (chce - (this.bokK ?? chce)) * 0.08; super.kamera(cam, c, fov);
  }
  /** v tuneli je terén nad hlavou, kameru tam drží len stena, klenba a vozidlá */
  prekaza(x, y, z) {
    if (tmaV(v.set(this.x, this.y + 1.6, this.z)) < 0.3 || !this.h.land.t || this.h.land.y(this.x, this.z, -1e9) < this.y + 2.2) return super.prekaza(x, y, z); if (y < this.y + 0.3 || y > this.y + 4 || this.h.net.near(x, z, 4) > 2.75) return true;
    for (const q of this.L) { const m = this.miestne(q, x, z); if (Math.abs(m.x) < 1.6 && Math.abs(m.z) < q.L + 0.2) return true; } return false;
  }
}

export class HracPomocnik {
  /** má táto rola vlastnú postavu pri bežnom vlaku? */
  static ma(rola) { return !!POSTAVY[rola]; }
  /** h = rozhranie Domina (main.js) a k nemu vlak, spec(), spol(), tunel(i) = miesto prameňa { G, sd }, kanon() = hráč sedí pri kanóne */
  constructor(h) { this.h = h; this.T = 0; this.zap = 0; this.von = 0; this.praca = null; this.akcia = null; this.kuri = 0; this.a = 0; this.w = 0; this.f = 0; this.dk = { car: 0, dk: 0.6 }; this.mm = new Map(); }
  get vlak() { return this.h.vlak; }
  G(car) { return car ? this.vlak.voz[car - 1].G : this.h.loco().body; }
  L(car) { return (car ? this.vlak.voz[car - 1].z.len : this.h.spec().len) / 2; }
  /** ovládam postavu vonku z tretej osoby? */
  get pohlad() { return this.zap && !this.h.kanon() && this.von && this.h.S.view === 1 ? 1 : 0; }
  /** má kláves E spraviť niečo tu? (aj keď sa hráč pozerá na vlak zvonku) */
  get chce() { return this.zap && !this.h.kanon() && (this.von || this.akcia || this.ine) ? 1 : 0; }
  /** vedľajšia práca pre kláves E (lístok, výhybka), keď hráč nemá úlohu misie; f = null ju zruší */
  ponuka(kto, f, drz) { const P = (this.pon ||= {}); if (f || drz) P[kto] = f; else delete P[kto]; const k = 'pomoc' in P ? 'pomoc' : Object.keys(P)[0]; this.ine = k && P[k] ? { kto: k, f: P[k] } : null; } // drz = práca pri vlaku už beží, E dovtedy nerobí nič iné
  get dnu() { const { S } = this.h; return !this.von && S.view === 0 && S.sit < 0; }

  // ---------------------------------------------------------------- začiatok a koniec
  zacni(d) {
    const { S, touch, klaves, toast, app } = this.h; this.zap = 1; this.von = 0; this.praca = null; this.rola = d.rola; this.daleko = d.rola === 'stopar' ? 160 : 0; if (this.o) { this.o.c.g.removeFromParent(); this.o.d.removeFromParent(); this.o = null; } this.naPalube(); app.dataset.view = S.view;
    toast(`Ideš vo vlaku ako <b>${POSTAVY[d.rola][0]}</b> a ovládaš vlastnú postavu. ${touch ? 'Kruhom vľavo dole chodíš, ťahaním sa rozhliadaš a prácu urobíš tlačidlom v paneli.' : `<b>W A S D</b> chodíš, myšou sa rozhliadaš, <b>${klaves()}</b> vystúpiš, nastúpiš a urobíš prácu.`} Kam ísť, ukáže žltá šípka.`);
  }
  skonci() { if (!this.zap) return; const { S, app } = this.h; if (this.von) { this.von = 0; S.view = 1; } this.zap = 0; this.praca = null; this.akcia = this.ine = null; this.pon = {}; this.daleko = 0; S.hr = null; app.classList.remove('mt-postava'); if (this.S3) this.S3.visible = false; if (this.o) { this.o.c.g.visible = false; this.o.d.removeFromParent(); } this.h.zmena(); }
  /** hráč je vo vlaku: v osobnom medzi ľuďmi, v nákladnom stojí v rušni */
  naPalube() {
    const { S, app, look } = this.h, V = this.vlak; this.von = 0; if (S.view === 0 && S.sit < 0) { this.a = look.yaw; return; } S.view = 0; app.dataset.view = 0; S.ws = null; S.lezi = null; app.classList.add('mt-walk'); look.pitch = 0;
    if (V.osob) this.doVozna(1); else { const C = this.h.cab(), i = S.flip > 0 ? 0 : 1, p = C.salon || C.standAt[i]; if (V.car) V.vstup(0); if (C.dvojity && !C.salon) C.nastavSek(i); S.sit = -1; S.wx = p.x; S.wz = p.z; look.yaw = this.a = C.salon || i ? Math.PI : 0; } this.h.zmena();
  }
  doVozna(car, z = -this.vlak.pred(car)) { const { S, look, app } = this.h, V = this.vlak; S.view = 0; app.dataset.view = 0; app.classList.add('mt-walk'); S.sit = -1; S.ws = null; S.lezi = null; V.vstup(car); const O = V.voz[car - 1].t.m.os; S.wx = 0; S.wz = z; for (const x of [0, 0.35, -0.35, 0.7, -0.7, 0.95, -0.95, ...(O ? O.map((o) => o[1]) : [])]) if (V.can(x, z)) { S.wx = x; break; } look.yaw = this.a = z > 0 ? 0 : Math.PI; look.pitch = 0; this.dk.dk = 0.6; }

  // ---------------------------------------------------------------- von a dnu
  /** strana, kde je nástupište; −1 alebo 1 */
  strana() { if (this.sm) return this.sm; const { ces } = this.h, V = this.vlak; for (const car of [0, 1, 2]) { if (car > V.voz.length) break; const G = this.G(car), P = ces.world.platforms.filter((p) => p.rows.length > 1 && Math.abs(p.rows[p.rows.length >> 1][0] - G.position.x) + Math.abs(p.rows[p.rows.length >> 1][1] - G.position.z) < ces.os(p).L + 40); for (const s of [1, -1]) { const w = G.localToWorld(v.set(s * 2.6, 0, 0)); if (P.some((p) => ces.naPerone(p, w.x, w.z, 0.2))) return (this.sm = s); } } return (this.sm = 1); }
  /** dvere, ktorými sa z vozidla car vystupuje, najbližšie k z */
  dvere(car, z = 0) { const D = car ? this.vlak.dvereZ(car) : this.h.spec().osob ? this.h.spec().osob.dvere.flatMap((q) => [q, -q]) : [(this.h.cab().seats[this.h.S.flip > 0 ? 0 : 1] || { z: 0 }).z]; return D.reduce((a, b) => (Math.abs(b - z) < Math.abs(a - z) ? b : a)); }
  vystup(kde) {
    const { S, look, app, toast } = this.h; if (Math.abs(S.v) > 0.05) return toast('Vlak ide. Vystúpiš, až keď zastaví.'); const car = kde ? kde.car : S.view === 0 ? this.vlak.car : 0, z = kde ? kde.z : this.dvere(car, S.view === 0 ? S.wz : 0), P = (this.P ||= new Chodza(this.h.peso())); this.sm = 0; P.strana = this.strana(); P.poloz(this.G(car), [z], z); P.strana = 0; this.sm = P.kde ? P.kde.s : this.sm; P.oko = P.y; P.dk = 1.6; P.tL = 0; P.tri = null;
    if (this.vlak.car) this.vlak.vstup(0); S.ws = null; S.lezi = null; S.sit = S.flip > 0 ? 0 : 1; S.view = 1; app.dataset.view = 1; app.classList.remove('mt-walk'); this.von = 1; this.a = look.yaw; look.pitch = -0.12; this.h.zmena();
  }
  /** nastúpi do vozidla, pri ktorom stojí */
  nastup(car, z) { const { S } = this.h; this.von = 0; if (car && car <= this.vlak.osob) { this.doVozna(car, z); this.h.zmena(); } else { S.view = 1; if (!car || !this.vlak.osob) this.vRusni(); else this.naPalube(); } }
  vRusni() { const o = this.vlak.osob; if (o) { Object.defineProperty(this.vlak, 'osob', { value: 0, configurable: true, writable: true }); try { this.naPalube(); } finally { this.vlak.osob = o; } } else this.naPalube(); }
  /** vozidlo tesne pri postave: { car, z } alebo null */
  pri() { const P = this.P; for (let i = 0; i <= this.vlak.voz.length; i++) { const G = this.G(i), L = this.L(i); if (Math.hypot(G.position.x - P.x, G.position.z - P.z) > L + 4) continue; G.worldToLocal(v.set(P.x, G.position.y, P.z)); if (Math.abs(v.x) < 3.4 && Math.abs(v.z) < L + 0.4) { const z = v.z, dz = this.dvere(i, z); if ((!i || i <= this.vlak.osob) && Math.abs(dz - z) < RADDV) return { car: i, z: dz }; } } return null; }

  // ---------------------------------------------------------------- úlohy
  /** miesto kroku: { car, z, dnu } alebo { w: [x, z] } vonku vo svete, a k nemu poza a t; popis = text tlačidla */
  ciel(key, i, n, popis = '') {
    const V = this.vlak, spec = this.h.spec(), m = miestoKroku(key, i, n, V.voz.length, V.osob), o = { poza: pozaPrace(popis), t: 1.2, dnu: 0 };
    if (m.typ === 'tunel') { const q = this.h.tunel(+key.slice(-1) - 1); if (q && this.najblizsie(q.G.position.x, q.G.position.z) < DALEKO - 10) { q.G.updateMatrixWorld(true); const p = q.G.localToWorld(v.set(q.sd * 2.15, 0, m.w)); return { ...o, w: [p.x, p.z], k: [q.G.position.x, q.G.position.z], mimo: 1 }; } return { ...o, ...this.bok(0, -0.5 + m.w / 14) }; }
    if (m.typ === 'koniec') { const c = V.voz.length, G = this.G(c), z = this.L(c) + 1.1, p = G.localToWorld(v.set(m.x, 0, z)), k = G.localToWorld(new THREE.Vector3(m.x, 0, z - 2)); return { ...o, w: [p.x, p.z], k: [k.x, k.z] }; }
    if (m.typ === 'dvere') { const G = this.G(m.car), z = this.dvere(m.car, 0), p = G.localToWorld(v.set(this.strana() * 2.4, 0, z)), x = p.x, Z = p.z, k = G.localToWorld(v.set(0, 0, z)); return { ...o, w: [x, Z], k: [k.x, k.z], car: m.car, z }; }
    if (m.typ === 'celo') { const G = this.G(0), p = G.localToWorld(v.set(0.5, 0, (this.h.S.flip > 0 ? -1 : 1) * (this.L(0) + 1.7))), k = G.localToWorld(new THREE.Vector3(0.5, 0, (this.h.S.flip > 0 ? -1 : 1) * (this.L(0) + 9))); return { ...o, w: [p.x, p.z], k: [k.x, k.z], poza: 'hlada' }; }
    if (m.dnu && (m.car || spec.osob)) return { ...o, dnu: 1, car: m.car, z: m.u * (m.car ? V.pred(m.car) - 0.6 : this.L(0) - 5), poza: o.poza === 'klaci' ? 'praca' : o.poza }; return { ...o, ...this.bok(m.car, m.u) };
  }
  /** miesto v kabíne rušňa: s = 1 ľavé okno, −1 pravé okno, 0 pri pulte s pohľadom dopredu; null = kabína na to nemá miesto */
  kabina(s, popis = '') {
    const C = this.h.cab(), i = this.h.S.flip > 0 ? 0 : 1, p = !C.salon && C.standAt && C.standAt[i]; if (!p || !C.can) return null; const yaw = (i ? Math.PI : 0) + s * Math.PI / 2, sm = -s * (i ? -1 : 1); let x = p.x; while (s && Math.abs(x + sm * 0.1 - p.x) < 1.6 && C.can(x + sm * 0.1, p.z)) x += sm * 0.1;
    return { dnu: 1, car: 0, kab: 1, x, z: p.z, yaw, s, t: 1.4, poza: pozaPrace(popis) };
  }
  /** miesto vedľa vozidla vo svete a bod, ku ktorému sa postava otočí */
  bok(car, u) { const G = this.G(car), z = u * (this.L(car) - (Math.abs(u) > 0.95 ? 0 : 1.6)), s = this.strana(), p = G.localToWorld(v.set(s * MEDZERA, 0, z)), x = p.x, Z = p.z, k = G.localToWorld(v.set(0, 0, z)); return { w: [x, Z], k: [k.x, k.z], car, z }; }
  /** kam treba ísť práve teraz: miesto úlohy, alebo dvere, keď je hráč na opačnej strane steny; { tu, d, slovo, cez, pomoc = tlačidlo na vystúpenie alebo nastúpenie, kde = bod pre šípku } */
  kam(c) {
    const { S, look } = this.h, V = this.vlak, stoji = Math.abs(S.v) < 0.05, slovo = (a) => { const g = Math.abs(a); return g < 0.6 ? 'pred tebou' : g > 2.5 ? 'za tebou' : a > 0 ? 'vľavo' : 'vpravo'; };
    if (this.von) {
      const P = this.P, D = c.dnu ? (() => { const z = this.dvere(c.car, 0), G = this.G(c.car), s = this.strana(), p = G.localToWorld(v.set(s * 2.4, 0, z)); return [p.x, p.z, z]; })() : c.w, dx = D[0] - P.x, dz = D[1] - P.z, d = Math.hypot(dx, dz), r = c.dnu ? RADDV : c.mimo ? 1.6 : RAD, o = { tu: !c.dnu && d < r, d, slovo: slovo(uhol(kamA(dx, dz) - look.yaw)), cez: c.dnu ? (c.kab ? 'Nastúp do rušňa.' : 'Nastúp do vozňa.') : '', kde: { w: D } }; if (c.dnu && d < r) o.pomoc = { t: 'Nastúpiť', f: () => this.nastup(c.car, D[2]) }; return o;
    }
    if (!c.dnu) { if (S.view !== 0 || !V.car) return { tu: false, d: 0, cez: 'Vystúp z vlaku.', slovo: '', pomoc: stoji ? { t: 'Vystúpiť', f: () => this.vystup(c.car && c.car <= V.osob ? null : undefined) } : null }; const z = this.dvere(V.car, S.wz), dz = z - S.wz, blizko = Math.abs(dz) < RADDV; return { tu: false, d: Math.abs(dz), slovo: slovo(uhol(kamA(0, dz) - look.yaw)), cez: 'Vystúp dverami.', kde: { car: V.car, z }, pomoc: blizko && stoji ? { t: 'Vystúpiť', f: () => this.vystup({ car: V.car, z }) } : null }; }
    if (c.kab) {
      if (S.view !== 0 || S.sit >= 0 || V.car) return { tu: false, d: 0, cez: 'Postav sa v rušni.', slovo: '', pomoc: { t: 'Ísť do rušňa', f: () => { S.view = 1; this.vRusni(); this.h.zmena(); } } }; const d = Math.hypot(c.x - S.wx, c.z - S.wz), a = uhol(c.yaw - look.yaw), kam = c.s > 0 ? 'k ľavému oknu' : c.s < 0 ? 'k pravému oknu' : 'k pultu', bl = d < 0.6;
      const tu = bl && Math.abs(a) < 0.95; return { tu, d: 0, slovo: '', cez: tu ? '' : bl ? `Otoč sa ${a > 0 ? 'doľava' : 'doprava'}, ${kam}.` : `Choď ${kam}, je ${slovo(uhol(kamA(c.x - S.wx, c.z - S.wz) - look.yaw))}.`, kde: { car: 0, z: c.z } };
    }
    if (S.view !== 0 || (c.car && !V.car) || S.sit >= 0) return { tu: false, d: 0, cez: 'Choď medzi cestujúcich.', slovo: '', pomoc: { t: 'Ísť do vozňa', f: () => { if (c.car) this.doVozna(1); else { S.view = 1; this.naPalube(); } this.h.zmena(); } } };
    if (c.car !== V.car) { const sm = Math.sign(c.car - V.car); let d = V.pol(V.car) - sm * S.wz; for (let i = V.car + sm; i !== c.car; i += sm) d += 2 * V.pol(i); d += V.pol(c.car) + sm * c.z; return { tu: false, d, slovo: slovo(uhol(kamA(0, sm) - look.yaw)), cez: `Prejdi do vozňa ${c.car}.`, kde: { car: V.car, z: sm * (V.pol(V.car) + 0.8) } }; }
    const dz = c.z - S.wz, d = Math.abs(dz); return { tu: d < RADDNU, d, slovo: slovo(uhol(kamA(0, dz) - look.yaw)), cez: '', kde: { car: c.car, z: c.z } };
  }
  rob(c, f) { if (this.praca) return; const { S } = this.h; if (S.ws) S.ws = null; this.praca = { t: c.t, poza: c.poza, c, f }; }
  presun(c) {
    const { S } = this.h, V = this.vlak; if (c.kab) { if (S.view !== 0 || S.sit >= 0 || V.car) { S.view = 1; this.vRusni(); } S.wx = c.x; S.wz = c.z; this.h.look.yaw = this.a = c.yaw; this.h.zmena(); return; } if (c.dnu) { this.von = 0; if (c.car) this.doVozna(c.car, c.z); else { S.view = 1; this.naPalube(); } this.h.zmena(); return; } if (Math.abs(S.v) > 0.05) return; if (!this.von) this.vystup(); const P = this.P; if (!P || !this.von) return; for (const [a, b] of [[0, 0], [0.3, 0], [-0.3, 0], [0, 0.3], [0, -0.3]]) { P.x = c.w[0] + a; P.z = c.w[1] + b; P.L = P.vozidla(); if (P.volne(P.x, P.z)) break; } P.y = P.oko = this.h.ces.zem(P.x, P.z, this.G(Math.min(V.voz.length, c.car || 0)).position.y); P.tri = null; P.vy = 0; if (c.k) { this.a = this.h.look.yaw = kamA(c.k[0] - P.x, c.k[1] - P.z); this.h.look.pitch = -0.12; P.dk = P.dl; }
  }
  /** kláves E; true = spravil niečo tu */
  ukon() { if (!this.zap || this.h.kanon() || this.praca) return !!this.praca; if (this.akcia) { this.akcia(); return true; } if (this.ine) { this.ine.f(); return true; } if ((this.rola === 'pomocnik' || this.rola === 'sprievodca') && this.dnu && Math.abs(this.h.S.v) < 0.05) { const c = this.vlak.car, z = this.dvere(c, this.h.S.wz); if (!this.h.S.ws && Math.abs(z - this.h.S.wz) < 1.1) { this.vystup({ car: c, z }); return true; } } if (this.von) { const p = this.pri(); if (p) this.nastup(p.car, p.z); else this.h.toast('Tu nemáš čo robiť. Nastúpiť môžeš pri dverách vlaku.'); return true; } return false; }

  // ---------------------------------------------------------------- pohyb
  /** kto vrazí do vlaku, ide popri ňom: z pohybu ostane časť pozdĺž vozidla */
  popri(f, r) {
    const P = this.P, y = this.h.look.yaw, s = Math.sin(y), c = Math.cos(y), l = Math.hypot(f, r), wx = (-s * f + c * r) / l, wz = (-c * f - s * r) / l;
    for (const q of P.L) { if (q.typ !== 'moj') continue; const e = q.G.matrixWorld.elements, h = Math.hypot(e[8], e[10]), uz = [e[8] / h, e[10] / h], m = P.miestne(q), mz = m.z, mx = m.x, lz = wx * uz[0] + wz * uz[1], lx = wx * uz[1] - wz * uz[0], k = 0.3; if (Math.abs(mz) > q.L + 0.7 || Math.abs(mx) > 2.3) continue; const X = mx + lx * k, Z = mz + lz * k; if (Math.abs(X) >= 1.8 || Math.abs(Z) >= q.L + 0.28) continue; const [a, b] = Math.abs(mx) >= 1.76 && Math.abs(mz) < q.L + 0.25 ? [0, lz] : [lx, 0], gx = a * uz[1] + b * uz[0], gz = -a * uz[0] + b * uz[1]; return [(-s * gx - c * gz) * l, (c * gx - s * gz) * l]; } return [f, r];
  }
  novy(rola) { const o = POSTAVY[rola][1], c = new Clen({ scene: this.h.scene, ces: this.h.ces }, HV, o), d = sprievodca(HM, { ...o, prazdne: 1 }); d.rotation.order = 'YXZ'; return { c, d, rola }; }
  krokVon(dt) {
    const { S, look } = this.h, P = this.P; let [f, r] = this.pohlad && this.h.volno() && !this.praca ? this.h.chodza() : [0, 0]; const beh = this.h.beh(), x = P.x, z = P.z; if (f || r) [f, r] = this.popri(f, r); P.krok(dt, f, r, beh, this.h.noc()); const dx = P.x - x, dz = P.z - z, l = Math.hypot(dx, dz), g = this.najblizsie(P.x, P.z);
    if (g > (this.daleko || DALEKO) && g > this.najblizsie(x, z)) { P.x = x; P.z = z; if (performance.now() - (this.tT || -1e9) > 5000) { this.tT = performance.now(); this.h.toast('Ďalej od vlaku nechoď, vlak na teba čaká.'); } }
    if (this.praca && this.praca.c.k && P.dk < 1.3 && this.pohlad) look.yaw += uhol(kamA(this.praca.c.k[0] - P.x, this.praca.c.k[1] - P.z) - look.yaw) * Math.min(1, dt * 6); // chrbtom k vlaku by kamera nemala miesto
    const ide = l > 1e-4 && l < 3 ? 1 : 0; if (this.praca && this.praca.c.k) this.a += uhol(kamA(this.praca.c.k[0] - P.x, this.praca.c.k[1] - P.z) - this.a) * Math.min(1, dt * 9); else if (ide) this.a += uhol(kamA(dx, dz) - this.a) * Math.min(1, dt * 10); this.chodi(dt, ide, beh); const c = this.o.c; Object.assign(c, { x: P.x, z: P.z, y: P.oko ?? P.y, a: this.a, w: this.w, kr: this.f }); c.g.visible = !(this.pohlad && P.dk < 0.7); c.kresli(c.g, c.x, c.y, c.z, c.a, this.praca ? this.praca.poza : 'volny', this.T); this.o.d.removeFromParent(); void S; void look;
  }
  najblizsie(x, z) { let n = 1e9; for (let i = 0; i <= this.vlak.voz.length; i++) { const p = this.G(i).position; n = Math.min(n, Math.max(0, Math.hypot(p.x - x, p.z - z) - this.L(i))); } return n; }
  chodi(dt, ide, beh) { this.w += ((ide ? (beh ? 1.5 : 1) : 0) - this.w) * Math.min(1, dt * 9); this.f += dt * ide * (beh ? 9 : 6.6); }
  /** telo vo vozni, keď je za ním dosť miesta na kameru */
  krokDnu(dt) {
    const { S } = this.h, V = this.vlak, C = this.h.cab(), car = V.car, d = this.o.d, x = S.wx, z = S.wz, dx = x - (this.px ?? x), dz = z - (this.pz ?? z), l = Math.hypot(dx, dz), ide = l > 1e-4 && l < 1 ? 1 : 0; this.px = x; this.pz = z; this.o.c.g.visible = false; if (this.praca && this.praca.c.dnu && Math.abs(this.praca.c.z - z) > 0.4) this.a += uhol(kamA(0, this.praca.c.z - z) - this.a) * Math.min(1, dt * 9); else if (ide) this.a += uhol(kamA(dx, dz) - this.a) * Math.min(1, dt * 10); this.chodi(dt, ide, this.h.beh());
    const R = car ? V.voz[car - 1].I : C.scene, vid = this.tret && this.dk.dk >= 0.6 && R; if (!vid) return void d.removeFromParent(); if (d.parent !== R) R.add(d); this.telo(d, x, car ? V.podl(x, z) : C.eyeStand - OKO + (C.vyska ? C.vyska(z, x) : 0), z, this.a, this.praca ? this.praca.poza : 'volny', this.w, this.f);
  }
  telo(g, x, y, z, a, poza, w, f) { const Q = g.children, Z = (g.userData.zaklad ||= Q.slice(0, 6).map((o) => o.position.clone())); for (let i = 0; i < 6; i++) { Q[i].position.copy(Z[i]); Q[i].rotation.set(0, 0, 0); } g.position.set(x, y, z); g.rotation.set(0, a, 0); g.userData.hyb(f, w, this.T); (POZY[poza] || POZY.volny)(g, this.T); }
  get tret() { const { S } = this.h; return this.zap && !this.h.kanon() && this.dnu && !S.ws && !S.lezi && !S.rv && (this.vlak.car || this.h.cab().salon) ? 1 : 0; }

  krok(dt) {
    this.T += dt; const { S, app } = this.h, s = this.h.spol(), d = s && s.d && POSTAVY[s.d.rola] ? s.d : null; this.druhy(d && d.vediem && s.druhy() && S.run && S.online && !S.sleduj ? d : null, dt); if (!d || d.vediem || !S.run || S.sleduj !== d.s) return this.skonci(); if (this.h.kanon()) { if (this.o) { this.o.c.g.visible = false; this.o.d.removeFromParent(); } if (this.S3) this.S3.visible = false; return; } if (!this.zap || this.rola !== d.rola) this.zacni(d); if (!this.o) this.o = this.novy(d.rola);
    if (this.von && Math.abs(S.v) > 0.3) { this.praca = null; this.von = 0; S.view = 1; this.naPalube(); this.h.toast('Vlak sa pohol. Na poslednú chvíľu si naskočil.'); } if (Math.abs(S.v) > 0.3) this.sm = 0;
    if (this.praca && (this.praca.t -= dt) <= 0) { const q = this.praca; this.praca = null; q.f(); } if (this.von) this.krokVon(dt); else if (this.dnu) this.krokDnu(dt); else { this.o.c.g.visible = false; this.o.d.removeFromParent(); }
    { const [f, r] = this.h.chodza(), P = this.von ? [this.P.x, this.P.z] : [S.wx, S.wz], q = this.zP || P, ide = !this.praca && this.h.volno() && (this.von || this.dnu) && (f || r); this.zasek = ide && Math.hypot(P[0] - q[0], P[1] - q[1]) < 0.15 ? (this.zasek || 0) + dt : 0; if (!this.zasek || !this.zP) this.zP = P; } // kráča, ale stojí na mieste: presun sa ponúkne hneď
    const p = this.pohlad || this.tret; /* na mobile sa panely odsunú, aby postavu nezakryli */ if (p !== this.bol) { this.bol = p; app.classList.toggle('mt-postava', !!p); this.h.zmena(); }
    const poza = pozaDo(this.praca ? this.praca.poza : ''); if (this.von) { const B = this.h.loco().body; B.worldToLocal(v.set(this.P.x, B.position.y, this.P.z)); const e = B.matrixWorld.elements; S.hr = [2, +v.x.toFixed(2), +v.z.toFixed(2), +uhol(this.a - Math.atan2(e[8], e[10])).toFixed(2), poza, 0]; } else S.hr = this.dnu && (this.vlak.car || this.h.cab().salon) ? [1, +S.wx.toFixed(2), +S.wz.toFixed(2), +uhol(this.a).toFixed(2), poza, this.vlak.car] : [0, 0, 0, 0, 0, 0]; this.sipka(dt);
  }
  /** úloha, na ktorú ukazuje šípka; nastavuje src/karci.js */
  ukaz(k) { this.kS = k; this.tS = 0.9; }
  sipka(dt) {
    const k = this.kS && !this.praca && (this.tS -= dt) > 0 && this.kS.kde, { S, scene } = this.h; if (!k || (k.w ? !this.pohlad : !this.dnu || this.vlak.car !== k.car)) { if (this.S3) this.S3.visible = false; return; }
    if (!this.S3) { const m = new THREE.MeshBasicMaterial({ color: 0xffc21f, transparent: true, opacity: 0.92, depthTest: false, depthWrite: false, fog: false }), G = (this.S3 = new THREE.Group()), h = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.3, 16).rotateX(Math.PI), m), t = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 12).translate(0, 0.27, 0), m); G.add(h, t); G.traverse((o) => { o.renderOrder = 999; }); }
    const G = this.S3, tu = this.kS.tu ? 0.35 : 0, vl = Math.sin(this.T * 4) * 0.08; G.visible = true; if (k.w) { if (G.parent !== scene) scene.add(G); const c = this.h.cam.position, m = Math.max(1, Math.min(7, Math.hypot(c.x - k.w[0], c.z - k.w[1]) / 7)); G.scale.setScalar(m); G.position.set(k.w[0], this.h.ces.zem(k.w[0], k.w[1], this.P.y + 0.5) + 1.75 + tu + vl * m, k.w[1]); return; }
    const R = k.car ? this.vlak.voz[k.car - 1].I : this.h.cab().scene; if (!R || Math.abs(k.z - S.wz) < 0.8) { G.visible = false; return; } /* tesne pri kamere by zakryla celý obraz */ if (G.parent !== R) R.add(G); const kc = this.dk.dk || 0; if (Math.abs(S.wz + Math.cos(this.h.look.yaw) * kc - k.z) < 1.3) { G.visible = false; return; } G.scale.setScalar(0.6 * Math.max(1, Math.min(2, Math.abs(k.z - S.wz) / 5))); G.position.set(0, (k.car ? this.vlak.podl(S.wx, S.wz) : this.h.cab().eyeStand - OKO) + 1.72 + vl * 0.6, k.z);
  }

  // ---------------------------------------------------------------- kamera za chrbtom
  priblizenie(k) { if (this.P) this.P.dl = Math.max(1.8, Math.min(9, this.P.dl * k)); }
  kamera(cam, cabCam) {
    if (!this.zap) return; if (this.pohlad) { this.P.kamera(cam, null, 60); this.svieti(); return; } if (!this.tret) return;
    const { S, look } = this.h, V = this.vlak, car = V.car, C = this.h.cab(), w = this.dk; w.car = car; w.V = V; w.cab = C; const y = (car ? V.podl(S.wx, S.wz) + OKO : C.eyeStand + (C.vyska ? C.vyska(S.wz, S.wx) : 0)), t = this.h.peso().zaChrbtom(w, S.wx, y, S.wz); if (!t) return;
    const G = this.G(car); cabCam.position.set(...t); cabCam.quaternion.setFromEuler(eu.set(look.pitch - 0.05, look.yaw, 0, 'YXZ')); cabCam.updateProjectionMatrix(); cam.position.copy(cabCam.position).applyQuaternion(G.quaternion).add(G.position); cam.quaternion.copy(G.quaternion).multiply(cabCam.quaternion);
  }

  /** v tme a v tuneli svieti baterkou; je to jedno zo svetiel nástupišťa, aby v scéne nepribudlo ďalšie */
  svieti() { const P = this.P, l = this.h.lampa, noc = Math.max(this.h.noc(), tmaV(v.set(P.x, P.y + 1.5, P.z))); if (!l || noc < 0.4) return; const y = this.h.look.yaw; l.position.set(P.x + Math.sin(y) * 0.7, (P.oko ?? P.y) + 2.2, P.z + Math.cos(y) * 0.7); l.intensity = 3 * noc; }

  // ---------------------------------------------------------------- vodič vidí druhého hráča
  /** poloha chodí každé dve až tri sekundy, medzi nimi postava dôjde na posledné známe miesto */
  druhy(d, dt) {
    const on = d && this.h.on(), sed = on && on.vezu.some((q) => q.id === d.s && q.d.pes) /* vo vozni ho už kreslí src/spoluhraci.js */, hr = d && d.vovlaku && Array.isArray(d.hr) && d.hr.length === 6 && !(sed && d.hr[0] !== 2) ? d.hr : null, D = this.D; if (!hr || !hr[0] || (hr[0] === 1 && hr[5] && !this.vlak.voz[hr[5] - 1])) { if (D) { D.g.visible = false; if (D.m) D.m.visible = false; D.R = null; } return; }
    let o = D; if (!o || o.rola !== d.rola) { if (o) { o.g.removeFromParent(); if (o.m) o.m.removeFromParent(); } const g = sprievodca(HV, { ...POSTAVY[d.rola][1], prazdne: 1 }); g.rotation.order = 'YXZ'; g.traverse((q) => { if (q.isMesh) q.castShadow = true; }); o = this.D = { g, rola: d.rola, R: null, x: 0, z: 0, a: 0, w: 0, f: 0, v: 1.5 }; }
    if (o.mt !== d.meno) { o.mt = d.meno; if (o.m) o.m.removeFromParent(); o.m = menovka(d.meno || 'Hráč'); }
    const [kde, x, z, a, p, car] = hr, R = kde === 2 || !car ? this.h.loco().body : this.vlak.voz[car - 1].G, K = hr.join(); if (o.R !== R || (kde === 2 && x * o.x < 0)) { o.R = R; o.x = x; o.z = z; o.a = a; R.add(o.g); R.add(o.m); } if (o.K !== K) { o.K = K; o.v = Math.max(1.3, Math.min(6, Math.hypot(x - o.x, z - o.z) / 2.4)); }
    const dx = x - o.x, dz = z - o.z, l = Math.hypot(dx, dz), k = Math.min(l, o.v * dt), ide = l > 0.05 ? 1 : 0; if (ide) { o.x += dx / l * k; o.z += dz / l * k; o.a += uhol(kamA(dx, dz) - o.a) * Math.min(1, dt * 9); } else o.a += uhol(a - o.a) * Math.min(1, dt * 8); o.w += ((ide ? (o.v > 3 ? 1.5 : 1) : 0) - o.w) * Math.min(1, dt * 8); o.f += dt * ide * (o.v > 3 ? 9 : 6.6);
    let y = car ? PODLAHA : this.h.cab().eyeStand - OKO; if (kde === 2) { const w = R.localToWorld(v.set(o.x, 0, o.z)); const yz = this.h.ces.zem(w.x, w.z, R.position.y + 0.3); y = yz - R.position.y; somTu(w.x, yz, w.z); } o.g.visible = o.m.visible = true; this.telo(o.g, o.x, y, o.z, o.a, ide ? 'volny' : pozaZ(p), o.w, o.f); o.m.position.set(o.x, y + 1.98, o.z);
  }
}
