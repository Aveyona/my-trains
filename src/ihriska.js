// Športoviská podľa OpenStreetMap (assets/ihriska, vytvára tools/ihriska.py): plocha a čiary sa maľujú do povrchu krajiny,
// bránky, siete, koše, ploty, tribúny a detské ihriská sú 3D predmety zlúčené po štvorcoch krajiny do dvoch sietí.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { hash2 } from './nature.js';

export const VER = 1;
export const DRUHY_IHRISK = ['Futbalové ihrisko', 'Malé futbalové ihrisko', 'Tenisové kurty', 'Basketbalové ihrisko', 'Volejbalové ihrisko', 'Plážový volejbal', 'Viacúčelové ihrisko', 'Hokejbalové ihrisko', 'Hádzanárske ihrisko', 'Stolný tenis', 'Skatepark', 'Atletický sektor', 'Jazdiareň', 'Petang', 'Detské ihrisko', 'Bežecká dráha', 'Tribúna', 'Športová plocha', 'Bejzbalové ihrisko', 'Cvičisko'];
const [FUTBAL, MALE, TENIS, BASKET, VOLEJ, PLAZ, MULTI, HOKEJ, HADZ, STOL, SKATE, SEKTOR, KONE, PETANG, DETSKE, DRAHA, TRIB, PLOCHA, BEJZBAL, CVIC] = Array.from({ length: 20 }, (_, i) => i);
const BI = 0xf4f4f0, SIVA = 0x8b9196, ZEL = 0x2f6b45, DR = 0x8a5f38;

