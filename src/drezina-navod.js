// Návody misií s drezinou a cieľ na mapách. V nočnej misii vo Vrútkach sa kľúč ani drezina nikde neukazujú, hráč má len popis.

const F = '"Segoe UI", system-ui, sans-serif', ZLTA = '#ffc21f';

export const metre = (d) => (d < 20 ? Math.round(d) : Math.round(d / 5) * 5) + ' m';
/** cesta a cieľ na mape; T = svet → obrazovka, o = { cesta: [[x, z]], n = nápis, x, z }, kruh = [stred x, stred y, polomer] pri kruhovej mapke, mimo nej ostane značka na okraji */
export function naMape(g, T, p, o, od, kruh) {
  if (!o) return; g.save(); g.lineCap = 'round'; g.lineJoin = 'round'; if (o.cesta) for (const [c, w] of [['#10150f', 6], [ZLTA, 3]]) { g.strokeStyle = c; g.lineWidth = w * p; g.setLineDash([1 * p, 8 * p]); g.beginPath(); g.moveTo(...T(od.x, od.z)); for (const q of o.cesta) g.lineTo(...T(...q)); g.stroke(); } g.setLineDash([]);
  let [x, y] = T(o.x, o.z), dnu = true; if (kruh) { const [cx, cy, R] = kruh, d = Math.hypot(x - cx, y - cy), m = R - 17 * p; if (d > m) { x = cx + (x - cx) / d * m; y = cy + (y - cy) / d * m; dnu = false; } }
  g.fillStyle = ZLTA; g.strokeStyle = '#10150f'; g.lineWidth = 2.5 * p; g.beginPath(); g.arc(x, y, 8 * p, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#10150f'; g.beginPath(); g.arc(x, y, 2.8 * p, 0, 7); g.fill();
  if (dnu) { g.font = `700 ${12 * p}px ${F}`; g.textAlign = 'center'; g.textBaseline = 'middle'; const w = g.measureText(o.n).width / 2 + 6 * p, Y = y - 21 * p; g.fillStyle = 'rgba(16,21,15,.9)'; g.beginPath(); g.roundRect(x - w, Y - 9 * p, 2 * w, 18 * p, 5 * p); g.fill(); g.fillStyle = ZLTA; g.fillText(o.n, x, Y + 0.5 * p); } g.restore();
}

/** návod nočnej misie; kde = čo hráč vie o kľúči, dz = čo vie o drezine, touch = dotyková obrazovka, dvaja = meno druhého hráča */
export const nocny = (kde, dz, touch, pokuta, dvaja, paka = 'medzerník') => [
  ['Ovládanie.', touch ? 'Chodíš kruhom vľavo dole. Potiahnutie až za jeho okraj je beh. Pohľad otáčaš druhým prstom. Tlačidlá misie sú v paneli vľavo hore.' : 'W dopredu, S dozadu, A a D nabok, myšou sa otáčaš. Shift je beh. Tlačidlá v paneli vľavo hore stláčaš číslom, napríklad 1.'],
  ['Nájdi kľúč.', `Začínaš pešo pred stanicou Vrútky. Traťmajster počul, že kľúč visí ${kde}. Nič ti ho neukáže, musíš ho nájsť. Keď si pri ňom, stlač ${touch ? '' : 'E, '}Vziať kľúč.`],
  ['Nájdi drezinu.', `Má stáť ${dz}. Na mape ju nenájdeš.`],
  ['Vyhni sa hliadke.', 'Strážnikov je veľa a každý chodí po svojej trase. Vidia len tam, kam svieti ich baterka. Počkaj, kým sa strážnik otočí, a prejdi mu za chrbtom. Choď krokom, beh počujú. Schovaj sa za debny, vozne alebo za roh. Pásik v paneli ukazuje, ako veľmi ťa tušia. Keď je plný, utekaj z dohľadu.'],
  ['Vlaky v stanici.', 'Do stanice príde vlak a pri vozňoch sa posunuje. Kým vlak ide okolo, jeho hluk prekryje tvoje kroky aj beh, a za vozne sa dá schovať. Pozor na posunovača s lampášom: keď ťa zbadá, zavolá hliadku. Drž sa ďalej od koľají.'],
  ...(dvaja ? [['Vo dvojici.', `Pri kľúči aj pri drezine stojí strážnik, ktorý sa odtiaľ nehne. Jeden z vás k nemu podíde a stlačí Dať sa do reči. Kým odpovedá na jeho otázky, druhý okolo neho prejde. Dobrá odpoveď rozhovor predĺži.`], ['Keď hliadka zastaví druhého hráča.', 'Toho, kto drezinu nevedie, hliadka hneď nechytí, najprv sa ho vypytuje. Má si vymyslieť, kto tu bol a kde je drezina. Keď mu strážnik uverí, ide ju hľadať inam. Kto sa prezradí, mlčí alebo utečie, toho chytia.']] : []),
  ['Odíď.', `Pri drezine postupne stlač Nastúpiť na drezinu, Odomknúť páku a Odložiť klin${touch ? '' : ' (zakaždým E)'}. Potom pumpuj (${touch ? 'tlačidlo Zaber' : paka}), brzdíš ${touch ? 'tlačidlom Brzda' : 'klávesom S'}.`],
  ['Ujdi polícii.', `Polícia čoskoro zistí, že drezina zmizla, a pôjde za tebou motorovým vozíkom. Za stanicou je výhybka, tam sa trať delí. ${dvaja ? 'Kto drezinu nevedie, toho k nej odvezie traťmajster autom a prehodí ju.' : 'Pred ňou zastav, zoskoč, prehoď ju pákou a znova nastúp.'} Polícia pôjde tam, kam výhybka viedla predtým, vy iným smerom.`],
  ['Keď ťa chytia.', `V stanici zaplatíš ${pokuta} € a začneš znova pred ňou, kľúč ti ostane. Keď ťa polícia dobehne pri úteku, zaplatíš tiež a misia sa končí.`],
];
/** prehľad postupu v ponuke pred začiatkom misie: riadky [čo, ako] */
export const prehlad = (pokuta) => [
  ['1. Kľúč', 'dostaneš len popis miesta, nájsť ho musíš sám'],
  ['2. Drezina', 'stojí niekde za stanicou, na mape nie je'],
  ['3. Útek', 'polícia ťa bude naháňať, prehoď výhybku a ujdi iným smerom'],
  ['Hliadka', 'veľa strážnikov, choď krokom a mimo svetla bateriek'],
  ['Vo dvojici', 'jeden zamestná strážnikov rozhovorom a výhovorkami, druhý hľadá; odmenu dostanete obaja'],
  ['Keď ťa chytí', `pokuta ${Math.round(pokuta).toLocaleString('sk')} €, v stanici začneš znova, pri úteku sa misia končí`],
];
/** to isté pre misiu Posledná para v depe Prievidza */
/** to isté pre misiu Výkres z roku 1940 */
export const prehladVykres = (pokuta) => [
  ['1. Výkres', 'dostaneš len opis miesta, nájsť ho musíš sám'],
  ['2. Areál', 'prejdi tmou celým areálom až k vlečke'],
  ['3. Odchod', 'odíď s rušňom najviac 10 km/h, inak ťa počujú'],
  ['Pokuta', `${Math.round(pokuta).toLocaleString('sk')} €, keď ťa strážnici chytia`],
];
export const prehladPara = (pokuta) => [
  ['1. Páka', 'dostaneš len popis miesta, nájsť ju musíš sám'],
  ['2. Rušeň', 'stojí v jednej z brán rotundy, na mape nie je'],
  ['3. Zakúrenie', 'prikladaj, doplň vodu a čakaj na tlak; dym priláka hliadku'],
  ['4. Točňa', 'otoč rušeň na koľaj k stanici'],
  ['5. Útek', 'na dvoch tratiach čaká polícia, prehoď výhybky a ujdi treťou'],
  ['Vo dvojici', 'jeden vedie rušeň, druhý zabáva strážnikov, otáča točňu a prehadzuje výhybky; pozvi ho ešte pred začiatkom, odmenu dostanete obaja'],
  ['Keď ťa chytí', `pokuta ${Math.round(pokuta).toLocaleString('sk')} € a koniec misie`],
];
const DRZ = (touch) => ['Drž sa ďalej od kraja.', `Páku pustíš ${touch ? 'tlačidlom v paneli a rovnako ju znova chytíš' : 'klávesom L a znova chytíš klávesom E'}, potom môžeš chodiť po plošine. Na kraji sa dá za jazdy vypadnúť, hlavne v zákrute. Nič sa ti nestane, drezina zabrzdí a dobehneš ju.`];
/** jazda na drezine bez parťáka */
export const jazda = (touch, paka = 'medzerník') => [
  ['Pumpuj.', `${touch ? 'Ťukaj na Zaber' : 'Stláčaj ' + paka} vždy, keď je značka v žltom poli, vtedy je tvoja rukoväť hore. Kto kláves len drží, ide pomaly.`],
  ['Rýchlosť.', 'Drezina nemá motor ani rýchlomer. Sám v dobrom rytme dosiahneš asi 40 km/h, dvaja až 100 km/h.'],
  ['Brzdi.', `Drž ${touch ? 'tlačidlo Brzda' : 'S'}, stúpiš na pedál. Keď ho pustíš, drezina ide ďalej. V stoji drží brzda sama.`],
  DRZ(touch),
];
/** návod jazdy pre dvoch */
export const spolocny = (vediem, touch, paka = 'medzerník') => [
  ['Rozbehnite sa.', vediem ? `Ty vedieš: ${touch ? 'ťukaj na Zaber' : 'stláčaj ' + paka}, kým sa drezina nepohne. Brzda sa povolí sama. Parťák stojí pri páke oproti tebe.` : 'Drezinu vedie tvoj parťák. Ty stojíš pri páke oproti nemu.'],
  ['Pumpujte v rytme.', `Keď je značka v žltom poli, ${touch ? 'ťukni na Zaber' : 'stlač ' + paka}. Sám dosiahneš asi 40 km/h, dvaja v presnom rytme až 100 km/h.`],
  DRZ(touch),
  ['Trikrát zastavte.', vediem ? `Vysielačka povie prečo. Zastav (${touch ? 'drž Brzda' : 'drž S'}), prípadne pred prekážkou na koľaji, a stoj, kým parťák nedokončí prácu.` : 'Keď drezina zastaví, objaví sa ti panel Parťák. Stláčaj jeho tlačidlo, kým úloha nie je hotová. Na celú odmenu treba aspoň dve úlohy z troch.'],
  ['Dôjdite do cieľa.', vediem ? 'Cieľ je na mape modrou značkou stanice. Spomaľ včas a zastav pri nástupišti.' : 'Vodič zastaví v cieľovej stanici a odmenu dostanete obaja.'],
];
/** karta s návodom; zavrie sa tlačidlom */
export function ukazNavod(K, nadpis, L, zavri) {
  K.innerHTML = `<h2>${nadpis}</h2><ol class="dr-n">${L.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol><div class="row"><button class="main" data-d="ok">Rozumiem</button></div>`; const b = K.querySelector('[data-d]'); b.onclick = () => { K.parentNode.hidden = true; if (zavri) zavri(); }; b.focus({ preventScroll: true }); K.scrollTop = K.parentNode.scrollTop = 0; // na telefóne sa číta od začiatku
}
