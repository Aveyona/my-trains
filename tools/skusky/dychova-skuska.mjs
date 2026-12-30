// Dychová skúška na príkladoch jazdy: normálna jazda, začiatočník, telefón a šmyk musia vyjsť negatívne, chaotická jazda pozitívne. Overí aj, že hranice v hre a na serveri sú rovnaké.
// node tools/skusky/dychova-skuska.mjs
import { readFile } from 'node:fs/promises';
import { Zaznam, pozitivna, DYCH } from '../../src/dychova-skuska.js';
let zle = 0; const ok = (n, v, c) => { const d = JSON.stringify(v) === JSON.stringify(c); if (!d) zle++; console.log(d ? 'ok   ' : 'ZLE  ', n, d ? '' : JSON.stringify(v) + ' má byť ' + JSON.stringify(c)); };
/** nahrá jazdu: f(t, q) mení páky, sek = dĺžka */
const jazda = (sek, f) => { const z = new Zaznam(), q = { v: 20, tah: 0, brzda: 0, emerg: false, nad: -20, cervena: false, huka: false, dovod: false, nutne: false }; for (let t = 0; t < sek; t += 0.1) { f(t, q); z.krok(0.1, q); } return z.sucet(); };
/** páka ide k cieľu plynule, r stupňov za sekundu; u = −10 až 10 */
const paka = (q, u, r = 10) => { let x = q.brzda > 0 ? -q.brzda : q.tah; x += Math.max(-r * 0.1, Math.min(r * 0.1, u - x)); q.tah = Math.max(0, x); q.brzda = Math.max(0, -x); };
let nah = 1; const rnd = () => (nah = (nah * 16807) % 2147483647) / 2147483647;
const je = (n, d, c) => { ok(`${n} ${JSON.stringify(d)}`, pozitivna(d), c); };
je('normálna jazda: rozjazd, výbeh, brzdenie, zastávka', jazda(400, (t, q) => { const f = t % 100; paka(q, f < 35 ? 7 : f < 60 ? 0 : f < 80 ? -4 : f < 90 ? -7 : 0); q.dovod = f > 55; q.v = f > 92 ? 0 : 20; }), false);
je('drží rýchlosť pri limite krátkymi zásahmi', jazda(300, (t, q) => { const f = t % 14; paka(q, f < 5 ? 8 : f < 9 ? 0 : -2, 20); q.dovod = f > 4; q.nad = f > 4 ? 1 : -4; }), false);
je('začiatočník: každých 12 sekúnd z plného ťahu do plnej brzdy', jazda(300, (t, q) => paka(q, Math.floor(t / 12) % 2 ? -10 : 10, 30)), false);
je('začiatočník: rýchle opravy pred každou stanicou', jazda(300, (t, q) => { const f = t % 60; q.dovod = f > 40; paka(q, f < 40 ? 6 : f < 44 ? -8 : f < 47 ? 6 : -8, 20); }), false);
je('začiatočník prešiel Stoj a išiel rýchlo, páky menil málo', jazda(200, (t, q) => { paka(q, t % 40 < 25 ? 10 : -5, 20); q.nad = t > 120 ? 25 : 0; q.cervena = t > 190; }), false);
je('telefón: palec ťahá páku trhane, stále však pridáva', jazda(300, (t, q) => paka(q, t % 50 < 30 ? 6 + 3 * Math.sin(t * 3) : -3 + 2 * Math.sin(t * 2), 40)), false);
je('šmyk: ťah hore a dolu, lebo sa kolesá šmýkajú', jazda(300, (t, q) => { q.nutne = true; paka(q, Math.floor(t / 3) % 2 ? 10 : 0, 40); }), false);
je('pumpovanie brzdy na klesaní', jazda(300, (t, q) => paka(q, Math.floor(t / 4) % 2 ? -10 : -1, 40)), false);
je('dieťa sa hrá s húkačkou, jazdí však pokojne', jazda(300, (t, q) => { paka(q, 5); q.huka = t % 4 < 1; }), false);
je('stojaci vlak a hýbanie pákami', jazda(300, (t, q) => { q.v = 0; paka(q, Math.floor(t / 2) % 2 ? 10 : -10, 60); }), false);
je('krátka jazda 40 sekúnd', jazda(40, (t, q) => paka(q, Math.floor(t / 2) % 2 ? 10 : -10, 60)), false);
je('chaotická jazda: plyn a brzda bez dôvodu každé 3 až 5 sekúnd', jazda(180, (() => { let k = 0, c = 10; return (t, q) => { if (t > k) { k = t + 3 + rnd() * 2; c = c > 0 ? -8 : 9; } paka(q, c, 40); }; })()), true);
je('chaoticky pridáva plyn, brzdu nechytí', jazda(180, (t, q) => paka(q, Math.floor(t / 4) % 2 ? 10 : 0, 40)), true);
je('chaos aj pri staniciach a návestidlách', jazda(180, (t, q) => { q.dovod = true; paka(q, Math.floor(t / 4) % 2 ? 10 : -6, 40); }), true);
je('menej zmien, k tomu prejdené Stoj', jazda(180, (t, q) => { paka(q, t % 60 < 20 ? (Math.floor(t / 4) % 2 ? 10 : -8) : 5, 40); q.cervena = t > 170; }), true);
je('tie isté zmeny bez ďalšieho priestupku', jazda(180, (t, q) => paka(q, t % 60 < 20 ? (Math.floor(t / 4) % 2 ? 10 : -8) : 5, 40)), false);
je('po chaose jazdil 3 minúty pokojne', jazda(400, (t, q) => paka(q, t < 180 ? (Math.floor(t / 4) % 2 ? 10 : -8) : 5, 40)), false);
const php = await readFile(new URL('../../includes/dychova-skuska.php', import.meta.url), 'utf8'), m = php.match(/MYTN_DYCH\s+= array\(([^)]+)\)/)[1]; ok('hranice sú rovnaké na serveri', Object.fromEntries([...m.matchAll(/'(\w+)' => (\d+)/g)].map((q) => [q[1], +q[2]])), DYCH);
console.log(zle ? 'Nesedí: ' + zle : 'Všetko sedí'); process.exitCode = zle ? 1 : 0;
