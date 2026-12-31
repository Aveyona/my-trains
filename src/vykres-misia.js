// Výkres z roku 1940: v noci v areáli bývalej Dreviny v Turanoch hráč podľa opisu nájde starý výkres píly, prejde s ním k vlečke a potichu odíde s rušňom.
// Hliadka, rozhovory, dvojica, karty aj kreslenie sú spoločné s misiou Posledná para (src/para-misia.js). Odmenu a pokutu určuje server (includes/vykres.php), do múzea vezie výkres misia htur1.
// Areál je skutočný (src/modely/stavby/turany-areal.js), strážnici, veci na dvore a výkres sú vymyslené. Osi misie: x na východ, z na juh od stredu areálu; výkres je najviac asi 30 sekúnd behu od začiatku aj od rušňa; miesta sú zapísané v osiach hál u, v (pootočené o 19,1°).
import * as THREE from 'three';
import { Builder } from './build.js';
import { Straznici, OBT_HLIADKY, REC } from './straznici.js';
import { ParaMisia } from './para-misia.js';
import { suma } from './misie.js';
import { ukazNavod } from './drezina-navod.js';
import { cakaNaDruheho } from './pokracovanie.js';
import { VykresVlaky } from './vykres-vlaky.js';

const LON = 190334300, LAT = 491049800, HODINA = 1, A = -19.1 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A);
/** z osí hál do osí misie */
const P = (u, v) => [u * CA - v * SA, u * SA + v * CA];
/** vlečka: koľaj, kde stojí rušeň, a rýchlosť, nad ktorou ho je počuť (km/h) */
export const VLECKA = { e: 13157, s: 272 }, TICHO = 10;
/** predmety na dvore (ako v src/para-misia.js); výkres je vždy pri jednom z nich */
export const VECI = [
  { d: 'debny', u: -42, v: -120, l: 3.2, w: 1.4, v0: 1.7, t: 'za debnami pri dlhej západnej stene veľkej haly', o: [-0.3, -1.6] },
  { d: 'sudy', u: -46, v: -165, l: 2.6, w: 1.8, v0: 1, t: 'pri sudoch v kúte medzi veľkou halou a jej vyššou časťou', o: [-0.2, 1.6] },
  { d: 'podvaly', u: -66, v: -208, l: 3.4, w: 1.5, v0: 1.7, t: 'za stohom trámov severne od vyššej časti veľkej haly', o: [0, -1.5] },
  { d: 'bubon', u: -22, v: -228, l: 2, w: 1.4, v0: 1.8, t: 'za veľkým dreveným bubnom na kábel pri severnej stene veľkej haly', o: [0, 1.5] },
  { d: 'debny', u: -92, v: -140, l: 3.2, w: 1.4, v0: 1.7, t: 'za debnami uprostred voľnej plochy západne od veľkej haly', o: [0, 1.5] },
  { d: 'sudy', u: -118, v: -187, l: 2.6, w: 1.8, v0: 1, t: 'pri sudoch na západnom okraji voľnej plochy', o: [0.2, 1.6] },
  { d: 'podvaly', u: -84, v: -182, l: 3.4, w: 1.5, v0: 1.7, t: 'za stohom trámov na voľnej ploche západne od vyššej časti veľkej haly', o: [0, 1.5] },
  { d: 'budka', u: -98, v: -222, l: 2.6, w: 2.6, v0: 2.7, t: 'za plechovou búdkou v severozápadnom rohu areálu', o: [0, 2] },
  // len úkryty
  { d: 'debny', u: -47, v: -240, l: 3.2, w: 1.4, v0: 1.7 }, { d: 'debny', u: -112, v: -128, l: 3.2, w: 1.4, v0: 1.7 }, { d: 'sudy', u: -82, v: -158, l: 2.6, w: 1.8, v0: 1 }, { d: 'podvaly', u: -124, v: -214, l: 3.4, w: 1.5, v0: 1.7 }, { d: 'debny', u: -66, v: -108, l: 3.2, w: 1.4, v0: 1.7 },
].map(({ u, v, v0, ...q }) => { const [x, z] = P(u, v); return { ...q, x, z, v: v0 }; });
const SKRYSE = VECI.filter((q) => q.t);
/** trasy strážnikov v osiach hál: [u, v, koľko stojí, smer pohľadu du, dv]; prvých n podľa obtiažnosti */
export const TRASY = [
  [[-50, -106, 3, 0, 1], [-52, -172, 4, 0, -1], [-72, -164, 3, -1, 0]],
  [[-30, -244, 4, 0.6, -1], [-4, -240, 3, 0.4, -1], [-46, -226, 3, -1, 0.4]],
  [[-100, -120, 3, -1, 0.3], [-104, -172, 4, 0, -1], [-76, -140, 3, 1, 0]],
  [[-70, -214, 3, 0, -1], [-92, -210, 3, -1, 0], [-76, -194, 4, 0, 1]],
  [[-126, -170, 3, 0, 1], [-126, -206, 4, 0, -1], [-108, -196, 3, 1, 0]],
  [[-74, -116, 3, 1, 0], [-96, -100, 3, -1, 0], [-76, -92, 4, 0, 1]],
  [[-52, -216, 3, -1, 0], [-22, -221, 4, 0, -1], [-60, -228, 3, 0, -1]],
  [[-122, -142, 3, -1, 0], [-96, -150, 4, 1, 0], [-108, -164, 3, 0, -1]],
].map((R) => R.map(([u, v, t, a, b]) => [...P(u, v), t, ...P(a, b)]));
const POCET = { lahka: 4, normalna: 6, narocna: 8 }, ZAC = P(-136, -118);
const STRAZ = { ob: { hore: 0x1f2a3a, dole: 0x20242b, ciapka: 0x1f2a3a, uniforma: 0 }, plecia: 0x8a9096, chrbat: 'STRÁŽ' };
const HLAS = { stoj: ['Stoj! Kto je tam?', 'Stáť! Vidím ťa!'], videli: ['Je tam niekto?', 'Hej, kto je tam?'], poculi: ['Počul si to?', 'Čo to bolo?'], stratil: ['Kam zmizol?', 'Niekde tu musí byť.'], nic: ['Asi kuna. Tie sa tu množia.', 'Nič. Len plech na streche.'], dorozpraval: ['Tak ja idem zase strážiť. Dobrú noc.', 'No nič, musím na svoje miesto.'] };
const OTAZKY = [['Viete, že tu strážim starý papier?', ['Papier? A je na ňom aspoň niečo pekné?', 1], ['Viem. Kedy končíte?', -1], ['Aha.', 0]], ['Vy ste odtiaľto, z Turian?', ['Zo Sučian, chodím sem na vlaky.', 1], ['Som tu len na návšteve.', 1], ['Prečo sa pýtate?', -1]], ['Moja babka robila v Drevine. Doma máme samé dvere.', ['Vraj ich tu robili naozaj dobre.', 1], ['A okná nemáte?', 1], ['To musí byť prievan.', -1]]];
const nah = (l) => l[Math.random() * l.length | 0], z2 = (x) => Math.round(x * 100) / 100, STAVY = ['hliadka', 'pozor', 'hlada', 'nahana'], v3 = new THREE.Vector3();

