// Parný rušeň (spec.para): tlak v kotle, voda, oheň, zásoba uhlia a vody, kurič a para z komína.
// Tlak obmedzuje ťah. V ľahkej a normálnej jazde sa o kotol stará kurič, v náročnej misii prikladá a napája hráč.
// Zásoby zodpovedajú rušňu 320.2 (5 m3 vody, 2 t uhlia); rýchlosť spotreby a rozkúrenia je zjednodušená, aby sa stíhala počas jednej jazdy.
// Rovnováha pri plnom ťahu (1. 1. 2027): tlak drží oheň od 0,63, plný oheň klesne na túto hranicu asi za 2 minúty, jedno priloženie pridá 0,16. Predtým to bolo 0,71 a necelá minúta a vlak v dlhom stúpaní ostal stáť.
import * as THREE from 'three';
import { dotyk } from './telefon.js';
import { VIETOR } from './dym.js';
import { misiaCislo } from './zachrana-ulohy.js';
import { laznicky } from './laznicky.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x));
/** stav kotla rušňa, ktorý hráč vedie: tlak v baroch, voda = vodoznak 0 až 1, ohen 0 až 1, uhlie a nadrz = zásoby 0 až 1, prik/nap = sekundy do konca prikladania a napájania, dvere = otvorenie dvierok */
export const PARA = { tlak: 11.5, voda: 0.65, ohen: 0.65, uhlie: 1, nadrz: 1, prik: 0, nap: 0, dvere: 0, odfuk: 0, otv: 0, sam: 1, ticho: 0 /* 1 = bez hlások, stav kotla ukazuje misia (src/para-misia.js) */, rucne: 0 /* 1 = kurič má voľno aj mimo náročnej, cvičenia v src/trenazer.js */, v: 0, sp: 1, druhy: 0 /* 1 = kuričom je druhý hráč (src/karci.js) */, slabo: 0, fero: 0, dom: 0 /* čo robí Domino mimo svojho miesta (src/domino.js) */ };
/** zásoby podľa spec.para: true = rušeň 320.2, inak { drevo: 1 = kúri sa drevom, voda: m³, palivo: t, oblak: mierka dymu } */
export const zasoby = () => { const p = PARA.sp; return { voda: p.voda || 5, palivo: p.palivo || 2, drevo: !!p.drevo, co: p.drevo ? 'drevo' : 'uhlie', coho: p.drevo ? 'dreva' : 'uhlia' }; };
export const MAXT = 13;
/** tlak, ktorý vidí hráč: spec.para.bar = najvyšší tlak kotla (475.1 má 16 barov), výpočet beží vždy v rozsahu 0 až MAXT */
export const tlakBar = () => PARA.tlak * (PARA.sp.bar || MAXT) / MAXT;
export function novaPara() { Object.assign(PARA, { tlak: 11.5, voda: 0.65, ohen: 0.65, uhlie: 1, nadrz: 1, prik: 0, nap: 0, dvere: 0, odfuk: 0, slabo: 0, fero: 0 }); }
/** priloženie uhlia; vráti text, keď sa nedá */
export function priloz() { const P = PARA, z = zasoby(); if (P.prik > 0) return `${z.drevo ? 'Drevo' : 'Uhlie'} sa práve prikladá.`; if (P.uhlie <= 0.001) return `Zásoba ${z.coho} je prázdna. Doplní sa, keď zastavíš v stanici.`; if (P.ohen > 0.92) return `V ohnisku je ${z.coho} dosť, ďalšie by oheň udusilo.`; P.prik = 5; return ''; }
/** stav kotla pre kuriča, ktorým je druhý hráč: tlak v desatinách baru, oheň a drevo v stotinách a číslo misie kvôli postupu, desiatky = koľko lazníčok sa vezie, štyridsiatky = kde Domino pracuje */
export const kotolVon = (m) => ({ kot: [Math.round(PARA.tlak * 10), Math.round(PARA.ohen * 100), Math.round(PARA.uhlie * 100), misiaCislo(m && !m.koniec && m.vl) + 10 * laznicky(m) + 40 * PARA.dom] });
/** injektor doplní vodu z nádrže do kotla */
export function napajaj() { const P = PARA; if (P.nap > 0) { P.nap = 0; return 'Napájanie kotla je zastavené.'; } if (P.nadrz <= 0.001) return 'Nádrž je prázdna. Voda sa doplní, keď zastavíš v stanici.'; if (P.voda > 0.9) return 'Voda v kotle je vysoko, ďalšia netreba.'; P.nap = 14; return ''; }
/** podiel ťahu podľa tlaku pary; nikdy neklesne na nulu, aby vlak neostal stáť na trati */
export const silaPary = () => med((PARA.tlak - 2.5) / 7, 0.4, 1); // 0,4 stačí vlaku Hurban (192 t) na rozjazd v stúpaní do 12 promile, s 0,25 ostal stáť už na 7 promile

