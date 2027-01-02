// Model vrtuľníka podľa skutočných rozmerov (src/planes/vrtulniky.js): trup s oknami, kryt motora, chvostový nosník, kýl, stabilizátor, nosný a chvostový rotor, lyžiny alebo kolesá, vnútro kabíny. Jeden spôsob stavby pre všetky typy, tvar určujú údaje stroja.
// Počiatok je na zemi pod hlavou rotora, nos smeruje k −z, jednotky metre. Vrtulnik3D stojí v hale, VrtulnikLet je stroj hráča za letu. Detaily tvaru sú odhad podľa výkresov a fotografií; priemer rotora, dĺžka a výška sú skutočné.
import * as THREE from 'three';
import { Builder } from '../build.js';
import { zapec, Siet, krivka, profil, NU, zavesy, pohyb, novePohyby, tmavsia, stitok, pismo, ciselnik } from './vetron3d.js';
import { Doska } from './pristroje3d.js';
import { najdiVrtulnik, farbyVrtulnika } from './vrtulniky.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), GUMA = 0x1b1c1e, KOV = 0x8d9499, TMA = 0x15181b;
/** čísla pohyblivých dielov v kabíne (listy rotora majú vlastné, 1 až počet listov) */
const PAKA = 7, KOLEKTIV = 10, uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a));
function stavba(v, F, lod = 0) {
  const dal = lod >= 1, q = v.tv, S = new Siet(), G = new Siet(), b = new Builder(), n = b, P = new Builder(), ZV = [], STIT = [], z0 = -q.hl[0], Z = (z) => z + z0, f = F;
  const sir = krivka(q.tp, 1), vrch = krivka(q.tp, 2), spod = krivka(q.tp, 3), zA = q.tp[0][0], zB = q.tp[q.tp.length - 1][0], NT = dal ? 26 : lod ? 44 : 64, NO = dal ? 14 : lod ? 20 : 28, e = q.hr || 0.8;
  // trup: prierezy od nosa dozadu; sklá sú zo siete vynechané a idú do priehľadnej
  const zz = Array.from({ length: NT + 1 }, (_, i) => zA + (zB - zA) * i / NT), sn = (i) => Math.sin((i + 0.5) / NO * Math.PI * 2);
  const rad = (z, k = 1) => { const w = Math.max(0.02, sir(z)), h1 = vrch(z), h0 = spod(z), y = h0 + (h1 - h0) * 0.45, R = []; for (let i = 0; i < NO; i++) { const a = i / NO * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); R.push([Math.sign(c) * Math.abs(c) ** e * w * k, y + (s > 0 ? Math.abs(s) ** e * (h1 - y) : -(Math.abs(s) ** e) * (y - h0)) * k, Z(z)]); } return R; };
  const pov = (z, a, k = 1) => { const w = Math.max(0.02, sir(z)), h1 = vrch(z), h0 = spod(z), y = h0 + (h1 - h0) * 0.45, c = Math.cos(a), s = Math.sin(a); return [Math.sign(c) * Math.abs(c) ** e * w * k, y + (s > 0 ? Math.abs(s) ** e * (h1 - y) : -(Math.abs(s) ** e) * (y - h0)) * k, Z(z)]; }, ciara = (B, r, col) => { for (let i = 0; i + 1 < B.length; i++) b.rod(B[i], B[i + 1], r, col, 5); };
  const sklo = (a, i) => { const z = (zz[a] + zz[a + 1]) / 2, s = sn(i); return q.okn.some(([o0, o1, s0, s1]) => z > o0 && z < o1 && s > s0 && (s1 >= 1 || s < s1)); };
  const RR = zz.map((z) => rad(z)), pr0 = 0.18, pr1 = 0.62;
  S.pas(RR, (a, i) => { const t = (zz[a] - zA) / (zB - zA), s = Math.sin(i / NO * Math.PI * 2); return dal && t > pr0 && t < pr1 && s < -0.02 && s > -0.32 ? f.pruh : f.trup; }, true, sklo);
  if (!dal) { const zs = zz.filter((z) => (z - zA) / (zB - zA) > pr0 && (z - zA) / (zB - zA) < pr1); for (const k of [-1, 1]) S.pas(zs.map((z) => [0.03, 0.13, 0.23, 0.33].map((a) => pov(z, k > 0 ? -a : Math.PI + a, 1.004))), f.pruh); } // ozdobný pás s ostrým okrajom
  G.pas(RR, f.kabina, true, (a, i) => !sklo(a, i));
  if (!dal) { // výstelka kabíny (zvnútra sivá, strop svetlý) a tesnenie okolo skiel
    const zk = q.sed[q.sed.length - 1][1] + 0.5, nk = Math.max(2, zz.findIndex((z) => z > zk) + 1 || zz.length); S.pas(zz.slice(0, nk).map((z) => rad(z, 0.965)), (a, i) => (Math.sin(i / NO * Math.PI * 2) > 0.55 ? 0xb4b6b3 : 0x50545a), true, sklo);
    if (!lod) { const sk = (a, i) => a >= 0 && a < NT && sklo(a, (i + NO) % NO), tes = (A, B) => b.rod(A, B, 0.009, 0x131517, 4); for (let a = 0; a < NT; a++) for (let i = 0; i < NO; i++) if (sklo(a, i)) { const j = (i + 1) % NO; if (!sk(a - 1, i)) tes(RR[a][i], RR[a][j]); if (!sk(a + 1, i)) tes(RR[a + 1][i], RR[a + 1][j]); if (!sk(a, i - 1)) tes(RR[a][i], RR[a + 1][i]); if (!sk(a, i + 1)) tes(RR[a][j], RR[a + 1][j]); } } }
  // kryt motora a reduktora nad kabínou, stĺp a hlava rotora
  const kryt = ([k0, k1, kw, ky, x0 = 0, yb = null], col = f.trup) => { const R = []; for (let i = 0; i <= 14; i++) { const u = i / 14, k = Math.sin(Math.PI * (0.04 + 0.92 * u)) ** 0.45, z = k0 + (k1 - k0) * u, y0 = yb === null ? vrch(med(z, zA, zB)) - 0.12 : yb, h = (ky - y0) * k; R.push(Array.from({ length: 14 }, (_, j) => { const a = j / 14 * Math.PI * 2; return [x0 + Math.cos(a) * kw * k, y0 + (yb === null ? Math.max(0, Math.sin(a)) : 0.5 + 0.5 * Math.sin(a)) * h, Z(z)]; })); } S.pas(R, col, true); };
  if (q.kap) kryt(q.kap); for (const k of q.kap2 || []) kryt(k); // motory ako samostatné kryty vedľa seba alebo za reduktorom
  for (const [x, y, z, r, hrib] of q.vst || []) { b.rod([x, y, Z(z)], [x, y, Z(z) + 0.3], r, f.trup, 14); b.rod([x, y, Z(z) - 0.012], [x, y, Z(z) + 0.02], r * 0.8, 0x0c0e10, 14); if (hrib) b.geo(new THREE.SphereGeometry(r * 0.72, 12, 8, 0, 6.2832, 0, 1.6).rotateX(-Math.PI / 2), tmavsia(f.trup, 0.9), new THREE.Matrix4().makeTranslation(x, y, Z(z) - 0.05)); } // vstupy vzduchu do motorov, pri Mi-17 s ochranným hríbom
  for (const [x, y, za, zb, r] of q.nadrze || []) for (const k of [-1, 1]) { const R = []; for (let i = 0; i <= 10; i++) { const u = i / 10, kk = Math.sin(Math.PI * (0.03 + 0.94 * u)) ** 0.35; R.push(Array.from({ length: 12 }, (_, j) => [k * x + Math.cos(j / 12 * 6.2832) * r * kk, y + Math.sin(j / 12 * 6.2832) * r * kk, Z(za + (zb - za) * u)])); } S.pas(R, f.trup, true); } // vonkajšie nádrže po bokoch
  if (q.mot) { const [za, zb, ya, yb, w] = q.mot; b.box(0, (ya + yb) / 2, Z((za + zb) / 2), w, yb - ya, zb - za, 0x2a2d30); for (const s of [-1, 1]) { b.rod([s * w * 0.5, ya + (yb - ya) * 0.6, Z(za) + 0.12], [s * w * 0.5, ya + (yb - ya) * 0.6, Z(zb) - 0.1], 0.07, 0x8d9499, 8); b.rod([s * w * 0.3, ya, Z(za)], [s * w * 0.55, yb, Z(zb)], 0.012, 0x8d9499, 5); } } // odkrytý motor pod chvostovým nosníkom
  const hy = q.hl[1], my = q.kap ? q.kap[3] - 0.1 : vrch(q.hl[0]), mr = v.roz * 0.006 + 0.015; b.rod([0, my, 0], [0, hy, 0], mr, KOV, 10);
  // chvostový nosník
  { const R = []; for (const [z, r, y] of q.ch) R.push(Array.from({ length: 14 }, (_, j) => [Math.cos(j / 14 * 6.2832) * r, y + Math.sin(j / 14 * 6.2832) * r, Z(z)])); const k = q.ch[q.ch.length - 1]; R.push(R[R.length - 1].map(() => [0, k[2], Z(k[0]) + k[1]])); S.pas(R, f.trup, true); }
  // kýl hore aj dole, stabilizátor s koncovými plochami
  { const K = q.kyl, us = []; if (K.dh > 0.05) us.push(-K.dh / K.h, -K.dh / K.h * 0.5); us.push(0, 0.5, 1); const R = us.map((u) => profil([0, K.y + u * K.h, Z(K.z) + Math.abs(u) * K.sp], K.c * (1 - Math.abs(u) * (1 - K.zu)), [1, 0, 0], 0.12)); const st = (r) => { const c = r.reduce((a, p) => [a[0] + p[0] / r.length, a[1] + p[1] / r.length, a[2] + p[2] / r.length], [0, 0, 0]); return r.map(() => c); }; S.pas([st(R[0]), ...R, st(R[R.length - 1])], (a, i) => (i > NU * 0.7 && i < NU * 2 - NU * 0.7 ? f.pruh : f.trup), true); }
  if (q.st) { const s = q.st; for (const k of [-1, 1]) { if (s.jedna && s.jedna !== k) continue; const R = [0, 0.6, 0.97, 1].map((u) => profil([k * u * s.roz / 2, s.y, Z(s.z) + u * s.c * 0.1], s.c * (1 - 0.25 * u) * (u === 1 ? 0.5 : 1), [0, 1, 0], 0.1)); S.pas(R, f.trup, true); if (s.kon) S.pas([-0.55, -0.3, 0, 0.4, 0.75].map((u) => profil([k * s.roz / 2, s.y + u * s.kon, Z(s.z) + Math.abs(u) * s.c * 0.9], s.c * (1 - Math.abs(u) * 0.75), [1, 0, 0], 0.08)), f.trup, true); } }
  // podvozok: lyžiny s priečkami, alebo kolesá so vzperami
  if (q.lyz) { const l = q.lyz, r = 0.028 + v.roz * 0.0012; for (const k of [-1, 1]) { b.rod([k * l.x, r, Z(l.z0)], [k * l.x, r, Z(l.z1)], r, TMA, 8); b.rod([k * l.x, r, Z(l.z0)], [k * l.x, r + 0.16, Z(l.z0) - 0.3], r, TMA, 8); for (const z of l.pr) { b.rod([k * l.x, r, Z(z)], [k * Math.min(l.x * 0.55, sir(z) * 0.8), l.yt, Z(z)], r * 0.95, TMA, 8); } } for (const z of l.pr) b.rod([-Math.min(l.x * 0.55, sir(z) * 0.8), l.yt, Z(z)], [Math.min(l.x * 0.55, sir(z) * 0.8), l.yt, Z(z)], r * 0.95, TMA, 8); }
  for (const [x, z, r, dvoj] of q.kol || []) { const sw = r * 0.55; for (const o of dvoj ? [-sw * 0.7, sw * 0.7] : [0]) { b.rod([x + o - sw / 2, r, Z(z)], [x + o + sw / 2, r, Z(z)], r, GUMA, 20); b.rod([x + o - sw / 2 - 0.005, r, Z(z)], [x + o + sw / 2 + 0.005, r, Z(z)], r * 0.5, 0xc9ced2, 12); } if (dvoj) b.rod([-sw * 0.8, r, Z(z)], [sw * 0.8, r, Z(z)], 0.04, KOV, 8); const sx = Math.sign(x), ys = spod(z), w = sir(z); if (x) { b.rod([x - sx * sw * 0.6, r, Z(z)], [sx * w * 0.9, ys + (vrch(z) - ys) * 0.45, Z(z)], 0.06, KOV, 8); b.rod([x - sx * sw * 0.6, r, Z(z)], [sx * w * 0.6, ys + 0.1, Z(z) - 0.9], 0.045, KOV, 8); b.rod([x - sx * sw * 0.6, r, Z(z)], [sx * w * 0.6, ys + 0.1, Z(z) + 0.6], 0.045, KOV, 8); } else b.rod([0, r, Z(z)], [0, ys + 0.1, Z(z) + 0.1], 0.06, KOV, 8); }
  // vnútro: podlaha, sedadlá, prístrojová doska s krytom, páky riadenia; pilot je zvlášť a pri pohľade z očí sa skryje
  const [px, pz] = q.sed[0], pod = (z) => spod(z) + 0.1, oy = Math.min(pod(pz) + 1.12, vrch(pz) - 0.2), oci = [px, oy, Z(pz)], zd = pz - 0.78, doska = { p: [q.pw > 0.8 ? 0 : px * (q.pw > 0.5 ? 0.5 : 0), oy - 0.42, Z(zd)], w: q.pw, h: q.pw < 0.5 ? 0.34 : 0.3, sklon: 0.2 };
  if (!dal) {
  { const [dx, dy, dz] = doska.p; n.box(dx, dy, dz, q.pw, doska.h, 0.03, TMA, 0, -doska.sklon); n.box(dx, dy + doska.h / 2 + 0.015, dz + 0.06, q.pw * 1.08, 0.025, 0.2, 0x0e1012); n.box(dx, (dy - doska.h / 2 + pod(zd)) / 2, dz + 0.05, Math.min(q.pw, 0.3), dy - doska.h / 2 - pod(zd), 0.16, 0x1b1e22); }
  { const za = q.sed[0][1] - 0.9, zb = q.sed[q.sed.length - 1][1] + 0.5; n.box(0, pod((za + zb) / 2) - 0.02, Z((za + zb) / 2), sir((za + zb) / 2) * 1.7, 0.04, zb - za, 0x2b2e33); n.box(0, pod(zb) + 0.6, Z(zb) + 0.05, sir(zb) * 1.75, 1.2, 0.04, 0x33373d); }
  q.sed.forEach(([x, z], i) => { const y = pod(z); n.box(x, y + 0.3, Z(z) + 0.05, 0.42, 0.1, 0.42, 0x3a3f45); n.box(x, y + 0.66, Z(z) + 0.3, 0.42, 0.68, 0.08, 0x3a3f45, 0, -0.18); if (i < 2) { const B = i || dal ? b : P; B.geo(new THREE.SphereGeometry(0.12, 14, 10), 0xe9e6dc, new THREE.Matrix4().makeTranslation(x, oy + 0.02, Z(z) + 0.06)); B.box(x, oy - 0.1, Z(z) + 0.02, 0.1, 0.09, 0.09, 0xe2b48c); B.box(x, oy - 0.42, Z(z) + 0.1, 0.4, 0.5, 0.22, 0x2f4a6b, 0, -0.15); } });
  { const y = pod(pz); n.rod([px, y, Z(pz) - 0.38], [px, y + 0.5, Z(pz) - 0.42], 0.013, 0x2b2f34, 8); n.rod([px, y + 0.5, Z(pz) - 0.42], [px, y + 0.6, Z(pz) - 0.43], 0.02, 0x101214, 8); const xs = px - 0.26; n.rod([xs, y + 0.22, Z(pz) + 0.1], [xs, y + 0.4, Z(pz) - 0.25], 0.013, 0x2b2f34, 8); n.rod([xs, y + 0.4, Z(pz) - 0.25], [xs, y + 0.43, Z(pz) - 0.33], 0.02, 0x101214, 8); }
  // detaily: obrysy dverí, stredný stĺpik čelného skla, polohové svetlá, maják, snímač tlaku, výfuky, antény, pristávacie svetlo
  { const ram = tmavsia(f.trup, 0.62), A = Array.from({ length: 9 }, (_, i) => -0.75 + i * 0.26); for (const k of [-1, 1]) { for (const z of [pz - 0.58, pz + 0.42]) ciara(A.map((a) => pov(z, k > 0 ? a : Math.PI - a, 1.006)), 0.009, ram); ciara([0, 0.25, 0.5, 0.75, 1].map((u) => pov(pz - 0.58 + u, k > 0 ? -0.75 : Math.PI + 0.75, 1.006)), 0.009, ram); const kl = pov(pz + 0.3, k > 0 ? -0.15 : Math.PI + 0.15, 1.02); b.box(kl[0], kl[1], kl[2], 0.02, 0.025, 0.1, 0x2a2d30); }
    const o = q.okn[0]; ciara(Array.from({ length: 8 }, (_, i) => pov(o[0] + 0.03 + (Math.min(o[1], pz - 0.35) - o[0] - 0.03) * i / 7, Math.PI / 2, 1.008)), 0.012, f.trup);
    for (const [k, col] of [[-1, 0xd21f1f], [1, 0x1fae4a]]) { const p = pov(pz + 0.2, k > 0 ? 0 : Math.PI, 1.03); b.geo(new THREE.SphereGeometry(0.035, 8, 6), col, new THREE.Matrix4().makeTranslation(p[0], p[1], p[2])); }
    const K = q.kyl, kc = q.ch[q.ch.length - 1]; b.geo(new THREE.SphereGeometry(0.045, 8, 6), 0xe02020, new THREE.Matrix4().makeTranslation(0, K.y + K.h + 0.03, Z(K.z) + K.sp + K.c * K.zu * 0.5)); b.geo(new THREE.SphereGeometry(0.03, 8, 6), 0xf4f2e6, new THREE.Matrix4().makeTranslation(0, kc[2], Z(kc[0]) + kc[1] + 0.02));
    { const p = pov(zA + 0.3, -0.5, 1.02); b.rod(p, [p[0] + 0.02, p[1] - 0.03, p[2] - 0.28], 0.008, KOV, 5); const l = pov(zA + 0.4, -Math.PI / 2, 1.01); b.geo(new THREE.SphereGeometry(0.055, 8, 6), 0xf4f2e6, new THREE.Matrix4().makeTranslation(l[0], l[1], l[2])); }
    if (q.kap) { const [k0, k1, kw, ky] = q.vyf || q.kap, z = k0 + (k1 - k0) * 0.68, y = vrch(med(z, zA, zB)) + (ky - vrch(med(z, zA, zB))) * 0.45; for (const x of v.motory > 1 ? [-1, 1] : [1]) b.rod([x * kw * 0.5, y, Z(z)], [x * kw * 1.12, y + 0.03, Z(z) + 0.32], 0.04 + v.roz * 0.003, 0x3a3330, 8); }
    if (q.lyz && q.kyl.dh > 0.3) { const K2 = q.kyl, zz2 = Z(K2.z) + K2.dh * K2.sp / K2.h + K2.c * 0.35; b.rod([0, K2.y - K2.dh + 0.05, zz2], [0, K2.y - K2.dh - 0.1, zz2 + 0.12], 0.012, KOV, 5); } // ochranná ostroha pod kýlom
    { const c0 = q.ch[0], c1 = q.ch[q.ch.length - 1], u = 0.4, z = c0[0] + (c1[0] - c0[0]) * u, r = c0[1] + (c1[1] - c0[1]) * u, y = c0[2] + (c1[2] - c0[2]) * u; b.rod([0, y + r, Z(z)], [0, y + r + 0.22, Z(z) + 0.1], 0.006, 0x2a2d30, 5); b.rod([0, spod(pz + 0.7), Z(pz + 0.7)], [0, spod(pz + 0.7) - 0.12, Z(pz + 0.75)], 0.01, 0x2a2d30, 5); }
    // šikmý pult pod doskou so spínačmi a rádiom, kompas na kryte, tlačidlo na páke, pri dvoch motoroch stropný panel s pákami motorov
    if (!lod) { const [dx, dy, dz] = doska.p, cw = Math.min(q.pw, 0.34), a = 1.0, yc = dy - doska.h / 2 - 0.1, zc = dz + 0.25, co = Math.cos(a), si = Math.sin(a); n.box(dx, yc, zc, cw, 0.26, 0.02, 0x1b1e22, 0, -a); STIT.push([dx, yc + si * 0.012, zc + co * 0.012, cw * 0.96, 0.25, a, 0, 262, 300, 512]);
      for (let k = 0; k < 6; k++) { const lx = (k - 2.5) * cw * 0.15, ly = -0.085, A = [dx + lx, yc + ly * co + si * 0.012, zc - ly * si + co * 0.012]; n.rod(A, [A[0], A[1] + si * 0.02 + 0.008, A[2] + co * 0.02], 0.0045, 0xc9ced2, 5); }
      n.geo(new THREE.SphereGeometry(0.032, 10, 8), 0x101214, new THREE.Matrix4().makeTranslation(dx, dy + doska.h / 2 + 0.058, dz + 0.06)); n.box(px, pod(pz) + 0.612, Z(pz) - 0.428, 0.014, 0.014, 0.014, 0xc62828);
      if (q.pw > 0.8) { const x0 = dx - q.pw / 2 + 0.03, x1 = dx + q.pw / 2 - 0.03, pxi = med(px, x0 + 0.19, x1 - 0.19), [xa, xb] = px > dx ? [x0, pxi - 0.21] : [pxi + 0.21, x1], w = xb - xa, h = doska.h - 0.1, sk = doska.sklon; doska.xp = pxi; if (w > 0.2) STIT.push([(xa + xb) / 2, dy - 0.03 * Math.cos(sk) + Math.sin(sk) * 0.017, dz + 0.03 * Math.sin(sk) + Math.cos(sk) * 0.017, w, h, sk, 0, 0, 512, Math.min(250, Math.round(512 * h / w))]); }
      if (v.motory > 1) { const zs = pz - 0.28, ys = vrch(zs) * 0.965 - 0.09; n.box(0, ys, Z(zs), 0.34, 0.035, 0.42, 0x1b1e22); for (const s of [-1, 1]) { n.rod([s * 0.05, ys - 0.02, Z(zs) + 0.12], [s * 0.05, ys - 0.1, Z(zs) + 0.05], 0.009, KOV, 6); n.rod([s * 0.05, ys - 0.1, Z(zs) + 0.05], [s * 0.05, ys - 0.13, Z(zs) + 0.03], 0.016, 0xc62828, 8); for (let k = 0; k < 4; k++) n.rod([s * 0.12, ys - 0.018, Z(zs) - 0.15 + k * 0.06], [s * 0.12, ys - 0.04, Z(zs) - 0.14 + k * 0.06], 0.0045, 0xc9ced2, 5); } } }
    // kabína: stredový panel, pedále, pásy, opierky hlavy, závesy riadiacej páky a páky kolektívu
    const y = pod(pz), xs = px - 0.26; if (q.sed.length > 1 && Math.abs(q.sed[1][1] - pz) < 0.2) n.box((px + q.sed[1][0]) / 2, y + 0.16, Z(pz) - 0.25, 0.13, 0.3, 0.8, 0x1b1e22);
    for (const s of [-1, 1]) n.box(px + s * 0.1, y + 0.1, Z(pz) - 0.86, 0.08, 0.12, 0.02, 0x2b2f34, 0, -0.5);
    q.sed.forEach(([x, z]) => { const ys = pod(z); n.box(x, ys + 1.05, Z(z) + 0.37, 0.2, 0.16, 0.06, 0x2b2f34, 0, -0.18); for (const s of [-1, 1]) n.box(x + s * 0.1, ys + 0.68, Z(z) + 0.25, 0.04, 0.6, 0.012, 0x8a9299, 0, -0.18); });
    ZV.push([px - 0.035, px + 0.035, y - 0.01, y + 0.63, Z(pz) - 0.47, Z(pz) - 0.36, [px, y, Z(pz) - 0.38, PAKA]], [xs - 0.03, xs + 0.03, y + 0.2, y + 0.47, Z(pz) - 0.37, Z(pz) + 0.12, [xs, y + 0.22, Z(pz) + 0.1, KOLEKTIV]]);
    // pilot: slúchadlá a ruky na riadení
    { const hy_ = oy + 0.02, hz = Z(pz) + 0.06; for (const s of [-1, 1]) P.geo(new THREE.SphereGeometry(0.05, 8, 6), 0x1b1e22, new THREE.Matrix4().makeTranslation(px + s * 0.118, hy_, hz)); P.box(px, hy_ + 0.118, hz, 0.24, 0.018, 0.035, 0x1b1e22); P.box(px, hy_ + 0.01, hz - 0.112, 0.17, 0.035, 0.02, 0x14171a); P.rod([px + 0.2, oy - 0.25, hz], [px + 0.22, oy - 0.5, hz - 0.2], 0.045, 0x2f4a6b, 7); P.rod([px + 0.22, oy - 0.5, hz - 0.2], [px + 0.03, y + 0.58, Z(pz) - 0.4], 0.038, 0x2f4a6b, 7); P.rod([px - 0.2, oy - 0.25, hz], [px - 0.24, oy - 0.52, hz - 0.12], 0.045, 0x2f4a6b, 7); P.rod([px - 0.24, oy - 0.52, hz - 0.12], [xs, y + 0.42, Z(pz) - 0.3], 0.038, 0x2f4a6b, 7); }
  }
  }
  return { telo: lod ? zapec(S.build()) : S.build(), sklo: G.build(), drobne: zavesy(b.build(), ZV), pilot: zavesy(P.build()), oci, doska, z0, hy, stit: STIT };
}
/** všetky listy nosného rotora v jednej sieti: list j smeruje od osi pod uhlom j/n, nesie číslo dielu j + 1 (natáčanie okolo vlastnej osi), ohyb a vzopätie listov robí vrcholový program podľa vzdialenosti od osi */
function listyGeo(R, c, kor, n, far, lod) {
  const S = new Siet(), U = lod >= 1 ? [0, 0.08, 0.5, 0.985, 1] : [0, 0.08, 0.3, 0.55, 0.78, 0.985, 1], OS = [];
  for (let j = 0; j < n; j++) { const a = j / n * Math.PI * 2, co = Math.cos(a), si = Math.sin(a), ot = (p) => [p[0] * co + p[2] * si, p[1], -p[0] * si + p[2] * co];
    const rez = U.map((u, i) => profil([kor + (R - kor) * u, 0, -c * (i === 0 ? 0.18 : 0.3)], c * (i === 0 ? 0.45 : i === U.length - 1 ? 0.6 : 1), [0, 1, 0], i === 0 ? 0.3 : 0.12).map(ot)), st = (r) => { const m = r.reduce((s, q) => [s[0] + q[0] / r.length, s[1] + q[1] / r.length, s[2] + q[2] / r.length], [0, 0, 0]); return r.map(() => m); };
    OS.push(new THREE.Vector3(co, 0, -si)); S.kf = [0, 0, 0, j + 1]; S.pas([st(rez[0]), ...rez, st(rez[rez.length - 1])], (r) => (r >= U.length - 1 ? 0xd9a520 : far), true); }
  S.kf = null; return { g: S.build(), OS };
}

