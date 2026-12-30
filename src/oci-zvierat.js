// Oči zvierat sa v noci zalesknú v reflektore vlastného vlaku. Vidno ich ďalej než samotné zviera, preto rušňovodič stihne zatrúbiť.
// Jedny body pre všetky zvieratá: poloha hlavy sa počíta z modelu, sklonu hlavy a natočenia.
import * as THREE from 'three';

const NAJ = 60, DIAL = 480, UHOL = 0.955; // najviac zvierat s očami; dosah reflektora v m; kosínus šírky kužeľa
/** druh: [výška očí m, vysunutie hlavy dopredu m, rozostup očí m, farba lesku] */
const O = { srnka: [1.08, 0.62, 0.11, 0xd8ffd0], jelen: [1.67, 0.94, 0.13, 0xd8ffd0], krava: [1.35, 1.15, 0.18, 0xd0f4ff], ovca: [0.86, 0.65, 0.12, 0xd8ffd0], kon: [1.82, 1.1, 0.17, 0xd0f4ff], diviak: [0.55, 0.75, 0.15, 0xffb890], zajac: [0.27, 0.2, 0.06, 0xff9a80], liska: [0.5, 0.44, 0.06, 0xf4ffb0], macka: [0.31, 0.23, 0.04, 0xc8ffb0], pes: [0.69, 0.45, 0.07, 0xd8ffd0], vlk: [0.9, 0.62, 0.09, 0xf4ffb0], medved: [1.0, 1.12, 0.14, 0xffc080], jezko: [0.07, 0.13, 0.03, 0xff9a80], sova: [0.36, 0.1, 0.05, 0xffb070] };

export class OciZvierat {
  constructor(scene) {
    const g = (this.g = new THREE.BufferGeometry()); this.p = new Float32Array(NAJ * 6); this.c = new Float32Array(NAJ * 8); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('fa', new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage)); g.setDrawRange(0, 0);
    this.m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { uV: { value: 800 } },
      vertexShader: '#include <common>\n#include <logdepthbuf_pars_vertex>\nattribute vec4 fa; uniform float uV; varying vec4 vF; void main(){ vec4 q=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*q; vF=fa; gl_PointSize=clamp(uV*0.045/max(1.0,-q.z),2.4,14.0);\n#include <logdepthbuf_vertex>\n}',
      fragmentShader: '#include <common>\n#include <logdepthbuf_pars_fragment>\nvarying vec4 vF; void main(){\n#include <logdepthbuf_fragment>\n float r=length(gl_PointCoord-0.5)*2.0; float a=vF.a*(1.0-smoothstep(0.35,1.0,r)); if(a<0.01) discard; gl_FragColor=vec4(vF.rgb,a); }' });
    this.o = new THREE.Points(g, this.m); this.o.frustumCulled = false; this.o.visible = false; this.o.raycast = () => {}; scene.add(this.o); this.F = new THREE.Color(); this.n = 0;
  }
  /** L = zoznamy zvierat, sv = { x, z, dx, dz smer reflektora, noc 0–1 } alebo null, cam = kamera, vyska = body obrazu na výšku */
  krok(L, sv, cam, vyska) {
    let n = 0; if (sv && sv.noc > 0.3 && Math.hypot(cam.x - sv.x, cam.z - sv.z) < 60) for (const Z of L) for (const q of Z) {
      if (n >= NAJ) break; const k = q.k || q.d, o = O[k]; if (!o || q.y === undefined || q.lezi) continue; const lx = q.x - sv.x, lz = q.z - sv.z, d = Math.hypot(lx, lz); if (d < 6 || d > DIAL || (lx * sv.dx + lz * sv.dz) / d < UHOL) continue;
      const a = q.a - 0 + (q.t || 0), sx = -Math.sin(a), sz = -Math.cos(a), celom = -(lx * sx + lz * sz) / d; if (celom < 0.05) continue; /* pozerá inam */ const m = q.m || 1, dole = Math.min(1, Math.max(0, q.hl ?? q.g ?? 0)), y = q.y + o[0] * m * (1 - 0.8 * dole), x = q.x + sx * o[1] * m, z = q.z + sz * o[1] * m, r = o[2] * m / 2, sila = Math.min(1, celom * 1.8) * Math.min(1, (DIAL - d) / 120) * Math.min(1, sv.noc * 1.4) * (1 - 0.5 * dole), F = this.F.setHex(o[3]);
      for (const s of [-1, 1]) { const i = n * 2 + (s > 0 ? 1 : 0); this.p.set([x + sz * r * s + sx * 0.02, y, z - sx * r * s + sz * 0.02], i * 3); this.c.set([F.r, F.g, F.b, sila], i * 4); } n++;
    }
    this.n = n; this.o.visible = n > 0; if (!n) return; this.m.uniforms.uV.value = vyska; this.g.setDrawRange(0, n * 2); this.g.attributes.position.needsUpdate = this.g.attributes.fa.needsUpdate = true;
  }
}
