// Zastavenie v stanici: jedno pravidlo pre rozpis, úlohy misie, riadok Teraz aj mapu. Bez závislostí, skúša ho tools/skusky/zastav-uloha.mjs.

/** vlak stojí v stanici st a pred ňou sú v rozpise už len prejazdy bez zastavenia: rozpis ich preskočí */
export function preskocPrejazdy(c, st) {
  if (!(st >= 0) || !c.body[c.i] || c.body[c.i].st === st) return; let k = c.i; while (k < c.body.length - 1 && c.body[k].zast === false) k++; if (c.body[k].st !== st) return;
  for (; c.i < k; c.i++) c.body[c.i].stav = 'presiel';
}

/** „Zastav v stanici Koliba" a „Zastav, treba prikúriť." v jednej vete; vMeste = pokyn už stanicu menuje */
export function zastavKde(kam, u, vMeste) {
  if (!/^Zastav(?![a-zá-ž])/.test(u)) return `Zastav ${kam}. ${u}`; if (vMeste && / vo? (stanici )?[A-ZÁ-Ž]/.test(u)) return u;
  if (/ v (najbližšej )?stanici(?! [A-ZÁ-Ž])/.test(u)) return u.replace(/ v (najbližšej )?stanici/, ' ' + kam);
  if (/ vo? (stanici )?[A-ZÁ-Ž]/.test(u)) return `Zastav ${kam}. ${u}`;
  return u.replace(/^Zastav( veľmi jemne| plynulo| hladko| presne)?/, (z) => `${z} ${kam}`);
}

/** pokyn úlohy pod riadkom Teraz, ktorý už o zastavení hovorí: „Zastav, treba prikúriť." → „Treba prikúriť." */
export const dovod = (u) => { const m = /^Zastav, (.)(.*)$/.exec(u || ''); return m ? m[1].toUpperCase() + m[2] : u; };
