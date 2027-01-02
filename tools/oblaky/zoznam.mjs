// Zoznam oblakov pre stránku Oblaky v administrácii: zo src/oblaky-druhy.js vyrobí data/oblaky.json. Spustiť po každej zmene zoznamu: node tools/oblaky/zoznam.mjs
// Kľúč = id druhu => c poradie, q číslo v hre, n názov, lat, sk skupina, vys = [spodok od, spodok do, najvyšší vrch] v metroch nad morom, opis, blizko, let, zr zrážky 0 až 3.
import { writeFileSync } from 'node:fs'; import path from 'node:path';
import { OBLAKY_DRUHY, SKUPINY } from '../../src/oblaky-druhy.js';
const O = {}; for (const d of [...OBLAKY_DRUHY].sort((a, b) => a.c - b.c)) O[d.id] = { c: d.c, q: d.q, n: d.n, lat: d.lat, sk: d.sk, vys: [d.dno[0], d.dno[1], d.dno[1] + d.hr[1]], opis: d.opis, blizko: d.blizko, let: d.let, zr: d.zr };
writeFileSync(path.resolve(import.meta.dirname, '../../data/oblaky.json'), JSON.stringify({ skupiny: SKUPINY, oblaky: O }, null, 1).replace(/\n {2,}/g, ' ') + '\n'); console.log(Object.keys(O).length, 'druhov');
