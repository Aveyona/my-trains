// Druhy pracovných čiat na trati (src/cata-trat.js): kde sa práca robí, akou rýchlosťou sa okolo nej jazdí, ľudia, náradie a veci pri koľaji.
// Súradnice: u = metre pozdĺž trate v smere jazdy, o = metre od osi koľaje na stranu čaty, h = výška nad zemou.
import * as THREE from 'three';
import { POZY } from './clen.js';
import { kukla } from './odev.js';

const ZEL = 0x3f6a34, KOV = 0x8d9296, HLIN = 0xb9bfc3;
const natoc = (G, a, za, b, zb) => { G.children[4].rotation.set(a, 0, za); G.children[5].rotation.set(b, 0, zb); };
POZY.trubi = (G) => { natoc(G, 0.1, 0.1, 2.05, 0.42); G.children[1].rotation.x = 0.12; };
POZY.krovinorez = (G, t) => { const s = Math.sin(t * 1.4) * 0.35; natoc(G, 0.75, 0.35, 0.45, -0.1); G.rotation.y += s; G.rotation.x = -0.1; G.children[1].rotation.x = -0.25; };
POZY.hore = (G, t) => { const s = Math.sin(t * 2.6) * 0.14; natoc(G, 2.1, 0.12, 2.35 + s, -0.1 + s * 0.5); G.children[1].rotation.x = 0.4; };
POZY.lopata = (G, t) => { const s = Math.sin(t * 2.2); natoc(G, 0.75 + s * 0.22, 0.3, 0.5 + s * 0.28, -0.1); G.rotation.x = -0.24 + s * 0.12; G.children[1].rotation.x = -0.25; };
POZY.meria = (G, t) => { natoc(G, 1.05, 0.12, 1.1 + Math.sin(t * 1.7) * 0.06, -0.12); G.rotation.x = -0.1; G.children[1].rotation.x = -0.05; };
POZY.lata = (G) => natoc(G, 0.05, 0.05, 0.95, 0);

export const paca = (b) => b.rod([0, -0.35, 0.1], [0, -1.25, -0.35], 0.02, KOV, 7), lopata = (b) => b.rod([0, -0.3, 0.1], [0, -1.1, -0.2], 0.017, 0xb58a55, 6).box(0, -1.2, -0.24, 0.22, 0.26, 0.02, 0x6d7173), kosa = (b) => b.rod([0, -0.35, 0.45], [0, -0.75, -1.15], 0.016, KOV, 7).box(0, -0.4, 0.5, 0.2, 0.18, 0.24, 0xe8641c).rod([0, -0.75, -1.16], [0, -0.79, -1.17], 0.13, 0x9aa0a4, 14), roh = (b) => b.rod([0, -0.52, 0], [0, -0.62, -0.05], 0.018, 0xc8a050, 8).rod([0, -0.62, -0.05], [0, -0.78, -0.12], 0.045, 0xc8a050, 10);
/** ručná motorová podbíjačka: motor hore, dolu lopatka do štrku */
const podbijacka = (b) => b.box(-0.12, -0.5, -0.05, 0.3, 0.2, 0.22, 0xe9b21a).rod([-0.12, -0.42, -0.05], [-0.12, -0.34, -0.05], 0.05, 0x2b2e31, 9).rod([-0.36, -0.55, -0.03], [0.1, -0.55, -0.03], 0.016, 0x2b2e31, 6).rod([-0.12, -0.6, -0.06], [-0.12, -1.22, -0.2], 0.024, KOV, 7).box(-0.12, -1.28, -0.21, 0.11, 0.14, 0.03, 0x5d6164);
const horak = (b) => b.rod([0, -0.5, 0], [0, -0.72, -0.18], 0.018, 0x2b2e31, 6).rod([0, -0.72, -0.18], [0, -0.8, -0.34], 0.01, 0xc8a050, 5);
const bruska = (b) => b.box(-0.1, -0.68, -0.12, 0.16, 0.16, 0.34, 0xd2421e).rod([-0.12, -0.8, -0.34], [-0.08, -0.8, -0.34], 0.13, 0x54585b, 16);
const kluc = (b) => b.rod([0, -0.5, 0], [0, -0.74, -0.14], 0.013, KOV, 6).box(0, -0.76, -0.15, 0.05, 0.06, 0.03, KOV);
const tyc = (b) => { for (let i = 0; i < 5; i++) b.rod([0, -1.28 + i * 0.42, -0.04], [0, -0.86 + i * 0.42, -0.04], 0.014, i % 2 ? 0xf4f4ee : 0xd2301e, 7); b.rod([0, 0.84, -0.02], [0, 0.84, -0.07], 0.05, 0x3c6f9c, 12); };
const zapisnik = (b) => b.box(0.05, -0.56, -0.12, 0.17, 0.02, 0.23, 0xf4f4ee, 0, 0.5);

