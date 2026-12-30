// Vlastný rušňovodič v depe: chodí po hale z pohľadu tretej osoby a nastupuje do vystaveného vlaku.
// Pohľad drží Depo v P (yaw, pitch mení ťahanie myšou alebo prstom), tu sa z neho počíta miesto kamery za postavou. Kadiaľ sa dá ísť, vie src/depo-podlaha.js.
import { HV } from './modely/vagony/materialy.js';
import * as THREE from 'three';
import { smie } from './hala.js';
import { Dvere } from './dvere.js';
import { stredne } from './dvojica.js';
import { sprievodca } from './modely/vagony/ludia.js';

const RYCH = 1.9, BEH = 2.3, DOSAH = 1.6, NAJ = 7;
const kam = (dx, dz) => Math.atan2(-dx, -dz);

export class DepoPeso {
  /** d = Depo */
  constructor(d) { Object.assign(this, { d, on: !!d.h.store.get('depoPesi', 1), x: 0, y: 0, z: 0, a: 0, dl: 3.8, dk: 3.8, f: 0, w: 0, t: 0, fig: null, strana: 1, html: '' }); }
  /** chodí práve teraz? Pri úprave vozidla a vo vnútri nie */
  get ide() { return this.on && !this.d.vnutri && !this.d.up && !this.d.kupa.kamera; }
  /** postaví sa pred vystavený vlak tak, aby ho mal hráč pred sebou */
  postav() { const [a] = this.d.miesto(), m = this.d.podl.najblizsie(4.9, a - 2.4) || [4.9, -16]; this.na(...m); this.d.P.yaw = 2.5; this.d.P.pitch = -0.09; this.a = 2.5; this.dk = this.dal; }
  na(x, z) { this.x = x; this.z = z; this.y = this.d.podl.zem(x, z); }
  /** v hale stojí iný vlak: keby bol hráč ďaleko alebo by vlak stál na ňom, príde k jeho čelu */
  novyVlak() { if (!this.on) return; const [a, b] = this.d.miesto(), u = Math.max(0, a - this.z, this.z - b), v = Math.max(0, Math.abs(this.x) - 1.5); if (!this.bol || Math.hypot(u, v) > 9 || !this.d.podl.volne(this.x, this.z)) this.postav(); this.bol = 1; }
  prepni() { this.on = !this.on; this.d.h.store.set('depoPesi', this.on ? 1 : 0); if (this.on) { const P = this.d.P, m = this.d.podl.najblizsie(P.x - Math.sin(P.yaw) * this.dl, P.z - Math.cos(P.yaw) * this.dl) || this.d.podl.najblizsie(P.x, P.z); if (m) this.na(...m); else this.postav(); } this.d.tip(); }
  /** vzdialenosť kamery; na úzkej obrazovke nad panelom ďalej, aby bolo vidno aj halu */
  get dal() { return this.dl * (this.uzke ? 1.6 : 1); }
  priblizenie(k) { this.dl = Math.max(1.6, Math.min(NAJ, this.dl * k)); }

