// Vrchol Veľkého Choča (1 611 m): turistický smerovník, rozhľadová ružica a schránka na vrcholovú knihu, pri chodníku stĺpiky so značkami. Terén ani porast nemení.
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
const stlpik = (la, lo, nm, f) => ({ ...PRE, nazov: 'Stĺpik so značkou, Veľký Choč', druh: 'turistická značka', p: bod(la, lo), nm, postav: (n, textMat) => { const S = stavebnica({ F: 0 }, textMat); S.b.rod([0, -1, 0], [0, 1.35, 0], 0.055, DREVO, 10); znacka(S.b, 0, 0, 1.15, f); return spolu(S); } });
export const VELKY_CHOC = [
  { ...PRE, nazov: 'Vrchol Veľký Choč', druh: 'turistický smerovník', p: bod(49.15083, 19.34341), nm: 1605.66, postav: (n, textMat) => {
    const S = stavebnica({ F: 0 }, textMat), b = S.b, Y = 2.35; b.rod([0, -1.2, 0], [0, Y, 0], 0.045, KOV, 12).rod([0, Y, 0], [0, Y + 0.05, 0], 0.055, 0x3c4143, 12);
    for (const [x, z, r] of [[0.16, 0.1, 0.2], [-0.18, 0.06, 0.17], [0.02, -0.2, 0.19], [-0.05, 0.24, 0.15]]) b.geo(new THREE.IcosahedronGeometry(r, 0), 0xa9a498, new THREE.Matrix4().setPosition(x, 0.04, z)); // kamene okolo päty
    b.rod([1.15, -1, 0.75], [1.15, 0.86, 0.75], 0.11, 0x9c978b, 12).rod([1.15, 0.86, 0.75], [1.15, 0.9, 0.75], 0.42, 0xb9bdbb, 28).rod([1.15, 0.9, 0.75], [1.15, 0.906, 0.75], 0.37, 0x6d7574, 28); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 4 ? 0.3 : 0.36; b.rod([1.15 + Math.cos(a) * 0.06, 0.91, 0.75 + Math.sin(a) * 0.06], [1.15 + Math.cos(a) * r, 0.91, 0.75 + Math.sin(a) * r], i % 4 ? 0.004 : 0.008, 0xe4e6e2, 4); } // rozhľadová ružica: lúče k vrchom, dlhšie na svetové strany
    b.rod([-0.95, -1, 0.55], [-0.95, 0.8, 0.55], 0.05, DREVO, 8).box(-0.95, 0.98, 0.55, 0.36, 0.26, 0.24, 0x5d6a6e).box(-0.95, 1.12, 0.55, 0.42, 0.03, 0.3, 0x434c4f).box(-0.95, 0.98, 0.675, 0.05, 0.05, 0.02, 0xd8dbd8); // schránka na vrcholovú knihu
    return spolu(S, [tabulky(Y)]);
  } },
  stlpik(49.1509, 19.3423, 1592.9, 'zelena'), stlpik(49.1503, 19.344, 1592, 'cervena'),
];
