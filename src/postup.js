// Popis a postup misie: jeden tvar pre všetky misie. Pred začiatkom ho ukazuje Vlakový príkaz (src/jo.js), počas misie tlačidlo Postup misie v paneli jazdy (src/online.js).
// Texty misií s príbehom sú v src/postup-texty.js, ostatným sa postup poskladá podľa druhu vlaku. Čo robiť práve teraz, hovorí ďalej riadok Teraz (src/navod.js).
import { POSTUPY } from './postup-texty.js';
import { ROLE } from './spolocne.js';

/** tlačidlá pozvánky v mape hráčov, rovnaké ako pozvankyHtml v src/spolocne.js */
export const POZVANKA = { usporiadatel: 'Fanúšikovia: vediem, on je usporiadateľ', strazca: 'Misie so zlatom: vediem, on je strážca', pumpar: 'Misie s drezinou: vediem, pumpujeme obaja', veterinar: 'Misie fariem: ja vediem, on je veterinár', tunelar: 'Misie z Handlovej: vediem, on pomáha', domino: 'Karčiho misie: ja Karči, on kúri a pomáha', vozmajster: 'Opravárske misie, Zvolen a Čadca: vediem, on je vozmajster', strelec: 'Vojenské misie: vediem, on strieľa', taxikar: 'Hmla nad Tatrami: vediem vlak, on taxík', banik: 'Misie zlatej bane pre dvoch', posun: 'Posun v mojej stanici' };
/** koľko hráčov treba, do riadku Hráči; '' = misia je pre jedného */
export const hraciText = (id) => { const P = POSTUPY[id], r = P && P.rola; return r ? `${P.sam ? 'jeden alebo dvaja' : 'dvaja'}, druhý je ${(ROLE[r] || ROLE.posunovac).n}` : ''; };
const JAZDA = 'Drž rýchlosť trate a sleduj návestidlá, pred červenou zastav.';
const DRUH = {
  osobak: ['Zastav v každej stanici z rozpisu a počkaj, kým ľudia vystúpia a nastúpia.', JAZDA],
  rychlik: ['Zastav len v staniciach z rozpisu, ostatnými prejdi.', JAZDA, 'Rozbiehaj sa aj brzdi plynulo, ľudia vo vozňoch to cítia.'],
  ic: ['Zastav len v staniciach z rozpisu, ostatnými prejdi.', 'Pri tomto vlaku je dôležitý čas, choď tak rýchlo, ako trať dovolí.', JAZDA],
  nocny: ['Zastav len v staniciach z rozpisu, ostatnými prejdi.', 'Ľudia spia: rozbiehaj sa aj brzdi zľahka a nepouži rýchlobrzdu.', JAZDA],
  naklad: ['Naložený vlak brzdí dlhšie, preto začni brzdiť skôr.', JAZDA],
  rusen: ['Vedieš samotný rušeň, stanicami prechádzaš bez zastavenia.', JAZDA],
  servis: ['Zastav pri každom pracovisku na trati, ktoré ukáže riadok Teraz.', 'Stoj, kým čata prácu dokončí, potom choď k ďalšiemu.', JAZDA],
};
const POL = ' Druhý hráč dostane za svoju prácu až polovicu tvojej odmeny.', CELA = ' Celú odmenu dostanete obaja.', SPOLU = { strazca: POL, domino: POL, tunelar: CELA, strelec: CELA, vozmajster: CELA, taxikar: CELA };
const ULOHY = (n) => (n === 1 ? 'Počas jazdy príde jedna úloha' : `Počas jazdy ${n < 5 ? 'prídu' : 'príde'} ${n} ${n < 5 ? 'úlohy' : 'úloh'} po poradí`) + '. Každú ohlási vysielačka a panel povie, kde zastaviť.';
const EUR = 'Za príchod načas o 20 % viac, za jazdu na jednotku o 10 % viac. Každá minúta meškania uberie 1 %, prekročená rýchlosť 3 %, vynechaná stanica 5 %.';
const EURS = 'Za príchod načas o 20 % viac. Keď pracoviská vynecháš, dostaneš polovicu.';
const ZLE = 'Meškaním ani nesplnenou úlohou o misiu neprídeš, len dostaneš menej. Skončí sa, keď zaviníš nehodu (je za ňu aj pokuta) alebo keď z misie odídeš.';

