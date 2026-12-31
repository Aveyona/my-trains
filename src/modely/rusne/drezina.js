// Ručná páková drezina: drevená plošina na štyroch kolesách, uprostred koza z trámov a na nej dvojramenná páka. Nemá motor, pult ani rýchlomer, poháňa ju len pumpovanie.
// Vlastný model podľa fotiek ručných drezín z múzeí (Vydrovská dolina, Rosnička). Rozmery a hmotnosť sú odhad, jazdu počíta src/pumpari.js.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { K } from './rad75x.js';
import { F, YC, LP, R, ZS, W, DL, JA, uhol, pumpar, ozivDrezinu } from '../../drezina.js';

const TR = 0x5a3f28, TR2 = 0x6b4c31, ZEL = 0x24282a, OCEL = 0x8d9194, HRD = 0x6a4632, MOS = 0xb08a3e, DUB = 0x9a7448, NAP = 0.75;
const DOSKY = [0x8b7355, 0x7b664c, 0x957d5e, 0x6f5c45, 0x84705a, 0x9a8468], nah = (n) => { const x = Math.sin(n * 91.7) * 4375.5; return x - Math.floor(x); }, doska = (i) => DOSKY[Math.floor(nah(i) * DOSKY.length)];
const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.08 });
/** kde je lampáš, debna s náradím a brzdový pedál pred tým, kto stojí vzadu */
const LAM = [0.63, F + 0.3, DL - 0.13], DEB = [-0.57, 0], PED = [0.3, ZS - 0.42];

