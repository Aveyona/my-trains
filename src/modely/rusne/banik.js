// Banský akumulátorový rušeň na rozchod 600 mm: dve skrine s batériami, medzi nimi nízke stanovište so strieškou. Vlastný model, rozmery a výkon sú odhad podľa bežných banských rušňov.
// Vozidlo je súmerné: jeden rušňovodič, dva rovnaké pulty, v = kabína −z je predok.
import * as THREE from 'three';
import { Builder } from '../../build.js';
import { K } from './rad75x.js';
import { STAV, kontrolka } from '../../kontrolky.js';
import { napravaBana } from '../vagony/huntik.js';

const CI = 0x1f2224, CH = 0xb9bdbf, ZLT = 0xd9a520, ZL2 = 0xb98a18, SED = 0x7b8484, RUB = 0x141516, F = 0.42, W = 0.49, KZ = 0.68, LZ = 1.78, YN = 1.16, YS = 1.93, R = 0.21, NAP = 0.62;
const MAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.25, side: THREE.DoubleSide });

function telo(b) {
  b.box(0, F - 0.03, 0, 2 * W, 0.06, 2 * KZ, 0x3b4043); for (let i = 0; i < 9; i++) b.box(0, F + 0.004, -KZ + 0.08 + i * 0.15, 2 * W - 0.1, 0.012, 0.05, 0x565c5f); // rebrovaná podlaha
  for (const s of [-1, 1]) {
    b.box(s * 0.44, 0.34, 0, 0.09, 0.22, 2 * LZ, CI).box(s * 0.46, 0.62, 0, 0.056, 0.4, 0.5, ZLT); // pozdĺžnik, nízky bok; vedľa neho sa nastupuje
    for (const z of [-NAP, NAP]) b.box(s * 0.43, 0.24, z, 0.09, 0.2, 0.24, 0x2f3436).rod([s * 0.475, R, z], [s * 0.492, R, z], 0.055, SED, 14);
    for (const z of [-KZ + 0.03, KZ - 0.03]) b.rod([s * (W - 0.04), F, z], [s * (W - 0.04), YS, z], 0.022, ZL2, 10);
    b.rod([s * (W - 0.04), 0.95, -KZ + 0.03], [s * (W - 0.04), 0.95, -0.27], 0.014, CH, 8).rod([s * (W - 0.04), 0.95, KZ - 0.03], [s * (W - 0.04), 0.95, 0.27], 0.014, CH, 8);
  }
  b.box(0, YS + 0.02, 0, 2 * W + 0.04, 0.035, 2 * KZ + 0.12, ZL2); for (const z of [-0.4, 0, 0.4]) b.box(0, YS + 0.045, z, 2 * W, 0.02, 0.05, 0x8d6a14); // strieška
  for (const e of [-1, 1]) { // skriňa s batériami, veko s držadlami, vetracie štrbiny, výstražné pruhy, nárazník
    const z = e * (KZ + (LZ - KZ) / 2 - 0.03), d = LZ - KZ - 0.06; b.box(0, (0.45 + YN) / 2, z, 0.9, YN - 0.45, d, ZLT).box(0, YN + 0.02, z, 0.94, 0.045, d + 0.03, ZL2);
    for (const s of [-1, 1]) { for (let i = 0; i < 6; i++) b.box(s * 0.453, 0.72 + i * 0.05, z + e * 0.12, 0.008, 0.022, 0.42, RUB); b.rod([s * 0.3, YN + 0.05, z - 0.14], [s * 0.3, YN + 0.09, z - 0.1], 0.009, CH, 6).rod([s * 0.3, YN + 0.09, z - 0.1], [s * 0.3, YN + 0.09, z + 0.1], 0.009, CH, 6).rod([s * 0.3, YN + 0.09, z + 0.1], [s * 0.3, YN + 0.05, z + 0.14], 0.009, CH, 6); }
    const c = e * (LZ - 0.058); for (let i = 0; i < 7; i++) { const x = -0.45 + i * 0.13; b.quad([x, 0.46, c], [x + 0.065, 0.46, c], [x + 0.125, 0.58, c], [x + 0.06, 0.58, c], RUB); }
    b.box(0, 0.34, e * (LZ - 0.03), 0.97, 0.24, 0.07, CI).box(0, 0.35, e * (LZ + 0.05), 0.24, 0.15, 0.1, 0x4b5052).rod([0, 0.35, e * (LZ + 0.08)], [0, 0.31, e * (LZ + 0.13)], 0.018, SED, 8);
    b.rod([0, 0.95, e * (LZ - 0.06)], [0, 0.95, e * (LZ + 0.02)], 0.105, 0x2b2f31, 22); for (const s of [-1, 1]) b.rod([s * 0.34, 0.95, e * (LZ - 0.06)], [s * 0.34, 0.95, e * (LZ - 0.02)], 0.045, 0x2b2f31, 14);
    b.rod([e * 0.2, YN + 0.03, e * 0.72], [e * 0.2, YN + 0.12, e * 0.72], 0.012, 0xa98a4e, 8).rod([e * 0.2, YN + 0.15, e * 0.66], [e * 0.2, YN + 0.15, e * 0.78], 0.05, 0xa98a4e, 16); // zvonec
  }
  b.box(0, F + 0.2, 0, 0.36, 0.4, 0.34, 0x3a3f42).box(0, F + 0.43, 0, 0.42, 0.07, 0.4, 0x5b3f2c); // sedadlo, dá sa sedieť oboma smermi
}
const PX = 0.02, PY = 1.25, PZ = -0.56, UH = -0.8, PW = 0.6, PH = 0.225, CW = 720, CV = 270;
function pult(b, e) { const z = (v) => e * v, x = e * PX; b.box(x, 1.115, z(-0.6), PW + 0.03, 0.17, 0.14, SED).box(x, 0.78, z(-0.63), 0.5, 0.7, 0.08, ZL2); }

