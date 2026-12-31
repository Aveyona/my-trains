// Úlohy vozmajstra v misiách okolo výrobne krmív Okoličné (data/misie-krmiva.json). S druhým hráčom ich robí jeho postava, sám hráč ich spraví tlačidlami pri zastavení. Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo] */
export const KRMIVA = {
  // Zrno pred snehom
  xkrm11: ['Obíď vozne a skontroluj zámky na strechách.', 'Skontrolovať strechu', 4, 'Strechy sú zavreté, zrno ostane suché.'],
  xkrm12: ['Niekde sa sype zrno. Pozri výpuste a nájdi tú, ktorá netesní.', { n: 6, co: 'výpusť', zle: 'netesní, sype sa z nej zrno', dobre: 'je zavretá', kl: 'Pozrieť ďalšiu', ozn: 'Zatvoriť a zaistiť' }, 1, 'Výpusť je zavretá a zrno sa nesype.'],
  xkrm13: ['Odober vzorku zrna pre laboratórium.', ['Otvoriť malý poklop', 'Nabrať zrno do obálky', 'Zavrieť poklop'], 3, 'Vzorka je pripravená.'],
  xkrm14: ['Vietor nadvihuje strechu. Zaisti ju.', ['Pritlačiť strechu', 'Zaistiť vpredu', 'Zaistiť vzadu'], 3, 'Strecha drží.'],
  // Teplé zrno
  xkrm21: ['Zmeraj zrno vo vozňoch a nájdi to, ktoré sa zohrieva.', { n: 6, co: 'vozeň', zle: 'má 38 °C, zrno sa zohrieva', dobre: 'má 16 °C', kl: 'Zmerať ďalší', ozn: 'Označiť teplý vozeň' }, 1, 'Teplý vozeň je označený.'],
  xkrm22: ['Vyvetraj teplý vozeň.', ['Otvoriť prvý poklop', 'Otvoriť druhý poklop', 'Prehrabať zrno', 'Privrieť poklopy'], 4, 'Para je vonku a zrno prestalo hriať.'],
  xkrm23: ['Zmeraj teplotu znova na viacerých miestach.', 'Zmerať teplotu', 4, 'Všade je menej ako 25 °C, zrno chladne.'],
  xkrm24: ['Poklop sa zasekol. Uvoľni ho.', ['Poklepať po závese', 'Potiahnuť páku', 'Otvoriť poklop'], 3, 'Poklop je otvorený.'],
  // Výmena do rána
  xkrm31: ['Vymeň vozne: plné na vlečku, prázdne k vlaku.', ['Prehodiť výhybku na vlečku', 'Pristaviť plné vozne', 'Pripojiť prázdne vozne', 'Vrátiť výhybku'], 4, 'Plné vozne sú na vlečke, prázdne idú s tebou.'],
  xkrm32: ['Prejdi pozdĺž vlaku a nájdi zatvorený kohút.', { n: 8, co: 'kohút', zle: 'je zatvorený', dobre: 'je otvorený', ozn: 'Otvoriť kohút' }, 1, 'Kohút je otvorený, brzdí celý vlak.'],
  xkrm33: ['Posvieť do prázdnych vozňov, či sú čisté.', 'Posvietiť do vozňa', 5, 'Vozne sú čisté.'],
  xkrm34: ['Spriahadlo je tuhé. Rozhýb ho a dotiahni.', ['Poklepať po skrutke', 'Namazať závit', 'Dotiahnuť spriahadlo'], 3, 'Spriahadlo je dotiahnuté.'],
};
