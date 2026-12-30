// Návod počas misie: jeden pokyn, ktorý má rušňovodič splniť práve teraz, a prečo. Zmení sa sám, len čo je splnený. Platí v každej obtiažnosti, za hráča nič nerobí.
// Nakládku a vykládku vedie navod-nakladky.js, spúšťanie rušňa a skúšku brzdy ich vlastné okná; vtedy tento návod mlčí.
import { rozbehni, slova } from './navod-nakladky.js';
import { pokynPosunu, pripoj } from './navod-posun.js';
import { CEZ, PJ, STOJKY } from './trat-ulohy.js';
const PRED_CIM = { strom: 'pred spadnutým stromom', lavina: 'pred lavínou', kamene: 'pred kameňmi', uzovka: 'pred opravou troleja', clovek: 'pred človekom na koľaji', utek: 'pred ujdeným rušňom', medved: 'pred medveďom' }; // úlohy na trati, pred ktorými sa zastavuje

const dl = (d) => (d >= 950 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(10, Math.round(d / 10) * 10) + ' m');
const minuty = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
/** koľko metrov treba na pohodlné zastavenie z rýchlosti v na rýchlosť w; nákladný vlak brzdí pomalšie */
export const brzdna = (v, w, nakl) => Math.max(0, (v * v - w * w) / (nakl ? 0.5 : 0.8)) + v * (nakl ? 7 : 5);

/** q = { S, lim, nl: {v,d}, nakl, dotyk, kde: 'stanica'|'trat'|'ciel', cakaj: { od, preco }, ciel: { n, d, typ }, cez, nav: { stav, d, pre }, obrat, spat, von, stoj, text }; vráti { t, p, zle } */
export function pokyn(q) {
  const { S } = q, v = Math.abs(S.v), kmh = v * 3.6, { K, brzdi } = slova(q.dotyk), stoji = v < 0.05, c = q.ciel, kam = c ? ` ${c.typ === 'st' ? 'do stanice ' : 'k miestu: '}${c.n}` : '';
  if (q.kde === 'ciel') return { t: 'Si v cieli, stoj. Misia sa dokončuje.', p: q.dalej };
  if (q.stoj) return stoji ? { t: `Stoj a počkaj. ${q.stoj}` } : { t: `Zastav: ${brzdi}. ${q.stoj}`, zle: 1 };
  if (q.cakaj && stoji) return { t: q.cakaj.ms > 0 ? `Stoj v stanici, odchod o ${minuty(q.cakaj.ms)} min.` : 'Stoj a čakaj na povolenie odchodu.', p: q.cakaj.preco };
  if (q.von && stoji) return { t: `Môžeš ísť. Vráť sa do rušňa${K(q.von === 'vlak' ? ' (K)' : ' (O)', q.von === 'vlak' ? ' tlačidlom Do vlaku' : ' tlačidlom Vystúpiť')}.` };
  if (q.zastav) return { t: `Zastav ${q.zastav.kam}: ${brzdi}.`, p: q.zastav.preco, zle: 1 };
  if (q.obrat) return stoji ? { t: `Vlak tu mení smer. Vstaň${K(' (L)', ' tlačidlom Vstať')}, prejdi na druhé stanovište a sadni si.`, p: `Ďalej ide${kam} opačným smerom.` } : { t: `Zastav: ${brzdi}.`, p: `Týmto smerom sa${kam} nedostaneš.`, zle: 1 };
  // tesne pri tabuli drží jeden pokyn až do zastavenia, inak by hráč vo svahu brzdu povolil a vlak by sa kotúľal späť
  if (!stoji && !q.spat && c && c.presne && c.typ === 'st' && c.d < (kmh < 4 ? 40 : 15) && kmh < 8 && S.brake > 0.5) return { t: `Zastav tu v stanici ${c.n}: ${brzdi}.`, p: c.p };
  const sm = q.spat ? -1 : 1; if (!stoji && Math.sign(S.v) !== sm && v < 2 && Math.sign(S.rev) === sm && !S.emerg) return S.brake > 0.5 && S.power < 4 ? { t: `Vlak sa kotúľa späť. Povoľ brzdu a hneď pridaj ťah${K(' (W)', '')}.`, zle: 1 } : { t: `Vlak sa kotúľa späť, pridaj viac ťahu${K(' (W)', ' pákou Ťah')}.`, p: 'V stúpaní sa pohne správnym smerom, až keď je ťah dosť silný.', zle: 1 };
  if (!stoji && Math.sign(S.v) !== sm) return { t: `Ideš opačným smerom, zastav: ${brzdi}.`, zle: 1 };
  // červená: prečo svieti a kedy pred ňou zastaviť
  const n = q.nav, preco = n && n.stav === 'stoj' ? (n.pre ? `Cestu má vlak ${n.pre}, po ňom príde zelená.` : 'Trať pred tebou je obsadená, zelená príde, keď sa uvoľní.') : '';
  if (preco && stoji && n.d < 250) return { t: 'Stoj, na návestidle je červená. Čakaj na zelenú.', p: preco };
  const M = []; if (preco) M.push({ d: n.d - 25, t: `pred červenou o ${dl(n.d)}`, p: preco }); if (c && c.d !== undefined && c.presne) M.push({ d: c.d, t: c.typ === 'st' ? `v stanici ${c.n}, ostáva ${dl(c.d)}` : `${c.n}, ostáva ${dl(c.d)}`, p: c.p }); M.sort((a, b) => a.d - b.d); const m = M[0];
  const drz = S.brake > 0.5 ? 1.7 : 1, naj = q.nl && q.nl.v < q.lim && q.nl.d < 700 ? q.nl.v : q.lim; /* kto už brzdí, dostáva ten istý pokyn až do konca */
  if (kmh > q.lim + 3) return { t: `Spomaľ na ${q.lim} km/h: ${brzdi}.`, zle: 1 };
  if (m && v > 0.4 && m.d < brzdna(v, 0, q.nakl) * drz) return { t: m.d < 40 && kmh < 25 ? `Zastav tu ${m.t.replace(/, ostáva.*| o \d.*/, '')}: ${brzdi}.` : `Uber ťah a brzdi${K(' (S)', ' pákou Brzda')}. Zastavíš ${m.t}.`, p: m.p };
  if (q.nl && q.nl.v < q.lim && kmh > q.nl.v + 2 && q.nl.d < brzdna(v, q.nl.v / 3.6, q.nakl) * drz) return { t: `Spomaľ na ${q.nl.v} km/h${K(' (S)', ' pákou Brzda')}, platí to o ${dl(q.nl.d)}.` };
  const kd = c ? `${kam}${c.d === undefined ? '' : ', ostáva ' + (c.presne ? '' : 'asi ') + dl(c.d)}` : '', r = rozbehni(S, sm, q.dotyk, `Smer${kd}.`); if (r) return r;
  if (q.cez) return { t: `Stanicou ${q.cez} prejdi bez zastavenia, najviac ${naj} km/h.`, p: kd ? `Ideš${kd}.` : '' };
  if (n && n.stav === 'vystraha' && n.d < 900 && kmh > 40) return { t: 'Výstraha: za ňou bude červená. Uber ťah a priprav sa brzdiť.', p: kd ? `Ideš${kd}.` : '' };
  return { t: `Choď${kd || ' ďalej'}. Najviac ${naj} km/h.`, p: S.brake > 0.5 ? `Brzda je zatiahnutá. Keď ešte nemáš zastaviť, stiahni ju dole${K(' (W)', '')}.` : !S.power && kmh < naj * 0.6 && !(m && m.d < 1200) ? `Ideš pomaly, môžeš pridať ťah${K(' (W)', '')}.` : q.dalej || '' };
}

