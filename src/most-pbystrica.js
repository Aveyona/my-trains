// Mestská estakáda D1 v Považskej Bystrici: jeden komorový nosník pre celú diaľnicu, sedem pylónov so závesmi v osi, piliere z dvojice stien, zelené vzpery a protihlukové steny.
// Doložené: 10 polí 34,2 + 48,8 + 70,8 + 6 × 122 + 68 m, šírka 30,4 m, nosník vysoký 6,0 m nad piliermi a 4,7 m v strede poľa, pylóny 14 m, 2 × 8 závesov na pylón, piliere 23 až 33 m, sklon 2,2 % (asb.sk, doprastav.sk).
// Podľa pohľadu z ulice a leteckej snímky (len na porovnanie): tvar pilierov a pylónov, farby, vzpery, steny, kotvenie závesov každých 5 m. Rozmery stien pilierov a pylónov, hrúbky, výška protihlukovej steny a nízky začiatok mosta sú odhad.
import * as THREE from 'three';

/** podpery od Váhu po Sverepec: spoj so susedným mostom, sedem pylónov, dva nízke piliere (rovnaké miesta ako v mosty-podpery.js) */
const MIESTA = [[18.444967, 49.123149], [18.44438, 49.122673], [18.443319, 49.121813], [18.442258, 49.120953], [18.441196, 49.120093], [18.440144, 49.119239], [18.439134, 49.118421], [18.438081, 49.117568], [18.437469, 49.117071], [18.43705, 49.116738]];
/** výška vozovky na spoji pri Váhu (m n. m.) a jej stúpanie k Sverepcu: pri Váhu asi 22 m, pri kruhovom objazde asi 33 m nad mestom. V článku je sklon 2,2 %, s 2 % sedia obidva konce s terénom */
const SPOJ = 303.9, SKLON = 0.02, DIEL = 5.08, VON = 8.9;
const BIELA = 0xc9cac5, BET = 0xb7b2a5, SPOD = 0xdedad0, DOLE = 0xd4cfc3, ZEL = 0x5fa850, ZTM = 0x357548, ZPY = 0x7fbd90, LANO = 0xc6cccf, CERV = 0xa63a34;

const metre = (t, [lo, la]) => [(lo - t.lon0) * t.kx, (t.lat0 - la) * t.ky];
/** poloha po moste M najbližšia k bodu a vzdialenosť od osi */
function kolmo(M, x, z) { let D = 1e9, s = 0; for (let i = 1; i < M.B.length; i++) { const a = M.B[i - 1], b = M.B[i], dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z); if (d < D) { D = d; s = a[2] + (b[2] - a[2]) * k; } } return [D, s]; }
/** polohy podpier na jazdnom páse M; null = iný most */
function naPase(M, t) {
  if (M.pbS !== undefined) return M.pbS; M.pbS = null; if (M.w < 10 || M.L < 900) return null; const o = [];
  for (const p of MIESTA) { const [x, z] = metre(t, p); if (x < M.x0 || x > M.x1 || z < M.z0 || z > M.z1) return null; const [d, s] = kolmo(M, x, z); if (d > 18) return null; o.push(s); }
  return (M.pbS = o);
}
/** konce estakády na jazdnom páse: [od, po] v metroch po moste, alebo null */
export function usekPB(M, t) { const s = naPase(M, t); return !s ? null : s[0] > s[9] ? [-1e9, s[0]] : [s[0], 1e9]; }
/** juhozápadný koniec leží v skutočnej výške, aby nájazd nemal hrb; a, b = výška a sklon oboch koncov ako v Mosty.profil */
export function konceP(M, t, a, b) { const u = usekPB(M, t); if (!u) return; const k = u[0] < 0 ? a : b; k.e = SPOJ + SKLON * (u[0] < 0 ? u[1] : M.L - u[0]) - t.h0; k.g = SKLON; }
/** obidva jazdné pásy ležia na jednom nosníku, preto majú rovnakú výšku s rovnomerným sklonom. Za spojom diaľnica ďalej klesá k Vrtižeru (296,7 m n. m. o 460 m ďalej), pás, z ktorého mapa pokračuje slučkou do mesta, sa až za odbočením vráti k svojej výške */
export function vyskaPB(M, t) {
  const u = usekPB(M, t); if (!u) return void vetva(M, t); const J = u[0] < 0 ? u[1] : u[0], z = u[0] < 0 ? 1 : -1, V = M.V, zv = z > 0 ? M.L - J : J, drz = zv > 400 ? 255 : zv * 0.6, cel = (e) => SPOJ - t.h0 - (e < 0 ? SKLON : 0.0157) * e, E = (v) => (v[2] - J) * z, kon = zv > 400 ? [[zv - 324, 297.7], [zv - 228, 296.2], [zv - 184, 295.3], [zv - 34, 289.1], [zv, 289]] : [[zv, 300.8]];
  const f = krivka([0, drz * 0.5, drz].map((e) => [e, cel(e) + t.h0]).concat(kon)); V.forEach((v, i) => { if (v[2] < -0.01 || v[2] > M.L + 0.01) return; const e = E(v); M.Y[i] = e <= drz ? cel(e) : f(e) - t.h0; });
}
/** vetvy križovatky: začiatok, koniec, výšky [podiel dĺžky, m n. m.]; null = výška, ktorú má most na konci sám. Vetvy idú popod diaľnicu aj popod slučku od Trenčína s voľnou výškou aspoň 4,5 m.
 *  Doložená je len výška vetvy na Žilinu (292,7 m pri 49.12485, 18.44854 v pohľade z ulice), ostatné je odhad podľa voľnej výšky. */
