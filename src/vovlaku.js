// Život vo vozni, v ktorom je práve hráč: cestujúci sa prejdú po vlaku, pred stanicou idú k dverám, noví si sadnú, na prudké brzdenie a státie sa ozvú
// a dá sa s nimi porozprávať. Beží len vo vozni s hráčom, inde sú cestujúci jedna nehybná sieť (modely/vagony/ludia.js).
import * as THREE from 'three';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { predlz, F } from './modely/vagony/spolocne.js';

const R = Math.random, NAJ = 4, KROK = 0.15, vyber = (L) => L[R() * L.length | 0];
const BRZDA = ['Hej, opatrne, vezieš ľudí!', 'Čo sa deje?', 'Preboha, skoro som spadol!', 'Rozlial som si kávu!', 'Držte sa!'], STOJI = ['Prečo stojíme? Veď tu nie je stanica.', 'Zase čakáme na návestidle…', 'Dúfam, že prípoj počká.', 'Už stojíme dlhšie, stalo sa niečo?'];

// ---------------------------------------------------------------- podlaha
/** Podlaha jedného typu vozňa: uzly mriežky, po ktorých sa dá chodiť (aj po schodoch), a z každého uzla cesta ku každým dverám. Vypočíta sa raz,
 *  po kúskoch cez viac snímok, a ostáva v pamäti. krok(x, z, h) → výška podlahy alebo null; dvere = polohy z, h0 = výška pri dverách */
class Podlaha {
  constructor(krok, dvere, h0) { this.X = []; this.Z = []; this.H = []; this.N = []; this.S = new Map(); this.D = []; this.hotova = false; this.praca = this.stavaj(krok, dvere, h0); }
  /** pracuje najviac ms milisekúnd; true = hotovo */
  pracuj(ms) { if (this.hotova) return true; const t = performance.now(); do if (this.praca.next().done) { this.hotova = true; this.praca = null; return true; } while (performance.now() - t < ms); return false; }
  uzol(i, j, h) { const L = this.S.get(j * 64 + i); if (L) for (const n of L) if (Math.abs(this.H[n] - h) < 0.45) return n; return -1; }
  pridaj(i, j, h) { const n = this.X.length, k = j * 64 + i; this.X.push(-1.5 + i * KROK); this.Z.push(-15 + j * KROK); this.H.push(h); this.N.push(-1, -1, -1, -1); const L = this.S.get(k); if (L) L.push(n); else this.S.set(k, [n]); return n; }
  * stavaj(krok, dvere, h0) {
    const Q = [], I = [], J = [], daj = (i, j, h) => { const n = this.pridaj(i, j, h); I[n] = i; J[n] = j; Q.push(n); return n; }, st = [];
    for (const d of dvere) { let n = -1; for (const o of [0, 1, -1, 2, -2, 3, -3]) { const i = 10 + o, j = Math.round((d + 15) / KROK), h = krok(-1.5 + i * KROK, -15 + j * KROK, h0); if (h === null) continue; n = this.uzol(i, j, h); if (n < 0) n = daj(i, j, h); break; } if (n >= 0) st.push(n); }
    for (let q = 0; q < Q.length; q++) { const n = Q[q]; for (let k = 0; k < 4; k++) { const i = I[n] + [1, -1, 0, 0][k], j = J[n] + [0, 0, 1, -1][k]; if (i < 0 || i > 20 || j < 0 || j > 200) continue; const h = krok(-1.5 + i * KROK, -15 + j * KROK, this.H[n]); if (h === null) continue; let m = this.uzol(i, j, h); if (m < 0) m = daj(i, j, h); this.N[n * 4 + k] = m; } if (q % 12 === 11) yield; }
    for (const s of st) { const od = new Int16Array(this.X.length).fill(-1), dl = new Int16Array(this.X.length).fill(-1), P = [s]; od[s] = s; dl[s] = 0; for (let q = 0; q < P.length; q++) for (let k = 0; k < 4; k++) { const m = this.N[P[q] * 4 + k]; if (m >= 0 && dl[m] < 0) { dl[m] = dl[P[q]] + 1; od[m] = P[q]; P.push(m); } } this.D.push({ s, od, dl }); yield; }
  }
  blizky(x, y, z, max = 1.4) { let n = -1, m = max; for (let i = 0; i < this.X.length; i++) { const d = Math.hypot(this.X[i] - x, this.Z[i] - z) + Math.max(0, Math.abs(this.H[i] - y) - 0.35) * 4; if (d < m) { m = d; n = i; } } return n; }
  /** dá sa ísť z uzla a do b rovno a po rovnomernom sklone? */
  rovno(a, b) { const d = Math.hypot(this.X[b] - this.X[a], this.Z[b] - this.Z[a]), k = Math.ceil(d / 0.1); for (let i = 1; i < k; i++) { const t = i / k, h = this.H[a] + (this.H[b] - this.H[a]) * t, n = this.uzol(Math.round((this.X[a] + (this.X[b] - this.X[a]) * t + 1.5) / KROK), Math.round((this.Z[a] + (this.Z[b] - this.Z[a]) * t + 15) / KROK), h); if (n < 0 || Math.abs(this.H[n] - h) > 0.12) return false; } return true; }
  /** cesta od sedadla k najbližším dverám: [[x, y, z], …], posledný bod je miesto pri dverách */
  kDveram(s) {
    const a = this.blizky(s.x, s.y, s.z); if (a < 0) return null; let D = null; for (const d of this.D) if (d.dl[a] >= 0 && (!D || d.dl[a] < D.dl[a])) D = d; if (!D) return null; let ciel = D.s; for (let i = 0; i < 12; i++) { const n = R() * this.X.length | 0; if (D.dl[n] >= 0 && D.dl[n] < 5) { ciel = n; break; } }
    const U = [a]; for (let n = a; n !== D.s;) U.push((n = D.od[n])); if (ciel !== D.s) { const v = []; for (let n = ciel; n !== D.s; n = D.od[n]) v.push(n); U.push(...v.reverse()); } const O = [a]; for (let i = 0; i < U.length - 1;) { let j = U.length - 1; while (j > i + 1 && !this.rovno(U[i], U[j])) j = i + Math.max(1, (j - i) >> 1); O.push(U[j]); i = j; } return O.map((n) => [this.X[n], this.H[n], this.Z[n]]);
  }
}
const PODLAHY = new Map();

