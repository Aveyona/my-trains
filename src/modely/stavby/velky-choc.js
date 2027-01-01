// Vrchol Veľkého Choča (1 611 m): turistický smerovník, rozhľadová ružica a schránka na vrcholovú knihu, pri chodníku stĺpiky so značkami, vápencové skaly a sutina. Terén ani porast nemení.
// Každá vec stojí na zemi, ktorú hráč vidí (naZemi, src/world.js): terén je na Mobile menej podrobný než na PC a pevná výška veci zapúšťala do svahu.
// Poloha smerovníka pri vrchole a farby chodníkov (zelený na Strednú Poľanu, červený na Vyšný Kubín a Jasenovú) sú z OpenStreetMap, podoba tabuliek je podľa bežných značiek, nie podľa konkrétnej fotografie.
// Voľný kruh 60 m okolo stredu (49.15086, 19.34338) patrí štartu rogala: veci sú do 5 m od stredu a 14 m na západ nestojí nič.
import * as THREE from 'three';
import { stavebnica } from '../stanice/stavebnica.js';
import { spolu } from './film.js';

const DREVO = 0x8a6b48, KOV = 0x8f979a, ZLTA = '#f6e9a8', PAS = { zelena: '#1f8a3c', cervena: '#c8281e' };
/** smery: text, farba značky, otočenie šípky, kam ukazuje (1 = k +x tabule, −1 = k −x) */
const SIPKY = [['Stredná Poľana', 'zelena', 0.25, -1], ['Vyšný Kubín', 'cervena', -0.5, -1], ['Jasenová', 'cervena', 0.7, 1]], W = 0.82, H = 0.17;
let MAT = null;
function material() { // všetky tabuľky sú v jednom obrázku, kreslia sa naraz
  if (MAT) return MAT; const c = document.createElement('canvas'); c.width = 512; c.height = 512; const g = c.getContext('2d'); g.fillStyle = ZLTA; g.fillRect(0, 0, 512, 512); g.textBaseline = 'middle';
  g.fillStyle = '#1b1b1b'; g.textAlign = 'center'; g.font = '700 50px Arial, sans-serif'; g.fillText('VEĽKÝ CHOČ', 256, 48); g.font = '600 34px Arial, sans-serif'; g.fillText('1611 m n. m.', 256, 98);
  SIPKY.forEach(([t, f], i) => { const y = 128 + i * 106; g.fillStyle = '#fff'; g.fillRect(388, y + 16, 62, 74); g.fillStyle = PAS[f]; g.fillRect(388, y + 40, 62, 26); g.fillStyle = '#1b1b1b'; g.textAlign = 'left'; g.font = '700 44px Arial, sans-serif'; g.fillText(t, 22, y + 54, 350); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return (MAT = new THREE.MeshLambertMaterial({ map: t, side: THREE.DoubleSide }));
}
/** predná aj zadná strana tabúľ ako jedna geometria */
function tabulky(yh) {
  const P = [], U = [], I = [], tvar = (pts, v0, dv, w, h, x, y, z, a) => { for (const s of [1, -1]) { const b = P.length / 3, co = Math.cos(a), si = Math.sin(a); for (const [u, v] of pts) { const X = (u - 0.5) * w, Z = 0.016 * s; P.push(x + X * co + Z * si, y + (v - 0.5) * h, z - X * si + Z * co); U.push(s > 0 === (pts.sm || 1) > 0 ? u : 1 - u, 1 - (v0 + (1 - v) * dv)); } for (let i = 1; i < pts.length - 1; i++) I.push(...(s > 0 ? [b, b + i, b + i + 1] : [b, b + i + 1, b + i])); } };
  tvar([[0, 0], [1, 0], [1, 1], [0, 1]], 0, 0.25, 0.86, 0.22, 0, yh - 0.2, 0.06, 0);
  SIPKY.forEach(([, , a, k], i) => { const q = k > 0 ? [[0, 0], [0.88, 0], [1, 0.5], [0.88, 1], [0, 1]] : [[1, 0], [1, 1], [0.12, 1], [0, 0.5], [0.12, 0]]; q.sm = 1; tvar(q, 0.25 + i * 0.207, 0.207, W, H, Math.cos(a) * k * 0.34, yh - 0.44 - i * 0.21, -Math.sin(a) * k * 0.34 + 0.06, a); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return new THREE.Mesh(g, material());
}
const PRE = { os: [1, 0], podlazia: 1, zem: 0, holy: 1, stred: [0, 0], dosah: 20, obrys: [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]], casti: [] }, bod = (la, lo) => [Math.round(lo * 1e7), Math.round(la * 1e7)];
/** drevený stĺpik s pásovou značkou: biela, farba, biela */
const znacka = (b, x, z, y, f) => { for (const [d, c] of [[0.05, 0xf4f4f0], [0, parseInt(PAS[f].slice(1), 16)], [-0.05, 0xf4f4f0]]) b.rod([x, y + d - 0.024, z], [x, y + d + 0.024, z], 0.058, c, 10); };
const stlpik = (la, lo, nm, f) => ({ ...PRE, nazov: 'Stĺpik so značkou, Veľký Choč', druh: 'turistická značka', naZemi: 1, p: bod(la, lo), nm, postav: (n, textMat) => { const S = stavebnica({ F: 0 }, textMat); S.b.rod([0, -1.6, 0], [0, 1.35, 0], 0.055, DREVO, 10); znacka(S.b, 0, 0, 1.15, f); return spolu(S); } });
/** vápencová skala: nepravidelný balvan z 20 plôch, spodok je pod zemou, aby na svahu nevisel */
function balvan(b, x, z, r, s) {
  const g = new THREE.IcosahedronGeometry(1, 0), P = g.attributes.position, n = (k) => { const v = Math.sin(s * 12.9898 + k * 78.233) * 43758.5453; return v - Math.floor(v); };
  for (let i = 0; i < P.count; i++) { const X = P.getX(i), Y = P.getY(i), Z = P.getZ(i), k = Math.round(X * 7 + Y * 13 + Z * 29), d = 0.72 + 0.5 * n(k); P.setXYZ(i, X * d * r * (0.8 + 0.5 * n(1)), (Y * d * (0.55 + 0.4 * n(2)) - 0.25) * r, Z * d * r * (0.8 + 0.5 * n(3))); }
  g.computeVertexNormals(); b.geo(g, [0xa5a297, 0x96938a, 0x87847b, 0xaeab9f][Math.floor(n(4) * 4)], new THREE.Matrix4().makeRotationY(n(5) * 6.28).setPosition(x, 0, z));
}
// Stred voľného kruhu štartu; skaly sú rozmiestnené okolo neho. Vrchol Veľkého Choča je vápencový: na plošine nízke kamene v tráve, na hranách a svahoch bralá a balvany.
const SLA = 49.15086, SLO = 19.34338, KLO = 111320 * Math.cos(SLA * Math.PI / 180), rnd = (k) => { const v = Math.sin(k * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
/** skupina skál: v = na východ, j = na juh od stredu (m), r = veľkosť najväčšej, n = počet */
/** skupina skál: v = na východ, j = na juh od stredu (m), r = veľkosť najväčšej, n = počet. Skaly ležia vedľa seba po vrstevnici (svah klesá od stredu), aby žiadna nevisela nad zemou. */
export const skupina = (nazov, la0, lo0, v, j, r, n, k, nm) => ({ ...PRE, nazov, druh: 'skala', naZemi: 1, p: bod(la0 - j / 111250, lo0 + v / (111320 * Math.cos(la0 * Math.PI / 180))), nm, dosah: 12, postav: (nz, textMat) => { const S = stavebnica({ F: 0 }, textMat), l = Math.hypot(v, j) || 1, tx = -j / l, tz = v / l; let d = 0; for (let i = 0; i < n; i++) { const q = i ? r * (0.35 + 0.5 * rnd(k + i * 9.3)) : r, s = i % 2 ? 1 : -1; if (i) d += (q + r * 0.5) * 0.55; const o = (rnd(k + i * 5.7) - 0.5) * r * 0.4; balvan(S.b, tx * d * s + v / l * o, tz * d * s + j / l * o, q, k + i); } return spolu(S); } });
const skaly = (v, j, r, n, k) => skupina('Skaly, Veľký Choč', SLA, SLO, v, j, r, n, k, 1606 - Math.hypot(v, j) * 0.3);
const SKALY = [];
for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283 + rnd(i) * 0.3, d = 9 + rnd(i + 40) * 19; SKALY.push(skaly(Math.sin(a) * d, -Math.cos(a) * d, 0.16 + rnd(i + 80) * 0.14, 2 + Math.floor(rnd(i + 20) * 3), i * 17 + 1)); } // na plošine len nízke kamene: rozbeh rogala nesmú zastaviť
const BRALA = true; // bralá a balvany na hranách: od 45 m od stredu, aby neprekážali rozbehu rogala; sutina (farba zeme) je vypnutá, kreslila sa ako ostrý obdĺžnik
for (let i = 0; BRALA && i < 34; i++) { const a = i / 34 * 6.283 + rnd(i + 7) * 0.25, sev = Math.max(0, Math.cos(a)), d = 45 + rnd(i + 50) * (35 + sev * 45); SKALY.push(skaly(Math.sin(a) * d, -Math.cos(a) * d, 0.5 + rnd(i + 90) * (0.6 + sev * 1.1), 3 + Math.floor(rnd(i + 30) * 4), i * 31 + 500)); } // hrany a svahy, na sever a západ sú bralá väčšie
/** sutina a vyšliapaná zem okolo skál a smerovníka */
const flak = (v, j, r, k, farba) => ({ pts: Array.from({ length: 9 }, (_, i) => { const a = i / 9 * 6.283, q = r * (0.65 + 0.6 * rnd(k + i)); return [v + Math.cos(a) * q, j + Math.sin(a) * q]; }), farba, maska: '#000000' });
const drobnost = (nazov, druh, v, j, stav) => ({ ...PRE, nazov, druh, naZemi: 1, p: bod(49.15083 - j / 111250, 19.34341 + v / KLO), nm: 1605.66, postav: (n, textMat) => { const S = stavebnica({ F: 0 }, textMat); return stav(S.b, S); } });
export const VELKY_CHOC = [
  { ...PRE, nazov: 'Vrchol Veľký Choč', druh: 'turistický smerovník', naZemi: 1, p: bod(49.15083, 19.34341), nm: 1605.66, dosah: 70,
    povrch: BRALA ? [] : [flak(0, 0, 2.6, 1, '#8f8a78'), ...Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 6.283 + rnd(i + 3), d = 30 + rnd(i + 60) * 45; return flak(Math.sin(a) * d, -Math.cos(a) * d, 3 + rnd(i + 70) * 5, i * 11 + 5, i % 3 ? '#9c998d' : '#8a8779'); })],
    postav: (n, textMat) => {
    const S = stavebnica({ F: 0 }, textMat), b = S.b, Y = 2.35; b.rod([0, -1.6, 0], [0, Y, 0], 0.045, KOV, 12).rod([0, Y, 0], [0, Y + 0.05, 0], 0.055, 0x3c4143, 12);
    for (const [x, z, r] of [[0.16, 0.1, 0.2], [-0.18, 0.06, 0.17], [0.02, -0.2, 0.19], [-0.05, 0.24, 0.15]]) b.geo(new THREE.IcosahedronGeometry(r, 0), 0xa9a498, new THREE.Matrix4().setPosition(x, 0.0, z)); // kamene okolo päty
    return spolu(S, [tabulky(Y)]);
  } },
  drobnost('Rozhľadová ružica, Veľký Choč', 'rozhľadová ružica', 1.15, 0.75, (b, S) => { b.rod([0, -1.6, 0], [0, 0.86, 0], 0.11, 0x9c978b, 12).rod([0, 0.86, 0], [0, 0.9, 0], 0.42, 0xb9bdbb, 28).rod([0, 0.9, 0], [0, 0.906, 0], 0.37, 0x6d7574, 28); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 4 ? 0.3 : 0.36; b.rod([Math.cos(a) * 0.06, 0.91, Math.sin(a) * 0.06], [Math.cos(a) * r, 0.91, Math.sin(a) * r], i % 4 ? 0.004 : 0.008, 0xe4e6e2, 4); } return spolu(S); }), // lúče k vrchom, dlhšie na svetové strany
  drobnost('Vrcholová kniha, Veľký Choč', 'schránka na vrcholovú knihu', -0.95, 0.55, (b, S) => { b.rod([0, -1.6, 0], [0, 0.8, 0], 0.05, DREVO, 8).box(0, 0.98, 0, 0.36, 0.26, 0.24, 0x5d6a6e).box(0, 1.12, 0, 0.42, 0.03, 0.3, 0x434c4f).box(0, 0.98, 0.125, 0.05, 0.05, 0.02, 0xd8dbd8); return spolu(S); }),
  stlpik(49.1509, 19.3423, 1592.9, 'zelena'), stlpik(49.1503, 19.344, 1592, 'cervena'), ...SKALY,
];
