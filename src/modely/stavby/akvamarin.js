// Hotel Akvamarín v Bešeňovej: moderná terasovitá budova v tvare U, otvorená na západ k bazénom. Pôdorys z OpenStreetMap, podlažia, terasy a farby podľa fotografií.
// Osi: u = na východ, v = na juh, počiatok (33, 60) v osiach kúpaliska, pootočené o 3,7°.
const A = 3.7 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), PO = 3.05, TA = 0x9c8a72, KR = 0xeae1cd, CE = 0xe2583a, TM = 0x4b4640, SK = 0xd3dcdc;

/** textúry fasád: drobné okná (akvO, 4 × 4 polia po 3,2 m) a lodžie (akvB, 4 × 2 polia) */
export const akvTextury = (textura, r) => ({
  akvO: textura(512, 488, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const x = i * 128, y = j * 122, t = r(); if (t < 0.12) continue; const [a, b, c, d] = t < 0.45 ? [44, 34, 40, 74] : t < 0.75 ? [40, 44, 44, 38] : [30, 30, 62, 78]; g.fillStyle = 'rgba(70,60,48,.35)'; g.fillRect(x + a - 3, y + b - 3, c + 8, d + 8); g.fillStyle = '#2b3942'; g.fillRect(x + a, y + b, c, d); g.fillStyle = 'rgba(170,205,222,.5)'; g.fillRect(x + a + 4, y + b + 4, c - 8, d * 0.42); if (d > 70) { g.fillStyle = 'rgba(160,205,220,.75)'; g.fillRect(x + a - 4, y + b + d - 30, c + 8, 28); } } }),
  akvB: textura(512, 244, (g, w, h) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) { const x = i * 128, y = j * 122, z = r(); g.fillStyle = z < 0.45 ? '#8f2c1d' : '#5d5146'; g.fillRect(x, y, 128, 122); g.fillStyle = '#1f2a31'; g.fillRect(x + 40, y + 20, 66, 92); g.fillStyle = 'rgba(165,200,215,.4)'; g.fillRect(x + 44, y + 24, 27, 60); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(x, y, 128, 16); g.fillStyle = 'rgba(150,195,208,.8)'; g.fillRect(x + 9, y + 72, 110, 38); g.fillStyle = '#cdd6d8'; g.fillRect(x + 9, y + 70, 110, 3); if (z > 0.7) { g.fillStyle = '#d8cfbc'; for (let k = 0; k < 13; k++) g.fillRect(x + 82, y + 14 + k * 8, 34, 5); } g.fillStyle = '#e6dcc7'; g.fillRect(x, y, 10, 122); g.fillRect(x + 118, y, 10, 122); g.fillRect(x, y + 110, 128, 12); } }),
});

