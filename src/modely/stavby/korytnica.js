// Kúpele Korytnica v podobe asi z rokov 1960 až 1974. Kreslia sa len vtedy, keď ich server zapne (CFG.korytnica.zap = 1), dovtedy ostáva mapa bez zmeny.
// Pôdorysy a pramene © prispievatelia OpenStreetMap, výšky budov a terénu z laserového merania ÚGKK SR (tools/korytnica-vysky.py). Podoba podľa starých a dnešných fotografií, tie slúžili len na porovnanie a v hre nie sú.
// Rozmiestnenie mien budov je podľa orientačnej tabule v areáli. Halu pri ceste, ktorá v tých rokoch ešte nestála, model vynecháva.
// Odhad: zadné strany, farby jednoduchých domov, vzhľad Svätopluka, Smreku a Kosodreviny pred prestavbou, stravovacie stredisko, prístrešky prameňov Jozef a Antonín, presné miesto a výška pamätníka SNP, obloženie jazierka.
import { stavebnica } from '../stanice/stavebnica.js';
import { kv, zrub, spolu } from './film.js';
import { kaplnka, KAPLNKA, pridajStromy } from '../../korytnica-priroda.js';
import STROMY from '../../../data/korytnica-stromy.json';

const PI = Math.PI, F = 0.35, W = typeof window === 'undefined' ? {} : window, ZAP = !!((W.MYTN_CONFIG || {}).korytnica || {}).zap, MOB = !!(W.matchMedia && W.matchMedia('(pointer:coarse)').matches);
const CER = 0x8c4236, HNE = 0x6f4537, SIV = 0x9aa0a2, TMA = 0x3d2c22, BIE = 0xe9e6dc, ZLT = 0xe0c988, OKR = 0xc2562e, KAM = 0x7b766c;
const stav = (o = {}) => (t) => stavebnica({ F, OM: BIE, SOK: KAM, vs: 0.6, RAM: 0xf0ede4, KR: CER, LEM: 0x4a3328, DR: 0x5a3a2a, ...o }, t);
/** okno s okenicami */
const okn = (S, d, k, u, y, w, h, c = 0, o = {}) => { S.okno(d, k, u, y, w, h, { par: 0, ...o }); if (c && !MOB) for (const s of [-1, 1]) S.na(d, k, u + s * (w * 0.75 + 0.08), y, 0.03, w * 0.48, h + 0.08, 0.05, c); };
const okna = (S, d, k, a, c, y, w, h, n, f, o) => { for (let i = 0; i < n; i++) okn(S, d, k, a + (c - a) * (i + 0.5) / n, y, w, h, f, o); };
/** drevený obklad: tmavá stena a na nej svetlejšie škáry */
const obklad = (S, x0, x1, z0, z1, y0, y1, c = TMA, s = 0x57402f, q = 0.55) => { kv(S, x0, x1, y0, y1, z0, z1, c); if (!MOB) for (let y = y0 + q; y < y1 - 0.1; y += q) kv(S, x0 - 0.015, x1 + 0.015, y - 0.025, y + 0.025, z0 - 0.015, z1 + 0.015, s); };
/** skosená strecha od obdĺžnika A vo výške y0 po obdĺžnik B vo výške y1 (manzarda, ihlan) */
const skos = (S, A, y0, B, y1, c) => { const P = ([a, b, d, e], y) => [[a, y, d], [b, y, d], [b, y, e], [a, y, e]], p = P(A, y0), q = P(B, y1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; S.b.quad(p[i], p[j], q[j], q[i], c); S.b.quad(q[i], q[j], p[j], p[i], c); } kv(S, A[0], A[1], y0 - 0.14, y0, A[2], A[3], 0x5a4030); };
const zuz = ([a, b, c, d], q) => [a + q, b - q, c + q, d - q];
/** vežička s manzardou a ihlanom, hore plechová čiapka */
const veza = (S, A, y0, y1, y2, c, h) => { skos(S, zuz(A, -0.45), y0, zuz(A, 1.3), y1, c); const B = zuz(A, 1.5), m = [(B[0] + B[1]) / 2, (B[2] + B[3]) / 2]; kv(S, B[0], B[1], y1, y1 + 0.7, B[2], B[3], 0x4a3a30); skos(S, zuz(B, -0.35), y1 + 0.7, [m[0] - 0.1, m[0] + 0.1, m[1] - 0.1, m[1] + 0.1], y2, h); };
/** hrazdenie: zvislé stĺpiky a vodorovné trámy na stene */
const hrazd = (S, d, k, a, c, y0, y1, n, f = TMA) => { if (MOB) return; const m = (a + c) / 2, w = c - a; for (const y of [y0, y1]) S.na(d, k, m, y, 0.03, w, 0.17, 0.06, f); for (let i = 0; i <= n; i++) S.na(d, k, a + w * i / n, (y0 + y1) / 2, 0.03, 0.16, y1 - y0, 0.06, f); };
/** štít s oknom kolmo na hlavnú strechu, od priečelia z po hrebeň m */
const stit = (S, x0, x1, z, m, ye, yr, o) => { const s = z > m ? 1 : -1; S.sedlo(1, Math.min(z, m), Math.max(z, m), x0, x1, ye, yr, { pr: 0, pe: 0.5, ...o, st0: s < 0 ? 1 : 0, st1: s > 0 ? 1 : 0 }); };
const lampy = (S, L) => { for (const [x, z] of L) S.disk(x, 0.1, z, 4.2); };
const obd = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];

/** jednoduchý dom: L×W, odkvap a hrebeň nad terénom; n = počet podlaží, os 0 = hrebeň pozdĺž x */
const dom = (S, L, Q, ye, yr, { n = 2, os = 0, c = BIE, s = CER, drevo = 0, kom = 1, ok = 0, f = 0, dv = 'N', valba = 0, balk = 0 } = {}) => {
  const a = L / 2, b = Q / 2, r = { c: s, st: drevo ? TMA : c, pe: 0.7, pr: 0.6 }, v = (ye - F) / n; S.stena(-a, a, -b, b, ye, c); if (drevo) obklad(S, -a - 0.06, a + 0.06, -b - 0.06, b + 0.06, F + v * (n - drevo), ye);
  if (yr - ye < 0.4) S.plocha(-a, a, -b, b, ye, { pe: 0.25 }); else if (valba) S.valba(-a, a, -b, b, ye, yr, { c: s, os, h0: valba, h1: valba }); else os ? S.sedlo(1, -b, b, -a, a, ye, yr, r) : S.sedlo(0, -a, a, -b, b, ye, yr, r);
  const e = drevo ? 0.08 : 0, nx = Math.max(1, Math.round(L / 3)), nz = Math.max(1, Math.round(Q / 3.4)); for (let i = 0; i < n; i++) { const y = F + v * i + Math.min(1.7, v * 0.58); for (const d of ['N', 'S']) okna(S, d, d === 'N' ? -b - e : b + e, -a, a, y, 1.1, 1.35, nx, f, ok); for (const d of ['Z', 'V']) okna(S, d, d === 'Z' ? -a - e : a + e, -b, b, y, 1.1, 1.35, nz, f, ok); }
  if (yr - ye > 3) for (const d of ['N', 'S', 'Z', 'V']) if (!valba && (os ? 'NS' : 'ZV').includes(d)) okna(S, d, (d === 'N' || d === 'Z' ? -1 : 1) * (os ? b : a), -1.4, 1.4, ye + 1.3, 0.9, 1.1, 2, 0, ok);
  if (dv) { const k = dv === 'N' ? -b : dv === 'S' ? b : dv === 'Z' ? -a : a; S.na(dv, k, 0, F + 1.2, 0.02, 1.9, 2.5, 0.1, drevo && n === drevo ? TMA : c); S.dvere(dv, k - (k < 0 ? 0.08 : -0.08), 0, 1.2, 2.2, { sklo: 1 }); }
  if (balk) for (let i = 1; i < n; i++) for (let j = 0; j < nx; j += 2) { const x = -a + L * (j + 0.5) / nx, y = F + v * i; kv(S, x - 1.3, x + 1.3, y - 0.1, y + 0.05, b, b + 1.1, 0x9b978c); kv(S, x - 1.3, x + 1.3, y + 0.15, y + 0.95, b + 1.02, b + 1.1, 0xc9a25a); }
  if (kom) S.komin(L * 0.2, Q * 0.1, ye, yr + 1);
};

