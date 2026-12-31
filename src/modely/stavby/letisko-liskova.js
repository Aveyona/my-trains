// Letisko Ružomberok v Liskovej (LZRU): dve trávnaté dráhy 941 × 40 m, hangár, prevádzkové budovy, stojisko a tabule pri ceste cez dráhu.
// Poloha a pôdorysy sú z OpenStreetMap a Overture Maps, výška z výškového modelu. Výšky, okná a farby budov sú odhad, fotografia nebola k dispozícii.
// Osi: x = pozdĺž hangára (východ), z = od dráhy (juh), y = 0 zem pri hangári. Pohyblivé veci (rukáv, lietadlá, rogalo) kreslí src/letisko-liskova.js.
import { blok } from '../stanice/bloky.js';
import { REF, HANGAR, OS, DRAHY, HRANICA, doStavby } from '../../letisko-udaje.js';

const L = Math.cos(REF[1] * Math.PI / 180) * 111320, p = [Math.round((REF[0] + HANGAR[0] / L) * 1e7), Math.round((REF[1] + HANGAR[1] / 111250) * 1e7)];
const kv = (S, x0, x1, y0, y1, z0, z1, c) => S.b.box((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, c);

/** pokosené pruhy dráhy: striedavo svetlejšia a tmavšia tráva, ako ju necháva kosačka */
const pruhy = DRAHY.flatMap(({ a, b, w }) => [-1.5, -0.5, 0.5, 1.5].map((k) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), o = k * w / 4, n = [-dy / l * o, dx / l * o]; return { ciara: [a, b].map((q) => doStavby([q[0] + n[0], q[1] + n[1]])), w: w / 4, farba: Math.abs(k) > 1 === k > 0 ? '#7c9447' : '#6f893e', maska: '#c00000' }; }));

