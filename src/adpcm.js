// Úsporný prenos hlasu vysielačkou: IMA ADPCM, 8 000 vzoriek za sekundu po 4 bitoch (4 kB/s). Každý balík sa dá prehrať samostatne, strata jedného nepokazí ďalší.
export const VZORIEK = 480; // 60 ms
const K = [7]; while (K.length < 89) K.push(Math.min(32767, Math.floor(K[K.length - 1] * 1.1) + (K.length < 10 ? 1 : 0)));
const I = [-1, -1, -1, -1, 2, 4, 6, 8], lim = (v, a, b) => (v < a ? a : v > b ? b : v);
const krok = (s, n) => { const k = K[s.i]; let d = k >> 3; if (n & 1) d += k >> 2; if (n & 2) d += k >> 1; if (n & 4) d += k; s.p = lim(s.p + (n & 8 ? -d : d), -32768, 32767); s.i = lim(s.i + I[n & 7], 0, 88); return s.p; };
/** Float32Array s párnym počtom vzoriek → balík; s = { p, i } sa prenáša medzi balíkmi */
export function zabal(f, s) {
  const o = new Uint8Array(3 + (f.length >> 1)); new DataView(o.buffer).setInt16(0, s.p, true); o[2] = s.i;
  for (let j = 0; j < f.length; j++) { const d = lim(Math.round(f[j] * 32767), -32768, 32767) - s.p, k = K[s.i]; let a = Math.abs(d), n = d < 0 ? 8 : 0; if (a >= k) { n |= 4; a -= k; } if (a >= k >> 1) { n |= 2; a -= k >> 1; } if (a >= k >> 2) n |= 1; krok(s, n); o[3 + (j >> 1)] |= j & 1 ? n << 4 : n; } return o;
}
export function rozbal(b) { const s = { p: new DataView(b.buffer, b.byteOffset).getInt16(0, true), i: Math.min(88, b[2]) }, f = new Float32Array((b.length - 3) * 2); for (let j = 0; j < f.length; j++) { const x = b[3 + (j >> 1)]; f[j] = krok(s, j & 1 ? x >> 4 : x & 15) / 32768; } return f; }
