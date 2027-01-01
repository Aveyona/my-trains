// Tvary stavieb na súkromnom pozemku: domy, veliteľské a vysoké budovy, zaujímavosti, zeleň, billboard, parkovisko. Každý tvar je v metroch okolo stredu, predok je na strane +z.
// Kreslí ich src/depo-tvary.js do jednej spoločnej siete pozemku, preto sú z jednoduchých plôch s farbou.
const BET = 0xaaa79d, OKNO = 0x35464f, SKLO = 0x4f6f80, RAM = 0xf1efe8, KOV = 0x4c5358, DREVO = 0x7a5a3c, KMEN = 0x5e4a38, TMA = 0x2b3033;
/** sedlová strecha pozdĺž osi x so štítmi */
const sedlo = (b, l, w, y, v, p, col, st, x0 = 0, z0 = 0) => {
  const X = l / 2 + p, W = w / 2 + p, d = v * p / (w / 2), t = 0.18, P = (x, a, z) => [x0 + x, a, z0 + z];
  for (const s of [1, -1]) {
    const A = [[-X, y - d, s * W], [X, y - d, s * W], [X, y + v, 0], [-X, y + v, 0]], q = (h, o) => b.quad(...o.map((i) => P(A[i][0], A[i][1] + h, A[i][2])), col); q(t, s > 0 ? [0, 1, 2, 3] : [1, 0, 3, 2]); q(0, s > 0 ? [3, 2, 1, 0] : [2, 3, 0, 1]);
    b.box(x0, y - d + t / 2, z0 + s * W, 2 * X, t + 0.06, 0.12, 0xd8d2c4); const x = s * l / 2; b.tri(P(x, y, w / 2 * s), P(x, y, -w / 2 * s), P(x, y + v, 0), st);
  }
};
/** rad okien na stene: os 'z' = predná a zadná stena, 'x' = bočné; m = stredy, y = výška stredu */
/** slovenská vlajka so znakom; x, y = ľavý horný roh, l = dĺžka. V šablóne sa len zapíše miesto (b.vlajky), hra ju postaví zvlášť a natáča po vetre */
const vlajka = (b, x, y, l) => { (b.vlajky ||= []).push([x, y, l]); };
export const vlajkaTvar = (b, l) => {
  const x = 0, y = 0;
  const h = l * 2 / 3, p = h / 3; [0xf4f4f4, 0x1f4fa0, 0xc62828].forEach((c, i) => b.box(x + l / 2, y - p * (i + 0.5), 0, l, p, 0.05, c)); const X = x + l * 0.32, Y = y - h * 0.5, q = (dy, w, v, d, c) => b.box(X, Y + dy * h, 0, w * h, v * h, d, c);
  q(0.03, 0.46, 0.54, 0.07, 0xf8f8f8); q(-0.27, 0.3, 0.1, 0.07, 0xf8f8f8); q(0.04, 0.4, 0.48, 0.09, 0xc62828); q(-0.23, 0.24, 0.1, 0.09, 0xc62828); q(-0.19, 0.3, 0.12, 0.11, 0x1f4fa0); q(0.06, 0.05, 0.4, 0.13, 0xf8f8f8); q(0.15, 0.18, 0.05, 0.13, 0xf8f8f8); q(0.04, 0.26, 0.05, 0.13, 0xf8f8f8);
};
const okna = (b, os, d, M, Y, w, h, S = [1, -1], sklo = OKNO) => { for (const s of S) for (const y of Y) for (const q of M) { const k = (e, W, H, D, c) => (os === 'z' ? b.box(q, y, s * (d + e), W, H, D, c) : b.box(s * (d + e), y, q, D, H, W, c)); k(0.02, w + 0.22, h + 0.22, 0.08, RAM); k(0.06, w, h, 0.06, sklo); } };
const rad = (n, r, o = 0) => Array.from({ length: n }, (_, i) => o + (i - (n - 1) / 2) * r);
/** ihlan alebo kužeľ s n stranami: y0 až y1, polomery r0 a r1 */
const kuzel = (b, x, z, y0, y1, r0, r1, n, col, col2 = col) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, c = (i + 1) / n * 2 * Math.PI, p = (r, u, y) => [x + Math.cos(u) * r, y, z + Math.sin(u) * r], f = i % 2 ? col : col2; if (r1 > 0.01) b.quad(p(r0, c, y0), p(r0, a, y0), p(r1, a, y1), p(r1, c, y1), f); else b.tri(p(r0, c, y0), p(r0, a, y0), [x, y1, z], f); } };
const doska = (b, x, z, y, r, n, col) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI, c = (i + 1) / n * 2 * Math.PI; b.tri([x + Math.cos(c) * r, y, z + Math.sin(c) * r], [x + Math.cos(a) * r, y, z + Math.sin(a) * r], [x, y, z], col); } };

