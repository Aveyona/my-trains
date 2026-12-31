// Domino a ľudia v Karčiho misiách: Domino sedí na zadnej plošine elektrárne, pumpuje benzín a pri úlohe vystúpi, obíde kolesá alebo naloží kanistre a vráti sa. Kto príde autom alebo na bicykli, je v src/avia.js.
// Keď hrá sám Karči, Domina vedie hra. Vo dvojici je Dominom druhý hráč: chodí vlastnou postavou z tretej osoby (src/domino-hrac.js) a vodič vidí, kde je a čo robí (poloha hr v stave dvojice; keď nepríde, vedie Domina hra podľa počtu hotových krokov).
// Miesta sú v súradniciach elektrárne: x doprava, z dozadu; x vonkajších miest sa otočí na stranu, na ktorej je nástupište.
import * as THREE from 'three';
import { Clen, POZY } from './clen.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM, HV } from './modely/vagony/materialy.js';
import { Builder } from './build.js';
import { MIESTA } from './elektraren.js';
import { DOMINO } from './karci.js';
import { krokD } from './elektrina.js';
import { zachranaPraca, ZACHRANA_LUDIA } from './zachrana-ulohy.js';
import { menovka } from './spoluhraci.js';
import { vodic, miestoVodica } from './vodic.js';
import { HracDomino } from './domino-hrac.js';
import { pozaZ } from './domino-poloha.js';
import { Avia, bicykel, lampas } from './avia.js';

const ODEV = { hore: 0x7a3b2e, dole: 0x2f3b4c, topanky: 0x2a211b, ciapka: 0x4a3d30, vlasy: 0x3a281a, plet: 0xe0ae8a, uniforma: 0, civil: 1, sem: 0.42 }, F = 0.78, RY = 1.9, DOM = MIESTA.domino;
const KOLESA = [[1.5, 1.2, 'klaci', 2], [1.5, -1.2, 'klaci', 2], [-1.5, -1.2, 'klaci', 2], [-1.5, 1.2, 'klaci', 2]], KOPA = [1.95, 4.1], SCHOD = [0.55, 3.35];
const NOS = [[...KOPA, 'klaci', 0.9], [...SCHOD, 'praca', 0.7, 1]], VON = [...SCHOD, 'tlaci', 2.2], RATA = [1.3, 4, 'zapisuje', 2], PUMPA = ['pumpa'], FILTER = ['filter'], KLUKA = ['kluka'], PANEL = ['panel'], LAVICA = ['lavica'];
/** kroky úloh: krok je miesto [x, z, čo robí, sekundy, nesie = 1], zoznam takých miest, alebo práca vnútri; iné misie s elektrárňou sem pridajú svoje úlohy cez Object.assign */
export const PRACA = {
  xkar11: Array(6).fill(NOS), xkar12: Array(5).fill(KLUKA), xkar13: [[2.4, 2, 'praca', 3], [2.4, 2, 'hlada', 2]], xkar14: Array(4).fill(FILTER), xkar15: Array(3).fill(PANEL),
  xkar21: KOLESA, xkar22: KOLESA, xkar23: [LAVICA, LAVICA], xkar24: KOLESA, xkar31: [[-2.3, 6, 'hlada', 3], [-2.6, 9, 'klaci', 3], [-2.4, 11.5, 'klaci', 2]],
  xkar25: [[2.3, 5, 'hlada', 3], [2.3, 5, 'mava', 3], [1.5, 1.2, 'klaci', 3], [1.9, 4.4, 'mava', 2]], xkar32: [LAVICA, LAVICA], xkar33: [[1.9, 3.9, 'praca', 2], [1.9, 4.2, 'tlaci', 3]], xkar34: [[1.9, 4, 'tlaci', 2], [1.9, 4, 'tlaci', 2], [1.9, 4, 'tlaci', 2], [1.9, 4.2, 'mava', 2]],
  xkar41: [VON, VON, VON], xkar42: Array(6).fill(PUMPA), xkar43: [[1.8, 3, 'praca', 2], [2.6, 1, 'klaci', 3], [2.6, 1, 'praca', 2]], xkar44: [VON, [1.7, 4, 'praca', 3]],
  xlaz11: Array(4).fill(NOS), xlaz12: [[1.8, 4.6, 'praca', 2], [1.8, 4.6, 'tlaci', 3], VON, RATA], xlaz13: [[2.4, 5, 'mava', 3], [2.7, 6, 'hlada', 3], VON, VON, RATA], xlaz14: [[...KOPA, 'praca', 2], [...KOPA, 'klaci', 2], NOS, NOS],
  xlaz15: [[1.8, 4.6, 'praca', 2], [1.8, 4.6, 'tlaci', 3], VON, RATA], xlaz21: [[2.3, 5, 'mava', 3], [2.3, 5, 'mava', 2], [1.7, 4.4, 'tlaci', 2], RATA], xlaz22: [[2.6, 1, 'hlada', 3], NOS, RATA], xlaz23: [[1.8, 4.4, 'hlada', 2], VON, VON, RATA],
  xele11: [[...KOPA, 'tlaci', 2.5], [...SCHOD, 'praca', 3], NOS, VON, RATA], xele15: [[2.6, 1, 'hlada', 3], NOS, [...SCHOD, 'praca', 3], VON, RATA],
  ...Object.fromEntries(['xele13', 'xele14'].map((k) => [k, [[...SCHOD, 'praca', 3], [1.9, 3.7, 'tlaci', 2.5], [3.4, 7.4, 'praca', 3], [3.4, 8.4, 'praca', 3], [3.4, 9.5, 'praca', 3], [1.9, 3.7, 'tlaci', 3]]])),
  xlaz24: [[1.5, -1.2, 'klaci', 3], [-1.5, 1.2, 'klaci', 3], [-1.2, -3.4, 'praca', 3]],
  ...zachranaPraca({ KOLESA, NOS, PANEL }),
};
const ZENA = (hore, dole, ciapka, vlasy, plet) => ({ zena: true, sukna: 1, zastera: 1, hore, dole, ciapka, latka: 1, vlasy, plet, topanky: 0x2a2320, uniforma: 0, civil: 1 });
const LAZ = [ZENA(0x7a5a48, 0x37424f, 0xb8362c, 0x4a3020, 0xe3b08c), ZENA(0x8a8f94, 0x5a3b34, 0x2f5f8a, 0x8a8580, 0xe8b896), ZENA(0x6b2f3a, 0x3f4a34, 0x4a7a3c, 0x2a1c14, 0xdca683)];
const ZLATKA = { zena: true, sukna: 1, hore: 0xf0e4d0, dole: 0x9a4a5a, ciapka: 0, vlasy: 0xb08a50, plet: 0xf0c6a6, topanky: 0x6b3a2a, uniforma: 0, civil: 1 }, PANI = ZENA(0x54606a, 0x3a3f36, 0x9a6a3a, 0x9a9690, 0xe3b08c);
const BABKA = ZENA(0x4a3a52, 0x26262c, 0x7a2f4a, 0x9a9690, 0xe8b896), KRSTNY = { hore: 0x23262e, dole: 0x1d2026, ciapka: 0, vlasy: 0x6a6660, plet: 0xdca683, topanky: 0x111111, uniforma: 0, civil: 1 }, HARMONIKAR = { hore: 0x3f5f45, dole: 0x3a3228, ciapka: 0x3a2c20, vlasy: 0x2a1c14, plet: 0xe0ae8a, topanky: 0x1c1a19, uniforma: 0, civil: 1 };
const CHLAP = (hore, dole, ciapka, vlasy, plet) => ({ hore, dole, ciapka, vlasy, plet, topanky: 0x2a211b, uniforma: 0, civil: 1 }), AVIA = new Set(['xlaz12', 'xlaz15']); // pri týchto úlohách čaká Avia s lazníčkami
/** ľudia na zastávke: [smer: 1 nastúpia, −1 vystúpia, 0 čakajú, ...podoby] */
export const LUDIA = { xlaz12: [1, ...LAZ], xlaz15: [1, ...LAZ], xlaz21: [1, LAZ[2]], xlaz13: [-1, ...LAZ], xlaz23: [-1, ...LAZ], xele11: [1, ...LAZ], xele15: [1, ...LAZ], xele13: [-1, ...LAZ], xele14: [-1, ...LAZ], xkar25: [0, CHLAP(0xd8d2c0, 0x3a3f46, 0x4a3d30, 0x3a281a, 0xe0ae8a), CHLAP(0x5a6a4a, 0x2f3b4c, 0x8a7a5a, 0x6a6660, 0xdca683)], xkar33: [0, ZLATKA], xkar34: [0, PANI], xkar41: [1, BABKA, KRSTNY], xkar44: [1, HARMONIKAR], ...ZACHRANA_LUDIA };