export class Vrtulnik3D {
  /** i = { id, d: { f: zmenené farby }, op, lod }; lod: 0 = celý stroj s kabínou, 0.5 = redšia sieť pre telefón, 1 a viac = stroj v diaľke bez vnútra */
  constructor(i) {
    this.G = new THREE.Group(); this.S = new THREE.Group(); this.G.add(this.S); this.U = novePohyby(); this.UL = novePohyby(); this.lod = (i && i.lod) || 0;
    this.mT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0.15, side: THREE.DoubleSide }); this.mS = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.72, side: THREE.DoubleSide }); this.mD = pohyb(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2 }), this.U);
    this.mL = pohyb(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.1, transparent: true, side: THREE.DoubleSide }), this.UL); this.mZ = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.1, transparent: true }); this.mK = new THREE.MeshBasicMaterial({ color: 0x20242a, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    this.ot = 0; this.c = 0; if (i) this.daj(i);
  }
  /** prerobí model, keď sa zmenil stroj alebo jeho farby */
  daj({ id, d = {}, op = [], lod = this.lod }) {
    this.i = { id, d, op }; this.lod = lod; const v = najdiVrtulnik(id); if (!v) return; const F = farbyVrtulnika(v, d), k = id + lod + JSON.stringify(F); if (k === this.k) return; this.k = k; this.v = v; this.zmaz(); this.zrusDosku(); const s = stavba(v, F, lod), q = v.tv, dal = lod >= 1;
    const pridaj = (g, m, tien = true, kam = this.S) => { const o = new THREE.Mesh(g, m); o.castShadow = tien; o.receiveShadow = tien; kam.add(o); this.D.push(o); return o; };
    this.D = []; pridaj(s.telo, this.mT); pridaj(s.sklo, this.mS, false); pridaj(s.drobne, this.mD); this.P = dal ? null : pridaj(s.pilot, this.mD, false); this.oci = s.oci; this.doska = s.doska; this.stit = s.stit; this.mT.roughness = v.zv ? 0.5 : 0.32; this.U.uK.value.fill(0); this.U.uO.value[KOLEKTIV].set(1, 0, 0);
    // nosný rotor: hlava s doskou cyklického riadenia a tiahlami, listy v jednej sieti; v pokoji listy visia, pri otáčkach sa dvíhajú do kužeľa a kotúč sa nakláňa za riadením
    const R = v.roz / 2, far = new THREE.Color(F.list || '#3a3d42').getHex(), r0 = R * 0.07; this.RT = new THREE.Group(); this.RT.position.set(0, s.hy, 0); this.RT.rotation.order = 'XZY'; this.S.add(this.RT); this.RG = new THREE.Group(); this.RG.rotation.y = 0.55; this.RT.add(this.RG);
    if (!dal) { const h = new Builder(), rh = R * 0.03 + 0.03; h.rod([0, -0.1, 0], [0, 0.06, 0], rh, KOV, 14); h.rod([0, 0.06, 0], [0, 0.08, 0], R * 0.018 + 0.02, 0x2b2f36, 12); h.rod([0, -0.26, 0], [0, -0.23, 0], rh * 2.1, 0x2b2f36, 14); for (let j = 0; j < v.listy; j++) { const a = j / v.listy * Math.PI * 2, co = Math.cos(a), si = -Math.sin(a); h.rod([co * rh * 0.9, 0, si * rh * 0.9], [co * r0 * 1.3, 0, si * r0 * 1.3], rh * 0.45, 0x2b2f36, 8); h.rod([co * rh * 1.9 - si * 0.05, -0.24, si * rh * 1.9 + co * 0.05], [co * r0 * 1.1 - si * 0.09, -0.01, si * r0 * 1.1 + co * 0.09], 0.008, KOV, 5); } pridaj(zavesy(h.build()), this.mD, true, this.RG); }
    { const L = listyGeo(R, q.lc, r0, v.listy, far, lod); this.LM = pridaj(L.g, this.mL, !dal, this.RG); L.OS.forEach((o, j) => this.UL.uO.value[j + 1].copy(o)); this.UL.uOh.value.set(0, -r0); this.LR = R - r0; }
    this.kotuc = new THREE.Mesh(new THREE.RingGeometry(R * 0.08, R, 48).rotateX(-Math.PI / 2), this.mK); this.kotuc.position.y = 0.02; this.RT.add(this.kotuc); this.D.push(this.kotuc);
    // chvostový rotor na boku kýla, os naprieč; listy v jednej sieti, pri otáčkach ich nahradí rozmazaný kotúč
    const z = q.zr; this.ZG = new THREE.Group(); this.ZG.position.set(z.x * (0.1 + z.c * 0.5), z.y, z.z + s.z0); this.S.add(this.ZG); { const h = new Builder(), c = new THREE.Color(far); h.rod([-z.x * 0.14, 0, 0], [z.x * 0.05, 0, 0], z.r * 0.07 + 0.015, KOV, 10);
      for (let j = 0; j < z.n; j++) { const a = z.uhly ? z.uhly[j] : j / z.n * Math.PI * 2; h.geo(new THREE.BoxGeometry(0.018, z.r * 0.9, z.c).translate(0, z.r * 0.55, 0), c.getHex(), new THREE.Matrix4().makeRotationX(a)); } pridaj(h.build(), this.mZ, !dal, this.ZG); }
    if (!dal) { this.zk = new THREE.Mesh(new THREE.RingGeometry(z.r * 0.1, z.r, 28).rotateY(Math.PI / 2), this.mK); this.ZG.add(this.zk); this.D.push(this.zk); }
    this.kabina(this.zvnutra); this.toc(0, this.ot);
  }
  /** otáčky rotora 0 až 1 (1 = letové); dt posunie listy. r = { kol: kolektív 0 až 1, cx: cyklika dopredu −1 až 1, cz: do strany, n: násobok záťaže rotora, tras: chvenie trupu 0 až 1 } */
  toc(dt, ot, r = {}) {
    this.ot = med(ot ?? this.ot, 0, 1); if (!this.v) return; const o = this.ot, w = this.v.ot / 60 * Math.PI * 2 * o, R = this.v.roz / 2, kol = r.kol ?? 0.3 * o, cx = r.cx || 0, cz = r.cz || 0, n = r.n ?? o, K = this.UL.uK.value; this.c += dt;
    this.RG.rotation.y += this.v.tv.sm * w * dt; this.ZG.rotation.x += w * 5.2 * dt; this.RT.rotation.set(-cx * 0.07 * o, 0, -cz * 0.07 * o);
    // listy: v pokoji prevísajú vlastnou váhou, odstredivá sila ich vyrovná a ťah zdvihne do kužeľa; každý list sa natáča podľa kolektívu a cykliky
    const konc = -(0.03 + R * 0.007) * R * (1 - o) ** 1.5 + (0.018 + 0.03 * med(n, 0, 2.5)) * R * o; this.UL.uOh.value.x = konc / this.LR ** 2; for (let j = 0; j < this.v.listy; j++) { const a = this.RG.rotation.y + j / this.v.listy * Math.PI * 2; K[j + 1] = -(0.03 + kol * 0.16 + (cx * Math.sin(a) + cz * Math.cos(a)) * 0.07); }
    this.mL.opacity = this.mZ.opacity = 1 - 0.8 * med((o - 0.25) / 0.5, 0, 1); this.mK.opacity = 0.16 * med((o - 0.2) / 0.6, 0, 1); this.kotuc.position.y = 0.02 + Math.max(0, konc) * 0.55; if (this.zk) this.zk.visible = o > 0.2;
    // riadenie v kabíne a chvenie trupu od rotora
    const U = this.U.uK.value, a = Math.hypot(cx, cz) * 0.22; U[PAKA] = a; if (a > 1e-4) this.U.uO.value[PAKA].set(-cx, 0, -cz).normalize(); U[KOLEKTIV] = -kol * 0.4; const tr = (r.tras ?? 0) + 0.25 * o, f = w * this.v.listy, c = this.c; this.S.position.set(Math.sin(c * f) * 0.0012 * tr, Math.sin(c * f + 1.3) * 0.0016 * tr + Math.sin(c * 7.1) * 0.004 * (r.tras || 0), 0); this.S.rotation.set(Math.sin(c * 9.3) * 0.006 * (r.tras || 0), 0, Math.sin(c * 6.7 + 2) * 0.008 * (r.tras || 0));
  }
  /** pohľad z očí pilota: skryje pilota a sklo spriehľadní; oči sú v this.oci, plocha na prístroje v this.doska = { p, w, h, sklon } (súradnice modelu) */
  kabina(b) {
    this.zvnutra = !!b; if (this.P) this.P.visible = !b; this.mS.opacity = b ? 0.1 : 0.72; if (b && !this.dos && this.v && this.lod < 1 && typeof document !== 'undefined') { const v = this.v, d = this.doska, uzka = d.w < 0.5, mob = this.lod >= 0.5, pr = mob ? 0.122 : uzka ? 0.085 : 0.105; // na telefóne štyri väčšie prístroje
      this.dos = new Doska({ pristroje: mob ? [['rychlost', { let: v.let, vne: v.vne }], ['vyska'], ['otacky'], ['vario', { max: 10 }]] : [['rychlost', { let: v.let, vne: v.vne }], ['horizont'], ['vyska'], ['otacky'], ['kompas'], ['vario', { max: 10 }]], stlpce: mob || uzka ? 2 : 3, priemer: pr, roztec: pr * 1.17 }); this.dos.G.position.set(d.xp ?? (d.w > 0.8 ? med(this.oci[0], d.p[0] - d.w / 2 + 0.22, d.p[0] + d.w / 2 - 0.22) : d.p[0]), d.p[1] - 0.02, d.p[2] + 0.024); this.dos.G.rotation.x = -d.sklon; this.S.add(this.dos.G);
      // štítky: pult so spínačmi a rádiom, na širokej doske výstražné svetlá a prístroje motorov (nehybné, len na pohľad)
      this.sti = this.lod ? null : stitok(this.stit, (c, W) => { const x1 = 300, y0 = 262, H = W - y0; c.fillStyle = '#0a0c0d'; c.fillRect(14, y0 + 12, x1 - 28, 44); pismo(c, '118.105', 82, y0 + 35, 26, '#7be08a'); pismo(c, '122.500', 218, y0 + 35, 26, '#e8ebee'); pismo(c, 'RÁDIO', x1 / 2, y0 + 68, 13, '#9aa1a6'); c.fillStyle = '#0a0c0d'; c.fillRect(70, y0 + 84, 160, 36); pismo(c, '7000', x1 / 2, y0 + 103, 24, '#e0b040'); pismo(c, 'ODPOVEDAČ', x1 / 2, y0 + 132, 13, '#9aa1a6');
        c.strokeStyle = '#5a6066'; c.lineWidth = 2; c.strokeRect(8, y0 + 150, x1 - 16, H - 158); ['BAT', 'GEN', 'MAJÁK', 'SVETLÁ', 'PUMPA', 'ZAPAĽ.'].forEach((t, k) => pismo(c, t, x1 / 2 + (k - 2.5) * x1 * 0.156, y0 + 170, 11)); pismo(c, 'ZAP', 24, y0 + 196, 10, '#9aa1a6'); pismo(c, 'VYP', 24, y0 + 232, 10, '#9aa1a6');
        const s = this.stit[1]; if (s) { const h = s[9], m = v.motory || 1, SV = [['POŽIAR', '#c62828'], ['OLEJ', '#c62828'], ['OTÁČKY', '#c62828'], ['PALIVO', '#d9a520'], ['GENERÁTOR', '#d9a520'], ['HYDRAULIKA', '#d9a520'], ['FILTER', '#d9a520'], ['DVERE', '#3a8f4a']], sw = 58, sh = h * 0.2; SV.forEach(([t, f], k) => { const x = 10 + (k % 4) * (sw + 4), y = 10 + Math.floor(k / 4) * (sh + 4); c.fillStyle = '#0a0c0d'; c.fillRect(x, y, sw, sh); c.strokeStyle = f; c.lineWidth = 1.5; c.strokeRect(x + 1, y + 1, sw - 2, sh - 2); pismo(c, t, x + sw / 2, y + sh / 2, 10, f); });
          const r = Math.min(h * 0.24, 34), N = [['MOMENT %', 0.55], ['TEPLOTA °C', 0.6], ['OTÁČKY %', 0.8]]; for (let e = 0; e < m; e++) N.forEach(([t, u], k) => ciselnik(c, 290 + k * (r * 2 + 8) , (e + 0.5) * h / m, Math.min(r, h / m / 2 - 4), t, u - e * 0.03)); N.slice(0, 2).forEach((_, k) => ciselnik(c, 40 + k * (r * 2 + 8), h * 0.72, r * 0.95, k ? 'OLEJ °C' : 'PALIVO', k ? 0.5 : 0.7)); pismo(c, m > 1 ? 'MOTOR 1 A 2' : 'MOTOR', 200, h * 0.72, 12, '#9aa1a6'); } }); if (this.sti) this.S.add(this.sti); }
    if (this.dos) this.dos.G.visible = !!b; if (this.sti) this.sti.visible = !!b;
  }
  /** údaje letu na prístroje (len pri pohľade z očí) */
  pristroje(T, dt) { if (this.dos && this.zvnutra) this.dos.daj(T, dt); }
  zrusDosku() { if (this.dos) { this.S.remove(this.dos.G); this.dos.uprac(); this.dos = null; } if (this.sti) { this.S.remove(this.sti); this.sti.uprac(); this.sti = null; } }
  zmaz() { for (const o of this.D || []) { o.parent && o.parent.remove(o); o.geometry.dispose(); } for (const g of [this.RT, this.ZG]) if (g) this.S.remove(g); this.D = []; this.RT = this.RG = this.ZG = this.zk = this.LM = null; }
  uprac() { this.zmaz(); this.zrusDosku(); this.k = ''; for (const m of [this.mT, this.mS, this.mD, this.mL, this.mZ, this.mK]) m.dispose(); }
}

