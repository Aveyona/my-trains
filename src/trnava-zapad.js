// Misie zo strojární a zo sklárne vlákien na západe Trnavy: bielizeň na šnúrach ako heslo, dodávky bez súčiastok, drôt ťahaný za vlakom, svrbiaci špión, guľôčky na koľajniciach a rušeň ako elektráreň.
// Úlohy sa pridávajú k misiám vysielačky (src/radio-misie.js). Koľaje sú zo siete (assets/siet), miesta zastavenia v areáloch sú v src/mondi.js. Druhý hráč pri drôte a v sklárni riadi prácu cez akciu zilnav (src/zilina.js).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

/** úsek so šnúrami: koľaj, stred, polovica dĺžky, najviac km/h */
const SNURY = { e: 3565, s: 250, pol: 200, v: 20 };
/** drôt: koľaj, kde sa ťahanie končí, dĺžka, rozsah rýchlosti v km/h, ako rýchlo sa mení napätie, koľko sekúnd čaká vodič na hlásenie */
export const DROT = { e: 3571, s: 292, dl: 150, min: 3, max: 6, k: 2.2, ticho: 12 };
/** sklárňa: koľaj a miesto pri kábli, tolerancia, stupne otáčok, teploty pecí v °C, trvanie v sekundách */
export const PECE = { e: 3578, s: 120, tol: 25, max: 6, chce: [1, 3, 5], zac: [720, 700, 680], ciel: 1100, zle: 500, plus: 17, minus: 2.6, ticho: 20 };
/** guľôčky na koľajniciach: priľnavosť, dĺžka v metroch, koľko sekúnd sa smú kolesá šmýkať */
export const GULOCKY = { f: 0.42, dl: 1200, s: 10 };
/** priľnavosť koľaje počas misie Milión guľôčok, číta ju src/pristroje.js */
export const klzko = { f: 1, t: -1e9 };
export const klzkost = () => (performance.now() - klzko.t < 1500 ? klzko.f : 1);
const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), nah = (n) => Math.random() * n | 0, mies = (L) => { const M = [...L]; for (let i = M.length - 1; i > 0; i--) { const j = nah(i + 1); [M[i], M[j]] = [M[j], M[i]]; } return M; };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');

// ------------------------------------------------------------ dvojica hráčov: číslo pre druhého hráča a jeho hlásenia
const NAV = { n: 0, t: -1e9 }, DV = { spol: null };
export const nastavZapad = (spol) => { DV.spol = spol; };
const druhy = () => { const s = DV.spol, d = s && s.d; return d && d.vediem && d.rola === 'vozmajster' && s.druhy() ? d : null; };
const posliNav = (n) => { NAV.n = n; NAV.t = performance.now(); };
/** číslo pre druhého hráča, posiela sa s polohou vlaku: napätie drôtu 100 až 200, alebo tri pece po jednej číslici */
export const zapadVon = (m) => (m && (m.vl === 'hkov3' || m.vl === 'hskl3') && performance.now() - NAV.t < 1500 ? { nav: NAV.n } : {});
const RADA = [, 'Pridaj', 'Drž rýchlosť', 'Uber', 'Stoj!'];
/** panel druhého hráča; false = teraz nemá čo riadiť */
export function zapadPanel(K, d) {
  const { spol, volby, S } = K.h, q = d.rola === 'vozmajster' && !d.vediem && S.sleduj === d.s && spol.druhy(), n = q && q.d && q.d.nav, co = q && q.d && q.d.misia; if (!n || (co !== 'Drôt za rušňom' && co !== 'Mráz 1979')) return false;
  const posli = (h) => () => { if (K.zpT && performance.now() - K.zpT < 1200) return; K.zpT = performance.now(); K.zpH = h; spol.volaj({ akcia: 'zilnav', h }); K.t = 1; K.krok(0); };
  if (co === 'Drôt za rušňom') {
    const t = n - 100, r = t < 30 ? 1 : t < 65 ? 2 : t < 88 ? 3 : 4;
    volby.ukaz('karci', { nadpis: 'Pri bubne s drôtom', pod: `napätie ${t} %`, text: `<b>Teraz:</b> ${t < 30 ? 'Drôt je voľný a zamotáva sa, nech vodič pridá.' : t < 65 ? 'Drôt ide pekne, nech drží rýchlosť.' : 'Drôt je napnutý, nech vodič uberie, inak praskne.'} Vodič drôt nevidí, hlás mu to.${K.zpH ? ` Naposledy: ${RADA[K.zpH]}` : ''}`, volby: [1, 2, 3, 4].map((h) => ({ t: RADA[h], main: h === r, f: posli(h) })) }); return true;
  }
  const T = [n / 100 | 0, (n / 10 | 0) % 10, n % 10], naj = T.indexOf(Math.min(...T));
  volby.ukaz('karci', { nadpis: 'Rozvádzač v sklárni', pod: `prúd má ${K.zpH && K.zpH < 4 ? K.zpH + '. pec' : '1. pec'}`, text: `<b>Teraz:</b> Prepni prúd do pece, ktorá je najchladnejšia. ${T.map((x, i) => `${i + 1}. pec asi ${400 + x * 100} °C`).join(', ')}. Pod 500 °C sklo stuhne. Vodič musí po každom prepnutí zmeniť otáčky.`, volby: T.map((x, i) => ({ t: `${i + 1}. pec`, main: i === naj, f: posli(i + 1) })) }); return true;
}

