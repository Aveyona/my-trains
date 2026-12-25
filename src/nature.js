// Príroda: lúka (terén + steblá trávy vo vetre), stromy z listových kariet a ich obrázkové náhrady do diaľky.
import * as THREE from 'three';
import { Builder } from './build.js';
import { Net } from './net.js';
import { CROPS } from './paint.js';
import { POC, SNEH, zasnez } from './rocne.js';

export const GROUND_Y = -0.6;

export function rng(seed) {
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
export const hash2 = (x, z) => (Math.imul(x, 73856093) ^ Math.imul(z, 19349663)) >>> 0;

/** spoločné farby lúky: rovnaký výpočet pre terén aj steblá */
export const MEADOW = `
uniform vec3 uRok; uniform float uKraj;
float mtH(vec2 p){ p=fract(p*vec2(0.1031,0.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float mtN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mtH(i),mtH(i+vec2(1,0)),f.x),mix(mtH(i+vec2(0,1)),mtH(i+vec2(1,1)),f.x),f.y); }
vec3 meadow(vec2 p){
  float a=mtN(p*0.011)*0.6+mtN(p*0.037+17.0)*0.4, b=mtN(p*0.16+5.0)*0.6+mtN(p*0.55)*0.4;
  vec3 c=mix(vec3(0.075,0.135,0.022),vec3(0.155,0.205,0.045),smoothstep(0.25,0.75,a));
  c=mix(c,vec3(0.21,0.205,0.07),smoothstep(0.62,0.9,a*0.55+b*0.5)*0.55);
  float g=dot(c,vec3(0.3,0.6,0.1)); c=mix(c,vec3(1.10,0.93,0.50)*g,uRok.x*0.8); c=mix(c,vec3(1.30,1.02,0.38)*g,uRok.y*0.5); c=mix(c,vec3(0.62,1.28,0.30)*g*1.1,uRok.z*0.55);
  c=mix(c,vec3(1.24,1.02,0.55)*dot(c,vec3(0.3,0.6,0.1)),uKraj*0.42*(1.0-uRok.x)*(1.0-uRok.z*0.7)*(0.6+0.8*a));
  return c*(0.78+0.44*b);
}`;

function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

/** drobná štruktúra povrchu (odtiene sivej) */
export function detailTex() {
  const r = rng(7);
  const tex = canvasTex(512, 512, (g, w) => {
    g.fillStyle = '#b4b4b4'; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 16000; i++) {
      const x = r() * w, y = r() * w, l = 4 + r() * 12, a = r() * 6.28, v = 90 + r() * 165 | 0;
      g.strokeStyle = `rgba(${v},${v},${v * 0.9 | 0},.55)`; g.lineWidth = 0.8 + r();
      for (const ox of [0, -w, w]) for (const oy of [0, -w, w]) {
        if (x + ox < -14 || x + ox > w + 14 || y + oy < -14 || y + oy > w + 14) continue;
        g.beginPath(); g.moveTo(x + ox, y + oy); g.lineTo(x + ox + Math.cos(a) * l, y + oy + Math.sin(a) * l); g.stroke();
      }
    }
  }, false);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/** Steblá trávy okolo kamery po dlaždiciach; netreba žiadny súbor, vynechajú koľaje a nástupištia. */
export class Grass {
  constructor(scene, net, blocked, land) {
    this.scene = scene; this.net = net; this.blocked = blocked; this.land = land; this.T = 24; this.tiles = new Map(); this.pool = []; this.density = 4; this.R = 3;
    const pos = [], h = [], r = rng(3);
    for (let b = 0; b < 7; b++) {
      const a = r() * 6.28, d = r() * 0.2, x = Math.cos(a) * d, z = Math.sin(a) * d, f = r() * 6.28, w = 0.012 + r() * 0.012, H = 0.55 + r() * 0.45, ln = 0.10 + r() * 0.16;
      const wx = Math.cos(f) * w, wz = Math.sin(f) * w, lx = -Math.sin(f) * ln, lz = Math.cos(f) * ln;
      const P = [[x - wx, 0, z - wz], [x + wx, 0, z + wz], [x - wx * 0.8 + lx * 0.3, 0.55 * H, z - wz * 0.8 + lz * 0.3], [x + wx * 0.8 + lx * 0.3, 0.55 * H, z + wz * 0.8 + lz * 0.3], [x + lx, H, z + lz]];
      for (const q of [0, 1, 2, 2, 1, 3, 2, 3, 4]) { pos.push(...P[q]); h.push(P[q][1]); }
    }
    this.base = { pos: new THREE.Float32BufferAttribute(pos, 3), nor: new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3) };
    this.u = { uT: { value: 0 }, uR: { value: 60 } }; this.rok();
    Object.assign(this.u, POC); this.mat = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
    this.mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 inst; attribute float ih; attribute vec3 ic; uniform float uT,uR; varying vec3 vG;' + MEADOW + SNEH)
        .replace('#include <begin_vertex>', `float ca=cos(inst.z),sa=sin(inst.z); vec3 transformed=vec3(position.x*ca-position.z*sa,position.y,position.x*sa+position.z*ca);
          vec2 wb=(modelMatrix*vec4(inst.x,0.0,inst.y,1.0)).xz; float dd=distance(wb,cameraPosition.xz);
          float sk=sneh(vec3(wb.x,ih,wb.y),1.0), sc=inst.w*(1.0-smoothstep(uR*0.62,uR,dd))*(1.0-0.5*sk)*(ic.x<0.0?1.0-0.35*uRok.x:1.0); transformed*=vec3(1.0,0.34,1.0)*sc;
          float wi=sin(uT*1.7+wb.x*0.35+wb.y*0.21)*0.5+sin(uT*3.9+wb.x*1.3)*0.2; transformed.xz+=vec2(wi,wi*0.6)*position.y*position.y*0.12*sc;
          transformed.xz+=inst.xy; transformed.y+=ih; float fl=mtH(floor(wb*7.0)); vG=ic.x<0.0?meadow(wb)*(0.55+1.15*position.y):ic*(0.5+0.75*position.y); if(uRok.x+uRok.y<0.5&&ic.x<0.0&&position.y>0.72&&fl>0.955&&mtN(wb*0.05)>0.48) vG=fl>0.985?vec3(0.75,0.74,0.7):fl>0.968?vec3(0.72,0.55,0.05):vec3(0.42,0.2,0.5); vG=mix(vG,SNF,sk*0.45);`)
        .replace('#include <beginnormal_vertex>', 'vec3 objectNormal=vec3(0.0,1.0,0.0);');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vG;')
        .replace('#include <color_fragment>', 'diffuseColor.rgb=vG;')
        .replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
    };
  }

  /** farby plodín podľa ročného obdobia */
  rok() { const co = new THREE.Color(); this.crops = CROPS.map(([c, h, s]) => (h ? [...co.set(s || c).toArray().map((v) => v * 1.12), h] : null)); }
  clear() { for (const t of this.tiles.values()) { this.scene.remove(t); t.geometry.dispose(); } this.tiles.clear(); }

  set(density, R) { this.clear(); this.density = density; this.R = R; this.u.uR.value = R * this.T; }

  build(tx, tz) {
    const T = this.T, r = rng(hash2(tx, tz)), n = Math.round(T * T * this.density), a = new Float32Array(n * 4), hh = new Float32Array(n), cc = new Float32Array(n * 3); let k = 0, y0 = 0;
    const ox = tx * T, oz = tz * T, segs = this.net.around(ox + T / 2, oz + T / 2, T).filter((s) => Net.segDist(s, ox + T / 2, oz + T / 2) < T * 0.75 + 4);
    const bl = this.blocked(ox + T / 2, oz + T / 2, T), an = this.land.riadky(ox + T / 2, oz + T / 2), ca = Math.cos(an || 0), sa = Math.sin(an || 0);
    for (let i = 0; i < n; i++) {
      let x = r() * T, z = r() * T; const rot = r() * 6.28, sc = 0.6 + r() * 0.8; let ok = true;
      if (an !== null) { const a0 = this.land.at(ox + x, oz + z), id = a0 && a0[1] >= 60 && a0[1] < 140 ? Math.round((a0[1] - 64) / 8) : -1, rs = id >= 0 && CROPS[id] && CROPS[id][3]; if (rs) { const X = ox + x, Z = oz + z, u = X * ca + Z * sa, v = Math.round((-X * sa + Z * ca) / rs) * rs + (r() - 0.5) * rs * 0.22; x = u * ca - v * sa - ox; z = u * sa + v * ca - oz; } }
      for (const s of segs) if (Net.segDist(s, ox + x, oz + z) < 3.0) { ok = false; break; }
      if (ok && bl) ok = !bl(ox + x, oz + z);
      const q = ok ? this.land.at(ox + x, oz + z) : null; const cr = q && q[1] >= 60 && q[1] < 140 ? this.crops[Math.round((q[1] - 64) / 8)] : null; if (q && (q[1] > 150 || cr)) { const j = k / 4; hh[j] = q[0]; y0 = q[0]; if (cr) { cc[3 * j] = cr[0]; cc[3 * j + 1] = cr[1]; cc[3 * j + 2] = cr[2]; } else cc[3 * j] = -1; a[k++] = x; a[k++] = z; a[k++] = rot; a[k++] = cr ? sc * cr[3] : sc; }
    }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', this.base.pos); g.setAttribute('normal', this.base.nor);
    g.setAttribute('inst', new THREE.InstancedBufferAttribute(a.subarray(0, k), 4)); g.setAttribute('ic', new THREE.InstancedBufferAttribute(cc.subarray(0, k / 4 * 3), 3)); g.setAttribute('ih', new THREE.InstancedBufferAttribute(hh.subarray(0, k / 4), 1)); g.instanceCount = k / 4;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(T / 2, y0, T / 2), T * 1.1);
    const m = new THREE.Mesh(g, this.mat); m.position.set(ox, -0.03, oz); m.receiveShadow = true; m.visible = k > 0;
    return m;
  }

  update(cam, dt) {
    this.u.uT.value += dt;
    if (!this.density) return;
    const cx = Math.floor(cam.x / this.T), cz = Math.floor(cam.z / this.T); let made = 0;
    if (cam.y - this.land.y(cam.x, cam.z, cam.y) > 40) { for (const t of this.tiles.values()) t.visible = false; return; }
    for (let d = 0; d <= this.R && made < 2; d++) for (let x = -d; x <= d && made < 2; x++) for (let z = -d; z <= d && made < 2; z++) {
      if (Math.max(Math.abs(x), Math.abs(z)) !== d) continue;
      const k = (cx + x) + ',' + (cz + z);
      if (!this.tiles.has(k) && this.land.at((cx + x + 0.5) * this.T, (cz + z + 0.5) * this.T)) { const m = this.build(cx + x, cz + z); this.tiles.set(k, m); this.scene.add(m); made++; }
    }
    for (const [k, t] of this.tiles) {
      const [x, z] = k.split(',').map(Number);
      if (Math.max(Math.abs(x - cx), Math.abs(z - cz)) > this.R + 1) { this.scene.remove(t); t.geometry.dispose(); this.tiles.delete(k); }
    }
  }
}

