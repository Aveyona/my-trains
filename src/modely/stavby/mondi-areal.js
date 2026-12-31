// Papiereň Mondi SCP v Ružomberku: výrobné haly, hala nového papierenského stroja, varáky celulózy, regeneračný kotol, dve kotolne, nádrže, čistiareň vody, potrubné mosty, dopravníky štiepky a sklady dreva.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/mondi-areal.py do udaje-mondi-areal.js. Komín 204 m kreslí mondi.js, veľké kopy štiepky piliny.js.
// Odhad: farby a okná stien, brány, počet rúr na mostoch, vzhľad varákov zblízka, steny novej haly (snímka je z roku 2018, hala vtedy ešte nestála). V hre nie je logo firmy.
import * as THREE from 'three';
import { O } from './udaje-mondi-areal.js';
import { kv, valec, naStene, kryje, hala, nadstavba, novy } from './svit-areal.js';
import { zasnez } from '../../rocne.js';
import { MEADOW } from '../../nature.js';

const PI = Math.PI, OSI = [-16.5, -3.9].map((u) => [Math.cos(u * PI / 180), Math.sin(u * PI / 180)]), KX = 72969, KZ = 111200, OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb5b1a5, NEREZ = 0xc6cbcc, MOD = 0x3f73a8, ORA = 0xe07a26, BI = 0xe9e8e2, VODA = 0x4d6b66, KAL = 0x5d5039, RUR = 0xc3c8c8;
const P = (o, u, v) => [Math.round((19.3295 + (u * OSI[o][0] - v * OSI[o][1]) / KX) * 1e7), Math.round((49.0808 - (u * OSI[o][1] + v * OSI[o][0]) / KZ) * 1e7)];

