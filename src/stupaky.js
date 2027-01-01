// Stúpavé prúdy (stupáky). Rátajú a kreslia sa LEN vtedy, keď hráč pilotuje rogalo alebo iné lietadlo, inak nestoja nič.
// Kde a kedy prúd je, vychádza z polohy na mape a zo spoločného času, preto ho všetci piloti majú na tom istom mieste. Silu určuje slnko, ročné obdobie, počasie a povrch: pole a skala hreje, les menej, nad vodou nie je nič.
// Pilot ho spozná podľa variometra, krúžiacich vtákov a kopy na jeho vrchu (oblaky len na PC). Pridať iné lietadlo: h.pilot() vráti jeho polohu { x, y, z }.
// V My Planes sa pridajú prúdy a oblaky zverejnené v editore počasia (src/planes/pocasie-let.js). Oblaky z editora sú len na PC, ich účinok na let je všade rovnaký.
import { skladba, zPocasia, objekty } from './oblaky-zive.js';
import * as THREE from 'three';
import { Builder } from './build.js';
import { cislo, nah } from './plan-aut.js';
import { SKALY } from './choc-udaje.js';
import { pocasieLetu, slovHodina, upravyMapy } from './planes/pocasie-let.js';
import { platnost, cyklus, MapaPocasia } from './planes/pocasie-mapa.js';
import { kusy } from './planes/oblaky-let.js';
import { druhOblaku, mnozstvo } from './planes/oblaky-druhy.js';

const BIELA = new THREE.Color(1, 1, 1), BUN = 1100, OBDOBIE = 1500, ZIVOT = 1150, VTAKOV = 4, KOP = 6, PUF = 5, ROK = { leto: 1, jar: 0.85, jesen: 0.5, zima: 0.12 };
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
/** sila slnka a počasia 0 až 1; E = výška slnka v stupňoch, a = počasie { sivo, dazd, sneh } */
export const silaDna = (E, rok, a = {}) => hl(12, 48, E) * (ROK[rok] ?? 0.5) * (1 - 0.85 * med(a.sivo || 0, 0, 1)) * ((a.dazd || 0) > 0.08 || (a.sneh || 0) > 0.05 ? 0 : 1);
/** rýchlosť vzduchu v prúde: r = vzdialenosť od osi, v = výška nad jeho pätou; na okraji vzduch mierne klesá */
export function prud(t, r, v) { const q = r / t.R, vys = v >= t.H ? 0 : (0.35 + 0.65 * hl(20, 220, v)) * (1 - hl(t.H - 220, t.H, v)) * (t.y0 ? hl(t.y0 - 70, t.y0 + 70, v) : 1); /* y0 = odkiaľ prúd ešte stúpa: na konci života sa odtrhne od zeme a doznieva hore */ return t.W * t.k * vys * (1.2 * Math.exp(-q * q) - 0.2 * Math.exp(-q * q / 5)); }

