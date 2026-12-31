// Úlohy usporiadateľa v misii „Plný vlak pre dvoch“ a údaje misií s fanúšikmi. Samostatne, aby src/karci.js neťahal grafiku.
import { bezLudi } from './opravovne-ulohy.js';

/** úlohy usporiadateľa: [čo robiť teraz, tlačidlo, koľkokrát, hotovo]; kreslí ich src/karci.js. Prvá (nastup) je ešte pred odchodom. */
export const USPORIADATEL = {
  nastup: ['Priprav vlak na odchod. Fanúšikovia ešte stoja vo dverách.', ['Poprosiť ľudí o krok dnu', 'Uvoľniť uličku', 'Zavrieť dvere', 'Ohlásiť, že vlak môže ísť'], 4, 'Dvere sú zavreté, rušňovodič môže ísť.'],
  xfut51: ['Ulička je plná batohov, uvoľni ju.', ['Preložiť batoh na policu', 'Preložiť batoh na policu', 'Posunúť bubon ku stene', 'Ohlásiť, že vlak môže ísť'], 4, 'Ulička je voľná.'],
  xfut52: ['Nájdi miesto rodine s dvoma deťmi.', ['Opýtať sa v prvom oddiele', 'Opýtať sa v druhom oddiele', 'Posadiť deti k oknu', 'Ohlásiť, že vlak môže ísť'], 4, 'Rodina sedí spolu.'],
  xfut53: ['Pomôž ľuďom vystúpiť a prejdi prázdne vozne.', ['Otvoriť dvere', 'Skontrolovať prvý vozeň', 'Skontrolovať posledný vozeň', 'Ohlásiť, že vlak je prázdny'], 4, 'Vlak je prázdny.'],
  xfut54: ['Pohľadaj stratený šál.', ['Pozrieť pod sedadlá', 'Pozrieť na poličku', 'Vrátiť šál chlapcovi', 'Ohlásiť, že vlak môže ísť'], 4, 'Šál je späť u chlapca.'],
  xfut55: ['Zavri zaseknuté okno.', ['Uvoľniť západku', 'Potlačiť okno hore', 'Ohlásiť, že vlak môže ísť'], 3, 'Okno je zavreté.'],
};

const B = (n) => Array(n).fill('B'), BT = (n) => Array(n).fill('BT');
/** misie: voz = súprava, farby = šály fanúšikov, prazdny = poradie prázdneho vozňa, nic = celý vlak je prázdny, dvaja = ide aj usporiadateľ, cudzi = farby druhej skupiny */
export const FAN = {
  hfut1: { voz: B(11), farby: [0xc4231d, 0x1c1f24] },
  hfut2: { voz: B(9), farby: [0xc4231d, 0x1c1f24] },
  hfut3: { voz: BT(2), farby: [0x2f8a5a, 0xf4f4ee] },
  hfut3b: { voz: BT(2), nic: 1, farby: [0x2f8a5a, 0xf4f4ee] },
  hfut3c: { voz: BT(2), farby: [0x2f8a5a, 0xf4f4ee] },
  hfut4: { voz: B(7), prazdny: 3, farby: [0xe0b52a, 0x2b6a3a], cudzi: [0xd8641a, 0xf4f4ee] },
  hfut5: { voz: B(6), dvaja: 1, farby: [0xe0b52a, 0x2a5ac4] },
};
const LUDIA = 6000; // kg, o koľko je plný vozeň ťažší; brzda sa tým nezväčší, preto sa dlhšie brzdí
/** obsadenie vlaku misie pre src/vlak.js alebo null */
export const nabite = (id, co) => (bezLudi(id, co) ? { kg: 0, nic: true, prazdny: -1 } : FAN[id] ? { kg: FAN[id].nic ? 0 : LUDIA, nic: !!FAN[id].nic, prazdny: FAN[id].prazdny ?? -1 } : null);