// --- stromy
function leafTex(kind, rok) {
  const r = rng(kind === 'needle' || kind === 'mak' ? 11 : 23);
  return canvasTex(256, 256, (g, w) => {
    g.clearRect(0, 0, w, w);
    if (kind === 'needle' || kind === 'mak') {
      const nc = kind === 'needle' ? [52, 84, 44] : rok === 'zima' ? null : rok === 'jesen' ? [186, 138, 38] : rok === 'jar' ? [116, 158, 62] : [92, 128, 58];
      const twig = (x, y, a, l, dep) => {
        const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l;
        g.strokeStyle = nc ? '#4a3a28' : '#7a6650'; g.lineWidth = (nc ? 2.5 : 4.5) - dep; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke();
        if (nc) for (let i = 0; i < l / 1.6; i++) {
          const k = i / (l / 1.6), px = x + (ex - x) * k, py = y + (ey - y) * k, v = 0.7 + r() * 0.5;
          g.strokeStyle = `rgb(${nc[0] * v | 0},${nc[1] * v | 0},${nc[2] * v | 0})`; g.lineWidth = 1.8;
          for (const s of [-1, 1]) { const b = a + s * (0.7 + r() * 0.4), q = 9 + r() * 7; g.beginPath(); g.moveTo(px, py); g.lineTo(px + Math.cos(b) * q, py + Math.sin(b) * q); g.stroke(); }
        }
        if (dep < 1) for (let i = 1; i < 9; i++) for (const s of [-1, 1]) twig(x + (ex - x) * i / 9, y + (ey - y) * i / 9, a + s * 0.85, l * 0.42 * (1.1 - i / 9), dep + 1);
      };
      twig(6, w / 2, 0, w - 24, 0);
    } else if (kind === 'tuft') { // chumáče dlhých ihlíc
      for (let i = 0; i < 34; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * w * 0.3, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d, v = 0.62 + r() * 0.55; for (let k = 0; k < 46; k++) { const b = r() * 6.28, l = w * (0.09 + r() * 0.09); g.strokeStyle = `rgb(${66 * v * (0.85 + r() * 0.3) | 0},${100 * v | 0},${52 * v | 0})`; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(b) * l, y + Math.sin(b) * l); g.stroke(); } }
    } else if (rok === 'zima') { // holé konáre
      const vet = (x, y, a, l, w2) => { const ex = x + Math.cos(a) * l, ey = y + Math.sin(a) * l, v = 0.8 + r() * 0.4; g.strokeStyle = `rgb(${122 * v | 0},${108 * v | 0},${94 * v | 0})`; g.lineWidth = w2; g.beginPath(); g.moveTo(x, y); g.lineTo(ex, ey); g.stroke(); if (l > 16) for (let i = 0; i < 3; i++) { const k = 0.35 + r() * 0.65; vet(x + (ex - x) * k, y + (ey - y) * k, a + (r() - 0.5) * 1.9, l * (0.45 + r() * 0.25), Math.max(1.8, w2 * 0.66)); } };
      for (let i = 0; i < 5; i++) vet(w / 2, w / 2, i / 5 * 6.28 + r() * 0.5, w * (0.27 + r() * 0.1), 4);
    } else {
      const F = rok === 'jesen' ? [[196, 120, 34], [176, 86, 28], [206, 158, 50], [140, 110, 42]] : rok === 'jar' ? [[108, 150, 52], [122, 164, 62]] : [[88, 122, 46]];
      for (let i = 0; i < (rok === 'jesen' ? 170 : 230); i++) {
        const a = r() * 6.28, d = Math.sqrt(r()) * w * 0.43, x = w / 2 + Math.cos(a) * d, y = w / 2 + Math.sin(a) * d, v = 0.65 + r() * 0.6, l = 8 + r() * 8;
        g.save(); g.translate(x, y); g.rotate(r() * 6.28); const q = F[r() * F.length | 0]; g.fillStyle = `rgb(${q[0] * v | 0},${q[1] * v | 0},${q[2] * v | 0})`;
        g.beginPath(); g.ellipse(0, 0, l, l * 0.55, 0, 0, 6.3); g.fill(); g.strokeStyle = 'rgba(210,230,150,.25)'; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.stroke(); g.restore();
      }
    }
  });
}

