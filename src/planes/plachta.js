// Plachta rogala: pôdorys krídla podľa skutočného rozpätia, plochy a uhla nosa a jej kresba na plátno (farby, vzor, nápis, švy). Kreslí aj malé obrázky do zoznamu.
// Súradnice krídla: x do strany, z dozadu (nos má záporné z), 0 = miesto závesu pilota. s = 0 stred až 1 koniec krídla, u = 0 nábežná až 1 odtoková hrana.
import { vrstva } from '../nalepky.js';
let pomV = null;
const med = (x, a, b) => Math.max(a, Math.min(b, x));

export function podorys(r) {
  const h = r.roz / 2, tg = Math.tan((r.uhol / 2) * Math.PI / 180), nos = -1.42, oblo = (s) => (s > 0.93 ? Math.sqrt(Math.max(0.02, 1 - ((s - 0.93) / 0.072) ** 2)) : 1);
  const tvar = (s) => (1 - (1 - r.zub) * s ** 0.92) * oblo(s), nab = (s) => nos + (s * h) / tg + 0.055 * h * s ** 4 - 0.09 * Math.exp(-s * 26); let p = 0; for (let i = 0; i < 400; i++) p += tvar((i + 0.5) / 400) / 400;
  const k = r.plo / (2 * h * p), hl = (s) => k * tvar(s); let z1 = -9; for (let i = 0; i <= 60; i++) z1 = Math.max(z1, nab(i / 60) + hl(i / 60)); return { h, nab, hl, z0: nos - 0.1, z1: z1 + 0.03 };
}
/** obnosená plachta: st = [opotrebenie, špina] 0 až 1. Vyblednutie, záplaty, blato od hrazdy a tráva na nábežnej hrane; miesta sú vždy rovnaké */
function obnosene(g, w, H, X, Z, ob, [o, s], spod) {
  let n = 7 + spod; const r = () => { n = (n * 16807) % 2147483647; return n / 2147483647; }, m = w / 2048;
  if (o > 0.1) { ob(0, 1, -0.02, 1.02, `rgba(226,222,208,${(o * 0.3).toFixed(3)})`); for (let i = 0; i < Math.round(o * 9); i++) { const b = r() < 0.5 ? -1 : 1, q = 0.1 + r() * 0.75, x = X(q, b), z = Z(q, 0.25 + r() * 0.55), a = (34 + r() * 40) * m, e = (20 + r() * 14) * m; g.save(); g.translate(x, z); g.rotate((r() - 0.5) * 0.9); g.fillStyle = 'rgba(236,236,230,.86)'; g.fillRect(-a / 2, -e / 2, a, e); g.strokeStyle = 'rgba(60,60,60,.5)'; g.lineWidth = 1.6 * m; g.setLineDash([5 * m, 4 * m]); g.strokeRect(-a / 2 + 3 * m, -e / 2 + 3 * m, a - 6 * m, e - 6 * m); g.restore(); } }
  if (s > 0.1) { ob(0, 1, -0.02, 1.02, `rgba(104,84,54,${(s * 0.2).toFixed(3)})`); for (let i = 0; i < s * 620; i++) { const b = r() < 0.5 ? -1 : 1, q = r() ** 1.3, u = r() < 0.6 ? r() * 0.16 : r(), d = (1.5 + r() ** 4 * 16) * m; g.fillStyle = `rgba(${u < 0.16 && r() < 0.35 ? '70,92,40' : '88,66,38'},${(0.1 + r() * 0.34 * s).toFixed(3)})`; g.beginPath(); g.ellipse(X(q, b), Z(q, u), d, d * (0.5 + r() * 0.5), r() * 3, 0, 7); g.fill(); } }
}
const svetlost = (c) => { const n = parseInt(c.slice(1), 16); return ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255; };

