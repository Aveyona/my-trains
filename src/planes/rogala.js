// Závesné rogalá do Hangára: kategórie, skutočné údaje, ceny v herných eurách, farby, vzory, vylepšenia a letové vlastnosti. Bez Three.js, číta to aj menu a let.
// Ceny sú aj na serveri (includes/planes-hangar.php), obe miesta stráži tools/skusky/hangar.php. Čo výrobca neuvádza, je v poli odhad a hráč to pri údaji vidí.
// Zdroje údajov: willswing.com/alpha, príručka Aeros Target (hffa.hu), príručka Aeros Discus (delta-club-82.com), moyes.com.au a príručka Moyes Litespeed RX (manualmachine.com), Magic: all-aero.com, Poľské letecké múzeum (muzeumlotnictwa.pl), delta-club-82.com.
/** rozpätie m, plocha m², uhol nosa °, hmotnosť kg, pilot kg, rýchlosti km/h: pad = najmenšia, let = bez zásahu, vne = najviac; klz = kĺzavosť, kles = najmenšie klesanie m/s
 *  vg = pilot v lete napína plachtu (variabilná geometria): Discus, Litesport a Litespeed podľa príručiek, Magic podľa all-aero.com. Účinok ráta napnute() v src/lietanie.js.
 *  tvar modelu: ds = koľko hĺbky krídla má aj spodný poťah, vez = stožiarik s lanami nad krídlom, zub = zúženie ku koncu, lat = výstuhy v polovici krídla (odhad podľa fotografií a opisu) */
