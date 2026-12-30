// Ručná páková drezina: plošina z dosák na oceľovom ráme, uprostred stojan s dvojramennou pákou. Pohon je len ľudská sila.
// Vlastný model podľa fotiek dreziny ČHŽ vo Vydrovskej doline a dreziny Rosnička (Wikimedia Commons). Rozmery, hmotnosť, výkon a rýchlosť sú odhad.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { K } from './rad75x.js';
import { STAV } from '../../kontrolky.js';
import { F, YC, LP, R, ZS, JA, uhol, ozivDrezinu } from '../../drezina.js';

const MOD = 0x2f6390, MOT = 0x244e73, CI = 0x1f2224, CH = 0xb9bdbf, HRD = 0x6a4632, OS = 0, DL = 1.52, W = 0.8, NAP = 0.75;
const DOSKY = [0x8b7355, 0x7b664c, 0x957d5e, 0x6f5c45, 0x84705a, 0x9a8468], nah = (n) => { const x = Math.sin(n * 91.7) * 4375.5; return x - Math.floor(x); }, doska = (i) => DOSKY[Math.floor(nah(i) * DOSKY.length)];
const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0.08 });

/** rám, podlaha, stojan páky, zábradlia, debna s náradím */
function telo(b) {
  for (const s of [-1, 1]) {
    b.box(s * 0.56, F - 0.13, 0, 0.08, 0.14, 2 * DL - 0.1, MOD); for (const z of [-NAP, NAP]) { b.box(s * 0.56, 0.3, z, 0.1, 0.24, 0.16, MOT).rod([s * 0.61, R, z], [s * 0.64, R, z], 0.055, CI, 14); for (const e of [-1, 1]) b.rod([s * 0.56, F - 0.18, z + e * 0.2], [s * 0.56, 0.3, z + e * 0.07], 0.018, MOT, 6); }
    // brzdové kláty medzi kolesami
    b.rod([s * 0.71, 0.36, -NAP + 0.3], [s * 0.71, 0.36, NAP - 0.3], 0.014, HRD, 6); for (const e of [-1, 1]) b.box(s * 0.75, 0.29, e * (NAP - R - 0.05), 0.08, 0.2, 0.07, 0x5b4632).rod([s * 0.72, 0.36, e * (NAP - R - 0.08)], [s * 0.62, F - 0.1, e * (NAP - R - 0.14)], 0.012, HRD, 6);
    // stupačka na boku
    b.box(s * 0.92, 0.34, 0, 0.2, 0.03, 0.6, 0x7b664c).box(s * 0.84, 0.46, -0.26, 0.025, 0.26, 0.03, MOT).box(s * 0.84, 0.46, 0.26, 0.025, 0.26, 0.03, MOT);
  }
  for (const z of [-DL + 0.05, -NAP, 0, NAP, DL - 0.05]) b.box(0, F - 0.12, z, 1.5, 0.1, 0.07, MOD);
  for (let i = 0; i < 10; i++) { const x = -W + 0.08 + i * 0.16; if (Math.abs(x) < 0.1) { b.box(x, F - 0.025, -DL / 2 - 0.12, 0.15, 0.05, DL - 0.26, doska(i)); b.box(x, F - 0.025, DL / 2 + 0.12, 0.15, 0.05, DL - 0.26, doska(i + 20)); } else b.box(x, F - 0.025 + nah(i) * 0.004, nah(i + 5) * 0.03 - 0.015, 0.152, 0.05, 2 * DL - 0.03, doska(i)); for (const z of [-DL + 0.06, -NAP, NAP, DL - 0.06]) b.rod([x, F, z], [x, F + 0.005, z], 0.009, 0x4a4441, 6); }
  for (const e of [-1, 1]) { b.box(0, F - 0.13, e * (DL + 0.02), 1.6, 0.16, 0.05, MOD); for (const s of [-1, 1]) b.rod([s * 0.5, F - 0.13, e * (DL + 0.04)], [s * 0.5, F - 0.13, e * (DL + 0.13)], 0.045, 0x2b2f31, 14); // zábradlie na čele, uprostred nízke, aby bolo miesto na páku a človeka
    b.rod([-0.7, F, e * (DL - 0.05)], [-0.7, F + 0.86, e * (DL - 0.05)], 0.017, CI, 10).rod([0.7, F, e * (DL - 0.05)], [0.7, F + 0.86, e * (DL - 0.05)], 0.017, CI, 10).rod([-0.7, F + 0.86, e * (DL - 0.05)], [0.7, F + 0.86, e * (DL - 0.05)], 0.017, CI, 10).rod([-0.7, F + 0.44, e * (DL - 0.05)], [0.7, F + 0.44, e * (DL - 0.05)], 0.012, CI, 8); }
  // stojan: štyri vzpery a ložisko čapu, pod ním ojnica na kľuku nápravy
  for (const s of [-1, 1]) { for (const e of [-1, 1]) b.rod([s * 0.2, F, e * 0.3], [s * 0.075, YC, e * 0.03], 0.026, MOD, 10); b.rod([s * 0.16, F + 0.36, -0.2], [s * 0.16, F + 0.36, 0.2], 0.016, MOT, 8).box(s * 0.075, YC, 0, 0.05, 0.13, 0.13, MOT).box(s * 0.2, F + 0.012, 0, 0.1, 0.024, 0.72, MOT); } b.rod([-0.13, YC, 0], [0.13, YC, 0], 0.03, CH, 16);
  // debna s náradím, lano, krompáč
  b.box(-0.6, F + 0.15, -0.12, 0.32, 0.3, 0.56, 0x6d5f4e).box(-0.6, F + 0.31, -0.12, 0.35, 0.025, 0.59, 0x7d6e5a).box(-0.6, F + 0.25, 0.166, 0.05, 0.06, 0.012, CH); for (const z of [-0.32, 0.08]) b.box(-0.6, F + 0.16, z, 0.33, 0.31, 0.025, 0x3c4144);
  b.rod([0.72, F + 0.03, -0.75], [0.72, F + 0.03, 0.2], 0.018, 0xa1865f, 8).rod([0.6, F + 0.03, -0.72], [0.78, F + 0.06, -0.78], 0.02, 0x4a5054, 8);
}
/** dvojramenná páka s čapom v nule, ramená idú v osi koľaje */
function pakaTvar() {
  const b = new Builder(); b.box(0, 0, 0, 0.06, 0.12, 0.24, MOT); for (const e of [-1, 1]) { b.rod([0, 0, 0], [0, 0, e * LP], 0.024, MOD, 12).rod([-0.33, 0, e * LP], [0.33, 0, e * LP], 0.017, CI, 12); for (const s of [-1, 1]) b.rod([s * 0.14, 0, e * LP], [s * 0.34, 0, e * LP], 0.024, 0x8a6844, 14).rod([0, 0, e * (LP - 0.2)], [s * 0.14, 0, e * LP], 0.011, MOD, 8); }
  b.rod([0.02, -0.05, 0.11], [0.02, -0.5, 0.11], 0.016, CH, 8); return b.build();
}
/** náprava s plnými kolesami na rozchod 1435 mm; ozubené koleso len na jednej */
function naprava(zub) {
  const b = new Builder(); for (const s of [-1, 1]) { b.rod([s * 0.715, 0, 0], [s * 0.79, 0, 0], R, 0x4a4441, 30).rod([s * 0.69, 0, 0], [s * 0.715, 0, 0], R + 0.026, 0x8f8c88, 30).rod([s * 0.79, 0, 0], [s * 0.795, 0, 0], R - 0.04, 0x3a3330, 26).rod([s * 0.79, 0, 0], [s * 0.83, 0, 0], 0.05, CI, 12); for (let i = 0; i < 5; i++) { const a = i * 1.2566; b.rod([s * 0.797, Math.cos(a) * 0.05, Math.sin(a) * 0.05], [s * 0.797, Math.cos(a) * 0.2, Math.sin(a) * 0.2], 0.018, 0x5b4a3e, 6); } } b.rod([-0.7, 0, 0], [0.7, 0, 0], 0.028, 0x5b5552, 12);
  if (zub) { b.rod([0, 0, 0], [0.04, 0, 0], 0.12, 0x5b5552, 24); for (let i = 0; i < 20; i++) { const a = i * 0.314; b.rod([0.02, Math.cos(a) * 0.115, Math.sin(a) * 0.115], [0.02, Math.cos(a) * 0.135, Math.sin(a) * 0.135], 0.01, 0x5b5552, 5); } }
  const B = new THREE.Group(), q = new THREE.Mesh(b.build(), MAT); q.position.y = R; q.castShadow = true; B.add(q); B.userData.wheels = [q]; return B;
}
// skrinka s rýchlomerom vľavo pri páke; e = 1 pre toho, kto stojí vzadu (+z) a pozerá na −z, druhá je otočená okolo stredu
const PX = -0.5, PY = F + 1.02, PZ = 0.42, UN = -0.95, PW = 0.34, PH = 0.24, CW = 476, CV = 336, LX = 0.66;
function skrinka(b, e) { const p = (x, y, z) => [e * x, y, e * z]; b.rod(p(PX, F, PZ - 0.06), p(PX, PY - 0.06, PZ - 0.06), 0.016, CI, 10).box(...p(PX, PY - 0.05, PZ - 0.05), 0.12, 0.09, 0.09, MOT).rod(p(PX, F + 0.006, PZ - 0.06), p(PX, F, PZ - 0.06), 0.05, CI, 14).box(...p(LX, F + 0.05, 0.42), 0.08, 0.1, 0.16, MOT).box(...p(-0.68, F + 0.03, 0.78), 0.07, 0.06, 0.14, MOT).rod(p(0.24, F + 0.42, 0.25), p(0.24, F + 0.42, 0.28), 0.035, 0xb98a3a, 16); }