/** trám medzi dvoma bodmi, w × h; h ide čo najviac hore */
function tram(b, a, c, w, h, f) { const z = new THREE.Vector3(c[0] - a[0], c[1] - a[1], c[2] - a[2]), l = z.length(); z.normalize(); const x = new THREE.Vector3(0, 1, 0).cross(z); if (x.lengthSq() < 1e-6) x.set(1, 0, 0); x.normalize(); const y = z.clone().cross(x); return b.geo(new THREE.BoxGeometry(w, h, l), f, new THREE.Matrix4().makeBasis(x, y, z).setPosition((a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2)); }

/** rám, podlaha, koza s ložiskom, prevod, debna s náradím; čo hráč vidí aj zvonku, aj z plošiny */
function telo(b) {
  // dva pozdĺžne trámy, priečniky, ložiská náprav
  for (const s of [-1, 1]) { b.box(s * 0.5, F - 0.12, 0, 0.12, 0.15, 2 * DL - 0.04, TR); for (const z of [-NAP, NAP]) { b.box(s * 0.5, F - 0.235, z, 0.14, 0.09, 0.26, ZEL).box(s * 0.5, R + 0.01, z, 0.09, 0.2, 0.13, ZEL).rod([s * 0.545, R, z], [s * 0.58, R, z], 0.05, OCEL, 14); for (const e of [-1, 1]) b.rod([s * 0.565, F - 0.19, z + e * 0.09], [s * 0.565, F - 0.17, z + e * 0.09], 0.014, OCEL, 6); }
    for (const z of [-DL + 0.02, DL - 0.02]) b.box(s * 0.5, F - 0.12, z, 0.13, 0.16, 0.02, ZEL); }
  for (const z of [-DL + 0.07, -0.42, 0.42, DL - 0.07]) b.box(0, F - 0.1, z, 2 * W - 0.06, 0.1, 0.12, TR2);
  // dosky naprieč, každá trochu iná, s klincami; na okrajoch železná lišta
  const n = 19, d = 2 * DL / n; for (let i = 0; i < n; i++) { const z = -DL + d * (i + 0.5), o = nah(i + 3) * 0.03 - 0.015; b.box(o, F - 0.024 + nah(i) * 0.004, z, 2 * W - 0.03, 0.048, d - 0.007, doska(i)); for (const s of [-1, 1]) for (const e of [-0.035, 0.035]) b.rod([s * 0.5, F, z + e], [s * 0.5, F + 0.004, z + e], 0.007, 0x3f3a37, 6); }
  for (const s of [-1, 1]) b.box(s * (W + 0.004), F - 0.03, 0, 0.014, 0.05, 2 * DL, ZEL); for (const e of [-1, 1]) { b.box(0, F - 0.03, e * (DL + 0.004), 2 * W + 0.02, 0.05, 0.014, ZEL); for (const s of [-1, 1]) b.rod([s * 0.5, F - 0.13, e * DL], [s * 0.5, F - 0.13, e * (DL + 0.09)], 0.05, 0x3a2f27, 14); }
  // koza: na každej strane dva šikmé trámy a priečka, hore mosadzné ložisko čapu
  for (const s of [-1, 1]) { const x = s * 0.17; for (const e of [-1, 1]) { tram(b, [x, F, e * 0.42], [x, YC - 0.03, e * 0.045], 0.075, 0.085, TR); b.box(x, F + 0.02, e * 0.42, 0.13, 0.04, 0.16, ZEL); } b.box(x, F + 0.42, 0, 0.055, 0.075, 0.5, TR2).box(x, YC - 0.01, 0, 0.09, 0.15, 0.16, ZEL).rod([x - 0.05, YC, 0], [x + 0.05, YC, 0], 0.045, MOS, 16); for (const y of [F + 0.42]) for (const e of [-0.2, 0.2]) b.rod([x + s * 0.03, y, e], [x + s * 0.04, y, e], 0.014, OCEL, 8); }
  b.box(0, F + 0.42, 0.19, 0.3, 0.06, 0.05, TR2).box(0, F + 0.42, -0.19, 0.3, 0.06, 0.05, TR2).rod([-0.24, YC, 0], [0.24, YC, 0], 0.024, OCEL, 16);
  // ozubené koleso s kľukou pod podlahou
  b.rod([0.0, 0.42, 0.22], [0.035, 0.42, 0.22], 0.16, 0x4b4643, 28); for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2; b.rod([0, 0.42 + Math.cos(a) * 0.16, 0.22 + Math.sin(a) * 0.16], [0.035, 0.42 + Math.cos(a) * 0.16, 0.22 + Math.sin(a) * 0.16], 0.011, 0x4b4643, 5); } b.rod([-0.45, 0.42, 0.22], [0.45, 0.42, 0.22], 0.02, 0x5b5552, 12);
  // brzdové tiahlo a drevené kláty pri kolesách
  for (const s of [-1, 1]) { b.rod([s * 0.68, 0.38, -NAP + 0.33], [s * 0.68, 0.38, NAP - 0.33], 0.013, HRD, 6); for (const e of [-1, 1]) b.box(s * 0.745, 0.27, e * (NAP - R - 0.055), 0.08, 0.19, 0.07, 0x7a6046).rod([s * 0.7, 0.36, e * (NAP - R - 0.08)], [s * 0.6, F - 0.08, e * (NAP - R - 0.16)], 0.012, HRD, 6); }
  // debna s náradím, na nej vysielačka a trúbka
  { const [x, z] = DEB; b.box(x, F + 0.115, z, 0.3, 0.23, 0.5, 0x6d5f4e).box(x, F + 0.24, z, 0.325, 0.024, 0.53, 0x7d6e5a).box(x + 0.153, F + 0.19, z, 0.01, 0.06, 0.045, OCEL); for (const e of [-0.17, 0.17]) b.box(x, F + 0.12, z + e, 0.31, 0.24, 0.026, ZEL); b.box(x + 0.05, F + 0.27, z + 0.12, 0.07, 0.036, 0.15, 0x1d2022).box(x + 0.05, F + 0.289, z + 0.16, 0.045, 0.004, 0.05, 0x55605f).rod([x + 0.075, F + 0.27, z + 0.05], [x + 0.075, F + 0.27, z - 0.07], 0.006, 0x1d2022, 8).rod([x - 0.05, F + 0.275, z - 0.18], [x - 0.05, F + 0.275, z + 0.02], 0.011, MOS, 10); for (let i = 0; i < 5; i++) b.rod([x - 0.05, F + 0.275, z + 0.02 + i * 0.014], [x - 0.05, F + 0.275, z + 0.034 + i * 0.014], 0.013 + i * 0.006, MOS, 14); }
  // lampáš na každom konci: prútený kôš, sklo doplní lampy()
  for (const e of [-1, 1]) { const [x, y, z] = [e * LAM[0], LAM[1], e * LAM[2]]; b.box(x, F + 0.02, z, 0.15, 0.04, 0.15, ZEL).rod([x, F + 0.04, z], [x, F + 0.2, z], 0.02, ZEL, 10).rod([x, F + 0.19, z], [x, F + 0.23, z], 0.062, ZEL, 18).rod([x, y + 0.065, z], [x, y + 0.1, z], 0.06, ZEL, 18).rod([x, y + 0.1, z], [x, y + 0.14, z], 0.034, ZEL, 14); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.78; b.rod([x + Math.cos(a) * 0.056, F + 0.23, z + Math.sin(a) * 0.056], [x + Math.cos(a) * 0.056, y + 0.07, z + Math.sin(a) * 0.056], 0.005, ZEL, 6); } for (let i = 0; i < 6; i++) { const p = (q) => [x + Math.cos(q) * 0.07, y + 0.1 + Math.sin(q) * 0.11, z]; b.rod(p(i / 6 * Math.PI), p((i + 1) / 6 * Math.PI), 0.004, ZEL, 5); } }
}
/** dvojramenná páka s čapom v nule: dubový trám s železným kovaním, na koncoch priečne rukoväte pre dve ruky */
function pakaTvar() {
  const b = new Builder(); b.box(0, 0, 0, 0.075, 0.13, 0.3, ZEL).rod([-0.06, 0, 0], [0.06, 0, 0], 0.05, OCEL, 16);
  for (const e of [-1, 1]) { tram(b, [0, 0, e * 0.1], [0, 0, e * (LP - 0.04)], 0.06, 0.08, DUB); b.box(0, 0, e * (LP - 0.1), 0.072, 0.092, 0.05, ZEL).box(0, 0, e * 0.42, 0.07, 0.09, 0.035, ZEL).box(0, 0, e * (LP - 0.02), 0.08, 0.06, 0.07, ZEL).rod([-0.36, 0, e * LP], [0.36, 0, e * LP], 0.015, OCEL, 12); for (const s of [-1, 1]) b.rod([s * 0.1, 0, e * LP], [s * 0.36, 0, e * LP], 0.023, DUB, 14).rod([s * 0.355, 0, e * LP], [s * 0.37, 0, e * LP], 0.026, ZEL, 14); }
  b.rod([0.05, -0.04, 0.22], [0.02, -1.02, 0.22], 0.017, OCEL, 8).rod([0.03, -0.03, 0.22], [0.075, -0.03, 0.22], 0.026, MOS, 12); return b.build();
}
/** náprava s lúčovými kolesami na rozchod 1435 mm */
function naprava(zub) {
  const b = new Builder(), kruh = (r, t, x, w, c) => { const g = new THREE.CylinderGeometry(r, r, w, 36, 1, true), h = new THREE.CylinderGeometry(r - t, r - t, w, 36, 1, true), m = new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(x, 0, 0); h.scale(-1, 1, 1); b.geo(g, c, m).geo(h, c, m); for (const e of [-1, 1]) b.geo(new THREE.RingGeometry(r - t, r, 36), c, new THREE.Matrix4().makeRotationY(e * Math.PI / 2).setPosition(x + e * w / 2, 0, 0)); };
  for (const s of [-1, 1]) { kruh(R, 0.035, s * 0.752, 0.076, 0x57504b); kruh(R + 0.026, 0.05, s * 0.703, 0.024, OCEL); b.rod([s * 0.69, 0, 0], [s * 0.82, 0, 0], 0.052, ZEL, 16); for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; b.rod([s * 0.75, Math.cos(a) * 0.04, Math.sin(a) * 0.04], [s * 0.75, Math.cos(a) * 0.22, Math.sin(a) * 0.22], 0.0145, 0x4a4440, 7); } } b.rod([-0.7, 0, 0], [0.7, 0, 0], 0.027, 0x5b5552, 12);
  if (zub) { b.rod([0, 0, 0], [0.035, 0, 0], 0.075, 0x5b5552, 18); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; b.rod([0, Math.cos(a) * 0.076, Math.sin(a) * 0.076], [0.035, Math.cos(a) * 0.076, Math.sin(a) * 0.076], 0.011, 0x5b5552, 5); } }
  const B = new THREE.Group(), q = new THREE.Mesh(b.build(), MAT); q.position.y = R; q.castShadow = true; B.add(q); B.userData.wheels = [q]; return B;
}
/** brzdový pedál v bode nula, šliape sa naň dopredu a dolu */
function pedal() { const b = new Builder(); b.rod([-0.035, 0, 0], [0.035, 0, 0], 0.02, ZEL, 12).rod([0, 0, 0], [0, 0.13, 0.05], 0.013, ZEL, 8); tram(b, [0, 0.125, 0.0], [0, 0.155, 0.12], 0.13, 0.022, HRD); for (let i = 0; i < 4; i++) tram(b, [-0.055, 0.143 + i * 0.007, 0.015 + i * 0.028], [0.055, 0.143 + i * 0.007, 0.015 + i * 0.028], 0.008, 0.008, ZEL); return b.build(); }

