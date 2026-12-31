// Tatranské osady pri trati TEŽ a ozubnici: od Štrby a Štrbského Plesa cez Smokovce po Tatranskú Lomnicu a Veľký Slavkov. Hotely, liečebne, vily, skokanské mostíky, lanovky a pozemná lanovka na Hrebienok.
// Tvary sú v tatry.json, vyrába ho tools/tatry-model.py: obrysy © prispievatelia OpenStreetMap, výška odkvapu a hrebeňa každej časti z lasera a farba strechy z leteckej snímky (ÚGKK SR). Os x = východ, z = juh.
// Odhad: rozmiestnenie okien, balkónov, vikierov a komínov, vežičky, farby víl bez mena a stožiare lanoviek (počet, výška). Vzhľad pomenovaných stavieb je podľa fotografií, tie slúžili len na porovnanie.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, textura } from '../stanice/spolocne.js';
import { MEADOW, rng } from '../../nature.js';
import { zasnez } from '../../rocne.js';
import { SVET } from '../../dym.js';
import { Plocha } from './kupalisko.js';
import DATA from './tatry.json';
import MESTO from './ruzomberok-mesto.json'; // väčšie budovy Ružomberka, vyrába ich tools/mesto-stavby.py; k = mestský dom bez drevených balkónov a vikierov

const HN = 0x6b4027, DR = 0x9a6a3e, SIV = 0x8d9498, BI = 0xf1eee6, DV = 16, SIR = 9.6; // atlas má 16 riadkov po jednom poschodí, šírka je 9,6 m (tri okná)
const R = { omiet: 0, omietP: 1, hraz: 2, hrazP: 3, logia: 4, drevo: 5, drevoP: 6, kamen: 7, krytina: 8, plech: 9, strop: 10, sklo: 11, obchod: 12, logia2: 13, biela: 14 };

