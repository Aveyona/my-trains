// Tma v tuneli. Denné svetlo (slnko, obloha aj jej odraz) slabne s hĺbkou od portálu, každý bod si to počíta sám: pri portáli je prechod plynulý,
// cez portál vidno svetlú krajinu a zvonku tmavý otvor. Osvetlené zostane len to, na čo dosvieti reflektor alebo lampa.
// Poloha tunela pri kamere sa do všetkých osvetlených materiálov dostáva cez hodnoty svetelnej sondy (lightProbe, 9 vektorov), ktorú hra inak nepoužíva.
import * as THREE from 'three';
import './hmla.js'; // najprv zmení výpočet hmly, tma ho potom doplní

const N = 6, SIRKA = 8.6, HLBKA = 6; // počet bodov osi; m od osi (aj dvojkoľajný tunel); v tejto hĺbke je polovica denného svetla
/** podiel denného svetla v hĺbke h metrov od portálu */
export const denne = (h) => (h <= 0 ? 1 : 1 / (1 + (h / HLBKA) ** 3));
{
  const C = THREE.ShaderChunk, zmen = (k, a, b) => { if (!C[k].includes(a)) throw new Error('tma: iná verzia three.js, ' + k); C[k] = C[k].replace(a, b); };
  // sonda 0–5 = body osi, 6 = (stred x, stred z, polomer kruhu okolo celej osi: čo je mimo neho, ďalej nepočíta), 7 = (počet bodov, zosilnenie reflektora, tma pri kamere), 8 = (na začiatku je portál 1 + na konci je portál 2, poprašok snehu 0–1 na strechách vozidiel, najmenej svetla pri pohľade zvonku)
  C.lights_pars_begin = `#if defined( USE_LIGHT_PROBES )
	#define MYTN_TMA
#endif
float mytnDen = 1.0;
` + C.lights_pars_begin + `
#ifdef MYTN_TMA
void mytnTunel( vec3 mv ) {
#ifndef MYTN_VON // zem a čelný múr portálu sú vždy vonku
	int n = int( lightProbe[ 7 ].x + 0.5 ); if ( n < 2 ) return;
	vec3 p = cameraPosition + mv * mat3( viewMatrix ), a = lightProbe[ 0 ], b; if ( distance( p.xz, lightProbe[ 6 ].xy ) > lightProbe[ 6 ].z ) return; float d = 1e9, s = 0.0, sN = 0.0, yN = 0.0;
	for ( int i = 1; i < ${N}; i ++ ) {
		if ( i >= n ) break; b = i == 1 ? lightProbe[ 1 ] : i == 2 ? lightProbe[ 2 ] : i == 3 ? lightProbe[ 3 ] : i == 4 ? lightProbe[ 4 ] : lightProbe[ 5 ];
		vec3 u = b - a; float L = max( length( u.xz ), 0.01 ), k = dot( p.xz - a.xz, u.xz ) / ( L * L ), c = clamp( k, 0.0, 1.0 ), e = distance( p.xz, a.xz + u.xz * c );
		if ( e < d ) { d = e; sN = s + L * ( i == 1 ? min( k, 1.0 ) : i == n - 1 ? max( k, 0.0 ) : c ); yN = a.y + u.y * c; }
		s += L; a = b;
	}
	float h = min( mod( lightProbe[ 8 ].x, 2.0 ) > 0.5 ? sN : 1e4, lightProbe[ 8 ].x > 1.5 ? s - sN : 1e4 );
	if ( h > 0.0 && d < ${SIRKA} + ( h > 1e3 ? 6.0 : 0.0 ) && p.y > yN - 3.0 ) mytnDen = mix( max( lightProbe[ 8 ].z, 1.0 / ( 1.0 + h * h * h * ${(1 / HLBKA ** 3).toFixed(6)} ) ), 1.0, smoothstep( 7.8, 8.6, p.y - yN ) );
#endif
}
#endif
`;
  zmen('lights_pars_begin', 'light.color = directionalLight.color;', 'light.color = directionalLight.color * mytnDen;');
  C.lights_fragment_begin = '#ifdef MYTN_TMA\n\tmytnTunel( - vViewPosition );\n#endif\n' + C.lights_fragment_begin;
  zmen('lights_fragment_begin', 'irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );', '');
  const Z = 'getSpotLightInfo( spotLight, geometryPosition, directLight );'; zmen('lights_fragment_begin', Z, Z + '\n#ifdef MYTN_TMA\n\t\tdirectLight.color *= mix( lightProbe[ 7 ].y, 1.0, mytnDen );\n#endif');
  C.lights_fragment_end = `#ifdef MYTN_TMA
	#if defined( RE_IndirectDiffuse )
		irradiance *= mytnDen; iblIrradiance *= mytnDen;
	#endif
	#if defined( RE_IndirectSpecular )
		radiance *= mytnDen; clearcoatRadiance *= mytnDen;
	#endif
#endif
` + C.lights_fragment_end;
  zmen('fog_fragment', '	gl_FragColor.rgb = mix(', '	#ifdef MYTN_TMA\n		fogFactor *= mix( 1.0, mytnDen, lightProbe[ 7 ].z );\n	#endif\n	gl_FragColor.rgb = mix(');
}

