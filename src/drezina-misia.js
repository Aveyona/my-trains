// Nočná zmena vo Vrútkach: hráč pešo nájde kľúč a drezinu, ktorú majú ráno odviezť do šrotu, a nesmie ho chytiť hliadka. Potom ujde polícii tak, že prehodí výhybku.
// Kľúč ani drezina sa nikde neukazujú, hráč má len slovný popis (src/drezina-miesta.js). Pravidlá hliadky sú v src/straznici.js, útek v src/drezina-utek.js, rozhovor so strážnikom v src/drezina-rec.js,
// odmenu, pokutu a spojenie dvojice určuje server (includes/drezina-misie.php). Vo dvojici hliadku aj drezinu počíta hra vodiča, druhý hráč ju len zobrazuje a posiela svoju polohu.
import { vyzvi, cakajVodica } from './vyzva-misie.js';
import * as THREE from 'three';
import { Builder } from './build.js';
import { Baterka } from './baterka.js';
import { Clen } from './clen.js';
import { NENAPADNY, ruksak, pridajRuksak } from './drezina-odev.js';
import { HV } from './modely/vagony/materialy.js';
import { OBLEK, PLET, VLASY } from './vodic.js';
import { Straznici, OBT_HLIADKY, REC } from './straznici.js';
import { Rozhovor, Vysluch } from './drezina-rec.js';
import { Trasa, Stojan, Nahanacka } from './drezina-utek.js';
import { ZAC, HODINA, KLUCE, KDE_DREZINA, TRASY, KRYTY, SMER, DREZINA, VETVY } from './drezina-miesta.js';
import { DrezinaVlaky } from './drezina-vlaky.js';
import { suma } from './misie.js';
import { metre, nocny, ukazNavod } from './drezina-navod.js';
import { miesto, svetom, odtlacok, strazUloz, strazVrat, cakaNaDruheho } from './pokracovanie.js';

/** stred a smer stanice Vrútky: os x ide popri koľajach na východ (0 až 129 je budova), os z od koľají k mestu */
export const LON = 189234281, LAT = 491152748, C = 0.86152, D = 0.50772;
const HLAS = { stoj: ['Stoj! Kto ste?', 'Stáť! Kto ste?'], videli: ['Kto to tam je?', 'Hej, kto je tam?'], poculi: ['Kto to tam je?', 'Čo to bolo?'], idem: ['Idem to skontrolovať.', 'Pozriem sa tam.'], von: ['Dnes je tu zákaz vstupu. Von z areálu!', 'Tu nemáte čo hľadať, dnes je tu zákaz vstupu.'], stratil: ['Kam zmizol?', 'Niekde tu musí byť.'], zastavil: ['Počkajte, vy tam!', 'Zastavte, prosím!'], nenasiel: ['Vraj vedľa. A nikde nič!', 'Tu žiadna drezina nie je.'], nic: ['Asi mačka.', 'Nič tu nie je, ideme ďalej.'], dorozpraval: ['Tak ja idem zase strážiť. Dobrú noc.', 'No nič, musím na svoje miesto.'] };
const FARBY = [[1, 0.93, 0.7, 0.2], [1, 0.62, 0.2, 0.3], [1, 0.16, 0.1, 0.36]], UH = 9, KR = 5, SPOJ = 900, STAVY = ['hliadka', 'pozor', 'hlada', 'nahana', 'vysluch'], UTIEKOL = 11, POKOJ = 40, NASKOK = 20, nah = (l) => l[Math.random() * l.length | 0], v3 = new THREE.Vector3();

