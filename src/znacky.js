// Značky pri trati: kilometrovníky, rýchlostníky a predzvestníky, výstražné kolíky, sklonovníky, tabuľky pred zastávkou; na nástupištiach žiadna nestojí; čísla a prístrešky nástupíšť.
import * as THREE from 'three';
import { GROUND_Y } from './nature.js';
import { odBudovy } from './world.js';

const ZN = '0123456789/-,.abcdefABCDEFGHIJKLMNOPQRSTUVWXYZor', N = 8, RD = 8;
let mat = null;
const PLNA = 63, OBD = 62, PO = 6; // políčka obrázka: celé biele a obdĺžnik s priehľadným okrajom PO bodov
/** jeden spoločný obrázok znakov, aby všetky čísla v štvorci boli jediné kreslenie. Nápisy a farebné plochy sa kreslia na dosku ako nálepka: majú prednosť pred doskou v tej istej rovine
 *  a do hĺbky nezapisujú, takže sa s ňou ani medzi sebou nebijú; okraj sa z diaľky zmieša s podkladom namiesto toho, aby mihotal. */
export function cisloMat() {
  if (mat) return mat; const c = document.createElement('canvas'), S = 64, H = 96; c.width = S * N; c.height = H * RD; const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 88px Arial, sans-serif';
  [...ZN].forEach((z, i) => g.fillText(z, (i % N + 0.5) * S, (Math.floor(i / N) + 0.55) * H, S - 6)); g.fillRect(PLNA % N * S, Math.floor(PLNA / N) * H, S, H); g.fillRect(OBD % N * S + PO, Math.floor(OBD / N) * H + PO, S - 2 * PO, H - 2 * PO); const t = new THREE.CanvasTexture(c); t.anisotropy = 8;
  mat = new THREE.MeshStandardMaterial({ roughness: 0.82, metalness: 0.05, alphaMap: t, alphaTest: 0.02, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -16, vertexColors: true, userData: { spaj: 1 } }); // spaj: štvorce kreslí src/baliky.js naraz, poradie nálepiek na jednej doske ostáva
  mat.onBeforeCompile = (q) => { q.fragmentShader = q.fragmentShader.replace('#include <alphamap_fragment>', '#include <alphamap_fragment>\ndiffuseColor.a = min(1.0, diffuseColor.a * 1.5);'); }; return mat; // malé číslice z diaľky nezosivejú
}
export class Cisla {
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; }
  /** text v rovine: stred o, u = vpravo pre diváka, výška h, farba, najväčšia šírka */
  text(s, o, u, h, col, sir = 9) {
    s = [...String(s)].filter((z) => ZN.includes(z)); let w = h * 0.6; if (w * s.length > sir) { h *= sir / (w * s.length); w = sir / s.length; } const nx = -u[1], nz = u[0], k = new THREE.Color(col);
    s.forEach((z, j) => { const i = ZN.indexOf(z), a = (j - s.length / 2) * w, b = a + w, U = (i % N) / N, V = 1 - Math.floor(i / N) / RD, P = [[a, -h / 2, U, V - 1 / RD], [b, -h / 2, U + 1 / N, V - 1 / RD], [b, h / 2, U + 1 / N, V], [a, h / 2, U, V]]; for (const q of [0, 1, 2, 0, 2, 3]) { const [x, y, uu, vv] = P[q]; this.p.push(o[0] + u[0] * x, o[1] + y, o[2] + u[1] * x); this.n.push(nx, 0, nz); this.c.push(k.r, k.g, k.b); this.u.push(uu, vv); } });
  }
  /** farebný mnohouholník v rovine dosky; body odporu hodinových ručičiek z pohľadu diváka, u = vpravo pre diváka */
  plocha(P, u, col) { const k = new THREE.Color(col), U = (PLNA % N + 0.5) / N, V = 1 - (Math.floor(PLNA / N) + 0.5) / RD; for (let i = 2; i < P.length; i++) for (const q of [P[0], P[i - 1], P[i]]) { this.p.push(...q); this.n.push(-u[1], 0, u[0]); this.c.push(k.r, k.g, k.b); this.u.push(U, V); } }
  /** farebný obdĺžnik w × v so stredom o, s hladkým okrajom */
  obd(o, u, w, v, col) { const k = new THREE.Color(col), a = w / 2 * 64 / (64 - 2 * PO), h = v / 2 * 96 / (96 - 2 * PO), U = OBD % N / N, V = 1 - Math.floor(OBD / N) / RD; for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) { this.p.push(o[0] + u[0] * a * x, o[1] + h * y, o[2] + u[1] * a * x); this.n.push(-u[1], 0, u[0]); this.c.push(k.r, k.g, k.b); this.u.push(U + (x + 1) / 2 / N, V - (1 - y) / 2 / RD); } }
  get empty() { return !this.p.length; }
  build() { const g = new THREE.BufferGeometry(); for (const [k, v, n] of [['position', this.p, 3], ['normal', this.n, 3], ['color', this.c, 3], ['uv', this.u, 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(v, n)); return g; }
}

const B = 0xf1f1ec, K = 0x16181a, S = 0x8d9296, C = 0xc4261d, Z = 0xf2c200;
/** voľné miesto vedľa koľaje: najprv vpravo, potom vľavo; null = nikde. V tesnom medzikoľají stačí byť mimo prejazdného profilu. */
export function miesto(world, x, z, fx, fz, od = 2.45, naCeste = false) {
  const zle = (X, Y) => (!naCeste && world.cestaMapa && world.cestaMapa(X, Y, 0.3, 2.5) === true) || (world.domMapa && world.domMapa(X, Y, 0.2) === true) || (world.haly && world.haly(X, Y).some((h) => odBudovy(h, X, Y) < 0.2));
  const uz = world.net.around && world.net.around(x, z, 3).some((s) => world.net.edges[s[0]].rz < 1435 && world.net.edges[s[0]].rz > 0);
  for (const [o, m] of [[od, od - 0.2], [2.25, 2.0], [2.05, 1.95], ...(uz ? [[1.8, 1.7]] : [])]) for (const s of [1, -1]) { const X = x - fz * o * s, Y = z + fx * o * s; if (world.net.near(X, Y, 5) < m) continue; const bl = world.blocked(X, Y, 4); if ((bl && bl(X, Y, 0.2)) || zle(X, Y)) continue; return [X, Y]; } return null;
}
/** stojí už tu rovnaká značka (druh, hodnota, smer) v tom istom páse popri koľaji? Potom platí jedna pre obe koľaje */
const rovnaka = (q, z, m) => { const w = q[3], x = q[0] - m[0], y = q[1] - m[1]; return w !== z && w.t === z.t && w.v === z.v && w.fx * z.fx + w.fz * z.fz > 0.7 && x * x + y * y < 196 && Math.abs(x * z.fz - y * z.fx) < 2.2; };
/** miesto, kde značka nestojí v návestidle, stožiari ani v inej značke; keď treba, posunie sa po trati o pár metrov. Štvrté číslo 1 = netreba ju, rovnaká už stojí vedľa */
export function volneMiesto(world, z, od) {
  if (!world.navPri) return [miesto(world, z.x, z.z, z.fx, z.fz, od), z.x, z.z]; const G = world.znG;
  // znG: štvorčeky 4 m, položka [x, z, popis, značka]; pri prestavbe štvorca sa tá istá značka len presunie
  const okolo = (x, y, r) => { const o = [], a = Math.floor(x / 4), b = Math.floor(y / 4); for (let i = -r; i <= r; i++) for (let j = -r; j <= r; j++) { const l = G.get((a + i) + ',' + (b + j)); if (l) o.push(...l); } return o; }, prec = () => { const L = G.get(z.znk), i = L ? L.findIndex((q) => q[3] === z) : -1; if (i >= 0) { L.splice(i, 1); if (!L.length) G.delete(z.znk); /* prázdny štvorček nesmie ostať, číta ho world.js */ } z.znk = undefined; };
  for (const [d, nc] of [...[0, -2.5, 2.5, -5, 5, -8, 8, -12, 12].map((d) => [d]), ...(z.t === 'km' ? [] : [0, -2.5, 2.5, -5, 5, -8, 8].map((d) => [d, true]))]) { const x = z.x + z.fx * d, y = z.z + z.fz * d, m = miesto(world, x, y, z.fx, z.fz, od, nc); if (!m) continue; const pri = okolo(m[0], m[1], 4); if (pri.some((q) => rovnaka(q, z, m))) { prec(); return [null, x, y, 1]; }
    if (world.net.near(x, y, 3) > 0.6 || world.navPri(m[0], m[1], 1.3).length || (world.stlpy || []).some((q) => Math.abs(q.x - m[0]) < 0.8 && Math.abs(q.z - m[1]) < 0.8) || pri.some((q) => q[3] !== z && Math.hypot(q[0] - m[0], q[1] - m[1]) < 1.1)) continue;
    prec(); const k = z.znk = Math.floor(m[0] / 4) + ',' + Math.floor(m[1] / 4); if (!G.has(k)) G.set(k, []); G.get(k).push([m[0], m[1], z.t + z.v + ',' + Math.round(z.x) + ',' + Math.round(z.z), z]); return [m, x, y]; }
  prec(); return [null];
}
/** Námedzník, Ž 1 návesť 53: biely vodorovný trámec s čiernymi pásmi na koncoch a šikmým ukončením, leží naprieč medzi zbiehajúcimi sa koľajami */
function namedznik(b, z, world, ox, oz) {
  const s = z.v || 1, o = 1.8 * s, x = z.x - z.fz * o, q = z.z + z.fx * o; if (world.blocked) { const bl = world.blocked(x, q, 3); if (bl && bl(x, q, 0.1)) return; }
  const X = x - ox, Q = q - oz, y = z.y - 0.24, ry = Math.atan2(-z.fx, -z.fz), P = (a, h, l) => [X - z.fz * a - z.fx * l, y + h, Q + z.fx * a - z.fz * l];
  b.box(X, y + 0.1, Q, 0.6, 0.16, 0.16, B, ry); for (const k of [1, -1]) { b.box(...P(0.37 * k, 0.1, 0), 0.14, 0.17, 0.17, K, ry); const A = (h, l) => P(0.44 * k, h, l), C = (l) => P(0.6 * k, 0.02, l), t = [A(0.18, 0.08), A(0.18, -0.08), C(-0.08), C(0.08)]; if (k > 0) b.quad(t[0], t[3], t[2], t[1], B); else b.quad(t[0], t[1], t[2], t[3], B); for (const l of [0.08, -0.08]) { const u = [A(0.18, l), A(0.02, l), C(l)]; b.tri(...(k * l > 0 ? u : [u[0], u[2], u[1]]), B); } }
}
const CELO = 0.0155; // predná strana dosky hrubej 3 cm
/** z = { t: druh, v: hodnota, x, z, y, fx, fz } (f = smer jazdy, pre ktorý značka platí) */
export function znacka(b, T, z, world, ox, oz) {
  if (z.t === 'a') return namedznik(b, z, world, ox, oz); const km = z.t === 'km', [m] = volneMiesto(world, z, z.t === 's' ? 2.75 : 2.45); if (!m) return;
  if (world.obj && world.obj('znacka', m[0], m[1], z.y - 0.6, 0.6, 3.2, { zt: z.t, v: z.v })) return;
  const X = m[0] - ox, Q = m[1] - oz, y = z.y, u = [-z.fz, z.fx], ry = Math.atan2(-z.fx, -z.fz), pt = (a, h, o) => [X + u[0] * a - z.fx * (o + 0.05), y + h, Q + u[1] * a - z.fz * (o + 0.05)], tyc = (h, r = 0.035, c = S) => b.rod([X, y + GROUND_Y - (world.net && world.net.naMoste && world.net.naMoste(m[0], m[1], y) ? 0.2 : 1.8), Q], [X, y + h, Q], r, c, 6);
  const tab = (h, w, v, c) => (km ? b.box(X, y + h, Q, w, v, 0.075, c, ry) : b.box(...pt(0, h, 0), w, v, 0.03, c, ry)), cis = (s, h, v, c, sir) => T.text(s, pt(0, h, CELO), u, v, c, sir), obd = (h, w, v, c) => T.obd(pt(0, h, CELO), u, w, v, c), pl = (P, c) => T.plocha(P.map(([a, h]) => pt(a, h, CELO)), u, c);
  if (km) { const k = Math.floor(z.v / 1000), hm = Math.round(z.v % 1000 / 100), cel = hm === 0; tyc(cel ? 1.0 : 0.75); const h = cel ? 1.15 : 0.9, w = Math.max(0.3, String(k).length * 0.15 + 0.08); tab(h, w, 0.52, B); for (const s of [1, -1]) { const o = 0.042 * s, U = [u[0] * s, u[1] * s], c = [X - z.fx * o, 0, Q - z.fz * o]; T.text(k, [c[0], y + h + 0.12, c[2]], U, 0.24, K, w - 0.05); T.text(hm, [c[0], y + h - 0.13, c[2]], U, 0.2, K); } return; }
  if (z.t[0] === 'e') { // návesti pre elektrickú prevádzku: modrý štvorec na rohu, biely okraj a znak
    tyc(2.75, 0.04); const h = 2.75, st = (r, c) => pl([[-r, h], [0, h - r], [r, h], [0, h + r]], c), pas = (a0, h0, a1, h1) => pl([[a0, h + h0], [a1, h + h0], [a1, h + h1], [a0, h + h1]], B), M = 0x1546a0; b.quad(pt(-0.56, h, CELO), pt(0, h - 0.56, CELO), pt(0.56, h, CELO), pt(0, h + 0.56, CELO), B); st(0.5, M); b.quad(pt(0, h + 0.56, 0), pt(0.56, h, 0), pt(0, h - 0.56, 0), pt(-0.56, h, 0), S);
    if (z.t === 'e1') { pas(-0.22, -0.14, -0.13, 0.17); pas(0.13, -0.14, 0.22, 0.17); pas(-0.22, -0.19, -0.05, -0.1); pas(0.05, -0.19, 0.22, -0.1); } else if (z.t === 'e2') { pas(-0.22, -0.14, -0.13, 0.17); pas(0.13, -0.14, 0.22, 0.17); pas(-0.22, -0.19, 0.22, -0.1); }
    else if (z.t === 'ep') { pas(-0.3, 0.04, -0.02, 0.14); pas(0.02, -0.14, 0.3, -0.04); } else if (z.t === 'e4') pas(-0.3, -0.05, 0.3, 0.05); else if (z.t === 'e5') pas(-0.05, -0.3, 0.05, 0.3); else { st(0.34, B); st(0.25, M); st(0.13, B); } return;
  }
  if (z.t === 'v') { tyc(2.35); tab(2.1, 0.5, 0.62, K); obd(2.1, 0.44, 0.56, B); cis(z.v, 2.1, 0.36, K, 0.4); return; }
  if (z.t === 'w') { tyc(1.95); const tr = (r) => [[0, 2.1 - r], [r, 2.1 + r * 0.62], [-r, 2.1 + r * 0.62]]; b.tri(...tr(0.52).map(([a, h]) => pt(a, h, CELO)), K); pl(tr(0.44), Z); b.tri(pt(0.52, 2.42, 0.0), pt(0, 1.58, 0.0), pt(-0.52, 2.42, 0.0), S); T.text(z.v / 10, pt(0, 2.19, CELO), u, 0.36, K, 0.46); return; } // rýchlosť v desiatkach km/h (Ž 1, čl. 164)
  if (z.t === 'u') { const n = z.v % 10, vod = z.v > 9; tyc(2.5, 0.04); tab(1.75, 0.5, 1.5, B); for (let i = 0; i < n; i++) { const h = 1.75 + (i - (n - 1) / 2) * 0.33, d = vod ? 0 : 0.11; pl([[-0.24, h - 0.055 - d], [0.24, h - 0.055 + d], [0.24, h + 0.055 + d], [-0.24, h + 0.055 - d]], K); } return; } // vzdialenostné upozorňovadlo pred predzvesťou
  if (z.t === 'n') { tyc(1.75); tab(1.75, 0.78, 0.54, B); obd(1.75, 0.64, 0.4, K); obd(1.75, 0.53, 0.29, B); return; } // Koniec nástupišťa, len učebnica a zoznam modelov: v staniciach nie je doložená
  if (z.t === 'o') { b.rod([X, y + GROUND_Y - 0.1, Q], [X, y + 0.85, Q], 0.085, B, 10).rod([X, y + 0.85, Q], [X, y + 1.12, Q], 0.1, 0x1d5fb4, 10).rod([X, y + 1.12, Q], [X, y + 1.15, Q], 0.07, 0x1d5fb4, 10); return; } // označník, Ž 1 návesť 90: biely stĺpik s modrou hlavicou
  if (z.t === 'k') { for (let i = 0; i < 6; i++) b.rod([X, y + GROUND_Y + i * 0.42, Q], [X, y + GROUND_Y + (i + 1) * 0.42, Q], 0.075, i % 2 ? B : C, 8); return; }
  if (z.t === 'z') { tyc(1.75); tab(1.75, 1.5, 0.46, K); obd(1.75, 1.44, 0.4, B); for (const a of [-0.42, 0, 0.42]) pl([[a - 0.17, 1.55], [a - 0.03, 1.55], [a + 0.17, 1.95], [a + 0.03, 1.95]], K); return; }
  if (z.t === 's') { tyc(1.5, 0.05, B); const a = Math.max(-0.5, Math.min(0.5, z.v / 24)); for (const s of [1, -1]) { const n = a * s, L = 0.62, c = Math.cos(n) * L, h = Math.sin(n) * L, o = 0.055 * s, P = (d, e) => [X + u[0] * d * s - z.fx * o, y + 1.35 + e, Q + u[1] * d * s - z.fz * o]; b.quad(P(0, -0.13), P(c, h - 0.13), P(c, h + 0.13), P(0, 0.13), B); b.quad(P(0, 0.13), P(c, h + 0.13), P(c, h - 0.13), P(0, -0.13), S); T.text(Math.abs(z.v), [X + u[0] * 0.3 * s - z.fx * (o + 0.012 * s), y + 1.35 + h * 0.48, Q + u[1] * 0.3 * s - z.fz * (o + 0.012 * s)], [u[0] * s, u[1] * s], 0.19, K); } }
}

/** kryté miesto na nástupišti pre ľudí v daždi: riadok i, stred naprieč, polovica šírky a dĺžky */
export const kryte = (p, i, o, h, l) => { const K = p.kryte || (p.kryte = new Map()); K.set(i, { i, o, h: Math.max(0.1, h), l }); };
/** číslo nástupišťa (raz), prístrešok alebo strecha; i = riadok, M = { mx, mz, Y, W, a: os naprieč, L: dĺžka poľa } */
export function vybava(b, T, p, i, M) {
  const n = p.rows.length, { mx, mz, Y, W, a } = M, t = [-a[1], a[0]], ry = Math.atan2(-a[1], a[0]), at = (o, s, h) => [mx + a[0] * o + t[0] * s, Y + h, mz + a[1] * o + t[1] * s];
  if (p.k === 1 && i === Math.floor(n / 2) && W > 1.9 && M.je('pristresok', 2.1, 2.8)) { const g = 0x5b6a70, D = Math.min(1.5, W - 1.0), z0 = M.vol * (W / 2 - D / 2 - 0.12); kryte(p, i, z0, D / 2 - 0.25, 1.6); for (const s of [-1.9, 1.9]) for (const o of [-D / 2, D / 2]) b.rod(at(z0 + o, s, 0), at(z0 + o, s, 2.35), 0.04, g); b.box(...at(z0, 0, 2.42), D + 0.35, 0.08, 4.2, 0x3e4a50, ry).box(...at(z0 + (M.vol || 1) * D / 2, 0, 1.25), 0.03, 1.8, 3.8, 0x9fb4bb, ry).box(...at(z0 + (M.vol || 1) * (D / 2 - 0.3), 0, 0.45), 0.4, 0.05, 3.0, 0x8a5a2c, ry); for (const s of [-1.9, 1.9]) b.box(...at(z0, s, 1.25), D, 1.8, 0.03, 0x9fb4bb, ry); }
  const str = p.k === 2 && i > n * 0.25 && i < n * 0.75 && W > 2 && M.je('strecha', M.L / 2, 4.2); if (str) { const w = W - 0.5; kryte(p, i, 0, w / 2 - 0.2, M.L / 2); b.box(...at(0, 0, 3.75), w, 0.12, M.L + 0.05, 0x6d7478, ry).box(...at(0, 0, 3.62), 0.24, 0.16, M.L + 0.05, 0x4c5358, ry); for (const s of [-1, 1]) b.box(...at(s * w / 2, 0, 3.7), 0.05, 0.3, M.L + 0.05, 0x4c5358, ry); if (i % 2) b.rod(at(0, 0, 0), at(0, 0, 3.7), 0.1, 0x4c5358, 8); }
  if (p.n && i === Math.max(1, Math.min(n - 1, (n >> 1) + (p.k === 1 ? 2 : 0)))) { const v = 0.52, w = Math.max(0.5, p.n.length * 0.26 + 0.16); if (str) for (const s of [-1, 1]) b.rod(at(s * w * 0.35, 0, 3.2), at(s * w * 0.35, 0, 3.7), 0.015, 0x4c5358); else b.rod(at(0, 0, 0), at(0, 0, 2.8), 0.035, 0x5b6a70); b.box(...at(0, 0, 3.0), w, v, 0.07, 0x12408f, ry); for (const s of [1, -1]) T.text(p.n, at(0, 0.045 * s, 3.0), [-a[0] * s, -a[1] * s], 0.36, 0xffffff, w - 0.1); } // číslo raz na nástupište, pod strechou visí, inak na stĺpiku
}
