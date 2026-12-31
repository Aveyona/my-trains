// Kategórie rušňov a vozňov a zoznamy na výber: v kategórii podľa abecedy. Nový elektrický rušeň treba dopísať do NAPATIE, ostatné sa berú ako dieselové.
import { typ } from './moje.js';
const NAPATIE = { elektraren: 'spec', banik: 'spec', drezina: 'spec', 3202: 'spec', 4751: 'spec', u37: 'spec', t47: 'spec', '69muv': 'ser', '69muvr': 'ser', 110: 'js', 130: 'js', 140: 'js', 131: 'js', 162: 'js', 163: 'js', 181: 'js', 183: 'js', 210: 'st', 230: 'st', 240: 'st', 263: 'st', 350: 'viac', 361: 'viac', 362: 'viac', 363: 'viac', 381: 'viac', 383: 'viac', 193: 'viac', 1932: 'viac', 1933: 'viac', 1934: 'viac', 1935: 'viac' };
/** motorové vozne a jednotky: cestujúcich vezú priamo v riadenom vozidle, vozne za ne hra nezapája */
const VOZNE = new Set(['810', '811', '812', '813', '8131', '840', '850', '861', '8611', '425', '495', '460', '671', '660', '661', '561']);
export const jeVozen = (id) => VOZNE.has(typ(String(id)));
/** motorový vozeň 810 ťahá jeden až dva prívesné vozne 011, ostatné jazdia samy; i = poradie, podľa neho sa dĺžka vlaku strieda */
const PRIVESNE = { 810: [['PRI'], [], ['PRI', 'PRI']] };
export const zaMotorom = (id, i = 0) => { const L = PRIVESNE[typ(String(id))]; return L ? L[Math.abs(i) % L.length] : []; };
/** smie vozidlo id ťahať vozne V? rušeň áno, motorový vozeň len svoje prívesné vozne */
/** banský rušeň ťahá len banské vozíky a tie nesmie ťahať nič iné: majú rozchod 600 mm */
const BANA = (id, V) => (typ(String(id)) === 'banik') === V.every((v) => typ(v) === 'BVO');
/** vozne pancierového vlaku Hurban ťahá len jeho rušeň 320.2; hráč ich dostane spolu s ním */
const PANCIER = new Set(['HTA', 'HTU', 'HDE', 'HGU', 'HTY']), HURBAN = (id, V) => typ(String(id)) === '3202' || !V.some((v) => PANCIER.has(typ(v)));
/** vlak na Korytničku: rozchod 760 mm, preto jeho rušne ťahajú len tieto vozne a iné rušne ich nesmú */
const KORYT = new Set(['KOB', 'KOZ', 'KBA']), UZKE = (id, V) => (['u37', 't47'].includes(typ(String(id))) ? V.every((v) => KORYT.has(typ(v))) : !V.some((v) => KORYT.has(typ(v))));
/** jazdí len sama, bez vozňov */
export const lenSama = (id) => ['elektraren', 'drezina'].includes(typ(String(id)));
export const smieTahat = (id, V) => (!V.length || BANA(id, V)) && HURBAN(id, V) && UZKE(id, V) && !(lenSama(id) && V.length) && (!jeVozen(id) || !V.length || (zaMotorom(id).length > 0 && V.length < 3 && V.every((v) => typ(v) === 'PRI')));
export const KAT_RUSNE = [['moj', 'Moje'], ['js', 'Elektrické 3 kV'], ['st', 'Elektrické 25 kV'], ['viac', 'Viac napätí'], ['die', 'Dieselové'], ['mot', 'Motorové a elektrické jednotky'], ['ser', 'Údržba trate'], ['spec', 'Špeciálne vozidlá']];
export const KAT_VOZNE = [['os', 'Osobné'], ['nak', 'Nákladné'], ['ser', 'Údržba']];
/** rušne s výstrojom push-pull: dajú sa riadiť zo stanovišťa vozňa 951 na konci vlaku */
export const pushPull = (id) => ['263', '381'].includes(typ(String(id)));
export const PUSHPULL = ['PV', 'PV', 'PR'];
/** motorový vozík údržby: ťahá len prívesné vozíky */
export const jeMuv = (id) => String(id).startsWith('69muv');
export const katRusna = (r) => (r.moj ? 'moj' : jeVozen(r.id) ? 'mot' : NAPATIE[r.id] || 'die'), katVozna = (v) => (v.servis ? 'ser' : v.nakl ? 'nak' : 'os');
const cmp = new Intl.Collator('sk', { numeric: true }).compare;
export const abc = (L) => [...L].sort((a, b) => cmp(a.nazov, b.nazov));
/** [[kategória, názov, položky podľa abecedy], …] bez prázdnych skupín; k = len jedna kategória */
export const skupiny = (L, KAT, f, k = '') => KAT.filter(([i]) => !k || i === k).map(([i, n]) => [i, n, abc(L.filter((q) => f(q) === i))]).filter((s) => s[2].length);
/** možnosti do zoznamu <select> */
export const moznosti = (S, vybrany, esc) => S.map(([, n, L]) => `<optgroup label="${n}">${L.map((q) => `<option value="${q.id}"${q.id === vybrany ? ' selected' : ''}>${esc(q.nazov)}${q.udrzba ? ' (v údržbe)' : ''}</option>`).join('')}</optgroup>`).join('');
/** prepínač kategórií */
export const prepinac = (S, k) => [['', 'Všetky'], ...S].map(([i, n]) => `<button type="button" data-k="${i}" aria-pressed="${i === k}">${n}</button>`).join('');
