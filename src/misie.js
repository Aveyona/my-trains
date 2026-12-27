// Misie: ponuka úloh zo stanice, súpravy k nim, profil hráča (peniaze, XP, úroveň, odznaky).
import { typ as zakTyp } from './moje.js';
import { moze, systemy } from './napatie.js';
import { cestaStanic, uzlove } from './cestovny.js';
import { jeMuv, jeVozen, pushPull, PUSHPULL } from './kategorie.js';
import { SUPRAVY_MUV } from './modely/vagony/servisne.js';

export const DRUHY = {
  osobak: { n: 'Osobný vlak', d: 'Os', eur: 14, xp: 12, voz: ['BT', 'BT', 'BT', 'BT'], t: 'Zastav v každej stanici a rozvez cestujúcich.' },
  rychlik: { n: 'Rýchlik', d: 'R', eur: 18, xp: 10, voz: ['B', 'B', 'BC', 'BC', 'BDS', 'WR', 'AP', 'A'], t: 'Preprav cestujúcich medzi veľkými mestami.' },
  ic: { n: 'InterCity', d: 'R', eur: 22, xp: 11, voz: ['BMP', 'BMP', 'BMP', 'BDT', 'BEE', 'BEE', 'ARP', 'AMP'], t: 'Rýchly spoj na dlhú vzdialenosť, dôležitý je čas.' },
  nocny: { n: 'Nočný rýchlik', d: 'R', eur: 20, xp: 10, voz: ['B', 'BC', 'BDS', 'LE', 'LE', 'WL', 'WL', 'AUT'], t: 'Cestujúci spia, jazdi plynulo.' },
  naklad: { n: 'Nákladný vlak', d: 'Pn', eur: 26, xp: 12, voz: ['EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS', 'EAS'], t: 'Počkaj na nakládku, náklad dovez do cieľa a nechaj ho vyložiť.' },
  servis: { n: 'Servis trate', d: 'Sl', eur: 20, xp: 12, voz: SUPRAVY_MUV[0].voz, t: 'Zastav pri každom pracovisku na trati a počkaj, kým sa práca dokončí.' },
  rusen: { n: 'Presun rušňa', d: 'Lv', eur: 6, xp: 5, voz: [], t: 'Presuň rušeň do iného depa.' },
};
export const NAKLADY = [['uhlie', Array(14).fill('FAL')], ['štrk', Array(12).fill('FAN')], ['kontajnery', Array(11).fill('SGS')], ['palivo', Array(12).fill('ZAE')], ['drevo', Array(10).fill('SNP')], ['nové autá', ['LAA', 'LAA', 'LAS', 'LAA', 'LAA', 'LAS', 'LAA']], ['šrot', ['EAN', 'EAN', 'EAD', 'EAN', 'EAD', 'EAN', 'EAN', 'EAD', 'EAN', 'EAN', 'EAD', 'EAN']], ['cukrová repa', Array(16).fill('ES')], ['obilie', Array(16).fill('TDS')], ['cement', Array(12).fill('UAC')], ['zvitky plechu', Array(12).fill('SHI')], ['pohonné hmoty', Array(12).fill('ZAC')], ['spotrebný tovar', ['HIR', 'HIR', 'HBI', 'HAD', 'HAD', 'RIL', 'RIL', 'TAE', 'TAE', 'GBQ', 'GBQ', 'HAD', 'HBI']], ['zmiešaný tovar', ['HAB', 'HBB', 'EAS', 'EAS', 'FAN', 'ZAS', 'ZAE', 'SGS', 'RES', 'HBB', 'LAA']]];
/** veľké stanice s nakladacou koľajou, overené skúšobnou nakládkou v oboch smeroch */
export const NAKL_KOLAJE = new Set(['Margecany', 'Trebišov', 'Čierna nad Tisou', 'Púchov', 'Leopoldov', 'Trnava', 'Štúrovo', 'Komárno', 'Vrútky nákladná stanica', 'Prievidza nákladná stanica', 'Prievidza', 'Levice', 'Michaľany', 'Bratislava-Petržalka', 'Fiľakovo', 'Plešivec', 'Zvolen nákladná stanica', 'Nováky']);
/** súprava vlaku z grafikonu: nákladný podľa nákladu v názve, servisný podľa čísla */
export const supravaVlaku = (druh, nazov, id = 0) => (druh === 'servis' ? SUPRAVY_MUV[id % SUPRAVY_MUV.length].voz : druh === 'naklad' ? (NAKLADY.find((q) => q[0] === nazov) || NAKLADY[0])[1] : DRUHY[druh].voz);
export const ODZNAKY = { prva: 'Prvá misia', desat: '10 misií', sto: '100 misií', km100: '100 km', km1000: '1 000 km', presny: 'Presný ako hodinky', naklad: 'Nákladiak', nocny: 'Nočná zmena', dialka: 'Diaľkový rušňovodič', vypravca: 'Výpravca', rozpis: 'Podľa rozpisu', pomocnik: 'Ochotný rušňovodič', pretekar: 'Pretekár', expres: 'Rýchlejší ako expres', udrzbar: 'Údržbár trate', tisic: '1 000 cestujúcich', zasah: 'Chladná hlava', hrdina: 'Hrdina trate', odprac: 'Čistič trate', posunovac: 'Posunovač', vyzyvatel: 'Lovec výziev', dvojica: 'Zohratá dvojica', zmena: 'Celá zmena' };
/** čo hráčovi chýba k druhu vlaku, '' = smie ho viesť; zoznam zámkov posiela server (includes/kariera.php), d = metre */
export function zamok(p, druh, d = 0) { const z = (p && p.zamky) || {}; return z[druh === 'naklad' && !z.naklad && d > 1e5 ? 'dialka' : druh] || ''; }
export const zamHtml = (t) => (t ? `<small class="zam">Bez oprávnenia, chýba: ${t}</small>` : '');
export const suma = (n) => Math.round(n).toLocaleString('sk') + ' €';
export const odhad = (druh, d) => { const k = d / 1000, p = DRUHY[druh]; return { eur: Math.round((80 + k * p.eur) / 10) * 10, xp: Math.round((40 + k * p.xp) / 10) * 10 }; };

