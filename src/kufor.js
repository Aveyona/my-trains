// Misia Kufor, ktorý nie je môj: cestujúci dostane v stanici Čierna nad Tisou kufor, odvezie ho osobným vlakom do Slovenského Nového Mesta a policajt nesmie prísť na to, čí je.
// Kufor leží v polici a hráč sedí inde: pri kontrole sa naň nesmie pozerať, vstať ani bežať, inokedy ho musí občas skontrolovať. Druhá kontrola je so psom.
// Kufor, postavy aj značka cigariet sú vymyslené. Raz za deň, odmenu, pokuty a určenie majiteľa hráčom policajtom stráži server (includes/kufor.php).
import * as THREE from 'three';
import { hm } from './cestovny.js';
import { suma } from './misie.js';
import { odchodyZo, zastavkyPo, zaKolko, smerom } from './cestujuci-online.js';
import { civil } from './spoluhraci.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { HM, HV } from './modely/vagony/materialy.js';
import { Makke } from './modely/vagony/makke.js';
import { Builder } from './build.js';
import { Zver } from './zver-model.js';
import { textMat } from './world.js';

export const Z = 'Čierna nad Tisou', DO = 'Slovenské Nové Mesto';
/** bez dozoru (s): dokedy je pokoj a kedy ho niekto odnesie sprievodcovi; pes = ako dlho cíti dotyk; odstup od kufra (m); kontroly v častiach cesty */
export const PR = { pozor: 300, strata: 420, pes: 240, odstup: 3, kontroly: [0.15, 0.5, 0.82], ohlas: 10, uhol: 0.28 };
const R = Math.random, vyber = (L) => L[R() * L.length | 0], uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), kam = (dx, dz) => Math.atan2(-dx, -dz), obm = (x, a, b) => Math.max(a, Math.min(b, x));
const POL = { plet: 0xd9a57f, vlasy: 0x3a2c22, hore: 0x16181b, dole: 0x1d2a22, topanky: 0x111111, ciapka: 0x141518, uniforma: 0, bunda: 1, prazdne: 1 };
const FARBY = { 0x9a3b2c: 'červenom', 0x2f6b4f: 'zelenom', 0xc98a1b: 'žltom', 0x6b3f7a: 'fialovom', 0x2b7a9b: 'modrom' }, INI = ['Pani s taškou cibule', 'Študent so slúchadlami', 'Pán s novinami', 'Dôchodca s krížovkou', 'Pani s pletením'];
const FAKTY = ['Skutočnosť: 28. februára 2020 našli colníci v medzinárodnom rýchliku v Čiernej nad Tisou vyše 50 000 cigariet.', 'Skutočnosť: 26. októbra 2011 našli colníci v Čiernej nad Tisou 120 000 cigariet vo vlaku so železnou rudou.'];

/** o koľko stúpne podozrenie, keď pes príde k hráčovi t sekúnd po dotyku kufra */
export const pachPsa = (t) => (t >= PR.pes ? 0 : Math.round(20 + 65 * (1 - t / PR.pes)));
/** uhol medzi pohľadom (yaw, pitch) z bodu o a bodom b */
export function uholPohladu(yaw, pitch, o, b) { const c = Math.cos(pitch), dx = b[0] - o[0], dy = b[1] - o[1], dz = b[2] - o[2], l = Math.hypot(dx, dy, dz) || 1; return Math.acos(obm((-Math.sin(yaw) * c * dx + Math.sin(pitch) * dy - Math.cos(yaw) * c * dz) / l, -1, 1)); }

function kufor() { const b = new Makke(); b.kufor(0, 0, 0, 0.17, 0.34, 0.5, 0xb5762a); const m = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.geometry.userData.hned = 1; m.castShadow = true; m.name = 'kufor'; return m; }
function klobuk(G, c = 0x2b2a28) { const b = new Builder(); b.geo(new THREE.CylinderGeometry(0.175, 0.18, 0.014, 20).translate(0, 0.1, 0.005), c).geo(new THREE.CylinderGeometry(0.095, 0.112, 0.13, 16).translate(0, 0.165, 0.005), c).geo(new THREE.CylinderGeometry(0.1135, 0.1145, 0.028, 16).translate(0, 0.121, 0.005), 0x8a1f1c); const m = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.geometry.userData.hned = 1; G.userData.hlava.add(m); }
function postava(mat, o) { const G = sprievodca(mat, { prazdne: 1, uniforma: 0, ...o }); G.traverse((m) => { if (m.isMesh) m.castShadow = true; }); return G; }
let napisM = null, vestaG = null; /** policajt: čierna taktická vesta s vreckami, sivé plecia a nápis vpredu aj vzadu, ako v src/zasah.js */
const policajt = (mat) => {
  const G = postava(mat, POL); if (!vestaG) { const b = new Builder(); b.geo(new THREE.CylinderGeometry(0.2, 0.19, 0.42, 14).scale(1, 1, 0.76), 0x2b3036, new THREE.Matrix4().setPosition(0, 1.2, 0)); for (const x of [-0.1, 0.1]) b.box(x, 1.08, -0.158, 0.1, 0.12, 0.05, 0x1b1f23); for (const k of [-1, 1]) b.geo(new THREE.BoxGeometry(0.085, 0.014, 0.06), 0x767b80, new THREE.Matrix4().makeRotationZ(-k * 0.5).setPosition(k * 0.137, 1.452, 0.008)); vestaG = b.build(); vestaG.setAttribute('pa', new THREE.Float32BufferAttribute(new Float32Array(vestaG.attributes.position.count * 4), 4)); }
  G.add(new THREE.Mesh(vestaG, mat)); for (const k of [-1, 1]) { const n = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.068), (napisM ||= textMat('POLÍCIA', { bg: '#2b3036', w: 512, h: 144 }))); n.position.set(0, 1.31, k * 0.158); n.rotation.y = k < 0 ? Math.PI : 0; G.add(n); } return G;
};
const zrus = (G) => { if (!G) return; G.removeFromParent(); G.traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); };

