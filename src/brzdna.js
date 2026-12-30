// Brzdná dráha pre návod, trenažér a inštruktora; bez ďalších súborov, aby sa dala skúšať aj mimo hry.
/** koľko metrov treba na pohodlné zastavenie z rýchlosti v na rýchlosť w; nákladný vlak brzdí pomalšie. b = { a, t } je to, čo dokáže tento vlak (Jazda.brzdenie): slabšie brzdy radu posunú skôr, silnejšie ju nikdy neskrátia pod pohodlné brzdenie */
export const brzdna = (v, w, nakl, b) => Math.max(0, (v * v - w * w) / (2 * Math.min(nakl ? 0.25 : 0.4, b ? b.a : 9))) + v * Math.max(nakl ? 7 : 5, b ? b.t : 0);
