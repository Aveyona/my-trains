// Modely malých lietadiel podľa skutočných rozmerov (src/planes/lietadla.js). Počiatok je na zemi pod ťažiskom, nos smeruje k −z, +x je pravé krídlo, jednotka meter.
// Trup je ťahaný cez rezy, krídla a chvost cez profily NACA, všetko s hladkými normálami a farbou vrcholov. Používa ho Hangár aj let. Pomocné funkcie berie aj vrtulnik3d.js.
import * as THREE from 'three';
import { Builder } from '../build.js';
import { najdiLietadlo } from './lietadla.js';
import { Doska, sestica, sklo } from './pristroje3d.js';

const _f = new THREE.Color(), RAD = Math.PI / 180, GUMA = 0x17181a, TMAVA = 0x24272b, HLINIK = 0xb4b9be;
const krat = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], mimo = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const lin = (a, b, f) => a + (b - a) * f;

/** Sieť bodov P[i][j] premení na trojuholníky s hladkými normálami. kam(i, j) vráti [skladačka, farba] pre štvorec medzi bodmi i, i+1 a j, j+1, alebo nič (diera).
 *  obal = posledný stĺpec nadväzuje na prvý, naopak = líce je na opačnej strane. */
export function mriezka(P, kam, obal, naopak) {
  const n = P.length, m = P[0].length, N = [], k = naopak ? -1 : 1;
  for (let i = 0; i < n; i++) { N.push([]); for (let j = 0; j < m; j++) { const u = mimo(P[Math.min(n - 1, i + 1)][j], P[Math.max(0, i - 1)][j]), v = mimo(P[i][obal ? (j + 1) % m : Math.min(m - 1, j + 1)], P[i][obal ? (j - 1 + m) % m : Math.max(0, j - 1)]), c = krat(u, v), l = Math.hypot(...c); N[i].push(l > 1e-9 ? [c[0] / l * k, c[1] / l * k, c[2] / l * k] : null); } }
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < (obal ? m : m - 1); j++) {
    const q = kam(i, j); if (!q) continue; const [b, col] = q, J = (j + 1) % m, A = [[i, j], [i + 1, j], [i + 1, J], [i, J]], T = naopak ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]; _f.set(col);
    for (let t = 0; t < 6; t += 3) { const a = P[A[T[t]][0]][A[T[t]][1]], e = P[A[T[t + 1]][0]][A[T[t + 1]][1]], c = P[A[T[t + 2]][0]][A[T[t + 2]][1]], pl = krat(mimo(e, a), mimo(c, a)), l = Math.hypot(...pl); if (l < 1e-12) continue;
      for (const s of [T[t], T[t + 1], T[t + 2]]) { const p = P[A[s][0]][A[s][1]], nn = N[A[s][0]][A[s][1]] || [pl[0] / l, pl[1] / l, pl[2] / l]; b.p.push(p[0], p[1], p[2]); b.n.push(nn[0], nn[1], nn[2]); b.c.push(_f.r, _f.g, _f.b); } }
  }
}
/** Rezy trupu na body. Rez: z, y0 = spodok, y1 = vrch, w = polovica šírky, n = hranatosť (2 elipsa, viac = hranatejší), m = v akej výške je najširší (0 až 1),
 *  sk = sklon rezu (z rastie s výškou), ob = o koľko je rez na bokoch ďalej vzadu než v strede. K bodov po obvode, prvý je hore v strede, ďalej cez pravý bok. T = premena bodu. */
export function rezy(R, K, T) {
  return R.map((r) => { const yc = r.y0 + (r.y1 - r.y0) * (r.m === undefined ? 0.5 : r.m), e = 2 / (r.n || 2.5), o = []; for (let j = 0; j < K; j++) { const a = j / K * Math.PI * 2, s = Math.sin(a), c = Math.cos(a), x = r.w * Math.sign(s) * Math.abs(s) ** e, y = yc + (c > 0 ? r.y1 - yc : yc - r.y0) * Math.sign(c) * Math.abs(c) ** e, p = [x, y, r.z + (r.sk || 0) * (y - yc) + (r.ob || 0) * (x / r.w) ** 2]; o.push(T ? T(p) : p); } return o; });
}
/** veko na konci trupu: vejár z bodov rezu do stredu */
export function veko(b, O, col, dopredu) { const s = [0, 0, 0]; for (const p of O) for (let q = 0; q < 3; q++) s[q] += p[q] / O.length; for (let j = 0; j < O.length; j++) { const a = O[j], e = O[(j + 1) % O.length]; if (dopredu) b.tri(s, e, a, col); else b.tri(s, a, e, col); } }
/** profil NACA so štyrmi číslicami: hrúbka t a prehnutie m (najviac v 40 % hĺbky); vráti body [u, y] od odtokovej hrany vrchom k nábežnej a spodkom späť */
function profil(U, t, m) {
  const p = 0.4, h = (u) => 5 * t * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4), s = (u) => (u < p ? m / (p * p) * (2 * p * u - u * u) : m / ((1 - p) ** 2) * (1 - 2 * p + 2 * p * u - u * u)), o = [];
  for (let j = U.length - 1; j >= 0; j--) o.push([U[j], s(U[j]) + h(U[j]), 1]); for (let j = 1; j < U.length; j++) o.push([U[j], s(U[j]) - h(U[j]), 0]); return o;
}
/** Nosná plocha z rezov S: s = poloha pozdĺž rozpätia, zle = nábežná hrana, c = hĺbka, y = výška, tw = nastavenie v stupňoch, t = hrúbka, m = prehnutie.
 *  M(s, z, y, rez) dá bod v priestore, kam(i, u, vrch) farbu pásu medzi rezmi i a i+1 v hĺbke u. */
export function plocha(S, U, M, kam, naopak) {
  const B = S.map((r) => profil(U, r.t === undefined ? 0.12 : r.t, r.m || 0)), P = S.map((r, i) => B[i].map(([u, y]) => M(r.s, r.zle + u * r.c, (r.y || 0) + y * r.c + (0.25 - u) * r.c * Math.sin((r.tw || 0) * RAD), r)));
  mriezka(P, (i, j) => { const a = B[0][j], e = B[0][j + 1]; return kam(i, (a[0] + e[0]) / 2, j < U.length - 1); }, false, naopak);
}
/** sploštená tyč medzi dvoma bodmi: hl = rozmer v smere letu, hr = hrúbka (vzpery, nohy podvozku) */
export function vzpera(b, A, E, hl, hr, col, seg = 12) { const a = new THREE.Vector3(...A), e = new THREE.Vector3(...E), y = e.clone().sub(a), l = y.length(); y.normalize(); const x = new THREE.Vector3().crossVectors(y, new THREE.Vector3(0, 0, 1)).normalize(), z = new THREE.Vector3().crossVectors(x, y); b.geo(new THREE.CylinderGeometry(1, 1, 1, seg), col, new THREE.Matrix4().makeBasis(x.multiplyScalar(hr / 2), y.multiplyScalar(l), z.multiplyScalar(hl / 2)).setPosition(a.add(e).multiplyScalar(0.5))); }
/** koleso s diskom, os je vodorovná naprieč */
export function koleso(b, [x, y, z], r, sir, disk = HLINIK) { b.rod([x - sir / 2, y, z], [x + sir / 2, y, z], r, GUMA, 22).rod([x - sir / 2 - 0.004, y, z], [x + sir / 2 + 0.004, y, z], r * 0.52, disk, 14); }
/** kryt kolesa v tvare kvapky */
export function kryt(b, [x, y, z], r, sir, col, K = 16) { const R = [[-1.75, 0.03, 0.2], [-1.55, 0.45, 0.62], [-0.9, 0.85, 0.92], [0, 1, 1], [1, 0.9, 0.9], [2, 0.55, 0.6], [2.75, 0.03, 0.12]].map(([dz, w, h]) => ({ z: z + dz * r, y0: y - r * 0.5 * h, y1: y + r * (0.45 + 0.75 * h), w: sir * w, n: 2.3 })), P = rezy(R, K, (p) => [p[0] + x, p[1], p[2]]); mriezka(P, () => [b, col], true); }
/** list vrtule: polomer R, najväčšia hĺbka c; os otáčania je z, list mieri hore a je pootočený o uhol u */
export function list(b, R, c, u, col, konc) {
  const ku = Math.cos(u), su = Math.sin(u);
  const S = [[0.1, 0.6, 58, 0.55], [0.22, 0.85, 42, 0.24], [0.4, 1, 30, 0.13], [0.6, 0.98, 23, 0.09], [0.8, 0.85, 17, 0.07], [0.93, 0.62, 14, 0.06], [0.985, 0.38, 13, 0.05], [1, 0.12, 13, 0.04]].map(([s, h, be, t]) => ({ s: s * R, c: c * h, zle: -c * h / 2, t, be: be * RAD }));
  plocha(S, [0, 0.03, 0.1, 0.25, 0.45, 0.7, 0.9, 1], (s, q, y, r) => { const C = Math.cos(r.be), Si = Math.sin(r.be), x = q * C - y * Si; return [x * ku - s * su, x * su + s * ku, -(q * Si + y * C)]; }, (i) => [b, i >= 5 ? konc : col], true);
}

/** sedadlo s operadlom a opierkou hlavy: x, výška sedáku, z predného okraja sedáku */
const tm = (c, f) => _f.setHex(c).multiplyScalar(f).getHex(), _m4 = new THREE.Matrix4();
/** krivá rúrka cez body B so zaoblenými spojmi */
function kriva(b, B, r, col, seg = 8) { for (let i = 0; i + 1 < B.length; i++) b.rod(B[i], B[i + 1], r, col, seg); for (const p of B) b.geo(new THREE.SphereGeometry(r, seg, 6), col, new THREE.Matrix4().makeTranslation(p[0], p[1], p[2])); return b; }
/** sedadlo: sedák so zaoblenou prednou hranou a bočnicami, tvarované operadlo so švami, opierka hlavy na dvoch tyčkách a pás */
function sedadlo(b, x, y, z, col, sir = 0.42, vys = 0.64) { const t = tm(col, 0.74), sv = tm(col, 0.5), zo = (hh) => z + 0.203 + (hh - vys / 2) * 0.141;
  b.box(x, y, z + 0.02, sir, 0.1, 0.4, col).rod([x - sir / 2 + 0.01, y, z - 0.18], [x + sir / 2 - 0.01, y, z - 0.18], 0.05, col, 10).box(x, y + vys / 2 + 0.04, z + 0.25, sir, vys, 0.09, col, 0, -0.14).rod([x - sir / 2 + 0.01, y + vys + 0.035, z + 0.295], [x + sir / 2 - 0.01, y + vys + 0.035, z + 0.295], 0.045, col, 10);
  for (const q of [-1, 1]) b.box(x + q * (sir / 2 - 0.028), y + 0.03, z + 0.02, 0.056, 0.1, 0.4, t).box(x + q * (sir / 2 - 0.028), y + vys / 2 + 0.04, z + 0.232, 0.056, vys * 0.92, 0.1, t, 0, -0.14).rod([x + q * 0.06, y + vys + 0.03, z + 0.3], [x + q * 0.06, y + vys + 0.13, z + 0.315], 0.008, HLINIK, 6);
  for (const f of [0.3, 0.58]) b.box(x, y + 0.04 + vys * f, zo(vys * f), sir - 0.12, 0.007, 0.008, sv, 0, -0.14); b.box(x, y + 0.052, z - 0.02, sir - 0.12, 0.006, 0.007, sv);
  b.box(x, y + vys + 0.19, z + 0.325, sir * 0.55, 0.15, 0.075, col, 0, -0.1).rod([x - sir * 0.24, y + vys + 0.265, z + 0.333], [x + sir * 0.24, y + vys + 0.265, z + 0.333], 0.037, col, 8);
  b.box(x + sir * 0.18, y + vys * 0.55, zo(vys * 0.5) - 0.004, 0.045, vys * 0.95, 0.006, 0x1c1d1f, 0, -0.14).box(x + sir / 2 - 0.02, y + 0.07, z + 0.12, 0.03, 0.05, 0.05, 0x8a8d90); }

/** Pohyblivé riadenie v kabíne. c = { volant: [[x, y, z]], knipl: [[x, y päty, z, dĺžka]], pedale: [[x, y, z]], plyn: [[x, y, z, farba]] }. Každý kus je vlastná sieť okolo svojho čapu p,
 *  hýbe ním Lietadlo3D.kormidla(): volant sa točí a zasúva, knipel sa nakláňa, pedále idú proti sebe, páka plynu dopredu. */
