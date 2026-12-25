// Rad 350 (pôvodne ES 499.0, Škoda 55E, 1973–1975): rozmery podľa typového výkresu, červeno-krémový náter.
import * as THREE from 'three';
import { Builder } from '../../build.js';

const R = 0xbe1319, CR = 0xf0e6cc, DK = 0x1f2224, GY = 0x7f8488, BG = 0x3b3f42, RP = 0xb3231c;
const spec = { mass: 89600, power: 4000000, force: 210000, vmax: 160, brake: 95000, len: 16.74, bogie: 4.15, wheel: 0.625, floor: 1.66, electric: true };

/** obrys čela: ako ďaleko siaha skriňa v danej výške */
const zf = (y) => (y <= 1.51 ? 7.75 : y <= 1.8 ? 7.75 + (y - 1.51) / 0.29 * 0.25 : y <= 2.62 ? 8.0 : y <= 3.9 ? 8.0 - (y - 2.62) / 1.28 * 0.92 : 7.08 - (y - 3.9) / 0.13 * 1.08);
const sideX = (y) => (y <= 3.5 ? 1.47 : 1.47 - (y - 3.5) / 0.5 * 0.33);

function exterier() {
  const g = new THREE.Group(), b = new Builder(), gl = new Builder();
  const out = (B, q, col, c = [0, 2.3, 0]) => { // steny otočené smerom von
    const [p0, p1, p2] = q, u = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], v = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    if (n[0] * (p0[0] - c[0]) + n[1] * (p0[1] - c[1]) + n[2] * (p0[2] - c[2] * 0) < 0) q = [...q].reverse(); if (q.length === 3) B.tri(...q, col); else B.quad(...q, col);
  };
  const bands = [[0.93, 1.51, R], [1.51, 1.8, R], [1.8, 1.95, R], [1.95, 2.62, CR], [2.62, 3.5, R], [3.5, 3.9, R], [3.9, 4.03, R]];
  for (const [y0, y1, col] of bands) for (const s of [-1, 1]) {
    const X0 = sideX(y0), X1 = sideX(Math.min(4, y1)), roof = y0 >= 3.5;
    out(b, [[s * X0, y0, -6], [s * X0, y0, 6], [s * X1, y1, 6], [s * X1, y1, -6]], roof ? GY : col);
    for (const e of [-1, 1]) {
      const a = zf(y0), c = zf(y1), k = (x) => x - 0.11, n0 = X0 - 0.27, n1 = X1 - 0.27, d0 = Math.max(6, a - 0.2), d1 = Math.max(6, c - 0.2);
      out(b, [[s * X0, y0, e * 6], [s * k(X0), y0, e * d0], [s * k(X1), y1, e * d1], [s * X1, y1, e * 6]], col);
      out(b, [[s * k(X0), y0, e * d0], [s * n0, y0, e * a], [s * n1, y1, e * c], [s * k(X1), y1, e * d1]], col);
      if (s > 0) out(b, [[-n0, y0, e * a], [n0, y0, e * a], [n1, y1, e * c], [-n1, y1, e * c]], col);
    }
  }
  b.box(0, 4.02, 0, 2.3, 0.03, 12.1, GY); b.quad([-1.47, 0.93, -7.6], [1.47, 0.93, -7.6], [1.47, 0.93, 7.6], [-1.47, 0.93, 7.6], DK);
  for (const s of [-1, 1]) { out(b, [[s * 1.46, 0.95, -2.6], [s * 1.46, 0.95, 2.6], [s * 1.46, 0.7, 1.7], [s * 1.46, 0.7, -1.7]], R); b.box(s * 1.2, 0.72, 0, 0.5, 0.04, 3.4, DK); }
  // vodorovné prelisy bočníc
  for (const s of [-1, 1]) for (let y = 1.62; y < 3.46; y += 0.115) b.box(s * 1.473, y, 0, 0.022, 0.028, 11.8, y > 1.95 && y < 2.62 ? CR : R);
  for (const s of [-1, 1]) b.box(s * 1.47, 3.52, 0, 0.05, 0.05, 13.4, R);
  // žalúzie na ľavej bočnici, okná strojovne na pravej
  for (const e of [-1, 1]) {
    b.box(-1.482, 2.68, e * 4.09, 0.03, 1.52, 2.86, 0x9aa0a3);
    for (let c = 0; c < 2; c++) for (let r = 0; r < 3; r++) { const z = e * 4.09 + (c - 0.5) * 1.4, y = 2.18 + r * 0.5; b.box(-1.5, y, z, 0.02, 0.44, 1.32, 0x4b5053); for (let i = 0; i < 16; i++) b.box(-1.512, y, z - 0.62 + i * 0.083, 0.02, 0.42, 0.03, 0x8b9194); }
    for (const z of [1.45, 4.0]) { b.box(1.482, 3.0, e * z, 0.03, 0.66, 1.3, 0x8d9295); gl.box(1.5, 3.0, e * z, 0.02, 0.54, 1.18, 0x0f171c); }
  }
  b.box(-1.482, 3.18, 0, 0.03, 0.72, 4.1, 0x7e8487); for (let c = 0; c < 4; c++) for (let i = 0; i < 7; i++) b.box(-1.505, 2.88 + i * 0.1, -1.53 + c * 1.02, 0.03, 0.05, 0.96, 0x2a2e30);
  // odporníkový nadstavec na streche
  b.box(0, 4.3, 0, 2.5, 0.56, 4.15, GY); for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) b.box(s * 1.26, 4.12 + i * 0.12, -1.53 + k * 1.02, 0.03, 0.05, 0.94, 0x33383a); b.box(0, 4.6, 0, 2.1, 0.03, 3.9, 0x5f6467);
  // dvere, okná stanovišťa, schodíky, madlá
  for (const s of [-1, 1]) for (const e of [-1, 1]) {
    const z = e * 6.62, x = s * 1.442; b.box(x, 2.6, z, 0.05, 1.86, 0.68, 0xa81016); b.box(x + s * 0.004, 2.28, z, 0.05, 0.66, 0.68, CR); b.box(x + s * 0.012, 3.06, z, 0.04, 0.86, 0.66, 0xd8d4c8); gl.box(x + s * 0.026, 3.06, z, 0.03, 0.76, 0.56, 0x0f171c); b.box(x + s * 0.044, 3.41, z, 0.01, 0.025, 0.56, 0x9aa0a3);
    for (const k of [-0.44, 0.44]) { b.rod([s * 1.52, 1.62, z + k], [s * 1.52, 3.1, z + k], 0.017, 0xe6e2d4); } b.box(x + s * 0.04, 1.98, z + 0.22, 0.03, 0.03, 0.12, 0xd8d8d0);
    for (const y of [1.16, 1.38]) b.box(s * 1.45, y, z, 0.06, 0.1, 0.4, DK); b.box(s * 1.4, 0.62, z, 0.2, 0.04, 0.44, BG); b.box(s * 1.44, 0.78, z - 0.2, 0.03, 0.34, 0.03, BG); b.box(s * 1.44, 0.78, z + 0.2, 0.03, 0.34, 0.03, BG);
    b.rod([s * 1.15, 0.6, e * 7.12], [s * 1.42, 0.6, e * 7.12], 0.23, 0xb9bdbb, 18);
  }
  for (const e of [-1, 1]) {
    // čelné okná
    const S = (x, t, o) => { const y = 2.62 + 1.28 * t; return [x, y + o * 0.58, e * (zf(y) + o * 0.81)]; }, pane = (B, x0, x1, t0, t1, o, c) => out(B, [S(x0, t0, o), S(x1, t0, o), S(x1, t1, o), S(x0, t1, o)], c, [0, 2, 0]);
    for (const s of [-1, 1]) { pane(b, s * 0.05, s * 1.14, 0.09, 0.86, 0.012, 0x17191a); pane(gl, s * 0.09, s * 1.1, 0.13, 0.82, 0.022, 0x0d151a); const p = S(s * 0.75, 0.05, 0.05), q = S(s * 0.35, 0.55, 0.05); b.rod(p, q, 0.012, DK); b.rod(S(s * 0.2, 0.2, 0.045), S(s * 0.48, 0.78, 0.045), 0.012, DK); }
    // horný reflektor
    b.box(0, 3.86, e * 7.36, 0.52, 0.22, 0.44, 0x9b9f9f); b.box(0, 3.99, e * 7.2, 0.5, 0.05, 0.6, R);
    // dvojité svetlomety a tabuľka
    for (const s of [-1, 1]) { b.box(s * 0.86, 1.7, e * 7.93, 0.52, 0.24, 0.12, 0xc9ccca); for (const k of [-0.12, 0.12]) b.rod([s * 0.86 + k, 1.7, e * 7.97], [s * 0.86 + k, 1.7, e * 8.005], 0.1, 0x4a4e50, 16); }
    b.box(0, 1.7, e * 7.93, 0.92, 0.19, 0.08, 0x7c0d11); b.box(0, 2.55, e * 8.02, 2.3, 0.025, 0.03, 0xd9d3bf); for (const s of [-0.45, 0.45]) b.box(s, 2.42, e * 8.01, 0.06, 0.1, 0.05, DK);
    // čelník, nárazníky, spriahadlo, pluh
    b.box(0, 1.16, e * 7.72, 2.76, 0.5, 0.14, 0x9d1015); for (const s of [-1, 1]) { b.rod([s * 0.875, 1.05, e * 7.75], [s * 0.875, 1.05, e * 8.28], 0.11, BG, 14); b.box(s * 0.875, 1.05, e * 8.33, 0.64, 0.36, 0.05, 0x2b2e30); b.box(s * 0.875, 1.05, e * 8.362, 0.58, 0.3, 0.012, 0x55595b); }
    b.box(0, 1.05, e * 7.95, 0.09, 0.2, 0.42, BG); b.rod([0, 1.0, e * 8.14], [0, 0.58, e * 8.08], 0.035, BG); for (const s of [-0.42, 0.42, -0.58, 0.58]) { b.rod([s, 1.0, e * 7.8], [s * 1.05, 0.68, e * 8.0], 0.03, DK, 6); b.box(s, 0.98, e * 7.82, 0.07, 0.07, 0.1, Math.abs(s) > 0.5 ? 0xd8b01e : 0xc4261d); }
    for (const s of [-1, 1]) { b.box(s * 0.98, 0.42, e * 7.86, 0.78, 0.44, 0.04, RP, 0, e * 0.22); b.box(s * 0.98, 0.215, e * 7.92, 0.8, 0.05, 0.05, 0xeae6d8); b.box(s * 0.98, 0.63, e * 7.82, 0.8, 0.03, 0.05, 0xeae6d8); }
    for (const s of [-0.5, -0.3]) b.rod([s, 4.14, e * 6.1], [s, 4.17, e * 6.5], 0.045, 0xc3c7c8, 10);
  }
  // strecha: izolátory, prípojnica, zberače
  for (const z of [-5.2, -3.0, -2.45, 2.45, 3.0, 5.2]) b.rod([0.55, 4.02, z], [0.55, 4.42, z], 0.06, 0x5a2a1c, 8); b.rod([0.55, 4.44, -5.2], [0.55, 4.44, -2.3], 0.02, 0xb87333).rod([0.55, 4.44, 2.3], [0.55, 4.44, 5.2], 0.02, 0xb87333).rod([0.55, 4.44, -2.3], [0.55, 4.78, -1.9], 0.02, 0xb87333).rod([0.55, 4.78, -1.9], [0.55, 4.78, 1.9], 0.02, 0xb87333).rod([0.55, 4.78, 1.9], [0.55, 4.44, 2.3], 0.02, 0xb87333);
  for (const z of [-1.8, 0, 1.8]) b.rod([0.55, 4.6, z], [0.55, 4.78, z], 0.05, 0x5a2a1c, 8);
  b.box(-0.6, 4.16, -3.1, 0.6, 0.22, 0.6, 0x8b9093).box(-0.6, 4.16, 3.1, 0.6, 0.22, 0.6, 0x8b9093);
  const panto = (e, up) => { const z0 = e * 4.4, kz = e * 5.86, hz = e * 4.1, ky = up ? 4.98 : 4.52, hy = up ? 5.5 : 4.62; for (const x of [-0.5, 0.5]) for (const z of [3.75, 5.3]) b.rod([x, 4.02, e * z], [x, 4.3, e * z], 0.055, 0x5a2a1c, 8);
    b.box(0, 4.33, e * 4.52, 1.12, 0.05, 1.7, RP); b.rod([0, 4.38, z0], [0, ky, kz], 0.05, RP, 8); b.rod([-0.3, 4.38, z0], [-0.08, ky, kz], 0.02, RP).rod([-0.14, ky, kz], [-0.44, hy - 0.08, hz], 0.024, RP).rod([0.14, ky, kz], [0.44, hy - 0.08, hz], 0.024, RP); for (const x of [-0.25, 0.25]) b.rod([x, 4.42, e * 4.7], [x, 4.42, e * 5.3], 0.05, 0x4a4e50, 8);
    for (const t of [-0.17, 0.17]) { b.box(0, hy - 0.03, hz + t, 1.3, 0.045, 0.05, 0x2e3133); for (const s of [-1, 1]) b.rod([s * 0.64, hy - 0.03, hz + t], [s * 0.9, hy - 0.22, hz + t], 0.02, 0x2e3133); } };
  panto(-1, false); panto(1, true);
  // spodok
  b.box(0, 0.5, 0, 1.5, 0.36, 1.9, 0x2f3335); for (const s of [-1, 1]) { b.box(s * 1.475, 1.28, 0, 0.02, 0.34, 1.6, 0xa81016); b.box(s * 0.98, 0.72, 0, 0.6, 0.4, 2.8, BG); }
  const body = new THREE.Mesh(b.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.08 })), glass = new THREE.Mesh(gl.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.06, metalness: 0.55 })); body.castShadow = body.receiveShadow = true; g.add(body, glass);
  const napisy = [], label = (t, W, H, x, y, z, ry, na) => { const c = document.createElement('canvas'); c.width = 512; c.height = Math.round(512 * H / W); const q = c.getContext('2d'); q.fillStyle = '#ffffff'; q.textAlign = 'center'; q.textBaseline = 'middle'; let s = c.height * 0.95; do { q.font = `700 ${s}px Arial, sans-serif`; s -= 3; } while (q.measureText(t).width > 500); q.fillText(t, 256, c.height * 0.54); const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.set(x, y, z); m.rotation.y = ry; g.add(m); napisy.push([m, na]); };
  for (const s of [-1, 1]) { label('350 001', 1.0, 0.2, s * 1.5, 1.44, 0, s * Math.PI / 2, 'hlavna'); label('1', 0.14, 0.2, s * 1.475, 2.28, -7.25, s * Math.PI / 2, 'pas'); label('2', 0.14, 0.2, s * 1.475, 2.28, 7.25, s * Math.PI / 2, 'pas'); }
  for (const e of [-1, 1]) label('350 001', 0.84, 0.17, 0, 1.7, e * 7.975, e > 0 ? 0 : Math.PI, 'hlavna');
  const lamps = [-1, 1].map((e) => { const L = new Builder(), T = new Builder(); for (const s of [-1, 1]) { L.rod([s * 0.74, 1.7, e * 8.004], [s * 0.74, 1.7, e * 8.016], 0.085, 0xfff6dc, 16).rod([s * 0.98, 1.7, e * 8.004], [s * 0.98, 1.7, e * 8.016], 0.085, 0xfff6dc, 16); T.rod([s * 0.98, 1.7, e * 8.004], [s * 0.98, 1.7, e * 8.016], 0.085, 0xff2a1a, 16); } L.box(0, 3.86, e * 7.585, 0.42, 0.14, 0.01, 0xfff6dc); const m = new THREE.MeshBasicMaterial({ vertexColors: true }), a = new THREE.Mesh(L.build(), m), c = new THREE.Mesh(T.build(), m); g.add(a, c); return { white: a, red: c }; });
  // podvozky, rázvor 3,2 m, kolesá 1 250 mm
  const bogies = [-1, 1].map(() => {
    const B = new THREE.Group(), f = new Builder(), F = 0x4a4f52;
    for (const s of [-1, 1]) {
      f.box(s * 1.05, 0.78, 0, 0.16, 0.24, 4.3, F).box(s * 1.05, 0.56, 0, 0.2, 0.3, 1.1, F);
      for (const z of [-1.6, 1.6]) { f.box(s * 1.08, 0.625, z, 0.26, 0.34, 0.44, 0x33373a).rod([s * 1.18, 0.625, z], [s * 1.24, 0.625, z], 0.13, 0x9ea3a4, 14); for (const k of [-0.4, 0.4]) for (let i = 0; i < 4; i++) f.rod([s * 1.12, 0.66 + i * 0.075, z + k], [s * 1.12, 0.7 + i * 0.075, z + k], 0.085, i % 2 ? 0x7d8386 : 0x5b6063, 10); }
      for (const k of [-0.22, 0.22]) for (let i = 0; i < 6; i++) f.rod([s * 1.16, 0.32 + i * 0.09, k], [s * 1.16, 0.37 + i * 0.09, k], 0.13, i % 2 ? 0x8a9092 : 0x666c6e, 12);
      f.box(s * 1.12, 0.27, 0, 0.32, 0.06, 0.8, F); f.rod([s * 1.24, 0.95, -1.0], [s * 1.24, 0.45, -1.9], 0.035, DK).rod([s * 1.24, 0.95, 1.0], [s * 1.24, 0.45, 1.9], 0.035, DK);
    }
    f.box(0, 0.72, 0, 2.0, 0.3, 0.8, 0x2b2f31).box(0, 0.62, -0.95, 1.1, 0.6, 0.7, 0x33383a).box(0, 0.62, 0.95, 1.1, 0.6, 0.7, 0x33383a);
    const fm = new THREE.Mesh(f.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.2 })); fm.castShadow = true; B.add(fm);
    const W = new Builder(); for (const s of [-1, 1]) { W.rod([s * 0.69, 0, 0], [s * 0.82, 0, 0], 0.625, 0x8d8983, 32).rod([s * 0.675, 0, 0], [s * 0.69, 0, 0], 0.655, 0x9a9da0, 32).rod([s * 0.82, 0, 0], [s * 0.826, 0, 0], 0.53, 0x3a3633, 28).rod([s * 0.826, 0, 0], [s * 0.86, 0, 0], 0.17, 0x6d6862, 16); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.283; W.rod([s * 0.832, Math.cos(a) * 0.15, Math.sin(a) * 0.15], [s * 0.832, Math.cos(a) * 0.52, Math.sin(a) * 0.52], 0.038, 0x77726b, 5); } } W.rod([-0.7, 0, 0], [0.7, 0, 0], 0.1, 0x4a4541, 10);
    const wg = W.build(), wm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.45 });
    B.userData.wheels = [-1.6, 1.6].map((z) => { const m = new THREE.Mesh(wg, wm); m.position.set(0, 0.625, z); m.castShadow = true; B.add(m); return m; }); return B;
  });
  const head = new THREE.Group(), spots = [-1, 1].map((e) => { const s = new THREE.SpotLight(0xfff0d0, 0, 420, 0.24, 0.6, 1.1); s.position.set(0, 2.2, e * 8.2); s.target.position.set(0, 0.2, e * 60); head.add(s, s.target); return s; });
  return { body: g, head, bogies, lamps, spots, napisy };
}