export const TVARY = {
  domcek(b) {
    b.box(0, -0.4, 0, 12.2, 1.4, 9.2, 0x8b8579).box(0, 1.9, 0, 12, 3.2, 9, 0xe6dcc4); sedlo(b, 12, 9, 3.5, 3.6, 0.6, 0x8c3b2a, 0xe6dcc4); okna(b, 'z', 4.5, [-3.6, 3.6], [1.95], 1.6, 1.35); okna(b, 'x', 6, [-2, 2], [1.95], 1.3, 1.35); okna(b, 'x', 6, [0], [4.9], 1.2, 1.2);
    b.box(0, 1.45, 4.56, 1.1, 2.2, 0.1, 0x5a3b28).box(0, 0.12, 5.4, 2.6, 0.36, 1.8, BET).box(0, 2.95, 5.4, 2.8, 0.14, 1.9, 0x8c3b2a).box(3.2, 6.4, -1, 0.8, 1.9, 0.8, 0x9a5a48); for (const s of [-1, 1]) b.rod([s * 1.2, 0.3, 6.1], [s * 1.2, 2.9, 6.1], 0.07, DREVO, 6);
  },
  chata(b) { b.box(0, -0.4, 0, 8.2, 1.2, 6.2, 0x7d776b); for (let i = 0; i < 9; i++) b.box(0, 0.36 + i * 0.29, 0, 8, 0.27, 6, i % 2 ? 0x8a5f38 : 0x7b5330); sedlo(b, 8, 6, 2.8, 2.6, 0.8, 0x4a4038, 0x8a5f38); okna(b, 'z', 3, [-2.4, 2.4], [1.6], 1.1, 1); okna(b, 'x', 4, [0], [1.6, 3.6], 1, 0.9); b.box(0, 1.25, 3.06, 1, 2, 0.1, 0x3d2c1e).box(0, 0.1, 4, 8, 0.22, 1.8, DREVO).box(-2.4, 5, -0.9, 0.7, 1.6, 0.7, 0x7d776b); },
  garaz(b) { b.box(0, -0.4, 0, 7.1, 1.2, 6.1, BET).box(0, 1.6, 0, 7, 2.8, 6, 0xd5cfbf).box(0, 3.1, 0, 7.4, 0.25, 6.4, 0x5f666a); for (const x of [-1.7, 1.7]) { b.box(x, 1.4, 3.05, 2.8, 2.3, 0.08, 0xe9e6dc); for (let y = 0.7; y < 2.4; y += 0.55) b.box(x, y, 3.1, 2.7, 0.04, 0.03, 0xb5b0a2); } },
  velitel(b) { // veliteľstvo: tri podlažia, vchod so stĺpmi, stožiar s vlajkou a anténami
    b.box(0, -0.5, 0, 24.3, 1.8, 12.3, 0x7d776b).box(0, 5.2, 0, 24, 9.8, 12, 0xcfc4a4); for (const y of [3.75, 6.95]) b.box(0, y, 0, 24.16, 0.22, 12.16, 0xb3a681); b.box(0, 10.3, 0, 24.7, 0.5, 12.7, 0xb3a681).box(0, 10.75, 0, 23, 0.5, 11, 0x6b6f70);
    okna(b, 'z', 6, rad(8, 2.8).filter((x) => Math.abs(x) > 1.5), [2.1], 1.5, 1.6); okna(b, 'z', 6, rad(8, 2.8), [5.35, 8.55], 1.5, 1.7); okna(b, 'x', 12, rad(3, 3.4), [2.1, 5.35, 8.55], 1.5, 1.6);
    b.box(0, 1.65, 6.08, 2.4, 2.7, 0.12, 0x4a3524).box(0, 3.35, 7.2, 6, 0.4, 2.6, 0xb3a681).box(0, 0.15, 7.4, 6.6, 0.5, 3.2, BET); for (const x of [-2.6, -0.95, 0.95, 2.6].filter((x) => Math.abs(x) > 1)) b.rod([x, 0.3, 8.1], [x, 3.2, 8.1], 0.2, 0xe6dfca, 10);
    b.rod([-9, 10.9, 0], [-9, 17.5, 0], 0.09, 0xd5d8d6, 6); vlajka(b, -8.9, 17.3, 2.6); for (const x of [6, 7.4, 8.8]) b.rod([x, 10.9, -2], [x, 14.5 + (x % 2), -2], 0.05, KOV, 5); b.rod([3, 11, 1], [3, 12.2, 1], 0.12, KOV, 6); kuzel(b, 3, 1, 12.1, 12.8, 0.2, 1.1, 12, 0xe2e2dc);
  },
  veza(b) { // riadiaca veža
    b.box(0, -0.5, 0, 9.2, 1.8, 9.2, 0x7d776b).box(0, 1.9, 0, 9, 3.4, 9, 0xd9d2bf).box(0, 3.75, 0, 9.4, 0.3, 9.4, 0x6b6f70).box(0, 8.6, 0, 5, 9.8, 5, 0xe6e2d6); for (const y of [6, 8.6, 11.2]) okna(b, 'z', 2.5, [0], [y], 1.2, 1.4); okna(b, 'z', 4.5, [-2.8, 2.8], [2.1], 1.6, 1.3); okna(b, 'x', 4.5, [-2.2, 2.2], [2.1], 1.6, 1.3); b.box(0, 1.35, 4.56, 1.4, 2.3, 0.1, 0x2f5d8a);
    b.box(0, 13.6, 0, 8.2, 0.4, 8.2, 0x6b6f70); kuzel(b, 0, 0, 13.8, 14.7, 4.4, 4.7, 8, 0xc9452f); kuzel(b, 0, 0, 14.7, 16.9, 4.7, 5.2, 8, SKLO, 0x5c8092); for (let i = 0; i < 8; i++) { const a = i / 8 * 2 * Math.PI; b.rod([Math.cos(a) * 4.72, 14.7, Math.sin(a) * 4.72], [Math.cos(a) * 5.24, 16.95, Math.sin(a) * 5.24], 0.09, RAM, 5); }
    kuzel(b, 0, 0, 16.9, 17.4, 5.5, 5.5, 8, 0xd9d2bf); doska(b, 0, 0, 17.4, 5.5, 8, 0x6b6f70); b.rod([0, 17.4, 0], [0, 21.5, 0], 0.1, 0xc9452f, 6).box(0, 18.3, 0, 2.6, 0.24, 0.3, KOV);
  },
  admin(b) { // administratívna budova, šesť podlaží s pásmi okien
    b.box(0, -0.5, 0, 24.3, 1.8, 14.3, 0x6b6f70).box(0, 10.7, 0, 24, 20.8, 14, 0xdcdad2); for (let i = 0; i < 6; i++) { const y = 2.2 + i * 3.4; b.box(0, y, 0, 24.12, 1.9, 14.12, i ? SKLO : 0x3f5866); for (const x of rad(9, 2.95)) b.box(x, y, 0, 0.24, 1.94, 14.24, 0xdcdad2); for (const z of rad(5, 3.4)) b.box(0, y, z, 24.24, 1.94, 0.24, 0xdcdad2); }
    b.box(0, 21.3, 0, 24.5, 0.5, 14.5, 0x9a9a94).box(-5, 22.4, -1, 7, 1.9, 5, 0xb8b6ae).box(0, 3.5, 8.3, 7, 0.3, 3, 0x2f5d8a).box(0, 1.7, 7.12, 4, 3, 0.16, 0x7fa3b5); for (const x of [-3.2, 3.2]) b.rod([x, 0.2, 9.5], [x, 3.4, 9.5], 0.13, KOV, 8);
  },
  vyskova(b) { // výšková budova, dvanásť podlaží
    b.box(0, -0.5, 0, 22.3, 1.8, 18.3, 0x6b6f70).box(0, 2.4, 0, 22, 4.4, 18, 0x8d9297).box(0, 2.3, 0, 22.14, 2.8, 18.14, 0x3f5866).box(0, 4.8, 0, 22.6, 0.5, 18.6, 0xdcdad2).box(0, 23, 0, 18, 36.4, 14, 0x3b5a6c); for (let i = 0; i < 12; i++) b.box(0, 5.4 + i * 3.05, 0, 18.3, 0.62, 14.3, 0xe3e4e0); for (const x of rad(6, 3)) b.box(x, 23, 0, 0.2, 36.3, 14.36, 0xc5c9c8); for (const z of rad(4, 3.5)) b.box(0, 23, z, 18.36, 36.3, 0.2, 0xc5c9c8);
    b.box(0, 41.3, 0, 18.5, 0.6, 14.5, 0xe3e4e0).box(0, 42.6, 0, 9, 2.2, 7, 0x9aa5a8).rod([3, 43.6, 0], [3, 50, 0], 0.12, 0xc9452f, 6).box(0, 1.7, 9.12, 5, 3, 0.16, 0x9fc3d3).box(0, 3.9, 10.4, 8, 0.3, 3, 0xe3e4e0);
  },
  rozhladna(b) { // drevená rozhľadňa
    const H = 18; b.box(0, -0.4, 0, 7, 1, 7, BET); for (const s of [1, -1]) for (const q of [1, -1]) b.rod([s * 3, 0, q * 3], [s * 2, H, q * 2], 0.2, DREVO, 7); for (let i = 0; i < 6; i++) { const y = i * 3, r = 3 - i / 6, t = 3 - (i + 1) / 6; for (let k = 0; k < 4; k++) { const [a, c] = [[1, 1], [1, -1], [-1, -1], [-1, 1], [1, 1]].slice(k, k + 2); b.rod([a[0] * r, y, a[1] * r], [c[0] * t, y + 3, c[1] * t], 0.09, 0x8f6e4c, 5).rod([a[0] * t, y + 3, a[1] * t], [c[0] * t, y + 3, c[1] * t], 0.1, 0x8f6e4c, 5); } b.box(0, y + 3, 0, 2 * t - 1, 0.12, 2 * t - 1, 0x9b7b57).rod([-1.4 + (i % 2) * 2.8, y, 0], [1.4 - (i % 2) * 2.8, y + 3, 0], 0.22, 0x9b7b57, 5); }
    b.box(0, H, 0, 5.8, 0.25, 5.8, 0x9b7b57); for (const s of [1, -1]) b.box(0, H + 0.65, s * 2.85, 5.8, 1, 0.1, 0x8f6e4c).box(s * 2.85, H + 0.65, 0, 0.1, 1, 5.8, 0x8f6e4c); for (const s of [1, -1]) for (const q of [1, -1]) b.rod([s * 2.6, H, q * 2.6], [s * 2.6, H + 2.6, q * 2.6], 0.12, DREVO, 6); kuzel(b, 0, 0, H + 2.6, H + 5, 4.6, 0, 4, 0x5a3a34);
  },
  vodojem(b) { b.box(0, -0.4, 0, 7, 1.2, 7, BET); kuzel(b, 0, 0, 0, 17, 1.9, 1.5, 14, 0xcfccc2, 0xc6c3b8); kuzel(b, 0, 0, 17, 19.4, 1.5, 4.1, 14, 0xd9d6cc, 0xcfccc2); kuzel(b, 0, 0, 19.4, 23, 4.1, 4.1, 14, 0x9fb9c6, 0x94afbd); kuzel(b, 0, 0, 23, 24.6, 4.3, 0, 14, 0x5f7c8a); b.box(0, 1.2, 1.85, 1, 2.1, 0.2, KOV); },
  mlyn(b) { // veterný mlyn holandského typu
    kuzel(b, 0, 0, -0.6, 8.6, 4, 2.7, 12, 0xeee8d8, 0xe4dcc8); kuzel(b, 0, 0, 8.6, 11.6, 3.2, 0, 12, 0x5b4632, 0x67503a); b.box(0, 1.2, 3.75, 1.3, 2.3, 0.4, 0x5a3b28); for (const [y, r] of [[4.2, 3.4], [6.8, 3.05]]) b.box(0, y, r - 0.02, 0.9, 1, 0.3, OKNO); b.rod([0, 9.2, 2], [0, 9.2, 4.2], 0.22, DREVO, 8);
    for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), P = (r, o) => [c * r - s * o, 9.2 + s * r + c * o, 4.1]; b.rod(P(0, 0), P(6.4, 0), 0.1, DREVO, 5); for (let r = 1.6; r < 6.5; r += 0.8) b.rod(P(r, 0), P(r, 1.4), 0.04, DREVO, 4); b.quad(P(1.6, 0.1), P(6.4, 0.1), P(6.4, 1.4), P(1.6, 1.4), 0xe9e2cf); b.quad(P(1.6, 1.4), P(6.4, 1.4), P(6.4, 0.1), P(1.6, 0.1), 0xe9e2cf); }
  },
  fontana(b) { kuzel(b, 0, 0, -0.3, 0.7, 4, 4, 20, 0xb9b4a6, 0xb0ab9d); kuzel(b, 0, 0, 0.7, 0.7001, 4, 3.5, 20, 0xc9c4b6); doska(b, 0, 0, 0.55, 3.55, 20, 0x5d9fbd); kuzel(b, 0, 0, 0.4, 2, 0.5, 0.3, 10, 0xb9b4a6); kuzel(b, 0, 0, 2, 2.5, 0.4, 1.5, 14, 0xb9b4a6); doska(b, 0, 0, 2.42, 1.4, 14, 0x7fbbd3); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, q = (r, y) => [Math.cos(a) * r, y, Math.sin(a) * r]; b.rod(q(0.2, 2.4), q(0.9, 3.4), 0.035, 0xd8eef6, 4).rod(q(0.9, 3.4), q(1.9, 2.9), 0.035, 0xd8eef6, 4).rod(q(1.9, 2.9), q(2.6, 0.6), 0.035, 0xd8eef6, 4); } },
  stoziar(b) { b.box(0, 0, 0, 1.2, 0.6, 1.2, BET).rod([0, 0.2, 0], [0, 10, 0], 0.08, 0xe2e4e2, 8); vlajka(b, 0.08, 9.9, 3); },
  listnaty(b) { b.rod([0, -0.4, 0], [0, 4, 0], 0.2, KMEN, 6); for (const [x, y, z, r, c] of [[0, 5.6, 0, 2.3, 0x4f7a35], [1.1, 4.6, 0.6, 1.6, 0x5b8a3c], [-1, 4.8, -0.6, 1.7, 0x47702f]]) { kuzel(b, x, z, y - r, y, r * 0.45, r, 7, c); kuzel(b, x, z, y, y + r, r, r * 0.35, 7, c); doska(b, x, z, y + r, r * 0.35, 7, c); } },
  ihlicnaty(b) { b.rod([0, -0.4, 0], [0, 1.6, 0], 0.18, KMEN, 6); [[1, 4.2, 2.2], [3, 6.3, 1.7], [5, 8.6, 1.15]].forEach(([y, v, r], i) => kuzel(b, 0, 0, y, v, r, 0, 8, [0x2f5533, 0x355e38, 0x3c673d][i])); },
  zivy(b) { b.box(0, 0.6, 0, 6, 1.5, 0.9, 0x3f6b35).box(0, 1.36, 0, 5.8, 0.08, 0.7, 0x4b7a3f); },
  zahon(b) { b.box(0, 0, 0, 4, 0.4, 2, 0x6b4f38); const C = [0xd8433a, 0xf0c23c, 0xe9e6dc, 0xb657a5]; for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) b.box(-1.75 + i * 0.5, 0.34, -0.75 + j * 0.5, 0.26, 0.3, 0.26, C[(i + j) % 4]); },
  lavicka(b) { for (const s of [-1, 1]) b.box(s * 0.7, 0.2, 0, 0.1, 0.5, 0.45, KOV); b.box(0, 0.48, 0, 1.8, 0.06, 0.45, DREVO).box(0, 0.8, -0.24, 1.8, 0.35, 0.05, DREVO); },
  billboard(b) { for (const x of [-2, 2]) b.rod([x, -0.8, 0], [x, 5.9, 0], 0.13, KOV, 8).rod([x, -0.4, -1.4], [x, 3.6, -0.1], 0.07, KOV, 6); b.box(0, 4.3, 0, 6.3, 3.3, 0.16, 0x8a8f91).box(0, 2.5, 0.35, 6, 0.06, 0.6, KOV); },
  billvelky(b) { b.rod([0, -1, 0], [0, 7.4, 0], 0.42, KOV, 14).box(0, -0.2, 0, 2.4, 0.8, 2.4, BET).box(0, 7.3, 0, 9.4, 0.3, 0.5, KOV).box(0, 9.4, 0, 9.9, 4.1, 0.7, 0x5f666a).box(0, 7.1, 0.9, 9.4, 0.08, 0.9, 0x7d8486); for (const x of [-3, 0, 3]) b.rod([x, 7.2, 0.4], [x, 7.6, 1.6], 0.05, KOV, 5).box(x, 7.7, 1.6, 0.7, 0.2, 0.3, 0xffe9b0); },
  parkovisko(b) { b.box(0, -0.35, 0, 8, 1, 6, 0x57585a); for (const x of [-3.9, -1.3, 1.3, 3.9]) b.box(x, 0.155, 0, 0.12, 0.02, 5, 0xe8e6df); b.rod([3.7, 0, -2.7], [3.7, 2.4, -2.7], 0.05, KOV, 6).box(3.7, 2.2, -2.66, 0.6, 0.6, 0.05, 0x1f4fa0); },
  sukromny(b) { for (const x of [-0.8, 0.8]) b.rod([x, -0.4, 0], [x, 2.3, 0], 0.045, KOV, 6); b.box(0, 1.75, 0, 2, 1.1, 0.05, 0xf4f1e6); },
};