function exterier() {
  const g = new THREE.Group(), b = new Builder(); telo(b); pult(b, 1); pult(b, -1); const body = new THREE.Mesh(b.build(), MAT); body.castShadow = body.receiveShadow = true; g.add(body);
  const lamps = [-1, 1].map((e) => { const L = new Builder(), T = new Builder(); L.rod([0, 0.95, e * (LZ + 0.02)], [0, 0.95, e * (LZ + 0.026)], 0.09, 0xfff0cc, 22); for (const s of [-1, 1]) T.rod([s * 0.34, 0.95, e * (LZ - 0.02)], [s * 0.34, 0.95, e * (LZ - 0.014)], 0.036, 0xff2a1a, 14); const m = new THREE.MeshBasicMaterial({ vertexColors: true }), a = new THREE.Mesh(L.build(), m), c = new THREE.Mesh(T.build(), m); g.add(a, c); return { white: a, red: c }; });
  const head = new THREE.Group(), spots = [-1, 1].map((e) => { const s = new THREE.SpotLight(0xffe2b0, 0, 120, 0.42, 0.75, 1.25); s.position.set(0, 1.0, e * (LZ + 0.1)); s.target.position.set(0, 0.55, e * 22); head.add(s, s.target); return s; });
  const nap = () => { const B = new THREE.Group(), q = new THREE.Mesh(napravaBana(R), MAT); q.position.y = R; q.castShadow = true; B.add(q); B.userData.wheels = [q]; return B; };
  return { body: g, head, bogies: [nap(), nap()], lamps, spots, napisy: [], ziara: { biela: [[0, 0.95, LZ + 0.03]], cervena: [[-0.34, 0.95, LZ], [0.34, 0.95, LZ]] } };
}

