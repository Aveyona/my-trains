// Hodiny a tabule na staniciach a v staničných halách ukazujú skutočné hodnoty: ručičky čas jazdy, tabule najbližšie odchody a príchody z grafikonu aj s koľajou a meškaním.
// Vlaky v krajine idú vždy podľa skutočného slovenského času. Keď si hráč vo voľnej jazde zvolí inú hodinu, o rovnaký rozdiel sa posunú hodiny aj časy na tabuli,
// takže hodiny, tabuľa a vlak pri nástupišti vždy sedia. Prekresľuje sa len to, čo je v zábere a blízko, a len keď sa údaj zmenil (onBeforeRender), nič nebeží v slučke hry.
import { teraz } from './hodiny.js';
import * as THREE from 'three';

const PI = Math.PI, DEN = 1440, DOPREDU = 12 * 36e5, BLIZKO = 80, OBNOV = 5000, HLADAJ = 600; // metre: odkiaľ sa ešte dá tabuľa čítať, ako ďaleko od zastávky môže byť odchodové návestidlo
const S_LUDMI = (T) => T.typ !== 'Pn' && T.typ !== 'Sl';
/** h = { hodina() → hodina zvolená vo voľnej jazde alebo null = skutočný čas, graf(), trate(), net, navest(hrana) → návestidlá, zmena(id vlaku) → cesta od výpravcu { povodne, nove } } */
let h = null; export const nastavStanicneHodiny = (q) => { h = q; TAB.clear(); };

const FMT = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }), PAS = new Map();
/** minúty od polnoci na Slovensku; časové pásmo sa zisťuje raz za hodinu */
const minuty = (ms) => { const k = Math.floor(ms / 36e5); let p = PAS.get(k); if (p === undefined) { const [a, b] = FMT.format(k * 36e5).split(':').map(Number); if (PAS.size > 200) PAS.clear(); PAS.set(k, p = a * 60 + b); } return (p + (ms - k * 36e5) / 60000) % DEN; };
/** o koľko minút sa hodina jazdy líši od skutočného času */
const posun = (now) => { const j = h && h.hodina(); return j === null || j === undefined ? 0 : ((Math.round(j * 60 - minuty(now)) % DEN) + DEN) % DEN; };
/** čas na staničných hodinách, celé minúty od polnoci */
export const casStanice = (now = teraz()) => { const j = h && h.hodina(); return Math.floor(j === null || j === undefined ? minuty(now) : j * 60 + 1e-6) % DEN; };
const hm = (ms, p) => { const m = Math.floor(minuty(ms) + p + 0.01) % DEN; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };

