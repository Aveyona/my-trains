// Misie z Handlovej: päť miest v Bralskom tuneli, kde po daždi tečie voda (Voda v tuneli), a skupiny baníkov s lampami pri trati (Posledný vlak uhlia).
// Priebeh úloh dopĺňa triedu RadioMisie (src/radio-misie.js), prácu tunelára kreslí src/karci.js. Miesta v tuneli sú rovnaké pre oboch hráčov.
import * as THREE from 'three';
import { Builder } from './build.js';

const POMALY = 30, STOJ_S = 20, VIDNO = 1500, DO = 40, ZA = 60, OZVI = 1000, SKLENE = 'Sklené pri Handlovej';
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
/** kde v tuneli sa voda objaví: diel dlhšieho kusa od Handlovej; tunel je v sieti na dvoch hranách */
const DIELY = [[0.3, 0.8], [0.2, 0.46, 0.72]];
let pam = null, pamS = '';

/** päť prameňov od Handlovej: [{ e, s }]; prázdne, kým tunel nie je načítaný */
export function pramene(net) {
  const st = net.stations.find((x) => x && x.name === SKLENE); if (!st) return []; const L = [];
  for (const E of Object.values(net.edges)) if (E && E.tu) for (const t of E.tu) if (t[1] - t[0] > 1000) { const m = net.at(E.i, (t[0] + t[1]) / 2, {}); const d = Math.hypot(m.x - st.x, m.z - st.z); if (d < 6000) L.push({ e: E.i, a: t[0], b: t[1], d }); }
  if (L.length !== 2) return []; const k = L.map((x) => x.e).join(); if (pamS === k && pam) return pam; L.sort((a, b) => b.d - a.d); const o = [];
  L.forEach((t, i) => { const r = (s) => { const p = net.at(t.e, s, {}); return Math.hypot(p.x - st.x, p.z - st.z); }, od = r(t.a) > r(t.b); for (const f of DIELY[i]) o.push({ e: t.e, s: od ? t.a + (t.b - t.a) * f : t.b - (t.b - t.a) * f }); });
  pamS = k; return (pam = o);
}

const HOTOVE = ['Prvý odtok je čistý. Môžeme ďalej.', 'Druhý odtok berie vodu. Môžeme ďalej.', 'Hlavný prameň tečie do žľabu. Môžeme ďalej.', 'Rúrka je voľná. Ostáva posledný.', 'Piaty odtok je čistý. Tunel je v poriadku.'];
const PRIDE = ['O @ sa v tuneli leskne stena. Choď najviac 30 km/h, poviem ti, kedy zastaviť.', 'Ďalšia voda je o @. Choď pomaly, ozvem sa.', 'O @ počuť hlavný prameň. Pomaly, prosím.', 'O @ kvapká na koľajnice. Choď pomaly.', 'Posledný prameň je o @. Pomaly, nech ho neprejdeme.'];
const SKUPINY = [['Prví baníci stoja pri trati.', 'Prvá skupina ti máva lampami.'], ['Druhá skupina čaká, sú tu aj deti.', 'Deti kričali hlasnejšie než trúba.'], ['Posledná skupina stojí pred cieľom.', 'Lampy ostali hore, kým nezmizol posledný vozeň.']];
const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
let ziara = null;
/** mäkké svetlo okolo plameňa */
export function halo(m, k = 0.55) { if (!ziara) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 1, 32, 32, 31); q.addColorStop(0, 'rgba(255,214,140,1)'); q.addColorStop(0.25, 'rgba(255,176,80,.45)'); q.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); ziara = new THREE.CanvasTexture(c); } const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ziara, transparent: true, depthWrite: false, opacity: k, blending: THREE.AdditiveBlending })); s.scale.setScalar(m); return s; }
/** banícka lampa: telo a sklo s plameňom, výška 0,3 m, závesný bod v nule */
export function lampaGeo() { const b = new Builder(), z = new Builder(); b.rod([0, -0.02, 0], [0, 0.02, 0], 0.012, 0x3a3f42, 6).rod([0, -0.09, 0], [0, -0.04, 0], 0.045, 0x8a6a2c, 12).rod([0, -0.3, 0], [0, -0.21, 0], 0.055, 0x8a6a2c, 12); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, x = Math.cos(a) * 0.045, y = Math.sin(a) * 0.045; b.rod([x, -0.22, y], [x, -0.08, y], 0.005, 0x6d5222, 5); } z.rod([0, -0.21, 0], [0, -0.09, 0], 0.032, 0xffd58a, 10); return [b.build(), z.build()]; }
const svietiM = new THREE.MeshBasicMaterial({ vertexColors: true });

