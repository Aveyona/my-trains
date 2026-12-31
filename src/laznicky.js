// Lazníčky, ženy zo Čierneho Balogu, ktoré sadili les. V misii Lazníčky idú sadiť (data/misie-laznicky.json) sa v elektrárni vezú namiesto elektrikárov, najviac tri.
// Koľko ich práve sedí, vychádza zo splnených úloh misie; sú na lavici vnútri a na lavici zadnej plošiny (src/elektrikari.js).

const NA_ZACIATKU = { hkarci5: 0 /* ráno prídu všetky tri na Avii (src/avia.js) */, hkarci6: 2, hkarci7: 0 }, PRISTUPIA = { xlaz12: 3, xlaz15: 3, xlaz21: 1, xele11: 3, xele15: 3 }, VYSTUPIA = new Set(['xlaz13', 'xlaz23', 'xele13', 'xele14']);
/** m = rozbehnutá misia; koľko lazníčok sa vezie, 0 až 3 */
export function laznicky(m) {
  if (!m || m.koniec || !(m.vl in NA_ZACIATKU)) return 0; let n = NA_ZACIATKU[m.vl];
  for (const q of (m.kroky && m.kroky.L) || []) if (q.s === 'ok') { if (VYSTUPIA.has(q.k)) return 0; n += PRISTUPIA[q.k] || 0; } return Math.min(3, n);
}
export const jeLaznicky = (m) => !!(m && m.vl in NA_ZACIATKU);
