// Priebeh špeciálnych misií v Map editore: čo sa v misii stane, v akom poradí a kde. Texty a pravidlá berie z hry, tu sa len zoradia na trasu.
import { nastavMisie, misiaPodla } from './misie-moje.js';
import { obmena } from './variacie.js';
import { ciele } from './misie.js';
import { UDALOSTI, miestoKroku } from './udalosti.js';
import { posunNaKratkej, jeSkratena } from './kroky.js';
import { DOMINO } from './karci.js';
import { VETERINAR } from './farmy-ulohy.js';
import { STRAZCA } from './zlato-ulohy.js';
import { HANDLOVA, KROKY as HANDL, handlovaMeno } from './handlova-ulohy.js';
import { USPORIADATEL, FAN } from './fanusikovia-ulohy.js';
import { PARTAK } from './pumpari.js';
import { MISIE as FARMY, RAMPA, RYCH } from './farmy-misia.js';
import { NOC } from './zlato.js';
import { RUSNE } from './modely/rusne/index.js';
import { SUPRAVY } from './modely/vagony/index.js';
import { ZAC, KLUCE, KDE_DREZINA, DREZINA, TRASY, VETVY } from './drezina-miesta.js';

const DRUHY2 = [[DOMINO, 'Domino alebo vozmajster'], [VETERINAR, 'Veterinár'], [STRAZCA, 'Strážca zlata'], [PARTAK, 'Parťák'], [USPORIADATEL, 'Usporiadateľ']];
export const TYP = (m) => (m.h ? 'vlak' : m.bm ? 'bana' : m.id.startsWith('pd:') ? 'posun' : m.id === 'drezina' ? 'peso' : '');
/** úloha druhého hráča slovami; q = [čo, tlačidlo, tlačidlá alebo hľadanie, koľkokrát, hotovo] */
function uloha([co, tl, n, ok]) { const L = Array.isArray(tl) ? tl : typeof tl === 'object' ? [`${tl.kl || 'Klopnúť na ďalší kus'} (${tl.n} kusov, chybný je zakaždým iný)`, tl.ozn || 'Označiť chybný'] : [`${tl}, ${n}-krát`]; return { co, L, ok }; }
function druhy(k) { if (HANDLOVA[k]) return { kto: handlovaMeno(k), ...uloha(HANDLOVA[k]) }; for (const [D, kto] of DRUHY2) if (D[k]) return { kto, ...uloha(D[k]) }; return null; }

/** variácie misie: [názov] */
export const variacie = (m) => ['Základný priebeh', ...((m.h && m.h.var) || []).map((v, i) => v.n || `Obmena ${i + 1}`), ...(m.id === 'drezina' ? KLUCE.slice(1).map((_, i) => `Kľúč na mieste ${i + 2}`) : [])];
export function nastav(cfg) { nastavMisie({ hlavne: [], bocne: cfg.b }); }

/** vlak a trasa misie: { m = misia vo variácii, S = poradia staníc, rus, voz, co } alebo null */
export function jazda(r, va, net, g) {
  const m = { ...obmena(r.h, va), var: [] }; nastavMisie({ hlavne: [m] }); const mam = RUSNE.map((q) => q.id), o = { stanice: net.stations, g, mam: () => mam, C: (st) => ciele(g, net.stations, st), el: () => false, uroven: 999, supravy: SUPRAVY }, z = misiaPodla(r.id, o, () => 0); if (!z) return null;
  const S = z.q.p.map((q) => q.k >> 1).filter((q, i, L) => !i || q !== L[i - 1]); if (S[0] !== z.st) S.unshift(z.st); return { m, S, rus: z.q.rus, voz: z.q.voz, co: z.q.co, vlastny: !r.h.rus };
}

