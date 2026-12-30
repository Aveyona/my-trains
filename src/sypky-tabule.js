// Tabuľa s menami majiteľov na obilnom sile, ktoré si hráči kúpili (includes/sypky.php). Vidia ju všetci. Zoznam sa pýta, len keď je silo blízko, potom raz za minútu.
import * as THREE from 'three';
import { NASYPKY } from './modely/stavby/nasypky.js';
import { textMat } from './world.js';

const SILA = NASYPKY.filter((m) => m.naklad === 'obilie'), VIDNO = 900;
/** najviac dve mená, aby sa text na tabuľu zmestil a dal prečítať */
const napis = (M) => (M.length < 2 ? 'Majiteľ: ' : 'Majitelia: ') + M.slice(0, 2).join(', ') + (M.length > 2 ? ` a ${M.length - 2} ${M.length < 7 ? 'ďalší' : 'ďalších'}` : '');
export class SypkyTabule {
  constructor(scene, net, url) { Object.assign(this, { scene, net, url }); this.D = new Map(); this.M = new Map(); this.tN = 0; }
  async nacitaj() { this.tN = performance.now(); if (!this.url) return; try { const r = await fetch(this.url, { credentials: 'same-origin' }); if (r.ok) this.nastav(await r.json()); } catch { /* skúsi sa o minútu */ } }
  nastav(L) { this.D = new Map((Array.isArray(L) ? L : []).filter((q) => (q.v || []).length).map((q) => [q.st, napis(q.v.map((m) => m[0]))])); }
  zrus(m) { const q = this.M.get(m); if (!q) return; this.scene.remove(q.G); q.T.map.dispose(); q.T.dispose(); q.P.dispose(); this.M.delete(m); }
  /** volá sa raz za sekundu; c = stred pohľadu */
  update(c) {
    const { net } = this, B = SILA.filter((m) => Math.hypot(net.X(m.p[0]) - c.x, net.Z(m.p[1]) - c.z) < VIDNO); if (B.length && (!this.tN || performance.now() - this.tN > 60000)) this.nacitaj();
    for (const [m, q] of this.M) if (!B.includes(m) || q.gen !== net.gen || q.meno !== this.D.get(m.stanica)) this.zrus(m);
    for (const m of B) { const meno = this.D.get(m.stanica); if (meno && !this.M.has(m) && net.edges[m.e] && (m.gen === net.gen || m.priprav(net))) this.postav(m, meno); }
  }
  postav(m, meno) {
    const { net } = this, L = -m.d.k[0], R = m.d.k[1], a = Math.min(R - L + 0.4, 5.4), G = new THREE.Group(), T = textMat(meno, { bg: '#1f5b3a', fg: '#fff', w: 1024, h: 128 }), P = new THREE.PlaneGeometry(a, a / 8);
    for (const e of [-1, 1]) { const q = new THREE.Mesh(P, T); q.position.set(e * 3.3, 6.9 + a / 8 + 0.06, (L + R) / 2); q.rotation.y = e * Math.PI / 2; G.add(q); } // nad tabuľou s názvom sila
    G.position.set(net.X(m.p[0]), net.y(m.e, m.s), net.Z(m.p[1])); G.rotation.y = Math.atan2(-m.os[1], m.os[0]); this.scene.add(G); this.M.set(m, { G, T, P, meno, gen: net.gen });
  }
}
