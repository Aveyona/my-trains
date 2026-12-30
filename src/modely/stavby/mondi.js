// Areál papierní Mondi SCP v Ružomberku: komín 204 m a 120 m, dve kotolne, stará kotolňa a zásobníky podľa verejných fotografií a leteckých snímok.
// Poloha a výška hlavného komína a pôdorysy sú z OpenStreetMap, výška druhého komína z verejného zoznamu. Výšky kotolní a zásobníkov sú odhad. Osi: x = východ, z = juh.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { dymKomina } from '../../dym.js';
import { vystrazne } from '../../vystrazne.js';

const CE = 0xb3262b, BI = 0xe9e8e2, BET = 0xb4b3ac, SI = 0x9ba1a4, SI2 = 0x868d91, TM = 0x4d5356, ORA = 0xe07a26, KX = 73000, KY = 111200, P0 = [193326168, 490792557];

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

export const komin120 = {
  nazov: 'Komín Mondi SCP 120 m', druh: 'továrenský komín', p: [Math.round(P0[0] - 243.5 / KX * 1e7), Math.round(P0[1] + 65 / KY * 1e7)], os: [1, 0], podlazia: 1, nm: 481, dominanta: 9000, zem: 0,
  casti: [[-3.4, 3.4, -3.4, 3.4]], obrys: stvorec(3.6),
  postav() { const q = novy(), { b } = q; komin(b, 0, 0, 120, 3.3, 1.75, [[113, 120, CE], [108, 113, BI], [103, 108, CE], [60, 103, 0xc9c8c1], [55, 60, CE], [50, 55, BI], [45, 50, CE]], [52, 112]); q.G.add(dymKomina(0, 120, 0, 1.45, 4.5, 23, 78), cervene(b, [[112, 1.8, 1], [52, 2.4, 0]])); // dymí menej ako hlavný
    // stará kotolňa pri komíne: vysoký okrový blok s pásmi okien
    const A = 0.28, C = Math.cos(A), S = Math.sin(A), cx = -3.5, cz = 43, W = (u, v) => [cx + u * C + v * S, cz - u * S + v * C], kv = (u, v, y0, y1, w, d, c) => { const p = W(u, v); b.box(p[0], (y0 + y1) / 2, p[1], w, y1 - y0, d, c, A); }; kv(0, 0, -4, 44, 25, 26, 0xc4b67c); kv(0, 0, 44, 44.8, 25.8, 26.8, 0x8f8764); kv(-4, 2, 44.8, 49, 11, 14, 0xb3a56c); for (const y of [16, 24, 32, 39]) kv(0, 0, y, y + 1.7, 25.1, 26.1, 0x3b4750); for (const u of [-8.4, 0, 8.4]) kv(u, 0, -4, 44, 0.7, 26.4, 0xa99c68); kv(7, -8, 44.8, 48, 5, 5, SI);
    b.rod([0, 21, 3], [W(0, -13)[0], 21, W(0, -13)[1]], 1.3, SI, 14); return { ...q, svetla: [] }; },
};

