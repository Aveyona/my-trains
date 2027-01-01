// Ostatní skutoční hráči vnútri stanice a v herni: postava s menom, chôdza po bodoch, ktorými naozaj prešli, sadnutie k stolu, stávka, výsledok a odchod.
// Údaje dáva server (includes/herna.php, úkon kde). Vymyslené postavy sem nepatria, kto sa neohlási, toho nevidno. Podoba je tá istá, v akej hráča vidno vonku (src/spoluhraci.js).
import * as THREE from 'three';
import { sprievodca } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';
import { civil, menovka } from './spoluhraci.js';
import { STOLICKY } from './herna-izba.js';

const uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), KON = [0, -3.15], SED = -0.38;
/** kto sa na stoličky nezmestí, stojí okolo stola */
const STOJI = [[-1.6, 2.1], [2, 2.1], [2.85, -1.3], [-2.85, -1.3], [-0.4, 2.3], [0.8, 2.3]].map(([x, z]) => [x, z, Math.atan2(x, z)]);
/** obchádzka okolo stola: rohy, cez ktoré treba ísť z a do b */
export const okolo = (a, b) => { if (!((a[2] < -1.2 && b[2] > -0.3) || (a[2] > -0.3 && b[2] < -1.2))) return []; const s = (b[2] > -0.3 ? b[0] : a[0]) < 0 ? -2.65 : 2.65, r = [[s, a[1], -1.75], [s, a[1], 0]]; if (Math.max(a[2], b[2]) > 0.7) r.push([s, a[1], 1.75]); return a[2] < b[2] ? r : r.reverse(); };

