// Vymodeluje telá zvierat (src/modely/zvierata/siete.js): svaly a kosti ako zaoblené valce spojí do jednej hladkej kože a zjednoduší ju na tri úrovne podrobnosti.
// Miery sú v metroch podľa skutočných zvierat. f = dopredu, y = hore, x = od osi (párové časti sú zrkadlené). Potrebuje: npm i --no-save meshoptimizer
// Použitie: node tools/zvierata.mjs
import fs from 'node:fs';
import { MeshoptSimplifier as S } from 'meshoptimizer';

// časť: [druh kosti, materiál, body [x, y, f, polomer]…, zploštenie x, mäkkosť spoja]; kosť: T trup, P/Z noha predná/zadná horná, p/z dolná, K krk, H hlava, C chvost, U ucho
// materiál: 0 srsť, 1 kopyto, 2 ňufák, 3 oko, 4 roh, 5 vemeno, 6 vnútro ucha, 7 strapec chvosta
export const TELA = {
  krava: { h: 0.0125, K: { P: [0.9, 0.55, 0.42, 0.53], Z: [1.08, -0.6, 0.5, -0.75], K: [1.14, 0.7], H: [1.36, 1.1], C: [1.36, -0.86], U: [1.42, 1.1] }, lod: [2600, 620, 150], oko: [0.098, 1.345, 1.25, 0.021], casti: [
    ['T', 0, [[0, 1.02, 0.5, 0.35], [0, 0.97, -0.02, 0.415], [0, 1.07, -0.52, 0.32]], 0.8, 0.08], ['T', 0, [[0, 1.12, -0.52, 0.27], [0, 1.16, -0.76, 0.2]], 0.86, 0.08], ['T', 0, [[0, 1.3, 0.56, 0.09], [0, 1.31, 0.1, 0.075], [0, 1.33, -0.62, 0.075]], 0.9, 0.06],
    ['T', 0, [[0.15, 1.27, -0.42, 0.09], [0.19, 1.27, -0.5, 0.085]], 1, 0.16], ['T', 0, [[0.09, 1.23, -0.8, 0.075]], 1, 0.12], ['T', 0, [[0.17, 1.17, 0.5, 0.17], [0.2, 0.82, 0.58, 0.115]], 0.85, 0.07], ['T', 0, [[0, 0.8, 0.7, 0.17], [0, 0.72, 0.5, 0.13]], 0.7, 0.08],
    ['Z', 0, [[0.15, 1.08, -0.62, 0.235], [0.165, 0.8, -0.6, 0.16]], 0.74, 0.08], ['T', 5, [[0.045, 0.61, -0.4, 0.105], [0.045, 0.64, -0.5, 0.095]], 1, 0.05], ['T', 5, [[0.07, 0.5, -0.36, 0.022], [0.07, 0.475, -0.36, 0.015]], 1, 0.02], ['T', 5, [[0.06, 0.5, -0.48, 0.022], [0.06, 0.48, -0.48, 0.015]], 1, 0.02],
    ['P', 0, [[0.185, 0.84, 0.51, 0.105], [0.165, 0.46, 0.535, 0.058]], 0.85, 0.05], ['p', 0, [[0.165, 0.43, 0.54, 0.06], [0.165, 0.36, 0.53, 0.045], [0.165, 0.15, 0.525, 0.04], [0.165, 0.12, 0.525, 0.046], [0.165, 0.07, 0.555, 0.042]], 0.95, 0.025], ['p', 1, [[0.187, 0.032, 0.565, 0.035], [0.187, 0.026, 0.6, 0.026]], 0.75, 0.01], ['p', 1, [[0.143, 0.032, 0.565, 0.035], [0.143, 0.026, 0.6, 0.026]], 0.75, 0.01],
    ['Z', 0, [[0.175, 0.8, -0.53, 0.14], [0.165, 0.58, -0.7, 0.066]], 0.72, 0.05], ['z', 0, [[0.16, 0.53, -0.755, 0.058], [0.16, 0.4, -0.735, 0.044], [0.16, 0.16, -0.715, 0.04], [0.16, 0.12, -0.71, 0.046], [0.16, 0.07, -0.68, 0.042]], 0.9, 0.025], ['z', 1, [[0.182, 0.032, -0.67, 0.035], [0.182, 0.026, -0.635, 0.026]], 0.75, 0.01], ['z', 1, [[0.138, 0.032, -0.67, 0.035], [0.138, 0.026, -0.635, 0.026]], 0.75, 0.01],
    ['K', 0, [[0, 1.1, 0.62, 0.29], [0, 1.2, 0.88, 0.205], [0, 1.31, 1.1, 0.13]], 0.62, 0.09], ['K', 0, [[0, 0.9, 0.72, 0.09], [0, 1.02, 0.92, 0.06], [0, 1.16, 1.1, 0.04]], 0.35, 0.06],
    ['H', 0, [[0, 1.395, 1.16, 0.1], [0, 1.335, 1.27, 0.098], [0, 1.2, 1.46, 0.066]], 0.95, 0.03], ['H', 0, [[0, 1.27, 1.15, 0.085], [0, 1.16, 1.4, 0.05]], 0.75, 0.04], ['H', 0, [[0, 1.185, 1.475, 0.062], [0, 1.15, 1.49, 0.056]], 1.1, 0.03], ['H', 2, [[0, 1.17, 1.522, 0.043], [0, 1.15, 1.522, 0.04]], 1.25, 0.025], ['H', 0, [[0.07, 1.375, 1.225, 0.035]], 1, 0.03],
    ['U', 0, [[0.105, 1.425, 1.12, 0.024], [0.18, 1.42, 1.1, 0.045], [0.25, 1.4, 1.085, 0.02]], 1, 0.02, 0.45], ['H', 4, [[0.07, 1.47, 1.14, 0.027], [0.13, 1.515, 1.16, 0.021], [0.165, 1.575, 1.2, 0.01]], 1, 0.008],
    ['C', 0, [[0, 1.355, -0.84, 0.04], [0, 1.25, -0.935, 0.027], [0, 0.95, -0.95, 0.02], [0, 0.66, -0.935, 0.018]], 1, 0.02], ['C', 7, [[0, 0.64, -0.935, 0.03], [0, 0.5, -0.93, 0.045], [0, 0.4, -0.93, 0.018]], 1, 0.015]] },
  srnka: { h: 0.0068, K: { P: [0.5, 0.235, 0.225, 0.23], Z: [0.58, -0.3, 0.29, -0.425], K: [0.62, 0.26], H: [0.915, 0.42], C: [0.64, -0.44], U: [0.97, 0.425] }, lod: [2400, 560, 140], oko: [0.0385, 0.935, 0.496, 0.0135], casti: [
    ['T', 0, [[0, 0.55, 0.22, 0.142], [0, 0.55, -0.05, 0.15], [0, 0.592, -0.27, 0.138]], 0.72, 0.04], ['T', 0, [[0, 0.605, -0.25, 0.132], [0, 0.6, -0.37, 0.108]], 0.82, 0.04], ['T', 0, [[0.055, 0.6, 0.21, 0.075], [0.07, 0.44, 0.25, 0.05]], 0.8, 0.04], ['T', 0, [[0, 0.52, 0.31, 0.075]], 0.7, 0.04],
    ['Z', 0, [[0.05, 0.595, -0.3, 0.12], [0.066, 0.47, -0.3, 0.09]], 0.68, 0.05], ['P', 0, [[0.07, 0.46, 0.215, 0.044], [0.062, 0.26, 0.23, 0.0225]], 0.85, 0.025], ['p', 0, [[0.062, 0.235, 0.232, 0.0235], [0.062, 0.2, 0.228, 0.0175], [0.062, 0.085, 0.218, 0.0155], [0.062, 0.066, 0.217, 0.0185], [0.062, 0.035, 0.232, 0.0155]], 0.9, 0.01], ['p', 1, [[0.07, 0.016, 0.237, 0.015], [0.069, 0.012, 0.258, 0.0095]], 0.7, 0.006], ['p', 1, [[0.054, 0.016, 0.237, 0.015], [0.055, 0.012, 0.258, 0.0095]], 0.7, 0.006],
    ['Z', 0, [[0.068, 0.46, -0.285, 0.066], [0.062, 0.33, -0.395, 0.028]], 0.7, 0.025], ['z', 0, [[0.062, 0.3, -0.428, 0.024], [0.062, 0.24, -0.418, 0.0185], [0.062, 0.085, -0.4, 0.016], [0.062, 0.066, -0.398, 0.0185], [0.062, 0.035, -0.385, 0.0155]], 0.9, 0.01], ['z', 1, [[0.07, 0.016, -0.38, 0.015], [0.069, 0.012, -0.36, 0.0095]], 0.7, 0.006], ['z', 1, [[0.054, 0.016, -0.38, 0.015], [0.055, 0.012, -0.36, 0.0095]], 0.7, 0.006],
    ['K', 0, [[0, 0.62, 0.23, 0.115], [0, 0.74, 0.33, 0.08], [0, 0.89, 0.412, 0.055]], 0.74, 0.045], ['H', 0, [[0, 0.94, 0.44, 0.053], [0, 0.93, 0.495, 0.046], [0, 0.89, 0.585, 0.03], [0, 0.878, 0.618, 0.026]], 0.86, 0.015], ['H', 0, [[0, 0.905, 0.45, 0.045], [0, 0.868, 0.58, 0.022]], 0.8, 0.02], ['H', 2, [[0, 0.88, 0.635, 0.0215]], 1.05, 0.006],
    ['U', 6, [[0.036, 0.97, 0.425, 0.015], [0.072, 1.025, 0.41, 0.034], [0.1, 1.075, 0.398, 0.027], [0.118, 1.115, 0.392, 0.007]], 1, 0.008, 0.42], ['H', 4, [[0.021, 0.985, 0.455, 0.011], [0.034, 1.06, 0.45, 0.0085], [0.044, 1.125, 0.465, 0.0075], [0.046, 1.19, 0.455, 0.0035]], 1, 0.004], ['H', 4, [[0.041, 1.1, 0.46, 0.0075], [0.046, 1.135, 0.5, 0.0035]], 1, 0.004],
    ['C', 0, [[0, 0.655, -0.455, 0.022], [0, 0.625, -0.482, 0.014]], 1, 0.012]] },
};

