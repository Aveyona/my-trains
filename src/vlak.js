// Súprava: vozne idú presne po stope rušňa (zoznam prejdených hrán), ľudia vo vnútri, sprievodca a prechod vlakom.
import { sprievodcaVlaku } from './jeden-sprievodca.js';
import { rohy, volaRohov } from './narazniky.js';
import * as THREE from 'three';
import { VAGONY } from './modely/vagony/index.js';
import { oknaVozna, koniecVlaku, ziaraKonca, bezHala } from './svetla.js';
import { paleta, paletaZvonku, prefarbi, kopia, skupiny } from './farby.js';
import { vzhlad, skinPre } from './moje.js';
import { bok, nalepka, kresliNalepku, LAKY } from './nalepky.js';
import { drziak, kresba, nastavKresbu, prekry, pripravSiet, snimac } from './kresby.js';
import { silaBrzdy, vaha } from './brzda.js';
import { kabinky, dvereWC, ROZ, F, podvozok, naprava, kridlo, predlz } from './modely/vagony/spolocne.js';
import { Dvere } from './dvere.js';
import { kridlaJed } from './modely/vagony/dvere-jed.js';
import { plosiny, poloz as polozPl } from './modely/vagony/plosina.js';
import { latka, kridlaVnutri, polozKridla } from './modely/vagony/dvere-von.js';
import { U, LM, LV, LVD, HM } from './modely/vagony/materialy.js';
import { posunDielu, stredne, stredZ } from './dvojica.js';
import { zjednodus } from './zjednodus.js';
import { jePancier } from './bez-ludi.js';
import { Ludia, nahoda, sprievodca, hruba as hrubaS, hrubaPrec, hrubiSklad, PRAZDNA } from './modely/vagony/ludia.js';

const TELO = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.08 }), SKLO = new THREE.MeshStandardMaterial({ color: 0x7f979b, transparent: true, opacity: 0.2, roughness: 0.05, metalness: 0.35, depthWrite: false }), SKLA = new THREE.MeshStandardMaterial({ color: 0x8fb0ae, transparent: true, opacity: 0.24, roughness: 0.04, metalness: 0.35, depthWrite: false, side: THREE.DoubleSide }), TMA = new THREE.MeshStandardMaterial({ color: new THREE.Color(5, 4.4, 4.2), vertexColors: true, roughness: 0.12, metalness: 0.3 }), SV = new THREE.MeshBasicMaterial({ vertexColors: true });
const KR = {}, kr = (w) => KR[w] || (KR[w] = kridlo(w)), LSK = new THREE.MeshLambertMaterial({ color: 0x9fb8bf, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }), SG = new THREE.PlaneGeometry(1, 1.02), TELOD = latka(TELO); /* skriňa s vonkajšími dverami */
const HOTOVE = {};
const SVM = [];
const svetloVozna = (k) => { SV.color.setScalar(k); for (const m of SVM) m.color.copy(m.userData.f).multiplyScalar(k); };
const kopiaVn = (g) => { const k = kopia(g); k.userData.bezKufrov = g.userData.bezKufrov; return k; };
/** vlastný vozeň: kópia typu, ktorá si drží svoje farby, lak, svetlo a nápisy */
/** skin = kód kusu, podľa ktorého sa má kresliť vozeň zo skutočnej ponuky (vlastný vzhľad v misii); vozeň si drží svoj typ */
function mojTyp(id, m, skin) {
  const zak = m.moj ? m.zaklad : m.id, z = typ(zak), n = nalepka(bok(zak, [[z.telo, null]])), t = HOTOVE[id] = { ...z, m, skin, telo: kopia(z.telo), mat: z.dvv ? latka(TELO) : TELO.clone(), nal: n, ...(z.vn ? { vn: kopiaVn(z.vn), vz: kopiaVn(z.vz), svm: SV.clone() } : {}) }; pripravSiet(t.telo); t.kresba = drziak(); snimac(t.mat, t.kresba); if (t.svm) { t.svm.userData.f = new THREE.Color(1, 1, 1); SVM.push(t.svm); } prelakuj(t, skin || id); return t;
}
/** strecha vozňa vo farbe, ktorá patrí ku kresbe */
const strechaKresby = (g, id) => { const F = (kresba(id) || [])[4]; return F ? paletaZvonku(g).filter((q) => q[1] === 'Strecha').map((q) => [q[0], F.strecha].map((f) => parseInt(f.slice(1), 16))) : []; };
const mapaF = (f) => Object.entries(f || {}).map(([a, b]) => [parseInt(a.replace(/^f(?=.{6}$)/, ''), 16), parseInt(b.slice(1), 16)]);
/** po zmene vzhľadu prefarbí všetky postavené kusy vozňa naraz, geometria je spoločná; velke = práve sa upravuje */
export function obnovVozen(id, velke) { for (const t of [HOTOVE[id], HOTOVE['~' + id]]) if (t && (t.m.moj || t.skin)) prelakuj(t, id, velke); }
function prelakuj(t, id, velke) {
  const d = vzhlad(id), l = (LAKY[d.l || 0] || LAKY[0])[1]; prefarbi(t.telo, new Map([...(t.m.nove || []), ...mapaF(d.f), ...strechaKresby(t.telo, d.k)])); if (t.vn) { for (const g of [t.vn, t.vz]) prefarbi(g, new Map(mapaF(d.i))); t.svm.userData.f.set(d.s || '#ffffff'); } t.mat.roughness = l ? l[0] : TELO.roughness; t.mat.metalness = l ? l[1] : TELO.metalness; kresliNalepku(t.nal.material, t.nal.geometry, d.v, velke); if ((d.k || '') !== t.kresba.id) { const k = kresba(d.k); prekry(t.telo, skupiny(t.telo), new Map(k ? paletaZvonku(t.telo).filter((q) => k[3] || q[1] !== 'Strecha').map((q) => [parseInt(q[0].slice(1), 16), 1]) : [])); nastavKresbu(t.kresba, d.k); }
}
export const paletaMojho = (id) => paletaZvonku(typ(id).telo);
/** farebné plochy vnútra vozňa */
export const paletaVnutra = (id) => (typ(id).vn ? paleta(typ(id).vn, 6) : []);
function typ(id, sk) { const kod = skinPre(id, sk); if (kod) return HOTOVE['~' + kod] || mojTyp('~' + kod, VAGONY[id], kod); if (HOTOVE[id]) return HOTOVE[id]; const m = VAGONY[id]; if (m.moj) return mojTyp(id, m); const e = m.exterier(); if (m.nove && m.nove.size) prefarbi(e.telo, m.nove); if (m.nakl) return (HOTOVE[id] = { m, naklad: e.naklad, kryty: e.kryty, deli: e.deli, telo: e.telo, sklo: e.sklo, S: [], stoja: [], lezia: [], napis: napisy(m) }); const i = m.interier(), vn = i.b.build(); return (HOTOVE[id] = { m, telo: e.telo, dvv: e.telo.userData.dvv, dvd: e.dvere, sklo: e.sklo, otvory: e.otvory, /* otvorené okná: tmavé len vtedy, keď sa vnútro nekreslí */ vn, vd: vn.userData.doplnky, /* doplnky podrobného vnútra */ vz: vn.userData.hrube || vn, /* vz = jednoduchá sieť vnútra pre pohľad zvonku */ sv: m.svetla(), S: i.S, stoja: i.stoja || [], lezia: i.lezia || [], napis: napisy(m) }); }
/** pôvodné farebné plochy vozňa a premaľovanie po úprave v depe */
export const paletaVozna = (id) => paleta(typ(id).telo), premalujVozen = (id) => prefarbi(typ(id).telo, VAGONY[id].nove || new Map());
function napisy(m) { const o = []; const N = (t, H, farba) => { const c = document.createElement('canvas'); c.height = 64; let g = c.getContext('2d'); g.font = '700 52px Arial'; c.width = Math.ceil(g.measureText(t).width) + 12; g = c.getContext('2d'); g.font = '700 52px Arial'; g.fillStyle = farba; g.textBaseline = 'middle'; g.fillText(t, 6, 34); const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; return [new THREE.PlaneGeometry(H * c.width / 64, H), new THREE.MeshStandardMaterial({ map: x, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 })]; };
  if (m.texty) { for (const [t, H, y, z, f, x] of m.texty) { const q = N(t, H, f); for (const s of [-1, 1]) o.push([q, s, y, z, x]); } return o; }
  const a = m.napis[0] ? N(m.napis[0], 0.3, m.napisF ? m.napisF[0] : m.novy ? '#ffffff' : '#b3151b') : null, b = N(m.napis[1], m.jedia ? 0.24 : 0.16, m.napisF ? m.napisF[1] : m.novy ? '#55595c' : '#f0e6cc'); for (const s of [-1, 1]) { if (a) for (const e of [-1, 1]) o.push([a, s, 2.55, e * (m.napisZ || 10.5)]); o.push([b, s, m.nakl ? 1.08 : m.novy ? 1.5 : m.jedia ? 1.78 : 1.35, m.nakl ? -m.roz.len * 0.24 : 0]); } return o; }

