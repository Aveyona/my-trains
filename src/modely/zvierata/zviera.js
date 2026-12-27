// Zviera ako jedno hromadné kreslenie: kosti (nohy, krk, hlava, chvost) ohýba a srsť farbí grafická karta. Predok smeruje k -z, y = 0 je zem.
import * as THREE from 'three';
import { POC } from '../../rocne.js';
import { SIETE } from './siete.js';

const bajty = (s) => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
/** pohyb: hod = ako hlboko skláňa krk a ako drží hlavu pri pasení, natiahnutie krku, dĺžka kroku */
export const DRUHY = {
  krava: { nazov: 'Krava', pas: [1.12, -0.28, 1.2, 0.06], krok: 0.36, plemena: ['slovenská strakatá', 'čiernostrakatá', 'hnedá'] },
  srnka: { nazov: 'Srnka', pas: [1.74, -0.7, 1.4, 0.05], krok: 0.42, plemena: ['srna', 'srnec'] },
};

/** hromadná sieť pre najviac n kusov; lod 0 podrobná, 2 do diaľky */
export function siet(druh, lod, n) {
  const [p, no, a, b, ix] = SIETE[druh].L[lod].map(bajty), P = new Int16Array(p), N = new Int8Array(no), m = P.length / 3, pos = new Float32Array(m * 3), nor = new Float32Array(m * 3); for (let i = 0; i < m; i++) for (let k = 0; k < 3; k++) { pos[3 * i + k] = P[3 * i + k] / 1e4; nor[3 * i + k] = N[4 * i + k] / 127; }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('za', new THREE.BufferAttribute(new Uint8Array(a), 4)); g.setAttribute('zb', new THREE.BufferAttribute(new Uint8Array(b), 4, true)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(ix), 1));
  for (const k of ['im', 'iw', 'ic']) g.setAttribute(k, new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('sk', new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2).setUsage(THREE.DynamicDrawUsage)); g.instanceCount = 0; return g;
}

