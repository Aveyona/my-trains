// História podniku alebo areálu na karte v Mojom biznise. Každý má vlastný súbor data/podniky/<id>.json, id je rovnaké ako v data/priemysel.json:
// { "historia": [["1965", "veta"]], "vlak": "čo sa naozaj vozilo vlakom, môže chýbať", "zdroje": [["názov", "adresa"]] }, adresa môže chýbať, keď ide o dokument bez stránky. Namiesto posledného roku môže byť „dnes“. Nový súbor netreba nikde zapisovať, zostavenie ho nájde samo.
// Patria sem len doložené veci. Príbehy misií, ceny a náklady z hry nie. Krátky popis podniku je pole co v data/priemysel.json. Kontrola: node tools/skusky/podnik-historia.mjs
const daj = (id) => { try { return require(`../data/podniky/${id}.json`); } catch { return null; } };

/** rozbaľovacia história, '' = podnik ju nemá; otvor = rovno rozbalená (kúpený podnik) */
export function historiaPodniku(id, esc, otvor) {
  const q = daj(id); if (!q) return '';
  return `<details class="bo-h"${otvor ? ' open' : ''}><summary>História</summary><ol>${q.historia.map(([r, t]) => `<li><b>${esc(r)}</b><span>${esc(t)}</span></li>`).join('')}</ol>${q.vlak ? `<h4>Vlaky v skutočnosti</h4><p>${esc(q.vlak)}</p>` : ''}<p class="bo-z">${q.zdroje.length ? `Zdroje: ${q.zdroje.map(([n, u]) => (u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>` : esc(n))).join(', ')}. ` : ''}Misie a náklady v hre môžu byť vymyslené.</p></details>`;
}
