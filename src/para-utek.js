// Útek so Šľachtičnou z depa Prievidza: tri výhybky, dve hliadky na trati a policajný motorový vozík, ktorý ide presne tou istou cestou ako rušeň.
// Dva smery polícia zatvorila, tretí je voľný. Misia nie je v jazde online, výhybky sa preto prestavia len v hre tohto hráča a vlakom ostatných sa cesta nemení.
import * as THREE from 'three';
import { Stojan } from './drezina-utek.js';
import { miesto, svetom } from './pokracovanie.js';

/** smery z Prievidze: e = koľaj trate, d = ktorým smerom sa z Prievidze odchádza, stop = kde na nej stojí hliadka, hotovo = kde je rušeň zachránený (metre od začiatku koľaje) */
export const SMERY = [{ n: 'Nitrianske Pravno', e: 9573, d: 1, stop: 520, hotovo: 640 }, { n: 'Handlová', e: 9521, d: -1, stop: 400, hotovo: 430 }, { n: 'Chynorany', e: 9524, d: -1, stop: 440, hotovo: 470 }];
/** výhybky s pákou: k = koniec koľaje, z ktorého sa volí cesta, v = [koľaj, čo je na tabuľke] */
export const VYHYBKY = [
  { id: 'trat', k: 9542 * 2 + 1, v: [[9607, 'Odstavná koľaj'], [9574, 'Trať']] },
  { id: 'stanica', k: 9573 * 2, v: [[9574, 'Depo'], [9572, 'Stanica']] },
  { id: 'juh', k: 9584 * 2 + 1, v: [[9586, 'Handlová'], [9589, 'Chynorany']] },
];
/** ostatné výhybky po ceste cez stanicu stoja správne samy: [koniec koľaje, koľaj] */
const SAMY = [[9572 * 2 + 1, 9575], [9586 * 2, 9583]];
/** koľaje medzi točňou a zhlavím, z nich sa hľadá, kde rušeň je */
const Z_DEPA = [9546, 9548, 9563, 9545, 9547, 9564, 9576];
/** naskok = o koľko sekúnd po poplachu vyrazí vozík, naj = jeho rýchlosť v m/s, T = ako rýchlo dobieha */
export const OBT_PARA = { lahka: { naskok: 330, naj: 8.5, T: 36 }, normalna: { naskok: 240, naj: 10, T: 30 }, narocna: { naskok: 170, naj: 11.5, T: 26 } };
const VIDNO = 330, CHYTIA = 45, KUS = 1.5, POL = 12.4;

/** najbližšie miesto na koľaji e: [s, vzdialenosť] */
function naKolaji(net, e, x, z) { const E = net.edges[e]; let m = [0, 1e9]; if (!E || !E.x) return m; for (let i = 1; i < E.x.length; i++) { const ax = E.x[i - 1], az = E.z[i - 1], dx = E.x[i] - ax, dz = E.z[i] - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))), l = Math.hypot(ax + dx * k - x, az + dz * k - z); if (l < m[1]) m = [E.s[i - 1] + (E.s[i] - E.s[i - 1]) * k, l]; } return m; }

