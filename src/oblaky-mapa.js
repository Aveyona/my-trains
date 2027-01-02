// Modely oblakov nad spoločnou mapou aj pri jazde vlakom a pešo: tie isté druhy, modely a kresba ako v lete (src/oblaky-druhy.js, oblaky-modely.js, oblaky-kresba.js).
// Oblaky rozloží src/oblaky-zive.js zo živej predpovede alebo z počasia hry, takže každý hráč ich vidí na tom istom mieste. Jedno kreslenie, najviac 200 kusov, na mobile vypnuté.
// Počas letu kreslí oblaky src/stupaky.js (má k nim stúpavé prúdy), vtedy sa táto vrstva skryje (STAV.let).
import * as THREE from 'three';
import { skladba, zPocasia, objekty } from './oblaky-zive.js';
import { kusy } from './oblaky-modely.js';
import { druhOblaku } from './oblaky-druhy.js';
import { kresbyMrakov, hromadaMrakov, naplnHromadu, osvetliHromadu, STAV } from './oblaky-kresba.js';
const NAJ = 14, ROK = { leto: 1, jar: 0.85, jesen: 0.5, zima: 0.12 };
export class OblakyMapy {
  /** h = { scene, net, sky, zive() živá predpoveď alebo null, poc() počasie hry, rok(), cas() spoločný čas v s, lahke() = mobil } */
  constructor(h) { this.h = h; this.t = 0; this.K = new Map(); }
  zrus() { if (this.m) { this.h.scene.remove(this.m); this.m.geometry.dispose(); this.m.material.dispose(); this.m.dispose(); this.tex.dispose(); this.m = this.tex = null; } this.K.clear(); this.O = null; }
  update(dt, cam) {
    const h = this.h, r = h.net && h.net.raw; if (h.lahke() || !r) { if (this.m) this.zrus(); return; } if (STAV.let > 0) { if (this.m) this.m.visible = false; return; }
    if ((this.t -= dt) <= 0) { this.t = 4; this.poskladaj(cam.position, r); } if (this.m) { this.m.visible = this.m.count > 0; osvetliHromadu(this.m, h.sky, h.sky.E ?? 30); }
  }
  poskladaj(p, r) {
    const h = this.h, n = performance.now(), lon = r.lon + p.x / r.kx, lat = r.lat - p.z / r.ky;
    if (!this.O || this.raw !== r || n - this.tO > 60000 || Math.hypot((lon - this.lon) * r.kx, (lat - this.lat) * r.ky) > 3000) { // nové rozloženie raz za minútu alebo po 3 km
      const d = h.zive() || zPocasia(h.poc() || {}, h.rok(), r.h0), S = skladba(d, 1 - (h.sky.night || 0), ROK[h.rok()] ?? 0.5); Object.assign(this, { raw: r, tO: n, lon, lat, O: objekty(S, lon, lat, Math.floor(h.cas() / 86400), 14000) });
    }
    const B = this.O.map((u) => ({ u, x: h.net.X(u.p[0]), z: h.net.Z(u.p[1]) })).map((o) => ({ ...o, D: Math.max(0, Math.hypot(o.x - p.x, o.z - p.z) - o.u.r) })).sort((a, b) => a.D - b.D).slice(0, NAJ), L = [], zive = new Set();
    for (const { u, x, z } of B) {
      zive.add(u.k); let P = this.K.get(u.k); if (!P) this.K.set(u.k, P = kusy(u.q, { r: u.r, v: Math.max(60, u.vrch - u.dno), mn: u.mn / 100, s: Math.abs(u.p[0] + u.p[1]) % 9973 }));
      const y = u.dno - r.h0, t = druhOblaku(u.q).tvar, a = t === 'veza' || t === 'karfiol' ? 1 : 0.4 + u.kr * 0.006; for (const c of P) L.push([x + c[0], y + c[1], z + c[2], c[3], c[4], c[5], c[6] * a, Math.hypot(x + c[0] - p.x, y + c[1] - p.y, z + c[2] - p.z), c[7], c[8], c[9], c[10]]);
    }
    for (const k of this.K.keys()) if (!zive.has(k)) this.K.delete(k);
    if (!L.length) { if (this.m) this.m.count = 0; return; } if (!this.m) { this.tex = kresbyMrakov(); this.m = hromadaMrakov(this.tex); this.m.renderOrder = -1; this.h.scene.add(this.m); } naplnHromadu(this.m, L, 200);
  }
}
