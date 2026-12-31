// Voľná koľaj na začiatku jazdy: rozhoduje, či na nej naozaj stojí vlak iného hráča, nie či je niekto v okolí stanice.
const PRESAH = 3.4, ODSTUP = 40; // m: vozidlo za podvozkom; medzera k cudziemu vlaku

/** koľaje pod vlakom hráča podľa polohy zo servera (d = poza() v online.js): hrana -> [od, do] v metroch */
export function podVlakom(net, d) {
  const M = new Map(), P = d.P || [], n = P.length; P.forEach(([e, q], i) => { const E = net.edges[e]; if (!E) return; let a = q > 0 ? 0 : E.len, b = q > 0 ? E.len : 0; if (!i && e === d.te) a = d.ts - q * PRESAH; if (i === n - 1 && e === d.e) b = d.s + q * PRESAH; const o = M.get(e), x = Math.min(a, b), y = Math.max(a, b); M.set(e, o ? [Math.min(o[0], x), Math.max(o[1], y)] : [x, y]); });
  if (net.edges[d.e] && !M.has(d.e)) M.set(d.e, [d.s - PRESAH, d.s + PRESAH]); return M;
}
/** dĺžka vlaku s n vozňami, odhad pred jeho postavením */
export const dlzka = (n) => 20 + 27 * n;
/** čísla hráčov, ktorých vlak by stál v ceste vlaku dlhému L so stredom v mieste l; V = [{ id, M }] */
export function vCeste(net, l, L, V) {
  const o = new Set(), max = L / 2 + ODSTUP; for (const sg of [1, -1]) for (const p of net.ahead(l, sg, max)) { const k = p.from + p.sign * Math.min(p.len, max - p.d0), a = Math.min(p.from, k), b = Math.max(p.from, k); for (const v of V) { const r = v.M.get(p.e); if (r && r[0] < b && r[1] > a) o.add(v.id); } }
  return [...o];
}
