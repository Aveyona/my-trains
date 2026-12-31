// Zoznam vozňov a súprav v menu. Nový vozeň = nový súbor v tomto priečinku.
import { a1, ab } from './a.js';
import { privesny } from './privesny.js';
import { pripojny } from './pripojny.js';
import { stredny, bdgtmee } from './stredny.js';
import { vlozeny, riadiaci } from './poschodovy.js';
import { oddielovy, bmeer } from './oddielovy.js';
import { ds } from './ds.js';
import { bpeer } from './bpeer.js';
import { wlabm } from './wlabm.js';
import { bdsheer } from './bdsheer.js';
import { wrreer } from './wrreer.js';
import { ROZ } from './spolocne.js';
import { rozloz, odvodVozen } from '../../moje.js';
import { NAKLADNE } from './nakladne.js';
import { SGS } from './sgnss.js';
import { SGM } from './sggmrss.js';
import { VYSYPNE } from './vysypne.js';
import { LAAERS } from './laaers.js';
import { POSUVNE } from './posuvne.js';
import { CISTERNY } from './cisterny.js';
import { VYSOKE } from './vysokostenne.js';
import { RES } from './res.js';
import { HAD } from './hadgs.js';
import { TDS } from './tdgns.js';
import { RIS, RIL } from './rils.js';
import { SNP } from './snps.js';
import { SPS } from './sps.js';
import { NOSNIK_VOZNE } from './nosnik.js';
import { SDGNSS } from './sdgnss.js';
import { LAD } from './laas.js';
import { FAC, UAD } from './faccs.js';
import { wrrmeer } from './wrrmeer.js';
import { bdgteer } from './bdgteer.js';
import { ampeer } from './ampeer.js';
import { beer, aeer } from './beer.js';
import { b2 } from './b.js';
import { bt } from './bt.js';
import { bc } from './bc.js';
import { bds } from './bds.js';
import { bdteer, bdteer22 } from './bdteer.js';
import { apeer } from './apeer.js';
import { arpeer } from './arpeer.js';
import { bmpeer, bdmpeer } from './bmpeer.js';
import { wlab, wlabmee } from './wlab.js';
import { bdmpz } from './bdmpz.js';
import { ampz } from './ampz.js';
import { bmpz } from './bmpz.js';
import { bdghmeer } from './bdghmeer.js';
import { SHIMMNS } from './shimmns.js';
import { ES } from './es.js';
import { HIR } from './hirrs.js';
import { HEI, HBI } from './heirrs.js';
import { KRYTE } from './kryte.js';
import { UACS } from './uacs.js';
import { BANSKE } from './huntik.js';
import { KORYTNICKA } from './korytnicka.js';
import { HURBAN } from './hurban.js';
import { KOTOL_VOZEN } from './kotol.js';
import { TRAFO_VOZEN } from './trafo.js';
import { TEKVICA_VOZEN } from './tekvica.js';
import { KUPE_VOZNE } from './kupe.js';
import { DYNAMITKA_VOZNE } from './dynamitka.js';
import { HANDLOVA } from './handlova.js';
import { KROMPACHY } from './krompachy.js';
import { TATRANSKA } from './tatranska.js';
import { PIESTANY } from './piestany.js';
import { VYHYBKOVY } from './vyhybkovy.js';
import { TEPLAREN_VOZNE } from './teplaren.js';
import { SERVISNE, SUPRAVY_SERVIS, SUPRAVY_MUV } from './servisne.js';