/** ide úsečka cez elektráreň? */
const cez = (a, b) => { let t0 = 0, t1 = 1; for (const [p, d, lo, hi] of [[a[0], b[0] - a[0], -1.3, 1.3], [a[1], b[1] - a[1], -2.95, 3.15]]) { if (Math.abs(d) < 1e-6) { if (p <= lo || p >= hi) return false; continue; } let u = (lo - p) / d, w = (hi - p) / d; if (u > w) [u, w] = [w, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, w); } return t1 - t0 > 1e-6; };
/** cesta okolo elektrárne z a do b, bez začiatku */
export function okolo(a, b) {
  if (!cez(a, b)) return [b]; const R = [[1.5, 3.3], [1.5, -3.2], [-1.5, -3.2], [-1.5, 3.3]], dl = (P) => P.reduce((s, q, i) => s + (i ? Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]) : 0), 0); let n = null;
  const skus = (S) => { const P = [a, ...S, b]; for (let i = 1; i < P.length; i++) if (cez(P[i - 1], P[i])) return; const l = dl(P); if (!n || l < n.l) n = { l, P }; };
  for (let i = 0; i < 4; i++) { skus([R[i]]); for (const s of [1, 3]) { const j = (i + s) % 4, k = (j + s) % 4; skus([R[i], R[j]]); skus([R[i], R[j], R[k]]); } } return n ? n.P.slice(1) : [b];
}
/** cesta vnútri: od sedadla na plošine dverami k miestu a späť */
const DNU = { sed: [DOM.x, DOM.z], pred: [0.45, 2.3], dvere: [0, 1.95], chodba: [0.06, 0.9], pumpa: [-0.27, -1.05], filter: [0.1, 0.4], kluka: [0.3, -0.8], panel: [-0.2, -1.05], lavica: [0.06, 0.3], von: [0, 2.7] }, OTOC = { pumpa: 0, filter: -Math.PI / 2, kluka: Math.PI, panel: Math.PI / 2, lavica: Math.PI / 2 };
const kDnu = (od, k) => (k === 'von' ? (od === 'sed' || od === 'von' ? ['pred', 'von'] : ['chodba', 'dvere', 'von']) : k === 'sed' ? (od === 'sed' ? ['sed'] : od === 'von' ? ['pred', 'sed'] : ['chodba', 'dvere', 'pred', 'sed']) : od === 'sed' ? ['pred', 'dvere', 'chodba', ...kLuke(k)] : od === 'von' ? ['dvere', 'chodba', ...kLuke(k)] : kLuke(k)), kLuke = (k) => (k === 'kluka' ? ['pumpa', k] : [k]); // ku kľuke sa ide okolo motora

const uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), v = new THREE.Vector3();
let NAKLAD = null; const naklad = (laz) => { const b = new Builder(); if (laz) b.box(0, 0, 0, 0.42, 0.16, 0.28, 0x8a7a63).box(0, 0.13, 0, 0.38, 0.14, 0.24, 0x4a7a3c); else { b.box(0, 0, 0, 0.36, 0.42, 0.16, 0x4d5a34).box(0, 0.23, 0, 0.3, 0.05, 0.12, 0x424e2c).rod([-0.1, 0.29, 0], [0.1, 0.29, 0], 0.012, 0x2f3820, 6).rod([0.13, 0.22, 0], [0.13, 0.29, 0], 0.03, 0x2f3820, 8); for (const s of [-1, 1]) for (const k of [-1, 1]) b.box(0, 0, s * 0.084, 0.34, 0.02, 0.01, 0x3b4627, k * 0.8); } return new THREE.Mesh(b.build(), (NAKLAD ||= new THREE.MeshLambertMaterial({ vertexColors: true }))); };

export class Domino {
  /** h = { S, scene, ces, cam, land, loco(), cab(), rus(), on(), udal, spol(), karci(), mim(d) = vedie sledovaný vlak elektráreň?, peso(), chodza() = [dopredu, doprava], beh(), volno() = menu je zavreté, noc(), look, touch, klaves(), toast, zmena() = kurzor a klávesy podľa pohľadu } */
  constructor(h) { this.h = h; this.T = 0; this.L = []; this.kopa = null; this.d = null; this.vn = null; this.nast = 0; this.hrac = new HracDomino(this); }
  // ---------------------------------------------------------------- čo sa deje
  /** stav misie: { key, i, p = hotové kroky, stoji, ja = Domino som ja, druhy = meno druhého hráča, prik = pumpuje sa benzín } alebo null */
  stav() {
    const { S } = this.h, on = this.h.on(), s = this.h.spol(), d = s && s.d && s.d.rola === 'domino' ? s.d : null, K = this.h.karci(); if (!on || !S.run || !S.online && !S.sleduj || this.h.rus() !== 'elektraren') return null;
    if (S.sleduj) { /* druhý hráč aj pozorovateľ */
      const q = on.hraci.find((x) => x.id === S.sleduj); if (!q || !this.h.mim(q.d)) return null; const k = q.d.kot || [], pred = this.predAviou(q.d, d), typ = Math.floor((k[3] || 0) / 40), ja = !!(d && !d.vediem && d.s === S.sleduj); if (!ja) return { key: '', p: 0, stoji: 0, typ, prik: 0 };
      const key = K.d && K.k ? K.k.replace(/\d$/, '') : ''; return { pred, key: PRACA[key] || key === 'zavprud' ? key : '', p: K.n, n: DOMINO[key] ? DOMINO[key][2] : 0, stoji: 1, ja: 1, st: q.d.stoji, prik: performance.now() - (K.tP || -1e9) < 6000 };
    }
    if (!on.cp || !on.cp.mim) return null; const u = this.h.udal.u, key = u && PRACA[u.k] ? u.k : '', st = !!key && u.faza === 'stoji', P = this.h.karci().h.agr.AGR, o = { key, stoji: st, st: key ? u.st : -1, d: key ? u.d : 1e9, prik: P.pump > 0 && !S.start };
    if (d && d.vediem && s.druhy()) { o.druhy = d.meno; o.hr = d.vovlaku && Array.isArray(d.hr) && d.hr.length === 6 ? d.hr : null; const i = K.teraz(); o.p = st && i >= 0 && d.karp && d.karp[0] === i ? (key.startsWith('xele') ? krokD(d.karp[1]) : d.karp[1]) : st && i < 0 ? 99 : 0; } else o.p = st ? Math.min(99, Math.floor(u.g / Math.max(1, u.treba * 0.86) * DOMINO[key][2]) + 1) : 0; return o;
  }
  /** pre ostatných hráčov, ktorí vlak len vidia: 1 = Domino obchádza kolesá, 2 = robí pri zadnej plošine, 3 = vnútri */
  get typ() { const s = this.s; if (s && s.hr) return s.hr[0] === 2 ? 2 : s.hr[0] ? 3 : 0; if (!s || !s.key || !s.stoji) return 0; const q = PRACA[s.key][0]; return typeof q[0] === 'string' ? 3 : q === KOLESA[0] ? 1 : 2; }
  /** o koľko viac alebo menej lazníčok sedí, než hovoria splnené úlohy: tie, čo práve nastúpili alebo vystúpili */
  get rozdiel() { return this.nast; }
  /** koľko svadobčanov sa vezie: 1 = babka a krstný, 2 = harmonikár, 3 = všetci */
  hostia() { const on = this.h.on(), m = !this.h.S.sleduj && on && on.cp && on.cp.misia, s = this.h.spol().d, ok = (k) => !!(m ? m.kroky && m.kroky.L.some((q) => q.k === k && q.s === 'ok') : s && s.kark && Object.entries(s.kark).some(([i, x]) => x === k && s.kar >> +i & 1)); return (ok('xkar41') || this.hk === 'xkar41' ? 1 : 0) + (ok('xkar44') || this.hk === 'xkar44' ? 2 : 0); }

