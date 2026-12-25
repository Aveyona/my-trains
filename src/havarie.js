// Havárie: vykoľajené vozidlá, dym a určenie viny (vo voľnej jazde; online rozhoduje server v includes/havarie.php podľa rovnakých pravidiel).
import * as THREE from 'three';

export const TRVA = 600000; // havária ostane na trati 10 minút
const POS = [[0.2, 0.26, 1.5, -0.35], [-0.34, 0.5, 2.7, -0.55], [0.3, 0.3, 1.9, -0.45], [-0.2, 0.16, 1.1, -0.3], [0.1, 0.07, 0.5, -0.15]];

/** posunie vozidlá od miesta nárazu mimo koľaje; T = [[skupina telies, …], …] v poradí od nárazu, sila 0–1 */
export function vykolaj(T, sila, strana = 1) {
  const n = Math.max(1, Math.ceil(sila * POS.length)); T.slice(0, n).forEach((L, i) => { const [yaw, roll, bok, y] = POS[i], k = Math.min(1, 0.35 + sila) * strana, G = L[0], a = G.rotation.y, rx = Math.cos(a) * bok * k, rz = -Math.sin(a) * bok * k; for (const o of L) { o.position.x += rx; o.position.z += rz; o.position.y += y * Math.abs(k) * 0.8; o.rotation.y += yaw * k; o.rotation.z += roll * k; } });
}
export class Dym {
  constructor(scene) { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,.75)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); this.tex = new THREE.CanvasTexture(c); this.scene = scene; this.M = new Map(); }
  /** miesta = [[id, x, y, z, sila]], svetlo 0–1 */
  update(miesta, dt, svetlo) {
    const id = new Set(miesta.map((m) => m[0])); for (const [k, g] of this.M) if (!id.has(k)) { for (const s of g.s) { this.scene.remove(s); s.material.dispose(); } this.M.delete(k); }
    for (const [k, x, y, z, sila] of miesta) { let g = this.M.get(k); if (!g) { g = { s: [], t: 0 }; for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, transparent: true, depthWrite: false })); s.userData.f = i / 16; this.scene.add(s); g.s.push(s); } this.M.set(k, g); }
      g.t += dt; g.s.forEach((s, i) => { const f = (g.t / 11 + s.userData.f) % 1, w = Math.sin(i * 7.3) * 0.8; s.position.set(x + w + f * 7, y + 2.5 + f * 17 * (0.5 + sila), z + Math.cos(i * 4.1) * 0.8 + f * 2); s.scale.setScalar((2 + f * 9) * (0.6 + sila)); s.material.opacity = Math.min(1, f * 8) * (1 - f) * 0.8 * (0.5 + sila * 0.6); s.material.color.setScalar((0.16 + f * 0.25) * (0.2 + 0.8 * svetlo)); }); }
  }
}
/** previnenia jedného účastníka: [body, dôvody] */
export function previnenia(u, typ, druhy) {
  const D = []; let b = 0, p = (n, t) => { b += n; D.push(t); };
  if (u.typ === 'ai') { if (typ === 'zozadu' && u.naraza) p(2, 'automatika včas nezastavila'); return [b, D]; }
  if (u.cervena) p(3, 'prešiel návestidlo Stoj'); if (u.bezpov) p(3, 'odišiel zo stanice bez povolenia'); if (u.naraza && typ === 'zozadu' && !druhy.cuval) p(u.vystraha >= 12 || u.stalPred ? 3 : 1, 'narazil do vlaku pred sebou'); if (u.vystraha >= 12 && !u.brzdil && u.v > 1) p(2, 'napriek výstrahe nebrzdil'); if (u.nadrych > 5) p(1, 'išiel o ' + Math.round(u.nadrych) + ' km/h rýchlejšie, než bolo povolené'); if (u.cuval) p(3, 'cúval proti vlaku'); if (typ === 'oproti' && u.v > 1 && u.vystraha >= 20 && !u.brzdil) p(1, 'nezastavil pred protiidúcim vlakom'); return [b, D];
}
export function vina(a, b, typ) { const A = previnenia(a, typ, b), B = previnenia(b, typ, a); return { a: A[0] >= 2, b: B[0] >= 2, da: A[1], db: B[1] }; }
export function verdiktText(a, b, v) {
  const m = (u, d) => u.cislo + (d.length ? ' ' + d.join(', ') : ''), t = v.a && v.b ? 'Vinu nesú obaja.' : v.a ? `Vinníkom je ${a.cislo}.` : v.b ? `Vinníkom je ${b.cislo}.` : 'Nehodu nezavinil nikto, zhoda okolností.'; return t + (v.a || v.da.length ? ' ' + m(a, v.da) + '.' : '') + (v.b || v.db.length ? ' ' + m(b, v.db) + '.' : '');
}
