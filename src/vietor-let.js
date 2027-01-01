// Vietor pre pilota: spája vypočítané prúdenie okolo kopcov (src/vzduch.js, assets/vietor) s letom (src/lietanie.js). Na Choči je v My Trains vždy južný vietor, inde a v My Planes skutočný z predpovede alebo zo zvoleného počasia. Kým údaje nie sú načítané, vráti null a let použije svoj jednoduchý výpočet.
// V My Planes sa k tomu pridá vietor a turbulencia zverejnené v editore počasia (src/planes/pocasie-let.js); stúpavé prúdy z neho dáva src/stupaky.js.
import { Predpoved, Vzduch, juzny, vProfile } from './vzduch.js';
import { vietor } from './lietanie.js';
import { pocasieLetu, slovHodina, upravyMapy } from './planes/pocasie-let.js';
import { oprava } from './planes/mapa-vlastnosti.js';

const JUH = juzny(5), NAJ = 8, NAJ_ED = 12; // m/s vo voľnom vzduchu na Choči; silnejší skutočný vietor sa pre ľahké ovládanie zoslabí, vietor zadaný v editore až od 12 m/s
export class VietorLet {
  /** c = { mapa: priečinok s údajmi, url: predpoveď }, raw() = počiatok krajiny, cas() = spoločný čas, mapa() = počasie z editora (MapaPocasia) alebo null */
  constructor(c, raw, cas, mapa = pocasieLetu, upravy = upravyMapy) { this.mapa = mapa; this.upravy = upravy; this.raw = raw; this.cas = cas; this.V = c && c.mapa ? new Vzduch({ url: c.mapa }) : null; this.P = c && c.url ? new Predpoved({ url: c.url }) : null; this.tM = this.tP = -1e9; }
  /** vietor vo voľnom vzduchu [východ, juh] v m/s nad miestom vo výške m n. m., podľa zvolenej predvoľby alebo editora, inak podľa predpovede; nepotrebuje načítanú krajinu, null = ešte nie je známy */
  vo(lon, lat, m) {
    const { P } = this, M = this.mapa(), n = performance.now(); if (P && n - this.tP > (P.d ? 9e5 : 6e4)) { this.tP = n; P.nacitaj().catch(() => 0); } const z = P && P.d ? P.profil(lon, lat) : null, Q = M ? M.profil(lon, lat, slovHodina(this.cas()), z) : z; if (!Q) return null;
    const q = vProfile(Q, m), k = Math.min(1, (Q !== z ? NAJ_ED : NAJ) / (Math.hypot(q.v, q.s) || 1)); return [q.v * k, -q.s * k];
  }
  /** T = poloha v scéne, nad = m nad zemou, zem = výška zeme v scéne; juh = režim Choča. Vráti { w: [východ, juh], up, t = hádzanie 0 až 1 (nárazy a rotor), vlna = podiel vlnového prúdenia na up } v m/s alebo null. this.stab = () => stabilita vzduchu 0 až 1 (nepovinné), pri nej za hrebeňmi vzniká vlna. */
  daj(T, nad, zem, juh) {
    const { V, P } = this; if (!V) return null; const r = this.raw(), lon = r.lon + T.x / r.kx, lat = r.lat - T.z / r.ky, n = performance.now(); if (n - this.tM > 4000) { this.tM = n; V.nacitaj(lon, lat).catch(() => { V.meta = null; }); }
    if (!juh && P && n - this.tP > (P.d ? 9e5 : 6e4)) { this.tP = n; P.nacitaj().catch(() => 0); } if (!juh && n - (this.tF || -1e9) > 5000) { this.tF = n; this.sk = P && P.d ? P.profil(lon, lat) : null; } const zakl = juh ? JUH : this.sk, M = this.mapa(); let hod = 0; V.profil = zakl; if (M) { hod = slovHodina(this.cas()); if (M !== this.edM || zakl !== this.edZ || n - this.tE > 500) { this.edM = M; this.edZ = zakl; this.tE = n; this.ed = M.profil(lon, lat, hod, zakl); this.turb = M.stav(lon, lat, hod).turb; } V.profil = this.ed; } if (!V.profil || !V.meta) return null;
    const z = Math.max(3, nad); if (juh && !V.teren(lon, lat, z)) return null; const q = V.vzduch(lon, lat, z, zem + r.h0), U = this.upravy(); if (U.length) { q.h *= oprava(U, 3, lon, lat); q.t = Math.min(1, q.t * oprava(U, 4, lon, lat)); } /* opravy z editora: kde výpočet obtekania kopca nesedí so skutočnosťou */ let k = 1; if (V.profil !== zakl) k = Math.min(1, NAJ_ED / (Math.hypot(q.v, q.s) || 1)); else if (juh) { const g = vietor(this.cas() % 1e5, 1); k = Math.hypot(g[0], g[1]); } else k = Math.min(1, NAJ / (Math.hypot(q.v, q.s) || 1)); const st = this.stab ? this.stab() : 0, vl = juh ? 0 : V.vlna(lon, lat, z, zem + r.h0, st) * k, o = { w: [q.v * k, -q.s * k], up: q.h * k + vl, t: 0, vlna: vl };
    // hádzanie: nárazy zo zvoleného počasia a rotor v závetrí strmého hrebeňa (q.t), pod vlnou silnejší. Mení sa s časom aj s miestom, preto ho cíti každý pilot na tom istom mieste rovnako.
    const a = Math.min(1, Math.max(M ? this.turb || 0 : 0, juh ? 0 : q.t * (0.75 + 0.5 * st))); o.t = a; if (a > 0.02) { const t = this.cas() % 1e5 + (T.x + T.z) * 0.013; o.w[0] += a * 2.5 * vir(t, 0); o.w[1] += a * 2.5 * vir(t, 2); o.up += a * 2.2 * vir(t, 4) - q.t * 0.6 * (juh ? 0 : 1); } return o;
  }
}
/** nepravidelné trhnutia −1 až 1 zo spoločného času */
const vir = (t, f) => 0.5 * Math.sin(t * 1.7 + f) + 0.3 * Math.sin(t * 3.1 + f * 2.3) + 0.2 * Math.sin(t * 5.3 + f * 0.7);
/** odkiaľ a ako fúka, napríklad J 6 m/s */
export const odkial = (w) => { const V = Math.hypot(w[0], w[1]); return V < 0.5 ? 'bezvetrie' : `vietor ${['S', 'SV', 'V', 'JV', 'J', 'JZ', 'Z', 'SZ'][Math.round(((Math.atan2(-w[0], w[1]) / Math.PI * 180) + 360) % 360 / 45) % 8]} ${Math.round(V)} m/s`; };
