// Cestné mosty: cesta pred mostom, na ňom a za ním má jeden plynulý výškový profil, terén sa mu prispôsobí (násyp, podjazd).
// Úseky mosta z mapy sa najprv spoja do jedného celku, aj cez hranicu mapových dlaždíc.
import { strop } from './tunel.js';
import { podpery as skutocne, TVARY } from './mosty-podpery.js';
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { ROADS, sirka } from './paint.js';
import { MEADOW } from './nature.js';
import { zasnez } from './rocne.js';
import { znamy, naZnamom, oblukVyska, oblukSklon } from './mosty-zname.js';
import { usekPB, konceP, zabradliePB, vyskaPB, estakada, podperyPB, kresliPB, skloPB } from './most-pbystrica.js';

const APP = 90, Z = 14, FARBA = { motorway: '#5a5b5e', trunk: '#5c5d60', primary: '#5e5f61', secondary: '#626263', tertiary: '#666665', minor: '#6d6c69', service: '#787570', track: '#84745a', path: '#93876e' };
const BET = 0xb9b5aa, BE2 = 0x9d998e, BE3 = 0x86827a, OCEL = 0x7f8a8c, ZVOD = 0xa9b0b3, sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const MAT = new Map();
/** farby ciest v mape OSM: v map editore sa cez ne mostovka prelne rovnako ako terén, aby most nemal inú farbu než cesta */
const OSMF = { motorway: '#e892a2', trunk: '#f9b29c', primary: '#fcd6a4', secondary: '#f7fabf' }, KRY = { value: 0 };
export const krytieMosta = (k) => { KRY.value = k; };
function podMapou(m, f) { const o = m.onBeforeCompile, k = m.customProgramCacheKey(), c = { value: new THREE.Color(f) }; m.customProgramCacheKey = () => k + '-osm'; m.onBeforeCompile = (s, r) => { o.call(m, s, r); s.uniforms.uKry = KRY; s.uniforms.uKryF = c; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uKry; uniform vec3 uKryF;').replace('#include <alphatest_fragment>', 'diffuseColor.rgb=mix(diffuseColor.rgb,uKryF,uKry);\n#include <alphatest_fragment>'); }; return m; }
/** povrch cesty na moste: rovnaké farby a čiary ako cesta na teréne */
function vozovka(c) {
  if (MAT.has(c)) return MAT.get(c); const w = ROADS[c], W = w + 2 * kraj(c), k = 512 / W, H = 512, P = w > 9 ? 18 : 9, q = document.createElement('canvas'); q.width = 512; q.height = H; const g = q.getContext('2d'), col = FARBA[c] || '#6d6c69';
  g.fillStyle = col; g.fillRect(0, 0, 512, H); if (w >= 6.5) { g.fillStyle = '#c9c8c0'; for (const s of [-1, 1]) g.fillRect(256 + s * (w / 2 - 0.35) * k - 0.1 * k, 0, 0.2 * k, H); g.fillStyle = '#d8d7cf'; g.fillRect(256 - 0.08 * k, 0, 0.16 * k, H * (w > 9 ? 6 / 18 : 3 / 9)); }
  const r = g.getImageData(0, 0, 512, H); for (let i = 0; i < r.data.length; i += 4) { const n = (Math.random() - 0.5) * 11; for (let j = 0; j < 3; j++) r.data[i + j] += n; } g.putImageData(r, 0, 0);
  const t = new THREE.CanvasTexture(q); t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; const m = podMapou(zasnez(new THREE.MeshLambertMaterial({ map: t }), 'mostovka', 0.4, MEADOW), OSMF[c] || '#ffffff'); m.userData.P = P; MAT.set(c, m); return m;
}
/** spevnený okraj medzi vozovkou a rímsou */
const kraj = (c) => (ROADS[c] >= 6.5 ? 0.9 : ROADS[c] >= 4 ? 0.45 : 0.15);

/** mosty, ktoré majú v mape opačné poradie nad sebou, než namerali laserom: [dĺžka, šírka, správna vrstva] */
const VRSTVY = [[18.727183, 49.228009, 0]]; // Žilina: zjazd ide popod hlavnú vetvu, nie ponad ňu
/** výšky vozovky namerané laserom na mostoch, kde sa z terénu na brehoch nedajú odhadnúť: [dĺžka, šírka, m n. m., okruh do strany] */
const VYSKY = [[17.07473, 48.1385, 153.5, 18], [17.07507, 48.1410, 157, 18], [17.0757, 48.1446, 156, 20], [17.0760, 48.1465, 155, 20]]; // Bratislava, most Lafranconi: oba pásy sú v jednej výške
const REZ = 90; // pokiaľ siaha zárez cesty popod most
export class Mosty {
  constructor(land) { this.land = land; this.c = new Map(); this.zm = 0; this.reg = new Map(); this.rn = 0; this.cak = new Set(); }
  reset() { this.c.clear(); this.reg.clear(); this.rn = 0; this.zm++; }

  /** dlaždice pre štvorec doplnené tak, aby bol každý most, ktorý doň zasahuje (aj most, na ktorý sa pripája), celý; null = ešte sa načítavajú */
  * dlazdice(need, x0, z0, x1, z1) {
    const T = this.land.t, S = new Map(need.map(([a]) => [a.x + '/' + a.y, a])); for (let kolo = 0; kolo < 6; kolo++) {
      const o = yield* this.zPo([...S.values()]), H = o.filter((M) => M.x1 > x0 && M.x0 < x1 && M.z1 > z0 && M.z0 < z1), n = S.size; let cakaj = false;
      for (const M of H) for (const q of o) if (!H.includes(q) && H.length < 80 && (M.La < 1 || M.Lb < 1 || q.La < 1 || q.Lb < 1) && [M.B[0], M.B[M.B.length - 1]].some((p) => this.vOb(q, p)) && [q, M].some((a) => [a.B[0], a.B[a.B.length - 1]].some((p) => this.vzd((a === q ? M : q).B, p) < 1.5))) H.push(q);
      for (const M of H) { if (M.cely) continue; for (const [i, j] of this.kryje(M)) { const k = i + '/' + j; if (S.has(k)) continue; const a = T.vec(Z, i, j), b = T.dem(Z, i, j); if (!a.ok || !b.ok) cakaj = true; S.set(k, a); } }
      if (cakaj) return null; if (S.size === n) break; }
    return [...S.values()];
  }
  kryje(M) { const T = this.land.t, o = [], a = T.ty(M.z0, Z), b = T.ty(M.z1, Z); for (let i = Math.floor(T.tx(M.x0, Z)); i <= Math.floor(T.tx(M.x1, Z)); i++) for (let j = Math.floor(Math.min(a, b)); j <= Math.floor(Math.max(a, b)); j++) o.push([i, j]); return o; }
  vOb(q, p) { return p[0] > q.x0 && p[0] < q.x1 && p[1] > q.z0 && p[1] < q.z1; }
  vzd(V, p) { let m = 1e9; for (let i = 1; i < V.length; i++) { const a = V[i - 1], b = V[i], dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))); m = Math.min(m, Math.hypot(a[0] + dx * k - p[0], a[1] + dz * k - p[1])); } return m; }
  ramec(l) { if (!l.bb) { const b = l.bb = [1e9, -1e9, 1e9, -1e9]; for (const p of l.P) { b[0] = Math.min(b[0], p[0]); b[1] = Math.max(b[1], p[0]); b[2] = Math.min(b[2], p[1]); b[3] = Math.max(b[3], p[1]); } } return l.bb; }
  /** poloha bodu r po čiare P v metroch od jej začiatku; bod ďalej než tol od čiary = -1 */
  poloha(P, r, tol = 1.5) { let s = 0, m = tol, o = -1; for (let i = 1; i < P.length; i++) { const p = P[i - 1], q = P[i], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1e-9, t = Math.max(0, Math.min(1, ((r[0] - p[0]) * dx + (r[1] - p[1]) * dz) / (l * l))), d = Math.hypot(p[0] + dx * t - r[0], p[1] + dz * t - r[1]); if (d < m) { m = d; o = s + t * l; } s += l; } return o; }
  /** polohy všetkých bodov čiary naraz; bod s rovnakými súradnicami (koniec uzavretej cesty) má polohu prvého z nich */
  polohy(l) { if (l.S) return l.S; const P = l.P, S = l.S = [], uz = new Map(); let s = 0; for (let i = 0; i < P.length; i++) { const p = P[i], k = p[0] + ',' + p[1]; if (i) s += Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) || 1e-9; if (!uz.has(k)) uz.set(k, s); S.push(uz.get(k)); } return S; }
  /** cesty dosiahnuteľné po cestách zo začiatočných čiar Z do max metrov: [{ P, D = vzdialenosť po ceste v každom bode, w }]; zac(l) = polohy na začiatočnej čiare, od ktorých sa meria; cas = { dost(), znova() } na rozloženie do snímok */
  * siet(L, Z, zac, max, tol, cas) {
    const o = [], uz = new Set(), F = Z.map((l) => ({ l, d: 0, z: null })); while (F.length && o.length < 24) {
      if (cas.dost()) { yield; cas.znova(); }
      let k = 0; for (let i = 1; i < F.length; i++) if (F[i].d < F[k].d) k = i; const { l, z, d } = F.splice(k, 1)[0]; if (uz.has(l)) continue; uz.add(l); const P = l.P, A = z ? [this.poloha(P, z)].filter((s) => s >= 0) : zac(l), od = (s) => { let m = 1e9; if (s >= 0) for (const a of A) { const e = Math.abs(a - s); if (e < m) m = e; } return d + m; }, D = this.polohy(l).map(od); if (!z && P.length < 2) continue; o.push({ P, D, w: ROADS[l.c] });
      const v = (p) => od(this.poloha(P, p, z ? 1.5 : tol)), b = this.ramec(l);
      for (const q of L) { if (q.m || uz.has(q) || ROADS[q.c] < 2.5) continue; const c = this.ramec(q); if (c[0] > b[1] + 1.3 || c[1] < b[0] - 1.3 || c[2] > b[3] + 1.3 || c[3] < b[2] - 1.3) continue; let n = null; for (const [A, B] of [[q.P, P], [P, q.P]]) for (const p of [A[0], A[A.length - 1]]) if (this.vzd(B, p) < 1.2) { const e = v(p); if (e < max && (!n || e < n.d)) n = { l: q, d: e, z: p }; } if (n) F.push(n); } }
    return o;
  }
  /** [vzdialenosť bodu od osi, vzdialenosť po ceste od začiatku siete] */
  naCiare(r, x, z) {
    const { P, D } = r; let m = 1e9, g = 1e9; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / l2)), d = Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z); if (d < m) { const l = Math.sqrt(l2); m = d; g = Math.min(D[i - 1] + k * l, D[i] + (1 - k) * l); } } return [m, g];
  }
  /** kam najvyššie smie siahať násyp nájazdu: cesta, ktorá ide vedľa neho, ostáva na teréne a násyp pri nej je strmší (oporný múr) */
  strop(M, x, z, h) { let m = 1e9; for (const r of M.ved || []) { const b = r.b || (r.b = this.ramec({ P: r.P })); if (x < b[0] - 16 || x > b[1] + 16 || z < b[2] - 16 || z > b[3] + 16) continue; const [d, g] = this.naCiare(r, x, z); m = Math.min(m, Math.max(0, d - r.w / 2 - 1.2) * 1.6 + Math.max(0, 40 - g) * 0.2); } return h + m; }

  /** mosty v okolí mosta M: k tým z jeho dlaždíc aj hotové mosty načítané neskôr, aby reťaz mostov našla pokračovanie pri každom poradí načítania */
  susedia(M) {
    if (M.suR === this.rn && M.suZ === M.sus) return M.su; const S = (M.sus || []).filter((q) => q.cely || q === M || !q.kr), uz = new Set(S); const vlast = S.filter((q) => q.cely && q.w >= 4); for (const l of this.reg.values()) for (const q of l) if (!uz.has(q) && q.x1 > M.x0 - 60 && q.x0 < M.x1 + 60 && q.z1 > M.z0 - 60 && q.z0 < M.z1 + 60) { uz.add(q); if (q.w >= 4 && vlast.some((k) => this.tenIsty(k, q))) continue; S.push(q); }
    for (const q of M.sus || []) if (!uz.has(q) && !S.some((s) => s.c === q.c && [q.B[0], q.B[q.B.length - 1]].some((p) => this.vOb(s, p) && this.vzd(s.B, p) < 1.5))) S.push(q); /* kus mosta, ktorého celok ešte nie je hotový */
    M.suR = this.rn; M.suZ = M.sus; return (M.su = S);
  }

  /** ten istý most rozdelený v rozvetvení inak (z iných dlaždíc): idú po sebe aspoň 20 metrov. Platí len delenie z vlastných dlaždíc, inak by vetva brala výšku od kusa, ktorý sa nekreslí */
  tenIsty(k, q) { if (k === q || k.c !== q.c || q.x1 < k.x0 || q.x0 > k.x1 || q.z1 < k.z0 || q.z0 > k.z1) return false; let d = 0; for (let i = 1; i < q.V.length; i++) { const a = q.V[i - 1], b = q.V[i]; if (a[2] < -0.01 || b[2] > q.L + 0.01) continue; if (this.vOb(k, a) && this.vzd(k.B, a) < 0.3 && this.vzd(k.B, b) < 0.3) d += b[2] - a[2]; if (d > 20) return true; } return false; }

  /** celý most je len jeden pre všetky štvorce: rovnaké body aj výšky, preto na hraniciach štvorcov nadväzuje */
  jeden(M) {
    const [a, b] = M.kr, x = Math.round(a[0] / 6), z = Math.round(a[1] / 6); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const q of this.reg.get(M.c + ',' + (x + i) + ',' + (z + j)) || []) if (Math.hypot(q.kr[0][0] - a[0], q.kr[0][1] - a[1]) < 3 && Math.hypot(q.kr[1][0] - b[0], q.kr[1][1] - b[1]) < 3 && Math.abs(q.L00 - M.L) < 6) return q;
    const k = M.c + ',' + x + ',' + z; if (!this.reg.has(k)) this.reg.set(k, []); this.reg.get(k).push(M); M.L00 = M.L; M.cely = true; this.rn++; return M;
  }

  /** ktorý z dvoch mostov s križovatkou v rovnakej výške určuje výšku: známy, inak dlhší */
  hlavny(a, b) { const d = (a.zn ? 1e6 : 0) + (a.L00 || a.L) - (b.zn ? 1e6 : 0) - (b.L00 || b.L); return Math.abs(d) > 0.5 ? d > 0 : (a.B[0][0] - b.B[0][0] || a.B[0][1] - b.B[0][1]) > 0; }
  /** mosty, ktoré most M križuje: [{ k, s = vzdialenosť na M, x, z, r }]; r = 0 prechádza ponad ne (vrstva v mape je nižšia), 1 a 2 = križovatka priamo na moste, výšku určuje k alebo M */
  kriziky(M) {
    if (M.krR === this.rn && M.krS === M.sus) return M.krZ; const o = []; if (M.w >= 4) for (const k of this.susedia(M)) {
      if (k === M || k.w < 4 || (k.ly || 0) > (M.ly || 0) || k.x0 > M.x1 || k.x1 < M.x0 || k.z0 > M.z1 || k.z1 < M.z0) continue; const kon = [...k.kr || [], ...M.kr || []];
      for (let i = 1; i < M.B.length; i++) { const p = M.B[i - 1], q = M.B[i]; if (Math.max(p[0], q[0]) < k.x0 || Math.min(p[0], q[0]) > k.x1 || Math.max(p[1], q[1]) < k.z0 || Math.min(p[1], q[1]) > k.z1) continue; for (let j = 1; j < k.B.length; j++) { const a = k.B[j - 1], b = k.B[j], d = (b[0] - a[0]) * (q[1] - p[1]) - (b[1] - a[1]) * (q[0] - p[0]); if (Math.abs(d) < 0.26 * Math.hypot(b[0] - a[0], b[1] - a[1]) * Math.hypot(q[0] - p[0], q[1] - p[1])) continue; const t = ((p[0] - a[0]) * (q[1] - p[1]) - (p[1] - a[1]) * (q[0] - p[0])) / d, u = ((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / d; if (t < 0 || t > 1 || u < 0 || u > 1) continue; const x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t; if (!kon.some((e) => Math.hypot(e[0] - x, e[1] - z) < 6)) o.push({ k, s: p[2] + (q[2] - p[2]) * u, x, z, r: (k.ly || 0) === (M.ly || 0) ? (this.hlavny(k, M) ? 1 : 2) : 0 }); } } }
    M.krR = this.rn; M.krS = M.sus; return (M.krZ = o);
  }
  /** potrebná výška mostovky nad nižšími mostami; tie sa preto počítajú skôr */
  nadMostami(M) {
    const o = [], P0 = M.pocita; M.pocita = 1; for (const { k, s, x, z, r } of this.kriziky(M)) { if (r) continue; if (k.pocita) { this.neu = 1; if (!k.Y) continue; } else this.profil(k); if (!k.Y) continue; o.push({ s: Math.max(0.1, Math.min(M.L - 0.1, s)), t: this.bod(k, x, z)[1], H: 4.8 + M.th }); } M.pocita = P0; return o;
  }
  /** križovatka na moste: vedľajší most má v mieste kríženia výšku hlavného a k svojej výške sa plynulo vráti */
  krizovatky(M) {
    if (M.zn) return; for (const { k, s, x, z, r } of this.kriziky(M)) { if (r !== 1) continue; if (k.pocita) this.neu = 1; else this.profil(k); if (!k.Y) continue; const d = this.bod(k, x, z)[1] - this.bod(M, x, z)[1]; if (Math.abs(d) < 0.03 || Math.abs(d) > 5) continue; const R = 40 + 15 * Math.abs(d), a = M.La < 1 ? Math.min(R, s) : R, b = M.Lb < 1 ? Math.min(R, M.L - s) : R;
      M.V.forEach((p, i) => { const t = p[2] < s ? (s - p[2]) / Math.max(1, a) : (p[2] - s) / Math.max(1, b); if (t < 1) M.Y[i] += d * (1 - t * t * (3 - 2 * t)); }); }
  }

  /** lávka alebo chodník tesne popri cestnom moste je jeho súčasťou: má výšku jeho vozovky */
  popriMoste(M) {
    const { V, L, w } = M, n = V.length, o = new Array(n).fill(null); let vn = 0, m = 0; if (M.zn) return; const K = this.susedia(M).filter((k) => k !== M && k.w >= 4 && !k.zn && k.x1 > M.x0 && k.x0 < M.x1 && k.z1 > M.z0 && k.z0 < M.z1); if (!K.length) return;
    for (const k of K) { if (k.pocita) this.neu = 1; else this.profil(k); if (!k.Y) continue; let q = null; for (let i = 0; i < n; i++) { const p = V[i], e = p[0] > k.x0 && p[0] < k.x1 && p[1] > k.z0 && p[1] < k.z1 ? this.bod(k, p[0], p[1]) : null, dl = q && Math.hypot(p[0] - q[0], p[1] - q[1]); if (e && q && e[0] < (k.w + w) / 2 + 7 && e[2] > -1 && e[2] < k.L + 1 && Math.abs(e[2] - q[2]) > 0.9 * dl && Math.abs(e[1] - M.Y[i]) < 4.5 && (!o[i] || e[0] < o[i][1])) o[i] = [e[1] + 0.12, e[0]]; q = e && [p[0], p[1], e[2]]; } }
    V.forEach((p, i) => { if (p[2] >= 0 && p[2] <= L) { vn++; if (o[i]) m++; } }); if (m < vn * 0.5) return; const D = o.map((q, i) => (q ? q[0] - M.Y[i] : null));
    V.forEach((p, i) => { let d = D[i]; if (d === null) { let a = null; for (let j = 0; j < n; j++) if (D[j] !== null) { const l = Math.abs(V[j][2] - p[2]); if (!a || l < a[0]) a = [l, D[j]]; } d = a[1] * Math.max(0, 1 - a[0] / 30); } M.Y[i] += d; });
  }

  /** mosty z dlaždíc; ts = načítané dlaždice { x, y, data } */
  z(ts) { const it = this.zPo(ts); for (;;) { const q = it.next(); if (q.done) return q.value; } }
  /** to isté po kúskoch, aby sa dalo rozložiť do viacerých snímok */
  * zPo(ts) {
    let t0 = performance.now(); const dost = () => performance.now() - t0 > 1.3, cas = { dost, znova: () => { t0 = performance.now(); } };
    ts = ts.filter((t) => t.ok === 1).sort((a, b) => a.x - b.x || a.y - b.y); const k = ts.map((t) => t.x + '/' + t.y).sort().join(); let o = this.c.get(k); if (o) return o; const L = [], T = this.land.t, B = [];
    for (const t of ts) for (const f of t.data.transportation || []) if (f.t === 2 && f.b === 'bridge' && ROADS[f.c]) B.push(f);
    if (B.length) for (const t of ts) { // čiary orezané presne na dlaždicu, aby na hranici nadväzovali
      const X0 = T.mx(t.x, Z), X1 = T.mx(t.x + 1, Z), Z0 = T.mz(t.y, Z), Z1 = T.mz(t.y + 1, Z);
      for (const f of t.data.transportation || []) { if (dost()) { yield; t0 = performance.now(); } if (f.t !== 2 || f.b === 'tunnel' || !ROADS[f.c]) continue; const m = f.b === 'bridge'; if (!m && !B.some((b) => f.x1 > b.x0 - 110 && f.x0 < b.x1 + 110 && f.z1 > b.z0 - 110 && f.z0 < b.z1 + 110)) continue;
        for (const g of f.r) { let P = []; const kon = () => { if (P.length > 1) L.push({ P, c: f.c, m, f }); P = []; };
          for (let i = 2; i < g.length; i += 2) { const x = g[i - 2], y = g[i - 1], dx = g[i] - x, dz = g[i + 1] - y; let a = 0, b = 1; for (const [p, q] of [[-dx, x - X0], [dx, X1 - x], [-dz, y - Z0], [dz, Z1 - y]]) { if (p === 0) { if (q < 0) a = 2; } else { const r = q / p; if (p < 0) a = Math.max(a, r); else b = Math.min(b, r); } } if (a >= b) { kon(); continue; } if (a > 0 || !P.length) { kon(); P.push([x + dx * a, y + dz * a]); } P.push([x + dx * b, y + dz * b]); if (b < 1) kon(); } kon(); } }
    }
    yield; t0 = performance.now(); // spájanie koncov
    const U = new Map(), kl = (x, z) => Math.round(x / 2) + ',' + Math.round(z / 2); L.forEach((l) => { l.P = l.P.filter((p, i) => !i || Math.hypot(p[0] - l.P[i - 1][0], p[1] - l.P[i - 1][1]) > 0.05); }); for (const l of L) if (l.P.length > 1) for (const e of [0, 1]) { const p = e ? l.P[l.P.length - 1] : l.P[0], q = kl(...p); if (!U.has(q)) U.set(q, []); U.get(q).push([l, e, p]); }
    const pri = (p) => { const r = [], a = Math.round(p[0] / 2), b = Math.round(p[1] / 2); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const u of U.get((a + i) + ',' + (b + j)) || []) if (Math.hypot(u[2][0] - p[0], u[2][1] - p[1]) < 1.1) r.push(u); return r; };
    const smer = (P) => { const b = P[P.length - 1]; let i = P.length - 2; while (i > 0 && Math.hypot(b[0] - P[i][0], b[1] - P[i][1]) < 4) i--; const l = Math.hypot(b[0] - P[i][0], b[1] - P[i][1]) || 1; return [(b[0] - P[i][0]) / l, (b[1] - P[i][1]) / l]; }, od = (l, e) => (e ? [...l.P].reverse() : l.P);
    /** najrovnejšie pokračovanie čiary P */
    const dalej = (P, c, uz, v = 0.55) => { const [dx, dz] = smer(P); let n = null; for (const [l, e] of pri(P[P.length - 1])) { if (uz.has(l)) continue; const q = od(l, e), s = smer([...q.slice(0, 3)].reverse()), k = -(s[0] * dx + s[1] * dz) - (l.c === c ? 0 : 0.2) ; if (k > v) { v = k; n = [l, q]; } } return n; };
    o = []; const hot = new Set();
    for (const l of L) { if (!l.m || hot.has(l) || l.P.length < 2) continue; if (dost()) { yield; t0 = performance.now(); } hot.add(l); let P = l.P; for (let s = 0; s < 2; s++) { for (let n; (n = dalej(P, l.c, hot)) && n[0].m && n[0].c === l.c;) { hot.add(n[0]); P = P.concat(n[1].slice(1)); } P = [...P].reverse(); }
      const na = (P) => { const uz = new Set(hot), o = [P[P.length - 1]]; let D = 0, Q = P, nap = 0; while (D < APP) { const n = dalej(Q, l.c, uz) || dalej(Q, l.c, uz, -0.35); /* za mostom môže byť križovatka: nájazd zabočí */ if (!n) break; if (n[0].m) { if (!D) nap = 1; D /= 2; break; } uz.add(n[0]); Q = n[1]; for (let i = 1; i < Q.length && D < APP; i++) { const a = Q[i - 1], b = Q[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); o.push(b); D += d; } } return { P: o, D: Math.min(APP, D), nap }; };
      // nedokončený most: jeden koniec nenadväzuje na nijakú cestu; taký sa nekreslí a autá naň nejdú
      const visi = (Q) => { const p = Q[Q.length - 1]; if (ts.some((t) => [[p[0], T.mx(t.x, Z)], [p[0], T.mx(t.x + 1, Z)], [p[1], T.mz(t.y, Z)], [p[1], T.mz(t.y + 1, Z)]].some(([a, b]) => Math.abs(a - b) < 4))) return false; return !L.some((k) => !(k.m && hot.has(k) && P.includes(k.P[0]) && P.includes(k.P[k.P.length - 1])) && k.P.some((a, i) => { if (!i) return false; const b = k.P[i - 1], dx = a[0] - b[0], dz = a[1] - b[1], s = Math.max(0, Math.min(1, ((p[0] - b[0]) * dx + (p[1] - b[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(b[0] + dx * s - p[0], b[1] + dz * s - p[1]) < 6; })); };
      if (ROADS[l.c] >= 4) { let dl = 0; for (let i = 1; i < P.length; i++) dl += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (dl > 40 && (visi(P) || visi([...P].reverse()))) { for (const k of L) if (k.m && P.includes(k.P[0]) && P.includes(k.P[k.P.length - 1])) k.f.nedok = 1; continue; } }
      { const p = P[0], q = P[P.length - 1]; if (p[0] - q[0] > 0.5 || (Math.abs(p[0] - q[0]) <= 0.5 && p[1] > q[1])) P = [...P].reverse(); } // smer nezávisí od poradia dlaždíc
      const M = this.novy(P, na([...P].reverse()), na(P), l.c); if (M) { M.sus = o; M.ly = l.f.v || 0; for (const [lo, la, v] of VRSTVY) if (this.vzd(M.B, [(lo - T.lon0) * T.kx, (T.lat0 - la) * T.ky]) < 2) M.ly = v; if (M.w >= 6.5) M.ces = [...new Set(L.filter((k) => !k.m && ROADS[k.c] >= 6.5 && ROADS[k.c] > 9 === M.w > 9 && k.f.x1 > M.x0 && k.f.x0 < M.x1 && k.f.z1 > M.z0 && k.f.z0 < M.z1).map((k) => k.f))]; M.krA = this.kriz(M, L, hot, -1); M.krB = this.kriz(M, L, hot, 1); o.push(M); } }
    // cesty, ktoré idú popod
    for (const M of o) { if (dost()) { yield; t0 = performance.now(); } M.pod = []; M.dole = L.filter((l) => { if (l.m || ROADS[l.c] < 2.5) return false; const b = this.ramec(l); return b[0] < M.x1 && b[1] > M.x0 && b[2] < M.z1 && b[3] > M.z0; }).map((l) => ({ P: l.P, w: sirka(l.f), b: this.ramec(l) })); /* všetky cesty na zemi pri moste, aj tie, čo idú pod ním šikmo alebo pozdĺž */ for (const l of L) { if (l.m || ROADS[l.c] < 2.5) continue; for (let i = 1; i < l.P.length; i++) { const a = l.P[i - 1], b = l.P[i]; if (Math.max(a[0], b[0]) < M.x0 || Math.min(a[0], b[0]) > M.x1 || Math.max(a[1], b[1]) < M.z0 || Math.min(a[1], b[1]) > M.z1) continue; for (let j = 1; j < M.B.length; j++) { const p = M.B[j - 1], q = M.B[j], d = (b[0] - a[0]) * (q[1] - p[1]) - (b[1] - a[1]) * (q[0] - p[0]); if (Math.abs(d) < 1e-6) continue; const t = ((p[0] - a[0]) * (q[1] - p[1]) - (p[1] - a[1]) * (q[0] - p[0])) / d, u = ((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / d, s = p[2] + (q[2] - p[2]) * u; if (t < 0 || t > 1 || u < 0 || u > 1 || s < 1.5 || s > M.L - 1.5) continue; M.pod.push({ x: a[0] + (b[0] - a[0]) * t, z: a[1] + (b[1] - a[1]) * t, s, w: ROADS[l.c], P: l.P, l }); } } } }
    // zárez pod mostom klesá mierne po ceste aj po cestách, ktoré sa na ňu napájajú; násyp nájazdu nezasype cestu, ktorá ide vedľa neho
    for (const M of o) { for (const q of M.pod) { if (dost()) { yield; t0 = performance.now(); } if (q.l) q.siet = yield* this.siet(L, [q.l], (l) => [this.poloha(l.P, [q.x, q.z])].filter((s) => s >= 0), REZ, 1.5, cas); delete q.l; }
      if (M.w < 4) continue; if (dost()) { yield; t0 = performance.now(); } const R = [M.V.filter((p) => p[2] < 0.01), M.V.filter((p) => p[2] > M.L - 0.01)].filter((p) => p.length > 1), K = L.filter((l) => { if (l.m || ROADS[l.c] < 2.5) return false; const b = this.ramec(l); return b[0] < M.x1 && b[1] > M.x0 && b[2] < M.z1 && b[3] > M.z0 && R.some((V) => V.some((p) => p[0] > b[0] - 30 && p[0] < b[1] + 30 && p[1] > b[2] - 30 && p[1] < b[3] + 30)); });
      const pri = (l, p) => { const b = this.ramec(l); return p[0] > b[0] - 1.3 && p[0] < b[1] + 1.3 && p[1] > b[2] - 1.3 && p[1] < b[3] + 1.3; }, RB = R.map((V) => ({ V, l: { P: V } })), na = []; for (const l of K) { if (dost()) { yield; t0 = performance.now(); } if (l.P.some((p) => RB.some((r) => pri(r.l, p) && this.vzd(r.V, p) < 1.2)) || R.some((V) => V.some((p) => pri(l, p) && this.vzd(l.P, p) < 0.6))) na.push(l); }
      const si = yield* this.siet(K, na, (l) => { const o = []; for (const V of R) for (const r of V) if (pri(l, r)) { const s = this.poloha(l.P, r, 1.2); if (s >= 0) o.push(s); } return o; }, 40, 1.2, cas), mam = new Set(si.map((s) => s.P)); M.ved = si.concat(K.filter((l) => !mam.has(l.P)).map((l) => ({ P: l.P, D: l.P.map(() => 1e9), w: ROADS[l.c] }))); }
    const mam = new Set(ts.map((t) => t.x + '/' + t.y)); for (let i = 0; i < o.length; i++) { const M = o[i]; M.kr = [M.B[0], M.B[M.B.length - 1]]; if (this.kryje(M).every(([a, b]) => mam.has(a + '/' + b) || (T.v.get(Z + '/' + a + '/' + b) || {}).ok < 0)) o[i] = this.jeden(M); }
    for (let i = o.length - 1; i > 0; i--) if (o.indexOf(o[i]) < i) o.splice(i, 1);
    if (this.c.size > 60) this.c.delete(this.c.keys().next().value); this.c.set(k, o); this.zm++; return o;
  }
  /** body [x, z, vzdialenosť od začiatku mosta]; na nájazdoch záporná alebo väčšia než dĺžka */
  novy(P, a, b, c) { const M = this.nakres(P, a, b, c); if (M) Object.defineProperty(M, 'piliere', { get: () => { this.podpery(M); return M.kruhy || []; } }); return M; }
  nakres(P, a, b, c) {
    const jem = (Q, s0, sg, max) => { const o = []; let s = 0; for (let i = 1; i < Q.length; i++) { const p = Q[i - 1], q = Q[i], d = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.ceil(d / 5) || 1; for (let k = 1; k <= n; k++) { const e = s + d * k / n; if (e > max + 0.01) { const f = (max - s) / d; if (max - (o.length ? Math.abs(o[o.length - 1][2] - s0) : 0) > 0.3) o.push([p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, s0 + sg * max]); return o; } o.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, s0 + sg * e]); } s += d; } return o; };
    const B = [[P[0][0], P[0][1], 0], ...jem(P, 0, 1, 1e9)], L = B[B.length - 1][2]; if (L < 3) return null; const A = jem(a.P, 0, -1, a.D).reverse(), E = jem(b.P, L, 1, b.D), V = [...A, ...B, ...E], xs = V.map((p) => p[0]), zs = V.map((p) => p[1]);
    return { c, w: ROADS[c], L, La: a.D, Lb: b.D, B, V, na: A.length, nb: E.length, th: L < 15 ? 0.9 : L < 45 ? 1.25 : 1.7, x0: Math.min(...xs) - 32, x1: Math.max(...xs) + 32, z0: Math.min(...zs) - 32, z1: Math.max(...zs) + 32 };
  }
  /** vzdialenosť prvej križovatky za koncom mosta: mostovka sa predĺži najviac po ňu */
  kriz(M, L, hot, sg) {
    const V = M.V.filter((p) => (sg < 0 ? p[2] <= 0.01 : p[2] >= M.L - 0.01)).map((p) => [p[0], p[1], sg < 0 ? -p[2] : p[2] - M.L]).sort((a, b) => a[2] - b[2]).filter((p) => p[2] < 45); let m = 45;
    const blizko = (l) => { let n = 0; for (const p of V) for (let i = 1; i < l.P.length; i++) { const a = l.P[i - 1], b = l.P[i], dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(a[0] + dx * k - p[0], a[1] + dz * k - p[1]) < 0.6) { n++; break; } } return n; }; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const p of V) { a0 = Math.min(a0, p[0] - 1); a1 = Math.max(a1, p[0] + 1); b0 = Math.min(b0, p[1] - 1); b1 = Math.max(b1, p[1] + 1); }
    for (const l of L) { if (l.m || ROADS[l.c] < 2.5) continue; if (!l.ob) { const o = l.ob = [1e9, -1e9, 1e9, -1e9]; for (const p of l.P) { o[0] = Math.min(o[0], p[0]); o[1] = Math.max(o[1], p[0]); o[2] = Math.min(o[2], p[1]); o[3] = Math.max(o[3], p[1]); } const r = 1 + 0.03 * Math.max(o[1] - o[0], o[3] - o[2]); o[0] -= r; o[1] += r; o[2] -= r; o[3] += r; } if (l.ob[0] > a1 || l.ob[1] < a0 || l.ob[2] > b1 || l.ob[3] < b0) continue; /* ďaleko od mosta */ let c = 1e9; for (let j = 1; j < V.length; j++) for (let i = 1; i < l.P.length; i++) { const a = l.P[i - 1], b = l.P[i], p = V[j - 1], q = V[j], d = (b[0] - a[0]) * (q[1] - p[1]) - (b[1] - a[1]) * (q[0] - p[0]); if (Math.abs(d) < 1e-6) continue; const t = ((p[0] - a[0]) * (q[1] - p[1]) - (p[1] - a[1]) * (q[0] - p[0])) / d, u = ((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / d; if (t < -0.02 || t > 1.02 || u < 0 || u > 1) continue; c = Math.min(c, p[2] + (q[2] - p[2]) * u); } if (c < m && blizko(l) < 3) m = c; }
    return m;
  }
  /** leží bod v dome alebo v rieke z mapy? */
  naPloche(x, z, vr) { for (const t of this.land.t.v.values()) if (t.z === 14 && t.ok === 1) for (const f of t.data[vr] || []) if (f.t === 3 && x > f.x0 && x < f.x1 && z > f.z0 && z < f.z1) { let v = false; for (const g of f.r) for (let i = 0, j = g.length - 2; i < g.length; j = i, i += 2) if (g[i + 1] > z !== g[j + 1] > z && x < (g[j] - g[i]) * (z - g[i + 1]) / (g[j + 1] - g[i + 1]) + g[i]) v = !v; if (v) return true; } return false; }
  /** výška komorového nosníka v mieste q: nízko nad zemou, cestou alebo koľajou sa stráca, aby neprekážal */
  nosnik(M, q) { let n = Math.min(M.komora, q.y - this.ter(q.x, q.z) - 7.8); for (const [s, t] of M.nadK || []) n = Math.min(n, q.y - t - 5.7 + Math.max(0, Math.abs(q.s - s) - 9) * 0.08); return Math.max(M.th, n); }
  /** podpery mosta: skutočné, kde ich poznáme (src/mosty-podpery.js), inde podľa dĺžky a výšky mosta. Každá má q = miesto na osi, T = tvar, y0 a y1 = spodok a vrch.
   *  M.piliere = [{ x, z, r, y0, y1 }] sú tie isté podpery ako kruhy vo svetových metroch, podľa nich do nich narážajú autá */
  podpery(M) {
    const Y = M.Yk || M.Y, { V, L, w, c } = M; if (!Y) return []; const E = w >= 10 ? estakada(this, M) : null; if (M.pilY === Y && M.pilL === L && M.pilE === E) return M.pil; M.pilY = Y; M.pilL = L; M.pilE = E;
    const pesi = w < 4, W = w / 2 + kraj(c) + (pesi ? 0.2 : 0.55), mostik = M.rampa || 0, od = mostik ? -M.rampy[0][0] : 0, kon = mostik ? L + M.rampy[1][0] : L, spod = pesi ? 0.55 : M.th;
    const na = (s) => { let i = 1; while (i < V.length - 1 && V[i][2] < s) i++; const p = V[i - 1], q = V[i], t = (s - p[2]) / (q[2] - p[2] || 1), a = V[Math.max(0, i - 2)], e = V[Math.min(V.length - 1, i + 1)], l = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1; return { x: p[0] + (q[0] - p[0]) * t, z: p[1] + (q[1] - p[1]) * t, y: Y[i - 1] + (Y[i] - Y[i - 1]) * t, tx: (e[0] - a[0]) / l, tz: (e[1] - a[1]) / l, s /* potrebuje ho nosnik() */ }; };
    const uV = (s) => { let i = 1; while (i < V.length - 1 && V[i][2] < s) i++; const A = V[i - 1][2], B = V[i][2]; return M.zn.U[i - 1] + (M.zn.U[i] - M.zn.U[i - 1]) * (s - A) / Math.max(0.01, B - A); }, hlb = (s) => (M.zn && !pesi && uV(s) >= M.zn.Z.od && uV(s) <= M.zn.Z.do ? M.zn.Z.nosnik : spod);
    const net = this.land.net, zn = M.zn, o = [], kr = [], PBv = zabradliePB(M, this.land.t), POD = this.susedia(M).filter((k) => k !== M && k.w >= 4 && k.Y); /* v križovatke idú vetvy ponad seba: pilier hornej nestojí na dolnej */
    const vys = (s) => { const q = na(s); return q.y - this.ter(q.x, q.z); }, sk = pesi || zn ? null : skutocne(V, L, this.land.t), a0 = mostik ? od : 0, dl = mostik ? kon - od : L; M.komora = 0;
    const skut = sk && sk.some((k) => /stena|pilier|vysoky|pylon/.test(k[1])); let vm = 0; if (!pesi && dl > 60) for (let i = 1; i < 8; i++) vm = Math.max(vm, vys(a0 + dl * i / 8));
    const vysoky = M.w >= 8 && dl > 150 && vm > 16, pole = PBv ? 60 : pesi ? (L > 150 ? 34 : 19) : vysoky ? 60 : dl > 150 ? 40 : dl > 60 ? 30 : 22, tv = pesi || M.w < 6.5 ? 'jeden' : vysoky ? 'ipilier' : 'male'; if (!mostik && !zn && (skut || (!sk && vysoky)) && vm > 9) M.komora = 3.2;
    let kde = []; const n = dl > 24 ? Math.max(dl > 30 ? 2 : 1, Math.round(dl / pole)) : 0; for (let i = 1; i < n; i++) kde.push([a0 + dl * i / n, tv]);
    if (sk) { const p = sk[0][0], k = sk[sk.length - 1][0]; kde = kde.filter(([s]) => s < p - pole * 0.6 || s > k + pole * 0.6).concat(sk.map(([s, t]) => [s, t, 1])); }
    // známy most: medzi krajnými podperami stoja len skutočné, v rieke nijaké
    if (zn) { const Z = zn.Z, [u0, u1] = pesi ? Z.voda : [Z.od - 8, Z.do + 8]; kde = kde.filter(([s]) => { const u = uV(s); return u < u0 || u > u1; }); if (!pesi) for (const u of Z.podpery) for (let i = 1; i < V.length; i++) { const p = zn.U[i - 1], q = zn.U[i], s = V[i - 1][2] + (V[i][2] - V[i - 1][2]) * (u - p) / (q - p || 1); if ((u - p) * (u - q) <= 0 && p !== q && s > 4 && s < L - 4) { kde.push([s, tv]); break; } } }
    if (E) { const [u0, u1] = usekPB(M, this.land.t); kde = kde.filter(([s]) => s < u0 - 12 || s > u1 + 12); } /* estakáda v Považskej Bystrici má vlastné spoločné piliere */
    kde.sort((a, b) => a[0] - b[0]); const sir = 2 * W - 1; let pos = -1e9;
    for (const [sp, t, isty] of kde) {
      const T = pesi ? [[0, 0, 0.4, 0.4, 1]] : TVARY[t].map(([u, v, l, s, k]) => { const m = Math.max(0, W - 0.5 - s / 2); return [u, Math.max(-m, Math.min(m, v)), l, Math.min(s, sir), k]; });
      const body = []; for (const [u, v, l, s] of T) { const k = Math.max(1, Math.ceil(s / 1.6)); for (let i = 0; i <= k; i++) for (const e of l > 1.5 ? [-l / 2, l / 2] : [0]) body.push([u + e, v - s / 2 + s * i / k]); }
      const kol = (q) => PBv && POD.some((k) => { if (q.x < k.x0 || q.x > k.x1 || q.z < k.z0 || q.z > k.z1) return false; const e = this.bod(k, q.x, q.z); return e[0] < k.w / 2 + 3.6 && e[2] > 0 && e[2] < k.L && e[1] < q.y - 1.5; }) || body.some(([u, v]) => { const x = q.x + q.tx * u - q.tz * v, z = q.z + q.tz * u + q.tx * v; return (!PBv && POD.some((k) => { if (x < k.x0 || x > k.x1 || z < k.z0 || z > k.z1) return false; const e = this.bod(k, x, z); return e[0] < k.w / 2 + 1.3 && e[2] > 0 && e[2] < k.L && e[1] < q.y - 1.5; })) || (net && net.near(x, z, 6) < 2.9) || (M.dole || []).some((c) => x > c.b[0] - 8 && x < c.b[1] + 8 && z > c.b[2] - 8 && z < c.b[3] + 8 && this.vzd(c.P, [x, z]) < c.w / 2 + (pesi ? 0.8 : 1.1)); }); /* podpera nestojí na koľaji ani na vozovke */
      const plocha = (q, vr) => T.some(([u, v]) => this.naPloche(q.x + q.tx * u - q.tz * v, q.z + q.tz * u + q.tx * v, vr)); let q = null, vo = null;
      for (const d of isty ? [0, 1, -1, 2, -2, 3, -3, 4, -4, 6, -6] : [0, 2, -2, 4, -4, 6, -6, 8, -8, 10, -10, 12, -12]) { const s = sp + d; if (s < a0 + 3 || s > a0 + dl - 3) continue; const v = na(s); if (kol(v)) continue; if (!isty && !zn && !pesi) { if (plocha(v, 'building')) continue; if (plocha(v, 'water')) { vo = vo || v; continue; } } q = v; break; }
      if (!q && vo && sp - pos > 55) q = vo; /* cez širokú rieku stojí v prúde len málo pilierov */ if (!q) continue; pos = sp;
      const y1 = q.y - (pesi ? 0.55 : M.komora && T[0][3] > 3 ? this.nosnik(M, q) : hlb(sp)), y0 = Math.max(this.ter(q.x, q.z) - 9, this.podTunel(q.x, q.z, 6)); /* pod mostom môže byť cesta v záreze, hlboko pod terénom pilier nevidno */ if (y1 - y0 < 9.5) continue; o.push({ q, T, y0, y1 });
      for (const [u, v, l, s] of T) { const r = Math.min(l, s) / 2, k = Math.max(1, Math.ceil(Math.max(l, s) / 2 / r)), d = Math.max(l, s) - 2 * r; for (let i = 0; i < k; i++) { const e = k > 1 ? -d / 2 + d * i / (k - 1) : 0, a = u + (l > s ? e : 0), c = v + (l > s ? 0 : e); kr.push({ x: q.x + q.tx * a - q.tz * c, z: q.z + q.tz * a + q.tx * c, r, y0, y1 }); } }
    }
    if (E && E.M === M) for (const p of podperyPB(E, this, (x, z) => (net && net.near(x, z, 6) < 2.9) || (M.dole || []).some((c) => x > c.b[0] - 8 && x < c.b[1] + 8 && z > c.b[2] - 8 && z < c.b[3] + 8 && this.vzd(c.P, [x, z]) < c.w / 2 + 0.6))) { o.push(p); kr.push(...p.kr); }
    M.pil = o; M.kruhy = kr; return o;
  }
  /** základ opory a piliera nesmie siahať do železničného tunela pod mostom */
  podTunel(x, z, r) { return strop(this.land.segs(x - r, z - r, x + r, z + r).filter((s) => s[6] === 2), x, z, r); }
  ter(x, z) { const h = this.land.demGrid(x, z, 1, 2)[0], s = this.land.segs(x - 30, z - 30, x + 30, z + 30); return s.length ? this.land.conform(x, z, h, s) : h; }

  /** vzdialenosť bodu od osi najbližšej koľaje */
  kKolaji(S, x, z) { let m = 1e9, y = 0; for (const r of S) { if (r[6] || (r[0] - x > m && r[2] - x > m) || (x - r[0] > m && x - r[2] > m) || (r[1] - z > m && r[3] - z > m) || (z - r[1] > m && z - r[3] > m)) continue; /* celý úsek je ďalej než doterajší výsledok */ const dx = r[2] - r[0], dz = r[3] - r[1], k = Math.max(0, Math.min(1, ((x - r[0]) * dx + (z - r[1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(r[0] + dx * k - x, r[1] + dz * k - z); if (d < m) { m = d; y = r[4] + (r[5] - r[4]) * k; } } return [m, y]; }
  /** most nad traťou: konce mostovky sa posunú tak ďaleko od koľají, aby sa násyp nájazdu zmestil vedľa trate */
  predlz(M, S) {
    if (M.o) { Object.assign(M, M.o); M.pod = M.o.pod.map((q) => ({ ...q })); } else M.o = { L: M.L, La: M.La, Lb: M.Lb, B: M.B, V: M.V, na: M.na, nb: M.nb, pod: M.pod.map((q) => ({ ...q })) };
    M.kol = 0; for (let i = 1; i < M.B.length && !M.kol; i++) { const p = M.B[i - 1], q = M.B[i]; for (const r of S) { if (r[6]) continue; const d = (r[2] - r[0]) * (q[1] - p[1]) - (r[3] - r[1]) * (q[0] - p[0]); if (Math.abs(d) < 1e-6 || (M.w < 4 && Math.abs(d) < 0.3 * Math.hypot(r[2] - r[0], r[3] - r[1]) * Math.hypot(q[0] - p[0], q[1] - p[1])) /* lávka popri trati nejde ponad ňu */) continue; const t = ((p[0] - r[0]) * (q[1] - p[1]) - (p[1] - r[1]) * (q[0] - p[0])) / d, u = ((p[0] - r[0]) * (r[3] - r[1]) - (p[1] - r[1]) * (r[2] - r[0])) / d; if (t >= 0 && t <= 1 && u >= 0 && u <= 1) { M.kol = 1; break; } } }
    if (M.w >= 4) this.odPriecestia(M, S);
    if (!M.kol || M.w < 4) return; const { V, L, na, nb } = M, n = V.length, POTR = 13.5;
    const o = (i0, k, kr, N) => { let e = 0; for (let j = 0; j <= N; j++) { const p = V[i0 + k * j]; const [d] = this.kKolaji(S, p[0], p[1]), s = k < 0 ? -p[2] : p[2] - L; if (d >= POTR) return j; if (s > 40 || s > kr - 3 || (j && d < 2)) return j && d < 2 ? 0 : e; /* ďalej už cesta križuje trať na priecestí alebo sa rozchádza */ e = j; } return e; };
    const a = o(na, -1, M.krA, na), b = o(n - 1 - nb, 1, M.krB, nb), ea = a ? -V[na - a][2] : 0, eb = b ? V[n - 1 - nb + b][2] - L : 0; if (!a && !b) return;
    M.V = V.map((p) => [p[0], p[1], p[2] + ea]); M.L = L + ea + eb; M.na = na - a; M.nb = nb - b; M.La -= ea; M.Lb -= eb; M.B = M.V.slice(M.na, n - M.nb); for (const q of M.pod) q.s += ea;
  }

  /** cesta tesne pred mostom križuje trať na priecestí: mostovka so zábradlím sa začne až za koľajou, najviac o 12 m ďalej */
  odPriecestia(M, S) {
    M.pc = [null, null]; const R = M.w / 2 + 3.4, vys = (x, z) => this.land.demGrid(x, z, 1, 2)[0];
    for (const e of [0, 1]) {
      const { V, L } = M, n = V.length, i0 = e ? n - 1 - M.nb : M.na, k = e ? -1 : 1, max = e ? M.nb : M.na, p = V[i0], [d, y] = this.kKolaji(S, p[0], p[1]); if (d >= R || !max || Math.abs(vys(p[0], p[1]) - y) > 1.5) continue;
      let kr = 0, zle = 0; for (let j = 0; j < max && !zle; j++) { const a = V[i0 - k * j], b = V[i0 - k * (j + 1)]; if (Math.abs(b[2] - p[2]) > 22) break; if (this.pretne(S, a, b)) kr = 1; if (kr && Math.abs(vys(b[0], b[1]) - y) > 1.5) zle = 1; } if (!kr || zle) continue; /* trať je v úrovni cesty z oboch strán, nie pod mostom ani v záreze */
      const na = (s) => { let i = i0; while (Math.abs(V[i + k][2] - p[2]) < s) i += k; const a = V[i], b = V[i + k], t = (s - Math.abs(a[2] - p[2])) / Math.abs(b[2] - a[2]); return [i, [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]]; };
      let s = 0.5; const naj = Math.min(12, L - 8); while (s <= naj && this.kKolaji(S, ...na(s)[1])[0] < R) s += 0.5; if (s > naj) continue; const [i, q] = na(s); if (this.pretne(S, p, q)) continue;
      const W = V.slice(), j = e ? i : i + 1; W.splice(j, 0, q); if (e) { M.nb = n - j; M.L = q[2]; M.Lb += s; } else { M.na = j; M.L = L - s; M.La += s; for (const v of W.keys()) W[v] = [W[v][0], W[v][1], W[v][2] - s]; for (const q of M.pod) q.s -= s; }
      M.V = W; M.B = W.slice(M.na, W.length - M.nb); M.pod = M.pod.filter((q) => q.s > 0 && q.s < M.L); M.pc[e] = y + 0.08;
    }
  }
  /** úsečka a–b križuje koľaj */
  pretne(S, a, b) { return S.some((r) => { if (r[6]) return false; const d = (r[2] - r[0]) * (b[1] - a[1]) - (r[3] - r[1]) * (b[0] - a[0]); if (Math.abs(d) < 1e-6) return false; const t = ((a[0] - r[0]) * (b[1] - a[1]) - (a[1] - r[1]) * (b[0] - a[0])) / d, u = ((a[0] - r[0]) * (r[3] - r[1]) - (a[1] - r[1]) * (r[2] - r[0])) / d; return t >= 0 && t <= 1 && u >= 0 && u <= 1; }); }

  /** to, čo závisí len od terénu a koľají, nie od susedných mostov: najdlhšia časť výpočtu */
  podklad(M, S, vys) {
    return { id: this.vid, S, vys, pt: M.pod.map((q) => this.ter(q.x, q.z)), spol: this.spolocny(M, S), kol: M.kol ? this.nadKolajou(M, S) : [], h: M.V.map((p) => { const t = this.ter(p[0], p[1]); return M.kol && this.kKolaji(S, p[0], p[1])[0] > 8 ? Math.max(t, this.land.demGrid(p[0], p[1], 1, 2)[0]) : t; }) };
  }
  /** podklady mosta a mostov, na ktoré sa napája, vopred po kúskoch: samotný výpočet reťaze potom netrvá dlhšie než snímku. Most sa pritom nemení, lebo sa medzi snímkami môže kresliť */
  * priprav(M) {
    let t0 = performance.now(); const F = [M], uz = new Set(F); for (const q of F) {
      const S = this.land.segs(q.x0, q.z0, q.x1, q.z1), vys = this.vysky(q); if (q.k === S.length && vys <= q.kd && ((q.La >= 1 && q.Lb >= 1 && !q.zav) || q.rn === this.rn)) continue;
      if (!(q.kes && q.kes.N && q.kes.S.length === S.length && q.kes.vys === vys)) { const N = { ...q }; this.predlz(N, S); const K = this.podklad(N, S, vys), { L, La, Lb, B, V, na, nb, pod, kol, o, pc } = N; K.N = { L, La, Lb, B, V, na, nb, pod, kol, o, pc }; q.kes = K; }
      if (F.length < 60) for (const k of this.susedia(q)) if (!uz.has(k) && k.w >= 4 && k.x0 < q.x1 + 60 && k.x1 > q.x0 - 60 && k.z0 < q.z1 + 60 && k.z1 > q.z0 - 60) { uz.add(k); F.push(k); }
      if (performance.now() - t0 > 1.5) { yield; t0 = performance.now(); }
    }
  }
  /** miesta mosta priamo nad koľajou: [vzdialenosť od začiatku, výška koľaje] */
  nadKolajou(M, S) {
    const R = M.w / 2 + 3, o = []; for (const p of M.B) for (const r of S) { if (r[6] || (r[0] - p[0] > R && r[2] - p[0] > R) || (p[0] - r[0] > R && p[0] - r[2] > R) || (r[1] - p[1] > R && r[3] - p[1] > R) || (p[1] - r[1] > R && p[1] - r[3] > R)) continue; const dx = r[2] - r[0], dz = r[3] - r[1], k = Math.max(0, Math.min(1, ((p[0] - r[0]) * dx + (p[1] - r[1]) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(r[0] + dx * k - p[0], r[1] + dz * k - p[1]) <= R) o.push([p[2], r[4] + (r[5] - r[4]) * k]); }
    return o;
  }

  /** výška vozovky v každom bode; počíta sa, až keď je most blízko a sú načítané výšky aj koľaje */
  profil(M) {
    if (!this.hl) this.vid = (this.vid || 0) + 1; const KS = M.kes && M.kes.id === this.vid ? M.kes : null; /* v jednom výpočte reťaze sa ten istý most počíta aj viackrát: terén a koľaje pod ním sa vtedy nemenia */ const S = KS ? KS.S : this.land.segs(M.x0, M.z0, M.x1, M.z1); const vys = KS ? KS.vys : this.vysky(M); if (M.k === S.length && vys <= M.kd && ((M.La >= 1 && M.Lb >= 1 && !M.zav) || M.rn === this.rn)) return M; if (!this.hl) this.hot = new Set(); this.hot.add(M); if (M.pS) { Object.assign(M, M.pS); M.pS = null; } /* nájazdy podľa mapy, bez doplnených schodov */ const neu = this.neu; this.neu = 0; this.hl = (this.hl || 0) + 1; M.rn = this.rn; M.k = S.length; M.kd = Math.max(vys, M.kd || 0); this.zm++; const PR = !KS && M.kes && M.kes.N && M.kes.S.length === S.length && M.kes.vys === vys ? M.kes : null; if (PR) { Object.assign(M, PR.N); PR.N = null; PR.id = this.vid; } else if (!KS) this.predlz(M, S); const { V, L, na, w, th } = M;
    // zárez trate nesmie znížiť cestu, ktorá ide ponad ňu
    const K0 = KS || PR || (M.kes = this.podklad(M, S, vys)), h = K0.h.slice();
    // skrátený nájazd (hneď za ním je ďalší most) nesmie skončiť na dne zárezu pod tým mostom
    if (w >= 4) for (const [i0, ik, c, N] of [[na, 0, -1, M.La], [V.length - 1 - M.nb, V.length - 1, 1, M.Lb]]) if (N >= 1 && N < APP - 2) for (let i = i0; i !== ik; i += c) { const d = Math.abs(V[i + c][2] - V[i][2]); if (h[i] - h[i + c] > 1 + 0.15 * d) h[i + c] = h[i] - 0.15 * d; }
    // most sa na iný most napája priamo nad traťou: spoj je v podjazdnej výške nad koľajou, nie na dne zárezu
    for (const [i, N] of [[na, M.La], [V.length - 1 - M.nb, M.Lb]]) { if (N >= 1) continue; const p = V[i]; for (const r of S) { if (r[6]) continue; const dx = r[2] - r[0], dz = r[3] - r[1], k = Math.max(0, Math.min(1, ((p[0] - r[0]) * dx + (p[1] - r[1]) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(r[0] + dx * k - p[0], r[1] + dz * k - p[1]) > w / 2 + 4) continue; if (w < 4) { const v = V[i === na ? i + 1 : i - 1]; if (Math.abs((v[0] - p[0]) * dz - (v[1] - p[1]) * dx) < 0.3 * Math.hypot(dx, dz) * Math.hypot(v[0] - p[0], v[1] - p[1])) continue; } /* lávka popri trati */ const y = r[4] + (r[5] - r[4]) * k + 6.3 + th; if (y - h[i] < 12) h[i] = Math.max(h[i], y); } }
    // mosty nadväzujúce koncami (jeden most, ktorý v polovici mení triedu cesty): spoj nestojí na dne údolia, ale na spojnici podopretých koncov celej reťaze
    M.ret = [null, null]; if (w >= 4) for (const [e, i, N] of [[0, na, M.La], [1, V.length - 1 - M.nb, M.Lb]]) { if (N >= 1) continue; const A = this.podpera(M, 1 - e), B = this.dalsi(M, e), C = B && this.podpera(B.q, 1 - B.e); if (!A || !C) continue; const y = A.y + (C.y - A.y) * A.d / Math.max(1, A.d + C.d); if (y - h[i] > 1.5) h[i] = M.ret[e] = y; }
    const kon = (La, d) => { const D = V.map((p, i) => [d(p[2]), h[i]]).filter((q) => q[0] >= -0.01), h0 = D.reduce((a, q) => (Math.abs(q[0]) < Math.abs(a[0]) ? q : a))[1], F = D.filter((q) => q[0] > 11 && q[0] < 45), breh = () => D.reduce((v, q) => (q[0] < 6.5 ? Math.max(v, q[1]) : v), h0) + 0.1; /* lávka vo svahu začína na brehu hneď pri konci, nie vo výške svahu ďalej od nej */ if (F.length < 4) { const v = D.reduce((a, q) => Math.max(a, q[1]), h0); return { e: La > 8 ? (w < 4 ? Math.min(v, breh()) : v) : h0, g: 0 }; }
      const n = F.length, mx = F.reduce((a, q) => a + q[0], 0) / n, my = F.reduce((a, q) => a + q[1], 0) / n; let g = F.reduce((a, q) => a + (q[0] - mx) * (q[1] - my), 0) / F.reduce((a, q) => a + (q[0] - mx) ** 2, 0); g = Math.max(-0.06, Math.min(0.06, g)); let e = Math.max(my - g * mx, h0 - 0.4); if (w < 4 && e > breh()) { e = breh(); g = 0; } return { e, g }; };
    const a = kon(M.La, (s) => -s), b = kon(M.Lb, (s) => s - L); if (w >= 4) for (const [k, N, i] of [[a, M.La, na], [b, M.Lb, V.length - 1 - M.nb]]) { const y = N < 1 ? naZnamom(this.land.t, V[i][0], V[i][1]) : null; if (y !== null) k.e = y - this.land.t.h0; } /* napojenie na známy most */ if (w >= 10) konceP(M, this.land.t, a, b); for (const [k, y] of [[a, 0], [b, 1]]) if (w >= 4 && M.pc && M.pc[y] !== null) { k.e = M.pc[y]; k.g = 0; } /* most hneď za priecestím začína vo výške koľaje */ if (w >= 4 && L < 60 && M.La >= 1 && M.Lb >= 1) { const c = (a.e + b.e) / 2, o = L * 0.05, r = (b.e - a.e) / 2; if (Math.abs(r) > o) { a.e = c - Math.sign(r) * o; b.e = c + Math.sign(r) * o; } } /* krátky mostík nemôže mať prudší sklon než 10 %, zvyšok rozdielu vyrovnajú nájazdy */ const f = L > 100 ? 100 / L : 1, g0 = -a.g * f * L, g1 = b.g * f * L, zak = (s) => { const t = s / L, t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * a.e + (t3 - 2 * t2 + t) * g0 + (3 * t2 - 2 * t3) * b.e + (t3 - t2) * g1; };
    // podjazdná výška nad koľajou a nad cestou
    let up = 0; const prek = []; for (const [s, t] of K0.kol) { const d = t + 6.3 + th - zak(s); if (d < 14) { up = Math.max(up, d); prek.push({ s, t, H: 6.3 + th }); } }
    const spol = K0.spol; for (const q of spol) prek.push({ ...q, H: 6.3 + th });
    const nad = w >= 4 ? this.nadMostami(M) : []; if (w >= 8 && L > 150) for (const [lo, la, h, r] of VYSKY) { const T = this.land.t, x = (lo - T.lon0) * T.kx, z = (T.lat0 - la) * T.ky; if (x < M.x0 - r || x > M.x1 + r || z < M.z0 - r || z > M.z1 + r) continue; const e = this.bod(M, x, z); if (e[0] < r && e[2] > 5 && e[2] < L - 5) nad.push({ s: e[2], t: h - T.h0, H: 0 }); } for (const q of nad) { prek.push(q); const d = q.t + q.H - zak(q.s); if (d > 0 && d < 14 && (L < 150 || Math.min(q.s, L - q.s) < 60)) up = Math.max(up, d); } /* dlhý most sa ponad iný most zdvihne len v tom mieste */
    M.rez = []; for (const [i, q] of M.pod.entries()) { const H = (q.w >= 4 ? 4.3 : 3.2) + th, t = K0.pt[i], d = t + H - zak(q.s) - up; if (d > 2.2) up += Math.min(5, d - 2.2); q.H = H; q.t = t; }
    for (const q of M.pod) { const y = zak(q.s) + up - q.H; if (q.t > y + 0.05 && q.t < y + 4) M.rez.push({ ...q, y }); }
    M.up = up; const naj = (d, La, k, hh) => { const u = up * (1 - sm(0, Math.max(La, 1), d)); if (La < 8) return k.e + up * (1 - Math.min(1, d / Math.max(4, La))); const m = sm(8, Math.min(34, La), d); return (k.e + k.g * d) * (1 - m) + hh * m + u; };
    M.Y = V.map((p, i) => (p[2] < 0 ? naj(-p[2], M.La, a, h[i]) : p[2] > L ? naj(p[2] - L, M.Lb, b, h[i]) : zak(p[2]) + up)); void na;
    // lávka nad traťou so schodmi na oboch koncoch je vodorovná, 5,9 m nad koľajou
    if (w < 4 && M.kol && M.La < 1 && M.Lb < 1 && K0.kol.length) M.Y.fill(Math.max(...K0.kol.map((q) => q[1] + 5.9), K0.h[na], K0.h[V.length - 1 - M.nb]));
    // chodník pripevnený na železničnom moste: ide vo výške koľaje, nie nad ňou
    const pop = (M.popri = w < 4 && !M.kol ? this.popri(M, S) : null); if (pop) { M.up = 0; M.Y = V.map((p, i) => pop[i]); }
    M.zn = znamy(M.B, V, this.land.t); if (M.zn && w >= 4) this.skutocny(M, a, b);
    if (w >= 4) this.zaSebou(M);
    M.potr = prek.map((q) => [q.s, q.t + q.H]);
    // most, ktorý sa pripája na iný most (estakáda, zjazd): konce majú rovnakú výšku
    const spoj = [null, null]; M.pocita = 1; for (const [e, i0, zv] of [[0, M.na, M.La < 1], [L, V.length - 1 - M.nb, M.Lb < 1]]) { if (!zv) continue; const p = V[i0]; let d = 1.2, y = M.ret[e ? 1 : 0]; /* spoj reťaze má výšku z podopretých koncov, nepreberá ju od suseda, ktorý ju má tiež len od neho */ if (y === null) for (const q of this.susedia(M)) { if (q === M || q.pocita || p[0] < q.x0 || p[0] > q.x1 || p[1] < q.z0 || p[1] > q.z1) continue; this.profil(q); if (w < 4 && M.kol && q.w < 4 && !q.kol) continue; /* lávka nad traťou drží svoju výšku, schody a rampa sa prispôsobia jej */ const b = this.bod(q, p[0], p[1]); if (b[0] < d && b[2] > -1 && b[2] < q.L + 1) { d = b[0]; y = b[1]; } } if (y === null) { if (this.susedia(M).some((q) => q !== M && q.pocita && this.vOb(q, p) && this.vzd(q.B, p) < 1.2)) this.neu = 1; continue; } const o = y - M.Y[i0]; spoj[e ? 1 : 0] = y; V.forEach((v, i) => { const t = Math.max(0, Math.min(1, 1 - Math.abs(v[2] - e) / Math.max(L, 1))); if (v[2] >= -0.01 && v[2] <= L + 0.01) M.Y[i] += o * t * t * (3 - 2 * t); }); }
    if (M.zn && w < 4) this.skutocny(M);
    let cudz = 0; if (w >= 4) for (const k of this.susedia(M)) { if (k === M || k.w < 4 || k.x0 > M.x1 || k.x1 < M.x0 || k.z0 > M.z1 || k.z1 < M.z0) continue; for (const e of [0, 1]) { if ((e ? k.Lb : k.La) >= 1) continue; const p = k.B[e ? k.B.length - 1 : 0], b = this.bod(M, p[0], p[1]); if (b[0] > 1.2 || b[2] < -0.5 || b[2] > L + 0.5) continue; if (!k.potr && !k.pocita) { M.pocita = 1; this.profil(k); M.pocita = 0; if (M.zn) k.k = -1; /* zjazd sa počítal bez tohto mosta, nabudúce sa naň napojí */ } for (const [s, y] of k.potr || []) { const v = y - 0.06 * (e ? k.L - s : s); if (v > b[1] + 0.5) { prek.push({ s: Math.max(0.1, Math.min(L - 0.1, b[2])), t: v, H: 0 }); cudz = 1; } } } }
    for (const { k, s, x, z, r } of w >= 4 ? this.kriziky(M) : []) { if (r !== 2) continue; if (!k.potr && !k.pocita) { M.pocita = 1; this.profil(k); M.pocita = 0; } const e = this.bod(k, x, z)[2], y0 = this.bod(M, x, z)[1]; for (const [c, y] of k.potr || []) { const v = y - 0.05 * Math.abs(c - e); if (v > y0 + 0.3) { prek.push({ s: Math.max(0.1, Math.min(L - 0.1, s)), t: v, H: 0 }); cudz = 1; } } } /* vedľajšia cesta križovatky na moste prechádza ponad trať alebo cestu */
    if (w >= 4) this.miernyNajazd(M); if (cudz || spoj[0] !== null || spoj[1] !== null || spol.length || nad.length) this.poSpojeni(M, spoj, prek);
    M.pocita = 1; const drz = w >= 4 ? this.zrovnaj(M, spoj) : null; if (!pop) this.nadVlak(M, S); if (w >= 4) this.hladko(M, drz, K0, spoj); if (w >= 8) vyskaPB(M, this.land.t); if (w >= 4) this.krizovatky(M); else if (!pop) this.popriMoste(M);
    // lávka pre peších má za koncami vlastné rampy: kreslia sa aj chodí sa po nich v rovnakej výške
    { const kn = (i, j) => (V[j] ? M.Y[i] - this.ter(V[j][0], V[j][1]) : 0), sch = w < 4 ? Math.max(M.up, kn(M.na, M.na - 1), kn(V.length - 1 - M.nb, V.length - M.nb)) : 0; M.rampy = sch > 0.5 ? [this.rampaLavky(M, S, -1), this.rampaLavky(M, S, 1)] : null; M.rampa = M.rampy ? Math.max(0.01, M.rampy[0][0], M.rampy[1][0]) : 0; } const yk = () => M.V.map((p, i) => { const pr = p[2] < 0 ? -p[2] : p[2] > L ? p[2] - L : 0; if (pr <= 0.01) return M.Y[i]; const t = this.ter(p[0], p[1]) + 0.05, e = p[2] < 0 ? 0 : 1, [D, g] = M.rampy ? M.rampy[e] : [0, 1 / 7]; return M.rampy && pr > D + 0.01 ? t : Math.max(t, M.Y[e ? M.V.length - 1 - M.nb : M.na] - pr * g); }); M.Yk = w < 4 ? yk() : null; if (w < 4 && !M.zn && this.schody(M, S)) M.Yk = yk();
    // zárezy podľa konečnej výšky mostovky: známy most a spoje ju mohli zdvihnúť
    M.rez = []; for (const q of M.pod) { if (q.H === undefined) continue; let i = na + 1; const iL = V.length - 1 - M.nb; while (i < iL && V[i][2] < q.s) i++; const a = V[i - 1], b = V[i], y = M.Y[i - 1] + (M.Y[i] - M.Y[i - 1]) * (q.s - a[2]) / Math.max(0.01, b[2] - a[2]) - q.H; if (q.t > y + 0.05 && q.t < y + 4) M.rez.push({ ...q, y }); }
    M.pocita = 0; if (!M.Y0 || M.Y0.length !== M.Y.length || M.L !== M.L0 || M.Y.some((y, i) => Math.abs(y - M.Y0[i]) > 0.04)) { M.ver = (M.ver || 0) + 1; M.Y0 = M.Y.slice(); M.L0 = M.L; } if (this.neu) this.cak.add(M); this.neu = this.neu || neu;
    // mosty, ktorých sused sa vtedy ešte počítal, sa dopočítajú, keď sú všetky hotové
    if (this.hl === 1) { this.neu = 0; for (let kolo = 0; kolo < 3 && this.cak.size; kolo++) { const c = [...this.cak]; this.cak.clear(); for (const q of c) { q.k = -1; this.profil(q); } } this.cak.clear();
      const H = new Set(); for (const q of this.hot) for (const k of this.susedia(q)) if (k.k !== undefined) H.add(k); for (let kolo = 0; kolo < 2; kolo++) for (const q of H) if (this.odpojeny(q)) { q.k = -1; this.profil(q); } this.neu = 0; this.cak.clear(); } this.hl--; return M;
  }
  /** koniec mosta M sa napája na iný most, ktorého výška sa medzitým zmenila (dostal koľaj, presnejší terén alebo sa zrovnal so susedom) */
  odpojeny(M) {
    if (M.w < 4 || M.zn || !M.Y || !M.cely) return false; for (const q of this.kriziky(M)) { if (!q.k.Y || q.r === 2) continue; const b = this.bod(M, q.x, q.z), y = this.bod(q.k, q.x, q.z)[1]; const v = y - b[1]; if (q.r ? Math.abs(v) > 0.05 && Math.abs(v) < 5 : v + 4.4 + M.th > 0) return true; }
    for (const [i, N, r] of [[M.na, M.La, 0], [M.V.length - 1 - M.nb, M.Lb, 1]]) { if (N >= 1 || (M.ret && M.ret[r] !== null)) continue; const p = M.V[i]; for (const q of this.susedia(M)) { if (q === M || q.w < 4 || !q.Y || !q.cely || !this.vOb(q, p)) continue; const b = this.bod(q, p[0], p[1]); if (b[0] < 1.2 && b[2] > 3 && b[2] < q.L - 3 && Math.abs(b[1] - M.Y[i]) > 0.3) return true; } }
    return false;
  }
  /** je bod v ploche mostovky q (nie na jej nájazde)? vráti bod() alebo null */
  naPloche2(q, p, o) { if (p[0] < q.x0 || p[0] > q.x1 || p[1] < q.z0 || p[1] > q.z1) return null; const e = this.bod(q, p[0], p[1]); return e[0] < o && e[2] > -0.5 && e[2] < q.L + 0.5 ? e : null; }
  /** kde sa mosty delia alebo spájajú, ležia ich mostovky vedľa seba či cez seba: majú tam spoločnú výšku. Určuje ju hlavný most (ten, na ktorý sa druhý pripája, inak dlhší). Vráti body, ktoré sa už nesmú pohnúť */
  zrovnaj(M, spoj) {
    const { V, na, w } = M, n = V.length, iL = n - 1 - M.nb, D = new Array(n).fill(null), hl = (a, b) => a.L00 > b.L00 + 0.5 || (Math.abs(a.L00 - b.L00) <= 0.5 && (a.B[0][0] - b.B[0][0] || a.B[0][1] - b.B[0][1]) > 0), konce = (a, b) => [[a.La, a.B[0]], [a.Lb, a.B[a.B.length - 1]]].some(([N, p]) => { if (N >= 1) return false; const e = this.naPloche2(b, p, b.w / 2); return e && e[2] > 3 && e[2] < b.L - 3; });
    M.niz = new Uint8Array(n); if (spoj[0] !== null) D[na] = 0; if (spoj[1] !== null) D[iL] = 0;
    for (const q of this.susedia(M)) {
      if (q === M || q.w < 4 || !q.cely || q.x0 > M.x1 || q.x1 < M.x0 || q.z0 > M.z1 || q.z1 < M.z0) continue; const qM = konce(q, M), Mq = konce(M, q); if (qM || Mq) M.zav = true; if (qM && !Mq) continue; if (qM === Mq && !hl(q, M)) continue;
      const o = (w + q.w) / 2 + 0.6; if (!V.some((p) => p[2] > -0.5 && p[2] < M.L + 0.5 && this.naPloche2(q, p, o))) continue; M.zav = true; if (q.pocita) { this.neu = 1; continue; } this.profil(q); if (!q.Y) continue; const nadX = this.kriziky(M).some((c) => !c.r && c.k === q) || this.kriziky(q).some((c) => !c.r && c.k === M);
      for (let i = na; i <= iL; i++) { const p = V[i], e = this.naPloche2(q, p, o); if (!e) continue; const a = V[Math.max(na, i - 1)], b = V[Math.min(iL, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, f = this.bod(q, b[0], b[1]), g = this.bod(q, a[0], a[1]); const d = e[1] - M.Y[i]; if (Math.abs(f[2] - g[2]) < l * (qM || Mq ? 0.6 : 0.85) && (nadX || Math.abs(d) > 3.2)) continue; /* križuje ho v inej úrovni; pri menšom rozdiele by sa popod neprešlo, je to križovatka na moste */ M.niz[i] = 1; if (Math.abs(d) < 5 && (D[i] === null || D[i] === 0)) D[i] = d; }
    }
    // mostovka by podľa svojich koncov ležala v zemi (dlhý most vo svahu, ktorý medzi koncami stúpa): ide nad terén, a keď hneď vedľa nej vedie druhý jazdný pás po zemi, tak v jeho výške
    const SU = w >= 8 && M.L > 250 && !M.zn ? this.susedia(M).filter((q) => q !== M && q.w >= 8 && q.cely && !q.zn && q.L > 60 && q.L < M.L && q.La >= 1 && q.Lb >= 1) : []; // kratšie súbežné mosty druhého pásu: ich konce sú na zemi, výška je na spojnici
    const Z = M.zem = new Array(n).fill(-1e9); if (!M.zn && M.L > 60) for (let i = na + 1; i < iL; i++) { const p = V[i], o = Math.min(p[2], M.L - p[2]); if (o < 12) continue; const t = this.ter(p[0], p[1]), a = V[i - 1], b = V[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      if (SU.length) { let y = -1e9; for (const q of SU) { if (p[0] < q.x0 || p[0] > q.x1 || p[1] < q.z0 || p[1] > q.z1) continue; const e = this.bod(q, p[0], p[1]); if (e[0] < q.w / 2 + 1 || e[0] > w + 9 || e[2] < 0 || e[2] > q.L) continue; if (Math.abs(this.bod(q, b[0], b[1])[2] - this.bod(q, a[0], a[1])[2]) < 0.94 * l) continue; const A = q.B[0], B = q.B[q.B.length - 1], ya = this.ter(A[0], A[1]); y = Math.max(y, ya + (this.ter(B[0], B[1]) - ya) * e[2] / q.L); } y = Math.min(y, M.Y[i] + o * 0.07); if (y > M.Y[i] + 0.1) { Z[i] = y; if (D[i] === null) D[i] = y - M.Y[i]; continue; } }
      if (t < M.Y[i] - (w >= 8 ? 6 : 0.6)) continue; let y = t < M.Y[i] - 0.6 ? -1e9 : t + 0.5, D0 = w + 9; if (w >= 8) for (const c of M.dole || []) { if (c.w < 8 || p[0] < c.b[0] - 20 || p[0] > c.b[1] + 20 || p[1] < c.b[2] - 20 || p[1] > c.b[3] + 20) continue; for (let j = 1; j < c.P.length; j++) { const u = c.P[j - 1], v = c.P[j], dx = v[0] - u[0], dz = v[1] - u[1], m = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((p[0] - u[0]) * dx + (p[1] - u[1]) * dz) / (m * m))), X = u[0] + dx * k, Q = u[1] + dz * k, d = Math.hypot(X - p[0], Q - p[1]); if (d < D0 && d > w / 2 && Math.abs(dx * (b[0] - a[0]) + dz * (b[1] - a[1])) > 0.94 * m * l) { D0 = d; y = Math.max(t - 1, this.ter(X, Q)); } } } if (D0 === w + 9 && y - M.Y[i] > 2 && M.L < 600) continue; /* krátky most cez kopec: prekope sa terén, nie zdvihne cesta */ y = Math.min(y, M.Y[i] + o * 0.07); if (y > M.Y[i] + 0.1) { Z[i] = y; if (D[i] === null) D[i] = y - M.Y[i]; } }
    const zv = M.L > 250 && Z.some((z) => z > -1e8); if (zv) { if (D[na] === null) D[na] = 0; if (D[iL] === null) D[iL] = 0; } // dlhý most, ktorý na niektorom mieste zdvihol terén: zdvih medzi miestami ubúda pomaly, bez jám
    // dva hlavné mosty s rôznou výškou: medzi nimi ostane 12 m na každú stranu na plynulý prechod
    { const zr = []; for (let i = na + 1; i <= iL; i++) if (D[i] !== null && D[i - 1] !== null && Math.abs(M.Y[i] + D[i] - M.Y[i - 1] - D[i - 1]) > 0.12 * (V[i][2] - V[i - 1][2]) + 0.1) zr.push(V[i][2]); for (const z of zr) for (let i = na + 1; i < iL; i++) if (Math.abs(V[i][2] - z) < 12) D[i] = null; }
    if (!D.some((d) => d)) return D; const Y = M.Y.slice(), R = (d) => Math.max(40, Math.abs(d) * 30), sm2 = (t) => (t >= 1 ? 0 : 1 - t * t * (3 - 2 * t));
    for (let i = 0; i < n; i++) { if (D[i] !== null) { Y[i] += D[i]; continue; } let a = i, b = i; while (a >= 0 && D[a] === null) a--; while (b < n && D[b] === null) b++; const da = a >= 0 ? V[i][2] - V[a][2] : 1e9, db = b < n ? V[b][2] - V[i][2] : 1e9; if (a >= 0 && b < n) { const t = da / (da + db), k = t * t * (3 - 2 * t), l = sm2(da / R(D[a])) * D[a], m = sm2(db / R(D[b])) * D[b]; Y[i] += zv || da + db < R(D[a]) + R(D[b]) ? D[a] * (1 - k) + D[b] * k : l + m; } else if (a >= 0) Y[i] += D[a] * sm2(da / Math.min(R(D[a]), Math.max(8, V[n - 1][2] - V[a][2]))); else Y[i] += D[b] * sm2(db / Math.min(R(D[b]), Math.max(8, V[b][2] - V[0][2]))); }
    M.Y = Y; for (let i = 0; i < n; i++) if (Z[i] > -1e8 && !M.niz[i]) D[i] = null; return D;
  }
  /** sklon sa mení len pozvoľna: hrby a zlomy sa vyrovnajú, nad koľajou a cestou ostane podjazdná výška, konce a spoje s inými mostami sa nepohnú */
  hladko(M, drz, K0, spoj) {
    const { V, na, w } = M, n = V.length, iL = n - 1 - M.nb, LIM = w >= 6.5 ? 0.0032 : w >= 5 ? 0.006 : 0.01, Y = M.Y, mn = new Array(n).fill(-1e9), od = M.La < 8 ? na : 0, po = M.Lb < 8 ? iL : n - 1; if (M.zn || po - od < 2) return;
    for (const [s, t] of K0.kol) for (let i = na; i <= iL; i++) if (Math.abs(V[i][2] - s) < 4) mn[i] = Math.max(mn[i], Math.min(Y[i], t + M.th + 5)); for (const q of M.pod) if (q.H !== undefined) for (let i = na; i <= iL; i++) if (Math.abs(V[i][2] - q.s) < 5) mn[i] = Math.max(mn[i], Math.min(Y[i], q.t + q.H - 1.5));
    if (M.zem) for (let i = na; i <= iL; i++) if (M.zem[i] > -1e8) mn[i] = Math.max(mn[i], Math.min(Y[i], M.zem[i] - 0.4)); const pevny = (i) => i <= od || i >= po || (drz && drz[i] !== null) || (i === na && spoj[0] !== null) || (i === iL && spoj[1] !== null);
    const I = []; for (let i = od + 1; i < po; i++) if (!pevny(i)) I.push(i);
    for (let k = 0; k < 160; k++) { let zm = 0; for (const j of k % 2 ? I : [...I].reverse()) { const a = V[j][2] - V[j - 1][2], b = V[j + 1][2] - V[j][2]; if (a < 0.05 || b < 0.05) continue; const g = (Y[j + 1] - Y[j]) / b - (Y[j] - Y[j - 1]) / a, l = LIM * (a + b) / 2; if (Math.abs(g) <= l) continue; const y = Math.max(mn[j], Y[j] + (g - Math.sign(g) * l * 0.9) / (1 / a + 1 / b)); zm = Math.max(zm, Math.abs(y - Y[j])); Y[j] = y; } if (zm < 0.002) break; }
  }
  /** posledné slovo má vlak: kde je mostovka nad koľajou nižšie než 4,9 m, zdvihne sa a na obe strany plynule klesá; koniec spojený s iným mostom ostáva v jeho výške */
  nadVlak(M, S) {
    const { V, L, w, th } = M, W = w / 2 + kraj(M.c), hr = (w < 4 ? 0.55 : th) + 4.9, g = w < 4 ? 1 / 7 : 0.07, N = []; M.nadK = []; /* koľaje pod mostom: nosník nad nimi je tenší */
    for (let i = M.na + 1; i < V.length - M.nb; i++) { const a = V[i - 1], b = V[i], d = b[2] - a[2], n = Math.max(1, Math.ceil(d / 1.5)), tx = (b[0] - a[0]) / (d || 1), tz = (b[1] - a[1]) / (d || 1), o = W + 1.3, x0 = Math.min(a[0], b[0]) - o, x1 = Math.max(a[0], b[0]) + o, z0 = Math.min(a[1], b[1]) - o, z1 = Math.max(a[1], b[1]) + o, B = S.filter((r) => (r[0] > x0 || r[2] > x0) && (r[0] < x1 || r[2] < x1) && (r[1] > z0 || r[3] > z0) && (r[1] < z1 || r[3] < z1)); /* len koľaje pri tomto kuse mosta */ if (!B.length) continue; for (let k = 0; k <= n; k++) { const t = k / n, x = a[0] + (b[0] - a[0]) * t, z = a[1] + (b[1] - a[1]) * t, y = M.Y[i - 1] + (M.Y[i] - M.Y[i - 1]) * t; for (const r of B) { const dx = r[2] - r[0], dz = r[3] - r[1], m = Math.hypot(dx, dz) || 1e-9, u = Math.max(0, Math.min(1, ((x - r[0]) * dx + (z - r[1]) * dz) / (m * m))); if (Math.hypot(r[0] + dx * u - x, r[1] + dz * u - z) > W + 1.2 || Math.abs(dx * tx + dz * tz) > (w < 4 ? 0.95 : 0.985) * m) continue; const v = y - r[4] - (r[5] - r[4]) * u; const hv = r[6] === 2 ? hr + 2.3 : hr; /* nad tunelom musí byť mostovka nad klenbou */ if (v > 1.5 && v < 12 && w >= 8 && r[6] !== 2) M.nadK.push([a[2] + d * t, y - v]); if (v > 1.5 && v < hv) N.push([a[2] + d * t, y - v + hv]); } } }
    if (N.length) V.forEach((p, i) => { let y = M.Y[i]; for (const [s, h] of N) y = Math.max(y, h - Math.max(0, Math.abs(p[2] - s) - 2) * g); let z = y - M.Y[i]; const vol = w < 4 && M.kol; if (M.La < 1 && !vol) z = Math.min(z, Math.max(0, p[2]) * 0.12); if (M.Lb < 1 && !vol) z = Math.min(z, Math.max(0, L - p[2]) * 0.12); M.Y[i] += z; });
  }
  /** zavadzia vlaku kus lávky s výškou y v bode x, z? R = odstup od osi koľaje, hore = najmenšia voľná výška nad koľajou, os = len koľaj v smere lávky */
  vProfile(S, x, z, y, R, hore, os = null) {
    for (const r of S) { if (r[6] === 2 || (r[0] - x > R && r[2] - x > R) || (x - r[0] > R && x - r[2] > R) || (r[1] - z > R && r[3] - z > R) || (z - r[1] > R && z - r[3] > R)) continue; const dx = r[2] - r[0], dz = r[3] - r[1], u = Math.max(0, Math.min(1, ((x - r[0]) * dx + (z - r[1]) * dz) / (dx * dx + dz * dz || 1e-9))); if (Math.hypot(r[0] + dx * u - x, r[1] + dz * u - z) > R) continue; if (os && Math.abs(dx * os.tx + dz * os.tz) < 0.8 * Math.hypot(dx, dz)) continue; const v = y - r[4] - (r[5] - r[4]) * u; if (v < hore && v > -1.7) return true; } return false;
  }
  /** rampa lávky na strane c (−1 začiatok, 1 koniec): [dĺžka, sklon]. Končí, kde dosiahne zem, a nikdy nevojde do priechodného prierezu koľaje: pred traťou radšej klesne strmšie */
  rampaLavky(M, S, c) {
    const { V } = M, i0 = c < 0 ? M.na : V.length - 1 - M.nb, y0 = M.Y[i0], pr = (i) => Math.abs(V[i][2] - V[i0][2]), R = M.w / 2 + (M.popri ? 1.9 : 2.6);
    const kolaj = (i, j) => { const n = Math.max(1, Math.ceil(Math.abs(pr(j) - pr(i)))); for (let k = 0; k <= n; k++) { const t = k / n; if (this.vProfile(S, V[i][0] + (V[j][0] - V[i][0]) * t, V[i][1] + (V[j][1] - V[i][1]) * t, y0 - (pr(i) + (pr(j) - pr(i)) * t) / 7, R, 5.6)) return true; } return false; };
    /* nájazd, ktorý by išiel nízko ponad cestu, zíde na zem strmšie ešte pred ňou, inak by v ceste stál ako múr */
    const cesta = (i, j) => { const n = Math.max(1, Math.ceil(Math.abs(pr(j) - pr(i)))); for (let k = 0; k <= n; k++) { const t = k / n, x = V[i][0] + (V[j][0] - V[i][0]) * t, z = V[i][1] + (V[j][1] - V[i][1]) * t, v = y0 - (pr(i) + (pr(j) - pr(i)) * t) / 7 - this.ter(x, z); if (v > 0.4 && v < 4 && (M.dole || []).some((q) => q.w >= 4 && x > q.b[0] - 8 && x < q.b[1] + 8 && z > q.b[2] - 8 && z < q.b[3] + 8 && this.vzd(q.P, [x, z]) < (q.w + M.w) / 2 + 0.4)) return true; } return false; };
    let e = i0; for (let j = i0 + c; j >= 0 && j < V.length && pr(j) <= APP; j += c) { const d0 = pr(e), sk = d0 > 45 ? (y0 - this.ter(V[e][0], V[e][1]) - 0.05) / d0 : 9; if (kolaj(j - c, j) || (sk < 0.3 && cesta(j - c, j))) { const d = pr(e); return [d, d ? Math.max(1 / 7, (y0 - this.ter(V[e][0], V[e][1]) - 0.05) / d) : 1 / 7]; } e = j; if (y0 - pr(j) / 7 <= this.ter(V[j][0], V[j][1]) + 0.05) break; } return [pr(e), 1 / 7];
  }
  /** výšky lávky, ktorá ide väčšinou tesne popri koľaji na železničnom moste; null = taká nie je */
  popri(M, S) {
    const { V, na, nb } = M, a = na, b = V.length - 1 - nb, K = S.filter((r) => r[6] === 1); if (!K.length || b - a < 2) return null; let n = 0; const Y = [];
    for (let i = 0; i < V.length; i++) { const [d, y] = this.kKolaji(S, V[i][0], V[i][1]); Y.push(y - 0.35); if (i < a || i > b) continue; const u = V[Math.max(a, i - 1)], v = V[Math.min(b, i + 1)], l = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1; if (d > 1.2 && d < 8 && K.some((r) => { const dx = r[2] - r[0], dz = r[3] - r[1], m = Math.hypot(dx, dz) || 1, t = ((V[i][0] - r[0]) * dx + (V[i][1] - r[1]) * dz) / (m * m); return t > -0.1 && t < 1.1 && Math.abs((V[i][0] - r[0]) * dz - (V[i][1] - r[1]) * dx) / m < 8 && Math.abs(dx * (v[0] - u[0]) + dz * (v[1] - u[1])) > 0.94 * m * l; })) n++; }
    if (n < 0.55 * (b - a + 1)) return null; for (let i = 0; i < a; i++) Y[i] = Y[a]; for (let i = b + 1; i < V.length; i++) Y[i] = Y[b]; return Y;
  }
  /** koniec lávky, ktorý by ostal vo vzduchu, dostane schodisko až na zem: po chodníku z mapy, rovno alebo do strany, kde nezavadzia vlaku ani ceste. true = niečo pribudlo */
  schody(M, S) {
    const p0 = { V: M.V, na: M.na, nb: M.nb, Yk: M.Yk, rampy: M.rampy, rampa: M.rampa }, SK = 0.6, w = M.w, NA = this.susedia(M).filter((k) => k !== M && k.w >= 4 && k.Y && !k.pocita), zem = (x, z) => { const t = this.ter(x, z), K = NA.filter((k) => x > k.x0 && x < k.x1 && z > k.z0 && z < k.z1); return K.length ? this.teren(x, z, t, K) : t; }; let zm = false; /* zem aj s násypmi susedných ciest */
    const dom = (x, z) => (this.land.world && this.land.world.buildings || []).some((b) => { const P = b.pts; if (!P || P.length < 3 || Math.hypot(b.c[0] - x, b.c[1] - z) > b.r + 2) return false; let v = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; return v || this.vzd([...P, P[0]], [x, z]) < w / 2 + 0.6; });
    for (const e of [0, 1]) {
      const V = M.V, n = V.length, i0 = e ? n - 1 - M.nb : M.na, c = e ? 1 : -1, p = V[i0], y0 = M.Y[i0], D = M.rampy ? M.rampy[e][0] : 0, g = M.rampy ? M.rampy[e][1] : 0; let ie = i0; while (V[ie + c] && Math.abs(V[ie + c][2] - p[2]) <= D + 0.02) ie += c;
      const q = V[ie], yE = y0 - Math.abs(q[2] - p[2]) * g; if (yE - zem(q[0], q[1]) < 0.65 || y0 - this.ter(p[0], p[1]) > 16) continue;
      let bez = false; for (const k of this.susedia(M)) { if (k === M || q[0] < k.x0 || q[0] > k.x1 || q[1] < k.z0 || q[1] > k.z1) continue; if (!k.Y || k.pocita) { if (this.vzd(k.B, q) < 4) { this.neu = 1; bez = true; } continue; } const b = this.bokom(k, q[0], q[1]), z = 4 + (k.rampa || 0); if (b[0] < k.w / 2 + 2.5 && b[2] > -z && b[2] < k.L + z && Math.abs(b[1] - yE) < 1.2) bez = true; } if (bez) continue;
      const u = V[i0 - c] || p, l = Math.hypot(p[0] - u[0], p[1] - u[1]) || 1, tx = (p[0] - u[0]) / l, tz = (p[1] - u[1]) / l, mapa = []; for (let i = i0; V[i]; i += c) mapa.push(V[i]);
      // trasy: chodník z mapy (za jeho koncom rovno), rovno, vpravo, vľavo, späť popri lávke z oboch strán
      const o = w + 0.7, T = [mapa.length > 1 ? mapa.map((v) => [v[0], v[1]]) : null, [[p[0], p[1]], [p[0] + tx, p[1] + tz]], ...[1, -1].map((k) => [[p[0], p[1]], [p[0] + tx * 0.8, p[1] + tz * 0.8], [p[0] + tx * 0.8 - tz * k, p[1] + tz * 0.8 + tx * k]]), ...[1, -1].map((k) => [[p[0], p[1]], [p[0] + tx * 1.2, p[1] + tz * 1.2], [p[0] + tx * 1.2 - tz * k * o, p[1] + tz * 1.2 + tx * k * o], [p[0] - tz * k * o, p[1] + tx * k * o]])];
      for (const P of T) { if (!P) continue; const B = [[p[0], p[1], 0]]; let s = 0, i = 1, ok = false, x = p[0], z = p[1]; const m = P.length - 1, kx = P[m][0] - P[m - 1][0], kz = P[m][1] - P[m - 1][1], kl = Math.hypot(kx, kz) || 1;
        for (let k = 0; k < 60; k++) { let kr = 0.5; while (kr > 1e-6 && i <= m) { const d = Math.hypot(P[i][0] - x, P[i][1] - z); if (d <= kr) { x = P[i][0]; z = P[i][1]; kr -= d; i++; if (d > 0.05) B.push([x, z, s + 0.5 - kr]); } else { x += (P[i][0] - x) / d * kr; z += (P[i][1] - z) / d * kr; kr = 0; } } if (kr > 0) { x += kx / kl * kr; z += kz / kl * kr; } s += 0.5; const y = y0 - s * SK, t = zem(x, z);
          if (this.vProfile(S, x, z, y, w / 2 + 1.9, 5.2) || this.kKolaji(S, x, z)[0] < w / 2 + 1.9 || dom(x, z)) break; if ((M.dole || []).some((r) => r.w >= 4 && x > r.b[0] - 9 && x < r.b[1] + 9 && z > r.b[2] - 9 && z < r.b[3] + 9 && this.vzd(r.P, [x, z]) < r.w / 2 + w / 2 + 0.3) && y - t < 5) break; if (k % 2 || y <= t + 0.06) B.push([x, z, s]); if (y <= t + 0.06) { ok = true; break; } }
        if (!ok) continue; const C = B.filter((b, k) => k && (k === B.length - 1 || b[2] - B[k - 1][2] > 0.02)).map((b) => [b[0], b[1], p[2] + c * b[2]]); if (!zm) M.pS = p0; zm = true; const R = M.rampy ? M.rampy.slice() : [[0, 1 / 7], [0, 1 / 7]]; R[e] = [s, SK]; M.rampy = R; M.rampa = Math.max(0.01, R[0][0], R[1][0]);
        const Yc = C.map((b) => y0 - Math.abs(b[2] - p[2]) * SK); if (e) { M.V = [...V.slice(0, i0 + 1), ...C]; M.Y = [...M.Y.slice(0, i0 + 1), ...Yc]; M.nb = C.length; } else { M.V = [...C.reverse(), ...V.slice(i0)]; M.Y = [...Yc.reverse(), ...M.Y.slice(i0)]; M.na = C.length; } break; }
    }
    return zm;
  }
  /** most, ktorý koncom nadväzuje na koniec e mosta M v tom istom smere: { q, e } */
  dalsi(M, e) {
    const K = (q, e) => { const B = q.B, n = B.length - 1, a = B[e ? n : 0]; let i = 1; while (i < n && Math.hypot(B[e ? n - i : i][0] - a[0], B[e ? n - i : i][1] - a[1]) < 8) i++; const b = B[e ? n - i : i], l = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1; return [a, (a[0] - b[0]) / l, (a[1] - b[1]) / l]; };
    const [p, dx, dz] = K(M, e); let n = null, v = 0.7; for (const q of this.susedia(M)) { if (q === M || q.w < 4 || !this.vOb(q, p)) continue; for (const f of [0, 1]) { if ((f ? q.Lb : q.La) >= 1) continue; const [r, x, z] = K(q, f); if (Math.hypot(r[0] - p[0], r[1] - p[1]) > 1.2) continue; const k = -(x * dx + z * dz); if (k > v) { v = k; n = { q, e: f }; } } } return n;
  }
  /** najbližšie miesto za koncom e, kde reťaz mostov naozaj stojí (terén alebo mostovka iného mosta): { d = vzdialenosť cez most M, y } */
  podpera(M, e, n = 0) {
    const p = M.B[e ? M.B.length - 1 : 0]; if ((e ? M.Lb : M.La) >= 1) return { d: M.L, y: this.ter(p[0], p[1]) }; if (n > 6) return null;
    const D = this.dalsi(M, e); if (D) { const q = this.podpera(D.q, 1 - D.e, n + 1); return q && { d: M.L + q.d, y: q.y }; }
    const P0 = M.pocita; M.pocita = 1; let b = null; for (const q of this.susedia(M)) { if (q === M || q.w < 4 || !this.vOb(q, p) || this.vzd(q.B, p) > 1.2) continue; if (q.pocita) { this.neu = 1; continue; } /* opora sa práve počíta: výška je predbežná, most sa dopočíta neskôr */ this.profil(q); const r = this.bod(q, p[0], p[1]); if (r[0] < 1.2 && r[2] > 1 && r[2] < q.L - 1) { b = { d: M.L, y: r[1] }; break; } } M.pocita = P0; return b;
  }
  /** známy most (mosty-zname.js): nad riekou skutočná výška, od nej plynule ku koncom, ktoré ostávajú na teréne; a, b = výška a sklon nájazdov */
  skutocny(M, a, b) {
    const { V, L, na } = M, iL = V.length - 1 - M.nb, { Z, U } = M.zn, h0 = this.land.t.h0, Y0 = M.Y[na], Y1 = M.Y[iL], sm2 = (p, q) => { const d = Math.max(0, 1.2 - Math.abs(p - q)) / 1.2; return Math.min(p, q) - d * d * 0.3; };
    if (M.w < 4) { for (let i = na; i <= iL; i++) { const s = V[i][2]; M.Y[i] = sm2(oblukVyska(Z, U[i]) - h0 - Z.chodnik, Math.max(M.Y[i], Math.min(Y0 + 0.14 * s, Y1 + 0.14 * (L - s)))); } M.Y[na] = Y0; M.Y[iL] = Y1; return; } // chodník vystúpi pod vozovku už nad brehom
    let i0 = -1, i1 = -1; for (let i = na; i <= iL; i++) if (U[i] >= Z.od && U[i] <= Z.presne) { if (i0 < 0) i0 = i; i1 = i; } if (i0 < 0 || i1 <= i0) return; const sm = Math.sign(U[i1] - U[i0]);
    const spoj = (i, sA, yA, gA, sB, yB, gB) => { const l = sB - sA; if (l < 0.5) return; const t = (V[i][2] - sA) / l, t2 = t * t, t3 = t2 * t; M.Y[i] = (2 * t3 - 3 * t2 + 1) * yA + (t3 - 2 * t2 + t) * gA * l + (3 * t2 - 2 * t3) * yB + (t3 - t2) * gB * l; };
    const y = (i) => oblukVyska(Z, U[i]) - h0, g = (i) => oblukSklon(Z, U[i]) * sm;
    for (let i = na; i <= iL; i++) { if (i < i0) spoj(i, 0, Y0, -a.g, V[i0][2], y(i0), g(i0)); else if (i > i1) spoj(i, V[i1][2], y(i1), g(i1), L, Y1, b.g); else M.Y[i] = y(i); }
  }
  /** koľaj na tom istom moste pod vozovkou (Prístavný most): ide dlhšie popri osi cesty v páse, kde by sa vedľa nej nezmestila */
  spolocny(M, S) {
    const R = S.filter((r) => r[6] === 1), o = []; if (!R.length || M.L < 40) return o; let rad = [];
    for (let i = 0; i <= M.B.length; i++) { const p = M.B[i]; let n = null; if (p) { const a = M.B[Math.max(0, i - 1)], b = M.B[Math.min(M.B.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; for (const r of R) { const dx = r[2] - r[0], dz = r[3] - r[1], m = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((p[0] - r[0]) * dx + (p[1] - r[1]) * dz) / (m * m))); if (Math.hypot(r[0] + dx * k - p[0], r[1] + dz * k - p[1]) > M.w / 2 + 1.5 || Math.abs((dx * (b[0] - a[0]) + dz * (b[1] - a[1])) / (m * l)) < 0.966) continue; n = { s: p[2], t: r[4] + (r[5] - r[4]) * k }; break; } }
      if (n) rad.push(n); else { if (rad.length > 5) o.push(...rad); rad = []; } }
    return o;
  }
  /** mosty tesne za sebou (koľaj a hneď za ňou cesta): zdvihnutý most klesá pred sebou plynule, najviac 7,5 %, a mosty aj nájazdy v tom istom smere sa mu prispôsobia, aby medzi nimi nevznikla jama */
  zaSebou(M) {
    const { V, na } = M, n = V.length, iL = n - 1 - M.nb, S = 0.075, smer = (P, a, b) => { const A = P[Math.max(0, a)], B = P[Math.min(P.length - 1, b)], l = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1; return [(B[0] - A[0]) / l, (B[1] - A[1]) / l]; };
    M.hr = [0, 1].map((e) => { const k = e ? iL : na, d = e ? smer(V, k - 1, k) : smer(V, k, k + 1), z = e ? 1 : -1; return { p: V[k], y: M.Y[k], dx: d[0] * z, dz: d[1] * z, N: e ? M.Lb : M.La, k: V[e ? n - 1 : 0] }; }); if (M.w < 9) return;
    const P0 = M.pocita, K = []; M.pocita = 1; for (const k of this.susedia(M)) { if (k === M || k.w < 9 || k.x0 > M.x1 + 60 || k.x1 < M.x0 - 60 || k.z0 > M.z1 + 60 || k.z1 < M.z0 - 60) continue; if (!k.pocita) this.profil(k); if (k.hr && k.up > 2) for (const h of k.hr) if (h.N >= 1) K.push(h); } /* koniec napojený na iný most svoj nájazd nemá, nesmie zdvihnúť most, na ktorý sa pripája */
    // vlastný skrátený nájazd, na ktorom už začína ďalší most
    if (M.up > 2) for (const h of M.hr) if (h.N < APP - 5 && (this.susedia(M)).some((k) => k !== M && k.w >= 9 && this.vOb(k, h.k) && this.vzd(k.V, h.k) < 12)) K.push(h); M.pocita = P0;
    if (!K.length) return; const Y = M.Y.slice(); V.forEach((p, i) => { let d = null; for (const h of K) { const x = p[0] - h.p[0], z = p[1] - h.p[1], s = x * h.dx + z * h.dz, y = h.y - S * s; if (s < 0.5 || y <= Y[i] || Math.abs(x * h.dz - z * h.dx) > 10 + s * 0.12) continue; d = d || smer(V, i - 1, i + 1); if (Math.abs(d[0] * h.dx + d[1] * h.dz) > 0.85) Y[i] = y; } });
    // zdvihnutá časť prechádza do zvyšku plynulo; keď by zlom vznikol až na konci nájazdu, ostane pôvodný tvar
    const zd = (i) => Y[i] > M.Y[i] + 0.05; for (const [a, b, c] of [[1, n, 1], [n - 2, -1, -1]]) for (let i = a; i !== b; i += c) if (zd(i - c)) Y[i] = Math.max(Y[i], Y[i - c] - (S + 0.01) * Math.abs(V[i][2] - V[i - c][2]));
    const vl = M.up > 2; for (const [e, i] of [[0, 0], [1, n - 1]]) if (Y[i] - M.Y[i] > 1.2 && !(M.hr[e].N < APP - 5) && !vl) return; M.Y = Y;
  }
  /** prudký zlom na nájazde (priepasť alebo násyp v teréne pred mostom) sa rozloží na celú dĺžku nájazdu */
  miernyNajazd(M) {
    const { V, na } = M, iL = V.length - 1 - M.nb; for (const [i0, ik, N] of [[na, 0, M.La], [iL, V.length - 1, M.Lb]]) { if (N < 40 || i0 === ik ) continue; const sg = Math.sign(ik - i0), d = (i) => Math.abs(V[i][2] - V[i0][2]); let mx = 0; for (let i = i0; i !== ik; i += sg) { let j = i + sg; while (j !== ik && d(j) - d(i) < 12) j += sg; if (d(j) - d(i) > 6) mx = Math.max(mx, Math.abs(M.Y[j] - M.Y[i]) / (d(j) - d(i))); }
      const y0 = M.Y[i0], y1 = M.Y[ik], pr = Math.abs(y1 - y0) / N, E = 0.2; if (mx < 0.14 || pr / (1 - E) > mx - 0.01) continue;
      for (let i = i0 + sg; i !== ik; i += sg) { const t = d(i) / N, f = t < E ? t * t / (2 * E * (1 - E)) : t > 1 - E ? 1 - (1 - t) ** 2 / (2 * E * (1 - E)) : (t - E / 2) / (1 - E); M.Y[i] = y0 + (y1 - y0) * f; } }
  }
  /** most napojený na iný most: krátky zjazd z vysokej estakády dostane miernejší sklon aj s násypom za ním a nad podjazdmi sa mostovka po napojení znova zdvihne */
  poSpojeni(M, spoj, prek) {
    const { V, L, na } = M, iL = V.length - 1 - M.nb;
    if (M.w >= 4 && (spoj[0] === null) !== (spoj[1] === null)) { const z = spoj[0] === null ? 1 : 0, y0 = spoj[z], yk = z ? M.Y[na] : M.Y[iL], N = z ? M.La : M.Lb, d = (p) => (z ? L - p[2] : p[2]); if ((y0 - yk) / L > 0.12 && N > 20) { const i = z ? 0 : V.length - 1, g = Math.max(0.08, (y0 - M.Y[i]) / (L + N - 6)); V.forEach((p, k) => { const s = d(p); if (s > 0) { const r = y0 - g * s - M.Y[k]; if (r > -1.5) M.Y[k] += r > 1.5 ? r : (r + 1.5) ** 2 / 6; } }); } }
    // podjazdy: mostovka stúpa najviac 7 %; napojené konce ostávajú na mieste
    const vy = (s) => { let i = na + 1; while (i < iL && V[i][2] < s) i++; const a = V[i - 1], b = V[i]; return M.Y[i - 1] + (M.Y[i] - M.Y[i - 1]) * (s - a[2]) / Math.max(0.01, b[2] - a[2]); }, S = M.w < 4 ? 0.3 : 0.07, Q = M.pod.concat(prek).filter((q) => q.t + q.H - vy(q.s) > 0.8); if (!Q.length) return;
    // vyššie miesta spája priamka, aby sa cesta medzi nimi neprepadala
    const H = []; for (const b of [[0, M.Y[na]], ...Q.map((q) => [q.s, Math.min(q.t + q.H, M.Y[na] + S * q.s, M.Y[iL] + S * (L - q.s))]).sort((a, b) => a[0] - b[0]), [L, M.Y[iL]]]) { while (H.length > 1) { const [a, c] = H.slice(-2); if ((c[1] - a[1]) * (b[0] - a[0]) <= (b[1] - a[1]) * (c[0] - a[0])) H.pop(); else break; } H.push(b); }
    let D = V.map((p, i) => { const s = p[2]; if (s <= 0 || s >= L) return 0; let k = 1; while (k < H.length - 1 && H[k][0] < s) k++; const a = H[k - 1], b = H[k]; return Math.max(0, a[1] + (b[1] - a[1]) * (s - a[0]) / Math.max(0.01, b[0] - a[0]) - M.Y[i]); });
    for (let k = 0; k < 6; k++) D = D.map((v, i) => (i <= na || i >= iL ? 0 : (D[i - 1] + 2 * v + D[i + 1]) / 4)); V.forEach((p, i) => { M.Y[i] += D[i]; });
    M.rez = []; for (const q of M.pod) { const y = vy(q.s) - q.H; if (q.t > y + 0.05 && q.t < y + 4) M.rez.push({ ...q, y }); }
  }
  /** koľko výškových dlaždíc pod mostom je už načítaných: kým chýbajú, výšky sú len odhad */
  vysky(M) { const T = this.land.t; let n = 0; for (let i = Math.floor(T.tx(M.x0, Z)); i <= Math.floor(T.tx(M.x1, Z)); i++) for (let j = Math.floor(Math.min(T.ty(M.z0, Z), T.ty(M.z1, Z))); j <= Math.floor(Math.max(T.ty(M.z0, Z), T.ty(M.z1, Z))); j++) { const q = T.d.get(Z + '/' + i + '/' + j); if (q && q.ok === 1) n++; } return n; }
  /** tvar mostov ako text: keď sa zmení, treba ich nakresliť znova */
  podpis(Ms) { return Ms.map((M) => M.c + M.V.length + ':' + M.na + ':' + (M.Yk || M.Y).map((y) => Math.round(y * 20)).join()).join('|'); }
  /** mosty, ktoré zasahujú do štvorca */
  okolo(ts, x0, z0, x1, z1) { return this.vOkoli(ts, x0, z0, x1, z1).map((M) => this.profil(M)); }
  vOkoli(ts, x0, z0, x1, z1) { return this.z(ts).filter((M) => M.x1 > x0 && M.x0 < x1 && M.z1 > z0 && M.z0 < z1); }

  /** výška terénu pri moste: násyp pod nájazdom, voľný priestor pod mostovkou, zárez pre cestu popod */
  teren(x, z, h, Ms) {
    const h0 = h; // nájazd má prednosť pred zárezmi a svahmi susedných mostov
    for (const M of Ms) {
      if (x < M.x0 || x > M.x1 || z < M.z0 || z > M.z1) continue; const { V, Y, L, w } = M, FL = w / 2 + 1.5; let lo = -1e9, hi = 1e9, bd = 1e9, by = 0, dk = 1e9, naj = false;
      for (let i = 1; i < V.length; i++) { const a = V[i - 1], b = V[i], dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1e-9; let k = ((x - a[0]) * dx + (z - a[1]) * dz) / l2; const most = a[2] >= -0.01 && b[2] <= L + 0.01, kk = k < 0 ? 0 : k > 1 ? 1 : k, d = Math.hypot(a[0] + dx * kk - x, a[1] + dz * kk - z); if (d > 26) continue; const y = Y[i - 1] + (Y[i] - Y[i - 1]) * kk, s = a[2] + (b[2] - a[2]) * kk;
        if (most) { if (d < w / 2 + 2.2 && k >= 0 && k <= 1) dk = Math.min(dk, y - 0.02 - Math.min(M.th + 0.5, Math.max(0, Math.min(s, L - s) - Math.min(2.6, L * 0.2)) * 1.1)); continue; }
        if (w < 4) continue; const konA = i < V.length - 1 && Math.abs(b[2]) < 0.01 && k > 1, konB = Math.abs(a[2] - L) < 0.01 && k < 0, zac = (i === 1 && k < 0) || (i === V.length - 1 && k > 1); if (zac) continue;
        let e; if (konA || konB) { const f = (konA ? k - 1 : -k) * Math.sqrt(l2), lat = Math.sqrt(Math.max(0, d * d - f * f)); e = Math.max(0, lat - FL) / 1.6 + Math.max(0, f - Math.min(2.6, L * 0.2)) * 1.1; } else e = Math.max(0, d - FL) / 1.6; const o = s < 0 ? -s : s - L; if (e <= 0 && !(o > 15 && Math.abs(y - h0) < 0.35)) naj = true; /* nájazd, ktorý už ide po teréne, môže klesnúť popod ďalší most */
        const La = s < 0 ? M.La : M.Lb, tol = 3 * sm(La - 24, La, o); if (y - e - tol > lo) lo = y - e - tol; if (y + e + tol < hi) hi = y + e + tol; if (d < bd) { bd = d; by = y; } }
      if (naj) return Math.max(lo, Math.min(hi, h0)); if (lo > hi) h = bd < FL + 1 ? by : (lo + hi) / 2; else if (h < lo) h = Math.max(h, Math.min(lo, this.strop(M, x, z, h0))); else if (h > hi) h = hi; if (dk < h) h = dk;
      for (const q of M.rez) { let D = 1e9, sD = 0; const dq = Math.hypot(q.x - x, q.z - z), RR = Math.min(REZ, q.x - M.x0, M.x1 - q.x, q.z - M.z0, M.z1 - q.z); if (dq > RR) continue; for (let i = 1; i < q.P.length; i++) { const a = q.P[i - 1], b = q.P[i], dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))), X = a[0] + dx * k, Q = a[1] + dz * k, d = Math.hypot(X - x, Q - z); if (d < D) { D = d; sD = Math.hypot(X - q.x, Q - q.z); } } let m = q.y + Math.max(0, sD - w / 2 - 4) * 0.09 + Math.max(0, D - q.w / 2 - 1.4) * 0.95; for (const r of q.siet || []) { const [d, g] = this.naCiare(r, x, z); if (g < 1e8) m = Math.min(m, Math.max(q.y + Math.max(0, g - w / 2 - 4) * 0.09, h0 - Math.max(0, REZ - g) * 0.1) + Math.max(0, d - r.w / 2 - 1.4) * 0.95); } m = Math.max(m, h0 - (RR - dq) * Math.max(0.1, (q.t - q.y + 0.6) / (RR - 12))); /* cesta do kopca: zárez sa na konci plynule stratí v teréne */ if (m < h) h = m; }
    }
    return h;
  }
  /** po násypoch a zárezoch trate: nájazd na most dostane späť svoju výšku, aby na mostovku nadväzoval bez stupňa */
  najazd(x, z, h, Ms, S, st = 2.5) {
    // zárez cesty popod most nesmie podhrabať koniec nájazdu: vozovka v teréne siaha ešte jedno políčko siete pod mostovku
    let c0 = 0, c1 = 0, c2 = 0; for (const M of Ms) {
      if (M.w < 4 || x < M.x0 || x > M.x1 || z < M.z0 || z > M.z1) continue; const { V, Y, L, w } = M, FL = w / 2 + 1.5; let v = -1e9, cesta = false; const HR = Math.max(1.2, Math.min(st * 1.45, L * 0.3)), kon = HR > 1.2 && !M.pod.some((q) => this.vzd(q.P, [x, z]) < q.w / 2 + 0.6) ? HR : 1.2;
      for (let i = 1; i < V.length; i++) { const a = V[i - 1], b = V[i]; if (a[2] >= -0.01 && b[2] <= L + 0.01) continue; const dx = b[0] - a[0], dz = b[1] - a[1], l2 = dx * dx + dz * dz || 1e-9; let k = ((x - a[0]) * dx + (z - a[1]) * dz) / l2; if ((i === 1 && k < 0) || (i === V.length - 1 && k > 1)) continue; const pod = (Math.abs(b[2]) < 0.01 && k > 1) || (Math.abs(a[2] - L) < 0.01 && k < 0), f = pod ? (k > 1 ? k - 1 : -k) * Math.sqrt(l2) : 0; if (f > Math.max(3, kon)) continue; k = Math.max(0, Math.min(1, k)); const yk = pod && f > 1.2 ? Math.min(this.bod(M, x, z)[1], Y[i - 1] + (Y[i] - Y[i - 1]) * k) - 0.06 : Y[i - 1] + (Y[i] - Y[i - 1]) * k - (pod ? 0.02 : 0);
        const d = Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z), s = a[2] + (b[2] - a[2]) * k, o = s < 0 ? -s : s - L; if (d > 24 || o > 60) continue; const lat = Math.sqrt(Math.max(0, d * d - f * f)), e = Math.max(0, lat - FL) / 1.6 + Math.max(0, f - kon) * 1.1, y = yk - e - 3 * sm(36, 60, o); if (y > v) { v = y; cesta = e <= 0; }
        if (lat <= FL && f <= kon && o < 45) { const q = 1 / (o + 0.6) ** 2 / (1 + lat * lat * 0.3); c0 += q; c1 += q * yk; c2 = Math.max(c2, 1 - sm(18, 45, o)); } }
      if (!M.kol || v <= h) continue; const [d, y] = this.kKolaji(S, x, z); if (d < 4.2 || v - y < 1.5) continue; h = cesta ? v : Math.max(h, Math.min(v, y - 0.4 + (d - 4.2) * 1.3, this.strop(M, x, z, h))); }
    // vozovka tesne za mostom má posledné slovo, aj keď vedľa stojí lávka alebo ďalší most
    if (c0 > 0 && !(S.length && this.kKolaji(S, x, z)[0] < 4.2)) h += (c1 / c0 - h) * c2;
    return h;
  }
  /** mosty okolo bodu, ktoré už majú výšky */
  pri(x, z) { const c = this.land.ch.get(Math.floor(x / 200) + ',' + Math.floor(z / 200)); if (c && c.mz) return c.mz; /* presne tie, ktoré sú tu nakreslené */ if (this.zi !== this.zm) { this.zi = this.zm; this.mr = new Map(); for (const l of this.c.values()) for (const M of l) if (M.Y) for (let i = Math.floor(M.x0 / 100); i <= Math.floor(M.x1 / 100); i++) for (let j = Math.floor(M.z0 / 100); j <= Math.floor(M.z1 / 100); j++) { const k = i + ',' + j; if (!this.mr.has(k)) this.mr.set(k, []); this.mr.get(k).push(M); } } return this.mr.get(Math.floor(x / 100) + ',' + Math.floor(z / 100)) || []; }
  /** výška mostovky pre auto: o = bod v osi cesty aj so smerom, x, z = koleso; cesta popod most má iný smer, preto na ňu nevyskočí */
  auto(o, x, z, pesi) {
    const N = []; for (const M of this.pri(o.x, o.z)) { if (o.x < M.x0 || o.x > M.x1 || o.z < M.z0 || o.z > M.z1) continue; const V = M.V, r = M.rampa || 0; let D = pesi ? Math.max(1.6, M.w / 2 + 1.2) : 1.6, je = false; for (let i = 1; i < V.length; i++) { const a = V[i - 1], c = V[i]; if (c[2] < -0.5 - r || a[2] > M.L + 0.5 + r) continue; const dx = c[0] - a[0], dz = c[1] - a[1], l = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((o.x - a[0]) * dx + (o.z - a[1]) * dz) / (l * l))), d = Math.hypot(a[0] + dx * k - o.x, a[1] + dz * k - o.z), s = a[2] + (c[2] - a[2]) * k; if (d >= D || s < -0.3 - r || s > M.L + 0.3 + r || (Math.abs(dx * o.tx + dz * o.tz) / l < 0.75 && !(pesi && d < 1 && (s < 2 || s > M.L - 2)))) continue; D = d; je = true; } if (!je) continue; const e = this.bod(M, x, z); if (e[2] > -0.6 - r && e[2] < M.L + 0.6 + r) N.push([Math.max(0, D - M.w / 2 - (pesi ? 1.2 : 0.3)), e[1]]); } // chodník vedľa cesty na spoločnom moste
    return this.vrch(N, 0.5);
  }
  /** mostovka pod bodom auta, ktoré šoféruje hráč: ide kdekoľvek po šírke cesty a hocijako natočené, preto rozhoduje miesto a výška, nie vzdialenosť od osi ako v auto().
   *  y = výška auta (1e8 a viac = ešte ju nemá, vtedy rozhodne smer tx, tz), kr = most, na ktorom auto práve je: jeho mostovka platí, aj keď sa medzitým prepočítala vyššie. Vráti { y, kr } alebo null */
  kolo(x, z, y, tx, tz, kr = null) {
    let n = null; for (const M of this.pri(x, z)) {
      const r = (M.rampa || 0) + 0.5; if (M.w < 2.6 /* lávka pre peších */ || !M.V || !(M.Yk || M.Y) || x < M.x0 || x > M.x1 || z < M.z0 || z > M.z1) continue; const e = this.bod(M, x, z); if (e[0] > M.w / 2 + kraj(M.c) + 0.35 || e[2] < -r || e[2] > M.L + r) continue; const h = e[1] + 0.05;
      if (y >= 1e8) { const V = M.V; let i = 1; while (i < V.length - 1 && V[i][2] < e[2]) i++; const dx = V[i][0] - V[i - 1][0], dz = V[i][1] - V[i - 1][1]; if (Math.abs(dx * tx + dz * tz) < 0.75 * Math.hypot(dx, dz)) continue; } else if (h > y + 1.8 && !(kr && kr === M.kr)) continue;
      if (!n || h > n.y) n = { y: h, kr: M.kr }; } return n;
  }
  /** bod leží na vozovke, ktorá ide popod koniec mosta alebo tesne vedľa jeho násypu: pri šikmom podjazde do nej násyp zasahuje, auto cezeň prejde po svojej ceste */
  podjazd(x, z) { for (const M of this.pri(x, z)) { if (!M.dole || !(M.Yk || M.Y) || x < M.x0 || x > M.x1 || z < M.z0 || z > M.z1) continue; const e = this.bod(M, x, z); if (e[0] > M.w / 2 + 16 || e[2] < -30 || e[2] > M.L + 30) continue; if (e[0] < M.w / 2 + 0.5 && (e[2] < 0 || e[2] > M.L)) return false; /* auto je na nájazde */ const K = [M.B[0], M.B[M.B.length - 1]]; for (const c of M.dole) if (x > c.b[0] - 8 && x < c.b[1] + 8 && z > c.b[2] - 8 && z < c.b[3] + 8 && this.vzd(c.P, [x, z]) < c.w / 2 + 0.6 && !K.some((k) => this.vzd(c.P, k) < 1.5) /* vlastný nájazd mosta */) return true; } return false; }
  /** mapa má niektoré mosty zapísané dvakrát: platí horný z tých, ktoré sú rovnako blízko */
  vrch(N, m) { if (!N.length) return null; const d = Math.min(...N.map((q) => q[0])); return Math.max(...N.filter((q) => q[0] < d + m).map((q) => q[1])) + 0.05; }
  /** najbližší bod na moste alebo nájazde: [vzdialenosť, výška, poloha] */
  bod(M, x, z) { let D = 1e9, y = 0, s = 0; const V = M.V, Y = M.Yk || M.Y; for (let i = 1; i < V.length; i++) { const a = V[i - 1], b = V[i], dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))), d = Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z); if (d < D) { D = d; y = Y ? Y[i - 1] + (Y[i] - Y[i - 1]) * k : 0; s = a[2] + (b[2] - a[2]) * k; } } return [D, y, s]; }
  /** ako bod(), ale do 8 m za koncom mosta meria od predĺženej osi, nie od posledného bodu */
  bokom(M, x, z) { const e = this.bod(M, x, z), V = M.V, n = V.length - 1; for (const [a, b] of [[V[1], V[0]], [V[n - 1], V[n]]]) { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1e-9, f = ((x - b[0]) * dx + (z - b[1]) * dz) / l; if (Math.abs(e[2] - b[2]) < 0.01 && f > 0 && f < 8) return [Math.abs((x - b[0]) * dz - (z - b[1]) * dx) / l, e[1], e[2]]; } return e; }
  /** výška vozovky pre auto na úseku mosta f; null = most ešte nie je pripravený */
  vyska(f, x, z) { const N = []; for (const q of this.pri(x, z)) { const e = this.bod(q, x, z), r = (q.rampa || 0) + 1.1; if (e[0] < 4 && e[2] > -r && e[2] < q.L + r) N.push([Math.max(0, e[0] - q.w / 2 - 0.3), e[1]]); } return this.vrch(N, 0.5); }
  /** stojí bod na moste, nájazde alebo tesne pri nich? */
  naMoste(Ms, x, z, od = 4.5) { return Ms.some((M) => x > M.x0 && x < M.x1 && z > M.z0 && z < M.z1 && this.bod(M, x, z)[0] < M.w / 2 + od); }

  /** poloha v prerušovanej čiare cesty na teréne v mieste q, meraná v smere mosta (0 = začiatok čiarky); null = cesta tu čiaru nemá */
  faza(M, q, P) {
    let n = null, D = 0.8; for (const f of M.ces || []) for (const g of f.r) { let s = f.uz && f.uz[0] ? -7 : 0; for (let i = 2; i < g.length; i += 2) { const x = g[i - 2], z = g[i - 1], dx = g[i] - x, dz = g[i + 1] - z, l = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((q.x - x) * dx + (q.z - z) * dz) / (l * l))), d = Math.hypot(x + dx * k - q.x, z + dz * k - q.z); if (d < D) { D = d; const e = s + l * k; n = dx * q.tx + dz * q.tz > 0 ? e : P / 3 - e; } s += l; } }
    return n === null ? null : ((n % P) + P) % P;
  }

  // ------------------------------------------------------------ kreslenie
  * kresli(grp, Ms, ox, oz, inC) {
    let t0 = performance.now(); const dost = () => performance.now() - t0 > 1.3;
    const b = new Builder(), cesty = new Map(), net = this.land.net, PB = [], priehl = [];
    for (const M of Ms) { if (dost()) { yield; t0 = performance.now(); }
      const { V, Y, L, w, c, th } = M, R = w / 2 + kraj(c), W = R + (w >= 4 ? 0.55 : 0.2), velka = w >= 8, pesi = w < 4; const mostik = M.rampa || 0, E = w >= 10 ? estakada(this, M) : null, uE = E ? usekPB(M, this.land.t) : null, vE = (s) => uE && s > uE[0] && s < uE[1], ZAB = zabradliePB(M, this.land.t) || OCEL; if (E && E.M === M) PB.push([E, this.podpery(M).filter((p) => p.kr)]);
      const KO = this.land.segs(M.x0, M.z0, M.x1, M.z1);
      // rady bodov: most s malým presahom na nájazdy, pri lávke aj rampy
      const Q = []; V.forEach((p, i) => { const pr = p[2] < 0 ? -p[2] : p[2] > L ? p[2] - L : 0; if (pr > 0.01 && pr > (mostik ? M.rampy[p[2] < 0 ? 0 : 1][0] + 0.01 : 0)) return; const y = (M.Yk || Y)[i]; const a = V[Math.max(0, i - 1)], e = V[Math.min(V.length - 1, i + 1)], l = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1; Q.push({ x: p[0], z: p[1], y, s: p[2], n: M.niz && M.niz[i] ? 0.03 : 0, tx: (e[0] - a[0]) / l, tz: (e[1] - a[1]) / l }); }); if (Q.length < 2) continue;
      if (!mostik) for (const [k, sg] of [[0, -1], [Q.length - 1, 1]]) { const q = Q[k], n = Q[k - sg], g = (q.y - n.y) / (Math.abs(q.s - n.s) || 1), o = 1.1; const u = { ...q, x: q.x + q.tx * sg * o, z: q.z + q.tz * sg * o, y: q.y + Math.max(-0.08, Math.min(0.08, g)) * o - 0.03, s: q.s + sg * o }; if (sg < 0) Q.unshift(u); else Q.push(u); }
      const P = (q, o, y) => [q.x - q.tz * o - ox, q.y + y, q.z + q.tx * o - oz], tyc = (a, e, hw, hh, nx, nz, col) => { const A = (v, i, j) => [v[0] + nx * i * hw, v[1] + j * hh, v[2] + nz * i * hw]; b.quad(A(a, 1, -1), A(e, 1, -1), A(e, 1, 1), A(a, 1, 1), col); b.quad(A(e, -1, -1), A(a, -1, -1), A(a, -1, 1), A(e, -1, 1), col); b.quad(A(a, 1, 1), A(e, 1, 1), A(e, -1, 1), A(a, -1, 1), col); };
      // prierez: rímsa, bok nosnej dosky, spodok
      const pr = [[R, 0.0], [R, 0.17], [W, 0.17], [W, -0.42], [W - 0.28, -0.42], [W - (pesi ? 0.25 : 1.15), -(pesi ? 0.5 : 0.62)], [W - (pesi ? 0.3 : 1.35), -(pesi ? 0.55 : th)]], fa = [BET, BET, BET, BE3, BE2, BE2]; let vz = 0;
      // známy most: poloha v jeho osi, pod vozovkou má vysoký oceľový nosník
      const zn = M.zn, uV = zn ? (s) => { let i = 1; while (i < V.length - 1 && V[i][2] < s) i++; const A = V[i - 1][2], B = V[i][2]; return zn.U[i - 1] + (zn.U[i] - zn.U[i - 1]) * (s - A) / Math.max(0.01, B - A); } : null, hlb = (s) => { if (!zn || pesi) return pr[6][1]; const u = uV(s); return u >= zn.Z.od && u <= zn.Z.do ? -zn.Z.nosnik : pr[6][1]; };
      const zv = (p, q, sd, plne) => { // zábradlie; pri veľkých cestách aj zvodidlo
        const nx = -p.tz * sd, nz = p.tx * sd, l = Math.hypot(q.x - p.x, q.z - p.z), d = pesi ? 1.6 : 2.4; if (l < 0.2) return; if (this.zaznam) this.zaznam.push([M, (p.x + q.x) / 2 - (p.tz + q.tz) / 2 * (W - 0.16) * sd, (p.z + q.z) / 2 + (p.tx + q.tx) / 2 * (W - 0.16) * sd, (p.y + q.y) / 2]); /* pre skúšku mosty-tvar.mjs */ const o = (W - 0.16) * sd, A = (t, off, y) => { const a = P(p, off, y), e = P(q, off, y); return [a[0] + (e[0] - a[0]) * t, a[1] + (e[1] - a[1]) * t, a[2] + (e[2] - a[2]) * t]; };
        if (plne) { for (const [y, h, s] of [[1.22, 0.035, 0.035], [0.78, 0.018, 0.02], [0.42, 0.018, 0.02]]) tyc(P(p, o, y), P(q, o, y), s, h, nx, nz, ZAB); const n = Math.max(1, Math.round(l / d)); for (let i = 0; i < n; i++) { const a = A((i + 0.5) / n, o, 0.7); b.box(a[0], a[1], a[2], 0.06, 1.05, 0.06, ZAB, Math.atan2(-p.tz, p.tx)); } }
        if (velka) { const g = (R - 0.18) * sd; tyc(P(p, g, 0.68), P(q, g, 0.68), 0.045, 0.15, nx, nz, ZVOD); const n = Math.max(1, Math.round(l / 3)); for (let i = 0; i < n; i++) { const a = A((i + 0.5) / n, g + 0.1 * sd, 0.36); b.box(a[0], a[1], a[2], 0.1, 0.74, 0.07, OCEL, Math.atan2(-p.tz, p.tx)); } } };
      // kde sa mosty stretávajú v rovnakej výške (križovatka, zjazd), nejde zábradlie ani obrubník cez vozovku druhého mosta
      // cesta na teréne, do ktorej most ústi (križovatka tesne za ním): zábradlie, obrubník aj zvodidlo sa skončia pred jej krajom
      const DO = (M.dole || []).filter((c) => c.w >= 4), vCeste = (x, z, y, tx, tz) => { if (pesi || !DO.length) return false; let t = null; for (const c of DO) { if (x < c.b[0] - 9 || x > c.b[1] + 9 || z < c.b[2] - 9 || z > c.b[3] + 9) continue; for (let i = 1; i < c.P.length; i++) { const a = c.P[i - 1], b = c.P[i], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1e-9, k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (l * l))), kr = Math.abs(dx * tz - dz * tx) / l; if (Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z) > c.w / 2 + (kr > 0.4 ? 1.3 : 0.15)) continue; if (t === null) t = this.ter(x, z); if (Math.abs(t - y) < 1.6) return true; if (Math.abs(t - y) < 4) { const e = this.bod(M, x, z)[2]; if (e < 15 || e > L - 15) return true; } } } return false; };
      const VS = [...new Set([...Ms, ...(this.susedia(M))])].filter((k) => k !== M && k.Y && k.x0 < M.x1 && k.x1 > M.x0 && k.z0 < M.z1 && k.z1 > M.z0), SM = VS.filter((k) => k.w >= 4 || pesi), naInom = (p, q, sd) => { const x = (p.x + q.x) / 2 - (p.tz + q.tz) / 2 * (W - 0.16) * sd, z = (p.z + q.z) / 2 + (p.tx + q.tx) / 2 * (W - 0.16) * sd, y = (p.y + q.y) / 2; return SM.some((k) => { if (x < k.x0 || x > k.x1 || z < k.z0 || z > k.z1) return false; const e = this.bod(k, x, z); return e[0] < k.w / 2 + kraj(k.c) - 0.15 && Math.abs(e[1] - y) < 1.4; }) || vCeste(x, z, y, (p.tx + q.tx) / 2, (p.tz + q.tz) / 2); };
      // chodník popri ceste na spoločnom moste: medzi nimi ostane obrubník, zábradlie je len na vonkajšom kraji chodníka
      const SL = VS.filter((k) => k.w >= 4 === pesi), spolu = (p, q, sd) => { if (!SL.length) return false; const sx = (p.x + q.x) / 2, sz = (p.z + q.z) / 2, y = (p.y + q.y) / 2, x = sx - (p.tz + q.tz) / 2 * (W - 0.16) * sd, z = sz + (p.tx + q.tx) / 2 * (W - 0.16) * sd; return SL.some((k) => { if (x < k.x0 - 8 || x > k.x1 + 8 || z < k.z0 - 8 || z > k.z1 + 8) return false; const e = pesi ? this.bokom(k, x, z) : this.bod(k, x, z), o = pesi ? 8 : 1; if (e[0] > k.w / 2 + kraj(k.c) + (pesi ? 0.95 : 0.6) || e[2] < -o || e[2] > k.L + o || Math.abs(e[1] - y) > 0.9) return false; const D = (pesi ? this.bokom(k, sx, sz) : this.bod(k, sx, sz))[0]; return pesi ? e[0] < D : D >= w / 2; }); };
      // chodník o kúsok ďalej od cesty (medzera do metra): zábradlie má len cesta a medzeru zakryje doska
      const okraj = (k) => k.w / 2 + kraj(k.c) + 0.55, vedla = (p, q, sd) => { if (!pesi) return null; const x = (p.x + q.x) / 2 - (p.tz + q.tz) / 2 * W * sd, z = (p.z + q.z) / 2 + (p.tx + q.tx) / 2 * W * sd, y = (p.y + q.y) / 2; return SL.find((k) => { if (x < k.x0 || x > k.x1 || z < k.z0 || z > k.z1) return false; const e = this.bod(k, x, z), g = e[0] - okraj(k); return g > -0.2 && g < 1 && e[2] > 0 && e[2] < k.L && Math.abs(e[1] - y) < 0.7 && e[0] < this.bod(k, (p.x + q.x) / 2, (p.z + q.z) / 2)[0]; }) || null; };
      const doska = (p, q, sd, k) => { const h = (a) => { const e = this.bod(k, a.x - a.tz * W * sd, a.z + a.tx * W * sd), g = Math.max(0.02, e[0] - okraj(k) + 0.04), A = P(a, W * sd, 0.165), B = P(a, (W + g) * sd, 0); B[1] = e[1] + 0.165; return [A, B]; }, [a, c] = h(p), [d, e] = h(q); b.quad(a, d, e, c, BET); b.quad(c, e, d, a, BET); };
      // dva jazdné pásy tesne vedľa seba: v strede je jedno zábradlie, kreslí ho ten s menšou začiatočnou súradnicou
      const dvojca = (p, q, sd) => { if (pesi) return false; const x = (p.x + q.x) / 2 - (p.tz + q.tz) / 2 * (W - 0.16) * sd, z = (p.z + q.z) / 2 + (p.tx + q.tx) / 2 * (W - 0.16) * sd, y = (p.y + q.y) / 2; return VS.some((k) => { if (k.w < 4 || (k.V[0][0] - V[0][0] || k.V[0][1] - V[0][1]) >= 0 || x < k.x0 || x > k.x1 || z < k.z0 || z > k.z1) return false; const e = this.bod(k, x, z); return e[2] > 0 && e[2] < k.L && Math.abs(e[1] - y) < 0.5 && Math.abs(e[0] - okraj(k) + 0.16) < 1.2 && this.bod(k, (p.x + q.x) / 2, (p.z + q.z) / 2)[0] > e[0] + w / 3; }); };
      const medzi = (p, q, t) => { const o = {}; for (const k of ['x', 'z', 'y', 's', 'tx', 'tz']) o[k] = p[k] + (q[k] - p[k]) * t; return o; }, kusy = (p, q) => { if (!VS.length && !DO.length) return [[p, q]]; const n = Math.max(1, Math.ceil(Math.hypot(q.x - p.x, q.z - p.z) / 1.4)), o = []; for (let i = 0; i < n; i++) o.push([i ? medzi(p, q, i / n) : p, i < n - 1 ? medzi(p, q, (i + 1) / n) : q]); return o; };
      // čiary na moste nadväzujú na čiary cesty z oboch strán: začnú v rovnakej polohe a mierne sa natiahnu alebo skrátia
      let cA = 0, cK = 1; if (w >= 6.5) { const PP = w > 9 ? 18 : 9, ko = (s) => Q.reduce((a, q) => (Math.abs(q.s - s) < Math.abs(a.s - s) ? q : a)), a = this.faza(M, ko(0), PP), e = this.faza(M, ko(L), PP), d0 = Q[0].s; if (a !== null || e !== null) { const z = a ?? e - L; if (a !== null && e !== null) { let T = e - a; T += Math.round((L - T) / PP) * PP; if (T > L * 0.6 && T < L * 1.6) cK = T / L; } cA = z + d0 * cK + PP * 2 / 3; } }
      for (let i = 1; i < Q.length; i++) { if (dost()) { yield; t0 = performance.now(); }
        const p = Q[i - 1], q = Q[i], mx = (p.x + q.x) / 2, mz = (p.z + q.z) / 2, l = Math.hypot(q.x - p.x, q.z - p.z); vz += l; if (!inC(mx, mz)) continue; if (pesi && SM.some((k) => { if (k.w < 4 || mx < k.x0 || mx > k.x1 || mz < k.z0 || mz > k.z1) return false; const e = this.bokom(k, mx, mz); return e[0] < k.w / 2 && e[2] > -8 && e[2] < k.L + 8 && Math.abs(e[1] - (p.y + q.y) / 2) < 1.4; })) continue; /* lávka končí pri kraji cesty */ if (pesi && [0, 0.5, 1].some((t) => { const x = p.x + (q.x - p.x) * t, z = p.z + (q.z - p.z) * t, y = p.y + (q.y - p.y) * t; return this.vProfile(KO, x, z, y, W + 1.7, 2.6) || this.vProfile(KO, x, z, y, W + 1.7, 5, p); })) continue; /* cez koľaj ani pozdĺž nej sa vo výške vlaku nestavia nič; služobný chodník na železničnom moste má mapa až na koľaji */ const mt = vozovka(c); let r = cesty.get(c); if (!r) cesty.set(c, (r = { p: [], n: [], u: [], m: mt }));
        for (const [v, o, t] of [[p, -R, 0], [p, R, 0], [q, R, 1], [p, -R, 0], [q, R, 1], [q, -R, 1]]) { r.p.push(...P(v, o, 0.045 - v.n)); /* kde leží na hlavnom moste, je o tri centimetre nižšie: vidno len vozovku a čiary hlavného mosta */ r.n.push(0, 1, 0); r.u.push(o < 0 ? 0 : 1, (cA + (vz - l + l * t) * cK) / mt.userData.P); }
        if (vE((p.s + q.s) / 2)) continue; // estakáda má vlastný nosník, zvodidlá aj steny
        const bok = (p, q, sd, k0, k1) => { for (let k = k0; k < k1; k++) { const [o0, y0] = pr[k - 1], [o1, y1] = pr[k], dno = k === pr.length - 1, u = [P(p, o0 * sd, y0), P(q, o0 * sd, y0), P(q, o1 * sd, dno ? hlb(q.s) : y1), P(p, o1 * sd, dno ? hlb(p.s) : y1)]; if (sd > 0) u.reverse(); b.quad(...u, fa[k - 1]); } }, KU = kusy(p, q), pres = !mostik && Q.length > 3 && (i === 1 || i === Q.length - 1); // krátky presah za koniec mosta je bez zábradlia, inak by sa tam lámalo a zdvojovalo
        for (const sd of [-1, 1]) { const vol = KU.map(([a, e]) => { if (naInom(a, e, sd)) return 0; if (spolu(a, e, sd) || dvojca(a, e, sd)) return 2; const k = vedla(a, e, sd); if (k) { doska(a, e, sd, k); return 2; } return 1; }); /* 2 = bez zábradlia */ if (vol.every((v) => v === 1)) { bok(p, q, sd, 1, pr.length); if (!pres) zv(p, q, sd, true); continue; } bok(p, q, sd, 4, pr.length); for (let z = 0, j = 1; j <= KU.length; j++) if (vol[j] !== vol[z]) { if (vol[z]) { bok(KU[z][0], KU[j - 1][1], sd, 1, 4); if (!pres) zv(KU[z][0], KU[j - 1][1], sd, vol[z] === 1); } z = j; } }
        const e = pr[pr.length - 1]; b.quad(P(p, -e[0], hlb(p.s)), P(q, -e[0], hlb(q.s)), P(q, e[0], hlb(q.s)), P(p, e[0], hlb(p.s)), BE3); // spodok vidno zdola
      }
      if (velka) for (let i = 1; i < V.length; i++) { const f = (j) => { const a = V[Math.max(0, j - 1)], e = V[Math.min(V.length - 1, j + 1)], l = Math.hypot(e[0] - a[0], e[1] - a[1]) || 1; return { x: V[j][0], z: V[j][1], y: Y[j], tx: (e[0] - a[0]) / l, tz: (e[1] - a[1]) / l }; }, s = (V[i - 1][2] + V[i][2]) / 2; if ((s < 0 && s > -26) || (s > L && s < L + 26)) if (inC((V[i - 1][0] + V[i][0]) / 2, (V[i - 1][1] + V[i][1]) / 2)) for (const sd of [-1, 1]) if (!naInom(f(i - 1), f(i), sd)) { const A = f(i - 1), E = f(i), n = KO.length || DO.length ? Math.ceil(Math.hypot(E.x - A.x, E.z - A.z) / 1.4) : 1, vol = (q) => { const g = (R - 0.18) * sd; return !vCeste(q.x - q.tz * g, q.z + q.tx * g, q.y, q.tx, q.tz) && !this.vProfile(KO, q.x - q.tz * g, q.z + q.tx * g, q.y + 0.6, 2.6, 3); }; let od = -1; /* na priecestí je zvodidlo prerušené */ for (let j = 0; j <= n; j++) { const v = n === 1 || (j < n && vol(medzi(A, E, j / n)) && vol(medzi(A, E, (j + 1) / n))); if (n === 1) { zv(A, E, sd, false); break; } if (v && od < 0) od = j; if (!v && od >= 0) { zv(medzi(A, E, od / n), medzi(A, E, j / n), sd, false); od = -1; } } } }
      const na = (s) => { let i = 1; while (i < Q.length - 1 && Q[i].s < s) i++; const p = Q[i - 1], q = Q[i], t = (s - p.s) / (q.s - p.s || 1); return { x: p.x + (q.x - p.x) * t, z: p.z + (q.z - p.z) * t, y: p.y + (q.y - p.y) * t, tx: q.tx, tz: q.tz }; };
      // schodisko na konci lávky: stupne na šikmej doske
      if (pesi && M.rampy) for (const e of [0, 1]) { const [D, g] = M.rampy[e]; if (g < 0.4 || D < 0.5) continue; const n = Math.round(D * g / 0.17), k = D / n; for (let i = 0; i < n; i++) { const q = na(e ? L + (i + 0.5) * k : -(i + 0.5) * k); if (inC(q.x, q.z)) b.box(q.x - ox, q.y + 0.02, q.z - oz, k * 0.98, 0.17, 2 * R - 0.04, BET, Math.atan2(-q.tz, q.tx)); } }
      // opory s krídlami
      if (!mostik) for (const [s, sg] of [[0, -1], [L, 1]]) { const q = na(s); if (!inC(q.x, q.z) || ((sg < 0 ? M.La : M.Lb) < 1 && w >= 4 && q.y - this.ter(q.x, q.z) > 9.5)) continue; /* spoj dvoch mostov vysoko nad zemou nemá oporu */ const ry = Math.atan2(-q.tz, q.tx), H = Math.max(1.5, Math.min(9, q.y - Math.max(this.ter(q.x, q.z) - 6, this.podTunel(q.x, q.z, M.w / 2 + 6)))), hr = 1.0, k = [q.x + q.tx * sg * 0.35 - ox, q.z + q.tz * sg * 0.35 - oz]; let kol = false; for (let o = -W; !kol && o <= W; o += Math.min(1.2, W / 2)) kol = this.vProfile(KO, k[0] + ox - q.tz * o, k[1] + oz + q.tx * o, q.y, 2.3, H + 5.2); if (!kol) for (const c of M.dole || []) { if (q.x < c.b[0] - W - 2 || q.x > c.b[1] + W + 2 || q.z < c.b[2] - W - 2 || q.z > c.b[3] + W + 2 || [c.P[0], c.P[c.P.length - 1]].some((p) => Math.hypot(p[0] - q.x, p[1] - q.z) < 1.5)) continue; /* cesta, ktorá na most nadväzuje */ for (let o = -W; !kol && o <= W; o += Math.min(1.2, W / 2)) { const x = k[0] + ox - q.tz * o, z = k[1] + oz + q.tx * o; kol = this.vzd(c.P, [x, z]) < c.w / 2 + 0.9 && (q.y - this.ter(x, z) > 3 || M.pod.some((r) => r.P === c.P)); } if (kol) break; } if (kol) continue; /* opora nesmie stáť v koľaji ani na vozovke, ktorá ide popod koniec mosta */ b.box(k[0], q.y - 0.4 - H / 2, k[1], hr, H, 2 * W - 0.1, BE2, ry); if (pesi) continue;
        for (const sd of [-1, 1]) { if (naInom(q, { ...q, x: q.x + q.tx * sg * 3, z: q.z + q.tz * sg * 3 }, sd)) continue; const o = (W - 0.2) * sd, kr = (d) => { const x = q.x + q.tx * sg * d - q.tz * o, z = q.z + q.tz * sg * d + q.tx * o; return (!net || net.near(x, z, 6) > 2.7) && this.bod(M, x, z)[0] > w / 2 + 0.2 && !SM.some((k) => { const e = this.bod(k, x, z); return e[0] < k.w / 2 + 0.2 && Math.abs(e[1] - q.y) < 1.4; }); }; let l = Math.min(5, 1.8 + H * 0.4); /* krídlo nesmie ležať cez koľaj ani cez vozovku */ while (l > 0.4 && ![0.6, 0.6 + l / 2, 0.6 + l].every(kr)) l -= 0.4; if (l <= 0.4) continue; const x = q.x + q.tx * sg * (l / 2 + 0.6) - q.tz * o - ox, z = q.z + q.tz * sg * (l / 2 + 0.6) + q.tx * o - oz; b.box(x, q.y - 1.35, z, l, 3.0, 0.38, BET, ry); } }
      // piliere: poloha a tvar z jedného zoznamu, podľa ktorého narážajú aj autá (M.piliere)
      for (const p of this.podpery(M)) { const q = p.q; if (!inC(q.x, q.z)) continue; const H = p.y1 - p.y0; if (pesi) { b.rod([q.x - ox, p.y0, q.z - oz], [q.x - ox, p.y1, q.z - oz], 0.2, OCEL, 8); continue; }
        const ry = Math.atan2(-q.tz, q.tx), hlav = p.T.length > 1 && !p.T[0][0] && p.T[0][1]; if (hlav) { const s = Math.min(W - 0.9, Math.abs(p.T[0][1]) + p.T[0][3] / 2 + 0.25); b.box(q.x - ox, p.y1 - 0.45, q.z - oz, Math.max(1.5, p.T[0][2] + 0.2), 0.9, 2 * s, BET, ry); }
        for (const [u, v, l, s, okr] of p.T) { const x = q.x + q.tx * u - q.tz * v - ox, z = q.z + q.tz * u + q.tx * v - oz, h = hlav ? 0.8 : 0; if (okr) b.rod([x, p.y0, z], [x, p.y1 - h, z], l / 2, BE2, 14); else b.box(x, p.y0 + (H - h) / 2, z, l, H - h, s, BE2, ry); } }
      // vysoké mosty s dlhými poľami majú pod vozovkou komorový nosník
      if (M.komora) { const o = Math.min(3.4, W - 1.4), n = Q.map((q) => q.s >= 0 && q.s <= L && q.x > ox - 12 && q.x < ox + 212 && q.z > oz - 12 && q.z < oz + 212 ? -this.nosnik(M, q) : 0); for (let i = 1; i < Q.length; i++) { const p = Q[i - 1], q = Q[i], k = n[i - 1], l = n[i]; if (!k || !l || vE((p.s + q.s) / 2) || (k > hlb(p.s) - 0.05 && l > hlb(q.s) - 0.05) || !inC((p.x + q.x) / 2, (p.z + q.z) / 2)) continue; b.quad(P(p, o, hlb(p.s)), P(p, o, k), P(q, o, l), P(q, o, hlb(q.s)), BE2); b.quad(P(q, -o, hlb(q.s)), P(q, -o, l), P(p, -o, k), P(p, -o, hlb(p.s)), BE2); b.quad(P(p, -o, k), P(q, -o, l), P(q, o, l), P(p, o, k), BE3); } }
    }
    for (const [E, P0] of PB) { if (dost()) { yield; t0 = performance.now(); } priehl.push(...kresliPB(b, cesty.get(E.M.c), E, P0, ox, oz, inC)); }
    const pridaj = (g, m) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; o.userData.most = 1; grp.add(o); }; yield; if (!b.empty) pridaj(b.build(), this.land.deckM); yield;
    for (const r of cesty.values()) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(r.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(r.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(r.u, 2)); pridaj(g, r.m); }
    const sk = skloPB(priehl); if (sk) grp.add(sk);
  }
}
