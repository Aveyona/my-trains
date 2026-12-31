// Návod počas misie: jeden pokyn, ktorý má rušňovodič splniť práve teraz, a prečo. Zmení sa sám, len čo je splnený. Platí v každej obtiažnosti, za hráča nič nerobí.
// Nakládku a vykládku vedie navod-nakladky.js, spúšťanie rušňa a skúšku brzdy ich vlastné okná; vtedy tento návod mlčí.
import { rozbehni, slova } from './navod-nakladky.js';
import { pokynPosunu, pripoj } from './navod-posun.js';
import { CEZ, PJ, STOJKY } from './trat-ulohy.js';
import { brzdna } from './brzdna.js';
import { SETRI } from './radio-misie.js';
import { dovod } from './zastav-uloha.js';
export { brzdna };
const PRED_CIM = { strom: 'pred spadnutým stromom', lavina: 'pred lavínou', kamene: 'pred kameňmi', uzovka: 'pred opravou troleja', clovek: 'pred človekom na koľaji', utek: 'pred ujdeným rušňom', medved: 'pred medveďom' }; // úlohy na trati, pred ktorými sa zastavuje

const dl = (d) => (d >= 950 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(10, Math.round(d / 10) * 10) + ' m');
const minuty = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
/** vlak alebo vrak vpredu, p = ai.pred, v = rýchlosť v m/s: 'stoj' = hneď brzdiť, 'cakaj' = stáť, 'pomaly' = priblížiť sa krokom, 'drz' = nejsť rýchlejšie ako on, '' = nič. Podľa toho istého hlási aj výpravca (main.js, dozor).
 * Vlak, ktorý ide tým istým smerom a je ďaleko, stačí dobiehať pomaly ('drz'), stáť treba až pri malej vzdialenosti. za = už ideš za ním, pokyn preto platí až do 1 250 m a nestrieda sa na hranici 700 m */