/** atlas stien a striech; noc = len rozsvietené okná */
const kresli = (noc) => (g, W, H) => {
  const h = H / DV, r = rng(5), f = (c, x, y, w, v) => { g.fillStyle = c; g.fillRect(x, y, w, v); }, K = W / 3; g.fillStyle = noc ? '#000' : '#fff'; g.fillRect(0, 0, W, H);
  const okno = (x, y, w, v, ram = '#f7f5ef', kr = 2) => { if (noc) { f('#ffc878', x + 3, y + 3, w - 6, v - 6); f('#a86f30', x + w / 2 - 2, y + 3, 4, v - 6); return; } f(ram, x - 4, y - 4, w + 8, v + 8); const q = g.createLinearGradient(0, y, 0, y + v); q.addColorStop(0, '#8ba2ae'); q.addColorStop(0.45, '#43535d'); q.addColorStop(1, '#28343c'); g.fillStyle = q; g.fillRect(x, y, w, v); for (let i = 1; i < kr; i++) f(ram, x + w * i / kr - 2, y, 4, v); f(ram, x, y + v * 0.32, w, 3); f('rgba(60,50,40,.35)', x - 5, y + v + 4, w + 10, 4); };
  const zrno = (y, a, n = 900) => { if (noc) return; for (let i = 0; i < n; i++) { const v = r() * 255 | 0; f(`rgba(${v},${v},${v},${a})`, r() * W, y + r() * h, 3, 3); } };
  const rad = (i, fn) => { g.save(); g.beginPath(); g.rect(0, i * h, W, h); g.clip(); g.translate(0, i * h); fn(); g.restore(); };
  rad(R.omiet, () => { zrno(0, 0.05); for (let i = 0; i < 3; i++) okno(K * i + K * 0.34, h * 0.24, K * 0.32, h * 0.5); if (!noc) f('rgba(90,80,70,.16)', 0, h - 4, W, 4); });
  rad(R.omietP, () => zrno(0, 0.05)); rad(R.biela, () => zrno(0, 0.03));
  const tramy = () => { if (noc) return; zrno(0, 0.04); const T = '#6a3d27'; f(T, 0, 0, W, 9); f(T, 0, h - 9, W, 9); f(T, 0, h * 0.78, W, 6); for (let i = 0; i < 3; i++) { for (const e of [0, 0.27, 0.73]) f(T, K * (i + e) - 4, 0, 9, h); g.strokeStyle = T; g.lineWidth = 7; for (const [a, b] of [[0.02, 0.25], [0.98, 0.75]]) { g.beginPath(); g.moveTo(K * (i + a), h * 0.76); g.lineTo(K * (i + b), 6); g.stroke(); } } };
  rad(R.hraz, () => { tramy(); for (let i = 0; i < 3; i++) { if (!noc) f('#fff', K * (i + 0.3), 9, K * 0.4, h * 0.76 - 9); okno(K * i + K * 0.34, h * 0.2, K * 0.32, h * 0.5); } }); rad(R.hrazP, tramy);
  // lodžie: zapustené, svetlé priečky a hnedé zábradlie; druhý druh má drevené zábradlie cez celú šírku
  rad(R.logia, () => { for (let i = 0; i < 3; i++) { if (!noc) { f('#8a857b', K * i + 14, 8, K - 28, h - 16); f('rgba(0,0,0,.28)', K * i + 14, 8, K - 28, 18); } okno(K * i + K * 0.24, h * 0.2, K * 0.52, h * 0.62, '#ece8de', 3); if (!noc) { f('#7c5434', K * i + 14, h * 0.62, K - 28, h * 0.3); for (let k = 1; k < 9; k++) f('rgba(0,0,0,.25)', K * i + 14 + (K - 28) * k / 9, h * 0.62, 3, h * 0.3); f('#efece4', K * i + 14, h * 0.6, K - 28, 5); } } });
  rad(R.logia2, () => { if (!noc) { f('#9d978b', 0, 6, W, h - 12); f('rgba(0,0,0,.3)', 0, 6, W, 16); } for (let i = 0; i < 3; i++) { okno(K * i + K * 0.14, h * 0.18, K * 0.66, h * 0.66, '#e8e3d8', 3); if (!noc) f('#fff', K * i - 5, 0, 12, h); } if (!noc) { f('#a56a35', 0, h * 0.64, W, h * 0.3); for (let k = 0; k < 5; k++) f('rgba(50,25,5,.4)', 0, h * (0.64 + k * 0.06), W, 3); } });
  const dosky = () => { if (noc) return; for (let k = 0; k < 16; k++) { const v = 214 + r() * 41 | 0; f(`rgb(${v},${v - 3},${v - 7})`, 0, k * h / 16, W, h / 16); f('rgba(40,22,8,.5)', 0, k * h / 16, W, 2); } };
  rad(R.drevo, () => { dosky(); for (let i = 0; i < 3; i++) okno(K * i + K * 0.33, h * 0.24, K * 0.34, h * 0.46, '#f3efe4'); }); rad(R.drevoP, dosky);
  rad(R.kamen, () => { if (noc) return; f('#77726a', 0, 0, W, h); for (let y = 0; y < h; y += 22) for (let x = -20; x < W; x += 0) { const w = 26 + r() * 34, v = 128 + r() * 62 | 0; f(`rgb(${v},${v - 4},${v - 11})`, x + (y / 22 % 2) * 9, y + 2, w - 3, 18 + r() * 2); x += w; } });
  rad(R.krytina, () => { if (noc) return; for (let k = 0; k < 14; k++) { for (let x = 0; x < W; x += 18) { const v = 205 + r() * 50 | 0; f(`rgb(${v},${v},${v})`, x, k * h / 14, 17, h / 14); } f('rgba(0,0,0,.34)', 0, k * h / 14, W, 2); } });
  rad(R.plech, () => { if (noc) return; f('#f0f0ee', 0, 0, W, h); for (let x = 0; x < W; x += W / 16) { f('rgba(0,0,0,.24)', x, 0, 4, h); f('#fff', x + 4, 0, 3, h); } });
  rad(R.strop, () => { if (noc) return; f('#e9e8e4', 0, 0, W, h); zrno(0, 0.13, 1500); });
  rad(R.sklo, () => { for (let i = 0; i < 6; i++) okno(K / 2 * i + 5, 10, K / 2 - 10, h - 20, '#8a9196', 1); }); rad(R.obchod, () => { if (!noc) f('#8b6a48', 0, 0, W, h); for (let i = 0; i < 3; i++) okno(K * i + 12, h * 0.22, K - 24, h * 0.66, '#4d3a2a', 2); });
};
let MM = null;
const mat = () => {
  if (MM) return MM; MM = new THREE.MeshStandardMaterial({ map: textura(1024, 2048, kresli(0)), emissiveMap: textura(512, 1024, kresli(1)), emissive: 0xffffff, vertexColors: true, roughness: 0.88 }); zasnez(MM, 'tatry', 0.94, MEADOW);
  const f = MM.onBeforeCompile; MM.onBeforeCompile = (s, r) => { f.call(MM, s, r); s.uniforms.uTatN = SVET.uNight || { value: 0 }; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uTatN;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec2 k=vec2(floor(vMapUv.x*3.0),floor(vSw.y/3.0)); totalEmissiveRadiance*=smoothstep(0.35,0.8,uTatN)*step(0.62,fract(sin(dot(k,vec2(12.99,78.23)))*43758.55))*0.85; }'); }; return MM; // v noci svieti asi tretina okien
};

