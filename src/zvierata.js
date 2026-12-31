// Zvieratá v krajine: kravy na lúkach a srnky na okraji lesa. Tvary a pohyb sú v modely/zvierata, tu sa rozhoduje, kde sú a čo robia.
// Miesto, počet, plemeno aj pohyb vychádzajú z miesta na mape a zo spoločného času, preto ich všetci hráči vidia rovnako. Útek pred vlakom počíta každý sám.
import { naPozemku } from './mimo-pozemkov.js';
import { utek } from './zver-vlaky.js';
import * as THREE from 'three';
import { POC } from './rocne.js';
import { ZP } from './polia.js';
import { cislo, nah } from './plan-aut.js';
import { siet, koza, CAS } from './modely/zvierata/zviera.js';

const MAX = 100, SL = 0.006, SS = 0.004, DL = 0.0042, DS = 0.0028, HOD = 1200; // štvorce stád a srniek v stupňoch, srnky sa menia raz za HOD sekúnd
/** podľa kvality: dohľad v m, najviac kusov, dohľad podrobného a stredného tvaru */
const KVAL = { low: [350, 20, 0, 90], mid: [600, 45, 35, 160], high: [900, 70, 55, 230], full: [1100, 90, 75, 300] };
const kratko = (a) => { while (a > Math.PI) a -= 6.283185; while (a < -Math.PI) a += 6.283185; return a; }, smer = (dx, dz) => Math.atan2(-dx, -dz);

export class Zvierata {
  constructor(scene, net, land) {
    Object.assign(this, { net, land, on: true, kval: 'high', G: new THREE.Group(), S: {}, cas: () => Date.now() / 1000 }); this.G.name = 'zvierata'; scene.add(this.G);
    for (const d of ['krava', 'srnka']) { const [m, t] = koza(d); this.S[d] = [0, 1, 2].map((l) => { const o = new THREE.Mesh(siet(d, l, MAX), m); o.customDepthMaterial = t; o.frustumCulled = false; o.castShadow = l < 2; o.receiveShadow = true; o.visible = false; o.raycast = () => {}; this.G.add(o); return o; }); } this.reset();
  }
  reset() { this.C = new Map(); this.W = new Map(); this.L = []; this.tC = 0; for (const s of Object.values(this.S)) for (const o of s) { o.visible = false; o.geometry.instanceCount = 0; } }
  zap(on) { this.on = on; this.G.visible = on; if (!on) this.reset(); }
  /** je na bode orná pôda podľa satelitu? */
  pole(x, z) { const T = this.land.t, u = T.tx(x, ZP), v = T.ty(z, ZP), t = T.p.get(ZP + '/' + Math.floor(u) + '/' + Math.floor(v)); return !!t && t.ok === 1 && t.data[Math.floor((v % 1) * 1024) * 1024 + Math.floor((u % 1) * 1024)] === 1; }
  /** 1 = dá sa tu stáť (l = len lúka, nie pole), 0 = nie, null = krajina ešte nie je hotová */
  volne(x, z, l, kol = 14, dom = 4) { const a = this.land.at(x, z); if (!a) return null; return a[2] < 60 && a[3] < 70 && (a[1] > 110 || (!l && this.pole(x, z))) && !(l && this.pole(x, z)) && this.net.near(x, z, kol) >= kol && !this.land.vDome(x, z, dom) ? 1 : 0; }

