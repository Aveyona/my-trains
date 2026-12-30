// Plnenie vozňov na stálych násypkách (src/modely/stavby/nasypky.js): vlak ide popod ústie najviac 6 km/h, vozeň sa plní podľa toho, koľko metrov ho pod ústím prešlo. Funguje v oboch smeroch, aj keď rušeň vozne tlačí.
import * as THREE from 'three';
import { Vlak } from './vlak.js';
import { efekty } from './efekty.js';
import { NASYPKY, NAKLAD, USTIE } from './modely/stavby/nasypky.js';
import { NAS_V } from './nasypka.js';

const typ = (w) => w.t.m.zaklad || w.t.m.id;
export class NasypkyMiesta {
  /** h = { app, S, net, scene, vlak, center, cam, esc, toast, snd, misia() → vlak vezie náklad misie, posun() → beží úloha posunovača, volne() → panel sa smie ukázať } */
  constructor(h) { this.h = h; this.t = 0; this.tV = 0; this.cas = 0; this.H = ''; this.m = null; this.akt = null; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-opr mt-nas'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E); E.onclick = (e) => { const b = e.target.closest('[data-n]'); if (!b) return; b.blur(); this.vyprazdni(); }; }
  /** násypky do r metrov od bodu, ku ktorým sú načítané koľaje, od najbližšej */
  okolo(x, z, r) { const { net } = this.h; return NASYPKY.filter((m) => net.edges[m.e]).map((m) => [m, Math.hypot(net.X(m.p[0]) - x, net.Z(m.p[1]) - z)]).filter((q) => q[1] < r && (q[0].gen === net.gen || q[0].priprav(net))).sort((a, b) => a[1] - b[1]).map((q) => q[0]); }
  /** poloha vozidla voči násypke: [pozdĺž, naprieč] v metroch */
  voci(m, g) { const { net } = this.h, x = g.position.x - net.X(m.p[0]), z = g.position.z - net.Z(m.p[1]), [a, b] = m.os; return [x * a + z * b, -x * b + z * a]; }
  /** vozidlo dĺžky l stojí pod ústím? */
  pod(m, g, l) { const [u, v] = this.voci(m, g); return Math.abs(v) < 1.7 && Math.abs(u) < l / 2; }
  patri(m, w) { return NAKLAD[m.naklad].co.includes(typ(w)); }
  vyprazdni() { const { vlak, S, toast } = this.h; if (Math.abs(S.v) > 0.05 || this.h.misia() || this.h.posun()) return; vlak.naloz(0, 1); toast('Vozne sú prázdne. Prejdi s nimi popod násypku.', 'ok'); this.t = 0; }
  prud(m) { const f = NAKLAD[m.naklad].f[0]; if (!this.P) { this.P = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.42, 1, 14).translate(0, -0.5, 0), new THREE.MeshLambertMaterial()); this.h.scene.add(this.P); } this.P.material.color.set(f); return this.P; }
  krok(dt) {
    const { S, net, vlak, center, scene, snd } = this.h; this.cas += dt; if (!S.run || S.havaria || S.sleduj || !net.raw) { this.el.hidden = true; if (this.P) this.P.visible = false; return; }
    if ((this.t -= dt) <= 0) { this.t = 0.25; const m = this.okolo(center.x, center.z, 700)[0] || null; this.m = m; this.panel(); }
    const m = this.m; let w = null; const v = Math.abs(S.v); if (m && vlak.voz.length && !this.h.misia()) w = vlak.nakladne.find((q) => this.patri(m, q) && this.pod(m, q.G, q.z.len - 2.2)) || null; this.akt = w; const sype = !!(w && w.nal < 1 && v > 0.03);
    if (sype) { const l = w.z.len - 2.2; Vlak.nalozVoz(w, Math.min(1, w.nal + Math.min(v, (NAS_V + 0.7) / 3.6) * dt * 1.07 / l), 0); if (w.nal > 0.995) Vlak.nalozVoz(w, 1, 0); if ((this.tV -= dt) <= 0 || w.nal === 1) { this.tV = 0.4; vlak.odvaz(); } }
    if (!sype) { if (this.P) this.P.visible = false; return; }
    const N = NAKLAD[m.naklad], P = this.prud(m), x = net.X(m.p[0]), z = net.Z(m.p[1]), y = net.y(m.e, m.s), d = w.nk ? w.nk.userData.d : null, dno = d && d.nh ? 1.4 + d.nh * w.nal : 3.9, k = this.cas; P.visible = true; P.position.set(x, y + USTIE, z); P.scale.set(1 + Math.sin(k * 31) * 0.07, Math.max(0.3, USTIE - dno), 1 + Math.cos(k * 27) * 0.07);
    const c = this.h.cam.position, dc = Math.hypot(c.x - x, c.z - z); if (dc < 260) { const E = efekty(scene); E.daj(N.c, [x, y + USTIE, z], [0, -3.2, 0], 130 * dt, 0.5, 0.25); E.daj('prach', [x, y + dno + 0.4, z], [0, 0.7, 0], 8 * dt, 0.9, 0.6); if (dc < 130 && Math.random() < dt * 9) snd.hit((1 - dc / 130) * (S.view === 0 ? 0.1 : 0.22), 55 + Math.random() * 60); }
  }
  panel() {
    const { S, vlak, esc } = this.h, m = this.m, E = this.el, N = m && vlak.nakladne; if (!m || !N.length || !this.h.volne() || this.h.posun() || this.h.misia() || Math.abs(S.v) > 14) { E.hidden = true; return; }
    const D = NAKLAD[m.naklad], U = N.map((w) => this.voci(m, w.G)), n = Math.min(...U.map((q) => Math.hypot(q[0], q[1]))), hl = (p) => `<div class="hl"><b>${esc(m.nazov)}</b><span>${p}</span></div>`, V = N.filter((w) => this.patri(m, w)), v = Math.abs(S.v) * 3.6; let t = '';
    if (n > 320) t = ''; else if (!V.length) t = n < 70 ? hl('') + `<p>Nakladá sa tu ${D.n}, treba na to ${D.voz}.</p>` : '';
    else { const k = V.reduce((a, w) => a + w.nal, 0) / V.length, i = this.akt ? V.indexOf(this.akt) + 1 : 0; t = hl(Math.round(k * 100) + ' % nákladu') + (k > 0.99 ? `<p>Vozne sú plné, veziete ${D.n}.</p>${v < 0.2 ? '<div class="tl"><button type="button" data-n="0">Vyprázdniť vozne</button></div>' : ''}` : `<p>${v > NAS_V + 0.7 && i ? `Ideš ${Math.round(v)} km/h, spomaľ na ${NAS_V}, inak sa vozne nestihnú naplniť.` : i ? `Plní sa vozeň ${i} z ${V.length}, choď najviac ${NAS_V} km/h.` : `Prejdi celým vlakom popod násypku najviac ${NAS_V} km/h, vozne sa plnia za jazdy.`}</p><i class="nv">${V.map((w) => `<u${w === this.akt ? ' class="on"' : ''}><s style="height:${Math.round(w.nal * 100)}%"></s></u>`).join('')}</i>`); }
    if (t && !E.isConnected) this.h.app.append(E); /* hra pri štarte obsah stránky prekresľuje */ E.hidden = !t; if (t !== this.H) { this.H = t; E.innerHTML = t; }
  }
}
