// Obraz odrazu a zrkadiel sa kreslí tými istými programami ako hlavný obraz (inak by karta musela každý pripraviť dvakrát), má teda už upravené tóny.
// GLSL funkcia bezTonov() ich vráti na pôvodné svetlo: opak sRGB a ACESFilmicToneMapping z Three.js s expozíciou EXPOZICIA.
import * as THREE from 'three';
export const EXPOZICIA = 0.92;
export const BEZ_TONOV = `vec3 bezTonov(vec3 c){ c=clamp(c,0.0,1.0); c=mix(c/12.92,pow((c+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),c));
 c=mat3(0.643038,0.059269,0.005962,0.311187,0.931436,0.063929,0.045775,0.009295,0.930118)*c; c=clamp(c,0.0,0.985);
 vec3 a=1.0-0.983729*c, b=0.0245786-0.4329510*c, d=0.000090537+0.238081*c; c=(-b+sqrt(max(b*b+4.0*a*d,0.0)))/(2.0*a);
 return max(mat3(1.764741,-0.147028,-0.036337,-0.675778,1.160252,-0.162436,-0.088963,-0.013224,1.198773)*c,0.0)*${(0.6 / EXPOZICIA).toFixed(6)}; }`;
/** cieľ kreslenia, pri ktorom Three.js použije programy hlavného obrazu */
export const cielObrazu = (w, h) => { const t = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, colorSpace: THREE.SRGBColorSpace }); t.isXRRenderTarget = true; return t; };
