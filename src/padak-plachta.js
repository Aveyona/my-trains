// Plachta padákového klzáka. Nie je to simulácia látky: celý tvar vrchlíka ráta grafická karta z dvoch čísel na bod (s = −1 ľavý až 1 pravý koniec, u = 0 nábežná až 1 odtoková hrana)
// a z pár hodnôt za celý padák: uV vlnenie, uD dýchanie, uBL a uBR brzdy, uZ zaklopenie (uZs = strana), pri štarte uN zdvihnutie (0 leží za pilotom, 1 nad hlavou), uF naplnenie komôr, uK pád nabok, uG a uS výška a sklon zeme. Šnúry rátajú ten istý tvar, preto sedia na plachte.
// Počiatok je stred vrchu plachty, pilot visí 6,9 m pod ním. Nos k −z, jednotky metre.
// Šnúry sa vetvia ako na skutočnom padáku (hlavná šnúra, stredné, horné), popruhy idú od karabín sedačky (ZK pod vrchom) k sponám (ZAVES pod vrchom), brzdy od odtokovej hrany do rúk pilota (uHL, uHR).
// Zblízka sú na plachte švy komôr, tieň medzi komorami a vstupné otvory na nábežnej hrane; do diaľky sa vytratia (60 až 220 m), v ľahkej grafike nie sú vôbec.
import * as THREE from 'three';

export const VISI = 6.9, ZAVES = 6.3, ZK = 6.8;
const TVAR = /* glsl */`
uniform float uT, uV, uD, uBL, uBR, uZ, uZs, uN, uF, uK, uG, uS, uR, uC, uNB, uTl;
uniform vec3 uHL, uHR;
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
vec3 karab( float s ) { return vec3( sign( s ) * 0.21, - ${ZK.toFixed(1)}, 0.0 ); }
// spona na konci popruhu: kým plachta leží, popruhy ťahá dozadu, nad hlavou stoja
vec3 zaves( float s, float u ) { float n = smoothstep( 0.05, 0.75, uN ); return karab( s ) + normalize( vec3( 0.04 * sign( s ), mix( - 0.12, 1.0, n ), 1.0 - n ) ) * ${(ZK - ZAVES).toFixed(1)} + vec3( 0.0, 0.0, ( u - 0.4 ) * 0.16 * n ); }
`;
const SNURA = /* glsl */`float sT = position.z, sW = uv.x, sD = uv.y; vec3 sE = sD > 1.5 ? zaves( position.x, position.y ) : padak( position.x, position.y, - 1.0 );
vec3 sB = sD > 1.5 ? karab( position.x ) : sD > 0.5 ? ( position.x < 0.0 ? uHL : uHR ) : zaves( position.x, position.y ); vec3 transformed = mix( sB, sE, sT );
float sL = step( 0.001, uZ ) * smoothstep( 1.0 - uZ * 0.8, 1.1 - uZ * 0.8, position.x * uZs ) * step( sD, 1.5 ), sO = sin( 3.14159 * sT ) * step( sD, 1.5 ); // šnúry zaklopenej strany povolia a prevesia sa
transformed += vec3( 0.0, - 0.5, 0.25 ) * sL * sO * ( 1.0 + 0.3 * sin( uT * 9.0 + position.x * 23.0 ) ) + vec3( 0.0, 0.0, 0.02 ) * uV * sO * sin( uT * 17.0 + position.x * 31.0 + position.y * 7.0 ) ;
if ( sD < 1.5 ) sW = sign( sW ) * clamp( length( ( modelViewMatrix * vec4( transformed, 1.0 ) ).xyz ) * 0.0005, 0.0004, abs( sW ) ); // zblízka (z očí pilota) sú šnúry tenké ako naozaj, z diaľky širšie, aby ich bolo vidno
transformed += vec3( sW, 0.0, sW );`;
const DETAIL = /* glsl */`{ float pB = ( vSU.x * 0.5 + 0.5 ) * uNB, pF = fract( pB ), pA = fwidth( pB ), pD = vDet * clamp( 1.0 - pA * 1.3, 0.0, 1.0 );
  float pS = 1.0 - smoothstep( 0.0, max( 0.05, pA * 1.5 ), min( pF, 1.0 - pF ) ); diffuseColor.rgb *= ( 1.0 - 0.3 * pS * pD ) * ( 1.0 - 0.1 * pD * ( 1.0 - sin( 3.14159 * pF ) ) ); // šev medzi komorami a tieň v záhybe
  diffuseColor.rgb *= 1.0 - 0.16 * vDet * ( smoothstep( 0.962, 0.972, vSU.y ) + ( 1.0 - smoothstep( 0.004, 0.012, abs( vSU.y - 0.1 ) ) ) * 0.6 ); // lem odtokovej hrany a šev výstuže nosa
  if ( vSU.z < 0.0 ) diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.04, 0.045, 0.06 ), pD * smoothstep( 0.012, 0.02, vSU.y ) * ( 1.0 - smoothstep( 0.05, 0.062, vSU.y ) ) * smoothstep( 0.1, 0.16, pF ) * ( 1.0 - smoothstep( 0.84, 0.9, pF ) ) * ( 1.0 - smoothstep( 0.86, 0.93, abs( vSU.x ) ) ) ); } // vstupné otvory komôr`;
