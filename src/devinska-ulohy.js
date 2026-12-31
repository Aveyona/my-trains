// Úlohy vozmajstra v misiách pre automobilku v Devínskej Novej Vsi (data/misie-devinska.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** obrys auta pod plachtou zboku; k = 1 sedí nižšie vpredu, −1 nižšie vzadu, 0 rovno. Predok je vľavo */
export const silueta = (k) => `<svg viewBox="0 0 132 48" width="132" height="48" role="img" aria-label="Auto pod plachtou zboku, predok vľavo" style="display:block;margin:4px 0"><path d="M4 43h124" stroke="currentColor" stroke-width="2" opacity=".5"/><g transform="rotate(${-4 * k} 66 34)"><path d="M12 35l2-11 26-5 18-12h26l22 13 12 3 2 12z" fill="#8d8a6a" stroke="currentColor" stroke-width="1.5"/><path d="M40 19l-3 16M84 7l3 28" stroke="currentColor" opacity=".4"/></g><circle cx="33" cy="37" r="6" fill="currentColor"/><circle cx="99" cy="37" r="6" fill="currentColor"/></svg>`;
const VZADU = 'sedí nižšie vzadu, motor má za sedadlami', kus = (k, t) => t + silueta(k);
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const DEVINSKA = {
  // Motor na zlej strane
  xdnv11: ['Obíď tri autá pod plachtami. Prototyp má motor vpredu, preto má vpredu sedieť nižšie.', { n: 3, co: 'auto', kl: 'Pozrieť ďalšie auto', ozn: 'Nahlásiť, že prototyp chýba', skry: 1, pozri: 1, veta: () => kus(-1, VZADU) }, 1, 'Všetky tri autá majú motor vzadu. Prototyp niekto v noci zamenil.'],
  xdnv12: ['Na vedľajšej koľaji stojí päť zakrytých áut. Nájdi to, ktoré sedí nižšie vpredu.', { n: 5, co: 'auto', kl: 'Pozrieť ďalšie auto', ozn: 'Toto je prototyp', skry: 1, chyba: 'Toto auto prototyp nie je. Pozri, kde sedí nižšie.', veta: (i, hz) => (i === hz ? kus(1, 'sedí nižšie vpredu a spredu cítiť teplý olej') : (i + hz) % 2 ? kus(-1, VZADU) : kus(0, 'sedí rovno, pod plachtou je len drevená maketa')) }, 1, 'Prototyp je späť vo vlaku.'],
  xdnv13: ['Vo vlaku sú zrazu dve autá nižšie vpredu. Nájdi falošné a nechaj ho tu.', { n: 4, co: 'auto', kl: 'Pozrieť ďalšie auto', ozn: 'Tento vozeň odvesiť', skry: 1, chyba: 'Tento vozeň má ísť ďalej. Hľadaj auto, ktoré motor len predstiera.', veta: (i, hz) => (i === hz ? kus(1, 'sedí nižšie vpredu, ale pod kapotou šuchocú zemiaky') : i === (hz + 1) % 4 ? kus(1, 'sedí nižšie vpredu a pod kapotou cítiť olej') : kus(-1, VZADU)) }, 1, 'Falošné auto ostáva tu aj so zemiakmi.'],
  // Ktoré auto žmurklo?
  xdnv21: ['Prevezmi od riaditeľa kľúč a vypočuj si, čo sa stalo.', ['Prevziať kľúč', 'Spýtať sa, v ktorom aute sú obrúčky', 'Nesmiať sa'], 3, 'Kľúč máš. Riaditeľ vie len to, že auto má štyri kolesá.'],
  xdnv22: ['Auto je nájdené. Nájdi v ňom svadobné obrúčky.', { n: 6, co: 'miesto', kl: 'Hľadať ďalej', ozn: 'Vziať obrúčky', skry: 1, chyba: 'Tu obrúčky nie sú. Hľadaj ďalej.', veta: (i, hz) => { const Z = ['je priečinok pred spolujazdcom, je v ňom len návod', 'je popolník, je v ňom gombík', 'je kapsa vo dverách, je v nej pokrčený prípitok', 'je miesto pod sedadlom, je tam ponožka', 'je kufor, je v ňom len rezerva', 'je slnečná clona, je za ňou zoznam hostí']; return i === hz ? 'je držiak na kávu a niečo v ňom cinká' : Z[i]; } }, 1, 'Obrúčky sú obe a svadba môže byť.'],
  // Linka nesmie zastať
  xdnv31: ['Dispečerka linky mení poradie. Označ vozne, nech sa pri rampe nehľadá.', ['Označiť vozne s dverami', 'Označiť vozne so sedadlami', 'Označiť vozne s motormi', 'Vyskúšať vysielačku'], 4, 'Vozne sú označené a linka ťa počuje.'],
  // Zajtrajšia fotka
  xdnv41: ['Fotku treba vyvolať ešte dnes. Pomôž fotografovi.', ['Zatemniť okno', 'Ponoriť fotku do misky', 'Dopísať dátum 1. máj', 'Zavesiť ju sušiť'], 4, 'Fotka je hotová a má zajtrajší dátum.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jeDevinska = (k) => !!DEVINSKA[k];

// Linka nesmie zastať: spoločné pre vodiča (src/devinska.js) a druhého hráča pri linke (src/karci.js)
/** čo vezú vozne, od rušňa dokola: [4. pád, 7. pád, čo na linke dochádza] */
export const DIELY = [['dvere', 'dverami', 'dvere'], ['sedadlá', 'sedadlami', 'sedadlá'], ['motory', 'motormi', 'motory']];
export const KOL = 3, VYKLAD = 8;
const PORADIA = [[0, 1, 2], [1, 2, 0], [2, 0, 1], [0, 2, 1], [1, 0, 2], [2, 1, 0]];
/** v akom poradí dielom na linke dochádza zásoba, rovnaké v oboch hrách; s = číslo dvojice */
export const poradie = (s = 0) => PORADIA[Math.abs(s | 0) % PORADIA.length];
/** koľko kusov ostáva pri linke v kole k: to, čo treba, má najmenej */
export const zasoby = (s, k) => { const t = poradie(s)[k]; return DIELY.map((_, i) => (i === t ? 5 + (k + s) % 3 : 19 + (i * 7 + k * 5 + s) % 14)); };
/** pokyn druhého hráča: meno = kto je pri linke, '' = hrá ho hra; n = posledná správa z karkrok, kolo * 3 + diel + 1 */
export const LINKA = { meno: '', n: 0, s: 0 };
