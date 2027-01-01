// Malé lietadlá do Hangára My Planes: skutočné stroje, údaje výrobcu, ceny v herných eurách a farby. Bez Three.js, číta to hangár, menu aj let.
// Model je v src/planes/lietadlo3d.js. Čo výrobca neuvádza, je v poli odhad a hráč to pri údaji vidí. História: len overené veci.
// Zdroje údajov: Cessna 172S: cessna.txtav.com/en/piston/cessna-skyhawk (rozmery, hmotnosti, výkony), en.wikipedia.org/wiki/Cessna_172 (profil krídla, vrtuľa, história).
/** roz = rozpätie m, dlz = dĺžka m, vys = výška m, plo = plocha krídla m², kg = prázdna hmotnosť, mtow = najväčšia vzletová, nad = využiteľné palivo l, hp = výkon motora v koňoch,
 *  rýchlosti km/h: pad = pádová s klapkami, let = cestovná, vne = najviac; sto = stúpanie m/s, dolet km, strop m, vrt = polomer vrtule m, klapky, podvozok: 'pevny' alebo 'zatahovaci'. far: trup, kridlo, pruh (hlavný pruh), prk (tenký pruh, konce a kužeľ vrtule), kabina (sklá) */
export const LIETADLA = [
  { id: 'c172', druh: 'lietadlo', n: 'Cessna 172S Skyhawk', vyr: 'ce', kat: 'Rekreačné', stup: 2, cena: 150000, roz: 11, dlz: 8.28, vys: 2.72, plo: 16.17, kg: 762, mtow: 1157, pilot: '4 osoby', mot: 'Lycoming IO-360-L2A', hp: 180, nad: 201, pad: 89, let: 230, vne: 302, sto: 3.7, dolet: 1185, strop: 4267, vrt: 0.955, klapky: true, podvozok: 'pevny', odhad: [],
    p: 'Najrozšírenejšie lietadlo sveta. Hornoplošník pre štyroch, z ktorého je dobre vidieť na zem, letí pokojne a odpustí veľa chýb.', far: { trup: '#f4f4f0', kridlo: '#f4f4f0', pruh: '#1d4f91', prk: '#c8a23a', kabina: '#1c2a33' } },
];
export const najdiLietadlo = (id) => LIETADLA.find((l) => l.id === id) || LIETADLA[0];

/** história strojov: 'rok|text' alebo celý odsek */
export const HIST_L = {
  c172: { od: 'od roku 1956', t: ['1955|V júni prvýkrát letí upravená Cessna 170 s predným kolesom namiesto ostrohy. Z nej vzniká typ 172.', '1956|Začína sa výroba, už v prvom roku vzniká vyše 1 400 kusov.', '1958|Robert Timm a John Cook vzlietajú 4. decembra v Las Vegas a pristávajú až 7. februára 1959. Vo vzduchu ostali 64 dní, 22 hodín a 19 minút, palivo brali za letu z idúceho auta. Rekord platí dodnes.', '1960|Verzia 172A dostáva šikmú zvislú chvostovú plochu.', '1963|Verzia 172D má znížený chrbát trupu a zadné okno.', '1986|Výroba sa zastavuje pre vysoké náklady na ručenie za výrobok.', '1996|Výroba sa obnovuje verziou 172R v meste Independence v Kansase.', '1998|Prichádza verzia 172S s motorom 180 koní, ktorá je v hre.', 'Do roku 2015 vzniklo viac ako 44 000 kusov, viac ako pri ktoromkoľvek inom lietadle.'] },
};
export const VYROBCA_L = {
  ce: { n: 'Cessna', kde: 'Wichita, Kansas, Spojené štáty americké', t: ['Americký výrobca malých lietadiel, dnes značka spoločnosti Textron Aviation.', '1956|Začína vyrábať typ 172, svoje najúspešnejšie lietadlo.', '1996|Po desaťročnej prestávke obnovuje výrobu jednomotorových piestových lietadiel v novom závode v Independence.'] },
};
