// Svet pozdĺž trate po kúskoch 200 × 200 m: štrk, podvaly, koľajnice, trolej, návestidlá, nástupištia, stanice.
import { Mriezka } from './mriezka.js';
import * as THREE from 'three';
import { OKRAJ } from './net.js';
import { VR } from './upravy.js';
import { osadKominy } from './vystrazne.js';
import { jemnyPovrch } from './jemne.js';
import { Stavbar as Builder, TYCE, drobneNaKoniec } from './build.js';
import { obnovTvary } from './trolej.js';
import { navestiPrudu } from './napatie.js';
import { chodba, jeBana } from './bana.js';
import { tvarNav, jeAutoblok, vyskaSvetla, upozornovadla, SVETLA, ZHAS } from './navest-tvar.js';
import { drotMat } from './drot.js';
import { lampy } from './svetla.js';
import { Tma, TMA } from './tma.js';
import { Vozovky } from './priecestie.js';
import { zarazadlo, druhZarazadla } from './zarazadla.js';
import { nacitajZastavenia } from './zastavenie.js';
import { Cisla, cisloMat, znacka, vybava, kryte } from './znacky.js';
import { MEADOW, GROUND_Y, rng, hash2 } from './nature.js';
import { uzka, uzkeKolaje } from './uzke.js';
import { zasnez, POC, SNEH } from './rocne.js';
import { splyn } from './hlbka.js';
import { mur } from './tunel.js';
import { trolej, stoziarTrate } from './trolej.js';
import { vchody } from './modely/stanice/stavebnica.js';
import { PREDLOHY } from './modely/stanice/index.js';
import { znamyTrat, piliereTrat, pilierTrat, priehrada, HLBKA } from './mosty-trat.js';
import { STAVBY } from './modely/stavby/index.js';
import { materialy } from './modely/stanice/spolocne.js';
import { ROADS, sirka } from './paint.js';
import { odstup, opakovacia, tratove } from './navest-strana.js';

