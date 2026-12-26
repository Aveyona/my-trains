// Zoznam vozňov a súprav v menu. Nový vozeň = nový súbor v tomto priečinku.
import { velkopriestorovy, prvaVelko } from './velkopriestorovy.js';
import { kupe, kupePrva, sluzobny, lezadlovy, lozkovy } from './kupe.js';
import { restauracny } from './restauracny.js';
import { ROZ } from './spolocne.js';
import { rozloz, odvodVozen } from '../../moje.js';
import { NAKLADNE } from './nakladne.js';
import { SERVISNE, SUPRAVY_SERVIS, SUPRAVY_MUV } from './servisne.js';

/** VAGONY.EAS je typ vozňa, VAGONY.EASQ1A vlastný vozeň hráča odvodený od typu */
export const VAGONY = new Proxy({ B: velkopriestorovy, BC: kupe, BDS: sluzobny, WR: restauracny, AP: prvaVelko, A: kupePrva, LE: lezadlovy, WL: lozkovy, ...NAKLADNE, ...SERVISNE }, { get(o, k) { if (typeof k !== 'string' || o[k]) return o[k]; const r = rozloz(k), z = r && k === k.toUpperCase() && o[r.typ]; return z ? odvodVozen(z, k, ROZ) : undefined; } });
export { SUPRAVY_SERVIS, SUPRAVY_MUV };
/** poradie za rušňom; IC podľa skutočného radenia IC 402 Šariš z roku 2008 (zelpage.cz): 350, Bp, Bp, Bmp, B, BDs, WRR, Ap, A */
export const SUBORY = { B: 'velkopriestorovy.js', AP: 'velkopriestorovy.js', BC: 'kupe.js', A: 'kupe.js', BDS: 'kupe.js', LE: 'kupe.js', WL: 'kupe.js', WR: 'restauracny.js', ...Object.fromEntries(Object.keys(NAKLADNE).map((k) => [k, 'nakladne.js'])), ...Object.fromEntries(Object.keys(SERVISNE).map((k) => [k, 'servisne.js'])) };
export const SUPRAVY = [
  { id: 'osobny', nazov: 'Osobný vlak, 8 vozňov', voz: ['B', 'B', 'BC', 'BC', 'BDS', 'WR', 'AP', 'A'] },
  { id: 'dlhy', nazov: 'Dlhý rýchlik, 12 vozňov', voz: ['B', 'B', 'B', 'B', 'BC', 'BC', 'BC', 'BDS', 'WR', 'AP', 'AP', 'A'] },
  { id: 'ic', nazov: 'IC Šariš, 8 vozňov', voz: ['B', 'B', 'B', 'BC', 'BDS', 'WR', 'AP', 'A'] },
  { id: 'nocny', nazov: 'Nočný rýchlik, 8 vozňov', voz: ['B', 'BC', 'BDS', 'LE', 'LE', 'WL', 'WL', 'LAA'] },
  { id: 'nakladny', nazov: 'Nákladný vlak, 16 vozňov', voz: ['EAS', 'EAS', 'EAS', 'FAL', 'FAL', 'ZAS', 'ZAE', 'ZAS', 'GAG', 'GAG', 'SGS', 'SGS', 'RES', 'RES', 'LAA', 'LAA'] },
  { id: 'uhlie', nazov: 'Uhoľný vlak, 18 vozňov', voz: Array(18).fill('EAS') },
  { id: 'kontajnery', nazov: 'Kontajnerový vlak, 14 vozňov', voz: Array(14).fill('SGS') },
  { id: 'cisterny', nazov: 'Cisternový vlak, 14 vozňov', voz: ['ZAE', 'ZAE', 'ZAS', 'ZAS', 'ZAE', 'ZAE', 'ZAS', 'ZAE', 'ZAE', 'ZAS', 'ZAS', 'ZAE', 'ZAE', 'ZAE'] },
  { id: 'kratky', nazov: 'Krátky vlak, 2 vozne', voz: ['B', 'BC'] },
  { id: 'sam', nazov: 'Len rušeň', voz: [] },
  ...SUPRAVY_MUV, ...SUPRAVY_SERVIS,
];
