// Návod pri nakládke a vykládke po častiach: vždy jeden úkon, ktorý má rušňovodič urobiť práve teraz. Zmení sa sám, len čo je splnený.
import { POMALY, PRED, ZA } from './pristavenie.js';

/** pri dlhšom cúvaní alebo popotiahnutí sa smie ísť rýchlejšie, v km/h */
export const DLHO = 15;
/** K(kláves, dotyk) a slová o brzdení */
export const slova = (dotyk) => { const K = (a, b) => (dotyk ? b : a); return { K, brzdi: K('stláčaj (S)', 'uber páku Ťah a zatiahni páku Brzda') }; };
/** pokyn pre ručnú drezinu: namiesto pák ťahu a brzdy pumpovanie a pedál */
export const preDrezinu = (n, dotyk) => { if (!n) return n; const f = (t) => t && t.replace(/uber páku Ťah a zatiahni páku Brzda|stláčaj \(S\)/g, dotyk ? 'drž tlačidlo Brzda' : 'drž (S)').replace(/Uber ťah a (začni brzdiť|brzdi|priprav sa brzdiť)(: stláčaj)?/g, 'Prestaň pumpovať a $1').replace(/ pákou Brzda/g, ' tlačidlom Brzda').replace(/Zatiahni brzdu/g, 'Zabrzdi').replace(/ Najviac \d+ km\/h\.?/g, '').replace(/(ideš|Ideš) pomaly, môžeš pridať ťah/g, '$1 pomaly, zaberaj presnejšie v rytme').replace(/[Pp]ridaj ťah|[Pp]ridávaj ťah/g, (q) => (q[0] === 'P' ? 'Pumpuj' : 'pumpuj')).replace(/ pákou Ťah/g, ' tlačidlom Zaber').replace(/, drž ťah/g, ', pumpuj ďalej').replace(/Brzda je zatiahnutá\.[^.]*\.?/g, '').replace(/rušeň/g, 'drezina').trim(); return { ...n, t: f(n.t), p: f(n.p) }; };
/** kroky, ktorými sa stojaci vlak rozbehne smerom sm (1 = pred kabínu, −1 = dozadu); null = už ide */
export function rozbehni(S, sm, dotyk, p) {
  const { K } = slova(dotyk), v = Math.abs(S.v), kam = sm < 0 ? 'dozadu' : 'dopredu'; if (v > 0.3) return null;
  if (S.bezN === 1 || S.bezN === 2) return { t: `Rušeň nemá prúd, sám sa nepohne. ${S.napP ? (S.power ? 'Uber ťah na nulu' + K(' (S)', '') + '.' : 'Pridaj ťah' + K(' (W)', '') + ', hra sa znova opýta, či ísť aj bez prúdu.') : 'V okne ťukni na Jazdiť aj bez prúdu.'}`, p: S.bezN === 2 ? 'Trolej má iné napätie, ako potrebuje tvoj rušeň.' : 'Táto koľaj je bez troleja a elektrický rušeň bez neho nemá prúd.', zle: 1 };
  if (v <= 0.05 && Math.sign(S.rev) !== sm) return { t: `Prepni smer ${kam}${K(' (R)', ' tlačidlom Smer')}.`, p };
  if (S.dr) return { t: `Pumpuj${K(' (W)', ' tlačidlom Zaber')} a rozbehni sa.`, p: 'Brzda sa prvým záberom povolí sama. ' + (p || '') };
  if (S.emerg) return { t: `Povoľ rýchlobrzdu${K(' (X)', ' jej tlačidlom')}.`, p };
  if (S.brake > 0.5) return { t: `Stiahni brzdu úplne dole${K(': stláčaj (W)', '')}.`, p };
  { const m = S.paraMalo; if (m && performance.now() - m[1] < 1500) return { t: `Para má len ${m[0].toFixed(1).replace('.', ',')} baru, vlak sa nepohne. ${m[2] ? 'Uber paru a počkaj, kurič tlak zdvihne.' : `Uber paru, prilož ${m[3]} a počkaj, kým tlak stúpne.`}`, p: 'So slabým tlakom má parný rušeň málo sily. Keď tlak stúpne, pridaj paru znova.', zle: 1 }; } // parný rušeň so slabým tlakom (src/kotol.js)
  if (S.power < 10) return { t: S.power ? `Pridávaj ťah${K(' (W)', ' pákou Ťah')}, kým sa vlak nepohne ${kam}.` : `Pridaj ťah${K(' (W)', ' pákou Ťah')} a rozbehni sa ${kam}.`, p };
  return { t: 'Vlak sa rozbieha, drž ťah.', p };
}
/** S = stav vlaku, d = metre k miestu (záporné = dozadu, 0 = vlak stojí pri stroji, null = miesto sa nenašlo), voz = text, čo sa nakladá; vráti { t, zle } */
export function navod(S, d, voz, dotyk, tol = 0) {
  const v = Math.abs(S.v), k = v * 3.6, tu = d === null || (tol ? Math.abs(d) < tol * 0.8 : d >= -ZA && d <= PRED), { K, brzdi } = slova(dotyk);
  if (S.start) return { t: 'Najprv dokonči spustenie rušňa podľa postupu.' };
  if (tu) return v > 0.05 ? { t: `Zastav tu: ${brzdi}.` } : { t: `Stoj a počkaj, ${voz}.` };
  const sm = (d < 0 ? -1 : 1) * (S.flip < 0 ? -1 : 1), vzad = sm < 0, m = Math.round(Math.abs(d)), os = `ostáva ${m} m`, naj = m > 60 ? DLHO : tol && m < 25 ? 5 : POMALY;
  if (v > 0.05 && Math.sign(S.v) !== sm) return { t: k > 9 ? `Zastav! Ideš opačným smerom a nad 18 km/h sa práca zruší: ${brzdi}.` : `Ideš opačným smerom, zastav: ${brzdi}.`, zle: 1 };
  if (v <= 0.05 && Math.sign(S.rev) !== sm) return { t: `Prepni smer ${vzad ? 'dozadu' : 'dopredu'}${K(' (R)', ' tlačidlom Smer')}, treba ${vzad ? 'cúvnuť' : 'popotiahnuť'} o ${m} m.` };
  if (S.emerg) return { t: `Povoľ rýchlobrzdu${K(' (X)', ' jej tlačidlom')}.` };
  if (k > naj + 2) return { t: `Spomaľ na ${naj} km/h: ${brzdi}, ${os}.`, zle: 1 };
  if (v > 0.3 && m < v * 3 + v * v / 0.5) return { t: `Uber ťah a začni brzdiť${K(': stláčaj (S)', ' pákou Brzda')}, ${os}.` };
  if (S.brake > 0.5) return { t: `Stiahni brzdu úplne dole${K(': stláčaj (W)', '')}, ${vzad ? 'cúvnuť' : 'popotiahnuť'} treba ešte ${m} m.` };
  if (v < 0.3 && S.power < 10) return { t: S.power ? `Pridávaj ťah${K(' (W)', ' pákou Ťah')}, kým sa vlak nepohne ${vzad ? 'dozadu' : 'dopredu'}.` : `Pridaj ťah${K(' (W)', ' pákou Ťah')} a ${vzad ? 'cúvni' : 'popotiahni'}, ${os}.` };
  return { t: `${vzad ? 'Cúvaj' : 'Choď'} pomaly, najviac ${naj} km/h, ${os}.` };
}