const pokyny = (q) => [q.lim && `Najviac ${q.lim} km/h.`, q.plyn && 'Bez prudkého brzdenia.', typeof q.do === 'number' && q.do > 0 && `Na príchod je navyše ${Math.round(q.do / 60) || 1} min.`].filter(Boolean).join(' ');
/** kroky misie na trase T: [{ d, typ, n, kto, t, u, stop, d2, c }]; d = metre trasy */
export function kroky(J, r, T, net) {
  const O = [], meno = (z) => net.stations[z.st].name, Z = T.Z.slice().sort((a, b) => a.d - b.d).filter((z) => z.d > 0 && !/^Výhybňa/.test(meno(z))), L = (J.m.kroky === 0 ? [] : J.m.bocne || []).filter((k) => UDALOSTI[k]).map((k, i) => ({ k, p: posunNaKratkej(k, i, r, 0) })), K = { d: T.L, L }, uzka = (net.stations[J.S[0]].rz || 1435) === 760, F = FARMY[r.id];
  O.push({ d: 0, typ: 'zac', n: 'Odchod: ' + net.stations[J.S[0]].name, t: J.m.t });
  if (F && F.pred) O.push({ d: 0, typ: 'miesto', n: 'Pred odchodom', d2: druhy(F.pred), stop: 12, t: 'Vlak čaká, kým veterinár dokončí svoju prácu.' }); else if (F && F.plne) O.push({ d: 0, typ: 'miesto', n: 'Kontrola pečatí', stop: 12, t: 'Rušňovodič pred odchodom obíde vlak a skontroluje pečate na vozňoch.' });
  if (F && F.plne) O.push({ d: Math.min(RAMPA, T.L), typ: 'miesto', n: 'Dezinfekčná rampa', t: `Celý vlak prejde rampou najviac ${RYCH} km/h.` });
  if (F && F.cas) O.push({ d: 0, typ: 'text', n: 'Termín', t: `Do cieľa treba prísť do ${F.cas} minút.` });
  if (FAN[r.id] && !FAN[r.id].nic) O.push({ d: 0, typ: 'miesto', n: 'Nástup fanúšikov', ...(FAN[r.id].dvaja && { d2: druhy('nastup') }), stop: 30, t: 'Policajti rozdelia ľudí po vozňoch. Vlak stojí, kým rušňovodič nepotvrdí odchod.' });
  let pos = 0; L.forEach(({ k }, i) => {
    const q = { ...UDALOSTI[k], ...HANDL[k] }, c = `${i + 1}/${L.length}`, st = q.kde === 'stanica'; let od, z = null;
    if (uzka) { const V = Z.filter((x) => x.d > pos + 300), r0 = L.length - i, j = i ? Math.max(0, V.length - r0) : 0; od = j ? V[j - 1].d + 30 : pos + 40; if (st) z = V[j] || null; } else {
      od = Math.max(miestoKroku(K, i), pos + 300); if (st) { const v = T.rychlost(od), brz = Math.max(v < 12 ? 700 : 1500, v * v / 0.9 + 500); z = q.stan ? Z.find((x) => meno(x) === q.stan && x.d - 300 > pos) || null : Z.find((x) => x.d - brz > od) || null; if (z && !q.stan && jeSkratena(r) && z.d > T.L - 1300 - (L.length - 1 - i) * 1900) z = null; if (z && q.stan) od = Math.max(pos + 100, z.d - 2500); /* úloha viazaná na stanicu príde 2,5 km pred ňou */ else if (z) od = Math.max(od, z.d - 9000); }
    }
    if (st && !z && !q.stan && !uzka && jeSkratena(r)) { /* skrátená jazda: stanica už po ceste nie je, zastaví sa na trati, ak je pred cieľom dosť miesta (rovnako src/udalosti.js, vyvolaj) */ const v = T.rychlost(od), brz = Math.max(v < 12 ? 700 : 1500, v * v / 0.9 + 500); if (od + brz + 1300 < T.L) { O.push({ d: od, typ: 'radio', c, n: q.n, kto: q.kto, t: q.t + ' Stanica už po ceste nie je, zastav hneď na trati.', u: q.u }); O.push({ d: od + brz, typ: 'miesto', c, n: q.n, kde: 'na trati', stop: q.stoj || 0, t: q.stoji || '', d2: r.hraci > 1 ? druhy(k) : null, volba: q.volba, konce: (q.konce || []).concat(q.konceB || []), kto: q.kto }); pos = od + brz; return; } }
    if (st && !z) { O.push({ d: Math.min(od, T.L), typ: 'text', c, n: q.n, t: 'Na tejto trase táto úloha nemá stanicu, hra ju vynechá a do bonusu sa neráta.', nema: 1 }); return; }
    const m = z ? z.d : Math.min(T.L, od + (q.scena ? 1000 : 700)), kde = z ? meno(z) : q.scena || q.kde === 'trat' ? 'na trati' : 'kde sa dá zastaviť';
    O.push({ d: od, typ: 'radio', c, n: q.n, kto: q.kto, t: q.t.replace('@', 'približne 1 km') + (z ? ` Najbližšia vhodná stanica je ${kde}.` : ''), u: [q.u, pokyny(q)].filter(Boolean).join(' ') });
    O.push({ d: m, typ: 'miesto', c, n: q.n, kde, stop: q.stoj || 0, t: q.stoji || '', d2: r.hraci > 1 ? druhy(k) : null, volba: q.volba, konce: (q.konce || []).concat(q.konceB || []), kto: q.kto }); pos = m;
    if (q.dalej) { const y = Z.find((x) => x.d > m + 700); if (y) { O.push({ d: y.d, typ: 'miesto', c, n: q.n, kde: meno(y), stop: q.dalej.stoj || 25, t: q.dalej.u || q.dalej.t || '' }); pos = y.d; } }
  });
  if (r.id === 'hzlato7') for (const [k, kto, t] of NOC) O.push({ d: k * T.L, typ: 'radio', n: 'Vysielačka', kto, t });
  O.push({ d: T.L, typ: 'koniec', n: 'Cieľ: ' + net.stations[J.S[J.S.length - 1]].name, t: J.m.z, zz: J.m.zz }); return O.map((q, i) => ({ ...q, i })).sort((a, b) => a.d - b.d || a.i - b.i);
}