/** načíta štvorec 0,2° */
export async function nacitajIhriska(base, a, b) { const r = await fetch(`${base}${a}_${b}.json?v=${VER}`); if (!r.ok) throw new Error('HTTP ' + r.status + (r.status === 404 ? ' 404' : '')); return r.json(); }
const kluce = (T, x0, z0, x1, z1) => { const o = []; for (let a = Math.floor((T.lon0 + x0 / T.kx) * 5); a <= Math.floor((T.lon0 + x1 / T.kx) * 5); a++) for (let b = Math.floor((T.lat0 - z1 / T.ky) * 5); b <= Math.floor((T.lat0 - z0 / T.ky) * 5); b++) o.push([a, b]); return o; };
/** štvorce, ktoré treba mať načítané */
export const stvorceIhrisk = (T, x0, z0, x1, z1) => kluce(T, x0, z0, x1, z1).map(([a, b]) => T.ihr(a, b));
/** záznam zo súboru na športovisko v metroch hry */
export function zaznam(q, X, Z) {
  if (q[0] === DRAHA) { const P = [[X, Z]]; for (let i = 6; i < q.length - (q[5] ? 2 : 0); i += 2) { const p = P[P.length - 1]; P.push([p[0] + q[i] / 10, p[1] + q[i + 1] / 10]); } const xs = P.map((p) => p[0]), zs = P.map((p) => p[1]), x0 = Math.min(...xs) - 6, x1 = Math.max(...xs) + 6, z0 = Math.min(...zs) - 6, z1 = Math.max(...zs) + 6; return { k: DRAHA, x: (x0 + x1) / 2, z: (z0 + z1) / 2, P, w: q[3] / 10, po: q[4], uz: q[5], x0, x1, z0, z1, L: x1 - x0, W: z1 - z0, c: 1, s: 0 }; }
  const a = q[3] / 1800 * Math.PI, L = q[4] / 10, W = q[5] / 10, c = Math.cos(a), s = Math.sin(a), rx = (Math.abs(c) * L + Math.abs(s) * W) / 2 + 1, rz = (Math.abs(s) * L + Math.abs(c) * W) / 2 + 1, o = { k: q[0], x: X, z: Z, c, s, a, L, W, po: q[6], x0: X - rx, x1: X + rx, z0: Z - rz, z1: Z + rz, h: hash2(Math.round(L * 10 + q[3]), Math.round(W * 10 + q[0])) };
  if (q[0] === TRIB) { o.st = q[7]; o.velka = q[8]; } else if (q[7]) { o.pts = []; for (let i = 0; i < q[7].length; i += 2) o.pts.push([X + q[7][i] / 10, Z + q[7][i + 1] / 10]); } o.R = rozvrh(o); return o;
}
/** športoviská, ktoré zasahujú do obdĺžnika */
export function ihriska(T, x0, z0, x1, z1) {
  const o = []; for (const [a, b] of kluce(T, x0 - 250, z0 - 250, x1 + 250, z1 + 250)) { const t = T.i.get('0/' + a + '/' + b); if (!t || t.ok !== 1) continue; if (!t.m) t.m = t.data.map((q) => zaznam(q, (a / 5 + q[1] / 1e6 - T.lon0) * T.kx, (T.lat0 - (b / 5 + q[2] / 1e6)) * T.ky)); for (const q of t.m) if (q.x1 > x0 && q.x0 < x1 && q.z1 > z0 && q.z0 < z1) o.push(q); } return o;
}
/** leží bod na športovisku (s odstupom m)? */
export const naIhrisku = (q, x, z, m = 0) => { if (x < q.x0 - m || x > q.x1 + m || z < q.z0 - m || z > q.z1 + m) return false; if (q.k === DRAHA) return q.P.some((p, i) => { const r = q.P[i + 1] || (q.uz ? q.P[0] : null); if (!r) return false; const dx = r[0] - p[0], dz = r[1] - p[1], t = Math.max(0, Math.min(1, ((x - p[0]) * dx + (z - p[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(p[0] + dx * t - x, p[1] + dz * t - z) < q.w / 2 + m; }); const dx = x - q.x, dz = z - q.z; return Math.abs(dx * q.c + dz * q.s) < q.L / 2 + m && Math.abs(-dx * q.s + dz * q.c) < q.W / 2 + m; };

// ------------------------------------------------------------ rozvrhnutie kurtov v ploche
const mriezka = (na, nb, L, W, t) => { const o = []; for (let i = 0; i < na; i++) for (let j = 0; j < nb; j++) o.push({ u: ((i + 0.5) / na - 0.5) * L, v: ((j + 0.5) / nb - 0.5) * W, t }); return o; };
function kurty(L, W, l, w, kl, kw) { // l, w = hracia plocha, kl, kw = miesto s okrajom; kurty pozdĺž alebo naprieč
  const f = (a, b) => Math.max(0, Math.floor((a + b * 0.12) / b)), A = f(L, kl) * f(W, kw), B = f(L, kw) * f(W, kl), k = !A && !B ? Math.min(1, (L - 0.6) / l, (W - 0.5) / w) : 1;
  return (B > A ? mriezka(f(L, kw), f(W, kl), L, W, 1) : A ? mriezka(f(L, kl), f(W, kw), L, W, 0) : [{ u: 0, v: 0, t: 0 }]).slice(0, 24).map((q) => ({ ...q, l: l * k, w: w * k }));
}
const vPts = (P, x, z) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [d, e] = P[j]; if ((b > z) !== (e > z) && x < (d - a) * (z - b) / (e - b) + a) c = !c; } return c; };
function rozvrh(q) {
  const { L, W } = q; if (q.k === TENIS) { const K = kurty(L, W, 23.77, 10.97, 33, 15.6); if (!q.pts || K.length < 2) return K; const O = K.filter((r) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].every(([a, b]) => { const u = r.u + (r.t ? b * r.w : a * r.l) / 2, v = r.v + (r.t ? a * r.l : b * r.w) / 2; return vPts(q.pts, q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c); })); return O.length ? O : K.slice(0, 1); } if (q.k === VOLEJ) return kurty(L, W, 18, 9, 22, 12.5); if (q.k === PLAZ) return kurty(L, W, 16, 8, 21, 12);
  if (q.k === STOL) return kurty(L, W, 2.74, 1.52, 6, 3.6).slice(0, 8); const m = q.k === FUTBAL ? 0.975 : 0.95; return [{ u: 0, v: 0, t: 0, l: L * m, w: W * m }];
}

// ------------------------------------------------------------ plocha a čiary
const TR = ['#54822f', '#5e8d36'], UM = ['#3f8a3c', '#479443'];
const FARBA = { [TENIS]: '#b4603a', [BASKET]: '#77797a', [VOLEJ]: '#a9734c', [PLAZ]: '#d8c594', [MULTI]: '#3f7d52', [HOKEJ]: '#8f9496', [HADZ]: '#77797a', [STOL]: '#97948b', [SKATE]: '#a2a19c', [KONE]: '#c0aa7c', [PETANG]: '#b7a98d', [CVIC]: '#a08a5c' };
const POVRCHY = [null, null, null, '#b4603a', '#77797a', '#a34e38', '#d3c08e', '#9a8a6b', '#3f7f86'];
/** nakreslí športoviská do povrchu; k = bodov na meter, m = maska porastu */
export function malujIhriska(g, m, zoz, k, tribuny) {
  const lw = (w) => Math.max(w, 1.35 / k), jemne = k > 1.6;
  for (const q of zoz) {
    if (q.k === TRIB) { if (tribuny) continue; }
    g.save(); m.save(); m.fillStyle = m.strokeStyle = '#000000';
    if (q.k === DRAHA) {
      const p = new Path2D(); q.P.forEach((b, i) => (i ? p.lineTo(b[0], b[1]) : p.moveTo(b[0], b[1]))); if (q.uz) p.closePath(); g.lineJoin = m.lineJoin = 'round'; g.lineCap = m.lineCap = 'butt'; const far = q.po === 1 || q.po === 7 || q.po === 6 ? '#93714f' : q.po === 4 ? '#77797a' : '#a8492f';
      g.strokeStyle = '#c9c4b8'; g.lineWidth = q.w + 0.5; g.stroke(p); m.lineWidth = q.w + 1; m.stroke(p); g.strokeStyle = far; g.lineWidth = q.w; g.stroke(p);
      if (jemne && q.po !== 1 && q.po !== 7) { const n = Math.round(q.w / 1.22); for (let i = n - 2; i > 0; i -= 2) { g.strokeStyle = 'rgba(244,240,232,.75)'; g.lineWidth = i * 1.22 + lw(0.05); g.stroke(p); g.strokeStyle = far; g.lineWidth = i * 1.22 - lw(0.05); g.stroke(p); } }
      g.restore(); m.restore(); continue;
    }
    for (const c of [g, m]) c.transform(q.c, q.s, -q.s, q.c, q.x, q.z); const L = q.L, W = q.W; m.fillRect(-L / 2, -W / 2, L, W);
    if (q.pts) { g.restore(); g.save(); g.beginPath(); q.pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.clip(); g.transform(q.c, q.s, -q.s, q.c, q.x, q.z); }
    const plocha = (f, l = L, w = W) => { g.fillStyle = f; g.fillRect(-l / 2, -w / 2, l, w); }, pasy = (F, n) => { for (let i = 0; i < n; i++) { g.fillStyle = F[i & 1]; g.fillRect(-L / 2 + L * i / n, -W / 2, L / n + 0.1, W); } }, trava = q.po === 2 ? UM : TR;
    const ciary = (f, w, fn) => { if (!jemne) return; g.strokeStyle = f; g.lineWidth = lw(w); g.beginPath(); fn(); g.stroke(); }, obd = (u, v, l, w) => g.rect(u - l / 2, v - w / 2, l, w), usek = (a, b, c, d) => { g.moveTo(a, b); g.lineTo(c, d); }, obluk = (u, v, r, a, b) => { g.moveTo(u + Math.cos(a) * r, v + Math.sin(a) * r); g.arc(u, v, r, a, b); };
    const kos = (l, w, f) => ciary(f, 0.08, () => { const s = Math.min(l / 28, w / 15); obd(0, 0, l, w); usek(0, -w / 2, 0, w / 2); obluk(0, 0, 1.8 * s, 0, 6.29); for (const e of [-1, 1]) { const x = e * (l / 2); obd(x - e * 2.9 * s, 0, 5.8 * s, 4.9 * s); obluk(x - e * 5.8 * s, 0, 1.8 * s, 0, 6.29); const a = Math.acos(Math.max(-1, Math.min(1, -1.575 / 6.75))); obluk(x - e * 1.575 * s, 0, 6.75 * s, e < 0 ? -a : Math.PI - a, e < 0 ? a : Math.PI + a); } });
    const hadz = (l, w, f) => ciary(f, 0.08, () => { const s = Math.min(l / 40, w / 20); obd(0, 0, l, w); usek(0, -w / 2, 0, w / 2); for (const e of [-1, 1]) { const x = e * l / 2, r = 6 * s; g.moveTo(x, -1.5 * s - r); g.arc(x, -1.5 * s, r, -Math.PI / 2, e < 0 ? 0 : -Math.PI, e > 0); g.lineTo(x - e * r, 1.5 * s); g.arc(x, 1.5 * s, r, e < 0 ? 0 : Math.PI, Math.PI / 2, e > 0); } });
    const { l, w } = q.R[0];
    if (q.k === FUTBAL || (q.k === MALE && q.po < 3)) {
      if (jemne) pasy(trava, Math.max(6, Math.round(L / 6))); else plocha(trava[0]); const s = q.k === FUTBAL ? Math.min(1, w / 62) : Math.min(1, w / 40) * 0.62;
      if (q.po !== 2 && jemne) for (const e of [-1, 1]) { g.fillStyle = 'rgba(138,116,70,.35)'; g.beginPath(); g.ellipse(e * (l / 2 - 1.5), 0, 2, 4.5 * s, 0, 0, 6.3); g.fill(); } // vychodená tráva pred bránkou
      if (q.k === FUTBAL || q.po === 2 || L > 45) ciary('#f1f2ea', 0.12, () => { obd(0, 0, l, w); usek(0, -w / 2, 0, w / 2); obluk(0, 0, 9.15 * s, 0, 6.29); for (const e of [-1, 1]) { const x = e * l / 2; obd(x - e * 8.25 * s, 0, 16.5 * s, 40.3 * s); if (q.k === FUTBAL) { obd(x - e * 2.75 * s, 0, 5.5 * s, 18.3 * s); const a = 0.925; obluk(x - e * 11 * s, 0, 9.15 * s, e < 0 ? -a : Math.PI - a, e < 0 ? a : Math.PI + a); for (const f of [-1, 1]) { const b = e < 0 ? (f < 0 ? 0 : -Math.PI / 2) : f < 0 ? Math.PI / 2 : Math.PI; obluk(x, f * w / 2, 1, b, b + Math.PI / 2); } } } });
      if (q.k === FUTBAL && jemne) { g.fillStyle = '#f1f2ea'; for (const u of [0, -l / 2 + 11 * s, l / 2 - 11 * s]) { g.beginPath(); g.arc(u, 0, lw(0.2), 0, 6.3); g.fill(); } }
    } else if (q.k === TENIS) {
      const zakl = q.po === 1 ? TR[1] : q.po === 2 ? UM[0] : POVRCHY[q.po] || FARBA[TENIS], tvrdy = q.po === 8 || q.po === 4; plocha(tvrdy ? '#4a7a58' : zakl);
      for (const r of q.R) { g.save(); g.translate(r.u, r.v); if (r.t) g.rotate(Math.PI / 2); if (tvrdy) plocha('#3a6f8f', r.l, r.w); const a = r.l / 2, b = r.w / 2, c = b * 0.75, d = a * 0.538; ciary('#f4f3ec', 0.06, () => { obd(0, 0, r.l, r.w); usek(-a, -c, a, -c); usek(-a, c, a, c); usek(-d, -c, -d, c); usek(d, -c, d, c); usek(-d, 0, d, 0); usek(0, -b, 0, b); }); g.restore(); }
    } else if (q.k === VOLEJ || q.k === PLAZ) {
      plocha(q.po === 1 ? TR[1] : POVRCHY[q.po] || FARBA[q.k]); for (const r of q.R) { g.save(); g.translate(r.u, r.v); if (r.t) g.rotate(Math.PI / 2); ciary(q.k === PLAZ ? '#2f5fa8' : '#f4f3ec', 0.07, () => { obd(0, 0, r.l, r.w); if (q.k === VOLEJ) { usek(0, -r.w / 2, 0, r.w / 2); for (const e of [-1, 1]) usek(e * r.l / 6, -r.w / 2, e * r.l / 6, r.w / 2); } }); g.restore(); }
    } else if (q.k === BASKET) { plocha(POVRCHY[q.po] || (q.h % 3 ? FARBA[BASKET] : '#8e4a38')); kos(l, w, '#f2f2ec'); }
    else if (q.k === MULTI || q.k === HADZ || q.k === MALE) { const um = q.po === 2 || (!q.po && q.h % 3 === 0); plocha(um ? UM[0] : POVRCHY[q.po] || [FARBA[MULTI], '#a34e38', '#4c7f9a'][q.h % 3]); hadz(l, w, '#f2f2ec'); if (q.k === MULTI && l > 20 && !um) kos(Math.min(l, l * 0.94), w * 0.94, 'rgba(238,200,70,.9)'); }
    else if (q.k === HOKEJ) { const r = Math.min(6, w * 0.25); g.fillStyle = POVRCHY[q.po] || FARBA[HOKEJ]; g.beginPath(); g.roundRect(-L / 2, -W / 2, L, W, r); g.fill(); ciary('#b8352c', 0.25, () => { usek(0, -W / 2, 0, W / 2); for (const e of [-1, 1]) { usek(e * L * 0.44, -W * 0.46, e * L * 0.44, W * 0.46); obluk(e * L * 0.31, 0, W * 0.15, 0, 6.29); } }); ciary('#2f5fa8', 0.25, () => { for (const e of [-1, 1]) usek(e * L * 0.16, -W / 2, e * L * 0.16, W / 2); obluk(0, 0, W * 0.15, 0, 6.29); }); }
    else if (q.k === SEKTOR) { const uzky = L / W > 3.2; plocha(uzky ? '#a8492f' : L * W < 90 ? FARBA[PLAZ] : TR[0]); if (uzky && L > 18) { g.fillStyle = FARBA[PLAZ]; g.fillRect(L / 2 - Math.min(8, L * 0.25), -W / 2, Math.min(8, L * 0.25), W); } }
    else if (q.k === BEJZBAL) { plocha(TR[1]); const u = -L / 2 + 5; g.fillStyle = '#b07a4c'; g.beginPath(); g.moveTo(u, 0); g.arc(u, 0, Math.min(29, L * 0.4), -0.78, 0.78); g.fill(); g.fillStyle = TR[0]; const d = Math.min(19, L * 0.26); g.beginPath(); g.moveTo(u + 3, 0); g.lineTo(u + d / 1.41, d / 1.41 - 2); g.lineTo(u + d * 1.35, 0); g.lineTo(u + d / 1.41, 2 - d / 1.41); g.fill(); ciary('#f1f2ea', 0.1, () => { const r = Math.min(L * 0.9, W * 0.7); usek(u, 0, u + r / 1.41, r / 1.41); usek(u, 0, u + r / 1.41, -r / 1.41); }); }
    else if (q.k === DETSKE) { plocha(q.po > 2 ? POVRCHY[q.po] : '#6f8a3e'); if (jemne) for (const p of zostava(q)) { g.fillStyle = p.f; g.beginPath(); g.ellipse(p.u, p.v, p.r, p.r * 0.86, p.a, 0, 6.3); g.fill(); } }
    else plocha(q.po === 1 ? TR[1] : q.po === 2 ? UM[0] : POVRCHY[q.po] || FARBA[q.k] || '#7f8a55');
    g.restore(); m.restore();
  }
}

// ------------------------------------------------------------ predmety (vzory v bode 0, dĺžka pozdĺž x)
const trubka = (b, p, r, c, n = 5) => { for (let i = 1; i < p.length; i++) b.rod(p[i - 1], p[i], r, c, n); };
/** vzor: pevné časti do b, siete ako štvoruholníky [a, b, c, d, farba] do n */
function branka(w, h, d, c) { return (b, n) => { const a = w / 2; trubka(b, [[0, 0, -a], [0, h, -a], [0, h, a], [0, 0, a]], w > 5 ? 0.06 : 0.045, c, 6); for (const e of [-a, a]) trubka(b, [[0, h, e], [d * 0.45, h, e], [d, 0.03, e], [0, 0.03, e]], 0.022, SIVA, 4); b.rod([d, 0.03, -a], [d, 0.03, a], 0.022, SIVA, 4); const e = d * 0.45; n.push([[0, h, -a], [0, h, a], [e, h, a], [e, h, -a], BI], [[e, h, -a], [e, h, a], [d, 0, a], [d, 0, -a], BI]); for (const s of [-a, a]) n.push([[0, 0, s], [0, h, s], [e, h, s], [d, 0, s], BI]); }; }
const siet = (w, dole, hore, st) => (b, n) => { const a = w / 2; for (const e of [-a, a]) b.rod([0, 0, e], [0, hore + 0.06, e], st, ZEL, 6); n.push([[0, dole, -a], [0, dole, a], [0, hore, a], [0, hore, -a], 0x2c3330]); b.box(0, hore, 0, 0.03, 0.07, w, BI); };
const PREDMETY = {
  branka: branka(7.32, 2.44, 2, BI), brankaMala: branka(5, 2, 1.4, BI), brankaHadz: branka(3, 2, 1.1, 0xd0372c), brankaHokej: branka(1.83, 1.22, 0.9, 0xd0372c),
  sietTenis: siet(12.8, 0.04, 1, 0.05), sietVolej: siet(9.8, 1.43, 2.43, 0.05), sietPlaz: siet(8.8, 1.43, 2.43, 0.07),
  kos(b, n) { b.rod([1.1, 0, 0], [1.1, 2.9, 0], 0.08, SIVA, 7).rod([1.1, 2.8, 0], [0.05, 3.25, 0], 0.06, SIVA, 5); b.box(0, 3.42, 0, 0.05, 1.05, 1.8, BI).box(-0.035, 3.28, 0, 0.02, 0.45, 0.59, 0xc23a2a).box(-0.045, 3.28, 0, 0.02, 0.35, 0.49, BI); const R = 0.23, P = Array.from({ length: 9 }, (_, i) => [-0.32 + Math.cos(i * 0.7854) * R, 3.05, Math.sin(i * 0.7854) * R]); trubka(b, P, 0.014, 0xe2611c, 4); for (let i = 0; i < 8; i += 2) { const a = P[i], c = P[i + 2], q = (p) => [-0.32 + (p[0] + 0.32) * 0.6, 2.62, p[2] * 0.6]; n.push([a, c, q(c), q(a), BI]); } },
  stlTenis(b) { b.box(0, 0.74, 0, 2.74, 0.05, 1.52, 0x2f6b57).box(0, 0.36, 0, 1.6, 0.72, 0.3, 0xa7a59e).box(0, 0.85, 0, 0.03, 0.16, 1.7, SIVA).box(0, 0.768, 0, 2.7, 0.006, 0.03, BI); },
  reflektor(b) { b.rod([0, 0, 0], [0, 14, 0], 0.13, SIVA, 7).box(0, 14.1, 0, 0.12, 0.12, 2.6, SIVA); for (const z of [-1, 0, 1]) b.box(-0.18, 14.35, z, 0.3, 0.45, 0.62, 0x3a3f43, 0, 0).box(-0.34, 14.33, z, 0.03, 0.36, 0.52, 0xf3efd2); },
  lampa(b) { b.rod([0, 0, 0], [0, 8, 0], 0.08, SIVA, 6).box(-0.6, 8, 0, 1.3, 0.09, 0.09, SIVA).box(-1.2, 7.95, 0, 0.55, 0.12, 0.34, 0xf3efd2); },
  striedacka(b) { b.box(0.75, 1, 0, 0.05, 2, 5, 0x4f7f9a).box(0.2, 2, 0, 1.2, 0.05, 5, 0x5f93b0); for (const z of [-2.5, 2.5]) b.box(0.3, 1, z, 0.95, 2, 0.05, 0x5f93b0); b.box(0.45, 0.45, 0, 0.42, 0.06, 4.7, 0xc23a2a).box(0.62, 0.72, 0, 0.05, 0.4, 4.7, 0xc23a2a).box(0.45, 0.2, 0, 0.1, 0.45, 4.6, SIVA); },
  lavicka(b) { b.box(0, 0.45, 0, 0.42, 0.06, 1.8, DR).box(0.2, 0.75, 0, 0.05, 0.3, 1.8, DR); for (const z of [-0.7, 0.7]) b.box(0.05, 0.3, z, 0.4, 0.6, 0.06, 0x3a3f43); },
  hojdacka(b) { for (const z of [-1.9, 1.9]) trubka(b, [[-0.9, 0, z], [0, 2.3, z], [0.9, 0, z]], 0.055, 0xd98a1e); b.rod([0, 2.3, -1.9], [0, 2.3, 1.9], 0.055, 0x2f6db5, 6); for (const z of [-0.85, 0.85]) { for (const e of [-0.22, 0.22]) b.rod([0, 2.3, z + e], [0.25, 0.52, z + e], 0.012, 0x55595c, 3); b.box(0.25, 0.5, z, 0.22, 0.04, 0.5, 0x2b2e30); } },
  veza(b) { for (const x of [-0.75, 0.75]) for (const z of [-0.75, 0.75]) b.box(x, 1.4, z, 0.11, 2.8, 0.11, DR); b.box(0, 1.3, 0, 1.6, 0.08, 1.6, 0xb08a58); for (const z of [-0.77, 0.77]) b.box(0, 1.7, z, 1.45, 0.7, 0.05, 0x3f8a4a); const T = [0, 3.7, 0], H = [[-1, 2.75, -1], [1, 2.75, -1], [1, 2.75, 1], [-1, 2.75, 1]]; for (let i = 0; i < 4; i++) { b.tri(H[(i + 1) % 4], H[i], T, i & 1 ? 0xc23a2a : 0xd4502f); b.tri(H[i], H[(i + 1) % 4], T, 0x8f2c20); } const S = (x, y, z) => [x, y, z]; b.quad(S(0.8, 1.32, 0.3), S(3.1, 0.22, 0.3), S(3.1, 0.22, -0.3), S(0.8, 1.32, -0.3), 0xe3b21c); b.quad(S(0.8, 1.32, -0.3), S(3.1, 0.22, -0.3), S(3.1, 0.22, 0.3), S(0.8, 1.32, 0.3), 0xc79a14); for (const z of [-0.32, 0.32]) b.rod([0.8, 1.52, z], [3.15, 0.4, z], 0.05, 0x2f6db5, 5); for (let i = 0; i < 5; i++) b.box(-1.25 + i * 0.1, 0.2 + i * 0.26, 0, 0.06, 0.05, 0.7, DR); for (const z of [-0.36, 0.36]) b.rod([-1.3, 0, z], [-0.78, 1.35, z], 0.04, DR, 4); },
  vahadlo(b) { b.box(0, 0.3, 0, 0.25, 0.6, 0.3, 0x55595c).geo(new THREE.BoxGeometry(3, 0.08, 0.24), 0x2f6db5, new THREE.Matrix4().makeRotationZ(0.16).setPosition(0, 0.62, 0)); for (const e of [-1, 1]) b.box(e * 1.15, 0.85 + e * 0.18, 0, 0.05, 0.35, 0.4, 0xc23a2a); },
  kolotoc(b) { b.geo(new THREE.CylinderGeometry(1.1, 1.1, 0.08, 12), 0xe3b21c, new THREE.Matrix4().setPosition(0, 0.25, 0)).rod([0, 0, 0], [0, 0.9, 0], 0.06, SIVA, 5); for (let i = 0; i < 4; i++) { const a = i * 1.571, x = Math.cos(a), z = Math.sin(a); trubka(b, [[x, 0.28, z], [x, 0.9, z], [0, 0.9, 0]], 0.025, 0xc23a2a, 4); } },
  preliezka(b) { const N = 6; for (let i = 0; i < N; i++) { const a = i / N * 6.283, c = (i + 1) / N * 6.283, p = (t, r, y) => [Math.cos(t) * r, y, Math.sin(t) * r]; trubka(b, [p(a, 1.5, 0), p(a, 1.25, 0.9), p(a, 0.7, 1.55), [0, 1.8, 0]], 0.03, i & 1 ? 0x2f6db5 : 0xc23a2a, 4); b.rod(p(a, 1.25, 0.9), p(c, 1.25, 0.9), 0.025, 0xe3b21c, 4).rod(p(a, 0.7, 1.55), p(c, 0.7, 1.55), 0.025, 0xe3b21c, 4); } },
  pieskovisko(b) { for (const e of [-1.5, 1.5]) b.box(e, 0.15, 0, 0.18, 0.32, 3.18, DR).box(0, 0.15, e, 3, 0.32, 0.18, DR); b.box(0, 0.1, 0, 2.9, 0.12, 2.9, 0xd8c594); },
  hrazdy(b) { const Y = [2.4, 2.1, 1.4]; for (let i = 0; i < 4; i++) b.rod([0, 0, i * 1.5 - 2.25], [0, Math.max(Y[Math.min(2, i)], Y[Math.max(0, i - 1)]) + 0.05, i * 1.5 - 2.25], 0.05, 0x33383c, 6); Y.forEach((y, i) => b.rod([0, y, i * 1.5 - 2.25], [0, y, i * 1.5 - 0.75], 0.025, 0xe3b21c, 5)); for (const x of [1.6, 2.2]) trubka(b, [[x, 0, -0.9], [x, 1.25, -0.9], [x, 1.25, 0.9], [x, 0, 0.9]], 0.035, 0xe3b21c, 5); b.box(-1.6, 0.42, 0, 0.4, 0.07, 1.6, DR).box(-1.6, 0.2, 0, 0.1, 0.4, 1.3, 0x33383c); },
  uRampa(b) { const N = 7, w = 2.2, P = Array.from({ length: N + 1 }, (_, i) => { const a = i / N * 1.35; return [Math.sin(a) * 2.2, 2.2 - Math.cos(a) * 2.2]; }); for (let i = 0; i < N; i++) { const [a, c] = P[i], [d, e] = P[i + 1]; b.quad([a, c + 0.02, w], [d, e + 0.02, w], [d, e + 0.02, -w], [a, c + 0.02, -w], 0xb9b6ad); for (const s of [-w, w]) { const F = [[a, 0, s], [d, 0, s], [d, e, s], [a, c, s]]; b.quad(...(s > 0 ? F : F.reverse()), 0x8d8a82); } } const [x, y] = P[N]; b.box(x + 0.6, y / 2, 0, 1.2, y, 2 * w, 0x9b988f).rod([x, y + 0.03, -w], [x, y + 0.03, w], 0.04, SIVA, 5); for (const z of [-w, 0, w]) b.rod([x + 1.15, y, z], [x + 1.15, y + 1.1, z], 0.03, SIVA, 4); b.rod([x + 1.15, y + 1.1, -w], [x + 1.15, y + 1.1, w], 0.03, SIVA, 4); },
  bedna(b) { b.box(0, 0.25, 0, 3, 0.5, 1.6, 0xa7a49b).box(0, 0.51, 0.78, 3, 0.05, 0.06, SIVA).box(0, 0.51, -0.78, 3, 0.05, 0.06, SIVA); for (const e of [-1, 1]) { const A = [e * 1.5, 0.5, -0.8], B = [e * 1.5, 0.5, 0.8], C = [e * 3.4, 0.01, 0.8], D = [e * 3.4, 0.01, -0.8]; b.quad(...(e > 0 ? [A, B, C, D] : [D, C, B, A]), 0xb4b1a8); } },
  zabradlie(b) { trubka(b, [[-2, 0, 0], [-2, 0.5, 0], [2, 0.5, 0], [2, 0, 0]], 0.035, 0xe3b21c, 5); },
  prekazka(b) { for (const z of [-1.8, 1.8]) b.box(0, 0.75, z, 0.5, 1.5, 0.12, BI); b.rod([0, 0.95, -1.8], [0, 0.95, 1.8], 0.05, 0xc23a2a, 6).rod([0, 0.5, -1.8], [0, 0.5, 1.8], 0.05, BI, 6); },
};
/** zostava detského ihriska: kde čo stojí a farba dopadovej plochy */
const HRY = [['veza', 3.1], ['hojdacka', 2.9], ['pieskovisko', 2.1], ['vahadlo', 2.1], ['preliezka', 2.2], ['kolotoc', 1.8]];
export function zostava(q) {
  if (q.zo) return q.zo; const o = q.zo = [], n = Math.max(1, Math.min(6, Math.round(q.L * q.W / 75))), na = Math.max(1, Math.min(n, Math.round(Math.sqrt(n * q.L / q.W)))), nb = Math.ceil(n / na), vn = (u, v) => !q.pts || vPts(q.pts, q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c);
  for (let i = 0; i < n; i++) { const [k, r] = HRY[i], u = ((i % na + 0.5) / na - 0.5) * q.L * 0.88, v = ((Math.floor(i / na) + 0.5) / nb - 0.5) * q.W * 0.85; if (r * 2 > Math.min(q.L, q.W) * 1.25 || !vn(u, v)) continue; o.push({ k, r: r + 0.3, u, v, a: (q.h >>> (i * 2) & 3) * 0.785, f: k === 'pieskovisko' ? '#8b8a5a' : ['#b98a5a', '#c7b07c', '#8a5a48'][(q.h >>> 3) % 3] }); } return o;
}
const VZOR = new Map();
function vzor(k) { let v = VZOR.get(k); if (!v) { const b = new Builder(), n = []; PREDMETY[k](b, n); VZOR.set(k, v = { p: b.p, n: b.n, c: b.c, s: n }); } return v; }

let mSiet = null; export const mPevne = new THREE.MeshLambertMaterial({ vertexColors: true });
/** pletivo a siete: jedna malá textúra, zblízka vidno oká, z diaľky je to priesvitný závoj */
function sietMat() {
  if (mSiet) return mSiet; const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'); g.strokeStyle = '#fff'; g.lineWidth = 5; g.beginPath(); g.moveTo(0, 0); g.lineTo(64, 64); g.moveTo(64, 0); g.lineTo(0, 64); g.stroke();
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return (mSiet = new THREE.MeshLambertMaterial({ map: t, vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide }));
}
const _k = new THREE.Color();
/** zbiera predmety jedného štvorca krajiny */
class Zber {
  /** plne(x, z) = stojí tam dom alebo tribúna */
  constructor(ox, oz, Y, inC, plne) { Object.assign(this, { ox, oz, Y, inC, plne }); this.b = new Builder(); this.t = new Builder(); this.s = { p: [], n: [], c: [], u: [] }; }
  sietQ(a, b, c, d, col, h = 0.16) { const S = this.s, l = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / h, m = Math.hypot(d[0] - a[0], d[1] - a[1], d[2] - a[2]) / h; _k.set(col); for (const [q, u, v] of [[a, 0, 0], [b, l, 0], [c, l, m], [a, 0, 0], [c, l, m], [d, 0, m]]) { S.p.push(...q); S.n.push(0, 1, 0); S.c.push(_k.r, _k.g, _k.b); S.u.push(u, v); } }
  /** vzor na miesto u, v športoviska q, otočený o a */
  daj(k, q, u, v, a = 0) {
    const x = q.x + u * q.c - v * q.s, z = q.z + u * q.s + v * q.c; if (!this.inC(x, z) || this.plne(x, z)) return; const V = vzor(k), A = (q.a || 0) + a, c = Math.cos(A), s = Math.sin(A), y = this.Y(x, z), X = x - this.ox, Z = z - this.oz, B = this.b, T = (p) => [X + p[0] * c - p[2] * s, y + p[1], Z + p[0] * s + p[2] * c];
    for (let i = 0; i < V.p.length; i += 3) { B.p.push(X + V.p[i] * c - V.p[i + 2] * s, y + V.p[i + 1], Z + V.p[i] * s + V.p[i + 2] * c); B.n.push(V.n[i] * c - V.n[i + 2] * s, V.n[i + 1], V.n[i] * s + V.n[i + 2] * c); B.c.push(V.c[i], V.c[i + 1], V.c[i + 2]); }
    for (const e of V.s) this.sietQ(T(e[0]), T(e[1]), T(e[2]), T(e[3]), e[4]);
  }
  /** plot okolo bodov P (u, v); h výška, d dolný okraj pletiva, dosky = výška mantinelu */
  plot(q, P, h, col, { krok = 4, dosky = 0, rura = 0, zav = true } = {}) {
    const N = P.length; for (let i = 0; i < (zav ? N : N - 1); i++) { const a = P[i], b = P[(i + 1) % N], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / krok)); for (let j = 0; j < n; j++) {
      const w = (t) => { const u = a[0] + (b[0] - a[0]) * t, v = a[1] + (b[1] - a[1]) * t; return [q.x + u * q.c - v * q.s, q.z + u * q.s + v * q.c]; }, A = w(j / n), B = w((j + 1) / n); if (!this.inC(A[0], A[1]) || this.plne(A[0], A[1]) || this.plne(B[0], B[1])) continue; const ya = this.Y(A[0], A[1]), yb = this.Y(B[0], B[1]), p = (o, y, e) => [o[0] - this.ox, y + e, o[1] - this.oz];
      this.b.rod(p(A, ya, -0.4), p(A, ya, h), rura ? 0.03 : 0.035, col, 4); if (rura) { this.b.rod(p(A, ya, h), p(B, yb, h), 0.03, col, 4); continue; }
      if (dosky) { const F = [p(A, ya, 0), p(B, yb, 0), p(B, yb, dosky), p(A, ya, dosky)]; this.b.quad(...F, BI); this.b.quad(...F.slice().reverse(), BI); this.b.rod(p(A, ya, dosky), p(B, yb, dosky), 0.035, 0xc23a2a, 4); }
      if (h > dosky + 0.2) this.sietQ(p(A, ya, dosky), p(B, yb, dosky), p(B, yb, h), p(A, ya, h), col, 0.5); } }
  }
}
const okraj = (q, m) => { if (q.pts) return q.pts.map(([x, z]) => [(x - q.x) * q.c + (z - q.z) * q.s, -(x - q.x) * q.s + (z - q.z) * q.c]); const a = q.L / 2 + m, b = q.W / 2 + m; return [[-a, -b], [a, -b], [a, b], [-a, b]]; };

