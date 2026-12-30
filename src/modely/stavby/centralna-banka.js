// Centrálna banka v Bratislave (Imricha Karvaša 1): presklená zaoblená veža s tromi stupňami, kamenná podnož s veľkou strieškou, sklenené átrium. V hre bez loga a bez mena skutočnej banky.
// Pôdorysy častí © prispievatelia OpenStreetMap, výšky z laserového merania DMP 1.0 © ÚGKK SR: podnož 16 m, átrium 25 m, stupne veže 37, 70 a 113 m po heliport (úradne 111 m od vchodu, 33 nadzemných podlaží).
// Vzhľad podľa verejných fotografií, tie slúžili len na porovnanie a v hre nie sú. Odhad: steny od severu a východu, rozdelenie okien v podnoži, technika na streche.
// Osi: x = pozdĺž Mýtnej ulice od západného rohu na severovýchod, z = na juhovýchod.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, textura } from '../stanice/spolocne.js';
import { vystrazne } from '../../vystrazne.js';
import { SVET } from '../../dym.js';

const W = typeof window === 'undefined' ? {} : window, MOB = !!(W.matchMedia && W.matchMedia('(pointer:coarse)').matches);
const KAM = 0xcdbbad, BIE = 0xe4e5e2, SVE = 0xcfd2d0, OC = 0x8d9698, TMA = 0x4a403c, SKLO = 0x7fa3a6, STR = 0xc9c7c0, PODL = 3.3;
const P0 = [171142690, 481530850], P1 = [171155570, 481541050];