/** cestujúci spoloční pre cudzie vlaky (this.spolu), aby sa nestavali zakaždým */
const LUDIA = {};
let DWC = null; // krídlo dverí WC, spoločné pre všetky vozne
/** nárazníky nákladného vozňa sa v oblúku stlačia: hlavy a konce tyčí sa v shaderi posunú k rámu. n = [zadný pravý, zadný ľavý, predný pravý, predný ľavý] v metroch, l = polovica dĺžky vozňa */
function pruzne(zaklad, n, l) {
  const m = zaklad.clone(), u = { value: n }; m.onBeforeCompile = (s) => { s.uniforms.uNar = u; s.uniforms.uNarL = { value: l - 0.18 }; s.vertexShader = 'uniform vec4 uNar; uniform float uNarL;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
  if (abs(position.z) > uNarL && abs(position.x) > 0.6 && abs(position.x) < 1.14 && position.y > 0.8 && position.y < 1.32) { vec2 nq = position.z > 0.0 ? uNar.xy : uNar.zw; transformed.z -= sign(position.z) * (position.x > 0.0 ? nq.x : nq.y); }`); }; m.customProgramCacheKey = () => 'narazniky'; return m;
}
const KA = {}, KB = {};
const BLIZ = 32;
export class Vlak {
  constructor(scene, net) {
    this.scene = scene; this.net = net; this.voz = []; this.P = []; this.H = this.T = null; this.L = 0; this.car = 0; this.det = 190;
    const s = this.sc = new THREE.Scene(); this.hemi = new THREE.HemisphereLight(0xffffff, 0x9a9184, 1); this.sun = new THREE.DirectionalLight(0xffffff, 1); this.koren = new THREE.Group(); s.add(this.hemi, this.sun, this.koren);
    this.spr = [sprievodca(HM), sprievodca(HM)]; this.con = { car: 1, z: -6, x: 0, dir: 1, pauza: 0, krok: 0, w: 1, ry: 0 }; // jeden pre pohľad zvonku, druhý pre vnútro
  }
  /** postaví súpravu: ids = typy vozňov, loko = spec rušňa */
  set(ids, loko) {
    for (const v of this.voz) { this.scene.remove(v.G, ...v.B); if (v.narT) v.narT.dispose(); if (v.hum && !this.spolu) { hrubaPrec(v.hum); v.hum.dispose(); } if (v.stoja) v.stoja.g.dispose(); } this.loko = loko; let D = loko.len / 2 + posunDielu(loko); const plny = (this.plny = !this.spolu && !!Vlak.spicka()), nab = this.spolu ? null : Vlak.nabite; // v špičke je vlak hráča plný
    this.voz = ids.map((id, i) => { if (Vlak.jeRusen(id)) { const v = this.vlecRusen(id); v.D = D + v.z.len / 2; D += v.z.len; return v; } const t = typ(id, this.skiny), z = t.m.roz || ROZ; if (t.m.nakl) { const G = new THREE.Group(), K = t.kryty, diel = (od, n) => { const g = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'color', 'kr']) if (t.telo.attributes[a]) g.setAttribute(a, t.telo.attributes[a]); g.setDrawRange(od, n); return new THREE.Mesh(g, t.mat || TELO); }, q = K ? diel(0, K.od) : new THREE.Mesh(t.telo, t.mat || TELO), kr = K && K.P.map((p, i) => diel(K.od + K.P.slice(0, i).reduce((c, x) => c + x.n, 0), p.n)); G.add(q, ...(kr || [])); for (const m of G.children) m.castShadow = m.receiveShadow = true; if (t.nal) G.add(t.nal.clone()); let nk = null; if (t.naklad) { const g = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'color']) g.setAttribute(a, t.naklad.attributes[a]); nk = new THREE.Mesh(g, TELO); nk.castShadow = nk.receiveShadow = true; nk.userData.d = t.naklad.userData; nk.visible = !kr || K.typ === 'klapky' || !!K.volny; G.add(nk); } if (t.sklo) { const k = new THREE.Mesh(t.sklo, SKLA); k.renderOrder = 3; G.add(k); } const zbr = t.m.zbran && t.m.zbran(); if (zbr) G.add(zbr.G); for (const [[g, m], s, y, zz, xx = 1.362] of t.napis) { const n = new THREE.Mesh(g, m); n.position.set(s * xx, y, zz); n.rotation.y = s * Math.PI / 2; ((K && ((K.typ === 'klapky' && !K.tok) || K.napisy) && kr.find((m, i) => (K.P[i].s === s || K.P[i].oba) && Math.abs(K.P[i].z - zz) < (K.napisy ? K.krok / 2 : 2.6))) || G).add(n); } const B = t.m.podv ? [t.m.podv(), t.m.podv()] : t.m.naprava ? [naprava(), naprava()] : [podvozok(), podvozok()], v = { t, z, G, B, nk, kr, zbr, sirka: t.m.sirka, otv: 0, nal: 1, dv: [], seats: [], n: 0, D: D + z.len / 2, vnut: [] }; v.nar = new THREE.Vector4(); v.narM = [q]; if (t.deli) this.zalom(v, q, diel); if (t.m.stred) G.add(v.M = t.m.podv()); if (t.m.clanky) { v.os = [1, -1].map((e) => { const o = t.m.vnutorne(); o.position.z = e * t.m.clanky; return o; }); G.add(...v.os); } this.scene.add(G, ...B); D += z.len; return v; }
      const G = new THREE.Group(), C = this.spolu && LUDIA[t.m.zaklad || id]; let L, seats, hum, lozka; if (C) ({ L, seats, hum, lozka } = C); else { const r = nahoda(100 + i * 17), ob = nab && (nab.nic || i === nab.prazdny) ? 0 : plny && !t.m.jedia && !t.lezia.length ? Math.min(0.96, t.m.obsad * 1.65) : t.m.obsad; L = new Ludia(50 + i * 31); seats = t.S.map((q) => ({ ...q, plne: r() < ob }));
      for (const q of seats) if (q.plne) L.sedi(q.x, q.y ?? F, q.z, q.ry, t.m.jedia ? (r() < 0.7 ? 'je' : 'kava') : null); lozka = []; for (const [x, y, z] of t.lezia) if (r() < t.m.lozka) L.lezi(x, y, z); else lozka.push({ x, y, z }); for (const [x, z, ry, o] of t.stoja) L.stoji(x, F, z, ry, o); hum = L.build(); if (this.spolu) LUDIA[t.m.zaklad || id] = { L: { n: L.n, od: L.od, vz: L.vz }, seats, hum, lozka }; }
      const telo = new THREE.Mesh(t.telo, t.mat || (t.dvv ? TELOD : TELO)), sklo = new THREE.Mesh(t.sklo, SKLO), vn = new THREE.Mesh(t.vz, LM), lu = new THREE.Mesh(hum, HM), sv = new THREE.Mesh(t.sv, t.svm || SV); telo.castShadow = telo.receiveShadow = vn.castShadow = vn.receiveShadow = lu.receiveShadow = true; sklo.renderOrder = 3; let otv = null; if (t.otvory) { otv = new THREE.Mesh(t.otvory, TMA); otv.visible = false; G.add(otv); } G.add(telo, sklo, vn, lu, sv, oknaVozna(z.len)); if (t.nal) G.add(t.nal.clone()); const celo = t.m.celo && t.m.celo(); if (celo) { G.add(celo.g); if (celo.lampy) ziaraKonca(celo.lampy.red); } for (const [[g, m], s, y, z, xx] of t.napis) { const q = new THREE.Mesh(g, m); q.position.set(s * (xx || 1.418), y, xx ? z : z + Math.sign(z) * predlz(t.m.roz ? t.m.roz.len : ROZ.len)); q.rotation.y = s * Math.PI / 2; G.add(q); }
      const B = t.m.podv ? [t.m.podv(), t.m.podv()] : [podvozok(), podvozok()]; this.scene.add(G, ...B); const I = new THREE.Group(), dv = []; const luI = new THREE.Mesh(hum, HM), luH = new THREE.Mesh(PRAZDNA, HM); luH.visible = false; I.add(new THREE.Mesh(t.vn, LV), luI, luH, new THREE.Mesh(t.sv, t.svm || SV)); if (t.vd) I.add(new THREE.Mesh(t.vd, LVD)); // to isté pre pohľad zvnútra
      const pr = predlz(z.len); for (const e of t.m.bezPrechodu ? [] : t.m.bezMecha ? [-1] : [-1, 1]) { const [a, c] = t.m.zad[e < 0 ? 0 : 1]; for (const [x, w, z, posun, typD] of [[0, 0.84, e * (11.935 + pr), 0.8, 1], ...(t.m.priecky ? t.m.priecky.flatMap((q) => (Array.isArray(q) ? (q[2] * e > 0 ? [[...q, 0]] : []) : [[0, 0.84, e * q, 0.8, 0]])) /* číslo = na oboch koncoch, [x, šírka, z, posun] = len tam */ : [[(a + c) / 2, +(c - a).toFixed(2), e * (10.6 + pr), -Math.min(c - a - 0.05, 0.86), 0]])]) { const k = new THREE.Group(), g = new THREE.Mesh(SG, LSK); g.scale.x = w - 0.24; g.position.y = F + 1.35; g.renderOrder = 4; k.add(new THREE.Mesh(kr(w), LV), g); k.position.set(x, 0, z); I.add(k); dv.push({ k, x, z, posun, prechod: typD, o: 0, chce: 0 }); } }
      if (t.m.celne) for (const e of [-1, 1]) { const { g, sklo: [w, h, y] } = (t.celne ||= t.m.celne.kridlo()), k = new THREE.Group(), q = new THREE.Mesh(SG, LSK), z = e * t.m.celne.z; q.scale.set(w, h / 1.02, 1); q.position.y = y; q.renderOrder = 4; k.add(new THREE.Mesh(g, LM), q); k.position.set(0, 0, z); I.add(k); dv.push({ k, x: 0, z, posun: t.m.celne.posun, prechod: 1, celne: 1, o: 0, chce: 0 }); }
      for (const q of t.m.wc || kabinky(t.m.zadWC || t.m.zad, pr)) { const k = new THREE.Mesh(DWC || (DWC = dvereWC()), LV); k.position.set(q.x - q.s * 0.02, 0, q.z + 0.31); I.add(k); dv.push({ k, ...q, wc: 1, o: 0, chce: 0, tl: -9 }); }
      const v = { t, z, G, B, I, dv, dvT: telo, lu, vn, luI, luH, nar: new THREE.Vector4(), narM: [telo], narR: 1, hum, seats, lozka, plny, n: L.n, od: this.spolu ? null : L.od, odL: L.od, vzL: L.vz, sedia: seats.filter((s) => s.plne), D: D + z.len / 2, vnut: [vn, lu, sv], sklo, otvo: otv, ...(celo && { lampy: celo.lampy, stier: celo.stier }), ...(t.m.F && { F: t.m.F, sirka: t.m.sirka }), ...((pr || t.m.dvere) && { dvere: t.m.dvere || [-11.2 - pr, 11.2 + pr] }) }; if (t.dvv && t.dvv.some((q) => q.pl)) { const K = new THREE.Group(); G.add(K); v.plG = plosiny(K, t.dvv, LM); v.vnut.push(K); } D += z.len; return v; });
    this.prepocitaj(); this.car = 0; Object.assign(this.con, { car: 1, z: -6, dir: 1, pauza: 0 }); this.detail(this.det);
  }
  /** odtiahnutý rušeň je v súprave ako vozeň, typ R + číslo radu */
  /** vezie súprava ľudí? prvý vozeň za rušňom je osobný */
  static ludia(ids) { const m = ids && VAGONY[ids[0]]; return !!m && !m.nakl && !Vlak.jeRusen(ids[0]) && !jePancier(ids[0]); }
  static jeRusen(id) { return /^R\d/.test(id); }
  /** nastaví hra: je teraz dopravná špička? */
  static spicka() { return false; }
  /** misia s fanúšikmi (src/fanusikovia-ulohy.js): { kg = o koľko je plný vozeň ťažší, nic = všetky prázdne, prazdny = poradie prázdneho vozňa } alebo null */
  static nabite = null;
  /** nastaví hra: číslo radu → postavený rušeň aj s údajmi */
  static rusen() { return null; }
  vlecRusen(id) {
    const L = Vlak.rusen(id.slice(1).toLowerCase()), s = L.spec, G = new THREE.Group(), dva = s.diely > 1 && L.par, ps = posunDielu(s); for (const o of [L.body, L.head]) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); G.add(o); } if (L.lamps) for (const l of L.lamps) l.white.visible = l.red.visible = false; if (L.halo) { bezHala(L.halo); for (const o of [...L.halo.S, ...L.halo.D]) o.removeFromParent(); } if (L.lamps) ziaraKonca(L.lamps[1].red); let B = L.bogies;
    if (dva) { const p = L.par; p.body.position.set(0, 0, ps / 2); p.body.rotation.set(0, 0, 0); for (const o of [L.body, L.head]) o.position.z = -ps / 2; G.add(p.body); const b = p.bogies || []; if (b.length === 2) { for (const [q, z] of [[L.bogies[1], -ps / 2 + s.bogie], [b[0], ps / 2 - s.bogie]]) { q.position.set(0, 0, z); q.rotation.set(0, 0, 0); G.add(q); } B = [L.bogies[0], b[1]]; } stredne(L).forEach((m, j) => { const z = stredZ(L, s, j) - ps / 2; [m.body, ...m.bogies].forEach((q, i) => { q.position.set(0, 0, z + (i ? (i > 1 ? m.e : -m.e) : 0)); q.rotation.set(0, 0, 0); G.add(q); }); }); }
    this.scene.add(G, ...B); return { zb: L.zberac, ...(L.lamps && { zad: L.lamps[1].red }), t: { get kresba() { return L.kresba; }, m: { id, nazov: 'Rušeň ' + id.slice(1), napis: ['', ''], nakl: true } }, z: dva && B !== L.bogies ? { len: s.len + ps, bogie: ps / 2 + s.bogie, mass: s.mass, bv: s.bv } : { len: s.len, bogie: s.bogie, mass: s.mass, bv: s.bv }, G, B, dv: [], seats: [], n: 0, D: 0, vnut: [] };
  }
  /** kĺbový vozeň: všetko sa rozdelí do dvoch skupín, H[0] = zadná polovica (+z), H[1] = predná; každá sa natočí podľa svojich kolies. Trojica vozňov (deli je pole) má aj H[2] = prostredný, siaha do vzdialenosti m.troj od stredu */
  zalom(v, q, diel) {
    const { G, t, nk, kr } = v, K = t.kryty, tri = Array.isArray(t.deli), H = v.H = [new THREE.Group(), new THREE.Group(), ...(tri ? [new THREE.Group()] : [])], d = t.deli, vse = K ? K.od : t.telo.attributes.position.count, kam = (z) => H[tri && Math.abs(z) < t.m.troj ? 2 : z > 0 ? 0 : 1], N = G.children.filter((o) => o !== q && o !== nk && !(kr || []).includes(o)); G.remove(q);
    (tri ? [diel(0, d[0]), diel(d[1], vse - d[1]), diel(d[0], d[1] - d[0])] : [diel(0, d), diel(d, vse - d)]).forEach((m, i) => { m.castShadow = m.receiveShadow = true; H[i].add(m); if (i < 2) v.narM[i] = m; }); (kr || []).forEach((m, i) => kam(K.P[i].z).add(m));
    for (const o of N) { if (!o.position.z) continue; const i = kr ? K.P.findIndex((p) => p.s * o.position.x > 0 && Math.abs(p.z - o.position.z) < K.krok / 2) : -1; (i < 0 ? kam(o.position.z) : kr[i]).add(o); } // nápis na stene sa posúva s ňou
    if (nk) { const g = new THREE.BufferGeometry(); for (const a in nk.geometry.attributes) g.setAttribute(a, nk.geometry.attributes[a]); const n2 = v.nk2 = new THREE.Mesh(g, nk.material); n2.castShadow = n2.receiveShadow = true; H[0].add(nk); H[1].add(n2); if (tri) { const h = new THREE.BufferGeometry(); for (const a in nk.geometry.attributes) h.setAttribute(a, nk.geometry.attributes[a]); v.nk3 = new THREE.Mesh(h, nk.material); v.nk3.castShadow = v.nk3.receiveShadow = true; H[2].add(v.nk3); } Vlak.druha(v, Infinity); } G.add(...H);
  }
  /** náklad kĺbového vozňa sú dve siete; n = koľko bodov nákladu sa kreslí spolu */
  static druha(w, n) { if (!w.nk2) return; const D = w.nk.userData.d, d = D.deli; if (w.nk3) { if (n !== undefined) { w.nk.geometry.setDrawRange(0, Math.min(n, d[0])); w.nk3.geometry.setDrawRange(d[0], Math.max(0, Math.min(n, d[1]) - d[0])); w.nk2.geometry.setDrawRange(d[1], Math.max(0, n - d[1])); } w.nk2.visible = w.nk3.visible = w.nk.visible; return; } if (n !== undefined && D.posch) { /* na oboch článkoch je horná a dolná plošina, plnia sa odpredu, najprv horná */ const p = D.posch, q = D.casti[0], c = Math.min(4 * p, Math.round(n / q)), f = (o) => (Math.max(0, Math.min(p, c - o)) + Math.max(0, Math.min(p, c - o - 2 * p))) * q; w.nk.geometry.setDrawRange(0, f(p)); w.nk2.geometry.setDrawRange(d, f(0)); } else if (n !== undefined) { w.nk.geometry.setDrawRange(0, Math.min(n, d)); w.nk2.geometry.setDrawRange(d, Math.max(0, n - d)); } w.nk2.visible = w.nk.visible; }
  /** rozloženie vozňov za rušňom, dĺžka, hmotnosť a brzdy podľa this.loko a this.voz */
  prepocitaj() {
    const loko = this.loko, V = this.voz, z = V[V.length - 1]; let D = loko.len / 2 + posunDielu(loko); for (const v of V) { v.D = D + v.z.len / 2; D += v.z.len; }
    this.len = D + loko.len / 2; this.L = z ? loko.bogie + z.D + z.z.bogie : 2 * loko.bogie + posunDielu(loko); this.odvaz(); this.spocitaj(); V.forEach((v, i) => { if (v.lampy) { v.lampy.white.visible = false; v.lampy.red.visible = i === V.length - 1; } }); this.znackyKonca(z); if (this.con.car > this.osob || this.con.car < 1) Object.assign(this.con, { car: 1, z: -6 });
  }
  /** posledný vozeň nesie značky konca vlaku; riadiaci vozeň a vlečený rušeň majú vlastné svetlá */
  znackyKonca(z) {
    for (const v of this.voz) { if (v.zad) v.zad.visible = v === z; if (v.konc && v !== z) { v.konc.removeFromParent(); v.konc = null; } } if (!z || z.konc || z.zad || z.lampy || !z.G || z.t.m.id === undefined || !z.t.telo) return;
    z.konc = koniecVlaku(z.t.m.id, z.t.telo, z.z.len, !!z.t.m.nakl); (z.H ? z.H[0] : z.G).add(z.konc);
  }
  /** hmotnosť a brzdná sila celého vlaku podľa nákladu */
  odvaz() { const loko = this.loko, V = this.voz.map(vaha); this.mass = V.reduce((a, q) => a + q.mass, loko.mass || 0); this.brake = V.reduce((a, q) => a + silaBrzdy(q), silaBrzdy(loko)); const N = this.spolu ? null : Vlak.nabite; if (N && N.kg) this.mass += N.kg * this.voz.filter((w, i) => w.t && !w.t.m.nakl && i !== N.prazdny).length; /* plný vlak brzdí rovnakou silou, preto dlhšie */ this.vNal = (this.vNal || 0) + 1; }
  /** naloží jeden vozeň na k = 0 až 1: sypký náklad stúpa, kusy pribúdajú po jednom od zadného konca; vykl = kus zmizne, len čo ho bager uchopí */
  static nalozVoz(w, k, vykl) { if (!w.t.m.tara) return; w.nal = k; const n = w.nk; if (!n) return; const d = n.userData.d; if (d.casti) { const N = d.casti.length, c = N > 12 ? Math.round(k * N) : vykl ? Math.max(0, Math.ceil(k * N - 0.94)) : Math.min(N, Math.floor(k * N + 0.4)); w.nc = c; n.visible = c > 0 && (!w.kr || w.t.kryty.volny || w.otv > 0); n.geometry.setDrawRange(0, c ? d.casti[c - 1] : 0); Vlak.druha(w, c ? d.casti[c - 1] : 0); } else { n.visible = k > 0.02; n.scale.z = 1; n.position.z = 0; n.position.y = -(1 - k) * d.nh; if (d.uz) n.scale.x = n.scale.z = 1 - (1 - k) * d.uz; /* násypka sa dole zužuje */ } }
  /** posuvné kryty, dvere, bočné steny a plachta; o = null zatvorené alebo { s = strana ±1, z = miesto, kde sa nakladá }; dt = čas, 1e9 naraz. Náklad v zatvorenom vozni sa nekreslí */
  static kryt(w, o, dt) {
    if (!w.kr) return; if (w.t.kryty.typ === 'klapky') { Vlak.strecha(w, o ? 1 : 0, dt); return; } if (w.t.kryty.volny) return; const K = w.t.kryty, d = K.krok, h = (a, b, v) => a + Math.max(-v * dt, Math.min(v * dt, b - a)); w.otv = 0;
    if (K.typ === 'harmonika') { /* skladacia plachta: koncové rámy sa posunú k jednému čelu a stred sa medzi nimi zloží */ const [A, B, m] = w.kr, vz = !!o && o.z > 1; A.position.z = h(A.position.z, vz ? -K.posun : 0, K.rych || 2.4); B.position.z = h(B.position.z, o && !vz ? K.posun : 0, K.rych || 2.4); m.scale.z = 1 + (A.position.z - B.position.z) / 2 / K.vnu; m.position.z = (A.position.z + B.position.z) / 2; w.otv = Math.max(-A.position.z, B.position.z); }
    else w.kr.forEach((m, i) => { const q = K.P[i], p = m.position; if (K.typ === 'plachta') { const t = o ? 0.46 : 1; m.scale.z = h(m.scale.z, t, 0.5); if (o) m.userData.k = o.z > 0 ? -1 : 1; p.z = (m.userData.k || 1) * K.l / 2 * (1 - m.scale.z); w.otv = Math.max(w.otv, 1 - m.scale.z); return; }
      let c = 0; if (o) { if (q.s === o.s) c = K.typ === 'dvere' ? q.k * d : Math.abs(q.z - o.z) < d / 2 ? (q.sm ?? (o.z > 0 ? -1 : 1)) * d : 0; } p.z = h(p.z, c, 2.6); w.otv = Math.max(w.otv, Math.abs(p.z)); }); if (w.nk) { w.nk.visible = w.otv > 0.02 && (w.nc ?? 1) > 0; Vlak.druha(w); }
  }
  /** bočné klapky výsypného vozňa otvorené na k = 0 až 1, otáčajú sa okolo horného závesu */
  static klapky(w, k, dt) { const K = w.t.kryty, a = w.otv + Math.max(-0.45 * dt, Math.min(0.7 * dt, k - w.otv)); if (a === w.otv) return; w.otv = a; w.kr.forEach((m, i) => { const q = K.P[i]; if (q.str) return; const r = q.s * a * K.krok, c = Math.cos(r), s = Math.sin(r); m.rotation.z = r; m.position.set(q.X - q.X * c + q.Y * s, q.Y - q.X * s - q.Y * c, 0); }); }
  /** odklápacia strecha výsypného vozňa otvorená na k = 0 až 1, otáča sa okolo pántu na boku */
  static strecha(w, k, dt) { const K = w.t.kryty; if (!K || !K.P.some((q) => q.str)) return; const o = w.str || 0, a = o + Math.max(-0.35 * dt, Math.min(0.35 * dt, k - o)); if (a === o) return; w.str = a; K.P.forEach((q, i) => { if (!q.str) return; const m = w.kr[i], r = q.str * a * a * (3 - 2 * a), c = Math.cos(r), s = Math.sin(r); m.rotation.z = r; m.position.set(q.X - q.X * c + q.Y * s, q.Y - q.X * s - q.Y * c, 0); }); }
  /** vozne, ktoré vozia náklad */
  get nakladne() { return this.voz.filter((w) => w.t.m.tara); }
  /** naložený podiel celého vlaku 0 až 1 */
  get uroven() { const N = this.nakladne; return N.length ? N.reduce((a, w) => a + w.nal, 0) / N.length : 0; }
  /** nakladá alebo vykladá; k = podiel celého vlaku, sek = počet strojov, každý má svoj úsek a plní ho odzadu (náklad je vždy v zadnej časti úseku) */
  naloz(k, vykl, sek = 1, cast = -1) { /* cast = pracuje sa len na tejto časti vlaku, predné sú už hotové */ const N = this.nakladne, n = N.length; if (!n) return; let zm = 0; if (N.every((w) => w.t.m.autovoz)) { /* autá idú od zadného konca až dopredu, najprv hore, potom dole */ N.forEach((w, i) => { const m = n * 6, h = Math.max(0, Math.min(6, k * 2 * m - i * 6)), d = Math.max(0, Math.min(6, k * 2 * m - m - i * 6)), q = (h + d) / 12, p = vykl ? Math.min(w.nal, q) : q; if (Math.abs(p - w.nal) > 0.004 || (p !== w.nal && p % 1 === 0)) { Vlak.nalozVoz(w, p, vykl); zm = 1; } }); if (zm) this.odvaz(); return; } for (let j = 0; j < sek; j++) { const a = Math.round(j * n / sek), b = Math.round((j + 1) * n / sek); for (let i = a; i < b; i++) { const w = N[i], kc = cast < 0 || j === cast ? k : (j < cast) === !vykl ? 1 : 0, q = Math.max(0, Math.min(1, kc * (b - a) - (b - 1 - i))), p = Math.round((vykl ? Math.min(w.nal, q) : q) * 100) / 100; if (p !== w.nal) { Vlak.nalozVoz(w, p, vykl); zm = 1; } } } if (zm) this.odvaz(); }
  /** náklad v tonách: [veziem, najviac] */
  get tony() { return this.nakladne.reduce((a, w) => { const c = (w.z.mass - w.t.m.tara) / 1000; return [a[0] + c * w.nal, a[1] + c]; }, [0, 0]); }
  /** zápis nákladu: číslica 0 až 9 za každé vozidlo, plný vlak je prázdny reťazec */
  get nl() { const s = this.voz.map((w) => Math.round((w.nal ?? 1) * 9)).join(''); return /[0-8]/.test(s) ? s : ''; }
  set nl(s) { s = typeof s === 'string' ? s : ''; if (s === this.nl) return; this.voz.forEach((w, i) => Vlak.nalozVoz(w, s[i] === undefined ? 1 : +s[i] / 9)); this.odvaz(); }
  /** riadiaci vozeň na konci vlaku, z ktorého sa dá vlak viesť, alebo null */
  get riadiaci() { const w = this.voz[this.voz.length - 1]; return w && w.t.m.riadiaci ? w : null; }
  /** koľko vozňov za rušňom sa dá prejsť pešo */
  spocitaj() { let n = 0; while (this.voz[n] && !this.voz[n].t.m.nakl) n++; this.osob = n; }
  /** na koľko metrov od kamery vidno vnútro vozňov (0 = nikdy); ďalej majú okná nepriehľadné sklo */
  detail(m) { this.det = m === true ? 190 : m || 0; for (const v of this.voz) if (v.sklo) { v.sklo.material = this.det ? SKLO : TMA; if (v.otvo) v.otvo.visible = !this.det; } }
  dnuVidno(w, p, i) { const d = Math.hypot(w.G.position.x - p.x, w.G.position.y - p.y, w.G.position.z - p.z), n = this.det > 0 && d < this.det, vz = n && !(this.znutra && performance.now() - this.tV > 2500 && Math.abs(i + 1 - this.car) < 2); /* hráč vnútri vidí tieto vozne z druhej scény, dvakrát sa nekreslia; prvé chvíle ešte áno, kým karta pripraví vnútro */ for (const m of w.vnut) m.visible = vz;
    if (w.lu && vz) { const g = d > BLIZ + (w.lu.geometry === w.hum ? 3 : 0) ? hrubaS(w.hum, w.odL) || w.hum : w.hum; if (w.lu.geometry !== g) w.lu.geometry = g; w.vn.castShadow = d < 70; }
    if (w.sklo && w.sklo.material !== (n ? SKLO : TMA)) w.sklo.material = n ? SKLO : TMA; if (w.otvo) w.otvo.visible = !n; }
  get ludi() { return this.voz.reduce((a, v) => a + v.n, (this.loko && this.loko.osob && this.loko.osob.ludi) || 0); }
  /** vezie tento vlak cestujúcich? motorový vozeň ich má priamo v riadenom vozidle (spec.osob) */
  get vezie() { if (Vlak.nabite && Vlak.nabite.nic) return false; return this.voz.some((w, i) => i < this.osob && !jePancier(w.t.m.id)) || !!(this.loko && this.loko.osob); }
  /** vozidlá s dverami pre cestujúcich: { G, dv } a pri motorovom vozni aj { dvere: polohy z, sirka, F }; this.telo = karoséria riadeného vozidla */
  prevoz() { const o = this.loko && this.loko.osob, V = this.voz.filter((w) => !w.t.m.nakl); if (!o || !this.telo) return V; const p = this.telo.userData.par, D = (f) => ({ ...o, dvere: o.dvere.map((z) => z * f) }); /* jednotka z dvoch polovíc má dvere v oboch */ const [d1, d2] = p && p.dv ? (p.f > 0 ? [p.dv[0], p.dv[1]] : [p.dv[1], p.dv[0]]) : []; /* koncové vozne s rôznou polohou dverí */ return p ? [{ G: this.telo, ...D(p.f), ...(d1 && { dvere: d1 }) }, ...[p.stred || []].flat().map((m) => ({ G: m.body, ...o, dvere: m.dvere })), { G: p.body, ...D(-p.f), ...(d2 && { dvere: d2 }) }, ...V] : [{ G: this.telo, ...o }, ...V]; }

  // --- pohyb: P = hrany od konca vlaku po čelo, d = smer hrany vzhľadom na vlak
  place(mid, celo) {
    this.H = { ...mid }; this.T = { ...mid }; this.P = [{ e: mid.e, d: mid.d }]; let k = this.L; if (!celo) k -= this.vpred(k / 2); k -= this.vzad(k); if (k > 0.01) this.vpred(k);
  }
  /** presná poloha podľa hlásenia iného hráča */
  zPolohy(d) { this.P = d.P.map(([e, q]) => ({ e, d: q })); this.H = { e: d.e, s: Math.min(d.s, this.net.edges[d.e].len), d: d.d }; let j = this.P.length - 1; while (j >= 0 && (this.P[j].e !== d.e || this.P[j].d !== d.d)) j--; if (j < 0) this.P = [{ e: d.e, d: d.d }]; else this.P.length = j + 1; this.T = this.at(this.L); }
  /** ľudia a interiér sa kreslia len blízko kamery */
  blizko(cam) { this.voz.forEach((w, i) => this.dnuVidno(w, cam.position, i)); }
  vpred(d, hit) { return Math.abs(this.net.move(this.H, d, hit, (l) => this.P.push({ e: l.e, d: l.d }))); }
  vzad(d, hit) { return Math.abs(this.net.move(this.T, -d, hit, (l) => this.P.unshift({ e: l.e, d: l.d }))); }
  /** posun celej súpravy; ds v smere osi vlaku */
  move(ds, hit) {
    const g = ds > 0 ? this.vpred(ds, hit) : this.vzad(-ds, hit), P = this.P;
    if (ds > 0) { this.T = this.at(this.L); while (P.length > 1 && P[0] !== this.T.p) P.shift(); } else { this.H = this.od(this.L); while (P.length > 1 && P[P.length - 1] !== this.H.p) P.pop(); }
    return g;
  }
  /** poloha D metrov za prvým podvozkom rušňa */
  at(D) { const P = this.P; let i = P.length - 1, s = this.H.s; for (;;) { const p = P[i], E = this.net.edges[p.e], m = p.d > 0 ? s : E.len - s; if (D <= m || !i) return { e: p.e, d: p.d, s: Math.max(0, Math.min(E.len, s - p.d * D)), p }; D -= m; i--; const q = P[i], O = this.net.edges[q.e]; s = q.d > 0 ? O.len : 0; } }
  od(D) { const P = this.P; let i = 0, s = this.T.s; for (;;) { const p = P[i], E = this.net.edges[p.e], m = p.d > 0 ? E.len - s : s; if (D <= m || i === P.length - 1) return { e: p.e, d: p.d, s: Math.max(0, Math.min(E.len, s + p.d * D)), p }; D -= m; i++; const q = P[i]; s = q.d > 0 ? 0 : this.net.edges[q.e].len; } }
  /** rušeň obehne súpravu: čelo a koniec sa vymenia */
  obeh() { this.ids = null; const o = (l) => ({ e: l.e, s: l.s, d: -l.d }), h = this.H; this.H = o(this.T); this.T = o(h); this.P = this.P.reverse().map((p) => ({ e: p.e, d: -p.d })); const cel = this.riadiaci; /* riadiaci vozeň ostáva na konci vlaku, inak by bol kabínou k rušňu */ if (!cel) { this.voz.reverse(); this.znackyKonca(this.voz[this.voz.length - 1]); } { let q = this.loko.len / 2 + posunDielu(this.loko); for (const v of this.voz) { v.D = q + v.z.len / 2; q += v.z.len; } } this.spocitaj(); const n0 = this.voz.length; if (!cel) { if (this.car) this.car = this.voz.length + 1 - this.car; this.con.car = n0 + 1 - this.con.car; } if (this.con.car > this.osob || this.con.car < 1) Object.assign(this.con, { car: 1, z: -6 }); }
  /** čelo v danom smere osi vlaku a presah vozidla za podvozok */
  celo(s) { return s > 0 || !this.voz.length ? { l: s > 0 ? this.H : this.T, over: this.loko.len / 2 - this.loko.bogie } : { l: this.T, over: this.voz[this.voz.length - 1].z.len / 2 - this.voz[this.voz.length - 1].z.bogie }; }

  pose(dist, wheel, v) {
    const a = {}, b = {}, k = Math.min(1, Math.abs(v) / 30); this.sklon = 0; const T = this.telo, w0 = this.voz[0];
    if (T) { T.userData.vz = w0 ? ((w0.G.position.x - T.position.x) * Math.sin(T.rotation.y) + (w0.G.position.z - T.position.z) * Math.cos(T.rotation.y) > 0 ? 1 : -1) : 0; const r = this.riadiaci; T.userData.tlaci = !!(r && r.lampy && r.lampy.white.visible); } // na ktorom konci rušňa sú vozne (svetla.js)
    for (const [i, w] of this.voz.entries()) { const L = [this.at(this.loko.bogie + w.D - w.z.bogie), this.at(this.loko.bogie + w.D + w.z.bogie)]; [a, b].forEach((p, j) => { const l = L[j]; this.net.at(l.e, l.s, p); p.y = this.net.y(l.e, l.s); w.B[j].position.set(p.x, p.y, p.z); w.B[j].rotation.order = 'YXZ'; });
      const p = Math.atan2(a.y - b.y, 2 * w.z.bogie), G = w.G; w.lim = this.net.limit(L[1].e, L[1].s); this.sklon += p; w.B.forEach((B, j) => { const q = j ? b : a, d = L[j].d; B.rotation.set(p, Math.atan2(-q.tx * d, -q.tz * d), 0); for (const o of B.userData.wheels) o.rotation.x = -wheel * this.loko.wheel / ROZ.wheel; });
      G.position.set((a.x + b.x) / 2, (a.y + b.y) / 2 + Math.sin(dist * 0.7 + i) * 0.005 * k, (a.z + b.z) / 2); G.rotation.order = 'YXZ'; G.rotation.set(p, Math.atan2(-(a.x - b.x), -(a.z - b.z)), Math.sin(dist * 0.27 + i * 1.3) * 0.0035 * k);
      if (w.M) { // spoločný stredný podvozok: články sa stretnú nad ním
        const c = {}, l = this.at(this.loko.bogie + w.D), C = Math.cos(G.rotation.y), Q = Math.sin(G.rotation.y), B = w.z.bogie; this.net.at(l.e, l.s, c); const X = c.x - (a.x + b.x) / 2, Z = c.z - (a.z + b.z) / 2, x = X * C - Z * Q, y = this.net.y(l.e, l.s) - (a.y + b.y) / 2;
        w.M.position.set(x, y, 0); w.M.rotation.y = Math.atan2(-c.tx * l.d, -c.tz * l.d) - G.rotation.y; for (const o of w.M.userData.wheels) o.rotation.x = -wheel * this.loko.wheel / ROZ.wheel; if (w.H[2]) { w.H[2].position.set(x, y, 0); w.H[2].rotation.y = w.M.rotation.y; this.zlom(w); } else w.H.forEach((h, j) => { const e = j ? -1 : 1; h.position.set(x, y, 0); h.rotation.set(e * Math.atan(y / B), -e * Math.atan(x / B), 0); });
      } else if (w.os) { const q = {}; Vlak.clanky(w, (z) => { const l = this.at(this.loko.bogie + w.D + z); this.net.at(l.e, l.s, q); return { x: q.x, y: this.net.y(l.e, l.s), z: q.z, ry: Math.atan2(-q.tx * l.d, -q.tz * l.d) }; }); for (const o of w.os) o.userData.wheels[0].rotation.x = -wheel * this.loko.wheel / (w.t.m.kolo || 0.365);
      } else if (w.H) this.zlom(w); }
    this.narazniky();
  }
  /** stred čela vozňa vo svete: e = 1 zadný koniec, -1 predný; ry = smer článku */
  static cielo(w, e, o) { const G = w.G, l = e * w.z.len / 2, h = w.H && w.H[e > 0 ? 0 : 1], a = h ? h.rotation.y : 0, x = h ? h.position.x + Math.sin(a) * l : 0, z = h ? h.position.z + Math.cos(a) * l : l, r = G.rotation.y, C = Math.cos(r), S = Math.sin(r); o.x = G.position.x + x * C + z * S; o.z = G.position.z - x * S + z * C; o.ry = r + a; return o; }
  /** susedné vozne a rušeň sa v oblúku opierajú vnútornými nárazníkmi, každý sa stlačí o polovicu */
  narazniky() {
    const V = this.voz, oko = Vlak.oko; if (!oko || !V.length) return; for (const w of V) if (w.nar) w.nar.set(0, 0, 0, 0);
    const daleko = (p) => Math.abs(p.x - oko.x) + Math.abs(p.z - oko.z) > 180, L = this.lokoKoniec(V[0]);
    for (let i = L ? -1 : 0; i + 1 < V.length; i++) { const A = i < 0 ? L : V[i], B = V[i + 1]; if (!A.nar || !B.nar || daleko(A.G.position)) continue; const a = i < 0 ? L.celo(KA) : Vlak.cielo(A, 1, KA), b = Vlak.cielo(B, -1, KB), Sa = Math.sin(a.ry), Ca = Math.cos(a.ry), Cb = Math.cos(b.ry), Sb = Math.sin(b.ry);
      for (const s of [1, -1]) { const dx = b.x + s * 0.875 * Cb - a.x - s * 0.875 * Ca, dz = b.z - s * 0.875 * Sb - a.z + s * 0.875 * Sa, q = Math.max(0, Math.min(0.12, (-(dx * Sa + dz * Ca) - (i < 0 ? L.vola : 0)) / 2)); if (s > 0) B.nar.z = q; else B.nar.w = q; if (i < 0) L.nar.setComponent(L.e > 0 ? (s > 0 ? 0 : 1) : (s > 0 ? 3 : 2), q); /* pri obrátenom rušni sú strany naopak */ else if (s > 0) A.nar.x = q; else A.nar.y = q; } }
    for (const w of L ? [L, ...V] : V) if (w.nar) { const n = w.nar, on = Math.max(n.x, n.y, n.z, n.w) > 0.012; if (w.narR) { for (const m of w.narM) rohy(m, on ? n : null, w.z.len / 2); continue; } if (on === !!w.narOn) continue; w.narOn = on; const [m0] = w.narM; if (on && !w.narT) { w.narT0 = m0.material; w.narT = pruzne(m0.material, n, w.z.len / 2); } for (const m of w.narM) m.material = on ? w.narT : w.narT0; }
  }
  /** koniec rušňa (pri dvojdielnom druhého dielu), ku ktorému je pripojený prvý vozeň */
  lokoKoniec(w) {
    const s = this.loko, T = this.telo; if (!T || !s || !s.len || !w.nar) return null; /* poloha konca sa počíta z koľaje, karoséria sa pri vlastnom vlaku stavia až neskôr */
    const D = posunDielu(s), a = this.at(D), b = this.at(D + 2 * s.bogie), k = this.lokK || (this.lokK = {}); this.net.at(a.e, a.s, KA); this.net.at(b.e, b.s, KB); const mx = (KA.x + KB.x) / 2, mz = (KA.z + KB.z) / 2, h = s.len / 2; k.ry = Math.atan2(KB.x - KA.x, KB.z - KA.z); k.x = mx + Math.sin(k.ry) * h; k.z = mz + Math.cos(k.ry) * h;
    const P = T.userData.druhy || (T.userData.par && T.userData.par.body), od = (o) => Math.hypot(o.position.x - mx, o.position.z - mz), G = P && od(P) < od(T) ? P : T, pol = G.children.find((c) => c.isGroup); let L = this.lokN;
    if (!L || L.G !== G || L.pol !== pol) { if (L) for (const m of L.narM) rohy(m, null); const M = [], hl = (o, r) => { for (const m of o.children) { if (m.isLOD || m.userData.roh || m.userData.nalepka || m.position.lengthSq() > 1e-6) continue; const q = Math.cos(m.rotation.y); if (Math.abs(q) < 0.99) continue; const f = q < 0 ? !r : r; if (m.isMesh && m.geometry.attributes.color) { m.userData.narOb = f; M.push(m); } hl(m, f); } }; hl(G, false); L = this.lokN = { G, pol, z: { len: s.len }, nar: new THREE.Vector4(), narM: M, narR: 1, e: 1, vola: volaRohov(M, h), celo: (o) => Object.assign(o, k) }; }
    L.nar.set(0, 0, 0, 0); L.e = Math.cos(G.rotation.y - k.ry) >= 0 ? 1 : -1; return L;
  }
  /** krajné vozne nakrátko spojenej jednotky sa natočia podľa svojich dvojkolesí */
  zlom(w) { for (let j = 0; j < 2; j++) { const h = w.H[j], e = (j ? -1 : 1) * w.z.bogie, u = w.B[j ? 0 : 1].rotation.y - w.G.rotation.y; h.rotation.y = u; h.position.set(-e * Math.sin(u), 0, e * (1 - Math.cos(u))); } }

  /** vozeň z dvoch článkov s vlastnými nápravami: bod(z) = miesto na koľaji vo vzdialenosti z od stredu vozňa; vnútorné nápravy sadnú na koľaj a článok sa natočí podľa svojich dvoch náprav */
  static clanky(w, bod) {
    const p = w.G.position, r = w.G.rotation, C = Math.cos(r.y), Q = Math.sin(r.y), o = w.t.m.clanky;
    w.H.forEach((h, j) => { const e = j ? -1 : 1, a = bod(e * o), X = a.x - p.x, Z = a.z - p.z, x = X * C - Z * Q, z = X * Q + Z * C, y = a.y - p.y + z * Math.sin(r.x), dz = w.z.bogie - e * z, t = Math.atan2(-e * x, dz), f = Math.atan2(e * y, dz); w.os[j].position.set(x, y, z); w.os[j].rotation.y = a.ry - r.y; h.rotation.set(f, t, 0); h.position.set(x - e * o * Math.sin(t), y + e * o * Math.sin(f), z - e * o * Math.cos(t)); });
  }

  /** grafická karta si pripraví vnútro vozňov už v menu, aby štart nesekal */
  priprav(renderer, cam) { if (!this.osob) return; this.vstup(1); renderer.compile(this.sc, cam); this.vstup(0); }

  /** sprievodca chodí vlakom, pristavuje sa pri cestujúcich */
  update(dt, cam, noc, hrac) {
    Vlak.oko = cam.position; hrubiSklad(0.8);
    U.uCas.value += dt; { const j = (this.jasLamp ?? 1) * Vlak.prit; /* v noci je vo vozni prítmie, src/noc-vlaku.js */ U.uLit.value = (0.26 + noc * 0.42) * j; svetloVozna(j); } if (!this.osob) { for (const g of this.spr) if (g.parent) g.parent.remove(g); return; } const c = this.con, os = (v, z) => { const O = v.t.m.os; let i = 1; while (i < O.length - 1 && O[i][0] < z) i++; const k = Math.max(0, Math.min(1, (z - O[i - 1][0]) / (O[i][0] - O[i - 1][0]))); c.y = O[0].length > 2 ? O[i - 1][2] + (O[i][2] - O[i - 1][2]) * k : F; return O[i - 1][1] + (O[i][1] - O[i - 1][1]) * k; }; const jeSpr = sprievodcaVlaku(this, !!Vlak.hracSpr && Vlak.hracSpr(this), hrac, dt); let v = this.voz[c.car - 1]; const blizko = jeSpr && hrac && hrac.car === c.car && Math.abs((c.y ?? F) - (this.vys ?? F)) < 0.9 && Math.hypot(hrac.x - c.x, hrac.z - c.z) < 1.15;
    if (!jeSpr) { for (const g of this.spr) if (g.parent) g.parent.remove(g); } else if (blizko) { c.w += (0 - c.w) * Math.min(1, dt * 8); c.cil = Math.atan2(-(hrac.x - c.x), -(hrac.z - c.z)); }
    else if (c.pauza > 0) { c.pauza -= dt; c.w += (0 - c.w) * Math.min(1, dt * 6); c.cil = c.str; }
    else { c.w += (1 - c.w) * Math.min(1, dt * 6); c.z += c.dir * 0.75 * dt; c.krok += dt * 5.4; c.cil = c.dir > 0 ? Math.PI : 0; const x = os(v, c.z); c.cil += Math.atan2((x - c.x) * -1, 0.6) * c.dir * -0.4; c.x += (x - c.x) * Math.min(1, dt * 5); if (Math.abs(c.z) < 11 && (c.dalsi = (c.dalsi ?? 1) - dt) < 0) { // skontroluje lístok najbližšiemu cestujúcemu, po stanici chodí častejšie
      let s = null, m = 1.25; for (const q of v.seats) if (q.plne && (q.y === undefined || Math.abs(q.y - (c.y ?? F)) < 0.6)) { const e = Math.hypot(q.x - c.x, q.z - c.z); if (e < m) { m = e; s = q; } } c.dalsi = s ? 2.2 + Math.random() * (c.nove > 0 ? 2.5 : 8) : 0.3; if (s) { c.nove = (c.nove || 0) - 1; c.pauza = 2.6 + Math.random() * 1.6; c.listok = 1; c.str = Math.atan2(-(s.x - c.x), -(s.z - c.z)); } } if (Math.abs(c.z) > (c.dir < 0 && c.car === 1 || c.dir > 0 && c.car === this.osob ? (v.t.m.riadiaci ? 8.8 : v.z.len / 2 - 0.95) : v.z.len / 2)) { const n = c.car + c.dir; if (n < 1 || n > this.osob) { c.dir *= -1; c.z = Math.sign(c.z) * (Math.min(Math.abs(c.z), v.z.len / 2 - 1)); c.pauza = 4; c.str = c.dir > 0 ? Math.PI : 0; } else { c.car = n; v = this.voz[n - 1]; c.z = -c.dir * (v.z.len / 2 - 0.01); c.x = 0; } } }
    let d = c.cil - c.ry; while (d > Math.PI) d -= 6.283185; while (d < -Math.PI) d += 6.283185; c.ry += d * Math.min(1, dt * 7);
    if (!(c.pauza > 0)) c.listok = 0; if (blizko && this.oslovSpr && !c.osl) { c.osl = 1; this.oslovSpr(); } if (!blizko && hrac && (hrac.car !== c.car || Math.abs(hrac.z - c.z) > 4)) c.osl = 0;
    const [A, B] = this.spr; if (jeSpr) for (const g of [A, B]) { g.position.set(c.x, c.y ?? F, c.z); g.rotation.y = c.ry; g.userData.hyb(c.krok, c.w, U.uCas.value); if (c.listok && c.w < 0.3) { const r = g.userData.ruky, t = U.uCas.value; r[0].rotation.x = 1.15; r[1].rotation.x = 1.2 + Math.max(0, Math.sin(t * 5)) * 0.18; g.userData.hlava.rotation.set(-0.38, 0, 0); } } if (jeSpr && A.parent !== v.G) v.G.add(A); if (!jeSpr) { /* sprievodcu robí hráč */ } else if (this.car && Math.abs(this.car - c.car) < 2) { if (B.parent !== v.I) v.I.add(B); } else if (B.parent) B.parent.remove(B);
    this.dvere(dt, hrac);
    this.voz.forEach((w, i) => this.dnuVidno(w, cam.position, i)); if (this.car) for (const i of [this.car - 2, this.car]) { const w = this.voz[i], g = w && w.luH && hrubaS(w.hum, w.odL); if (!g) continue; const v = this.voz[this.car - 1], h = !!hrac && v.z.len / 2 - hrac.z * Math.sign(w.D - v.D) > 6; /* pri dverách ich už vidno zblízka */ w.luH.geometry = g; w.luH.visible = h; w.luI.visible = !h; } /* do susedných vozňov vidno len cez dvere */ A.visible = jeSpr && v.vnut[0].visible && !this.sprVonku; B.visible = !this.sprVonku;
  }

  /** sprievodca nastúpil dverami vozňa w pri z a začne kontrolovať lístky */
  sprNastupil(w, z) { const i = this.voz.indexOf(w); if (i < 0 || i >= this.osob) return; this.bezSpr = 0; Object.assign(this.con, { car: i + 1, z: Math.max(-w.z.len / 2 + 1.3, Math.min(w.z.len / 2 - 1.3, z)), x: 0, dir: i === 0 ? 1 : i === this.osob - 1 ? -1 : Math.random() < 0.5 ? -1 : 1, pauza: 0, nove: 14, dalsi: 1 }); }

  // --- prechod vlakom
  vstup(n) { for (const v of this.voz) if (v.luH) { v.luH.visible = false; v.luI.visible = true; } if (!this.car) this.tV = performance.now(); this.car = n; this.vys = null; this.koren.clear(); if (n) for (const i of [n - 1, n, n - 2]) if (this.voz[i] && this.voz[i].I) { const I = this.voz[i].I; I.position.set(0, 0, 0); I.quaternion.identity(); this.koren.add(I); this.kridla(this.voz[i]); } }
  /** vonkajšie dvere vo vnútri vozňa sa postavia, až keď do neho hráč vojde */
  kridla(v) { if (!v.t.dvv || v.dvK) return; v.dvK = v.t.dvd.jed ? kridlaJed(v.I, v.t.dvd, LM, v.t.dvd.ot) : kridlaVnutri(v.I, v.t.dvd, v.t.dvv, LM); if (v.vd) polozKridla(v.dvK, v.vd.o); if (v.plG) { v.plI = plosiny(v.I, v.t.dvv, LM); if (v.vd) polozPl(v.plI, v.vd.pl, v.vd.py); } }
  /** susedné vozne sa v pohľade zvnútra postavia tam, kde naozaj sú (aj v oblúku) */
  susedia() { const A = this.voz[this.car - 1].G, q = A.quaternion.clone().invert(); for (const i of [this.car - 2, this.car]) { const v = this.voz[i]; if (!v || !v.I) continue; v.I.position.copy(v.G.position).sub(A.position).applyQuaternion(q); v.I.quaternion.copy(q).multiply(v.G.quaternion); } }
  /** dvere sa otvoria samy, keď sa blíži hráč alebo sprievodca */
  dvere(dt, hrac) {
    const c = this.con; this.voz.slice(0, this.osob).forEach((v, i) => { const n = i + 1, hz = hrac ? hrac.z - this.medzi(hrac.car, n) : 1e9, cz = this.voz[c.car - 1] ? c.z - this.medzi(c.car, n) : 1e9; if (hrac && Math.abs(n - hrac.car) > 1 && Math.abs(n - c.car) > 1) return;
      for (const d of v.dv) if (d.wc) { // dvere WC otvorí ten, kto do nich vojde, a zatvoria sa za ním
        const u = hrac && hrac.car === n ? (d.x - hrac.x) * d.s : -9, vo = Math.abs(hz - d.z) < 0.35 && u > -0.16 && u < 0.24, chce = vo || performance.now() / 1000 - d.tl < 0.5 ? 1 : 0; if (chce !== d.chce) { d.chce = chce; if (this.zvuk) this.zvuk(chce, 0.7); } if (d.o !== chce) { d.o = Math.max(0, Math.min(1, d.o + (chce ? 2.6 : -1.7) * dt)); d.k.rotation.y = d.s * 1.5 * d.o * d.o * (3 - 2 * d.o); } }
      for (const d of v.dv) { if (d.wc) continue; const koniec = d.prechod && ((d.z < 0 && n === 1 && !hrac) || (d.z > 0 && n === this.osob) || (d.celne && !this.prejde(n, Math.sign(d.z)))), D = Math.abs(hz - d.z), E = Math.min(Math.abs(cz - d.z), ...(this.ludia && this.ludiaCar === n ? this.ludia.map((z) => Math.abs(z - d.z)) : [])), chce = !koniec && (D < (d.chce ? 1.7 : 1.35) || E < (d.chce ? 1.3 : 1.0)) ? 1 : 0;
        if (chce !== d.chce) { d.chce = chce; if (hrac && D < 9 && this.zvuk) this.zvuk(chce, (d.prechod ? 1 : 0.8) / (1 + D * 0.35)); } if (d.o !== chce) { d.o = Math.max(0, Math.min(1, d.o + (chce ? 2.1 : -1.5) * dt)); const e = d.o * d.o * (3 - 2 * d.o); d.k.position.x = d.x + d.posun * e; } } });
  }
  /** vzdialenosť stredov vozňov a → b (číslované od 1), každý môže mať inú dĺžku */
  medzi(a, b) { return this.voz[b - 1].D - this.voz[a - 1].D; }
  /** polovica dĺžky vozňa n: za ňou sa prechádza do susedného */
  pol(n) { return this.voz[n - 1].z.len / 2; }
  /** miesto pri nástupných dverách vozňa n */
  /** kde má vozeň n nástupné dvere, −z až +z */
  dvereZ(n) { const D = this.voz[n - 1].t.m.dvere; return D ? [...new Set(D)] : [-this.pred(n), this.pred(n)]; }
  pred(n) { const D = this.voz[n - 1].t.m.dvere; return D ? Math.abs(D[1]) : this.pol(n) - 1.15; }
  /** poloha po prechode z vozňa a do susedného b */
  prechod(a, b, z) { const s = Math.sign(z); return z - s * (this.pol(a) + this.pol(b)); }
  /** vedie z vozňa n na konci s (−1 predný, 1 zadný) mostík do ďalšieho osobného vozňa? */
  prejde(n, s) { const w = this.voz[n - 1 + s]; return n + s >= 1 && n + s <= this.osob && !!w.t.m.mostik; }
  can(x, z) {
    const v = this.voz[this.car - 1], a = Math.abs(z) - predlz(v.z.len); for (const d of v.dv) if (!d.wc && Math.abs(z - d.z) < 0.2 && d.o < 0.6) return false;
    for (const d of v.dv) if (d.wc && Math.abs(z - d.z) < 0.24) { const u = (d.x - x) * d.s; if (u > -0.3 && u <= -0.13) return true; if (u > -0.13 && u < d.h - 0.5) { if (u < 0.16) { d.tl = performance.now() / 1000; return Math.abs(z - d.z) < 0.2 && d.o > 0.6; } return true; } }
    if (Dvere.von(v, x, z, this.vys)) return true; // otvorenými dverami von
    if (v.t.m.mostik && Math.abs(z) > v.t.m.mostik && !this.prejde(this.car, Math.sign(z))) return false; // na konci vlaku a pri rušni mostík nikam nevedie
    if (v.t.m.podlaha) { const h = v.t.m.podlaha(x, z, this.vys ?? null); return h !== null && (this.vys === null || this.vys === undefined || Math.abs(h - this.vys) < 0.3); }
    return (!v.t.m.dvere && a >= 10.65 && a <= 11.6 && Math.abs(x) < 1.1) || (a >= 11.4 && a <= 12.6 && Math.abs(x) < 0.3) || v.t.m.chodba.some((w) => x >= w[0] && x <= w[1] && z >= w[2] && z <= w[3]);
  }
  /** výška podlahy vo vozni, v ktorom hráč stojí; v poschodovom vozni si pamätá poschodie */
  podl(x, z) { const w = this.voz[this.car - 1], p = w && w.t.m.podlaha; if (!p) return F; const h = p(x, z, this.vys ?? null); if (h !== null && (this.vys === null || this.vys === undefined || Math.abs(h - this.vys) < 0.4)) this.vys = h; return this.vys ?? F; }
  /** voľná posteľ v oddiele pri bode, najnižšia */
  lozko(x, z) { let b = null; const w = this.voz[this.car - 1], p = w.t.m.podlaha ? this.vys : null; for (const q of w.lozka || []) if ((p == null || (q.y > p && q.y < p + 1.7)) && Math.abs(q.z - z) < 0.95 && Math.abs(q.x - x) < 1.4 && (!b || q.y < b.y - 0.01 || (q.y < b.y + 0.01 && Math.abs(q.z - z) < Math.abs(b.z - z)))) b = q; return b; }
  volne(x, z) { let b = null; for (const s of this.voz[this.car - 1].seats) if (!s.plne && (s.y === undefined || Math.abs(s.y - (this.vys ?? s.y)) < 0.3)) { const d = Math.hypot(s.x - x, s.z - z); if (d < 1.2 && (!b || d < b.d)) b = { ...s, d }; } return b; } /* 1,2 m: v prvej triede je k miestu pri okne z uličky ďalej ako meter */
  /** kde sa dá z miesta s ľahnúť: lôžko, inak tri voľné sedadlá vedľa seba; vráti { x, y, z, uh = smer od hlavy k nohám } */
  lah(s) { const l = this.lozko(s.x, s.z); if (l) return { ...l, uh: -Math.PI / 2 }; const R = this.voz[this.car - 1].seats.filter((q) => !q.plne && Math.abs((q.y ?? F) - (s.y ?? F)) < 0.1 && Math.abs(q.ry - s.ry) < 0.1), os = Math.abs(Math.sin(s.ry)) > 0.5 ? 'z' : 'x', na = os === 'x' ? 'z' : 'x', V = R.filter((q) => Math.abs(q[na] - s[na]) < 0.15).sort((a, b) => a[os] - b[os]), i = V.findIndex((q) => Math.abs(q[os] - s[os]) < 0.05); if (i < 0) return null; let a = i, b = i; while (a > 0 && V[a][os] - V[a - 1][os] < 0.72) a--; while (b < V.length - 1 && V[b + 1][os] - V[b][os] < 0.72) b++; if (b - a < 2) return null; const p = V[a], k = V[b], o = { x: (p.x + k.x) / 2, z: (p.z + k.z) / 2, y: (s.y ?? F) + 0.52 }; return { ...o, uh: os === 'x' ? (o.x < 0 ? -Math.PI / 2 : Math.PI / 2) : Math.PI, sed: 1 }; }
  svetlo(sky, tun, yaw) { this.susedia(); const n = sky.night; this.hemi.color.copy(sky.hemi.color); this.hemi.intensity = (0.25 + sky.hemi.intensity * 0.95) * (1 - tun * 0.75); this.sun.color.copy(sky.sun.color); this.sun.intensity = sky.sun.intensity * 0.2 * (1 - tun) * (1 - n); this.sun.position.copy(sky.dir).applyAxisAngle(THREE.Object3D.DEFAULT_UP, -yaw).multiplyScalar(5); }
}
Vlak.prit = 1;
export { F as PODLAHA };
/** samotný vozeň mimo vlaku, napríklad prekážka v misii (src/kanon.js) */
const DIALKA = new Map();
/** vozidlo pre hromadné kreslenie (src/odstavene-dialka.js): { telo, mat, naklad } a hrube(naklad) = to isté zlúčené na pár plôch; kým nie je postavené a postav je false, vráti null. Pri rušni je telo null */
export function vozenDialky(id, postav) {
  let o = DIALKA.get(id); if (o) { o.nove = 0; return o; } if (!postav) return null;
  if (Vlak.jeRusen(id)) { const L = Vlak.rusen(id.slice(1).toLowerCase()), D = [], zber = (k, p) => { if (!k.visible) return; const m = p.clone().multiply(new THREE.Matrix4().compose(k.position, k.quaternion, k.scale)); if (k.isMesh && !k.isInstancedMesh && !k.userData.nalepka && k.geometry.attributes.position && !Array.isArray(k.material) && !k.material.map && k.material.blending !== THREE.AdditiveBlending) D.push([k.geometry, m, k.material.color, k.material.transparent ? 0x2a3236 : 0]); for (const q of k.children) zber(q, m); }; L.body.position.set(0, 0, 0); L.body.rotation.set(0, 0, 0); L.body.updateMatrix(); if (!(L.spec.diely > 1)) zber(L.body, new THREE.Matrix4()); o = { telo: null, H: D.length ? zjednodus(D) : null, hrube: () => o.H }; }
  else { const t = typ(id), n = t.naklad && !(t.kryty && !t.kryty.volny) ? t.naklad : null, I = new THREE.Matrix4(), T = [t.telo, I, null, 0], os = !t.m.nakl; o = { telo: os ? null : t.telo, /* osobný vozeň má okná zvlášť, preto sa v diaľke kreslí len zjednodušený */ mat: t.mat || TELO, naklad: n, hrube: (plny) => (plny && n ? o.Hn || (o.Hn = zjednodus([T, [n, I, null, 0]])) : o.H || (o.H = zjednodus(os && t.sklo ? [T, [t.sklo, I, null, 0x2a3236]] : [T]))) }; }
  o.nove = 1; DIALKA.set(id, o); return o;
}
export function vozenSam(id) { const t = typ(id), z = t.m.roz || ROZ, O = new THREE.Group(), m = new THREE.Mesh(t.telo, t.mat || TELO); m.castShadow = m.receiveShadow = true; O.add(m); for (const e of [-1, 1]) { const B = t.m.podv ? t.m.podv() : podvozok(); B.position.z = e * z.bogie; O.add(B); } return { O, l: z.len / 2 }; }