function exterier() {
  const g = new THREE.Group(), b = new Builder(); telo(b); skrinka(b, 1); skrinka(b, -1); for (const e of [-1, 1]) b.rod([e * LX, F + 0.08, e * 0.42], [e * LX, F + 0.62, e * 0.1], 0.014, CI, 10).rod([e * LX, F + 0.6, e * 0.11], [e * LX, F + 0.73, e * 0.03], 0.021, 0xc4261d, 14).rod([e * -0.68, F + 0.05, e * 0.78], [e * -0.68, F + 0.6, e * 0.78], 0.012, CI, 10); const T = new THREE.Mesh(b.build(), MAT), P = new THREE.Mesh(pakaTvar(), MAT); P.position.y = YC; for (const m of [T, P]) { m.castShadow = m.receiveShadow = true; g.add(m); }
  // petrolejový lampáš na zábradlí každého čela a dve malé červené sklá
  const lamps = [-1, 1].map((e) => { const z = e * (DL - 0.05), p = new Builder(), L = new Builder(), C = new Builder(), y = F + 0.98; p.rod([0.45, F + 0.86, z], [0.45, F + 0.9, z], 0.05, CI, 14).box(0.45, y, z, 0.13, 0.16, 0.13, 0x2b2f31).rod([0.45, y + 0.08, z], [0.45, y + 0.13, z], 0.035, CI, 12).rod([0.45, y, z + e * 0.06], [0.45, y, z + e * 0.085], 0.056, 0x9a7b45, 20); L.rod([0.45, y, z + e * 0.085], [0.45, y, z + e * 0.09], 0.048, 0xfff0cc, 20);
    for (const s of [-1, 1]) { p.rod([s * 0.68, F - 0.02, e * (DL + 0.04)], [s * 0.68, F - 0.02, e * (DL + 0.08)], 0.042, CI, 14); C.rod([s * 0.68, F - 0.02, e * (DL + 0.08)], [s * 0.68, F - 0.02, e * (DL + 0.086)], 0.034, 0xff2a1a, 14); } const m = new THREE.MeshBasicMaterial({ vertexColors: true }), a = new THREE.Mesh(L.build(), m), c = new THREE.Mesh(C.build(), m); g.add(new THREE.Mesh(p.build(), MAT), a, c); return { white: a, red: c }; });
  const head = new THREE.Group(), spots = [-1, 1].map((e) => { const s = new THREE.SpotLight(0xffd090, 0, 120, 0.4, 0.8, 1.2); s.position.set(0.45, F + 0.98, e * (DL + 0.1)); s.target.position.set(0, 0.1, e * 22); head.add(s, s.target); return s; });
  const L = { body: g, head, bogies: [naprava(1), naprava(0)], lamps, spots, napisy: [], ziara: { biela: [[0.45, F + 0.98, DL + 0.1]], cervena: [[-0.68, F - 0.02, DL + 0.12], [0.68, F - 0.02, DL + 0.12]] } }; ozivDrezinu(L, P); return L;
}

