// Skutočné polia podľa satelitnej mapy porastu (assets/polia, vytvára tools/polia.py). Mapa OSM obkresľuje ako ornú pôdu
// často celú dolinu; pole sa preto kreslí len tam, kde ho potvrdí satelit, inde ostáva tráva.
import { LESY } from './les-sivy.js';
export const VER = 2, ZP = 11, ZD = 8, N = 1024;

/** načíta dlaždicu: bajt na bod, 1 = pole, 2 = stromy */
export async function nacitaj(base, z, x, y) {
  const r = await fetch(`${base}${z}/${x}_${y}.png?v=${VER}`); if (!r.ok) throw new Error('HTTP ' + r.status);
  const im = await createImageBitmap(await r.blob()), c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close();
  const p = g.getImageData(0, 0, N, N).data, d = new Uint8Array(N * N); for (let i = 0; i < d.length; i++) d[i] = p[i * 4] > 127 ? 1 : p[i * 4 + 1] > 127 ? 2 : 0; return d;
}

/** dlaždice zasahujúce do obdĺžnika v metroch */
export function dlazdice(T, z, x0, z0, x1, z1, fn = 'pole') { const o = []; for (let a = Math.floor(T.tx(x0, z)); a <= Math.floor(T.tx(x1, z)); a++) for (let b = Math.floor(T.ty(z0, z)); b <= Math.floor(T.ty(z1, z)); b++) o.push(T[fn](z, a, b)); return o; }

/** hladký obrys polí (co = 1) alebo stromov (co = 2) v obdĺžniku: null = bez údajov (platí mapa), false = žiadne pole, inak { p: Path2D, je(x, z) } */
export function obrys(T, x0, z0, x1, z1, co = 1) {
  const i0 = Math.floor(T.tx(x0, ZP) * N - 0.5) - 2, j0 = Math.floor(T.ty(z0, ZP) * N - 0.5) - 2, w = Math.floor(T.tx(x1, ZP) * N - 0.5) + 4 - i0, h = Math.floor(T.ty(z1, ZP) * N - 0.5) + 4 - j0, q = new Uint8Array(w * h); let znam = 0, su = 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = i0 + i, Y = j0 + j, t = T.p.get(ZP + '/' + (X >> 10) + '/' + (Y >> 10)), v = t && t.ok === 1 ? (znam++, +(t.data[(Y & 1023) * N + (X & 1023)] === co)) : +(co === 1); q[j * w + i] = v; su += v; }
  if (!znam) return null; if (!su) return false;
  if (co === 2) { // len súvislý les: bod ostane, keď leží v štvorci 7 × 7 bodov (asi 90 m) samých stromov; stromy medzi halami a nádržami les nie sú
    const e = new Uint8Array(w * h); for (let j = 3; j < h - 3; j++) for (let i = 3; i < w - 3; i++) { let v = 1; for (let b = -3; v && b < 4; b++) for (let a = -3; a < 4; a++) if (!q[(j + b) * w + i + a]) { v = 0; break; } if (v) for (let b = -3; b < 4; b++) for (let a = -3; a < 4; a++) e[(j + b) * w + i + a] = 1; } q.set(e); }
  const s = new Float32Array(w * h); for (let j = 1; j < h - 1; j++) for (let i = 1; i < w - 1; i++) { const k = j * w + i; s[k] = (q[k] * 4 + (q[k - 1] + q[k + 1] + q[k - w] + q[k + w]) * 2 + q[k - w - 1] + q[k - w + 1] + q[k + w - 1] + q[k + w + 1]) / 16; } // okraj ostáva 0, obrysy sú preto uzavreté
  // pochodujúce štvorce: T hore, R vpravo, B dole, L vľavo; hrana = číslo bodu × 2 (+1 zvislá)
  const HR = { 1: 'LT', 2: 'TR', 4: 'RB', 8: 'BL', 3: 'LR', 6: 'TB', 12: 'RL', 9: 'BT', 14: 'TL', 13: 'RT', 11: 'BR', 7: 'LB', 5: 'LTRB', 10: 'TRBL' }, D = new Map(), L = 0.499;
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const k = j * w + i, c = (s[k] > L) + (s[k + 1] > L) * 2 + (s[k + w + 1] > L) * 4 + (s[k + w] > L) * 8, e = HR[c]; if (!e) continue; const id = { T: 2 * k, B: 2 * (k + w), L: 2 * k + 1, R: 2 * (k + 1) + 1 }; for (let a = 0; a < e.length; a += 2) D.set(id[e[a]], id[e[a + 1]]); }
  if (!D.size) return false;
  const p = new Path2D(), bod = (e) => { const k = e >> 1, zv = e & 1, a = s[k], b = s[zv ? k + w : k + 1], t = (L - a) / (b - a), i = k % w, j = (k - i) / w; return [T.mx((i0 + i + 0.5 + (zv ? 0 : t)) / N, ZP), T.mz((j0 + j + 0.5 + (zv ? t : 0)) / N, ZP)]; };
  while (D.size) { const z = D.keys().next().value; let e = z, prvy = true; while (D.has(e)) { const [x, y] = bod(e), n = D.get(e); D.delete(e); if (prvy) p.moveTo(x, y); else p.lineTo(x, y); prvy = false; e = n; } p.closePath(); }
  return { p, je: (x, z) => { const u = T.tx(x, ZP) * N - 0.5 - i0, v = T.ty(z, ZP) * N - 0.5 - j0, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i > w - 2 || j > h - 2) return false; const a = u - i, b = v - j, k = j * w + i; return (s[k] * (1 - a) + s[k + 1] * a) * (1 - b) + (s[k + w] * (1 - a) + s[k + w + 1] * a) * b > L; } };
}