export class Kufor {
  /** h = rozhranie policajta z main.js (S, net, look, scene, ces, world, cestO, peso(), online(), kamarat(), graf(), volby, toast, esc, snd, touch, pol(), profil(p)) a vagon, revizor(), store, uid */
  constructor(h) { Object.assign(this, { h, f: 0, moz: 0, eur: 4000, pok: 500, s: null, N: null, t: 0, tU: 0, T: 0, otv: '', vl: new Set(), hl: new Map(), tP: 0, post: [], muz: null, konc: null }); }
  api(akcia, o = {}) { return this.h.online().api({ akcia, ...o }); }
  prijmi(r) { this.f = r.f ?? this.f; this.moz = r.moz ?? this.moz; this.eur = r.odm ?? this.eur; this.pok = r.pok ?? this.pok; if (r.profil) this.h.profil(r.profil); }
  /** poloha hráča musí byť na serveri čerstvá, podľa nej overuje miesto */
  async over(akcia, o) { const on = this.h.online(); for (let k = 0; k < 40 && on.bezi; k++) await new Promise((r) => setTimeout(r, 100)); await on.sync(); return this.api(akcia, o); }
  chyba(e) { this.h.toast(this.h.esc((e && e.message) || 'Skús to o chvíľu.'), 'bad'); }
  get on() { return !!(this.f && this.s); }
  stanica(n) { return this.h.net.stations.findIndex((s) => s.name === n); }
  tu(n) { const { h } = this, p = h.peso(); return p.on && !p.vo && !p.auto && this.h.net.stations[h.cestO.tu()] && this.h.net.stations[h.cestO.tu()].name === n; }
  kluc(w) { return w && (w.typ === 'ai' ? 'g' + w.id : w.typ === 'hrac' ? 'h' + w.id : ''); }
  uloz() { const s = this.s; this.h.store.set('kufor', s && this.f ? { u: this.h.uid, t: Date.now(), s: { ...s, mesh: undefined } } : null); }
  novy() { return { faz: 'ruka', vl: '', nah: '', d: '', p: null, x0: 0, sl: 0, bez: 0, dot: 0, pod: 0, spr: 0, kon: null, ki: 0, varov: 0 }; }

  // ---------------------------------------------------------------- začiatok
  async zisti() {
    if (this.zist || !this.h.uid) return; this.zist = 1; try { this.prijmi(await this.api('kufstav')); } catch { this.zist = 0; this.dalej = Date.now() + 30000; return; }
    if (this.f) { const u = this.h.store.get('kufor', null); this.s = { ...this.novy(), ...(u && u.u === this.h.uid && Date.now() - u.t < 108e5 ? u.s : {}) }; }
  }
  /** osobné vlaky z Čiernej, ktoré idú až do cieľa */
  vlaky() { const G = this.h.graf(), c = this.stanica(DO); return G ? odchodyZo(G, this.stanica(Z), Date.now() + 60000, 40).filter((q) => q.T.typ === 'Os' && zastavkyPo(G, q.T, q.i).some((z) => z.st === c)).slice(0, 3) : []; }
  /** tlačidlo do panela cestujúceho: muž v klobúku v Čiernej, pri policajtovi vo vlaku podozrivý kufor */
  tlacidlo() {
    const { h } = this, w = h.peso().vo; if (w) return h.pol().ma && this.vl.has(this.kluc(w)) ? { t: 'Podozrivý kufor', f: () => this.tip() } : null;
    if (!h.S.cest || this.f || !this.moz || !this.tu(Z)) return null; return { t: 'Muž v klobúku', f: () => { this.otv = 'muz'; this.t = 1; } };
  }
  /** riadok nad panelom stanice, kým hráč s kufrom čaká na vlak */
  riadok() { if (!this.on || this.h.peso().vo) return ''; if (this.tu(DO)) return ''; const L = this.tu(Z) ? this.vlaky() : []; return `<b>Kufor:</b> ${L.length ? `Vlak ${this.h.esc(L[0].T.cislo)} do stanice ${DO} ide o ${hm(L[0].od)}.` : `Choď osobným vlakom do stanice ${DO}.`}<br>`; }
  muzPanel() {
    const { h } = this, L = this.vlaky(), nie = { t: 'Radšej nie', f: () => { this.otv = ''; this.t = 1; } }; if (!L.length) return { nadpis: 'Muž v klobúku', text: `Teraz odtiaľto do stanice ${DO} nič nejde. Príď neskôr a tvár sa, že sa nepoznáme.`, volby: [{ ...nie, t: 'Dobre' }] };
    if (this.otv === 'riziko') return { nadpis: 'Čo ak ma chytia?', pod: 'vymyslený príbeh', text: `Cigarety ti zhabú a zaplatíš pokutu ${suma(this.pok)}. Kto sa chytiť nechá častejšie, platí viac. Keď ti povolia nervy, kufor kedykoľvek odovzdaj policajtovi: nedostaneš nič, ale ani nič nezaplatíš.`, volby: [{ t: 'Vezmem ho', main: 1, f: () => this.zacni() }, nie] };
    return { nadpis: 'Muž v klobúku', pod: `raz za deň, ${suma(this.eur)}`, text: `Pst! Vidíš ten kufor? Ja ho nevidím. Sú v ňom cigarety Tiská hmla a v stanici ${DO} naň čaká pani v šatke. Vlak ${h.esc(L[0].T.cislo)} ide o ${hm(L[0].od)}, cesta trvá asi 40 minút. Daj ho do police a sadni si inam. Ten kufor predsa nie je tvoj.`, volby: [{ t: 'Vezmem ho', main: 1, f: () => this.zacni() }, { t: 'Čo ak ma chytia?', f: () => { this.otv = 'riziko'; this.t = 1; } }, nie] };
  }
  async zacni() {
    if (this.ide) return; this.ide = 1; try { this.prijmi(await this.over('kufzac')); this.s = this.novy(); this.otv = ''; this.konc = null; const L = this.vlaky(); this.h.snd.hit(0.2, 90); this.h.toast(`Máš kufor. Choď na vlak <b>${L[0] ? this.h.esc(L[0].T.cislo) : ''}</b> do stanice ${DO}.`, 'ok', 7000); if (L[0]) this.h.cestO.vlak(L[0].T.id); this.uloz(); } catch (e) { this.chyba(e); this.otv = ''; } finally { this.ide = 0; this.t = 1; }
  }

