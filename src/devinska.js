// Misie z automobilky v Devínskej Novej Vsi (data/misie-devinska.json): kľúč, na ktorý žmurkne jedno z dvesto áut (Ktoré auto žmurklo?), vozne pre výrobnú linku (Linka nesmie zastať) a fotograf pri trati (Zajtrajšia fotka).
// Priebeh dopĺňa triedu RadioMisie (src/radio-misie.js). Pri linke môže stáť druhý hráč, jeho panel kreslí src/karci.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { DIELY, KOL, LINKA, VYKLAD, poradie } from './devinska-ulohy.js';

/** dosah kľúča v metroch, o koľko treba vlak popotiahnuť a koľkokrát sa dá pomýliť */
export const DOSAH = 45, KUS = 80, OMYLOV = 3;
/** rampa pri montáži: koľaj, meter, presnosť zastavenia a ako dlho linka vydrží */
export const RAMPA = { e: 116, s: 204 }, PRI = 3, ZASOBA = 240;
/** stanovištia fotografa: koľaj, meter prvého, rozostup, počet; presnosť v metroch, najvyššia rýchlosť a koľko záberov sa pokazí samo */
export const FOTO = { e: 220, s: 700, po: 110, n: 5, ok: 1.5, v: 6, kaz: 2 };
const mat = new THREE.MeshLambertMaterial({ vertexColors: true }), m0 = (d) => Math.max(0, Math.round(d / 5) * 5), cis = (d) => (Math.round(Math.abs(d) * 10) / 10).toFixed(1).replace('.', ',');
/** metre bodu p za kotvou (a, sm) v smere jazdy, záporné = ešte k nej nedošiel */
const poKolaji = (a, sm, p) => ((p.x - a.x) * a.tx + (p.z - a.z) * a.tz) * sm;
/** ako ďaleko je každý vozeň od rampy, bez smeru; volá to aj hra druhého hráča */
export const odRampy = (net, voz) => { if (!net.edges[RAMPA.e]) return []; const a = net.at(RAMPA.e, RAMPA.s, {}); return voz.map((w) => Math.hypot(w.G.position.x - a.x, w.G.position.z - a.z)); };
const POKAZ = ['Cvak! Lenže do záberu vošla hus. Pri ďalších zástavách ešte raz.', 'Cvak! Pekné, ale cez auto prešiel človek s rebríkom. Ešte raz.'];