/** h = { S, snd, spec, sam: () => stará sa o kotol kurič?, stanica: () => stojí vlak v stanici?, povedz(k, text, c, po) } */
export function krokPara(dt, h) {
  const { S, snd } = h, zv = snd.para, P = PARA, sp = h.spec, start = !!S.start, zap = S.hv !== false, zat = zap ? med(Math.abs(S.F || 0) * Math.max(Math.abs(S.v), 1.5) / sp.power, 0, 1.15) : 0; P.sam = h.sam() && !P.rucne ? 1 : 0; P.sp = sp.para; P.v = Math.abs(S.v); const Z = zasoby(); if (zv) zv.auto = false; /* prikladanie, napájanie a poistný ventil počuť vtedy, keď sa naozaj dejú */
  if (P.druhy) { if (P.ohen < 0.3 || P.tlak < 5) P.slabo += dt; else if (P.ohen > 0.5 && P.tlak > 7.5) P.slabo = P.fero = 0; if (P.slabo > 40 && !P.fero) { P.fero = 1; h.povedz('fero', 'Oheň dohasínal, Fero prihodil drevo.', '', 5); } } else P.slabo = P.fero = 0; // druhý hráč zabudol prikladať: po chvíli to urobí hra, jedno oneskorenie misiu nepokazí
  if (zap && (P.druhy ? P.fero : P.sam) && P.ohen < 0.58 + zat * 0.2 && P.prik <= 0) priloz(); if (P.sam && zap && P.voda < 0.52 && P.nap <= 0) napajaj();
  if (P.prik > 0) { P.prik -= dt; const q = Math.min(dt / 5, P.prik > 0 ? 1 : 0.2) * 0.16; P.ohen = Math.min(1, P.ohen + q); P.uhlie = Math.max(0, P.uhlie - q * 0.055); const l = Math.floor(P.prik / 1.2); if (l !== P.lop) { P.lop = l; if (zv) zv.lopata(S.view === 0 ? 1 : 0.4); } }
  P.dvere += ((P.prik > 0 ? 1 : 0) - P.dvere) * Math.min(1, dt * 5);
  if (P.nap > 0) { if (P.nap === 14 && zv) zv.injektor(0.8, 13); P.nap -= dt; const q = Math.min(dt * 0.016, P.nadrz * 0.9); P.voda = Math.min(0.97, P.voda + q); P.nadrz = Math.max(0, P.nadrz - q * 0.32); if (P.voda >= 0.96) P.nap = 0; }
  const viac = P.druhy && !P.fero ? 1 : 0; /* keď kúri druhý hráč, tlak a oheň klesajú rýchlejšie, aby na jeho práci záležalo */ P.ohen = Math.max(0.12, P.ohen - dt * (0.0011 + zat * 0.0021) * (viac ? 1.4 : 1)); P.voda = Math.max(0.04, P.voda - dt * zat * 0.0042);
  const teplo = P.ohen * (0.35 + 0.95 * Math.min(1, zat + 0.25)) * (P.dvere > 0.5 ? 0.8 : 1), berie = zat * 0.72 + (P.nap > 0 ? 0.16 : 0) + 0.1 + viac * 0.2; if (zap) P.tlak = med(P.tlak + (teplo - berie) * dt * 0.075, 1.5, MAXT + 0.3);
  if (P.tlak >= MAXT && !P.otv) { P.otv = 1; if (zv) zv.ventil(0.7, 4); } if (P.otv) { P.tlak -= dt * 0.12; if (P.tlak < MAXT - 0.5) P.otv = 0; } // poistné ventily
  if (Math.abs(S.v) < 0.1 && h.stanica()) { P.nadrz = Math.min(1, P.nadrz + dt / 70); P.uhlie = Math.min(1, P.uhlie + dt / 90); }
  S.paraMalo = P.v < 0.3 && silaPary() < 0.75 ? [tlakBar(), performance.now(), P.sam || P.druhy ? 1 : 0, Z.co] : null; /* stojí a para je slabá: číta návod k rozjazdu (src/navod-nakladky.js) */
  if (start || !zap || !S.run || P.ticho) return; const kl = dotyk ? 'ťukni' : 'klikni';
  if (P.druhy && P.ohen < 0.38 && !P.fero) h.povedz('ohen', `Oheň v kotle slabne. Prikladá druhý hráč, zatiaľ uber paru.`, 'bad', 40); if (!P.sam && !P.rucne) { if (P.ohen < 0.38 && !P.druhy) h.povedz('ohen', `Oheň v kotle slabne. Prilož ${Z.co}, ${kl} na <b>dvierka ohniska</b>.`, 'bad', 40); if (P.voda < 0.3) h.povedz('vodaK', `V kotle je málo vody. Zapni <b>napájanie kotla</b>, ${kl} na mosadzný ventil.`, 'bad', 40); }
  if (P.v < 0.3 && (S.power || 0) >= 4 && !(S.brake > 0.5) && silaPary() < 0.75) h.povedz('neutiahne', `Para má len ${tlakBar().toFixed(1).replace('.', ',')} baru a vlak do kopca neutiahne. ${P.sam || P.druhy ? 'Uber paru a počkaj, kurič tlak zdvihne.' : `Uber paru, prilož ${Z.co} a počkaj, kým tlak stúpne.`} Potom sa rozbehni znova.`, 'bad', 25);
  if (P.tlak < 7) h.povedz('tlakK', `Tlak pary je len ${tlakBar().toFixed(1).replace('.', ',')} baru, ${Z.drevo ? 'stroj' : 'rušeň'} má menšiu silu.${P.sam || P.druhy ? ' Uber paru, kurič tlak zdvihne.' : ' Uber paru a prilož.'}`, 'bad', 60);
  if (P.nadrz < 0.12) h.povedz('nadrz', 'Voda v nádrži sa míňa. Doplní sa, keď zastavíš v stanici.', 'bad', 120); if (P.uhlie < 0.1) h.povedz('uhlie', `${Z.drevo ? 'Drevo' : 'Uhlie'} sa míňa. Doplní sa, keď zastavíš v stanici.`, 'bad', 120);
}