  // ---------------------------------------------------------------- koniec
  uprac() { if (this.mesh) { zrus(this.mesh); this.mesh = null; } this.odid(); this.zrusPost(); this.s = null; this.f = 0; this.vzd = 0; this.uloz(); this.t = 1; }
  ukonc(nadpis, text) { this.uprac(); this.konc = { nadpis, pod: 'vymyslený príbeh', text: `${text}<br>${vyber(FAKTY)}`, volby: [{ t: 'Zavrieť', main: 1, f: () => { this.konc = null; this.t = 1; } }], do: Date.now() + 60000 }; }
  chytenyText(eur, kto) { return `<b>${kto}:</b> A tento kufor je čí? Aha, váš. Cigarety Tiská hmla ostávajú u nás${eur ? ` a pokuta je ${suma(eur)}` : ', pokutu nemáte z čoho zaplatiť'}. Môžeš cestovať ďalej, len bez kufra. Zajtra to skúsiš znova.`; }
  async chytili() { if (this.konci) return; this.konci = 1; this.h.snd.beep(300, 0.3); try { const r = await this.api('kufchyt'); this.prijmi(r); this.ukonc('Chytili ťa', this.chytenyText(r.eur, 'Policajt')); } catch (e) { if (this.s) { this.s.pod = 80; this.chyba(e); this.overStav(); } } finally { this.konci = 0; } }
  /** server už misiu nepozná (skončila inde alebo vypršala): hra ju ukončí tiež */
  async overStav() { try { const r = await this.api('kufstav'); if (!r.f) { this.prijmi(r); this.uprac(); } } catch { /* skúsi sa nabudúce */ } }
  async vzdaj() { if (this.konci) return; this.konci = 1; try { this.prijmi(await this.api('kufkoniec')); this.ukonc('Kufor je u policajta', '<b>Policajt:</b> Vraj ste ho našli? Tak ďakujem za poctivosť. Bez odmeny, ale aj bez pokuty.'); } catch (e) { this.chyba(e); } finally { this.konci = 0; } }
  async strata(text) { if (this.konci) return; this.konci = 1; try { this.prijmi(await this.api('kufkoniec')); this.ukonc('Kufor je preč', text + ' Odmena nebude, ale ani pokuta.'); } catch (e) { this.chyba(e); } finally { this.konci = 0; } }
  async odovzdaj() { if (this.konci) return; this.konci = 1; try { const r = await this.over('kufhotovo'); if (r.profil) this.h.profil(r.profil); this.moz = r.moz; this.h.snd.beep(990, 0.25); this.ukonc('Kufor je odovzdaný', `<b>Pani v šatke:</b> Aký kufor? Ja nič nevidím. Tu máš ${suma(r.eur || this.eur)} a šťastnú cestu.`); } catch (e) { this.chyba(e); } finally { this.konci = 0; } }

  // ---------------------------------------------------------------- podozrenie
  /** n bodov podozrenia, pri 100 hráča chytia; dôvod povie najviac raz za 7 sekúnd */
  pridaj(n, t) { const s = this.s; if (!s || this.konci) return; s.pod = Math.max(0, s.pod + n); if (t && (this.tD || 0) < this.T) { this.tD = this.T + 7; this.h.toast(t, 'bad'); } if (s.pod >= 100) { s.pod = 100; this.chytili(); } }
  /** kto sa práve pozerá na kufor */
  svedok() { const { h } = this, N = this.N, rv = h.revizor(); return N && N.st !== 'von' ? ['policajt', 60] : rv && rv.W && rv.W === h.vagon.W ? ['sprievodca', 20] : this.T > this.zvOd && this.T < this.zvOd + 14 ? ['zvedavý cestujúci', 20] : null; }

