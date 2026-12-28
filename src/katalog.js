// Prehľad všetkých objektov hry pre administráciu (Modely a súpravy): ľudia, zvieratá, stroje, budovy a drobné veci.
// Nič sa tu nemodeluje: každá položka zavolá ten istý model, aký kreslí hra. Nový človek, zviera, stroj alebo budova v hre = nový riadok tu.
import * as THREE from 'three';
import { Builder } from './build.js';
import { postava, material, podoba } from './dav-model.js';
import { Ludia, sprievodca } from './modely/vagony/ludia.js';
import { Clen, POZY } from './clen.js';
import { novaPostava } from './vovlaku.js';
import { textMat } from './world.js';
import { materialy } from './modely/stanice/spolocne.js';
import { PREDLOHY } from './modely/stanice/index.js';
import { STAVBY } from './modely/stavby/index.js';
import { DRUHY_IHRISK } from './ihriska.js';
import { areal, miestoOkolia } from './areal.js';
import { NASYPKY } from './modely/stavby/nasypky.js';
import { DEPA_STAVBY } from './modely/stavby/depa.js';
import { TOCNE_STAVBY } from './modely/stavby/tocne.js';
import TOCNE from '../assets/tocne.json';
import { HRADY_STAVBY } from './modely/stavby/hrady.js';
import { house, wallMat } from './land.js';
import { objekt, ploty, DRUH, PLOT } from './okraj.js';
import { postavKostol } from './kostoly.js';
import { zeriav, tvar as priemysel } from './priemysel.js';
import { tvar as vysielac } from './vysielace.js';
import { Cisla, cisloMat, znacka } from './znacky.js';
import { zafarbene, strojePole } from './na-poli.js';
import { model as vrtulnik } from './vrtulnik.js';
import { vozik as invalid } from './spolucest.js';
import { stavba as buda, hrad, krmidlo } from './domace.js';
import { Krdel } from './krdel.js';
import * as Zs from './zasah.js';
import * as Me from './mechanici.js';
import * as Ct from './cata-trat.js';
import * as Po from './pochodzkar.js';
import * as Lp from './les-praca.js';
import * as Zd from './zivot-depa.js';
import * as Os from './oslava.js';
import * as Za from './zapas.js';
import * as De from './dedina.js';
import * as St from './stavba.js';
import * as Tr from './trh.js';
import * as Dv from './dvory.js';
import * as Vo from './pri-vode.js';
import * as Le from './leto.js';
import * as Zi from './zima.js';
import * as Na from './nakladanie.js';
import { VEST } from './posunovaci.js';
import { taska as kufrikR } from './striedanie.js';

const LIN = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), sk = (...L) => { const G = new THREE.Group(); G.add(...L); return G; }, m = (g, x = 0, y = 0, z = 0, a = 0) => { const o = g.isObject3D ? g : new THREE.Mesh(g, LIN); o.position.set(x, y, z); o.rotation.y = a; return o; }, c3 = (h) => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };

// ---------------------------------------------------------------- ľudia vonku (dav-model.js)
let TELO = null, MD = null; const PL = [0xe8b896, 0xf0c6a6, 0xc98f6a, 0xdca683], VL = [0x2a1c14, 0x6b4a2c, 0xb08a50, 0x16120f, 0x9a9690];
/** L = [{ typ, zena, dieta, zima, fl, c1, c2, x, z, a, w, h }] → jedna sieť, rovnaká ako v hre */
function dav(L, r = 0.75) {
  TELO = TELO || postava(1); MD = MD || material(); const g = new THREE.InstancedBufferGeometry(), n = L.length, A = {}; for (const k in TELO.attributes) if (!TELO.attributes[k].isInstancedBufferAttribute) g.setAttribute(k, TELO.attributes[k]); g.setIndex(TELO.index); for (const [k, s] of [['im', 4], ['iw', 4], ['iv', 4], ['c0', 3], ['c1', 3], ['c2', 3], ['c3', 3]]) g.setAttribute(k, (A[k] = new THREE.InstancedBufferAttribute(new Float32Array(n * s), s)));
  const B = new THREE.Box3(); L.forEach((q, i) => { const x = q.x ?? (i - (n - 1) / 2) * r, z = q.z || 0, p = { h: (q.h ?? 11) + i * 97, typ: q.typ || 0, fl: (q.zena ? 1 : 0) + (q.fl || 0), dieta: q.dieta ?? false }, v = podoba(p, q.zima ?? 0); if (q.iv) q.iv.forEach((e, j) => { if (e !== null) v[j] = e; });
    A.im.setXYZW(i, x, q.y || 0, z, q.a || 0); A.iw.setXYZW(i, q.f ?? 0.7, q.w || 0, p.fl + (q.dazdnik ? 8 : 0), v[4]); A.iv.setXYZW(i, v[0], v[1], v[2], v[3]); A.c0.setXYZ(i, ...c3(PL[i % 4])); A.c1.setXYZ(i, ...c3(q.c1 ?? [0x2f4a6b, 0x8c2f2f, 0x3f5f45, 0xb77a34, 0x2a7a86, 0x6a4a72][(p.h >> 2) % 6])); A.c2.setXYZ(i, ...c3(q.c2 ?? [0x24304a, 0x2b2b2e, 0x4c4238][(p.h >> 3) % 3])); A.c3.setXYZ(i, ...c3(q.c3 ?? (q.typ === 1 ? VL[4] : VL[(p.h >> 1) % 4]))); B.expandByPoint(new THREE.Vector3(x - 0.45, 0, z - 0.5)).expandByPoint(new THREE.Vector3(x + 0.45, q.dazdnik ? 2.4 : q.typ === 5 || q.typ === 7 ? 1.35 : 1.85, z + 0.5)); });
  g.instanceCount = n; g.boundingBox = B; g.boundingSphere = B.getBoundingSphere(new THREE.Sphere()); const o = new THREE.Mesh(g, MD[0]); o.frustumCulled = false; return o;
}
const dvaja = (o) => () => dav([{ ...o, h: 40 }, { ...o, zena: 1, h: 55 }], 1.1);
/** zamestnanec alebo člen zásahu v pracovnej polohe (clen.js) */
function clen(o, vyb = {}, poza = 'volny', chrbat) { const s = new THREE.Group(), c = new Clen({ scene: s, ces: { zem: () => 0 } }, LIN, { ciapka: 0, uniforma: 0, ...o }, vyb), g = c.g; g.visible = true; g.userData.hyb(0, 0, 0); (POZY[poza] || POZY.volny)(g, 0.4); if (chrbat) { const n = Zs.napis(chrbat, 0.27, '#eef0ee'); n.position.set(0, 1.33, 0.172); g.add(n); } return s; }
const spolu = (...L) => { const G = new THREE.Group(); L.forEach((q, i) => { q.position.x += (i - (L.length - 1) / 2) * 1.05; G.add(q); }); return G; }, otoc = (q) => { q.rotation.y = Math.PI; return q; };
const tim = (T, vyb = {}, poza, o = {}) => { const f = () => clen({ ...T.ob, ...o }, { ...vyb, doplnky: Zs.spolu((b) => Zs.telo(b, T), vyb.doplnky) }, poza, T.chrbat); return () => spolu(f(), otoc(f())); };
const refl = (b) => { for (const y of [1.05, 1.28]) b.box(0, y, 0, 0.36, 0.045, 0.27, 0xe9ee5a); };

// ---------------------------------------------------------------- budovy
/** budova z krajiny: obrys L × S m; druh podľa okraj.js alebo rodinný dom */
let WM = null; function budova(L, S, f) { WM = WM || wallMat(); const B = { p: [], n: [], c: [], u: [] }, g = [-L / 2, -S / 2, L / 2, -S / 2, L / 2, S / 2, -L / 2, S / 2, -L / 2, -S / 2]; f(B, g); const o = new THREE.BufferGeometry(); for (const [k, v] of [['position', B.p], ['normal', B.n], ['color', B.c], ['wuv', B.u]]) o.setAttribute(k, new THREE.Float32BufferAttribute(v, 3)); return new THREE.Mesh(o, WM); }
const druh = (k, L, S, q = {}) => () => budova(L, S, (B, g) => objekt(B, g, 4, { x: 0, z: 0, k, l: 0, s: 0, f: 0, w: 0, a: Math.PI / 2, h: 0, r: 0, ...q }, 0, 0, () => 0, q.h || 0));
const dom = (L, S, H, sever, x) => () => { const o = budova(L, S, (B, g) => house(B, g.map((v, i) => v + (i & 1 ? 0 : x)), 4, H, x, 0, x, 0, () => 0, { p: sever ? 0.9 : 0.4, m: [9] })); return o; };
/** stanica alebo stavba podľa skutočnosti */
function predloha(M) { if (M.tocna !== undefined && !M.T) M.T = { r: TOCNE[M.tocna].r, u: 0.4, K: [{ u: 0.4 }, { u: 2.2 }, { u: 3.54 }] }; /* v hre koľaje okolo točne dáva sieť */ const T = materialy(), q = M.postav(M.nazov, textMat), G = q.G; for (const [b, t] of [[q.b, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 })], [q.o, T.omietka], [q.t, T.tehla]]) if (b && !b.empty) G.add(new THREE.Mesh(b.build(), t)); return G; }
const plot = (t, h) => () => { const B = { p: [], n: [], c: [], u: [] }, L = ploty([[t, h, -5, 0, 5, 0]], B, 0, 0, () => 0, () => true) || [], G = new THREE.Group(); for (const o of Array.isArray(L) ? L : [L]) if (o && o.isObject3D) G.add(o); if (B.p.length) { const o = new THREE.BufferGeometry(); for (const [k, v] of [['position', B.p], ['normal', B.n], ['color', B.c]]) o.setAttribute(k, new THREE.Float32BufferAttribute(v, 3)); G.add(new THREE.Mesh(o, LIN)); } return G; };
const SLOHY = ['Kostol', 'Gotický kostol', 'Románsky kostol', 'Novodobý kostol', 'Drevený kostol', null, 'Vodárenská veža']; // podľa tools/kostoly/vystup.py