export const ROGALA = [
  { id: 'alpha', n: 'Alpha 210', vyr: 'ww', kat: 'Školské', stup: 1, cena: 5000, roz: 9.5, plo: 19.5, uhol: 120, kg: 23.1, pilot: '68 – 127', pad: 27, let: 30, vne: 72, klz: 6.5, kles: 1.2, obrat: 0.9, odhad: ['uhol', 'let', 'klz', 'kles'], ds: 0.16, vez: 1, zub: 0.36, lat: 7,
    p: 'Prvé rogalo každého pilota. Letí pomaly, odpustí chyby a ľahko sa s ním pristáva.', far: { nab: '#d8362a', str: '#f3f2ea', kon: '#f2b21c', spo: '#f3f2ea', prk: '#1f5fa8', pos: '#1f5fa8', pri: '#f0f0ea' } },
  { id: 'target', n: 'Target 16', vyr: 'ae', kat: 'Rekreačné', stup: 2, cena: 6500, roz: 9.6, plo: 16.2, uhol: 120, kg: 26, pilot: '60 – 100', pad: 24, let: 29, vne: 81, klz: 7, kles: 1.1, obrat: 1, odhad: [], ds: 0.24, vez: 1, zub: 0.34, lat: 7,
    p: 'Na pokojné lietanie pri kopci. Je obratnejšie ako školské rogalo a stále ľahko ovládateľné.', far: { nab: '#1f5fa8', str: '#f4f4ef', kon: '#35a7d8', spo: '#eef1f2', prk: '#f2b21c', pos: '#23262b', pri: '#f2b21c' } },
  { id: 'discus', n: 'Discus 14', vyr: 'ae', kat: 'Pokročilé', stup: 3, cena: 11000, roz: 10, plo: 13.7, uhol: 128, kg: 31, pilot: '75 – 115', pad: 30, let: 34, vne: 80, klz: 11, kles: 1, obrat: 1, vg: 1, odhad: ['klz', 'kles'], ds: 0.7, vez: 1, zub: 0.3, lat: 10,
    p: 'Krídlo s dvojitým poťahom na prvé prelety. Doletí ďalej, pri pristátí si však pýta viac pozornosti.', far: { nab: '#e0661a', str: '#f6f5f0', kon: '#3a3f46', spo: '#e9eaea', prk: '#e0661a', pos: '#3a3f46', pri: '#e0661a' } },
  { id: 'litesport', n: 'Litesport 4', vyr: 'mo', kat: 'Výkonnostné', stup: 4, cena: 15000, roz: 9.6, plo: 13.8, uhol: 128, kg: 31.8, pilot: '68 – 109', pad: 26, let: 34, vne: 85, klz: 14, kles: 1, obrat: 1.1, vg: 1, odhad: [], ds: 0.8, vez: 1, zub: 0.3, lat: 11,
    p: 'Takmer pretekárske krídlo, ktoré si necháva stožiarik aj obratnosť. Na dlhé lety v termike.', far: { nab: '#1d7f5c', str: '#f4f4ee', kon: '#b8d433', spo: '#f0f1ea', prk: '#12352b', pos: '#12352b', pri: '#b8d433' } },
  { id: 'litespeed', n: 'Litespeed RX 4', vyr: 'mo', kat: 'Profesionálne', stup: 5, cena: 22000, roz: 10.27, plo: 13.9, uhol: 130, kg: 34, pilot: '75 – 115', pad: 29, let: 37, vne: 100, klz: 15, kles: 0.9, obrat: 0.95, vg: 1, odhad: ['kles'], ds: 0.9, vez: 0, zub: 0.27, lat: 12,
    p: 'Pretekárske krídlo bez stožiarika a lán navrchu. Najrýchlejšie a najďalej doletí, ale nič neodpustí.', far: { nab: '#23262b', str: '#e9ebec', kon: '#c3202f', spo: '#23262b', prk: '#c3202f', pos: '#23262b', pri: '#c3202f' } },
  // najvyššiu rýchlosť uvádza zdroj pre väčšiu veľkosť 177, farby a vzor sú náš návrh v štýle 80. rokov
  { id: 'magic', n: 'Magic IV 166', vyr: 'aw', kat: 'Špeciálne', spec: 'Rekordné rogalo', stup: 3, cena: 18000, roz: 10.4, plo: 15.8, uhol: 126, kg: 28, pilot: '70 – 79', pad: 28, let: 33, vne: 80, klz: 11, kles: 1, obrat: 1.05, vg: 1, odhad: ['uhol', 'pad', 'let', 'vne', 'klz', 'kles'], ds: 0.62, vez: 1, zub: 0.32, lat: 8, zv: 1,
    p: 'Britská legenda z 80. rokov. S rogalom tohto typu padol v roku 1986 svetový rekord: prelet dlhý 321,5 kilometra.', far: { nab: '#5b2a8c', str: '#fbf6e6', kon: '#f0427a', spo: '#fbf6e6', prk: '#f7a21b', pos: '#5b2a8c', pri: '#f7a21b' } },
  // MOTOROVÉ ROGALÁ (druh: 'motor'): krídlo je rogalo, pod ním trojkolka s motorom. kg = prázdna hmotnosť, mtow = najvyššia vzletová, hp = výkon motora, sto = stúpanie m/s, nad = nádrž v litroch.
  // Zdroje XT-582: airborne.com.au (motor, nádrž, krídlo Cruze, cestovná rýchlosť 52 uzlov), en.wikipedia.org/wiki/Airborne_XT (rozmery a rýchlosti udáva pre verziu s motorom Rotax 912, preto sú v poli odhad).
  { id: 'xt582', druh: 'motor', n: 'XT-582', vyr: 'ab', kat: 'Školské', stup: 1, cena: 15000, roz: 9.9, plo: 15, uhol: 125, kg: 216, mtow: 450, pilot: '2 osoby', pad: 56, let: 96, vne: 120, klz: 7, kles: 2.5, sto: 3, hp: 65, mot: 'Rotax 582, dvojtaktný dvojvalec', nad: 70, obrat: 1, odhad: ['roz', 'plo', 'uhol', 'kg', 'mtow', 'pad', 'vne', 'klz', 'sto'], ds: 0.45, vez: 1, zub: 0.32, lat: 9, tr: { kap: 1, mot: 2 },
    p: 'Austrálska trojkolka do leteckých škôl. Jednoduchý dvojtaktný motor, pevný rám a krídlo, ktoré odpúšťa chyby.', far: { nab: '#c62828', str: '#f4f4ef', kon: '#1f3f77', spo: '#f1f1ec', prk: '#1f3f77', pos: '#c62828', pri: '#f0f0ea' } },
  // Skypper: en.wikipedia.org/wiki/Air_Creation_Skypper, údaje platia pre motor Rotax 582 a krídlo NuviX. Cestovná rýchlosť je odhad.
  { id: 'skypper', druh: 'motor', n: 'Skypper', vyr: 'ac', kat: 'Rekreačné', stup: 2, cena: 24000, roz: 9.55, plo: 15.2, uhol: 122, kg: 201, mtow: 462, pilot: '2 osoby', pad: 53, let: 90, vne: 125, klz: 7, kles: 2.5, sto: 3.5, hp: 64, mot: 'Rotax 582, dvojtaktný dvojvalec', nad: 55, obrat: 1.05, odhad: ['uhol', 'let', 'klz'], ds: 0.35, vez: 1, zub: 0.33, lat: 8, tr: { kap: 1, mot: 2, kol: 0.25 },
    p: 'Ľahká francúzska trojkolka na výlety z trávnatých plôch. Veľké kolesá znesú aj hrboľatú lúku.', far: { nab: '#f2b21c', str: '#f6f5ef', kon: '#3a3f46', spo: '#f0f0ea', prk: '#3a3f46', pos: '#f2b21c', pri: '#3a3f46' } },
  // Quik GT450: pmaviation.co.uk (plocha, hmotnosti, motor, rýchlosť vyváženia 55 až 80 míľ za hodinu), en.wikipedia.org/wiki/P%26M_GT450 (rozpätie, nádrž, rýchlosti, stúpanie). Najmenšia rýchlosť 38 míľ za hodinu.
  { id: 'gt450', druh: 'motor', n: 'Quik GT450', vyr: 'pm', kat: 'Pokročilé', stup: 3, cena: 35000, roz: 9.25, plo: 13, uhol: 128, kg: 220, mtow: 450, pilot: '2 osoby', pad: 61, let: 130, vne: 152, klz: 9, kles: 2.5, sto: 5.5, hp: 100, mot: 'Rotax 912 ULS, štvortaktný štvorvalec', nad: 65, obrat: 1.05, odhad: ['uhol', 'klz'], ds: 0.7, vez: 1, zub: 0.3, lat: 10, tr: { kap: 2, mot: 4, spat: 1 },
    p: 'Britská trojkolka na všetko: výcvik, výlety aj preteky. Silný štvortaktný motor a rýchle krídlo.', far: { nab: '#1f5fa8', str: '#f4f4ef', kon: '#1f5fa8', spo: '#eef1f2', prk: '#c3202f', pos: '#1f5fa8', pri: '#f4f4ef' } },
  // QuikR: pmaviation.co.uk (rozpätie, plocha, hmotnosti, nádrž, pád 40, rýchla cestovná do 97, najvyššia vodorovná 110, dovolená 120 míľ za hodinu, stúpanie 1 150 stôp za minútu).
  { id: 'quikr', druh: 'motor', n: 'QuikR', vyr: 'pm', kat: 'Výkonnostné', stup: 4, cena: 48000, roz: 8.45, plo: 11.43, uhol: 130, kg: 225, mtow: 450, pilot: '2 osoby', pad: 64, let: 156, vne: 193, klz: 10, kles: 2.5, sto: 5.8, hp: 100, mot: 'Rotax 912 ULS, štvortaktný štvorvalec', nad: 65, obrat: 1.1, odhad: ['uhol', 'klz'], ds: 0.85, vez: 0, vzp: 1, zub: 0.28, lat: 11, tr: { kap: 2, mot: 4, spat: 1 },
    p: 'Jedno z najrýchlejších motorových rogál sveta. Malé krídlo bez stožiarika držia vzpery a cestuje rýchlosťou auta na diaľnici.', far: { nab: '#23262b', str: '#e9ebec', kon: '#c3202f', spo: '#23262b', prk: '#c3202f', pos: '#c3202f', pri: '#23262b' } },
  // PulsR: pmaviation.co.uk (plocha, hmotnosti, nádrž, motor, karbónová škrupina), en.wikipedia.org/wiki/P%26M_PulsR (rozpätie, rýchlosti, stúpanie, konštruktér, roky).
  { id: 'pulsr', druh: 'motor', n: 'PulsR', vyr: 'pm', kat: 'Profesionálne', stup: 5, cena: 65000, roz: 9.26, plo: 13, uhol: 130, kg: 251, mtow: 472.5, pilot: '2 osoby', pad: 63, let: 153, vne: 169, klz: 10, kles: 2.5, sto: 5.1, hp: 100, mot: 'Rotax 912 ULS, štvortaktný štvorvalec', nad: 78, obrat: 1, odhad: ['uhol', 'klz'], ds: 0.8, vez: 0, vzp: 1, zub: 0.29, lat: 11, tr: { kap: 3, mot: 4, spat: 1 },
    p: 'Cestovné rogalo s karbónovou škrupinou a sklom nad hlavou. Posádka sedí v závetrí a nádrž stačí na dlhé prelety.', far: { nab: '#e0661a', str: '#eef0f1', kon: '#8f969c', spo: '#e9ebec', prk: '#23262b', pos: '#d9dcdf', pri: '#e0661a' } },
  // Quantum 912: en.wikipedia.org/wiki/Pegasus_Quantum (údaje verzie 912, oblet sveta). Farby sú náš návrh, cena tiež.
  { id: 'quantum', druh: 'motor', n: 'Quantum 912', vyr: 'pm', kat: 'Špeciálne', spec: 'Prvý oblet sveta', stup: 2, cena: 30000, roz: 10.4, plo: 15.6, uhol: 125, kg: 204, mtow: 409, pilot: '2 osoby', pad: 61, let: 97, vne: 145, klz: 8, kles: 2.5, sto: 5, hp: 80, mot: 'Rotax 912 UL, štvortaktný štvorvalec', nad: 49, obrat: 1, odhad: ['uhol', 'klz'], ds: 0.6, vez: 1, zub: 0.31, lat: 9, tr: { kap: 2, mot: 4, spat: 1 },
    p: 'Britská trojkolka z 90. rokov. Stroj tohto typu v roku 1998 ako prvé ultraľahké lietadlo obletel svet.', far: { nab: '#f4f4ef', str: '#f4f4ef', kon: '#1f3f77', spo: '#eef1f2', prk: '#f2b21c', pos: '#f4f4ef', pri: '#1f3f77' } },
];
export const najdiRogalo = (id) => ROGALA.find((r) => r.id === id);
/** klubové rogalo, ktoré má každý pilot požičané zadarmo */
export const KLUBOVE = 'alpha';
/** je to motorové rogalo (trojkolka)? */
export const jeMotor = (id) => (najdiRogalo(id) || {}).druh === 'motor';

