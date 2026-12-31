// Úlohy druhého hráča v misiách okolo vápenky Varín (data/misie-varin.json, src/posun-misie.js). S druhým hráčom ich robí jeho postava, v Najtvrdšom rožku ich sám hráč spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js, poradie stráži includes/varin.php.
/** koľko vozňov sa plní pod hubicou, rovnaké číslo je v includes/varin.php */
export const HUB_VOZ = 6;
const PLN = (i) => [`Naplň ${i}. vozeň: otvor strechu, pusti vápno a zatvor ju.`, ['Otvoriť strechu kľukou', 'Pustiť vápno z hubice', 'Zavrieť strechu kľukou'], 3, `Vozeň ${i} je hotový.`];
const ODPOJ = ['Odpoj označené vozne a prehoď výhybku.', ['Zavrieť vzduchové kohúty', 'Zvesiť spojku', 'Zakývať rušňovodičovi'], 3, 'Vozne sú odpojené.'];
const STOPY = (kl) => ['Obíď vozne a nájdi čerstvé biele stopy.', { n: 5, co: 'miesto', zle: 'má čerstvé biele stopy', dobre: ['je čisté', 'má len starý prach z nakládky', 'má odtlačky robotníckych čižiem', 'je čisté, prach je tu nedotknutý', 'má stopy psa, ten špión nie je'], kl, ozn: 'Ohlásiť stopy rušňovodičovi' }, 1, 'Stopy sú nájdené.'];
/** čo vidí tajný agent u cestujúcich; prvý je starý pán, ktorý si pamätá rok 1944 a ukáže smer */
const LUDIA = [(hz) => `je starý pán: „V auguste 1944 partizáni zatarasili tunel pri Strečne vlakom a mínami. Trať stála. A ten s bielymi topánkami? Išiel ${hz > 4 ? 'až dozadu' : 'hneď vedľa'}.“`, 'má čisté hnedé topánky a číta noviny', 'má biele tenisky, ale sú nové, nie zaprášené', 'je pekárka, biela je od múky a vonia rožkami', 'má gumáky od blata', 'spí a topánky má vyzuté', 'je maliar, na topánkach má modrú farbu', 'má turistické topánky a mapu Malej Fatry'];
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const VARIN = {
  // Biele stopy: tri delenia vozňov, po každom hľadanie stôp, na konci polícia pri rampe
  xvar11: ODPOJ, xvar12: STOPY('Pozrieť ďalej'), xvar13: ODPOJ, xvar14: STOPY('Posvietiť ďalej'), xvar15: ODPOJ, xvar16: STOPY('Pozrieť ďalej'),
  xvar17: ['Vozeň je pri rampe. Zavolaj políciu a otvor ho.', ['Zavolať policajtov', 'Odistiť dvere', 'Otvoriť dvere'], 3, 'Špión aj vzorky sú u polície.'],
  // Biele topánky
  xvar21: ['Prejdi vozňami a nenápadne si pozri topánky cestujúcich.', { n: 8, co: 'cestujúci', zle: 'má topánky biele od vápna a díva sa z okna', dobre: LUDIA, kl: 'Pozrieť topánky', ozn: 'To je on, dať znamenie rušňovodičovi' }, 1, 'Muž s bielymi topánkami je nájdený.'],
  xvar22: ['Vlak stojí. Odveď muža k policajtom.', ['Ukázať preukaz agenta', 'Vziať tašku so vzorkami', 'Odovzdať ho polícii'], 3, 'Vzorky sa vrátia do vápenky.'],
  // Dvaja pod hubicou
  ...Object.fromEntries(Array.from({ length: HUB_VOZ }, (_, i) => ['hub' + (i + 1), PLN(i + 1)])),
  xvar31: ['Skontroluj strechy vozňov, dovnútra nesmie natiecť.', 'Dotiahnuť kľuku strechy', 6, 'Vápno je v suchu.'],
  xvar32: ['Zmeť vápenný prach zo striech.', 'Zmiesť prach', 6, 'Strechy sú čisté.'],
  // Najtvrdší rožok na Slovensku
  xvar41: ['Ovoňaj vozne a nájdi ten s múkou.', { n: 6, co: 'vozeň', zle: 'vonia ako pekáreň', dobre: 'štípe v nose', kl: 'Ovoňať ďalší', ozn: 'Tu je múka' }, 1, 'Múka je nájdená.'],
  xvar42: ['Vymeň nálepky, nech múka nejde do vápenky.', ['Odlepiť nálepku Vápno', 'Odlepiť nálepku Múka', 'Nalepiť ich naopak', 'Pre istotu ešte raz ovoňať'], 4, 'Nálepky sedia.'],
  xvar43: ['Vyskúšaj, čo vydrží rožok z vápna.', ['Poklepať naň prstom', 'Skúsiť doň zahryznúť', 'Udrieť doň kladivkom', 'Nájsť druhú polovicu kladivka'], 4, 'Rožok vydržal, kladivko nie.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami pri zastavení? */
export const jeVarin = (k) => /^xvar4/.test(k || '');
/** čo hráč zistil o kuse i z n; hz = hľadaný */
export const popisKusu = (q, i, hz) => { if (i === hz) return q.zle; const d = Array.isArray(q.dobre) ? q.dobre[i % q.dobre.length] : q.dobre; return typeof d === 'function' ? d(hz) : d; };
