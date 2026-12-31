// Elektráreň v Karčiho misiách: mimoriadny vlak, nie osobný. Vezie Karčiho a dvoch elektrikárov, cestujúci do nej nenastupujú.
// Misia má na serveri príznak mim (includes/karci.php), vlak v nej potom cp.mim. Tým istým menom sa volá v tabuľkách, pri výpravcovi aj v mape.
import * as THREE from 'three';
import { Ludia } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { MIESTA } from './elektraren.js';
import { laznicky, jeLaznicky } from './laznicky.js';

export const MIM = 'Elektráreň';
/** čas navyše v ms: v Automatických brzdách sa posledný úsek ide najviac 20 km/h, bez neho by aj správna jazda meškala */
export const pomaly = (id) => (id === 'hkarci2' ? 420000 : 0);
/** z misie s príznakom mim urobí mimoriadny vlak: bez cestujúcich, lístkov a hlásenia v stanici; cp.ludia chýba, podľa toho sa riadia všetky ostatné časti hry */
export function mimoriadny(cp, id) { cp.body[cp.body.length - 1].pr += pomaly(id); cp.mim = MIM; cp.cislo = MIM; delete cp.ludia; return cp; }

let G = null; const GZ = [];
const SEM = 0.12; // strih odevu, obaja majú rovnaký pracovný odev
const ODEV = { hore: 0x27436f, dole: 0x22375a, topanky: 0x1a1613, ciapka: 0xf0c02c, prilba: 1, plesaty: false, okuliare: false, sluch: false, zena: false };
function dvaja() {
  if (!G) { const L = new Ludia(431); MIESTA.lavica.forEach((q, i) => L.sedi(q.x, MIESTA.sedadlo - 0.47, q.z, q.ry, i ? 'kava' : 'nic', { ...ODEV, plet: i ? 0xe8b896 : 0xdca683, vlasy: i ? 0x6b4a2c : 0x2a1c14, m: i ? 0.98 : 1.02, sem: SEM, hladke: 1 })); G = L.build(); }
  const m = new THREE.Mesh(G, HM); m.name = 'elektrikari'; return m;
}
/** lazníčky v zásterách a šatkách: prvé dve sedia vnútri, tretia na zadnej plošine */
const SATKY = [0xb8362c, 0x2f5f8a, 0x4a7a3c], SUKNE = [0x37424f, 0x5a3b34, 0x3f4a34], SVETRE = [0x7a5a48, 0x8a8f94, 0x6b2f3a];
function zeny(n) {
  if (!GZ[n]) { const L = new Ludia(77), M = [...MIESTA.lavica.map((q) => ({ ...q, sedadlo: MIESTA.sedadlo })), MIESTA.plosina]; M.slice(0, n).forEach((q, i) => L.sedi(q.x, q.sedadlo - 0.47, q.z, q.ry, 'nic', { hore: SVETRE[i], dole: SUKNE[i], topanky: 0x2a2320, ciapka: SATKY[i], latka: 1, plesaty: false, okuliare: i === 1, sluch: false, zena: true, sukna: true, plet: [0xe3b08c, 0xe8b896, 0xdca683][i], vlasy: [0x4a3020, 0x8a8580, 0x2a1c14][i], m: 0.94 + i * 0.02, sem: 0.2 + i * 0.3 })); GZ[n] = L.build(); }
  const m = new THREE.Mesh(GZ[n], HM); m.name = 'laznicky'; m.userData.n = n; return m;
}
const DOMINO = { hore: 0x7a3b2e, dole: 0x2f3b4c, topanky: 0x2a211b, ciapka: 0x4a3d30, latka: 1, plet: 0xe0ae8a, vlasy: 0x3a281a, plesaty: false, okuliare: false, sluch: false, zena: false, m: 0.98, sem: 0.42 };
/** hostia na svadbu: 1 = babka na plošine a krstný stojí vnútri, 2 = harmonikár na plošine, 3 = všetci (harmonikár potom stojí) */
function svadba(n) {
  const L = new Ludia(91), P = MIESTA.plosina, sedi = (o) => L.sedi(P.x, P.sedadlo - 0.47, P.z, P.ry, 'nic', { topanky: 0x1c1a19, plesaty: false, okuliare: false, sluch: false, m: 0.96, ...o }), stoji = (x, z, ry, o) => L.stoji(x, 0.78, z, ry, { topanky: 0x111111, plesaty: false, okuliare: false, sluch: false, drzi: 0, m: 1, ...o });
  const HAR = { zena: false, sukna: false, hore: 0x3f5f45, dole: 0x3a3228, ciapka: 0x3a2c20, latka: 1, vlasy: 0x2a1c14, plet: 0xe0ae8a, sem: 0.31 };
  if (n & 1) { sedi({ zena: true, sukna: true, hore: 0x4a3a52, dole: 0x26262c, ciapka: 0x7a2f4a, latka: 1, vlasy: 0x9a9690, plet: 0xe8b896, sem: 0.7 }); stoji(0.08, 1.12, Math.PI, { zena: false, sukna: false, hore: 0x23262e, dole: 0x1d2026, ciapka: 0, vlasy: 0x6a6660, plet: 0xdca683, sem: 0.55 }); }
  if (n === 2) sedi(HAR); if (n === 3) stoji(0.1, 0.62, Math.PI, HAR); return L.build();
}
const KTO = { domino: () => { const L = new Ludia(19), P = MIESTA.domino; L.sedi(P.x, P.sedadlo - 0.47, P.z, P.ry, 'nic', DOMINO); return L.build(); }, svadba1: () => svadba(1), svadba2: () => svadba(2), svadba3: () => svadba(3) }, GK = {};
function ukaz(kam, kto, ano) { if (!kam) return; let m = kam.userData[kto]; if (ano && !m) { m = kam.userData[kto] = new THREE.Mesh(GK[kto] ||= KTO[kto](), HM); m.name = kto; kam.add(m); } if (m) m.visible = !!ano; }
/** n = -1 elektrikári, 0 až 3 lazníčky */
function daj(kam, ano, n = -1) {
  if (!kam) return; const U = kam.userData; let m = U.elek; if (ano && n < 0 && !m) kam.add((m = U.elek = dvaja())); if (m) m.visible = !!ano && n < 0;
  let z = U.laz; if (z && z.userData.n !== n) { kam.remove(z); z = U.laz = null; } if (ano && n > 0 && !z) kam.add((z = U.laz = zeny(n))); if (z) z.visible = !!ano && n > 0;
}
/** podľa hlásenia cudzieho vlaku: v kot[3] sú jednotky číslo misie a desiatky počet lazníčok */
const kolko = (d) => { const k = (d && d.kot && d.kot[3]) || 0; return k % 10 > 4 ? Math.floor(k / 10) % 4 : -1; };
/** Domino v cudzom vlaku práve robí mimo svojho miesta (štyridsiatky v kot[3]) */
const praca = (d) => ((d && d.kot && d.kot[3]) || 0) >= 40;

