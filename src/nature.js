// Príroda: lúka (terén + steblá trávy vo vetre), stromy z listových kariet a ich obrázkové náhrady do diaľky.
import * as THREE from 'three';
import { lenivo } from './lenive.js';
import { Net } from './net.js';
import { CROPS } from './paint.js';
import { POC, SNEH, zasnez } from './rocne.js';
import { druhy, kora, listie, rng, SEZONNE } from './stromy.js';

export { rng };

export const GROUND_Y = -0.6;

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
  clear() { this.rob = null; for (const t of this.tiles.values()) { this.scene.remove(t); t.geometry.dispose(); } this.tiles.clear(); }

  set(density, R) { this.clear(); this.density = density; this.R = R; this.u.uR.value = R * this.T; }

  /** dlaždica trávy po dávkach, aby jej príprava nezastavila obraz */
  * stavaj(tx, tz) {
    const T = this.T, r = rng(hash2(tx, tz)), n = Math.round(T * T * this.density), a = new Float32Array(n * 4), hh = new Float32Array(n), cc = new Float32Array(n * 3); let k = 0, y0 = 0;
    const ox = tx * T, oz = tz * T, segs = this.net.blizke(ox + T / 2, oz + T / 2, T * 0.75 + 4, T);
    const bl = this.blocked(ox + T / 2, oz + T / 2, T), an = this.land.riadky(ox + T / 2, oz + T / 2), ca = Math.cos(an || 0), sa = Math.sin(an || 0);
    for (let i = 0; i < n; i++) {
      if (i && !(i & 127)) yield; let x = r() * T, z = r() * T; const rot = r() * 6.28, sc = 0.6 + r() * 0.8; let ok = true;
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
    const cx = Math.floor(cam.x / this.T), cz = Math.floor(cam.z / this.T);
    if (cam.y - this.land.y(cam.x, cam.z, cam.y) > 40) { for (const t of this.tiles.values()) t.visible = false; return; }
    const t0 = performance.now(), lim = this.tiles.size < 30 ? 10 : 1.6; do {
      if (!this.rob) { let q = null; for (let d = 0; d <= this.R && !q; d++) for (let x = -d; x <= d && !q; x++) for (let z = -d; z <= d && !q; z++) { if (Math.max(Math.abs(x), Math.abs(z)) !== d) continue; const k = (cx + x) + ',' + (cz + z); if (!this.tiles.has(k) && this.land.at((cx + x + 0.5) * this.T, (cz + z + 0.5) * this.T)) q = [k, cx + x, cz + z]; } if (!q) break; this.rob = { k: q[0], it: this.stavaj(q[1], q[2]) }; }
      const q = this.rob.it.next(); if (q.done) { this.tiles.set(this.rob.k, q.value); this.scene.add(q.value); this.rob = null; }
    } while (performance.now() - t0 < lim);
    for (const [k, t] of this.tiles) {
      const [x, z] = k.split(',').map(Number);
      if (Math.max(Math.abs(x - cx), Math.abs(z - cz)) > this.R + 1) { this.scene.remove(t); t.geometry.dispose(); this.tiles.delete(k); }
    }
  }
}