export const PLOCHY = [['nab', 'Nábežná hrana'], ['str', 'Stred krídla'], ['kon', 'Konce krídla'], ['spo', 'Spodná strana'], ['prk', 'Farba vzoru a nápisu'], ['pos', 'Postroj'], ['pri', 'Prilba']];
/** hotové farebné kombinácie: nábežná hrana, stred, konce, spodok, vzor, postroj, prilba */
export const VZORY = [['Pôvodné', null], ['Obloha', '#1f5fa8 #f4f4ef #35a7d8 #dfeaf1 #123a66 #1f5fa8 #f4f4ef'], ['Západ slnka', '#c3202f #f6d9a0 #f08a24 #f8e8c8 #7c1f4a #7c1f4a #f08a24'], ['Les', '#24523a #e8e6d2 #7aa23c #e8e6d2 #24523a #24523a #7aa23c'], ['Noc', '#14171c #3b4250 #6a4fd0 #14171c #a9b6ff #14171c #6a4fd0'], ['Retro', '#7a3b1d #f3e3b8 #d9822b #f3e3b8 #7a3b1d #7a3b1d #d9822b']];
/** vzory cez celé krídlo; kreslí ich src/planes/plachta.js */
export const KRESBY = [['', 'Bez vzoru'], ['klin', 'Šíp'], ['pruhy', 'Pruhy'], ['luce', 'Lúče'], ['perie', 'Perie'], ['plamen', 'Plamene'], ['sach', 'Šachovnica'], ['trikolora', 'Trikolóra']];
/** vylepšenia: kód → [názov, popis, cena, zmena letových vlastností] */
export const VYL = {
  pos: ['Pretekársky postroj', 'Uzavretý postroj so špicatým koncom kladie menší odpor. Doletíš asi o 6 % ďalej.', 1800, { klz: 1.06 }],
  hra: ['Profilovaná hrazda', 'Sploštené rúrky namiesto okrúhlych. Doletíš asi o 3 % ďalej.', 900, { klz: 1.03 }],
  lan: ['Tenšie laná', 'Menej odporu pod krídlom. Doletíš asi o 2 % ďalej.', 500, { klz: 1.02 }],
  pla: ['Pevnejšia plachta', 'Vo vysokej rýchlosti drží tvar, preto smieš letieť asi o 8 % rýchlejšie.', 2600, { vne: 1.08 }],
  kar: ['Karbónové výstuhy', 'Krídlo je o dva kilogramy ľahšie a do zákruty sa nakloní rýchlejšie.', 3200, { obrat: 1.12, kg: -2 }],
  kol: ['Kolieska na hrazde', 'Ako na školskom rogale. Keď pristaneš na brucho, rogalo sa dokotúľa.', 250, {}],
  /* ďalšie druhy strojov: piaty údaj je druh, účinky sú odhad */
  mkry: ['Kryty kolies', 'Kvapkové kryty na všetkých troch kolesách kladú menší odpor. Cestovná rýchlosť je asi o 4 % vyššia.', 1200, { let: 1.04 }, 'motor'],
  mvrt: ['Trojlistá karbónová vrtuľa', 'Ľahšia a účinnejšia vrtuľa. Stúpaš asi o 8 % rýchlejšie.', 2400, { sto: 1.08 }, 'motor'],
  ppos: ['Kokónový postroj', 'Uzavretý postroj, v ktorom pilot leží. Kladie menší odpor a doletíš asi o 5 % ďalej.', 1500, { klz: 1.05 }, 'padak'],
  psnu: ['Tenšie šnúry', 'Neopláštené šnúry kladú menší odpor. Doletíš asi o 3 % ďalej.', 900, { klz: 1.03 }, 'padak'],
  vwin: ['Winglety', 'Zahnuté konce krídla zmenšujú vír za krídlom. Doletíš asi o 3 % ďalej.', 6000, { klz: 1.03 }, 'vetron'],
  vtes: ['Utesnené štrbiny a leštený povrch', 'Pásky na štrbinách kormidiel a vyleštené krídlo. Doletíš asi o 2 % ďalej.', 2500, { klz: 1.02 }, 'vetron'],
  lkry: ['Aerodynamické kryty', 'Kryty kolies a podvozkových nôh kladú menší odpor. Cestovná rýchlosť je asi o 3 % vyššia.', 4000, { let: 1.03 }, 'lietadlo'],
  lvrt: ['Kompozitová vrtuľa', 'Ľahšia vrtuľa s lepším profilom listov. Stúpaš asi o 6 % rýchlejšie.', 12000, { sto: 1.06 }, 'lietadlo'],
  hlis: ['Vyvážené listy rotora', 'Presne vyvážený a nastavený rotor sa menej chveje. Cestovná rýchlosť je asi o 3 % vyššia.', 15000, { let: 1.03 }, 'vrtulnik'],
  hfil: ['Ľahšia výbava kabíny', 'Ľahšie sedadlá a obloženie. Stroj je o dvadsať kilogramov ľahší a stúpa asi o 4 % rýchlejšie.', 9000, { sto: 1.04, kg: -20 }, 'vrtulnik'],
};
/** vylepšenia, ktoré patria na daný stroj */
export const vylPre = (r) => Object.keys(VYL).filter((k) => (VYL[k][4] || '') === ((r && r.druh) || ''));
/** školské rogalo má kolieska na hrazde od výroby, ostatné ako vylepšenie */
export const maKolieska = (id, d) => id === 'alpha' || ((d && d.x) || []).includes('kol');
export const CENY = { plocha: 150, kresba: 600, napis: 200, text: 200, graf: 300, pruh: 150, sprej: 250, znak: 300, obr: 600 };
/** akrobatický dym: kúpi sa raz pre všetky stroje pilota, farba sa potom mení zadarmo */
export const DYM = { cena: 1500, farby: [['#f4f4f0', 'Biela'], ['#e5322d', 'Červená'], ['#2f6fe0', 'Modrá'], ['#f2b21c', 'Žltá'], ['#2fa24f', 'Zelená'], ['#f0731c', 'Oranžová'], ['#8a4fd0', 'Fialová'], ['#f06aa8', 'Ružová']] };
export const NAPIS_MAX = 14;

