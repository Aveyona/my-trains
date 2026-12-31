// Misia s viacerými krokmi: úlohy vybrané v administrácii idú po poradí ako príbeh, rozložené na celú trasu. Splnené kroky si zapisuje server
// (includes/udalosti.php) a za všetky pripíše vyššiu odmenu za jazdu (MYTN_KROKY_BONUS v includes/misie-editor.php).
import { UDALOSTI } from './udalosti.js';
import { PREKAZKY } from './obtiaznost.js';
import { jeNocnaZmena } from './mondi.js';
import { PRED_ODCHODOM } from './srot-ulohy.js';

/** o koľko percent je vyššia odmena za jazdu, keď hráč splní všetky kroky */
export const KROKY_BONUS = 25;
export const NALADA = { pokojna: 'Pokojná misia', napinava: 'Napínavá misia' };
const ULOHA = (n) => n + (n === 1 ? ' úloha' : n < 5 ? ' úlohy' : ' úloh');
/** miesto kroku na trase, zakaždým trochu iné; úloha v určenej stanici je pripravená skôr a počká, kým je stanica na dohľad */
export const posunKroku = (k, r = Math.random() * 0.4 - 0.2) => (UDALOSTI[k].stan ? -0.3 : r);
/** trasa len 4 km: úlohy prídu skôr, zastavenie 1,2 km pred cieľom by sa už rátalo ako príchod */
const KRATKA = [-0.2, -0.5];
/** úlohy na presnom mieste, v metroch od začiatku: Biely prach ešte na vlečke, Hore na úvrať na vlečke, za prvou úvraťou pred cestou a za druhou pred halou; null = podľa dielu trasy */
const NA = { hkub1: [150, 2250] /* tichá jazda pred mestom, stopy až za výhybkou do lesa */, htrf3: [null, 60, null] /* čerpadlo sa prezerá v stanici Rača */, hmag1: [120, null], hmag3: [1900, null, null], htsk1: [300, null, null] /* voda v cisterne ešte pred Cíferom */, hkov1: [null, 9000, 32000], hkov2: [3400, 5600, 8600, 14500], hkov3: [3000, null, null], hskl1: [3900, 12500, 24000], hskl2: [3900, 6200, 9200], hskl3: [3000, null] /* prvá stanica je Trnava, hneď za výťažnou koľajou */, /* tri pravdy treba povedať pred prvou stanicou */ hnmv2: [350], /* práca navyše až po pene */ hnmv3: [900, 7000] };
/** úloha príde až po zastávke rozpisu s poradím po - 1 a za metrov jazdy od nej: na úvratiach nestačí prejdená vzdialenosť, vlak na nich zastaví zakaždým inde */
const ZA = { xsla21: { po: 2, za: 0 } /* hneď na mieste, kde vlak zmenil smer */, xtep21: { po: 2, za: 0 }, xtep22: { po: 2, za: 0 }, tepkvas: { po: 3, za: 0 }, xmag32: { po: 2, za: 40 }, xmag33: { po: 3, za: 30 }, /* Skúšobná jazda 1960: obe skúšky až na ceste späť z Kraľovian, ktoré sú v rozpise na šiestom mieste */ vruskuska: { po: 7, za: 1200 }, vrubrzda: { po: 7, za: 1500 }, xtrn12: { po: 2, za: 300 } /* po zmene smeru v Trnave, ešte pred halou */ };
/** kroky misie z editora, v ľahkej bez prekážok na trati; d = dĺžka trasy v metroch; null = misia kroky nemá */
export function krokyMisie(vl, ob, d) {
  const L = vl && vl.kroky ? vl.bocne.filter((k) => UDALOSTI[k] && !(ob === 'lahka' && PREKAZKY.includes(k))).map((k, i) => ({ k, n: UDALOSTI[k].n, s: '', ...ZA[k], ...(PRED_ODCHODOM.has(k) || /^xrac[13]1$/.test(k) ? { pred: 1 } : {}), p: vl.id === 'hbyt1' ? -0.5 /* do Tepličky je len pár staníc */ : /^hsla/.test(vl.id || '') ? (vl.id === 'hsla2' ? -1.1 /* do Leopoldova je po ceste len pár staníc */ : -0.35) : d && NA[vl.id] && NA[vl.id][i] ? NA[vl.id][i] * (vl.bocne.length + 0.2) / d - i - 0.35 : /^hhan|^hram[13]$/.test(vl.id || '') && !UDALOSTI[k].stan ? (/^xram3/.test(k) ? -0.8 : 0) : k === 'tepmost' ? -0.8 /* mosty sú hneď za Spišskou */ : k === 'podbitie' ? -0.4 /* za prácou musí ostať ešte kus trate do cieľa */ : k === 'xkys33' || k === 'xkys34' ? -2.3 /* hneď za skúšaným mostom; vzdialenosť sa tu ráta až od neho, predošlé úlohy majú pevné miesto */ : k === 'meranie' ? -0.8 /* brána musí byť aj s celým vlakom pred cieľom */ : /^(hcad[23]|hsvi2|hcuk2|hkos3|hlad4|hvar4|hsiz1|hsuc3)$/.test(vl.id || '') ? KRATKA[i] /* Agent Chrobák: obe úlohy pred stanicou, v ktorej vlak mení smer */ : vl.id === 'hrac2' ? [-0.2, -0.4, -0.6][i] /* druhé meranie musí stihnúť ešte stanicu pred terminálom */ : /^hkon/.test(vl.id || '') ? (k === 'dvojca' || UDALOSTI[k].kde === 'hned' ? -0.35 /* hneď po odchode z prekladiska */ : vl.id === 'hkon1' && k === 'nenapad' ? 0 : -0.15) : vl.id === 'htur3' ? (i ? -0.4 : -0.3) /* piliny: polievať čím skôr, potom ostane dosť trate na teplotu */ : vl.id === 'hcad5' ? (i ? -0.5 : -0.3) /* lampy: Turzovka je hneď po polovici trasy */ : vl.id === 'hsiz3' ? (i ? -1 : -0.35) /* obe pred vyložením */ : vl.id === 'hlie3' ? [0, 0.15, -0.5][i] /* reťaze až za Melčicami, druhé úzke miesto ešte pred Kostolnou-Záriečím */ : vl.id === 'hspv3' ? (i ? -0.5 : -0.35) /* výhybka a potom vlečka, obe ešte pred silom */ : /^vru(cisla|spanok)$/.test(k) ? -0.2 /* potrebujú pred cieľom dosť trate */ : jeNocnaZmena(vl.id) ? (i ? 0.25 : 0) /* prvá pred areálom papierne, druhá až na ceste späť */ : posunKroku(k) })) : []; return L.length ? { L, d } : null;
}
/** riadok pri výbere misie */
export function krokyText(vl, ob) { const K = krokyMisie(vl, ob, 0), n = (vl && NALADA[vl.nalada]) || ''; return [n, K ? `${ULOHA(K.L.length)} počas jazdy, za všetky o ${KROKY_BONUS} % viac` : '', vl && vl.var && vl.var.length ? 'zakaždým prebehne inak' : ''].filter(Boolean).join(' · '); }
/** zoznam krokov do panela; čo ešte len príde, hráč vopred nevie */
export const krokyHtml = (K, e) => (K ? `<div class="boc kro"><b>Úlohy misie</b>${K.L.map((q, i) => `<span data-s="${q.s}">${q.s === 'ok' ? '✓' : q.s === 'zle' ? '✗' : q.s === 'nic' ? '–' : i + 1 + '.'} ${q.s ? e(q.n) + (q.s === 'nic' ? ' (neráta sa)' : '') : 'príde počas jazdy'}</span>`).join('')}</div>` : '');
/** do požiadavky na dokončenie: úlohy, ktoré hra na tejto trase nemala kde alebo kedy zadať; server ich do bonusu neráta */
export const krokyNic = (K) => { const nic = K ? K.L.filter((q) => !q.s || q.s === 'nic').map((q) => q.k) : []; return nic.length ? { nic } : {}; };
/** veta na kartu v cieli; r = odpoveď servera [splnené, všetky, neráta sa] */
export const krokyKoniec = (r) => (r ? `<p class="${r[0] === r[1] ? 'nova' : ''}">Splnené úlohy: ${r[0]} z ${r[1]}${r[0] === r[1] ? `, odmena za jazdu je o ${KROKY_BONUS} % vyššia` : ''}.${r[2] ? ` ${r[2] === 1 ? 'Jedna úloha sa' : r[2] + ' úlohy sa'} na tejto jazde ${r[2] === 1 ? 'nedala zadať, preto sa neráta' : 'nedali zadať, preto sa nerátajú'}.` : ''}</p>` : '');
