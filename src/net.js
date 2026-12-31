// Koľajová sieť SR (assets/siet): načítava sa po štvorcoch 8 km okolo vlaku. Hrany, výhybky, pohyb po koľaji, cesta vpredu.
import { odomkniSiet, zamkniStanice } from './korytnicka.js';
import { nacitajOdhad, doplnOdhad } from './navestidla-odhad.js';
import { Mriezka } from './mriezka.js';
import TOCNE from '../assets/tocne.json';
import { pridajPripojky } from './pripojky.js';
import { AREALY, arealStanica } from './mondi.js';

/** most točne je koľaj s číslom TOC + poradie točne v assets/tocne.json; pri otáčaní sa mu menia súradnice a susedia */
export const TOC = 1000000, naTocni = (e) => e >= TOC && e < 2000000; // od 2 000 000 sú prípojky vlastných diep (src/pripojky.js)
/** konce koľají pri jame točne: nie je tam zarážadlo */
export const OKRAJ = new Set(TOCNE.flatMap((t) => t.k));

/** oblúk medzi bodmi siete: kde by sa koľaj zalomila o viac než pol stupňa, pribudnú body na hladkej krivke cez pôvodné body; rovné úseky a hroty úvratí ostanú */
/** poloha z údajov (stotisíciny dĺžky) v metroch hrany; s = dĺžky v hre, ud = dĺžky v mierke údajov */
const zUdajov = (v, s, ud) => { const n = s.length, len = s[n - 1]; if (!ud || v <= 0 || v >= 1e5) return v / 1e5 * len; const m = v / 1e5 * ud[n - 1]; let lo = 1, hi = n - 1; while (lo < hi) { const q = (lo + hi) >> 1; if (ud[q] < m) lo = q + 1; else hi = q; } return s[lo - 1] + (s[lo] - s[lo - 1]) * (m - ud[lo - 1]) / (ud[lo] - ud[lo - 1] || 1); };
const hladko = (P) => {
  const n = P.length; if (n < 3) return P; const l = [], u = [], z = [0], T = [], O = [P[0]]; for (let k = 1; k < n; k++) { l.push(Math.hypot(P[k][0] - P[k - 1][0], P[k][1] - P[k - 1][1])); u.push(Math.atan2(P[k][1] - P[k - 1][1], P[k][0] - P[k - 1][0])); }
  for (let k = 1; k < n - 1; k++) { const a = u[k] - u[k - 1], b = Math.atan2(Math.sin(a), Math.cos(a)); z.push(Math.abs(b) > 0.35 ? 0 : b); } z.push(0); // z = zlom v bode, T = smer dotyčnice v bode (kružnica cez tri body)
  T.push(u[0] - z[1] * l[0] / (l[0] + l[1]), u[n - 2] + z[n - 2] * l[n - 2] / (l[n - 2] + l[n - 3]));
  for (let k = 1; k < n; k++) {
    const L = l[k - 1], a = k === 1 ? T[0] : u[k - 1] - z[k - 1] * L / (L + l[k - 2]), b = k === n - 1 ? T[1] : u[k - 1] + z[k] * L / (L + l[k]), m = L < 1 ? 1 : Math.min(6, Math.ceil(Math.max(Math.abs(z[k - 1]), Math.abs(z[k])) / 0.0088)), A = P[k - 1], B = P[k];
    for (let q = 1; q < m; q++) { const t = q / m, r = 1 - t, h0 = r * r * (1 + 2 * t), h1 = t * r * r * L, h2 = t * t * (3 - 2 * t), h3 = -t * t * r * L; O.push([A[0] * h0 + Math.cos(a) * h1 + B[0] * h2 + Math.cos(b) * h3, A[1] * h0 + Math.sin(a) * h1 + B[1] * h2 + Math.sin(b) * h3]); } O.push(B);
  }
  return O;
};

