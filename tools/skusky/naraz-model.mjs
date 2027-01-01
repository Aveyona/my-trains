// Spoločný model nárazu (src/naraz-model.js): rogalo, stroje s trupom a vlaky. node tools/skusky/naraz-model.mjs, sekunda.
import { narazLietadla as n, opisSkod, podlaHmotnosti, silaVlakov, silaAutaVlak, STROJE } from '../../src/naraz-model.js';
let zle = 0; const ok = (t, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', t, x === undefined ? '' : JSON.stringify(x).slice(0, 300)); }, q = (o) => { const r = n(o); return { ...r, opis: opisSkod(r) }; };
let r = q({ pristatie: 1, v: 4, vz: -1.4, brzda: 1 }); ok('rogalo: mäkké pristátie je bez škody', r.stupen === 0 && r.pilot === 'ok');
r = q({ pristatie: 1, v: 11, vz: -1.5 }); ok('rogalo: bez brzdy ohne nos a hrazdu, pilot otrasený', r.stupen === 1 && r.miesto === 'nos' && r.pilot === 'otraseny', r.opis);
r = q({ pristatie: 1, v: 12, vz: -1.5, kolesa: 1 }); ok('rogalo: na kolieskach to isté znesie', r.stupen === 0);
r = q({ pristatie: 1, v: 8, vz: -1.5, r: 0.6, brzda: 1 }); ok('rogalo: naklonené zachytí pravým krídlom', r.miesto === 'prave', r.opis);
r = q({ co: 'strom', v: 11, vz: -1 }); ok('rogalo: strom roztrhne plachtu, pilot nie je zranený', r.casti.plachta > 0.55 && r.pilot === 'otraseny', r.opis);
r = q({ co: 'dom', v: 12 }); ok('rogalo: múr pri 43 km/h zraní', r.stupen === 3 && r.pilot === 'zraneny');
r = q({ co: 'dom', v: 18 }); ok('rogalo: múr pri 65 km/h pilot neprežije', r.pilot === 'mrtvy');
r = q({ co: 'voda', v: 10, vz: -1.5 }); ok('rogalo: voda je mäkká, treba ho vyčistiť', r.stupen <= 1 && r.sk[4] === 100);
ok('rovnaký vstup dá rovnaký výsledok', JSON.stringify(q({ co: 'rogalo', v: 11, s: 7 })) === JSON.stringify(q({ co: 'rogalo', v: 11, s: 7 })));
for (const t of Object.keys(STROJE)) { const S = STROJE[t], a = q({ typ: t, pristatie: 1, v: S.dobeh - 2, vz: -(S.dosad - 0.5) }), b = q({ typ: t, pristatie: 1, v: S.dobeh - 2, vz: -(S.dosad + 4) }), c = q({ typ: t, co: 'svah', v: S.smrt + 4, vz: -3 }); ok(t + ': dobré pristátie bez škody, tvrdé poškodí podvozok, náraz do svahu vo veľkej rýchlosti je smrteľný', a.stupen === 0 && b.stupen >= 1 && b.miesto === 'podvozok' && c.pilot === 'mrtvy' && c.sk.length === 6, [b.opis, c.opis]); }
r = q({ typ: 'vrtulnik', pristatie: 1, v: 1, vz: -1, r: 0.5 }); ok('vrtuľník: dosadnutie v náklone zničí rotor', r.miesto === 'rotor' && r.stupen >= 1, r.opis);
ok('vlaky: sila zrážky a podiel podľa hmotnosti ako doteraz', silaVlakov(10) === 0.2 + 10 / 22 && Math.abs(podlaHmotnosti(10, 80, 80) - silaVlakov(10)) < 1e-9 && podlaHmotnosti(10, 40, 120) > podlaHmotnosti(10, 120, 40) && silaAutaVlak(20, true) < silaAutaVlak(20, false));
console.log(zle ? 'ZLE: ' + zle : 'VŠETKO OK'); process.exit(zle ? 1 : 0);