const T = [];
/** pridá budovu: meno, druh, poloha stredu, os pozdĺž dĺžky, terén m n. m., rozmery L×Q, podlažia, model */
const daj = (nazov, druh, p, os, nm, L, Q, podlazia, model, x = {}) => { const a = L / 2, b = Q / 2; T.push({ nazov: 'Korytnica, ' + nazov, druh, p, os, podlazia, zem: 0.25, nm, obrys: obd(-a, a, -b, b), casti: [[-a, a, -b, b]], stred: [0, 0], plocha: [-a - 1.6, a + 1.6, -b - 1.6, b + 1.6], ...x, postav: (_, t) => { const S = model(t); return spolu(S); } }); };

// --- Hygiea: liečebný dom po prestavbe, biele prízemie, tmavé drevené poschodie, na západ tri biele rizality so štítmi a lodžia, na východ vchod so strieškou.
daj('Hygiea', 'liečebný dom', [192847685, 488901468], [0.4209, 0.9071], 826.3, 54.4, 20.4, 2, (t) => {
  const S = stav({ vs: 1.1, SOK: 0x5e4a46 })(t), Y1 = F + 4.5, YE = F + 8.1, YR = 14.4, m = -2.7; S.stena(-27.2, 27.2, -10.2, 4.8, Y1, BIE); obklad(S, -27.26, 27.26, -10.26, 4.86, Y1, YE);
  S.sedlo(0, -27.2, 27.2, -10.2, 4.8, YE, YR, { c: CER, st: TMA, pe: 0.8, pr: 0.6 }); for (const [a, b, q] of [[-27.2, -20.2, 8.7], [-10.6, -4.2, 10.1], [1.2, 7.6, 10.1], [16.3, 27.2, 6.3]]) { S.stena(a, b, 4, q, YE, BIE); stit(S, a, b, q, m, YE, YE + (b - a) * 0.42, { c: CER, st: TMA }); const n = b - a > 8 ? 3 : 2; okna(S, 'S', q, a, b, F + 2.9, 1.25, 1.7, n, OKR); okna(S, 'S', q, a, b, F + 6.3, 1.25, 1.6, n, OKR); okn(S, 'S', q, (a + b) / 2, YE + 0.9, 1, 1); }
  // lodžia medzi strednými rizalitmi
  kv(S, -4.2, 1.2, Y1 - 0.2, Y1, 4.8, 9.2, 0x8f887a); S.zabradlie([[-4.1, 9.1], [1.1, 9.1]], { y: Y1, c: OKR, n: 0.6 }); for (const x of [-3.9, -1.5, 0.9]) kv(S, x - 0.1, x + 0.1, F, YE, 8.9, 9.1, TMA); S.pult(-4.2, 1.2, 4.8, YE + 0.5, 9.5, YE - 0.1); S.dvere('S', 4.85, -1.5, 2, 2.4, { sklo: 1 }); okna(S, 'S', 4.86, -4, 1, F + 6.3, 1.2, 2, 2, 0);
  okna(S, 'S', 4.8, -20, -11, F + 2.9, 1.1, 1.6, 3, OKR); okna(S, 'S', 4.86, -20, -11, F + 6.3, 1.1, 1.5, 3, OKR); okna(S, 'S', 4.8, 8, 16, F + 2.9, 1.1, 1.6, 3, OKR); okna(S, 'S', 4.86, 8, 16, F + 6.3, 1.1, 1.5, 3, OKR);
  // východné priečelie s krátkymi štítmi
  for (const [a, b] of [[-27.2, -20], [-1, 6], [20, 27.2]]) stit(S, a, b, -10.4, m, YE, YE + 3, { c: CER, st: TMA }); okna(S, 'N', -10.2, -26.6, -5, F + 2.9, 1.1, 1.6, 8, OKR); okna(S, 'N', -10.2, 2, 26.6, F + 2.9, 1.1, 1.6, 9, OKR); okna(S, 'N', -10.26, -26.6, 26.6, F + 6.3, 1.05, 1.5, 19, OKR);
  S.dvere('N', -10.2, -1.6, 2.2, 2.5, { sklo: 1 }); S.pult(-4.4, 1.2, -10.2, F + 3.9, -13.6, F + 3.1, { c: 0xa65a48 }); for (const x of [-4.2, 1]) kv(S, x - 0.2, x + 0.2, F, F + 3.1, -13.5, -13.1, BIE); S.svetlo(-1.6, F + 3, -10.4); S.tab('HYGIEA', 4.2, 0.62, -1.6, F + 4.15, -10.36, PI, { bg: '#e9e6dc', fg: '#7a2c1e' });
  for (const d of ['Z', 'V']) for (const y of [F + 2.9, F + 6.3]) okna(S, d, d === 'Z' ? -27.26 : 27.26, -9.4, 4, y, 1.1, 1.5, 4, OKR);
  for (const [x, z] of [[-12, -4], [10, -1.6], [22, -3.4]]) S.komin(x, z, YE, YR + 0.9); S.lavicka(-9, -11.2); S.lavicka(7, -11.2); lampy(S, [[-7, -13.5], [4, -13.5], [-2, 13], [12, 12]]); return S;
}, { dominanta: MOB ? 0 : 900, okolie: () => OKOLIE, plocha: [-28.6, 28.6, -14.5, 12] });

// --- Slovénia: moderná budova, zaoblené nárožie s lodžiami a nadstavba so sedlovou strechou.
daj('Slovénia', 'liečebný dom', [192857579, 488898977], [0.9321, -0.3621], 836.2, 22.8, 13, 3, (t) => {
  const S = stav({ vs: 1.2 })(t), C = 0xddd8ca, Y = F + 7.4, x0 = -11.4, x1 = 8; S.stena(x0, x1, -6.5, 6.5, Y, C); S.stena(x0, 3, -5.4, 5.4, F + 9.6, C); S.sedlo(0, x0, 3, -5.4, 5.4, F + 9.6, 14.2, { c: CER, st: C }); S.pult(3, x1, -6.5, Y + 0.6, 6.5, Y + 0.1, { c: 0x9d4a3c });
  // zaoblené priečelie: dve podlažia lodžií medzi piliermi
  const n = 8, P = (i, r = 1) => { const a = -PI / 2 + PI * i / n; return [x1 + Math.cos(a) * 3.4 * r, Math.sin(a) * 6.5 * r]; }; for (let i = 0; i < n; i++) { const [a, b] = P(i), [c, d] = P(i + 1), m = [(a + c) / 2, (b + d) / 2], l = Math.hypot(c - a, d - b) + 0.12, ry = -Math.atan2(d - b, c - a);
    for (const [y0, y1, k] of [[-0.6, F + 1, KAM], [F + 1, F + 1.4, C], [F + 3.4, F + 4.9, C], [F + 6.6, Y + 0.5, C]]) S.b.box(m[0], (y0 + y1) / 2, m[1], l, y1 - y0, 0.3, k, ry); S.b.box(m[0] - 0.5 * Math.cos(-PI / 2 + PI * (i + 0.5) / n), F + 4, m[1] - 0.5 * Math.sin(-PI / 2 + PI * (i + 0.5) / n), l, 5.6, 0.1, 0x2f393d, ry); S.b.box(a, F + 3.5, b, 0.36, 7, 0.36, C, ry); }
  for (const y of [F, F + 3.5, Y + 0.4]) for (let i = 0; i < n; i++) { const a = P(i), c = P(i + 1); S.b.tri([x1, y + 0.1, 0], [c[0], y + 0.1, c[1]], [a[0], y + 0.1, a[1]], y > 6 ? CER : 0x9b968b); }
  for (const d of ['N', 'S']) { const k = d === 'N' ? -6.5 : 6.5; for (const y of [F + 2.4, F + 5.7]) okna(S, d, k, x0, x1, y, 1.7, 1.4, 5, 0, { n: 3 }); okna(S, d, k * 5.4 / 6.5, x0, 3, F + 8.6, 1.3, 1.1, 4, 0); } for (const y of [F + 2.4, F + 5.7, F + 8.6]) okna(S, 'Z', x0, -5, 5, y, 1.3, 1.4, 3, 0);
  S.tab('SLOVÉNIA', 4.4, 0.7, x1 + 3.62, Y + 0.05, 0, PI / 2, { bg: '#ddd8ca', fg: '#33302b' }); S.dvere('S', 6.5, -8, 1.3, 2.3, { sklo: 1 }); S.komin(-5, 1, F + 9.6, 15); lampy(S, [[13.5, -5], [13.5, 5]]); return S;
}, { plocha: [-13, 14.5, -8, 8] });