const VILY = [0xf4e7c8, 0xf6f1e4, 0xefddb4, 0xf3ead6, 0xe9dcc0, 0xf5efe2], BLOKY = [0xf1ede2, 0xeee3c8, 0xe6e2d8, 0xf3e8cf];
/** stavebnica jednej budovy: súradnice u, v v osi domu */
class Dom {
  constructor(P, b, B) { this.P = P; this.b = b; this.c = Math.cos(B.a); this.s = Math.sin(B.a); this.B = B; this.r = rng(Math.abs(Math.round(B.c[0] * 7 + B.c[1] * 13)) + 3); }
  W(u, v, y) { return [this.B.c[0] + u * this.c - v * this.s, y, this.B.c[1] + u * this.s + v * this.c]; }
  zem(u, v) { return this.B.z[0] + this.B.z[1] * u + this.B.z[2] * v; }
  /** pás steny medzi dvomi bodmi; y sa zadáva pri oboch koncoch, riadok atlasu */
  pas(a, d, y0, y1, k, col, u0 = 0, sir = SIR, q0 = 0, q1 = 1) {
    const l = Math.hypot(d[0] - a[0], d[1] - a[1]), n = Math.max(1, Math.round(l / sir * 3)) / 3, V = (q) => 1 - (k + 0.02 + (1 - q) * 0.96) / DV; if (l < 0.05) return;
    this.P.quad(this.W(a[0], a[1], y0), this.W(d[0], d[1], y0), this.W(d[0], d[1], y1), this.W(a[0], a[1], y1), [u0, V(q0)], [u0 + n, V(q0)], [u0 + n, V(q1)], [u0, V(q1)], col);
  }
  /** plocha strechy: body dolu vľavo, dolu vpravo, hore vpravo, hore vľavo */
  sikma(A, C, D, E, k, col) { const l = Math.hypot(C[0] - A[0], C[2] - A[2]) / SIR, m = Math.hypot(D[0] - E[0], D[2] - E[2]) / SIR, o = (l - m) / 2, V = (q) => 1 - (k + 0.03 + (1 - q) * 0.94) / DV; if (m < 0.01) this.P.tri(A, C, D, [0, V(0)], [l, V(0)], [l / 2, V(1)], col); else this.P.quad(A, C, D, E, [0, V(0)], [l, V(0)], [l - o, V(1)], [o, V(1)], col); }
  /** stena po poschodiach: kamenný sokel podľa svahu, prízemie, poschodia; w(y) zúži stenu v štíte */
  stena(a, d, H, st, col, stit) {
    const ga = this.zem(...a), gd = this.zem(...d), so = Math.max(ga, gd) + 0.5, z0 = Math.min(ga, gd) - 1.6, l = Math.hypot(d[0] - a[0], d[1] - a[1]); if (H <= z0) return; if (H < so + 1.2) { this.pas(a, d, z0, H, R.kamen, 0xffffff, 0, SIR); return; }
    if (so - z0 > 4.6) { this.pas(a, d, so - 2, so, st.p, col); this.pas(a, d, z0, so - 2, R.kamen, 0xffffff, 0, SIR, 1 - Math.min(1, (so - 2 - z0) / 5)); } else this.pas(a, d, z0, so, R.kamen, 0xffffff, 0, SIR); const n = Math.max(1, Math.round((H - so) / 3)), h = (H - so) / n, ok = l > 2.3;
    for (let i = 0; i < n; i++) this.pas(a, d, so + i * h, so + (i + 1) * h, ok ? st.r[i === 0 ? 0 : i === n - 1 ? 2 : 1] : st.p, col, (this.r() * 60 | 0) / 3);
    if (stit) { const [vr, m] = stit, hs = vr - H, k = Math.max(1, Math.round(hs / 3)); for (let i = 0; i < k; i++) { const p = i / k, q = (i + 1) / k, B = (e) => [[a[0] + (d[0] - a[0]) * m * e, a[1] + (d[1] - a[1]) * m * e], [d[0] - (d[0] - a[0]) * (1 - m) * e, d[1] - (d[1] - a[1]) * (1 - m) * e]], [A, D] = B(p), [E, F] = B(q), y0 = H + hs * p, y1 = H + hs * q, s = l * (1 - q); // lichobežník poschodia, v ňom okná len ak sú dosť široké
      const rr = i < k - 1 && s > 5 ? st.s : st.sp, V = (e) => 1 - (rr + 0.02 + (1 - e) * 0.96) / DV, L = l / SIR, U = (e) => (e - 0.5) * Math.max(1, Math.round(L * 3)) / 3 + 0.5; const mm = m; this.P.quad(this.W(...A, y0), this.W(...D, y0), this.W(...F, y1), this.W(...E, y1), [U(mm * p), V(0)], [U(1 - (1 - mm) * p), V(0)], [U(1 - (1 - mm) * q), V(1)], [U(mm * q), V(1)], col); } }
  }
  okolo(q, H, st, col, st0 = {}) { const [a, b, c, d] = q, S = [[a, d], [b, d], [b, c], [a, c]]; for (let i = 0; i < 4; i++) this.stena(S[i], S[(i + 1) % 4], Array.isArray(H) ? H[i] : H, st, col, st0[i]); }
  rovna(q, y, k, col) { const [a, b, c, d] = q, V = (e) => 1 - (k + 0.03 + e * 0.94) / DV, n = Math.max(1, Math.round((d - c) / 6)); for (let i = 0; i < n; i++) { const e = c + (d - c) * i / n, f = c + (d - c) * (i + 1) / n; this.P.quad(this.W(a, f, y), this.W(b, f, y), this.W(b, e, y), this.W(a, e, y), [0, V(1)], [(b - a) / SIR, V(1)], [(b - a) / SIR, V(0)], [0, V(0)], col); } }
  kvader(u0, u1, v0, v1, y0, y1, col) { this.b.box(...this.W((u0 + u1) / 2, (v0 + v1) / 2, (y0 + y1) / 2), u1 - u0, y1 - y0, v1 - v0, col, -this.B.a); }
  /** drevený balkón na stene s vonkajšou normálou v smere os ±1 */
  balkon(os, zn, k, s, l, y, col) { const t = 1.25, A = os ? [s - l / 2, s + l / 2, zn > 0 ? k : k - t, zn > 0 ? k + t : k] : [zn > 0 ? k : k - t, zn > 0 ? k + t : k, s - l / 2, s + l / 2], f = zn > 0 ? k + t : k - t; this.kvader(...A, y - 0.14, y, col); if (os) this.kvader(A[0], A[1], f - 0.04, f + 0.04, y + 0.12, y + 1, col); else this.kvader(f - 0.04, f + 0.04, A[2], A[3], y + 0.12, y + 1, col); for (const e of [-1, 1]) { const m = s + e * (l / 2 - 0.05); if (os) this.kvader(m - 0.05, m + 0.05, A[2], A[3], y + 0.12, y + 1, col); else this.kvader(A[0], A[1], m - 0.05, m + 0.05, y + 0.12, y + 1, col); } }
  /** vežička s ihlanovou strechou */
  veza(u, v, w, y, h, st, col, sf) { const y0 = this.zem(u, v); this.okolo([u - w, u + w, v - w, v + w], y, st, col); const e = w + 0.45, S = [[-e, e], [e, e], [e, -e], [-e, -e]], T = this.W(u, v, y + h); for (let i = 0; i < 4; i++) { const a = S[i], d = S[(i + 1) % 4]; this.sikma(this.W(u + a[0], v + a[1], y - 0.25), this.W(u + d[0], v + d[1], y - 0.25), T, T, R.krytina, sf); } this.b.rod(T, [T[0], T[1] + 1.6, T[2]], 0.05, 0x4a4a48, 5); return y0; }
}
const STYL = {
  hraz: { r: [R.omiet, R.omiet, R.hraz], p: R.omietP, s: R.hraz, sp: R.hrazP }, omiet: { r: [R.omiet, R.omiet, R.omiet], p: R.omietP, s: R.omiet, sp: R.omietP }, drevo: { r: [R.drevo, R.drevo, R.drevo], p: R.drevoP, s: R.drevo, sp: R.drevoP },
  logia: { r: [R.obchod, R.logia, R.logia], p: R.omietP, s: R.logia, sp: R.omietP }, logia2: { r: [R.obchod, R.logia2, R.logia2], p: R.omietP, s: R.logia2, sp: R.drevoP }, sklo: { r: [R.sklo, R.sklo, R.sklo], p: R.omietP, s: R.sklo, sp: R.omietP }, sklad: { r: [R.omietP, R.omietP, R.omiet], p: R.omietP, s: R.omietP, sp: R.omietP },
};
function dom(P, b, B) {
  const D = new Dom(P, b, B), r = D.r, sikme = B.r.filter((q) => q[4]).reduce((a, q) => a + (q[1] - q[0]) * (q[3] - q[2]), 0) > B.S * 0.45, vys = Math.max(...B.r.map((q) => q[6])) - B.z[0]; let [t, m] = (B.t || '').split('+');
  if (!t) t = B.S < 45 ? 'drevo' : sikme ? (B.S > 700 ? 'omiet' : r() < 0.62 ? 'hraz' : r() < 0.35 ? 'drevo' : 'omiet') : B.S > 300 && vys > 9 ? 'logia' : B.S < 160 && vys < 5 ? 'sklad' : 'omiet';
  if (!B.t && t !== 'drevo' && !sikme && B.S > 180 && vys > 7 && B.r.some((q) => (q[7] >> 16) > 1.35 * (q[7] & 255))) { t = 'hraz'; m = 'm'; } // zložitá červená strecha liečebných domov: laser vidí rovinu, na snímke je mansarda
  const st = STYL[t], col = B.w ?? (t === 'drevo' ? [0xb98a5a, 0x9c6a42, 0x86563a, 0xc49a66][r() * 4 | 0] : t === 'hraz' ? VILY[r() * VILY.length | 0] : BLOKY[r() * BLOKY.length | 0]), vila = !B.k && (t === 'hraz' || t === 'drevo' || (t === 'omiet' && sikme)); let kom = 0;
  for (const [a, c, d, e, k, lo, hi, far] of B.r) {
    const sf = B.st && m !== undefined ? B.st : k && B.st ? B.st : far, L = c - a, H = e - d, q = [a, c, d, e], zm = D.zem((a + c) / 2, (d + e) / 2), o = Math.min(0.75, Math.min(L, H) * 0.12);
    if (!k) { // rovná strecha; mansarda má posledné poschodie v strmej streche
      if (m && hi - zm > 9 && Math.min(L, H) > 5) { const y = hi - 4.2, i = 1.5, z = 0.5, A = [[a - z, e + z], [c + z, e + z], [c + z, d - z], [a - z, d - z]], I = [[a + i, e - i], [c - i, e - i], [c - i, d + i], [a + i, d + i]]; D.okolo(q, y, st, col); for (let j = 0; j < 4; j++) { const n = (j + 1) % 4; D.sikma(D.W(...A[j], y - 0.2), D.W(...A[n], y - 0.2), D.W(...I[n], hi), D.W(...I[j], hi), R.krytina, sf); } D.rovna([a + i, c - i, d + i, e - i], hi, R.plech, sf); vikiere(D, q, y, 2.6, L >= H, st, col, sf, 1); }
      else { D.okolo(q, hi, st, col); D.rovna(q, hi - 0.03, R.strop, far); const w = 0.28, kr = t === 'logia2' ? 0x9a5f30 : t === 'drevo' ? HN : 0xd8d5cc; if (Math.min(L, H) > 2) { D.kvader(a - 0.12, c + 0.12, d - 0.12, d + w, hi - 0.3, hi + 0.32, kr); D.kvader(a - 0.12, c + 0.12, e - w, e + 0.12, hi - 0.3, hi + 0.32, kr); D.kvader(a - 0.12, a + w, d + w, e - w, hi - 0.3, hi + 0.32, kr); D.kvader(c - w, c + 0.12, d + w, e - w, hi - 0.3, hi + 0.32, kr); } }
    } else if (k === 1 || k === 2) { // sedlo
      const p = k === 1, S = p ? H / 2 : L / 2, sk = (hi - lo) / S, y = lo - o * sk, s0 = p ? (d + e) / 2 : (a + c) / 2, z = o; D.okolo(q, lo, st, col, p ? { 1: [hi, 0.5], 3: [hi, 0.5] } : { 0: [hi, 0.5], 2: [hi, 0.5] });
      const T = p ? (u, v, yy) => D.W(u, v, yy) : (u, v, yy) => D.W(v, u, yy), A = (p ? a : d) - z, C = (p ? c : e) + z, kr = R.krytina, dn = (w, x, yy, xx, ww, yh) => (p ? D.sikma(T(A, w, yy), T(C, w, yy), T(C, ww, yh), T(A, ww, yh), kr, sf) : D.sikma(T(C, w, yy), T(A, w, yy), T(A, ww, yh), T(C, ww, yh), kr, sf));
      dn(s0 + S + o, 0, y, 0, s0, hi); { const w = s0 - S - o; if (p) D.sikma(T(C, w, y), T(A, w, y), T(A, s0, hi), T(C, s0, hi), kr, sf); else D.sikma(T(A, w, y), T(C, w, y), T(C, s0, hi), T(A, s0, hi), kr, sf); }
      for (const [w, g] of [[s0 + S + o, 1], [s0 - S - o, -1]]) for (const u of [A, C]) D.b.rod(T(u, w, y - 0.1), T(u, s0, hi - 0.1), 0.11, HN, 4); // štítové dosky a spodok presahu
      for (const w of [1, -1]) { const g = s0 + w * (S + o), h = s0 + w * S * 0.2; const Q = [T(A, g, y - 0.12), T(C, g, y - 0.12), T(C, h, hi - S * 0.2 * sk - 0.12), T(A, h, hi - S * 0.2 * sk - 0.12)]; if ((w > 0) === p) Q.reverse(); D.b.quad(...Q, 0x7d6046); }
      const dl = p ? L : H; if (vila && hi - lo > 2.2 && dl > 9) vikiere(D, q, lo, Math.min(2, (hi - lo) * 0.55), p, st, col, sf, 0, sk); if (vila && lo - zm > 4 && S > 2.6) for (const g of [1, -1]) if (r() < 0.8) for (let y1 = zm + 3.6; y1 < lo + (hi - lo) * 0.25; y1 += 3) D.balkon(p ? 0 : 1, g, g > 0 ? (p ? c : e) : p ? a : d, s0, Math.min(2 * S - 1.4, 5.5), y1, t === 'drevo' ? HN : DR);
      if (kom < 2 && dl > 6) { kom++; const u = (p ? a : d) + dl * (0.25 + r() * 0.45), g = s0 + S * 0.25, X = p ? [u, g] : [g, u]; D.kvader(X[0] - 0.35, X[0] + 0.35, X[1] - 0.35, X[1] + 0.35, hi - S * 0.3 * sk - 0.4, hi + 0.9, 0x9a5a44); }
    } else if (k === 3) { // valba
      const S = Math.min(L, H) / 2, sk = (hi - lo) / S, y = lo - o * sk, p = L >= H, u0 = (a + c) / 2, v0 = (d + e) / 2, h = Math.abs(L - H) / 2, E = p ? [[u0 - h, v0], [u0 + h, v0]] : [[u0, v0 + h], [u0, v0 - h]], A = [[a - o, e + o], [c + o, e + o], [c + o, d - o], [a - o, d - o]]; D.okolo(q, lo, st, col); const w = (g) => D.W(...g, hi), z = (i) => D.W(...A[i % 4], y), T = p ? [[E[1], E[0]], [E[1], E[1]], [E[0], E[1]], [E[0], E[0]]] : [[E[0], E[0]], [E[1], E[0]], [E[1], E[1]], [E[0], E[1]]];
      for (let i = 0; i < 4; i++) D.sikma(z(i), z(i + 1), w(T[i][0]), w(T[i][1]), R.krytina, sf); b.quad(z(3), z(2), z(1), z(0), 0x7d6046); if (vila && hi - lo > 2.2 && Math.max(L, H) > 10) vikiere(D, q, lo, Math.min(2, (hi - lo) * 0.5), p, st, col, sf, 0, sk);
    } else { // pult
      const v = k === 4, F = (u, w) => lo + (hi - lo) * (v ? (w - d) / H : (u - a) / L), S = [[a, e], [c, e], [c, d], [a, d]], y = S.map((g) => F(...g)), z = 0.4, A = [[a - z, e + z], [c + z, e + z], [c + z, d - z], [a - z, d - z]].map((g) => D.W(...g, F(...g)));
      const mn = Math.min(lo, hi); for (let i = 0; i < 4; i++) { const n = (i + 1) % 4; if (Math.abs(y[i] - y[n]) < 0.01) D.stena(S[i], S[n], y[i], st, col); else { D.stena(S[i], S[n], mn, st, col); const I = [D.W(...S[i], mn), D.W(...S[n], mn), D.W(...S[n], y[n]), D.W(...S[i], y[i])], V = (g) => 1 - (st.sp + 0.03 + (1 - g) * 0.94) / DV, l = Math.hypot(S[n][0] - S[i][0], S[n][1] - S[i][1]) / SIR; P.quad(...I, [0, V(0)], [l, V(0)], [l, V(y[n] > mn + 0.01 ? 1 : 0)], [0, V(y[i] > mn + 0.01 ? 1 : 0)], col); } }
      D.P.quad(...A, [0, 1 - (R.plech + 0.96) / DV], [L / SIR, 1 - (R.plech + 0.96) / DV], [L / SIR, 1 - (R.plech + 0.04) / DV], [0, 1 - (R.plech + 0.04) / DV], sf); b.quad(...A.map((g) => [g[0], g[1] - 0.15, g[2]]).reverse(), 0x7d6046);
    }
  }
  for (const [u, v, w, y, h] of B.v || []) D.veza(u, v, w, y, h, STYL.hraz, col, B.st || 0x4a4644);
}
/** vikiere na oboch dlhých stranách; mans = v strmej mansarde */
function vikiere(D, [a, c, d, e], lo, h, p, st, col, sf, mans, sk = 1) {
  const A = p ? a : d, L = p ? c - a : e - d, S = (p ? e - d : c - a) / 2, s0 = p ? (d + e) / 2 : (a + c) / 2, n = Math.max(1, Math.min(9, Math.floor(L / (mans ? 5 : 6.5)))), w = 1.05, X = (u, v, y) => (p ? D.W(u, v, y) : D.W(v, u, y));
  for (const g of [1, -1]) for (let i = 0; i < n; i++) {
    const u = A + L * (i + 0.5) / n, f = s0 + g * (S - (mans ? 0.25 : 0.7)), y0 = lo + (mans ? 0.1 : 0.7 * sk - 0.1), y1 = y0 + h * 0.62, y2 = y0 + h, z = s0 + g * (S - (mans ? 1.6 : Math.min(S, 0.7 + h / sk))), F = f + g * 0.25, zr = (g > 0) === p, Q = (l, k) => (zr ? l : l.map((_, j) => l[[1, 0, 3, 2][j]]));
    const uk = (x) => x, V = (q) => 1 - (st.r[2] + 0.02 + (1 - q) * 0.96) / DV, O = Q([[u - w, y0], [u + w, y0], [u + w, y1], [u - w, y1]].map(uk)); D.P.quad(...O.map(([x, y]) => X(x, f, y)), [0.27, V(0.05)], [0.4, V(0.05)], [0.4, V(0.82)], [0.27, V(0.82)].map(uk), col); { const T = [[u - w, y1], [u + w, y1], [u, y2]], TT = zr ? T : [T[1], T[0], T[2]], v = V(0.9); D.P.tri(...TT.map(([x, y]) => X(x, f, y)), [0.02, v], [0.03, v], [0.025, v], col); }
    for (const s of [1, -1]) { const B = [X(u + s * (w + 0.2), F, y1 - 0.12), X(u + s * (w + 0.2), z, y1 - 0.12), X(u, z, y2), X(u, F, y2)], C = [X(u + s * w, f, y0), X(u + s * w, z, y0), X(u + s * w, z, y1), X(u + s * w, f, y1)]; const ot = (s > 0) === ((g > 0) === p); D.sikma(...(ot ? B : [B[1], B[0], B[3], B[2]]), R.krytina, sf); const K = ot ? C : [C[1], C[0], C[3], C[2]], v0 = 1 - (R.omietP + 0.9) / DV, v1 = 1 - (R.omietP + 0.1) / DV; D.P.quad(...K, [0, v0], [0.2, v0], [0.2, v1], [0, v1], col); }
  }
}