/** výškový sklad papiera: biely, bez okien, dole modrý */ const vyskovy = (k, m) => k[0] + m > 540 && k[1] + m < 660 && k[2] > -40 && k[3] < 0 && k[4] - k[5] > 25;
/** plechový plášť vysokých a nových stavieb: zvislé lišty, vodorovné spáry, pásy okien */
function plast(q, k, K, uu) {
  const { b, svetla } = q, [x0, x1, z0, z1, h, g, f] = k, v = h - g, nova = f === 'c3c7c7', sklad = vyskovy(k, uu - (x0 + x1) / 2), c = sklad ? 0xe4e6e4 : nova ? 0xd3d6d6 : v > 60 ? 0xa7acae : v > 45 ? 0xb4b8b9 : 0xc2c4c0, S = Math.min(x1 - x0, z1 - z0);
  kv(b, x0, x1, g - 4, h, z0, z1, c); kv(b, x0 - 0.15, x1 + 0.15, h, h + 0.4, z0 - 0.15, z1 + 0.15, SI2); if (S > 2) kv(b, x0 + 0.3, x1 - 0.3, h + 0.35, h + 0.45, z0 + 0.3, z1 - 0.3, parseInt(f, 16));
  if (uu > 303 && uu < 334 && v > 70) kv(b, x0 - 0.1, x1 + 0.1, h - 8.5, h - 1, z0 - 0.1, z1 + 0.1, ORA); // nová kotolňa má pod strechou oranžový pás
  for (let i = 0; i < 4; i++) {
    const [a, e] = i < 2 ? [z0, z1] : [x0, x1], L = e - a, od = kryje(K, k, i); if (L < 4 || h - od < 3) continue; const n = Math.max(1, Math.round(L / 6)); for (let s = 1; s < n; s++) naStene(b, k, i, a + L * s / n - 0.09, a + L * s / n + 0.09, od, h, nova ? 0xb4b9ba : 0x989e9f, 0.05);
    if (nova) { if (od < g + 3) naStene(b, k, i, a, e, g, g + 3.4, 0x6f797d, 0.07); naStene(b, k, i, a + 1, e - 1, h - 4.4, h - 3.2, OK, 0.08); naStene(b, k, i, a, e, h - 1.3, h, 0x6f797d, 0.07); if (od < g + 1 && L > 40) for (let s = 14; s < L - 8; s += 42) naStene(b, k, i, a + s, a + s + 5, g - 0.3, g + 5, SI2, 0.14); } else if (sklad) naStene(b, k, i, a, e, g, g + 8.5, MOD, 0.09); else for (let y = g + 11; y < h - 9; y += 14) if (y > od + 1) naStene(b, k, i, a + 0.6, e - 0.6, y, y + 1.4, OK, 0.08);
    if (od < g + 0.5 && L > 14) svetla.push(i < 2 ? [i ? x1 + 0.4 : x0 - 0.4, g + 6, (z0 + z1) / 2, 0.4, 0.8] : [(x0 + x1) / 2, g + 6, i === 2 ? z0 - 0.4 : z1 + 0.4, 0.8, 0.4]);
  }
}
/** v noci svieti časť okien, v závode sa pracuje na zmeny; pásy okien sú rovnaké ako v hala() */
export function okna(q, k, K, plna) {
  const [x0, x1, z0, z1, h, g] = k, v = h - g, S = Math.min(x1 - x0, z1 - z0), D = Math.max(x1 - x0, z1 - z0); if (S < 5 || v < 3.4) return; const dom = !plna && (v > 15 && S < 28 && S > 12 && D > 34 || v > 9 && S < 20);
  for (let i = 0; i < 4; i++) {
    const [a, e] = i < 2 ? [z0, z1] : [x0, x1], L = e - a, od = kryje(K, k, i); if (L < 6 || h - od < 2.4) continue; const p = dom ? Math.max(2, Math.round(v / 4.3)) : 1, m = Math.max(1, Math.round(L / 6)), kr = L / m;
    for (let j = 0; j < p; j++) { const y0 = dom ? g + j * v / p + 1.1 : plna ? h - 4.4 : h - 2, y1 = dom ? y0 + v / p - 1.7 : plna ? h - 3.2 : h - 0.9; if (y0 < od + 0.4) continue; for (let s = 0; s < m; s++) { const n = Math.abs(Math.sin(x0 * 3.7 + z0 * 1.3 + i * 5.1 + j * 7.7 + Math.floor(s / 2) * 2.9) * 43758.5) % 1; if (n > (dom ? 0.3 : 0.55)) continue; const c = a + (s + 0.5) * kr, w = kr - (dom ? 1.1 : 0.5), t = i < 2 ? (i ? x1 + 0.09 : x0 - 0.09) : i === 2 ? z0 - 0.09 : z1 + 0.09; q.svetla.push(i < 2 ? [t, (y0 + y1) / 2, c, 0.05, w, y1 - y0] : [c, (y0 + y1) / 2, t, w, 0.05, y1 - y0]); } }
  }
}
/** hala nad koľajou: nad prejazdom 6,4 m vysokým pokračuje budova */
export function prejazd(b, [x0, x1, z0, z1, h, g, f]) { kv(b, x0, x1, g + 6.4, h, z0, z1, 0xc9cbc6); kv(b, x0 + 0.3, x1 - 0.3, h, h + 0.05, z0, z1, parseInt(f, 16)); for (const x of [x0, x1]) kv(b, x - 0.12, x + 0.12, g + 6.2, g + 7, z0, z1, 0xd2b23a); }
/** strecha z polí rôznych farieb podľa leteckej snímky */
export function polia(b, k) { const [nu, nv, ...F] = k[8], w = (k[1] - k[0] - 0.8) / nu, d = (k[3] - k[2] - 0.8) / nv, y = k[4] + 0.05; for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const x = k[0] + 0.4 + i * w, z = k[2] + 0.4 + j * d; b.quad([x, y, z + d], [x + w, y, z + d], [x + w, y, z], [x, y, z], parseInt(F[j * nu + i], 16)); } }
/** nádrž, varák alebo otvorená nádrž čistiarne; t: z betónová, m modrá, n nerezová, v varák, o voda, h hnedá voda */
export function nadrz(q, [x, z, r, h, g, t]) {
  const { b } = q, n = r > 12 ? 40 : 20, prstenec = (y, d, c, v = 0.2) => valec(b, x, z, y, y + v, r + d, r + d, c, n);
  if (t === 'o' || t === 'h') { const y = Math.min(h, g + 6.5), w = y - 0.7; valec(b, x, z, g - 3, y, r, r, BET, n); valec(b, x, z, w - 0.1, w, r - 0.45, r - 0.45, t === 'h' ? KAL : VODA, n, true); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, c = (i + 1) / n * 2 * PI, A = (R, e, yy) => [x + Math.cos(e) * R, yy, z + Math.sin(e) * R]; b.quad(A(r, c, y + 0.02), A(r, a, y + 0.02), A(r - 0.45, a, y + 0.02), A(r - 0.45, c, y + 0.02), 0xc4c0b4); b.quad(A(r - 0.45, a, w), A(r - 0.45, c, w), A(r - 0.45, c, y), A(r - 0.45, a, y), 0x9d9a90); }
    if (r > 7) { b.box(x + r / 2, y + 0.5, z, r, 0.18, 1.1, SI2); for (const s of [-0.5, 0.5]) b.rod([x, y + 1.5, z + s], [x + r, y + 1.5, z + s], 0.05, 0xd2b23a, 4); valec(b, x, z, w - 0.2, y + 0.9, 0.9, 0.9, SI, 12, true); } return; } // hrablový most
  const c = { z: 0xcfcdc2, m: 0x5b86ad, n: NEREZ, v: 0xb8bdbb }[t], v = h - g; if (t === 'v') { valec(b, x, z, g - 3, g + v * 0.3, r, r, 0xa7aaa6, n); valec(b, x, z, g + v * 0.3, g + v * 0.34, r, r * 0.88, SI2, n); valec(b, x, z, g + v * 0.34, h - 1.6, r * 0.88, r * 0.88, c, n); valec(b, x, z, h - 1.6, h, r * 0.88, r * 0.3, SI2, n, true); for (let y = g + 9; y < h - 3; y += 8) prstenec(y, 0.9, TM, 0.18); valec(b, x, z, h, h + 2.4, 0.7, 0.7, SI, 8, true); } // zvislý varák s obslužnými plošinami
  else { valec(b, x, z, g - 3, h - Math.min(1, r * 0.12), r, r, c, n); valec(b, x, z, h - Math.min(1, r * 0.12), h + 0.3, r, r * 0.12, t === 'z' ? 0xb1b4b0 : SI, n, true); for (let y = g + 4; y < h - 2; y += v > 16 ? 5 : 3.2) prstenec(y, 0.05, t === 'm' ? 0x4d7599 : SI2, 0.12); prstenec(h - Math.min(1, r * 0.12) + 1, -0.1, TM, 0.06); }
  b.rod([x + r + 0.3, g, z], [x + r + 0.3, h + 0.8, z], 0.12, TM, 4); // rebrík
}
/** potrubný most: rúry a káblová lávka na oceľových stojkách; stojky rozmiestnil nástroj tak, aby nestáli na koľaji */
export function most(q, [x0, z0, x1, z1, h, g, S], i) { const { b, lampy } = q, L = Math.hypot(x1 - x0, z1 - z0), a = (x1 - x0) / L, c = (z1 - z0) / L; for (const [s, r, col, y] of [[-1.5, 0.42, RUR, 0], [-0.5, 0.26, 0xa9b0b1, 0], [0.4, 0.42, RUR, 0], [1.4, 0.2, 0xc9b34a, 0], [-0.9, 0.3, 0xb7bbbc, -1.7], [0.7, 0.34, RUR, -1.7]]) b.rod([x0 - c * s, h + y - 0.4, z0 + a * s], [x1 - c * s, h + y - 0.4, z1 + a * s], r, col, 7);
  for (const [n, t] of S.entries()) { const x = x0 + a * t, z = z0 + c * t; for (const s of [-1.9, 1.9]) b.rod([x - c * s, g - 1.5, z + a * s], [x - c * s, h - 0.1, z + a * s], 0.16, SI2, 5); for (const y of [0.95, 2.6]) b.rod([x + c * 2, h - y, z - a * 2], [x - c * 2, h - y, z + a * 2], 0.14, SI2, 5); if ((n + i) % 4 === 1 && lampy.length < 26) { lampy.push([x - c * 2.6, g + 4.8, z + a * 2.6]); b.box(x - c * 2.4, g + 4.95, z + a * 2.4, 0.7, 0.14, 0.4, TM); } } }