function exterier() {
  const g = new THREE.Group(), b = new Builder(); telo(b); const T = new THREE.Mesh(b.build(), MAT), P = new THREE.Mesh(pakaTvar(), MAT); P.position.y = YC; for (const m of [T, P]) { m.castShadow = m.receiveShadow = true; g.add(m); }
  for (const e of [-1, 1]) { const q = new THREE.Mesh(pedal(), MAT); q.rotation.y = e < 0 ? Math.PI : 0; q.position.set(e * PED[0], F, e * PED[1]); g.add(q); }
  // sklo lampáša a dve malé červené sklá na každom čele
  const lamps = [-1, 1].map((e) => { const p = new Builder(), L = new Builder(), C = new Builder(), x = e * LAM[0], y = LAM[1], z = e * LAM[2]; L.rod([x, F + 0.232, z], [x, y + 0.063, z], 0.05, 0xffe2a8, 18);
    for (const s of [-1, 1]) { p.rod([s * 0.68, F - 0.03, e * DL], [s * 0.68, F - 0.03, e * (DL + 0.045)], 0.04, ZEL, 14); C.rod([s * 0.68, F - 0.03, e * (DL + 0.045)], [s * 0.68, F - 0.03, e * (DL + 0.051)], 0.032, 0xff2a1a, 14); } const m = new THREE.MeshBasicMaterial({ vertexColors: true }), a = new THREE.Mesh(L.build(), m), c = new THREE.Mesh(C.build(), m); g.add(new THREE.Mesh(p.build(), MAT), a, c); return { white: a, red: c }; });
  const head = new THREE.Group(), spots = [-1, 1].map((e) => { const s = new THREE.SpotLight(0xffd090, 0, 120, 0.4, 0.8, 1.2); s.position.set(e * LAM[0], LAM[1] + 0.35, e * (DL + 0.1)); s.target.position.set(0, 0.1, e * 22); head.add(s, s.target); return s; });
  const L = { body: g, head, bogies: [naprava(1), naprava(0)], lamps, spots, napisy: [], ziara: { biela: [[LAM[0], LAM[1], LAM[2] + 0.08]], cervena: [[-0.68, F - 0.03, DL + 0.08], [0.68, F - 0.03, DL + 0.08]] } }; ozivDrezinu(L, P); return L;
}