// ------------------------------------------------------------ heslo na šnúrach
/** [čo visí, farba, koľko kusov, program práčky, ako to vyzerá] */
const PRADLO = [['červená ponožka', 0xc0271f, 1, 30, 'ponozka'], ['dve košele', 0xe9eef0, 2, 60, 'kosela'], ['modrá zástera', 0x2c57a0, 1, 90, 'zastera']];
const NAVOD = 'Ponožka je 30, košele 60, zástera 90.';
/** [odosielateľ, stopa v správe, ako ho opíše sklad] */
const LUDIA = [['Majster z lakovne', 'Na papieri je odtlačok palca od modrej farby.', 'Strieka skrine práčok a ruky má vždy od farby'], ['Vrátnik', 'Správa je napísaná na rube priepustky.', 'Celý deň vypisuje priepustky na bráne'], ['Kuchárka z jedálne', 'Papier vonia po cesnakovej polievke.', 'Varí obedy pre celý závod']];
function kus(b, druh, u, y, z, f, a) { // kus bielizne visí kolmo na koľaj, aby ho bolo vidno z kabíny
  const q = (du, dy, w, h) => b.box(u[0] + a[0] * du, y + dy, z + a[1] * du, w, h, 0.03, f, Math.atan2(-a[1], a[0]));
  if (druh === 'ponozka') { q(0, -0.35, 0.3, 0.7); q(0.16, -0.62, 0.36, 0.2); } else if (druh === 'kosela') { q(0, -0.42, 0.6, 0.84); q(-0.42, -0.2, 0.3, 0.3); q(0.42, -0.2, 0.3, 0.3); } else { q(0, -0.5, 0.75, 0.95); q(0, -0.06, 0.3, 0.12); }
}

