// Letisko Lisková naživo: vetrový rukáv, tabule „POZOR LETISKO!“, rogalo na stojisku a let hráča s ním. Každý majiteľ letiska má svoje rogalo, preto ho nikto nemôže obsadiť.
// Areál je v src/modely/stavby/letisko-liskova.js, vírnik v src/letisko-lety.js, misie v src/rogalo-misie.js. Lietať smie len majiteľ letiska.
import { Vlastnosti } from './planes/mapa-vlastnosti.js';
import * as THREE from 'three';
import { Builder } from './build.js';
import { textMat } from './world.js';
import { REF } from './letisko-udaje.js';
import { LETISKA } from './letiska-start.js';
import { zoStavby, KX, KY } from './letisko-lety.js';
import { RogaloMisie } from './rogalo-misie.js';
import { Let, stroj, stred, uhol, km } from './rogalo-let.js';
import { RogaloModel } from './rogalo-model.js';
import { PadakHrac, FARBY_PADAK } from './padak-model.js';
import { Stupaky } from './stupaky.js';
import { Choc } from './choc.js';
import { LetV } from './aerovlek.js';
import { LetVetron } from './let-vetron.js';
import { LetLietadlo, LetVrtulnik } from './let-lietadlo.js';
import { LietadloLet } from './planes/lietadlo3d.js';
import { VetronLet } from './planes/vetron3d.js';
import { VrtulnikLet } from './planes/vrtulnik3d.js';
import { eura } from './startoviska.js';
import { AkroDym, ZDROJE } from './akro-dym.js';
import { VietorLet } from './vietor-let.js';
import { ZavesModel } from './zaves-model.js';
import { cudzia, preOstatnych } from './let-havaria.js';

/** beží hra My Planes? Tam smie z letísk lietať každý prihlásený hráč, v My Trains len majiteľ letiska Lisková. */
export const planes = () => { const H = window.MYTN_HRA; return !!(H && H.id === 'planes') || (window.MYTN_CONFIG || {}).hra === 'planes'; };
const RUKAV = [22.6, 4.85], TABULE = [[71, 109.3, 2.05], [113.1, -32.6, -1.05]];

