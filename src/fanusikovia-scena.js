// Fanúšikovia a policajti na nástupišti: dav v šáloch nastupuje dverami, vystupuje pomedzi policajtov, sprievod sa vystrieda. Scenáre sa pridávajú k zásahom (src/zasah.js).
import * as THREE from 'three';
import { Zasah } from './zasah.js';

const DOLE = [0x2b3440, 0x25282c, 0x3a4456, 0x4a4236], VLASY = [0x2a1c14, 0xb08a50, 0x7a3a1c, 0x16120f], P = Zasah.prototype;
/** šál okolo krku s jedným koncom vpredu, dve farby */
const sal = ([a, b]) => (B) => { B.geo(new THREE.TorusGeometry(0.088, 0.032, 6, 12).rotateX(Math.PI / 2), a, new THREE.Matrix4().makeScale(1, 0.95, 1).setPosition(0, 1.475, 0.004)); for (let i = 0; i < 5; i++) B.box(0.055, 1.41 - i * 0.075, -0.118 - Math.min(i, 2) * 0.012, 0.095, 0.075, 0.02, i % 2 ? b : a); };

/** jeden fanúšik; model sa vyrobí až v niektorej z ďalších snímok */
P.fanusik = function (i, F = [0xc4231d, 0xf4f4ee]) { const c = this.clen({ hore: i % 3 === 1 ? F[0] : [0x3a3f46, 0x5a4a3c, 0x2f4a5a, 0x6a6e72][i % 4], dole: DOLE[i % 4], ciapka: i % 4 === 2 ? F[0] : 0, vlasy: VLASY[(i * 3) % 4] }, { doplnky: sal(F), neskor: 1, m: i % 7 === 5 ? 0.78 : 1 }); c.r = 1.3 + (i % 3) * 0.12; return c; };
/** dav čaká na nástupišti, kým prídu policajti; volá sa hneď po prid() */
P.dav = function (n) { const { d } = this, F = this.farby; if (!d) return; this.fani = [...Array(n)].map((_, i) => { const r = i / 4 | 0, u = ((i % 4) - 1.5) * 0.95 + (r % 2) * 0.4, v = this.pri(d, 2.9 + r * 0.95, u), c = this.fanusik(i, F); c.na(...v); c.cakaj(9999, ['volny', 'jasa', 'mava'][i % 3], this.otoc(v, d.von)); return c; }); };
const straz = (z, i, n) => { const { d, T } = z, c = z.uniforma(T), v = z.pri(d, i < 2 ? 1.9 : 3.6, i < 2 ? (i ? 2.1 : -2.1) : 3.4 * (i % 2 ? 1 : -1)); z.zAuta(c, i, v, 1.9); if (i === n - 1) c.robi(() => z.vPraci()); return c.cakaj(9999, i % 3 === 2 ? 'mava' : 'straz', z.otoc(v, z.pri(d, 9))); };

/** nástup: policajti spravia uličku a púšťajú ľudí po jednom */
P.s_fnastup = function () {
  const { d } = this; this.C = [0, 1, 2].map((i) => straz(this, i, 3)); this.nastupenych = 0; if (!this.fani) this.dav(8);
  this.fani.forEach((c, i) => { c.zrus().cakaj(5 + i * 1.8, i % 3 ? 'volny' : 'jasa'); if (!d.nad) c.chod(...this.pri(d, 1.4)).dvere(d, 1).robi(() => { this.nastupenych++; }).vozen(d.z + (d.z > 0 ? -1 : 1) * (4 + (i % 4) * 2.5)).zmiz(); else c.chod(...this.pri(d, 1.4)).robi(() => { this.nastupenych++; }).zmiz(); });
};
/** výstup: ľudia idú po jednom von a uličkou medzi policajtmi preč */
P.s_fvon = function () {
  const { d } = this, F = this.farby; this.C = [0, 1, 2].map((i) => straz(this, i, 3));
  this.fani = [...Array(this.malo ? 6 : 11)].map((_, i) => { const c = this.fanusik(i, this.cudzi && i % 2 === 0 && this.k !== 'xfut44' ? this.cudzi : F), v = this.pri(d, 3.4, (i % 2 ? 0.5 : -0.5)), k = this.pri(d, 16, -14); c.cakaj(3 + i * 1.8); if (d.nad) c.na(...this.pri(d, 1.2)); else { c.voz = d.w; c.lz = d.z; c.lx = 0; } c.robi(() => { c.g.visible = true; }); if (!d.nad) c.dvere(d, -1); return c.chod(...v).cakaj(0.6, i % 3 ? 'volny' : 'jasa').chod(...k).zmiz(); });
};
/** výmena sprievodu: dvaja policajti vystúpia, dvaja nastúpia */
P.s_fvymena = function () {
  const { d, T } = this; this.C = [0, 1, 2, 3].map((i) => this.uniforma(T)); this.C.forEach((c, i) => {
    if (i < 2) { const v = this.pri(d, 1.6, i ? 0.8 : -0.8); this.zAuta(c, i, v, 1.7).robi(() => this.vPraci()).cakaj(7 + i * 1.5, 'mava', this.otoc(v, d.von)); if (!d.nad) c.chod(...this.pri(d, 1.4)).dvere(d, 1).vozen(i ? 4 : -3); return void c.zmiz(); }
    c.dom = [this.A.x, this.A.z]; c.cakaj(2 + (i - 2) * 2); if (d.nad) c.na(...this.pri(d, 1.2)); else { c.voz = d.w; c.lz = d.z; c.lx = 0; } c.robi(() => { c.g.visible = true; }); if (!d.nad) c.dvere(d, -1); const v = this.pri(d, 2.6, i === 2 ? 1.6 : -1.6); c.chod(...v).cakaj(9999, 'volny', this.otoc(v, d.von));
  });
};
/** kto z davu ešte nenastúpil, dobehne dnu; policajti idú k autu */
P.o_fnastup = P.o_fvon = P.o_fvymena = function () { this.C.forEach((c, i) => { if (c.hotovy || c.voz || (this.scenar === 'fvymena' && i < 2)) return; c.zrus().cakaj(1 + i * 0.6); this.domov(c); }); };
/** ktorá úloha misie má ktorý scenár */
for (const [k, s] of Object.entries({ xfut12: 'fvymena', xfut14: 'fvon', xfut24: 'fvon', xfut32: 'fvon', xfut35: 'fvon', xfut44: 'fvon', xfut53: 'fvon' })) { P['s_' + k] = P['s_' + s]; P['o_' + k] = P['o_' + s]; }
