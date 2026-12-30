// Nočná hliadka z misie s drezinou bez prehliadača: čo policajt vidí a počuje, naháňa, stratí stopu a vráti sa. node tools/skusky/drezina-hliadka.mjs, sekunda.
import { Straznici, OBT_HLIADKY as O } from '../../src/straznici.js';
let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x === undefined ? '' : JSON.stringify(x)); };
const nova = (obt = 'normalna', stena = null, T = [[{ x: 0, z: 0, t: 9999, a: 0 }]]) => new Straznici({ obt: O[obt], trasy: T, volne: (x, z) => !stena || Math.abs(z - stena) > 0.4, zakryte: (a, b, c, d) => !!stena && (b - stena) * (d - stena) < 0 }); // a = 0 pozerá na −z
const bez = (S, h, t, f) => { let r = ''; for (let i = 0; i < t * 20 && !r; i++) { if (f) f(h, i / 20); r = S.krok(0.05, h); } return r; };
{ const S = nova(); bez(S, { x: 0, z: -12, ide: 1 }, 4); ok('pred sebou hráča uvidí', S.stav === 'nahana', S.stav); }
{ const S = nova(); bez(S, { x: 0, z: 9, ide: 1 }, 10); ok('tichú chôdzu za chrbtom nepočuje', S.stav === 'pokoj' && S.podozrenie === 0); }
{ const S = nova(); bez(S, { x: 0, z: 9, ide: 1, bezi: 1 }, 0.3); ok('beh počuje a obzrie sa', S.L[0].st === 'pozor', S.L[0].st); }
{ const S = nova('normalna', -5); bez(S, { x: 0, z: -12, ide: 1 }, 6); ok('cez stenu nevidí', S.podozrenie === 0); }
{ const S = nova(); bez(S, { x: 0, z: -40, ide: 1 }, 6); ok('na 40 m nevidí', S.podozrenie === 0); }
{ const S = nova(); ok('stojaceho hráča nakoniec chytí', bez(S, { x: 0, z: -12, ide: 0 }, 20) === 'chyteny'); }
{ const S = nova(); const r = bez(S, { x: 0, z: -8, ide: 1, bezi: 1 }, 12, (h) => { h.z -= 5 * 0.05; }); ok('beh rovno preč ho udrží v bezpečí', r === '', [S.L[0].z, S.stav]); }
{ const S = nova('normalna', -20), h = { x: 0, z: -10, ide: 1 }; bez(S, h, 2); h.z = -26; h.ide = 0; bez(S, h, 60); ok('za rohom stratí stopu a vráti sa na trasu', S.stav === 'pokoj', S.stav); }
{ const S = nova('normalna', null, [[{ x: 0, z: 0, t: 1, a: 0 }, { x: 30, z: 0, t: 1, a: 0 }]]), X = []; for (let i = 0; i < 1600; i++) { S.krok(0.05, { x: 500, z: 500 }); X.push(S.L[0].x); } ok('chodí po celej trase', Math.max(...X) > 29 && Math.min(...X.slice(700)) < 1); }
ok('náročná má viac hliadok a vidí ďalej', O.narocna.n > O.lahka.n && O.narocna.vidi > O.normalna.vidi && O.normalna.vidi > O.lahka.vidi && Object.values(O).every((q) => q.nah < 5));
console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0);
