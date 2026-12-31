// Misie zlatých baní pod zemou. Kremnica: Prvá fára pre jedného, Voda na koľaji a Protivlak pre dvoch; príbeh je v src/bana-vozik.js, Hodruša a Pezinok v src/bana-dalsie.js (prvok X). Odmenu, kroky a spoločný stav dvojice drží server (includes/bana-misie.php).
// Tu je priebeh, návod, nakladanie pod násypkou, výťah, voda, čerpadlá, telefóny, postavy a vlak druhého hráča. Os trate v metroch je v src/bana-os.js.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { BanskaOs } from './bana-os.js';
import { klietka, banskyMat, tma } from './bana.js';
import { Vozik } from './bana-vozik.js';
import { DALSIE } from './bana-dalsie.js';
import { Clen } from './clen.js';
import { efekty } from './efekty.js';
import { Vlak } from './vlak.js';
import { suma } from './misie.js';

const VOZ = 10, KROKOM = 2.6 / 3.6, NAPLN = 2.6 /* s na vozík */, VO_VODE = 5 / 3.6, ZNACKA = 15 /* cm vody, po ktorú vlak prejde */, NAJV = 45, TELEFON = 70, STOJ = 60 /* m medzi protiidúcimi vlakmi */;
/** voda: miesta v metroch pred začiatkom stanice výťah, začiatočná výška, stúpanie v cm za minútu, čerpadlo uberá CERPA */
const VODA = [{ d: 440, h: 20, r: 3 }, { d: 340, h: 27, r: 4.5 }, { d: 240, h: 34, r: 6 }], CERPA = 16, STUPA = { '': 1, lahka: 1, normalna: 1.4, narocna: 1.8 };
const TEL = ['', 'Ja pôjdem na bočnú koľaj.', 'Choď na bočnú koľaj ty.', 'Som vo výhybni a čakám.', 'Odchádzam, koľaj je moja.', 'Počkaj, ešte nejdem.'];
const MAT = new THREE.MeshLambertMaterial({ vertexColors: true }), v3 = new THREE.Vector3(), cele = (x) => Math.max(0, Math.round(x / 10) * 10);
const prilba = (f) => Object.assign((b) => { b.geo(new THREE.SphereGeometry(0.128, 16, 8, 0, 6.3, 0, 1.6), f, new THREE.Matrix4().setPosition(0, 1.665, 0)); b.rod([0, 1.672, 0], [0, 1.682, 0], 0.152, f, 18); b.box(0, 1.72, -0.125, 0.06, 0.05, 0.04, 0xfff0c0); }, { o: { schov: 1 } });
const lampa = (b) => { b.rod([0.02, -0.72, -0.05], [0.02, -0.56, -0.05], 0.045, 0xffd98a, 12).rod([0.02, -0.75, -0.05], [0.02, -0.71, -0.05], 0.055, 0x5a4a30, 12).rod([0.02, -0.56, -0.05], [0.02, -0.52, -0.05], 0.05, 0x5a4a30, 12); };
/** postavy bane: predák, lampár, vážnik a druhý hráč */
export const LUDIA = { ondrej: [{ hore: 0x2f4a66, dole: 0x2a3038, ciapka: 0, uniforma: 0, vlasy: 0x4a3526 }, { doplnky: prilba(0xf2f0e6) }], baltazar: [{ hore: 0x4b4238, dole: 0x2f2b27, ciapka: 0, uniforma: 0, vlasy: 0xd8d4cb }, { nastroj: lampa, m: 0.95 }], vaznik: [{ hore: 0x6a6f63, dole: 0x33302c, ciapka: 0, uniforma: 0, vlasy: 0x8a8279 }, { doplnky: Object.assign((b) => { b.rod([0.1, 1.66, 0.05], [0.1, 1.69, -0.13], 0.007, 0xe2b51c, 6); }, { o: { schov: 1 } }) /* ceruzka za uchom */ }], banik: [{ hore: 0xc8641e, dole: 0x2a3038, ciapka: 0, uniforma: 0, vlasy: 0x2a1d14 }, { doplnky: prilba(0xe8b820), nastroj: lampa }] };

/** priebeh misie, ktorý sa ukladá na pokračovanie po obnovení stránky */
const STAV = ['f', 'kam', 'leg', 'cas', 'br', 'mv', 'pok', 'prvy', 'volal', 'stal', 'minul'];
/** jednoduché hodnoty objektu (čísla, texty, zoznamy čísel a textov), bez modelov a odkazov; K = len tieto kľúče */
export const jednoduche = (o, K = Object.keys(o)) => { const j = (x) => x === null || ['number', 'string', 'boolean'].includes(typeof x), r = {}; for (const k of K) if (!NIE.has(k) && (j(o[k]) || (Array.isArray(o[k]) && o[k].length < 40 && o[k].every(j)))) r[k] = o[k]; return r; };
const NIE = new Set(['uk', 'ide', 'R', 'os', 'mesto', 'kto', 'vlastne5']); // uk a ide = rozpracovaný odkaz zo servera, ten príde znova

export class BanaMisia {
  /** h = { S, net, scene, cam, world, vlak(), loko, look, touch, volby, snd, toast, esc, radio(kto, text), peso(), api(telo), obt(), postav(os, začiatok), umiestni(poloha, osadí vlak), start(obtiažnosť) = postup štartu a brzdy,
   *  startuje() = postup ešte beží, voz(n) = nový počet vozíkov, duch() = nový vlak iného hráča { V, L, krok(poloha, v, dt), zrus() }, koniec(), karta(), hotovo(odpoveď), kreslime(n), cfg() = ponuka, zmena() = nová ponuka } */
  constructor(h) { this.h = h; this.on = 0; this.C = []; }
  get cfg() { return this.h.cfg(); }
  /** počet vozíkov */
  get N() { return this.id === 'vozik' ? 12 : VOZ; }
  /** meno bane, ktorej patrí misia id */
  mesto(id = this.id) { const m = this.cfg && this.cfg.m.find((x) => x.id === id); return ((m && m.st) || 'Kremnica, baňa').split(',')[0]; }
  /** ponuku pozná len server: po kúpe bane alebo po pozvaní druhého hráča sa zmení */
  async obnov(f) { try { const r = await this.h.api({ akcia: 'bmcfg' }), a = JSON.stringify(this.cfg || null); if (r.bm) { this.h.zmena(r.bm); if (a !== JSON.stringify(r.bm) && f) f(); } } catch (e) { /* bez spojenia ostane pôvodná ponuka */ } }

  // ---------------------------------------------------------------- začiatok a koniec
  async start(id, plat) {
    if (this.on || this.bezi) return; this.bezi = 1; const { toast, esc } = this.h; try {
      const ob = this.h.obt()[0] || ''; this.nuluj(); const r = await this.h.api({ akcia: 'bmzac', id, ...(ob ? { obt: ob } : {}), ...(plat ? { restart: plat } : {}) });
      await this.postavM(id, r.bana); this.uvod();
    } catch (e) { if (plat) this.h.api({ akcia: 'bmkoniec' }).catch(() => {}); /* druhý hráč nesmie čakať */ this.uprac(); toast(esc(e.message), 'bad'); this.h.koniec(); } finally { this.bezi = 0; }
  }
  /** baňa, vlak, hráč a postavy misie id podľa odpovede servera */
  async postavM(id, bana) {
    this.stav(bana); this.id = id; this.ob = bana.ob || ''; this.par = !!bana.druhy || this.cfg.m.find((m) => m.id === id).hraci[0] > 1; this.vedie = !!bana.vedie; if (id === 'vozik') this.X = new Vozik(this); if (DALSIE[id]) this.X = new DALSIE[id](this); const ME = this.mesto(id), D = DALSIE[id] ? this.X : null; let Z = null; const strojnik = id === 'voda' && !this.vedie, B = id === 'proti' && !this.vedie;
    await this.h.postav(ME + (strojnik || B ? ', výťah' : ', baňa'), strojnik || (this.X && !this.vedie) ? 0 : this.N, () => { const O = (this.O = new BanskaOs(this.h.net)); if (!O.ok) throw new Error('Banskú trať sa nepodarilo načítať.'); if (D) return (Z = D.zac(O)).p; return this.X && !this.vedie ? O.poloha(O.U[1] + 60, 1, 1) : strojnik ? O.poloha(O.U[6] - 25, -1, 1) : B ? O.poloha(O.L - 155, -1) : O.poloha(id === 'voda' ? O.nakl + 32 : O.nakl - 5, 1); }, () => { const O = this.O; if (D) return Z.pes ? Z.pes(O) : null; if (id === 'fara' || (this.X && (!this.par || !this.vedie))) { const p = O.bod(O.nakl - 45, 0.5); return [p.x, p.z, p.y, p.a]; } if (strojnik) { const p = O.bod(O.U[5] - 8, 0.5); return [p.x, p.z, p.y, p.a + Math.PI]; } return null; });
    this.priprav(); this.on = 1; this.f = 0; this.cas = 0; this.tP = this.tS = this.tK = 0; this.H = {}; this.leg = 0; this.naloz((id === 'voda' && this.vedie) || (Z && Z.nal) ? 1 : 0);
  }
  /** čo sa na začiatku misie nuluje */
  nuluj() { this.z = null; this.k = 0; this.kam = 0; this.ev = []; this.von = []; this.leti = null; this.druhy = this.dz = null; this.pok = this.poslE = this.k2 = this.prvy = this.volal = this.stal = this.chyba = 0; this.dU = this.pos = undefined; this.minul = false; this.X = this.ukaz = null; }