/** vzdialenosť od zaobleného kužeľa; vráti [vzdialenosť, poloha 0–1] */
function kuzel(p, a, b, ra, rb) {
  const bx = b[0] - a[0], by = b[1] - a[1], bz = b[2] - a[2], l2 = bx * bx + by * by + bz * bz || 1e-9, rr = ra - rb, a2 = l2 - rr * rr, il = 1 / l2, px = p[0] - a[0], py = p[1] - a[1], pz = p[2] - a[2], y = px * bx + py * by + pz * bz, z = y - l2, qx = px * l2 - bx * y, qy = py * l2 - by * y, qz = pz * l2 - bz * y, x2 = qx * qx + qy * qy + qz * qz, y2 = y * y * l2, z2 = z * z * l2, k = Math.sign(rr) * rr * rr * x2, t = Math.max(0, Math.min(1, y * il));
  if (Math.sign(z) * a2 * z2 > k) return [Math.sqrt(x2 + z2) * il - rb, t]; if (Math.sign(y) * a2 * y2 < k) return [Math.sqrt(x2 + y2) * il - ra, t]; return [(Math.sqrt(x2 * a2 * il) + y * rr) * il - ra, t];
}
/** časť tela: vzdialenosť a poloha pozdĺž nej; sx zužuje do strán, sf (ucho) splošťuje dopredu a dozadu */
function cast(c, x, y, f) {
  const [, , B, sx, , sf = 1] = c, x0 = B[0][0]; let m = 1e9, u = 0; const px = x0 + (x - x0) / sx, F = (k) => k / sf, n = Math.max(1, B.length - 1), s = Math.min(sx, sf, 1);
  for (let i = 0; i < n; i++) { const a = B[i], b = B[Math.min(i + 1, B.length - 1)], [d, t] = kuzel([px, y, F(f)], [x0 + (a[0] - x0) / sx, a[1], F(a[2])], [x0 + (b[0] - x0) / sx, b[1], F(b[2])], a[3], b[3]); if (d < m) { m = d; u = (i + t) / n; } } return [m * (s < 0.6 ? s * 1.2 : 1), u];
}
function telo(T, x, y, f) { x = Math.abs(x); let d = 1e9; for (const c of T.casti) { const e = cast(c, x, y, f)[0], k = c[4], h = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - h * h * h * k / 6; } return d; }

