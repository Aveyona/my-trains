// Priebeh a simulácia špeciálnych misií v Map editore, len pre správcu. Súbor aj údaje sa načítajú až po kliknutí, údaje cez /editor/misie s kontrolou práv na serveri.
// Je to náhľad: nič sa neposiela na server, neodomyká ani nevypláca. Trasu hľadá priebeh-trasa.js, kroky skladá priebeh-misie.js, posun riadi priebeh-posun.js.
import * as THREE from 'three';
import { TYP, variacie, nastav, jazda, kroky, peso, BANA } from './priebeh-misie.js';
import { najdiTrasu, novaSiet, Trasa } from './priebeh-trasa.js';
import { PosunSim } from './priebeh-posun.js';
import { BanskaOs } from './bana-os.js';
import { DrezinaMisia, LON, LAT, C as COS, D as SIN } from './drezina-misia.js';
import { KRYTY, SMER } from './drezina-miesta.js';
const OD = 330; // m úteku, ktoré ukáže prehľad
import { Straznici, OBT_HLIADKY } from './straznici.js';
import { Vlak } from './vlak.js';
import { VAGONY } from './modely/vagony/index.js';
import { najdiRusen } from './modely/rusne/index.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { nohy } from './clen.js';

const NIC = { len: 0, bogie: 0, mass: 0, brake: 0, wheel: 0.5 }, DALEKO = 27000, RYCHLOSTI = [1, 5, 20], PESO = 1.5, km = (m) => (m / 1000).toFixed(1).replace('.', ',') + ' km', cas = (s) => { const m = Math.round(s / 60); return m >= 60 ? `${m / 60 | 0} h ${m % 60} min` : `${Math.max(1, m)} min`; };
Vlak.jeRusen = (id) => id[0] === 'R' && !VAGONY[id];
Vlak.rusen = (id) => { const M = najdiRusen(id), L = M.exterier(); L.model = M; L.spec = M.spec; for (const q of L.spots || []) L.head.remove(q, q.target); return L; };
const FARBA = { zac: '#8fe07a', radio: '#7cc4ff', miesto: '#ffcf6b', text: '#c3cbb9', koniec: '#ff9d6b' }, SLOVO = { zac: 'Začiatok', radio: 'Vysielačka', miesto: 'Úloha', text: 'Pravidlo', koniec: 'Koniec' };