  // ---------------------------------------------------------------- kufor vo vozni
  diel() { const K = this.h.vagon.K; return !K || !this.h.vagon.koren ? '' : K.v ? 'v' + K.i : 's' + K.sek; }
  podlaha() { const K = this.h.vagon.K; return K.v ? K.v.t.m.F && K.v.t.m.podlaha ? K.v.t.m.F : 1.25 : K.C.F; }
  /** kde je pri hráčovi voľná polica: vo výške nad hlavou sa v modeli vozňa hľadá vodorovná plocha alebo rošt, na ktorom nič neleží; bez police ostane kufor na zemi pri sedadle */
  miesto(w) {
    const { vagon } = this.h, F = this.podlaha(), O = vagon.koren, T = [], a = new THREE.Vector3(), M = new THREE.Matrix4(), I = new THREE.Matrix4(); O.updateWorldMatrix(true, true); I.copy(O.matrixWorld).invert();
    O.traverseVisible((o) => {
      const P = o.isMesh && !o.isInstancedMesh && o !== this.mesh && o !== vagon.M && !o.geometry.userData.ludia && o.geometry.attributes.position; if (!P) return; const X = o.geometry.index, n = X ? X.count : P.count; M.multiplyMatrices(I, o.matrixWorld);
      for (let i = 0; i + 2 < n; i += 3) { let x0 = 9, x1 = -9, y0 = 9, y1 = -9, z0 = 99, z1 = -99; for (let k = 0; k < 3; k++) { a.fromBufferAttribute(P, X ? X.getX(i + k) : i + k).applyMatrix4(M); x0 = Math.min(x0, a.x); x1 = Math.max(x1, a.x); y0 = Math.min(y0, a.y); y1 = Math.max(y1, a.y); z0 = Math.min(z0, a.z); z1 = Math.max(z1, a.z); } if (y0 > F + 1.5 && y0 < F + 2.7 && z1 > w.z - 1.6 && z0 < w.z + 1.6 && Math.max(x1, -x0) > 0.7) T.push([x0, x1, y0, y1, z0, z1]); }
    });
    const pri = (s, z, x0, x1, r) => T.filter((q) => q[5] > z - r && q[4] < z + r && (s > 0 ? q[1] > x0 && q[0] < x1 : -q[0] > x0 && -q[1] < x1)), sx = Math.sin(this.h.look.yaw) > 0 ? -1 : 1; let n = null;
    for (const dz of [0, 0.3, -0.3, 0.6, -0.6, 0.9, -0.9, 1.2, -1.2]) for (const s of [sx, -sx]) {
      const z = w.z + dz, L = pri(s, z, 0.8, 1.3, 0.2).filter((q) => q[3] - q[2] < 0.05 && q[3] < F + 2.45), V = [...new Set(L.map((q) => Math.round(q[3] * 25)))].sort((p, q) => p - q); for (const v of V) {
        const H = L.filter((q) => Math.abs(q[3] - v / 25) < 0.035), y = Math.max(...H.map((q) => q[3])), od = Math.max(0.8, Math.min(...H.map((q) => (s > 0 ? q[0] : -q[1])))), po = Math.min(1.3, Math.max(...H.map((q) => (s > 0 ? q[1] : -q[0])))); if (po - od < 0.2) continue; const x = [0, 0.07, 0.14].map((k) => (od + po) / 2 - k).find((x) => !pri(s, z, x - 0.13, x + 0.13, 0.22).some((q) => q[3] > y + 0.05 && q[2] < y + 0.22)); if (!x) continue;
        const c = Math.abs(dz) + (s === sx ? 0 : 0.4); if (!n || c < n.c) n = { c, p: [s * x, y + 0.09, z], pol: 1 }; break;
      }
    }
    if (n) return n; const S = (vagon.lu ? vagon.lu.sedia : []).map((q) => [Math.hypot(q.x - w.x, q.z - w.z), q]).sort((p, q) => p[0] - q[0])[0], q = S && S[0] < 2.5 ? S[1] : { x: sx * 0.9, z: w.z }; return { p: [q.x, (q.y && q.y > F + 0.6 ? q.y : F) + 0.09, q.z + (w.z > q.z ? 0.42 : -0.42)], pol: 0 };
  }
  vyloz() {
    const { h } = this, s = this.s, w = h.peso().vo, T = h.cestO.trat(); if (!s || !w || !this.diel()) return; const m = this.miesto(w); Object.assign(s, { faz: 'polica', d: this.diel(), p: m.p, pol: m.pol, sl: 0, bez: 0, varov: 0, dot: Date.now(), vl: this.kluc(w) }); h.snd.hit(0.2, 80);
    if (!s.kon) { const n = Date.now(), c = T && T.Z.find((q) => q.st === this.stanica(DO)), k = Math.max(600000, (c ? c.pr : n + 24e5) - n); s.kon = PR.kontroly.map((q) => n + q * k); }
    const v = this.svedok(); if (v) this.pridaj(v[1], `Kufor si odložil a videl ťa ${v[0]}.`); else h.toast(`Kufor je ${m.pol ? 'v polici' : 'pri sedadle'}. Teraz si sadni aspoň ${PR.odstup} metre od neho.`, 'ok'); this.uloz(); this.t = 1;
  }
  vezmi() { const s = this.s, v = this.svedok(); s.faz = 'ruka'; s.p = null; s.dot = Date.now(); this.h.snd.hit(0.15, 80); if (v) this.pridaj(v[1], `Kufor si zobral a videl ťa ${v[0]}.`); this.uloz(); this.t = 1; }
  skontroluj() { const s = this.s, v = this.svedok(); s.dot = Date.now(); s.bez = 0; s.varov = 0; const bolo = s.sl; s.sl = 0; if (s.faz === 'spadol') { s.faz = 'polica'; s.p = s.p0; } this.h.snd.hit(0.12, 80); if (v) this.pridaj(v[1], `Siahol si na kufor a videl ťa ${v[0]}.`); else this.h.toast(bolo > 0.25 ? 'Posunul si kufor späť. Teraz si sadni inam.' : 'Kufor je v poriadku. Teraz si sadni inam.', 'ok'); this.uloz(); this.t = 1; }
  /** dobrá duša odniesla kufor sprievodcovi */
  naslaSa() { const s = this.s; if (s.spr) return void this.strata('Dobrá duša ho druhýkrát odniesla sprievodcovi a ten ho odovzdal do strát a nálezov.'); s.spr = 1; s.faz = 'sprievodca'; s.p = null; this.h.toast('<b>Sprievodca:</b> Dobrá duša mi priniesla stratený kufor. Čí je?', 'bad', 9000); this.uloz(); this.t = 1; }
  prihlas() { const s = this.s; s.faz = 'ruka'; s.dot = Date.now(); this.pridaj(30, '<b>Sprievodca:</b> Tak váš? Nabudúce naň dávajte pozor. A čo je v ňom také ľahké?'); this.uloz(); this.t = 1; }
  /** hráč od kufra: metre, alebo null, keď je v inom vozni */
  dial(w) { const s = this.s, d = this.diel(); return s.p && d === s.d && w ? Math.hypot((w.ws || w).x - s.p[0], (w.ws || w).z - s.p[2]) : null; }
  kresli(w) {
    const s = this.s, p = this.h.peso(); if (!s || !s.faz || s.faz === 'sprievodca') { if (this.mesh) this.mesh.visible = false; return; } const m = this.mesh || (this.mesh = kufor()); m.visible = true;
    if (s.faz === 'ruka') { const g = w ? p.figD && p.figD.G.parent ? p.figD.st : null : p.fig && p.fig.visible ? p.fig : null; if (!g) { m.visible = false; return; } const r = g.userData.ruky[1]; if (m.parent !== r) r.add(m); m.position.set(0.02, -0.83, -0.03); m.rotation.set(-r.rotation.x, 0, 0); return; }
    if (!w || this.diel() !== s.d || w.von) { m.visible = false; return; } const O = this.h.vagon.koren; if (m.parent !== O) O.add(m); if (s.faz === 'spadol') { m.position.set(...s.p); m.rotation.set(0, 0.5, Math.PI / 2); return; } m.position.set(s.p[0] - Math.sign(s.p[0]) * s.sl * 0.2, s.p[1], s.p[2]); m.rotation.set(0, s.sl * 0.5, Math.PI / 2);
  }
  /** kĺzanie v oblúkoch a čas bez dozoru */
  dozor(dt, w) {
    const s = this.s, v = Math.abs(this.h.peso().rych()), a = this.h.peso().G().rotation.y, da = this.a0 === undefined ? 0 : Math.abs(uhol(a - this.a0)) / Math.max(dt, 1e-3); this.a0 = a; this.ob = (this.ob || 0) + ((da < 0.2 ? da * v : 0) - (this.ob || 0)) * Math.min(1, dt * 1.5); if (s.faz === 'sprievodca' || !s.p) return;
    const d = this.dial(w); s.bez += dt * (d === null ? 2 : 1); if (s.faz === 'polica') { s.sl += dt * (0.0008 + Math.min(0.6, this.ob) * 0.012) * (v > 1 ? 1 : 0); if (s.sl >= 1) { s.p0 = s.p; s.p = [Math.sign(s.p[0]) * 0.12, this.podlahaKufra(), s.p[2]]; s.faz = 'spadol'; s.bez = Math.max(s.bez, PR.strata - 60); this.h.snd.hit(0.7, 60); this.h.toast('Buch! Kufor sa v oblúku zošmykol na zem. Rýchlo ho vráť na miesto, kým ho niekto neodnesie.', 'bad', 7000); } }
    if (s.bez > PR.pozor && !s.varov) { s.varov = 1; if (s.faz === 'polica') this.h.toast('Kufor je už dlho sám a ľudia si ho začínajú všímať. Skontroluj ho.', 'bad'); } if (s.bez > PR.strata && !this.N) this.naslaSa();
  }
  podlahaKufra() { const s = this.s; return this.diel() === s.d ? this.podlaha() + 0.09 : s.p[1] - 1.8; }

