// Život vo vozni, v ktorom je práve hráč: cestujúci sa prejdú po vlaku, pred stanicou idú k dverám, noví si sadnú, na prudké brzdenie a státie sa ozvú
// a dá sa s nimi porozprávať. Beží len vo vozni s hráčom, inde sú cestujúci jedna nehybná sieť (modely/vagony/ludia.js).
import { sprievodca } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { predlz, F } from './modely/vagony/spolocne.js';

const R = Math.random, NAJ = 5, KROK = 0.12, vyber = (L) => L[R() * L.length | 0];
const BRZDA = ['Hej, opatrne, vezieš ľudí!', 'Čo sa deje?', 'Preboha, skoro som spadol!', 'Rozlial som si kávu!', 'Držte sa!'], STOJI = ['Prečo stojíme? Veď tu nie je stanica.', 'Zase čakáme na návestidle…', 'Dúfam, že prípoj počká.', 'Už stojíme dlhšie, stalo sa niečo?'];

/** cesta po podlahe vozňa: hľadanie do šírky v mriežke chodieb; vráti [[x, z], …] alebo null */
export function cesta(m, len, A, B) {
  const p = predlz(len), volne = (x, z) => { const a = Math.abs(z) - p; return (a >= 10.65 && a <= 11.6 && Math.abs(x) < 1.1) || m.chodba.some((w) => x >= w[0] && x <= w[1] && z >= w[2] && z <= w[3]); };
  const nx = Math.ceil(2.9 / KROK), nz = Math.ceil(len / KROK), X = (i) => -1.45 + i * KROK, Z = (j) => -len / 2 + j * KROK, k = (i, j) => j * nx + i, V = new Uint8Array(nx * nz); for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) V[k(i, j)] = volne(X(i), Z(j)) ? 1 : 0;
  const pri = ([x, z], max) => { let n = -1, d0 = max; for (let j = Math.max(0, Math.floor((z - max + len / 2) / KROK)); j < Math.min(nz, (z + max + len / 2) / KROK); j++) for (let i = 0; i < nx; i++) if (V[k(i, j)]) { const d = Math.hypot(X(i) - x, Z(j) - z); if (d < d0) { d0 = d; n = k(i, j); } } return n; };
  const a = pri(A, 1.5), b = pri(B, 1.5); if (a < 0 || b < 0) return null; const od = new Int32Array(nx * nz).fill(-1), Q = [b]; od[b] = b; for (let h = 0; h < Q.length && od[a] < 0; h++) { const q = Q[h], i = q % nx; for (const d of [1, -1, nx, -nx]) { const r = q + d; if (r < 0 || r >= V.length || !V[r] || od[r] >= 0 || (d === 1 && i === nx - 1) || (d === -1 && !i)) continue; od[r] = q; Q.push(r); } }
  if (od[a] < 0) return null; const P = []; for (let q = a; ; q = od[q]) { P.push([X(q % nx), Z(Math.floor(q / nx))]); if (q === b) break; } // vyrovná lomenú cestu, kde sa dá ísť rovno
  const rovno = (c, d) => { const n = Math.ceil(Math.hypot(d[0] - c[0], d[1] - c[1]) / 0.08); for (let i = 1; i < n; i++) if (!volne(c[0] + (d[0] - c[0]) * i / n, c[1] + (d[1] - c[1]) * i / n)) return false; return true; }, O = [P[0]]; for (let i = 0; i < P.length - 1;) { let j = P.length - 1; while (j > i + 1 && !rovno(P[i], P[j])) j = i + Math.max(1, (j - i) >> 1); O.push(P[j]); i = j; } O.push(B); return O;
}