export const letiskoLiskova = blok({
  nazov: 'Letisko Lisková', druh: 'športové letisko', holy: 1, p, os: OS, podlazia: 1, nm: 491.8, zem: 0, dominanta: 2500,
  obrys: [[-61, -52], [27, -52], [27, 24], [-61, 24]], stred: [-10, -10], oblast: 1, uzemia: [HRANICA.map(doStavby)], plochy: [[-62, 27, -54, 24, 0]],
  povrch: [{ pts: HRANICA.map(doStavby), farba: '#67803a', maska: '#d80000' }, ...pruhy,
    { ciara: [[-30, -30], [60, -110], [150, -215], [185, -235]], w: 7, farba: '#7d8a4b', maska: '#b00000' }, // vyjazdená tráva zo stojiska na dráhu
    { pts: [[-24, -38], [23, -38], [23, -10], [-24, -10]], farba: '#99968c', maska: '#000000' }, // spevnená plocha pred hangárom
    { ciara: [[-44, 18], [-40, -12], [-30, -28]], w: 5, farba: '#8f897a', maska: '#000000' }, { ciara: [[-44, 18], [10, 19], [24, 19]], w: 5, farba: '#8f897a', maska: '#000000' },
    { ciara: [[118.6, -25.8], [68.9, 96.9]].map(doStavby), w: 2.8, farba: '#84745a', maska: '#000000' }], // poľná cesta cez dráhu
  F: 0.08, st: { OM: 0xe3dfd2, SOK: 0x77746c, LEM: 0x4c5458, RAM: 0xf1f0ea, KR: 0x7d4436, KM: 0x8f5a48 },
  D: [[-14.6, 14.6, -10.6, 10.6, 6.6, 's', { r: 2.2, c: 0xb9c0c2, cs: 0xb9c0c2, kr: 0x8b9498, bez: 'NSZV', dv: 0, pe: 0.5, dolu: [0.9, 0x8d8a82] }], // plechový hangár z roku 1953
    [14.6, 23.3, -2.2, 12.3, 3.4, 'p', { n: 1, w: 2.9, ow: [1.4, 1.2], dv: 2, dolu: [0.6, 0x6d8aa0] }], // prístavba dielne
    [-59, -46, -40.8, -23.1, 5.8, 's', { n: 2, r: 2.4, w: 3, ow: [1.4, 1.3], dv: 3, k: [[-52, -30]], dolu: [0.7, 0x6d8aa0] }], [-57, -52, -23.1, -15, 3.2, 'p', { n: 1, w: 2.8, dv: 1 }], // aeroklub s terasou
    [-59.4, -47, -50.4, -44, 3, 's', { n: 1, r: 1.3, w: 3, ow: [1.2, 1], dv: 3, kr: 0x59605f }], [-56.5, -48.7, -10.5, -4.8, 2.8, 's', { n: 1, r: 1.1, w: 2.6, ow: [1, 0.9], dv: 2, kr: 0x59605f, c: 0xc9b48f }]],
  T: [['V', -26.5, 4.35, -46, 6.4, 'AEROKLUB', { h: 0.8 }]],
  e: (S, { F }) => {
    const H = -10.6, PL = 0x9fb2bd, RM = 0x5c666b, b = S.b, okraj = (z, s) => { for (let x = -13.9; x < 14.2; x += 1.16) b.box(x, F + 3.8, z + s * 0.03, 0.1, 5.4, 0.06, 0xa7afb1); }; okraj(10.6, 1); for (const s of [-1, 1]) for (let z = -9.6; z < 10; z += 1.16) if (s < 0 || z < -3) b.box(s * 14.63, F + 3.8, z, 0.06, 5.4, 0.1, 0xa7afb1); // vlnitý plech
    kv(S, -12.4, 12.4, F + 5.5, F + 5.8, H - 0.45, H, RM); // posuvné vráta hangára v koľajnici
    for (let i = 0; i < 6; i++) { const x = -10.25 + i * 4.1, z = H - 0.14 - (i % 2) * 0.12; b.box(x, F + 2.8, z, 4.14, 5.5, 0.09, PL); for (const e of [-2.02, 0, 2.02]) b.box(x + e, F + 2.8, z - 0.06, 0.1, 5.5, 0.05, RM); for (const e of [0.1, 2.7, 5.45]) b.box(x, F + e, z - 0.06, 4.1, 0.1, 0.05, RM); for (const e of [-1.01, 1.01]) b.box(x + e, F + 4.1, z - 0.05, 1.7, 1.1, 0.04, 0x2a3338); }
    for (let i = 0; i < 6; i++) S.okno('S', 10.6, -11.5 + i * 4.6, F + 4.6, 2.6, 1.1, { n: 3, p: 0, par: 0 }); for (let i = 0; i < 5; i++) S.okno('Z', -14.6, -8 + i * 4, F + 4.6, 2.4, 1.1, { n: 3, p: 0, par: 0 });
    S.tab('LETISKO LISKOVÁ', 9.6, 1.05, 0, F + 7.45, H - 0.1, Math.PI, { bg: '#f1f0ea', fg: '#1f4a86' }); S.svetlo(-13.4, F + 6, H - 0.2); S.svetlo(13.4, F + 6, H - 0.2); S.svetlo(-45.8, F + 3, -30, 1);
    // terasa aeroklubu, lavičky, plot pri ceste, sud a hasiace prístroje, čerpadlo
    kv(S, -45.9, -41.5, -0.3, F + 0.1, -34, -22, 0xa39c8d); for (const z of [-32, -28.5, -25]) { b.box(-43.4, F + 0.82, z, 0.9, 0.06, 1.9, 0x8a5f3c); for (const e of [-0.75, 0.75]) b.box(-43.4 + e, F + 0.5, z, 0.32, 0.05, 1.9, 0x8a5f3c); for (const e of [-0.7, 0.7]) b.box(-43.4, F + 0.4, z + e, 1.5, 0.75, 0.07, 0x5c4630); }
    b.box(20.5, 0.95, -14.6, 0.9, 1.9, 0.6, 0xd8d5c8).box(20.5, 1.4, -14.92, 0.6, 0.5, 0.05, 0x2a3338).box(20.5, 0.05, -14.6, 1.8, 0.1, 1.4, 0x8f8a80); b.rod([22.4, 0, -13.2], [22.4, 1.1, -13.2], 0.3, 0xc0392b, 12).rod([15.6, 0, -11.3], [15.6, 0.9, -11.3], 0.29, 0x2f6b9a, 12);
    S.zabradlie([[-61, 23.5], [-47, 23.5]], { c: 0x7e868a, h: 1.3, y: 0, n: 2.6 }); S.zabradlie([[-40, 23.5], [26, 23.5]], { c: 0x7e868a, h: 1.3, y: 0, n: 2.6 });
    for (const x of [-49, 26.4]) S.nizka(x, 0, 19.5, -1, 5); b.rod([-60.4, 0, -13], [-60.4, 11, -13], 0.07, 0xc9ccca, 8); b.box(-60.4, 0.1, -13, 0.6, 0.4, 0.6, 0xa39d90); // stožiar rádia
    b.rod([-60.4, 10.6, -13], [-60.4, 13, -13], 0.025, 0x3a3d3e, 5);
  },
});