function interier() {
  const scene = new THREE.Scene(), root = new THREE.Group(); scene.add(root); const b = new Builder(), levers = [], V3 = new THREE.Vector3(); telo(b); pult(b, 1); pult(b, -1); root.add(new THREE.Mesh(b.build(), MAT));
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.1 }), cab = new THREE.Group(), p = new Builder(), prvky = [], gomb = {}, gm = [], PR = (id, q, r) => prvky.push({ id, p: q, r });
  const PM = new THREE.Matrix4().makeRotationX(UH).setPosition(PX, PY, PZ), kde = (cx, cy, h = 0) => { V3.set((cx / CW - 0.5) * PW, (0.5 - cy / CV) * PH, h).applyMatrix4(PM); return [V3.x, V3.y, V3.z]; };
  p.geo(new THREE.BoxGeometry(PW + 0.03, PH + 0.03, 0.02), 0x5d6567, PM.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0, -0.013)));
  const cv = document.createElement('canvas'), MK = 2; cv.width = CW * MK; cv.height = CV * MK; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; cab.add(new THREE.Mesh(new THREE.PlaneGeometry(PW, PH).applyMatrix4(PM), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })));
  const obr = (cx, cy, r) => p.geo(new THREE.TorusGeometry(r * PW / CW, 0.004, 7, 30), 0x2a2e30, new THREE.Matrix4().makeRotationX(UH).setPosition(...kde(cx, cy, 0.005)));
  const BUD = [['vzduch', 262, 72], ['valec', 372, 72], ['palivo', 317, 188]]; obr(116, 126, 100); PR('rychlo', kde(116, 116, 0.01), 0.075); PR('km', kde(116, 186, 0.012), 0.026); for (const [id, x, y] of BUD) { obr(x, y, 46); PR(id, kde(x, y, 0.01), 0.036); }
  const gl = (id, x, y, c, r1 = 0.01) => { p.rod(kde(x, y), kde(x, y, 0.005), r1 + 0.004, 0x2a2e30, 20).rod(kde(x, y, 0.005), kde(x, y, 0.014), r1, c, 20); PR(id, kde(x, y, 0.01), 0.019); }; gl('motorzap', 478, 46, 0x2fa65c, 0.013); gl('motorvyp', 546, 46, 0xc4261d, 0.013); gl('hukacka', 614, 46, 0x3a62c4, 0.013); gl('bdel', 452, 206, 0xe0b020); gl('mapa', 512, 206, 0xe4e6e2); gl('pohlad', 572, 206, 0xe4e6e2); gl('vstat', 632, 206, 0xe4e6e2);
  p.rod(kde(478, 126), kde(478, 126, 0.007), 0.012, CH, 16).box(...kde(478, 126, 0.017), 0.004, 0.017, 0.015, CH); PR('kluc', kde(478, 126, 0.01), 0.021); PR('kontrola', kde(690, 210, 0.01), 0.022);
  for (const [id, x] of [['svetla', 546], ['kabina', 614]]) { const q = new Builder(); q.rod([0, 0, 0], [0, 0, 0.005], 0.011, 0x2a2e30, 16).rod([0, 0, 0.004], [0, 0, 0.023], 0.004, 0xe4e6e2, 9).geo(new THREE.SphereGeometry(0.0058, 10, 8), 0xe4e6e2, new THREE.Matrix4().makeTranslation(0, 0, 0.025)); const O = new THREE.Group(), m = new THREE.Mesh(q.build(), mat); O.applyMatrix4(new THREE.Matrix4().makeRotationX(UH + Math.PI / 2)); O.position.set(...kde(x, 126)); m.rotation.x = -Math.PI / 2; const Q = new THREE.Group(); Q.name = id; Q.add(m); O.add(Q); gomb[id] = [Q]; gm.push(O); PR(id, kde(x, 126, 0.013), 0.021); }
  // banský telefón vľavo na stĺpiku
  p.box(-0.4, 1.45, -0.6, 0.11, 0.17, 0.09, 0x2f4a3c).rod([-0.4, 1.4, -0.555], [-0.4, 1.4, -0.549], 0.032, RUB, 18).rod([-0.4, 1.5, -0.555], [-0.4, 1.5, -0.54], 0.012, 0xc4261d, 12); PR('vysiel', [-0.4, 1.45, -0.55], 0.075);
  p.rod([0.3, F, -0.42], [0.3, 0.92, -0.42], 0.018, SED, 10).rod([0.3, 0.92, -0.42], [0.21, 0.94, -0.42], 0.011, SED, 8).rod([0.21, 0.94, -0.42], [0.21, 1.02, -0.42], 0.015, RUB, 10); PR('rucka', [0.23, 0.97, -0.42], 0.065); // ručná brzda s kľukou
  const paka = (meno, x, y, z, stav, len) => { const G = new THREE.Group(), q = new Builder(); stav(q); G.add(new THREE.Mesh(q.build(), mat)); G.position.set(x, y, z); G.name = meno; G.userData.len = len; cab.add(G); };
  p.box(0.4, 1.12, -0.5, 0.05, 0.12, 0.16, SED).box(0.355, 1.1, -0.55, 0.06, 0.06, 0.05, SED); /* konzola k pultu */ paka('pTah', 0.4, 1.17, -0.5, (q) => q.rod([0, 0, 0], [0, 0.13, 0], 0.009, CH, 10).rod([0, 0.11, 0], [0, 0.2, 0], 0.017, 0xc4261d, 14), 0.18);
  p.box(-0.345, 1.09, -0.555, 0.12, 0.05, 0.17, SED); p.rod([-0.38, 1.02, -0.5], [-0.38, 1.17, -0.5], 0.028, SED, 20); paka('pBrzda', -0.38, 1.17, -0.5, (q) => q.rod([0, 0, 0], [0, 0.025, 0], 0.024, 0xa98a4e, 20).rod([0, 0.016, 0], [0.04, 0.02, 0.06], 0.009, 0xa98a4e, 10).rod([0.036, 0.02, 0.054], [0.07, 0.024, 0.1], 0.013, RUB, 12), 0.09); PR('brzda', [-0.34, 1.2, -0.44], 0.06); p.rod([-0.342, 1.11, -0.605], [-0.342, 1.145, -0.605], 0.012, CI, 12).rod([-0.342, 1.145, -0.605], [-0.342, 1.165, -0.605], 0.024, 0xd42a2e, 20); PR('hribik', [-0.342, 1.165, -0.605], 0.032);
  p.box(-0.3, F + 0.02, -0.36, 0.1, 0.04, 0.24, CI); paka('pSmer', -0.3, F + 0.04, -0.36, (q) => q.rod([0, 0, 0], [0, 0.42, 0], 0.011, CH, 10).rod([0, 0.39, 0], [0, 0.5, 0], 0.018, RUB, 14), 0.46);
  cab.add(new THREE.Mesh(p.build(), mat), ...gm); const cab2 = cab.clone(); cab2.rotation.y = Math.PI; root.add(cab, cab2); for (const c of [cab, cab2]) levers.push({ rev: c.getObjectByName('pSmer'), power: c.getObjectByName('pTah'), brake: c.getObjectByName('pBrzda') }); for (const id in gomb) gomb[id].push(cab2.getObjectByName(id));
  const sk = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }); sk.visible = false;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8f877a, 1.1), sun = new THREE.DirectionalLight(0xffffff, 1.0), lamp = [0, 1, 2, 3].map((i) => { const l = new THREE.PointLight(0xffd39a, 0, 4, 1.3); l.position.set(0, i ? -50 : 1.86, -0.2); if (i) l.userData.nic = 1; scene.add(l); return l; }), svit = new THREE.PointLight(0xffb868, 0, 0.9, 1.2); scene.add(hemi, sun, svit);

  const g = cv.getContext('2d', { willReadFrequently: false }); let br = 1, pd = 0, podpis = ''; const mix = (h, k, w = 0) => { const n = parseInt(h.slice(1), 16), c = (v, q) => Math.min(255, v * (k + w * q)) | 0; return `rgb(${c(n >> 16, 1)},${c(n >> 8 & 255, 0.8)},${c(n & 255, 0.5)})`; }, col = (h) => mix(h, br), sv = (h) => mix(h, br, pd * 0.62);
  const T = (t, x, y, s, c, w = 600) => { g.font = `${w} ${s}px Arial, sans-serif`; g.fillStyle = c; g.textAlign = 'center'; g.fillText(t, x, y); }, kruh = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, ciara = (x0, y0, x1, y1, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  const bud = (cx, cy, r, v, hi, n, u, f, cer, v2 = null) => { kruh(cx, cy, r, sv('#1a1c1d')); const k0 = sv('#e9e6da'), A = (q) => (-225 + 270 * Math.min(1.02, Math.max(0, q / hi))) * Math.PI / 180; if (cer) { g.strokeStyle = sv('#d2402c'); g.lineWidth = r * 0.07; g.beginPath(); g.arc(cx, cy, r * 0.9, cer > 0 ? A(cer) : A(0), cer > 0 ? A(hi) : A(-cer)); g.stroke(); } for (let i = 0; i <= n * 5; i++) { const a = A(hi * i / n / 5), k = i % 5 ? 0.86 : 0.77; ciara(cx + Math.cos(a) * r * 0.94, cy + Math.sin(a) * r * 0.94, cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k, i % 5 ? 1 : 2, k0); if (!(i % 5)) T(String(Math.round(hi * i / n / 5 * 10) / 10).replace('.', ','), cx + Math.cos(a) * r * 0.57, cy + Math.sin(a) * r * 0.57, f, k0); } T(u, cx, cy + r * 0.42, f * 0.9, k0); (v2 === null ? [v] : [v2, v]).forEach((q, i, L) => { const a = A(q); ciara(cx - Math.cos(a) * r * 0.16, cy - Math.sin(a) * r * 0.16, cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82, r > 80 ? 4 : 2.6, L.length > 1 && !i ? sv('#d2402c') : sv('#ffb52e')); }); kruh(cx, cy, r * 0.09, col('#8d9294')); };
  function panel(d, night) {
    const osv = d.osv === undefined ? 2 : d.osv; night = Math.round(night * 20) / 20; svit.position.set(0, 1.45, d.sed === 1 ? 0.45 : -0.45); svit.intensity = night * osv * 0.08; const vz = d.vzd ?? 7, pal = d.palivo ?? 0.9, ziv = d.zap !== false, bezi = d.hv !== false;
    const ps = [Math.round(d.v * 4), Math.round(pal * 100), Math.round(d.pipe * 25), Math.round(d.cyl * 25), d.emerg, d.over, d.hv, ziv, Math.round(vz * 10), Math.floor((d.km || 0) * 10), d.lim, night, osv, STAV.k].join(); if (ps === podpis) return; podpis = ps;
    br = 1 - night * 0.86; const pop = night > 0.45 && osv ? mix('#ffe2a8', 0.55) : col('#f0ede2'); pd = night * [0, 0.5, 0.85, 1.2][osv]; g.setTransform(MK, 0, 0, MK, 0, 0); g.textBaseline = 'middle'; g.fillStyle = col('#3d4446'); g.fillRect(0, 0, CW, CV); for (let i = 0; i < 260; i++) { g.fillStyle = col(i % 3 ? '#444b4d' : '#363c3e'); g.fillRect((i * 397) % CW, (i * 53) % CV, i % 7 ? 3 : 9, 2); }
    bud(116, 126, 96, d.v, 20, 4, 'km/h', 15, 10); { const a = (-225 + 270 * Math.min(1, (d.lim || 0) / 20)) * Math.PI / 180; kruh(116 + Math.cos(a) * 90, 126 + Math.sin(a) * 90, 4.5, d.over ? '#ff5a3a' : '#c79a1e'); } g.fillStyle = col('#0f1011'); g.fillRect(82, 175, 68, 21); T((d.km || 0).toFixed(1).replace('.', ',').padStart(6, '0'), 116, 186, 14, sv('#efe8d2'));
    bud(262, 72, 43, vz, 10, 5, 'bar', 10, -4); bud(372, 72, 43, d.pipe, 10, 5, 'bar', 10, 0, d.cyl); bud(317, 188, 43, pal * 100, 100, 4, '%', 10, -20); T('VZDUCH', 262, 126, 11, pop); T('BRZDA', 372, 126, 11, pop); T('BATÉRIA', 317, 246, 11, pop);
    for (const [n, x, y] of [['ZAPNÚŤ', 478, 78], ['VYPNÚŤ', 546, 78], ['ZVONEC', 614, 78], ['KĽÚČ', 478, 158], ['SVETLÁ', 546, 158], ['LAMPA', 614, 158], ['BDELOSŤ', 452, 238], ['MAPA', 512, 238], ['POHĽAD', 572, 238], ['VSTAŤ', 632, 238]]) T(n, x, y, 11, pop); [['#e8331f', ziv && !bezi], ['#ffb02a', d.over || d.emerg], ['#2fd07a', bezi]].forEach(([c, on], i) => { kruh(690, 186 + i * 24, 8, col('#1a1c1d')); kruh(690, 186 + i * 24, 6, mix(c, br * 0.3)); kontrolka(g, ['VYPNUTÉ', 'VYSTRAHA', 'CHOD'][i], 690, 186 + i * 24, 6, c, on); });
    tex.needsUpdate = true;
  }
  const can = (x, z) => Math.abs(x) < 0.4 && Math.abs(z) < 0.42 && !(Math.abs(x) < 0.2 && Math.abs(z) < 0.2);
  return { scene, bezZrkadiel: true, sklo: sk, znaky: [], panel, levers, prvky, gomb, hemi, sun, lamp, can, os: 0, seats: [{ x: 0, z: 0.1, yaw: 0 }, { x: 0, z: -0.1, yaw: Math.PI }], okno: [1.0, 1.85, -0.6, 0.6], konce: [root, (() => { const q = new THREE.Group(); root.add(q); return q; })()], eyeSit: 1.62, eyeStand: F + 1.36, standAt: [{ x: 0.3, z: 0.1 }, { x: -0.3, z: -0.1 }], paky: { tah: [0.4, 1.33, -0.5], smer: [-0.3, 0.88, -0.36], brzda: [-0.33, 1.2, -0.42] }, celo: { Y0: 1.3, Y1: 1.85, Z0: -KZ, Z1: -KZ, X0: 0.02, X1: 0.45 }, nazvy: { tah: 'Páka jazdy', smer: 'Páka smeru', brzda: 'Brzda', rychlo: 'Rýchlomer', valec: 'Tlak v brzde', palivo: 'Nabitie batérií', vysiel: 'Banský telefón', motorzap: 'Zapnúť pohon', motorvyp: 'Vypnúť pohon', hukacka: 'Zvonec' } };
}

