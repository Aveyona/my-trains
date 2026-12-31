// Vykládka na koľaji v areáli závodu, nie v stanici: misie s drevom do papierne Mondi SCP v Ružomberku (data/misie-mondi.json).
// Areál je zastávka mimo zoznamu staníc: má záporné číslo, preto ho hľadanie staníc, hlásenia, mapa ani server nevidia. Pozná ho len rozpis misie.
// Ďalší závod: riadok v AREALY a jeho misie v DO_AREALU. Cieľ misie v údajoch ostáva najbližšia stanica (server overuje polohu do 2,5 km od nej) a tovar musí mať vykládku v src/miesta-nakladky.js.
/** e = koľaj v areáli (vedľa nej má byť ďalšia, na nej stojí nakladací stroj), s = metre na nej, kde zastane rušeň, vozne sú za ním; lon, lat = to isté miesto × 1e7; m = koľko metrov je zo stanice; kam, z, pri = do vety; trolej = 1, keď je nad koľajou */
export const AREALY = {
  // Chemosvit vo Svite: továreň je na slepej vlečke, z koľaje pri hale na fólie sa ide len na východ cez zhlavie stanice. Pri tlačení stojí na mieste čelo vozňov a rušeň je o dĺžku vlaku ďalej
  [-11]: { name: 'Chemosvit Svit', e: 16512, s: 40, lon: 201805196, lat: 490580699, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri silách', trolej: 0 },
  [-12]: { name: 'Chemosvit Svit', e: 16511, s: 22, lon: 201788582, lat: 490579157, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri hale na fólie', trolej: 0 },
  [-13]: { name: 'Svit, východné zhlavie', e: 16636, s: 262, lon: 202093003, lat: 490619891, m: 900, obrat: 1, kam: '', z: 'zo zhlavia stanice Svit', pri: 'za stanicou Svit', co: 'Východné zhlavie stanice Svit', v: 'za stanicou Svit', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 1 },
  // Kovohuty Krompachy: na vlečku sa ide dopredu len od Margecian, preto sa na jej konci (−31) mení smer. K peci (−32) vedie slepá koľaj, vozne sa na ňu tlačia. −33 = pred vozňami, ktoré uviazli medzi hutou a stanicou
  [-31]: { name: 'Kovohuty Krompachy', e: 18322, s: 215, lon: 208718213, lat: 489216661, m: 1100, kam: 'do huty v Krompachoch', vNazve: /^$/, z: 'z areálu huty', pri: 'na konci vlečky v hute', co: 'Areál huty', v: 'v areáli huty', veta: 'Zastavil si na konci vlečky.', trolej: 0 },
  [-32]: { name: 'Kovohuty Krompachy', e: 18305, s: 112, lon: 208783077, lat: 489220127, m: 500, okr: 150, kam: 'k peci', vNazve: /^$/, z: 'z areálu huty', pri: 'pri peci v areáli huty', co: 'Areál huty', v: 'v areáli huty pri peci', trolej: 0 },
  [-33]: { name: 'Kovohuty Krompachy', e: 18306, s: 14, lon: 208762220, lat: 489221110, m: 450, okr: 150, spoj: 1, kam: '', vNazve: /^$/, z: 'z areálu huty', pri: 'pri uviaznutých vozňoch', co: 'Areál huty', v: 'v areáli huty pri uviaznutých vozňoch', veta: 'Pred vagónmi stoja vozne s meďou.', trolej: 0 },
  [-7]: { name: 'Mondi SCP Ružomberok', e: 14645, s: 420, lon: 193338650, lat: 490820111, m: 1800, kam: 'do papierne v Ružomberku', vNazve: /papiern/, z: 'z areálu papierne', pri: 'pri vykládke v papierni', co: 'Areál papierne', v: 'v areáli papierne', trolej: 0 },
};
const DO_AREALU = { hmon1: -7, hmon2: -7, hmon3: -7, hsvi1: -11, hsvi2: -12, hkro1: -31, hkro2: -32, hkro3: -31 };
const BEZ_TROLEJA = new Set(['hsvi3']); /* začína v areáli, cieľ má v stanici */
/** číslo areálu, do ktorého misia vedie, 0 = končí v stanici */
export const arealMisie = (id) => DO_AREALU[id] || 0;
export const bezTroleja = (id) => BEZ_TROLEJA.has(id) || !!arealMisie(id) && !AREALY[arealMisie(id)].trolej;
export const arealStanica = (n) => { const A = AREALY[n]; return { name: A.name, lon: A.lon, lat: A.lat, halt: false, rz: 1435, x: 0, z: 0, on: [], areal: { ...A, n: +n } }; };
export const jeNocnaZmena = (id) => id === 'hmon1', jePrekladka = (id) => id === 'hmon3';
/** Nočná zmena sa začína aj končí v tej istej stanici: tam do areálu a späť */
export const okruh = (st) => ({ ciel: st, s: 1, d: 3600, p: [{ k: 2 * st + 1, d: 0 }, { k: 2 * st + 1, d: 3600 }] });
const MIN = 60000;
/** do hotového rozpisu (po naplánovaní nakládky a vykládky) pridá areál ako miesto vykládky; cp.vlecka = číslo areálu */
export function doArealu(cp, id) {
  const st = arealMisie(id); if (id === 'hsvi3') return zAreal(cp, -12, -13); if (!st) return cp; cp.vlecka = st; cp.miesta = [st]; if (id === 'hsvi1') obratZa(cp, -13); if (id === 'hkro2') obratZa(cp, -31, 1); const { m } = AREALY[st], B = cp.body, z = B[B.length - 1], v = cp.prace.find((p) => p.typ === 'vykladka'), T = m / 5 * 1000; // vlečkou asi 18 km/h
  if (jeNocnaZmena(id)) { const t = B[0].od + T + MIN, od = t + 5 * MIN; B.splice(1, 0, { st, k: z.k, d: m, pr: t, od, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); z.pr = z.od = od + T + 3 * MIN; if (v) v.i = 1; }
  else { if (!z.uvrat) { z.zast = false; z.od = z.pr; } B.push({ st, k: z.k, d: z.d + m, pr: z.od + T, od: z.od + T, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  if (id === 'hkro3') { const k = B.length - 1, v3 = B[k], T3 = v3.pr + 5 * MIN; Object.assign(v3, { od: T3, uvrat: true, musi: 1 }); cp.miesta.push(-33); cp.potom = 'Potom prejdite na druhé stanovište a pomaly cúvajte k vozňom s meďou, ktoré uviazli medzi hutou a stanicou.'; B.push({ st: -33, k: z.k, d: v3.d + AREALY[-33].m, pr: T3 + 3 * MIN, od: T3 + 5 * MIN, zast: true, stav: '', okr: 150, musi: 1 }, { ...z, d: v3.d + 1500, pr: T3 + 10 * MIN, od: T3 + 10 * MIN, zast: true, stav: '', okr: 300 }); }
  return cp;
}
/** za poslednú stanicu rozpisu pridá miesto, kde vlak zmení smer: do areálu sa vozne tlačia späť */
function obratZa(cp, n, konc = 0) { const B = cp.body, z = B[B.length - 1], m = AREALY[n].m, pr = z.pr + m / 8 * 1000; z.zast = false; z.od = z.pr; B.push({ st: n, k: z.k, d: z.d + m, pr, od: pr + 2 * MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); if (konc) cp.obrat = n; cp.miesta.push(n); for (const p of cp.prace) if (p.typ === 'vykladka') p.i = B.length - 1; }
/** misia sa začína v areáli n: vlak sa tam naloží, vytlačí vozne na zhlavie o a odtiaľ ide opačným smerom po trase */
function zAreal(cp, n, o) {
  const B = cp.body, z = B[0], d = AREALY[n].m, T = d / 4 * 1000 + 2 * MIN; cp.miesta = [n, o]; cp.zaciatok = n; for (const b of B.slice(1)) { b.d += d + AREALY[o].m; b.pr += T + 2 * MIN; b.od += T + 2 * MIN; }
  B.splice(0, 1, { ...z, st: n, uvrat: true }, { st: o, k: z.k, d, pr: z.od + T, od: z.od + T + MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }, { st: z.st, k: z.k, d: d + AREALY[o].m, pr: z.od + T + 2 * MIN, od: z.od + T + 2 * MIN, zast: false, stav: '' }); for (const p of cp.prace) if (p.i > 0) p.i += 2; return cp;
}
