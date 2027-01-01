// Kde je nad hlavou strecha: dážď ani sneh nepadá v tuneloch, pod strechami staníc, hál a nástupíšť, pod mostami ani vo vozidlách.
// Keď prší alebo sneží, okolie kamery sa občas nakreslí zhora do malého obrázka, v ktorom je výška najvyššej plochy (zem nad tunelom, strecha, most).
// Kvapka alebo vločka pod touto výškou sa neukáže. Kreslia sa len balíky zeme, budov a trate, preto to za jazdy vyjde na pár kreslení za sekundu.
import * as THREE from 'three';
import { lenivo } from './lenive.js';

const STR = 128, N = 256, VYS = 1600, POD = 60, VOZ = 8; // strana štvorca v m, bodov obrázka; najvyšší bod nad kamerou a najnižší pod ňou v m; koľko vozidiel
const HODN = { uSt: { value: null }, uSk: { value: new THREE.Vector4(0, 0, 1 / STR, 0) }, uSd: { value: 0 }, uVp: { value: Array.from({ length: VOZ }, () => new THREE.Vector4(0, -1e5, 0, 0)) }, uVs: { value: Array.from({ length: VOZ }, () => new THREE.Vector2(0, 1)) }, uVn: { value: 0 } };
/** do vertex shadera zrážok: 1 = bod p je pod holým nebom, 0 = pod strechou, v tuneli alebo vo vozidle */
export const STRECHA = `uniform sampler2D uSt; uniform vec4 uSk; uniform float uSd; uniform vec4 uVp[${VOZ}]; uniform vec2 uVs[${VOZ}]; uniform int uVn;
float volno(vec3 p){ for(int i=0;i<${VOZ};i++){ if(i>=uVn) break; vec3 q=p-uVp[i].xyz; if(abs(dot(q.xz,uVs[i]))<uVp[i].w&&abs(q.x*uVs[i].y-q.z*uVs[i].x)<1.45&&q.y>-1.0&&q.y<3.6) return 0.0; }
 if(uSd<0.5) return 1.0; vec2 u=(p.xz-uSk.xy)*vec2(uSk.z,-uSk.z)+0.5; if(u.x<0.0||u.y<0.0||u.x>1.0||u.y>1.0) return 1.0; vec4 h=textureLod(uSt,u,0.0); return h.a>0.5&&uSk.w+dot(h.rgb,vec3(1.0,1.0/255.0,1.0/65025.0))*${(VYS + POD).toFixed(1)}>p.y+0.3?0.0:1.0; }`;
export const strechaU = (u) => Object.assign(u, HODN);

const M = new THREE.Matrix4(), FR = new THREE.Frustum();
/** len nehybná krajina: balíky a budovy. Vozidlá, ľudia, stromy, voda a priesvitné veci strechou nie sú. */
const vyber = (R, fr, o, cam) => { if (o.isInstancedMesh || o.isPoints || o.isLine || o.isSkinnedMesh || o.isSprite || !o.isMesh) return false; const m = Array.isArray(o.material) ? o.material[0] : o.material; if (!m || m.transparent || m.alphaTest > 0 || m.depthWrite === false) return false; return o.kusy ? o.kusy.vyber(fr, cam, R) : fr.intersectsObject(o); };