const f2 = (v) => v.toFixed(4), v2 = (a, i) => `vec2(${f2(a[i])},${f2(a[i + 1])})`;
/** im = poloha a natočenie, iw = fáza kroku, chôdza, beh, pasenie; ic = náhoda, plemeno, otočenie hlavy, veľkosť; sk = sklon svahu dopredu a doprava */
const hlava = (d) => { const { K } = SIETE[d], q = DRUHY[d]; return `attribute vec4 za,zb,im,iw,ic; attribute vec2 sk; varying vec3 vP; varying vec4 vZ; flat varying float vM; float zU=0.0;
void ohni(inout vec2 p,vec2 s,float a){ p-=s; float c=cos(a),n=sin(a); p=vec2(p.x*c+p.y*n,p.y*c-p.x*n)+s; zU+=a; }
vec3 zTelo(vec3 r){ vec2 p=vec2(r.y,-r.z); float x=r.x, n=za.x, U=za.y/255.0, L=za.z/255.0, zad=step(1.5,n), w=iw.y, b=iw.z;
  float o=mix(n<0.5?0.25:n<1.5?0.75:n<2.5?0.0:0.5, n<0.5?0.5:n<1.5?0.62:n<2.5?0.0:0.1, step(0.5,b)), f=iw.x+o*6.2832, s=sin(f), c=max(0.0,cos(f));
  if(U>0.0){ vec2 kol=zad>0.5?${v2(K.Z, 2)}:${v2(K.P, 2)}, bed=zad>0.5?${v2(K.Z, 0)}:${v2(K.P, 0)}; ohni(p,kol,L*c*(w*0.75+b*1.35)*(zad>0.5?0.8:-1.0)); ohni(p,bed,U*(s*(w*${f2(q.krok)}+b*0.72)+b*(zad>0.5?0.1:0.12))); }
  float N=zb.x*zb.x*(3.0-2.0*zb.x), H=zb.y, g=iw.w, kyv=(w*0.05+b*0.06)*sin(iw.x*2.0); if(N>0.0){ ohni(p,${v2(K.H, 0)},-H*(g*${f2(q.pas[1])}+sin(iw.x*0.0+ic.x*40.0)*0.05)); vec2 k=${v2(K.K, 0)}; p=k+(p-k)*(1.0+N*g*${f2(q.pas[2] - 1)}); ohni(p,k,-N*(g*${f2(q.pas[0])}+kyv+b*0.18)); p.x-=N*g*${f2(q.pas[3])}; float t=ic.z*N*(1.0-g*0.7),ct=cos(t),st=sin(t),d=p.y-k.y; p.y=k.y+d*ct+x*st; x=x*ct-d*st; }
  float ch=zb.z>0.5?(zb.z*255.0-128.0)/127.0:0.0; if(ch>0.0){ float d=max(0.0,${f2(K.C[0])}-p.x); x+=ch*d*0.30*sin(uCas*1.9+ic.x*60.0)*(0.4+0.6*step(0.2,sin(uCas*0.31+ic.x*90.0))); p.y-=ch*d*b*0.6; }
  p.x+=b*0.07*sin(iw.x+0.6)*${f2(K.P[0])}+abs(sin(iw.x*2.0))*0.008*w; { float a=b*0.09*sin(iw.x+2.2); p.x+=(p.y)*a; }
  return vec3(x,p.x+p.y*sk.x+x*sk.y,-p.y)*ic.w; }
vec3 zOtoc(vec3 p){ float c=cos(im.w),s=sin(im.w); return vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c); }
vec3 zNor(vec3 n){ float c=cos(zU),s=sin(zU); vec2 q=vec2(n.y,-n.z); q=vec2(q.x*c+q.y*s,q.y*c-q.x*s); return zOtoc(vec3(n.x,q.x,-q.y)); }
`; };
const SUM = `float zh(vec3 p){ p=fract(p*vec3(0.1031,0.1030,0.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
float zn(vec3 p){ vec3 i=floor(p),f=p-i; f*=f*(3.0-2.0*f); return mix(mix(mix(zh(i),zh(i+vec3(1,0,0)),f.x),mix(zh(i+vec3(0,1,0)),zh(i+vec3(1,1,0)),f.x),f.y),mix(mix(zh(i+vec3(0,0,1)),zh(i+vec3(1,0,1)),f.x),mix(zh(i+vec3(0,1,1)),zh(i+vec3(1,1,1)),f.x),f.y),f.z); }
float zf(vec3 p){ return zn(p)*0.62+zn(p*2.1+7.0)*0.27+zn(p*4.7+3.0)*0.11; }
`;
/** farba srsti v bode tela: x od osi, y hore, f dopredu; h = náhoda kusu, b = plemeno */
const SRST = {
  krava: `vec3 zSrst(vec3 p,float m,float h,float b){ float f=-p.z,ax=abs(p.x),r=zn(p*34.0)*0.05; vec3 q=p*vec3(1.9,1.7,1.5)+h*91.0; float n=zf(q)+r, bi=smoothstep(0.50,0.53,n+(b<0.5?0.03:0.0));
  vec3 biela=vec3(0.55,0.51,0.435)*(0.9+0.1*zn(p*9.0)), tm=b<0.5?mix(vec3(0.205,0.075,0.030),vec3(0.275,0.115,0.047),zn(p*3.0+h*20.0)):vec3(0.012,0.011,0.012); if(b>1.5){ tm=mix(vec3(0.135,0.080,0.045),vec3(0.27,0.185,0.115),clamp(0.55-(p.y-0.75)*0.9+zn(p*3.0)*0.35,0.0,1.0)); bi=0.0; tm=mix(tm,vec3(0.05,0.03,0.02),smoothstep(1.0,1.3,f)*0.55); biela=vec3(0.40,0.31,0.21); }
  if(b<1.5){ bi=max(bi,smoothstep(0.50,0.40,p.y+r)); bi=max(bi,smoothstep(0.72,0.62,p.y+r*2.0)*smoothstep(0.25,0.0,ax)); float tv=b<0.5?1.0-smoothstep(0.0,0.05,length(vec2(f-1.24,p.y-1.35)*vec2(1.0,1.2))-0.02-0.05*h):smoothstep(0.075,0.055,ax*(1.3-0.5*h)); bi=mix(bi,b<0.5?1.0-tv*step(0.4,h):tv,smoothstep(1.08,1.14,f+r)); if(b<0.5&&ax>0.12&&f>1.0&&p.y>1.33) bi=0.0; }
  else bi=smoothstep(0.045,0.0,abs(f-1.44))*0.9; vec3 c=mix(tm,biela,bi);
  if(m>6.5) c=b<1.5?biela*0.8:tm*0.4; else if(m>4.5) c=vec3(0.52,0.26,0.20); else if(m>3.5) c=mix(vec3(0.42,0.36,0.26),vec3(0.07,0.06,0.05),smoothstep(1.52,1.58,p.y)); else if(m>2.5) c=vec3(0.006); else if(m>1.5) c=b<0.5?vec3(0.40,0.20,0.155):vec3(0.03,0.027,0.028); else if(m>0.5) c=vec3(0.045,0.036,0.028); return c; }`,
  srnka: `vec3 zSrst(vec3 p,float m,float h,float b){ float f=-p.z,ax=abs(p.x),r=zn(p*60.0)*0.03,z=uRok.x; vec3 leto=mix(vec3(0.185,0.080,0.034),vec3(0.245,0.120,0.055),zn(p*7.0+h*30.0)), zima=mix(vec3(0.105,0.080,0.058),vec3(0.155,0.120,0.088),zn(p*7.0+h*30.0)), c=mix(leto,zima,max(z,uRok.y*0.5));
  c=mix(c,c*0.72,smoothstep(0.60,0.72,p.y)*step(f,0.35)); c=mix(c,mix(vec3(0.42,0.33,0.23),vec3(0.27,0.23,0.18),z),smoothstep(0.475,0.42,p.y+r)*smoothstep(0.075,0.045,ax)*step(abs(f),0.36)*smoothstep(0.34,0.38,p.y)); c=mix(c,c*0.85+vec3(0.03,0.025,0.02),smoothstep(0.34,0.24,p.y));
  float zr=1.0-smoothstep(0.066,0.080,length(vec2(ax,(p.y-0.605)*0.78))+r*0.4); c=mix(c,mix(vec3(0.62,0.53,0.40),vec3(0.80,0.78,0.73),z),zr*smoothstep(-0.405,-0.44,f+r*0.3));
  if(f>0.39&&p.y>0.82){ c=mix(c,vec3(0.13,0.095,0.07),smoothstep(0.55,0.60,f)*0.7); c=mix(c,vec3(0.62,0.56,0.48),smoothstep(0.875,0.858,p.y)*smoothstep(0.49,0.58,f)); c=mix(c,vec3(0.45,0.36,0.27),(1.0-smoothstep(0.018,0.03,length(vec2(f-0.496,p.y-0.935))))*0.35); }
  if(m>5.5&&m<6.5) c=mix(c,vec3(0.50,0.42,0.34),smoothstep(0.408,0.420,f)*step(0.045,ax)); else if(m>3.5&&m<4.5) c=mix(vec3(0.11,0.075,0.045),vec3(0.36,0.29,0.20),smoothstep(1.05,1.17,p.y)); else if(m>2.5&&m<3.5) c=vec3(0.005); else if(m>1.5&&m<2.5) c=vec3(0.008); else if(m>0.5&&m<1.5) c=vec3(0.02,0.016,0.013); return c; }`,
};
const VLAS = { krava: 'vec3(230.0,70.0,60.0)', srnka: 'vec3(420.0,140.0,120.0)' };
export const CAS = { value: 0 };

