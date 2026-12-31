// Zastavenie v stanici: úloha platí aj ako zastavenie a pokyny sa neopakujú. node tools/skusky/zastav-uloha.mjs [VYPIS=1]
import { readdirSync, readFileSync } from 'node:fs';
import { preskocPrejazdy, zastavKde, dovod } from '../../src/zastav-uloha.js';
let zle = 0; const over = (a, b, n) => { if (JSON.stringify(a) !== JSON.stringify(b)) { zle++; console.log('ZLE', n, '|', a, '|', b); } };
const c = (...z) => ({ i: 1, body: z.map((q, st) => ({ st, ...(q ? {} : { zast: false }) })) }), po = (r, st) => { preskocPrejazdy(r, st); return r.i; };
over(po(c(1, 1, 1), 1), 1, 'stojí v nasledujúcej'); over(po(c(1, 0, 0, 1, 1), 3), 3, 'prejazdy sa preskočia'); over(po(c(1, 1, 0, 1), 3), 1, 'zastávka sa nepreskočí'); over(po(c(1, 0, 1), -1), 1, 'nestojí v stanici'); over(po(c(1, 0, 0, 1), 2), 1, 'stojí na prejazde');
const K = 'v stanici Vydrovo - Koliba';
over(zastavKde(K, 'Zastav, treba prikúriť.'), `Zastav ${K}, treba prikúriť.`, 'čiarka'); over(zastavKde(K, 'Zastav v stanici, doplní sa piesok.'), `Zastav ${K}, doplní sa piesok.`, 'v stanici'); over(zastavKde(K, 'Zastav plynulo, bez rýchlobrzdy.'), `Zastav plynulo ${K}, bez rýchlobrzdy.`, 'plynulo');
over(zastavKde(K, 'Zastav v najbližšej stanici a počkaj na opravu.'), `Zastav ${K} a počkaj na opravu.`, 'najbližšia'); over(zastavKde('v stanici Raková', 'Zastav v stanici Raková a rozsvieť lampu.', true), 'Zastav v stanici Raková a rozsvieť lampu.', 'menovaná'); over(zastavKde(K, 'Jazdi plynulo.'), `Zastav ${K}. Jazdi plynulo.`, 'bez Zastav');
over(dovod('Zastav, treba prikúriť.'), 'Treba prikúriť.', 'dôvod'); over(dovod('Zastav pri sklade dreva.'), 'Zastav pri sklade dreva.', 'dôvod bez čiarky');
let n = 0; for (const f of readdirSync(new URL('../../data', import.meta.url)).filter((x) => /^misie-.*\.json$/.test(x))) { const B = JSON.parse(readFileSync(new URL('../../data/' + f, import.meta.url), 'utf8')).bocne; for (const [k, q] of Object.entries(B || {})) for (const z of [q, q.dalej]) { if (!z || !z.u || q.kde !== 'stanica') continue; n++; const t = zastavKde(K, z.u, !!q.stan), p = (t.match(/Zastav(?![a-zá-ž])/g) || []).length; if (process.env.VYPIS) console.log(k, '|', t); if (p !== 1) { zle++; console.log('ZLE dvakrát Zastav', f, k, '|', t); } } }
console.log(zle ? `chýb: ${zle}` : `v poriadku, pokynov v staniciach ${n}`); process.exitCode = zle ? 1 : 0;
