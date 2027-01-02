// Vlastné počasie z editora ako voľba vo Voľnom lietaní (src/planes/predvolby.js): node tools/skusky/planes-vlastne-pocasie.mjs, asi 1 s
import { PREDVOLBY, nastavVlastne, ponuka, vybrana, zvol, priebeh, preEngine, riadky, teraz } from '../../src/planes/predvolby.js';
let zle = 0; const ok = (n, v, x = '') => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x); };
const D = { id: 'vlastne', n: 'Vlastné počasie', rok: 'jesen', den: 280, hod: 15, obl: 0.5, sivo: 0.2, vis: 30000, dazd: 0, ter: 90, dno: 2000, turb: 10, smer: 270, vie: [[0, 5], [0, 7], [10, 9], [20, 12]] };
const m = new Map(), store = { get: (k, d) => (m.has(k) ? m.get(k) : d), set: (k, v) => m.set(k, v) };
ok('bez uloženého počasia je osem volieb', nastavVlastne(null) === null && ponuka().length === PREDVOLBY.length && zvol(store, 'vlastne').id === 'zive');
const q = nastavVlastne(D); ok('s uloženým je deviata voľba, online nie', ponuka().length === PREDVOLBY.length + 1 && ponuka(true).length === PREDVOLBY.length && ponuka().at(-1).id === 'vlastne' && zvol(store, 'vlastne') === q && vybrana(store) === q);
ok('v menu smer z editora, nie smer dňa', riadky(q, {}).find(([k]) => k === 'Vietor')[1] === 'stredný, zo západu', JSON.stringify(riadky(q, {})));
const P = priebeh(q, { vetry: {}, semena: {} }), t = Date.UTC(2027, 0, 2, 12); P.krok(t); const w = P.engine.w, v = P.let.z.vie;
ok('vietor fúka zo západu presnou silou', Math.abs(w[0] - 5) < 0.01 && Math.abs(w[1]) < 0.01 && v[0][0] === 270 && v[1][1] === 7 && v[3][0] === 290, JSON.stringify([w, v]));
P.krok(t + 3 * 3600e3); ok('počas letu sa nemení a nič nehlási', Math.abs(P.engine.w[0] - 5) < 0.01 && P.hlasenie(t + 3 * 3600e3) === null && P.stav(t).dalej === null && teraz(q, {}, t) === 'Teraz vlastné počasie', teraz(q, {}, t));
ok('tvar pre engine', preEngine(q, q.smer).rok === 'jesen' && preEngine(q, q.smer).hod === 15);
ok('neplatný záznam sa neponúkne', nastavVlastne({ rok: 'leto' }) === null && ponuka().length === PREDVOLBY.length);
console.log(zle ? zle + ' chýb' : 'všetko v poriadku'); process.exit(zle ? 1 : 0);
