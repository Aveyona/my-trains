// Obrátená pyramída v Bratislave (Mýtna ulica, budova rozhlasu): tehlová podnož, na nej osem podlaží, z ktorých je každé širšie než to pod ním, oceľový rám a stožiar. V hre bez loga a nápisu.
// Pôdorys a výšky striech z laserového merania DMP 1.0 © ÚGKK SR a z ortofotomapy (tools/vysky-rez.py), celková výška 80 m so stožiarom. Vzhľad podľa verejných fotografií, tie slúžili len na porovnanie.
// Odhad: rozdelenie okien v podnoži, výška jednotlivých podlaží, spodok pyramídy. Osi: x = pozdĺž Mýtnej ulice na juhovýchod od parku, z = kolmo na ňu.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { vystrazne } from '../../vystrazne.js';
import { materialy, Plast } from './centralna-banka.js';

const RAM = 0x5e322b, BET = 0xc9c6bd, STR = 0xbdbab1, TEH = 0x8f6150, TEH2 = 0x7d5345, TMA = 0x33302e, SIV = 0x8d9090, OKN = 0x2c363b;
const stv = (r) => [[-r, -r], [r, -r], [r, r], [-r, r]];

export const pyramida = {
  nazov: 'Obrátená pyramída v Bratislave', druh: 'budova rozhlasu', p: [171139717, 481540216], os: [0.853, 0.523], podlazia: 5, nm: 149.5, dominanta: 6000, zem: 0,
  casti: [[-38, 41, -37, 47], [-85, -38, -2, 46], [-42, 41, -77, -37], [41, 55, -61, 30]], obrys: [[-85, -2], [-45, -58], [-21, -77], [41, -77], [55, -61], [55, 30], [41, 52], [-85, 46]], stred: [0, 0], skryte: [[0, 0], [-60, 20], [10, -55], [30, 20], [48, -15]],
  postav() {
    const G = new THREE.Group(), b = new Builder(), S = new Plast(materialy().sklo, 32, 26.4), kv = (x0, x1, y0, y1, z0, z1, c) => b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);
    // podnož z tehlových kvádrov so svetlou atikou
    const kus = (x0, x1, z0, z1, y, c = TEH, okna = 1) => {
      kv(x0, x1, -4, y - 0.6, z0, z1, c); kv(x0 - 0.12, x1 + 0.12, y - 0.6, y, z0 - 0.12, z1 + 0.12, STR); kv(x0 + 0.5, x1 - 0.5, y, y + 0.03, z0 + 0.5, z1 - 0.5, 0x9c9a92); if (!okna) return;
      for (let h = 2.2; h < y - 2; h += 3.7) { for (const z of [z0 - 0.03, z1 + 0.03]) { const n = Math.round((x1 - x0) / 5.2); for (let i = 0; i < n; i++) b.box(x0 + (x1 - x0) * (i + 0.5) / n, h, z, 2.6, 1.3, 0.1, OKN); } for (const x of [x0 - 0.03, x1 + 0.03]) { const n = Math.round((z1 - z0) / 5.2); for (let i = 0; i < n; i++) b.box(x, h, z0 + (z1 - z0) * (i + 0.5) / n, 0.1, 1.3, 2.6, OKN); } }
    };
    kus(-38, 55, -37, 38, 3.2); kus(-1.5, 41, 38, 52, 3.2, TEH2); kus(41, 55, -61, -37, 3.2, TEH2); kus(-85, -38, 10.5, 46, 11.6); kus(-38, -1.5, 38, 47.5, 11.6); kus(-79, -39, -2, 10.5, 6.4, TEH2); kus(-45, -38, -55, 10.5, 11.6, TEH, 0); kus(-42, -19, -58, -37, 11.6, TEH2); kus(-21, 30, -77, -69, 11.6); kus(23, 41, -69, -34, 11.6, TEH2); kus(-19, 23, -69, -37, 15.8, 0x9b6a57, 0);
    // stredný driek a šikmé podpery
    kv(-13, 13, 3, 13.5, -13, 13, 0x6f6a64); for (const a of [-1, 1]) for (const c of [-1, 1]) for (const q of [6, 13]) { b.rod([a * 13, 3.2, c * q], [a * 19, 13.4, c * q], 0.45, RAM, 6).rod([c * q, 3.2, a * 13], [c * q, 13.4, a * 19], 0.45, RAM, 6); }
    // osem podlaží: vysunutý oceľový rám, za ním betónový parapet a okná
    const N = 8, V = 2.9, Y0 = 13.4, R = (i) => 18 + 18.1 * i / N; for (let i = 0; i < N; i++) {
      const y = Y0 + i * V, r = R(i) - 1.6, o = R(i) + 0.35, t = R(i + 1) + 0.35; kv(-o, o, y - 0.16, y + 0.12, -o, o, BET); kv(-r, r, y, y + 1, -r, r, BET); S.stena(stv(r - 0.05), y + 1, y + V);
      for (const s of [-1, 1]) { kv(-o - 0.2, o + 0.2, y - 0.42, y + 0.06, s * o - 0.2, s * o + 0.2, RAM); kv(s * o - 0.2, s * o + 0.2, y - 0.42, y + 0.06, -o - 0.2, o + 0.2, RAM); }
      const n = 5 + Math.round(i * 0.7); for (let k = 0; k <= n; k++) { const u = -1 + 2 * k / n, w = i < N - 1 ? t : 36.4; for (const s of [-1, 1]) { b.rod([u * o, y, s * o], [u * w, y + V, s * w], 0.17, RAM, 4); if (k && k < n) b.rod([s * o, y, u * o], [s * w, y + V, u * w], 0.17, RAM, 4); } }
    }
    // strecha s ustúpenými podlažiami, strojovňa a mriežkový stožiar
    const YS = Y0 + N * V; kv(-36.2, 36.2, YS - 0.3, YS + 0.35, -36, 36, RAM); kv(-36.4, 36.4, YS + 0.35, YS + 0.65, -36.2, 36.2, SIV); kv(-35.6, 35.6, YS + 0.65, YS + 0.7, -35.4, 35.4, STR);
    for (const [r, y0, y1] of [[25.5, YS + 0.6, 43.6], [19.4, 43.6, 47.6]]) { S.stena(stv(r), y0, y1 - 0.6); kv(-r - 0.3, r + 0.3, y1 - 0.7, y1, -r - 0.3, r + 0.3, RAM); kv(-r - 0.1, r + 0.1, y1, y1 + 0.05, -r - 0.1, r + 0.1, STR); for (let u = -r + 3; u < r; u += 6) for (const s of [-1, 1]) { b.box(u, (y0 + y1) / 2, s * r, 0.4, y1 - y0, 0.4, RAM).box(s * r, (y0 + y1) / 2, u, 0.4, y1 - y0, 0.4, RAM); } }
    kv(-6.6, 6.6, 47, 65.3, -6.6, 6.6, 0x8b8781); kv(-6.9, 6.9, 65.3, 65.8, -6.9, 6.9, TMA); for (const s of [-1, 1]) for (const u of [-3.6, 2.4]) kv(u, u + 1.7, 52, 66.6, s * 6.9 - 0.3, s * 6.9 + 0.3, 0x9d9a94); for (const y of [54, 60]) for (const u of [-5, 4.6]) kv(u - 0.6, u + 0.6, y, y + 1.6, -6.68, 6.68, OKN);
    const sm = 0.8; for (const x of [-sm, sm]) for (const z of [-sm, sm]) b.rod([x, 65.8, z], [x * 0.7, 79, z * 0.7], 0.11, 0x3f3c3a, 4); for (let y = 66; y < 78.6; y += 1.6) for (const [a, c] of [[[-sm, -sm], [sm, -sm]], [[sm, -sm], [sm, sm]], [[sm, sm], [-sm, sm]], [[-sm, sm], [-sm, -sm]]]) b.rod([a[0] * 0.85, y, a[1] * 0.85], [c[0] * 0.85, y + 1.6, c[1] * 0.85], 0.06, 0x3f3c3a, 4);
    G.add(vystrazne([[0, 79.6, 0, 1], [6.4, 66.4, 6.4, 0], [-6.4, 66.4, -6.4, 0]]), S.mesh()); return { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla: [] };
  },
};
