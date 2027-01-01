// Druhy oblakov My Planes: desať základných druhov podľa medzinárodného atlasu oblakov. Jeden zoznam číta editor počasia (výber druhu, náhľad, obvyklé výšky)
// aj hra (src/planes/pocasie-mapa.js a kreslenie oblakov). Bez väzby na Three.js a na stránku. Nový druh = nový záznam s ďalším číslom q, staré čísla sa nemenia, sú uložené v počasí.
// q = číslo uložené v objekte oblaku, id a skr = skratka, n = slovenský názov, lat = medzinárodný názov, ur = úroveň (UROVNE), tvar = ako sa kreslí (kopa, veza, vrstva, ovce, riasa, zavoj),
// dno = obvyklý spodok [od, do] m n. m., hr = obvyklá hrúbka [od, do] m, f = farba vrchu, tien = stmavenie spodku 0 až 1, zr = zrážky (0 žiadne, 1 mrholenie, 2 dážď, 3 lejak a blesky),
// a = krytie v hre 0 až 1, uc = účinok na let: stup m/s stúpania pod spodkom, dazd 0–1, turb 0–1, vid = dohľad v zrážkach km (0 = nemení), tien 0–1 ako veľmi tieni zem a tlmí termiku, obl 0–1 ako veľmi ráta do zamračenej oblohy, nizky 1 = jeho spodok je strop termiky
// vzor = hodnoty nového oblaku tohto druhu (r polomer oblasti m, dno, vrch m n. m., kr hustota %, mn množstvo %), opis = ako vyzerá, let = čo znamená pre pilota.
export const UROVNE = { v: 'Vysoké oblaky', s: 'Stredné oblaky', n: 'Nízke oblaky', z: 'Oblaky rastúce do výšky' };
export const OBLAKY_DRUHY = [
  { q: 0, id: 'cu', skr: 'Cu', n: 'Kopa', lat: 'Cumulus', ur: 'z', tvar: 'kopa', dno: [600, 2500], hr: [200, 2500], f: '#ffffff', tien: 0.35, zr: 0, a: 0.95, uc: { stup: 1.8, dazd: 0, turb: 0.1, vid: 0, tien: 0.35, obl: 0.7, nizky: 1 }, vzor: { r: 900, dno: 1800, vrch: 2600, kr: 70, mn: 45 },
    opis: 'Biela kopa s rovným spodkom a vypuklým vrchom, termický oblak pekného dňa.', let: 'Stojí nad stúpavým prúdom. Pod tmavým rovným spodkom to nesie, v tieni medzi kopami klesá.' },
  { q: 2, id: 'cb', skr: 'Cb', n: 'Búrkový oblak', lat: 'Cumulonimbus', ur: 'z', tvar: 'veza', dno: [800, 2500], hr: [4000, 10000], f: '#e9edf3', tien: 0.8, zr: 3, a: 1, uc: { stup: 6, dazd: 1, turb: 0.8, vid: 7, tien: 1, obl: 1, nizky: 1 }, vzor: { r: 3500, dno: 1500, vrch: 9000, kr: 100, mn: 100 },
    opis: 'Mohutná veža s nákovou hore a tmavým spodkom. Lejak, blesky, krúpy a nárazy vetra.', let: 'Nebezpečný. Nasáva vzduch zospodu tak silno, že z neho nevyletíš. Drž sa ďaleko a pristaň včas.' },
  { q: 9, id: 'sc', skr: 'Sc', n: 'Slohová kopa', lat: 'Stratocumulus', ur: 'n', tvar: 'ovce', dno: [500, 2500], hr: [200, 800], f: '#f1f3f5', tien: 0.5, zr: 0, a: 0.92, uc: { stup: 0.5, dazd: 0, turb: 0.08, vid: 0, tien: 0.6, obl: 0.9, nizky: 1 }, vzor: { r: 8000, dno: 1500, vrch: 1900, kr: 80, mn: 75 },
    opis: 'Nízke sivobiele valce a hrudy, medzi ktorými presvitá obloha.', let: 'Zatieni zem a termika slabne. Pod vrstvou býva pokojný vzduch, horské hrebene môžu byť v oblaku.' },
  { q: 1, id: 'st', skr: 'St', n: 'Sloha', lat: 'Stratus', ur: 'n', tvar: 'vrstva', dno: [200, 1500], hr: [100, 600], f: '#d9dee2', tien: 0.25, zr: 1, a: 0.9, uc: { stup: 0, dazd: 0.08, turb: 0, vid: 12, tien: 0.9, obl: 1, nizky: 1 }, vzor: { r: 9000, dno: 900, vrch: 1200, kr: 90, mn: 100 },
    opis: 'Nízka jednoliata sivá vrstva, ako hmla, ktorá sa zdvihla zo zeme. Občas z nej mrholí.', let: 'Zakrýva kopce a štartoviská. Termika pod ňou nie je, nad ňou býva jasno a pokoj.' },
  { q: 8, id: 'ns', skr: 'Ns', n: 'Dažďová sloha', lat: 'Nimbostratus', ur: 'n', tvar: 'vrstva', dno: [400, 2500], hr: [1500, 5000], f: '#aab2bb', tien: 0.7, zr: 2, a: 0.97, uc: { stup: 0, dazd: 0.6, turb: 0.12, vid: 8, tien: 1, obl: 1, nizky: 1 }, vzor: { r: 15000, dno: 1000, vrch: 4000, kr: 100, mn: 100 },
    opis: 'Hrubá tmavosivá vrstva bez tvaru, z ktorej trvalo prší alebo sneží.', let: 'Dážď, slabý dohľad a žiadna termika. Na lietanie sa nehodí.' },
  { q: 6, id: 'ac', skr: 'Ac', n: 'Vyvýšená kopa', lat: 'Altocumulus', ur: 's', tvar: 'ovce', dno: [2500, 6000], hr: [200, 1000], f: '#f6f7f8', tien: 0.3, zr: 0, a: 0.85, uc: { stup: 0, dazd: 0, turb: 0.05, vid: 0, tien: 0.4, obl: 0.7, nizky: 0 }, vzor: { r: 10000, dno: 3500, vrch: 4000, kr: 70, mn: 65 },
    opis: 'Biele a sivé chumáče v radoch alebo vlnách, známe barančeky.', let: 'Na let priamo nepôsobí. Ráno často ohlasuje popoludňajšie búrky.' },
  { q: 7, id: 'as', skr: 'As', n: 'Vyvýšená sloha', lat: 'Altostratus', ur: 's', tvar: 'zavoj', dno: [2500, 6000], hr: [500, 3000], f: '#c9d0d7', tien: 0.2, zr: 0, a: 0.72, uc: { stup: 0, dazd: 0, turb: 0, vid: 0, tien: 0.75, obl: 0.9, nizky: 0 }, vzor: { r: 15000, dno: 3500, vrch: 5000, kr: 85, mn: 100 },
    opis: 'Sivý závoj cez celú oblohu, slnko cez neho vidno ako cez matné sklo.', let: 'Zoslabí slnko, termika je slabá alebo žiadna. Často prichádza pred dažďom.' },
  { q: 3, id: 'ci', skr: 'Ci', n: 'Riasa', lat: 'Cirrus', ur: 'v', tvar: 'riasa', dno: [6000, 12000], hr: [200, 1500], f: '#f7fbff', tien: 0, zr: 0, a: 0.6, uc: { stup: 0, dazd: 0, turb: 0, vid: 0, tien: 0.08, obl: 0.25, nizky: 0 }, vzor: { r: 15000, dno: 8000, vrch: 8600, kr: 40, mn: 40 },
    opis: 'Jemné biele vlákna a háčiky z ľadových kryštálov, vysoko nad všetkým.', let: 'Na let nepôsobí. Keď hustne od západu, do dňa sa počasie zhorší.' },
  { q: 4, id: 'cc', skr: 'Cc', n: 'Riasová kopa', lat: 'Cirrocumulus', ur: 'v', tvar: 'ovce', dno: [6000, 12000], hr: [100, 500], f: '#fbfdff', tien: 0, zr: 0, a: 0.7, uc: { stup: 0, dazd: 0, turb: 0, vid: 0, tien: 0.1, obl: 0.3, nizky: 0 }, vzor: { r: 12000, dno: 7500, vrch: 7800, kr: 55, mn: 60 },
    opis: 'Drobné biele zrnká a vlnky bez tieňa, veľmi vysoko.', let: 'Na let nepôsobí. Vo výške je nepokojný vzduch a počasie sa bude meniť.' },
  { q: 5, id: 'cs', skr: 'Cs', n: 'Riasová sloha', lat: 'Cirrostratus', ur: 'v', tvar: 'zavoj', dno: [6000, 12000], hr: [200, 1500], f: '#f1f7fd', tien: 0, zr: 0, a: 0.3, uc: { stup: 0, dazd: 0, turb: 0, vid: 0, tien: 0.25, obl: 0.45, nizky: 0 }, vzor: { r: 20000, dno: 8000, vrch: 9000, kr: 35, mn: 100 },
    opis: 'Priesvitný mliečny závoj, okolo slnka robí svetelný kruh.', let: 'Slnko trochu zoslabne a termika s ním. Prichádza pred teplým frontom.' },
];
const PODLA_Q = []; for (const d of OBLAKY_DRUHY) PODLA_Q[d.q] = d;
export const POCET_DRUHOV = PODLA_Q.length;
/** druh podľa čísla uloženého v objekte, neznáme číslo = kopa */
export const druhOblaku = (q) => PODLA_Q[q] || PODLA_Q[0];
/** množstvo oblakov v oblasti 0 až 1; staršie objekty ho nemajú a sú plné */
export const mnozstvo = (u) => (u.mn === undefined ? 100 : u.mn) / 100;
/** je oblak v obvyklej výške svojho druhu? */
export const vObvyklejVyske = (u) => { const d = druhOblaku(u.q), h = u.vrch - u.dno; return u.dno >= d.dno[0] && u.dno <= d.dno[1] && h >= d.hr[0] && h <= d.hr[1]; };