/** j = { id: misia s príbehom, druh, od, do: mená staníc, co: náklad, nakl: kde sa nakladá, vykl: kde sa vykladá, uloh: počet krokov }; null = k tejto jazde postup nie je */
export function postupMisie(j) {
  if (!j) return null; const P = POSTUPY[j.id], S = DRUH[j.druh]; if (!P && !S) return null; const dr = j.druh === 'rusen', drez = P && P.rola === 'pumpar', k = [];
  if (!P || !P.cely) k.push(`${drez ? 'Drezina stojí' : dr ? 'Rušeň stojí' : 'Vlak stojí'} ${j.od ? 'v stanici ' + j.od : 'pripravený v stanici'}. ${drez ? 'Keď je druhý hráč pri tebe, začnite pumpovať, brzda sa povolí sama.' : 'Keď rušeň ešte nebeží, naštartuj ho podľa riadku Teraz. Potom počkaj na povolenie odchodu.'}`);
  if (P) k.push(...P.k); else { if (j.nakl) k.push(`Vozne sa nakladajú: ${j.nakl}. Postav vlak tak, ako ukazuje riadok Teraz.`); k.push(...S); if (j.uloh) k.push(ULOHY(j.uloh)); }
  if (P && !P.cely) k.push(P.koniec || 'Po zastavení v cieľovej stanici sa misia ukončí sama a uvidíš odmenu.'); else if (!P) k.push(`${j.do ? 'V stanici ' + j.do : 'V cieľovej stanici'} zastav pri ${j.druh === 'naklad' || dr || j.druh === 'servis' ? 'tabuli, ktorú ukáže riadok Teraz' : 'nástupišti'}.${j.vykl ? ` Vykládka: ${j.vykl}.` : ''} Misia sa ukončí sama a uvidíš odmenu.`);
  const r = P && P.rola, dva = r && !P.sam, R = [];
  if (P && P.treba) R.push(['Čo treba', P.treba]);
  if (r) R.push(['Druhý hráč', `${dva ? 'Treba ho' : 'Netreba ho, môže sa pridať'}. ${P.druhy}`], ['Ako ho pozvať', r === 'posun' ? 'Tlačidlom Pozvať hráča v tomto príkaze, potom počkaj, kým pozvánku prijme.' : `V hlavnom menu otvor Mapu, ťukni na hráča a vyber „${POZVANKA[r]}“. Hráča, ktorý práve nejazdí, na Mape nevidno. Toho pozveš z Karty rušňovodiča v časti Spolujazdci, stačí, keď má hru otvorenú v hlavnom menu.${dva ? ' Misiu začni, až keď pozvánku prijme.' : ''}`]);
  R.push(['Čo mení odmenu', P && P.eur ? P.eur : (j.druh === 'servis' ? EURS : EUR) + ((P && P.cela ? CELA : SPOLU[r]) || '')], ['Kedy zlyhá', P && P.zle ? P.zle : ZLE + (P && P.zle2 ? ' ' + P.zle2 : '')]); return { k, r: R, k2: (P && P.k2) || null, pozvi: !!r && r !== 'posun' };
}
/** kroky misie s príbehom v jednom odseku, na kartu ďalšej misie; '' = misia ich nemá */
export const postupKratky = (id) => (POSTUPY[id] ? POSTUPY[id].k.map((t, i) => `${i + 1}. ${t}`).join(' ') : '');
/** misia q z ponuky (src/vyber.js); o = Online, st = stanica začiatku */
export const postupPre = (o, q, st, uloh = 0) => { const kd = q.druh === 'naklad' && o.kde ? o.kde(q.co, st, q.ciel) : {}, id = q.vl && q.vl.id; return { id, druh: q.druh, od: o.meno(st), do: o.meno(q.ciel), nakl: kd.n || '', vykl: kd.v || '', uloh }; };
/** krok za krokom ako zoznam */
export const postupHtml = (P, e, pozvi) => (P ? `<div class="pstp"><h4>Postup</h4><ol>${P.k.map((t) => `<li>${e(t)}</li>`).join('')}</ol>${P.k2 ? `<h4>Postup druhého hráča</h4><ol>${P.k2.map((t) => `<li>${e(t)}</li>`).join('')}</ol>` : ''}${P.pozvi && pozvi ? '<button type="button" class="pz2" data-pz2>Pozvať druhého hráča</button>' : ''}</div>` : '');
/** ďalšie riadky do príkazu */
export const postupRiadky = (P, e) => (P ? P.r.map(([a, b]) => [a, e(b)]) : []);
/** postup do panela počas misie; ot = je otvorený */
export const postupPanel = (P, ot, e) => (P ? `<button type="button" data-pst aria-expanded="${!!ot}">${ot ? 'Skryť postup' : 'Postup misie'}</button>${ot ? `<div class="boc pstp"><b>Postup misie</b><ol>${P.k.map((t) => `<li>${e(t)}</li>`).join('')}</ol>${P.r.filter((q) => /^(Druhý|Kedy|Čo mení)/.test(q[0])).map(([a, b]) => `<p><b>${a}</b> ${e(b)}</p>`).join('')}</div>` : ''}` : '');
