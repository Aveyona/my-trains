// Grafika má tri stupne: Mobil, PC a PC Ultra. Stupeň mení len spôsob vykresľovania a koľko vecí hra drží v pamäti.
// Vzdialenosť generovania, počet stromov, ľudí, áut a ostatných objektov, dohľadnosť stromov a tiene sú samostatné nastavenia hráča a prepnutie stupňa ich nemení.
// Jediná výnimka: PC Ultra zvolenú vzdialenosť pri kreslení predĺži (dl). Uložená hodnota ostáva rovnaká pre všetky stupne aj hry.
import * as THREE from 'three';

/** pr = najväčšie rozlíšenie, grass a gr = tráva, tn a td = dosah a detail podrobných stromov, ai = vlakov naraz, ah = ako ďaleko vopred sa stavia trať, aa = vyhladenie hrán, dl = koľkokrát ďalej než zvolená vzdialenosť sa kreslí */
export const QUAL = {
  low: { name: 'Mobil', pr: 1, grass: 0, gr: 2, tn: 45, td: 0.45, ai: 2, ah: 1400, aa: false },
  full: { name: 'PC', pr: 2, grass: 12, gr: 3, tn: 185, td: 1, ai: 8, ah: 4200, aa: true },
  ultra: { name: 'PC Ultra', pr: 2, grass: 12, gr: 3, tn: 350, td: 1, ai: 12, ah: 5600, aa: true, dl: 1.6 },
};
/** Čo má navyše len PC Ultra a dá sa vypnúť po jednom: [kľúč, názov, čo robí, koľko FPS uberá]. Ukladajú sa len vypnuté (kľúč ultraVyp), nové vylepšenie je preto samo zapnuté.
 *  Ďalšie vylepšenie stačí pridať sem a v main.js sa ho opýtať cez navyse('kľúč'). */
export const ULTRA = [
  ['dial', 'Dlhšia vzdialenosť', 'Domy, stromy a stanice vidno 1,6-krát ďalej.', 2],
  ['stromy', 'Podrobné stromy ďalej', 'Stromy s konármi a listami do 350 m namiesto 185 m.', 2],
  ['vlaky', 'Viac vlakov naraz', 'Okolo teba jazdí až 12 vlakov namiesto 8. Poznať to vo veľkých staniciach.', 1],
  ['povrch', 'Jemné povrchy a domy', 'Omietka, okná, štrk, tráva a cesty zblízka plastickejšie.', 1],
  ['kuty', 'Tmavé kúty', 'Jemný tieň pod vozňami, strechami a pri múroch.', 1],
  ['ziara', 'Žiara svetiel', 'Lampy, návestidlá a reflektory v noci žiaria do okolia.', 1],
  ['odraz', 'Odrazy na mokrej zemi', 'Po daždi sa v mlákach a na nástupišti odráža okolie.', 1],
  ['kabina', 'Tiene v kabíne', 'V novej kabíne vrhá slnko a svetlo z okien tiene na pult a steny.', 1],
  ['ludia', 'Podrobnejší ľudia', 'Zblízka jemnejšie telo, prsty a látky.', 0],
  ['oblaky', 'Ostrejšie oblaky', 'Oblaky a ich okraje sú jemnejšie.', 0],
  ['prasenie', 'Prášenie snehu', 'Za kolesami vlakov sa v zime víri sneh.', 0],
];
export const UBERA = ['FPS takmer nemení', 'Uberá málo FPS', 'Uberá najviac FPS'];
/** vypnuté vylepšenia ako množina kľúčov */
export const nacitajVypnute = (store) => { const v = store.get('ultraVyp', null); return new Set((Array.isArray(v) ? v : []).filter((k) => ULTRA.some((u) => u[0] === k))); };
/** vlastnosti stupňa po odobratí vypnutých vylepšení */
export function vlastnosti(q, vyp) { const Q = { ...QUAL[q] }; if (q !== 'ultra') return Q; const P = QUAL.full; if (vyp.has('dial')) { Q.dl = 1; Q.ah = P.ah; } if (vyp.has('stromy')) Q.tn = P.tn; if (vyp.has('vlaky')) Q.ai = P.ai; return Q; }
/** prvé nastavenie podľa zariadenia (telefón, slabší počítač, počítač): q = stupeň, d = vzdialenosť v m, s = počet stromov, l = ľudí, a = áut, o = ostatných objektov v %, t = tiene */
/** Počet stromov: 100 % na posuvníku je plný les, teda tento násobok základnej hustoty. Do 1.0.35 sa tá istá hustota volala 200 % (majiteľ 2. 1. 2027: „nastavenie lesa daj 100 %“), uložené hodnoty sa raz prepočítajú v nacitajStupen. */
export const STROMY_NASOBOK = 2;
export const ZAKLAD = { low: { q: 'low', d: 800, s: 27.5, l: 40, a: 30, o: 30, t: 'vyp' }, mid: { q: 'low', d: 1300, s: 45, l: 60, a: 50, o: 50, t: 'norm' }, full: { q: 'full', d: 2600, s: 62.5, l: 100, a: 100, o: 100, t: 'norm' } };
// čo znamenali bývalé stupne, kým vzdialenosť a stromy patrili k nim
const BYVALE = { ...ZAKLAD, high: { ...ZAKLAD.full, q: 'full', d: 1900, s: 57.5, t: 'norm' }, ultra: { ...ZAKLAD.full, q: 'ultra', a: 145, d: 4000, s: 90, t: 'norm' } };