const VETVY = [
  [[18.44109, 49.12171], [18.447, 49.12443], [[0, null], [0.165, 288.3], [0.285, 289], [0.53, 289.2], [0.65, 291], [0.79, 293], [0.866, 294.5], [1, 300.8]]],
  [[18.44451, 49.12474], [18.44882, 49.12652], [[0, 289.1], [0.17, 289.3], [0.4, 290.2], [0.757, 293.6], [1, null]]],
  [[18.44805, 49.12385], [18.44931, 49.12627], [[0, 294.5], [0.41, 293.6], [1, null]]],
];
function vetva(M, t) {
  if (M.L < 250 || M.L > 1000 || !zabradliePB(M, t)) return; const A = M.B[0], B = M.B[M.B.length - 1], bl = (p, q) => { const [x, z] = metre(t, q); return Math.hypot(p[0] - x, p[1] - z) < 25; };
  for (const [a, b, K] of VETVY) { const o = bl(A, a) && bl(B, b) ? 0 : bl(A, b) && bl(B, a) ? 1 : -1; if (o < 0) continue; const V = M.V, y = (e) => M.Y[e ? V.length - 1 - M.nb : M.na] + t.h0, f = krivka(K.map(([s, h]) => [s * M.L, h ?? y(o ? !s : s)])); V.forEach((v, i) => { if (v[2] >= -0.01 && v[2] <= M.L + 0.01) M.Y[i] = f(o ? M.L - v[2] : v[2]) - t.h0; }); return; }
}
/** hladká krivka cez body [s, y], ktorá medzi nimi nikdy neprestrelí */
function krivka(B) {
  const n = B.length, d = [], g = []; for (let i = 1; i < n; i++) d.push((B[i][1] - B[i - 1][1]) / (B[i][0] - B[i - 1][0])); for (let i = 0; i < n; i++) g.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return (s) => { let i = 1; while (i < n - 1 && B[i][0] < s) i++; const l = B[i][0] - B[i - 1][0], x = Math.max(0, Math.min(1, (s - B[i - 1][0]) / l)), x2 = x * x, x3 = x2 * x; return (2 * x3 - 3 * x2 + 1) * B[i - 1][1] + (x3 - 2 * x2 + x) * g[i - 1] * l + (3 * x2 - 2 * x3) * B[i][1] + (x3 - x2) * g[i] * l; };
}
/** červené zábradlie majú susedné mosty nad Váhom a križovatka Považská Bystrica-centrum */
export function zabradliePB(M, t) { if (M.w < 8) return 0; if (naPase(M, t)) return CERV; const p = M.B[M.B.length >> 1], la = t.lat0 - p[1] / t.ky, lo = t.lon0 + p[0] / t.kx; return la > 49.1215 && la < 49.1272 && lo > 18.441 && lo < 18.451 && M.L > 200 ? CERV : 0; }

