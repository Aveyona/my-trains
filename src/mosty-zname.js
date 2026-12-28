// Veľké mosty, ktorých tvar sa z terénu na brehoch nedá odhadnúť: skutočná výška vozovky a skutočné podpery.
// Poloha u je v metroch po osi mosta od bodu p (kladná v smere uhla), v je vzdialenosť do strany; výšky sú v m n. m.
const R = Math.PI / 180;
export const ZNAME = [
  // Most SNP: oblúk vozovky preložený výškami z laserového skenovania (149,6 – 152,3 m, rovnaké body ako LANA v kostoly.js, odchýlka do 0,2 m).
  // Presná výška platí po u = presne, odtiaľ vozovka klesá plynule do nájazdov.
  // Zavesený nosník má podpery len na brehoch: kotvenie v Petržalke, pylón a dva piliere na bratislavskej strane. Chodníky visia pri spodku nosníka.
  { p: [17.104613, 48.13667], uhol: -91.8, bok: 14, vrch: [160, 152.3], k: 5.7e-5, od: -58.5, do: 379, presne: 340, podpery: [-58.5, 325, 379], nosnik: 4.6, chodnik: 4.1, voda: [15, 325] },
];

/** poloha bodu hry v osi známeho mosta: [u, v] */
export function vOsi(Z, t, x, z) {
  const la = t.lat0 - z / t.ky, X = (t.lon0 + x / t.kx - Z.p[0]) * 111320 * Math.cos(Z.p[1] * R), Q = (Z.p[1] - la) * 111195, c = Math.cos(Z.uhol * R), s = Math.sin(Z.uhol * R);
  return [X * c + Q * s, Q * c - X * s];
}
/** známy most, po ktorom vedie cesta s bodmi B, a poloha u každého bodu z V; null = obyčajný most */
export function znamy(B, V, t) {
  for (const Z of ZNAME) {
    if (Math.abs(t.lon0 + B[0][0] / t.kx - Z.p[0]) > 0.03 || Math.abs(t.lat0 - B[0][1] / t.ky - Z.p[1]) > 0.02) continue;
    let a = 1e9, b = -1e9; for (const p of B) { const [u, v] = vOsi(Z, t, p[0], p[1]); if (Math.abs(v) < Z.bok) { a = Math.min(a, u); b = Math.max(b, u); } }
    if (a < Z.voda[0] && b > Z.voda[1]) return { Z, U: V.map((p) => vOsi(Z, t, p[0], p[1])[0]) };
  }
  return null;
}
/** výška známeho mosta v m n. m. v bode, kde sa naň napája iný most; null = bod na známom moste neleží */
export function naZnamom(t, x, z) {
  for (const Z of ZNAME) { const [u, v] = vOsi(Z, t, x, z); if (Math.abs(v) < Z.bok && u >= Z.od && u <= Z.do) return oblukVyska(Z, u); }
  return null;
}
/** výška vozovky známeho mosta v m n. m. a jej sklon v smere u */
export const oblukVyska = (Z, u) => Z.vrch[1] - Z.k * (u - Z.vrch[0]) ** 2;
export const oblukSklon = (Z, u) => -2 * Z.k * (u - Z.vrch[0]);