function koza(T) { // hladká koža: sieť cez body, kde je vzdialenosť nulová
  const h = T.h, B = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9]; for (const c of T.casti) for (const [x, y, f, r] of c[2]) { B[0] = Math.min(B[0], -x - r); B[3] = Math.max(B[3], x + r); B[1] = Math.min(B[1], y - r); B[4] = Math.max(B[4], y + r); B[2] = Math.min(B[2], f - r); B[5] = Math.max(B[5], f + r); }
  const o = [0, 1, 2].map((i) => B[i] - 3 * h), n = [0, 1, 2].map((i) => Math.ceil((B[i + 3] - B[i]) / h) + 7); o[0] = -(n[0] - 1) / 2 * h; const [X, Y, Z] = n, D = new Float32Array(X * Y * Z), I = (i, j, k) => (k * Y + j) * X + i;
  for (let k = 0; k < Z; k++) for (let j = 0; j < Y; j++) for (let i = 0; i <= X >> 1; i++) { const v = telo(T, o[0] + i * h, o[1] + j * h, o[2] + k * h); D[I(i, j, k)] = D[I(X - 1 - i, j, k)] = v; }
  const V = [], id = new Int32Array(X * Y * Z).fill(-1), T3 = [];
  for (let k = 0; k < Z - 1; k++) for (let j = 0; j < Y - 1; j++) for (let i = 0; i < X - 1; i++) { const q = []; let m = 0; for (let c = 0; c < 8; c++) { const v = D[I(i + (c & 1), j + (c >> 1 & 1), k + (c >> 2))]; q.push(v); if (v < 0) m |= 1 << c; } if (!m || m === 255) continue; let s = [0, 0, 0], w = 0; for (const [a, b] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) if (q[a] < 0 !== q[b] < 0) { const t = q[a] / (q[a] - q[b]); s[0] += (a & 1) + ((b & 1) - (a & 1)) * t; s[1] += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; s[2] += (a >> 2) + ((b >> 2) - (a >> 2)) * t; w++; } id[I(i, j, k)] = V.length / 3; V.push(o[0] + (i + s[0] / w) * h, o[1] + (j + s[1] / w) * h, o[2] + (k + s[2] / w) * h); }
  const st = (a, b, c, d, f) => (f ? T3.push(a, b, c, a, c, d) : T3.push(a, c, b, a, d, c));
  for (let k = 1; k < Z - 1; k++) for (let j = 1; j < Y - 1; j++) for (let i = 1; i < X - 1; i++) { const v = D[I(i, j, k)] < 0; if (v !== D[I(i + 1, j, k)] < 0) st(id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], id[I(i, j, k)], id[I(i, j - 1, k)], v); if (v !== D[I(i, j + 1, k)] < 0) st(id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], id[I(i, j, k)], id[I(i, j, k - 1)], v); if (v !== D[I(i, j, k + 1)] < 0) st(id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], id[I(i, j, k)], id[I(i - 1, j, k)], v); }
  return [new Float32Array(V), new Uint32Array(T3)];
}
const norm = (T, x, y, f, e) => { const g = [telo(T, x + e, y, f) - telo(T, x - e, y, f), telo(T, x, y + e, f) - telo(T, x, y - e, f), telo(T, x, y, f + e) - telo(T, x, y, f - e)], l = Math.hypot(...g) || 1; return g.map((v) => v / l); };
/** váhy kostí a materiál bodu podľa najbližších častí */
function vaha(T, x, y, f) {
  const ax = Math.abs(x), W = {}, m = T.h * 1.6; let s = 0, mm = 0, md = 1e9, kt = 0, kw = 0; for (const c of T.casti) { const [d, u] = cast(c, ax, y, f), w = Math.exp(-Math.max(d, -0.02) / m / (/[pzPZK]/.test(c[0]) ? 1.6 : 1)); W[c[0]] = (W[c[0]] || 0) + w; s += w; if (d < md) { md = d; mm = c[1]; } if (c[0] === 'K') { kt += w * Math.min(1, u * 1.6); kw += w; } }
  const g = (k) => (W[k] || 0) / s, z = g('z') + g('Z') > g('p') + g('P'), dol = z ? g('z') : g('p'), hor = z ? g('Z') : g('P'), hl = g('H') + g('U');
  return { noha: (z ? 2 : 0) + (x > 0 ? 1 : 0), U: Math.min(1, dol + hor), L: dol, m: mm, N: Math.min(1, hl + (kw ? kt / kw * g('K') : 0)), H: hl, C: g('C'), E: g('U') };
}
await S.ready; const von = {}, b64 = (a) => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
for (const [meno, T] of Object.entries(TELA)) {
  const [V, I] = koza(T), n = V.length / 3, A = new Float32Array(n * 4); for (let i = 0; i < n; i++) { const [x, y, f] = V.slice(3 * i, 3 * i + 3); A.set([...norm(T, x, y, f, T.h * 0.7), vaha(T, x, y, f).m ? 1 : 0], 4 * i); }
  const L = T.lod.map((c, li) => {
    const vaz = li === 2 ? [0.05, 0.05, 0.05, 0] : [0.25, 0.25, 0.25, li ? 0.15 : 0.5]; let [t, chyba] = S.simplifyWithAttributes(I, V, 3, A, 4, vaz, null, c * 3, 1, []); const M = new Map(), P = [], NN = [], a = [], b = [], ix = []; const hr = [2, 1.7, 1.3][li];
    const bod = (x, y, f, N, w, ao) => { P.push(Math.round(x * 1e4), Math.round(y * 1e4), Math.round(-f * 1e4)); NN.push(Math.round(N[0] * 127), Math.round(N[1] * 127), Math.round(-N[2] * 127), 0); a.push(w.noha, w.U * 255, w.L * 255, w.m); b.push(w.N * 255, w.H * 255, w.C > 0.5 ? 128 + w.C * 127 : w.E * 127, ao * 255); return P.length / 3 - 1; };
    for (const i of t) { if (!M.has(i)) { const [x, y, f] = V.slice(3 * i, 3 * i + 3), N = norm(T, x, y, f, T.h); let o = 0; for (let k = 1; k <= 5; k++) { const d = T.h * 3 * k; o += Math.max(0, d - telo(T, x + N[0] * d, y + N[1] * d, f + N[2] * d)) / d / (k + 1); } M.set(i, bod(x, y, f, N, vaha(T, x, y, f), Math.max(0.25, 1 - o * 0.75))); } ix.push(M.get(i)); }
    for (let i = 0; i < ix.length; i += 3) [ix[i + 1], ix[i + 2]] = [ix[i + 2], ix[i + 1]]; // zrkadlenie f → -z otočí poradie
    if (li < 2) for (const s of [-1, 1]) { const [x, y, f, r] = T.oko, w = vaha(T, 0, T.K.H[0], T.K.H[1] + r * 6), U = li ? 5 : 8, R = li ? 3 : 5, z0 = P.length / 3; for (let j = 0; j <= R; j++) for (let i = 0; i < U; i++) { const q = Math.PI * j / R, e = 2 * Math.PI * i / U, N = [Math.sin(q) * Math.cos(e), Math.cos(q), Math.sin(q) * Math.sin(e)]; bod(s * x + N[0] * r, y + N[1] * r, f + N[2] * r, N, { ...w, N: 1, H: 1, U: 0, L: 0, C: 0, E: 0, m: 3 }, 1); } for (let j = 0; j < R; j++) for (let i = 0; i < U; i++) { const p = z0 + j * U + i, q = z0 + j * U + (i + 1) % U; ix.push(p, p + U, q, q, p + U, q + U); } }
    void hr; console.log(meno, li, 'trojuholníky', ix.length / 3, 'body', P.length / 3, 'chyba', chyba.toFixed(4)); return [new Int16Array(P), new Int8Array(NN), new Uint8Array(a), new Uint8Array(b), new Uint16Array(ix)].map(b64);
  }); von[meno] = { K: T.K, L };
}
fs.writeFileSync(new URL('../src/modely/zvierata/siete.js', import.meta.url), '// Vytvára tools/zvierata.mjs, neupravovať ručne. Pre každé zviera kĺby a tri podrobnosti: body, normály, váhy kostí, trojuholníky.\nexport const SIETE = ' + JSON.stringify(von) + ';\n');