/** podzemná banská železnica (tools/bana.py) leží pod mestom: jej štvorce a štvorce povrchu sa nikdy nenačítajú spolu, inak by si koľaje, stromy a domy navzájom prekážali */
export const podzemna = (st) => !!st && (st.rz || 1435) === 600;
const BANA = /^bana_/;

export class Net {
  constructor(index, base, ver) {
    index = odomkniSiet(index); this.idx = index; this.base = base; this.ver = ver || ''; this.cell = 40;
    this.stations = index.st.map((s) => ({ name: s[0], lon: s[1], lat: s[2], halt: !!s[3], rz: s[4] || 1435, x: 0, z: 0, on: [] }));
    zamkniStanice(this.stations, index.kor); for (const n in AREALY) this.stations[n] = arealStanica(n); /* areály závodov sú mimo poradia, prechod cez zoznam staníc ho nevidí */ this.clear();
  }

  clear() { this.priecestia = new Set(); /* koľaje s priecestím */ this.toc = new Map(); this.edges = []; this.list = []; this.links = new Map(); this.state = new Map(); this.onEdge = new Map(); this.grid = new Mriezka(); this.cells = new Map(); for (const s of this.stations) s.on = []; for (const n in AREALY) this.stations[n].on = []; }

  /** zapne miesto vykládky v areáli závodu (src/mondi.js) ako zastávku rozpisu; n = zoznam čísel, 0 = vypne */
  areal(...L) { const n = L.flat().filter(Boolean); this.are = n.length ? n : 0; this.arealNa(); }
  arealNa() {
    for (const n in AREALY) {
      const { e, s } = AREALY[n], L = (this.onEdge.get(e) || []).filter((o) => o.st !== +n), ano = !!this.are && this.are.includes(+n) && !!this.edges[e]; this.stations[n].on = ano ? [{ e, s }] : [];
      if (ano) L.push({ st: +n, s }); if (L.length) this.onEdge.set(e, L); else this.onEdge.delete(e);
    }
  }

  /** počiatok súradníc = začiatočná stanica, aby čísla ostali malé a presné */
  setOrigin(st) {
    this.clear(); this.podz = podzemna(st); const lat = st.lat / 1e7, r = Math.PI / 180;
    this.raw = { lat, lon: st.lon / 1e7, kx: 111412.88 * Math.cos(lat * r) - 93.5 * Math.cos(3 * lat * r), ky: 111132.95 - 559.85 * Math.cos(2 * lat * r), h0: 0 };
    for (const s of this.stations) { s.x = this.X(s.lon) + (podzemna(s) === this.podz ? 0 : 1e7); s.z = this.Z(s.lat); } // stanica na povrchu nesmie byť „najbližšia“ vlaku v bani a naopak
    for (const n in AREALY) { const A = this.stations[n]; A.x = this.X(A.lon) + (this.podz ? 1e7 : 0); A.z = this.Z(A.lat); } this.gen = (this.gen || 0) + 1;
  }
  X(lon) { return (lon / 1e7 - this.raw.lon) * this.raw.kx; }
  Z(lat) { return -(lat / 1e7 - this.raw.lat) * this.raw.ky; }
  pts(p) { const o = []; let a = 0, b = 0; for (let k = 0; k < p.length; k += 2) { a += p[k]; b += p[k + 1]; o.push([this.X(a), this.Z(b)]); } return o; }