// --- Spoločenský dom: prízemie s oblúkmi, nad ním presklená hrazdená sála s vysokým štítom.
daj('Spoločenský dom', 'spoločenský dom', [192865876, 488895910], [0.5069, 0.862], 846, 23.2, 17.8, 2, (t) => {
  const S = stav({ SOK: 0x8a6a68, vs: 0.4 })(t), P = 0x9a7472, Y1 = F + 3.9, YE = F + 7.4, YR = 13.2, z = 8.9; S.stena(-11.6, 11.6, -8.9, z, Y1, P); S.stena(-11.6, 11.6, -8.9, 8.8, YE, 0xd9c08e); kv(S, -11.7, 11.7, Y1 - 0.12, Y1 + 0.12, -9, 9, 0xece8de);
  S.valba(-11.6, 11.6, -8.9, z, YE, YR, { c: HNE, pe: 1.1 }); stit(S, -3.4, 3.6, z + 0.6, 0, YE, YE + 5.4, { c: HNE, st: TMA, pe: 0.7 }); kv(S, -3.4, 3.6, Y1, YE, 8.8, z + 0.55, 0xd9c08e);
  for (const [x, k] of [[-9.4, 0], [-6, 0], [0.1, 1], [6.2, 0], [9.5, 0]]) { const w = k ? 0.9 : 1.15; S.na('S', z, x, F + 1.35, 0.02, w * 2 + 0.4, 2.7, 0.06, 0xece8de); S.na('S', z, x, F + 1.3, 0.05, w * 2, 2.6, 0.06, k ? 0x4b3527 : 0x4c4644); for (const [r, c, e] of [[w + 0.2, 0xece8de, 0.05], [w, k ? 0x4b3527 : 0x4c4644, 0.08]]) for (let i = 0; i < 8; i++) { const a = PI * i / 8, b = PI * (i + 1) / 8; S.b.tri([x, F + 2.6, z + e], [x + Math.cos(a) * r, F + 2.6 + Math.sin(a) * r * 0.8, z + e], [x + Math.cos(b) * r, F + 2.6 + Math.sin(b) * r * 0.8, z + e], c); } }
  for (const x of [-9.4, -6, 6.2, 9.5]) S.okno('S', 8.8, x, F + 5.9, 2.5, 2, { n: 4, c: 0xece8de, par: 0 }); for (const x of [-1.6, 1.8]) S.okno('S', z + 0.55, x, F + 5.9, 2.5, 2, { n: 4, c: 0xece8de, par: 0 }); hrazd(S, 'S', 8.8, -11.6, -3.4, Y1 + 0.9, YE - 0.2, 5); hrazd(S, 'S', 8.8, 3.6, 11.6, Y1 + 0.9, YE - 0.2, 5); S.okno('S', z + 0.7, 0.1, YE + 1.9, 1.3, 1.8, { par: 0 }); kv(S, -1, 1.2, YE + 0.6, YE + 0.75, z + 0.6, z + 1.5, TMA); S.zabradlie([[-0.95, z + 1.45], [1.15, z + 1.45]], { y: YE + 0.75, c: TMA, n: 0.5, h: 0.8 });
  for (const d of ['Z', 'V']) { const k = d === 'Z' ? -11.6 : 11.6; for (const u of [-6, -2, 2, 6]) { S.okno(d, k, u, F + 5.9, 2.2, 2, { n: 3, par: 0 }); } okna(S, d, k, -8, 8, F + 2.2, 1.1, 1.2, 4, 0); hrazd(S, d, k, -8.9, 8.8, Y1 + 0.9, YE - 0.2, 9); } okna(S, 'N', -8.9, -11, 11, F + 5.9, 1.4, 1.6, 6, 0); S.dvere('N', -8.9, 0, 1.6, 2.3); S.komin(-4, -2, YE, YR + 1); lampy(S, [[-4, 11.6], [5, 11.6]]); return S;
}, { plocha: [-13, 13, -10.5, 12.5] });

// --- Slávia: zrubový dom na murovanom podmurovaní, uprostred predsunutý altán s balkónom.
daj('Slávia', 'liečebný dom', [192868511, 488893735], [0.4705, 0.8824], 849, 19.4, 9.4, 2, (t) => {
  const S = stav({ vs: 0.4, OM: 0xc9b9a6 })(t), Y1 = F + 2.5, YE = F + 5.4; S.stena(-9.7, 9.7, -5.7, 3.7, Y1, 0xc9b9a6); MOB ? obklad(S, -9.7, 9.7, -5.7, 3.7, Y1, YE) : zrub(S, -9.7, 9.7, -5.7, 3.7, Y1, YE, { P: [0x4a3528, 0x554032, 0x413024], v: 0.32, e: 0.1 }); S.sedlo(0, -9.7, 9.7, -5.7, 3.7, YE, 8.9, { c: SIV, st: TMA, pe: 0.9 });
  kv(S, -3, 3, F, Y1, 3.7, 5.8, 0x9c5242); kv(S, -2.95, 2.95, Y1, YE, 3.7, 5.2, 0x7c2f28); stit(S, -3, 3, 5.9, -1, YE, YE + 2.3, { c: SIV, st: 0x7c2f28 }); for (const x of [-2.9, 0, 2.9]) kv(S, x - 0.1, x + 0.1, Y1, YE, 5.65, 5.85, 0xc99a3c); S.zabradlie([[-2.9, 5.75], [2.9, 5.75]], { y: Y1, c: 0xc99a3c, n: 0.4 });
  for (const [a, b] of [[-9.4, -3.2], [3.2, 9.4]]) { okna(S, 'S', 3.8, a, b, F + 4, 1, 1.4, 2, 0x8a2f28); okna(S, 'S', 3.7, a, b, F + 1.4, 0.8, 1, 2, 0); } okna(S, 'N', -5.8, -9.4, 9.4, F + 4, 1, 1.4, 6, 0x8a2f28); okna(S, 'Z', -9.8, -5, 3, F + 4, 1, 1.4, 2, 0x8a2f28); okna(S, 'V', 9.8, -5, 3, F + 4, 1, 1.4, 2, 0x8a2f28); S.dvere('S', 3.7, -4, 1, 2); S.komin(4, -1, YE, 9.8); return S;
}, { plocha: [-11, 11, -7.2, 7.6] });

