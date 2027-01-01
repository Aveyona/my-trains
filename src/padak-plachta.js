// Plachta padákového klzáka. Nie je to simulácia látky: celý tvar vrchlíka ráta grafická karta z dvoch čísel na bod (s = −1 ľavý až 1 pravý koniec, u = 0 nábežná až 1 odtoková hrana)
// a z pár hodnôt za celý padák: uV vlnenie, uD dýchanie, uBL a uBR brzdy, uZ zaklopenie (uZs = strana), uN nafúknutie (0 leží za pilotom, 1 letí). Šnúry rátajú ten istý tvar, preto sedia na plachte.
// Počiatok je stred vrchu plachty, pilot visí 6,9 m pod ním. Nos k −z, jednotky metre.
import * as THREE from 'three';

export const VISI = 6.9, BUNIEK = 40;
const TVAR = /* glsl */`
uniform float uT, uV, uD, uBL, uBR, uZ, uZs, uN;
vec3 padak( float s, float u, float k ) {
  float a = s * uZs, s0 = 1.0 - uZ * ( 0.74 + 0.2 * ( 1.0 - u ) ), q = max( 0.0, a - s0 ) * step( 0.001, uZ ), zw = smoothstep( 0.0, 0.1, q );
  float th = min( a, mix( 1.0, s0, step( 0.001, uZ ) ) ) * 1.08 * ( 0.45 + 0.55 * uN ) * ( 1.0 + uD * 0.03 * sin( uT * 1.9 + s * 2.3 ) );
  vec2 tg = vec2( cos( th ), - sin( th ) ), dn = vec2( - sin( th ), - cos( th ) ), P = 5.3 * vec2( sin( th ), cos( th ) - 1.0 ), n2 = - dn;
  float L = q * 5.7, rc = 0.55 + L * 0.22, fi = L / rc;
  P += rc * ( sin( fi ) * tg + ( 1.0 - cos( fi ) ) * dn ); n2 = mix( n2, sin( fi ) * tg - cos( fi ) * dn, step( 0.0001, q ) );
  float c = 2.75 * sqrt( max( 0.06, 1.0 - 0.82 * s * s ) ), tl = 2.6 * sqrt( u ) * ( 1.0 - u ) * c * 0.16, p = uN * ( 1.0 - zw );
  float f = fract( ( s * 0.5 + 0.5 ) * ${BUNIEK}.0 ), o = ( k > 0.0 ? 0.8 : - 0.2 ) * tl * mix( 0.2, 1.0, p ) + k * sin( 3.14159 * f ) * 0.05 * p * smoothstep( 0.0, 0.12, u ) * smoothstep( 1.0, 0.9, u );
  o += uV * ( 0.2 + u * u ) * ( sin( uT * 11.0 + s * 19.0 + 2.0 * sin( uT * 2.3 + s * 5.0 ) ) * 0.055 + sin( uT * 23.0 - s * 41.0 + u * 9.0 ) * 0.02 ) + 0.012 * u * u * u * u * sin( uT * 31.0 + s * 53.0 );
  o += ( zw + ( 1.0 - uN ) * 0.7 ) * sin( s * 47.0 + uT * 13.0 ) * sin( u * 15.0 + uT * 8.0 ) * 0.14;
  float bw = smoothstep( 0.6, 1.0, u ), br = mix( uBL, uBR, smoothstep( - 0.15, 0.15, s ) ) * smoothstep( 0.08, 0.45, abs( s ) ) * ( 1.0 - zw );
  o -= bw * bw * c * 0.3 * br * ( 0.8 + 0.2 * abs( sin( s * 18.85 ) ) );
  P += n2 * o; vec3 r = vec3( P.x * uZs, P.y, ( u - 0.3 ) * c + 0.35 * s * s - bw * br * 0.1 * c );
  float w = ( 1.0 - uN ) * 1.45, y = r.y + ${VISI.toFixed(1)}; r.y = y * cos( w ) - r.z * sin( w ) - ${VISI.toFixed(1)}; r.z = y * sin( w ) + r.z * cos( w ); return r;
}
`;
/** hodnoty jedného padáka */
export const padakU = () => ({ uT: { value: 0 }, uV: { value: 0.15 }, uD: { value: 1 }, uBL: { value: 0 }, uBR: { value: 0 }, uZ: { value: 0 }, uZs: { value: 1 }, uN: { value: 1 } });
function napoj(mat, U, snura) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U); sh.vertexShader = TVAR + sh.vertexShader;
    if (snura) sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = mix( vec3( sign( position.x ) * 0.22, - 6.45, 0.0 ), padak( position.x, position.y, - 1.0 ), position.z );');
    else {
      sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 pP = padak( position.x, position.y, position.z ); vec3 objectNormal = normalize( cross( padak( position.x, position.y + 0.012, position.z ) - pP, padak( position.x + 0.004, position.y, position.z ) - pP ) ) * position.z;').replace('#include <begin_vertex>', 'vec3 transformed = pP;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * 0.3;'); // látka presvitá, spodok nie je čierny
    }
  };
  mat.customProgramCacheKey = () => (snura ? 'padák šnúry' : 'padák'); return mat;
}
/** farba bodu plachty: f = [hlavná, pás, konce] */
function farba(s, u, f, C) { const a = Math.abs(s); return C.setHex(a > 0.8 ? f[2] : u < 0.16 + 0.1 * (1 - a) || (a > 0.36 && a < 0.46) ? f[1] : f[0]); }
function tvary(f) {
  const ns = BUNIEK * 4, nu = 14, pos = [], col = [], idx = [], C = new THREE.Color();
  for (const k of [1, -1]) { const z = pos.length / 3; for (let i = 0; i <= ns; i++) for (let j = 0; j <= nu; j++) { const s = (i / ns) * 2 - 1, u = (j / nu) ** 1.4; pos.push(s, u, k); farba(s, u, f, C); if (k < 0) C.multiplyScalar(0.92); col.push(C.r, C.g, C.b); }
    for (let i = 0; i < ns; i++) for (let j = 0; j < nu; j++) { const a = z + i * (nu + 1) + j, b = a + nu + 1; if (k > 0) idx.push(a, a + 1, b, b, a + 1, b + 1); else idx.push(a, b, a + 1, b, b + 1, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -3, 0), 9);
  const lp = []; for (let i = 2; i <= BUNIEK - 2; i += 4) { const s = (i / BUNIEK) * 2 - 1; for (const u of [0.07, 0.3, 0.58, 1]) lp.push(s, u, 0, s, u, 1); }
  const l = new THREE.BufferGeometry(); l.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); l.boundingSphere = g.boundingSphere; return { g, l };
}
/** plachta so šnúrami: { G, U, daj(dt) }. Hodnoty v U mení let (brzdy, turbulencia, zaklopenie, štart). */
export class PadakPlachta {
  constructor(f = [0xe8541e, 0xf4f4ef, 0x1f3f7a]) {
    const t = tvary(f); this.U = padakU(); this.G = new THREE.Group();
    this.pl = new THREE.Mesh(t.g, napoj(new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }), this.U)); this.sn = new THREE.LineSegments(t.l, napoj(new THREE.LineBasicMaterial({ color: 0x30343a, transparent: true, opacity: 0.5 }), this.U, true)); this.G.add(this.pl, this.sn);
  }
  daj(dt) { this.U.uT.value = (this.U.uT.value + dt) % 600; }
  uprac() { for (const m of [this.pl, this.sn]) { m.geometry.dispose(); m.material.dispose(); } }
}
