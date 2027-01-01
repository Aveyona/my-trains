// Stopy v snehu za postavou: kde v zime leží sneh, ostávajú za hráčom aj za ostatnými hráčmi odtlačky topánok.
// Všetky stopy sú jedno kreslenie (InstancedMesh), staré sa prepisujú novými a po čase vyblednú; na najnižšom stupni ich je menej a miznú skôr.
import * as THREE from 'three';
import { POC } from './rocne.js';

const KROK = 0.72, BOK = 0.11, NAD = 0.03;
const M = new THREE.Matrix4(), vx = new THREE.Vector3(), vy = new THREE.Vector3(), vz = new THREE.Vector3(), vp = new THREE.Vector3();

function obrazok() {
  const c = document.createElement('canvas'); c.width = 32; c.height = 64; const g = c.getContext('2d'), tvar = (r) => { g.beginPath(); g.ellipse(16, 22, 9 * r, 17 * r, 0, 0, 7); g.fill(); g.beginPath(); g.ellipse(16, 51, 7.5 * r, 8.5 * r, 0, 0, 7); g.fill(); };
  g.fillStyle = 'rgba(24,34,52,0.22)'; tvar(1.18); g.fillStyle = 'rgba(24,34,52,0.34)'; tvar(1); g.fillStyle = 'rgba(16,24,40,0.3)'; tvar(0.72); // vytlačený okraj a tmavšie dno
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/** leží na výške y (v súradniciach scény) toľko snehu, že je zem biela? Rovnaký vzorec ako povrch krajiny v src/rocne.js. */
export function lezSneh(y) { const s = POC.uSn.value, a = y + POC.uAlt.value; if (s.y < 0.5) return false; const k = Math.min(1, Math.max(0, (a - s.x + 110) / 250)); return s.y * k * k * (3 - 2 * k) > 0.55; }

export class Stopy {
  /** h = { scene, land, malo: () => najnižší stupeň grafiky alebo Mobil } */
  constructor(h) { this.h = h; this.K = new Map(); this.i = 0; this.n = 0; this.cas = 0; this.G = null; }
  vyrob() {
    const malo = this.h.malo(), N = (this.N = malo ? 70 : 220); this.zije = malo ? 45 : 120;
    const geo = new THREE.PlaneGeometry(0.15, 0.31).rotateX(-Math.PI / 2); this.aC = new THREE.InstancedBufferAttribute(new Float32Array(N).fill(-1e6), 1); geo.setAttribute('aCas', this.aC);
    const u = (this.u = { uCas: { value: 0 }, uZije: { value: this.zije } }), mat = new THREE.MeshBasicMaterial({ map: obrazok(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    mat.onBeforeCompile = (s) => { Object.assign(s.uniforms, u);
      s.vertexShader = 'attribute float aCas; uniform float uCas,uZije; varying float vStopa;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vStopa = 1.0 - smoothstep(uZije * 0.6, uZije, uCas - aCas);');
      s.fragmentShader = 'varying float vStopa;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a *= vStopa;'); };
    const G = (this.G = new THREE.InstancedMesh(geo, mat, N)); G.count = 0; G.frustumCulled = false; G.renderOrder = 2; G.name = 'stopy'; this.h.scene.add(G);
  }
  /** jedna stopa na mieste x, z; smer chôdze dx, dz (jednotkový) */
  pridaj(x, z, dx, dz) {
    const L = this.h.land, a = L.at(x, z); if (!a) return; const e = 0.35, b = L.at(x + e, z), c = L.at(x, z + e); if (!b || !c) return;
    vy.set(-(b[0] - a[0]) / e, 1, -(c[0] - a[0]) / e).normalize(); vz.set(-dx, 0, -dz); vx.crossVectors(vy, vz).normalize(); vz.crossVectors(vx, vy); // leží na svahu a špičkou mieri v smere chôdze
    if (!this.G) this.vyrob(); const G = this.G, i = this.i; M.makeBasis(vx, vy, vz).setPosition(vp.set(x, a[0] + NAD, z)); G.setMatrixAt(i, M); G.instanceMatrix.needsUpdate = true; this.aC.setX(i, this.cas); this.aC.needsUpdate = true;
    this.i = (i + 1) % this.N; this.n = Math.min(this.N, this.n + 1); G.count = this.n; G.visible = true; this.posl = this.cas;
  }
  /** kto = kľúč postavy; volať každú snímku, kým postava stojí alebo ide po zemi; ide = false postavu zabudne (vo vozidle, v budove) */
  postava(kto, x, y, z, ide = true) {
    let p = this.K.get(kto); if (!ide) { if (p) this.K.delete(kto); return; } if (!p) { this.K.set(kto, (p = { x, z, d: KROK / 2, s: 1 })); return; }
    const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz); if (l < 0.02) return; p.x = x; p.z = z; if (l > 3) { p.d = KROK / 2; return; } /* preskok, nie chôdza */ if ((p.d += l) < KROK) return; p.d = 0; p.s = -p.s;
    if (!lezSneh(y)) return; const a = this.h.land.at(x, z); if (!a || Math.abs(a[0] - y) > 0.14 || (a[2] > 90 && a[2] < 220)) return; // len na zemi, nie na peróne, moste, podlahe ani na vode
    const ux = dx / l, uz = dz / l; this.pridaj(x - uz * BOK * p.s, z + ux * BOK * p.s, ux, uz);
  }
  krok(dt) { this.cas += dt; if (this.K.size > 64) this.K.clear(); if (!this.G) return; this.u.uCas.value = this.cas; if (this.n && this.cas - this.posl > this.zije) { this.n = 0; this.i = 0; this.G.count = 0; this.G.visible = false; } }
  /** po zmene stupňa grafiky alebo novej jazde */
  zmaz() { this.K.clear(); if (!this.G) return; this.h.scene.remove(this.G); this.G.geometry.dispose(); this.G.material.map.dispose(); this.G.material.dispose(); this.G = null; this.i = this.n = 0; }
}