/** úlohy sa pridajú k misiám vysielačky; h.pomoc() = tunelár ešte pracuje */
export function pridajHandlovu(P) {
  /** vzdialenosť k miestu úlohy pred vlakom, null = už je za ním alebo ešte ďaleko */
  P.kPrameni = function (k) { const i = +k.slice(-1) - 1, { net, trat } = this.h, L = pramene(net)[i], c = L && trat.h.celo(1); if (!c || !c.l) return null; for (const q of net.ahead(c.l, 1, 4200)) { const d = (L.s - q.from) * q.sign; if (q.e === L.e && d >= 0 && d <= q.len + 0.01) return { ...L, sm: q.sign, d: q.d0 + d }; } return null; };
  for (let i = 0; i < 5; i++) {
    P['z_pramen' + (i + 1)] = function () { const L = this.kPrameni('pramen' + (i + 1)), v = Math.abs(this.h.S.v); if (!L || L.d > OZVI || L.d < v * v / 0.9 + 50) return null; const { net } = this.h; return { ...L, i, cis: 0, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: PRIDE[i].replace('@', kde(L.d)) }; };
    P['k_pramen' + (i + 1)] = function (s, dt, v, d) {
      if (d < -ZA) return this.hotovo(false, 'Prešiel si okolo vody bez zastavenia. Odtok vyčistí ráno čata.');
      if (s.stoji) { if (v > 0.5) { s.stoji = 0; s.pod = undefined; return; } s.cis += dt; const caka = this.h.pomoc && this.h.pomoc(); s.pod = Math.min(caka ? 0.97 : 1, s.cis / STOJ_S); s.txt = 'Stoj. Tunelár svieti na stenu a čistí odtok.'; if (s.cis >= STOJ_S && !caka) this.hotovo(true, HOTOVE[i]); return; }
      if (v < 0.05 && d <= DO) { s.stoji = 1; return; } if (d < 400 && this.rychlo(s, dt, POMALY, 'V tuneli s vodou sa ide najviac 30 km/h. Odtok vyčistí ráno čata.')) return;
      if (d < 130 && !s.r1) { s.r1 = 1; this.h.radio('Tunelár', 'Už to vidím, spomaľ.'); } if (d < DO - 5 && !s.r2) { s.r2 = 1; this.h.radio('Tunelár', 'Stoj, tu to tečie!'); }
      s.txt = d <= DO ? 'Zastav, voda je tu.' : v * 3.6 > POMALY + 4 ? `Spomaľ na ${POMALY} km/h!` : `Voda je o ${kde(d)}. Choď najviac ${POMALY} km/h a zastav pri nej.`;
    };
  }
  for (let i = 0; i < 3; i++) {
    P['z_kahan' + (i + 1)] = function () { const b = this.miesto(this.od, 2600, 250, 7); return b && { ...b, t: `${SKUPINY[i][0]} Sú o ${kde(b.d)}, bezpečne ďalej od koľaje. Zatrúb, keď pôjdeš okolo.` }; };
    P['s_kahan' + (i + 1)] = function (s) {
      const G = (s.G = new THREE.Group()), [tel, pl] = lampaGeo(); s.L = [];
      for (let k = 0; k < 6; k++) {
        const u = k * 1.7 - 4.2, o = s.bk * (6.8 + (k % 2) * 1.0), [x, z] = this.bod(s, u, o), dieta = i === 1 && k % 3 === 1, c = this.clovek(s, x, z, s.y, { hore: [0x2b3440, 0x3a3a36, 0x26303a, 0x40382e][k % 4], dole: 0x23262b, ciapka: dieta ? 0xc23a2a : [0xd8b13a, 0xe8e4d8][k % 2], zena: i === 1 && k % 3 === 2 }, dieta ? { m: 0.68 } : undefined);
        const [lx, lz] = this.bod(s, u + 0.42, o - s.bk * 0.12), y = this.h.ces.zem(lx, lz, s.y), g = new THREE.Group(); g.add(new THREE.Mesh(tel, mat), new THREE.Mesh(pl, svietiM)); const h = halo(1.5); h.position.y = -0.15; g.add(h); g.position.set(lx, y + (dieta ? 0.75 : 1.05), lz); G.add(g); s.L.push([g, g.position.y, c]);
      } this.h.scene.add(G);
    };
    P['k_kahan' + (i + 1)] = function (s, dt, v, d) {
      const { center } = this.h; if (s.zahukal && d < 350 && d > -40 && !s.ok) { s.ok = 1; } for (const c of s.C || []) { const a = Math.atan2(-(center.x - c.x), -(center.z - c.z)); c.zrus().cakaj(1, s.ok ? 'mava' : 'volny', a); } for (const [k, q] of (s.L || []).entries()) q[0].position.y = q[1] + (s.ok ? 0.35 + Math.sin(this.T * 4 + k) * 0.12 : 0);
      s.txt = s.ok ? 'Počuli ťa a mávajú ti lampami.' : d > 350 ? `Baníci s lampami sú o ${kde(d)}.` : 'Teraz zatrúb!'; if (d > -40) return; for (const c of s.C || []) c.zrus().cakaj(6, 'mava').cakaj(1e6); this.hotovo(!!s.ok, s.ok ? SKUPINY[i][1] : 'Prešiel si potichu. Baníci ti aj tak zamávali.');
    };
  }
}

