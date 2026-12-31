// Nočná zmena vo Vrútkach: hráč pešo zachráni drezinu, ktorú majú ráno odviezť do šrotu, a nesmie ho chytiť hliadka.
// Pravidlá hliadky sú v src/straznici.js, odmenu a pokutu určuje server (includes/drezina-misie.php). Tu je miesto, postavy, svetlá a návod.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Baterka } from './baterka.js';
import { Straznici, OBT_HLIADKY } from './straznici.js';
import { suma } from './misie.js';
import { cesta, dlzka, uhol, slovo, metre, SIPKA, natoc, Znacka, nocny, ukazNavod } from './drezina-navod.js';

/** stred a smer stanice Vrútky: os x ide popri koľajach na východ (0 až 129 je budova), os z od koľají k mestu */
export const LON = 189234281, LAT = 491152748, C = 0.86152, D = 0.50772;
/** začiatok za odstavenými vozňami, kľúč, drezina, útek je hotový OD metrov od miesta, kde stála */
export const ZAC = [-108, 21], OD = 330, HODINA = 1;
/** kde visí kľúč a kade chodí hliadka, zakaždým inak: [text, x, z, trasy]; a je pohľad v uhloch stanice (0 = k mestu od koľají preč) */
export const VAR = [
  { kde: 'na kratšej stene sivej prístavby. Je to prvá stavba pri stanici, stojí medzi tebou a hlavnou budovou', k: [-25.74, 7.5], T: [[[26, -3.4, 4, 'z'], [104, -3.4, 4, 'v']], [[146, 6, 4, 'z'], [172, 3, 5, 'v'], [172, 11, 2, 'j']], [[20, 17.5, 3, 'z'], [112, 17.5, 3, 'v']]] },
  { kde: 'na stene hlavnej staničnej budovy od mesta. Prejdi popri sivej prístavbe, kľúč je kúsok za ňou', k: [22, 12.75], T: [[[118, -3.4, 4, 'v'], [16, -3.4, 5, 'z']], [[170, 4, 5, 'v'], [144, 8, 4, 'z']], [[96, 17.5, 4, 'j'], [44, 17.5, 3, 'z']]] },
  { kde: 'na kratšej stene sivej prístavby. Je to prvá stavba pri stanici, stojí medzi tebou a hlavnou budovou', k: [-25.7, 4], T: [[[60, -3.4, 5, 's'], [8, -3.4, 4, 'z'], [112, -3.4, 3, 'v']], [[150, 9, 4, 'j'], [150, 3, 3, 'z'], [176, 3, 4, 'v']], [[118, 17.5, 4, 'z'], [12, 17.5, 3, 'z']]] },
];
/** debny a podvaly, za ktoré sa dá schovať: x, z, dĺžka popri koľaji, šírka, výška, druh */
export const KRYTY = [[-34, 12.5, 3.2, 1.3, 1.7, 0], [-14, 17, 2.6, 1.2, 1.6, 1], [40, 20.5, 2.6, 1.2, 1.6, 1], [84, 21, 3.2, 1.3, 1.7, 0], [133.5, 13.5, 2.6, 1.3, 1.7, 1], [141, 2, 3.2, 1.2, 1.7, 0], [158, 7.5, 3.2, 1.3, 1.7, 0], [164, -1.2, 2.4, 1.1, 1.5, 1]];
export const SMER = { z: [-1, 0], v: [1, 0], j: [0, 1], s: [0, -1] };
const HLAS = { stoj: ['Stoj! Polícia!', 'Stáť! Vidím ťa!'], videli: ['Je tam niekto?', 'Hej, kto je tam?'], poculi: ['Počul si to?', 'Čo to bolo?'], stratil: ['Kam zmizol?', 'Niekde tu musí byť.'], nic: ['Asi mačka.', 'Nič tu nie je, ideme ďalej.'] };
const FARBY = [[1, 0.93, 0.7, 0.2], [1, 0.62, 0.2, 0.3], [1, 0.16, 0.1, 0.36]], UH = 9, KR = 5, nah = (l) => l[Math.random() * l.length | 0], v3 = new THREE.Vector3();

