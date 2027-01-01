// Aké stromy rastú v lese: drevinové zloženie a vegetačné stupne z Atlasu krajiny SR (assets/les, vytvára tools/les.py).
import { hash2 } from './nature.js';
import { porast, KOSO, LES, HOLO, RIEDKA } from './kosodrevina.js';
export const VER = 1, ZL = 8, N = 1024;

/** načíta dlaždicu: bajt na bod = trieda 1–19, +32 = les je priamo v zdroji (inak doplnený z okolia), 0 = bez údajov */
export async function nacitajLes(base, x, y) {
  const r = await fetch(`${base}${ZL}/${x}_${y}.png?v=${VER}`); if (!r.ok) throw new Error('HTTP ' + r.status + (r.status === 404 ? ' 404' : ''));
  const im = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none' }), c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close();
  const p = g.getImageData(0, 0, N, N).data, d = new Uint8Array(N * N); for (let i = 0; i < d.length; i++) d[i] = Math.round(p[i * 4] / 4); return d;
}
/** zloženie tried: druh (poradie v stromy.js) a jeho podiel */
const Z = [null,
  [[0, 40], [1, 34], [7, 8], [14, 6], [12, 4], [16, 5], [21, 2], [5, 1]], // 1 smrečina
  [[7, 62], [0, 18], [1, 8], [21, 7], [12, 3], [13, 2]], // 2 horská smrečina
  [[14, 55], [1, 14], [0, 10], [16, 16], [19, 5]], // 3 jedľa
  [[5, 84], [6, 6], [9, 4], [0, 3], [11, 3]], // 4 borovica
  [[13, 92], [7, 6], [21, 2]], // 5 kosodrevina
  [[16, 82], [17, 5], [19, 5], [14, 4], [18, 2], [2, 2]], // 6 bučina
  [[9, 74], [17, 14], [18, 4], [3, 4], [16, 2], [2, 2]], // 7 dubina
  [[9, 78], [17, 10], [3, 7], [11, 3], [4, 2]], // 8 cerina
  [[17, 68], [9, 18], [18, 5], [3, 5], [16, 4]], // 9 hrabina
  [[11, 88], [3, 5], [4, 5], [9, 2]], // 10 agátina
  [[8, 52], [10, 26], [2, 10], [20, 8], [4, 4]], // 11 topole a vŕby
  [[20, 48], [2, 22], [10, 12], [6, 12], [4, 6]], // 12 jelšiny a jaseniny
  [[19, 48], [2, 18], [16, 20], [18, 8], [14, 6]], // 13 javorové lesy
  [[9, 34], [17, 26], [3, 12], [18, 9], [11, 8], [2, 8], [6, 3]], // 14 listnatý les, teplý
  [[16, 42], [17, 19], [19, 12], [9, 10], [18, 6], [6, 6], [2, 5]], // 15 listnatý les, stredný
  [[16, 48], [19, 22], [21, 12], [6, 12], [2, 6]], // 16 listnatý les, horský
  [[5, 38], [9, 26], [17, 18], [0, 8], [6, 6], [18, 4]], // 17 zmiešaný les, teplý
  [[0, 22], [1, 14], [14, 13], [5, 8], [16, 28], [19, 6], [6, 5], [12, 4]], // 18 zmiešaný les, stredný
  [[0, 24], [1, 16], [7, 14], [14, 10], [16, 18], [12, 6], [21, 6], [19, 6]], // 19 zmiešaný les, horský
  [[0, 36], [7, 20], [12, 16], [5, 10], [6, 8], [21, 8], [14, 2]], // 20 Vysoké Tatry: smrek, smrekovec, borovica, breza a jarabina, buk tu nerastie
].map((l) => { if (!l) return null; const s = l.reduce((a, q) => a + q[1], 0); let k = 0; return l.map(([d, v]) => [d, k += v / s]); });

/** druhy, ktoré rastú aj nad 1150 m */
const HORSKE = [0, 1, 5, 7, 12, 13, 14, 21];

/** trieda lesa na mieste; b = priemer náhodného posunu, aby hranice neboli štvorcové */
export function trieda(T, x, z, h, b = 90) {
  const u = T.tx(x + ((h & 255) / 255 - 0.5) * b, ZL) * N, v = T.ty(z + ((h >>> 8 & 255) / 255 - 0.5) * b, ZL) * N, X = Math.floor(u), Y = Math.floor(v), t = T.l.get(ZL + '/' + (X >> 10) + '/' + (Y >> 10));
  return t && t.ok === 1 ? t.data[(Y & 1023) * N + (X & 1023)] : 0;
}
/** južné úbočie Vysokých Tatier od Štrbského Plesa po Tatranskú Lomnicu (v dlaždiciach ZL): atlas tu pozná len zmiešaný les */
const vTatrach = (T, x, z) => { const u = T.tx(x, ZL), v = T.ty(z, ZL); return u > 142.187 && u < 142.478 && v > 87.6444 && v < 87.8293; };
/** druh stromu na mieste s nadmorskou výškou m, −1 = mapa ho nepozná; naozaj = len tam, kde je les priamo v zdroji */
export function drevina(T, x, z, m, naozaj) {
  const h = hash2(Math.round(x * 7), Math.round(z * 7)), H = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; let k = trieda(T, x, z, H); const ko = m > 1200 ? porast(T, x, z, H) : 0;
  if (ko === KOSO || ko === HOLO) return 13; if (ko === RIEDKA) return H % 9 < 2 ? 7 : 13;
  if (!k || (naozaj && k < 32)) return ko === LES ? 7 : -1; k &= 31;
  if (ko === LES) k = m > 1300 || k === 5 ? 2 : k; else if (m > 1560) k = 5; else if (k === 5 && m < 1250) k = 2; else if (m > 750 && k > 12 && k < 20 && vTatrach(T, x, z)) k = 20; if (!Z[k]) return -1;
  // rovnaké druhy rastú v skupinkách: časť stromov sa riadi bunkou 34 m
  const g = hash2(Math.floor(x / 34 + (H >>> 16 & 7) / 9), Math.floor(z / 34)), q = (H >>> 20) % 100 < 45 ? (Math.imul(g ^ (g >>> 13), 3266489909) >>> 0) / 4294967296 : (Math.imul(H, 668265263) >>> 0) / 4294967296;
  let o = Z[k][0][0]; for (const [d, s] of Z[k]) if (q <= s) { o = d; break; }
  return m > 1150 && !HORSKE.includes(o) ? (H & 15 ? 7 : 21) : o; // jarabín je pri hranici lesa málo
}
