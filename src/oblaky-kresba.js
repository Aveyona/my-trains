// Kresba oblakov spoločnej mapy počasia: textúra s ôsmimi kresbami a jedna hromada (InstancedMesh), ktorá nakreslí všetky kusy modelov zo src/oblaky-modely.js jedným kreslením.
// Používa ju let (src/stupaky.js) a náhľady druhov (tools/oblaky). Zblízka sa kus rozplynie podľa svojej veľkosti, takže oblak prechádza do jemnej hmly a nevidno plochý obrázok.
import * as THREE from 'three';
import { nah } from './plan-aut.js';
const med = (x, a, b) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const k = med((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
export const NAJ_MR = 340;
/** osem kresieb v jednej textúre (4 × 2): 0 chumáč, 1 vlákna riasy, 2 mäkká plocha, 3 ovečky, 4 hladká šošovka, 5 hmla, 6 karfiol, 7 zdrap */
export function kresbyMrakov() {
  const c = document.createElement('canvas'), V = 256; c.width = V * 4; c.height = V * 2; const g = c.getContext('2d'), flak = (x, y, rx, ry, a, o = 0, tv = 0) => { g.save(); g.translate(x, y); g.rotate(o); g.scale(1, ry / rx); const q = g.createRadialGradient(0, 0, 0, 0, 0, rx); q.addColorStop(0, `rgba(255,255,255,${a})`); if (tv) q.addColorStop(tv, `rgba(255,255,255,${a * 0.9})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, rx, 0, 6.3); g.fill(); g.restore(); };
  const bunka = (b, f) => { g.save(); g.beginPath(); g.rect((b % 4) * V, (1 - (b >> 2)) * V, V, V); g.clip(); g.translate((b % 4) * V, (1 - (b >> 2)) * V); f(); g.restore(); };
  bunka(0, () => { for (let i = 0; i < 34; i++) { const a = nah(i, 1) * 6.28, r = Math.sqrt(nah(i, 2)) * 70, w = 26 + nah(i, 3) * 30; flak(128 + Math.cos(a) * r, 128 + Math.sin(a) * r * 0.7, w, w, 0.3); } for (let i = 0; i < 14; i++) { const w = 12 + nah(i, 6) * 14; flak(128 + (nah(i, 4) - 0.5) * 130, 92 + (nah(i, 5) - 0.5) * 60, w, w, 0.28); } });
  bunka(1, () => { for (let i = 0; i < 60; i++) { const y = 128 + (nah(i, 11) + nah(i, 12) - 1) * 62, d = 30 + nah(i, 13) * 62, x = 128 + (nah(i, 14) - 0.5) * (200 - d), t = 2.5 + nah(i, 15) * 5; flak(x, y, d, t, 0.3 * (1 - Math.abs(y - 128) / 110), (nah(i, 16) - 0.5) * 0.2 + (x - 128) * 0.0016); } });
  bunka(2, () => { for (let i = 0; i < 70; i++) { const a = nah(i, 21) * 6.28, r = Math.sqrt(nah(i, 22)) * 74, w = 30 + nah(i, 23) * 24; flak(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, w, w, 0.13 + 0.1 * nah(i, 24)); } });
  bunka(3, () => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { const x = 24 + i * 30 + (nah(i * 8 + j, 31) - 0.5) * 12 + (j % 2) * 9, y = 24 + j * 30 + (nah(i * 8 + j, 32) - 0.5) * 12, d = Math.hypot(x - 128, y - 128), w = 12 + nah(i * 8 + j, 33) * 7; if (d < 112 - w) flak(x, y, w, w * (0.7 + 0.3 * nah(i * 8 + j, 34)), 0.75 * (1 - hl(70, 112, d))); } });
  bunka(4, () => { flak(128, 128, 112, 112, 0.55, 0, 0.72); flak(128, 128, 104, 104, 0.6, 0, 0.8); flak(128, 120, 84, 84, 0.35); }); // hladký tanier s ostrejším okrajom
  bunka(5, () => { for (let i = 0; i < 40; i++) { const a = nah(i, 41) * 6.28, r = Math.sqrt(nah(i, 42)) * 52, w = 52 + nah(i, 43) * 22; flak(128 + Math.cos(a) * r, 128 + Math.sin(a) * r, w, w, 0.075); } }); // hmla: veľmi mäkký okraj
  bunka(6, () => { for (let i = 0; i < 26; i++) { const a = nah(i, 51) * 6.28, r = Math.sqrt(nah(i, 52)) * 58, w = 30 + nah(i, 53) * 26; flak(128 + Math.cos(a) * r, 136 + Math.sin(a) * r * 0.75, w, w, 0.5, 0, 0.55); } for (let i = 0; i < 30; i++) { const a = nah(i, 54) * 3.14, r = 52 + nah(i, 55) * 34, w = 13 + nah(i, 56) * 15; flak(128 + Math.cos(a) * r, 128 - Math.sin(a) * r * 0.8, w, w, 0.7, 0, 0.62); } }); // karfiol: hrče s ostrým okrajom hlavne hore
  bunka(7, () => { for (let i = 0; i < 22; i++) { const x = 128 + (nah(i, 61) - 0.5) * 170, y = 128 + (nah(i, 62) + nah(i, 63) - 1) * 52, d = 16 + nah(i, 64) * 30; flak(x, y, d, d * (0.3 + 0.4 * nah(i, 65)), 0.16 + 0.3 * nah(i, 66), (nah(i, 67) - 0.5) * 0.9); } }); // zdrap: potrhané kúsky s medzerami
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** Všetky oblaky jedným kreslením. Kus je štvorec: chumáč sa otáča ku kamere až v shaderi, plocha (vrstva, riasa, ovečky) leží vodorovne. par = krytie, kresba, tieň spodku, leží.
 *  Farby berie z oblohy, aby ladili s plošnými oblakmi: tieň = obzor × 0,62, svetlo = slnko zmiešané s bielou; v diaľke splynú s obzorom, tesne pri kamere zoslabnú. */
export function hromadaMrakov(tex) {
  const g = new THREE.PlaneGeometry(1, 1), k = new THREE.InstancedBufferAttribute(new Float32Array(NAJ_MR * 4), 4), mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }); g.setAttribute('par', k); g.userData.hned = true; /* štyri body, netreba čakať v rade na nahratie */
  const U = (mat.userData.u = { uTien: { value: new THREE.Color(0.45, 0.5, 0.58) }, uSvet: { value: new THREE.Color(1, 1, 1) }, uHor: { value: new THREE.Color(0.74, 0.83, 0.9) }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uNoc: { value: 1 }, uSivo: { value: 0 }, uDal: { value: new THREE.Vector2(6000, 13000) } });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 par; uniform vec3 uSun; varying vec4 vPar; varying vec2 vU; varying vec3 vK; varying float vS;').replace('#include <project_vertex>', `vPar = par; vU = uv; vS = length(instanceMatrix[0].xyz); vec4 mvPosition; vec3 stred = (modelMatrix * vec4(instanceMatrix[3].xyz, 1.0)).xyz;
      if (par.w > 0.5) mvPosition = modelViewMatrix * instanceMatrix * vec4(position, 1.0); else { mvPosition = modelViewMatrix * vec4(instanceMatrix[3].xyz, 1.0); mvPosition.xy += position.xy * vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); }
      vec3 ku = cameraPosition - stred; vK = vec3(dot(normalize(ku), uSun), length(ku.xz), length(mvPosition.xyz)); gl_Position = projectionMatrix * mvPosition; gl_Position.z = min(gl_Position.z, gl_Position.w * 0.99995); /* oblak za hranicou dohľadu kamery sa neoreže, ostane pred oblohou */`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vPar; varying vec2 vU; varying vec3 vK; varying float vS; uniform vec3 uTien, uSvet, uHor; uniform float uNoc, uSivo; uniform vec2 uDal;').replace('#include <map_fragment>', `float bu = floor(vPar.y + 0.5); vec4 tx = texture2D(map, ((vU * 0.96 + 0.02) + vec2(mod(bu, 4.0), floor(bu * 0.25))) * vec2(0.25, 0.5));
      float vys = vPar.w > 0.5 ? 0.8 : mix(1.0 - vPar.z, 1.0, smoothstep(0.18, 0.82, vU.y)); vys *= 0.8 + 0.2 * vK.x; vys = mix(vys, 0.55, uSivo * 0.75);
      vec3 far = diffuseColor.rgb * mix(uTien * 1.15, uSvet, clamp(vys, 0.0, 1.0)); far += uSvet * max(0.0, -vK.x) * (1.0 - uSivo) * tx.a * (1.0 - tx.a) * 1.1; // slnko za oblakom rozsvieti len okraj
      far = mix(far * uNoc, uHor, smoothstep(uDal.x, uDal.y, vK.y) * 0.6); // v diaľke oblak zbledne k obzoru len čiastočne, aby ho na oblohe bolo vidno
      diffuseColor = vec4(far, diffuseColor.a * tx.a * vPar.x * smoothstep(vPar.w > 0.5 ? 15.0 : 20.0 + vS * 0.03, vPar.w > 0.5 ? 110.0 : 90.0 + vS * (bu == 5.0 ? 0.5 : 0.28), vK.z)); // zblízka sa kus rozplynie do hmly, veľký skôr`).replace('#include <color_fragment>', '');
    s.fragmentShader = s.fragmentShader.replace('vec4 diffuseColor = vec4( diffuse, opacity );', 'vec4 diffuseColor = vec4( diffuse, opacity );\n#ifdef USE_COLOR\ndiffuseColor.rgb *= vColor;\n#endif');
  }; mat.customProgramCacheKey = () => 'mraky4';
  const m = new THREE.InstancedMesh(g, mat, NAJ_MR); m.count = 0; m.frustumCulled = false; return m;
}
/** naplní hromadu kusmi L = [x, y, z, šírka, výška, farba, krytie, vzdialenosť od kamery, kresba, tieň spodku, leží, otočenie]; kreslí najviac naj najbližších, od najvzdialenejšieho */
export function naplnHromadu(m, L, naj = 220) {
  naj = Math.min(naj, NAJ_MR); if (L.length > naj) { L.sort((a, b) => (a[7] - 5 * a[3]) - (b[7] - 5 * b[3])); L.length = naj; } /* keď je kusov priveľa, ostanú blízke a veľké: vzdialená búrková veža má prednosť pred drobným chumáčom */ L.sort((a, b) => b[7] - a[7]); const q = L[0]; m.position.set(q[0], q[1], q[2]); m.count = L.length; const F = new THREE.Color(), A = m.instanceMatrix.array, K = m.geometry.attributes.par.array; A.fill(0);
  for (let i = 0; i < m.count; i++) {
    const c = L[i + L.length - m.count], j = i * 16; if (c[10]) { const co = Math.cos(c[11]), si = Math.sin(c[11]); A[j] = c[3] * co; A[j + 2] = -c[3] * si; A[j + 4] = c[4] * si; A[j + 6] = c[4] * co; A[j + 9] = 1; } else { A[j] = c[3]; A[j + 5] = c[4]; A[j + 10] = 1; }
    A[j + 15] = 1; A[j + 12] = c[0] - q[0]; A[j + 13] = c[1] - q[1]; A[j + 14] = c[2] - q[2]; m.setColorAt(i, F.setHex(c[5])); K[i * 4] = c[6]; K[i * 4 + 1] = c[8]; K[i * 4 + 2] = c[9]; K[i * 4 + 3] = c[10];
  } m.instanceMatrix.needsUpdate = m.instanceColor.needsUpdate = m.geometry.attributes.par.needsUpdate = true;
}
/** koľko letov práve kreslí oblaky samo (src/stupaky.js); vrstva oblakov nad mapou (src/oblaky-mapa.js) sa vtedy skryje */
export const STAV = { let: 0 };
const BIELA = new THREE.Color(1, 1, 1);
/** farby hromady podľa oblohy hry (sky.u), aby oblaky ladili s oblohou; bez oblohy podľa výšky slnka E v stupňoch */
export function osvetliHromadu(m, sky, E) {
  const U = m.material.userData.u;
  if (sky && sky.u && sky.u.hor) { const u = sky.u, noc = u.night ? u.night.value : 0; U.uHor.value.copy(u.hor.value); U.uTien.value.copy(u.hor.value).multiplyScalar(0.62); U.uSvet.value.copy(u.sunC.value).lerp(BIELA, 0.55).multiplyScalar(1.12); U.uNoc.value = 1 - 0.92 * noc; U.uSun.value.copy(u.sun.value); U.uSivo.value = u.sivo ? u.sivo.value : 0; const hm = u.uHm ? u.uHm.value : 0; U.uDal.value.set(11000 * (1 - 0.6 * hm), 26000 * (1 - 0.6 * hm)); /* odkiaľ oblak splýva s obzorom; bližšie si drží vlastné svetlo a tieň */ }
  else { const den = hl(-6, 8, E); U.uNoc.value = 0.08 + 0.92 * den; U.uSvet.value.setRGB(1, 0.72 + 0.28 * hl(0, 14, E), 0.5 + 0.5 * hl(0, 14, E)); U.uSun.value.set(0, Math.sin(Math.max(0.05, E * Math.PI / 180)), -Math.cos(E * Math.PI / 180)); }
}