export const kotolne = {
  nazov: 'Kotolne Mondi SCP', druh: 'priemyselný areál', p: [Math.round(P0[0] + 78 / KX * 1e7), P0[1]], os: [1, 0], podlazia: 6, nm: 484.6, dominanta: 6000, zem: 0,
  casti: [[-37, -18.5, -28, -1], [-44, -13, -1, 29], [13, 38, -50, -4], [12, 50, -4, 41]], obrys: [[-44, -50], [50, -50], [50, 41], [-44, 41]], stred: [0, 0], skryte: [[0, -17], [-28, 10], [-27, -15], [32, 15]],
  okolie: () => ({ budovy: [[193293000, 490809900, 9], [193286400, 490799800, 7], [193311800, 490802300, 6], [193284900, 490805200, 9, 'blue'], [193301000, 490801500, 9], [193330300, 490792600, 9], [193283200, 490798900, 9], [193323100, 490795900, 6], [193273700, 490803900, 6], [193293000, 490810700, 6], [193306400, 490789300, 7], [193291700, 490803400, 4], [193324000, 490792500, 4], [193326700, 490796000, 9], [193211300, 490795100, 9], [193291400, 490803100, 4], [193284500, 490804100, 9], [193287700, 490804300, 4], [193277900, 490805400, 9], [193288500, 490799700, 7], [193324100, 490795000, 4], [193210600, 490794900, 9], [193299600, 490800100, 9], [193273000, 490803800, 4], [193293900, 490812900, 9], [193300200, 490798700, 9], [193286500, 490804100, 4], [193324000, 490795600, 9], [193292500, 490810700, 9], [193306800, 490801300, 6], [193278900, 490804000, 9], [193291300, 490803500, 4], [193271300, 490803500, 4], [193301300, 490795000, 6], [193286600, 490805500, 9, 'blue'], [193272400, 490803700, 6], [193288400, 490805900, 9, 'blue'], [193307600, 490811500, 9], [193329900, 490791100, 9], [193277200, 490803700, 6], [193293300, 490810100, 6], [193313300, 490832800, 7], [193333400, 490804600, 9]].map(([x, y, h, f]) => ({ p: [x, y], poschodia: h, farba: f || 'white', valec: 1 })).concat([{ p: [193290270, 490792900], poschodia: 6, farba: 'beige' }]) }),
  postav() {
    const q = novy(), { b } = q, svetla = [], kv = (x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
    /** opláštenie z trapézového plechu: zvislé lišty a vodorovné spáry */
    const plast = (x0, x1, y0, y1, z0, z1, c, c2) => { kv(x0, x1, y0, y1, z0, z1, c); const nx = Math.round((x1 - x0) / 3.2), nz = Math.round((z1 - z0) / 3.2); for (let i = 0; i <= nx; i++) for (const z of [z0 - 0.05, z1 + 0.05]) b.box(x0 + (x1 - x0) * i / nx, (Math.max(0, y0) + y1) / 2, z, 0.16, y1 - Math.max(0, y0), 0.12, c2); for (let i = 0; i <= nz; i++) for (const x of [x0 - 0.05, x1 + 0.05]) b.box(x, (Math.max(0, y0) + y1) / 2, z0 + (z1 - z0) * i / nz, 0.12, y1 - Math.max(0, y0), 0.16, c2); kv(x0 - 0.3, x1 + 0.3, y1, y1 + 0.7, z0 - 0.3, z1 + 0.3, c2); };
    const pas = (x0, x1, y, z0, z1, h = 1.5) => kv(x0 - 0.09, x1 + 0.09, y, y + h, z0 - 0.09, z1 + 0.09, 0x36424b);
    const rura = (x, z, y0, y1, r, c) => { b.rod([x, y0, z], [x, y1, z], r, c, 14); };
    // sivá kotolňa pri komíne: 59 m, pred ňou nižšia strojovňa
    plast(-37, -18.5, -4, 59, -28, -1, SI, SI2); pas(-37, -18.5, 30, -28, -1); kv(-34, -22, 59.7, 63, -24, -9, SI2); for (const x of [-33, -24]) { rura(x, -31, 0, 52, 1.5, 0xb9bfc1); b.rod([x, 52, -31], [x, 54, -28], 1.5, 0xb9bfc1, 14); }
    plast(-44, -13, -4, 24, -1, 29, 0xa9aeb0, SI2); pas(-44, -13, 15, -1, 29); for (const [x, z] of [[-36, 8], [-36, 15], [-27, 10], [-27, 18], [-20, 14]]) { rura(x, z, 24, 28.5, 0.9, 0xd2d6d6); svetla.push([x, 24.9, z - 1.6, 0.4, 0.4]); }
    // nová kotolňa: 66 m, oranžový pruh pod strechou, tmavé potrubie na rohu
    plast(13, 38, -4, 66, -50, -4, 0xa7acae, SI2); kv(12.85, 38.15, 58, 65.4, -50.15, -3.85, ORA); kv(12.8, 38.2, 60.6, 62.4, -50.2, -3.8, BI); kv(17, 34, 66.7, 70, -42, -14, SI2); pas(13, 38, 36, -50, -4, 1.2); rura(39, -3.4, 0, 57, 0.75, 0x33383b); rura(12.2, -30, 0, 60, 1.1, 0xb9bfc1); for (const x of [19, 31]) { rura(x, -53.5, 0, 46, 1.9, 0xb9bfc1); b.rod([x, 46, -53.5], [x, 48.5, -50], 1.9, 0xb9bfc1, 14); }
    plast(12, 50, -4, 21, -4, 41, 0xb2b6b7, SI2); kv(11.9, 50.1, 18.6, 20.4, -3.9, 41.1, ORA); pas(12, 50, 9, -4, 41); for (const z of [6, 18, 30]) kv(22, 34, 21.7, 23.6, z - 2, z + 2, SI2);
    // dopravný most paliva a potrubný most medzi kotolňami
    b.rod([-18.5, 38, -14], [13, 44, -26], 1.5, 0x8fa39a, 6); for (const [x, y, z] of [[-6, 40, -18.7], [5, 42, -23]]) { b.rod([x - 1.6, 0, z], [x, y, z], 0.28, TM, 5).rod([x + 1.6, 0, z], [x, y, z], 0.28, TM, 5); }
    for (const z of [32, 33.4]) b.rod([-44, 7, z], [12, 7, z], 0.42, 0xc6cacb, 10); for (let x = -40; x < 12; x += 9) b.box(x, 3.4, 32.7, 0.3, 7, 2.4, TM);
    for (const [x, z] of [[-13, 20], [12, 0], [50, 20], [-44, 10]]) svetla.push([x, 8.5, z, 0.6, 0.6]);
    return { ...q, svetla };
  },
};