/** cena zmien zo stare na nove, rovnako ju ráta server */
export function cenaUprav(r, stare, nove) {
  const a = stare.f || {}, b = nove.f || {}; let e = 0; for (const k in r.far) if ((a[k] || r.far[k]) !== (b[k] || r.far[k])) e += CENY.plocha;
  for (const k of nove.x || []) if (vylPre(r).includes(k) && !(stare.x || []).includes(k) && !(k === 'kol' && maKolieska(r.id))) e += VYL[k][2]; if (r.druh && r.druh !== 'motor') return e; /* vzory, nápisy a vrstvy sú len na krídle rogala */ if (nove.k && nove.k !== stare.k) e += CENY.kresba; /* plochy: každý druh stroja má svoje, sú to kľúče pôvodných farieb */ if (nove.t && nove.t !== stare.t) e += CENY.napis;
  const mam = (stare.v || []).map((v) => JSON.stringify(v)); for (const v of nove.v || []) { const i = mam.indexOf(JSON.stringify(v)); if (i < 0) e += CENY[v.t]; else mam.splice(i, 1); } return e; // nová alebo zmenená vrstva sa platí, zmazanie je zadarmo
}
/** časti, ktoré sa lietaním opotrebúvajú, a názov ich opravy; poradie, ceny a pribúdanie sú na serveri (MYPL_HG_OPRAVA) */
export const CASTI = [['Plachta', 'Opraviť plachtu'], ['Rúrky a hrazda', 'Vymeniť rúrky'], ['Laná', 'Vymeniť laná'], ['Postroj a karabína', 'Opraviť postroj'], ['Čistota', 'Umyť'], ['Kontrola', 'Urobiť kontrolu']];
export const CISTOTA = 4, KONTROLA = 5;
/** technické opotrebenie v percentách: plachta, rúrky, laná, postroj */
export const najviac = (op) => Math.round(Math.max(0, ...(op || []).slice(0, 4)) / 100);
/** čo rogalo práve potrebuje, alebo '' */
export const treba = (op) => { const o = op || [], T = []; if (najviac(o) >= 60) T.push('opravu'); if (o[KONTROLA] >= 1e4) T.push('kontrolu'); if (o[CISTOTA] >= 8000) T.push('umytie'); return T.join(', '); };
/** ako stav zhoršuje let: násobky kĺzavosti a obratnosti. Do 20 % opotrebenia nijako, zničená plachta a laná uberú 12 % a špina 3 % kĺzavosti, zničené rúrky 10 % obratnosti. Lietať sa dá vždy. */
export const ubytok = (op) => { const o = op || [], k = (i) => Math.max(0, ((o[i] || 0) - 2000) / 8000); return { klz: 1 - 0.12 * Math.max(k(0), k(2)) - 0.03 * k(CISTOTA), obrat: 1 - 0.1 * k(1) }; };
/** údaje rogala aj s vylepšeniami */
export function udaje(r, d = {}) { const o = { ...r }; for (const k of (d.x || []).filter((q) => vylPre(r).includes(q))) { const z = (VYL[k] || [])[3] || {}; for (const q of ['klz', 'vne', 'obrat', 'let', 'sto']) if (z[q]) o[q] *= z[q]; if (z.kg) o.kg += z.kg; } return o; }
/** pre let (krokKridla v src/lietanie.js): rýchlosti v m/s (vt bez zásahu, vmin odtlačená hrazda, vmax pritiahnutá), kles najmenšie klesanie v m/s, klz kĺzavosť, obrat násobok rýchlosti nakláňania, vg: 1 = plachta sa dá v lete napnúť.
 *  klesanie() v lete dopočíta krivosť z klz a kles; kles sa preto upraví tak, aby kĺzavosť naozaj vyšla a pri vmax krídlo neklesalo rýchlejšie ako 6 m/s. */
