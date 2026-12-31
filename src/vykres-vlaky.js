// Nákladný vlak v nočnej misii Výkres z roku 1940: ide po trati severne od areálu v Turanoch a jeho hluk prekryje kroky, beh aj rušeň na vlečke.
// Je len v tejto misii, premávky sa netýka. Ide po hlavnej koľaji, na vlečku ani na cestu, po ktorej hráč odchádza, nevojde. Kde je, závisí len od hodín, preto ho obaja hráči vidia rovnako.
import { Draha } from './drezina-vlaky.js';

/** od = koľaj a miesto, kde sa zjaví (asi 1,3 km pred areálom; d: -1 = ide ku koncu koľaje, ako v Draha), cez = koľaje, na ktorých koniec cesta vedie, dl = koľko metrov prejde, v = rýchlosť v m/s, zac = koľko sekúnd jazdy má na začiatku misie za sebou */
export const NAKLADNY = { od: { e: 13101, s: 360, d: -1 }, cez: [13134, 13164], rus: '183', voz: ['EAS', 'EAS', 'HBB', 'HBB', 'FAC', 'FAC', 'FAC', 'EAS', 'EAS', 'HBB', 'HBB', 'EAS', 'EAS', 'EAS'], dl: 2800, v: 15, pauza: 35, zac: 30 };
const VID = [900, 500], DOSAH = 210, med = (x, a, b) => Math.max(a, Math.min(b, x));

export class VykresVlaky {
  /** m = misia (src/vykres-misia.js), hod = hodiny vlaku, keď sa v misii pokračuje */
  constructor(m, hod = null) {
    const h = m.h, N = NAKLADNY; this.m = m; this.t = hod ? hod[0] : N.zac; this.r = hod ? hod[1] : 1; this.ide = 0; this.T = 0; this.tB = -99; this.n = -1; const { net } = h; if (N.cez.some((e) => !net.edges[e] || !net.edges[e].x)) return; const d = new Draha(m, N.od, N.cez.map((e) => { const q = net.at(e, net.edges[e].len, {}); return m.miestne(q.x, q.z); })); if (!d.L) return; // okolie sa ešte nenačítalo
    const s = h.suprava(N.rus, N.voz); this.d = d; this.s = s; this.o = s.V.loko.len / 2 - s.V.loko.bogie; this.len = s.V.len; this.u1 = Math.min(N.dl, d.dlzka - 5); this.per = this.u1 / N.v + N.pauza; this.vid = null; this.stav(); if (hod) this.n = this.jazda; /* po obnovení sa hláška neopakuje */
  }
  stav() { const c = this.t % this.per; this.je = c * NAKLADNY.v < this.u1; this.u = Math.min(this.u1, c * NAKLADNY.v); this.jazda = Math.floor(this.t / this.per); }
  get v() { return this.je && this.ide ? NAKLADNY.v * this.r : 0; }
  usek() { return [this.u - this.len, this.u]; }
  /** pred človekom na koľaji vlak zabrzdí */
  pred(H) { const { v } = NAKLADNY, [z, c] = this.usek(); let r = 1; if (!this.je) return 1; for (const h of H) { const [u, m] = this.d.pri(h.x, h.z, z, c + 260), a = u - c; if (m > 2.3 || a < -1 || a > 250) continue; r = Math.min(r, med((a - 6) / (v * v / 1.8 + 3), 0, 1)); } return r < 0.02 ? 0 : r; }
  /** H = hráči pešo; sprava = [hodiny, chod] od vodiča, vek = pred koľkými sekundami prišla (len druhý hráč) */
  krok(dt, H, sprava, vek = 0) {
    if (!this.s || !(dt > 0)) return; this.ide = 1; this.T += dt;
    if (sprava) { const r = sprava[1], c = sprava[0] + r * Math.min(2, vek), o = c - this.t; this.r = r; this.t = Math.abs(o) > 3 ? c : this.t + Math.max(0, dt * r + o * Math.min(1, dt * 1.5)); }
    else { const c = this.pred(H); this.r += (c - this.r) * Math.min(1, dt * (c < this.r ? 4 : 0.8)); if (this.r < 0.01 && !c) this.r = 0; this.t += dt * this.r; if (this.r < 0.6 && c < 0.6 && this.T - this.tB > 20) { this.tB = this.T; this.m.h.toast('Rušňovodič brzdí, lebo stojíš na koľaji. Odstúp, vlak ide ďalej.', 'bad'); } }
    this.stav(); if (this.n !== this.jazda && this.je && this.kus() < 420) { this.n = this.jazda; this.m.h.toast('Po trati prichádza nákladný vlak. Kým prejde, kroky ani rušeň skoro nepočuť.'); }
  }
  kus() { const c = this.m.h.cam.position; return this.d.pri(c.x, c.z, ...this.usek())[1]; }
  /** nakoľko hluk vlaku v bode prekryje iné zvuky: 0 = vôbec, 1 = úplne */
  hluk(x, z) { return this.s && this.v > 2 ? 0.95 * med(1.6 - this.d.pri(x, z, ...this.usek())[1] / DOSAH, 0, 1) : 0; }
  /** pre kolízie; rýchlosť je zámerne malá, vlak hráča len odsunie */
  vozidla() { return this.s && this.je ? [{ id: 'mN', V: this.s.V, L: this.s.L, v: med(this.v, 0, 1.2) }] : []; }
  /** pre zvuk cudzích vlakov: [id, vlak] */
  zvuky() { return this.s && this.je ? [['mN', { ok: 1, vrak: 0, rad: NAKLADNY.rus, el: true, L: this.s.L, V: this.s.V, v: this.v }]] : []; }
  uloz() { return [Math.round(this.t * 100) / 100, Math.round(this.r * 100) / 100]; }
  kresli(dt) { if (!this.s) return; const vid = this.je && this.kus() < VID[this.m.h.touch ? 1 : 0]; if (vid !== this.vid) { this.vid = vid; this.s.vidno(vid); } if (vid) this.s.krok(this.d.poloha(this.u - this.o), this.v, dt * this.ide); }
  zmaz() { if (this.s) this.s.zrus(); this.s = null; }
}