/** krytý dopravník štiepky alebo hranatý spalinovod: hranol medzi dvomi bodmi rôznej výšky */
export function dopravnik(b, [x0, z0, x1, z1, y0, y1, w, f, S]) { const L = Math.hypot(x1 - x0, z1 - z0), a = (x1 - x0) / L, c = (z1 - z0) / L, k = w / 2, H = Math.min(3.4, w * 0.9), F = parseInt(f, 16), A = (e, s, y) => e ? [x1 - c * s * k, y1 - y, z1 + a * s * k] : [x0 - c * s * k, y0 - y, z0 + a * s * k];
  b.quad(A(0, 1, H), A(1, 1, H), A(1, 1, 0), A(0, 1, 0), F); b.quad(A(1, -1, H), A(0, -1, H), A(0, -1, 0), A(1, -1, 0), F); b.quad(A(0, 1, 0), A(1, 1, 0), A(1, -1, 0), A(0, -1, 0), 0x8d979c); b.quad(A(0, -1, H), A(1, -1, H), A(1, 1, H), A(0, 1, H), TM); b.quad(A(0, -1, H), A(0, 1, H), A(0, 1, 0), A(0, -1, 0), F); b.quad(A(1, 1, H), A(1, -1, H), A(1, -1, 0), A(1, 1, 0), F);
  if (w < 3.6) for (const s of [1.02, -1.02]) { const Q = [A(0, s, H * 0.55), A(1, s, H * 0.55), A(1, s, H * 0.3), A(0, s, H * 0.3)]; if (s < 0) Q.reverse(); b.quad(...Q, OK); }
  for (const [t, g] of S) { const y = y0 + (y1 - y0) * t / L - H, x = x0 + a * t, z = z0 + c * t; if (y - g < 2) continue; for (const s of [-1, 1]) b.rod([x - c * s * (k + 1), g - 1, z + a * s * (k + 1)], [x - c * s * k * 0.8, y, z + a * s * k * 0.8], 0.2, SI2, 5); if (y - g > 9) b.rod([x - c * (k + 0.6), (y + g) / 2, z + a * (k + 0.6)], [x + c * (k + 0.6), (y + g) / 2, z - a * (k + 0.6)], 0.12, SI2, 4); } }