// ---------------------------------------------------------------- koľaj
/** koľaje s nástupišťom, ktoré v mape nemajú odchodové návestidlo. Ružomberok: v priečnom reze stanice je hneď za koľajou 3, na strane nepárnych čísel, teda 5. */
const BEZ_NAVESTI = { 14612: '5' };
/** číslo koľaje podľa odchodového návestidla S3, L3 na hrane */
const cislo = (e) => { if (BEZ_NAVESTI[e]) return BEZ_NAVESTI[e]; for (const n of h.navest(e) || []) { const m = n.kind === 'm' && !n.dwarf && /^[SL]c?(\d+[a-z]?)$/.exec(n.ref || ''); if (m) return m[1]; } return ''; };
/** najbližšie číslo na slede u od začiatku alebo od konca: [číslo, vzdialenosť] */
const naSlede = (u, kon) => { if (!u) return ['', 1e9]; const n = u.length / 2 - 1; let l = 0; for (let j = 0; j < n && l < HLADAJ; j++) { const k = kon ? n - 1 - j : j, c = cislo(u[2 + 2 * k] >> 1); if (c) return [c, l]; l += u[3 + 2 * k] * (j ? 1 : 0.5); } return ['', 1e9]; };
/** koľaj, pri ktorej vlak T stojí vo svojej i-tej zastávke; '' = nevie sa */
export function kolajZastavky(T, i) {
  const X = h && h.trate(), R = X && X.t[T.id % 10000]; if (!R) return ''; const od = X.u[R[i]], pr = i ? X.u[R[i - 1]] : null, e = od ? od[2] >> 1 : pr ? pr[pr.length - 2] >> 1 : -1, z = h.zmena(T.id);
  if (z && z.povodne.some((q) => q[0] === e)) { for (const q of z.nove) { const c = cislo(q[0]); if (c) return c; } return ''; } // výpravca ho poslal inam
  const a = naSlede(od, 0), b = naSlede(pr, 1); return a[1] <= b[1] ? a[0] : b[0];
}
/** nová koľaj, keď výpravca poslal vlak na inú, než mal; inak '' */
export function zmenaKolaje(T, i) { const X = h && h.trate(), R = X && X.t[T.id % 10000], z = R && h.zmena(T.id), od = z && X.u[R[i]], e = od ? od[2] >> 1 : -1; if (!z || !z.povodne.some((q) => q[0] === e)) return ''; const n = kolajZastavky(T, i); return n && n !== naSlede(od, 0)[0] ? n : ''; }
/** koľaj, na ktorej hrane vlak hráča stojí; '' = nevie sa */
export const kolajHrany = (e) => (h ? cislo(e) : '');
/** čas z poriadku tak, ako ho ukazuje tabuľa */
export const casTabule = (ms) => hm(ms, posun(teraz()));
// ---------------------------------------------------------------- riadky tabule
/** najbližšie vlaky s cestujúcimi: [{ cas podľa poriadku, vlak, kam = konečná alebo odkiaľ ide, kol, m = meškanie v minútach }] */
export function vlakyStanice(st, typ, kolko, now = teraz()) {
  const G = h && h.graf(); if (!G || st < 0) return []; const o = [], pr = typ === 'prichody', p = posun(now);
  for (const T of G.dnes(now)) {
    if (!S_LUDMI(T)) continue; const n = T.Z.length; if (T.Z[n - 1].pr < now - 12 * 36e5) continue; let C = null;
    for (let i = pr ? 1 : 0; i < (pr ? n : n - 1); i++) { if (T.Z[i].st !== st) continue; C = C || G.casy(T); const t = pr ? C[i].pr : C[i].od; if (t >= now - 15000 && t < now + DOPREDU) o.push({ T, i, t }); break; }
  }
  o.sort((a, b) => a.t - b.t); const meno = (i) => (h.net.stations[i] || {}).name || '';
  return o.slice(0, kolko).map(({ T, i }) => ({ cas: hm(pr ? T.Z[i].pr : T.Z[i].od, p), vlak: T.cislo, kam: pr ? T.z || meno(T.Z[0].st) : T.ciel || meno(T.Z[T.Z.length - 1].st), kol: kolajZastavky(T, i), m: G.meska(T, i) }));
}