// --- stromy (modely sú v stromy.js)
const V = (x, y, z) => new THREE.Vector3(x, y, z);
// prechod medzi skutočným stromom a jeho obrázkom: obe sa v páse 24 m prelínajú (bod po bode, len keď je vyhladzovanie vypnuté)
export const PREL = 'float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }';
// Riedke koruny z diaľky: podiel zakrytej plochy sa neodreže, ale prejde na vzorky vyhladzovania (alebo na bodky, ak je vypnuté). Strom má tak rovnakú hustotu ako model aj ako obrázok.
const KRYTIE = (a) => `{ float ka=${a};
#ifdef ALPHA_TO_COVERAGE
ka+=(prel(gl_FragCoord.xy+5.0)-0.5)*0.24*(1.0-smoothstep(0.25,0.5,ka)); if(ka<0.1) discard; diffuseColor.a=ka; // rozptyl len pri veľmi riedkom lístí a vetvičkách, inak by z nich nezostalo nič
#else
if(ka<mix(0.3,0.56,prel(gl_FragCoord.xy+5.0))) discard; diffuseColor.a=1.0;
#endif
}`;
const ZJED = 50, PZ = 3, OKRAJ = 9, ZJEDN = 0.5, SKRYT = 350; // podrobný a riedky model sa prelínajú ZJED ± PZ m od kamery; zoznamy sa skladajú každých 8 m, preto okraj; skrytie stromu trvá SKRYT ms
// Farba inštancie: x = jas stromu, y = skrytie 0–1 (strom medzi kamerou a rušňom sa rozplynie). „dal“ majú len riedke modely (leafD, trunkD), inde je 0.
const FARBA = (jas) => THREE.ShaderChunk.color_vertex.replace('vColor.xyz *= instanceColor.xyz;', (jas ? 'vColor.xyz*=instanceColor.x; ' : '') + 'vSkr=instanceColor.y;');
function prelina(m, u, id) {
  const f = m.onBeforeCompile, k = m.customProgramCacheKey; m.customProgramCacheKey = () => 'prel-' + id + (id === 'kmen' ? '' : k.call(m));
  m.onBeforeCompile = (s, r) => { if (f) f.call(m, s, r); Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uNr; uniform vec3 uAt; attribute float dal; varying float vFd,vFb,vSkr;').replace('#include <color_vertex>', 'vSkr=0.0;\n' + FARBA(id !== 'kmen')).replace('#include <project_vertex>', `#include <project_vertex>\nvFd=0.0; vFb=-1.0;\n#ifdef USE_INSTANCING\n{ float nd=distance((modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz), zb=smoothstep(${ZJED - PZ}.0,${ZJED + PZ}.0,nd); vFd=smoothstep(uNr-40.0,uNr-16.0,nd);
${id === 'kmen' ? 'vFd=(dal>0.5?zb<0.5:zb>=0.5)?1.0:step(1.0,vFd);' : 'if(dal>0.5) vFb=zb<1.0?zb:-1.0; else vFd=max(vFd,zb);'} /* kmene oboch modelov sú na tom istom mieste, vymenia sa naraz */ if(vFd>=1.0||vFb==0.0||vSkr>=1.0) gl_Position=vec4(0.0,0.0,-2.0,1.0); }\n#endif`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFd,vFb,vSkr; float gPre=1.0; ' + PREL).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
#ifdef ALPHA_TO_COVERAGE
gPre=min(1.0,2.0-2.0*vFd)*(vFb<0.0?1.0:min(1.0,2.0*vFb)); if(vSkr>0.0) gPre*=clamp(1.0-vSkr+(prel(gl_FragCoord.xy+31.0)-0.5)*0.3,0.0,1.0); if(gPre<0.1) discard; // nový model najprv pribudne cez vzorky vyhladzovania a až potom starý zmizne: koruna neredne a nie je z bodiek
#else
{ float pb=prel(gl_FragCoord.xy); if((vFd>0.0&&pb<vFd)||(vFb>=0.0&&pb>=vFb)||(vSkr>0.0&&prel(gl_FragCoord.xy+31.0)<vSkr)) discard; }
#endif`); };
  return m;
}