const PRI_KLUCI = 24, PRESTAVKA = 70; // hliadka, ktorá chodí do 24 m od kľúča, stojí na vzdialenejšom konci svojej trasy 70 s chrbtom ku kľúču: ku kľúču príde, ale zriedka
/** trasy hliadky upravené podľa toho, kde dnes visí kľúč (p): majiteľ 2. 1. 2027, kľúč bol strážený tak, že sa k nemu nedalo dostať */
export const redsie = (T, p) => T.map((R) => { const d = R.map(([x, z]) => Math.hypot(x - p[0], z - p[1])); if (Math.min(...d) > PRI_KLUCI) return R; const i = d.indexOf(Math.max(...d)), l = d[i] || 1; return R.map((q, j) => (j === i ? [q[0], q[1], PRESTAVKA, [(q[0] - p[0]) / l, (q[1] - p[1]) / l]] : [q[0], q[1], Math.min(q[2], 2), q[3]])); });
const KLUD_M = 10; // pokojné miesto pred stanicou, kde misia začína: kým tam hráč stojí a nikto ho nenaháňa, hliadka si ho nevšíma
const SMER_M = 35, SMER_S = 30; // ako dlho vidno šípku ku kľúču: metre od začiatku a sekundy od prvého kroku
export class DrezinaMisia {
  /** h = { S, net, scene, world, land, ces, peso(), volby, snd, radio(kto, text), toast, esc, zasah, policia = vzhľad tímu, noc(), api(telo), cfg(), obt() = [kľúč, násobok], postav(poloha, začiatok) = pripraví stanicu, noc, drezinu a hráča pešo, koniec() = späť do menu, karta(), hotovo(odpoveď), brzdi(), vlak() = moja súprava, locs() = postaví rušeň na koľaj, vozik() = policajný motorový vozík, suprava(rušeň, vozne) = vlak mimo premávky, rozhlas(nahrávky) = staničný rozhlas, paka(1) = kláves na pumpovanie (bez 1 v 7. páde), spol() = dvojica, vyzva(kto, text, áno), jazdim() } */
  constructor(h) { this.h = h; this.on = 0; this.C = []; this.va = Math.random() * KLUCE.length | 0; setInterval(() => this.pozvanka(), 1500); }
  get cfg() { const c = this.h.cfg(); return (c && c.drez) || null; }
  /** miesto stanice → svet */
  svet(x, z) { const { net } = this.h, X = net.X(LON), Z = net.Z(LAT); return [X + x * C - z * D, Z + x * D + z * C]; }
  /** pohľad smerom [dx, dz] v osiach stanice */
  uhol(d) { const x = d[0] * C - d[1] * D, z = d[0] * D + d[1] * C; return Math.atan2(-x, -z); }
  /** miesto na koľaji najbližšie k bodu stanice, smerom na východ: { e, s, d, m = vzdialenosť } */
  kolaj(x, z) {
    const { net } = this.h, [X, Z] = this.svet(x, z); let n = null; net.edges.forEach((E, e) => { if (!E || !E.x) return; for (let i = 1; i < E.x.length; i++) { const ax = E.x[i - 1], az = E.z[i - 1], dx = E.x[i] - ax, dz = E.z[i] - az, l = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((X - ax) * dx + (Z - az) * dz) / l)), m = Math.hypot(ax + dx * k - X, az + dz * k - Z); if (!n || m < n.m) n = { e, m, s: E.s[i - 1] + (E.s[i] - E.s[i - 1]) * k, d: dx * C + dz * D > 0 ? 1 : -1 }; } }); return n;
  }
  /** krieda na zadnej strane debny, len drobnosť pre všímavých */
  krieda(g, M, zem) {
    const q = this.K.find((k) => k[5] && k[0] > 100) || this.K.find((k) => k[5]); if (!q) return; const [x, z, l, w] = q, c = document.createElement('canvas'); c.width = 512; c.height = 352; const p = c.getContext('2d'); p.fillStyle = '#efeee6'; p.textAlign = 'center'; p.translate(256, 176); p.rotate(-0.05);
    p.font = '600 50px "Segoe Print", "Comic Sans MS", cursive'; p.fillText('do chatu vo vlaku', 0, -108); p.font = '700 170px "Segoe Print", "Comic Sans MS", cursive'; p.fillText('666', 0, 62); p.font = '600 50px "Segoe Print", "Comic Sans MS", cursive'; p.fillText('a drž sa!', 0, 140);
    p.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 900; i++) { p.globalAlpha = 0.5; p.fillRect((i * 197) % 560 - 280, (i * 131 + (i >> 3) * 17) % 400 - 200, 1 + i % 4, 2); } // zrnitá krieda
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; const m = this.kri = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.7), new THREE.MeshBasicMaterial({ map: t, color: 0x9a9890, transparent: true, depthWrite: false })); m.applyMatrix4(M(x - l * 0.23, zem(...this.svet(x, z)) + 1.15, z + w * 0.46 + 0.012)); g.add(m);
  }
  /** záznam v ponuke misií */
  get cena() { const c = this.cfg, [, n] = this.h.obt(); return c ? Math.round(c.eur * n) : 0; }

  // ---------------------------------------------------------------- začiatok a koniec
  /** sam = hráč ide sám, aj keď má dvojicu */
  async start(sam = false) {
    if (this.on || this.bezi) return; this.bezi = 1; const { toast, esc } = this.h; try {
      this.sam = sam ? 1 : 0; this.ob = this.h.obt()[0] || 'normalna'; const r = await this.h.api({ akcia: 'drezzac', ...(sam ? { sam: 1 } : {}), ...(this.h.obt()[0] ? { obt: this.h.obt()[0] } : {}) }); let k = Math.random() * (KLUCE.length - 1) | 0; if (k >= this.va) k++; this.va = this.chceme ?? k; this.vedie = 1; this.z = r.z || 0; this.dvaja = !!r.druhy; this.meno = r.druhy || ''; { const s = this.h.spol(); this.druhyId = s && s.d ? s.d.s : 0; } await this.zacni();
      this.h.radio('Traťmajster', `Tu traťmajster z Oravy. Vo Vrútkach majú moju starú drezinu a ráno ju chcú odviezť do šrotu. Zachráň ju, prosím. Kľúč vraj visí ${this.V.kde}. Drezina má stáť ${KDE_DREZINA}. Viac neviem.`); if (this.dvaja) this.h.toast(`<b>${esc(this.meno)}</b> dostal výzvu, že má prísť za tebou. Kým nepríde, stálych strážnikov pri kľúči a drezine tu niet.`);
    } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); this.h.koniec(); } finally { this.bezi = 0; }
  }
  /** druhý z dvojice sa pridá k misii, ktorú začal vodič */
  async pripoj() {
    if (this.on || this.bezi) return; const { toast, esc } = this.h; if (this.h.jazdim()) { toast('Najprv opusti vlak, v ktorom ideš, potom sa môžeš pridať.', 'bad'); return false; } this.bezi = 1; try {
      const r = await this.h.api({ akcia: 'drezprid' }); this.vedie = 0; this.z = r.z; this.ob = r.ob || 'normalna'; this.dvaja = true; this.meno = r.druhy || 'druhý hráč'; const d = await cakajVodica(this, 'dreznoc', this.z); this.h.odVodica();
      this.va = Math.max(0, Math.min(KLUCE.length - 1, d.V)); await this.zacni(3); this.prislo(d, 0); this.h.radio('Traťmajster', `Pomôž hráčovi ${this.meno} zachrániť moju drezinu. Kľúč vraj visí ${this.V.kde}. Pri ňom aj pri drezine stojí strážnik, ktorý sa nehne. Zabav ho rozhovorom, alebo hľadaj ty a rozpráva sa on. Keď ťa zastaví hliadka, niečo si vymysli a pošli ju preč.`);
    } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); if (this.p0) this.h.koniec(); } finally { this.bezi = 0; }
  }
  // ---- pokračovanie po obnovení stránky (src/pokracovanie.js)
  get nazovMisie() { return 'Nočná zmena vo Vrútkach'; }
  get podpis() { return (this.pp ||= odtlacok(KLUCE, TRASY, ZAC, DREZINA, VETVY, KRYTY)); }
  ulozStav() {
    if (!this.on) return this.bezi ? undefined : null; if (this.konc || !this.S || !this.NA) return undefined; const { net, S } = this.h, p = this.h.peso(), N = this.NA, z = (o, k) => Object.fromEntries(k.map((q) => [q, o[q]]));
    return { z: this.z, d: { ...z(this, ['va', 'krk', 'kluc', 'paka', 'cas', 'u', 'vet', 'povodna', 'preh', 'prevoz', 'vyZle', 'zasluha', 'chP', 'mojCh', 'mier', 'zas']), mier: this.rec ? 6 : this.mier, pes: p.on ? p.uloz() : null, pos: this.pos ? miesto(net, this.pos[0], this.pos[1]) : null, v: this.vedie ? S.v : 0, br: S.brake, em: S.emerg ? 1 : 0, N: z(N, ['st', 't', 'u', 'v', 'vetva', 'cas', 'roz']), S: strazUloz(net, this.S), vl: this.vl ? [...this.vl.t, this.vl.pod] : null } };
  }
  async pokracuj(d, r, hrubo) {
    this.bezi = 1; try {
      this.vedie = r.vedie; this.z = this.vyzvany = r.z; this.ob = r.ob || 'normalna'; this.dvaja = false; this.meno = r.druhy || ''; this.va = Math.min(KLUCE.length - 1, d.va); this.videl = 1; await this.zacni(); const { S, net } = this.h, p = this.h.peso();
      if (d.kluc) { this.kluc = 1; this.krk = 2; this.kl.visible = this.zk.visible = false; } this.zasluha = d.zasluha || 0; this.chP = d.chP; this.mojCh = d.mojCh;
      if (!hrubo) {
        const za = d.krk === 3 || d.u > 0.5; Object.assign(this, { krk: d.krk, paka: d.paka, cas: d.cas, mier: d.mier, prevoz: d.prevoz }); if (d.zas && this.vedie) this.strazi(); strazVrat(net, this.S, d.S); this.vyh(d.povodna); this.vyZle = d.vyZle || 0; if (d.preh) { this.preh = 1; this.T.postav(1 - d.povodna); } Object.assign(this.NA, d.N); if (this.vl && Array.isArray(d.vl)) { this.vl.t = d.vl.slice(0, 2); this.vl.pod = d.vl[2] || 0; this.vl.stav(); } // vlaky v stanici idú ďalej, polohy sú z hodín
        if (za) { this.u = d.u; this.vet = d.vet ?? this.T.vetva; this.h.vlak().zPolohy(this.T.poloha(this.u, this.vet)); this.h.locs(); }
        if (d.pes) this.h.pesVrat(d.pes); else if (this.vedie) { p.spat(''); Object.assign(S, { v: d.v || 0, brake: d.br, emerg: !!d.em }); } if (d.pos) { const [x, y] = svetom(net, d.pos); this.pos = [x, y, p.on ? p.y : this.h.loko.y, 0]; } this.bol = p.on ? 1 : 0; this.ox = undefined; this.h.dokresli();
      }
      { const s = this.h.spol(); this.druhyId = r.druhy && s && s.d ? s.d.s : 0; } if (r.druhy || !this.vedie) { this.dvaja = true; this.spoj(); }
    } catch (e) { this.uprac(); if (this.p0) this.h.koniec(); throw e; } finally { this.bezi = 0; }
  }
  async zacni(bok = 0) {
    this.V = KLUCE[this.va]; await this.h.postav(() => { const k = this.kolaj(...DREZINA); return k && k.m < 6 ? { P: [[k.e, k.d]], e: k.e, s: k.s + k.d * 1.65, d: k.d } : null; }, () => [...this.svet(ZAC[0] - bok, ZAC[1] + bok / 2), this.uhol([0.5, -1])], HODINA);
    this.T = new Trasa(this.h.net, this.pol, (x, z) => this.svet(x, z)); if (!this.T.je) throw new Error('Koľaje za stanicou sa ešte nenačítali, skús to o chvíľu znova.'); for (let i = 0; i < 100 && this.poStenu() === null; i++) await new Promise((q) => setTimeout(q, 100)); this.priprav(); this.on = 1; this.h.trieda(true); this.krk = 0; this.kluc = 0; this.paka = 0; this.cas = 0; this.tP = 0; this.H0 = ''; this.chP = 0; this.mojCh = 0; this.praca = null; this.rec = null; this.mier = 0; this.par = null; this.preh = 0; this.u = 0; this.prevoz = 0; this.vy = this.vys = null; this.vyKolko = this.vyT = this.vyVid = 0; this.vyO = [0, 0]; this.sm = {}; this.h.peso().odevM = { ma: () => !!this.on, o: NENAPADNY, pridaj: pridajRuksak }; /* v misii nie je v uniforme, ale ako bežný človek v čiernom */ this.vyh(); if (!this.videl) this.navod(); this.videl = 1; if (this.dvaja) this.spoj();
  }
  /** pôvodná poloha výhybky je zakaždým iná; polícia pôjde tam, kam viedla */
  vyh(v = Math.random() * 2 | 0) { this.povodna = v; this.preh = 0; this.vyZle = 0; this.T.postav(v); this.NA = new Nahanacka(this.ob, this.T.uzol, v); if (this.muv) { this.muv.zrus(); this.muv = null; } }
  /** vodič už hrá a druhý sa k nemu do dvojice pridal až teraz: server mu pošle výzvu a misia pokračuje vo dvojici */
  async neskoro(d) {
    if (!this.on || !this.vedie || !d || !d.vediem || d.s === this.druhyId || this.krk > 2 || this.konc || this.pridava) return; const z = this.z; this.pridava = 1; try {
      const r = await this.h.api({ akcia: 'drezpar', z }); if (!this.on || this.z !== z) return; this.druhyId = d.s; this.sam = 0; this.meno = r.druhy || d.meno; this.par = null; this.bezStrazi(); this.dvaja = true; this.h.toast(`<b>${this.h.esc(this.meno)}</b> ide do misie za tebou.`); this.spoj();
    } catch (e) { this.druhyId = d.s; } finally { this.pridava = 0; }
  }
  /** vodič vo dvojici začal misiu: druhému hráčovi príde výzva */
  pozvanka() { const s = this.h.spol(), d = s && s.d; this.neskoro(d); const z = d && !d.vediem && d.noc; vyzvi(this, z, 'Som vo Vrútkach a idem po drezinu pre traťmajstra. Poď mi pomôcť, treba zabaviť strážnika.'); }
  priprav() {
    this.uprac(); const { scene, ces, net } = this.h, g = (this.g = new THREE.Group()), b = new Builder(), zem = (x, z) => ces.zem(x, z, net.yNear(x, z, 60) ?? 0), y0 = net.yNear(...this.svet(60, -10), 60) ?? 0; this.y0 = y0; const os = new THREE.Matrix4().makeBasis(v3.set(C, 0, D).clone(), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-D, 0, C)), M = (x, y, z) => { const [X, Z] = this.svet(x, z); return os.clone().setPosition(X, y, Z); }, box = (x, y, z, l, h, w, c) => b.geo(new THREE.BoxGeometry(l, h, w), c, M(x, y, z));
    this.K = KRYTY.filter(([x, z]) => { const [X, Z] = this.svet(x, z); return !this.h.land.vDome(X, Z, 1) && net.near(X, Z, 9) > 2.4; });
    for (const [x, z, l, w, vy, typ] of this.K) { const y = zem(...this.svet(x, z)) - 0.05; if (typ) { for (const s of [-1, 1]) for (let i = 0; i < 2; i++) box(x + s * l * 0.25, y + 0.4 + i * 0.8, z, l * 0.47, 0.76, w * 0.92, i ? 0x8a6c47 : 0x7c603f); for (const s of [-1, 0, 1]) box(x + s * l * 0.46, y + vy / 2, z, 0.07, vy, w * 0.98, 0x5d4630); } else for (let r = 0; r < Math.floor(vy / 0.24); r++) for (let i = 0; i < 4; i++) box(r % 2 ? x + (i - 1.5) * l * 0.25 : x, y + 0.12 + r * 0.24, r % 2 ? z : z + (i - 1.5) * w * 0.25, r % 2 ? 0.24 : l * 0.97, 0.21, r % 2 ? w : 0.25, [0x4a3a2c, 0x54422f, 0x413327][(i + r) % 3]); }
    const m = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; g.add(m); scene.add(g);
    this.krieda(g, M, zem);
    // kľúč na háčiku: doštička na stene a mosadzný kľúč. Presnú stenu nájde hra sama, aby kľúč nevisel vo vzduchu ani vnútri. Slabý lesk vidno až zblízka
    { const { p: [px, pz], n: [nx, nz] } = this.V; const o = this.poStenu() ?? 1.2, kx = px - nx * o, kz = pz - nz * o, boc = !!nx, y0 = zem(...this.svet(px, pz)) + 1.45, dos = (q, l, h, w, dx, dy, c) => q.geo(new THREE.BoxGeometry(boc ? w : l, h, boc ? l : w), c, M(kx + nx * dx, y0 + dy, kz + nz * dx)); this.stenaOd = o; this.klY = y0; const q = new Builder(), kq = new Builder(); dos(q, 0.26, 0.34, 0.03, 0.02, 0.05, 0x5a4330); this.mk = new THREE.Mesh(q.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); dos(kq, 0.09, 0.09, 0.02, 0.05, 0.12, 0xd9ad3c); dos(kq, 0.025, 0.2, 0.02, 0.05, 0, 0xd9ad3c); dos(kq, 0.07, 0.03, 0.02, 0.05, -0.08, 0xd9ad3c); this.kl = new THREE.Mesh(kq.build(), new THREE.MeshBasicMaterial({ vertexColors: true })); g.add(this.mk, this.kl); this.kp = this.svet(kx + nx * 0.9, kz + nz * 0.9); const [KX, KZ] = this.svet(kx + nx * 0.06, kz + nz * 0.06);
      const T = 32, d = new Uint8Array(T * T * 4); for (let i = 0; i < T * T; i++) { const r = Math.hypot(i % T - 15.5, (i / T | 0) - 15.5) / 15.5, k = Math.max(0, 1 - r) ** 2 * 255; d.set([k, k * 0.82, k * 0.4, 255], i * 4); } const t = new THREE.DataTexture(d, T, T); t.needsUpdate = true; t.magFilter = THREE.LinearFilter; const zm = new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }); this.zk = new THREE.Sprite(zm); this.zk.position.set(KX, y0, KZ); g.add(this.zk); }
    // hliadka
    const O = OBT_HLIADKY[this.ob] || OBT_HLIADKY.normalna; this.S = new Straznici({ obt: O, trasy: redsie(TRASY, this.V.p).map((R) => R.map(([x, z, t, s]) => { const [X, Z] = this.svet(x, z); return { x: X, z: Z, t, a: this.uhol(typeof s === 'string' ? SMER[s] : s) }; })), zakryte: (...a) => this.zakryte(...a), volne: (x, z) => !this.vKryte(x, z, 0.35) && !this.stena(x, z, 0.35) && !this.vozidlo(x, z, 0.4), hluk: (x, z) => (this.vl ? this.vl.hluk(x, z) : 0) }); this.S.rozchod(); this.y0 = y0; this.C = this.S.L.map(() => this.policajt()); this.stoj = new Stojan(scene, this.T, (x, z, y) => ces.zem(x, z, y)); this.vl = new DrezinaVlaky(this); if (!this.vedie) this.strazi();
  }
  /** koľko metrov je od miesta pri kľúči k stene budovy; null, kým budova nie je načítaná */
  poStenu() { const { p: [x, z], n: [a, b] } = this.V; for (let o = 0; o < 3.2; o += 0.05) if (this.h.land.vDome(...this.svet(x - a * o, z - b * o), 0.02)) return Math.max(0.3, o - 0.05); return null; }
  /** budovy a terén sa môžu načítať až počas misie: kľúč sa vtedy prisunie na stenu */
  prisun() { const o = this.poStenu(); if (o === null) return; const { p, n: [a, b] } = this.V, k = this.stenaOd - o, dx = (a * C - b * D) * k, dz = (a * D + b * C) * k, [X, Z] = this.svet(...p), y = this.h.ces.zem(X, Z, this.h.net.yNear(X, Z, 60) ?? 0) + 1.45, dy = y - this.klY; if (Math.abs(k) < 0.02 && Math.abs(dy) < 0.05) return; this.stenaOd = o; this.klY = y; for (const m of [this.mk, this.kl, this.zk]) { m.position.x += dx; m.position.y += dy; m.position.z += dz; } this.kp = [this.kp[0] + dx, this.kp[1] + dz]; }
  policajt() { const { scene, ces } = this.h, c = this.h.zasah.uniforma(this.h.policia, {}); this.h.zasah.L.splice(this.h.zasah.L.indexOf(c), 1); c.g.visible = true; c.y = this.y0; c.bat = new Baterka(scene, ces); c.luc = this.novyLuc(); return c; }
  /** svetlo baterky na zemi */
  novyLuc() { const n = (UH + 1) * (KR + 1), G = new THREE.BufferGeometry(), I = []; for (let i = 0; i < UH; i++) for (let j = 0; j < KR; j++) { const a = i * (KR + 1) + j; I.push(a, a + KR + 1, a + 1, a + 1, a + KR + 1, a + KR + 2); } G.setIndex(I); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); G.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const luc = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); luc.frustumCulled = false; luc.renderOrder = 3; this.g.add(luc); return luc; }
  /** vo dvojici pribudnú dvaja stáli strážnici: jeden stráži kľúč, druhý drezinu. Stoja kus od nich a dívajú sa na ne */
  strazi() {
    if (this.zas) return; this.zas = 1; const { p: [px, pz], n: [nx, nz] } = this.V, volne = (x, z) => { const q = this.svet(x, z); return !this.stena(...q, 0.5) && !this.vKryte(...q, 0.5); }, daj = (co, M) => { const [cx, cz] = co, m = M.find(([x, z]) => volne(x, z) && !this.zakryte(...this.svet(x, z), ...this.svet(cx, cz))) || M[0], [X, Z] = this.svet(...m), K = this.svet(cx, cz); this.S.pridaj(X, Z, Math.atan2(-(K[0] - X), -(K[1] - Z)), K); this.C.push(this.policajt()); };
    this.zS = this.S.L.length; daj([px, pz], [[nx * 5, nz * 5], [nx * 4 + nz * 3, nz * 4 + nx * 3], [nx * 4 - nz * 3, nz * 4 - nx * 3], [nz * 5, nx * 5], [-nz * 5, -nx * 5], [nx * 3, nz * 3]].map(([a, b]) => [px + a, pz + b])); daj([DREZINA[0], DREZINA[1] + 2.4], [[DREZINA[0] + 1, DREZINA[1] + 7.5], [DREZINA[0] - 4, DREZINA[1] + 6.5], [DREZINA[0] + 5, DREZINA[1] - 4]]);
  }
  /** druhý hráč odišiel: stáli strážnici odídu tiež a misia sa dá dohrať sám */
  bezStrazi() { if (!this.zas) return; this.zas = 0; this.S.L.splice(this.zS); for (const c of this.C.splice(this.zS)) { c.bat.zahod(); c.zahod(); this.g.remove(c.luc); } this.rec = null; this.pustiVys(); if (this.dr) { this.dr.zahod(); this.dr = null; } }
  uprac() { this.nav = null; if (this.vl) { this.vl.zmaz(); this.vl = null; } this.zas = 0; this.rec = null; if (this.stoj) { this.stoj.zmaz(); this.stoj = null; } if (this.muv) { this.muv.zrus(); this.muv = null; } if (this.dr) { this.dr.zahod(); this.dr = null; } clearTimeout(this.tS); for (const c of this.C) { c.bat.zahod(); c.zahod(); } this.C = []; if (this.g) { this.h.scene.remove(this.g); this.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.g = null; } this.on = 0; this.h.trieda(false); this.K = []; if (this.h.volby.je('drezina')) this.h.volby.ukaz('drezina', null); }
  /** hráč misiu skončil sám */
  zrus() { if (this.on && this.dvaja) this.h.api({ akcia: 'drezprec', z: this.z }).catch(() => 0); this.uprac(); this.h.koniec(); }
  /** misia od začiatku (src/restart.js) */
  async odznova() { if (this.bezi) return; const p = this.on && !this.vedie; if (p) return this.h.toast('Misiu začína odznova ten, kto vedie drezinu.', 'bad'); if (this.on) this.zrus(); await new Promise((q) => setTimeout(q, 300)); return this.start(!!this.sam); }
  /** hodina, ktorú má mať obloha počas misie, alebo null */
  hodina() { return this.on ? HODINA : null; }

  // ---------------------------------------------------------------- prekážky
  miestne(x, z) { const { net } = this.h, X = x - net.X(LON), Z = z - net.Z(LAT); return [X * C + Z * D, -X * D + Z * C]; }
  /** stena budovy; pod strieškou nástupišťa sa dá chodiť aj vidieť */
  stena(x, z, r) { const q = this.h.peso().h; return this.h.land.vDome(x, z, r) && !q.podStrieskou(x, z); }
  vKryte(x, z, r = 0) { const [a, b] = this.miestne(x, z); return this.K.some(([kx, kz, l, w]) => Math.abs(a - kx) < l / 2 + r && Math.abs(b - kz) < w / 2 + r); }
  /** steny debien pre chôdzu hráča */
  ploty() { if (!this.on) return []; if (this.P && this.Pk === this.K) return this.P; this.Pk = this.K; return (this.P = this.K.flatMap(([x, z, l, w]) => { const a = l / 2 + 0.25, b = w / 2 + 0.25, R = [[-a, -b], [a, -b], [a, b], [-a, b]].map(([p, q]) => this.svet(x + p, z + q)); return R.map((p, i) => [...p, ...R[(i + 1) % 4]]); })); }
  /** stojí v bode vozeň alebo rušeň? */
  vozidlo(x, z, r = 0) { for (const q of this.voz || []) { const p = q.G.worldToLocal(v3.set(x, q.G.position.y, z)); if (Math.abs(p.x) < 1.45 + r && Math.abs(p.z) < q.L + r && q.typ !== 'moj') return true; } return false; }
  zakryte(x0, z0, x1, z1) { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(l / 0.6); for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n, z = z0 + (z1 - z0) * i / n; if (this.vKryte(x, z) || this.stena(x, z, 0.02) || this.vozidlo(x, z)) return true; } return false; }

  // ---------------------------------------------------------------- priebeh
  krok(dt, T) {
    if (!this.on) return; const { S } = this.h, p = this.h.peso(), L = this.h.loko; if (!S.run || S.online || S.sleduj || S.havaria) return this.zrus(); if (!(dt > 0)) return; this.cas += dt; if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.5; if (!this.kluc) this.prisun(); const x = p.x, z = p.z; if (!p.on) { p.x = L.x; p.z = L.z; } this.voz = p.vozidla(70); p.x = x; p.z = z; }
    if (this.vl) this.vl.ide = 0; if (this.konc) return this.kresli(dt, T); const cita = this.citaNavod(); if (cita && !this.par) return this.kresli(dt, T); // sám hráč má pri čítaní návodu pauzu, dvojica nie
    if (!this.vedie) this.druhyKrok(dt, p); else {
      // na drezinu sa dá dostať len pri nej a s kľúčom
      if (p.on) { this.pos = [p.x, p.z, p.y, this.h.look.yaw]; this.bol = 1; } else if (this.bol) { const d = this.pos ? Math.hypot(this.pos[0] - L.x, this.pos[1] - L.z) : 0; this.bol = 0; if (!this.kluc || d > 5) { p.obnov(...this.pos); p.drzY = 0; this.bol = 1; this.h.toast(d > 5 ? 'Drezina je ďaleko, musíš k nej prísť pešo.' : 'Drezina je zamknutá, najprv vezmi kľúč.', 'bad'); } else if (this.krk !== 3) { this.krk = 3; this.h.toast('Si na drezine. Hliadka je stále nablízku.'); } }
      if (!p.on && this.paka < 2) { S.power = 0; S.tract = 0; S.brake = 10; S.v = 0; if (S.sit < 0) S.sit = S.flip > 0 ? 0 : 1; }
      if (S.front) { const q = this.T.kde(S.front); if (q) { this.u = q[0]; if (this.u > this.T.uzol) this.vet = q[1]; else this.vet = this.T.vetva; } }
    }
    const naD = !p.on, h = naD ? { x: L.x, z: L.z, y: L.y, ide: Math.abs(S.v) > 0.2, bezi: Math.abs(S.v) > 4.2 } : { x: p.x, z: p.z, y: p.y, ide: this.ox !== undefined && Math.hypot(p.x - this.ox, p.z - this.oz) / dt > 0.4, bezi: this.ox !== undefined && Math.hypot(p.x - this.ox, p.z - this.oz) / dt > 2.8 }; this.ox = h.x; this.oz = h.z; this.ja = h; this.mier = Math.max(0, this.mier - dt);
    if (this.rec) { const s = this.S.L[this.rec.i], d = s ? Math.hypot(s.x - h.x, s.z - h.z) : 99; if (d > REC + 1.2 || !this.rec.krok(dt)) this.koniecReci(d > REC + 1.2); } h.rec = !!this.rec || this.mier > 0 || this.klud(h);
    if (this.vys) this.vysKrok(dt);
    if (!this.vedie && this.vl) this.vl.krok(dt, [], 0, this.par && this.par.vl && this.par.vl.length ? this.par.vl : null, this.par ? this.par.t : 0);
    if (this.vedie) {
      const H = [h], q = this.par; if (q && q.ja && !q.nie && q.c === this.chP && !this.prevoz) H.push({ x: q.x, z: q.z, y: q.y, ide: q.ja[3] > 0.4, bezi: q.ja[3] > 2.8, rec: !!q.r || q.mier > 0 || !!this.vy || this.vyT > 0 || this.klud(q), vys: 1 }); this.vyT = Math.max(0, this.vyT - dt); if (this.vy) this.vysluchKrok(dt); if (q) { q.mier = q.r ? 6 : Math.max(0, (q.mier || 0) - dt); if (q.r && this.S.L[q.r[0]]) { q.r[1] -= dt; if (q.r[1] > 0) this.S.rozhovor(this.S.L[q.r[0]], 1, q.r[1]); else q.r = null; } } if (this.rec && this.S.L[this.rec.i]) this.S.rozhovor(this.S.L[this.rec.i], 0, this.rec.t);
      if (this.vl) { this.vl.krok(dt, H.filter((x) => x !== h || !naD), this.paka === 2 && this.u > 20); if (this.cas > 2 && !cita && this.paka < 2 && this.vl.vidi(dt, H, this.S)) { this.h.snd.beep(620, 0.12); this.h.toast('<b>Posunovač:</b> Hej, kto je tam? Hliadka, poďte sem!', 'bad'); } }
      if (this.cas > 2 && !cita && this.S.krok(Math.min(dt, 0.1), H) === 'chyteny') { if (this.S.chytil) { this.chP++; this.h.toast(`Hliadka chytila hráča <b>${this.h.esc(this.meno)}</b>. Začína znova pred stanicou.`, 'bad'); for (const s of this.S.L) if (s.st === 'nahana') Object.assign(s, { st: 'hliadka', pod: 0, t: 0 }); } else if (this.NA.st) return void this.nezdar('chytil'); else return void this.chyteny(); } if (this.S.nova) { if (this.S.nova[1] === 'zastavil') this.vysluch(this.S.nova[0], 0); else this.zakric(...this.S.nova); }
      if (this.paka === 2) { const r = this.NA.krok(Math.min(dt, 0.2), this.u, this.vet); if (r) { if (r === 'hotovo') return void this.hotovo(); if (r === 'dobehol' || r === 'oproti') return void this.nezdar(r); this.hlas(r); if (r === 'poplach') this.vysluchUtek(); } if (this.dvaja && this.par && !this.prevoz && this.NA.st && !this.vy && !this.vyZle) this.prevoz = 1; }
    }
    if (this.krk === 0 && Math.hypot(h.x - this.kp[0], h.z - this.kp[1]) < 26) this.krk = 1;
    this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.15; this.panel(h); }
  }
  /** druhý hráč: drezinu, hliadku aj políciu ukazuje podľa hry vodiča */
  druhyKrok(dt, p) {
    const { S } = this.h, q = this.par; S.power = 0; S.tract = 0; S.brake = 10; S.v = 0; if (!p.on) { p.obnov(...(this.pos || [...this.svet(...ZAC), this.y0, 0])); p.drzY = 0; } else this.pos = [p.x, p.z, p.y, this.h.look.yaw]; if (!q || !q.S) return; const k = Math.min(1, dt * 1.6);
    q.S.forEach((a, i) => { const s = this.S.L[i]; if (!s) return; s.v = Math.hypot(a[0] - s.x, a[1] - s.z) > 0.25 ? 1.3 : 0; if (Math.hypot(a[0] - s.x, a[1] - s.z) > 25) { s.x = a[0]; s.z = a[1]; } s.x += (a[0] - s.x) * k; s.z += (a[1] - s.z) * k; this.S.otoc(s, a[2], dt * 4); s.st = STAVY[a[3]] || 'hliadka'; s.vedla = a[4] < 0 ? 1 : 0; s.pod = Math.max(0, a[4] || 0); }); if (q.S.length < this.S.L.length) this.S.L.slice(q.S.length).forEach((s) => { s.y = -99; });
    if (q.u > 0.5) { this.u += q.v * dt; this.u += (q.u + q.v * Math.min(2, q.t) - this.u) * Math.min(1, dt * 2); this.h.vlak().zPolohy(this.T.poloha(this.u, q.b)); this.h.locs(); } const N = this.NA; if (q.m[0] !== N.st) { N.st = q.m[0]; N.u = q.m[1]; } N.v = q.m[3]; N.vetva = q.m[2]; N.u += q.m[3] * dt; N.u += (q.m[1] + q.m[3] * Math.min(2, q.t) - N.u) * Math.min(1, dt * 2);
  }
  hlas(r) {
    const n = VETVY[this.povodna].n; if (r === 'poplach') { if (this.vedie) this.S.poplach(...this.svet(...DREZINA)); this.h.snd.beep(520, 0.15); this.h.radio('Policajná vysielačka', `Všetkým hliadkam: drezina zmizla! Výhybka za stanicou vedie na ${n}. Berieme motorový vozík a ideme za nimi.`); } else if (r === 'vyrazil') { this.h.snd.beep(520, 0.15); this.h.toast('<b>Polícia vyrazila za tebou.</b> Za sebou uvidíš svetlá motorového vozíka.', 'bad'); } else if (r === 'odbocil') { this.h.snd.beep(990, 0.2); this.h.radio('Policajná vysielačka', `Pokračujeme na ${n}. Zatiaľ ich nevidíme…`); } this.tP = 0;
  }
  /** stál som pri páke výhybky a prehodil som ju */
  prehod() { if (this.preh || Math.abs(this.u - this.T.uzol) < 5) return; this.preh = 1; this.T.postav(1 - this.povodna); this.h.snd.hit(0.5, 140); this.h.toast(`Výhybka teraz vedie na <b>${VETVY[1 - this.povodna].n}</b>.`); this.zasluha = (this.zasluha || 0) + 1; this.tP = 0; this.skor(); }
  vezmi() { if (this.kluc) return; this.kluc = 1; this.krk = 2; this.kl.visible = this.zk.visible = false; this.h.snd.beep(990, 0.12); this.h.toast('Kľúč je v tvojom vrecku.'); this.zasluha = (this.zasluha || 0) + 1; this.tP = 0; this.skor(); }

  // ---------------------------------------------------------------- dvojica
  /** výsluch (vodič): strážnik s zastavil druhého hráča. Otázky má druhá hra, sem príde len výsledok v správe (kľúč vo) */
  vysluch(s, utek) { this.vy = { s, utek, t: 45, n: 1 + Math.random() * 9e3 | 0 }; this.par.r = null; this.h.snd.radio(0.5); this.h.toast(`Hliadka zastavila hráča <b>${this.h.esc(this.meno)}</b> a vypytuje sa. ${utek ? 'Pumpuj, získava ti čas.' : 'Teraz máš voľnejšiu cestu.'}`); this.tP = 0; this.skor(); }
  /** drezina zmizla: najbližší strážnik sa vrhne na druhého hráča, kým ho traťmajster neodvezie k výhybke */
  vysluchUtek() { const q = this.par; if (this.vy) { this.vy.utek = 1; return; } if (!this.druhyTu || this.prevoz || q.nie) return; let s = null, m = 45; for (const x of this.S.L) { const d = Math.hypot(x.x - q.x, x.z - q.z); if (d < m) { m = d; s = x; } } if (!s) return; this.S.zastav(s, 1); this.vysluch(s, 1); }
  vysluchKrok(dt) {
    const v = this.vy, q = this.par, a = q.vo && q.vo[0] === v.n ? q.vo[1] : 0; if (a === 1) { const [x, z] = this.inde(v.s); this.pustiVys(); this.S.posli(v.s, x, z); this.vyT = POKOJ; if (v.utek && this.NA.st === 1) this.NA.t += NASKOK; this.h.snd.beep(880, 0.12); this.h.toast(`<b>${this.h.esc(this.meno)}</b> poslal hliadku hľadať drezinu inam.${v.utek ? ' Polícia vyrazí neskôr.' : ''}`); this.tP = 0; }
    else if (a === 2) { this.pustiVys(); if (v.utek) this.vyZle = 1; this.prezradil(); } else if (a === 3) { this.pustiVys(); if (v.utek) this.vyZle = 1; Object.assign(v.s, { st: 'nahana', kto: 1, pod: 1, strata: 0, ex: q.x, ez: q.z }); this.S.nova = null; } else if ((v.t -= dt) <= 0) this.pustiVys();
  }
  pustiVys() { const v = this.vy; this.vy = null; if (v && v.s.st === 'vysluch') Object.assign(v.s, { st: 'hliadka', t: v.s.co ? 1e9 : 0 }); }
  /** druhého hráča chytili: zaplatí a začne znova pred stanicou, vodič pokračuje */
  prezradil() { this.chP++; this.h.toast(`Hliadka chytila hráča <b>${this.h.esc(this.meno)}</b>. Začína znova pred stanicou.${this.vyZle ? ' Výhybku musíš prehodiť sám.' : ''}`, 'bad'); this.tP = 0; this.skor(); }
  /** kam poslať strážnika hľadať: bod trás čo najďalej od dreziny, kľúča aj vodiča, ale dosť blízko, aby tam došiel */
  inde(s) { const Z = [this.svet(...DREZINA), ...(this.kluc ? [] : [this.kp]), ...(this.ja ? [[this.ja.x, this.ja.z]] : [])]; let n = null, m = -1; for (const R of TRASY) for (const [a, b] of R) { const [x, z] = this.svet(a, b), d = Math.hypot(x - s.x, z - s.z); if (d < 15 || d > 80) continue; const k = Math.min(...Z.map((q) => Math.hypot(q[0] - x, q[1] - z))); if (k > m) { m = k; n = [x, z]; } } return n || [s.x, s.z]; }
  /** výsluch (druhý hráč): otázky, čas a výsledok, ktorý sa pošle vodičovi */
  vysZac(n, i, utek) { this.vyVid = n; this.rec = null; this.vyKto = i; this.vyO = [n, 0]; this.vys = new Vysluch(this.vyKolko || 0, utek); this.vyKolko = (this.vyKolko || 0) + 1; this.vysP = [this.ja ? this.ja.x : 0, this.ja ? this.ja.z : 0]; this.h.snd.beep(520, 0.12); this.tP = 0; }
  vysKrok(dt) {
    const V = this.vys, h = this.ja, ut = Math.hypot(h.x - this.vysP[0], h.z - this.vysP[1]) > UTIEKOL, k = ut ? 3 : V.krok(dt); if (!k) return; this.vyO = [this.vyO[0], k]; this.vys = null; this.tP = 0;
    if (k === 1) { this.zasluha = (this.zasluha || 0) + 1; this.h.snd.beep(880, 0.12); this.h.toast('<b>Strážnik:</b> Dobre, choďte. Idem sa po nej pozrieť.', 'ok'); } else if (k === 2) this.h.toast('<b>Strážnik:</b> Neviete? Tak pôjdete so mnou!', 'bad'); else this.h.toast('<b>Strážnik:</b> Stojte! Utekaj z dohľadu, za vozne alebo za roh.', 'bad'); this.skor();
  }
  get druhyTu() { return !!(this.dvaja && this.par); }
  /** strážnik, s ktorým sa dá teraz dať do reči */
  priStrazi(h) { if (!this.zas || this.rec || this.vys || !this.druhyTu) return -1; return this.S.L.findIndex((s, i) => i >= this.zS && s.st !== 'nahana' && s.st !== 'vysluch' && !(this.kluc && i === this.zS) && !(this.par.r && this.par.r[0] === i) && Math.hypot(s.x - h.x, s.z - h.z) < REC); }
  zacniRec(i) { this.rec = new Rozhovor(i); this.tP = 0; this.skor(); }
  koniecReci(odisiel) { if (this.rec && this.rec.cas > 10) this.zasluha = (this.zasluha || 0) + 1; this.rec = null; this.mier = 6; this.h.toast(odisiel ? 'Odišiel si a strážnik sa vrátil na svoje miesto.' : 'Strážnika rozhovor prestal baviť a vracia sa na svoje miesto. Môžeš sa s ním dať do reči znova.', 'bad'); this.tP = 0; this.skor(); }
  /** čo posiela táto hra druhej */
  balik() {
    const h = this.ja || { x: 0, z: 0 }, o = { ja: [h.x, h.z, this.h.peso().on ? this.h.look.yaw : -9, h.bezi ? 4 : h.ide ? 1.7 : 0].map((x) => Math.round(x * 100) / 100), k: this.kluc, h: this.preh, d: Math.min(9, this.zasluha || 0), r: this.rec ? [this.rec.i, Math.round(this.rec.t)] : 0, c: this.vedie ? this.chP : this.mojCh }; if (!this.vedie) return { ...o, vo: this.vyO }; const N = this.NA, z = (x) => Math.round(x * 100) / 100;
    return { ...o, V: this.va, p: this.krk === 3 ? 1 + this.paka : 0, u: z(this.u), b: this.vet || 0, v: z(Math.max(0, this.h.S.v)), o: this.povodna, w: this.prevoz, y: this.vy ? [this.vy.n, this.S.L.indexOf(this.vy.s), this.vy.utek] : 0, ...(this.vl ? { vl: [...this.vl.t, this.vl.pod, ...this.vl.r].map(z) } : {}), m: [N.st, z(N.u), N.vetva, z(N.v)], S: this.S.L.map((s) => [z(s.x), z(s.z), z(s.a), STAVY.indexOf(s.st), s.vedla ? -1 : z(s.pod)]) };
  }
  skor() { if (!this.on || !this.dvaja || this.vola) return; clearTimeout(this.tS); this.tS = setTimeout(() => this.spoj(), 50); }
  async spoj() {
    if (!this.on || !this.dvaja || this.vola) return; this.vola = 1; const z = this.z; try { const r = await this.h.api({ akcia: 'dreznoc', z, d: this.balik() }); if (!this.on || this.z !== z || this.konc) return; if (r.hotovo) return void this.hotovo(r.hotovo); if (r.zle) return void this.nezdar(r.zle, r.eur || 0); if (r.koniec && !this.vedie) { this.h.toast(`<b>${this.h.esc(this.meno)}</b> misiu ukončil.`, 'bad'); return void this.zrus(); } this.prislo(r.d, r.vek); } catch (e) { if (!this.vedie && /skončila/.test(e.message) && this.on && !this.konc) { this.h.toast(this.h.esc(e.message), 'bad'); this.zrus(); } } finally { this.vola = 0; if (this.on && this.dvaja) { clearTimeout(this.tS); this.tS = setTimeout(() => this.spoj(), SPOJ); } }
  }
  /** d = správa druhej hry, vek = ako je stará v ms */
  prislo(d, vek) {
    if (cakaNaDruheho(this, d, vek, d && d.ja)) return; const b = this.par;
    const n = (this.par = { ...d, x: b ? b.x : d.ja[0], z: b ? b.z : d.ja[1], y: b ? b.y : this.y0, a: b ? b.a : 0, mier: b ? b.mier : 0, r: d.r || null, t: 0 }); if (!b && this.vedie) { this.strazi(); this.h.snd.radio(0.6); this.h.toast(`<b>${this.h.esc(this.meno)}</b> je tu. Pri kľúči aj pri drezine teraz stojí strážnik, jeden z vás ho musí zabaviť.`); }
    if (d.k && !this.kluc) { this.kluc = 1; if (this.krk < 2) this.krk = 2; this.kl.visible = this.zk.visible = false; this.h.snd.beep(990, 0.12); this.h.toast(`<b>${this.h.esc(this.meno)}</b> našiel kľúč!`); this.tP = 0; }
    if (this.vedie) { if (d.h && !this.preh && this.u < this.T.uzol - 3) { this.preh = 1; this.T.postav(1 - this.povodna); this.h.snd.beep(990, 0.12); this.h.toast(`<b>${this.h.esc(this.meno)}</b> prehodil výhybku. Neboj sa a pumpuj ďalej.`); } return; }
    if (d.o !== this.povodna) this.vyh(d.o); if (d.h && !this.preh) { this.preh = 1; this.T.postav(1 - this.povodna); } this.vet = d.b; this.krk = d.p ? 3 : this.kluc ? 2 : this.krk; this.paka = d.p ? d.p - 1 : 0; if (d.c > this.mojCh) { this.mojCh = d.c; return void this.chyteny(); } if (b && b.m && d.m[0] !== b.m[0]) this.hlas(['', 'poplach', 'vyrazil', 'odbocil'][d.m[0]]);
    if (d.y && d.y[0] !== this.vyVid) this.vysZac(...d.y); else if (!d.y && this.vys && b && b.y) { this.vys = null; this.tP = 0; }
    if (d.w && !this.prevoz) { this.vys = null; this.prevoz = 1; this.rec = null; const q = this.T.bod(this.T.uzol - 9, 5), p = this.h.peso(); p.obnov(q[0], q[1], this.h.ces.zem(q[0], q[1], q[2]) ?? q[2], q[3]); p.drzY = 0; this.pos = null; this.h.radio('Traťmajster', 'Naskoč do auta, odveziem ťa k výhybke za stanicou. Sme tu! Prehoď ju, kým príde drezina, a schovaj sa pred políciou.'); }
  }
  zakric(s, co) { const t = nah(HLAS[co]); if (co === 'stoj') { this.h.snd.beep(520, 0.12); this.povedz(t, s); this.h.toast(`<b>Dozorca: ${t}</b> Utekaj z dohľadu, za vozne alebo za roh.`, 'bad'); } else if (co !== this.coH || performance.now() - (this.tH || 0) > 6000) { this.tH = performance.now(); this.coH = co; this.povedz(t, s); this.h.toast(`<b>Dozorca:</b> ${t}`); } }
  /** dozorca to povie aj nahlas (hlas prehliadača, slovenský alebo český; bez neho ostane len text), z diaľky tichšie */
  povedz(t, s) { try { if (this.h.snd.nacit) return; const q = window.speechSynthesis, V = q && q.getVoices(), g = V && (V.find((x) => /^sk/i.test(x.lang)) || V.find((x) => /^cs/i.test(x.lang))); if (!g) return; const snd = this.h.snd, d = s && this.ja ? Math.hypot(s.x - this.ja.x, s.z - this.ja.z) : 0, u = new SpeechSynthesisUtterance(t); u.voice = g; u.lang = g.lang; u.rate = 1.08; u.pitch = 0.7 + ((s ? s.i : 0) % 4) * 0.08; u.volume = Math.max(0, Math.min(1, (snd.vol ?? 1) * ((snd.sk && snd.sk.hlas) ?? 1) * 1.2 * Math.max(0.25, 1 - d / 70))); q.cancel(); q.speak(u); } catch (e) { /* bez hlasu */ } }
  /** čo má hráč teraz robiť: [krok, text, tlačidlá] */
  teraz(h) {
    const p = this.h.peso(), L = this.h.loko, { S, esc } = this.h, K = [], d = Math.hypot(h.x - L.x, h.z - L.z), on = esc(this.meno || ''), T = this.T, st = this.stoj, pri = p.on && Math.hypot(h.x - st.x, h.z - st.z) < 2.8, i = p.on ? this.priStrazi(h) : -1, rozh = () => { if (i >= 0) K.push([`Dať sa do reči so strážnikom`, () => this.zacniRec(i)]); }, treba = T.uzol - this.u, zoskoc = () => { const q = T.bod(this.u, 2.3, this.vet); p.obnov(q[0], q[1], this.h.ces.zem(q[0], q[1], q[2]) ?? q[2], q[3]); p.drzY = 0; this.tP = 0; };
    if (!this.vedie && this.krk === 3 && this.prevoz) { if (this.preh) return [5, `Výhybka vedie na ${VETVY[1 - this.povodna].n}. ${this.u > T.uzol ? 'Drezina prešla, teraz ju už nezastavia.' : 'Odstúp od koľaje a počkaj, kým prejde drezina.'}`, K]; if (pri) K.push(['Prehodiť výhybku', () => this.pracuj('Prehadzujem výhybku', 1.4, () => this.prehod())]); return [5, pri ? 'Stojíš pri páke. Stlač Prehodiť výhybku.' : `Si pri výhybke za stanicou. Choď k stojanu so svietiacou tabuľkou a prehoď výhybku, kým príde ${on}.`, K]; }
    if (this.krk === 3 && (this.vedie || this.paka < 2)) {
      if (!this.vedie) { rozh(); return [4, i >= 0 ? `${on} je na drezine. Zabav strážnika, kým odomkne páku.` : `${on} je na drezine a odomyká páku. Drž strážnikov ďalej od neho.`, K]; } if (this.paka === 0) { K.push(['Odomknúť páku', () => this.pracuj('Odomykám', 1.6, () => { this.paka = 1; })]); return [4, 'Si na drezine. Stlač Odomknúť páku a počkaj, kým sa odomkne.', K]; } if (this.paka === 1) { K.push(['Odložiť klin', () => this.pracuj('Odkladám klin', 1.8, () => { this.paka = 2; this.h.brzdi(); })]); return [4, 'Páka je odomknutá. Teraz stlač Odložiť klin, inak sa koleso nepohne.', K]; }
      const N = this.NA, za = this.u > T.uzol, pump = `Pumpuj ${this.h.touch ? 'tlačidlom Zaber' : this.h.paka()}`, stoji = Math.abs(S.v) < 0.05; if (p.on) { if (d < 3.6 && stoji) K.push(['Nastúpiť na drezinu', () => p.spat('')]); if (!this.preh && !za && pri) K.unshift(['Prehodiť výhybku', () => this.pracuj('Prehadzujem výhybku', 1.4, () => this.prehod())]); return [5, this.preh || za ? (d < 3.6 ? 'Stlač Nastúpiť na drezinu a uteč, kým ťa polícia nevidí.' : 'Bež späť k drezine.') : pri ? 'Stojíš pri páke. Stlač Prehodiť výhybku.' : treba < 70 ? 'Bež k stojanu so svietiacou tabuľkou, tam je páka výhybky.' : !stoji ? 'Vypadol si z dreziny. Už brzdí, bež za ňou.' : 'Vráť sa na drezinu, k výhybke je ešte ďaleko.', K]; }
      if (za) return [5, this.vet === this.povodna ? 'Výhybku si neprehodil a ideš tam, kam aj polícia. Pumpuj, čo vládzeš!' : `${pump}, kým sa im nestratíš z dohľadu.`, K]; const v = `Výhybka je asi ${metre(Math.max(10, treba))} pred tebou.`; if (this.preh) return [5, `${pump}. ${v} Je prehodená, netreba zastavovať.`, K]; if (this.druhyTu && this.prevoz && treba > 60) return [5, `${pump}. ${v} ${on} ju má prehodiť, sleduj, či to stihne.`, K];
      if (treba < 45 && stoji) { K.push(['Zoskočiť k výhybke', zoskoc]); return [5, 'Stlač Zoskočiť k výhybke. Potom ju prehoď pákou pri svietiacej tabuľke.', K]; } if (treba < 130) return [5, `${v} Brzdi ${this.h.touch ? 'tlačidlom Brzda' : 'klávesom S'} a zastav tesne pred ňou.`, K]; if (this.h.touch) return [N.st ? 5 : 4, N.st ? `${v} Zastav pred ňou a prehoď ju.` : 'Odíď zo stanice, zo začiatku pomaly.', K]; /* na mobile je pod panelom ešte ukazovateľ rytmu */ return [N.st ? 5 : 4, N.st ? `Polícia ide za tebou. ${pump}. ${v} Zastav pred ňou a prehoď ju, aby si ušiel iným smerom.` : `${pump} a odíď zo stanice. Zaberaj, keď je značka v žltom poli. Zo začiatku choď pomaly, rýchla drezina hrkoce.`, K];
    }
    if (!this.vedie && this.krk === 3 && !this.prevoz) return [5, `${on} už uteká s drezinou. ${this.NA.st ? 'Teba tu zdržala hliadka, výhybku musí prehodiť sám.' : 'Ostaň pri strážnikoch a zdrž ich.'}`, (rozh(), K)];
    rozh(); if (this.kluc) { if (d < 3.4 && this.vedie) K.unshift(['Nastúpiť na drezinu', () => p.spat('')]); return [3, d < 3.4 ? (this.vedie ? 'Našiel si drezinu. Stlač Nastúpiť na drezinu.' : `Toto je drezina. Nastúpi na ňu ${on}, ty zabav strážnika.`) : `Kľúč ${this.druhyTu ? 'máte' : 'máš'}. Nájdi drezinu, má stáť ${KDE_DREZINA}.${this.druhyTu ? ` Stráži ju strážnik, jeden z vás ho musí zabaviť. Drezinu povedie ${this.vedie ? 'tvoja postava' : on}.` : ''}`, K]; }
    const priK = Math.hypot(h.x - this.kp[0], h.z - this.kp[1]) < 2.2; if (priK) K.unshift(['Vziať kľúč', () => this.vezmi()]); return [this.krk ? 2 : 1, priK ? 'Kľúč visí pred tebou. Stlač Vziať kľúč.' : `Nájdi kľúč. Má visieť ${this.V.kde}.${this.druhyTu ? ' Stojí pri ňom strážnik: jeden z vás k nemu podíde a dá sa s ním do reči, druhý vezme kľúč.' : this.krk ? '' : ` Choď krokom${this.h.touch ? '' : ' (W)'}, beh je počuť.`}${priK ? '' : this.smer(h)}`, K];
  }
  /** cieľ na mape: kým hráč nemá kľúč, kľúč, potom drezina (majiteľ 2. 1. 2027: smer ku kľúču má byť na mape vždy) */
  ciel() { if (!this.on || !this.h.peso().on || this.konc) return null; if (!this.kluc) return this.kp ? { x: this.kp[0], z: this.kp[1], n: 'Kľúč' } : null; const L = this.h.loko; return this.paka < 2 && L ? { x: L.x, z: L.z, n: 'Drezina' } : null; }
  klud(q) { const [x, z] = this.svet(...ZAC); return !!this.S && Math.hypot(q.x - x, q.z - z) < KLUD_M && !this.S.L.some((s) => s.st === 'nahana'); }
  /** malá šípka s približným smerom ku kľúču, len na začiatku misie: zmizne po prvých krokoch (35 m od začiatku) alebo pol minúte chôdze. Smer je po osminách kruhu voči pohľadu hráča */
  smer(h) {
    const s = this.sm; if (!s || this.kluc || !this.h.peso().on) return ''; if (s.x === undefined) { s.x = h.x; s.z = h.z; } const d = Math.hypot(h.x - s.x, h.z - s.z); if (s.t === undefined && d > 1.5) s.t = this.cas; if (d > SMER_M || (s.t !== undefined && this.cas - s.t > SMER_S)) { this.sm = null; return ''; }
    const u = Math.atan2(-(this.kp[0] - h.x), -(this.kp[1] - h.z)) - this.h.look.yaw, k = ((Math.round(-u / (Math.PI / 4)) % 8) + 8) % 8; return `<span class="dr-sm"><i style="transform:rotate(${k * 45}deg)" aria-hidden="true">↑</i>Kľúč je asi ${['pred tebou', 'vpredu vpravo', 'vpravo', 'vzadu vpravo', 'za tebou', 'vzadu vľavo', 'vľavo', 'vpredu vľavo'][k]}. Šípka o chvíľu zmizne.</span>`;
  }
  panel(h) {
    const { volby, esc } = this.h; if (this.vys) { const V = this.vys, s = V.t / V.naj; volby.ukaz('drezina', { rec: 1, nadpis: 'Hliadka ťa zastavila', pod: `otázka ${V.krok1 ? 1 : 2} z 2`, text: `<b>Strážnik:</b> ${esc(V.q.t)}<span class="dr-p ${s < 0.3 ? 'zle' : s < 0.6 ? 'poz' : ''}"><i style="width:${Math.round(s * 20) * 5}%"></i></span><small>${s < 0.3 ? 'Rýchlo, mlčanie je podozrivé' : 'Odpovedz tak, aby odišiel. Neutekaj.'}</small>`, volby: V.q.v.map(([t], i) => ({ t, main: 1, f: () => { this.h.snd.beep(this.vys && this.vys.odpovedz(i) > 0 ? 880 : 420, 0.06); this.tP = 0; } })) }); return; }
    if (this.rec) { const R = this.rec; volby.ukaz('drezina', { rec: 1, nadpis: 'Rozhovor', pod: this.par && this.par.r ? '' : 'strážnik sa díva na teba', text: `<b>Strážnik:</b> ${esc(R.q.t)}<span class="dr-p ${R.t < 8 ? 'zle' : R.t < 16 ? 'poz' : ''}"><i style="width:${Math.round(R.t / 2) * 5}%"></i></span><small>${R.t < 8 ? 'Už ho to nebaví, odpovedz niečo milé' : `${esc(this.meno)} má teraz voľnú cestu`}</small>`, volby: R.q.v.map(([t], i) => ({ t, main: 1, f: () => { this.h.snd.beep(this.rec && this.rec.odpovedz(i) > 0 ? 880 : 420, 0.06); this.tP = 0; } })) }); return; }
    const st = this.S.stav, pd = Math.round(this.S.podozrenie * 20) * 5, N = this.NA; let [n, t, K] = this.teraz(h); if (this.praca) { t = this.praca.t + '…'; K = []; } else if (!(this.h.touch && this.vedie && this.paka === 2 && !this.h.peso().on)) K.push(['Návod', () => this.navod(), 1]);
    const naU = N.st > 0, g = this.u - N.u, P = naU ? (N.st === 1 ? ['poz', 'Polícia sa chystá za tebou', 25] : N.st === 3 ? ['', `Polícia odbočila na ${VETVY[this.povodna].n}`, 0] : [g < 60 ? 'zle' : 'poz', g < 60 ? 'Polícia je tesne za drezinou!' : `Polícia je asi ${metre(g)} za drezinou`, Math.round(Math.max(5, Math.min(100, 110 - g / 2)) / 5) * 5]) : [...{ pokoj: ['', 'Hliadka o tebe nevie'], pozor: ['poz', 'Hliadka spozornela'], hlada: ['poz', 'Hliadka ťa hľadá'], nahana: ['zle', 'Hliadka ťa naháňa, utekaj!'] }[st], st === 'nahana' ? 100 : pd]; if (!naU && this.h.peso().on && this.klud(h)) { P[0] = ''; P[1] = 'Tu pred stanicou ťa hliadka nevidí. V pokoji si prečítaj úlohu'; P[2] = 0; } else if (!naU && st === 'pokoj' && this.vl) { const q = this.vl.pod; if (q > 0.12) { P[0] = 'poz'; P[1] = 'Posunovač niečo zbadal'; P[2] = Math.round(q * 20) * 5; } else if (this.vl.hluk(h.x, h.z) > 0.5) P[1] = 'Vlak robí hluk, kroky ani beh teraz takmer nepočuť'; }
    volby.ukaz('drezina', { nadpis: 'Nočná zmena', pod: `krok ${n} z 5`, text: `<b>Teraz:</b> ${t}<span class="dr-p ${P[0]}"><i style="width:${P[2]}%"></i></span><small>${P[1]}</small>`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) });
  }
  /** karta s návodom; kým je otvorená, hráč stojí a pri hre pre jedného aj hliadka */
  navod() { const K = this.h.karta(), p = this.h.peso(), c = this.cfg; this.nav = p.on ? [p.x, p.z] : [0, 0]; ukazNavod(K, 'Ako ukradnúť drezinu', nocny(this.V.kde, KDE_DREZINA, this.h.touch, (c && c.pokuta) || 500, this.dvaja, this.h.paka(1))); this.navK = K.parentNode; }
  citaNavod() { if (!this.nav) return false; if (this.navK.hidden) { this.nav = null; return false; } const p = this.h.peso(); if (p.on) { p.x = this.nav[0]; p.z = this.nav[1]; } this.h.S.v = 0; return true; }
  pracuj(t, cas, f) { if (this.praca) return; const P = (this.praca = { t }); this.tP = 0; this.h.snd.beep(700, 0.05); setTimeout(() => { if (this.praca !== P) return; /* medzitým ho chytili */ this.praca = null; if (!this.on || this.konc) return; this.h.snd.beep(880, 0.08); f(); this.tP = 0; }, cas * 1000); }
  async chyteny() {
    this.konc = 1; this.rec = this.vys = null; const { toast, S } = this.h, p = this.h.peso(); this.h.snd.beep(300, 0.4); S.v = 0; let r = null; try { r = await this.h.api({ akcia: 'drezchyt' }); } catch (e) { /* pokuta sa bez spojenia nestrhne */ } if (!this.on) return; this.konc = 0; this.praca = null; if (this.vedie) { if (this.krk === 3) { this.h.znova(); this.vyh(this.povodna); this.u = 0; } this.paka = 0; this.krk = this.kluc ? 2 : 0; this.S.znova(); this.vy = null; this.cas = 0; } this.ox = undefined; p.obnov(...((q) => [q[0], q[1], this.h.ces.zem(q[0], q[1], this.y0), this.uhol([1, 0])])(this.svet(ZAC[0] + 8, ZAC[1]))); p.drzY = 0; this.bol = 1; this.pos = null; if (r && r.profil) this.h.profil(r.profil);
    { const t = nah(HLAS.von); this.povedz(t); toast(`<b>Dozorca:</b> ${t}`, 'bad'); } toast(`Hliadka ťa chytila a vyviedla pred stanicu.${r && r.eur ? ` Pokuta <b>${suma(r.eur)}</b>.` : ''} ${this.kluc ? 'Kľúč ti ostal vo vrecku, skús to znova.' : 'Skús to znova.'}`, 'bad'); this.ja = { x: p.x, z: p.z }; this.panel(this.ja);
  }
  /** polícia drezinu dobehla: misia sa končí bez odmeny. eur = pokuta, keď ju už strhol server (druhý z dvojice) */
  async nezdar(preco, eur) {
    if (this.konc) return; this.konc = 1; this.h.S.v = 0; this.h.snd.beep(300, 0.4); let r = null; if (eur === undefined) try { r = await this.h.api({ akcia: 'drezchyt', zle: preco }); } catch (e) { /* pokuta sa bez spojenia nestrhne */ } else r = { eur }; if (!this.on) return; const V = VETVY[this.povodna].n, preh = this.preh, v = this.vedie; this.konc = 0; this.uprac(); if (r && r.profil) this.h.profil(r.profil); const K = this.h.karta(), t = preco === 'oproti' ? `Na trati smerom na ${V} už čakala druhá hliadka. Polícia vedela, že výhybka vedie tam.` : preco === 'chytil' ? 'Hliadka ťa dobehla pri drezine.' : preh ? 'Policajný vozík ťa dobehol skôr, než si sa mu stratil z dohľadu.' : 'Policajný vozík ťa dobehol skôr, než si prehodil výhybku.';
    K.innerHTML = `<h2>Polícia drezinu dobehla</h2><p>${t} Drezina ide späť do Vrútok a misia sa nepodarila.</p>${r && r.eur ? `<div class="odm"><b>−${suma(r.eur)}</b></div>` : ''}<p class="nova">Rada: ${preh ? 'pumpuj v rytme, drezina potom ide rýchlejšie.' : 'pred výhybkou za stanicou zastav, prehoď ju a uteč iným smerom, než ide polícia.'}</p><div class="row">${v ? '<button class="main" data-d="znova">Skúsiť znova</button>' : ''}<button${v ? '' : ' class="main"'} data-d="menu">Do menu</button></div>`; K.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { K.parentNode.hidden = true; this.h.koniec(); if (b.dataset.d === 'znova') setTimeout(() => this.start(), 400); }; });
  }
  async hotovo(hot) {
    if (this.konc) return; this.konc = 1; this.h.volby.ukaz('drezina', null); this.h.snd.beep(990, 0.25); let r = hot || null, ch = ''; for (let i = 0; i < 4 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 2500)); try { r = await this.h.api({ akcia: 'drezutek' }); } catch (e) { ch = e.message; } } this.konc = 0; if (!this.on) return; const kam = VETVY[1 - this.povodna].n, bola = this.povodna; this.uprac(); this.h.radio('Traťmajster', 'Drezina je zachránená! Ďakujem ti. Na Orave mám pre ňu prácu, ale na páku treba dvoch, tak si nájdi parťáka.');
    const K = this.h.karta(), e = this.h.esc; if (r) this.h.hotovo(r); K.innerHTML = r ? `<h2>Drezina je preč</h2><p>${r.nic ? 'Drezina je zachránená, ale na odmenu bolo treba aspoň raz pomôcť: zabaviť strážnika, nájsť kľúč alebo prehodiť výhybku.' : `Polícia hľadá drezinu na trati smerom na ${VETVY[bola].n}, ty si ušiel na ${kam}. Do šrotu ráno pôjde len prázdny vozík.`}</p><div class="odm"><b>${r.eur ? '+' + suma(r.eur) : (r.nic ? 'Bez odmeny' : 'Dnes už bez odmeny')}</b>${r.xp ? `<b>+${r.xp} XP</b>` : ''}</div><p class="nova">${r.prvy ? 'Odomkli sa tri misie na Orave pre dvoch. ' : ''}Prvá je Balík pre Párnicu zo stanice Kraľovany. Parťáka pozveš na mape hráčov, stačí, že drezinu zachránil jeden z vás.</p><div class="row"><button class="main" data-d="menu">Do menu</button><button data-d="ost">Ešte sa previezť</button></div>` : `<h2>Drezina je preč</h2><p>Odmenu sa nepodarilo pripísať: ${e(ch)}</p><div class="row"><button class="main" data-d="menu">Do menu</button></div>`; K.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { K.parentNode.hidden = true; if (b.dataset.d === 'menu') this.h.koniec(); }; });
  }

  // ---------------------------------------------------------------- kreslenie
  kresli(dt, T) {
    const { ces, touch } = this.h, O = this.h.cam.position; if (this.zk) { const d = Math.hypot(O.x - this.zk.position.x, O.z - this.zk.position.z), s = Math.max(0, 1 - d / 32) * (1.5 + Math.sin(T * 3) * 0.3); this.zk.visible = s > 0.02 && !this.kluc; if (this.zk.visible) this.zk.scale.setScalar(s); } /* kľúč sa zaleskne až zblízka */
    const dal = touch ? 80 : 170; let n = -1; for (let i = 0; i < this.C.length; i++) { const k = (this.kn = ((this.kn || 0) + 1) % this.C.length), s = this.S.L[k]; if (Math.hypot(s.x - O.x, s.z - O.z) < dal) { n = k; break; } }
    this.S.L.forEach((s, i) => { const c = this.C[i], g = c.g, bl = Math.hypot(s.x - O.x, s.z - O.z) < dal && s.y !== -99; if (g.visible !== bl) { g.visible = bl; c.luc.visible = bl; if (!bl) c.bat.krok(c, null, 0, 0); } c.x = s.x; c.z = s.z; c.a = s.a; if (!bl) return; c.y += (ces.zem(s.x, s.z, c.y) - c.y) * Math.min(1, dt * 9); c.w += ((s.v ? 1 : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * s.v * 3.4; c.akt = 'volny'; s.y = c.y; c.kresli(g, c.x, c.y, c.z, c.a, 'volny', T); c.bat.krok(c, null, 0, 1); });
    if (n >= 0) this.luc(this.S.L[n], this.C[n]); if (this.stoj) this.stoj.krok(dt, this.preh ? 1 - this.povodna : this.povodna); this.vozik(dt); if (this.vl) this.vl.kresli(dt, T); this.postava(dt, T);
  }
  /** policajný motorový vozík */
  vozik(dt) { const N = this.NA; if (N.st < 2) return; if (!this.muv) this.muv = this.h.vozik(); this.muv.krok(this.T.poloha(N.u, N.vetva), N.v, dt); }
  /** postava druhého hráča */
  postava(dt, T) {
    const q = this.par; if (!q || !q.ja) return; const { ces, scene } = this.h; q.t += dt; let c = this.dr; if (!c) { const i = 2 % OBLEK.length; c = this.dr = new Clen({ scene, ces }, HV, { plet: PLET[i], vlasy: VLASY[i], ...NENAPADNY }, { doplnky: ruksak }); c.kr = 0; c.x = q.x; c.z = q.z; c.y = this.y0; }
    const naD = q.ja[2] === -9; if (naD) { const G = this.h.telo(); G.localToWorld(v3.set(0, 0.98, 0.95)); c.x = q.x = v3.x; c.z = q.z = v3.z; c.y = v3.y; c.a = G.rotation.y; c.w = 0; } else { const dx = q.ja[0] - q.x, dz = q.ja[1] - q.z, l = Math.hypot(dx, dz), k = l > 30 ? 1 : Math.min(1, dt * 1.7), v = Math.min(5, l * 1.7); q.x += dx * k; q.z += dz * k; c.x = q.x; c.z = q.z; if (v > 0.3) this.S.otoc(c, Math.atan2(-dx, -dz), dt * 8); else this.S.otoc(c, q.ja[2], dt * 4); c.y += ((ces.zem(q.x, q.z, c.y) ?? c.y) - c.y) * Math.min(1, dt * 9); c.w += ((v > 0.3 ? Math.min(1.5, v / 1.6) : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * v * 3; } q.y = c.y; c.g.visible = true; c.kresli(c.g, c.x, c.y, c.z, c.a, 'volny', T);
  }
  /** svetlo baterky na zemi ukazuje, kam policajt vidí; končí sa na stene alebo za vozňom */
  luc(s, c, O = this.S.k) {
    const { ces } = this.h, P = c.luc.geometry.attributes.position, F = c.luc.geometry.attributes.color, f = FARBY[s.st === 'nahana' ? 2 : s.st === 'hliadka' && s.pod < 0.25 ? 0 : 1]; let k = 0;
    for (let i = 0; i <= UH; i++) { const a = s.a + (i / UH - 0.5) * 2 * O.uhol, sx = -Math.sin(a), sz = -Math.cos(a), kr = Math.abs(i / UH - 0.5) * 2; let D0 = O.vidi; for (let d = 1.5; d < O.vidi; d += 0.9) { const x = s.x + sx * d, z = s.z + sz * d; if (this.vKryte(x, z) || this.stena(x, z, 0.02) || this.vozidlo(x, z)) { D0 = d; break; } }
      for (let j = 0; j <= KR; j++, k++) { const d = 0.6 + (D0 - 0.6) * j / KR, x = s.x + sx * d, z = s.z + sz * d, u = (1 - 0.8 * d / O.vidi) * (1 - kr * kr) * f[3]; P.setXYZ(k, x, ces.zem(x, z, c.y) + 0.09, z); F.setXYZ(k, f[0] * u, f[1] * u, f[2] * u); } }
    P.needsUpdate = F.needsUpdate = true;
  }
}
