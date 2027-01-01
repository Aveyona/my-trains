// Zaparkované autá: na parkoviskách pri staniciach a pri rodinných domoch. Kde ktoré stojí, vychádza z miesta na mape a zo spoločného času, takže je u všetkých hráčov rovnaké.
import { nah, cislo, miesto } from './plan-aut.js';
import { FARBY } from './auta.js';
import { naPozemku } from './mimo-pozemkov.js';
import { sirka } from './paint.js';
import { naVozovke } from './auto-tvar.js';

const STAN = 1200, DOBA = 2700, VIDNO = 460, ZMENA = 130; // s, ako dlho auto stojí pri stanici a pri dome; m, dokiaľ sa kreslí a odkiaľ sa smie vymeniť
/** podiel obsadených miest z nastavení hráča, 0 až 1 */
export const PARK = { podiel: 1 };
/** koľko miest je obsadených: pri stanici cez deň, pri domoch v noci */
const stanica = (h) => (h < 5 ? 0.22 : h < 7 ? 0.45 : h < 16 ? 0.78 : h < 19 ? 0.55 : h < 22 ? 0.35 : 0.25), dom = (h) => (h < 6 ? 0.95 : h < 8 ? 0.75 : h < 15 ? 0.45 : h < 18 ? 0.65 : h < 21 ? 0.85 : 0.95);

/** ktoré auto na mieste práve stojí; pred očami hráča sa nevymení */
export function obsad(L, t, hod, cam, doma, pred) {
  let zm = false; const po = (doma ? dom : stanica)(hod) * PARK.podiel; for (const c of L) {
    if (c.id === undefined || c.rob) continue; const T = t / (doma ? DOBA : STAN) + nah(c.id, 41), e = Math.floor(T), kl = e + (nah(c.id, e, 42) < po ? 0 : 0.5); if (kl === c.kl) continue; const blizko = c.kl !== undefined && Math.hypot(c.x - cam.x, c.z - cam.z) < ZMENA; if (blizko && (!pred || c.skus === kl)) continue;
    const h = cislo(c.id, doma ? 1 : e, 43), u = nah(h, 1), nie = kl % 1 > 0, k = u < 0.26 ? 0 : u < 0.46 ? 1 : u < 0.62 ? 5 : u < 0.78 ? 6 : u < 0.92 ? 7 : u < 0.96 ? 8 : 2, farba = FARBY[nah(h, 2) * FARBY.length | 0]; if (blizko) { if (!nie && c.zab) continue; /* na mieste stojí iné auto */ c.skus = kl; if (nie !== !!c.nie && (T - e) * STAN < 25 && pred(c, { nie, k, c: farba, h })) c.kl = kl; continue; } c.kl = kl; c.nie = nie; c.k = k; c.c = farba; zm = true;
  } return zm;
}

