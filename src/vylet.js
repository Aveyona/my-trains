// Školský výlet vo vlaku: deti nastúpia spolu do jedného vozňa, vo vozni s hráčom ich vidno na sedadlách, obzerajú sa, poskakujú a pýtajú sa pani učiteľky.
// Koľko ich v ktorom vozni je, drží vozeň sám (w.vyl); po jednej až troch zastávkach vystúpia, učiteľka prvá.
import * as THREE from 'three';
import { Ludia } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { nah, cislo } from './plan-aut.js';

const VESTA = 0xd8e02a, DETI = [0x2a7ac4, 0xc4561c, 0x3f8a4a, 0x7a3a8a, 0xb8343c, 0x24304a], VL = [0x4a3020, 0xb08a50, 0x2a1c14, 0x7a3a1c, 0x6b4a2c], PL = [0xe8b896, 0xf0c6a6, 0xdca683];
/** podoba k-teho dieťaťa vo vozni; vesta je rovnaká ako na nástupišti */
export const podoba = (h) => ({ zena: nah(h, 1) < 0.5, plet: PL[nah(h, 2) * 3 | 0], vlasy: VL[nah(h, 3) * 5 | 0], hore: VESTA, dole: DETI[nah(h, 4) * 6 | 0], topanky: 0xd2cfc8, plesaty: false, okuliare: nah(h, 5) < 0.15, sluch: false, sukna: false, golier: false, rozopnuta: false, ciapka: nah(h, 6) < 0.35 ? DETI[nah(h, 7) * 6 | 0] : 0, latka: 1, novy: 1, sem: nah(h, 13), m: 0.7 + nah(h, 8) * 0.08 });
const RECI = [['Pani učiteľka, kedy tam už budeme?', 'O chvíľu, seď pekne na mieste.'], ['Ja som videl kravu!', 'Aj ja! Boli tam tri!'], ['Pani učiteľka, on mi berie desiatu!', 'Deti, každý je svoju, prosím.'], ['Môžem ísť k rušňovodičovi?', 'Keď pekne poprosíme, možno na konečnej.'], ['Ja chcem sedieť pri okne!', 'Na spiatočnej ceste sa vymeníte.'], ['Pani učiteľka, ja musím na záchod.', 'Dobre, ale drž sa a hneď sa vráť.'], ['Koľko má ten vlak kolies?', 'Spočítame ich, keď vystúpime.']];
const RYCHLO = [['Ideme rýchlejšie ako auto!', 'To je preto, že vlak nemá zápchy.']], HUKA = [['Počuli ste? Húkal!', 'Ešte raz, ešte raz!']], STOJI = [['Prečo stojíme?', 'Čakáme na zelenú, deti.']];

/** do nástupu: skupiny výletov na nástupištiach pri dverách D dostanú najviac dvoje dverí toho istého vozňa; učiteľka nastupuje posledná */
export function kDveram(L, D) {
  const S = new Map(); for (const q of L) if (q.sk === 'vylet' && !q.pm && !q.caka && (q.stav === 'stoji' || q.stav === 'prichod')) { if (!S.has(q.p)) S.set(q.p, []); S.get(q.p).push(q); }
  for (const [p, Q] of S) { const u = Q.reduce((a, q) => a + q.u, 0) / Q.length, V = D.filter((d) => d.p === p).sort((a, b) => Math.abs(a.u - u) - Math.abs(b.u - u)); if (!V.length || Math.abs(V[0].u - u) > 160) continue; const d2 = V.find((d) => d !== V[0] && d.w === V[0].w && Math.abs(d.u - V[0].u) < 26), E = d2 && Q.length > 6 ? [V[0], d2] : [V[0]]; Q.sort((a, b) => (a.dieta ? 0 : 1) - (b.dieta ? 0 : 1) || Math.abs(a.u - V[0].u) - Math.abs(b.u - V[0].u)); Q.forEach((q, i) => { const d = E[q.dieta ? i % E.length : 0]; q.ine = 0; q.stav = 'kdveram'; q.d = d; q.c = q.dieta ? 0.5 + i * 0.25 : 1; q.r = 1.35; d.rad.push(q); }); }
}
/** nastúpil člen výletu */
export function dnu(w, q, z) { if (!w.t || !w.od) return; const v = w.vyl || (w.vyl = { n: 0, uc: 0, st: 0, z, h: cislo(q.h, 5) }); if (q.dieta) v.n++; else v.uc = 1; }
/** vlak otvoril dvere D v ďalšej stanici: má tu výlet vystúpiť? */
export function zastavka(D) { const W = new Set(D.map((d) => d.w)); for (const w of W) { const v = w.vyl; if (!v || !(v.n + v.uc)) continue; v.st++; if (v.st >= 1 + (nah(v.h, 9) * 2.4 | 0)) { const E = D.filter((d) => d.w === w), a = E.reduce((x, d) => (Math.abs(d.z - v.z) < Math.abs(x.z - v.z) ? d : x)); a.von += v.n + v.uc; a.vyl = 1; } } }
/** vystupuje niekto z výletu? vráti poradie pre clenSkupinky (0 = učiteľka) alebo −1 */
export function von(d) { const v = d.vyl && d.w.vyl; if (!v || !(v.n + v.uc)) return -1; if (v.uc) { v.uc = 0; return 0; } const k = v.n--; if (!v.n) d.w.vyl = null; return k; }

