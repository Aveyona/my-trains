// Plachta padákového klzáka. Nie je to simulácia látky: celý tvar vrchlíka ráta grafická karta z dvoch čísel na bod (s = −1 ľavý až 1 pravý koniec, u = 0 nábežná až 1 odtoková hrana)
// a z pár hodnôt za celý padák: uV vlnenie, uD dýchanie, uBL a uBR brzdy, uZ zaklopenie (uZs = strana), pri štarte uN zdvihnutie (0 leží za pilotom, 1 nad hlavou), uF naplnenie komôr, uK pád nabok, uG a uS výška a sklon zeme. Šnúry rátajú ten istý tvar, preto sedia na plachte.
// Počiatok je stred vrchu plachty, pilot visí 6,9 m pod ním. Nos k −z, jednotky metre.
import * as THREE from 'three';

export const VISI = 6.9;
const TVAR = /* glsl */`
uniform float uT, uV, uD, uBL, uBR, uZ, uZs, uN, uF, uK, uG, uS, uR, uC, uNB, uTl;
vec3 padak( float s, float u, float k ) {
  float rs = clamp( uN * 1.3 - 0.3 * s * s, 0.0, 1.0 ), fl = smoothstep( abs( s ) * 0.8, abs( s ) * 0.8 + 0.3, uF * 1.1 ); // konce stúpajú aj sa plnia neskôr ako stred
  float a = s * uZs, s0 = 1.0 - uZ * ( 0.74 + 0.2 * ( 1.0 - u ) ), q = max( 0.0, a - s0 ) * step( 0.001, uZ ), zw = smoothstep( 0.0, 0.1, q );
  float th = min( a, mix( 1.0, s0, step( 0.001, uZ ) ) ) * 1.08 * ( 0.62 + 0.38 * uN ) * ( 1.0 + uD * 0.03 * sin( uT * 1.9 + s * 2.3 ) );
  vec2 tg = vec2( cos( th ), - sin( th ) ), dn = vec2( - sin( th ), - cos( th ) ), P = uR * vec2( sin( th ), cos( th ) - 1.0 ), n2 = - dn;
  float L = q * uR * 1.08, rc = 0.55 + L * 0.22, fi = L / rc;
  P += rc * ( sin( fi ) * tg + ( 1.0 - cos( fi ) ) * dn ); n2 = mix( n2, sin( fi ) * tg - cos( fi ) * dn, step( 0.0001, q ) );
  float c = uC * sqrt( max( 0.06, 1.0 - 0.82 * s * s ) ), tl = 2.6 * sqrt( u ) * ( 1.0 - u ) * c * uTl, p = fl * ( 1.0 - zw );
  float f = fract( ( s * 0.5 + 0.5 ) * uNB ), o = ( k > 0.0 ? 0.8 : - 0.2 ) * tl * mix( 0.12, 1.0, p ) + k * sin( 3.14159 * f ) * min( 0.05, 1.3 / uNB ) * p * smoothstep( 0.0, 0.12, u ) * smoothstep( 1.0, 0.9, u );
  o += uV * ( 0.2 + u * u ) * ( sin( uT * 11.0 + s * 19.0 + 2.0 * sin( uT * 2.3 + s * 5.0 ) ) * 0.055 + sin( uT * 23.0 - s * 41.0 + u * 9.0 ) * 0.02 ) + 0.012 * u * u * u * u * sin( uT * 31.0 + s * 53.0 );
  float cr = sin( s * 47.0 + uT * 2.6 + 3.0 * sin( u * 4.0 + uT * 1.1 ) ) * sin( u * 15.0 + uT * 1.9 + s * 6.0 );
  o += zw * sin( s * 47.0 + uT * 13.0 ) * sin( u * 15.0 + uT * 8.0 ) * 0.14 + ( 1.0 - fl ) * ( cr * 0.13 * rs - abs( cr ) * ( 0.1 + 0.5 * uV ) * ( 1.0 - rs ) ); // nenaplnená látka je pokrčená a vietor ňou hýbe
  float bw = smoothstep( 0.6, 1.0, u ), br = mix( uBL, uBR, smoothstep( - 0.15, 0.15, s ) ) * smoothstep( 0.08, 0.45, abs( s ) ) * ( 1.0 - zw );
  o -= bw * bw * c * 0.3 * br * ( 0.8 + 0.2 * abs( sin( s * 18.85 ) ) );
  P += n2 * o; float cz = ( u - 0.3 ) * c + 0.35 * s * s - bw * br * 0.1 * c;
  // štart: plachta leží za pilotom na vrchnej strane odtokovou hranou k nemu, potom sa postaví ako stena a vystúpi oblúkom nad hlavu
  float w = 1.709 * ( 1.0 - rs ), f2 = 1.43 * pow( 1.0 - rs, 3.0 ), y = P.y - sin( f2 ) * cz + ${VISI.toFixed(1)}, z = cos( f2 ) * cz;
  vec3 r = vec3( P.x * uZs, y * cos( w ) - z * sin( w ), y * sin( w ) + z * cos( w ) );
  float kk = uK * 1.4; r.xy = vec2( r.x * cos( kk ) + r.y * sin( kk ), r.y * cos( kk ) - r.x * sin( kk ) ); // nepodarený štart: plachta padá nabok
  r.y = max( r.y - ${VISI.toFixed(1)}, uG + uS * r.z + 0.05 - 0.02 * k ); return r;
}
`;
/** tvar plachty podľa skutočných údajov: roz = rozpätie rozloženej plachty m, plo = plocha m², kom = počet komôr, stup = trieda 1 až 5 (vyššia má tenší profil a menej radov šnúr) */
export const TVAR0 = { roz: 11.3, plo: 26.1, kom: 38, stup: 1 };
/** hodnoty jedného padáka */
export const padakU = (t = TVAR0) => ({ uR: { value: t.roz / 2.16 }, uC: { value: t.plo / (t.roz * 0.84) }, uNB: { value: t.kom }, uTl: { value: 0.17 - 0.012 * (t.stup || 1) }, uT: { value: 0 }, uV: { value: 0.15 }, uD: { value: 1 }, uBL: { value: 0 }, uBR: { value: 0 }, uZ: { value: 0 }, uZs: { value: 1 }, uN: { value: 1 }, uF: { value: 1 }, uK: { value: 0 }, uG: { value: -1e3 }, uS: { value: 0 } });
function napoj(mat, U, snura) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U); sh.vertexShader = TVAR + sh.vertexShader;
    if (snura) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3( 0.0, 0.0, 1.0 );').replace('#include <begin_vertex>', 'float sW = mod( position.z, 2.0 ), sS = position.z < 1.5 ? - 0.006 : 0.006; vec3 transformed = mix( vec3( sign( position.x ) * 0.22, - 6.45, 0.0 ), padak( position.x, position.y, - 1.0 ), sW ) + vec3( sS, 0.0, sS );');
    else {
      sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 pP = padak( position.x, position.y, position.z ); vec3 objectNormal = normalize( cross( padak( position.x, position.y + 0.012, position.z ) - pP, padak( position.x + 0.004, position.y, position.z ) - pP ) ) * position.z;').replace('#include <begin_vertex>', 'vec3 transformed = pP;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * 0.3;'); // látka presvitá, spodok nie je čierny
    }
  };
  mat.customProgramCacheKey = () => (snura ? 'padák šnúry' : 'padák'); return mat;
}
/** materiál plachty alebo šnúr; kópia (robí si ju kokpit) ostáva napojená na tie isté hodnoty */
export class PadakMat extends THREE.MeshLambertMaterial {
  constructor(p, U, snura = false) { super(p); this.pU = U; this.pS = snura; if (U) napoj(this, U, snura); }
  copy(m) { super.copy(m); this.pU = m.pU; this.pS = m.pS; if (m.pU) napoj(this, m.pU, m.pS); return this; }
}
/** farba bodu plachty: f = [hlavná, pás, konce] */
function farba(s, u, f, C) { const a = Math.abs(s); return C.setHex(a > 0.8 ? f[2] : u < 0.16 + 0.1 * (1 - a) || (a > 0.36 && a < 0.46) ? f[1] : f[0]); }
function tvary(f, t) {
  const K = t.kom, ns = K * (K > 60 ? 2 : K < 20 ? 8 : 4), nu = 14, pos = [], col = [], idx = [], C = new THREE.Color();
  for (const k of [1, -1]) { const z = pos.length / 3; for (let i = 0; i <= ns; i++) for (let j = 0; j <= nu; j++) { const s = (i / ns) * 2 - 1, u = (j / nu) ** 1.4; pos.push(s, u, k); farba(s, u, f, C); if (k < 0) C.multiplyScalar(0.92); col.push(C.r, C.g, C.b); }
    for (let i = 0; i < ns; i++) for (let j = 0; j < nu; j++) { const a = z + i * (nu + 1) + j, b = a + nu + 1; if (k > 0) idx.push(a, a + 1, b, b, a + 1, b + 1); else idx.push(a, b, a + 1, b, b + 1, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -3, 0), 9);
  const lp = [], li = []; const kr = Math.max(1, Math.round(K / 10)), rady = (t.stup || 1) >= 4 ? [0.08, 0.45, 1] : [0.07, 0.3, 0.58, 1]; for (let i = Math.ceil(kr / 2); i <= K - Math.ceil(kr / 2); i += kr) { const s = (i / K) * 2 - 1; for (const u of rady) { const n = lp.length / 3; lp.push(s, u, 0, s, u, 2, s, u, 1, s, u, 3); li.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); } } // šnúra je úzky pásik, tretie číslo = koniec (0 pilot, 1 plachta) a strana pásika (+2)
  const l = new THREE.BufferGeometry(); l.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); l.setIndex(li); l.boundingSphere = g.boundingSphere; return { g, l };
}
/** plachta so šnúrami: { G, U, daj(dt) }. Hodnoty v U mení let (brzdy, turbulencia, zaklopenie, štart). */
export class PadakPlachta {
  constructor(f = [0xe8541e, 0xf4f4ef, 0x1f3f7a], tvar = TVAR0) {
    const t = tvary(f, { ...TVAR0, ...tvar }); this.U = padakU({ ...TVAR0, ...tvar }); this.G = new THREE.Group();
    this.pl = new THREE.Mesh(t.g, new PadakMat({ vertexColors: true, side: THREE.DoubleSide }, this.U)); this.sn = new THREE.Mesh(t.l, new PadakMat({ color: 0x3a3e44, side: THREE.DoubleSide }, this.U, true)); this.pl.castShadow = true; this.G.add(this.pl, this.sn);
  }
  daj(dt) { this.U.uT.value = (this.U.uT.value + dt) % 600; }
  uprac() { for (const m of [this.pl, this.sn]) { m.geometry.dispose(); m.material.dispose(); } }
}