/** rebrík opretý o stĺp: päta u = 1,5 m od stĺpa, vrch vo výške H; S = skladačka s bodom B(u, o, h) */
function rebrik({ b, B, m }, H) { const P = (t, s) => B(1.5 - 1.32 * t, m.kraj + s, H * t); for (const s of [-0.2, 0.2]) b.rod(P(0, s), P(1, s), 0.026, HLIN, 6); for (let i = 1; i < H / 0.3; i++) b.rod(P(i * 0.3 / H, -0.2), P(i * 0.3 / H, 0.2), 0.014, HLIN, 5); }
/** človek na rebríku vo výške v (chodidlá), rebrík je vysoký H; pri ústupe zlezie a odíde k u2, o2 */
const naRebriku = (H, v, u2, o2, nastroj) => ({ u: 1.5 - 1.32 * v / H + 0.24, o: 'kraj', u2, o2, poza: 'hore', nastroj, na: [-4, 'kraj'], vys: v, pata: 1.75 });
const debna = (S, u, o, c = 0x2f5f86) => { S.kus(u, o, 0.18, 0.4, 0.34, 0.75, c); S.kus(u, o, 0.37, 0.42, 0.04, 0.77, 0x2b2e31); };
const kuzel = ({ b, B }, u, o) => { const P = B(u, o, 0.27); b.box(P[0], P[1] - 0.25, P[2], 0.36, 0.04, 0.36, 0x2b2e31).geo(new THREE.CylinderGeometry(0.03, 0.14, 0.52, 14), 0xff6a12, new THREE.Matrix4().setPosition(...P)).geo(new THREE.CylinderGeometry(0.068, 0.098, 0.13, 14), 0xf4f4ee, new THREE.Matrix4().setPosition(P[0], P[1] + 0.06, P[2])); };
/** nepravidelná nízka hromada (sneh, zemina, štrk) */
const kopa = ({ b, B }, u, o, r, c, v = 0.5) => { const g = new THREE.SphereGeometry(1, 18, 12), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), f = 0.84 + 0.13 * Math.sin(x * 3.1 + u * 2.3) + 0.12 * Math.sin(z * 4.3 + u + y * 2.7) + 0.05 * Math.sin(x * 9 + z * 11 + u); P.setXYZ(i, x * f * 1.15, y * f, z * f); } g.computeVertexNormals(); b.geo(g, c, new THREE.Matrix4().makeScale(r, r * v, r).setPosition(...B(u, o, -r * v * 0.15))); };
const agregat = (S, u = 6.5, o = 4.6) => { S.kus(u, o, 0.3, 0.9, 0.6, 1.5, 0xe9b21a); S.kus(u, o, 0.65, 0.7, 0.1, 1.2, 0x33383a); };

/** n = nadpis, co = čo čata robí (za „pracuje pri koľaji čata,“), v = najvyššia rýchlosť, L = ľudia, veci(S) = náradie na zemi, ef = [druh častíc, vlastnosti],
 *  miesto = pri čom sa pracuje (stoziar = trolejový stožiar, znak = návestidlo), sneh: 1 = len keď je na zemi sneh, 0 = len bez snehu */