function ovladanie(R, c) {
  for (const [x, y, z] of c.volant || []) { const b = new Builder(); b.rod([0, 0, -0.3], [0, 0, 0], 0.013, 0x9a9da0, 10).geo(new THREE.CylinderGeometry(0.036, 0.03, 0.032, 18), 0x1a1b1d, new THREE.Matrix4().makeRotationX(Math.PI / 2).setPosition(0, 0, 0.008)); for (const q of [-1, 1]) { kriva(b, [[0, -0.004, 0.012], [q * 0.06, -0.016, 0.012], [q * 0.102, -0.006, 0.013], [q * 0.126, 0.026, 0.016]], 0.0105, 0x1a1b1d); kriva(b, [[q * 0.126, 0.026, 0.016], [q * 0.134, 0.07, 0.021], [q * 0.128, 0.112, 0.026]], 0.0165, 0x0e0f10, 10); b.rod([q * 0.13, 0.1, 0.03], [q * 0.13, 0.1, 0.046], 0.006, 0xb8221c, 6); } /* rohatý volant: náboj, zaoblené ramená, hrubšie rukoväte s tlačidlom vysielania */ R.push({ b, p: [x, y, z], druh: 'volant' }); }
  for (const [x, y, z, l = 0.4] of c.knipl || []) { const b = new Builder(); b.rod([0, 0, 0], [0, l, -0.03], 0.011, 0x8f9296, 8).geo(new THREE.CylinderGeometry(0.016, 0.05, 0.08, 12), 0x141516, new THREE.Matrix4().makeTranslation(0, 0.04, 0)); kriva(b, [[0, l - 0.01, -0.03], [0, l + 0.05, -0.036], [0, l + 0.095, -0.05]], 0.019, 0x0e0f10, 10); b.rod([0, l + 0.1, -0.05], [0, l + 0.115, -0.058], 0.007, 0xb8221c, 6); /* manžeta pri podlahe, tvarovaná rukoväť s tlačidlom */ R.push({ b, p: [x, y, z], druh: 'knipl' }); }
  for (const [x, y, z] of c.pedale || []) for (const q of [-1, 1]) { const b = new Builder(); b.box(0, 0, 0, 0.09, 0.13, 0.02, 0x3a3d41, 0, -0.5).rod([0, -0.02, 0], [0, -0.16, -0.05], 0.01, 0x2a2c2f, 6); R.push({ b, p: [x + q * 0.11, y, z], druh: 'pedal', k: q }); }
  for (const [x, y, z, col = 0x101214] of c.plyn || []) { const b = new Builder(); b.rod([0, 0, -0.12], [0, 0, 0], 0.006, HLINIK, 6).geo(new THREE.SphereGeometry(0.019, 12, 8), col, new THREE.Matrix4().makeScale(1, 1, 0.75).setPosition(0, 0, 0.012)); R.push({ b, p: [x, y, z], druh: 'plyn' }); }
  return R;
}
/** výstelka kabíny: vnútorný poťah medzi rezmi i0 až i1 kúsok pod plechom, okná ostávajú voľné; bez nej je zvnútra vidieť rub laku vo farbách náteru */
/** Výstelka kabíny: vnútorná sieť trupu v pásoch (strop, bok pri oknách, čalúnený spodok, koberec) so švami, okolo okien rámy, o.stlpiky = rezy so stĺpikom medzi sklami, o.dvere = [rez od, rez do] obrys dverí s opierkou a kľučkou. */
function vystelka(mat, R, K, okno, i0, i1, col = 0x8d8a82, o = {}) { const J = (j) => Math.round(j * K / 40), P = rezy(R.slice(i0, i1 + 1).map((r) => ({ ...r, w: r.w - 0.022, y0: r.y0 + 0.02, y1: r.y1 - 0.028 })), K), zr = (j) => Math.min(j, K - 1 - j), md = (j) => ((j % K) + K) % K, ok = (i, j) => i >= 0 && i < P.length - 1 && !!okno(i + i0, zr(md(j))), RAM = o.ram || 0x2a2c2f, bok = o.bok || tm(col, 0.7), sev = tm(col, 0.45);
  mriezka(P, (i, j) => { if (ok(i, j)) return null; const q = zr(j); return [mat, q < J(5) ? o.strop || col : q < J(10) ? col : q < J(15) ? bok : 0x34363a]; }, true, true);
  for (let i = 0; i < P.length - 1; i++) for (let j = 0; j < K; j++) { const a = P[i][j], b = P[i][md(j + 1)], c = P[i + 1][j], d = P[i + 1][md(j + 1)];
    if (ok(i, j)) { if (!ok(i, j + 1)) mat.rod(b, d, 0.017, RAM, 6); if (!ok(i, j - 1)) mat.rod(a, c, 0.017, RAM, 6); if (!ok(i + 1, j)) mat.rod(c, d, 0.017, RAM, 6); if (!ok(i - 1, j)) mat.rod(a, b, 0.017, RAM, 6); else if ((o.stlpiky || []).includes(i + i0)) mat.rod(a, b, 0.021, RAM, 6); continue; }
    const q = zr(j), h = j < K / 2; if (i > 0 && !ok(i - 1, j) && q >= J(2)) mat.rod(a, b, 0.0035, sev, 4); /* priečny šev */ if ((q === J(10) || q === J(15)) && !ok(i, h ? j - 1 : j + 1)) mat.rod(h ? a : b, h ? c : d, 0.006, sev, 4); /* pozdĺžna lišta */ }
  if (o.dvere) { const [a, e] = o.dvere.map((i) => i - i0), s = P[a][J(11)], t = P[e][J(11)], zs = (s[2] + t[2]) / 2, x = Math.min(Math.abs(s[0]), Math.abs(t[0])); for (const i of [a, e]) for (let j = 0; j < K; j++) { const q = zr(j); if (q >= J(3) && q < J(17) && !ok(i, j) && !ok(i - 1, j)) mat.rod(P[i][j], P[i][md(j + 1)], 0.007, 0x1d1e20, 4); }
    for (const q of [-1, 1]) mat.box(q * (x - 0.03), s[1] - 0.03, zs + 0.1, 0.07, 0.04, 0.34, tm(bok, 0.75)).rod([q * (x - 0.012), s[1] + 0.05, zs - 0.16], [q * (x - 0.012), s[1] + 0.05, zs - 0.07], 0.008, 0xb4b9be, 6).box(q * (x - 0.01), s[1] - 0.16, zs, 0.02, 0.1, 0.36, tm(bok, 0.6)); /* opierka ruky, kľučka, vrecko */ }
  const r = R[i0]; veko(mat, rezy([{ ...r, w: r.w - 0.02, y0: r.y0 + 0.02, y1: r.y1 - 0.02, ob: 0, sk: 0 }], K)[0], 0x1b1c1e); /* protipožiarna stena za doskou */ }
/** drobnosti na povrchu: statické výbojky na odtokovej hrane, antény a zábleskové svetlá; V = [[x, y, z]] konce výbojok, A = [[x, y, z, výška]] antény (záporná výška = dolu) */
function drobnosti(kov, lak, V, A, col) { for (const [x, y, z] of V || []) kov.rod([x, y, z], [x, y - 0.005, z + 0.14], 0.003, 0x1c1d1f, 4); for (const [x, y, z, h] of A || []) lak.box(x, y + h / 2, z + Math.abs(h) * 0.25, 0.012, Math.abs(h), Math.abs(h) * 0.55, col, 0, h > 0 ? -0.5 : 0.5); }

// ---------------------------------------------------------------- spoločná stavba lietadla z opisu
/** rez trupu pre stroj(): prah = výška spodku okien, v nej je rez najširší a ide ňou farebný pruh */
const rez = (prah) => (z, y0, y1, w, n = 2.6, o = {}) => ({ z, y0, y1, w, n, m: Math.max(0.3, Math.min(0.85, (prah - y0) / (y1 - y0))), ...o });
/** Lietadlo z opisu D: R = rezy trupu, okno(i, o, J) = je štvorec sklom (i = medzi rezmi i a i+1, o = poradie od vrchu zo 40), pruhOd = od ktorého rezu ide pruh, vstupy = tmavé otvory v kapote [x, y, šírka, výška],
 *  kr = krídlo { s: polrozpätie bez konca, y, vz: vzopätie °, zle, c, tw, t: [koreň, koniec], m, h: záves klapiek, kl: [od, do], kri: [od, do], konce: [[ds, dy, zle, c, t]], uhol: klapky ° },
 *  vod = vodorovná chvostová plocha { s, y, zle, c: [koreň, koniec], t, h }, kyl = rezy zvislej plochy, kylH, hl a pr = kolesá { x, z, r, sir, hore: [x, y] alebo [y, z] }, zatah = podvozok sa dá schovať,
 *  ostroha = { z, y: stred kolieska vo vodorovnej polohe, r, hore } pri stroji s ostrohovým kolesom (na zemi potom stojí chvostom dolu), vrt = { os, R, c, n, kuzel: [dĺžka, polomer] }, vnutro(mat, kov), tien, riad = riadenie v kabíne pre ovladanie().
 *  Krídelká, výškovka a smerovka sú vlastné siete so závesom (hyb), nohy zaťahovacieho podvozku tiež (nohy). */
