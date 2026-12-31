// Úlohy vozmajstra v misiách pre závod na pneumatiky v Púchove (data/misie-puchov.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** autá, ktoré v misii Chvost stoja pri trati; veta pokračuje po „3. auto“ */
export const AUTA = ['je zelená dodávka s roztrhnutou plachtou', 'je biela škodovka s lyžami na streche', 'je červený traktor s vlečkou sena', 'je modré auto s kajakom na streche', 'je žltá dodávka pekára', 'je sivé auto s dvoma anténami', 'je čierne auto s prasknutým svetlom', 'je oranžové auto cestárov', 'je hnedé auto s klietkou na holuby', 'je strieborné auto s novomanželskou stuhou', 'je biela dodávka s rebríkom', 'je bordové auto s prívesom na kone'];
const POCET = 5;
let C = null; // jedno prenasledovanie: L = autá na troch zastávkach, i = kde pri nich stojí chvost
const zamiesaj = (L, r) => { const o = L.slice(); for (let i = o.length - 1; i > 0; i--) { const j = r() * (i + 1) | 0; [o[i], o[j]] = [o[j], o[i]]; } return o; };
/** nová trojica zastávok: chvost je na všetkých, dve ďalšie autá sa zopakujú len raz, takže si treba pamätať prvú aj druhú zastávku */
export function novyChvost(r = Math.random) {
  const [ch, a, b, ...Z] = zamiesaj(AUTA, r), L = [[ch, a, Z[0], Z[1], Z[2]], [ch, a, b, Z[3], Z[4]], [ch, b, Z[0], Z[3], Z[5]]].map((x) => zamiesaj(x, r)); C = { ch, L }; return C;
}
const zast = (n) => (n || !C ? C || novyChvost() : C);
/** n = zastávka 0 až 2; na prvých dvoch si autá treba len pozrieť, na tretej označiť to, ktoré bolo všade. miesto(i, hz) = text i-teho auta, keď je hľadané na mieste hz */
const auta = (n) => ({ n: POCET, co: 'auto', kl: 'Pozrieť ďalšie auto', ozn: n < 2 ? 'Hotovo, autá si pamätám' : 'Toto nás sleduje', skry: 1, pozri: n < 2 ? 1 : 0, zacni: () => { if (!n) novyChvost(); }, chyba: 'Toto auto na oboch zastávkach nebolo. Spomeň si a hľadaj ďalej.', veta: (i, hz) => { const { ch, L } = zast(n), D = L[n]; if (n < 2) return D[i]; const Z = D.filter((x) => x !== ch); return i === hz ? ch : Z[i < hz ? i : i - 1]; } });
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const PUCHOV = {
  // Chvost
  xpuc11: ['Vezmi ďalekohľad, pozri si autá pri trati a zapamätaj si ich.', auta(0), 1, 'Autá máš v hlave. Uvidíme, ktoré príde znova.'],
  xpuc12: ['Pozri si autá aj tu. Ktoré stálo aj pri minulej zastávke?', auta(1), 1, 'Niektoré autá sa opakujú. Rozhodne tretia zastávka.'],
  xpuc13: ['Nájdi auto, ktoré stálo pri všetkých troch zastávkach.', auta(2), 1, 'Chvost je odhalený a číslo auta je nahlásené.'],
  // Vlak plný duší
  xpuc21: ['Nájdi dodací list, výpravca chce vidieť, čo je to duša.', ['Nájsť dodací list', 'Podčiarknuť slovo guma', 'Podať ho výpravcovi'], 3, 'Výpravca číta a červenie sa.'],
  xpuc22: ['Vo vozni sa sama nafukuje duša. Vypusti ju, kým nevytlačí dvere.', ['Pootvoriť dvere', 'Pretlačiť sa k ventilu', 'Vypustiť vzduch', 'Zatvoriť dvere'], 4, 'Duša je zase malá a tichá.'],
  xpuc23: ['Vysvetli ľuďom na nástupišti, aké duše vezieš.', ['Ukázať jednu dušu', 'Nafúknuť ju na skúšku', 'Poďakovať za čaj'], 3, 'Všetci si vydýchli a čaj bol dobrý.'],
  xpuc24: ['Vlak dostal päťdesiat diek. Vráť ich.', ['Zložiť deky na vozík', 'Podpísať papier', 'Nechať si jednu pre rušňovodiča'], 3, 'Deky sú späť, jedna ostala v rušni.'],
  // Kaučuk od mora
  xpuc31: ['Vyskúšaj vysielačku, v Púchove pôjdeš na prvom vozni.', ['Vyskúšať vysielačku', 'Povedať: Tri, dva, jeden, stoj', 'Vziať si lampu'], 3, 'Vysielačka ide, počuť ťa jasne.'],
  // Lis z pohraničia
  xpuc41: ['Skontroluj, či sa lis neposunul.', ['Zmerať medzeru vpredu', 'Zmerať medzeru vzadu', 'Porovnať so značkou'], 3, 'Lis stojí presne na značke.'],
  xpuc42: ['Jedna reťaz je voľná. Nájdi ju.', { n: 6, co: 'reťaz', zle: 'sa hýbe v ruke', dobre: 'je napnutá', kl: 'Skúsiť ďalšiu', ozn: 'Dotiahnuť reťaz' }, 1, 'Reťaz je napnutá.'],
  xpuc43: ['Pod lisom praskol drevený klin. Vymeň ho.', ['Podložiť trám', 'Vybrať prasknutý klin', 'Zatĺcť nový klin', 'Dotiahnuť reťaz'], 4, 'Nový klin drží.'],
};
/** je to úloha, ktorú sám hráč urobí tlačidlami? */
export const jePuchov = (k) => !!PUCHOV[k];

// Kaučuk od mora: spoločné pre vodiča (src/puchov.js) a druhého hráča na prvom vozni (src/karci.js)
/** hlásenie druhého hráča: meno = kto je na prvom vozni, '' = hrá ho hra; n = posledná správa z karkrok (1 až 9 metre dookola, STOJ, VOLNO) */
export const HLAS = { meno: '', n: 0 }, STOJ = 15, VOLNO = 16;
/** ako ďaleko od miesta vykládky príde vozík, rovnaké v oboch hrách; s = číslo dvojice */
export const prekazka = (s = 0) => 190 + (s % 5) * 18;