const start = [
  { druh: 'skuska', prvok: 'rucka', nazov: 'Povoľ ručnú brzdu', popis: 'Kľuka na tyči vpravo pred sedadlom.', cas: 1.8 }, { ...K.bat, nazov: 'Zapni batérie', popis: 'Otoč kľúčom na pulte. Rušeň ťahajú len batérie v žltých skriniach, v bani sa nesmie dymiť.' },
  { ...K.motor, nazov: 'Zapni pohon', popis: 'Zelené tlačidlo ZAPNÚŤ na pulte. Pripojí batérie k elektromotoru.', cas: 1 }, { druh: 'kompresor', prvok: 'vzduch', nazov: 'Naplň vzduchojem', popis: 'Malý kompresor sa spustí sám. Klikni na prístroj VZDUCH a počkaj na tlak pre brzdy.', cas: 4 },
  { ...K.brz, popis: 'Zabrzdi aspoň na 5 (S alebo páčka vľavo od pultu) a počkaj na 2 bary v brzde.' }, { ...K.vys, popis: 'Banským telefónom na stĺpiku vľavo (alebo T) sa ohlás a požiadaj o povolenie na jazdu.' }, K.nav, { ...K.svet, popis: 'Prepínač SVETLÁ na pulte alebo kláves A. Medzi lampami v chodbe je inak tma.' }, { ...K.smer, popis: 'Páka vľavo na podlahe (alebo R).' },
  { ...K.odch, popis: 'Pozri, či je koľaj voľná, odbrzdi (W) a červenou pákou vpravo sa pomaly rozbehni (W).' },
];
/** spec.aku = ťahajú ho batérie: jazdí bez troleja a nemá naftový motor (src/technika.js, start.js) */
export const banik = { id: 'banik', nazov: 'Banský akumulátorový rušeň', cislo: '3', popis: 'Malý rušeň na batérie do podzemia, rozchod 600 mm, 10 km/h', cena: 24000, lenKupa: false, stanica: 'Kremnica, baňa', tlak: 7, start,
  spec: { aku: true, mass: 4500, motor: 22000, power: 18000, force: 9500, vmax: 10, bv: 3.2, len: 3.7, bogie: NAP, wheel: R, floor: F, electric: false, ot: [600, 1500], rozchod: 600, sirka: 0.5 }, farby: [], exterier, interier };