export class Elektrikari {
  /** h = { S, loko(), cab(), rus(), on() → Online, dom() → Domino (src/domino.js) } */
  constructor(h) { this.h = h; this.t = 1; this.n = -1; }
  krok(dt) {
    if ((this.t += dt) < 0.2) return; const T = this.t; this.t = 0; const { S } = this.h, on = this.h.on(); if (!on) return; const host = S.sleduj && on.hraci.find((x) => x.id === S.sleduj);
    if (this.h.rus() === 'elektraren') { const ano = S.sleduj ? !!host && host.d.vlak === MIM : !!(S.online && on.cp && on.cp.mim); const m = on.cp && on.cp.misia, n0 = S.sleduj ? kolko(host && host.d) : jeLaznicky(m) ? laznicky(m) : -1, D = this.h.dom(), n1 = n0 < 0 ? n0 : Math.max(0, Math.min(3, n0 + (D ? D.rozdiel : 0)));
      if (n1 !== this.n && S.sleduj && this.n >= 0 && n1 >= 0 && D && D.s && D.s.ja && !D.rozdiel && (this.drz = (this.drz || 0) + T) < 6) ; else { this.n = n1; this.drz = 0; } // druhému hráčovi príde počet od vodiča o chvíľu neskôr, dovtedy platí, čo videl
      const sedi = D && D.sedi !== null ? D.sedi : !praca(host && host.d), H = D && D.s ? D.hostia() : 0; for (const kam of [this.h.loko().body, this.h.cab().scene]) { daj(kam, ano, this.n); ukaz(kam, 'domino', ano && sedi); for (const i of [1, 2, 3]) ukaz(kam, 'svadba' + i, ano && H === i); } }
    for (const [id, g] of on.duchovia) { const q = on.hraci.find((x) => x.id === id); if (q && g.L && q.d.rus === 'elektraren') { daj(g.L.body, q.d.vlak === MIM, kolko(q.d)); ukaz(g.L.body, 'domino', q.d.vlak === MIM && !praca(q.d)); } }
  }
}