export const DRUHY = {
  podval: { n: 'Výmena podvalov', co: 'vymieňa podvaly', v: 50, sneh: 0, L: [{ u: -2.2, o: 1.2, u2: -2.6, o2: 3.7, poza: 'praca', nastroj: paca }, { u: -0.6, o: 0.2, u2: -1.1, o2: 4.3, poza: 'klaci' }, { u: 1.2, o: 1.15, u2: 0.9, o2: 3.6, poza: 'praca', nastroj: lopata }, { u: 3, o: 0.1, u2: 2.8, o2: 4.4, poza: 'praca', nastroj: paca }], ef: 'prach',
    veci(S) { agregat(S); for (let i = 0; i < 5; i++) S.kus(9.5, 4.1 + (i % 3) * 0.32, 0.1 + (i / 3 | 0) * 0.17, 0.26, 0.15, 2.3, i % 2 ? 0x9c988e : 0x8f8b82); } },
  krovie: { n: 'Rezanie kríkov', co: 'reže kríky', v: 60, L: [0, 1, 2].map((i) => ({ u: i * 4.2 - 3, o: 4.4 + (i % 2) * 0.8, u2: i * 4.2 - 3, o2: 6.4, poza: 'krovinorez', nastroj: kosa, na: [i * 4.2 - 3, 9] })), ef: 'piliny',
    veci(S) { agregat(S); for (let i = 0; i < 26; i++) S.b.geo(new THREE.IcosahedronGeometry(0.28 + (i % 4) * 0.09, 1), S.sneh ? [0x5b4a3a, 0x6a5846, 0x4d4036][i % 3] : i % 3 ? ZEL : 0x5a7a3a, new THREE.Matrix4().makeScale(1, 0.75, 1).setPosition(...S.B(-7 + (i % 13) * 1.15, 5.2 + (i * 0.618 % 1) * 2.4, 0.2))); } },
  podbijanie: { n: 'Podbíjanie koľaje', co: 'podbíja koľaj, pod podvaly dopĺňa štrk', v: 40, sneh: 0, L: [{ u: -1.6, o: 1.25, u2: -2, o2: 3.6, poza: 'stroj', nastroj: podbijacka, na: [-1.6, 0] }, { u: 0.2, o: 1.25, u2: -0.4, o2: 4.3, poza: 'stroj', nastroj: podbijacka, na: [0.2, 0] }, { u: 2.6, o: 0.1, u2: 1.6, o2: 3.7, poza: 'klaci', na: [-2, 0.6] }, { u: 5, o: 2.2, u2: 4.6, o2: 4, poza: 'lopata', nastroj: lopata, na: [4.4, 0.4] }], ef: 'strk',
    veci(S) { agregat(S, 8.5); for (let i = 0; i < 4; i++) kopa(S, 5 + i * 0.7, 3.3 + (i % 2) * 0.3, 0.55 + (i % 3) * 0.12, [0x8b877d, 0x7d7a72, 0x96928a][i % 3], 0.6); } },
  trolej: { n: 'Oprava trolejového vedenia', co: 'na stožiari opravuje záves trolejového vedenia', v: 50, miesto: 'stoziar', L: [naRebriku(5.6, 3.7, 2.4, 4.8, kluc), { u: 2.1, o: 'kraj', u2: 3.8, o2: 4.6, poza: 'tlaci', na: [-4, 'kraj'] }, { u: 3.6, o: 3.6, u2: 5.2, o2: 4.9, poza: 'zapisuje', nastroj: zapisnik, na: [0, 'kraj'] }],
    veci(S) { rebrik(S, 5.6); debna(S, 4.6, 4.9); kuzel(S, -2.2, 3); kuzel(S, 6.4, 3); const { b, B } = S; for (const s of [-0.3, 0.3]) b.rod(B(6.4, 4.8 + s, 0.45), B(6.4, 4.86 + s, 0.45), 0.45, 0x9a7446, 20); b.rod(B(6.4, 4.5, 0.45), B(6.4, 5.1, 0.45), 0.24, 0xb4683a, 16); } },
  zvar: { n: 'Zváranie koľajníc', co: 'zvára koľajnicu', v: 30, L: [{ u: 0, o: 1.35, u2: -0.6, o2: 3.6, poza: 'klaci', nastroj: horak, na: [0, 0.6], tvar: kukla, prilba: 0x2b2e31 }, { u: 2.3, o: 1.4, u2: 1.8, o2: 4.2, poza: 'stroj', nastroj: bruska, na: [2.3, 0], ticho: 1 }, { u: -2.6, o: 2.7, u2: -3, o2: 4.4, poza: 'straz', na: [0, 0.75], ticho: 1 }], ef: 'iskry',
    veci(S) { agregat(S, 8); const { b, B } = S; for (const [o, c] of [[4.3, 0x2f6fb0], [4.62, 0xf0f0ea]]) b.rod(B(4.4, o, 0), B(4.4, o, 1.35), 0.12, c, 14).rod(B(4.4, o, 1.35), B(4.4, o, 1.5), 0.05, 0x8d7a3a, 10); b.rod(B(4.4, 4.2, 0.15), B(4.1, 2.4, 0.03), 0.012, 0xb03020, 5).rod(B(4.1, 2.4, 0.03), B(0.4, 1.8, 0.03), 0.012, 0xb03020, 5); } },
  meranie: { n: 'Meranie koľaje', co: 'meria polohu koľaje', v: 60, L: [{ u: -6, o: 3.5, u2: -6.4, o2: 4.6, poza: 'meria', na: [9, 1] }, { u: 9, o: 1.35, u2: 9, o2: 3.9, poza: 'lata', nastroj: tyc, na: [-6, 3.4] }, { u: -7.4, o: 3.2, u2: -7.8, o2: 4.4, poza: 'zapisuje', nastroj: zapisnik, na: [9, 1] }],
    veci(S) { const { b, B } = S, V = B(-5.45, 3.4, 1.28); for (let i = 0; i < 3; i++) { const a = i * 2.094; b.rod(B(-5.45 + Math.cos(a) * 0.5, 3.4 + Math.sin(a) * 0.5, 0), V, 0.02, 0xd9a21c, 6); } b.box(V[0], V[1] + 0.03, V[2], 0.17, 0.05, 0.17, 0x2b2e31).box(V[0], V[1] + 0.2, V[2], 0.17, 0.28, 0.17, 0xe8c21c).rod(B(-5.55, 3.4, 1.49), B(-5.33, 3.36, 1.49), 0.045, 0x23272a, 12); debna(S, -8.6, 4.4, 0xd9a21c); } },
  navestidlo: { n: 'Oprava návestidla', co: 'opravuje návestidlo', v: 50, miesto: 'znak', L: [naRebriku(4.2, 2.5, 2.4, 4.8, kluc), { u: 2.1, o: 'kraj', u2: 3.8, o2: 4.5, poza: 'tlaci', na: [-4, 'kraj'] }, { u: 5, o: 3.9, u2: 6, o2: 5, poza: 'klaci', na: [5, 5.4] }],
    veci(S) { rebrik(S, 4.2); S.kus(5, 5.1, 0.55, 0.45, 1.1, 0.8, 0xb9beb8); S.kus(5, 4.86, 0.55, 0.03, 0.95, 0.68, 0x3a3f42); for (let i = 0; i < 4; i++) S.kus(5, 4.84, 0.25 + i * 0.2, 0.03, 0.03, 0.55, [0xc23b22, 0x2f6fb0, 0xe2bd1f, 0x3f8a4a][i]); debna(S, 6.4, 4.3); kuzel(S, -2, 3.1); } },
  priekopa: { n: 'Čistenie priekopy', co: 'čistí odvodňovaciu priekopu', v: 70, sneh: 0, L: [{ u: -3, o: 4.4, u2: -3, o2: 5.6, poza: 'lopata', nastroj: lopata, na: [-4, 5.6] }, { u: 0, o: 4.7, u2: 0, o2: 5.8, poza: 'lopata', nastroj: lopata, na: [-1, 6] }, { u: 3, o: 4.4, u2: 3, o2: 5.6, poza: 'praca', nastroj: lopata, na: [2, 5.6] }],
    veci(S) { const { b, B } = S; for (let i = 0; i < 9; i++) kopa(S, -5 + i * 1.35, 6.5 + (i % 2) * 0.5, 0.5 + (i % 3) * 0.13, [0x5c4a35, 0x67543c, 0x4f4a30][i % 3]); const P = (u, o, h) => B(6.6 + u, 4.9 + o, h); S.kus(6.6, 4.9, 0.5, 0.62, 0.28, 0.9, 0x3d7a48); b.rod(P(0.75, -0.04, 0.2), P(0.75, 0.04, 0.2), 0.2, 0x2b2e31, 16); for (const s of [-0.24, 0.24]) b.rod(P(0.75, s * 0.4, 0.2), P(-1.15, s, 0.62), 0.02, KOV, 6).rod(P(-0.35, s, 0.4), P(-0.4, s, 0), 0.018, KOV, 6); } },
  sneh: { n: 'Odpratávanie snehu', co: 'odhadzuje z koľaje sneh', v: 50, sneh: 1, L: [{ u: -2.6, o: 1.3, u2: -3, o2: 3.7, poza: 'lopata', nastroj: lopata, na: [-2.6, 0] }, { u: 0, o: 0.1, u2: -0.6, o2: 4.3, poza: 'lopata', nastroj: lopata, na: [-0.8, 1] }, { u: 2.4, o: 1.4, u2: 2.2, o2: 3.7, poza: 'lopata', nastroj: lopata, na: [2.4, 0] }, { u: 4.8, o: 0.1, u2: 4.4, o2: 4.4, poza: 'zameta', nastroj: (b) => b.rod([0, -0.14, -0.19], [0, -1.3, 0.12], 0.014, 0xb58a55, 7).box(0, -1.36, 0.13, 0.42, 0.14, 0.07, 0x8a5a2c), na: [4, 1] }], ef: 'sneh',
    veci(S) { for (let i = 0; i < 12; i++) kopa(S, -6 + i * 1.3, 5.3 + (i % 3) * 0.35, 0.75 + (i % 4) * 0.13, [0xf4f8fc, 0xe8eff6, 0xfbfcfe][i % 3]); debna(S, 9.8, 4.4, 0xc84a1c); kuzel(S, 7, 3); } },
};
/** druhy, ktoré sa v danom počasí robia, okrem naposledy použitého, v náhodnom poradí */
export function poradie(sneh, minule, rnd = Math.random) { const L = Object.keys(DRUHY).filter((k) => k !== minule && (DRUHY[k].sneh === undefined || !!DRUHY[k].sneh === !!sneh)); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; }