// Poprašok snehu na strechách vlakov a iných kovových vozidiel: pridáva sa do spoločného shadera lesklých materiálov, preto netreba meniť materiály vozidiel.
// Šum je v súradniciach vozidla, aby po idúcom vlaku neplával. Krajina a stanice majú vlastný sneh (MYTN_SNEH), kabína zvnútra sondu nemá.
for (const k of ['physical', 'standard']) {
  const S = THREE.ShaderLib[k], m = (t, a, b) => { if (!t.includes(a)) throw new Error('poprašok: iná verzia three.js'); return t.replace(a, b); };
  S.vertexShader = m(m(S.vertexShader, 'void main() {', 'varying vec3 vPopras;\nvoid main() {'), '#include <begin_vertex>', '#include <begin_vertex>\n\tvPopras = position;');
  S.fragmentShader = m(m(S.fragmentShader, 'void main() {', `varying vec3 vPopras;
#if defined( MYTN_TMA ) && ! defined( MYTN_SNEH )
float mytnPh( vec2 p ) { p = fract( p * vec2( 0.1031, 0.1030 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x ); }
float mytnPn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mytnPh( i ), mytnPh( i + vec2( 1, 0 ) ), f.x ), mix( mytnPh( i + vec2( 0, 1 ) ), mytnPh( i + vec2( 1, 1 ) ), f.x ), f.y ); }
#endif
void main() {`), '#include <lights_physical_fragment>', `#if defined( MYTN_TMA ) && ! defined( MYTN_SNEH )
	if ( lightProbe[ 8 ].y > 0.02 && metalness > 0.02 && metalness < 0.6 ) {
		float pY = inverseTransformDirection( normal, viewMatrix ).y; if ( pY > 0.4 ) {
			float pT = 1.02 - 1.1 * lightProbe[ 8 ].y, pK = smoothstep( 0.4, 0.88, pY ) * smoothstep( pT, pT + 0.3, mytnPn( vPopras.xz * vec2( 1.7, 0.55 ) ) * 0.6 + mytnPn( vPopras.xz * vec2( 6.0, 3.1 ) + 7.0 ) * 0.4 );
			diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.76, 0.81, 0.88 ), pK * 0.92 ); roughnessFactor = mix( roughnessFactor, 0.95, pK ); metalnessFactor *= 1.0 - pK;
		}
	}
#endif
#include <lights_physical_fragment>`);
}

