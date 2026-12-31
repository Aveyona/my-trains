// Brodenie autom: cez potok, jarok a plytkú riečku sa dá prejsť, väčšia rieka, jazero a nádrž auto zastavia. Voda je z mapy (© prispievatelia OpenStreetMap), tu sa len posudzuje a pridáva sa čľapnutie.
import * as THREE from 'three';

const SIRKA = 20, KALUZ = 12, N = 260, VRCH = 108; // m: najširšia rieka na prebrodenie a najväčšia mláka, počet kvapiek a bodov jednej štrkovej lavice
const vRingu = (g, x, z) => { let c = false; for (let i = 0, j = g.length - 2; i < g.length; j = i, i += 2) if ((g[i + 1] > z) !== (g[j + 1] > z) && x < (g[j] - g[i]) * (z - g[i + 1]) / (g[j + 1] - g[i + 1]) + g[i]) c = !c; return c; };

export class Brod {
  constructor(scene, land, snd) { Object.assign(this, { scene, land, snd, M: new Map(), k: '', K: [], n: 0, tZ: 0 }); }
  /** vodné plochy z dlaždíc; ostrovčeky sa rátajú k rieke, inak by sa dala veľká rieka prejsť po ramenách */
  plochy() {
    const t = [...this.land.t.v.values()].filter((q) => q.z === 14 && q.ok === 1), k = t.map((q) => q.x + '/' + q.y).join() + ',' + this.land.t.lon0; if (k !== this.k) { this.k = k; this.M.clear(); this.F = t.flatMap((q) => (q.data.water || []).filter((f) => f.t === 3 && f.b !== 'tunnel')); } return this.F;
  }
  /** 0 = sucho, 1 = plytká voda, cez ktorú auto prejde, 2 = hlboká voda */
  druh(x, z) {
    const m = this.land.at(x, z); if (!m || m[2] <= 140) return 0; const F = this.plochy(), k = Math.round(x) + ',' + Math.round(z); let d = this.M.get(k); if (d === undefined) { if (this.M.size > 4000) this.M.clear(); this.M.set(k, (d = this.posud(F, x, z))); } return d;
  }
  posud(F, x, z) {
    const L = F.filter((f) => f.x1 > x - SIRKA && f.x0 < x + SIRKA && f.z1 > z - SIRKA && f.z0 < z + SIRKA), je = (a, b) => L.find((f) => a >= f.x0 && a <= f.x1 && b >= f.z0 && b <= f.z1 && vRingu(f.r[0], a, b)), f = je(x, z); if (!f) return 1; /* tok nakreslený len čiarou: potok, jarok, malá riečka */
    if (f.c === 'swimming_pool' || f.c === 'ocean') return 2; if (f.c !== 'river' && f.c !== 'canal') return f.x1 - f.x0 <= KALUZ && f.z1 - f.z0 <= KALUZ ? 1 : 2;
    for (let i = 0; i < 12; i++) { const s = Math.sin(i * Math.PI / 12), c = Math.cos(i * Math.PI / 12); let w = 0; for (const q of [1, -1]) for (let r = 1; w <= SIRKA && je(x + s * r * q, z + c * r * q); r++) w++; if (w < SIRKA) return 1; } return 2; // šírka je najkratšia priečka cez vodu
  }
  /** po čom ide koleso vo vode s hladinou y: kamenisté dno pod hladinou, breh alebo štrková lavica; this.mokre = koleso je vo vode */
  dno(x, z, y) {
    const k = 0.05 * Math.sin(x * 2.3 + z * 0.7) + 0.05 * Math.sin(z * 2.9 - x * 1.1), z0 = this.land.zem(x, z) ?? y, ciara = z0 > y - 0.05 && this.land.at(x, z)[2] > 220; let n = ciara ? y - 0.13 + k * 0.6 : Math.max(z0, y - 0.24 + k); const l = this.lavica(x, z); if (l !== null && l > n) n = l; this.mokre = n < y - 0.03; return n;
  }
  /** výška nakreslenej štrkovej lavice v rieke (src/prud.js), null = nie je tu */
  lavica(x, z) {
    const X = Math.floor(x / 200), Z = Math.floor(z / 200); let v = null; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
      const c = this.land.ch.na(X + a, Z + b), g = c && c.lav3 && c.lav3.geometry; if (!g) continue; const p = g.attributes.position.array, I = g.index.array, u = x - c.cx * 200, w = z - c.cz * 200, B = (g.userData.kopy ||= Array.from({ length: p.length / 3 / VRCH }, (_, i) => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let k = i * VRCH; k < (i + 1) * VRCH; k++) { x0 = Math.min(x0, p[k * 3]); x1 = Math.max(x1, p[k * 3]); z0 = Math.min(z0, p[k * 3 + 2]); z1 = Math.max(z1, p[k * 3 + 2]); } return [x0, x1, z0, z1]; })), T = I.length / B.length;
      B.forEach(([x0, x1, z0, z1], i) => { if (u < x0 || u > x1 || w < z0 || w > z1) return; for (let t = i * T; t < (i + 1) * T; t += 3) { const [e, f, h] = [I[t] * 3, I[t + 1] * 3, I[t + 2] * 3], dx = p[f] - p[e], dz = p[f + 2] - p[e + 2], ex = p[h] - p[e], ez = p[h + 2] - p[e + 2], D = dx * ez - ex * dz; if (Math.abs(D) < 1e-6) continue; const q = ((u - p[e]) * ez - ex * (w - p[e + 2])) / D, s = (dx * (w - p[e + 2]) - (u - p[e]) * dz) / D; if (q < 0 || s < 0 || q + s > 1) continue; const y = p[e + 1] + q * (p[f + 1] - p[e + 1]) + s * (p[h + 1] - p[e + 1]); if (v === null || y > v) v = y; } }); } return v;
  }

  /** čľapnutie od kolesa; v = rýchlosť auta, a = smer, kam auto ide */
  clapni(x, y, z, v, a) {
    const r = Math.min(1, Math.abs(v) / 9); if (r < 0.08) return; if (!this.b) this.zaloz(); const vx = -Math.sin(a) * v * 0.45, vz = -Math.cos(a) * v * 0.45;
    for (let i = 0, n = 8 + Math.round(r * 18); i < n; i++) { const k = this.n++ % N, j = k * 3, u = Math.random() * 6.283, s = (0.4 + Math.random()) * (0.5 + r * 1.5); this.p[j] = x + Math.cos(u) * 0.2; this.p[j + 1] = y + 0.05; this.p[j + 2] = z + Math.sin(u) * 0.2; this.w[j] = vx + Math.cos(u) * s; this.w[j + 1] = (0.8 + Math.random() * 1.6) * (0.5 + r * 1.4); this.w[j + 2] = vz + Math.sin(u) * s; this.y[k] = y - 0.1; } this.b.visible = true;
    const t = performance.now(); if (t - this.tZ > 170) { this.tZ = t; this.zvuk(0.12 + r * 0.5); }
  }
  zaloz() {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 32; const q = g.createRadialGradient(16, 16, 1, 16, 16, 15); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.5, 'rgba(255,255,255,.6)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 32, 32);
    this.p = new Float32Array(N * 3).fill(-1e4); this.w = new Float32Array(N * 3); this.y = new Float32Array(N).fill(1e9); const e = new THREE.BufferGeometry(); e.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); this.b = new THREE.Points(e, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), color: 0xf2f8f8, size: 0.15, transparent: true, opacity: 0.8, depthWrite: false })); this.b.frustumCulled = false; this.b.renderOrder = 12; /* až po hladine, tá by ich prekreslila */ e.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9); this.hrej = 90; /* kvapky sú chvíľu zapnuté aj bez vody, aby si karta pripravila program a prvé čľapnutie nechýbalo */ this.scene.add(this.b);
  }
  krok(dt, noc = 0, jazda = false) {
    if (jazda && !this.b) this.zaloz();
    if (!this.b || !this.b.visible) return; const { p, w, y } = this; let z = 0; for (let k = 0; k < N; k++) { if (y[k] > 1e8) continue; const j = k * 3; w[j + 1] -= 9.8 * dt; p[j] += w[j] * dt; p[j + 1] += w[j + 1] * dt; p[j + 2] += w[j + 2] * dt; if (p[j + 1] < y[k]) { y[k] = 1e9; p[j + 1] = -1e4; } else z++; }
    this.b.geometry.attributes.position.needsUpdate = true; this.b.material.color.setHex(0xf2f8f8).multiplyScalar(1 - 0.85 * Math.min(1, noc)); if (!z && --this.hrej < 0) this.b.visible = false;
  }
  zvuk(v) {
    const S = this.snd, c = S.c; if (!c || S.mute) return; const t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), l = 0.28 + v * 0.35; s.buffer = S.buf; f.type = 'bandpass'; f.Q.value = 0.7; f.frequency.setValueAtTime(500 + Math.random() * 250, t); f.frequency.exponentialRampToValueAtTime(1700 + Math.random() * 500, t + l * 0.4); f.frequency.exponentialRampToValueAtTime(700, t + l);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * 0.6, t + 0.03); g.gain.exponentialRampToValueAtTime(0.001, t + l); s.connect(f); f.connect(g); g.connect(S.g.jazda); s.start(t, Math.random() * 1.5, l + 0.05); s.onended = () => g.disconnect();
  }
}