  // ---- pokračovanie po obnovení stránky (src/pokracovanie.js); priebeh sa drží na metroch osi bane, preto prežije aj zmenu koľají
  get nazovMisie() { const u = this.h.pokr && this.h.pokr(), m = this.cfg && u && this.cfg.m.find((x) => x.id === u.d.id); return (m && m.n) || 'v bani'; }
  ulozStav() {
    if (!this.on) return this.bezi ? undefined : null; if (!this.z || this.vyt || this.zmena || !this.O) return undefined; const V = this.h.vlak(), p = this.h.peso();
    return { z: this.z, d: { id: this.id, M: jednoduche(this, STAV), nal: [...(this.nal || [])], pos: p.on ? [this.uP, this.oP || 0, this.h.look.yaw] : 0, dz: this.id === 'fara' && this.dz ? { u: this.dz.u, t: this.dz.t, d: this.dz.d, v: this.dz.v } : 0, von: [...(this.leti || []), ...this.von], n: V.voz.length, u: this.u, dir: V.H ? V.H.d : 1, bok: this.O.bocna(V.at(0)), vlak: this.h.vlakUloz(), start: this.h.startuje() ? 1 : 0, X: this.X ? this.X.uloz ? this.X.uloz() : jednoduche(this.X) : 0 } };
  }
  async pokracuj(d, r) {
    this.bezi = 1; let presne = true; try {
      this.nuluj(); this.vedie = !!r.bana.vedie; await this.postavM(d.id, r.bana); const { S } = this.h, p = this.h.peso(), mam = this.ev;
      Object.assign(this, d.M); this.k = Math.max(r.bana.k, 0); this.kam = Math.max(d.M.kam || 0, this.k); this.von = d.von.filter(([a, n]) => !(a === 'uloha' && n >= 50 && mam.some((e) => e[1] === a && e[2] === n && e[3]))); this.ev = [...mam, ...this.von.map(([a, n]) => [this.cas0(), a, n, 1])]; if (d.dz) this.dz = d.dz;
      if (this.h.vlak().voz.length !== d.n) this.h.voz(d.n); if (this.X && this.X.obnov) this.X.obnov(d.X); else if (this.X) Object.assign(this.X, d.X);
      if (d.vlak && !(await this.h.vlakVrat(d.vlak))) { presne = false; this.h.umiestni(this.O.poloha(d.u, d.dir, d.bok)); } if (!presne) S.v = 0;
      this.nal = d.nal; const V = this.h.vlak(); V.voz.forEach((w, i) => Vlak.nalozVoz(w, d.nal[i] || 0)); V.nl = d.nal.map((k) => (k >= 1 ? '9' : '0')).join(''); V.odvaz(); if (this.X && this.X.D && this.X.zafarbi) this.X.zafarbi(V, this.X.D); this.u = this.O.u(V.at(0)); this.dl = V.len || 26;
      if (d.pos) { const q = this.O.bod(d.pos[0], d.pos[1]); p.obnov(q.x, q.z, q.y, d.pos[2]); p.drzY = 0; this.pos = [q.x, q.z, q.y]; this.uP = d.pos[0]; } else if (p.on) p.spat(''); if (d.start && Math.abs(S.v) < 0.05) this.h.start(this.ob); this.h.dokresli(); return presne;
    } catch (e) { this.uprac(); if (this.h.zacate()) this.h.koniec(); throw e; } finally { this.bezi = 0; }
  }
  /** misiu medzitým dokončil druhý hráč, ostáva karta s odmenou */
  hotovoPokr(r, d) { this.nuluj(); this.id = d.id; if (d.id === 'vozik') this.X = new Vozik(this); if (DALSIE[d.id]) this.X = new DALSIE[d.id](this); if (this.X && d.X) for (const k of ['w']) if (d.X[k] !== undefined) this.X[k] = d.X[k]; this.hotovo(r); }
  /** misia od začiatku: plat = kľúč reštartu, ktorý platí vodič (src/restart.js), inak sa pridáva k tomu, čo začal druhý hráč */
  async odznova(id, plat) { if (this.bezi) return; if (this.on) { this.z = null; /* bez odhlásenia, aby druhému hráčovi misia neskončila */ this.zrus(); } await new Promise((q) => setTimeout(q, 300)); await this.start(id, plat); this.resT = this.on ? 0 : Date.now(); }
  /** druhý hráč dostal výzvu, že misia sa začína */
  pripoj(id) { if (this.on || this.bezi) return; /* reštart sa pripojí sám */ if (this.h.S.run) return this.h.toast('Najprv opusti svoj vlak. Potom sa pripojíš v menu Hrať online, stanica ' + this.mesto(id) + ', baňa.', 'bad'); if (!this.cfg || !this.cfg.m.some((m) => m.id === id)) return; this.start(id); }
  uvod() {
    if (this.X) return this.X.uvod();
    const o = (t) => this.h.radio('Predák Ondrej', t); if (this.id === 'fara') o('Baňa je vaša, pán majiteľ. Ale kým neodveziete prvých desať vozíkov, ste tu len návšteva.');
    if (this.id === 'voda') o('Prúd stačí len na dve čerpadlá z troch. Ktoré vypnete, to si vyberte. Ale rýchlo.'); if (this.id === 'proti') o('Telefóny máte tri: v bani, vo výhybni a pri výťahu. Kto nezavolá, ten bude cúvať.');
  }
  priprav() {
    const X = this.X; this.uprac(); this.X = X; const { scene } = this.h, O = this.O, g = (this.g = new THREE.Group()), b = new Builder(), gl = new Builder(); this.voda = [];
    const kus = (u, o, h, w, v, l, c, B = b) => { const p = O.bod(u, o); B.box(p.x, p.y + h, p.z, w, v, l, c, p.a); }, tyc = (u, o, h0, h1, r, c, B = b) => { const p = O.bod(u, o); B.rod([p.x, p.y + h0, p.z], [p.x, p.y + h1, p.z], r, c, 12); };
    // lampáreň pri bani: pult, polica s lampami a hrubý zošit
    const l = (this.uL = O.nakl - 37); kus(l, 1.5, 0.35, 0.5, 1.1, 2.6, 0x5c452f); kus(l, 1.45, 0.92, 0.66, 0.05, 2.8, 0x77603f); kus(l + 0.5, 1.4, 0.97, 0.3, 0.05, 0.42, 0x3a2f28); kus(l + 0.5, 1.4, 1.0, 0.27, 0.015, 0.38, 0xe8e2cf); for (const h of [1.35, 1.75]) kus(l, 1.86, h, 0.24, 0.03, 2.6, 0x6b5138); this.lampy = []; for (let i = 0; i < 14; i++) { const h = i < 7 ? 1.37 : 1.77, u = l - 1.1 + (i % 7) * 0.36; tyc(u, 1.84, h, h + 0.05, 0.05, 0x5a4a30); tyc(u, 1.84, h + 0.05, h + 0.2, 0.042, 0xffd98a, gl); tyc(u, 1.84, h + 0.2, h + 0.25, 0.048, 0x5a4a30); }
    // banské telefóny na stene: v bani, vo výhybni a pri výťahu
    this.tel = [O.nakl + 30, (O.vyh[0] + O.vyh[1]) / 2, O.L - 150]; for (const u of this.tel) { const s = O.sirka(u) + 0.12, bk = u === this.tel[1] ? -1 : 1; kus(u, bk * s, 1.45, 0.16, 0.36, 0.26, 0x24282a); kus(u, bk * (s - 0.1), 1.5, 0.06, 0.07, 0.3, 0xc4261d); kus(u, bk * s, 1.86, 0.1, 0.1, 0.4, 0xe2b51c); }
    if (this.id !== 'voda') { kus(O.vytah, O.sirka(O.vytah), 1.2, 0.05, 0.4, 0.4, 0xf2f0e6); kus(O.vytah, O.sirka(O.vytah) - 0.03, 1.2, 0.03, 0.26, 0.26, 0xc4261d); }
    if (this.id === 'voda') VODA.forEach((q, i) => {
      const u = (q.u = O.U[5] - q.d), s = 1.12; kus(u, -s, 0.05, 0.34, 0.5, 0.9, 0x2e5b46); const p = O.bod(u - 0.28, -s), r = O.bod(u + 0.28, -s); b.rod([p.x, p.y + 0.42, p.z], [r.x, r.y + 0.42, r.z], 0.15, 0x3f7a5e, 16); tyc(u + 0.36, -s - 0.05, 0.1, 1.9, 0.045, 0x5d6a6e); // čerpadlo s motorom a výtlačným potrubím
      kus(u - 1.2, -1.2, 0.3, 0.03, 1.0, 0.16, 0xf2f0e6); for (let c = 0; c <= 45; c += 5) kus(u - 1.2, -1.18, -0.215 + c / 100, 0.02, 0.012, c === ZNACKA ? 0.16 : 0.1, c === ZNACKA ? 0xc4261d : 0x24282a); // vodomerná lata, červená čiara je značka
      const w = new THREE.Mesh(this.hladina(u), new THREE.MeshLambertMaterial({ color: 0x24434a, transparent: true, opacity: 0.8, emissive: 0x0b1a1c })); w.renderOrder = 2; const sv = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0x5a2a20 })), z = O.bod(u, -s + 0.02); sv.position.set(z.x, z.y + 0.68, z.z); g.add(w, sv); this.voda.push({ w, sv, y: 0 }); });
    if (this.X) this.X.priprav(kus, tyc, g); const G = b.build(); G.setAttribute('svit', new THREE.BufferAttribute(new Float32Array(G.attributes.position.count).fill(0.42), 1)); g.add(new THREE.Mesh(G, banskyMat()));
    this.sv = new THREE.PointLight(0xffd9a0, 0, 18, 1.4); this.sl = new THREE.PointLight(0xffcf90, 14, 12, 1.5); { const p = O.bod(l + 1.5, 0); this.sl.position.set(p.x, p.y + 1.9, p.z); } g.add(this.sv, this.sl); // lampa v ruke hráča a svetlo lampárne
     g.add(new THREE.Mesh(gl.build(), new THREE.MeshBasicMaterial({ vertexColors: true }))); scene.add(g);
    if (this.id !== 'voda' || this.vedie) { if (!DALSIE[this.id]) this.postava('baltazar', this.uL, 1.72, -1).cakaj(1e9, 'zapisuje'); this.postava('ondrej', this.uL + 5, 1.35, -1).cakaj(1e9); }
  }
  hladina(u, r = 30) { const P = [], I = [], O = this.O, n = Math.round(r / 1.5); for (let i = 0; i <= n; i++) { const a = u - r + i * 2 * r / n; for (const o of [-1.35, 1.35]) { const p = O.bod(a, o); P.push(p.x, p.y - 0.215, p.z); } if (i) { const k = i * 2; I.push(k - 2, k - 1, k, k - 1, k + 1, k); } } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); G.setIndex(I); G.computeVertexNormals(); return G; }
  /** kto = kľúč z LUDIA; strana = kam sa pozerá: 1 doprava, -1 doľava od osi */
  postava(kto, u, o, strana) { const [ob, vy] = LUDIA[kto], O = this.O, c = new Clen({ scene: this.h.scene, ces: { zem: (x, z) => { const q = O.blizko(x, z); return q ? this.h.net.y(q.e, q.s) - 0.2 : 0; } } }, MAT, ob, vy), p = O.bod(u, o); c.na(p.x, p.z, p.y); c.a = p.a - strana * Math.PI / 2; c.kto = kto; this.C.push(c); return c; }
  uprac() {
    tma(); if (this.X) this.X.zrus(); this.X = this.ukaz = null; for (const c of this.C) c.zahod(); this.C = []; if (this.duch) { this.duch.zrus(); this.duch = null; } if (this.vyt) this.vytahKoniec(); if (this.g) { this.h.scene.remove(this.g); this.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && o.material !== MAT && o.material !== banskyMat()) o.material.dispose(); }); this.g = null; } this.on = 0; this.dz = null; if (this.h.volby.je('bana')) this.h.volby.ukaz('bana', null);
  }
  zrus() { if (this.on) this.resT = Date.now(); if (this.z) { this.h.api({ akcia: 'bmkoniec' }).catch(() => {}); this.z = null; } this.uprac(); this.h.koniec(); }

  // ---------------------------------------------------------------- server
  stav(d) {
    if (!d) return; if (this.on && this.z && d.z !== this.z && !d.vedie) { this.h.toast(`<b>${this.h.esc(this.meno)}</b> začal misiu odznova.`); return void this.odznova(d.id); } this.posun = d.now - Date.now(); this.z = d.z; this.k = Math.max(this.k, d.k); this.ev = [...d.ev, ...[...(this.leti || []), ...this.von].map(([a, n]) => [d.now, a, n, 1])]; /* aj udalosti, ktoré server ešte nedostal */ this.k2 = d.k2 || 0; if (d.pok) this.pok = 1; if ('ukaz' in d && this.X) this.X.server(d.ukaz); if ('druhy' in d) { this.druhy = d.druhy; if (d.druhy && d.druhy.poz) this.dz = { ...d.druhy.poz, t0: performance.now() - Math.max(0, d.druhy.vek) }; }
    for (const e of d.ev) if (!e[3] && e[0] > (this.poslE || 0) && this.on) this.prislo(e); this.poslE = d.ev.reduce((a, e) => Math.max(a, e[0]), this.poslE || 0);
  }
  cas0() { return Date.now() + this.posun; }
  /** udalosť pre oboch: čerpadlo, telefón, voľno */
  udalost(druh, n) { this.von.push([druh, n]); this.ev = [...this.ev, [this.cas0(), druh, n, 1]]; this.tS = 0; this.tP = 0; }
  prislo([, druh, n]) { if (druh === 'uloha' && this.X) this.X.prislo(n); if (druh === 'tel') { if (!this.priTelefone()) return; this.h.snd.bell(0.5); this.h.radio(`Banský telefón, ${this.meno}`, TEL[n] || ''); this.tP = 0; } if (druh === 'volno') { this.h.snd.beep(990, 0.2); this.h.toast(`<b>${this.h.esc(this.meno)}</b>: Koľaj je pod značkou, máš voľno.`); } }
  get meno() { return (this.druhy && this.druhy.meno) || 'druhý hráč'; }
  async spoj() {
    if (this.vola) return; this.vola = 1; const ev = (this.leti = this.von.splice(0, 5)), v = this.h.vlak(), S = this.h.S; try {
      const p = this.h.peso(), u = this.u, q = { u, t: this.O.bocna(v.at(0)), d: v.H.d, v: this.h.S.v * this.h.S.flip, n: this.plnych, f: (p.on && !(this.X && this.X.vezie) ? 1 : 0) + 2 * this.leg, w: p.on ? this.uP : 0, l: S.light ? 1 : 0 }, r = await this.h.api({ akcia: 'bmstav', poz: q, ...(ev.length ? { ev } : {}), ...(this.pok ? { pok: 1 } : {}) }); this.leti = null; if (!this.on) return; if (r.hotovo) return void this.hotovo(r.hotovo); this.stav(r.bana); if (this.dz && !this.druhy) { if ((this.chyba = (this.chyba || 0) + 1) > 2) { this.h.toast('Druhý hráč z bane odišiel, misia sa skončila.', 'bad'); return void this.zrus(); } } else this.chyba = 0;
    } catch (e) { this.leti = null; this.von.unshift(...ev); if (/už skončila|z bane odišiel/.test(e.message) && this.on) { this.h.toast(this.h.esc(e.message), 'bad'); this.z = null; this.zrus(); } } finally { this.vola = 0; }
  }
  /** hlási serveru hotové kroky po jednom; kam = posledný splnený */
  async kroky() {
    if (this.volaK || this.k >= this.kam) return; this.volaK = 1; try { const r = await this.h.api({ akcia: 'bmkrok', k: this.k + 1 }); if (!this.on) return; if (r.hotovo) return void this.hotovo(r.hotovo); this.stav(r.bana); } catch (e) { this.chK = e.message; if (/rýchlo/.test(e.message)) { this.h.toast(this.h.esc(e.message), 'bad'); this.z = null; this.zrus(); } } finally { this.volaK = 0; }
  }
  splnene(k) { if (this.kam < k) { this.kam = k; this.h.snd.beep(990, 0.12); this.tP = 0; } }

  // ---------------------------------------------------------------- spoločné časti
  /** 1 = všetky vozíky plné, 0 = prázdne */
  naloz(k) { const V = this.h.vlak(); V.voz.forEach((w) => Vlak.nalozVoz(w, k)); V.nl = (k ? '9' : '0').repeat(V.voz.length); V.odvaz(); this.nal = V.voz.map(() => k); }
  get plnych() { return (this.nal || []).filter((k) => k >= 1).length; }
  uVoz(w) { const q = this.O.blizko(w.G.position.x, w.G.position.z); return q ? q.u : -99; }
  /** pod násypkou: plní vozík, ktorý je pod žľabom, kým vlak ide krokom alebo stojí */
  nakladaj(dt) {
    const V = this.h.vlak(), S = this.h.S; this.pod = -1; if (Math.abs(this.u - this.O.nakl) > 40) return; V.voz.forEach((w, i) => { if (this.nal[i] >= 1) return; const d = Math.abs(this.uVoz(w) - this.O.nakl); if (d > 0.62) return; this.pod = i; if (Math.abs(S.v) > KROKOM) return void this.povedz('rych', 'Pod násypkou len krokom, inak ruda padá vedľa.', 9);
      const k0 = this.nal[i], k = (this.nal[i] = Math.min(1, k0 + dt / NAPLN)); Vlak.nalozVoz(w, k); const p = this.O.bod(this.O.nakl, 0); efekty(this.h.scene).daj('prach', [p.x, p.y + 1.7, p.z], [0, -1.6, 0], 30 * dt, 0.25); if (k >= 1) { V.nl = this.nal.map((q) => (q >= 1 ? '9' : '0')).join(''); V.odvaz(); this.h.snd.hit(0.25, 120); this.tP = 0; } });
  }
  povedz(kl, t, s = 6, c = 'bad') { const n = performance.now(); if (n - (this.H[kl] || -1e9) < s * 1000) return; this.H[kl] = n; this.h.toast(t, c); }
  /** vlak drží na mieste: mission ho nepustí ďalej v smere d */
  drz(d) { const S = this.h.S, v = S.v * S.flip * this.h.vlak().H.d; if (v * d > 0) { S.v = 0; S.power = 0; S.brake = Math.max(S.brake, 6); } }
  /** vozíky idú výťahom hore po jednom, potom sa vráti prázdna súprava */
  doVytahu(f) { if (this.vyt) return; this.vyt = { i: 0, t: 0, f }; Object.assign(this.h.S, { v: 0, power: 0, brake: 10 }); this.h.snd.bell(0.5); }
  vytahKrok(dt) {
    const q = this.vyt, V = this.h.vlak(), g = klietka.g, S = this.h.S; if (!q) return; S.v = 0; S.power = 0; S.brake = 10; q.t += dt; const T = 3.6, w = V.voz[q.i];
    if (!q.m && w && q.t > 0.4) { Vlak.nalozVoz(w, 0); this.nal[q.i] = 0; if (g) { const p = klietka.P(0, 0.03, 2); q.m = w.G.clone(); q.m.position.set(...p); q.m.rotation.set(0, klietka.ry, 0); q.m.traverse((o) => { o.visible = true; }); g.add(q.m); } else q.m = 1; this.h.snd.puff(0.08, 0.5); this.tP = 0; }
    if (g) { const x = q.t < 0.8 ? 0 : q.t < 2.2 ? (q.t - 0.8) / 1.4 : Math.max(0, 1 - (q.t - 2.2) / 1.4); g.position.y = 8 * x * x * (3 - 2 * x); if (q.t > 2.2 && q.m && q.m.parent) g.remove(q.m); }
    if (q.t >= T) { q.t = 0; q.m = null; q.i++; if (q.i >= V.voz.length) { const f = q.f; this.vytahKoniec(); this.naloz(0); f(); } }
  }
  vytahKoniec() { const q = this.vyt; this.vyt = null; if (klietka.g) { klietka.g.position.y = 0; if (q && q.m && q.m.parent) klietka.g.remove(q.m); } }
  /** rušeň obehol vozíky: vlak stojí opačne */
  otoc(u, d, k) { this.h.umiestni(this.O.poloha(u, d)); this.naloz(k); }
  naZnacke() { return Math.abs(this.u - this.O.vytah) < 3.5 && Math.abs(this.h.S.v) < 0.05; }
  priTelefone(u = this.h.peso().on ? this.uP : this.u) { return this.tel.some((t, i) => Math.abs(t - u) < (i === 1 ? 85 : TELEFON)); }
  /** výška vody v cm na mieste i z udalostí čerpadiel; ráta sa u oboch rovnako */
  vyska(i, T = this.cas0()) { const q = VODA[i], r = q.r * STUPA[this.ob]; let h = q.h, t = this.z, on = 0; const po = (n) => { h = Math.max(0, Math.min(NAJV, h + (on ? r - CERPA - r : r) * (n - t) / 60000)); t = n; }; for (const e of this.ev) if (e[1] === 'cerp' && e[2] >> 1 === i) { po(Math.min(T, e[0])); on = e[2] & 1; } po(T); return h; }
  zapnute(i) { let on = 0; for (const e of this.ev) if (e[1] === 'cerp' && e[2] >> 1 === i) on = e[2] & 1; return on; }
  duchKrok(dt, p) { if (!p) { if (this.duch) { this.duch.zrus(); this.duch = null; } return; } const n = this.X && this.X.duchN !== undefined ? this.X.duchN : this.N; if (this.duch && this.duch.n !== n) { this.duch.zrus(); this.duch = null; } if (!this.duch) (this.duch = this.h.duch(n)).n = n; this.duch.krok(this.O.poloha(p.u, p.d, p.t), p.v, p.n, dt); }

  // ---------------------------------------------------------------- priebeh
  krok(dt, T) {
    if (!this.on) return; const { S } = this.h, p = this.h.peso(), O = this.O, V = this.h.vlak(); if (!S.run || S.online || S.sleduj || S.havaria) return this.zrus(); if (!(dt > 0)) return; this.cas += dt; this.u = O.u(V.at(0)); this.dl = V.len || 26;
    if (p.on) { const q = O.blizko(p.x, p.z); if (q) { const s = O.sirka(q.u); if (q.r > s) { const k = s / q.r; p.x = q.px + (p.x - q.px) * k; p.z = q.pz + (p.z - q.pz) * k; } this.uP = q.u; this.oP = q.o; this.pos = [p.x, p.z, p.y]; } else if (this.pos) { p.x = this.pos[0]; p.z = this.pos[1]; } S.v = 0; }
    { const u = p.on ? this.uP : 0; this.sv.intensity = p.on && !((this.id === 'fara' || this.X) && this.f < 1) ? 12 : 0; if (p.on && u) { const c = this.h.cam.position, l = Math.hypot(c.x - p.x, c.z - p.z), k = l > 0.8 ? 0.9 / l : 0; this.sv.position.set(p.x + (c.x - p.x) * k, p.y + 1.9, p.z + (c.z - p.z) * k); /* lampa svieti trochu spoza hráča, aby osvetlila aj jeho */ } } this.dv = !p.on; O.prehod(1, 0, 0); O.prehod(1, 1, 0); O.prehod(5, 0, 0); O.prehod(5, 1, 0); this.vytahKrok(dt);
    if (this.id === 'fara') this.fara(dt); else if (this.id === 'voda') this.vodaKrok(dt); else if (this.id === 'proti') this.proti(dt); else if (this.X) this.X.krok(dt);
    if (!this.on) return; for (const c of this.C) c.krok(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.2; this.panel(); } if ((this.par || this.X) && (this.tS -= dt) <= 0) { this.tS = 1.4; this.spoj(); } if ((this.tK -= dt) <= 0) { this.tK = 1.6; this.kroky(); }
  }
  panel() { const q = this.navod(); if (!q) return; if (this.ukaz && this.X) this.X.doplnPanel(q); const m = this.cfg.m.find((x) => x.id === this.id); this.h.volby.ukaz('bana', { nadpis: m.n, pod: q.pod || '', text: `<b>Teraz:</b> ${q.t}${q.p !== undefined ? `<span class="dr-p ${q.c || ''}"><i style="width:${Math.round(q.p * 100)}%"></i></span>` : ''}${q.s ? `<small>${q.s}</small>` : ''}`, volby: (q.v || []).map(([t, f, main = 1]) => ({ t, f: () => { f(); this.tP = 0; }, main })) }); }
  navod() { return this.X ? this.X.navod() : this.id === 'fara' ? this.faraNavod() : this.id === 'voda' ? this.vodaNavod() : this.protiNavod(); }
  /** text k smeru výhybky podľa ovládania */
  klVyh(bok) { const p = !!bok === this.h.vlak().H.d > 0; /* bočná koľaj výhybne je v smere k výťahu vpravo */ return this.h.touch ? `tlačidlom výhybky ${p ? 'doprava' : 'doľava'}` : `klávesom ${p ? 'E (vpravo)' : 'Q (vľavo)'}`; }

  // --- Prvá fára
  fara(dt) {
    const O = this.O, [a, b] = O.vyh, S = this.h.S, bok = O.bocna(this.h.vlak().at(0));
    if (this.f <= 1 && !this.dv) return; if (this.f === 0) { this.vPeso(); return; } if (this.f === 1) { this.splnene(1); this.f = 2; this.h.start(this.ob); }
    { const q = this.dz; if (q) { q.v = Math.min(2.7, q.v + dt * 0.4); q.u -= q.v * dt; this.duchKrok(dt, { ...q, n: 0 }); if (q.u < a - 90) { this.duchKrok(dt, null); this.dz = null; } } }
    if (this.f === 2) { if (this.u > O.nakl + 45) this.drz(1); this.nakladaj(dt); if (this.plnych === VOZ) { this.splnene(2); this.f = 3; this.br = this.mv = 0; this.h.radio('Predák Ondrej', 'Plné, všetkých desať. Skús brzdu a môžeš ísť. Naložené vozíky tlačia, tak najviac desať.'); } else if (this.u > O.nakl + 34) this.povedz('spat', 'Niektorý vozík ostal prázdny. Zacúvaj ho pod násypku.', 12); }
    else if (this.f === 3) { if (Math.abs(S.v) > 0.4) this.mv = 1; if (this.mv && S.brake > 2 && Math.abs(S.v) < 0.05) this.br = 1; if (this.br && S.brake < 0.5 && Math.abs(S.v) > 0.3) { this.splnene(3); this.f = 4; } else if (!this.br && this.u > O.nakl + 45) { this.drz(1); this.povedz('brzda', 'Najprv vyskúšaj brzdu, vlak musí zastaviť.'); } }
    else if (this.f === 4) { // do výhybne len na bočnú koľaj
      if (this.u > a - 14 && !bok && this.u < a && !O.naBok(3, 0)) { this.drz(1); this.povedz('vyh', `Prehoď výhybku na bočnú koľaj ${this.klVyh(1)}.`, 8); } if (bok && this.u > b - 12) this.drz(1); if (bok && this.u - this.dl > a + 2 && Math.abs(S.v) < 0.05) { this.f = 5; this.dz = { u: b + 45, t: 0, d: -1, v: 0 }; this.h.toast('Prázdny vlak prichádza po hlavnej koľaji.'); } }
    else if (this.f === 5) { if (this.u > b - 12) this.drz(1); if (this.dz.u + 27 < this.u - this.dl) { this.f = 6; this.h.snd.beep(880, 0.15); } }
    else if (this.f === 6) { if (this.u > b + this.dl + 4) { this.splnene(4); this.f = 7; } }
    else if (this.f === 7) { if (this.u > O.vytah + 2.5) this.drz(1); if (this.u > O.vytah - 5) S.v = Math.min(S.v, 1.2); }
  }
  /** na začiatku je hráč pešo a rušeň sa bez lampy nedá viesť */
  vPeso() { const p = this.h.peso(); if (!p.on && this.pos) { p.obnov(this.pos[0], this.pos[1], this.pos[2], this.h.look.yaw); p.drzY = 0; this.povedz('lampa', 'Bez lampy sa do bane nechodí. Vezmi si ju v lampárni.'); } }
  faraNavod() {
    const O = this.O, u = this.u, t = this.h.touch, n = (k) => `krok ${k} z 5`;
    if (this.f === 0) { const d = Math.hypot(this.uP - this.uL, 0); return d < 3 ? { pod: n(1), t: 'Vezmi si lampu z pultu.', v: [['Vziať lampu', () => { this.f = 1; this.h.snd.beep(880, 0.1); this.h.toast('<b>Baltazár:</b> „Lampa číslo jeden. Vráťte ju celú, aj so sebou.“'); }]] } : { pod: n(1), t: `Choď do lampárne, je ${Math.round(d)} m pred tebou po pravej strane.` }; }
    if (this.f === 1) { const p = this.h.peso(), L = this.h.loko, d = Math.hypot(p.x - L.x, p.z - L.z); return { pod: n(1), t: d < 4 ? 'Nastúp do rušňa.' : `Prejdi popri vozíkoch k rušňu, je ${Math.round(d)} m pred tebou.`, v: d < 4 ? [['Nastúpiť', () => p.spat('')]] : [] }; }
    if (this.h.startuje()) return { pod: n(2), t: 'Priprav rušeň podľa návodu na štart.' };
    if (this.f === 2) return this.nakladNavod(n(2));
    if (this.f === 3) return { pod: n(3), t: this.br ? (t ? 'Brzda drží. Povoľ ju, pridaj ťah a vyraz.' : 'Brzda drží. Povoľ ju, klávesom W pridaj ťah a vyraz.') : !this.mv ? 'Pohni sa kúsok dopredu a potom vyskúšaj brzdu.' : (t ? 'Vyskúšaj brzdu: zabrzdi, vlak musí zastaviť.' : 'Vyskúšaj brzdu: klávesom S zabrzdi, vlak musí zastaviť.'), s: 'Naložené vozíky tlačia, najviac 10 km/h' };
    if (this.f === 4) { const [a, b] = O.vyh; if (u < a) return O.naBok(3, 0) ? { pod: n(4), t: `Výhybka vedie na bočnú koľaj. Vojdi do výhybne, je o ${cele(a - u)} m, a zastav celý vlak na bočnej koľaji.` } : { pod: n(4), t: a - u > 300 ? `Choď k výhybni, je o ${cele(a - u)} m. Príde oproti prázdny vlak.` : `Výhybňa je o ${cele(a - u)} m. Prehoď výhybku na bočnú koľaj ${this.klVyh(1)}.`, s: `Najviac 10 km/h, ideš ${Math.round(Math.abs(this.h.S.v) * 3.6)}` }; return { pod: n(4), t: u - this.dl > a + 2 ? 'Zastav, celý vlak je na bočnej koľaji.' : `Popoď ešte ${Math.max(1, Math.round(a + 2 - u + this.dl))} m, nech je celý vlak na bočnej koľaji.`, s: `Koniec výhybne je o ${Math.max(0, Math.round(b - u))} m` }; }
    if (this.f === 5) return { pod: n(4), t: 'Stoj a pusti prázdny vlak, ide po hlavnej koľaji.' };
    if (this.f === 6) return { pod: n(4), t: 'Prázdny vlak je preč. Vráť sa z bočnej koľaje na hlavnú a pokračuj k výťahu.' };
    return this.vytahNavod(n(5), () => this.doVytahu(() => { this.f = 9; this.h.radio('Predák Ondrej', 'Desať dole, desať hore. Odteraz ste baník.'); this.splnene(5); }));
  }
  nakladNavod(pod) { const n = this.plnych, i = this.nal.findIndex((k) => k < 1), stoji = Math.abs(this.h.S.v) < 0.05; return { pod, t: this.pod >= 0 ? 'Počkaj, vozík sa plní.' : i < 0 ? 'Všetky vozíky sú plné.' : stoji ? 'Popoď o jeden vozík, aby bol pod násypkou ďalší prázdny.' : 'Pomaly posúvaj vlak, kým nebude pod násypkou ďalší prázdny vozík.', p: (n + (this.pod >= 0 ? this.nal[this.pod] % 1 : 0)) / this.N, s: `Naložené vozíky: ${n} z ${this.N}. Pod násypkou choď najviac 2 km/h.` }; }
  vytahNavod(pod, f) { if (this.vyt) return { pod, t: 'Počkaj, vozíky idú výťahom hore.', p: this.vyt.i / this.N, s: `Hore: ${this.vyt.i} z ${this.N}` }; const d = this.O.vytah - this.u; if (this.f === 9) return { pod, t: 'Vozíky sú hore, odmena sa pripisuje.' }; return this.naZnacke() ? { pod, t: 'Stojíš na značke. Odovzdaj vozíky výťahu.', v: [['Poslať vozíky hore', f]] } : { pod, t: d > 60 ? `Choď k výťahu, je o ${cele(d)} m.` : d > 3.5 ? `Spomaľ a zastav na značke pri výťahu, ešte ${Math.round(d)} m.` : 'Zastav, si na značke.', s: 'Značka je biela tabuľa s červeným stredom, najviac 10 km/h' }; }

  // --- Voda na koľaji
  vodaKrok(dt) {
    const S = this.h.S, H = VODA.map((_, i) => this.vyska(i)), O = this.O; this.vH = H; this.voda.forEach((q, i) => { q.w.position.y = H[i] / 100; q.w.visible = H[i] > 0.5; q.sv.material.color.setHex(this.zapnute(i) ? 0x35d06a : 0x8a2a1c); });
    if (this.vedie) {
      const n = VODA.reduce((a, _, i) => a + this.zapnute(i), 0); if (n >= 2 && this.kam < 1) { this.splnene(1); this.h.start(this.ob); } if (this.kam < 1) this.drz(1); const vl = STUPA[this.ob] < 1.4; if (vl) O.prehod(3, 0, 0); if (this.u > O.vyh[0] + 20 && this.kam >= 1) this.splnene(2);
      VODA.forEach((q, i) => { const v = Math.abs(S.v), vnutri = this.u > q.u - 30 && this.u - this.dl < q.u + 30; if (this.u > q.u - 36 && this.u < q.u + 30 && H[i] > ZNACKA) { if (v > 0.05 && !this.stal) { this.pok = this.pok || 1; this.h.toast('Voda je nad značkou, rušeň ďalej nejde. Počkaj, kým klesne. Odmena bude o štvrtinu nižšia.', 'bad'); } this.stal = i + 1; this.drz(1); } else if (this.stal === i + 1) this.stal = 0; if (vnutri && H[i] > 2) { if (v > VO_VODE) S.v -= Math.sign(S.v) * Math.min(v - VO_VODE, dt * 0.9); if (v > 0.4) { const p = O.bod(Math.min(this.u, q.u + 30)); efekty(this.h.scene).daj('voda', [p.x, p.y - 0.1, p.z], [0, 0.9, 0], 40 * dt * v, 0.5); } } });
      if (this.u - this.dl > VODA[2].u + 30) this.splnene(3); if (this.u > O.vytah + 2.5) this.drz(1); if (this.dz && this.dz.f & 1) this.kolega(dt); return;
    }
    const p = this.h.peso(); if (!p.on && this.pos) { p.obnov(...this.pos, this.h.look.yaw); p.drzY = 0; this.povedz('stroj', 'Ty obsluhuješ čerpadlá, vlak vedie druhý hráč.'); } this.cudziVlak(dt);
  }
  /** vlak druhého hráča plynule podľa poslednej správy */
  cudziVlak(dt) { const q = this.dz; if (!q) return this.duchKrok(dt, null); const vek = (performance.now() - q.t0) / 1000, ciel = q.u + q.v * q.d * Math.min(vek, 4); this.dU = this.dU === undefined || Math.abs(this.dU - ciel) > 25 ? ciel : this.dU + (ciel - this.dU) * Math.min(1, dt * 2.5); this.duchKrok(dt, { ...q, u: this.dU }); }
  /** postava druhého hráča, keď ide pešo */
  kolega() { const q = this.dz; let c = this.C.find((x) => x.kto === 'banik'); if (!c) c = this.postava('banik', q.w, 0.75, 1); if (c.volny || Math.abs((c.kam ?? 0) - q.w) > 1) { c.kam = q.w; c.zrus(); const p = this.O.bod(q.w, 0.75); if (Math.hypot(p.x - c.x, p.z - c.z) > 40) c.na(p.x, p.z, p.y); c.chod(p.x, p.z, 3.2).cakaj(5); } }
  vodaNavod() {
    const O = this.O, H = this.vH || [0, 0, 0], u = this.u, stav = H.map((h, i) => `${i + 1}: ${Math.round(h)} cm${this.zapnute(i) ? ', čerpá' : ''}`).join(' | '), volno = this.ev.some((e) => e[1] === 'volno');
    if (!this.dz) return { pod: 'čaká sa na druhého', t: `Počkaj, ${this.h.esc(this.meno)} sa ešte pripája.` };
    if (this.vedie) {
      if (this.h.startuje() && this.kam >= 1) return { pod: 'krok 1 zo 4', t: 'Priprav rušeň podľa návodu na štart.' }; if (this.kam < 1) return { pod: 'krok 1 zo 4', t: 'Počkaj, kým strojník zapne prvé dve čerpadlá.', s: `Voda ${stav}` };
      if (this.stal) return { pod: 'krok 3 zo 4', t: 'Stoj. Voda je nad červenou značkou, strojník ju musí odčerpať.', p: Math.min(1, ZNACKA / Math.max(1, H[this.stal - 1])), c: 'zle', s: `Pred tebou ${Math.round(H[this.stal - 1])} cm, prejdeš pri ${ZNACKA} cm` };
      if (this.u < O.vyh[0] + 20) return { pod: 'krok 2 zo 4', t: `Vyraz k výhybni, je o ${cele(O.vyh[0] - u)} m. V nej počkáš na voľno od strojníka.`, s: 'Najviac 10 km/h' };
      if (!volno) { return { pod: 'krok 2 zo 4', t: 'Zastav vo výhybni a počkaj, kým ti strojník dá voľno.', s: `Koniec výhybne je o ${Math.max(0, Math.round(O.vyh[1] - u))} m`, v: Math.abs(this.h.S.v) < 0.05 && !this.volal ? [['Zavolať strojníkovi, že čakáš', () => { this.volal = 1; this.udalost('tel', 3); this.h.snd.bell(0.5); }]] : [] }; }
      const i = VODA.findIndex((q) => u - this.dl < q.u + 30); if (i >= 0) return { pod: 'krok 3 zo 4', t: u > VODA[i].u - 34 ? 'Si vo vode. Choď najviac 5 km/h a nezastavuj.' : `Voda je o ${cele(VODA[i].u - 30 - u)} m. Spomaľ pred ňou na 5 km/h.`, s: `Výška vody ${Math.round(H[i])} cm, prejdeš do ${ZNACKA} cm` };
      return this.vytahNavod('krok 4 zo 4', () => this.doVytahu(() => { this.f = 9; this.h.radio('Predák Ondrej', 'Koľaj je mokrá, zlato suché. Naopak by to bolo horšie.'); this.splnene(4); }));
    }
    const kde = this.uP ?? 0, i = VODA.findIndex((q) => Math.abs(q.u - kde) < 4), n = VODA.reduce((a, _, k) => a + this.zapnute(k), 0), vlak = this.dz ? `Vlak je ${cele(O.L - this.dz.u)} m od výťahu` : 'Vlak ešte nevyrazil', v = [];
    if (i >= 0) { const z = this.zapnute(i); v.push([z ? `Vypnúť čerpadlo ${i + 1}` : `Zapnúť čerpadlo ${i + 1}`, () => { if (!z && n >= 2) return this.h.toast('Prúd stačí len na dve čerpadlá. Najprv niektoré vypni.', 'bad'); this.h.snd.beep(z ? 400 : 700, 0.15); this.udalost('cerp', i * 2 + (z ? 0 : 1)); }]); }
    const prejde = (k) => this.dz && this.dz.u - 26 > VODA[k].u + 30, such = H.every((h) => h <= ZNACKA), dal = (k) => { const d = VODA[k].u - kde; return Math.abs(d) < 4 ? 'je pri tebe' : `je ${Math.round(Math.abs(d))} m ${d > 0 ? 'smerom k výťahu' : 'smerom k výhybni'}`; };
    // ktoré čerpadlo treba: najviac vody pred vlakom; vypína sa to, kde je sucho alebo kade už vlak prešiel
    const I = [0, 1, 2], off = I.filter((k) => !this.zapnute(k) && !prejde(k)), blizke = [...off].sort((x, y) => Math.abs(VODA[x].u - kde) - Math.abs(VODA[y].u - kde))[0], plne = [...off].sort((x, y) => H[y] - H[x])[0], zby = I.filter((k) => this.zapnute(k)).sort((x, y) => (prejde(x) ? -1 : H[x]) - (prejde(y) ? -1 : H[y]))[0];
    if (!volno && (such || (H[0] <= ZNACKA && H[1] <= ZNACKA && H[2] <= ZNACKA + 6 && this.k >= 2))) v.unshift(['Dať vlaku voľno', () => { this.udalost('volno', 1); }, such || i < 0 ? 1 : 0]);
    const text = prejde(2) ? 'Vlak je za vodou. Hotovo, počkaj, kým vozíky pôjdu hore.' : n < 2 && off.length ? ((k) => `Zapni čerpadlo ${k + 1}, ${dal(k)}.`)(this.kam < 1 && this.k < 1 ? blizke : plne) : such && !volno ? 'Všade je voda pod značkou. Daj vlaku voľno.' : plne !== undefined && n >= 2 && H[plne] > ZNACKA - 4 && (H[zby] <= 6 || prejde(zby)) ? `Pri čerpadle ${plne + 1} je vody najviac. Vypni čerpadlo ${zby + 1}, ${dal(zby)}, a potom zapni to druhé.` : volno ? 'Vlak má voľno. Sleduj vodu tam, kam ide.' : 'Dve čerpadlá čerpajú. Počkaj, kým voda klesne, a sleduj, kde stúpa.';
    return { pod: 'strojník čerpadiel', t: text, s: `Voda ${stav}. Značka je ${ZNACKA} cm.<br>${vlak}`, v };
  }

  // --- Protivlak
  /** kto má v tejto chvíli ísť vo výhybni na bočnú koľaj: 1 ja, 0 druhý, -1 nedohodnuté; pred druhým stretnutím sa dohaduje znova */
  dohoda() { let r = -1; for (const e of this.ev) if (e[1] === 'tel' && (e[2] === 1 || e[2] === 2) && e[0] > (this.k2 || 0)) r = (e[2] === 1) === !!e[3] ? 1 : 0; return r; }
  proti(dt) {
    const O = this.O, S = this.h.S, V = this.h.vlak(), d = V.H.d, q = this.dz, [a, b] = O.vyh, A = this.vedie, L = this.leg; this.cudziVlak(dt); if (!this.prvy) { this.prvy = 1; this.h.start(this.ob); }
    if (this.vyt || this.zmena) return; const chv = d > 0 ? this.u - this.dl : this.u + this.dl, bok = O.bocna(V.at(0)), vnutri = this.u > a && this.u < b, D = this.dohoda();
    if (STUPA[this.ob] < 1.4 && !(vnutri || (chv > a && chv < b))) { const uo = this.dU ?? (q ? q.u : -99), tam = q && this.druhy && q.d !== d && uo > a && uo < b, B = tam ? 1 - q.t : D === 1 ? 1 : 0; O.prehod(3, 0, d > 0 && B); O.prehod(3, 1, d < 0 && B); } // ľahká: výhybka sa prehodí podľa dohody
    // jazda oproti: vlaky sa pred stretnutím samy zastavia
    this.vP = 0; if (q && this.druhy) {
      const uo = this.dU ?? q.u, dlo = 26, chvo = uo - q.d * dlo, proti = q.d !== d && (uo - this.u) * d > -dlo, med = (uo - this.u) * d; this.minul = q.d !== d && med < -dlo - this.dl; if (proti && q.d !== d) {
        const onDnu = uo > a - 1 && uo < b + 1 && chvo > a && chvo < b, jaDnu = vnutri, mojBok = jaDnu ? bok : O.naBok(3, d > 0 ? 0 : 1) ? 1 : 0, kVyh = d > 0 ? a - this.u : this.u - b; let stoj = 0;
        if (jaDnu && uo > a - 1 && uo < b + 1) { if (bok === q.t && med < STOJ && med > 0) stoj = 2; } else if (onDnu) { if (mojBok === q.t && kVyh > 0 && kVyh < 14) stoj = 1; } else if (jaDnu) { if (med > 0 && (d > 0 ? b - this.u : this.u - a) < 12) stoj = 3; } else if (med > 0 && med < STOJ) stoj = 2;
        if (stoj) { const v = Math.abs(S.v) > 0.05; this.drz(d); this.vP = stoj; if (stoj === 2 && v && !this.pok) { this.pok = 1; this.h.toast('Vlaky sa zastavili oproti sebe. Jeden musí cúvnuť do výhybne. Odmena bude o štvrtinu nižšia.', 'bad'); } if (stoj === 1 && v) this.povedz('obs', 'Výhybka vedie na obsadenú koľaj, prehoď ju.', 8); }
      }
    }
    // prvý hráč: baňa → výťah → baňa, druhý: výťah → baňa → výťah
    const nal = A ? L === 0 : L === 2, minul = this.minul; if (nal) { this.nakladaj(dt); if (this.plnych === VOZ) { if (A) this.leg = 1; else { this.zmena = 1; this.h.toast('Vozíky sú plné. Rušeň ich obieha.'); setTimeout(() => { this.zmena = 0; if (!this.on) return; this.otoc(O.nakl + 34, 1, 1); this.leg = 3; }, 2500); } } else if (A ? this.u > O.nakl + 45 : this.u < O.nakl - 45) this.drz(d); }
    if (A && L === 1 && minul) this.leg = 2; if (!A && L === 0 && minul) this.leg = 1; if (!A && L === 1 && this.u < O.nakl + 12) this.leg = 2; if (A && L === 4 && minul) this.leg = 5; if (!A && L === 3 && minul) this.leg = 4; if (A && L === 5 && this.u < O.nakl) this.leg = 6; if (d > 0 && this.u > O.vytah + 2.5) this.drz(1); if (d < 0 && A && this.u < O.nakl - 25) this.drz(-1);
    if (A && q && this.druhy) { const lo = q.f >> 1; if (this.leg >= 1) this.splnene(1); if (this.leg >= 2) this.splnene(2); if (this.leg >= 4 && lo >= 3) this.splnene(3); if (this.leg >= 5) this.splnene(4); if (this.kam >= 4 && lo >= 6) this.splnene(5); }
  }
  protiNavod() {
    const O = this.O, u = this.u, L = this.leg, A = this.vedie, [a, b] = O.vyh, d = this.h.vlak().H.d, D = this.dohoda(), on = this.h.esc(this.meno), v = [], n = Math.min(5, Math.max(this.k, this.kam) + 1), pod = `krok ${n} z 5`;
    if (!this.dz) return { pod, t: `Počkaj, ${on} sa ešte pripája.` }; if (this.h.startuje()) return { pod, t: 'Priprav rušeň podľa návodu na štart.' }; if (this.zmena) return { pod, t: 'Počkaj, rušeň obieha vozíky.' };
    if (this.vP === 2) { const ja = (d > 0 ? Math.abs(u - b) : Math.abs(u - a)) <= (d > 0 ? Math.abs((this.dz || { u: 0 }).u - a) : Math.abs((this.dz || { u: 0 }).u - b)); return { pod, t: ja ? 'Do výhybne máš bližšie ty. Prepni smer vzad, vycúvaj a prehoď výhybku na druhú koľaj.' : `Stoj. Do výhybne má bližšie ${on}, musí cúvnuť.`, c: 'zle', p: 1 }; }
    if (this.vP === 1) return { pod, t: `Výhybka vedie na obsadenú koľaj. Prehoď ju ${this.klVyh(!O.naBok(3, d > 0 ? 0 : 1))}.` }; if (this.vP === 3) return { pod, t: `Stoj vo výhybni a počkaj, kým ťa ${on} minie.` };
    const tel = this.priTelefone(), pred = A ? L <= 1 || L === 4 : L === 0 || L === 3; if (tel && pred) { const zavolaj = (k) => () => { const o = this.dz && this.priTelefone(this.dz.u); this.h.snd.bell(0.5); if (!o) return this.h.toast(`${on} nie je pri telefóne, nikto nezdvihol.`, 'bad'); this.udalost('tel', k); this.h.toast(`Zavolal si: „${TEL[k]}“`); }; if (D < 0) v.push([TEL[1], zavolaj(1)], [TEL[2], zavolaj(2)]); else { if (u > a && u < b) v.push([TEL[3], zavolaj(3), 0]); else v.push([TEL[4], zavolaj(4), 0]); v.push([D ? TEL[2] : TEL[1], zavolaj(D ? 2 : 1), 0]); } }
    const s = D < 0 ? (pred ? 'Ešte nie je dohodnuté, kto pôjde na bočnú koľaj.' : '') : pred ? (D ? 'Dohoda: na bočnú koľaj ideš ty.' : `Dohoda: na bočnú koľaj ide ${on}, ty ostaneš na hlavnej.`) : '';
    if (A && L === 0) return { ...this.nakladNavod(pod), v, ...(s ? { s: `Naložené vozíky: ${this.plnych} z ${VOZ}.<br>${s}` } : {}) };
    if (!A && L === 2) return this.nakladNavod(pod); if (pred) { if (D < 0 && tel) return { pod, t: `Zavolaj a dohodni sa, kto pôjde vo výhybni na bočnú koľaj.`, s, v }; const dv = d > 0 ? a - u : u - b, vyh = O.naBok(3, d > 0 ? 0 : 1) === (D === 1); if (dv > 0) return { pod, t: D >= 0 && !vyh && dv < 400 ? `Výhybňa je o ${cele(dv)} m. Prehoď výhybku na ${D ? 'bočnú' : 'hlavnú'} koľaj ${this.klVyh(D === 1)}.` : `Choď k výhybni, je o ${cele(dv)} m. Tam sa stretnete.`, s: s || 'Najviac 10 km/h', v }; const ch = d > 0 ? u - this.dl - a : b - u - this.dl, bok = O.bocna(this.h.vlak().at(0)), q = this.dz, uo = this.dU ?? q.u, co = uo - q.d * 26, onDnu = uo > a && uo < b && co > a && co < b; if (onDnu && q.t !== bok) return { pod, t: `${on} je na druhej koľaji. Choď ďalej, miniete sa krok od seba.`, s, v }; if (ch < 2) return { pod, t: `Popoď ešte ${Math.max(1, Math.round(2 - ch))} m, nech je celý vlak vo výhybni.`, s, v }; return { pod, t: `Zastav vo výhybni, zavolaj a počkaj, kým ťa ${on} minie.`, s, v }; }
    if (A && L === 6) return { pod, t: `Si späť v bani. Počkaj, kým ${on} odovzdá svoje vozíky.` }; if (d < 0) return { pod, t: `Koľaj je voľná. Choď k bani, je o ${cele(u - O.nakl)} m.`, s: 'Najviac 10 km/h' };
    if (!A && L === 6) return { pod, t: 'Všetky vozíky sú hore, odmena sa pripisuje.' };
    return this.vytahNavod(pod, () => this.doVytahu(() => { if (A) { this.otoc(O.L - 155, -1, 0); this.leg = 4; this.h.toast('Vozíky sú hore. Rušeň ich obehol, teraz ideš s prázdnymi k bani.'); } else { this.leg = 6; this.tS = 0; this.h.radio('Predák Ondrej', 'Dva vlaky, jedna koľaj a žiadny krik. To sa tu nestalo roky.'); } }));
  }

  // ---------------------------------------------------------------- odmena
  hotovo(r) {
    const m = this.cfg.m.find((x) => x.id === this.id), K = this.h.karta(), konc = { fara: 'Desať dole, desať hore. Odteraz ste baník.', voda: 'Koľaj je mokrá, zlato suché. Naopak by to bolo horšie.', proti: 'Dva vlaky, jedna koľaj a žiadny krik. To sa tu nestalo roky.', vozik: 'Dvanásť. Podpíšte sa tu, tu a ešte tu.' }[this.id] || (this.X && this.X.konc) || '', D = DALSIE[this.id] && this.X, kto = (D && D.kto) || 'Predák Ondrej', pribeh = this.id === 'vozik'; this.z = null; this.uprac(); this.h.snd.beep(990, 0.3); this.h.hotovo(r);
    K.innerHTML = `<h2>${m.n}</h2>${r.text ? `<p>${this.h.esc(r.text)}</p>` : `<p>„${konc}“ <small>${pribeh ? 'Vážnik' : kto}</small></p>`}${pribeh && r.eur ? '<p>Hore už čaká nákladný vlak do Bratislavy. Pokračuj hneď alebo inokedy: Hrať online, stanica Kremnica, misia Trinásty vozík: Nočný vlak.</p>' : ''}<div class="odm"><b>${r.eur ? '+' + suma(r.eur) : 'Dnes už bez odmeny'}</b>${r.xp ? `<b>+${r.xp} XP</b>` : ''}</div>${r.pok ? '<p>Odmena je o štvrtinu nižšia, ' + (D ? 'lebo sa cestou stala chyba' : 'lebo vlak musel stáť') + '.</p>' : ''}<div class="row"><button class="main" data-d="menu">Do menu</button><button data-d="ost">Ešte sa previezť</button></div>`; K.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { K.parentNode.hidden = true; if (b.dataset.d === 'menu') this.h.koniec(); }; });
  }
}
