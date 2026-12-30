// Poloha slnka, mesiaca a hviezd nad Slovenskom podľa dátumu a hodiny. Mesiac má presnosť asi pol stupňa, fáza vyjde sama z polohy slnka.
import * as THREE from 'three';
const R = Math.PI / 180, SIR = 49.1, DLZ = 19.4, EPS = 23.4393 * R;

/** smer v hre z rektascenzie a deklinácie (radiány) pri hviezdnom čase t: x východ, y hore, z juh */
export function smer(ra, dec, t, v = new THREE.Vector3()) {
  const H = t - ra, f = SIR * R, sE = Math.sin(f) * Math.sin(dec) + Math.cos(f) * Math.cos(dec) * Math.cos(H), az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(f) - Math.tan(dec) * Math.cos(f)), c = Math.sqrt(Math.max(0, 1 - sE * sE)); return v.set(-Math.sin(az) * c, sE, Math.cos(az) * c);
}
/** dni od 1. 1. 2000 12:00 svetového času z dňa v roku (od 1) a miestnej hodiny */
export function dni(den, h, rok = new Date().getFullYear()) { const leto = den > 88 && den < 299; return Date.UTC(rok, 0, 1) / 864e5 + den - 1 + (h - (leto ? 2 : 1)) / 24 - 10957.5; }
export const hviezdnyCas = (d) => ((280.4606 + 360.9856473 * d + DLZ) % 360) * R;
const doRovnika = (l, b) => [Math.atan2(Math.sin(l) * Math.cos(EPS) - Math.tan(b) * Math.sin(EPS), Math.cos(l)), Math.asin(Math.sin(b) * Math.cos(EPS) + Math.cos(b) * Math.sin(EPS) * Math.sin(l))];
/** poloha mesiaca: { ra, dec, f = osvetlená časť 0–1 } */
export function mesiac(d) {
  const L = 218.316 + 13.176396 * d, M = (134.963 + 13.064993 * d) * R, F = (93.272 + 13.22935 * d) * R, S = (357.529 + 0.98560028 * d) * R, Ls = 280.459 + 0.98564736 * d + 1.915 * Math.sin(S) + 0.02 * Math.sin(2 * S), D = (L - 280.459 - 0.98564736 * d) * R;
  const l = L + 6.289 * Math.sin(M) + 1.274 * Math.sin(2 * D - M) + 0.658 * Math.sin(2 * D) + 0.214 * Math.sin(2 * M) - 0.186 * Math.sin(S) - 0.114 * Math.sin(2 * F), b = 5.128 * Math.sin(F) + 0.28 * Math.sin(M + F) + 0.277 * Math.sin(M - F), [ra, dec] = doRovnika(l * R, b * R);
  return { ra, dec, f: (1 - Math.cos(b * R) * Math.cos((l - Ls) * R)) / 2 };
}
/** poloha slnka */
export function slnko(d) { const S = (357.529 + 0.98560028 * d) * R, l = (280.459 + 0.98564736 * d + 1.915 * Math.sin(S) + 0.02 * Math.sin(2 * S)) * R; const [ra, dec] = doRovnika(l, 0); return { ra, dec }; }
/** najjasnejšie hviezdy: rektascenzia v hodinách, deklinácia v stupňoch, jasnosť (menej = jasnejšia), farba 0 modrá až 1 oranžová */
export const HVIEZDY = [
  // Veľký voz, Malý voz, Kasiopeja
  [11.062, 61.75, 1.8, .7], [11.031, 56.38, 2.4, .2], [11.897, 53.69, 2.4, .2], [12.257, 57.03, 3.3, .2], [12.900, 55.96, 1.8, .2], [13.399, 54.93, 2.2, .2], [13.792, 49.31, 1.9, .1], [2.530, 89.26, 2.0, .4], [14.845, 74.16, 2.1, .8], [15.345, 71.83, 3.0, .3], [0.675, 56.54, 2.2, .7], [0.153, 59.15, 2.3, .4], [0.945, 60.72, 2.4, 0], [1.430, 60.24, 2.7, .2], [1.907, 63.67, 3.4, .1],
  // Orión, Sírius, Prokyón, Býk, Blíženci, Povozník
  [5.919, 7.41, .5, 1], [5.242, -8.20, .1, 0], [5.419, 6.35, 1.6, 0], [5.533, -.30, 2.2, 0], [5.604, -1.20, 1.7, 0], [5.679, -1.94, 1.8, 0], [5.796, -9.67, 2.1, 0], [6.752, -16.72, -1.4, .1], [7.655, 5.22, .4, .4], [4.599, 16.51, .9, .9], [5.438, 28.61, 1.7, 0], [3.791, 24.11, 2.9, 0], [7.755, 28.03, 1.1, .7], [7.577, 31.89, 1.6, .2], [6.629, 16.40, 1.9, .2], [5.278, 46.00, .1, .5], [5.992, 44.95, 1.9, .2],
  // Lýra, Labuť, Orol, Pastier, Koruna, Panna, Lev, Škorpión, Pegas, Andromeda, Perzeus, Baran, Južná ryba
  [18.616, 38.78, 0, .1], [20.690, 45.28, 1.3, .1], [20.371, 40.26, 2.2, .4], [20.770, 33.97, 2.5, .6], [19.749, 45.13, 2.9, .1], [19.512, 27.96, 3.1, .7], [19.846, 8.87, .8, .3], [14.261, 19.18, 0, .9], [14.750, 27.07, 2.4, .7], [15.578, 26.71, 2.2, .1], [13.420, -11.16, 1.0, 0], [10.140, 11.97, 1.4, 0], [11.818, 14.57, 2.1, .2], [10.333, 19.84, 2.2, .7], [16.490, -26.43, 1.0, 1], [23.079, 15.21, 2.5, .1], [23.063, 28.08, 2.4, 1], [.220, 15.18, 2.8, 0], [.140, 29.09, 2.1, 0], [1.162, 35.62, 2.1, 1], [2.065, 42.33, 2.2, .8], [3.405, 49.86, 1.8, .4], [3.136, 40.96, 2.1, .1], [2.120, 23.46, 2.0, .8], [22.961, -29.62, 1.2, .1]];