// ------------------------------------------------------------ dodávky: [príznak, správna súčiastka, zlá]
const DIELY = [
  ['Otočíš kľúčom a je úplné ticho, ani svetlá nesvietia.', 'Batéria', 'Stierač', 'Svieti, bliká a dokonca hrá rádio.'],
  ['Motor beží, ale na zemi pod chladičom je mláka.', 'Hadica', 'Húkačka', 'Mláka schne a motor nehreje.'],
  ['Vodič šliape na brzdu a pedál padá až na podlahu.', 'Brzdová kvapalina', 'Zapaľovač', 'Pedál je tvrdý a brzda drží.'],
  ['Štartér točí, motor kašle, no nechytí. Cítiť benzín.', 'Sviečky', 'Kľučka', 'Chytil na prvý raz a len trochu dymí.'],
  ['Všetko ide, len volant sa točí a kolesá nie.', 'Čap riadenia', 'Popolník', 'Volant a kolesá sa konečne dohodli.'],
];
// ------------------------------------------------------------ svrbiaci špión: [ako sa preobliekol, dvojník, čo na dvojníkovi nesedí]
const PODOBY = [['pekár s bielou čiapkou, škrabe sa na oboch rukách', 'pekár s bielou čiapkou, poštípal ho komár do nosa'], ['maliar v bielom plášti, škrabe sa na oboch rukách', 'maliar v bielom plášti, škrabe farbu z rebríka'], ['hudobník s puzdrom, škrabe sa na oboch rukách', 'hudobník s puzdrom, poštípal ho komár do ucha']];

