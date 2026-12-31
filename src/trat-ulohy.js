// Úlohy priamo na trati: spadnutý strom, ručne riadené priecestie a pomalá jazda pri výluke. Miesto si vyberú na ceste vlaku, postavia scénu a sledujú, čo rušňovodič robí.
// Ponuku, panel, odmenu a krok misie rieši src/udalosti.js (záznamy s poľom scena). Pracovníkov a pílenie stromu požičiava src/praca.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Clen, POZY } from './clen.js';
import { Praca } from './praca.js';
import { textMat } from './world.js';
import { prilba } from './cata-trat.js';
import { FARBY } from './zver.js';
import { CATA_SAMA, CATA_DO } from './chyby.js';

/** rýchlosti v km/h, dĺžka pomalej jazdy v metroch, sekundy pílenia a zastavovania áut */
export const PJ = 30, PJ_DLZKA = 700, CEZ = 20, PILENIE = 45, AUTA_STOJA = 9, ODPRATANIE = 45, KONTROLA = 35;
const MEDVED = 60; // koľko metrov kráča medveď po koľaji
const UJDENY = 'u1'; // id ujdeného rušňa medzi odstavenými vozňami (src/spriahlo.js)
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), m0 = (d) => Math.max(0, Math.round(d / 10) * 10);
/** ľavá ruka hore = červená zástavka, pravá hore = zelená */
POZY.stojka = (G) => { G.children[4].rotation.set(2.75, 0, -0.15); G.children[5].rotation.set(0.1, 0, 0.1); };
POZY.volnotrat = (G, t) => { G.children[4].rotation.set(0.1, 0, -0.1); G.children[5].rotation.set(1.5 + Math.sin(t * 3) * 0.9, 0, 0.25); };
const zastavka = (c) => (b) => b.rod([0, -0.5, 0], [0, -1.05, -0.12], 0.012, 0xb58a55, 6).box(0.0, -0.92, -0.26, 0.012, 0.3, 0.34, c);

/** čata pracuje priamo na koľaji alebo nad ňou, vlak pred ňou zastaví a počká; typ = práca v src/praca.js, svah = padá zo svahu */
const CATY = {
  strom: { typ: 'strom', t: PILENIE, kto: 'Vedúci čaty', r: 'Vidíme vás, stojte. Strom rozpílime a odtiahneme.', praca: 'Čata píli strom. Stoj, kým ho neodtiahnu.', pred: 'stromom', este: 'strom je ešte na koľaji', zle: 'Nezastavil si včas a rušeň odhodil korunu stromu. Trať je voľná, ale čelo rušňa treba pri najbližšej prehliadke skontrolovať.', naraz: 1 },
  lavina: { typ: 'sneh', t: ODPRATANIE, svah: 1, kto: 'Vedúci čaty', r: 'Vidíme vás, stojte. Sneh odhádžeme a skontrolujeme svah.', praca: 'Čata odhadzuje sneh. Stoj, kým koľaj nebude voľná.', pred: 'lavínou', este: 'sneh je ešte na koľaji', zle: 'Nezastavil si včas a rušeň vošiel do snehu. Nikomu sa nič nestalo, ale čelo rušňa treba skontrolovať.', naraz: 1 },
  kamene: { typ: 'kamene', t: ODPRATANIE, svah: 1, kto: 'Vedúci čaty', r: 'Vidíme vás, stojte. Kamene odvalíme a prezrieme koľajnice.', praca: 'Čata odvaľuje kamene. Stoj, kým koľaj nebude voľná.', pred: 'kameňmi', este: 'kamene sú ešte na koľaji', zle: 'Nezastavil si včas a rušeň narazil do kameňov. Nikomu sa nič nestalo, ale podvozok treba skontrolovať.', naraz: 1 },
  uzovka: { typ: 'trolej', t: ODPRATANIE, trolej: 1, kto: 'Vedúci čaty', r: 'Vidíme vás, stojte. Napätie je vypnuté, ideme na rebrík.', praca: 'Čata opravuje trolej. Stoj, kým nezapnú napätie.', pred: 'opravou troleja', este: 'čata je ešte na rebríku', zle: 'Nezastavil si včas a čata musela z rebríka. Opravu dokončí iný vlak.' },
};
export const STOJKY = Object.keys(CATY);
export const kamen = (i) => { const g = new THREE.IcosahedronGeometry(1, 1), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const x = P.getX(k), y = P.getY(k), z = P.getZ(k), f = 0.82 + 0.3 * Math.abs(Math.sin(x * 5.1 + i) * Math.cos(z * 4.3 + y * 3.7 + i * 2)); P.setXYZ(k, x * f, y * f * 0.8, z * f); } g.computeVertexNormals(); return g; };

