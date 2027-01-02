// Zamknuté vlaky: stopa vlaku na mape a jeho vrátenie na to isté miesto, aj keď nová verzia hry koľaje prečísluje (server includes/zamknute.php).
const KROK = 6, NAJ = 160, BLIZKO = 2.5; // m medzi bodmi stopy, najviac bodov, m od koľaje

/** body [dĺžka, šírka] od čela vlaku ku koncu */
export function stopa(net, vlak) {
  const o = [], r = net.raw, q = {}, krok = Math.max(KROK, vlak.L / (NAJ - 2)); for (let D = 0; ; D += krok) { const l = vlak.at(Math.min(D, vlak.L)); net.at(l.e, l.s, q); o.push([+(r.lon + q.x / r.kx).toFixed(7), +(r.lat - q.z / r.ky).toFixed(7)]); if (D >= vlak.L) return o; }
}
/** vzdialenosť bodu od začiatku hrany e */
function naHrane(net, e, x, z) {
  const E = net.edges[e]; let m = 1e9, s = 0; for (let i = 1; i < E.n; i++) { const dx = E.x[i] - E.x[i - 1], dz = E.z[i] - E.z[i - 1], l = dx * dx + dz * dz || 1e-9, k = Math.max(0, Math.min(1, ((x - E.x[i - 1]) * dx + (z - E.z[i - 1]) * dz) / l)), d = Math.hypot(E.x[i - 1] + dx * k - x, E.z[i - 1] + dz * k - z); if (d < m) { m = d; s = E.s[i - 1] + (E.s[i] - E.s[i - 1]) * k; } } return s;
}
/** hrany z hrany a (smer d) do hrany b, najviac cez dve krátke medzi nimi; [[e, d], …] bez a, alebo null */
function spoj(net, a, d, b, h = 0) {
  for (const k of net.links.get(a * 2 + (d > 0 ? 1 : 0)) || []) { const e = k >> 1, q = k & 1 ? -1 : 1; if (e === b) return [[e, q]]; if (h < 2 && net.edges[e] && net.edges[e].len < KROK * 3) { const n = spoj(net, e, q, b, h + 1); if (n) return [[e, q], ...n]; } } return null;
}
/** nájde koľaje pod stopou j.geo a prepíše polohu vlaku v j; false = koľaj tam už nie je */
export function premapuj(net, j) {
  if (!Array.isArray(j.geo) || j.geo.length < 2) return false; const B = []; let pred = -1;
  for (const [lo, la] of j.geo) { const x = net.X(lo * 1e7), z = net.Z(la * 1e7), D = new Map(); for (const s of net.blizke(x, z, BLIZKO)) { const d = net.constructor.segDist(s, x, z); if (!(D.get(s[0]) <= d)) D.set(s[0], d); } if (!D.size) return false; let e = [...D].reduce((a, b) => (b[1] < a[1] ? b : a))[0]; if (D.get(pred) < D.get(e) + 0.3) e = pred; pred = e; B.push({ e, s: naHrane(net, e, x, z) }); }
  B.reverse(); const H = []; for (const b of B) { const p = H[H.length - 1]; if (p && p.e === b.e) p.do = b.s; else H.push({ e: b.e, od: b.s, do: b.s }); } // od konca vlaku k čelu
  for (const d of [1, -1]) {
    const P = [[H[0].e, d]]; let ok = true; for (let i = 1; i < H.length && ok; i++) { const p = P[P.length - 1], n = spoj(net, p[0], p[1], H[i].e); if (n) P.push(...n); else ok = false; } if (!ok) continue;
    if (H.some((h) => Math.abs(h.do - h.od) > 1 && !P.some((p) => p[0] === h.e && p[1] === Math.sign(h.do - h.od)))) continue; const c = P[P.length - 1]; Object.assign(j, { P, e: c[0], d: c[1], s: +B[B.length - 1].s.toFixed(2), c: [], toc: null }); return true;
  } return false;
}