/** vrtuľník hráča za letu: { G, daj(T, dt, zem), kabina(b), oci, doska, skry(), uprac() }. T = { x, y, z, a, p, r, v, vz, let, ot (otáčky rotora 0 až 1, bez údaja 1 za letu) }; y je výška zeme pod lyžinami.
 *  Riadenie: let môže poslať T.kri, T.vys (−1 až 1, ako pri lietadlách) a T.turb (0 až 1); inak sa cyklika odhadne zo zmien náklonu a sklonu a kolektív zo zvislej rýchlosti. */
export class VrtulnikLet {
  constructor(scene, i) {
    this.scene = scene; this.R = new Vrtulnik3D(i); this.G = this.R.G; this.G.rotation.order = 'YXZ'; this.trieda = 'vrtulnik'; this.ot = 0; this.q = { kol: 0, cx: 0, cz: 0, n: 0, tras: 0 }; scene.add(this.G);
    this.tien = new THREE.Mesh(new THREE.CircleGeometry(1, 20).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0.22, depthWrite: false })); this.tien.visible = false; scene.add(this.tien);
  }
  daj(T, dt, zem) {
    const G = this.G; G.visible = true; G.position.set(T.x, T.y, T.z); G.rotation.set(T.p || 0, T.a || 0, -(T.r || 0)); this.ot += (med(T.ot ?? (T.let ? 1 : 0), 0, 1) - this.ot) * Math.min(1, dt * 0.8);
    const q = this.q, m = this.m || (this.m = { r: T.r || 0, p: T.p || 0, vz: T.vz || 0 }), d = Math.max(dt, 1e-3), dr = uhol((T.r || 0) - m.r) / d, dp = uhol((T.p || 0) - m.p) / d, az = ((T.vz || 0) - m.vz) / d, j = Math.min(1, dt * 5), vn = (T.v || 0) / Math.max(20, (this.R.v.vne || 200) / 3.6); m.r = T.r || 0; m.p = T.p || 0; m.vz = T.vz || 0;
    q.cz += ((T.kri !== undefined ? med(T.kri, -1, 1) : med(dr * 1.6 + (T.r || 0) * 0.4, -1, 1)) - q.cz) * j; q.cx += ((T.vys !== undefined ? -med(T.vys, -1, 1) : med(-dp * 2.5 - (T.p || 0) * 1.2 + vn * 0.5, -1, 1)) - q.cx) * j;
    q.kol += (med(T.let ? 0.5 + (T.vz || 0) / 12 + vn * 0.2 : 0.05, 0, 1) * this.ot - q.kol) * Math.min(1, dt * 3); q.n += (med(T.let ? 1 / Math.max(0.4, Math.cos(T.r || 0)) + az / 9.81 : 0.1, 0, 2.5) * this.ot - q.n) * Math.min(1, dt * 6); q.tras = med((T.turb || 0) + (T.let ? 0 : 0.5 * this.ot * (1 - this.ot) * 4), 0, 1);
    this.R.toc(dt, this.ot, q); this.R.pristroje(T, dt);
    const h = zem === null || zem === undefined ? 1e9 : T.y - zem, v = this.R.v; this.tien.visible = h > 0.5 && h < 200; if (this.tien.visible) { this.tien.position.set(T.x, zem + 0.12, T.z); this.tien.scale.set(v.roz * 0.12 + h * 0.01, 1, v.dlt * 0.4 + h * 0.01); }
  }
  kabina(b) { this.R.kabina(b); }
  get oci() { return this.R.oci; }
  get doska() { return this.R.doska; }
  skry() { this.G.visible = this.tien.visible = false; }
  uprac() { this.scene.remove(this.G, this.tien); this.R.uprac(); this.tien.geometry.dispose(); this.tien.material.dispose(); }
}
