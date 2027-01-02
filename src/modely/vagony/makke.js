// Skladačka vnútra vozňa: poduškám, operadlám a opierkam zaoblí hrany a batožinu drží zvlášť na konci siete, aby bol vozeň v depe prázdny.
import { BufferAttribute } from 'three';
import { Builder } from '../../build.js';

const F = 1.25, OD = F + 0.28, PO = F + 1.42;
/** kváder so skosenými hranami: [znamienka rohu, os steny]; normály sú hladké, preto sa hrana zdá oblá */
const T = []; {
  const add = (a, b, c) => { const p = (q) => q[0].map((s, i) => s * (i === q[1] ? 1 : 0.5)), [A, B, C] = [a, b, c].map(p), u = B.map((v, i) => v - A[i]), w = C.map((v, i) => v - A[i]), n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], s = n[0] * (A[0] + B[0] + C[0]) + n[1] * (A[1] + B[1] + C[1]) + n[2] * (A[2] + B[2] + C[2]); T.push(a, ...(s > 0 ? [b, c] : [c, b])); };
  const R = (o, a) => [o, a];
  for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, c = (a + 2) % 3; for (const s of [-1, 1]) { const v = (p, q) => { const o = [0, 0, 0]; o[a] = s; o[b] = p; o[c] = q; return o; }; add(R(v(-1, -1), a), R(v(1, -1), a), R(v(1, 1), a)); add(R(v(-1, -1), a), R(v(1, 1), a), R(v(-1, 1), a)); for (const p of [-1, 1]) { const x = v(p, -1), y = v(p, 1); add(R(x, a), R(y, a), R(y, b)); add(R(x, a), R(y, b), R(x, b)); } } }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) { const o = [x, y, z]; add(R(o, 0), R(o, 1), R(o, 2)); }
}
export class Makke extends Builder {
  constructor() { super(); this.kuf = new Builder(); this.kufH = new Builder(); this.rez = []; this.det = new Builder(); /* doplnky len pre podrobné vnútro */ this.obl = []; /* [prvý vrchol, miesta na kvádri, rozmery] čalúnenia pre kresbu povrchu */ this.povrch = 1; /* 1 látka, 3 koženka */ }
  /** zaoblený kváder s polomerom r */
  oble(x, y, z, w, h0, d, r, col, ry = 0, rx = 0, B = this) {
    const H = [w / 2, h0 / 2, d / 2], cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), ot = (a, b, c) => { const v = b * cx - c * sx, q = b * sx + c * cx; return [a * cy + q * sy, v, q * cy - a * sy]; }, V = T.map(([s, a]) => ot(...s.map((q, i) => q * (H[i] - (i === a ? 0 : r))))), N = T.map(([s, a]) => ot(...s.map((q, i) => (i === a ? q : 0))));
    const n0 = B.p.length; B.tri([0, 0, 0], [0, 0, 1], [0, 1, 0], col); const f = B.c.slice(n0, n0 + 3); B.p.length = B.n.length = B.c.length = n0; for (let i = 0; i < V.length; i++) { B.p.push(x + V[i][0], y + V[i][1], z + V[i][2]); B.n.push(...N[i]); B.c.push(...f); } if (B === this) { this.obl.push([n0 / 3, T.map(([q, a]) => q.map((v, i) => v * (H[i] - (i === a ? 0 : r)))), H, this.povrch]); const h = new Builder().box(x, y, z, w, h0, d, col, ry, rx); this.rez.push([n0, B.p.length, h]); } return this;
  }
  /** časti sedadiel: nič tenké, vysoké ako stena ani pod sedákom */
  box(x, y, z, w, h, d, col, ry = 0, rx = 0) { const m = Math.min(w, h, d); return y > OD && y < PO && m >= 0.07 && Math.max(w, d) <= 1.95 && h <= 1.05 ? this.oble(x, y, z, w, h, d, Math.min(0.035, m * 0.3), col, ry, rx) : super.box(x, y, z, w, h, d, col, ry, rx); }
  /** kufor: zaoblený obal, švy, ucho a rohy; zo strany uličky s = ±1 (vozeň s policami pozdĺž) alebo 0 = uchom na +z a −z */
  kufor(x, y, z, w, h, d, col, ry = 0) {
    const K = this.kuf, c = Math.cos(ry), s = Math.sin(ry), q = (u, v, t) => [x + u * c + t * s, y + v, z - u * s + t * c], os = w > d ? 0 : 1, L = os ? d : w, tm = 0x1b1c1e; this.oble(x, y, z, w, h, d, Math.min(0.05, h * 0.25), col, ry, 0, K); this.kufH.box(x, y, z, w, h, d, col, ry);
    for (const k of [-0.27, 0.27]) K.box(...(os ? q(0, 0, k * L) : q(k * L, 0, 0)), os ? w + 0.008 : 0.022, h + 0.008, os ? 0.022 : d + 0.008, tm, ry); // popruhy
    for (const e of [-1, 1]) { const u = (os ? w : d) / 2 * e, p = (a, b) => (os ? q(u + e * b, h * 0.08, a) : q(a, h * 0.08, u + e * b)); K.rod(p(-0.07, 0), p(-0.06, 0.03), 0.008, tm, 5).rod(p(-0.06, 0.03), p(0.06, 0.03), 0.01, tm, 6).rod(p(0.06, 0.03), p(0.07, 0), 0.008, tm, 5); }
    return this;
  }
  /** číslo oddielu na stene chodbičky (pohľad z +x), y = stred, h = výška číslice */
  cislo(t, x, y, z, h, col) {
    const w = h * 0.5, k = h * 0.15, S = { a: [0, h / 2 - k / 2, w, k], g: [0, 0, w, k], d: [0, -h / 2 + k / 2, w, k], b: [1, h / 4, k, h / 2], c: [1, -h / 4, k, h / 2], f: [-1, h / 4, k, h / 2], e: [-1, -h / 4, k, h / 2] }; t = String(t);
    [...t].forEach((q, i) => { const z0 = z - (i - (t.length - 1) / 2) * w * 1.45; for (const s of ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'][q]) { const [m, v, a, b] = S[s], u = z0 - m * (w - k) / 2; this.quad([x, y + v - b / 2, u + a / 2], [x, y + v - b / 2, u - a / 2], [x, y + v + b / 2, u - a / 2], [x, y + v + b / 2, u + a / 2], col); } }); return this;
  }
  /** doplnok: biely štítok s číslami na bočnej stene s = ±1 (x = stena), číta sa zvnútra vozňa; h = výška číslice */
  stitok(s, x, y, z, h, t, col = 0x23282b, pod = 0xf1efe6) {
    const D = this.det, w = h * 0.5, k = h * 0.16, S = { a: [0, h / 2 - k / 2, w, k], g: [0, 0, w, k], d: [0, -h / 2 + k / 2, w, k], b: [1, h / 4, k, h / 2], c: [1, -h / 4, k, h / 2], f: [-1, h / 4, k, h / 2], e: [-1, -h / 4, k, h / 2] }; t = String(t); const n = t.length, krok = w * 1.5, xx = s * (x - 0.0075);
    D.box(s * (x - 0.003), y, z, 0.006, h * 1.9, n * krok + h * 0.7, pod); [...t].forEach((q, i) => { if (q === ' ') return; const c = z + s * (i - (n - 1) / 2) * krok; for (const g of ['abcdef', 'bc', 'abged', 'abgcd', 'fgbc', 'afgcd', 'afgedc', 'abc', 'abcdefg', 'abcdfg'][q]) { const [m, v, a, b] = S[g], u = c + s * m * (w - k) / 2, z0 = u - s * a / 2, z1 = u + s * a / 2; D.quad([xx, y + v - b / 2, z0], [xx, y + v - b / 2, z1], [xx, y + v + b / 2, z1], [xx, y + v + b / 2, z0], col); } }); return this;
  }
  /** podrobná sieť pre pohľad zvnútra, v userData.hrube je jednoduchá (rovné kvádre) pre pohľad zvonku cez okná */
  build() {
    const H = new Builder(), P = ['p', 'n', 'c'], pridaj = (A, B, a = 0, b = B.p.length) => { for (const k of P) for (let i = a; i < b; i++) A[k].push(B[k][i]); }; let a = 0; for (const [x, y, h] of this.rez) { pridaj(H, this, a, x); pridaj(H, h); a = y; } pridaj(H, this, a);
    const hotova = (B, K) => { const n = B.p.length / 3; pridaj(B, K); const g = Builder.prototype.build.call(B); g.userData.bezKufrov = n; return g; }, g = hotova(this, this.kuf); g.userData.hrube = hotova(H, this.kufH); { const n = g.attributes.position.count, pl = new Float32Array(n * 4), ph = new Float32Array(n * 4); for (const [od, L, h, k] of this.obl) L.forEach((l, i) => { const j = (od + i) * 4; pl[j] = k; pl[j + 1] = l[0]; pl[j + 2] = l[1]; pl[j + 3] = l[2]; ph[j] = h[0]; ph[j + 1] = h[1]; ph[j + 2] = h[2]; }); g.setAttribute('pl', new BufferAttribute(pl, 4)); g.setAttribute('ph', new BufferAttribute(ph, 4)); if (this.det.p.length) g.userData.doplnky = this.det.build(); } this.obl = []; this.det = new Builder(); this.rez = []; this.kuf = new Builder(); this.kufH = new Builder(); return g;
  }
}
