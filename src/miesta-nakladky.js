// Kde sa tovar naozaj nakladá (n) a vykladá (v). Zdroje:
//  [1] ŽSR, Podmienky používania železničnej siete 2019, príloha 5.3.1.2.A: zoznam vlečiek podľa dopravní (stanica a majiteľ vlečky),
//  [2] OpenStreetMap: vlečky k lomom, baniam, cementárňam, silám a mlynom (assets/nasypky.json, tools/nasypky.py),
//      Vlečka Mondi SCP odbočuje medzi Liskovou a Ružomberkom, v hre patrí k Ružomberku.
//      Vlečka Poľnonákupu Liptov v Okoličnom: povolenie č. 94 z roku 1997 (zoznam Dopravného úradu, 2014) a mikulas.dnes24.sk z roku 2011. V [1] nie je, dovoz obilia je odvodený z činnosti firmy (sušenie a skladovanie obilia, výroba krmív).
//      Vlečka k silu v Trenčíne-Zlatovciach je v [1] (km 121,357). Že sa po nej obilie aj dováža, je odvodené z výroby krmív pri sile.
//      Vlečka U. S. Steel v Turni nad Bodvou (lom Včeláre) je v [1] a píše o nej aj sk.nipponsteel.com, vlak Kamenár.
//      Chemosvit vo Svite: vlečka je v [1], granulát sa po nej vozil (chemosvitgroup.com, História dopravy). Že granulát ide z Biskupíc a fólie odchádzajú vlakom, je úsudok.
//      Bratislava-Rača: mäsokombinát, terminál pohonných hmôt a veľkosklad železa mali vlečky okolo roku 2000 (rail.sk/arp/slovakia/ba/ba-zst.htm), dnes sa k nim vlakom nevozí. Druh tovaru je úsudok.
//      Prefa Sučany: vlečka je v [1] pri Vrútkach nákladnej stanici, jej kilometer 311,54 aj koľaje sú však pri stanici Sučany. Že sa po nej vozil cement, štrk a rúry, je úsudok.
//      Dolomit zo starej stanice Kostoľany nad Hornádom do Hanisky pre U. S. Steel: vlaky.net, správa 5656 z roku 2015. Či sa vozí aj dnes, sme neoverili.
//      Kovohuty Krompachy: vlečka je v [1], koks a odvoz medi po koľaji opisuje štúdia z roku 2023 (enviroportal.sk/eia/dokument/376805). Odkiaľ koks ide, je úsudok. Tank po vlečke doložený nie je, prišiel po vykoľajení v roku 2019.
//      Piešťany, sklad dreva: stohy guľatiny pri slepých koľajach sú na leteckej snímke, že sa nakladá na vlaky, je úsudok. Bahno a socha sú len v misiách (data/misie-piestany.json).
//      Košice, sklady pri Hornáde (vlaky.net, objekt 217): hromady kmeňov pod portálovým žeriavom a kameniva pri koľaji sú na leteckej snímke. Že sa drevo nakladá a kamenivo vykladá, je úsudok.
//      Papiereň v Žiline: vlečka je na mape aj na leteckej snímke, odvoz papiera po koľaji je úsudok. Debny a toaletný papier sú len v misiách (data/misie-zilina.json).
//      Železničné opravovne vo Vrútkach: vlečka je na vlaky.net, dovoz ocele po nej je úsudok.
//      Terminál pohonných hmôt pri Hornom Hričove: vlečka a koľajová váha sú v zmluvách z rokov 2018 a 2020 (crz.gov.sk), sklad nafty v zozname okresného úradu (minv.sk, 2022).
//      Strojársky areál v Považskej Bystrici (bývalé Považské strojárne): vlečka je v [1] (Tepláreň), stroje a ložiská sa v závode vyrábali (historickapb.sk). Že dnes po koľaji chodí oceľ, plech, stroje a ložiská, je úsudok.
//      Kontajnerové prekladisko v Žiline (vlečka je v [1]): diely pre automobilku a vlak s rozloženými autami z 30. 6. 2007 sú na k-report.net, Terminál Žilina s novou perspektívou.
//      Liehovar v Zlatovciach: vlečka je v [1], stáčanie liehu z cisterien v crz.gov.sk 3998537. Že lieh ide do Slovnaftu a melasa z cukrovarov, je úsudok, sklady pri stanici majú účel vymyslený.
//      Sklad hnojív v Trenčianskych Bohuslaviciach: vlečka je v [1] (Agropodnik Trnava), prečerpávanie tovaru do nádrží na jej konci je na snímkach z roku 2009 (vlaky.net, objekt 1600). Že sa sem vozilo hnojivo zo Šale, je úsudok. Vlečka výrobcu je v [1] pri stanici Trnovec nad Váhom.
//      Leopoldov: vlečka k liehovaru je v starom programe rozvoja mesta, vlečka väznice na vlaky.net (objekt 1115). Bioetanol z kukurice opisuje enviroportal.sk 316263. Čo sa dnes po vlečkách naozaj vozí, je úsudok.
//      Závod na pneumatiky v Púchove: vlečka v km 157,6 (vlaky.net) a vlaky s kaučukom z prístavu Koper do Púchova (railtarget.cz). Že pneumatiky odchádzajú vlakom, je úsudok; stroje sú len v misii z roku 1948.
//      Drevársky závod Pezinok: vlečka stanice Pezinok je v [1] (km 18,490 a 19,235). Že vedie do bývalého drevokombinátu a že po nej ide guľatina dnu a dosky von, je úsudok.
//      Drevina Turany: vlečka stanice Turany je v [1] (km 307,888, dnes PEGASS SK). Že je to práve vlečka pri areáli Dreviny a že po nej idú drevo a dvere, je úsudok.
//      Závod na transformátory v Bratislave-Rači: vlečka je v [1] (z koľaje 17), výroba od roku 1967 (openiazoch.zoznam.sk). Že po koľaji idú plech, olej a transformátory, je úsudok.
//      Vápenka Dolvap vo Varíne: vlečka je v [1], vápno sa do vozňov plní hubicou na koľaji č. 6 (enviroportal.sk, integrované povoľovanie). Odberatelia po koľaji doložení nie sú, preto vápno odchádza bez miesta vykládky. „Vápno a múka“ je vymyslený náklad misie Najtvrdší rožok.
//      Veľké Kostoľany: banány po koľaji v rokoch 2004 až 2007 opisuje k-report.net, dovoz kameniva a ocele do stavebného areálu na druhej strane stanice je úsudok.
//      Opravovňa vozňov v Trnave: vlečka je v opise stanice (vlaky.net, objekt 532), opravy opisuje zostt.sk.
//      Strojárne Trnava (bývalé Coburgove závody a automobilka): vlečka je v [1], oceľ, výkovky a stroje sú odvodené z výroby. Skláreň vlákien Trnava má koľaj z tej istej vlečky, dnes surovinu vozia kamióny (enviroportal.sk/eia/dokument/296701), že piesok, vápenec a vlákno išli po koľaji, je úsudok. Drôt a káble sú len v misiách.
//      Obilné silo v Novom Meste nad Váhom: vlečka je v [1], silo s koľajou uvádza zoznam intervenčných skladov Európskej únie. Výhybky a koľajnice stoja na vozňoch už naložené, žeriav na ne hra nemá.
//      Bratislava predmestie: cisterny do bývalej Dynamitky v roku 2014 (railtrains.sk, článok 1375) a prípravky na čistenie potrubia do teplárne (railpage.net, 2021). Že hnojivá a prísady do gumy odchádzali vlakom, je úsudok.
//  [3] ŽSR, Service Facilities: terminály kombinovanej dopravy Žilina, Košice a Dobrá.
//      Automobilka pri Trnave: vlečka je v [1], vlaky s autami opisujú vlaky.net (správa 3351) a railpage.net (júl 2006). Prvý vlak a krúpy sú len v misiách (data/misie-automobilka.json), vlaky v nich stoja už naložené.
// Stanica je tu len vtedy, keď je druh tovaru jasný z majiteľa vlečky. Čo doložené nie je, sa nenakladá: vlak tam stojí už naložený.
const T = `
drevo n: Betliar=Lesy SR; Brezno=Lesy SR; Hronec=Lesy SR; Dobšiná=Mestské lesy Dobšiná; Dunajská Streda=Lesy SR; Jasov=Lesy Svätého Huberta; Kriváň=Lesy SR; Lietavská Lúčka=Lesy SR; Lipovník=Lesy SR; Lučenec=Lesy SR; Malá Lodina=Mestské lesy Košice; Michalovce=Lesy SR; Mníšek nad Hnilcom=Lesy SR; Muráň=Lesy SR; Nitrianske Pravno=Lesy SR; Nižná Slaná=Lesy SR; Nováky=Lesy SR; Polomka=Lesy SR; Heľpa=Lesy SR; Považská Bystrica=Lesy SR; Príbovce-Rakovo=Lesy SR; Radvaň nad Laborcom=Lesy SR; Revúca=Lesy SR; Rimavská Baňa=Lesy SR; Rimavská Sobota=Lesy SR; Ružomberok=Lesy SR; Sečovce=Lesy SR; Slanec=Lesy SR; Švedlár=Lesy SR; Topoľčany=Lesy SR; Topoľčianky=Lesy SR; Trenčianska Turná=Lesy SR; Trnovec nad Váhom=Lesy SR; Udavské=Lesy SR; Veľké Kozmálovce=Lesy SR; Veľké Uherce=Lesy SR; Vígľaš=Lesy SR; Vranov nad Topľou=Lesy SR; Vrútky=Lesy SR
drevo v: Ružomberok=Mondi SCP; Nižný Hrabovec=Bukocel; Zvolen nákladná stanica=Bučina DDD; Malacky=Swedspan; Banská Bystrica=Doka Drevo
štrk n: Varín=Dolvap; Mníchova Lehota=Kameňolomy; Kostoľany nad Hornádom=Carmeuse; Slavec jaskyňa=Carmeuse; Žirany=Calmit; Tisovec=Calmit; Slanec=VSK Mineral; Šajdíkove Humence=Kerkosand; Lubeník=Slovenské magnezitové závody; Ruskov=kameňolom; Hačava skálie=kameňolom; Uľanka=kameňolom; Lučenec=kameňolom
štrk v: Ružomberok=Doprastav; Senec=Doprastav; Komárno=Doprastav; Kysak=Inžinierske stavby; Čaňa=ŽPSV; Dolný Hričov=Váhostav Prefa; Sučany=Prefa Sučany; Siladice=TSS Grade; Haniska pri Košiciach=Železničné stavby; Barca=Železničné stavby; Zvolen osobná stanica=TBG Doprastav; Sereď=ZIPP
dolomit n: Kostoľany nad Hornádom=Carmeuse
dolomit v: Haniska pri Košiciach=U. S. Steel
vápenec n: Turňa nad Bodvou=lom Včeláre
vápenec v: Haniska pri Košiciach=U. S. Steel
cement n: Ladce=Považská cementáreň; Horné Srnie=Cemmac; Lietavská Lúčka=Cementáreň Lietavská Lúčka; Rohožník=Holcim; Dvorníky-Zádiel=cementáreň Turňa nad Bodvou
cement v: Zvolen osobná stanica=TBG Doprastav; Ružomberok=Doprastav; Senec=Doprastav; Komárno=Doprastav; Dolný Hričov=Váhostav Prefa; Sučany=Prefa Sučany; Čaňa=ŽPSV; Sereď=ZIPP; Kysak=Inžinierske stavby
uhlie n: Handlová=Hornonitrianske bane; Prievidza=Hornonitrianske bane; Nováky=Baňa Nováky; Kúty=Baňa Čáry; Maťovce ŠRT=Transmat, prekládka z Ukrajiny
uhlie v: Zemianske Kostoľany=Slovenské elektrárne; Vojany=Slovenské elektrárne; Košice=Tepláreň Košice; Vrútky=Stredoslovenská energetika; Považská Bystrica=Tepláreň; Žilina osobná stanica=Žilinská teplárenská; Haniska pri Košiciach=U. S. Steel; Snina=Energy Snina; Šaľa=Palivá Šaľa; Šarišské Lúky=Palivá; Komárno=Prvá uhoľná spoločnosť
palivo n: Podunajské Biskupice=Slovnaft
palivo v: Stožok=Slovnaft; Kapušany pri Prešove=Slovnaft; Rišňovce=Slovnaft
kontajnery nv: Dunajská Streda=Metrans; Haniska pri Košiciach=Metrans; Košice=ČSKD Intrans; Žilina-Teplička tranzitná skupina=terminál Žilina; Dobrá=prekladisko Dobrá
nové autá n: Devínska Nová Ves=Volkswagen Slovakia; Trnava=PCA Slovakia; Varín=Žilina Invest, automobilka
nové autá v: Vrútky=Volkswagen Slovakia
prvé nové autá n: Trnava=PCA Slovakia
autá na otvorených vozňoch v: Trnava=PCA Slovakia
šrot n: Galanta=Šrotservis; Bytča=TSR Slovakia; Dolný Hričov=Zberné suroviny; Krásna nad Hornádom=Raven; Sereď=Kovod; Šalková=Kovod; Spišská Nová Ves=Kovozber; Košice=Kovmetal; Kostoľany nad Hornádom=Kovplus
šrot v: Podbrezová=Železiarne Podbrezová; Haniska pri Košiciach=U. S. Steel; Krompachy=Kovohuty; Hronec=ZLH Plus
cukrová repa v: Sereď=Slovenské cukrovary; Trenčianska Teplá=cukrovar
cukor n: Trenčianska Teplá=cukrovar
obilie n: Galanta=Poľnonákup Galanta; Dolný Štál=Agropodnik Trnava; Lehnice=Agropodnik Trnava; Trenčianske Bohuslavice=Agropodnik; Šenkvice=Poľnonákup Hont; Zemianska Olča=Gamex Trading; Dvory nad Žitavou=Gamex Trading; Gbelce=Gamex Trading; Hontianske Nemce=ADM Slovakia; Levice=ADM Slovakia; Sečovce=ADM Slovakia; Želiezovce=ACHP Levice; Ludanice=ACHP Levice; Lužianky=ACHP Levice; Jesenské=Gemernákup; Rimavská Sobota=Gemernákup; Tornaľa=Gemernákup; Kežmarok=Poľnonákup Tatry; Vranov nad Topľou=Poľnonákup Vranov; Trenčín-Zlatovce=Poľnonákup Trenčín; Leopoldov=obilné silo; Dunajská Streda=obilné silo; Hontianske Tesáre=obilné silo; Lastovce=obilné silo; Bánovce nad Ondavou=obilné silo; Prievidza nákladná stanica=obilné silo; Malacky=obilné silo
slad n: Trnava=sladovňa
slad v: Hurbanovo=pivovar
obilie v: Okoličné=výrobňa krmív; Boleráz=Amylum Slovakia; Sládkovičovo=Mlyn Sládkovičovo; Šurany=Mlyn Šurany; Pohronský Ruskov=Mlyn Pohronský Ruskov; Bíňa=Mlyn Štúrovo; Michalovce=Sladovňa; Hurbanovo=Heineken, sladovňa; Ivanka pri Nitre=Heineken, sladovňa; Trnava=Trnavské sladovne; Krásna nad Hornádom=mlyn ABO Mill; Spišské Vlachy=Spišské kŕmne zmesi; Trenčín-Zlatovce=výrobňa krmív
oceľové rúry n: Podbrezová=Železiarne Podbrezová
oceľové profily n: Haniska pri Košiciach=U. S. Steel; Podbrezová=Železiarne Podbrezová
oceľové profily v: Vrútky=železničné opravovne; Martin=Ferona; Bytčica=Ferona; Brezno=Ocelservis
zvitky plechu n: Haniska pri Košiciach=U. S. Steel
zvitky plechu v: Senica=ArcelorMittal Gonvarri; Martin=Ferona; Bytčica=Ferona
pohonné hmoty n: Podunajské Biskupice=Slovnaft
pohonné hmoty v: Stožok=Slovnaft; Kapušany pri Prešove=Slovnaft; Rišňovce=Slovnaft
granulát n: Podunajské Biskupice=Slovnaft
granulát v: Svit=Chemosvit
chemikálie v: Bratislava predmestie=chemická továreň a tepláreň
hnojivá n: Bratislava predmestie=chemická továreň
prísady do gumy n: Bratislava predmestie=chemická továreň
fólie n: Svit=Chemosvit
drevo v: Liptovský Hrádok=píla Rettenmeier
štiepky n: Liptovský Hrádok=píla Rettenmeier
štiepky v: Ružomberok=Mondi SCP
betónové rúry n: Sučany=Prefa Sučany
koks v: Krompachy=Kovohuty
vyslobodzovací tank a koľajnice v: Krompachy=Kovohuty
medené platne n: Krompachy=Kovohuty
sutina n: Košice=nakladač v areáli Magnezitky
sutina v: Haniska pri Košiciach=Železničné stavby
magnezit n: Lubeník=Slovenské magnezitové závody
magnezit v: Košice=Magnezitka Ťahanovce
štrk na cestu v: Košice=dvor pri hornej hale Magnezitky
vozne na opravu v: Trnava=opravovňa vozňov
opravené vozne n: Trnava=opravovňa vozňov
drevo n: Košice=sklad pri Hornáde
drevo n: Piešťany=sklad dreva pri stanici
guľatina n: Piešťany=sklad dreva pri stanici
liečivé bahno n: Piešťany=krytá hala pri stanici
železná socha v: Piešťany=žeriav na rampe
štrk v: Košice=sklad pri Hornáde
papier n: Žilina osobná stanica=papiereň Žilina
debny so strojmi n: Žilina osobná stanica=Celulózka
toaletný papier n: Žilina osobná stanica=papiereň Žilina
obilie n: Nové Mesto nad Váhom=obilné silo
obilie v: Nové Mesto nad Váhom=obilné silo
jačmeň v: Trnava=Trnavské sladovne
palivo v: Dolný Hričov=terminál Horný Hričov
stroje n: Považská Bystrica=strojársky areál
ložiská n: Považská Bystrica=strojársky areál
oceľové profily v: Považská Bystrica=strojársky areál
zvitky plechu v: Považská Bystrica=strojársky areál
námorné kontajnery n: Žilina osobná stanica=kontajnerové prekladisko
prevodovky v: Žilina osobná stanica=kontajnerové prekladisko
rozložené autá n: Žilina osobná stanica=kontajnerové prekladisko
lieh n: Trenčín-Zlatovce=liehovar
lieh v: Podunajské Biskupice=Slovnaft
hnojivo n: Trnovec nad Váhom=Duslo
hnojivo v: Trenčianske Bohuslavice=sklad hnojív
melasa n: Sereď=cukrovar; Trenčianska Teplá=cukrovar
melasa v: Trenčín-Zlatovce=droždiareň
stavebný materiál v: Trenčín-Zlatovce=sklady pri stanici
kaučuk v: Púchov=závod na pneumatiky
pneumatiky n: Púchov=závod na pneumatiky
diely na autá v: Devínska Nová Ves=automobilka
stroje v: Púchov=závod na pneumatiky
drevo v: Turany=Drevina
dvere n: Turany=Drevina
transformátory n: Bratislava-Rača=závod na transformátory
transformátorový olej v: Bratislava-Rača=závod na transformátory
zvitky plechu v: Bratislava-Rača=závod na transformátory
kukurica v: Leopoldov=liehovar
lieh n: Leopoldov=liehovar
obilie v: Leopoldov=obilné silá
zásoby v: Leopoldov=sklad väznice
stavebný materiál v: Leopoldov=dielne väznice
výrobky dielní n: Leopoldov=dielne väznice
vápno n: Varín=Dolvap
vápenec n: Varín=Dolvap
vápno a múka v: Varín=Dolvap
banány v: Veľké Kostoľany=dozrievareň
štrk v: Veľké Kostoľany=stavebný areál
oceľové profily v: Veľké Kostoľany=stavebný areál
drevo v: Pezinok=drevársky závod
dosky n: Pezinok=drevársky závod
stroje n: Trnava=strojárne
výkovky n: Trnava=strojárne
oceľové profily v: Trnava=strojárne
zvitky plechu v: Trnava=strojárne
zvitky drôtu v: Trnava=strojárne
piesok n: Šajdíkove Humence=Kerkosand
piesok v: Trnava=skláreň vlákien
vápenec v: Trnava=skláreň vlákien
sklené vlákno n: Trnava=skláreň vlákien
káble a transformátor v: Trnava=skláreň vlákien
klobásy n: Bratislava-Rača=mäsokombinát
chladené výrobky n: Bratislava-Rača=mäsokombinát
soľ v: Bratislava-Rača=mäsokombinát
obaly v: Bratislava-Rača=mäsokombinát
palivo v: Bratislava-Rača=terminál pohonných hmôt
pohonné hmoty v: Bratislava-Rača=terminál pohonných hmôt
oceľové tyče v: Bratislava-Rača=veľkosklad železa
oceľové profily v: Bratislava-Rača=veľkosklad železa
oceľové rúry v: Bratislava-Rača=veľkosklad železa
klince v: Bratislava-Rača=veľkosklad železa
`;
/** doložené miesta, kde sa k vlaku nezmestí nakladací stroj: vlak tam stojí naložený (n) alebo sa odovzdá naložený (v). Na začiatku misie si vlak k nakladacej koľaji postaví src/miesto-vlaku.js; na vykládke zastavuje hráč, preto sú tam vynechané stanice, kde koľaj pre stroj nie je pri strede. Zisťuje to tools/skusky/narocna.mjs, režim stroje */
const BEZ = { n: new Set(['Hačava skálie', 'Turany' /* v areáli nie je pri vlečke spevnená plocha pre stroj, dvere aj drevo vezie vlak už naložené */, 'Pezinok' /* na vlečku sa ide úvraťou, vlak je už naložený */]), v: new Set(['Zemianske Kostoľany', 'Boleráz', 'Okoličné' /* vlečka odbočuje až pri Liptovskom Mikuláši, vlak sa odovzdá naložený */, 'Turany', 'Pezinok']) };
const N = {}, V = {}; for (const r of T.trim().split('\n')) { const [h, m] = r.split(/: (.*)/s), k = h.lastIndexOf(' '), co = h.slice(0, k); for (const q of m.split('; ')) { const [st, kto] = q.split('='); if (h.includes('n', k) && !BEZ.n.has(st)) (N[st] = N[st] || {})[co] = kto; if (h.includes('v', k) && !BEZ.v.has(st)) (V[st] = V[st] || {})[co] = kto; } }
/** druhy tovaru, ktoré sa v stanici naozaj nakladajú a vykladajú */
export const nakladaSa = (st) => Object.keys(N[st] || {}), vykladaSa = (st) => Object.keys(V[st] || {});
/** vozne do opravy a po oprave sú samy nákladom: idú prázdne a stroj ich nenakladá ani nevykladá */
export const jeOprava = (co) => /^(vozne na opravu|opravené vozne|vozeň na opravu|šatňa futbalistov)$/.test(co || '');
/** kto tovar naloží v stanici z a kto ho vyloží v stanici c; '' = nedoložené, tam sa nenakladá ani nevykladá */
export const kde = (co, z, c) => (jeOprava(co) ? { n: '', v: '' } : { n: (N[z] || {})[co] || '', v: (V[c] || {})[co] || '' });
/** krátky popis pre ponuku misií */
export const kdeText = (k) => [k.n ? 'Naloží ťa ' + k.n + '.' : 'Vozne sú už naložené.', k.v ? 'V cieli vykladá ' + k.v + '.' : 'V cieli vlak odovzdáš naložený.'];
/** stanice, kde sa tovar naozaj nakladá (odkiaľ) a vykladá (kam), pre opisy podnikov v Mojom biznise */
const kdeSa = (M) => (co) => Object.keys(M).filter((st) => M[st][co]); export const odkial = kdeSa(N), kam = kdeSa(V);