/** para a dym: údery z komína podľa otáčok kolies, para z poistných ventilov, píšťaly a valcov */
export class ParaDym {
  constructor(scene, S) { this.S = S; this.scene = scene; this.D = null; this.v = new THREE.Vector3(); this.f = 0; this.tV = 0; this.tP = 0; }
  /** kučeravý oblak zložený z viacerých mäkkých kruhov */
  priprav() { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); for (let i = 0; i < 22; i++) { const a = i * 2.4, d = i ? 12 + (i * 7) % 24 : 0, r = 15 + (i * 5) % 13, x = 64 + Math.cos(a) * d, y = 64 + Math.sin(a) * d, q = g.createRadialGradient(x, y, 1, x, y, r); q.addColorStop(0, 'rgba(255,255,255,.5)'); q.addColorStop(0.55, 'rgba(255,255,255,.26)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } this.mapa = new THREE.CanvasTexture(c); this.D = Array.from({ length: dotyk ? 18 : 60 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.mapa, transparent: true, depthWrite: false, opacity: 0 })); s.visible = false; this.scene.add(s); return { s, t: 9, T: 1, v: new THREE.Vector3(), k: 0, r0: 0.3, r1: 2 }; }); }
  oblak(o, p, v, { T = 2, k = 0.4, r0 = 0.3, r1 = 2.6, svet = 0.9, noc = 0 }) {
    const m = PARA.sp.oblak || 1; r0 *= m; r1 *= m; if (m < 1) v = v.map((q) => q * Math.sqrt(m));
    const d = this.D.find((q) => !q.s.visible) || this.D.reduce((a, q) => (q.t / q.T > a.t / a.T ? q : a)), y = o.rotation.y, C = Math.cos(y), Q = Math.sin(y), vz = this.S.v * 0.4 * (this.S.flip || 1), [a, b, c] = v; o.localToWorld(this.v.set(...p)); d.s.position.copy(this.v); d.v.set(a * C + c * Q - Q * vz, b, -a * Q + c * C - C * vz); Object.assign(d, { t: 0, T, k, r0, r1 }); d.s.material.color.setScalar(svet * (1 - noc * 0.82)); d.s.material.rotation = Math.random() * 6; d.s.visible = true;
  }
  krok(dt, spec, L, noc, huka) {
    const S = this.S, P = PARA; if (this.D) for (const d of this.D) if (d.s.visible) { d.t += dt; if (d.t > d.T) { d.s.visible = false; continue; } d.v.multiplyScalar(1 - Math.min(0.5, dt * 0.75)); d.v.y += dt * 0.25; d.s.position.addScaledVector(d.v, dt); { const u = Math.min(1, d.t * 1.2) * dt; d.s.position.x += VIETOR.value.x * u; d.s.position.z += VIETOR.value.y * u; } /* oblak ostáva za rušňom a vietor sveta ho odnáša */ const k = d.t / d.T; d.s.scale.setScalar(d.r0 + (d.r1 - d.r0) * Math.sqrt(k)); d.s.material.opacity = d.k * (1 - k) ** 1.3 * Math.min(1, d.t * 14); }
    if (!S.run || !L.komin || S.sleduj) return; if (!this.D) this.priprav(); const o = L.mod ? L.mod.body : L.body, zat = S.hv === false ? 0 : Math.min(1, S.tract || 0), n = (x) => (Math.random() - 0.5) * x;
    // štyri údery na otáčku; pri rýchlej jazde a na mobile sa zlievajú
    const uh = Math.abs(S.wheel || 0) / (Math.PI / 2), krok = Math.max(1, Math.round(Math.abs(S.v) / (dotyk ? 2.2 : 5))), cislo = Math.floor(uh / krok); this.f -= dt;
    if (zat > 0.03 && cislo !== this.cislo && Math.abs(S.v) > 0.05) this.oblak(o, L.komin, [n(0.5), 2.6 + zat * 2.6, n(0.5)], { T: 2.6 + zat * 1.8, k: 0.7 + zat * 0.3, r0: 0.6, r1: 3 + zat * 2.4, svet: (cislo % 2 ? 0.92 : 0.2) - (P.prik > 0 ? 0.24 : 0), noc }); else if (zat <= 0.03 && this.f <= 0 && S.hv !== false) { this.f = dotyk ? 0.9 : 0.42; this.oblak(o, L.komin, [n(0.3), 1.3, n(0.3)], { T: 2.6, k: P.prik > 0 ? 0.6 : 0.34, r0: 0.28, r1: 1.7, svet: P.prik > 0 ? 0.1 : 0.4, noc }); } this.cislo = cislo;
    this.tV -= dt; if (P.otv && this.tV <= 0) { this.tV = dotyk ? 0.22 : 0.09; this.oblak(o, L.ventily[0], [n(0.8), 7, n(0.8)], { T: 1.3, k: 0.5, r0: 0.12, r1: 1.7, svet: 0.96, noc }); }
    this.tP -= dt; if (huka && this.tP <= 0) { this.tP = 0.08; this.oblak(o, L.ventily[1], [n(0.4), 4, n(0.4)], { T: 0.8, k: 0.6, r0: 0.08, r1: 0.9, svet: 0.97, noc }); }
    if (Math.abs(S.v) > 0.05 && Math.abs(S.v) < 1.6 && zat > 0.05 && this.tP <= 0) { this.tP = dotyk ? 0.3 : 0.12; const p = L.ventily[2 + (Math.random() > 0.5 ? 1 : 0)]; this.oblak(o, p, [Math.sign(p[0]) * 1.8, 0.2, -1 + n(1)], { T: 1.1, k: 0.4, r0: 0.15, r1: 1.4, svet: 0.95, noc }); }
  }
}
