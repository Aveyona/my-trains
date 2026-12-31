// Komín bývalých bavlnárskych závodov (Texicom) v Ružomberku-Rybárpoli: svetlý betón, hore vyblednuté červené pásy a antény mobilného operátora.
// Poloha a výška 117 m sú z OpenStreetMap, hrúbka a farby podľa leteckej snímky a starej fotografie, rozmiestnenie antén je odhad.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur } from '../stanice/spolocne.js';
import { komin } from './mondi.js';

export const kominTexicom = {
  nazov: 'Komín Texicom Rybárpole 117 m', druh: 'továrenský komín', p: [192767449, 490848427], os: [1, 0], podlazia: 1, nm: 471.5, dominanta: 9000, zem: 0,
  casti: [[-3.2, 3.2, -3.2, 3.2]], obrys: [[-3.4, -3.4], [3.4, -3.4], [3.4, 3.4], [-3.4, 3.4]],
  postav() {
    const b = new Builder(), CV = 0xa85a50, BI = 0xdcd8cd, svetla = komin(b, 0, 0, 117, 3, 1.8, [[111, 117, CV], [105, 111, BI], [99, 105, CV], [0, 99, 0xc6bda9]], [58, 97, 113]);
    for (const [y, n] of [[113.2, 9], [97.2, 6]]) for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n + 0.2, r = y > 100 ? 3.05 : 3.2, x = Math.cos(a) * r, z = Math.sin(a) * r; b.rod([x, y - 0.2, z], [x, y + 3, z], 0.05, 0x8d9396, 5).box(x + Math.cos(a) * 0.2, y + 1.9, z + Math.sin(a) * 0.2, 0.14, 2, 0.32, 0xe4e6e4, -a); if (i % 3 === 0) b.rod([x + Math.cos(a) * 0.1, y + 0.45, z + Math.sin(a) * 0.1], [x + Math.cos(a) * 0.45, y + 0.45, z + Math.sin(a) * 0.45], 0.32, 0xe4e6e4, 14); }
    b.box(-4.6, 1.2, 1.5, 2.2, 2.4, 3, 0xd5d6d2).box(-4.6, 2.5, 1.5, 2.5, 0.15, 3.3, 0x7f8588); // technika operátora pri päte
    return { G: new THREE.Group(), b, o: new Mur(1.1), t: new Mur(0.62), svetla };
  },
};