export class Hraci {
  /** izba = je to herňa so stolom, inak hala */
  constructor(scena, izba) { this.scena = scena; this.izba = izba; this.P = new Map(); this.kolo = -1; }
  novy(q) {
    const G = new THREE.Group(), T = sprievodca(HV, { ...civil(q.id), prazdne: 1 }), m = menovka(q.m || 'Hráč'); T.traverse((o) => { if (o.isMesh) o.castShadow = true; }); m.position.y = 1.98; m.material.toneMapped = false; G.add(T, m); G.rotation.order = 'YXZ'; this.scena.add(G);
    const [x, y, z, a] = q.p[q.p.length - 1].map((n) => n / 100); return { id: q.id, meno: q.m, G, T, m, x, y, z, a, ca: a, cesta: [], sed: 0, s: 0, f: 0, w: 0, t: q.id % 7, ms: 0, e: 0, gest: 0, nakl: 0 };
  }
  /** zoznam od servera; vráti true, ak niekto prišiel, odišiel alebo stavil */
  prijmi(r) {
    let zmena = false; const je = new Set();
    for (const q of r.h) {
      je.add(q.id); let g = this.P.get(q.id); if (g && (g.meno !== q.m || g.prec)) { this.zrus(q.id); g = null; } const nova = !g; if (nova) { this.P.set(q.id, (g = this.novy(q))); zmena = true; }
      if (q.t !== g.ms) {
        g.ms = q.t; const B = q.p.map((b) => b.map((n) => n / 100)); g.ca = B[B.length - 1][3];
        if (q.s) { if (!g.s) { g.s = 1; g.miesto = this.volne(); const [x, z, a] = g.miesto; if (nova) { Object.assign(g, { x, y: 0, z, a, sed: g.miesto.sedadlo ? 1 : 0 }); } else this.chod(g, [x, 0, z]); g.ca = a; } g.ca = g.miesto[2]; }
        else { if (g.s) { g.s = 0; g.miesto = null; g.cesta = []; } if (!nova) for (const b of B) this.chod(g, b); }
      }
      if (this.izba) { if (r.kolo !== this.kolo || nova) g.e = r.kolo !== this.kolo ? 0 : g.e; if (q.e && q.e !== g.e) { g.e = q.e; g.gest = 1.4; this.povedal(g, `Stávka ${q.e.toLocaleString('sk')} €`); zmena = true; } }
    }
    this.kolo = r.kolo; for (const [id, g] of this.P) if (!je.has(id) && !g.prec) { zmena = true; if (this.izba) { g.s = 0; g.miesto = null; g.prec = 1; this.chod(g, [KON[0], 0, KON[1]]); } else this.zrus(id); } // z herne odíde dverami
    return zmena;
  }
  /** voľná stolička, potom miesto na státie pri stole */
  volne() { const o = [...this.P.values()].map((g) => g.miesto), L = [...STOLICKY, ...STOJI], i = Math.max(0, L.findIndex((q) => !o.includes(q))), q = L[i]; q.sedadlo = i < STOLICKY.length; return q; }
  chod(g, b) { const a = g.cesta.length ? g.cesta[g.cesta.length - 1] : [g.x, g.y, g.z]; if (Math.hypot(b[0] - a[0], b[2] - a[2]) + Math.abs(b[1] - a[1]) < 0.05) return; if (this.izba) g.cesta.push(...okolo(a, b)); g.cesta.push(b); let l = 0, p = [g.x, g.y, g.z]; for (const q of g.cesta) { l += Math.hypot(q[0] - p[0], q[2] - p[2]); p = q; } g.v = Math.min(4.5, Math.max(1.3, l / 2.4)); }
  /** hlásenie nad hlavou */
  povedal(g, t) { this.ticho(g); const s = (g.rec = menovka(t, 40, 0.17)); s.t = 6; s.material.toneMapped = false; g.G.add(s); }
  /** výsledok kola: L = [{ id, e, v }] */
  vysledok(L) { for (const q of L) { const g = this.P.get(q.id), c = (q.v || 0) - q.e; if (g && q.e) this.povedal(g, c > 0 ? `Vyhral ${c.toLocaleString('sk')} €` : c < 0 ? `Prehral ${(-c).toLocaleString('sk')} €` : 'Vklad späť'); } }
  ticho(g) { if (!g.rec) return; g.rec.removeFromParent(); g.rec.material.map.dispose(); g.rec.material.dispose(); g.rec = null; }
  zrus(id) { const g = this.P.get(id); if (!g) return; this.ticho(g); g.G.removeFromParent(); g.T.traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); g.m.material.map.dispose(); g.m.material.dispose(); this.P.delete(id); }
  zrusVsetko() { for (const id of [...this.P.keys()]) this.zrus(id); }
  krok(dt) {
    for (const [id, g] of this.P) {
      g.t += dt; let ide = 0; const c = g.cesta[0], vst = g.cesta.length || !g.s || !g.miesto.sedadlo; g.sed += ((vst ? 0 : 1) - g.sed) * Math.min(1, dt * 5); if (Math.abs(g.sed) < 0.01) g.sed = 0;
      if (c && g.sed < 0.15) { let s = g.v * dt; while (g.cesta.length && s > 0) { const b = g.cesta[0], dx = b[0] - g.x, dz = b[2] - g.z, l = Math.hypot(dx, dz), k = l > s ? s / l : 1; if (l > 0.02) g.smer = Math.atan2(-dx, -dz); g.x += dx * k; g.y += (b[1] - g.y) * k; g.z += dz * k; s -= l; g.f += Math.min(l, g.v * dt) * 4.2; if (k === 1) g.cesta.shift(); } ide = 1; }
      else if (!c && g.prec) { this.zrus(id); continue; }
      g.w += (ide - g.w) * Math.min(1, dt * 7); g.a += uhol((ide ? g.smer : g.ca) - g.a) * Math.min(1, dt * 8); g.gest = Math.max(0, g.gest - dt); g.nakl += ((g.gest > 0 ? 1 : 0) - g.nakl) * Math.min(1, dt * 6);
      const { hlava: H, N, P, R } = g.T.userData.kostra, q = g.sed, n = g.nakl; g.T.userData.hyb(g.f, g.w, g.t);
      if (q || n) { for (const i of [0, 1]) { N[i].rotation.x += (1.5 - N[i].rotation.x) * q; P[i].rotation.x += (-1.5 - P[i].rotation.x) * q; R[i].rotation.x += ((i ? 1.12 : 1.05) - R[i].rotation.x) * q; } R[1].rotation.x += n * (q ? 0.35 : 1.1); H.rotation.x -= q * 0.16; }
      g.T.position.y = SED * q; g.T.rotation.x = -0.14 * n; g.m.position.y = 1.98 + SED * q; if (g.rec) { g.rec.position.y = g.m.position.y + 0.2; if ((g.rec.t -= dt) < 0) this.ticho(g); }
      g.G.position.set(g.x, g.y, g.z); g.G.rotation.y = g.a;
    }
  }
}
