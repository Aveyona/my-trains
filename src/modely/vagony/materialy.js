// Spoločné materiály vnútra vozňov a motorových vlakov: priestor pre cestujúcich svieti aj v noci, hlavy ľudí sa pomaly otáčajú.
import * as THREE from 'three';
import { MALBA, ZAHYBY } from '../../dav-tvar.js';
import { POC } from '../../rocne.js';
import { noveModely, priZmeneModelov } from '../../modely-uroven.js';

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

// ── Podrobné vnútro vozňa (PC a PC Ultra) ──────────────────────────────────────────────────────────────────────────────
// LV kreslí sieť vnútra zvnútra: pri zapnutom POVRCH dostanú plochy povrch podľa toho, čím sú: čalúnenie má väzbu látky alebo zrno koženky,
// lem a švy (údaje pl a ph pridáva Makke.oble), podlaha vyšľapanú uličku, steny umakart so špinou pri podlahe, strop škáry panelov, drevo roky
// a kov kefovanie s odleskom stropných svetiel. LVD kreslí doplnky (rámy lámp, lišty, štítky), ktoré sa v jednoduchom režime nekreslia vôbec.
// Na mobile a pri voľbe „Zjednodušené modely“ ostáva pôvodné vnútro: vnutroPodrobne(false).
const POVRCH_V = `
#ifdef POVRCH
attribute vec4 pl,ph; varying vec3 vPo,vNo,vHore; varying vec4 vPl,vPh;
#endif`, POVRCH_V2 = `
#ifdef POVRCH
vPo=position; vNo=normal; vPl=pl; vPh=ph; vHore=normalize((modelViewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz);
#endif`, POVRCH_F = `
#ifdef POVRCH
varying vec3 vPo,vNo,vHore; varying vec4 vPl,vPh; float pvLesk=0.0;
float pvH(vec3 p){ p=fract(p*0.3183099+vec3(0.71,0.113,0.419)); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float pvS(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(pvH(i),pvH(i+vec3(1,0,0)),f.x),mix(pvH(i+vec3(0,1,0)),pvH(i+vec3(1,1,0)),f.x),f.y),mix(mix(pvH(i+vec3(0,0,1)),pvH(i+vec3(1,0,1)),f.x),mix(pvH(i+vec3(0,1,1)),pvH(i+vec3(1,1,1)),f.x),f.y),f.z); }
float pvF(vec3 x){ return pvS(x)*0.55+pvS(x*2.13+3.1)*0.3+pvS(x*4.31+7.7)*0.15; }
#endif`, POVRCH_C = `
#ifdef POVRCH
{ vec3 p=vPo, n=normalize(vNo), c=diffuseColor.rgb; float k=vPl.x, vz=length(vViewPosition), bl=1.0-smoothstep(2.5,8.0,vz), dl=1.0-smoothstep(9.0,22.0,vz);
  float lum=dot(c,vec3(0.3,0.59,0.11)), sat=max(c.r,max(c.g,c.b))-min(c.r,min(c.g,c.b)), F0=1.25;
  if(k>0.5){ // čalúnenie: miesto na kvádri l, polovičné rozmery h
    vec3 l=vPl.yzw, h=vPh.xyz, e=h-abs(l); vec2 uv,he; if(e.x<e.y&&e.x<e.z){uv=l.yz;he=h.yz;} else if(e.y<e.z){uv=l.xz;he=h.xz;} else {uv=l.xy;he=h.xy;}
    float d=min(he.x-abs(uv.x),he.y-abs(uv.y)), mal=min(he.x,he.y);
    if(sat<0.07&&lum<0.2){ c*=0.9+0.2*pvS(p*90.0)*bl; pvLesk=0.35; } // tmavý plast podstavca
    else {
      if(mal>0.05){ float lem=1.0-smoothstep(0.003,0.008,abs(d-0.022)); c*=1.0-0.42*lem*dl; c*=0.8+0.2*smoothstep(0.0,0.03,d); } // lem a tieň pri hrane
      if(max(he.x,he.y)>0.4&&mal>0.05){ float os=he.x>he.y?uv.x:uv.y; c*=1.0-0.5*(1.0-smoothstep(0.002,0.007,abs(os)))*dl; c*=0.93+0.07*smoothstep(0.0,0.06,abs(os)); } // šev medzi dvoma miestami
      if(k>2.5){ // koženka: prešívané pruhy, zrno, vrásky a vyšúchané miesta
        if(mal>0.12){ float os=he.x>he.y?uv.y:uv.x, pr=abs(fract(os/0.085)-0.5)*2.0; c*=0.9+0.13*sqrt(1.0-pr*pr*0.96)*dl; c*=1.0-0.3*smoothstep(0.93,1.0,pr)*dl; }
        c*=0.93+0.14*pvS(p*260.0)*bl; float vr=pvF(p*9.0); c*=0.92+0.16*vr; c=mix(c,c*1.22+0.035,smoothstep(0.55,0.8,pvF(p*3.1+5.0))*0.5*smoothstep(0.0,0.05,d)); pvLesk=0.55;
      } else if(k<1.5){ // látka: väzba, drobný vzor, vyblednutie
        float va=sin(uv.x*1500.0)*sin(uv.y*1500.0); c*=1.0+0.1*va*bl; vec2 g=fract(uv/0.055+0.5*floor(uv.yx/0.055))-0.5; float vz2=1.0-smoothstep(0.1,0.16,abs(g.x)+abs(g.y)); c=mix(c,c*0.7+vec3(0.03,0.025,0.02),vz2*0.55*dl*step(0.05,mal));
        c*=0.9+0.2*pvF(p*5.0); c=mix(c,vec3(lum)*1.1+0.04,0.18*smoothstep(0.5,0.85,pvF(p*2.3+9.0))); pvLesk=0.06;
      } else { c*=0.9+0.16*pvS(p*120.0)*bl; pvLesk=0.25; }
    }
  } else if(n.y>0.8&&p.y<F0+0.08){ // podlaha: škvrnité lino, vyšľapaná ulička, špina pri stenách
    c*=0.88+0.24*pvS(vec3(p.x*70.0,1.0,p.z*70.0))*bl; float ul=smoothstep(0.5,0.12,abs(p.x))*(0.45+0.55*pvF(vec3(p.x*2.5,0.0,p.z*0.6)));
    c=mix(c,c*1.25+0.03,ul*0.45); c*=1.0-0.3*smoothstep(0.75,1.34,abs(p.x))*(0.4+0.6*pvF(vec3(p.x*3.0,2.0,p.z*1.7))); c*=1.0-0.35*(1.0-smoothstep(0.003,0.01,abs(fract(p.z/2.4)-0.5)*2.4))*dl; pvLesk=0.4;
  } else if(n.y<-0.25&&p.y>3.0){ // strop: škáry panelov, zažltnutie
    float sk=abs(fract(p.z/1.86+0.5)-0.5)*1.86; c*=1.0-0.28*(1.0-smoothstep(0.004,0.012,sk))*dl; c*=vec3(1.0,0.985,0.95)*(0.94+0.08*pvF(p*1.3)); pvLesk=0.12;
  } else if(abs(n.x)>0.8&&abs(p.x)>1.2){ // bočná stena: umakart s jemnou kresbou, dole ošúchaná a špinavá
    c*=0.95+0.07*pvF(p*vec3(2.0,7.0,2.0)); c*=0.97+0.05*pvS(p*vec3(300.0,300.0,40.0))*bl; c*=1.0-0.22*smoothstep(F0+0.55,F0+0.05,p.y)*(0.35+0.65*pvF(p*vec3(3.0,1.0,1.4)+4.0));
    c=mix(c,c*1.1+0.03,0.5*smoothstep(0.62,0.7,pvS(vec3(p.z*1.1,p.y*38.0,3.0)))*smoothstep(F0+0.9,F0+0.5,p.y)*smoothstep(F0+0.2,F0+0.4,p.y)*bl); pvLesk=0.18;
  } else if(c.r>c.g*1.18&&c.g>c.b*1.22&&sat>0.16&&lum>0.12&&lum<0.75){ // drevo a dyha: roky po výške
    vec3 q=vec3(p.x*9.0,p.y*1.1,p.z*9.0); float ro=pvF(q+pvF(q*0.6)*2.5); ro=abs(fract(ro*7.0)-0.5)*2.0; c*=0.8+0.28*ro; c*=0.93+0.1*pvS(vec3(p.x*300.0,p.y*12.0,p.z*300.0))*bl; pvLesk=0.3;
  } else if(sat<0.055&&lum>0.2&&lum<0.8){ // kov: kefovanie pozdĺž
    c*=0.88+0.2*pvS(vec3(p.x*25.0,p.y*500.0,p.z*25.0))*bl; c*=0.94+0.1*pvF(p*6.0); pvLesk=0.9;
  } else { c*=0.94+0.1*pvF(p*5.0); pvLesk=lum<0.12?0.4:0.12; }
  if(n.y<0.5&&k<0.5) c*=0.78+0.22*smoothstep(F0,F0+0.32,p.y); // kút pri podlahe je tmavší
  diffuseColor.rgb=c; }
#endif`, POVRCH_L = `
#ifdef POVRCH
{ vec3 V=normalize(vViewPosition), R=reflect(-V,normal); float od=pow(max(dot(R,normalize(vHore)),0.0),pvLesk>0.8?28.0:10.0), ok=pow(1.0-max(dot(normal,V),0.0),4.0), sv=0.08+0.9*clamp(dot(outgoingLight,vec3(0.34)),0.0,1.2);
  outgoingLight+=vec3(1.0,0.96,0.88)*(od*0.5+ok*0.22)*pvLesk*sv; }
#endif`;
const vnutroMat = () => { const M = new THREE.MeshLambertMaterial({ vertexColors: true }); M.defines = { POVRCH: 1 }; M.customProgramCacheKey = () => 'vagon-v' + (M.defines.POVRCH ? 1 : 0); M.onBeforeCompile = (s) => { LM.onBeforeCompile(s);
  s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>' + POVRCH_V).replace('#include <begin_vertex>', '#include <begin_vertex>' + POVRCH_V2);
  s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + POVRCH_F).replace('#include <color_fragment>', '#include <color_fragment>' + POVRCH_C).replace('#include <opaque_fragment>', POVRCH_L + '\n#include <opaque_fragment>'); }; return M; };
/** LV = sieť vnútra vozňa pri pohľade zvnútra, LVD = jej doplnky kreslené len v podrobnom režime */
export const LV = vnutroMat(), LVD = vnutroMat();
/** podrobné vnútro vozňov: zapnuté na PC a PC Ultra, vypnuté na mobile a pri voľbe Zjednodušené modely (src/modely-uroven.js) */
export const vnutroPodrobne = (ano) => { ano = !!ano; if (LVD.visible === ano && !!LV.defines.POVRCH === ano) return; LVD.visible = ano; LV.defines = ano ? { POVRCH: 1 } : {}; LV.needsUpdate = true; };
vnutroPodrobne(noveModely()); priZmeneModelov((nove) => vnutroPodrobne(nove));
