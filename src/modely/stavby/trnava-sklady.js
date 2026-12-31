// Dielňa nákladných vozňov a nákladné sklady pri stanici Trnava: hala, do ktorej vedú tri koľaje, modrá hala, biely a sivý prístrešok nad koľajou, dva dlhé sklady s rampou, portálový žeriav, plechový sklad a obilné silo.
// Pôdorysy, výšky a sklony striech sú z laserového merania (© ÚGKK SR, CC BY 4.0), farby striech a plôch z leteckej snímky (© GKÚ Bratislava, NLC, CC BY 4.0).
// Odhad: steny, okná, brány, vnútro haly a prístreškov, tvar žeriava. V hre nie je názov ani logo firmy.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { kv, naStene, hala, mur } from './kostolany-areal.js';

const A = -35.6 * Math.PI / 180, CA = Math.cos(A), SA = Math.sin(A), LO0 = 17.5790, LA0 = 48.3662, KZ = 111200, KX = 111320 * Math.cos(LA0 * Math.PI / 180), NM = 147;
const OK = 0x2f3b40, SKLO = 0x5d7a86, TM = 0x43494b, OC = 0x7f878a, BET = 0xb5b1a5, HRD = 0x6b4a3a, SED = 0xb9c2c3, BRA = 0x4a6d78, MOD = 0x3f73a8, ZLT = 0xd9a516;
/** bod areálu (u na východ pozdĺž koľají, v na juh) ako zemepisné súradnice × 1e7 */
export const tskGeo = (u, v) => [Math.round((LO0 + (u * CA - v * SA) / KX) * 1e7), Math.round((LA0 - (u * SA + v * CA) / KZ) * 1e7)];
const valec = (b, x0, x1, y, z, r, c, n = 18) => b.rod([x0, y, z], [x1, y, z], r, c, n);
/** haly bez koľaje vnútri; polia ako v kostolany-areal.js, sik = pootočenie steny (meter na meter) */
const HALY = [
  // dielňa: južná prístavba, modrá hala na západe, sklady pri severnom plote
  { d: 0, H: [-276, -233, -145.8, -136], g: 148.3, e: 155.9, r: 155.9, c: 0xd6d5cb, s: 0x6f7675, ok: 'J' }, { d: 0, H: [-233, -212.5, -145.8, -136.4], g: 148.4, e: 156.2, r: 156.2, c: 0xd6d5cb, s: 0xdfe3da, ok: 'J', br: [['J', -223, 4, 4]] }, { d: 0, H: [-253.6, -250.4, -143.5, -135.7], g: 148.3, e: 158.3, r: 158.3, c: 0xcfcdc2, s: 0x8f9694 },
  { d: 0, H: [-296, -277.2, -162.5, -136.2], g: 148.2, e: 153.9, r: 154.6, os: 'v', c: 0xc9d0d0, s: MOD, ok: 'Z', br: [['J', -286.5, 5, 4.6]] }, { d: 0, H: [-295.4, -280.4, -172.4, -162.5], g: 148.2, e: 151.5, r: 152.6, os: 'u', c: 0xc6cbc8, s: 0x7c878a, ok: 'Z' },
  { d: 0, H: [-203.8, -184.4, -199.8, -191.4], g: 148.4, e: 154.8, r: 155.4, os: 'u', c: 0xc6c5ba, s: 0x8fa0a8, br: [['J', -198, 4, 3.8], ['J', -190, 4, 3.8]] }, { d: 0, H: [-182, -154.8, -199.8, -187.8], g: 148.5, e: 154.9, r: 156.1, os: 'u', c: 0xbfbfb3, s: 0x86969b, ok: 'V', br: [['J', -176, 4.4, 4], ['J', -162, 4.4, 4]] },
  // sklady s rampou
  { d: 1, H: [-94.6, -3.2, -25.7, -4.6], g: 148.7, e: 152.7, r: 156.7, os: 'u', c: 0xc9bfa8, s: 0x5b5d57, s2: 0xb58f5e, br: [...[-86, -70, -54, -38, -22, -9].flatMap((u) => [['S', u, 3, 2.8], ['J', u, 3, 2.8]]), ['Z', -15, 3.2, 3]] }, { d: 1, H: [-3.2, 13, -23.3, -8.6], g: 148.7, e: 156.9, r: 160, os: 'u', c: 0xd4c3b4, s: 0xb39a98, ok: 'SJ', br: [['J', 5, 2.4, 2.6]] },
  { d: 1, H: [13, 86.6, -25.7, -4.6], g: 148.7, e: 152.7, r: 156.7, os: 'u', c: 0xcfc9b8, s: 0xaab1b0, s2: 0xe9e6da, br: [...[20, 34, 48, 62, 78].flatMap((u) => [['S', u, 3, 2.8], ['J', u, 3, 2.8]]), ['V', -15, 3.2, 3]] },
  { d: 2, H: [17, 116, 40.2, 50.2], g: 147.6, e: 151.7, r: 153.2, os: 'u', c: 0xaeb8bb, s: 0x8fa9b2, sik: 0.026, br: [['J', 30, 4, 3.6], ['J', 52, 4, 3.6], ['J', 74, 4, 3.6], ['J', 96, 4, 3.6]] },
  // dvor pri sile
  { d: 2, H: [-45, -17.6, 60.4, 121], g: 147.2, e: 152.6, r: 153.8, os: 'v', c: 0xc3c8c6, s: 0xb4c3c8, ok: 'V', br: [['V', 72, 4.5, 4], ['V', 100, 4.5, 4]] }, { d: 2, H: [-3, 36.6, 91, 114.6], g: 147.3, e: 152.4, r: 153.4, os: 'u', c: 0xbdb4a2, s: 0x84685a, ok: 'S', br: [['S', 8, 4.5, 4], ['V', 103, 4.5, 4]] },
  { d: 2, H: [53.8, 117, 92, 99.6], g: 147.7, e: 153.4, r: 154.4, os: 'Zh', c: 0xb9b6a8, s: 0x8b8574 }, { d: 2, H: [53.8, 117, 99.6, 115], g: 147.7, e: 153.3, r: 155, os: 'u', c: 0xb9b6a8, s: 0x7d7a70, ok: 'J', br: [['V', 107, 4.5, 4.2], ['Z', 107, 4.5, 4.2]] },
  { d: 2, H: [10, 49, 66, 79], g: 147.6, e: 151.3, r: 152.3, os: 'u', c: 0xcac4b4, s: 0x9db4bd, ok: 'S', br: [['J', 20, 4, 3.2], ['J', 38, 4, 3.2]] }, { d: 2, H: [130.6, 139, 61.6, 80.6], g: 147.8, e: 154.5, r: 154.9, os: 'v', c: 0xb7ae9e, s: 0x5e4a44, br: [['J', 135, 3.6, 3.6]] },
];
/** hala alebo prístrešok nad koľajou: [u0, u1, v0, v1], g zem, e strecha, brány [stena, v], sikmo = uhol, stlpy = bez stien */
const KOLAJ = [
  { H: [-277.4, -212.4, -183.2, -145.8], g: 148.05, e: 159.6, c: 0xd9d8ce, s: 0x9aa5a3, br: [[1, -175.25], [1, -168.9], [1, -156.8]] },
  { H: [-206, -167.6, -186.1, -177.6], g: 148.05, e: 154.8, c: 0xe4e2d6, s: 0xf1ecdb, br: [[1, -182.85]] },
  { H: [-186, -165, -152.4, -143.2], g: 148.05, e: 154.6, c: 0, s: 0x93a0a2, stlpy: 1, sikmo: -0.17 },
];
const BR = 2.5, BV = 5.6;
/** hala s koľajou: steny s otvormi, strop, svietidlá, dve lode so svetlíkmi na veľkej hale */
function sKolajou({ b, svetla }, h) {
  const [x0, x1, z0, z1] = h.H, g = h.g - NM, e = h.e - NM; kv(b, x0 - 0.15, x1 + 0.15, e - 0.2, e + 0.15, z0 - 0.15, z1 + 0.15, h.s); kv(b, x0 + 0.1, x1 - 0.1, e - 0.34, e - 0.2, z0 + 0.1, z1 - 0.1, 0xffb0ff);
  if (h.stlpy) { for (let x = x0 + 0.4; x < x1; x += (x1 - x0 - 0.8) / 3) for (const z of [z0 + 0.3, z1 - 0.3]) b.box(x, (g - 1 + e) / 2, z, 0.28, e - g + 1, 0.28, TM); svetla.push([(x0 + x1) / 2, e - 0.4, (z0 + z1) / 2, 4, 0.4]); return; }
  const velka = e - g > 8; kv(b, x0 + 0.2, x1 - 0.1, g - 1, g - 0.07, z0 + 0.2, z1 - 0.2, 0x8d8a82); kv(b, x0, x0 + 0.3, g - 3, e - 0.2, z0, z1, h.c); kv(b, x0 + 0.3, x1, g - 3, e - 0.2, z0, z0 + 0.3, h.c); kv(b, x0 + 0.3, x1, g - 3, e - 0.2, z1 - 0.3, z1, h.c); let p = z0;
  for (const [, v] of h.br) { kv(b, x1 - 0.3, x1, g - 3, e - 0.2, p, v - BR, h.c); kv(b, x1 - 0.3, x1, g + BV, e - 0.2, v - BR, v + BR, h.c); kv(b, x1, x1 + 0.08, g + BV, g + BV + 0.3, v - BR, v + BR, TM); svetla.push([x1 + 0.4, g + BV + 0.6, v, 0.4, 1.2]); for (const o of [-1, 1]) if (!h.br.some(([, w]) => w !== v && (w - v) * o > 0 && Math.abs(w - v) < 6.8)) kv(b, x1, x1 + 2.2, g + 0.1, g + BV - 0.1, v + o * (BR + 0.1) - 0.06, v + o * (BR + 0.1) + 0.06, BRA); p = v + BR; }
  kv(b, x1 - 0.3, x1, g - 3, e - 0.2, p, z1, h.c); if (!velka) { for (const t of ['S', 'J']) naStene(b, h.H, t, x0 + 1, x1 - 1, e - 1.5, e - 0.7, SKLO); svetla.push([(x0 + x1) / 2, e - 0.5, (z0 + z1) / 2, 5, 0.4]); return; }
  naStene(b, h.H, 'V', z0 + 1, z1 - 1, e - 2.6, e - 0.8, SKLO); naStene(b, h.H, 'Z', z0 + 1, z1 - 1, e - 2.6, e - 0.8, SKLO);
  for (const [a, c] of [[-178, -169.6], [-160, -151.6]]) { const k = [x0 + 1.4, x1 - 3, a - S0[0][1], c - S0[0][1]]; kv(b, ...k.slice(0, 2), e, e + 2.8, k[2], k[3], SED); for (const t of ['S', 'J']) naStene(b, k, t, k[0] + 0.5, k[1] - 0.5, e + 0.9, e + 2.3, SKLO); kv(b, k[0] - 0.2, k[1] + 0.2, e + 2.8, e + 3.1, k[2] - 0.2, k[3] + 0.2, h.s); } // svetlíky nad loďami
  for (let x = x0 + 8; x < x1 - 4; x += 12) { kv(b, x - 0.15, x + 0.15, e - 1.3, e - 0.34, z0 + 0.3, z1 - 0.3, OC); for (const z of [-172.1, -162.8]) kv(b, x - 0.2, x + 0.2, g - 0.5, e - 0.4, z - S0[0][1] - 0.2, z - S0[0][1] + 0.2, BET); for (const z of [-172, -152]) svetla.push([x + 6, e - 1, z - S0[0][1], 3, 0.4]); }
  for (const [v0, v1] of [[-175.25, -174.75], [-168.85, -167.7], [-156.75, -156.3]]) { const X0 = x0 + 4.5, X1 = x1 - 1, w0 = v1 - S0[0][1], w1 = v0 - S0[0][1], pas = (o, w, y, c) => b.quad([X0, y, w0 + o + w], [X1, y, w1 + o + w], [X1, y, w1 + o - w], [X0, y, w0 + o - w], c); pas(0, 0.48, g - 0.055, 0x2b2e30); for (const o of [-1, 1]) { pas(o * 0.54, 0.06, g - 0.05, ZLT); pas(o * 1.75, 0.045, g - 0.06, 0xd8d6cc); } } // montážne jamy
  for (let i = 0; i < 9; i++) for (const [z, c, h] of [[z0 + 1.1, 0x5e7f8f, 1.9], [z1 - 1.1, 0x3d5a6b, 0.9]]) if (i % 3) kv(b, x0 + 5 + i * 6.4, x0 + 7.2 + i * 6.4, g - 0.1, g + h, z - 0.4, z + 0.4, c); // skrine a stoly
  for (const s of [-0.9, 0.9]) kv(b, x0 + 42 + s - 0.18, x0 + 42 + s + 0.18, g + 8, g + 8.9, z0 + 0.4, z1 - 0.4, ZLT); // mostový žeriav
}
const S0 = [[-235, -160], [0, 0], [80, 80]]; /** stredy troch častí v osiach areálu */
/** rad dvojkolesí na odkladacej koľaji */
const dvojkolesia = (b, u0, u1, v0, v1, g) => { const T = new THREE.CylinderGeometry(0.46, 0.46, 0.13, 10).rotateX(Math.PI / 2), n = Math.round((u1 - u0) / 1.15); for (let i = 0; i <= n; i++) { const x = u0 + (u1 - u0) * i / n, z = v0 + (v1 - v0) * i / n; for (const s of [-0.75, 0.75]) b.geo(T, HRD, new THREE.Matrix4().setPosition(x, g + 0.6, z + s)); b.rod([x, g + 0.6, z - 1], [x, g + 0.6, z + 1], 0.08, 0x5a4338, 5); } };
const stoziar = (q, u, v, g, h = 18) => { q.b.rod([u, g - 1, v], [u, g + h, v], 0.16, OC, 7); kv(q.b, u - 1.4, u + 1.4, g + h, g + h + 0.15, v - 0.5, v + 0.5, TM); for (const s of [-1, 0, 1]) kv(q.b, u + s - 0.25, u + s + 0.25, g + h - 0.35, g + h, v - 0.55, v + 0.55, SED); q.lampy.push([u, g + h - 0.4, v]); };
/** doplnky v osiach celého areálu a v metroch nad morom */
const DOPLNKY = [
  (q) => { // poschodová časť na severe, nádrže, dvojkolesia, múr pri koľajisku
    const { b } = q, D = [-276, -212.6, -193, -183.2]; kv(b, ...D.slice(0, 2), 145, 159.3, D[2], D[3], 0xdedccf); kv(b, D[0] - 0.12, D[1] + 0.12, 159.3, 159.65, D[2] - 0.12, D[3], 0xe6e5dc); kv(b, -257.4, -234.2, 159.65, 159.72, -192.7, -183.4, 0xa8483a); kv(b, -275.6, -261.4, 159.65, 159.72, -192.7, -183.4, 0x6f7a79); kv(b, -230, -213, 159.65, 159.72, -192.7, -183.4, 0x6f7a79); for (const [a, c] of [[-261.4, -257.6], [-233.8, -230]]) { kv(b, a, c, 159.3, 161.6, -193.1, -185.6, 0xd6d5cb); kv(b, a - 0.1, c + 0.1, 161.6, 161.75, -193.2, -185.5, 0x8f9694); }
    for (let i = 0; i < 3; i++) { const y = 149.6 + i * 3.4; for (let u = -274.5; u < -214; u += 3.1) naStene(b, D, 'S', u, u + 2, y, y + 1.7, OK); for (const t of ['V', 'Z']) naStene(b, D, t, -191.4, -185.2, y, y + 1.7, OK); } naStene(b, D, 'S', -246, -243.6, 148.2, 150.9, 0x5b6b57, 0.1); kv(b, -247, -242.6, 151.1, 151.3, -194.6, -193, OC);
    for (const v of [-126.8, -122.5]) { valec(b, -274.6, -263, 150, v, 1.55, 0xc4cac8); for (const u of [-272.5, -265]) kv(b, u - 0.25, u + 0.25, 147.5, 149, v - 1.3, v + 1.3, BET); } kv(b, -260.6, -256.4, 147.6, 150.4, -127.6, -122.8, 0xaeb8b0);
    dvojkolesia(b, -184, -160, -164.8, -165.4, 148.4); dvojkolesia(b, -234.4, -215.5, -129.9, -130, 148.2); dvojkolesia(b, -197, -187.6, -140.2, -141.8, 148.4); mur(b, [[-272, -111.3], [-215, -121.4], [-207, -122.6], [-180, -128.3], [-150, -137], [-131, -143.8]], 2.2, 147.9);
    kv(b, -147.2, -143.8, 147.6, 150.4, -192.4, -189, 0x7d5148); kv(b, -143.4, -140.8, 147.6, 150.6, -192.8, -188.8, 0xc3ced0); for (const [u, v] of [[-209, -190], [-152, -170], [-150, -146]]) stoziar(q, u, v, 148.4, 9);
  },
  (q) => { // rampy pred a za skladmi, svetlíky, portálový žeriav, zarážadlá, podvaly
    const { b } = q; for (const [a, c] of [[-233, -94.6], [86.6, 106]]) { kv(b, a, c, 145, 149.15, -25.8, -4.2, 0xa8a598); kv(b, a, c, 148.4, 149.2, -26, -25.4, BET); } kv(b, -94.6, 86.6, 145, 148.98, -4.8, -2.4, 0xa8a598); kv(b, -94.6, 86.6, 145, 148.68, -26.1, -25.6, BET); // rampa vo výške podlahy vozňa
    for (const [a, c] of [[-66.6, -9], [18, 67]]) { const k = [a, c, -17, -13]; kv(b, a, c, 156, 157.4, k[2], k[3], 0x9aa09c); for (const t of ['S', 'J']) naStene(b, k, t, a + 0.4, c - 0.4, 156.3, 157.2, SKLO); kv(b, a - 0.2, c + 0.2, 157.4, 157.6, k[2] - 0.3, k[3] + 0.3, 0x7f8683); }
    for (const [a, c] of [[-94.6, -3.2], [13, 86.6]]) for (let u = a + 3; u < c; u += 6) for (const [z, s] of [[-26, 1], [-2.6, -1]]) b.rod([u, 151.6, z + s * (s > 0 ? 0.3 : 2)], [u, 152.4, z], 0.05, TM, 4);
    { const F = 0x4f86b8, y = 159.4; for (const v of [20.8, 37]) { kv(b, -40, 60, 147, 147.45, v - 0.2, v + 0.2, HRD); for (const s of [-1, 1]) b.rod([-2.5 + s * 3.6, 147.7, v], [-2.5 + s * 1.3, y, v], 0.24, F, 7); kv(b, -6.6, 1.6, 147.45, 148.1, v - 0.35, v + 0.35, F); kv(b, -4.7, -0.3, 152.6, 152.9, v - 0.15, v + 0.15, F); } for (const u of [-3.9, -1.1]) kv(b, u - 0.3, u + 0.3, y, y + 1.4, 12.6, 38.6, F); kv(b, -4.4, -0.6, y + 1.4, y + 2, 29, 32.4, TM); for (const s of [-0.6, 0.6]) b.rod([-2.5 + s, y + 1.4, 30.2], [-2.5 + s * 0.5, 154.8, 30.2], 0.03, TM, 3); kv(b, -3.2, -1.8, 154.2, 154.8, 29.9, 30.5, ZLT); kv(b, -4.9, -2.9, 156.4, 158.8, 33.6, 35.8, 0xd6dad6); kv(b, -4.95, -2.85, 157.3, 158.4, 33.5, 35.9, OK); } // portálový žeriav stojí nad koľajou
    for (const [u, v] of [[133.2, 11.6], [217, 29.7]]) { kv(b, u - 0.2, u + 0.2, 147.6, 148.9, v - 1.3, v + 1.3, 0xb5482f); for (const s of [-0.9, 0.9]) b.rod([u, 148.6, v + s], [u + 1.6, 147.3, v + s], 0.08, TM, 5); }
    for (let u = -150; u < -16; u += u > -100 && u < -88 ? 14 : 5.2) kv(b, u, u + 3.9, 147.2, 148.4, 37.8 + 0.9, 40.1 + 0.4, u % 3 > 1 ? 0xa39d92 : 0x948f86); for (const [u, v] of [[-97, -3.2], [90, -7], [-160, 44], [-48, 44.6], [118, 44.8]]) stoziar(q, u, v, 147.5, 21);
  },
  (q) => { // obilné silo: dve betónové časti, strojovne na streche, nakladacia strieška
    const { b } = q, k1 = 0xcdc6b6, k2 = 0xc3bcab; kv(b, 140, 177, 144, 168.9, 62, 84, k1); kv(b, 139.8, 177, 168.9, 169.4, 61.8, 84.2, 0xdcd8cb); kv(b, 177, 201.6, 144, 171.6, 64, 84.4, k2); kv(b, 177, 201.8, 171.6, 172.9, 63.8, 64.2, k2); kv(b, 177, 201.8, 171.6, 172.9, 84.2, 84.6, k2); kv(b, 201.4, 201.8, 171.6, 172.9, 63.8, 84.6, k2); kv(b, 176.8, 177.2, 168.9, 172.9, 63.8, 84.6, k2); kv(b, 177.2, 201.4, 171.6, 171.68, 64.2, 84.2, 0xcfcabc);
    for (let u = 140; u <= 177.1; u += 4.62) for (const v of [61.75, 84]) kv(b, u - 0.3, u + 0.3, 146, 168.9, v, v + 0.25, 0xbab3a2); for (let u = 180; u <= 201; u += 4.2) for (const v of [63.75, 84.4]) kv(b, u - 0.3, u + 0.3, 146, 171.6, v, v + 0.25, 0xb2ab9a);
    for (const [u0, u1, v0, v1, y0, y1] of [[149.6, 155.2, 70, 80, 169.3, 172.2], [165.8, 171.2, 70, 80.2, 169.3, 172.2], [178.6, 183, 68, 72.4, 171.6, 174], [188, 198, 69.6, 81, 171.6, 176.9], [189.6, 196, 72, 79.6, 176.9, 179.6]]) { kv(b, u0, u1, y0, y1, v0, v1, 0xb7ac96); kv(b, u0 - 0.25, u1 + 0.25, y1, y1 + 0.2, v0 - 0.25, v1 + 0.25, 0x8a7a62); if (u1 - u0 > 5) for (const t of ['S', 'J']) naStene(b, [u0, u1, v0, v1], t, u0 + 0.8, u1 - 0.8, y1 - 1.6, y1 - 0.6, OK); }
    const S1 = [177, 201.6, 64, 84.4]; for (let y = 150; y < 170; y += 3.6) { for (const t of ['J', 'S']) for (const u of [184, 195]) naStene(b, S1, t, u, u + 1.8, y, y + 1.4, OK); for (const v of [68, 74, 80]) naStene(b, S1, 'V', v - 0.9, v + 0.9, y, y + 1.4, OK); }
    naStene(b, [140, 177, 62, 84], 'J', 154, 158, 147.8, 152, BRA); naStene(b, S1, 'J', 188, 191, 147.8, 150.6, BRA); kv(b, 196.5, 199, 146, 149, 84.4, 87, 0xb7ae9e);
    { b.rod([112, 148.9, 64.6], [100, 151.4, 64.6], 0.35, 0xd96a2b, 8); kv(b, 98.6, 105, 147.9, 149.6, 65, 67.6, 0xd96a2b); } for (const [u, v] of [[-10, 62], [60, 89], [126, 88]]) stoziar(q, u, v, 147.6, 9);
  },
];
const PAN = '#b3ac9b', DLA = '#9d998e', ASF = '#85837d', M0 = '#000000';
/** spevnené plochy bez stromov v osiach areálu: [obdĺžnik, farba]; zarastený pás medzi koľajami na juhu ostáva */
const PLOCHY = [
  [[[-279, -206, -206, -193.4], ASF], [[-298, -279, -174, -134], DLA], [[-212, -140, -201, -143], DLA], [[-280, -205, -136, -119.5], DLA]],
  [[[-240, 135, -3, 3], DLA], [[-240, 131, 3, 9.6], PAN], [[-240, 180, 13.8, 21.5], PAN], [[-200, 212, 22.6, 28], PAN], [[106, 126, -26, -3], DLA]],
  [[[17, 122, 38, 52], DLA], [[-17, 139, 60, 91], ASF], [[-46, 118, 90, 122], ASF], [[128, 206, 60, 96], DLA]],
];
const OBRYS = [[-300, -138, -207, -110], [-240, 220, -29, 42], [-47, 207, 38, 123]], SMER = { Z: 1, V: 1 };
/** tri časti areálu, aby sa z diaľky kreslila len tá, ktorú vidno */
export const TRNAVA_SKLADY = OBRYS.map((B, i) => {
  const [mu, mv] = S0[i], po = ([a, c, d, e]) => [a - mu, c - mu, d - mv, e - mv], roh = (r) => { const [a, c, d, e] = po(r); return [[a, d], [c, d], [c, e], [a, e]]; }, st = [], L = HALY.filter((h) => h.d === i).map((h) => ({ ...h, H: po(h.H), g: h.g - NM, e: h.e - NM, r: h.r - NM, br: (h.br || []).map(([t, x, ...z]) => [t, x - (SMER[t] ? mv : mu), ...z]) })), K = i ? [] : KOLAJ.map((h) => ({ ...h, H: po(h.H), br: (h.br || []).map(([s, v]) => [s, v - mv]) }));
  for (const h of K) { const [x0, x1, z0, z1] = h.H; if (h.stlpy) continue; st.push([x0, x0 + 0.3, z0, z1], [x0, x1, z0, z0 + 0.3], [x0, x1, z1 - 0.3, z1]); let p = z0; for (const v of [...h.br.map((q) => q[1]), null]) { const e = v === null ? z1 : v - BR; if (e - p > 0.3) st.push([x1 - 0.3, x1, p, e]); p = v + BR; } }
  const D = i === 0 ? [[-276, -212.6, -193, -183.2]] : i === 2 ? [[140, 177, 62, 84], [177, 201.6, 64, 84.4]] : [];
  return { nazov: ['Dielňa vozňov Trnava', 'Nákladné sklady Trnava', 'Obilné silo Trnava'][i], druh: ['opravovňa vozňov', 'nákladná stanica', 'obilné silo'][i], p: tskGeo(mu, mv), os: [CA, SA], podlazia: 1, nm: NM, zem: 0, dominanta: i === 2 ? 5000 : 3000, stred: [0, 0], obrys: roh(B), skryte: [...L, ...K, ...D.map((h) => ({ H: po(h) }))].flatMap(({ H: [a, c, d, e] }) => { const n = Math.max(1, Math.round((c - a) / 9)), m = Math.max(1, Math.round((e - d) / 9)); return Array.from({ length: n * m }, (_, k) => [a + (c - a) * (k % n + 0.5) / n, d + (e - d) * ((k / n | 0) + 0.5) / m]); }),
    casti: [...L.map((h) => h.H), ...st, ...D.map(po)], stropy: K.map((h) => [...h.H, h.e - NM]), uzemia: PLOCHY[i].map((q) => roh(q[0])), povrch: PLOCHY[i].map((q) => ({ pts: roh(q[0]), farba: q[1], maska: M0 })), plochy: i === 1 ? [[-233, -94.6, -25.8, -4.2, 2.15], [86.6, 106, -25.8, -4.2, 2.15], [-94.6, 86.6, -4.8, -2.4, 1.98]] : [],
    postav() {
      const G = new THREE.Group(), b = new Builder(), q = { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla: [], lampy: [] }, vloz = (d, f) => { for (let k = 0; k < d.p.length; k += 3) f(d.p, k); b.p.push(...d.p); b.n.push(...d.n); b.c.push(...d.c); };
      for (const h of L) { const d = new Builder(); hala({ b: d, svetla: q.svetla }, h); const m = (h.H[0] + h.H[1]) / 2; vloz(d, (p, k) => { if (h.sik) p[k + 2] += (p[k] - m) * h.sik; });
        if (h.s2) { const [x0, x1, , z1] = h.H, z = (h.H[2] + z1) / 2, dy = (h.r - h.e) / (z1 - z) * 0.36; b.quad([x0 - 0.36, h.r + 0.15, z], [x0 - 0.36, h.e - dy + 0.15, z1 + 0.36], [x1 + 0.36, h.e - dy + 0.15, z1 + 0.36], [x1 + 0.36, h.r + 0.15, z], h.s2); } } // južná polovica strechy má inú farbu
      for (const h of K) { const d = new Builder(); sKolajou({ b: d, svetla: q.svetla }, h); if (h.sikmo) { const [x0, x1, z0, z1] = h.H, m = (x0 + x1) / 2, n = (z0 + z1) / 2, c = Math.cos(h.sikmo), a = Math.sin(h.sikmo); vloz(d, (p, k) => { const x = p[k] - m, z = p[k + 2] - n; p[k] = m + x * c - z * a; p[k + 2] = n + x * a + z * c; }); } else vloz(d, () => {}); }
      const d = { b: new Builder(), lampy: [] }; DOPLNKY[i](d); vloz(d.b, (p, k) => { p[k] -= mu; p[k + 1] -= NM; p[k + 2] -= mv; }); for (const [u, h, v] of d.lampy) q.lampy.push([u - mu, h - NM, v - mv]); return q;
    } };
});