class Cards {
  constructor() { this.p = []; this.n = []; this.uv = []; this.c = []; this.i = []; }
  quad(o, u, v, nor, col) { // stred o, polovičné vektory u, v
    const b = this.p.length / 3;
    for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const q = o.clone().addScaledVector(u, a).addScaledVector(v, c); this.p.push(q.x, q.y, q.z);
      const m = typeof nor === 'function' ? nor(q) : nor; this.n.push(m.x, m.y, m.z); this.uv.push(a / 2 + 0.5, c / 2 + 0.5); this.c.push(col[0], col[1], col[2]);
    }
    this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  geo() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i); return g;
  }
}
const V = (x, y, z) => new THREE.Vector3(x, y, z);

function spruce(seed, o = {}) {
  const r = rng(seed), H = o.H || 15, c = new Cards();
  for (let y = 1.2; y < H - 0.2; y += (0.42 + (H - y) * 0.018) * (o.st || 1)) {
    const k = 1 - y / H, L = 0.35 + (o.w || 3.3) * Math.pow(k, o.e || 0.85), n = Math.max(4, Math.round(5 + k * 5)), a0 = r() * 6.28;
    for (let i = 0; i < n; i++) {
      const a = a0 + (i + r() * 0.5) / n * 6.28, l = L * (0.8 + r() * 0.35), dr = -0.28 - k * 0.22 + r() * 0.12;
      const d = V(Math.cos(a) * Math.cos(dr), Math.sin(dr), Math.sin(a) * Math.cos(dr)), s = V(-Math.sin(a), (r() - 0.5) * 0.5, Math.cos(a)).normalize(), t = 0.75 + r() * 0.3;
      const nor = V(Math.cos(a) * 0.75, 0.75, Math.sin(a) * 0.75).normalize(), sh = 0.8 + 0.5 * (1 - k) * r();
      c.quad(d.clone().multiplyScalar(l / 2).add(V(0, y, 0)), d.multiplyScalar(l / 2), s.multiplyScalar(l * 0.36 * t), nor, [sh, sh, sh]);
    }
  }
  c.quad(V(0, H - 0.5, 0), V(0, 0.8, 0), V(0.3, 0, 0), V(0, 1, 0), [1, 1, 1]); c.quad(V(0, H - 0.5, 0), V(0, 0.8, 0), V(0, 0, 0.3), V(0, 1, 0), [1, 1, 1]);
  return { leaf: c.geo(), trunk: new THREE.CylinderGeometry(0.03, 0.24, H, 7).translate(0, H / 2, 0), tex: o.tex || 'needle', H, W: 8, bark: o.bark };
}
/** o: n = počet chumáčov, y = [spodok, výška koruny], f = listov v chumáči, t = odtieň, bark, k = hrúbka kmeňa, vis = previsnuté konáre */
function broad(seed, H, W, o = {}) {
  const r = rng(seed), c = new Cards(), blobs = [], ton = (o.t || [1, 1, 1]).map((v) => v * 1.3), [y0, yh] = o.y || [0.42, 0.36];
  for (let i = 0; i < (o.n || 9); i++) { const a = r() * 6.28, d = i ? W * 0.27 * (0.5 + r() * 0.7) : 0; blobs.push([V(Math.cos(a) * d, H * (y0 + r() * yh), Math.sin(a) * d), W * (0.2 + r() * 0.1) * (o.b || 1)]); }
  const mid = V(0, H * 0.56, 0), o2 = o;
  if (o.vis) for (let i = 0; i < 90; i++) { const a = r() * 6.28, d = W * (0.28 + r() * 0.2), q = V(Math.cos(a) * d, H * (0.2 + r() * 0.4), Math.sin(a) * d), sh = 0.7 + r() * 0.35; c.quad(q, V(-Math.sin(a) * 0.45, 0, Math.cos(a) * 0.45), V(Math.cos(a) * 0.12, 1.25, Math.sin(a) * 0.12), V(Math.cos(a), 0.5, Math.sin(a)).normalize(), [sh * ton[0], sh * ton[1], sh * ton[2]]); }
  for (const [o, R] of blobs) for (let i = 0; i < (o2.f || 44); i++) {
    const d = V(r() - 0.5, r() - 0.42, r() - 0.5).normalize(), q = o.clone().addScaledVector(d, R * (0.72 + r() * 0.35)), s = 0.62 + r() * 0.5;
    const u = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(d).normalize(), v = d.clone().cross(u).normalize().addScaledVector(d, (r() - 0.5) * 0.9).normalize(), sh = 0.62 + 0.55 * Math.min(1, q.distanceTo(mid) / (W * 0.46));
    c.quad(q, u.multiplyScalar(s), v.multiplyScalar(s), q.clone().sub(mid).normalize().lerp(d, 0.4).add(V(0, 0.25, 0)).normalize(), [sh * (0.92 + r() * 0.16) * ton[0], sh * ton[1], sh * 0.9 * ton[2]]);
  }
  const kk = o2.k || 1; return { leaf: c.geo(), trunk: new THREE.CylinderGeometry(0.13 * kk, 0.3 * kk, H * 0.6, 7).translate(0, H * 0.3, 0), tex: 'leaf', H: H * 1.02, W: W * 1.15, bark: o2.bark };
}