/** tribúna so stupňami a sedadlami; veľká má strechu */
function tribuna(Z, q) {
  if (!Z.inC(q.x, q.z)) return; const b = Z.t, L = q.L, st = q.st, W = q.W, ys = [-1, 0, 1].flatMap((e) => [-0.45, 0.45].map((f) => Z.Y(q.x + e * L * 0.45 * q.c - f * W * q.s, q.z + e * L * 0.45 * q.s + f * W * q.c))), y0 = Math.max(...ys), dole = Math.min(...ys) - 1.2, T = (u, y, v) => [q.x + u * q.c - v * st * q.s - Z.ox, y, q.z + u * q.s + v * st * q.c - Z.oz];
  const Q = (a, c, d, e, col) => (st > 0 ? b.quad(T(...e), T(...d), T(...c), T(...a), col) : b.quad(T(...a), T(...c), T(...d), T(...e), col)), kv = (u0, u1, y1, y2, v0, v1, col) => { Q([u0, y1, v1], [u0, y2, v1], [u1, y2, v1], [u1, y1, v1], col); Q([u1, y1, v0], [u1, y2, v0], [u0, y2, v0], [u0, y1, v0], col); Q([u0, y1, v0], [u0, y2, v0], [u0, y2, v1], [u0, y1, v1], col); Q([u1, y1, v1], [u1, y2, v1], [u1, y2, v0], [u1, y1, v0], col); Q([u0, y2, v1], [u0, y2, v0], [u1, y2, v0], [u1, y2, v1], col); Q([u0, y1, v0], [u0, y1, v1], [u1, y1, v1], [u1, y1, v0], col); };
  const velka = q.velka && W > 6 && L > 18, hr = W > 9 ? 0.72 : velka ? 0.82 : 1, n = Math.max(2, Math.min(18, Math.floor(W * hr / 0.8))), sv = velka ? 0.44 : 0.36, d = W * hr / n, pred = velka ? 1.1 : 0.35, BET = 0xaaa79f, F = [[0x2f5fa8, 0xe9e9e4], [0xb8322a, 0xe9e9e4], [0x2f7a4a, 0xe3b21c], [0xd98a1e, 0x2f5fa8]][(q.h || 0) % 4], N = Math.max(1, Math.round(L / 7));
  // teleso stupňov: predná stena každého radu a jeho plocha, rady sedadiel po sektoroch s uličkami
  for (let i = 0; i < n; i++) { const v1 = W / 2 - i * d, v0 = v1 - d, y = y0 + pred + i * sv, yp = i ? y - sv : dole; Q([-L / 2, yp, v1], [-L / 2, y, v1], [L / 2, y, v1], [L / 2, yp, v1], BET); Q([-L / 2, y, v1], [-L / 2, y, v0], [L / 2, y, v0], [L / 2, y, v1], 0xb8b5ad); for (const e of [-1, 1]) { const u = e * L / 2; if (e > 0) Q([u, dole, v1], [u, y, v1], [u, y, v0], [u, dole, v0], BET); else Q([u, dole, v0], [u, y, v0], [u, y, v1], [u, dole, v1], BET); }
    for (let j = 0; j < N; j++) { const a = -L / 2 + L * j / N + 0.5, c = -L / 2 + L * (j + 1) / N - 0.5; if (c - a < 1) continue; const vs = v0 + 0.12, col = velka ? F[(j + (i > n / 2 ? 1 : 0)) % 7 === 3 ? 1 : 0] : DR; Q([a, y + 0.42, vs + 0.42], [a, y + 0.42, vs], [c, y + 0.42, vs], [c, y + 0.42, vs + 0.42], col); Q([a, y + 0.1, vs + 0.42], [a, y + 0.42, vs + 0.42], [c, y + 0.42, vs + 0.42], [c, y + 0.1, vs + 0.42], col); if (velka) { Q([a, y + 0.42, vs], [a, y + 0.8, vs - 0.06], [c, y + 0.8, vs - 0.06], [c, y + 0.42, vs], col); Q([c, y + 0.42, vs - 0.07], [c, y + 0.8, vs - 0.07], [a, y + 0.8, vs - 0.07], [a, y + 0.42, vs - 0.07], col); } } }
  const yt = y0 + pred + (n - 1) * sv, vz = W / 2 - n * d; if (!velka) { Q([L / 2, dole, vz], [L / 2, yt + 0.9, vz], [-L / 2, yt + 0.9, vz], [-L / 2, dole, vz], 0x8f8c84); Q([-L / 2, yt, vz], [-L / 2, yt + 0.9, vz], [L / 2, yt + 0.9, vz], [L / 2, yt, vz], 0x9b9890); return; }
  const ys2 = yt + 3.1, vb = -W / 2; kv(-L / 2, L / 2, dole, ys2, vb, vz, 0xd7d3c8); // zázemie za hľadiskom
  for (let j = 0; j < Math.floor(L / 5); j++) { const u = -L / 2 + 2.5 + j * 5; for (let y = y0 + 1; y < ys2 - 1.8; y += 3.2) Q([u + 1.3, y, vb - 0.03], [u + 1.3, y + 1.3, vb - 0.03], [u - 1.3, y + 1.3, vb - 0.03], [u - 1.3, y, vb - 0.03], 0x2d3a44); }
  const vp = W / 2 + 1, A = ys2 + 0.4, B = ys2 + 1.5; for (const [e, col] of [[0, 0xe4e6e6], [0.22, 0x8f979b]]) { const P = [[-L / 2 - 0.6, A + e, vb - 0.4], [-L / 2 - 0.6, B + e, vp], [L / 2 + 0.6, B + e, vp], [L / 2 + 0.6, A + e, vb - 0.4]]; e ? Q(P[1], P[0], P[3], P[2], col) : Q(...P, col); } Q([-L / 2 - 0.6, B, vp], [-L / 2 - 0.6, B + 0.3, vp], [L / 2 + 0.6, B + 0.3, vp], [L / 2 + 0.6, B, vp], F[0]);
  for (const e of [-1, 1]) { const u = e * (L / 2 + 0.6), P = [[u, A, vb - 0.4], [u, A + 0.22, vb - 0.4], [u, B + 0.22, vp], [u, B, vp]]; Q(...(e > 0 ? P.reverse() : P), F[0]); } for (let j = 0; j <= Math.round(L / 9); j++) { const u = -L / 2 + L * j / Math.round(L / 9), a = T(u, y0 + pred + Math.floor(n * 0.45) * sv, W / 2 - n * 0.45 * d), c = T(u, A + 0.62, W / 2 - n * 0.45 * d); b.rod(a, c, 0.11, BI, 6); }
}

