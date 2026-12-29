// Chorý cestujúci: sprievodca sa opýta, či hľadať lekára vo vlaku, alebo hneď volať sanitku. Stav chorého sa časom zhoršuje, prudké brzdenie mu škodí.
// Údaje sú obyčajný objekt, aby prežili uloženie jazdy. Používa ho udalosť (src/udalosti.js) aj bočná misia vlaku podľa poriadku (src/online.js).
export const OTAZKA = ['Mám vyhlásiť, či nie je vo vlaku lekár, alebo hneď volať sanitku?', 'Hľadať lekára', 'Volať sanitku'];
/** stav, od ktorého sa chorý dostal k pomoci v dobrom stave */
export const DOBRE = 50;
const LEKAR = 0.6, STOJ = { lekar: 25, sanitka: 60, neskoro: 75 };
export const chory = () => ({ f: 'pyta', stav: 90, t: 0 });
/** i = 0 hľadať lekára, 1 volať sanitku */
export function vyber(c, i) { if (c.f !== 'pyta') return false; c.f = i ? 'sanitka' : 'hlada'; c.t = 0; return true; }
/** prudko = vlak prudko brzdí; vráti správu sprievodcu, keď sa niečo zmenilo */
export function krok(c, dt, prudko, rnd = Math.random) {
  c.t += dt; c.stav = Math.max(5, c.stav - dt * (prudko ? 4 : c.f === 'lekar' ? 0.02 : 0.11)); if (c.f === 'pyta' && c.t > 40) { c.f = 'sanitka'; return 'Nečakám, volám sanitku.'; }
  if (c.f === 'hlada' && c.t > 14) { if (rnd() < LEKAR) { c.f = 'lekar'; c.stav = Math.min(95, c.stav + 12); return 'Máme šťastie, vo vlaku cestuje lekárka. Sanitku netreba, v stanici stačí krátka zastávka na čerstvom vzduchu.'; } c.f = 'neskoro'; return 'Lekár sa neprihlásil. Volám sanitku, na mieste bude o chvíľu neskôr.'; }
  if (prudko && !c.v) { c.v = 1; return 'Prosím, jazdite plynulejšie, chorému sa pri brzdení priťažilo.'; } return '';
}
export const treba = (c) => STOJ[c.f] || STOJ.sanitka;
export const dobre = (c) => c.stav >= DOBRE;
export const veta = (c) => `${{ pyta: 'Sprievodca čaká na odpoveď.', hlada: 'Sprievodca hľadá lekára.', lekar: 'Stará sa oňho lekárka.', sanitka: 'Sanitka čaká v stanici.', neskoro: 'Sanitka je na ceste do stanice.' }[c.f]} Stav cestujúceho: ${c.stav >= 75 ? 'stabilný' : c.stav >= DOBRE ? 'slabne' : 'vážny'}. Jazdi plynulo.`;
