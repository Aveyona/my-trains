// Ročné obdobie a sneh: spoločné hodnoty pre všetky materiály krajiny.
import * as THREE from 'three';
/** uSn = nadmorská výška hranice snehu a pokrytie 0–1, uAlt = výška začiatku siete, uRok = zima, jeseň, jar, uMok = mokrý povrch */
export const POC = { uSn: { value: new THREE.Vector2(9999, 0) }, uAlt: { value: 0 }, uRok: { value: new THREE.Vector3(0, 0, 0) }, uMok: { value: 0 }, uKraj: { value: 0 },
  /* lesk mokrých plôch: stupeň 0 (Mobil) až 3, sila dažďa, obzor, zenit, smer a farba slnka (napĺňa sky.js), noc a čas */ uLesk: { value: 3 }, uPrsi: { value: 0 }, uMh: { value: new THREE.Color() }, uMz: { value: new THREE.Color() }, uMs: { value: new THREE.Vector3(0, 1, 0) }, uMc: { value: new THREE.Color() }, uMn: { value: 0 }, uMt: { value: 0 } };
export const SNEH = `
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;
/** kruhy od dažďových kvapiek na vode: sklon hladiny v bode p (metre) */
export const KRUHY = `
vec2 kruhy(vec2 p,float t,float sila){ vec2 g=vec2(0.0); for(int k=0;k<2;k++){ float fk=float(k); vec2 q=p*(k==0?2.6:3.7)+fk*17.3, c=floor(q); float n=mtH(c+fk*5.0), f=t*1.35+n*7.0, id=floor(f); f-=id;
  vec2 s=0.28+0.44*vec2(mtH(c+id*1.7),mtH(c.yx+id*2.3+3.0)), d=fract(q)-s; float l=length(d), r=f*0.42; if(mtH(c+id*0.9+11.0)>sila) continue; g+=d/max(l,0.02)*sin((l-r)*42.0)*smoothstep(0.075,0.0,abs(l-r))*(1.0-f)*smoothstep(0.5,0.42,l); } return g; }`;
export const MOKRO = `
#define MYTN_ZRK
float gZrk=0.0; uniform float uLesk,uPrsi,uMn,uMt; uniform vec3 uMh,uMz,uMs,uMc;${KRUHY}
float kaluz(vec2 p){ return smoothstep(0.55,0.62,mtN(p*0.31+4.0)*0.62+mtN(p*1.15)*0.38)*smoothstep(0.4,0.85,uMok); }`;
/* PC Ultra: v priehľadnosti nepriehľadnej plochy sa odovzdá, ako silno sa v nej odráža okolie (src/obraz.js); 1 = vôbec */
THREE.ShaderChunk.opaque_fragment += '\n#ifdef MYTN_ZRK\n\tgl_FragColor.a = 1.0 - gZrk * 0.5;\n#endif\n';
/** pred opaque_fragment: lesk mokrej vodorovnej plochy. w = bod vo svete, m = aká časť je pevná a mokrá (0–1), kal = koľko je na nej kaluží */
export const mokro = (w, m, kal = '1.0') => `{ float mS=(${m})*smoothstep(0.05,0.6,uMok), mD=length(vViewPosition); mS*=1.0-smoothstep(170.0,260.0,mD); if(uLesk>0.5&&mS>0.02){
  vec3 mW=${w}, mV=(mW-cameraPosition)/mD; float mK=mD<140.0?kaluz(mW.xz)*(${kal})*(1.0-smoothstep(90.0,140.0,mD)):0.0; vec2 mG=vec2(mtN(mW.xz*7.0)-0.5,mtN(mW.xz*7.0+19.0)-0.5)*0.05*(1.0-mK);
  if(uPrsi>0.05&&mD<28.0) mG+=kruhy(mW.xz,uMt,uPrsi)*0.10*mK*(1.0-mD/28.0);
  vec3 mN=normalize(vec3(mG.x,1.0,mG.y)), mR=reflect(mV,mN); mR.y=abs(mR.y); float mF=0.02+0.98*pow(1.0-max(-dot(mV,mN),0.0),5.0);
  vec3 mO=mix(uMh,uMz,pow(clamp(mR.y,0.0,1.0),0.6)); mO=mix(mO,mO*0.35,(1.0-smoothstep(0.02,0.14,mR.y))*0.45); /* pri obzore sa odrážajú stromy a domy */
  if(uLesk>3.5) gZrk=clamp(mF*mix(0.55,1.15,mK),0.0,0.92)*mS;
  outgoingLight=mix(outgoingLight*(1.0-mix(0.22,0.6,mK)*mS),mO,clamp(mF*mix(0.55,1.15,mK),0.0,0.92)*mS)+uMc*pow(max(dot(mR,uMs),0.0),mix(60.0,900.0,mK))*mix(0.12,3.0,mK)*(1.0-uMn)*mS;
  vec3 mP=reflect(-normalize(vViewPosition),normalize((viewMatrix*vec4(mN,0.0)).xyz)), mL; float mA;
#if NUM_POINT_LIGHTS > 0
  for(int i=0;i<NUM_POINT_LIGHTS;i++){ mL=pointLights[i].position+vViewPosition; mA=max(dot(mP,normalize(mL)),0.0); outgoingLight+=pointLights[i].color*mix(pow(mA,45.0)*0.022,pow(mA,900.0)*0.6+pow(mA,120.0)*0.03,mK)*mS; }
#endif
#if NUM_SPOT_LIGHTS > 0
  for(int i=0;i<NUM_SPOT_LIGHTS;i++){ mL=spotLights[i].position+vViewPosition; float mZ=length(mL); mL/=mZ; float mC=smoothstep(0.35,0.95,dot(mL,spotLights[i].direction)); mA=max(dot(mP,mL),0.0); outgoingLight+=min(spotLights[i].color*0.004,vec3(6.0))*mix(pow(mA,45.0)*0.05,pow(mA,1400.0)*2.0+pow(mA,120.0)*0.06,mK)*mC*mS; }
#endif
} }
`;
/** pridá sneh na hotový materiál (koľajové lôžko, budovy, stromy) */
export function zasnez(m, id, sila, luka, lesk = '') { // lesk = GLSL podiel plochy, ktorá sa za mokra leskne
  const f = m.onBeforeCompile, U = { value: sila }, cisty = f === THREE.Material.prototype.onBeforeCompile;
  const ja = m.onBeforeCompile = (s, r) => {
    if (f) f.call(m, s, r); Object.assign(s.uniforms, POC); s.uniforms.uSila = U;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSw; varying float vSy;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 sw=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nsw=instanceMatrix*sw;\n#endif\nvSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#define MYTN_SNEH\n#include <common>\nvarying vec3 vSw; varying float vSy; uniform float uSila;' + luka + SNEH).replace('#include <alphatest_fragment>', `diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*uSila);\n#include <alphatest_fragment>`);
    if (lesk) s.fragmentShader = s.fragmentShader.replace('uniform float uSila;' + luka + SNEH, 'uniform float uSila;' + luka + SNEH + MOKRO).replace('#include <opaque_fragment>', mokro('vSw', lesk, '0.75') + '#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => (cisty && m.onBeforeCompile === ja ? 'sneh' : 'sneh-' + id); // materiály, ktoré sa líšia len silou snehu, majú spoločný program
  return m;
}
/** obdobie podľa dátumu */
export function obdobie(d = new Date()) { const k = (d.getMonth() + 1) * 100 + d.getDate(); return k >= 1125 || k < 315 ? 'zima' : k < 601 ? 'jar' : k < 915 ? 'leto' : 'jesen'; }
export const DEN = { jar: 115, leto: 172, jesen: 288, zima: 10 }; // deň v roku pre výšku slnka
