// Posledná para: v noci v depe Prievidza hráč nájde páku regulátora, zakúri v rušni 475.1, otočí ho na točni a ujde s ním inou koľajou, než na ktorej ho čaká polícia.
// Pravidlá hliadky sú v src/straznici.js (spoločné s misiou vo Vrútkach), útek v src/para-utek.js, odmenu a pokutu určuje server (includes/para-misie.php). Osi: x na východ, z na juh, 0 je stred točne, v metroch.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Baterka } from './baterka.js';
import { Clen } from './clen.js';
import { HV } from './modely/vagony/materialy.js';
import { OBLEK, PLET, VLASY } from './vodic.js';
import { Straznici, OBT_HLIADKY, REC } from './straznici.js';
import { Rozhovor } from './drezina-rec.js';
import { ParaVlaky } from './para-vlaky.js';
import { DEPA_STAVBY } from './modely/stavby/depa.js';
import { suma } from './misie.js';
import { PARA, priloz, napajaj, tlakBar } from './kotol.js';
import { ukazNavod } from './drezina-navod.js';
import { ParaUtek, SMERY } from './para-utek.js';
import { strazUloz, strazVrat, odtlacok, cakaNaDruheho } from './pokracovanie.js';

export const STANICA = 'Prievidza', LON = 186153648, LAT = 487743718, HODINA = 1, RUSEN = '4751';
/** tlak v baroch, s ktorým sa dá vyraziť, a voda v kotle, ktorá na to treba */
export const TLAK = 10, VODA = 0.45;
/** stojiská v rotunde: koľaj a ako ho opísať; koľajou s = dĺžka sa končí pri jame */
export const STOJISKA = [
  { e: 9593, t: 'v prvej bráne zľava, keď stojíš na točni tvárou k rotunde' }, { e: 9594, t: 'v druhej bráne zľava, keď stojíš na točni tvárou k rotunde' }, { e: 9595, t: 'v tretej bráne zľava, keď stojíš na točni tvárou k rotunde' },
  { e: 9596, t: 'vo štvrtej bráne zľava, keď stojíš na točni tvárou k rotunde' }, { e: 9597, t: 'v piatej bráne zľava, keď stojíš na točni tvárou k rotunde' },
];
/** predmety na dvore: druh, x, z, dĺžka, šírka, výška, natočenie a opis miesta páky pri ňom; o = kde pri ňom páka leží */
export const VECI = [
  { d: 'uhlie', x: -17, z: -20, l: 7, w: 4.6, v: 1.7, t: 'pri hromade uhlia severozápadne od točne, na strane odvrátenej od koľají', o: [0, -3.1] },
  { d: 'podvaly', x: -56, z: 47, l: 3.4, w: 1.5, v: 1.7, t: 'za stohom drevených podvalov, až vzadu za rotundou na juhozápade', o: [0, 1.5] },
  { d: 'sudy', x: 17, z: -8.5, l: 2.6, w: 1.8, v: 1.0, t: 'pri sudoch od oleja hneď východne od točne', o: [0.2, 1.6] },
  { d: 'bubon', x: -52, z: -26, l: 2.0, w: 1.4, v: 1.8, t: 'za veľkým dreveným bubnom na kábel, ďaleko na severozápade dvora', o: [0, -1.5] },
  { d: 'kolesa', x: -37, z: -21, l: 4.2, w: 2.0, v: 1.0, t: 'pri starých železničných kolesách na severnom dvore', o: [0, -1.7] },
  { d: 'budka', x: -5, z: -23, l: 2.6, w: 2.6, v: 2.7, t: 'za plechovou búdkou výhybkára severne od točne', o: [0, -2.0] },
  { d: 'debny', x: -33, z: -35, l: 3.2, w: 1.4, v: 1.7, t: 'za debnami s náradím medzi budovami na severe', o: [0, -1.5] },
  { d: 'debny', x: 12.5, z: 41, l: 3.2, w: 1.4, v: 1.7, t: 'za debnami na južnom konci dvora, medzi koľajami', o: [0, 1.5] },
];
/** kade chodia strážnici: [x, z, koľko stojí, smer pohľadu dx, dz]; prvých n podľa obtiažnosti */
export const TRASY = [
  [[14, 14, 3, -1, 0.3], [22, -12, 3, -1, 0.4], [6, -17, 4, -1, 1]],
  [[-6, 22, 3, -1, 0], [16, 28, 4, 0.3, 1], [28, 14, 3, 0, -1]],
  [[-17, -14, 4, 0, 1], [-40, -14, 3, 0, 1], [-28, -27, 3, 1, 0]],
  [[28, -18, 3, -1, 0], [38, 0, 4, -1, 0], [30, 14, 3, -1, 0]],
  [[-11, -16, 3, 0, -1], [-30, -26, 3, -1, 0], [-48, -18, 3, 0, 1]],
  [[4, 36, 4, 0, 1], [20, 44, 3, 1, 0], [30, 30, 3, -1, -1]],
  [[-67, -8, 4, 0, 1], [-68, 20, 3, 0, 1], [-60, 44, 4, 1, 0]],
  [[40, -10, 4, -1, 0], [22, -30, 4, -1, 0]],
];
export const POCET = { lahka: 4, normalna: 6, narocna: 8 };
/** začiatok pri plote na juhovýchode za skladom, tvárou k depu */
export const ZAC = [33, 52];
const CUDZIE = ['720', '751', '770'], HLAS = { stoj: ['Stoj! Polícia!', 'Stáť! Vidím ťa!'], videli: ['Je tam niekto?', 'Hej, kto je tam?'], poculi: ['Počul si to?', 'Čo to bolo?'], stratil: ['Kam zmizol?', 'Niekde tu musí byť.'], nic: ['Asi mačka.', 'Nič tu nie je, ideme ďalej.'], dorozpraval: ['Tak ja idem zase strážiť. Dobrú noc.', 'No nič, musím na svoje miesto.'] };
const OTAZKY = [['Viete, že tu strážim parný rušeň?', ['Parný? A to ešte jazdí?', 1, 'Jazdí! Aspoň dnes ešte.'], ['Viem. Kedy končíte?', -1, 'Vás nejako zaujíma, kedy tu nebudem.'], ['Aha.', 0, 'Hej, celú noc.']], ['Vy ste odtiaľto, z Prievidze?', ['Z Handlovej, chodím sem na vlaky.', 1, 'Z Handlovej? Tam mám švagra.'], ['Som tu len na návšteve.', 1, 'Tak vitajte, cez deň je tu krajšie.'], ['Prečo sa pýtate?', -1, 'Pýtam sa z povinnosti.']], ['Ráno z nej vraj spravia kotol na kúrenie.', ['To je škoda, taká krásavica.', 1, 'Aj mne je za ňou smutno.'], ['A kto o tom rozhodol?', 1, 'Niekto v kancelárii, nás sa nepýtali.'], ['Aspoň bude teplo.', 0, 'To hej, ale za akú cenu.']]];
/** koľaje z točne, ktoré vedú k stanici */
const VON = [9548, 9546, 9563], STAVY = ['hliadka', 'pozor', 'hlada', 'nahana'], SPOJ = 900, z2 = (x) => Math.round(x * 100) / 100;
const FARBY = [[1, 0.93, 0.7, 0.2], [1, 0.62, 0.2, 0.3], [1, 0.16, 0.1, 0.36]], UH = 9, KR = 5, nah = (l) => l[Math.random() * l.length | 0], v3 = new THREE.Vector3();
const pretina = (ax, az, bx, bz, [cx, cz, dx, dz]) => { const o = (px, pz, qx, qz, rx, rz) => (qx - px) * (rz - pz) - (qz - pz) * (rx - px); return o(ax, az, bx, bz, cx, cz) * o(ax, az, bx, bz, dx, dz) < 0 && o(cx, cz, dx, dz, ax, az) * o(cx, cz, dx, dz, bx, bz) < 0; };

/** čo z priebehu misie sa ukladá na pokračovanie po obnovení stránky, a z kotla */
const STAV = ['va', 'krk', 'paka', 'cas', 'dym', 'hluk', 'volal', 'tVy', 'zasluha', 'ziad', 'ziadV', 'tD', 'kde', 'bolaSt', 'dc', 'mier'], KOTOL = ['tlak', 'ohen', 'voda', 'uhlie', 'nadrz', 'prik', 'nap'];