/** borovica: vysoký hrdzavý kmeň, hore na konároch oblé „obláčiky“ ihličia */
function pine(seed) {
  const r = rng(seed), H = 16, c = new Cards(), blobs = [], tr = new Builder(), kmen = (y) => V(Math.sin(y * 0.35) * 0.12, y, Math.cos(y * 0.29) * 0.1 - 0.1); for (let i = 0; i < 9; i++) { const p = kmen(H * i * 0.1), q = kmen(H * (i + 1) * 0.1), d = q.clone().sub(p), l = d.length(); tr.geo(new THREE.CylinderGeometry(0.25 - (i + 1) * 0.019, 0.25 - i * 0.019, l, 8, 1, true), 0xffffff, new THREE.Matrix4().compose(p.add(q).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d.normalize()), V(1, 1, 1))); }
  for (let i = 0; i < 11; i++) { const k = i / 10, a = i * 2.4 + r() * 0.7, y = H * (0.55 + k * 0.37), d = i === 10 ? 0 : 2.15 * Math.sqrt(1 - k * 0.72) * (0.75 + r() * 0.3), o = V(Math.cos(a) * d, y + 0.5, Math.sin(a) * d), R = 1.45 - k * 0.35 + r() * 0.2; blobs.push([o, R]); const p = kmen(y - 0.55); if (d) tr.rod([p.x, p.y, p.z], [o.x * 0.85, o.y - 0.2, o.z * 0.85], 0.05, 0xffffff, 5); }
  for (const [o, R] of blobs) for (let i = 0; i < 40; i++) {
    const a = r() * 6.28, h = r() * 1.35 - 0.35, w = Math.sqrt(Math.max(0, 1 - Math.min(1, h) ** 2)), d = V(Math.cos(a) * w, Math.min(1, h), Math.sin(a) * w), q = o.clone().add(V(d.x * R, d.y * R * 0.52, d.z * R).multiplyScalar(0.62 + r() * 0.4)), s2 = 0.4 + r() * 0.2, u = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(d).normalize(), v = d.clone().cross(u).normalize().addScaledVector(d, (r() - 0.5) * 1.1).normalize(), sh = 0.6 + 0.42 * (d.y * 0.5 + 0.5) + r() * 0.12;
    c.quad(q, u.multiplyScalar(s2), v.multiplyScalar(s2), d.clone().add(V(0, 0.55, 0)).normalize(), [sh * 0.98, sh, sh * 1.02]);
  }
  return { leaf: c.geo(), trunk: tr.build(), tex: 'tuft', H: H * 1.01, W: 7.4, bark: 0x8a5638 };
}
const birch = (seed) => { const t = broad(seed, 11.5, 5.4); t.trunk = new THREE.CylinderGeometry(0.07, 0.17, 8.4, 7).translate(0, 4.2, 0); t.bark = 0xc9c6bb; return t; };

