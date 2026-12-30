// Vnútro stanice Liptovská Teplá: čakáreň v prízemnom krídle a v nej základný kameň s históriou vývoja hry. Kreslí sa len, kým je hráč dnu (src/herna.js), vonku hru nespomaľuje.
// Podľa modelu skutočnej stanice (src/modely/stanice/tepla.js, z fotografií) sú: poloha a šírka troch dverí a okien, hĺbka krídla a výška stropu. Že je v budove vestibul so schodom pri vchode, uvádza ŽSR.
// ODHAD (vnútro nikde nie je zverejnené): priečky, pokladňa, lavičky, dlažba, farby, ľudia a výhľad z okien. Základný kameň je vymyslený, v skutočnej stanici nie je.
// Os x = pozdĺž koľají na východ, z = od koľají do dvora, y = 0 podlaha; x = 0 je v osiach modelu budovy 11,2.
import * as THREE from 'three';
import { Builder } from './build.js';
import { sprievodca } from './modely/vagony/ludia.js';
import { nah, obr, sten, vyhlad } from './herna-izba.js';

const PI = Math.PI, U0 = 11.2, X0 = -4.95, X1 = 4.7, ZA = 0.3, ZB = 6.05, H = 2.9, OKO = 0.3; // steny k veži a ku skladu, ku koľajám a do dvora, strop, polomer hráča
const KX = 1.25, KZ = 3.2; // základný kameň, nápisom k dverám
/** dvere budovy v osiach modelu: u, v a smer von */
export const DVERE_T = [{ id: 'TN1', u: 7.6, v: 0, s: -1, r: 1.5 }, { id: 'TN2', u: 14.6, v: 0, s: -1, r: 1.5 }, { id: 'TS', u: 7.15, v: 6.35, s: 1, r: 1.5 }];
/** pod prístreškom nástupišťa sa dá chodiť, hoci k pôdorysu budovy patrí; pri veži je mreža */
export const strieskaT = (u, v) => u > 2.75 && u < 24.5 && v > -4.4 && v < -0.36;

