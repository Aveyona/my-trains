// Drôty (trolej, elektrické vedenie): tenké tmavosivé čiary. Čiara má vždy aspoň jeden obrazový bod, preto sa s diaľkou stáva priehľadnou, akoby bola tenšia.
import * as THREE from 'three';
const U = { uVys: { value: 1000 }, uNoc: { value: 0 } };
/** raz za snímok: výška obrazu v bodoch a noc */
export const drotySvetlo = (vyska, noc) => { U.uVys.value = vyska; U.uNoc.value = noc; };
/** hrubka = priemer drôtu v metroch; sila = čiary majú vlastný násobok hrúbky v atribúte sl */
export function drotMat(hrubka = 0.016, sila = true, farba = 0x4e5256) {
  const m = new THREE.LineBasicMaterial({ color: farba, transparent: true, depthWrite: false });
  m.onBeforeCompile = (s) => { Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uVys; varying float vPx;${sila ? ' attribute float sl;' : ''}`).replace('#include <project_vertex>', `#include <project_vertex>\nvPx = ${hrubka.toFixed(4)} * ${sila ? 'sl' : '1.0'} * projectionMatrix[1][1] * uVys * 0.5 / max(0.5, -mvPosition.z);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uNoc; varying float vPx;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= 1.0 - 0.8 * uNoc; diffuseColor.a *= clamp(0.13 + vPx * 0.95, 0.13, 1.0);'); };
  m.customProgramCacheKey = () => 'drot' + hrubka + sila; return m;
}