const NAJ_MR = 340, NAJ_OBL = 16;
/** štyri kresby v jednej textúre: 0 chumáč, 1 vlákna riasy, 2 mäkká plocha, 3 ovečky */
function kresbyMrakov() {
  const c = document.createElement('canvas'), V = 256; c.width = c.height = V * 2; const g = c.getContext('2d'), flak = (x, y, rx, ry, a, o = 0) => { g.save(); g.translate(x, y); g.rotate(o); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx, 0, 6.3); g.fill(); g.restore(); };
  const bunka = (b, f) => { g.save(); g.beginPath(); g.rect((b % 2) * V, (1 - (b >> 1)) * V, V, V); g.clip(); g.translate((b % 2) * V, (1 - (b >> 1)) * V); f(); g.restore(); };
  bunka(0, () => { for (let i = 0; i < 34; i++) { const a = nah(i, 1) * 6.28, r = Math.sqrt(nah(i, 2)) * 70, w = 26 + nah(i, 3) * 30; flak(128 + Math.cos(a) * r, 128 + Math.sin(a) * r * 0.7, w, w, 0.3); } for (let i = 0; i < 14; i++) { const w = 12 + nah(i, 6) * 14; flak(128 + (nah(i, 4) - 0.5) * 130, 92 + (nah(i, 5) - 0.5) * 60, w, w, 0.28); } });
  bunka(1, () => { for (let i = 0; i < 60; i++) { const y = 128 + (nah(i, 11) + nah(i, 12) - 1) * 62, d = 30 + nah(i, 13) * 62, x = 128 + (nah(i, 14) - 0.5) * (200 - d), t = 2.5 + nah(i, 15) * 5; flak(x, y, d, t, 0.3 * (1 - Math.abs(y - 128) / 110), (nah(i, 16) - 0.5) * 0.2 + (x - 128) * 0.0016); } });
  bunka(2, () => { for (let i = 0; i < 70; i++) { const a = nah(i, 21) * 6.28, r = Math.sqrt(nah(i, 22)) * 74, w = 30 + nah(i, 23) * 24; flak(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, w, w, 0.13 + 0.1 * nah(i, 24)); } });
  bunka(3, () => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = 24 + i * 30 + (nah(i * 8 + j, 31) - 0.5) * 12 + (j % 2) * 9, y = 24 + j * 30 + (nah(i * 8 + j, 32) - 0.5) * 12, d = Math.hypot(x - 128, y - 128), w = 12 + nah(i * 8 + j, 33) * 7; if (d < 112 - w) flak(x, y, w, w * (0.7 + 0.3 * nah(i * 8 + j, 34)), 0.75 * (1 - hl(70, 112, d))); } });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Všetky oblaky jedným kreslením. Kus je štvorec: chumáč sa otáča ku kamere až v shaderi, plocha (vrstva, riasa, ovečky) leží vodorovne. par = krytie, kresba, tieň spodku, leží.
 *  Farby berie z oblohy, aby ladili s plošnými oblakmi: tieň = obzor × 0,62, svetlo = slnko zmiešané s bielou; v diaľke splynú s obzorom, tesne pri kamere zoslabnú. */
