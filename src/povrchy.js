// Spoločné povrchy vozidiel zblízka (kabíny, vnútro vozňov): lak, plast, kov, guma, látka, laminát, podlaha, papier, koženka.
// Sieť nesie v bodoch farbu a vlastnosť aPov = [drsnosť, kovovosť, druh] (tabuľka POV), materiál si ich prečíta v shaderi:
// jemné zrno, fľaky, ryhy, väzba látky a prach na vodorovných plochách. Kreslenia nepribudnú, obrázok šumu je jeden (256 bodov).
// Použitie: const m = povrch(new THREE.MeshStandardMaterial({ vertexColors: true })); sieť postaviť cez Sklad zo src/modely/diely.js.
// Materiál bez aPov (userData.pov nie je nastavené) dostane len zrno a fľaky podľa farby.
import * as THREE from 'three';

export const POV = { lak: [0.42, 0, 1], plast: [0.55, 0, 2], matny: [0.7, 0, 2], kov: [0.34, 1, 3], chrom: [0.1, 1, 3], liatina: [0.55, 0.6, 3], guma: [0.92, 0, 4], latka: [1, 0, 5], doska: [0.38, 0, 6], podlaha: [0.8, 0, 7], papier: [0.95, 0, 8], koza: [0.6, 0, 9] };
let SUM = null;
/** opakovateľný šum 256 bodov: R jemné zrno, G veľké fľaky, B ryhy */
function sum() {
  if (SUM) return SUM; const n = 256, d = new Uint8Array(n * n * 4); let s = 12345; const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const mriezka = (k, kx = k) => { const g = new Float32Array(k * kx); for (let i = 0; i < g.length; i++) g[i] = rnd(); return (x, y) => { const fx = x * kx, fy = y * k, x0 = Math.floor(fx), y0 = Math.floor(fy), a = fx - x0, b = fy - y0, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b), G = (i, j) => g[((j % k) + k) % k * kx + (((i % kx) + kx) % kx)]; return (G(x0, y0) * (1 - u) + G(x0 + 1, y0) * u) * (1 - v) + (G(x0, y0 + 1) * (1 - u) + G(x0 + 1, y0 + 1) * u) * v; }; };
  const z1 = mriezka(64), z2 = mriezka(128), f1 = mriezka(4), f2 = mriezka(9), f3 = mriezka(23), r1 = mriezka(96, 3), r2 = mriezka(40, 2);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n, v = y / n, i = (y * n + x) * 4; d[i] = 255 * (z1(u, v) * 0.55 + z2(u, v) * 0.45); d[i + 1] = 255 * (f1(u, v) * 0.5 + f2(u, v) * 0.32 + f3(u, v) * 0.18); d[i + 2] = 255 * (r1(u, v) * 0.6 + r2(u, v) * 0.4); d[i + 3] = 255; }
  SUM = new THREE.DataTexture(d, n, n); SUM.wrapS = SUM.wrapT = THREE.RepeatWrapping; SUM.magFilter = THREE.LinearFilter; SUM.minFilter = THREE.LinearMipmapLinearFilter; SUM.generateMipmaps = true; SUM.anisotropy = 4; SUM.needsUpdate = true; return SUM;
}
const VRCH = '\nvarying vec3 vKab, vKn, vKx, vKy, vKz;\n#ifdef KAB_POV\nattribute vec3 aPov; varying vec3 vPov;\n#endif\nvoid main() {', POZ = '#include <project_vertex>\nvKab=transformed; vKn=objectNormal; vKx=normalize(normalMatrix*vec3(1.0,0.0,0.0)); vKy=normalize(normalMatrix*vec3(0.0,1.0,0.0)); vKz=normalize(normalMatrix*vec3(0.0,0.0,1.0));\n#ifdef KAB_POV\nvPov=aPov;\n#endif';
const FRAG = `
{ vec3 kN=inverseTransformDirection(normal,viewMatrix), ka=abs(vKn), kT, kB; vec2 ku; if(ka.y>0.6){ ku=vKab.xz; kT=vKx; kB=vKz; } else if(ka.x>ka.z){ ku=vKab.zy; kT=vKz; kB=vKy; } else { ku=vKab.xy; kT=vKx; kB=vKy; }
  float kk=1.0-smoothstep(2.2,5.5,length(vViewPosition)), kl=dot(diffuseColor.rgb,vec3(0.3,0.6,0.1)), ke=1.0/256.0, kz=19.0, kb=0.55, kt=0.2, kpr=0.16; vec3 kv=texture2D(uKab,ku*0.8).rgb; vec2 kn=vec2(0.0);
  float kr=smoothstep(0.62,0.7,texture2D(uKab,ku*vec2(1.6,9.0)).b)*kk; /* ryhy */
#ifdef KAB_POV
  float kd=vPov.z; roughnessFactor=vPov.x; metalnessFactor=vPov.y;
  if(kd<1.5){ kz=9.0; kb=0.22; kt=0.12; roughnessFactor+=(kv.g-0.5)*0.22*kk; } /* lak: pomarančová kôra */
  else if(kd<2.5){ kz=46.0; kb=0.75; kt=0.1; roughnessFactor+=(kv.b-0.5)*0.2*kk; } /* plast so zrnom */
  else if(kd<3.5){ kz=30.0; kb=0.1; kt=0.08; kpr=0.05; roughnessFactor+=(kr*0.22+(kv.g-0.5)*0.18)*kk; } /* kov */
  else if(kd<4.5){ kz=30.0; kb=0.9; kt=0.16; kpr=0.3; } /* guma */
  else if(kd<5.5){ kz=30.0; kb=0.5; kt=0.14; kpr=0.06; vec2 kf=ku*1100.0; float kw=1.0-smoothstep(0.5,1.6,max(fwidth(kf.x),fwidth(kf.y))); vec2 ks2=sin(kf); diffuseColor.rgb*=1.0+(ks2.x*ks2.y*0.22+sin(kf.x*0.25)*0.05)*kw*kk; kn=vec2(cos(kf.x)*ks2.y,ks2.x*cos(kf.y))*0.5*kw;
    diffuseColor.rgb+=vec3(0.06,0.07,0.09)*pow(1.0-abs(dot(normalize(vViewPosition),normal)),2.0); } /* látka: väzba a svetlejší okraj */
  else if(kd<6.5){ kz=60.0; kb=0.12; kt=0.16; float kx2=texture2D(uKab,ku*vec2(0.7,11.0)).g; diffuseColor.rgb*=0.9+0.2*kx2; roughnessFactor+=(kv.g-0.5)*0.35*kk-kr*0.1; } /* laminát dosky s kresbou */
  else if(kd<7.5){ kz=30.0; kb=0.8; kt=0.09; kpr=0.12; }
  else if(kd<8.5){ kz=40.0; kb=0.3; kt=0.06; kpr=0.02; }
  else { kz=24.0; kb=1.3; kt=0.12; roughnessFactor+=(kv.g-0.5)*0.25*kk; } /* koženka */
#else
  float ktm=1.0-smoothstep(0.03,0.2,kl); kb=0.4+ktm*0.5; kt=0.1; kpr=0.1; roughnessFactor=mix(roughnessFactor,0.34,ktm*0.9)+(kv.g-0.5)*0.3*kk+kr*0.18;
#endif
  vec2 k1=ku*kz; vec3 ks=texture2D(uKab,k1).rgb; float kx=texture2D(uKab,k1+vec2(ke,0.0)).r-ks.r, ky=texture2D(uKab,k1+vec2(0.0,ke)).r-ks.r;
  diffuseColor.rgb*=1.0+((kv.g-0.5)*kt+(ks.r-0.5)*kt*0.4)*kk;
  float kp=smoothstep(0.45,0.9,kN.y)*smoothstep(0.38,0.7,kv.g); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.5,0.47,0.42),kp*kpr*kk); /* prach na vodorovných plochách */
  roughnessFactor=clamp(roughnessFactor+kp*kpr*2.0,0.06,1.0);
  normal=normalize(normal+(kT*(kx*kb+kn.x)+kB*(ky*kb+kn.y))*kk*(gl_FrontFacing?1.0:-1.0)); }
`;

