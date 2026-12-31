// Kocka číslo sedem: v noci v betonárskom závode Prefa Sučany hráč podľa slovného opisu nájde pravú skúšobnú kocku, vyhne sa strážnikom a odvezie ju rušňom po vlečke cez Sučany do Vrútok.
// Hliadka, rozhovory a dvojica sú z misie Posledná para (src/para-misia.js), odmenu a pokutu určuje server (includes/kocka-misia.php). Osi: x (u) na východ, z (v) na juh, 0 je stred areálu v src/modely/stavby/sucany-areal.js.
import * as THREE from 'three';
import { Builder } from './build.js';
import { ParaMisia } from './para-misia.js';
import { Straznici, OBT_HLIADKY, REC } from './straznici.js';
import { Rozhovor } from './drezina-rec.js';
import { ukazNavod } from './drezina-navod.js';
import { cakaNaDruheho } from './pokracovanie.js';
import { postavCestu } from './cestovny.js';
import { SUCANY_UHOL } from './modely/stavby/sucany-areal.js';
import { suma } from './misie.js';
import { KockaVlaky } from './kocka-vlaky.js';

export const KOCKA_ST = 'Sučany', KOCKA_RUS = '742', CIEL = 'Vrútky';
const LON = 190085000, LAT = 491006000, HODINA = 1, CA = Math.cos(SUCANY_UHOL), SA = Math.sin(SUCANY_UHOL), RUSEN = { e: 13114, s: 60, d: -1 };
/** skrýše: druh, x, z, dĺžka, šírka, výška, opis a kde pri nich leží kocka; pri každej je nejaká kocka, pravá je len jedna */
const VECI = [
  { d: 'rury', x: -236, z: -33, l: 5.4, w: 2.4, v: 1.6, t: 'za troma samostatnými rúrami uprostred dvora, hneď južne od paliet s dlažbou', o: [0, 1.7] },
  { d: 'panely', x: -204.5, z: -45, l: 6, w: 2.4, v: 1.7, t: 'za stohom stropných panelov pri dlhej hale so sedlovou strechou', o: [-1, 1.8] },
  { d: 'debny', x: -312, z: -88, l: 3.2, w: 1.4, v: 1.7, t: 'za debnami južne od najvyššej veže miešačky na západe závodu', o: [0, 1.5] },
  { d: 'bubon', x: -350, z: -48, l: 2, w: 1.4, v: 1.8, t: 'za dreveným bubnom na kábel na západnom okraji dvora', o: [0, -1.5] },
  { d: 'sudy', x: -205, z: -92, l: 2.6, w: 1.8, v: 1, t: 'pri sudoch hneď vedľa vysokého okrúhleho sila', o: [-0.4, 1.6] },
  { d: 'podvaly', x: -318, z: -58, l: 3.4, w: 1.5, v: 1.7, t: 'za stohom drevených hranolov západne od paliet s dlažbou', o: [0, 1.6] },
  { d: 'debny', x: -286, z: 0, l: 3.2, w: 1.4, v: 1.7, t: 'za debnami medzi nízkymi kancelárskymi budovami na juhu', o: [0, 1.5] },
  { d: 'budka', x: -238, z: 6, l: 2.6, w: 2.6, v: 2.7, t: 'za plechovou búdkou v juhovýchodnom rohu dvora', o: [0, 2] },
];
const FALOSNE = { lahka: 2, normalna: 4, narocna: 7 }, POCET = { lahka: 4, normalna: 6, narocna: 8 };
/** palety a rúry, ktoré na dvore kreslí model areálu: [x0, x1, z0, z1] */
const SKLAD = [[-216.3, -201.7, -62.8, -57.9]];
for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) if ((i * 5 + j * 3) % 7) SKLAD.push([-292 + i * 9, -286 + i * 9, -78 + j * 11, -73.5 + j * 11]);
for (let i = 0; i < 7; i++) for (let j = 0; j < 6; j++) SKLAD.push([-383 + i * 7, -378.5 + i * 7, -30 + j * 9, -26 + j * 9]);
const KRYTY = SKLAD.concat(VECI.map((q) => [q.x - q.l / 2, q.x + q.l / 2, q.z - q.w / 2, q.z + q.w / 2]));
const TRASY = [
  [[-299, -70, 3, 1, 0], [-250, -70, 3, 0, -1], [-219, -70, 4, -1, 0]],
  [[-222, -48, 4, -1, 0], [-260, -48, 3, 0, 1], [-299, -48, 3, -1, 0]],
  [[-331, -38, 3, 0, 1], [-299, -35, 3, 1, 0], [-262, -30, 4, 1, 0]],
  [[-326, 12, 4, 0, -1], [-331, -12, 3, 1, 0], [-312, -4, 3, 1, 0]],
  [[-235, -27, 3, 0, 1], [-232, -3, 3, -1, 0], [-242, 16, 4, -1, 0]],
  [[-208, -83, 4, -1, 0], [-199, -72, 3, 0, 1], [-199, -48, 3, -1, 0]],
  [[-336, -80, 3, 1, 0], [-318, -76, 3, 0, -1], [-303, -89, 4, -1, 0]],
  [[-345, -112, 4, 1, 0], [-326, -108, 3, 0, -1], [-330, -92, 3, 0, 1]],
];
const ZAC = [-318, 34], OTAZKY = [
  ['Čo hľadáte v závode o tomto čase?', ['Zabudol som tu termosku.', 1], ['Kocku betónu.', -1], ['Nič, len idem okolo.', 0]],
  ['Vraj tu ráno budú robiť skúšku betónu.', ['Naozaj? A ako sa betón skúša?', 1], ['Viem, preto som tu.', -1], ['Aha.', 0]],
  ['Viete, koľko váži taká panelová doska?', ['Tony. To musí byť poriadny žeriav.', 1], ['Neviem.', 0], ['Menej ako vy.', -1]],
  ['Z tých rúr tu v noci fúka ako z organa.', ['To by som si rád vypočul.', 1], ['Aj doma mi tak píska okno.', 1], ['Nič nepočujem.', 0]],
];
const HLAS = { stoj: ['Stoj! Kto je to?', 'Stáť! Vidím ťa!'], videli: ['Je tam niekto?', 'Hej, kto je tam?'], poculi: ['Čo to bolo?', 'Niečo tam zaškrípalo.'], stratil: ['Kam zmizol?', 'Niekde tu musí byť.'], nic: ['Asi mačka.', 'To len vietor v rúrach.'], dorozpraval: ['Tak ja idem zase strážiť. Dobrú noc.', 'Musím na svoje miesto.'] };
/** potichu cez stanicu: do tejto vzdialenosti od nej (m), najviac toľkoto km/h; rast ukazovateľa hluku podľa obtiažnosti */
const TICHO = 500, POMALY = 25, RAST = { lahka: 0.05, normalna: 0.08, narocna: 0.12 }, DOSTAL = 260;
const nah = (l) => l[Math.random() * l.length | 0];