/** nakreslí vrch (spod = 0) alebo spodok krídla na plátno široké w bodov; F = farby plôch, k = vzor, t = nápis */
export function kresliPlachtu(c, r, { F, k = '', t = '', v = [], st = [0, 0], znova }, spod = 0, w = 2048, holo = 0) {
  const P = podorys(r), m = w / (2 * P.h), H = Math.ceil((P.z1 - P.z0) * m); c.width = w; c.height = H; const g = c.getContext('2d'), X = (s, b) => w / 2 + b * s * w / 2, Z = (s, u) => (P.nab(s) + P.hl(s) * u - P.z0) * m;
  /** pás plachty medzi s0 a s1 a medzi hĺbkami u0(s) a u1(s), b = −1 ľavá, 1 pravá polovica */
  const pas = (b, s0, s1, u0, u1, f) => { const U = (q, s) => (typeof q === 'function' ? q(s) : q), N = 40; g.beginPath(); for (let i = 0; i <= N; i++) { const s = s0 + (s1 - s0) * i / N; g[i ? 'lineTo' : 'moveTo'](X(s, b), Z(s, U(u0, s))); } for (let i = N; i >= 0; i--) { const s = s0 + (s1 - s0) * i / N; g.lineTo(X(s, b), Z(s, U(u1, s))); } g.closePath(); g.fillStyle = f; g.fill(); };
  const zak = spod ? F.spo : F.str; if (!holo) { g.fillStyle = zak; g.fillRect(0, 0, w, H); } const OB = [-1, 1], ob = (...a) => OB.forEach((b) => pas(b, ...a));
  ob(0, 1, -0.02, 1.02, zak); if (!spod || r.ds < 0.5) ob(0.74, 1, 0, 1.02, F.kon); else ob(0.9, 1, 0, 1.02, F.kon);
  const V = F.prk, D = F.kon;
  if (!k && r.zv) for (const [a, f] of [[0.06, V], [0.15, D], [0.24, F.nab], [0.33, '#21a7b8']]) ob(0, 0.9, (s) => med((s - a - 0.075) * 3.4, 0, 1.02), (s) => med((s - a) * 3.4, 0, 1.02), f); // pôvodný vzor Magicu: šikmé pásy od nosa
  else if (k === 'klin') { for (const [a, e, f] of [[0.05, 0.3, V], [0.36, 0.5, D]]) ob(0, 0.74, (s) => a + 0.25 + s * 0.55 - 0.25, (s) => Math.min(1.02, e + s * 0.75), f); }
  else if (k === 'pruhy') for (const [a, e, f] of [[0.1, 0.17, V], [0.24, 0.27, D], [0.34, 0.37, D], [0.44, 0.51, V], [0.58, 0.61, D]]) ob(a, e, 0, 1.02, f);
  else if (k === 'luce') { for (let i = 0; i < 9; i++) if (i % 2 === 0) OB.forEach((b) => { const a0 = i / 9 * 1.25 + 0.06, a1 = (i + 1) / 9 * 1.25 + 0.06, x = w / 2, z = Z(0, 0), R = w; g.save(); g.beginPath(); for (let j = 0; j <= 30; j++) g[j ? 'lineTo' : 'moveTo'](X(j / 30 * 0.74, b), Z(j / 30 * 0.74, 0)); for (let j = 30; j >= 0; j--) g.lineTo(X(j / 30 * 0.74, b), Z(j / 30 * 0.74, 1.02)); g.clip(); g.beginPath(); g.moveTo(x, z); g.lineTo(x + b * Math.sin(a0) * R, z + Math.cos(a0) * R); g.lineTo(x + b * Math.sin(a1) * R, z + Math.cos(a1) * R); g.closePath(); g.fillStyle = i % 4 ? D : V; g.fill(); g.restore(); }); }
  else if (k === 'perie') for (let q = 0; q < 2; q++) for (let i = 15; i >= 0; i--) OB.forEach((b) => { const s = 0.04 + i * 0.06, x = X(s, b), d = P.hl(Math.min(1, s)) * m, z = Z(s, q ? 0.14 : 0.46), l = d * (q ? 0.42 : 0.54), a = 0.045 * w / 2; g.save(); g.translate(x, z); g.rotate(-b * 0.16); g.beginPath(); g.moveTo(-a, 0); g.lineTo(a, 0); g.quadraticCurveTo(a, l * 0.8, 0, l); g.quadraticCurveTo(-a, l * 0.8, -a, 0); g.fillStyle = (i + q) % 2 ? V : D; g.fill(); g.lineWidth = Math.max(1, w / 1400); g.strokeStyle = zak; g.stroke(); g.restore(); });
  else if (k === 'plamen') { for (const [f, a] of [[D, 0.72], [V, 0.46]]) ob(0.02, 0.8, 0, (s) => 0.16 + a * Math.abs(Math.sin(s * 21)) ** 1.5 * (1 - s * 0.55), f); }
  else if (k === 'sach') { const n = 7, e = 4; for (let i = 0; i < n; i++) for (let j = 0; j < e; j++) if ((i + j) % 2) ob(0.34 + i * 0.4 / n, 0.34 + (i + 1) * 0.4 / n, j / e, (j + 1) / e + 0.005, V); }
  else if (k === 'trikolora') { for (const [a, e, f] of [[0.24, 0.48, '#f6f6f2'], [0.48, 0.72, '#0b4ea2'], [0.72, 1.02, '#d8202c']]) ob(0, 1, a, e, f); }
  ob(0, 1, -0.02, (s) => (spod ? 0.07 : 0.12 + 0.03 * s), F.nab); // vrecko nábežnej hrany
  // vrstvy hráča idú najprv na vlastné plátno, niektoré písma v ňom vyrezávajú diery
  if (v.length) { const c2 = pomV || (pomV = document.createElement('canvas')); c2.width = w; c2.height = H; const q = c2.getContext('2d'); for (const l of v) vrstva(q, l, w, H, spod + 1, znova); g.globalCompositeOperation = 'source-atop'; g.drawImage(c2, 0, 0); g.globalCompositeOperation = 'source-over'; }
  if (holo) return c;
  // švy a výstuhy
  g.lineWidth = Math.max(1, w / 1300); for (let i = 0; i <= r.lat; i++) { const s = i / (r.lat + 0.4); for (const b of OB) { if (!i && b < 0) continue; g.strokeStyle = 'rgba(0,0,0,.17)'; g.beginPath(); g.moveTo(X(s, b), Z(s, 0.03)); g.lineTo(X(s, b), Z(s, 1.02)); g.stroke(); g.strokeStyle = 'rgba(255,255,255,.14)'; g.beginPath(); g.moveTo(X(s, b) + g.lineWidth * 1.5, Z(s, 0.03)); g.lineTo(X(s, b) + g.lineWidth * 1.5, Z(s, 1.02)); g.stroke(); } }
  ob(0, 1, 0.975, 1.03, 'rgba(0,0,0,.16)'); if (spod && r.ds < 0.95) ob(0, 1, r.ds - 0.008, r.ds + 0.004, 'rgba(0,0,0,.28)');
  // nápis na každej polovici krídla, sleduje jeho šíp; zospodu sa číta pri pohľade zo zeme
  if (t) OB.forEach((b) => { const s = 0.43, x = X(s, b), z = Z(s, 0.56), a = b * Math.atan2(Z(0.6, 0.56) - Z(0.26, 0.56), X(0.6, 1) - X(0.26, 1)); g.save(); g.translate(x, z); g.rotate(a); let v = P.hl(0.62) * m * 0.62; g.font = `700 ${v}px Arial, sans-serif`; const sir = 0.58 * w / 2, d = g.measureText(t).width; if (d > sir) v *= sir / d; g.font = `700 ${v}px Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = v * 0.13; g.strokeStyle = svetlost(V) > 0.55 ? 'rgba(20,24,28,.85)' : 'rgba(255,255,255,.9)'; g.strokeText(t, 0, 0); g.fillStyle = V; g.fillText(t, 0, 0); g.restore(); });
  if (st[0] || st[1]) obnosene(g, w, H, X, Z, ob, st, spod); return c;
}
/** farby rogala: pôvodné doplnené o tie, ktoré zvolil hráč */
export const farbyRogala = (r, d = {}) => ({ ...r.far, ...(d.f || {}) });
/** malý obrázok rogala zhora do zoznamu (adresa obrázka) */
export function nahladRogala(r, d = {}, w = 152) { const c = document.createElement('canvas'); kresliPlachtu(c, r, { F: farbyRogala(r, d), k: d.k, v: d.v }, 0, w, 1); return c.toDataURL(); }
export { med };