function stroj(F, lod, D) {
  const lak = new Builder(), sklo = new Builder(), mat = new Builder(), kov = new Builder(), vr = new Builder(), pod = new Builder(), kl = [], K = lod ? 20 : 40, J = (j) => Math.round(j * K / 40), HR = [mat, 0x2a2d30];
  const P = rezy(D.R, K), zr = (j) => Math.min(j, K - 1 - j), n0 = P[0].reduce((a, p) => Math.min(a, p[2]), 9);
  mriezka(P, (i, j) => { const o = zr(j); if (D.okno(i, o, J)) return [sklo, F.kabina]; if (i >= D.pruhOd && o === J(10)) return [lak, F.pruh]; if (i >= D.pruhOd && o === J(11) && !lod) return [lak, F.prk]; return [lak, F.trup]; }, true);
  veko(lak, P[0], F.trup, true); veko(lak, P[P.length - 1], F.trup); for (const [x, y, w, h] of D.vstupy || []) mat.box(x, y, n0 - 0.002, w, h, 0.01, 0x0c0d0e);
  const k = D.kr, VZ = Math.tan(k.vz * RAD), ko = (s) => { const f = s / k.s; return { s, zle: lin(k.zle[0], k.zle[1], f), c: lin(k.c[0], k.c[1], f), y: k.y + s * VZ, tw: lin(k.tw[0], k.tw[1], f), t: lin(k.t[0], k.t[1], f), m: k.m }; }, kon = ko(k.s), hk = k.h;
  const VN = k.kl ? [k.kl[0], k.kl[1], k.kri[1]] : [k.kri[0], k.kri[1]], nk = VN.length + 1 /* poradie koncového rezu */, SK = [ko(0), ...VN.map(ko), kon, ...k.konce.map(([ds, dy, zle, c, t]) => ({ ...kon, s: k.s + ds, y: kon.y + dy, zle, c, t }))], UK = lod ? [0, 0.03, 0.1, 0.24, 0.45, hk, hk + 0.01, 1] : [0, 0.0125, 0.03, 0.06, 0.1, 0.16, 0.24, 0.33, 0.43, 0.53, (0.53 + hk) / 2, hk, hk + 0.01, (hk + 1.02) / 2, (hk + 3) / 4, 1];
  const hyb = [], ia = k.kl ? 2 : 1, kr0 = k.kl ? k.kl[1] : k.kri[0];
  for (const q of [-1, 1]) { const b = new Builder(), bk = new Builder(), zav = (s) => { const a = ko(s); return [q * s, a.y + 0.035 * a.c, a.zle + (hk + 0.005) * a.c]; }; if (k.kl) kl.push({ b, a: zav(k.kl[0]), e: zav(k.kl[1]), k: q }); hyb.push({ b: bk, a: zav(kr0), e: zav(k.kri[1]), k: q, druh: 'kri', uhol: 18 * RAD });
    plocha(SK, UK, (s, z, y) => [q * s, y, z], (i, u) => (u > hk && u < hk + 0.01 && i >= 1 && i < nk ? HR : [k.kl && i === 1 && u > hk + 0.01 ? b : i === ia && u > hk + 0.01 ? bk : lak, i >= nk ? F.pruh : F.kridlo]), q < 0);
    const e = SK[SK.length - 2]; lak.geo(new THREE.SphereGeometry(0.03, 10, 8), q < 0 ? 0xd32020 : 0x1fa84a, new THREE.Matrix4().makeTranslation(q * (e.s - 0.01), e.y, e.zle + e.c * 0.3)); }
  const v = D.vod, hv = v.h || 0.62, UC = (h) => (lod ? [0, 0.05, 0.25, h, h + 0.01, 1] : [0, 0.02, 0.06, 0.14, 0.26, 0.42, h, h + 0.01, 0.8, 1]);
  for (const q of [-1, 1]) { const bv = new Builder(); hyb.push({ b: bv, a: [0, v.y, v.zle[0] + (hv + 0.005) * v.c[0]], e: [q * (v.s - 0.06), v.y, v.zle[1] + (hv + 0.005) * v.c[1]], k: q, druh: 'vys', uhol: 22 * RAD }); plocha([{ s: 0, zle: v.zle[0], c: v.c[0], y: v.y, t: v.t }, { s: v.s - 0.06, zle: v.zle[1], c: v.c[1], y: v.y, t: v.t }, { s: v.s, zle: v.zle[1] + v.c[1] * 0.2, c: v.c[1] * 0.65, y: v.y, t: v.t * 0.4 }], UC(hv), (s, z, y) => [q * s, y, z], (i, u) => (u > hv && u < hv + 0.01 && i < 1 ? HR : [i < 1 && u > hv + 0.01 ? bv : lak, F.trup]), q < 0); }
  const hy = D.kylH || 0.62, bs = new Builder(), K0 = D.kyl[0], Kn = D.kyl[D.kyl.length - 2]; hyb.push({ b: bs, a: [0, K0.s, K0.zle + (hy + 0.005) * K0.c], e: [0, Kn.s, Kn.zle + (hy + 0.005) * Kn.c], k: 1, druh: 'sme', uhol: 24 * RAD }); plocha(D.kyl, UC(hy), (s, z, y) => [y, s, z], (i, u) => (u > hy && u < hy + 0.01 && i < D.kyl.length - 2 ? HR : [i < D.kyl.length - 2 && u > hy + 0.01 ? bs : lak, i >= 1 ? F.pruh : F.trup]), true);
  { const e = D.kyl[D.kyl.length - 1]; if (!lod) lak.geo(new THREE.SphereGeometry(0.04, 10, 8), 0xd32020, new THREE.Matrix4().makeTranslation(0, e.s - 0.045, e.zle + e.c * 0.5)); }
  const nohy = [], h = D.hl, p = D.pr; let pl = lak, pm = mat, pk = kov; const noha = (a, os, uhol) => { if (!D.zatah) return; const b = new Builder(); pl = pm = pk = b; nohy.push({ b, a, os, uhol }); };
  for (const q of [-1, 1]) { noha([q * h.hore[0], h.hore[1], h.z], [0, 0, 1], q * 1.5); const W = [q * h.x, h.r, h.z]; koleso(pm, W, h.r, h.sir); if (h.kryt !== false) kryt(pl, W, h.r, h.sir * 0.75, F.trup, lod ? 10 : 16); if (h.kryt !== false) vzpera(pl, [q * h.hore[0], h.hore[1], h.z], [q * (h.x - 0.06), h.r + 0.08, h.z], 0.15, 0.045, F.trup); else pk.rod([q * h.hore[0], h.hore[1], h.z], [q * (h.x - h.sir / 2 - 0.03), h.r, h.z], 0.035, HLINIK, 10); }
  pl = lak; pm = mat; pk = kov;
  if (D.ostroha) { const o = D.ostroha; koleso(mat, [0, o.y, o.z], o.r, 0.05); kov.rod([0, o.hore, o.z - 0.35], [0, o.y, o.z], 0.016, HLINIK, 8); }
  if (p) { noha([0, p.hore[0], p.hore[1]], [1, 0, 0], -1.5); koleso(pm, [0, p.r, p.z], p.r, p.sir); if (p.kryt !== false) kryt(pl, [0, p.r, p.z], p.r, p.sir * 0.75, F.trup, lod ? 10 : 16); pk.rod([0, p.hore[0], p.hore[1]], [0, p.r + (p.kryt !== false ? 0.14 : 0), p.z - (p.kryt !== false ? 0.02 : 0)], 0.026, HLINIK, 10); }
  pl = lak; pm = mat; pk = kov; const riad = []; if (!lod && D.riad) ovladanie(riad, D.riad);
  if (!lod) { const tan = Math.tan(k.vz * RAD), V = [], vt = (z, hore) => { const R = D.R; let i = 0; while (i < R.length - 2 && R[i + 1].z < z) i++; const f = Math.max(0, Math.min(1, (z - R[i].z) / (R[i + 1].z - R[i].z))); return lin(hore ? R[i].y1 : R[i].y0, hore ? R[i + 1].y1 : R[i + 1].y0, f); };
    for (const q of [-1, 1]) for (const f of [0.25, 0.55, 0.85]) { const a = ko(lin(kr0, k.kri[1], f)); V.push([q * a.s, a.y, a.zle + a.c]); } for (const q of [-1, 1]) V.push([q * (v.s - 0.2), v.y, v.zle[1] + v.c[1]]);
    drobnosti(kov, lak, V, (D.ant || []).map(([z, h]) => [0, vt(z, h > 0) - Math.sign(h) * 0.01, z, h]), F.trup); { const a = ko(k.s * 0.62); kov.rod([-a.s, a.y - 0.02, a.zle + a.c * 0.3], [-a.s, a.y - 0.1, a.zle + a.c * 0.3], 0.009, HLINIK, 6).rod([-a.s, a.y - 0.1, a.zle + a.c * 0.3], [-a.s, a.y - 0.1, a.zle + a.c * 0.3 - 0.2], 0.008, HLINIK, 6); } } // statické výbojky, antény, Pitotova trubica pod ľavým krídlom
  if (!lod) { const ok = (i, o) => D.okno(i, o, J), W = D.R.map((_, i) => i).filter((i) => i < D.R.length - 1 && Array.from({ length: K / 2 }, (_, o) => o).some((o) => ok(i, o))); if (W.length) vystelka(mat, D.R, K, ok, W[0], W[W.length - 1] + 1, D.vystelka, { stlpiky: D.stlpiky, dvere: D.dvere, bok: D.bok }); }
  if (!lod && D.vnutro) D.vnutro(mat, kov, lak);
  const w = D.vrt, [kd, kp] = w.kuzel, KU = rezy([[0, 0.04], [0.17, 0.5], [0.43, 0.78], [0.73, 0.94], [1, 1]].map(([z, q]) => ({ z: (z - 1) * kd, y0: -q * kp, y1: q * kp, w: q * kp, n: 2 })), lod ? 10 : 18); mriezka(KU, () => [vr, w.farba || F.prk], true); veko(vr, KU[0], w.farba || F.prk, true);
  for (let i = 0; i < w.n; i++) list(vr, w.R, w.c, i * Math.PI * 2 / w.n, 0x1d1f22, 0xe8e8e4);
  const o = D.ostroha; return { b: { lak, sklo, mat, kov }, vr, pod: null, nohy, hyb, riad, os: w.os, kl, klUhol: (k.uhol || 30) * RAD, tien: D.tien, sklon: o ? Math.atan2(o.y - o.r, o.z - h.z) : 0, zh: h.z };
}

// ---------------------------------------------------------------- Cirrus SR22
/** Rozmery podľa údajov o type: rozpätie 11,68 m, dĺžka 7,92 m, výška 2,72 m. Plocha krídla, rozchod kolies, vrtuľa a tvar trupu, okien a chvosta sú odhad podľa fotografií. */
function sr22(F, lod) {
  const r = rez(1.3);
  return stroj(F, lod, { tien: 4.8, pruhOd: 1, vstupy: [[-0.2, 1.34, 0.16, 0.09], [0.2, 1.34, 0.16, 0.09], [0, 1.08, 0.22, 0.07]],
    R: [r(-2.0, 1.03, 1.45, 0.24, 2.2), r(-1.9, 0.92, 1.5, 0.36, 2.4), r(-1.5, 0.74, 1.55, 0.5), r(-1.05, 0.64, 1.58, 0.58, 2.6, { ob: 0.3 }), r(-0.5, 0.6, 1.88, 0.62, 2.6, { sk: 0.35 }), r(0.45, 0.6, 1.93, 0.63), r(0.52, 0.6, 1.93, 0.63), r(1.15, 0.62, 1.88, 0.6), r(1.22, 0.63, 1.87, 0.59), r(1.75, 0.68, 1.72, 0.5), r(1.85, 0.7, 1.69, 0.48), r(3.2, 0.9, 1.45, 0.27, 2.4, { m: 0.5 }), r(4.6, 1.08, 1.36, 0.12, 2.2, { m: 0.5 }), r(5.45, 1.18, 1.32, 0.03, 2, { m: 0.5 })],
    okno: (i, o, J) => (i === 3 && o < J(9)) || ((i === 4 || i === 6) && o >= J(4) && o < J(9)) || (i === 8 && o >= J(5) && o < J(9)), stlpiky: [4], dvere: [4, 5], bok: 0x6b5f4e,
    kr: { s: 5.74, y: 0.84, vz: 4.5, zle: [-0.45, -0.25], c: [1.5, 0.8], tw: [1.5, -1], t: [0.15, 0.12], m: 0.025, h: 0.74, kl: [0.66, 3.3], kri: [3.3, 5.5], konce: [[0.07, 0.01, -0.12, 0.62, 0.09], [0.1, 0.02, 0.05, 0.4, 0.04]], uhol: 32 },
    vod: { s: 1.965, y: 1.22, zle: [4.5, 4.8], c: [1.0, 0.6], t: 0.09, h: 0.6 }, kyl: [{ s: 1.3, zle: 3.95, c: 1.6, t: 0.08 }, { s: 2.0, zle: 4.5, c: 1.1, t: 0.08 }, { s: 2.64, zle: 5.0, c: 0.62, t: 0.08 }, { s: 2.72, zle: 5.18, c: 0.42, t: 0.03 }], kylH: 0.6,
    hl: { x: 1.68, z: 0.55, r: 0.2, sir: 0.15, hore: [0.5, 0.72] }, pr: { z: -1.55, r: 0.16, sir: 0.12, hore: [0.85, -1.62] }, vrt: { os: [0, 1.25, -2.0], R: 0.99, c: 0.15, n: 3, kuzel: [0.3, 0.16] }, ant: [[1.5, 0.16], [2.6, 0.12], [1.2, -0.1]],
    riad: { knipl: [[-0.53, 1.0, -0.42, 0.14], [0.53, 1.0, -0.42, 0.14]], pedale: [[-0.28, 0.74, -0.76], [0.28, 0.74, -0.76]], plyn: [[0, 0.98, -0.42]] },
    vnutro: (mat, kov) => { const KOZ = 0x6a6358; mat.box(0, 0.86, 0.3, 0.86, 0.04, 2.5, 0x2c2e31).box(0, 1.14, -0.82, 0.9, 0.5, 0.05, 0x1b1c1e).box(0, 1.41, -0.86, 0.74, 0.03, 0.16, 0x141516).rod([-0.360, 1.402, -0.780], [0.360, 1.402, -0.780], 0.022, 0x141516, 10).box(0, 1.1, 1.72, 0.8, 0.6, 0.05, 0x2c2e31); for (const q of [-1, 1]) { sedadlo(mat, q * 0.28, 0.98, -0.02, KOZ, 0.46, 0.6); sedadlo(mat, q * 0.27, 0.96, 0.95, KOZ, 0.46, 0.56); } mat.box(0, 0.86, -0.35, 0.2, 0.26, 0.8, 0x26282b); /* stredová konzola s pákou výkonu */ } });
}

// ---------------------------------------------------------------- Zlín Z-50L
/** Rozmery z údajov o type: rozpätie 8,58 m, dĺžka 6,62 m, výška 1,86 m, plocha 12,5 m², súmerný profil 18 % pri koreni a 12 % na konci, krídlo bez klapiek s krídelkami po celom rozpätí.
 *  Tvar trupu, kabíny, chvosta, podvozku a priemer vrtule sú odhad podľa fotografií. */
