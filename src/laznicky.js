// Lazníčky, ženy zo Čierneho Balogu, ktoré sadili les. V misii Lazníčky idú sadiť (data/misie-laznicky.json) sa v elektrárni vezú namiesto elektrikárov, najviac tri.
// Koľko ich práve sedí, vychádza zo splnených úloh misie; sú na lavici vnútri a na lavici zadnej plošiny (src/elektrikari.js).

const NA_ZACIATKU = { hkarci5: 1, hkarci6: 2 }, PRISTUPIA = { xlaz12: 2, xlaz15: 2, xlaz21: 1 }, VYSTUPIA = new Set(['xlaz13', 'xlaz23']);
/** m = rozbehnutá misia; koľko lazníčok sa vezie, 0 až 3 */
export function laznicky(m) {
  let n = (m && !m.koniec && NA_ZACIATKU[m.vl]) || 0; if (!n) return 0;
  for (const q of (m.kroky && m.kroky.L) || []) if (q.s === 'ok') { if (VYSTUPIA.has(q.k)) return 0; n += PRISTUPIA[q.k] || 0; } return Math.min(3, n);
}
export const jeLaznicky = (m) => !!(m && NA_ZACIATKU[m.vl]);
