// Spoločné materiály vnútra vozňov a motorových vlakov: priestor pre cestujúcich svieti aj v noci, hlavy ľudí sa pomaly otáčajú.
import * as THREE from 'three';
import { MALBA, ZAHYBY } from '../../dav-tvar.js';
import { POC } from '../../rocne.js';

export const U = { uLit: { value: 0.2 }, uCas: { value: 0 }, uSpi: { value: 0 } };
export const LM = new THREE.MeshLambertMaterial({ vertexColors: true });
LM.onBeforeCompile = (s) => { Object.assign(s.uniforms, U); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uLit;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.93,0.8) * uLit;'); };
LM.customProgramCacheKey = () => 'vagon';
/** ľudia: hlavy sa pomaly otáčajú, spiaci majú zatvorené oči, kto je alebo pije, dvihne ruku k ústam (jd = posun bodu, w = 1 pre celého človeka).
 *  Tvár, vlasy a látky kreslia pravidlá z dav-tvar.js: vl = miesto na nehybnom tele, vk = časť, povrch, číslo, pohlavie, vv a vd = farba vlasov a nohavíc. Sieť bez týchto údajov (staršie postavy) ostáva jednofarebná. */
let STUPEN = 2; const ludia = (vnutri) => { const M = new THREE.MeshLambertMaterial({ vertexColors: true }); M.userData.ludia = 1; M.defines = { LATKA: 1 }; M.customProgramCacheKey = () => (vnutri ? 'ludia-v' : 'ludia-o') + STUPEN; M.onBeforeCompile = (s) => {
  if (vnutri) LM.onBeforeCompile(s); else Object.assign(s.uniforms, U); s.uniforms.uMt = POC.uMt;
  s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec4 pa,vl,vk,vv,vd,jd; uniform float uCas,uSpi; varying vec3 vL,vV,vD; varying vec4 vK; varying float vR,vSp;
float spi(){return pa.w>0.5&&fract(pa.w*0.731)<uSpi?0.36+0.05*sin(uCas*0.5+pa.w):0.0;}
float dvih(){ if(jd.w<0.5) return 0.0; float h=vk.z/255.0, p=fract(uCas*(0.055+0.03*fract(h*7.3))+h*13.0); return smoothstep(0.0,0.07,p)*(1.0-smoothstep(0.17,0.25,p)); }
mat2 otoc(){if(spi()>0.0)return mat2(1.0);float f=sin(uCas*0.23+pa.w*1.7)+sin(uCas*0.11+pa.w*3.1);float a=pa.w<0.5?0.0:0.42*smoothstep(0.35,1.1,abs(f))*sign(f)*(1.0-dvih());return mat2(cos(a),-sin(a),sin(a),cos(a));}`)
    .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal.xz=otoc()*objectNormal.xz;')
    .replace('#include <begin_vertex>', `#include <begin_vertex>
vL=vl.xyz*2.00006; vR=vl.w*8.0002; vK=vec4(vk.xy,vk.z/255.0,vk.w); vV=vv.xyz*vv.xyz; vD=vd.xyz*vd.xyz; vSp=spi()+(vk.x>8.5?step(pa.w,-0.5):0.0); if(jd.w>0.5) transformed+=jd.xyz*dvih();
transformed.xz=pa.xz+otoc()*(transformed.xz-pa.xz); { float sa=spi(); if(sa>0.0){ vec2 sq=transformed.yz-pa.yz; sa*=fract(pa.w*3.7)<0.5?1.0:-0.55; transformed.yz=pa.yz+vec2(sq.x*cos(sa)-sq.y*sin(sa),sq.x*sin(sa)+sq.y*cos(sa)); } }`);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uMt; varying vec3 vL,vV,vD; varying vec4 vK; varying float vR,vSp; float S1(float a,float b,float x){ float t=clamp((x-a)/(b-a),0.0,1.0); return t*t*(3.0-2.0*t); }')
    .replace('#include <color_fragment>', '#include <color_fragment>\n' + MALBA.replace('float zm=', 'float zm=vSp>0.01?0.07:'));
  if (STUPEN > 1) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + ZAHYBY);
  if (STUPEN > 2) s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '{ float c=floor(vK.y+0.5), r=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),3.0); if(vK.x>2.5&&c==0.0) outgoingLight+=diffuseColor.rgb*vec3(0.16,0.05,0.03)*(0.35+r)*dot(outgoingLight,vec3(0.6)); else if(c>0.5&&c!=4.0&&c!=7.0) outgoingLight*=1.0+0.3*r; }\n#include <opaque_fragment>');
}; return M; };
/** HM = vo vozni (v noci na ľudí svieti stropné svetlo), HV = vonku */
export const HM = ludia(true), HV = ludia(false);
/** ako podrobne sa kreslia cestujúci: 1 mobil a nízka (tvár), 2 PC (aj látky), 3 Ultra (aj pokožka, vo vozni s hráčom jemnejšie telo) */
export const stupenLudi = (n) => { if (n === STUPEN) return; STUPEN = n; for (const M of [HM, HV]) { M.defines = n > 1 ? { LATKA: 1 } : {}; M.needsUpdate = true; } };
export const ultra = () => STUPEN > 2;
