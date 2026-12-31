// Misie upravené v administrácii (includes/misie-editor.php): zmeny predvolených bočných misií, nové misie a sadzby za km.
import { DRUHY, NAKLADY, SERVIS, odhad, rusenPre, ciel, cielCez } from './misie.js';
import { UDALOSTI } from './udalosti.js';
import { BOCNE } from './bocne.js';
import { jeVozen } from './kategorie.js';
import { povolOpravar, povolTaxikara, povolVojnu, povolFanusikov, povolHandlovu } from './spolocne.js';
import { FAN } from './fanusikovia-ulohy.js';
import { typ } from './moje.js';
import { SUPRAVY_MUV } from './modely/vagony/servisne.js';
import { bezTroleja, jeOkruh, okruh, obratnaStanica } from './mondi.js';
import { nastavPosledne, obmena, poradieVariacii } from './variacie.js';
import { bezOsobnej } from './bez-osobnej.js';

/** poruchy vlaku už nie sú úlohami za odmenu, aj keby ich mala uložená misia */
export const ZRUSENE = new Set(['dym', 'unik']);
export const TYP_DRUHU = { osobak: 'osobny', rychlik: 'osobny', ic: 'osobny', nocny: 'osobny', naklad: 'nakladny', rusen: 'nakladny', servis: 'servis' };
let HLAVNE = [];
/** misie so snehom a mrazom sa ponúkajú len od novembra do marca */
export const ZIMNE = new Set(['hlavina', 'hvyhybky', 'htatlad', 'htatces', 'htatdol', 'hzach4', 'hkrm1', 'htsk4']), jeZima = (t = Date.now()) => [10, 11, 0, 1, 2].includes(new Date(t).getMonth());