/** skokanský mostík: nájazd na podperách, bočnice, kabína hore a dopad so zelenou hmotou */
function mostik(b, [meno, w, B]) {
  const n = B.length, sm = B.map((p, i) => { const a = B[Math.max(0, i - 1)], d = B[Math.min(n - 1, i + 1)], l = Math.hypot(d[0] - a[0], d[1] - a[1]) || 1; return [-(d[1] - a[1]) / l, (d[0] - a[0]) / l]; }), velky = meno === 'veľký', T = (i, e, h) => [B[i][0] + sm[i][0] * e, B[i][2] + h, B[i][1] + sm[i][1] * e], z = B.map((p) => Math.min(p[3], p[2] - 0.5)), h = w / 2, BET = 0xb7b3a9;
  for (let i = 0; i < n - 1; i++) { b.quad(T(i, h, 0), T(i + 1, h, 0), T(i + 1, -h, 0), T(i, -h, 0), velky ? 0xb9c4c2 : 0x6fae78); b.quad(T(i, -h, -1.1), T(i + 1, -h, -1.1), T(i + 1, h, -1.1), T(i, h, -1.1), BET); for (const e of [h, -h]) { const Q = [T(i, e, -1.1), T(i + 1, e, -1.1), T(i + 1, e, 0.9), T(i, e, 0.9)]; b.quad(...Q, velky ? BET : 0x3f8a56); b.quad(...Q.reverse(), velky ? BET : 0x3f8a56); } }
  for (let i = 0; i < n - 1; i += 3) { const y = z[i]; if (B[i][2] - y > 3) { const a = Math.atan2(sm[i][0], sm[i][1]); b.box(B[i][0], (B[i][2] + y) / 2 - 1.5, B[i][1], velky ? 3 : 1.4, B[i][2] - y + 1.8, w * 0.8, BET, a); } }
  { const p = B[0], a = Math.atan2(sm[0][0], sm[0][1]); if (velky) { b.box(p[0] - 3, (p[2] + z[0]) / 2 - 1, p[1], 7, p[2] - z[0] + 5, 8, 0xe4e1d8, a); b.box(p[0] - 3, p[2] + 2.2, p[1], 9, 3.4, 9.5, 0xf0eee6, a); b.box(p[0] - 3, p[2] + 2.4, p[1], 9.1, 1.3, 9.6, 0x3c4a54, a); } else { b.box(p[0] - 1.5, p[2] + 1.2, p[1], 6, 0.3, 5, 0x9aa0a2, a); for (const e of [-2.3, 2.3]) b.box(p[0] - 1.5, p[2] + 1.9, p[1] + e, 6, 1.1, 0.12, 0xc0452f, a); } }
}
/** lanovka: stožiare, laná, sedačky alebo unášače, dolná a horná stanica */
function lanovka(b, [druh, B, ko = [1, 1]]) {
  const vlek = druh === 'platter', kab = druh === 'gondola', H = vlek ? 7 : 10, n = B.length, a = Math.atan2(B[n - 1][1] - B[0][1], B[n - 1][0] - B[0][0]), nx = -Math.sin(a), nz = Math.cos(a), w = vlek ? 1.1 : 2.6, X = (i, e, h) => [B[i][0] + nx * e, B[i][2] + h, B[i][1] + nz * e], v = (i) => (i === 0 || i === n - 1 ? 4.4 : H);
  for (let i = 1; i < n - 1; i++) { b.rod(X(i, 0, -1), X(i, 0, H + 0.4), vlek ? 0.16 : 0.32, SIV, 7); b.rod(X(i, -w, H), X(i, w, H), 0.14, SIV, 5); }
  for (let i = 0; i < n - 1; i++) for (const e of [-w, w]) { const p = X(i, e, v(i)), q = X(i + 1, e, v(i + 1)), l = Math.hypot(q[0] - p[0], q[2] - p[2]), T = (k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k - 4 * k * (1 - k) * l * 0.018, p[2] + (q[2] - p[2]) * k]; for (let k = 0; k < 4; k++) b.rod(T(k / 4), T((k + 1) / 4), 0.035, 0x2c2f31, 3); for (let s = 9; s < l; s += vlek ? 14 : kab ? 42 : 18) { const g = T(s / l); if (vlek) b.rod(g, [g[0], g[1] - 3.4, g[2]], 0.03, 0x3a3d3f, 3).box(g[0], g[1] - 3.5, g[2], 0.35, 0.05, 0.35, 0xc0392b); else if (kab) b.rod(g, [g[0], g[1] - 1.9, g[2]], 0.05, 0x3a3d3f, 4).box(g[0], g[1] - 3, g[2], 1.9, 2.1, 1.7, 0xc8342c, -a).box(g[0], g[1] - 2.7, g[2], 1.94, 1, 1.74, 0x2c3a44, -a); else b.rod(g, [g[0], g[1] - 2.6, g[2]], 0.04, 0x3a3d3f, 4).box(g[0], g[1] - 2.7, g[2], 0.55, 0.09, 1.9, 0x2f3a44, -a).box(g[0] - Math.cos(a) * 0.25, g[1] - 2.35, g[2] - Math.sin(a) * 0.25, 0.08, 0.7, 1.9, 0x2f3a44, -a); } }
  for (const i of [0, n - 1]) { const p = B[i]; if (!ko[i ? 1 : 0]) continue; if (vlek) { b.rod(X(i, 0, -0.5), X(i, 0, 4.6), 0.22, SIV, 6); continue; } b.box(p[0], p[2] + 4.7, p[1], 9, 1.5, 4.6, 0xc9ccce, -a); b.box(p[0], p[2] + 1.6, p[1], 1.2, 4.8, 1.2, SIV, -a); }
}
/** pozemná lanovka na Hrebienok: betónový pás, podvaly, dve koľajnice; lano medzi nimi */
function pozemna(b, B) {
  for (let i = 0; i < B.length - 1; i++) { const p = B[i], q = B[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / l, nz = (q[0] - p[0]) / l, P = (o, e, h) => [o[0] + nx * e, o[2] + h, o[1] + nz * e]; b.quad(P(p, 1.6, 0.35), P(q, 1.6, 0.35), P(q, -1.6, 0.35), P(p, -1.6, 0.35), 0x8f8b82); for (const e of [1, -1]) { const Q = [P(p, 1.6 * e, -1), P(q, 1.6 * e, -1), P(q, 1.6 * e, 0.35), P(p, 1.6 * e, 0.35)]; b.quad(...(e > 0 ? Q : Q.reverse()), 0x827e76); b.rod(P(p, 0.5 * e, 0.45), P(q, 0.5 * e, 0.45), 0.05, 0x6c625a, 4); } b.rod(P(p, 0, 0.42), P(q, 0, 0.42), 0.025, 0x33302c, 3); for (let s = 0; s < l; s += 1.6) { const k = s / l; b.box(p[0] + (q[0] - p[0]) * k, p[2] + (q[2] - p[2]) * k + 0.37, p[1] + (q[1] - p[1]) * k, 0.24, 0.1, 2, 0x5b4a3c, -Math.atan2(q[1] - p[1], q[0] - p[0])); } }
}

/** žulový balvan: päťboký, 15 trojuholníkov, spodok je v zemi; h = náhoda z polohy */
function balvan(b, x, y, z, r, h) {
  const n = (k) => ((h >>> k) % 16) / 16, c = [0x7f7e77, 0x8c8a82, 0x72726b, 0x96938a][h & 3], ts = [0x5f5f59, 0x68675f, 0x55554f, 0x6f6d65][h & 3], a = n(3) * 6.28, w = r * (0.85 + n(5) * 0.4), K = [], H = []; for (let i = 0; i < 5; i++) { const q = a + i * 1.2566, e = 0.78 + n(i * 3) * 0.34; K.push([x + Math.cos(q) * r * e * 1.12, y - r * 0.25, z + Math.sin(q) * w * e * 1.12]); H.push([x + Math.cos(q + 0.25) * r * e * 0.68, y + r * (0.42 + n(i * 2 + 7) * 0.3), z + Math.sin(q + 0.25) * w * e * 0.68]); }
  const T = [x, y + r * (0.62 + n(9) * 0.2), z]; for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; b.tri(K[j], K[i], H[i], ts); b.tri(K[j], H[i], H[j], n(i + 4) > 0.5 ? c : ts); b.tri(H[j], H[i], T, c); }
}
const VYS = { 0: 15, 5: 15, 6: 13, 7: 16.5, 12: 16.5, 21: 8 }; // výšky modelov stromov
const ZN = (s, i) => { const k = (j) => { const c = s.charCodeAt(j); return c - 35 - (c > 92 ? 1 : 0); }; return k(i) * 91 + k(i + 1); }, DRUH = [0, 5, 6, 7, 12, 21]; // stromy sú zabalené po 6 znakoch, vyrába ich zabal() v tatry-model.py
// jedna skupina domov = štvorec so stranou S metrov, kreslí sa naraz
const osady = (o, S = 400) => Object.values(o).flatMap((D) => {
  const u = D.p[0] * Math.PI / 180, kx = 111412.88 * Math.cos(u) - 93.5 * Math.cos(3 * u), sk = new Map(), P = (x, z) => [Math.round((D.p[1] + x / kx) * 1e7), Math.round((D.p[0] - z / 111200) * 1e7)], do_ = (c, k, v) => { const i = Math.floor(c[0] / S) + ',' + Math.floor(c[1] / S); if (!sk.has(i)) sk.set(i, { x: (Math.floor(c[0] / S) + 0.5) * S, z: (Math.floor(c[1] / S) + 0.5) * S, dom: [], ine: [], str: [], park: [], sk: [], kor: [], prud: [], bal: [] }); sk.get(i)[k].push(v); };
  for (const b of D.b) do_(b.c, 'dom', b); for (const m of D.mostiky || []) do_(m[2][0], 'ine', (b) => mostik(b, m)); for (const l of D.lanovky || []) do_(l[1][0], 'ine', (b) => lanovka(b, l)); if (D.pozemna) do_(D.pozemna[0], 'ine', (b) => pozemna(b, D.pozemna));
  for (let i = 0; i < D.t.length; i += 6) { const x = ZN(D.t, i) - 4000, z = ZN(D.t, i + 2) - 4000, h = ZN(D.t, i + 4); do_([x, z], 'str', [x, z, (h / 6 | 0) * 5, DRUH[h % 6]]); } for (const p of D.park) do_(p[0], 'park', p); for (const p of D.skry || []) do_(p, 'sk', p);
  for (const p of D.kor || []) do_(p[0], 'kor', p); for (const p of D.prud || []) do_(p[0], 'prud', p); for (let i = 0, B = D.bal || ''; i < B.length; i += 6) { const q = [ZN(B, i) - 4000, ZN(B, i + 2) - 4000, ZN(B, i + 4) / 10]; do_(q, 'bal', q); }
  return [...sk].map(([k, G]) => ({
    nazov: `${D.n} ${k}`, druh: 'osada', p: P(G.x, G.z), os: [1, 0], podlazia: 3, nm: D.nm, dominanta: 1600, casti: [], stred: [0, 0], obrys: [[-S / 2, -S / 2], [S / 2, -S / 2], [S / 2, S / 2], [-S / 2, S / 2]],
    skryte: [...G.dom.flatMap((b) => b.s), ...G.sk].map(([x, z]) => [x - G.x, z - G.z]),
    okolie: () => ({ vysadba: G.str.map(([x, z, h, t]) => ({ p: P(x, z), t, s: Math.max(0.3, Math.min(1.7, h / 10 / VYS[t])) })), parkoviska: G.park.map((q) => ({ povrch: 'asfalt', auta: 60, p: [...q, q[0]].map((c) => P(...c)) })),
      povrchy: [...G.kor.map((q) => ({ p: [...q, q[0]].map((c) => P(...c)), farba: '#a3a197', maska: '#000000', kamen: 1 })), ...G.prud.map((q) => ({ p: q.map((c) => P(...c)), w: 1.7, farba: '#3d5a5c', maska: '#00ff00' }))], // kamenisté koryto a voda v ňom
      doplnok: G.bal.length ? (b, { ox, oz, Y, NIE, xy }) => { for (const [x, z, r] of G.bal) { const h = Math.imul(x * 73 + z * 9176 | 0, 2654435761) >>> 0, [X, Z] = xy(P(x + (h >>> 8 & 7) / 8 - 0.5, z + (h >>> 12 & 7) / 8 - 0.5)), y = Y(X, Z); if (y !== NIE) balvan(b, X - ox, y, Z - oz, r, h); } } : null }),
    postav() { const g = new THREE.Group(), b = new Builder(), o = new Mur(1.6), t = new Mur(0.62), Pl = new Plocha(), I = new THREE.Group(); for (const B of G.dom) dom(Pl, b, B); for (const f of G.ine) f(b); if (Pl.p.length) I.add(Pl.siet(mat())); g.add(I); const e = new Builder(); e.p = b.p; e.n = b.n; e.c = b.c; if (e.empty) e.box(G.x, -3, G.z, 0.1, 0.1, 0.1, SIV); for (let i = 0; i < e.p.length; i += 3) { e.p[i] -= G.x; e.p[i + 2] -= G.z; } I.position.set(-G.x, 0, -G.z); o.kvader(0, 0.01, 0, 0.01, -3, -2.99); t.kvader(0, 0.01, 0, 0.01, -3, -2.99); return { G: g, b: e, o, t, svetla: [] }; },
  }));
});
export const TATRY_STAVBY = osady(DATA), MESTO_STAVBY = osady(MESTO, 800);
