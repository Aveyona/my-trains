// Vykládka na koľaji v areáli závodu, nie v stanici: misie s drevom do papierne Mondi SCP v Ružomberku (data/misie-mondi.json).
// Areál je zastávka mimo zoznamu staníc: má záporné číslo, preto ho hľadanie staníc, hlásenia, mapa ani server nevidia. Pozná ho len rozpis misie.
// Ďalší závod: riadok v AREALY a jeho misie v DO_AREALU. Cieľ misie v údajoch ostáva najbližšia stanica (server overuje polohu do 2,5 km od nej) a tovar musí mať vykládku v src/miesta-nakladky.js.
/** e = koľaj v areáli (vedľa nej má byť ďalšia, na nej stojí nakladací stroj), s = metre na nej, kde zastane rušeň, vozne sú za ním; lon, lat = to isté miesto × 1e7; m = koľko metrov je zo stanice; kam, z, pri = do vety; trolej = 1, keď je nad koľajou */
export const AREALY = {
  [-7]: { name: 'Mondi SCP Ružomberok', e: 14645, s: 420, lon: 193338650, lat: 490820111, m: 1800, kam: 'do papierne v Ružomberku', vNazve: /papiern/, z: 'z areálu papierne', pri: 'pri vykládke v papierni', co: 'Areál papierne', v: 'v areáli papierne', trolej: 0 },
  // most na trati do Spišského Podhradia (src/rampova.js): vlak zo stanice odíde opačným smerom, vozne aj so žeriavom ide pred rušňom
  [-57]: { name: 'Most pri Spišských Vlachoch', e: 18067, s: 550, lon: 208030413, lat: 489394275, m: 810, r: 25, kam: 'k mostu pri Spišských Vlachoch', vNazve: /most/, z: 'od mosta', pri: 'na druhom konci mosta', co: 'Most', v: 'na druhom konci nového mosta', trolej: 0 },
  [-58]: { name: 'Spišské Vlachy, koľaj na zmenu smeru', k: -57, e: 18103, s: 170, lon: 207992960, lat: 489331161, m: 440, r: 45, kam: 'na koľaj, kde sa mení smer', vNazve: /$^/, z: 'zo stanice', pri: 'v Spišských Vlachoch, kde sa mení smer', co: 'Zmena smeru', v: 'na koľaji, kde sa mení smer', trolej: 1 },
};
const DO_AREALU = { hram1: -57,  hmon1: -7, hmon2: -7, hmon3: -7 };
/** číslo areálu, do ktorého misia vedie, 0 = končí v stanici */
export const arealMisie = (id) => DO_AREALU[id] || 0;
export const bezTroleja = (id) => !!arealMisie(id) && !AREALY[arealMisie(id)].trolej;
export const arealStanica = (n) => { const A = AREALY[n]; return { name: A.name, lon: A.lon, lat: A.lat, halt: false, rz: 1435, x: 0, z: 0, on: [], areal: A }; };
export const jeNocnaZmena = (id) => id === 'hmon1', jePrekladka = (id) => id === 'hmon3';
/** Nočná zmena sa začína aj končí v tej istej stanici: tam do areálu a späť */
export const okruh = (st) => ({ ciel: st, s: 1, d: 3600, p: [{ k: 2 * st + 1, d: 0 }, { k: 2 * st + 1, d: 3600 }] });
const MIN = 60000;
/** do hotového rozpisu (po naplánovaní nakládky a vykládky) pridá areál ako miesto vykládky; cp.vlecka = číslo areálu */
export function doArealu(cp, id) {
  const st = arealMisie(id); if (!st) return cp; cp.vlecka = st; const { m } = AREALY[st], B = cp.body, z = B[B.length - 1], v = cp.prace.find((p) => p.typ === 'vykladka'), T = m / 5 * 1000; // vlečkou asi 18 km/h
  if (st === -57) { const o = AREALY[-58].m, C = (a) => a / 3 * 1000 + MIN, p = (q, d, t, x) => ({ st: q, k: z.k, d, pr: t, od: t, zast: true, stav: '', musi: 1, okr: AREALY[q].r, ...x }); B.pop(); /* koľaj na zmenu smeru je už v stanici */ B.push(p(-58, z.d + o, z.pr + C(o), { uvrat: true }), p(-57, z.d + o + m, z.pr + C(o) + C(m) + 6 * MIN)); if (v) v.i = B.length - 1; return cp; }
  if (jeNocnaZmena(id)) { const t = B[0].od + T + MIN, od = t + 5 * MIN; B.splice(1, 0, { st, k: z.k, d: m, pr: t, od, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); z.pr = z.od = od + T + 3 * MIN; if (v) v.i = 1; }
  else { z.zast = false; z.od = z.pr; B.push({ st, k: z.k, d: z.d + m, pr: z.pr + T, od: z.pr + T, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  return cp;
}
/** čo výpravca povie po zastavení v areáli, z ktorého sa ide ďalej; b = práve dosiahnutá zastávka, dalej = nasledujúca */
export const spravaArealu = (A, dalej) => (!A.k ? ' Po vyložení pôjdete s prázdnymi vozňami späť do stanice. Vlak tu mení smer, prejdite potom na druhé stanovište.' : ` Vlak tu mení smer. Prejdite na druhé stanovište a ${dalej && dalej.areal ? 'krokom zatlačte vozne na vlečku k silu.' : 'vráťte prázdne vozne do stanice.'}`);