/** pripojí povrchy k materiálu MeshStandardMaterial; pov = sieť má vlastnosť aPov. Vráti ten istý materiál. */
export function povrch(m, pov = true) {
  if (m.userData.kabU) return m; m.userData.kabU = 1; const U = { value: sum() }, f = m.onBeforeCompile, k = m.customProgramCacheKey; if (pov) { m.userData.pov = 1; m.defines = { ...m.defines, KAB_POV: '' }; }
  m.onBeforeCompile = (s, r) => { if (f) f.call(m, s, r); s.uniforms.uKab = U; s.vertexShader = s.vertexShader.replace('void main() {', VRCH).replace('#include <project_vertex>', POZ); s.fragmentShader = s.fragmentShader.replace('void main() {', '\nvarying vec3 vKab, vKn, vKx, vKy, vKz;\nuniform sampler2D uKab;\n#ifdef KAB_POV\nvarying vec3 vPov;\n#endif\nvoid main() {').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + FRAG); };
  m.customProgramCacheKey = () => (k ? k.call(m) : '') + '-kabU' + (pov ? 'p' : ''); m.needsUpdate = true;
  m.userData.bezPovrchu = () => { m.onBeforeCompile = f || (() => {}); if (k) m.customProgramCacheKey = k; else delete m.customProgramCacheKey; if (pov) { const d = { ...m.defines }; delete d.KAB_POV; m.defines = d; } delete m.userData.kabU; delete m.userData.bezPovrchu; m.needsUpdate = true; };
  return m;
}
