// Vykládka na koľaji v areáli závodu, nie v stanici: misie s drevom do papierne Mondi SCP v Ružomberku (data/misie-mondi.json).
// Areál je zastávka mimo zoznamu staníc: má záporné číslo, preto ho hľadanie staníc, hlásenia, mapa ani server nevidia. Pozná ho len rozpis misie.
// Ďalší závod: riadok v AREALY a jeho misie v DO_AREALU. Cieľ misie v údajoch ostáva najbližšia stanica (server overuje polohu do 2,5 km od nej) a tovar musí mať vykládku v src/miesta-nakladky.js.
/** e = koľaj v areáli (vedľa nej má byť ďalšia, na nej stojí nakladací stroj), s = metre na nej, kde zastane rušeň, vozne sú za ním; lon, lat = to isté miesto × 1e7; m = koľko metrov je zo stanice; kam, z, pri = do vety; trolej = 1, keď je nad koľajou */
export const AREALY = {
  // Chemosvit vo Svite: továreň je na slepej vlečke, z koľaje pri hale na fólie sa ide len na východ cez zhlavie stanice. Pri tlačení stojí na mieste čelo vozňov a rušeň je o dĺžku vlaku ďalej
  [-11]: { name: 'Chemosvit Svit', e: 16512, s: 40, lon: 201805196, lat: 490580699, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri silách', trolej: 0 },
  [-12]: { name: 'Chemosvit Svit', e: 16511, s: 22, lon: 201788582, lat: 490579157, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri hale na fólie', trolej: 0 },
  [-13]: { name: 'Svit, východné zhlavie', e: 16636, s: 262, lon: 202093003, lat: 490619891, m: 900, obrat: 1, kam: '', z: 'zo zhlavia stanice Svit', pri: 'za stanicou Svit', co: 'Východné zhlavie stanice Svit', v: 'za stanicou Svit', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 1 },
  // Stará stanica Kostoľany nad Hornádom: vlečky k rampe aj ku šrotu sa otvárajú len na juh, na výťažnú koľaj, kde vlak mení smer. d = smer rušňa na začiatku misie, r = z akej diaľky v metroch sa zastavenie ráta (celý vlak musí byť za výhybkou)
  [-561]: { name: 'Kostoľany, rampa', e: 19303, s: 5, d: 1, lon: 212435627, lat: 487950059, m: 910, kam: 'na starú stanicu', vNazve: /./, z: 'od rampy', pri: 'pri rampe', co: 'Rampa na starej stanici', v: 'pri rampe na starej stanici', trolej: 0 },
  [-562]: { name: 'Kostoľany, šrotovisko', e: 19293, s: 82, d: 1, lon: 212432102, lat: 487951079, m: 920, kam: 'na starú stanicu', vNazve: /./, z: 'zo šrotoviska', pri: 'pri šrote', co: 'Šrotovisko na starej stanici', v: 'pri šrotovisku na starej stanici', trolej: 0 },
  [-563]: { name: 'Kostoľany, výťažná koľaj', e: 19275, s: 165, r: 80, lon: 212454340, lat: 487872457, m: 960, obrat: 1, kam: '', z: 'z výťažnej koľaje', pri: 'na výťažnej koľaji', co: 'Výťažná koľaj', v: 'na výťažnej koľaji pri Kostoľanoch', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 0 },
  [-564]: { name: 'Stará stanica Kostoľany', e: 19301, s: 30, lon: 212429135, lat: 487958438, m: 1010, kam: 'na starú stanicu', vNazve: /./, z: 'od rampy', pri: 'pri rampe', co: 'Rampa na starej stanici', v: 'pri rampe na starej stanici', trolej: 0 },
  [-7]: { name: 'Mondi SCP Ružomberok', e: 14645, s: 420, lon: 193338650, lat: 490820111, m: 1800, kam: 'do papierne v Ružomberku', vNazve: /papiern/, z: 'z areálu papierne', pri: 'pri vykládke v papierni', co: 'Areál papierne', v: 'v areáli papierne', trolej: 0 },
};
const DO_AREALU = { hmon1: -7, hmon2: -7, hmon3: -7, hsvi1: -11, hsvi2: -12, hkos3: -564 };
const BEZ_TROLEJA = new Set(['hsvi3', 'hkos1', 'hkos2']); /* začína v areáli, cieľ má v stanici */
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
  const st = arealMisie(id); if (id === 'hsvi3') return zAreal(cp, -12, -13); if (id === 'hkos1' || id === 'hkos2') return zKostolian(cp, id); if (id === 'hkos3') return doKostolian(cp); if (!st) return cp; cp.vlecka = st; cp.miesta = [st]; if (id === 'hsvi1') obratZa(cp, -13); const { m } = AREALY[st], B = cp.body, z = B[B.length - 1], v = cp.prace.find((p) => p.typ === 'vykladka'), T = m / 5 * 1000; // vlečkou asi 18 km/h
  if (jeNocnaZmena(id)) { const t = B[0].od + T + MIN, od = t + 5 * MIN; B.splice(1, 0, { st, k: z.k, d: m, pr: t, od, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); z.pr = z.od = od + T + 3 * MIN; if (v) v.i = 1; }
  else { if (!z.uvrat) { z.zast = false; z.od = z.pr; } B.push({ st, k: z.k, d: z.d + m, pr: z.od + T, od: z.od + T, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  return cp;
}
/** za poslednú stanicu rozpisu pridá miesto, kde vlak zmení smer: do areálu sa vozne tlačia späť */
function obratZa(cp, n) { const B = cp.body, z = B[B.length - 1], m = AREALY[n].m, pr = z.pr + m / 8 * 1000; z.zast = false; z.od = z.pr; B.push({ st: n, k: z.k, d: z.d + m, pr, od: pr + 2 * MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); cp.miesta.push(n); for (const p of cp.prace) if (p.typ === 'vykladka') p.i = B.length - 1; }
/** misia sa začína v areáli n: vlak sa tam naloží, vytlačí vozne na zhlavie o a odtiaľ ide opačným smerom po trase */
function zAreal(cp, n, o) {
  const B = cp.body, z = B[0], d = AREALY[n].m, T = d / 4 * 1000 + 2 * MIN; cp.miesta = [n, o]; cp.zaciatok = n; for (const b of B.slice(1)) { b.d += d + AREALY[o].m; b.pr += T + 2 * MIN; b.od += T + 2 * MIN; }
  B.splice(0, 1, { ...z, st: n, uvrat: true }, { st: o, k: z.k, d, pr: z.od + T, od: z.od + T + MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }, { st: z.st, k: z.k, d: d + AREALY[o].m, pr: z.od + T + 2 * MIN, od: z.od + T + 2 * MIN, zast: false, stav: '' }); for (const p of cp.prace) if (p.i > 0) p.i += 2; return cp;
}
/** stará stanica Kostoľany: vlak vyjde na výťažnú koľaj a tam zmení smer; do Hanisky mení smer ešte raz v stanici. Prácu pri rampe a pri šrote vedie src/kostolany.js (pole kos) */
function zKostolian(cp, id) {
  const juh = id === 'hkos1', p = cp.prace.find((q) => q.typ === 'nakladka'), n = juh ? 225000 : 200000 /* 5 vozňov po 45 s, 4 vozne po 50 s */; if (p) { p.kos = juh ? 1 : 2; p.nav = 0; cp.body.forEach((b, i) => { if (i) b.pr += n; b.od += n; }); } zAreal(cp, juh ? -561 : -562, -563); if (!juh) return cp; const s = cp.body[2]; Object.assign(s, { zast: true, uvrat: true, musi: 1 }); s.od += 2 * MIN; for (const b of cp.body.slice(3)) { b.pr += 2 * MIN; b.od += 2 * MIN; } return cp;
}
/** z Hanisky na starú stanicu: v stanici Kostoľany aj na výťažnej koľaji vlak zmení smer, pri rampe sa vozne zaistia */
function doKostolian(cp) {
  const B = cp.body, z = B[B.length - 1], T1 = AREALY[-563].m / 4 * 1000, T2 = AREALY[-564].m / 3 * 1000 + 2 * MIN; cp.vlecka = -564; cp.miesta = [-564, -563]; Object.assign(z, { zast: true, uvrat: true, musi: 1, od: z.pr + 2 * MIN }); const a = z.od + T1, k = a + 2 * MIN + T2;
  B.push({ st: -563, k: z.k, d: z.d + AREALY[-563].m, pr: a, od: a + 2 * MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }, { st: -564, k: z.k, d: z.d + AREALY[-563].m + AREALY[-564].m, pr: k, od: k, zast: true, stav: '', okr: 250 }); cp.prace = [{ typ: 'vykladka', i: B.length - 1, g: 0, kos: 3 }]; return cp;
}