export function pridajZapad(P) {
  const kP = P.kPrameni, MIESTA = { kovbiel: SNURY, kovdrot: DROT, skltok: PECE };
  P.kPrameni = function (k) {
    const M = MIESTA[k]; if (!M) return kP.call(this, k); const { net, trat } = this.h, c = net.edges[M.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 1800)) { const d = (M.s - q.from) * q.sign; if (q.e === M.e && d >= 0 && d <= q.len + 0.01) return { e: M.e, s: M.s, sm: q.sign, d: q.d0 + d }; } return null;
  };
  const miesto = function (k, min) { const L = this.kPrameni(k); if (!L || L.d < min) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s) }; };
  // ------------------------------------------------------------ Bielizeň na šnúre
  P.z_kovbiel = function () { const L = miesto.call(this, 'kovbiel', SNURY.pol - 80); if (!L) return null; this.heslo = mies([0, 1, 2]); return { ...L, h: this.heslo, lim: SNURY.v, t: `Popri vlečke visí na troch šnúrach bielizeň. Choď najviac ${SNURY.v} km/h a zapamätaj si, čo visí na prvej, druhej a tretej šnúre. Je to heslo.` }; };
  P.s_kovbiel = function (s) {
    const { net, ces, scene } = this.h, G = (s.G = new THREE.Group()), b = new Builder(), E = net.edges[s.e];
    s.h.forEach((p, i) => {
      const [, farba, n, , druh] = PRADLO[p]; for (let k = 0; k < 10; k++) {
        const q = s.s + s.sm * ((i - 1) * SNURY.pol * 0.7 + k * 5); if (q < 5 || q > E.len - 5) continue; const a = net.at(s.e, q, {}), tx = a.tx * s.sm, tz = a.tz * s.sm, stred = 6.4;
        const V = [1, -1].map((z) => ({ z, x: a.x - tz * stred * z, zz: a.z + tx * stred * z })).filter((o) => { const f = this.h.world.blocked(o.x, o.zz, 3); return net.near(o.x, o.zz, 14, s.e) > 4.5 && !(f && f(o.x, o.zz, 2.4)); }); if (!V.length) continue;
        const o = V[0], y = ces.zem(o.x, o.zz, net.y(s.e, q)), nx = -tz * o.z, nz = tx * o.z; for (const e of [-1, 1]) b.rod([o.x + nx * 2 * e, y - 0.3, o.zz + nz * 2 * e], [o.x + nx * 2 * e, y + 2.6, o.zz + nz * 2 * e], 0.05, 0x7a5b3c, 8);
        b.rod([o.x - nx * 2, y + 2.5, o.zz - nz * 2], [o.x + nx * 2, y + 2.5, o.zz + nz * 2], 0.012, 0xd8d4c8, 5); for (let j = 0; j < n; j++) { const du = n > 1 ? (j - 0.5) * 1.6 : 0; kus(b, druh, [o.x + nx * du], y + 2.48, o.zz + nz * du, farba, [nx, nz]); } break;
      }
    });
    const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); scene.add(G);
  };
  P.k_kovbiel = function (s, dt, v, d) {
    const z = d - SNURY.pol, L = this.h.dlzka(), k = d + SNURY.pol + L /* vozne idú prvé, šnúry vidí rušňovodič až s rušňom */; if (z > 0) { s.txt = `Prvá šnúra je o ${kde(z)}. Spomaľ na ${SNURY.v} km/h.`; return; } s.bezD = 1; s.pod = Math.min(1, -z / (2 * SNURY.pol + L));
    if (this.rychlo(s, dt, SNURY.v, `Išiel si rýchlejšie ako ${SNURY.v} km/h a bielizeň sa ti zliala do jednej šmuhy. V cieli budeš hádať.`)) return;
    s.txt = v * 3.6 > SNURY.v + 3 ? `Spomaľ na ${SNURY.v} km/h!` : `Pozeraj sa vedľa trate a zapamätaj si poradie. Ešte ${kde(k)}.`; if (k <= 0) { s.pod = undefined; this.hotovo(true, 'Poradie máš v hlave. Nikomu ho nehovor, bude sa hodiť v cieli.'); }
  };
  P.z_kovkruh = function () { const nova = !this.heslo; if (nova) this.heslo = mies([0, 1, 2]); return { h: this.heslo, t: `Pripravte sa, treba otvoriť označenú práčku. Trikrát otočíš kruhom podľa bielizne na šnúrach. ${NAVOD}${nova ? ` Pripomeniem ti poradie: ${this.heslo.map((i) => PRADLO[i][0]).join(', ')}.` : ''}` }; };
  P.k_kovkruh = function (s) {
    const d = this.h.S.dist - s.D0; s.txt = `Spomeň si na poradie na šnúrach. ${NAVOD}`; if (d < 500) { s.pod = d / 500; return; } if (s.pyt) return; s.pyt = 1; s.pod = undefined; let i = 0;
    const spravne = s.h.map((q) => PRADLO[q][3]).join(', '), zle = (t) => this.hotovo(false, t), kruh = () => {
      if (i < 3) { const ok = PRADLO[s.h[i]][3], zl = PRADLO[s.h[(i + 1 + nah(2)) % 3]][3], p = Math.random() < 0.5; this.pytaj('Prekladač v Rači', `${['Prvé', 'Druhé', 'Tretie'][i]} otočenie. ${NAVOD} Na koľko?`, `${p ? ok : zl} stupňov`, `${p ? zl : ok} stupňov`, 45, (j) => (j < 0 ? zle('Kruh nikto neotočil. Práčku museli rozobrať kľúčom.') : (j === 0) !== p ? zle(`Práčka začala napúšťať vodu. Správne bolo ${spravne}. Správa je mokrá, ale dá sa prečítať.`) : (i++, kruh()))); return; }
      const a = nah(3), c = (a + 1 + nah(2)) % 3, p = Math.random() < 0.5, [kto, stopa, opis] = LUDIA[a]; this.pytaj('Prekladač v Rači', `Bubon sa otvoril! ${stopa} Kto to poslal?`, LUDIA[p ? a : c][0], LUDIA[p ? c : a][0], 45, (j) => (j < 0 ? zle('Odosielateľa zatiaľ nepoznáme.') : (j === 0) === p ? this.hotovo(true, `Áno, ${kto[0].toLowerCase() + kto.slice(1)}. ${opis}. Bielizeň už zo šnúr zmizla.`) : zle(`To nebude on. ${opis}, to sedí na niekoho iného: ${kto[0].toLowerCase() + kto.slice(1)}.`)));
    }; kruh();
  };
  // ------------------------------------------------------------ Dorobíš doma: v škatuli je málo súčiastok, každá zlá voľba jednu zoberie
  P.z_kovdiely = function () { return { L: mies(DIELY).slice(0, 4), i: 0, ok: 0, t: 'Našiel som škatuľu so súčiastkami. Je ich menej než dodávok, tak ich nesmieme pomýliť. Prečítam ti, čo ktorej je, a ty povieš, čo do nej dáme.' }; };
  P.k_kovdiely = function (s) {
    const d = this.h.S.dist - s.D0; s.txt = `Technik číta poznámky na dodávkach. Hotové ${s.i} zo ${s.L.length}.`; s.pod = s.i / s.L.length; if (s.otazka || d < 250 + s.i * 450) return; const [pr, ok, zl, po] = s.L[s.i], p = Math.random() < 0.5;
    this.pytaj('Technik', `${s.i + 4}. dodávka. ${pr} Čo do nej dáme?`, p ? ok : zl, p ? zl : ok, 35, (j) => { const dobre = j >= 0 && (j === 0) === p; if (dobre) s.ok++; s.i++; if (s.i < s.L.length) return this.h.radio('Technik', dobre ? po : `${j < 0 ? 'Nikto nič, tak som tam nedal nič' : `${zl}? No dobre, namontované`}. Nepomohlo to, píšem: dorobíš doma.`); this.hotovo(s.ok >= 3, s.ok >= 3 ? `Hotovo, opravené sú ${s.ok} zo štyroch. Škatuľa je prázdna, presne to vyšlo.` : `Opravené sú ${s.ok} zo štyroch. Na ostatné sme dali lístok: dorobíš doma.`); });
  };
  P.z_kovtrub = function () { return { kolo: 0, x: 2 + nah(2), pocet: 0, t: 'Jedna dodávka trúbi a nevieme ju vypnúť. Všimli sme si, že stíchne, keď jej niekto odpovie rovnako. Dvakrát jej odpovedz húkačkou toľkokrát, koľko zatrúbi.' }; };
  P.k_kovtrub = function (s, dt) {
    const d = this.h.S.dist - s.D0; if (!s.zneje) { s.txt = 'Počúvaj, dodávka sa o chvíľu ozve.'; if (d < 200 + s.kolo * 700) return; s.zneje = this.T; s.pocet = 0; for (let i = 0; i < s.x; i++) setTimeout(() => this.s === s && this.h.snd.beep(415, 0.22), i * 480); this.h.radio('Technik', `Zatrúbila ${s.x}-krát! Odpovedz jej ${s.x}-krát.`); return; }
    if (s.zahukal) { s.pocet++; s.tz = this.T; } s.pod = (s.kolo + Math.min(1, s.pocet / s.x)) / 2; s.txt = `Zatrúb ${s.x}-krát krátko húkačkou. Hotovo ${s.pocet} z ${s.x}.`;
    if (s.pocet > s.x) return this.hotovo(false, 'To bolo priveľa. Dodávka sa urazila a trúbi až do Leopoldova.'); if (s.pocet === s.x && this.T - s.tz > 2.5) { if (++s.kolo > 1) return this.hotovo(true, 'Stíchla. Mechanik si zapísal, že náhradný diel je rušeň.'); s.zneje = 0; s.x = s.x === 2 ? 3 : 2; this.h.radio('Technik', 'Stíchla! Počkaj, nadychuje sa znova.'); return; } if (this.T - s.zneje > 60) this.hotovo(false, 'Odpoveď neprišla. Dodávka trúbi ďalej a ostatné sa pridali.');
  };
  // ------------------------------------------------------------ Drôt za rušňom: napätie rastie s rýchlosťou, odpor bubna sa mení
  P.z_kovdrot = function () { const L = miesto.call(this, 'kovdrot', DROT.dl - 60); return L && { ...L, n: 40, od: 4.5, lim: DROT.max, t: `O ${kde(L.d - DROT.dl)} zavesíme za posledný vozeň drôt. Rušeň ho pomaly pretiahne cez dielňu, ${DROT.min} až ${DROT.max} km/h podľa hlásenia od bubna. Prirýchlo praskne, pripomaly sa zamotá.` }; };
  P.s_kovdrot = function (s) {
    const { net, ces, scene } = this.h, G = (s.G = new THREE.Group()), b = new Builder(), L = this.h.dlzka(), k = Math.max(4, Math.min(net.edges[s.e].len - 4, s.s - s.sm * (DROT.dl + L - 20))), a = net.at(s.e, k, {}), bk = [1, -1].map((z) => ({ z, v: net.near(a.x - a.tz * 5 * z, a.z + a.tx * 5 * z, 14, s.e) })).sort((p, q) => q.v - p.v)[0].z, x = a.x - a.tz * 5 * bk, z = a.z + a.tx * 5 * bk, y = ces.zem(x, z, net.y(s.e, k)), r = Math.atan2(-a.tz, a.tx);
    b.box(x, y + 0.2, z, 2.6, 0.4, 1.8, 0x5a5f63, r); for (const e of [-1, 1]) { b.box(x + a.tx * 0.9 * e, y + 1, z + a.tz * 0.9 * e, 0.16, 1.6, 0.3, 0x3f6f8c, r); b.rod([x + a.tx * 0.7 * e, y + 1.3, z + a.tz * 0.7 * e], [x + a.tx * 0.78 * e, y + 1.3, z + a.tz * 0.78 * e], 0.85, 0x8a8f92, 24); } b.rod([x - a.tx * 0.7, y + 1.3, z - a.tz * 0.7], [x + a.tx * 0.7, y + 1.3, z + a.tz * 0.7], 0.55, 0xb07a45, 20); // bubon s drôtom
    const m = new THREE.Mesh(b.build(), mat); m.castShadow = true; G.add(m); s.bub = [x, y + 1.3, z]; s.niť = new THREE.Line(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(new Float32Array(9), 3)), new THREE.LineBasicMaterial({ color: 0xc98a4e })); s.niť.frustumCulled = false; s.niť.visible = false; G.add(s.niť); scene.add(G);
  };
  P.k_kovdrot = function (s, dt, v, d) {
    const D = druhy(), kmh = v * 3.6, preslo = DROT.dl - d; if (preslo < 0) { s.txt = `Drôt sa zavesí o ${kde(-preslo)}. Spomaľ na ${DROT.max} km/h.`; if (D) s.zn = D.znav || 0; return; } s.bezD = 1; s.pod = Math.min(1, preslo / DROT.dl); s.tP = s.tP ?? this.T;
    if (!s.zm || this.T > s.zm) { s.zm = this.T + 14 + Math.random() * 10; s.od = DROT.min + 0.6 + Math.random() * (DROT.max - DROT.min - 1.2); }
    if (v < 0.05) { s.stal = (s.stal || 0) + dt; s.n += (45 - s.n) * Math.min(1, dt / 4); if (s.stal > 90) return this.hotovo(false, 'Drôt stál pridlho a vychladol. Zvyšok pretiahne traktor.'); } else s.n += ((kmh - s.od) * DROT.k - (s.n - 47) * 0.06 /* bubon sa trochu prispôsobí, znesie rozdiel asi 1,5 km/h */) * dt; s.n = Math.min(110, s.n);
    if (s.niť) { const w = this.h.vlak().voz.at(-1), p = w && w.G.position, A = s.niť.geometry.attributes.position; if (p) { const [x, y, z] = s.bub, pr = Math.max(0, 1 - s.n / 100) * 1.1; A.setXYZ(0, x, y, z); A.setXYZ(1, (x + p.x) / 2, (y + p.y + 1) / 2 - pr, (z + p.z) / 2); A.setXYZ(2, p.x, p.y + 1, p.z); A.needsUpdate = true; s.niť.visible = true; } }
    if (s.n >= 100) return this.hotovo(false, 'Prásk! Drôt sa roztrhol a odšvihol robotníkovi čiapku. Zvyšok nadpoja ručne.'); if (s.n <= 0) return this.hotovo(false, 'Drôt sa zamotal do klbka ako vlna po mačke. Rozmotávať ho budú do večera.');
    posliNav(100 + Math.max(1, Math.round(s.n))); let h = s.n < 30 ? 1 : s.n < 65 ? 2 : s.n < 88 ? 3 : 4;
    if (D && D.znav && D.znav !== s.zn) { s.zn = D.znav; s.tP = this.T; s.h = D.znav % 10; this.h.radio(D.meno, RADA[s.h]); } else if (!D || this.T - s.tP > DROT.ticho) { if (h !== s.h) { s.h = h; this.h.radio('Majster pri bubne', RADA[h]); } }
    s.txt = `${D ? D.meno : 'Majster'} hlási: ${RADA[s.h] || 'Drž rýchlosť'}. Ideš ${kmh.toFixed(1).replace('.', ',')} km/h, ešte ${Math.max(0, Math.round(d))} m drôtu.`; if (d <= 4 || (d < 14 && v < 0.05 && s.stal > 2)) this.hotovo(true, 'Drôt je celý v dielni a ani raz nepraskol. Klincovačka už hučí.');
  };
  // ------------------------------------------------------------ Špión, ktorého svrbí: spomedzi dvoch podobných treba vybrať toho, čo sa škrabe na oboch rukách
  P.z_sklopis = function () { return { q: PODOBY[nah(PODOBY.length)], t: 'V druhom vozni sa niekto prezliekol z montérok. Sklené vlákno sa však z rukávov nedá vyprášiť, bude ho svrbieť na oboch rukách. O chvíľu ti opíšeme dvoch ľudí.' }; };
  P.k_sklopis = function (s) {
    const d = this.h.S.dist - s.D0; s.txt = 'Hliadka v stanici pozerá, kto vystúpil. Pamätaj: svrbia ho obe ruky.'; if (d < 900) { s.pod = d / 900; return; } if (s.pyt) return; s.pyt = 1; s.pod = undefined; const p = Math.random() < 0.5, [a, b] = s.q;
    this.pytaj('Hliadka', `Prvý je ${p ? a : b}. Druhý je ${p ? b : a}. Koho pozveme na čaj?`, 'Prvého', 'Druhého', 45, (i) => (i < 0 ? this.hotovo(false, 'Kým sme čakali, odišli obaja. Jeden sa cestou škrabal.') : (i === 0) === p ? this.hotovo(true, 'Je to on! Tajný papier mal v rukáve a prosí len o sprchu.') : this.hotovo(false, 'Tento mal len uštipnutie od komára. Ten druhý sa zatiaľ poškrabal a zmizol v dave.')));
  };
  // ------------------------------------------------------------ Milión guľôčok: koľajnice sú klzké, pomôže piesok a malý ťah
  P.z_sklklz = function () { return GULOCKY.dl + 400 > this.h.trat.h.koniec() ? null : { t: `Guľôčky sú po celej koľaji, najbližších ${kde(GULOCKY.dl)} sa budú kolesá šmýkať. Pridávaj ťah po jednom stupni a pomôž si pieskom.` }; };
  P.k_sklklz = function (s, dt, v) {
    const d = Math.abs(this.h.S.dist - s.D0), sm = this.h.smyk ? this.h.smyk() : 0; klzko.f = GULOCKY.f; klzko.t = performance.now(); s.pod = Math.min(1, d / GULOCKY.dl); s.vela = sm > 0.4; if (s.vela) { s.zle += dt; if (s.zle > GULOCKY.s) { klzko.t = -1e9; return this.hotovo(false, 'Kolesá sa točili naprázdno a guľôčky lietali až na cestu. Pozametajú ich metlami.'); } }
    s.txt = s.vela ? 'Kolesá sa točia na guľôčkach! Uber ťah a daj piesok.' : `${v * 3.6 < 20 ? 'Rozbiehaj sa zľahka' : 'Dobre to ide'}, ešte ${kde(GULOCKY.dl - d)}. Pod kolesami to praská ako pukance.`; if (d >= GULOCKY.dl) { klzko.t = -1e9; this.hotovo(true, 'Guľôčky sú za tebou. Deti v okolí majú na desať rokov zásobu.'); }
  };
  // ------------------------------------------------------------ Mráz 1979: rušeň ako elektráreň. Druhý hráč prepína prúd medzi pecami, vodič mení otáčky
  P.z_skltok = function () { const L = miesto.call(this, 'skltok', 60); return L && { ...L, T: [...PECE.zac], pec: 0, ot: 1, t: `V sklárni nejde prúd a sklo v peciach tuhne. Zastav pri kábli o ${kde(L.d)}. Rušeň bude elektráreň: ty držíš otáčky motora, v dielni prepínajú prúd medzi pecami.` }; };
  P.k_skltok = function (s, dt, v, d) {
    const D = druhy(), { S } = this.h; if (!s.zap) { s.txt = d > PECE.tol ? `Kábel je o ${kde(d)}. Zastav pri ňom.` : 'Zastav, pripojíme kábel.'; if (d < -PECE.tol) return this.hotovo(false, 'Prešiel si za kábel, ten je krátky. Pece zohrejú dymom a hasákom.'); if (v < 0.05 && d <= PECE.tol) { s.zap = this.T; s.tP = this.T; s.zn = D ? D.znav || 0 : 0; this.h.radio('Majster pri peciach', 'Kábel je pripojený! Prúd ide do prvej pece. Nastav otáčky.'); } return; }
    s.stoji = 1; s.vys2 = 1; if (S.brake < 6) S.brake = 6; S.power = 0; s.bezD = 1; if (this.T - s.zap > 420) return this.hotovo(false, 'Sklárňa dostala prúd zo siete, no jedna pec to už nestihla. Sklo z nej vysekajú.');
    if (D && D.znav && D.znav !== s.zn) { s.zn = D.znav; const p = D.znav % 10 - 1; s.tP = this.T; if (p < 3 && p !== s.pec) this.prepni(s, p, D.meno); } else if ((!D || this.T - s.tP > PECE.ticho) && this.T - (s.tA || s.zap) > 14) { s.tA = this.T; const p = s.T.indexOf(Math.min(...s.T)); if (p !== s.pec) this.prepni(s, p, 'Majster pri peciach'); }
    const roz = s.ot - PECE.chce[s.pec], sila = roz === 0 ? 1 : Math.abs(roz) === 1 ? 0.45 : 0; s.T = s.T.map((t, i) => Math.min(1250, Math.max(300, t - PECE.minus * dt + (i === s.pec ? PECE.plus * sila * dt : 0)))); posliNav(s.T.reduce((a, t) => a * 10 + Math.max(1, Math.min(9, Math.round((t - 400) / 100))), 0));
    if (Math.min(...s.T) < PECE.zle) return this.hotovo(false, 'Jedna pec stuhla. Je v nej najväčšie sklené závažie v okrese.'); if (Math.min(...s.T) > 820 && Math.max(...s.T) >= PECE.ciel) return this.hotovo(true, 'Sklo sa vo všetkých peciach zase leje! Zo siete práve prišiel prúd.');
    s.pod = Math.max(0, Math.min(1, (Math.min(...s.T) - PECE.zle) / (820 - PECE.zle))); s.txt = `${s.pec + 1}. pec potrebuje ${['malý', 'stredný', 'veľký'][s.pec]} prúd. ${roz < 0 ? 'Napätie klesá, pridaj otáčky!' : roz > 0 ? 'Napätie je vysoké, uber otáčky!' : 'Napätie sedí, drž otáčky.'} Pece: ${s.T.map((t) => Math.round(t / 50) * 50 + ' °C').join(', ')}.`; const text = `Otáčky motora sú na ${s.ot}. stupni. ${s.txt}`;
    if (s.otazka) s.otazka.text = text; else s.otazka = { text, tl: ['Pridať otáčky', 'Ubrať otáčky'], do: 1e12, f: (i) => { if (i >= 0) s.ot = Math.max(1, Math.min(PECE.max, s.ot + (i ? -1 : 1))); } };
  };
  P.prepni = function (s, p, kto) { s.pec = p; this.h.radio(kto, `Prúd ide do ${['prvej', 'druhej', 'tretej'][p]} pece!`); };
}
