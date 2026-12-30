// Prenosné rádio v kabíne: jedno teleso, displej a tabuľka miest pre každé vozidlo (src/kabradio-miesta.js).
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MIESTA } from './kabradio-miesta.js';

/** rozmery rádia v metroch: šírka, výška, hĺbka (tie isté má tools/kabradio/miesta.mjs) */
export const ROZMER = [0.15, 0.085, 0.05];

export function teleso() {
  const [w, h, d] = ROZMER, C = [], daj = (g, x, y, z, f, rz = 0) => { g.rotateZ(rz); g.translate(x, y, z); const n = g.attributes.position.count, c = new THREE.Color(f), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); C.push(g); };
  daj(new THREE.BoxGeometry(w, h - 0.004, d), 0, h / 2, 0, 0x7a2a22); /* vrch aj spodok telesa sú schované v lištách, v jednej rovine by blikali */ daj(new THREE.BoxGeometry(w + 0.004, 0.006, d + 0.004), 0, 0.004, 0, 0x22211f); daj(new THREE.BoxGeometry(w + 0.004, 0.006, d + 0.004), 0, h - 0.003, 0, 0xb9b4a6);
  for (const x of [-1, 1]) daj(new THREE.BoxGeometry(0.006, 0.022, 0.008), x * (w / 2 - 0.012), h + 0.011, 0, 0xb9b4a6); daj(new THREE.BoxGeometry(w - 0.022, 0.007, 0.012), 0, h + 0.024, 0, 0x22211f); // rúčka
  daj(new THREE.CylinderGeometry(0.0014, 0.002, 0.13, 6), w / 2 + 0.012, h + 0.055, -d / 2 + 0.008, 0xc9c9c6, -0.32); for (const x of [0.034, 0.058]) { const g = new THREE.CylinderGeometry(0.0085, 0.0095, 0.009, 14); g.rotateX(Math.PI / 2); daj(g, x, 0.02, d / 2 + 0.004, 0xd8d3c4); }
  return mergeGeometries(C);
}

export class RadioPredmet {
  priprav() {
    const cv = (this.cv = document.createElement('canvas')); cv.width = 512; cv.height = 288; this.tx = new THREE.CanvasTexture(cv); this.tx.colorSpace = THREE.SRGBColorSpace; this.tx.anisotropy = 8; this.g = teleso(); this.m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.05 }); this.gp = new THREE.PlaneGeometry(ROZMER[0] - 0.008, ROZMER[1] - 0.016); this.mp = new THREE.MeshStandardMaterial({ map: this.tx, roughness: 0.7, emissive: 0xffffff, emissiveMap: this.tx, emissiveIntensity: 0.12 });
  }
  /** postaví rádio do kabíny a pridá ho medzi prvky, na ktoré sa dá kliknúť */
  doKabiny(C, id) {
    if (!C || C.kabradio) return; C.kabradio = 1; const M = MIESTA[id] || MIESTA[String(id).replace(/[a-z]+$/, '')]; if (!M || !C.prvky) return; if (!this.cv) { this.priprav(); this.kresli('', 0); }
    const [x, y, z, nx, ny, nz, uh, me = 1] = M, os = C.os || 0; for (const m of C.levers && C.levers.length > 1 && C.levers[1] ? [1, -1] : [1]) {
      const G = new THREE.Group(), n = new THREE.Vector3(nx * m, ny, nz * m); G.position.set(x * m, y, z * m + (m < 0 ? 2 * os : 0)); G.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), uh + (m < 0 ? Math.PI : 0))); G.scale.setScalar(me);
      const p = new THREE.Mesh(this.gp, this.mp); p.position.set(0, ROZMER[1] / 2, ROZMER[2] / 2 + 0.0008); G.add(new THREE.Mesh(this.g, this.m), p); G.userData.kabradio = 1; C.scene.add(G);
    }
    C.prvky.push({ id: 'autoradio', p: [x + nx * 0.045 * me, y + 0.045 * me, z + nz * 0.045 * me], r: 0.075 * me });
  }
  /** displej sa kreslí len pri zmene */
  krok(R) { if (!this.cv) return; const t = R.zap && R.st ? R.st.name : ''; if (t !== this.t0) { this.t0 = t; this.kresli(t, !!t); } }
  kresli(t, on) {
    const g = this.cv.getContext('2d'); g.fillStyle = '#2a2826'; g.fillRect(0, 0, 512, 288); g.fillStyle = '#55524c'; for (let y = 0; y < 13; y++) for (let x = 0; x < 13; x++) { const X = 26 + x * 18, Y = 30 + y * 19; if (Math.hypot(X - 134, Y - 144) < 118) { g.beginPath(); g.arc(X, Y, 5, 0, 7); g.fill(); } } // mriežka reproduktora
    g.fillStyle = on ? '#ffd27a' : '#3f3b30'; g.fillRect(272, 26, 222, 104); g.fillStyle = on ? '#2b1a00' : '#7d775f'; g.textBaseline = 'middle'; let f = 44; const T = on ? t : 'RÁDIO'; do g.font = `700 ${f}px "BarlowT", "Segoe UI", sans-serif`; while (g.measureText(T).width > 204 && --f > 24); let s = T; while (s.length > 2 && g.measureText(s).width > 204) s = s.slice(0, -1); g.fillText(s, 282, 78); this.tx.needsUpdate = true; if (this.mp) this.mp.emissiveIntensity = on ? 0.55 : 0.1;
  }
}
