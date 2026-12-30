// WC v motorových vozňoch a jednotkách: dutá kabínka s otvorenými dverami, dá sa do nej vojsť. Vozne ťahané rušňom ju majú v modely/vagony/spolocne.js.
/** duté steny kabínky namiesto plného kvádra; hr = kváder vozňa (vie sa zúžiť pod šikmou strechou), dvere sú v stene x alebo z = at, stred m, šírka w */
export function dutina(hr, { x0, x1, y, h, a, c, col, os = 'x', at, m, w, vd = 1.97 }) {
  const T = 0.03, st = (X0, X1, Z0, Z1) => hr(X0, X1, y, h, Z0, Z1, col); [x0, x1, a, c] = [Math.min(x0, x1), Math.max(x0, x1), Math.min(a, c), Math.max(a, c)];
  const je = (o, v) => os === o && Math.abs(at - v) < 0.02, sx = (X0, X1, v) => { if (!je('x', v)) return st(X0, X1, a, c); st(X0, X1, a, m - w / 2); st(X0, X1, m + w / 2, c); hr(X0, X1, y + vd, h, m - w / 2, m + w / 2, col); }, sz = (Z0, Z1, v) => { if (!je('z', v)) return st(x0, x1, Z0, Z1); st(x0, m - w / 2, Z0, Z1); st(m + w / 2, x1, Z0, Z1); hr(m - w / 2, m + w / 2, y + vd, h, Z0, Z1, col); };
  hr(x0, x1, y - 0.01, y + 0.006, a + 0.004, c - 0.004, 0x59646a);
  sx(x0, x0 + T, x0); sx(x1 - T, x1, x1); sz(a, a + T, a); sz(c - T, c, c);
}
/** vybavenie: xo = vnútorný líc vonkajšej steny, s = smer od nej dovnútra, zt = misa, zs = umývadlo (null = bez neho), F = podlaha */
export function vybavWC(B, xo, s, zt, zs, F) {
  const NE = 0xb4bbbe, BI = 0xe6e9e8, OC = 0x9aa1a4; if (zt !== null) { const x = xo + s * 0.34; B.rod([x, F, zt], [x, F + 0.38, zt], 0.13, NE, 16).rod([x, F + 0.36, zt], [x, F + 0.42, zt], 0.2, NE, 20).rod([x, F + 0.42, zt], [x, F + 0.44, zt], 0.205, 0x2b2f32, 20).rod([x, F + 0.435, zt], [x, F + 0.446, zt], 0.12, 0x101213, 16).box(xo + s * 0.08, F + 0.72, zt, 0.12, 0.5, 0.42, BI).box(xo + s * 0.145, F + 0.86, zt, 0.012, 0.06, 0.1, OC); }
  if (zs !== null) { const x = xo + s * 0.14; B.box(x, F + 0.42, zs, 0.22, 0.72, 0.26, 0xc3c8c9).box(x + s * 0.01, F + 0.82, zs, 0.28, 0.08, 0.34, 0xd5dadb).box(x + s * 0.02, F + 0.863, zs, 0.18, 0.006, 0.24, 0x8e9699).rod([xo + s * 0.05, F + 0.86, zs], [xo + s * 0.05, F + 1.0, zs], 0.012, OC, 8).rod([xo + s * 0.05, F + 1.0, zs], [xo + s * 0.14, F + 0.98, zs], 0.011, OC, 8).box(xo + s * 0.03, F + 1.4, zs, 0.012, 0.55, 0.36, 0xa9bec7); }
}
/** krídlo otvorené dovnútra: xd = stena s dverami, s = smer dovnútra, z = hrana otvoru */
export function kridloWC(B, xd, s, z, F, w, col) { B.box(xd + s * (w / 2 + 0.006), F + 0.98, z, w, 1.9, 0.025, col); for (const k of [-1, 1]) B.box(xd + s * (w - 0.08), F + 0.96, z + k * 0.03, 0.1, 0.03, 0.03, 0x2b2f32); }