  /** stádo kráv v štvorci: undefined = ešte sa nedá povedať, null = nie je */
  stado(i, j) {
    const h = cislo(i, j, 501), n0 = this.net; if (nah(h, 1) > 0.42) return null;
    for (let k = 0; k < 7; k++) {
      const x = n0.X((i + 0.12 + nah(h, k, 2) * 0.76) * SL * 1e7), z = n0.Z((j + 0.12 + nah(h, k, 3) * 0.76) * SS * 1e7); let zle = 0, nic = false; const s = this.volne(x, z, true, 45, 40); if (s === null) return undefined; if (!s) continue;
      for (const r of [16, 30, 44]) for (let q = 0; q < 8; q++) { const v = this.volne(x + Math.cos(q * 0.785 + r) * r, z + Math.sin(q * 0.785 + r) * r, true); if (v === null) nic = true; else if (!v) zle++; } if (nic) return undefined; if (zle > 3) continue;
      const g = nah(h, 4), p = g < 0.62 ? 0 : g < 0.88 ? 1 : 2, n = 5 + Math.floor(nah(h, 5) * 10), L = []; for (let c = 0; c < n; c++) { const a = nah(h, c, 6) * 6.283, r = 5 + Math.sqrt(nah(h, c, 7)) * (13 + n * 1.6), X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r; if (this.volne(X, Z, true, 18) === 1) L.push(this.kus('krava', cislo(h, c), X, Z, p, 0.93 + nah(h, c, 8) * 0.12)); } return L.length > 2 ? L : null;
    } return null;
  }
  /** srnky v štvorci: vychádzajú na otvorené miesto pri lese, najviac ráno a večer */
  srnky(i, j, hod) {
    const h = cislo(i, j, 502, Math.floor(this.cas() / HOD)), po = (hod > 4 && hod < 8.5) || (hod > 17.5 && hod < 21.5) ? 0.42 : hod <= 4 || hod >= 21.5 ? 0.42 : 0.13; if (nah(h, 1) > po) return null; const R = 14;
    for (let k = 0; k < 9; k++) { const x = this.net.X((i + nah(h, k, 2)) * DL * 1e7), z = this.net.Z((j + nah(h, k, 3)) * DS * 1e7), v = (k < 6 && (hod < 6 || hod > 18) && this.net.near(x, z, 56) >= 55) ? 0 : this.volne(x, z, false, 16, 45); /* v noci najprv miesta pri trati */ if (v === null) return undefined; if (!v || naPozemku(this.net, x, z, 14)) continue; let U = null, nic = false;
      for (let r = R; r <= 56 && !U; r += 14) for (let q = 0; q < 10; q++) { const a = nah(h, k, 4) * 6.28 + q * 0.628, X = x + Math.cos(a) * r, Z = z + Math.sin(a) * r, t = this.land.at(X, Z); if (!t) { nic = true; continue; } if (t[3] > 120) { U = [Math.cos(a), Math.sin(a), r]; break; } } if (!U) { if (nic) return undefined; continue; }
      const n = 1 + Math.floor(nah(h, 5) * 4), L = []; for (let c = 0; c < n; c++) { const X = x + (nah(h, c, 6) - 0.5) * 13, Z = z + (nah(h, c, 7) - 0.5) * 13; if (this.volne(X, Z, false, 16, 25) !== 1) continue; const q = this.kus('srnka', cislo(h, c), X, Z, c ? 0 : nah(h, 8) < 0.45 ? 1 : 0, 0.92 + nah(h, c, 9) * 0.14); q.U = U; q.boji = nah(h, 10) < 0.7; L.push(q); } return L.length ? L : null; } return null;
  }
  kus(d, h, x, z, p, m) { return { d, h, hx: x, hz: z, x, z, y: 0, a: nah(h, 11) * 6.283, p, m, n: nah(h, 12), f: 0, w: 0, b: 0, g: 0, t: 0, ts: 0, sf: 0, sb: 0, prve: true }; }

