// Návod pri posune a pri vozňoch, ktoré ostali na trati: vždy jeden úkon, ktorý má rušňovodič urobiť práve teraz. Zmení sa sám, len čo je splnený.
import { rozbehni, slova } from './navod-nakladky.js';

/** najvyššia rýchlosť pri posune a posledné metre k vozňom, v km/h */
export const POSUN_V = 25, K_VOZNOM = 5;
const metre = (d) => (d >= 950 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : (d < 30 ? Math.max(1, Math.round(d)) : Math.round(d / 10) * 10) + ' m');
/** S = stav vlaku, sg = 1 vpred, −1 vzad, d = metre po miesto, kde treba zastať, kam = „k vozňom“, ku = rýchlosť na posledných metroch v km/h (0 = zastaviť), vozne = na konci jemný dotyk, naj = najvyššia rýchlosť; vráti { t, p, zle } */
export function pokynPosunu({ S, sg, d, kam, vozne, ku = vozne ? K_VOZNOM : 0, naj = POSUN_V, dotyk, potom = '' }) {
  const v = Math.abs(S.v), k = v * 3.6, { K, brzdi } = slova(dotyk), os = `${kam} ostáva ${metre(d)}`;
  if (v > 0.05 && Math.sign(S.v) !== sg) return { t: `Zastav: ${brzdi}. K cieľu sa ide ${sg > 0 ? 'vpred' : 'vzad'}.`, zle: 1 };
  const lim = ku && d < 40 ? ku : naj, ciel = d - 40, w = ku / 3.6, dr = S.brake > 0.5 ? 1.5 : 1;
  if (k > lim + (ku && d < 40 ? 1.5 : 3)) return { t: `Spomaľ na ${lim} km/h: ${brzdi}.`, p: `${kam[0].toUpperCase() + kam.slice(1)} ostáva ${metre(d)}.`, zle: 1 };
  if (ku && d >= 40 && v > w + 0.6 && ciel < ((v * v - w * w) / 0.7 + v * 5) * dr) return { t: `Uber ťah a brzdi${K(' (S)', ' pákou Brzda')} na ${ku} km/h, ${os}.`, p: vozne ? 'Do vozňov sa ide len pomaly, tvrdý náraz znamená pokutu.' : '' };
  if (!ku && v > 0.4 && d < (v * v / 0.7 + v * 5) * dr) return { t: `Uber ťah a brzdi${K(' (S)', ' pákou Brzda')}, zastavíš o ${metre(d)}.`, p: potom };
  if (vozne && v > 0.05 && d < 3) return { t: `Zastav: ${brzdi}.`, p: 'Vozne sa pripájajú v stoji.' };
  const r = rozbehni(S, sg, dotyk, `Ideš ${kam}, ostáva ${metre(d)}.${potom ? ' ' + potom : ''}`); if (r) return r;
  return { t: `Choď ${sg > 0 ? 'vpred' : 'vzad'} najviac ${ku && d < 100 ? Math.max(ku, Math.min(lim, 10)) : lim} km/h, ${os}.`, p: S.brake > 0.5 ? `Brzda je zatiahnutá, stiahni ju dole${K(' (W)', '')}.` : potom };
}
/** stojaci vlak pri vozňoch */
export const pripoj = (dotyk) => ({ t: `Pripoj vozne${dotyk ? ' tlačidlom Pripojiť vozne' : ' klávesom G'}.`, p: 'Vlak musí stáť. Po pripojení počkaj, kým sa naplní brzda.' });