/** 3D predmety jedného športoviska */
function vybav(Z, q) {
  const { L, W, h } = q, R = q.R && q.R[0], brany = (k, od = 0) => { for (const e of [-1, 1]) Z.daj(k, q, e * (R.l / 2 + od), 0, e > 0 ? 0 : Math.PI); };
  if (q.k === TRIB) return tribuna(Z, q);
  if (q.k === FUTBAL) { brany('branka'); Z.plot(q, okraj(q, 2.4), 1.05, BI, { krok: 5, rura: 1 }); for (const e of [-1, 1]) Z.daj('striedacka', q, e * 13, W / 2 + 1.1, Math.PI / 2); for (const e of [-1, 1]) for (const f of [-1, 1]) { const u = e * R.l / 2, v = f * R.w / 2; const x = q.x + u * q.c - v * q.s, z = q.z + u * q.s + v * q.c; if (Z.inC(x, z)) { const y = Z.Y(x, z), X = x - Z.ox, K = z - Z.oz; Z.b.rod([X, y, K], [X, y + 1.5, K], 0.02, BI, 4).box(X + 0.18, y + 1.36, K, 0.36, 0.26, 0.02, 0xe2611c); } if (q.po === 2 || L > 100 && h % 3 === 0) Z.daj('reflektor', q, e * L * 0.36, f * (W / 2 + 4), f > 0 ? Math.PI / 2 : -Math.PI / 2); } }
  else if (q.k === MALE) { brany(R.l > 45 ? 'brankaMala' : 'brankaHadz'); if (q.po > 1 || (!q.po && L < 45)) Z.plot(q, okraj(q, 0.4), 3, ZEL, { dosky: 1 }); }
  else if (q.k === TENIS) { for (const r of q.R) Z.daj('sietTenis', q, r.u, r.v, r.t ? Math.PI / 2 : 0); if (L > 26) { Z.plot(q, okraj(q, 0.3), 3, ZEL); for (const e of q.R.length > 1 ? [-1, 1] : []) for (const f of [-1, 1]) Z.daj('lampa', q, e * L * 0.3, f * (W / 2 + 0.8), f > 0 ? Math.PI / 2 : -Math.PI / 2); } }
  else if (q.k === BASKET) { if (L / W < 1.4 && L < 18) Z.daj('kos', q, L / 2 - 0.4, 0); else brany('kos', -1.2); if (L > 22 && h % 2) Z.plot(q, okraj(q, 0.6), 3, ZEL); }
  else if (q.k === VOLEJ || q.k === PLAZ) { for (const r of q.R) Z.daj(q.k === PLAZ ? 'sietPlaz' : 'sietVolej', q, r.u, r.v, r.t ? Math.PI / 2 : 0); }
  else if (q.k === MULTI || q.k === HADZ) { brany('brankaHadz'); if (q.k === MULTI && L > 20) for (const e of [-1, 1]) Z.daj('kos', q, e * (R.l / 2 + 0.1), 0, e > 0 ? 0 : Math.PI); if (L > 20) Z.plot(q, okraj(q, 0.5), 3, ZEL, { dosky: q.k === MULTI ? 1 : 0 }); }
  else if (q.k === HOKEJ) { for (const e of [-1, 1]) Z.daj('brankaHokej', q, e * L * 0.44, 0, e > 0 ? 0 : Math.PI); const r = Math.min(6, W * 0.25), P = []; for (const [a, b, s] of [[1, -1, -1.571], [1, 1, 0], [-1, 1, 1.571], [-1, -1, 3.1416]]) for (let i = 0; i <= 3; i++) P.push([a * (L / 2 - r) + Math.cos(s + i * 0.5236) * r, b * (W / 2 - r) + Math.sin(s + i * 0.5236) * r]); Z.plot(q, P, L > 30 ? 2.4 : 1.15, SIVA, { dosky: 1.1 }); }
  else if (q.k === STOL) for (const r of q.R) Z.daj('stlTenis', q, r.u, r.v, r.t ? Math.PI / 2 : 0);
  else if (q.k === SKATE) { if (W > 5) { Z.daj('uRampa', q, L / 2 - 4, 0); if (L > 14) Z.daj('uRampa', q, 4 - L / 2, 0, Math.PI); if (L > 18) Z.daj('bedna', q, 0, W * 0.16); if (L > 18 && W > 9) Z.daj('zabradlie', q, 0, -W * 0.22); } }
  else if (q.k === KONE) { if (!q.pts) Z.plot(q, okraj(q, -0.3), 1.3, BI, { krok: 4, rura: 1 }); if (L < 130) for (let i = 0; i < 5; i++) Z.daj('prekazka', q, ((h >>> i * 3) % 7 / 7 - 0.43) * L * 0.8, ((h >>> i * 2) % 5 / 5 - 0.4) * W * 0.7, (h >>> i) % 6 * 0.52); }
  else if (q.k === DETSKE) { for (const p of zostava(q)) Z.daj(p.k, q, p.u, p.v, p.a); if (L > 9) { Z.daj('lavicka', q, 0, W / 2 - 0.8, Math.PI / 2); if (L > 18) Z.daj('lavicka', q, L * 0.3, 0.8 - W / 2, -Math.PI / 2); } }
  else if (q.k === CVIC) Z.daj('hrazdy', q, 0, 0); else if (q.k === PETANG) Z.daj('lavicka', q, 0, W / 2 + 0.4, Math.PI / 2);
  else if (q.k === BEJZBAL) Z.plot(q, [[-L / 2 + 3, -8], [-L / 2 - 2, -3], [-L / 2 - 2, 3], [-L / 2 + 3, 8]], 4, SIVA, { zav: false, krok: 3 });
}
/** postaví predmety v štvorci krajiny: { trib: tribúny, drob: drobné predmety a siete, ktoré z diaľky netreba kresliť } */
export function postavIhriska(zoz, ox, oz, inC, Y, dom = () => false) {
  const TB = zoz.filter((q) => q.k === TRIB), Z = new Zber(ox, oz, Y, inC, (x, z) => TB.some((q) => naIhrisku(q, x, z, 0.8)) || dom(x, z)); for (const q of zoz) if (q.k !== DRAHA) vybav(Z, q); const o = { trib: null, drob: null };
  if (!Z.t.empty) { o.trib = new THREE.Mesh(Z.t.build(), mPevne); o.trib.castShadow = o.trib.receiveShadow = true; }
  if (!Z.b.empty) { o.drob = new THREE.Group(); const m = new THREE.Mesh(Z.b.build(), mPevne); m.receiveShadow = true; o.drob.add(m); if (Z.s.p.length) { const g = new THREE.BufferGeometry(); for (const [k, a, n] of [['position', 'p', 3], ['normal', 'n', 3], ['color', 'c', 3], ['uv', 'u', 2]]) g.setAttribute(k, new THREE.Float32BufferAttribute(Z.s[a], n)); o.drob.add(new THREE.Mesh(g, sietMat())); } }
  return o;
}