export class Priebeh {
  /** h = { app, net, scene, cam, T, P, assets, esc, toast, zem(x, z), prejdi(lon, lat, d), nacitaj(x, z), ready(), sr = adresa súboru mapa-sr.json, api(cesta), zavri() } */
  constructor(h) {
    this.h = h; this.E = []; this.Z = []; this.cis = 0; this.rate = 1; this.sleduj = true; this.v3 = new THREE.Vector3(); this.G = new THREE.Group(); h.scene.add(this.G); const a = (this.el = document.createElement('aside')); a.className = 'e-pm'; a.setAttribute('aria-label', 'Priebeh misie'); h.app.append(a); const z = (this.U = document.createElement('div')); z.className = 'e-pz'; h.app.querySelector('.e-cv').after(z);
    a.addEventListener('click', (e) => { const b = e.target.closest('[data-p]'); if (!b) return; const D = b.dataset; if (D.p === 'zavri') this.zavri(); else if (D.p === 'hraj') this.hraj(); else if (D.p === 'znova') this.znova(); else if (D.p === 'dalsi') this.dalsi(); else if (D.p === 'krok') this.ukaz(+D.i); });
    a.addEventListener('change', (e) => { const D = e.target.dataset; if (D.p === 'misia') this.otvor(e.target.value); else if (D.p === 'var') this.priprav(+e.target.value); else if (D.p === 'rate') this.rate = +e.target.value; else if (D.p === 'sleduj') this.sleduj = e.target.checked; }); z.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { b.blur(); this.ukaz(+b.dataset.i); } });
  }
  async otvor(id) {
    this.h.app.classList.add('pm'); this.G.visible = true; this.on = true; if (!this.data) { this.el.innerHTML = '<p class="pm-n">Načítavam misie…</p>'; try { this.data = await this.h.api('/misie'); nastav(this.data); } catch (e) { this.el.innerHTML = `<p class="pm-n">Misie sa nenačítali: ${this.h.esc(e.message || 'chyba spojenia')}</p><button data-p="zavri">Zavrieť</button>`; return; } }
    const M = this.data.m.filter(TYP); this.r = M.find((m) => m.id === id) || M[0]; if (!this.r) { this.el.innerHTML = '<p class="pm-n">Žiadna špeciálna misia nie je zapnutá.</p><button data-p="zavri">Zavrieť</button>'; return; } await this.priprav(0);
  }
  zavri() { this.cis++; this.uprac(); this.on = false; this.h.app.classList.remove('pm'); this.el.innerHTML = ''; this.h.zavri(); }
  uprac() {
    if (this.vl) { this.vl.set([], NIC); this.vl = null; } if (this.ps) { this.ps.zrus(); this.ps = null; } for (const o of [...this.G.children]) { this.G.remove(o); o.traverse((q) => { if (q.geometry) q.geometry.dispose(); if (q.material) q.material.dispose(); }); }
    this.U.innerHTML = ''; this.Z = []; this.pas = null; this.E = []; this.T = null; this.J = null; this.O = null; this.S = null; this.lud = null; this.TR = null; this.gen = this.genL = -1; this.ide = false; this.chyba = '';
  }
  // ------------------------------------------------------------ príprava misie
  /** trať medzi stanicami (časť g súboru mapa-sr.json), stiahne sa raz; po chybe sa dá skúsiť znova */
  geo() { return (this.gP ||= fetch(this.h.sr).then((r) => { if (!r.ok) throw new Error('mapa trate sa nenačítala (' + r.status + ')'); return r.json(); }).then((d) => d.g).catch((e) => { this.gP = null; throw e; })); }
  async priprav(va) {
    const c = ++this.cis, { net, esc } = this.h, r = this.r, plati = () => c === this.cis; this.uprac(); this.va = va; this.typ = TYP(r); this.kresliPanel('Hľadám trasu misie…'); const st = net.stations.findIndex((s) => s.name === r.st);
    try {
      if (this.typ === 'vlak') { const g = await this.geo(); if (!plati()) return; const J = (this.J = jazda(r, va, net, g)); if (!J) throw new Error('Trasa misie sa v sieti staníc nenašla.'); const T = await najdiTrasu(net, J.S, (k) => { if (plati()) this.stav(`Hľadám trasu po koľajach, ${Math.round(k * 100)} %`); }, plati); if (!plati()) return; this.T = T; this.L = T.L; this.E = kroky(J, r, T, net); this.dlz = J.voz.reduce((a, v) => a + ((VAGONY[v].roz || {}).len || 24.5), 20); if (T.nahradna) this.chyba = 'Súvislá koľaj sa nenašla, trasa je len naznačená cez stanice a vlak sa nekreslí.'; }
      else if (this.typ === 'bana') await this.bana(st, plati); else if (this.typ === 'peso') await this.pripravPeso(va, plati); else await this.pripravPosun(st, plati);
      if (!plati()) return; this.vynuluj(); this.kresliPanel(); if (this.typ !== 'bana') { const p = this.gps(0); await this.h.prejdi(p.lon, p.lat, this.typ === 'vlak' ? 220 : this.typ === 'posun' ? 420 : 150); if (plati() && this.typ === 'posun') this.zacPosun(0); }
    } catch (e) { if (plati()) { this.E = []; this.kresliPanel('Priebeh sa nepodarilo pripraviť: ' + esc(e.message || 'chyba')); } }
  }
  async bana(st, plati) {
    const { net } = this.h, N = novaSiet(net, net.stations[st]); await N.load(N.X(N.stations[st].lon), N.Z(N.stations[st].lat), 4000, () => {}); if (!plati()) return; const O = new BanskaOs(N); if (!O.ok) throw new Error('trať bane sa nenačítala'); const B = BANA[this.r.id.slice(3)]; if (!B) throw new Error('táto misia bane tu ešte nemá popísaný priebeh');
    const stred = (O.vyh[0] + O.vyh[1]) / 2, kde = { zac: O.nakl - 37, nakl: O.nakl + 5, vyh: stred, voda: Math.min(O.vytah - 60, O.U[5] - 150), trat: (O.U[2] + O.U[3]) / 2, vytah: O.vytah }; const P = B.map(([, k, x = 0]) => Math.max(5, Math.min(O.vytah, kde[k] + x))); let m = 0; this.O = O; this.uP = P.map((u, i) => { if (i) m += Math.abs(u - P[i - 1]); return [m, u]; }); this.L = m;
    this.E = B.map(([t], i) => ({ d: this.uP[i][0], typ: i ? (i === B.length - 1 ? 'koniec' : 'miesto') : 'zac', n: `Krok ${i + 1} z ${B.length}`, t, stop: i ? 5 : 0, c: '' })); this.zeleznica = O.L;
  }
  u(m) { const P = this.uP; let i = 0; while (i < P.length - 2 && P[i + 1][0] <= m) i++; const [a, u] = P[i], [b, w] = P[i + 1] || P[i]; return b > a ? u + (w - u) * Math.min(1, (m - a) / (b - a)) : w; }
  /** nočná misia vo Vrútkach: pešo a potom drezinou */
  async pripravPeso(va, plati) {
    const { net } = this.h, st = net.stations.findIndex((s) => s.name === this.r.st), Q = peso(va), N = novaSiet(net, net.stations[st]), X0 = N.X(LON), Z0 = N.Z(LAT), svet = (x, z) => [X0 + x * COS - z * SIN, Z0 + x * SIN + z * COS]; await N.load(X0, Z0, 2500, () => {}); if (!plati()) return;
    const T = (this.T = new Trasa(N)), k = DrezinaMisia.prototype.kolaj.call({ h: { net: N }, svet }, 151, -5); let m = 0; Q.P.forEach((q, i) => { const [x, z] = svet(...q); if (i) m += Math.hypot(q[0] - Q.P[i - 1][0], q[1] - Q.P[i - 1][1]); T.B.push([...T.gps(x, z), (N.yNear(x, z, 80) ?? 0) + N.raw.h0, m]); q[2] = m; }); this.W = m;
    if (k) { const R = (this.TR = new Trasa(N)); let l = { e: k.e, s: k.s, d: k.d }, zost = OD; for (let i = 0; i < 20 && zost > 1; i++) { const E = N.edges[l.e], v = l.d > 0 ? E.len - l.s : l.s, g = Math.min(v, zost); R.usek(l.e, l.d, l.s, l.s + l.d * g); zost -= g; if (zost <= 1) break; const L = N.links.get(l.e * 2 + (l.d > 0 ? 1 : 0)); if (!L || !L.length) break; const nx = L.slice().sort((a, b) => N.edges[b >> 1].len - N.edges[a >> 1].len)[0], d = nx & 1 ? -1 : 1; l = { e: nx >> 1, d, s: d > 0 ? 0 : N.edges[nx >> 1].len }; } for (const b of R.B) T.B.push([b[0], b[1], b[2], m + b[3]]); m += R.L; }
    T.L = this.L = m; this.E = Q.K.map((q) => ({ ...q, d: q.b < 0 ? m : Q.P[q.b][2] })); this.svetV = (x, z) => { const X = net.X(LON), Z = net.Z(LAT); return [X + x * COS - z * SIN, Z + x * SIN + z * COS]; }; this.trasy = Q.V.T;
  }
  async pripravPosun(st, plati) {
    const D = await fetch(this.h.assets + 'posun-dvaja.json').then((r) => r.json()); if (!plati()) return; const q = D[this.r.id.slice(3)]; if (!q || st < 0) throw new Error('úloha pre túto stanicu nie je v súbore posunu'); this.D = q; this.st = st; const { net } = this.h, N = novaSiet(net, net.stations[st]); await N.load(0, 0, 2500, () => {}); if (!plati()) return; const T = new Trasa(N), s = net.stations[st], miesto = (e) => { const E = N.edges[e]; if (!E) return null; const p = N.at(e, E.len / 2), [lon, lat] = T.gps(p.x, p.z); return { lon, lat, h: N.y(e, E.len / 2) + N.raw.h0 }; };
    this.N = N; this.L = q.K.length; this.E = [{ d: 0, typ: 'zac', n: 'Začiatok: ' + s.name, t: q.t + (q.sam ? '' : ' Posunovač vedie rušeň, výhybkár mu stavia cestu.'), p: { lon: s.lon / 1e7, lat: s.lat / 1e7, h: N.raw.h0 } }, ...q.K.map((k, i) => ({ d: i + 1, typ: i === q.K.length - 1 ? 'koniec' : 'miesto', c: `${i + 1}/${q.K.length}`, n: k.t, t: `${k.a === 'vezmi' ? 'Pripojiť' : k.a === 'pusti' ? 'Spustiť z pahorka' : 'Odstaviť'} vozne: ${k.n}.${q.sam ? '' : ' Výhybkár najprv postaví cestu, až potom posunovač ide.'}`, p: miesto(k.e) }))];
  }
  zacPosun(i) { if (this.ps) this.ps.zrus(); this.ps = null; if (!this.D || !this.h.net.edges[this.D.S[0].e]) return; this.ps = new PosunSim({ net: this.h.net, scene: this.h.scene }, this.D, this.st); if (i) this.ps.zac(i); this.gen = this.h.net.gen; this.stav(this.ps.zle); }
  // ------------------------------------------------------------ poloha
  gps(m) { if (this.typ === 'posun') { const e = this.E[Math.min(this.E.length - 1, Math.round(m))]; return e.p || this.E[0].p; } return this.T.miesto(m); }
  gpsKroku(q) { return this.typ === 'bana' ? null : q.p || this.gps(q.d); }
  svet(g) { const { net } = this.h; return [net.X(g.lon * 1e7), g.h - net.raw.h0, net.Z(g.lat * 1e7)]; }
  rych() { return this.typ === 'bana' ? 2.7 : this.typ === 'peso' ? (this.m < this.W ? PESO : 5) : this.T.rychlost(this.m); }
  // ------------------------------------------------------------ simulácia
  vynuluj() { this.m = 0; this.v = 0; this.i = 0; this.hold = 0; this.akt = -1; this.ide = false; this.dist = 0; this.hot = false; this.caka = false; this.S = null; }
  znova() { this.vynuluj(); if (this.typ === 'posun') this.zacPosun(0); this.zoznam(); this.kKamere(); }
  hraj() { if (!this.E.length) return; if (this.hot) this.znova(); this.ide = !this.ide; if (this.ide && this.typ !== 'bana') { const P = this.h.P; P.d = Math.min(P.d, this.typ === 'vlak' ? 160 : this.typ === 'posun' ? 260 : 70); P.pitch = Math.min(P.pitch, 0.5); this.kKamere(); } if (this.ide && this.typ === 'posun' && !this.ps) this.zacPosun(0); this.zoznam(); }
  /** skočí na ďalší krok a hneď ho spustí */
  dalsi() {
    if (this.hot || !this.E.length) return; if (this.typ === 'posun') { const i = Math.min(this.D.K.length, (this.ps ? this.ps.i : 0) + 1); this.zacPosun(i); this.spusti(i); this.kKamere(); return; }
    if (this.hold > 0) { this.hold = 0; } const q = this.E[this.i]; if (!q) return; this.m = q.d; this.v = 0; this.spusti(this.i); this.kKamere();
  }
  spusti(i) { const q = this.E[i]; this.i = i + 1; this.akt = i; this.pom = 4; if (q.stop) { this.hold = q.stop; this.v = 0; } if (q.typ === 'koniec') { this.hot = true; this.ide = false; this.v = 0; } this.zoznam(true); }
  /** kamera k vlaku; ďaleko od načítanej krajiny sa editor presunie sám */
  async kKamere() { if (this.typ === 'bana' || this.pres || !this.E.length) return; const p = this.typ === 'posun' && this.ps ? null : this.gps(this.m); if (!p) return; const [x, , z] = this.svet(p); if (Math.hypot(x, z) > DALEKO || Math.hypot(x - this.h.T.x, z - this.h.T.z) > 1500) { this.pres = 1; try { await this.h.prejdi(p.lon, p.lat); } finally { this.pres = 0; } } else { this.h.T.x = x; this.h.T.z = z; } }
  async ukaz(i) { const q = this.E[i], p = q && this.gpsKroku(q); this.vybr = i; this.zoznam(); if (p) { this.ide = false; this.zoznam(); await this.h.prejdi(p.lon, p.lat, Math.min(600, Math.max(180, this.h.P.d))); } }
  krok(dt) {
    if (!this.on || !this.E.length) return; if ((this.tM = (this.tM || 0) + dt) > 0.25) { this.tM = 0; this.mapka(); this.info(); } if (this.typ !== 'bana') this.scena(dt); if (!this.ide || this.pres) return; let t = dt * (this.pom > 0 ? Math.min(this.rate, 5) : this.rate); this.pom -= dt;
    if (this.typ === 'posun') { if (!this.ps) return; if (this.gen !== this.h.net.gen) return this.zacPosun(this.ps.i); for (; t > 0; t -= 0.1) if (this.ps.krok(Math.min(t, 0.1))) { this.m = this.ps.i; this.spusti(this.ps.i); break; } if (this.ps && this.ps.zle) { this.ide = false; this.stav(this.ps.zle); this.zoznam(); } return; }
    if (this.caka) return; for (; t > 1e-6; t -= 0.1) {
      const h = Math.min(t, 0.1); if (this.hold > 0) { this.hold -= h; if (this.hold <= 0) this.zoznam(); continue; } const q = this.E[this.i]; if (!q) return; const zv = q.d - this.m; if (zv <= 0.4) { this.m = Math.max(this.m, q.d); this.spusti(this.i); if (this.hot) return; continue; }
      const stoji = q.stop || q.typ === 'koniec', max = Math.min(this.rych(), stoji ? Math.sqrt(2 * 0.6 * zv) + 0.3 : 1e9); this.v = this.v < max ? Math.min(max, this.v + h * 0.5) : Math.max(max, this.v - h * 1.2); const g = Math.min(zv, this.v * h); this.m += g; this.dist += g;
    }
  }
  /** vlak, chodci a čiara v krajine editora */
  scena(dt) {
    const { net, T, P } = this.h; if (this.typ === 'posun') { if (this.ide && this.sleduj && this.ps) { const p = this.ps.miesto(); T.x = p.x; T.z = p.z; } return; } const [x, , z] = this.svet(this.gps(this.m)), pes = this.typ === 'peso' && this.m < this.W; this.caka = false;
    if (Math.hypot(x, z) > DALEKO) { if (this.ide) { this.caka = true; this.kKamere(); } if (this.vl) this.vidno(false); return; } if (this.ide && this.sleduj) { T.x = x; T.z = z; }
    if (this.typ === 'peso') this.ludia(dt, x, z, pes); if (this.T.nahradna) return; const tr = this.typ === 'peso' ? this.TR : this.T; if (!tr) return; const dl = this.typ === 'peso' ? 3 : this.dlz, m = this.typ === 'peso' ? Math.max(0, this.m - this.W) : Math.max(Math.min(this.dlz, this.L), this.m), p = tr.poloha(net, m, dl);
    if (!p) { this.caka = true; if ((this.tN = (this.tN || 0) + dt) > 0.6) { this.tN = 0; this.h.nacitaj(x, z); } if (this.vl) this.vidno(false); return; }
    if (!this.vl) { this.vl = new Vlak(this.h.scene, net); this.vl.spolu = true; this.vl.set(this.typ === 'peso' ? ['Rdrezina'] : ['R' + this.J.rus, ...this.J.voz], NIC); } this.vidno(true); this.vl.zPolohy(p); this.vl.pose(this.dist, this.dist / 0.5, this.v); void P;
  }
  vidno(a) { for (const w of this.vl.voz) { w.G.visible = a; for (const b of w.B) b.visible = a; } }
  /** hráč a hliadka v nočnej misii; hliadka chodí podľa pravidiel hry, simulovaného hráča nechytá */
  ludia(dt, x, z, pes) {
    const { zem, net } = this.h; if (!this.lud || this.genL !== net.gen) {
      this.genL = net.gen; for (const o of [...this.G.children]) if (o.userData.lud) this.G.remove(o); const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), post = (o) => { const g = sprievodca(mat, o); g.userData.lud = 1; this.G.add(g); return g; }; this.lud = { ja: post({ hore: 0xb5542a, dole: 0x2c3440, ciapka: 0, uniforma: 0 }), S: [] };
      this.S = new Straznici({ obt: OBT_HLIADKY.normalna, trasy: this.trasy.map((R) => R.map(([a, b, t, s]) => { const [X, Z] = this.svetV(a, b), d = SMER[s]; return { x: X, z: Z, t, a: Math.atan2(-(d[0] * COS - d[1] * SIN), -(d[0] * SIN + d[1] * COS)) }; })), zakryte: () => false, volne: () => true });
      const ku = new THREE.CircleGeometry(12, 20, Math.PI / 2 - 0.5, 1); ku.rotateX(-Math.PI / 2); this.lud.S = this.S.L.map(() => { const g = post({}), k = new THREE.Mesh(ku, new THREE.MeshBasicMaterial({ color: 0xfff1a8, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide })); k.position.y = 0.3; g.add(k); return g; });
      const b = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshLambertMaterial({ color: 0x7c603f }), KRYTY.length), o = new THREE.Object3D(); KRYTY.forEach(([a, c, l, w, h], i) => { const [X, Z] = this.svetV(a, c); o.position.set(X, zem(X, Z) + h / 2, Z); o.rotation.y = -Math.atan2(SIN, COS); o.scale.set(l, h, w); o.updateMatrix(); b.setMatrixAt(i, o.matrix); }); b.frustumCulled = false; b.userData.lud = 1; this.G.add(b);
    }
    const krac = (g, X, Z, a, v) => { g.position.set(X, zem(X, Z), Z); g.rotation.y = a + Math.PI; g.userData.f = (g.userData.f || 0) + v * dt * 3.4; const s = v ? Math.sin(g.userData.f) * 0.5 : 0; nohy(g, s, -Math.max(0, -s) * 0.7, -s, -Math.max(0, s) * 0.7); };
    const t = this.ide ? dt * this.rate : 0; if (t) for (let q = t; q > 0; q -= 0.1) this.S.krok(Math.min(q, 0.1), { x: 1e7, z: 1e7, ide: false, bezi: false }); this.S.L.forEach((s, i) => krac(this.lud.S[i], s.x, s.z, s.a, t ? s.v : 0)); const J = this.lud.ja; J.visible = pes; if (pes) { const [x2, , z2] = this.svet(this.gps(Math.min(this.W, this.m + 0.5))), a = Math.hypot(x2 - x, z2 - z) > 0.05 ? Math.atan2(-(x2 - x), -(z2 - z)) : (J.rotation.y || 0) - Math.PI; krac(J, x, z, a, this.ide && !(this.hold > 0) ? this.v * Math.min(this.rate, 3) : 0); }
  }
  // ------------------------------------------------------------ kreslenie
  /** čiara trasy: pás otočený ku kamere, šírka v bodoch obrazovky */
  ciara() {
    if (this.pas) { this.G.remove(this.pas); this.pas.geometry.dispose(); this.pas.material.dispose(); } this.pasG = this.h.net.gen; const B = this.T.B, n = B.length, p = new Float32Array(n * 6), s = new Float32Array(n * 6), k = new Float32Array(n * 2), I = [];
    const W = B.map((b) => this.svet({ lon: b[0], lat: b[1], h: b[2] })); W.forEach(([x, y, z], i) => { const a = W[Math.max(0, i - 1)], c = W[Math.min(n - 1, i + 1)], l = Math.hypot(c[0] - a[0], c[2] - a[2]) || 1, nx = -(c[2] - a[2]) / l, nz = (c[0] - a[0]) / l; for (const j of [0, 1]) { const q = (i * 2 + j) * 3, f = j ? 1 : -1; p.set([x, y + 0.7, z], q); s.set([nx * f, 0, nz * f], q); k[i * 2 + j] = B[i][3]; } if (i) { const q = i * 2; I.push(q - 2, q - 1, q, q - 1, q + 1, q); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('bok', new THREE.BufferAttribute(s, 3)); g.setAttribute('m', new THREE.BufferAttribute(k, 1)); g.setIndex(I);
    const m = new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, uniforms: { uM: { value: 0 }, uS: { value: 0.004 } }, vertexShader: 'attribute vec3 bok; attribute float m; uniform float uS; varying float vM; void main(){ vM = m; vec4 v = modelViewMatrix * vec4(position, 1.0); float w = max(0.45, -v.z * uS); v = modelViewMatrix * vec4(position + bok * w, 1.0); gl_Position = projectionMatrix * v; }', fragmentShader: 'uniform float uM; varying float vM; void main(){ gl_FragColor = vM < uM ? vec4(0.55, 0.62, 0.5, 0.55) : vec4(1.0, 0.72, 0.16, 0.8); }' });
    this.pas = new THREE.Mesh(g, m); this.pas.frustumCulled = false; this.pas.renderOrder = 20; this.G.add(this.pas);
  }
  /** pred každým obrázkom: čiara a očíslované miesta */
  kresli(w, h) {
    if (!this.on || !this.E.length || this.typ === 'bana') return; const { net, cam } = this.h; if (this.T && this.pasG !== net.gen) this.ciara(); else if (this.T && !this.pas) this.ciara(); if (this.pas) this.pas.material.uniforms.uM.value = this.m;
    if (!this.Z.length) { const kol = new Map(); this.Z = this.E.map((q, i) => { const p = this.gpsKroku(q); if (!p || (q.typ === 'text')) return null; const kl = Math.round(p.lon * 2e3) + ',' + Math.round(p.lat * 3e3), n = kol.get(kl) || 0; kol.set(kl, n + 1); const b = document.createElement('button'); b.dataset.i = i; b.style.setProperty('--f', FARBA[q.typ]); b.innerHTML = `<b>${i + 1}</b><span>${this.h.esc(q.typ === 'radio' ? (q.c ? 'Zadanie: ' : '') + q.n : q.n)}</span>`; this.U.append(b); return { p, b, n, i }; }).filter(Boolean); }
    const v = this.v3; for (const z of this.Z) { const [x, y, zz] = this.svet(z.p), D = Math.hypot(x - cam.position.x, zz - cam.position.z); let je = D < 40000; if (je) { v.set(x, y + 6, zz).project(cam); je = v.z < 1 && Math.abs(v.x) < 1 && Math.abs(v.y) < 0.98; } if (z.b.hidden === je) z.b.hidden = !je; if (!je) continue; z.b.classList.toggle('m', D > 9000); z.b.classList.toggle('a', z.i === this.akt); z.b.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h - z.n * 30).toFixed(1)}px) translate(-50%,-100%)`; }
  }
  /** plán: trasa v celku alebo rez baňou */
  mapka() {
    const c = this.el.querySelector('canvas'); if (!c) return; const W = c.clientWidth, H = c.clientHeight, R = Math.min(2, devicePixelRatio || 1); if (!W) return; if (c.width !== Math.round(W * R)) { c.width = Math.round(W * R); c.height = Math.round(H * R); } const g = c.getContext('2d'); g.setTransform(R, 0, 0, R, 0, 0); g.clearRect(0, 0, W, H); g.lineJoin = g.lineCap = 'round'; g.font = '600 12px Barlow, system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
    const bod = (x, y, t, f, a) => { g.fillStyle = f; g.strokeStyle = a ? '#fff' : '#161c14'; g.lineWidth = a ? 3 : 2; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#161c14'; g.fillText(t, x, y + 0.5); }, vlak = (x, y) => { g.fillStyle = '#fff'; g.strokeStyle = '#c4261d'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill(); g.stroke(); };
    const rozloz = (L) => { L.sort((a, b) => a[0] - b[0]); const o = []; for (const q of L) { let y = q[1]; for (let n = 0; n < 6 && o.some((p) => Math.hypot(p[0] - q[0], p[1] - y) < 19); n++) y += (n % 2 ? -1 : 1) * 19 * (n + 1); y = Math.max(11, Math.min(H - 11, y)); o.push([q[0], y]); if (Math.abs(y - q[1]) > 4) { g.strokeStyle = '#ffffff55'; g.lineWidth = 1; g.beginPath(); g.moveTo(q[0], q[1]); g.lineTo(q[0], y); g.stroke(); } bod(q[0], y, q[2], q[3], q[4]); } };
    if (this.typ === 'bana') {
      const O = this.O, n = 80, Y = Array.from({ length: n + 1 }, (_, i) => O.bod(O.L * i / n).y), a = Math.min(...Y), b = Math.max(...Y), X = (u) => 22 + (W - 44) * u / O.L, V = (y) => H * 0.62 - (b > a + 0.5 ? (y - a) / (b - a) : 0) * H * 0.26, na = (u) => [X(u), V(O.bod(u).y)]; const cesta = (u0, u1, dy = 0) => { g.beginPath(); for (let i = 0; i <= 30; i++) { const [x, y] = na(u0 + (u1 - u0) * i / 30); const o = dy * Math.min(1, Math.min(i, 30 - i) / 5); i ? g.lineTo(x, y + o) : g.moveTo(x, y + o); } g.stroke(); };
      g.strokeStyle = '#3c3a33'; g.lineWidth = 30; cesta(0, O.L); g.strokeStyle = '#d6d2c4'; g.lineWidth = 2; cesta(0, O.L); for (const [p, q] of [[O.U[1], O.U[2]], O.vyh, [O.U[5], O.U[6]]]) cesta(p, q, 9); g.fillStyle = '#c3cbb9'; const pop = (t, u) => g.fillText(t, Math.max(30, Math.min(W - 30, X(u))), H - 12); pop('Baňa', O.nakl); pop('Výhybňa', (O.vyh[0] + O.vyh[1]) / 2); pop('Výťah', O.vytah); const [x, y] = na(this.u(this.m)); rozloz(this.E.map((q, i) => { const p = na(this.uP[i][1]); return [p[0], p[1] - 32, i + 1, FARBA[q.typ], i === this.akt]; })); vlak(x, y); return;
    }
    const pes = this.typ === 'posun', B = pes ? this.E.map((q) => q.p).filter(Boolean).map((p) => [p.lon, p.lat]) : this.T.B, kx = 0.66; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const b of B) { x0 = Math.min(x0, b[0]); x1 = Math.max(x1, b[0]); y0 = Math.min(y0, b[1]); y1 = Math.max(y1, b[1]); } const s = Math.min((W - 44) / Math.max(1e-5, (x1 - x0) * kx), (H - 44) / Math.max(1e-5, y1 - y0)), X = (lo) => W / 2 + (lo - (x0 + x1) / 2) * kx * s, Y = (la) => H / 2 - (la - (y0 + y1) / 2) * s;
    if (pes) { g.strokeStyle = '#8d9585'; g.lineWidth = 1.2; const N = this.N; for (const E of N.edges) { if (!E || !E.x) continue; g.beginPath(); for (let i = 0; i < E.x.length; i++) { const lo = N.raw.lon + E.x[i] / N.raw.kx, la = N.raw.lat - E.z[i] / N.raw.ky; i ? g.lineTo(X(lo), Y(la)) : g.moveTo(X(lo), Y(la)); } g.stroke(); } }
    else { g.strokeStyle = '#ffb829'; g.lineWidth = 3; g.beginPath(); const kr = Math.max(1, B.length / 600 | 0); for (let i = 0; i < B.length; i += kr) i ? g.lineTo(X(B[i][0]), Y(B[i][1])) : g.moveTo(X(B[i][0]), Y(B[i][1])); g.lineTo(X(B[B.length - 1][0]), Y(B[B.length - 1][1])); g.stroke(); g.fillStyle = '#f4f5ef'; for (const z of this.T.Z) { const p = this.T.miesto(z.d); g.fillRect(X(p.lon) - 1.5, Y(p.lat) - 1.5, 3, 3); } }
    rozloz(this.E.map((q, i) => { const p = this.gpsKroku(q); return p && q.typ !== 'text' && q.typ !== 'radio' ? [X(p.lon), Y(p.lat), i + 1, FARBA[q.typ], i === this.akt] : null; }).filter(Boolean)); if (!pes) { const p = this.gps(this.m); vlak(X(p.lon), Y(p.lat)); } else if (this.ps && this.ps.V) { const w = this.ps.miesto(), r = this.h.net.raw; vlak(X(r.lon + w.x / r.kx), Y(r.lat - w.z / r.ky)); }
  }
  stav(t) { const e = this.el.querySelector('.pm-s'); if (e) e.textContent = t || ''; }
  info() { const e = this.el.querySelector('.pm-i'); if (!e || !this.E.length) return; const kmh = Math.round((this.typ === 'posun' ? (this.ps ? this.ps.v : 0) : this.v) * 3.6), t = this.typ === 'posun' ? `${Math.min(this.D.K.length, this.ps ? this.ps.i : 0)} z ${this.D.K.length} krokov` : this.L > 3000 ? `${km(this.m)} z ${km(this.L)}` : `${Math.round(this.m)} m z ${Math.round(this.L)} m`; e.textContent = `${t} · ${this.ide ? (this.pres || this.caka ? 'načítava sa krajina' : this.hold > 0 ? `stojí ešte ${Math.ceil(this.hold)} s` : kmh + ' km/h') : this.hot ? 'koniec misie' : 'pozastavené'}`; }
  opis(q) { const e = this.h.esc, d = q.d2; return `${q.kto ? `<i>${e(q.kto)}</i> ` : ''}${e(q.t || '')}${q.u ? `<small>${e(q.u)}</small>` : ''}${q.stop ? `<small>Státie ${q.stop} s</small>` : ''}${q.volba ? `<small>Rozhodnutie: ${e(q.volba[0])} (${q.volba.slice(1).map((v) => e(v[0])).join(' / ')})</small>` : ''}${d ? `<small class="d2"><b>${e(d.kto)}:</b> ${e(d.co)} ${d.L.map(e).join(', ')}. ${e(d.ok)}</small>` : ''}${q.konce && q.konce.length ? `<small>Ako to dopadne: ${q.konce.map(e).join(' alebo ')}</small>` : ''}${q.zz ? `<small>Keď sa niečo nepodarí: ${e(q.zz)}</small>` : ''}`; }
  kresliPanel(stav) {
    const e = this.h.esc, r = this.r, G = new Map(); for (const m of this.data.m) if (TYP(m)) (G.get(m.st) || G.set(m.st, []).get(m.st)).push(m); const V = variacie(r), J = this.J;
    const vlak = J ? `${J.vlastny ? 'Hráč ide vlastným rušňom, tu je ukážkový.' : ''}${J.co ? ` Náklad: ${e(J.co)}.` : ''}` : '', dlhe = this.typ === 'vlak' && this.T ? ` Trasa ${km(this.L)}, najkratšie asi ${cas(this.T.U.reduce((a, u) => a + u.l / (u.v / 3.6), 0) || this.L / 20)}.` : '';
    this.el.innerHTML = `<header><b>Priebeh misie</b><button data-p="zavri" aria-label="Zavrieť priebeh misie">Zavrieť</button></header><label class="pm-v">Misia<select data-p="misia">${[...G].map(([s, L]) => `<optgroup label="${e(s)}">${L.map((m) => `<option value="${e(m.id)}"${m === r ? ' selected' : ''}>${e(m.n)}</option>`).join('')}</optgroup>`).join('')}</select></label>${V.length > 1 ? `<label class="pm-v">Obmena<select data-p="var">${V.map((n, i) => `<option value="${i}"${i === this.va ? ' selected' : ''}>${e(n)}</option>`).join('')}</select></label>` : ''}
    <p>${e(r.t)}</p><p class="pm-m">${r.hraci > 1 ? 'Pre dvoch hráčov. ' : ''}${vlak}${dlhe} Náhľad bez odmien, nič sa nezapisuje.</p><p class="pm-s" role="status">${stav || e(this.chyba)}</p>${this.E.length ? `<canvas class="${this.typ === 'bana' ? 'b' : ''}" role="img" aria-label="${this.typ === 'bana' ? 'Rez baňou s očíslovanými krokmi' : 'Plán trasy s očíslovanými krokmi'}"></canvas>${this.typ === 'bana' ? '<p class="pm-m">Pohľad na štôlňu z boku, výšky sú zväčšené. Simulácia beží na tomto pláne.</p>' : ''}
    <div class="pm-o"><button class="hl" data-p="hraj"></button><button data-p="dalsi">Ďalší krok</button><button data-p="znova">Od začiatku</button></div><div class="pm-o"><label>Rýchlosť <select data-p="rate">${RYCHLOSTI.map((q) => `<option value="${q}"${q === this.rate ? ' selected' : ''}>${q}×</option>`).join('')}</select></label>${this.typ === 'bana' ? '' : `<label><input type="checkbox" data-p="sleduj"${this.sleduj ? ' checked' : ''}> Sledovať ${this.typ === 'peso' ? 'hráča' : 'vlak'}</label>`}</div><p class="pm-i"></p><div class="pm-k" aria-live="polite" hidden></div><h3>Kroky v poradí</h3><ol></ol>` : ''}`; this.zoznam(); this.mapka(); this.info();
  }
  zoznam(posun) {
    const e = this.h.esc, o = this.el.querySelector('ol'); if (!o) return; const h = this.el.querySelector('[data-p=hraj]'); h.textContent = this.ide ? 'Zastaviť' : this.hot ? 'Spustiť znova' : this.m || this.akt >= 0 ? 'Pokračovať' : 'Spustiť simuláciu'; this.el.querySelector('[data-p=dalsi]').disabled = this.hot;
    o.innerHTML = this.E.map((q, i) => `<li class="${i === this.akt ? 'a' : i < this.i ? 'h' : ''}${q.nema ? ' n' : ''}"><button data-p="krok" data-i="${i}"${this.typ === 'bana' ? ' disabled' : ''} style="--f:${FARBA[q.typ]}"><em>${i + 1}</em><span><small>${q.typ === 'radio' && q.c ? 'Zadanie ' + q.c : q.typ === 'miesto' && q.c ? 'Úloha ' + q.c : SLOVO[q.typ]}${q.kde ? ', ' + e(q.kde) : ''}${this.typ === 'vlak' ? ' · ' + km(q.d) : ''}</small><b>${e(q.n)}</b></span></button><p>${this.opis(q)}</p></li>`).join('');
    const k = this.el.querySelector('.pm-k'), q = this.E[this.akt]; k.hidden = !q; if (q) { k.style.setProperty('--f', FARBA[q.typ]); k.innerHTML = `<b>${this.akt + 1}. ${e(q.n)}</b><p>${this.opis(q)}</p>`; } if (posun) { const a = o.querySelector('.a'); if (a) o.scrollTop = a.offsetTop - o.offsetTop - 8; } this.info();
  }
}
window.MYTN_PRIEBEH = (h) => new Priebeh(h);