/** použije nastavenie z administrácie, volá sa raz pri štarte hry */
export function nastavMisie(cfg) {
  if (!cfg) return; HLAVNE = Array.isArray(cfg.hlavne) ? cfg.hlavne : []; nastavPosledne(cfg.posl); povolOpravar(HLAVNE.some((m) => /^(hmik[456]|hzvo5|hcie5|hcad4|hhut[1-5]|hmen[1-4]|hmon[1-3]|hkrm[1-3]|hspv[1-3]|hsiz[1-3]|hsvi[1-3]|hpil[12]|hcuk[1-3]|hkys[1-3]|hkos[1-3]|hkro[1-3]|hmag[1-3]|htrn[1-3]|hram[1-3]|hkna[1-3]|hzil[1-3]|hnm[vs][1-3]|hbyt[1-3]|hsla[1-3]|hlad[1-4]|hhri[1-3]|htep[1-3]|hpst[23]|hpie[1-4]|hkon[1-3]|hpbs[23]|htau3|hkub[1-4]|hlie[1-3]|hboh[1-3]|hpuc[1-4]|hdnv[1-4]|htur[1-4]|hsuc[23]|htsk[124]|htrf3|hvar4|hvru[1-4]|hvko[12]|hpez3|hkov[1-3]|hskl[1-3]|hrac[1-3]|hdyn4|hnmt3|hleo[1-3])$/.test(m.id))); /* pozvánka vozmajstra hneď po kúpe podielu, bez nového načítania */ povolVojnu(HLAVNE); povolFanusikov(HLAVNE); povolHandlovu(HLAVNE); povolTaxikara(HLAVNE);
  for (const [d, r] of Object.entries(cfg.druhy || {})) if (DRUHY[d]) Object.assign(DRUHY[d], { eur: r.eur, xp: r.xp, vyp: !r.zap });
  for (const [k, b] of Object.entries(cfg.bocne || {})) {
    if (ZRUSENE.has(k)) continue;
    if (!b.zap) { delete UDALOSTI[k]; delete BOCNE[k]; continue; }
    const z = UDALOSTI[k], q = { ...(z || { bocna: 1, vl: 1 }), ...b }; if (b.do === null) delete q.do; if (!b.volba) delete q.volba; if (!b.dalej) delete q.dalej; if (!b.konceB || !b.konceB.length) delete q.konceB; UDALOSTI[k] = q; if (BOCNE[k]) Object.assign(BOCNE[k], { n: b.n, eur: b.eur, xp: b.xp, body: b.body });
  }
  for (const m of HLAVNE) for (const x of [m, ...(m.var || [])]) if (x.bocne) x.bocne = x.bocne.filter((k) => !ZRUSENE.has(k));
}
/** misia s príbehom nesmie uviaznuť v stúpaní: s 9 naloženými vozňami prejde aj 19 ‰ */
const NAJ_VOZNOV = 9;
/** so 60 % ťahu musí vlak do Štrby vyjsť aj so slabším elektrickým rušňom */
const KRATSI = { hvar3: 6 /* toľko vozňov má druhý hráč naplniť, HUB_VOZ v src/varin-ulohy.js */, htau1: 7, htau2: 7, htau3: 6, htau4: 17, hpie4: 3, hkys1: 6, hmen4: 6, htrn1: 6, hkos2: 4 /* vozne pri šrotovisku */, hpbs1: 6, hpbs2: 5, hpbs3: 6, hlie1: 13, hpez1: 5, hboh1: 7 /* prehľadáva sa šesť vozňov s obilím */, hboh3: 3 /* každá cisterna sa pristaví k hadici zvlášť, HADICA v src/hnojiva.js */ };
/** nová ponuka hlavných misií zo servera, keď sa počas hry niečo odomkne (farmy-misia.js) */
export const nastavHlavne = (L) => { if (Array.isArray(L)) nastavMisie({ hlavne: L }); };
/** náklad misií fariem a misií so zlatom, na náhodné nákladné vlaky sa nepoužíva */
const FARMY = [['živé kapry', Array(5).fill('ZAE')], ['staničné hodiny', Array(4).fill('GBQ')], ['debny bez nápisu', Array(3).fill('GBQ')], ['lopaty a chlieb', Array(5).fill('GBQ')], ['prvé nové autá', Array.from({ length: 17 }, (_, i) => (i % 3 ? 'LAA' : 'LAS'))] /* asi 550 m ako prvý vlak v roku 2006 */, ['autá na otvorených vozňoch', Array(6).fill('LAA')] /* celý vlak sa zmestí k rampe pod siete */, ['guľatina', Array(4).fill('SNP')], ['liečivé bahno', Array(4).fill('GBQ')], ['železná socha', ['GBQ', 'SOH', 'GBQ']], ['rezivo', Array(7).fill('SPS')], ['tabuľové sklo', Array(6).fill('HBB')], ['uhlie na Slanec', Array(8).fill('EAS')], ['mostné diely a žeriav', ['UDI', 'UKO', 'SGS', 'UZE']], ['podbíjačka', ['UPO', 'UDI']], ['stožiare na trolej', ['UKO', 'UTR', 'UDI']], ['debny so strojmi', Array(6).fill('GBQ')], ['toaletný papier', Array(8).fill('HBB')], ['výhybky pre rýchlu trať', Array(6).fill('VHB')], ['prací prášok', Array(8).fill('HBB')], ['vrecia s obilím', Array(8).fill('GBQ')], ['seno pod plachtami', Array(7).fill('RIL')], ['jačmeň', Array(9).fill('TDS')], ['dolomit', Array(5).fill('FAC')], ['prázdne vozne na dolomit', Array(5).fill('FAC')], ['námorné kontajnery', Array(8).fill('SGS')], ['prevodovky', Array(8).fill('SGS')], ['rozložené autá', Array(5).fill('SGS')] /* druhá časť vlaku je v src/druha-cast.js */, ['starý výkres', ['GBQ']], ['tlejúce piliny', Array(2).fill('ES')], ['vysielač a náradie', Array(2).fill('GBQ')], ['prázdne vozne na obilie', Array(8).fill('TDS')], ['koks', Array(8).fill('FAL')], ['vyslobodzovací tank a koľajnice', ['VTT', 'RKO', 'RKO', 'RKO']], ['prázdne cisterny na cement', Array(7).fill('UAC')], ['transformátor pre meniareň', ['TRF']] /* celý vlak sa musí zmestiť na slepú koľaj dlhú 55 m */, ['pojazdná meniareň', Array(4).fill('GBQ')], ['železná ruda', Array(7).fill('FAN')], ['vápno a múka', Array(8).fill('UAC')], ['prázdne vozne', ['SHI', 'SHB', 'SHI', 'SHI', 'SHB', 'SHI', 'SHB', 'SHI', 'SHI']], ['ruda v kontajneroch', Array(9).fill('SGS')], ['vakcíny', Array(3).fill('GBQ')], ['vzorky', Array(2).fill('GBQ')], ['dobytok', Array(8).fill('GBQ')], ['zlato', Array(3).fill('GBQ')], ['zlaté mince', Array(3).fill('GBQ')], ['zlatý koncentrát', Array(9).fill('TAE')], ['minerálna voda', Array(4).fill('KOZ')], ['banská lokomotíva', ['BLO', 'GBQ']], ['odliatok ryby', Array(2).fill('GBQ')], ['čerpadlá a náradie', Array(3).fill('GBQ')], ['trámy', Array(5).fill('SPS')], ['okolkované bankovky', Array(4).fill('GBQ')], ['staré mince', Array(8).fill('GBQ')], ['štiepky', Array(9).fill('ES')], ['mostný nosník', ['NOK', 'NOS', 'NOK']], ['sutina', Array(8).fill('FAC')], ['magnezit', Array(9).fill('FAC')], ['slad na vývoz', Array(8).fill('TDS')], ['slad a syry', ['HBB', 'TDS', 'TDS', 'TDS']], ['slad vo vreciach', Array(5).fill('HBB')], ['štrk na cestu', Array(2).fill('FAC')], ['divadelné kulisy', Array(5).fill('GBQ')], ['historické autá', Array(4).fill('LAA')], ['obrábacie stroje', Array(6).fill('HBB')], ['mopedy', Array(6).fill('HBB')], ['medený kotol', ['GBQ', 'KOT', 'GBQ']], ['kameninové nádoby', ['GBQ', 'NAD', 'GBQ']], ['historická električka', ['ELV', 'ELV']], ['dynamo a žiarovky', ['GBQ', 'HBB', 'GBQ']], ['veľký transformátor', ['GBQ', 'TRF', 'GBQ']], ['obrovská tekvica', ['GBQ', 'TEK', 'GBQ']], ['betónové rúry', Array(7).fill('RIS')], ['drevené panely', Array(6).fill('HBB')], ['náradie na trať', Array(3).fill('GBQ')], ['skúšobné vozne s novým podvozkom', ['BMZ', 'BPZ', 'BDZ']], ['opravené lôžkové vozne', ['WLM', 'WLM', 'WLP']], ['električka z Tatier', ['TEJ', 'GBQ']], ['vozeň na opravu', ['HBB']], ['šatňa futbalistov', ['EAS', 'EAS', 'EAS', 'EAS', 'GBQ']], ['práčky', Array(7).fill('HBB')], ['dodávky', Array(4).fill('LAA')], ['zvitky drôtu', Array(8).fill('SHI')], ['sklené guľôčky', Array(8).fill('TDS')], ['káble a transformátor', Array(3).fill('GBQ')], ['klobásy', ['HBB', 'HBB', 'HBB', 'EAS']], ['autá pod plachtou', ['KPL', 'KPL', 'KPL']], ['prvé auto', ['KPE', 'GBQ', 'GBQ']], ['oceľové tyče', Array(6).fill('RES')], ['soľ', Array(7).fill('HBB')], ['obaly', Array(7).fill('HBB')], ['chladené výrobky', Array(7).fill('HBB')], ['klince', Array(7).fill('HBB')], ['plynový motor', ['GBQ', 'PMO', 'GBQ', 'GBQ']], ['zemina na výstavu', ['FAC']], ['jarmočný tovar', Array(4).fill('GBQ')], ['preprava väzňov', ['GBQ', 'B', 'B']] /* prvý je krytý vozeň, preto do vlaku v staniciach nenastupujú cestujúci */, ['spevácky zbor väzňov', ['GBQ', 'B', 'B']], ['vrecia s pieskom', ['EAS', 'EAS', 'B']]];
/** vozidlá, ktoré misia hráčovi požičia, keď ich ešte nemá */
export const POZICANE = new Set(['elektraren', 'drezina', '3202', '4751', 'u37', 't47', '850' /* historický motorový vozeň, misia Z teplárne do mlyna */]);
/** pancierový vlak ide v misii vždy celý, aj požičaný */
const HURBAN = ['HTU', 'HGU', 'HTA', 'HTA', 'HDE', 'HTY']; // súprava „hurban“ v src/modely/vagony/index.js
/** misie Korytničky majú vždy dobový vlak na úzky rozchod: osobný podľa rušňa, s vodou podľa nákladu */
const KORYTNICA = { u37: Array(3).fill('KOB'), t47: Array(3).fill('KBA') };
/** misie dňa, ktoré hráč dnes ešte nesplnil (includes/misie-dna.php) */
export const misieDna = () => HLAVNE.filter((m) => m.dna);
/** misia sa práve splnila: jednorazová a denná zmizne z ponuky */
export const splnena = (id) => { HLAVNE = HLAVNE.filter((m) => m.id !== id || m.opak === 'vzdy'); };