/** P = plochy podľa materiálu, b = Builder, y0 = terén; napis(x, y, z, ry, w) pridá nápis */
export function akvamarin(P, b, y0, napis) {
  const W = (u, v, y) => [33 + u * CA - v * SA, y, 60 + u * SA + v * CA], box = (u, y, v, w, h, d, c) => { const p = W(u, v, y); b.box(p[0], y, p[2], w, h, d, c, -A); };
  /** stena od (u0, v0) do (u1, v1), vonkajšok je vpravo od smeru chôdze pri pohľade zhora */
  const stena = (u0, v0, u1, v1, a, h, m, c) => { const l = Math.hypot(u1 - u0, v1 - v0), n = Math.max(1, Math.round(l / 3.2)) / 4, k = m === 'akvB' ? 2 : 4, f = (y) => (y - y0) / PO / k; if (m === 'sklo') P.sklo.quad(W(u1, v1, a), W(u0, v0, a), W(u0, v0, h), W(u1, v1, h), [0, a / 4], [l / 4, a / 4], [l / 4, h / 4], [0, h / 4], c); else P[m].quad(W(u1, v1, a), W(u0, v0, a), W(u0, v0, h), W(u1, v1, h), [0, f(a)], [n, f(a)], [n, f(h)], [0, f(h)], c); };
  /** hranol s plochou strechou, atikou a (na terasách) skleneným zábradlím; S = [sever, východ, juh, západ] po [materiál, farba] */
  const blok = (u0, u1, v0, v1, p, S, { od = 0, sklo = 0, at = TA } = {}) => {
    const a = y0 - 0.8 * !od + od * PO, h = y0 + p * PO, st = [[u0, v0, u1, v0], [u1, v0, u1, v1], [u1, v1, u0, v1], [u0, v1, u0, v0]]; st.forEach((q, i) => S[i] && stena(...q, a, h, ...S[i]));
    const uc = (u0 + u1) / 2, vc = (v0 + v1) / 2, w = u1 - u0, d = v1 - v0; box(uc, h - 0.06, vc, w - 0.1, 0.12, d - 0.1, 0xb9b3a6); for (const e of [-1, 1]) { box(uc, h + 0.12, vc + e * (d / 2 - 0.12), w, 0.36, 0.28, at); box(uc + e * (w / 2 - 0.12), h + 0.12, vc, 0.28, 0.36, d, at); if (sklo) { box(uc, h + 0.72, vc + e * (d / 2 - 0.15), w - 0.2, 0.85, 0.04, SK); box(uc + e * (w / 2 - 0.15), h + 0.72, vc, 0.04, 0.85, d - 0.2, SK); } }
  };
  const O = (c) => ['akvO', c], L = ['akvB', 0xffffff];
  // severné krídlo s presklenou nadstavbou a presahujúcou strechou
  blok(-35.9, 36.2, -18.4, -3.4, 7, [O(TA), O(CE), L, L], { sklo: 1 }); blok(-34, 21, -17, -6.2, 8, [['sklo', 0x8fa6ad], ['sklo', 0x8fa6ad], ['sklo', 0x8fa6ad], ['sklo', 0x8fa6ad]], { od: 7 }); box(-6.5, y0 + 8 * PO + 0.25, -11.6, 58, 0.5, 13.6, TM); box(-6.5, y0 + 8 * PO + 0.52, -11.6, 57, 0.1, 12.6, 0x8c857a);
  // západné krídlo: terasy klesajú k bazénom, polovice sú výškovo posunuté
  for (const [v0, v1, a, c, f, g] of [[-3.4, 3.4, 7, 6, KR, CE], [3.4, 9.6, 6, 5, CE, TA], [9.6, 16, 4, 5, TA, KR], [16, 22.6, 3, 2, KR, CE]]) { blok(-35.7, -27, v0, v1, a, [O(f), O(f), O(f), L], { sklo: 1 }); blok(-27, -18.4, v0, v1, c, [O(g), L, O(g), O(g)], { sklo: 1 }); }
  blok(-33, -21, 22.6, 27.4, 1.1, [O(TA), O(TA), O(TA), O(TA)]);
  // východné krídlo popri ceste, na juhu klesá
  blok(22.2, 36.2, -3.4, 31.9, 7, [0, 0, O(KR), L], { sklo: 1 }); blok(22.4, 36.2, 31.9, 39, 6, [0, 0, O(CE), L], { sklo: 1 }); blok(22.6, 36.2, 39, 46.4, 5, [0, 0, O(KR), L], { sklo: 1 }); blok(22.7, 36.2, 46.4, 53.8, 4, [0, 0, O(TA), L], { sklo: 1 });
  blok(25, 34, 22, 31, 8, [O(TA), O(TA), O(TA), O(TA)], { od: 7, at: TM });
  // cestná fasáda: farebné polia, vysunuté krémové kocky, presklené schodisko
  for (const [v0, v1, a, h, c] of [[-3.4, 1, 0, 7, CE], [1, 6, 0, 5, TA], [1, 6, 5, 7, CE], [6, 10, 0, 7, KR], [10, 25.5, 0, 7, TA], [25.5, 31.9, 0, 5, CE], [25.5, 31.9, 5, 7, TA], [31.9, 39, 0, 6, KR], [39, 46.4, 0, 5, CE], [46.4, 53.8, 0, 4, TA]]) stena(36.2, v0, 36.2, v1, y0 - 0.8 * !a + a * PO, y0 + h * PO, 'akvO', c);
  for (const [v, y, d, h] of [[13.5, 5, 4, 2.6], [18.5, 3.6, 3.4, 5.4], [22, 1.6, 4, 2.6]]) { const a = y0 + y * PO; box(36.9, a + h / 2, v, 1.5, h, d, KR); box(37.68, a + h / 2, v - 0.5, 0.06, h * 0.5, 0.9, 0x2b3942); }
  stena(36.35, 27.6, 36.35, 31.6, y0, y0 + 7.4 * PO, 'sklo', 0x8fb0bd); box(36.3, y0 + 7.4 * PO, 29.6, 0.4, 0.3, 4.2, TM); stena(24, -18.55, 33, -18.55, y0, y0 + 7.6 * PO, 'sklo', 0x8fb0bd); box(24.9, y0 + 7.6 * PO, -18.5, 2, 0.3, 0.5, TM); // presklená severná stena schodiska
  blok(26, 36.4, -18.6, -8, 8.1, [O(KR), O(KR), O(KR), O(KR)], { od: 5 }); // vyvýšené nárožie
  // vstup: červená strieška na dvoch portáloch
  box(38.2, y0 + 4.2, -11, 4, 1.3, 14.5, CE); for (const v of [-9.4, -3.2]) box(40, y0 + 2.6, v, 0.9, 6.4, 0.9, TM); box(40, y0 + 6, -6.3, 0.9, 1, 7, TM); stena(36.3, -16, 36.3, -5, y0, y0 + 3.6, 'sklo', 0x86a2ac); { const p = W(40.24, -11.6, y0 + 4.25); napis(p[0], p[1], p[2], Math.PI / 2 - A, 9); }
  // stredné krídlo medzi dvorom a bazénmi
  for (const [u0, u1, v0, v1, p, f, g] of [[14.5, 22.4, 13.4, 31.9, 6, CE, KR], [7.5, 14.5, 13.4, 31.9, 5, KR, CE], [0.2, 7.5, 13.4, 23.2, 4, CE, TA], [-1.9, 7.5, 23.2, 32.2, 3, TA, KR]]) blok(u0, u1, v0, v1, p, [O(f), 0, L, O(g)], { sklo: 1 });
  blok(4, 22.4, -3.4, 13.4, 1.35, [0, 0, 0, ['sklo', 0x9fb6bd]]); // recepcia vo dvore
  for (const [u, v, p] of [[-30, -12, 8.2], [10, -11, 8.2], [29, 26, 8]]) { const q = W(u, v, 0); b.rod([q[0], y0 + p * PO, q[2]], [q[0], y0 + p * PO + 5, q[2]], 0.05, 0xb9bdbd, 5); }
}