function interier() {
  const scene = new THREE.Scene(), root = new THREE.Group(); scene.add(root); const b = new Builder(), levers = [], V3 = new THREE.Vector3(), prvky = [], gomb = {}, gm = [], PR = (id, q, r) => prvky.push({ id, p: q, r }); telo(b); skrinka(b, 1); skrinka(b, -1);
  // čelné zábradlie s lampášom vidno aj z dreziny
  for (const e of [-1, 1]) b.box(0.45, F + 0.98, e * (DL - 0.05), 0.13, 0.16, 0.13, 0x2b2f31).rod([0.45, F + 0.86, e * (DL - 0.05)], [0.45, F + 0.9, e * (DL - 0.05)], 0.05, CI, 14).rod([0.45, F + 1.06, e * (DL - 0.05)], [0.45, F + 1.11, e * (DL - 0.05)], 0.035, CI, 12);
  const paka = new THREE.Mesh(pakaTvar(), MAT); paka.position.y = YC; paka.frustumCulled = false; paka.onBeforeRender = () => { paka.rotation.x = uhol(JA.m); paka.updateMatrixWorld(true); }; root.add(new THREE.Mesh(b.build(), MAT), paka);
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.15 }), cab = new THREE.Group(), p = new Builder(), PM = new THREE.Matrix4().makeRotationX(UN).setPosition(PX, PY, PZ), kde = (cx, cy, h = 0) => { V3.set((cx / CW - 0.5) * PW, (0.5 - cy / CV) * PH, h).applyMatrix4(PM); return [V3.x, V3.y, V3.z]; };
  p.geo(new THREE.BoxGeometry(PW + 0.03, PH + 0.03, 0.07), 0x6d4c2f, PM.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.037)));
  const cv = document.createElement('canvas'), MK = 2; cv.width = CW * MK; cv.height = CV * MK; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; cab.add(new THREE.Mesh(new THREE.PlaneGeometry(PW, PH).applyMatrix4(PM), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })));
  p.geo(new THREE.TorusGeometry(118 * PW / CW, 0.005, 7, 34), 0x9a7b45, new THREE.Matrix4().makeRotationX(UN).setPosition(...kde(130, 130, 0.004))); PR('rychlo', kde(130, 110, 0.01), 0.07); PR('km', kde(130, 196, 0.01), 0.025);
  for (const [id, x, y, c] of [['hukacka', 410, 60, 0xb98a3a], ['bdel', 410, 150, 0xe0b020], ['mapa', 300, 150, 0xe4e6e2], ['pohlad', 60, 290, 0xe4e6e2], ['vstat', 180, 290, 0xe4e6e2]]) { p.rod(kde(x, y), kde(x, y, 0.005), 0.014, 0x9a7b45, 20).rod(kde(x, y, 0.005), kde(x, y, 0.014), 0.0105, c, 20); PR(id, kde(x, y, 0.01), 0.02); }
  { const q = new Builder(); q.rod([0, 0, 0], [0, 0, 0.006], 0.013, 0x9a7b45, 16).rod([0, 0, 0.004], [0, 0, 0.026], 0.0045, 0xe4e6e2, 9).geo(new THREE.SphereGeometry(0.0065, 10, 8), 0xe4e6e2, new THREE.Matrix4().makeTranslation(0, 0, 0.028)); const O = new THREE.Group(), m = new THREE.Mesh(q.build(), mat), Q = new THREE.Group(); O.applyMatrix4(new THREE.Matrix4().makeRotationX(UN + Math.PI / 2)); O.position.set(...kde(300, 60)); m.rotation.x = -Math.PI / 2; Q.name = 'svetla'; Q.add(m); O.add(Q); gomb.svetla = [Q]; gm.push(O); PR('svetla', kde(300, 60, 0.015), 0.022); }
  // prenosná vysielačka zavesená na skrinke, visiaci zámok na stojane, reťaz so zarážkou kolesa
  { const q = kde(360, 262, 0.012); p.geo(new THREE.BoxGeometry(0.12, 0.055, 0.026), CI, new THREE.Matrix4().makeRotationX(UN).setPosition(...q)).geo(new THREE.BoxGeometry(0.05, 0.03, 0.004), 0x4a5458, new THREE.Matrix4().makeRotationX(UN).setPosition(...kde(330, 262, 0.026))).rod(kde(424, 262, 0.012), kde(474, 262, 0.012), 0.005, CI, 8); PR('vysiel', q, 0.05); }
  p.box(0.24, F + 0.36, 0.265, 0.07, 0.07, 0.028, 0xb98a3a).geo(new THREE.TorusGeometry(0.024, 0.006, 8, 18, Math.PI), CH, new THREE.Matrix4().makeTranslation(0.24, F + 0.395, 0.265)); PR('kluc', [0.24, F + 0.37, 0.28], 0.07);
  p.box(LX, F + 0.05, 0.98, 0.16, 0.1, 0.12, 0xc9a227).rod([LX, F + 0.1, 0.98], [LX, F + 0.22, 0.98], 0.008, CH, 8).rod([LX - 0.05, F + 0.22, 0.98], [LX + 0.05, F + 0.22, 0.98], 0.012, 0xc4261d, 10); PR('rucka', [LX, F + 0.15, 0.98], 0.1);
  // ťah = rukoväť veľkej páky; skupina je neviditeľná, hýbe sa celá páka podľa jazdy
  const rukT = new THREE.Group(); rukT.name = 'pTah'; rukT.position.set(0, YC, LP); rukT.userData.uch = new THREE.Vector3(); rukT.userData.len = 0; cab.add(rukT); for (const x of [-0.22, 0, 0.22]) PR('tah', [x, YC, LP], 0.14);
  // brzda: páka na podlahe vpravo, k sebe = brzdí. Hra ju otáča okolo osi y, preto leží v otočenej skupine.
  const obal = new THREE.Group(), rukB = new THREE.Group(), qb = new Builder(); obal.position.set(LX, F + 0.08, 0.42); obal.rotation.z = Math.PI / 2; qb.rod([0, 0, 0], [0.62, 0, 0], 0.014, CI, 10).rod([0.6, 0, 0], [0.76, 0, 0], 0.021, 0xc4261d, 14); rukB.name = 'pBrzda'; rukB.add(new THREE.Mesh(qb.build(), mat)); obal.add(rukB); cab.add(obal); PR('brzda', [LX, F + 0.74, 0.3], 0.1);
  const rukS = new THREE.Group(), qs = new Builder(); qs.rod([0, 0, 0], [0, 0.5, 0], 0.011, CI, 10).rod([0, 0.48, 0], [0, 0.6, 0], 0.019, 0x8a6844, 14); rukS.name = 'pSmer'; rukS.position.set(-0.68, F + 0.05, 0.78); rukS.userData.len = 0.54; rukS.add(new THREE.Mesh(qs.build(), mat)); cab.add(rukS);
  cab.add(new THREE.Mesh(p.build(), mat), ...gm); const cab2 = cab.clone(); cab2.rotation.y = Math.PI; root.add(cab, cab2); for (const c of [cab, cab2]) { const t = c.getObjectByName('pTah'); t.userData.uch = new THREE.Vector3(); levers.push({ rev: c.getObjectByName('pSmer'), power: t, brake: c.getObjectByName('pBrzda') }); } gomb.svetla.push(cab2.getObjectByName('svetla'));
  const sk = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }); sk.visible = false;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8f877a, 1.1), sun = new THREE.DirectionalLight(0xffffff, 1.0), lamp = [0, 1, 2, 3].map((i) => { const l = new THREE.PointLight(0xffd39a, 0, 4, 1.3); l.position.set(0.45, i ? -50 : F + 1.2, -DL); if (i) l.userData.nic = 1; scene.add(l); return l; }), svit = new THREE.PointLight(0xffb868, 0, 1.4, 1.2); scene.add(hemi, sun, svit);

  const g = cv.getContext('2d'); let podpis = '';
  function panel(d, night) {
    night = Math.round(night * 20) / 20; const osv = d.osv === undefined ? 2 : d.osv, m = d.sed === 1 ? -1 : 1; svit.position.set(PX * m, PY + 0.3, (PZ + 0.1) * m); svit.intensity = night * osv * 0.12; const ps = [Math.round(d.v * 4), Math.floor((d.km || 0) * 10), d.lim, d.over, night, osv, STAV.k].join(); if (ps === podpis) return; podpis = ps;
    const br = 1 - night * 0.86, pd = night * [0, 0.5, 0.85, 1.2][osv], C = (h, w = 0) => { const n = parseInt(h.slice(1), 16), c = (v, q) => Math.min(255, v * (br + w * q)) | 0; return `rgb(${c(n >> 16, 1)},${c(n >> 8 & 255, 0.8)},${c(n & 255, 0.5)})`; }, sv = (h) => C(h, pd * 0.62), T = (t, x, y, s, c) => { g.font = `600 ${s}px Georgia, serif`; g.fillStyle = c; g.fillText(t, x, y); }, kruh = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, A = (q) => (-225 + 270 * Math.min(1.02, Math.max(0, q / 30))) * Math.PI / 180, ciara = (a, r0, r1, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(130 + Math.cos(a) * r0, 130 + Math.sin(a) * r0); g.lineTo(130 + Math.cos(a) * r1, 130 + Math.sin(a) * r1); g.stroke(); };
    g.setTransform(MK, 0, 0, MK, 0, 0); g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = C('#6b4d30'); g.fillRect(0, 0, CW, CV); for (let i = 0; i < 60; i++) { g.fillStyle = C(i % 2 ? '#5d4128' : '#775737'); g.fillRect(0, (i * 47) % CV, CW, 1 + (i % 3)); }
    kruh(130, 130, 114, sv('#ece6d2')); for (let i = 0; i <= 30; i++) { ciara(A(i), i % 5 ? 98 : 90, 108, i % 5 ? 2 : 4, sv('#26221c')); if (i % 5 === 0) T(String(i), 130 + Math.cos(A(i)) * 72, 130 + Math.sin(A(i)) * 72, 22, sv('#26221c')); } T('km/h', 130, 164, 17, sv('#26221c')); g.fillStyle = C('#1c1916'); g.fillRect(88, 182, 84, 28); T((d.km || 0).toFixed(1).replace('.', ',').padStart(6, '0'), 130, 197, 20, sv('#efe8d2')); ciara(A(d.v), -18, 94, 6, d.over ? sv('#b5382a') : sv('#14120f')); kruh(130, 130, 10, C('#8f7440'));
    const pop = night > 0.45 && osv ? sv('#ffe2a8') : C('#f0e6cf'); for (const [n, x, y] of [['LAMPÁŠ', 300, 98], ['TRÚBKA', 410, 98], ['MAPA', 300, 188], ['BDELOSŤ', 410, 188], ['POHĽAD', 60, 322], ['SPUSTIŤ', 180, 322]]) T(n, x, y, 17, pop); tex.needsUpdate = true;
  }
  const can = (x, z) => Math.abs(x) <= 0.62 && Math.abs(z) <= 1.36 && !(Math.abs(x) < 0.3 && Math.abs(z) < 0.45) && !(x < -0.38 && z > -0.5 && z < 0.26);
  return { scene, bezZrkadiel: true, vlastnyMuz: true, sklo: sk, znaky: [], panel, levers, prvky, gomb, hemi, sun, lamp, can, os: OS, seats: [{ x: 0, z: ZS + 0.02, yaw: 0 }, { x: 0, z: -ZS - 0.02, yaw: Math.PI }], okno: [0.9, F + 1.62, -DL, DL], konce: [root, (() => { const q = new THREE.Group(); root.add(q); return q; })()], eyeSit: F + 1.6, eyeStand: F + 1.62, standAt: [{ x: 0.42, z: 1.05 }, { x: -0.42, z: -1.05 }], paky: { tah: [0, YC, LP], smer: [-0.68, F + 0.6, 0.78], brzda: [LX, F + 0.7, 0.3] }, celo: { Y0: F, Y1: F + 1.9, Z0: -DL, Z1: -DL, X0: 0, X1: 0.8 }, nazvy: { tah: 'Páka dreziny', smer: 'Smer jazdy', brzda: 'Páka brzdy', rychlo: 'Rýchlomer', hukacka: 'Trúbka', svetla: 'Lampáš', rucka: 'Zarážka kolesa', kluc: 'Zámok na páke' } };
}