export class Strecha {
  constructor(scene) {
    this.scene = scene; this.S = new THREE.Scene(); this.S.matrixWorldAutoUpdate = false; this.k = 0; /* 0–1: je kamera pod strechou */ this.t = 0; this.pok = 0; this.B = new Uint8Array(4);
    this.S.overrideMaterial = new THREE.ShaderMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending, uniforms: { uY: { value: 0 } }, vertexShader: 'varying float vY; void main(){ vec4 p=modelMatrix*vec4(position,1.0); vY=p.y; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader: `uniform float uY; varying float vY; void main(){ vec3 e=fract(clamp((vY-uY)/${(VYS + POD).toFixed(1)},0.0,0.99999)*vec3(1.0,255.0,65025.0)); e.xy-=e.yz/255.0; gl_FragColor=vec4(e,1.0); }` });
    this.kam = new THREE.OrthographicCamera(-STR / 2, STR / 2, STR / 2, -STR / 2, 0, VYS + POD); this.kam.rotation.x = -Math.PI / 2;
    this.T = [0, 1].map(() => new THREE.WebGLRenderTarget(N, N, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, generateMipmaps: false }));
  }
  /** vozidlá, do ktorých nemá pršať: V = [{ o: teleso, l: dĺžka }] */
  vozidla(V, c) {
    const O = []; for (const { o, l } of V) { if (!o || !o.visible) continue; const e = o.matrixWorld.elements, d = Math.hypot(e[12] - c.x, e[14] - c.z) - l / 2; if (d < 25) O.push([d, e, l]); } O.sort((a, b) => a[0] - b[0]);
    const n = HODN.uVn.value = Math.min(VOZ, O.length); for (let i = 0; i < n; i++) { const [, e, l] = O[i], q = Math.hypot(e[8], e[10]) || 1; HODN.uVp.value[i].set(e[12], e[13] + 1.12, e[14], l / 2); HODN.uVs.value[i].set(e[8] / q, e[10] / q); }
  }
  /** zrazky = prší alebo sneží, V = zoznam vozidiel, R = renderer; za jazdy sa obrázok obnoví po 30 m, na mieste raz za 4 s */
  krok(R, cam, zrazky, V) {
    if (!zrazky || !R) { HODN.uSd.value = 0; HODN.uVn.value = 0; this.k = 0; return; } const c = cam.position, t = performance.now(), sk = HODN.uSk.value; if (V) this.vozidla(V, c);
    const d = Math.max(Math.abs(c.x - sk.x), Math.abs(c.z - sk.y)); if (d > STR / 2) HODN.uSd.value = 0;
    if ((d > 30 || Math.abs(c.y - this.y) > 40 || t - this.t > 4000 || !HODN.uSd.value) && t > this.pok) this.obrazok(R, c, t);
    if (HODN.uSd.value && !this.cita && t - (this.tC || 0) > 250) this.citaj(R, c, t);
  }
  obrazok(R, c, t) {
    const T = this.T[1], x = c.x, z = c.z, y0 = c.y - POD, K = this.kam, st = [R.getRenderTarget(), R.autoClear, R.shadowMap.autoUpdate, R.getClearAlpha(), R.spolu, R.vidno], f = this.farba || (this.farba = new THREE.Color()); R.getClearColor(f);
    K.position.set(x, c.y + VYS, z); K.updateMatrixWorld(true); this.S.overrideMaterial.uniforms.uY.value = y0; M.multiplyMatrices(K.projectionMatrix, K.matrixWorldInverse); FR.setFromProjectionMatrix(M);
    this.S.children = this.scene.children.filter((o) => o.visible && (o.kusy || o.isGroup && o.stala)); let n;
    R.autoClear = false; R.shadowMap.autoUpdate = false; 
    try { n = lenivo(R, () => { R.setRenderTarget(T); R.setClearColor(0, 0); R.clear(); /* až tu: skúšanie programov v lenivo() prepína cieľ kreslenia */ R.vidno = vyber; R.spolu = undefined; R.render(this.S, K); }, 60); } finally { this.S.children = []; R.setRenderTarget(st[0]); R.autoClear = st[1]; R.shadowMap.autoUpdate = st[2]; R.setClearColor(f, st[3]); R.spolu = st[4]; R.vidno = st[5]; }
    if (n && (this.nn = (this.nn || 0) + 1) < (this.bol ? 12 : 200)) { this.pok = t + 120; return; } // tvary alebo program ešte nie sú na karte
    this.nn = 0; this.bol = true; this.pok = t + 200; this.t = t; this.y = c.y; this.T.reverse(); HODN.uSt.value = this.T[0].texture; HODN.uSk.value.set(x, z, 1 / STR, y0); HODN.uSd.value = 1;
  }
  /** je strecha nad kamerou? jeden bod obrázka sa prečíta bez čakania na kartu */
  citaj(R, c, t) {
    const s = HODN.uSk.value, x = Math.floor(((c.x - s.x) * s.z + 0.5) * N), z = Math.floor((0.5 - (c.z - s.y) * s.z) * N); if (x < 0 || z < 0 || x >= N || z >= N) return; this.tC = t; this.cita = true; const y0 = s.w, y = c.y, B = this.B;
    const gl = R.getContext(), p = R.readRenderTargetPixelsAsync(this.T[0], x, z, 1, 1, B); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); /* Three.js ho nechá pripojený a iné čítanie by zlyhalo */
    p.then(() => { this.k = B[3] > 127 && y0 + (B[0] / 255 + B[1] / 65025 + B[2] / 16581375) * (VYS + POD) > y + 0.8 ? 1 : 0; }).catch(() => { this.k = 0; }).finally(() => { this.cita = false; });
  }
}