// --- Kúpeľný dom: žlté steny, manzardová strecha s vikiermi, na západ vchod vo vežovitom rizalite.
const manz = (S, A, ye, yk, yr, c = 0x844a3c, h = SIV) => { skos(S, zuz(A, -0.5), ye, zuz(A, 0.9), yk, c); const B = zuz(A, 0.75), dx = B[1] - B[0] > B[3] - B[2], m = (B[2] + B[3]) / 2, n = (B[0] + B[1]) / 2, q = Math.min(B[1] - B[0], B[3] - B[2]) / 2; skos(S, B, yk, dx ? [B[0] + q, B[1] - q, m - 0.05, m + 0.05] : [n - 0.05, n + 0.05, B[2] + q, B[3] - q], yr, h); };
const vikier = (S, d, k, x, y) => { const s = d === 'S' ? 1 : -1; kv(S, x - 0.65, x + 0.65, y, y + 1.1, k - s * 1.6, k, 0x844a3c); S.okno(d, k, x, y + 0.6, 0.9, 0.8, { par: 0 }); S.sedlo(1, Math.min(k, k - s * 2), Math.max(k, k - s * 2), x - 0.65, x + 0.65, y + 1.1, y + 1.6, { c: 0x844a3c, st: 0x844a3c, pe: 0.2, pr: 0.15 }); };
daj('Kúpeľný dom', 'kúpeľný dom', [192854584, 488885964], [0.0914, 0.9958], 830.3, 42.8, 14.4, 2, (t) => {
  const S = stav({ vs: 1.3, SOK: 0x6e6259 })(t), YE = F + 4.7; S.stena(-14.5, 21.4, -6, 5.6, YE, ZLT); manz(S, [-14.5, 21.4, -6, 5.6], YE, YE + 2.6, YE + 4.2);
  for (const [a, b, e, z, y, v] of [[-21.4, -13.6, -7, 7, YE, 9.4], [2, 10.5, -6.2, 7.2, YE + 1.6, 12.2], [15.6, 21.4, -6.4, 7, YE + 0.6, 10.8]]) { S.stena(a, b, e, z, y, ZLT); veza(S, [a, b, e, z], y, y + 2.6, v + 1.2, 0x844a3c, 0x9fb0ba); }
  okna(S, 'S', 5.6, -13.4, 1.8, F + 3.2, 1, 1.4, 7, 0); okna(S, 'S', 5.6, 10.8, 15.4, F + 3.2, 1, 1.4, 2, 0); okna(S, 'S', 7, -21.2, -13.8, F + 3.2, 0.9, 1.6, 4, 0); okna(S, 'S', 7, 15.8, 21.2, F + 3.2, 1.1, 1.6, 2, 0); okna(S, 'Z', -21.4, -6, 6, F + 3.2, 0.9, 1.6, 6, 0); okna(S, 'N', -6, -13.4, 15.4, F + 3.2, 1, 1.4, 11, 0);
  for (const x of [-11.5, -7.7, -3.9, -0.4]) { vikier(S, 'S', 5.85, x, YE + 0.5); if (!MOB) vikier(S, 'N', -6.25, x, YE + 0.5); }
  S.dvere('S', 7.2, 6.2, 1.8, 2.5, { y: F + 1.2, sklo: 1 }); for (const x of [3.7, 8.8]) S.okno('S', 7.2, x, F + 3.1, 1.5, 1.6, { par: 0 }); S.okno('S', 7.2, 6.2, F + 4.5, 1.8, 0.7, { par: 0 }); kv(S, 3, 9.4, 0, F + 1.15, 7.2, 9, 0x9b968b); for (let i = 0; i < 5; i++) kv(S, 4.8, 7.6, 0, F + 1 - i * 0.23, 9 + i * 0.32, 9.35 + i * 0.32, 0xa8a398); for (const x of [4.7, 7.7]) S.zabradlie([[x, 9], [x, 10.6]], { y: F + 0.6, c: 0xd9d5c9 }); S.zabradlie([[3.1, 8.9], [4.7, 8.9]], { y: F + 1.15, c: 0xd9d5c9 }); S.zabradlie([[7.7, 8.9], [9.3, 8.9]], { y: F + 1.15, c: 0xd9d5c9 });
  S.tab('KÚPEĽNÝ DOM', 3.6, 0.5, 6.2, F + 5.5, 7.36, 0, { bg: '#e0c988', fg: '#4a2c20' }); S.komin(13, -1, YE, 13.5, { w: 0.9, d: 0.9 }); lampy(S, [[0, 10], [12, 10]]); S.lavicka(-6, 7, { s: 1 }); S.lavicka(-10, 7, { s: 1 }); return S;
}, { plocha: [-23, 21.4, -8.5, 12] });

// --- Plniareň: manzardová hala nadväzujúca na kúpeľný dom, na juhu nízka časť s rampou; na paletách debny s fľašami.
daj('Plniareň', 'plniareň minerálnej vody', [192855123, 488881907], [0.0582, 0.9983], 833.2, 48, 13.6, 1, (t) => {
  const S = stav({ vs: 0.7, SOK: 0x77716a })(t), YE = F + 3.9, C = 0xe6dfcb; S.stena(-24, 9, -6.8, 6.8, YE, C); manz(S, [-24, 9, -6.8, 6.8], YE, YE + 3.2, YE + 5.6, CER, 0xa25a4a); S.stena(9, 24, -6, 6, F + 3, C); S.valba(9, 24, -6, 6, F + 3, F + 6.6, { c: CER, h0: 0.01 });
  for (const d of ['N', 'S']) { okna(S, d, d === 'N' ? -6.8 : 6.8, -23, -2, F + 2.3, 1.5, 1.3, 7, 0, { n: 3 }); okna(S, d, d === 'N' ? -6 : 6, 10, 23.6, F + 1.9, 1.5, 0.9, 5, 0, { n: 3 }); } okna(S, 'V', 24, -5, 5, F + 1.9, 1.5, 0.9, 3, 0); for (const x of [-19, -13, -7, 5]) vikier(S, 'S', 7.05, x, YE + 0.6);
  S.dvere('S', 6.8, 0.6, 2.4, 2.6, { c: 0x4c5a48 }); S.dvere('S', 6.8, 5, 2.4, 2.6, { c: 0x4c5a48 }); kv(S, -1.6, 8, 0, F + 0.75, 6.85, 9.4, 0x9b968b); S.pult(-1.8, 8.2, 6.8, F + 3.7, 10, F + 3.1, { c: SIV }); for (const x of [-1.4, 3, 7.8]) S.stlp(x, 9.7, F + 3.1); S.tab('PLNIAREŇ', 3.4, 0.55, 2.8, F + 3.55, 7.02, 0, { bg: '#e6dfcb', fg: '#2f4a36' });
  for (let i = 0; i < (MOB ? 3 : 8); i++) for (let j = 0; j < 2 + i % 3; j++) { const x = -0.8 + (i % 4) * 0.62 + (i > 3 ? 5.4 : 0), z = 8.5 + (i > 3 ? 0.4 : 0), y = F + 0.75 + j * 0.3; kv(S, x, x + 0.52, y, y + 0.28, z, z + 0.4, j % 2 ? 0xb08a56 : 0x9c7848); if (j === 1 + i % 3) for (let k = 0; k < 3; k++) S.b.rod([x + 0.1 + k * 0.16, y + 0.2, z + 0.2], [x + 0.1 + k * 0.16, y + 0.42, z + 0.2], 0.045, 0x2f6a3c, 6); } // debny so zelenými fľašami
  S.komin(7, -5.4, 0, 12.6, { w: 1.1, d: 1.1, c: 0xa0583f }); lampy(S, [[-10, 10], [14, 9]]); return S;
}, { plocha: [-24, 26, -8.3, 11] });

// --- Salatín: hrazdené poschodie, vľavo úzky a vpravo široký štít, na hrebeni vežička.
daj('Salatín', 'liečebný dom', [192850560, 488882172], [0.0696, 0.9976], 834.6, 17, 9.8, 2, (t) => {
  const S = stav({ vs: 0.5 })(t), YE = F + 7.4, Z = -4.9; S.stena(-8.5, 8.5, Z, 4.9, YE, 0xeceae2); S.sedlo(0, -8.5, 8.5, Z, 4.9, YE, 11.4, { c: CER, st: 0xeceae2 }); stit(S, 4.3, 8.3, Z - 0.5, 0, YE, 11.6, { c: CER, st: 0xeceae2 }); kv(S, 4.3, 8.3, F, YE, Z - 0.45, Z, 0xeceae2); stit(S, -8.4, -1, Z - 0.5, 0, YE, 11.8, { c: CER, st: 0xeceae2 }); kv(S, -8.4, -1, F, YE, Z - 0.45, Z, 0xeceae2);
  for (const [a, b, k, n, q] of [[4.3, 8.3, Z - 0.45, 3, 1], [-8.4, -1, Z - 0.45, 6, 3], [-1, 4.3, Z, 4, 1]]) { okna(S, 'N', k, a, b, F + 2.2, 1.1, 1.8, q === 1 && k === Z ? 0 : q, 0, { c: 0x4a3328 }); okna(S, 'N', k, a, b, F + 5.6, 1.1, 1.8, q, 0, { c: 0x4a3328 }); hrazd(S, 'N', k, a, b, F + 4.1, YE - 0.1, n); hrazd(S, 'N', k, a, b, F + 4.1, F + 4.6, n); } hrazd(S, 'N', Z - 0.5, 4.8, 7.8, YE + 0.5, YE + 1.8, 2); hrazd(S, 'N', Z - 0.5, -7, -2.4, YE + 0.5, YE + 1.8, 3);
  for (const d of ['Z', 'V']) for (const y of [F + 2.2, F + 5.6]) okna(S, d, d === 'Z' ? -8.5 : 8.5, -4, 4, y, 1.1, 1.6, 2, 0, { c: 0x4a3328 }); for (const y of [F + 2.2, F + 5.6]) okna(S, 'S', 4.9, -8, 8, y, 1.1, 1.6, 5, 0, { c: 0x4a3328 }); S.dvere('N', Z, 1.6, 1.3, 2.4, { sklo: 1 }); kv(S, 0.2, 3, 0, F + 0.1, Z - 2, Z, 0x9b968b); S.svetlo(1.6, F + 3.1, Z);
  for (const x of [1, 2.4]) for (const z of [-0.7, 0.7]) kv(S, x - 0.08, x + 0.08, 10.8, 12.7, z - 0.08, z + 0.08, TMA); skos(S, [0.6, 2.8, -1.1, 1.1], 12.7, [1.65, 1.75, -0.05, 0.05], 14.6, CER); S.komin(-3, 1, YE, 12.8, { c: 0xe0ddd2 }); return S;
});

