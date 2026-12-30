// Depo: hala, v ktorej hráč kupuje rušne a vozne, upravuje ich, maľuje na ne a skladá si vlastné súpravy. Správca tu upravuje modely.
import { draha } from './brzda.js';
import { KAT_RUSNE, KAT_VOZNE, katRusna, katVozna, abc } from './kategorie.js';
import * as THREE from 'three';
import { RUSNE, najdiRusen } from './modely/rusne/index.js';
import { VAGONY } from './modely/vagony/index.js';
import { Vlak, PODLAHA, paletaMojho, paletaVnutra } from './vlak.js';
import { hala, smie, HALA } from './hala.js';
import { farbyRusna, nafarbi } from './farby.js';
import { celkom, prejdi, rozloz, dielSek } from './dvojica.js';
import { Zrkadla, sirkaR } from './zrkadla.js';
import { HM } from './modely/vagony/materialy.js';
import { zahrej, hotovy } from './lenive.js';
import { postupHtml } from './start.js';
import { suma } from './misie.js';
import { zalozky, oVyrobe } from './historia.js';
import { popis } from './historia-viac.js';
import { STANICE_S_DEPOM } from './opravy.js';
import { stupne, zaspinRusen, zaspinVozne } from './spina.js';
import { ZivotDepa } from './zivot-depa.js';
import { DepoPeso } from './depo-peso.js';
import { Podlaha } from './depo-podlaha.js';
import { Mechanici, praceNa } from './mechanici.js';
import { CASTI, lacnejsie, najviac, ponuka, treba } from './stav.js';
import NAHLADY from '../data/nahlady.json';
import { typ, vzhlad, nastavVzhlad, cenaUprav } from './moje.js';
import { KRESBY, ukazka } from './kresby.js';
import { Builder } from './build.js';
import { Zoradenie, cipy, naftovy } from './zoradenie.js';

const pozic = (G) => G.pozicane || [];
import { GRAF, PISMA, PRUHY, LAKY, REZIM } from './nalepky.js';
import { POLIA, model, pouzi, povodne } from './upravy-modelov.js';

const VZORY = [['Pôvodný', null], ['Modrý', { hlavna: '#1d4f91', kabina: '#8fa3b5' }], ['Zelený', { hlavna: '#2c6b3f', pas: '#e8dfb8', kabina: '#d9cf9f' }], ['Žltý', { hlavna: '#e0a315', pas: '#20344f', kabina: '#e0a315', ram: '#20344f' }], ['Čierny', { hlavna: '#22262a', pas: '#c8322a', kabina: '#3b4043', ram: '#22262a' }], ['Retro', { hlavna: '#b3151b', pas: '#f0e6cc', kabina: '#b3151b', ram: '#8e1116' }]];
const LX = 0, VZ = 4.2, LZ = 1.6, CELO = -14; // jednotky z viacerých dielov stoja celé, čelom kúsok za bránou
const CHODZA = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyQ: 'u', KeyE: 'd' };
const kopia = (o) => JSON.parse(JSON.stringify(o || {})), cis = (n, d = 0) => n.toLocaleString('sk-SK', { maximumFractionDigits: d });
const VRSTVA = { text: 'Nápis', graf: 'Kresba', pruh: 'Pruh', sprej: 'Sprej' };
const RAY = new THREE.Raycaster(), BOD = new THREE.Vector2();
/** úzkorozchodné vozidlo stojí v hale na vlastných koľajniciach položených na podvaloch medzi bežnou koľajou */
function uzkaKolaj(s, z) { const b = new Builder(), r = s.rozchod / 2000 + 0.035, l = s.len / 2 + 1.2; for (const q of [-1, 1]) b.box(q * r, -0.025, z, 0.055, 0.05, 2 * l, 0x9a948c).box(q * r, -0.07, z, 0.1, 0.04, 2 * l, 0x5c4a3e); for (let i = -l + 0.3; i < l; i += 0.62) b.box(0, -0.13, z + i, 1.36, 0.09, 0.2, 0x5a4a3a); return new THREE.Mesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 })); }
export class Depo {
  /** h = { app, renderer, cam, cabCam, svetla, esc, store, touch, cfg, cab(), ukaz(id rušňa), model(), farby(), api(telo) → stav garáže, hraj({ rus, supr }), menu(), zmenene(id), post } */
  constructor(h) { this.h = h; this.otv = false; this.prog = []; this.dr = new Set(); this.P = { x: 5.6, y: 2.6, z: -13.5, yaw: 0, pitch: 0 }; this.vnutri = null; this.karta = ''; this.co = null; this.up = null; this.sup = null; this.kat = { r: '', v: '' }; this.obch = 'r'; this.kv = 1; this.zor = new Zoradenie(h.store); this.pesi = new DepoPeso(this); this.html(); }
  get G() { return (this.h.cfg.hrac && this.h.cfg.hrac.garaz) || { vozidla: [], supravy: [], ceny: null }; }
  get penaze() { const p = this.h.cfg.hrac && this.h.cfg.hrac.profil; return p ? p.peniaze : 0; }
  vozidlo(kod) { return this.G.vozidla.find((v) => v.kod === kod) || pozic(this.G).find((v) => v.kod === kod); }
  /** cenník úprav do vety */
  cenyText(r) { const C = this.G.ceny || this.h.cfg.cenyUprav, i = r ? 0 : 1; return [['Náter', C.plocha[i] + ' € za plochu'], ['Lak', C.lak[i] + ' €'], ['Kresba cez celé vozidlo', suma(Math.min(...Object.values(C.kresba).map((q) => q[i]))) + ' až ' + suma(Math.max(...Object.values(C.kresba).map((q) => q[i])))], ['Nápis', C.text[i] + ' €'], ['Grafity a kresby', C.graf[i] + ' €'], ['Pruh', C.pruh[i] + ' €'], ['Voľný sprej', C.sprej[i] + ' €'], [r ? 'Výkon' : 'Vnútro', r ? C.vykon[0] + ' % ceny za stupeň' : C.vnutro[1] + ' € za plochu'], ['Brzdy', C.brzdy[i] + ' % ceny za stupeň']]; }

