// Vozne na údržbu trate: dielňa, žeriav, koľajnice a podvaly, montážna plošina na trolej, podbíjačka. Do vnútra sa nechodí.
import * as THREE from 'three';
import { ram, V } from './nakladne.js';
import { VOZIKY, SUPRAVY_MUV } from './muv.js';

const ZL = 0xe9b21a, CI = 0x1f2224, SV = 0xc3c7c6, SK = 0x20303a, OR = 0xe2661a, DR = 0x6b4a30, HR = 0x5b3324;
const M = (x, y, z, rx = 0) => new THREE.Matrix4().makeRotationX(rx).setPosition(x, y, z);
/** búdka s oknami a oblou strechou: z0–z1, výška h, okná na oboch bokoch */
function budka(b, z0, z1, h, col, okna, w = 2.72) {
  const l = z1 - z0, c = (z0 + z1) / 2, y0 = 1.18, y1 = y0 + h; b.box(0, (y0 + y1) / 2, c, w, h, l, col).box(0, y0 + 0.16, c, w + 0.02, 0.3, l + 0.02, CI); for (let i = 0; i < 6; i++) { const t = (i + 0.5) / 6 * Math.PI; b.geo(new THREE.BoxGeometry(w / 6 * 1.75, 0.05, l + 0.12), SV, new THREE.Matrix4().makeRotationZ(-(t - Math.PI / 2)).setPosition(-Math.cos(t) * w / 2 * 0.94, y1 + Math.sin(t) * 0.3 - 0.02, c)); }
  for (const s of [-1, 1]) for (const z of okna) b.box(s * (w / 2 + 0.012), y0 + h * 0.66, z, 0.03, h * 0.32, 0.98, 0xe6e6df).box(s * (w / 2 + 0.02), y0 + h * 0.66, z, 0.03, h * 0.26, 0.86, SK); for (const [z, e] of [[z0, -1], [z1, 1]]) b.box(0, y0 + h * 0.66, z + e * 0.012, 1.5, h * 0.28, 0.03, SK);
}
const majak = (b, x, y, z) => b.rod([x, y, z], [x, y + 0.12, z], 0.09, CI, 10).rod([x, y + 0.12, z], [x, y + 0.3, z], 0.075, OR, 10);
const pruhy = (b, z, e) => { for (let i = 0; i < 9; i++) b.box(-1.2 + i * 0.3, 1.22, z + e * 0.06, 0.3, 0.2, 0.02, i % 2 ? CI : ZL); };
function dielna() { const L = 16.5, b = ram(L, CI), k = L / 2 - 0.85; budka(b, -k, k, 2.35, ZL, [-5.6, -4.1, 3.2, 4.7, 6.2]); for (const s of [-1, 1]) { b.box(s * 1.385, 2.2, -1, 0.05, 1.95, 2.2, 0xcf9a10).box(s * 1.41, 2.2, -1, 0.03, 1.8, 0.05, CI).box(s * 1.42, 2.1, -0.75, 0.04, 0.05, 0.3, SV); for (const y of [0.5, 0.8]) b.box(s * 1.32, y, -1, 0.22, 0.05, 0.7, 0x4a4f52); } majak(b, 0, 3.8, -6); b.box(0.7, 3.9, 4, 0.7, 0.3, 1.2, 0x8f979a); return b; }
function zeriav() {
  const L = 17.4, b = ram(L, CI); b.box(0, 1.197, 0, 2.71, 0.07, L - 1.29, 0x4a4f52); pruhy(b, L / 2 - 0.62, 1); pruhy(b, -L / 2 + 0.62, -1); b.rod([0, 1.22, -4.6], [0, 1.62, -4.6], 0.85, 0x33383a, 24); b.box(0, 2.02, -5.2, 2.2, 0.8, 2.6, ZL).box(0, 2.6, -6.05, 2.3, 0.75, 0.8, CI); b.box(-0.62, 2.95, -3.9, 0.95, 1.4, 1.3, ZL).box(-0.62, 3.1, -3.24, 0.8, 0.85, 0.03, SK).box(-1.1, 3.1, -3.9, 0.03, 0.85, 1.0, SK); majak(b, -0.62, 3.65, -3.9);
  b.geo(new THREE.BoxGeometry(0.44, 0.52, 10.2), ZL, M(0.42, 3.1, 0.7, 0.035)); b.geo(new THREE.BoxGeometry(0.3, 0.36, 3.2), SV, M(0.42, 2.92, 6.1, 0.035)); b.rod([0.42, 2.3, -3.7], [0.42, 2.95, -0.8], 0.13, SV, 10).rod([0.42, 2.78, 7.5], [0.42, 2.05, 7.5], 0.02, CI).box(0.42, 1.92, 7.5, 0.24, 0.3, 0.16, ZL); for (const s of [-1, 1]) for (const z of [-7.2, 0.6]) b.box(s * 1.21, 0.95, z, 0.3, 0.5, 0.35, ZL); b.box(-0.6, 1.5, 4.6, 0.9, 0.5, 1.5, 0x2b62a0).box(-0.5, 1.45, 2.4, 1.1, 0.4, 1.1, HR); return b;
}
function kolajnice() { const L = 19.9, b = ram(L, HR); b.box(0, 1.197, 0, 2.71, 0.06, L - 1.29, 0x4a3a2c); for (const s of [-1, 1]) for (const z of [-8, -4, 0, 4, 8]) b.box(s * 1.34, 1.72, z, 0.09, 1.0, 0.14, CI); for (let v = 0; v < 3; v++) for (let i = 0; i < 5; i++) { const x = -1.05 + i * 0.22, y = 1.34 + v * 0.2; b.box(x, y, 0, 0.13, 0.03, 17.6, 0x6e3f28).box(x, y + 0.08, 0, 0.03, 0.12, 17.6, 0x6e3f28).box(x, y + 0.15, 0, 0.07, 0.04, 17.6, 0x9a8f86); } for (const zc of [-6.6, -3.3, 0, 3.3, 6.6]) for (let v = 0; v < 4; v++) for (let i = 0; i < 4; i++) b.box(0.72, 1.33 + v * 0.2, zc - 0.48 + i * 0.32, 1.0, 0.16, 0.25, (v + i) % 3 ? 0x9c988e : 0x8b877d); return b; }
function plosina() {
  const L = 15.2, b = ram(L, CI); b.box(0, 1.197, 0, 2.71, 0.07, L - 1.29, 0x4a4f52); budka(b, -6.6, -2.2, 2.2, ZL, [-5.5, -4.1]); majak(b, 0, 3.65, -5.6); pruhy(b, L / 2 - 0.62, 1); for (const s of [-1, 1]) for (const d of [-1, 1]) b.rod([s * 0.55, 1.3, 2.4 - d * 1.2], [s * 0.55, 2.55, 2.4 + d * 1.2], 0.05, SV, 8); b.box(0, 2.62, 2.4, 2.2, 0.1, 4.4, OR); for (const s of [-1, 1]) { for (const y of [3.1, 3.55]) b.rod([s * 1.06, y, 0.25], [s * 1.06, y, 4.55], 0.025, ZL, 6); for (const z of [0.25, 1.7, 3.1, 4.55]) b.rod([s * 1.06, 2.66, z], [s * 1.06, 3.55, z], 0.025, ZL, 6); } for (const z of [0.25, 4.55]) for (const y of [3.1, 3.55]) b.rod([-1.06, y, z], [1.06, y, z], 0.025, ZL, 6);
  b.geo(new THREE.CylinderGeometry(0.62, 0.62, 0.12, 24), DR, M(0, 1.9, 5.7, 0).multiply(new THREE.Matrix4().makeRotationZ(Math.PI / 2))); b.geo(new THREE.CylinderGeometry(0.42, 0.42, 0.7, 24), 0xa85a2a, new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(0, 1.9, 5.7)); for (const s of [-1, 1]) b.box(s * 0.5, 1.6, 5.7, 0.08, 0.8, 0.5, CI); return b;
}
function podbijacka() {
  const L = 19.6, b = ram(L, ZL); budka(b, 4.8, 8.9, 2.45, ZL, [6, 7.6]); budka(b, -8.9, -5.2, 2.45, ZL, [-7.6, -6.2]); majak(b, 0, 3.9, 6.8); majak(b, 0, 3.9, -7); b.box(0, 2.2, 1.9, 2.2, 1.9, 5.2, ZL).box(0, 3.25, 1.9, 1.6, 0.2, 4.2, 0x33383a); for (const s of [-1, 1]) for (let i = 0; i < 9; i++) b.box(s * 1.11, 2.3, -0.2 + i * 0.5, 0.03, 1.1, 0.34, 0x33383a);
  b.box(0, 2.75, -3, 0.7, 0.4, 5.2, ZL); for (const s of [-1, 1]) for (const z of [-3.6, -2.5]) { b.box(s * 0.76, 1.85, z, 0.6, 1.5, 0.5, 0x4a5053).box(s * 0.76, 2.7, z, 0.36, 0.5, 0.34, OR); for (const x of [-0.16, 0.16]) for (const q of [-0.16, 0.16]) b.rod([s * 0.76 + x, 1.12, z + q], [s * 0.76 + x, 0.42, z + q], 0.035, SV, 6); } pruhy(b, L / 2 - 0.62, 1); pruhy(b, -L / 2 + 0.62, -1); return b;
}
const S = (...a) => ({ ...V(...a), servis: true });
export const SERVISNE = {
  UDI: S('UDI', 'Dielenský vozeň údržby', 'Dielňa', 16.5, 5.5, 34000, dielna),
  UZE: S('UZE', 'Žeriavový vozeň', 'Žeriav', 17.4, 5.9, 58000, zeriav),
  UKO: S('UKO', 'Vozeň s koľajnicami a podvalmi', 'Res-u', 19.9, 7.45, 66000, kolajnice),
  UTR: S('UTR', 'Montážna plošina na trolej', 'Plošina', 15.2, 4.9, 32000, plosina),
  UPO: S('UPO', 'Podbíjačka', 'Podbíjačka', 19.6, 7.1, 62000, podbijacka),
  ...VOZIKY,
};
export { SUPRAVY_MUV };
export const SUPRAVY_SERVIS = [
  { id: 'oprava', nazov: 'Opravný vlak, 6 vozňov', voz: ['UDI', 'UZE', 'UKO', 'UKO', 'FAN', 'UMU'] },
  { id: 'trolej', nazov: 'Trolejársky vlak, 3 vozne', voz: ['UDI', 'UTR', 'UTR'] },
  { id: 'podbijanie', nazov: 'Podbíjací vlak, 5 vozňov', voz: ['UPO', 'UDI', 'FAN', 'FAN', 'FAN'] },
  { id: 'kontrola', nazov: 'Kontrolný vlak, 3 vozne', voz: ['UDI', 'UPO', 'UMU'] },
  { id: 'muv', nazov: 'Servisný vlak s vozíkmi MUV 69, 4 vozne', voz: ['UDI', 'FAN', 'UMH', 'UMU'] },
];
