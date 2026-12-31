// Vykládka na koľaji v areáli závodu, nie v stanici: misie s drevom do papierne Mondi SCP v Ružomberku (data/misie-mondi.json) a s obilím do sila v Spišských Vlachoch (data/misie-silo.json).
// Areál je zastávka mimo zoznamu staníc: má záporné číslo, preto ho hľadanie staníc, hlásenia, mapa ani server nevidia. Pozná ho len rozpis misie.
// Ďalší závod: riadok v AREALY a jeho misie v DO_AREALU. Cieľ misie v údajoch ostáva najbližšia stanica (server overuje polohu do 2,5 km od nej) a tovar musí mať vykládku v src/miesta-nakladky.js.
/** e = koľaj v areáli (vedľa nej má byť ďalšia, na nej stojí nakladací stroj), s = metre na nej, kde zastane rušeň, vozne sú za ním; lon, lat = to isté miesto × 1e7; m = koľko metrov je zo stanice; kam, z, pri = do vety; trolej = 1, keď je nad koľajou; k = areál, ku ktorému patrí miesto na zmenu smeru, nevykladá sa na ňom; r = do koľkých metrov od miesta platí zastavenie, inak 250; po = 1: riadok Teraz ráta vzdialenosť po koľaji, vlak sem príde rýchlo */
export const AREALY = {
  // Chemosvit vo Svite: továreň je na slepej vlečke, z koľaje pri hale na fólie sa ide len na východ cez zhlavie stanice. Pri tlačení stojí na mieste čelo vozňov a rušeň je o dĺžku vlaku ďalej
  [-11]: { name: 'Chemosvit Svit', e: 16512, s: 40, lon: 201805196, lat: 490580699, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri silách', trolej: 0 },
  [-12]: { name: 'Chemosvit Svit', e: 16511, s: 22, lon: 201788582, lat: 490579157, m: 2300, kam: 'do Chemosvitu', vNazve: /^$/, z: 'z areálu továrne', pri: 'pri silách v areáli Chemosvitu', co: 'Areál Chemosvitu', v: 'v areáli Chemosvitu pri hale na fólie', trolej: 0 },
  [-13]: { name: 'Svit, východné zhlavie', e: 16636, s: 262, lon: 202093003, lat: 490619891, m: 900, obrat: 1, kam: '', z: 'zo zhlavia stanice Svit', pri: 'za stanicou Svit', co: 'Východné zhlavie stanice Svit', v: 'za stanicou Svit', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 1 },
  [-7]: { name: 'Mondi SCP Ružomberok', e: 14645, s: 420, lon: 193338650, lat: 490820111, m: 1800, kam: 'do papierne v Ružomberku', vNazve: /papiern/, z: 'z areálu papierne', pri: 'pri vykládke v papierni', co: 'Areál papierne', v: 'v areáli papierne', trolej: 0 },
  // silo je pri koľaji 18099 asi v metri 190; vlečka odbočuje zo západného zhlavia, preto vlak zo stanice najprv vytiahne vozne za výhybku (-22) a k silu ich zatlačí
  [-21]: { name: 'Obilné silo Spišské Vlachy', e: 18099, s: 150, lon: 207993700, lat: 489358800, m: 700, r: 170, kam: 'do sila v Spišských Vlachoch', vNazve: /sil[oa]/, z: 'od sila', pri: 'pri vykládke v sile', co: 'Obilné silo', v: 'pri obilnom sile', trolej: 0 },
  [-22]: { name: 'Spišské Vlachy, za výhybkou', k: -21, e: 18059, s: 1507, lon: 207934800, lat: 489308700, m: 950, r: 120, kam: 'za výhybku', vNazve: /$^/, z: 'spred výhybky', pri: 'za výhybkou na vlečku', co: 'Za výhybkou', v: 'za výhybkou na vlečku', trolej: 1 },
  /* píla Rettenmeier: zem = strana koľaje (podľa jej metrov), na ktorej stojí stroj na spevnenej ploche, susedná koľaj je tu krátka; zac = čelo vlaku na začiatku misie, ktorá sa v areáli začína */
  [-8]: { name: 'Píla Liptovský Hrádok', e: 15609, s: 140, lon: 197252873, lat: 490335836, m: 780, kam: 'na pílu v Liptovskom Hrádku', vNazve: /píl/, z: 'z vlečky píly', pri: 'pri vykládke na píle', co: 'Areál píly', v: 'na vlečke píly', trolej: 0, zem: 1, zac: { e: 15609, s: 22, d: -1 } },
  /* kontajnerové prekladisko Žilina: koľaj pri ploche má východ len na východ. s = kam sa zatlačí čelo vozňov pri vykládke, zac = čelo vlaku pri nakládke, prekladač stojí na ploche južne od koľaje */
  [-51]: { name: 'Kontajnerové prekladisko Žilina', e: 10285, s: 90, lon: 187206913, lat: 492298986, po: 1, m: 1240, kam: 'na prekladisko', vNazve: /$^/, z: 'z prekladiska', pri: 'pri kontajneroch na prekladisku', co: 'Kontajnerové prekladisko', v: 'na prekladisku pri kontajneroch', trolej: 0, zem: 1, zac: { e: 10285, s: 235, d: 1 } },
  [-52]: { name: 'Žilina, koľaje pre zmenu smeru', e: 10392, s: 250, lon: 187456889, lat: 492271752, po: 1, m: 900, obrat: 1, kam: '', vNazve: /$^/, z: 'zo stanice Žilina', pri: 'na koľaji v stanici Žilina', co: 'Stanica Žilina', v: 'v stanici Žilina na koľaji, kde vlak mení smer', veta: 'Stojíš na mieste, kde vlak mení smer.', trolej: 1 },
  /* skladanie vlaku z dvoch častí (src/druha-cast.js): najprv za výhybku, potom cúvnuť k vozňom na susednej koľaji; r je malé, miesta sú blízko seba */
  [-53]: { name: 'Prekladisko, druhá časť vlaku', e: 10287, s: 385, lon: 187291000, lat: 492310700, m: 390, r: 120, obrat: 1, kam: '', vNazve: /$^/, z: 'od druhej časti vlaku', pri: 'pri druhej časti vlaku', co: 'Druhá časť vlaku', v: 'pri druhej časti vlaku', veta: 'Vlak je celý.', trolej: 0 },
  [-54]: { name: 'Prekladisko, za výhybkou', e: 10343, s: 150, lon: 187334908, lat: 492303755, po: 1, m: 640, r: 200, obrat: 1, kam: '', vNazve: /$^/, z: 'spred výhybky', pri: 'za výhybkou z prekladiska', co: 'Za výhybkou', v: 'za výhybkou z prekladiska', veta: 'Odtiaľto cúvaš k druhej časti vlaku.', trolej: 1 },
  /* staničné koľaje, na ktorých vlak od Liptova zmení smer, aby sa dostal na vlečku papierne: z hlavných koľají na ňu cesta nevedie */
  [-18]: { name: 'Ružomberok, koľaje pri vlečke', e: 14592, s: 70, lon: 193088089, lat: 490836142, m: 0, kam: 'na koľaje pri vlečke', vNazve: /koľaje pri vlečke/, z: 'z koľají pri vlečke', pri: 'na koľajach pri vlečke', co: 'Ružomberok, koľaje pri vlečke', v: 'na koľajach pri vlečke', trolej: 1 },
};
/** areál, v ktorom sa misia začína: vlak sa tam naloží a ide k prvej stanici */
const Z_AREALU = { hpil2: -8, hkon1: -51, hkon3: -51 };
export const arealZaciatku = (id) => Z_AREALU[id] || 0;
/** vlečka odbočuje opačným smerom, než z ktorého vlak príde: namiesto stanice zastaví na tomto mieste, zmení smer a na vlečku vozne tlačí */
const UVRAT = { hpil2: -18, hkon2: -52 };
const DO_AREALU = { hmon1: -7, hmon2: -7, hmon3: -7, hspv1: -21, hspv2: -21, hspv3: -21, hsvi1: -11, hsvi2: -12, hpil1: -8, hpil2: -7, hkon2: -51 };
/** misie zo stanice do areálu a späť: dĺžka celej cesty v metroch; na serveri MYTN_OKRUHY v includes/mondi.php */
const OKRUHY = { hmon1: 3600, hspv3: 3200 };
export const jeOkruh = (id) => !!OKRUHY[id];
const BEZ_TROLEJA = new Set(['hsvi3']); /* začína v areáli, cieľ má v stanici */
/** číslo areálu, do ktorého misia vedie, 0 = končí v stanici */
export const arealMisie = (id) => DO_AREALU[id] || 0;
export const bezTroleja = (id) => BEZ_TROLEJA.has(id) || [arealMisie(id), arealZaciatku(id)].some((n) => n && !AREALY[n].trolej);
export const arealStanica = (n) => { const A = AREALY[n]; return { name: A.name, lon: A.lon, lat: A.lat, halt: false, rz: 1435, x: 0, z: 0, on: [], areal: { ...A, n: +n } }; };
export const jeNocnaZmena = (id) => id === 'hmon1', jePrekladka = (id) => id === 'hmon3';
/** trasa okruhu: zo stanice do areálu a späť */
export const okruh = (st, id) => { const s = id === 'hspv3' ? 0 : 1 /* k silu sa ide na západ */, k = 2 * st + s; return { ciel: st, s, d: OKRUHY[id], p: [{ k, d: 0 }, { k, d: OKRUHY[id] }] }; };
const MIN = 60000;
/** do hotového rozpisu (po naplánovaní nakládky a vykládky) pridá areál ako miesto vykládky; cp.vlecka = číslo areálu, cp.miesta = všetky miesta mimo zoznamu staníc, na ktorých misia zastaví */
export function doArealu(cp, id) {
  zArealu(cp, id); if (id === 'hkon3') return dveCasti(cp); const st = arealMisie(id); if (id === 'hsvi3') return zAreal(cp, -12, -13); if (!st) return cp; cp.vlecka = st; cp.miesta = [st, ...Object.keys(AREALY).map(Number).filter((n) => AREALY[n].k === st)]; if (id === 'hsvi1') obratZa(cp, -13); const { m } = AREALY[st], B = cp.body, z = B[B.length - 1], v = cp.prace.find((p) => p.typ === 'vykladka'), T = m / 5 * 1000; // vlečkou asi 18 km/h
  if (st === -21) {
    const p = (q, d, t, x) => ({ st: q, k: z.k, d, pr: t, od: t, zast: true, stav: '', musi: 1, okr: AREALY[q].r, ...x }), o = AREALY[-22].m, C = (a) => a / 5 * 1000 + MIN;
    if (id === 'hspv3') { const a = B[0].od + C(o), b = a + C(m), c = b + 5 * MIN + C(m); B.splice(1, 0, p(-22, o, a, { uvrat: true }), p(-21, o + m, b, { uvrat: true, od: b + 5 * MIN }), p(-22, o + 2 * m, c, { uvrat: true })); z.pr = z.od = c + C(o); if (v) v.i = 2; return cp; }
    if (id === 'hspv1') B.pop(); /* z Popradu je výhybka na vlečku ešte pred stanicou */ else { z.zast = false; z.od = z.pr; B.push(p(-22, z.d + o, z.pr + C(o), { uvrat: true })); }
    B.push(p(-21, z.d + (id === 'hspv1' ? 0 : o + m), z.pr + (id === 'hspv1' ? 0 : C(o) + C(m)))); if (v) v.i = B.length - 1; return cp;
  }
  if (jeNocnaZmena(id)) { const t = B[0].od + T + MIN, od = t + 5 * MIN; B.splice(1, 0, { st, k: z.k, d: m, pr: t, od, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); z.pr = z.od = od + T + 3 * MIN; if (v) v.i = 1; }
  else if (UVRAT[id]) { cp.uvratna = UVRAT[id]; Object.assign(z, { st: cp.uvratna, zast: true, uvrat: true, okr: 250, od: z.pr + 4 * MIN }); B.push({ st, k: z.k ^ 1, d: z.d + m, pr: z.od + T + 2 * MIN, od: z.od + T + 2 * MIN, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  else { if (!z.uvrat) { z.zast = false; z.od = z.pr; } B.push({ st, k: z.k, d: z.d + m, pr: z.od + T, od: z.od + T, zast: true, stav: '', okr: 250 }); if (v) v.i = B.length - 1; }
  return cp;
}
/** čo výpravca povie po zastavení v areáli, z ktorého sa ide ďalej; b = práve dosiahnutá zastávka, dalej = nasledujúca */
export const spravaArealu = (A, dalej) => (A.obrat ? ' Vlak tu mení smer, prejdite na druhé stanovište.' : !A.k ? ' Po vyložení pôjdete s prázdnymi vozňami späť do stanice. Vlak tu mení smer, prejdite potom na druhé stanovište.' : ` Vlak tu mení smer. Prejdite na druhé stanovište a ${dalej && dalej.areal ? 'krokom zatlačte vozne na vlečku k silu.' : 'vráťte prázdne vozne do stanice.'}`);
/** za poslednú stanicu rozpisu pridá miesto, kde vlak zmení smer: do areálu sa vozne tlačia späť */
function obratZa(cp, n) { const B = cp.body, z = B[B.length - 1], m = AREALY[n].m, pr = z.pr + m / 8 * 1000; z.zast = false; z.od = z.pr; B.push({ st: n, k: z.k, d: z.d + m, pr, od: pr + 2 * MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }); cp.miesta.push(n); for (const p of cp.prace) if (p.typ === 'vykladka') p.i = B.length - 1; }
/** misia sa začína v areáli n: vlak sa tam naloží, vytlačí vozne na zhlavie o a odtiaľ ide opačným smerom po trase */
function zAreal(cp, n, o) {
  const B = cp.body, z = B[0], d = AREALY[n].m, T = d / 4 * 1000 + 2 * MIN; cp.miesta = [n, o]; cp.zaciatok = n; for (const b of B.slice(1)) { b.d += d + AREALY[o].m; b.pr += T + 2 * MIN; b.od += T + 2 * MIN; }
  B.splice(0, 1, { ...z, st: n, uvrat: true }, { st: o, k: z.k, d, pr: z.od + T, od: z.od + T + MIN, zast: true, stav: '', okr: 250, uvrat: true, musi: 1 }, { st: z.st, k: z.k, d: d + AREALY[o].m, pr: z.od + T + 2 * MIN, od: z.od + T + 2 * MIN, zast: false, stav: '' }); for (const p of cp.prace) if (p.i > 0) p.i += 2; return cp;
}
/** vlak z dvoch častí: s prvou za výhybku, cúvnuť k druhej, s celým vlakom do stanice Žilina a tam zmeniť smer na Čadcu */
function dveCasti(cp) {
  const B = cp.body, k = B[1].k, od = B[0].od, z = []; let d = 0, t = od; for (const [st, T] of [[-54, 4], [-53, 5], [-52, 5]]) { d += AREALY[st].m; t += T * MIN; z.push({ st, k, d, pr: t, od: t + MIN, zast: true, stav: '', okr: AREALY[st].r || 250, uvrat: true, musi: 1 }); }
  const o = d - B[1].d, c = t + 2 * MIN - B[1].pr; for (const b of B.slice(1)) { b.d += o; b.pr += c; b.od += c; } B.splice(1, 0, ...z); for (const p of cp.prace) if (p.i) p.i += 3; cp.miesta = [-51, -52, -53, -54]; return cp;
}
/** misia sa začína v areáli: stanica, z ktorej mala ísť, je už len prejazd */
function zArealu(cp, id) {
  const st = arealZaciatku(id); if (!st) return; cp.zArealu = st; const { m } = AREALY[st], B = cp.body, a = B[0], T = m / 5 * 1000; for (const b of B) b.d += m; for (const p of cp.prace) if (p.i) p.i++;
  for (let i = 1; i < B.length; i++) { B[i].pr += T; B[i].od += T; } B.unshift({ ...a, st, d: 0, zast: true }); Object.assign(a, { pr: a.od + T, od: a.od + T, zast: false, stav: '' });
}
/** areál z rozpisu jazdy, pri ktorom vlak práve je a kde stroj stojí na zemi; null = stroj ide po susednej koľaji */
export function arealNaZemi(cp, st, x, z) { for (const n of cp ? [cp.zArealu, cp.vlecka] : []) if (n && AREALY[n].zem && Math.hypot(st[n].x - x, st[n].z - z) < 700) return AREALY[n]; return null; }