// nastavenia z karty Grafika: na mobile a tablete sa ukladajú pod vlastnými kľúčmi, takže zmena na jednom druhu zariadenia druhý nezmení
/** Podrobná diaľka (stromy na vzdialených kopcoch aj na Mobile, jemnejšie kopce, kresba trávy a skál v diaľke): predvolená hodnota prepínača v karte Grafika, 1 = zapnutá, 0 = vypnutá. Mení sa len tu.
 *  Každá hra si ju pamätá zvlášť (majiteľ 2. 1. 2027: v lietadlách predvolene zapnutá, vo vlakoch vypnutá), preto má vlastný kľúč a neprenáša sa mostíkom medzi adresami hier. */
export const PODROBNA_DIALKA = { trains: 0, planes: 1 };
export const dialkaHry = (hra) => (hra === 'planes' ? ['podDialP', PODROBNA_DIALKA.planes] : ['podDial', PODROBNA_DIALKA.trains]);
const GRAFIKA = new Set(['detaily', 'vlastne', 'tiene', 'ostrost', 'stromyD', 'kyvanie', 'noc', 'ultraVyp', 'hladke', 'podDial', 'podDialP', 'jednModely']);
/** Obalí úložisko nastavení. mobil = mobil alebo tablet, prevezmi = doterajšie nastavenia vznikli určite na ňom, preto si ich pri prvom spustení nechá; inak začne predvolenými pre mobil. */
export function skladNastaveni(store, mobil, prevezmi) {
  if (!mobil) return store; const k = (n) => (GRAFIKA.has(n) ? 'mob_' + n : n);
  if (prevezmi && store.get('mob_detaily', null) === null) for (const n of GRAFIKA) { const v = store.get(n, null); if (v !== null) store.set(k(n), v); }
  return { get: (n, d) => store.get(k(n), d), set: (n, v) => store.set(k(n), v) };
}

/** posuvníky počtov: [názov prvku, kľúč, najviac %] */
export const POCTY = [['stromy', 's', 100], ['ludia', 'l', 100], ['auta', 'a', 150], ['objekty', 'o', 100]];
const cislo = (v, z) => (typeof v === 'number' && v >= 0 ? v : z);
/** Uložené nastavenie { q, d, s, l, a, o }. Bývalé voľby Automaticky, Tablet a slabší PC a Vlastná prevedie na najbližší stupeň a hráčovi nechá vzdialenosť, stromy aj tiene, aké mal. */
export function nacitajStupen(store, zar) {
  const u = store.get('detaily', 'auto'), B = BYVALE[u] || ZAKLAD[zar], v = store.get('vlastne', null) || {}; if (v.on && v.sv !== 2 && v.s >= 0) { v.s = Math.min(100, v.s / STROMY_NASOBOK); v.sv = 2; store.set('vlastne', v); } /* stará stupnica do 200 %: prepočíta sa raz, značka sv cestuje s hodnotou aj cez mostík medzi adresami hier */ const o = { q: B.q, on: 1, d: v.on && +v.d > 0 ? +v.d : B.d, s: v.on && v.s >= 0 ? +v.s : B.s, l: cislo(v.l, B.l), a: cislo(v.a, B.a), o: cislo(v.o, B.o) };
  if (u !== o.q) store.set('detaily', o.q); if (!v.on) ulozPocty(store, o); if (!['vyp', 'niz', 'norm'].includes(store.get('tiene', ''))) store.set('tiene', B.t); return o;
}
export const ulozPocty = (store, { d, s, l, a, o }) => store.set('vlastne', { on: 1, sv: 2, d, s, l, a, o });
/** V pretekoch jazdí na cestách u všetkých hráčov rovnako veľa áut, nech má každý na priecestiach rovnaké podmienky. */
export const AUTA_PRETEKY = 30;
/** Vzdialenosť, do akej sa naozaj kreslí: d = posuvník hráča, q = stupeň alebo jeho vlastnosti. Hra postavená na tomto engine ju môže zväčšiť poľom MYTN_HRA.vzdialenost (docs/engine.md). Len sa počíta, nikdy sa neukladá. Strop: ďalej už nesiaha podrobná mapa okolia. */
export const DOHLAD_NAJ = 7000;
export function dohladStupna(d, q, hra = globalThis.MYTN_HRA) { const h = +(hra && hra.vzdialenost) || 1; return Math.max(d, Math.min(DOHLAD_NAJ, Math.round(d * ((typeof q === 'string' ? QUAL[q] : q).dl || 1) * Math.max(1, Math.min(4, h)) / 10) * 10)); }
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