export function pridajDevinsku(P) {
  const kP = P.kPrameni, M = { dnvlinka: RAMPA, dnvfoto: FOTO };
  P.kPrameni = function (k) {
    const C = M[k]; if (!C) return kP.call(this, k); const { net, trat } = this.h, c = net.edges[C.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 3600)) { const d = (C.s - q.from) * q.sign; if (q.e === C.e && d >= 0 && d <= q.len + 0.01) return { e: C.e, s: C.s, sm: q.sign, d: q.d0 + d }; } return null;
  };

  // ------------------------------------------------------------ Ktoré auto žmurklo?
  P.z_dnvkluc = function () {
    const { trat } = this.h, V = this.h.vlak().voz, dl = this.h.dlzka(); if (V.length < 2) return null;
    for (const x of this.h.pred()) { if (x.d < Math.max(700, trat.brzdna) || x.d + dl + 80 > trat.h.koniec()) continue; const b = trat.bod(x.d); if (!b) continue; const w = 1 + Math.floor(Math.random() * (V.length - 1)); return { ...b, d: x.d, bk: this.bok(b, 4.5) || 1, w, zo: (Math.random() < 0.5 ? -1 : 1) * V[w].z.len * 0.28, mylka: 0, bl: 0, od: null, t: `Riaditeľov šofér stojí s kľúčom pri koľaji v stanici ${this.h.net.stations[x.st].name}. Kľúč dosiahne len na pár áut. Zastav pri ňom, stlač kľúč a v zrkadle hľadaj auto, ktoré blikne.` }; } return null;
  };
  P.s_dnvkluc = function (s) { const [x, z] = this.bod(s, 0, s.bk * 4.5); this.clovek(s, x, z, s.y, { ciapka: 0x1f2430 }).cakaj(1e9, 'volny', Math.atan2(-s.a.tx, -s.a.tz)); };
  /** metre schovaného auta za človekom s kľúčom */
  P.autoKluc = function (s) { const w = this.h.vlak().voz[s.w]; return w ? poKolaji(s.a, s.sm, w.G.localToWorld(new THREE.Vector3(0, 0, s.zo))) : 1e9; };
  P.smerovky = function (s, ano) {
    const w = this.h.vlak().voz[s.w]; if (!w) return; if (!s.zmig) { if (!ano) return; const b = new Builder(); for (const x of [-1.62, 1.62]) for (const y of [1.75, 3.35]) for (const z of [-1.8, 1.8]) b.box(x, y, s.zo + z, 0.14, 0.3, 0.42, 0xff9a1a); s.zmig = new THREE.Mesh(b.build(), new THREE.MeshBasicMaterial({ vertexColors: true })); w.G.add(s.zmig); } s.zmig.visible = !!ano;
  };
  const up = P.uprac; P.uprac = function (s) { if (s.zmig) { s.zmig.removeFromParent(); s.zmig.geometry.dispose(); s.zmig.material.dispose(); s.zmig = null; } up.call(this, s); };
  P.k_dnvkluc = function (s, dt, v, d) {
    const ja = this.h.S.dist, sofer = 'Riaditeľov šofér';
    if (s.bl > 0) { // kľúč je stlačený, auto v dosahu bliká
      s.bl -= dt; const sv = s.dos && (s.bl * 2.5 | 0) % 2 === 1; if (sv && !(s.zmig && s.zmig.visible)) this.h.snd.beep(1500, 0.05); this.smerovky(s, sv); s.nav = { stoj: 'Stoj a pozeraj sa do zrkadla.' }; s.txt = 'Kľúč je stlačený. Pozri do zrkadla, či niektoré auto bliká na oranžovo.'; if (s.bl > 0) return; this.smerovky(s, 0);
      s.otazka = { text: 'Bliklo niektoré auto v zrkadle?', tl: ['Áno, bliklo', 'Nič, popotiahnem'], do: this.T + 60, f: (i) => { if (i !== 0) { s.od = this.h.S.dist; return; } if (s.dos) return this.hotovo(true, `Našlo sa! Auto je na ${s.w + 1}. vozni a obrúčky v ňom cinkajú.`); if (++s.mylka >= OMYLOV) return this.hotovo(false, 'Šofér otvoril už tretie nesprávne auto. Riaditeľ kúpil nové obrúčky.'); this.h.radio(sofer, 'Otvoril som ho, ale sú v ňom len návody. Skús to inde.'); s.od = this.h.S.dist; } }; return;
    }
    if (d < -(this.h.dlzka() + 60)) return this.hotovo(false, 'Celý vlak prešiel okolo kľúča. Obrúčky prídu na svadbu poštou.'); const pos = s.od === null ? null : ja - s.od;
    if (v < 0.05 && (pos === null ? d < 30 : Math.abs(pos) > 12)) { s.nav = { stoj: 'Stoj, vyber si na paneli.' }; s.otazka = { text: 'Stojíš pri človeku s kľúčom.', tl: ['Stlačiť kľúč', 'Popotiahnuť vlak'], do: this.T + 90, f: (i) => { if (i === 0) { s.dos = Math.abs(this.autoKluc(s)) <= DOSAH; s.bl = 4; } else s.od = this.h.S.dist; } }; return; }
    if (pos === null) { s.nav = { n: 'pri človeku s kľúčom', d: Math.max(0, d), lim: d < 500 ? 25 : 0 }; s.txt = d > 30 ? 'Zastav rušňom pri človeku s kľúčom.' : 'Zastav tu.'; } else { s.nav = { n: 'o pár áut ďalej', d: Math.max(0, KUS - pos), lim: 8 }; s.txt = `Popotiahni vlak asi o ${m0(KUS - pos)} m a zastav, kľúč dosiahne na ďalšie autá.`; }
  };

  // ------------------------------------------------------------ Linka nesmie zastať
  P.z_dnvlinka = function () { const L = this.kPrameni('dnvlinka'); if (!L || L.d < 260 || this.h.vlak().voz.length < KOL) return null; const { net } = this.h; LINKA.n = 0; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), kolo: 0, bol: [], t0k: this.T, w: -1, ord: -1, s0: LINKA.meno ? LINKA.s : Math.floor(Math.random() * 6), bezD: 1, t: `Tlač vozne k rampe pri montáži. ${LINKA.meno || 'Dispečerka linky'} ti povie, ktorý vozeň treba prvý. Linka nesmie zastať.` }; };
  P.k_dnvlinka = function (s, dt, v, d) {
    const V = this.h.vlak().voz, kto = LINKA.meno || 'Dispečerka linky', u = (i) => poKolaji(s.a, s.sm, V[i].G.position); if (LINKA.meno) s.s0 = LINKA.s;
    if (s.ord < 0) { // čaká na pokyn
      const n = LINKA.n - 1, je = LINKA.meno && n >= 0 && Math.floor(n / 3) === s.kolo, sama = !LINKA.meno ? (s.kolo ? this.T - s.t0k > 2 : d < 220) : d < 150 && this.T - s.t0k > 60;
      if (je || sama) { s.ord = je ? n % 3 : poradie(s.s0)[s.kolo]; let naj = 1e9; V.forEach((_, i) => { if (i % 3 !== s.ord || s.bol.includes(i)) return; const a = Math.abs(u(i)); if (a < naj) { naj = a; s.w = i; } }); s.zas = ZASOBA; this.h.snd.beep(880, 0.08); this.h.radio(kto, `Dochádzajú ${DIELY[s.ord][2]}! Pristav k rampe ${s.w + 1}. vozeň od rušňa.`); }
      else { if (d < 60 || s.kolo) { s.nav = { stoj: `Stoj a počkaj na pokyn: ${kto}.` }; s.txt = `${kto} sleduje zásoby na linke.`; if (d < 60 && !s.kolo) s.t0k = Math.min(s.t0k, this.T - 30); } else { s.nav = { n: 'k rampe pri montáži', d: Math.max(0, d), lim: 10 }; s.txt = 'Tlač vozne k rampe najviac 10 km/h a počúvaj, čo na linke dochádza.'; } return; }
    }
    const x = u(s.w), D = DIELY[s.ord]; if (d < 200) s.zas -= dt; s.pod = Math.max(0, s.zas / ZASOBA); if (s.zas <= 0) return this.hotovo(false, `Na linke došli ${D[2]} a výroba stojí. Rozbehne sa, až keď vozne pristavia ručne.`);
    if (Math.abs(x) <= PRI && v < 0.05) { s.vyk = (s.vyk || 0) + dt; s.nav = { stoj: `Stoj, vykladajú ${D[0]}.` }; s.txt = `Pri rampe vykladajú ${D[0]}. Stoj, kým neskončia.`; if (s.vyk < VYKLAD) return; s.bol.push(s.w); s.vyk = 0; s.ord = -1; s.pod = undefined; s.t0k = this.T; if (++s.kolo >= KOL) this.hotovo(true, 'Linka ide ďalej a nezastala ani na minútu.'); return; }
    s.vyk = 0; s.nav = { n: `${s.w + 1}. vozeň k rampe`, d: Math.abs(x), lim: Math.abs(x) < 40 ? 5 : 10, spat: x > 0 ? 1 : 0 }; s.txt = `${kto}: dochádzajú ${D[2]}. ${x > 0 ? 'Vráť' : 'Posuň'} ${s.w + 1}. vozeň ${x > 0 ? 'späť ' : ''}k rampe, chýba ${cis(x)} m.`;
  };

  // ------------------------------------------------------------ Zajtrajšia fotka
  P.z_dnvfoto = function () { const L = this.kPrameni('dnvfoto'); if (!L || L.d < 120) return null; const { net } = this.h, K = Array.from({ length: FOTO.n }, (_, i) => { const m = FOTO.s + i * FOTO.po * L.sm; return { a: net.at(L.e, m, {}), y: net.y(L.e, m) }; }); return { ...L, a: K[0].a, y: K[0].y, K, i: 0, ok: 0, bk: this.bok({ a: K[0].a, sm: L.sm, e: L.e }, 5.5) || 1, bezD: 1, t: 'Pri trati čaká fotograf so zástavami. Prejdi okolo neho krokom a keď bude auto presne medzi zástavami, daj mu znamenie. Na fotke má byť už prvý máj.' }; };
  P.s_dnvfoto = function (s) {
    const G = (s.G = new THREE.Group()), k0 = s.K[0]; G.position.set(k0.a.x, k0.y, k0.a.z); const b = new Builder(); // päť dvojíc zástav, medzi nimi má byť auto
    s.K.forEach((k, i) => { const Q = { a: k.a, sm: s.sm }; for (const e of [-1, 1]) { const [x, z] = this.bod(Q, e * 4, s.bk * 3.6), y = this.h.ces.zem(x, z, k.y) - k0.y, X = x - k0.a.x, Z = z - k0.a.z, c = e > 0 ? 0xc22a24 : 0x2a4d9a, tx = k.a.tx, tz = k.a.tz; b.rod([X, y - 0.2, Z], [X, y + 4.2, Z], 0.035, 0xd8d4c8, 8); for (let j = 0; j < 6; j++) b.box(X + tx * (0.14 + j * 0.2), y + 3.75 + Math.sin(j * 1.1 + i) * 0.04, Z + tz * (0.14 + j * 0.2), 0.21, 0.8, 0.03, c, Math.atan2(-tz, tx)); } });
    const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; m.frustumCulled = false; G.add(m); this.h.scene.add(G); const [x, z] = this.bod({ a: k0.a, sm: s.sm }, 0, s.bk * 8); s.fo = this.clovek(s, x, z, k0.y, { ciapka: 0x6a5a3a }).cakaj(1e9, 'volny', this.kTrati(k0.a, s));
  };
  P.kTrati = (a, s) => Math.atan2(a.tz * s.sm * s.bk, -a.tx * s.sm * s.bk) + Math.PI;
  /** metre auta od stredu medzi zástavami i-teho stanovišťa */
  P.autoFoto = function (s) { const V = this.h.vlak().voz, w = V.find((q) => q.t && q.t.m && q.t.m.id === 'KPE') || V[0], k = s.K[Math.min(s.i, FOTO.n - 1)]; return w ? poKolaji(k.a, s.sm, w.G.position) : 1e9; };
  P.dalsieFoto = function (s, text) {
    s.i++; if (s.ok + FOTO.n - s.i < FOTO.kaz + 1) return this.hotovo(false, `${text ? text + ' ' : ''}Fotografovi došiel film. Vo filmovom týždenníku ukážu len zástavy.`); if (text) this.h.radio('Fotograf', text); const k = s.K[s.i], [x, z] = this.bod({ a: k.a, sm: s.sm }, 0, s.bk * 8); if (s.fo) s.fo.zrus().chod(x, z, 2.6).cakaj(1e9, 'volny', this.kTrati(k.a, s));
  };
  P.k_dnvfoto = function (s, dt, v, d) {
    const u = () => this.autoFoto(s), x = u(), self = this; if (x > 5) return this.dalsieFoto(s, 'Auto mi ušlo. Bežím k ďalším zástavám.');
    s.nav = { n: 'auto medzi zástavy', lim: d < 250 ? 5 : 20, get d() { return Math.max(0, -u()); } }; s.txt = d > 40 ? `Fotograf stojí o ${m0(d)} m. Choď krokom, najviac ${FOTO.v} km/h.` : `${s.i + 1}. zástavy z ${FOTO.n}: auto je ${cis(x)} m pred nimi. Choď najviac ${FOTO.v} km/h.`; if (x < -14) return;
    s.otazka = { tl: ['Cvak!', 'Vynechať'], get text() { const y = u(); return y < -0.3 ? `Auto je ${cis(y)} m pred stredom medzi zástavami.` : y > 0.3 ? `Auto je už ${cis(y)} m za stredom!` : 'Auto je presne medzi zástavami!'; }, get do() { return u() > 5 ? -1 : self.T + 30; }, f: (i) => {
      if (i) return self.dalsieFoto(s, i < 0 ? 'Auto mi ušlo. Bežím k ďalším zástavám.' : ''); const y = u(), k = Math.abs(self.h.S.v) * 3.6; self.h.snd.beep(1900, 0.03);
      if (Math.abs(y) > FOTO.ok) return self.dalsieFoto(s, `Na fotke je pol auta, chýbalo ${cis(y)} m. Bežím k ďalším zástavám.`); if (k > FOTO.v) return self.dalsieFoto(s, 'Fotka je rozmazaná, choď pomalšie. Bežím k ďalším zástavám.'); if (s.ok++ < FOTO.kaz) return self.dalsieFoto(s, POKAZ[s.ok - 1]); self.hotovo(true, 'Konečne! Auto, zástavy a nikde žiadna hus. Je deň pred prvým májom, ale na fotke to nikto nespozná.');
    } };
  };
}
