// Drevársky závod v Pezinku (bývalý drevokombinát pri stanici): veľká hala so svetlíkmi, priečna hala, cez ktorú idú dve koľaje vlečky, červené a oblúkové haly na východe, kotolňa pod vysokým komínom, žeriavová dráha nad koľajou, plochy s autami, stĺpy zbúranej haly, halda triesok medzi stenami z kmeňov, sklad dreva a zelený závod na severe.
// Polohy, pôdorysy, výšky a farby striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0) a z OpenStreetMap, vyrába ich tools/pezinok-areal.py. Komín kreslí src/priemysel.js.
// Odhad: farby a okná stien, brány, tvar žeriava, farby áut a vnútro priečnej haly. V hre nie je názov ani logo firmy.
import * as THREE from 'three';
import { D } from './udaje-pezinok-areal.js';
import { novy, kv, hala, nadstavba, naStene } from './svit-areal.js';
import { kopy } from './sklad-dreva-pb.js';

const A0 = -27 * Math.PI / 180, CA = Math.cos(A0), SA = Math.sin(A0), KX = 111320 * Math.cos(48.276 * Math.PI / 180), KZ = 111200, OK = 0x2b363d, SI = 0xb9bfc0, SI2 = 0x858d90, TM = 0x474d50, BET = 0xb5b1a5, STE = 0xcbcdc6, HNE = 0x8a5a34;
const bod = (u, v) => [Math.round((17.265 + (u * CA - v * SA) / KX) * 1e7), Math.round((48.276 - (u * SA + v * CA) / KZ) * 1e7)];
const obd = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]], KOL = [[49.4, 57.9]]; /** otvor v priečnej hale pre dve koľaje vlečky [v, v] */
/** priečna hala: koľaje idú cez ňu, preto má steny s otvorom, strechu, spodok strechy a stĺpy */
function priecna({ b, svetla }, [x0, x1, z0, z1, h, g, f]) {
  const [p, r] = KOL[0], y = 5.8, k = [x0, x1, z0, z1]; for (const [a, c] of [[x0, x0 + 0.3], [x1 - 0.3, x1]]) { kv(b, a, c, g - 3, h, z0, p, STE); kv(b, a, c, g - 3, h, r, z1, STE); kv(b, a, c, g + y, h, p, r, STE); }
  for (const [a, c] of [[z0, z0 + 0.3], [z1 - 0.3, z1]]) kv(b, x0, x1, g - 3, h, a, c, STE); kv(b, x0, x1, h, h + 0.3, z0, z1, parseInt(f, 16)); kv(b, x0 + 0.3, x1 - 0.3, h - 0.2, h - 0.05, z0 + 0.3, z1 - 0.3, 0xd8d8d4);
  for (let z = z0 + 11.9; z < z1 - 2; z += 11.9) if (z < p - 1 || z > r + 1) { kv(b, (x0 + x1) / 2 - 0.25, (x0 + x1) / 2 + 0.25, g - 1, h, z - 0.25, z + 0.25, BET); kv(b, x0 + 0.3, x1 - 0.3, h - 1.3, h - 0.2, z - 0.15, z + 0.15, BET); }
  for (const i of [0, 1]) { for (const [a, c] of [[z0 + 1, p - 1], [r + 1, z1 - 1]]) naStene(b, k, i, a, c, h - 3, h - 1.2, OK); const w = i ? x1 : x0, s = i ? 1 : -1; for (const z of [p, r]) kv(b, Math.min(w, w + s * 3.8), Math.max(w, w + s * 3.8), g, g + y, z - 0.07, z + 0.07, HNE); svetla.push([w + s * 0.4, g + y + 0.7, (p + r) / 2, 0.4, 1.4]); } for (const i of [2, 3]) naStene(b, k, i, x0 + 1, x1 - 1, h - 3, h - 1.2, OK); for (const z of [30, 90]) svetla.push([(x0 + x1) / 2, h - 1.4, z, 5, 0.5]);
}
/** hala s oblúkom (n = 10) alebo sedlom (n = 2), hrebeň pozdĺž u */
function klenba({ b, svetla }, [x0, x1, z0, z1, e, r, g, f], n) {
  const c = parseInt(f, 16), m = (z0 + z1) / 2, R = (z1 - z0) / 2, Z = (i) => n === 2 ? z0 + i * R : m - Math.cos(i / n * Math.PI) * R, Y = (i) => e + (r - e) * (n === 2 ? (i === 1 ? 1 : 0) : Math.sin(i / n * Math.PI)); kv(b, x0, x1, g - 3, e, z0, z1, STE);
  for (let i = 0; i < n; i++) { b.quad([x1, Y(i + 1), Z(i + 1)], [x1, Y(i), Z(i)], [x0, Y(i), Z(i)], [x0, Y(i + 1), Z(i + 1)], c); b.tri([x0, e, m], [x0, Y(i + 1), Z(i + 1)], [x0, Y(i), Z(i)], STE); b.tri([x1, e, m], [x1, Y(i), Z(i)], [x1, Y(i + 1), Z(i + 1)], STE); }
  for (let x = x0 + 8; x < x1 - 6; x += 17) { naStene(b, [x0, x1, z0, z1], 3, x, x + 4.4, g, Math.min(e - 0.4, g + 4.6), SI2, 0.12); svetla.push([x + 2.2, Math.min(e, g + 5), z1 + 0.4, 0.8, 0.4]); }
}
/** žeriavová dráha s mostovým žeriavom nad koľajou vlečky */
function zeriav({ b, lampy }, X) {
  const g = 1.6, y = 11.3, z0 = -83, z1 = -58; for (const z of [z0, z1]) { kv(b, X(263), X(411), y, y + 1.1, z - 0.35, z + 0.35, HNE); for (let u = 264; u < 412; u += 12.2) { kv(b, X(u) - 0.3, X(u) + 0.3, g - 2, y, z - 0.3, z + 0.3, HNE); } }
  for (const u of [265.2, 267.8]) kv(b, X(u) - 0.35, X(u) + 0.35, y + 1.1, y + 2.6, z0 - 0.4, z1 + 0.4, HNE); kv(b, X(265), X(268), y + 2.6, y + 3.7, -72, -69, TM); kv(b, X(265.4), X(267.6), y - 1.6, y + 1, z1 - 3.6, z1 - 1.4, SI); b.rod([X(266.5), y + 2.6, -70.5], [X(266.5), y - 1.5, -70.5], 0.06, TM, 3); kv(b, X(265.7), X(267.3), y - 2.2, y - 1.5, -70.9, -70.1, 0xd9a516); lampy.push([X(300), y - 0.2, z1], [X(360), y - 0.2, z1]);
}
const FARBY = [0xe4e6e6, 0xdfe2e3, 0xe9eaea, 0xd2d6d8, 0xb9bec2, 0x3a4147, 0xe4e6e6, 0x5b6a78, 0x9c2f2c, 0xeceded, 0x8a9096, 0xe2e4e4];
/** nové autá na odstavných plochách: jedno telo pre všetky, jedno kreslenie */
function auta(X) {
  const P = []; for (const [u, v, g, t] of D.a) for (let i = 0; i < t.length; i++) if (t[i] === '1') P.push([X(u + i * 4.65 + 2.3), g / 10 + 0.02, v + 0.6]);
  const V = [], C = [], q = (a, b, c, d, s) => { for (const p of [a, b, c, a, c, d]) { V.push(...p); C.push(s[0], s[1], s[2]); } }, telo = (x0, x1, X0, X1, y0, y1, w0, w1, s, st) => { const a = [x0, y0, -w0], b = [x1, y0, -w0], c = [x1, y0, w0], d = [x0, y0, w0], e = [X0, y1, -w1], f = [X1, y1, -w1], g = [X1, y1, w1], h = [X0, y1, w1]; q(d, c, g, h, s); q(b, a, e, f, s); q(a, d, h, e, s); q(c, b, f, g, s); q(h, g, f, e, st); };
  telo(-1.6, 1.6, -1.6, 1.6, 0, 0.34, 0.8, 0.8, [0.05, 0.05, 0.06], [0.05, 0.05, 0.06]); telo(-2.05, 2.05, -2, 1.95, 0.3, 0.85, 0.86, 0.84, [1, 1, 1], [1, 1, 1]); telo(-1.9, 1, -1.5, 0.35, 0.85, 1.45, 0.8, 0.64, [0.13, 0.16, 0.18], [1, 1, 1]);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(V, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.computeVertexNormals(); const o = new THREE.InstancedMesh(g, new THREE.MeshLambertMaterial({ vertexColors: true }), P.length), m = new THREE.Matrix4(), c = new THREE.Color(); P.forEach((p, i) => { o.setMatrixAt(i, m.makeTranslation(...p)); o.setColorAt(i, c.setHex(FARBY[(i * 7 + (i >> 3) * 5 + (i >> 6)) % FARBY.length])); }); o.receiveShadow = true; o.computeBoundingSphere(); return o;
}
/** halda triesok a zvyškov dreva podľa nameraných výšok */
function halda(b, X) { const [u0, v0, k, H] = D.h, F = [0xb18a5e, 0xaa8356, 0xb79064, 0xa58765], y = (i, j) => H[j][i] / 10 + 0.05; for (let j = 1; j < H.length; j++) for (let i = 1; i < H[j].length; i++) { const x = X(u0 + i * k), z = v0 + j * k, c = i > 16 ? [0x7f7a72, 0x78746d][(i + j) % 2] : F[(i * 5 + j * 3) % 4]; if (Math.max(y(i - 1, j - 1), y(i, j - 1), y(i, j), y(i - 1, j)) < 1) continue; b.quad([x - k, y(i - 1, j), z], [x, y(i, j), z], [x, y(i, j - 1), z - k], [x - k, y(i - 1, j - 1), z - k], c); } }
const DVOR = '#a9a698', HLINA = '#86694f', BETON = '#b6b4aa';
const CASTI = [
  { n: 'veľká hala', u: 251, v: 70, o: 0, plochy: [[obd(84, 425, 0, 140), DVOR]] }, { n: 'východné haly', u: 515, v: -10, o: 1, plochy: [[obd(420, 606, -76, 62), DVOR]] }, { n: 'kotolňa', u: 42, v: 185, o: 2, plochy: [] },
  { n: 'plochy so žeriavom', u: 280, v: -70, o: 3, plochy: [[obd(168, 414, -131, -84), BETON], [obd(168, 414, -73, -4), BETON], [obd(88, 168, -30, 0), DVOR]] }, { n: 'sklad dreva', u: -65, v: 20, o: 4, plochy: [[[[-208, -50], [-98, -51], [-92, -44], [-92, -6], [-208, -5]], HLINA], [obd(-72, 84, -74, 48), DVOR], [obd(-72, 84, 60, 136), DVOR]] },
  { n: 'severný závod', u: 262, v: -240, o: 5, plochy: [[obd(150, 402, -326, -164), DVOR]] },
];
export const PEZINOK_AREAL = CASTI.map(({ n, u: mu, v: mv, o, plochy }) => {
  const X = (u) => u - mu, K = D.o[o].map((k) => [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10, k[6]]), pri = o === 0 ? K.find((k) => k[0] === X(360)) : null, W = (P) => P.map(([u, v]) => [X(u), v]), E = o === 1 ? D.e[0] : o === 4 ? D.e[1] : null, e = E && [X(E[0]), X(E[1]), E[2], E[3], E[4] / 10, E[5] / 10, E[6] / 10, E[7]], S = (o === 4 ? D.t : []).map(([u, v]) => [X(u), v]);
  const N = D.n.filter((q) => D.o[o].some((k) => k[0] - 1 <= q[0] + 1 && k[1] + 1 >= q[1] - 1 && k[2] - 1 <= q[2] + 1 && k[3] + 1 >= q[3] - 1)), kop = o === 4 ? D.k.map((k) => [X(k[0]), ...k.slice(1)]) : [], vs = [...K, ...(e ? [e] : [])], a = Math.min(...vs.map((k) => k[0]), ...plochy.flatMap(([P]) => P.map((p) => X(p[0])))), c = Math.max(...vs.map((k) => k[1]), ...plochy.flatMap(([P]) => P.map((p) => X(p[0])))), z0 = Math.min(...vs.map((k) => k[2]), ...plochy.flatMap(([P]) => P.map((p) => p[1]))), z1 = Math.max(...vs.map((k) => k[3]), ...plochy.flatMap(([P]) => P.map((p) => p[1])));
  return { nazov: 'Závod Pezinok, ' + n, druh: 'drevársky závod', p: bod(mu, 0), os: [CA, SA], podlazia: 1, nm: D.nm, zem: 0, dominanta: o === 0 ? 3500 : 2500, stred: [0, mv], obrys: obd(a, c, z0, z1), skryte: D.s.filter((q) => D.o[o].concat(E ? [E] : []).some((k) => q[0] >= k[0] - 2 && q[0] <= k[1] + 2 && q[1] >= k[2] - 2 && q[1] <= k[3] + 2)).map((q) => [X(q[0]), q[1]]),
    uzemia: plochy.map(([P]) => W(P)), povrch: plochy.map(([P, farba]) => ({ pts: W(P), farba, maska: '#000000' })),
    casti: [...K.filter((k) => k !== pri), ...(pri ? [[pri[0], pri[0] + 0.3], [pri[1] - 0.3, pri[1]]].flatMap(([x, y]) => [[x, y, pri[2], KOL[0][0]], [x, y, KOL[0][1], pri[3]]]).concat([[pri[0], pri[1], pri[2], pri[2] + 0.3], [pri[0], pri[1], pri[3] - 0.3, pri[3]]]) : []), ...(e ? [e] : []), ...kop.map(([u, v, L, l, r]) => { const [w, d] = r ? [l / 2, L / 2] : [L / 2, l / 2]; return [u - w, u + w, v - d, v + d]; }), ...S.map(([u, v]) => [u - 0.25, u + 0.25, v - 0.25, v + 0.25])].map((k) => k.slice(0, 4)),
    stropy: pri ? [[...pri.slice(0, 4), pri[4]]] : [],
    postav() {
      const q = novy(), { b } = q; for (const k of K) if (k === pri) priecna(q, k); else hala(q, k, K); for (const k of N) nadstavba(b, [X(k[0]), X(k[1]), k[2], k[3], k[4] / 10, k[5] / 10 + (pri && k[0] > 360 ? 0.3 : 0)]); if (e) klenba(q, e, o === 1 ? 10 : 2);
      if (o === 3) { zeriav(q, X); q.G.add(auta(X)); }
      if (o === 4) { for (const [u, v] of S) { kv(b, u - 0.25, u + 0.25, -1.5, 11.2, v - 0.25, v + 0.25, BET); kv(b, u - 0.5, u + 0.5, 10.1, 10.6, v - 0.3, v + 0.3, BET); } halda(b, X); q.G.add(kopy(kop.map((k) => [...k.slice(0, 5), k[5] + Math.max(0, k[6] / 10)]))); }
      return q;
    } };
});
