// Kraje Slovenska: aké stromy, polia a strechy sa vyskytujú podľa polohy a nadmorskej výšky.
// Lesy majú presné zloženie v les.js, tento zoznam platí pre stromy mimo lesa a tam, kde mapa lesov údaj nemá. Čísla druhov: STROMY v stromy.js.
const K = {
  //            listnáče                      ihličnany             podiel ihličnanov, stromy na medziach, pri vode, v obci
  podunaj: { l: [9, 11, 8, 2, 9, 11, 10, 3], i: [5], p: 0.03, m: [8, 11, 8, 15, 3], v: [10, 10, 8, 20, 4], o: [15, 15, 18, 2, 8] },
  zahorie: { l: [9, 11, 6, 9, 17], i: [5, 5, 5, 5, 5, 0], p: 0.72, m: [11, 5, 9, 15], v: [10, 8, 20, 4], o: [15, 15, 18, 5] },
  juh: { l: [9, 9, 11, 17, 3, 9], i: [5, 5, 14], p: 0.08, m: [11, 15, 9, 3], v: [10, 4, 20, 8], o: [15, 15, 18, 19] },
  stred: { l: [16, 9, 17, 2, 19, 6], i: [0, 14, 5, 7, 14, 1], p: 0.32, m: [15, 18, 3, 6], v: [10, 4, 20, 20], o: [15, 18, 19, 0] },
  spis: { l: [6, 19, 20, 16], i: [5, 12, 0, 5, 7, 12, 1], p: 0.78, m: [6, 21, 5, 15], v: [10, 4, 20], o: [15, 18, 12, 0] },
  sever: { l: [6, 16, 19, 2, 21], i: [0, 1, 7, 14, 0, 12, 5, 7], p: 0.72, m: [6, 21, 19, 0], v: [10, 4, 20], o: [15, 18, 6, 0] },
  hory: { l: [21, 16, 19], i: [0, 1, 7, 0, 14, 12, 7], p: 0.95, m: [0, 21, 12], v: [4, 4, 20], o: [0, 12, 21] },
  tatry: { l: [13], i: [13, 13, 13, 12, 13], p: 1, m: [13], v: [13], o: [13] },
};
/** kraj pre miesto; vlna = −1…1 rozmaže hranicu, aby sa lesy menili postupne */
export function kraj(lat, lon, h, vlna = 0) {
  const H = h + vlna * 70, x = lon + vlna * 0.05, y = lat - vlna * 0.03;
  if (H > 1520) return K.tatry; if (H > 950) return K.hory;
  if (x < 17.35 && y > 48.2 && H < 270) return K.zahorie;
  if (H < 175 && ((y < 48.4 && x < 19.3) || (x > 21.3 && H < 135))) return K.podunaj;
  if (H < 340 && (y < 48.75 || x > 20.9)) return K.juh;
  if (y > 48.84 && x > 20.05 && x < 20.95 && H > 430) return K.spis;
  if ((y > 48.93 && H > 400) || H > 720) return K.sever;
  return H < 300 ? K.juh : K.stred;
}
/** 1 = teplý suchý juh, 0 = horský sever: odtieň lúk */
export const teplo = (lat, h) => Math.max(0, Math.min(1, (430 - h) / 300)) * Math.max(0.35, Math.min(1, (49.1 - lat) / 0.6));
/** kde sa pestuje kukurica a slnečnica; inde sú zemiaky, obilie a lúky */
export const jePole = (lat, lon) => (lat < 48.62 || (lon < 17.9 && lat < 48.85) || (lon > 21.2 && lat < 48.95) ? 'juh' : 'sever');