/** rad ventilátorových chladiacich veží */
export function vetrak(b, [x0, x1, z0, z1, h, g, n, osU]) { kv(b, x0, x1, g - 2, h - 1.6, z0, z1, 0x9fb0ad); kv(b, x0 + 0.2, x1 - 0.2, g + 0.4, g + 3, z0 - 0.06, z1 + 0.06, 0x46535a); kv(b, x0 - 0.06, x1 + 0.06, g + 0.4, g + 3, z0 + 0.2, z1 - 0.2, 0x46535a); const r = (osU ? Math.min((x1 - x0) / n, z1 - z0) : Math.min((z1 - z0) / n, x1 - x0)) * 0.4; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = osU ? x0 + (x1 - x0) * t : (x0 + x1) / 2, z = osU ? (z0 + z1) / 2 : z0 + (z1 - z0) * t; valec(b, x, z, h - 1.6, h, r * 1.08, r, 0xd9dcd8, 18); valec(b, x, z, h - 0.5, h - 0.4, r - 0.1, r - 0.1, TM, 18, true); } }

let CELA = null, BOKY = null;
/** drevo v kopách: na dlhých stranách vidno čelá kmeňov, inde kôru */
export function drevo() {
  if (CELA) return [BOKY, CELA]; const p = (w, h, fn) => { const q = document.createElement('canvas'); q.width = w; q.height = h; fn(q.getContext('2d')); const t = new THREE.CanvasTexture(q); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; }; let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647;
  const a = p(256, 256, (e) => { e.fillStyle = '#2b2119'; e.fillRect(0, 0, 256, 256); for (let j = -1; j < 11; j++) for (let i = -1; i < 11; i++) { const x = (i + (j & 1 ? 0.5 : 0)) * 25.6 + R() * 5, y = j * 24 + R() * 5, r = 9.5 + R() * 4.5, l = 58 + R() * 18; e.fillStyle = '#4a3a2b'; e.beginPath(); e.arc(x, y, r + 1.6, 0, 7); e.fill(); e.fillStyle = `hsl(${32 + R() * 8},${34 + R() * 14}%,${l}%)`; e.beginPath(); e.arc(x, y, r, 0, 7); e.fill(); e.fillStyle = `hsl(28,36%,${l - 14}%)`; e.beginPath(); e.arc(x, y, r * 0.3, 0, 7); e.fill(); } });
  const k = p(128, 128, (e) => { e.fillStyle = '#6b5a48'; e.fillRect(0, 0, 128, 128); for (let i = 0; i < 12; i++) { const x = i * 10.67; e.fillStyle = `hsl(${26 + R() * 10},${14 + R() * 14}%,${32 + R() * 24}%)`; e.fillRect(x, 0, 9, 128); e.fillStyle = 'rgba(20,14,10,.75)'; e.fillRect(x + 9, 0, 1.7, 128); } });
  const m = (t) => zasnez(new THREE.MeshLambertMaterial({ map: t }), 'drevo', 0.8, MEADOW); CELA = m(a); BOKY = m(k); return [BOKY, CELA];
}
/** rady kôp dreva ako jedna sieť; w = [x, z, uhol, výška, zem] */
export function kopy(W) {
  const g = new THREE.BoxGeometry(7, 1, 4.3), M = drevo(), uv = g.attributes.uv; for (let i = 0; i < 24; i++) uv.setXY(i, uv.getX(i) * (i < 8 ? 1.4 : 2.3), uv.getY(i) * 1.1); const o = new THREE.InstancedMesh(g, [M[0], M[0], M[0], M[0], M[1], M[1]], W.length), m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Vector3(0, 1, 0), t = new THREE.Vector3(), s = new THREE.Vector3(), c = new THREE.Color();
  g.clearGroups(); g.addGroup(0, 24, 0); g.addGroup(24, 12, 4); W.forEach(([x, z, u, h, y], i) => { o.setMatrixAt(i, m.compose(t.set(x, y + h / 2 - 0.2, z), q.setFromAxisAngle(e, -u * PI / 180), s.set(0.97, h + 0.4, 1))); const n = ((x * 7 + z * 13) % 9 + 9) % 9 / 9; o.setColorAt(i, c.setRGB(0.78 + n * 0.22, 0.76 + n * 0.2, 0.72 + n * 0.2)); }); o.computeBoundingSphere(); o.castShadow = o.receiveShadow = true; return o;
}
/** kopa štiepky z mriežky po 6 m */
export function stiepka(b, [x, z, n, m, g, H]) { const y = (i, j) => H[j * (n + 1) + i] / 10; for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const h = [y(i, j), y(i + 1, j), y(i, j + 1), y(i + 1, j + 1)]; if (Math.max(...h) < 0.5) continue; const A = (p, q) => [x + (i + p) * 6, g + y(i + p, j + q) - 0.15, z + (j + q) * 6], c = [0xb89968, 0xae8f60, 0xc0a274][(i * 7 + j * 3) % 3]; b.tri(A(0, 1), A(1, 1), A(1, 0), c); b.tri(A(0, 1), A(1, 0), A(0, 0), c); } }