function z50(F, lod) {
  const r = rez(1.3);
  return stroj(F, lod, { tien: 3.6, pruhOd: 1, vstupy: [[-0.16, 1.27, 0.14, 0.09], [0.16, 1.27, 0.14, 0.09], [0, 1.0, 0.2, 0.07]],
    R: [r(-1.93, 0.93, 1.37, 0.26, 2.2), r(-1.83, 0.82, 1.44, 0.36, 2.4), r(-1.3, 0.72, 1.5, 0.45), r(-0.55, 0.7, 1.5, 0.44, 2.6, { ob: 0.2 }), r(-0.25, 0.71, 1.74, 0.42, 2.3), r(0.1, 0.72, 1.85, 0.4, 2.3), r(0.55, 0.74, 1.8, 0.39, 2.3), r(0.85, 0.76, 1.68, 0.37, 2.3), r(1.1, 0.78, 1.5, 0.34, 2.4), r(2.5, 0.95, 1.4, 0.18, 2.3, { m: 0.5 }), r(3.7, 1.08, 1.36, 0.07, 2.2, { m: 0.5 }), r(4.2, 1.12, 1.32, 0.03, 2, { m: 0.5 })],
    okno: (i, o, J) => i >= 3 && i <= 7 && o < J(9), stlpiky: [4], bok: 0x4a4f57,
    kr: { s: 4.22, y: 0.88, vz: 1.2, zle: [-0.55, -0.42], c: [1.74, 1.17], tw: [0, 0], t: [0.18, 0.12], m: 0, h: 0.7, kl: null, kri: [0.55, 4.1], konce: [[0.05, 0, -0.3, 0.95, 0.08], [0.07, 0, -0.1, 0.6, 0.03]] },
    vod: { s: 1.5, y: 1.32, zle: [3.1, 3.35], c: [0.95, 0.6], t: 0.1, h: 0.55 }, kyl: [{ s: 1.3, zle: 3.05, c: 1.27, t: 0.1 }, { s: 2.0, zle: 3.4, c: 0.92, t: 0.1 }, { s: 2.5, zle: 3.66, c: 0.66, t: 0.1 }, { s: 2.6, zle: 3.82, c: 0.45, t: 0.03 }], kylH: 0.5,
    hl: { x: 0.95, z: -0.55, r: 0.2, sir: 0.13, hore: [0.3, 0.8] }, pr: null, ostroha: { z: 4.0, y: 0.8, r: 0.07, hore: 1.12 }, vrt: { os: [0, 1.15, -1.93], R: 1.0, c: 0.15, n: 3, kuzel: [0.36, 0.15] }, ant: [[1.6, 0.14]],
    riad: { knipl: [[0, 0.9, 0.05, 0.36]], pedale: [[0, 1.0, -0.36]], plyn: [[-0.3, 1.16, -0.05]] },
    vnutro: (mat, kov) => { mat.box(0, 0.86, 0.3, 0.56, 0.04, 1.4, 0x2c2e31).box(0, 1.2, -0.42, 0.6, 0.36, 0.05, 0x1b1c1e).box(0, 1.39, -0.46, 0.5, 0.03, 0.14, 0x141516).rod([-0.240, 1.382, -0.390], [0.240, 1.382, -0.390], 0.022, 0x141516, 10); sedadlo(mat, 0, 0.96, 0.3, 0x3d4046, 0.44, 0.56); } });
}

// ---------------------------------------------------------------- Pilatus PC-12 NG
/** Rozmery z údajov o type: rozpätie 16,28 m, dĺžka 14,4 m, výška 4,26 m, plocha 25,81 m², štvorlistá vrtuľa 2,67 m, chvost v tvare T, konce krídla ohnuté hore, zaťahovací podvozok.
 *  Tvar a priemer trupu, počet a poloha okien, podvozok a výfuky sú odhad podľa fotografií. */
function pc12(F, lod) {
  const r = rez(1.55), tr = (z) => r(z, 0.78, 2.55, 0.85, 2.4), OK = []; for (let n = 0; n < 6; n++) OK.push(tr(-1.7 + n * 0.85), tr(-1.3 + n * 0.85));
  return stroj(F, lod, { tien: 7.5, pruhOd: 1, zatah: 1,
    R: [r(-4.8, 1.38, 1.98, 0.3, 2.1), r(-4.3, 1.18, 2.08, 0.42, 2.3), r(-3.6, 0.95, 2.1, 0.6, 2.4), r(-3.1, 0.82, 2.12, 0.74, 2.5, { ob: 0.35 }), r(-2.45, 0.78, 2.5, 0.83, 2.5, { sk: 0.3 }), tr(-1.95), ...OK, r(3.6, 0.82, 2.52, 0.8, 2.4), r(5.0, 1.1, 2.42, 0.55, 2.4), r(7.0, 1.55, 2.3, 0.25, 2.2, { m: 0.5 }), r(8.6, 1.8, 2.2, 0.08, 2, { m: 0.5 })],
    okno: (i, o, J) => (i === 3 && o < J(8)) || (i === 4 && o >= J(4) && o < J(8)) || (i >= 6 && i <= 16 && i % 2 === 0 && o >= J(7) && o < J(9)), stlpiky: [4], bok: 0x6a6358,
    kr: { s: 8.0, y: 1.08, vz: 7, zle: [-0.75, -0.25], c: [2.15, 1.02], tw: [2, -1], t: [0.17, 0.13], m: 0.03, h: 0.68, kl: [0.95, 5.6], kri: [5.6, 7.7], konce: [[0.08, 0.1, 0.25, 0.7, 0.09], [0.13, 0.45, 0.55, 0.45, 0.07], [0.14, 0.75, 0.8, 0.25, 0.04]], uhol: 40 },
    vod: { s: 2.6, y: 4.14, zle: [7.8, 8.1], c: [1.25, 0.75], t: 0.09, h: 0.6 }, kyl: [{ s: 2.3, zle: 6.1, c: 2.6, t: 0.1 }, { s: 3.3, zle: 6.9, c: 2.0, t: 0.1 }, { s: 4.16, zle: 7.6, c: 1.45, t: 0.1 }, { s: 4.26, zle: 7.75, c: 1.2, t: 0.04 }], kylH: 0.62,
    hl: { x: 2.25, z: 0.6, r: 0.28, sir: 0.2, kryt: false, hore: [2.15, 1.25] }, pr: { z: -2.95, r: 0.22, sir: 0.15, kryt: false, hore: [0.9, -2.95] }, vrt: { os: [0, 1.68, -4.8], R: 1.335, c: 0.2, n: 4, kuzel: [0.55, 0.25] }, ant: [[-0.5, 0.2], [1.5, 0.2], [4.2, 0.18], [0.5, -0.14], [2.5, -0.14]],
    riad: { volant: [[-0.36, 1.56, -2.68], [0.36, 1.56, -2.68]], pedale: [[-0.36, 1.38, -2.93], [0.36, 1.38, -2.93]], plyn: [[0, 1.52, -2.62]] },
    vnutro: (mat, kov) => { for (const q of [-1, 1]) { kov.rod([q * 0.42, 1.5, -4.15], [q * 0.56, 1.4, -3.7], 0.07, 0x6f7174, 12); sedadlo(mat, q * 0.36, 1.42, -2.45, 0x5a5348, 0.48, 0.6); for (let n = 0; n < 3; n++) sedadlo(mat, q * 0.46, 1.42, -0.9 + n * 1.25, 0x8a8172, 0.5, 0.62); } mat.box(0, 1.4, -2.7, 0.22, 0.28, 0.6, 0x26282b).box(0, 1.25, 0.6, 1.3, 0.04, 6.4, 0x2c2e31).box(0, 1.68, -2.98, 1.1, 0.5, 0.05, 0x1b1c1e).box(0, 1.95, -3.02, 0.9, 0.03, 0.16, 0x141516).rod([-0.440, 1.942, -2.940], [0.440, 1.942, -2.940], 0.022, 0x141516, 10); } });
}

// ---------------------------------------------------------------- Zlín Z-37A Čmelák
/** Rozmery z údajov o type: rozpätie 12,22 m, dĺžka 8,55 m, výška 2,9 m, plocha 23,8 m², hviezdicový deväťvalec, dvojlistá vrtuľa, zásobník na 650 l za kabínou.
 *  Tvar trupu a kabíny, vzopätie (skutočné krídlo má lomené, tu je rovné), podvozok, priemer vrtule a postrekové rámy sú odhad podľa fotografií. */
function z37(F, lod) {
  const r = rez(2.05);
  return stroj(F, lod, { tien: 5.2, pruhOd: 2,
    R: [r(-2.47, 1.27, 2.23, 0.48, 2), r(-2.4, 1.2, 2.3, 0.56, 2), r(-1.75, 1.2, 2.3, 0.56, 2.1), r(-1.5, 1.15, 2.3, 0.5, 2.4, { ob: 0.15 }), r(-1.0, 1.1, 2.92, 0.47, 2.6, { sk: 0.22 }), r(-0.2, 1.1, 2.99, 0.47, 2.6), r(0.15, 1.1, 2.9, 0.47, 2.6), r(0.9, 1.12, 2.55, 0.5, 2.5), r(1.8, 1.2, 2.35, 0.45, 2.4), r(3.6, 1.5, 2.2, 0.25, 2.3, { m: 0.5 }), r(5.6, 1.75, 2.1, 0.05, 2, { m: 0.5 })],
    okno: (i, o, J) => (i === 3 && o < J(8)) || ((i === 4 || i === 5) && o >= J(2) && o < J(9)), stlpiky: [4], bok: 0x555a4c,
    kr: { s: 6.0, y: 1.3, vz: 5, zle: [-0.75, -0.6], c: [2.15, 1.7], tw: [2, 0], t: [0.16, 0.13], m: 0.03, h: 0.72, kl: [0.7, 3.2], kri: [3.2, 5.8], konce: [[0.07, 0, -0.4, 1.3, 0.09], [0.11, 0, -0.1, 0.8, 0.03]], uhol: 40 },
    vod: { s: 2.2, y: 2.15, zle: [4.5, 4.7], c: [1.2, 0.85], t: 0.1, h: 0.55 }, kyl: [{ s: 2.1, zle: 4.2, c: 1.6, t: 0.1 }, { s: 3.0, zle: 4.7, c: 1.1, t: 0.1 }, { s: 3.45, zle: 4.95, c: 0.85, t: 0.1 }, { s: 3.55, zle: 5.12, c: 0.6, t: 0.03 }], kylH: 0.55,
    hl: { x: 1.65, z: -0.55, r: 0.3, sir: 0.2, kryt: false, hore: [1.62, 1.32] }, pr: null, ostroha: { z: 5.3, y: 1.25, r: 0.12, hore: 1.85 }, vrt: { os: [0, 1.75, -2.5], R: 1.25, c: 0.2, n: 2, kuzel: [0.22, 0.12], farba: 0x2a2c2f }, ant: [[0.4, 0.2]],
    riad: { knipl: [[0, 1.68, -1.02, 0.4]], pedale: [[0, 1.62, -1.36]], plyn: [[-0.4, 1.96, -0.85]] },
    vnutro: (mat, kov) => { mat.rod([0, 1.75, -2.475], [0, 1.75, -2.465], 0.45, 0x101112, 24); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; kov.rod([Math.sin(a) * 0.14, 1.75 + Math.cos(a) * 0.14, -2.5], [Math.sin(a) * 0.42, 1.75 + Math.cos(a) * 0.42, -2.5], 0.07, 0x5d6063, 8); }
      mat.box(0, 1.45, -0.6, 0.7, 0.04, 1.5, 0x2c2e31).box(0, 1.95, -1.42, 0.7, 0.5, 0.05, 0x1b1c1e); sedadlo(mat, 0, 1.75, -0.75, 0x4a4d52, 0.46, 0.62);
      for (const q of [-1, 1]) { kov.rod([q * 0.6, 1.12, 1.25], [q * 4.6, 1.12 + 4.0 * Math.tan(5 * RAD), 1.12], 0.016, HLINIK, 6); for (const x of [1.2, 2.6, 4.0]) kov.rod([q * x, 1.3 + x * Math.tan(5 * RAD), 1.0], [q * x, 1.12 + (x - 0.6) * Math.tan(5 * RAD), 1.22], 0.012, HLINIK, 5); } } });
}

// ---------------------------------------------------------------- Aerospool WT9 Dynamic
/** Rozmery z údajov výrobcu (lsa.aerospool.sk): rozpätie 8,926 m, dĺžka 6,46 m, výška 1,85 m, plocha 10,5 m², rázvor 1,40 m, rozchod 2,24 m, vrtuľa 1,75 m s tromi listami.
 *  Tvar trupu, kabíny, krídla a chvosta je odhad podľa fotografií. */
