// Materiály a pomôcky pre modely staníc: brizolit, tehla s UV v metroch, nápisy na stenu.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { MEADOW, rng } from '../../nature.js';
import { zasnez } from '../../rocne.js';

export const textura = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
const brizolit = () => textura(256, 256, (g, w) => { const r = rng(17); g.fillStyle = '#e6e2da'; g.fillRect(0, 0, w, w); for (let i = 0; i < 5200; i++) { const v = 176 + r() * 79 | 0; g.fillStyle = `rgba(${v},${v - 6},${v - 16},.75)`; const x = r() * w, y = r() * w, s = 1.2 + r() * 2.6; g.fillRect(x, y, s, s); g.fillStyle = 'rgba(60,50,40,.22)'; g.fillRect(x, y + s, s, 1); } });
const tehla = () => textura(256, 256, (g, w) => { const r = rng(23); g.fillStyle = '#9c8f83'; g.fillRect(0, 0, w, w); for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) { const v = 0.8 + r() * 0.35; g.fillStyle = `rgb(${172 * v | 0},${84 * v | 0},${56 * v | 0})`; g.fillRect(i * 64 + (j % 2 ? 32 : 0) + 2, j * 32 + 2, 60, 28); } });
let M = null;
/** spoločné materiály, vytvoria sa pri prvej stanici */
export const materialy = () => {
  if (M) return M; const m = (map, r) => new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: r });
  M = { omietka: m(brizolit(), 0.95), tehla: m(tehla(), 0.9) }; zasnez(M.omietka, 'st-omietka', 0.92, MEADOW); zasnez(M.tehla, 'st-tehla', 0.92, MEADOW); return M;
};
/** skladačka s textúrou: kvádre majú UV v metroch (m = veľkosť dlaždice) */
export class Mur extends Builder {
  constructor(m) { super(); this.m = m; this.u = []; }
  kvader(x0, x1, y0, y1, z0, z1, col = 0xffffff) {
    [x0, x1, y0, y1, z0, z1] = this.odsad(x0, x1, y0, y1, z0, z1, col, 0); const w = x1 - x0, h = y1 - y0, d = z1 - z0, g = new THREE.BoxGeometry(w, h, d), U = g.attributes.uv, R = [[d, h, z0, y0], [d, h, z0, y0], [w, d, x0, z0], [w, d, x0, z0], [w, h, x0, y0], [w, h, x0, y0]];
    for (let i = 0; i < 24; i++) { const r = R[i >> 2]; U.setXY(i, (U.getX(i) * r[0] + r[2]) / this.m, (U.getY(i) * r[1] + r[3]) / this.m); } const q = g.toNonIndexed(); this.u.push(...q.attributes.uv.array); return this.geo(q, col, new THREE.Matrix4().setPosition((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2));
  }
  build() { const g = super.build(); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); return g; }
}
/** obrázok na stenu; smer = otočenie okolo y (0 = pozerá na +z) */
const OBR = new Map();
export function obraz(w, h, px, smer, x, y, z, f) { if (!OBR.has(f)) OBR.set(f, new THREE.MeshStandardMaterial({ map: textura(px, Math.round(px * h / w), f), transparent: true, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -2 })); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), OBR.get(f)); m.position.set(x, y, z); m.rotation.y = smer; m.receiveShadow = true; return m; }