export class ParaUtek {
  /** m = ParaMisia, volny = voľný smer (index do SMERY), inak náhodný; v náročnej je vždy treba cúvať cez stanicu */
  constructor(m, obt, volny, znova) {
    const h = (this.h = m.h), { net, scene, ces } = h; this.k = OBT_PARA[obt] || OBT_PARA.normalna; this.volny = volny ?? (obt === 'narocna' ? 1 + (Math.random() * 2 | 0) : Math.random() * 3 | 0); this.st = 0; this.t = this.k.naskok; this.u = 0; this.v = 0; this.stopa = []; this.dl = 0; this.poz = this.najdi(Z_DEPA); this.navrat = 0;
    this.V = VYHYBKY.map((q) => ({ ...q, st: 0 })); this.V[2].st = this.volny === 1 ? 1 : 0; this.V.forEach((q) => this.postav(q, q.st)); for (const [k, e] of SAMY) this.nastav(k, e);
    for (const q of this.V) { const e = q.k >> 1, E = net.edges[e], bod = (b) => { const s = q.k & 1 ? E.len - 3 : 3, p = net.at(e, s, {}), d = q.k & 1 ? 1 : -1, sx = p.tx * d, sz = p.tz * d; return [p.x - sz * b, p.z + sx * b, net.y(e, s), Math.atan2(-sx, -sz)]; }, vol = (b) => { const [x, z] = bod(b); return net.edges.reduce((m, F, i) => (F && F.x && i !== e && Math.abs(F.x[0] - x) < 900 && Math.abs(F.z[0] - z) < 900 ? Math.min(m, naKolaji(net, i, x, z)[1]) : m), 1e9); }, b = [2.6, -2.6].sort((a, c) => vol(c) - vol(a))[0]; q.stoj = new Stojan(scene, { uzol: 1, bod: () => bod(b) }, (x, z, y) => ces.zem(x, z, y), q.v.map((w) => w[1])); }
    // hliadky na zatvorených smeroch: auto nevidno, len dva modré majáky pri koľaji
    this.H = SMERY.map((S, i) => { if (i === this.volny) return null; const E = net.edges[S.e]; if (!E || !E.x) return null; const s = S.d > 0 ? S.stop : E.len - S.stop, p = net.at(S.e, s, {}), y = net.y(S.e, s), g = new THREE.Group(); for (const b of [-1, 1]) { const m0 = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0x2a5cff, fog: false })), hal = new THREE.Sprite(new THREE.SpriteMaterial({ map: ziara(), color: 0x3a6cff, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); m0.position.set(p.x - p.tz * b * 2.4, y + 1.7, p.z + p.tx * b * 2.4); hal.position.copy(m0.position); hal.scale.setScalar(9); const tyc = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), new THREE.MeshLambertMaterial({ color: 0x30343a })); tyc.position.set(m0.position.x, y + 0.8, m0.position.z); g.add(m0, hal, tyc); } scene.add(g); return { i, x: p.x, z: p.z, g }; });
    if (znova) return; const Z = SMERY.filter((_, i) => i !== this.volny).map((q) => q.n); h.snd.beep(520, 0.15); h.radio('Rušňovodič Karol', `Zistili, že Šľachtičná je preč! Počúvam ich na vysielačke: jedna hliadka čaká na trati smerom na ${Z[0]}, druhá na ${Z[1]}. Výhybky nechali prehodené proti tebe a vozík si už chystajú. Prehoď si ich a uteč.`);
  }
  /** stav úteku na pokračovanie po obnovení stránky; zo stopy rušňa stačí kus od vozíka ďalej */
  uloz() { const { net } = this.h, c = (x) => Math.round(x * 100) / 100, L = this.stopa.slice(Math.max(0, (this.iV || 0) - 12)); return { volny: this.volny, st: this.st, t: c(this.t), u: c(this.u), v: c(this.v), dl: c(this.dl), s: L.map((q) => [c(q.u), q.e, c(q.s), q.d, ...miesto(net, q.x, q.z)]), V: this.V.map((q) => q.st), H: this.H.map((H) => (H && H.videl ? 1 : 0)) }; }
  obnov(d) {
    const { net } = this.h; Object.assign(this, { st: d.st, t: d.t, u: d.u, v: d.v, dl: d.dl, iV: 0 }); this.stopa = d.s.filter((q) => net.edges[q[1]]).map(([u, e, s, k, a, b]) => { const [x, z] = svetom(net, [a, b]); return { u, e, s, d: k, x, z }; });
    this.V.forEach((q, i) => this.postav(q, d.V[i])); this.H.forEach((H, i) => { if (H) H.videl = d.H[i]; }); this.sleduj();
  }

  // ---------------------------------------------------------------- koľaje
  /** kde je stred rušňa: { e, s } na najbližšej z koľají L, alebo null */
  najdi(L) { const { loko, net } = this.h; let n = null; for (const e of L) { const [s, m] = naKolaji(net, e, loko.x, loko.z); if (!n || m < n.m) n = { e, s, m }; } return n && n.m < 6 ? n : null; }
  nastav(k, e) { const { net } = this.h, o = net.links.get(k), i = o ? o.findIndex((x) => x >> 1 === e) : -1; if (i >= 0) net.state.set(k, i); }
  postav(q, st) { q.st = st; this.nastav(q.k, q.v[st][0]); }
  /** jazda proti hrotu výhybku prestaví sama, tabuľka to musí ukázať */
  precitaj(q) { const { net } = this.h, o = net.links.get(q.k), e = o ? o[Math.min(net.state.get(q.k) || 0, o.length - 1)] >> 1 : -1, i = q.v.findIndex((w) => w[0] === e); if (i >= 0) q.st = i; }
  /** stojí niektorá časť rušňa na výhybke? */
  obsadena(q) { const { net, loko } = this.h, e = q.k >> 1, p = net.at(e, q.k & 1 ? net.edges[e].len : 0, {}); return Math.hypot(p.x - loko.x, p.z - loko.z) < POL + 1; }
  /** koľko metrov je od rušňa k výhybke q */
  kVyhybke(q) { const { net, loko } = this.h, e = q.k >> 1, p = net.at(e, q.k & 1 ? net.edges[e].len : 0, {}); return Math.max(0, Math.hypot(p.x - loko.x, p.z - loko.z) - POL); }
  /** výhybka, pri ktorej páke hráč stojí */
  priPake(x, z) { return this.V.find((q) => Math.hypot(q.stoj.x - x, q.stoj.z - z) < 2.8); }
  prehod(q) { if (this.obsadena(q)) return this.h.toast('Rušeň stojí na výhybke, najprv s ním popojdi.', 'bad'); this.postav(q, 1 - q.st); this.h.snd.hit(0.5, 140); this.h.toast(`Výhybka teraz vedie: <b>${q.v[q.st][1]}</b>.`); }
  /** koľko metrov po trati v smere i už rušeň je, inak -1 */
  po(i) { const S = SMERY[i], p = this.poz; if (!p || p.e !== S.e) return -1; return S.d > 0 ? p.s : this.h.net.edges[S.e].len - p.s; }

  // ---------------------------------------------------------------- priebeh
  sleduj() {
    const { net } = this.h, p = this.poz; if (!p) { this.poz = this.najdi(Z_DEPA); return; } const L = [p.e]; for (const k of [p.e * 2, p.e * 2 + 1]) for (const n of net.links.get(k) || []) { const a = n >> 1; L.push(a); const E = net.edges[a]; if (E && E.len < 14) for (const o of net.links.get(n ^ 1) || []) L.push(o >> 1); } const q = this.najdi(L); if (!q) return; const E0 = net.edges[p.e]; if (q.e !== p.e && p.s > 0.6 && p.s < E0.len - 0.6 && naKolaji(net, p.e, this.h.loko.x, this.h.loko.z)[1] < 0.4) q.e = p.e, q.s = naKolaji(net, p.e, this.h.loko.x, this.h.loko.z)[0]; this.poz = q;
    const { x, z } = this.h.loko, l = this.stopa[this.stopa.length - 1]; if (l && Math.hypot(x - l.x, z - l.z) < KUS) return; if (l) this.dl += Math.hypot(x - l.x, z - l.z); const c = { u: this.dl, x, z, e: q.e, s: q.s, d: l ? (q.e === l.e ? Math.sign(q.s - l.s) || l.d : q.s < net.edges[q.e].len / 2 ? 1 : -1) : 1 }; this.stopa.push(c);
  }
  /** vráti '', 'chyteny' alebo 'usiel' */
  krok(dt, T) {
    this.sleduj(); const { loko, snd, toast, radio } = this.h; for (const q of this.V) this.precitaj(q); this.blik(dt, T);
    if (this.po(this.volny) > SMERY[this.volny].hotovo) return 'usiel';
    for (const H of this.H) if (H) { const d = Math.hypot(H.x - loko.x, H.z - loko.z); if (d < CHYTIA) { this.zle = 2 + H.i; return 'chyteny'; } if (d < VIDNO && !H.videl && this.po(H.i) > 40) { H.videl = 1; snd.beep(520, 0.15); toast('<b>Pred tebou blikajú modré majáky!</b> Tade cesta nevedie, zastav a vráť sa.', 'bad'); } }
    if (!this.st) { if ((this.t -= dt) <= 0) { this.st = 1; this.u = 0; this.v = 0; snd.beep(520, 0.15); radio('Policajná vysielačka', 'Vozík je na koľaji. Ideme po ich stope, ďaleko sa nedostanú.'); } return ''; }
    const g = this.medzera, c = Math.max(1.5, Math.min(this.k.naj, g / this.k.T)); this.v += Math.max(-2 * dt, Math.min(1.1 * dt, c - this.v)); this.u = Math.min(this.dl, this.u + this.v * dt); const V = this.vozik(dt); if (!V) return '';
    const bl = Math.hypot(V.x - loko.x, V.z - loko.z); if (g < 4 || (bl < POL + 4 && this.naKolajiRusna(V))) { this.zle = 1; return 'chyteny'; } return '';
  }
  /** na ktorej výhybke je teraz práca: 0 pri depe, 1 na zhlaví, 2 za stanicou */
  get usek() { const e = this.poz ? this.poz.e : 0; return e === 9573 ? 1 : [9572, 9575, 9584, 9586, 9589, 9583, 9521, 9524].includes(e) ? 2 : 0; }
  /** hra druhého hráča: stav úteku príde zo správy vodiča */
  zoSpravy(U, M) { this.V.forEach((q, i) => { if (q.st !== U[2 + i]) this.postav(q, U[2 + i]); }); if (U[5] && !this.st) this.h.radio('Policajná vysielačka', 'Vozík je na koľaji. Ideme po ich stope, ďaleko sa nedostanú.'); this.st = U[5]; this.med = U[6]; if (M && this.h.net.edges[M[0]]) this.cudz = { e: M[0], s: M[1], d: M[2], v: M[3] }; }
  krokDruhy(dt, T) { this.blik(dt, T); const c = this.cudz; if (!c) return; if (!this.muv) this.muv = this.h.vozik(); c.s = Math.max(0.1, Math.min(this.h.net.edges[c.e].len - 0.1, c.s + c.d * c.v * dt)); this.muv.krok({ P: [[c.e, c.d]], e: c.e, s: c.s, d: c.d }, c.v, dt); }
  blik(dt, T) { for (const q of this.V) q.stoj.krok(dt, q.st); for (const H of this.H) if (H) H.g.children.forEach((o, i) => { if (i % 3 < 2) o.visible = Math.sin(T * 9 + (i > 2 ? Math.PI : 0)) > -0.1; }); }
  get medzera() { if (this.med !== undefined) return this.med; return this.dl - this.u - POL - 3; }
  /** stojí vozík na tej istej koľaji ako rušeň, nie na vedľajšej? */
  naKolajiRusna(V) { const p = this.poz; if (!p) return false; return naKolaji(this.h.net, p.e, V.x, V.z)[1] < 1.2; }
  vozik(dt) {
    const L = this.stopa; if (L.length < 6) return null; let a = this.iV || 0; if (L[a] && L[a].u > this.u) a = 0; while (a < L.length - 1 && L[a + 1].u <= this.u) a++; this.iV = a; const c = L[a], P = []; for (let i = a; i >= 0 && P.length < 5; i--) { const q = L[i]; if (P.length && q.d !== P[0][1] && q.e === P[0][0]) break; if (!P.length || P[0][0] !== q.e) P.unshift([q.e, q.d]); }
    const E = this.h.net.edges[c.e]; if (!this.muv) this.muv = this.h.vozik(); const s = Math.max(0.1, Math.min(E.len - 0.1, c.s + c.d * Math.min(KUS, this.u - c.u))); this.muvP = { e: c.e, s, d: c.d }; this.muv.krok({ P, e: c.e, s, d: c.d }, this.v, dt); return c;
  }
  /** čo má hráč teraz robiť: [text, tlačidlá] */
  teraz(na, x, z) {
    const K = [], [A, B, C] = this.V, p = this.poz, po = [0, 1, 2].map((i) => this.po(i)), pk = na ? null : this.priPake(x, z); if (pk) { K.push(['Prehodiť výhybku', () => this.prehod(pk)]); return [`Stojíš pri páke. Výhybka vedie: ${pk.v[pk.st][1]}. Prehodíš ju tlačidlom.`, K]; } const zle = this.H.find((H) => H && H.videl && po[H.i] > 0); if (zle) return ['Pred tebou je hliadka. Zastav, vráť sa za výhybku a skús iný smer.', K];
    if (!na) return ['Páka výhybky je pri svietiacej tabuľke vedľa koľaje. Potom sa vráť na rušeň.', K];
    const m = (q) => { const d = this.kVyhybke(q); return `${d < 60 ? Math.round(d / 5) * 5 : Math.round(d / 50) * 50} m`; }, vys = [9542, 9574, 9607, 9606, 9604].includes(p && p.e) || (p && Z_DEPA.concat(9571, 9558, 9543, 9541).includes(p.e)); if (vys) return [[9607, 9606, 9604].includes(p.e) ? 'Toto je odstavná koľaj, tadiaľ sa neujde. Cúvni za výhybku a prehoď ju.' : A.st ? 'Výhybka vedie na trať. Choď ďalej.' : `Odíď z depa. Vpredu asi ${m(A)} je výhybka so svietiacou tabuľkou a vedie na odstavnú koľaj. Zastav pred ňou, zoskoč a prehoď páku.`, K];
    if (p && p.e === 9573) return [B.st ? 'Výhybka za tebou vedie do stanice. Cúvaj cez stanicu na juh. Ak chceš na Nitrianske Pravno, choď rovno.' : `Rovno vedie trať na Nitrianske Pravno. Na Handlovú a Chynorany ${this.obsadena(B) ? 'zastav, keď celý rušeň prejde za výhybku' : `zastav hneď, výhybka je ${m(B)} za tebou`}, zoskoč, prehoď ju na Stanicu a cúvaj.`, K];
    if (p && (p.e === 9572 || p.e === 9575 || p.e === 9584)) return [`Cúvaj cez stanicu na juh. Asi ${m(C)} za tebou je posledná výhybka, teraz vedie smerom: ${C.v[C.st][1]}. Zastav pred ňou a rozhodni sa, či ju prehodíš.`, K]; return ['Uteč po trati, kým sa hliadke nestratíš.', K];
  }
  /** ukazovateľ náskoku: [trieda, šírka, text] */
  naskok() { if (!this.st) return ['poz', 20, 'Polícia chystá motorový vozík']; const g = Math.max(0, this.medzera); return [g < 60 ? 'zle' : 'poz', Math.max(5, Math.min(100, 110 - g / 4)), g < 60 ? 'Vozík je tesne za tebou!' : `Vozík ide po tvojej stope, ${Math.round(g / 50) * 50 || 50} m za tebou`]; }
  zrus() { for (const q of this.V) q.stoj.zmaz(); for (const H of this.H) if (H) { this.h.scene.remove(H.g); H.g.traverse((o) => { if (o.geometry && !o.isSprite) o.geometry.dispose(); if (o.material) o.material.dispose(); }); } if (this.muv) this.muv.zrus(); this.muv = null; }
}
let zi = null; function ziara() { if (zi) return zi; const T = 32, d = new Uint8Array(T * T * 4); for (let i = 0; i < T * T; i++) { const k = Math.max(0, 1 - Math.hypot(i % T - 15.5, (i / T | 0) - 15.5) / 15.5) ** 2 * 255; d.set([k, k, k, 255], i * 4); } zi = new THREE.DataTexture(d, T, T); zi.needsUpdate = true; zi.magFilter = THREE.LinearFilter; return zi; }
