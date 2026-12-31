// Vykládka na koľaji v areáli závodu, nie v stanici: misie s drevom do papierne Mondi SCP v Ružomberku (data/misie-mondi.json) a s obilím do sila v Spišských Vlachoch (data/misie-silo.json).
// Areál je zastávka mimo zoznamu staníc: má záporné číslo, preto ho hľadanie staníc, hlásenia, mapa ani server nevidia. Pozná ho len rozpis misie.
// Ďalší závod: riadok v AREALY a jeho misie v DO_AREALU. Cieľ misie v údajoch ostáva najbližšia stanica (server overuje polohu do 2,5 km od nej) a tovar musí mať vykládku v src/miesta-nakladky.js.
/** e = koľaj v areáli (vedľa nej má byť ďalšia, na nej stojí nakladací stroj), s = metre na nej, kde zastane rušeň, vozne sú za ním; lon, lat = to isté miesto × 1e7; m = koľko metrov je zo stanice; kam, z, pri = do vety; trolej = 1, keď je nad koľajou; k = areál, ku ktorému patrí miesto na zmenu smeru, nevykladá sa na ňom; r = do koľkých metrov od miesta platí zastavenie, inak 250; po = 1: riadok Teraz ráta vzdialenosť po koľaji, vlak sem príde rýchlo */
export const AREALY = {
  // cementáreň Ladce: vlečka odbočuje zo západného zhlavia, vlak od Púchova prejde stanicou, za ňou zmení smer a vozne tlačí
  [-89]: { name: 'Cementáreň Ladce', e: 7687, s: 150, lon: 182920481, lat: 490328388, m: 1040, kam: 'do cementárne', vNazve: /^$/, z: 'z areálu cementárne', pri: 'pri hadiciach v cementárni', co: 'Areál cementárne', v: 'v areáli cementárne', trolej: 0 },
  [-90]: { name: 'Ladce, západné zhlavie', e: 7749, s: 671, lon: 182821954, lat: 490261896, m: 1050, obrat: 1, kam: '', z: 'zo zhlavia stanice Ladce', pri: 'za stanicou Ladce', co: 'Západné zhlavie stanice Ladce', v: 'za stanicou Ladce', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 1 },
  // Chemosvit vo Svite: továreň je na slepej vlečke, z koľaje pri hale na fólie sa ide len na východ cez zhlavie stanice. Pri tlačení stojí na mieste čelo vozňov a rušeň je o dĺžku vlaku ďalej
  [-11]: { name: 'Chemosvit Svit', e: 16512, s: 40, lon: 201805196, lat: 490580699, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri silách', trolej: 0 },
  [-12]: { name: 'Chemosvit Svit', e: 16511, s: 22, lon: 201788582, lat: 490579157, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri hale na fólie', trolej: 0 },
  [-13]: { name: 'Svit, východné zhlavie', e: 16636, s: 262, lon: 202093003, lat: 490619891, m: 900, obrat: 1, kam: '', z: 'zo zhlavia stanice Svit', pri: 'za stanicou Svit', co: 'Východné zhlavie stanice Svit', v: 'za stanicou Svit', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 1 },
  // Stará stanica Kostoľany nad Hornádom: vlečky k rampe aj ku šrotu sa otvárajú len na juh, na výťažnú koľaj, kde vlak mení smer. d = smer rušňa na začiatku misie, r = z akej diaľky v metroch sa zastavenie ráta (celý vlak musí byť za výhybkou)
  [-561]: { name: 'Kostoľany, rampa', e: 19303, s: 5, d: 1, lon: 212435627, lat: 487950059, m: 910, kam: 'na starú stanicu', vNazve: /./, z: 'od rampy', pri: 'pri rampe', co: 'Rampa na starej stanici', v: 'pri rampe na starej stanici', trolej: 0 },
  [-562]: { name: 'Kostoľany, šrotovisko', e: 19293, s: 82, d: 1, lon: 212432102, lat: 487951079, m: 920, kam: 'na starú stanicu', vNazve: /./, z: 'zo šrotoviska', pri: 'pri šrote', co: 'Šrotovisko na starej stanici', v: 'pri šrotovisku na starej stanici', trolej: 0 },
  [-563]: { name: 'Kostoľany, výťažná koľaj', e: 19275, s: 165, r: 80, lon: 212454340, lat: 487872457, m: 960, obrat: 1, kam: '', z: 'z výťažnej koľaje', pri: 'na výťažnej koľaji', co: 'Výťažná koľaj', v: 'na výťažnej koľaji pri Kostoľanoch', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 0 },
  [-564]: { name: 'Stará stanica Kostoľany', e: 19301, s: 30, lon: 212429135, lat: 487958438, m: 1010, kam: 'na starú stanicu', vNazve: /./, z: 'od rampy', pri: 'pri rampe', co: 'Rampa na starej stanici', v: 'pri rampe na starej stanici', trolej: 0 },
  // Kovohuty Krompachy: na vlečku sa ide dopredu len od Margecian, preto sa na jej konci (−86) mení smer. K peci (−87) vedie slepá koľaj, vozne sa na ňu tlačia. −88 = pred vozňami, ktoré uviazli medzi hutou a stanicou
  [-86]: { name: 'Kovohuty Krompachy', e: 18322, s: 215, lon: 208718213, lat: 489216661, m: 1100, kam: 'do huty v Krompachoch', vNazve: /^$/, z: 'z areálu huty', pri: 'na konci vlečky v hute', co: 'Areál huty', v: 'v areáli huty', veta: 'Zastavil si na konci vlečky.', trolej: 0 },
  [-87]: { name: 'Kovohuty Krompachy', e: 18305, s: 112, lon: 208783077, lat: 489220127, m: 500, r: 150, kam: 'k peci', vNazve: /^$/, z: 'z areálu huty', pri: 'pri peci v areáli huty', co: 'Areál huty', v: 'v areáli huty pri peci', trolej: 0 },
  [-88]: { name: 'Kovohuty Krompachy', e: 18306, s: 14, lon: 208762220, lat: 489221110, m: 450, r: 150, spoj: 1, kam: '', vNazve: /^$/, z: 'z areálu huty', pri: 'pri uviaznutých vozňoch', co: 'Areál huty', v: 'v areáli huty pri uviaznutých vozňoch', veta: 'Pred vagónmi stoja vozne s meďou.', trolej: 0 },
  /* sklad dreva v Považskej Bystrici: od Púchova sa naň ide priamo, koľaje sa na východe končia zarážadlom; -72 = čelo naloženého vlaku na začiatku misie, vozne sú za ním pri kopách */
  [-71]: { name: 'Sklad dreva Považská Bystrica', e: 8625, s: 105, lon: 184373565, lat: 491223515, m: 530, kam: 'do skladu dreva v Považskej Bystrici', vNazve: /sklad/, z: 'zo skladu dreva', pri: 'pri kopách v sklade dreva', co: 'Sklad dreva', v: 'v sklade dreva', trolej: 0 },
  [-72]: { name: 'Sklad dreva Považská Bystrica', e: 8624, s: 60, lon: 184351188, lat: 491225362, m: 365, kam: 'do skladu dreva', vNazve: /sklad/, z: 'zo skladu dreva', pri: 'pri kopách v sklade dreva', co: 'Sklad dreva', v: 'v sklade dreva', trolej: 0, zac: { e: 8624, s: 60, d: 1 } },
  // Dolné depo pri Trenčíne: rušeň stojí tesne pred halou v lese, zo stanice Trenčín sa sem ide rovno; do Trenčianskej Teplej treba v Trenčíne zmeniť smer
  [-125]: { name: 'Dolné depo pri Trenčíne', e: 5878, s: 80, lon: 180758194, lat: 488878400, m: 1870, kam: 'do dolného depa', vNazve: /./, z: 'z dolného depa', pri: 'pri dolnom depe', co: 'Dolné depo pri Trenčíne', v: 'pri dolnom depe', trolej: 0, zac: { e: 5878, s: 80, d: 1 } },
  [-7]: { name: 'Mondi SCP Ružomberok', e: 14645, s: 420, lon: 193338650, lat: 490820111, m: 1800, kam: 'do papierne v Ružomberku', vNazve: /papiern/, z: 'z areálu papierne', pri: 'pri vykládke v papierni', co: 'Areál papierne', v: 'v areáli papierne', trolej: 0 },
  // silo je pri koľaji 18099 asi v metri 190; vlečka odbočuje zo západného zhlavia, preto vlak zo stanice najprv vytiahne vozne za výhybku (-22) a k silu ich zatlačí
  [-21]: { name: 'Obilné silo Spišské Vlachy', e: 18099, s: 150, lon: 207993700, lat: 489358800, m: 700, r: 170, kam: 'do sila v Spišských Vlachoch', vNazve: /sil[oa]/, z: 'od sila', pri: 'pri vykládke v sile', co: 'Obilné silo', v: 'pri obilnom sile', trolej: 0 },
  [-22]: { name: 'Spišské Vlachy, za výhybkou', k: -21, e: 18059, s: 1507, lon: 207934800, lat: 489308700, m: 950, r: 120, kam: 'za výhybku', vNazve: /$^/, z: 'spred výhybky', pri: 'za výhybkou na vlečku', co: 'Za výhybkou', v: 'za výhybkou na vlečku', trolej: 1 },
  /* píla Rettenmeier: zem = strana koľaje (podľa jej metrov), na ktorej stojí stroj na spevnenej ploche, susedná koľaj je tu krátka; zac = čelo vlaku na začiatku misie, ktorá sa v areáli začína */
  [-8]: { name: 'Píla Liptovský Hrádok', e: 15609, s: 140, lon: 197252873, lat: 490335836, m: 780, kam: 'na pílu v Liptovskom Hrádku', vNazve: /píl/, z: 'z vlečky píly', pri: 'pri vykládke na píle', co: 'Areál píly', v: 'na vlečke píly', trolej: 0, zem: 1, zac: { e: 15609, s: 22, d: -1 } },
  // Žilina: na skládku uhlia sa vchádza od východu, preto vlak najprv prejde na koľaj pri papierni (-56), zmení smer a vozne zatlačí pod prístrešok (-55, v metri 100 až 263). Papiereň nakladá na -57
  [-55]: { name: 'Tepláreň Žilina', e: 11434, s: 240, lon: 187621620, lat: 492187328, m: 2740, cez: -56, kam: 'do teplárne v Žiline', vNazve: /^$/, z: 'zo skládky teplárne', pri: 'pod prístreškom na skládke uhlia', co: 'Skládka uhlia', v: 'na skládke uhlia pod prístreškom', trolej: 0 },
  [-56]: { name: 'Žilina, koľaj pri papierni', e: 11454, s: 260, r: 100, lon: 187697390, lat: 492192683, m: 1800, obrat: 1, kam: '', vNazve: /^$/, z: 'z koľaje pri papierni', pri: 'na koľaji pri papierni', co: 'Koľaj pri papierni', v: 'na koľaji pri papierni', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 0 },
  [-57]: { name: 'Papiereň Žilina', e: 11490, s: 100, lon: 187684966, lat: 492212637, m: 1500, kam: 'do papierne v Žiline', vNazve: /^$/, z: 'z areálu papierne', pri: 'pri nakládke v papierni', co: 'Areál papierne', v: 'v areáli papierne', trolej: 0, zac: { e: 11490, s: 22, d: -1 } },
  /* kontajnerové prekladisko Žilina: koľaj pri ploche má východ len na východ. s = kam sa zatlačí čelo vozňov pri vykládke, zac = čelo vlaku pri nakládke, prekladač stojí na ploche južne od koľaje */
  [-51]: { name: 'Kontajnerové prekladisko Žilina', e: 10285, s: 90, lon: 187206913, lat: 492298986, po: 1, m: 1240, kam: 'na prekladisko', vNazve: /$^/, z: 'z prekladiska', pri: 'pri kontajneroch na prekladisku', co: 'Kontajnerové prekladisko', v: 'na prekladisku pri kontajneroch', trolej: 0, zem: 1, zac: { e: 10285, s: 235, d: 1 } },
  [-52]: { name: 'Žilina, koľaje pre zmenu smeru', e: 10392, s: 250, lon: 187456889, lat: 492271752, po: 1, m: 900, obrat: 1, kam: '', vNazve: /$^/, z: 'zo stanice Žilina', pri: 'na koľaji v stanici Žilina', co: 'Stanica Žilina', v: 'v stanici Žilina na koľaji, kde vlak mení smer', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 1 },
  /* skladanie vlaku z dvoch častí (src/druha-cast.js): najprv za výhybku, potom cúvnuť k vozňom na susednej koľaji; r je malé, miesta sú blízko seba */
  [-53]: { name: 'Prekladisko, druhá časť vlaku', e: 10287, s: 385, lon: 187291000, lat: 492310700, m: 390, r: 120, obrat: 1, kam: '', vNazve: /$^/, z: 'od druhej časti vlaku', pri: 'pri druhej časti vlaku', co: 'Druhá časť vlaku', v: 'pri druhej časti vlaku', veta: 'Vlak je celý.', trolej: 0 },
  [-54]: { name: 'Prekladisko, za výhybkou', e: 10343, s: 150, lon: 187334908, lat: 492303755, po: 1, m: 640, r: 200, obrat: 1, kam: '', vNazve: /$^/, z: 'spred výhybky', pri: 'za výhybkou z prekladiska', co: 'Za výhybkou', v: 'za výhybkou z prekladiska', veta: 'Odtiaľto cúvaš k druhej časti vlaku.', trolej: 1 },
  /* staničné koľaje, na ktorých vlak od Liptova zmení smer, aby sa dostal na vlečku papierne: z hlavných koľají na ňu cesta nevedie */
  [-18]: { name: 'Ružomberok, koľaje pri vlečke', e: 14592, s: 70, lon: 193088089, lat: 490836142, m: 0, kam: 'na koľaje pri vlečke', vNazve: /koľaje pri vlečke/, z: 'z koľají pri vlečke', pri: 'na koľajach pri vlečke', co: 'Ružomberok, koľaje pri vlečke', v: 'na koľajach pri vlečke', trolej: 1 },
  [-551]: { name: 'PREFA Kysak', e: 19223, s: 262, lon: 212259320, lat: 488530750, m: 700, kam: 'do výrobne nosníkov v Kysaku', vNazve: /nosník/, z: 'z areálu výrobne', pri: 'pri silách na cement', co: 'Areál výrobne nosníkov', v: 'v areáli výrobne nosníkov', trolej: 0 },
  // Magnezitka Ťahanovce: jediná koľaj cez areál (19258), vedľa nej je na západe voľné pole so sutinou. K hornej hale (19268) sa ide dvomi úvraťami, koncové koľaje majú 83 m a 55 m, preto len krátky vlak
  [-81]: { name: 'Magnezitka Ťahanovce', e: 19258, s: 700, lon: 212608596, lat: 487491916, m: 3180, kam: 'do Magnezitky', vNazve: /$^/, z: 'z areálu Magnezitky', pri: 'pri sutine v Magnezitke', co: 'Areál Magnezitky', v: 'v areáli Magnezitky', trolej: 0, zem: -1, zac: { e: 19258, s: 640, d: -1 } },
  [-82]: { name: 'Magnezitka Ťahanovce', e: 19258, s: 775, lon: 212604804, lat: 487498182, m: 3260, kam: 'do Magnezitky v Ťahanovciach', vNazve: /$^/, z: 'z areálu Magnezitky', pri: 'pri vykládke v Magnezitke', co: 'Areál Magnezitky', v: 'v areáli Magnezitky', trolej: 0, zem: -1 },
  [-83]: { name: 'Magnezitka, prvá úvrať', k: -85, e: 19265, s: 68, lon: 212577337, lat: 487523741, m: 3610, r: 35, kam: 'na prvú úvrať', vNazve: /$^/, z: 'z prvej úvrate', pri: 'na prvej úvrati', co: 'Prvá úvrať', v: 'na prvej úvrati', dalej: 'krokom zatlačte vozne cez cestu na druhú úvrať.', trolej: 0 },
  [-84]: { name: 'Magnezitka, druhá úvrať', k: -85, e: 19267, s: 15, lon: 212626850, lat: 487509713, m: 340, r: 9, kam: 'na druhú úvrať', vNazve: /$^/, z: 'z druhej úvrate', pri: 'na druhej úvrati', co: 'Druhá úvrať', v: 'na druhej úvrati', dalej: 'choďte krokom k hornej hale.', trolej: 0 },
  [-85]: { name: 'Magnezitka, horná hala', e: 19268, s: 190, lon: 212606768, lat: 487522527, m: 210, r: 60, kam: 'k hornej hale Magnezitky', vNazve: /$^/, z: 'od hornej haly', pri: 'pri vykládke pri hornej hale', co: 'Horná hala Magnezitky', v: 'pri hornej hale', trolej: 0, zem: -1 },
  // most na trati do Spišského Podhradia (src/rampova.js): vlak zo stanice odíde opačným smerom, vozne aj so žeriavom ide pred rušňom
  [-571]: { name: 'Most pri Spišských Vlachoch', e: 18067, s: 550, lon: 208030413, lat: 489394275, m: 810, r: 25, kam: 'k mostu pri Spišských Vlachoch', vNazve: /most/, z: 'od mosta', pri: 'na druhom konci mosta', co: 'Most', v: 'na druhom konci nového mosta', trolej: 0 },
  [-572]: { name: 'Spišské Vlachy, koľaj na zmenu smeru', k: -571, e: 18103, s: 170, lon: 207992960, lat: 489331161, m: 440, r: 45, kam: 'na koľaj, kde sa mení smer', vNazve: /$^/, z: 'zo stanice', pri: 'v Spišských Vlachoch, kde sa mení smer', co: 'Zmena smeru', v: 'na koľaji, kde sa mení smer', trolej: 1 },
  /* južná opravovňa vozňov v Košiciach: vlak od Trebišova k nej príde rovno, ešte pred stanicou Košice; m je preto záporné a posledná zastávka sa nahradí */
  [-60]: { name: 'Opravovňa vozňov Košice', e: 19851, s: 120, lon: 212737303, lat: 487109049, m: -1250, kam: 'k opravovni vozňov v Košiciach', vNazve: /$^/, z: 'od opravovne', pri: 'pred opravovňou vozňov', co: 'Opravovňa vozňov', v: 'pred opravovňou vozňov', veta: 'Stojíš pred opravovňou nákladných vozňov.', trolej: 0 },
  /* šrotovisko: rušeň stojí pri veľkej hromade, vozne za ním popri múroch s triedeným šrotom; bager ide po dvore na južnej strane koľaje */
  [-65]: { name: 'Šrotovisko Bytča', e: 9354, s: 14, lon: 185507667, lat: 492070205, m: 300, kam: 'na šrotovisko v Bytči', vNazve: /šrotovisk/, z: 'z vlečky šrotoviska', pri: 'pri nakládke na šrotovisku', co: 'Šrotovisko', v: 'na vlečke šrotoviska', trolej: 0, zem: -1, zac: { e: 9354, s: 5, d: -1 } },
  // terminál pohonných hmôt a Prefa pri Hornom Hričove: obe vlečky odbočujú zo stanice Dolný Hričov, od Púchova sa na ne ide priamo
  [-61]: { name: 'Terminál Horný Hričov', e: 10162, s: 195, lon: 186544695, lat: 492513758, m: 1420, kam: 'do terminálu pohonných hmôt', vNazve: /^$/, z: 'z terminálu', pri: 'pri vykládke v termináli', co: 'Terminál pohonných hmôt', v: 'v termináli pohonných hmôt', trolej: 0 },
  [-62]: { name: 'Prefa Horný Hričov', e: 9310, s: 35, lon: 186469682, lat: 492482542, m: 900, kam: 'do Prefy', vNazve: /^$/, z: 'z vlečky Prefy', pri: 'pri vykládke v Prefe', co: 'Areál Prefy', v: 'v areáli Prefy', trolej: 0 },
  /* Strojársky areál Považská Bystrica (bývalé Považské strojárne): -75 koľaj pri severných halách, -76 vlečka k teplárni na juhu, odtiaľ vlak prejde celým areálom; výroba údajov tools/strojarne-areal.py */
  [-75]: { name: 'Strojársky areál Považská Bystrica', e: 8348, s: 270, lon: 184200239, lat: 491256085, m: 825, kam: 'do strojárskeho areálu', vNazve: /$^/, z: 'z vlečky strojárskeho areálu', pri: 'pri nakládke v strojárskom areáli', co: 'Strojársky areál', v: 'v strojárskom areáli', trolej: 0, zac: { e: 8348, s: 270, d: 1 } },
  [-76]: { name: 'Strojársky areál Považská Bystrica', e: 8351, s: 600, lon: 184175304, lat: 491197285, m: 1450, kam: 'do strojárskeho areálu', vNazve: /$^/, z: 'z vlečky strojárskeho areálu', pri: 'pri teplárni v strojárskom areáli', co: 'Strojársky areál', v: 'v strojárskom areáli pri teplárni', trolej: 0, zac: { e: 8351, s: 600, d: -1 } },
};
/** areál, v ktorom sa misia začína: vlak sa tam naloží a ide k prvej stanici */
const Z_AREALU = { hpil2: -8, hmag1: -81, hzil1: -57, hzil2: -57, hbyt1: -65, hbyt2: -65, hbyt3: -65, hpst1: -76, hpst2: -75, hpst3: -75, hkon1: -51, hkon3: -51, hpbs1: -72, hkub2: -125, hkub3: -125 };
/** misie, ktoré v areáli začínajú a v prvej stanici menia smer */
const Z_OBRAT = new Set(['hkub2']);
export const arealZaciatku = (id) => Z_AREALU[id] || 0;
/** vlečka odbočuje opačným smerom, než z ktorého vlak príde: namiesto stanice zastaví na tomto mieste, zmení smer a na vlečku vozne tlačí */
const UVRAT = { hpil2: -18, hkon2: -52 };
const DO_AREALU = { hram1: -571, hmon1: -7, hmon2: -7, hmon3: -7, hspv1: -21, hspv2: -21, hspv3: -21, hsvi1: -11, hsvi2: -12, hpil1: -8, hpil2: -7, hkys1: -551, hkro1: -86, hkro2: -87, hkro3: -86, hmag2: -82, hmag3: -85, hkna1: -60, hzil3: -55, hlad4: -89, hhri1: -61, hhri2: -62, hhri3: -61, hkon2: -51, hpbs3: -71, hkub1: -125 };
/** misie zo stanice do areálu a späť: dĺžka celej cesty v metroch; na serveri MYTN_OKRUHY v includes/mondi.php */
const OKRUHY = { hmon1: 3600, hspv3: 3200, hkos3: -564, hmag3: 4160 };
export const jeOkruh = (id) => !!OKRUHY[id];
const BEZ_TROLEJA = new Set(['hsvi3', 'hkos1', 'hkos2']); /* začína v areáli, cieľ má v stanici */
/** číslo areálu, do ktorého misia vedie, 0 = končí v stanici */
export const arealMisie = (id) => DO_AREALU[id] || 0;
export const bezTroleja = (id) => BEZ_TROLEJA.has(id) || [arealMisie(id), arealZaciatku(id)].some((n) => n && !AREALY[n].trolej);
export const arealStanica = (n) => { const A = AREALY[n]; return { name: A.name, lon: A.lon, lat: A.lat, halt: false, rz: 1435, x: 0, z: 0, on: [], areal: { ...A, n: +n } }; };
export const jeNocnaZmena = (id) => id === 'hmon1', jePrekladka = (id) => id === 'hmon3';
/** trasa okruhu: zo stanice do areálu a späť */
export const okruh = (st, id) => { const s = id === 'hspv3' || id === 'hmag3' ? 0 : 1 /* k silu sa ide na západ, k Magnezitke na sever */, k = 2 * st + s; return { ciel: st, s, d: OKRUHY[id], p: [{ k, d: 0 }, { k, d: OKRUHY[id] }] }; };
const MIN = 60000, DLHSIE = { hkys2: 4 /* s nosníkom pomaly */, hkys3: 11 /* skúška mosta */ };
/** do hotového rozpisu (po naplánovaní nakládky a vykládky) pridá areál ako miesto vykládky; cp.vlecka = číslo areálu, cp.miesta = všetky miesta mimo zoznamu staníc, na ktorých misia zastaví */
export function doArealu(cp, id) {
  if (id === 'hpbs1') cp.prace = cp.prace.filter((p) => p.typ !== 'nakladka'); /* vlak je naložený, hráč zatiaľ hľadá falošné ciachy */ zArealu(cp, id); if (DLHSIE[id]) { const z = cp.body[cp.body.length - 1]; z.pr += DLHSIE[id] * MIN; z.od = Math.max(z.od, z.pr); }
  if (id === 'hkon3') return dveCasti(cp); const st = arealMisie(id); if (id === 'hsvi3') return zAreal(cp, -12, -13); if (id === 'hkos1' || id === 'hkos2') return zKostolian(cp, id); if (id === 'hkos3') return doKostolian(cp); if (!st) { if (cp.zArealu) cp.miesta = [cp.zArealu]; return cp; } if (st === -60) { const z = cp.body[cp.body.length - 1], t = AREALY[st].m / 12 * 1000, p = cp.body[cp.body.length - 2]; if (cp.body.length > 2 && p.zast === false && p.d > z.d - 2500) cp.body.splice(-2, 1); /* Košice predmestie: ku koľajam opravovne sa odbočuje pred ním */ cp.vlecka = st; cp.miesta = [st]; Object.assign(z, { st, d: z.d + AREALY[st].m, pr: z.pr + t, od: z.pr + t, zast: true, okr: 250, musi: 1 }); return cp; } cp.vlecka = st; cp.miesta = [st, ...Object.keys(AREALY).map(Number).filter((n) => AREALY[n].k === st)]; if (id === 'hsvi1') obratZa(cp, -13); if (id === 'hkro2') obratZa(cp, -86, 1); if (id === 'hzil3') obratZa(cp, -56); if (id === 'hlad4') obratZa(cp, -90); const { m } = AREALY[st], B = cp.body, z = B[B.length - 1], v = cp.prace.find((p) => p.typ === 'vykladka'), T = m / 5 * 1000; // vlečkou asi 18 km/h
  if (st === -21) {
    const p = (q, d, t, x) => ({ st: q, k: z.k, d, pr: t, od: t, zast: true, stav: '', musi: 1, okr: AREALY[q].r, ...x }), o = AREALY[-22].m, C = (a) => a / 5 * 1000 + MIN;
    if (id === 'hspv3') { const a = B[0].od + C(o), b = a + C(m), c = b + 5 * MIN + C(m); B.splice(1, 0, p(-22, o, a, { uvrat: true }), p(-21, o + m, b, { uvrat: true, od: b + 5 * MIN }), p(-22, o + 2 * m, c, { uvrat: true })); z.pr = z.od = c + C(o); if (v) v.i = 2; return cp; }
    if (id === 'hspv1') B.pop(); /* z Popradu je výhybka na vlečku ešte pred stanicou */ else { z.zast = false; z.od = z.pr; B.push(p(-22, z.d + o, z.pr + C(o), { uvrat: true })); }
    B.push(p(-21, z.d + (id === 'hspv1' ? 0 : o + m), z.pr + (id === 'hspv1' ? 0 : C(o) + C(m)))); if (v) v.i = B.length - 1; return cp;
  }
  if (id === 'hmag3') { /* dve úvrate: na prvú rušňom napred, na druhú vozne tlačí, k hale ide zase rušňom napred */
    const C = (a) => a / 4 * 1000 + MIN; let d = 0, t = B[0].od; B.pop(); for (const q of [-83, -84, st]) { d += AREALY[q].m; t += C(AREALY[q].m); B.push({ st: q, k: z.k, d, pr: t, od: t, zast: true, stav: '', musi: 1, okr: AREALY[q].r, ...(q === st ? {} : { uvrat: true }) }); }
    if (v) v.i = B.length - 1; return cp;
  }
  if (st === -571) { const o = AREALY[-572].m, C = (a) => a / 3 * 1000 + MIN, p = (q, d, t, x) => ({ st: q, k: z.k, d, pr: t, od: t, zast: true, stav: '', musi: 1, okr: AREALY[q].r, ...x }); B.pop(); /* koľaj na zmenu smeru je už v stanici */ B.push(p(-572, z.d + o, z.pr + C(o), { uvrat: true }), p(-571, z.d + o + m, z.pr + C(o) + C(m) + 6 * MIN)); if (v) v.i = B.length - 1; return cp; }
  if (jeNocnaZmena(id)) { const t = B[0].od + T + MIN, od = t + 5 * MIN; B.splice(1, 0, { st, k: z.k, d: m, pr: t, od, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); z.pr = z.od = od + T + 3 * MIN; if (v) v.i = 1; }
  else if (UVRAT[id]) { cp.uvratna = UVRAT[id]; Object.assign(z, { st: cp.uvratna, zast: true, uvrat: true, okr: 250, od: z.pr + 4 * MIN }); B.push({ st, k: z.k ^ 1, d: z.d + m, pr: z.od + T + 2 * MIN, od: z.od + T + 2 * MIN, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  else { if (!z.uvrat) { z.zast = false; z.od = z.pr; } B.push({ st, k: z.k, d: z.d + m, pr: z.od + T, od: z.od + T, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  if (id === 'hkro3') { const k = B.length - 1, v3 = B[k], T3 = v3.pr + 5 * MIN; Object.assign(v3, { od: T3, uvrat: true, musi: 1 }); cp.miesta.push(-88); cp.potom = 'Potom prejdite na druhé stanovište a pomaly cúvajte k vozňom s meďou, ktoré uviazli medzi hutou a stanicou.'; B.push({ st: -88, k: z.k, d: v3.d + AREALY[-88].m, pr: T3 + 3 * MIN, od: T3 + 5 * MIN, zast: true, stav: '', okr: 150, musi: 1 }, { ...z, d: v3.d + 1500, pr: T3 + 10 * MIN, od: T3 + 10 * MIN, zast: true, stav: '', okr: 300 }); }
  return cp;
}
/** čo výpravca povie po zastavení v areáli, z ktorého sa ide ďalej; b = práve dosiahnutá zastávka, dalej = nasledujúca */
export const spravaArealu = (A, dalej) => (A.obrat ? ' Vlak tu mení smer, prejdite na druhé stanovište.' : !A.k ? ' Po vyložení pôjdete s prázdnymi vozňami späť do stanice. Vlak tu mení smer, prejdite potom na druhé stanovište.' : ` Vlak tu mení smer. Prejdite na druhé stanovište a ${A.dalej ? A.dalej : dalej && dalej.areal ? 'krokom zatlačte vozne na vlečku k silu.' : 'vráťte prázdne vozne do stanice.'}`);
/** za poslednú stanicu rozpisu pridá miesto, kde vlak zmení smer: do areálu sa vozne tlačia späť */
function obratZa(cp, n, konc = 0) { const B = cp.body, z = B[B.length - 1], m = AREALY[n].m, pr = z.pr + m / 8 * 1000; z.zast = false; z.od = z.pr; B.push({ st: n, k: z.k, d: z.d + m, pr, od: pr + 2 * MIN, zast: true, stav: '', okr: AREALY[n].r || 250, uvrat: true, musi: 1 }); if (konc) cp.obrat = n; cp.miesta.push(n); for (const p of cp.prace) if (p.typ === 'vykladka') p.i = B.length - 1; }
/** misia sa začína v areáli n: vlak sa tam naloží, vytlačí vozne na zhlavie o a odtiaľ ide opačným smerom po trase */
function zAreal(cp, n, o) {
  const B = cp.body, z = B[0], d = AREALY[n].m, T = d / 4 * 1000 + 2 * MIN; cp.miesta = [n, o]; cp.zaciatok = n; for (const b of B.slice(1)) { b.d += d + AREALY[o].m; b.pr += T + 2 * MIN; b.od += T + 2 * MIN; }
  B.splice(0, 1, { ...z, st: n, uvrat: true }, { st: o, k: z.k, d, pr: z.od + T, od: z.od + T + MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }, { st: z.st, k: z.k, d: d + AREALY[o].m, pr: z.od + T + 2 * MIN, od: z.od + T + 2 * MIN, zast: false, stav: '' }); for (const p of cp.prace) if (p.i > 0) p.i += 2; return cp;
}
/** vlak z dvoch častí: s prvou za výhybku, cúvnuť k druhej, s celým vlakom do stanice Žilina a tam zmeniť smer na Čadcu */
function dveCasti(cp) {
  const B = cp.body, k = B[1].k, od = B[0].od, z = []; let d = 0, t = od; for (const [st, T] of [[-54, 4], [-53, 5], [-52, 5]]) { d += AREALY[st].m; t += T * MIN; z.push({ st, k, d, pr: t, od: t + MIN, zast: true, stav: '', okr: AREALY[st].r || 250, uvrat: true, musi: 1 }); }
  const o = d - B[1].d, c = t + 2 * MIN - B[1].pr; for (const b of B.slice(1)) { b.d += o; b.pr += c; b.od += c; } B.splice(1, 0, ...z); for (const p of cp.prace) if (p.i) p.i += 3; cp.miesta = [-51, -52, -53, -54]; return cp;
}
/** misia sa začína v areáli: stanica, z ktorej mala ísť, je už len prejazd */
function zArealu(cp, id) {
  const st = arealZaciatku(id); if (!st) return; cp.zArealu = st; const { m } = AREALY[st], B = cp.body, a = B[0], T = m / 5 * 1000; for (const b of B) b.d += m; for (const p of cp.prace) if (p.i) p.i++;
  for (let i = 1; i < B.length; i++) { B[i].pr += T; B[i].od += T; } B.unshift({ ...a, st, d: 0, zast: true }); Object.assign(a, { pr: a.od + T, od: a.od + T, zast: false, stav: '' });
  cp.miesta = [st]; if (Z_OBRAT.has(id)) { Object.assign(a, { zast: true, uvrat: true, okr: 250, musi: 1, od: a.pr + 2 * MIN }); for (const b of B.slice(2)) { b.pr += 2 * MIN; b.od += 2 * MIN; } }
}
/** areál z rozpisu jazdy, pri ktorom vlak práve je a kde stroj stojí na zemi; null = stroj ide po susednej koľaji */
export function arealNaZemi(cp, st, x, z) { for (const n of cp ? [cp.zArealu, cp.vlecka] : []) if (n && AREALY[n].zem && Math.hypot(st[n].x - x, st[n].z - z) < 700) return AREALY[n]; return null; }

/** stará stanica Kostoľany: vlak vyjde na výťažnú koľaj a tam zmení smer; do Hanisky mení smer ešte raz v stanici. Prácu pri rampe a pri šrote vedie src/kostolany.js (pole kos) */
function zKostolian(cp, id) {
  const juh = id === 'hkos1', p = cp.prace.find((q) => q.typ === 'nakladka'), n = juh ? 225000 : 200000 /* 5 vozňov po 45 s, 4 vozne po 50 s */; if (p) { p.kos = juh ? 1 : 2; p.nav = 0; cp.body.forEach((b, i) => { if (i) b.pr += n; b.od += n; }); } zAreal(cp, juh ? -561 : -562, -563); if (!juh) return cp; const s = cp.body[2]; Object.assign(s, { zast: true, uvrat: true, musi: 1 }); s.od += 2 * MIN; for (const b of cp.body.slice(3)) { b.pr += 2 * MIN; b.od += 2 * MIN; } return cp;
}
/** z Hanisky na starú stanicu: v stanici Kostoľany aj na výťažnej koľaji vlak zmení smer, pri rampe sa vozne zaistia */
function doKostolian(cp) {
  const B = cp.body, z = B[B.length - 1], T1 = AREALY[-563].m / 4 * 1000, T2 = AREALY[-564].m / 3 * 1000 + 2 * MIN; cp.vlecka = -564; cp.miesta = [-564, -563]; Object.assign(z, { zast: true, uvrat: true, musi: 1, od: z.pr + 2 * MIN }); const a = z.od + T1, k = a + 2 * MIN + T2;
  B.push({ st: -563, k: z.k, d: z.d + AREALY[-563].m, pr: a, od: a + 2 * MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }, { st: -564, k: z.k, d: z.d + AREALY[-563].m + AREALY[-564].m, pr: k, od: k, zast: true, stav: '', okr: 250 }); cp.prace = [{ typ: 'vykladka', i: B.length - 1, g: 0, kos: 3 }]; return cp;
}
/** čo výpravca povie po zastavení v areáli, z ktorého sa ide ďalej; b = práve dosiahnutá zastávka, dalej = nasledujúca */