  // ---------------------------------------------------------------- kontrola vo vozni
  cesta() {
    const P = this.h.vagon.P; if (!P || !P.hotova || !P.D.length) return null; let n = null; for (const a of P.D) for (const b of P.D) { const l = b.dl[a.s]; if (a !== b && l >= 0 && (!n || l > n[2])) n = [a, b, l]; } if (!n) n = [P.D[0], P.D[0], 0]; if (n[2] < 20) return null; if (R() < 0.5) n = [n[1], n[0]]; const [a, b] = n, U = [a.s]; for (let q = a.s, k = 0; q !== b.s && k < 900; k++) U.push((q = b.od[q]));
    const O = [U[0]]; for (let i = 0; i < U.length - 1;) { let j = U.length - 1; while (j > i + 1 && !P.rovno(U[i], U[j])) j = i + Math.max(1, (j - i) >> 1); O.push(U[j]); i = j; } return O.map((q) => [P.X[q], P.H[q], P.Z[q]]);
  }
  ohlas() { const s = this.s, n = s.ki++, pes = n === 1; this.N = { n, pes, st: 'ohlas', t: 0 }; this.h.peso().zvonku(0); this.h.snd.beep(700, 0.12); this.h.toast(pes ? '<b>Policajt so psom:</b> Dobrý deň, kontrola batožiny. Nebojte sa, Brok hryzie len chlebíky.' : '<b>Policajt:</b> Dobrý deň, kontrola batožiny.', '', 7000); this.uloz(); this.t = 1; }
  odid() { const N = this.N; if (!N) return; zrus(N.G); if (N.z) { for (const q of N.z.M.values()) { q.o.removeFromParent(); q.o.geometry.dispose(); } } this.N = null; }
  zac(w) {
    const N = this.N, s = this.s, d = this.dial(w); N.st = 'ide'; N.t = 0; N.w = this.diel(); N.C = this.cesta(); N.stal = !w.ws && !w.lezi; if (s.p && d === null) this.pridaj(35, 'Policajt našiel vo vedľajšom vozni kufor bez majiteľa a hľadá, čí je.'); if (!N.C) return; // bez uličky je kontrola len ohlásená
    N.G = policajt(HM); this.h.vagon.koren.add(N.G); if (N.pes) N.z = new Zver(this.h.vagon.koren); Object.assign(N, { i: 1, p: [...N.C[0]], a: 0, fa: 0, wa: 0, caka: 0, S: [] }); const pri = (x, z, co) => { let m = 1e9, k = null; for (let i = 1; i < N.C.length; i++) { const A = N.C[i - 1], B = N.C[i], n = Math.max(1, Math.ceil(Math.hypot(B[0] - A[0], B[2] - A[2]) / 0.25)); for (let j = 0; j <= n; j++) { const X = A[0] + (B[0] - A[0]) * j / n, Z0 = A[2] + (B[2] - A[2]) * j / n, l = Math.hypot(X - x, Z0 - z); if (l < m) { m = l; k = { i, u: j / n, x, z, co }; } } } if (k) N.S.push(k); };
    if (d !== null) pri(s.p[0], s.p[2], 'kufor'); const q = w.ws || w; pri(q.x, q.z, 'hrac'); const L = this.h.vagon.lu ? this.h.vagon.lu.sedia : []; for (let i = 0; i < 2 && L.length; i++) { const o = vyber(L); pri(o.x, o.z, 'ine'); } N.S.sort((a, b) => a.i - b.i || a.u - b.u); N.kde = N.S.map((q) => q.co);
  }
  zastav(co, w) {
    const { toast } = this.h, s = this.s, d = this.dial(w), N = this.N; if (co === 'ine') { if (R() < 0.6) toast('<b>Policajt:</b> ' + vyber(['Ďakujem, v poriadku.', 'Pekná taška. Cibuľa? V poriadku.', 'To je harmonika? Tak hlavne nehrajte.', 'Šťastnú cestu.'])); return 2.2; }
    if (co === 'kufor') { if (s.faz === 'spadol') this.pridaj(35, '<b>Policajt:</b> Kto si tu nechal kufor na zemi? Nikto?'); else if (s.sl > 0.55) this.pridaj(25, '<b>Policajt:</b> Tento kufor za chvíľu spadne. Čí je?'); else if (d < PR.odstup) this.pridaj(30, '<b>Policajt:</b> Ten kufor nad vami je váš? Nejako ste zbledli.'); else toast('<b>Policajt:</b> Pekný kufor. Čí je? Nikoho? Hm.'); return 4.5; }
    if (N.pes) { const t = (Date.now() - s.dot) / 1000, n = pachPsa(t); if (n) { this.pridaj(n, '<b>Policajt so psom:</b> Brok si vás akosi obľúbil. Nemali ste niečo v ruke?'); return 5; } toast('Brok ťa oňuchal, kýchol a stratil záujem.'); return 3.5; }
    if (s.pod > 55) { this.pridaj(8, '<b>Policajt:</b> Nejako sa potíte. Je vám teplo?'); return 4; } toast('<b>Policajt:</b> Cestujete ďaleko? Tak šťastnú cestu.'); return 3;
  }
  kontrola(dt, w) {
    const N = this.N, s = this.s, { h } = this; if (!N) return; N.t += dt; if (N.st === 'ohlas') { if (N.t > PR.ohlas) this.zac(w); return; } if (this.diel() !== N.w && N.G) { this.odid(); s.kon[s.ki] = Math.max(s.kon[s.ki] || 0, Date.now() + 60000); return void this.pridaj(45, 'Pri kontrole si odišiel z vozňa a policajt si to všimol.'); }
    if (w.von) h.peso().zvonku(0); { const K = s.p && this.diel() === s.d, S = w.ws, F = this.podlaha(), o = S ? [S.x, (S.y ?? F) + 1.2, S.z] : [w.x, F + 1.66, w.z]; this.hladi = K && !w.lezi && uholPohladu(h.look.yaw, h.look.pitch, o, [s.p[0], s.p[1], s.p[2]]) < PR.uhol ? 1 : 0; if (this.hladi) this.pridaj(dt * 13, 'Pozeráš sa na kufor. Policajt si to všimol!'); }
    { const x = w.x, z = w.z, r = N.x === undefined ? 0 : Math.hypot(x - N.x, z - N.z) / Math.max(dt, 1e-3); N.x = x; N.r = (N.r || 0) + ((r < 6 ? r : 0) - (N.r || 0)) * Math.min(1, dt * 5); N.zz = z; } const stoj = !w.ws && !w.lezi; if (stoj && !N.stal) { N.stal = true; this.pridaj(20, 'Vstal si práve pri kontrole. To je podozrivé.'); } if (!stoj) N.stal = false; else if (N.t > 4) this.pridaj(dt * (N.r > 2 ? 22 : 3), N.r > 2 ? 'Nebež! Policajt sa pozerá.' : 'Sadni si, stojíš tu podozrivo.');
    if (!this.s || this.konci) return; if (s.faz === 'ruka' && !N.ruka) { N.ruka = 1; this.pridaj(45, '<b>Policajt:</b> Ten kufor držíte, akoby vám mal ujsť.'); } if (!N.G) { if (N.t > 14 && !N.pr) { N.pr = 1; if (s.p) this.zastav(this.dial(w) === null ? 'ine' : 'kufor', w); } if (N.t > 22 && !N.pr2) { N.pr2 = 1; this.zastav('hrac', w); } if (N.t > 32) this.poKontrole(); return; }
    let ide = 0, ciel = N.a; const q = N.S[0], B = N.C[N.i]; if (N.caka > 0) { N.caka -= dt; ciel = kam(N.o.x - N.p[0], N.o.z - N.p[2]); }
    else if (q && q.i === N.i && Math.hypot(N.C[q.i - 1][0] + (B[0] - N.C[q.i - 1][0]) * q.u - N.p[0], N.C[q.i - 1][2] + (B[2] - N.C[q.i - 1][2]) * q.u - N.p[2]) < 0.14) { N.S.shift(); N.o = q; N.caka = this.zastav(q.co, w); if (!this.N) return; }
    else { while (N.S[0] && N.S[0].i < N.i) N.S.shift(); const dx = B[0] - N.p[0], dz = B[2] - N.p[2], l = Math.hypot(dx, dz), k = Math.min(1, 0.9 * dt / (l || 1)); N.p[0] += dx * k; N.p[2] += dz * k; N.p[1] += (B[1] - N.p[1]) * k; if (l > 0.02) ciel = kam(dx, dz); ide = 1; if (l < 0.06 && ++N.i >= N.C.length) return this.poKontrole(); }
    N.a += uhol(ciel - N.a) * Math.min(1, dt * 6); N.wa += (ide - N.wa) * Math.min(1, dt * 7); N.fa += dt * 5.2 * ide; const G = N.G; G.position.set(...N.p); G.rotation.set(0, N.a, 0); G.userData.hyb(N.fa, N.wa, this.T); if (h.vagon.K.V) { const V = h.vagon.K.V; (V.ludia = V.ludia || []).push(N.p[2]); V.ludiaCar = h.vagon.K.i; }
    if (N.z) { const ku = N.caka > 0 && N.o.co !== 'ine', P0 = N.C[Math.min(N.i, N.C.length - 1)], g = N.d || (N.d = [N.p[0], N.p[2], 0, 0]), cx = ku ? N.p[0] + (N.o.x - N.p[0]) * 0.45 : N.p[0] - Math.sin(kam(P0[0] - N.p[0], P0[2] - N.p[2])) * 0.75, cz = ku ? N.p[2] + (N.o.z - N.p[2]) * 0.6 : N.p[2] - Math.cos(kam(P0[0] - N.p[0], P0[2] - N.p[2])) * 0.75, dx = cx - g[0], dz = cz - g[1], l = Math.hypot(dx, dz), k = Math.min(1, 1.3 * dt / (l || 1)); g[0] += dx * k; g[1] += dz * k; const b = l > 0.05; g[2] += uhol((b ? kam(dx, dz) : ku ? kam(N.o.x - g[0], N.o.z - g[1]) : N.a) - g[2]) * Math.min(1, dt * 7); g[3] += b ? dt * 6 : 0; N.z.kresli([{ k: 'pes', x: g[0], y: N.p[1] + 0.01, z: g[1], a: g[2], f: g[3], w: b ? 1 : 0, hl: ku ? 0.5 + Math.sin(this.T * 5) * 0.12 : 0.1, m: 1, p: 0, s: 0.4, st: 0, c1: [0.36, 0.22, 0.1], c2: [0.1, 0.08, 0.07] }], { x: g[0], z: g[1] }); }
  }
  poKontrole() { const s = this.s, n = this.N.n; this.odid(); s.kon[s.ki] = Math.max(s.kon[s.ki] || 0, Date.now() + 90000); this.h.toast(n === 2 ? 'Policajt odišiel a ďalšia kontrola už nebude. Pred výstupom si zober kufor.' : 'Policajt odišiel. Teraz môžeš skontrolovať kufor, keď sa nikto nepozerá.', 'ok'); this.uloz(); this.t = 1; }