/** čo hráč vidí z plošiny: to isté, žiadny pult. Páka brzdy je pedál, ťah je veľká páka */
function interier() {
  const scene = new THREE.Scene(), root = new THREE.Group(), b = new Builder(), levers = [], prvky = [], PR = (id, q, r) => prvky.push({ id, p: q, r }); scene.add(root); telo(b); const telM = new THREE.Mesh(b.build(), MAT);
  const paka = new THREE.Mesh(pakaTvar(), MAT); paka.position.y = YC; paka.frustumCulled = false; const druhy = [null, null]; /** druhý hráč oproti: i = 0 vzadu, 1 vpredu, -1 nikto */ const oproti = (i) => [0, 1].forEach((j) => { if (i === j && !druhy[j]) { const g = (druhy[j] = new THREE.Group()), q = pumpar(2); q.position.set(0, F, ZS); g.rotation.y = j ? Math.PI : 0; g.add(q); g.userData.q = q; root.add(g); } if (druhy[j]) druhy[j].visible = i === j; });
  paka.onBeforeRender = () => { const a = uhol(JA.f); paka.rotation.x = a; paka.updateMatrixWorld(true); druhy.forEach((g, j) => { if (g && g.visible) g.userData.q.userData.pumpuj(j ? -a : a); }); }; root.add(telM, paka);
  // vlastné ruky na rukoväti: [vzadu, vpredu], ukazuje ich src/pumpari.js
  const ruky = [1, -1].map((e) => { const q = new Builder(); for (const s of [-1, 1]) { q.box(s * 0.23, 0.012, e * LP, 0.095, 0.075, 0.085, 0x5b4632); tram(q, [s * 0.23, 0, e * (LP + 0.02)], [s * 0.32, -0.13, e * (LP + 0.27)], 0.066, 0.066, 0xb0683a); } const m = new THREE.Mesh(q.build(), MAT); m.visible = false; m.frustumCulled = false; paka.add(m); return m; });
  const skla = [-1, 1].map((e) => { const q = new Builder(); q.rod([e * LAM[0], F + 0.232, e * LAM[2]], [e * LAM[0], LAM[1] + 0.063, e * LAM[2]], 0.05, 0xffffff, 18); const m = new THREE.Mesh(q.build(), new THREE.MeshBasicMaterial({ color: 0x6f6a5c })); root.add(m); return m; });
  // mosadzný visiaci zámok na koze a žltý klin pri kolese: postup pred odchodom
  const p = new Builder(); for (const e of [-1, 1]) { p.box(e * 0.17, F + 0.33, e * 0.235, 0.065, 0.065, 0.028, MOS).geo(new THREE.TorusGeometry(0.022, 0.006, 8, 18, Math.PI), OCEL, new THREE.Matrix4().makeTranslation(e * 0.17, F + 0.363, e * 0.235)); p.box(e * 0.66, F + 0.04, e * 0.62, 0.12, 0.08, 0.14, 0xc9a227).rod([e * 0.66, F + 0.08, e * 0.62], [e * 0.66, F + 0.15, e * 0.62], 0.008, OCEL, 8).rod([e * 0.62, F + 0.15, e * 0.62], [e * 0.7, F + 0.15, e * 0.62], 0.012, 0xc4261d, 10); } root.add(new THREE.Mesh(p.build(), MAT));
  PR('kluc', [0.17, F + 0.34, 0.25], 0.08); PR('rucka', [0.66, F + 0.1, 0.62], 0.1); prvky.push({ id: 'vysiel', p: [DEB[0] + 0.05, F + 0.29, DEB[1] + 0.12], r: 0.09, pevny: 1 }, { id: 'hukacka', p: [DEB[0] - 0.05, F + 0.28, DEB[1] - 0.06], r: 0.09, pevny: 1 }, { id: 'svetla', p: [-LAM[0], LAM[1], -LAM[2]], r: 0.12, pevny: 1 }); for (const x of [-0.24, 0, 0.24]) PR('tah', [x, YC, LP], 0.14); PR('brzda', [PED[0], F + 0.14, PED[1]], 0.1);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.15 }), ped = pedal(); for (const e of [1, -1]) {
    const c = new THREE.Group(), rT = new THREE.Group(), rS = new THREE.Group(), obal = new THREE.Group(), rB = new THREE.Group(), q = new THREE.Mesh(ped, mat); c.rotation.y = e < 0 ? Math.PI : 0;
    rT.name = 'pTah'; rT.position.set(0, YC, LP); rT.userData.uch = new THREE.Vector3(); rT.userData.len = 0; rS.name = 'pSmer'; rS.position.y = -9; rS.userData.uch = new THREE.Vector3(); rS.userData.len = 0; // páku smeru drezina nemá, ide tam, kam ju rozbehneš
    // hra otáča brzdu okolo osi y o 1,6 rad, pedálu z toho stačí štvrtina
    rB.name = 'pBrzda'; rB.userData.uch = new THREE.Vector3(0.14, 0, 0.05); obal.position.set(PED[0], F, PED[1]); obal.rotation.z = Math.PI / 2; q.rotation.z = -Math.PI / 2; const o = new THREE.Group(); o.add(q); rB.add(o); q.onBeforeRender = () => { o.rotation.y = -0.6 - (rB.rotation.y - 0.6) * 1.25; o.updateMatrixWorld(true); }; obal.add(rB); c.add(rT, rS, obal); root.add(c); levers.push({ rev: rS, power: rT, brake: rB }); }
  const sk = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }); sk.visible = false;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8f877a, 1.1), sun = new THREE.DirectionalLight(0xffffff, 1.0), lamp = [0, 1, 2, 3].map((i) => { const l = new THREE.PointLight(0xffd39a, 0, 4, 1.3); l.position.set(-LAM[0], i ? -50 : LAM[1] + 0.5, -LAM[2]); if (i) l.userData.nic = 1; scene.add(l); return l; }); scene.add(hemi, sun);
  const stoj = (x, z) => Math.abs(x) <= W + 0.1 && Math.abs(z) <= DL + 0.1 && !(Math.abs(x) < 0.4 && Math.abs(z) < 0.99) && !(x < -0.36 && Math.abs(z) < 0.3); // za okraj sa dá prestúpiť, čo sa potom stane, rieši src/pumpari.js
  return { ruky, oproti, scene, bezZrkadiel: true, vlastnyMuz: true, sklo: sk, znaky: [], panel: () => {}, lampas: (on) => skla.forEach((m) => m.material.color.setHex(on ? 0xffe2a8 : 0x6f6a5c)), levers, prvky, gomb: {}, hemi, sun, lamp, can: stoj, os: 0, F, seats: [{ x: 0, z: ZS + 0.2, yaw: 0 }, { x: 0, z: -ZS - 0.2, yaw: Math.PI }], okno: [0.9, F + 1.62, -DL, DL], konce: [root, (() => { const q = new THREE.Group(); root.add(q); return q; })()], eyeSit: F + 1.6, eyeStand: F + 1.62, standAt: [{ x: 0.3, z: 1.2 }, { x: -0.3, z: -1.2 }], paky: { tah: [0, YC, LP], smer: [0, YC, LP], brzda: [PED[0], F + 0.14, PED[1]] }, celo: { Y0: F, Y1: F + 1.9, Z0: -DL, Z1: -DL, X0: 0, X1: 0.8 }, nazvy: { tah: 'Páka na pumpovanie', brzda: 'Brzdový pedál', hukacka: 'Trúbka', svetla: 'Lampáš', rucka: 'Klin pod kolesom', kluc: 'Zámok na páke', vysiel: 'Vysielačka' } };
}

