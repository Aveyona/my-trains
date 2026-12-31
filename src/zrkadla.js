// Spätné zrkadlá vlastného rušňa: obraz trate a vlaku za rušňom, kreslí sa len vtedy, keď zrkadlo vidno. Miesto sa hľadá samo tak, aby ho rušňovodič videl cez bočné okno.
import * as THREE from 'three';
import { BEZ_TONOV, cielObrazu } from './tonovanie.js';
import { vodic } from './vodic.js';
import { jeMuv } from './kategorie.js';
import { tvary, kotva, MAT } from './zrkadlo-tvar.js';

/** nájdené miesta zrkadiel podľa kabíny, spoločné pre jazdu aj depo */
const KES = new WeakMap();
/** polovica šírky skrine radu id */
export const sirkaR = (id, spec) => (jeMuv(id) ? 1.11 : spec.sirka ? spec.sirka : spec.osob ? spec.osob.sirka || 1.48 : 1.5);

/** rady, ktoré majú kryty zrkadiel už v modeli: zvonku sa druhé neukazujú */
const SVOJE = /^(812|840|671)$/;
/** rady s kamerami namiesto zrkadiel: obrazovky na stĺpikoch v kabíne [ľavá, pravá] */
const KAMERY = { 383: [[0.1, 3.14, -8.28], [0.98, 3.14, -8.2]], 861: [[-0.84, 2.62, -10.8], [0.84, 2.62, -10.8]], 8611: [[-0.84, 2.62, -10.8], [0.84, 2.62, -10.8]], 8131: [[-0.96, 2.6, -6.2], [1.1, 2.6, -6.2]] };
for (const k of [193, 1932, 1933, 1934, 1935]) KAMERY[k] = KAMERY[383];
const W = 0.24, H = 0.42, V = new THREE.Vector3(), Q = new THREE.Quaternion(), M4 = new THREE.Matrix4(), FR = new THREE.Frustum(), SF = new THREE.Sphere();
const kryt = new THREE.BoxGeometry(W + 0.05, H + 0.05, 0.05).translate(0, 0, -0.032), cierna = new THREE.MeshStandardMaterial({ color: 0x1c1f21, roughness: 0.6 });