const napis = (t, bg, fg, vel = 0.6) => (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${h * vel}px BarlowC, Arial Narrow, sans-serif`; g.fillText(t, w / 2, h * 0.54, w * 0.92); };
function dlazdice(g, w) { const r = nah(23), n = 8, a = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 0.94 + r() * 0.09, c = (i + j) % 2 ? [196, 186, 164] : [120, 112, 100]; g.fillStyle = `rgb(${c.map((q) => q * v | 0)})`; g.fillRect(i * a, j * a, a, a); g.strokeStyle = 'rgba(50,46,40,.45)'; g.lineWidth = 2; g.strokeRect(i * a, j * a, a, a); } }
function zula(g, w, h) { const r = nah(77); g.fillStyle = '#8b8984'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = r(); g.fillStyle = v < 0.4 ? 'rgba(48,48,50,.5)' : v < 0.75 ? 'rgba(214,210,200,.5)' : 'rgba(150,128,112,.45)'; g.fillRect(r() * w, r() * h, 1 + r() * 4, 1 + r() * 3); } }

export class Tepla {
  constructor(noc) {
    this.nazov = 'Stanica Liptovská Teplá'; this.noc = noc; const S = (this.scena = new THREE.Scene()), v = (this.volne = []); S.background = new THREE.Color(noc ? 0x0c0d0f : 0xb4c3d0); this.t = 0; this.ludia = []; this.tL = 0;
    this.M = (g, m, x = 0, y = 0, z = 0) => { const q = new THREE.Mesh(g, m); q.position.set(x, y, z); v.push(g, m); if (m.map) v.push(m.map); S.add(q); return q; };
    /** prekážky: [x0, x1, z0, z1] */
    this.prek = [[KX - 0.55, KX + 0.55, KZ - 0.95, KZ + 0.95], [-2.4, 0.6, 5.45, ZB], [2.1, 4.6, 5.45, ZB], [4.35, X1, 2.2, 4.2]];
    this.steny(); this.vybava(); this.kamen(); this.postavy(); this.svetla();
  }
  navod(dotyk) { return `Si v stanici Liptovská Teplá. ${dotyk ? 'Kruhom vľavo chodíš, ťahaním sa rozhliadaš.' : 'Chodíš klávesmi W A S D, po kliknutí sa rozhliadaš myšou.'} V hale stojí základný kameň, na ktorom je celá história vývoja hry.`; }
  tab(w, h, f, x, y, z, a, o = {}) { const m = this.M(new THREE.PlaneGeometry(w, h), new (o.svieti ? THREE.MeshBasicMaterial : THREE.MeshStandardMaterial)({ map: obr(o.px || 768, Math.round((o.px || 768) * h / w), f), transparent: !!o.priesvit, ...(o.svieti ? {} : { roughness: 0.7 }) }), x, y, z); m.rotation.y = a; return m; }

  steny() {
    const b = new Builder(), T = 0xe6dfc9, SO = 0x6f8478, HN = 0x5a3826, HT = 0x46301f, RA = 0xf0ebde, KR = 0xf4f0e6, h = 0.25;
    /** stena pri z = k s otvormi [stred, šírka, spodok, vrch]; s = smer von. Do výšky 1,2 m je umývateľný náter. */
    const stena = (k, s, O) => { const B = (p, q, u, w) => { if (q - p < 0.001 || w - u < 0.001) return; b.box((p + q) / 2, (u + w) / 2, k + s * h / 2, q - p, w - u, h, T); if (u < 1.2) b.box((p + q) / 2, (u + Math.min(w, 1.2)) / 2, k - s * 0.008, q - p, Math.min(w, 1.2) - u, 0.016, SO); }; let x = X0; for (const [m, w, u, v] of O) { B(x, m - w / 2, 0, H); B(m - w / 2, m + w / 2, 0, u); B(m - w / 2, m + w / 2, v, H); x = m + w / 2; } B(x, X1, 0, H); };
    const N = [[-3.6, 1.5, 0, 2.2], [-1.2, 1.1, 1, 2.4], [1.5, 1.1, 1, 2.4], [3.4, 1.5, 0, 2.2]], D = [[-4.05, 1.5, 0, 2.2], [-1.6, 0.85, 0.98, 2.33], [-0.3, 0.85, 0.98, 2.33], [2.8, 0.85, 0.98, 2.33], [4.1, 0.85, 0.98, 2.33]]; stena(ZA, -1, N); stena(ZB, 1, D);
    for (const [k, s] of [[X0, -1], [X1, 1]]) b.box(k + s * h / 2, H / 2, (ZA + ZB) / 2, h, H, ZB - ZA, T).box(k - s * 0.008, 0.6, (ZA + ZB) / 2, 0.016, 1.2, ZB - ZA, SO);
    b.box((X0 + X1) / 2, H + 0.05, (ZA + ZB) / 2, X1 - X0, 0.1, ZB - ZA, KR); for (const x of [-2.5, 0.1, 2.5]) b.box(x, H - 0.09, (ZA + ZB) / 2, 0.2, 0.18, ZB - ZA, HN); // drevené trámy
    for (const [L, k, s] of [[N, ZA, -1], [D, ZB, 1]]) for (const [m, w, u, v] of L) {
      const z = k + s * 0.12; for (const e of [-1, 1]) b.box(m + e * (w / 2 - 0.035), (u + v) / 2, z, 0.07, v - u, 0.1, u ? RA : HT); b.box(m, v - 0.035, z, w, 0.07, 0.1, u ? RA : HT);
      if (u) { b.box(m, u + 0.035, z, w, 0.07, 0.1, RA).box(m, (u + v) / 2, z, 0.06, v - u, 0.06, RA).box(m, u + (v - u) * 0.67, z, w, 0.06, 0.06, RA).box(m, u - 0.02, k - s * 0.05, w + 0.14, 0.04, 0.26, RA); continue; }
      for (const e of [-1, 1]) { const c = m + e * w / 4, l = w / 2 - 0.02; for (const q of [-1, 1]) b.box(c + q * (l / 2 - 0.06), 1.05, z, 0.12, 2.1, 0.06, HN); b.box(c, 0.42, z, l, 0.84, 0.05, HN).box(c, 0.42, z - s * 0.035, l - 0.26, 0.54, 0.02, 0x6d482e).box(c, 2.03, z, l, 0.14, 0.06, HN); b.rod([m + e * 0.08, 0.98, z - s * 0.06], [m + e * 0.08, 1.2, z - s * 0.06], 0.014, 0xc9cccb, 8); }
    }
    this.M(b.build(), sten({ roughness: 0.85 })); const F = this.M(new THREE.PlaneGeometry(X1 - X0, ZB - ZA), new THREE.MeshStandardMaterial({ map: obr(1024, 1024, dlazdice, [(X1 - X0) / 2.4, (ZB - ZA) / 2.4]), roughness: 0.42 }), (X0 + X1) / 2, 0, (ZA + ZB) / 2); F.rotation.x = -PI / 2;
    const V = this.M(new THREE.PlaneGeometry(24, 8.2), new THREE.MeshBasicMaterial({ map: obr(2048, 710, (g, w, q) => vyhlad(g, w, q, this.noc)) }), 0, 2.7, ZB + 5); V.rotation.y = PI; this.M(V.geometry, V.material, 0, 3.2, ZA - 5);
  }
  vybava() {
    const b = new Builder(), T = 0x6d482e, ZE = 0x2b2f31;
    // pokladňa v stene ku skladu, služobné dvere k veži
    b.box(X1 - 0.03, 1.62, 3.2, 0.08, 1.24, 1.5, 0x5a3826).box(X1 - 0.075, 1.62, 3.2, 0.02, 1.04, 1.3, 0x2a363c).box(X1 - 0.16, 1.0, 3.2, 0.34, 0.05, 1.6, T).box(X1 - 0.09, 1.62, 3.2, 0.02, 1.04, 0.05, 0x5a3826).box(X1 - 0.09, 1.2, 2.86, 0.02, 0.2, 0.5, 0xf4f1e8);
    b.box(X0 + 0.03, 1.03, 2.9, 0.06, 2.06, 0.92, 0x8d9a92); for (const e of [-1, 1]) b.box(X0 + 0.04, 1.06, 2.9 + e * 0.51, 0.09, 2.12, 0.1, 0xefe9da); b.box(X0 + 0.04, 2.13, 2.9, 0.09, 0.1, 1.12, 0xefe9da).rod([X0 + 0.08, 1.02, 3.2], [X0 + 0.08, 1.02, 3.32], 0.012, 0xb9bdc0, 8);
    // lavičky pod oknami do dvora, radiátory ku koľajám, kôš, rohožky pri dverách
    for (const [x, l] of [[-0.9, 2.8], [3.35, 2.3]]) { for (let i = 0; i < 4; i++) b.box(x, 0.45, 5.52 + i * 0.105, l, 0.035, 0.088, T); for (let i = 0; i < 2; i++) b.box(x, 0.64 + i * 0.14, 5.94, l, 0.11, 0.03, T); for (const e of [-0.42, 0.42]) b.box(x + e * l, 0.22, 5.68, 0.06, 0.44, 0.42, ZE); }
    for (const x of [-1.2, 1.5]) for (let i = 0; i < 10; i++) b.box(x - 0.45 + i * 0.1, 0.5, ZA + 0.09, 0.075, 0.62, 0.1, 0xe9e6da); b.rod([-2.75, 0, 5.75], [-2.75, 0.68, 5.75], 0.16, 0x3f5a48, 16);
    for (const [x, z] of [[-3.6, ZA + 0.6], [3.4, ZA + 0.6], [-4.05, ZB - 0.6]]) b.box(x, 0.01, z, 1.3, 0.02, 0.85, 0x3a3f42);
    for (const x of [-1.9, 2.0]) { b.box(x, H - 0.24, 3.2, 1.4, 0.04, 0.2, 0xd8d8d2); }
    this.M(b.build(), sten({ roughness: 0.55 })); const s = new Builder(); for (const x of [-1.9, 2.0]) s.box(x, H - 0.275, 3.2, 1.3, 0.03, 0.15, 0xfff3d8); this.M(s.build(), new THREE.MeshBasicMaterial({ vertexColors: true }));
    const M = '#1b3f94', B = '#ffffff'; this.tab(1.4, 0.26, napis('POKLADŇA', M, B), X1 - 0.02, 2.5, 3.2, -PI / 2); this.tab(0.5, 0.13, napis('SLUŽOBNÉ', '#f4f1e8', '#26323a'), X0 + 0.07, 1.6, 2.9, PI / 2, { px: 384 }); for (const x of [-3.6, 3.4]) this.tab(1.2, 0.24, napis('K VLAKOM', M, B), x, 2.52, ZA + 0.02, 0); this.tab(1.2, 0.24, napis('VÝCHOD', M, B), -4.05, 2.52, ZB - 0.02, PI);
    const r = nah(9); this.tab(1.3, 0.95, (g, w, h) => { g.fillStyle = '#5a3a24'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9b48a'; g.fillRect(w * 0.03, h * 0.05, w * 0.94, h * 0.9); for (const [x, t] of [[0.07, 'ODCHODY'], [0.53, 'PRÍCHODY']]) { g.fillStyle = '#fbf8ef'; g.fillRect(x * w, h * 0.13, 0.4 * w, h * 0.74); g.fillStyle = M; g.fillRect(x * w, h * 0.13, 0.4 * w, h * 0.1); g.fillStyle = B; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `600 ${h * 0.07}px BarlowC, Arial`; g.fillText(t, (x + 0.2) * w, h * 0.185); g.fillStyle = '#9aa0a4'; for (let i = 0; i < 16; i++) g.fillRect((x + 0.02) * w, h * (0.27 + i * 0.036), 0.36 * w * (0.6 + r() * 0.4), 2); } }, 0.15, 1.72, ZA + 0.02, 0);
    // hodiny nad pokladňou ukazujú skutočný čas
    this.tab(0.44, 0.44, (g, w) => { g.clearRect(0, 0, w, w); for (const [q, c] of [[0.5, '#26323a'], [0.45, '#fbf8ef']]) { g.fillStyle = c; g.beginPath(); g.arc(w / 2, w / 2, w * q, 0, 7); g.fill(); } g.strokeStyle = '#15171a'; for (let i = 0; i < 12; i++) { const a = i * PI / 6; g.lineWidth = 9; g.beginPath(); g.moveTo(w / 2 + Math.cos(a) * w * 0.36, w / 2 + Math.sin(a) * w * 0.36); g.lineTo(w / 2 + Math.cos(a) * w * 0.43, w / 2 + Math.sin(a) * w * 0.43); g.stroke(); } }, X1 - 0.02, 2.4, 4.65, -PI / 2, { priesvit: 1, px: 384 });
    this.ruc = [[0.12, 0.02], [0.18, 0.013]].map(([l, w], i) => { const g = new THREE.PlaneGeometry(w, l); g.translate(0, l / 2 - 0.02, 0); const m = this.M(g, new THREE.MeshBasicMaterial({ color: 0x15171a }), X1 - 0.03 - i * 0.005, 2.4, 4.65); m.rotation.set(0, -PI / 2, 0, 'YXZ'); return m; });
  }
  /** žulový balvan s vyleštenou plochou a zlatým písmom */
  kamen() {
    const p = new Builder(); p.box(KX, 0.06, KZ, 1.1, 0.12, 1.9, 0x4a4b4d).box(KX, 0.14, KZ, 0.96, 0.05, 1.74, 0x5d5e60); this.M(p.build(), sten({ roughness: 0.6 }));
    const g = new THREE.BoxGeometry(0.62, 1.42, 1.55, 6, 12, 13), P = g.attributes.position, sum = (x, y, z) => Math.sin(x * 9.1 + y * 5.3) * 0.5 + Math.sin(y * 11.7 - z * 6.1 + 1.3) * 0.3 + Math.sin(z * 13.3 + x * 4.7 + 2.1) * 0.35; // rovnaký bod = rovnaký posun, hrany sa neroztrhnú
    for (let i = 0; i < P.count; i++) { let x = P.getX(i), y = P.getY(i), z = P.getZ(i); const v = y / 1.42 + 0.5, n = sum(x, y, z), r = Math.hypot(z / 0.775, (y + 0.1) / 0.81), k = 1 - 0.13 * v * v - (r > 1 ? (r - 1) * 0.55 : 0); z = z * k + n * 0.03; y = v > 0.02 ? y * (r > 1 ? 1 - (r - 1) * 0.42 : 1) + n * 0.02 * v : y; x = x < -0.3 ? -0.31 + Math.max(0, r - 0.8) * 0.16 + (r > 0.8 ? Math.abs(n) * 0.02 : 0) : x * (1 - 0.3 * v * v) + n * 0.035; P.setXYZ(i, x, y, z); }
    const q = g.toNonIndexed(); g.dispose(); q.computeVertexNormals(); this.M(q, new THREE.MeshStandardMaterial({ map: obr(512, 512, zula), roughness: 0.92 }), KX, 0.86, KZ);
    this.tab(1.12, 0.86, (c, w, h) => { c.fillStyle = '#1d1f22'; c.fillRect(0, 0, w, h); const r = nah(5); for (let i = 0; i < 1600; i++) { c.fillStyle = r() < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.25)'; c.fillRect(r() * w, r() * h, 2, 2); } c.strokeStyle = '#c79a35'; c.lineWidth = 5; c.strokeRect(w * 0.035, w * 0.035, w * 0.93, h - w * 0.07); c.fillStyle = '#ffe2a0'; c.textAlign = 'center'; c.textBaseline = 'middle'; for (const [t, y, v] of [['ZÁKLADNÝ KAMEŇ', 0.21, 0.105], ['MY TRAINS', 0.45, 0.215], ['História vývoja hry', 0.68, 0.1], ['deň po dni', 0.81, 0.08]]) { c.font = `600 ${h * v}px BarlowC, Arial Narrow, sans-serif`; c.fillText(t, w / 2, h * y, w * 0.86); } }, KX - 0.325, 0.88, KZ, -PI / 2, { px: 1024 });
  }
  /** vymyslení ľudia: dvaja čakajúci */
  postavy() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 }), tm = new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.28, depthWrite: false }), tg = new THREE.CircleGeometry(0.3, 20); this.volne.push(m, tm, tg);
    for (const [x, z, a, o] of [[0.2, 1.15, 0.2, { hore: 0x3f5a48, dole: 0x3a3530, vlasy: 0x8d8a86 }], [3.7, 4.6, -2.2, { zena: 1, hore: 0x7a2f45, dole: 0x2b2f3a, vlasy: 0xb08a5a }]]) {
      const G = sprievodca(m, { uniforma: 0, ciapka: 0, prazdne: 1, topanky: 0x1b1714, ...o }); G.traverse((q) => { if (q.isMesh) this.volne.push(q.geometry); }); G.position.set(x, 0, z); G.rotation.y = a; if (o.zena) G.scale.setScalar(0.95); const t = new THREE.Mesh(tg, tm); t.rotation.x = -PI / 2; t.position.set(x, 0.013, z); this.scena.add(G, t); this.ludia.push(G); this.prek.push([x - 0.28, x + 0.28, z - 0.28, z + 0.28]);
    }
  }
  svetla() { const S = this.scena, n = this.noc; S.add(new THREE.HemisphereLight(n ? 0xffe8c8 : 0xf4f2ea, 0x6a5a48, n ? 1.35 : 1.9)); for (const [x, y, z, i, d] of [[-1.9, 2.4, 3.2, 6, 8], [2.6, 2.4, 3.2, 4, 7], [KX - 1.3, 2.5, KZ, 3, 4]]) { const p = new THREE.PointLight(0xffe0b0, i, d, 1.5); p.position.set(x, y, z); S.add(p); } }

  /** výška podlahy pod bodom; null = sem sa nedá */
  zem(x, z) { return x > X0 + OKO && x < X1 - OKO && z > ZA + OKO && z < ZB - OKO && !this.prek.some(([a, b, c, d]) => x > a - OKO && x < b + OKO && z > c - OKO && z < d + OKO) ? 0 : null; }
  /** čo sa dá v tomto mieste spraviť: [popis, tlačidlo, úkon] */
  pri(x, y, z) {
    for (const d of DVERE_T) if (Math.hypot(x - d.u + U0, z - (d.s < 0 ? ZA : ZB)) < 1.5) return d.s < 0 ? ['Východ k vlakom', 'Vyjsť na nástupište', d.id] : ['Východ do dvora', 'Vyjsť pred stanicu', d.id];
    return Math.hypot(x - KX, z - KZ) < 2.4 ? ['Základný kameň', 'Čítať históriu hry', 'kamen'] : null;
  }
  /** kde hráč stojí po vojdení */
  vstup(id) { const d = DVERE_T.find((q) => q.id === id) || DVERE_T[0], x = d.u - U0, z = d.s < 0 ? ZA + 0.9 : ZB - 0.9; return { x: Math.max(X0 + 0.5, x), y: 0, z, yaw: Math.atan2(-(KX - x), -(KZ - z)) }; }
  krok(dt) { this.t += dt; this.ludia.forEach((G, i) => G.userData.hyb(0, 0, this.t + i * 7.3)); if ((this.tL -= dt) <= 0) { this.tL = 5; const d = new Date(), m = d.getMinutes(), h = d.getHours() % 12 + m / 60; this.ruc[0].rotation.z = -h * PI / 6; this.ruc[1].rotation.z = -m * PI / 30; } }
  zrus() { for (const q of this.volne) q.dispose(); this.scena.clear(); }
}
