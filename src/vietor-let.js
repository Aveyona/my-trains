// Vietor pre pilota: spája vypočítané prúdenie okolo kopcov (src/vzduch.js, assets/vietor) s letom (src/lietanie.js). Na Choči je vždy južný vietor, inde skutočný z predpovede. Kým údaje nie sú načítané, vráti null a let použije svoj jednoduchý výpočet.
import { Predpoved, Vzduch, juzny } from './vzduch.js';
import { vietor } from './lietanie.js';

const JUH = juzny(5), NAJ = 8; // m/s vo voľnom vzduchu na Choči; silnejší skutočný vietor sa pre ľahké ovládanie zoslabí
export class VietorLet {
  /** c = { mapa: priečinok s údajmi, url: predpoveď }, raw() = počiatok krajiny, cas() = spoločný čas */
  constructor(c, raw, cas) { this.raw = raw; this.cas = cas; this.V = c && c.mapa ? new Vzduch({ url: c.mapa }) : null; this.P = c && c.url ? new Predpoved({ url: c.url }) : null; this.tM = this.tP = -1e9; }
  /** T = poloha v scéne, nad = m nad zemou, zem = výška zeme v scéne; juh = režim Choča. Vráti { w: [východ, juh], up } v m/s alebo null */
  daj(T, nad, zem, juh) {
    const { V, P } = this; if (!V) return null; const r = this.raw(), lon = r.lon + T.x / r.kx, lat = r.lat - T.z / r.ky, n = performance.now(); if (n - this.tM > 4000) { this.tM = n; V.nacitaj(lon, lat).catch(() => { V.meta = null; }); }
    if (!juh && P && n - this.tP > (P.d ? 9e5 : 6e4)) { this.tP = n; P.nacitaj().catch(() => 0); } if (!juh && n - (this.tF || -1e9) > 5000) { this.tF = n; this.sk = P && P.d ? P.profil(lon, lat) : null; } V.profil = juh ? JUH : this.sk; if (!V.profil || !V.meta) return null;
    const z = Math.max(3, nad); if (juh && !V.teren(lon, lat, z)) return null; const q = V.vzduch(lon, lat, z, zem + r.h0); let k = 1; if (juh) { const g = vietor(this.cas() % 1e5, 1); k = Math.hypot(g[0], g[1]); } else k = Math.min(1, NAJ / (Math.hypot(q.v, q.s) || 1)); return { w: [q.v * k, -q.s * k], up: q.h * k };
  }
}
/** odkiaľ a ako fúka, napríklad J 6 m/s */
export const odkial = (w) => { const V = Math.hypot(w[0], w[1]); return V < 0.5 ? 'bezvetrie' : `vietor ${['S', 'SV', 'V', 'JV', 'J', 'JZ', 'Z', 'SZ'][Math.round(((Math.atan2(-w[0], w[1]) / Math.PI * 180) + 360) % 360 / 45) % 8]} ${Math.round(V)} m/s`; };