/** rastú tu podľa satelitu stromy? */
export function strom(T, x, z) {
  const u = T.tx(x, ZP) * N - 0.5, v = T.ty(z, ZP) * N - 0.5, i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, g = (X, Y) => { const t = T.p.get(ZP + '/' + (X >> 10) + '/' + (Y >> 10)); return t && t.ok === 1 && t.data[(Y & 1023) * N + (X & 1023)] === 2 ? 1 : 0; };
  return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b > 0.5;
}

const pre = new WeakMap();
/** súvislý les na priemyselných a podobných plochách, ktoré mapa vedie celé ako sivé: len plochy overené na leteckej snímke (src/les-sivy.js); { p: Path2D lesa, kde: Path2D plôch } alebo null; do 150 m od trate ho prekryje presnejší povrch zo src/arealy-povrch.js */
export function lesNaSivom(T, x0, z0, x1, z1) {
  const kde = overeneLesy(T, x0, z0, x1, z1); if (!kde) return null; const o = obrys(T, x0 - 90, z0 - 90, x1 + 90, z1 + 90, 2); return o ? { p: o.p, kde } : null;
}
/** overené lesy v obdĺžniku ako jeden Path2D alebo null */
export function overeneLesy(T, x0, z0, x1, z1) {
  if (pre.get(T) === undefined) pre.set(T, LESY.map((L) => { let x = 0, y = 0, a = 1e9, b = -1e9, c = 1e9, d = -1e9; const p = new Path2D(); for (let i = 0; i < L.length; i += 2) { x += L[i]; y += L[i + 1]; const u = T.mx(x / 4 / N, ZP), v = T.mz(y / 4 / N, ZP); a = Math.min(a, u); b = Math.max(b, u); c = Math.min(c, v); d = Math.max(d, v); if (i) p.lineTo(u, v); else p.moveTo(u, v); } p.closePath(); return { p, a, b, c, d }; }));
  const F = pre.get(T).filter((f) => f.b > x0 && f.a < x1 && f.d > z0 && f.c < z1); if (!F.length) return null; const kde = new Path2D(); for (const f of F) kde.addPath(f.p); return kde;
}
/** do obrazu pre diaľku prekreslí trávou alebo lesom všetko, čo podľa satelitu nie je pole */
export function* dotravni(g, T, t, farba, les) { // po častiach: celá dlaždica naraz by trvala vyše 10 ms
  const c = document.createElement('canvas'); c.width = c.height = N; const h = c.getContext('2d', { willReadFrequently: true }), B = N / 4, im = h.createImageData(N, B), d = new Uint32Array(im.data.buffer), F = [farba, farba, les].map((q) => { if (!q) return 0; const f = parseInt(q.slice(1), 16); return (255 << 24 | (f & 255) << 16 | f & 65280 | f >> 16) >>> 0; }); F[1] = 0;
  for (let y = 0; y < N; y += B) { for (let i = 0, o = y * N, n = N * B; i < n; i++) d[i] = F[t.data[o + i]]; h.putImageData(im, 0, y); yield; }
  const x = T.mx(t.x, t.z), z = T.mz(t.y, t.z); g.drawImage(c, x, z, T.mx(t.x + 1, t.z) - x, T.mz(t.y + 1, t.z) - z);
}

/** je bod uprostred poľa? Satelit tu aj všade dookola (3 × 3 body, asi 20 m) vidí len pole, preto tu medza ani strom nie je */
export function cistePole(T, x, z) {
  const i = Math.floor(T.tx(x, ZP) * N), j = Math.floor(T.ty(z, ZP) * N);
  for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const t = T.p.get(ZP + '/' + ((i + a) >> 10) + '/' + ((j + b) >> 10)); if (!t || t.ok !== 1 || t.data[((j + b) & 1023) * N + ((i + a) & 1023)] !== 1) return false; }
  return true;
}