  // ---------------------------------------------------------------- Domino
  W(x, z, o = {}) { const G = this.h.loco().body; v.set(x, 0, z).applyMatrix4(G.matrixWorld); o.x = v.x; o.z = v.z; o.y = v.y; return o; }
  lok(x, z) { this.h.loco().body.worldToLocal(v.set(x, this.h.loco().body.position.y, z)); return [v.x, v.z]; }
  /** strana, na ktorej je nástupište */
  strana() { const { ces } = this.h, G = this.h.loco().body.position, P = ces.world.platforms.filter((p) => p.rows.length > 1 && Math.abs(p.rows[p.rows.length >> 1][0] - G.x) + Math.abs(p.rows[p.rows.length >> 1][1] - G.z) < ces.os(p).L + 40); for (const z of [3.5, 0, -3]) for (const s of [1, -1]) { const w = this.W(s * 2.4, z); if (P.some((p) => ces.naPerone(p, w.x, w.z, 0.2))) return s; } return 1; }
  novy() {
    const g = sprievodca(HV, { ...ODEV, prazdne: 1 }); g.traverse((o) => { if (o.isMesh) o.material = HM; }); g.rotation.order = 'YXZ'; const c = new Clen({ scene: this.h.scene, ces: this.h.ces }, HV, ODEV); c.r = RY; c.y = 0;
    const br = [naklad(0), naklad(1)]; br.forEach((m) => { m.position.set(0, 1.02, -0.36); m.visible = false; c.g.add(m); }); const D = (this.d = { g, c, br, x: DOM.x, z: DOM.z, a: DOM.ry, kde: 'sed', U: [], w: 0, f: 0, von: 0, sedi: 1, caka: 0 }); return D;
  }
  /** vnútorný pohyb: miesto k */
  vnutri(k) { const D = this.d; if ((D.ciel || D.kde) === k) return; D.U = kDnu(D.kde, k); D.ciel = k; }
  /** krok úlohy j ako zoznam miest */
  krokUlohy(key, j) { if (key === 'zavprud') return [this.priecestie(j)]; if (AVIA.has(key) && j < 2 && this.av && this.av.g.visible) return [this.priAvii(j)]; const q = PRACA[key][Math.min(j, PRACA[key].length - 1)]; return typeof q[0] === 'string' || typeof q[0] === 'number' ? [q] : q; }
  /** miesta druhého hráča pri priecestí, pred ktorým vlak stojí: k vlaku bližší okraj cesty, z oboch strán koľaje */
  priecestie(j) {
    if (this.pc === undefined) { let n = null; for (const c of this.h.ces.world.crossings) { const p = this.lok(c.x, c.z), l = Math.hypot(...p); if (Math.abs(p[0]) < 25 && l < 200 && l > 4 && (!n || l < n[2])) n = [...p, l]; } this.pc = n; }
    const c = this.pc || [0, -9], k = c[1] < 0 ? 1 : -1, x = j === 1 ? -2.6 : 2.6; return [c[0] + x, c[1] + k * (j ? 3.4 : 5), ['praca', 'mava', 'mava', 'mava'][Math.min(3, j)], 1.4, 1];
  }
  /** pri zadných dverách Avie: otvorí ich a potom pomáha ženám po schodíku */
  priAvii(j) { const A = this.av, w = A.W(j ? 0.95 : 0.55, 3.05 + (j ? 1 : 0.75)), d = A.W(0, 3.1), [x, z] = this.lok(w.x, w.z), [a, b] = this.lok(d.x, d.z); return [x * (this.sm || 1), z, j ? 'tlaci' : 'praca', j ? 3 : 2, 0, Math.atan2(x - a, z - b)]; }
  /** druhý hráč: úloha príde až po zastavení, Avia však má byť vidno už cestou do stanice. Vráti úlohu, ktorá je najbližšie */
  predAviou(d, spol) {
    const k = d.kot || [], n = k[3] || 0; if (d.stoji >= 0 && spol && spol.karc === 1) this.stPo = d.stoji; if (n % 10 !== 5 || Math.floor(n / 10) % 4 || !spol || spol.karc !== 1) return ''; const G = this.h.loco().body.position; let m = null, D = 170; for (const p of this.h.ces.world.platforms) { if (p.rows.length < 2 || p.st === this.stPo) continue; const r = p.rows[p.rows.length >> 1], l = Math.hypot(r[0] - G.x, r[1] - G.z); if (l < D) { D = l; m = p; } } this.stPred = m ? m.st : -1; return m ? 'xlaz12' : '';
  }
  vonku(key, j) { return typeof this.krokUlohy(key, j)[0][0] === 'number'; }
  zarad(key, j, rob = 1) {
    const D = this.d, c = D.c, s = this.sm; let p = D.konc || this.lok(c.x, c.z); for (const [x0, z, poza, t, nes, ot] of this.krokUlohy(key, j)) { const x = x0 * s, i = key.startsWith('xlaz') ? 1 : 0; if (nes) c.robi(() => { D.br[i].visible = true; }); for (const q of okolo(p, [x, z])) { const w = this.W(q[0], q[1]); c.chod(w.x, w.z, RY); if (nes) c.U[c.U.length - 1].poza = 'nesie'; } p = [x, z]; if (nes) c.robi(() => { D.br[i].visible = false; }); if (rob) { const a = this.W(x, z), b = this.W(Math.abs(x) > 1.4 && Math.abs(z) < 2 ? 0 : x > 0 || s > 0 ? x - s : x + 1, z); c.cakaj(t, poza, ot === undefined ? Math.atan2(-(b.x - a.x), -(b.z - a.z)) : ot + this.uholVlaku()); } }
    D.konc = p;
  }
  von() { const D = this.d, w = this.W(0, 3.35); D.von = 1; D.konc = [0, 3.35]; D.c.zrus(); D.c.na(w.x, w.z, w.y); D.c.a = Math.atan2(-(w.x - this.W(0, 2).x), -(w.z - this.W(0, 2).z)); D.kde = D.ciel = 'von'; D.U = []; }
  dnu() { const D = this.d; D.von = 0; D.c.zrus(); D.c.g.visible = false; D.br.forEach((m) => { m.visible = false; }); D.kde = D.ciel = 'von'; [D.x, D.z] = DNU.von; D.a = 0; D.idDnu = 0; this.vnutri('sed'); }
  sadni() { const D = this.d; D.von = 0; D.c.zrus(); D.c.g.visible = false; D.br.forEach((m) => { m.visible = false; }); D.kde = D.ciel = 'sed'; D.U = []; D.x = DOM.x; D.z = DOM.z; D.a = DOM.ry; D.idDnu = 0; }
  /** miesto vnútri: [x, z, natočenie] */
  vnutro(k) { return [...DNU[k], OTOC[k]]; }
  krokDomina(s, dt) {
    const D = this.d || this.novy(), { S } = this.h, ide = Math.abs(S.v) > 0.3; if (s.ja) { if (s.key !== D.key) { D.key = s.key; this.pc = undefined; if (s.key) this.sm = this.strana(); } this.hrac.krok(s, dt); this.meno(s, D); return; } this.hrac.skonci(); D.skry = 0; if (s.hr) return this.krokDruheho(s, dt, ide); if (ide && (D.von || (D.ciel === 'von' && D.kde !== 'sed'))) this.sadni();
    const key = s.stoji && !ide ? s.key : '', vonku = key && this.vonku(key, 0); if (key !== D.key) { D.key = key; D.j = 0; if (key) this.sm = this.strana(); }
    if (key && vonku) {
      if (!D.von) { this.vnutri('von'); if (D.kde === 'von' && !D.U.length) this.von(); }
      else while (D.j < Math.min(s.p, DOMINO[key][2])) this.zarad(key, D.j++);
    } else if (D.von) { if (!D.idDnu) { D.idDnu = 1; const c = D.c; c.zrus(); D.br.forEach((m) => { m.visible = false; }); for (const q of okolo(this.lok(c.x, c.z), [0, 3.35])) { const w = this.W(q[0], q[1]); c.chod(w.x, w.z, 2.2); } } else if (D.c.volny) this.dnu(); }
    else this.vnutri(key ? this.krokUlohy(key, 0)[0][0] : s.typ === 3 || s.prik ? 'pumpa' : 'sed');
    // pohyb vnútri
    let kr = 0; if (!D.von && D.U.length) { const [x, z] = DNU[D.U[0]], dx = x - D.x, dz = z - D.z, l = Math.hypot(dx, dz), k = Math.min(l, 1.5 * dt); if (l > 0.01) { D.x += dx / l * k; D.z += dz / l * k; D.a += uhol(Math.atan2(-dx, -dz) - D.a) * Math.min(1, dt * 9); kr = 1; } if (l - k < 0.03) D.kde = D.U.shift(); }
    else if (!D.von) D.a += uhol((D.kde === 'sed' ? DOM.ry : OTOC[D.kde] ?? D.a) - D.a) * Math.min(1, dt * 8);
    D.w += (kr - D.w) * Math.min(1, dt * 8); D.f += dt * kr * 6; D.sedi = !D.von && D.kde === 'sed' && !D.U.length ? 1 : 0; this.kresliDnu(!D.U.length && OTOC[D.kde] !== undefined ? 'praca' : 'volny');
    D.c.g.visible = !!D.von; if (D.von) D.c.krok(dt, this.T); this.meno(s, D);
  }
  /** postava vo vlaku */
  kresliDnu(poza) {
    const D = this.d, { S } = this.h, g = D.g, R = S.view === 0 && !S.rv ? this.h.cab().scene : this.h.loco().body; if (g.parent !== R) R.add(g); g.visible = !D.von && !D.sedi && !D.skry;
    if (g.visible) { const Q = g.children, Z = (g.userData.zaklad ||= Q.slice(0, 6).map((o) => o.position.clone())); for (let i = 0; i < 6; i++) { Q[i].position.copy(Z[i]); Q[i].rotation.set(0, 0, 0); } g.position.set(D.x, F, D.z); g.rotation.set(0, D.a, 0); g.userData.hyb(D.f, D.w, this.T); (POZY[poza] || POZY.volny)(g, this.T); }
  }
  /** vodič vidí druhého hráča: poloha hr chodí každé dve až tri sekundy, medzi nimi postava dôjde na posledné známe miesto */
  krokDruheho(s, dt, ide) {
    const D = this.d, c = D.c, [kde, x, z, a, p, nes] = s.hr, poza = pozaZ(p), K = s.hr.join(), nova = K !== D.hk; D.hk = K; D.U = []; { const u = this.h.udal.u, sc = u && u.sc; if (sc && sc.kto === 'Domino') for (const q of sc.C || []) q.g.visible = false; } /* na priecestí stojí druhý hráč sám */ D.kde = D.ciel = 'chodba'; if (s.key !== D.key) { D.key = s.key; if (s.key) this.sm = this.strana(); } D.j = s.key ? s.p + nes + 1 : 0; let kr = 0;
    if (D.von && (ide || kde !== 2)) { if (ide || D.idDnu > 1) { this.sadni(); D.kde = 'chodba'; D.x = 0; D.z = 2.5; } else if (!D.idDnu) { D.idDnu = 1; c.zrus(); for (const q of okolo(this.lok(c.x, c.z), [0, 3.35])) { const w = this.W(q[0], q[1]); c.chod(w.x, w.z, 2.8); } c.robi(() => { D.idDnu = 2; }); } }
    else if (!D.von && kde === 2 && !ide) { this.von(); D.idDnu = 0; D.hk = ''; }
    if (D.von) {
      if (kde === 2 && nova) { D.idDnu = 0; const o = this.lok(c.x, c.z), C = okolo(o, [x, z]); let l = 0, q0 = o; for (const q of C) { l += Math.hypot(q[0] - q0[0], q[1] - q0[1]); q0 = q; } if (l > 0.15) { c.zrus(); const r = Math.max(1.4, Math.min(5, l / 2)); if (l > 40) { const w = this.W(x, z); c.na(w.x, w.z, w.y); } else for (const q of C) { const w = this.W(q[0], q[1]); c.chod(w.x, w.z, r); if (nes) c.U[c.U.length - 1].poza = 'nesie'; } } }
      if (kde === 2 && c.volny) c.cakaj(0.3, poza || (nes ? 'nesie' : 'volny'), a + this.uholVlaku()); c.g.visible = true; c.krok(dt, this.T); D.sedi = 0; D.f = 0;
    } else {
      const sed = !kde, X = sed ? DOM.x : kde === 2 ? 0 : x, Z = sed ? DOM.z : kde === 2 ? 2.5 : z, dx = X - D.x, dz = Z - D.z, l = Math.hypot(dx, dz), k = Math.min(l, Math.max(1.3, l) * dt); if (l > 0.03) { D.x += dx / l * k; D.z += dz / l * k; D.a += uhol(Math.atan2(-dx, -dz) - D.a) * Math.min(1, dt * 9); kr = 1; } else D.a += uhol((sed ? DOM.ry : a) - D.a) * Math.min(1, dt * 8); D.sedi = sed && l < 0.1 ? 1 : 0; c.g.visible = false;
    }
    D.w += (kr - D.w) * Math.min(1, dt * 8); D.f += dt * kr * 6; const br = D.br[(s.key || '').startsWith('xlaz') ? 1 : 0], O = D.von ? c.g : D.g; if (nes && br.parent !== O) O.add(br); D.br.forEach((m) => { m.visible = !!nes && m === br; }); this.kresliDnu(kr ? 'volny' : poza || (nes ? 'nesie' : 'volny')); this.meno(s, D);
  }
  okolo(a, b) { return okolo(a, b); }
  uholVlaku() { const e = this.h.loco().body.matrixWorld.elements; return Math.atan2(e[8], e[10]); }
  /** menovka druhého hráča nad Dominom */
  meno(s, D) { const t = s.druhy || ''; if (D.mt !== t) { D.mt = t; if (D.m) { D.m.removeFromParent(); D.m.material.map.dispose(); D.m.material.dispose(); D.m = null; } if (t) D.m = menovka(t); } if (!D.m) return; const O = D.von ? this.h.scene : this.h.loco().body; if (D.m.parent !== O) O.add(D.m); if (D.von) D.m.position.set(D.c.x, D.c.y + 1.98, D.c.z); else D.m.position.set(D.x, F + (D.sedi ? 1.7 : 1.98), D.z); }