/** voda v tuneli: potôčiky na stene, kvapky, mláka a lampa, ktorá miesto označí */
/** vlhká škvrna s rozmazaným okrajom a stekajúce pramienky; druhá sa dá zvislo opakovať, aby tiekla */
function kresliVodu() {
  const P = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, N = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }, r = (i, k) => { const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
  const [a, g] = P(256, 512); for (let i = 0; i < 260; i++) { const y = r(i, 1) * 512, s = 0.35 + 0.65 * (y / 512), x = 128 + (r(i, 2) - 0.5) * 170 * s, R = 14 + r(i, 3) * 30, q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, 'rgba(14,17,18,0.16)'); q.addColorStop(1, 'rgba(14,17,18,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  const [b, h] = P(256, 512); for (let i = 0; i < 34; i++) { const x0 = 128 + (r(i, 5) - 0.5) * 190 * (0.5 + 0.5 * r(i, 6)), A = 2 + r(i, 7) * 6, f = r(i, 8) * 6.28, w = 1 + r(i, 9) * 4, jas = 1 - Math.abs(x0 - 128) / 110; for (let y = 0; y < 512; y += 4) { const u = y / 512 * 6.2832, X = (v) => x0 + Math.sin(v + f) * A + Math.sin(v * 3 + f * 2) * A * 0.35, al = jas * (0.1 + 0.4 * Math.max(0, Math.sin(u * (2 + (i % 4)) + f * 3)) ** 2); h.strokeStyle = `rgba(200,222,232,${al.toFixed(3)})`; h.lineWidth = w; h.beginPath(); h.moveTo(X(u), y); h.lineTo(X(u + 4 / 512 * 6.2832), y + 4); h.stroke(); } }
  const t = N(b); t.wrapT = THREE.RepeatWrapping; return [N(a), t];
}
export class VodaTunel {
  /** h = { scene, net, center, S, on() = beží misia, hot(i) = odtok je vyčistený } */
  constructor(h) { this.h = h; this.M = new Map(); this.t = 0; this.T = 0; }
  krok(dt) {
    this.T += dt; if (this.tx) this.tx[1].offset.y = (this.T * 0.55) % 1; if ((this.t += dt) > 0.5) { this.t = 0; const L = this.h.on() && this.h.S.run ? pramene(this.h.net) : [], c = this.h.center; for (let i = 0; i < 5; i++) { let q = null; if (L[i]) { const a = this.h.net.at(L[i].e, L[i].s, {}); if (Math.hypot(a.x - c.x, a.z - c.z) < VIDNO) q = a; } const m = this.M.get(i); if (q && !m) this.postav(i, L[i], q); else if (!q && m) this.zahod(i); } }
    for (const [i, m] of this.M) { const hot = this.h.hot(i), D = Math.hypot(m.G.position.x - this.h.center.x, m.G.position.z - this.h.center.z); m.w += ((hot ? 0 : 1) - m.w) * Math.min(1, dt * 0.6); m.mlaka.scale.set(Math.max(0.02, m.w), 1, Math.max(0.02, m.w)); if (D > 260) { m.kv.visible = false; continue; } m.kv.visible = m.prud.visible = m.w > 0.1; const A = m.kv.geometry.attributes.position; for (let k = 0; k < A.count; k++) { let y = A.getY(k) - dt * (3 + (k % 5) * 0.5); if (y < -0.5) y = 5.6 - (k % 7) * 0.3; A.setY(k, y); } A.needsUpdate = true; m.halo.material.opacity = 0.5 + Math.sin(this.T * 9) * 0.04 + Math.sin(this.T * 23) * 0.03; }
  }
  miesta() { return pramene(this.h.net); }
  zahod(i) { const m = this.M.get(i); this.M.delete(i); this.h.scene.remove(m.G); m.G.traverse((o) => { if (o.geometry && !o.isSprite) o.geometry.dispose(); }); }
  postav(i, L, a) {
    const G = new THREE.Group(), y = this.h.net.y(L.e, L.s), sd = i % 2 ? 1 : -1, P = [[3.26, -0.5], [3.26, 2.2], [3.06, 4.4], [2.46, 5.74]], b = new Builder(); G.position.set(a.x, y, a.z); G.rotation.y = Math.atan2(a.tx, a.tz); // +z = smer hrany, +x = vľavo od nej
    const plat = (hz, k, m) => { const n = 12, Q = [], U = [], I = [], bod = (v) => { const q = v * (P.length - 1), a = Math.min(P.length - 2, q | 0), f = q - a; return [P[a][0] + (P[a + 1][0] - P[a][0]) * f, P[a][1] + (P[a + 1][1] - P[a][1]) * f]; }; for (let r = 0; r <= n; r++) { const [x, h] = bod(r / n); for (const c of [0, 1]) { Q.push(sd * (x - k), h, (c * 2 - 1) * hz); U.push(c, r / n); } if (r) { const o = r * 2; I.push(o - 2, o - 1, o, o - 1, o + 1, o); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(Q, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return new THREE.Mesh(g, m); };
    const T = (this.tx = this.tx || kresliVodu()), LM = (map, op, e = 0) => new THREE.MeshLambertMaterial({ map, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, emissive: e, emissiveMap: e ? map : null });
    this.ms = this.ms || [LM(T[0], 0.9), LM(T[1], 0.75, 0x1c2a30)]; const vlh = plat(2.6, 0.012, this.ms[0]), prud = plat(1.5, 0.035, this.ms[1]); vlh.renderOrder = 1; prud.renderOrder = 2;
    const mlaka = new THREE.Mesh(new THREE.CircleGeometry(1, 22).rotateX(-Math.PI / 2).scale(0.75, 1, 3.2), (this.mm = this.mm || new THREE.MeshPhongMaterial({ color: 0x26363d, transparent: true, opacity: 0.85, shininess: 120, specular: 0xdfeef5 }))); mlaka.position.set(sd * 2.5, -0.44, 0);
    const n = 46, K = new Float32Array(n * 3); for (let k = 0; k < n; k++) { K[k * 3] = sd * (1.9 + (k * 37 % 100) / 85); K[k * 3 + 1] = (k * 53 % 100) / 100 * 5.8 - 0.4; K[k * 3 + 2] = ((k * 71 % 100) / 100 - 0.5) * 3; } const kg = new THREE.BufferGeometry(); kg.setAttribute('position', new THREE.BufferAttribute(K, 3)); const kv = new THREE.Points(kg, (this.km = this.km || new THREE.PointsMaterial({ color: 0xb8d4e0, size: 0.028, transparent: true, opacity: 0.6, depthWrite: false }))); kv.frustumCulled = false;
    const [tel, pl] = lampaGeo(), lam = new THREE.Group(), hl = halo(2.6); lam.add(new THREE.Mesh(tel, mat), new THREE.Mesh(pl, svietiM)); hl.position.y = -0.15; lam.add(hl); lam.position.set(sd * 3.05, 2.5, 2.3); lam.scale.setScalar(1.3); b.rod([sd * 3.27, 2.56, 2.3], [sd * 3.03, 2.54, 2.3], 0.015, 0x6b6257, 6);
    G.add(new THREE.Mesh(b.build(), mat), vlh, prud, mlaka, kv, lam); this.h.scene.add(G); this.M.set(i, { G, prud, mlaka, kv, halo: hl, w: 1 });
  }
}
