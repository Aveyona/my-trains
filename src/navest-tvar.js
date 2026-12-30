// Druhy návestidiel podľa predpisu ŽSR Ž 1: farba stožiara, počet a poradie svetiel. Používa ich model (src/world.js) aj svietenie (src/navestidla.js).
// Hlavné: červeno-biele pásy. Oddielové návestidlo automatického bloku: biely stožiar. Zriaďovacie: modro-biele pásy. Samostatná predzvesť: sivý stožiar a biela tabuľa s dvoma šípmi.
export const SVETLA = { z: 0xffb21e, g: 0x3dff7a, c: 0xff2a1a, b: 0xf4f6ff, m: 0x2f6cff }, ZHAS = { z: 0x6e4a14, g: 0x1c4a30, c: 0x6b1a14, b: 0x5d6266, m: 0x23364f };
/** autoblok sa označuje kilometrickou polohou, na dvojkoľajnej trati s číslom koľaje: 1-2537, 2-115/2-116, 2371 */
export const jeAutoblok = (ref) => /^(\d-\d{2,}|\d{3,})/.test(ref || '');
const T = {}; const typ = (k, sv, y, z, stl) => (T[k] = { k, sv, y0: y + (sv.length - 1) * 0.28, zakl: z, stl });
typ('vchod', 'zgcbz', 4.54, 2, 'cb'); typ('hlavne', 'zgcb', 4.54, 2, 'cb'); typ('oddiel', 'zgc', 4.54, 2, 'cb'); typ('blok', 'zgc', 4.54, 1, 'b'); typ('predzvest', 'zg', 4.54, 0, 's'); typ('nizke', 'zgcb', 0.5, 2, ''); typ('posun', 'bm', 3.32, 1, 'mb'); typ('nizkyposun', 'bm', 0.22, 1, '');
/** s = { kind, dwarf, ref }; sv = svetlá zhora nadol, zakl = ktoré svieti, keď o návestidle nikto nežiada; y0 = výška horného svetla nad koľajnicou */
export function tvarNav(s) {
  if (s.kind === 'd') return T.predzvest; if (s.kind === 's') return s.dwarf ? T.nizkyposun : T.posun; if (s.dwarf) return T.nizke; const r = s.ref || '';
  return jeAutoblok(r) ? T.blok : /^\d*[A-Za-zŠ]?[LS]o/.test(r) ? T.oddiel : /^\d*[a-zŠ]?[LS](c.*)?$/.test(r) ? T.vchod : T.hlavne;
}
export const vyskaSvetla = (t, j) => t.y0 - j * 0.28;
/** ktoré svetlo ukáže stav Stoj, Výstraha alebo Voľno */
export const svetloStavu = (t, stav) => (stav === 'stoj' ? Math.max(0, t.sv.indexOf('c')) : stav === 'vystraha' ? 0 : 1);
/** vzdialenostné upozorňovadlá pred predzvesťou podľa rýchlosti trate: [počet, rozostup v metroch] */
export const upozornovadla = (v) => (v <= 60 ? [3, 75] : v <= 100 ? [4, 75] : [4, 100]);
