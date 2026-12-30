// Elektráreň v Karčiho misiách: mimoriadny vlak, nie osobný. Vezie Karčiho a dvoch elektrikárov, cestujúci do nej nenastupujú.
// Misia má na serveri príznak mim (includes/karci.php), vlak v nej potom cp.mim. Tým istým menom sa volá v tabuľkách, pri výpravcovi aj v mape.
import * as THREE from 'three';
import { Ludia } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { MIESTA } from './elektraren.js';

export const MIM = 'Elektráreň';
/** z misie s príznakom mim urobí mimoriadny vlak: bez cestujúcich, lístkov a hlásenia v stanici; cp.ludia chýba, podľa toho sa riadia všetky ostatné časti hry */
export function mimoriadny(cp) { cp.mim = MIM; cp.cislo = MIM; delete cp.ludia; return cp; }

let G = null;
const SEM = 0.12; // strih odevu, obaja majú rovnaký pracovný odev
const ODEV = { hore: 0x27436f, dole: 0x22375a, topanky: 0x1a1613, ciapka: 0xf0c02c, prilba: 1, plesaty: false, okuliare: false, sluch: false, zena: false };
function dvaja() {
  if (!G) { const L = new Ludia(431); MIESTA.lavica.forEach((q, i) => L.sedi(q.x, MIESTA.sedadlo - 0.47, q.z, q.ry, i ? 'kava' : 'nic', { ...ODEV, plet: i ? 0xe8b896 : 0xdca683, vlasy: i ? 0x6b4a2c : 0x2a1c14, m: i ? 0.98 : 1.02, sem: SEM, hladke: 1 })); G = L.build(); }
  const m = new THREE.Mesh(G, HM); m.name = 'elektrikari'; return m;
}
function daj(kam, ano) { if (!kam) return; let m = kam.userData.elek; if (ano && !m) kam.add((m = kam.userData.elek = dvaja())); if (m) m.visible = !!ano; }

export class Elektrikari {
  /** h = { S, loko(), cab(), rus(), on() → Online } */
  constructor(h) { this.h = h; this.t = 1; }
  krok(dt) {
    if ((this.t += dt) < 0.7) return; this.t = 0; const { S } = this.h, on = this.h.on(); if (!on) return; const host = S.sleduj && on.hraci.find((x) => x.id === S.sleduj);
    if (this.h.rus() === 'elektraren') { const ano = S.sleduj ? !!host && host.d.vlak === MIM : !!(S.online && on.cp && on.cp.mim); daj(this.h.loko().body, ano); daj(this.h.cab().scene, ano); }
    for (const [id, g] of on.duchovia) { const q = on.hraci.find((x) => x.id === id); if (q && g.L && q.d.rus === 'elektraren') daj(g.L.body, q.d.vlak === MIM); }
  }
}