/** spevnené plochy, ktoré mapa nemá: okolie novej haly a sklady dreva; osi areálu */
const DVORY = { 0: [[[-898, -196], [-622, -196], [-622, -68], [-898, -68]], [[-612, -196], [-444, -196], [-444, -106], [-612, -106]], [[-374, -152], [-50, -152], [-50, -106], [-374, -106]]], 1: [[[545, 16], [952, 16], [952, 221], [545, 221]], [[666, -100], [985, -118], [985, 14], [666, 14]], [[752, -262], [930, -210], [930, -158], [752, -222]], [[570, -96], [664, -96], [664, -66], [570, -66]], [[336, -192], [480, -192], [480, -116], [336, -116]]] };
export const MONDI_AREAL = O.map((D, i) => {
  const [a, c] = D.u, m = (a + c) / 2, X = (u) => u - m, y = (h) => h / 10, K = D.k.map((k) => [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5]), k[6], k[7], k[8]]), [r0, r1] = D.o ? [-345, 226] : [-214, 214], pod = (q) => { const B = Math.max(...q.map((k) => k[0])) > a && Math.min(...q.map((k) => k[0])) < c; return B ? q.map(([u, v]) => [X(Math.max(a, Math.min(c, u))), v]) : null; };
  return { nazov: 'Mondi SCP ' + (i + 1), druh: 'papiereň', p: P(D.o, m, 0), os: OSI[D.o], podlazia: 1, nm: D.nm, zem: 0, dominanta: 5000, stred: [0, 0], obrys: [[X(a), r0], [X(c), r0], [X(c), r1], [X(a), r1]], skryte: D.s.map((q) => [X(q[0]), q[1]]),
    casti: [...K.filter((k) => !k[7]).map((k) => k.slice(0, 4)), ...D.c.map((k) => [X(k[0]) - k[2] * 0.9, X(k[0]) + k[2] * 0.9, k[1] - k[2] * 0.9, k[1] + k[2] * 0.9]), ...D.f.map((k) => [X(k[0]), X(k[1]), k[2], k[3]])], stropy: K.filter((k) => k[7]).map((k) => [...k.slice(0, 4), k[7] === 2 ? k[5] + 6.4 : k[4]]),
    uzemia: DVORY[D.o].map(pod).filter(Boolean), povrch: DVORY[D.o].map(pod).filter(Boolean).map((pts) => ({ pts, farba: D.o && pts[0][1] === 16 ? '#8b8982' : '#827c71', maska: '#000000' })),
    postav() {
      const q = novy(), { b } = q; for (const k of K) if (k[7] === 2) prejazd(b, k); else if (!k[7] && (k[4] - k[5] > 34 || vyskovy(k, m) || k[6] === 'c3c7c7')) { plast(q, k, K, (k[0] + k[1]) / 2 + m); if (k[6] === 'c3c7c7') okna(q, k, K, 1); } else { hala(q, k, K); if (!k[7]) okna(q, k, K, 0); if (k[8]) polia(b, k); }
      for (const k of D.n) nadstavba(b, [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5])]); for (const k of D.c) nadrz(q, [X(k[0]), k[1], k[2], y(k[3]), y(k[4]), k[5]]); D.p.forEach((k, n) => most(q, [X(k[0]), k[1], X(k[2]), k[3], y(k[4]), y(k[5]), k[6]], n)); for (const k of D.d) dopravnik(b, [X(k[0]), k[1], X(k[2]), k[3], y(k[4]), y(k[5]), k[6], k[7], k[8].map((s) => [s[0], y(s[1])])]);
      for (const k of D.f) vetrak(b, [X(k[0]), X(k[1]), k[2], k[3], y(k[4]), y(k[5]), k[6], k[7]]); for (const k of D.h) stiepka(b, [X(k[0]), k[1], k[2], k[3], y(k[4]), k[5]]); if (D.w.length) q.G.add(kopy(D.w.map((w) => [X(w[0]), w[1], w[2], w[3] / 10, y(w[4])])));
      return q; } };
});