export class KockaMisia extends ParaMisia {
  static VECI = VECI; static TRASY = TRASY; static SKLAD = SKLAD;
  /** h = rovnaké ako pri ParaMisia, navyše huka() = hráč trúbi */
  constructor(h) { super({ ...h, api: (b) => h.api({ ...b, akcia: b.akcia.replace(/^para/, 'kocka') }) }); this.hluk = 0; this.volal = 0; }
  get cfg() { const c = this.h.cfg(); return (c && c.kocka) || null; }
  svet(x, z) { const { net } = this.h; return [net.X(LON) + x * CA - z * SA, net.Z(LAT) + x * SA + z * CA]; }
  miestne(x, z) { const { net } = this.h, a = x - net.X(LON), b = z - net.Z(LAT); return [a * CA + b * SA, b * CA - a * SA]; }
  uhol([x, z]) { return Math.atan2(-(x * CA - z * SA), -(x * SA + z * CA)); }
  hodina() { return this.on ? HODINA : null; }
  stanica(n) { const { net } = this.h, i = net.stations.findIndex((s) => s.name === n); return i < 0 ? null : { i, x: net.stations[i].x, z: net.stations[i].z }; }
  daleko(n) { const s = this.stanica(n), L = this.h.loko; return s ? Math.hypot(s.x - L.x, s.z - L.z) : 1e9; }