/** materiál a materiál pre tieň */
export function koza(druh) {
  const H = 'uniform float uCas;\n' + hlava(druh), roh = druh === 'srnka' ? ' if(za.w>3.5&&za.w<4.5&&ic.y<0.5) q=vec3(0.0,0.94,-0.45);' : '', T = `vec3 q=position;${roh} vec3 transformed=zOtoc(zTelo(q))+im.xyz;`;
  const m = new THREE.MeshLambertMaterial(); m.customProgramCacheKey = () => 'zviera-' + druh; m.onBeforeCompile = (s) => {
    s.uniforms.uCas = CAS; s.uniforms.uRok = POC.uRok;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + H).replace('#include <beginnormal_vertex>', T + ' vec3 objectNormal=zNor(normal); vP=position; vZ=vec4(0.0,zb.w,ic.x,ic.y); vM=za.w;').replace('#include <begin_vertex>', '');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vP; varying vec4 vZ; flat varying float vM; uniform vec3 uRok;\n' + SUM + SRST[druh]).replace('#include <color_fragment>', `{ float mt=${druh === 'srnka' ? 'vM>3.5&&vM<4.5&&vZ.w<0.5?0.0:' : ''}vM; vec3 c=zSrst(vP,mt,vZ.z,vZ.w); vec3 v=vP*${VLAS[druh]}; float hu=max(length(dFdx(v)),length(dFdy(v))), vl=(zn(v)-0.5)*(1.0-smoothstep(0.35,1.1,hu)); if(mt<0.5||mt>5.5) c*=1.0+vl*0.6; c*=0.92+0.16*zn(vP*5.0+vZ.z*17.0); diffuseColor.rgb=c*mix(0.30,1.0,vZ.y); }`)
      .replace('#include <opaque_fragment>', 'if(vM>2.5&&vM<3.5){ vec3 h=normalize(vViewPosition)+vec3(0.15,0.6,0.0); outgoingLight+=vec3(0.5)*pow(max(dot(normalize(vNormal),normalize(h)),0.0),60.0); }\n#include <opaque_fragment>');
  };
  const d = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); d.customProgramCacheKey = () => 'zviera-tien-' + druh; d.onBeforeCompile = (s) => { s.uniforms.uCas = CAS; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + H).replace('#include <begin_vertex>', T); };
  return [m, d];
}

/** ukážka do administrácie: stojaci kus od každého plemena vedľa seba */
export function ukazka(druh) {
  const n = DRUHY[druh].plemena.length, g = siet(druh, 0, n), [m] = koza(druh), G = new THREE.Group(), s = druh === 'krava' ? 1.5 : 0.75; g.instanceCount = n;
  for (let i = 0; i < n; i++) { g.attributes.im.setXYZW(i, (i - (n - 1) / 2) * s, 0, 0, 0); g.attributes.iw.setXYZW(i, 0.6 + i, 0.25, 0, i === n - 1 && n > 2 ? 0.95 : 0); g.attributes.ic.setXYZW(i, [0.31, 0.72, 0.5][i], i, (i - 1) * 0.35, 1); }
  g.computeBoundingBox(); g.boundingBox.min.x -= (n - 1) / 2 * s; g.boundingBox.max.x += (n - 1) / 2 * s; const o = new THREE.Mesh(g, m); o.frustumCulled = false; G.add(o); return G;
}
