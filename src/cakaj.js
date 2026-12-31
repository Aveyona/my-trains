// Volania servera, keď odpovie 429 (priveľa žiadostí za minútu): také volanie server vôbec nespracoval, preto počká podľa hlavičky Retry-After
// a pošle sa znova, aby sa krok misie nestratil. Kým sa čaká, počkajú aj ostatné volania. Vlastné 429 hry (napr. „Skús to neskôr“) je JSON bez Retry-After a neopakuje sa.
const NAJ = 60000, ODSTUP = [3000, 8000, 15000]; let stoj = 0;
const cas = () => performance.now(), pauza = (ms) => new Promise((r) => setTimeout(r, ms));

/** koľko ms ešte server nechce ďalšie žiadosti, 0 = môže sa posielať */
export const zahltene = () => Math.max(0, stoj - cas());

/** odmietol žiadosť server alebo ochrana pred hrou? Zapamätá si, dokedy čakať, a vráti true. */
export function odmietnute(r, i = 0) {
  if (r.status !== 429) return false; const h = r.headers.get('Retry-After'), json = /json/.test(r.headers.get('Content-Type') || ''); if (!h && json) return false;
  const s = +h || (Date.parse(h || '') - Date.now()) / 1000, d = s > 0 ? Math.min(NAJ, s * 1000) : ODSTUP[Math.min(i, 2)]; stoj = Math.max(stoj, cas() + d); return true;
}

/** pos() = pošle žiadosť a vráti odpoveď; najviac tri opakovania */
export async function sPauzou(pos) {
  for (let i = 0; ; i++) { for (let w; (w = zahltene()) > 0;) await pauza(w + 50 + Math.random() * 400); const r = await pos(); if (!odmietnute(r, i) || i > 2) return r; }
}