export class ParaMisia {
  static VECI = VECI; static TRASY = TRASY; // pre skúšku
  /** h = rovnaké ako pri DrezinaMisia, navyše rusenG(id) = model odstaveného rušňa, tocne = obsluha točne */
  constructor(h) { this.h = h; this.on = 0; this.C = []; this.va = Math.random() * 40 | 0; setInterval(() => this.pozvanka(), 1500); }
  get cfg() { const c = this.h.cfg(); return (c && c[this.A]) || null; }
  /** predpona požiadaviek na server, kľúč údajov hry aj panela; misiu Výkres z roku 1940 robí z tejto src/vykres-misia.js */
  get A() { return 'para'; }
  get otazky() { return OTAZKY; }
  get vyzvaT() { return 'Som v depe Prievidza a idem zachrániť parný rušeň. Poď mi pomôcť, treba zabaviť strážnika a otočiť točňu.'; }
  get cena() { const c = this.cfg, [, n] = this.h.obt(); return c ? Math.round(c.eur * n) : 0; }
  svet(x, z) { const { net } = this.h; return [net.X(LON) + x, net.Z(LAT) + z]; }
  miestne(x, z) { const { net } = this.h; return [x - net.X(LON), z - net.Z(LAT)]; }
  uhol([x, z]) { return Math.atan2(-x, -z); }
  hodina() { return this.on ? HODINA : null; }
  /** miesto na koľaji najbližšie k bodu depa: { e, s, m = vzdialenosť, d = smer od depa preč } */
  kolaj(x, z) {
    const { net } = this.h, [X, Z] = this.svet(x, z), [x0, z0] = this.svet(0, 0); let n = null; net.edges.forEach((E, e) => { if (!E || !E.x) return; for (let i = 1; i < E.x.length; i++) { const ax = E.x[i - 1], az = E.z[i - 1], dx = E.x[i] - ax, dz = E.z[i] - az, k = Math.max(0, Math.min(1, ((X - ax) * dx + (Z - az) * dz) / (dx * dx + dz * dz || 1e-9))), m = Math.hypot(ax + dx * k - X, az + dz * k - Z); if (!n || m < n.m) n = { e, m, s: E.s[i - 1] + (E.s[i] - E.s[i - 1]) * k, d: dx * (ax - x0) + dz * (az - z0) > 0 ? 1 : -1 }; } }); return n;
  }

