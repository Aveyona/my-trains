// Trasa na mape končí v cieli misie: I.path je cesta podľa postavených výhybiek až 9 km dopredu, za cieľom už k misii nepatrí.
// Platí len pre misie. Voľná jazda, vlak z poriadku (gvd) a preteky (zav) kreslia cestu ako doteraz.

const BLIZKO = 350;
/** misia, ktorej cesta má na mape koniec; inak null */
export const misiaSCielom = (cp) => (cp && cp.misia && !cp.gvd && !cp.zav && cp.body && cp.body.length ? cp : null);

/** vzdialenosť po ceste P k stanici st, najmenej od; -1 = cesta k nej nevedie. Koľaj bez bodu stanice sa berie podľa miesta najbližšieho k jej stredu. */
function poCeste(net, P, st, od) {
  for (const p of P) { let b = -1; for (const o of net.onEdge.get(p.e) || []) { const d = p.d0 + (o.s - p.from) * p.sign; if (o.st === st && d >= Math.max(od, p.d0 - 1) && d <= p.d0 + p.len + 1 && (b < 0 || d < b)) b = d; } if (b >= 0) return b; }
  const s = net.stations[st]; let m = 150, d = -1; for (const p of P) { const E = net.edges[p.e]; if (!E) continue; for (let i = 0; i < E.n; i++) { const q = p.d0 + (E.s[i] - p.from) * p.sign; if (q < Math.max(od, p.d0) || Math.abs(E.x[i] - s.x) > m) continue; const r = Math.hypot(E.x[i] - s.x, E.z[i] - s.z); if (r < m) { m = r; d = q; } } } return d;
}
/** { st = cieľ misie, d = koľko metrov cesty pred vlakom patrí k misii (Infinity = cieľ na nej ešte nevidno), tu = vlak je v cieli alebo tesne za ním } alebo null, keď nejde o misiu */
export function cielMisie(cp, h) {
  const c = misiaSCielom(cp); if (!c) return null; const { net, I, center, S } = h, B = c.body, n = B.length - 1, st = B[n].st; if (c.hotovo || c.i > n) return { st, d: 0, tu: 1 };
  const P = I.path || []; let od = 0; for (let i = c.i; i <= n; i++) {
    const d = poCeste(net, P, B[i].st, od), s = net.stations[B[i].st], dx = center.x - s.x, dz = center.z - s.z, r = Math.hypot(dx, dz), pred = dx * Math.sin(S.yaw) + dz * Math.cos(S.yaw) > 0;
    if (d < 0) { if (r < BLIZKO && !pred) { if (i === n) return { st, d: 0, tu: 1 }; continue; } /* práve prejdená, poriadok sa posunie o chvíľu */ return { st, d: Infinity }; }
    od = d; if (i < n && B[i].uvrat) return { st, d, obrat: 1 }; // vlak tu mení smer, ďalej ide späť
  } return { st, d: od };
}
/** kreslí úsek cesty P po vzdialenosť max: fn(E, od, do) pre každú hranu */
export function useky(net, P, max, fn) { for (const q of P) { const E = net.edges[q.e]; if (!E) continue; if (q.d0 >= max) break; const k = q.sign > 0 ? E.len : 0, s = q.from + q.sign * (max - q.d0); fn(q.e, q.from, q.sign > 0 ? Math.min(k, s) : Math.max(k, s), q); } }
/** značka cieľa: červený kruh s bielou zástavkou; k = veľkosť v bodoch displeja */
export function znackaCiela(g, x, y, k) {
  g.save(); g.translate(x, y); g.scale(k, k); g.lineJoin = g.lineCap = 'round'; g.fillStyle = '#d4101f'; g.strokeStyle = '#fff'; g.lineWidth = 2.4; g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.stroke();
  g.lineWidth = 2; g.beginPath(); g.moveTo(-3.6, -6.5); g.lineTo(-3.6, 7); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-3.6, -6.5); g.lineTo(6.5, -3.2); g.lineTo(-3.6, 0.4); g.closePath(); g.fill(); g.restore();
}
