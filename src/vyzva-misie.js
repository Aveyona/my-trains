// Druhý z dvojice sa pridáva k nočnej misii, ktorú začal vodič (drezina, para, kocka).
// Kto sa už vezie s vodičom alebo práve prijal jeho pozvánku, ide do misie sám od seba. V menu dostane kartu, inde výzvu vo vysielačke.
const POKUSY = 4, ZNOVA = 12000, CAKAJ = 90; // CAKAJ = s, kým sa vodičovi načíta stanica

/** m = misia, z = číslo misie zo servera (0 = vodič ju nehrá), t = text výzvy */
export function vyzvi(m, z, t) {
  const { h } = m, now = performance.now(); if (!z) return; if (m.on || m.bezi) { m.vyzvany = z; return; } if (z === m.vyzvany && !(m.znovaO && now > m.znovaO)) return;
  if (z !== m.vyzvany) m.pokus = 0; m.vyzvany = z; m.znovaO = 0; const d = h.spol().d, ano = async () => { if (await m.pripoj() || m.on || ++m.pokus >= POKUSY) return; m.znovaO = performance.now() + ZNOVA; };
  if (h.priVodicovi(d.s)) { h.toast(`<b>${h.esc(d.meno)}</b> začal nočnú misiu, ideš do nej s ním.`); ano(); } else h.vyzva(d.meno, t, ano, m.nazovMisie);
}

/** počká na prvú správu vodiča: kým sa mu načíta stanica, môže to trvať aj minútu */
export async function cakajVodica(m, akcia, z) {
  for (let i = 0; i < CAKAJ; i++) { const r = await m.h.api({ akcia, z, d: { ja: [0, 0, 0, 0] } }); if (r.koniec) break; if (r.d && r.d.V !== undefined) return r.d; if (i === 4) m.h.toast(`<b>${m.h.esc(m.meno)}</b> si ešte načítava stanicu. Počkaj, misia sa spustí sama.`); await new Promise((q) => setTimeout(q, 1000)); }
  throw new Error('Spojenie s druhým hráčom sa nepodarilo.');
}