/** hlavné misie z editora pre typ jazdy; o = { typ, st = stanica, stanice, C = ciele(), g, mam = rušne, el(c), uroven, supravy, sedi(q) = berie len vhodné } → { tu: [misie], inde: [{ m, st }] } */
export function hlavneMisie(o, rnd = Math.random) {
  const tu = [], inde = [], idx = (n) => (n ? o.stanice.findIndex((s) => s.name === n) : -1); for (const z0 of HLAVNE) {
    if (ZIMNE.has(z0.id) && !jeZima()) continue;
    if (TYP_DRUHU[z0.druh] !== o.typ && !(z0.rus === 'drezina' && o.typ === 'osobny')) continue; /* misie s drezinou sú v osobných aj nákladných */ if (z0.uroven > o.uroven) { const z = idx(z0.zac), c = idx(z0.ciel); if ((!z0.zac || z >= 0) && (!z0.ciel || c >= 0)) inde.push({ m: z0, st: -1 }); continue; }
    let q = null, kde = -1; for (const i of poradieVariacii(z0, rnd)) { const m = obmena(z0, i), r = zostav(m, o, rnd, idx); if (typeof r === 'number') { if (r >= 0 && kde < 0) kde = r; continue; } if (o.sedi && !o.sedi(r)) continue; q = r; break; }
    if (q) tu.push(q); else if (kde >= 0) inde.push({ m: z0, st: kde });
  }
  return { tu, inde };
}
/** jedna misia podľa id aj s vlakom a trasou z jej vlastnej stanice, null = teraz sa nedá; o ako v hlavneMisie, len mam(st) a C(st) sú funkcie → { q, st } */
export function misiaPodla(id, o, rnd = Math.random) {
  const z0 = HLAVNE.find((m) => m.id === id), idx = (n) => (n ? o.stanice.findIndex((s) => s.name === n) : -1); if (!z0) return null;
  for (const i of poradieVariacii(z0, rnd)) { const m = obmena(z0, i), st = idx(m.zac); if (st < 0) continue; const q = zostav(m, { ...o, st, mam: o.mam(st), C: m.ciel ? [] : o.C(st) }, rnd, idx); if (typeof q === 'object') return { q, st }; }
  return null;
}
/** trasa zo stanice st do stanice i a tou istou cestou späť, vlak v nej zmení smer; null = cesta nevedie */
const tamSpat = (g, st, i) => { const a = i < 0 ? null : ciel(g, st, i), b = a && ciel(g, i, st); return b && { ciel: st, s: a.s, d: a.d + b.d, p: [...a.p, ...b.p.slice(1).map((q) => ({ k: q.k, d: a.d + q.d }))] }; };
/** misia zo stanice o.st s trasou a vlakom; číslo = začína v inej stanici (-1 = nedá sa) */
function zostav(m, o, rnd, idx) {
  const z = idx(m.zac), c = idx(m.ciel); if ((m.zac && z < 0) || (m.ciel && c < 0)) return -1; if (z >= 0 && z !== o.st) return z; const kruh = c === o.st && jeOkruh(m.id); if (c === o.st && !kruh) return -1;
  let k = null; if (kruh) k = obratnaStanica(m.id) ? tamSpat(o.g, c, idx(obratnaStanica(m.id))) : okruh(c, m.id); else if (c >= 0) { const cez = (m.cez || []).map(idx); k = cez.length && !cez.includes(-1) ? cielCez(o.g, o.st, cez, c) : ciel(o.g, o.st, c); } else { const v = o.C.filter((q) => q.d >= m.kmod * 1000 && q.d <= m.kmdo * 1000 && !(q.bez && TYP_DRUHU[m.druh] === 'osobny')); k = v.length ? v[rnd() * v.length | 0] : null; } if (!k) return -1;
  const rus = (m.rus && (o.mam.find((q) => typ(q) === m.rus) || (POZICANE.has(m.rus) && m.rus))) || rusenPre(m.druh, o.mam, m.rus === 'diesel' ? false /* úsek je v príbehu bez prúdu */ : !bezTroleja(m.id) /* v areáli nie je trolej */ && o.el(k), rnd, k.d), sup = m.supr && o.supravy.find((q) => q.id === m.supr), nak = m.druh === 'naklad' && [...NAKLADY, ...FARMY].find((q) => q[0] === m.co), srv = m.druh === 'servis' && SERVIS.find((q) => q[0] === m.co), voz = sup ? sup.voz : m.rus === '3202' && nak ? nak[1].slice(0, KRATSI[m.id] || NAJ_VOZNOV) : m.rus === '3202' && typ(rus) === '3202' ? HURBAN : KORYTNICA[m.rus] && !nak ? KORYTNICA[m.rus] : KORYTNICA[m.rus] ? nak[1] : jeVozen(rus) || (POZICANE.has(m.rus) && !(m.rus === '4751' && nak) /* rýchliková para môže ťahať aj vozne */) ? [] : FAN[m.id] ? FAN[m.id].voz /* pevná súprava fanúšikov */ : nak ? [...nak[1].slice(0, KRATSI[m.id] || NAJ_VOZNOV), ...(m.id === 'hkna6' ? ['R' + rus] /* postrk na konci vlaku */ : [])] : srv ? SUPRAVY_MUV[srv[1]].voz : DRUHY[m.druh].voz, od = odhad(m.sadz || m.druh, k.d);
  return { druh: m.druh, ...k, voz, rus, co: m.co || (m.druh === 'naklad' ? 'uhlie' : ''), od: { eur: m.eur || od.eur, xp: m.xp || od.xp }, vl: m };
}