function hromadaMrakov(tex) {
  const g = new THREE.PlaneGeometry(1, 1), k = new THREE.InstancedBufferAttribute(new Float32Array(NAJ_MR * 4), 4), mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }); g.setAttribute('par', k); g.userData.hned = true; /* štyri body, netreba čakať v rade na nahratie */
  const U = (mat.userData.u = { uTien: { value: new THREE.Color(0.45, 0.5, 0.58) }, uSvet: { value: new THREE.Color(1, 1, 1) }, uHor: { value: new THREE.Color(0.74, 0.83, 0.9) }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uNoc: { value: 1 }, uSivo: { value: 0 }, uDal: { value: new THREE.Vector2(6000, 13000) } });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 par; uniform vec3 uSun; varying vec4 vPar; varying vec2 vU; varying vec3 vK;').replace('#include <project_vertex>', `vPar = par; vU = uv; vec4 mvPosition; vec3 stred = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
      if (par.w > 0.5) mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0); else { mvPosition = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0); mvPosition.xy += position.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); }
      vec3 ku = cameraPosition - stred; vK = vec3(dot(normalize(ku), uSun), length(ku.xz), length(mvPosition.xyz)); gl_Position = projectionMatrix * mvPosition; gl_Position.z = min(gl_Position.z, gl_Position.w * 0.99995); /* oblak za hranicou dohľadu kamery sa neoreže, ostane pred oblohou */`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vPar; varying vec2 vU; varying vec3 vK; uniform vec3 uTien, uSvet, uHor; uniform float uNoc, uSivo; uniform vec2 uDal;').replace('#include <map_fragment>', `float bu = floor(vPar.y + 0.5); vec4 tx = texture2D(map, (vU * 0.96 + 0.02) * 0.5 + vec2(mod(bu, 2.0), floor(bu * 0.5)) * 0.5);
      float vys = vPar.w > 0.5 ? 0.8 : mix(1.0 - vPar.z, 1.0, smoothstep(0.18, 0.82, vU.y)); vys *= 0.8 + 0.2 * vK.x; vys = mix(vys, 0.55, uSivo * 0.75);
      vec3 far = diffuseColor.rgb * mix(uTien * 1.15, uSvet, clamp(vys, 0.0, 1.0)); far += uSvet * max(0.0, -vK.x) * (1.0 - uSivo) * tx.a * (1.0 - tx.a) * 1.1; // slnko za oblakom rozsvieti len okraj
      far = mix(far * uNoc, uHor, smoothstep(uDal.x, uDal.y, vK.y) * 0.88);
      diffuseColor = vec4(far, diffuseColor.a * tx.a * vPar.x * smoothstep(vPar.w > 0.5 ? 15.0 : 40.0, vPar.w > 0.5 ? 110.0 : 170.0, vK.z));`).replace('#include <color_fragment>', '');
    s.fragmentShader = s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse, opacity );\n#ifdef USE_COLOR\ndiffuseColor.rgb *= vColor;\n#endif');
  }; mat.customProgramCacheKey = () => 'mraky2';
  const m = new THREE.InstancedMesh(g, mat, NAJ_MR); m.count = 0; m.frustumCulled = false; return m;
}
export class Stupaky {
  /** h = { scene, net, land, cas(), E() výška slnka, rok(), poc() počasie, lahke() = mobil, pilot(), mapa() = počasie z editora alebo null, nepovinné } */
  constructor(h) { this.h = h; this.mapa = h.mapa || (() => this.ziva(pocasieLetu())); this.L = []; this.N = []; this.t = 0; this.S = 0; this.V = null; }
  get zap() { return !!this.V; }
  vyp() { if (!this.V) return; this.h.scene.remove(this.V); this.V.geometry.dispose(); this.V.material.dispose(); if (this.MR) { this.h.scene.remove(this.MR); this.MR.geometry.dispose(); this.MR.material.dispose(); this.MR.dispose(); this.MR = null; } this.O.clear(); this.N = []; if (this.tex) this.tex.dispose(); this.V = this.tex = null; this.L = []; this.t = 0; this.KL = null; this.tLet = 0; this.radil = 0; if (this.mlieko) this.mlieko.style.opacity = 0; }
  zapni() {
    this.O = new Map();
    const b = new Builder(), T = 0x3a2c20; b.rod([0, 0, -0.3], [0, 0, 0.35], 0.09, T, 6); b.tri([-0.12, 0, 0.3], [0.12, 0, 0.3], [0, 0.02, 0.75], 0x5a4532); b.box(0, 0.02, -0.4, 0.09, 0.08, 0.16, 0x8a7a60); for (const s of [-1, 1]) { b.quad([0, 0.03, -0.22], [0, 0.03, 0.25], [s * 0.75, 0.18, 0.2], [s * 0.75, 0.18, -0.25], 0x4a3828); b.quad([s * 0.75, 0.18, -0.25], [s * 0.75, 0.18, 0.2], [s * 1.35, 0.3, 0.16], [s * 1.3, 0.3, -0.05], 0x241c16); }
    this.V = new THREE.InstancedMesh(b.build(), new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), VTAKOV * 8); this.V.count = 0; this.V.frustumCulled = false; this.h.scene.add(this.V); if (this.h.lahke()) return;
    this.tex = kresbyMrakov();
  }
  /** počasie z editora v mieste pilota: M, hodina a poloha; null = nie je */
  /** Počasie pre let. Oblaky sa v editore nenastavujú: keď ich zverejnená mapa ani predvoľba nemá, rozložia sa po okolí podľa živej predpovede (src/oblaky-zive.js), v oboch hrách.
   *  Z editora sa pritom berú vlastnosti mapy (opravy a ručné stupáky). Prepočíta sa raz za pol minúty alebo po 3 km letu. */
  ziva(M) {
    if (M && (M.L.oblak.length || M.d.z.rezim === 'vlastne')) return M; const p = this.h.pilot && this.h.pilot(), r = this.h.net.raw; if (!p || !r) return M;
    const n = performance.now(), lon = r.lon + p.x / r.kx, lat = r.lat - p.z / r.ky, z = this.zm; if (z && z.M0 === M && n - z.t < 30000 && Math.hypot((lon - z.lon) * r.kx, (lat - z.lat) * r.ky) < 3000) return z.M;
    const a = this.h.poc() || {}, d = (this.h.zive && this.h.zive()) || zPocasia(a, this.h.rok(), r.h0), E = this.h.E(), S = skladba(d, hl(8, 40, E), ROK[this.h.rok()] ?? 0.5), c = this.h.cas();
    const zk = M ? M.d.z : { rezim: 'skut', od: 0, do: 24, obl: 35, vid: 40, dazd: 0, vie: [[180, 2], [180, 5], [190, 7], [200, 10]] }; this.skl = S;
    this.zm = { t: n, lon, lat, M0: M, M: new MapaPocasia({ z: { ...zk, ter: (M ? zk.ter : 100) * S.ter, od: M ? zk.od : 0, do: M ? zk.do : 24, dno: S.dno }, o: [...objekty(S, lon, lat, Math.floor(c / 86400)), ...(M ? [...M.L.stup, ...M.L.vietor, ...M.L.zrazky] : [])] }) }; return this.zm.M;
  }
  ed(x, z) { const M = this.mapa(); if (!M) return null; const r = this.h.net.raw; return { M, hod: slovHodina(this.h.cas()), lon: r.lon + x / r.kx, lat: r.lat - z / r.ky, h0: r.h0 }; }
  /** prúdy z editora pre krúžiace vtáky a najbližšie oblaky z editora */
  hladajEd(p, e) {
    const { net, land, cas } = this.h, T = cas(), B = []; this.N = []; const zive = new Set(); if (e) {
      for (const u of e.M.L.stup) { const x = net.X(u.p[0]), z = net.Z(u.p[1]), D = Math.hypot(x - p.x, z - p.z); if (D > 9000) continue; const k = platnost(u, e.hod) * cyklus(u, T); if (D < 2600 && k && u.w > 0) { const m = land.at(x, z); if (m) this.N.push({ x, z, y: m[0], H: u.h - e.h0 - m[0], W: u.w, R: u.r, k, D, h: Math.abs(u.p[0] + u.p[1]) }); } if (u.kopa && u.w > 0 && k > 0.03) B.push({ u, D, k, q: 0, r: Math.max(180, u.r * 1.8), d: u.h + 20, v: Math.max(160, u.r * 1.3), kr: 0.9, mn: 1 }); }
      for (const u of e.M.L.oblak) { const D = Math.max(0, Math.hypot(net.X(u.p[0]) - p.x, net.Z(u.p[1]) - p.z) - u.r), k = platnost(u, e.hod); if (D < 9000 + u.dno * 3 && k > 0.03) B.push({ u, D, k, q: u.q, r: u.r, d: u.dno, v: Math.max(60, u.vrch - u.dno), kr: u.kr / 100, mn: mnozstvo(u) }); }
    }
    if (this.tex) for (const o of B.sort((a, b) => a.D - b.D).slice(0, NAJ_OBL)) { const k = o.u.k + [o.q, o.r, o.v, o.mn].join(); zive.add(k); if (!this.O.has(k)) this.O.set(k, this.oblak(o)); Object.assign(this.O.get(k), o); }
    for (const k of [...this.O.keys()]) if (!zive.has(k)) this.O.delete(k);
    this.mraky(p);
  }
  /** všetky oblaky jedným kreslením: oblaky z editora a predvolieb aj kopy nad stúpavými prúdmi; kusy idú od najvzdialenejšieho */
  mraky(p) {
    const L = [], n = this.h.net; this.lon = n.raw.lon; if (!this.tex) return; const pridaj = (x, y, z, P, a, m = 1) => { for (const c of P) L.push([x + c[0] * m, y + c[1] * m, z + c[2] * m, c[3] * m, c[4] * m, c[5], c[6] * a, Math.hypot(x + c[0] * m - p.x, y + c[1] * m - p.y, z + c[2] * m - p.z), c[7], c[8], c[9], c[10]]); };
    for (const o of this.O.values()) pridaj(n.X(o.u.p[0]), o.d - n.raw.h0, n.Z(o.u.p[1]), o.P, o.k * (druhOblaku(o.q).tvar === 'veza' ? 1 : 0.4 + o.kr * 0.6));
    const sl = hl(0.12, 0.4, this.S); for (const t of this.L.slice(0, KOP + 2)) if (t.kopa > 0.03 && sl > 0.02) pridaj(t.x + (t.nx || 0) * t.H, t.y + t.H, t.z + (t.nz || 0) * t.H, (this.kopy ||= new Map()).get(t.h & 7) || this.kopy.set(t.h & 7, kusy(0, { r: 150 + 14 * (t.h & 7), v: 170 + 22 * (t.h & 7), s: 40 + (t.h & 7) }).filter((_, i) => i % 2 === 0)).get(t.h & 7), 0.92 * t.kopa * sl, t.rast);
    this.KL = L; let m = this.MR; if (!L.length) { if (m) m.count = 0; return; } if (!m) { m = this.MR = hromadaMrakov(this.tex); this.h.scene.add(m); } L.sort((a, b) => b[7] - a[7]); const q = L[0]; m.position.set(q[0], q[1], q[2]); m.count = Math.min(this.h.lahke() ? 120 : 220, L.length) /* rada Grafiky: cenu robí prekreslenie priehľadných plôch, nie počet; 340 je len miesto v zásobníku */; const F = new THREE.Color(), A = m.instanceMatrix.array, K = m.geometry.attributes.par.array; A.fill(0);
    for (let i = 0; i < m.count; i++) {
      const c = L[i + L.length - m.count], j = i * 16; if (c[10]) { const co = Math.cos(c[11]), si = Math.sin(c[11]); A[j] = c[3] * co; A[j + 2] = -c[3] * si; A[j + 4] = c[4] * si; A[j + 6] = c[4] * co; A[j + 9] = 1; } else { A[j] = c[3]; A[j + 5] = c[4]; A[j + 10] = 1; }
      A[j + 15] = 1; A[j + 12] = c[0] - q[0]; A[j + 13] = c[1] - q[1]; A[j + 14] = c[2] - q[2]; m.setColorAt(i, F.setHex(c[5])); K[i * 4] = c[6]; K[i * 4 + 1] = c[8]; K[i * 4 + 2] = c[9]; K[i * 4 + 3] = c[10];
    } m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = m.geometry.attributes.par.needsUpdate = true;
  }
  /** kusy oblaku podľa jeho druhu (src/planes/oblaky-let.js), rovnaké pre všetkých hráčov */
  oblak({ u, q, r, v, mn }) { return { P: kusy(q, { r, v, mn, s: Math.abs(u.p[0] + u.p[1]) % 9973 }) }; }
  /** farby oblakov podľa oblohy: h.sky() = obloha hry (src/sky.js), bez nej len podľa výšky slnka */
  svetlo() {
    const m = this.MR; if (!m) return; const U = m.material.userData.u, sky = this.h.sky && this.h.sky(), E = this.h.E();
    if (sky && sky.u && sky.u.hor) { const u = sky.u, noc = u.night ? u.night.value : 0; U.uHor.value.copy(u.hor.value); U.uTien.value.copy(u.hor.value).multiplyScalar(0.62); U.uSvet.value.copy(u.sunC.value).lerp(BIELA, 0.55).multiplyScalar(1.12); U.uNoc.value = 1 - 0.92 * noc; U.uSun.value.copy(u.sun.value); U.uSivo.value = u.sivo ? u.sivo.value : 0; const hm = u.uHm ? u.uHm.value : 0; U.uDal.value.set(6000 * (1 - 0.6 * hm), 13000 * (1 - 0.6 * hm)); }
    else { const den = hl(-6, 8, E); U.uNoc.value = 0.08 + 0.92 * den; U.uSvet.value.setRGB(1, 0.72 + 0.28 * hl(0, 14, E), 0.5 + 0.5 * hl(0, 14, E)); U.uSun.value.set(0, Math.sin(Math.max(0.05, E * Math.PI / 180)), -Math.cos(E * Math.PI / 180)); }
  }
  /** Ako hlboko je pilot v oblaku, 0 až 1. Vnútri je všade bielo: obraz prekryje svetlá vrstva nad plátnom hry (lacné aj na mobile, nič sa nekreslí navyše). */
  hustota(p) { let a = 0; for (const c of this.KL || []) { const dx = (p.x - c[0]) / (c[3] * 0.42), dy = (p.y - c[1]) / (c[10] ? 70 : c[4] * 0.42), dz = (p.z - c[2]) / ((c[10] ? c[4] : c[3]) * 0.42), q = dx * dx + dy * dy + dz * dz; if (q < 1) a = Math.max(a, Math.min(1, c[6] * 1.3) * (1 - q * q)); } return a; }
  vOblaku(p, dt) {
    const a = this.hustota(p); this.vObl = (this.vObl || 0) + (a - (this.vObl || 0)) * Math.min(1, dt * 2.5); if (typeof document === 'undefined') return; let e = this.mlieko;
    if (!e) { if (this.vObl < 0.02) return; const pl = this.h.renderer && this.h.renderer.domElement; if (!pl || !pl.parentNode) return; e = this.mlieko = document.createElement('div'); e.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0'; pl.parentNode.insertBefore(e, pl.nextSibling); }
    const U = this.MR && this.MR.material.userData.u, t = U ? U.uTien.value : null, n = U ? U.uNoc.value : 1, s = U ? U.uSivo.value : 0, f = (v, w) => Math.round(255 * Math.min(1, ((t ? v * 0.45 : 0.4) + w * (1 - 0.5 * s)) * n));
    e.style.background = `rgb(${f(t ? t.r : 0, 0.5)},${f(t ? t.g : 0, 0.52)},${f(t ? t.b : 0, 0.55)})`; e.style.opacity = this.vObl < 0.02 ? 0 : Math.min(0.97, this.vObl * 1.15).toFixed(2);
  }
  /** Raz za let povie pilotovi, prečo to nenesie a kde hľadať stúpanie. Jedna krátka veta, aby sa na mobile zmestila do riadka. */
  rada(dt) {
    this.tLet = (this.tLet || 0) + dt; if (this.radil || this.tLet < 25 || !this.h.toast) return; this.radil = 1; if (this.S * (this.ter ?? 1) >= 0.12) return; const a = this.h.poc() || {}, E = this.h.E();
    this.h.toast((a.dazd || 0) > 0.08 || (a.sneh || 0) > 0.05 ? 'V daždi a snežení termika nie je, stúpa to len na náveternom svahu.' : this.h.rok() === 'zima' ? 'V zime termika nie je. Stúpanie hľadaj na náveternom svahu a vo vlne za hrebeňom.' : E < 14 ? 'Slnko je nízko, termika ešte nie je. Drž sa náveterného svahu.' : 'Pod súvislou oblačnosťou termika nie je. Drž sa náveterného svahu.');
  }
  /** prúdy do 2,5 km od pilota */
  hladaj(p) {
    const { net, land, cas, E, rok, poc } = this.h, raw = net.raw, X = raw.lon * raw.kx, Y = raw.lat * raw.ky, T = cas(), e = this.ed(p.x, p.z), ter = e ? e.M.termika(e.hod) : 1; let a = poc() || {}; const a0 = a; if (e) { const s = e.M.stav(e.lon, e.lat, e.hod, { obl: a.sivo > 0 ? 0.65 + 0.39 * a.sivo : 0.35, dazd: a.dazd || 0, dno: e.M.d.z.dno || 1800 }); a = { sivo: Math.max(Math.max(0, s.obl - 0.65) / 0.35 * 0.9, s.tien * 0.9), dazd: s.dazd, sneh: a.sneh || 0 }; this.dno = s.dno; } else this.dno = 0; this.hladajEd(p, e); this.ter = ter; const S = (this.S = silaDna(E(), rok(), a)), I0 = Math.floor((p.x + X) / BUN), J0 = Math.floor((p.z - Y) / BUN), L = []; if (S < 0.12 || ter < 0.05) { this.L = L; return; }
    const V = this.h.vlast ? this.h.vlast() : null, sky = this.h.sky && this.h.sky(), sl = sky && sky.u && sky.u.sun ? sky.u.sun.value : null, w = a0.w || [0, 0]; if (V) { const n = performance.now(); if (n - (this.tV || -1e9) > 5000) { this.tV = n; V.upravy = this.h.mapa ? (e ? e.M.L.uprava || [] : []) : upravyMapy(); V.nacitaj(raw.lon + p.x / raw.kx, raw.lat - p.z / raw.ky).catch(() => { V.meta = null; }); } }
    /** koľko slnka dostane svah oproti rovine: svah privrátený k slnku hreje viac, odvrátený menej */
    const svah = (x, z, y) => { const gx = ((land.at(x + 40, z)?.[0] ?? y) - (land.at(x - 40, z)?.[0] ?? y)) / 80, gz = ((land.at(x, z + 40)?.[0] ?? y) - (land.at(x, z - 40)?.[0] ?? y)) / 80; return sl && sl.y > 0.05 ? med((-gx * sl.x + sl.y - gz * sl.z) / Math.hypot(gx, 1, gz) / Math.max(0.25, sl.y), 0.45, 1.5) : 1 + med(-gz, -0.3, 0.35); };
    const daj = (id, x, z, zak) => {
      const D = Math.hypot(x - p.x, z - p.z); if (D > 2600) return; const f0 = T + nah(id, 1) * OBDOBIE, e = Math.floor(f0 / OBDOBIE), h = cislo(id, e), f = f0 - e * OBDOBIE; if (f > ZIVOT) return; let b = null;
      if (!zak) { // prúd sa odtrhne tam, kde to mapa najviac dovolí: zo šiestich miest v bunke vyhrá to s najlepším ohrevom a spúšťačom (assets/termika)
        if (V && V.meta) for (let c = 0; c < 6; c++) { const cx = x + (nah(h, 20 + c) - 0.5) * 900, cz = z + (nah(h, 30 + c) - 0.5) * 900, q = V.bod(raw.lon + cx / raw.kx, raw.lat - cz / raw.ky); if (!q) continue; const s = (0.25 + q.spust / 255) * q.ohrev / 100 * (0.75 + 0.5 * nah(h, 40 + c)); if (!b || s > b.s) b = { s, cx, cz, q }; }
        if (b) { x = b.cx; z = b.cz; } else { x += (nah(h, 2) - 0.5) * 420; z += (nah(h, 3) - 0.5) * 420; } if (nah(h, 9) > 0.3 + 0.5 * S + (b ? 0.35 * b.q.spust / 255 - 0.1 : 0.05)) return;
      }
      const m = land.at(x, z); if (!m) return; const y = m[0], hreje = m[2] > 140 || (b && b.q.povrch === 0) ? 0 : (b ? b.q.ohrev / 100 * (0.75 + 0.5 * b.q.spust / 255) : m[3] > 120 ? 0.5 : 1) * (zak || 1) * svah(x, z, y); if (hreje * S < 0.12) return;
      const dosah = y + raw.h0 + 650 + 1050 * S * Math.min(1.2, 0.6 + 0.5 * hreje), dno = this.dno || 2500, vrch = Math.min(dno, dosah), /* strop termiky je spodok oblakov zvoleného počasia */ Hm = vrch - raw.h0 - y; if (Hm < 250) return;
      // život prúdu: bublina rastie od zeme (4 minúty), silnie, na konci sa odtrhne od zeme a doznieva hore. Vietor ho nakláňa. Kopa vznikne, len keď dosiahne spodok oblakov, rastie a rozpadá sa s ním.
      const W = ter * (1 + 3 * S) * Math.min(1.3, hreje) * (0.8 + 0.4 * nah(h, 4)), H = Math.max(200, Hm * (0.3 + 0.7 * hl(0, 240, f))), nk = 0.5 / Math.max(1.5, W), nd = Math.min(1, 0.8 / (Math.hypot(w[0], w[1]) * nk || 1));
      L.push({ id, x, z, y, H, W, R: (75 + 60 * nah(h, 5)) * (0.85 + 0.15 * Math.min(2, W / 2.5)), k: hl(0, 140, f) * (1 - hl(ZIVOT - 180, ZIVOT, f)), y0: Hm * 0.8 * hl(ZIVOT - 260, ZIVOT, f), nx: w[0] * nk * nd, nz: w[1] * nk * nd, kopa: dosah >= dno - 40 ? hl(230, 520, f) * (1 - hl(ZIVOT - 90, ZIVOT, f)) : 0, rast: 0.45 + 0.55 * hl(260, 800, f), D, h });
    };
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { const I = I0 + i, J = J0 + j; daj(cislo(I, J, 771), (I + 0.5) * BUN - X, (J + 0.5) * BUN + Y, 0); } SKALY.forEach(([lo, la], i) => daj(cislo(i, 88), net.X(lo * 1e7), net.Z(la * 1e7), 1.6)); this.L = L.sort((a, b) => a.D - b.D);
  }
  /** Vzduch nad svahom, do ktorého svieti slnko, sa ohrieva a tečie po ňom hore (anabatický vietor): slabé stúpanie do 200 m nad svahom, len keď hreje slnko. Tienený svah nedá nič. */
  svahSlnko(x, y, z) {
    if (this.S < 0.15) return 0; const l = this.h.land, m = l.at(x, z); if (!m) return 0; const nad = y - m[0]; if (nad > 200 || nad < 0) return 0; const sky = this.h.sky && this.h.sky(), sl = sky && sky.u && sky.u.sun ? sky.u.sun.value : null; if (!sl || sl.y < 0.1) return 0;
    const gx = ((l.at(x + 50, z)?.[0] ?? m[0]) - (l.at(x - 50, z)?.[0] ?? m[0])) / 100, gz = ((l.at(x, z + 50)?.[0] ?? m[0]) - (l.at(x, z - 50)?.[0] ?? m[0])) / 100, sk = Math.hypot(gx, gz); if (sk < 0.12) return 0;
    return 1.1 * this.S * (this.ter ?? 1) * med((-gx * sl.x - gz * sl.z) / sk, 0, 1) * med((sk - 0.12) / 0.3, 0, 1) * hl(0, 25, nad) * (1 - hl(90, 200, nad));
  }
  /** o koľko m/s vzduch stúpa v bode; medzi prúdmi pomaly klesá */
  vz(x, y, z) { let v = 0; for (const t of this.L) { const d = Math.max(0, y - t.y), r = Math.hypot(x - t.x - t.nx * d, z - t.z - t.nz * d); if (r < t.R * 4 && y > t.y - 20) v += prud(t, r, y - t.y); } v = this.L.length && !v ? -0.15 : med(v, -1.2, 5.5); v += this.svahSlnko(x, y, z); const e = this.ed(x, z); if (e) { const g = this.h.land.at(x, z); if (g) v += e.M.up(e.lon, e.lat, y + e.h0, g[0] + e.h0, e.hod, this.h.cas()); } return v; }
  krok(dt) {
    const p = this.h.pilot(); if (!p) return this.vyp(); if (!this.V) this.zapni(); if ((this.t -= dt) <= 0) { this.t = 1.5; this.hladaj(p); } const T = this.h.cas() % 100000, M = (this.M ||= new THREE.Matrix4()), Q = (this.Q ||= new THREE.Quaternion()), U = (this.U ||= new THREE.Euler(0, 0, 0, 'YXZ')), P = (this.P ||= new THREE.Vector3()), W = (this.sc ||= new THREE.Vector3(2.5, 2.5, 2.5)); let n = 0;
    for (const t of this.N.length ? [...this.N, ...this.L] : this.L) { if (t.D > 1500 || t.k * t.W < 0.9 || n + VTAKOV > VTAKOV * 8) continue; for (let i = 0; i < 2 + (t.h & 3) % 3; i++) { const R = t.R * (0.35 + 0.18 * i), a = T * (9 / R) + i * 2.3, yy = t.y + t.H * (0.32 + 0.14 * i) + Math.sin(T * 0.05 + i) * 18; U.set(0, -a, 0.42); P.set(t.x + (t.nx || 0) * (yy - t.y) + Math.cos(a) * R, yy, t.z + (t.nz || 0) * (yy - t.y) + Math.sin(a) * R); U.y = Math.atan2(Math.sin(a), -Math.cos(a)); this.V.setMatrixAt(n++, M.compose(P, Q.setFromEuler(U), W)); } }
    this.V.count = n; this.V.visible = n > 0; if (n) this.V.instanceMatrix.needsUpdate = true;
    this.svetlo(); this.vOblaku(p, dt); this.rada(dt);
    if (this.MR && this.MR.count && this.lon !== this.h.net.raw.lon) this.mraky(p); // iná stanica posunula počiatok krajiny
  }
}
