// Život pri skladoch a halách: pred bránou stojí nákladné auto alebo kamión, vysokozdvižný vozík doň nosí palety, skladník ich dováža ručným vozíkom, majster zapisuje a vodič čaká pri kabíne. Pri vjazde je vrátnica so strážnikom.
// Kde to je, vychádza z mapy (haly a sklady do 260 m od koľaje a sklady s koľajou z depa.json), čo sa práve deje, zo spoločného času. Naraz sa kreslí len najbližšie miesto. Pracuje sa v pracovné dni od šiestej do osemnástej, v sobotu do obeda.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Stavba } from './stavba.js';
import { ZivotDepa, prilba, papier } from './zivot-depa.js';
import { nah, cislo, miesto } from './plan-aut.js';
import { priStrome } from './stvorce.js';
import { cezPlot } from './zasah.js';
import { model, TAH } from './vozidla.js';
import { vysokozdvih } from './nakladanie.js';
import { DRUH } from './okraj.js';
import { textMat } from './world.js';

const R = 6.6, VA = 6.1, SLOT = 3300, TM = 0x2b2d30, ZL = 0xe3b01c, REF = 0xe6ee4a, FARBY = [0xc42b24, 0x2f5fa0, 0xf0f0ec, 0x2f6f4a, 0xd98a1e, 0x5d646b], mat = new THREE.MeshLambertMaterial({ vertexColors: true }), hl = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
const siet = (b) => { const o = new THREE.Mesh(b.build ? b.build() : b, mat); o.castShadow = o.receiveShadow = true; return o; };
/** cestné vozidlo s lakom natrvalo */
function vozidlo(k, farba) { const z = model(k, true), g = new THREE.BufferGeometry(), c = z.attributes.color.clone(), m = z.attributes.mt, f = new THREE.Color(farba); for (let i = 0; i < m.count; i++) if (m.getX(i) < 0.5) c.setXYZ(i, c.getX(i) * f.r, c.getY(i) * f.g, c.getZ(i) * f.b); g.setAttribute('position', z.attributes.position); g.setAttribute('normal', z.attributes.normal); g.setAttribute('color', c); return siet(g); }
/** auto pri nakládke: zadok je v bode 0, predok smeruje v +x; dl = dĺžka */
function auto(velke, farba) {
  const G = new THREE.Group(), daj = (k, x, f) => { const o = vozidlo(k, f); o.position.x = x; o.rotation.y = -Math.PI / 2; G.add(o); }; if (velke) { const t = TAH[9]; daj(10, 6.3, 0xf0f0ec); daj(9, 6.3 + t.hak + t.stred, farba); } else daj(3, 4.25, farba);
  const b = new Builder(); b.box(-0.02, 2.35, 0, 0.05, 2.2, 2.2, 0x15171a); for (const s of [-1, 1]) b.box(0.55, 2.35, s * 1.3, 1.15, 2.25, 0.05, 0xd9dcdc).rod([0.3, 1.3, s * 1.335], [0.3, 3.4, s * 1.335], 0.02, 0x8d9296, 5); G.add(siet(b)); G.userData.dl = velke ? 16.6 : 8.5; return G; // otvorené zadné dvere
}
/** vrátnica: búdka s oknami a závora */
function vratnica() {
  const b = new Builder(); b.box(0, 0.08, 0, 2.3, 0.2, 2.3, 0x9a9a94).box(0, 0.62, 0, 2.0, 0.95, 2.0, 0xe9e6dc).box(0, 1.62, 0, 1.94, 1.1, 1.94, 0x25343c).box(0, 2.25, 0, 2.0, 0.2, 2.0, 0xe9e6dc).box(0, 2.42, 0, 2.6, 0.14, 2.6, 0x2f5fa0); for (const x of [-0.97, 0.97]) for (const z of [-0.97, 0.97]) b.box(x, 1.62, z, 0.09, 1.1, 0.09, 0xe9e6dc); b.box(1.01, 1.15, 0.3, 0.03, 2.0, 0.8, 0x6d7478);
  b.box(0.4, 0.5, 1.75, 0.3, 1.0, 0.3, ZL); for (let i = 0; i < 8; i++) b.rod([0.4, 1.0, 1.75 + i * 0.48], [0.4, 1.0, 2.23 + i * 0.48], 0.045, i % 2 ? 0xf4f4ee : 0xc42b24, 7); b.box(0.4, 0.5, 5.65, 0.12, 1.0, 0.12, 0x8d9296); return b;
}
/** palety s tovarom pri stene */
function stohy(b, h, Y) { for (let i = 0; i < 4; i++) { const u = -3.3 - (i % 2) * 1.35, v = 1.0 + (i >> 1) * 1.15, y = Y(u, v), n = 1 + (nah(h, 31, i) * 2.6 | 0); for (let k = 0; k < n; k++) { const c = [0xb08a55, 0xd9d5c8, 0x6f8fa8, 0x8a9a6a][nah(h, 32, i, k) * 4 | 0]; b.box(u, y + 0.08 + k * 0.92, v, 1.2, 0.14, 0.8, 0x9b7443).box(u, y + 0.5 + k * 0.92, v, 1.12, 0.7, 0.74, c); } } }

