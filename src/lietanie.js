// Základ lietania bez motora: vietor, stúpanie nad svahom, let krídla a zrážky. Nezávisí od vlakov, mapy ani od Three.js, aby sa dal prevziať do ďalšej hry (My Planes).
// Súradnice ako v hre: x = východ, y = hore, z = juh, uhol 0 = sever, π = juh, metre a sekundy. zem(x, z) vráti výšku terénu alebo null, keď ešte nie je načítaný.
const med = (x, a, b) => Math.max(a, Math.min(b, x));

/** vietor vo voľnom vzduchu [východ, juh] v m/s: fúka z juhu, jemné nárazy idú zo spoločného času, preto ich majú všetci rovnaké */
export function vietor(t, sila = 6) { const s = sila * (1 + 0.09 * Math.sin(t * 0.19) + 0.06 * Math.sin(t * 0.53 + 1)), a = 0.1 * Math.sin(t * 0.037) + 0.05 * Math.sin(t * 0.11 + 2); return [Math.sin(a) * s, -Math.cos(a) * s]; }
/** pri zemi vietor brzdí tráva a stromy */
export const priZemi = (H) => 0.55 + 0.45 * med(H / 18, 0, 1);

/** zvislá rýchlosť vzduchu nad terénom v m/s: vietor stúpa po náveternom svahu a za hrebeňom klesá. Čím vyššie, tým väčší kus svahu rozhoduje a tým je prúd slabší. */
export function svah(zem, x, y, z, w) {
  const V = Math.hypot(w[0], w[1]), g = zem(x, z); if (V < 0.3 || g === null) return 0; const H = Math.max(0, y - g), ux = w[0] / V, uz = w[1] / V; let s = 0, n = 0;
  for (const [r, k] of [[45 + H * 0.25, 1], [130 + H * 0.5, 1], [320 + H * 0.6, 0.6]]) { const a = zem(x - ux * r, z - uz * r), b = zem(x + ux * r, z + uz * r); if (a === null && b === null) continue; s += k * ((b ?? g) - (a ?? g)) / (a === null || b === null ? r : 2 * r); n += k; }
  return n ? med(V * 1.15 * (s / n) * Math.exp(-H / 420), -2.2, 4.5) : 0;
}

/** jeden krok letu krídla. T = { x, y, z, a, v (rýchlosť voči vzduchu), r (náklon), p, vz }, f = hrazda −1 až 1 (hore = rýchlejšie), r = náklon do strany, up = stúpanie vzduchu, w = vietor, H = výška nad zemou */
export function krokKridla(T, dt, { f = 0, r = 0, up = 0, w = [0, 0], H = 1e3 }) {
  T.r += (r * 0.62 - T.r) * Math.min(1, dt * 1.5); T.a -= 9.81 * Math.tan(T.r) / Math.max(8, T.v) * dt; const vm = f > 0.2 ? 11 + 7 * f : f < -0.2 ? (H < 5 ? 6 : 8.6) : 11; T.v += med(vm - T.v, -2.4 * dt, 1.8 * dt);
  let kl = (0.85 + 0.03 * (T.v - 10) ** 2 * (T.v > 10 ? 1 : 0.5)) / Math.cos(T.r) ** 1.5; if (H < 3 && T.v > 7) kl *= f < -0.2 ? 0.45 : 0.75; // tesne nad zemou krídlo nadnáša vankúš vzduchu
  T.vz += (up - kl - T.vz) * Math.min(1, dt * 1.6); const k = priZemi(H), dx = (-Math.sin(T.a) * T.v + w[0] * k) * dt, dz = (-Math.cos(T.a) * T.v + w[1] * k) * dt; T.x += dx; T.z += dz; T.y += T.vz * dt; T.p += (med((11 - T.v) * 0.045, -0.3, 0.2) - T.p) * Math.min(1, dt * 2); return Math.hypot(dx, dz);
}

/** strom, do ktorého krídlo narazilo; stromy = funkcia (x, z, polomer) → zoznam { x, z, r (koruna), vrch } */
export function narazStrom(T, stromy) { for (const s of stromy(T.x, T.z, 12)) if (T.y < s.vrch - 0.6 && Math.hypot(T.x - s.x, T.z - s.z) < s.r * 0.75 + 2.6) return s; return null; }
/** najbližšie iné lietadlo a či sa krídla dotkli; ine = zoznam { x, y, z } */
export function blizko(T, ine) { let n = null; for (const q of ine) { const d = Math.hypot(q.x - T.x, q.z - T.z), v = Math.abs(q.y - T.y), D = Math.hypot(d, v); if (!n || D < n.D) n = { q, D, naraz: d < 8 && v < 2.6 }; } return n; }
