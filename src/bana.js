// Banská chodba podzemných železníc v Kremnici, Hodruši a Pezinku (rozchod 600 mm, sieť vyrába tools/bana.py): skala s kremennou žilou, drevená výstuž, lampy na stene, káble, vzduchovod,
// pri ťažnej strane násypka na rudu, na druhom konci výťah k stanici. Chodba je vymyslená, skutočná trasa pod mestom takto nevedie.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';

const SIR = 1.28, VYS = 2.4, LAMPA = 16, DREVO = [0x6b5138, 0x5c452f, 0x77603f], CI = 0x33383a, HR = 0x5b4538;
const h2 = (a, b) => { let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const hl = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
export const jeBana = (E) => !!E && E.rz === 600;
/** pohyblivá výťahová klietka naposledy postavenej šachty: { g = skupina s počiatkom na dne, ry }; hýbe ňou src/bana-misie.js */
export const klietka = { g: null, ry: 0 };
let MAT = null;
/** materiál, ktorý má svetlo lámp zapečené v bodoch (svit): v bani nie je denné svetlo a skutočných lámp by bolo priveľa */
export const banskyMat = () => mat();
/** tma v chodbe: priamka v osi bane (počiatok a smer) a úsek od, do v metroch po nej, v ktorom lampy nesvietia; hýbe ňou src/bana-vozik.js */
const uOs = { value: new THREE.Vector4(0, 0, 1, 0) }, uTma = { value: new THREE.Vector2(0, 0) };
export function tmaOs(x, z, tx, tz) { uOs.value.set(x, z, tx, tz); } export function tma(od = 0, po = 0) { uTma.value.set(od, po); }
const sTmou = (s, svit) => {
  Object.assign(s.uniforms, { uOs, uTma }); s.vertexShader = s.vertexShader.replace('void main() {', `${svit ? 'attribute float svit;\nvarying float vSvit;\n' : ''}varying float vOs;\nuniform vec4 uOs;\nvoid main() {\n\t${svit ? 'vSvit = svit; ' : ''}vOs = dot( ( modelMatrix * vec4( position, 1.0 ) ).xz - uOs.xy, uOs.zw );`);
  s.fragmentShader = s.fragmentShader.replace('void main() {', `${svit ? 'varying float vSvit;\n' : ''}varying float vOs;\nuniform vec2 uTma;\nfloat zhas() { float a = floor( vOs / 16.0 ) * 16.0; return a >= uTma.x && a < uTma.y ? 0.0 : 1.0; }\nvoid main() {`);
};
let SKL = null;
const sklo = () => { if (!SKL) { SKL = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false }); SKL.onBeforeCompile = (s) => { sTmou(s); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n\tdiffuseColor.rgb *= 0.12 + 0.88 * zhas();'); }; SKL.customProgramCacheKey = () => 'bana-sklo'; } return SKL; };
const mat = () => { if (!MAT) { MAT = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); MAT.onBeforeCompile = (s) => { sTmou(s, 1); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.74, 0.46 ) * ( zhas() > 0.5 ? vSvit : 0.01 );'); }; MAT.customProgramCacheKey = () => 'bana'; } return MAT; };

/** W = World, d = úsek hrany { e, a, b }, G = skupina štvorca s počiatkom ox, oz */
export function chodba(W, G, d, ox, oz) {
  let kl = null;
  const net = W.net, E = net.edges[d.e], ST = net.stations.filter((s) => s.rz === 600), L = d.b - d.a, n = Math.max(1, Math.round(L / 1.5)), b = new Builder(), gl = new Builder(), LA = [], Q = [];
  /** voľná šírka k susednej koľaji na danú stranu, inak 0 = tam je stena */
  const sused = (p, s) => { let m = 0; for (const q of net.around(p.x, p.z, 3)) { if (q[0] === d.e) continue; const dx = q[4] - q[2], dz = q[5] - q[3], ll = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((p.x - q[2]) * dx + (p.z - q[3]) * dz) / ll)), X = q[2] + dx * k - p.x, Z = q[3] + dz * k - p.z, o = -X * p.tz + Z * p.tx, u = X * p.tx + Z * p.tz; if (Math.abs(u) > 0.3 || Math.hypot(X, Z) > 2.6 || o * s < -1e-3) continue; const v = Math.max(0.02, Math.abs(o) / 2); if (!m || v < m) m = v; } return m; };
  for (let i = 0; i <= n; i++) {
    const s = d.a + L * i / n, p = { ...net.at(d.e, s) }, r = ST.reduce((a, q) => Math.min(a, Math.hypot(q.x - p.x, q.z - p.z)), 1e9), k = 1 - hl((r - 52) / 14); // pri staniciach je chodba širšia a vyššia
    Q.push({ s, x: p.x - ox, z: p.z - oz, y: net.y(d.e, s), rx: -p.tz, rz: p.tx, tx: p.tx, tz: p.tz, k, w: SIR + 0.75 * k, v: VYS + 1.1 * k, l: sused(p, -1), p: sused(p, 1) });
  }
  const at = (q, o, y, f = 0) => [q.x + q.rx * o + q.tx * f, q.y + y, q.z + q.rz * o + q.tz * f];
  // prierez: od podlahy vľavo cez strop k podlahe vpravo; drsnosť skaly je rovnaká na spoji dvoch úsekov, lebo vychádza z polohy
  const TV = [[1, -0.32], [1.04, 0.45], [1.02, 1.1], [0.9, 1.62], [0.62, 2.06], [0.3, 2.3]], prof = (q) => {
    const O = [], sk = (o, y, j) => { const a = h2(Math.round((q.x + ox) * 2) * 31 + j, Math.round((q.z + oz) * 2)) - 0.5; return [o + a * 0.2, y + a * 0.13]; };
    for (const s of [-1, 1]) { const c = s < 0 ? q.l : q.p, S = TV.map(([o, y], j) => (c ? [s * c * [1, 1, 1, 1, 1, 0.5][j], q.v] : sk(s * o * q.w, y < 0 ? y : y / 2.3 * (q.v - 0.05), s * (j + 1)))); O.push(...(s < 0 ? S : S.reverse())); if (s < 0) O.push([0, q.v]); } return O; };
  let P0 = prof(Q[0]);
  for (let i = 1; i <= n; i++) {
    const p = Q[i - 1], q = Q[i], P1 = prof(q), zila = Math.sin((p.s + d.e * 37) * 0.021) * 0.5 + 0.5;
    for (let k = 1; k < P1.length; k++) { const lava = k <= 6, c = lava ? p.l && q.l : p.p && q.p; if (c && (k < 5 || k > 8)) continue; const t = h2(i * 13 + d.e * 101, k * 7), z = Math.abs((k - 1) / 11 - (0.2 + zila * 0.6)) < 0.07 && t > 0.2; /* šikmá kremenná žila, miestami so zlatom */ b.quad(at(p, ...P0[k - 1]), at(p, ...P0[k]), at(q, ...P1[k]), at(q, ...P1[k - 1]), z ? (t > 0.6 ? 0x8f887a : 0x9d9584) : [0x5a554e, 0x4e4943, 0x655e55, 0x48443f][t * 4 | 0]); }
    if (!p.p && !q.p && !p.l && !q.l && h2(i, d.e * 11) > 0.72) for (let j = 0; j < 5; j++) { const s = h2(i, j) > 0.5 ? 1 : -1, u = h2(i * 7, j), y = 0.6 + h2(i, j * 5) * 0.9, r = 0.012 + h2(j, i) * 0.02; b.box(...at(p, s * p.w * 0.985, y, u * 1.4), r, r * 1.3, r * 1.8, 0xd9a92c, j, u); } // zrnká zlata v stene
    const W0 = [p.l ? -p.l : -p.w - 0.1, p.p || p.w + 0.1], W1 = [q.l ? -q.l : -q.w - 0.1, q.p || q.w + 0.1]; b.quad(at(p, W0[0], -0.215), at(q, W1[0], -0.215), at(q, W1[1], -0.215), at(p, W0[1], -0.215), i % 3 ? 0x3d3831 : 0x443f37);
    if (!p.p && !q.p) { b.quad(at(p, p.w - 0.32, -0.2), at(q, q.w - 0.32, -0.2), at(q, q.w - 0.1, -0.2), at(p, p.w - 0.1, -0.2), 0x1c2a2c); for (const [o, y, r, c] of [[-0.12, 1.5, 0.022, 0x17191a], [-0.12, 1.42, 0.016, 0x2c2c2a], [-0.1, 0.28, 0.035, 0x5d6a6e]]) b.rod(at(p, p.w + o, y), at(q, q.w + o, y), r, c, 6); } // odvodňovací kanálik, káble a potrubie
    if (!p.l && !q.l) { b.rod(at(p, -p.w * 0.62, p.v - 0.42), at(q, -q.w * 0.62, q.v - 0.42), 0.17, i % 4 ? 0x8a8f8c : 0x6d7371, 10); } // vzduchovod
    // drevená výstuž: v porušenej skale hustá, inde riedka
    const hust = h2(Math.floor(p.s / 40) + d.e * 57, 5) > 0.45 ? 2 : 6; if (i % hust === 0 && i < n) { const D = DREVO[i % 3], l = p.l ? -p.l : -(p.w - 0.14), r = p.p || p.w - 0.14, y = p.v - 0.17; for (const [x, on] of [[l, !p.l], [r, !p.p]]) if (on) b.rod(at(p, x, -0.3), at(p, x * 0.93, y), 0.085, D, 8); b.rod(at(p, l - (p.l ? 0 : 0.1), y + 0.07), at(p, r + (p.p ? 0 : 0.1), y + 0.07), 0.085, D, 8); }
    P0 = P1;
  }
  // lampy po 16 m na pravej stene, na spoločnej stene výhybne pri ľavej; svetlo okolo nich sa zapečie do bodov
  const lampa = (s) => { const q = Q[Math.max(0, Math.min(n, Math.round((s - d.a) / L * n)))], st = q.p ? (q.l ? 0 : -1) : 1; if (!st) return; const o = st * (q.w - 0.16), y = 1.85 + q.k * 0.5, a = at(q, o, y); LA.push([a[0] - q.rx * st * 0.12, a[1], a[2] - q.rz * st * 0.12]); if (s < d.a || s >= d.b) return; b.rod(at(q, o + st * 0.14, y + 0.12), at(q, o, y + 0.1), 0.014, CI, 6).rod(at(q, o, y + 0.05), at(q, o, y + 0.13), 0.06, CI, 12); gl.rod(at(q, o, y - 0.09), at(q, o, y + 0.05), 0.07, 0xffe3a8, 12); for (let i = 0; i < 6; i++) { const u = i * 1.047; b.rod(at(q, o + Math.cos(u) * 0.085, y + 0.05, Math.sin(u) * 0.085), at(q, o + Math.cos(u) * 0.075, y - 0.11, Math.sin(u) * 0.075), 0.005, CI, 4); } };
  for (let s = Math.ceil((d.a - 14) / LAMPA) * LAMPA + LAMPA / 2 - LAMPA; s < d.b + 14; s += LAMPA) if (s >= 0 && s <= E.len) lampa(s);
  for (const o of net.onEdge.get(d.e) || []) if (E.main && o.s >= d.a && o.s < d.b) { const st = net.stations[o.st], m = kus(net, d.e, o.s, ox, oz); if (/baňa/.test(st.name)) nasypka(b, gl, LA, m); }
  if (E.main) for (const k of [0, 1]) if (!net.links.has(d.e * 2 + k) && (k ? d.b >= E.len - 0.01 : d.a <= 0.01)) kl = koniec(net, b, gl, LA, d.e, k, ox, oz, ST) || kl;
  const svet = (g) => { const po = g.attributes.position, S = new Float32Array(po.count); for (let i = 0; i < po.count; i++) { const x = po.getX(i), y = po.getY(i), z = po.getZ(i); let v = 0.012; for (const a of LA) { const r = (a[0] - x) ** 2 + (a[1] - y) ** 2 + (a[2] - z) ** 2; if (r < 260) v += 2.6 / (1 + r * 0.7); } S[i] = Math.min(2.4, v); }
    g.setAttribute('svit', new THREE.BufferAttribute(S, 1)); return new THREE.Mesh(g, mat()); };
  G.add(svet(b.build())); if (kl) { const g = new THREE.Group(); g.add(svet(kl.b.build()), new THREE.Mesh(kl.gl.build(), W.m.glow)); G.add(g); Object.assign(klietka, { g, ry: kl.ry, P: kl.P }); } if (!gl.empty) G.add(new THREE.Mesh(gl.build(), sklo()));
}
/** miestna sústava na koľaji: P(vpravo, hore, dopredu) */
function kus(net, e, s, ox, oz, d = 1) { const p = { ...net.at(e, s) }, y = net.y(e, s), tx = p.tx * d, tz = p.tz * d, ry = Math.atan2(-tx, -tz), P = (a, h, f) => [p.x - ox - tz * a + tx * f, y + h, p.z - oz + tx * a + tz * f]; return { P, ry, box: (b, a, h, f, w, v, l, c) => b.box(...P(a, h, f), w, v, l, c, ry) }; }
/** násypka na rudu nad koľajou: zásobník v skale, žľab s uzáverom, plošina a rebrík */
function nasypka(b, gl, LA, { P, box }) {
  for (const f of [-1.1, 1.1]) { for (const a of [-1, 1]) b.rod(P(a * 1.0, -0.2, f), P(a * 1.0, 3.3, f), 0.075, HR, 8); b.rod(P(-1.05, 2.05, f), P(1.05, 2.05, f), 0.07, HR, 8); }
  const A = [[-0.95, 3.45, -1.1], [0.95, 3.45, -1.1], [0.95, 3.45, 1.1], [-0.95, 3.45, 1.1]], B = [[-0.32, 1.95, -0.45], [0.32, 1.95, -0.45], [0.32, 1.95, 0.45], [-0.32, 1.95, 0.45]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.quad(P(...B[i]), P(...B[j]), P(...A[j]), P(...A[i]), i % 2 ? 0x6a5a4c : 0x5e5044); }
  box(b, 0, 1.9, 0, 0.72, 0.05, 1.0, 0x8b8f8e); box(b, 0.52, 1.93, 0, 0.3, 0.05, 0.12, 0xc4261d); b.rod(P(0.66, 1.93, 0), P(0.95, 1.5, 0.3), 0.018, 0xc4261d, 8); // uzáver s pákou
  for (let i = 0; i < 26; i++) { const a = h2(i, 3) * 2 - 1, f = h2(i, 9) * 2 - 1, r = 0.05 + h2(i, 4) * 0.07; box(b, a * 0.95, -0.14 + r / 3, f * 1.7, r * 1.6, r, r * 1.3, h2(i, 8) > 0.75 ? 0xb8a05c : 0x7d766a); } // odsypaná ruda
  gl.rod(P(-0.95, 1.86, -1.05), P(-0.95, 1.98, -1.05), 0.05, 0xffdf9e, 12); gl.rod(P(-0.95, 1.86, 1.05), P(-0.95, 1.98, 1.05), 0.05, 0xffdf9e, 12); LA.push(P(-0.8, 1.9, -1), P(-0.8, 1.9, 1));
}
/** koniec chodby: čelo so zarážadlom; pri stanici za ním výťahová klietka v osvetlenej šachte */
function koniec(net, b, gl, LA, e, k, ox, oz, ST) {
  const E = net.edges[e], K = new Builder(), kg = new Builder(), { P, box, ry } = kus(net, e, k ? E.len : 0, ox, oz, k ? 1 : -1), q = net.at(e, k ? E.len : 0), st = ST.reduce((a, s) => (!a || Math.hypot(s.x - q.x, s.z - q.z) < Math.hypot(a.x - q.x, a.z - q.z) ? s : a), null), vytah = !!st && /výťah/.test(st.name);
  box(b, 0, 0.32, 0.02, 1.1, 0.26, 0.24, 0x5c452f); for (const a of [-0.3, 0.3]) b.rod(P(a, -0.1, -0.05), P(a, 0.4, 0.05), 0.045, HR, 8).rod(P(a, 0.38, 0.1), P(a, -0.15, 0.75), 0.04, HR, 8); // zarážadlo
  if (!vytah) { for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) box(b, -1.35 + i * 0.54, 0.05 + j * 0.56, 1.0 + h2(i, j) * 0.3, 0.6, 0.62, 0.5, [0x5a554e, 0x4e4943, 0x9d9580][h2(i * 3, j) * 2.3 | 0]); return; } // čelo, kde sa ešte ťaží
  // šachta: betónové steny do výšky, vodidlá, klietka s mrežou a svetlom, tabuľa a zvonček
  for (const [a, f, w, l] of [[-1.5, 2.0, 0.2, 2.6], [1.5, 2.0, 0.2, 2.6], [0, 3.3, 3.2, 0.2]]) box(b, a, 5, f, w, 11, l, 0x8d8a82); for (const s of [-1, 1]) box(b, s * 1.75, 1.4, 0.75, 1.1, 3.6, 0.25, 0x8d8a82); box(b, 0, 2.85, 0.75, 2.4, 0.7, 0.25, 0x8d8a82); box(b, 0, 2.62, 0.61, 1.9, 0.12, 0.03, 0xe2b51c);
  box(b, 0, -0.35, 1.9, 3.3, 0.3, 2.9, 0x6f6c65); box(b, 0, 10.5, 1.9, 3.3, 0.2, 2.9, 0x2b2a28); // dno a vrch šachty
  for (const s of [-1, 1]) for (const f of [1.05, 2.95]) b.rod(P(s * 0.92, -0.3, f), P(s * 0.92, 10, f), 0.05, CI, 8); box(K, 0, -0.03, 2.0, 1.74, 0.08, 1.8, 0x55595b); box(K, 0, 2.3, 2.0, 1.74, 0.08, 1.8, 0x55595b);
  for (const s of [-1, 1]) { for (let i = 0; i <= 9; i++) K.rod(P(s * 0.85, 0, 1.12 + i * 0.195), P(s * 0.85, 2.28, 1.12 + i * 0.195), 0.011, 0xb98a18, 5); for (const y of [0.05, 1.1, 2.25]) K.rod(P(s * 0.85, y, 1.1), P(s * 0.85, y, 2.9), 0.02, 0xb98a18, 6); for (let i = 0; i < 5; i++) b.rod(P(s * (0.42 + i * 0.1), 0, 1.0), P(s * (0.42 + i * 0.1), 2.2, 1.0), 0.012, 0xc4261d, 5); } // odsunutá mrežová brána
  for (const s of [-0.3, 0.3]) box(K, s, 0.03, 2.0, 0.05, 0.05, 1.75, 0x9a948c); for (const s of [-0.12, 0.12]) b.rod(P(s, 2.34, 2.0), P(s, 10, 2.0), 0.022, 0x17191a, 6); // koľaj v klietke a ťažné laná
  kg.box(...P(0, 2.24, 2.0), 0.5, 0.03, 0.5, 0xfff0cc); gl.rod(P(1.32, 1.9, 0.6), P(1.32, 1.9, 0.56), 0.06, 0x35d06a, 14); LA.push(P(0, 2.0, 1.9), P(0, 2.1, 0.2)); box(b, 1.32, 1.35, 0.6, 0.24, 0.4, 0.08, 0x3a3f42); b.rod(P(1.32, 1.42, 0.56), P(1.32, 1.42, 0.53), 0.035, 0xc4261d, 14);
  return { b: K, gl: kg, ry, P };
}