  /** stiahne chýbajúce štvorce do vzdialenosti R; vráti prísľub, onAdd dostane každý nový kus */
  load(x, z, R, onAdd) {
    const gen = this.gen, jobs = [];
    for (const [nm, lon, lat] of this.idx.c) {
      if (BANA.test(nm) !== !!this.podz) continue;
      const d = Math.max(Math.abs(this.X(lon) - x), Math.abs(this.Z(lat) - z)); if (d > R + this.idx.cs / 2) continue;
      if (!this.cells.has(nm)) { const c = { ok: 0 }; this.cells.set(nm, c); c.p = fetch(this.base + nm + '.json' + this.ver).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return Promise.all([r.json(), nacitajOdhad(this.base, this.ver)]); }).then(([d, o]) => { if (gen !== this.gen) return; doplnOdhad(d, o); if (d.pl) d.pl = d.pl.filter((p) => this.stations[p.s]); c.ok = 1; onAdd(this.add(d), d); }).catch(() => { if (gen === this.gen) { c.ok = -1; setTimeout(() => { if (gen === this.gen) this.cells.delete(nm); }, 5000); } }); }
      if (!this.cells.get(nm).ok) jobs.push(this.cells.get(nm).p);
    }
    return Promise.all(jobs);
  }

  /** sú načítané všetky koľaje do r metrov od miesta? */
  nacitane(x, z, r = 4000) { if (!this.idx) return true; for (const [nm, lon, lat] of this.idx.c) if (BANA.test(nm) === !!this.podz && Math.max(Math.abs(this.X(lon) - x), Math.abs(this.Z(lat) - z)) <= r + this.idx.cs / 2) { const c = this.cells.get(nm); if (!c || c.ok !== 1) return false; } return true; }

  add(d) {
    const out = []; for (const p of d.x || []) this.priecestia.add(p[0]);
    d.e.forEach((e, q) => {
      const i = d.g + q, P = hladko(this.pts(e.p)), n = P.length, x = new Float64Array(n), z = new Float64Array(n), s = new Float64Array(n);
      for (let k = 0; k < n; k++) { x[k] = P[k][0]; z[k] = P[k][1]; if (k) s[k] = s[k - 1] + Math.hypot(x[k] - x[k - 1], z[k] - z[k - 1]); }
      // skutočné metre pozdĺž hrany: mierka mapy sa mení podľa začiatočnej stanice, toto nie, preto stožiare a značky stoja vždy na tom istom mieste
      const c = new Float64Array(n), rd = Math.PI / 180; for (let k = 1; k < n; k++) { const la = this.raw.lat - (z[k] + z[k - 1]) / 2 / this.raw.ky; c[k] = c[k - 1] + Math.hypot((x[k] - x[k - 1]) * (111412.88 * Math.cos(la * rd) - 93.5 * Math.cos(3 * la * rd)) / this.raw.kx, z[k] - z[k - 1]); }
      const len = s[n - 1]; let ud = null;
      if (len > 200) { const X = 73027 / this.raw.kx, Y = 111213 / this.raw.ky; ud = new Float64Array(n); for (let k = 1; k < n; k++) ud[k] = ud[k - 1] + Math.hypot((x[k] - x[k - 1]) * X, (z[k] - z[k - 1]) * Y); } // polohy v údajoch sú stotisíciny dĺžky v mierke tools/trat.py (šírka 49,1°); mierka hry závisí od začiatočnej stanice a na dlhej hrane by priecestie ušlo aj o 7 m
      const F = (v) => zUdajov(v, s, ud); let hc = 0; const h = Float32Array.from(e.h, (v) => (hc += v) / 100);
      if (!this.raw.h0) this.raw.h0 = Math.round(h[0]); for (let k = 0; k < h.length; k++) h[k] -= this.raw.h0;
      const E = { i, x, z, s, c, n, h, len, br: (e.br || []).map((r) => r.map(F)), sp: (e.sp || []).map((r) => r.map(F)) /* splietka: lôžko, podvaly a most má normálna koľaj */, tu: (e.tu || []).map((r) => r.map(F)).map(([a, b]) => [a < 1.5 ? 0 : a, b > len - 1.5 ? len : b]) /* tunel cez spoj dvoch hrán nemá uprostred portál */, v: e.v.map(([a, v]) => [F(a), v]), main: e.m || 0, hist: !!e.hi, kz: !!e.kz /* koniec v ceste pri bráne haly: bez zarážadla */, ud, rz: e.rz || 1435, oz: (e.oz || []).map((r) => r.map(F)), nap: this.nap ? this.nap.kod(i) : e.el ? 2 : 0, el: this.nap ? this.nap.kod(i) > 0 : !!e.el }; this.edges[i] = E; this.list.push(E); out.push(E);
      if (e.a) this.links.set(i * 2, e.a); if (e.b) this.links.set(i * 2 + 1, e.b);
      if (e.st) { const l = []; for (const [k, a] of e.st) { if (!this.stations[k]) continue; l.push({ st: k, s: F(a) }); this.stations[k].on.push({ e: i, s: F(a) }); } this.onEdge.set(i, l); }
      this.doMriezky(E);
    });
    if (this.are) this.arealNa(); this.pridajTocne();
    out.push(...pridajPripojky(this)); return out;
  }
  /** hrana, ktorá v údajoch siete nie je: P = body v metroch, h = výšky rozložené rovnomerne po dĺžke, zv = rýchlosti a prúd */
  hrana(i, P, h, zv) {
    const n = P.length, x = Float64Array.from(P, (q) => q[0]), z = Float64Array.from(P, (q) => q[1]), s = new Float64Array(n), c = new Float64Array(n), rd = Math.PI / 180;
    for (let k = 1; k < n; k++) { const dx = x[k] - x[k - 1], dz = z[k] - z[k - 1], la = this.raw.lat - (z[k] + z[k - 1]) / 2 / this.raw.ky; s[k] = s[k - 1] + Math.hypot(dx, dz); c[k] = c[k - 1] + Math.hypot(dx * (111412.88 * Math.cos(la * rd) - 93.5 * Math.cos(3 * la * rd)) / this.raw.kx, dz); }
    const E = { i, x, z, s, c, n, h: Float32Array.from(h), len: s[n - 1], br: [], sp: [], tu: [], v: [[0, 40]], main: 0, hist: false, rz: 1435, oz: [], nap: 0, el: false, ...zv }; this.edges[i] = E; this.list.push(E); this.doMriezky(E); return E;
  }
  doMriezky({ i, n, x, z, s }) { for (let k = 1; k < n; k++) { const m = Math.ceil((s[k] - s[k - 1]) / 20); let last = null; for (let t = 0; t <= m; t++) { const c = Math.floor((x[k - 1] + (x[k] - x[k - 1]) * t / m) / this.cell) + ',' + Math.floor((z[k - 1] + (z[k] - z[k - 1]) * t / m) / this.cell); if (c === last) continue; last = c; if (!this.grid.has(c)) this.grid.set(c, []); this.grid.get(c).push([i, k, x[k - 1], z[k - 1], x[k], z[k]]); } } }

  /** postaví mosty točien, ktorých koľaje sú už načítané */
  pridajTocne() {
    TOCNE.forEach((t, i) => {
      if (this.toc.has(i) || !t.k.every((k) => this.edges[k >> 1])) return; const x = this.X(t.p[0]), z = this.Z(t.p[1]), p = {}; let r = 0, y = 0;
      const K = t.k.map((k) => { const s = k & 1 ? this.edges[k >> 1].len : 0; this.at(k >> 1, s, p); r += Math.hypot(p.x - x, p.z - z) / t.k.length; y += this.y(k >> 1, s) / t.k.length; return { k, u: Math.atan2(p.z - z, p.x - x) }; }).sort((a, b) => a.u - b.u);
      const e = TOC + i, len = 2 * r, F = (v) => Float64Array.from(v), E = { i: e, x: F([0, 0]), z: F([0, 0]), s: F([0, len]), c: F([0, len]), n: 2, h: Float32Array.from([y, y]), len, br: [], sp: [], tu: [], v: [[0, 10]], main: 0, rz: 1435, oz: [], nap: Math.max(...t.k.map((k) => this.edges[k >> 1].nap)), el: t.k.some((k) => this.edges[k >> 1].el) };
      this.edges[e] = E; const T = { i, e, x, z, r, y, K, stanica: t.s, u: 0, m: null }; this.toc.set(i, T); this.natocMost(T, K[0].u, true);
    });
  }
  /** nastaví most do smeru u (kam ukazuje jeho koniec); spoj = most dorazil, prepojí sa s koľajami, na ktoré presne sedí */
  natocMost(T, u, spoj) {
    const E = this.edges[T.e], c = Math.cos(u), s = Math.sin(u), O = (a) => Math.abs(Math.atan2(Math.sin(a), Math.cos(a))); T.u = u; E.x[0] = T.x - c * T.r; E.z[0] = T.z - s * T.r; E.x[1] = T.x + c * T.r; E.z[1] = T.z + s * T.r;
    for (const a of [T.e * 2, T.e * 2 + 1]) { for (const k of this.links.get(a) || []) this.links.delete(k); this.links.delete(a); } T.spoj = [null, null]; if (!spoj) return;
    for (const g of [0, 1]) { const w = u + (g ? 0 : Math.PI), q = T.K.reduce((a, b) => (O(b.u - w) < O(a.u - w) ? b : a)); if (O(q.u - w) * T.r > 0.3) continue; this.links.set(T.e * 2 + g, [q.k]); this.links.set(q.k, [T.e * 2 + g]); T.spoj[g] = q; }
  }

  /** úseky koľají v okolí bodu */
  around(x, z, r) {
    const R = Math.ceil(r / this.cell), cx = Math.floor(x / this.cell), cz = Math.floor(z / this.cell), out = [];
    for (let a = cx - R; a <= cx + R; a++) for (let b = cz - R; b <= cz + R; b++) {
      const g = this.grid.na(a, b);
      if (g) for (const s of g) out.push(s);
    }
    return out;
  }

  /** úseky bližšie než r (d = polovica prehľadávaného štvorca) */
  blizke(x, z, r, d = r) {
    const R = Math.ceil(d / this.cell), cx = Math.floor(x / this.cell), cz = Math.floor(z / this.cell), out = [];
    for (let a = cx - R; a <= cx + R; a++) for (let b = cz - R; b <= cz + R; b++) { if (Math.max(a * this.cell - x, x - (a + 1) * this.cell, b * this.cell - z, z - (b + 1) * this.cell) > r + 21) continue; const g = this.grid.na(a, b); if (g) for (const s of g) if (Net.segDist(s, x, z) < r) out.push(s); }
    return out;
  }

  static segDist(s, x, z) {
    const dx = s[4] - s[2], dz = s[5] - s[3], ll = dx * dx + dz * dz || 1e-9;
    let k = ((x - s[2]) * dx + (z - s[3]) * dz) / ll;
    k = k < 0 ? 0 : k > 1 ? 1 : k;
    return Math.hypot(s[2] + dx * k - x, s[3] + dz * k - z);
  }

  /** skutočné metre od začiatku hrany -> dĺžka s používaná v hre */
  /** leží bod v jame točne? */
  vTocni(x, z, r = 0) { const J = this.jamy && this.jamy.o === this.raw.lon ? this.jamy : (this.jamy = Object.assign(TOCNE.map((t) => [this.X(t.p[0]), this.Z(t.p[1]), t.r]), { o: this.raw.lon })); return J.some((q) => Math.hypot(x - q[0], z - q[1]) < q[2] + 0.8 + r); }
  /** stotisíciny dĺžky z údajov siete v metroch hrany */
  zu(e, v) { const E = this.edges[e]; return zUdajov(v, E.s, E.ud); }
  zc(e, m) { const E = this.edges[e], c = E.c; if (m <= 0) return 0; if (m >= c[E.n - 1]) return E.len; let lo = 1, hi = E.n - 1; while (lo < hi) { const q = (lo + hi) >> 1; if (c[q] < m) lo = q + 1; else hi = q; } return E.s[lo - 1] + (E.s[lo] - E.s[lo - 1]) * (m - c[lo - 1]) / (c[lo] - c[lo - 1] || 1); }

  /** vzdialenosť k najbližšej koľaji (max r) */
  near(x, z, r, skip = -1) {
    let best = r;
    const R = Math.ceil(r / this.cell), cx = Math.floor(x / this.cell), cz = Math.floor(z / this.cell);
    for (let a = cx - R; a <= cx + R; a++) for (let b = cz - R; b <= cz + R; b++) {
      if (Math.max(a * this.cell - x, x - (a + 1) * this.cell, b * this.cell - z, z - (b + 1) * this.cell) > best + 21) continue; // štvorec je ďalej než doterajší výsledok (úsek patrí do štvorcov po 20 m)
      const g = this.grid.na(a, b); if (g) for (const s of g) if (s[0] !== skip) { const d = Net.segDist(s, x, z); if (d < best) best = d; }
    }
    return best;
  }

  /** mimoúrovňové križovanie: most koľaje nad bodom; vráti spodok mostovky, alebo null (y = temeno koľajnice dole) */
  nad(x, z, y, r = 5) {
    let o = null; for (const s of this.around(x, z, r)) { const E = this.edges[s[0]]; if (!E.br.length) continue; const dx = s[4] - s[2], dz = s[5] - s[3], ll = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((x - s[2]) * dx + (z - s[3]) * dz) / ll)); if (Math.hypot(s[2] + dx * k - x, s[3] + dz * k - z) > r) continue; const S = E.s[s[1] - 1] + Math.sqrt(ll) * k, Y = this.y(s[0], S); if (Y - y > 4 && Y - y < 14 && E.br.some((q) => S > q[0] - 1 && S < q[1] + 1) && (o === null || Y - 1.25 < o)) o = Y - 1.25; }
    return o;
  }
  /** stojí bod pri koľaji, ktorá je tu na moste? (y = výška temena koľajnice) */
  naMoste(x, z, y, r = 3.6) { return this.around(x, z, r).some((s) => { const E = this.edges[s[0]]; if (!E.br.length || Net.segDist(s, x, z) > r) return false; const dx = s[4] - s[2], dz = s[5] - s[3], S = E.s[s[1] - 1] + Math.max(0, Math.min(1, ((x - s[2]) * dx + (z - s[3]) * dz) / (dx * dx + dz * dz || 1e-9))) * Math.hypot(dx, dz); return Math.abs(this.y(s[0], S) - y) < 3 && E.br.some((q) => S > q[0] - 0.5 && S < q[1] + 0.5); }); }
  /** vzdialenosť k najbližšej inej koľaji: nizsie = len k tej, ktorá ide popod (o viac než 4 m), inak len k tej v rovnakej výške */
  vedla(x, z, y, r, skip, nizsie = false) { let b = r; for (const s of this.around(x, z, r)) { if (s[0] === skip) continue; const d = Net.segDist(s, x, z); if (d >= b) continue; const E = this.edges[s[0]], Y = this.y(s[0], E.s[s[1] - 1]); if (nizsie ? y - Y > 4 : Math.abs(y - Y) < 4) b = d; } return b; }

  /** bod a smer na hrane */
  at(e, s, out = {}) {
    const E = this.edges[e];
    let lo = 1, hi = E.n - 1;
    while (lo < hi) { const m = (lo + hi) >> 1; if (E.s[m] < s) lo = m + 1; else hi = m; }
    const l = E.s[lo] - E.s[lo - 1] || 1e-9, k = (s - E.s[lo - 1]) / l;
    out.tx = (E.x[lo] - E.x[lo - 1]) / l; out.tz = (E.z[lo] - E.z[lo - 1]) / l;
    out.x = E.x[lo - 1] + (E.x[lo] - E.x[lo - 1]) * k; out.z = E.z[lo - 1] + (E.z[lo] - E.z[lo - 1]) * k;
    return out;
  }

  /** výška temena koľajnice a sklon (v smere rastúceho s) */
  y(e, s) { const E = this.edges[e], m = E.h.length - 1, f = Math.max(0, Math.min(m - 1e-6, s / E.len * m)), k = Math.floor(f); return E.h[k] + (E.h[k + 1] - E.h[k]) * (f - k); }
  /** výška najbližšej koľaje */
  yNear(x, z, r = 60) {
    let best = r, y = null;
    for (const s of this.around(x, z, r)) { const d = Net.segDist(s, x, z); if (d < best) { best = d; const E = this.edges[s[0]], dx = s[4] - s[2], dz = s[5] - s[3], ll = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((x - s[2]) * dx + (z - s[3]) * dz) / ll)); y = this.y(s[0], E.s[s[1] - 1] + Math.sqrt(ll) * k); } }
    return y;
  }

  limit(e, s) {
    const v = this.edges[e].v; let r = v[0][1];
    for (const a of v) if (a[0] <= s) r = a[1];
    return r;
  }

  next(key) {
    const o = this.links.get(key); if (!o) return -1;
    const k = o[Math.min(this.state.get(key) || 0, o.length - 1)]; return this.edges[k >> 1] ? k : -2; // -2 = ešte nenačítané
  }

  /** posun po koľaji; loc = {e, s, d}, d = +1/-1 kam ukazuje predok. Vráti, koľko sa naozaj posunul. */
  move(loc, dist, onNode, onEdge) {
    let left = Math.abs(dist); const sg = Math.sign(dist);
    while (left > 0) {
      const dir = loc.d * sg, E = this.edges[loc.e], room = dir > 0 ? E.len - loc.s : loc.s;
      if (left <= room) { loc.s += dir * left; left = 0; break; }
      left -= room;
      const key = loc.e * 2 + (dir > 0 ? 1 : 0), nx = this.next(key);
      if (nx < 0) { loc.s = dir > 0 ? E.len : 0; break; }
      const back = this.links.get(nx); // jazda proti hrotu: výhybka sa prestaví za vlakom
      if (back) { const bi = back.indexOf(key); if (bi >= 0) this.state.set(nx, bi); }
      if (onNode) onNode((back && back.length > 1) || this.links.get(key).length > 1);
      loc.e = nx >> 1; const k = nx & 1;
      loc.s = k ? this.edges[loc.e].len : 0;
      loc.d = (k ? -1 : 1) * sg; if (onEdge) onEdge(loc);
    }
    return sg * (Math.abs(dist) - left);
  }

  /** úseky na ceste vpredu: [{e, from, sign, d0, len, key, opts}] */
  ahead(loc, sg, max) {
    const out = []; let e = loc.e, s = loc.s, dir = loc.d * sg, d = 0;
    while (d < max && out.length < 200) {
      const E = this.edges[e], len = dir > 0 ? E.len - s : s, key = e * 2 + (dir > 0 ? 1 : 0), opts = this.links.get(key) || null;
      out.push({ e, from: s, sign: dir, d0: d, len, key, opts });
      d += len;
      const nx = this.next(key);
      if (nx < 0) { out.open = nx === -2; break; }
      e = nx >> 1; dir = nx & 1 ? -1 : 1; s = nx & 1 ? this.edges[e].len : 0;
    }
    return out;
  }

  /** poradie pokračovaní zľava doprava */
  leftRight(key) {
    const o = this.links.get(key), e = key >> 1, k = key & 1, E = this.edges[e], p = this.at(e, k ? E.len : 0), f = k ? 1 : -1;
    const fx = p.tx * f, fz = p.tz * f;
    return o.filter((nx) => this.edges[nx >> 1]).map((nx) => { const i = o.indexOf(nx);
      const N = this.edges[nx >> 1], l = Math.min(30, N.len), q = this.at(nx >> 1, nx & 1 ? N.len - l : l);
      return { i, a: Math.atan2(fx * (q.z - p.z) - fz * (q.x - p.x), fx * (q.x - p.x) + fz * (q.z - p.z)) }; // + = vpravo
    }).sort((u, v) => u.a - v.a);
  }
}