export function vpredu(p, v, za, pr) {
  if (!p) return ''; const st = p.v <= 0.3, proti = p.oproti && !st, ide = !st && !p.oproti && !p.vrak;
  if (p.d >= Math.max(700, v * v * 1.25 + 250)) return za && ide && v > 0.05 && p.d < 1250 ? 'drz' : '';
  if (v <= 0.05) return p.d < 150 || proti ? 'cakaj' : st ? 'pomaly' : ''; if (ide && (v <= p.v + 1 || p.d > (v - p.v) ** 2 / 0.5 + v * 7 + 100)) return 'drz';
  return !proti && v < 6.2 && p.d > (v * v) / 0.5 + (pr ? 20 : v * 7 + 60) ? 'pomaly' : 'stoj';
}
/** vpredu() s pamäťou, aby sa pokyny pri dobiehaní k stojacemu vlaku nestriedali: raz začaté Zastav do 250 m od neho platí až do zastavenia. Keď hráč zastavuje v stanici ešte pred ním (S.prZ), vedie ho zastavenie v stanici a stačí menší odstup */
export function predo(S, p, v) {
  const pr = !!p && S.prZ === p.cislo && !p.vrak && p.v <= 0.3; let r = vpredu(p, v, p && S.zaVl === p.cislo, pr);
  if (!p || pr || v <= 0.05 || p.v > 0.3 || p.d > 300 || S.dorazZa !== p.cislo) S.dorazZa = null; else if (r === 'pomaly') r = 'stoj';
  if (r === 'stoj' && !pr && p.v <= 0.3 && p.d < 250) S.dorazZa = p.cislo; return r;
}
const PRIBLIZ = 20; // km/h k stojacemu vlaku
/** rýchlosť za idúcim vlakom po 5 km/h, aby sa číslo nemenilo stále: ďaleko podľa neho, najmenej 20, blízko (od 300 m, kým odstup nenarastie na 600 m) o niečo menej */
const zaNim = (p, S) => { const k = p.v * 3.6 / 5; S.zaBl = p.d < (S.zaBl ? 600 : 300); return !S.zaBl ? Math.max(PRIBLIZ, Math.round(k) * 5) : Math.max(5, Math.floor(k) * 5); };
const ktoVpredu = (p) => (p.vrak ? `Na trati pred tebou je havária, ostáva ${dl(p.d)}.` : p.oproti ? `Po tej istej koľaji je oproti tebe ${p.cislo}, ostáva ${dl(p.d)}.` : `Pred tebou ${p.v <= 0.3 ? 'stojí' : 'ide pomalšie'} ${p.cislo}, ostáva ${dl(p.d)}.`);
/** vlak sa pomaly kotúľa proti zvolenému smeru (rozjazd do kopca). Hra sa vtedy pozerá dozadu, takže „oproti“ hlási aj vlak, ktorý ide za hráčom rovnakým smerom */
export const kotula = (S) => Math.abs(S.v) > 0.05 && Math.sign(S.v) !== Math.sign(S.rev);
/** hra má práve prečítanú trať ZA vlakom (S.hlad z info() v main.js, číta sa 8× za sekundu, po zastavení preto ešte chvíľu platí starý smer): vlak v ai.pred je vtedy za hráčom */
export const dozadu = (S) => (S.hlad ? S.hlad !== (S.rev < 0 ? -1 : 1) : kotula(S));
/** kotúľanie späť pri rozjazde: do 2 m/s stačí pridať ťah, aj keď je za hráčom tesne vlak (do 4,2 m/s je to len ťuknutie nárazníkov). Raz začaté zastavovanie platí až do zastavenia */
const rychloSpat = (S, sm) => { const v = Math.abs(S.v); return (S.spatZ = v > 0.05 && Math.sign(S.v) !== sm && (v >= 2 || (!!S.spatZ && v > 0.3))); };
/** protiidúci vlak na tej istej koľaji: kým neprejde, platí jeden pokyn stáť zabrzdený, aj keď sa vlak v stúpaní trochu pohne. Keď protiidúci 90 s stojí ďaleko, dá sa k nemu priblížiť. Kým sa vlak hýbe, treba brzdiť viac, nie stáť. Pri kotúľaní späť protiidúceho nevidno, pokyn preto platí najviac 60 s. Vráti pokyn alebo null */
function proti(S, p, dotyk) {
  const v = Math.abs(S.v), now = Date.now(), { K, brzdi } = slova(dotyk), kot = kotula(S), zad = dozadu(S); let m = S.proti || null;
  if (zad) { if (m && now - (m.v || m.t) > 60000) m = S.proti = null; } else { const ten = m && p && m.c === p.cislo; m = p && p.oproti && !p.vrak && p.d < (ten ? 1250 : 700) && (p.v > 0.3 || (p.d < 150 && S.prZ !== p.cislo) || (ten && now - m.t < 90000)) ? { c: p.cislo, t: p.v > 0.3 || !ten ? now : m.t, v: now, p: ktoVpredu(p) } : null; S.proti = m; }
  if (!m || (v >= 0.6 && !kot) || S.emerg) return null;
  if (v > 0.05 && S.brake > 0.5) return kot ? { t: `Zatiahni brzdu viac${K(' (S)', ' pákou Brzda')}, kým vlak nezastaví.`, p: `Vlak sa kotúľa späť, taká brzda ho v kopci neudrží. ${m.p}`, zle: 1 } : { t: `Zastav: ${brzdi}.`, p: m.p, zle: 1 };
  return { t: S.brake > 0.5 ? 'Stoj zabrzdený a počkaj.' : `Zatiahni brzdu${K(' (S)', ' pákou Brzda')}, stoj a počkaj.`, p: `${m.p} Keď sa cesta dlho neuvoľní, prestav výhybky na mape alebo cúvni.` };
}
/** čo nepočká: platí pred poruchou, zverou aj úlohou; h = stav hry pre návod */
export function nutne(S, h, dotyk) {
  const v = Math.abs(S.v), { brzdi, K } = slova(dotyk), e = S.ev; if (v <= 0.05) return null;
  if (e && e.stoj) return { t: `Zastav: ${brzdi}.`, p: e.stoj === 2 ? 'Prešiel si povolenú dĺžku cúvania.' : 'Prešiel si návestidlo Stoj.', zle: 1 };
  const o = proti(S, h.pred, dotyk); if (o) return o;
  if (predo(S, h.pred, v) === 'stoj' && !(kotula(S) && !h.pred.vrak && !rychloSpat(S, Math.sign(S.rev)))) return { t: `Zastav: ${brzdi}.`, p: ktoVpredu(h.pred), zle: 1 };
  if (S.bdel) return { t: 'Potvrď bdelosť, inak vlak zabrzdí rýchlobrzdou.', p: K('Kláves je napísaný na tlačidle Potvrď bdelosť, stačí aj iný úkon na rušni.', 'Ťukni na svietiace tlačidlo so zvončekom, stačí aj iný úkon na rušni.'), zle: 1 };
  if (h.vyk) return { t: `Spomaľ na ${h.vyk.v} km/h: ${brzdi}.`, p: h.vyk.tu ? 'Vlak sa v zákrute nakláňa, pri tejto rýchlosti sa môže vykoľajiť.' : 'Pred tebou je ostrá zákruta, rýchlejšie by sa vlak vykoľajil.', zle: 1 };
  const n = h.nav, sk = h.por || h.zver || (h.farma && h.farma.t) || (h.ud && h.ud.sc && /^kahan/.test(h.ud.sc.k)); if (sk && n && n.stav === 'stoj' && n.d - 25 < brzdna(v, 0, 1, h.brz)) return { t: `Uber ťah a brzdi${K(' (S)', ' pákou Brzda')}. Zastavíš pred červenou o ${dl(n.d)}.`, zle: 1 };
  return null;
}
/** q = { S, pred = vlak vpredu, lim, nl: {v,d}, nakl, brz: { a, t } = brzdenie tohto vlaku, vmax = najvyššia rýchlosť rušňa, keď je nižšia ako rýchlosť trate, dotyk, kde: 'stanica'|'trat'|'ciel', cakaj: { od, preco }, ciel: { n, d, typ }, cez, nav: { stav, d, pre }, obrat, spat, von, stoj, text }; vráti { t, p, zle } */
export function pokyn(q) {
  const { S } = q, v = Math.abs(S.v), kmh = v * 3.6, { K, brzdi } = slova(q.dotyk), stoji = v < 0.05, c = q.ciel, kam = c ? ` ${c.typ === 'st' ? 'do stanice ' : 'k miestu: '}${c.n}` : '';
  if (q.kde === 'ciel') return { t: 'Si v cieli, stoj. Misia sa dokončuje.', p: q.dalej };
  if (q.stoj) return stoji ? { t: `Stoj a počkaj. ${q.stoj}` } : { t: `Zastav: ${brzdi}. ${q.stoj}`, zle: 1 };
  if (q.cakaj && stoji) return { t: q.cakaj.ms > 0 ? `Stoj v stanici, odchod o ${minuty(q.cakaj.ms)} min.` : 'Stoj a čakaj na povolenie odchodu.', p: q.cakaj.preco };
  if (q.von && stoji) return { t: `Môžeš ísť. Vráť sa do rušňa${K(q.von === 'vlak' ? ' (K)' : ' (E pri rušni)', q.von === 'vlak' ? ' tlačidlom Do vlaku' : ' tlačidlom Vystúpiť')}.` };
  if (q.zastav) return { t: `Zastav ${q.zastav.kam}: ${brzdi}.`, p: q.zastav.preco, zle: 1 };
  if (q.obrat) return stoji ? { t: `Vlak tu mení smer. Vstaň${K(' (L)', ' tlačidlom Vstať')}, prejdi na druhé stanovište a sadni si.`, p: `Ďalej ide${kam} opačným smerom.` } : { t: `Zastav: ${brzdi}.`, p: `Týmto smerom sa${kam} nedostaneš.`, zle: 1 };
  const pr = !!(c && c.presne && q.pred && c.d < q.pred.d - 20); /* zastavuje sa ešte pred tým vlakom */ if (!dozadu(S)) S.prZ = pr ? q.pred.cislo : null;
  const op = Math.sign(S.rev) === (q.spat ? -1 : 1) ? proti(S, q.pred, q.dotyk) : null; if (op) return op;
  // tesne pri tabuli drží jeden pokyn až do zastavenia, inak by hráč vo svahu brzdu povolil a vlak by sa kotúľal späť
  if (!stoji && !q.spat && c && c.presne && c.typ === 'st' && c.d < (kmh < 4 ? 40 : 15) && kmh < 8 && S.brake > 0.5) return { t: `Zastav tu v stanici ${c.n}: ${brzdi}.`, p: c.p };
  const sm = q.spat ? -1 : 1; rychloSpat(S, sm); const bez = S.bezN === 1 || S.bezN === 2; /* bez prúdu */ if (!bez && !stoji && Math.sign(S.v) !== sm && !S.spatZ && Math.sign(S.rev) === sm && !S.emerg) return S.brake > 0.5 && S.power < 4 ? { t: `Vlak sa kotúľa späť. Povoľ brzdu a hneď pridaj ťah${K(' (W)', '')}.`, p: `V kopci sa vlak pred rozjazdom trochu pohne späť. Nezastavuj, ${K('drž (W)', 'pridávaj ťah')}, kým sa nepohne dopredu.`, zle: 1 } : { t: `Vlak sa kotúľa späť, pridaj viac ťahu${K(' (W)', ' pákou Ťah')}.`, p: 'V stúpaní sa pohne správnym smerom, až keď je ťah dosť silný.', zle: 1 };
  if (!stoji && Math.sign(S.v) !== sm) return { t: `Ideš opačným smerom, zastav: ${brzdi}.`, p: S.brake > 0.5 ? 'Keď vlak stále zrýchľuje, zatiahni brzdu viac.' : '', zle: 1 };
  // červená: prečo svieti a kedy pred ňou zastaviť
  const n = q.nav, preco = n && n.stav === 'stoj' ? (n.pre ? `Cestu má vlak ${n.pre}, po ňom príde zelená.` : 'Trať pred tebou je obsadená, zelená príde, keď sa uvoľní.') : '';
  if (preco && stoji && n.d < 250) return { t: 'Stoj, na návestidle je červená. Čakaj na zelenú.', p: preco };
  const vp = (!stoji || Math.sign(S.rev) === sm) && !(stoji && dozadu(S)) ? predo(S, q.pred, v) : '', trat = q.lim;
  S.zaVl = vp === 'drz' || (vp === 'stoj' && S.zaVl === q.pred.cislo) ? q.pred.cislo : null;
  if (vp === 'stoj') return { t: `Zastav: ${brzdi}.`, p: ktoVpredu(q.pred), zle: 1 };
  if (vp === 'cakaj' && !pr) return { t: `Stoj a počkaj. ${ktoVpredu(q.pred)}`, p: q.pred.vrak ? 'Trať treba najprv odpratať.' : 'Keď sa nepohne, prestav výhybky na mape alebo cúvni.' };
  if (vp === 'drz' || vp === 'pomaly' || vp === 'cakaj') { const l = vp === 'drz' ? zaNim(q.pred, S) : PRIBLIZ; if (l < q.lim) { q.lim = l; q.vmax = 0; q.dalej = ktoVpredu(q.pred); q.zaVlakom = vp; if (q.nl && q.nl.v >= l) q.nl = null; } }
  const M = []; if (preco) M.push({ d: n.d - 25, t: `pred červenou o ${dl(n.d)}`, p: preco }); if (c && c.d !== undefined && c.presne) M.push({ d: c.d, t: c.typ === 'st' ? `v stanici ${c.n}, ostáva ${dl(c.d)}` : `${c.n}, ostáva ${dl(c.d)}`, p: c.p }); M.sort((a, b) => a.d - b.d); const m = M[0];
  const drz = S.brake > 0.5 ? 1.7 : 1, naj = q.nl && q.nl.v < q.lim && q.nl.d < 700 ? q.nl.v : q.lim; /* kto už brzdí, dostáva ten istý pokyn až do konca */
  if (m && v > 0.4 && m.d < brzdna(v, 0, q.nakl, q.brz) * drz) return { t: m.d < 40 && kmh < 25 ? `Zastav tu ${m.t.replace(/, ostáva.*| o \d.*/, '')}: ${brzdi}.` : `Uber ťah a brzdi${K(' (S)', ' pákou Brzda')}. Zastavíš ${m.t}.`, p: m.p, ...(kmh > q.lim + 3 ? { zle: 1 } : {}) };
  if (q.vmax && q.lim === q.vmax && kmh > q.lim + (S.brake > 0.5 ? 0 : 3) /* kto už brzdí, nech spomalí až na hranicu, pokyny sa potom nestriedajú */) return { t: `Spomaľ na ${q.lim} km/h: ${brzdi}.`, p: 'Tento rušeň nesmie ísť rýchlejšie, hoci trať by to dovolila.' }; /* len rada, trest je iba za rýchlosť trate */
  if (q.zaVlakom === 'drz' && kmh > q.lim + (S.brake > 0.5 ? 0 : 3) && kmh <= trat + 3) return { t: `Spomaľ na ${q.lim} km/h, pred tebou ide pomalší vlak.`, p: `${brzdi[0].toUpperCase()}${brzdi.slice(1)}. ${q.dalej}` };
  if (kmh > q.lim + 3) return { t: `Spomaľ na ${q.lim} km/h: ${brzdi}.`, ...(q.zaVlakom ? { p: q.dalej } : {}), zle: 1 };
  if (q.nl && q.nl.v < q.lim && kmh > q.nl.v + 2 && q.nl.d < brzdna(v, q.nl.v / 3.6, q.nakl, q.brz) * drz) return { t: `Spomaľ na ${q.nl.v} km/h${K(' (S)', ' pákou Brzda')}, platí to o ${dl(q.nl.d)}.` };
  if (bez && v > 0.3) return { t: 'Chýba prúd, vlak ide len zotrvačnosťou.', p: S.bezN === 2 ? 'Trolej má iné napätie, ako potrebuje tvoj rušeň. Keď vlak zastaví, hra ponúkne jazdu aj bez prúdu.' : 'Koľaj je bez troleja. Keď pod trolej nedôjdeš a vlak zastaví, hra ponúkne jazdu aj bez prúdu.' };
  if (q.tah) return { t: `Uber ťah na ${q.tah}. stupeň alebo nižšie${K(' (S)', ' pákou Ťah')}.`, p: S.power > q.tah ? 'Meniareň by sa pri väčšom odbere vypla.' : 'Ak je zapnutý tempomat, vypni ho, ťah si pridáva sám.', zle: 1 };
  if (q.smyk && S.power) return { t: `Kolesá sa šmýkajú, uber ťah${K(' (S)', ' pákou Ťah')}.`, p: 'Keď sa kolesá chytia, pridávaj ťah po troche. Šmýkajúci sa rušeň ťahá len napoly.', zle: 1 };
  const kd = c ? `${kam}${c.d === undefined ? '' : ', ostáva ' + (c.presne ? '' : 'asi ') + dl(c.d)}` : '', r = rozbehni(S, sm, q.dotyk, `Smer${kd}.`); if (r) return r;
  if (q.cez) return { t: `Stanicou ${q.cez} prejdi bez zastavenia, najviac ${naj} km/h.`, p: kd ? `Ideš${kd}.` : '' };
  if (n && n.stav === 'vystraha' && n.d < 900 && kmh > 40) return { t: 'Výstraha: za ňou bude červená. Uber ťah a priprav sa brzdiť.', p: kd ? `Ideš${kd}.` : '' };
  if (S.emerg) return { t: 'Vlak brzdí rýchlobrzdou, počkaj, kým zastaví.', p: `Potom ju povoľ${K(' (X)', ' jej tlačidlom')} a pokračuj.` };
  return { t: `Choď${kd || ' ďalej'}. Najviac ${naj} km/h.`, p: q.zaVlakom ? q.dalej : S.brake > 0.5 ? `Brzda je zatiahnutá. Keď ešte nemáš zastaviť, stiahni ju dole${K(' (W)', '')}.` : !q.setri && !S.power && kmh < naj * 0.6 && !(m && m.d < 1200) ? `Ideš pomaly, môžeš pridať ťah${K(' (W)', '')}.` : q.dalej || '' };
}

