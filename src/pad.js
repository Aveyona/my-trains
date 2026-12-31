// Pád zasiahnutej postavy, spoločný pre vlastnú postavu (peso.js) aj postavy ostatných hráčov (policia-zbran.js).
/** s, koľko zasiahnutý hráč leží */
export const LEZAT = 10;
/** ako veľmi postava leží v čase t od pádu: 0 stojí, 1 leží */
export const lezi = (t) => { const k = Math.max(0, Math.min(1, t / 0.6, (LEZAT - t) / 0.8)); return k * k * (3 - 2 * k); };
