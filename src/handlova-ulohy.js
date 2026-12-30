// Úlohy pomocníka v misiách z Handlovej: v tuneli je tunelár, vo vlaku s ľuďmi sprievodca. Samostatne, aby src/karci.js neťahal zvyšok hry.
/** úlohy: [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; kreslí ich src/karci.js, miesta v tuneli sú v src/handlova.js */
export const HANDLOVA = {
  pramen1: ['Posvieť na stenu a nájdi, kade tečie voda.', { n: 6, co: 'miesto', zle: 'sa leskne, tečie tu voda', dobre: 'je suché', kl: 'Posvietiť ďalej', ozn: 'Vyčistiť odtok' }, 1, 'Prvý odtok je čistý.'],
  pramen2: ['Odtok upchalo lístie a štrk, vyčisti ho.', ['Zvesiť lampu na hák', 'Vybrať lístie', 'Odhrabať štrk', 'Pozrieť, či voda odteká'], 4, 'Voda odteká.'],
  pramen3: ['Kvapká to na viacerých miestach, nájdi hlavný prameň.', { n: 8, co: 'miesto', zle: 'tečie najsilnejšie', dobre: 'len kvapká', kl: 'Posvietiť ďalej', ozn: 'Vyčistiť odtok' }, 1, 'Hlavný prameň tečie do žľabu.'],
  pramen4: ['Rúrka zo steny je zanesená vápnom, uvoľni ju.', ['Oklepať vápno', 'Prepichnúť rúrku', 'Prepláchnuť ju vodou'], 3, 'Rúrka je voľná.'],
  pramen5: ['Posledný prameň počuť, ale nevidno. Počúvaj a hľadaj.', { n: 7, co: 'výklenok', zle: 'žblnkoce, voda je tu', dobre: 'je tichý', kl: 'Ísť k ďalšiemu', ozn: 'Vyčistiť odtok' }, 1, 'Aj piaty odtok je čistý.'],
  xhan51: ['Usaď ľudí a ulož im batožinu.', ['Usadiť babku pri okne', 'Usadiť rodinu s deťmi', 'Uložiť kufre hore', 'Spočítať ľudí'], 4, 'Každý má miesto.'],
  xhan52: ['Svieť reflektorom na trať a hľadaj, či na nej niečo neleží.', { n: 8, co: 'úsek', zle: 'na koľaji je konár', dobre: 'je čistý', kl: 'Posvietiť ďalej', ozn: 'Odtiahnuť konár' }, 1, 'Trať je voľná.'],
  xhan53: ['Rozdaj deky a teplý čaj.', ['Zakryť deti dekou', 'Podať deku babke', 'Naliať čaj', 'Rozdať poháre'], 4, 'Všetkým je teplo.'],
  xhan54: ['Nájdi medzi kuframi harmoniku.', { n: 7, co: 'kufor', zle: 'zahral, je v ňom harmonika', dobre: 'má v sebe len šaty', kl: 'Otvoriť ďalší kufor', ozn: 'Vrátiť harmoniku' }, 1, 'Harmonika je u svojho pána.'],
};
/** nadpis panela podľa úlohy */
export const handlovaMeno = (k) => (/^pramen/.test(k) ? 'Tunelár' : /^xhan5/.test(k) ? 'Sprievodca' : 'Pomocník');