  /** ktoré štvorce sú v dohľade; naraz sa vyhodnotí len pár, aby to nezdržalo obraz */
  stvorce(cam, hod, D) {
    const n = this.net, lon = n.raw.lon + cam.x / n.raw.kx, lat = n.raw.lat - cam.z / n.raw.ky, zima = POC.uRok.value.x > 0.5, chce = new Set(), slot = Math.floor(this.cas() / HOD), teraz = performance.now();
    for (const [d, dl, ds, f] of [['k', SL, SS, (i, j) => (zima ? null : this.stado(i, j))], ['s', DL, DS, (i, j) => this.srnky(i, j, hod)]]) { let m = 2; const a = D / n.raw.kx, b = D / n.raw.ky, Q = []; for (let i = Math.floor((lon - a) / dl); i <= Math.floor((lon + a) / dl); i++) for (let j = Math.floor((lat - b) / ds); j <= Math.floor((lat + b) / ds); j++) Q.push([Math.hypot((i + 0.5) * dl - lon, ((j + 0.5) * ds - lat) * 1.5), i, j]); Q.sort((p, q) => p[0] - q[0]);
      for (const [, i, j] of Q) { const k = d + i + ',' + j + (d === 's' ? ',' + slot : zima ? 'z' : ''); chce.add(k); if (this.C.has(k) || (this.W.get(k) || 0) > teraz) continue; if (m <= 0) continue; m--; const L = f(i, j); if (L !== undefined) { this.C.set(k, L); this.W.delete(k); } else this.W.set(k, teraz + 2500); /* krajina tam ešte nie je, skúsi sa neskôr */ } }
    if (this.W.size > 400) this.W.clear();
    for (const [k, L] of this.C) if (!chce.has(k) && !(L && L.some((q) => Math.hypot(q.x - cam.x, q.z - cam.z) < D && !q.prec))) this.C.delete(k); // čo je na očiach, nezmizne ani po zmene času
    this.L = []; for (const L of this.C.values()) if (L) for (const q of L) if (!q.prec) this.L.push(q);
  }
  /** pokojný kus: v úseku T sekúnd prejde na nové miesto pri svojom domove, potom sa pasie alebo obzerá */
  pasie(q, t, dt, r, T, v) {
    const o = t / T + q.n * 7, k = Math.floor(o), P = (k) => [q.hx + (nah(q.h, k, 21) - 0.5) * r, q.hz + (nah(q.h, k, 22) - 0.5) * r], A = P(k - 1), B = P(k), D = Math.hypot(B[0] - A[0], B[1] - A[1]), u = Math.min(1, (o - k) * T * v / Math.max(0.1, D)), ide = u < 1 && D > 0.4; q.x = A[0] + (B[0] - A[0]) * u; q.z = A[1] + (B[1] - A[1]) * u;
    const c = ide || q.prve ? smer(B[0] - A[0], B[1] - A[1]) : q.a; q.a += kratko(c - q.a) * (q.prve ? 1 : Math.min(1, dt * 1.6)); const z = nah(q.h, k, 23); q.cg = ide ? (z < 0.5 ? 0.75 : 0) : z < 0.78 ? 1 : 0; q.ct = ide || q.cg ? 0 : (nah(q.h, Math.floor(t / 5), 24) - 0.5) * 1.9; q.cw = ide ? 1 : 0; q.cb = 0; q.f += (ide ? v * (q.d === 'krava' ? 3.6 : 7) : 0) * dt;
  }
  /** vlak alebo človek v okolí: najbližší a jeho vzdialenosť */
  hrozba(q, V) { let b = null, m = 1e9; for (const v of V) { if (v[2] < 1.5 && !v[3]) continue; const d = Math.hypot(v[0] - q.x, v[1] - q.z) * (v[3] ? 2.6 : 1); if (d < m) { m = d; b = v; } } return [b, m]; }

