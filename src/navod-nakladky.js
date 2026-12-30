// Návod pri nakládke a vykládke po častiach: vždy jeden úkon, ktorý má rušňovodič urobiť práve teraz. Zmení sa sám, len čo je splnený.
import { POMALY, PRED, ZA } from './pristavenie.js';

/** pri dlhšom cúvaní alebo popotiahnutí sa smie ísť rýchlejšie, v km/h */
export const DLHO = 15;
/** S = stav vlaku, d = metre k miestu (záporné = dozadu, 0 = vlak stojí pri stroji, null = miesto sa nenašlo), voz = text, čo sa nakladá; vráti { t, zle } */
export function navod(S, d, voz, dotyk) {
  const v = Math.abs(S.v), k = v * 3.6, tu = d === null || (d >= -ZA && d <= PRED), K = (a, b) => (dotyk ? b : a), brzdi = K('stláčaj (S)', 'uber páku Ťah a zatiahni páku Brzda');
  if (S.start) return { t: 'Najprv dokonči spustenie rušňa podľa postupu.' };
  if (tu) return v > 0.05 ? { t: `Zastav tu: ${brzdi}.` } : { t: `Stoj a počkaj, ${voz}.` };
  const sm = (d < 0 ? -1 : 1) * (S.flip < 0 ? -1 : 1), vzad = sm < 0, m = Math.round(Math.abs(d)), os = `ostáva ${m} m`, naj = m > 60 ? DLHO : POMALY;
  if (v > 0.05 && Math.sign(S.v) !== sm) return { t: k > 9 ? `Zastav! Ideš opačným smerom a nad 18 km/h sa práca zruší: ${brzdi}.` : `Ideš opačným smerom, zastav: ${brzdi}.`, zle: 1 };
  if (v <= 0.05 && Math.sign(S.rev) !== sm) return { t: `Prepni smer ${vzad ? 'dozadu' : 'dopredu'}${K(' (R)', ' tlačidlom Smer')}, treba ${vzad ? 'cúvnuť' : 'popotiahnuť'} o ${m} m.` };
  if (S.emerg) return { t: `Povoľ rýchlobrzdu${K(' (X)', ' jej tlačidlom')}.` };
  if (k > naj + 2) return { t: `Spomaľ na ${naj} km/h: ${brzdi}, ${os}.`, zle: 1 };
  if (v > 0.3 && m < v * 3 + v * v / 0.5) return { t: `Uber ťah a začni brzdiť${K(': stláčaj (S)', ' pákou Brzda')}, ${os}.` };
  if (S.brake > 0.5) return { t: `Stiahni brzdu úplne dole${K(': stláčaj (W)', '')}, ${vzad ? 'cúvnuť' : 'popotiahnuť'} treba ešte ${m} m.` };
  if (v < 0.3 && S.power < 10) return { t: S.power ? `Pridávaj ťah${K(' (W)', ' pákou Ťah')}, kým sa vlak nepohne ${vzad ? 'dozadu' : 'dopredu'}.` : `Pridaj ťah${K(' (W)', ' pákou Ťah')} a ${vzad ? 'cúvni' : 'popotiahni'}, ${os}.` };
  return { t: `${vzad ? 'Cúvaj' : 'Choď'} pomaly, najviac ${naj} km/h, ${os}.` };
}