export class LetiskoLiskova {
  static Let = Let;
  /** h = rozhranie šoféra z main.js (src/sofer.js) a cas() = spoločný čas servera */
  constructor(h) { Object.assign(this, { h, J: null, t: 0, blizko: 0, O: [], cudzie: new Map(), obj: new Map(), nechane: null }); this.misie = new RogaloMisie(h, this); this.vetry = new VietorLet(h.vietorCfg, () => h.net.raw, () => h.cas()); this.stup = new Stupaky({ scene: h.scene, land: h.land, net: h.net, cas: h.cas, E: h.E || (() => 0), sky: h.sky, vlast: () => (this.vlast ||= h.vietorCfg && h.vietorCfg.mapa ? new Vlastnosti({ url: h.vietorCfg.mapa.replace(/vietor\/?$/, 'termika/') }) : null), rok: h.rok || (() => 'leto'), poc: h.poc || (() => null), lahke: h.lahke || (() => h.touch), pilot: () => this.J && this.J.T }); this.vetry.stab = () => 1 - Math.min(1, Math.max(0, (this.stup.S * (this.stup.ter ?? 1) - 0.1) / 0.35)); /* bez termiky je vzduch stabilný: zima, ráno, inverzia */ this.choc = new Choc(this); this.id = 'liskova'; }
  /** letisko, na ktorom hráč je */
  get A() { return LETISKA[this.id]; }
  /** letiská, z ktorých sa dá vzlietnuť (menu My Planes) */
  get letiska() { return planes() ? Object.keys(LETISKA) : ['liskova']; }
  /** prepne na iné letisko, miesta sa prepočítajú */
  nastav(id) { const n = this.letiska.includes(id) ? id : 'liskova'; if (n !== this.id) { this.id = n; this.raw = null; } this.miesta(); }
  /** miesta v súradniciach scény, až keď je načítaná sieť */
  miesta() { const { net } = this.h; if (!net.raw) return false; if (this.raw === net.raw) return true; this.raw = net.raw; /* pri štarte v inej stanici sa posunie počiatok krajiny, miesta sa musia prepočítať */ this.zmaz(); this.nechane = null; this.blizko = 0; this.t = 0; const P = (q) => { const [E, N] = zoStavby(q); return [net.X((REF[0] + E / KX) * 1e7), net.Z((REF[1] + N / KY) * 1e7)]; }; const A = this.A; this.x = net.X(A.lo * 1e7); this.z = net.Z(A.la * 1e7); this.sx = net.X(A.stoj.lo * 1e7); this.sz = net.Z(A.stoj.la * 1e7); [this.rx, this.rz] = P(RUKAV); return true; }
  /** vetrový rukáv na stožiari a dve tabule pri poľnej ceste cez dráhu */
  postav() {
    const { scene, net, land } = this.h, b = new Builder(); b.rod([0, 0, 0], [0, 6.2, 0], 0.06, 0xe8e8e4, 8); b.rod([0, 6.1, 0], [0.5, 6.1, 0], 0.025, 0x8a8f94); b.rod([0, 0, 0], [0, 0.25, 0], 0.25, 0xb9b6ad, 10); const m = new THREE.MeshLambertMaterial({ vertexColors: true }), G = new THREE.Group(); G.add(new THREE.Mesh(b.build(), m)); G.position.set(this.rx, land.y(this.rx, this.rz) + 4.4, this.rz); scene.add(G); // stojí na hrebeni haly
    this.kus = []; let p = G, d = 0; const km2 = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); for (let i = 0; i < 5; i++) { const g = new THREE.CylinderGeometry(0.36 - i * 0.045, 0.32 - i * 0.045, 0.56, 12, 1, true).rotateZ(Math.PI / 2).translate(0.28, 0, 0), k = new Builder(); k.geo(g, i % 2 ? 0xf6f6f2 : 0xe8601c); const q = new THREE.Mesh(k.build(), km2), u = new THREE.Group(); u.add(q); u.position.set(d, i ? 0 : 6.1, 0); p.add(u); this.kus.push(u); p = u; d = 0.55; } this.O.push(G);
    this.tm ||= textMat(['POZOR', 'LETISKO!'], { bg: '#fff', fg: '#c01818', w: 512, h: 320 }); for (const [E, N, a] of TABULE) { const x = net.X((REF[0] + E / KX) * 1e7), z = net.Z((REF[1] + N / KY) * 1e7), t = new Builder(); t.rod([-0.55, 0, 0], [-0.55, 2, 0], 0.035, 0x8a8f94); t.rod([0.55, 0, 0], [0.55, 2, 0], 0.035, 0x8a8f94); t.box(0, 1.6, 0, 1.36, 0.86, 0.03, 0xb01616); const g = new THREE.Group(), n = new THREE.Mesh(new THREE.PlaneGeometry(1.26, 0.78), this.tm); n.position.set(0, 1.6, 0.022); g.add(new THREE.Mesh(t.build(), m), n); g.rotation.y = a; g.position.set(x, land.y(x, z), z); scene.add(g); this.O.push(g); }
  }
  zmaz() { for (const g of this.O) { this.h.scene.remove(g); g.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); } this.O = []; this.kus = null; }
  /** rogalo smie obsluhovať len majiteľ letiska (majiteľ hry 31. 12.); server polohu cudzieho rogala nezapíše */
  majitel() { return !!(this.misie.D && this.misie.D.ma); }
  /** smie hráč viesť motorové rogalo? */
  moj() { return this.majitel() || planes(); }
  /** hráč bez prihlásenia v My Planes: lieta sám a zadarmo, server sa nevolá */
  sam() { return planes() && !this.h.uid; }
  /** rogalo, ku ktorému hráč pešo prišiel */
  pri(x, z, y) { const p = this.h.peso(); if (this.J || !this.moj() || !p.on || p.vo || !this.miesta() || this.h.zamknute()) return null; const n = this.nechane && Math.hypot(x - this.nechane.x, z - this.nechane.z) < 3.2, s = !n && Math.hypot(x - this.sx, z - this.sz) < 3.4; return (n || s) && Math.abs(this.h.land.y(x, z, y) - y) < 2.5 ? { meno: this.mojStroj(), co: 'Sadnúť si a letieť', vojdi: () => this.sadni() } : this.choc.pri(x, z, y); }
  /** letiská s aerovlekom (menu My Planes) */
  get vleky() { return planes() ? Object.keys(LETISKA).filter((q) => LETISKA[q].vlek) : []; }
  /** cena vleku v €: 0 = zadarmo pre majiteľa tohto letiska, null = ešte nevieme */
  vlekCena() { const D = this.misie.D; if (this.sam()) return 0; return !D || !D.vlek ? null : (D.moje || []).includes(this.id) ? 0 : D.vlek; }
  vlekTlacidlo() { const c = this.vlekCena(); return this.vleky.includes(this.id) && c !== null ? [{ t: `Závesné rogalo s vlekom${c ? `, ${c} €` : ''}`, f: () => this.vlekom() }] : []; }
  /** závesné rogalo za motorovým: hráč stojí na začiatku trávnatej dráhy, lano je zapnuté */
  async vlekom() {
    const p = this.h.peso(), { land, net, look, online, toast } = this.h, c = this.vlekCena(), v = this.A.vlek; if (this.J || !this.vleky.includes(this.id) || c === null || !p.on || p.vo) return null; if (c && this.misie.D.eur < c) return toast(`Vlek stojí ${c} € a toľko na účte nemáš.`, 'bad'); if (this.ideVlek) return; this.ideVlek = 1; const id = this.id, c0 = Math.cos(v.smer), s0 = Math.sin(v.smer);
    try { await this.naMiesto(v.lo + (2 * c0 + s0) / KX, v.la + (2 * s0 - c0) / KY, () => [net.X(v.lo * 1e7), net.Z(v.la * 1e7)]); } catch (e) { return toast(this.h.esc(e.message || 'Skús to znova.'), 'bad'); } finally { this.ideVlek = 0; }
    const x = net.X(v.lo * 1e7), z = net.Z(v.la * 1e7); if (this.J || this.id !== id || !p.on || p.vo || Math.hypot(p.x - x, p.z - z) > 30) return; if (!land.at(x, z)) return toast('Dráha sa ešte načítava, skús to o chvíľu.');
    this.nechane = null; this.pan = 0; this.h.volby.ukaz('rogalo', null); this.J = p.auto = new (stroj('vetron') ? LetVetron : LetV)(this, { x, z, y: land.y(x, z), a: v.smer, v: 0, p: 0, r: 0 }); look.yaw = v.smer; look.pitch = -0.1; this.h.zmena(); if (online()) online().skor(); if (c) toast(`Vlek stojí ${c} €, zaplatíš ho až po odlepení.`); return this.J;
  }
  /** chodec na letisku: čo má urobiť, aby letel */
  pesi(p) {
    if (this.choc.pesi(p)) { this.pan = 1; return; }
    const { volby, S, touch, klaves } = this.h, D = Math.hypot(p.x - this.sx, p.z - this.sz), tu = S.run && p.on && !p.vo && !p.auto && this.blizko && D < 260 && !this.h.zamknute(); if (!tu) { if (this.pan) { this.pan = 0; volby.ukaz('rogalo', null); } return; } this.pan = 1; const pri = D < 3.4, V = this.misie.vysledok(); if (V) return volby.ukaz('rogalo', V);
    const spat = S.cest ? [{ t: 'Späť na nástupište', f: () => p.naPeron() }] : [];
    const A = this.A, naChoc = this.id === 'liskova' ? (planes() ? this.choc.miesta_.map((M) => ({ t: M.n + (M.cena ? ', ' + eura(M.cena) : ''), f: () => this.choc.letiet(M.id) })) : [{ t: 'Na Predný Choč k rogalistom', f: () => this.choc.letiet() }]) : [];
    if (!this.moj()) return volby.ukaz('rogalo', { nadpis: 'Letisko Lisková', text: this.h.uid && !this.misie.D ? 'Overujem, či je letisko tvoje…' : 'Lietať na rogale môže len majiteľ letiska. Letisko si kúpiš v časti Moje impérium, na mape klikni na Letisko Lisková.', volby: [...naChoc, ...spat] });
    volby.ukaz('rogalo', { nadpis: A.n, text: `<b>Teraz:</b> ${pri ? `Sadni si do rogala ${touch ? 'tlačidlom dole' : 'klávesom ' + klaves('ukon')} a leť.${A.dr ? ' ' + A.dr : ''}${this.id === 'liskova' ? this.misie.veta() : ''}` : `Choď k motorovému rogalu ${A.kde}, je ${km(Math.max(10, D))} od teba.`}`, volby: [...(pri ? [{ t: 'Letieť', main: 1, f: () => this.sadni() }, ...(this.id === 'liskova' ? this.misie.tlacidla() : [])] : [{ t: 'Prejsť k rogalu', f: () => this.naLetisko() }]), ...this.vlekTlacidlo(), ...naChoc, ...spat] });
  }
  /** m = misia zo src/rogalo-misie.js */
  sadni(m = null) {
    const p = this.h.peso(), { land, look, online, toast } = this.h; if (this.J || !this.moj() || !p.on || p.vo) return null; const n = !m && this.nechane && Math.hypot(p.x - this.nechane.x, p.z - this.nechane.z) < 6 ? this.nechane : null, x = n ? n.x : this.sx, z = n ? n.z : this.sz; this.nechane = null; this.pan = 0; this.h.volby.ukaz('rogalo', null); this.J = p.auto = new (stroj('lietadlo') ? LetLietadlo : stroj('vrtulnik') ? LetVrtulnik : Let)(this, { x, z, y: land.y(x, z, p.y), a: n ? n.a : this.A.stoj.smer, v: 0, p: 0, r: 0, ot: 0 }, m); look.yaw = this.J.T.a; look.pitch = -0.13; this.h.zmena(); if (online()) online().skor(); if (!m) toast(this.h.touch ? 'Kruhom vľavo dole letíš: hore plyn a stúpanie, dole klesanie a brzda, do strán zatáčanie.' : 'W = plyn a stúpanie, S = klesanie a brzda, A a D = zatáčanie, C = pohľad.'); return this.J;
  }
  koniec(nechaj = null) { const J = this.J, p = this.h.peso(); if (!J) return; this.J = p.auto = null; J.uprac(); p.way = null; this.nechane = nechaj; this.h.zmena(); const on = this.h.online(); if (on) on.skor(); }
  /** z karty v Mojom biznise, zo stanice alebo z menu My Planes (kam = id letiska): rozbehnutú jazdu to nesmie prerušiť */
  async letiet(kam = 'liskova', t = '') { if (typeof kam !== 'function') { const id = this.letiska.includes(kam) ? kam : 'liskova'; t = `Ideš na letisko ${LETISKA[id].n.slice(8)}…`; kam = () => this.naLetisko(id); } const { S, toast, esc } = this.h, p = this.h.peso(); if (this.J) return; if (S.run && !((S.cest || (this.h.volny && this.h.volny())) && p.on && !p.vo && !p.auto)) return toast('Najprv dokonči jazdu alebo vystúp z vlaku, potom môžeš ísť na letisko.', 'bad'); toast(t); this.misie.tN = 0; /* možno ho práve kúpil */ try { await kam(); } catch (e) { toast(esc(e.message || 'Skús to znova.'), 'bad'); } }
  /** tlačidlo do panela cestujúceho v stanici Lisková zastávka */
  tlacidlo() { const p = this.h.peso(); if (this.J || !this.moj() || !this.miesta() || !p.on || p.vo || p.auto) return null; const s = (this.sta ||= this.h.net.stations.find((q) => q.name === 'Lisková zastávka')); return s && Math.hypot(s.x - p.x, s.z - p.z) < 300 ? { t: 'Na letisko k rogalu', f: () => this.letiet() } : null; }
  /** hráč sa ocitne pešo pri rogale na letisku */
  async naLetisko(id = this.id) { this.choc.leto(false); this.nastav(id); const s = this.A.stoj, c = Math.cos(s.smer), n = Math.sin(s.smer); /* vľavo vzadu pri krídle */ await this.naMiesto(s.lo + (this.id === 'liskova' ? -2.2 : -2.4 * c + n) / KX, s.la + (this.id === 'liskova' ? 1.6 : -2.4 * n - c) / KY, () => [this.sx, this.sz]); }
  /** presun pešo na miesto na mape, hráč pozerá na bod kam(), ktorý sa počíta až po načítaní stanice; ďaleko od načítanej krajiny sa začne v stanici pri letisku */
  async naMiesto(lon, lat, kam) { const { S, net, land, cestStart, presunBod, peso, look } = this.h; const daleko = net.raw && Math.hypot((lon - net.raw.lon) * net.raw.kx, (lat - net.raw.lat) * net.raw.ky) > 40000; if (!S.run || !peso().on || peso().vo || (daleko && planes())) await cestStart(net.stations.findIndex((s) => s.name === this.A.st)); await presunBod(lon, lat); this.miesta(); this.choc.miesta(); const [cx, cz] = kam(); look.yaw = Math.atan2(-(cx - peso().x), -(cz - peso().z)); this.nechane = null;
    const p = peso(); for (let i = 0; i < 200 && p.on && !p.auto && !land.at(p.x, p.z); i++) { p.y = p.oko = 0; p.vy = 0; p.drzY = 1; await new Promise((r) => setTimeout(r, 100)); } if (p.on && !p.auto && land.at(p.x, p.z)) { p.y = p.oko = land.y(p.x, p.z); p.vy = 0; p.drzY = 0; } }
  // ------------------------------------------------------------ každý snímok
  krok(dt) {
    const { S, center, land, cas } = this.h, p = this.h.peso(); if (!this.miesta()) return; if (!S.run && this.J) { if (this.J.m) this.J.m.prerus('koniec'); this.koniec(); } if ((this.t -= dt) <= 0) { this.t = 0.7; const D = Math.hypot(center.x - this.x, center.z - this.z), li = this.id === 'liskova', b = D < 2600 && !!land.at(this.sx, this.sz) && (!li || !!land.at(this.rx, this.rz)); if (b && li && !this.O.length && land.at(this.x + 71, this.z - 109)) this.postav(); else if ((D > 3200 || !li) && this.O.length) this.zmaz(); this.blizko = b; this.okolie = ((li || planes()) && D < 3200) || this.choc.blizko; if (this.nechane && !p.on) this.nechane = null; this.misie.tik(0.7); this.pesi(p); }
    if (this.kus && this.blizko) { const t = cas(), v = 0.55 + 0.25 * Math.sin(t * 0.21) + 0.12 * Math.sin(t * 1.3); this.kus.forEach((k, i) => { k.rotation.set(0, i ? 0.06 * Math.sin(t * 2.6 - i) : 0.5 + 0.25 * Math.sin(t * 0.13), -(1 - v) * (i ? 0.16 : 0.75) + 0.05 * Math.sin(t * 5 - i * 0.9)); }); }
    const st = this.J ? null : this.nechane, vid = this.blizko || st; if (vid) { this.stoj ||= new RogaloModel(this.h.scene); if (st || !this.J) { const x = st ? st.x : this.sx, z = st ? st.z : this.sz; this.stoj.daj({ x, z, y: land.y(x, z), a: st ? st.a : this.A.stoj.smer, p: 0, r: 0, ot: 0 }, 0, null); } else this.stoj.skry(); } else if (this.stoj) this.stoj.skry();
    if (this.stoj && !this.J && !p.on && !this.blizko) this.stoj.skry(); if (this.dym) this.dym.krok(dt, this.h.net.raw); this.ostatni(dt); this.mojDym(); this.stup.krok(dt); this.choc.krok(dt);
  }
  /** farba akrobatického dymu hráča '#rrggbb', null = nemá ho kúpený (Hangár v My Planes) */
  dymFarba() { const H = window.MYTN_HRA; return (H && H.dym && H.dym()) || null; }
  /** kláves stieračov alebo tlačidlo v paneli: zapne a vypne dym */
  dymPrepni() { const J = this.J; if (!J || J.caka || !this.dymFarba()) return; J.dym = J.dym ? 0 : 1; this.h.toast(J.dym ? (J.let ? 'Dym je zapnutý.' : 'Dym je zapnutý, začne po odlepení.') : 'Dym je vypnutý.'); J.panel(); const o = this.h.online(); if (o) o.skor(); }
  /** model stroja podľa druhu a id z hangára, pre cudzie lietadlá online aj pre skúšky; neznámy druh = motorové rogalo */
  modelStroja(druh, id, lod = 1) { const s = this.h.scene; try { if (druh === 'lietadlo') return new LietadloLet(s, { id, lod }); if (druh === 'vetron') return new VetronLet(s, { id, lod }); if (druh === 'vrtulnik') return new VrtulnikLet(s, { id, lod }); } catch (e) { /* neznámy stroj */ } return druh === 'zaves' ? new ZavesModel(s, 0) : new RogaloModel(s); }
  /** čím hráč z letiska poletí: lietadlo alebo vrtuľník z hangára, inak motorové rogalo */
  mojStroj() { const S = stroj('lietadlo') || stroj('vrtulnik'); return (S && S.n) || 'Motorové rogalo'; }
  vgPrepni() { const J = this.J; if (J && J.vgPrepni) J.vgPrepni(); }
  dymTlacidlo() { const J = this.J; return J && this.dymFarba() ? [{ t: (J.dym ? 'Vypnúť dym' : 'Zapnúť dym') + (this.h.touch ? '' : ` (${this.h.klaves('wiper')})`), f: () => this.dymPrepni() }] : []; }
  pustDym(id, T, b, farba, zem) { this.dym ||= new AkroDym(this.h.scene, this.h.lahke()); const g = zem ?? T.y, q = this.vetry.daj(T, T.y - g, g, false); this.dym.pust(id, T, b ? ZDROJE.zaves : ZDROJE.motor, farba, q && q.w); }
  mojDym() { const J = this.J, f = J && J.dym && J.let && !J.uz && this.dymFarba(); if (!f) return; this.dym ||= new AkroDym(this.h.scene, this.h.lahke()); this.dym.pust('ja', J.T, J.nazov ? ZDROJE.zaves : ZDROJE.motor, parseInt(f.slice(1), 16), J.vt); }
  /** počasie, v ktorom hráč lieta: 'zive' alebo id predvoľby My Planes; posiela sa len ako údaj, online svet je spoločný a piloti sa vidia vždy (majiteľ 1. 1. 2027) */
  pocasieId() { const H = window.MYTN_HRA, q = planes() && H.predvolba && H.predvolba(); return (q && q.id) || 'zive'; }
  /** rogalá ostatných hráčov, medzi správami letia ďalej svojou rýchlosťou */
  ostatni(dt) {
    const on = this.h.online(), { net, center, land } = this.h, je = new Set(); for (const q of (on && on.auta) || []) { if (q.t !== 'rogalo' || this.obj.has(q.id)) continue; const vek = q.vek + (performance.now() - (on.tAuta || 0)) / 1000; if (vek > 25) continue; const e = Math.min(vek, 5) * q.v, X = net.X(q.x * 1e7) - Math.sin(q.a) * e, Z = net.Z(q.y * 1e7) - Math.cos(q.a) * e; if (Math.hypot(X - center.x, Z - center.z) > 4000) continue; je.add(q.id); let g = this.cudzie.get(q.id); if (g && g.b !== !!q.b) { g.M.uprac(); g = null; } if (!g) this.cudzie.set(q.id, (g = { b: !!q.b, M: q.b ? new ZavesModel(this.h.scene, q.id) : new RogaloModel(this.h.scene), T: { x: X, z: Z, y: (q.h || 0) - net.raw.h0, a: q.a, p: 0, r: 0, ot: 1 } })); const T = g.T, j = 1 - Math.exp(-dt * 1.8), da = uhol(q.a - T.a); T.x += -Math.sin(T.a) * q.v * dt; T.z += -Math.cos(T.a) * q.v * dt; T.x += (X - T.x) * j; T.z += (Z - T.z) * j; T.y += ((q.h || 0) - net.raw.h0 - T.y) * j; T.a += da * Math.min(1, dt * 2); T.r += (stred(-da * 1.4, -0.5, 0.5) - T.r) * Math.min(1, dt * 2); const m = land.at(T.x, T.z), z = m ? m[0] : null; if (z !== null && T.y < z) T.y = z; T.ot = q.v > 2 ? 1 : 0.4; T.let = q.z; T.v = q.v; g.M.daj(T, dt, z); if (q.hv || g.hv) cudzia(this.h, g, q.hv, dt, z); /* havária iného pilota */ if (q.dy && q.z) this.pustDym(q.id, T, q.b, q.dy, z); }
    this.zive(dt, je);
    for (const [id, g] of this.cudzie) if (!je.has(id)) { if (g.hv) cudzia(this.h, g, null, 0, null); g.M.uprac(); this.cudzie.delete(id); }
  }
  /** Rýchla cesta cez server premávky (server/premavka/SYNCHRONIZACIA.md): moje lietadlo ako správa som. Vráti null, keď hráč neletí, inak { t: 'lietadlo', d, ms }; ms = o koľko ju poslať znova.
   *  e: 1 letí, 2 dym, 4 na bruchu, 8 vo vleku, 16 prepadá, 32 napnutá plachta, 64 rogalo na ramenách; m: 'motor' alebo 'zaves' */
  som() {
    const J = this.J; if (!J || J.caka) return null; const r = this.h.net.raw, T = J.T, t = performance.now(), a = uhol(T.a), S = this.sm || (this.sm = { a, t }), ds = (t - S.t) / 1000; if (ds > 0.2) { S.w = stred(uhol(a - S.a) / ds, -3, 3); S.a = a; S.t = t; }
<<<<<<< HEAD
    const e = (J.let ? 1 : 0) | (J.dym && J.let && this.dymFarba() ? 2 : 0) | (T.brucho ? 4 : 0) | (J.vlecie ? 8 : 0) | (T.pad ? 16 : 0) | ((T.vg || 0) > 0.4 ? 32 : 0) | (T.start && T.start.zd > 0.5 ? 64 : 0) | (T.pk && T.pk.n > 0.5 ? 128 : 0) /* padák: plachta je hore */;
    return { t: 'lietadlo', ms: T.v < 0.3 && !J.let ? 5000 : !J.let || T.v < 8.3 || (J.ag || 0) < 15 ? 250 : 1000, d: { x: +(r.lon + T.x / r.kx).toFixed(6), y: +(r.lat - T.z / r.ky).toFixed(6), z: +(T.y + r.h0).toFixed(1), a: +a.toFixed(3), v: +T.v.toFixed(1), vz: +(J.let ? J.vz || 0 : 0).toFixed(1), w: +(S.w || 0).toFixed(2), n: +(T.r || 0).toFixed(2), s: +(T.p || 0).toFixed(2), e, m: J.druh ? J.druh + (J.S && J.S.id ? '-' + J.S.id : '') : J.nazov ? 'zaves' : 'motor' } };
=======
    const e = (J.let ? 1 : 0) | (J.dym && J.let && this.dymFarba() ? 2 : 0) | (T.brucho ? 4 : 0) | (J.vlecie ? 8 : 0) | (T.pad ? 16 : 0) | ((T.vg || 0) > 0.4 ? 32 : 0) | (T.start && T.start.zd > 0.5 ? 64 : 0);
    return { t: 'lietadlo', ms: T.v < 0.3 && !J.let ? 5000 : !J.let || T.v < 8.3 || (J.ag || 0) < 15 ? 250 : 1000, d: { x: +(r.lon + T.x / r.kx).toFixed(6), y: +(r.lat - T.z / r.ky).toFixed(6), z: +(T.y + r.h0).toFixed(1), a: +a.toFixed(3), v: +T.v.toFixed(1), vz: +(J.let ? J.vz || 0 : 0).toFixed(1), w: +(S.w || 0).toFixed(2), n: +(T.r || 0).toFixed(2), s: +(T.p || 0).toFixed(2), e, ...(preOstatnych(J) ? { hv: preOstatnych(J) } : {}), m: J.druh ? J.druh + (J.S && J.S.id ? '-' + J.S.id : '') : J.nazov ? 'zaves' : 'motor' } };
>>>>>>> c4279f97
  }
  /** správa obj zo servera premávky: O = [{ i hráč, t druh, o vek údaja v ms, d }], X = hráči, ktorí zmizli. Berú sa len lietadlá, ostatné patrí iným. */
  prijmi({ O = [], X = [] } = {}) { const t = performance.now(), ja = this.h.uid || 0; for (const q of O) if (q && q.t === 'lietadlo' && q.d && q.i !== ja) this.obj.set(q.i, { d: q.d, t: t - (q.o || 0) }); for (const i of X) this.obj.delete(i); }
  /** cudzie lietadlá z rýchlej cesty: medzi údajmi sa dopočítajú z rýchlosti, stúpania a zatáčania, k novému údaju sa mäkko dotiahnu */
  zive(dt, je) {
    const { net, center, land } = this.h, t = performance.now();
    for (const [id, o] of this.obj) {
      const d = o.d, vek = (t - o.t) / 1000; if (vek > 12) { this.obj.delete(id); continue; } const e = Math.min(vek, 3), let_ = d.e & 1, a = d.a + (d.w || 0) * e, am = d.a + (d.w || 0) * e / 2, X = net.X(d.x * 1e7) - Math.sin(am) * d.v * e, Z = net.Z(d.y * 1e7) - Math.cos(am) * d.v * e, Y = (d.z || 0) - net.raw.h0 + (let_ ? (d.vz || 0) * e : 0); if (Math.hypot(X - center.x, Z - center.z) > 6000) continue;
      je.add(id); const [dr, sid] = String(d.m || 'motor').split('-'), b = dr === 'zaves' ? 1 : d.m; let g = this.cudzie.get(id); if (g && g.b !== b) { g.M.uprac(); g = null; } if (!g) this.cudzie.set(id, (g = { b, pk: dr === 'padak', M: dr === 'padak' ? new PadakHrac(this.h.scene, FARBY_PADAK[Math.abs(id | 0) % FARBY_PADAK.length]) : dr === 'zaves' ? new ZavesModel(this.h.scene, id) : this.modelStroja(dr, sid), T: { x: X, z: Z, y: Y, a, p: d.s || 0, r: d.n || 0, ot: 1 } }));
      const T = g.T, j = 1 - Math.exp(-dt * 5), k = Math.min(1, dt * 6), skok = Math.hypot(X - T.x, Z - T.z) > 60; T.a += (d.w || 0) * dt; T.x += -Math.sin(T.a) * d.v * dt; T.z += -Math.cos(T.a) * d.v * dt; T.y += (let_ ? d.vz || 0 : 0) * dt; if (skok) { T.x = X; T.z = Z; T.y = Y; T.a = a; } else { T.x += (X - T.x) * j; T.z += (Z - T.z) * j; T.y += (Y - T.y) * j; T.a += uhol(a - T.a) * j; }
<<<<<<< HEAD
      T.r += ((d.n || 0) - T.r) * k; T.p += ((d.s || 0) - T.p) * k; const m = land.at(T.x, T.z), z = m ? m[0] : null; if (z !== null && (T.y < z || !let_)) T.y = z; T.ot = d.v > 2 ? 1 : 0.4; T.let = let_; T.v = d.v; T.vz = d.vz || 0; T.brucho = d.e & 4 ? 1 : 0; T.pad = d.e & 16 ? 1 : 0; T.vg = d.e & 32 ? 1 : 0; T.start = d.e & 64 ? { zd: 1, nes: 0, nk: d.n || 0 } : null; if (g.pk) { const c = d.e & 128 ? 1 : 0.02, P = (T.pk ||= { n: c, f: c > 0.5 ? 1 : 0, k: 0 }); P.n += (c - P.n) * Math.min(1, dt * 0.9); P.f += ((c > 0.5 ? 1 : 0) - P.f) * Math.min(1, dt * 1.2); } g.M.daj(T, dt, z); if (d.e & 2 && let_) this.pustDym(id, T, dr === 'zaves', 1, z);
=======
      T.r += ((d.n || 0) - T.r) * k; T.p += ((d.s || 0) - T.p) * k; const m = land.at(T.x, T.z), z = m ? m[0] : null; if (z !== null && (T.y < z || !let_)) T.y = z; T.ot = d.v > 2 ? 1 : 0.4; T.let = let_; T.v = d.v; T.vz = d.vz || 0; T.brucho = d.e & 4 ? 1 : 0; T.pad = d.e & 16 ? 1 : 0; T.vg = d.e & 32 ? 1 : 0; T.start = d.e & 64 ? { zd: 1, nes: 0, nk: d.n || 0 } : null; g.M.daj(T, dt, z); if (d.hv || g.hv) cudzia(this.h, g, d.hv, dt, z); /* havária iného pilota */ if (d.e & 2 && let_) this.pustDym(id, T, dr === 'zaves', 1, z);
>>>>>>> c4279f97
    }
  }
  /** ostatní vo vzduchu: hráči a rogalista nad Predným Chočom */
  voVzduchu() { const o = []; for (const g of this.cudzie.values()) if (g.T.let) o.push(g.T); if (this.choc.npc) o.push(this.choc.npc); return o; }
  /** rogalo hráča pre server a mapu v tvare auta */
  moje() { const J = this.J; if (!J) return null; const r = this.h.net.raw, T = J.T, on = this.h.online(); return { id: this.h.uid || 0, meno: this.h.meno || '', x: +(r.lon + T.x / r.kx).toFixed(6), y: +(r.lat - T.z / r.ky).toFixed(6), a: +uhol(T.a).toFixed(3), v: +T.v.toFixed(1), t: 'rogalo', k: 0, c: 0, n: J.nazov || 'Rogalo', ...(J.nazov ? { b: 1 } : {}), ...(planes() ? { pl: 1 } : {}), ...(this.pocasieId() === 'zive' ? { zp: 1 } : { po: this.pocasieId() }), h: Math.round(T.y + r.h0), z: J.let, ...(preOstatnych(J) ? { hv: preOstatnych(J) } : {}), ...(J.dym && J.let && this.dymFarba() ? { dy: 1 } : {}), ciel: -1, vek: 0, ...(on && !on.ukaz ? { taj: 1 } : {}) }; }
}