  /** V = [[x, z, rýchlosť, je to človek]…] */
  update(cam, dt, hod, V = []) {
    if (!this.on || !this.net.raw || !this.land.t) return; dt = Math.min(dt, 0.1); const [D, , d0, d1] = KVAL[this.kval] || KVAL.high, N = this.max ?? 90, t = this.cas(); CAS.value = t % 5000; if ((this.tC -= dt) <= 0) { this.tC = 0.4; this.stvorce(cam, hod, D); }
    const X = Math.round(cam.x / 100) * 100, Z = Math.round(cam.z / 100) * 100, M = []; this.G.position.set(X, 0, Z);
    for (const q of (this.navyse && this.navyse.length) || this.farma ? this.L.concat(this.navyse || [], this.farma || [] /* stádo zachránenej farmy, farmy.js */) : this.L) {
      const d = Math.hypot(q.x - cam.x, q.z - cam.z); if (d > D) continue; if (q.riad) { M.push([d, q]); continue; } /* zver na trati, zver-trat.js */ const [v, m] = this.hrozba(q, V), srna = q.d === 'srnka';
      if (q.ut) { // útek do lesa
        q.tu += dt; if (q.tu < q.ut) { q.cg = 0; q.cw = q.cb = 0; q.ct = v ? Math.max(-1.1, Math.min(1.1, kratko(smer(v[0] - q.x, v[1] - q.z) - q.a))) : 0; } else { const s = Math.min(9.5, 3 + (q.tu - q.ut) * 6), c = smer(q.U[0] + (q.n - 0.5) * 0.5, q.U[1] + (nah(q.h, 31) - 0.5) * 0.5); q.a += kratko(c - q.a) * Math.min(1, dt * 5); q.x -= Math.sin(q.a) * s * dt; q.z -= Math.cos(q.a) * s * dt; q.pr = (q.pr || 0) + s * dt; q.cg = q.ct = q.cw = 0; q.cb = 1; q.f += dt * 13; if (q.pr > q.U[2] + 34) { q.prec = true; continue; } }
      } else { this.pasie(q, t, dt, srna ? 9 : 11, srna ? 26 : 42, srna ? 0.75 : 0.55); if (v && m < 130) { q.cg = 0; if (!q.cw) q.ct = Math.max(-1.1, Math.min(1.1, kratko(smer(v[0] - q.x, v[1] - q.z) - q.a))); if (srna && (m < 38 || (q.boji && m < 95) || (this.huka && this.huka() && m < 130))) { q.ut = 0.5 + q.n * 1.3; q.tu = 0; const o = (q.n - 0.5) * 0.5, [u, m, ine] = utek(this.net, q.x, q.z, Math.atan2(q.U[1], q.U[0]) + o, q.U[2] + 34); if (ine) q.U = [Math.cos(u), Math.sin(u), Math.max(0, m - 34)]; /* nie cez koľaje */ } else if (!srna && q.n < 0.35 && !q.cw) q.cg = 1; } } // tretina kráv sa vlakom nedá rušiť
      const k = q.prve ? 1 : Math.min(1, dt * 2.2); q.g += (q.cg - q.g) * k; q.t += (q.ct - q.t) * k; q.w += (q.cw - q.w) * Math.min(1, k * 2); q.b += (q.cb - q.b) * Math.min(1, k * 2.4);
      const e = q.d === 'krava' ? 0.62 : 0.33, sx = -Math.sin(q.a), sz = -Math.cos(q.a), y = this.land.y(q.x, q.z, null); if (y === null) continue; if (d < d1) { q.sf = (this.land.y(q.x + sx * e, q.z + sz * e, y) - this.land.y(q.x - sx * e, q.z - sz * e, y)) / (2 * e); q.sb = (this.land.y(q.x - sz * 0.3, q.z + sx * 0.3, y) - this.land.y(q.x + sz * 0.3, q.z - sx * 0.3, y)) / 0.6; } q.y = y; q.prve = false; M.push([d, q]);
    }
    if (M.length > N) M.sort((a, b) => a[0] - b[0]); const P = { krava: [0, 0, 0], srnka: [0, 0, 0] };
    for (let i = 0; i < M.length && i < N; i++) { const [d, q] = M[i], l = d < d0 ? 0 : d < d1 ? 1 : 2, g = this.S[q.d][l].geometry.attributes, n = P[q.d][l]++; g.im.setXYZW(n, q.x - X, q.y, q.z - Z, q.a); g.iw.setXYZW(n, q.f % 62.8318, q.w, q.b, q.g); g.ic.setXYZW(n, q.n, q.p, q.t, q.m); g.sk.setXY(n, q.sf, q.sb); }
    for (const [d, S] of Object.entries(this.S)) S.forEach((o, l) => { const n = P[d][l], g = o.geometry; o.visible = n > 0; g.instanceCount = n; if (n) for (const k of ['im', 'iw', 'ic', 'sk']) { const a = g.attributes[k]; a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; } });
  }
}
