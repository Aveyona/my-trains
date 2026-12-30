// Brzdná dráha pre návod, trenažér a inštruktora; bez ďalších súborov, aby sa dala skúšať aj mimo hry.
/** koľko metrov treba na pohodlné zastavenie z rýchlosti v na rýchlosť w; nákladný vlak brzdí pomalšie */
export const brzdna = (v, w, nakl) => Math.max(0, (v * v - w * w) / (nakl ? 0.5 : 0.8)) + v * (nakl ? 7 : 5);