/** nočná misia vo Vrútkach: cesta pešo v osiach stanice, bod = [x, z, krok] */
export function peso(va) {
  const V = KLUCE[va] || KLUCE[0], [kx, kz] = V.p, P = [ZAC, [-34, 18]]; if (kx > 0) P.push([20, 18.5]); if (kx > 60) P.push([62, 18.5], [92, 18.5]); if (kx > 135 && kz > 20) P.push([131, 24]); if (kx > 135 && kz < 13) P.push([131, 18.5], [131, 6]); P.push([kx, kz]); const kK = P.length - 1; if (kx > 135 && kz > 20) P.push([131, 24]); if (kx < 60) P.push([62, 18.5], [92, 18.5]); if (kx < 125) P.push([131, 18.5]); if (kx < 135 || kz > 20) P.push([131, 6]); P.push(DREZINA);
  return { P, kK, V: { kde: V.kde, T: TRASY.slice(0, 7) }, K: [
    { typ: 'zac', n: 'Začiatok za odstavenými vozňami', kto: 'Traťmajster', t: `Vo Vrútkach majú moju starú drezinu a ráno ju chcú odviezť do šrotu. Zachráň ju. Kľúč vraj visí ${V.kde}. Drezina má stáť ${KDE_DREZINA}.`, b: 0 },
    { typ: 'miesto', n: 'Kľúč od dreziny', t: `Kľúč visí ${V.kde}. Hráč má len tento popis, na mape kľúč nie je. Strážnikov chodí podľa obtiažnosti 7 až 12, vo dvojici pribudnú dvaja stáli pri kľúči a pri drezine a jeden z hráčov ich zabaví rozhovorom.`, stop: 4, b: kK },
    { typ: 'miesto', n: 'Drezina', t: 'Odomkni páku, odlož klin a začni pumpovať.', stop: 5, b: P.length - 1 },
    { typ: 'koniec', n: 'Útek pred políciou', t: `Polícia zistí, že drezina zmizla, a ide za ňou motorovým vozíkom. Pri výhybke za stanicou, kde sa delí trať na ${VETVY[0].n} a ${VETVY[1].n}, treba zastaviť, prehodiť ju a ujsť iným smerom. Vo dvojici ju prehodí druhý hráč. Koho polícia dobehne, platí pokutu a misia sa končí.`, b: -1 }] };
}