// --- Štefánia: celodrevený dom so štítom k ceste a balkónom.
daj('Štefánia', 'chata', [192843547, 488890351], [0.7926, -0.6098], 825.1, 13.6, 12.9, 2, (t) => {
  const S = stav({ vs: 0.8 })(t), YE = 6.7; kv(S, -4.4, 6.8, -0.6, F + 0.8, -6.45, 6.45, KAM); MOB ? obklad(S, -4.4, 6.8, -6.4, 6.4, F + 0.8, YE) : zrub(S, -4.4, 6.8, -6.4, 6.4, F + 0.8, YE, { P: [0x463226, 0x503a2c, 0x3d2b20], v: 0.36, e: 0.12 }); S.sedlo(1, -6.4, 6.4, -4.4, 6.8, YE, 11.4, { c: 0x5c4a42, st: TMA, pe: 1.2, pr: 1.4 }); kv(S, -6.8, -4.4, F, YE - 1, -3.6, -0.9, 0x503a2c); S.pult(-7, -4.4, -0.6, YE - 0.6, -3.9, YE - 1.1, { c: 0x5c4a42 });
  for (const y of [F + 2.4, F + 5.4]) { for (const d of ['N', 'S']) okna(S, d, d === 'N' ? -6.5 : 6.5, -4, 6.4, y, 1, 1.4, 3, 0, { sam: 0xe9e6dc }); okna(S, 'V', 6.9, -6, 6, y, 1, 1.4, 4, 0, { sam: 0xe9e6dc }); } okna(S, 'N', -6.5, -0.6, 3, YE + 1.5, 0.9, 1.1, 2, 0, { sam: 0xe9e6dc }); kv(S, -4.5, 6.9, F + 3.85, F + 3.98, -6.56, -6.4, 0xe9e6dc);
  kv(S, 6.8, 8.1, F + 3.85, F + 4, -1.8, 1.8, TMA); S.zabradlie([[7, -1.75], [8.05, -1.75], [8.05, 1.75], [7, 1.75]], { y: F + 4, c: 0xe9e6dc, n: 0.45 }); S.dvere('V', 6.9, 0, 1.1, 2.1, { y: F + 0.8 }); kv(S, 6.8, 8.4, 0, F + 0.7, -1, 1, 0x9b968b); S.komin(1.5, 1, YE, 12.3); return S;
});

// --- Svätopluk: administratíva kúpeľov, pošta a potraviny, tri podlažia.
daj('Svätopluk', 'správa kúpeľov a pošta', [192826963, 488896211], [0.972, -0.2351], 813.7, 25, 13, 3, (t) => {
  const S = stav({ vs: 0.8 })(t); dom(S, 25, 13, 10.7, 14.4, { n: 3, c: 0xe4dcc6, s: CER, dv: 'S' }); kv(S, -4, 4, F + 2.9, F + 3.1, 6.5, 8.6, 0x9b968b); for (const x of [-3.8, 3.8]) S.stlp(x, 8.4, F + 2.9, { c: 0xe4dcc6, vz: 0.3 }); S.tab('POŠTA', 1.8, 0.45, -8, F + 3.45, 6.66, 0, { bg: '#d9a520', fg: '#2a2723' }); S.tab('POTRAVINY', 2.8, 0.45, 8, F + 3.45, 6.66, 0, { bg: '#e4dcc6', fg: '#7a2c1e' }); lampy(S, [[-6, 9], [6, 9]]); return S;
}, { skryte: [[-83.1, -18], [-263.9, -31.9]] }); // hala stáčiarne pri ceste a spojovacia chodba ubytovní, ktoré v tých rokoch nestáli

// --- Oľga a Anna, oba liečebné domy nad parkom.
daj('Oľga', 'liečebný dom', [192872473, 488889455], [0.4978, 0.8673], 853.6, 24.4, 12.6, 3, (t) => { const S = stav()(t); dom(S, 24.4, 12.6, 9.4, 14.4, { n: 3, drevo: 1, s: HNE, f: OKR, dv: 'S' }); stit(S, -4, 4, 6.9, 0, 9.4, 13.2, { c: HNE, st: TMA }); kv(S, -3.95, 3.95, F + 3.6, F + 3.78, 6.3, 8, 0x8f887a); S.zabradlie([[-3.9, 7.9], [3.9, 7.9]], { y: F + 3.78, c: TMA, n: 0.5 }); for (const x of [-3.7, 0, 3.7]) kv(S, x - 0.1, x + 0.1, F, F + 8.9, 7.75, 7.95, TMA); S.tab('OĽGA', 1.8, 0.45, 0, F + 3.2, 6.5, 0, { bg: '#e9e6dc', fg: '#7a2c1e' }); return S; });
daj('Anna', 'liečebný dom', [192874673, 488886281], [0.4408, 0.8976], 855.8, 24, 11.4, 1, (t) => { const S = stav()(t); dom(S, 24, 11.4, 5.1, 8.9, { n: 1, c: 0xe6d9b8, s: HNE, valba: 5.5, f: 0x4d6a4a, dv: 'S' }); S.pult(-2.4, 2.4, 5.7, F + 3.4, 7.6, F + 2.9, { c: HNE }); for (const x of [-2.2, 2.2]) S.stlp(x, 7.4, F + 2.9); return S; });

// --- Stravovacie stredisko: široká hala s presklenou jedálňou.
daj('Stravovacie stredisko', 'jedáleň', [192869121, 488903564], [0.9407, -0.3392], 842.4, 25.6, 21, 1, (t) => {
  const S = stav({ vs: 0.5 })(t), YE = 5.2; S.stena(-12.8, 12.8, -10.5, 10.5, YE, 0xe6e2d4); S.sedlo(0, -12.8, 12.8, -10.5, 10.5, YE, 7, { c: SIV, st: 0xe6e2d4, pe: 0.9 }); for (let i = 0; i < 8; i++) S.okno('S', 10.5, -11 + i * 3.14, F + 2.9, 2.8, 3.6, { n: 2, par: 0, c: 0xc9c5ba }); okna(S, 'N', -10.5, -12, 12, F + 3, 1.4, 1.2, 7, 0); for (const d of ['Z', 'V']) okna(S, d, d === 'Z' ? -12.8 : 12.8, -9.5, 9.5, F + 3, 2.4, 2, 5, 0, { n: 3 });
  kv(S, -12.8, 12.8, F - 0.6, F + 0.05, 10.5, 14, 0x9b968b); S.dvere('Z', -12.8, 0, 2, 2.5, { sklo: 1 }); S.pult(-15.2, -12.8, -2, F + 3.2, 2, F + 3, { c: SIV }); S.komin(6, -7, YE, 8.6, { w: 1, d: 1 }); lampy(S, [[-14.5, 6], [0, 15]]); return S;
}, { plocha: [-15.5, 14.4, -12, 15.5] });