/** deti na sedadlách vo vozni, v ktorom je hráč */
export class Deti {
  /** V = VoVlaku */
  constructor(V) { this.V = V; this.K = new Map(); this.t = 0; this.tr = 14; }
  reset() { for (const o of this.K.values()) { o.m.removeFromParent(); o.m.geometry.dispose(); } this.K.clear(); this.fr = null; }
  /** dieťa si sadlo na miesto k */
  sadni(k, h) { const s = this.V.lu.sedia[k]; if (!s || this.K.has(k)) return; const L = new Ludia(h % 99991); L.sedi(0, 0, 0, 0, nah(h, 10) < 0.25 ? 'mobil' : 'nic', podoba(h)); const g = L.build(); g.userData.hned = 1; const m = new THREE.Mesh(g, HM); m.position.set(s.x, s.y, s.z); m.rotation.y = s.ry || 0; this.V.koren.add(m); this.K.set(k, { m, y: s.y, ry: s.ry || 0, h, f: nah(h, 11) * 60 }); }
  /** hráč vošiel do vozňa s výletom: deti sedia pokope pri dverách, ktorými nastúpili */
  vojdi(v) { const e = v.vyl, V = this.V; if (!e || !e.n) return; [...V.obs].filter((k) => V.lu.sedia[k]).sort((a, b) => Math.abs(V.lu.sedia[a].z - e.z) - Math.abs(V.lu.sedia[b].z - e.z)).slice(0, e.n).forEach((k, i) => { V.skr.add(k); this.sadni(k, cislo(e.h, i)); }); }
  /** jedno dieťa vstáva a ide von; vráti jeho miesto alebo −1 */
  vstan() { const k = this.K.keys().next(); if (k.done) return -1; const o = this.K.get(k.value); o.m.removeFromParent(); o.m.geometry.dispose(); this.K.delete(k.value); return k.value; }
  povedz(R) { const r = R[Math.random() * R.length | 0], e = this.V.h.toast; e('<b>Dieťa:</b> ' + r[0]); this.od = [this.t + 3.4, r[1]]; this.tr = this.t + 40 + Math.random() * 45; }
  krok(dt, v, huka) {
    if (!this.K.size) return; this.t += dt; for (const o of this.K.values()) { const T = this.t + o.f, u = (T * 0.11 + nah(o.h, 12)) % 1, sk = u > 0.86 ? Math.abs(Math.sin((u - 0.86) / 0.14 * Math.PI * 3)) * 0.07 : 0; o.m.position.y = o.y + sk; o.m.rotation.y = o.ry + Math.sin(T * 0.37) * 0.16 + Math.sin(T * 0.9 + o.f) * 0.07; o.m.rotation.z = Math.sin(T * 0.53) * 0.03; }
    if (this.od && this.t > this.od[0]) { this.V.h.toast((RECI.some((r) => r[1] === this.od[1] && /^Aj ja/.test(r[1])) || /^Ešte raz/.test(this.od[1]) ? '<b>Deti:</b> ' : '<b>Pani učiteľka:</b> ') + this.od[1]); this.od = null; }
    if (huka && !this.hk && v > 1 && this.t > this.tr - 25) this.povedz(HUKA); else if (this.t > this.tr && !this.od) this.povedz(v < 0.05 ? (this.V.ciel && this.V.ciel.vStanici ? RECI : STOJI) : v > 28 && Math.random() < 0.4 ? RYCHLO : RECI); this.hk = huka;
  }
}