export class PriDomoch {
  constructor(net, land) { this.net = net; this.land = land; this.reset(); }
  reset() { this.m = new Map(); this.L = []; this.rob = null; }
  /** každé volanie pripraví najviac jeden štvorec mapy; vráti true, keď treba prekresliť */
  krok(c, cesty) {
    if (!cesty || !cesty.lines.length) { this.rob = null; return false; } let zm = false; for (const [k, q] of this.m) if (!this.land.ch.has(k) || Math.hypot(q.x - c.x, q.z - c.z) > VIDNO + 300) { this.m.delete(k); zm = true; }
    if (this.rob) { const R = this.rob, t = performance.now(); let q; do q = R.it.next(); while (!q.done && performance.now() - t < 0.8); if (q.done) { this.rob = null; const h = this.land.ch.get(R.k); if (h && h.hs === R.hs) { this.m.set(R.k, { hs: R.hs, c: R.c, x: R.x, z: R.z, L: q.value }); zm = true; } } }
    else for (const [k, ch] of this.land.ch) { if (!ch.hs || !ch.hs.length) continue; const x = ch.hs[0].ax, z = ch.hs[0].az; if (Math.hypot(x - c.x, z - c.z) > VIDNO + 200) continue; const q = this.m.get(k); if (q && q.hs === ch.hs && q.c === cesty.keys) continue; this.rob = { k, hs: ch.hs, c: cesty.keys, x, z, it: this.stvorec(ch.hs, cesty.lines, q) }; break; } // počíta sa po dome, najviac asi 0,8 ms v snímke
    if (zm) { const V = [...this.m.values()].flatMap((q) => q.L).sort((a, b) => a.x - b.x), zle = new Set(); /* autá domov z dvoch susedných štvorcov sa nesmú prekrývať */ for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length && V[j].x - V[i].x < 5.4; j++) if (Math.hypot(V[j].x - V[i].x, V[j].z - V[i].z) < 5.4) zle.add(V[i].id > V[j].id ? V[i] : V[j]); this.L = zle.size ? V.filter((q) => !zle.has(q)) : V; } return zm;
  }
  * stvorec(hs, lines, bolo) {
    const o = [], land = this.land, net = this.net, stare = new Map(bolo ? bolo.L.map((q) => [q.id, q]) : []); const H = hs.map((h) => ({ h, id: miesto(net, h.ax, h.az) })).filter((q) => nah(q.id, 31) < 0.62).sort((a, b) => a.id - b.id);
    for (const { h, id } of H) { yield; const S = (h.x1 - h.x0) * (h.z1 - h.z0); if (S < 35 || S > 700) continue; let b = null, D = 38;
      for (const l of lines) { const f = l.f; if (l.k[0] > 15 || f.b || h.ax < f.x0 - D || h.ax > f.x1 + D || h.az < f.z0 - D || h.az > f.z1 + D) continue; for (let i = 1; i < l.n; i++) { const x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1], dx = l.g[2 * i] - x0, dz = l.g[2 * i + 1] - z0, L = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((h.ax - x0) * dx + (h.az - z0) * dz) / (L * L))), d = Math.hypot(x0 + dx * k - h.ax, z0 + dz * k - h.az); if (d < D) { D = d; b = { l, x: x0 + dx * k, z: z0 + dz * k, tx: dx / L, tz: dz / L }; } } }
      if (!b || D < 5) continue; let sx = -b.tz, sz = b.tx; if ((h.ax - b.x) * sx + (h.az - b.z) * sz < 0) { sx = -sx; sz = -sz; } const kr = sirka(b.l.f) / 2;
      for (const typ of nah(id, 32) < 0.6 ? [1, 0] : [0, 1]) { // 1 = na príjazde k domu, 0 = pri kraji cesty
        const p = (nah(id, 33) - 0.5) * 9, e = kr + (typ ? 3.1 : 1.2), x = b.x + b.tx * p + sx * e, z = b.z + b.tz * p + sz * e, sm = nah(id, 34) < 0.7, a = typ ? Math.atan2(-sx, -sz) + (sm ? 0 : Math.PI) : Math.atan2(-b.tx, -b.tz) + (sm ? 0 : Math.PI), ux = -Math.sin(a), uz = -Math.cos(a);
        if ([-2.1, 0, 2.1].some((q) => land.vDome(x + ux * q, z + uz * q, 1) || (land.okolie && land.okolie.naDlazbe(x + ux * q, z + uz * q, 1))) || net.near(x, z, 8) < 6 || naPozemku(net, x, z, 3) || o.some((q) => Math.hypot(q.x - x, q.z - z) < 5.6) || this.naCeste(x, z, a, lines)) continue; const y = land.y(x, z, null); if (y === null) continue;
        const Y = (q, w) => land.y(x + ux * q - uz * w, z + uz * q + ux * w, y), P = Math.atan2(Y(1.4, 0) - Y(-1.4, 0), 2.8), R = Math.atan2(Y(0, 0.78) - Y(0, -0.78), 1.56); if (Math.abs(P) > 0.22 || Math.abs(R) > 0.16) continue;
        const s = stare.get(id); o.push(s && Math.hypot(s.x - x, s.z - z) < 0.5 ? Object.assign(s, { y: y + 0.02, p: P, r: R }) : { id, x, z, y: y + 0.02, a, p: P, r: R, k: 0, c: 0, off: true, nie: true }); break; } }
    return o;
  }
  /** zasahuje auto do vozovky? Cesty na zemi podľa celej mapy, k tomu mosty; kým mapa nie je, radšej áno */
  naCeste(x, z, a, lines, l = 2.8) {
    if (naVozovke(this.land.world, x, z, a, l) !== false) return true; const ux = -Math.sin(a), uz = -Math.cos(a);
    for (const l of lines) { const f = l.f, r = sirka(f) / 2 + 1.1; if (f.b !== 'bridge' || x < f.x0 - r - 2 || x > f.x1 + r + 2 || z < f.z0 - r - 2 || z > f.z1 + r + 2) continue; for (let i = 1; i < l.n; i++) { const x0 = l.g[2 * i - 2], z0 = l.g[2 * i - 1], dx = l.g[2 * i] - x0, dz = l.g[2 * i + 1] - z0, L2 = dx * dx + dz * dz || 1e-9; for (const e of [-2.6, -1.3, 0, 1.3, 2.6]) { const X = x + ux * e, Z = z + uz * e, k = Math.max(0, Math.min(1, ((X - x0) * dx + (Z - z0) * dz) / L2)); if (Math.hypot(x0 + dx * k - X, z0 + dz * k - Z) < r) return true; } } } return false;
  }
  viditelne(c) { return this.L.filter((q) => !q.nie && Math.hypot(q.x - c.x, q.z - c.z) < VIDNO); }
}