// --- Jednoduchšie domy: rozmery a výšky sú zmerané, členenie okien je odhad.
for (const [nazov, druh, p, os, nm, L, Q, ye, yr, o] of [
  ['Zdravotné stredisko a knižnica', 'zdravotné stredisko', [192856463, 488897022], [0.9114, -0.4115], 836.2, 22, 14.4, 8.2, 11.8, { n: 2, s: SIV, dv: 'S', c: 0xe8e2d0 }],
  ['Oliva', 'liečebný dom', [192841846, 488904165], [0.8367, -0.5477], 824.6, 25.8, 8.2, 6.2, 9.4, { n: 2, drevo: 1, dv: 'S', s: HNE }],
  ['Marína', 'liečebný dom', [192825540, 488899831], [0.2478, 0.9688], 813.5, 17.6, 15.3, 7.4, 12.6, { n: 2, os: 1, s: HNE }],
  ['Limba', 'liečebný dom', [192828811, 488900417], [0.323, 0.9464], 816, 16.8, 7.9, 8.1, 11.7, { n: 3, drevo: 1, s: CER }],
  ['Vila pod svahom', 'liečebný dom', [192831365, 488900903], [0.2739, 0.9617], 817, 13.7, 9.6, 7.3, 9.9, { n: 2, drevo: 1, s: CER }],
  ['Tatran', 'občerstvenie', [192823585, 488897374], [0.1001, 0.995], 811.4, 14.6, 7.6, 3.6, 5.8, { n: 1, drevo: 1, dv: 'Z' }],
  ['Garáže', 'garáže', [192829585, 488897604], [0.2679, 0.9635], 814.5, 14.7, 5.8, 3, 3.2, { n: 1, kom: 0 }],
  ['Predajňa suvenírov', 'predajňa', [192849568, 488897903], [0.4132, 0.9107], 827.6, 9.4, 4.7, 3.4, 5.4, { n: 1, drevo: 1, dv: 'S', kom: 0 }],
  ['Strážna služba', 'vrátnica', [192836398, 488901765], [0.5408, 0.8412], 820.1, 6.4, 5.8, 3, 5, { n: 1, dv: 'S' }],
  ['Zásobník minerálnej vody', 'zásobník', [192857188, 488885364], [0.1029, 0.9947], 834.6, 11.6, 7.7, 3.4, 5.2, { n: 1, dv: 'S', kom: 0 }],
  ['Plniareň pitnej vody', 'plniareň', [192851445, 488879564], [0.1354, 0.9908], 836.2, 14.3, 8.6, 4, 6.4, { n: 1, dv: 'N' }],
  ['Hospodárska budova', 'hospodárska budova', [192865471, 488898400], [0.533, 0.8461], 846.8, 12.4, 5.6, 3, 5, { n: 1, drevo: 1, dv: 'S', kom: 0 }],
  ['Smrek', 'ubytovňa', [192792839, 488894252], [0.2278, 0.9737], 795, 19, 12.4, 14, 14, { n: 5, balk: 1, c: 0xd3cfc3, kom: 0 }],
  ['Kosodrevina', 'ubytovňa', [192788523, 488893468], [0.1643, 0.9864], 792.8, 19.1, 13.2, 14.1, 14.1, { n: 5, balk: 1, c: 0xcfcabb, kom: 0 }],
  ['Čistiareň vody', 'technická budova', [192776309, 488889556], [0.9286, -0.3712], 785.1, 21.2, 10.6, 6.2, 9.4, { n: 1, c: 0xd9d3c2 }],
  ['Lyžiarska chata', 'chata', [192901739, 488906441], [0.3562, 0.9344], 874.5, 13.5, 9.6, 7.3, 10, { n: 2, drevo: 1, s: HNE }],
  ['Kôlňa pri lúke', 'kôlňa', [192903936, 488907902], [0.9342, -0.3568], 875.5, 9.2, 6.1, 3.6, 6.6, { n: 1, drevo: 1, dv: 'S', kom: 0 }],
]) daj(nazov, druh, p, os, nm, L, Q, o.n, (t) => { const S = stav()(t); dom(S, L, Q, ye, yr, o); return S; });

// --- Ural: ubytovňa s dvoma vysokými krídlami a nízkou spojovacou halou.
daj('Ural', 'ubytovňa', [192803359, 488895342], [0.9933, -0.1156], 799.4, 74.8, 22, 4, (t) => {
  const S = stav({ vs: 0.7 })(t), C = 0xe2d7b4; for (const [a, b, z0, z1] of [[-37.4, -24.4, -8.4, 11], [4.1, 15.5, -11, 2.6]]) { S.stena(a, b, z0, z1, 14.4, C); S.sedlo(1, z0, z1, a, b, 14.4, 17.4, { c: SIV, st: C }); for (let i = 0; i < 4; i++) { const y = F + 1.9 + i * 3.4; for (const d of ['N', 'S']) okna(S, d, d === 'N' ? z0 : z1, a, b, y, 1.4, 1.5, 3, 0); for (const d of ['Z', 'V']) if (i > 1 || (d === 'Z') === (a < 0)) okna(S, d, d === 'Z' ? a : b, z0, z1, y, 1.5, 1.5, Math.round((z1 - z0) / 3.4), 0); } }
  S.stena(-24.4, 37.4, 2, 11, 5.2, 0xdcd6c6); S.plocha(-24.4, 37.4, 2, 11, 5.2, { c: 0x8d8a82 }); okna(S, 'S', 11, -24, 37, F + 2.9, 2.6, 2.2, 15, 0, { n: 3 }); okna(S, 'N', 2, -24, 3.6, F + 2.9, 2.2, 1.6, 7, 0, { n: 3 }); okna(S, 'N', 2, 16, 37, F + 2.9, 2.2, 1.6, 6, 0, { n: 3 }); S.dvere('N', 2, -12, 2, 2.5, { sklo: 1 }); return S;
});

// --- Pramene.
/** drevený altán so štítmi do n strán; v = zasklené polia, c = farba dreva */
const altan = (S, r, h, n, v, c, s = CER, z = 0) => { const P = (i, q = r) => { const a = (i + 0.5) * 2 * PI / n; return [Math.cos(a) * q, z + Math.sin(a) * q]; }; S.b.rod([0, -0.8, z], [0, F, z], r + 0.35, 0x8d887c, n * 2);
  for (let i = 0; i < n; i++) { const a = P(i), b = P(i + 1), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = Math.hypot(b[0] - a[0], b[1] - a[1]), ry = -Math.atan2(b[1] - a[1], b[0] - a[0]), A = P(i, r + 0.45), B = P(i + 1, r + 0.45), M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], q = 0.45; kv(S, a[0] - 0.08, a[0] + 0.08, F, F + h, a[1] - 0.08, a[1] + 0.08, TMA);
    if (i !== v.dvere) { S.b.box(m[0], F + 0.45, m[1], l - 0.1, 0.9, 0.1, c, ry); if (v.sklo) S.b.box(m[0], F + 1.55, m[1], l - 0.1, 1.2, 0.05, 0x56666a, ry).box(m[0], F + 1.55, m[1], 0.06, 1.2, 0.1, c, ry); } S.b.box(m[0], F + h - 0.2, m[1], l, 0.42, 0.12, c, ry);
    const T1 = [0, F + h + r * 0.95, z], t = [M[0], F + h + 0.95, M[1]], C2 = [M[0] * q, F + h + 0.95, z + (M[1] - z) * q]; for (const [e, f, g] of [[[A[0], F + h, A[1]], t, C2], [[B[0], F + h, B[1]], C2, t]]) { S.b.tri(e, f, g, s); S.b.tri(e, g, f, s); } for (const [e, f, g] of [[[A[0], F + h, A[1]], C2, T1], [[B[0], F + h, B[1]], T1, C2]]) { S.b.tri(e, f, g, s); S.b.tri(e, g, f, s); } S.stit([[A[0], F + h, A[1]], [B[0], F + h, B[1]], t], c); }
  S.b.rod([0, F + h + r * 0.9, z], [0, F + h + r * 0.95 + 0.7, z], 0.06, TMA, 6); };
