// Vykládka na koľaji v areáli závodu, nie v stanici: misie s drevom do papierne Mondi SCP v Ružomberku (data/misie-mondi.json).
// Areál je zastávka mimo zoznamu staníc: má záporné číslo, preto ho hľadanie staníc, hlásenia, mapa ani server nevidia. Pozná ho len rozpis misie.
// Ďalší závod: riadok v AREALY a jeho misie v DO_AREALU. Cieľ misie v údajoch ostáva najbližšia stanica (server overuje polohu do 2,5 km od nej) a tovar musí mať vykládku v src/miesta-nakladky.js.
/** e = koľaj v areáli (vedľa nej má byť ďalšia, na nej stojí nakladací stroj), s = metre na nej, kde zastane rušeň, vozne sú za ním; lon, lat = to isté miesto × 1e7; m = koľko metrov je zo stanice; kam, z, pri = do vety; trolej = 1, keď je nad koľajou */
export const AREALY = {
  [-7]: { name: 'Mondi SCP Ružomberok', e: 14645, s: 420, lon: 193338650, lat: 490820111, m: 1800, kam: 'do papierne v Ružomberku', vNazve: /papiern/, z: 'z areálu papierne', pri: 'pri vykládke v papierni', co: 'Areál papierne', v: 'v areáli papierne', trolej: 0 },
  /* píla Rettenmeier: zem = strana koľaje (podľa jej metrov), na ktorej stojí stroj na spevnenej ploche, susedná koľaj je tu krátka; zac = čelo vlaku na začiatku misie, ktorá sa v areáli začína */
  [-8]: { name: 'Píla Liptovský Hrádok', e: 15609, s: 140, lon: 197252873, lat: 490335836, m: 780, kam: 'na pílu v Liptovskom Hrádku', vNazve: /píl/, z: 'z vlečky píly', pri: 'pri vykládke na píle', co: 'Areál píly', v: 'na vlečke píly', trolej: 0, zem: 1, zac: { e: 15609, s: 22, d: -1 } },
  /* staničné koľaje, na ktorých vlak od Liptova zmení smer, aby sa dostal na vlečku papierne: z hlavných koľají na ňu cesta nevedie */
  [-18]: { name: 'Ružomberok, koľaje pri vlečke', e: 14592, s: 70, lon: 193088089, lat: 490836142, m: 0, kam: 'na koľaje pri vlečke', vNazve: /koľaje pri vlečke/, z: 'z koľají pri vlečke', pri: 'na koľajach pri vlečke', co: 'Ružomberok, koľaje pri vlečke', v: 'na koľajach pri vlečke', trolej: 1 },
};
/** areál, v ktorom sa misia začína: vlak sa tam naloží a ide k prvej stanici */
const Z_AREALU = { hpil2: -8 };
export const arealZaciatku = (id) => Z_AREALU[id] || 0;
/** vlečka odbočuje opačným smerom, než z ktorého vlak príde: namiesto stanice zastaví na tomto mieste, zmení smer a na vlečku vozne tlačí */
const UVRAT = { hpil2: -18 };
const DO_AREALU = { hmon1: -7, hmon2: -7, hmon3: -7, hpil1: -8, hpil2: -7 };
/** číslo areálu, do ktorého misia vedie, 0 = končí v stanici */
export const arealMisie = (id) => DO_AREALU[id] || 0;
export const bezTroleja = (id) => [arealMisie(id), arealZaciatku(id)].some((n) => n && !AREALY[n].trolej);
export const arealStanica = (n) => { const A = AREALY[n]; return { name: A.name, lon: A.lon, lat: A.lat, halt: false, rz: 1435, x: 0, z: 0, on: [], areal: A }; };
export const jeNocnaZmena = (id) => id === 'hmon1', jePrekladka = (id) => id === 'hmon3';
/** Nočná zmena sa začína aj končí v tej istej stanici: tam do areálu a späť */
export const okruh = (st) => ({ ciel: st, s: 1, d: 3600, p: [{ k: 2 * st + 1, d: 0 }, { k: 2 * st + 1, d: 3600 }] });
const MIN = 60000;
/** do hotového rozpisu (po naplánovaní nakládky a vykládky) pridá areál ako miesto vykládky; cp.vlecka = číslo areálu */
export function doArealu(cp, id) {
  zArealu(cp, id); const st = arealMisie(id); if (!st) return cp; cp.vlecka = st; const { m } = AREALY[st], B = cp.body, z = B[B.length - 1], v = cp.prace.find((p) => p.typ === 'vykladka'), T = m / 5 * 1000; // vlečkou asi 18 km/h
  if (jeNocnaZmena(id)) { const t = B[0].od + T + MIN, od = t + 5 * MIN; B.splice(1, 0, { st, k: z.k, d: m, pr: t, od, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); z.pr = z.od = od + T + 3 * MIN; if (v) v.i = 1; }
  else if (UVRAT[id]) { cp.uvratna = UVRAT[id]; Object.assign(z, { st: cp.uvratna, zast: true, uvrat: true, okr: 250, od: z.pr + 4 * MIN }); B.push({ st, k: z.k ^ 1, d: z.d + m, pr: z.od + T + 2 * MIN, od: z.od + T + 2 * MIN, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  else { z.zast = false; z.od = z.pr; B.push({ st, k: z.k, d: z.d + m, pr: z.pr + T, od: z.pr + T, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  return cp;
}
/** misia sa začína v areáli: stanica, z ktorej mala ísť, je už len prejazd */
function zArealu(cp, id) {
  const st = arealZaciatku(id); if (!st) return; cp.zArealu = st; const { m } = AREALY[st], B = cp.body, a = B[0], T = m / 5 * 1000; for (const b of B) b.d += m; for (const p of cp.prace) if (p.i) p.i++;
  for (let i = 1; i < B.length; i++) { B[i].pr += T; B[i].od += T; } B.unshift({ ...a, st, d: 0, zast: true }); Object.assign(a, { pr: a.od + T, od: a.od + T, zast: false, stav: '' });
}
/** areál z rozpisu jazdy, pri ktorom vlak práve je a kde stroj stojí na zemi; null = stroj ide po susednej koľaji */
export function arealNaZemi(cp, st, x, z) { for (const n of cp ? [cp.zArealu, cp.vlecka] : []) if (n && AREALY[n].zem && Math.hypot(st[n].x - x, st[n].z - z) < 700) return AREALY[n]; return null; }

