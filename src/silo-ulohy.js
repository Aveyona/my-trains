// Úlohy vozmajstra v misiách do obilného sila Spišské Vlachy (data/misie-silo.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const SILO = {
  // Raňajky pre kurčatá
  xspv11: ['Obíď vozne a nájdi veko, ktoré nie je dovreté.', { n: 6, co: 'veko', zle: 'je pootvorené', dobre: 'je zavreté', kl: 'Pozrieť ďalšie', ozn: 'Zavrieť veko' }, 1, 'Veko je zavreté.'],
  xspv12: ['Vezmi z každého vozňa vzorku zrna.', 'Odobrať vzorku', 9, 'Vzorky zo všetkých vozňov sú pripravené.'],
  xspv13: ['Poklop na vzorky sa zasekol. Uvoľni ho.', ['Poklepať po závese', 'Potiahnuť páku', 'Otvoriť poklop'], 3, 'Poklop je uvoľnený.'],
  // Zrno nesmie zmoknúť
  xspv21: ['Zavri veká na všetkých vozňoch.', 'Zavrieť veko', 9, 'Veká sú zavreté.'],
  xspv22: ['Prejdi vlak a nájdi veko, ktoré povolilo.', { n: 6, co: 'veko', zle: 'povolilo', dobre: 'drží', kl: 'Skontrolovať ďalšie', ozn: 'Zaistiť veko' }, 1, 'Všetky veká držia.'],
  xspv23: ['Nazri pod veká a skontroluj, či je zrno suché.', 'Skontrolovať zrno', 4, 'Zrno je suché.'],
  xspv24: ['Západka veka povolila. Zaisti ju.', ['Pritlačiť veko', 'Zaklapnúť západku', 'Zaistiť závlačkou'], 3, 'Západka drží.'],
  // Zarastená vlečka
  xspv31: ['Priprav ručnú výhybku na vlečku.', ['Očistiť jazyky výhybky', 'Namazať výmenu', 'Prehodiť závažie', 'Zaistiť zámkom'], 4, 'Výhybka vedie na vlečku.'],
  xspv32: ['Odprac konáre z koľaje.', 'Odtiahnuť konár', 5, 'Koľaj je voľná.'],
  xspv33: ['Postráž priecestie, kým vlak prejde.', ['Pozrieť sa vľavo', 'Pozrieť sa vpravo', 'Zastaviť dopravu', 'Zamávať rušňovodičovi'], 4, 'Priecestie je strážené.'],
};