/** kamenná studnička s vývodom a pohárikmi */
const studnicka = (S, x, z, nap, o = 0) => { S.b.rod([x, F, z], [x, F + 0.75, z], 0.55, 0x9d978a, 12).rod([x, F + 0.75, z], [x, F + 0.77, z], 0.42, 0x4d7076, 12).rod([x, F + 0.7, z], [x, F + 1.35, z], 0.07, 0xa9adac, 8).rod([x, F + 1.3, z], [x + 0.3, F + 1.15, z], 0.035, 0xa9adac, 6).rod([x + 0.3, F + 1.15, z], [x + 0.3, F + 0.78, z], 0.012, 0xc7dde2, 4); };
const pramen = (n, p, os, nm, r, model, x = {}) => daj('prameň ' + n, 'minerálny prameň', p, os, nm, 2 * r, 2 * r, 1, model, x);
pramen('Žofia', [192861153, 488877366], [0.1631, -0.9866], 840, 2.6, (t) => { const S = stav()(t); altan(S, 2.5, 2.35, 6, { sklo: 1, dvere: 4 }, 0xc9963a, 0x86503f); studnicka(S, 0, 0); S.tab('ŽOFIA', 1.3, 0.3, 0, F + 2.62, -2.62, PI, { bg: '#c9963a', fg: '#3d2c22' }); S.lavicka(-3.6, -2.6); S.kos(3.4, -2.2); return S; });
pramen('Vojtech', [192853637, 488889088], [0.5236, -0.852], 828.9, 5, (t) => { // dva strmé štíty do uhla
  const S = stav({ vs: 0.3 })(t); for (const [x0, x1, z0, z1, o] of [[-5.2, 0.6, -4.8, 0.4, 0], [-2, 3.2, -2, 4.6, 1]]) { o ? S.sedlo(1, z0, z1, x0, x1, F + 1.2, F + 4.8, { st0: 0, st: 0xb98d55, pe: 0.5, pr: 0.7, c: 0x8d3f35 }) : S.sedlo(0, x0, x1, z0, z1, F + 1.2, F + 4.8, { st1: 0, st: 0xb98d55, pe: 0.5, pr: 0.7, c: 0x8d3f35 }); } S.stena(-5.1, -2, -4.7, 0.3, F + 1.2, BIE); S.stena(-1.9, 3.1, 1.6, 4.5, F + 1.2, BIE); S.okno('S', 4.6, 0.6, F + 2.5, 1.6, 1.8, { par: 0 }); S.okno('Z', -5.2, -2.2, F + 2.5, 1.6, 1.8, { par: 0 }); studnicka(S, 1.6, -0.4); studnicka(S, -0.6, -3); S.tab('VOJTECH', 1.6, 0.32, 0.6, F + 1.45, 4.72, 0, { bg: '#b98d55', fg: '#3d2c22' }); S.lavicka(5, 0); return S; }, { plocha: [-7, 7, -6.5, 6.5] });
pramen('Jozef', [192855173, 488878556], [1, 0], 835.2, 1.8, (t) => { const S = stav()(t); altan(S, 1.7, 2.3, 6, { dvere: 4 }, 0x7c5a3c); studnicka(S, 0, 0); S.tab('JOZEF', 1.1, 0.28, 0, F + 2.55, -1.85, PI, { bg: '#7c5a3c', fg: '#efe6cf' }); S.lavicka(-3, 0); return S; });
pramen('Antonín', [192861557, 488875629], [0.9, 0.44], 839.9, 2.4, (t) => { const S = stav()(t); altan(S, 2.3, 2.3, 8, { dvere: 5 }, BIE); studnicka(S, 0, 0); S.tab('ANTONÍN', 1.4, 0.3, 0, F + 2.55, -2.5, PI, { bg: '#b98d55', fg: '#3d2c22' }); S.lavicka(3.6, -1.6); return S; });

// --- Park: jazierko obložené kameňom a pamätník SNP z roku 1963.
daj('jazierko', 'jazierko v parku', [192854805, 488899581], [0.857, -0.515], 832.7, 22, 10, 1, (t) => { const S = stav()(t), N = 26, P = (i) => { const a = i * 2 * PI / N, r = 1 + 0.13 * Math.sin(3 * a + 1) + 0.07 * Math.cos(5 * a); return [Math.cos(a) * 9.4 * r, Math.sin(a) * 4.1 * r]; };
  for (let i = 0; i < N; i++) { const a = P(i), b = P(i + 1), l = Math.hypot(b[0] - a[0], b[1] - a[1]); S.b.tri([0, F + 0.02, 0], [b[0], F + 0.02, b[1]], [a[0], F + 0.02, a[1]], 0x33453f); S.b.box((a[0] + b[0]) / 2, F, (a[1] + b[1]) / 2, l + 0.15, 0.55 + (i % 3) * 0.08, 0.6, [0xb0a893, 0x9d9684, 0xbdb5a2][i % 3], -Math.atan2(b[1] - a[1], b[0] - a[0])); if (i % 4 === 1 && !MOB) for (let k = 0; k < 7; k++) S.b.rod([a[0] * 0.88 + (k - 3) * 0.08, F, a[1] * 0.88], [a[0] * 0.88 + (k - 3) * 0.14, F + 0.7 + (k % 3) * 0.2, a[1] * 0.88 + (k % 2) * 0.1], 0.02, 0x4f7238, 3); }
  S.lavicka(-4, -5.6, { s: 1 }); S.lavicka(3, -5.6, { s: 1 }); lampy(S, [[-10.6, -4.6]]); return S; }, { casti: [], plocha: [-11.5, 11.5, -5.6, 5.6], zem: 0.12 });
daj('pamätník SNP', 'pamätník', [192857127, 488904073], [0.94, -0.34], 831.9, 16, 14, 1, (t) => { const S = stav()(t), H = 13; S.dlazba(-8, 8, -7, 7, { c: 0xa8a499 }); for (let i = 0; i < 3; i++) kv(S, -2.6 + i * 0.5, 2.6 - i * 0.5, F, F + 0.2 * (i + 1), -2.6 + i * 0.5, 2.6 - i * 0.5, 0x8f8b80);
  const P = (r, y, k) => { const a = PI / 2 + k * 2 * PI / 3; return [Math.cos(a) * r, y, Math.sin(a) * r]; }; for (let j = 0; j < 6; j++) { const y0 = F + 0.6 + (H - 0.6) * j / 6, y1 = F + 0.6 + (H - 0.6) * (j + 1) / 6, r0 = 1.25 - 1.15 * j / 6, r1 = 1.25 - 1.15 * (j + 1) / 6; for (let k = 0; k < 3; k++) { S.b.quad(P(r0, y0, k), P(r1, y1, k), P(r1, y1, k + 1), P(r0, y0, k + 1), j % 2 ? 0x8d9194 : 0x7e8387); S.b.quad(P(r0, y0, k + 1), P(r1, y1, k + 1), P(r1, y1, k), P(r0, y0, k), 0x858a8d); } }
  for (let j = 0; j < 4; j++) S.na('N', -0.62 + j * 0.08, 0, F + 1.7 + j * 1.35, 0.03, 1.1 - j * 0.18, 1, 0.1, 0x5f5a50); S.lavicka(-6, -5.6, { s: 1 }); S.lavicka(6, -5.6, { s: 1 }); lampy(S, [[-7, 6], [7, 6]]); return S; }, { casti: [], plocha: [-8.6, 8.6, -7.6, 7.6] });

