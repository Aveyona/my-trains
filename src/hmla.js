// Hmla podľa výšky: obyčajná hmla v diaľke a k nej vrstva, ktorá leží pri dne doliny a nad riekou a do výšky redne. Kopce z nej vyčnievajú.
// Hodnoty idú do všetkých materiálov cez obyčajnú hmlu three.js (Fog): near = mínus hustota v diaľke, far = výška dna a hustota vrstvy v jednom čísle.
import * as THREE from 'three';

export const VRSTVA = 26; // o koľko metrov vyššie je vrstva 2,7-krát redšia
const NAJ = 0.02, C = THREE.ShaderChunk, med = (a, b, x) => THREE.MathUtils.smoothstep(x, a, b);
C.fog_pars_vertex = '#ifdef USE_FOG\n\tvarying float vFogDepth;\n\tvarying float vFogVyska;\n#endif\n';
C.fog_vertex = '#ifdef USE_FOG\n\tvFogDepth = - mvPosition.z; vFogVyska = dot( viewMatrix[ 1 ].xyz, mvPosition.xyz );\n#endif\n';
C.fog_pars_fragment = '#ifdef USE_FOG\n\tuniform vec3 fogColor;\n\tvarying float vFogDepth;\n\tvarying float vFogVyska;\n\tuniform float fogNear;\n\tuniform float fogFar;\n#endif\n';
C.fog_fragment = `#ifdef USE_FOG
	float fogFactor;
	if ( fogNear < 0.0 ) {
		float mytnO = fogNear * fogNear * vFogDepth * vFogDepth, mytnD = fract( fogFar );
		if ( mytnD > 0.002 ) { // súčet vrstvy pozdĺž pohľadu
			float a = max( ( cameraPosition.y - floor( fogFar ) * 0.25 + 2000.0 ) / ${VRSTVA.toFixed(1)}, - 0.5 ), b = max( a + vFogVyska / ${VRSTVA.toFixed(1)}, - 0.5 ), u = b - a;
			mytnO += mytnD * ${NAJ} * vFogDepth * ( abs( u ) < 0.02 ? exp( - a ) : ( exp( - a ) - exp( - b ) ) / u );
		}
		fogFactor = 1.0 - exp( - mytnO );
	} else fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	gl_FragColor.rgb = mix( all( greaterThanEqual( gl_FragColor.rgb, vec3( 0.0 ) ) ) ? gl_FragColor.rgb : vec3( 0.0 ), fogColor, fogFactor );
#endif
`;

export const HMLA = { land: null };
export class Hmla {
  constructor(farba) { this.f = new THREE.Fog(farba, -0.00005, 0); this.y = null; this.t = 0; this.d = 0; this.T = 0; }
  /** výška dna doliny do 1 km od kamery: nízka hodnota z bodov okolo, nie úplné minimum, aby nerozhodla jedna jama */
  dno(p) { const L = HMLA.land, V = []; if (!L) return null; for (const r of [120, 300, 600, 950]) for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + r, y = L.y(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r, null); if (y !== null && isFinite(y)) V.push(y); } if (V.length < 12) return null; V.sort((a, b) => a - b); return V[Math.floor(V.length * 0.08)]; }
  /** dno širokej doliny pre inverziu: nízka hodnota z výšok mapy do 6 km, aj keď je kamera na kopci; dlaždice mapy sú načítané do 36 km na každom zariadení */
  dolina(p) { const T = HMLA.land && HMLA.land.t, V = []; if (!T) return null; for (const r of [0, 800, 1700, 2800, 4200, 6000]) for (let i = 0; i < (r ? 12 : 1); i++) { const a = i / 12 * 6.283 + r, u = Math.floor(T.tx(p.x + Math.cos(a) * r, 10) * 512), v = Math.floor(T.ty(p.z + Math.sin(a) * r, 10) * 512), t = T.d.get('10/' + (u >> 9) + '/' + (v >> 9)); if (t && t.ok === 1) V.push(t.data.h[(v & 511) * 512 + (u & 511)]); } if (V.length < 30) return null; V.sort((a, b) => a - b); return V[Math.floor(V.length * 0.1)]; }
  /** nakoľko hmla inverzie zakryje oblohu nad kamerou, 0–1 */
  hore(y) { if (!this.inv || this.y === null) return 0; const v = (y - this.y) / VRSTVA; return 1 - Math.exp(-this.d * VRSTVA * 1.6 * (v > 0 ? Math.exp(-v) : 1 - v)); }
  /** s = { vis dohľadnosť m, E výška slnka °, h hodina, den v roku, sivo, prsi, mokro, efekt, presne = dohľad platí v každej výške, bez vrstvy v doline, inv = { nad, hust } inverzia: hmla v celej doline do výšky nad jej dnom } */
  krok(p, s) {
    const t = performance.now(), dt = Math.min(1, (t - this.t) / 1000); this.t = t;
    if (t > this.T) { this.T = t + 900; const d = s.inv ? this.dolina(p) : null; this.ciel = d !== null ? d + s.inv.nad : this.dno(p) ?? this.ciel ?? p.y - 12; } if (this.inv !== (s.inv || null)) { this.inv = s.inv || null; this.y = null; this.k = 0; } if (this.y === null || Math.abs(this.ciel - this.y) > 120) this.y = this.ciel; this.y += (this.ciel - this.y) * Math.min(1, dt * 0.25);
    const hm = 1 - med(900, 2500, s.vis), jas = 1 - s.sivo * 0.8, rano = s.h < 12 ? med(-9, -2, s.E) * (1 - med(8, 24, s.E)) : 0;
    const D = s.inv ? s.inv.hust * NAJ : s.efekt && !s.presne ? Math.max(hm * 3 / s.vis, rano * 0.0030 * jas * (0.55 + 0.45 * Math.abs(Math.sin(s.den * 12.99))), (1 - med(-6, 1, s.E)) * 0.0005 * jas, s.prsi > 0 ? 0.0005 : s.mokro * 0.0012) : 0;
    this.d = this.k ? this.d + (D - this.d) * Math.min(1, dt * 0.2) : D; this.k = 1;
    this.f.near = -Math.max(0.00005, 1.73 / s.vis) * (s.efekt && !s.presne ? 1 - 0.5 * hm : 1); this.f.far = Math.round((this.y + 2000) * 4) + Math.min(0.99, this.d / NAJ);
  }
}