/** do každého tieňového pásma idú len stromy, ktorých tieň doň môže padnúť (sú zoradené podľa vzdialenosti, o.userData.v) */
function tienPasma(o) {
  o.onBeforeShadow = (r, ob, c, sc) => { const v = o.userData.v; o.userData.n = o.count; if (!v || !v.length) return; const h = sc.right, y = Math.max(0.12, Math.abs(sc.matrixWorld.elements[9])), R = h * 0.62 + h * Math.hypot(1, 1 / y) + 38; let a = 0, b = v.length; while (a < b) { const m = (a + b) >> 1; if (v[m] < R) a = m + 1; else b = m; } o.count = Math.min(o.count, a, o.userData.tien ?? 1e9); };
  o.onAfterShadow = () => { o.count = o.userData.n; }; return o;
}
// nízky porast (kosodrevina) má v obrázku do diaľky pohľad zboku (spodok políčka, NB) a zhora (od NZ, výška NV); zhora sa kreslí ležiaca plocha
const NB = '0.1875', NZ = '0.25', NV = '0.3359';
export class Trees {
  constructor(renderer, scene) {
    this.scene = scene; this.nearR = 110; this.CAP = 1500; this.last = null; this.skr = new Map(); this.casT = 0; this.u = { uNr: { value: 110 }, uAt: { value: new THREE.Vector3(1e9, 0, 0) }, uKr: { value: 1e9 }, uKb: { value: 1 }, uFr: { value: 6400 } }; this.a2c = !!renderer.getContext().getContextAttributes().antialias;
    const tex = {}, KO = {}, bark = (k) => KO[k] || (KO[k] = prelina(new THREE.MeshLambertMaterial({ map: kora(k), vertexColors: true }), this.u, 'kmen'));
    this.types = druhy().map((t) => {
      if (!tex[t.tex]) tex[t.tex] = listie(t.tex);
      const mat = new THREE.MeshLambertMaterial({ map: tex[t.tex], alphaTest: 0.42, side: THREE.DoubleSide, vertexColors: true });
      const uLs = { value: new THREE.Vector2(t.list ? 1 : 0, t.list || t.tex === 'mak' ? 1.25 : 1.8) }; // druhy stromov majú spoločný program, líšia sa len hodnotami
      mat.onBeforeCompile = (s) => { s.uniforms.uLs = uLs; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec2 uLs; float gVon=0.0;').replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0'));
        // zblízka sa karta videná takmer z boku zlisuje do dlhých pásov, preto sa skryje; koruna tesne pred kamerou sa rozplynie
        s.fragmentShader = s.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
{ float vz=length(vViewPosition); if(vz<60.0){ float bok=mix(1.0,abs(dot(normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),vViewPosition/vz)),uLs.x), von=max((1.0-smoothstep(0.16,0.5,bok))*(1.0-smoothstep(28.0,60.0,vz)),1.0-smoothstep(1.5,6.0,vz)); 
#ifdef ALPHA_TO_COVERAGE
gVon=von; if(von>0.97) discard; // rozplynie sa cez vzorky vyhladzovania, bez bodiek
#else
if(prel(gl_FragCoord.xy+17.0)<von) discard;
#endif
} }`); };
      zasnez(mat, 'list', t.list || t.tex === 'mak' ? 0.55 : 0.8, MEADOW); prelina(mat, this.u, 'list'); mat.alphaToCoverage = this.a2c;
      { const p = mat.onBeforeCompile; mat.onBeforeCompile = (s, q) => { p.call(mat, s, q); s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `float lL; { vec2 lp=fwidth(vMapUv)*vec2(textureSize(map,0)); lL=log2(max(max(lp.x,lp.y),0.01)); }
${THREE.ShaderChunk.map_fragment.replace('texture2D( map, vMapUv )', 'texture2D( map, vMapUv, 1.5*smoothstep(0.5,2.5,lL) )')} // drobné listy z hladšieho obrázka, inak sa koruna pri pohybe chveje
float lA=diffuseColor.a, lF=smoothstep(0.3,1.6,lL); diffuseColor.rgb/=mix(1.0,clamp(lA,0.2,1.0),lF*0.8);`).replace('#include <alphatest_fragment>', `${KRYTIE(`gPre*(1.0-gVon)*mix(clamp((lA-0.42)/max(fwidth(lA),0.001)+0.5,0.0,1.0),min(1.0,lA*uLs.y*(1.0+0.2*smoothstep(0.5,2.5,lL))),lF)`)}`); }; }
      const mk = (g, m) => { const o = tienPasma(new THREE.InstancedMesh(g, m, this.CAP)); o.count = 0; o.frustumCulled = false; o.castShadow = o.receiveShadow = true; scene.add(o); return o; };
      return { ...t, map: tex[t.tex], leafM: mk(t.leaf, mat), trunkM: mk(t.trunk, bark(t.kora)), leafD: mk(t.leaf, mat), trunkD: mk(t.trunk, bark(t.kora)) };
    });
    this.dalsie(); this.renderer = renderer; this.atlas(renderer);
  }
  /** detail stromov zblízka podľa kvality (0–1); obrázky do diaľky ostávajú z plného modelu */
  detail(d) {
    if (d === (this.det || 1)) return; this.det = d; const N = d === 1 ? this.types : druhy(d);
    this.types.forEach((t, i) => { for (const [m, g] of [[t.leafM, 'leaf'], [t.trunkM, 'trunk']]) { if (m.geometry !== t[g]) m.geometry.dispose(); m.geometry = N[i][g]; } }); this.dalsie(); this.last = null;
  }
  /** najviac podrobných stromov jedného druhu; čo sa nezmestí, by v krajine chýbalo */
  miesto(n) {
    if (n === this.CAP) return; this.CAP = n; this.last = null;
    for (const t of this.types) for (const o of [t.leafM, t.trunkM, t.leafD, t.trunkD]) { o.dispose(); o.count = 0; o.userData.cele = 0; o.instanceMatrix = new THREE.InstancedBufferAttribute(new Float32Array(n * 16), 16); o.instanceColor = null; }
  }
  /** od strednej vzdialenosti (ZJED m) majú stromy redšiu korunu z väčších vetiev */
  dalsie() { const d = Math.max(0.35, (this.det || 1) * ZJEDN), N = druhy(d); this.types.forEach((t, i) => { for (const [m, g] of [[t.leafD, 'leaf'], [t.trunkD, 'trunk']]) { if (m.geometry !== t[g]) m.geometry.dispose(); m.geometry = N[i][g]; const G = m.geometry; if (!G.attributes.dal) G.setAttribute('dal', new THREE.BufferAttribute(new Uint8Array(G.attributes.position.count).fill(1), 1)); } }); }
  /** ročné obdobie: listnáče sa zazelenajú, zožltnú alebo ostanú holé */
  rok(k) {
    if (this.obd === k) return; this.obd = k; const N = {}; for (const q of this.types) { if (!SEZONNE.includes(q.tex)) continue; if (!N[q.tex]) { N[q.tex] = listie(q.tex, k); q.map.dispose(); } q.map = N[q.tex]; q.leafM.material.map = q.map; } this.kresliAtlas(); this.last = null;
  }

  atlas(renderer) { // všetky druhy v jednom obrázku, les v štvorci je jediné kreslenie
    const w = 184, h = 512, hv = 192, n = this.types.length, rt = new THREE.WebGLRenderTarget(w * n, h + hv, /* hore v obrázku sú koruny zhora */ { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 }), cc = new THREE.Color(); const MA = [], mat = (i, k, o) => { const q = MA[i * 2 + k]; if (q && q.map === o.map) return q; if (q) q.dispose(); return (MA[i * 2 + k] = new THREE.MeshBasicMaterial(o)); }; this.kresliAtlas = () => { const ca = renderer.getClearAlpha(); renderer.getClearColor(cc);
    renderer.setRenderTarget(rt); renderer.setClearColor(0x2c3c18, 0); renderer.clear();
    this.dokresli = lenivo(renderer, () => this.types.forEach((t, i) => { const s = new THREE.Scene(), cam = new THREE.OrthographicCamera(-t.W / 2, t.W / 2, t.H, 0, 0.1, 60); cam.position.set(0, 0, 30); s.add(new THREE.Mesh(t.leaf, mat(i, 0, { map: t.map, alphaTest: 0.35, side: THREE.DoubleSide, vertexColors: true })), new THREE.Mesh(t.trunk, mat(i, 1, { map: t.trunkM.material.map, vertexColors: true }))); rt.viewport.set(i * w + 6, 0, w - 12, t.nizky ? NB * h : h); rt.scissor.set(i * w, 0, w, h); rt.scissorTest = true; renderer.setRenderTarget(rt); renderer.render(s, cam);
      if (t.nizky) { const c2 = new THREE.OrthographicCamera(-t.W / 2, t.W / 2, t.W / 2, -t.W / 2, 0.1, 60); c2.position.set(0, 30, 0); c2.up.set(0, 0, -1); c2.lookAt(0, 0, 0); rt.viewport.set(i * w + 6, +NZ * h, w - 12, NV * h); rt.scissor.set(i * w, (+NZ - 0.03) * h, w, (1 - NZ) * h); renderer.setRenderTarget(rt); renderer.render(s, c2); return; }
      cam.left = cam.bottom = -t.W / 2; cam.right = cam.top = t.W / 2; cam.far = 90; cam.position.set(0, 60, 0); cam.rotation.set(-Math.PI / 2, 0, 0); cam.updateProjectionMatrix(); rt.viewport.set(i * w + 6, h + 14, w - 12, w - 12); rt.scissor.set(i * w, h, w, hv); renderer.setRenderTarget(rt); renderer.render(s, cam); }), 60) ? 12 : 0; /* kým karta pripravuje programy, obrázky sa dokreslia neskôr */
    rt.scissorTest = false; renderer.setRenderTarget(null); renderer.setClearColor(cc, ca); }; this.kresliAtlas();
    const p = [], nn = [], uv = [], ix = []; for (const [cx, cz] of [[1, 0], [0, 1]]) { const b = p.length / 3; for (const [a, y] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) { p.push(cx * a / 2, y, cz * a / 2); const q = V(cx * a * 0.6, 0.35 + y * 0.6, cz * a * 0.6).normalize(); nn.push(q.x, q.y, q.z); uv.push(a / 2 + 0.5, y); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    { /* tretia karta leží vodorovne v korune a ukáže sa len pri pohľade zhora */ const b = p.length / 3; for (const [a, c] of [[-1, 1], [1, 1], [1, -1], [-1, -1]]) { p.push(a / 2, 0.5, c / 2); const q = V(a * 0.35, 0.85, c * 0.35).normalize(); nn.push(q.x, q.y, q.z); uv.push(a / 2 + 0.5, 2.5 - c / 2); } ix.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    this.quad = { p: new THREE.Float32BufferAttribute(p, 3), n: new THREE.Float32BufferAttribute(nn, 3), uv: new THREE.Float32BufferAttribute(uv, 2), ix };
    const NIZ = '(' + (this.types.map((t, i) => t.nizky ? 'int(ib.x+0.5)==' + i : '').filter(Boolean).join('||') || 'false') + ')', LIS = this.types.map((t, i) => t.list || t.tex === 'mak' ? 'dr==' + i + '.0' : '').filter(Boolean).join('||'), m = this.impM = new THREE.MeshLambertMaterial({ map: rt.texture, alphaTest: 0.3, side: THREE.DoubleSide, alphaToCoverage: this.a2c }), WH = this.types.map((t) => `vec2(${t.W.toFixed(2)},${t.H.toFixed(2)})`).join(',');
    const preklad = (dial) => (s) => {
      Object.assign(s.uniforms, this.u, POC);
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\n${MEADOW}${SNEH}\nattribute vec4 ia; attribute vec4 ib; uniform float uNr,uKr,uKb,uFr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; varying float vZh; const vec2 WH[${n}]=vec2[${n}](${WH});`)
        .replace('#include <uv_vertex>', `#include <uv_vertex>\nbool niz=${NIZ}, zhora=niz&&abs(position.x)>0.1; vMapUv=vec2((ib.x+0.0326+uv.x*0.9348)/${n}.0,niz?(zhora?${NZ}+uv.y*${NV}:uv.y*${NB})*0.72727:uv.y>1.5?(526.0+(uv.y-2.0)*172.0)/704.0:uv.y*0.72727); vT=ib.z;`)
        .replace('#include <beginnormal_vertex>', 'float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr); if(niz) objectNormal=normalize(vec3(objectNormal.x*0.35,1.0,objectNormal.z*0.35));')
        .replace('#include <begin_vertex>', 'vZh=0.0; float dr=floor(ib.x+0.5); vLi=(' + LIS + ')?1.0:0.0; vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,(uv.y>1.5?mix(0.42,0.66,vLi):position.y)*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(niz){ vec2 sl=(vec2(floor(ib.w/64.0),mod(ib.w,64.0))-32.0)/24.0; if(zhora){ vec2 q=vec2(position.x,0.5-position.y)*wh.x; transformed=vec3(q.x*cr-q.y*sr,wh.y*0.72,q.x*sr+q.y*cr); } else { vec2 q=(uAt.xz-wb.xz)/max(nd,0.1); transformed=vec3(-q.y*position.z*wh.x,position.y*wh.y,q.x*position.z*wh.x); } transformed.y+=dot(sl,transformed.xz); } ' + (dial ? 'vFd=1.0; float kn=fract(ib.y*7.13); float hr=uFr*(0.91+0.09*(sin(wb.x*0.0037+sin(wb.z*0.0021)*1.9)*0.6+sin(wb.z*0.0053+wb.x*0.0016)*0.4)); transformed*=clamp((nd-uKr+uKb-kn*uKb*0.77)/(uKb*0.23),0.0,1.0)*clamp((hr-nd-kn*kn*hr*0.16)/(hr*0.05),0.0,1.0); /* koniec stromov nie je kruh: hranica sa vlní podľa miesta, pred ňou les redne a posledné stromy sa zmenšujú */' : 'if(nd<uNr-40.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-40.0,uNr-16.0,nd):1.0; { float kn=fract(ib.y*7.13), hr=uFr*(0.91+0.09*(sin(wb.x*0.0037+sin(wb.z*0.0021)*1.9)*0.6+sin(wb.z*0.0053+wb.x*0.0016)*0.4)); transformed*=clamp((uKr-nd-kn*uKb*0.77)/(uKb*0.23),0.0,1.0)*clamp((hr-nd-kn*kn*hr*0.16)/(hr*0.05),0.0,1.0); }') + ' if(niz) { if(uv.y>1.5) transformed*=0.0; } /* nízka kosodrevina má vlastný pohľad zhora */ else { /* z boku sa kreslia dve zvislé karty, zhora pribudne vodorovná koruna a zvislé sa stratia, inak by bolo vidno kríže */ vec3 kv=cameraPosition-wb; float ev=abs(kv.y)/max(length(kv),0.01), kk=uv.y>1.5?smoothstep(0.34,0.56,ev):1.0-smoothstep(0.72,0.92,ev); vT*=uv.y>1.5?mix(0.62,0.78,vLi) /* koruna zhora nesmie byť svetlejšia než stromy z boku okolo, inak je pod lietadlom vidno svetlý kruh */:1.0+mix(0.15,0.4,vLi)*smoothstep(0.34,0.72,ev); vZh=smoothstep(0.45,0.85,ev); /* zhora má sneh na korunách tieň ako na skutočných stromoch pod kamerou */ /* vrch korún je osvetlený viac než boky */ if(kk<=0.01) transformed*=0.0; vFd*=kk; } transformed+=ia.xyz; { vSk=sneh(wb,1.0)*((' + LIS + ')?0.5:0.85)*(zhora?0.9:0.5+0.5*position.y); }');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vT; varying float vSk; varying float vFd; varying float vLi; varying float vZh; ' + PREL).replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n#ifndef ALPHA_TO_COVERAGE\nif(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;\n#endif\n').replace('#include <map_fragment>', '/* strom malý pár bodov: jemnejší obrázok, inak pri pohybe bliká; hustota sa vyrovná, aby les neredol */ float qd=smoothstep(0.03,0.16,fwidth(vMapUv.y)*1.375); vec4 tC=texture2D(map,vMapUv,3.0*qd); diffuseColor=vec4(max((tC.rgb-vec3(0.0252,0.0452,0.0091)*(1.0-tC.a))/max(tC.a,0.08),0.0),min(1.0,texture2D(map,vMapUv,2.0*qd).a*(1.0+0.7*qd))); diffuseColor.g=max(diffuseColor.g,0.86*min(diffuseColor.r,diffuseColor.b)); /* pri malom krytí (holé vetvy v diaľke) nesmie vyjsť fialová */ float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88)*mix(vec3(1.0),vec3(0.62,0.74,0.92),vZh),vSk*(0.75+0.25*smoothstep(0.02,0.12,lm))); diffuseColor.a*=1.0-0.62*vZh*vLi*smoothstep(0.04,0.22,vSk); /* listnáč je v zime holý: zhora cez neho vidno sneh na zemi, ako pri skutočných stromoch pod kamerou */').replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <alphatest_fragment>', KRYTIE('min(1.0,2.0*vFd)*min(1.0,diffuseColor.a*1.15)'));
    }; m.onBeforeCompile = preklad(false); m.customProgramCacheKey = () => 'imp'; this.farM = m.clone(); this.farM.onBeforeCompile = preklad(true); this.farM.customProgramCacheKey = () => 'far';
  }

  /** stromy, ktoré zakrývajú rušeň; už skrytý strom sa vráti, až keď je bezpečne mimo */
  between(cam, land, e) {
    const out = new Set(), C = 200, dx = e[0] - cam.x, dy = e[1] - cam.y, dz = e[2] - cam.z, ll = dx * dx + dz * dz || 1e-9, m = 8;
    for (let a = Math.floor((Math.min(cam.x, e[0]) - m) / C); a <= Math.floor((Math.max(cam.x, e[0]) + m) / C); a++) for (let b = Math.floor((Math.min(cam.z, e[2]) - m) / C); b <= Math.floor((Math.max(cam.z, e[2]) + m) / C); b++) { const c = land.ch.get(a + ',' + b); if (!c || !c.trees) continue; for (const t of c.trees) {
      const T = this.types[t[3]], r = T.W * t[4] * 0.5 + (this.skr.has(t) ? 2.5 : 1); let k = ((t[0] - cam.x) * dx + (t[2] - cam.z) * dz) / ll; k = k < 0 ? 0 : k > 1 ? 1 : k; if (Math.hypot(cam.x + dx * k - t[0], cam.z + dz * k - t[2]) < r && cam.y + dy * k < t[1] + T.H * t[4] + (this.skr.has(t) ? 1.5 : 0.5)) out.add(t);
    } }
    return out;
  }

  cas() { return performance.now(); }
  /** skrytie jedného stromu v už zloženom zozname */
  zosvetli(t, v) {
    const T = this.types[t[3]]; for (const o of [T.leafM, T.leafD]) { const L = o.userData.L, a = o.instanceColor, i = L ? L.indexOf(t) - o.userData.od : -1; if (!a || i < 0 || i >= o.count) continue; a.array[i * 3 + 1] = v; a.addUpdateRange(i * 3 + 1, 1); a.needsUpdate = true; }
  }

  impostors(T, ox, oz, far) {
    const a = new Float32Array(T.length * 4), b = new Float32Array(T.length * 4), s = new THREE.Sphere(); let y0 = 1e9, y1 = -1e9;
    for (let i = 0, j = 0, k = 0; i < T.length; i++) { const t = T[i], y = t[1]; a[j++] = t[0] - ox; a[j++] = y; a[j++] = t[2] - oz; a[j++] = t[4]; b[k++] = t[3]; b[k++] = t[5]; b[k++] = t[6]; b[k++] = t.sk ? Math.round(Math.max(-1.3, Math.min(1.29, t.sk[0])) * 24 + 32) * 64 + Math.round(Math.max(-1.3, Math.min(1.29, t.sk[1])) * 24 + 32) : 2080; if (y < y0) y0 = y; if (y + 20 > y1) y1 = y + 20; }
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', this.quad.p); g.setAttribute('normal', this.quad.n); g.setAttribute('uv', this.quad.uv); g.setIndex(this.quad.ix); g.setAttribute('ia', new THREE.InstancedBufferAttribute(a, 4)); g.setAttribute('ib', new THREE.InstancedBufferAttribute(b, 4)); g.instanceCount = T.length;
    s.center.set(100, (y0 + y1) / 2, 100); s.radius = 150 + (y1 - y0) / 2; g.boundingSphere = s; if (far) { s.radius = 9000; s.center.set(0, 0, 0); } return new THREE.Mesh(g, far ? this.farM : this.impM);
  }

  /** skutočné stromy blízko kamery, ostatné sú obrázky */
  /** eye = [x, y, z] rušňa: stromy medzi kamerou a rušňom sa nekreslia; null = bez skrývania */
  update(cam, land, eye) {
    if (this.dokresli && !--this.dokresli) this.kresliAtlas();
    const hid = eye ? this.between(cam, land, eye) : null, T1 = this.cas(), dt = Math.min(100, T1 - this.casT) / SKRYT; this.casT = T1;
    if (hid) for (const t of hid) if (!this.skr.has(t)) this.skr.set(t, 0);
    for (const [t, v] of this.skr) { const c = hid && hid.has(t) ? 1 : 0; if (v === c && c) continue; const n = c ? Math.min(1, v + dt) : Math.max(0, v - dt); if (n || c) this.skr.set(t, n); else this.skr.delete(t); if (n !== v) this.zosvetli(t, n); }
    /* od this.vyska metrov nad zemou (lietanie) sa kreslia všade len stromy z obrázkov, aj pod hráčom: z takej diaľky rozdiel nevidno, ale hranicu kruhu skutočných stromov áno */
    let nr = this.nearR; if (this.vyska) { const q = land.at && land.at(cam.x, cam.z), v = q ? cam.y - q[0] : 0; /* zapne sa nad hranicou, vypne až 40 m pod ňou, aby pri kolísaní okolo nej neblikalo */ if (v > this.vyska) this.lenObr = 1; else if (v < this.vyska - 40) this.lenObr = 0; this.obrK = Math.max(0, Math.min(1, (this.obrK || 0) + (this.lenObr ? 1 : -1) * dt * SKRYT / 1200)); nr *= 1 - this.obrK; if (nr < 56) nr = 0; }
    this.u.uAt.value.set(cam.x, 0, cam.z); this.u.uNr.value = nr; if (this.last && Math.abs(this.last.r - nr) < 5 && Math.hypot(cam.x - this.last.x, cam.z - this.last.z) < 8) return; this.last = { x: cam.x, z: cam.z, r: nr };
    const R = Math.max(0, nr - 8), C = 200, Z = this.types.map(() => []), ox = Math.floor(cam.x / C) * C, oz = Math.floor(cam.z / C) * C;
    for (let a = Math.floor((cam.x - R) / C); a <= Math.floor((cam.x + R) / C); a++) for (let b = Math.floor((cam.z - R) / C); b <= Math.floor((cam.z + R) / C); b++) { const c = land.ch.get(a + ',' + b); if (!c || !c.trees) continue; for (const t of c.trees) { const dx = t[0] - cam.x, dz = t[2] - cam.z, d = dx * dx + dz * dz; if (d < R * R) { t.vz = d; Z[t[3]].push(t); } } }
    // polohy sa zapisujú priamo do zásobníka: kmeň a koruna majú rovnaké, počítajú sa raz
    const posli = (o, k, L, od, n) => { const v = o.userData.v = k.userData.v = new Array(n), P = o.instanceMatrix.array, F = (o.instanceColor || (o.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(this.CAP * 3).fill(1), 3))).array; k.instanceColor = o.instanceColor; o.userData.L = L; o.userData.od = od;
      for (let i = 0, j = 0; i < n; i++, j += 16) { const t = L[od + i], s = t[4], c = Math.cos(t[5]) * s, q = Math.sin(t[5]) * s, f = t[6]; v[i] = Math.sqrt(t.vz); P[j] = c; P[j + 1] = 0; P[j + 2] = -q; P[j + 3] = 0; P[j + 4] = 0; P[j + 5] = s; P[j + 6] = 0; P[j + 7] = 0; P[j + 8] = q; P[j + 9] = 0; P[j + 10] = c; P[j + 11] = 0; P[j + 12] = t[0] - ox; P[j + 13] = t[1]; P[j + 14] = t[2] - oz; P[j + 15] = 1; if (t.sk) { P[j + 1] = t.sk[0] * c - t.sk[1] * q; P[j + 9] = t.sk[0] * q + t.sk[1] * c; } F[i * 3] = f; F[i * 3 + 1] = this.skr.get(t) || 0; }
      k.instanceMatrix.array.set(n < this.CAP ? P.subarray(0, n * 16) : P); for (const e of [o, k]) { e.count = n; e.visible = n > 0; e.position.set(ox, 0, oz); for (const [a, w] of [[e.instanceMatrix, 16], [e.instanceColor, 3]]) if (a && n) { a.clearUpdateRanges(); if (e.userData.cele) a.addUpdateRange(0, n * w); a.needsUpdate = true; } if (n) e.userData.cele = 1; } }; // na kartu ide len obsadená časť zásobníka
    const poVzd = (L, d) => { d *= d; let k = 0; while (k < L.length && L[k].vz < d) k++; return k; };
    this.types.forEach((T, i) => { const L = Z[i].sort((a, b) => a.vz - b.vz), od = poVzd(L, ZJED - PZ - OKRAJ), k = poVzd(L, ZJED + PZ + OKRAJ); posli(T.leafM, T.trunkM, L, 0, Math.min(k, this.CAP)); posli(T.leafD, T.trunkD, L, od, Math.min(L.length - od, this.CAP)); T.leafM.userData.tien = T.trunkM.userData.tien = od; }); // v pásme oboch modelov vrhá tieň len riedky
  }
}