/** čo príde potom: ďalší vlak zmeny alebo ďalšia úloha misie; ukáže sa, keď nie je nič súrnejšie */
function dalej(o, c, u) {
  const z = o.cfg && o.cfg.zmena, n = z && c.gvd ? z.hot.length + 1 : 0; if (n) return n < z.n ? `Zmena, vlak ${n} z ${z.n}. V cieli ho odovzdáš a dostaneš ďalší.` : `Zmena, posledný vlak z ${z.n}. V cieli zmenu dokončíš.`;
  const L = !u && !c.hotovo && c.misia && c.misia.kroky ? c.misia.kroky.L : null, i = L ? L.findIndex((q) => !q.s) : -1; return i < 0 ? '' : `Úloha ${i + 1} z ${L.length} príde počas jazdy, ozve sa vysielačka.`;
}

/** pozbiera stav misie; o = Online; vráti pokyn alebo null, keď vedie iné okno */
export function navodMisie(o, dotyk) {
  const c = o.cp, { S, I, vlak } = o.h, h = o.h.navod && o.h.navod(); if (c && h && h.por && !c.zav) return { t: h.por.t + '.', p: `${h.por.n}. Poruchu treba vyriešiť, nedá sa preskočiť.`, zle: 1 }; if (!c || !h || c.zav || h.ine || o.praca.vedie(c)) return null; const fa = h.farma; if (fa && fa.t) return fa; if (h.zver && S.v > 0.5) return h.zver === 1 ? { t: `Zver na trati, zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')}.`, p: 'Húkanie ju odplaší. Keď nejde preč, brzdi.', zle: 1 } : { t: 'Zver uteká z trate, buď pripravený brzdiť.', zle: 1 }; const now = Date.now(), p = c.body[c.i - 1], q = { S, lim: I.lim, nl: I.nl, nakl: !c.ludia && vlak.voz.length > 3, dotyk, von: h.von, nav: h.nav, dalej: dalej(o, c, h.ud) }, u = h.ud;
  if (h.odp && !h.von) { const m = h.odp.m; return m === undefined ? { t: 'Vráť sa k odpojeným vozňom.', p: 'Bez celej súpravy sa zastávka ani cieľ nepočíta. Na koľaj, kde stoja, prestav výhybky na mape.' } : m <= 6 && Math.abs(S.v) < 0.05 ? pripoj(dotyk) : pokynPosunu({ S, sg: h.odp.sg, d: Math.max(0, m), kam: 'k vozňom', vozne: 1, dotyk, potom: 'Bez celej súpravy sa zastávka ani cieľ nepočíta.' }); }
  if (u && u.faza === 'stoji') { q.stoj = u.pyta ? 'Odpovedz na otázku v okne úlohy.' : (u.q.stoji || u.q.u); return pokyn(q); } if (c.hotovo) { q.kde = 'ciel'; return pokyn(q); } if (h.odchod) { q.stoj = 'Posunovač odchádza s rušňom pred tebou, nechaj mu náskok.'; return pokyn(q); }
  const vSt = !!(p && S.stopped === p.st), k = c.body.findIndex((b, i) => i >= c.i && (b.zast !== false || i === c.body.length - 1)), b = c.body[k]; const rovno = b ? Math.hypot(o.st[b.st].x - o.h.center.x, o.st[b.st].z - o.h.center.z) : 0; q.obrat = (o.cestaZle || 0) > 3 && !c.preslo && rovno > 600 && !(I.st && b && I.st.i === b.st); const vz = b ? (o.h.center.x - o.st[b.st].x) * Math.sin(S.yaw) + (o.h.center.z - o.st[b.st].z) * Math.cos(S.yaw) : 0; /* > 0 = stanica je pred čelom, < 0 = za vlakom */ if (!c.preslo) c.spat = undefined; else if (c.spat === undefined || rovno > 250) c.spat = vz < 0; q.spat = !!c.spat;
  if (vSt && !p.povol) { let preco = ''; if (now < p.od) preco = c.ludia ? 'Nastupujú cestujúci.' : 'Do odchodu podľa poriadku.'; else if (o.h.partak.drzi()) preco = 'Sprievodca ešte čaká na cestujúcich.'; else if (p.cak) preco = p.cak === 'havária na trati' ? 'Na trati je nehoda.' : `Cestu má vlak ${p.cak}.`; else if (!o.h.spol.smie(p.st, now)) preco = 'Čaká sa na spoluhráča.'; else preco = 'Výpravca pripravuje cestu, na návestidle je zatiaľ červená.'; q.cakaj = { ms: p.od - now, preco }; }
  if (b) { const s = o.st[b.st], pr = !q.spat && I.st && I.st.i === b.st ? I.st.d : null, mz = !q.spat && I.mz && I.mz.st === b.st ? I.mz.d : null /* rovnaké miesto ako tabuľa pri trati */, za = mz !== null && mz < -15, kn = mz !== null ? (za ? null : mz) : !q.spat && c.ludia && I.kn && I.kn.st === b.st ? I.kn.d - 5 : null; q.ciel = { typ: 'st', n: o.meno(b.st), d: Math.max(0, kn ?? pr ?? Math.hypot(s.x - o.h.center.x, s.z - o.h.center.z)), presne: kn !== null || pr !== null };
    if (c.preslo && rovno < 1500) Object.assign(q.ciel, { d: Math.max(0, rovno - 10), presne: 1 }); // návrat do prejdenej stanice: treba povedať aj to, kedy zastaviť
    else if (!c.preslo && k === c.i && kn === null && (za || (pr === null && vz < 0 && rovno > 40)) && rovno < (k === c.body.length - 1 ? 1250 : 400) && o.minS === b.st && o.minD < 400 && !o.praca.miestoPrace(c)) { q.obrat = 0; if (S.v > 0.05) q.zastav = { kam: 'hneď', preco: `Stanica ${o.meno(b.st)} je už za tebou, zastavenie sa ešte počíta.` }; } }
  if (I.st && !q.spat && I.st.d < 900 && I.st.d > 0 && (!b || I.st.i !== b.st) && !(u && u.faza === 'cesta' && u.st === I.st.i) && !vSt) q.cez = o.meno(I.st.i);
  const w = o.praca.miestoPrace(c); if (w) { if (w.stoj) q.stoj = w.stoj; else if (w.vmax) q.lim = Math.min(q.lim, w.vmax); else if (w.spat) { q.spat = 1; q.obrat = 0; q.ciel = { n: w.n, d: w.d, presne: 1, p: w.p }; } else if (!q.ciel || !q.ciel.presne || w.d < q.ciel.d) q.ciel = { n: w.n, d: w.d, presne: 1, p: w.p }; }
  if (u && u.faza === 'cesta') { if (u.sc) { const s = u.sc; if ((s.k === 'clovek' || s.k === 'medved') && u.d > 0 && u.d < 400 && !s.huk) return { t: `Zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')} a brzdi.`, p: s.k === 'medved' ? 'Medveď si vlak nevšíma. Zastav aspoň 40 m pred ním.' : 'Človek na koľaji o vlaku nevie. Zastav aspoň 40 m pred ním.', zle: 1 }; if (PRED_CIM[s.k] && u.d > 0 && s.pod !== undefined) q.stoj = s.txt; else if (PRED_CIM[s.k] && u.d > 0) { if (!q.ciel || !q.ciel.presne || u.d < q.ciel.d) q.ciel = { n: PRED_CIM[s.k], d: Math.max(0, u.d - (STOJKY.includes(s.k) ? 80 : s.k === 'utek' ? 30 : 110)), presne: 1, p: s.txt }; } else if (s.k === 'priecestie' && u.d < 1500 && !q.cakaj) { if (s.faza === 'cesta' && u.d > 0) { if (!q.ciel || !q.ciel.presne || u.d < q.ciel.d) q.ciel = { n: 'pred priecestím', d: Math.max(0, u.d - 60), presne: 1, p: 'Závory nejdú, pracovník najprv zastaví autá.' }; } else if (s.faza === 'auta') q.stoj = 'Pracovník na priecestí zastavuje autá.'; else if (s.faza === 'volno') { if (!s.huk) return { t: `Zatrúb${slova(dotyk).K(' (D)', ' tlačidlom Húkačka')}.`, p: `Pracovník ti dal znamenie. Potom choď cez priecestie najviac ${CEZ} km/h.` }; if (u.d < 150) { q.lim = Math.min(q.lim, CEZ); q.dalej = 'Prechádzaš cez priecestie bez závor.'; } } } else if (s.k === 'vyluka' && u.d < 1500) { if (u.d <= 0) q.lim = Math.min(q.lim, PJ); q.dalej = s.txt; } else if (s.txt && u.d < 1500 && !q.cakaj) return { t: s.txt }; } else if (u.st >= 0 && u.spat) { q.spat = 1; q.obrat = 0; delete q.cez; q.ciel = { typ: 'st', n: o.meno(u.st), d: Math.max(0, u.d - 10), presne: 1, p: `${u.n}: ${u.q.u}` }; } else if (u.st >= 0) {
      const s = o.st[u.st], pr = I.st && I.st.i === u.st ? I.st.d : null, mz = I.mz && I.mz.st === u.st ? I.mz.d : null, ru = Math.hypot(s.x - o.h.center.x, s.z - o.h.center.z), vzu = (o.h.center.x - s.x) * Math.sin(S.yaw) + (o.h.center.z - s.z) * Math.cos(S.yaw), za = mz !== null ? mz < -15 : pr === null && vzu < 0 && ru > 40 && ru < 500, d = za ? ru : Math.max(0, mz ?? pr ?? u.d), uz = q.ciel && q.ciel.presne && (w || (b && b.st !== u.st)) && q.ciel.d < d;
      if (za) { q.obrat = 0; if (S.v > 0.05) q.zastav = { kam: 'hneď', preco: `Stanica ${o.meno(u.st)} je už za tebou, zastavenie sa ešte počíta.` }; else { q.spat = 1; q.ciel = { typ: 'st', n: o.meno(u.st), d: Math.max(0, ru - 10), presne: 1, p: `${u.n}: ${u.q.u}` }; } } else if (!uz) q.ciel = { typ: 'st', n: o.meno(u.st), d, presne: 1, p: `${u.n}: ${u.q.u}` };
    } else if (!u.druha && !q.cakaj) q.zastav = { kam: u.kam || '', preco: `${u.n}: ${u.q.u}` }; }
  if (fa && fa.lim) { q.lim = Math.min(q.lim, fa.lim); if (q.nl && q.nl.v >= q.lim) q.nl = null; q.dalej = fa.dalej; } /* dezinfekčná rampa, farmy-misia.js */
  if (u && u.faza === 'cesta' && u.q.lim) { q.lim = Math.min(q.lim, u.q.lim); if (q.nl && q.nl.v >= q.lim) q.nl = null; q.dalej = `${u.n}: ${u.q.u}`; }
  return pokyn(q);
}
