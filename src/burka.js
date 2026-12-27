// Búrka: blesky so zábleskom na krajine a hrom oneskorený podľa vzdialenosti (330 m/s). Kedy a kde udrie, určuje spoločný čas,
// preto hráči blízko seba vidia ten istý blesk. Mimo záblesku búrka nič nekreslí.
import * as THREE from 'three';
import { BLESK } from './sky.js';

const TAKT = 7000, N = 46, sum = (k, j) => { let h = Math.imul(k ^ (j * 0x9e3779b1), 0x85ebca6b); h ^= h >>> 13; h = Math.imul(h, 0xc2b2ae35); h ^= h >>> 16; return (h >>> 0) / 4294967296; };
const pokoj = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export class Burka {
  constructor(scene, sky) {
    this.sky = sky; this.H = []; this.k = 0; this.z = null; this.zab = 0; this.smer = new THREE.Vector3(0, 0.3, 1);
    const g = new THREE.BufferGeometry(); this.p = new Float32Array(N * 18); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setDrawRange(0, 0);
    this.m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(5, 5.6, 7), transparent: true, opacity: 0, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); this.m.frustumCulled = false; this.m.visible = false; this.m.renderOrder = 4; scene.add(this.m);
  }
  /** blesk číslo k: vzdialenosť v metroch, smer, či ho vidno až po zem */
  udri(k, cam) {
    const d = 700 + sum(k, 2) ** 1.4 * 8800, u = sum(k, 3) * Math.PI * 2, zem = sum(k, 4) < 0.7; this.z = { t: 0, d, zem, druhy: sum(k, 5) < 0.55 }; this.smer.set(Math.sin(u), 0.28, Math.cos(u)).normalize();
    this.H.push({ t: performance.now() + d / 0.33, b: Math.max(0.08, Math.min(1, 1.12 - d / 8200)) }); this.H.sort((a, b) => a.t - b.t); if (!zem) return;
    // lomená čiara z mraku po zem s jednou alebo dvoma vetvami, otočená ku kamere
    const D = Math.min(d, 5200), sx = Math.cos(u), sz = -Math.sin(u), bx = cam.position.x + Math.sin(u) * D, bz = cam.position.z + Math.cos(u) * D, dole = cam.position.y - 260, hore = cam.position.y + D * 0.34 + 420, sir = Math.max(1.1, D * 0.0013); let q = 0, j = 10;
    const pas = (a, b, w) => { if (q + 18 > this.p.length) return; const P = this.p, daj = (o, y, k2) => { P[q++] = bx + sx * (o + k2); P[q++] = y; P[q++] = bz + sz * (o + k2); }; daj(a[0], a[1], -w); daj(a[0], a[1], w); daj(b[0], b[1], w); daj(a[0], a[1], -w); daj(b[0], b[1], w); daj(b[0], b[1], -w); };
    const cesta = (x, y, kon, n, sklon, w) => { let a = [x, y]; const kr = (kon - y) / n, B = []; for (let i = 0; i < n; i++) { const b = [a[0] + (sum(k, j++) - 0.5 + sklon) * Math.abs(kr) * 1.15, a[1] + kr * (0.75 + sum(k, j++) * 0.5)]; if (i === n - 1) b[1] = kon; pas(a, b, w * (1 - 0.45 * i / n)); B.push(b); a = b; } return B; };
    const K = cesta((sum(k, 6) - 0.5) * 300, hore, dole, 22, (sum(k, 7) - 0.5) * 0.35, sir); for (const [i, s] of [[5, 0.75], [11, -0.7]]) { const b = K[i]; cesta(b[0], b[1], b[1] - (hore - dole) * 0.3, 9, s, sir * 0.5); }
    this.m.geometry.setDrawRange(0, q / 3); this.m.geometry.attributes.position.needsUpdate = true;
  }
  update(dt, cam, a, tunel) {
    if (a.burka > 0.3) { const k = Math.floor(Date.now() / TAKT); if (k !== this.k) { if (this.k && sum(k, 1) < 0.35 + 0.4 * a.burka) this.udri(k, cam); this.k = k; } } else if (this.k) this.k = 0;
    const z = this.z; let f = 0; if (z) { z.t += dt; const t = z.t, v = (o, s) => (t < o ? 0 : Math.min(1, (t - o) / 0.03) * Math.exp(-(t - o) * s)); f = v(0, 7) + (z.druhy && !pokoj() ? v(0.42, 5) * 0.7 : 0); if (t > 1.6) { this.z = null; f = 0; } }
    const o = z ? Math.exp(-z.d / 5200) * Math.min(1, a.vis / 6000 + 0.25) : 0; this.m.visible = !!(z && z.zem && f > 0.04 && !tunel); this.m.material.opacity = Math.min(1, f * (0.35 + o));
    const j = tunel ? 0 : f * o * (pokoj() ? 0.35 : 1); if (j !== this.zab) { this.sky.hemi.intensity += BLESK * (j - this.sky.blesk); this.sky.blesk = this.zab = j; this.sky.u.blesk.value.set(this.smer.x, this.smer.y, this.smer.z, tunel ? 0 : f * (0.3 + 0.7 * o)); }
  }
}
