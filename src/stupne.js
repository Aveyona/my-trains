// Grafika má tri stupne: Mobil, PC a PC Ultra. Stupeň mení len spôsob vykresľovania a koľko vecí hra drží v pamäti.
// Vzdialenosť generovania, počet stromov, ich dohľadnosť a tiene sú samostatné nastavenia hráča a prepnutie stupňa ich nemení.
import * as THREE from 'three';

/** pr = najväčšie rozlíšenie, grass a gr = tráva, tn a td = dosah a detail podrobných stromov, cars a ai = áut a vlakov naraz, ah = ako ďaleko vopred sa stavia trať, aa = vyhladenie hrán */
export const QUAL = {
  low: { name: 'Mobil', pr: 1, grass: 0, gr: 2, tn: 45, td: 0.45, cars: 35, ai: 2, ah: 1400, aa: false },
  full: { name: 'PC', pr: 2, grass: 12, gr: 3, tn: 185, td: 1, cars: 150, ai: 8, ah: 4200, aa: true },
  ultra: { name: 'PC Ultra', pr: 2, grass: 12, gr: 3, tn: 350, td: 1, cars: 220, ai: 12, ah: 5600, aa: true },
};
/** prvé nastavenie podľa zariadenia (telefón, slabší počítač, počítač): q = stupeň, d = vzdialenosť v m, s = počet stromov v %, t = tiene */
export const ZAKLAD = { low: { q: 'low', d: 800, s: 55, t: 'vyp' }, mid: { q: 'low', d: 1300, s: 90, t: 'norm' }, full: { q: 'full', d: 2600, s: 125, t: 'norm' } };
// čo znamenali bývalé stupne, kým vzdialenosť a stromy patrili k nim
const BYVALE = { ...ZAKLAD, high: { q: 'full', d: 1900, s: 115, t: 'norm' }, ultra: { q: 'ultra', d: 4000, s: 180, t: 'norm' } };

/** Uložené nastavenie { q, d, s }. Bývalé voľby Automaticky, Tablet a slabší PC a Vlastná prevedie na najbližší stupeň a hráčovi nechá vzdialenosť, stromy aj tiene, aké mal. */
export function nacitajStupen(store, zar) {
  const u = store.get('detaily', 'auto'), B = BYVALE[u] || ZAKLAD[zar], v = store.get('vlastne', null) || {}, o = { q: B.q, on: 1, d: v.on && +v.d > 0 ? +v.d : B.d, s: v.on && v.s >= 0 ? +v.s : B.s };
  if (u !== o.q) store.set('detaily', o.q); if (!v.on) store.set('vlastne', { on: 1, d: o.d, s: o.s }); if (!['vyp', 'niz', 'norm'].includes(store.get('tiene', ''))) store.set('tiene', B.t); return o;
}
/** dokiaľ sa stavia trať a stanice: závisí len od vzdialenosti, ktorú si hráč zvolil */
export const dohladTrate = (d) => Math.min(d + 200, Math.max(1700, d * 0.65));

/** Hory do diaľky sú jedna sieť. Na Mobile sa z nej kreslí každý druhý bod, teda štvrtina trojuholníkov; obrys kopcov sa na malej obrazovke nezmení. */
export function hory(o, N, riedke) {
  const g = o.geometry, S = o.userData.siete || (o.userData.siete = { 1: g.index }), k = riedke ? 2 : 1;
  if (!S[k]) { const I = new Uint32Array(((N - 1) / k) ** 2 * 6); let n = 0; for (let j = 0; j < N - 1; j += k) for (let i = 0; i < N - 1; i += k) { const a = j * N + i, b = a + k * N; I[n++] = a; I[n++] = b; I[n++] = a + k; I[n++] = a + k; I[n++] = b; I[n++] = b + k; } S[k] = new THREE.BufferAttribute(I, 1); }
  if (g.index !== S[k]) g.setIndex(S[k]);
}

/** Podval je kváder v štrku: spodok nikdy nevidno, na Mobile sa vynechajú aj konce. Vo veľkej stanici ich je naraz aj 30-tisíc. */
export function podvaly(g, lahke) {
  const S = g.userData.strany || (g.userData.strany = Array.from(g.index.array)), k = lahke ? [2, 4, 5] : [0, 1, 2, 4, 5]; /* poradie stien v BoxGeometry: +x, -x, +y, -y, +z, -z */
  if (g.index.count !== k.length * 6) g.setIndex(k.flatMap((i) => S.slice(i * 6, i * 6 + 6)));
}
