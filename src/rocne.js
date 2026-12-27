// Ročné obdobie a sneh: spoločné hodnoty pre všetky materiály krajiny.
import * as THREE from 'three';
/** uSn = nadmorská výška hranice snehu a pokrytie 0–1, uAlt = výška začiatku siete, uRok = zima, jeseň, jar, uMok = mokrý povrch */
export const POC = { uSn: { value: new THREE.Vector2(9999, 0) }, uAlt: { value: 0 }, uRok: { value: new THREE.Vector3(0, 0, 0) }, uMok: { value: 0 }, uKraj: { value: 0 } };
export const SNEH = `
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;
/** pridá sneh na hotový materiál (koľajové lôžko, budovy, stromy) */
export function zasnez(m, id, sila, luka) {
  const f = m.onBeforeCompile, U = { value: sila }, cisty = f === THREE.Material.prototype.onBeforeCompile;
  const ja = m.onBeforeCompile = (s, r) => {
    if (f) f.call(m, s, r); Object.assign(s.uniforms, POC); s.uniforms.uSila = U;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSw; varying float vSy;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 sw=vec4(transformed,1.0);\n#ifdef USE_INSTANCING\nsw=instanceMatrix*sw;\n#endif\nvSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vSw; varying float vSy; uniform float uSila;' + luka + SNEH).replace('#include <alphatest_fragment>', `diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*uSila);\n#include <alphatest_fragment>`);
  };
  m.customProgramCacheKey = () => (cisty && m.onBeforeCompile === ja ? 'sneh' : 'sneh-' + id); // materiály, ktoré sa líšia len silou snehu, majú spoločný program
  return m;
}
/** obdobie podľa dátumu */
export function obdobie(d = new Date()) { const k = (d.getMonth() + 1) * 100 + d.getDate(); return k >= 1125 || k < 315 ? 'zima' : k < 601 ? 'jar' : k < 915 ? 'leto' : 'jesen'; }
export const DEN = { jar: 115, leto: 172, jesen: 288, zima: 10 }; // deň v roku pre výšku slnka