export class Tma {
  constructor(scene, net) { this.net = net; this.sonda = new THREE.LightProbe(); this.c = this.sonda.sh.coefficients; scene.add(this.sonda); this.t = 0; this.vonku = 0; /* pohľad na vlak zvonku: slabé svetlo, aby bolo vidno obrys vlaku */ this.p = new THREE.Vector3(1e9, 0, 0); this.P = []; this.L = []; }
  /** tunely načítaných koľají: hrana, od, do a body po 60 m */
  zoznam() {
    const n = this.net, k = n.list.length + ':' + (n.list.length ? n.list[n.list.length - 1].i : 0); if (k === this.k) return; this.k = k; this.L = [];
    for (const E of n.list) for (const [a, b] of E.tu || []) { const B = []; for (let i = 0, m = Math.max(1, Math.ceil((b - a) / 60)); i <= m; i++) { const s = a + (b - a) * i / m, q = n.at(E.i, s); B.push([q.x, q.z, s]); } this.L.push({ e: E.i, a, b, B }); }
  }
  /** os tunela od (e, s) jedným smerom po portál, najviac 1,5 km; kúsky v rôznych hranách sa spoja */
  smer(e, s, d) {
    const n = this.net, O = []; let l = 0;
    for (let k = 0; k < 12; k++) {
      const E = n.edges[e], q = E && E.tu.find((w) => s >= w[0] - 1 && s <= w[1] + 1); if (!q) return { O, portal: O.length > 0 }; const kon = d > 0 ? q[1] : q[0];
      for (;;) { const p = n.at(e, s); O.push(new THREE.Vector3(p.x, n.y(e, s), p.z)); if (Math.abs(kon - s) < 0.01) break; const o = Math.min(15, Math.abs(kon - s)); s += d * o; l += o; if (l > 1500) return { O, portal: false }; }
      if (d > 0 ? kon < E.len - 1 : kon > 1) return { O, portal: true };
      const v = (n.links.get(e * 2 + (d > 0 ? 1 : 0)) || [])[0]; if (v === undefined) return { O, portal: E.rz !== 600 /* banská chodba končí v skale */ }; e = v >> 1; const F = n.edges[e]; if (!F) return { O, portal: false }; d = v & 1 ? -1 : 1; s = v & 1 ? F.len : 0;
    }
    return { O, portal: false };
  }
  /** menej bodov: tetiva sa od osi odchýli najviac o 1,2 m */
  static riedko(O) {
    const R = [O[0]]; let a = 0; for (let i = 2; i < O.length; i++) { const A = O[a], B = O[i], ux = B.x - A.x, uz = B.z - A.z, l = Math.hypot(ux, uz) || 1; let zle = false; for (let j = a + 1; j < i && !zle; j++) { const k = (j - a) / (i - a); zle = Math.abs((O[j].x - A.x) * uz - (O[j].z - A.z) * ux) / l > 1.2 || Math.abs(O[j].y - A.y - (B.y - A.y) * k) > 1; } if (zle) { R.push(O[i - 1]); a = i - 1; } }
    if (O.length > 1) R.push(O[O.length - 1]); return R;
  }
  najdi(p) {
    this.zoznam(); let b = null, bd = 900; for (const t of this.L) for (const q of t.B) { const d = Math.hypot(q[0] - p.x, q[1] - p.z); if (d < bd) { bd = d; b = [t, q[2]]; } } this.P.length = 0; if (!b) return;
    const [t, s0] = b; let s = s0, m = 1e9; for (let i = -30; i <= 30; i += 5) { const w = Math.min(t.b, Math.max(t.a, s0 + i)), q = this.net.at(t.e, w), d = Math.hypot(q.x - p.x, q.z - p.z); if (d < m) { m = d; s = w; } }
    const A = this.smer(t.e, s, -1), B = this.smer(t.e, s, 1), X = Tma.riedko(A.O), Y = Tma.riedko(B.O); let x = Math.min(X.length - 1, 2), y = Math.min(Y.length - 1, N - 1 - x); x = Math.min(X.length - 1, N - 1 - y);
    this.P = [...X.slice(1, x + 1).reverse(), ...Y.slice(0, y + 1)]; if (this.P.length < 2) { this.P.length = 0; return; } this.z = A.portal && x === X.length - 1; this.o = B.portal && y === Y.length - 1;
  }
  /** koľko denného svetla je v bode */
  den(p) {
    const P = this.P; if (P.length < 2) return 1; let d = 1e9, s = 0, sN = 0, yN = 0; for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], ux = b.x - a.x, uz = b.z - a.z, L = Math.hypot(ux, uz) || 0.01, k = ((p.x - a.x) * ux + (p.z - a.z) * uz) / (L * L), c = Math.min(1, Math.max(0, k)), e = Math.hypot(p.x - a.x - ux * c, p.z - a.z - uz * c); if (e < d) { d = e; sN = s + L * (i === 1 ? Math.min(k, 1) : i === P.length - 1 ? Math.max(k, 0) : c); yN = a.y + (b.y - a.y) * c; } s += L; }
    return d < SIRKA && p.y > yN - 3 && p.y < yN + 8 ? denne(Math.min(this.z ? sN : 1e4, this.o ? s - sN : 1e4)) : 1;
  }
  krok(cam, noc, biela) {
    const p = cam.position, t = performance.now(); if (t - this.t > 700 || this.p.distanceToSquared(p) > 625) { this.t = t; this.p.copy(p); this.najdi(p); }
    const C = this.c, P = this.P; for (let i = 0; i < N; i++) if (P[i]) C[i].copy(P[i]); if (P.length > 1) { let x = 0, z = 0, r = 0; for (const q of P) { x += q.x / P.length; z += q.z / P.length; } for (const q of P) r = Math.max(r, Math.hypot(q.x - x, q.z - z)); C[6].set(x, z, r + 12 + (this.z && this.o ? 0 : 400)); } this.kam = this.den(p);
    C[7].set(P.length, 1050 / (20 + noc * 1500 * (1 - 0.65 * biela)), 1 - this.kam); C[8].set((this.z ? 1 : 0) + (this.o ? 2 : 0), this.popras || 0, this.vonku ? (this.net.podz ? 0.2 : 0.025) * (1 + noc * 2) : 0);
  }
}
/** jediná tma v hre: zakladá ju svet, hodnoty jej dáva obloha */
export const TMA = { t: null }; export const tmaV = (p) => (TMA.t ? 1 - TMA.t.den(p) : 0);