function wt9(F, lod) {
  const lak = new Builder(), sklo = new Builder(), mat = new Builder(), kov = new Builder(), vr = new Builder(), kl = [], K = lod ? 20 : 40, J = (j) => Math.round(j * K / 40), PR = 1.2 /* výška prahu kabíny */, m = (y0, y1) => (PR - y0) / (y1 - y0);
  const r = (z, y0, y1, w, n = 2.6, o = {}) => ({ z, y0, y1, w, n, m: Math.max(0.3, Math.min(0.85, m(y0, y1))), ...o });
  const R = [r(-1.6, 0.93, 1.27, 0.2, 2.2), r(-1.52, 0.84, 1.31, 0.3, 2.4), r(-1.2, 0.68, 1.34, 0.44), r(-0.82, 0.58, 1.36, 0.52, 2.6, { ob: 0.25 }), r(-0.25, 0.55, 1.58, 0.57, 2.5), r(0.25, 0.55, 1.65, 0.575, 2.5), r(0.62, 0.56, 1.63, 0.57, 2.5), r(0.68, 0.56, 1.625, 0.57, 2.5), r(1.35, 0.62, 1.42, 0.47, 2.5), r(1.45, 0.64, 1.38, 0.45, 2.5),
    r(2.5, 0.84, 1.26, 0.23, 2.3, { m: 0.5 }), r(3.6, 0.98, 1.2, 0.1, 2.2, { m: 0.5 }), r(4.42, 1.05, 1.19, 0.03, 2, { m: 0.5 })];
  const P = rezy(R, K), zr = (j) => Math.min(j, K - 1 - j);
  mriezka(P, (i, j) => { const o = zr(j); if ((i >= 3 && i <= 5 || i === 7) && o < J(10)) return [sklo, F.kabina]; if (i >= 1 && o === J(10)) return [lak, F.pruh]; if (i >= 1 && o === J(11) && !lod) return [lak, F.prk]; return [lak, F.trup]; }, true);
  veko(lak, P[0], F.trup, true); veko(lak, P[P.length - 1], F.trup); for (const k of [-1, 1]) mat.box(k * 0.12, 1.18, -1.602, 0.1, 0.07, 0.01, 0x0c0d0e); mat.box(0, 0.98, -1.602, 0.18, 0.06, 0.01, 0x0c0d0e);
  // krídlo: dolnoplošník, lichobežník so vzopätím 5° a zdvihnutými koncami
  const VZ = Math.tan(5 * RAD), ko = (s) => { const f = s / 4.3; return { s, zle: lin(-0.36, -0.14, f), c: lin(1.52, 0.86, f), y: 0.74 + s * VZ, tw: lin(1, -1.5, f), t: lin(0.14, 0.11, f), m: 0.025 }; }, YK = 0.74 + 4.3 * VZ;
  const SK = [ko(0), ko(0.58), ko(2.6), ko(4.1), ko(4.3), { ...ko(4.3), s: 4.41, y: YK + 0.07, zle: 0.02, c: 0.68, t: 0.1 }, { ...ko(4.3), s: 4.455, y: YK + 0.2, zle: 0.2, c: 0.46, t: 0.08 }, { ...ko(4.3), s: 4.463, y: YK + 0.33, zle: 0.36, c: 0.28, t: 0.05 }], UK = lod ? [0, 0.03, 0.1, 0.24, 0.45, 0.72, 0.73, 1] : [0, 0.0125, 0.03, 0.06, 0.1, 0.16, 0.24, 0.33, 0.43, 0.53, 0.63, 0.72, 0.73, 0.82, 0.91, 1];
  const hyb = [];
  for (const k of [-1, 1]) { const b = new Builder(), zav = (s) => { const q = ko(s); return [k * s, q.y + 0.035 * q.c, q.zle + 0.725 * q.c]; }; kl.push({ b, a: zav(0.58), e: zav(2.6), k }); const bk = new Builder(); hyb.push({ b: bk, a: zav(2.6), e: zav(4.1), k, druh: 'kri', uhol: 18 * RAD });
    plocha(SK, UK, (s, z, y) => [k * s, y, z], (i, u) => (u > 0.72 && u < 0.73 && i >= 1 && i <= 2 ? [mat, 0x2a2d30] : [i === 1 && u > 0.73 ? b : i === 2 && u > 0.73 ? bk : lak, i >= 5 ? F.pruh : F.kridlo]), k < 0);
    lak.geo(new THREE.SphereGeometry(0.03, 10, 8), k < 0 ? 0xd32020 : 0x1fa84a, new THREE.Matrix4().makeTranslation(k * 4.43, YK + 0.12, 0.1)); }
  const UC = lod ? [0, 0.05, 0.25, 0.62, 0.63, 1] : [0, 0.02, 0.06, 0.14, 0.26, 0.42, 0.62, 0.63, 0.8, 1];
  for (const k of [-1, 1]) { const bv = new Builder(); hyb.push({ b: bv, a: [0, 1.13, 3.55 + 0.625 * 0.9], e: [k * 1.38, 1.13, 3.82 + 0.625 * 0.52], k, druh: 'vys', uhol: 22 * RAD }); plocha([{ s: 0, zle: 3.55, c: 0.9, y: 1.13, t: 0.09 }, { s: 1.38, zle: 3.82, c: 0.52, y: 1.13, t: 0.09 }, { s: 1.45, zle: 3.95, c: 0.34, y: 1.13, t: 0.04 }], UC, (s, z, y) => [k * s, y, z], (i, u) => (u > 0.62 && u < 0.63 && i < 1 ? [mat, 0x2a2d30] : [i < 1 && u > 0.63 ? bv : lak, F.trup]), k < 0); }
  { const bs = new Builder(); hyb.push({ b: bs, a: [0, 1.1, 3.2 + 0.625 * 1.32], e: [0, 1.78, 4.02 + 0.625 * 0.54], k: 1, druh: 'sme', uhol: 24 * RAD }); plocha([{ s: 1.1, zle: 3.2, c: 1.32, t: 0.09 }, { s: 1.5, zle: 3.72, c: 0.86, t: 0.09 }, { s: 1.78, zle: 4.02, c: 0.54, t: 0.09 }, { s: 1.85, zle: 4.18, c: 0.36, t: 0.03 }], UC, (s, z, y) => [y, s, z], (i, u) => (u > 0.62 && u < 0.63 && i < 2 ? [mat, 0x2a2d30] : [i < 2 && u > 0.63 ? bs : lak, i >= 1 ? F.pruh : F.trup]), true); }
  // pevný podvozok: hlavné nohy z kompozitu, predné koleso na oceľovej nohe
  for (const k of [-1, 1]) { const W = [k * 1.12, 0.18, 0.45]; koleso(mat, W, 0.18, 0.12); kryt(lak, W, 0.18, 0.09, F.trup, lod ? 10 : 16); vzpera(lak, [k * 0.36, 0.62, 0.45], [k * 1.06, 0.26, 0.45], 0.15, 0.045, F.trup); }
  koleso(mat, [0, 0.15, -0.95], 0.15, 0.1); kryt(lak, [0, 0.15, -0.95], 0.15, 0.075, F.trup, lod ? 10 : 16); kov.rod([0, 0.72, -1.08], [0, 0.29, -0.96], 0.024, HLINIK, 10);
  if (!lod) { const KOZ = 0x4a4d52; mat.box(0, 0.8, 0.25, 0.74, 0.04, 1.6, 0x2c2e31).box(0, 1.08, -0.62, 0.8, 0.44, 0.05, 0x1b1c1e).box(0, 1.31, -0.66, 0.66, 0.03, 0.16, 0x141516).rod([-0.320, 1.302, -0.580], [0.320, 1.302, -0.580], 0.022, 0x141516, 10).box(0, 0.98, 1.0, 0.8, 0.5, 0.05, 0x2c2e31);
    for (const k of [-1, 1]) { sedadlo(mat, k * 0.27, 0.8, 0.2, KOZ, 0.44, 0.5); } kov.rod([0, 1.62, 0.6], [0, 1.74, 0.72], 0.008, HLINIK, 5); mat.box(0, 0.86, -0.2, 0.14, 0.14, 0.7, 0x26282b);
    vystelka(mat, R, K, (i, o) => (i >= 3 && i <= 5 || i === 7) && o < J(10), 3, 8, 0x8a8880, { bok: 0x4a5560 }); drobnosti(kov, lak, [-1, 1].flatMap((k) => [2.9, 3.4, 3.9].map((x) => [k * x, ko(x).y, ko(x).zle + ko(x).c])), [[0, 1.27, 2.4, 0.13]], F.trup); }
  const riad = lod ? [] : ovladanie([], { knipl: [[-0.27, 0.8, -0.2, 0.32], [0.27, 0.8, -0.2, 0.32]], pedale: [[-0.27, 0.9, -0.56], [0.27, 0.9, -0.56]], plyn: [[0, 0.98, -0.2]] });
  const KU = rezy([[0, 0.012], [0.05, 0.06], [0.13, 0.1], [0.22, 0.125], [0.3, 0.135]].map(([z, q]) => ({ z: z - 0.3, y0: -q, y1: q, w: q, n: 2 })), lod ? 10 : 18); mriezka(KU, () => [vr, F.prk], true); veko(vr, KU[0], F.prk, true);
  for (const u of [0, 1, 2]) list(vr, 0.875, 0.12, u * Math.PI * 2 / 3, 0x1d1f22, 0xe8e8e4);
  return { b: { lak, sklo, mat, kov }, vr, os: [0, 1.1, -1.6], kl, hyb, riad, klUhol: 35 * RAD, tien: 3.8 };
}

// ---------------------------------------------------------------- Cessna 172S
/** Rozmery z údajov výrobcu: rozpätie 11,00 m, dĺžka 8,28 m, výška 2,72 m, plocha 16,17 m², vrtuľa 1,91 m, profil NACA 2412. Rozchod 2,53 m a rázvor 1,65 m podľa letovej príručky.
 *  Tvar trupu, okien, krytov a chvosta je odhad podľa trojpohľadového výkresu a fotografií. */