  // ---------------------------------------------------------------- hliadka a odovzdanie
  zrusPost() { for (const q of this.post) zrus(q.G); this.post = []; }
  postav() {
    const { h } = this, p = h.peso(); if (this.post.length) return; let P = null; for (const q of h.world.platforms) { if (q.rows.length < 2) continue; const n = h.ces.naPerone(q, p.x, p.z, 0.4); if (n && (!P || h.ces.os(q).L > h.ces.os(P[0]).L)) P = [q, n]; } let M; if (P) { const [q, [u]] = P, L = h.ces.os(q).L, sm = L - u > u ? 1 : -1, D = Math.min(55, Math.max(u, L - u) - 3); if (D < 12) return; M = (d, o) => h.ces.miesto(q, u + sm * d, o, {}); M.D = D; } else return;
    const daj = (G, d, o, co) => { const m = M(d, o); G.position.set(m.x, m.y, m.z); h.scene.add(G); this.post.push({ G, co, x: m.x, z: m.z }); }; daj(policajt(HV), M.D * 0.5, -0.9, 'pol'); daj(policajt(HV), M.D * 0.5 + 1.1, -0.7, 'pol'); daj(postava(HV, { plet: 0xe3b08c, vlasy: 0x9a3b2c, hore: 0x5a4a6a, dole: 0x3a3440, zena: true, sukna: 1, civil: 1, sem: 0.61 }), M.D, 0.4, 'pani'); h.toast(`Na nástupišti je hliadka. Prejdi pokojne okolo nej k pani v šatke. Nebež a nezízaj na policajtov.`, '', 9000);
  }
  hliadka(dt) {
    const { h } = this, p = h.peso(), y = p.y + 1.66; let D = 1e9, u = 9; for (const q of this.post) { const d = Math.hypot(q.x - p.x, q.z - p.z); q.d = d; if (q.co === 'pol') { D = Math.min(D, d); u = Math.min(u, uholPohladu(h.look.yaw, h.look.pitch, [p.x, y, p.z], [q.x, p.y + 1.4, q.z])); } let c = q.co === 'pol' && d < 14 ? kam(p.x - q.x, p.z - q.z) : q.a0 ?? (q.a0 = kam(p.x - q.x, p.z - q.z)); q.G.rotation.y += uhol(c - q.G.rotation.y) * Math.min(1, dt * 2); q.G.userData.hyb(0, 0, this.T + d); }
    const v = this.x0 === undefined ? 0 : Math.hypot(p.x - this.x0, p.z - this.z0) / Math.max(dt, 1e-3); this.x0 = p.x; this.z0 = p.z; this.rv = (this.rv || 0) + ((v < 9 ? v : 0) - (this.rv || 0)) * Math.min(1, dt * 5); if (D > 14) { this.zz = 0; return; } if (this.rv > 2.6) this.pridaj(dt * 22, '<b>Hliadka:</b> Kam tak bežíte s tým kufrom?'); if (D < 1.1) this.pridaj(dt * 15, '<b>Hliadka:</b> Chcete nám ten kufor ukázať?'); this.zz = u < 0.2 ? (this.zz || 0) + dt : 0; if (this.zz > 1.6) this.pridaj(dt * 14, '<b>Hliadka:</b> Prečo na nás tak zízate?');
  }