// ---------------------------------------------------------------- kreslenie
const PIS = 'BarlowC, Arial Narrow, Arial, sans-serif', NAD = { odchody: 'ODCHODY', prichody: 'PRÍCHODY' };
/** riadky do obdĺžnika; F = farby { t, m }, S = [čas, vlak, smer, koľaj, meškanie] začiatky stĺpcov v podiele šírky */
function riadky(g, R, x, y, w, vr, F) {
  g.textBaseline = 'middle'; g.font = `600 ${vr * 0.74}px ${PIS}`; const S = [0.02, 0.17, 0.4, 0.835, 0.985];
  R.forEach((q, i) => { const Y = y + vr * (i + 0.54), T = (t, s, sir, a = 'left') => { g.textAlign = a; g.fillText(t, x + s * w, Y, sir * w); }; g.fillStyle = F.t; T(q.cas, S[0], 0.14); T(q.vlak, S[1], 0.21); T(q.kam, S[2], 0.39); T(q.kol, S[3], 0.06, 'center'); if (q.m > 0) { g.fillStyle = F.m; T('+' + q.m, S[4], 0.085, 'right'); } });
}
const DRUHY = {
  /** svietiaca tabuľa na nástupišti */
  svetelna: { px: 896, n: { odchody: 4 }, mat: (map) => new THREE.MeshBasicMaterial({ map }), kresli(g, w, v, D) { g.fillStyle = '#101213'; g.fillRect(0, 0, w, v); const vr = v / 5.1; g.fillStyle = '#e9e6da'; g.textBaseline = 'middle'; g.font = `600 ${vr * 0.62}px ${PIS}`; g.textAlign = 'left'; g.fillText('ODCHODY', w * 0.02, vr * 0.52); g.textAlign = 'center'; g.fillText('KOĽ.', w * 0.835, vr * 0.52); g.textAlign = 'right'; g.fillText('MEŠKÁ', w * 0.985, vr * 0.52, w * 0.09); g.fillRect(0, vr * 0.98, w, 2); riadky(g, D.odchody, 0, vr * 1.04, w, vr, { t: '#e2dd4a', m: '#ff8a4a' }); } },
  /** drevená tabuľa v hale s dvomi listami */
  hala: { px: 1536, n: { odchody: 11, prichody: 11 }, mat: (map) => new THREE.MeshStandardMaterial({ map, roughness: 0.7 }), kresli(g, w, v, D) {
    g.fillStyle = '#5a3a24'; g.fillRect(0, 0, w, v); g.fillStyle = '#c9b48a'; g.fillRect(w * 0.02, v * 0.035, w * 0.96, v * 0.93);
    for (const [x, k] of [[0.035, 'odchody'], [0.51, 'prichody']]) { const X = x * w, s = 0.455 * w, y = v * 0.07, H = v * 0.86; g.fillStyle = '#fbf8ef'; g.fillRect(X, y, s, H); g.fillStyle = '#1b3f94'; g.fillRect(X, y, s, H * 0.12); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${H * 0.085}px ${PIS}`; g.fillText(NAD[k], X + s / 2, y + H * 0.064);
      g.fillStyle = '#6a7076'; g.font = `600 ${H * 0.034}px ${PIS}`; for (const [t, q, a] of [['ČAS', 0.02, 'left'], ['VLAK', 0.17, 'left'], [k === 'odchody' ? 'SMER' : 'ZO STANICE', 0.4, 'left'], ['KOĽ.', 0.835, 'center'], ['MEŠKÁ', 0.985, 'right']]) { g.textAlign = a; g.fillText(t, X + q * s, y + H * 0.148, q > 0.9 ? s * 0.09 : s * 0.3); } riadky(g, D[k], X, y + H * 0.175, s, H * 0.81 / 11, { t: '#1a1d20', m: '#c0271c' }); }
  } },
};
const TAB = new Map(), A = new THREE.Vector3(), B = new THREE.Vector3();
function obnov(q) {
  const t = performance.now(); if (t < q.dalej) return; const G = h && h.graf(); q.dalej = t + (G && h.trate() ? OBNOV : 1000); if (!G) return;
  if (q.st === undefined) q.st = h.net.stations.findIndex((s) => s.name === q.nazov); const D = {}; for (const [k, n] of Object.entries(q.D.n)) D[k] = vlakyStanice(q.st, k, n); const s = JSON.stringify(D); if (s === q.s) return; q.s = s; q.D.kresli(q.g, q.c.width, q.c.height, D); q.tex.needsUpdate = true;
}
/** tabuľa stanice nazov s rozmermi w × v metrov; smer = otočenie okolo y (0 = pozerá na +z). Rovnaké tabule jednej stanice majú spoločný obrázok. */
export function tabulaVlakov(nazov, druh, w, v, x, y, z, smer) {
  const kl = [nazov, druh, w, v].join('|'); let q = TAB.get(kl);
  if (!q) { const D = DRUHY[druh], c = document.createElement('canvas'); c.width = D.px; c.height = Math.round(D.px * v / w); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; TAB.set(kl, q = { nazov, D, c, g: c.getContext('2d'), tex, mat: D.mat(tex), dalej: 0, s: '' }); D.kresli(q.g, c.width, c.height, { odchody: [], prichody: [] }); }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, v), q.mat); m.position.set(x, y, z); m.rotation.y = smer; m.name = 'tabulaVlakov';
  m.onBeforeRender = (r, s, cam) => { if (A.setFromMatrixPosition(cam.matrixWorld).distanceTo(B.setFromMatrixPosition(m.matrixWorld)) < BLIZKO) obnov(q); }; return m;
}

const RUC = new Map();
/** ručičky hodín s polomerom ciferníka r; smer ako pri tabuli. Jedna sieť, minútová ručička skočí raz za minútu ako na skutočných staničných hodinách. */
export function rucicky(x, y, z, smer, r, { c = 0x1c1c1c, hrubka = 1 } = {}) {
  if (!RUC.has(c)) RUC.set(c, new THREE.MeshBasicMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: -3 }));
  const g = new THREE.BufferGeometry(), P = new Float32Array(24); g.setAttribute('position', new THREE.BufferAttribute(P, 3)); g.setIndex([0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7]); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), r); let bol = -1;
  const nastav = () => { const m = casStanice(); if (m === bol) return; bol = m; [[(m % 720) / 720, 0.6, 0.055], [(m % 60) / 60, 0.9, 0.038]].forEach(([f, l, s], i) => { const a = f * 2 * PI, X = Math.sin(a), Y = Math.cos(a), w = s * r * hrubka, L = l * r, K = -0.16 * r; [[K, w], [K, -w], [L, -w * 0.7], [L, w * 0.7]].forEach(([d, q], k) => P.set([X * d - Y * q, Y * d + X * q, i * 0.004], (i * 4 + k) * 3)); }); g.attributes.position.needsUpdate = true; };
  nastav(); const m = new THREE.Mesh(g, RUC.get(c)); m.position.set(x, y, z); m.rotation.y = smer; m.name = 'rucicky'; m.onBeforeRender = nastav; return m;
}