const start = [
  { druh: 'riadenie', prvok: 'kluc', nazov: 'Odomkni páku', popis: 'Mosadzný zámok visí na drevenej koze pod pákou. Odstavená drezina musí byť zamknutá, aby ju nikto neposunul na trať.', co: 'zámok pod pákou', preco: 'Zamknutou pákou sa nedá pumpovať.', cas: 1.2 },
  { druh: 'skuska', prvok: 'rucka', nazov: 'Odlož klin', popis: 'Žltý klin s červenou rukoväťou drží drezinu na mieste, keď na nej nikto nie je.', co: 'žltý klin s červenou rukoväťou', preco: 'Klin drží koleso, kým drezina stojí odstavená.', cas: 1.4 },
  { druh: 'brzda', prvok: 'brzda', nazov: 'Skús brzdu', popis: 'Chvíľu drž S alebo tlačidlo Brzda, stúpiš tým na brzdový pedál. Drevené kláty pritlačia na kolesá.' },
  { ...K.vys, popis: 'Vysielačkou na debne s náradím (alebo T) sa ohlás a požiadaj o povolenie na jazdu.' }, K.nav, { ...K.svet, nazov: 'Zapáľ lampáš', popis: 'Klikni na lampáš pri okraji plošiny alebo stlač A.', co: 'lampáš pri okraji plošiny', preco: 'Aby ťa na trati bolo vidno.' },
  { druh: 'odchod', prvok: 'tah', nazov: 'Pumpuj', popis: 'Keď je zelená, začni pumpovať (W alebo tlačidlo Zaber). Zaberaj vždy, keď je tvoja rukoväť hore. Brzda sa prvým záberom povolí sama.' },
];
/** spec.rucna = poháňa ju človek: nemá motor, palivo ani vzduch (src/pristroje.js, start.js, poruchy.js, technika.js). vmax je pre cestovný poriadok, skutočnú rýchlosť dáva pumpovanie (src/pumpari.js) */
export const drezina = { id: 'drezina', nazov: 'Páková drezina', cislo: '1', popis: 'Ručná drezina na pumpovanie, bez motora. Sám asi 40 km/h, dvaja v rytme až 100 km/h', cena: 2900, odmena: true, lenKupa: true, tlak: 7, start,
  spec: { rucna: true, mass: 620, power: 520, force: 760, vmax: 25, bv: 1.2, len: 3.3, bogie: NAP, wheel: R, floor: F, electric: false, ot: [210, 400], sirka: 0.85 }, farby: [], exterier, interier };