  // ---------------------------------------------------------------- ľudia na zastávke
  ludiaPrec() { for (const q of this.L) q.c.zahod(); for (const m of this.bic || []) m.removeFromParent(); this.bic = null; if (this.av && !(this.av.D && this.av.D.length)) this.av.zrus(); this.L = []; this.lk = ''; this.nast = 0; }
  /** kde bude vlak stáť a kam tam vedie koľaj: rušeň, keď už stojí, inak bod na trati d metrov pred ním */
  kdeZastavi(s) {
    const { net, S } = this.h, d = s.stoji || s.pred ? 0 : s.d, u = this.W(0, 0), v = this.W(0, -1), D = { x: u.x, z: u.z, tx: v.x - u.x, tz: v.z - u.z }; if (!(d > 12) || !S.front) return D;
    for (const q of net.ahead(S.front, 1, d + 60)) if (d <= q.d0 + q.len) { const p = net.at(q.e, q.from + (d - q.d0) * q.sign), l = Math.hypot(p.tx, p.tz) || 1; return { x: p.x, z: p.z, tx: p.tx / l, tz: p.tz / l }; } return D;
  }
  krokLudi(s, dt) {
    const { S, ces } = this.h, key = s.key || s.pred || '', kde = s.key ? (s.st >= 0 || !s.stoji ? s.st : S.stopped) : this.stPred, U = LUDIA[key], blizko = s.stoji || !!s.pred || (s.d < 350 && s.st >= 0), now = this.T; if (U && blizko && this.lk !== key && !(AVIA.has(key) && AVIA.has(this.lk) && (this.lk = key))) {
      this.ludiaPrec(); this.lk = key; this.stoj0 = 0; const [smer, ...P] = U; P.forEach((o, i) => { const c = new Clen({ scene: this.h.scene, ces }, HV, o, { neskor: 1, m: o.zena ? 0.95 : 1 }); c.r = 1.7; this.L.push({ c, i, smer, dnu: 0 }); });
      const B = smer < 0 ? [] : ces.world.platforms.filter((p) => p.st === kde && p.rows.length > 1), p = B.sort((a, b) => ces.os(b).L - ces.os(a).L)[0], av = AVIA.has(key) && (this.av ||= new Avia(this.h)).postav(this.kdeZastavi(s)); for (const q of this.L) { if (av) { const w = this.av.schodik; q.c.na(w.x, w.z, this.av.y); q.c.g.visible = false; } else if (p) { const m = ces.miesto(p, ces.os(p).L * 0.5 + q.i * 0.95, 0, {}); q.c.na(m.x, m.z, m.y); q.c.a = q.i * 0.7; } else if (smer >= 0) { const w = this.W(2.6, 6 + q.i); q.c.na(w.x, w.z, w.y); } else q.c.g.visible = false; }
      if (key === 'xkar25') this.bic = this.L.map((q) => { const m = bicykel(), a = q.c.a + 0.5, x = q.c.x + Math.cos(a) * 0.5, z = q.c.z - Math.sin(a) * 0.5; m.position.set(x, ces.zem(x, z, q.c.y), z); m.rotation.y = a; m.rotation.z = 0.12; this.h.scene.add(m); return m; });
    }
    if (!this.L.length) return; const st = s.stoji && s.key === this.lk; if (st && !this.stoj0) { // vlak zastavil: prídu k nemu alebo z neho postupne vystúpia
      if (this.av && this.av.g.visible && AVIA.has(key)) { if (!this.zAvie(s, now)) return; } this.stoj0 = now + 0.01; const av = AVIA.has(key) && this.av && this.av.g.visible; for (const q of this.L) { const c = q.c, sm = this.sm; if (q.smer < 0) { const w = this.W(0, 3.35); c.cakaj(7 + q.i * 3.2, 'volny'); c.robi(() => { const e = this.W(0, 3.35); c.na(e.x, e.z, e.y); c.g.visible = true; this.nast--; q.dnu = -1; }); const a = this.W((2.1 + q.i * 0.35) * sm, 4.4 + q.i * 0.95), b = this.W(0, 4.4 + q.i); c.chod(a.x, a.z); c.cakaj(1e6, 'volny', Math.atan2(-(b.x - a.x), -(b.z - a.z))); w.x = 0; continue; }
        const a = q.smer ? this.W((1.9 + q.i * 0.3) * sm, 4.4 + q.i * 0.8) : this.W((2.6 + q.i * 0.9) * sm, 4.6 + q.i * 0.6), dl = Math.hypot(a.x - c.x, a.z - c.z), r = Math.max(1.7, Math.min(3.6, dl / 9)); if (av) { c.cakaj(0.8 + q.i * 2.6, 'volny'); c.robi(() => { const w = this.av.schodik; c.na(w.x, w.z, this.av.y); q.dnu = 0.5; this.av.vystupila(q.i); }); } for (const e of okolo(this.lok(c.x, c.z), this.lok(a.x, a.z))) { const w = this.W(e[0], e[1]); c.chod(w.x, w.z, r); } const b = this.W(q.smer ? 0 : 1.6 * sm, q.smer ? 3 : 4.1), ot = Math.atan2(-(b.x - a.x), -(b.z - a.z));
        if (!q.smer) { c.cakaj(1e6, 'volny', ot); continue; } c.cakaj(av ? 0.6 : 3 + q.i * 2.4, 'volny', ot); const w = this.W(0, 3.35); c.chod(w.x, w.z); c.robi(() => { c.g.visible = false; q.dnu = 1; this.nast++; if (q.i === this.L.length - 1) { this.hk = this.lk; if (av) this.av.odid(); } }); }
    }
    if (this.stoj0 && !st && this.av && AVIA.has(this.lk)) this.av.odid(); if (this.stoj0 && !st) { if (this.nast) this.nast = 0; for (const q of this.L) if (q.smer > 0) { q.c.zrus(); q.c.g.visible = false; } const G = this.h.loco().body.position; if (this.L.every((q) => !q.c.g.visible || Math.hypot(q.c.x - G.x, q.c.z - G.z) > 220)) { this.ludiaPrec(); this.hk = ''; return; } }
    else if (!st && !U && !this.stoj0) return this.ludiaPrec(); for (const q of this.L) if (q.c.g.visible || q.c.U.length) { const vid = q.c.g.visible; q.c.krok(dt, now + q.i * 3); if (!vid && !q.dnu) q.c.g.visible = false; }
  }
  /** Avia pri zastávke: ženy vystúpia, až keď Domino otvorí dvere. Druhému hráčovi sa na to dá čas, potom ich otvorí hra */
  zAvie(s, now) {
    const A = this.av; if (!A.oc) { if (this.avT === undefined || this.avK !== this.lk + this.L[0].c.x) { this.avK = this.lk + this.L[0].c.x; this.avT = now; } const w = A.schodik, l = Math.hypot(...this.lok(w.x, w.z)); if (s.ja || s.druhy ? s.p >= 1 || now - this.avT > 45 : now - this.avT > Math.min(12, 2.5 + l / RY)) { A.otvor(); this.avT = now; } return false; } return now - this.avT > 1.2;
  }
  /** kopa kanistrov alebo prepravky so sadenicami vedľa vlaku; ubúdajú, ako sa nosia */
  krokKopy(s) {
    const NO = s.stoji && /^x(kar11|laz11|laz14|zach31|zach41)$/.test(s.key); if (!NO) { if (this.kopa) { this.kopa.visible = false; this.kopa.k = ''; } return; } if (!this.sm) return; const laz = s.key.startsWith('xlaz');
    if (!this.kopa || this.kopa.laz !== laz) { if (this.kopa) this.kopa.removeFromParent(); const G = (this.kopa = new THREE.Group()); G.laz = laz; for (let i = 0; i < 6; i++) { const m = naklad(laz); m.position.set(laz ? (i % 2 - 0.5) * 0.52 : (i % 3 - 1) * 0.42, laz ? 0.09 + (i >> 1) * 0.3 : 0.21, laz ? 0 : (i > 2 ? 0.1 : -0.1)); G.add(m); } this.h.scene.add(G); }
    const K = this.kopa; if (K.k !== s.key) { K.k = s.key; const w = this.W((KOPA[0] + 0.65) * this.sm, KOPA[1]); K.position.set(w.x, this.h.ces.zem(w.x, w.z, w.y), w.z); K.rotation.y = this.h.loco().body.rotation.y + Math.PI / 2; } K.visible = true; const n = DOMINO[s.key][2], o = Math.max(0, n - Math.max(0, (this.d && this.d.j || 0) - 1)); K.children.forEach((m, i) => { m.visible = i < o; });
  }
  /** Karči za pultom, keď sa na elektráreň pozerá zvonku */
  karci(s) { const B = this.h.loco().body, { S } = this.h; let m = B.userData.karci; if (s && !m && !this.h.loco().vodic) { m = B.userData.karci = vodic(3 - 1); m.position.set(...miestoVodica('elektraren')); B.add(m); } if (m) m.visible = !!s && !(this.h.peso() && this.h.peso().on) && !(S.view === 0); }

