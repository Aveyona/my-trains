// Padákové klzáky do Hangára: päť tried a jeden historický, skutočné údaje, ceny v herných eurách, farby a letové vlastnosti. Bez Three.js, číta to hangár, menu aj let.
// Zdroje (1. 1. 2027): Alpha 7 veľkosť 26 flybubble.com/advance-alpha-7, Ion 7 veľkosť S nova.eu/en/gliders/ion-7, Delta 4 ML flybubble.com/ozone-delta-4, Zeno 2 ML flybubble.com/ozone-zeno-2, Enzo 3 M flybubble.com/ozone-enzo-3,
// Randonneuse freedom-parapente.fr/en/blog/the-history-of-paragliding. Výrobcovia rýchlosti, kĺzavosť ani klesanie neuvádzajú: sú to naše odhady podľa triedy a sú v poli odhad, hráč to pri údaji vidí. Farby sú náš návrh.
/** roz = rozpätie rozloženej plachty m, plo = plocha m², kom = počet komôr, stih = štíhlosť, kg = hmotnosť padáka, pilot = vzletová hmotnosť kg, rýchlosti km/h: pad = najmenšia, let = bez zásahu, vne = so speedom;
 *  klz = kĺzavosť, kles = najmenšie klesanie m/s, obrat = obratnosť, zak = ochota zaklápať v turbulencii 0 až 1, osv = osvedčenie */
export const PADAKY = [
  { id: 'alpha7', druh: 'padak', n: 'Alpha 7', vyr: 'ad', kat: 'Školské', stup: 1, cena: 3000, osv: 'EN A', roz: 11.3, plo: 26.1, kom: 38, stih: 4.8, kg: 4.75, pilot: '70 – 95', pad: 23, let: 37, vne: 48, klz: 8.5, kles: 1.1, obrat: 0.8, zak: 0.05, odhad: ['pad', 'let', 'vne', 'klz', 'kles'],
    p: 'Prvý padák každého pilota. Letí pomaly, odpustí chyby a v turbulencii drží tvar.', far: { hlavna: '#e8541e', pas: '#f4f4ef', konce: '#1f3f7a', pos: '#1f3f7a', pri: '#f0f0ea' } },
  { id: 'ion7', druh: 'padak', n: 'Ion 7', vyr: 'no', kat: 'Rekreačné', stup: 2, cena: 4500, osv: 'EN B', roz: 11.6, plo: 26, kom: 51, stih: 5.17, kg: 4.8, pilot: '80 – 105', pad: 24, let: 38, vne: 52, klz: 9.5, kles: 1.05, obrat: 0.9, zak: 0.15, odhad: ['pad', 'let', 'vne', 'klz', 'kles'],
    p: 'Na pokojné lietanie aj prvé prelety. Doletí ďalej ako školský padák a stále sa ľahko ovláda.', far: { hlavna: '#1f8fc8', pas: '#f4f4ef', konce: '#f2b21c', pos: '#23262b', pri: '#f2b21c' } },
  { id: 'delta4', druh: 'padak', n: 'Delta 4', vyr: 'oz', kat: 'Pokročilé', stup: 3, cena: 6500, osv: 'EN C', roz: 12.16, plo: 24.4, kom: 66, stih: 6.05, kg: 5.26, pilot: '85 – 105', pad: 25, let: 39, vne: 56, klz: 10.5, kles: 1, obrat: 1, zak: 0.3, odhad: ['pad', 'let', 'vne', 'klz', 'kles'],
    p: 'Užšie a rýchlejšie krídlo na dlhé prelety. V nepokojnom vzduchu si už pýta pozorného pilota.', far: { hlavna: '#2f9a5a', pas: '#f4f4ee', konce: '#12352b', pos: '#12352b', pri: '#b8d433' } },
  { id: 'zeno2', druh: 'padak', n: 'Zeno 2', vyr: 'oz', kat: 'Výkonnostné', stup: 4, cena: 9000, osv: 'EN D', roz: 12.9, plo: 24.1, kom: 78, stih: 6.9, kg: 5.22, pilot: '95 – 110', pad: 26, let: 40, vne: 62, klz: 11.5, kles: 1, obrat: 1.05, zak: 0.5, odhad: ['pad', 'let', 'vne', 'klz', 'kles'],
    p: 'Takmer pretekárske krídlo len s dvomi radmi šnúr. Je rýchle a doletí ďaleko, v turbulencii sa však zaklopí ľahšie.', far: { hlavna: '#f4f4ef', pas: '#d23a2a', konce: '#23262b', pos: '#23262b', pri: '#d23a2a' } },
  { id: 'enzo3', druh: 'padak', n: 'Enzo 3', vyr: 'oz', kat: 'Profesionálne', stup: 5, cena: 12000, osv: 'CCC', roz: 13.4, plo: 23.7, kom: 101, stih: 7.55, kg: 5.92, pilot: '95 – 115', pad: 27, let: 41, vne: 67, klz: 12.5, kles: 0.95, obrat: 1, zak: 0.75, odhad: ['pad', 'let', 'vne', 'klz', 'kles'],
    p: 'Pretekárske krídlo so stojednou komorou. Najrýchlejšie a najďalej doletí, ale nič neodpustí.', far: { hlavna: '#23262b', pas: '#e8b21e', konce: '#c3202f', pos: '#23262b', pri: '#c3202f' } },
  // rozmery, hmotnosť a výkony sa dohľadať nepodarili, okrem počtu komôr sú to odhady podľa vtedajších padákov
  { id: 'randonneuse', druh: 'padak', n: 'Randonneuse', vyr: 'ak', kat: 'Špeciálne', spec: 'Prvý padák na lietanie z hôr', stup: 1, cena: 2500, osv: 'bez osvedčenia', roz: 7.6, plo: 24, kom: 9, stih: 2.4, kg: 5, pilot: '60 – 90', pad: 22, let: 30, vne: 34, klz: 3.5, kles: 2.4, obrat: 0.7, zak: 0.1, odhad: ['roz', 'plo', 'stih', 'kg', 'pilot', 'pad', 'let', 'vne', 'klz', 'kles'], zv: 1,
    p: 'Rok 1985: prvý padák navrhnutý len na lietanie z kopca. Deväť širokých komôr, letí pomaly a strmo dolu.', far: { hlavna: '#f0427a', pas: '#fbf6e6', konce: '#5b2a8c', pos: '#5b2a8c', pri: '#f7a21b' } },
];
export const najdiPadak = (id) => PADAKY.find((r) => r.id === id);
/** školský padák, keď hráč ešte žiadny nevybral */
export const PRVY_PADAK = 'alpha7';
export const PLOCHY_P = [['hlavna', 'Plachta'], ['pas', 'Pás a nábežná hrana'], ['konce', 'Konce krídla'], ['pos', 'Sedačka a kombinéza'], ['pri', 'Prilba']];
const hex = (c) => (typeof c === 'string' ? parseInt(c.slice(1), 16) : c);
/** farby padáka ako čísla: pôvodné, alebo zmenené v d.f = { hlavna, pas, konce, pos, pri } */
export function farbyPadaka(r, d) { const o = {}; for (const [k] of PLOCHY_P) o[k] = hex((d && d.f && d.f[k]) || r.far[k]); return o; }
/** letové vlastnosti v tvare KRIDLO zo src/lietanie.js (m/s) */
export function letovePadaka(r) { const q = (v) => +(v / 3.6).toFixed(2); return { vt: q(r.let), vmin: q(r.pad), vmax: q(r.vne), kles: r.kles, klz: r.klz, obrat: r.obrat }; }