  // ---------------------------------------------------------------- začiatok a koniec
  async start() {
    if (this.on || this.bezi) return; this.bezi = 1; if (this.h.aktivuj) this.h.aktivuj(this); const { toast, esc } = this.h; try {
      const ob = this.h.obt()[0], r = await this.h.api({ akcia: 'parazac', ...(ob ? { obt: ob } : {}) }); this.ob = ob || 'normalna'; this.vedie = 1; this.z = r.z || 0; this.dvaja = !!r.druhy; this.meno = r.druhy || ''; this.va++; await this.zacni();
      this.h.radio('Laborantka Viera', `Dodávateľ nám predal zlý cement a dal vymeniť skúšobnú kocku, aby sa na to neprišlo. Pravú kocku číslo sedem som stihla schovať ${this.V.t}. Neviem, ktorý strážnik mu pomáha, preto sa nikomu neukáž. Kocku odvez rušňom do Vrútok, ráno ju tam rozdrví nezávislé laboratórium.`); if (this.dvaja) toast(`<b>${esc(this.meno)}</b> dostal výzvu, že má prísť za tebou.`);
    } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); this.h.koniec(); } finally { this.bezi = 0; }
  }
  get nazovMisie() { return 'Kocka číslo sedem'; }
  get miesta() { return [VECI, KRYTY, TRASY, ZAC, RUSEN]; }
  async zacni(bok = 0) {
    this.V = VECI[this.va * 5 % VECI.length]; this.M = { t: 'na vlečke na severnom okraji závodu' };
    await this.h.postav(() => { const E = this.h.net.edges[RUSEN.e]; return E && E.x ? { P: [[RUSEN.e, RUSEN.d]], ...RUSEN } : null; }, () => [...this.svet(ZAC[0] + bok, ZAC[1]), this.uhol([0.3, -1])], HODINA);
    this.priprav(); Object.assign(this, { par: null, zas: 0, rec: null, mier: 0, zasluha: 0, ziad: [0, 0, 0], ziadV: 0, kde: -1, ja: null, on: 1, krk: 1, paka: 0, cas: 0, tP: 0, dym: 0, hluk: 0, volal: 0, tVy: 0, konc: 0, ox: undefined, bol: 0, pos: null, U: null });
    if (!(this.cfg && this.cfg.u) && !this.pokr) this.navod(); if (this.dvaja) this.spoj();
  }
  async pripoj() {
    if (this.on || this.bezi) return; const { toast, esc } = this.h; if (this.h.jazdim()) return toast('Najprv opusti vlak, v ktorom ideš, potom sa môžeš pridať.', 'bad'); this.bezi = 1; if (this.h.aktivuj) this.h.aktivuj(this); try {
      const r = await this.h.api({ akcia: 'paraprid' }); this.vedie = 0; this.z = r.z; this.ob = r.ob || 'normalna'; this.dvaja = true; this.meno = r.druhy || 'druhý hráč'; let d = null; for (let i = 0; i < 20 && !d; i++) { d = (await this.h.api({ akcia: 'paranoc', z: this.z, d: { ja: [0, 0, 0, 0] } })).d; if (!d || d.V === undefined) { d = null; await new Promise((q) => setTimeout(q, 1000)); } } if (!d) throw new Error('Spojenie s druhým hráčom sa nepodarilo.');
      this.va = Math.max(0, d.V | 0); await this.zacni(3); this.strazi(); this.prislo(d, 0); this.h.radio('Laborantka Viera', `Pomôž hráčovi ${this.meno} dostať zo závodu pravú kocku. Schovala som ju ${this.V.t}. Pri nej aj pri rušni stojí strážnik, ktorý sa nehne. Zabav ho rozhovorom.`);
    } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); if (this.p0) this.h.koniec(); } finally { this.bezi = 0; }
  }
  pozvanka() { const s = this.h.spol(), d = s && s.d, z = d && !d.vediem && d.kocka; if (!z || z === this.vyzvany || this.on || this.bezi) return; this.vyzvany = z; this.h.vyzva(d.meno, 'Som v betonárskom závode v Sučanoch a hľadám skúšobnú kocku. Poď mi pomôcť, treba zabaviť strážnika.', () => this.pripoj()); }

  /** vlaky na hlavnej trati (src/kocka-vlaky.js) sa ukladajú s misiou, po obnovení stránky idú ďalej */
  ulozStav() { const s = super.ulozStav(); if (s && this.vl) s.d.vl = this.vl.uloz(); return s; }
  async pokracuj(d, r, hrubo) { this.vlOd = d.vl; try { return await super.pokracuj(d, r, hrubo); } finally { this.vlOd = null; } }

  uprac() { if (this.vl) { this.vl.zmaz(); this.vl = null; } for (const q of this.kocky || []) { if (q.m.parent) q.m.parent.remove(q.m); q.m.geometry.dispose(); for (const m of q.m.material) { m.map.dispose(); m.dispose(); } } this.kocky = []; super.uprac(); }

  // ---------------------------------------------------------------- scéna
  priprav() {
    this.uprac(); const { scene, net } = this.h, g = (this.g = new THREE.Group()); this.y0 = net.yNear(...this.svet(-300, -125), 80) ?? 0;
    this.steny = []; this.cu = []; this.cuP = [];
    // pravá a falošné kocky, každá na obrátenej debničke
    const ob = this.ob in FALOSNE ? this.ob : 'normalna', i0 = VECI.indexOf(this.V), F = VECI.filter((q, i) => i !== i0 && ((i - i0 + VECI.length) % VECI.length) <= FALOSNE[ob]); this.kocky = [this.V, ...F].map((q, i) => { const [X, Z] = this.svet(q.x + q.o[0], q.z + q.o[1]), m = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.15, 0.15), [0, 1, 2, 3, 4, 5].map((s) => new THREE.MeshLambertMaterial({ map: cislo(!i, s), emissive: 0x2c2b28 }))); m.position.set(X, this.y0, Z); m.rotation.y = i * 1.3; g.add(m); return { m, X, Z, prava: !i, videl: 0 }; });
    this.pk = this.kocky[0].m; this.kp = [this.kocky[0].X, this.kocky[0].Z];
    this.vm = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshLambertMaterial({ vertexColors: true })); this.vm.castShadow = this.vm.receiveShadow = true; this.vm.frustumCulled = false; g.add(this.vm); scene.add(g); this.Yv = []; this.tZ = 0; this.poloz();
    const O = { ...(OBT_HLIADKY[ob] || OBT_HLIADKY.normalna), n: POCET[ob] };
    this.S = new Straznici({ obt: O, trasy: TRASY.map((R) => R.map(([x, z, t, dx, dz]) => { const [X, Z] = this.svet(x, z); return { x: X, z: Z, t, a: this.uhol([dx, dz]) }; })), zakryte: (...a) => this.zakryte(...a), volne: (x, z) => this.volne(x, z, 0.35), hluk: (x, z) => (this.vl ? this.vl.hluk(x, z) : 0) }); this.vl = new KockaVlaky(this.h, this.vlOd);
    this.C = this.S.L.map(() => this.policajt());
  }
  /** predmety a kocky na zem; terén sa načíta až po začiatku misie, preto sa výška kontroluje aj neskôr */
  poloz() {
    const { ces } = this.h, zem = (X, Z) => ces.zem(X, Z, this.y0) ?? this.y0, Y = [...VECI.map((q) => zem(...this.svet(q.x, q.z))), ...this.kocky.map((q) => zem(q.X, q.Z))]; if (Y.every((y, i) => Math.abs(y - this.Yv[i]) < 0.04)) return; this.Yv = Y;
    const b = new Builder(); VECI.forEach((q, i) => this.vec(b, q, Y[i])); this.kocky.forEach((q, i) => { const y = Y[VECI.length + i]; b.box(q.X, y + 0.16, q.Z, 0.5, 0.32, 0.4, 0x7c603f, i); q.m.position.y = y + 0.395; }); this.vm.geometry.dispose(); this.vm.geometry = b.build();
  }
  vec(b, q, y) {
    if (q.d !== 'rury' && q.d !== 'panely') return super.vec(b, q, y); const [X, Z] = this.svet(q.x, q.z);
    if (q.d === 'panely') { for (let i = 0; i < 4; i++) { b.box(X, y + 0.25 + i * 0.42, Z, q.l, 0.26, q.w, i % 2 ? 0xb5b1a5 : 0xa9a599); for (const s of [-2, 2]) b.box(X + s, y + 0.06 + i * 0.42, Z, 0.12, 0.12, q.w, 0x6a5236); } return; }
    for (const s of [-1.8, 0, 1.8]) { b.rod([X + s, y + 0.8, Z - q.w / 2], [X + s, y + 0.8, Z + q.w / 2], 0.8, 0xb1ada1, 22); for (const e of [-1, 1]) b.rod([X + s, y + 0.8, Z + e * q.w / 2], [X + s, y + 0.8, Z + e * (q.w / 2 + 0.01)], 0.64, 0x1b1c1d, 22); }
  }
  vKryte(x, z, r = 0) { const [a, b] = this.miestne(x, z); return KRYTY.some((q) => a > q[0] - r && a < q[1] + r && b > q[2] - r && b < q[3] + r); }
  volne(x, z, r) { return !this.vKryte(x, z, r) && !this.vozidlo(x, z, r) && !this.dom(x, z, r); }
  ploty() { if (!this.on) return []; if (this.P && this.Pk === this.g) return this.P; this.Pk = this.g; return (this.P = KRYTY.flatMap(([a, c, d, e]) => { const R = [[a, d], [c, d], [c, e], [a, e]].map((p) => this.svet(...p)); return R.map((p, i) => [...p, ...R[(i + 1) % 4]]); })); }
  naMoste() { return false; }

  // ---------------------------------------------------------------- priebeh
  krok(dt, T) {
    if (!this.on) return; const { S } = this.h, p = this.h.peso(), L = this.h.loko; if (this.odch) return; if (!S.run || S.online || S.sleduj || S.havaria) { this.odch = 1; setTimeout(() => { this.odch = 0; if (this.on) this.zrus(); }, 0); return; } if (!(dt > 0)) return; this.cas += dt;
    if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.5; const x = p.x, z = p.z; if (!p.on) { p.x = L.x; p.z = L.z; } this.voz = p.vozidla(70); p.x = x; p.z = z; }
    if (this.vl) this.vl.ide = 0; if (this.konc) return this.kresli(dt, T); const cita = this.citaNavod(); if (cita && !this.par) return this.kresli(dt, T); this.mier = Math.max(0, this.mier - dt); if (this.vl) { const q = this.par; this.vlT = (this.vlT || 0) + dt; if (this.vedie) this.vl.krok(dt, [p.on ? p : null, this.krk < 3 && q && !q.nie ? q : null].filter(Boolean), L, this.krk === 3); else this.vl.krok(dt, [], L, 0, this.vlS || [], this.vlT); } if (!this.vedie) return this.druhyKrok(dt, T, p);
    if (this.krk < 3) {
      if (p.on) { this.pos = [p.x, p.z, p.y, this.h.look.yaw]; this.bol = 1; } else if (this.bol) { if (!this.paka || !this.priRusni(this.pos[0], this.pos[1]) || this.strazeny) { p.obnov(...this.pos); p.drzY = 0; this.h.toast(!this.paka ? 'Najprv nájdi pravú kocku, bez nej nemá cesta zmysel.' : this.strazeny ? 'Strážnik pri rušni sa na teba díva. Najprv ho musí druhý hráč zabaviť.' : 'Rušeň je ďaleko, musíš k nemu prísť pešo.', 'bad'); } else { this.bol = 0; this.odchod(); } }
      if (!p.on && this.krk < 3) Object.assign(S, { power: 0, tract: 0, brake: 10, v: 0 });
    }
    if (this.krk < 3) {
      const rych = this.ox === undefined ? 0 : Math.hypot(p.x - this.ox, p.z - this.oz) / dt; this.ox = p.x; this.oz = p.z; const h = (this.ja = { x: p.x, z: p.z, y: p.y, ide: rych > 0.4, bezi: rych > 2.8 });
      if (this.rec) { const s = this.S.L[this.rec.i], d = s ? Math.hypot(s.x - h.x, s.z - h.z) : 99; if (d > REC + 1.2 || !this.rec.krok(dt)) this.koniecReci(d > REC + 1.2); } h.rec = !!this.rec || this.mier > 0; const H = [h], q = this.par;
      if (q) { if (q.ja && !q.nie) H.push({ x: q.x, z: q.z, y: q.y, ide: q.ja[3] > 0.4, bezi: q.ja[3] > 2.8, rec: !!q.r || q.mier > 0 }); q.mier = q.r ? 6 : Math.max(0, (q.mier || 0) - dt); if (q.r && this.S.L[q.r[0]]) { q.r[1] -= dt; if (q.r[1] > 0) this.S.rozhovor(this.S.L[q.r[0]], 1, q.r[1]); else q.r = null; } } if (this.rec && this.S.L[this.rec.i]) this.S.rozhovor(this.S.L[this.rec.i], 0, this.rec.t);
      if (this.cas > 2 && !cita && this.S.krok(Math.min(dt, 0.1), H) === 'chyteny') return void this.chyteny(); if (this.S.nova) this.zakric(...this.S.nova);
    } else { this.ja = null; if (this.jazda(dt)) return; }
    this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.2; this.panel(); }
  }
  odchod() { this.krk = 3; this.rec = null; this.tVy = 0; this.h.toast('Kocka je v kabíne. Strážnici si myslia, že ide ranný posun.'); this.h.radio('Laborantka Viera', `Výhybky máš postavené na Sučany a ďalej do Vrútok. Cez stanicu Sučany choď najviac ${POMALY} km/h a netrúb, dodávateľ tam má človeka, ktorý počúva.`); this.skor(); }
  /** jazda do Vrútok; vráti true, keď sa ňou misia skončila */
  jazda(dt) {
    const { S, net } = this.h, d = this.daleko(KOCKA_ST), v = Math.abs(S.v) * 3.6, H = this.h.vlak().H; if ((this.tVy -= dt) <= 0 && H) { this.tVy = 2; const Z = [KOCKA_ST, CIEL].map((n) => this.stanica(n)).filter(Boolean).map((q) => q.i); if (this.bolaSt || d < 60) this.bolaSt = 1; postavCestu(net, { e: H.e, s: H.s, d: H.d }, this.bolaSt ? Z.slice(1) : Z); }
    const r = RAST[this.ob] || RAST.normalna, tu = d < TICHO, hu = this.h.huka(); this.vSt = tu; const kryje = 1 - 0.7 * (this.vl ? this.vl.hluk(this.h.loko.x, this.h.loko.z) : 0); /* prechádzajúci vlak rušeň čiastočne prehluší */ if (tu && hu) this.hluk += dt * r * 5 * kryje; else if (tu && v > POMALY + 2) this.hluk += dt * r * kryje * Math.min(3, (v - POMALY) / 14); else this.hluk = Math.max(0, this.hluk - dt * 0.03);
    if (this.hluk >= 1) { this.hluk = 1; this.chyteny(1); return true; } this.dc = this.daleko(CIEL); if (this.dc < DOSTAL && v < 0.4) { this.hotovo(); return true; } return false;
  }
  zakric(s, co) { const t = nah(HLAS[co]); if (co === 'stoj') { this.h.snd.beep(520, 0.12); this.h.toast(`<b>${t}</b> Utekaj z dohľadu, za roh alebo za palety.`, 'bad'); } else if (performance.now() - (this.tH || 0) > 6000) { this.tH = performance.now(); this.h.toast(`<b>Strážnik:</b> ${t}`); } }
  vezmi() { if (this.paka) return; this.paka = 1; this.krk = Math.max(2, this.krk); this.pk.visible = false; this.h.snd.beep(990, 0.12); this.h.toast('Pravá kocka číslo sedem. Má osem kíl, starý prach a odštiepenú hranu, presne ako hovorila Viera.'); this.zasluha++; this.tP = 0; this.skor(); }
  /** pri ktorej kocke hráč stojí */
  priKocke(p) { return this.kocky.find((q) => q.m.visible && Math.hypot(p.x - q.X, p.z - q.Z) < 1.9); }
  hladaj(p, K) {
    const q = this.priKocke(p), touch = this.h.touch, zakl = `Nájdi pravú kocku. Viera ju schovala ${this.V.t}.`; if (!q) return `${zakl} Choď krokom${touch ? '' : ' (W)'}, beh je počuť, a vyhýbaj sa svetlu bateriek.${this.par ? ' Stráži ju strážnik: jeden z vás sa s ním dá do reči, druhý kocku vezme.' : ''}`;
    if (q.videl) return `Túto kocku si už pozrel, je podvrhnutá. ${zakl}`; K.push(['Pozrieť kocku', () => { if (q.prava) return this.vezmi(); q.videl = 1; this.h.snd.beep(300, 0.15); this.h.toast('Toto nie je ona. Betón je svetlý, hrany ostré a sedmička ešte vonia farbou.', 'bad'); this.tP = 0; }]); return 'Na debničke leží kocka s číslom sedem. Pozri, či je pravá.';
  }
  ukaz(t, K, pod) {
    const st = this.S.stav, P = this.krk === 3 ? [this.hluk > 0.6 ? 'zle' : this.hluk > 0.25 ? 'poz' : '', this.hluk * 100, this.vSt ? 'Hluk v stanici Sučany' : 'Hluk'] : { pokoj: ['', this.S.podozrenie * 100, 'Strážnici o tebe nevedia'], pozor: ['poz', this.S.podozrenie * 100, 'Strážnik spozornel'], hlada: ['poz', Math.max(55, this.S.podozrenie * 100), 'Strážnici hľadajú'], nahana: ['zle', 100, 'Strážnik ťa naháňa, utekaj!'] }[st]; { const h = this.ja; if (this.krk < 3 && st === 'pokoj' && h && this.vl && this.vl.hluk(h.x, h.z) > 0.5) P[2] = 'Ide vlak, kroky ani beh teraz takmer nepočuť'; }
    K.push(['Návod', () => this.navod(), 1]); this.h.volby.ukaz('para', { nadpis: 'Kocka číslo sedem', pod: pod || `krok ${this.krk} z 3`, text: `<b>Teraz:</b> ${t}<span class="dr-p ${P[0]}"><i style="width:${Math.round(P[1] / 5) * 5}%"></i></span><small>${P[2]}</small>`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) });
  }
  panel() {
    if (this.rec) return this.panelReci(); const p = this.h.peso(), K = [], on = this.h.esc(this.meno || ''); let t;
    if (this.krk === 1) { t = this.hladaj(p, K); this.ponukniRec(K); }
    else if (this.krk === 2) { const pri = this.priRusni(p.x, p.z); t = pri && this.strazeny ? `Toto je rušeň. ${on} musí zabaviť strážnika, potom môžeš vyliezť.` : pri ? 'Toto je rušeň. Stlač Vyliezť na rušeň.' : `Kocku máš. Potichu sa dostaň k rušňu, stojí ${this.M.t}.`; this.ponukniRec(K); if (pri && !this.strazeny) K.push(['Vyliezť na rušeň', () => p.spat('')]); }
    else { const v = Math.abs(this.h.S.v) * 3.6, d = this.dc ?? 1e9; if (p.on) { t = 'Vráť sa na rušeň, kocka je v kabíne.'; if (this.priRusni(p.x, p.z)) K.push(['Vyliezť na rušeň', () => p.spat('')]); } else t = this.vSt ? (v > POMALY + 2 ? `Spomaľ na ${POMALY} km/h, v Sučanoch ťa počuť!` : `Prechádzaš cez Sučany. Najviac ${POMALY} km/h a netrúb.`) : d < DOSTAL ? 'Si vo Vrútkach, zastav.' : d < 1500 ? `Do Vrútok ostáva ${Math.round(d / 50) * 50} m. Pomaly brzdi a zastav v stanici.` : v < 1 ? 'Povoľ brzdu, pridaj ťah a odíď zo závodu smerom na Sučany.' : `Choď do Vrútok. Ostáva ${(d / 1000).toFixed(1).replace('.', ',')} km.`; }
    this.ukaz(t, K);
  }

  // ---------------------------------------------------------------- dvojica
  ponukniRec(K) { const h = this.ja; if (!h || !this.zas || !this.par) return; const i = this.S.L.findIndex((s, k) => k >= this.zS && s.st !== 'nahana' && !(this.par.r && this.par.r[0] === k) && Math.hypot(s.x - h.x, s.z - h.z) < REC); if (i >= 0) K.unshift(['Dať sa do reči so strážnikom', () => { this.rec = new Rozhovor(i, Math.random, OTAZKY); this.tP = 0; this.skor(); }]); }
  balik() { const o = super.balik(); return this.vedie ? { ...o, D: [Math.round(this.hluk * 100) / 100, this.vSt ? 1 : 0, Math.min(1e5, Math.round(this.dc || 0)), this.volal], ...(this.vl ? { vl: this.vl.stav() } : {}) } : o; }
  prislo(d, vek) {
    const b = this.par, { toast, esc } = this.h, on = esc(this.meno); if (cakaNaDruheho(this, d, vek, d && (d.ja || d.p || d.zi))) return; if (!this.vedie && d.vl && d.vl.length) { this.vlS = d.vl; this.vlT = Math.min(5, (vek || 0) / 1000); }
    const J = d.ja || [b ? b.x : 0, b ? b.z : 0, 0, 0]; this.par = { ...d, x: b ? b.x : J[0], z: b ? b.z : J[1], y: b ? b.y : this.y0, mier: b ? b.mier : 0, r: d.r || null, t: 0 }; if (!b && this.vedie && this.krk < 3) { this.strazi(); this.h.snd.radio(0.6); toast(`<b>${on}</b> je tu. Pri kocke aj pri rušni teraz stojí strážnik, jeden z vás ho musí zabaviť.`); }
    if (d.k && !this.paka) { this.paka = 1; this.krk = Math.max(2, this.krk); this.pk.visible = false; this.h.snd.beep(990, 0.12); toast(`<b>${on}</b> má pravú kocku!`); this.tP = 0; }
    if (this.vedie) { const q = d.zi || [0, 0, 0]; if (q[2] > this.ziadV) { this.ziadV = q[2]; if (q[0] === 3 && this.krk === 3 && !this.volal) { this.volal = 1; this.hluk = Math.max(0, this.hluk - 0.5); toast(`<b>${on}</b> zavolal výpravcovi do Sučian, že ide ranný posun. Hluk klesol.`); } } return; }
    if (d.p > this.krk) { this.krk = d.p; if (d.p === 3) { this.rec = null; toast('Naskočil si do kabíny k hráčovi <b>' + on + '</b>. Kocku držíš ty.'); } } const V = this.h.vlak(), R = d.R; if (R && d.P && d.P.length && this.h.net.edges[R[0]]) { V.zPolohy({ P: d.P, e: R[0], s: R[1] + R[2] * R[3] * Math.min(1.5, vek / 1000), d: R[2] }); this.rv = R[3]; } if (d.D) { this.hluk = d.D[0]; this.vSt = !!d.D[1]; this.dc = d.D[2]; this.volal = this.volal || d.D[3]; }
  }
  druhyKrok(dt, T, p) {
    if (this.krk < 3) return super.druhyKrok(dt, T, p); const { S } = this.h; Object.assign(S, { power: 0, tract: 0, brake: 10, v: 0 }); if (p.on) p.spat(''); this.ja = null; if (this.rv && this.par && (this.par.t = (this.par.t || 0) + dt) < 2) this.h.vlak().move(this.rv * dt); this.h.locs(); if ((this.tP -= dt) <= 0) { this.tP = 0.25; this.panelDruhy(p); }
  }
  panelDruhy(p) {
    if (this.rec) return this.panelReci(); const on = this.h.esc(this.meno), K = []; let t; if (!this.par) t = `Čakám na spojenie s hráčom ${on}.`; else if (this.krk === 1) { t = this.hladaj(p, K); this.ponukniRec(K); }
    else if (this.krk === 2) { t = `Kocku máte. Rušeň stojí ${this.M.t}. Zabav strážnika pri ňom, kým ${on} vylezie hore. Potom sa vezieš s ním.`; this.ponukniRec(K); }
    else { t = this.volal ? `Výpravca ti uveril. ${on} vedie rušeň do Vrútok.` : this.vSt ? 'Ste v Sučanoch. Zavolaj výpravcovi, že ide ranný posun, hluk tým klesne na polovicu.' : `${on} vedie rušeň. Keď bude hluk v Sučanoch veľký, zavolaj výpravcovi. Uverí ti len raz.`; if (!this.volal) K.push(['Zavolať výpravcovi', () => { this.volal = 1; this.ziadaj(3, 0); }]); } this.ukaz(t, K);
  }
  navod() { const K = this.h.karta(), p = this.h.peso(), c = this.cfg; this.nav = p.on ? [p.x, p.z] : [0, 0]; ukazNavod(K, 'Ako dostať kocku do Vrútok', this.kroky((c && c.pokuta) || 500)); this.navK = K.parentNode; }
  kresli(dt, T) { if (this.krk < 3 && (this.tZ += dt) > 1) { this.tZ = 0; this.poloz(); } if (this.vl) this.vl.kresli(dt); super.kresli(dt, T); }
  kroky(pokuta) {
    return [['Nájdi pravú kocku.', `Viera ju schovala ${this.V.t}. Kociek s číslom sedem je na dvore viac, ostatné sú podvrhnuté.`], ['Vyhni sa strážnikom.', 'Vidia len tam, kam im svieti baterka. Choď krokom, beh počujú. Schovaj sa za palety, rúry alebo za roh. Keď po trati pri závode ide vlak, jeho hluk kroky prekryje.'], ['Dostaň sa k rušňu.', `Stojí ${this.M.t}, motor beží. Vyliezť naň môžeš až s kockou.`], ['Odvez kocku do Vrútok.', `Výhybky sú postavené. Cez stanicu Sučany choď najviac ${POMALY} km/h a netrúb, inak ťa počujú. Vo Vrútkach zastav.`],
      ...(this.dvaja ? [['Vo dvojici si úlohy rozdeľte.', 'Pri kocke aj pri rušni stojí strážnik. Jeden ho zabaví rozhovorom, druhý prejde. V Sučanoch môže spolujazdec raz zavolať výpravcovi.']] : []), ['Keď ťa chytia,', `misia sa skončí a zaplatíš pokutu ${suma(pokuta)}.`]];
  }
  async chyteny(kod = 0, eur) {
    if (this.konc) return; this.konc = 1; this.rec = null; this.h.snd.beep(300, 0.4); this.h.S.v = 0; let r = null; if (eur !== undefined) r = { eur }; else try { r = await this.h.api({ akcia: 'parachyt', zle: kod }); } catch (e) { /* pokuta sa bez spojenia nestrhne */ } if (!this.on) return; if (r && r.profil) this.h.profil(r.profil);
    this.karta('Kocka je zase preč', `${kod ? 'V stanici Sučany bolo rušeň počuť a dodávateľov človek ho dal zastaviť' : `Strážnik ${this.dvaja ? 'vás' : 'ťa'} chytil na dvore`}. Kocka sa vrátila do závodu.${r && r.eur ? ` Pokuta je <b>${suma(r.eur)}</b>.` : ''} Viera ju schová znova, skús to ešte raz.`, '', this.vedie);
  }
  async hotovo(hot) {
    if (this.konc) return; this.konc = 1; this.rec = null; this.h.volby.ukaz('para', null); this.h.snd.beep(990, 0.25); let r = hot || null, ch = ''; for (let i = 0; i < 4 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 2500)); try { r = await this.h.api({ akcia: 'parautek' }); } catch (e) { ch = e.message; } } if (!this.on) return;
    if (r) this.h.hotovo(r); this.karta('Kocka číslo sedem je v bezpečí', r && r.nic ? 'Kocka je vo Vrútkach, ale na odmenu bolo treba aspoň raz pomôcť: zabaviť strážnika, nájsť kocku alebo zavolať výpravcovi.' : r ? 'Lis kocku rozdrvil oveľa skôr, než mal. Dodávateľ predal zlý cement a závod ho už nepustí za bránu. Panely budú držať.' : `Odmenu sa nepodarilo pripísať: ${this.h.esc(ch)}`, r ? `<div class="odm"><b>${r.eur ? '+' + suma(r.eur) : (r.nic ? 'Bez odmeny' : 'Dnes už bez odmeny')}</b>${r.xp ? `<b>+${r.xp} XP</b>` : ''}</div>` : '', 0);
  }
}
/** strana kocky: sivý betón s bublinkami, na dvoch stranách číslo 7; falošná je svetlá a číslo má čerstvé */
function cislo(prava, s) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.fillStyle = prava ? '#8f8b80' : '#cfccc2'; g.fillRect(0, 0, 64, 64); for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(${prava ? '50,46,40' : '150,146,138'},${0.15 + (i * 7 % 10) / 30})`; g.beginPath(); g.arc((i * 37 + s * 11) % 64, (i * 23 + s * 29) % 64, 0.6 + i % 3 * 0.7, 0, 7); g.fill(); }
  if (prava) { g.fillStyle = '#5d584e'; g.beginPath(); g.moveTo(64, 0); g.lineTo(46, 0); g.lineTo(64, 14); g.fill(); } g.fillStyle = prava ? '#7a2a20' : '#d0301e'; g.font = '700 46px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('7', 32, 35); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** prehľad postupu v ponuke pred začiatkom misie */
export const prehladKocka = (pokuta) => [
  ['1. Kocka', 'dostaneš len opis miesta, ostatné kocky na dvore sú podvrhnuté'], ['2. Rušeň', 'stojí na vlečke závodu, vyliezť naň môžeš až s kockou'], ['3. Jazda', `cez stanicu Sučany najviac ${POMALY} km/h a bez trúbenia, zastav vo Vrútkach`], ['Strážnici', 'choď krokom a mimo svetla bateriek'],
  ['Vo dvojici', 'jeden zabáva strážnika rozhovorom, druhý hľadá; druhého pozvi ešte pred začiatkom, odmenu dostanete obaja'], ['Keď ťa chytí', `pokuta ${Math.round(pokuta).toLocaleString('sk')} € a koniec misie`],
];