  // ---------------------------------------------------------------- vozidlo pri hráčovi
  diely() { const { L, vlak, h } = this.d, o = []; if (L) { const m = h.model().spec; [L, L.par, ...stredne(L)].forEach((D, sek) => { if (D && D.body) { const z = D.body.position.z + this.d.gL.position.z; o.push({ G: D.body, z, L: (sek > 1 ? D.len || m.len : m.len) / 2, sek, osob: m.osob, rus: 1 }); } }); } vlak.voz.forEach((w, i) => o.push({ G: w.G, w, z: w.G.position.z + this.d.gV.position.z, L: w.z.len / 2, n: i + 1, osob: !w.t.m.nakl })); return o; }
  /** diel vlaku, do ktorého sa dá z tohto miesta nastúpiť */
  pri() { const s = (this.d.stoja()[0] || [0, 0])[1]; if (Math.abs(this.x) - s > DOSAH) return null; let n = null; for (const q of this.diely()) { const d = Math.max(0, Math.abs(this.z - q.z) - q.L); if (d < 1.4 && (!n || d < n.d - 1e-6 || (d === n.d && Math.abs(this.z - q.z) < Math.abs(n.lz)))) n = { ...q, d, lz: this.z - q.z }; } return n; }
  nastup() {
    const q = this.pri(), d = this.d; if (!q) return d.sprava('Príď bližšie k vlaku.'); const s = (this.strana = this.x < 0 ? -1 : 1), k = q.osob ? Dvere.kde(q.w || q.G, s, q.lz, 99) : null;
    if (q.n) { if (!q.osob) return d.sprava('Do nákladného vozňa sa nastúpiť nedá.'); const pz = d.vlak.pred(q.n), z = k ? k.z : q.lz < 0 ? -pz : pz; return d.vstup('vozen', { n: q.n, x: k ? s * 0.95 : 0, z, yaw: k ? s * Math.PI / 2 : z < 0 ? Math.PI : 0 }); }
    const c = d.h.cab(); if (c.dvojity) c.nastavSek(q.sek); if (q.osob) { const S = c.salon, x = k && [0.95, 0.8, 0.65, 0.5].find((a) => c.can(s * a, k.z)); if (x) return d.vstup('rusen', { x: s * x, z: k.z, yaw: s * Math.PI / 2 }); if (S) return d.vstup('rusen', { x: S.x, z: S.z, yaw: Math.PI }); }
    const i = c.dvojity ? (q.sek === 1 ? 1 : 0) : c.standAt[1] && q.lz > (c.os || 0) ? 1 : 0, p = c.standAt[i]; d.vstup('rusen', { x: p.x, z: p.z, yaw: (c.seats[i] || {}).yaw || 0 });
  }
  /** vystúpi vedľa miesta, kde vo vlaku stál; pri osobnom vozidle pri najbližších dverách */
  vystup() {
    const d = this.d, K = d.K, c = d.h.cab(), sek = d.vnutri === 'rusen' && c.dvojity ? c.sek || 0 : 0, q = this.diely().find((o) => (d.vnutri === 'vozen' ? o.n === d.kv : o.rus && o.sek === sek)); if (!q || !K) return; const s = Math.abs(K.x) > 0.5 && q.osob ? Math.sign(K.x) : this.strana, k = q.osob && Dvere.kde(q.w || q.G, s, K.z, 99), z = q.z + (k ? k.z : K.z), m = d.podl.najblizsie(s * (d.stoja()[0][1] + 0.7), z);
    if (!m) return; this.strana = s; this.na(...m); this.a = kam(s, 0); d.P.yaw = kam(-s, -0.6); d.P.pitch = -0.12; this.dk = 1.2;
  }