/** misie bane: [čo, kde] po krokoch; kde = 'zac', 'nakl', 'vyh', 'voda', 'trat' alebo 'vytah'. Počet krokov musí sedieť s MYTN_BM (stráži to tools/skusky/priebeh.php). */
export const BANA = {
  fara: [['Vezmi si v lampárni lampu a prejdi k rušňu.', 'zac'], ['Posúvaj vlak pod násypkou, kým nie je plných desať vozíkov.', 'nakl'], ['Pohni sa a vyskúšaj brzdu.', 'nakl', 40], ['Prehoď výhybku, zastav na bočnej koľaji výhybne a pusti prázdny vlak oproti.', 'vyh'], ['Zastav pri červenej tabuli, vozíky idú výťahom hore.', 'vytah']],
  voda: [['Strojník zapne dve čerpadlá z troch, na viac nie je prúd.', 'zac'], ['Vodič zastaví vo výhybni a čaká na voľno od strojníka.', 'vyh'], ['Tri miesta s vodou: najviac 5 km/h a len keď je voda pod červenou značkou. Strojník medzitým prepína čerpadlá.', 'voda'], ['Zastav pri výťahu, ruda ide hore.', 'vytah']],
  proti: [['Prvý hráč nakladá v bani, druhý stojí s prázdnym vlakom pri výťahu.', 'nakl'], ['Obaja sa telefónom dohodnú, kto pôjde na bočnú koľaj.', 'nakl', 60], ['Vlaky sa minú vo výhybni.', 'vyh'], ['Prvý odovzdá rudu pri výťahu, druhý naloží v bani a idú späť proti sebe.', 'vytah'], ['Druhé stretnutie vo výhybni a odovzdanie posledných vozíkov.', 'vyh']],
  vozik: [['Vezmi lampy z lampárne.', 'zac'], ['Naložte vozíky, závozník otvorí uzáver násypky.', 'nakl'], ['Pred výhybňou zastav, výhybka musí viesť na hlavnú koľaj.', 'vyh', -40], ['Závozník vo výhybni zdvihne banský telefón.', 'vyh', 40], ['Prejdi vodou bez zastavenia, čerpadlá doslúžili.', 'voda'], ['Výťah, váženie a tri podpisy vážnikovi. Potom čaká Nočný vlak.', 'vytah']],
  spad: [['Naložte desať vozíkov.', 'nakl'], ['Pred klesaním vyskúšaj brzdu.', 'nakl', 40], ['Zastav pred červenou lampou a počkaj na zámočníka.', 'trat'], ['Dole kopcom cez výhybňu, najviac 10 km/h.', 'vyh'], ['Zastav presne pri výťahu.', 'vytah']],
  smena: [['Bez prúdu a svetla: druhý hráč ide pred vlakom s lampou.', 'nakl', 40], ['Dáva znamenia VOĽNO, POMALY a STOJ a z koľaje odpratáva tri prekážky.', 'trat'], ['Vo výhybni naštartuje náhradný generátor, svetlo sa vráti.', 'vyh'], ['Obaja sa odvezú k výťahu.', 'vytah']],
  metrov: [['Pomocník geologičky nastúpi na posledný vozík.', 'nakl', 30], ['Prvé dva krížiky na stene: vlak zastaví, pomocník posvieti a rozhodne, či je to zlato.', 'trat', -80], ['Ďalšie dva krížiky.', 'trat', 120], ['Piaty krížik, pravé sú len dva z piatich.', 'vyh', 120], ['Vzorky idú k výťahu.', 'vytah']],
  vino: [['Naložte sedem vozíkov, v troch sú sudy s vínom.', 'nakl'], ['Do kopca najviac 5 km/h a bez trhnutia.', 'trat'], ['Prejdi výhybňou, sudy nesmú trhnúť.', 'vyh'], ['Zastav pri výťahu. V sudoch má ostať aspoň 80 % vína.', 'vytah']],
  nadva: [['Zastav pri žltej značke. Druhý hráč odpojí a zabrzdí zadnú polovicu vlaku.', 'nakl', 60], ['Vyvez prvých päť vozíkov k výťahu.', 'vytah'], ['Vráť sa dolu k druhej polovici, pomocník medzitým posype koľaj pieskom.', 'trat'], ['Pomocník zapojí vozíky a odbrzdí ich.', 'trat', -30], ['Vyvez aj druhú polovicu.', 'vytah']],
  kamen: [['Pomocník prezrie a odváži kamene v desiatich vozíkoch.', 'vytah', -40], ['Vodič triedi vlak: zlato na hlavnú koľaj, ostatné na bočnú. Pomocník prestavuje výhybku.', 'vytah', -120], ['Zlaté vozíky sa spoja do jedného vlaku.', 'vytah', -60], ['Hore ide len zlato.', 'vytah']],
};