  // ---------------------------------------------------------------- hráč policajt
  sprava(m) {
    if (!/^kuf/.test(m.typ)) return false; if (m.typ === 'kufhlas') { this.vl.add(m.text); this.h.snd.radio(0.6); const T = m.text[0] === 'g' && this.h.graf() && this.h.graf().vlak(+m.text.slice(1)), q = m.text[0] === 'h' && this.h.online().hraci.find((x) => 'h' + x.id === m.text); this.h.toast(`<b>Dispečing polície:</b> Vo vlaku ${this.h.esc((T && T.cislo) || (q && (q.d.vlak || q.meno)) || '')} zo stanice ${Z} je podozrivý kufor. Kto ho vezie, nevieme.`, '', 10000); }
    if (m.typ === 'kufchyt' && this.s) { this.konci = 0; this.moz = 0; this.h.snd.beep(300, 0.3); this.ukonc('Chytili ťa', this.chytenyText(+m.text || 0, this.h.esc(m.meno || 'Policajt'))); } return true;
  }
  /** raz pri nástupe policajta: hlásenie mohlo prísť skôr, než hru otvoril */
  async hlasenia(k) { this.hlK = k; if (!this.h.pol().ma || !k) return; try { this.vl = new Set((await this.api('kufhlas')).vl); this.h.cestO.t = 1; } catch { /* bez hlásení */ } }
  tip() {
    const { h } = this, k = this.kluc(h.peso().vo), L = h.kamarat().spolu().filter((q) => q.cest).slice(0, 3).map((q) => ({ id: q.id, t: `Cestujúci v ${FARBY[civil(q.id).hore] || 'tmavom'} oblečení, ${q.pes[5] ? `vozeň ${q.pes[5]}` : 'prvý diel'}` })), I = [...INI].sort(() => R() - 0.5).slice(0, Math.max(2, 4 - L.length)).map((t) => ({ id: 0, t }));
    this.tipO = { nadpis: 'Podozrivý kufor', pod: 'máš jediný pokus', text: '<b>Teraz:</b> Prejdi sa po vlaku a sleduj, kto sa ku kufru správa čudne. Potom urči majiteľa.', volby: [...[...L, ...I].sort(() => R() - 0.5).map((q) => ({ t: q.t, f: () => this.urci(k, q.id) })), { t: 'Zatiaľ nie', f: () => { this.tipO = null; this.t = 1; } }] }; this.t = 1;
  }
  async urci(k, komu) {
    if (this.ide) return; this.ide = 1; const { h } = this; try { const r = await this.over('kuftip', { k, komu }); this.vl.delete(k); if (r.profil) h.profil(r.profil); this.tipO = null; h.snd.beep(r.dobre ? 990 : 300, 0.25); h.toast(r.dobre ? `Kufor bol naozaj jeho. Cigarety sú zhabané, pokuta je ${suma(r.pok)} a tvoj podiel ${suma(r.eur)}.` : 'Tento cestujúci s kufrom nič nemá. Ospravedlnil si sa a druhý pokus v tejto jazde nemáš.', r.dobre ? 'ok' : 'bad', 8000); } catch (e) { this.tipO = null; this.chyba(e); } finally { this.ide = 0; this.t = 1; }
  }

  // ---------------------------------------------------------------- panel
  vPanel(w) {
    const { h } = this, s = this.s, e = h.esc, c = h.cestO.h.ciel(w), stoji = Math.abs(h.peso().rych()) < 0.05, vSt = c && c.vStanici && stoji, ciel = this.stanica(DO), T = h.cestO.trat(), ide = !T || T.Z.some((z) => z.st === ciel) || (c && c.st === ciel), d = this.dial(w), V = [], N = this.N, blizko = c && c.st === ciel && (vSt || c.s < 150); let t = '';
    const ukon = h.touch ? 'tlačidlom Sadnúť' : `klávesom ${e(h.cestO.h.klaves('ukon'))}`, kde = d === null ? 'v inom vozni' : d < 1.9 ? 'hneď pri tebe' : `${Math.round(d)} m ${smerom(h.look.yaw, s.p[0] - (w.ws || w).x, s.p[2] - (w.ws || w).z)}`, bez = Math.round(s.bez / 60);
    if (this.vzd) return this.vPanelVzd();
    if (!ide && !N) t = `Tento vlak v stanici ${DO} nestojí. ${s.faz === 'ruka' ? 'Vystúp' : 'Zober kufor, vystúp'} a vyber si osobný vlak.`; else if (N) t = N.st === 'ohlas' ? `Prichádza policajt${N.pes ? ' so psom' : ''}. ${w.ws ? 'Ostaň sedieť' : `Sadni si ${ukon}`} a pozeraj sa z okna.` : this.hladi ? 'Nepozeraj sa na kufor!' : w.ws ? 'Seď pokojne a na kufor sa nepozeraj.' : `Sadni si ${ukon} a na kufor sa nepozeraj.`;
    else if (s.faz === 'sprievodca') { t = 'Kufor má sprievodca. Prihlás sa oň, ale vzbudíš podozrenie.'; V.push({ t: 'Ten kufor je môj', main: 1, f: () => this.prihlas() }); }
    else if (s.faz === 'ruka') { if (blizko) t = vSt ? `Si v stanici ${DO}. Vystúp aj s kufrom.` : `Blíži sa stanica ${DO}. Choď s kufrom k dverám.`; else { t = w.ws ? `Vstaň ${h.touch ? 'tlačidlom Vstať' : ukon.replace('Sadnúť', 'Vstať')} a daj kufor do police.` : 'Vyber si miesto v uličke a daj kufor do police.'; if (!w.ws) V.push({ t: 'Dať kufor do police', main: 1, f: () => this.vyloz() }); } }
    else {
      const pri = d !== null && d < 1.9 && !w.ws, sp = s.faz === 'spadol', sv = this.svedok(); t = blizko ? `Blíži sa stanica ${DO}. Zober kufor a choď k dverám.` : sp ? `Kufor spadol na zem, je ${kde}. Vráť ho na miesto.` : pri && sv ? `Pozerá sa ${sv[0]}, na kufor nesiahaj a počkaj.` : s.bez > PR.pozor ? `Skontroluj kufor, je ${kde}.` : s.sl > 0.55 ? `Kufor sa zošmykuje, je ${kde}. Posuň ho späť.` : pri || (d !== null && d < PR.odstup) ? `Sadni si aspoň ${PR.odstup} metre od kufra.` : w.ws ? `Seď a tvár sa, že kufor nie je tvoj. Je ${kde}.` : `Sadni si ${ukon}. Kufor je ${kde}.`; t += !blizko && !sp && bez ? ` Bez dozoru je ${bez} min.` : '';
      if (pri) { if (!blizko) V.push({ t: sp ? 'Vrátiť kufor na miesto' : 'Skontrolovať kufor', main: sp || s.bez > 60 ? 1 : 0, f: () => this.skontroluj() }); V.push({ t: 'Zobrať kufor', main: blizko ? 1 : 0, f: () => this.vezmi() }); }
    }
    if (vSt && !N) V.push({ t: 'Vystúpiť', main: blizko && s.faz === 'ruka' ? 1 : 0, f: () => h.cestO.vystup() }); if (T && !h.cestO.plati(w) && h.cestO.pok !== w.typ + w.id) V.push({ t: 'Telefón: kúpiť lístok', f: () => h.cestO.ukaz('ciele') }); V.push({ t: 'Odovzdať kufor policajtovi', f: () => { this.vzd = 1; this.t = 1; } }); return { nadpis: 'Kufor, ktorý nie je môj', pod: `podozrenie ${Math.round(s.pod)} %`, text: `<b>Teraz:</b> ${t}`, volby: V };
  }
  naPerone() {
    const s = this.s, P = this.post.find((q) => q.co === 'pani'), h = this.h, p = h.peso(), V = []; if (this.vzd) return this.vPanelVzd(); if (P && P.d < 2.6) V.push({ t: 'Odovzdať kufor', main: 1, f: () => this.odovzdaj() }); V.push({ t: 'Odovzdať kufor policajtovi', f: () => { this.vzd = 1; this.t = 1; } }); if (!P) V.unshift({ t: 'Ísť na nástupište', main: 1, f: () => { p.naPeron(); this.t = 1; } });
    return { nadpis: 'Kufor, ktorý nie je môj', pod: `podozrenie ${Math.round(s.pod)} %`, text: `<b>Teraz:</b> ${!P ? 'Choď na nástupište, čaká tam pani v šatke.' : P.d < 2.6 ? 'Odovzdaj kufor pani v šatke.' : `Prejdi okolo hliadky, nebež a nezízaj na policajtov. Pani v šatke je ${Math.round(P.d)} m ${smerom(h.look.yaw, P.x - p.x, P.z - p.z)}.`}`, volby: V };
  }
  vPanelVzd() { return { nadpis: 'Odovzdať kufor policajtovi?', text: 'Misia sa skončí bez odmeny a bez pokuty. Znova ju skúsiš zajtra.', volby: [{ t: 'Áno, odovzdať', main: 1, f: () => { this.vzd = 0; this.vzdaj(); } }, { t: 'Nie, idem ďalej', f: () => { this.vzd = 0; this.t = 1; } }] }; }
  /** muž v klobúku stojí v Čiernej pár krokov od hráča */
  muzStoj(ma) {
    const { h } = this; if (!ma) { if (this.muz) { zrus(this.muz); this.muz = null; } return; } if (this.muz) { this.muz.userData.hyb(0, 0, this.T); return; } const p = h.peso(); for (const q of h.world.platforms) { if (q.rows.length < 2) continue; const n = h.ces.naPerone(q, p.x, p.z, 0.1); if (!n) continue; const L = h.ces.os(q).L, m = h.ces.miesto(q, n[0] + (L - n[0] > n[0] ? 1 : -1) * Math.min(6, Math.max(L - n[0], n[0]) - 1), 0.7, {}), G = (this.muz = postava(HV, { plet: 0xdca683, vlasy: 0x2a1c14, hore: 0x4a4036, dole: 0x2a2c33, civil: 1, sem: 0.23 })); klobuk(G); G.position.set(m.x, m.y, m.z); G.rotation.y = kam(p.x - m.x, p.z - m.z); h.scene.add(G); return; }
  }