/** bod po bode zaoblená čiara cez zadané body */
const obluk = (P, k = 3) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < k; j++) { const t = j / k, f = (n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * t + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * t * t + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * t * t * t); o.push([f(0), f(1)]); } } o.push(P[P.length - 1]); return o; };
const plocha = (P) => P.reduce((s, a, i) => { const b = P[(i + 1) % P.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) / 2, smer = (P) => (plocha(P) > 0 ? P : P.slice().reverse());
/** obrys posunutý von o d metrov */
const von = (Q, d) => { const P = smer(Q), n = P.length, N = (a, b) => { const x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z) || 1; return [z / l, -x / l]; }; return P.map((p, i) => { const a = N(P[(i + n - 1) % n], p), b = N(p, P[(i + 1) % n]), k = Math.max(0.35, 1 + a[0] * b[0] + a[1] * b[1]); return [p[0] + (a[0] + b[0]) / k * d, p[1] + (a[1] + b[1]) / k * d]; }); };

const OBL = obluk([[23.2, 33.7], [25.3, 26.8], [30, 20.7], [33.9, 17.9], [38.6, 16]]);
const VEZA = [[24.6, 45.1], ...OBL, [48, 14.8], [50.9, 38], [48, 42]];
const PRST = [[24.1, 42.2], [16.8, 42.2], ...obluk([[16.2, 37.6], [16.3, 32.2], [17.6, 27.5], [19.1, 23.1], [21.9, 19.1], [25, 15.5], [31, 11.4], [35.1, 9.5]]), [42.6, 8.4], [43.7, 15.4], [38, 25]];
const KRIDLO1 = [[47.5, 14.9], [53.1, 14.1], [56, 37.3], [50.4, 38]], KRIDLO2 = [[24.6, 44.6], [48, 41.6], [48.7, 47.2], [25.3, 50.2]];
const VYTAH = [[48, 41], [50.9, 37.6], [57.5, 37.2], ...obluk([[57.8, 40], [55.4, 45.2], [53, 47.2], [48.9, 48.6]])];
const STENA = [[35.3, 0.5], [29, 2.2], [19.4, 8.2], [13.2, 14.9], [9.3, 22]], TELO = [[148.5, 0], [100, 0.2], ...obluk(STENA), [13.6, 24], [12, 30.7], [7.2, 30], [6.9, 39], [10, 63.6], [22.4, 62.1], [152, 25.7]];
const STRECHA = [[0, 0], [148.5, 0], [152, 25.7], [22.4, 62.1], [7.4, 64.3]], HALA = [[44.5, 9], [100.7, 1], [147.6, 1], [150.8, 25], [101.7, 39.5], [57.5, 45], [56.5, 37.3], [53.5, 15]];
const DIERY = [[7, 3.8], [13.3, 3]];

let MAT = null;
export function materialy() {
  if (MAT) return MAT;
  const h = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }, N = 16, F = 8;
  // presklená stena: 16 okien na 32 m, 8 podlaží; v druhom obrázku svetlo za oknami v noci
  const sklo = (noc) => textura(1024, 1024, (g) => {
    const w = 1024 / N, v = 1024 / F; g.fillStyle = noc ? '#000' : '#c3d3d3'; g.fillRect(0, 0, 1024, 1024);
    for (let j = 0; j < F; j++) for (let i = 0; i < N; i++) {
      const x = i * w, y = j * v, q = h(i + 3, j + 7), l = h((i >> 1) + 11, j + 31);
      if (noc) { if (l < 0.3) { g.fillStyle = ['#ffe2ab', '#f4e6c8', '#e9f0ee'][l * 10 | 0]; g.globalAlpha = 0.55 + 0.45 * q; g.fillRect(x + 9, y + 30, w - 18, v - 44); g.globalAlpha = 1; } continue; }
      g.fillStyle = q < 0.3 ? '#a3bcc0' : q < 0.7 ? '#93aeb4' : '#b0c6c7'; g.fillRect(x + 7, y + 28, w - 14, v - 40); // okno
      if (h(i, j + 90) < 0.45) { g.fillStyle = 'rgba(214,222,218,0.55)'; const s = h(i + 50, j) * 0.5 + 0.2; g.fillRect(x + 7, y + 28, w - 14, (v - 40) * s); } // žalúzie
      g.fillStyle = '#eef0ec'; g.fillRect(x + (i & 1 ? 1 : 0), y + 22, 4, v - 30); g.fillRect(x + 4, y + 24, w - 6, 4); g.fillStyle = 'rgba(255,255,255,0.16)'; g.fillRect(x, y, w, 20);
    }
    if (!noc) for (let i = 0; i <= N; i += 2) { g.fillStyle = '#dfe5e3'; g.fillRect(i * w - 3, 0, 6, 1024); }
  });
  const kam = textura(512, 512, (g) => { for (let j = 0; j < 8; j++) for (let i = 0; i < 6; i++) { const q = 236 + Math.round(h(i, j) * 19); g.fillStyle = `rgb(${q},${q},${q})`; g.fillRect(i * 512 / 6, j * 64, 512 / 6, 64); } g.fillStyle = 'rgba(70,60,54,0.55)'; for (let j = 0; j < 8; j++) g.fillRect(0, j * 64, 512, 2); for (let i = 0; i < 6; i++) g.fillRect(i * 512 / 6, 0, 2, 512); });
  const pod = textura(256, 256, (g) => { g.fillStyle = '#3a2f2d'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#bdb7ae'; g.fillRect(0, 0, 256, 22); g.fillRect(0, 0, 14, 256); });
  const atr = textura(256, 512, (g) => { g.fillStyle = '#86a5a9'; g.fillRect(0, 0, 256, 512); g.fillStyle = '#e6e9e6'; for (let i = 0; i < 4; i++) g.fillRect(i * 64, 0, 7, 512); g.fillStyle = '#d3dad8'; for (let j = 0; j < 8; j++) g.fillRect(0, j * 64, 256, 26); });
  for (const t of [kam, pod, atr]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
  const A = sklo(false), B = sklo(true); for (const t of [A, B]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; }
  const noc = (m, k) => { m.emissive = new THREE.Color(0xffffff); m.userData.noc = k; return m; };
  return (MAT = {
    sklo: noc(new THREE.MeshStandardMaterial({ map: A, emissiveMap: B, roughness: 0.28, metalness: 0.08 }), 0.9), kam: new THREE.MeshStandardMaterial({ map: kam, color: KAM, roughness: 0.75 }),
    pod: new THREE.MeshLambertMaterial({ map: pod }), atr: noc(new THREE.MeshStandardMaterial({ map: atr, emissiveMap: atr, roughness: 0.3, metalness: 0.08 }), 0.16),
  });
}

/** steny a plochy s obrázkom: súradnice obrázka sú v metroch delené rozmerom */
export class Plast {
  constructor(m, su, sv) { Object.assign(this, { m, su, sv, p: [], n: [], u: [] }); }
  bod(p, n, u, v) { this.p.push(...p); this.n.push(...n); this.u.push(u / this.su, v / this.sv); }
  stvor(a, b, c, d, U, n, n2 = n) { for (const [q, k, m] of [[a, 0, n], [b, 1, n2], [c, 2, n2], [a, 0, n], [c, 2, n2], [d, 3, n]]) this.bod(q, m, ...U[k]); }
  /** zvislá stena okolo obrysu; len = ktoré strany (podľa stredu hrany) */
  stena(Q, y0, y1, len) {
    const P = smer(Q), n = P.length, N = P.map((a, i) => { const b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l]; }); let s = 0;
    const hl = (i, j) => { const a = N[i], b = N[j]; if (a[0] * b[0] + a[1] * b[1] < 0.86) return [a[0], 0, a[1]]; const x = a[0] + b[0], z = a[1] + b[1], l = Math.hypot(x, z); return [x / l, 0, z / l]; };
    P.forEach((a, i) => { const b = P[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!len || len((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) this.stvor([b[0], y0, b[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [b[0], y1, b[1]], [[-s - l, y0], [-s, y0], [-s, y1], [-s - l, y1]], hl(i, (i + 1) % n), hl(i, (i + n - 1) % n)); s += l; });
  }
  mesh() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); const e = new THREE.Mesh(g, this.m), k = this.m.userData.noc; e.castShadow = e.receiveShadow = true; if (k) e.onBeforeRender = () => { this.m.emissiveIntensity = k * (SVET.uNight ? SVET.uNight.value : 0); }; return e; }
}
/** vodorovná plocha z obrysu (aj s dierami); hore = pozerá nahor */
function doska(Q, y, hore, fn, D = []) {
  const v = (P) => P.map((p) => new THREE.Vector2(p[0], p[1])), P = smer(Q), H = D.map((d) => smer(d).slice().reverse()), V = [...P, ...H.flat()];
  for (const t of THREE.ShapeUtils.triangulateShape(v(P), H.map(v))) { const [a, b, c] = t.map((i) => V[i]), k = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]) < 0; const T = (k === hore ? [a, b, c] : [a, c, b]).map((p) => [p[0], y, p[1]]); fn(T); }
}
const kruh = (x, z, r, n = 24) => Array.from({ length: n }, (_, i) => [x + Math.cos(i * 2 * Math.PI / n) * r, z + Math.sin(i * 2 * Math.PI / n) * r]);

export const centralnaBanka = {
  nazov: 'Centrálna banka', druh: 'banka', p: P0, os: [(P1[0] - P0[0]) * 0.0743, -(P1[1] - P0[1]) * 0.1112], podlazia: 6, nm: 144.9, dominanta: MOB ? 7000 : 14000, zem: 0,
  casti: [[8, 45, 1, 56], [45, 80, 1, 46], [80, 115, 1, 36], [115, 149, 1, 27]], obrys: STRECHA, stred: [40, 30], skryte: [[75, 20], [60, 25], [30, 30], [3, 20], [20, 55]],
  postav() {
    const M = materialy(), G = new THREE.Group(), b = new Builder(), S = new Plast(M.sklo, 32, 8 * PODL), K = new Plast(M.kam, 4.8, 4.8), A = new Plast(M.atr, 5, 10), U = new Plast(M.pod, 2.4, 2.4);
    const st = (Q, y0, y1, c) => { const P = smer(Q); P.forEach((a, i) => { const d = P[(i + 1) % P.length]; b.quad([d[0], y0, d[1]], [a[0], y0, a[1]], [a[0], y1, a[1]], [d[0], y1, d[1]], c); }); }, vrch = (Q, y, c, hore = true, D) => doska(Q, y, hore, (t) => b.tri(...t, c), D), telo = (Q, y0, y1, c, D) => { st(Q, y0, y1, c); vrch(Q, y1, c, true, D); vrch(Q, y0, c, false, D); };
    /** stupeň veže: sklo, na každom podlaží vysunutá rímsa, strecha */
    const stupen = (Q, y0, y1, r = 0.42) => { S.stena(Q, y0, y1); const O = von(Q, r); for (let y = Math.ceil((y0 + 0.5) / PODL) * PODL; y < y1 - 1; y += PODL) { st(O, y - 0.07, y + 0.07, OC); if (!MOB) vrch(O, y + 0.07, SVE); vrch(O, y - 0.07, OC, false); } telo(O, y1 - 0.2, y1 + 0.1, OC); };
    /** sklenené zábradlie strechy so stĺpikmi */
    const zabr = (Q, y, h, d, len) => { const P = smer(von(Q, d)); P.forEach((a, i) => { const c = P[(i + 1) % P.length], l = Math.hypot(c[0] - a[0], c[1] - a[1]); if (len && !len((a[0] + c[0]) / 2, (a[1] + c[1]) / 2)) return; const n = Math.max(1, Math.round(l / 2)); for (const q of [y + 0.15, y + h]) b.rod([a[0], q, a[1]], [c[0], q, c[1]], 0.05, SVE, 4); for (let k = 0; k < n; k++) { const x = a[0] + (c[0] - a[0]) * k / n, z = a[1] + (c[1] - a[1]) * k / n; b.rod([x, y, z], [x, y + h, z], 0.045, SVE, 4); } }); };
    // podnož: kamenná stena, nad ňou presklený pás, na streche biela doska
    const okraj = (x, z) => x < 36 && z < 23, vchod = (x, z) => x > 8 && x < 14 && z > 22 && z < 31; K.stena(TELO, -4, 9.6, (x, z) => !okraj(x, z) && !vchod(x, z)); K.stena(TELO, -4, 9.6, okraj); K.stena(TELO, 9.6, 14.6, (x, z) => !okraj(x, z) && !vchod(x, z)); A.stena(von(TELO, -0.4), 9.6, 14.6, okraj); A.stena(TELO, -1, 14.6, vchod); vrch(TELO, 9.6, STR);
    const D = DIERY.map(([x, z]) => kruh(x, z, 1.75, MOB ? 14 : 24)), R = smer(STRECHA); st(R, 14.7, 16, BIE); vrch(R, 16, 0xdadbd7, true, D);
    doska(R, 14.7, false, (t) => t.forEach((p) => U.bod(p, [0, -1, 0], p[0] * 0.92 + p[2] * 0.4, p[2] * 0.92 - p[0] * 0.4)), D); for (const d of D) { const q = d.slice().reverse(); q.forEach((a, i) => { const c = q[(i + 1) % q.length]; b.quad([a[0], 14.5, a[1]], [c[0], 14.5, c[1]], [c[0], 16.1, c[1]], [a[0], 16.1, a[1]], BIE); b.quad([c[0], 14.5, c[1]], [a[0], 14.5, a[1]], [a[0], 16.1, a[1]], [c[0], 16.1, c[1]], BIE); }); }
    const lem = von(R, -2.6); R.forEach((a, i) => { const j = (i + 1) % R.length; if (i === 1 || (a[0] > 100 && R[j][0] > 100)) return; b.quad([a[0], 14.66, a[1]], [R[j][0], 14.66, R[j][1]], [lem[j][0], 14.66, lem[j][1]], [lem[i][0], 14.66, lem[i][1]], 0xb9b2a8); b.quad([lem[i][0], 14.66, lem[i][1]], [lem[j][0], 14.66, lem[j][1]], [R[j][0], 14.66, R[j][1]], [a[0], 14.66, a[1]], 0xb9b2a8); }); // svetlý okraj zospodu
    for (const [x, z] of DIERY) { b.box(x, 5, z, 0.75, 17, 0.75, 0xc4beb5).rod([x, 13.4, z], [x, 16, z], 0.16, OC, 8).box(x, 15.2, z, 3.3, 0.5, 0.35, BIE); } for (const [x, z] of [[4.6, 11], [9.8, 12.5], [17, 5.6], [26, 1.4], [6.2, 24.6], [9.4, 27.6]]) b.rod([x, -4, z], [x, 14.7, z], 0.27, 0xb9b5ad, 12);
    // okná v kamennej stene: hore užší rad, dole vysoké
    const okna = (a, c, n, dva) => { const l = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / l, uz = (c[1] - a[1]) / l, r = Math.atan2(-uz, ux); for (let i = 0; i < n; i++) for (const [y, h, w] of dva ? [[7.3, 2.2, 1.1], [3, 3.2, 1.2]] : [[7.3, 2.2, 1.1], [3, 3.2, 1.2], [11.8, 2.2, 1.1]]) { if (y === 3 && i & 1) continue; const s = l * (i + 0.5) / n; b.box(a[0] + ux * s, y, a[1] + uz * s, w, h, 0.16, 0x33474c, r).box(a[0] + ux * s, y - h / 2 - 0.06, a[1] + uz * s, w + 0.2, 0.12, 0.3, SVE, r); } };
    const ob = obluk(STENA); for (let i = 0; i < ob.length - 1; i++) okna(ob[i], ob[i + 1], i < 3 ? 1 : i < 9 ? 2 : 1, 1); okna([148.4, 0.05], [100, 0.2], 18); okna([100, 0.2], [36, 0.5], 24); okna([22.6, 62], [151.8, 25.8], 48); okna([6.95, 39.4], [9.9, 63], 9); okna([148.6, 0.4], [151.9, 25.3], 9);
    // átrium: biele obvodové steny a presklená strecha s hrebeňmi pozdĺž budovy
    A.stena(HALA, 16, 22.4); telo(von(HALA, 0.25), 22.3, 22.7, BIE);
    const hu = (t, k) => { const a = [57 + 60 * t, 17 - 9.4 * t], c = [59 + 61 * t, 37 - 8.6 * t]; return [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k]; }; for (let i = 0; i < 4; i++) for (const [p, q, y0, y1] of [[i / 4, (i + 0.5) / 4, 23, 25.6], [(i + 0.5) / 4, (i + 1) / 4, 25.6, 23]]) { const a = hu(0, p), c = hu(1, p), d = hu(1, q), e = hu(0, q), n = new THREE.Vector3(e[0] - a[0], y1 - y0, e[1] - a[1]).cross(new THREE.Vector3(c[0] - a[0], 0, c[1] - a[1])).normalize().toArray(); A.stvor([a[0], y0, a[1]], [e[0], y1, e[1]], [d[0], y1, d[1]], [c[0], y0, c[1]], [[0, 0], [0, 3], [60, 3], [60, 0]], n); }
    for (const t of [0, 1]) for (let i = 0; i < 4; i++) { const a = hu(t, i / 4), m = hu(t, (i + 0.5) / 4), c = hu(t, (i + 1) / 4), T = [[a[0], 23.06, a[1]], [m[0], 25.6, m[1]], [c[0], 23.06, c[1]]]; b.tri(T[0], T[1], T[2], SKLO); b.tri(T[2], T[1], T[0], SKLO); } telo([[57, 17], [117, 7.6], [120, 28.4], [59, 37]], 22.7, 23.05, BIE);
    b.box(92, 24.3, 6.6, 17, 3, 5, SVE, 0.14).box(125, 23.6, 9, 7, 1.8, 14, 0xdfe0dd, 0.14).box(133, 23.4, 15, 9, 1.4, 6, SVE, 0.14).box(144, 23.8, 17, 5, 2.4, 9, 0xbfc3c1, 0.14); if (!MOB) for (let i = 0; i < 9; i++) b.box(64 + i * 4.2, 23.4, 11.6 - i * 0.62, 2.6, 1.3, 1.6, 0x9aa1a1, 0.14);
    // veža: prsteň po 34 m s vysokým skleným zábradlím, dve krídla po 70 m a hlavná časť
    stupen(PRST, 16, 34); zabr(PRST, 34.1, 2.9, -0.1, (x, z) => Math.hypot(x - 38, z - 32) > 19); stupen(KRIDLO1, 22, 70); stupen(KRIDLO2, 16, 70); stupen(VEZA, 16, 110.4);
    const tm = (Q, i, y0, y1) => { const P = smer(Q), a = P[i], c = P[(i + 1) % P.length], r = Math.atan2(-(c[1] - a[1]), c[0] - a[0]), l = Math.hypot(c[0] - a[0], c[1] - a[1]); b.box((a[0] + c[0]) / 2, (y0 + y1) / 2, (a[1] + c[1]) / 2, l + 0.3, y1 - y0, 0.95, TMA, r); }; const kraj = (Q, x, z) => { const P = smer(Q); let m = 0, d = 1e9; P.forEach((a, i) => { const c = P[(i + 1) % P.length], q = Math.hypot((a[0] + c[0]) / 2 - x, (a[1] + c[1]) / 2 - z); if (q < d) { d = q; m = i; } }); tm(Q, m, 37, 70.08); }; kraj(KRIDLO1, 50.3, 14.5); kraj(KRIDLO2, 25, 47.4); // tmavé lamely na čelách krídel
    // panoramatické výťahy: sklenený valec so svetlými rebrami
    A.stena(VYTAH, 16, 109.6); telo(von(VYTAH, 0.3), 109.5, 110.3, BIE); const VP = smer(VYTAH); for (let y = 16 + PODL * 2; y < 108; y += PODL * 2) st(von(VYTAH, 0.12), y, y + 0.3, BIE); for (const p of VP) b.rod([p[0], 16, p[1]], [p[0], 109.6, p[1]], 0.13, BIE, 5);
    // vrch: rebrá pod heliportom, kruhová plošina bez nápisov
    const cx = 37.4, cz = 31.4, v = von(VEZA, -0.5); vrch(von(VEZA, -0.2), 110.55, 0xa9adab); zabr(VEZA, 110.5, 1.9, 0.3); const n = MOB ? 24 : 40; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, c = Math.cos(a), s = Math.sin(a); b.rod([cx + c * 10, 112.6, cz + s * 10], [cx + c * 13, 112.2, cz + s * 13], 0.12, BIE, 4).rod([cx + c * 13, 110.5, cz + s * 13], [cx + c * 13, 112.2, cz + s * 13], 0.08, SVE, 4); }
    telo(kruh(cx, cz, 10.4, 40), 112.5, 113, 0xd5d6d2); st(kruh(cx, cz, 9, 24), 110.5, 112.6, SVE); vrch(kruh(cx, cz, 9.9, 40), 113.03, 0xa6aaa8); vrch(kruh(cx, cz, 9.4, 40), 113.05, 0xc6c9c6); telo(kruh(cx, cz, 13.2, 40), 112.1, 112.3, BIE, [kruh(cx, cz, 12.6, 40)]);
    G.add(vystrazne([v[0], v[Math.floor(v.length / 3)], v[v.length - 3], v[v.length - 2]].map((p) => [p[0], 113.4, p[1], 0]))); for (const q of [S, K, A, U]) G.add(q.mesh());
    return { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla: [[6.5, 14.4, 12, 1, 1], [12, 14.4, 9, 1, 1], [22, 14.4, 3, 1, 1], [9.5, 13.9, 26.5, 1.4, 1.4]] };
  },
};
