// Pohyb po hangári ako v depe (src/depo-peso.js): chôdza s vlastným pilotom z pohľadu tretej osoby, voľná kamera, pohľad spod krídla a obchádzanie vybraného stroja.
// rez: 'okolo' = kamera krúži okolo stroja, 'peso' = chôdza, 'volna' = lietajúca kamera, 'pod' = pilot pri hrazde alebo v sedačke. Pohyb klávesmi z režimu okolo vráti hráča do chôdze alebo voľnej kamery.
import * as THREE from 'three';
import { HV } from '../modely/vagony/materialy.js';
import { sprievodca } from '../modely/vagony/ludia.js';
import { smie, volne } from './hala.js';

const RYCH = 2.1, BEH = 2.3, NAJ = 9, OKO = 1.6, kam = (dx, dz) => Math.atan2(-dx, -dz), uhol = (u) => { while (u > Math.PI) u -= 2 * Math.PI; while (u < -Math.PI) u += 2 * Math.PI; return u; };
export const KLAVESY = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyQ: 'u', KeyE: 'd' };

export class Pohyb {
  /** d = Hangar; stroje() → [{ kod, x, z, tvar(x, z, r) = stojí tam stroj? }] */
  constructor(d) { Object.assign(this, { d, on: !!d.h.store.get('hangarPesi', 1), rez: 'okolo', dr: new Set(), P: { x: 0, y: 2, z: -20, yaw: Math.PI, pitch: -0.1 }, x: 0, z: -22, a: Math.PI, dl: 4.4, dk: 4.4, f: 0, w: 0, t: 0, fig: null, bl: 1, html: '' }); }
  get hybeSa() { return this.dr.size > 0 || this.bl < 1 || this.w > 0.02; }
  stoji(x, z, r = 0.3) { return this.d.stroje().some((q) => q.tvar(x, z, r)); }
  voj(x, z) { return volne(x, z) && !this.stoji(x, z); }
  najblizsie(x, z) { if (this.voj(x, z)) return [x, z]; for (let r = 0.3; r < 12; r += 0.3) for (let i = 0; i < 24; i++) { const X = x + Math.cos(i / 24 * 6.2832) * r, Z = z + Math.sin(i / 24 * 6.2832) * r; if (this.voj(X, Z)) return [X, Z]; } return [0, -24]; }
  /** pilot sa postaví šikmo pred stroj a pozerá naň */
  kStroju(m) { const [x, z] = this.najblizsie(m.x + 3.6, m.z - 3.1); this.x = x; this.z = z; this.a = kam(m.x - x, m.z - z); this.P.yaw = this.a; this.P.pitch = -0.1; this.dk = this.dl; }
  /** plynulý prechod kamery zo starého miesta na nové */
  prelet() { const c = this.d.h.cam; this.z0 = [c.position.clone(), c.quaternion.clone()]; this.bl = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 0; }
  nastav(r) { if (r === this.rez) return; const c = this.d.h.cam; this.prelet(); if (r === 'volna' && this.rez !== 'peso') { const e = new THREE.Euler().setFromQuaternion(c.quaternion, 'YXZ'); Object.assign(this.P, { x: c.position.x, y: c.position.y, z: c.position.z, yaw: e.y, pitch: e.x }); this.W = null; } this.rez = r; this.d.tip(); }
  /** C: chôdza alebo voľná kamera */
  prepni() { if (this.rez !== 'okolo') this.on = !this.on; this.d.h.store.set('hangarPesi', this.on ? 1 : 0); if (this.on && this.rez === 'volna') { const P = this.P, [x, z] = this.najblizsie(P.x - Math.sin(P.yaw) * this.dl, P.z - Math.cos(P.yaw) * this.dl); this.x = x; this.z = z; } this.nastav(this.on ? 'peso' : 'volna'); }
  /** stroj, pri ktorom pilot stojí */
  pri() { if (this.rez !== 'peso') return null; let n = null; for (const q of this.d.stroje()) { const d = Math.hypot(q.x - this.x, q.z - this.z); if (d < 6.4 && (!n || d < n.d) && q.tvar(this.x, this.z, 1.5)) n = { ...q, d }; } return n; }
  /** E: pod krídlo alebo do sedačky a späť */
  akcia() { if (this.rez === 'pod') { this.P.yaw = this.a; this.P.pitch = -0.1; return this.nastav(this.on ? 'peso' : 'okolo'); } const q = this.pri(); if (!q) return this.d.sprava('Príď bližšie k stroju.'); if (this.d.co.kod !== q.kod) this.d.vyber(q.kod, 1); this.pod(); }
  pod() { const q = this.d.miesto(); this.P.yaw = 0; this.P.pitch = q.mot ? -0.22 : -0.3; this.oko = q.mot ? [q.x, 1.52, q.z - 0.14] : [q.x, 1.26, q.z + 0.95]; this.nastav('pod'); }
  toc(dx, dy) { const P = this.P; P.yaw += dx * 0.0036; P.pitch = Math.max(-1.35, Math.min(1.35, P.pitch + dy * 0.0032)); if (this.rez === 'pod') P.yaw = Math.max(-2.4, Math.min(2.4, P.yaw)); }
  zoom(k) { if (this.rez === 'peso') this.dl = Math.max(1.6, Math.min(NAJ, this.dl * k)); else if (this.rez === 'volna') { const P = this.P, d = k > 1 ? -0.9 : 0.9, c = Math.cos(P.pitch), n = [P.x - Math.sin(P.yaw) * c * d, P.y + Math.sin(P.pitch) * d, P.z - Math.cos(P.yaw) * c * d]; if (smie(...n)) [P.x, P.y, P.z] = n; } }