export class VoVlaku {
  /** h = { S, vlak, peso(), toast, esc, rych(guest) → m/s, ciel(guest) → { id, m (metre), s (sekundy), nazov, mesk } alebo null, prsi(), hod() } */
  constructor(h) { this.h = h; this.W = null; this.L = []; this.t = 0; this.a = 0; this.v = 0; this.tB = -99; this.tS = 0; this.tN = 8; this.kon = null; }
  kde() { const { S, vlak } = this.h, w = this.h.peso() && this.h.peso().vo; if (this.h.peso() && this.h.peso().on && !w) return null; if (w) return w.car ? { V: w.V, i: w.car, x: w.x, z: w.z, host: w } : null; return S.run && vlak.car ? { V: vlak, i: vlak.car, x: S.wx || 0, z: S.wz || 0, host: null } : null; }
  /** vozeň, v ktorom hráč je, dostane vlastnú sieť ľudí, aby sa dali skrývať po jednom */
  vojdi(W, host) {
    this.von(); this.W = W; this.host = !!host; this.skr = new Set(); this.vystupili = []; const g = W.hum; this.pov = g; const k = W.spol ? g.clone() : g; if (W.spol) { this.M = []; for (const r of [W.G, W.I]) r.traverse((o) => { if (o.isMesh && o.geometry === g) { o.geometry = k; this.M.push(o); } }); k.setDrawRange(g.drawRange.start, g.drawRange.count); } this.g = k; this.orig = new Map();
  }
  von() { const W = this.W; if (!W) return; for (const q of this.L) this.zrusPostavu(q); this.L = []; for (const k of [...this.skr]) this.ukaz(k, true); if (this.M) { for (const o of this.M) if (o.geometry === this.g) o.geometry = this.pov; this.g.dispose(); this.M = null; } this.W = null; }
  zrusPostavu(q) { if (q.G.parent) q.G.parent.remove(q.G); q.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
  /** skryje alebo ukáže k-teho sediaceho */
  ukaz(k, ano) {
    const O = this.W.odL, a = this.g.attributes.position, od = (k ? O[k - 1] : 0) * 3, po = O[k] * 3; if (ano) { const p = this.orig.get(k); if (p) a.array.set(p, od); this.orig.delete(k); this.skr.delete(k); } else { this.orig.set(k, a.array.slice(od, po)); for (let i = od; i < po; i += 3) { a.array[i] = a.array[od]; a.array[i + 1] = a.array[od + 1]; a.array[i + 2] = a.array[od + 2]; } this.skr.add(k); }
    a.addUpdateRange(od, po - od); a.needsUpdate = true;
  }
  /** koľko ľudí je vo vozni naozaj vidno (vo vlastnom vlaku sa počet mení nástupom a výstupom) */
  get pocet() { return Math.min(this.W.sedia.length, this.W.od ? this.W.n : 1e9); }
  sediaci() { const o = []; for (let k = 0; k < this.pocet; k++) if (!this.skr.has(k)) o.push(k); return o; }
  postava(k, A, B, stav) {
    const W = this.W, c = cesta(W.t.m, W.z.len, A, B); if (!c) return null; const G = sprievodca(HM, { ...(W.vzL[k] || {}), ciapka: 0, uniforma: 0, prazdne: 1 }), q = { k, G, x: A[0], z: A[1], c, i: 0, stav, w: 0, f: R() * 6, a: null, r: 0.75 + R() * 0.25, caka: 0 }; W.I.add(G); this.L.push(q); return q;
  }
  dvere(z) { const W = this.W, k = predlz(W.z.len) + 11.1; return [(R() - 0.5) * 1.3, (z >= 0 ? 1 : -1) * k + (R() - 0.5) * 0.5]; }
  vstan(k, stav) { const s = this.W.sedia[k], q = this.postava(k, [s.x, s.z], this.dvere(s.z), stav); if (q) this.ukaz(k, false); return q; }
  spat(q) { const s = this.W.sedia[q.k], c = cesta(this.W.t.m, this.W.z.len, [q.x, q.z], [s.x, s.z]); if (!c) { q.koniec = 1; this.ukaz(q.k, true); return; } q.c = c; q.i = 0; q.stav = 'sadnut'; }
  povedz(t) { this.h.toast('<b>Cestujúci:</b> ' + t); }
  krok(dt) {
    const K = this.kde(), W = K && K.V.voz[K.i - 1]; if (!W || !W.hum || !W.odL || !W.I || !W.sedia || (K.host && K.host.typ === 'odst')) { this.von(); this.v = 0; return; } if (this.W !== W || !W.G.parent) this.vojdi(W, K.host); this.K = K; this.t += dt; dt = Math.min(dt, 0.1);
    const v = Math.abs(this.h.rych(K.host)), a = dt > 0 ? (v - this.v) / dt : 0; this.v = v; if (Math.abs(a) < 6) this.a += (a - this.a) * Math.min(1, dt * 2.5); const C = (this.tC = (this.tC || 0) - dt) <= 0 ? ((this.tC = 0.5), (this.ciel = this.h.ciel(K.host))) : this.ciel;
    if (this.a < -0.95 && v > 2 && this.t - this.tB > 45) { this.tB = this.t; this.povedz(vyber(BRZDA)); }
    if (v < 0.05) this.tS += dt; else this.tS = 0; const vSt = C && C.vStanici; if (C && !vSt && this.tS > 50 && this.t - (this.tR ?? -99) > 150 && this.sediaci().length) { this.tR = this.t; this.povedz(vyber(STOJI)); }
    // pred stanicou niekoľko ľudí vstane a ide k dverám
    if (C && !vSt && C.s < 70 && v > 1 && this.kon !== C.id) { this.kon = C.id; const S = this.sediaci(); for (let n = Math.min(NAJ - this.L.length, S.length, 1 + (R() * 3.4 | 0)); n > 0; n--) { const q = this.vstan(S.splice(R() * S.length | 0, 1)[0], 'kdveram'); if (q) { q.caka = R() * 9; q.st = C.id; q.do = this.t + C.s + 100; } } }
    if ((this.tN -= dt) < 0) { this.tN = 14 + R() * 22; const S = this.sediaci(); if (!vSt && S.length && this.L.length < 2 && !(C && C.s < 90)) { const q = this.vstan(vyber(S), 'prechadzka'); if (q) q.caka = 0.5; } }
    if (vSt && v < 0.05) this.vystupili = this.vystupili.filter((q) => { if (this.t < q.t || this.L.length >= NAJ) return true; if (q.k < this.pocet && this.skr.has(q.k)) { const s = W.sedia[q.k]; if (!this.postava(q.k, this.dvere(s.z), [s.x, s.z], 'sadnut')) this.ukaz(q.k, true); } return false; }); // na ich miesta si sadnú noví
    for (const q of this.L) this.pohyb(q, dt, v, vSt); if (this.L.some((q) => q.koniec)) this.L = this.L.filter((q) => { if (q.koniec) this.zrusPostavu(q); return !q.koniec; });
    K.V.ludia = this.L.map((q) => q.z); K.V.ludiaCar = K.i; // dvere vo vozni sa pred nimi otvoria
  }
  pohyb(q, dt, v, vSt) {
    let ide = 0, ciel = q.a; const H = this.K; if (q.caka > 0) q.caka -= dt; else if (q.i < q.c.length) {
      const [X, Z] = q.c[q.i], dx = X - q.x, dz = Z - q.z, d = Math.hypot(dx, dz), hx = H.x - q.x, hz = H.z - q.z, hd = Math.hypot(hx, hz), stoji = hd < 0.6 && hx * dx + hz * dz > 0 && (q.uh = (q.uh || 0) + dt) < 4; if (hd > 1) q.uh = 0; // hráčovi v uličke chvíľu počká
      if (d < 0.05) q.i++; else if (!stoji) { const s = Math.min(d, q.r * dt); q.x += dx / d * s; q.z += dz / d * s; ciel = Math.atan2(-dx, -dz); ide = 1; }
    } else if (q.stav === 'sadnut') { q.koniec = 1; if (this.skr.has(q.k)) this.ukaz(q.k, true); return; }
    else if (q.stav === 'prechadzka') { q.stav = 'wc'; q.t = 18 + R() * 25; q.G.visible = false; } else if (q.stav === 'wc') { if ((q.t -= dt) < 0) { q.G.visible = true; this.spat(q); } }
    else if (q.stav === 'kdveram') { ciel = q.x < 0 ? Math.PI / 2 : -Math.PI / 2; if (vSt && v < 0.05) { if ((q.t = (q.t ?? 1.5 + R() * 4) - dt) < 0) { q.koniec = 1; if (R() < 0.75) this.vystupili.push({ k: q.k, t: this.t + 4 + R() * 9 }); return; } } else if (this.t > q.do) this.spat(q); } // vlak nezastavil, sadne si späť
    if (q.a === null) q.a = ciel ?? 0; let d = (ciel ?? q.a) - q.a; while (d > Math.PI) d -= 6.283185; while (d < -Math.PI) d += 6.283185; q.a += d * Math.min(1, dt * 7); q.w += (ide - q.w) * Math.min(1, dt * 7); q.f += dt * 5.6 * ide; q.G.position.set(q.x, F, q.z); q.G.rotation.set(Math.max(-0.16, Math.min(0.16, this.a * 0.09)), q.a, 0, 'XYZ'); q.G.userData.hyb(q.f, q.w, this.t);
  }
  /** kláves L: osloví najbližšieho cestujúceho; volne = vzdialenosť voľného sedadla, to má prednosť, keď je bližšie */
  oslov(volne = 9) {
    if (!this.W || !this.K) return false; const { x, z } = this.K; let n = null, m = Math.min(1.35, volne); for (const q of this.L) { const d = Math.hypot(q.x - x, q.z - z); if (q.G.visible && d < m) { m = d; n = q.stav; } } for (const k of this.sediaci()) { const s = this.W.sedia[k], d = Math.hypot(s.x - x, s.z - z); if (d < m) { m = d; n = 'sedi'; } } if (!n) return false; this.povedz(this.veta(n)); return true;
  }
  veta(n) {
    const C = this.ciel, e = this.h.esc, h = this.h.hod(), poz = h < 9 ? 'Dobré ráno' : h > 18 ? 'Dobrý večer' : 'Dobrý deň'; if (n === 'kdveram') return C ? `Vystupujem v stanici ${e(C.nazov)}. Pustíte ma, prosím?` : 'Vystupujem na najbližšej.'; if (n === 'prechadzka' || n === 'sadnut') return vyber(['Prepáčte, len prejdem.', 'Idem si pretiahnuť nohy.', 'Hľadám si miesto.']);
    const L = [`${poz}. Cestujem domov za rodinou.`, 'Rád sa pozerám z okna, tá krajina je nádherná.', 'Vlakom chodím do práce každý deň.', 'Dnes je tu celkom pokoj, dá sa aj čítať.']; if (!this.host) L.push('Vy ste rušňovodič? A kto teraz riadi?'); if (C) { L.push(`Ďalšia stanica je ${e(C.nazov)}, však?`); if (C.mesk > 2) L.push(`Meškáme už ${C.mesk} min. Dúfam, že stihnem prípoj.`, `Meškáme už ${C.mesk} min. Dúfam, že stihnem prípoj.`); else if (C.mesk !== null) L.push('Ideme načas, to sa mi páči.'); }
    if (this.h.prsi()) L.push('V takom daždi som rád, že nešoférujem.'); if (this.v * 3.6 > 110) L.push('To ale letíme!'); if (this.v < 0.05 && !(C && C.vStanici)) L.push('Neviete, prečo stojíme?'); let t; do t = R() * L.length | 0; while (L.length > 1 && L[t] === this.posl); return (this.posl = L[t]);
  }
}