  // ---------------------------------------------------------------- každý snímok
  krok(dt, f, r, beh) {
    this.t += dt; if (!this.ide) { if (this.fig) this.fig.visible = false; return this.lista(); } if (!this.fig) this.figura(); const { d, x, z } = this, P = d.P, Po = d.podl, l = Math.hypot(f, r); let v = 0;
    if (l) { const V = d.stoja(), s = Math.sin(P.yaw), c = Math.cos(P.yaw), k = RYCH * (beh ? BEH : 1) * dt / l, dx = (-s * f + c * r) * k, dz = (-c * f - s * r) * k, L = [...d.zivot.C, ...d.mech.C].map((q) => q.c).filter((q) => q.g.visible), von = !Po.volne(x, z, V), ok = (X, Z) => (von ? !Po.vJame(X, Z, 0.1) && !Po.auto(X, Z, 0.1, V) : Po.volne(X, Z, V)) && !L.some((q) => { const n = Math.hypot(q.x - X, q.z - Z); return n < 0.5 && n < Math.hypot(q.x - x, q.z - z); });
      if (ok(x + dx, z + dz)) { this.x += dx; this.z += dz; } else if (ok(x + dx, z)) this.x += dx; else if (ok(x, z + dz)) this.z += dz; const e = Math.hypot(this.x - x, this.z - z); v = e / Math.max(dt, 1e-3); this.f += e * (beh ? 2.7 : 4.2);
      let u = kam(dx, dz) - this.a; while (u > Math.PI) u -= 6.283185; while (u < -Math.PI) u += 6.283185; this.a += u * Math.min(1, dt * 11); }
    this.w += ((v > 0.2 ? (beh ? 1.6 : 1) : 0) - this.w) * Math.min(1, dt * 9); this.y += (Po.zem(this.x, this.z) - this.y) * Math.min(1, dt * 10); const G = this.fig; G.visible = this.dk > 0.7; G.position.set(this.x, this.y, this.z); G.rotation.set(beh && v > 1 ? -0.13 : 0, this.a, 0); this.tien.rotation.x = -Math.PI / 2 - G.rotation.x; G.userData.hyb(this.f, this.w, this.t); this.kamera(dt); this.lista();
  }
  /** kamera za chrbtom, pred stenou a vlakom sa priblíži */
  kamera(dt) {
    const { P, podl } = this.d, V = this.d.stoja(), cp = Math.cos(P.pitch), fx = -Math.sin(P.yaw) * cp, fy = Math.sin(P.pitch), fz = -Math.cos(P.yaw) * cp, rx = Math.cos(P.yaw) * 0.42, rz = -Math.sin(P.yaw) * 0.42, bod = (d) => { const b = Math.min(1, d / 1.5); return [this.x - fx * d + rx * b, Math.max(0.42, this.y + 1.6 - fy * d + 0.12 * d), this.z - fz * d + rz * b]; }; let m = this.dal;
    for (let d = 0.3; d <= this.dal + 0.2; d += 0.2) { const b = bod(d); if (!smie(...b) || (b[1] < 4.5 && podl.auto(b[0], b[2], 0.25, V))) { m = Math.max(0.15, d - 0.3); break; } } this.dk = m < this.dk ? m : this.dk + (m - this.dk) * Math.min(1, dt * 5); const b = bod(this.dk); P.x = b[0]; P.y = b[1]; P.z = b[2];
  }
  /** rovnaká uniforma ako pri chôdzi po mape (src/peso.js) */
  figura() { const M = HV, G = (this.fig = sprievodca(M, { hore: 0x24476b, dole: 0x1b2230, ciapka: 0x24476b, prazdne: 1 })); G.rotation.order = 'YXZ'; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 4, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); /* tiene v hale sa počítajú len po zmene, preto má postava vlastný */ this.tien = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.95), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false })); this.tien.rotation.x = -Math.PI / 2; this.tien.position.y = 0.015; G.add(this.tien); this.d.scene.add(G); }

  // ---------------------------------------------------------------- tlačidlá pri dolnom okraji
  lista() {
    this.d.el.classList.toggle('dp-upr', !!this.d.up); const d = this.d, E = d.pl2, V = d.vnutri, q = this.ide && this.pri(), kl = (k) => (d.h.touch ? '' : ` (${k})`), H = d.up ? '' : (V ? `<button type="button" data-pe="von">Vystúpiť${kl('L')}</button>` : q && (q.rus || q.osob) ? `<button type="button" class="main" data-pe="dnu">${q.n ? 'Nastúpiť do vozňa' : q.osob ? 'Nastúpiť' : 'Do kabíny'}${kl('L')}</button>` : '') + (V ? '' : `<button type="button" data-pe="mod">${this.on ? 'Voľná kamera' : 'Chodiť pešo'}${kl('C')}</button>`);
    if (H === this.html) return; this.html = H; E.innerHTML = H; E.hidden = !H;
  }
  klik(k) { if (k === 'von') this.d.von(true); else if (k === 'dnu') this.nastup(); else this.prepni(); }
}
