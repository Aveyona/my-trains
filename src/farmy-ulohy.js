// Úlohy veterinára v misiách druhej a tretej farmy. Samostatne, aby src/karci.js neťahal grafiku fariem.
/** úlohy veterinára: [čo robiť teraz, tlačidlo, koľkokrát, hotovo]; kreslí ich src/karci.js */
export const VETERINAR = {
  pecat: ['Skontroluj pečate na kontajneroch.', 'Skontrolovať pečať', 4, 'Pečate sú celé, vlak môže ísť.'],
  vzorky: ['Odober vzorky a ulož ich do chladu.', ['Odobrať vzorku', 'Odobrať vzorku', 'Odobrať vzorku', 'Uložiť do chladu'], 4, 'Vzorky sú v chlade, vlak môže ísť.'],
  stado: ['Skontroluj zvieratá pred cestou.', ['Skontrolovať kravy', 'Skontrolovať teľatá', 'Zavrieť vozne'], 3, 'Stádo je pripravené, vlak môže ísť.'],
  xfar41: ['Odmeraj teplotu v boxe.', ['Odmerať teplotu', 'Zapnúť chladenie', 'Odmerať znova'], 3, 'V boxe je 5 stupňov.'],
  xfar42: ['Doplň do boxu ľad.', ['Vyliať vodu', 'Pridať ľad', 'Pridať ľad', 'Zavrieť box'], 4, 'Ľad je doplnený.'],
  xfar51: ['Ukáž hliadke papiere.', ['Ukázať povolenie', 'Ukázať zoznam vozňov', 'Podpísať'], 3, 'Hliadka vás púšťa ďalej.'],
  xfar52: ['Obíď kontajnery a skontroluj tesnenia.', 'Skontrolovať tesnenie', 4, 'Všetko tesní.'],
  xfar53: ['Vydezinfikuj kolesá.', 'Postriekať kolesá', 4, 'Kolesá sú čisté.'],
  xfar61: ['Dotiahni uvoľnený uzáver.', ['Nasadiť kľúč', 'Dotiahnuť', 'Dotiahnuť', 'Vydezinfikovať'], 4, 'Uzáver drží.'],
  xfar62: ['Skontroluj pečate na kontajneroch.', 'Skontrolovať pečať', 4, 'Pečate sú celé.'],
  xfar63: ['Vydezinfikuj vozne pred závodom.', 'Postriekať vozeň', 5, 'Vlak je čistý.'],
  xfar71: ['Vydezinfikuj prázdne vozne.', 'Postriekať vozeň', 5, 'Vozne sú čisté.'],
  xfar72: ['Vystel vozne slamou.', 'Rozhodiť slamu', 5, 'Vo vozňoch je slama.'],
  xfar81: ['Skontroluj chladenie vzoriek.', ['Odmerať teplotu', 'Pridať ľad', 'Zavrieť box'], 3, 'Vzorky sú v chlade.'],
  xfar82: ['Pošli laboratóriu zoznam vzoriek.', ['Prečítať štítky', 'Zapísať čísla', 'Odoslať zoznam'], 3, 'Laboratórium má zoznam.'],
  xfar91: ['Napoj stádo.', ['Naliať vodu', 'Naliať vodu', 'Naliať vodu', 'Naliať vodu'], 4, 'Stádo je napojené.'],
  xfar92: ['Upokoj zvieratá.', ['Prihovoriť sa im', 'Pohladiť kravu', 'Pridať seno'], 3, 'Stádo je pokojné.'],
  xfar93: ['Pomôž teľaťu.', ['Pomôcť mu vstať', 'Podať mlieko', 'Skontrolovať nohy'], 3, 'Teľa je v poriadku.'],
};
