// Tiene slnka. Normálne sú v troch pásmach (jemné pri kamere, hrubšie ďalej) a okraj tieňa sa rozostruje so vzdialenosťou od predmetu ako v skutočnosti;
// nízke sú jedna jednoduchá mapa. Pásma sú pomocné svetlá bez jasu, ich mapy číta prvé svetlo (slnko) cez upravené časti shaderov three.js.
import * as THREE from 'three';
import { oci } from './lenive.js';

const DALEKO = 700, SLNKO = 0.0125; // hĺbka tieňovej kamery v m; koľko metrov rozostrenia pripadne na meter vzdialenosti predmetu od tieňa
const C = THREE.ShaderChunk;
/* shadowRadius určuje spôsob: 1 a viac = jednoduchý, 0 = mäkší, medzi tým = rozostrenie podľa vzdialenosti (šírka v mape na jednotku hĺbky) */
const FUNKCIA = /* glsl */`
	vec2 mytnSklon( vec3 c ) { // o koľko sa mení hĺbka plochy v mape: bez toho by si šikmá plocha tienila sama
		vec3 a = dFdx( c ), b = dFdy( c ); float d = a.x * b.y - a.y * b.x; return abs( d ) < 1e-14 ? vec2( 0.0 ) : vec2( b.y * a.z - a.y * b.z, a.x * b.z - b.x * a.z ) / d;
	}
	float mytnBod( sampler2D m, vec2 uv, float z ) { return step( z, unpackRGBAToDepth( texture2D( m, uv ) ) ); }
	float mytnStyri( sampler2D m, vec2 n, vec2 uv, float z ) {
		vec2 t = 1.0 / n, f = fract( uv * n + 0.5 ), p = ( floor( uv * n + 0.5 ) - 0.5 ) * t;
		return mix( mix( mytnBod( m, p, z ), mytnBod( m, p + vec2( t.x, 0.0 ), z ), f.x ), mix( mytnBod( m, p + vec2( 0.0, t.y ), z ), mytnBod( m, p + t, z ), f.x ), f.y );
	}
	float mytnTien( sampler2D m, vec2 n, float sila, float bias, float r, vec3 c, vec2 g ) {
		if ( sila <= 0.0 || c.x <= 0.0 || c.x >= 1.0 || c.y <= 0.0 || c.y >= 1.0 || c.z >= 1.0 ) return 1.0;
		float t = 1.0 / n.x, z = c.z + bias, s = 0.0;
		if ( r > 0.999 ) return mix( 1.0, mytnStyri( m, n, c.xy, z ), sila );
		if ( r <= 0.0 ) {
			for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i < 2 ? - 0.75 : 0.75, i == 0 || i == 2 ? - 0.75 : 0.75 ) * t; s += mytnStyri( m, n, c.xy + o, z + clamp( dot( g, o ), - 0.0008, 0.0008 ) ); }
			return mix( 1.0, s * 0.25, sila );
		}
		float R = r * 0.04 + 2.0 * t, a = 6.2831853 * fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ), b = 0.0, k = 0.0;
		for ( int i = 0; i < 10; i ++ ) { // čo a ako ďaleko tieni
			float q = float( i ), u = a + q * 2.39996323; vec2 o = R * sqrt( ( q + 0.5 ) * 0.1 ) * vec2( cos( u ), sin( u ) ); float h = unpackRGBAToDepth( texture2D( m, c.xy + o ) );
			if ( h < z + clamp( dot( g, o ), - 0.0015, 0.0015 ) ) { b += h; k += 1.0; }
		}
		if ( k < 0.5 ) return 1.0;
		float w = clamp( ( z - b / k ) * r, 1.3 * t, R * 1.6 );
		if ( w < 2.2 * t ) { // ostrý okraj: vyhladený bez zrna
			for ( int i = 0; i < 4; i ++ ) { vec2 o = vec2( i < 2 ? - 0.75 : 0.75, i == 0 || i == 2 ? - 0.75 : 0.75 ) * t; s += mytnStyri( m, n, c.xy + o, z + clamp( dot( g, o ), - 0.0005, 0.0005 ) ); }
			return mix( 1.0, s * 0.25, sila );
		}
		for ( int i = 0; i < 18; i ++ ) { float q = float( i ), u = a + q * 2.39996323; vec2 o = w * sqrt( ( q + 0.5 ) / 18.0 ) * vec2( cos( u ), sin( u ) ); s += mytnBod( m, c.xy + o, z + clamp( dot( g, o ), - 0.0015, 0.0015 ) ); }
		return mix( 1.0, s / 18.0, sila );
	}
	float mytnKraj( vec2 c ) { vec2 q = min( c, 1.0 - c ); return min( q.x, q.y ); }
`;
{ // getShadow pre smerové a bodové svetlá
  const p = C.shadowmap_pars_fragment, i = p.indexOf('float getShadow('), j = p.indexOf('vec2 cubeToUV('); if (i < 0 || j < 0) throw new Error('tiene: iná verzia three.js');
  C.shadowmap_pars_fragment = p.slice(0, i) + FUNKCIA + `
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		vec3 c = shadowCoord.xyz / shadowCoord.w; return mytnTien( shadowMap, shadowMapSize, shadowIntensity, shadowBias, shadowRadius, c, mytnSklon( c ) );
	}
	` + p.slice(j);
  const S = (n) => `mytnTien( directionalShadowMap[ ${n} ], directionalLightShadows[ ${n} ].shadowMapSize, directionalLightShadows[ ${n} ].shadowIntensity, directionalLightShadows[ ${n} ].shadowBias, directionalLightShadows[ ${n} ].shadowRadius, tC${n}, tG${n} )`;
  const L = C.lights_fragment_begin, zac = 'getDirectionalLightInfo( directionalLight, directLight );', re = 'RE_Direct( directLight, geometryPosition', a = L.indexOf(zac), b = L.indexOf(re, a), kon = L.indexOf(';', b) + 1; if (a < 0 || b < 0) throw new Error('tiene: iná verzia three.js');
  const stary = L.slice(a, kon), pred = L.lastIndexOf('#pragma unroll_loop_start', a), tien = stary.match(/directLight\.color \*= .*?;/)[0];
  C.lights_fragment_begin = L.slice(0, pred) + `
	float mytnS = 1.0;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	if ( receiveShadow ) {
		vec3 tC0 = vDirectionalShadowCoord[ 0 ].xyz; vec2 tG0 = mytnSklon( tC0 ); float tK = smoothstep( 0.0, 0.07, mytnKraj( tC0.xy ) ) * step( tC0.z, 0.999 ); /* z výšky je zem za koncom pásma pri kamere, tieň dá ďalšie pásmo */
		#if NUM_DIR_LIGHT_SHADOWS > 1
		vec3 tC1 = vDirectionalShadowCoord[ 1 ].xyz; vec2 tG1 = mytnSklon( tC1 ); float tL = smoothstep( 0.0, 0.07, mytnKraj( tC1.xy ) ) * step( tC1.z, 0.999 );
		#if NUM_DIR_LIGHT_SHADOWS > 2
		vec3 tC2 = vDirectionalShadowCoord[ 2 ].xyz; vec2 tG2 = mytnSklon( tC2 );
		if ( tL < 1.0 ) mytnS = mix( 1.0, ${S(2)}, smoothstep( 0.0, 0.1, mytnKraj( tC2.xy ) ) );
		#endif
		if ( tL > 0.0 && tK < 1.0 ) mytnS = mix( mytnS, ${S(1)}, tL );
		#endif
		if ( tK > 0.0 ) mytnS = mix( mytnS, ${S(0)}, tK );
	}
	#endif
	` + L.slice(pred, a) + '#if UNROLLED_LOOP_INDEX == 0 || UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS\n' + stary.replace(tien, 'directLight.color *= UNROLLED_LOOP_INDEX == 0 ? mytnS : 1.0;') + '\n#endif' + L.slice(kon);
}