  krok(dt) {
    const { h } = this, { S, volby } = h, p = h.peso(); this.T += dt; if (!S.run || !S.cest || !p || !p.on || h.cestO.caka) { if (this.bol) { this.bol = 0; this.odid(); this.muzStoj(0); this.zrusPost(); if (this.mesh) this.mesh.visible = false; volby.ukaz('kufor', null); } return; } this.bol = 1; if (!(this.dalej > Date.now())) this.zisti(); const w = p.vo && p.vo.typ !== 'odst' ? p.vo : null, k = this.kluc(w), s = this.s;
    if (k !== this.hlK) this.hlasenia(k); if (s && this.f && !this.konci) {
      const n = Date.now(), du = Math.min(20, Math.max(0, (n - (this.tU || n)) / 1000)); this.tU = n;
      if (w) { if (s.nah !== k && !(this.nas > this.T)) { this.nas = this.T + 5; this.nastup(k); } this.von = 0; this.zrusPost(); if (s.faz === 'ruka' || s.vl === k) { if (h.vagon.koren && h.vagon.K) this.dozor(du, w); if (this.s && this.N) this.kontrola(dt, w); else if (this.s && s.kon && s.ki < 3 && n > s.kon[s.ki] && Math.abs(p.rych()) > 3 && this.diel() && !w.lezi) this.ohlas(); } else if (s.faz !== 'ruka') this.strata('Ostal v inom vlaku a odviezol sa sám.'); }
      else if (s.faz !== 'ruka') { this.odid(); if (!this.von) { this.von = this.T + 25; h.toast('Kufor ostal vo vlaku! Vráť sa poň.', 'bad'); } else if (this.T > this.von) this.strata('Ostal vo vlaku a odviezol sa sám.'); }
      else { this.odid(); if (this.f === 2 && this.tu(DO)) { this.postav(); this.hliadka(dt); } else if (this.post.length) this.zrusPost(); }
      if (this.s) { if (!this.N && !this.post.length) s.pod = Math.max(0, s.pod - dt * 0.05); if (!this.zvOd || this.T > this.zvOd + 14) this.zvOd = this.T + 50 + R() * 60; /* občas sa niekto zo spolucestujúcich obzerá */ }
    } this.kresli(w); if ((this.t += dt) < 0.4) return; this.t = 0; if (this.s && (this.tS = (this.tS || 0) + 1) % 12 === 0) this.uloz(); const vol = !w && !p.auto && !this.f && this.moz && this.tu(Z); this.muzStoj(vol && !!h.graf()); if (this.otv && !vol) this.otv = ''; if (this.konc && this.konc.do < Date.now()) this.konc = null; if (this.tipO && !w) this.tipO = null;
    volby.ukaz('kufor', !h.cestO.el.hidden || p.auto ? null : this.konc || this.tipO || (this.otv ? this.muzPanel() : this.on ? (w ? (h.vagon.K ? this.vPanel(w) : null) : this.f === 2 && this.tu(DO) ? this.naPerone() : null) : null));
  }
  async nastup(k) { const s = this.s; try { this.prijmi(await this.over('kufvlak')); if (this.s === s) { s.nah = k; this.uloz(); } } catch { this.nas = this.T + 8; } }
}