  // ---------------------------------------------------------------- scéna
  postav() {
    const s = this.scene = new THREE.Scene(), R = this.h.renderer; s.background = new THREE.Color(0xbcd6e6); s.fog = new THREE.Fog(0xbcd6e6, 90, 620);
    const H = hala(); s.add(H.G); this.zavadza = H.zavadza; this.hemi = new THREE.HemisphereLight(0xf2f7ff, 0x8a8375, 1.15); s.add(this.hemi);
    const d = this.slnko = new THREE.DirectionalLight(0xfff1d8, 2.6); d.position.set(-26, 38, -52); d.target.position.set(0, 0, -2); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -34, right: 34, top: 30, bottom: -30, near: 10, far: 130 }); d.shadow.bias = -0.0006; d.shadow.normalBias = 0.04; s.add(d, d.target);
    this.lampy = [-9, 7, 23].flatMap((z) => [-5.25, 5.25].map((x) => { const l = new THREE.PointLight(0xffe6bd, z < 20 ? 62 : 0, 26, 1.6); l.position.set(x, 6.5, z); s.add(l); return l; }));
    this.gL = new THREE.Group(); this.gL.position.set(LX, 0, LZ); this.gV = new THREE.Group(); this.gV.position.set(LX, 0, VZ); s.add(this.gL, this.gV); this.vlak = new Vlak(this.gV, null); const Po = (this.podl = new Podlaha(H.G, () => this.stoja())), ch = { zem: (x, z) => Po.zem(x, z), trasa: (...a) => Po.trasa(...a) }; this.mech = new Mechanici(s, ch); this.zivot = new ZivotDepa(s, ch);
    // zrkadlá ako v jazde, kabína vystaveného vozidla je prázdna; S je stav, ktorý trieda zrkadiel inak číta z jazdy
    const h = this.h, m = () => h.model(); this.zS = { run: true, havaria: null, flip: 1, view: 1 }; this.zrk = new Zrkadla({ scene: s, renderer: R, S: this.zS, id: () => m().zaklad || m().id, cab: () => h.cab(), nizka: h.nizka, sirka: () => sirkaR(m().id, m().spec) }); this.zO = { position: new THREE.Vector3(), quaternion: new THREE.Quaternion() };
  }
  /** odlesky haly na vozidlách; prazdne = len zástupný obraz rovnakého druhu, aby sa programy dali zadať skôr, než sú odlesky hotové */
  odlesky(prazdne) { const s = this.scene, von = [this.gL, this.gV], pm = new THREE.PMREMGenerator(this.h.renderer); for (const g of von) g.visible = false; const t = pm.fromScene(prazdne ? new THREE.Scene() : s, 0.03, 0.5, 400), o = this.odl; for (const g of von) g.visible = true; s.environment = t.texture; s.environmentIntensity = 0.55; pm.dispose(); if (o) o.dispose(); this.odl = t; this.odlOk = !prazdne; if (!prazdne) this.hemi.intensity = 0.75; }
  /** zadá karte programy všetkého, čo je v hale vidno; nič sa pri tom nekreslí, karta ich pripravuje súbežne. odl = pre obraz odleskov, ten má iné nastavenie farieb a kreslí sa bez vozidla */
  zadaj(odl) {
    const R = this.h.renderer, s = this.scene, pred = new Set(R.info.programs), O = [], V = { traverse: (f) => O.forEach(f), traverseVisible() {} }; s.traverseVisible((o) => { if (o.isMesh || o.isPoints || o.isLine || o.isSprite) O.push(o); });
    if (odl) { const t = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType }); R.setRenderTarget(t); try { R.compile(V, this.h.cam, s); } finally { R.setRenderTarget(null); t.dispose(); } this.odlesky(true); } else R.compile(V, this.h.cam, s);
    this.prog.push(...R.info.programs.filter((p) => !pred.has(p)));
  }
  /** koľko z nich ešte nie je hotových; v menu je čas, preto si ich karta aj vyskúša nanečisto, aby prvé kreslenie nestálo */
  caka(skus) { if (skus) zahrej(this.h.renderer, 1); return this.prog.reduce((a, p) => a + ((skus ? hotovy(p) : p.isReady()) ? 0 : 1), 0); }
  /** v hlavnom menu, keď hráč chvíľu nič nerobí, sa hala pripraví vopred, vždy len jeden krok naraz */
  vopred() {
    const t = performance.now(); if (this.vop === 3 || this.otv || this.prip || this.h.touch || document.hidden || t - (this.vopK || 0) < 300) return; this.vopK = t; if (!this.vopT) { this.vopT = performance.now(); for (const u of ['pointerdown', 'pointermove', 'keydown', 'wheel']) addEventListener(u, () => { this.vopT = performance.now(); }, { passive: true, capture: true }); } if (performance.now() - this.vopT < 2500) return;
    if (!this.scene) { this.postav(); this.vop = 1; } else if (this.vop === 1) { this.zadaj(true); this.zadaj(); this.vop = 2; } else if (this.vop === 2) { if (this.caka(true)) return; if (!this.odlOk) this.odlesky(); this.vop = 3; }
  }
  /** otvorenie po častiach pod obrazovkou načítania: stav(p, text) posúva pásik, dych() nechá prehliadač kresliť. Karta pripravuje programy súbežne, hra na ne nečaká zaseknutá. */
  async priprav(stav, dych) { try { await this.postupne(stav, dych); } finally { this.prip = false; } }
  async postupne(stav, dych) {
    stav(0.05, 'Otváram bránu depa…'); await dych(); if (!this.scene) this.postav(); if (!this.odl) this.zadaj(true); stav(0.2, 'Pristavujem vozidlo do haly…'); await dych();
    this.prip = true; this.otvor(); this.krok(0.016); stav(0.3, 'Rozsvecujem lampy v hale…'); await dych(); this.zadaj();
    for (const t0 = performance.now(); performance.now() - t0 < 60000;) { const n = this.caka(), c = this.prog.length; if (!n) break; stav(0.35 + 0.5 * Math.max(1 - n / c, 1 - Math.exp(-(performance.now() - t0) / 9000)), `Leštím vozidlo a halu… ${c - n} z ${c}`); await dych(); }
    stav(0.9, 'Posledné úpravy…'); await dych(); if (!this.odlOk) { this.odlesky(); stav(0.95); await dych(); }
    this.tZm = performance.now(); this.prip = false; this.kresli(); stav(1, 'Hotovo'); await dych();
  }
  /** rušeň do haly; id = číslo radu alebo kód vlastného */
  dajRusen(id) {
    this.gL.clear(); this.L = null; this.zNove = 0; if (!id) return; this.h.ukaz(id); const m = this.h.model(), L = this.L = m.exterier(); rozloz(L, m.spec, L.par ? CELO - LZ + m.spec.len / 2 : 0); const zc = L.body.position.z + LZ - m.spec.len / 2; this.rozsah = [zc, zc + celkom(m.spec)]; this.gL.add(L.body, ...L.bogies); if (m.spec.rozchod) this.gL.add(uzkaKolaj(m.spec, zc)); if (L.zberac) L.zberac(0); L.lamps.forEach((l, k) => { l.white.visible = !k; l.red.visible = !!k; }); for (const o of [L.body, ...(L.par ? [L.par.body] : [])]) o.traverse((q) => { if (q.isMesh) q.receiveShadow = true; }); nafarbi(L, m, null); if (this.h.cab().dvojity) this.h.cab().nastavSek(0); this.gL.add(this.zrk.G); this.zNove = 1;
  }
  /** vlastný rušeň zmizne len pri pohľade z kabíny, v zrkadle ho vidno */
  ukazL(v) { this.L.body.visible = v; this.L.bogies.forEach((b) => { b.visible = v; }); }
  /** zrkadlá sú na strane stanovišťa, pri ktorom hráč stojí */
  zrkadla(cam) {
    if (!this.L) return; const c = this.h.cab(), S = this.zS, V = this.vnutri === 'rusen', i = V ? (c.dvojity ? (c.sek === 1 ? 1 : 0) : this.K.z < (c.os || 0) ? 0 : 1) : 0; S.view = V ? 0 : 1; S.flip = i ? -1 : 1; if (this.vnutri === 'rusen' && c.dvojity && c.sek > 1) { this.zrk.G.visible = false; return; }
    this.zO.position.copy(c.dvojity ? dielSek(this.L, i).body.position : this.L.body.position); this.zrk.poloz(this.zO); this.zrk.G.updateMatrixWorld(true); const u = (v) => this.ukazL(v || !V);
    if (V) { cam.updateMatrixWorld(); this.zrk.kresli(cam, 0, 0, 1, u); } else if (this.zNove && this.zrk.Z.some((z) => z.ok)) { this.zNove = 0; for (const z of this.zrk.Z) if (z.ok) this.zrk.obraz(z, u); }
  }
  /** vozne za rušňom, bez rušňa stojí prvý v strede haly */
  dajVozne(K) {
    const Z = this.L ? this.rozsah[1] : null, ids = []; let z = Z === null ? 0 : Z - VZ; if (Z === null && K[0]) { const m = VAGONY[K[0]]; z = -((m && m.roz ? m.roz.len : 24.5) / 2); } let c = z + VZ; for (const k of K) { const m = VAGONY[k], l = m && m.roz ? m.roz.len : 24.5; if (!m || c + l > HALA.z1 - 4) break; c += l; ids.push(k); }
    this.vlak.set(ids, { len: 0, bogie: 0, mass: 0, brake: 0 }); for (const w of this.vlak.voz) { const s = z + w.z.len / 2; z += w.z.len; w.G.position.z = s; w.B.forEach((b, k) => b.position.set(0, 0, s + (k ? 1 : -1) * w.z.bogie)); }
  }
  /** ukáže jedno vozidlo { r: rušeň? , id } alebo súpravu { rus, voz } */
  vystav(c, kamera = true) {
    this.tZm = performance.now(); if (this.vnutri) this.von(); if (this.mech) this.mech.reset(); this.co = c; this.dajRusen(c.voz ? c.rus : c.r ? c.id : null); this.dajVozne(c.voz || (c.r ? [] : [c.id])); if (kamera) this.pohlad(c.voz ? 'celo' : 'sikmo'); this.pesi.novyVlak(); this.tip();
  }
  /** kde vozidlo stojí: [začiatok, koniec] v hale */
  miesto() { const w = this.vlak.voz; if (this.L) return [this.rozsah[0], w.length ? w[w.length - 1].G.position.z + VZ + w[w.length - 1].z.len / 2 : this.rozsah[1]]; return w.length ? [w[0].G.position.z + VZ - w[0].z.len / 2, w[w.length - 1].G.position.z + VZ + w[w.length - 1].z.len / 2] : [-8, 8]; }
  /** pôdorysy vystavených vozidiel [x0, x1, z0, z1] */
  stoja() { const w = this.vlak.voz; if (!this.L && !w.length) return []; const s = Math.max(this.L ? sirkaR(this.h.model().id, this.h.model().spec) : 0, ...w.map((q) => q.sirka || 1.45)), [a, b] = this.miesto(); return [[LX - s, LX + s, a, b]]; }
  pohlad(k) {
    const [a, b] = this.miesto(), P = this.P; this.W = null; if (k === 'p' || k === 'l') { const l = Math.min(b - a, 26), as = this.h.cam.aspect || 1.6, d = Math.max(4.6, Math.min(14.5, l / 2 / (Math.tan(35 * Math.PI / 180) * as) * (as > 1.2 ? 1.4 : 1) + 1.6)), s = k === 'p' ? 1 : -1, posun = as > 1.2 ? l * 0.2 : 0; return Object.assign(P, { x: s * d, y: as > 1.2 ? 2.7 : 1.2, z: (this.L && !this.up ? a + l / 2 : (a + Math.min(b, a + l)) / 2) + s * posun, yaw: s * Math.PI / 2, pitch: -0.02 }); }
    Object.assign(P, { x: 6.4, y: 3.1, z: a - 4.5, yaw: 2.5, pitch: -0.09 }); if (!smie(P.x, P.y, P.z)) P.z = -18;
  }
  otvor() {
    this.nastavTiene();
    if (this.otv) return; if (!this.scene) this.postav(); if (!this.odlOk && !this.prip) this.odlesky(); this.otv = true; this.el.hidden = false; this.h.app.classList.add('mt-vdepe'); this.dr.clear(); this.up = this.sup = null; this.von(); const id = this.h.model().id; if (!this.karta || !this.G.vozidla.length) this.karta = this.G.vozidla.length ? 'moje' : 'obchod'; if (!this.G.vozidla.length) this.obch = 'r'; this.vystav({ r: 1, id }); this.menu(true); this.obsah();
  }
  /** tiene v hale podľa nastavenia: vyp, niz, norm */
  nastavTiene() { const d = this.slnko, t = this.tiene || 'norm', s = d.shadow, m = t === 'norm' ? 4096 : 1024; if (this.tieneB === t) return; this.tieneB = t; d.castShadow = t !== 'vyp'; if (s.map) { s.map.dispose(); s.map = null; } s.mapSize.set(m, m); s.radius = t === 'norm' ? 0.03 : 1; s.bias = t === 'norm' ? -0.0003 : -0.0008; s.normalBias = t === 'norm' ? 0.02 : 0.07; }
  zavri() { if (!this.otv) return; this.h.renderer.shadowMap.autoUpdate = true; this.kB = ''; this.zahod(); this.vrat(); this.sup = null; this.otv = false; this.el.hidden = true; this.h.app.classList.remove('mt-vdepe'); this.dr.clear(); this.vnutri = null; }

  // ---------------------------------------------------------------- kabína a vozeň
  /** L: vojsť do vystaveného vozidla alebo vystúpiť */
  vstup(co, kde) {
    if (this.vnutri) return this.von(true); const n = (kde && kde.n) || 1, w = this.vlak.voz[n - 1], ide = w && !w.t.m.nakl, kam = co || (this.L ? 'rusen' : 'vozen'); if (kam === 'rusen' && !this.L) return;
    const [zA, zB] = this.rozsah || [0, 0]; if (kam === 'vozen') { if (!ide) return this.sprava('Do nákladného vozňa sa vojsť nedá.'); this.pred = { ...this.P }; this.kv = n; this.vlak.vstup(n); this.K = { x: 0, z: -this.vlak.pred(n), yaw: Math.PI, ...kde, pitch: -0.05 }; this.vnutri = 'vozen'; } else { this.pred = { ...this.P }; const p = kde || this.h.cab().standAt[0]; /* čítanie standAt prestaví výšku podlahy na stanovište */ if (this.h.cab().dvojity && !kde) this.h.cab().nastavSek(0); this.K = { x: p.x, z: p.z, yaw: 0, ...kde, pitch: -0.12 }; this.vnutri = 'rusen'; if (!kde && this.h.cab().dvojity && !co && this.P.z > (zA + zB) / 2) this.druhe(); /* pri zadnom konci do zadnej kabíny */ else this.panel(); }
    this.tip(); this.znacky();
  }
  von(spat) { if (this.vnutri && spat && this.pesi.on && !this.up) { this.pesi.vystup(); this.pred = null; } if (this.vnutri === 'vozen') this.vlak.vstup(0); this.vnutri = null; if (spat && this.pred) Object.assign(this.P, this.pred); this.tip(); this.znacky(); }
  /** V: druhé stanovište */
  druhe() { if (this.vnutri !== 'rusen') { this.vstup('rusen'); if (this.vnutri !== 'rusen') return; } const c = this.h.cab(), i = c.dvojity ? (c.sek ? 0 : 1) : this.K.z < (c.os || 0) ? 1 : 0, p = c.standAt[i]; if (c.dvojity) c.nastavSek(i); this.K = { x: p.x, z: p.z, yaw: c.seats[i].yaw, pitch: -0.12 }; this.panel(); }
  panel() { this.h.cab().panel({ time: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }), dir: 'VPRED', zap: true, st: 'Depo', kv: 0, i1: 0, v: 0, kn: 0, pipe: 5, cyl: 3.8, power: 0, brake: 0, km: 0, lim: 5, sd: '', gr: 'Rovina', sed: this.h.cab().dvojity ? this.h.cab().sek : this.K.z < (this.h.cab().os || 0) ? 0 : 1 }, 0); }

  // ---------------------------------------------------------------- každý snímok
  /** vlastné a požičané vozidlá vidno v hale aj so špinou a hrdzou; v obchode a pri úprave vzhľadu sú čisté */
  spini() { const op = (kod) => (!this.up && this.karta !== 'obchod' && (this.vozidlo(kod) || {}).op) || [], k = [this.L && this.h.model().id, ...this.vlak.voz.map((w) => w.t.m.id)].map((q) => stupne(op(q)).join('')).join(); if (this.L) zaspinRusen(this.L, ...stupne(op(this.h.model().id))); zaspinVozne(this.vlak, op); if (k !== this.spK) { this.spK = k; this.tZm = performance.now(); } }
  krok(dt) {
    dt = Math.min(dt, 0.1); this.spini(); this.mech.krok(dt); if (this.up) this.zivot.reset(); else { this.zivot.menu(); if (!this.h.nizka() || !this.zivot.T) this.zivot.krok(dt); } if (this.tMe > 0 && (this.tMe -= dt) <= 0) this.mech.odidi(); if (this.spin) { this.spin = 0; nastavVzhlad(this.up.kod, kopia(this.up.d)); this.tZm = performance.now(); } const D = this.dr, o = (a, b) => (D.has(a) ? 1 : 0) - (D.has(b) ? 1 : 0), f = o('f', 'b'), r = o('r', 'l'), u = o('u', 'd'), V = this.vnutri, k = V ? this.K : this.P, sh = D.has('shift') ? 2.6 : 1, s = Math.sin(k.yaw), c = Math.cos(k.yaw);
    if (V) { const l = Math.hypot(f, r); if (l) { const v = 1.5 * Math.min(sh, 1.8) * dt / l, dx = (-s * f + c * r) * v, dz = (-c * f - s * r) * v, can = V === 'rusen' ? this.h.cab().can : (x, z) => Math.abs(z) < this.vlak.pol(this.kv) - 0.8 && this.vlak.can(x, z); if (can(k.x + dx, k.z + dz)) { k.x += dx; k.z += dz; } else if (can(k.x + dx, k.z)) k.x += dx; else if (can(k.x, k.z + dz)) k.z += dz; if (V === 'rusen') { const n = prejdi(this.h.cab(), k.z); if (n !== null) k.z = n; } } } else if (!this.pesi.ide) {
      // lietanie smerom pohľadu, plynulý rozbeh
      const q = Math.cos(k.pitch), W = this.W || (this.W = [0, 0, 0]), n = Math.max(1, Math.hypot(f, r, u)), v = 5.2 * sh / n, C = [(-s * q * f + c * r) * v, (Math.sin(k.pitch) * f + u) * v, (-c * q * f - s * r) * v], a = 1 - Math.exp(-dt * 9);
      for (let i = 0; i < 3; i++) W[i] += (C[i] - W[i]) * a; ['x', 'y', 'z'].forEach((e, i) => { const n1 = { x: k.x, y: k.y, z: k.z }; n1[e] += W[i] * dt; if (smie(n1.x, n1.y, n1.z)) k[e] = n1[e]; else W[i] = 0; }); }
    this.pesi.krok(dt, f, r, D.has('shift')); if (this.pesi.ide) this.W = null;
    if (this.vlak.osob) { this.h.cam.position.set(this.P.x, this.P.y, this.P.z); this.vlak.update(dt, this.h.cam, 0, V === 'vozen' ? { car: this.kv, x: k.x, z: k.z } : null); for (const w of this.vlak.voz.slice(0, 1).concat(V === 'vozen' ? this.vlak.voz[this.kv - 1] : [])) for (const m of w.vnut || []) m.visible = true; }
  }
  /** hala je dlhá: tri rady lámp a tiene slnka idú po skokoch za kamerou, jas sa pritom mení plynule */
  osvetli(z) {
    z = Math.max(-1, Math.min(HALA.z1 - 12, z)); const r = Math.max(0, Math.round((z + 9) / 16) - 1); this.lampy.forEach((l, i) => { const y = -9 + 16 * (r + (i >> 1)); l.position.z = y; l.intensity = 62 * Math.max(0, Math.min(1, (24 - Math.abs(y - z)) / 12)); });
    const t = Math.max(-2, Math.min(HALA.z1 - 22, Math.round((z - 6) / 8) * 8 - 2)); if (this.slnko.target.position.z !== t) { this.slnko.position.z = t - 50; this.slnko.target.position.z = t; }
  }
  /** nehybná hala sa nekreslí stále dookola, šetrí to grafickú kartu; tiene sa počítajú len po zmene */
  treba() {
    const k = this.vnutri ? this.K : this.P, t = performance.now(), c = [k.x, k.y || 0, k.z, k.yaw, k.pitch].map((q) => q.toFixed(4)).join() + innerWidth + 'x' + innerHeight + (this.vnutri || ''); if (c !== this.kB) { this.kB = c; this.tB = t; } return this.vnutri || this.mech.C.length > 0 || (this.zivot.ide && !this.h.nizka() && t - (this.tK || 0) > 40) || t - (this.tB || 0) < 400 || t - (this.tZm || 0) < 1500 || t - (this.tK || 0) > 1000;
  }
  /** vozidlá v depe sú prázdne: rušňovodič, cestujúci aj sprievodca majú spoločný materiál HM, ľudia v hale a postava hráča majú vlastný */
  kresli(pripr) { if (this.prip && !pripr) return; /* pod obrazovkou načítania kreslí len príprava */ const G = this.vlak ? this.vlak.voz.flatMap(({ t }) => (t.vn ? [t.vn, t.vz] : [])).filter((g) => g.userData.bezKufrov) : []; /* ani batožina na policiach */ HM.visible = false; for (const g of G) g.setDrawRange(0, g.userData.bezKufrov); try { this.obraz(); } finally { HM.visible = true; for (const g of G) g.setDrawRange(0, Infinity); } }
  obraz() {
    if (!this.treba()) return; this.tK = performance.now(); { const s = this.h.renderer.shadowMap, tz = this.slnko.target.position.z; s.autoUpdate = false; if (this.tK - (this.tZm || 0) < 1500 || tz !== this.tzB) { s.needsUpdate = true; this.tzB = tz; } }
    const { renderer: R, cam, cabCam } = this.h, V = this.vnutri; if (cam.view && cam.view.enabled) cam.clearViewOffset(); /* posun obrazu z menu, inak výhľad nesedí s kabínou */ cam.fov = V ? 64 : this.up ? 70 : 58; if (this.pesi.ide) { /* postava je v strede časti, ktorú nezakrýva panel */ const W = innerWidth, H = innerHeight, r = this.pn.getBoundingClientRect(), dole = (this.pesi.uzke = r.width > W * 0.9); cam.setViewOffset(W, H, dole ? 0 : -r.width / 2, dole ? Math.min(r.height, H * 0.6) / 2 : 0, W, H); } if (this.L) { this.ukazL(V !== 'rusen'); } const w = this.vlak.voz[V === 'vozen' ? this.kv - 1 : 0]; this.vlak.voz.forEach((q) => { const vid = V !== 'vozen' || q !== w; q.G.visible = vid; q.B.forEach((b) => { b.visible = vid; }); });
    if (V) { const K = this.K, O = V === 'rusen' ? this.gL : this.gV; cabCam.fov = 64; const vk = V === 'rusen' && this.h.cab().vyska; cabCam.far = V === 'rusen' && this.h.cab().dvojity ? 170 : V === 'vozen' || vk ? 70 : 20; cabCam.position.set(K.x, V === 'rusen' ? this.h.cab().eyeStand + (vk ? vk(K.z, K.x) : 0) : this.vlak.podl(K.x, K.z) + 1.66, K.z); cabCam.rotation.set(K.pitch, K.yaw, 0, 'YXZ'); cabCam.updateProjectionMatrix(); cam.position.copy(cabCam.position).add(O.position); if (V === 'vozen' && w) cam.position.z += w.G.position.z; if (V === 'rusen') { const o = dielSek(this.L, this.h.cab().sek).body.position; cam.position.x += o.x; cam.position.z += o.z; } cam.quaternion.copy(cabCam.quaternion); } else { cam.position.set(this.P.x, this.P.y, this.P.z); cam.rotation.set(this.P.pitch, this.P.yaw, 0, 'YXZ'); }
    this.zavadza.visible = !this.up; this.osvetli(cam.position.z); cam.updateProjectionMatrix(); this.h.svetla(cam); this.zrkadla(cam); R.clear(); R.render(this.scene, cam); if (!V) return; R.clearDepth();
    if (V === 'rusen') { const c = this.h.cab(); if (c.sklo) c.sklo.opacity = 1; c.hemi.color.set(0xeef3f5); c.hemi.intensity = 1.0; c.sun.color.set(0xfff1d8); c.sun.intensity = 0.7; c.sun.position.set(-2, 4, -4); c.lamp.forEach((l) => { l.intensity = 1.5; }); R.render(c.scene, cabCam); } else { const v = this.vlak; v.hemi.color.set(0xeef3f5); v.hemi.intensity = 1.25; v.sun.color.set(0xfff1d8); v.sun.intensity = 0.5; v.sun.position.set(-3, 5, -4); R.render(v.sc, cabCam); }
  }

  // ---------------------------------------------------------------- ovládanie
  html() {
    const { app, touch } = this.h, E = this.el = document.createElement('div'); E.className = 'mt-depo'; E.hidden = true;
    E.innerHTML = `<div class="dp-pl"></div><aside class="dp-panel" aria-label="Depo"><header><button type="button" data-a="menu">‹ Menu</button><h2>Depo</h2><b class="dp-eur"></b><button type="button" class="dp-m" aria-expanded="true" aria-label="Zbaliť panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button></header><nav class="dp-nav" role="tablist"></nav><div class="dp-telo"></div><footer class="dp-pata" hidden></footer></aside><div class="dp-pes" hidden></div><p class="dp-tip"></p><p class="dp-spr" role="status"></p>${touch ? `<div class="dp-joy">${[['f', '▲', 'Dopredu'], ['l', '◄', 'Doľava'], ['r', '►', 'Doprava'], ['b', '▼', 'Dozadu']].map(([k, z, t]) => `<button type="button" data-d="${k}" class="d-${k}" aria-label="${t}">${z}</button>`).join('')}</div>` : ''}`;
    app.append(E); const q = (s) => E.querySelector(s); this.pn = q('.dp-panel'); this.bm = q('.dp-m'); this.tp = q('.dp-tip'); this.sp = q('.dp-spr'); this.pl2 = q('.dp-pes'); this.pl2.onclick = (e) => { const b = e.target.closest('[data-pe]'); if (b) { b.blur(); this.pesi.klik(b.dataset.pe); } }; this.T = q('.dp-telo'); this.F = q('.dp-pata'); this.N = q('.dp-nav'); this.E = q('.dp-eur');
    this.bm.onclick = () => this.menu(!this.el.classList.contains('dp-otv')); q('[data-a="menu"]').onclick = () => (this.up ? this.koniecUprav() : this.sup ? this.koniecSup() : this.h.menu()); this.N.onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; this.karta = b.dataset.k; this.T.scrollTop = 0; this.obsah(); };
    const pl = q('.dp-pl'); let t = null;
    pl.addEventListener('pointerdown', (e) => { if (t) return; pl.setPointerCapture(e.pointerId); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); t = [e.pointerId, e.clientX, e.clientY, this.chyt(e)]; });
    pl.addEventListener('pointermove', (e) => { if (!t || e.pointerId !== t[0]) return; if (t[3]) return t[3](e); const k = this.vnutri ? this.K : this.P; k.yaw += (e.clientX - t[1]) * 0.0036; k.pitch = Math.max(-1.35, Math.min(1.35, k.pitch + (e.clientY - t[2]) * 0.0032)); t[1] = e.clientX; t[2] = e.clientY; }); for (const n of ['pointerup', 'pointercancel']) pl.addEventListener(n, (e) => { if (t && e.pointerId === t[0]) { if (t[3]) { REZIM.w = 0; this.zmena(); } t = null; } });
    pl.addEventListener('contextmenu', (e) => e.preventDefault()); pl.addEventListener('wheel', (e) => { e.preventDefault(); if (this.vnutri) return; if (this.pesi.ide) return this.pesi.priblizenie(e.deltaY > 0 ? 1.12 : 0.89); const k = this.P, d = e.deltaY > 0 ? -0.7 : 0.7, c = Math.cos(k.pitch), n = [k.x - Math.sin(k.yaw) * c * d, k.y + Math.sin(k.pitch) * d, k.z - Math.cos(k.yaw) * c * d]; if (smie(...n)) [k.x, k.y, k.z] = n; }, { passive: false });
    E.querySelectorAll('[data-d]').forEach((b) => { b.addEventListener('pointerdown', (e) => { e.preventDefault(); this.dr.add(b.dataset.d); }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(n, () => this.dr.delete(b.dataset.d)); });
    addEventListener('keydown', (e) => {
      if (!this.otv) return; if (e.code === 'F1') { e.preventDefault(); return this.tip(true); } if (e.code === 'Escape') { e.preventDefault(); return this.vnutri ? this.von(true) : this.up ? this.koniecUprav() : this.sup ? this.koniecSup() : this.h.menu(); }
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test((e.target || {}).tagName)) return; if (/^Shift/.test(e.code)) return this.dr.add('shift'); const k = CHODZA[e.code]; if (k) { e.preventDefault(); this.dr.add(k); } else if (!e.repeat && (e.code === 'KeyL' || e.code === 'KeyO')) { if (this.pesi.ide) this.pesi.nastup(); else this.vstup(); } else if (!e.repeat && e.code === 'KeyC' && !this.vnutri && !this.up) this.pesi.prepni(); else if (!e.repeat && e.code === 'KeyV') this.druhe();
    });
    addEventListener('keyup', (e) => { if (/^Shift/.test(e.code)) this.dr.delete('shift'); const k = CHODZA[e.code]; if (k) this.dr.delete(k); }); addEventListener('blur', () => this.dr.clear());
  }
  menu(o) { this.bm.setAttribute('aria-expanded', String(o)); this.bm.setAttribute('aria-label', o ? 'Zbaliť panel' : 'Rozbaliť panel'); this.el.classList.toggle('dp-otv', o); }
  tip() { const u = this.up && this.up.sek === 'kresba' && !this.vnutri; this.tp.innerHTML = u ? (this.up.sprej ? 'Ťahaním po vozidle sprejuješ, mimo neho otáčaš pohľad.' : 'Vybranú vrstvu posúvaš ťahaním po vozidle, mimo neho otáčaš pohľad.') : this.h.touch ? (this.vnutri || this.pesi.ide ? 'Šípkami chodíš, ťahaním sa rozhliadaš.' : 'Šípkami lietaš, ťahaním sa rozhliadaš.') : this.vnutri ? `<b>W A S D</b> chodíš · ťahaním myši sa rozhliadaš${this.vnutri === 'rusen' ? ' · <b>V</b> druhé stanovište' : ''} · <b>L</b> von` : this.pesi.ide ? '<b>W A S D</b> chodíš · <b>Shift</b> beh · ťahaním myši sa rozhliadaš · koliesko približuje · <b>L</b> pri vlaku nastúpiť · <b>C</b> voľná kamera' : '<b>W A S D</b> lietaš · <b>Q</b> hore · <b>E</b> dole · ťahaním myši sa rozhliadaš · koliesko približuje · <b>L</b> dovnútra · <b>C</b> chodiť pešo'; this.tp.classList.toggle('kr', !!u); }
  sprava(t, zle) { this.sp.textContent = t; this.sp.className = 'dp-spr on' + (zle ? ' zle' : ''); clearTimeout(this.tS); this.tS = setTimeout(() => { this.sp.className = 'dp-spr'; }, 3600); }
  znacky() { const b = this.T.querySelector('[data-b="dnu"]'); if (b) b.textContent = this.vnutri ? 'Vystúpiť' : this.L ? 'Do kabíny' : 'Dovnútra'; }

  // ---------------------------------------------------------------- panel
  obsah() {
    const { cfg } = this.h, y = this.T.scrollTop; if (this.vk && (this.up || this.sup || this.karta !== 'supravy' || !this.co || this.co.sid !== this.vk.id)) this.vrat(); this.E.textContent = cfg.hrac ? suma(this.penaze) : ''; this.N.hidden = !!(this.up || this.sup); this.F.hidden = true; this.F.innerHTML = ''; this.pn.querySelector('h2').textContent = this.up ? 'Úprava vozidla' : this.sup ? 'Súprava' : 'Depo'; this.pn.querySelector('[data-a="menu"]').textContent = this.up || this.sup ? '‹ Späť' : '‹ Menu';
    this.N.innerHTML = [['moje', 'Moje'], ['obchod', 'Obchod'], ['supravy', 'Súpravy'], ...(cfg.depoSprava ? [['sprava', 'Správa']] : [])].map(([k, t]) => `<button type="button" role="tab" data-k="${k}" aria-selected="${k === this.karta}">${t}</button>`).join('');
    if (this.up) this.uUprava(); else if (this.sup) this.uSuprava(); else ({ moje: () => this.uMoje(), obchod: () => this.uObchod(), supravy: () => this.uSupravy(), sprava: () => this.uSprava() })[this.karta](); this.zalKlik(); this.T.scrollTop = y; this.tip(); this.znacky();
  }
  login(t) { return `<p class="dp-p">${t} <a href="${this.h.esc(this.h.cfg.loginUrl || '/')}">Prihlás sa</a>, peniaze zarobíš misiami v jazde online.</p>`; }
  udaje(m, r) {
    const s = r ? m.spec : m.roz || { len: 24.5, mass: 41000, bv: 65 }, R = r ? [s.rucna ? ['Pohon', 'ľudská sila, asi ' + s.power + ' W'] : s.motor ? ['Naftový motor', cis(s.motor / 1000) + ' kW'] : ['Výkon', cis(s.power / 1000) + ' kW'], ['Ťažná sila', s.force < 5000 ? s.force + ' N' : cis(s.force / 1000) + ' kN'], ['Najvyššia rýchlosť', s.vmax + ' km/h'], ['Rýchlobrzda zo ' + Math.min(s.vmax, 100) + ' km/h', 'asi ' + cis(Math.round(draha(s, Math.min(s.vmax, 100)) / 10) * 10) + ' m'], ['Hmotnosť', cis(s.mass / 1000, 1) + ' t'], ['Dĺžka', cis(celkom(s), 1) + ' m']] : [['Hmotnosť', cis(s.mass / 1000, 1) + ' t'], ['Brzdiaca hmotnosť', cis(s.bv ?? s.mass * 0.00065, 1) + ' t'], ['Dĺžka', cis(s.len, 1) + ' m']];
    const { esc, cfg } = this.h, C = cfg.cennik || {}, id = typ(m.id), t = `<table>${[...oVyrobe(id), ...R].map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table>`;
    return zalozky(id, this.zal, t, esc, (i) => { const q = (C.r || {})[i] ? najdiRusen(i) : (C.v || {})[i] ? VAGONY[i] : null; return q && [q.nazov, !!(C.r || {})[i]]; }, popis(id, m, r));
  }
  /** záložky Údaje, História a Výrobca; ďalšie vozidlo výrobcu sa otvorí v obchode */
  zalKlik() {
    this.T.querySelectorAll('[data-zal]').forEach((b) => { b.onclick = () => { this.zal = b.dataset.zal; this.obsah(); const n = this.T.querySelector(`[data-zal="${this.zal}"]`); if (n) n.focus({ preventScroll: true }); }; });
    this.T.querySelectorAll('[data-dalsi]').forEach((b) => { b.onclick = () => { const id = b.dataset.dalsi, r = !!((this.h.cfg.cennik || {}).r || {})[id]; this.karta = 'obchod'; this.obch = r ? 'r' : 'v'; this.kat[this.obch] = ''; this.vystav({ r: r ? 1 : 0, id }); this.obsah(); const n = this.T.querySelector(`[data-v="${id}"]`); if (n) { n.focus({ preventScroll: true }); n.parentNode.scrollIntoView({ block: 'nearest' }); } }; });
  }
  je(id) { return this.co && !this.co.voz && this.co.id === id; }
  /** malý obrázok vozidla z hárku (tools/nahlady.mjs), hárok sa stiahne až s otvoreným zoznamom; typ = rad rušňa alebo vozňa */
  nahlad(typ, r) { const i = NAHLADY[r ? 'r' : 'v'].indexOf(String(typ)), { track = '', version = '' } = this.h.cfg; return `<i class="dp-ob"${i < 0 ? '' : ` style="background-image:url(${track.replace(/siet\/$/, '')}nahlady-${r ? 'r' : 'v'}.webp?ver=${version});background-position:${-76 * (i % 10)}px ${-45 * Math.floor(i / 10)}px"`} aria-hidden="true"></i>`; }
  polozka(id, hore, dole, vpravo, telo, ob = '') { const o = this.je(id); return `<li class="${o ? 'on' : ''}"><button type="button" class="dp-pol" data-v="${id}" aria-expanded="${o}">${ob}<span><b>${hore}</b>${dole ? `<small>${dole}</small>` : ''}</span><em>${vpravo}</em></button>${o ? `<div class="dp-det">${telo()}</div>` : ''}</li>`; }
  /** klik na položku zoznamu ju vystaví v hale */
  zoznam(jeR) { this.T.querySelectorAll('[data-v]').forEach((b) => { b.onclick = () => { const id = b.dataset.v; this.vystav({ r: jeR(id) ? 1 : 0, id }); this.obsah(); const n = this.T.querySelector(`[data-v="${id}"]`); if (n) { n.focus({ preventScroll: true }); n.parentNode.scrollIntoView({ block: 'nearest' }); } }; }); }
  b(k, f) { const e = this.T.querySelector(`[data-b="${k}"]`); if (e) e.onclick = () => f(e); return e; }
  async posli(telo, ok) { if (this.caka) return null; this.caka = true; this.el.classList.add('dp-caka'); try { const r = await this.h.api(telo); if (ok) this.sprava(ok(r)); return r; } catch (e) { this.sprava(e.message, true); return null; } finally { this.caka = false; this.el.classList.remove('dp-caka'); } }

  /** opotrebenie vozidla a oprava */
  opot(v) {
    const o = v.op || [], C = v.casti || [], ma = (i) => i !== 9 && (v.rusen || ![2, 7, 8, 10].includes(i)) && (i < 7 || o[i] > 0) && (i !== 3 || v.rusen || !(VAGONY[v.typ] || {}).nakl);
    return `${v.oprava ? `<div class="dp-g"><button type="button" class="main" data-b="oprav">Opraviť všetko za ${suma(v.oprava)}</button></div><p class="dp-p">V depe pri stanici to celé stojí ${suma(lacnejsie(v))}.</p>` : ''}<div class="dp-op">${CASTI.map(([n, co], i) => (ma(i) ? `<div class="${o[i] > 7000 ? 'zle' : o[i] > 3000 ? 'str' : ''}"><span>${n}</span><i><u style="width:${Math.max(2, 100 - (o[i] || 0) / 100)}%"></u></i><span>${Math.round(100 - (o[i] || 0) / 100)} %</span>${ponuka(v, i) ? `<button type="button" data-co="${i}">${co} za ${suma(C[i])}</button>` : ''}</div>` : '')).join('')}</div>`;
  }
  /** prenajaté vozidlá: všetko z hry, čo hráč nevlastní. Za prenájom sa neplatí, len za opravu. Bez filtra sa ukážu iba tie, ktoré treba opraviť. */
  uPozicane(vsetky) {
    const { esc, cfg } = this.h, C = cfg.cennik || {}, Z = this.h.cisti ? this.h.cisti() : [], S = new Map(pozic(this.G).map((v) => [(v.rusen ? 'r' : 'v') + v.typ, v])), daj = (rusen) => (rusen ? RUSNE : Object.values(VAGONY)).filter((m) => (C[rusen ? 'r' : 'v'] || {})[m.id] && !m.moj && !m.udrzba && !m.lenKupa).map((m) => S.get((rusen ? 'r' : 'v') + m.id) || { kod: m.id, typ: m.id, rusen, cena: C[rusen ? 'r' : 'v'][m.id].c, op: [], casti: [], oprava: 0, poz: 1 }), P = (vsetky ? [...daj(1), ...daj(0)] : [...S.values()].filter((v) => v.oprava)).map((v) => ({ v, m: v.rusen ? najdiRusen(v.typ) : VAGONY[v.typ], cena: v.cena, stav: najviac(v) })).filter((q) => q.m && this.pohon(q.m, q.v.rusen));
    const rad = (q) => { const { v, m } = q; return this.polozka(v.kod, esc(m.nazov), [this.zor.udaj(q, 'm'), treba(v) ? 'treba ' + treba(v) : q.stav && this.zor.d.m[0] !== 'stav' ? `stav ${100 - q.stav} %` : ''].filter(Boolean).join(' · '), v.oprava ? 'oprava ' + suma(v.oprava) : q.stav ? '' : 'v poriadku', () => `<div class="dp-g">${v.rusen ? '<button type="button" class="main" data-b="jazdi">Jazdiť</button>' : ''}${v.rusen || !m.nakl ? '<button type="button" data-b="dnu"></button>' : ''}</div>${this.opot(v)}${vsetky ? this.udaje(m, v.rusen) : ''}`, this.nahlad(v.typ, v.rusen)); }, zoz = (n, L) => (L.length ? `<h4>${n}</h4><ul class="dp-zoz">${this.zor.zorad(L, 'm').map(rad).join('')}</ul>` : '');
    return (Z.length ? `<h3>Po voľnej jazde</h3><ul class="dp-zoz">${Z.map((id) => `<li><button type="button" class="dp-pol" data-cisti="${esc(id)}"><span><b>${esc((najdiRusen(id) || { nazov: id }).nazov)}</b><small>znečistený po zrážke</small></span><em>Vyčistiť zadarmo</em></button></li>`).join('')}</ul>` : '')
      + (P.length || vsetky ? `<h3 class="dp-pren">Prenajaté</h3><p class="dp-p">Prenájom je zadarmo. Platí sa len oprava opotrebeného alebo poškodeného vozidla, a to polovica, druhú platí dopravca. Upravovať sa dajú len kúpené vozidlá.</p>${zoz('Rušne', P.filter((q) => q.v.rusen))}${zoz('Vozne', P.filter((q) => !q.v.rusen))}` : '');
  }
  /** filter pohonu platí len pre rušne */
  pohon(m, rusen) { const p = this.zor.d.poh; return !p || !rusen || (!(m.spec && m.spec.rucna) && (p === 'die') === naftovy(m)); }
  /** prepínače nad zoznamom a zoradenie */
  filtre(zoznam, poh = 1) {
    const d = this.zor.d; return (zoznam === 'm' ? cipy('cie', [['', 'Moje a prenajaté'], ['moje', 'Len moje'], ['pren', 'Len prenajaté']], d.cie) : '') + (!poh ? '' : cipy('poh', [['', 'Každý pohon'], ['el', 'Elektrické'], ['die', 'Motorové']], d.poh)) + this.zor.html(zoznam);
  }
  naviazFiltre(zoznam) {
    this.zor.naviaz(this.T, zoznam, () => this.obsah()); this.T.querySelectorAll('[data-cip]').forEach((b) => { b.onclick = () => { const [k, h] = b.dataset.cip.split(':'); this.zor.d[k] = h; this.zor.uloz(); this.obsah(); const n = this.T.querySelector(`[data-cip="${b.dataset.cip}"]`); if (n) n.focus({ preventScroll: true }); }; });
  }
  // --- moje vozidlá
  uMoje() {
    const { esc, cfg } = this.h, V = this.G.vozidla, rad = (v) => { const m = v.rusen ? najdiRusen(v.kod) : VAGONY[v.kod]; if (!m) return ''; const z = v.rusen ? najdiRusen(v.typ) : VAGONY[v.typ], vl = vzhlad(v.kod).m, s = this.G.supravy.filter((q) => q.voz.includes(v.kod) || q.rus === v.kod).map((q) => q.nazov);
      return this.polozka(v.kod, esc(m.nazov), esc([this.zor.udaj({ v, m, cena: v.cena, stav: najviac(v) }, 'm'), vl ? z.nazov : '', s.length ? 'v súprave ' + s.join(', ') : ''].filter(Boolean).join(' · ')), treba(v) ? 'treba ' + treba(v) : najviac(v) > 30 ? `opotrebenie ${najviac(v)} %` : '', () => `<div class="dp-g"><button type="button" class="main" data-b="uprav">Farby, grafity a úpravy</button>${v.rusen ? '<button type="button" data-b="jazdi">Jazdiť</button>' : ''}${v.rusen || !m.nakl ? '<button type="button" data-b="dnu"></button>' : ''}</div>${this.opot(v)}${this.udaje(m, v.rusen)}${v.dar ? '<p class="dp-p">Odmena za misie. Predať sa nedá.</p>' : `<div class="dp-g"><button type="button" data-b="predaj">Predať za ${suma(Math.max(0, Math.round(v.cena * this.G.vykup) - (v.oprava || 0)))}</button></div>`}`, this.nahlad(v.typ, v.rusen)); };
    if (!cfg.hrac) { this.T.innerHTML = this.login('Vlastné vozidlá sa ukladajú k účtu.') + this.uPozicane(); this.cistenie(); return; }
    const cie = this.zor.d.cie, rada = (L) => this.zor.zorad(L.map((v) => ({ v, m: v.rusen ? najdiRusen(v.kod) : VAGONY[v.kod], cena: v.cena, stav: najviac(v) })).filter((q) => q.m && this.pohon(q.m, q.v.rusen)), 'm').map((q) => rad(q.v)).join('');
    const R = V.filter((v) => v.rusen), W = V.filter((v) => !v.rusen), Q = [...V, ...pozic(this.G)], opr = Q.reduce((a, v) => a + (v.oprava || 0), 0), kusov = Q.filter((v) => v.oprava).length, mR = rada(R), mW = rada(W);
    const nic = `<div class="dp-nic"><b>Zatiaľ nemáš vlastné vozidlo</b><p>Kúp si v obchode rušeň alebo vozeň. Farby, nápisy, grafity a vylepšenia si zaplatíš na ňom a uvidia ich všetci hráči online. Vzhľad si môžeš v obchode vyskúšať ešte pred kúpou.</p><button type="button" class="main" data-b="ob">Otvoriť obchod</button></div>`;
    this.T.innerHTML = this.filtre('m') + (kusov > 1 ? `<div class="dp-g"><button type="button" data-b="opravv">Opraviť všetko za ${suma(opr)}</button></div>` : '') + (opr ? `<details class="dp-st"><summary>Kde je oprava za polovicu</summary><p class="dp-p">Príď s vlakom do haly depa pri stanici a zastav v nej: ${STANICE_S_DEPOM.map(esc).join(', ')}.</p></details>` : '')
      + (cie === 'pren' ? '' : !V.length ? nic : `<h3 class="dp-moje">Moje <small>${V.length}</small></h3>${mR ? `<h4>Rušne</h4><ul class="dp-zoz">${mR}</ul>` : ''}${mW ? `<h4>Vozne <small>${W.length}</small></h4><ul class="dp-zoz">${mW}</ul>` : ''}${mR || mW ? '' : '<p class="dp-p">S týmto pohonom nemáš žiadny rušeň.</p>'}`)
      + (cie === 'moje' ? '' : this.uPozicane(cie === 'pren')) + (cie ? '' : '<p class="dp-p">Všetky prenajaté vozidlá ukáže voľba Len prenajaté.</p>');
    this.naviazFiltre('m'); this.b('ob', () => { this.karta = 'obchod'; this.obsah(); });
    this.opravnik(opr); this.b('jazdi', () => this.h.hraj({ rus: this.co.id })); this.b('dnu', () => this.vstup(this.co.r ? 'rusen' : 'vozen')); const v = this.co && this.G.vozidla.find((q) => q.kod === this.co.id); if (!v) return; this.b('uprav', () => this.zacniUpravy(v.kod)); this.b('jazdi', () => this.h.hraj({ rus: v.kod })); this.b('dnu', () => this.vstup(v.rusen ? 'rusen' : 'vozen'));
    this.b('predaj', (e) => { if (!e.dataset.iste) { e.dataset.iste = 1; e.textContent = 'Naozaj predať? Úpravy sa stratia'; e.classList.add('zle'); return; } this.posli({ akcia: 'predaj', kod: v.kod }, (r) => 'Predané, na účet pribudlo ' + suma(r.eur) + '.').then((r) => { if (r) { this.vystav({ r: 1, id: v.rusen ? v.typ : this.h.model().id }); this.obsah(); } }); });
  }
  cistenie() { this.T.querySelectorAll('[data-cisti]').forEach((b) => { b.onclick = () => { this.h.vycisti(b.dataset.cisti); this.sprava('Vyčistené.'); this.obsah(); }; }); }
  /** mechanici pri vystavenom vozidle ukážu práve zaplatenú prácu */
  cata(v, co) {
    if (!v || !v.kod || this.up) return; const W = praceNa(v, co); if (!W.length) return; if (this.vnutri) this.von(); const w = this.vlak.voz[0], m = this.L && this.h.model(), G = v.rusen ? this.L && this.L.body : w && w.G; if (!G) return;
    this.mech.zacni(G, { L: v.rusen ? m.spec.len : w.z.len, sir: v.rusen ? sirkaR(m.id, m.spec) : w.sirka || 1.45, casti: W, celo: -1, bok: 1, y: 0, von: 5 }); this.tMe = co === undefined ? 15 : 9; this.tZm = performance.now();
  }
  /** tlačidlá opráv pri otvorenom vozidle */
  opravnik(opr) {
    this.cistenie(); const oprav = (kod, cena, co, stare = this.co && kopia(this.vozidlo(this.co.id))) => this.posli({ akcia: 'oprav', kod, cena, ...(co === undefined ? {} : { co }) }, (r) => 'Zaplatené ' + suma(r.eur) + ', čata sa púšťa do práce.').then((r) => { if (r) { this.cata(stare, co); this.obsah(); } }); this.b('opravv', () => oprav('', opr)); this.zoznam((id) => (this.vozidlo(id) || { rusen: !VAGONY[id] }).rusen);
    const v = this.co && this.vozidlo(this.co.id); if (!v) return; this.b('oprav', () => oprav(v.kod, v.oprava)); this.T.querySelectorAll('[data-co]').forEach((b) => { b.onclick = () => oprav(v.kod, v.casti[+b.dataset.co], +b.dataset.co); });
  }
  // --- obchod
  uObchod() {
    const { esc, cfg } = this.h, r = this.obch === 'r', C = (cfg.cennik || {})[r ? 'r' : 'v'] || {}, KAT = (r ? KAT_RUSNE : KAT_VOZNE).filter((k) => k[0] !== 'moj'), f = r ? katRusna : katVozna, L = (r ? RUSNE : Object.values(VAGONY)).filter((m) => C[m.id] && !m.nepredaj && !m.udrzba && (!m.stanica || this.h.stanica(m.stanica))), kat = this.kat[this.obch], zz = this.obch, vk = L.filter((m) => !kat || f(m) === kat), obaja = r && vk.some(naftovy) && !vk.every(naftovy), zob = this.zor.zorad(vk.filter((m) => !obaja || this.pohon(m, r)).map((m) => ({ m, cena: C[m.id].c, stav: 0 })), zz), mam = {}; for (const v of this.G.vozidla) mam[v.typ] = (mam[v.typ] || 0) + 1;
    this.T.innerHTML = `<div class="dp-seg"><button type="button" data-o="r" aria-pressed="${r}">Rušne a jednotky</button><button type="button" data-o="v" aria-pressed="${!r}">Vozne</button></div><div class="dp-cip">${[['', 'Všetky'], ...KAT.filter(([k]) => L.some((m) => f(m) === k))].map(([k, t]) => `<button type="button" data-kat="${k}" aria-pressed="${k === kat}">${t}</button>`).join('')}</div>${cfg.hrac ? '' : this.login('Prezrieť si môžeš všetko. Kupovať sa dá len s účtom.')}
      ${this.filtre(zz, obaja)}<ul class="dp-zoz">${zob.map((q) => { const m = q.m; const c = C[m.id].c; return this.polozka(m.id, esc(m.nazov), [this.zor.udaj(q, zz), r ? esc(m.popis) : '', mam[m.id] ? 'máš ' + mam[m.id] : ''].filter(Boolean).join(' · '), suma(c), () => { const malo = this.penaze < c; return `${m.zisk ? `<p class="dp-p">${esc(m.zisk)}</p>` : ''}${this.udaje(m, r)}${r ? postupHtml(m, esc) : ''}<div class="dp-g">${cfg.hrac ? `${r ? '' : `<label class="dp-ks">Počet <select data-b="ks">${[1, 2, 3, 4, 5, 6, 8, 10].map((n) => `<option value="${n}">${n}</option>`).join('')}</select></label>`}<button type="button" class="main" data-b="kup"${malo ? ' disabled' : ''}>Kúpiť za ${suma(c)}</button>` : ''}<button type="button" data-b="navrh">Vyskúšať farby a grafity</button>${r || !m.nakl ? '<button type="button" data-b="dnu"></button>' : ''}</div>${cfg.hrac && malo ? `<p class="dp-p">Chýba ti ${suma(c - this.penaze)}. Peniaze zarobíš misiami v jazde online.</p>` : ''}<details class="dp-st"><summary>Čo sa dá upraviť a za koľko</summary><table>${this.cenyText(r).map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></details>`; }, this.nahlad(m.id, r)); }).join('')}</ul>${zob.length ? '' : '<p class="dp-p">Tejto kombinácii filtrov nič nezodpovedá.</p>'}`; this.naviazFiltre(zz);
    this.T.querySelectorAll('[data-o]').forEach((b) => { b.onclick = () => { this.obch = b.dataset.o; this.T.scrollTop = 0; this.obsah(); }; }); this.T.querySelectorAll('[data-kat]').forEach((b) => { b.onclick = () => { this.kat[this.obch] = b.dataset.kat; this.obsah(); }; }); this.zoznam(() => r); const id = this.co && this.co.id, c = C[id] && C[id].c, ks = this.T.querySelector('[data-b="ks"]'), k = this.T.querySelector('[data-b="kup"]'); this.b('dnu', () => this.vstup(r ? 'rusen' : 'vozen')); this.b('navrh', () => this.navrhni(id, r, c));
    if (ks) ks.onchange = () => { k.textContent = 'Kúpiť za ' + suma(c * ks.value); k.disabled = this.penaze < c * ks.value; };
    this.b('kup', () => { const n = ks ? +ks.value : 1; this.posli({ akcia: 'kup', typ: id, rusen: r ? 1 : 0, n, cena: n * c }, () => (n > 1 ? `Kúpené, ${n} ${n < 5 ? 'vozne' : 'vozňov'} máš v depe.` : 'Kúpené. Teraz ho môžeš upraviť alebo s ním jazdiť.')).then((q) => { if (!q) return; this.karta = 'moje'; this.vystav({ r: r ? 1 : 0, id: q.kody[0] }, false); this.T.scrollTop = 0; this.obsah(); const e = this.T.querySelector('.on'); if (e) e.scrollIntoView({ block: 'nearest' }); }); });
  }
  // --- súpravy
  uSupravy() {
    const { esc, cfg } = this.h, S = this.G.supravy; if (!cfg.hrac) { this.T.innerHTML = this.login('Vlastné súpravy sa ukladajú k účtu.'); return; }
    this.T.innerHTML = `<p class="dp-p">Zlož si vlak z vlastných rušňov a vozňov. Potom ho vyberieš v menu pri voľnej jazde aj v jazde online.</p>${S.length ? `<ul class="dp-zoz">${S.map((s, i) => { const o = this.co && this.co.sid === s.id, n = s.voz.length; return `<li class="${o ? 'on' : ''}"><button type="button" class="dp-pol" data-s="${i}" aria-expanded="${!!o}"><span><b>${esc(s.nazov)}</b><small>${s.rus && najdiRusen(s.rus) ? esc(najdiRusen(s.rus).nazov) : 'požičaný rušeň'}, ${n === 1 ? '1 vozeň' : n > 1 && n < 5 ? n + ' vozne' : n + ' vozňov'}</small></span></button>${o ? '<div class="dp-det"><div class="dp-g"><button type="button" class="main" data-b="jazdi">Jazdiť</button><button type="button" data-b="zmen">Zmeniť</button><button type="button" data-b="zmaz">Rozpojiť</button></div><div class="dp-krs"></div></div>' : ''}</li>`; }).join('')}</ul>` : ''}
      <div class="dp-g"><button type="button"${S.length ? '' : ' class="main"'} data-b="nova"${this.G.vozidla.length ? '' : ' disabled'}>Zostaviť novú súpravu</button></div>${this.G.vozidla.length ? '' : '<p class="dp-p">Najprv si kúp aspoň jedno vozidlo.</p>'}`;
    this.T.querySelectorAll('[data-s]').forEach((b) => { b.onclick = () => { const s = S[+b.dataset.s]; this.vystav({ voz: s.voz, rus: s.rus, sid: s.id }); this.obsah(); }; }); const s = this.co && S.find((q) => q.id === this.co.sid);
    this.b('nova', () => { this.sup = { id: '', nazov: '', rus: (this.G.vozidla.find((v) => v.rusen) || { kod: '' }).kod, voz: [] }; this.vystav({ voz: [], rus: this.sup.rus }); this.obsah(); }); if (!s) return; this.kresliSup(s); this.b('jazdi', () => { this.vrat(); this.h.hraj({ rus: s.rus, supr: s.id }); }); this.b('zmen', () => { this.sup = kopia(s); this.obsah(); }); this.b('zmaz', () => this.posli({ akcia: 'zmazsupravu', id: s.id }, () => 'Súprava je rozpojená, vozidlá ostali v depe.').then((r) => r && this.obsah()));
  }
  /** ponuka kresieb cez celé vozidlo alebo vlak; cena(k) = koľko by stála */
  kresby(teraz, cena) { const zad = this.G.zadarmo || []; return `<div class="dp-vz dp-kr">${[['', 'Bez kresby'], ...KRESBY].map(([k, n]) => { const mam = k && !cena(k, 1), c = k && !zad.includes(k) ? cena(k) : 0; return `<button type="button" data-kr="${k}" aria-pressed="${k === (teraz || '')}"><i${k ? ` style="background-image:url(${ukazka(k)})"` : ''}></i><span>${n}</span><small>${!k ? '' : mam ? 'máš' : c ? suma(c) : 'zadarmo'}</small></button>`; }).join('')}</div>`; }
  vyberKresby(D, f) { const y = this.T; D.querySelectorAll('[data-kr]').forEach((b) => { b.onclick = () => { const t = y.scrollTop; f(b.dataset.kr); y.scrollTop = t; }; }); }
  /** jedna kresba na všetky vozidlá zostavenej súpravy; najprv ju len ukáže, zaplatí sa naraz */
  kresliSup(s) {
    const V = [s.rus, ...s.voz].map((k) => this.G.vozidla.find((v) => v.kod === k)).filter(Boolean), C = this.G.ceny, u = this.vk && this.vk.id === s.id ? this.vk : (this.vrat(), this.vk = { id: s.id, k: V.every((v) => (v.d.k || '') === (V[0].d.k || '')) ? V[0].d.k || '' : null, V: V.map((v) => [v.kod, kopia(v.d)]) }), cena = (k, vse) => V.reduce((a, v) => a + cenaUprav(v.d, { ...v.d, k }, v.rusen, v.cena, C, vse ? [] : this.G.zadarmo), 0);
    const D = this.T.querySelector('.dp-krs'), zm = u.k !== null && V.some((v) => (v.d.k || '') !== u.k), e = u.k && zm ? cena(u.k) : 0; D.innerHTML = `<h3>Kresba na celý vlak</h3>${this.kresby(zm || u.k !== null ? u.k : '-', cena)}<p class="dp-p">Namaľujú sa všetky tvoje vozidlá v súprave${s.rus ? '' : '. Požičaný rušeň ostane pôvodný'}.</p>`;
    this.vyberKresby(D, (k) => { u.k = k; for (const [kod, d] of u.V) { const n = kopia(d); if (k) n.k = k; else delete n.k; nastavVzhlad(kod, n); } this.tZm = performance.now(); this.kresliSup(s); });
    this.F.hidden = !zm; if (!zm) return; this.F.innerHTML = `<span>${e > this.penaze ? 'Chýba ti ' + suma(e - this.penaze) : e ? 'Celý vlak' : 'Bez poplatku'}<b>${e ? suma(e) : ''}</b></span><button type="button" class="main"${e <= this.penaze ? '' : ' disabled'}>${e ? 'Zaplatiť' : 'Uložiť'}</button>`;
    this.F.querySelector('.main').onclick = () => this.posli({ akcia: 'kresbasupravy', id: s.id, k: u.k, cena: e }, (r) => (r.eur ? 'Zaplatené ' + suma(r.eur) + '. ' : 'Uložené. ') + 'Vlak uvidia všetci hráči.').then((r) => { if (!r) return; this.vk = null; for (const v of this.G.vozidla) if (u.V.some((q) => q[0] === v.kod)) nastavVzhlad(v.kod, kopia(v.d)); this.obsah(); });
  }
  /** nezaplatená ukážka na súprave sa vráti späť */
  vrat() { const u = this.vk; this.vk = null; if (u) for (const [kod, d] of u.V) nastavVzhlad(kod, d); }
  koniecSup() { this.sup = null; this.obsah(); }
  uSuprava() {
    const { esc } = this.h, s = this.sup, V = this.G.vozidla, R = V.filter((v) => v.rusen), W = V.filter((v) => !v.rusen && !s.voz.includes(v.kod)), n = (k) => esc((VAGONY[k] || najdiRusen(k) || { nazov: k }).nazov), stara = this.G.supravy.find((q) => q.id === s.id), eur = stara && stara.rus === s.rus && stara.voz.join() === s.voz.join() ? 0 : this.G.ceny.supr;
    this.T.innerHTML = `<label class="dp-po">Názov<input type="text" maxlength="40" data-b="nazov" value="${esc(s.nazov)}" placeholder="Moja súprava"></label><label class="dp-po">Rušeň<select data-b="rus"><option value="">Požičaný, vyberiem pri jazde</option>${R.map((v) => `<option value="${v.kod}"${v.kod === s.rus ? ' selected' : ''}>${n(v.kod)}</option>`).join('')}</select></label>
      <h3>Vozne <small>${s.voz.length} z 24</small></h3>${s.voz.length ? `<ol class="dp-rad">${s.voz.map((k, i) => `<li><span>${n(k)}</span><button type="button" data-h="${i}" aria-label="Posunúť dopredu"${i ? '' : ' disabled'}>▲</button><button type="button" data-dl="${i}" aria-label="Posunúť dozadu"${i < s.voz.length - 1 ? '' : ' disabled'}>▼</button><button type="button" data-x="${i}" aria-label="Odobrať">✕</button></li>`).join('')}</ol>` : '<p class="dp-p">Súprava nemá žiadny vozeň.</p>'}
      ${W.length ? `<h3>Pridať z depa</h3><ul class="dp-zoz">${W.map((v) => `<li><button type="button" class="dp-pol" data-p="${v.kod}"${s.voz.length >= 24 ? ' disabled' : ''}>${this.nahlad(v.typ, 0)}<span><b>${n(v.kod)}</b></span><em>Pridať</em></button></li>`).join('')}</ul>` : '<p class="dp-p">Všetky tvoje vozne sú už v súprave. Ďalšie kúpiš v obchode.</p>'}`;
    this.F.hidden = false; this.F.innerHTML = `<button type="button" class="main"${(s.voz.length || s.rus) && eur <= this.penaze ? '' : ' disabled'}>${eur ? 'Zostaviť za ' + suma(eur) : 'Uložiť'}</button>`; const znova = () => { this.vystav({ voz: s.voz, rus: s.rus, sid: s.id }, false); this.obsah(); };
    this.T.querySelector('[data-b="nazov"]').oninput = (e) => { s.nazov = e.target.value; }; this.T.querySelector('[data-b="rus"]').onchange = (e) => { s.rus = e.target.value; znova(); }; const vym = (i, j) => { [s.voz[i], s.voz[j]] = [s.voz[j], s.voz[i]]; znova(); }; for (const [a, f] of [['h', (i) => vym(i, i - 1)], ['dl', (i) => vym(i, i + 1)], ['x', (i) => { s.voz.splice(i, 1); znova(); }]]) this.T.querySelectorAll(`[data-${a}]`).forEach((b) => { b.onclick = () => f(+b.dataset[a]); }); this.T.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => { s.voz.push(b.dataset.p); znova(); }; });
    this.F.firstElementChild.onclick = () => this.posli({ akcia: 'suprava', id: s.id, nazov: s.nazov, rus: s.rus, voz: s.voz }, () => 'Súprava je zostavená, nájdeš ju v menu medzi vlakmi.').then((r) => { if (!r) return; this.sup = null; const q = this.G.supravy.find((x) => x.id === r.suprava); if (q) this.vystav({ voz: q.voz, rus: q.rus, sid: q.id }); this.obsah(); });
  }

  // ---------------------------------------------------------------- úprava vozidla: náter, nápisy a kresby, vnútro, technika
  /** návrh vzhľadu vozidla z obchodu ešte pred kúpou; kód s číslom 0 patrí len tejto ukážke */
  navrhni(id, r, cena) { const kod = r ? id + 'q0' : id + 'Q0', f = r && this.h.farby(id); nastavVzhlad(kod, f ? { f: { ...f } } : {}); this.zacniUpravy(kod, { kod, typ: id, rusen: r ? 1 : 0, cena, novy: 1 }); }
  zacniUpravy(kod, novy) { const v = novy || this.vozidlo(kod); this.up = { kod, v, r: v.rusen, stare: kopia(vzhlad(kod)), d: kopia(vzhlad(kod)), sek: 'nater', i: -1, sprej: 0, farba: '#e0407b', hr: 40 }; if (this.vnutri) this.von(); this.vystav({ r: v.rusen, id: kod }, false); this.pohlad('p'); this.T.scrollTop = 0; this.obsah(); }
  zahod() { if (!this.up) return; REZIM.w = 0; this.spin = 0; nastavVzhlad(this.up.kod, this.up.stare); const n = this.up.v; this.up = null; if (this.vnutri) this.von(true); if (n.novy) this.co = null; }
  koniecUprav() { if (this.cena() && !this.up.iste) { this.up.iste = 1; return this.sprava('Zmeny nie sú zaplatené. Ďalším kliknutím na Späť ich zahodíš.', true); } const n = this.up.v; this.zahod(); if (n.novy && this.otv) { this.karta = 'obchod'; this.vystav({ r: n.rusen, id: n.typ }); } this.obsah(); }
  cena() { const u = this.up; return cenaUprav(u.stare, u.d, u.r, u.v.cena, this.G.ceny || this.h.cfg.cenyUprav, this.G.zadarmo); }
  zmena() { if (!this.up) return; this.up.iste = 0; this.spin = 1; this.pata(); }
  zmenene() { const p = (o) => JSON.stringify(Object.keys(o).sort().map((k) => [k, o[k]])); return p(this.up.d) !== p(this.up.stare); }
  pata() { if (!this.up) return; if (this.up.v.novy) return this.pataNova(); const e = this.cena(), z = this.zmenene(); this.F.hidden = false; this.F.innerHTML = `<span>${z ? (e > this.penaze ? 'Chýba ti ' + suma(e - this.penaze) : e ? 'Úpravy spolu' : 'Bez poplatku') : 'Zatiaľ bez zmien'}<b>${e ? suma(e) : ''}</b></span><button type="button" class="main"${z && e <= this.penaze ? '' : ' disabled'}>${e ? 'Zaplatiť' : 'Uložiť'}</button>`; this.F.querySelector('.main').onclick = () => this.uloz(); }
  /** ukážka z obchodu: kúpa vozidla aj s návrhom naraz */
  pataNova() {
    const u = this.up, c = u.v.cena, e = this.cena(), S = c + e, h = this.h.cfg.hrac; this.F.hidden = false; this.F.innerHTML = `<span>${!h ? 'Kupovať môže len prihlásený hráč' : S > this.penaze ? 'Chýba ti ' + suma(S - this.penaze) : e ? 'Vozidlo ' + suma(c) + ' a úpravy ' + suma(e) : 'Vozidlo bez úprav'}<b>${suma(S)}</b></span><button type="button" class="main"${h && S <= this.penaze ? '' : ' disabled'}>Kúpiť</button>`;
    this.F.querySelector('.main').onclick = async () => { const d = kopia(u.d); let r = await this.posli({ akcia: 'kup', typ: u.v.typ, rusen: u.v.rusen, n: 1, cena: c }); if (!r) return; const kod = r.kody[0]; if (e || d.m) r = await this.posli({ akcia: 'uprav', kod, d, cena: e }); this.zahod(); this.karta = 'moje'; if (r) nastavVzhlad(kod, kopia(this.vozidlo(kod).d)); this.vystav({ r: u.v.rusen, id: kod }); this.T.scrollTop = 0; this.obsah(); if (r) this.sprava('Kúpené aj s tvojím vzhľadom. Uvidia ho všetci hráči.'); };
  }
  async uloz() { const u = this.up, r = await this.posli({ akcia: 'uprav', kod: u.kod, d: u.d, cena: this.cena() }, (q) => (q.eur ? 'Zaplatené ' + suma(q.eur) + '. Úpravy vidia všetci hráči.' : 'Uložené.')); if (!r || this.up !== u) return; const d = this.vozidlo(u.kod).d; u.stare = kopia(d); u.d = kopia(d); u.v = this.vozidlo(u.kod); nastavVzhlad(u.kod, kopia(d)); this.obsah(); }
  uUprava() {
    const { esc } = this.h, u = this.up, m = u.r ? najdiRusen(u.kod) : VAGONY[u.kod], z = u.r ? najdiRusen(u.v.typ) : VAGONY[u.v.typ], C = this.G.ceny || this.h.cfg.cenyUprav, ci = u.r ? 0 : 1, S = [['nater', 'Náter'], ['kresba', 'Nápisy a grafity'], ...(!u.r && !m.nakl ? [['vnutro', 'Vnútro']] : []), ['tech', 'Technika']];
    this.T.innerHTML = `<label class="dp-po">Názov vozidla<input type="text" maxlength="32" data-b="m" value="${esc(u.d.m || '')}" placeholder="${esc(z.nazov)}"></label><div class="dp-cip">${S.map(([k, t]) => `<button type="button" data-sek="${k}" aria-pressed="${k === u.sek}">${t}</button>`).join('')}</div><div class="dp-sek"></div>`;
    const D = this.T.querySelector('.dp-sek'), daj = (k, o, id, v, zak) => { const q = u.d[k] || (u.d[k] = {}); if (v.toLowerCase() === zak.toLowerCase()) delete q[id]; else q[id] = v.toLowerCase(); if (!Object.keys(q).length) delete u.d[k]; this.zmena(); }, za = (t) => `<p class="dp-p">${t}</p>`;
    this.T.querySelector('[data-b="m"]').oninput = (e) => { const t = e.target.value.trim(); if (t) u.d.m = t; else delete u.d.m; this.zmena(); }; this.T.querySelectorAll('[data-sek]').forEach((b) => { b.onclick = () => { const bol = u.sek; u.sek = b.dataset.sek; u.sprej = 0; if (u.sek === 'vnutro') { if (!this.vnutri) this.vstup('vozen'); } else if (bol === 'vnutro' && this.vnutri) this.von(true); this.obsah(); }; });
    const boky = () => `<div class="dp-seg"><button type="button" data-po="l">Ľavý bok</button><button type="button" data-po="p">Pravý bok</button><button type="button" data-po="s">Zboku spredu</button></div>`, bokyF = () => D.querySelectorAll('[data-po]').forEach((b) => { b.onclick = () => { if (this.vnutri) this.von(); this.pohlad(b.dataset.po === 's' ? 'sikmo' : b.dataset.po); }; });
    if (u.sek === 'nater') {
      const zak = u.r ? farbyRusna(z, null) : null, P = u.r ? (m.farby || []).map((f) => [f.id, f.nazov, zak[f.id]]) : paletaMojho(u.kod).map(([c, n]) => ['f' + c.slice(1), n, c]), F = u.d.f || {};
      D.innerHTML = `${boky()}<h3>Kresba cez celé vozidlo</h3>${this.kresby(u.d.k, (k) => (k === u.stare.k ? 0 : C.kresba[k][ci]))}${za('Maskáč prekryje aj strechu a čelá. Celý vlak naraz namaľuješ v karte Súpravy.')}${u.r ? `<h3>Hotové nátery</h3><div class="dp-vz">${VZORY.map(([n, f], i) => { const q = farbyRusna(z, f); return `<button type="button" data-vz="${i}"><i style="background:linear-gradient(${q.hlavna} 0 38%,${q.pas} 38% 62%,${q.hlavna} 62%)"></i>${n}</button>`; }).join('')}</div>` : ''}<h3>Vlastné farby <small>${suma(C.plocha[ci])} za plochu</small></h3><div class="dp-f">${P.map(([k, n, c]) => `<label>${esc(n)}<input type="color" data-f="${k}" value="${F[k] || c}"></label>`).join('')}</div><h3>Lak <small>${suma(C.lak[ci])}</small></h3><div class="dp-seg">${LAKY.map(([n], i) => `<button type="button" data-l="${i}" aria-pressed="${i === (u.d.l || 0)}">${n}</button>`).join('')}</div>`;
      D.querySelectorAll('[data-f]').forEach((i) => { const p = P.find((q) => q[0] === i.dataset.f); i.oninput = () => daj('f', 0, p[0], i.value, p[2]); }); D.querySelectorAll('[data-vz]').forEach((b) => { b.onclick = () => { delete u.d.f; const f = VZORY[+b.dataset.vz][1]; if (f) for (const p of P) if (f[p[0]]) daj('f', 0, p[0], f[p[0]], p[2]); this.zmena(); this.obsah(); }; }); D.querySelectorAll('[data-l]').forEach((b) => { b.onclick = () => { const l = +b.dataset.l; if (l) u.d.l = l; else delete u.d.l; this.zmena(); this.obsah(); }; }); this.vyberKresby(D, (k) => { if (k) u.d.k = k; else delete u.d.k; this.zmena(); this.obsah(); }); bokyF();
    } else if (u.sek === 'kresba') { this.uKresba(D, boky()); bokyF(); }
    else if (u.sek === 'vnutro') {
      const P = paletaVnutra(u.kod).map((c, i) => ['f' + c.slice(1), 'Farba ' + (i + 1), c]), F = u.d.i || {}; D.innerHTML = `<h3>Farby vnútra <small>${suma(C.vnutro[1])} za plochu</small></h3><div class="dp-f">${P.map(([k, n, c]) => `<label>${n}<input type="color" data-f="${k}" value="${F[k] || c}"></label>`).join('')}</div><h3>Svetlo <small>${suma(C.svetlo[1])}</small></h3><div class="dp-f"><label>Farba lámp<input type="color" data-sv value="${u.d.s || '#ffffff'}"></label></div><div class="dp-g"><button type="button" data-b="dnu"></button></div>`;
      D.querySelectorAll('[data-f]').forEach((i) => { const p = P.find((q) => q[0] === i.dataset.f); i.oninput = () => daj('i', 0, p[0], i.value, p[2]); }); D.querySelector('[data-sv]').oninput = (e) => { if (e.target.value === '#ffffff') delete u.d.s; else u.d.s = e.target.value; this.zmena(); }; this.b('dnu', () => this.vstup('vozen'));
    } else {
      const T = [...(u.r ? [['vy', 'Výkon a ťah', 'vykon', 5]] : []), ['br', 'Brzdy', 'brzdy', u.r ? 6 : 8]]; D.innerHTML = T.map(([k, n, c, p]) => { const s = Math.round(u.v.cena * C[c][ci] / 100), mam = u.stare[k] || 0, t = u.d[k] || 0; return `<h3>${n} <small>${suma(s)} za stupeň</small></h3><div class="dp-seg">${[0, 1, 2, 3].map((i) => `<button type="button" data-t="${k}" data-n="${i}" aria-pressed="${i === t}">${i ? '+' + i * p + ' %' : 'Pôvodné'}</button>`).join('')}</div>${mam && t < mam ? za('Za nižší stupeň sa peniaze nevracajú.') : ''}`; }).join('') + this.udaje(m, u.r) + za('Vylepšenia platia vo voľnej jazde aj v jazde online.');
      D.querySelectorAll('[data-t]').forEach((b) => { b.onclick = () => { const n = +b.dataset.n; if (n) u.d[b.dataset.t] = n; else delete u.d[b.dataset.t]; nastavVzhlad(u.kod, kopia(u.d)); this.zmena(); this.obsah(); }; });
    } this.pata();
  }
  uKresba(D, boky) {
    const { esc } = this.h, u = this.up, C = this.G.ceny || this.h.cfg.cenyUprav, ci = u.r ? 0 : 1, V = u.d.v || (u.d.v = []), v = V[u.i]; if (!V.length) delete u.d.v; const pos = (n, k, a, b, j = '') => `<label class="dp-pos">${n}<input type="range" min="${a}" max="${b}" step="1" data-w="${k}" value="${v[k]}"><output>${Math.round(v[k] / (j === '%' ? 10 : 1))}${j}</output></label>`, vyb = (M, k) => `<div class="dp-cip">${M.map((n, i) => `<button type="button" data-kk="${i}" aria-pressed="${i === v.k}">${Array.isArray(n) ? n[0] : n}</button>`).join('')}</div>`;
    let H = `${boky}<h3>Pridať <small>najviac 12 vrstiev</small></h3><div class="dp-seg dp-prid">${Object.entries(VRSTVA).map(([k, n]) => `<button type="button" data-pr="${k}"${V.length >= 12 ? ' disabled' : ''}>${n}<small>${suma(C[k][ci])}</small></button>`).join('')}</div>`;
    if (V.length) H += `<ul class="dp-vr">${V.map((q, i) => `<li class="${i === u.i ? 'on' : ''}"><button type="button" data-i="${i}" aria-pressed="${i === u.i}"><i style="background:${q.t === 'sprej' && q.b.length ? q.b[0].c : q.c}"></i>${q.t === 'text' ? esc(q.w) : q.t === 'graf' ? GRAF[q.k][0] : q.t === 'pruh' ? PRUHY[q.k] + ' pruh' : 'Sprej'}</button><button type="button" data-hore="${i}" aria-label="Presunúť navrch"${i < V.length - 1 ? '' : ' disabled'}>▲</button><button type="button" data-x="${i}" aria-label="Zmazať vrstvu">✕</button></li>`).join('')}</ul>`;
    if (v && v.t !== 'sprej') H += `<div class="dp-vrd">${v.t === 'text' ? `<label class="dp-po">Text<input type="text" maxlength="28" data-w="w" value="${esc(v.w)}"></label>` + vyb(PISMA) : v.t === 'graf' ? vyb(GRAF) : vyb(PRUHY)}<div class="dp-f"><label>Farba<input type="color" data-w="c" value="${v.c}"></label><label>Druhá farba<input type="color" data-w="d" value="${v.d}"></label></div>${v.t === 'pruh' ? '' : pos('Poloha', 'x', 0, 1000, '%')}${pos('Výška', 'y', 0, 1000, '%')}${pos('Veľkosť', 'h', v.t === 'pruh' ? 30 : 100, v.t === 'pruh' ? 700 : 1200, '%')}${v.t === 'pruh' ? '' : pos('Natočenie', 'r', -90, 90, '°')}<div class="dp-seg">${['Oba boky', 'Pravý', 'Ľavý'].map((n, i) => `<button type="button" data-ss="${i}" aria-pressed="${i === v.s}">${n}</button>`).join('')}</div></div>`;
    if (v && v.t === 'sprej') H += `<div class="dp-vrd"><div class="dp-f"><label>Farba spreja<input type="color" data-spf value="${u.farba}"></label></div><label class="dp-pos">Hrúbka<input type="range" min="8" max="200" data-sph value="${u.hr}"><output>${u.hr}</output></label><div class="dp-g"><button type="button" data-spz${v.b.length ? '' : ' disabled'}>Vrátiť ťah</button><button type="button" data-spk>${u.sprej ? 'Hotovo' : 'Sprejovať ďalej'}</button></div></div>`;
    D.innerHTML = H; const pri = (s, f) => D.querySelectorAll(s).forEach((b) => { b.onclick = () => { f(b); this.zmena(); this.obsah(); }; });
    pri('[data-pr]', (b) => { const t = b.dataset.pr, n = { t, x: 500, y: t === 'pruh' ? 300 : 520, h: t === 'pruh' ? 160 : t === 'graf' ? 700 : 420, r: 0, c: t === 'text' ? '#ffffff' : '#ffc21f', d: '#c8322a', k: t === 'text' ? 2 : 0, s: 0 }; if (t === 'text') n.w = 'Môj vlak'; if (t === 'sprej') { Object.assign(n, { y: 500, h: 300, b: [] }); u.sprej = 1; } else u.sprej = 0; u.d.v = [...(u.d.v || []), n]; u.i = u.d.v.length - 1; });
    pri('[data-i]', (b) => { u.i = +b.dataset.i; u.sprej = 0; }); pri('[data-x]', (b) => { u.d.v.splice(+b.dataset.x, 1); if (!u.d.v.length) delete u.d.v; u.i = -1; u.sprej = 0; }); pri('[data-hore]', (b) => { const i = +b.dataset.hore; [V[i], V[i + 1]] = [V[i + 1], V[i]]; u.i = i + 1; }); pri('[data-kk]', (b) => { v.k = +b.dataset.kk; }); pri('[data-ss]', (b) => { v.s = +b.dataset.ss; if (v.s) this.pohlad(v.s === 1 ? 'p' : 'l'); }); pri('[data-spz]', () => { v.b.pop(); }); pri('[data-spk]', () => { u.sprej = u.sprej ? 0 : 1; });
    D.querySelectorAll('[data-w]').forEach((e) => { const k = e.dataset.w; e.oninput = () => { if (k === 'w') { if (!e.value.trim()) return; v.w = e.value.trim(); } else v[k] = e.type === 'range' ? Math.round(+e.value) : e.value; if (e.nextElementSibling) e.nextElementSibling.textContent = k === 'r' ? v[k] + '°' : Math.round(v[k] / 10) + '%'; if (e.type === 'range') REZIM.w = 2048; this.zmena(); }; if (e.type === 'range') e.onchange = () => { REZIM.w = 0; this.zmena(); }; /* pri texte nie: prekreslenie päty by zjedlo klik na tlačidlo */ });
    const f = D.querySelector('[data-spf]'), h = D.querySelector('[data-sph]'); if (f) f.oninput = () => { u.farba = f.value; }; if (h) h.oninput = () => { u.hr = +h.value; h.nextElementSibling.textContent = h.value; };
  }
  /** bod na boku vozidla pod ukazovateľom: { x, y v tisícinách, s = bok } */
  naBoku(e) {
    const R = this.el.getBoundingClientRect(), N = this.L ? this.L.nalepky || [] : this.vlak.voz[0] ? this.vlak.voz[0].G.children.filter((c) => c.userData.nalepka) : []; if (!N.length) return null; BOD.set((e.clientX - R.left) / R.width * 2 - 1, 1 - (e.clientY - R.top) / R.height * 2); this.h.cam.updateMatrixWorld(); RAY.setFromCamera(BOD, this.h.cam); const p = RAY.intersectObjects(N, false)[0]; if (!p) return null; const s = p.uv.y > 0.5 ? 1 : 2; return { x: p.uv.x * 1000, y: 1000 - (s === 1 ? p.uv.y * 2 - 1 : p.uv.y * 2) * 1000, s };
  }
  /** začiatok ťahania po vozidle: posun vrstvy alebo sprej; null = otáča sa pohľad */
  chyt(e) {
    const u = this.up, v = u && u.sek === 'kresba' && !this.vnutri && u.d.v && u.d.v[u.i]; if (!v || (v.t === 'sprej' && !u.sprej)) return null; const p = this.naBoku(e); if (!p) return null;
    if (v.t === 'sprej') { const pocet = v.b.reduce((a, q) => a + q.p.length, 0); if (v.b.length >= 60 || pocet > 3800) { this.sprava('Táto vrstva je plná, pridaj ďalší sprej.', true); return null; } const T = { c: u.farba, w: u.hr, s: p.s, p: [Math.round(p.x * 4), Math.round(p.y)] }; v.b.push(T); REZIM.w = 2048; this.zmena(); if (v.b.length === 1) setTimeout(() => this.obsah(), 0); return (q) => { const n = this.naBoku(q); if (!n || n.s !== T.s || T.p.length > 396) return; const a = Math.round(n.x * 4), b = Math.max(0, Math.min(1000, Math.round(n.y))), l = T.p.length; if (Math.hypot((a - T.p[l - 2]) * 2, b - T.p[l - 1]) < 14) return; T.p.push(Math.max(0, Math.min(4000, a)), b); this.zmena(); }; }
    if (v.s && v.s !== p.s) return null; const dx = v.x - p.x, dy = v.y - p.y; REZIM.w = 2048; return (q) => { const n = this.naBoku(q); if (!n || n.s !== p.s) return; if (v.t !== 'pruh') v.x = Math.max(0, Math.min(1000, Math.round(n.x + dx))); v.y = Math.max(0, Math.min(1000, Math.round(n.y + dy))); for (const k of ['x', 'y']) { const i = this.T.querySelector(`[data-w="${k}"]`); if (i) { i.value = v[k]; i.nextElementSibling.textContent = Math.round(v[k] / 10) + '%'; } } this.zmena(); };
  }

  // ---------------------------------------------------------------- správa modelov (len správca, práva overuje aj server)
  uSprava() {
    const { esc } = this.h, id = this.sprId || (this.sprId = 'R' + typ(this.h.model().id)); this.T.innerHTML = `<p class="dp-p">Údaje typu pre všetkých hráčov. Farby si každý hráč platí na vlastnom vozidle.</p><select data-b="typ" aria-label="Typ vozidla"><optgroup label="Rušne">${abc(RUSNE).map((r) => `<option value="R${r.id}"${'R' + r.id === id ? ' selected' : ''}>${esc(r.nazov)}</option>`).join('')}</optgroup><optgroup label="Vozne">${abc(Object.values(VAGONY)).map((v) => `<option value="${v.id}"${v.id === id ? ' selected' : ''}>${esc(v.nazov)}</option>`).join('')}</optgroup></select><div class="dp-s"></div>`;
    const ukaz = () => { const r = !VAGONY[this.sprId], k = r ? this.sprId.slice(1) : this.sprId; if (!this.je(k)) this.vystav({ r: r ? 1 : 0, id: k }); }; ukaz(); this.T.querySelector('[data-b="typ"]').onchange = (e) => { this.sprId = e.target.value; ukaz(); this.obsah(); }; this.sprava_();
  }
  sprava_() {
    const E = this.pn.querySelector('.dp-s'); if (!E) return; const { esc, cfg } = this.h, U = cfg.depoSprava.modely, id = this.sprId, m = model(id), z = povodne(id), u = U[id] || {}, jeR = !VAGONY[id];
    E.innerHTML = `
      <label>Názov<input type="text" data-u="nazov" maxlength="60" value="${esc(u.nazov || '')}" placeholder="${esc(z.nazov)}"></label>${jeR ? `<label>Popis<input type="text" data-u="popis" maxlength="120" value="${esc(u.popis || '')}" placeholder="${esc(z.popis)}"></label>${POLIA.map(([k, t, j, d]) => `<label>${t} (${j})<input type="number" min="1" step="any" data-t="${k}" data-k="${d}" value="${u.spec && u.spec[k] ? u.spec[k] / d : ''}" placeholder="${z.spec[k] / d}"></label>`).join('')}` : ''}
      <label class="dp-ch"><input type="checkbox" data-u="udrzba"${u.udrzba ? ' checked' : ''}> V údržbe, hráči ho nemajú vo výbere</label>
      <h3>Kniha údržby</h3><ul class="dp-kn"></ul><div class="dp-g"><input type="text" maxlength="200" data-nova aria-label="Nová úloha" placeholder="Čo treba opraviť"><button type="button" data-prid>Pridať</button></div>
      <div class="dp-g"><button type="button" class="main" data-uloz>Uložiť úpravy</button><button type="button" data-povodne>Vrátiť pôvodné</button></div>`;
    const q = (s) => E.querySelector(s), kn = (u.kniha || []).map((k) => ({ ...k })), ul = q('.dp-kn'), knK = () => { ul.innerHTML = kn.length ? kn.map((k, i) => `<li><label><input type="checkbox" data-h="${i}"${k.h ? ' checked' : ''}><span>${esc(k.t)}</span></label><button type="button" data-x="${i}" aria-label="Zmazať úlohu">✕</button></li>`).join('') : '<li class="nic">Zatiaľ bez úloh.</li>'; ul.querySelectorAll('[data-h]').forEach((c) => { c.onchange = () => { kn[+c.dataset.h].h = c.checked ? 1 : 0; }; }); ul.querySelectorAll('[data-x]').forEach((b) => { b.onclick = () => { kn.splice(+b.dataset.x, 1); knK(); }; }); }; knK();
    const zober = () => { const o = { nazov: q('[data-u="nazov"]').value.trim(), udrzba: q('[data-u="udrzba"]').checked ? 1 : 0, kniha: kn }; if (jeR) { o.popis = q('[data-u="popis"]').value.trim(); o.spec = {}; E.querySelectorAll('[data-t]').forEach((i) => { if (+i.value > 0) o.spec[i.dataset.t] = +i.value * +i.dataset.k; }); } return o; };
    const ukaz = (o) => { pouzi(id, o);  };
    const prid = () => { const i = q('[data-nova]'), t = i.value.trim(); if (!t || kn.length >= 60) return; kn.push({ t, h: 0 }); i.value = ''; knK(); i.focus(); }; q('[data-prid]').onclick = prid; q('[data-nova]').onkeydown = (e) => { if (e.key === 'Enter') prid(); };
    const posli = async (o) => { const b = q('[data-uloz]'); b.disabled = true; try { const r = await this.h.post(cfg.depoSprava.url, { id, ...o }); U[id] = r.uprava || {}; ukaz(U[id]); this.h.zmenene(id); this.sprava('Úpravy sú uložené, ostatní hráči ich uvidia po obnovení stránky.'); this.obsah(); } catch (e) { b.disabled = false; this.sprava('Neuložené: ' + e.message, true); } };
    q('[data-uloz]').onclick = () => posli(zober()); q('[data-povodne]').onclick = () => posli({ kniha: kn });
  }}
