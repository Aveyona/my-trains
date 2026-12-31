// Živé parkovisko a autobusy: auto príde po ceste, zaparkuje na voľné miesto pri stanici a človek ide na vlak; iný sa vráti k autu a odíde. Na zastávky pravidelne chodia autobusy.
// Kedy a kto, vychádza zo spoločného času a z miesta na mape (plan-aut.js), preto to všetci hráči vidia rovnako.
import { nah, cislo, zRetazca } from './plan-aut.js';
import { hlbka } from './auto-tvar.js';

const uhol = (x, z) => Math.atan2(-x, -z), BUS = 480; // s, ako často môže na zastávku prísť autobus

export class Parkovanie {
  /** h = { cars, okolie, ces, land, net } */
  constructor(h) { this.h = h; this.reset(); h.okolie.zmenaMiesta = (c, V) => this.zmena(c, V); h.cars.dalsie = () => (h.bicykle ? this.L.concat(h.bicykle()) : this.L); }
  reset() { this.L = []; this.t = 0; this.bol = new Set(); }
  /** krivka z cesty na miesto; auto na nej nesmie zavadiť o dom ani o iné zaparkované auto */
  krivka(b, d, c) {
    const { land, net, okolie, cars } = this.h, l = b.l, o = l.f.o && l.k[1] < 2 ? 0 : l.k[1], hx = b.tx * d, hz = b.tz * d, x0 = b.x - hz * o, z0 = b.z + hx * o, D = Math.hypot(c.x - x0, c.z - z0); if (D < 4 || D > 62) return null;
    for (const a of [c.a, c.a + Math.PI]) { const fx = -Math.sin(a), fz = -Math.cos(a), m = Math.max(3, Math.min(11, D * 0.42)), P = [[x0, z0], [x0 + hx * m, z0 + hz * m], [c.x - fx * m, c.z - fz * m], [c.x, c.z]], K = { P, a, L: 0 }; let ok = true, pr = P[0]; for (let i = 1; i <= 24; i++) { const u = i / 24, q = this.bod(K, u); K.L += Math.hypot(q.x - pr[0], q.z - pr[1]); pr = [q.x, q.z];
        if (u < 0.12 || !ok) continue; if (net.near(q.x, q.z, 5) < 3.4 || land.vDome(q.x, q.z, 1) || land.y(q.x, q.z, null) === null) { ok = false; continue; } const sx = -Math.sin(q.a), sz = -Math.cos(q.a); for (const e of okolie.vsetkyAuta()) { if (e === c || e.nie) continue; const dx = e.x - q.x, dz = e.z - q.z; if (dx * dx + dz * dz > 36) continue; const p = Math.abs(dx * sx + dz * sz), n = Math.abs(-dx * sz + dz * sx), ro = Math.abs(Math.sin(e.a - q.a)); if (p < 2.3 + 0.9 + ro * 1.3 && n < 1.85 + ro * 1.3) { ok = false; break; } } }
      if (ok && !(this.h.cars.priecestieBlizko && cars.priecestieBlizko(b))) return K; } return null;
  }
  bod(K, u) { const [A, B, C, D] = K.P, w = 1 - u, f = (i) => w * w * w * A[i] + 3 * w * w * u * B[i] + 3 * w * u * u * C[i] + u * u * u * D[i], g = (i) => 3 * w * w * (B[i] - A[i]) + 6 * w * u * (C[i] - B[i]) + 3 * u * u * (D[i] - C[i]); return { x: f(0), z: f(1), a: uhol(g(0), g(1)) }; }
  cesta(c, h) { const { cars } = this.h, b = cars.naCeste(c.x, c.z, 60, (l) => l.k[0] <= 20 && l.len > 14); if (!b || b.s < 6 || b.s > b.l.len - 6) return null; for (const d of nah(h, 1) < 0.5 ? [1, -1] : [-1, 1]) { if (b.l.f.o && b.l.f.o !== d) continue; const K = this.krivka(b, d, c); if (K) return { b, d, K }; } return null; }
  /** na mieste c sa má zmeniť auto a hráč je blízko; V = { nie, k, c, h }. Vráti true, keď sa to odohrá pred očami */
  zmena(c, V) {
    if (this.L.length > 3 || c.rob) return false; const { cars, ces } = this.h, w = this.cesta(c, V.h); if (!w) return false;
    if (!V.nie) { // príchod
      const a = cars.prid(V.k, w.b.l, w.b.s, w.d, V.h, this.kde, { min: 110, max: 420, vidno: 150, V: { k: V.k, c: V.c }, f: (q) => { q.dead = true; c.a = w.K.a; w.K.P[0] = [q.x, q.z]; this.L.push({ k: q.k, c: q.c, ro: q.ro, K: w.K, u: 0, v: Math.min(4, q.v), smer: 1, m: c, h: V.h, y: q.y, x: q.x, z: q.z, a: q.a, sm: 0 }); } }); if (!a) return false; c.rob = 1; c.auto = a; c.V = V; c.do = this.t + 150; (this.cakaju = this.cakaju || []).push(c); return true; }
    const o = { k: c.k, c: c.c, ro: 0, K: { ...w.K }, u: 1, v: 0, smer: -1, m: c, h: V.h, x: c.x, y: c.y, z: c.z, a: c.a, p: c.p, r: c.r, b: w.b, d: w.d, caka: 2 }; if (Math.abs(Math.cos(c.a - w.K.a) - 1) > 0.1) return false; c.rob = 1; c.V = V; const f = () => { o.caka = 1.5; o.off = false; this.L.push(o); c.nie = true; c.rob = 0; this.h.okolie.prekresli(); };
    if (!ces.kVozidlu(c.x, c.z, V.h, f)) f(); return true;
  }
  krok(cam, dt, hod) {
    this.kde = cam; this.t += dt; const { cars, land, ces, okolie } = this.h;
    for (const c of this.cakaju || []) if (c.rob && c.auto && ((c.auto.dead && !this.L.some((q) => q.m === c)) || this.t > c.do)) { c.auto.dead = true; c.rob = 0; c.auto = null; } if (this.cakaju) this.cakaju = this.cakaju.filter((c) => c.rob);
    for (const q of this.L) {
      if (q.caka > 0) { q.caka -= dt; q.brz = true; continue; } const zv = (q.smer > 0 ? 1 - q.u : q.u) * q.K.L, ciel = this.vCeste(q) ? 0 : Math.min(q.smer > 0 ? 3.6 : 2, 0.35 + zv * 0.7); q.brz = q.v > ciel + 0.05 || zv < 1.2; q.v = ciel ? q.v + Math.max(-3 * dt, Math.min(1.2 * dt, ciel - q.v)) : Math.max(0, q.v - 7 * dt); q.u += q.smer * q.v * dt / q.K.L; q.ro += q.smer * q.v * dt; const u = Math.max(0, Math.min(1, q.u)), p = this.bod(q.K, u); q.x = p.x; q.z = p.z; { let e = p.a - q.a; while (e > Math.PI) e -= 6.283185; while (e < -Math.PI) e += 6.283185; q.a += e * Math.min(1, dt * 8); q.sm = q.smer > 0 && q.u < 0.5 ? (Math.sin(q.K.a - q.a) > 0 ? -1 : 1) : 0; }
      const sx = -Math.sin(q.a), sz = -Math.cos(q.a), Y = (a, b) => land.y(q.x + sx * a - sz * b, q.z + sz * a + sx * b, q.y), y = (Y(1.4, 0) + Y(-1.4, 0)) / 2 + 0.02; q.y += (y - q.y) * Math.min(1, dt * 10); q.p = Math.atan2(Y(1.4, 0) - Y(-1.4, 0), 2.8); q.r = Math.atan2(Y(0, 0.78) - Y(0, -0.78), 1.56);
      if (q.smer > 0 && q.u >= 0.995) { const c = q.m; Object.assign(c, { nie: false, k: q.k, c: q.c, x: q.x, z: q.z, y: q.y, a: q.a, p: q.p, r: q.r, rob: 0, auto: null }); okolie.prekresli(); q.hot = 1; ces.zVozidla(q.x - sz * -1.3, q.z + sx * -1.3, q.h); }
      else if (q.smer < 0 && q.u <= 0.01) { const b = q.b; if (cars.plno(q.x, q.z, 13) || !cars.LS.has(b.l)) { q.u = 0.01; q.v = 0; q.brz = true; if (!cars.LS.has(b.l)) q.hot = 1; continue; } const a = cars.spawn(null, b.l, b.s, q.d, 0.5, q.h, { ...cars.vlastnosti(b.l, q.h), k: q.k, c: q.c }); Object.assign(a, { x: q.x, y: q.y, z: q.z, a: q.a, ro: q.ro }); q.hot = 1; } }
    this.L = this.L.filter((q) => !q.hot); if ((this.tB = (this.tB || 0) - dt) <= 0) { this.tB = 2; this.busy(cam, hod); }
  }
  /** stojí parkujúcemu autu v dráhe do 1,5 m iné auto, napríklad hráčovo alebo z premávky? */
  vCeste(q) {
    const u = Math.max(0, Math.min(1, q.u + q.smer * 1.5 / q.K.L)), p = this.bod(q.K, u), P = { x: p.x, z: p.z, a: p.a, k: q.k }, T = { x: q.x, z: q.z, a: q.a, k: q.k }, zle = (c) => { if (c === q || c === q.m || c.dead || c.nie || c.x === undefined || Math.abs(c.x - q.x) > 14 || Math.abs(c.z - q.z) > 14 || Math.abs(c.y - q.y) > 2.5) return false; const h = hlbka(P, c); return h > 0.05 && h > hlbka(T, c); };
    return this.h.cars.cars.some((c) => c.a !== null && zle(c)) || !!(this.h.cars.cudzie && this.h.cars.cudzie().some(zle));
  }
  /** autobusy podľa cestovného poriadku: na každú zastávku asi každých 8 minút, v noci nie */
  busy(cam, hod) {
    const { cars } = this.h, t = cars.plan.cas(); if (hod < 5 || hod > 22.5 || cars.cars.filter((c) => c.linka && !c.dead).length > 1) return;
    for (const z of cars.Z || []) { const D = Math.hypot(z.x - cam.x, z.z - cam.z); if (D > 420) continue; const zh = zRetazca(z.id), T = t / BUS + nah(zh, 1), e = Math.floor(T), k = z.id + e, sek = (T - e) * BUS; if (sek > 12 || this.bol.has(k) || nah(zh, e, 2) > 0.7) continue; this.bol.add(k); if (this.bol.size > 400) this.bol.clear();
      const c = cars.prid(4, z.l, z.s, z.d, cislo(zh, e, 3), cam, { min: 170, max: 620, vidno: 190, f: () => {} }); if (c) { c.linka = 1; return; } }
  }
}