function c172(F, lod) {
  const lak = new Builder(), sklo = new Builder(), mat = new Builder(), kov = new Builder(), vr = new Builder(), kl = [], K = lod ? 20 : 40, q = K / 40, J = (j) => Math.round(j * q);
  const kab = { w: 0.56, y0: 0.68, y1: 2.12, m: 0.42, n: 3 };
  const R = [{ z: -1.99, y0: 1.02, y1: 1.47, w: 0.3, n: 3, m: 0.5 }, { z: -1.95, y0: 0.95, y1: 1.52, w: 0.38, n: 3, m: 0.52 }, { z: -1.82, y0: 0.88, y1: 1.57, w: 0.45, n: 3, m: 0.54 }, { z: -1.45, y0: 0.78, y1: 1.64, w: 0.52, n: 3, m: 0.57 }, { z: -1.05, y0: 0.71, y1: 1.68, w: 0.545, n: 3.1, m: 0.593, ob: 0.32 },
    { ...kab, z: -0.6, sk: 0.42 }, { ...kab, z: 0.5 }, { ...kab, z: 0.58 }, { ...kab, z: 1.18, y0: 0.72, w: 0.54 }, { ...kab, z: 1.27, y0: 0.73, y1: 2.08, w: 0.53 },
    { z: 2.15, y0: 0.86, y1: 1.72, w: 0.4, n: 2.8, m: 0.45 }, { z: 2.3, y0: 0.88, y1: 1.7, w: 0.385, n: 2.7, m: 0.45 }, { z: 3.5, y0: 1.03, y1: 1.62, w: 0.26, n: 2.5 }, { z: 4.8, y0: 1.18, y1: 1.55, w: 0.13, n: 2.4 }, { z: 5.78, y0: 1.28, y1: 1.5, w: 0.03, n: 2.2 }];
  const P = rezy(R, K), zr = (j) => Math.min(j, K - 1 - j); // zr = poradie štvorca od vrchu, rovnaké na oboch bokoch
  mriezka(P, (i, j) => { const o = zr(j);
    if (i === 4 && o < J(9)) return [sklo, F.kabina]; // čelné sklo
    if ((i === 5 || i === 7) && o >= J(5) && o < J(9)) return [sklo, F.kabina]; // okná dverí a zadné bočné
    if (i === 9 && o < J(7)) return [sklo, F.kabina]; // zadné okno
    if (i >= 2 && o === J(10)) return [lak, F.pruh]; if (i >= 2 && o === J(11) && !lod) return [lak, F.prk];
    return [lak, F.trup]; }, true);
  veko(lak, P[0], F.trup, true); veko(lak, P[P.length - 1], F.trup);
  for (const k of [-1, 1]) mat.box(k * 0.17, 1.33, -1.992, 0.16, 0.1, 0.01, 0x0c0d0e); mat.box(0, 1.08, -1.992, 0.2, 0.07, 0.01, 0x0c0d0e); // vstupy vzduchu v kapote
  // krídlo: obdĺžniková stredná časť po vzperu, lichobežníkový koniec, vzopätie 1,73°, zvrat 3°
  const VZ = Math.tan(1.73 * RAD), kr = (s, f) => ({ s, zle: lin(-0.42, -0.29, f), c: lin(1.63, 1.13, f), y: 2.055 + s * VZ, tw: lin(1.5, -1.5, f), t: 0.12, m: 0.02 }), ko = (s) => kr(s, Math.max(0, (s - 2.54) / (5.38 - 2.54)));
  const SK = [ko(0), ko(0.56), ko(2.54), ko(5.2), ko(5.38), { ...ko(5.38), s: 5.46, zle: -0.2, c: 0.98, t: 0.08 }, { ...ko(5.38), s: 5.5, zle: -0.02, c: 0.66, t: 0.03 }], UK = lod ? [0, 0.03, 0.1, 0.24, 0.45, 0.7, 0.71, 1] : [0, 0.0125, 0.03, 0.06, 0.1, 0.16, 0.24, 0.33, 0.43, 0.53, 0.62, 0.7, 0.71, 0.8, 0.9, 1];
  const hyb = [];
  for (const k of [-1, 1]) { const b = new Builder(), bk = new Builder(), zav = (s) => [k * s, 2.085 + s * VZ, 0.729], zk = (s) => { const a = ko(s); return [k * s, a.y + 0.03, a.zle + 0.705 * a.c]; }; kl.push({ b, a: zav(0.56), e: zav(2.54), k }); hyb.push({ b: bk, a: zk(2.54), e: zk(5.2), k, druh: 'kri', uhol: 18 * RAD }); // klapka sa sklápa okolo závesu pri hornom poťahu, krídelko okolo svojho
    plocha(SK, UK, (s, z, y) => [k * s, y, z], (i, u) => (u > 0.7 && u < 0.71 && i >= 1 && i <= 3 ? [mat, 0x2a2d30] : [i === 1 && u > 0.71 ? b : i === 2 && u > 0.71 ? bk : lak, i >= 4 ? F.pruh : i === 3 ? F.prk : F.kridlo]), k < 0); }
  for (const k of [-1, 1]) { vzpera(lak, [k * 0.5, 0.8, 0.08], [k * 2.5, 2.02, 0.05], 0.13, 0.045, F.trup); lak.geo(new THREE.SphereGeometry(0.035, 10, 8), k < 0 ? 0xd32020 : 0x1fa84a, new THREE.Matrix4().makeTranslation(k * 5.465, 2.055 + 5.465 * VZ, 0.2)); }
  // chvostové plochy so súmerným profilom
  const UC = lod ? [0, 0.05, 0.25, 0.6, 0.61, 1] : [0, 0.02, 0.06, 0.14, 0.26, 0.42, 0.6, 0.61, 0.8, 1];
  for (const k of [-1, 1]) { const bv = new Builder(); hyb.push({ b: bv, a: [0, 1.46, 4.42 + 0.605 * 1.36], e: [k * 1.66, 1.46, 4.8 + 0.605 * 0.82], k, druh: 'vys', uhol: 24 * RAD }); plocha([{ s: 0, zle: 4.42, c: 1.36, y: 1.46, t: 0.08 }, { s: 1.66, zle: 4.8, c: 0.82, y: 1.46, t: 0.08 }, { s: 1.725, zle: 4.95, c: 0.58, y: 1.46, t: 0.03 }], UC, (s, z, y) => [k * s, y, z], (i, u) => (u > 0.6 && u < 0.61 && i < 1 ? [mat, 0x2a2d30] : [i < 1 && u > 0.61 ? bv : lak, i >= 1 ? F.pruh : F.trup]), k < 0); }
  { const bs = new Builder(); hyb.push({ b: bs, a: [0, 1.42, 4.22 + 0.605 * 1.74], e: [0, 2.58, 5.3 + 0.605 * 0.73], k: 1, druh: 'sme', uhol: 17 * RAD }); plocha([{ s: 1.42, zle: 4.22, c: 1.74, t: 0.07 }, { s: 2.3, zle: 5.04, c: 0.97, t: 0.07 }, { s: 2.58, zle: 5.3, c: 0.73, t: 0.07 }, { s: 2.66, zle: 5.48, c: 0.5, t: 0.025 }], UC, (s, z, y) => [y, s, z], (i, u) => (u > 0.6 && u < 0.61 && i < 2 ? [mat, 0x2a2d30] : [i < 2 && u > 0.61 ? bs : lak, i >= 1 ? F.pruh : F.trup]), true); }
  for (const [a, e, c] of [[[0, 1.64, 3.2], [0, 1.66, 4.3], [0, 2.0, 4.78]]]) { lak.tri(a, e, c, F.trup, [1, 0, 0]); lak.tri(a, c, e, F.trup, [-1, 0, 0]); } // prechod trupu do kýlu
  lak.geo(new THREE.SphereGeometry(0.045, 10, 8), 0xd32020, new THREE.Matrix4().makeTranslation(0, 2.675, 5.72));
  // podvozok: hlavné kolesá 6.00-6 na pružných nohách, predné 5.00-5 na tlmiči
  for (const k of [-1, 1]) { const W = [k * 1.265, 0.22, 0.42]; koleso(mat, W, 0.22, 0.15); kryt(lak, W, 0.22, 0.11, F.trup, lod ? 10 : 16); vzpera(lak, [k * 0.46, 0.76, 0.42], [k * 1.19, 0.3, 0.42], 0.16, 0.05, F.trup); }
  koleso(mat, [0, 0.18, -1.23], 0.18, 0.12); kryt(lak, [0, 0.18, -1.23], 0.18, 0.09, F.trup, lod ? 10 : 16); kov.rod([0, 0.95, -1.36], [0, 0.34, -1.25], 0.028, HLINIK, 10);
  if (!lod) { mat.rod([0.2, 0.86, -1.3], [0.2, 0.74, -1.22], 0.03, 0x3a3b3d, 10); for (const z of [0.25, 0.95]) lak.box(0.2 * (z > 0.5 ? -1 : 1), 2.27, z, 0.012, 0.22, 0.12, 0xf0f0ec, 0, -0.5); kov.rod([-2.6, 1.98 + 2.6 * VZ, -0.2], [-2.6, 1.9 + 2.6 * VZ, -0.2], 0.012, HLINIK, 6).rod([-2.6, 1.9 + 2.6 * VZ, -0.2], [-2.6, 1.9 + 2.6 * VZ, -0.42], 0.01, HLINIK, 6); for (const k of [-1, 1]) mat.rod([k * 1.25, 2.185 + 1.25 * VZ, 0.1], [k * 1.25, 2.195 + 1.25 * VZ, 0.1], 0.04, 0x8d2a20, 12); }
  if (!lod) { // vnútro kabíny: výstelka, podlaha, prístrojová doska, dve sedadlá vpredu a lavica vzadu
    vystelka(mat, R, K, (i, o) => (i === 4 && o < J(9)) || ((i === 5 || i === 7) && o >= J(5) && o < J(9)) || (i === 9 && o < J(7)), 4, 10, 0xb5b0a4, { stlpiky: [5], dvere: [5, 6], bok: 0x5a6a7c });
    for (const k of [-1, 1]) mat.box(k * 0.21, 2.045, -0.52, 0.27, 0.012, 0.12, 0x6d6a63, 0, 0.35); mat.box(0, 1.585, -0.8, 0.075, 0.06, 0.06, 0x101112).box(0, 1.585, -0.769, 0.055, 0.03, 0.002, 0xd8d8d0); // slnečné clony, kompas na štíte dosky
    const KOZ = 0xa39279; mat.box(0, 0.92, 0.3, 0.84, 0.04, 2.2, 0x35383b).box(0, 1.2, -0.8, 0.9, 0.6, 0.05, 0x1b1c1e).box(0, 1.52, -0.84, 0.78, 0.03, 0.18, 0x141516).rod([-0.380, 1.512, -0.750], [0.380, 1.512, -0.750], 0.022, 0x141516, 10).box(0, 1.0, 1.0, 0.92, 0.12, 0.42, KOZ).box(0, 1.33, 1.22, 0.92, 0.56, 0.09, KOZ, 0, -0.12);
    for (const k of [-1, 1]) { sedadlo(mat, k * 0.26, 1.02, 0.12, KOZ); }
    mat.box(0.03, 1.1, -0.74, 0.16, 0.09, 0.07, 0x202225); // výstupok s pákami plynu a zmesi
    drobnosti(kov, lak, [-1, 1].flatMap((k) => [3.2, 4.1, 5.0].map((x) => [k * x, 2.05 + x * VZ, ko(x).zle + ko(x).c])).concat([[-1.2, 1.46, 5.69], [1.2, 1.46, 5.69], [0, 2.2, 5.98]]), [[0, 2.14, 1.75, 0.16], [0, 0.78, 1.4, -0.12]], 0xf0f0ec);
    lak.geo(new THREE.SphereGeometry(0.05, 10, 8), 0xf6f6f0, new THREE.Matrix4().makeTranslation(-3.4, 2.03 + 3.4 * VZ, ko(3.4).zle + 0.01)); kov.rod([0.62, 0.84, 0.42], [0.82, 0.74, 0.42], 0.012, HLINIK, 6); kov.box(0.74, 0.77, 0.42, 0.16, 0.012, 0.1, 0x3a3d41); } // pristávacie svetlo v nábežnej hrane, stúpačka na nohe
  const riad = lod ? [] : ovladanie([], { volant: [[-0.26, 1.22, -0.5], [0.26, 1.22, -0.5]], pedale: [[-0.26, 1.0, -0.72], [0.26, 1.0, -0.72]], plyn: [[0.0, 1.1, -0.66], [0.055, 1.1, -0.66, 0xb8221c]] });
  // vrtuľa: dva pevné listy, priemer 1,91 m
  const KU = rezy([[0, 0.012], [0.05, 0.07], [0.13, 0.115], [0.22, 0.14], [0.3, 0.15]].map(([z, r]) => ({ z: z - 0.3, y0: -r, y1: r, w: r, n: 2 })), lod ? 10 : 18); mriezka(KU, () => [vr, F.prk], true); veko(vr, KU[0], F.prk, true);
  for (const u of [0, Math.PI]) list(vr, 0.955, 0.16, u, 0x1d1f22, 0xe8e8e4);
  return { b: { lak, sklo, mat, kov }, vr, os: [0, 1.27, -1.97], kl, hyb, riad, klUhol: 30 * RAD, tien: 4.6 };
}
const TVARY = { wt9, c172, sr22, z50, pc12, z37 };
/** oči pilota v súradniciach modelu (ľavé sedadlo, pri jednomiestnych stred), odhad podľa polohy sedadla */
/** stred šestice prístrojov na prístrojovej doske pred pilotom */
const DOSKA = { wt9: [-0.27, 1.16, -0.59], c172: [-0.26, 1.39, -0.77], sr22: [-0.28, 1.24, -0.79], z50: [0, 1.23, -0.39], pc12: [-0.36, 1.77, -2.95], z37: [0, 2.02, -1.39] };
/** Dosky podľa typu (miesta sú voči bodu DOSKA, x doprava, y hore). Rozloženie je z bežnej podoby typu, nie z výkresu dosky, teda odhad.
 *  c172 podľa opisu kabíny (wiki.flightgear.org, C172 cockpit survey): šestica, vľavo od nej palivo a olej, otáčkomer pri šestici, stĺpec rádií v strede, teplota výfuku vpravo.
 *  pc12 podľa opisu Primus Apex (flightglobal.com, letová skúška PC-12 NG): štyri obrazovky do T a záložný prístroj vľavo od ľavej. Ostatné sú odhad. */