  // ---------------------------------------------------------------- začiatok a koniec
  async start() {
    if (this.on || this.bezi) return; this.bezi = 1; if (this.h.aktivuj) this.h.aktivuj(this); const { toast, esc } = this.h; try {
      const ob = this.h.obt()[0], r = await this.h.api({ akcia: this.A + 'zac', ...(ob ? { obt: ob } : {}) }); this.ob = ob || 'normalna'; this.vedie = 1; this.z = r.z || 0; this.dvaja = !!r.druhy; this.meno = r.druhy || ''; this.va++; await this.zacni();
      this.uvod(); } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); this.h.koniec(); } finally { this.bezi = 0; }
  }
  // ---- pokračovanie po obnovení stránky (src/pokracovanie.js), spoločné aj pre Výkres a Kocku
  get nazovMisie() { return 'Posledná para'; }
  get miesta() { return [VECI, TRASY, ZAC, STOJISKA]; }
  get podpis() { return (this.pp ||= odtlacok(this.miesta)); }
  ulozStav() {
    if (!this.on) return this.bezi ? undefined : null; if (this.konc || !this.S) return undefined; const p = this.h.peso(), z = (o, K) => Object.fromEntries(K.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]));
    return { z: this.z, d: { ...z(this, STAV), mier: this.rec ? 6 : this.mier, pes: p.on ? p.uloz() : null, P: this.M && this.M.e ? z(PARA, KOTOL) : 0, S: strazUloz(this.h.net, this.S), vlak: this.vedie ? this.h.vlakUloz() : null, vl: this.pvl ? this.pvl.t[0] : 0, U: this.vedie && this.U ? this.U.uloz() : 0, kv: (this.kocky || []).map((q) => q.videl) } };
  }
  async pokracuj(d, r, hrubo) {
    this.bezi = this.pokr = 1; if (this.h.aktivuj) this.h.aktivuj(this); let presne = !hrubo; try {
      this.vedie = r.vedie; this.z = this.vyzvany = r.z; this.ob = r.ob || 'normalna'; this.dvaja = false; this.meno = r.druhy || ''; this.va = d.va; await this.zacni(); const p = this.h.peso();
      if (d.paka) { this.paka = 1; this.krk = 2; this.pk.visible = false; } this.zasluha = d.zasluha || 0; this.ziad = [0, 0, (d.ziad || [])[2] || 0]; this.ziadV = d.ziadV || 0;
      if (presne && this.vedie && !(await this.h.vlakVrat(d.vlak))) { presne = false; this.h.znova(); }
      if (presne) {
        for (const k of STAV) if (d[k] !== undefined) this[k] = d[k]; if (d.P) Object.assign(PARA, d.P, { rucne: this.krk >= 4 ? 0 : 1, ticho: 1 }); (d.kv || []).forEach((v, i) => { if (this.kocky && this.kocky[i]) this.kocky[i].videl = v; }); if (d.zas && this.vedie) this.strazi(); strazVrat(this.h.net, this.S, d.S); if (this.pvl && d.vl) { this.pvl.t[0] = d.vl; this.pvl.stav(); }
        if (d.U) { this.U = new ParaUtek(this, this.ob, d.U.volny, 1); this.U.obnov(d.U); } else if (this.vedie && this.krk === 5) this.krk = 4;
        if (d.pes) { this.h.pesVrat(d.pes); this.bol = 1; } else { p.spat(''); this.bol = 0; } this.ox = undefined; this.h.dokresli();
      }
      if (r.druhy || !this.vedie) { this.dvaja = true; this.spoj(); } return presne;
    } catch (e) { this.uprac(); if (this.p0) this.h.koniec(); throw e; } finally { this.bezi = this.pokr = 0; }
  }
  async zacni(bok = 0) {
      this.M = STOJISKA[this.va * 3 % STOJISKA.length]; this.V = VECI[this.va * 5 % VECI.length];
      await this.h.postav(() => { const E = this.h.net.edges[this.M.e]; return E && E.x ? { P: [[this.M.e, 1]], e: this.M.e, s: E.len - 19, d: 1 } : null; }, () => [...this.svet(ZAC[0] + bok, ZAC[1] + bok / 2), this.uhol([-1, -0.7])], HODINA);
      this.priprav(); Object.assign(this, { par: null, zas: 0, rec: null, mier: 0, zasluha: 0, ziad: [0, 0, 0], ziadV: 0, kde: -1, ja: null, on: 1, krk: 1, paka: 0, cas: 0, tP: 0, dym: 0, konc: 0, praca: null, ox: undefined, bol: 0, pos: null }); Object.assign(PARA, { tlak: 1.5, ohen: 0.12, voda: 0.3, uhlie: 1, nadrz: 1, prik: 0, nap: 0, rucne: 1, ticho: 1 });
      if (!(this.cfg && this.cfg.u) && !this.pokr) this.navod(); if (this.dvaja) this.spoj();
  }
  /** druhý z dvojice sa pridá k misii, ktorú začal vodič */
  async pripoj() {
    if (this.on || this.bezi) return; const { toast, esc } = this.h; if (this.h.jazdim()) return toast('Najprv opusti vlak, v ktorom ideš, potom sa môžeš pridať.', 'bad'); this.bezi = 1; if (this.h.aktivuj) this.h.aktivuj(this); try {
      const r = await this.h.api({ akcia: this.A + 'prid' }); this.vedie = 0; this.z = r.z; this.ob = r.ob || 'normalna'; this.dvaja = true; this.meno = r.druhy || 'druhý hráč'; let d = null; for (let i = 0; i < 20 && !d; i++) { d = (await this.h.api({ akcia: this.A + 'noc', z: this.z, d: { ja: [0, 0, 0, 0] } })).d; if (!d || d.V === undefined) { d = null; await new Promise((q) => setTimeout(q, 1000)); } } if (!d) throw new Error('Spojenie s druhým hráčom sa nepodarilo.');
      this.va = Math.max(0, d.V | 0); await this.zacni(3); this.strazi(); this.prislo(d, 0); this.uvodDruhy();
    } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); if (this.p0) this.h.koniec(); } finally { this.bezi = 0; }
  }
  uvod() { const { toast, esc } = this.h; this.h.radio('Rušňovodič Karol', `Volám sa Karol a na Šľachtičnej som jazdil dvadsať rokov. Ráno ju odpoja a navždy z nej spravia kotol na kúrenie. Páku regulátora som im schoval ${this.V.t}. Rušeň stojí ${this.M.t}. Zachráň ju, prosím.`); if (this.dvaja) toast(`<b>${esc(this.meno)}</b> dostal výzvu, že má prísť za tebou. Kým nepríde, stálych strážnikov pri páke a pri rušni tu niet.`);
    }
  uvodDruhy() { this.h.radio('Rušňovodič Karol', `Pomôž hráčovi ${this.meno} zachrániť Šľachtičnú. Páku som schoval ${this.V.t}. Pri nej aj pri rušni stojí strážnik, ktorý sa nehne. Zabav ho rozhovorom. Potom otočíš točňu a prehodíš výhybky.`); }
  /** vodič vo dvojici začal misiu: druhému hráčovi príde výzva */
  pozvanka() { const s = this.h.spol(), d = s && s.d, z = d && !d.vediem && d[this.A]; if (!z || z === this.vyzvany || this.on || this.bezi) return; this.vyzvany = z; this.h.vyzva(d.meno, this.vyzvaT, () => this.pripoj()); }
  zrus() { if (this.on && this.dvaja) this.h.api({ akcia: this.A + 'prec', z: this.z }).catch(() => 0); this.uprac(); this.h.koniec(); }
  async odznova() { if (this.bezi) return; if (this.on && !this.vedie) return this.h.toast('Misiu začína odznova ten, kto vedie rušeň.', 'bad'); if (this.on) this.zrus(); await new Promise((q) => setTimeout(q, 300)); return this.start(); }
  uprac() {
    this.nav = null; this.rec = null; clearTimeout(this.tS); if (this.pvl) { this.pvl.zmaz(); this.vl = this.pvl = null; } if (this.dr) { this.dr.zahod(); this.dr = null; } if (this.U) { this.U.zrus(); this.U = null; } for (const c of this.C) { c.bat.zahod(); c.zahod(); } this.C = []; for (const o of this.cu || []) this.h.scene.remove(o); this.cu = [];
    if (this.g) { this.h.scene.remove(this.g); this.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.g = null; } if (this.on) Object.assign(PARA, { rucne: 0, ticho: 0 }); this.on = 0; this.steny = []; if (this.h.volby.je(this.A)) this.h.volby.ukaz(this.A, null);
  }

  // ---------------------------------------------------------------- scéna
  priprav() {
    this.uprac(); const { scene, ces, net } = this.h, g = (this.g = new THREE.Group()), b = new Builder(), y0 = (this.y0 = net.yNear(...this.svet(20, 0), 60) ?? 0), zem = (x, z) => ces.zem(...this.svet(x, z), y0);
    for (const q of VECI) this.vec(b, q, zem(q.x, q.z)); const m = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; g.add(m); scene.add(g); this.stenyHal();
    // páka regulátora: oceľová tyč s červenou rukoväťou, ktorá sa v tme len slabo leskne
    { const q = this.V, [ox, oz] = q.o, x = q.x + ox, z = q.z + oz, y = zem(x, z) + 0.08, [X, Z] = this.svet(x, z), p = new Builder(); p.rod([X - 0.4, y, Z], [X + 0.25, y, Z], 0.022, 0xc4c8ca, 10).rod([X + 0.25, y, Z], [X + 0.5, y, Z], 0.035, 0xd8322a, 12).rod([X - 0.4, y - 0.04, Z], [X - 0.4, y + 0.04, Z], 0.06, 0xaeb2b4, 12); this.pk = new THREE.Mesh(p.build(), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x4a4038 })); this.pk.frustumCulled = false; g.add(this.pk); this.kp = [X, Z]; }
    // v ostatných stojiskách stoja odstavené naftové rušne
    this.cu = []; this.cuP = []; const I = STOJISKA.filter((q) => q !== this.M); (this.h.touch ? CUDZIE.slice(0, 1) : CUDZIE).forEach((id, i) => { const S = I[(i + this.va) % I.length], E = net.edges[S.e]; let r; try { r = this.h.rusenG(id); } catch (e) { console.warn(e); return; } const a = net.at(S.e, E.len - 20 - r.l, {}); a.y = net.y(S.e, E.len - 20 - r.l); r.O.position.set(a.x, a.y, a.z); r.O.rotation.y = Math.atan2(-a.tx, -a.tz); scene.add(r.O); this.cu.push(r.O); this.cuP.push([a.x, a.z, a.tx, a.tz, r.l]); });
    // hliadka
    const ob = this.ob, O = { ...(OBT_HLIADKY[ob] || OBT_HLIADKY.normalna), n: POCET[ob] || POCET.normalna };
    this.S = new Straznici({ obt: O, trasy: TRASY.map((R) => R.map(([x, z, t, dx, dz]) => { const [X, Z] = this.svet(x, z); return { x: X, z: Z, t, a: this.uhol([dx, dz]) }; })), zakryte: (...a) => this.zakryte(...a), volne: (x, z) => this.volne(x, z, 0.35), hluk: (x, z) => (this.pvl ? this.pvl.hluk(x, z) : 0) }); if (this.A === 'para') this.vl = this.pvl = new ParaVlaky(this); /* vl číta aj main.js; Výkres má vlastný */
    this.C = this.S.L.map(() => this.policajt());
  }
  policajt() { const { scene, ces } = this.h, g = this.g, y0 = this.y0; const c = this.h.zasah.uniforma(this.straz || this.h.policia, {}); this.h.zasah.L.splice(this.h.zasah.L.indexOf(c), 1); c.g.visible = true; c.y = y0; c.bat = new Baterka(scene, ces); const n = (UH + 1) * (KR + 1), G = new THREE.BufferGeometry(), J = []; for (let i = 0; i < UH; i++) for (let j = 0; j < KR; j++) { const a = i * (KR + 1) + j; J.push(a, a + KR + 1, a + 1, a + 1, a + KR + 1, a + KR + 2); } G.setIndex(J); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); G.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); c.luc = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); c.luc.frustumCulled = false; c.luc.renderOrder = 3; g.add(c.luc); return c; }
  /** vo dvojici pribudnú dvaja stáli strážnici: jeden pri páke, druhý pri rušni */
  strazi() {
    if (this.zas) return; this.zas = 1; this.zS = this.S.L.length; const daj = (co, L) => { const m = L.find(([x, z]) => this.volne(x, z, 0.4) && !this.zakryte(x, z, co[0], co[1])) || L.find(([x, z]) => this.volne(x, z, 0.4)) || L[0]; this.S.pridaj(m[0], m[1], Math.atan2(-(co[0] - m[0]), -(co[1] - m[1])), co); this.C.push(this.policajt()); }, kruh = ([x, z], r) => Array.from({ length: 16 }, (_, i) => [x + Math.cos(i * 0.3927) * r, z + Math.sin(i * 0.3927) * r]);
    daj(this.kp, [...kruh(this.kp, 4.5), ...kruh(this.kp, 3.2)]); const G = this.h.telo(), P = [-3.2, 3.2].map((x) => { const q = G.localToWorld(v3.set(x, 0, 2)); return [q.x, q.z]; }).sort((a, b) => this.volne(...b, 0.4) - this.volne(...a, 0.4)); daj(P[0], [...kruh(P[0], 4), ...kruh(P[0], 2.8), ...kruh(P[0], 1.5)]);
  }
  /** druhý hráč odišiel: stáli strážnici odídu tiež a misia sa dá dohrať sám */
  bezStrazi() { if (!this.zas) return; this.zas = 0; this.S.L.splice(this.zS); for (const c of this.C.splice(this.zS)) { c.bat.zahod(); c.zahod(); this.g.remove(c.luc); } this.rec = null; if (this.dr) { this.dr.zahod(); this.dr = null; } }
  /** predmet na dvore */
  vec(b, q, y) {
    const [X, Z] = this.svet(q.x, q.z), box = (x, h, z, w, v, d, c) => b.box(X + x, y + h, Z + z, w, v, d, c), rnd = (i) => ((i * 7919) % 97) / 97;
    if (q.d === 'uhlie') for (let i = 0; i < 150; i++) { const a = i * 2.4, r = Math.sqrt(rnd(i + 3)), x = Math.cos(a) * r * q.l / 2, z = Math.sin(a) * r * q.w / 2, v = q.v * (1 - r * 0.9), s = 0.5 + rnd(i * 3) * 0.5; b.box(X + x, y + v / 2, Z + z, s, v + 0.2, s, [0x141416, 0x1c1c1f, 0x232326][i % 3], a); }
    else if (q.d === 'podvaly') for (let r = 0; r < 7; r++) for (let i = 0; i < 4; i++) { if (r % 2) box((i - 1.5) * q.l * 0.25, 0.12 + r * 0.24, 0, 0.25, 0.21, q.w, 0x4a3a2c); else box(0, 0.12 + r * 0.24, (i - 1.5) * q.w * 0.25, q.l, 0.21, 0.25, [0x54422f, 0x413327][i % 2]); }
    else if (q.d === 'sudy') for (const [x, z, c] of [[-0.8, -0.4, 0x2f5f8f], [0, -0.5, 0x7a2f27], [0.8, -0.35, 0x6d6f3a], [-0.4, 0.4, 0x2f5f8f], [0.45, 0.45, 0x55595c]]) { b.rod([X + x, y, Z + z], [X + x, y + 0.88, Z + z], 0.3, c, 16); for (const h of [0.3, 0.6]) b.rod([X + x, y + h - 0.015, Z + z], [X + x, y + h + 0.015, Z + z], 0.315, c, 16); }
    else if (q.d === 'bubon') { for (const s of [-0.6, 0.6]) b.rod([X + s - 0.05, y + 0.9, Z], [X + s + 0.05, y + 0.9, Z], 0.9, 0x8a6c47, 24); b.rod([X - 0.55, y + 0.9, Z], [X + 0.55, y + 0.9, Z], 0.55, 0x1f1f22, 20); }
    else if (q.d === 'kolesa') for (const o of [-1.4, 0, 1.4]) { for (const s of [-0.75, 0.75]) b.rod([X + o - 0.06, y + 0.48, Z + s], [X + o + 0.06, y + 0.48, Z + s], 0.02, 0x555, 6); for (const s of [-0.75, 0.75]) b.rod([X + o, y + 0.48, Z + s - 0.06], [X + o, y + 0.48, Z + s + 0.06], 0.48, 0x6b4a38, 22); b.rod([X + o, y + 0.48, Z - 0.9], [X + o, y + 0.48, Z + 0.9], 0.08, 0x5d5048, 10); }
    else if (q.d === 'budka') { box(0, 1.2, 0, q.l, 2.4, q.w, 0x6d7f74); box(0, 2.46, 0, q.l + 0.4, 0.12, q.w + 0.4, 0x4a4d50); box(-q.l / 2 - 0.02, 1.02, 0.3, 0.04, 1.95, 0.85, 0x4d5a52); box(0, 1.55, -q.w / 2 - 0.02, 0.9, 0.7, 0.04, 0x2a3238); }
    else { for (const s of [-1, 1]) for (let i = 0; i < 2; i++) box(s * q.l * 0.25, 0.4 + i * 0.8, 0, q.l * 0.47, 0.76, q.w * 0.92, i ? 0x8a6c47 : 0x7c603f); for (const s of [-1, 0, 1]) box(s * q.l * 0.46, q.v / 2, 0, 0.07, q.v, q.w * 0.98, 0x5d4630); }
  }
  /** steny rotundy bez brán: úseky [x0, z0, x1, z1] vo svete */
  stenyHal() {
    const { net } = this.h, S = (this.steny = []); for (const m of DEPA_STAVBY) { if (m.stanica !== STANICA || m.druh !== 'depo') continue; if (!m.geo && !m.priprav(net)) continue; const { O, R } = m.geo, [ux, uz] = m.os, X0 = net.X(m.p[0]), Z0 = net.Z(m.p[1]), W = ([u, v]) => [X0 + u * ux - v * uz, Z0 + u * uz + v * ux];
      O.forEach((a, j) => { const c = O[(j + 1) % O.length], L = Math.hypot(c[0] - a[0], c[1] - a[1]); if (L < 0.2) return; const bod = (s) => W([a[0] + (c[0] - a[0]) * s / L, a[1] + (c[1] - a[1]) * s / L]); let s = 0; for (const [p, q] of [...R[j], [L, L]]) { if (p > s + 0.05) S.push([...bod(s), ...bod(Math.min(L, p))]); s = Math.max(s, q); } }); }
  }

  // ---------------------------------------------------------------- prekážky
  vKryte(x, z, r = 0) { const [a, b] = this.miestne(x, z); return VECI.some((q) => Math.abs(a - q.x) < q.l / 2 + r && Math.abs(b - q.z) < q.w / 2 + r); }
  dom(x, z, r) { const p = this.h.peso(); return this.h.land.vDome(x, z, r, (b) => p.otvorena(b)); }
  uSteny(x, z, r) { return this.steny.some(([a, b, c, d]) => { const dx = c - a, dz = d - b, t = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(a + dx * t - x, b + dz * t - z) < r; }); }
  vozidlo(x, z, r = 0) { for (const [a, b, tx, tz, l] of this.cuP || []) { const dx = x - a, dz = z - b; if (Math.abs(dx * tx + dz * tz) < l + r && Math.abs(dx * tz - dz * tx) < 1.45 + r) return true; } for (const q of this.voz || []) { const p = q.G.worldToLocal(v3.set(x, q.G.position.y, z)); if (Math.abs(p.x) < 1.5 + r && Math.abs(p.z) < q.L + r) return true; } return false; }
  volne(x, z, r) { const [a, b] = this.miestne(x, z); return Math.hypot(a, b) > 13.4 + r && !this.vKryte(x, z, r) && !this.uSteny(x, z, r) && !this.vozidlo(x, z, r) && !this.dom(x, z, r); }
  /** steny predmetov a cudzích rušňov pre chôdzu hráča */
  ploty() {
    if (!this.on) return []; if (this.P && this.Pk === this.g) return this.P; this.Pk = this.g; const R4 = (R) => R.map((p, i) => [...p, ...R[(i + 1) % 4]]);
    return (this.P = [...VECI.flatMap((q) => { const a = q.l / 2 + 0.2, b = q.w / 2 + 0.2; return R4([[-a, -b], [a, -b], [a, b], [-a, b]].map(([p, k]) => this.svet(q.x + p, q.z + k))); }), ...this.cuP.flatMap(([x, z, tx, tz, l]) => R4([[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([p, k]) => [x + tx * p * (l + 0.2) - tz * k * 1.75, z + tz * p * (l + 0.2) + tx * k * 1.75])))]);
  }
  zakryte(x0, z0, x1, z1) { if (this.steny.some((s) => pretina(x0, z0, x1, z1, s))) return true; const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 0.6); for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; if (this.vKryte(x, z) || this.vozidlo(x, z) || this.dom(x, z, 0.02)) return true; } return false; }

  // ---------------------------------------------------------------- priebeh
  /** je rušeň celý preč z haly aj z točne? */
  get vonku() { const L = this.h.loko, [x, z] = this.miestne(L.x, L.z); return Math.hypot(x, z) > 55 && x > 0; }
  krok(dt, T) {
    if (!this.on) return; const { S } = this.h, p = this.h.peso(), L = this.h.loko; if (this.odch) return; if (!S.run || S.online || S.sleduj || S.havaria) { this.odch = 1; setTimeout(() => { this.odch = 0; if (this.on) this.zrus(); }, 0); return; } /* až po kroku hry, zvyšok kroku ešte potrebuje načítanú sieť */ if (!(dt > 0)) return; this.cas += dt;
    if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.5; const x = p.x, z = p.z; if (!p.on) { p.x = L.x; p.z = L.z; } this.voz = p.vozidla(70); p.x = x; p.z = z; }
    if (this.pvl) this.pvl.ide = 0; if (this.konc) return this.kresli(dt, T); const cita = this.citaNavod(); if (cita && !this.par) return this.kresli(dt, T); /* sám hráč má pri čítaní návodu pauzu, dvojica nie */ this.mier = Math.max(0, this.mier - dt); if (!this.vedie) return this.druhyKrok(dt, T, p);
    // na rušeň sa dá vyliezť len pri ňom a s pákou
    if (p.on) { this.pos = [p.x, p.z, p.y, this.h.look.yaw]; this.bol = 1; } else if (this.bol) { this.bol = 0; if (!this.paka || !this.priRusni(this.pos[0], this.pos[1]) || this.strazeny) { p.obnov(...this.pos); p.drzY = 0; this.bol = 1; this.h.toast(this.paka && this.strazeny ? 'Strážnik pri rušni sa na teba díva. Najprv ho musí druhý hráč zabaviť.' : this.paka ? 'Rušeň je ďaleko, musíš k nemu prísť pešo.' : 'Bez páky regulátora s rušňom nepohneš. Najprv ju nájdi.', 'bad'); } else if (this.krk < 3) { this.krk = 3; this.h.toast('Si na rušni. Vnútri ťa hliadka nevidí, ale dym áno.'); } }
    const na = !p.on; if (na && this.krk < 4) { Object.assign(S, { power: 0, tract: 0, brake: 10, v: 0 }); if (S.sit < 0) S.sit = 0; } if (this.krk >= 3 && this.krk < 5) this.kuri(dt);
    const hl = this.S.L.some((s) => s.st === 'nahana' || (s.st === 'hlada' && Math.hypot(s.x - L.x, s.z - L.z) < 26)), rych = this.ox === undefined ? 0 : Math.hypot(p.x - this.ox, p.z - this.oz) / dt; this.ox = p.x; this.oz = p.z; const kb = na ? this.budka() : null;
    const h = na ? (hl && Math.abs(S.v) < 1.5 ? { x: kb[0], z: kb[1], y: L.y, ide: false, bezi: false } : { x: 1e7, z: 1e7, y: 0, ide: false, bezi: false }) : { x: p.x, z: p.z, y: p.y, ide: rych > 0.4, bezi: rych > 2.8 }; this.ja = na ? null : h;
    if (this.rec) { const s = this.S.L[this.rec.i], d = s && !na ? Math.hypot(s.x - h.x, s.z - h.z) : 99; if (d > REC + 1.2 || !this.rec.krok(dt)) this.koniecReci(d > REC + 1.2); } h.rec = !!this.rec || this.mier > 0; const H = [h], q = this.par;
    if (q && this.krk < 5) { if (q.ja && !q.nie) H.push({ x: q.x, z: q.z, y: q.y, ide: q.ja[3] > 0.4, bezi: q.ja[3] > 2.8, rec: !!q.r || q.mier > 0 }); q.mier = q.r ? 6 : Math.max(0, (q.mier || 0) - dt); if (q.r && this.S.L[q.r[0]]) { q.r[1] -= dt; if (q.r[1] > 0) this.S.rozhovor(this.S.L[q.r[0]], 1, q.r[1]); else q.r = null; } } if (this.rec && this.S.L[this.rec.i]) this.S.rozhovor(this.S.L[this.rec.i], 0, this.rec.t);
    if (this.pvl) this.pvl.krok(dt, H.filter((x) => x !== h || !na), this.krk === 5);
    if (this.krk < 5 && this.cas > 2 && !cita && this.S.krok(Math.min(dt, 0.1), H) === 'chyteny') return void this.chyteny(); if (this.S.nova) this.zakric(...this.S.nova);
    if (this.krk === 4 && this.vonku) this.zistili(); if (this.U && this.krk === 5) { const r = this.U.krok(dt, T); if (r === 'chyteny') return void this.chyteny(this.U.zle); if (r === 'usiel') return void this.hotovo(); }
    this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = this.krk === 5 ? 0.3 : 0.15; this.panel(); }
  }
  /** kde na zemi vedľa rušňa je búdka */
  budka() { const L = this.h.loko, S = this.h.S, k = -(S.flip || 1) * 2; void k; const G = this.h.telo(), q = G.localToWorld(v3.set(0, 0, 2)); return [q.x || L.x, q.z || L.z]; }
  priRusni(x, z) { const G = this.h.telo(), q = G.worldToLocal(v3.set(x, G.position.y, z)); return Math.abs(q.x) < 5 && Math.abs(q.z - 2) < 7; }
  /** oheň, voda, tlak a dym; na studenom kotle sa všetko deje rýchlejšie než v skutočnosti */
  kuri(dt) {
    const P = PARA; if (P.tlak < TLAK * 13 / 16 + 1) P.tlak += dt * Math.max(0, P.ohen - 0.2) * 0.085 * (P.voda > 0.2 ? 1 : 0.3); this.dym = Math.max(0, Math.min(1, this.dym + dt * (P.prik > 0 ? 0.1 : -0.032)));
    if (this.dym > 0.72 && !(this.tD > 0)) { const L = this.h.loko, k = this.S.L.filter((s) => !s.co && (s.st === 'hliadka' || s.st === 'pozor')).sort((a, b) => Math.hypot(a.x - L.x, a.z - L.z) - Math.hypot(b.x - L.x, b.z - L.z))[0]; this.tD = 24; if (k) { const [a, b] = this.miestne(L.x, L.z), r = Math.hypot(a, b) || 1; [k.ex, k.ez] = this.svet(a / r * 15.5, b / r * 15.5); Object.assign(k, { st: 'hlada', t: 16, pod: 0.45, obch: 0 }); this.h.toast('<b>Policajt:</b> Odkiaľ ide ten dym? Idem sa pozrieť.', 'bad'); } } this.tD = Math.max(0, (this.tD || 0) - dt);
  }
  zakric(s, co) { const t = nah(HLAS[co]); if (co === 'stoj') { this.h.snd.beep(520, 0.12); this.h.toast(`<b>${t}</b> Utekaj z dohľadu, za roh alebo za debny.`, 'bad'); } else if (performance.now() - (this.tH || 0) > 6000) { this.tH = performance.now(); this.h.toast(`<b>Policajt:</b> ${t}`); } }
  zistili() { this.krk = 5; this.U = new ParaUtek(this, this.ob, this.chceme); }
  panel() {
    if (this.rec) return this.panelReci(); const p = this.h.peso(), { volby, touch, esc } = this.h, on = esc(this.meno || ''), P = PARA, na = !p.on, K = [], st = this.S.stav, bar = tlakBar(), de = (x) => x.toFixed(1).replace('.', ','); let t, n = this.krk;
    if (this.krk === 1) { const pri = Math.hypot(p.x - this.kp[0], p.z - this.kp[1]) < 1.9; t = pri ? 'Páka leží pri tebe. Stlač Vziať páku.' : `Nájdi páku regulátora. Karol ju schoval ${this.V.t}. Choď krokom${touch ? '' : ' (W)'}, beh je počuť, a vyhýbaj sa svetlu bateriek.${this.par ? ' Stráži ju strážnik: jeden z vás sa s ním dá do reči, druhý vezme páku.' : ''}`; if (pri) K.push(['Vziať páku', () => this.vezmi()]); this.ponukniRec(K); }
    else if (this.krk === 2) { const pri = this.priRusni(p.x, p.z); t = pri && this.strazeny ? `Toto je Šľachtičná. ${on} musí zabaviť strážnika, potom môžeš vyliezť.` : pri ? 'Toto je Šľachtičná. Stlač Vyliezť na rušeň.' : `Nájdi rušeň. Stojí ${this.M.t}. Je čierny s červenými kolesami, ostatné rušne sú naftové.`; this.ponukniRec(K); if (pri && !this.strazeny) K.push(['Vyliezť na rušeň', () => p.spat('')]); }
    else if (this.krk === 3 && !na) { t = `Schovaj sa v tme, kým hliadka odíde, potom sa vráť na rušeň. Tlak je ${de(bar)} baru.`; if (this.priRusni(p.x, p.z)) K.push(['Vyliezť na rušeň', () => p.spat('')]); }
    else if (this.krk === 3) {
      const hot = bar >= TLAK && P.voda >= VODA; t = hot ? 'Rušeň má paru. Nasaď páku regulátora a priprav sa na odchod.' : st === 'hlada' ? 'Hliadka sa ide pozrieť na dym. Neprikladaj, zoskoč a schovaj sa ďalej od rušňa.' : P.voda < VODA ? 'V kotle je málo vody. Pusti vodu a popri tom udržuj oheň.' : P.ohen < 0.45 ? `Prilož uhlie. Treba tlak aspoň ${TLAK} barov.` : 'Oheň horí, čakaj na tlak. Kým stúpa dym, ďalšie uhlie neprikladaj.';
      if (hot) K.push(['Nasadiť páku', () => { this.krk = 4; PARA.rucne = 0; this.h.brzdi(); this.h.snd.beep(880, 0.08); this.tP = 0; }]); K.push([P.prik > 0 ? 'Prikladáš…' : 'Priložiť uhlie', () => { const q = priloz(); if (q) this.h.toast(q); this.tP = 0; }, hot]); K.push([P.nap > 0 ? 'Zastaviť vodu' : 'Pustiť vodu', () => { const q = napajaj(); if (q) this.h.toast(q); this.tP = 0; }, 1]); K.push(['Zoskočiť', () => p.von(), 1]);
    } else if (this.krk === 4) t = !na ? 'Vráť sa na rušeň.' : this.naMoste() ? 'Stoj v strede točne. V paneli točne vyber Koľaj 4, 5 alebo 6, tie vedú k stanici, a otoč na ňu rušeň.' + (this.par ? ` Otočiť ju môže aj ${on}.` : '') : this.zaTocnou() ? 'Odíď z depa smerom k stanici.' : 'Povoľ brzdu, pridaj trochu pary a pomaly zájdi na točňu. Zastav v jej strede.';
    else if (this.krk === 5) { const q = this.U.teraz(na, p.x, p.z); t = q[0]; K.push(...q[1]); if (na && Math.abs(this.h.S.v) < 0.1) K.push(['Zoskočiť', () => p.von(), 1]); } if (this.krk >= 4 && !na && this.priRusni(p.x, p.z)) K.push(['Vyliezť na rušeň', () => p.spat('')]);
    K.push(['Návod', () => this.navod(), 1]); const pd = Math.round(this.S.podozrenie * 20) * 5, S = { pokoj: ['', this.pvl && this.ja && this.pvl.hluk(this.ja.x, this.ja.z) > 0.5 ? 'Vlak robí hluk, kroky ani beh teraz takmer nepočuť' : 'Hliadka o tebe nevie'], pozor: ['poz', 'Hliadka spozornela'], hlada: ['poz', 'Hliadka hľadá'], nahana: ['zle', 'Hliadka ťa naháňa, utekaj!'] }[st], cara = (k, w, x) => `${this.krk === 3 && touch ? '<span>' : ''}<span class="dr-p ${k}"><i style="width:${Math.round(w)}%"></i></span><small>${x}</small>${this.krk === 3 && touch ? '</span>' : ''}`;
    const kot = this.krk === 3 ? cara('', Math.min(100, bar / TLAK * 100), `Tlak ${de(bar)} z ${TLAK} barov`) + cara(P.voda < VODA ? 'poz' : '', P.voda * 100, `Voda ${Math.round(P.voda * 100)} %, treba ${VODA * 100} %`) + cara(this.dym > 0.72 ? 'zle' : this.dym > 0.45 ? 'poz' : '', this.dym * 100, this.dym > 0.72 ? 'Dym je vidieť' : 'Dym') : '';
    const hl = this.krk < 5 ? cara(S[0], st === 'nahana' ? 100 : pd, S[1]) : cara(...this.U.naskok()), mriezka = (x) => (kot && touch ? `<span style="display:grid;grid-template-columns:1fr 1fr;gap:0 12px">${x}</span>` : x); // na telefóne štyri ukazovatele v dvoch stĺpcoch, aby sa zmestili aj tlačidlá
    volby.ukaz(this.A, { nadpis: 'Posledná para', pod: `krok ${n} z 5`, text: `<b>Teraz:</b> ${t}${mriezka(kot + hl)}`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) });
  }
  panelReci() { const R = this.rec, esc = this.h.esc; this.h.volby.ukaz(this.A, { rec: 1, nadpis: 'Rozhovor', pod: 'strážnik sa díva na teba', text: `<b>Strážnik:</b> ${esc(R.q.t)}<span class="dr-p ${R.t < 8 ? 'zle' : R.t < 16 ? 'poz' : ''}"><i style="width:${Math.round(R.t / 2) * 5}%"></i></span><small>${R.t < 8 ? 'Už ho to nebaví, odpovedz niečo milé' : `${esc(this.meno)} má teraz voľnú cestu`}</small>`, volby: R.q.v.map(([t], i) => ({ t, main: 1, f: () => { this.h.snd.beep(this.rec && this.rec.odpovedz(i) > 0 ? 880 : 420, 0.06); this.tP = 0; } })) }); }
  vezmi() { if (this.paka) return; this.paka = 1; this.krk = Math.max(2, this.krk); this.pk.visible = false; this.h.snd.beep(990, 0.12); this.h.toast('Páku regulátora máš.'); this.zasluha++; this.tP = 0; this.skor(); }

  // ---------------------------------------------------------------- dvojica
  /** stojí pri rušni strážnik, ktorého práve nikto nezabáva? */
  get strazeny() { if (!this.zas || !this.par) return false; const s = this.S.L[this.zS + 1]; return !!(s && !(s.rec > 0) && s.st !== 'hlada' && Math.hypot(s.x - s.T[0].x, s.z - s.T[0].z) < 3); }
  ponukniRec(K) { const h = this.ja; if (!h || !this.zas || !this.par) return; const i = this.S.L.findIndex((s, k) => k >= this.zS && s.st !== 'nahana' && !(this.par.r && this.par.r[0] === k) && Math.hypot(s.x - h.x, s.z - h.z) < REC); if (i >= 0) K.unshift(['Dať sa do reči so strážnikom', () => { this.rec = new Rozhovor(i, Math.random, this.otazky); this.tP = 0; this.skor(); }]); }
  koniecReci(odisiel) { if (this.rec && this.rec.cas > 10) this.zasluha++; this.rec = null; this.mier = 6; this.h.toast(odisiel ? 'Odišiel si a strážnik sa vrátil na svoje miesto.' : 'Strážnika rozhovor prestal baviť a vracia sa na svoje miesto. Môžeš sa s ním dať do reči znova.', 'bad'); this.tP = 0; this.skor(); }
  /** čo posiela táto hra druhej: ja = poloha, k páka, r rozhovor, d koľkokrát pomohol, ž = žiadosť o otočenie točne alebo výhybku; vodič posiela aj strážnikov S, rušeň R, P, točňu T a útek U */
  balik() {
    const p = this.h.peso(), h = this.ja, o = { ja: h ? [h.x, h.z, this.h.look.yaw, h.bezi ? 4 : h.ide ? 1.7 : 0].map(z2) : 0, k: this.paka, d: Math.min(9, this.zasluha), r: this.rec ? [this.rec.i, Math.round(this.rec.t)] : 0, zi: this.ziad }; void p; if (!this.vedie) return o; const { S, I } = this.h, V = this.h.vlak(), T = this.tocna, U = this.U, m = U && U.muvP;
    return { ...o, V: this.va, p: this.krk, S: this.krk < 5 ? this.S.L.map((s) => [z2(s.x), z2(s.z), z2(s.a), STAVY.indexOf(s.st), z2(s.pod)]) : [], R: [V.H.e, z2(V.H.s), V.H.d, z2(S.v * S.flip)], P: V.P.slice(-6).map((q) => [q.e, q.d]), T: T ? [Math.round(T.u * 1e4) / 100, T.spoj[0] || T.spoj[1] ? 1 : 0] : 0, D: [Math.round(tlakBar() * 10) / 10, z2(this.dym)], U: U ? [U.volny, U.usek, ...U.V.map((q) => q.st), U.st, Math.round(U.medzera)] : 0, M: m ? [m.e, z2(m.s), m.d, z2(U.v)] : 0, ...(this.pvl ? { vl: [this.pvl.t[0], 0, 0, this.pvl.r[0], 0].map(z2) } : {}) }; void I;
  }
  get tocna() { const { net } = this.h, X = net.X(LON), Z = net.Z(LAT); for (const T of net.toc.values()) if (Math.hypot(T.x - X, T.z - Z) < 8) return T; return null; }
  skor() { if (!this.on || !this.dvaja || this.vola) return; clearTimeout(this.tS); this.tS = setTimeout(() => this.spoj(), 50); }
  async spoj() {
    if (!this.on || !this.dvaja || this.vola) return; this.vola = 1; const z = this.z; try { const r = await this.h.api({ akcia: this.A + 'noc', z, d: this.balik() }); if (!this.on || this.z !== z || this.konc) return; if (r.hotovo) return void this.hotovo(r.hotovo); if (r.zle !== undefined) return void this.chyteny(r.zle, r.eur || 0); if (r.koniec && !this.vedie) { this.h.toast(`<b>${this.h.esc(this.meno)}</b> misiu ukončil.`, 'bad'); return void this.zrus(); } this.prislo(r.d, r.vek); } catch (e) { if (!this.vedie && /skončila/.test(e.message) && this.on && !this.konc) { this.h.toast(this.h.esc(e.message), 'bad'); this.zrus(); } } finally { this.vola = 0; if (this.on && this.dvaja && !this.konc) { clearTimeout(this.tS); this.tS = setTimeout(() => this.spoj(), SPOJ); } }
  }
  /** d = správa druhej hry, vek = ako je stará v ms */
  prislo(d, vek) {
    const b = this.par, { toast, esc } = this.h, on = esc(this.meno); if (cakaNaDruheho(this, d, vek, d && (d.ja || d.p))) return;
    const J = d.ja || [b ? b.x : 0, b ? b.z : 0, 0, 0]; this.par = { ...d, x: b ? b.x : J[0], z: b ? b.z : J[1], y: b ? b.y : this.y0, mier: b ? b.mier : 0, r: d.r || null, t: 0 }; if (!b && this.vedie && this.krk < 3) { this.strazi(); this.h.snd.radio(0.6); toast(`<b>${on}</b> je tu. Pri páke aj pri rušni teraz stojí strážnik, jeden z vás ho musí zabaviť.`); }
    if (d.k && !this.paka) { this.paka = 1; this.krk = Math.max(2, this.krk); this.pk.visible = false; this.h.snd.beep(990, 0.12); toast(`<b>${on}</b> našiel páku regulátora!`); this.tP = 0; }
    if (this.vedie) { const q = d.zi || [0, 0, 0]; if (q[2] > this.ziadV) { this.ziadV = q[2]; if (q[0] === 1 && this.krk === 4 && VON.includes(q[1])) { const T = this.h.tocne, k = T.T && T.T.K.find((o) => o.k >> 1 === q[1]); if (k && this.naMoste()) { toast(`<b>${on}</b> otáča točňu.`); T.naKolaj(k.k); } } else if (q[0] === 2 && this.U && this.U.V[q[1]]) { toast(`<b>${on}</b> prehadzuje výhybku.`); this.U.prehod(this.U.V[q[1]]); } } return; }
    if (d.p > this.krk || (d.p && this.krk > d.p && d.p >= 3)) this.krk = d.p; const V = this.h.vlak(), R = d.R; if (R && d.P && d.P.length && this.h.net.edges[R[0]]) { V.zPolohy({ P: d.P, e: R[0], s: R[1] + R[2] * R[3] * Math.min(1.5, vek / 1000), d: R[2] }); this.rv = R[3]; }
    if (d.T) this.tu = [d.T[0] / 100, d.T[1]]; if (d.U) { if (!this.U) { this.krk = 5; this.U = new ParaUtek(this, this.ob, d.U[0]); } this.U.zoSpravy(d.U, d.M); if (d.U[1] !== this.kde) { this.kde = d.U[1]; const q = this.U.V[this.kde].stoj, p = this.h.peso(); this.rec = null; p.obnov(q.x + 1.5, q.z + 1.5, this.h.ces.zem(q.x + 1.5, q.z + 1.5, q.y) ?? q.y, 0); p.drzY = 0; this.pos = null; this.h.radio('Rušňovodič Karol', ['Naskoč, odveziem ťa autom k výhybke pred stanicou. Prehoď ju skôr, než príde rušeň.', 'Teraz k ďalšej výhybke. Keď rušeň prejde za ňu a chcete ísť na juh, prehoď ju na stanicu.', 'Som s tebou za stanicou. Tu sa delí trať na Handlovú a Chynorany, prehoď výhybku na tú, kde polícia nečaká.'][this.kde]); } }
  }
  /** druhý hráč: rušeň, hliadku aj políciu ukazuje podľa hry vodiča */
  druhyKrok(dt, T, p) {
    const { S, net, look } = this.h, q = this.par; Object.assign(S, { power: 0, tract: 0, brake: 10, v: 0 }); if (!p.on) { p.obnov(...(this.pos || [...this.svet(...ZAC), this.y0, 0])); p.drzY = 0; } else this.pos = [p.x, p.z, p.y, look.yaw];
    const v = this.ox === undefined ? 0 : Math.hypot(p.x - this.ox, p.z - this.oz) / dt; this.ox = p.x; this.oz = p.z; this.ja = { x: p.x, z: p.z, y: p.y, ide: v > 0.4 && v < 20, bezi: v > 2.8 && v < 20 }; if (this.rec) { const s = this.S.L[this.rec.i], d = s ? Math.hypot(s.x - p.x, s.z - p.z) : 99; if (d > REC + 1.2 || !this.rec.krok(dt)) this.koniecReci(d > REC + 1.2); }
    if (q) { const k = Math.min(1, dt * 1.6); (q.S || []).forEach((a, i) => { const s = this.S.L[i]; if (!s) return; const l = Math.hypot(a[0] - s.x, a[1] - s.z); s.v = l > 0.25 ? 1.3 : 0; if (l > 25) { s.x = a[0]; s.z = a[1]; } s.x += (a[0] - s.x) * k; s.z += (a[1] - s.z) * k; this.S.otoc(s, a[2], dt * 4); s.st = STAVY[a[3]] || 'hliadka'; s.pod = a[4] || 0; }); if (this.rv && (q.t || 0) < 2) this.h.vlak().move(this.rv * dt); }
    if (this.pvl) this.pvl.krok(dt, [], 0, q && q.vl && q.vl.length ? q.vl : null, q ? q.t : 0);
    const M = this.tocna; if (M && this.tu) { const o = Math.atan2(Math.sin(this.tu[0] - M.u), Math.cos(this.tu[0] - M.u)), c = Math.abs(o) < 0.002, z = c && this.tu[1]; if (!c || (z && !(M.spoj[0] || M.spoj[1]))) { M.m = 1; net.natocMost(M, c ? this.tu[0] : M.u + Math.sign(o) * Math.min(Math.abs(o), 0.16 * dt), !!z); this.h.tocne.model(M); } } this.h.locs(); if (this.U) this.U.krokDruhy(dt, T);
    this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.25; this.panelDruhy(p); }
  }
  ziadaj(a, b) { this.ziad = [a, b, this.ziad[2] + 1]; this.zasluha++; this.h.snd.beep(700, 0.05); this.tP = 0; this.skor(); }
  panelDruhy(p) {
    if (this.rec) return this.panelReci(); const { volby, esc } = this.h, on = esc(this.meno), K = [], q = this.par, D = (q && q.D) || [0, 0]; let t;
    if (!q) t = `Čakám na spojenie s hráčom ${on}.`; else if (this.krk === 1) { const pri = Math.hypot(p.x - this.kp[0], p.z - this.kp[1]) < 1.9; t = pri ? 'Páka leží pri tebe. Stlač Vziať páku.' : `Nájdite páku regulátora. Karol ju schoval ${this.V.t}. Stojí pri nej strážnik: jeden z vás sa s ním dá do reči, druhý ju vezme.`; if (pri) K.push(['Vziať páku', () => this.vezmi()]); this.ponukniRec(K); }
    else if (this.krk === 2) { t = `Páku máte. Rušeň stojí ${this.M.t}. Zabav strážnika pri ňom, kým ${on} vylezie hore.`; this.ponukniRec(K); } else if (this.krk === 3) { t = `${on} kúri, tlak je ${D[0].toFixed(1).replace('.', ',')} z ${TLAK} barov.${D[1] > 0.6 ? ' Dymu je veľa, hliadka sa príde pozrieť!' : ''} Zabávaj strážnika a drž sa ďalej od svetla bateriek.`; this.ponukniRec(K); }
    else if (this.krk === 4) { const [x, z] = this.miestne(p.x, p.z), L = this.h.loko, m = this.miestne(L.x, L.z), na = Math.hypot(...m) < 3 && !this.rv, bl = Math.hypot(x, z) < 20; t = !na ? `${on} ide s rušňom na točňu. Počkaj pri nej.` : bl ? 'Rušeň stojí na točni. Otoč ju na koľaj, ktorá vedie k stanici.' : 'Rušeň stojí na točni. Podíď k nej a otoč ju.'; if (na && bl) VON.forEach((e, i) => K.push([`Otočiť na koľaj ${i + 4}`, () => this.ziadaj(1, e)])); }
    else { const U = this.U, k = U && U.priPake(p.x, p.z); t = !U ? 'Rušeň odchádza z depa.' : k ? `Výhybka vedie: ${k.v[k.st][1]}. Prehodíš ju tlačidlom, keď na nej rušeň nestojí.` : 'Páka výhybky je pri svietiacej tabuľke vedľa koľaje. Choď k nej.'; if (k) K.push(['Prehodiť výhybku', () => this.ziadaj(2, U.V.indexOf(k))]); }
    K.push(['Návod', () => this.navod(), 1]); const st = this.S.stav, P = this.krk === 5 && this.U ? this.U.naskok() : { pokoj: ['', 0, 'Hliadka o vás nevie'], pozor: ['poz', 35, 'Hliadka spozornela'], hlada: ['poz', 65, 'Hliadka hľadá'], nahana: ['zle', 100, 'Hliadka naháňa!'] }[st]; volby.ukaz(this.A, { nadpis: 'Posledná para', pod: `krok ${this.krk} z 5`, text: `<b>Teraz:</b> ${t}<span class="dr-p ${P[0]}"><i style="width:${Math.round(P[1])}%"></i></span><small>${P[2]}</small>`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) });
  }
  /** postava druhého hráča; v rušni ho nevidno */
  postava(dt, T) {
    const q = this.par; if (!q) return; const { ces, scene } = this.h; q.t += dt; let c = this.dr; if (!c) { const i = 2 % OBLEK.length; c = this.dr = new Clen({ scene, ces }, HV, { plet: PLET[i], vlasy: VLASY[i], topanky: 0x151515, ciapka: 0, uniforma: 0, ...OBLEK[i] }); c.kr = 0; c.y = this.y0; } if (!q.ja) { c.g.visible = false; return; }
    const dx = q.ja[0] - q.x, dz = q.ja[1] - q.z, l = Math.hypot(dx, dz), k = l > 30 ? 1 : Math.min(1, dt * 1.7), v = Math.min(5, l * 1.7); q.x += dx * k; q.z += dz * k; c.x = q.x; c.z = q.z; if (v > 0.3) this.S.otoc(c, Math.atan2(-dx, -dz), dt * 8); else this.S.otoc(c, q.ja[2], dt * 4); c.y += ((ces.zem(q.x, q.z, c.y) ?? c.y) - c.y) * Math.min(1, dt * 9); c.w += ((v > 0.3 ? Math.min(1.5, v / 1.6) : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * v * 3; q.y = c.y; c.g.visible = true; c.kresli(c.g, c.x, c.y, c.z, c.a, 'volny', T);
  }
  naMoste() { const L = this.h.loko, [x, z] = this.miestne(L.x, L.z); return Math.hypot(x, z) < 6; }
  zaTocnou() { const L = this.h.loko, [x, z] = this.miestne(L.x, L.z); return x + -z > 8 && Math.hypot(x, z) >= 6; }
  navod() { const K = this.h.karta(), p = this.h.peso(), c = this.cfg; this.nav = p.on ? [p.x, p.z] : [0, 0]; ukazNavod(K, 'Ako zachrániť Šľachtičnú', this.kroky((c && c.pokuta) || 500)); this.navK = K.parentNode; }
  kroky(pokuta) {
    return [['Nájdi páku regulátora.', `Karol ju schoval ${this.V.t}. Na mape ju neuvidíš.`], ['Nájdi rušeň.', `Stojí ${this.M.t}. Vyliezť naň môžeš až s pákou.`], ['Zakúr.', `Prikladaj uhlie, doplň vodu a počkaj na ${TLAK} barov. Každé priloženie robí dym. Keď je ho veľa, hliadka sa príde pozrieť, vtedy zoskoč a schovaj sa.`],
      ['Otoč rušeň na točni.', 'Zájdi pomaly do stredu točne a otoč ju na koľaj k stanici.'], ['Ujdi.', 'Polícia zistí, že rušeň zmizol. Karol ti povie, na ktorých dvoch tratiach čaká hliadka. Pred výhybkou zastav, zoskoč a prehoď páku pri svietiacej tabuľke. Na Nitrianske Pravno sa ide rovno, na Handlovú a Chynorany treba za druhou výhybkou cúvať cez stanicu.'], ...(this.dvaja ? [['Vo dvojici si úlohy rozdeľte.', 'Jeden vedie rušeň a kúri. Druhý zabáva strážnikov rozhovorom, otočí točňu a prehadzuje výhybky.']] : []), ['Keď ťa chytia,', `misia sa skončí a zaplatíš pokutu ${suma(pokuta)}.`]];
  }
  citaNavod() { if (!this.nav) return false; if (this.navK.hidden) { this.nav = null; return false; } const p = this.h.peso(); if (p.on) { p.x = this.nav[0]; p.z = this.nav[1]; } this.h.S.v = 0; return true; }
  /** chytený hráč: pokuta a koniec misie, bez násilia */
  /** kod: 0 hliadka v depe, 1 vozík, 2 až 4 hliadka na trati (SMERY); eur = pokuta, keď ju už strhol server (druhý z dvojice) */
  async chyteny(kod = 0, eur) {
    if (this.konc) return; this.konc = 1; this.rec = null; this.h.snd.beep(300, 0.4); this.h.S.v = 0; let r = null; if (eur !== undefined) r = { eur }; else try { r = await this.h.api({ akcia: this.A + 'chyt', zle: kod }); } catch (e) { /* pokuta sa bez spojenia nestrhne */ } if (!this.on) return; if (r && r.profil) this.h.profil(r.profil);
    this.karta('Chytili ťa', `${kod > 1 ? `Na trati smerom na ${SMERY[kod - 2].n} už čakala hliadka` : kod ? 'Policajný vozík rušeň dobehol' : `Hliadka ${this.dvaja ? 'vás' : 'ťa'} našla v depe`} a Šľachtičná ide späť do rotundy.${r && r.eur ? ` Pokuta je <b>${suma(r.eur)}</b>.` : ''} Karol verí, že to skúsiš znova.`, '', this.vedie);
  }
  async hotovo(hot) {
    if (this.konc) return; this.konc = 1; this.rec = null; this.h.volby.ukaz(this.A, null); this.h.snd.beep(990, 0.25); let r = hot || null, ch = ''; for (let i = 0; i < 4 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 2500)); try { r = await this.h.api({ akcia: this.A + 'utek' }); } catch (e) { ch = e.message; } } if (!this.on) return;
    if (r) this.h.hotovo(r); this.karta('Šľachtičná je zachránená', r && r.nic ? 'Rušeň je zachránený, ale na odmenu bolo treba aspoň raz pomôcť: zabaviť strážnika, nájsť páku, otočiť točňu alebo prehodiť výhybku.' : r ? `Karol ti ďakuje. Rušeň, ktorý mal navždy len kúriť v depe, zase jazdí.${r.dar ? ' <b>475.1 je odteraz tvoja</b>, nájdeš ju v depe.' : ''}` : `Odmenu sa nepodarilo pripísať: ${this.h.esc(ch)}`, r ? `<div class="odm"><b>${r.eur ? '+' + suma(r.eur) : (r.nic ? 'Bez odmeny' : 'Dnes už bez odmeny')}</b>${r.xp ? `<b>+${r.xp} XP</b>` : ''}</div>` : '', 0);
  }
  karta(n, t, o, znova) { const K = this.h.karta(); K.innerHTML = `<h2>${n}</h2><p>${t}</p>${o}<div class="row">${znova ? '<button class="main" data-d="znova">Skúsiť znova</button>' : ''}<button${znova ? '' : ' class="main"'} data-d="menu">Do menu</button></div>`; K.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { K.parentNode.hidden = true; if (b.dataset.d === 'znova') this.odznova(); else this.zrus(); }; }); }

  // ---------------------------------------------------------------- kreslenie
  kresli(dt, T) {
    const { ces } = this.h; this.S.L.forEach((s, i) => { const c = this.C[i], g = c.g; c.x = s.x; c.z = s.z; c.a = s.a; c.y += (ces.zem(s.x, s.z, c.y) - c.y) * Math.min(1, dt * 9); c.w += ((s.v ? 1 : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * s.v * 3.4; c.akt = 'volny'; s.y = c.y; g.visible = true; c.kresli(g, c.x, c.y, c.z, c.a, 'volny', T); c.bat.krok(c, null, 0, 1); });
    const n = (this.kn = ((this.kn || 0) + 1) % this.C.length); this.luc(this.S.L[n], this.C[n]); if (this.pvl) this.pvl.kresli(dt, T); this.postava(dt, T);
  }
  luc(s, c) {
    const { ces } = this.h, O = this.S.k, P = c.luc.geometry.attributes.position, F = c.luc.geometry.attributes.color, f = FARBY[s.st === 'nahana' ? 2 : s.st === 'hliadka' && s.pod < 0.25 ? 0 : 1]; let k = 0;
    for (let i = 0; i <= UH; i++) { const a = s.a + (i / UH - 0.5) * 2 * O.uhol, sx = -Math.sin(a), sz = -Math.cos(a), kr = Math.abs(i / UH - 0.5) * 2; let D0 = O.vidi; for (let d = 1.5; d < O.vidi; d += 0.9) { const x = s.x + sx * d, z = s.z + sz * d; if (this.vKryte(x, z) || this.uSteny(x, z, 0.5) || this.vozidlo(x, z) || this.dom(x, z, 0.02)) { D0 = d; break; } }
      for (let j = 0; j <= KR; j++, k++) { const d = 0.6 + (D0 - 0.6) * j / KR, x = s.x + sx * d, z = s.z + sz * d, u = (1 - 0.8 * d / O.vidi) * (1 - kr * kr) * f[3]; P.setXYZ(k, x, ces.zem(x, z, c.y) + 0.09, z); F.setXYZ(k, f[0] * u, f[1] * u, f[2] * u); } }
    P.needsUpdate = F.needsUpdate = true;
  }
}