/** tvar plachty podľa skutočných údajov: roz = rozpätie rozloženej plachty m, plo = plocha m², kom = počet komôr, stup = trieda 1 až 5 (vyššia má tenší profil a menej radov šnúr) */
export const TVAR0 = { roz: 11.3, plo: 26.1, kom: 38, stup: 1 };
/** hodnoty jedného padáka */
export const padakU = (t = TVAR0) => ({ uR: { value: t.roz / 2.16 }, uC: { value: t.plo / (t.roz * 0.84) }, uNB: { value: t.kom }, uSd: { value: 0 }, uHL: { value: new THREE.Vector3(-0.23, -ZAVES - 0.12, 0.1) }, uHR: { value: new THREE.Vector3(0.23, -ZAVES - 0.12, 0.1) }, uTl: { value: 0.17 - 0.012 * (t.stup || 1) }, uT: { value: 0 }, uV: { value: 0.15 }, uD: { value: 1 }, uBL: { value: 0 }, uBR: { value: 0 }, uZ: { value: 0 }, uZs: { value: 1 }, uN: { value: 1 }, uF: { value: 1 }, uK: { value: 0 }, uG: { value: -1e3 }, uS: { value: 0 } });
function napoj(mat, U, druh, lahke) {
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, U); if (druh === 2) { sh.vertexShader = 'uniform float uSd;\n' + sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position * step( 0.5, uSd );'); return; } // časti, ktoré vidí len sediaci pilot z očí
    sh.vertexShader = TVAR + sh.vertexShader;
    if (druh) sh.vertexShader = sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3( 0.0, 0.0, 1.0 );').replace('#include <begin_vertex>', SNURA);
    else {
      sh.vertexShader = 'varying vec3 vSU; varying float vDet;\n' + sh.vertexShader.replace('#include <beginnormal_vertex>', 'vec3 pP = padak( position.x, position.y, position.z ); vec3 objectNormal = normalize( cross( padak( position.x, position.y + 0.012, position.z ) - pP, padak( position.x + 0.004, position.y, position.z ) - pP ) ) * position.z;').replace('#include <begin_vertex>', 'vec3 transformed = pP; vSU = position;').replace('#include <project_vertex>', '#include <project_vertex>\nvDet = 1.0 - smoothstep( 60.0, 220.0, - mvPosition.z );');
      sh.fragmentShader = sh.fragmentShader.replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\nreflectedLight.indirectDiffuse += diffuseColor.rgb * 0.3;'); // látka presvitá, spodok nie je čierny
      if (!lahke) sh.fragmentShader = 'uniform float uNB; varying vec3 vSU; varying float vDet;\n' + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n' + DETAIL);
    }
  };
  mat.customProgramCacheKey = () => 'padák' + druh + (lahke ? 'l' : ''); return mat;
}
/** materiál plachty alebo šnúr; kópia (robí si ju kokpit) ostáva napojená na tie isté hodnoty */
export class PadakMat extends THREE.MeshLambertMaterial {
  /** druh: 0 plachta, 1 šnúry, 2 časť viditeľná len z očí sediaceho pilota */
  constructor(p, U, druh = 0, lahke = false) { super(p); this.pU = U; this.pS = +druh; this.pL = lahke; if (U) napoj(this, U, this.pS, lahke); }
  copy(m) { super.copy(m); this.pU = m.pU; this.pS = m.pS; this.pL = m.pL; if (m.pU) napoj(this, m.pU, m.pS, m.pL); return this; }
}
/** farba bodu plachty: f = [hlavná, pás, konce] */
function farba(s, u, f, C) { const a = Math.abs(s); return C.setHex(a > 0.8 ? f[2] : u < 0.16 + 0.1 * (1 - a) || (a > 0.36 && a < 0.46) ? f[1] : f[0]); }
function tvary(f, t, lahke) {
  const K = t.kom, ns = K * (K > 60 ? 2 : K < 20 ? 8 : 4) / (lahke && K >= 20 ? 2 : 1), nu = lahke ? 9 : 14, pos = [], col = [], idx = [], C = new THREE.Color();
  for (const k of [1, -1]) { const z = pos.length / 3; for (let i = 0; i <= ns; i++) for (let j = 0; j <= nu; j++) { const s = (i / ns) * 2 - 1, u = (j / nu) ** 1.4; pos.push(s, u, k); farba(s, u, f, C); if (k < 0) C.multiplyScalar(0.92); col.push(C.r, C.g, C.b); }
    for (let i = 0; i < ns; i++) for (let j = 0; j < nu; j++) { const a = z + i * (nu + 1) + j, b = a + nu + 1; if (k > 0) idx.push(a, a + 1, b, b, a + 1, b + 1); else idx.push(a, b, a + 1, b, b + 1, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, -3, 0), 9);
  // šnúry sú úzke pásiky: poloha = (s, u, t), bod leží na spojnici spony (t = 0) a miesta (s, u) na spodku plachty (t = 1); uv = (polovica šírky so znamienkom strany, druh: 0 šnúra, 1 brzda z ruky, 2 popruh od karabíny)
  const lp = [], lu = [], lc = [], li = [], pas = (s, u, t0, s2, u2, t1, w, druh, c) => { const n = lp.length / 3; C.setHex(c); for (const [a, b, q] of [[s, u, t0], [s2, u2, t1]]) for (const k of [-1, 1]) { lp.push(a, b, q); lu.push(k * w, druh); lc.push(C.r, C.g, C.b); } li.push(n, n + 1, n + 2, n + 2, n + 1, n + 3); };
  const st = t.stup || 1, rady = K < 20 ? [0.07, 0.3, 0.58, 0.85] : st >= 4 ? [0.1, 0.48] : [0.07, 0.3, 0.58], rebra = []; for (let i = 0; i <= K; i++) { const s = (2 * i - K) / K; if (s > 0.001 && s < 0.985) rebra.push(s); }
  const nA = Math.min(lahke ? 6 : 12, rebra.length), ZLTA = 0xd9a21b;
  for (const k of [-1, 1]) {
    const S = []; for (let i = 0; i < nA; i++) S.push(k * rebra[Math.floor((i + 0.5) * rebra.length / nA)]);
    rady.forEach((u, ri) => { const c = ri ? 0x34383e : 0xb4372e; /* predný rad býva červený */ pas(k, u, 0, k, u, 1, 0.012, 2, ri ? 0x1b1d21 : 0x7a1f1c);
      if (S.length < 6) { for (const s of S) pas(s, u, 0, s, u, 1, 0.004, 0, c); return; } // starý padák: každá šnúra ide až dolu
      const mid = []; for (let i = 0; i < S.length; i += 2) { const b = S[i + 1] ?? S[i], m = (S[i] + b) / 2; mid.push(m); pas(m, u, 0.74, S[i], u, 1, 0.003, 0, c); if (b !== S[i]) pas(m, u, 0.74, b, u, 1, 0.003, 0, c); }
      for (let i = 0; i < mid.length; i += 2) { const b = mid[i + 1] ?? mid[i], m = (mid[i] + b) / 2; pas(m, u, 0.45, mid[i], u, 0.74, 0.004, 0, c); if (b !== mid[i]) pas(m, u, 0.45, b, u, 0.74, 0.004, 0, c); pas(m, u, 0, m, u, 0.45, 0.005, 0, c); } });
    pas(k * 0.985, 0.3, 0, k * 0.985, 0.3, 1, 0.003, 0, 0x34383e); // šnúra ku koncu krídla
    const B = [0.2, 0.35, 0.5, 0.64, 0.78, 0.92].map((x) => k * x), bm = k * 0.56; for (let i = 0; i < 6; i += 2) { const m = (B[i] + B[i + 1]) / 2; pas(m, 1, 0.7, B[i], 1, 1, 0.003, 1, ZLTA); pas(m, 1, 0.7, B[i + 1], 1, 1, 0.003, 1, ZLTA); pas(bm, 1, 0.38, m, 1, 0.7, 0.003, 1, ZLTA); } pas(bm, 1, 0, bm, 1, 0.38, 0.004, 1, ZLTA); // brzda: vejár od odtokovej hrany do ruky
  }
  const l = new THREE.BufferGeometry(); l.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); l.setAttribute('uv', new THREE.Float32BufferAttribute(lu, 2)); l.setAttribute('color', new THREE.Float32BufferAttribute(lc, 3)); l.setIndex(li); l.boundingSphere = g.boundingSphere; return { g, l };
}
/** plachta so šnúrami: { G, U, daj(dt) }. Hodnoty v U mení let (brzdy, turbulencia, zaklopenie, štart). */
export class PadakPlachta {
  /** lahke = telefón a slabá grafika: menej bodov, bez švov */
  constructor(f = [0xe8541e, 0xf4f4ef, 0x1f3f7a], tvar = TVAR0, lahke = false) {
    const t = tvary(f, { ...TVAR0, ...tvar }, lahke); this.U = padakU({ ...TVAR0, ...tvar }); this.G = new THREE.Group();
    this.pl = new THREE.Mesh(t.g, new PadakMat({ vertexColors: true, side: THREE.DoubleSide }, this.U, 0, lahke)); this.sn = new THREE.Mesh(t.l, new PadakMat({ vertexColors: true, side: THREE.DoubleSide }, this.U, 1)); this.pl.castShadow = true; this.G.add(this.pl, this.sn);
  }
  daj(dt) { this.U.uT.value = (this.U.uT.value + dt) % 600; }
  uprac() { for (const m of [this.pl, this.sn]) { m.geometry.dispose(); m.material.dispose(); } }
}
