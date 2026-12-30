// Vlastné depá hráčov v krajine: vidia ich všetci. Zoznam sa pýta zo servera, len keď je hráč pri niektorom pozemku, potom raz za minútu.
import * as THREE from 'three';
import { nastavPripojky, dostavPripojky } from './pripojky.js';
import { pozemok, POZEMKY, rohy, KOLAJ } from './depo-pravidla.js';
import { postavDepo, zrusDepo } from './depo-tvary.js';
import { lampy } from './svetla.js';
import { Vlak } from './vlak.js';
import { VAGONY } from './modely/vagony/index.js';
import { najdiRusen } from './modely/rusne/index.js';
import { typ } from './moje.js';
import { celkom } from './dvojica.js';
import { obnovMiesto } from './upravy.js';
import { SypkyTabule } from './sypky-tabule.js';

const VIDNO = 1600, VOZIDLA = 420, NIC = { len: 0, bogie: 0, mass: 0, brake: 0 };
/** rušeň alebo vozeň podľa kódu: { rusen, len } alebo null */
export function vozidlo(kod) { const t = typ(kod), w = VAGONY[kod] || VAGONY[t]; if (w) return { rusen: 0, len: w.roz ? w.roz.len : 24.5 }; const r = najdiRusen(kod) || najdiRusen(t); return r ? { rusen: 1, len: celkom(r.spec) } : null; }
/** postaví vystavené vozidlá na koľaj k; vráti skupinu, ktorú zruší zrusVozidla() */
export function vystav(k) {
  const G = new THREE.Group(), ids = []; let l = 0; for (const v of k.v) { const q = vozidlo(v); if (!q || l + q.len > KOLAJ) continue; l += q.len; ids.push(q.rusen ? 'R' + v : v); } if (!ids.length) return null;
  const V = new Vlak(G, null); V.spolu = true; V.set(ids, NIC); let z = -l / 2; for (const w of V.voz) { const s = z + w.z.len / 2; z += w.z.len; w.G.position.set(0, 0, s); w.B.forEach((b, i) => b.position.set(0, 0, s + (i ? 1 : -1) * w.z.bogie)); }
  G.position.set(k.x, (k.y0 + k.y1) / 2, k.z); G.rotation.order = 'YXZ'; G.rotation.y = -k.a + Math.PI / 2; G.rotation.x = -Math.atan2(k.y1 - k.y0, 50); G.userData.V = V; return G;
}
export const zrusVozidla = (G) => { G.removeFromParent(); G.userData.V.set([], NIC); };

export class VlastneDepa {
  /** zem(x, z) = výška terénu alebo null, kým krajina nie je hotová; h = { url, nizka() } */
  constructor(scene, net, land, world, zem, h) { Object.assign(this, { scene, net, land, world, zem, h }); this.D = new Map(); this.M = new Map(); this.t = this.tN = 0; this.L = []; this.tabule = new SypkyTabule(scene, net, (h.url || '').replace(/pozemky(?=$|[?&])/, 'sypky')); }
  async nacitaj() { this.tN = performance.now(); this.tabule.tN = 0; if (!this.h.url) return; try { const r = await fetch(this.h.url, { credentials: 'same-origin' }); if (r.ok) this.nastav(await r.json()); } catch { /* skúsi sa o minútu */ } }
  nastav(L) { this.D = new Map((Array.isArray(L) ? L : []).filter((q) => pozemok(q.p)).map((q) => [q.p, { n: q.n, m: q.m, k: q.k || 0, o: q.o.map(([t, x, z, r, v]) => ({ t, x, z, r, v })) }])); nastavPripojky(Object.fromEntries([...this.D].filter(([, q]) => q.k).map(([k, q]) => [k, q.k]))); if (this.h.pridaj && this.net.raw) dostavPripojky(this.net, this.world, this.land, this.h.pridaj, obnovMiesto); this.t = 0; }
  zrus(k) { const q = this.M.get(k); if (!q) return; for (const v of q.voz) zrusVozidla(v); zrusDepo(q.G); this.scene.remove(q.G); this.M.delete(k); }
  /** na kúpenom pozemku nerastú stromy */
  bezStromov(p, x, z) {
    const up = this.land.up, k = 'depo-' + p.id; if (!up || !up.U || up.U.has(k)) return; const a = p.u * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), r = this.net.raw, b = []; for (const [i, j] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const X = i * p.w / 2, Z = j * p.h / 2; b.push(Math.round((X * c - Z * s) / r.kx * 1e7), Math.round(-(X * s + Z * c) / r.ky * 1e7)); }
    const R = Math.hypot(p.w, p.h) / 2; up.pridaj({ k, t: 'plocha', d: 'strom', p: [p.lo, p.la], r: R, b }); obnovMiesto(this.world, this.land, x, z, R);
  }
  update(c) {
    const n = performance.now(); if (n - this.t < 1000) return; this.t = n; this.tabule.update(c); if (this.gen !== this.net.gen) { this.gen = this.net.gen; for (const k of [...this.M.keys()]) this.zrus(k); }
    const B = []; for (const p of POZEMKY) { const x = this.net.X(p.lo), z = this.net.Z(p.la), d = Math.hypot(x - c.x, z - c.z); if (d < VIDNO) B.push([p, x, z, d]); } if (B.length && (!this.tN || n - this.tN > 60000)) this.nacitaj();
    const vid = new Set(); for (const [p, x, z, d] of B) { const D = this.D.get(p.id); if (!D) continue; vid.add(p.id); this.jedno(p, D, x, z, d); } for (const k of [...this.M.keys()]) if (!vid.has(k)) this.zrus(k);
  }
  jedno(p, D, x, z, d) {
    this.bezStromov(p, x, z); const a = p.u * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), H = new Map(), zem = (X, Z) => { const k = Math.round(X * 4) + ',' + Math.round(Z * 4); let y = H.get(k); if (y === undefined) { y = this.zem(x + X * c - Z * s, z + X * s + Z * c); H.set(k, y === null || y === undefined ? null : y); } return y ?? null; };
    // terén sa spresňuje postupne, preto sa výšky v rohoch objektov porovnávajú každú sekundu
    const V = []; for (const o of D.o) for (const [X, Z] of [...rohy(o), [o.x, o.z]]) { const y = zem(X, Z); if (y === null) return; V.push(Math.round(y * 20)); } const kluc = JSON.stringify(D) + V.join(); let q = this.M.get(p.id);
    if (!q || q.kluc !== kluc) { this.zrus(p.id); const r = postavDepo({ ...D, ky: p.y / 100 - this.net.raw.h0 }, p, (X, Z) => zem(X, Z) ?? V[0] / 20, this.world.m.stat); q = { ...r, kluc, voz: [] }; r.G.position.set(x, 0, z); r.G.rotation.y = -a; if (r.lampy.length) { const L = lampy(r.lampy.map(([X, y, Z]) => { const R = 9, h = (i, j) => [X + i * R, (zem(X + i * R, Z + j * R) ?? y - 7.7) + 0.14, Z + j * R]; return [X, y, Z, [h(-1, -1), h(1, -1), h(1, 1), h(-1, 1)]]; })); r.G.add(L); } this.scene.add(r.G); this.M.set(p.id, q); }
    const chce = d < (this.h.nizka() ? VOZIDLA / 2 : VOZIDLA) + (q.voz.length ? 60 : 0); if (chce && !q.voz.length) { for (const k of q.kolaje) { const v = k.v.length && vystav(k); if (v) { q.G.add(v); q.voz.push(v); } } } else if (!chce && q.voz.length) { for (const v of q.voz) zrusVozidla(v); q.voz = []; }
  }
}