// ---------------------------------------------------------------- postavy
/** najviac NAJ postáv na celú hru; pri použití sa len prefarbia, sieť ostáva na grafickej karte */
const ZNAK = { plet: 0x010000, vlasy: 0x020000, hore: 0x030000, dole: 0x040000, topanky: 0x050000 }, SKLAD = [], cc = new THREE.Color();
function novaPostava(zena) {
  const G = sprievodca(HM, { ...ZNAK, zena, ciapka: 0, uniforma: 0, prazdne: 1, volby: 1 }), D = [], K = Object.keys(ZNAK), V = K.map((k) => cc.set(ZNAK[k]).r); G.traverse((o) => { if (!o.isMesh) return; const a = o.geometry.attributes.color, S = new Int8Array(a.count).fill(-1); for (let i = 0; i < a.count; i++) if (a.getY(i) === 0 && a.getZ(i) === 0) S[i] = V.findIndex((v) => Math.abs(v - a.getX(i)) < 1e-5); D.push([a, S]); });
  return { G, zena, volna: true, farby: (o) => { G.userData.volby(o); const C = K.map((k) => { cc.set(o[k]); return [cc.r, cc.g, cc.b]; }); for (const [a, S] of D) { for (let i = 0; i < S.length; i++) if (S[i] >= 0) a.array.set(C[S[i]], i * 3); a.needsUpdate = true; } } };
}
const vezmi = (o) => { let p = SKLAD.find((q) => q.volna && q.zena === !!o.zena); if (!p && SKLAD.filter((q) => q.zena === !!o.zena).length < NAJ / 2) SKLAD.push((p = novaPostava(!!o.zena))); p = p || SKLAD.find((q) => q.volna); if (!p) return null; p.volna = false; p.farby(o); return p; };