/** VAGONY.EAS je typ vozňa, VAGONY.EASQ1A vlastný vozeň hráča odvodený od typu */
export const VAGONY = new Proxy({ B: bt, BC: b2, BDS: bds, WR: wrreer, AP: aeer, A: a1, LE: bc, WL: wlab, AB: ab, BEE: beer, BDT: bdteer, APE: apeer, ARP: arpeer, BMP: bmpeer, AMP: ampeer, DS: ds, BT: pripojny, PRI: privesny, BDM: stredny, PV: vlozeny, PR: riadiaci, BMZ: oddielovy, BDG: bdghmeer, BDE: bdgteer, BPZ: bmpz, BDZ: bdmpz, APZ: ampz, WRM: wrrmeer, BDP: bdmpeer, BDO: bdteer22, BPE: bpeer, BME: bmeer, BDH: bdsheer, WLM: wlabmee, WLP: wlabm, BGT: bdgtmee, ...NAKLADNE, ...KRYTE, UAC: UACS, ES, ...SHIMMNS, LAD, FAC, UAD, HIR, HEI, HBI, SGS, SGM, ...VYSYPNE, SNP, SPS, ...SDGNSS, RES, RIS, RIL, TDS, HAD, ...VYSOKE, ...CISTERNY, ...POSUVNE, ...LAAERS, ...BANSKE, ...HURBAN, ...KORYTNICKA, ...HANDLOVA, ...NOSNIK_VOZNE, ...KROMPACHY, ...KOTOL_VOZEN, ...TRAFO_VOZEN, ...TEKVICA_VOZEN, ...KUPE_VOZNE, ...TATRANSKA, ...PIESTANY, ...VYHYBKOVY, ...TEPLAREN_VOZNE, ...DYNAMITKA_VOZNE, ...SERVISNE }, { get(o, k) { if (typeof k !== 'string' || o[k]) return o[k]; const r = rozloz(k), z = r && k === k.toUpperCase() && o[r.typ]; return z ? odvodVozen(z, k, ROZ) : undefined; } });
export { SUPRAVY_SERVIS, SUPRAVY_MUV };
/** poradie za rušňom; IC podľa skutočného radenia IC 402 Šariš z roku 2008 (zelpage.cz): 350, Bp, Bp, Bmp, B, BDs, WRR, Ap, A */
export const SUBORY = { B: 'bt.js', AP: 'beer.js', BC: 'b.js', A: 'a.js', BDS: 'bds.js', LE: 'bc.js', WL: 'wlab.js', WR: 'wrreer.js', AB: 'a.js', BEE: 'beer.js', BDT: 'bdteer.js', APE: 'apeer.js', ARP: 'arpeer.js', BMP: 'bmpeer.js', AMP: 'ampeer.js', DS: 'ds.js', BT: 'pripojny.js', PRI: 'privesny.js', BDM: 'stredny.js', PV: 'poschodovy.js', PR: 'poschodovy.js', BMZ: 'oddielovy.js', BDG: 'bdghmeer.js', BDE: 'bdgteer.js', BPZ: 'bmpz.js', BDZ: 'bdmpz.js', APZ: 'ampz.js', WRM: 'wrrmeer.js', BDP: 'bmpeer.js', BDO: 'bdteer.js', BPE: 'bpeer.js', BME: 'oddielovy.js', BDH: 'bdsheer.js', WLM: 'wlab.js', WLP: 'wlabm.js', BGT: 'stredny.js', HIR: 'hirrs.js', HEI: 'heirrs.js', HBI: 'heirrs.js', ES: 'es.js', LAD: 'laas.js', FAC: 'faccs.js', UAD: 'faccs.js', SHI: 'shimmns.js', SHB: 'shimmns.js', LAA: 'laaers.js', LAS: 'laaers.js', SGS: 'sgnss.js', SGM: 'sggmrss.js', FAL: 'vysypne.js', FAN: 'vysypne.js', SNP: 'snps.js', SPS: 'sps.js', SDG: 'sdgnss.js', SDC: 'sdgnss.js', RES: 'res.js', RIS: 'rils.js', RIL: 'rils.js', TDS: 'tdgns.js', HAD: 'hadgs.js', EAS: 'vysokostenne.js', EAM: 'vysokostenne.js', EAN: 'vysokostenne.js', EAD: 'vysokostenne.js', ZAE: 'cisterny.js', ZAC: 'cisterny.js', ZAS: 'cisterny.js', UHP: 'handlova.js', BLO: 'handlova.js', NOK: 'nosnik.js', NOS: 'nosnik.js', VTT: 'krompachy.js', RKO: 'krompachy.js', KOT: 'kotol.js', TRF: 'trafo.js', TEK: 'tekvica.js', KPL: 'kupe.js', KPE: 'kupe.js', TEJ: 'tatranska.js', SOH: 'piestany.js', VHB: 'vyhybkovy.js', NAD: 'dynamitka.js', ELV: 'dynamitka.js', HAB: 'posuvne.js', HBB: 'posuvne.js', UAC: 'uacs.js', ...Object.fromEntries(Object.keys(KRYTE).map((k) => [k, 'kryte.js'])), ...Object.fromEntries(Object.keys(NAKLADNE).map((k) => [k, 'nakladne.js'])), ...Object.fromEntries(Object.keys(SERVISNE).map((k) => [k, 'servisne.js'])) };
export const SUPRAVY = [
  { id: 'osobny', nazov: 'Rýchlik, 8 vozňov', voz: ['B', 'B', 'BC', 'BC', 'BDS', 'WR', 'AP', 'A'] },
  { id: 'pripojne', nazov: 'Osobný vlak s prípojnými vozňami, 3 vozne', voz: ['BT', 'BT', 'BT'] },
  { id: 'motorak1', nazov: 'Prívesný vozeň 011 k motoráčiku, 1 vozeň', voz: ['PRI'] },
  { id: 'motorak2', nazov: 'Prívesné vozne 011 k motoráčiku, 2 vozne', voz: ['PRI', 'PRI'] },
  { id: 'regionalny', nazov: 'Regionálny vlak s dlhými vozňami, 4 vozne', voz: ['BDM', 'BDM', 'BDM', 'BT'] },
  { id: 'zrychleny', nazov: 'Zrýchlený vlak s vozňami Bdgteer, 5 vozňov', voz: ['BDE', 'B', 'B', 'BDE', 'BT'] },
  { id: 'pushpull', nazov: 'Poschodová súprava push-pull 951, 3 vozne', voz: ['PV', 'PV', 'PR'] },
  { id: 'oddielovy', nazov: 'Rýchlik s oddielovými vozňami Bmz, 8 vozňov', voz: ['BMZ', 'BMZ', 'BMZ', 'BDG', 'WRM', 'BMP', 'BMP', 'AMP'] },
  { id: 'novy', nazov: 'Rýchlik s novými vozňami z Vrútok, 7 vozňov', voz: ['BMZ', 'BDZ', 'BPZ', 'BPZ', 'WRM', 'BPZ', 'APZ'] },
  { id: 'bicykle', nazov: 'Rýchlik pre cyklistov, 7 vozňov', voz: ['BME', 'BME', 'BDH', 'BPE', 'WRM', 'BDP', 'APE'] },
  { id: 'oranzovy', nazov: 'Rýchlik s vozňami Bdteer, 6 vozňov', voz: ['BDO', 'BDO', 'BDO', 'BDP', 'BDO', 'APZ'] },
  { id: 'regionalny2', nazov: 'Zrýchlený vlak s vozňami Bdgtmee, 4 vozne', voz: ['BGT', 'BGT', 'BGT', 'BGT'] },
  { id: 'nocny2', nazov: 'Nočný rýchlik s vozňami WLABmee, 8 vozňov', voz: ['BME', 'BME', 'BDH', 'LE', 'LE', 'WLM', 'WLM', 'WLM'] },
  { id: 'nocny3', nazov: 'Nočný rýchlik s poschodovými lôžkovými vozňami, 7 vozňov', voz: ['BME', 'BDH', 'LE', 'WLP', 'WLP', 'WLP', 'AUT'] },
  { id: 'dlhy', nazov: 'Dlhý rýchlik, 12 vozňov', voz: ['B', 'B', 'B', 'B', 'BC', 'BC', 'BC', 'BDS', 'WR', 'AP', 'AP', 'A'] },
  { id: 'ic', nazov: 'IC Šariš, 8 vozňov', voz: ['B', 'B', 'B', 'BC', 'BDS', 'WR', 'AP', 'A'] },
  { id: 'nocny', nazov: 'Nočný rýchlik, 8 vozňov', voz: ['B', 'BC', 'BDS', 'LE', 'LE', 'WL', 'WL', 'AUT'] },
  { id: 'moderny', nazov: 'Klimatizovaný rýchlik, 8 vozňov', voz: ['BDT', 'BDT', 'BDT', 'BEE', 'BEE', 'BDT', 'ARP', 'APE'] },
  { id: 'expres', nazov: 'Expres s dlhými vozňami, 9 vozňov', voz: ['BMP', 'BMP', 'BMP', 'BMP', 'BDG', 'BEE', 'WRM', 'AMP', 'AMP'] },
  { id: 'kombinovany', nazov: 'Rýchlik so služobným vozňom, 6 vozňov', voz: ['DS', 'BDT', 'BDT', 'B', 'BC', 'AB'] },
  { id: 'hurban', nazov: 'Pancierový vlak Hurban, 6 vozňov', voz: ['HTU', 'HGU', 'HTA', 'HTA', 'HDE', 'HTY'], pancier: 1 },
  { id: 'nakladny', nazov: 'Nákladný vlak, 16 vozňov', voz: ['EAS', 'EAS', 'EAS', 'FAL', 'FAN', 'ZAS', 'ZAE', 'ZAS', 'HAB', 'HBB', 'SGS', 'SGS', 'RES', 'SNP', 'LAA', 'LAS'] },
  { id: 'uhlie', nazov: 'Uhoľný vlak, 18 vozňov', voz: [...Array(9).fill('EAS'), ...Array(9).fill('EAM')] },
  { id: 'vysypne', nazov: 'Uhoľný vlak z výsypných vozňov, 16 vozňov', voz: Array(16).fill('FAL') },
  { id: 'strkovy', nazov: 'Štrkový vlak z výsypných vozňov, 14 vozňov', voz: Array(14).fill('FAN') },
  { id: 'drevo', nazov: 'Vlak s guľatinou, 14 vozňov', voz: ['SNP', 'SNP', 'SNP', 'SPS', 'SPS', 'SPS', 'SPS', 'SNP', 'SNP', 'SPS', 'SPS', 'SPS', 'SNP', 'SNP'] },
  { id: 'laas', nazov: 'Vlak s guľatinou na článkových vozňoch Laas, 10 vozňov', voz: Array(10).fill('LAD') },
  { id: 'faccs', nazov: 'Štrkový vlak s vozňami Faccs, 16 vozňov', voz: Array(16).fill('FAC') },
  { id: 'substrat', nazov: 'Vlak so substrátom, 14 vozňov Uaddgs', voz: Array(14).fill('UAD') },
  { id: 'rury', nazov: 'Vlak s oceľovými rúrami, 12 vozňov Rils', voz: Array(12).fill('RIS') },
  { id: 'rezivo', nazov: 'Vlak s rezivom, 12 vozňov', voz: Array(12).fill('RES') },
  { id: 'posuvne', nazov: 'Vlak s posuvnými stenami, 14 vozňov', voz: ['HAB', 'HAB', 'HAB', 'HAB', 'HBB', 'HBB', 'HBB', 'HBB', 'HBB', 'HBB', 'HAB', 'HAB', 'HAB', 'HAB'] },
  { id: 'auta', nazov: 'Vlak s novými autami, 12 vozňov', voz: Array.from({ length: 12 }, (_, i) => (i % 3 ? 'LAA' : 'LAS')) },
  { id: 'prazdne', nazov: 'Prázdne vozne na uhlie, 18 vozňov', voz: Array(18).fill('EAS'), prazdne: 1 },
  { id: 'kryte', nazov: 'Vlak s krytými vozňami Hirrs, 9 vozňov', voz: Array(9).fill('HIR') },
  { id: 'heirrs', nazov: 'Vlak s trojitými vozňami Heirrs, 6 jednotiek', voz: Array(6).fill('HEI') },
  { id: 'kontajnery', nazov: 'Kontajnerový vlak, 14 vozňov', voz: Array(14).fill('SGS') },
  { id: 'navesy', nazov: 'Vlak s cestnými návesmi, 14 vozňov Sdgnss', voz: Array.from({ length: 14 }, (_, i) => (i % 3 === 2 ? 'SDC' : 'SDG')) },
  { id: 'klbove', nazov: 'Kontajnerový vlak s kĺbovými vozňami, 9 vozňov', voz: Array(9).fill('SGM') },
  { id: 'cisterny', nazov: 'Cisternový vlak, 14 vozňov', voz: ['ZAE', 'ZAE', 'ZAS', 'ZAS', 'ZAE', 'ZAE', 'ZAS', 'ZAE', 'ZAE', 'ZAS', 'ZAS', 'ZAE', 'ZAE', 'ZAE'] },
  { id: 'zmiesany', nazov: 'Zmiešaný nákladný vlak, 15 vozňov', voz: ['EAN', 'EAD', 'TAE', 'TAE', 'HBI', 'GBQ', 'GBQ', 'RIL', 'RIL', 'SHI', 'SHB', 'ZAC', 'UAC', 'HAD', 'ES'] },
  { id: 'oceliarsky', nazov: 'Vlak do oceliarne, 14 vozňov', voz: ['EAN', 'EAN', 'EAD', 'EAN', 'EAD', 'EAN', 'SHI', 'SHI', 'SHB', 'SHB', 'RIL', 'RIL', 'SHI', 'SHB'] },
  { id: 'zans', nazov: 'Vlak s veľkými cisternami Zans, 12 vozňov', voz: Array(12).fill('ZAC') },
  { id: 'hadgs', nazov: 'Vlak s obilím v krytých vozňoch, 12 vozňov Hadgs', voz: Array(12).fill('HAD') },
  { id: 'obilie', nazov: 'Vlak s obilím, 16 vozňov', voz: Array(16).fill('TDS') },
  { id: 'cement', nazov: 'Cementový vlak, 14 vozňov', voz: Array(14).fill('UAC') },
  { id: 'kratky', nazov: 'Krátky vlak, 2 vozne', voz: ['B', 'BC'] },
  { id: 'sam', nazov: 'Len rušeň', voz: [] },
  { id: 'bana', nazov: 'Banské vozíky s rudou, 10 vozíkov', voz: Array(10).fill('BVO') },
  { id: 'banap', nazov: 'Prázdne banské vozíky, 10 vozíkov', voz: Array(10).fill('BVO'), prazdne: 1 },
  ...SUPRAVY_MUV, ...SUPRAVY_SERVIS,
];
