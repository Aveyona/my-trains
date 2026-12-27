// Pružné nárazníky osobných vozňov a rušňov v oblúku
import * as THREE from 'three';

/** nárazníky osobných vozňov a rušňov: trojuholníky štyroch rohov sa oddelia do vlastných sietí, ktoré sa zasunú do rámu; tvar a farby ostávajú spoločné, mení sa len poradie. n = null vráti pôvodnú sieť */
const ROHY = new WeakMap();
function rozdel(g, l) {
  if (ROHY.has(g)) return ROHY.get(g); const p = g.attributes.position, ix = g.index, N = ix ? ix.count : p.count, Z = [], R = [[], [], [], []], v = (k) => (ix ? ix.getX(k) : k);
  const roh = (k) => { const z = p.getZ(k), x = Math.abs(p.getX(k)), y = p.getY(k); return Math.abs(z) > l - 0.6 && Math.abs(z) < l + 0.06 && x > 0.6 && x < 1.16 && y > 0.78 && y < 1.32 ? (z > 0 ? 0 : 2) + (p.getX(k) > 0 ? 0 : 1) : -1; };
  for (let i = 0; i < N; i += 3) { const a = v(i), b = v(i + 1), c = v(i + 2), q = roh(a); (q >= 0 && roh(b) === q && roh(c) === q ? R[q] : Z).push(a, b, c); }
  let mx = 0; for (const r of R) for (const k of r) mx = Math.max(mx, Math.abs(p.getZ(k))); const sprav = (I) => { const o = new THREE.BufferGeometry(); for (const k in g.attributes) o.setAttribute(k, g.attributes[k]); o.setIndex(I); o.boundingSphere = g.boundingSphere; return o; }; if (!g.boundingSphere) g.computeBoundingSphere(); const o = R.some((r) => r.length) ? { mx, telo: sprav(Z), R: R.map((r) => (r.length ? sprav(r) : null)) } : null; ROHY.set(g, o); return o;
}
export function rohy(m, n, l) {
  if (m.userData.roh) return; let u = m.userData.rohy; if (!n) { if (u && u.on) { u.on = 0; for (const q of u.R) if (q) q.visible = false; if (m.geometry === u.g.telo) m.geometry = u.g0; } return; }
  if (u && u.on && m.geometry !== u.g.telo) rohy(m, null);
  if (!u || !u.on) { if (Array.isArray(m.material)) return; const g = rozdel(m.geometry, l); if (!g) return; if (!u) u = m.userData.rohy = { R: [0, 1, 2, 3].map(() => { const q = new THREE.Mesh(g.telo, m.material); q.userData.roh = 1; q.castShadow = q.receiveShadow = true; m.add(q); return q; }) }; u.g = g; u.g0 = m.geometry; u.on = 1; m.geometry = g.telo; u.R.forEach((q, i) => { q.visible = !!g.R[i]; if (g.R[i]) q.geometry = g.R[i]; }); }
  u.R.forEach((q, i) => { q.material = m.material; q.position.z = (i < 2 ? -1 : 1) * n.getComponent(m.userData.narOb ? 3 - i : i); });
}
/** vráti pôvodné siete, volá sa pred zmenou farieb, prachu alebo tvaru */
export function zlozRohy(o) { o.traverse((m) => { if (m.userData.rohy) rohy(m, null); }); }
/** o koľko metrov končia nárazníky pred koncom vozidla */
export function volaRohov(M, l) { let mx = 0; for (const m of M) { const g = rozdel(m.geometry, l); if (g) mx = Math.max(mx, g.mx); } return mx ? Math.max(0, l - mx) : 0; }