export function letove(moje) {
  const r = moje && najdiRogalo(moje.id); if (!r) return null; const u = udaje(r, moje.d), z = ubytok(moje.op), q = (v) => +(v / 3.6).toFixed(2), vt = q(u.let), vmax = q(u.vne), K = u.klz * z.klz, v0 = vt - 1, k = (c) => v0 / K + 1 / (4 * K ** 2 * c);
  return { vt, vmin: q(u.pad), vmax, kles: +Math.max(k((6 - u.kles) / (vmax - v0) ** 2), Math.min(u.kles, k(0.0045))).toFixed(3), klz: +K.toFixed(2), obrat: +(u.obrat * z.obrat).toFixed(2), ...(r.vg ? { vg: 1 } : {}) };
}
/** motorové rogalo pre let z letiska (src/rogalo-let.js): vz = rýchlosť odlepenia, vl = cestovná, sto = stúpanie na plný plyn, všetko v m/s; opotrebenie uberá zo stúpania */
export function letoveM(moje) { const r = moje && najdiRogalo(moje.id); if (!r || r.druh !== 'motor') return null; const z = ubytok(moje.op), u = udaje(r, moje.d); return { vz: +(u.pad * 1.1 / 3.6).toFixed(2), vl: +(u.let / 3.6).toFixed(2), sto: +(u.sto * z.klz).toFixed(2) }; }
/** ceny, ktoré zmenil správca v administrácii (My Planes, Ceny); server ich posiela v údajoch hangára: { r: { id: € }, vyl, vzhlad, dym } */
export function nastavCeny(c) { if (!c) return; for (const r of ROGALA) if (c.r && c.r[r.id] >= 0) r.cena = c.r[r.id]; for (const k in VYL) if (c.vyl && c.vyl[k] >= 0) VYL[k][2] = c.vyl[k]; for (const k in CENY) if (c.vzhlad && c.vzhlad[k] >= 0) CENY[k] = c.vzhlad[k]; if (c.dym >= 0) DYM.cena = c.dym; }