/** kosodrevina: nízky široký vankúš ihličia */
function kosodrevina(seed) { const r = rng(seed), c = new Cards(); for (let i = 0; i < 150; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 2.4, y = 0.25 + (1 - (d / 2.6) ** 2) * 1.5 * (0.5 + r() * 0.5), n = V(Math.cos(a) * d * 0.4, 1, Math.sin(a) * d * 0.4).normalize(), u = V(r() - 0.5, r() - 0.5, r() - 0.5).cross(n).normalize(), v = n.clone().cross(u).addScaledVector(n, 0.6 + r() * 0.5).normalize(), sh = 0.55 + y * 0.28 + r() * 0.12; c.quad(V(Math.cos(a) * d, y, Math.sin(a) * d), u.multiplyScalar(0.5), v.multiplyScalar(0.5), n, [sh * 0.95, sh, sh * 0.9]); } return { leaf: c.geo(), trunk: new THREE.CylinderGeometry(0.05, 0.1, 0.8, 5).translate(0, 0.4, 0), tex: 'tuft', H: 2.3, W: 5.6 }; }
const LIS = [2, 3, 4, 6, 8, 9, 10, 11, 15].map((i) => 'dr==' + i + '.0').join('||'); // listnaté druhy v shaderi
// prechod medzi skutočným stromom a jeho obrázkom: obe sa v páse 40 m prelínajú bod po bode
const PREL = 'float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }';
const BLIZ = 'smoothstep(uNr-46.0,uNr-8.0,distance(';
function prelina(m, u, id) {
  const f = m.onBeforeCompile, k = m.customProgramCacheKey; m.customProgramCacheKey = () => 'prel-' + id + (id === 'kmen' ? '' : k.call(m));
  m.onBeforeCompile = (s, r) => { if (f) f.call(m, s, r); Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uNr; uniform vec3 uAt; varying float vFd;').replace('#include <project_vertex>', `#include <project_vertex>\nvFd=0.0;\n#ifdef USE_INSTANCING\nvFd=${BLIZ}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));\n#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFd; ' + PREL).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;'); };
  return m;
}

export class Trees {
  constructor(renderer, scene) {
    this.scene = scene; this.nearR = 110; this.CAP = 1500; this.last = null; this.u = { uNr: { value: 110 }, uAt: { value: new THREE.Vector3(1e9, 0, 0) }, uHole: { value: 0 } };
    const tex = { needle: leafTex('needle'), leaf: leafTex('leaf'), tuft: leafTex('tuft'), mak: leafTex('mak') }, bark = (c) => prelina(new THREE.MeshLambertMaterial({ color: c || 0x4d3f33 }), this.u, 'kmen');
    this.types = [spruce(1), spruce(2), broad(5, 11, 8.5), broad(8, 8, 7), broad(9, 2.2, 2.8), pine(3), birch(12), spruce(21),
      broad(31, 21, 4.6, { n: 15, y: [0.12, 0.78], b: 1.25, f: 26, t: [0.95, 1.02, 0.95] }), // topoľ
      broad(33, 16, 13, { n: 13, b: 0.95, f: 46, t: [0.86, 0.92, 0.85], k: 1.7 }), // dub, buk
      broad(35, 9.5, 9, { n: 8, y: [0.5, 0.3], f: 34, vis: 1, t: [1.12, 1.12, 1.1], k: 1.5 }), // vŕba
      broad(37, 12.5, 7.6, { n: 8, y: [0.5, 0.36], b: 0.85, f: 30, t: [1.18, 1.12, 0.85], bark: 0x5e5142 }), // agát
      spruce(39, { H: 16, st: 1.5, w: 2.9, e: 0.7, tex: 'mak', bark: 0x6b5140 }), // smrekovec
      kosodrevina(41), spruce(43, { H: 18, w: 2.7, e: 0.55, bark: 0x77736a }), // jedľa
      broad(45, 4.6, 4.8, { n: 6, y: [0.5, 0.26], f: 30, t: [1.05, 1.08, 0.95], k: 0.6 }), // ovocný strom
    ].map((t) => {
      const mat = new THREE.MeshLambertMaterial({ map: tex[t.tex], alphaTest: 0.42, side: THREE.DoubleSide, vertexColors: true });
      mat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
        // zblízka sa karta videná takmer z boku zlisuje do dlhých pásov, preto sa skryje; koruna tesne pred kamerou sa rozplynie
        s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
{ float vz=length(vViewPosition); if(vz<60.0){ float bok=${t.tex === 'leaf' ? "abs(dot(normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),vViewPosition/vz))" : '1.0'}, von=max((1.0-smoothstep(0.16,0.5,bok))*(1.0-smoothstep(28.0,60.0,vz)),1.0-smoothstep(1.5,6.0,vz)); if(prel(gl_FragCoord.xy+17.0)<von) discard; } }`); };
      zasnez(mat, 'list' + (t.tex === 'leaf' ? 1 : 2), t.tex === 'leaf' || t.tex === 'mak' ? 0.55 : 0.8, MEADOW); prelina(mat, this.u, 'list');
      const mk = (g, m) => { const o = new THREE.InstancedMesh(g, m, this.CAP); o.count = 0; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; scene.add(o); return o; };
      return { ...t, map: tex[t.tex], leafM: mk(t.leaf, mat), trunkM: mk(t.trunk, bark(t.bark)) };
    });
    this.renderer = renderer; this.atlas(renderer);
  }
  /** ročné obdobie: listnáče sa zazelenajú, zožltnú alebo ostanú holé */
  rok(k) {
    if (this.obd === k) return; this.obd = k; const N = { leaf: leafTex('leaf', k), mak: leafTex('mak', k) }; for (const q of this.types) if (N[q.tex]) { q.map = N[q.tex]; q.leafM.material.map = q.map; } this.kresliAtlas(); this.last = null;
  }

  atlas(renderer) { // všetky druhy v jednom obrázku, les v štvorci je jediné kreslenie
    const w = 192, h = 512, n = this.types.length, rt = new THREE.WebGLRenderTarget(w * n, h, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 }), cc = new THREE.Color(); this.kresliAtlas = () => { const ca = renderer.getClearAlpha(); renderer.getClearColor(cc);
    renderer.setRenderTarget(rt); renderer.setClearColor(0x2c3c18, 0); renderer.clear();
    this.types.forEach((t, i) => { const s = new THREE.Scene(), cam = new THREE.OrthographicCamera(-t.W / 2, t.W / 2, t.H, 0, 0.1, 60); cam.position.set(0, 0, 30); s.add(new THREE.Mesh(t.leaf, new THREE.MeshBasicMaterial({ map: t.map, alphaTest: 0.35, side: THREE.DoubleSide, vertexColors: true })), new THREE.Mesh(t.trunk, new THREE.MeshBasicMaterial({ color: t.bark || 0x4d3f33 }))); rt.viewport.set(i * w + 6, 0, w - 12, h); rt.scissor.set(i * w, 0, w, h); rt.scissorTest = true; renderer.setRenderTarget(rt); renderer.render(s, cam); });
    rt.scissorTest = false; renderer.setRenderTarget(null); renderer.setClearColor(cc, ca); }; this.kresliAtlas();
    const p = [], nn = [], uv = [], ix = []; for (const [cx, cz] of [[1, 0], [0, 1]]) { const b = p.length / 3; for (const [a, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(cx * a / 2, y, cz * a / 2); const q = V(cx * a * 0.6, 0.35 + y * 0.6, cz * a * 0.6).normalize(); nn.push(q.x, q.y, q.z); uv.push(a / 2 + 0.5, y); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    this.quad = { p: new THREE.Float32BufferAttribute(p, 3), n: new THREE.Float32BufferAttribute(nn, 3), uv: new THREE.Float32BufferAttribute(uv, 2), ix };
    const m = this.impM = new THREE.MeshLambertMaterial({ map: rt.texture, alphaTest: 0.3, side: THREE.DoubleSide }), WH = this.types.map((t) => `vec2(${t.W.toFixed(2)},${t.H.toFixed(2)})`).join(',');
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, this.u, POC);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${MEADOW}${SNEH}\nattribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${n}]=vec2[${n}](${WH});`)
        .replace('#include <uv_vertex>', `#include <uv_vertex>\nvMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${n}.0,uv.y); vT=ib.z;`)
        .replace('#include <beginnormal_vertex>', 'float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);')
        .replace('#include <begin_vertex>', 'vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=(' + LIS + ')?1.0:0.0; vSk=sneh(wb,1.0)*((' + LIS + ')?0.34:0.52)*(0.45+0.55*position.y); }');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vT; varying float vSk; varying float vFd; varying float vLi; ' + PREL).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nif(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));').replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
    };
  }

  between(cam, land, e) {
    const out = new Set(), C = 200, dx = e[0] - cam.x, dy = e[1] - cam.y, dz = e[2] - cam.z, ll = dx * dx + dz * dz || 1e-9, m = 7;
    for (let a = Math.floor((Math.min(cam.x, e[0]) - m) / C); a <= Math.floor((Math.max(cam.x, e[0]) + m) / C); a++) for (let b = Math.floor((Math.min(cam.z, e[2]) - m) / C); b <= Math.floor((Math.max(cam.z, e[2]) + m) / C); b++) { const c = land.ch.get(a + ',' + b); if (!c || !c.trees) continue; for (const t of c.trees) {
      const T = this.types[t[3]], r = T.W * t[4] * 0.5 + 1; let k = ((t[0] - cam.x) * dx + (t[2] - cam.z) * dz) / ll; k = k < 0 ? 0 : k > 1 ? 1 : k; if (Math.hypot(cam.x + dx * k - t[0], cam.z + dz * k - t[2]) < r && cam.y + dy * k < t[1] + T.H * t[4] + 0.5) out.add(t);
    } }
    return out;
  }

  impostors(T, ox, oz, far) {
    const a = new Float32Array(T.length * 4), b = new Float32Array(T.length * 3), s = new THREE.Sphere(); let y0 = 1e9, y1 = -1e9;
    T.forEach((t, i) => { a.set([t[0] - ox, t[1], t[2] - oz, t[4]], i * 4); b.set([t[3], t[5], t[6]], i * 3); y0 = Math.min(y0, t[1]); y1 = Math.max(y1, t[1] + 20); });
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', this.quad.p); g.setAttribute('normal', this.quad.n); g.setAttribute('uv', this.quad.uv); g.setIndex(this.quad.ix); g.setAttribute('ia', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('ib', new THREE.InstancedBufferAttribute(b, 3)); g.instanceCount = T.length;
    s.center.set(100, (y0 + y1) / 2, 100); s.radius = 150 + (y1 - y0) / 2; g.boundingSphere = s; if (far) { s.radius = 9000; s.center.set(0, 0, 0); if (!this.farM) { this.farM = this.impM.clone(); this.farM.onBeforeCompile = (q) => { this.impM.onBeforeCompile(q); q.uniforms.uNr = this.u.uHole; }; this.farM.customProgramCacheKey = () => 'far'; } } return new THREE.Mesh(g, far ? this.farM : this.impM);
  }

  /** skutočné stromy blízko kamery, ostatné sú obrázky */
  /** eye = [x, y, z] rušňa: stromy medzi kamerou a rušňom sa nekreslia; null = bez skrývania */
  update(cam, land, eye) {
    const hid = eye ? this.between(cam, land, eye) : null, key = hid ? hid.size + ':' + [...hid].reduce((a, t) => a + t[0] * 7 + t[2], 0).toFixed(1) : '';
    this.u.uAt.value.set(cam.x, 0, cam.z); this.u.uNr.value = this.nearR; if (this.last && this.last.key === key && Math.hypot(cam.x - this.last.x, cam.z - this.last.z) < 8) return; this.last = { x: cam.x, z: cam.z, key };
    const R = this.nearR, C = 200, m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = V(0, 1, 0), p = V(0, 0, 0), sc = V(1, 1, 1), col = new THREE.Color(), N = this.types.map(() => 0), ox = Math.floor(cam.x / C) * C, oz = Math.floor(cam.z / C) * C;
    for (let a = Math.floor((cam.x - R) / C); a <= Math.floor((cam.x + R) / C); a++) for (let b = Math.floor((cam.z - R) / C); b <= Math.floor((cam.z + R) / C); b++) { const c = land.ch.get(a + ',' + b); if (!c || !c.trees) continue; for (const t of c.trees) {
      if ((hid && hid.has(t)) || Math.hypot(t[0] - cam.x, t[2] - cam.z) >= R || N[t[3]] >= this.CAP) continue; const T = this.types[t[3]], i = N[t[3]]++; q.setFromAxisAngle(up, t[5]); p.set(t[0] - ox, t[1], t[2] - oz); sc.setScalar(t[4]); m.compose(p, q, sc); col.setScalar(t[6]); T.leafM.setMatrixAt(i, m); T.leafM.setColorAt(i, col); T.trunkM.setMatrixAt(i, m);
    } }
    this.types.forEach((T, i) => { for (const o of [T.leafM, T.trunkM]) { o.count = N[i]; o.visible = N[i] > 0; o.position.set(ox, 0, oz); o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; } });
    this.u.uAt.value.set(cam.x, 0, cam.z); this.u.uNr.value = R;
  }
}