const start = [
  { druh: 'riadenie', prvok: 'kluc', nazov: 'Odomkni páku', popis: 'Visiaci zámok na stojane páky. Odstavená drezina musí byť zamknutá, aby ju nikto neposunul na trať.', co: 'zámok na stojane', preco: 'Zamknutou pákou sa nedá pumpovať.', cas: 1.2 },
  { druh: 'skuska', prvok: 'rucka', nazov: 'Odlož zarážku kolesa', popis: 'Žltý klin s červenou rukoväťou vpravo na podlahe. Drží drezinu na mieste, keď na nej nikto nie je.', co: 'žltý klin s červenou rukoväťou', preco: 'Klin drží koleso, kým drezina stojí odstavená.', cas: 1.4 },
  { druh: 'brzda', prvok: 'brzda', nazov: 'Skús brzdu', popis: 'Pritiahni páku brzdy k sebe aspoň na 5 (S). Drevené kláty pritlačia na kolesá.' },
  { ...K.vys, popis: 'Prenosnou vysielačkou na skrinke (alebo T) sa ohlás a požiadaj o povolenie na jazdu.' }, K.nav, { ...K.svet, nazov: 'Zapáľ lampáš', popis: 'Prepínač LAMPÁŠ na skrinke alebo kláves A.' }, { ...K.smer, popis: 'Krátka páka vľavo na podlahe (alebo R).' },
  { druh: 'odchod', prvok: 'tah', nazov: 'Odbrzdi a pumpuj', popis: 'Skontroluj zelenú, povoľ brzdu (W) a začni pumpovať (W). Čím viac pridáš, tým silnejšie tlačíš do páky. Do kopca to pôjde pomaly.' },
];
/** spec.rucna = poháňa ju človek: nemá motor, palivo ani vzduch (src/pristroje.js, start.js, poruchy.js, technika.js) */
export const drezina = { id: 'drezina', nazov: 'Páková drezina', cislo: '1', popis: 'Ručná drezina s pákou, bez motora, 25 km/h', cena: 2900, odmena: true, lenKupa: true, tlak: 7, start,
  spec: { rucna: true, mass: 620, power: 520, force: 520, vmax: 25, bv: 0.42, len: 3.3, bogie: NAP, wheel: R, floor: F, electric: false, ot: [210, 400], sirka: 0.85 }, farby: [], exterier, interier };