export class Zrkadla {
  /** h = { scene, renderer, cab(), S, sirka(), nizka() } */
  constructor(h) {
    this.h = h; this.n = 0; const G = this.G = new THREE.Group(); G.visible = false; h.scene.add(G); this.kam = new THREE.PerspectiveCamera(26, W / H, 0.12, 60000); this.muz = vodic(0); G.add(this.muz); this.kes = KES;
    this.Z = [-1, 1].map((s) => {
      const rt = cielObrazu(h.nizka() ? 144 : 256, h.nizka() ? 252 : 448), u = { t: { value: rt.texture }, uR: { value: 0 }, uS: { value: 1 }, uM: { value: 0 } }, g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.ShaderMaterial({ uniforms: u, vertexShader: '#include <common>\n#include <logdepthbuf_pars_vertex>\nvarying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);\n#include <logdepthbuf_vertex>\n}', fragmentShader: `#include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec2 v; uniform sampler2D t; uniform float uR,uS,uM; float hh(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
        ${BEZ_TONOV}
        void main(){
          #include <logdepthbuf_fragment>
          vec2 q=vec2(1.0-v.x,v.y), k=floor(v*vec2(13.0,22.0)), f=fract(v*vec2(13.0,22.0))-0.5-0.5*(vec2(hh(k),hh(k+7.1))-0.5); float kv=uM*step(hh(k+3.3),0.55)*(1.0-smoothstep(0.12,0.24,length(f))); q+=f*kv*0.5; // kvapky lámu obraz
          vec3 c=texture2D(t,q).rgb; if(uR>0.02){ vec3 b=vec3(0.0); for(int i=0;i<8;i++){ float a=float(i)*0.785; b+=texture2D(t,q+vec2(cos(a),sin(a)*0.57)*0.07*uR).rgb; } c=bezTonov(mix(c,b/8.0,min(1.0,uR*2.0))); c=mix(c,vec3(0.5,0.54,0.57)*uS,uR*(0.72+0.1*hh(floor(v*vec2(120.0,210.0))))); } else c=bezTonov(c);
          gl_FragColor=vec4(c*0.94,1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); const T = tvary(W, H), r = new THREE.Group(), kb = new THREE.Mesh(T.klb, MAT); kb.position.set(-s * (W / 2 + 0.028), 0, -0.04); r.add(new THREE.Mesh(T.ramena, MAT), new THREE.Mesh(T.drziak, MAT)); const kv = new THREE.Mesh(T.kryt, MAT); for (const q of [kv, ...r.children]) q.castShadow = true; g.add(m, kv, kb); G.add(g, r); const D = new THREE.Group(), dm = new THREE.Mesh(m.geometry, m.material); D.scale.setScalar(0.46); D.add(dm, new THREE.Mesh(kryt, cierna)); return { s, rt, u, g, r, D, ok: false };
    });
  }
  /** nájde miesto zrkadiel pre stanovište i: čo najviac vpredu a celé viditeľné cez okno */
  hladaj(cab, i) {
    if (cab.bezZrkadiel) return [null, null];
    const q = cab.seats[i], f = i ? -1 : 1, X = this.h.sirka(), T = [], ray = new THREE.Raycaster(), oko = new THREE.Vector3(q.x, cab.eyeSit, q.z); cab.scene.updateMatrixWorld(true);
    cab.scene.traverseVisible((o) => { if (o.isMesh && o.geometry && !o.geometry.boundsTree && ![o.material].flat().some((m) => m.transparent || m.isShaderMaterial)) T.push(o); });
    const vidno = (x, y, z) => { V.set(x, y, z).sub(oko); ray.far = V.length() - 0.05; ray.near = 0.12; ray.set(oko, V.normalize()); return !ray.intersectObjects(T, false).length; };
    return [-1, 1].map((s) => { let b = null; for (const dy of [-0.05, 0.15, -0.25]) for (let dz = 1.0; dz >= -0.7; dz -= 0.1) { const x = s * (X + 0.17), y = cab.eyeSit + dy, z = q.z - f * dz, u = Math.atan2(Math.abs(x - q.x), dz); if (b && dz < b.dz + 0.15 && b.n > 8) continue; let n = 0; const w = W * 0.42, a = -w * Math.cos(u), c = w * Math.sin(u) * f * s; for (const [k, l] of [[0, 0], [-1, -1], [1, 1], [-1, 1], [1, -1], [-1, 0], [1, 0], [0.5, 0.5], [-0.5, -0.5]]) n += vidno(x + k * a, y + l * H * 0.42, z + k * c) ? 1 : 0; if (n > 5 && (!b || n > b.n || (n === b.n && dz > b.dz))) b = { n, dz, p: [x, y, z] }; } return b && b.p; });
  }
  /** O = teleso, v ktorom rušňovodič sedí; telo = model skrine, na ktorý sa priskrutkuje držiak; vidiet = skryje/ukáže vlastný vlak pri kreslení obrazu */
  poloz(O, telo = O) {
    const { S } = this.h, cab = this.h.cab(), i = S.flip > 0 ? 0 : 1, ka = this.ka = KAMERY[this.h.id()]; for (const z of this.Z) if (z.D.parent && (!ka || z.D.parent !== cab.scene)) z.D.removeFromParent(); this.G.visible = !!S.run && !S.havaria && !S.skryty; /* skrytý vlastný vlak (cestujúci, pohľad výpravcu): rušňovodič ani zrkadlá nesmú ostať vo vzduchu */ if (!this.G.visible) return; this.G.position.copy(O.position); this.G.quaternion.copy(O.quaternion); let K = this.kes.get(cab); if (!K) this.kes.set(cab, K = []); if (!K[i] && (!cab.dvojity || cab.sek === i)) K[i] = this.hladaj(cab, i); const q = cab.seats[i];
    this.muz.visible = S.view !== 0 && !(this.h.pesi && this.h.pesi()) && !cab.vlastnyMuz && !(S.sleduj && this.h.vstal(S.sleduj)); this.muz.position.set(q.x, cab.eyeSit, q.z); this.muz.rotation.y = q.yaw; if (ka) { const f = i ? -1 : 1; this.Z.forEach((z, k) => { const p = ka[k]; if (!z.D.parent) cab.scene.add(z.D); z.D.position.set(p[0] * f, p[1], p[2] * f); z.D.rotation.y = Math.atan2(q.x - p[0] * f, q.z - p[2] * f); z.g.position.set(z.s * f * (this.h.sirka() + 0.35), 3.0, q.z); z.g.visible = z.r.visible = false; z.ok = true; }); return; } const P = K[i] || [];
    this.Z.forEach((z, k) => { const p = P[k]; z.ok = !!p; z.g.visible = z.r.visible = !!p && !(S.view !== 0 && SVOJE.test(this.h.id())); if (!p) return; z.g.position.set(...p); z.g.rotation.y = Math.atan2(q.x - p[0], q.z - p[2]); const kk = (P.kot = P.kot || []), n = z.g.rotation.y, kx = -z.s * (W / 2 + 0.028) /* úchyt na hrane krytu pri skrini, aby ramená neprekrývali sklo */, bx = p[0] + Math.cos(n) * kx - Math.sin(n) * 0.04, bz = p[2] - Math.sin(n) * kx - Math.cos(n) * 0.04, a = kk[k] || (kk[k] = kotva(telo, p, z.s, i ? -1 : 1, this.h.sirka())), y = Math.atan2(-(bz - a[2]), bx - a[0]); z.r.position.set(...a); z.r.rotation.y = y; z.r.children[0].scale.x = Math.hypot(bx - a[0], bz - a[2]); z.r.children[1].rotation.y = (z.s > 0 ? 0 : Math.PI) - y; });
  }
  /** rosa 0–1, mokro 0–1, svetlo 0–1; ukaz(true) ukáže vlastný vlak, ukaz(false) vráti pôvodný stav */
  kresli(cam, rosa, mokro, svetlo, ukaz) {
    if (!this.G.visible || this.h.S.view !== 0) return; this.n = this.h.renderer.snimka || 0; this.G.updateMatrixWorld(true); FR.setFromProjectionMatrix(M4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); const { S } = this.h, vid = this.Z.filter((z) => { if (!z.ok) return false; z.u.uR.value = this.ka ? 0 : rosa; z.u.uM.value = this.ka ? 0 : mokro; if (this.ka) return true; z.u.uS.value = svetlo; z.g.getWorldPosition(SF.center); SF.radius = 0.25; return FR.intersectsSphere(SF); });
    const t = performance.now(); if (!vid.length || t - (this.tz || 0) < (this.h.nizka() ? 200 : 33)) return; this.tz = t; this.h.renderer.vedlajsi = this.h.renderer.snimka; this.obraz(vid[(this.kt = (this.kt || 0) + 1) % vid.length], ukaz); // striedajú sa, spolu najviac 30-krát za sekundu, na Mobile 5-krát
  }
  /** nakreslí obraz jedného zrkadla */
  obraz(z, ukaz) {
    const { renderer, scene, S } = this.h, f = S.flip > 0 ? 1 : -1, k = this.kam; k.position.copy(z.g.position); if (SVOJE.test(this.h.id())) k.position.z += f * 0.75; /* až za krytom, ktorý je v modeli */ this.G.localToWorld(k.position); k.quaternion.copy(this.G.quaternion).multiply(Q.setFromEuler(new THREE.Euler(-0.045, (f > 0 ? Math.PI : 0) + z.s * 0.05, 0, 'YXZ'))); k.updateMatrixWorld(true);
    const lah = this.h.nizka(), D = lah && this.h.daleke ? this.h.daleke().filter((o) => o && o.visible) : []; /* Mobil: v malom zrkadle stačí krajina do 450 m, hory a vzdialené lesy nie */ for (const o of D) o.visible = false; if (lah) renderer.dosah = 450; this.G.visible = false; ukaz(true); const sh = renderer.shadowMap.autoUpdate; renderer.shadowMap.autoUpdate = false; renderer.setRenderTarget(z.rt); renderer.clear(); renderer.render(scene, k); renderer.setRenderTarget(null); renderer.shadowMap.autoUpdate = sh; if (lah) renderer.dosah = 0; for (const o of D) o.visible = true; ukaz(false); this.G.visible = true;
  }
}