/** ukážky do administrácie: [druh, dĺžka, šírka, povrch, uhol …] */
export const UKAZKY = [[FUTBAL, 1080, 700, 1], [MALE, 420, 220, 2], [TENIS, 360, 340, 3], [BASKET, 300, 170, 4], [VOLEJ, 220, 130, 0], [PLAZ, 220, 130, 6], [MULTI, 420, 220, 5], [HOKEJ, 480, 240, 4], [HADZ, 420, 220, 4], [STOL, 120, 40, 4], [SKATE, 300, 140, 4], [KONE, 600, 300, 6], [DETSKE, 240, 180, 0], [TRIB, 600, 140, 0, 1, 1], [BEJZBAL, 1000, 900, 1], [CVIC, 90, 80, 5]];
/** jedno športovisko na rovnej ploche */
export function ukazka([k, L, W, po, ...z]) {
  const q = zaznam([k, 0, 0, 0, L, W, po, ...z], 0, 0), G = new THREE.Group(), o = postavIhriska([q], 0, 0, () => true, () => 0), S = Math.max(q.L, q.W) + 6, K = Math.min(24, 2048 / S), c = document.createElement('canvas'), m = document.createElement('canvas'); c.width = c.height = Math.round(S * K); m.width = m.height = 4; const g = c.getContext('2d'); g.fillStyle = '#5d7a2f'; g.fillRect(0, 0, c.width, c.height);
  if (k !== TRIB) { g.setTransform(K, 0, 0, K, c.width / 2, c.height / 2); malujIhriska(g, m.getContext('2d'), [q], K); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const p = new THREE.Mesh(new THREE.PlaneGeometry(S, S).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ map: t })); p.receiveShadow = true; G.add(p); }
  if (o.trib) G.add(o.trib); if (o.drob) G.add(o.drob); return G;
}