/** čo príde potom: ďalší vlak zmeny alebo ďalšia úloha misie; ukáže sa, keď nie je nič súrnejšie */
function dalej(o, c, u) {
  const z = o.cfg && o.cfg.zmena, n = z && c.gvd ? z.hot.length + 1 : 0; if (n) return n < z.n ? `Zmena, vlak ${n} z ${z.n}. V cieli ho odovzdáš a dostaneš ďalší.` : `Zmena, posledný vlak z ${z.n}. V cieli zmenu dokončíš.`;
  const L = !u && !c.hotovo && c.misia && c.misia.kroky ? c.misia.kroky.L : null, i = L ? L.findIndex((q) => !q.s) : -1; return i < 0 ? '' : `Úloha ${i + 1} z ${L.length} príde počas jazdy, ozve sa vysielačka.`;
}

/** návod radí nižšiu z rýchlosti trate a najvyššej rýchlosti rušňa; vmax sa vráti len vtedy, keď rozhoduje rušeň */
export const hranica = (trat, vmax) => (vmax && vmax < trat ? { lim: vmax, vmax } : { lim: trat, vmax: 0 });
/** koľko metrov po koľaji ostáva k miestu v areáli; null = cesta k nemu ešte nevedie alebo je už za vlakom */
const poKolaji = (P, s, net, c) => { const z = P && P[0] && net.at(P[0].e, P[0].from, {}), k = z ? Math.hypot(z.x - c.x, z.z - c.z) : 0, o = k > 20 ? k : 0; /* pri tlačení je rušeň vzadu a na mieste má stáť on */ for (const p of P || []) for (const a of s.on || []) if (a.e === p.e && (a.s - p.from) * p.sign >= (p === P[0] ? -o : 0)) return p.d0 + (a.s - p.from) * p.sign + o; return null; };
/** pozbiera stav misie; o = Online; vráti pokyn alebo null, keď vedie iné okno */
export function navodMisie(o, dotyk) {
  const c = o.cp, { S, I, vlak } = o.h, h = o.h.navod && o.h.navod(); const prek = c && h && !c.zav && h.prek ? h.prek(dotyk) : null; if (c && h && !c.zav && (h.por || prek || (!h.ine && !o.praca.vedie(c)))) { const z = nutne(S, h, dotyk); if (z) return z; } if (c && h && h.por && !c.zav) return { t: h.por.t + '.', p: `${h.por.n}. Poruchu treba vyriešiť, nedá sa preskočiť.`, zle: 1 }; if (prek) return prek; if (!c || !h || c.zav || h.ine || o.praca.vedie(c)) return null; const fa = h.farma; if (fa && fa.t) return fa; if (h.zver && S.v > 0.5) return h.zver === 1 ? { t: `Zver na trati, zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')}.`, p: 'Húkanie ju odplaší. Keď nejde preč, brzdi.', zle: 1 } : { t: 'Zver uteká z trate, buď pripravený brzdiť.', zle: 1 }; const now = Date.now(), p = c.body[c.i - 1]; if (h.zver && !(p && S.stopped === p.st)) return h.zver === 1 ? { t: `Stoj a zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')}, na trati je zver.`, p: 'Húkanie ju odplaší, potom môžeš ísť.' } : { t: 'Stoj a počkaj, zver uteká z trate.' }; const q = { S, pred: h.pred, ...hranica(I.lim, h.vmax), nl: I.nl, nakl: !c.ludia && vlak.voz.length > 3, brz: h.brz, dotyk, von: h.von, smyk: h.smyk, nav: h.nav, dalej: dalej(o, c, h.ud) }, u = h.ud;
  if (h.odp && !h.von) { const m = h.odp.m; return m === undefined ? { t: 'Vráť sa k odpojeným vozňom.', p: 'Bez celej súpravy sa zastávka ani cieľ nepočíta. Na koľaj, kde stoja, prestav výhybky na mape.' } : m <= 6 && Math.abs(S.v) < 0.05 ? pripoj(dotyk) : pokynPosunu({ S, sg: h.odp.sg, d: Math.max(0, m), kam: 'k vozňom', vozne: 1, dotyk, potom: 'Bez celej súpravy sa zastávka ani cieľ nepočíta.' }); }
  if (u && u.faza === 'stoji') { q.stoj = u.pyta ? 'Odpovedz na otázku v okne úlohy.' : (u.q.stoji || u.q.u); return pokyn(q); } if (c.hotovo) { q.kde = 'ciel'; return pokyn(q); } if (h.odchod) { q.stoj = 'Posunovač odchádza s rušňom pred tebou, nechaj mu náskok.'; return pokyn(q); }
  const sh = h.stret; /* oproti je iný hráč: kto čaká a kto ustúpi (src/stretnutie-hracov.js) */ if (sh && sh.stoj && !(p && !p.povol && S.stopped === p.st && now < p.od)) { q.stoj = sh.stoj; return pokyn(q); } if (sh && sh.spat) { Object.assign(q, { spat: 1, obrat: 0, dalej: sh.p, ciel: { typ: sh.st ? 'st' : '', n: sh.n, d: sh.d, presne: 1, p: sh.p } }); const r = pokyn(q); return r && r.t ? { ...r, t: r.t.replace(/^Choď/, 'Cúvaj'), p: r.p && r.p !== sh.p && !/^Smer /.test(r.p) ? r.p + ' ' + sh.p : sh.p } : r; }
  const vSt = !!(p && S.stopped === p.st), k = c.body.findIndex((b, i) => i >= c.i && (b.zast !== false || i === c.body.length - 1)), b = c.body[k]; const rovno = b ? Math.hypot(o.st[b.st].x - o.h.center.x, o.st[b.st].z - o.h.center.z) : 0; q.obrat = (o.cestaZle || 0) > (vSt && p.uvrat ? 0 : 3) && !c.preslo && rovno > (vSt && p.uvrat ? 150 : 600) /* na mieste, kde sa podľa rozpisu mení smer, môže byť ďalšie blízko */ && !(I.st && b && I.st.i === b.st); const vz = b ? (o.h.center.x - o.st[b.st].x) * Math.sin(S.yaw) + (o.h.center.z - o.st[b.st].z) * Math.cos(S.yaw) : 0; /* > 0 = stanica je pred čelom, < 0 = za vlakom */ if (!c.preslo) c.spat = undefined; else if (c.spat === undefined || rovno > 250) c.spat = vz < 0; q.spat = !!c.spat;
  if (vSt && !p.povol) { let preco = ''; if (now < p.od) preco = c.ludia ? 'Nastupujú cestujúci.' : 'Do odchodu podľa poriadku.'; else if (o.h.partak.drzi()) preco = 'Sprievodca ešte čaká na cestujúcich.'; else if (p.cak) preco = p.cak === 'havária na trati' ? 'Na trati je nehoda.' : `Cestu má vlak ${p.cak}.`; else if (!o.h.spol.smie(p.st, now)) preco = 'Čaká sa na spoluhráča.'; else preco = 'Výpravca pripravuje cestu, na návestidle je zatiaľ červená.'; q.cakaj = { ms: p.od - now, preco }; }
  if (b) { const s = o.st[b.st], pr = q.spat ? null : I.st && I.st.i === b.st ? I.st.d : s.areal ? poKolaji(I.path, s, o.h.net, o.h.center) : null, mz = !q.spat && I.mz && I.mz.st === b.st ? I.mz.d : null /* rovnaké miesto ako tabuľa pri trati */, za = mz !== null && mz < -15, kn = mz !== null ? (za ? null : mz) : !q.spat && c.ludia && I.kn && I.kn.st === b.st ? I.kn.d - 5 : null; q.ciel = { typ: s.areal ? '' : 'st', n: s.areal ? s.areal.pri : o.meno(b.st), d: Math.max(0, kn ?? pr ?? Math.hypot(s.x - o.h.center.x, s.z - o.h.center.z)), presne: kn !== null || pr !== null };
    if (c.preslo && rovno < 1500) Object.assign(q.ciel, { d: Math.max(0, rovno - 10), presne: 1 }); // návrat do prejdenej stanice: treba povedať aj to, kedy zastaviť
    else if (!c.preslo && k === c.i && kn === null && (za || (pr === null && vz < 0 && rovno > 40)) && rovno < (k === c.body.length - 1 ? 1250 : 400) && o.minS === b.st && o.minD < 400 && !o.praca.miestoPrace(c)) { q.obrat = 0; if (s.areal && S.v < 0.05 && rovno > s.areal.r) { q.spat = 1; q.ciel = { typ: '', n: s.areal.pri, d: Math.max(0, rovno - 10), presne: 1, p: 'Miesto je za tebou. Zastav až pri ňom.' }; } /* pri areáli sa počíta len zastavenie na mieste */ else if (S.v > 0.05) q.zastav = { kam: 'hneď', preco: `${s.areal ? 'Miesto vykládky' : 'Stanica ' + o.meno(b.st)} je už za tebou, zastavenie sa ešte počíta.` }; } }
  if (I.st && !q.spat && I.st.d < 900 && I.st.d > 0 && (!b || I.st.i !== b.st) && !(u && u.faza === 'cesta' && u.st === I.st.i) && !vSt) q.cez = o.meno(I.st.i);
  if (sh && !q.cakaj && (!q.ciel || !q.ciel.presne || sh.d < q.ciel.d + 30)) q.ciel = { typ: sh.st ? 'st' : '', n: sh.n, d: sh.d, presne: 1, p: sh.p };
  const w = o.praca.miestoPrace(c); if (w) { if (w.stoj) q.stoj = w.stoj; else if (w.vmax) q.lim = Math.min(q.lim, w.vmax); else if (w.spat) { q.spat = 1; q.obrat = 0; q.ciel = { n: w.n, d: w.d, presne: 1, p: w.p }; } else if (!q.ciel || !q.ciel.presne || w.d < q.ciel.d) q.ciel = { n: w.n, d: w.d, presne: 1, p: w.p }; }
  if (u && u.faza === 'cesta') { if (u.sc) { const s = u.sc; if ((s.k === 'clovek' || s.k === 'medved') && u.d > 0 && u.d < 400 && !s.huk) return { t: `Zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')} a brzdi.`, p: s.k === 'medved' ? 'Medveď si vlak nevšíma. Zastav aspoň 40 m pred ním.' : 'Človek na koľaji o vlaku nevie. Zastav aspoň 40 m pred ním.', zle: 1 }; if (/^(mostdiel|stoz)/.test(s.k)) { if (s.stoji) q.stoj = s.txt; else if (u.d < -6) return { t: `Prešiel si značku. Zastav a cúvni ${Math.round(-u.d)} m${slova(dotyk).K(' (R)', '')}.`, p: 'Pri značke musí stáť predok vlaku.', zle: 1 }; else { const w = s.k[0] === 'm' ? (u.d < 330 ? 10 : 30) : u.d < 300 ? 25 : u.d < 700 ? 40 : 999; q.lim = Math.min(q.lim, w); if (q.nl && q.nl.v >= q.lim) q.nl = null; q.ciel = { n: s.k[0] === 'm' ? 'pri značke pred mostom' : 'pri zlomenom stožiari', d: Math.max(0, u.d), presne: 1, p: s.txt }; } } else if (s.k === 'podbitie') { if (u.d < 60) { q.lim = Math.min(q.lim, 10); if (q.nl && q.nl.v >= q.lim) q.nl = null; } else if (!q.nl || q.nl.v > 10) q.nl = { v: 10, d: u.d - 40 }; q.dalej = s.txt; } else if (/^pramen/.test(s.k)) { if (s.stoji) q.stoj = s.txt; else { if (u.d < 1100) { q.lim = Math.min(q.lim, 30); if (q.nl && q.nl.v >= q.lim) q.nl = null; } q.ciel = { n: 'pri vode v tuneli', d: Math.max(0, u.d - 10), presne: 1, p: s.txt }; } } else if (/^kahan/.test(s.k) && u.d > -40 && u.d < 350 && !s.ok) return { t: `Zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')}.`, p: 'Baníci s lampami čakajú pri trati.' }; else if (PRED_CIM[s.k] && u.d > 0 && s.pod !== undefined) q.stoj = s.txt; else if (PRED_CIM[s.k] && u.d > 0) { if (!q.ciel || !q.ciel.presne || u.d < q.ciel.d) q.ciel = { n: PRED_CIM[s.k], d: Math.max(0, u.d - (STOJKY.includes(s.k) ? 80 : s.k === 'utek' ? 30 : 110)), presne: 1, p: s.txt }; } else if (s.k === 'priecestie' && u.d < 1500 && !q.cakaj) { if (s.faza === 'cesta' && u.d > 0) { if (!q.ciel || !q.ciel.presne || u.d < q.ciel.d) q.ciel = { n: 'pred priecestím', d: Math.max(0, u.d - 60), presne: 1, p: `Závory nejdú, ${s.kto || 'pracovník'} najprv zastaví autá.` }; } else if (s.faza === 'auta') q.stoj = `${s.kto || 'Pracovník'} na priecestí zastavuje autá.`; else if (s.faza === 'volno') { if (!s.huk) return { t: `Zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')}.`, p: `${s.kto || 'Pracovník'} ti dal znamenie. Potom choď cez priecestie najviac ${CEZ} km/h.` }; if (u.d < 150) { q.lim = Math.min(q.lim, CEZ); q.dalej = 'Prechádzaš cez priecestie bez závor.'; } } } else if (s.k === 'vyluka' && u.d < 1500) { if (u.d <= 0) q.lim = Math.min(q.lim, PJ); q.dalej = s.txt; } else if (s.k === 'meranie') { if (u.d < 700) { q.lim = Math.min(q.lim, 10); if (q.nl && q.nl.v >= q.lim) q.nl = null; q.dalej = s.txt; } } else if (s.k === 'setrit') { if (s.vela) q.tah = SETRI.tah; q.dalej = s.txt; q.setri = 1; } else if (s.txt && u.d < 1500 && !q.cakaj) return { t: s.txt }; } else if (u.st >= 0 && u.spat) { q.spat = 1; q.obrat = 0; delete q.cez; q.ciel = { typ: 'st', n: o.meno(u.st), d: Math.max(0, u.d - 10), presne: 1, p: `${u.n}: ${dovod(u.q.u)}` }; } else if (u.st >= 0) {
      const s = o.st[u.st], pr = I.st && I.st.i === u.st ? I.st.d : null, mz = I.mz && I.mz.st === u.st ? I.mz.d : null, ru = Math.hypot(s.x - o.h.center.x, s.z - o.h.center.z), vzu = (o.h.center.x - s.x) * Math.sin(S.yaw) + (o.h.center.z - s.z) * Math.cos(S.yaw), za = mz !== null ? mz < -15 : pr === null && vzu < 0 && ru > 40 && ru < 500, d = za ? ru : Math.max(0, mz ?? pr ?? u.d), uz = q.ciel && q.ciel.presne && (w || (b && b.st !== u.st)) && q.ciel.d < d;
      if (za) { q.obrat = 0; if (S.v > 0.05) q.zastav = { kam: 'hneď', preco: `Stanica ${o.meno(u.st)} je už za tebou, zastavenie sa ešte počíta.` }; else { q.spat = 1; q.ciel = { typ: 'st', n: o.meno(u.st), d: Math.max(0, ru - 10), presne: 1, p: `${u.n}: ${dovod(u.q.u)}` }; } } else if (!uz) q.ciel = { typ: 'st', n: o.meno(u.st), d, presne: 1, p: `${u.n}: ${dovod(u.q.u)}` };
    } else if (!u.druha && !q.cakaj) q.zastav = { kam: u.kam || '', preco: `${u.n}: ${dovod(u.q.u)}` }; }
  if (fa && fa.lim) { q.lim = Math.min(q.lim, fa.lim); if (q.nl && q.nl.v >= q.lim) q.nl = null; q.dalej = fa.dalej; } /* dezinfekčná rampa, farmy-misia.js */
  if (u && u.faza === 'cesta' && u.q.lim) { q.lim = Math.min(q.lim, u.q.lim); if (q.nl && q.nl.v >= q.lim) q.nl = null; q.dalej = `${u.n}: ${dovod(u.q.u)}`; }
  return pokyn(q);
}
