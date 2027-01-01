// Synchronizácia Mapy medzi hráčmi: hodiny podľa servera (src/hodiny.js) a poloha áut a pilotov podľa veku údaja. Vypíše aj, o koľko sa vlaky líšia pri posunutých hodinách.
// node tools/skusky/mapa-sync.mjs   (treba zostavenú hru)
import { mapa } from './_mapa.mjs';
const { b, g, chyby, srv } = await mapa({ viewport: { width: 1440, height: 800 } }), over = (t, ok, d = '') => { console.log((ok ? 'OK  ' : 'ZLE ') + t + (d ? ' ' + JSON.stringify(d) : '')); if (!ok) chyby.push(t); };
const r = await g.evaluate(() => { const O = MYTN.online, G = O.graf, t = Date.now(), m = (a, b) => Math.hypot((a.x - b.x) * 73, (a.y - b.y) * 111.2) * 1000, o = {};
  for (const s of [1, 5, 30, 120]) { const D = []; for (const T of G.dnes()) { const a = G.poloha(T, t), c = G.poloha(T, t + s * 1000); if (a && c && !a.stoji) D.push(m(a, c)); } D.sort((x, y) => x - y); o[s + ' s'] = `${Math.round(D[D.length >> 1])} m, najviac ${Math.round(D[D.length - 1])} m`; } return o; });
console.log('rozdiel polohy vlaku pri posunutých hodinách:', JSON.stringify(r));
// hodiny stránky v skúške idú podľa 30. 12. 2026, server podľa skutočného času: po zmeraní má Mapa čas servera
over('v skúškach sa hodiny nemerajú samy', await g.evaluate(() => MYTN.online.hodiny().posun === 0));
const h = await g.evaluate(async () => { const O = MYTN.online; await O.hodinyZmeraj(1); return O.hodiny(); }), rozdiel = h.teraz - Date.now(); over('hodiny Mapy idú podľa servera', Math.abs(rozdiel) < 1200 && Math.abs(h.posun) > 1e6, { rozdiel });
over('vlaky sa kreslia podľa času servera', await g.evaluate(() => { const O = MYTN.online; O.zrusM(); O.zoom = 1; O.px = O.py = 0; O.kresli(); O.zoznam(true); const c = document.querySelector('.mh-st').textContent; return O.AV.length > 0 && !/17:30|30\. 12\./.test(c); }));
// pilot letí 20 m/s na sever, údaj je 2 s starý a prišiel pred 1 s: na Mape má byť o 60 m ďalej, po 5 s sa už neposúva
const p = await g.evaluate(() => { const O = MYTN.online, q = { id: 10, meno: 'Eva', x: 19.34, y: 49.13, a: 0, v: 20, t: 'rogalo', n: 'Rogalo', ciel: -1, vek: 2 }, m = (e) => (e.y - q.y) * 111200; O.auta = [q, { ...q, id: 11, a: -Math.PI / 2, v: 10 }, { ...q, id: 12, v: 0.1 }]; O.tAuta = performance.now() - 1000; const A = O.autaH(), a = m(A.find((e) => e.id === 10)), vych = (A.find((e) => e.id === 11).x - q.x) * 111200 * Math.cos(q.y * Math.PI / 180), stoji = m(A.find((e) => e.id === 12)); O.tAuta = performance.now() - 60000; return { a, vych, stoji, dlho: m(O.autaH().find((e) => e.id === 10)), povodny: q.y === 49.13 }; });
over('pilot je na Mape tam, kde práve letí', Math.abs(p.a - 60) < 3 && Math.abs(p.vych - 30) < 2 && p.stoji === 0 && Math.abs(p.dlho - 100) < 1 && p.povodny, p);
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exit(chyby.length ? 1 : 0);