// ---------------------------------------------------------------- vnútro: dve stanovištia a strojovňa s chodbičkou
function interier() {
  const scene = new THREE.Scene(), root = new THREE.Group(); scene.add(root);
  const WALL = 0x98a3a1, LOW = 0x7f8b89, DOOR = 0xa4adaa, W2 = 0xa5aaa5, BL = 0x1d86b8, PANEL = 0x26292a, DESK = 0x43474c, RUB = 0x141516, FL = 0x5a5046, F = spec.floor;
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.03 }), levers = [], parts = new THREE.Group();
  /** stena s otvormi: [z0, z1, y0, y1] */
  const wall = (b, x, z0, z1, y0, y1, holes, col, t = 0.07) => { const zs = [z0, z1]; holes.forEach((h) => zs.push(h[0], h[1])); zs.sort((p, q) => p - q); for (let i = 1; i < zs.length; i++) { const a = zs[i - 1], c = zs[i]; if (c - a < 0.005) continue; const m = (a + c) / 2, h = holes.find((q) => m > q[0] && m < q[1]); if (!h) b.box(x, (y0 + y1) / 2, m, t, y1 - y0, c - a, col); else { b.box(x, (y0 + h[2]) / 2, m, t, h[2] - y0, c - a, col); b.box(x, (h[3] + y1) / 2, m, t, y1 - h[3], c - a, col); } } };

  // --- stanovište (postavené pre koniec −z)
  const cab = new THREE.Group(), b = new Builder(), Z0 = -5.25; let skloM = null;
  const strip = (a, c, w, h, col) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...c), l = B.distanceTo(A), m = new THREE.Matrix4().lookAt(A, B, new THREE.Vector3(1, 0, 0)).setPosition(A.clone().add(B).multiplyScalar(0.5)); b.geo(new THREE.BoxGeometry(h, w, l), col, m); };
  const zy = (y) => -zf(y) + 0.05;
  strip([0, 2.64, zy(2.64)], [0, 3.84, zy(3.84)], 0.09, 0.07, W2); // stredný stĺpik
  // roh kabíny: stĺpik čelného okna, šikmý plech rohu a bok až po dvere, presne za vonkajšou skriňou (rovnaký rez zf)
  const PERF = [], dnu = (B, q, col) => { const u = [0, 1, 2].map((k) => q[1][k] - q[0][k]), v = [0, 1, 2].map((k) => q[2][k] - q[0][k]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; B.quad(...(n[0] * -q[0][0] + n[2] * (-6 - q[0][2]) < 0 ? [...q].reverse() : q), col); };
  const DZ = -7.05, rez = (s, y) => { const f = -zf(y); return [[s * 1.03, y, f + 0.02], [s * 1.05, y, f + 0.075], [s * 1.17, y, f + 0.085], [s * 1.35, y, Math.min(DZ - 0.02, f + 0.27)], [s * 1.362, y, DZ]]; };
  for (const s of [-1, 1]) { const Y = [2.5, 2.62, 3.0, 3.3, 3.54, 3.9]; for (let k = 1; k < Y.length; k++) { const a = rez(s, Y[k - 1]), c = rez(s, Y[k]); for (let q = 0; q < 3; q++) dnu(b, [a[q], a[q + 1], c[q + 1], c[q]], q ? (q === 1 ? W2 : 0xa0a7a3) : RUB); PERF.push([s, a[3], a[4], c[4], c[3]]); }
    const P = (y, o, x) => [s * x, y, -zf(y) + o]; for (const x of [1.075, 1.155]) strip(P(2.7, 0.09, x), P(3.86, 0.09, x), 0.018, 0.022, 0x8f9691); for (let k = 0; k < 6; k++) { const y = 2.85 + k * 0.19; b.rod(P(y, 0.08, 1.115), P(y, 0.096, 1.115), 0.009, 0x7d837f, 8); } // lišty a nity stĺpika
    strip([s * 0.05, 2.7, -zf(2.7) + 0.045], [s * 1.06, 2.7, -zf(2.7) + 0.045], 0.05, 0.05, RUB); strip([s * 0.05, 3.85, -zf(3.85) + 0.045], [s * 1.06, 3.85, -zf(3.85) + 0.045], 0.05, 0.05, RUB); } // tesnenie skla dole a hore
  b.box(0, 3.93, -6.98, 2.5, 0.16, 0.3, W2).box(0, 2.52, -7.93, 2.6, 0.24, 0.14, W2).box(0, 2.05, -7.9, 2.6, 0.8, 0.1, W2);
  b.box(0, 3.95, -6.1, 2.7, 0.06, 1.8, 0xc9cbc6).box(0, F - 0.04, -6.55, 2.85, 0.08, 2.7, FL); for (let i = 0; i < 9; i++) b.box(0.62, F + 0.012, -7.35 + i * 0.09, 0.9, 0.02, 0.05, 0x6d4f34);
  for (const s of [-1, 1]) {
    // dvere s oknom: otvor v stene, v plechu dverí aj v tesnení je rovnaký
    const WZ = [-6.93, -6.31, 2.66, 3.46], X = s * 1.352, hl = [WZ];
    wall(b, s * 1.4, -7.3, Z0, F, 2.6, [], LOW); wall(b, s * 1.4, DZ, Z0, 2.6, 3.95, [WZ], WALL); wall(b, s * 1.32, -7.9, -7.28, F, 2.62, [], LOW);
    wall(b, X, -7.0, -6.24, F + 0.05, 3.72, hl, DOOR, 0.035);
    for (const z of [-7.03, -6.21]) b.box(s * 1.35, 2.74, z, 0.05, 2.14, 0.05, 0x6d7270); b.box(s * 1.35, 3.79, -6.62, 0.05, 0.05, 0.86, 0x6d7270);
    for (const z of [WZ[0], WZ[1]]) b.box(s * 1.345, 3.06, z, 0.075, 0.835, 0.035, RUB); for (const y of [WZ[2], WZ[3]]) b.box(s * 1.345, y, -6.62, 0.075, 0.035, 0.655, RUB);
    b.box(s * 1.352, 3.425, -6.62, 0.02, 0.03, 0.59, 0xb9bdbb).box(s * 1.33, 3.425, -6.62, 0.035, 0.022, 0.14, 0xd8d8d0); // posuvné sklo: rám a úchyt
    b.box(X, 2.62, -6.62, 0.09, 0.05, 0.7, 0x55595a).box(s * 1.32, 2.27, -6.36, 0.03, 0.16, 0.06, 0x55595a).rod([s * 1.3, 2.28, -6.36], [s * 1.3, 2.28, -6.52], 0.014, 0xd8d8d0, 8); // lakťová opierka, kľučka
    b.box(X - s * 0.02, 1.95, -6.62, 0.012, 0.3, 0.56, 0x6d7270); for (const z of [-7.12, -6.1]) b.rod([s * 1.3, 2.1, z], [s * 1.3, 3.3, z], 0.016, 0xe0dccb, 8).rod([s * 1.3, 2.1, z], [s * 1.38, 2.1, z], 0.012, 0xe0dccb, 6).rod([s * 1.3, 3.3, z], [s * 1.38, 3.3, z], 0.012, 0xe0dccb, 6);
    b.geo(new THREE.BoxGeometry(0.8, 0.2, 0.015), 0x2c3a34, new THREE.Matrix4().makeRotationX(0.75).setPosition(s * 0.56, 3.79, -6.98)).rod([s * 0.2, 3.87, -6.92], [s * 0.92, 3.87, -6.92], 0.01, 0x9fa3a3, 6); // slnečná clona
  }
  // vybavenie: vysielačka so slúchadlom, hodiny, lampa, vešiak, tabuľky
  b.box(0, 3.905, -6.2, 0.7, 0.04, 0.2, 0xe9ebe4);
  // pult v pravostrannom usporiadaní podľa fotografií skutočného stanovišťa: všetko analógové
  const DT = 2.42, TP = DT + 0.03, CH = 0xc9cdcf, WH = 0xe4e6e2; b.box(0.36, 2.03, -7.42, 1.86, 0.7, 0.72, BL).box(-0.2, 1.9, -7.2, 0.06, 0.5, 0.5, 0x1a7aa8).box(0.36, 1.86, -7.05, 0.9, 0.34, 0.02, 0x121314);
  b.box(0.36, DT, -7.32, 1.9, 0.06, 0.78, DESK).rod([-0.58, DT - 0.005, -6.925], [1.3, DT - 0.005, -6.925], 0.04, RUB, 12).box(-0.95, 2.0, -7.5, 0.72, 0.74, 0.6, W2).box(-0.95, 2.39, -7.5, 0.76, 0.03, 0.64, DESK);
  const TL = -0.95, py = 2.6, pz = -7.7; b.geo(new THREE.BoxGeometry(1.9, 0.4, 0.05), PANEL, new THREE.Matrix4().makeRotationX(TL + 0.35).setPosition(0.36, py, pz)); b.geo(new THREE.BoxGeometry(1.9, 0.02, 0.17), RUB, new THREE.Matrix4().makeRotationX(-0.42).setPosition(0.36, 2.728, -7.885)); // kryt od hornej hrany panela dolu k oknu
  const valec = (x, z, y0, y1, r1, c, seg = 18) => b.rod([x, TP + y0, z], [x, TP + y1, z], r1, c, seg), skrutka = (x, z) => valec(x, z, 0, 0.004, 0.009, CH, 10);
  const stitok = (x, z, r1) => { valec(x, z, 0, 0.0018, r1, WH, 26); valec(x, z, 0, 0.0026, r1 - 0.004, 0x17191a, 26); };
  const prep = (x, z, a, k = 1, strieb = false) => { stitok(x, z, 0.052 * k); valec(x, z, 0.002, 0.026, 0.032 * k, 0x0e0f10); if (strieb) { valec(x, z, 0.026, 0.034, 0.029 * k, 0x202325); valec(x, z, 0.034, 0.038, 0.024 * k, 0xaeb3b4); } b.box(x, TP + 0.036, z, 0.019 * k, 0.034, 0.068 * k, strieb ? 0xd6d9d8 : 0x0b0c0d, a).box(x + Math.sin(a) * -0.022 * k, TP + 0.054, z - Math.cos(a) * 0.022 * k, 0.004, 0.002, 0.02 * k, 0xf2f2ee, a); };
  // rozmiestnenie prepočítané z fotografie pultu (skutočný rad 350); d = o koľko je nad doskou, r = dosah myši
  const prvky = [], gomb = {}, PR = (id, x, y, z, r1) => prvky.push({ id, p: [x, y, z], r: r1 }), naPult = (id, x, z, r1 = 0.045) => PR(id, x, TP + 0.025, z, r1);
  const gombik = (id, x, z, k, strieb) => { stitok(x, z, 0.052 * k); for (let i = 0; i < 5; i++) { const t = -1.1 + i * 0.55; b.box(x + Math.sin(t) * 0.045 * k, TP + 0.003, z - Math.cos(t) * 0.045 * k, 0.002, 0.002, 0.006, WH, -t); } const q = new Builder(), y = (y0, y1, r1, c) => q.rod([0, y0, 0], [0, y1, 0], r1 * k, c, 20);
    if (strieb) { y(0.002, 0.03, 0.037, 0x101112); y(0.03, 0.036, 0.034, 0x26292b); q.box(0, 0.038, 0, 0.017 * k, 0.006, 0.062 * k, 0xd6d9d8); } else { y(0.002, 0.012, 0.036, 0x17191a); y(0.012, 0.03, 0.03, 0x0b0c0d); q.box(0, 0.034, 0, 0.026 * k, 0.03, 0.074 * k, 0x0e0f10).box(0, 0.05, -0.024 * k, 0.004, 0.002, 0.022 * k, 0xf2f2ee); }
    const m = new THREE.Mesh(q.build(), mat); m.position.set(x, TP, z); m.name = id; gomb[id] = [m]; naPult(id, x, z, 0.05 * k); return m; };
  const gm = [];
  [['svetla', -0.308], ['stierace', -0.219], ['kabina', -0.128], ['kurenie', -0.038]].forEach(([id, x]) => gm.push(gombik(id, x, -7.518, 0.82, true)));
  [['zberac', -0.414, -7.37], ['kompresor', -0.134, -7.366], ['vlakkur', -0.318, -7.215], ['ventil', -0.231, -7.215], ['vlaksv', -0.134, -7.212], ['vetranie', -0.042, -7.213], ['sklo', 0.05, -7.217], ['radenie', 0.051, -7.069]].forEach(([id, x, z]) => gm.push(gombik(id, x, z, 0.86, false)));
  // zámok riadenia so žltým príveskom, hríbik rýchlobrzdy, tri dvojice prepínačov na čiernych štítkoch
  stitok(-0.324, -7.356, 0.046); valec(-0.324, -7.356, 0, 0.012, 0.014, CH, 14); b.box(-0.324, TP + 0.013, -7.356, 0.003, 0.004, 0.018, 0x111111, 0.5).box(-0.49, TP + 0.004, -7.44, 0.085, 0.006, 0.045, 0xe3a23a, 0.25).box(-0.436, TP + 0.004, -7.43, 0.03, 0.004, 0.006, CH, 0.3); naPult('kluc', -0.324, -7.356, 0.04);
  b.box(0.05, TP + 0.001, -7.37, 0.095, 0.002, 0.085, 0x101112); valec(0.05, -7.37, 0, 0.03, 0.02, 0xaeb3b4); valec(0.05, -7.37, 0.03, 0.045, 0.04, 0xd42a2e, 26); valec(0.05, -7.37, 0.045, 0.05, 0.034, 0xe0383a, 26); naPult('hribik', 0.05, -7.37, 0.05);
  [['piesok', 'ostrek', -0.395], ['zrkadla', 'nohy', -0.232], ['repro', 'budik', -0.068]].forEach(([i0, i1, x]) => { const z = -7.072; b.box(x, TP + 0.0008, z, 0.13, 0.002, 0.088, WH).box(x, TP + 0.0014, z, 0.125, 0.002, 0.083, 0x141617); for (const [id, k] of [[i0, -0.032], [i1, 0.032]]) { b.box(x + k, TP + 0.003, z - 0.033, 0.04, 0.001, 0.007, 0xb9bcb8); valec(x + k, z + 0.008, 0.002, 0.01, 0.025, 0xb9bdbd, 20); valec(x + k, z + 0.008, 0.01, 0.022, 0.019, 0x9a9fa0, 20); const q = new Builder(); q.rod([0, 0.02, 0], [0, 0.03, 0], 0.016, 0x101112, 16).box(0, 0.036, 0, 0.011, 0.018, 0.04, 0x0b0c0d); const m = new THREE.Mesh(q.build(), mat); m.position.set(x + k, TP, z + 0.008); m.name = id; gomb[id] = [m]; gm.push(m); naPult(id, x + k, z, 0.03); } });
  for (const [x, z] of [[-0.555, -7.5], [0.09, -7.53], [-0.555, -6.985], [0.09, -6.985], [0.13, -7.55], [0.78, -7.55], [0.78, -6.985], [0.13, -6.985], [1.27, -7.0]]) skrutka(x, z); for (const x of [0.11, 0.8]) b.box(x, TP + 0.001, -7.27, 0.004, 0.003, 0.66, 0x8d9294);
  // stredná časť: čierne oblúkové kryty pák, drevená tyč s dvoma gombíkmi, kožené držadlá na hrane
  for (const [x, z] of [[0.207, -7.305], [0.682, -7.296]]) { b.geo(new THREE.CylinderGeometry(0.088, 0.088, 0.078, 30, 1, false, 0, Math.PI), 0x1a1c1d, new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(x, TP - 0.034, z)); for (const k of [-0.041, 0.041]) b.geo(new THREE.CylinderGeometry(0.0895, 0.0895, 0.004, 30, 1, false, 0, Math.PI), 0x8c9090, new THREE.Matrix4().makeRotationZ(Math.PI / 2).setPosition(x + k, TP - 0.034, z)); b.box(x, TP + 0.0545, z, 0.012, 0.002, 0.06, 0x050606); for (let i = 0; i < 9; i++) { const t = -0.95 + i * 0.2375; for (const s of [-1, 1]) b.box(x + s * 0.024, TP - 0.034 + Math.cos(t) * 0.0885, z + Math.sin(t) * 0.0885, i % 2 ? 0.01 : 0.018, 0.002, 0.004, WH, 0, t); } }
  b.rod([0.25, TP + 0.034, -7.082], [0.735, TP + 0.034, -7.09], 0.0145, 0xb58c46, 14); for (const [id, x, z] of [['bdel1', 0.238, -7.08], ['bdel2', 0.745, -7.09]]) { b.box(x, TP + 0.001, z, 0.085, 0.003, 0.075, 0x9db4c6); valec(x, z, 0, 0.02, 0.024, 0xaab0b2); valec(x, z, 0.02, 0.048, 0.015, 0x222425); valec(x, z, 0.045, 0.062, 0.031, 0x0c0d0e, 24); PR('bdel', x, TP + 0.045, z, 0.045); }
  for (const [x0, x1] of [[0.0, 0.27], [0.6, 0.83]]) { b.rod([x0 + 0.05, DT + 0.01, -6.868], [x1 - 0.05, DT + 0.01, -6.868], 0.019, 0x6c6462, 14); for (const [p, q] of [[x0, x0 + 0.055], [x1, x1 - 0.055]]) b.rod([p, DT - 0.015, -6.92], [q, DT + 0.01, -6.868], 0.02, 0x8b4328, 12); }
  // pravá časť: päť tlačidiel na dvoch štítkoch, brzdič, priamočinná brzda
  b.box(0.915, TP + 0.0008, -7.09, 0.2, 0.002, 0.066, WH).box(0.915, TP + 0.0014, -7.09, 0.196, 0.002, 0.062, 0x141617).box(0.952, TP + 0.0008, -6.99, 0.135, 0.002, 0.062, WH).box(0.952, TP + 0.0014, -6.99, 0.131, 0.002, 0.058, 0x141617);
  for (const [id, x, z] of [['hukacka', 0.851, -7.09], ['vysiel', 0.915, -7.09], ['mapa', 0.979, -7.09], ['pohlad', 0.92, -6.99], ['vstat', 0.985, -6.99]]) { valec(x, z, 0.002, 0.012, 0.024, 0xb4b9ba, 22); valec(x, z, 0.012, 0.016, 0.018, 0x3a3f41, 20); valec(x, z, 0.016, 0.018, 0.012, 0xc9cdcd, 18); naPult(id, x, z, 0.03); }
  b.geo(new THREE.CylinderGeometry(0.05, 0.1, 0.15, 20), 0x8d9292, new THREE.Matrix4().makeTranslation(1.05, TP + 0.075, -7.42)); valec(1.05, -7.42, 0, 0.02, 0.115, 0x767b7b, 24); b.rod([1.05, TP + 0.06, -7.42], [1.26, TP + 0.03, -7.46], 0.022, 0x6d7272, 10);
  valec(1.17, -7.05, 0, 0.004, 0.082, WH, 28); valec(1.17, -7.05, 0, 0.012, 0.079, 0x1d2021, 28); valec(1.17, -7.05, 0.01, 0.07, 0.036, 0x1a1c1d); valec(1.17, -7.05, 0.07, 0.078, 0.022, 0x3a3e40); b.rod([1.19, TP + 0.06, -7.05], [1.1, TP + 0.066, -7.03], 0.022, 0x8f9495, 14).rod([1.1, TP + 0.066, -7.03], [1.075, TP + 0.068, -7.025], 0.024, 0xb3402a, 14); PR('pbrzda', 1.15, TP + 0.05, -7.045, 0.085);
  // telefón vysielačky vľavo na pulte, krútená šnúra
  b.box(-0.8, 2.425, -7.33, 0.2, 0.05, 0.34, 0x101112).box(-0.8, 2.475, -7.33, 0.06, 0.035, 0.3, 0x17181a); for (const z of [-7.46, -7.2]) b.box(-0.8, 2.462, z, 0.075, 0.05, 0.075, 0x17181a); { let p = null; for (let i = 0; i <= 70; i++) { const t = i / 70, a = t * 75, q = [-0.74 + t * 0.12 + Math.cos(a) * 0.012, 2.44 - Math.sin(t * 3.14) * 0.05 + Math.sin(a) * 0.012, -7.17 + t * 0.2]; if (p) b.rod(p, q, 0.0035, 0x0c0d0e, 4); p = q; } } b.box(-1.05, 2.415, -7.38, 0.24, 0.01, 0.32, 0xefeadb);
  PR('telefon', -0.8, 2.47, -7.33, 0.13);
  b.geo(new THREE.BoxGeometry(0.34, 0.05, 0.3), RUB, new THREE.Matrix4().makeRotationX(0.35).setPosition(0.62, F + 0.1, -7.3)); b.box(0, 2.655, -7.9, 2.3, 0.02, 0.03, 0xb59a5a);
  // sedačka
  const seatB = b; const bs = new Builder(); { const x = 0.62, z = -6.3; bs.rod([x, F, z], [x, F + 0.34, z], 0.05, 0x55595a, 12).box(x, F + 0.02, z, 0.42, 0.04, 0.42, 0x3a3e40).box(x, F + 0.42, z, 0.48, 0.12, 0.46, 0x2c4a63).box(x, F + 0.82, z + 0.27, 0.46, 0.66, 0.1, 0x2c4a63, 0, 0.14).box(x, F + 1.2, z + 0.33, 0.28, 0.14, 0.08, 0x2c4a63); }
  for (const s of [-1, 1]) b.rod([s * 1.0, 2.68, -7.94], [s * 0.42, 2.78, -7.88], 0.006, RUB);
  cab.add(new THREE.Mesh(seatB.build(), mat), new THREE.Mesh(bs.build(), mat));
  // panel prístrojov: jeden obrázok
  const MK = 1.5, cv = document.createElement('canvas'); cv.width = 1536 * MK; cv.height = 324 * MK; const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const pn = new THREE.Mesh(new THREE.PlaneGeometry(1.88, 0.3966), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); pn.rotation.x = TL + 0.35; pn.position.set(0.36, py + 0.0146, pz + 0.0212); cab.add(pn);
  { // plastické časti panela: madlá terminálu, kryt mikrofónu, gombíky a tlačidlá
    const TH = TL + 0.35, S1 = Math.sin(TH), C1 = Math.cos(TH), q = new Builder(), bod = (cx, cy, h = 0) => { const u = (cx / 1536 - 0.5) * 1.88, v = (0.5 - cy / 324) * 0.3966; return [0.36 + u, py + 0.0146 + v * C1 - h * S1, pz + 0.0212 + v * S1 + h * C1]; };
    const kolik = (cx, cy, h0, h1, r1, c, seg = 20) => q.rod(bod(cx, cy, h0), bod(cx, cy, h1), r1, c, seg), hr = (cx, cy, w, h, d, c) => { const p = bod(cx, cy, d / 2); q.geo(new THREE.BoxGeometry(w / 1536 * 1.88, h / 324 * 0.3966, d), c, new THREE.Matrix4().makeRotationX(TH).setPosition(...p)); };
    for (const x of [20, 452]) { q.rod(bod(x, 26, 0.028), bod(x, 206, 0.028), 0.008, 0x15181a, 10); for (const y of [26, 206]) kolik(x, y, 0, 0.03, 0.009, 0x0c0d0e, 10); }
    kolik(96, 262, 0, 0.004, 0.03, 0x3a3e40, 26); kolik(96, 262, 0.004, 0.026, 0.024, 0x15171a, 26); kolik(96, 262, 0.026, 0.029, 0.018, 0x2b2f31, 22);
    hr(1012, 196, 104, 54, 0.05, 0x43484b); hr(1012, 184, 96, 18, 0.062, 0x53595c);
    kolik(1332, 226, 0, 0.003, 0.026, 0x4d6f9a, 24); kolik(1332, 226, 0.003, 0.024, 0.019, 0x1c1f2c, 22); kolik(1458, 46, 0, 0.006, 0.024, 0xa9adad, 24); kolik(1458, 46, 0.006, 0.01, 0.019, 0x1a1c1d, 22); kolik(1478, 226, 0, 0.022, 0.022, 0x111213, 22);
    const pr = (id, cx, cy, r1) => PR(id, ...bod(cx, cy, 0.01), r1 * 1.88 / 1536); pr('vysiel', 232, 112, 120); pr('osvetl', 96, 262, 34); pr('bat', 291, 266, 34); pr('vzdm', 361, 266, 34); pr('trolej', 546, 88, 58); pr('prud1', 670, 88, 58); pr('trolej2', 546, 242, 58); pr('prud2', 670, 242, 58); pr('rychlo', 850, 116, 96); pr('klav', 908, 268, 38); pr('mikro', 1012, 190, 56); pr('valec', 1196, 88, 58); pr('vzduch', 1328, 78, 58); pr('km', 1202, 240, 46); pr('jas', 1332, 226, 26); pr('kontrola', 1458, 46, 26); pr('hvzap', 1440, 118, 26); pr('hvvyp', 1498, 112, 26); pr('voltm', 1478, 226, 30);
    cab.add(new THREE.Mesh(q.build(), mat)); }
  // dierovaný plech stien
  { const q = document.createElement('canvas'); q.width = q.height = 32; const h = q.getContext('2d'); h.fillStyle = '#fff'; h.fillRect(0, 0, 32, 32); h.fillStyle = '#39403f'; h.beginPath(); h.arc(16, 16, 5.5, 0, 7); h.fill(); for (const s of [-1, 1]) for (const [z0, z1, y0, y1] of [[-6.05, -5.32, 1.75, 3.9]]) { const x = new THREE.CanvasTexture(q); x.wrapS = x.wrapT = THREE.RepeatWrapping; x.repeat.set((z1 - z0) / 0.03, (y1 - y0) / 0.03); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; const m = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0, y1 - y0), new THREE.MeshStandardMaterial({ map: x, color: WALL, roughness: 0.7 })); m.rotation.y = -s * Math.PI / 2; m.position.set(s * 1.362, (y0 + y1) / 2, (z0 + z1) / 2); cab.add(m); }
    // ten istý plech v rohu pri stĺpiku a sklá v oknách
    const pp = [], pu = []; for (const [sd, ...Q] of PERF) { const u = [Q[1][0] - Q[0][0], 0, Q[1][2] - Q[0][2]], v = [Q[2][0] - Q[0][0], Q[2][1] - Q[0][1], 0], nx = u[1] * v[2] - u[2] * v[1]; const q = nx * -sd < 0 ? [Q[0], Q[2], Q[1], Q[0], Q[3], Q[2]] : [Q[0], Q[1], Q[2], Q[0], Q[2], Q[3]]; for (const c of q) { pp.push(...c); pu.push(c[2] / 0.03, c[1] / 0.03); } }
    const pt = new THREE.CanvasTexture(q); pt.wrapS = pt.wrapT = THREE.RepeatWrapping; pt.colorSpace = THREE.SRGBColorSpace; pt.anisotropy = 8; const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); pg.setAttribute('uv', new THREE.Float32BufferAttribute(pu, 2)); pg.computeVertexNormals(); cab.add(new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ map: pt, color: WALL, roughness: 0.7 })));
    const oc = document.createElement('canvas'); oc.width = oc.height = 256; const og = oc.getContext('2d'); og.fillStyle = 'rgba(190,222,216,.1)'; og.fillRect(0, 0, 256, 256); for (const [x, w, a] of [[10, 60, 0.26], [88, 16, 0.2], [165, 70, 0.15]]) { const l = og.createLinearGradient(x, 0, x + w, w * 0.35); l.addColorStop(0, 'rgba(255,255,255,0)'); l.addColorStop(0.5, `rgba(255,255,255,${a})`); l.addColorStop(1, 'rgba(255,255,255,0)'); og.fillStyle = l; og.beginPath(); og.moveTo(x + 60, 0); og.lineTo(x + w + 60, 0); og.lineTo(x + w, 256); og.lineTo(x, 256); og.fill(); }
    const ot = new THREE.CanvasTexture(oc); ot.colorSpace = THREE.SRGBColorSpace; skloM = new THREE.MeshBasicMaterial({ map: ot, transparent: true, depthWrite: false, side: THREE.DoubleSide }); const sg = new THREE.BufferGeometry(), sp = [], su = [], si = []; const tab = (Q) => { const n = sp.length / 3; Q.forEach((c) => sp.push(...c)); su.push(0, 0, 1, 0, 1, 1, 0, 1); si.push(n, n + 1, n + 2, n, n + 2, n + 3); };
    for (const s of [-1, 1]) { tab([[s * 0.04, 2.68, -zf(2.68) + 0.03], [s * 1.06, 2.68, -zf(2.68) + 0.03], [s * 1.06, 3.87, -zf(3.87) + 0.03], [s * 0.04, 3.87, -zf(3.87) + 0.03]]); tab([[s * 1.352, 2.66, -6.93], [s * 1.352, 2.66, -6.31], [s * 1.352, 3.425, -6.31], [s * 1.352, 3.425, -6.93]]); }
    sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(su, 2)); sg.setIndex(si); const so = new THREE.Mesh(sg, skloM); so.renderOrder = 5; cab.add(so); }
  const lever = (x, z, len, T) => { const G = new THREE.Group(), q = new Builder(); if (T) { q.rod([0, 0, 0], [0, len * 0.55, 0], 0.011, 0x2c2f30, 12).rod([0, len * 0.5, 0], [0, len, 0], 0.0145, 0x3f4344, 14).rod([-0.05, len + 0.008, 0], [0.04, len + 0.014, 0], 0.0215, 0x5b5f60, 18).geo(new THREE.SphereGeometry(0.0215, 14, 10), 0x5b5f60, new THREE.Matrix4().makeTranslation(-0.05, len + 0.008, 0)).geo(new THREE.SphereGeometry(0.0215, 14, 10), 0x65696a, new THREE.Matrix4().makeTranslation(0.04, len + 0.014, 0)); } else q.rod([0, 0, 0], [0, len * 0.62, 0], 0.024, 0x7d8283, 14).rod([0, len * 0.6, 0], [0.1, len * 0.86, 0.03], 0.021, RUB, 12).geo(new THREE.SphereGeometry(0.026, 12, 10), 0xc4332a, new THREE.Matrix4().makeTranslation(0, len * 0.66, 0)); G.add(new THREE.Mesh(q.build(), mat)); G.position.set(x, DT + 0.05, z); G.userData.len = len; return G; };
  cab.add(...gm); cab.add(lever(0.207, -7.305, 0.185, true), lever(0.682, -7.296, 0.185, true), lever(1.05, -7.42, 0.24, false));
  const cab2 = cab.clone(); cab2.rotation.y = Math.PI; parts.add(cab, cab2); for (const c of [cab, cab2]) { const n = c.children.length; levers.push({ rev: c.children[n - 3], power: c.children[n - 2], brake: c.children[n - 1] }); } for (const id in gomb) gomb[id].push(cab2.getObjectByName(id));
  // zadná stena s dverami do chodbičky strojovne: na druhom stanovišti zrkadlovo, aby dvere boli oproti chodbičke (x 0,62–1,3)
  [cab, cab2].forEach((c, i) => { const m = i ? -1 : 1, b = new Builder(), B = (x, y, z, w, h, d, col) => b.box(x * m, y, z, w, h, d, col), T = (x, y0, y1, z, r1, col) => b.rod([x * m, y0, z], [x * m, y1, z], r1, col, 12);
    B(-0.41, 2.8, Z0, 1.98, 2.3, 0.07, WALL); B(0.96, 3.76, Z0, 0.76, 0.4, 0.07, WALL); B(1.36, 2.8, Z0, 0.09, 2.3, 0.07, WALL); for (const x of [0.59, 1.32]) B(x, 2.6, Z0, 0.05, 1.92, 0.12, 0x6d7270); B(0.955, 3.57, Z0, 0.78, 0.05, 0.12, 0x6d7270);
    B(-1.0, 2.3, Z0 + 0.1, 0.5, 1.3, 0.14, 0xaeb3a8); B(-0.77, 2.35, Z0 + 0.18, 0.02, 0.14, 0.02, 0x55595a); for (let k = 0; k < 6; k++) B(-1.0, 1.85 + k * 0.05, Z0 + 0.172, 0.34, 0.015, 0.01, 0x6d7270); T(0.35, 1.9, 2.4, Z0 + 0.13, 0.07, 0xc4261d); T(0.35, 2.4, 2.47, Z0 + 0.13, 0.025, 0x222222); B(-0.35, 3.0, Z0 + 0.05, 0.5, 0.35, 0.02, 0xe9e4d2);
    b.rod([-0.1 * m, 3.45, Z0 + 0.04], [-0.1 * m, 3.45, Z0 + 0.075], 0.15, 0x33383a, 24).rod([-0.1 * m, 3.45, Z0 + 0.07], [-0.1 * m, 3.45, Z0 + 0.08], 0.13, 0xf2f0e6, 24); B(-0.1, 3.495, Z0 + 0.085, 0.012, 0.09, 0.006, RUB); B(-0.065, 3.45, Z0 + 0.085, 0.07, 0.012, 0.006, RUB);
    if (!i) { const x = -0.75, z = -6.0; b.rod([x, F, z], [x, F + 0.34, z], 0.05, 0x55595a, 12).box(x, F + 0.02, z, 0.42, 0.04, 0.42, 0x3a3e40).box(x, F + 0.42, z, 0.48, 0.12, 0.46, 0x2c4a63).box(x, F + 0.82, z + 0.27, 0.46, 0.66, 0.1, 0x2c4a63, 0, 0.14).box(x, F + 1.2, z + 0.33, 0.28, 0.14, 0.08, 0x2c4a63); }
    c.add(new THREE.Mesh(b.build(), mat)); });
  // zrkadlovo otočené stanovište 2 má dvere vľavo od rušňovodiča, preto druhá zadná stena je v strojovni
  // --- strojovňa
  const m = new Builder(), cage = []; m.box(0.96, F - 0.04, 0, 0.8, 0.08, 10.6, 0x55595a); for (let z = -5.1; z < 5.1; z += 0.2) m.box(0.96, F + 0.004, z, 0.74, 0.012, 0.03, 0x74797a);
  wall(m, 1.4, -5.3, 5.3, F, 3.5, [[-4.59, -3.41, 2.73, 3.27], [-2.04, -0.86, 2.73, 3.27], [0.86, 2.04, 2.73, 3.27], [3.41, 4.59, 2.73, 3.27]], 0xb7bab2);
  m.geo(new THREE.BoxGeometry(0.62, 0.05, 10.6), 0xa7aaa4, new THREE.Matrix4().makeRotationZ(-0.95).setPosition(1.26, 3.72, 0)).box(-0.42, F - 0.05, 0, 2.0, 0.08, 10.6, 0x4a4f50).box(1.38, F - 0.05, 0, 0.12, 0.08, 10.6, 0x4a4f50).box(0.75, 3.93, 0, 0.8, 0.05, 10.6, 0xa7aaa4).box(-0.4, 3.95, 0, 1.9, 0.05, 10.6, 0x8d918c).box(-1.4, 2.8, 0, 0.06, 2.4, 10.6, 0x7a7e7a);
  const GR = 0x8fa08c, X0 = 0.58; // zariadenia vľavo od chodbičky
  for (const e of [-1, 1]) { m.rod([-0.45, 2.7, e * 4.0], [0.5, 2.7, e * 4.0], 0.72, GR, 28).rod([0.5, 2.7, e * 4.0], [0.56, 2.7, e * 4.0], 0.5, 0x4a5250, 28).box(-0.45, F + 0.18, e * 4.0, 1.9, 0.36, 1.6, 0x5c6462).rod([X0 - 0.05, 2.7, e * 4.0], [X0, 2.7, e * 4.0], 0.14, 0xc9c24a, 16); for (let k = 0; k < 6; k++) { const a = k / 6 * 6.283; m.rod([0.56, 2.7 + Math.cos(a) * 0.14, e * 4 + Math.sin(a) * 0.14], [0.56, 2.7 + Math.cos(a) * 0.49, e * 4 + Math.sin(a) * 0.49], 0.03, 0x79817e, 6); } }
  m.box(-0.4, 2.65, -2.72, 1.9, 1.95, 0.7, 0xa3a79c).box(X0 - 0.02, 2.7, -2.72, 0.03, 1.6, 0.56, 0x8e9388).box(X0 + 0.005, 2.7, -2.52, 0.03, 0.14, 0.03, 0x2b2e2f).box(X0 + 0.01, 3.3, -2.72, 0.01, 0.12, 0.3, 0xf2ca2a);
  for (let k = 0; k < 4; k++) for (let i = 0; i < 9; i++) { const y = F + 0.35 + k * 0.42, z = -1.95 + i * 0.42; m.box(-0.1, y, z, 0.5, 0.26, 0.22, 0x5a3a24).box(0.2, y + 0.02, z, 0.12, 0.18, 0.16, 0x2f3335).box(0.24, y + 0.15, z, 0.05, 0.03, 0.3, 0xb87333); } for (let k = 0; k < 4; k++) m.rod([0.34, F + 0.2 + k * 0.42, -2.1], [0.34, F + 0.2 + k * 0.42, 1.8], 0.018, 0xb87333, 6);
  { const q = new THREE.Matrix4().makeRotationZ(0.42).setPosition(-0.3, 3.72, -0.1); m.geo(new THREE.BoxGeometry(1.7, 0.05, 4.2), 0x9aa09a, q); }
  m.rod([-0.3, 2.35, 2.35], [-0.3, 2.35, 2.95], 0.3, 0x4a6a4c, 18).rod([0.15, F + 0.5, 2.3], [0.15, F + 0.5, 3.0], 0.2, 0x4a6a4c, 18).box(-0.2, F + 0.12, 2.65, 1.3, 0.24, 0.8, 0x4a4e50); for (const [x, y] of [[0.3, 2.9], [0.42, 3.05], [0.36, 3.2]]) m.rod([x, y, 2.2], [x, y, 5.1], 0.022, x > 0.4 ? 0xc4261d : 0x9aa0a0, 8);
  for (const y of [3.42, 3.5]) m.rod([1.33, y, -5.1], [1.33, y, 5.1], 0.02, 0x707675, 8);
  for (const z of [-4.9, -2.3, 2.1, 4.9]) m.box(X0, 2.8, z, 0.05, 2.2, 0.05, 0x5d6361);
  const lampG = new Builder(); for (const z of [-3.6, 0, 3.6]) lampG.box(1.0, 3.88, z, 0.12, 0.04, 0.7, 0xfff4d8); parts.add(new THREE.Mesh(m.build(), mat), new THREE.Mesh(lampG.build(), new THREE.MeshBasicMaterial({ vertexColors: true })));
  const gc = document.createElement('canvas'); gc.width = gc.height = 64; const gq = gc.getContext('2d'); gq.strokeStyle = '#6f7674'; gq.lineWidth = 5; gq.beginPath(); gq.moveTo(0, 0); gq.lineTo(64, 64); gq.moveTo(64, 0); gq.lineTo(0, 64); gq.stroke(); const gt = new THREE.CanvasTexture(gc); gt.wrapS = gt.wrapT = THREE.RepeatWrapping; gt.repeat.set(62, 32); gt.colorSpace = THREE.SRGBColorSpace;
  const net = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2.2), new THREE.MeshStandardMaterial({ map: gt, alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.6 })); net.rotation.y = Math.PI / 2; net.position.set(X0, 2.78, -0.1); parts.add(net);
  const sg = document.createElement('canvas'); sg.width = 256; sg.height = 128; const sq = sg.getContext('2d'); sq.fillStyle = '#f2ca2a'; sq.fillRect(0, 0, 256, 128); sq.fillStyle = '#151515'; sq.font = '700 30px Arial'; sq.textAlign = 'center'; sq.fillText('VYSOKÉ NAPÄTIE', 128, 54); sq.font = '700 22px Arial'; sq.fillText('3 000 V / 25 000 V', 128, 94); const st = new THREE.CanvasTexture(sg); st.colorSpace = THREE.SRGBColorSpace; const sm = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.25), new THREE.MeshStandardMaterial({ map: st })); sm.rotation.y = Math.PI / 2; sm.position.set(X0 + 0.012, 3.05, 0.5); parts.add(sm);
  // tabuľa pri konci s vozňami (+z)
  const zc = document.createElement('canvas'); zc.width = 512; zc.height = 160; const zq = zc.getContext('2d'); zq.fillStyle = '#1f7a45'; zq.fillRect(0, 0, 512, 160); zq.strokeStyle = '#ffffff'; zq.lineWidth = 8; zq.strokeRect(10, 10, 492, 140); zq.fillStyle = '#ffffff'; zq.font = '700 62px Arial'; zq.textAlign = 'center'; zq.textBaseline = 'middle'; zq.fillText('DO VLAKU ▲', 256, 84); const zt = new THREE.CanvasTexture(zc); zt.colorSpace = THREE.SRGBColorSpace; const znak = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.225), new THREE.MeshBasicMaterial({ map: zt })); znak.rotation.y = Math.PI; znak.position.set(0.35, 3.62, 6.75); parts.add(znak); const znak2 = znak.clone(); znak2.position.set(0.96, 3.74, 5.2); znak2.scale.setScalar(0.8); parts.add(znak2);
  root.add(parts);
  const hemi = new THREE.HemisphereLight(0xffffff, 0x8f877a, 1.1), sun = new THREE.DirectionalLight(0xffffff, 1.0), lamp = [-6.3, -2.4, 2.4, 6.3].map((z) => { const l = new THREE.PointLight(0xffe2b8, 0, 5.5, 1.3); l.position.set(Math.abs(z) > 5 ? 0 : 0.95, 3.75, z); scene.add(l); return l; }); scene.add(hemi, sun);
  // slabé teplé svetlo z prístrojov na pult
  const svit = new THREE.PointLight(0xffb868, 0, 1.1, 1.2); scene.add(svit);

  // --- maľovanie panela podľa fotografie; br = jas plechu, pd = podsvietenie ciferníkov (0–1)
  const g = cv.getContext('2d'); let br = 1, pd = 0, podpis = '';
  const mix = (h, k, w = 0) => { const n = parseInt(h.slice(1), 16), R0 = n >> 16, G0 = n >> 8 & 255, B0 = n & 255; return `rgb(${Math.min(255, R0 * (k + w)) | 0},${Math.min(255, G0 * (k + w * 0.8)) | 0},${Math.min(255, B0 * (k + w * 0.5)) | 0})`; }, col = (h) => mix(h, br), sv = (h) => mix(h, br, pd * 0.62);
  const T = (t, x, y, s, c, a = 'left', w = 700) => { g.font = `${w} ${s}px Arial`; g.fillStyle = c; g.textAlign = a; g.fillText(t, x, y); };
  const box = (x, y, w, h, c, r = 6) => { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }, kruh = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }, ciara = (x0, y0, x1, y1, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  /** svetlo žiarovky v prístroji: slabá žiara na plech okolo a svetlejší stred ciferníka */
  const ziara = (x, y, r) => { if (pd < 0.02) return; const q = g.createRadialGradient(x, y, r * 0.5, x, y, r * 1.5); q.addColorStop(0, `rgba(255,190,110,${0.26 * pd})`); q.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = q; g.fillRect(x - r * 1.5, y - r * 1.5, r * 3, r * 3); }, tien = (x, y, r) => { if (pd < 0.02) return; const q = g.createRadialGradient(x, y - r * 0.5, r * 0.2, x, y, r * 1.35); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(1, `rgba(20,8,0,${0.5 * pd})`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  /** štvorcový prístroj: os ručičky v strede, stupnica oblúkom hore */
  const stvor = (x, y, s, v, max, u, n) => { ziara(x + s / 2, y + s / 2, s * 0.7); box(x - 5, y - 5, s + 10, s + 10, col('#0a0b0b'), 3); box(x, y, s, s, sv('#f1efe4'), 2); const cx = x + s * 0.46, cy = y + s * 0.58, A = (k) => (-215 + 200 * k) * Math.PI / 180, k0 = sv('#23251f'); g.save(); g.beginPath(); g.rect(x, y, s, s); g.clip(); g.strokeStyle = sv('#4d8a55'); g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, s * 0.46, A(0.28), A(0.75)); g.stroke();
    for (let i = 0; i <= 20; i++) { const a = A(i / 20), R1 = s * 0.44, R2 = i % 5 ? s * 0.39 : s * 0.34; ciara(cx + Math.cos(a) * R1, cy + Math.sin(a) * R1, cx + Math.cos(a) * R2, cy + Math.sin(a) * R2, i % 5 ? 1.2 : 2.4, k0); if (!(i % 5)) T(String(Math.round(max * i / 20 * 10) / 10), cx + Math.cos(a) * s * 0.25, cy + Math.sin(a) * s * 0.25, 10, k0, 'center', 600); }
    T(u, cx + s * 0.28, cy + s * 0.28, 15, k0, 'center'); T(n, x + s * 0.12, y + s * 0.92, 7, k0, 'left', 500); const a = A(Math.min(1.02, Math.max(0, v / max))); ciara(cx - Math.cos(a) * s * 0.1, cy - Math.sin(a) * s * 0.1, cx + Math.cos(a) * s * 0.42, cy + Math.sin(a) * s * 0.42, 2.6, sv('#141514')); kruh(cx, cy, 6.5, sv('#202220')); kruh(cx, cy, 2.5, sv('#8a8c84')); g.restore(); tien(x + s / 2, y + s / 2, s / 2); };
  const maly = (x, y, v) => { ziara(x + 29, y + 30, 34); box(x - 2, y - 2, 62, 74, col('#8c9091'), 3); box(x, y, 58, 44, sv('#efede3'), 2); box(x, y + 44, 58, 26, sv('#b9bcb9'), 2); const A = (k) => (-150 + 120 * k) * Math.PI / 180, cx = x + 29, cy = y + 42, k0 = sv('#222222'); g.save(); g.beginPath(); g.rect(x, y, 58, 44); g.clip(); for (let i = 0; i <= 10; i++) { const a = A(i / 10); ciara(cx + Math.cos(a) * 31, cy + Math.sin(a) * 31, cx + Math.cos(a) * (i % 5 ? 26 : 22), cy + Math.sin(a) * (i % 5 ? 26 : 22), i % 5 ? 1 : 2, k0); } const a = A(v); ciara(cx, cy, cx + Math.cos(a) * 28, cy + Math.sin(a) * 28, 2, k0); g.restore(); kruh(cx, y + 56, 5, col('#111111')); };
  const mano = (cx, cy, r, vals, max) => { ziara(cx, cy, r); kruh(cx, cy, r + 6, col('#1b1d1e')); kruh(cx, cy, r + 3, col('#8a8f90')); kruh(cx, cy, r, sv('#f0eee3')); const A = (v) => (-225 + 270 * Math.min(1, Math.max(0, v / max))) * Math.PI / 180, k0 = sv('#202020'); for (let v = 0; v <= max * 5; v++) { const a = A(v / 5), k = v % 10 ? (v % 5 ? 0.88 : 0.83) : 0.76; ciara(cx + Math.cos(a) * r * 0.95, cy + Math.sin(a) * r * 0.95, cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k, v % 5 ? 0.9 : 2, k0); if (!(v % 10)) T(String(v / 5), cx + Math.cos(a) * r * 0.58, cy + Math.sin(a) * r * 0.58, 13, k0, 'center'); } T('bar', cx, cy + r * 0.62, 11, k0, 'center'); vals.forEach((v, i) => { const a = A(v); ciara(cx - Math.cos(a) * r * 0.2, cy - Math.sin(a) * r * 0.2, cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86, 3, sv(i ? '#b02818' : '#111111')); }); kruh(cx, cy, 5, k0); tien(cx, cy, r); };
  const rychlomer = (cx, cy, r, v) => { box(cx - r - 10, cy - r - 10, 2 * r + 20, 2 * r + 20, col('#0c0d0e'), 5); g.strokeStyle = col('#4a4f51'); g.lineWidth = 3; g.strokeRect(cx - r - 8, cy - r - 8, 2 * r + 16, 2 * r + 16); ziara(cx, cy, r * 0.75); kruh(cx, cy, r, sv('#0a0b0c')); const A = (q) => (-240 + 270 * Math.min(1, Math.max(0, q / 180))) * Math.PI / 180, bi = mix('#f0efe6', Math.max(br, 0.12), pd * 0.75), ce = mix('#e0362a', Math.max(br, 0.12), pd * 0.9); for (let q = 0; q <= 180; q += 2) { const a = A(q), big = q % 20 === 0, k = big ? 0.78 : q % 10 ? 0.88 : 0.83; ciara(cx + Math.cos(a) * r * 0.92, cy + Math.sin(a) * r * 0.92, cx + Math.cos(a) * r * k, cy + Math.sin(a) * r * k, big ? 3 : q % 10 ? 1 : 2, bi); if (q >= 40 && q % 4 === 0) kruh(cx + Math.cos(a) * r * 0.97, cy + Math.sin(a) * r * 0.97, 1.7, ce); if (big) T(String(q), cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62, 15, bi, 'center'); }
    T('km/h', cx + 4, cy + r * 0.3, 11, bi, 'center', 600); box(cx - 24, cy + r * 0.52, 62, 24, mix('#2b2f1c', Math.max(br, 0.2), pd * 0.6), 3); T(String(Math.round(v)), cx + 7, cy + r * 0.52 + 13, 18, mix('#c9d86a', Math.max(br, 0.35), pd * 0.4), 'center'); const a = A(v); ciara(cx - Math.cos(a) * 14, cy - Math.sin(a) * 14, cx + Math.cos(a) * r * 0.82, cy + Math.sin(a) * r * 0.82, 5, ce); kruh(cx, cy, 9, col('#17191a')); };
  const sroub = (x, y) => { kruh(x, y, 4.5, col('#a09a90')); ciara(x - 3, y - 2, x + 3, y + 2, 1.5, col('#2b2d2e')); }, stitk = (t, x, y, w) => { box(x - w / 2, y - 8, w, 16, col('#101112'), 2); g.strokeStyle = col('#9ea3a3'); g.lineWidth = 1; g.strokeRect(x - w / 2, y - 8, w, 16); T(t, x, y + 1, 9, sv('#e8e8e0'), 'center', 600); };
  /** d = údaje vlaku, night = tma (0–1), d.osv = gombík osvetlenia prístrojov (0–3) */
  function panel(d, night) {
    const osv = d.osv === undefined ? 2 : d.osv; night = Math.round(night * 20) / 20; svit.position.set(...(d.sed === 1 ? [-0.42, 2.8, 7.42] : [0.42, 2.8, -7.42])); svit.intensity = night * osv * 0.12;
    const ps = [d.time, d.st, Math.round(d.v * 2), Math.round(d.kv * 30), Math.round(d.i1 / 8), Math.round(d.pipe * 25), Math.round(d.cyl * 25), d.power > 0, d.brake > 0, d.emerg, d.over, d.hv, Math.floor((d.km || 0) * 10), night, osv].join(); if (ps === podpis) return; podpis = ps;
    br = 1 - night * 0.86; pd = night * [0, 0.5, 0.85, 1.2][osv]; g.setTransform(MK, 0, 0, MK, 0, 0); g.textBaseline = 'middle'; g.fillStyle = col('#191b1c'); g.fillRect(0, 0, 1536, 324); for (const x of [474, 744, 956, 1122, 1400]) { ciara(x, 4, x, 320, 4, col('#090a0a')); ciara(x + 3, 4, x + 3, 320, 1, col('#3a3e40')); }
    // terminál Kapsch: zelený displej, oranžové a modré tlačidlá, dve klávesnice
    box(6, 6, 462, 212, col('#0c0d0e'), 6); box(30, 12, 414, 200, col('#2b2e30'), 4); T('KAPSCH', 372, 28, 17, sv('#d2a63c')); box(46, 44, 196, 66, '#040706', 3); g.strokeStyle = col('#8d9294'); g.lineWidth = 1; g.strokeRect(40, 38, 208, 78); g.save(); g.beginPath(); g.rect(48, 46, 192, 62); g.clip(); T(d.time + '  350 001', 56, 64, 19, '#37c79a', 'left', 600); T((d.st || '').slice(0, 20), 56, 91, 16, '#2fae88', 'left', 600); g.restore();
    const kl = (x, y, w, h, c, t, tc) => { box(x, y, w, h, mix(c, br, pd * 0.28), 2); if (t) T(t, x + w / 2, y + h / 2 + 1, 10, mix(tc, br, pd * 0.4), 'center'); }; g.strokeStyle = col('#c8cccc'); g.lineWidth = 1; g.strokeRect(42, 134, 212, 66); g.strokeRect(264, 40, 88, 140); g.strokeRect(364, 40, 62, 140);
    for (let c = 0; c < 8; c++) { kl(46 + c * 26, 138, 23, 27, c < 4 ? '#d9822f' : '#3a97dc', c < 4 ? ['TM', '◁', 'ZN', ''][c] : '☾', '#f6efe0'); kl(46 + c * 26, 169, 23, 27, c === 0 ? '#a3262a' : c < 4 ? '#d9822f' : '#3a97dc', '', '#fff'); }
    for (let q = 0; q < 5; q++) { for (let c = 0; c < 3; c++) kl(268 + c * 28, 44 + q * 27, 24, 23, '#b9b8a4', q < 3 ? String(q * 3 + c + 1) : q === 3 ? '*0#'[c] : '', q < 3 ? '#0c8a5c' : '#5d6054'); for (let c = 0; c < 2; c++) kl(368 + c * 28, 44 + q * 27, 24, 23, q === 1 ? '#2fa572' : '#b9b8a4', q === 1 ? 'EN' : '', '#0b3a28'); }
    // pod terminálom: gombík osvetlenia prístrojov a dva malé prístroje
    T('OSVETLENIE PRÍSTROJOV', 96, 308, 11, sv('#e8e8e0'), 'center', 600); maly(262, 232, d.hv === false ? 0.42 : 0.62); maly(332, 232, 0.72);
    // štyri štvorcové prístroje
    for (const [x, y, v, m, l, u, n] of [[494, 36, d.kv, 4, 'TROLEJ. NAPÄTIE ~', 'kV', 'EŽ'], [618, 36, d.i1, 1200, 'TRAK. PRÚD I', 'A', 'EŽ'], [494, 190, d.kv * 0.98, 4, 'TROLEJ. NAPÄTIE =', 'kV', 'EŽ'], [618, 190, d.i1 * 0.98, 1200, 'TRAK. PRÚD II', 'A', 'EŽ']]) { stvor(x, y, 104, v, m, u, n); T(l, x + 52, y - 16, 10.5, sv('#e8e8e0'), 'center', 600); }
    // rýchlomer s červenou ručičkou, pod ním malá klávesnica
    rychlomer(850, 112, 92, d.v); box(880, 222, 58, 92, col('#4f86a8'), 3); for (let q = 0; q < 5; q++) for (let c = 0; c < 3; c++) kl(885 + c * 17, 228 + q * 17, 14, 13, '#d5cfc4', '', '#a55'); T('Rad 350', 776, 262, 10, col('#8d9294'), 'left', 500);
    // vysunutý displej s kontrolkami, mikrofón
    box(1002, 12, 74, 148, col('#0a0b0c'), 3); g.strokeStyle = col('#303436'); g.lineWidth = 2; g.strokeRect(1002, 12, 74, 148); kruh(1040, 92, 3, '#3553d8'); kruh(1052, 126, 2.5, d.over ? '#ff3a28' : '#5a1612'); box(1074, 160, 40, 24, col('#5f93ba'), 2); T('ŽSR', 1094, 173, 10, col('#f2f2ee'), 'center');
    // manometre, zelený displej, gombík
    mano(1196, 88, 52, [d.pipe, d.cyl], 10); mano(1328, 78, 52, [8.6], 12); stitk('POTRUBIE / VALEC', 1196, 162, 98); stitk('VZDUCHOJEM', 1328, 152, 84); box(1156, 190, 92, 104, col('#0d0e0f'), 4); box(1166, 200, 72, 84, mix('#27331d', Math.max(br, 0.25), pd * 0.5), 2); { const c = mix('#a9c24a', Math.max(br, 0.4), pd * 0.4); T(((d.km || 0)).toFixed(1).replace('.', ','), 1202, 228, 20, c, 'center'); T('km', 1202, 252, 12, c, 'center'); T(d.hv === false ? 'VYP' : 'HV', 1202, 272, 11, c, 'center'); } stitk('JAS', 1332, 262, 44);
    // pravý stĺpec: gombík, zelené a červené tlačidlo so žltými štítkami
    for (const [x, y, w] of [[1458, 82, 34], [1436, 152, 50], [1500, 146, 40]]) { box(x - w / 2, y - 6, w, 12, col('#d8cf2c'), 1); } T('HV ZAP', 1436, 153, 8, col('#1a1a1a'), 'center'); T('HV VYP', 1500, 147, 8, col('#1a1a1a'), 'center'); for (const [x, y] of [[1440, 118], [1498, 112]]) kruh(x, y, 20, col('#b0b4b4')); kruh(1440, 118, 15, d.hv === false ? col('#1f6a40') : mix('#2fc274', Math.max(br, 0.45), pd * 0.3)); kruh(1498, 112, 15, d.hv === false || d.emerg ? mix('#f0444c', Math.max(br, 0.8)) : col('#a8303a')); for (const [x, y] of [[1430, 186], [1510, 184], [1428, 268], [1508, 262]]) kruh(x, y, 4, col('#c9cdcd')); for (const [x, y] of [[1506, 206], [1500, 244]]) kruh(x, y, 5, col('#d8cf2c'));
    for (const x of [484, 734, 750, 948, 964, 1114, 1132, 1392, 1412, 1526]) for (const y of [8, 316]) sroub(x, y); for (const x of [14, 460]) sroub(x, 228);
    tex.needsUpdate = true;
  }
  // kde sa dá chodiť: obdĺžniky [x0, x1, z0, z1]
  const walk = [[-1.2, 1.2, -6.72, -5.4], [0.74, 1.16, -5.6, -4.9], [0.74, 1.2, -5.0, 5.0], [0.74, 1.16, 4.9, 5.6], [-1.2, 1.2, 5.4, 6.72]];
  const seats = [{ x: 0.62, z: -6.42, yaw: 0 }, { x: -0.62, z: 6.42, yaw: Math.PI }];
  const can = (x, z) => walk.some((w) => x >= w[0] && x <= w[1] && z >= w[2] && z <= w[3]) && !seats.some((s) => Math.hypot(x - s.x, z - (s.z + Math.sign(-s.z) * 0.12)) < 0.36) && !(Math.hypot(x + 0.75, z + 6.05) < 0.4);
  return { scene, sklo: skloM, znaky: [znak, znak2], panel, levers, prvky, gomb, hemi, sun, lamp, seats, can, eyeSit: 3.08, eyeStand: F + 1.68, standAt: [{ x: 0.02, z: -6.3 }, { x: -0.02, z: 6.3 }] };
}

/** farby, ktoré si hráč mení v depe; prvý diel je hlavný odtieň, ostatné sa mu prispôsobia */
const farby = [
  { id: 'hlavna', nazov: 'Skriňa', diely: [R, 0xa81016, 0x9d1015, 0x7c0d11] }, { id: 'pas', nazov: 'Pás', diely: [CR] }, { id: 'strecha', nazov: 'Strecha', diely: [GY] },
  { id: 'podvozok', nazov: 'Podvozky', diely: [0x4a4f52] }, { id: 'doplnky', nazov: 'Pluh a zberače', diely: [RP] },
];

export const rad350 = { id: '350', nazov: 'Rad 350 „Gorila“', popis: 'Elektrický rušeň, 4 000 kW, 160 km/h', spec, farby, exterier, interier };
