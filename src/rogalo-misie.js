// Tri misie s motorovým rogalom z letiska Lisková: Obhliadka vlakov nad Mondi SCP, Strom na trati a Súčiastka pre rýchlik. Odomkne ich kúpa letiska.
// Kroky, texty, odpovede aj odmeny posiela server (includes/letisko-liskova.php), ten overuje polohu, čas a odpoveď. Tu je len priebeh a veci na zemi: vagóny s drevom, spadnutý strom a kríž na lúke.
import * as THREE from 'three';
import { Builder } from './build.js';
import { suma } from './misie.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM } from './modely/vagony/materialy.js';
import { vUniforme } from './spoluhraci.js';
import { miesto, svetom } from './pokracovanie.js';

const pauza = (ms) => new Promise((r) => setTimeout(r, ms)), VLECKA = [[19.32555, 49.08104], [19.32791, 49.08149]], TEPLA = [19.41659, 49.09974], VLACHY = [19.4744767, 49.0878637], LUKA = [19.41659, 49.10082];
const cas = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export class RogaloMisie {
  /** h = rozhranie letiska a api(telo), profil(p); l = LetiskoLiskova */
  constructor(h, l) { Object.assign(this, { h, l, D: null, r: null, i: 0, V: null, ide: 0, O: null, tN: 0 }); }
  bod([lo, la]) { return [this.h.net.X(lo * 1e7), this.h.net.Z(la * 1e7)]; }
  /** či je letisko hráčovo a stav misií, načíta sa v okolí letiska aj stanice Lisková zastávka */
  tik(dt) { const { S } = this.h; if (this.O && (!S.run || (this.O.t -= dt) <= 0)) this.O = null; if (!this.h.uid || !S.run || !this.l.okolie) { this.tN = 0; return; } if ((this.tN -= dt) <= 0) { this.tN = this.l.moj() ? 120 : 20; this.nacitaj(); } }
  async nacitaj() { try { const D = await this.h.api({ akcia: 'rogalo' }); if (D && Array.isArray(D.m)) this.D = D; } catch { /* skúsi sa znova */ } }
  /** tlačidlá na začatie misií; bez kúpy ani v zatvorenom letisku nie sú */
  tlacidla() { const { D } = this, { esc } = this.h; return !D || !D.ma || D.zatv || this.r || this.ide ? [] : D.m.filter((q) => !q.dnes).map((q) => ({ t: `${esc(q.n)}, ${suma(q.eur)}`, f: () => this.start(q.id) })); }
  veta() { const { D } = this; if (!D || !D.ma) return ''; if (D.zatv) return ' Misie sú zamknuté, lebo na dotáciu neboli peniaze. Letisko otvoríš v časti Moje impérium.'; return D.m.every((q) => q.dnes) ? ' Misie máš na dnes hotové, ďalšie budú zajtra.' : ' Alebo si vyber misiu.'; }
  async start(id) {
    const { h, l } = this; if (this.ide || this.r) return; this.ide = 1; this.O = null; try {
      if (l.J && l.J.let) throw new Error('Misiu začneš na zemi pri hangári.'); const r = await h.api({ akcia: 'rzac', m: id }); if (l.J && Math.hypot(l.J.T.x - l.sx, l.J.T.z - l.sz) > 900) await l.naLetisko('liskova'); if (l.J) l.J.m = this; else if (!l.sadni(this)) { h.api({ akcia: 'rzrus' }).catch(() => {}); throw new Error('Najprv príď k rogalu.'); }
      Object.assign(this, { r, i: 0, od: performance.now(), hl: '', zle: new Set() }); h.snd.radio(0.6); h.toast(h.esc(r.t));
    } catch (e) { h.toast(h.esc(e.message), 'bad'); } finally { this.ide = 0; }
  }
  // ---- pokračovanie po obnovení stránky (src/pokracovanie.js); krok a čas pozná server
  get nazovMisie() { return 'motorového rogala'; }
  ulozStav() { const { r, l } = this; if (!r) return this.ide ? undefined : null; if (!l.J || l.J.caka) return undefined; const { net } = this.h, L = l.J, T = L.T; return { z: r.z, d: { m: miesto(net, T.x, T.z), y: T.y + net.raw.h0, T: { a: T.a, v: T.v, p: T.p, r: T.r, ot: T.ot }, let: L.let, vz: L.vz, vzlet: L.vzlet || 0, km: L.km, tret: L.tret } }; }
  async pokracuj(d, o) {
    const { h, l } = this, { net, land } = h; this.ide = 1; try {
      if (!l.moj()) { const D = await h.api({ akcia: 'rogalo' }); if (D && Array.isArray(D.m)) this.D = D; }
      await l.naLetisko('liskova'); await h.presunBod(...d.m); const [x, z] = svetom(net, d.m); for (let i = 0; i < 200 && !land.at(x, z); i++) await pauza(100); if (!land.at(x, z)) throw new Error('Okolie sa nepodarilo načítať, skús to znova.');
      const L = l.sadni(this); if (!L) throw new Error('K rogalu sa nepodarilo vrátiť, skús to znova.'); Object.assign(L.T, d.T, { x, z, y: d.let ? d.y - net.raw.h0 : land.y(x, z) }); Object.assign(L, { let: d.let, vz: d.vz, vzlet: d.vzlet, km: d.km, tret: d.tret, cas: 10, tV: 0, ly: d.T.a }); h.look.yaw = d.T.a; Object.assign(this, { r: o.r, i: o.i, od: performance.now() - o.ubeh, hl: '', zle: new Set() });
    } finally { this.ide = 0; }
  }
  get k() { return this.r && this.r.kroky[this.i]; }
  /** kam ukazuje šípka */
  ciel() {
    const k = this.k; if (!k) return null; if (k.typ === 'hladaj') { const T = this.l.J.T, t = this.bod(TEPLA), za = T.x > t[0] - 300, q = za ? this.bod(VLACHY) : t; return { x: q[0], z: q[1], n: za ? 'Liptovské Vlachy' : 'Liptovská Teplá' }; }
    const q = k.p ? this.bod(k.p) : this.r.vec.strom ? this.bod(this.r.vec.strom) : null; return q && { x: q[0], z: q[1], n: k.n };
  }
  miesto() { const k = this.k; return this.bod(k.p || this.r.vec.strom); }
  krok(L) {
    const k = this.k; if (!k) return; this.veci(); if (this.ide) return; const [x, z] = this.miesto(), D = Math.hypot(L.T.x - x, L.T.z - z); this.d = D;
    if ((k.typ === 'let' || k.typ === 'hladaj') && L.let && D < k.r && L.ag < k.v) this.posli({}); else if (k.typ === 'pristan' && D < k.r && !L.let && L.T.v < 0.3 && L.vzlet) this.posli({});
  }
  /** ohlási krok; server musí najprv dostať čerstvú polohu */
  async posli(b) {
    const { h } = this, r = this.r, i = this.i; if (this.ide || performance.now() < (this.po || 0)) return; this.ide = 1; try {
      const on = h.online(); let o = null, ch = null; for (let n = 0; n < 3 && !o; n++) { if (n) await pauza(2200); if (this.r !== r) return; try { for (let q = 0; q < 40 && on.bezi; q++) await pauza(100); await on.sync(); o = await h.api({ akcia: 'rkrok', i, ...b }); } catch (e) { ch = e; } } if (this.r !== r) return; if (!o) throw ch;
      if (o.nie) { this.hl = o.nie; this.zle.add(b.odp); h.snd.beep(300, 0.2); return; } if (o.hotovo) return this.hotovo(r, o); this.i = o.i; this.hl = ''; this.zle.clear(); h.snd.beep(990, 0.2); h.snd.radio(0.5); h.toast(h.esc(this.k.t));
    } catch (e) { this.po = performance.now() + 6000; h.toast(h.esc(e.message), 'bad'); } finally { this.ide = 0; }
  }
  hotovo(r, o) { const { h, l } = this; if (l.J) l.J.m = null; this.r = null; this.uprac(); if (o.profil) h.profil(o.profil); if (o.stav) this.D = o.stav; h.snd.beep(990, 0.3); this.O = { t: 40, n: r.n, e: `${suma(o.eur)} a ${o.xp} XP`, x: (r.id === 'suciast' ? 'Rušňovodič prevzal ventil, rýchlik o chvíľu pôjde ďalej.' : r.id === 'scp' ? 'Papiereň vie, koľko dreva má na vlečke.' : 'Vlaky stoja v bezpečí a čata už strom píli.') + (o.mes ? ' Prišiel si neskoro, preto je odmena o 30 % nižšia.' : '') }; h.toast(`Misia ${h.esc(r.n)} je splnená, dostal si ${suma(o.eur)}.`, 'ok'); }
  /** hráč vystúpil, vrátil sa alebo havaroval */
  prerus(d) { const { h, l } = this; if (!this.r) return; const n = this.r.n; this.r = null; if (l.J) l.J.m = null; this.uprac(); h.api({ akcia: 'rzrus' }).then((D) => { if (D && D.m) this.D = D; }).catch(() => {}); if (d !== 'koniec') setTimeout(() => h.toast(`Misia ${h.esc(n)} sa skončila. Začať ju môžeš znova pri rogale.`, 'bad'), 60); }
  /** vysledok po misii, ukáže sa v paneli rogala */
  vysledok() { const O = this.O; return O && { nadpis: 'Misia je splnená', pod: O.e, text: O.x, volby: [{ t: 'Rozumiem', main: 1, f: () => { this.O = null; } }] }; }
  panel(L, volby) {
    const { esc } = this.h, r = this.r, k = this.k; if (!k) return { nadpis: 'Motorové rogalo', text: '', volby }; const z = r.min ? r.min * 60 - (performance.now() - this.od) / 1000 : 0, lim = r.min ? (z > 0 ? ` Ostáva ${cas(z)}.` : ' Meškáš, odmena bude nižšia.') : '';
    let t = esc(k.t); if (this.ide) t = 'Vysielačka: chvíľu počkaj, overuje sa.'; else if (k.typ === 'otazka') { if (this.hl) t = esc(this.hl); } else if (!L.let && !(k.typ === 'pristan' && this.d < k.r)) t += ' ' + L.teraz(); else if (k.typ === 'pristan') t = this.d < 900 ? L.let ? `Drž ${this.h.touch ? 'kruh dole' : 'S'}, klesaj a pristaň na voľnej ploche. Tesne nad zemou rogalo samo spomalí.` : L.teraz() : t; else if (this.d < k.r && L.ag > k.v) t = `Si na mieste, ale príliš vysoko. Klesni pod ${k.v} m.`;
    const O = k.typ === 'otazka' && !this.ide ? k.o.map((o, j) => ({ t: esc(o), f: () => this.posli({ odp: j }), j })).filter((q) => !this.zle.has(q.j)) : []; return { nadpis: esc(r.n), pod: `${this.i + 1}/${r.kroky.length}`, text: `<b>Teraz:</b> ${t}${lim}`, volby: [...O, ...volby.slice(0, O.length ? 1 : 2)] };
  }
  // ------------------------------------------------------------ veci na zemi
  veci() {
    if (this.V) return; const { land, net } = this.h, v = this.r.vec, b = v.vagony ? VLECKA[0] : v.strom || LUKA, [x, z] = this.bod(b); if (!land.at(x, z)) return; const G = (this.V = new THREE.Group()), m = (this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true })), y = (X, Z) => net.yNear(X, Z, 6) ?? land.y(X, Z);
    if (v.vagony) {
      const e = this.bod(VLECKA[1]), l = Math.hypot(e[0] - x, e[1] - z), ux = (e[0] - x) / l, uz = (e[1] - z) / l, g = this.vagon(); for (let i = 0; i < v.vagony; i++) { const s = 18 + i * 15.4, q = new THREE.Mesh(g, m); q.position.set(x + ux * s, y(x + ux * s, z + uz * s), z + uz * s); q.rotation.y = Math.atan2(ux, uz); q.castShadow = true; G.add(q); }
    } else if (v.strom) {
      const B = new Builder(); B.rod([-7.5, 0.5, 0], [6, 0.62, 0], 0.2, 0x6b4a30, 8); B.rod([-7.7, 0.5, 0], [-7.45, 0.5, 0], 0.24, 0xd9b27a, 8); for (let i = 0; i < 6; i++) B.geo(new THREE.ConeGeometry(2.3 - i * 0.33, 2.9, 9).rotateZ(-Math.PI / 2), i % 2 ? 0x2f5a34 : 0x376a3b, new THREE.Matrix4().setPosition(-3.6 + i * 2, 0.75, 0)); const q = new THREE.Mesh(B.build(), m); q.rotation.y = v.strom[2]; q.position.set(x, y(x, z), z); q.castShadow = true; G.add(q);
    } else {
      const B = new Builder(); for (const s of [0, Math.PI / 2]) { const c = Math.cos(s), k = Math.sin(s), P = []; for (let i = -6; i <= 6; i += 2) for (const w of [-0.7, 0.7]) P.push([c * i - k * w, land.y(x + c * i - k * w, z + k * i + c * w) - land.y(x, z) + 0.1, k * i + c * w]); for (let i = 0; i < 6; i++) { const a = P[2 * i], b2 = P[2 * i + 1], c2 = P[2 * i + 3], d = P[2 * i + 2]; B.quad(a, b2, c2, d, 0xff6a13); } } const q = new THREE.Mesh(B.build(), m); q.position.set(x, land.y(x, z), z); G.add(q);
      const p = sprievodca(HM, { ...vUniforme(5), prazdne: 1 }), X = x + 9, Z = z + 7; p.position.set(X, land.y(X, Z), Z); p.rotation.y = 0.9; G.add(p);
    } this.h.scene.add(G);
  }
  /** plošinový vagón s guľatinou, 14 m */
  vagon() {
    if (this.g) return this.g; const b = new Builder(), DR = [0x9a7148, 0x8a6440, 0xa87d50]; b.box(0, 1.2, 0, 2.7, 0.24, 13.6, 0x6e2f26); b.box(0, 0.95, 0, 0.5, 0.3, 12, 0x3b3532); for (const z of [-4.7, 4.7]) { b.box(0, 0.62, z, 2, 0.3, 2.4, 0x2b2a29); for (const e of [-0.9, 0.9]) for (const s of [-0.75, 0.75]) b.rod([s - 0.06, 0.46, z + e], [s + 0.06, 0.46, z + e], 0.46, 0x3a3634, 12); }
    for (const z of [-6, -2.2, 2.2, 6]) for (const s of [-1.3, 1.3]) b.rod([s, 1.3, z], [s, 3.3, z], 0.055, 0x3b3532); for (const s of [-1.1, 1.1]) for (const e of [-7, 7]) b.rod([s * 0.8, 1.05, e * 0.97], [s * 0.8, 1.05, e * 1.04], 0.17, 0x2b2a29, 8); for (const z of [-4.1, 0, 4.1]) for (let r = 0; r < 4; r++) for (let i = 0; i < 5 - (r % 2); i++) b.rod([-0.98 + (r % 2) * 0.24 + i * 0.49, 1.58 + r * 0.42, z - 1.9], [-0.98 + (r % 2) * 0.24 + i * 0.49, 1.58 + r * 0.42, z + 1.9], 0.235, DR[(i + r) % 3], 7); return (this.g = b.build());
  }
  uprac() { if (this.V) { this.h.scene.remove(this.V); this.V.traverse((o) => { if (o.isMesh && o.geometry !== this.g && o.material === this.mat) o.geometry.dispose(); }); this.V = null; } }
}