// ---------------------------------------------------------------- sediaci
/** ľahká sieť nad tými istými dátami: vynechá skrytých ľudí, nič nekopíruje a na kartu nič neposiela */
const LAHKE = new WeakMap(), lahka = (g) => { let k = LAHKE.get(g); if (!k) { k = new THREE.BufferGeometry(); for (const a in g.attributes) k.setAttribute(a, g.attributes[a]); k.drawRange = g.drawRange; if (!g.boundingSphere) g.computeBoundingSphere(); k.boundingSphere = g.boundingSphere; LAHKE.set(g, k); } return k; };

export class VoVlaku {
  /** h = { S, vlak, cab(), telo(), osob(), rus(), peso(), toast, esc, rych(host) → m/s, ciel(host) → { id, m (metre), s (sekundy), nazov, mesk } alebo null, prsi(), hod() } */
  constructor(h) { this.h = h; this.W = null; this.L = []; this.t = 0; this.a = 0; this.v = 0; this.tB = -99; this.tS = 0; this.tN = 8; this.kon = null; this.rad = []; this.skr = new Set(); this.vystupili = []; }
  /** kde hráč je: vozeň za rušňom alebo diel motorovej jednotky; null = nie je medzi cestujúcimi */
  kde() {
    const { S, vlak } = this.h, p = this.h.peso(), w = p && p.vo; if (p && p.on && !w) return null; if (w && w.typ === 'odst') return null; const V = w ? w.V : vlak, i = w ? w.car : S.run ? vlak.car : 0, x = (w ? w.x : S.wx) || 0, z = (w ? w.z : S.wz) || 0;
    if (i) { const v = V.voz[i - 1]; return v && v.hum && v.odL && v.I && v.sedia ? { kto: v, v, V, i, x, z, host: w } : null; } if (!w && (!S.run || S.view !== 0 || S.sit >= 0)) return null; const C = w ? w.cab : this.h.cab(); if (!C || !C.vSalone || !C.vSalone(z)) return null;
    const sek = C.sek || 0; let D = (C.diely = C.diely || new Map()).get(sek); if (!D) C.diely.set(sek, (D = {})); return { kto: D, C, sek, x, z, host: w, telo: w ? w.L.body : this.h.telo(), osob: w ? V.loko.osob : this.h.osob(), rus: w ? w.L.model.id : this.h.rus() };
  }
  /** hráč vošiel do vozňa: nájde sieť ľudí, ich miesta a podlahu */
  vojdi(K) {
    this.von(); this.W = K.kto; let kluc, krok, dvere, h0 = F;
    if (K.v) { const v = K.v, m = v.t.m, p = predlz(v.z.len); this.koren = v.I; this.lu = { sedia: v.sedia.map((s) => ({ x: s.x, y: s.y ?? F, z: s.z })), od: v.odL, vz: v.vzL }; this.pocet = () => Math.min(v.sedia.length, v.od ? v.n : 1e9); v.I.traverse((o) => { if (o.isMesh && o.geometry === v.hum) this.M = o; }); kluc = m.id + ':' + v.z.len; dvere = m.dvere || [-11.1 - p, 11.1 + p]; if (m.podlaha) { h0 = m.F; krok = (x, z, h) => { const n = m.podlaha(x, z, h); return n !== null && Math.abs(n - h) < 0.3 ? n : null; }; } else krok = (x, z) => { const a = Math.abs(z) - p; return (!m.dvere && a >= 10.65 && a <= 11.6 && Math.abs(x) < 1.1) || m.chodba.some((w) => x >= w[0] && x <= w[1] && z >= w[2] && z <= w[3]) ? F : null; }; }
    else {
      const { C, sek, osob, telo } = K, par = telo && telo.userData.par, B = C.vyska ? C.eyeStand - 1.6 : C.F, vys = 'vys' in C; h0 = C.F; this.koren = C.scene; kluc = K.rus + ':' + sek; C.scene.updateMatrixWorld(true); C.scene.traverse((o) => { const l = o.isMesh && o.geometry.userData.ludia; if (l && Math.abs(new THREE.Vector3().setFromMatrixPosition(o.matrixWorld).z) < 0.5) this.M = o; }); if (!this.M) return;
      const l = this.M.geometry.userData.ludia, v = new THREE.Vector3(); this.lu = { od: l.od, vz: l.vz, sedia: l.sedia.map((s) => { v.set(s.x, s.y ?? C.F, s.z).applyMatrix4(this.M.matrixWorld); return { x: v.x, y: v.y, z: v.z }; }) }; this.pocet = () => this.lu.sedia.length;
      dvere = sek > 1 ? ([par && par.stred || []].flat()[sek - 2] || osob).dvere : par && par.dv ? par.dv[sek] : sek ? osob.dvere.map((z) => -z) : osob.dvere;
      krok = (x, z, h) => { if ((C.sek || 0) !== sek) return null; const p = C.vys; if (vys) C.vys = h; const ok = C.can(x, z) && C.vSalone(z), n = ok ? B + (C.vyska ? C.vyska(z, x) : 0) : null; if (vys) C.vys = p; return n; };
    }
    if (!this.M) return; this.pov = this.M.geometry; this.g = lahka(this.pov); this.g.drawRange = this.pov.drawRange; this.P = PODLAHY.get(kluc); if (!this.P) this.P = new Podlaha(krok, dvere, h0); this.kluc = kluc;
  }
  von() { if (!this.W) return; for (const q of this.L) this.zrus(q); this.L = []; this.rad = []; this.skr.clear(); this.vystupili = []; if (this.M && this.M.geometry === this.g) { this.M.geometry = this.pov; this.M.material = HM; } this.M = this.W = this.P = null; }
  zrus(q) { const G = q.p.G; if (G.parent) G.parent.remove(G); G.visible = true; q.p.volna = true; }
  /** skryje alebo ukáže k-teho sediaceho: len zmení, ktoré časti siete sa kreslia */
  ukaz(k, ano) {
    if (ano) this.skr.delete(k); else this.skr.add(k); const O = this.lu.od, g = this.g; if (!this.skr.size) { this.M.geometry = this.pov; this.M.material = HM; return; } g.clearGroups(); let od = 0; for (const i of [...this.skr].sort((a, b) => a - b)) { const a = i ? O[i - 1] : 0; if (a > od) g.addGroup(od, a - od, 0); od = O[i]; } if (od < O[O.length - 1]) g.addGroup(od, O[O.length - 1] - od, 0); this.M.geometry = g; this.M.material = this.HL || (this.HL = [HM]);
  }
  sediaci() { const o = [], n = this.pocet(); for (let k = 0; k < n; k++) if (!this.skr.has(k)) o.push(k); return o; }
  /** postava k-teho cestujúceho; tam = od sedadla k dverám, inak naopak */
  postava(k, stav, tam) {
    const s = this.lu.sedia[k]; if (this.L.length >= NAJ) return null; const c = this.P.kDveram(s); if (!c) return null; const p = vezmi(this.lu.vz[k]); if (!p) return null; const bod = [s.x, c[0][1], s.z]; if (tam) c.unshift(bod); else { c.reverse(); c.push(bod); }
    const q = { k, p, x: c[0][0], y: c[0][1], z: c[0][2], c, i: 1, stav, w: 0, f: R() * 6, a: null, r: 0.75 + R() * 0.25, caka: 0 }; this.koren.add(p.G); p.G.visible = true; this.L.push(q); return q;
  }
  vstan(k, stav) { const q = this.postava(k, stav, true); if (q) this.ukaz(k, false); return q; }
  spat(q) { q.c = q.c.slice(0, q.i).reverse(); q.i = Math.min(1, q.c.length); q.stav = 'sadnut'; }
  povedz(t) { this.h.toast('<b>Cestujúci:</b> ' + t); }
  krok(dt) {
    const K = this.kde(); if (!K) { if (this.W) this.von(); this.v = 0; return; } if (this.W !== K.kto || (this.M && !this.M.parent)) this.vojdi(K); this.K = K; dt = Math.min(dt, 0.1); this.t += dt; if (!this.M) return;
    if (!this.P.hotova) { if (this.P.pracuj(1)) PODLAHY.set(this.kluc, this.P); return; }
    const v = Math.abs(this.h.rych(K.host)), a = dt > 0 ? (v - this.v) / dt : 0; this.v = v; if (Math.abs(a) < 6) this.a += (a - this.a) * Math.min(1, dt * 2.5); const C = (this.tC = (this.tC || 0) - dt) <= 0 ? ((this.tC = 0.5), (this.ciel = this.h.ciel(K.host))) : this.ciel;
    if (this.a < -0.95 && v > 2 && this.t - this.tB > 45) { this.tB = this.t; this.povedz(vyber(BRZDA)); }
    if (v < 0.05) this.tS += dt; else this.tS = 0; const vSt = C && C.vStanici; if (C && !vSt && this.tS > 50 && this.t - (this.tR ?? -99) > 150) { this.tR = this.t; this.povedz(vyber(STOJI)); }
    // pred stanicou niekoľko ľudí vstane a ide k dverám
    if (C && !vSt && C.s < 70 && v > 1 && this.kon !== C.id) { this.kon = C.id; const S = this.sediaci(); for (let n = Math.min(S.length, 1 + (R() * 3.4 | 0)); n > 0; n--) this.rad.push({ k: S.splice(R() * S.length | 0, 1)[0], stav: 'kdveram', t: this.t + R() * 9, do: this.t + C.s + 100 }); }
    if ((this.tN -= dt) < 0) { this.tN = 14 + R() * 22; const S = this.sediaci(); if (!vSt && S.length && this.L.length < 2 && !(C && C.s < 90)) this.rad.push({ k: vyber(S), stav: 'prechadzka', t: this.t }); }
    if (this.rad.length) { const i = this.rad.findIndex((r) => this.t >= r.t); if (i >= 0) { const r = this.rad.splice(i, 1)[0]; if (!this.skr.has(r.k) && r.k < this.pocet()) { const q = this.vstan(r.k, r.stav); if (q) q.do = r.do; } } } // najviac jeden za snímku
    if (vSt && v < 0.05 && this.vystupili.length) { const i = this.vystupili.findIndex((q) => this.t >= q.t); if (i >= 0 && this.L.length < NAJ) { const q = this.vystupili.splice(i, 1)[0]; if (q.k < this.pocet() && this.skr.has(q.k) && !this.postava(q.k, 'sadnut', false)) this.ukaz(q.k, true); } } // na ich miesta si sadnú noví
    let kon = 0; for (const q of this.L) { this.pohyb(q, dt, v, vSt); kon |= q.koniec; } if (kon) this.L = this.L.filter((q) => { if (q.koniec) this.zrus(q); return !q.koniec; });
    if (K.v) { K.V.ludia = this.L.length ? this.L.map((q) => q.z) : null; K.V.ludiaCar = K.i; } // dvere vo vozni sa pred nimi otvoria
  }
  pohyb(q, dt, v, vSt) {
    let ide = 0, ciel = q.a; const H = this.K, G = q.p.G; if (q.i < q.c.length) {
      const [X, Y, Z] = q.c[q.i], dx = X - q.x, dz = Z - q.z, d = Math.hypot(dx, dz), hx = H.x - q.x, hz = H.z - q.z, hd = Math.hypot(hx, hz), stoji = hd < 0.6 && hx * dx + hz * dz > 0 && (q.uh = (q.uh || 0) + dt) < 4; if (hd > 1) q.uh = 0; // hráčovi v uličke chvíľu počká
      if (d < 0.05) { q.i++; q.y = Y; } else if (!stoji) { const s = Math.min(d, q.r * dt * (Math.abs(Y - q.y) > 0.1 ? 0.7 : 1)); q.x += dx / d * s; q.z += dz / d * s; q.y += (Y - q.y) * s / d; ciel = Math.atan2(-dx, -dz); ide = 1; }
    } else if (q.stav === 'sadnut') { q.koniec = 1; if (this.skr.has(q.k)) this.ukaz(q.k, true); return; }
    else if (q.stav === 'prechadzka') { q.stav = 'wc'; q.t = 18 + R() * 25; G.visible = false; } else if (q.stav === 'wc') { if ((q.t -= dt) < 0) { G.visible = true; this.spat(q); } }
    else if (q.stav === 'kdveram') { ciel = q.x < 0 ? Math.PI / 2 : -Math.PI / 2; if (vSt && v < 0.05) { if ((q.t = (q.t ?? 1.5 + R() * 4) - dt) < 0) { q.koniec = 1; if (R() < 0.75) this.vystupili.push({ k: q.k, t: this.t + 4 + R() * 9 }); return; } } else if (this.t > q.do) this.spat(q); } // vlak nezastavil, sadne si späť
    if (!G.visible) return; if (q.a === null) q.a = ciel ?? 0; let d = (ciel ?? q.a) - q.a; while (d > Math.PI) d -= 6.283185; while (d < -Math.PI) d += 6.283185; q.a += d * Math.min(1, dt * 7); q.w += (ide - q.w) * Math.min(1, dt * 7); q.f += dt * 5.6 * ide; G.position.set(q.x, q.y, q.z); G.rotation.set(Math.max(-0.16, Math.min(0.16, this.a * 0.09)), q.a, 0, 'XYZ'); G.userData.hyb(q.f, q.w, this.t);
  }
  /** kláves L: osloví najbližšieho cestujúceho; volne = vzdialenosť voľného sedadla, to má prednosť, keď je bližšie */
  oslov(volne = 9) {
    if (!this.W || !this.K || !this.M) return false; const { x, z } = this.K; let n = null, m = Math.min(1.35, volne); for (const q of this.L) { const d = Math.hypot(q.x - x, q.z - z); if (q.p.G.visible && d < m) { m = d; n = q.stav; } } for (const k of this.sediaci()) { const s = this.lu.sedia[k], d = Math.hypot(s.x - x, s.z - z) + ((this.K.C && 'vys' in this.K.C && Math.abs(s.y - this.K.C.vys) > 0.6) || (this.K.v && this.K.v.t.m.podlaha && Math.abs(s.y - (this.K.V.vys ?? s.y)) > 0.6) ? 9 : 0); if (d < m) { m = d; n = 'sedi'; } } if (!n) return false; this.povedz(this.veta(n)); return true;
  }
  veta(n) {
    const C = this.ciel, e = this.h.esc, h = this.h.hod(), poz = h < 9 ? 'Dobré ráno' : h > 18 ? 'Dobrý večer' : 'Dobrý deň'; if (n === 'kdveram') return C ? `Vystupujem v stanici ${e(C.nazov)}. Pustíte ma, prosím?` : 'Vystupujem na najbližšej.'; if (n === 'prechadzka' || n === 'sadnut') return vyber(['Prepáčte, len prejdem.', 'Idem si pretiahnuť nohy.', 'Hľadám si miesto.']);
    const L = [`${poz}. Cestujem domov za rodinou.`, 'Rád sa pozerám z okna, tá krajina je nádherná.', 'Vlakom chodím do práce každý deň.', 'Dnes je tu celkom pokoj, dá sa aj čítať.']; if (!this.K.host) L.push('Vy ste rušňovodič? A kto teraz riadi?'); if (C) { L.push(`Ďalšia stanica je ${e(C.nazov)}, však?`); if (C.mesk > 2) L.push(`Meškáme už ${C.mesk} min. Dúfam, že stihnem prípoj.`, `Meškáme už ${C.mesk} min. Dúfam, že stihnem prípoj.`); else if (C.mesk !== null) L.push('Ideme načas, to sa mi páči.'); }
    if (this.h.prsi()) L.push('V takom daždi som rád, že nešoférujem.'); if (this.v * 3.6 > 110) L.push('To ale letíme!'); if (this.v < 0.05 && !(C && C.vStanici)) L.push('Neviete, prečo stojíme?'); let t; do t = R() * L.length | 0; while (L.length > 1 && L[t] === this.posl); return (this.posl = L[t]);
  }
}