  krok(dt) {
    this.T += dt; const s = (this.s = this.stav()); if (!s) { this.h.karci().h.agr.AGR.dom = 0; if (this.d) { const D = this.d; if (D.von || D.U.length) this.sadni(); D.g.visible = false; if (D.m) this.meno({}, D); } if (this.L.length) this.ludiaPrec(); this.hrac.skonci(); this.hk = ''; if (this.kopa) this.kopa.visible = false; if (this.bola) { this.bola = 0; this.karci(null); } return; }
    this.bola = 1; this.krokDomina(s, dt); this.h.karci().h.agr.AGR.dom = this.h.S.sleduj ? 0 : this.typ;
    if (this.d) { const D = this.d, ano = s.key === 'xkar25' && D.von && D.c.g.children[5]; if (ano && !D.lam) D.lam = lampas(); if (D.lam) { if (ano && D.lam.parent !== D.c.g.children[5]) D.c.g.children[5].add(D.lam); D.lam.visible = !!ano; } }
    this.krokLudi(s, dt); this.krokKopy(s); if (this.av) this.av.krok(dt, this.h.cam.position); if (this.B !== this.h.loco().body || (this.tk = (this.tk || 0) - dt) < 0) { this.B = this.h.loco().body; this.tk = 0.3; this.karci(s); }
  }
  /** sedí Domino práve na plošine? null = v tomto vlaku nie je */
  get sedi() { const u = this.h.udal.u; if (u && u.sc && u.sc.kto === 'Domino' && !(this.s && this.s.hr)) return false; /* práve stojí na priecestí */ return this.s && this.d ? !!this.d.sedi : null; }
  /** ovládam práve druhého hráča z tretej osoby? */
  get pohlad() { return this.hrac.zap && this.hrac.pohlad ? 1 : 0; }
  kamera(cam) { return this.hrac.kamera(cam); }
}