/** typ jazdy v online režime a druhy misií, ktoré doň patria */
export const TYPY_JAZDY = {
  osobny: { n: 'Osobný vlak', t: 'Vozíš ľudí zo stanice do stanice.' },
  nakladny: { n: 'Nákladný vlak', t: 'Naložíš náklad a dovezieš ho do cieľa.' },
  servis: { n: 'Servis trate', t: 'S pracovníkmi opravuješ trať.' },
  posun: { n: 'Posunovač', t: 'Zbieraš a odstavuješ vozne v stanici.' },
};
export const SERVIS = [['oprava koľaje', 0], ['trakčné vedenie', 1], ['podbíjanie koľaje', 2], ['kontrola trate', 3]];
const DIESEL = ['754', '735', '736', '757', '756', '750', '749', '751', '752', '742', '720', '721', '770', '771', '781', '811', '812', '813', '840', '861', '69muv', '69muvr'], RUSNE_PRE = { osobak: ['163', '263', '381', '162', '363', '811', '812', '813', '840', '861', '671', '660', '561', '460'], rychlik: ['362', '350', '361'], ic: ['383', '350', '361'], nocny: ['362', '350'], naklad: ['363', '163', '383', '130', '131', '181', '183', '240', '230'], rusen: ['363', '162', '754', '110', '210', '742', '751'], servis: ['69muv', '69muvr'] };
/** dieselové rušne vhodné na druh vlaku, posunovacie len na krátke nákladné vlaky */
const DIESEL_PRE = { osobak: ['754', '757', '750', '749', '735', '736', '811', '812', '813', '840', '861'], rychlik: ['754', '757', '750', '749'], ic: ['754', '757', '750'], nocny: ['754', '757', '750'], naklad: ['781', '735', '736', '756', '751', '752', '750', '757', '721', '742', '771', '770'], rusen: null };
/** rušeň k misii; el = false: trať nemá trolej, zoznam kódov = napätia na trase (src/napatie.js), mam = rušne v ponuke hry, d = dĺžka trasy v metroch; motorový vozeň len na kratšie osobné vlaky */
export function rusenPre(druh, mam, el = true, rnd = Math.random, d = 1e9) { const mozno = (q) => mam.includes(q) && (!jeVozen(q) || (druh === 'osobak' && d < 7e4)), die = (DIESEL_PRE[druh] && DIESEL_PRE[druh].some((q) => mam.includes(q)) ? DIESEL_PRE[druh].filter((q) => druh !== 'naklad' || d < 7e4 || (q !== '721' && q !== '742' && q !== '771')) : DIESEL).filter((q) => !jeMuv(q)), K = Array.isArray(el) ? el : null; let v = (druh === 'servis' || (el && !(K && K.includes(0))) ? RUSNE_PRE[druh] : die).filter((q) => mozno(q) && (!K || DIESEL.includes(q) || moze(systemy({ id: q, spec: { electric: true } }), K))); if (!v.length) v = die.filter(mozno); return v.length ? v[rnd() * v.length | 0] : ''; }
export const jeDiesel = (id) => DIESEL.includes(id);
/** stanice, do ktorých sa dá ísť: uzly SR a väčšie stanice v okolí; vždy kratší z oboch smerov */
export function ciele(g, stanice, st) {
  const s0 = stanice[st], bl = stanice.map((s, i) => [i, Math.hypot((s.lon - s0.lon) * 0.66, s.lat - s0.lat)]).filter(([i, d]) => i !== st && !stanice[i].halt && !/^Výhybňa/.test(stanice[i].name) && d < 5e6).sort((a, b) => a[1] - b[1]).slice(0, 22).map((q) => q[0]), o = []; for (const i of new Set(uzlove(stanice).concat(bl))) if (i !== st) { const c = ciel(g, st, i); if (c) o.push(c); } return o;
}
export function ciel(g, st, i) { let b = null; for (const s of [1, 0]) { const p = cestaStanic(g, st * 2 + s, i); if (p && (!b || p[p.length - 1].d < b.d)) b = { ciel: i, p, s, d: p[p.length - 1].d }; } return b; }
/** príbehy k náhodným misiám: [názov, zadanie]; {z} = odkiaľ, {c} = kam, {co} = náklad */
const PRIBEHY = {
  osobak: [['Osobný vlak', 'Cestujúci čakajú na každej zastávke až po stanicu {c}. Nikoho nevynechaj.'], ['Ranný spoj', 'Ľudia idú do práce a do školy smerom {c}. Zastav všade a drž sa času.'], ['Cesta z trhu', 'Trh v stanici {z} sa skončil a ľudia s plnými taškami idú domov smerom {c}.'], ['Posilový vlak', 'Predošlý vlak bol taký plný, že časť ľudí ostala na nástupišti. Odvez ich do stanice {c}.'], ['Výlet s babkou', 'Vo vlaku je klub dôchodcov na výlete. Do stanice {c} chcú vidieť všetky zastávky.'], ['Náhrada za autobus', 'Autobus nevyštartoval, jeho cestujúci idú s tebou až do stanice {c}.']],
  rychlik: [['Rýchlik', 'Vlak spája veľké mestá, zastavuje len vo väčších staniciach. Cieľ je {c}.'], ['Fanúšikovia na ceste', 'Fanúšikovia idú na zápas do stanice {c} a spievajú od prvej minúty.'], ['Koniec prázdnin', 'Všetci sa vracajú z dovolenky naraz. Odvez ich do stanice {c}.'], ['Koncertný vlak', 'V stanici {c} dnes hrá známa kapela a vlak je plný jej fanúšikov.'], ['Prípoj na letisko', 'Niekoľkí cestujúci letia ešte dnes. Do stanice {c} musia prísť načas.']],
  ic: [['InterCity', 'Rýchly spoj do stanice {c}. Cestujúci platia za presnosť.'], ['Dôležité rokovanie', 'V prvom vozni sa pripravujú na rokovanie, ktoré sa začne hneď po príchode do stanice {c}.'], ['Veľtrh', 'Vystavovatelia vezú vzorky a nervózne pozerajú na hodinky. Čaká ich stanica {c}.']],
  nocny: [['Nočný rýchlik', 'Cestujúci spia. Zobuď ich až v stanici {c} a nie rýchlobrzdou.'], ['Vlak snov', 'Lôžka sú plné a sprievodca zhasol svetlá. Do stanice {c} jazdi čo najplynulejšie.'], ['Nočný s autami', 'Cestujúci spia a ich autá idú na poslednom vozni. Ráno chcú byť v stanici {c}.']],
  naklad: [['Nákladný vlak: {co}', 'Počkaj na nakládku a dovez náklad do stanice {c}: {co}.'], ['Súrna objednávka: {co}', 'V stanici {c} zákazník volá každú hodinu. Vezieš {co}.'], ['Prázdny sklad: {co}', 'Sklad v stanici {c} je prázdny. Naložia ti {co}, ostatné je na tebe.'], ['Doplnenie zásob: {co}', 'Zásoby sa míňajú. Zo stanice {z} do stanice {c} vezieš {co}.'], ['Ťažký kúsok: {co}', 'Vlak je dlhý a ťažký, rozjazd aj brzdenie si rozmysli vopred. Cieľ je {c}, náklad {co}.']],
  rusen: [['Presun rušňa', 'V depe v stanici {c} chýba rušeň, priveď im tento.'], ['Rušeň na prehliadku', 'Rušeň má v stanici {c} objednanú prehliadku. Presuň ho tam bez vozňov.'], ['Pomoc kolegom', 'V stanici {c} im rušeň vypovedal službu. Vlak čaká len na teba.']],
  servis: [['Servis trate: {co}', 'Zastav pri každom pracovisku až po stanicu {c}. Práca: {co}.'], ['Hlásenie rušňovodičov: {co}', 'Rušňovodiči hlásia na trati do stanice {c} nerovnosti. Čata je pripravená: {co}.'], ['Práca medzi vlakmi: {co}', 'Dispečer našiel medzeru medzi vlakmi. Stihni prácu cestou do stanice {c}: {co}.']],
};
/** náhodný príbeh k misii; pouz = už použité názvy */
export function pribeh(druh, z, c, co, pouz, rnd = Math.random) { const L = PRIBEHY[druh], V = L.filter((q) => !pouz.has(q[0])), q = (V.length ? V : L)[rnd() * (V.length || L.length) | 0], d = (t) => t.replace('{z}', z).replace('{c}', c).replace('{co}', co || ''); pouz.add(q[0]); return { nazov: d(q[0]), t: d(q[1]) }; }
/** úlohy zo stanice pre daný typ jazdy: rôzne druhy, vzdialenosti a smery; C = ciele() */
export function ponukaMisii(C, typ, mam, el, rnd = Math.random, o2 = {}) {
  /* o2 = { z = názov začiatku, meno(st), supravy = dostupné súpravy typu } */ const pouz = new Set(), nazvy = new Set(), sup = o2.supravy || [], o = []; const daj = (druh, lo, hi, extra) => { if (DRUHY[druh].vyp) return; const v = C.filter((c) => c.d >= lo && c.d <= hi && !pouz.has(c.ciel)); if (!v.length) return; const c = v[rnd() * v.length | 0]; pouz.add(c.ciel); const rus = rusenPre(druh, mam, typeof el === 'function' ? el(c) : el, rnd, c.d); const q = { druh, ...c, voz: jeVozen(rus) ? [] : druh === 'osobak' && pushPull(rus) ? PUSHPULL : DRUHY[druh].voz, rus, ...extra, od: odhad(druh, c.d) }; if (druh === 'rychlik' && sup.length && rnd() < 0.5) { const s = sup.filter((x) => x.voz.length > 5 && !x.voz.includes('WL')); if (s.length) q.voz = s[rnd() * s.length | 0].voz; } if (druh === 'naklad' && !q.nasyp && sup.length && rnd() < 0.5) { const s = sup.filter((x) => x.voz.length); if (s.length) { q.voz = s[rnd() * s.length | 0].voz; q.co = nakladVlaku(q.voz); } } if (o2.meno) q.pr = pribeh(druh, o2.z, o2.meno(c.ciel), q.co, nazvy, rnd); o.push(q); };
  if (typ === 'osobny') { daj('osobak', 6e3, 35e3); daj('osobak', 12e3, 70e3); daj('osobak', 25e3, 110e3); daj('rychlik', 40e3, 180e3); daj('rychlik', 80e3, 320e3); daj('ic', 150e3, 6e5); daj('nocny', 120e3, 6e5); }
  else if (typ === 'nakladny') { if (NAKL_KOLAJE.has(o2.z)) { daj('naklad', 12e3, 160e3, { nasyp: 1, co: SYPANE[rnd() * SYPANE.length | 0] }); const q = o[0]; if (q) { q.voz = NAKLADY.find((x) => x[0] === q.co)[1]; q.od = { eur: Math.round(q.od.eur * 0.115) * 10, xp: Math.round(q.od.xp * 0.115) * 10 }; q.pr = { nazov: 'Nakladacia koľaj: ' + q.co, t: `Prejdi celým vlakom popod zásobník najviac 6 km/h, vozne sa plnia za jazdy. Potom náklad dovez do stanice ${o2.meno ? o2.meno(q.ciel) : 'v cieli'}.` }; } } const n = rnd() * NAKLADY.length | 0; [[8e3, 45e3], [15e3, 90e3], [30e3, 160e3], [60e3, 260e3], [120e3, 5e5]].forEach(([a, b], k) => { const [co, voz] = NAKLADY[(n + k) % NAKLADY.length]; daj('naklad', a, b, { co, voz }); }); daj('rusen', 7e3, 80e3); }
  else { const n = rnd() * 4 | 0; [[5e3, 16e3], [7e3, 24e3], [11e3, 34e3], [16e3, 48e3]].forEach(([a, b], k) => { const [co, i] = SERVIS[(n + k) % 4]; daj('servis', a, b, { co, voz: SUPRAVY_MUV[i].voz }); }); }
  return o;
}
const SYPANE = ['uhlie', 'štrk', 'cukrová repa'];
/** čo vezie nákladná súprava zostavená hráčom */
export function nakladVlaku(voz) { const N = { EAS: 'uhlie', EAM: 'uhlie', FAL: 'uhlie', FAN: 'štrk', ZAS: 'palivo', ZAE: 'palivo', GAG: 'balený tovar', SGS: 'kontajnery', SGM: 'kontajnery', RES: 'rezivo', SNP: 'drevo', LAA: 'nové autá', LAS: 'nové autá', EAN: 'šrot', EAD: 'šrot', ES: 'cukrová repa', TDS: 'obilie', UAC: 'cement', SHI: 'zvitky plechu', ZAC: 'pohonné hmoty', HBI: 'spotrebný tovar', HAB: 'spotrebný tovar', HBB: 'spotrebný tovar', HAD: 'spotrebný tovar', HIR: 'spotrebný tovar', RIL: 'spotrebný tovar', TAE: 'spotrebný tovar', GBQ: 'balený tovar' }, p = {}; for (const w of voz) { const v = zakTyp(w); if (N[v]) p[N[v]] = (p[N[v]] || 0) + 1; } const k = Object.entries(p).sort((a, b) => b[1] - a[1]); return k.length > 2 ? 'zmiešaný tovar' : k.map((q) => q[0]).join(' a '); }
export const nazovMisie = (m) => (m.pr ? m.pr.nazov : DRUHY[m.druh].n + (m.co ? ': ' + m.co : ''));
export function profilHtml(p, meno, e) {
  if (!p) return ''; const k = Math.max(3, Math.min(100, (p.xp - p.od) / Math.max(1, p.do - p.od) * 100)); return `<div class="mt-prof"><b>${e(meno)}</b><span>úroveň ${p.uroven}</span><span>${(p.body || 0).toLocaleString('sk')} b.</span><span>${suma(p.peniaze)}</span><i title="${p.xp} XP z ${p.do}"><u style="width:${k}%"></u></i><small>${p.xp.toLocaleString('sk')} XP, do ďalšej úrovne ${(p.do - p.xp).toLocaleString('sk')} · misie ${p.misie} · ${p.km.toLocaleString('sk')} km${p.havarie ? ' · havárie ' + p.havarie + ' (zavinené ' + (p.zavinene || 0) + ')' : ''}</small>${p.odznaky.length ? `<div class="odz">${p.odznaky.map((q) => `<em>${e(ODZNAKY[q] || q)}</em>`).join('')}</div>` : ''}</div>`;
}