export class DrezinaMisia {
  /** h = { S, net, scene, world, land, ces, peso(), volby, snd, radio(kto, text), toast, esc, zasah, policia = vzhľad tímu, noc(), api(telo), cfg(), obt() = [kľúč, násobok], postav(poloha, začiatok) = pripraví stanicu, noc, drezinu a hráča pešo, koniec() = späť do menu, karta(), hotovo(odpoveď), spr() = odstavené vozne, brzdi() } */
  constructor(h) { this.h = h; this.on = 0; this.C = []; this.va = Math.random() * VAR.length | 0; }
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
  async start() {
    if (this.on || this.bezi) return; this.bezi = 1; const { toast, esc } = this.h; try {
      await this.h.api({ akcia: 'drezzac', ...(this.h.obt()[0] ? { obt: this.h.obt()[0] } : {}) }); this.va = (this.va + 1) % VAR.length; this.V = VAR[this.va];
      await this.h.postav(() => { const k = this.kolaj(151, -5); return k && k.m < 6 ? { P: [[k.e, k.d]], e: k.e, s: k.s + k.d * 1.65, d: k.d } : null; }, () => [...this.svet(...ZAC), this.uhol([1, 0])], HODINA);
      this.priprav(); this.on = 1; this.krk = 0; this.kluc = 0; this.paka = 0; this.cas = 0; this.tP = 0; this.H0 = '';
      if (!(this.cfg && this.cfg.u)) this.navod();
      this.h.radio('Traťmajster', 'Tu traťmajster z Oravy. Vo Vrútkach stojí moja stará drezina a ráno ju majú odviezť do šrotu. Zachráň ju, prosím. Hliadka má baterky, tak choď potichu a drž sa za vozňami.');
    } catch (e) { this.uprac(); toast(esc(e.message), 'bad'); this.h.koniec(); } finally { this.bezi = 0; }
  }
  priprav() {
    this.uprac(); const { scene, ces, net } = this.h, g = (this.g = new THREE.Group()), b = new Builder(), zem = (x, z) => ces.zem(x, z, net.yNear(x, z, 60) ?? 0), y0 = net.yNear(...this.svet(60, -10), 60) ?? 0; this.y0 = y0; const os = new THREE.Matrix4().makeBasis(v3.set(C, 0, D).clone(), new THREE.Vector3(0, 1, 0), new THREE.Vector3(-D, 0, C)), M = (x, y, z) => { const [X, Z] = this.svet(x, z); return os.clone().setPosition(X, y, Z); }, box = (x, y, z, l, h, w, c) => b.geo(new THREE.BoxGeometry(l, h, w), c, M(x, y, z));
    this.K = KRYTY.filter(([x, z]) => { const [X, Z] = this.svet(x, z); return !this.h.land.vDome(X, Z, 1) && net.near(X, Z, 9) > 2.4; });
    for (const [x, z, l, w, vy, typ] of this.K) { const y = zem(...this.svet(x, z)) - 0.05; if (typ) { for (const s of [-1, 1]) for (let i = 0; i < 2; i++) box(x + s * l * 0.25, y + 0.4 + i * 0.8, z, l * 0.47, 0.76, w * 0.92, i ? 0x8a6c47 : 0x7c603f); for (const s of [-1, 0, 1]) box(x + s * l * 0.46, y + vy / 2, z, 0.07, vy, w * 0.98, 0x5d4630); } else for (let r = 0; r < Math.floor(vy / 0.24); r++) for (let i = 0; i < 4; i++) box(r % 2 ? x + (i - 1.5) * l * 0.25 : x, y + 0.12 + r * 0.24, r % 2 ? z : z + (i - 1.5) * w * 0.25, r % 2 ? 0.24 : l * 0.97, 0.21, r % 2 ? w : 0.25, [0x4a3a2c, 0x54422f, 0x413327][(i + r) % 3]); }
    const m = new THREE.Mesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = m.receiveShadow = true; g.add(m); scene.add(g);
    this.krieda(g, M, zem);
    // kľúč na háčiku: tabuľka na stene a mosadzný kľúč, nad ním jemná žiara
    const [kx, kz] = this.V.k, ky = zem(...this.svet(kx, kz)) + 1.45, q = new Builder(), Q = (x, y, z, l, h, w, c) => q.geo(new THREE.BoxGeometry(l, h, w), c, M(kx + x, ky + y, kz + z)); const boc = kx < 0; Q(boc ? 0.03 : 0, 0.05, boc ? 0 : -0.03, boc ? 0.03 : 0.34, 0.42, boc ? 0.34 : 0.03, 0x5a4330); this.mk = new THREE.Mesh(q.build(), new THREE.MeshLambertMaterial({ vertexColors: true })); const kq = new Builder(), K2 = (y, l, h, c) => kq.geo(new THREE.BoxGeometry(boc ? 0.02 : l, h, boc ? l : 0.02), c, M(kx, ky + y, kz)); K2(0.12, 0.09, 0.09, 0xd9ad3c); K2(0, 0.025, 0.2, 0xd9ad3c); K2(-0.08, 0.07, 0.03, 0xd9ad3c); this.kl = new THREE.Mesh(kq.build(), new THREE.MeshBasicMaterial({ vertexColors: true })); g.add(this.mk, this.kl); this.kp = this.svet(kx + (boc ? -0.9 : 0), kz + (boc ? 0 : 0.9)); const [KX, KZ] = this.svet(kx, kz);
    const T = 32, d = new Uint8Array(T * T * 4); for (let i = 0; i < T * T; i++) { const r = Math.hypot(i % T - 15.5, (i / T | 0) - 15.5) / 15.5, k = Math.max(0, 1 - r) ** 2 * 255; d.set([k, k * 0.82, k * 0.4, 255], i * 4); } const t = new THREE.DataTexture(d, T, T); t.needsUpdate = true; t.magFilter = THREE.LinearFilter; const zm = new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false }); this.zk = new THREE.Sprite(zm); this.zk.position.set(KX, ky, KZ); g.add(this.zk);
    // hliadka
    const [ob] = this.h.obt(), O = OBT_HLIADKY[ob] || OBT_HLIADKY.normalna; this.S = new Straznici({ obt: O, trasy: this.V.T.map((R) => R.map(([x, z, t, s]) => { const [X, Z] = this.svet(x, z); return { x: X, z: Z, t, a: this.uhol(SMER[s]) }; })), zakryte: (...a) => this.zakryte(...a), volne: (x, z) => !this.vKryte(x, z, 0.35) && !this.stena(x, z, 0.35) && !this.vozidlo(x, z, 0.4) });
    this.C = this.S.L.map(() => { const c = this.h.zasah.uniforma(this.h.policia, {}); this.h.zasah.L.splice(this.h.zasah.L.indexOf(c), 1); c.g.visible = true; c.y = y0; c.bat = new Baterka(scene, ces); const n = (UH + 1) * (KR + 1), G = new THREE.BufferGeometry(), I = []; for (let i = 0; i < UH; i++) for (let j = 0; j < KR; j++) { const a = i * (KR + 1) + j; I.push(a, a + KR + 1, a + 1, a + 1, a + KR + 1, a + KR + 2); } G.setIndex(I); G.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); G.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); c.luc = new THREE.Mesh(G, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); c.luc.frustumCulled = false; c.luc.renderOrder = 3; g.add(c.luc); return c; });
  }
  uprac() { if (this.zn) { this.zn.zmaz(); this.zn = null; } this.nav = null; for (const c of this.C) { c.bat.zahod(); c.zahod(); } this.C = []; if (this.g) { this.h.scene.remove(this.g); this.g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) { if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); this.g = null; } this.on = 0; this.K = []; if (this.h.volby.je('drezina')) this.h.volby.ukaz('drezina', null); }
  /** hráč misiu skončil sám */
  zrus() { this.uprac(); this.h.koniec(); }
  /** misia od začiatku (src/restart.js) */
  async odznova() { if (this.bezi) return; if (this.on) this.zrus(); await new Promise((q) => setTimeout(q, 300)); return this.start(); }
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
    if (!this.on) return; const { S } = this.h, p = this.h.peso(); if (!S.run || S.online || S.sleduj || S.havaria) return this.zrus(); if (!(dt > 0)) return; this.cas += dt; if ((this.tV = (this.tV || 0) - dt) <= 0) { this.tV = 0.5; const x = p.x, z = p.z; if (!p.on) { p.x = this.h.loko.x; p.z = this.h.loko.z; } this.voz = p.vozidla(70); p.x = x; p.z = z; }
    if (this.konc || this.citaNavod()) return this.kresli(dt, T);
    // na drezinu sa dá dostať len pri nej a s kľúčom
    const L = this.h.loko; if (p.on) { this.pos = [p.x, p.z, p.y, this.h.look.yaw]; this.bol = 1; } else if (this.bol) { const d = this.pos ? Math.hypot(this.pos[0] - L.x, this.pos[1] - L.z) : 0; this.bol = 0; if (!this.kluc || d > 5) { p.obnov(...this.pos); p.drzY = 0; this.bol = 1; this.h.toast(d > 5 ? 'Drezina je ďaleko, musíš k nej prísť pešo.' : 'Drezina je zamknutá, najprv vezmi kľúč.', 'bad'); } else { if (this.krk !== 3) { this.krk = 3; this.odk = [L.x, L.z]; this.h.toast('Si na drezine. Hliadka je stále nablízku.'); } } }
    const naD = !p.on; if (naD && this.paka < 2) { S.power = 0; S.tract = 0; S.brake = 10; S.v = 0; if (S.sit < 0) { S.sit = S.flip > 0 ? 0 : 1; } }
    const h = naD ? { x: L.x, z: L.z, y: L.y, ide: Math.abs(S.v) > 0.2, bezi: Math.abs(S.v) > 4.2 } : { x: p.x, z: p.z, y: p.y, ide: this.ox !== undefined && Math.hypot(p.x - this.ox, p.z - this.oz) / dt > 0.4, bezi: this.ox !== undefined && Math.hypot(p.x - this.ox, p.z - this.oz) / dt > 2.8 }; this.ox = h.x; this.oz = h.z;
    if (this.cas > 2 && this.S.krok(Math.min(dt, 0.1), h) === 'chyteny') return void this.chyteny(); if (this.S.nova) this.zakric(...this.S.nova);
    if (this.krk === 0 && Math.hypot(p.x - this.kp[0], p.z - this.kp[1]) < 26) this.krk = 1; if (naD && this.paka === 2 && Math.hypot(L.x - this.odk[0], L.z - this.odk[1]) > OD) return void this.hotovo();
    this.kresli(dt, T); if ((this.tP -= dt) <= 0) { this.tP = 0.15; this.panel(h); }
  }
  zakric(s, co) { const t = nah(HLAS[co]); if (co === 'stoj') { this.h.snd.beep(520, 0.12); this.h.toast(`<b>${t}</b> Utekaj z dohľadu, za vozne alebo za roh.`, 'bad'); } else if (performance.now() - (this.tH || 0) > 6000) { this.tH = performance.now(); this.h.toast(`<b>Policajt:</b> ${t}`); } }
  panel(h) {
    const p = this.h.peso(), { volby } = this.h, st = this.S.stav, pd = Math.round(this.S.podozrenie * 20) * 5, K = [], priK = !this.kluc && Math.hypot(h.x - this.kp[0], h.z - this.kp[1]) < 2.4, L = this.h.loko, d = Math.hypot(h.x - L.x, h.z - L.z); let t, n;
    if (this.krk === 3 && p.on) { n = 4; t = Math.abs(this.h.S.v) > 0.3 ? 'Vypadol si z dreziny. Už brzdí, bež za ňou.' : d < 3.4 ? 'Drezina ťa čaká. Stlač Nastúpiť na drezinu.' : 'Drezina ťa čaká, dobehni k nej.'; if (d < 3.4 && Math.abs(this.h.S.v) < 0.05) K.push(['Nastúpiť na drezinu', () => p.spat('')]); } else if (this.krk === 3) { n = 4; if (this.paka === 0) { t = 'Si na drezine. Stlač Odomknúť páku a počkaj, kým sa odomkne.'; K.push(['Odomknúť páku', () => this.pracuj('Odomykám', 1.6, () => { this.paka = 1; })]); } else if (this.paka === 1) { t = 'Páka je odomknutá. Teraz stlač Odložiť klin, inak sa koleso nepohne.'; K.push(['Odložiť klin', () => this.pracuj('Odkladám klin', 1.8, () => { this.paka = 2; this.h.brzdi(); })]); } else t = `Pumpuj ${this.h.touch ? 'tlačidlom Zaber' : 'klávesom W'} a odíď zo stanice. Zaberaj, keď je značka v žltom poli. Zo začiatku choď pomaly, rýchla drezina hrkoce a hliadka ju počuje.`; } else if (this.kluc) { n = 3; t = d < 3.4 ? 'Si pri drezine. Stlač Nastúpiť na drezinu.' : d < 32 ? 'Drezina je blízko, stojí na slepej koľaji pri nástupišti. Pozri, kam svietia baterky, a prejdi k nej krokom.' : 'Kľúč máš, choď k drezine. Prejdi popri celej budove po strane od mesta a za jej koncom zaboč ku koľajam. Choď krokom a vyhni sa baterkám.'; if (d < 3.4) K.push(['Nastúpiť na drezinu', () => p.spat('')]); } else { n = this.krk ? 2 : 1; t = priK ? 'Kľúč visí pred tebou. Stlač Vziať kľúč.' : `Choď po kľúč od dreziny. Visí ${this.V.kde}. ${this.krk ? 'Podíď až k nemu.' : `Choď krokom${this.h.touch ? '' : ' (W)'}, beh je počuť. Pred baterkou sa schovaj za debny.`}`; if (priK) K.push(['Vziať kľúč', () => { if (this.kluc) return; this.kluc = 1; this.krk = 2; this.kl.visible = this.zk.visible = false; this.h.snd.beep(990, 0.12); this.h.toast('Kľúč je v tvojom vrecku.'); this.tP = 0; }]); }
    if (this.praca) { t = this.praca.t + '…'; K.length = 0; } else K.push(['Návod', () => this.navod(), 1]);
    const S = { pokoj: ['', 'Hliadka o tebe nevie'], pozor: ['poz', 'Hliadka spozornela'], hlada: ['poz', 'Hliadka ťa hľadá'], nahana: ['zle', 'Hliadka ťa naháňa, utekaj!'] }[st]; volby.ukaz('drezina', { nadpis: 'Nočná zmena', pod: `krok ${n} zo 4`, text: `<b>Teraz:</b> ${t}${this.praca ? '' : SIPKA}<span class="dr-p ${S[0]}"><i style="width:${st === 'nahana' ? 100 : pd}%"></i></span><small>${S[1]}</small>`, volby: K.map(([a, f, v]) => ({ t: a, main: !v, f })) }); this.vedenie();
  }
  /** kam má hráč teraz ísť: miesto vo svete, nápis, cesta a zostávajúce metre */
  ciel() {
    if (!this.on) return null; const p = this.h.peso(), L = this.h.loko, w = (C) => C.map((q) => this.svet(...q)); if (!p.on) { if (this.paka < 2) return null; const { net, I } = this.h, z = Math.max(0, OD - Math.hypot(L.x - this.odk[0], L.z - this.odk[1])), q = (I.path || []).find((e) => z >= e.d0 && z < e.d0 + e.len), a = q ? net.at(q.e, q.from + q.sign * (z - q.d0), {}) : null; return { x: a ? a.x : L.x - Math.sin(this.h.S.yaw) * z, z: a ? a.z : L.z - Math.cos(this.h.S.yaw) * z, y: L.y, n: 'ODÍĎ SEM', m: z }; }
    const ja = this.miestne(p.x, p.z), c = this.kluc ? this.miestne(L.x, L.z) : this.miestne(...this.kp), C = cesta(ja, c), W = w(C); return { x: this.kluc ? L.x : this.kp[0], z: this.kluc ? L.z : this.kp[1], y: this.kluc ? L.y : this.y0, n: this.kluc ? 'DREZINA' : 'KĽÚČ', m: dlzka(ja, C), cesta: W, dalej: W[0] };
  }
  /** šípka v paneli: smer k najbližšiemu miestu na ceste podľa toho, kam sa hráč pozerá */
  vedenie() {
    const E = this.h.volby; if (E.kto !== 'drezina') return; const c = this.ciel(), p = this.h.peso(), L = this.h.loko; if (!c) { const s = E.el.querySelector('.dr-s'); if (s) s.style.display = 'none'; return; } const [x, z] = c.dalej || [c.x, c.z], u = p.on ? uhol(p.x, p.z, this.h.look.yaw, x, z) : 0;
    natoc(E.el, u, p.on ? `${metre(c.m)}, ${slovo(u)}` : `ešte ${metre(c.m)}`);
  }
  /** karta s návodom; kým je otvorená, hliadka aj hráč stoja */
  navod() { const K = this.h.karta(), p = this.h.peso(), c = this.cfg; this.nav = p.on ? [p.x, p.z] : [0, 0]; ukazNavod(K, 'Ako ukradnúť drezinu', nocny(this.V.kde, this.h.touch, (c && c.pokuta) || 500)); this.navK = K.parentNode; }
  citaNavod() { if (!this.nav) return false; if (this.navK.hidden) { this.nav = null; return false; } const p = this.h.peso(); if (p.on) { p.x = this.nav[0]; p.z = this.nav[1]; } this.h.S.v = 0; return true; }
  pracuj(t, cas, f) { if (this.praca) return; this.praca = { t }; this.tP = 0; this.h.snd.beep(700, 0.05); setTimeout(() => { this.praca = null; if (!this.on || this.konc || this.krk !== 3) return; this.h.snd.beep(880, 0.08); f(); this.tP = 0; }, cas * 1000); }
  async chyteny() {
    this.konc = 1; const { toast, S } = this.h, p = this.h.peso(); this.h.snd.beep(300, 0.4); S.v = 0; let r = null; try { r = await this.h.api({ akcia: 'drezchyt' }); } catch (e) { /* pokuta sa bez spojenia nestrhne */ } if (!this.on) return; this.konc = 0; if (this.krk === 3) this.h.znova(); this.paka = 0; this.praca = null; this.krk = this.kluc ? 2 : 0; this.S.znova(); this.cas = 0; this.ox = undefined; p.obnov(...((q) => [q[0], q[1], this.h.ces.zem(q[0], q[1], this.y0), this.uhol([0.2, -1])])(this.svet(-30, 27))); p.drzY = 0; this.bol = 1; if (r && r.profil) this.h.profil(r.profil);
    toast(`Hliadka ťa chytila a vyviedla pred stanicu.${r && r.eur ? ` Pokuta <b>${suma(r.eur)}</b>.` : ''} ${this.kluc ? 'Kľúč ti ostal vo vrecku, skús to znova.' : 'Skús to znova.'}`, 'bad'); this.panel({ x: p.x, z: p.z });
  }
  async hotovo() {
    this.konc = 1; this.h.volby.ukaz('drezina', null); this.h.snd.beep(990, 0.25); let r = null, ch = ''; for (let i = 0; i < 4 && !r; i++) { if (i) await new Promise((z) => setTimeout(z, 2500)); try { r = await this.h.api({ akcia: 'drezutek' }); } catch (e) { ch = e.message; } } this.konc = 0; this.uprac(); this.h.radio('Traťmajster', 'Drezina je zachránená! Ďakujem ti. Na Orave mám pre ňu prácu, ale na páku treba dvoch, tak si nájdi parťáka.');
    const K = this.h.karta(), e = this.h.esc; if (r) this.h.hotovo(r); K.innerHTML = r ? `<h2>Drezina je preč</h2><p>Nočná zmena vo Vrútkach je splnená a do šrotu ráno pôjde len prázdny vozík.</p><div class="odm"><b>${r.eur ? '+' + suma(r.eur) : 'Dnes už bez odmeny'}</b>${r.xp ? `<b>+${r.xp} XP</b>` : ''}</div><p class="nova">${r.prvy ? 'Odomkli sa tri misie na Orave pre dvoch. ' : ''}Prvá je Balík pre Párnicu zo stanice Kraľovany. Parťáka pozveš na mape hráčov, stačí, že drezinu zachránil jeden z vás.</p><div class="row"><button class="main" data-d="menu">Do menu</button><button data-d="ost">Ešte sa previezť</button></div>` : `<h2>Drezina je preč</h2><p>Odmenu sa nepodarilo pripísať: ${e(ch)}</p><div class="row"><button class="main" data-d="menu">Do menu</button></div>`; K.querySelectorAll('[data-d]').forEach((b) => { b.onclick = () => { K.parentNode.hidden = true; if (b.dataset.d === 'menu') this.h.koniec(); }; });
  }

  // ---------------------------------------------------------------- kreslenie
  kresli(dt, T) {
    const { ces } = this.h; if (this.zk) { const s = 0.7 + Math.sin(T * 3) * 0.12; this.zk.scale.setScalar(s); }
    { const c = this.ciel(), Z = (this.zn = this.zn || new Znacka(this.h.scene)); if (c && !this.konc) Z.ukaz(c.n, c.x, ces.zem(c.x, c.z, c.y) + (this.kluc ? 2.3 : 2.1), c.z, T); else Z.skry(); }
    this.S.L.forEach((s, i) => { const c = this.C[i], g = c.g; c.x = s.x; c.z = s.z; c.a = s.a; c.y += (ces.zem(s.x, s.z, c.y) - c.y) * Math.min(1, dt * 9); c.w += ((s.v ? 1 : 0) - c.w) * Math.min(1, dt * 8); c.kr += dt * s.v * 3.4; c.akt = 'volny'; s.y = c.y; g.visible = true; c.kresli(g, c.x, c.y, c.z, c.a, 'volny', T); c.bat.krok(c, null, 0, 1); });
    const n = (this.kn = ((this.kn || 0) + 1) % this.C.length); this.luc(this.S.L[n], this.C[n]); if (this.S.L[n].st === 'nahana' || this.kp0 !== n) this.kp0 = n;
  }
  /** svetlo baterky na zemi ukazuje, kam policajt vidí; končí sa na stene alebo za vozňom */
  luc(s, c) {
    const { ces } = this.h, O = this.S.k, P = c.luc.geometry.attributes.position, F = c.luc.geometry.attributes.color, f = FARBY[s.st === 'nahana' ? 2 : s.st === 'hliadka' && s.pod < 0.25 ? 0 : 1]; let k = 0;
    for (let i = 0; i <= UH; i++) { const a = s.a + (i / UH - 0.5) * 2 * O.uhol, sx = -Math.sin(a), sz = -Math.cos(a), kr = Math.abs(i / UH - 0.5) * 2; let D0 = O.vidi; for (let d = 1.5; d < O.vidi; d += 0.9) { const x = s.x + sx * d, z = s.z + sz * d; if (this.vKryte(x, z) || this.stena(x, z, 0.02) || this.vozidlo(x, z)) { D0 = d; break; } }
      for (let j = 0; j <= KR; j++, k++) { const d = 0.6 + (D0 - 0.6) * j / KR, x = s.x + sx * d, z = s.z + sz * d, u = (1 - 0.8 * d / O.vidi) * (1 - kr * kr) * f[3]; P.setXYZ(k, x, ces.zem(x, z, c.y) + 0.09, z); F.setXYZ(k, f[0] * u, f[1] * u, f[2] * u); } }
    P.needsUpdate = F.needsUpdate = true;
  }
}