export class TratUlohy {
  /** h = { S, I, scene, net, world, land, cars, ces, snd, center, celo(smer), stanice(), huka(), radio(kto, text), dlzka() = metre od čela po koniec vlaku, praca = h pre Praca } */
  constructor(h) { this.h = h; this.T = 0; this.s = null; }
  /** ujdený rušeň odchádza a je ešte blízko, vlak má počkať */
  get odchod() { const s = this.s; return !!(s && s.k === 'utek' && s.vys && s.vys.ok && s.o && !(s.nask > 400)); }
  get je() { return !!this.s; }
  zrus() { const s = this.s; if (!s) return; this.s = null; if (s.M) this.h.zver.navyse = []; if (s.g) s.g.rucne = 0; for (const c of s.C || []) c.zahod(); if (s.P) s.P.skry(); if (s.o) this.h.spr().zmaz(UJDENY); if (s.G) { this.h.scene.remove(s.G); s.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (s.sneh && o.material) o.material.dispose(); if (o.userData.tab) { o.material.map.dispose(); o.material.dispose(); } }); } }
  /** bod na ceste vlaku vo vzdialenosti r: { e, s, sm, a, y } */
  bod(r) { if (r > this.kon) return null; /* miesto až za cieľom misie */ const q = (this.h.I.path || []).find((x) => r >= x.d0 && r < x.d0 + x.len); if (!q) return null; const s = q.from + q.sign * (r - q.d0), { net } = this.h; return { e: q.e, s, sm: q.sign, a: net.at(q.e, s, {}), y: net.y(q.e, s) }; }
  /** voľná trať mimo tunela, mosta, priecestia a stanice */
  volne(b, st = 450) { const { net, world, stanice } = this.h, E = net.edges[b.e], v = (l, m) => (l || []).some((x) => b.s > x[0] - m && b.s < x[1] + m); return !(b.s < 25 || b.s > E.len - 25 || v(E.tu, 90) || v(E.br, 50) || world.crossings.some((x) => Math.hypot(x.x - b.a.x, x.z - b.a.z) < 80) || (st && stanice().some((x) => Math.hypot(x.x - b.a.x, x.z - b.a.z) < st))); }
  /** koľko dospelých stromov stojí 4 až 16 m od koľaje */
  stromy(b) { const { land } = this.h; let n = 0; if (land && land.ch) for (const c of land.ch.values()) for (const t of c.trees || []) if (Math.abs(t[0] - b.a.x) < 16 && Math.abs(t[2] - b.a.z) < 16 && t[4] > 0.6 && Math.hypot(t[0] - b.a.x, t[2] - b.a.z) > 4) n++; return n; }
  get brzdna() { const v = Math.abs(this.h.S.v); return Math.max(850, v * v / 0.7 + 450); }

  /** postaví úlohu na trati pred vlakom; krok = úloha je krok misie; kto = kto v nej pracuje namiesto pracovníka; vráti vzdialenosť v metroch alebo 0, keď tu nie je kde */
  zacni(k, krok, kto = '') { if (this.s) { if (!this.s.po || this.s.d > 0) return 0; this.zrus(); } this.kon = this.h.koniec ? this.h.koniec() - 150 : Infinity; const s = this['z_' + k] ? this['z_' + k](krok) : null; if (!s) return 0; Object.assign(s, { k, kto, D: this.h.S.dist, bolo: 0, vmax: 0, huk: 0, cas: 0, zle: 0, faza: 'cesta', vys: null, txt: '' }); this.s = s; return s.d; }
  z_strom(krok) {
    let naj = null; for (let r = this.brzdna; r < this.brzdna + 1500; r += 60) { const b = this.bod(r); if (!b) break; if (!this.volne(b)) continue; const n = this.stromy(b); if (n && (!naj || n > naj.n)) naj = { ...b, n, d: r }; if (n > 5) break; if (!n && krok && !naj) naj = { ...b, n: 0, d: r }; } if (!naj) return null; // na poli strom na trať nepadne
    const P = this.praca(), p = { typ: 'strom', m: { e: naj.e, s: naj.s, d: naj.sm }, g: 0, t: PILENIE }; return { ...naj, P, p };
  }
  z_priecestie() {
    const { I, cars } = this.h, od = this.brzdna; let n = null; for (const q of I.path || []) { if (q.d0 > 2600) break; for (const g of cars.groups) if (g.bar) for (const m of g.m) if (m.e === q.e) { const d = q.d0 + (m.s - q.from) * q.sign; if (d > od && d < q.d0 + q.len && d < Math.min(2600, this.kon) && (!n || d < n.d)) n = { g, e: m.e, s: m.s, sm: q.sign, d }; } } if (!n) return null;
    const { net } = this.h, a = net.at(n.e, n.s, {}); n.g.rucne = 1; return { ...n, a, y: net.y(n.e, n.s), C: [] };
  }
  z_vyluka() {
    for (let r = this.brzdna; r < this.brzdna + 1400; r += 100) { const V = [0, 0.25, 0.5, 0.75, 1].map((k) => this.bod(r + k * PJ_DLZKA)); if (V.some((b) => !b)) return null; const st = V.map((b) => this.h.stanice().some((x) => Math.hypot(x.x - b.a.x, x.z - b.a.z) < 400)); if (st.some(Boolean) || !this.volne(V[0], 0) || !this.volne(V[4], 0)) continue; const c = V.slice(1, 4).find((b) => this.volne(b, 0)); if (!c) continue; if (this.h.net.limit(V[0].e, V[0].s) <= PJ + 5) continue; const z = r > 1300 ? this.bod(r - 700) : null; return { ...V[0], d: r, kon: V[4], z, P: this.praca(), p: { typ: 'podval', m: { e: c.e, s: c.s, d: c.sm }, g: 0 } }; } return null;
  }
  praca() { return new Praca({ h: this.h.praca(), st: this.h.stanice(), duchovia: new Map(), cp: null, radio() {}, cpPanel() {} }); }

  /** vzdialenosť čela vlaku od miesta úlohy, za ním záporná; null = vlak odbočil inam */
  kolko(s) {
    const { net, celo, S } = this.h, dr = S.dist - s.D; s.D = S.dist; if (!s.bolo) for (const q of net.ahead(celo(1).l, 1, 4200)) { const d = (s.s - q.from) * q.sign; if (q.e === s.e && d >= 0 && d <= q.len + 0.01) { s.mimo = 0; return q.d0 + d; } }
    if (!s.bolo && s.d > 70) return (s.mimo = (s.mimo || 0) + 1) > 8 ? null : s.d; s.bolo = 1; return s.d - dr;
  }
  /** obmedzenie rýchlosti výluky: { v, d } = o koľko metrov začne, 0 = už platí; platí, kým ho neprejde celý vlak */
  limit() { const s = this.s; return s && s.k === 'vyluka' && s.d > -(PJ_DLZKA + this.h.dlzka()) ? { v: PJ, d: Math.max(0, s.d) } : null; }
  /** uzavrie úlohu: ok = podarila sa; text pri neúspechu */
  hotovo(ok, text) { const s = this.s; if (s.vys) return; s.vys = { ok, text }; s.po = 1; }

  krok(dt) {
    this.T += dt; const s = this.s, { S } = this.h; if (!s) return; if (!S.run || S.sleduj || S.havaria || !this.h.net.edges[s.e]) return this.zrus(); const v = Math.abs(S.v), pr = s.d, d = this.kolko(s); if (d === null) { s.prec = 1; return this.zrus(); } s.d = d; if (this.h.huka() && d > 0 && d < 400) s.huk = 1; s.stal = v < 0.05 && d > 0 && d < CATA_DO ? (s.stal || 0) + dt : 0; s.sama = s.stal > CATA_SAMA; /* kto dlho stojí ďaleko, na toho čata nečaká */ this['k_' + s.k](s, dt, v, d, pr); if (this.s !== s) return;
    const D = Math.hypot(s.a.x - this.h.center.x, s.a.z - this.h.center.z); if (s.po && s.d < -(PJ_DLZKA + this.h.dlzka()) - 100 && D > 700) return this.zrus(); if (D > 6000) return this.zrus(); if (D < 1300 && !s.je) { s.je = 1; this['s_' + s.k](s); }
    if (s.P && s.je) { s.P.d = d; s.P.kresli(s.p); } if (s.C && D < 420) for (const c of s.C) c.krok(dt, this.T);
  }
  // ------------------------------------------------------------ spadnutý strom
  s_strom() {}
  k_strom(s, dt, v, d) {
    const c = CATY[s.k]; if (s.vys) return; if (d < 3 && v > 0.3) { s.p.g = c.t; if (c.naraz) this.h.snd.hit(0.7, 70); return this.hotovo(false, c.zle); }
    if (s.faza === 'cesta') { if (v < 0.05 && (d < 180 || s.sama)) { s.faza = 'praca'; s.txt = c.praca; this.h.radio(c.kto, c.r); } else s.txt = v < 0.05 ? 'Popojdi bližšie, čata ťa odtiaľto nevidí.' : d < 180 ? `Zastav pred ${c.pred}.` : `Spomaľ a zastav pred ${c.pred}, najviac 180 m.`; }
    else { if (v < 0.05) s.p.g = Math.min(this.h.pomoc2 && this.h.pomoc2() ? c.t * 0.97 : c.t /* druhý hráč ešte pomáha pri koľaji, src/pomoc.js */, s.p.g + dt); s.txt = v < 0.05 ? c.praca : `Zastav, ${c.este}.`; s.pod = s.p.g / c.t; if (s.p.g >= c.t) this.hotovo(true); }
  }
  // ------------------------------------------------------------ lavína, kamene, oprava troleja
  /** o koľko metrov je svah vedľa koľaje vyššie, a na ktorej strane */
  svah(b) { const { land } = this.h; let n = { h: 0, k: 1 }; for (const k of [1, -1]) for (const o of [14, 24]) { const h = land.y(b.a.x - b.a.tz * o * k, b.a.z + b.a.tx * o * k, null); if (h !== null && h - b.y > n.h) n = { h: h - b.y, k }; } return n; }
  cata(k) {
    const c = CATY[k]; let naj = null; for (let r = this.brzdna; r < this.brzdna + 1500; r += 60) { const b = this.bod(r); if (!b) break; if (!this.volne(b)) continue; if (c.trolej) { if (!this.h.net.edges[b.e].el) continue; naj = { ...b, d: r }; break; } const w = this.svah(b); if (w.h > 2.5 && (!naj || w.h > naj.w.h)) naj = { ...b, w, d: r }; if (w.h > 9) break; } if (!naj) return null; // na rovine zo svahu nič nespadne
    return { ...naj, P: this.praca(), p: { typ: c.typ, m: { e: naj.e, s: naj.s, d: naj.sm }, g: 0, t: c.t } };
  }
  z_lavina() { return this.cata('lavina'); } z_kamene() { return this.cata('kamene'); } z_uzovka() { return this.cata('uzovka'); }
  s_uzovka() {} s_kamene(s) { this.kopa(s); } s_lavina(s) { this.kopa(s); }
  /** hromada na koľaji: kamene čata odvalí po jednom, sneh ubúda od rušňa, vedľa trate ostane */
  kopa(s) {
    const G = (s.G = new THREE.Group()), k = s.w.k; G.position.set(s.a.x, s.y, s.a.z); s.K = []; const os = (u, o) => [s.a.tx * u - s.a.tz * o * k, s.a.tz * u + s.a.tx * o * k];
    if (s.k === 'kamene') for (let i = 0; i < 13; i++) { const r = 0.22 + ((i * 7) % 5) * 0.11, u = ((i * 37) % 60) / 10 - 3, o = ((i * 23) % 40) / 10 - 1.7, b = new Builder(); b.geo(kamen(i), [0x7d7a72, 0x8b877d, 0x6d6a64, 0x918a7c][i % 4]); const m = new THREE.Mesh(b.build(), mat), q = os(u, o), c = os(u * 1.1, o > 0 ? 4.2 + (i % 3) * 0.5 : 3.6 + (i % 4) * 0.4); m.scale.setScalar(r); m.rotation.set(i, i * 2.3, i * 0.7); m.castShadow = m.receiveShadow = true; m.position.set(q[0], r * 0.55, q[1]); G.add(m); s.K.push({ m, z: m.position.clone(), do: new THREE.Vector3(c[0], -0.35 + r * 0.3, c[1]) }); }
    else { const geo = new THREE.PlaneGeometry(14, 13, 30, 28), A = geo.attributes.position, Z = []; geo.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(A.count * 3).fill(1).map((q, i) => [0.9, 0.94, 0.98][i % 3]), 3)); // jazyk snehu: od svahu vysoký, na druhej strane trate sa stráca
      for (let i = 0; i < A.count; i++) { const u = A.getX(i), o = A.getY(i) + 2.4, okr = Math.max(0, 1 - (u / 6.6) ** 2) * Math.max(0, Math.min(1, (o + 3.6 + Math.sin(u * 1.3) * 0.5) / 2.4)) * Math.max(0, Math.min(1, (8.9 - o) / 3)), y = okr * (1.05 + Math.max(0, o) * 0.17 + Math.sin(u * 1.9 + o) * 0.16 + Math.sin(o * 2.3 - u * 0.8) * 0.13 + Math.sin(u * 4.7 + o * 3.9) * 0.05), q = os(u, o); Z.push([u, o, y]); A.setXYZ(i, q[0], y - 0.3, q[1]); }
      { const ix = [...geo.index.array], N = []; for (let i = 0; i < ix.length; i += 3) if (Z[ix[i]][2] + Z[ix[i + 1]][2] + Z[ix[i + 2]][2] > 0.02) N.push(ix[i], ix[i + 1], ix[i + 2]); geo.setIndex(N); } const mm = new THREE.Mesh(geo, mat.clone()); mm.material.side = THREE.DoubleSide; mm.castShadow = mm.receiveShadow = true; geo.computeVertexNormals(); G.add(mm); s.sneh = { A, Z, geo, p: 0 }; }
    this.h.scene.add(G);
  }
  kopaKrok(s) {
    const n = s.K.length, p = s.p.g / s.p.t, w = s.sneh;
    if (w && Math.abs(p - w.p) > 0.015) { w.p = p; w.Z.forEach(([u, o, y], i) => { const c = o > 2.7 ? 0 : Math.max(0, Math.min(1, p * 1.5 - (u + 7) / 28 - (o + 4) / 60)); w.A.setY(i, y * (1 - c) - 0.3 - c * 0.2); }); w.A.needsUpdate = true; w.geo.computeVertexNormals(); }
    s.K.forEach((q, i) => { const c = Math.max(0, Math.min(1, p * (n + 2) - i)), e = c * c * (3 - 2 * c); q.m.position.lerpVectors(q.z, q.do, e); q.m.position.y += Math.sin(e * Math.PI) * 0.5; });
  }
  k_lavina(s, dt, v, d) { this.k_strom(s, dt, v, d); if (s.K) this.kopaKrok(s); } k_kamene(s, dt, v, d) { this.k_lavina(s, dt, v, d); } k_uzovka(s, dt, v, d) { this.k_strom(s, dt, v, d); }
  // ------------------------------------------------------------ človek v koľajisku: vždy odíde živý a zdravý
  z_clovek() { for (let r = this.brzdna + 100; r < this.brzdna + 1300; r += 60) { const b = this.bod(r); if (!b) return null; if (this.volne(b, 350)) return { ...b, d: r, C: [], sam: Math.random() < 0.5 }; } return null; }
  civil(s, o, x, z) { const { ces, scene, net } = this.h, c = new Clen({ scene, ces: { zem: (X, Z) => (net.near(X, Z, 3) < 1.7 ? s.y - 0.1 : ces.zem(X, Z, s.y)) } }, mat, { ciapka: 0, uniforma: 0, ...o }); c.na(x, z, s.y); s.C.push(c); return c; }
  /** bod vedľa koľaje: u = pozdĺž smeru jazdy, o = od osi na voľnejšiu stranu */
  vedla(s, u, o) { const { net } = this.h, a = s.a; if (!s.bok) { const f = (k) => net.near(a.x - a.tz * 4.2 * k, a.z + a.tx * 4.2 * k, 9, s.e); s.bok = f(1) >= f(-1) ? 1 : -1; } return [a.x + a.tx * s.sm * u - a.tz * o * s.bok, a.z + a.tz * s.sm * u + a.tx * o * s.bok]; }
  s_clovek(s) { const c = (s.on = this.civil(s, { hore: 0x7a3b2e, dole: 0x2c3a52 }, ...this.vedla(s, 0, 0.2))); c.cakaj(1e6, 'volny', Math.atan2(s.a.tx * s.sm, s.a.tz * s.sm)); /* k vlaku stojí chrbtom */ c.a = c.U[0].a; }
  odskoc(s, text) { if (s.on) s.on.zrus().chod(...this.vedla(s, 1, 4.6), 5).cakaj(1e6, 'volny'); this.hotovo(false, text); }
  k_clovek(s, dt, v, d) {
    if (s.vys) return; if (v > 0.5 && d < Math.max(35, v * 3.4)) return this.odskoc(s, 'Nezastavil si včas. Muž odskočil sám a je v poriadku, hliadka ho pri trati nájde bez teba.');
    if (s.faza === 'cesta') { if (v < 0.05 && (d < 250 || s.sama)) { s.faza = 'caka'; this.h.radio('Dispečer', s.sam ? 'Rozumiem, stojíte. Hliadku posielam, zatiaľ naňho zatrúbte.' : 'Rozumiem, stojíte. Hliadka je pri trati, zatrúbte, nech o vás muž vie.'); } s.txt = v < 0.05 ? 'Popojdi bližšie, najviac 250 m od neho.' : s.huk ? 'Zastav aspoň 40 m pred ním.' : 'Zatrúb a zastav aspoň 40 m pred ním.'; if (s.faza === 'cesta') return; }
    if (!s.huk && !s.sama) { s.txt = 'Zatrúb, muž o vlaku nevie.'; return; } const T = s.sam ? 13 : 27; if (v < 0.05) s.cas += dt; s.pod = s.cas / T; s.txt = v < 0.05 ? (s.sam ? 'Stoj, muž odchádza z koľaje.' : 'Stoj, hliadka vedie muža z koľaje.') : 'Zastav, muž je ešte pri koľaji.';
    if (s.on && !s.ide && s.cas > (s.sam ? 2 : 14)) { s.ide = 1; const c = s.on, P = s.H || []; c.zrus().chod(...this.vedla(s, 1.5, 4.4), 1.5); if (s.sam) c.cakaj(2.5, 'mava', Math.atan2(s.a.tx * s.sm, s.a.tz * s.sm)); c.chod(...this.vedla(s, 9, 11), 1.4).cakaj(1e6); P.forEach((q, i) => q.zrus().cakaj(0.4).chod(...this.vedla(s, i ? 0.4 : 2.6, 4.2), 1.5).chod(...this.vedla(s, i ? 7.8 : 10.2, i ? 10.4 : 11.4), 1.4).cakaj(1e6, 'straz')); }
    if (!s.sam && !s.H && s.on && s.cas > 1) s.H = [0, 1].map((i) => { const c = this.civil(s, { hore: 0x16181b, dole: 0x1d2a22, ciapka: 0x141518 }, ...this.vedla(s, 10 + i, 14)); return c.chod(...this.vedla(s, i ? -0.9 : 1.1, 1), 1.7).cakaj(1e6, i ? 'zapisuje' : 'volny'); });
    if (s.cas >= T) this.hotovo(true);
  }
  // ------------------------------------------------------------ medveď na koľaji: kráča pred vlakom, zatrúbenie ho odplaší, nikdy sa mu nič nestane
  z_medved() { for (let r = this.brzdna + 100; r < this.brzdna + 1500; r += 60) { const b = this.bod(r), c = b && this.bod(r + MEDVED); if (!b) return null; if (c && c.e === b.e && this.volne(b, 350)) return { ...b, d: r, w: 0, f: 0, M: null }; } return null; }
  s_medved(s) { s.M = { k: 'medved', d: 'medved', i: 0, h: 7, s: 0.4, n: 0.4, p: 0, m: 1, par: 0, c1: FARBY.medved[0][0], c2: FARBY.medved[0][1], f: 0, w: 1, hl: 0.1, b: 0, g: 0, t: 0, sf: 0, sb: 0, st: 0, o: 0 }; }
  /** poloha: w metrov po koľaji od začiatku, o metrov do strany */
  medvedPoz(s, dt, vp) {
    const M = s.M, { net, zver, ces } = this.h; if (!M) return; const a = net.at(s.e, s.s + s.sm * s.w, {}), x = a.x - a.tz * M.o * (s.bok || 1), z = a.z + a.tx * M.o * (s.bok || 1), y = net.y(s.e, s.s + s.sm * s.w), dx = M.x === undefined ? a.tx * s.sm : x - M.x, dz = M.x === undefined ? a.tz * s.sm : z - M.z;
    if (vp > 0 && Math.hypot(dx, dz) > 1e-4) { const k = Math.atan2(-dx, -dz), q = Math.atan2(Math.sin(k - (M.a ?? k)), Math.cos(k - (M.a ?? k))); M.a = (M.a ?? k) + q * Math.min(1, dt * 5); } M.a ??= Math.atan2(-a.tx * s.sm, -a.tz * s.sm); M.x = x; M.z = z; M.y = Math.abs(M.o) < 2 ? y - 0.12 : ces.zem(x, z, y - 0.4); M.f += vp * dt / 3.5 * 6.2832; M.w = vp > 0 ? 1 : 0; M.st = vp > 3 ? 1 : 0; zver.navyse = [M];
  }
  k_medved(s, dt, v, d) {
    const D = d + s.w, M = s.M; if (!s.bok) this.vedla(s, 0, 1); if (M && !s.prc) { const ute = s.utek && (s.tu = (s.tu || 0) + dt) > 1.2, vp = ute ? 7 : s.utek || d > 1200 ? 0 : s.w < MEDVED - 5 ? 1.1 : 0; const pri = ute && M.o > 2 && M.vx !== undefined && this.h.vlaky && this.h.vlaky.cesta(M.x, M.y, M.z, M.vx, M.vz, 3, 1) < Infinity; /* na vedľajšej koľaji ide vlak, počká */ const x0 = M.x, z0 = M.z; if (pri) ; else if (ute) M.o += vp * dt; else s.w += vp * dt; this.medvedPoz(s, dt, pri ? 0 : vp); if (ute && !pri && x0 !== undefined) { const l = Math.hypot(M.x - x0, M.z - z0); if (l > 1e-3) { M.vx = (M.x - x0) / l; M.vz = (M.z - z0) / l; } } if (M.o > 45) { s.prc = 1; this.h.zver.navyse = []; } }
    if (s.vys) return; if (v > 0.5 && D < Math.max(30, v * 3)) { s.utek = 1; s.tu = 9; return this.hotovo(false, 'Nezabrzdil si včas. Medveď odskočil do lesa sám a nič mu nie je, ochranári ho pozrú bez teba.'); }
    if (s.huk && !s.utek && M && D < 400) { s.utek = 1; this.h.snd.beep(700, 0.05); }
    if (s.faza === 'cesta') { if (v < 0.05 && (D < 300 || s.sama)) { s.faza = 'caka'; this.h.radio('Ochranár', 'Vidíte ho? Stojte, kým nezájde do lesa, a povedzte nám, ktorým smerom šiel.'); } else { s.txt = v < 0.05 ? 'Popojdi bližšie, najviac 300 m od medveďa.' : s.huk ? 'Zastav aspoň 40 m pred medveďom.' : 'Zatrúb a zastav aspoň 40 m pred medveďom.'; return; } }
    if (!s.huk && !s.sama) { s.txt = 'Zatrúb, medveď si vlak nevšíma.'; return; } s.utek = 1; if (v < 0.05) s.cas += dt; s.pod = s.cas / 18; s.txt = v < 0.05 ? (s.prc ? 'Hlásiš ochranárom, kam medveď odišiel. Stoj.' : 'Stoj, medveď odchádza do lesa.') : 'Zastav, medveď je ešte pri koľaji.'; if (s.cas >= 18) this.hotovo(true);
  }
  // ------------------------------------------------------------ rušeň, ktorý ušiel: stojí na koľaji pred hráčom, posunovač ho zaistí a odvezie ďalej
  z_utek() { const spr = this.h.spr(); for (let r = this.brzdna; r < this.brzdna + 1500; r += 60) { const b = this.bod(r); if (!b) return null; if (!this.volne(b) || !this.bod(r + 40) || this.bod(r + 40).e !== b.e) continue; const L = ['R742', 'R754', 'R721'].filter((k) => spr.h.zname(k)); return L.length ? { ...b, d: r, C: [], typ: L[Math.random() * L.length | 0], kontr: 0 } : null; } return null; }
  s_utek(s) { const spr = this.h.spr(); s.o = spr.postav(UJDENY, { voz: [s.typ], nl: '', P: [[s.e, s.sm]], e: s.e, s: s.s + s.sm * 14, d: s.sm }, '') ? spr.M.get(UJDENY) : null; if (!s.o) return void (s.nejde = 1); const c = this.civil(s, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: 0xc4231d }, ...this.vedla(s, 5, 2.4)); c.cakaj(1e6, 'klaci', Math.atan2(s.a.tz * -s.bok, -s.a.tx * -s.bok)); s.on = c; }
  k_utek(s, dt, v, d) {
    const spr = this.h.spr(), { net, center } = this.h; if (s.o && s.o.gen !== net.gen) { const j = spr.zapis(s.o); s.o = spr.postav(UJDENY, j, '') ? spr.M.get(UJDENY) : null; }
    if (s.vys) { if (!s.o || !s.vys.ok) return; if (s.on && !s.on.U.length) { s.on.zahod(); s.C.length = 0; s.on = null; } if ((s.poc = (s.poc || 0) + dt) < 7) return; s.ov = Math.min(Math.max(17, v + 5), (s.ov || 0) + 0.6 * dt); /* nikdy sa nenechá dobehnúť */ s.os = (s.os || 0) + s.ov * dt; const g = s.o.move(s.ov * dt, () => {}); s.o.pose(s.os, s.os / 0.5, s.ov); const p = s.o.voz[0].G.position; s.nask = Math.hypot(p.x - center.x, p.z - center.z); if ((g !== undefined && g < s.ov * dt * 0.4) || Math.hypot(p.x - center.x, p.z - center.z) > 1100) { spr.zmaz(UJDENY); s.o = null; } return; }
    if (d < -20) return this.hotovo(false, 'Prešiel si miesto bez zastavenia, rušeň zaistí posunovač bez teba.');
    if (s.je && !spr.M.has(UJDENY)) return this.hotovo(false, 'K rušňu sa nepodarilo dôjsť, čatu k nemu privezie iný vlak.');
    if (s.faza === 'cesta') { if (v < 0.05 && (d < 60 || s.sama)) { s.faza = 'praca'; this.h.radio('Posunovač', 'Mám ho. Zatiahnem ručnú brzdu a pozriem, prečo povolila.'); } s.txt = v < 0.05 ? 'Popojdi bližšie, najviac 60 m od rušňa.' : d < 350 ? 'Pomaly, najviac 20 km/h. Zastav 10 až 60 m pred rušňom.' : 'Pred tebou stojí ujdený rušeň. Spomaľ a zastav pred ním.'; if (s.faza === 'cesta') return; }
    if (v < 0.05) s.kontr += dt; s.pod = s.kontr / KONTROLA; s.txt = v < 0.05 ? 'Posunovač kontroluje brzdu. Stoj.' : 'Zastav, posunovač je pri rušni.'; if (s.kontr >= KONTROLA) { if (s.on) s.on.zrus().chod(...this.vedla(s, 9, 2.1), 1.4).zmiz(); this.hotovo(true); }
  }
  // ------------------------------------------------------------ ručne riadené priecestie
  s_priecestie(s) {
    const { ces, scene, net } = this.h, g = s.g, zem = (x, z) => (net.near(x, z, 3) < 1.7 ? s.y - 0.1 : ces.zem(x, z, s.y)), daj = (x, z, na) => { const c = new Clen({ scene, ces: { zem } }, mat, { hore: 0xff6a12, dole: 0x2c3a52, ciapka: 0, uniforma: 0 }, { doplnky: prilba(0xf4f4ee), nastroj: Object.assign(zastavka(0x1f9d4d), { lava: zastavka(0xd0231c) }) }); c.na(x, z, s.y); c.smer = Math.atan2(-(na[0] - x), -(na[1] - z)); c.cakaj(1e6, 'volny', c.smer); s.C.push(c); return c; };
    const tx = s.a.tx * s.sm, tz = s.a.tz * s.sm, u = -(g.w / 2 + 2.2), bok = [1, -1].map((k) => [s.a.x + tx * u - tz * 3.1 * k, s.a.z + tz * u + tx * 3.1 * k]).sort((p, q) => net.near(...q, 9, s.e) - net.near(...p, 9, s.e))[0]; daj(bok[0], bok[1], [bok[0] - tx * 50, bok[1] - tz * 50]);
    for (const k of [-1, 1]) { const o = (k < 0 ? g.a : g.b) + k * (g.off || 4.6), v = [-g.u[1], g.u[0]], w = -k * (g.w / 2 + 0.5); daj(g.x + g.u[0] * o + v[0] * w, g.z + g.u[1] * o + v[1] * w, [g.x + g.u[0] * (o + k * 40), g.z + g.u[1] * (o + k * 40)]); }
  }
  /** pracovník pri koľaji ukazuje vlaku, dvaja na ceste autám */
  poza(s, vlak, auta) { (s.C || []).forEach((c, i) => c.zrus().cakaj(1e6, i ? auta : vlak, c.smer)); }
  k_priecestie(s, dt, v, d) {
    const w = s.kto || 'pracovník', W = s.kto || 'Pracovník'; s.stoji = s.faza === 'auta' && v < 0.05 ? 1 : 0; const caka = s.kto ? this.h.pomoc && this.h.pomoc() : this.h.pomoc2 && this.h.pomoc2(); /* druhý hráč ešte autá nezastavil */
    if (!this.h.cars.groups.includes(s.g)) { const n = this.h.cars.groups.find((g) => g.m.some((m) => m.e === s.e && Math.abs(m.s - s.s) < 1)); if (n) { n.rucne = s.g.rucne; s.g = n; } } // priecestia sa po načítaní okolia skladajú nanovo
    if (s.vys) { if (d < -this.h.dlzka() - 12 && s.g.rucne === 2) { s.g.rucne = 1; this.poza(s, 'volny', 'volnotrat'); } if (d < -this.h.dlzka() - 250) s.g.rucne = 0; return; }
    if (d < 25 && d > -15) s.vmax = Math.max(s.vmax, v * 3.6); if (s.faza !== 'volno' && s.je && d < 420 && s.g.rucne === 1) { s.g.rucne = 2; this.poza(s, 'stojka', 'stojka'); }
    if (s.faza === 'cesta') { if (d < 4 && v > 0.3) { s.g.rucne = 2; return this.hotovo(false, `Prešiel si cez priecestie bez zastavenia. ${W} našťastie zastavil autá skôr.`); } if (v < 0.05 && (d < 150 || s.sama)) { s.faza = 'auta'; s.huk = 0; this.h.radio(s.kto || 'Pracovník na priecestí', 'Vidím vás, stojte. Zastavujem autá.'); } s.txt = v < 0.05 ? (d < 150 ? `Stoj, ${w} zastavuje autá.` : 'Popojdi bližšie k priecestiu.') : 'Závory nejdú. Zastav pred priecestím, najviac 150 m od neho.'; }
    else if (s.faza === 'auta') { if (v < 0.05) s.cas = Math.min(caka ? AUTA_STOJA * 0.97 : 1e9, s.cas + dt); s.pod = Math.min(1, s.cas / AUTA_STOJA); if (d < 4 && v > 0.3) return this.hotovo(false, `Vošiel si na priecestie skôr, než ti ${w} dal znamenie.`); s.txt = v < 0.05 ? `Stoj, ${w} zastavuje autá.` : 'Zastav, znamenie si ešte nedostal.'; if (s.cas >= AUTA_STOJA) { s.faza = 'volno'; s.pod = undefined; s.huk = 0; this.poza(s, 'volnotrat', 'stojka'); this.h.snd.beep(990, 0.2); this.h.radio(s.kto || 'Pracovník na priecestí', `Autá stoja, máte voľno. Zahúkajte a choďte najviac ${CEZ} km/h.`); } }
    else { s.txt = `${s.huk ? '' : 'Zahúkaj. '}Cez priecestie choď najviac ${CEZ} km/h.`; if (d < -15) { const r = s.vmax > CEZ + 4; this.hotovo(!r && !!s.huk, r ? `Cez priecestie si išiel ${Math.round(s.vmax)} km/h, dovolených bolo ${CEZ}.` : 'Prešiel si bez zahúkania. Ľudia pri ceste o vlaku nemuseli vedieť.'); } }
  }
  // ------------------------------------------------------------ výluka s pomalou jazdou
  s_vyluka(s) {
    const { ces } = this.h, G = (s.G = new THREE.Group()); for (const [b, t, bg, tvar] of [[s.z, String(PJ / 10), '#f4c61e', 3], [s, 'Z', '#f4c61e', 4], [s.kon, 'K', '#f4f4ee', 4]]) { if (!b) continue;
      const tx = b.a.tx * b.sm, tz = b.a.tz * b.sm, x = b.a.x - tz * 2.9, z = b.a.z + tx * 2.9, y = Math.max(b.y - 1.4, Math.min(b.y - 0.1, ces.zem(x, z, b.y))), q = new Builder(); q.rod([0, -0.3, 0], [0, 2.15, 0], 0.035, 0xd8d8d2, 8); const g = new THREE.Group(), o = new THREE.Mesh(q.build(), mat), M = textMat(t, { bg, fg: '#14171a', w: 256, h: 256, frame: tvar === 4 }); o.castShadow = true; M.side = THREE.DoubleSide;
      const T = new THREE.Mesh(tvar === 3 ? trojuholnik() : new THREE.PlaneGeometry(0.62, 0.62), M); T.userData.tab = 1; T.position.set(0, 2.05, 0.05); T.castShadow = true; g.add(o, T); g.position.set(x, y, z); g.rotation.y = Math.atan2(-tx, -tz); G.add(g); } this.h.scene.add(G);
  }
  k_vyluka(s, dt, v, d) {
    if (s.vys) return; const kon = PJ_DLZKA + this.h.dlzka(), kmh = v * 3.6; if (d > 0) { s.txt = kmh > PJ + 3 ? `Spomaľ na ${PJ} km/h, kým prídeš k návesti Z.` : 'Rýchlosť je v poriadku.'; return; }
    const zost = kon + d; s.pod = -d / kon; if (zost <= 0) return this.hotovo(true); if (kmh > PJ + 4) { s.zle += dt; if (s.zle > 6) return this.hotovo(false, `V pomalej jazde sa ide najviac ${PJ} km/h. Čata musela prácu prerušiť.`); } s.txt = kmh > PJ + 4 ? `Spomaľ na ${PJ} km/h!` : zost > this.h.dlzka() ? `Drž najviac ${PJ} km/h, ešte ${m0(zost)} m.` : `Čelo je už za návesťou K. Zrýchli, až keď prejde celý vlak, ešte ${m0(zost)} m.`;
  }
}
/** predzvesť pomalej jazdy: trojuholník hrotom dole */
function trojuholnik() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.48, 0.36, 0, 0, -0.46, 0, 0.48, 0.36, 0], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([-0.1, 0.95, 0.5, -0.1, 1.1, 0.95], 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 0, 1, 0, 0, 1, 0, 0, 1], 3)); return g; }
