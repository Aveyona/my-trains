// Komíny 204 m a 120 m papierne Mondi SCP v Ružomberku podľa verejných fotografií. Poloha a výška vyššieho sú z OpenStreetMap a sedia s laserovým meraním. Haly, kotolne a nádrže kreslí mondi-areal.js. Osi: x = východ, z = juh.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { vystrazne } from '../../vystrazne.js';

const CE = 0xb3262b, BI = 0xe9e8e2, BET = 0xb4b3ac, SI = 0x9ba1a4, SI2 = 0x868d91, TM = 0x4d5356, P0 = [193326168, 490792557];

/** železobetónový komín: výška, polomer dole a hore, červené a biele pásy [od, do, farba], obslužné ochodze */
export function komin(b, x, z, H, r0, r1, pasy, ochodze) {
  const R = (y) => r1 + (r0 - r1) * Math.max(0, 1 - y / H) ** 1.35, valec = (y0, y1, a, c, col, n = 28) => b.geo(new THREE.CylinderGeometry(c, a, y1 - y0, n, 1, false), col, new THREE.Matrix4().setPosition(x, (y0 + y1) / 2, z));
  const K = [...new Set([-5, 0, H * 0.12, H * 0.25, H * 0.4, H, ...pasy.flatMap((p) => [p[0], p[1]])])].sort((p, q) => p - q);
  for (let i = 1; i < K.length; i++) { const m = (K[i] + K[i - 1]) / 2, p = pasy.find((q) => m > q[0] && m < q[1]); valec(K[i - 1], K[i], R(Math.max(0, K[i - 1])), R(K[i]), p ? p[2] : BET); }
  valec(H - 1.2, H + 0.4, r1 + 0.18, r1 + 0.18, 0x6f7376); valec(H + 0.4, H + 0.46, r1 * 0.78, r1 * 0.78, 0x1d1e1f); valec(-5, 1.4, r0 + 0.7, r0 + 0.7, 0x9d9a90);
  for (const y of ochodze) { const r = R(y) + 1.15, n = 20; valec(y - 0.14, y, r, r, SI2, n); for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, c = a + 2 * Math.PI / n, P = (t, h) => [x + Math.cos(t) * r, y + h, z + Math.sin(t) * r]; b.rod(P(a, 0), P(a, 1.15), 0.035, SI, 4); for (const h of [0.6, 1.15]) b.rod(P(a, h), P(c, h), 0.03, SI, 4); } }
  for (const e of [-0.28, 0.28]) for (let i = 1; i < K.length; i++) if (K[i] > 0) b.rod([x + e, Math.max(0, K[i - 1]), z - R(Math.max(0, K[i - 1])) - 0.3], [x + e, K[i], z - R(K[i]) - 0.3], 0.05, SI2, 4); // rebrík
  return ochodze.flatMap((y) => [0, 2.1, 4.2].map((a) => [x + Math.cos(a) * (R(y) + 1.2), y + 0.4, z + Math.sin(a) * (R(y) + 1.2), 0.5, 0.5]));
}
/** červené svetlá na ochodzi: štyri dookola, aby ich bolo vidno zo všetkých strán; Z = [[výška ochodze, polomer komína, bliká], …] */
const cervene = (b, Z) => vystrazne(Z.flatMap(([y, r, k]) => [0.6, 2.17, 3.74, 5.31].map((a) => { const x = Math.cos(a) * (r + 1.2), z = Math.sin(a) * (r + 1.2); b.box(x, y + 0.7, z, 0.12, 1.4, 0.12, SI2).box(x, y + 1.65, z, 0.5, 0.55, 0.5, 0x8e1512).box(x, y + 1.97, z, 0.6, 0.1, 0.6, TM); return [x, y + 1.65, z, k]; })));
const novy = () => ({ G: new THREE.Group(), b: new Builder(), o: new Mur(1.1), t: new Mur(0.62) }), stvorec = (r) => [[-r, -r], [r, -r], [r, r], [-r, r]];

export const komin204 = {
  nazov: 'Komín Mondi SCP 204 m', druh: 'továrenský komín', p: P0, os: [1, 0], podlazia: 1, nm: 484, dominanta: 14000, zem: 0,
  casti: [[-5.4, 5.4, -5.4, 5.4]], obrys: stvorec(5.6),
  postav() { const q = novy(); q.G.add(dymKomina(0, 204, 0, 2.9)); q.G.add(cervene(q.b, [[198, 3.3, 1], [150, 3.7, 1], [106, 4, 0]])); komin(q.b, 0, 0, 204, 5.3, 3.2, [[195, 204, CE], [190, 195, BI], [185.5, 190, CE], [181, 185.5, BI], [176.5, 181, CE], [161, 176.5, BI], [156.5, 161, CE], [152, 156.5, BI], [147.5, 152, CE], [117, 147.5, BI], [112.5, 117, CE], [108, 112.5, BI], [103.5, 108, CE], [99, 103.5, BI], [94.5, 99, CE]], [60, 106, 150, 198]); return { ...q, svetla: [] }; },
};

/** druhý komín, NEODSTRAŇOVAŤ: majiteľ hry potvrdil, že stojí a že miesto, červené svetlá aj dym sú správne (na leteckej snímke z roku 2018 ho nevidno) */
export const komin120 = {
  nazov: 'Komín Mondi SCP 120 m', druh: 'továrenský komín', p: [Math.round(P0[0] - 243.5 / 73000 * 1e7), Math.round(P0[1] + 65 / 111200 * 1e7)], os: [1, 0], podlazia: 1, nm: 481, dominanta: 9000, zem: 0,
  casti: [[-3.4, 3.4, -3.4, 3.4]], obrys: stvorec(3.6),
  postav() { const q = novy(), { b } = q; komin(b, 0, 0, 120, 3.3, 1.75, [[113, 120, CE], [108, 113, BI], [103, 108, CE], [60, 103, 0xc9c8c1], [55, 60, CE], [50, 55, BI], [45, 50, CE]], [52, 112]); q.G.add(dymKomina(0, 120, 0, 1.45, 4.5, 23, 78), cervene(b, [[112, 1.8, 1], [52, 2.4, 0]])); // dymí menej ako hlavný
    return { ...q, svetla: [] }; },
};