// okolie parku v metroch na východ a sever od bodu 19,2838 48,8895: spevnené plochy pri vchodoch a prameňoch, lavičky, kvetináče a lampy pri chodníkoch
const geo = ([x, y]) => [Math.round(192838000 + x * 136.626), Math.round(488895000 + y * 89.831)], pas = (L) => [...L, L[0]].map(geo), kr = (x, y, r, n = 14) => pas(Array.from({ length: n }, (_, i) => [x + Math.cos(i * 2 * PI / n) * r, y + Math.sin(i * 2 * PI / n) * r]));
const PROM = [[77, 38], [87, 10], [95, -14], [103, -42], [106, -70]], vedla = (t, d) => { const q = t * (PROM.length - 1), i = Math.min(PROM.length - 2, q | 0), f = q - i, [a, b] = PROM[i], [c, e] = PROM[i + 1], l = Math.hypot(c - a, e - b); return [a + (c - a) * f - (e - b) / l * d, b + (e - b) * f + (c - a) / l * d]; };
// --- Kaplnka sv. Ondreja a stromy areálu (src/korytnica-priroda.js, robí ich vlákno Stromy a objekty).
{ const a = KAPLNKA.smer * PI / 180; T.push({ nazov: 'Korytnica, kaplnka sv. Ondreja', druh: 'kaplnka', p: [KAPLNKA.lon, KAPLNKA.lat], os: [-Math.cos(a), -Math.sin(a)], podlazia: 1, zem: 0, nm: 825.5, plocha: [-4, 4, -5.8, 7], obrys: obd(-3.1, 3.1, -5, 4.4), casti: [[-3.1, 3.1, -5, 4.4]], stred: [0, 0], postav: (_, t) => { const S = stav()(t); return spolu(S, [kaplnka()]); } }); }
const OKOLIE = {
  stromy: (land, xy) => pridajStromy(land, xy, STROMY),
  dlazba: [pas([[108, -103], [113.5, -103], [113, -112], [107.5, -112]]), kr(125.5, -183, 5), kr(172, -215, 4.6), pas([[106.5, -60], [110, -58], [112, -72], [107, -74]]), pas([[80, 66], [86, 69], [82, 80], [76.5, 77]])],
  veci: [...[0.12, 0.34, 0.56, 0.78].flatMap((t) => [{ t: 'lavicka', p: geo(vedla(t, 2.6)), a: 252 }, { t: 'kvetinac', p: geo(vedla(t + 0.03, 2.6)), l: 0.9, k: 1 }]), ...[0.02, 0.24, 0.46, 0.68, 0.92].map((t) => ({ t: 'lampa', p: geo(vedla(t, -2.4)), h: 5, a: 70 })), { t: 'kvetinac', p: geo([111.5, -104]), l: 1.6 }, { t: 'kvetinac', p: geo([111, -111]), l: 1.6 }],
};
// --- Konečná stanica Korytničky pod kúpeľmi. Výpravná budova stojí dodnes, stáli tu aj záchody a nákladisko. Pôdorysy budov sú z mapy, výšky z merania.
// Odhad: členenie okien a farby výpravnej budovy, celý sklad s rampou (poloha pri koľaji, rozmery). Dnešnú halu na mieste nákladiska model vynecháva.
const ST = (x, y) => [Math.round(192654000 + x * 136.626), Math.round(488904000 + y * 89.831)], pasST = (L) => [...L, L[0]].map((q) => ST(...q));
const ZAST = { dlazba: [pasST([[21.6, 91.4], [36.6, 110.8], [43.2, 107.4], [39.6, 100], [29.4, 80], [22.6, 66], [19.4, 67.4]]), pasST([[7.4, 41.6], [15.4, 61.2], [4.4, 66], [-5.4, 58], [-9, 44]])], veci: [{ t: 'lampa', p: ST(23.6, 86), h: 5, a: 130 }, { t: 'lampa', p: ST(37.4, 107.6), h: 5, a: 130 }, { t: 'kvetinac', p: ST(27.4, 97.6), l: 1.2, k: 1 }] };
daj('výpravná budova Korytničky', 'výpravná budova', ST(23.4, 105.55), [0.6134, -0.7898], 724.6, 23.8, 10.9, 2, (t) => {
  const S = stav({ vs: 0.5 })(t), YE = 5.1, YR = 9.4, C = 0xe6d6ae; S.stena(-11.9, 11.9, -5.45, 5.45, YE, C); S.sedlo(0, -11.9, 11.9, -5.45, 5.45, YE, YR, { c: HNE, st: TMA, pe: 0.9, pr: 0.7 }); kv(S, -12, 12, YE - 0.35, YE - 0.1, -5.55, 5.55, 0xf0ede4);
  for (const x of [-9.8, -7.2, -1.6, 4.6, 7.2, 9.8]) okn(S, 'S', 5.45, x, F + 2.1, 1.1, 1.6, 0x4d6a4a); okna(S, 'N', -5.45, -11, 11, F + 2.1, 1.1, 1.5, 7, 0x4d6a4a); for (const d of ['Z', 'V']) { const k = d === 'Z' ? -11.9 : 11.9; okna(S, d, k, -4.4, 4.4, F + 2.1, 1.1, 1.5, 2, 0x4d6a4a); okna(S, d, k * 1.004, -1.6, 1.6, YE + 1.5, 1, 1.2, 2, 0); }
  S.dvere('S', 5.45, -4.4, 1.3, 2.4, { sklo: 1 }); S.dvere('S', 5.45, 1.6, 1.2, 2.4); S.pult(-11.2, 11.2, 5.4, F + 3.95, 8, F + 3.35, { c: HNE }); for (const x of [-10.8, -5.4, 0, 5.4, 10.8]) S.stlp(x, 7.7, F + 3.35); // drevený prístrešok k nástupišťu
  S.tab('KORYTNICA KÚPELE', 5.2, 0.6, 0, F + 3.1, 8.02, 0, { bg: '#f4f1e6', fg: '#26221d' }); S.tab('ČAKÁREŇ', 1.3, 0.28, -4.4, F + 2.75, 5.56, 0, { bg: '#e6d6ae', fg: '#3d2c22' }); S.lavicka(-8.4, 6.3, { s: 1 }); S.lavicka(6, 6.3, { s: 1 }); S.kos(-2.6, 6.4); S.komin(-5, -0.8, YE, YR + 1); S.komin(6, -0.8, YE, YR + 1); return S;
}, { plocha: [-13, 13, -6.6, 8.2], okolie: () => ZAST, skryte: [[-61.3, 28]] });
daj('stanica Korytničky, záchody', 'záchody', ST(41.1, 126.5), [0.7746, 0.6325], 724, 5, 4.2, 1, (t) => { const S = stav()(t); dom(S, 5, 4.2, 2.7, 4.4, { n: 1, drevo: 1, s: HNE, kom: 0, dv: 'S' }); return S; }, { plocha: [-3, 3, -2.6, 2.6] });
daj('sklad Korytničky', 'sklad s rampou', ST(9.7, 58), [0.382, -0.924], 725, 14, 11, 1, (t) => { // drevený sklad, na rampe debny s minerálnou vodou pripravené na vlak
  const S = stav({ vs: 0.9 })(t), R = 1.1, YE = R + 3.3; kv(S, -7, 7, -1.5, R, -5.5, 1.6, KAM); kv(S, -7.4, 7.4, -1.5, R, 1.6, 5.4, 0x8f8a7e); kv(S, -7.4, 7.4, R - 0.02, R + 0.05, 1.6, 5.45, 0x6f5a44); obklad(S, -6.9, 6.9, -5.4, 1.5, R, YE, 0x59422f, 0x6d533c); S.sedlo(0, -7, 7, -5.5, 5, YE, YE + 2.6, { c: SIV, st: TMA, pe: 0.5, pr: 0.6 });
  for (const x of [-6.6, -2.2, 2.2, 6.6]) S.stlp(x, 4.9, YE - 0.1); for (const x of [-3.6, 3.6]) { kv(S, x - 1.15, x + 1.15, R, R + 2.5, 1.5, 1.6, 0x3f4f3e); for (const q of [-0.55, 0.55]) kv(S, x + q - 0.04, x + q + 0.04, R, R + 2.5, 1.6, 1.64, 0x2c382c); } for (let i = 0; i < 4; i++) kv(S, 7.4, 7.4 + 0.32 * (4 - i), 0, R * (i + 0.6) / 4, 2, 3.4, 0x9b968b);
  for (let i = 0; i < (MOB ? 3 : 9); i++) for (let j = 0; j < 2 + i % 3; j++) { const x = -1.4 + (i % 5) * 0.6, z = 2.1 + (i > 4 ? 0.5 : 0), y = R + 0.05 + j * 0.3; kv(S, x, x + 0.52, y, y + 0.28, z, z + 0.4, j % 2 ? 0xb08a56 : 0x9c7848); if (j === 1 + i % 3) for (let k = 0; k < 3; k++) S.b.rod([x + 0.1 + k * 0.16, y + 0.2, z + 0.2], [x + 0.1 + k * 0.16, y + 0.42, z + 0.2], 0.045, 0x2f6a3c, 6); }
  lampy(S, [[-5, 5.2]]); return S;
}, { plocha: [-8, 9, -6.6, 5.6], skryte: [[14, -6.5], [0, 0]] });

export const KORYTNICA_VSETKO = T;
export const KORYTNICA_STAVBY = ZAP ? T : [];