/** je bod v mnohouholníku? */
const PRAZDNE = [];
export const vnutri = (P, x, z) => { let r = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) r = !r; return r; };
/** vzdialenosť bodu od budovy: preddefinovaná stanica má presné obdĺžniky (ob), ostatné sa merajú od obrysu; kruh okolo dlhej haly by zrovnal aj cestu ďaleko od nej */
export const odBudovy = (b, x, z) => { if (!b.ob) { const P = b.pts, q = Math.hypot(b.c[0] - x, b.c[1] - z) - b.r; if (q > 40 || !P || P.length < 3) return q; if (vnutri(P, x, z)) return 0; let m = 1e9; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const dx = P[i][0] - P[j][0], dz = P[i][1] - P[j][1], k = Math.max(0, Math.min(1, ((x - P[j][0]) * dx + (z - P[j][1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(P[j][0] + dx * k - x, P[j][1] + dz * k - z); if (d < m) m = d; } return m; } const [ox, oz, ux, uz, x0, x1, z0, z1] = b.ob, dx = x - ox, dz = z - oz, u = dx * ux + dz * uz, v = dz * ux - dx * uz; return Math.hypot(Math.max(x0 - u, 0, u - x1), Math.max(z0 - v, 0, v - z1)); };
const C = 200;

function noisy(mat, scale, amp) { // jemná špina na jednofarebných plochách
  mat.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=(modelMatrix*vec4(position,1.0)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>\nvec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1 - amp).toFixed(2)}+${(2 * amp).toFixed(2)}*(qN(qp*${scale.toFixed(1)})*0.55+qN(qp*${(scale * 5.3).toFixed(1)})*0.45);`);
  };
  return mat;
}

function gravelTex() {
  const r = rng(5), w = 512, c = document.createElement('canvas'); c.width = c.height = w; const g = c.getContext('2d');
  g.fillStyle = '#3d3935'; g.fillRect(0, 0, w, w);
  for (let i = 0; i < 5200; i++) {
    const x = r() * w, y = r() * w, R = 4 + r() * 6, n = 5 + (r() * 3 | 0), a0 = r() * 6.28, v = 92 + r() * 88, br = r() * 16, P = [];
    for (let k = 0; k < n; k++) { const a = a0 + k / n * 6.28, q = R * (0.7 + r() * 0.45); P.push([Math.cos(a) * q, Math.sin(a) * q * 0.85]); }
    for (const ox of [0, -w, w]) for (const oy of [0, -w, w]) {
      const X = x + ox, Y = y + oy; if (X < -12 || X > w + 12 || Y < -12 || Y > w + 12) continue;
      const path = (dx, dy, s) => { g.beginPath(); P.forEach((p, k) => (k ? g.lineTo(X + p[0] * s + dx, Y + p[1] * s + dy) : g.moveTo(X + p[0] * s + dx, Y + p[1] * s + dy))); g.closePath(); g.fill(); };
      g.fillStyle = 'rgba(18,16,14,.75)'; path(1.6, 2, 1.08);
      g.fillStyle = `rgb(${v + br | 0},${v + br * 0.45 | 0},${v - 5 | 0})`; path(0, 0, 1);
      g.fillStyle = 'rgba(255,250,240,.16)'; path(-0.8, -1, 0.6);
    }
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 12; t.colorSpace = THREE.SRGBColorSpace; return t;
}

export function textMat(lines, o = {}) {
  const w = o.w || 1024, h = o.h || 192, c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  g.fillStyle = o.bg || '#12408f'; g.fillRect(0, 0, w, h);
  if (o.frame !== false) { g.strokeStyle = o.fg || '#fff'; g.lineWidth = h * 0.035; g.strokeRect(h * 0.06, h * 0.06, w - h * 0.12, h - h * 0.12); }
  g.fillStyle = o.fg || '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  let s = h * 0.56; do { g.font = `700 ${s}px Arial, sans-serif`; s -= 3; } while (g.measureText(lines).width > w * 0.9);
  g.fillText(lines, w / 2, h * 0.53);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.5 });
}

/** koľaje bez úseku, ktorý v misii strhla voda */
function bezMedzery(R, m) { return R.flatMap((r) => { if (r.e !== m.e) return [r]; const o = []; let k = null; for (let i = 1; i < r.pts.length; i++) { const a = r.pts[i - 1], b = r.pts[i]; if ((a[2] + b[2]) / 2 > m.a && (a[2] + b[2]) / 2 < m.b) { k = null; continue; } if (!k) o.push(k = { ...r, pts: [a] }); k.pts.push(b); } return o; }); }
/** posunie a natočí hotový tvar budovy x (miestne osi ux, uz) na jej miesto v štvorci, ktorý začína v ox, oz */
function naMiesto(g, x, ox, oz) {
  const P = g.attributes.position.array, N = g.attributes.normal.array, { ux, uz } = x, X = x.x - ox, Z = x.z - oz; for (let i = 0; i < P.length; i += 3) { const u = P[i], v = P[i + 2], a = N[i], c = N[i + 2]; P[i] = X + u * ux - v * uz; P[i + 2] = Z + u * uz + v * ux; N[i] = a * ux - c * uz; N[i + 2] = a * uz + c * ux; }
  g.boundingBox = null; g.computeBoundingSphere();
}
export class World {
  constructor(scene, net) { nacitajZastavenia(net.base, net.ver);
    this.scene = scene; this.net = net; this.loaded = new Map(); this.range = 1700; this.lamps = []; this.tma = TMA.t = new Tma(scene, net);
    this.m = {
      ballast: new THREE.MeshLambertMaterial({ map: gravelTex() }),
      top: new THREE.MeshStandardMaterial({ color: 0xb9bcc0, metalness: 0.95, roughness: 0.28 }),
      side: noisy(new THREE.MeshStandardMaterial({ color: 0x5b3a28, metalness: 0.2, roughness: 0.85 }), 1.5, 0.25),
      sleeper: noisy(new THREE.MeshLambertMaterial({ color: 0xffffff }), 2.5, 0.28),
      stat: noisy(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.05 }), 0.9, 0.13),
      znacka: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0.05 }), // značky: čisté farby bez drobnej špiny, tá na malých doskách z diaľky mihotala
      glow: new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }),
      wire: drotMat(),
      mast: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.35 }),
    };
    zasnez(this.m.ballast, 'lozko', 0.62, MEADOW); zasnez(this.m.sleeper, 'podval', 0.5, MEADOW); zasnez(this.m.stat, 'stanica', 0.92, MEADOW, 'smoothstep(0.965,0.995,vSy)*(1.0-sneh(vSw,vSy))');
    jemnyPovrch(this.m.ballast, 'strk'); jemnyPovrch(this.m.sleeper, 'podval'); jemnyPovrch(this.m.stat, 'stanica'); // len PC Ultra
    { const q = { u: POC, hlava: MEADOW + SNEH }; splyn(this.m.sleeper, 0.27, false, q); splyn(this.m.top, 0.072, true, q); splyn(this.m.side, 0.1, true, q); } // z diaľky splynú so štrkom, inak z výšky blikajú
    this.sleeperG = new THREE.BoxGeometry(2.5, 0.2, 0.27); this.sleeperG.translate(0, -0.27, 0);
    this.mastG = this.mast(); this.mastG2 = this.mast(2); this.mastG2.userData.spol = 1; this.mastM = [this.mast(1, true), this.mast(2, true)]; for (const g of this.mastM) g.userData.spol = 1; // 25 kV má dlhšie izolátory
    this.reset();
  }

  /** Mobil = jednoduchšie tyče, stožiare a koľajnice. Stožiare sa vymenia hneď, postavené štvorce sa po jednom prestavajú; pri záchrane pomalej hry (docasne) nie, tam by to len pridalo prácu */
  stupen(mobil, docasne) {
    if (TYCE.hrube === mobil) return; TYCE.hrube = mobil; const daj = (g, n) => { g.dispose(); for (const k in n.attributes) g.setAttribute(k, n.attributes[k]); };
    daj(this.mastG, this.mast()); daj(this.mastG2, this.mast(2)); daj(this.mastM[0], this.mast(1, true)); daj(this.mastM[1], this.mast(2, true)); obnovTvary(daj); if (!docasne) for (const g of this.loaded.values()) g.userData.znova = 1;
  }
  /** stožiar 3,15 m vpravo od osi (v -x smere je koľaj) s výložníkom k troleji */
  mast(sys = 1, most = false) { return stoziarTrate(sys, most); }

  reset() { this.zahod(); if (this.vozovky) this.vozovky.reset(); for (const g of this.loaded.values()) this.dispose(g); this.loaded.clear(); this.pieces = new Map(); this.platforms = []; this.konce = []; this.buildings = []; this.crossings = []; this.lamps = []; this.wait = []; this.navest = new Map(); this.navG = new Map(); this.znG = new Map(); this.predl = new Set(); this.brany = []; this.stlpy = []; this.ine = new Map(); this.plochy = []; this.stropy = []; this.stavby = []; this.skryte = []; this.dlazby = []; this.oblasti = []; this.povrchy = { landuse: [] }; this.bezMostov = []; this.domin = []; }
  /** zapíše objekt pre editor a povie, či ho úprava skrýva */
  /** stojí bod v dome z mapy alebo bližšie než r? Kým mapa nie je načítaná, null */
  domMapa(x, z, r = 0.3) {
    const T = this.land && this.land.t; if (!T) return null; const tx = Math.floor(T.tx(x, 14)), ty = Math.floor(T.ty(z, 14)), t = T.v.get('14/' + tx + '/' + ty); if (!t || t.ok !== 1) return null; const D = t.data, S = 25;
    if (!D.sietD) { D.sietD = new Map(); for (const f of D.building || []) { if (f.t !== 3) continue; const g = f.r[0], P = []; let ax = 0, az = 0; for (let i = 0; i + 3 < g.length; i += 2) { P.push([g[i], g[i + 1]]); ax += g[i]; az += g[i + 1]; } if (P.length < 3) continue; ax /= P.length; az /= P.length; if (this.net.near(ax, az, 6) < 5) continue; /* taký dom sa nekreslí */ const q = { P, x0: f.x0 - 1.5, x1: f.x1 + 1.5, z0: f.z0 - 1.5, z1: f.z1 + 1.5 }; for (let i = Math.floor(q.x0 / S); i <= Math.floor(q.x1 / S); i++) for (let j = Math.floor(q.z0 / S); j <= Math.floor(q.z1 / S); j++) { const k = i + ',' + j; if (!D.sietD.has(k)) D.sietD.set(k, []); D.sietD.get(k).push(q); } } }
    return (D.sietD.get(Math.floor(x / S) + ',' + Math.floor(z / S)) || []).some((q) => { if (x < q.x0 || x > q.x1 || z < q.z0 || z > q.z1) return false; if (vnutri(q.P, x, z)) return !this.skryte.some((b) => vnutri(q.P, b[0], b[1])); return q.P.some((a, i) => { const b = q.P[(i + 1) % q.P.length], dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z) < r; }) && !this.skryte.some((b) => vnutri(q.P, b[0], b[1])); });
  }
  /** leží bod na vozovke z mapy? (miestna cesta a väčšie, nie mosty); null = mapa sa ešte nenačítala */
  cestaMapa(x, z, r = 0.2, od = 5) { // od = najmenšia šírka druhu cesty: 5 miestna a väčšia, 2.5 aj príjazdová a poľná
    if (od < 5 && this.net.vTocni && this.net.vTocni(x, z, r)) return true; // v jame točne tiež nič nestojí
    const T = this.land && this.land.t; if (!T) return null; const t = T.v.get('14/' + Math.floor(T.tx(x, 14)) + '/' + Math.floor(T.ty(z, 14))); if (!t || t.ok !== 1) return null; const D = t.data, S = 25;
    if (!D.sietC) { D.sietC = new Map(); for (const f of D.transportation || []) { if (f.t !== 2 || f.b || !(ROADS[f.c] >= 2.5)) continue; const w = sirka(f) / 2, sc = ROADS[f.c]; for (const g of f.r) for (let i = 2; i < g.length; i += 2) { const q = [g[i - 2], g[i - 1], g[i], g[i + 1], w, sc], n = Math.ceil(Math.hypot(q[2] - q[0], q[3] - q[1]) / 12) || 1, B = new Set(); for (let k = 0; k <= n; k++) for (const [a, b] of [[-8, -8], [8, -8], [-8, 8], [8, 8]]) B.add(Math.floor((q[0] + (q[2] - q[0]) * k / n + a) / S) + ',' + Math.floor((q[1] + (q[3] - q[1]) * k / n + b) / S)); for (const k of B) { const l = D.sietC.get(k); if (l) l.push(q); else D.sietC.set(k, [q]); } } } }
    return (D.sietC.get(Math.floor(x / S) + ',' + Math.floor(z / S)) || []).some(([a, b, c, d, w, sc]) => { if (sc < od) return false; const dx = c - a, dz = d - b, k = Math.max(0, Math.min(1, ((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(a + dx * k - x, b + dz * k - z) < w + r; });
  }
  /** nakreslené domy pri koľaji v okolí bodu (domček odsunutý od koľaje domMapa nepozná): stožiar ani značka v nich nestojí; nad = koľaj vedie cez halu, trolej visí zo stropu y */
  haly(x, z) {
    const ch = this.land && this.land.ch, a = Math.floor(x / C), b = Math.floor(z / C), o = []; if (!ch) return o; for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const c = ch.get(i + ',' + j); if (!c || !c.hs || !c.hs.length) continue;
      if (c.halyN !== c.hs.length || c.halyZ !== c.hs) { c.halyN = c.hs.length; c.halyZ = c.hs; c.haly = c.hs.filter((h) => h.ax !== undefined && this.net.near(h.ax, h.az, 14) < 13.9).map((h) => { const pts = []; for (let k = 0; k < h.n; k++) pts.push([h.g[2 * k], h.g[2 * k + 1]]); const q = { pts, c: [(h.x0 + h.x1) / 2, (h.z0 + h.z1) / 2], r: Math.hypot(h.x1 - h.x0, h.z1 - h.z0) / 2, y: h.top - 0.9 }; let v = 1e9; for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length], X = b[0] - a[0], Z = b[1] - a[1], t = Math.max(0, Math.min(1, ((h.ax - a[0]) * X + (h.az - a[1]) * Z) / (X * X + Z * Z || 1e-9))); v = Math.min(v, Math.hypot(a[0] + X * t - h.ax, a[1] + Z * t - h.az)); } q.nad = this.net.near(h.ax, h.az, 14) < v; return q; }); } o.push(...c.haly); }
    return o;
  }
  /** haly nad koľajami, ktoré zasahujú do štvorca, ako text */
  halyTu(a, b) { const x = (a + 0.5) * C, z = (b + 0.5) * C; return this.haly(x, z).filter((h) => Math.abs(h.c[0] - x) < h.r + C / 2 + 4 && Math.abs(h.c[1] - z) < h.r + C / 2 + 4).map((h) => Math.round(h.c[0]) + ',' + Math.round(h.c[1])).sort().join(';'); }
  /** domy sa kreslia neskôr než trať: štvorec, v ktorom potom stĺp alebo značka stojí v dome (alebo koľaj vedie halou), sa postaví znova */
  opravHaly() { const ch = this.land && this.land.ch; if (!ch) return; for (const [k, g] of this.loaded) { const u = g.userData; if (u.hasig === undefined || u.znova) continue; const [a, b] = k.split(',').map(Number); let n = 0; for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) { const c = ch.get(i + ',' + j); if (c && c.hs) n += c.hs.length; } if (n === u.hsr) continue; u.hsr = n; if (n && this.halyTu(a, b) !== u.hasig) { const v = (x, z) => Math.floor(x / C) === a && Math.floor(z / C) === b && this.haly(x, z).some((h) => odBudovy(h, x, z) < 0.1); if (this.haly((a + 0.5) * C, (b + 0.5) * C).some((h) => h.nad && Math.floor(h.c[0] / C) === a && Math.floor(h.c[1] / C) === b) || this.stlpy.some((q) => v(q.x, q.z)) || [...this.znG.values()].some((l) => l.some((q) => v(q[0], q[1])))) u.znova = 1; else u.hasig = this.halyTu(a, b); } return; } }
  /** cestné mosty nad koľajami v štvorci ako text */
  mostyTu(cx, cz) { const m = this.land && this.land.mosty; if (!m) return ''; const x0 = cx * C - 30, z0 = cz * C - 30, x1 = x0 + C + 60, z1 = z0 + C + 60; return [...new Set(m.pri((cx + 0.5) * C, (cz + 0.5) * C).filter((M) => M.Y && M.kol && M.B.some((p) => p[0] > x0 && p[0] < x1 && p[1] > z0 && p[1] < z1)).map((M) => Math.round(M.B[0][0]) + ',' + Math.round(M.B[0][1]) + ',' + Math.round(M.Y[M.na] * 4)))].sort().join(';'); }
  /** keď sa cestné mosty načítajú neskôr než trať, trakcia sa im prispôsobí; starý štvorec ostane, kým nie je hotový nový */
  opravMosty() { if (!this.land || !this.land.ch) return; for (const [k, g] of this.loaded) { const u = g.userData; if (u.mosig === undefined || u.znova) continue; const c = this.land.ch.get(k); if (!c || !c.mz || c.mz === u.mzr) continue; u.mzr = c.mz; const [a, b] = k.split(',').map(Number); if (this.mostyTu(a, b) !== u.mosig) u.znova = 1; return; } }
  /** chýba ešte mapa domov niekde v štvorci alebo tesne pri ňom? (štvorec môže ležať vo viacerých mapových dlaždiciach) */
  bezMapy(ox, oz) { return [-45, C + 45].some((a) => [-45, C + 45].some((b) => this.domMapa(ox + a, oz + b) === null)); }
  /** lampa pri koľaji by stála v dome alebo by jej pätka visela nad svahom či cestou pod traťou; kým krajina nie je hotová, false */
  lampaZle(x, z, y) { const l = this.land; if (!l || !l.ch || !l.at) return false; const a = l.at(x, z); return !!a && (y - 0.6 - a[0] > 2.4 || l.vDome(x, z, 0.1)); }
  /** trať býva hotová skôr než krajina: štvorec so zlou lampou sa raz postaví znova */
  opravLampy() {
    if (!this.land || !this.land.ch) return; for (const g of this.loaded.values()) { const u = g.userData, p = g.position; if (u.lampyOk || u.znova) continue; let caka = false, je = false; for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const c = this.land.ch.get(Math.floor((p.x + a * (C - 1)) / 200) + ',' + Math.floor((p.z + b * (C - 1)) / 200)); if (!c || !c.trees) caka = true; } if (caka) continue; u.lampyOk = true;
      g.traverse((m) => { if (je || !m.isInstancedMesh || m.name !== 'lampa') return; const e = m.instanceMatrix.array; for (let i = 0; i < m.count && !je; i++) je = this.lampaZle(e[16 * i + 12] + p.x, e[16 * i + 14] + p.z, e[16 * i + 13]); }); if (je) u.znova = 1; return; }
  }
  /** štvorec postavený skôr, než sa načítala mapa: ak jeho stožiar, lampa alebo veža vyšli v dome (lampa aj na ceste), postaví sa znova */
  opravStoziare() {
    for (const [k, g] of this.loaded) { if (!g.userData.bezMapy || this.bezMapy(g.position.x, g.position.z)) continue; g.userData.bezMapy = false; let zle = this.stlpy.some((q) => q.klic === g.userData.klic && (this.domMapa(q.x, q.z, 0.1) === true || this.cestaMapa(q.x, q.z, 0.4, 2.5) === true)) || this.brany.some((q) => q.klic === g.userData.klic && q.nohy.some((p) => this.domMapa(p[0], p[1], 0.1) === true)); /* aj stĺpy brán, tie môžu patriť susednému štvorcu */ const { x: gx, z: gz } = g.position; if (!zle) for (const l of this.znG.values()) { const [a, b] = l[0]; if (a > gx - 5 && a < gx + C + 5 && b > gz - 5 && b < gz + C + 5 && l.some((q) => this.domMapa(q[0], q[1], 0.1) === true || this.cestaMapa(q[0], q[1], 0.25, 2.5) === true)) { zle = true; break; } } /* značky */ g.traverse((m) => { if (zle || !m.isInstancedMesh || !['veza', 'lampa', 'mast', 'mast2', 'mreza', 'mreza2', 'kotva'].includes(m.name)) return; const e = m.instanceMatrix.array; for (let i = 0; i < m.count && !zle; i++) { const x = e[16 * i + 12] + g.position.x, z = e[16 * i + 14] + g.position.z; zle = this.domMapa(x, z, 0.1) === true || this.cestaMapa(x, z, 0.4, 2.5) === true; } });
      if (zle) g.userData.znova = 1; /* starý štvorec ostane, kým nie je hotový nový */ return; }
  }
  obj(d, x, z, y, r, h, o) { const u = this.up ? this.up.naj(d, x, z) : null; if (this.ED && !u) this.ED.push({ d, x, z, y, r, h, ...o }); return !!u; }
  dispose(g) { this.scene.remove(g); if (this.brany && g.userData.klic) { const F = (q) => q.klic !== g.userData.klic; this.brany = this.brany.filter(F); this.stlpy = (this.stlpy || []).filter(F); } g.traverse((o) => { if (o.geometry && o.geometry !== this.sleeperG && o.geometry !== this.mastG && o.geometry !== this.signG && !o.geometry.userData.spol) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); }); }

  /** návestidlá, ktorých stožiar stojí do r metrov od bodu */
  navPri(X, Z, r) { const o = []; for (let a = Math.floor((X - r) / 8); a <= Math.floor((X + r) / 8); a++) for (let b = Math.floor((Z - r) / 8); b <= Math.floor((Z + r) / 8); b++) for (const n of this.navG.get(a + ',' + b) || []) if (Math.hypot(n.x - n.fz * n.o - X, n.z + n.fx * n.o - Z) < r) o.push(n); return o; }

  put(x, z, kind, v) {
    const k = Math.floor(x / C) + ',' + Math.floor(z / C); if (this.robS && this.robS.k === k) this.zahod(); if (!this.pieces.has(k)) this.pieces.set(k, { runs: [], plats: [], blds: [], sigs: [], stops: [], decks: [], tubes: [], cross: [], zn: [] }); if (v) this.pieces.get(k)[kind].push(v); /* v = null: kus sa len postaví znova */
    const g = this.loaded.get(k); if (g) { this.dispose(g); this.loaded.delete(k); }
  }

  /** strhnutý most v misii: m = { e, a, b } úsek koľaje, na ktorom sa trať ani most nekreslí; null = trať je celá */
  nastavMedzeru(m) { const o = m || this.medzera; this.medzera = m; if (!o || !this.net.edges[o.e]) return; for (const s of [o.a, (o.a + o.b) / 2, o.b]) { const p = this.net.at(o.e, s); this.put(p.x, p.z, 'runs', null); } }

  /** pridá načítaný štvorec siete; vráti koľaje rozdelené na kúsky s výškou */
  add(edges, D) {
    const net = this.net, put = (a, b, c, d) => this.put(a, b, c, d);
    const res = edges.map((e) => {
      const P = [];
      for (let k = 0; k < e.n; k++) {
        if (k) { const L = e.s[k] - e.s[k - 1], m = Math.ceil(L / 25), c = []; for (let q = 1; q < m; q++) c.push(q / m); for (const b of [...e.br, ...e.tu]) for (const v of b) { const f = (v - e.s[k - 1]) / L; if (f > 0.001 && f < 0.999) c.push(f); } c.sort((a, b) => a - b); for (const f of c) P.push([e.x[k - 1] + (e.x[k] - e.x[k - 1]) * f, e.z[k - 1] + (e.z[k] - e.z[k - 1]) * f, e.s[k - 1] + L * f]); }
        P.push([e.x[k], e.z[k], e.s[k]]);
      }
      const inr = (l, v) => l.some((q) => v >= q[0] - 0.05 && v <= q[1] + 0.05);
      P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; p.push((b[0] - a[0]) / l, (b[1] - a[1]) / l, net.y(e.i, p[2]), inr(e.tu, p[2]) ? 2 : inr(e.br, p[2]) ? 1 : 0); });
      for (const [l, kind] of [[e.br, 'decks'], [e.tu, 'tubes']]) for (const q of l) if (!e.sp.some((v) => q[0] > v[0] - 5 && q[1] < v[1] + 5)) for (let a = q[0], n = Math.max(1, Math.ceil((q[1] - q[0]) / 180)), k = 0; k < n; k++) { const s0 = a + (q[1] - a) * k / n, s1 = a + (q[1] - a) * (k + 1) / n, p = net.at(e.i, (s0 + s1) / 2); put(p.x, p.z, kind, { e: e.i, a: s0, b: s1, p0: k === 0, p1: k === n - 1, L: q[1] - q[0], A: q[0], B: q[1] }); }
      let run = null, key = null;
      for (let i = 1; i < P.length; i++) { const mx = (P[i][0] + P[i - 1][0]) / 2, mz = (P[i][1] + P[i - 1][1]) / 2, k = Math.floor(mx / C) + ',' + Math.floor(mz / C); if (k !== key) { key = k; run = { e: e.i, pts: [P[i - 1]] }; put(mx, mz, 'runs', run); } run.pts.push(P[i]); }
      if (!e.kz) for (const k of [0, 1]) if (!net.links.has(e.i * 2 + k) && !OKRAJ.has(e.i * 2 + k)) { const p = net.at(e.i, k ? e.len : 0), f = k ? 1 : -1; put(p.x, p.z, 'stops', { y: net.y(e.i, k ? e.len : 0), x: p.x, z: p.z, fx: p.tx * f, fz: p.tz * f, main: e.main, id: e.i * 2 + k }); }
      return P;
    });
    const PER = D.pl.map((p) => { const q = net.pts(p.p), X = q.map((r) => r[0]), Z = q.map((r) => r[1]); return [Math.min(...X), Math.max(...X), Math.min(...Z), Math.max(...Z), q]; }), naPer = (x, z) => PER.some(([a, b, c, d, q]) => { if (x < a || x > b || z < c || z > d) return false; for (let i = 3; i < q.length; i += 2) if (vnutri([q[i - 3], q[i - 2], q[i], q[i - 1]], x, z)) return true; return false; });
    for (const s of D.sg) { const e = net.edges[s[0]], q = net.zu(s[0], s[1]), p = net.at(s[0], q), kind = opakovacia(s[5]) ? 'd' : s[3], o = odstup(net, p, s[2], { kind: s[3], ref: s[5], dwarf: s[4] }, s[7], naPer, (x, z) => this.navPri(x, z, 1).some((k) => (k.ref !== s[5] || k.kind !== kind) && (k.fx * p.tx + k.fz * p.tz) * s[2] > 0)), fx = p.tx * s[2], fz = p.tz * s[2], X = p.x - fz * o, Z = p.z + fx * o, n = { s: q, dir: s[2], kind, dwarf: s[4], ref: s[5], odhad: s[6], trat: tratove(s[3], s[5]), x: p.x, z: p.z, y: net.y(s[0], q), fx, fz, o };
      const sus = this.navPri(X, Z, 0.7), kopia = sus.find((k) => k.kind === n.kind && k.ref === n.ref && k.fx * fx + k.fz * fz > 0); if (kopia) n.kopia = 1; // to isté návestidlo zapísané na oboch koľajach spoja sa kreslí raz
      let l = this.navest.get(s[0]); if (!l) this.navest.set(s[0], l = []); l.push(n); if (kopia) continue; const m = { ...n }; n.m = m; const chrb = sus.find((k) => k.m && !k.m.par && k.fx * fx + k.fz * fz < 0 && tvarNav(k).stl.length + tvarNav(n).stl.length > 1 && !k.dwarf && !n.dwarf && k.kind !== 's' && n.kind !== 's');
      if (chrb) { chrb.m.par = chrb.par = 1; m.par = n.par = 2; this.put(chrb.x, chrb.z, 'sigs', null); } const g = Math.floor(X / 8) + ',' + Math.floor(Z / 8); if (!this.navG.has(g)) this.navG.set(g, []); this.navG.get(g).push(n); put(p.x, p.z, 'sigs', m);
      if (n.kind === 'd' && !opakovacia(n.ref)) { const [N, d] = upozornovadla(net.limit(s[0], q)), vod = /[LS]o\d*$/.test(n.ref) ? 10 : 0; for (let k = 1; k <= N; k++) { const u = q - s[2] * d * k; if (u < 1 || u > e.len - 1) break; const w = net.at(s[0], u); put(w.x, w.z, 'zn', { t: 'u', v: k + vod, x: w.x, z: w.z, y: net.y(s[0], u), fx: w.tx * s[2], fz: w.tz * s[2] }); } } }
    for (const x of D.x) { const e = net.edges[x[0]], q = net.zu(x[0], x[1]), p = net.at(x[0], q), o = { e: x[0], s: q, x: p.x, z: p.z, y: net.y(x[0], q), u: [x[2], x[3]], w: x[4], track: x[5], bar: x[6], bez: x[7] }; this.crossings.push(o); put(p.x, p.z, 'cross', o); }
    for (const [i, s5, d, t, v] of D.zn || []) { const s = net.zc(i, s5 / 1e5 * net.edges[i].c[net.edges[i].n - 1]), p = net.at(i, s); put(p.x, p.z, 'zn', { t, v, x: p.x, z: p.z, y: net.y(i, s), fx: p.tx * d, fz: p.tz * d }); }
    for (const e of edges) for (const [m, d, t] of navestiPrudu(net, e)) { const s = Math.max(0, Math.min(e.len, m)), p = net.at(e.i, s); put(p.x, p.z, 'zn', { t, v: 0, x: p.x, z: p.z, y: net.y(e.i, s), fx: p.tx * d, fz: p.tz * d }); }
    for (const [i, v0, sg] of D.km || []) { const e = net.edges[i]; for (let s = sg > 0 ? (100 - v0 % 100) % 100 : v0 % 100; s < e.c[e.n - 1]; s += 100) { const v = Math.round((v0 + sg * s) / 100) * 100, q = net.zc(i, s), p = net.at(i, q); if (v >= 0) put(p.x, p.z, 'zn', { t: 'km', v, x: p.x, z: p.z, y: net.y(i, q), fx: p.tx, fz: p.tz }); } }
    for (const p of D.pl) this.wait.push(['p', p]); for (const b of D.b) if (!PREDLOHY[net.stations[b.s].name]) this.wait.push(['b', b]); this.predlohy();
    this.wait = this.wait.filter(([t, d]) => { // výšku dá susedná koľaj, tá môže byť v ďalšom štvorci
      const q = net.pts(d.p), y0 = net.yNear(q[0][0], q[0][1], t === 'p' ? 20 : 90); if (y0 === null) return true;
      if (t === 'p') { const rows = []; for (let i = 0; i < q.length; i += 2) rows.push([...q[i], ...q[i + 1], (net.yNear((q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2, 20) ?? y0) - (net.stations[d.s].rz < 900 ? 0.23 : 0)]); /* lesná železnica má nízke nástupištia */ const p = { st: d.s, rows, n: d.n, k: d.k }; this.platforms.push(p); this.konceNastupista(p); for (let i = 1; i < rows.length; i++) { const a = rows[i - 1], b = rows[i]; put((a[0] + b[2]) / 2, (a[1] + b[3]) / 2, 'plats', { p, i }); } }
      else { const c = q.reduce((a, r) => [a[0] + r[0] / q.length, a[1] + r[1] / q.length], [0, 0]), b = { st: d.s, l: d.l, pts: q, c, r: Math.max(...q.map((r) => Math.hypot(r[0] - c[0], r[1] - c[1]))), y: net.yNear(c[0], c[1], 90) ?? y0 }; b.nad = this.podBudovou(q); this.buildings.push(b); if (!b.nad) this.svetlaBudovy(q, (x, z) => this.lamps.push([x, z, b.y - 1.5])); put(c[0], c[1], 'blds', b); }
      return false;
    });
    return res;
  }

  /** preddefinované stanice (modely/stanice) a stavby (modely/stavby), ktorých koľaje sú už načítané */
  /** oba konce nástupišťa pri každej koľaji pre návod, kde zastať (this.konce); značka tam nestojí, návesť Koniec nástupišťa nie je pri žiadnej stanici doložená */
  konceNastupista(p) {
    const net = this.net, R = p.rows, n = R.length; if (n < 2) return; for (const [r, q] of [[R[0], R[1]], [R[n - 1], R[n - 2]]]) for (const k of [0, 2]) {
      const l = Math.hypot(r[k] - q[k], r[k + 1] - q[k + 1]) || 1, vx = (r[k] - q[k]) / l, vz = (r[k + 1] - q[k + 1]) / l, X = r[k] + vx * 1.3, Z = r[k + 1] + vz * 1.3; let b = null, m = 2.6; for (const s of net.around(X, Z, 3)) { const dx = s[4] - s[2], dz = s[5] - s[3], L = Math.hypot(dx, dz) || 1e-9, t = Math.max(0, Math.min(1, ((X - s[2]) * dx + (Z - s[3]) * dz) / (L * L))), d = Math.hypot(s[2] + dx * t - X, s[3] + dz * t - Z); if (d < m) { m = d; b = { e: s[0], s: net.edges[s[0]].s[s[1] - 1] + L * t, x: s[2] + dx * t, z: s[3] + dz * t, d: dx * vx + dz * vz > 0 ? 1 : -1, tx: dx / L, tz: dz / L }; } }
      if (!b || this.konce.some((c) => c.e === b.e && c.d === b.d && Math.abs(c.s - b.s) < 40 || Math.hypot(c.x - b.x, c.z - b.z) < 40 && Math.abs((c.x - b.x) * b.tz - (c.z - b.z) * b.tx) < 1 && (c.tx * b.tx + c.tz * b.tz) * c.d * b.d > 0.7)) continue; this.konce.push({ e: b.e, s: b.s, d: b.d, st: p.st, x: b.x, z: b.z, tx: b.tx, tz: b.tz });
    }
  }
  /** stojí bod na nástupišti? */
  naNastupisti(x, z) { return this.platforms.some((p) => { for (let i = 1; i < p.rows.length; i++) { const a = p.rows[i - 1], c = p.rows[i]; if (Math.abs(a[0] - x) + Math.abs(a[1] - z) < 90 && vnutri([[a[0], a[1]], [a[2], a[3]], [c[2], c[3]], [c[0], c[1]]], x, z)) return true; } return false; }); }
  predlohy() {
    const net = this.net; for (const m of [...Object.values(PREDLOHY), ...STAVBY]) {
      if (this.predl.has(m)) continue; const st = m.druh ? -1 : net.stations.findIndex((s) => s.name === m.nazov); if (!m.druh && (st < 0 || !net.stations[st].on.length)) continue; const x = net.X(m.p[0]), z = net.Z(m.p[1]), ok = !m.priprav || m.priprav(net), y = !ok ? null : m.nm ? m.nm - net.raw.h0 : net.yNear(x, z, m.dosah || 40); if (y === null) continue; this.predl.add(m);
      const L = Math.hypot(...m.os), ux = m.os[0] / L, uz = m.os[1] / L, W = (u, v) => [x + u * ux - v * uz, z + u * uz + v * ux], pts = m.obrys.map((q) => W(...q)), stred = ([a, b, c, d]) => W((a + b) / 2, (c + d) / 2), ob = (q) => [x, z, ux, uz, ...q];
      if (st < 0 && (!m.oblast || m.nasypka !== undefined) && Math.max(...m.obrys.map((q) => Math.hypot(...q))) < 40) this.stavby.push(pts);
      for (const q of m.casti) { const [a, b, c, d] = q; this.buildings.push({ st, l: m.podlazia, pts: [[a, c], [b, c], [b, d], [a, d]].map((k) => W(...k)), c: stred(q), r: Math.hypot(b - a, d - c) / 2, y, ob: ob(q) }); }
      for (const [a, b, e, d, h] of m.plochy || []) this.plochy.push({ c: stred([a, b, e, d]), r: Math.hypot(b - a, d - e) / 2, y: y + h, ob: ob([a, b, e, d]) });
      for (const [u0, v0, u1, v1, w, h] of m.pasy || []) { const a = W(u0, v0), b = W(u1, v1), l = Math.hypot(b[0] - a[0], b[1] - a[1]); this.plochy.push({ c: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], r: l / 2 + w, y: y + h, ob: [a[0], a[1], (b[0] - a[0]) / l, (b[1] - a[1]) / l, 0, l, -w, w] }); } // rovný pás pozdĺž čiary, napríklad koruna hrádze
      if (m.dlazba) { const [a, b, e, d, h] = m.dlazba; this.dlazby.push({ ob: ob([a, b, e, d]), y: y + h }); } // spevnená plocha pri koľaji, chodci idú po nej
      for (const q of m.skryte || []) this.skryte.push(W(...q)); // prístrešky, ktoré má mapa zapísané ako budovy, sa nekreslia ako domy
      for (const q of m.stropy || []) this.stropy.push({ ob: ob(q.slice(0, 4)), y: y + q[4] }); // hala nad koľajami: pod ňou nestoja stožiare, trolej visí zo stropu
      for (const q of m.uzemia || []) this.oblasti.push(q.map((k) => W(...k))); // ďalšie plochy patriace k stavbe (letisková dráha): bez stromov a domov z mapy
      for (const q of m.povrch || []) { const P = (q.pts || q.ciara).map((k) => W(...k)), xs = P.map((k) => k[0]), zs = P.map((k) => k[1]), w = q.w || 0; this.povrchy.landuse.push({ t: q.pts ? 3 : 2, c: 'povrch', s: '', b: '', h: 0, w, farba: q.farba, maska: q.maska, r: [Float32Array.from(P.flat())], x0: Math.min(...xs) - w, x1: Math.max(...xs) + w, z0: Math.min(...zs) - w, z1: Math.max(...zs) + w }); } // farba zeme pod stavbou (pokosená dráha, vychodená tráva)
      if (m.oblast) { this.oblasti.push(pts); if (m.bezMostov) this.bezMostov.push(pts); } // v oblasti sa domy z mapy nekreslia, má vlastné modely
      if (m.kruh) this.plochy.push({ c: [x, z], r: m.kruh[0], y: y + m.kruh[1], ob: ob([-m.kruh[0], m.kruh[0], -m.kruh[0], m.kruh[0]]), kruh: m.kruh[0] }); // kruhová jama točne
      for (const [a, b, e, d, h] of m.jamy || []) this.plochy.push({ c: stred([a, b, e, d]), r: Math.hypot(b - a, d - e) / 2, y: y + h, ob: ob([a, b, e, d]), jama: 1 });
      if (m.plocha) this.plochy.push({ c: stred(m.plocha), r: Math.hypot(m.plocha[1] - m.plocha[0], m.plocha[3] - m.plocha[2]) / 2, y: y + m.zem, ob: ob(m.plocha) }); if (m.dominanta) this.domin.push([x, z, m.dominanta]); const c = m.stred ? W(...m.stred) : stred(m.casti[0]); this.put(c[0], c[1], 'blds', { st, l: m.podlazia, pts, c, r: Math.max(...pts.map((p) => Math.hypot(p[0] - c[0], p[1] - c[1]))), y, m, x, z, ux, uz });
    }
  }
  /** stožiare a lampy, ktoré sú súčasťou modelu alebo okolia stanice (Stavbar.zvisle), pre stromy v krajine; W = z miestnych súradníc do sveta */
  zapisStlpy(k, b, W) { if (b.zvisle.length) this.ine.set(k, b.zvisle.map(([x, z]) => W(x, z))); else this.ine.delete(k); }
  * predloha(glowN, G, x, ox, oz) {
    const M = materialy(), { G: g, b, o, t, svetla, lampy } = x.m.postav(x.m.nazov, textMat); if (!x.m.vchody) x.m.vchody = vchody(); if (b.valce) osadKominy(g, b); if (b.zvisle) this.zapisStlpy(x.m, b, (u, v) => [x.x + u * x.ux - v * x.uz, x.z + u * x.uz + v * x.ux]); yield; for (const [u, h, v, zem] of lampy || []) this.LA.push([x.x - ox + u * x.ux - v * x.uz, h, x.z - oz + u * x.uz + v * x.ux, -0.17, zem && zem.map(([a, e, c]) => [x.x - ox + a * x.ux - c * x.uz, x.y + e, x.z - oz + a * x.uz + c * x.ux])]); /* zem = štyri rohy osvetlenej plochy, keď nie je v rovine modelu */ for (const [q, m] of [[b, this.m.stat], [o, M.omietka], [t, M.tehla]]) { const e = new THREE.Mesh(q.build(), m); if (!e.geometry.attributes.position.count) continue; naMiesto(e.geometry, x, ox, oz); e.castShadow = e.receiveShadow = true; G.add(e); yield; } // priamo vo štvorci a už natočené, aby sa budovy s rovnakým materiálom kreslili naraz (baliky.js)
    g.position.set(x.x - ox, 0, x.z - oz); g.rotation.y = Math.atan2(-x.uz, x.ux); G.add(g); for (const [u, h, v, w, d, vy] of svetla) glowN.box(x.x - ox + u * x.ux - v * x.uz, h, x.z - oz + u * x.uz + v * x.ux, w, vy || 0.05, d, 0xffedc4, g.rotation.y);
  }

  /** idú popod budovu koľaje? (napríklad hala nad traťou v Poprade); cez = len také, čo budovou prechádzajú, nie depá s koľajou dnu */
  podBudovou(P, cez) {
    const xs = P.map((p) => p[0]), zs = P.map((p) => p[1]), net = this.net, c = net.cell, X0 = Math.min(...xs), X1 = Math.max(...xs), Z0 = Math.min(...zs), Z1 = Math.max(...zs);
    for (let i = Math.floor(X0 / c); i <= Math.floor(X1 / c); i++) for (let j = Math.floor(Z0 / c); j <= Math.floor(Z1 / c); j++) for (const [e, , x0, z0, x1, z1] of net.grid.get(i + ',' + j) || []) { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 3) || 1; for (let k = 0; k <= n; k++) if (vnutri(P, x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n)) { const E = net.edges[e]; if (E.tu.length) { let m = 1e9, sk = 0; for (let q = 0; q < E.n; q++) { const d = Math.hypot(E.x[q] - x0, E.z[q] - z0); if (d < m) { m = d; sk = E.s[q]; } } if (E.tu.some((t) => sk >= t[0] - 5 && sk <= t[1] + 5)) continue; } if (!cez || E.main || (!vnutri(P, E.x[0], E.z[0]) && !vnutri(P, E.x[E.n - 1], E.z[E.n - 1]))) return true; } }
    return false;
  }

  /** funkcia, ktorá povie, či je bod na nástupišti alebo v budove; null = v okolí nič nie je */
  obr = new WeakMap(); // obdĺžnik okolo nástupišťa
  /** budovy, ktoré môžu byť do 95 m od bodu; celý zoznam má tisíce budov z celého Slovenska a prechádzať ho pri každom strome, dome a stožiari brzdilo hru */
  budPri(x, z) {
    const B = this.buildings; let g = this.budG; if (!g || g.B !== B || g.n > B.length) g = this.budG = { B, n: 0, M: new Mriezka() };
    for (; g.n < B.length; g.n++) { const b = B[g.n], d = b.r + 95, a1 = Math.floor((b.c[0] + d) / 128), c1 = Math.floor((b.c[1] + d) / 128); for (let a = Math.floor((b.c[0] - d) / 128); a <= a1; a++) for (let c = Math.floor((b.c[1] - d) / 128); c <= c1; c++) { const l = g.M.na(a, c); if (l) l.push(b); else g.M.set(a + ',' + c, [b]); } }
    return g.M.na(Math.floor(x / 128), Math.floor(z / 128)) || PRAZDNE;
  }
  /** leží bod v areáli s vlastným modelom? */
  vOblasti(x, z) {
    const O = this.oblasti; let g = this.oblG; if (!g || g.O !== O || g.H.length > O.length) g = this.oblG = { O, H: [] };
    for (let i = g.H.length; i < O.length; i++) { const h = [1e9, -1e9, 1e9, -1e9]; for (const q of O[i]) { h[0] = Math.min(h[0], q[0]); h[1] = Math.max(h[1], q[0]); h[2] = Math.min(h[2], q[1]); h[3] = Math.max(h[3], q[1]); } g.H.push(h); }
    for (let i = 0; i < O.length; i++) { const h = g.H[i]; if (x >= h[0] && x <= h[1] && z >= h[2] && z <= h[3] && vnutri(O[i], x, z)) return true; } return false;
  }
  blocked(x, z, r) {
    const dos = r + 12, pl = this.platforms.filter((p) => { let o = this.obr.get(p); if (!o || o.n !== p.rows.length) { o = { n: p.rows.length, a: 1e9, b: -1e9, c: 1e9, d: -1e9 }; for (const q of p.rows) { o.a = Math.min(o.a, q[0]); o.b = Math.max(o.b, q[0]); o.c = Math.min(o.c, q[1]); o.d = Math.max(o.d, q[1]); } this.obr.set(p, o); } return x > o.a - dos && x < o.b + dos && z > o.c - dos && z < o.d + dos; }).filter((p) => p.rows.some((q) => Math.hypot(q[0] - x, q[1] - z) < r + 12)), bl = (r <= 85 ? this.budPri(x, z) : this.buildings).filter((b) => Math.hypot(b.c[0] - x, b.c[1] - z) < b.r + r + 10);
    if (!pl.length && !bl.length) return null;
    return (u, w, m = 0.4) => {
      for (const b of bl) if (odBudovy(b, u, w) < m) return true;
      for (const p of pl) for (let i = 1; i < p.rows.length; i++) {
        const a = p.rows[i - 1], c = p.rows[i], ax = (a[0] + a[2]) / 2, az = (a[1] + a[3]) / 2, bx = (c[0] + c[2]) / 2, bz = (c[1] + c[3]) / 2, dx = bx - ax, dz = bz - az, ll = dx * dx + dz * dz;
        const k = Math.max(0, Math.min(1, ((u - ax) * dx + (w - az) * dz) / ll));
        if (Math.hypot(ax + dx * k - u, az + dz * k - w) < Math.hypot(a[0] - a[2], a[1] - a[3]) / 2 + m) return true;
      }
      return false;
    };
  }

  sweep(runs, prof, ox, oz, uvs) { // profil [[odstup, výška, odstup, výška], …]
    const p = [], n = [], uv = [], ix = [];
    for (const r of runs) for (const [o0, y0, o1, y1] of prof) {
      const l = Math.hypot(o1 - o0, y1 - y0), no = -(y1 - y0) / l, ny = (o1 - o0) / l, b = p.length / 3;
      r.pts.forEach((q, i) => {
        const rx = -q[4], rz = q[3]; // vpravo od smeru hrany
        for (const [o, y] of [[o0, y0], [o1, y1]]) { p.push(q[0] - ox + rx * o, y + q[5], q[1] - oz + rz * o); n.push(rx * no, ny, rz * no); if (uvs) uv.push((q[0] - ox + rx * o) / 2.5, (q[1] - oz + rz * o) / 2.5); }
        if (i) { const k = b + i * 2; ix.push(k - 2, k - 1, k, k - 1, k + 1, k); }
      });
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); if (uvs) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
  }

  /** postaví štvorec naraz */
  build(key) { this.zahod(); const it = this.stavaj(key); for (;;) { const q = it.next(); if (q.done) return q.value; } }
  /** rozrobený štvorec sa zahodí: pribudli mu koľaje, alebo treba stavať naraz */
  zahod() { const r = this.robS; this.robS = null; if (r && r.G) this.dispose(r.G); }
  /** postaví štvorec po krokoch, aby príprava stanice nezastavila obraz; do scény sa pridá až hotový */
  * stavaj(key) {
    const sada = {}, SD = (v) => { const k = this.vrstvy ? v : 'vse'; return sada[k] || (sada[k] = { b: new Builder(), glow: new Builder(), glowN: new Builder(), T: new Cisla(), zb: new Builder(), zT: new Cisla(), LA: [], v }); };
    const d = this.pieces.get(key), [cx, cz] = key.split(',').map(Number), ox = cx * C, oz = cz * C, G = new THREE.Group(); G.position.set(ox, 0, oz); G.userData.bezMapy = this.bezMapy(ox, oz); if (this.robS) this.robS.G = G;
    const add = (g, m, cast, recv = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = recv; G.add(o); return o; };
    /* v editore má každá vrstva vlastné siete, v hre je všetko spolu */ const vo = (v, fn) => { const q = SD(v), n = G.children.length; this.T = q.T; this.LA = q.LA; fn(q.b, q.glow, q.glowN); if (this.vrstvy) for (let j = n; j < G.children.length; j++) G.children[j].traverse((o) => o.layers.set(VR[v])); };
    const voP = function* (v, fn) { const q = SD(v), n = G.children.length; this.T = q.T; this.LA = q.LA; yield* fn.call(this, q.b, q.glow, q.glowN); if (this.vrstvy) for (let j = n; j < G.children.length; j++) G.children[j].traverse((o) => o.layers.set(VR[v])); }.bind(this); // to isté po krokoch
    this.ED = this.vrstvy ? (G.userData.ed = []) : null;
    const MZ = this.medzera, RN = (MZ ? bezMedzery(d.runs, MZ) : d.runs).filter((r) => !uzka(this.net.edges[r.e])), RU = d.runs.filter((r) => uzka(this.net.edges[r.e]));
    if (RU.length) yield* voP('kolaje', function* () { yield* uzkeKolaje(this, RU, G, ox, oz, add); });
    if (RN.length) yield* voP('kolaje', function* () {
      add(this.sweep(RN, this.lahky ? [[-3.1, GROUND_Y - 0.05, -1.95, -0.2], [-1.95, -0.2, 1.95, -0.2], [1.95, -0.2, 3.1, GROUND_Y - 0.05]] : [[-3.15, GROUND_Y - 0.06, -2.7, -0.55], [-2.7, -0.55, -1.95, -0.2], [-1.95, -0.2, 1.95, -0.2], [1.95, -0.2, 2.7, -0.55], [2.7, -0.55, 3.15, GROUND_Y - 0.06]] /* PC: strmší bok lôžka a pod ním plochá päta násypu, na Mobile pôvodný jednoduchý tvar */, ox, oz, true), this.m.ballast, false);
      yield; const R = 0.7535, top = [], side = [];
      for (const s of [-R, R]) { top.push([s - 0.036, 0, s + 0.036, 0]); if (TYCE.hrube) side.push([s - 0.036, -0.17, s - 0.036, 0], [s + 0.036, 0, s + 0.036, -0.17]); /* Mobil: koľajnica bez profilu */ else side.push([s - 0.036, -0.045, s - 0.036, 0], [s - 0.012, -0.15, s - 0.012, -0.045], [s - 0.072, -0.17, s - 0.012, -0.145], [s + 0.036, 0, s + 0.036, -0.045], [s + 0.012, -0.045, s + 0.012, -0.15], [s + 0.012, -0.145, s + 0.072, -0.17]); }
      add(this.sweep(RN, top, ox, oz), this.m.top, false); yield; add(this.sweep(RN, side, ox, oz), this.m.side, false);
      // podvaly
      const S = [], q = new THREE.Quaternion(), m = new THREE.Matrix4(), one = new THREE.Vector3(1, 1, 1), v = new THREE.Vector3();
      for (const r of RN) {
        yield; const e = this.net.edges[r.e];
        for (let i = 1; i < r.pts.length; i++) {
          const a = r.pts[i - 1], b = r.pts[i], L = b[2] - a[2], h = Math.atan2(b[0] - a[0], b[1] - a[1]);
          for (let s = Math.ceil(a[2] / 0.61) * 0.61; s < b[2]; s += 0.61) { const k = (s - a[2]) / L; S.push([a[0] + (b[0] - a[0]) * k - ox, a[5] + (b[5] - a[5]) * k - 0.002 * (r.e % 6), a[1] + (b[1] - a[1]) * k - oz, h, e.main, Math.atan2(a[5] - b[5], L)]); }
        }
      }
      const sl = new THREE.InstancedMesh(this.sleeperG, this.m.sleeper, S.length), cA = new THREE.Color(0x8d8a83);
      const eu = new THREE.Euler(0, 0, 0, 'YXZ'); for (let i = 0; i < S.length; i++) { const s = S[i]; if (!(i & 255)) yield; q.setFromEuler(eu.set(s[5], s[3], 0)); m.compose(v.set(s[0], s[1], s[2]), q, one); sl.setMatrixAt(i, m); sl.setColorAt(i, cA); }
      sl.receiveShadow = true; yield; sl.computeBoundingSphere(); G.add(sl); G.userData.sleepers = sl;
    }); if (d.runs.length) { this.SL = []; G.userData.klic = key + '#' + (this.poradie = (this.poradie || 0) + 1); G.userData.mosig = this.mostyTu(cx, cz); G.userData.hasig = this.halyTu(cx, cz); yield; yield* voP('trakcia', (b) => trolej(this, b, d.runs, G, ox, oz, G.userData.klic, key)); }
    const SL = this.SL || []; this.SL = null;
    yield* voP('kolaje', function* (b) { for (const p of d.decks) { if (!MZ || p.e !== MZ.e || p.b < MZ.a || p.a > MZ.b) this.deck(b, p, ox, oz); yield; } for (const p of d.tubes) { this.tube(G, p, ox, oz); yield; } });
    yield* voP('stanice', function* (b, glow, glowN) { for (const p of d.plats) { this.platform(b, glowN, G, p, ox, oz); yield; } });
    const zdvih = (n, y) => { for (let j = n; j < this.LA.length; j++) { const q = this.LA[j]; q[1] += y; if (!q[4]) q[3] += y; } }; // lampy na budove idú do výšky s ňou
    const upP = (v, y, fn) => voP(v, function* (b, glow, glowN) { const m = [b, glow, glowN].map((q) => q.p.length), k = G.children.length, nl = this.LA.length; yield* fn.call(this, b, glow, glowN); [b, glow, glowN].forEach((q, i) => { for (let j = m[i] + 1; j < q.p.length; j += 3) q.p[j] += y; }); for (let j = k; j < G.children.length; j++) G.children[j].position.y += y; zdvih(nl, y); });
    const up = (v, y, fn) => vo(v, (b, glow, glowN) => { const m = [b, glow, glowN].map((q) => q.p.length), k = G.children.length, nl = this.LA.length; fn(b, glow, glowN); [b, glow, glowN].forEach((q, i) => { for (let j = m[i] + 1; j < q.p.length; j += 3) q.p[j] += y; }); for (let j = k; j < G.children.length; j++) G.children[j].position.y += y; zdvih(nl, y); });
    for (const x of d.blds) { yield; if (x.m && x.m.naZemi && this.land) { const q = this.land.at(x.x ?? x.c[0], x.z ?? x.c[1]); if (q) x.y = q[0]; } /* drobnosť na vrchole stojí na zemi, ktorú hráč vidí: terén je podľa stupňa grafiky inak podrobný a pevná výška by ju zapustila */ if (!this.obj(x.st < 0 ? 'stavba' : 'stanica', x.c[0], x.c[1], x.y + (x.nad ? 7.3 : -1), x.r, x.l * 3.5 + 2, { pts: x.pts, st: x.st, meno: x.m && x.m.nazov })) yield* upP('stanice', x.y, function* (b, glow, glowN) { if (x.m) yield* this.predloha(glowN, G, x, ox, oz); else this.building(b, glowN, G, x, ox, oz); }); } yield;
    for (const s of d.sigs) { this.obj('navestidlo', s.x - s.fz * (s.o || 2.36), s.z + s.fx * (s.o || 2.36), s.y, 0.7, s.dwarf ? 1 : 5.6, { kind: s.kind, ref: s.ref }); up('navestidla', s.y, (b, glow) => this.signal(b, glow, s, ox, oz)); yield; }
    for (const s of d.stops) this.obj('zarazadlo', s.x, s.z, s.y - 0.5, 1.6, 2); for (const [l, k] of [[d.decks, 'most'], [d.tubes, 'tunel']]) for (const q of l) { const p = this.net.at(q.e, (q.a + q.b) / 2); this.obj(k, p.x, p.z, this.net.y(q.e, (q.a + q.b) / 2) - 1.8, 2.6, k === 'most' ? 1.6 : 8, { dl: q.L }); }
    for (const s of d.stops) up('kolaje', s.y, (b) => this.buffer(b, s, ox, oz));
    vo('trakcia', (b, glow, glowN) => { for (const [x, y, z] of SL) glowN.box(x, y, z, 0.36, 0.05, 0.36, 0xffe2ae); });
    { const q = SD('navestidla'); for (const z of d.zn) { znacka(q.zb, q.zT, z, this, ox, oz); yield; } }
    G.userData.lamps = [];
    for (const q of Object.values(sada)) yield* voP(q.v, function* () {
      if (q.LA.length) G.add(lampy(q.LA.map((q) => [q[0], q[1], q[2], q[4] || [0, 0, 0, 0].fill(q[3] - 0.14)])));
      yield; if (!q.T.empty) add(q.T.build(), cisloMat(), false); for (const [c, m] of [[q.zb, this.m.znacka], [q.zT, cisloMat()]]) if (!c.empty) { yield; (G.userData.znacky || (G.userData.znacky = [])).push(add(c.build(), m, false, false)); } /* bez tieňov: okraj tieňa by na malej doske preblikával */ yield; if (!q.b.empty) { const g = q.b.build(); if (TYCE.hrube) { yield; drobneNaKoniec(g); } add(g, this.m.stat, true); } yield; if (!q.glow.empty) add(q.glow.build(), this.m.glow, false, false);
      if (!q.glowN.empty) { const o = add(q.glowN.build(), this.m.glow, false, false); o.visible = this.night > 0.4; G.userData.lamps.push(o); }
    });
    this.ED = null;
    return G;
  }

  tube(G, d, ox, oz) { // tunel: klenba, steny a portál; pri dvojkoľajke spoločný priestor
    if (jeBana(this.net.edges[d.e])) return chodba(this, G, d, ox, oz);
    const net = this.net, L = d.b - d.a, n = Math.max(1, Math.ceil(L / 12)), Q = [], m = net.at(d.e, (d.a + d.b) / 2), side = (s) => net.near(m.x - m.tz * s * 4.4, m.z + m.tx * s * 4.4, 3, d.e) < 2.4, A = [[0, 6.7], [1.4, 6.5], [2.5, 5.8], [3.1, 4.4], [3.3, 2.2], [3.3, -0.62]], O = [[0, 6.7], [2.5, 6.7]], b = new Builder(), pf = [...(side(-1) ? O : A)].reverse().map(([x, y]) => [-x, y]).concat((side(1) ? O : A).slice(1));
    for (let i = 0; i <= n; i++) { const s = d.a + L * i / n, p = net.at(d.e, s); Q.push({ x: p.x - ox, z: p.z - oz, y: net.y(d.e, s), rx: -p.tz, rz: p.tx, tx: p.tx, tz: p.tz }); }
    const at = (q, o, y, f = 0) => [q.x + q.rx * o + q.tx * f, q.y + y, q.z + q.rz * o + q.tz * f];
    for (let i = 1; i <= n; i++) { const p = Q[i - 1], q = Q[i]; for (let k = 1; k < pf.length; k++) b.quad(at(p, ...pf[k - 1]), at(p, ...pf[k]), at(q, ...pf[k]), at(q, ...pf[k - 1]), i % 2 ? 0x57534d : 0x5e5a53); b.quad(at(p, -3.3, -0.62), at(q, -3.3, -0.62), at(q, 3.3, -0.62), at(p, 3.3, -0.62), 0x443f38); }
    const pb = new Builder(), koniec = (s) => [...net.around(net.at(d.e, s).x, net.at(d.e, s).z, 1)].some(([e]) => e !== d.e && net.edges[e].tu.some((u) => u[0] < 1.5 || u[1] > net.edges[e].len - 1.5)); // tunel cez spoj dvoch hrán nemá uprostred portál
    const g = (v) => { const e = v[1] > 5 ? 1.9 : 1.2; return [v[0] * (1 + 1.3 / Math.max(3.3, Math.abs(v[0]) + 0.01) * (Math.abs(v[0]) > 1 ? 1 : 0.4)), v[1] > 0 ? v[1] + (v[1] > 4 ? e : 0) : v[1] - 1]; };
    for (const [q, on, f] of [[Q[0], d.p0, -0.4], [Q[n], d.p1, 0.4]]) if (on && !((f < 0 ? d.a < 1.5 : d.b > net.edges[d.e].len - 1.5) && koniec(f < 0 ? d.a : d.b))) { for (let k = 1; k < pf.length; k++) { const a = pf[k - 1], c = pf[k], a2 = g(a), c2 = g(c); pb.quad(at(q, ...a, f), at(q, ...c, f), at(q, ...c2, f), at(q, ...a2, f), 0x9a9384); pb.quad(at(q, ...a2, f), at(q, ...c2, f), at(q, ...c2, -f * 3), at(q, ...a2, -f * 3), 0x8a8478); pb.quad(at(q, ...a, f), at(q, ...c, f), at(q, ...c, 0), at(q, ...a, 0), 0x6a655a); } mur(pb, at, q, Math.sign(f), pf, g, (o) => net.near(q.x + ox + q.rx * o, q.z + oz + q.rz * o, 3.4, d.e) > 3); }
    const o = new THREE.Mesh(b.build(), this.m.tube || (this.m.tube = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }))); o.castShadow = true; G.add(o);
    if (pb.p.length) { const m = new THREE.Mesh(pb.build(), this.m.portal || (this.m.portal = Object.assign(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), { defines: { MYTN_VON: '' } }))); m.castShadow = true; m.userData.portal = 1; G.add(m); }
  }

  /** piliere železničných mostov do r metrov od miesta, pre skúšku tools/skusky/mosty-vzduch.py */
  oporyTrate(x, z, r) { const o = []; for (const e of this.net.list) for (const [A, B] of e.br) if (B - A > 34) for (const q of piliereTrat(this.net, e.i, A, B)) if (Math.hypot(q.x - x, q.z - z) < r) o.push({ x: q.x, z: q.z, y0: q.y - HLBKA }); return o; }
  deck(b, d, ox, oz) { // železničný most: nosník, zábradlie, piliere
    const L = d.b - d.a, n = Math.max(1, Math.ceil(L / 8)), net = this.net, W = 2.5, Q = []; for (let i = 0; i <= n; i++) { const s = d.a + L * i / n, p = net.at(d.e, s); Q.push({ x: p.x - ox, z: p.z - oz, y: net.y(d.e, s), rx: -p.tz, rz: p.tx }); }
    const at = (q, o, y) => [q.x + q.rx * o, q.y + y, q.z + q.rz * o], c = 0x8f8b82, g = 0x5a6a5c, pod = Q.some((q) => net.vedla(q.x + ox, q.z + oz, q.y, 4, d.e, true) < 4), h = L > 14 && !pod ? -1.75 : -1.25; // nad inou koľajou nižší nosník, aby sa pod most zmestil trolej
    for (let i = 1; i <= n; i++) { const p = Q[i - 1], q = Q[i];
      b.quad(at(p, -W, -0.5), at(p, W, -0.5), at(q, W, -0.5), at(q, -W, -0.5), c); b.quad(at(p, W, h), at(p, -W, h), at(q, -W, h), at(q, W, h), c); b.quad(at(p, -W, h), at(p, -W, -0.1), at(q, -W, -0.1), at(q, -W, h), c); b.quad(at(p, W, -0.1), at(p, W, h), at(q, W, h), at(q, W, -0.1), c);
      for (const s of [-W, W]) { const near = net.vedla(p.x + ox + p.rx * s * 1.7, p.z + oz + p.rz * s * 1.7, p.y, 4, d.e); if (near < 2.6) continue; b.rod(at(p, s, -0.1), at(p, s, 1.0), 0.03, g, 5); for (const y of [0.5, 1.0]) b.rod(at(p, s, y), at(q, s, y), 0.024, g, 5); } }
    for (const [q, on] of [[Q[0], d.p0], [Q[n], d.p1]]) if (on) { const v = net.vedla(q.x + ox, q.z + oz, q.y, 6, d.e, true) < 6 ? 9.4 : 20; /* krátky most vo vysokom násype má opory až po cestu */ b.box(q.x, q.y - 0.6 - v / 2, q.z, 5.4, v, 1.2, 0x9a958a, Math.atan2(-q.rz, q.rx)); }
    const Z = znamyTrat(net, d.e, d.A, d.B); if (Z) priehrada(b, net, d.e, d.A, d.B, d.a, d.b, Z, ox, oz); for (const q of piliereTrat(net, d.e, d.A, d.B)) if (q.s >= d.a && q.s < d.b) pilierTrat(b, q, ox, oz, 0x9a958a);
  }

  platform(b, glow, G, { p, i }, ox, oz) {
    const ot = (q) => [q[2], q[3], q[0], q[1], q[4]], a = ot(p.rows[i - 1]), c = ot(p.rows[i]), Y = 0.38 + a[4], Y2 = 0.38 + c[4], L = [a[0] - ox, a[1] - oz], R = [a[2] - ox, a[3] - oz], L2 = [c[0] - ox, c[1] - oz], R2 = [c[2] - ox, c[3] - oz];
    const mix = (u, v, k) => [u[0] + (v[0] - u[0]) * k, u[1] + (v[1] - u[1]) * k], at = (q, y) => [q[0], y, q[1]], W = Math.hypot(R[0] - L[0], R[1] - L[1]);
    const PS = (PREDLOHY[this.net.stations[p.st].name] || {}).perony; // vzhľad nástupíšť podľa fotografie: dlažba, betónové hrany, výstražný pás, bez výbavy
    const st = PS ? [[0, 0.32, PS.hrana], [W - 0.32, W, PS.hrana]] : [[0, 0.16, 0xb8b4aa], [0.16, 0.30, 0xe9e7df], [0.30, W - 0.30, 0x77746e], [W - 0.30, W - 0.16, 0xe9e7df], [W - 0.16, W, 0xb8b4aa]];
    for (const [u, v, col] of st) if (v > u) b.quad(at(mix(L, R, u / W), Y), at(mix(L2, R2, u / W), Y2), at(mix(L2, R2, v / W), Y2), at(mix(L, R, v / W), Y), col);
    const B = GROUND_Y - 0.1 + Math.min(a[4], c[4]), sc = PS ? PS.bok : 0x9c978d;
    if (PS) {
      const D = Math.hypot(L2[0] - L[0], L2[1] - L[1]), q = (k, w, h = 0) => { const e = mix(mix(L, L2, k), mix(R, R2, k), w / W); return [e[0], Y + (Y2 - Y) * k + h, e[1]]; }, pas = (k0, k1, w0, w1, h, col) => b.quad(q(k0, w0, h), q(k1, w0, h), q(k1, w1, h), q(k0, w1, h), col), F2 = new THREE.Color();
      const n = Math.max(1, Math.round(D / 1.1)), m = Math.max(1, Math.round((W - 0.64) / 0.8)), sw = (W - 0.64) / m; for (let j = 0; j < n; j++) for (let e = 0; e < m; e++) { const t = 0.86 + hash2(Math.round((a[0] + j) * 3 + e * 7), Math.round(a[1] * 3 + j)) % 28 / 100; pas(j / n, (j + 1) / n, 0.32 + e * sw, 0.32 + (e + 1) * sw, 0, F2.set(PS.dlazba).multiplyScalar(t).getHex()); }
      const r = Math.max(2, Math.round(D / (PS.krok || 0.45))), PF = PS.pas || [0x3b3a36, 0xe2c42e], od = Math.min(PS.odstup || 0.03, W * 0.3), hr = [[od, a[0], a[1]], [W - 0.14 - od, a[2], a[3]]].filter((q) => this.net.near(q[1], q[2], 4) < 2.4).slice(0, PS.odstup && W < 2.6 ? 1 : 2); for (let j = 0; j < r; j++) for (const [w] of hr) pas(j / r, (j + 1) / r, w, w + 0.14, 0.006, PF[(j + i) % 2]);
    }
    if (this.lahky || W < 0.9) { b.quad(at(L, B), at(L2, B), at(L2, Y2), at(L, Y), sc); b.quad(at(R, Y), at(R2, Y2), at(R2, B), at(R, B), sc); } else { // bok z betónových dielcov: svetlé čelo dosky hrany, tmavý pás pod jej presahom a stena z metrových panelov so škárami. Všetko v jednej rovine (skutočný presah by tieňoval zrnito) a vo farbách bodov, takže kreslení nepribudne; na Mobile ostáva jedna plocha
      const FB = new THREE.Color(), ton = (k) => FB.set(sc).multiplyScalar(k).getHex();
      for (const [P, P2, zn] of [[L, L2, 1], [R, R2, -1]]) {
        const D = Math.hypot(P2[0] - P[0], P2[1] - P[1]), bod = (k, h) => [P[0] + (P2[0] - P[0]) * k, h === null ? B : Y + (Y2 - Y) * k - h, P[1] + (P2[1] - P[1]) * k];
        const pas = (k0, k1, h0, h1, col) => { const A = bod(k0, h0), C = bod(k1, h0), E = bod(k1, h1), F = bod(k0, h1); if (zn > 0) b.quad(F, E, C, A, col); else b.quad(A, C, E, F, col); };
        pas(0, 1, 0, 0.09, ton(1.12)); pas(0, 1, 0.09, 0.15, ton(0.5));
        const np = Math.max(1, Math.round(D / 1.0)), sk = Math.min(0.3, 0.022 / D * np) / np; for (let j = 0; j < np; j++) { const k0 = j / np, k1 = (j + 1) / np, t = 0.9 + hash2(Math.round(a[zn > 0 ? 0 : 2] * 2 + j * 5), Math.round(a[zn > 0 ? 1 : 3] * 2 + j)) % 19 / 100; pas(k0, k0 + sk, 0.15, null, ton(0.55)); pas(k0 + sk, k1, 0.15, null, ton(t)); }
      }
    }
    if (i === 1) b.quad(at(L, Y), at(R, Y), at(R, B), at(L, B), sc);
    if (i === p.rows.length - 1) b.quad(at(R2, Y2), at(L2, Y2), at(L2, B), at(R2, B), sc);
    const mx = (L[0] + R[0]) / 2, mz = (L[1] + R[1]) / 2, ax = (R[0] - L[0]) / W, az = (R[1] - L[1]) / W, ry = Math.atan2(-az, ax), n = p.rows.length; if (PS) { const s = PS.strechy && PS.strechy[p.n]; /* strecha je v modeli stanice [od, do] po jeho osi x: pod ňou sa čaká v daždi, striedavo pri oboch hranách */ if (s) { const m = PREDLOHY[this.net.stations[p.st].name], l = Math.hypot(...m.os), u = ((mx + ox - this.net.X(m.p[0])) * m.os[0] + (mz + oz - this.net.Z(m.p[1])) * m.os[1]) / l; if (u > s[0] && u < s[1]) kryte(p, i, (i % 2 ? 1 : -1) * W * 0.27, W * 0.08, Math.hypot(L2[0] - L[0], L2[1] - L[1]) / 2); } return; } const je = (d, r, h, o) => !this.obj(d, mx + ox, mz + oz, Y - 0.1, r, h, { st: p.st, ...o }); vybava(b, this.T, p, i, { je, net: this.net, mx, mz, Y, W, a: [ax, az], L: Math.hypot(L2[0] - L[0], L2[1] - L[1]), vol: this.net.near(a[0], a[1], 4) < 2.2 ? (this.net.near(a[2], a[3], 4) < 2.2 ? 0 : 1) : -1 });
    if (i % 6 === 4 && W > 1.6 && je('lavicka', 0.95, 0.8)) { // lavička
      b.box(mx, Y + 0.45, mz, 0.42, 0.05, 1.7, 0x8a5a2c, ry); for (const s of [-0.65, 0.65]) b.box(mx - az * s, Y + 0.22, mz + ax * s, 0.36, 0.44, 0.06, 0x3a3f43, ry);
    }
    if ((i === Math.max(1, Math.floor(n * 0.2)) || i === Math.floor(n * 0.75)) && je('tabula', 1.6, 3)) { // tabuľa s názvom, čitateľná z vlaku
      const nm = this.net.stations[p.st].name, m = (this.signM || (this.signM = {}))[nm] || (this.signM[nm] = textMat(nm)), w = 3.1, tx = -az, tz = ax;
      for (const s of [-1.3, 1.3]) b.rod([mx + tx * s, Y, mz + tz * s], [mx + tx * s, 2.95 + a[4], mz + tz * s], 0.04, 0x4c5358);
      for (const s of [0, Math.PI]) { const o = new THREE.Mesh(this.signG || (this.signG = new THREE.PlaneGeometry(3.1, 0.58)), m); o.position.set(mx + (s ? -ax : ax) * 0.045, 2.6 + a[4], mz + (s ? -az : az) * 0.045); o.rotation.y = Math.atan2(ax, az) + s; G.add(o); }
      b.box(mx, 2.6 + a[4], mz, 0.07, 0.62, w + 0.06, 0x0d2f6c, ry);
    }
  }

  /** hala nad koľajami: stojí na stĺpoch medzi koľajami, vlaky chodia popod ňu */
  nadTratou(b, glow, G, x, ox, oz) {
    let pts = x.pts.map((p) => [p[0] - ox, p[1] - oz]); if (pts.length > 3 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < 0.1) pts.pop(); let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar < 0) pts = pts.reverse();
    const lv = Math.max(1, x.l - 1), D = 7.35, H = D + 1 + lv * 3.6, wall = 0xcfc8b8, tmave = 0x55595a, beton = 0x8f8f8a, V = pts.map((p) => new THREE.Vector2(p[0], p[1])); let naj = 0, st = null;
    for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(V, [])) { const A = (n, y) => [pts[n][0], y, pts[n][1]], t = (pts[j][0] - pts[i][0]) * (pts[k][1] - pts[i][1]) - (pts[k][0] - pts[i][0]) * (pts[j][1] - pts[i][1]), o = t > 0 ? [i, j, k] : [i, k, j]; b.tri(A(o[0], D), A(o[1], D), A(o[2], D), beton); b.tri(A(o[0], H), A(o[2], H), A(o[1], H), 0x7d8082); }
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 0.2) return; const dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L, nx = dz, nz = -dx, ry = Math.atan2(-dz, dx), P = (s, y, o) => [p[0] + dx * s + nx * o, y, p[1] + dz * s + nz * o];
      b.quad(P(L, D, 0), P(0, D, 0), P(0, H + 0.6, 0), P(L, H + 0.6, 0), wall); b.box(...P(L / 2, D + 0.35, 0.1), L + 0.2, 0.9, 0.24, tmave, ry).box(...P(L / 2, H + 0.5, 0), L + 0.3, 0.3, 0.4, 0xe4e0d4, ry);
      for (let l = 0; l < lv; l++) { const y = D + 2.7 + l * 3.6, n = Math.max(1, Math.floor(L / 2.4)); if (L < 1.6) break; b.box(...P(L / 2, y, 0.02), L - 0.5, 2.2, 0.1, 0xe9e6dc, ry); for (let k = 0; k < n; k++) { const s = (k + 0.5) * L / n; b.box(...P(s, y, 0.06), L / n - 0.24, 2.0, 0.06, 0x26343e, ry); if (hash2(k * 5 + l, i * 11) % 5 < 3) glow.box(...P(s, y, 0.08), L / n - 0.28, 1.95, 0.04, 0xffe0a4, ry); } }
      if (L > naj) { naj = L; st = [P, L, ry, dx, dz]; }
    });
    // stĺpy a svetlá pod halou
    const [, , , ux, uz] = st, c = [0, 0]; for (const p of pts) { c[0] += p[0] / pts.length; c[1] += p[1] / pts.length; } const kol = (u, v) => this.net.near(u + ox, v + oz, 8);
    for (let i = -14; i <= 14; i++) for (let j = -14; j <= 14; j++) { let naj2 = null; for (const o of [0, 0.8, -0.8, 1.6, -1.6, 2.4, -2.4]) { const u = c[0] + ux * i * 9 - uz * (j * 7 + o), v = c[1] + uz * i * 9 + ux * (j * 7 + o); if (!vnutri(pts, u, v)) continue; const k = kol(u, v); if (k > 2.35 && (!naj2 || k > naj2[2])) naj2 = [u, v, k]; } if (naj2) { b.box(naj2[0], D / 2 - 0.4, naj2[1], 0.55, D + 0.8, 0.55, 0xa3a39c, Math.atan2(-uz, ux)); glow.box(naj2[0] + ux * 4.5, D - 0.06, naj2[1] + uz * 4.5, 1.3, 0.08, 0.22, 0xfff0cf, Math.atan2(-uz, ux)); } }
    const nm = this.net.stations[x.st].name, m = textMat(nm, { bg: '#0d2f6c', fg: '#ffffff', w: 1024, h: 100, frame: false }); for (const [i, p] of pts.entries()) { const q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L < 14) continue; const nx = (q[1] - p[1]) / L, nz = -(q[0] - p[0]) / L, w = Math.min(12, L * 0.6), sg = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.1), m); sg.position.set((p[0] + q[0]) / 2 + nx * 0.26, D + 0.4, (p[1] + q[1]) / 2 + nz * 0.26); sg.scale.y = 0.75; sg.rotation.y = Math.atan2(nx, nz); G.add(sg); }
  }

  /** svietidlá na stenách staničnej budovy: medzi oknami, asi po deviatich metroch; fn(x, z, nx, nz) */
  svetlaBudovy(P, fn) {
    let ar = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; ar += p[0] * q[1] - q[0] * p[1]; }); const s = ar < 0 ? -1 : 1; P.forEach((p, i) => { const q = P[(i + 1) % P.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.floor(L / 2.9); if (n < 2) return; const dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L; for (let k = 1; k < n; k += 3) { const t = k * L / n; fn(p[0] + dx * t, p[1] + dz * t, dz * s, -dx * s); } });
  }
  building(b, glow, G, x, ox, oz) {
    if (x.nad) return this.nadTratou(b, glow, G, x, ox, oz);
    let pts = x.pts.map((p) => [p[0] - ox, p[1] - oz]); let ar = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; ar += p[0] * q[1] - q[0] * p[1]; }); if (ar < 0) pts = pts.reverse();
    const lv = Math.max(1, x.l), H = lv * 3.5 + 0.5, B = GROUND_Y - 0.1, wall = 0xd8bf86, base = 0x8d867a;
    // najdlhšia stena = os strechy
    let best = 0, ux = 1, uz = 0;
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), dx = (q[0] - p[0]) / L, dz = (q[1] - p[1]) / L, nx = dz, nz = -dx, ry = Math.atan2(-dz, dx);
      if (L > best) { best = L; ux = dx; uz = dz; }
      const P = (s, y, o) => [p[0] + dx * s + nx * o, y, p[1] + dz * s + nz * o];
      b.quad(P(L, 0.5, 0), P(0, 0.5, 0), P(0, H, 0), P(L, H, 0), wall); b.quad(P(L, B, 0.08), P(0, B, 0.08), P(0, 0.5, 0.08), P(L, 0.5, 0.08), base); b.quad(P(L, 0.5, 0.08), P(0, 0.5, 0.08), P(0, 0.5, 0), P(L, 0.5, 0), base);
      b.box(...P(L / 2, H - 0.12, 0.08), L + 0.16, 0.24, 0.16, 0xefe6cf, ry);
      const n = Math.floor(L / 2.9);
      for (let l = 0; l < lv; l++) for (let k = 0; k < n; k++) {
        const s = (k + 0.5) * L / n, y = 2.0 + l * 3.5, door = l === 0 && n > 2 && k === n >> 1, h = door ? 2.5 : 1.65, yy = door ? 1.15 : y;
        b.box(...P(s, yy, 0.03), 1.32, h + 0.22, 0.1, door ? 0x5a3a22 : 0xf1ece0, ry); const lit = !door && hash2(k * 7 + l, i * 13) % 3 === 0;
        b.box(...P(s, yy + (door ? 0.35 : 0), 0.07), door ? 0.8 : 1.08, door ? h * 0.55 : h, 0.06, 0x1f2a33, ry); if (!door) b.box(...P(s, yy, 0.1), 0.06, h, 0.05, 0xf1ece0, ry);
        if (lit) glow.box(...P(s, yy, 0.085), 1.06, h - 0.03, 0.04, 0xffd58a, ry);
      }
    });
    this.svetlaBudovy(pts, (px, pz, nx, nz) => { const ry = Math.atan2(nx, nz); b.box(px + nx * 0.1, 3.36, pz + nz * 0.1, 0.34, 0.07, 0.22, 0x4a5054, ry); b.box(px + nx * 0.1, 3.25, pz + nz * 0.1, 0.28, 0.16, 0.17, 0xe8e6dc, ry); glow.box(px + nx * 0.11, 3.24, pz + nz * 0.11, 0.3, 0.17, 0.19, 0xffedc4, ry); this.LA.push([px + nx * 0.4, 3.2, pz + nz * 0.4, -0.6]); });
    let a0 = 1e9, a1 = -1e9, c0 = 1e9, c1 = -1e9; for (const p of pts) { const a = p[0] * ux + p[1] * uz, c = -p[0] * uz + p[1] * ux; a0 = Math.min(a0, a); a1 = Math.max(a1, a); c0 = Math.min(c0, c); c1 = Math.max(c1, c); }
    const o = 0.6; a0 -= o; a1 += o; c0 -= o; c1 += o; const hw = (c1 - c0) / 2, rh = hw * 0.62, hp = Math.min((a1 - a0) / 2 - 0.1, hw), Q = (a, c, y) => [a * ux - c * uz, y, a * uz + c * ux], cm = (c0 + c1) / 2, Y = H - 0.02, roof = 0x7c3b28;
    const r1 = Q(a0 + hp, cm, Y + rh), r2 = Q(a1 - hp, cm, Y + rh), A = Q(a0, c0, Y), D = Q(a1, c0, Y), E = Q(a1, c1, Y), F = Q(a0, c1, Y);
    if (hw > 11) { // veľké staničné budovy majú plochú strechu podľa obrysu, s atikou
      for (const [i, j, k] of THREE.ShapeUtils.triangulateShape(pts.map((p) => new THREE.Vector2(p[0], p[1])), [])) { const t = (pts[j][0] - pts[i][0]) * (pts[k][1] - pts[i][1]) - (pts[k][0] - pts[i][0]) * (pts[j][1] - pts[i][1]), A = (n) => [pts[n][0], H, pts[n][1]]; b.tri(A(i), t > 0 ? A(k) : A(j), t > 0 ? A(j) : A(k), 0x7d8082); }
      pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]); if (L > 0.2) b.box((p[0] + q[0]) / 2, H + 0.3, (p[1] + q[1]) / 2, L + 0.3, 0.7, 0.35, 0xe4dcc6, Math.atan2(p[1] - q[1], q[0] - p[0])); });
    } else { b.quad(D, A, r1, r2, roof); b.quad(F, E, r2, r1, roof); b.tri(A, F, r1, roof); b.tri(E, D, r2, roof); b.quad(A, D, E, F, 0xb9ab8c); }
    if (hw <= 11) b.box(...Q((a0 + a1) / 2 + 1.5, cm + 0.8, Y + rh), 0.7, 1.7, 0.7, 0x8a4a38, Math.atan2(-uz, ux));
    // názov na oboch dlhých stranách
    const nm = this.net.stations[x.st].name, m = textMat(nm, { bg: '#f4efe2', fg: '#1b1b1b' });
    for (const [c, s] of [[c0 + o, 0], [c1 - o, Math.PI]]) { const sg = new THREE.Mesh(new THREE.PlaneGeometry(Math.min(6, best * 0.6), Math.min(6, best * 0.6) * 0.1875), m), p = Q((a0 + a1) / 2, c + (s ? 0.2 : -0.2), lv > 1 ? 3.75 : H - 0.65); sg.position.set(...p); sg.rotation.y = Math.atan2(-uz, ux) + (s ? 0 : Math.PI); G.add(sg); }
  }

  signal(b, glow, s, ox, oz) { // zaoblený čierny štít so strieškami, stožiar podľa druhu (src/navest-tvar.js), označovací štítok, betónová pätka
    const cislo = String(s.ref || '');
    const t = tvarNav(s), rx = -s.fz, rz = s.fx, ry = Math.atan2(-s.fx, -s.fz), X = s.x - ox + rx * (s.o || 2.36), Z = s.z - oz + rz * (s.o || 2.36), v = s.par ? 0.13 : 0, face = (y, o, side = 0) => [X - s.fx * (o + v) + rx * side, y, Z - s.fz * (o + v) + rz * side], CI = 0x17191b, OS = 0x4d5255, BI = 0xf0f0ec;
    const DO = 0x26292b, J = !!this.lahky, maly = t.k.startsWith('nizk') || t.k === 'posun', kruh = (y, r, h, o, c, n = J ? 8 : 14) => b.rod(face(y, o - h / 2), face(y, o + h / 2), r, c, n);
    const w = maly ? 0.42 : 0.54, dol = vyskaSvetla(t, t.sv.length - 1), hore = t.y0, H = dol - (maly ? 0.17 : 0.27), hor = hore + (maly ? 0.17 : 0.27), sl = maly ? 0.066 : 0.08, prvy = !s.par || s.par === 1; // hranatá tmavosivá doska so skosenými rohmi podľa fotografií z Púchova a Bratislavy; druhé návestidlo na spoločnom stožiari má len dosku
    const plytko = !this.net || !this.net.around || this.net.naMoste(X + ox, Z + oz, s.y || 0), meno = (y, sir, pod, pis, vy = 0.15) => { if (!s.ref || !this.T) return; b.box(...face(y, 0.09), sir, vy, 0.025, pod, ry); this.T.text(cislo, face(y + (s.y || 0), 0.115), [rx, rz], vy * 0.78, pis, sir - 0.05); };
    if (prvy) { const R = maly ? 0.055 : 0.07, h = maly || !s.par ? H + 0.04 : hore + 0.1, G = 0x9aa1a3; // betónová pätka, príruba so žlto-čiernymi rebrami, sivá rúra
      b.box(X, GROUND_Y - (plytko ? 0.1 : 1.1), Z, t.stl === '' ? 0.45 : 0.7, plytko ? 1 : 3, t.stl === '' ? 0.45 : 0.7, 0x9a9790, ry); if (t.stl === '') b.rod([X, GROUND_Y, Z], [X, h, Z], R, G, 8);
      else { b.box(X, GROUND_Y + 0.42, Z, 0.42, 0.05, 0.42, OS, ry); for (const [e, f] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) b.box(X + (rx * e + s.fx * f) * 0.12, GROUND_Y + 0.6, Z + (rz * e + s.fz * f) * 0.12, e ? 0.12 : 0.03, 0.34, e ? 0.03 : 0.12, 0xd9b32a, ry); b.rod([X, GROUND_Y + 0.4, Z], [X, GROUND_Y + 0.78, Z], R + 0.02, 0x1d1f20, 8);
        if (t.stl === 'b') b.rod([X, GROUND_Y + 0.78, Z], [X, h, Z], R, BI, 10); // automatický blok: celý biely
        else { b.rod([X, GROUND_Y + 0.78, Z], [X, h, Z], R, G, 10); const F = t.stl === 'cb' ? 0xb3261e : 0x2c6596, pre = t.stl === 'cb' && (t.k === 'hlavne' || /[LS]c/.test(s.ref || '')); /* pruhy sú len na hornej časti stožiara; návesť platná aj pre posun má biele polovičné (Ž 1, čl. 50) */ if (t.stl !== 's') { let y = H - (maly ? 0.3 : 0.75); for (const [c, v2] of pre ? [[F, 0.5], [BI, 0.25], [F, 0.5], [BI, 0.25], [F, 0.5]] : [[BI, 0.47], [F, 0.47], [BI, 0.47], [F, 0.47]]) { const d = maly ? v2 * 0.85 : v2; b.rod([X, y - d, Z], [X, y, Z], R + 0.004, c, 10); y -= d; } } }
        if (!maly) { // stúpačky na boku stožiara, za doskou plošinka s oblúkom, pri päte skrinka s káblom
          if (!J) for (let y = 0.35, k = 1; y < H - 0.1; y += 0.3, k = -k) b.rod([X + rx * 0.05 * k, y, Z + rz * 0.05 * k], [X + rx * 0.15 * k, y, Z + rz * 0.15 * k], 0.01, OS, 4); if (!s.par) { b.box(...face(H - 0.12, -0.34), 0.5, 0.03, 0.42, OS, ry); if (!J) for (const e of [-0.24, 0.24]) b.rod(face(H - 0.12, -0.54, e), face(H + 0.9, -0.54, e), 0.014, OS, 4); b.rod(face(H + 0.9, -0.54, -0.24), face(H + 0.9, -0.54, 0.24), 0.014, OS, 4); }
          b.box(X + rx * -0.42, GROUND_Y + 0.55, Z + rz * -0.42, 0.3, 0.5, 0.24, 0xb9b6ac, ry); if (!J) b.rod([X + rx * -0.3, GROUND_Y + 0.6, Z + rz * -0.3], [X + rx * -0.08, 0.5, Z + rz * -0.08], 0.018, 0x26282a, 4); } } }
    if (s.par && !maly) for (const y of [dol, hore]) b.rod([X, y, Z], face(y, -0.05), 0.03, OS, 5);
    { const a = w / 2, v2 = (hor - H) / 2, sh = new THREE.Shape([[-a + 0.045, -v2], [a - 0.045, -v2], [a - 0.012, -v2 + 0.07], [a + 0.012, 0], [a - 0.012, v2 - 0.07], [a - 0.045, v2], [-a + 0.045, v2], [-a + 0.012, v2 - 0.07], [-a - 0.012, 0], [-a + 0.012, -v2 + 0.07]].map((q) => new THREE.Vector2(...q))); b.geo(new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false }), DO, new THREE.Matrix4().makeRotationY(ry).setPosition(...face((H + hor) / 2, -0.05))); } /* doska je v strede najširšia */
    if (!maly) b.box(...face((dol + hore) / 2, -0.13), 0.32, hore - dol + 0.26, 0.16, 0x202325, ry);
    const striedka = (y) => { const r = sl + 0.035, n = J ? 3 : 7, L = maly ? 0.18 : 0.26; for (let i = 0; i < n; i++) { const a = Math.PI * (-0.12 + 1.24 * (i + 0.5) / n), p = face(y + Math.sin(a) * r, 0.05 + L / 2, Math.cos(a) * r); b.geo(new THREE.BoxGeometry(r * 1.24 * Math.PI / n * 1.04, 0.01, L), 0x141617, new THREE.Matrix4().makeRotationY(ry).multiply(new THREE.Matrix4().makeRotationZ(a - Math.PI / 2)).setPosition(p[0], p[1], p[2])); } }; // hlboký kryt nad každým svetlom
    for (let i = 0; i < t.sv.length; i++) { const y = vyskaSvetla(t, i); if (i === t.zakl) glow.rod(face(y, 0.05), face(y, maly ? 0.1 : 0.12), sl, SVETLA[t.sv[i]], 14); else { if (!J) kruh(y, sl + 0.012, 0.02, 0.055, 0x2f343a); kruh(y, sl * 0.8, 0.01, 0.068, ZHAS[t.sv[i]]); } striedka(y); }
    if (t.stl === '') return meno(H - 0.13, 0.32, 0x2c5fa8, 0xf1f1ec, 0.2); if (maly) return meno(H - 0.13, 0.36, 0x16181a, 0xf1f1ec, 0.17);
    { const cb = t.stl === 'cb'; meno(H - 0.14, Math.min(0.66, 0.16 + cislo.length * 0.085), cb ? 0xa8241c : BI, cb ? 0xf4f4ef : 0x16181a, 0.19); } // hlavné návestidlo má červený štítok s bielym písmom, oddielové a predzvesť biely
    if (t.k === 'predzvest') { // predzvestné upozorňovadlo: biela tabuľa s čiernym okrajom, dva šípy hrotmi proti sebe
      const y = H - 0.98, P = (a, h) => face(y + h, 0.112, a), sip = (h, d) => { for (const e of [-1, 1]) b.quad(...(e * d > 0 ? [P(0, h), P(e * 0.15, h + d * 0.26), P(e * 0.15, h + d * 0.36), P(0, h + d * 0.1)] : [P(0, h + d * 0.1), P(e * 0.15, h + d * 0.36), P(e * 0.15, h + d * 0.26), P(0, h)]), 0x16181a); }; b.box(...face(y, 0.085), 0.46, 1.06, 0.02, 0x16181a, ry).box(...face(y, 0.097), 0.4, 1.0, 0.02, 0xf1f1ec, ry); sip(0.05, 1); sip(-0.05, -1);
    }
  }

  buffer(b, s, ox, oz, d = s.d ?? this.druhKonca(s)) { zarazadlo(b, s, ox, oz, d); }
  /** druh zarážadla podľa trate a nástupišťa v okolí */
  druhKonca(s) {
    if (this.net.podz) return -1; // v bani má koniec koľaje vlastné zarážadlo (src/bana.js)
    const N = (o) => this.net.near(s.x + s.fx * o, s.z + s.fz * o, 6, s.id >> 1); if (N(0) < 1.9) return -1; /* koľaj v mape len nenadväzuje na susednú, zarážadlo by stálo v nej */ if (Math.min(N(1.4), N(2.8)) < 2.9) return 4;
    const nast = this.platforms.some((p) => p.rows.some((r) => Math.hypot(r[0] - s.x, r[1] - s.z) < 25)); return druhZarazadla({ hlavna: s.main, nast, a: s.id || 0, b: (s.id || 0) % 97 }); }

  setNight(n) { this.night = n; for (const g of this.loaded.values()) for (const o of g.userData.lamps || []) o.visible = n > 0.4 && !o.vBaliku; }

  /** max = koľko štvorcov naraz; davky = namiesto celého štvorca len toľko, čo sa stihne za pár milisekúnd */
  update(cam, max = 1, davky = 0) {
    (this.vozovky || (this.vozovky = new Vozovky(this))).update(cam, davky && !this.vrstvy);
    const R = Math.ceil(this.range / C), cx = Math.floor(cam.x / C), cz = Math.floor(cam.z / C), todo = [];
    for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) {
      const k = (cx + a) + ',' + (cz + b), d = Math.hypot((cx + a + 0.5) * C - cam.x, (cz + b + 0.5) * C - cam.z);
      if (d < this.range && this.pieces.has(k) && (!this.loaded.has(k) || this.loaded.get(k).userData.znova)) todo.push([d, k]);
    }
    const pre = new Set(); for (const w of this.way || []) { if (w[2] > (this.ah || 0)) break; const k = Math.floor(w[0] / C) + ',' + Math.floor(w[1] / C); if (pre.has(k)) continue; pre.add(k); if (this.pieces.has(k) && !this.loaded.has(k) && !todo.some((q) => q[1] === k)) todo.push([w[2], k]); }
    for (const [x, z, R] of this.domin) if (Math.hypot(x - cam.x, z - cam.z) < R) { const k = Math.floor(x / C) + ',' + Math.floor(z / C); pre.add(k); if (this.pieces.has(k) && !this.loaded.has(k) && !todo.some((q) => q[1] === k)) todo.push([5000, k]); } // veže a iné dominanty vidno z diaľky
    todo.sort((a, b) => a[0] - b[0]);
    this.opravStoziare(); this.opravMosty(); this.opravHaly(); this.opravLampy();
    const hotovo = (k, g) => { const st = this.loaded.get(k); if (st) this.dispose(st); this.loaded.set(k, g); g.stala = true; this.scene.add(g); };
    const tS = performance.now(); this.stavalo = false; if (davky && !this.vrstvy) {
      const lim = todo.length && todo[0][0] < 320 ? 5 : todo.length && todo[0][0] < 900 ? 2.5 : 1.2; if (!this.robS && todo.length) { this.robS = { k: todo[0][1], G: null }; this.robS.it = this.stavaj(todo[0][1]); }
      if (this.robS) { this.stavalo = true; let q; do q = this.robS.it.next(); while (!q.done && performance.now() - tS < lim); if (q.done) { const k = this.robS.k; this.robS = null; if (this.loaded.has(k) && !this.loaded.get(k).userData.znova) this.dispose(q.value); else hotovo(k, q.value); } }
    } else for (const [, k] of todo.slice(0, max)) { this.stavalo = true; hotovo(k, this.build(k)); if (max > 1 && performance.now() - tS > 60) break; }
    for (const [k, g] of this.loaded) {
      const d = Math.hypot(g.position.x + C / 2 - cam.x, g.position.z + C / 2 - cam.z);
      for (const [s, m] of [[g.userData.sleepers, this.lahky ? 260 : this.podvaly || 900], [g.userData.podvalyUz, this.lahky ? 260 : this.podvaly || 900], [g.userData.zuby, this.lahky ? 60 : 160], [g.userData.wire, this.lahky ? 500 : 1500], ...(g.userData.znacky || []).map((o) => [o, this.lahky ? 350 : 550]) /* ďalej je doska menšia než bod obrazu a len by mihotala */]) if (s) { s.blizko = d < m; if (!s.vBaliku) s.visible = s.blizko; }
      if (d > this.range + 250 && !pre.has(k)) { this.dispose(g); this.loaded.delete(k); }
    }
    return todo.length;
  }
}