/** história do Hangára, len overené veci. Tvar riadka: 'rok|text' alebo celý odsek. */
export const HIST_P = {
  alpha7: { od: 'školský padák', t: ['Alpha 7 má osvedčenie EN/LTF A, najbezpečnejšiu triedu, v ktorej sa lieta vo výcviku.', 'Veľkosť 26 má 38 komôr, plochu 26,1 m² a váži 4,75 kilogramu.'] },
  ion7: { od: 'od roku 2023', t: ['2023|V apríli dostáva veľkosť S osvedčenie EN/LTF B.', 'Má 51 komôr a tri rady šnúr, veľkosť S váži 4,8 kilogramu.'] },
  delta4: { od: 'športová trieda', t: ['Delta 4 má osvedčenie EN C. Veľkosť ML má 66 komôr a rozpätie 12,16 metra.', 'Podľa výrobcu je o 3 km/h rýchlejšia ako jej predchodkyňa Delta 3.'] },
  zeno2: { od: 'dvojradové krídlo', t: ['Zeno 2 má osvedčenie EN D a len dva rady šnúr. Veľkosť ML má 78 komôr a rozpätie 12,9 metra.', 'Podľa výrobcu je asi o 7 km/h rýchlejšia ako prvé Zeno.'] },
  enzo3: { od: 'pretekárska trieda', t: ['Enzo 3 má osvedčenie CCC, ktoré platí pre pretekárske padáky. Veľkosť M má 101 komôr a rozpätie 13,4 metra.'] },
  randonneuse: { od: 'rok 1985', t: ['1978|Parašutisti z klubu v Annemasse vo Francúzsku skúšajú odštartovať so svojimi padákmi zo svahu a pristáť v doline. Prvý zletí André Bohn.', '1979|5. mája vzniká prvý klub padákového lietania Les Choucas, výcvik sa robí v Mieussy.', '1985|Laurent de Kalbermatten predstavuje Randonneuse, prvý padák navrhnutý priamo na lietanie z kopca. Má deväť komôr, menej priedušnú látku a menej pružné šnúry, preto doletí ďalej ako zoskokové padáky.'] },
};
export const VYROBCA_P = { ad: { n: 'Advance', web: 'advance.swiss' }, no: { n: 'Nova', web: 'nova.eu' }, oz: { n: 'Ozone', web: 'flyozone.com' }, ak: { n: 'Ailes de K', web: '' } };