/** pásma podľa kvality: [polovica šírky v m, veľkosť mapy]; r = spôsob rozostrenia */
const PASMA = {
  norm: { low: [[[50, 2048]], 0], mid: [[[32, 2048], [125, 2048]], 0], high: [[[30, 4096], [140, 4096]], 1], full: [[[26, 4096], [100, 4096], [600, 4096]], 1], ultra: [[[26, 4096], [105, 4096], [600, 4096]], 1] },
  niz: { low: [[[50, 1024]], 2], mid: [[[60, 1024]], 2], high: [[[75, 2048]], 2], full: [[[75, 2048]], 2] },
};
/** ms medzi obnoveniami pásiem: z kabíny a pri pohľade zvonka (tam blízky tieň vlaku v každej snímke) */
const DNU = [14, 42, 110], VONKU = [0, 25, 80];
export class Tiene {
  constructor(scene, sun) { this.sun = sun; this.scene = scene; this.L = [sun]; this.sila = 1; this.mesiac = false; this.P = []; this.v = new THREE.Vector3(); this.r = new THREE.Vector3(); this.u = new THREE.Vector3(); this.f = new THREE.Vector3(); this.g = new THREE.Vector3(); this.zem = null; }
  /** rezim = vyp, niz alebo norm; kval = low až full */
  nastav(rezim, kval, naj = 4096) {
    const [P, r] = rezim === 'vyp' ? [[], 0] : PASMA[rezim][kval] || PASMA[rezim].full; this.P = P.map(([h, m]) => ({ h, m: Math.min(m, naj), d: DALEKO * Math.max(1, h / 330) })); /* d = hĺbka, širšie pásmo potrebuje svetlo ďalej */ while (this.L.length < P.length) { const l = new THREE.DirectionalLight(0xffffff, 0); this.L.push(l); }
    this.L.forEach((l, i) => {
      const p = this.P[i], s = l.shadow, c = s.camera; l.castShadow = !!p; if (i) { if (p) this.scene.add(l, l.target); else this.scene.remove(l, l.target); } if (s.map) { s.map.dispose(); s.map = null; } if (!p) return; const t = (p.t = 2 * p.h / p.m);
      s.mapSize.set(p.m, p.m); c.left = c.bottom = -p.h; c.right = c.top = p.h; c.near = 1; c.far = p.d; c.updateProjectionMatrix(); s.radius = r === 1 ? SLNKO * (p.d - 1) / (2 * p.h) : r === 2 ? 1 : 0; s.bias = -(0.02 + t * (r === 1 ? 0.5 : 1.2)) / (p.d - 1); s.normalBias = 0.01 + t * (r === 1 ? 1 : 1.6); s.autoUpdate = false; s.needsUpdate = true;
    });
  }
  /** z výšky vidno väčší kus zeme, posledné pásmo sa preto rozšíri */
  sirka(p, s, k) { const h0 = p.h0 || (p.h0 = p.h), m = k * h0 / p.h, c = s.camera; p.sk = k; p.h = h0 * k; p.t *= m; c.left = c.bottom = -p.h; c.right = c.top = p.h; c.updateProjectionMatrix(); if (s.radius > 0 && s.radius < 1) s.radius /= m; s.bias *= m; s.normalBias *= m; p.cas = 0; }
  /** výška kamery nad zemou v m; zem(x, z) nastaví hra */
  nadZemou(p) { const y = this.zem ? this.zem(p.x, p.z) : null; return y === null || y === undefined ? 0 : p.y - y; }
  get zap() { return this.P.length > 0; }
  /** každý snímok: pásma idú s kamerou po celých bodoch mapy, aby sa okraje nechveli; vonku = pohľad na vlak zvonka */
  krok(cam, dir, vonku) {
    if (!this.P.length) return; oci(cam); const { v, r, u } = this, f = cam.getWorldDirection(this.f).setY(0).normalize(); r.set(0, 1, 0).cross(dir).normalize(); u.copy(dir).cross(r); const t = performance.now(), D = vonku ? VONKU : DNU, m = this.mesiac ? 2.4 : 1; /* slabé tiene od mesiaca stačí obnovovať redšie */ let raz = false; // najviac jedno vzdialené pásmo v jednej snímke, inak by každá ôsma bola dvakrát dlhšia
    const nad = this.nadZemou(cam.position), sk = nad > 300 ? 1.7 : nad > 150 ? 1.35 : 1; const dn = (i) => i && nad > 60 ? Math.max(D[i], 130) : D[i]; /* z výšky stačia tiene na zemi obnoviť 7-krát za sekundu, ušetrí to kreslenia */
    this.P.forEach((p, i) => {
      const l = this.L[i], s = l.shadow; if (i && i === this.P.length - 1 && (p.sk || 1) !== sk) this.sirka(p, s, sk); s.intensity = this.sila; if (this.sila <= 0) return; if (s.map && p.cas && t - p.cas < dn(i) * m * (this.setri && i ? 2 : 1) - 2) return; if (i && s.map) { if (raz && t - p.cas < dn(i) * m * 2) return; raz = true; } p.cas = t; /* podľa času, nie podľa snímok: pri 120 FPS netreba tiene kresliť štyrikrát častejšie ako pri 30 */
      if (i && nad > 60) { /* let a pohľad z diaľky: pásmo leží na zemi tam, kam kamera hľadí, inak by domy dolu nemali tiene */ const g = cam.getWorldDirection(this.g), dole = Math.max(0.05, -g.y), vpred = Math.min(p.h * 0.9, nad * Math.hypot(g.x, g.z) / dole); v.copy(cam.position).addScaledVector(f, vpred); v.y -= nad; } else { v.copy(cam.position).addScaledVector(f, p.h * 0.62); v.y -= 2; } const a = Math.round(v.dot(r) / p.t) * p.t, b = Math.round(v.dot(u) / p.t) * p.t, c = Math.round(v.dot(dir)); l.target.position.copy(r).multiplyScalar(a).addScaledVector(u, b).addScaledVector(dir, c); l.position.copy(dir).multiplyScalar(p.d / 2).add(l.target.position); l.updateMatrixWorld(); l.target.updateMatrixWorld(); s.needsUpdate = true;
    });
  }
}