  krok(dt) {
    this.t += dt; if (this.bl < 1) this.bl = Math.min(1, this.bl + dt / 0.55); const D = this.dr, o = (a, b) => (D.has(a) ? 1 : 0) - (D.has(b) ? 1 : 0), f = o('f', 'b'), r = o('r', 'l'), u = o('u', 'd'), beh = D.has('shift');
    if (this.rez === 'okolo' && (f || r || u) && !this.d.up) this.nastav(this.on ? 'peso' : 'volna');
    if (!this.fig && this.on) this.figura(); let v = 0; const P = this.P, l = Math.hypot(f, r), s = Math.sin(P.yaw), c = Math.cos(P.yaw);
    if (this.rez === 'peso' && l) {
      const k = RYCH * (beh ? BEH : 1) * dt / l, dx = (-s * f + c * r) * k, dz = (-c * f - s * r) * k, { x, z } = this, von = !this.voj(x, z), ok = (X, Z) => (von ? volne(X, Z) : this.voj(X, Z)) && !this.d.ludia().some((q) => { const n = Math.hypot(q.x - X, q.z - Z); return n < 0.5 && n < Math.hypot(q.x - x, q.z - z); });
      if (ok(x + dx, z + dz)) { this.x += dx; this.z += dz; } else if (ok(x + dx, z)) this.x += dx; else if (ok(x, z + dz)) this.z += dz; const e = Math.hypot(this.x - x, this.z - z); v = e / Math.max(dt, 1e-3); this.f += e * (beh ? 2.7 : 4.2); this.a += uhol(kam(dx, dz) - this.a) * Math.min(1, dt * 11);
    } else if (this.rez === 'volna') { const q = Math.cos(P.pitch), W = this.W || (this.W = [0, 0, 0]), n = Math.max(1, Math.hypot(f, r, u)), V = 6.5 * (beh ? 2.6 : 1) / n, C = [(-s * q * f + c * r) * V, (Math.sin(P.pitch) * f + u) * V, (-c * q * f - s * r) * V], a = 1 - Math.exp(-dt * 9); ['x', 'y', 'z'].forEach((e, i) => { W[i] += (C[i] - W[i]) * a; const t = { x: P.x, y: P.y, z: P.z }; t[e] += W[i] * dt; if (smie(t.x, t.y, t.z)) P[e] = t[e]; else W[i] = 0; }); }
    this.w += ((v > 0.2 ? (beh ? 1.6 : 1) : 0) - this.w) * Math.min(1, dt * 9); const G = this.fig; if (G) { G.visible = this.on && this.rez !== 'pod' && !this.d.up && (this.rez !== 'peso' || this.dk > 0.7); G.position.set(this.x, 0, this.z); G.rotation.set(beh && v > 1 ? -0.13 : 0, this.a, 0); this.tien.rotation.x = -Math.PI / 2 - G.rotation.x; G.userData.hyb(this.f, this.w, this.t); }
    if (this.rez === 'peso') this.zaChrbat(dt); this.lista();
  }
  /** kamera za chrbtom, pred stenou sa priblíži */
  zaChrbat(dt) {
    const P = this.P, cp = Math.cos(P.pitch), fx = -Math.sin(P.yaw) * cp, fy = Math.sin(P.pitch), fz = -Math.cos(P.yaw) * cp, rx = Math.cos(P.yaw) * 0.42, rz = -Math.sin(P.yaw) * 0.42, naj = this.dl * (this.d.uzke ? 1.5 : 1), bod = (d) => { const b = Math.min(1, d / 1.5); return [this.x - fx * d + rx * b, Math.max(0.42, OKO - fy * d + 0.14 * d), this.z - fz * d + rz * b]; }; let m = naj;
    for (let d = 0.3; d <= naj + 0.2; d += 0.2) { const b = bod(d); if (!smie(...b) || (b[1] < 2.9 && this.stoji(b[0], b[2], 0.15))) { m = Math.max(0.2, d - 0.3); break; } } this.dk = m < this.dk ? m : this.dk + (m - this.dk) * Math.min(1, dt * 5); const b = bod(this.dk); [P.x, P.y, P.z] = b;
  }
  /** nastaví kameru; okolo = poloha z Hangar.okolo() [x, y, z, yaw, pitch] */
  kamera(okolo) {
    const { cam } = this.d.h, P = this.P; cam.up.set(0, 1, 0); cam.rotation.order = 'YXZ'; if (this.rez === 'okolo') { cam.position.set(okolo[0], okolo[1], okolo[2]); cam.rotation.set(okolo[4], okolo[3], 0); } else { if (this.rez === 'pod') cam.position.set(...this.oko); else cam.position.set(P.x, P.y, P.z); cam.rotation.set(P.pitch, P.yaw, 0); }
    if (this.bl < 1) { const k = this.bl, e = k * k * (3 - 2 * k), q = cam.quaternion.clone(); cam.position.lerpVectors(this.z0[0], cam.position, e); cam.quaternion.copy(this.z0[1]).slerp(q, e); }
  }
  /** pilot v leteckej kombinéze; tiene v hale sa počítajú len po zmene, preto má postava vlastný */
  figura() { const G = (this.fig = sprievodca(HV, { hore: 0x2f7d6d, dole: 0x22313a, ciapka: 0, uniforma: 0, vlasy: 0x4a3426, prazdne: 1 })); G.rotation.order = 'YXZ'; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); this.tien = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); this.tien.rotation.x = -Math.PI / 2; this.tien.position.y = 0.02; G.add(this.tien); this.d.scene.add(G); }
  /** tlačidlá nad halou */
  lista() {
    const d = this.d, E = d.pes, kl = (k) => (d.h.touch ? '' : ` (${k})`), q = this.pri(), H = d.up ? '' : this.rez === 'pod' ? `<button type="button" class="main" data-pe="e">Vystúpiť${kl('E')}</button>` : `${q ? `<button type="button" class="main" data-pe="e">${q.mot ? 'Do sedačky' : 'Pod krídlo'}${kl('E')}</button>` : ''}${this.rez === 'okolo' ? `<button type="button" data-pe="p">${this.on ? 'Chodiť pešo' : 'Voľná kamera'}</button>` : `<button type="button" data-pe="c">${this.on ? 'Voľná kamera' : 'Chodiť pešo'}${kl('C')}</button>`}`;
    if (H === this.html) return; this.html = H; E.innerHTML = H; E.hidden = !H;
  }
  klik(k) { if (k === 'e') this.akcia(); else if (k === 'p') this.nastav(this.on ? 'peso' : 'volna'); else this.prepni(); }
}