export class Expedicia extends Stavba {
  constructor(h) { super(h); this.DOSAH = 330; }
  /** pôdorysy hál v štvorci [P body, plocha, výška, istota] */
  haly(ch) {
    const { world, net } = this.h, L = []; for (const d of ch.hs || []) { if (d.druh !== DRUH.HALA && d.druh !== DRUH.SKLAD && (d.druh !== DRUH.UZITOK || d.vy > 8.5)) continue; /* vyššia úžitková budova má kancelárie */ let S = 0; const P = []; for (let i = 0; i < d.n; i++) { P.push([d.g[2 * i], d.g[2 * i + 1]]); S += d.g[2 * i] * d.g[2 * i + 3] - d.g[2 * i + 2] * d.g[2 * i + 1]; } S = Math.abs(S) / 2; if (S > 280 && d.vy > 3.9 && net.near(d.ax, d.az, 270) < 260) L.push([P, S, d.vy, 0.6]); }
    for (const m of world.predl) { if (m.depo === undefined || m.druh === 'depo' || !m.geo) continue; const X = net.X(m.p[0]), Z = net.Z(m.p[1]); if (Math.floor(X / 200) !== ch.cx || Math.floor(Z / 200) !== ch.cz) continue; const [ux, uz] = m.os; L.push([m.geo.O.map(([u, v]) => [X + u * ux - v * uz, Z + u * uz + v * ux]), 1e6, m.geo.H, 1]); }
    return L.sort((a, b) => b[1] - a[1]);
  }
  miesta(ch) {
    const { net } = this.h; let nic = false; for (const [P, , vy, ist] of this.haly(ch)) {
      const id = cislo(miesto(net, P[0][0], P[0][1]), 881); if (nah(id, 1) > (this.cast ?? ist)) continue; let ar = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; ar += p[0] * q[1] - q[0] * p[1]; }); const E = P.map((p, i) => { const q = P[(i + 1) % P.length], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1; return { p, q, l, n: ar > 0 ? [(q[1] - p[1]) / l, -(q[0] - p[0]) / l] : [-(q[1] - p[1]) / l, (q[0] - p[0]) / l] }; }).filter((e) => e.l > 9).sort((a, b) => b.l - a.l).slice(0, 5);
      for (const e of E) for (const k of [0.3, 0.5, 0.7]) { const x = e.p[0] + (e.q[0] - e.p[0]) * k, z = e.p[1] + (e.q[1] - e.p[1]) * k, a = Math.atan2(e.n[0], e.n[1]); let dl = 0; for (const D of [16.6, 8.5]) { const v = this.dvor(x, z, a, -5, R + D + 1); if (v === null) { nic = true; break; } if (v) { dl = D; break; } } if (!dl) continue; const vr = this.dvor(x, z, a, -11, -5); return [{ typ: 'exp', id: cislo(id, 4), x, z, a, dl, vr: vr === true, vy }]; }
    } return nic ? null : [];
  }
  /** voľný rovný dvor pred stenou od u0 po u1, 8,2 m široký; true | false | null = krajina ešte nie je hotová */
  dvor(x, z, a, u0, u1) {
    const { land, net, ces, okolie } = this.h, m = { x, z, a }, y0 = land.y(...this.W(m, 0, 1), null); if (y0 === null) return null; const C = ces.chodci.lines.filter((l) => l.ul), T = (px, pz) => C.some((l) => { if (px < l.f.x0 - 6 || px > l.f.x1 + 6 || pz < l.f.z0 - 6 || pz > l.f.z1 + 6) return false; for (let k = 2; k < l.g.length; k += 2) { const ax = l.g[k - 2], az = l.g[k - 1], dx = l.g[k] - ax, dz = l.g[k + 1] - az, u = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / (dx * dx + dz * dz || 1))); if (Math.hypot(ax + dx * u - px, az + dz * u - pz) < l.ul + 0.4) return true; } return false; });
    for (let u = u0; u <= u1 + 0.1; u += (u1 - u0) / Math.ceil((u1 - u0) / 2.5)) for (const v of [1.1, 3.4, 5.8, 8.2]) { const [px, pz] = this.W(m, u, v), q = land.at(px, pz); if (!q) return null; if (q[2] > 40 || q[3] > 90 || Math.abs(q[0] - y0) > 0.55 || land.vDome(px, pz, v < 2 ? 0.7 : 1) || net.near(px, pz, 8) < 5.5 || T(px, pz)) return false; }
    const A = this.W(m, u0, 4.6), B = this.W(m, u1, 4.6), t = priStrome(land, ...A, ...B, 4.6); if (t === null) return null; if (t) return false; const pl = okolie ? okolie.ploty() : []; return !cezPlot(pl, ...A, ...B);
  }
  prac() { const d = new Date(this.h.plan.cas() * 1000).getDay(), H = this.h.hod(); return this.vzdy || (H > 6 && H < (d === 6 ? 12 : 18) && d !== 0); }
  slot() { return Math.floor(this.h.plan.cas() / SLOT); }
  postav(s) {
    const { land, scene } = this.h, G = new THREE.Group(), b = new Builder(), m = (this.m = { x: s.x, z: s.z, a: s.a, id: s.id, dl: s.dl, vr: s.vr, G, kl: this.slot() }), h = cislo(s.id, m.kl, 5); m.y = land.y(...this.W(m, 0, 2), 0); const Y = (m.Y = (u, v) => land.y(...this.W(m, u, v), m.y) - m.y), u0 = m.vr ? -11 : -5.4, u1 = R + m.dl + 1.2;
    const d = new Builder(), nu = Math.ceil((u1 - u0) / 2), nv = 5; for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const P = (e, f) => { const u = u0 + (u1 - u0) * (i + e) / nu, v = 0.1 + 8.2 * (j + f) / nv; return [u, Y(u, Math.max(0.6, v)) + 0.045, v]; }; d.quad(P(0, 0), P(0, 1), P(1, 1), P(1, 0), 0x6e6e6c); } const dv = siet(d); dv.castShadow = false; G.add(dv); // spevnený dvor
    b.box(0, 1.85, 0.05, 3.9, 3.9, 0.16, 0x7c8386).box(0, 3.95, 0.5, 4.4, 0.1, 1.1, 0x4a5053); for (const e of [-1, 1]) b.box(e * 2.05, 0.55, 0.3, 0.16, 1.1, 0.16, ZL); stohy(b, s.id, Y); if (m.vr) { const q = vratnica(), M = new THREE.Mesh(q.build(), mat); M.castShadow = M.receiveShadow = true; M.position.set(-9.3, Y(-9.3, 1.6), 1.6); G.add(M); } G.add(siet(b));
    const tma = new Builder(); tma.box(0, 1.75, 0.12, 3.3, 3.4, 0.06, 0x14161a); m.tma = siet(tma); const br = new Builder(); for (let i = 0; i < 10; i++) br.box(0, 0.2 + i * 0.345, 0.14, 3.3, 0.33, 0.08, i % 2 ? 0xb9bfc2 : 0xaab0b3); m.br = siet(br); G.add(m.tma, m.br);
    const t = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.42), textMat('EXPEDÍCIA', { bg: '#f3efe2', fg: '#1d2b3a', w: 1024, h: 165, frame: false })); t.position.set(0, 4.32, 0.2); if (s.vy > 4.7) G.add(t);
    m.je = nah(h, 1) < 0.85; const A = (m.A = auto(m.dl > 12, FARBY[nah(h, 2) * FARBY.length | 0])), y0 = Y(R + 1, VA), y1 = Y(R + m.dl - 1, VA); A.position.set(R, y0, VA); A.rotation.z = Math.atan2(y1 - y0, m.dl - 2); G.add(A); const V = (m.V = vysokozdvih()); V.W.traverse((o) => { if (o.isMesh) o.castShadow = true; }); G.add(V.W);
    G.position.set(s.x, m.y, s.z); G.rotation.y = s.a; scene.add(G); m.lud = new ZivotDepa(scene, { zem: (x, z, y) => land.y(x, z, y) + 0.05 }); m.rob = undefined; this.stav();
  }
  zrus() { const m = this.m; if (m) { m.V.W.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); m.G.remove(m.V.W); } super.zrus(); }
  /** pracuje sa, alebo je zatvorené */
  stav() { const m = this.m, r = this.prac(); if (r === m.rob) return; m.rob = r; m.A.visible = r && m.je; m.V.W.visible = r; m.tma.visible = r; m.br.visible = !r; if (r) this.ludia(m); else m.lud.reset(); }
  ludia(m) {
    const L = m.lud, y = m.y, S = (u, v, a) => [...this.W(m, u, v), m.a + a], vesta = (c) => (b) => { if (c) prilba(c)(b); for (const q of [1.02, 1.24]) b.box(0, q, 0, 0.36, 0.045, 0.265, REF); }, muz = (o, vyb, B) => L.clen(y, o, vyb, B[0], B[1], B[2]), PI = Math.PI;
    const ma = [S(2.4, 3.2, PI), S(R - 1.6, 4.0, -PI / 2), S(-1.9, 3.0, PI)];
    L.zacni({}, [{ kto: 'vozik', B: [S(-1.9, 4.9, PI), S(-4.6, 4.9, PI)] }], y); // zacni() zmaže predošlých, preto sa ostatní pridajú až potom
    L.kl = m; L.slucka(muz({ hore: 0x5d646b, dole: 0x23272b, vlasy: 0x9a958c }, { doplnky: vesta(0xf1f1ec), nastroj: papier }, ma[0]), ma, 0.95, [13, 'zapisuje']);
    if (m.je) { const u = R + m.dl - 1.6, vo = [S(u, VA - 1.75, PI), S(u - 2.5, VA - 1.8, PI)]; L.slucka(muz({ hore: 0x2a4f86, dole: 0x2f3338, vlasy: 0x6b4a2c }, {}, vo[0]), vo, 0.8, [22, 'volny']); }
    if (m.vr) { const st = [S(-7.6, 2.4, -PI / 2), S(-7.7, 4.6, 0)]; L.slucka(muz({ hore: 0x1c2430, dole: 0x15181b, vlasy: 0x3a2618 }, { doplnky: vesta(0) }, st[0]), st, 0.8, [26, 'volny']); }
  }
  /** poloha vozíka na dráhe: s = metre od miesta v hale; [u, v, natočenie] */
  draha(s) { const p = 5.6, r = 2.5; /* von z brány, oblúkom doprava, k zadku auta */ if (s < p) return [0, s - 2, Math.PI]; const o = r * Math.PI / 2; if (s < p + o) { const f = (s - p) / r; return [r - Math.cos(f) * r, 3.6 + Math.sin(f) * r, Math.PI + f]; } return [r + s - p - o, VA, Math.PI * 1.5]; }
  krok(dt, c) {
    const m = this.najdi(dt, c); if (!m) return; const D = Math.hypot(m.x - c.x, m.z - c.z); if (D > 170 && this.slot() !== m.kl) { this.zrus(); return; } if (this.prac() !== m.rob && D > 60) this.stav(); if (!m.rob) return;
    const T = this.h.plan.cas(), K = R - 1.75 - 2.5 + 5.6 + 2.5 * Math.PI / 2, CY = [7, 9, 2.4, 1.8, 1.2, 1.8, 1.8, 9], P = CY.reduce((a, b) => a + b, 0); let t = (T + (m.id >>> 0) % 997) % P, i = 0; while (i < 7 && t >= CY[i]) t -= CY[i++]; const k = hl(t / CY[i]), Z = 1.05; let s = 0, v = 0.08, nes = false;
    if (i === 0) s = 0; else if (i === 1) { s = K * k; nes = true; v = 0.16; } else if (i === 2) { s = K; v = 0.16 + (1.3 - 0.16) * k; nes = true; } else if (i === 3) { s = K + Z * k; v = 1.3; nes = true; } else if (i === 4) { s = K + Z; v = 1.3 - 0.12 * k; nes = k < 0.5; } else if (i === 5) { s = K + Z * (1 - k); v = 1.18; } else if (i === 6) { s = K; v = 1.18 - 1.1 * k; } else s = K * (1 - k);
    if (!m.je) { nes = i > 0; v = 0.16; s = Math.min(s, K); } // auto práve odišlo: vozík paletu len prevezie po dvore a odnesie späť
    const [u, w, a] = this.draha(s), { W, V, nes: N, maj } = m.V; W.visible = s > 0.4; W.position.set(u, m.Y(u, Math.max(0.6, w)) + 0.05, w); W.rotation.y = a; V.position.y = v; N.visible = nes; maj.visible = T % 1 < 0.5; if (D < 170) m.lud.krok(dt);
  }
}
// pre prehľad modelov v administrácii (katalog.js)
export { auto as autoNakladka, vratnica };