const OLEJ = { napis: 'OLEJ', jedn: '°C', od: 40, do: 140, krok: 10, cisla: 20, pasma: [[60, 110, 'g'], [110, 125, 'z'], [125, 140, 'c']], z: 'olej' }, PALIVO = { napis: 'PALIVO', jedn: '', od: 0, do: 1, krok: 0.125, cisla: 0.5, f: (x) => ['0', '½', '1'][Math.round(x * 2)], pasma: [[0, 0.125, 'c']], z: 'pal' };
const TLAK = { napis: 'PLNIACI TLAK', jedn: 'kPa', od: 30, do: 110, krok: 10, cisla: 20, z: 'tlak' }, NASOBOK = { napis: 'NÁSOBOK', jedn: 'g', od: -4, do: 8, krok: 1, cisla: 2, pasma: [[-4, -3.5, 'c'], [7, 8, 'c']], z: 'g' }, ry = (r, kl) => ({ pad: r.pad, let: r.let, vne: r.vne, klapky: kl ? Math.round(r.pad * 1.75) : 0 });
const PANEL = {
  // wt9: ultraľahký stroj s ručičkovými prístrojmi, horizont nemá; odhad, veľa kusov má namiesto nich obrazovku
  wt9: (r) => { const a = 0.085, d = 0.074; return { miesta: [['rychlost', ry(r, 1), -a, a / 2, d], ['vyska', null, 0, a / 2, d], ['vario', { max: 10 }, a, a / 2, d], ['zatacka', null, -a, -a / 2, d], ['kompas', null, 0, -a / 2, d], ['otacky', null, a, -a / 2, d], ['rucicka', PALIVO, 0.19, 0.03, 0.05], ['rucicka', OLEJ, 0.19, -0.035, 0.05]],
    plat: { x: 0.27, y: -0.08, w: 0.8, h: 0.44, prvky: [['pole', -0.27, 0.08, 0.29, 0.2], ['pole', -0.08, 0.077, 0.075, 0.15], ['radio', 0.1, 0.11, 0.17, 0.1, [['RÁDIO', '123.500  118.100'], ['ODPOVEDAČ', '7000  ALT', '#ffb02e']]], ['spinace', -0.37, -0.09, 0.034, ['!HLAVNÝ', 'ZAPAĽ. A', 'ZAPAĽ. B', 'PALIVO', 'SVETLÁ', 'AVIONIKA']], ['gombik', -0.15, -0.09, 0.012, 'SÝTIČ'], ['napis', 0, -0.06, 'PLYN'], ['poistky', 0.04, 0.0, 9, 2], ['gombik', 0.1, -0.1, 0.012, 'KÚRENIE'], ['napis', 0.3, 0.02, 'ZÁCHRANNÝ PADÁK', 0.0065, '#e0564e'], ['gombik', 0.3, -0.02, 0.016, '']] } }; },
  // sr22: hlavná letová obrazovka pred pilotom, druhá v strede, tri záložné prístroje pod nimi (usporiadanie neskorších sérií; poloha záložných je odhad)
  sr22: (r) => ({ miesta: [['obrazovka', { w: 0.26, h: 0.17, pad: r.pad, vne: r.vne }, 0, 0.02], ['obrazovka', { w: 0.26, h: 0.17, druh: 'mfd', hz: 4 }, 0.29, 0.02], ['rychlost', ry(r), -0.07, -0.125, 0.056], ['horizont', null, 0, -0.125, 0.056], ['vyska', null, 0.07, -0.125, 0.056]],
    plat: { x: 0.28, y: -0.1, w: 0.9, h: 0.5, prvky: [['pole', -0.135, 0.12, 0.6, 0.21], ['pole', -0.28, -0.025, 0.23, 0.075], ['radio', 0.3, 0.12, 0.2, 0.18, [['COM 1', '118.000  121.500'], ['NAV 1', '113.80  108.00'], ['AUTOPILOT', 'KURZ  VÝŠKA', '#ffb02e'], ['ODPOVEDAČ', '7000  ALT', '#ffb02e']]], ['spinace', -0.41, -0.12, 0.034, ['!BAT 1', '!BAT 2', 'ALT 1', 'ALT 2', 'AVIONIKA', 'PALIVO', 'MAJÁK', 'POLOH.', 'PRISTÁV.', 'PITOT']], ['napis', 0, -0.1, 'KLAPKY  0  50  100 %'], ['gombik', 0, -0.14, 0.012, ''], ['poistky', 0.2, -0.04, 10, 2], ['gombik', 0.26, -0.15, 0.012, 'KÚRENIE'], ['gombik', 0.33, -0.15, 0.012, 'VZDUCH'], ['napis', 0.3, -0.21, 'ZÁCHRANNÝ PADÁK JE NA STROPE', 0.0055, '#e0564e']] } }),
  // z50: akrobatický jednomiestny stroj bez horizontu, s ukazovateľom násobku; odhad
  z50: (r) => { const a = 0.088, d = 0.076; return { miesta: [['rychlost', ry(r), -a, a / 2, d], ['vyska', null, 0, a / 2, d], ['rucicka', NASOBOK, a, a / 2, d], ['otacky', null, -a, -a / 2, d], ['zatacka', null, 0, -a / 2, d], ['rucicka', TLAK, a, -a / 2, d], ['rucicka', PALIVO, -0.215, 0.03, 0.05], ['rucicka', OLEJ, 0.215, 0.03, 0.05], ['kompas', null, 0, 0.125, 0.05]],
    plat: { x: 0, y: -0.03, w: 0.6, h: 0.36, prvky: [['pole', 0, 0.035, 0.3, 0.2], ['spinace', -0.25, -0.09, 0.034, ['!HLAVNÝ', 'ZAPAĽ.', 'PALIVO', 'RÁDIO']], ['radio', 0.2, -0.09, 0.15, 0.05, [['RÁDIO', '123.500']]], ['poistky', -0.06, -0.12, 6, 1], ['napis', -0.215, 0.1, 'PALIVO', 0.0055], ['napis', 0.215, 0.1, 'OLEJ', 0.0055], ['gombik', 0.1, -0.13, 0.011, 'VYVÁŽENIE']] } }; },
  // pc12: štyri rovnaké obrazovky do T (letová vľavo a vpravo, dve v strede nad sebou) a záložný horizont vľavo od ľavej, podľa opisu typu
  pc12: (r) => { const o = { w: 0.2, h: 0.152 }; return { miesta: [['obrazovka', { ...o, pad: r.pad, vne: r.vne }, 0, 0.03], ['obrazovka', { ...o, druh: 'mfd', hz: 4 }, 0.36, 0.03], ['obrazovka', { ...o, druh: 'mfd', hz: 2 }, 0.36, -0.14], ['obrazovka', { ...o, pad: r.pad, vne: r.vne, hz: 5 }, 0.72, 0.03], ['horizont', null, -0.145, 0.03, 0.05]],
    plat: { x: 0.36, y: -0.09, w: 1.1, h: 0.5, prvky: [['pole', 0, 0.12, 1.05, 0.2], ['pole', 0, -0.05, 0.24, 0.18], ['spinace', -0.5, -0.1, 0.034, ['!BAT 1', '!BAT 2', 'GEN 1', 'GEN 2', 'AVIONIKA', 'PALIVO', 'ZAPAĽ.', 'ŠTART']], ['spinace', 0.2, -0.1, 0.034, ['MAJÁK', 'POLOH.', 'PRISTÁV.', 'ROLOV.', 'ZÁBLESK', 'ODMRAZ.', 'PITOT']], ['napis', 0.48, -0.06, 'PODVOZOK'], ['gombik', 0.48, -0.1, 0.016, 'HORE  DOLU'], ['poistky', -0.5, -0.19, 12, 1], ['poistky', 0.2, -0.19, 12, 1], ['diera', -0.36, -0.03, 0.02], ['diera', 0.36, -0.03, 0.02]] } }; },
  // z37: starý poľnohospodársky stroj s ručičkovými prístrojmi a ukazovateľom plniaceho tlaku hviezdicového motora; odhad
  z37: (r) => { const a = 0.09, d = 0.078; return { miesta: [['rychlost', ry(r, 1), -a, a / 2, d], ['zatacka', null, 0, a / 2, d], ['vyska', null, a, a / 2, d], ['otacky', null, -a, -a / 2, d], ['kompas', null, 0, -a / 2, d], ['vario', { max: 10 }, a, -a / 2, d], ['rucicka', TLAK, -0.235, 0.04, 0.06], ['rucicka', OLEJ, 0.235, 0.04, 0.06], ['rucicka', PALIVO, 0.235, -0.04, 0.06]],
    plat: { x: 0, y: -0.07, w: 0.7, h: 0.5, farba: '#34382f', prvky: [['pole', 0, 0.07, 0.31, 0.21], ['spinace', -0.3, -0.1, 0.038, ['!HLAVNÝ', 'MAGNETO 1', 'MAGNETO 2', 'PALIVO', 'SVETLÁ', 'POSTREK']], ['radio', 0.21, -0.1, 0.16, 0.05, [['RÁDIO', '122.400']]], ['poistky', -0.1, -0.18, 8, 1], ['gombik', 0.14, -0.18, 0.013, 'DÁVKA'], ['gombik', 0.24, -0.18, 0.013, 'VYVÁŽENIE']] } }; },
  c172: (r) => { const a = 0.09, d = 0.08, R = { pad: r.pad, let: r.let, vne: r.vne, klapky: Math.round(r.pad * 1.75) }; return { miesta: [['rychlost', R, -a, a / 2, d], ['horizont', null, 0, a / 2, d], ['vyska', null, a, a / 2, d], ['zatacka', null, -a, -a / 2, d], ['kompas', null, 0, -a / 2, d], ['vario', { max: 10 }, a, -a / 2, d], ['otacky', null, 0.155, -0.125, 0.066], ['rucicka', PALIVO, -0.155, 0.05, 0.046], ['rucicka', OLEJ, -0.155, -0.005, 0.046], ['rucicka', { napis: 'VÝFUK', jedn: '°C', od: 300, do: 900, krok: 50, cisla: 200, z: 'vyfuk' }, 0.47, 0.03, 0.06]],
    plat: { x: 0.26, y: -0.19, w: 0.9, h: 0.6, farba: '#3a3c3f', prvky: [['pole', -0.262, 0.175, 0.41, 0.235], ['pole', 0.24, 0.2, 0.2, 0.17], ['radio', 0.03, 0.165, 0.17, 0.25, [['ZVUK', 'COM1  COM2  NAV', '#ffb02e'], ['COM 1', '118.000  121.500'], ['NAV 1', '113.80  108.00'], ['COM 2', '127.300  123.450'], ['ADF', '0375', '#ffb02e'], ['ODPOVEDAČ', '7000  ALT', '#ffb02e']]],
      ['diera', -0.26, 0.02, 0.017], ['diera', 0.26, 0.02, 0.017], ['gombik', -0.415, -0.075, 0.014, 'ZAPAĽOVANIE'], ['spinace', -0.36, -0.07, 0.034, ['!HLAVNÝ', '!ALT', 'PALIVO', 'MAJÁK', 'PRISTÁV.', 'ROLOV.', 'POLOH.', 'ZÁBLESK', 'PITOT']], ['gombik', -0.4, -0.16, 0.011, 'OSVETLENIE'], ['napis', -0.2, -0.16, 'NÚDZOVÁ BRZDA'], ['napis', 0.0, -0.045, 'PLYN'], ['napis', 0.07, -0.045, 'ZMES', 0.0065, '#e0564e'], ['napis', 0.17, -0.06, 'KLAPKY  0°  10°  20°  30°'], ['gombik', 0.17, -0.1, 0.012, ''], ['napis', -0.09, -0.16, 'VYVÁŽENIE'], ['poistky', 0.21, 0.07, 10, 2], ['napis', 0.3, -0.05, 'VETRANIE'], ['gombik', 0.27, -0.09, 0.012, 'KÚRENIE'], ['gombik', 0.33, -0.09, 0.012, 'VZDUCH'], ['napis', 0.3, 0.27, 'TEPLOTA VÝFUKU', 0.0055]] } }; },
};
/** typy s letovou obrazovkou namiesto šestice ručičkových prístrojov */
const SKLO = { sr22: 1, pc12: 1 };
const OCI = { wt9: [-0.27, 1.45, 0.32], c172: [-0.26, 1.62, 0.2], sr22: [-0.28, 1.62, 0.1], z50: [0, 1.62, 0.4], pc12: [-0.36, 2.12, -2.3], z37: [0, 2.55, -0.6] };
/** má lietadlo hotový model? */
export const maModel = (id) => !!TVARY[id];