/** meno, pod akým areál poznajú ľudia */
const MENO = { 'Termálne kúpalisko Bešeňová': 'Thermal Park Bešeňová' };
/** daj(id, druh, názov, súbor, postav, popis, kategória, ľahký) ; base = priečinok assets/ */
export function katalog(daj, base, auto, { strom, ihrisko, okolia = {}, pridane = [] } = {}) {
  // ------------------------------------------------ ľudia
  const C = (id, n, f, p) => daj('L' + id, 'Ľudia: cestujúci a chodci', n, 'src/dav-model.js', f, p, 'tvory');
  C('muz', 'Muži v lete', () => dav([1, 2, 3].map((h) => ({ h: h * 31 })))); C('zena', 'Ženy v lete', () => dav([1, 2, 3].map((h) => ({ h: h * 37, zena: 1 })))); C('deti', 'Deti', () => dav([{ dieta: true, h: 20 }, { dieta: true, zena: 1, h: 33 }, { dieta: true, h: 71, fl: 4 }])); C('zimni', 'Ľudia v zime', () => dav([{ zima: 1, h: 8 }, { zima: 1, zena: 1, h: 21 }, { zima: 1, h: 45 }, { zima: 1, zena: 1, h: 64 }]), 'čiapky, šály, bundy, kabáty');
  C('jesenni', 'Ľudia na jar a na jeseň', () => dav([{ zima: 0.5, h: 5 }, { zima: 0.5, zena: 1, h: 18 }, { zima: 0.5, h: 52 }])); C('starsi', 'Starší s paličkou', dvaja({ typ: 1 })); C('kocik', 'Rodič s kočíkom', () => dav([{ typ: 2, zena: 1, h: 14 }])); C('nakup', 'S nákupom', dvaja({ typ: 3 })); C('kufor', 'S kufrom a s batohom', () => dav([{ fl: 2, h: 12 }, { fl: 4, zena: 1, h: 27 }], 1.2)); C('dazd', 'S dáždnikom', () => dav([{ dazdnik: 1, h: 12, zima: 0.5 }, { dazdnik: 1, zena: 1, h: 60, zima: 0.5 }], 1.4));
  C('chodza', 'Kráčajúci', () => dav([{ w: 1, f: 1.4, h: 9 }, { w: 1, f: 4.4, zena: 1, h: 24 }], 1)); C('beh', 'Kto beží cez priecestie', () => dav([{ w: 1.5, f: 1.4, h: 9 }]), 'pred závorami inak chodci čakajú'); C('sedi', 'Sediaci na lavičke', dvaja({ typ: 5 })); C('rec', 'Rozprávajú sa', dvaja({ typ: 9 })); C('mava', 'Mávajú vlaku', () => dav([{ typ: 10, dieta: true, h: 20, f: 1 }, { typ: 10, zena: 1, h: 31, f: 2 }], 1));
  C('bic', 'Cyklista', () => sk(dav([{ typ: 4, h: 44 }]), auto(16, 0xb02a22))); C('vozik', 'Cestujúci na vozíku', () => invalid(1234), 'personál mu pomôže po rampe');
  C('nevesta', 'Nevesta a ženích', () => sk(dav([{ zena: 1, c1: 0xf7f5f0, c2: 0xf7f5f0, x: -0.45, h: 3, iv: [2, 0, 0, null] }, { c1: 0x17181b, c2: 0x17181b, x: 0.45, h: 8, iv: [0, 0, 0, null] }]), m(new THREE.Mesh(Os.saty(), new THREE.MeshLambertMaterial({ color: 0xf7f5f0, side: 2 })), -0.45), m(new THREE.Mesh(Os.zavoj(), new THREE.MeshLambertMaterial({ color: 0xfbfaf6, transparent: true, opacity: 0.72, side: 2 })), -0.45), m(Os.kytica(), -0.3, 1.0, -0.3)), 'svadba na nástupišti v sobotu');
  C('fan', 'Futbaloví fanúšikovia', () => { const G = sk(dav([{ c1: 0xc42b24, h: 3, x: -0.45 }, { typ: 10, c1: 0xc42b24, h: 9, x: 0.45, f: 1 }])); for (const x of [-0.45, 0.45]) { const o = new THREE.Mesh(Za.sal(), new THREE.MeshLambertMaterial({ vertexColors: true, color: 0xc42b24 })); o.position.x = x; G.add(o); } return G; }); C('futbal', 'Futbalisti', () => dav([{ c1: 0xc42b24, c2: 0xf2f2ee, w: 1.2, f: 1.4, h: 7, iv: [0, 0, 2, null] }, { c1: 0x2f5fa0, c2: 0xf2f2ee, w: 1.2, f: 4, h: 15, iv: [0, 0, 2, null] }], 1.2));
  const D = (id, n, f, p) => daj('L' + id, 'Ľudia: pri domoch a v okolí', n, 'src/dav-model.js', f, p, 'tvory');
  D('hrabe', 'S hrabľami', dvaja({ typ: 6 })); D('klaci', 'Pracuje v záhrade', dvaja({ typ: 7 })); D('sneh', 'Odhŕňa sneh', () => dav([{ typ: 8, zima: 1, h: 5 }])); D('kosi', 'Kosí záhradným traktorom', () => sk(dav([{ typ: 5, h: 5, y: 0.05, z: 0.1 }]), m(Dv.traktorik())), 'od jari do jesene'); D('drevo', 'Nosí drevo', () => sk(dav([{ h: 45, w: 0.7, f: 1.2, zima: 0.5 }]), m(Dv.kopa(), -1.7, 0, 0.4), m(Dv.hranica(), 2.3, 0, 0))); D('rybar', 'Rybár', () => sk(dav([{ typ: 5, h: 12 }]), m(Vo.vybava()))); D('bac', 'Bača s ovcami', () => sk(dav([{ h: 9, typ: 0, zima: 0.5 }]), m(Le.palica())), 'ovce sú medzi zvieratami'); D('opek', 'Opekanie pri ohni', () => sk(dav([{ typ: 5, h: 4, x: -1.3, a: -1.57 }, { typ: 5, h: 9, zena: 1, x: 1.3, a: 1.57 }]), m(Le.ohnisko()))); D('deka', 'Na deke pri trati', () => sk(m(Le.deka()), dav([{ typ: 7, zena: 1, h: 14, x: 0 }])));
  D('trhov', 'Trhovník', () => sk(m(Tr.stanok(0)), dav([{ typ: 9, h: 33, z: 0.8 }])), 'víkendový trh pri stanici'); D('postar', 'Poštár', () => sk(dav([{ c1: 0x1f3a78, c2: 0x1d2433, h: 77, w: 0.8, f: 1.2, iv: [0, 0, 0, null] }]), m(De.taska()))); D('smetiar', 'Smetiar s nádobou', () => { const o = new THREE.Mesh(De.nadoba(), new THREE.MeshLambertMaterial({ vertexColors: true, color: 0x2f6b3f, side: 2 })); o.position.set(0.9, 0, -0.3); return sk(dav([{ c1: 0xe0701c, c2: 0xe0701c, h: 77, iv: [3, 0, 0, null] }]), o); }); D('snehuliak', 'Deti na sánkach', () => sk(dav([{ typ: 5, dieta: true, zima: 1, h: 6, y: -0.1 }]), m(Zi.sanky()), m(Zi.snehuliak(), 1.6)));

  // ------------------------------------------------ zamestnanci a záchranné zložky
  const V = (id, n, s, f, p) => daj('P' + id, 'Ľudia: vlak a železnica', n, s, f, p, 'tvory'), O = 0x2c3a52, sp = (o) => () => { const g = sprievodca(LIN, o); g.userData.hyb(0, 0, 0); return g; };
  V('vlak1', 'Cestujúci v kresle', 'src/modely/vagony/ludia.js', () => { const L = new Ludia(31); ['mobil', 'kniha', 'notes', 'kava', 'je', 'nic'].forEach((c, i) => L.sedi((i - 2.5) * 0.8, 0, 0, 0, c)); return new THREE.Mesh(L.build(), LIN); }, 'mobil, kniha, notebook, káva, jedlo'); V('vlak2', 'Cestujúci na lôžku', 'src/modely/vagony/ludia.js', () => { const L = new Ludia(9); L.lezi(0, 0.4, 0); return new THREE.Mesh(L.build(), LIN); }); V('vlak3', 'Cestujúci v uličke', 'src/vovlaku.js', () => spolu(...[0, 1].map((i) => { const q = novaPostava(!!i); q.farby({ plet: PL[i], vlasy: VL[i], hore: i ? 0x8c2f2f : 0x2f4a6b, dole: 0x24304a, topanky: 0x1c1a19, golier: !i, rozopnuta: !i, sukna: !!i }); q.G.userData.batozina(i ? 2 : 1); q.G.userData.hyb(0, 0, 0); return q.G; })), 'vystupujú, sadajú si, idú do reštaurácie');
  V('rus', 'Rušňovodič', 'src/striedanie.js', () => clen({ hore: 0x2f4a6b, dole: 0x1f2632, vlasy: 0x3a2618 }, { doplnky: kufrikR })); V('sprv', 'Sprievodca s výpravkou', 'src/vypravca.js', sp({ vypravka: 1 }), 'dáva odchod vlaku'); V('vypr', 'Výpravca', 'src/vypravca.js', sp({ ciapka: 0xc41616, hore: 0x18233d, dole: 0x141b30, prazdne: 1 })); V('rev', 'Revízor', 'src/revizor.js', sp({ plet: 0xd9a57f, vlasy: 0x8a8580, hore: 0x23272e, dole: 0x2b2f38, topanky: 0x111111, ciapka: 0, uniforma: 1, prazdne: 1 })); V('cas', 'Čašník', 'src/casnik.js', sp({ plet: 0xe3b592, vlasy: 0x2c1d14, hore: 0xf4f2ec, dole: 0x18191c, topanky: 0x111111, ciapka: 0, uniforma: 0, prazdne: 1, zastera: 1 }));
  V('pos', 'Posunovač', 'src/posunovaci.js', () => clen({ hore: VEST, dole: O, ciapka: 0xf4f4ee }, {}, 'blizko'), 'ukazuje znamenia pri posune'); V('voz', 'Vozmajster', 'src/posunovaci.js', () => clen({ hore: VEST, dole: O, ciapka: 0xd23a2a }, { nastroj: Po.kladivo }, 'klepe'), 'klepe kolesá pred odchodom'); V('poc', 'Pochôdzkar', 'src/pochodzkar.js', () => clen({ hore: 0xff6a12, dole: O, ciapka: O, latka: 1 }, { doplnky: Po.vybava, nastroj: Po.kladivo })); V('cata', 'Traťový robotník', 'src/cata-trat.js', () => spolu(clen({ hore: 0xff6a12, dole: O }, { doplnky: Ct.prilba(0xf2d022), nastroj: Ct.paca }, 'praca'), clen({ hore: 0xff6a12, dole: O }, { doplnky: Ct.prilba(0xf2d022), nastroj: Ct.lopata }, 'praca'))); V('straz', 'Strážca pracovnej čaty', 'src/cata-trat.js', () => clen({ hore: 0xff6a12, dole: O }, { doplnky: Ct.prilba(0xf4f4ee), nastroj: Ct.roh }, 'straz')); V('krov', 'Robotník s krovinorezom', 'src/cata-trat.js', () => clen({ hore: 0xff6a12, dole: O }, { doplnky: Ct.prilba(0xf2d022), nastroj: Ct.kosa }, 'krovinorez'));
  V('mech', 'Mechanik v depe', 'src/mechanici.js', () => spolu(clen({ hore: 0x2a4f86, dole: 0x26364e }, { doplnky: Me.prilba(0xd8641a), nastroj: Me.kluc }, 'praca'), clen({ hore: 0x2a4f86, dole: 0x26364e }, { doplnky: Me.prilba(0xd8641a), nastroj: Me.kefa }, 'umyva'))); V('zvar', 'Zvárač', 'src/zivot-depa.js', () => clen({ hore: 0x5a4a3a, dole: 0x2f2c28 }, { doplnky: (b) => { Zd.prilba(0x2b2e31)(b); b.box(0, 1.6, -0.13, 0.2, 0.24, 0.03, 0x1a1c1e); }, nastroj: Zd.zvaracka }, 'praca')); V('majs', 'Majster v depe', 'src/zivot-depa.js', () => clen({ hore: 0x5d646b, dole: 0x23272b, vlasy: 0x9a958c }, { doplnky: Zd.prilba(0xf1f1ec), nastroj: Zd.papier }, 'zapisuje')); V('upr', 'Upratovač v depe', 'src/zivot-depa.js', () => clen({ hore: 0x3a6a4a, dole: 0x2c3a30 }, { nastroj: Zd.metla }, 'zameta'));
  V('stavb', 'Stavbár', 'src/stavba.js', () => clen({ hore: 0xe0701c, dole: 0x3a3a3c }, { doplnky: Me.prilba(0xf2d022), nastroj: Ct.lopata }, 'praca')); V('pilc', 'Lesný robotník s pílou', 'src/les-praca.js', () => clen({ hore: 0xd8641a, dole: 0x2f3a2c, vlasy: 0x4a3020 }, { doplnky: Lp.prilba, nastroj: Lp.pila }, 'praca'));
  const H = (id, n, f, p) => daj('H' + id, 'Ľudia: polícia a záchranári', n, 'src/zasah.js', f, p, 'tvory'), T = Zs.TIM;
  H('pol', 'Policajti', tim(T.policia, { nastroj: Zs.baterka })); H('taz', 'Ťažkoodenci', tim(T.policia, { doplnky: Zs.spolu(Zs.vesta, Zs.prilba(0x1b1f23)), nastroj: Zs.stit }, 'nesie')); H('col', 'Colníci', tim(T.colnici)); H('zac', 'Záchranári', tim(T.zachranka, { nastroj: Zs.kufrik(0xd8301c) })); H('has', 'Hasiči s dýchacím prístrojom', tim(T.hasici, { doplnky: Zs.spolu(Zs.prilba(0xe0c41c), Zs.flasa), nastroj: Zs.prudnica }, 'hadica', { ciapka: 0 })); H('chem', 'Hasiči v protichemickom obleku', tim({ ob: { hore: 0xd9dd2a, dole: 0xd9dd2a, ciapka: 0, topanky: 0x1c1c1c, vlasy: 0xd9dd2a }, plecia: 0xd9dd2a, chrbat: 'HASIČI' }, { doplnky: Zs.spolu(Zs.prilba(0xd9dd2a, 0x2b3a44), (b) => b.box(0, 1.22, 0.19, 0.3, 0.46, 0.16, 0xc9cd22)) })); H('odt', 'Odťahová služba', tim(T.odtah)); H('ser', 'Servis vlakov', tim(T.servis, { nastroj: Me.kluc }, 'praca'));
  H('vrt', 'Posádka vrtuľníka', () => clen({ hore: 0xc8261c, dole: 0xb82218 }, { doplnky: (b) => { Zs.prilba(0xf1f1ec)(b); refl(b); } })); H('civ', 'Zadržaní a výtržníci', () => spolu(...Zs.CIV.map((o) => clen(o)))); H('foto', 'Fotograf vlakov', () => clen({ hore: 0x3f5a3a, dole: 0x3a3a3c, vlasy: 0x3a2618 }, { nastroj: (b) => b.box(0, -0.6, -0.04, 0.14, 0.1, 0.07, 0x17181a).rod([0, -0.62, -0.05], [0, -0.7, -0.05], 0.035, 0x26282b, 12) }, 'foti'));

  // ------------------------------------------------ zvieratá navyše
  daj('Zkrdel', 'Zvieratá', 'Kŕdeľ divých husí', 'src/krdel.js', () => { const G = new THREE.Group(), k = new Krdel({ scene: G, plan: { cas: () => 105 }, land: { y: () => 0 } }); k.tH = 9; k.K = [{ h: 5, od: 0, x: 0, z: 0, dx: 0, dz: 1, y: 6, zem: 0, n: 15, l: 0.55 }]; k.krok(0, { x: 0, y: 0, z: 0 }); return G; }, 'na jeseň letia na juh, na jar na sever', 'tvory');
  const zem = { y: () => 0 }, gz = (o) => ({ x: 0, z: 0, h: 21, a: 0, ...o }), prvy = (q) => (Array.isArray(q) ? q[0] : q); daj('Zkrm', 'Príbytky zvierat', 'Kŕmidlo pre jelene', 'src/domace.js', () => m(prvy(krmidlo(gz(), zem))), 'v zime pri lese', 'tvory'); daj('Zmur', 'Príbytky zvierat', 'Múrik, na ktorom sedí mačka', 'src/domace.js', () => m(prvy(buda(gz({ murik: 0 }), zem))), 'pri domoch', 'tvory'); daj('Zhrad', 'Príbytky zvierat', 'Bobrí hrad', 'src/domace.js', () => m(prvy(hrad(gz({ hrad: [0, 0, 1, 0] }), zem))), 'pri vode', 'tvory');

  // ------------------------------------------------ vozidlá a stroje
  const S = (id, d, n, s, f, p) => daj('M' + id, d, n, s, f, p, 'vozidla'), PO = 'Stroje na poli a v lese', NK = 'Stroje na nakládke', pole = (k) => () => { const q = strojePole(), t = q.traktor, n = q[k]; n.position.z = 2; return sk(t, n); };
  S('komb', PO, 'Kombajn', 'src/na-poli.js', () => strojePole().kombajn, 'v lete žne obilie'); S('lis', PO, 'Traktor s lisom na balíky', 'src/na-poli.js', pole('lis')); S('pluh', PO, 'Traktor s pluhom', 'src/na-poli.js', pole('pluh')); S('sej', PO, 'Traktor so sejačkou', 'src/na-poli.js', pole('sejba')); S('lesa', PO, 'Auto na drevo', 'src/les-praca.js', () => new THREE.Mesh(zafarbene(19, 0x2f6b45), LIN)); S('lest', PO, 'Lesný traktor', 'src/les-praca.js', () => new THREE.Mesh(zafarbene(12, 0xb8641c), LIN)); S('zahr', PO, 'Záhradný traktorík', 'src/dvory.js', () => m(Dv.traktorik()));
  S('bag', 'Stroje na stavbe', 'Pásový bager', 'src/stavba.js', () => { const q = St.bager(); return q.G || q; }); S('skl', 'Stroje na stavbe', 'Vyklápač', 'src/stavba.js', () => m(St.sklapac().build())); S('trhd', 'Stroje na stavbe', 'Dodávka trhovníkov', 'src/trh.js', () => m(Tr.dodavka(0xf2f2ee)));
  const P = Na.PRACE; for (const [k, v, n, p] of [['drap', 'EAS', 'Bager s drapákom', 'uhlie, repa, šrot'], ['klie', 'SNP', 'Bager s kliešťami', 'guľatina'], ['popr', 'RES', 'Bager s popruhmi', 'stavebný materiál'], ['spre', 'SGM', 'Prekladač kontajnerov', 'kontajnery'], ['nave', 'SDG', 'Prekladač návesov', 'cestné návesy'], ['hak', 'SHI', 'Bager so závesom na zvitky', 'zvitky plechu'], ['rury', 'RIS', 'Bager na rúry', 'rúry']]) if (P[v]) S(k, NK, n, 'src/nakladanie.js', () => Na.bager(P[v]), p);
  S('dop', NK, 'Dopravník na sypký náklad', 'src/nakladanie.js', () => Na.dopravnik(1, 0, 12), 'obilie, uhlie, štrk'); S('cer', NK, 'Čerpadlo pre cisterny', 'src/nakladanie.js', () => Na.cerpadlo(P.ZAS, 1, 0)); S('plo', NK, 'Plošina s vysokozdvižným vozíkom', 'src/nakladanie.js', () => Na.plosina(1), 'palety do krytých vozňov'); S('vrt', 'Vzduchom', 'Záchranársky vrtuľník', 'src/vrtulnik.js', () => { const q = vrtulnik(); return q.g || q.G || q; }); S('dvz', 'Stroje na nakládke', 'Dielenský vozík', 'src/zivot-depa.js', () => { const q = Zd.vozik(); return q.isObject3D || q.isBufferGeometry ? m(q) : q; });

  // ------------------------------------------------ budovy
  const B = (id, d, n, s, f, p, l, x) => daj('B' + id, d, n, s, f, p, 'budovy', l, x), DO = 'Domy a hospodárske budovy';
  B('d1', DO, 'Rodinný dom na juhu', 'src/land.js', dom(11, 9, 5, 0, 40)); B('d2', DO, 'Rodinný dom na severe', 'src/land.js', dom(11, 9, 5, 1, 84)); B('d3', DO, 'Poschodový dom', 'src/land.js', dom(13, 10, 8, 0, 130)); B('d4', DO, 'Mestský dom', 'src/land.js', dom(24, 13, 14, 0, 222));
  for (const [k, n, L, W, q] of [['GARAZ', 'Garáže', 14, 6], ['PANELAK', 'Panelový dom', 36, 12, { l: 8 }], ['HALA', 'Priemyselná hala', 44, 22], ['SKLAD', 'Sklad', 30, 14], ['MASTAL', 'Maštaľ', 42, 12], ['BUDA', 'Kôlňa', 5, 4], ['CHATKA', 'Chatka', 7, 5.5], ['SKLENIK', 'Skleník', 20, 8], ['OBCHOD', 'Obchod', 32, 20], ['UZITOK', 'Verejná budova', 34, 14, { l: 2 }], ['TRAFO', 'Trafostanica', 4, 4], ['RUINA', 'Ruina', 13, 8], ['PRISTRESOK', 'Prístrešok', 9, 6], ['VODOJEM', 'Vodojem', 14, 10]]) B(k, DO, n, 'src/okraj.js', druh(DRUH[k], L, W, q));
  B('hr', DO, 'Rozostavaný dom', 'src/stavba.js', () => { const b = new Builder(); St.hruba(b); return new THREE.Mesh(b.build(), LIN); }, 'stavba pri trati');
  const PR = 'Priemysel', pt = (t, h, r) => () => { const o = new THREE.Mesh(priemysel(t), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82 })), G = sk(o); o.scale.set(r, h, r); return G; }; B('k0', PR, 'Betónový komín', 'src/priemysel.js', pt(0, 60, 1.8)); B('k1', PR, 'Murovaný komín', 'src/priemysel.js', pt(1, 34, 1.3)); B('k2', PR, 'Oceľový komín', 'src/priemysel.js', pt(2, 25, 0.7)); B('k3', PR, 'Komín s výstražnými pásmi', 'src/priemysel.js', pt(3, 130, 3)); B('k4', PR, 'Chladiaca veža', 'src/priemysel.js', pt(4, 96, 36)); B('k5', PR, 'Nádrž', 'src/priemysel.js', pt(5, 12, 9)); B('k6', PR, 'Plynojem', 'src/priemysel.js', pt(6, 22, 14)); B('ze', PR, 'Portálový žeriav', 'src/priemysel.js', () => { const b = new Builder(); zeriav(b, 0, 0, 0, 0, 32, 12, 14, (x) => x); return new THREE.Mesh(b.build(), LIN); });
  [['Stožiar mobilnej siete', 30, 1], ['Priehradová veža', 60, 0], ['Kotvený vysielač', 150, 0], ['Televízna veža na Kamzíku', 194, 0]].forEach(([n, h, v], k) => B('v' + k, 'Vysielače', n, 'src/vysielace.js', () => new THREE.Mesh(vysielac(k, h, v).g, LIN)));
  const inak = new Set([...NASYPKY, ...DEPA_STAVBY, ...TOCNE_STAVBY, ...HRADY_STAVBY]), stav = (L, d, s) => L.forEach((M, i) => B(d[0] + d[1] + i, d, M.nazov || M.druh, s, () => predloha(M), M.popis, 1, { p: M.p }));
  stav(DEPA_STAVBY, 'Depá a haly', 'src/modely/stavby/depa.js'); stav(TOCNE_STAVBY, 'Točne', 'src/modely/stavby/tocne.js');
  Object.entries(PREDLOHY).sort((a, b) => a[0].localeCompare(b[0], 'sk')).forEach(([n, M]) => B('st' + n, 'Staničné budovy podľa skutočnosti', n, 'src/modely/stanice', () => predloha(M), undefined, 1, { p: M.p }));
  // ------------------------------------------------ areály a objekty s presným miestom na mape
  const A = (id, d, n, s, f, p, x) => daj('M' + id, d, n, s, f, p, 'arealy', 1, x), Mv = STAVBY.filter((q) => !inak.has(q)), cele = (q) => !!q.oblast || !!q.okolie, sOkolim = (M) => () => areal(M, predloha(M), M.okolie ? M.okolie() : {}, M.p, strom, auto);
  Mv.forEach((M, i) => A('a' + i, cele(M) ? 'Areály' : 'Samostatné stavby', MENO[M.nazov] || M.nazov, 'src/modely/stavby', sOkolim(M), M.druh, { p: M.p })); HRADY_STAVBY.forEach((M, i) => A('h' + i, 'Hrady a zámky', M.nazov, 'src/modely/stavby/hrady.js', sOkolim(M), M.druh, { p: M.p }));
  pridane.forEach((u, i) => { if (u.t === 'ihr') A('e' + i, 'Pridané v map editore', DRUHY_IHRISK[u.q] || 'Športovisko', 'databáza, map editor', () => ihrisko([u.q, u.l, u.w, u.po]), u.st ? 'pri stanici ' + u.st : 'športovisko', { p: u.p }); });
  const ST = new Map(); for (const u of pridane) if (u.t === 'strom') { const k = u.st || ''; if (!ST.has(k)) ST.set(k, []); ST.get(k).push(u); }
  [...ST].forEach(([n, L], i) => A('t' + i, 'Pridané v map editore', 'Stromy' + (n ? ' pri stanici ' + n : ' v krajine'), 'databáza, map editor', () => areal(null, null, { vysadba: L.map((u) => ({ p: u.p, t: u.q, s: u.s })) }, L[0].p, strom, auto), 'počet stromov: ' + L.length, { p: L[0].p }));
  Object.keys(okolia).sort((a, b) => a.localeCompare(b, 'sk')).forEach((n) => { const M = PREDLOHY[n], x = { p: M && M.p, pred: async () => { x.d = x.d || await fetch(okolia[n]).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }); x.p = x.p || miestoOkolia(x.d); return x.p; } }; A('o' + n, 'Okolie staníc', n, 'databáza, okolie staníc', () => areal(M, M && predloha(M), x.d, x.p || [195000000, 490000000], strom, auto), 'plochy, stromy a autá pred stanicou', x); });

  // ------------------------------------------------ trať a okolie
  const E = (id, d, n, s, f, p) => daj('E' + id, d, n, s, f, p, 'trat'), ZN = (t, v) => () => { const b = new Builder(), T2 = new Cisla(); znacka(b, T2, { t, v, x: 0, z: 0, y: 0.6, fx: 0, fz: 1 }, { net: { near: () => 9 }, blocked: () => null }, -2.45, 0); const G = sk(new THREE.Mesh(b.build(), LIN)); if (!T2.empty) G.add(new THREE.Mesh(T2.build(), cisloMat())); return G; };
  for (const [t, n, v] of [['km', 'Kilometrovník', 12300], ['v', 'Rýchlostník', 80], ['w', 'Predvestník rýchlosti', 60], ['n', 'Koniec nástupišťa', 0], ['k', 'Námedzník', 0], ['z', 'Vlak sa blíži k zastávke', 0], ['s', 'Sklonovník', 8], ['ep', 'Pripravte sa na stiahnutie zberača', 0], ['e1', 'Vypnite prúd', 0], ['e2', 'Zapnite prúd', 0], ['e4', 'Stiahnite zberač', 0], ['e5', 'Zdvihnite zberač', 0]]) E('z' + t, 'Značky pri trati', n, 'src/znacky.js', ZN(t, v));
  for (const [t, n, h] of [['PLETIVO', 'Pletivo', 1.6], ['DOSKY', 'Drevený plot', 1.6], ['BETON', 'Betónový plot', 2], ['PLECH', 'Plechový plot', 2], ['ZIVY', 'Živý plot', 1.7], ['MUR', 'Múr', 2], ['MURIK', 'Pletivo na múriku', 1.6]]) E('p' + t, 'Ploty', n, 'src/okraj.js', plot(PLOT[t], h));
  const X = 'Veci v okolí'; for (const [k, n, s, f, p] of [['stan', 'Trhový stánok', 'trh', () => m(Tr.stanok(1))], ['deb', 'Debna s ovocím', 'trh', () => m(Tr.debna())], ['nad', 'Nádoba na odpad', 'dedina', () => new THREE.Mesh(De.nadoba(), new THREE.MeshLambertMaterial({ vertexColors: true, color: 0xe2b21a, side: 2 }))], ['snu', 'Šnúra s bielizňou', 'dvory', () => m(Dv.snura(1))], ['hra', 'Hranica dreva', 'dvory', () => m(Dv.hranica())], ['ohn', 'Ohnisko', 'leto', () => m(Le.ohnisko())], ['sne', 'Snehuliak', 'zima', () => m(Zi.snehuliak())], ['san', 'Sánky', 'zima', () => m(Zi.sanky())], ['lyz', 'Lyže', 'zima', () => m(Zi.lyze())], ['tab', 'Tabuľa stavby', 'stavba', () => St.tabula()]]) E(k, X, n, 'src/' + s + '.js', f, p);
  E('via', X, 'Vianočný stromček', 'src/zima.js', () => { const q = Zi.stromcek(), G = new THREE.Group(); for (const g of Array.isArray(q) ? q : Object.values(q)) if (g && (g.isBufferGeometry || g.isObject3D)) G.add(m(g)); return G; }, 'na staniciach v decembri');

  // kostoly sú v údajoch: z každého slohu niekoľko skutočných
  return fetch(base + 'kostoly.json').then((r) => (r.ok ? r.json() : { v: [] })).then((d) => { for (const [s, n] of SLOHY.entries()) { const L = d.v.filter((q) => (q[4] & 7) === s); if (n) [0, 0.37, 0.71].forEach((u, i) => { const q = L[L.length * u | 0]; if (q) B('ko' + s + i, 'Kostoly a vodárenské veže', n + ' ' + (i + 1), 'src/kostoly.js', () => postavKostol(q), `v hre ich je ${L.length}, každý podľa skutočného pôdorysu`, 1); }); } }).catch(() => {});
}