/** spoločná kostra oboch jazdných pásov; vráti ju len vtedy, keď sú známe obidva: { M = pás, ktorý estakádu kreslí, R = priečne rezy po 5 m, P = podpery } */
export function estakada(mosty, M) {
  const t = mosty.land.t, sM = naPase(M, t); if (!sM || !M.Y) return null; const N = mosty.susedia(M).find((q) => q !== M && q.Y && naPase(q, t)); if (!N) return null;
  const [A, B] = M.B[0][0] - N.B[0][0] > 0 ? [M, N] : [N, M], v = A.ver + '/' + B.ver + '/' + A.V.length + '/' + B.V.length; if (A.pb && A.pb.v === v && A.pb.B === B) return A.pb;
  const s = A.pbS, sm = s[0] > s[9] ? 1 : -1, kon = sm > 0 ? 0 : A.L, K = [kon, ...[...s].reverse()], R = [], P = [];
  const bod = (e) => { let i = 1; while (i < A.B.length - 1 && A.B[i][2] < e) i++; const a = A.B[i - 1], b = A.B[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = (e - a[2]) / (b[2] - a[2] || 1), tx = (b[0] - a[0]) / l * sm, tz = (b[1] - a[1]) / l * sm, x = a[0] + (b[0] - a[0]) * k, z = a[1] + (b[1] - a[1]) * k; return { x, z, tx, tz }; };
  /** rez v polohe e: stred medzi pásmi, d = pol vzdialenosti osí, y = priemerná výška, r = rozdiel výšok na jednotku d */
  const rez = (e) => {
    const p = bod(e), ya = mosty.bod(A, p.x, p.z)[1]; let D = 12.6, yb = ya, st = 0; for (let i = 1; i < B.V.length; i++) { const a = B.V[i - 1], b = B.V[i], ux = b[0] - a[0], uz = b[1] - a[1], m = -p.tz * uz - p.tx * ux; if (Math.abs(m) < 1e-6) continue; const w = ((a[0] - p.x) * uz - (a[1] - p.z) * ux) / m, k = Math.abs(ux) > Math.abs(uz) ? (p.x - p.tz * w - a[0]) / ux : (p.z + p.tx * w - a[1]) / uz; if (k < -0.01 || k > 1.01 || Math.abs(w) > 18 || Math.abs(w) < 4) continue; D = Math.abs(w); st = Math.sign(w); yb = mosty.bod(B, p.x - p.tz * w, p.z + p.tx * w)[1]; break; }
    const d = D / 2, h = st || 1; return { s: e, x: p.x - p.tz * d * h, z: p.z + p.tx * d * h, tx: p.tx, tz: p.tz, d, y: (ya + yb) / 2, r: (yb - ya) / 2 * h };
  };
  const HL = [2.6, 3.2, 4.2, 6, 6, 6, 6, 6, 6, 6, 4.7]; // výška nosníka nad podperami
  for (let j = 1; j < K.length; j++) { const l = Math.abs(K[j] - K[j - 1]), n = Math.max(2, Math.round(l / DIEL)); for (let i = j > 1 ? 1 : 0; i <= n; i++) { const k = i / n, q = rez(K[j - 1] + (K[j] - K[j - 1]) * k), a = HL[j - 1], b = HL[j]; q.h = j > 3 && j < 10 ? 4.7 + 1.3 * (2 * k - 1) ** 2 : j === 10 ? 4.7 + 1.3 * (1 - k) ** 2 : a + (b - a) * k * k; if (j < 3) q.h = Math.max(1.4, Math.min(q.h, q.y - mosty.ter(q.x, q.z) - 0.8)); q.g = k > 0.5 ? 1 : 0; R.push(q); } P.push({ i: R.length - 1, pylon: j > 2 && j < 10 }); }
  // osi priečnych rezov: smer zo susedných rezov, aby sa nosník v oblúku nelámal
  R.forEach((q, i) => { const a = R[Math.max(0, i - 1)], b = R[Math.min(R.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1; q.ux = (b.x - a.x) / l; q.uz = (b.z - a.z) / l; }); for (const q of R) { q.tx = q.ux; q.tz = q.uz; }
  return (A.pb = { v, M: A, B, R, P });
}
/** podpery estakády pre Mosty.podpery: q = miesto, y0 a y1 = spodok a vrch, kr = kruhy, do ktorých narazí auto; zle(x, z) = na tom mieste je cesta alebo koľaj */
export function podperyPB(E, mosty, zle) {
  return E.P.map((p) => {
    const Z = E.R[p.i], T = (q, u, v) => [q.x + q.tx * u - q.tz * v, q.z + q.tz * u + q.tx * v]; let q = Z;
    for (const d of [0, 0.5, -0.5, 1, -1, 1.5, -1.5, 2, -2, 3, -3, 4, -4]) { const [x, z] = T(Z, d, 0), c = { ...Z, x, z }; let k = false; for (const u of [-2.1, 0, 2.1]) for (const v of [-2.7, -1.3, 0, 1.3, 2.7]) k = k || zle(...T(c, u, v)); if (!k) { q = c; break; } }
    const y1 = q.y - Z.h - 0.35, zem = mosty.ter(q.x, q.z), kr = []; for (const v of [-1.4, 0, 1.4]) for (const u of [-1, 1]) { const [x, z] = T(q, u, v); kr.push({ x, z, r: 1.35, y0: zem - 9, y1 }); }
    return { q, T: [], y0: zem - 9, y1, zem, kr, pylon: p.pylon };
  });
}

/** nakreslí celú estakádu okrem vozovky; b = skladačka, ces = pás vozovky { p, n, u }, P0 = podpery z podperyPB; vráti body priehľadných stien */
export function kresliPB(b, ces, E, P0, ox, oz, inC) {
  const { R } = E, sklo = [], P = (q, v, y) => [q.x - q.tz * v - ox, q.y + q.r * Math.max(-1, Math.min(1, v / q.d)) + y, q.z + q.tx * v - oz];
  /** štvoruholník otočený lícom na stranu, kam ukazuje bod von */
  const L = (a, c, d, e, von, col) => { const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], w = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]; if (n[0] * (von[0] - a[0]) + n[1] * (von[1] - a[1]) + n[2] * (von[2] - a[2]) >= 0) b.quad(a, c, d, e, col); else b.quad(e, d, c, a, col); };
  /** pás medzi dvomi rezmi: v a y na začiatku a konci hrany, von = [v, y] smer lícnej strany */
  const pas = (p, q, a, c, von, col) => L(P(p, a[0](p), a[1](p)), P(q, a[0](q), a[1](q)), P(q, c[0](q), c[1](q)), P(p, c[0](p), c[1](p)), P(p, a[0](p) + von[0], a[1](p) + von[1]), col);
  const k = (c) => () => c, W = (o) => (q) => q.d + VON + o;
  for (let i = 1; i < R.length; i++) {
    const p = R[i - 1], q = R[i], mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2; if (!inC(mx, mz)) continue; const l = Math.hypot(q.x - p.x, q.z - p.z);
    pas(p, q, [k(-4.3), (r) => -r.h], [k(4.3), (r) => -r.h], [0, -9], DOLE);
    for (const sd of [-1, 1]) {
      const S = (f) => (r) => sd * f(r), hr = (a, y0, c, y1, von, col) => pas(p, q, [S(a), typeof y0 === 'number' ? k(y0) : y0], [S(c), typeof y1 === 'number' ? k(y1) : y1], [sd * von[0], von[1]], col);
      // spevnená krajnica: pokračovanie vozovky až po betónové zvodidlo
      if (ces) for (const [m, n] of [[(r) => r.d + 6.3, W(-0.85)], [k(0.98), (r) => Math.max(0.98, r.d - 6.3)]]) { const a = P(p, sd * m(p), 0.045), c = P(q, sd * m(q), 0.045), e = P(q, sd * n(q), 0.045), f = P(p, sd * n(p), 0.045); for (const v of sd > 0 ? [a, e, c, a, f, e] : [a, c, e, a, e, f]) { ces.p.push(...v); ces.n.push(0, 1, 0); ces.u.push(0.004, 0.5); } }
      hr(W(-0.9), 0, W(-0.68), 1.05, [-9, 0], BET); hr(W(-0.68), 1.05, W(-0.45), 1.05, [0, 9], BET); hr(W(-0.45), 1.05, W(-0.45), 0.17, [9, 0], BET); // zvodidlo
      hr(W(-0.45), 0.17, W(0), 0.17, [0, 9], BIELA); hr(W(0), 0.17, W(0), -1.2, [9, 0], BIELA); hr(W(0), -1.2, W(-1.8), -1.2, [0, -9], SPOD); hr(W(-1.8), -1.2, W(-1.8), -0.5, [-9, 0], SPOD); // rímsa a krajný nosník
      hr(W(-1.8), -0.5, k(5), -0.8, [0, -9], SPOD); hr(k(5), -0.8, k(4.3), (r) => -r.h, [9, -1], BIELA); // spodok konzoly a stena komory
      // stredný deliaci pás: dve zvodidlá, medzi nimi kotvenie závesov
      hr(k(0), 0.12, k(0.66), 0.12, [0, 9], SPOD); hr(k(0.66), 0.12, k(0.74), 0.95, [-9, 0], BET); hr(k(0.74), 0.95, k(0.94), 0.95, [0, 9], BET); hr(k(0.94), 0.95, k(1.02), 0.04, [9, 0], BET);
      // vzpery: kolmá v každom reze a šikmá do susedného, v strede poľa sa smer obráti
      if (Math.min(p.h, q.h) > 2.4) { const dol = (r) => P(r, sd * 4.5, 0.75 - r.h), hor = (r) => P(r, sd * W(-1.7)(r), -0.95); b.rod(dol(q), hor(q), 0.2, ZEL, 5); if (q.g) b.rod(hor(p), dol(q), 0.2, ZEL, 5); else b.rod(dol(p), hor(q), 0.2, ZEL, 5); }
      // protihluková steny: plný zelený spodok, stĺpiky, priečky a priehľadná výplň
      hr(W(-0.2), 0.17, W(-0.2), 1.35, [9, 0], ZEL); hr(W(-0.26), 0.17, W(-0.26), 1.35, [-9, 0], ZEL);
      for (const y of [1.38, 2.88, 4.36]) b.rod(P(p, sd * W(-0.23)(p), y), P(q, sd * W(-0.23)(q), y), 0.055, ZEL, 4);
      for (const f of [0, 0.5]) { const a = P(p, sd * W(-0.23)(p), 0), c = P(q, sd * W(-0.23)(q), 0); b.box(a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f + 2.27, a[2] + (c[2] - a[2]) * f, 0.13, 4.2, 0.2, ZEL, Math.atan2(-p.tz, p.tx)); }
      { const a = P(p, sd * W(-0.23)(p), 1.4), c = P(q, sd * W(-0.23)(q), 1.4), h = (v) => [v[0], v[1] + 2.95, v[2]]; sklo.push(a, c, h(c), a, h(c), h(a)); }
    }
    if (i === 1 || i === R.length - 1) { const r = i === 1 ? p : q, z = i === 1 ? 1 : -1, ry = Math.atan2(-r.tz, r.tx), x = r.x + r.tx * 0.2 * z - ox, y = r.z + r.tz * 0.2 * z - oz; b.box(x, r.y - r.h / 2 - 0.1, y, 0.4, r.h - 0.25, 8.6, SPOD, ry); b.box(x, r.y - 0.5, y, 0.4, 0.8, 2 * (r.d + VON) - 0.1, SPOD, ry); } // čelo nosníka
    void l;
  }
  /** hranol so štyrmi stenami a vrchom: rozsah pozdĺž (u) a naprieč (v) dole a hore */
  const hranol = (q, y0, y1, u0, u1, v0, v1, U0, U1, V0, V1, col, vrch = true) => {
    const X = (u, v, y) => [q.x + q.tx * u - q.tz * v - ox, y, q.z + q.tz * u + q.tx * v - oz], a = [X(u0, v0, y0), X(u1, v0, y0), X(u1, v1, y0), X(u0, v1, y0)], c = [X(U0, V0, y1), X(U1, V0, y1), X(U1, V1, y1), X(U0, V1, y1)], um = (u0 + u1) / 2, vm = (v0 + v1) / 2;
    const S = [[um, v0 - 9], [u1 + 9, vm], [um, v1 + 9], [u0 - 9, vm]]; for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; L(a[i], a[j], c[j], c[i], X(S[i][0], S[i][1], y0), col); } if (vrch) L(c[0], c[1], c[2], c[3], X(um, vm, y1 + 9), col);
  };
  for (const p of P0) {
    const { q, y0, y1, zem } = p; if (!inC(q.x, q.z)) continue; const H = y1 - zem, pas2 = Math.min(10, H * 0.42), vy = [y1, y1 - pas2 * 0.16, y1 - pas2 * 0.6, y1 - pas2, zem, y0];
    // dve steny piliera, hore sa rozširujú do V s trojuholníkovým otvorom, medzi nimi je zelená výplň
    const vel = H > 16, SI = vel ? [4.25, 3.95, 3.15, 2.4, 2.7, 2.75] : [3.6, 3.5, 3.3, 3, 2.9, 2.9], DI = vel ? [0, 2.05, 0, 0, 0, 0] : [0, 0, 0, 0, 0, 0];
    for (let i = 1; i < 6; i++) { const a = i - 1, ya = vy[a], yb = vy[i], u = (y) => 2.05 + 0.25 * Math.max(0, Math.min(1, (y - zem) / Math.max(1, H)));
      for (const z of [-1, 1]) { const o = [z > 0 ? u(yb) - 1.25 : -u(yb), z > 0 ? u(yb) : 1.25 - u(yb)], O = [z > 0 ? u(ya) - 1.25 : -u(ya), z > 0 ? u(ya) : 1.25 - u(ya)];
        if (DI[a] || DI[i]) for (const s of [-1, 1]) { const f = (m, n) => (s > 0 ? [m, n] : [-n, -m]); hranol(q, yb, ya, ...o, ...f(DI[i], SI[i]), ...O, ...f(DI[a], SI[a]), BIELA, false); } else hranol(q, yb, ya, ...o, -SI[i], SI[i], ...O, -SI[a], SI[a], BIELA, i === 1);
        if (vel && i === 4) hranol(q, yb, ya - 1, z * u(yb) - 0.04, z * u(yb) + 0.04, -0.42, 0.42, z * u(ya) - 0.04, z * u(ya) + 0.04, -0.12, 0.12, ZTM); }
      hranol(q, yb, ya, -0.9, 0.9, 0.35 - SI[i], SI[i] - 0.35, -0.9, 0.9, 0.35 - SI[a], SI[a] - 0.35, ZTM, false); }
    for (const v of [-3, 3]) hranol(q, y1, y1 + 0.4, -0.7, 0.7, v - 0.6, v + 0.6, -0.7, 0.7, v - 0.6, v + 0.6, 0x4a4c4c, false); // ložiská
    if (!p.pylon) continue;
    // pylón: dve dvojice bielych rebier, ktoré sa hore rozchádzajú, medzi nimi zelená oceľová skriňa s kotvením závesov
    const v0 = q.y + 0.1, v1 = q.y + 14, un = (h) => 1.35 + 0.7 * h / 14; hranol(q, v0, v1 - 0.9, -1.2, 1.2, -0.45, 0.45, -1.85, 1.85, -0.36, 0.36, ZPY);
    for (const z of [-1, 1]) for (const s of [-1, 1]) { const f = (m, n, g) => (g > 0 ? [m, n] : [-n, -m]); hranol(q, v0, v1 + (z > 0 ? 0 : -0.35), ...f(0.45, 1.35, z), ...f(0.36, 0.86, s), ...f(1.05, 2.05, z), ...f(0.32, 0.72, s), BIELA); }
    const i0 = R.reduce((m, r, i) => (Math.hypot(r.x - q.x, r.z - q.z) < Math.hypot(R[m].x - q.x, R[m].z - q.z) ? i : m), 0);
    for (const z of [-1, 1]) for (let i = 0; i < 8; i++) {
      let u = 8.5 + 5 * i, j = i0; while (R[j + z]) { const e = Math.hypot(R[j + z].x - R[j].x, R[j + z].z - R[j].z); if (e >= u) break; u -= e; j += z; } const a = R[j], c = R[j + z]; if (!c) continue; const e = u / (Math.hypot(c.x - a.x, c.z - a.z) || 1);
      const D = [a.x + (c.x - a.x) * e - ox, a.y + (c.y - a.y) * e + 0.15, a.z + (c.z - a.z) * e - oz], h = 7.2 + 0.8 * i, g = z * (un(h) - 0.25), N = [q.x + q.tx * g - ox, q.y + h, q.z + q.tz * g - oz], M = (f) => D.map((v, n) => v + (N[n] - v) * f), l = Math.hypot(...D.map((v, n) => N[n] - v));
      b.rod(D, N, 0.11, LANO, 6); b.rod(D, M(2.2 / l), 0.19, ZEL, 6); b.rod(M(1 - 0.9 / l), N, 0.16, ZEL, 6);
    }
  }
  return sklo;
}
let SKLO = null;
/** priehľadná výplň protihlukových stien */
export function skloPB(B) {
  if (!B.length) return null; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(B.flat(), 3)); g.computeVertexNormals();
  const m = new THREE.Mesh(g, SKLO || (SKLO = new THREE.MeshLambertMaterial({ color: 0xa9bdb8, transparent: true, opacity: 0.24, side: THREE.DoubleSide, depthWrite: false }))); m.userData.most = 1; m.renderOrder = 2; return m;
}