const _os = new THREE.Vector3();
export class Lietadlo3D {
  /** i = { id, d: { f: zmenené farby }, op: opotrebenie, lod: 1 = úsporný model do diaľky a na telefón } */
  constructor(i) {
    this.G = new THREE.Group(); this.S = new THREE.Group(); this.G.add(this.S); this.lod = i.lod ? 1 : 0; this.M = []; this.K = []; this.H = []; this.N = []; this.R = []; this.kp = 0; this.st = 1; this.pv = 1; this.ko = [0, 0, 0, 0]; const S = (o) => new THREE.MeshStandardMaterial({ vertexColors: true, ...o });
    this.mat = { lak: S({ roughness: 0.34, metalness: 0.12, side: THREE.DoubleSide }), sklo: S({ roughness: 0.06, metalness: 0.75, transparent: true, opacity: 0.55, depthWrite: false }), mat: S({ roughness: 0.86 }), kov: S({ roughness: 0.32, metalness: 0.85 }) };
    this.mat.lak.onBeforeCompile = (sh) => { sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n\tif ( ! gl_FrontFacing ) diffuseColor.rgb = vec3( 0.2, 0.2, 0.21 );'); }; /* rub plechu je sivý: zvnútra kabíny a v otvoroch nevidno farby náteru */ this.daj(i);
  }
  /** prestavia model, len keď sa zmenil typ alebo farby */
  daj({ id, d = {}, op = [] }) {
    const r = najdiLietadlo(id), F = { ...r.far, ...(d.f || {}) }, k = r.id + JSON.stringify(F); this.i = { id, d, op }; if (k === this.k) return; this.k = k; this.r = r; const u = this.vr ? this.vr.rotation.z : 0; this.zmaz();
    const T = (this.T = (TVARY[r.id] || c172)(F, this.lod)), pridaj = (b, m) => { const o = new THREE.Mesh(b.build(), m); o.castShadow = o.receiveShadow = true; this.S.add(o); this.M.push(o); return o; };
    for (const [n, b] of Object.entries(T.b)) if (!b.empty) { const o = pridaj(b, this.mat[n]); if (n === 'sklo') { o.castShadow = false; o.renderOrder = 1; this.sk = o; } } this.vr = pridaj(T.vr, this.mat.lak); this.vr.position.set(...T.os); this.vr.rotation.z = u;
    if (T.pod) this.pod = pridaj(T.pod, this.mat.lak); for (const q of T.kl || []) { const o = pridaj(q.b, this.mat.lak); o.geometry.translate(-q.a[0], -q.a[1], -q.a[2]); o.position.set(...q.a); this.K.push({ o, os: new THREE.Vector3(q.e[0] - q.a[0], q.e[1] - q.a[1], q.e[2] - q.a[2]).multiplyScalar(q.k).normalize() }); }
    for (const q of T.hyb || []) { if (q.b.empty) continue; const o = pridaj(q.b, this.mat.lak); o.geometry.translate(-q.a[0], -q.a[1], -q.a[2]); o.position.set(...q.a); this.H.push({ o, druh: q.druh, k: q.k, uhol: q.uhol, os: new THREE.Vector3(q.e[0] - q.a[0], q.e[1] - q.a[1], q.e[2] - q.a[2]).multiplyScalar(q.k).normalize() }); }
    for (const q of T.nohy || []) { const o = pridaj(q.b, this.mat.lak); o.geometry.translate(-q.a[0], -q.a[1], -q.a[2]); o.position.set(...q.a); this.N.push({ o, os: new THREE.Vector3(...q.os), uhol: q.uhol }); }
    for (const q of T.riad || []) { const o = pridaj(q.b, this.mat.mat); o.castShadow = false; o.position.set(...q.p); this.R.push({ o, p: q.p, druh: q.druh, k: q.k || 0 }); }
    this.klapky(this.kp); this.postoj(this.st); this.podvozok(this.pv); this.kormidla(...this.ko);
  }
  /** natočí vrtuľu na uhol v radiánoch */
  toc(u) { this.vr.rotation.z = u; }
  /** vysunie klapky: 0 = zasunuté, 1 = naplno */
  klapky(k) { this.kp = k; for (const q of this.K) q.o.quaternion.setFromAxisAngle(_os.copy(q.os), k * this.T.klUhol); }
  /** stroj s ostrohou: 1 = stojí na zemi chvostom dolu (hangár), 0 = vodorovne ako v lete; uhol je v T.sklon, otáča sa okolo dotyku hlavných kolies */
  /** výchylky riadenia −1 až 1: kri = krídelká (kladné = náklon vpravo), vys = výškovka (kladné = pritiahnuté, nos hore), sme = smerovka (kladné = vpravo), plyn 0 až 1. Hýbe plochami aj volantom, kniplom, pedálmi a pákou plynu v kabíne. */
  kormidla(kri = 0, vys = 0, sme = 0, plyn = 0) {
    this.ko = [kri, vys, sme, plyn]; for (const q of this.H) q.o.quaternion.setFromAxisAngle(_os.copy(q.os), q.druh === 'kri' ? -kri * q.k * q.uhol : q.druh === 'vys' ? -vys * q.uhol : sme * q.uhol);
    for (const q of this.R) { const o = q.o, p = q.p; if (q.druh === 'volant') { o.rotation.z = -kri * 1.1; o.position.z = p[2] + vys * 0.07; } else if (q.druh === 'knipl') o.rotation.set(vys * 0.28, 0, -kri * 0.28); else if (q.druh === 'pedal') o.position.z = p[2] - q.k * sme * 0.05; else if (q.druh === 'plyn') o.position.z = p[2] + 0.07 - plyn * 0.09; }
  }
  postoj(v) { this.st = v; const a = (this.T.sklon || 0) * v, z = this.T.zh || 0; this.bx = a; this.S.rotation.x = a; this.S.position.set(0, z * Math.sin(a), z - z * Math.cos(a)); }
  /** zaťahovací podvozok: 1 = vonku, 0 = schovaný (stroje s pevným podvozkom to nechajú tak) */
  podvozok(v) { this.pv = v; if (this.pod) this.pod.visible = v > 0.5; for (const q of this.N) { q.o.visible = v > 0.04; q.o.quaternion.setFromAxisAngle(_os.copy(q.os), (1 - v) * q.uhol); } }
  zmaz() { for (const o of this.M) { this.S.remove(o); o.geometry.dispose(); } this.M = []; this.K = []; this.H = []; this.N = []; this.R = []; this.vr = this.pod = this.sk = null; }
  uprac() { this.zmaz(); for (const m of Object.values(this.mat)) m.dispose(); }
}

let KRUH = null;
/** Lietadlo za letu: rovnaké rozhranie ako RogaloModel (src/rogalo-model.js). T = { x, y, z, a = kurz, p = sklon nosa, r = náklon, ot = otáčky 0 až 1,35, kl = klapky 0 až 1, pod = podvozok }, zem = výška terénu pod strojom.
 *  Nepovinné: kri, vys, sme = výchylky riadenia −1 až 1, turb = turbulencia 0 až 1, pal = palivo 0 až 1, g = násobok, sklz = guľôčka −1 až 1. Klapky a podvozok sa vysúvajú plynulo.
 *  Pri vyšších otáčkach nahradí listy vrtule priesvitný kotúč. Model je vodorovne; stroj s ostrohou má na zemi stáť so sklonom L.T.sklon (radiány, nos hore), to dáva let cez T.p. */
export class LietadloLet {
  constructor(scene, i) {
    this.scene = scene; this.trieda = 'lietadlo'; this.L = new Lietadlo3D(i); this.L.postoj(0); this.kl = 0; this.pod = 1; this.ko = [0, 0, 0, 0]; this.G = this.L.G; this.G.rotation.order = 'YXZ'; this.f = 0; if (!KRUH) KRUH = { g: new THREE.CircleGeometry(1, 72), t: new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2) };
    this.mD = new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }); this.di = new THREE.Mesh(KRUH.g, this.mD); this.L.S.add(this.di);
    this.mT = new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.3, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }); this.tien = new THREE.Mesh(KRUH.t, this.mT); this.tien.renderOrder = 2; scene.add(this.G, this.tien); this.nastav();
  }
  nastav() { const T = this.L.T, R = this.L.r.vrt || 0.95; /** oči pilota v súradniciach modelu */ this.oci = OCI[this.L.r.id] || [0, 1.5, 0]; this.di.position.set(T.os[0], T.os[1], T.os[2] - 0.02); this.di.scale.setScalar(R); }
  /** pohľad pilota: sklá sa nekreslia, aby nefarbili výhľad; vnútro kabíny a kapota ostávajú */
  kabina(b) { this.vnu = !!b; if (this.L.sk) this.L.sk.visible = !b; if (b && !this.dos) { const r = this.L.r; this.dos = new Doska(PANEL[r.id] ? { ...PANEL[r.id](r), lod: this.L.lod } : SKLO[r.id] ? sklo(r) : sestica(r)); this.dos.G.position.set(...(DOSKA[r.id] || [0, 1.2, -0.6])); this.L.S.add(this.dos.G); } if (this.dos) this.dos.G.visible = !!b; }
  /** iný stroj alebo farby */
  zmen(i) { const id = this.L.r.id; this.L.daj(i); if (this.dos && id !== this.L.r.id) { this.L.S.remove(this.dos.G); this.dos.uprac(); this.dos = null; } this.nastav(); this.kabina(this.vnu); }
  daj(T, dt, zem) {
    const { G, L } = this; G.visible = true; G.position.set(T.x, T.y, T.z); G.rotation.set(T.p || 0, T.a || 0, -(T.r || 0)); const ot = T.ot || 0; this.f += dt * ot * 42; L.toc(this.f); L.vr.visible = ot < 0.55; this.di.visible = ot > 0.22; this.mD.opacity = 0.07 + 0.1 * Math.min(1, ot); if (T.kl !== undefined) { this.kl += (T.kl - this.kl) * Math.min(1, dt * 1.2); if (Math.abs(this.kl - L.kp) > 0.002) L.klapky(this.kl); } if (T.pod !== undefined) { this.pod += Math.max(-dt / 6, Math.min(dt / 6, T.pod - this.pod)); if (Math.abs(this.pod - L.pv) > 0.002) L.podvozok(this.pod); }
    // kormidlá: let môže poslať T.kri, T.vys, T.sme (−1 až 1); inak sa odhadnú z toho, ako rýchlo sa mení náklon, sklon a kurz
    { const o = this.o0, d = Math.max(dt, 1e-3), u = (a) => Math.atan2(Math.sin(a), Math.cos(a)), m = (x) => Math.max(-1, Math.min(1, x)), r = T.r || 0, p = T.p || 0, a = T.a || 0, kri = T.kri !== undefined ? T.kri : o ? m(u(r - o[0]) / d * 1.6) : 0, vys = T.vys !== undefined ? T.vys : o ? m(u(p - o[1]) / d * 3 + Math.abs(Math.sin(r)) * 0.25) : 0, sme = T.sme !== undefined ? T.sme : o ? m(T.let === 0 || T.let === false ? -u(a - o[2]) / d * 2.5 : kri * 0.5) : 0, k = Math.min(1, dt * 7), C = this.ko; this.o0 = [r, p, a];
      C[0] += (kri - C[0]) * k; C[1] += (vys - C[1]) * k; C[2] += (sme - C[2]) * k; C[3] = Math.min(1, ot / 1.35); L.kormidla(C[0], C[1], C[2], C[3]); }
    // chvenie: turbulencia z T.turb (0 až 1), na zemi jemne trasie motor
    { const tr = Math.min(1, (T.turb || 0) + (ot > 0.1 && (T.v || 0) < 3 ? 0.12 : 0)), t = (this.t = (this.t || 0) + dt), S = L.S; S.rotation.z = tr * 0.012 * (Math.sin(t * 7.3) + 0.6 * Math.sin(t * 17.1 + 1)); S.rotation.x = (L.bx || 0) + tr * 0.008 * (Math.sin(t * 9.1 + 2) + 0.5 * Math.sin(t * 21.7)); S.rotation.y = tr * 0.006 * Math.sin(t * 5.3 + 0.7); } if (this.vnu && this.dos) this.dos.daj(T, dt);
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem; this.tien.visible = h > 0.4 && h < 400; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); const s = L.T.tien + h * 0.01; this.tien.scale.set(s, 1, s); }
  }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); if (this.dos) this.dos.uprac(); this.L.uprac(); this.mD.dispose(); this.mT.dispose(); }
}