export class VykresMisia extends ParaMisia {
  static VECI = VECI; static TRASY = TRASY; static SKRYSE = SKRYSE;
  get A() { return 'vyk'; }
  get otazky() { return OTAZKY; }
  get vyzvaT() { return 'Som v Turanoch v areáli starej Dreviny a hľadám výkres z roku 1940. Poď mi pomôcť, treba zabaviť strážnikov.'; }
  get straz() { return STRAZ; }
  svet(x, z) { const { net } = this.h; return [net.X(LON) + x, net.Z(LAT) + z]; }
  miestne(x, z) { const { net } = this.h; return [x - net.X(LON), z - net.Z(LAT)]; }

  // ---------------------------------------------------------------- začiatok
  uvod() { this.h.radio('Kresliarka Anna', `Volám sa Anna a v Drevine som kreslila celý život. Ráno všetko z dvora vyvezú na skládku, aj výkres veľkej píly z roku 1940. Nikto mi neverí, že tam ešte je. Schovala som ho ${this.V.t}. Rušeň ťa čaká na vlečke na severnom konci areálu.`); if (this.dvaja) this.h.toast(`<b>${this.h.esc(this.meno)}</b> dostal výzvu, že má prísť za tebou. Kým nepríde, stálych strážnikov pri výkrese a pri rušni tu niet.`); }
  uvodDruhy() { this.h.radio('Kresliarka Anna', `Pomôž hráčovi ${this.meno} nájsť môj výkres. Je ${this.V.t}. Pri ňom aj pri rušni stojí strážnik, ktorý sa nehne. Zabav ho rozhovorom.`); }
  get nazovMisie() { return 'Výkres z roku 1940'; }
  get miesta() { return [VECI, SKRYSE, TRASY, ZAC, VLECKA]; }
  async zacni(bok = 0) {
    this.V = SKRYSE[this.va * 5 % SKRYSE.length]; const { e, s } = VLECKA;
    await this.h.postav(() => { const E = this.h.net.edges[e]; return E && E.x ? { P: [[e, -1]], e, s, d: -1 } : null; }, () => [...this.svet(ZAC[0] + bok, ZAC[1] + bok / 2), this.uhol(P(1, -0.6))], HODINA);
    this.priprav(); Object.assign(this, { par: null, zas: 0, rec: null, mier: 0, zasluha: 0, ziad: [0, 0, 0], ziadV: 0, ja: null, on: 1, krk: 1, paka: 0, cas: 0, tP: 0, hluk: 0, konc: 0, ox: undefined, bol: 0, pos: null });
    if (!(this.cfg && this.cfg.u) && !this.pokr) this.navod(); if (this.dvaja) this.spoj();
  }
  priprav() {
    this.uprac(); const { scene, ces, net } = this.h, g = (this.g = new THREE.Group()), y0 = (this.y0 = net.yNear(...this.svet(...ZAC), 400) ?? 0), zem = (x, z) => ces.zem(...this.svet(x, z), y0);
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
    // terén sa môže načítať až po začiatku misie, výšku každej veci preto dorovná krok()
    this.nizko = []; const daj = (m, x, z, y) => { this.nizko.push({ m, y, p: this.svet(x, z) }); g.add(m); }; for (const q of VECI) { const b = new Builder(), y = zem(q.x, q.z); this.vec(b, q, y); const m = new THREE.Mesh(b.build(), mat); m.castShadow = m.receiveShadow = true; daj(m, q.x, q.z, y); } scene.add(g); this.steny = []; this.cu = []; this.cuP = [];
    // výkres: zrolovaný papier previazaný červenou stužkou, v tme sa len slabo belie
    { const q = this.V, x = q.x + q.o[0], z = q.z + q.o[1], y1 = zem(x, z), y = y1 + 0.09, [X, Z] = this.svet(x, z), p = new Builder(); p.rod([X - 0.45, y, Z], [X + 0.45, y, Z], 0.06, 0xd9cfae, 14).rod([X - 0.03, y, Z], [X + 0.03, y, Z], 0.066, 0xb8322a, 14); this.pk = new THREE.Mesh(p.build(), new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x4a4638 })); daj(this.pk, x, z, y1); this.kp = [X, Z]; }
    const ob = this.ob, O = { ...(OBT_HLIADKY[ob] || OBT_HLIADKY.normalna), n: POCET[ob] || POCET.normalna };
    this.S = new Straznici({ obt: O, trasy: TRASY.map((R) => R.map(([x, z, t, dx, dz]) => { const [X, Z] = this.svet(x, z); return { x: X, z: Z, t, a: this.uhol([dx, dz]) }; })), zakryte: (...a) => this.zakryte(...a), volne: (x, z) => this.volne(x, z, 0.35), hluk: (x, z) => (this.vl ? this.vl.hluk(x, z) : 0) });
    this.C = this.S.L.map(() => this.policajt());
  }
  // ---------------------------------------------------------------- nákladný vlak na trati
  /** vlak postaví, až keď je načítaná celá jeho trať */
  vlaky(hod) { try { const q = new VykresVlaky(this, hod); if (q.s) this.vl = q; } catch (e) { console.warn('Vlak misie', e); this.bezVl = 1; } }
  uprac() { if (this.vl) { this.vl.zmaz(); this.vl = null; } this.hod = null; this.bezVl = 0; super.uprac(); }
  ulozStav() { const r = super.ulozStav(); if (r && r.d && this.vl) r.d.vl = this.vl.uloz(); return r; }
  async pokracuj(d, r, hrubo) { const x = await super.pokracuj(d, r, hrubo); if (d.vl) { if (this.vl) this.vl.zmaz(); this.vl = null; this.hod = d.vl; } return x; }
  kresli(dt, T) { super.kresli(dt, T); if (this.vl) this.vl.kresli(dt); }
  /** veci na dvore položí na terén, keď sa načíta */
  poloz() { const { land, ces } = this.h; this.nizko = this.nizko.filter((q) => { if (!land.t || !land.at(...q.p)) return true; q.m.position.y = ces.zem(...q.p, this.y0) - q.y; return false; }); }
  vKryte(x, z, r = 0) { const [a, b] = this.miestne(x, z); return VECI.some((q) => Math.abs(a - q.x) < q.l / 2 + r && Math.abs(b - q.z) < q.w / 2 + r); }
  volne(x, z, r) { return !this.vKryte(x, z, r) && !this.vozidlo(x, z, r) && !this.dom(x, z, r); }
  ploty() {
    if (!this.on) return []; if (this.P && this.Pk === this.g) return this.P; this.Pk = this.g;
    return (this.P = VECI.flatMap((q) => { const a = q.l / 2 + 0.2, b = q.w / 2 + 0.2, R = [[-a, -b], [a, -b], [a, b], [-a, b]].map(([p, k]) => this.svet(q.x + p, q.z + k)); return R.map((p, i) => [...p, ...R[(i + 1) % 4]]); }));
  }

  // ---------------------------------------------------------------- priebeh
  krok(dt, T) {
    if (!this.on) return; const { S } = this.h, p = this.h.peso(), L = this.h.loko; if (this.odch) return; if (!S.run || S.online || S.sleduj || S.havaria) { this.odch = 1; setTimeout(() => { this.odch = 0; if (this.on) this.zrus(); }, 0); return; } if (!(dt > 0)) return; this.cas += dt;
    if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.5; const x = p.x, z = p.z; if (!p.on) { p.x = L.x; p.z = L.z; } this.voz = p.vozidla(70); p.x = x; p.z = z; if (this.nizko.length) this.poloz(); if (!this.vl && !this.bezVl) this.vlaky(this.hod); } if (this.vl) this.vl.ide = 0;
    if (this.konc) return this.kresli(dt, T); const cita = this.citaNavod(); if (cita && !this.par) return this.kresli(dt, T); this.mier = Math.max(0, this.mier - dt); if (!this.vedie) return this.druhyKrok(dt, T, p);
    if (p.on) { this.pos = [p.x, p.z, p.y, this.h.look.yaw]; this.bol = 1; } else if (this.bol) { this.bol = 0; if (!this.paka || !this.priRusni(this.pos[0], this.pos[1]) || this.strazeny) { p.obnov(...this.pos); p.drzY = 0; this.bol = 1; this.h.toast(this.paka && this.strazeny ? 'Strážnik pri rušni sa na teba díva. Najprv ho musí druhý hráč zabaviť.' : this.paka ? 'Rušeň je ďaleko, musíš k nemu prísť pešo.' : 'Bez výkresu neodídeš. Najprv ho nájdi.', 'bad'); } else if (this.krk < 3) { this.krk = 3; this.h.toast(`Si na rušni. Choď najviac ${TICHO} km/h, rýchlejšiu jazdu strážnici počujú.`); } }
    const na = !p.on; if (na && this.krk < 3) { Object.assign(S, { power: 0, tract: 0, brake: 10, v: 0 }); if (S.sit < 0) S.sit = 0; }
    const rych = this.ox === undefined ? 0 : Math.hypot(p.x - this.ox, p.z - this.oz) / dt, k = Math.abs(S.v) * 3.6; this.ox = p.x; this.oz = p.z;
    if (na && this.krk === 3) { this.hluk = Math.max(0, Math.min(1, this.hluk + dt * (k > TICHO ? (0.05 + (k - TICHO) * 0.03) * (1 - (this.vl ? this.vl.hluk(L.x, L.z) : 0)) : -0.05))); if (this.hluk >= 1) return void this.chyteny(1); if (this.vonku) return void this.hotovo(); }
    const hl = na && k < 5 && this.S.L.some((s) => s.st === 'nahana' && Math.hypot(s.x - L.x, s.z - L.z) < 26), kb = hl ? this.budka() : null;
    const h = na ? (hl ? { x: kb[0], z: kb[1], y: L.y, ide: false, bezi: false } : { x: 1e7, z: 1e7, y: 0, ide: false, bezi: false }) : { x: p.x, z: p.z, y: p.y, ide: rych > 0.4, bezi: rych > 2.8 }; this.ja = na ? null : h;
    if (this.rec) { const s = this.S.L[this.rec.i], d = s && !na ? Math.hypot(s.x - h.x, s.z - h.z) : 99; if (d > REC + 1.2 || !this.rec.krok(dt)) this.koniecReci(d > REC + 1.2); } h.rec = !!this.rec || this.mier > 0; const H = [h], q = this.par;
    if (q) { if (q.ja && !q.nie) H.push({ x: q.x, z: q.z, y: q.y, ide: q.ja[3] > 0.4, bezi: q.ja[3] > 2.8, rec: !!q.r || q.mier > 0 }); q.mier = q.r ? 6 : Math.max(0, (q.mier || 0) - dt); if (q.r && this.S.L[q.r[0]]) { q.r[1] -= dt; if (q.r[1] > 0) this.S.rozhovor(this.S.L[q.r[0]], 1, q.r[1]); else q.r = null; } } if (this.rec && this.S.L[this.rec.i]) this.S.rozhovor(this.S.L[this.rec.i], 0, this.rec.t);
    if (this.vl) this.vl.krok(dt, H.filter((x) => x.x < 1e6 && !(na && x === h)));
    if (this.cas > 2 && !cita && this.S.krok(Math.min(dt, 0.1), H) === 'chyteny') return void this.chyteny(); if (this.S.nova) this.zakric(...this.S.nova);
    this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.15; this.panel(); }
  }
  /** rušeň prešiel z vlečky na staničné koľaje */
  get vonku() { const H = this.h.vlak().H; return !!H && H.e !== VLECKA.e; }
  zakric(s, co) { const t = nah(HLAS[co]); if (co === 'stoj') { this.h.snd.beep(520, 0.12); this.h.toast(`<b>${t}</b> Utekaj z dohľadu, za roh alebo za debny.`, 'bad'); } else if (performance.now() - (this.tH || 0) > 6000) { this.tH = performance.now(); this.h.toast(`<b>Strážnik:</b> ${t}`); } }
  vezmi() { if (this.paka) return; this.paka = 1; this.krk = Math.max(2, this.krk); this.pk.visible = false; this.h.snd.beep(990, 0.12); this.h.toast('Výkres máš. Naozaj je na ňom rok 1940 a veľká štvorrámová píla.'); this.zasluha++; this.tP = 0; this.skor(); }
  /** pásik so stavom hliadky pod textom */
  pasik() { const st = this.S.stav, pd = Math.round(this.S.podozrenie * 20) * 5, [k, x] = { pokoj: ['', this.vl && this.ja && this.vl.hluk(this.ja.x, this.ja.z) > 0.5 ? 'Vlak robí hluk, kroky ani beh teraz takmer nepočuť' : 'Strážnici o tebe nevedia'], pozor: ['poz', 'Strážnik spozornel'], hlada: ['poz', 'Strážnik hľadá'], nahana: ['zle', 'Strážnik ťa naháňa, utekaj!'] }[st]; return `<span class="dr-p ${k}"><i style="width:${st === 'nahana' ? 100 : pd}%"></i></span><small>${x}</small>`; }
  /** kde je od hráča miesto (X, Z) vo svete: svetová strana a vzdialenosť */
  kam(p, X, Z) { const dx = X - p.x, dz = Z - p.z; return `${['na sever', 'na severovýchod', 'na východ', 'na juhovýchod', 'na juh', 'na juhozápad', 'na západ', 'na severozápad'][(Math.round(Math.atan2(dx, -dz) / (Math.PI / 4)) + 8) % 8]}, asi ${Math.max(10, Math.round(Math.hypot(dx, dz) / 10) * 10)} m`; }
  panel() {
    if (this.rec) return this.panelReci(); const p = this.h.peso(), { volby, touch, esc } = this.h, on = esc(this.meno || ''), na = !p.on, K = [], L = this.h.loko; let t, x = this.pasik();
    if (this.krk === 1) { const pri = Math.hypot(p.x - this.kp[0], p.z - this.kp[1]) < 1.9; t = pri ? 'Výkres leží pri tebe. Stlač Vziať výkres.' : `Nájdi výkres. Anna ho schovala ${this.V.t}. Choď krokom${touch ? '' : ' (W)'}, beh je počuť, a vyhýbaj sa svetlu bateriek.${this.par ? ' Stráži ho strážnik: jeden z vás sa s ním dá do reči, druhý vezme výkres.' : ''}`; if (pri) K.push(['Vziať výkres', () => this.vezmi()]); this.ponukniRec(K); }
    else if (this.krk === 2) { const pri = this.priRusni(p.x, p.z); t = pri && this.strazeny ? `Toto je tvoj rušeň. ${on} musí zabaviť strážnika, potom môžeš vyliezť.` : pri ? 'Toto je tvoj rušeň. Stlač Vyliezť na rušeň.' : `Prejdi s výkresom k rušňu na vlečke. Je ${this.kam(p, L.x, L.z)}. Vyššiu časť veľkej haly obíď zo západnej strany.`; this.ponukniRec(K); if (pri && !this.strazeny) K.push(['Vyliezť na rušeň', () => p.spat('')]); }
    else if (!na) { t = 'Vráť sa na rušeň.'; if (this.priRusni(p.x, p.z)) K.push(['Vyliezť na rušeň', () => p.spat('')]); }
    else { const k = Math.abs(this.h.S.v) * 3.6, H = this.h.vlak().H, d = H && H.e === VLECKA.e ? Math.max(0, H.s) : 0; t = k > TICHO ? `Ideš nahlas! Spomaľ na ${TICHO} km/h.` : `Povoľ brzdu, pridaj trochu výkonu a potichu odíď z vlečky. Choď najviac ${TICHO} km/h, ostáva ${Math.round(d / 10) * 10} m.`; x = `<span class="dr-p ${this.hluk > 0.66 ? 'zle' : this.hluk > 0.3 ? 'poz' : ''}"><i style="width:${Math.round(this.hluk * 20) * 5}%"></i></span><small>${this.hluk > 0.3 ? 'Strážnici ťa počujú' : 'Hluk rušňa'}</small>`; if (k < 0.2) K.push(['Zoskočiť', () => p.von(), 1]); }
    K.push(['Návod', () => this.navod(), 1]); volby.ukaz('vyk', { nadpis: 'Výkres z roku 1940', pod: `krok ${this.krk} z 3`, text: `<b>Teraz:</b> ${t}${x}`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) });
  }

  // ---------------------------------------------------------------- dvojica
  balik() {
    const h = this.ja, o = { ja: h ? [h.x, h.z, this.h.look.yaw, h.bezi ? 4 : h.ide ? 1.7 : 0].map(z2) : 0, k: this.paka, d: Math.min(9, this.zasluha), r: this.rec ? [this.rec.i, Math.round(this.rec.t)] : 0 }; if (!this.vedie) return o; const { S } = this.h, V = this.h.vlak();
    return { ...o, V: this.va, p: this.krk, S: this.S.L.map((s) => [z2(s.x), z2(s.z), z2(s.a), STAVY.indexOf(s.st), z2(s.pod)]), R: [V.H.e, z2(V.H.s), V.H.d, z2(S.v * S.flip)], P: V.P.slice(-6).map((q) => [q.e, q.d]), H: z2(this.hluk), ...(this.vl ? { vl: this.vl.uloz() } : {}) };
  }
  prislo(d, vek) {
    const b = this.par, { toast, esc } = this.h, on = esc(this.meno); if (cakaNaDruheho(this, d, vek, d && (d.ja || d.p))) return;
    const J = d.ja || [b ? b.x : 0, b ? b.z : 0, 0, 0]; this.par = { ...d, x: b ? b.x : J[0], z: b ? b.z : J[1], y: b ? b.y : this.y0, mier: b ? b.mier : 0, r: d.r || null, t: 0 }; if (!b && this.vedie && this.krk < 3) { this.strazi(); this.h.snd.radio(0.6); toast(`<b>${on}</b> je tu. Pri výkrese aj pri rušni teraz stojí strážnik, jeden z vás ho musí zabaviť.`); }
    if (d.k && !this.paka) { this.paka = 1; this.krk = Math.max(2, this.krk); this.pk.visible = false; this.h.snd.beep(990, 0.12); toast(`<b>${on}</b> našiel výkres!`); this.tP = 0; } if (this.vedie) return;
    if (d.p) this.krk = Math.max(d.p, this.paka ? 2 : 1); const V = this.h.vlak(), R = d.R; if (R && d.P && d.P.length && this.h.net.edges[R[0]]) { V.zPolohy({ P: d.P, e: R[0], s: R[1] + R[2] * R[3] * Math.min(1.5, vek / 1000), d: R[2] }); this.rv = R[3]; }
  }
  /** druhý hráč: rušeň a strážnikov ukazuje podľa hry vodiča */
  druhyKrok(dt, T, p) {
    const { S, look } = this.h, q = this.par; Object.assign(S, { power: 0, tract: 0, brake: 10, v: 0 }); if (!p.on) { p.obnov(...(this.pos || [...this.svet(...ZAC), this.y0, 0])); p.drzY = 0; } else this.pos = [p.x, p.z, p.y, look.yaw];
    const v = this.ox === undefined ? 0 : Math.hypot(p.x - this.ox, p.z - this.oz) / dt; this.ox = p.x; this.oz = p.z; this.ja = { x: p.x, z: p.z, y: p.y, ide: v > 0.4 && v < 20, bezi: v > 2.8 && v < 20 }; if (this.rec) { const s = this.S.L[this.rec.i], d = s ? Math.hypot(s.x - p.x, s.z - p.z) : 99; if (d > REC + 1.2 || !this.rec.krok(dt)) this.koniecReci(d > REC + 1.2); }
    if (q) { const k = Math.min(1, dt * 1.6); (q.S || []).forEach((a, i) => { const s = this.S.L[i]; if (!s) return; const l = Math.hypot(a[0] - s.x, a[1] - s.z); s.v = l > 0.25 ? 1.3 : 0; if (l > 25) { s.x = a[0]; s.z = a[1]; } s.x += (a[0] - s.x) * k; s.z += (a[1] - s.z) * k; this.S.otoc(s, a[2], dt * 4); s.st = STAVY[a[3]] || 'hliadka'; s.pod = a[4] || 0; }); if (this.rv && (q.t || 0) < 2) this.h.vlak().move(this.rv * dt); }
    if (this.vl) this.vl.krok(dt, [], (q && q.vl) || null, q ? q.t || 0 : 0);
    this.h.locs(); this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.25; this.panelDruhy(p); }
  }
  panelDruhy(p) {
    if (this.rec) return this.panelReci(); const { volby, esc } = this.h, on = esc(this.meno), K = [], q = this.par, L = this.h.loko; let t;
    if (!q) t = `Čakám na spojenie s hráčom ${on}.`; else if (this.krk === 1) { const pri = Math.hypot(p.x - this.kp[0], p.z - this.kp[1]) < 1.9; t = pri ? 'Výkres leží pri tebe. Stlač Vziať výkres.' : `Nájdite výkres. Anna ho schovala ${this.V.t}. Stojí pri ňom strážnik: jeden z vás sa s ním dá do reči, druhý ho vezme.`; if (pri) K.push(['Vziať výkres', () => this.vezmi()]); this.ponukniRec(K); }
    else if (this.krk === 2) { t = `Výkres máte. Zabav strážnika pri rušni, kým ${on} vylezie hore. Rušeň je ${this.kam(p, L.x, L.z)}.`; this.ponukniRec(K); }
    else { t = `${on} potichu odchádza s rušňom.${q.H > 0.3 ? ' Ide nahlas, strážnici ho počujú!' : ''} Zabávaj strážnika a drž sa ďalej od svetla bateriek.`; this.ponukniRec(K); }
    K.push(['Návod', () => this.navod(), 1]); volby.ukaz('vyk', { nadpis: 'Výkres z roku 1940', pod: `krok ${this.krk} z 3`, text: `<b>Teraz:</b> ${t}${this.pasik()}`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) });
  }

  // ---------------------------------------------------------------- návod a koniec
  navod() { const K = this.h.karta(), p = this.h.peso(), c = this.cfg; this.nav = p.on ? [p.x, p.z] : [0, 0]; ukazNavod(K, 'Ako zachrániť výkres', this.kroky((c && c.pokuta) || 500)); this.navK = K.parentNode; }
  kroky(pokuta) { return [['Nájdi výkres.', `Anna ho schovala ${this.V.t}. Na mape ho neuvidíš.`], ['Prejdi areálom k vlečke.', 'Rušeň stojí na severnom konci. Choď krokom, obchádzaj svetlo bateriek a schovávaj sa za debny a rohy hál.'], ['Potichu odíď.', `Povoľ brzdu a choď najviac ${TICHO} km/h, kým neprejdeš na staničnú koľaj. Rýchlejšiu jazdu strážnici počujú.`], ...(this.dvaja ? [['Vo dvojici si úlohy rozdeľte.', 'Druhý hráč zabáva strážnikov rozhovorom, prvý nesie výkres a vedie rušeň. Výkres môže nájsť ktorýkoľvek z vás.']] : []), ['Keď ťa chytia,', `misia sa skončí a zaplatíš pokutu ${suma(pokuta)}.`]]; }
  async chyteny(kod = 0, eur) {
    if (this.konc) return; this.konc = 1; this.rec = null; this.h.snd.beep(300, 0.4); this.h.S.v = 0; let r = null; if (eur !== undefined) r = { eur }; else try { r = await this.h.api({ akcia: 'vykchyt', zle: kod }); } catch (e) { /* pokuta sa bez spojenia nestrhne */ } if (!this.on) return; if (r && r.profil) this.h.profil(r.profil);
    this.karta('Chytili ťa', `${kod ? 'Rušeň išiel priveľmi nahlas a strážnici zatvorili bránu' : `Strážnici ${this.dvaja ? 'vás' : 'ťa'} našli v areáli`}. Výkres ostal tam, kde bol.${r && r.eur ? ` Pokuta je <b>${suma(r.eur)}</b>.` : ''} Anna verí, že to skúsiš znova.`, '', this.vedie);
  }
  async hotovo(hot) {
    if (this.konc) return; this.konc = 1; this.rec = null; this.h.brzdi(); this.h.volby.ukaz('vyk', null); this.h.snd.beep(990, 0.25); let r = hot || null, ch = ''; for (let i = 0; i < 4 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 2500)); try { r = await this.h.api({ akcia: 'vykutek' }); } catch (e) { ch = e.message; } } if (!this.on) return;
    if (r) this.h.hotovo(r); this.karta('Výkres je zachránený', r && r.nic ? 'Výkres je zachránený, ale na odmenu bolo treba aspoň raz pomôcť: zabaviť strážnika alebo výkres nájsť.' : r ? `Anna ti ďakuje.${r.prvy ? ' Odomkla sa misia <b>Výkres do múzea</b>, začína sa v stanici Turany.' : ' Do múzea ho odvezieš v misii Výkres do múzea.'}` : `Odmenu sa nepodarilo pripísať: ${this.h.esc(ch)}`, r ? `<div class="odm"><b>${r.eur ? '+' + suma(r.eur) : (r.nic ? 'Bez odmeny' : 'Dnes už bez odmeny')}</b>${r.xp ? `<b>+${r.xp} XP</b>` : ''}</div>` : '', 0);
  }
  /** kde na zemi vedľa rušňa je búdka */
  budka() { const q = this.h.telo().localToWorld(v3.set(0, 0, 2)); return [q.x, q.z]; }
}
