// Živé polohy cez server premávky 1.16 (server/premavka/SYNCHRONIZACIA.md): ohlásenie verzie, vlak podľa rýchlosti, auto a chodec správou som, príjem správy obj a zriedkavejšie otázky na web.
// node tools/skusky/zive-objekty.mjs   (treba zostavenú hru)
import { mapa } from './_mapa.mjs';
const { b, g, chyby, srv } = await mapa({ viewport: { width: 1280, height: 760 } }), over = (t, ok, d = '') => { console.log((ok ? 'OK  ' : 'ZLE ') + t + (d ? ' ' + JSON.stringify(d) : '')); if (!ok) chyby.push(t); };
const r = await g.evaluate(() => {
  const O = MYTN.online, o = {}, t0 = performance.now(), P = [], s = { prihl: true, v2: true, t: t0, posli: (m) => { P.push(m); return true; } }; let n = 0, syncov = 0;
  O.h.spojenie = () => s; O.sam = () => false; O.skryty = () => false; O.ukaz = 1; O.rezim = 'online'; O.sync = () => { syncov++; };
  const ja = (v) => () => ({ e: 1, s: ++n, d: 1, v, x: 19.3, y: 49.1, a: 0, P: [], c: [], cs: 1, voz: [] }), kolko = (k) => P.filter((m) => m.k === k).length, beh = (f, T) => { P.length = 0; for (const t of T) f(t); };
  O.h.auto = () => null; O.mS = null; O.tP = 0; O.poloha = ja(20); beh((t) => O.posliZivo(t), [1000, 1250, 1500, 1750, 2000]); o.rychly = kolko('ja'); o.v = P.filter((m) => m.k === 'v');
  O.tP = 0; O.bolZivo = 0; O.poloha = ja(5); beh((t) => O.posliZivo(t), [11000, 11250, 11500, 11750, 12000]); o.pomalyVlak = kolko('ja');
  O.map.hidden = true; s.mP = undefined; O.tP = 0; beh((t) => O.posliZivo(t), [21000]); o.vSkryta = P.filter((m) => m.k === 'v');
  O.poloha = () => null; let A = { x: 19.3, y: 49.1, a: 0, v: 10, t: 'auto', k: 2 }; O.h.auto = () => A; O.mS = null; beh((t) => { A = { ...A, y: A.y + 1e-5, a: A.a + 0.1 }; O.posliSom(s, t); }, [30000, 30250, 30500, 30750, 31000]); o.auto = P.map((m) => [m.k, m.t, m.d && m.d.w, m.d && m.d.m]);
  A = { ...A, v: 0 }; beh((t) => O.posliSom(s, t), [31500, 32000, 33000, 36600]); o.autoStoji = kolko('som'); A = { ...A, taj: 1 }; beh((t) => O.posliSom(s, t), [40000, 40500]); o.tajne = P.map((m) => m.k);
  A = null; let y = 49.1; O.poloha = () => ({ pes: [19.3, (y += 1e-5), 0.5, 0, 0, 0, 0, 0, 0, 0] }); O.mS = null; beh((t) => O.posliSom(s, t), [50000, 50600, 51300, 52000, 52600]); o.chodec = P.map((m) => [m.k, m.t, m.d && m.d.v]);
  O.poloha = () => ({ pes: [19.3, 49.1, 0, 1, 'h5', 0, 0, 0, 0, 0] }); beh((t) => O.posliSom(s, t), [60000, 61000]); o.voVlaku = P.map((m) => m.k);
  const t = performance.now(); O.tAuta = t - 1000; O.tS = t; O.auta = [{ id: 10, meno: 'Eva', x: 19.34, y: 49.13, a: 0, v: 0, t: 'auto', k: 1, vek: 2 }]; O.hraci = [{ id: 11, meno: 'Ivo', vek: 0, t, d: { pes: [19.3, 49.1, 0, 0, 0, 0, 0, 0, 0, 0] } }, { id: 12, meno: 'Vo vlaku', vek: 0, t, d: { pes: [19.3, 49.1, 0, 1, 'h5', 0, 1, 1, 0, 1] } }]; O.vezu = [];
  O.ziveObjekty({ O: [{ i: 10, t: 'auto', o: 300, d: { x: 19.35, y: 49.14, a: 1, v: 12, e: 1 } }, { i: 11, t: 'chodec', o: 100, d: { x: 19.31, y: 49.11, a: 2, v: 1, e: 0 } }, { i: 12, t: 'chodec', o: 100, d: { x: 19.5, y: 49.5 } }, { i: O.cfg.id, t: 'auto', o: 0, d: { x: 1, y: 1 } }, { i: 13, t: 'lietadlo', o: 0, d: { x: 19, y: 49 } }] });
  const q = O.auta[0]; o.autoPrijate = [q.x, q.y, q.a, q.v, q.m, +(q.vek + (performance.now() - O.tAuta) / 1000).toFixed(1)]; o.chodecPrijaty = O.hraci[0].d.pes.slice(0, 3); o.voVlakuNechany = O.hraci[1].d.pes[0]; o.syncBezNoveho = syncov;
  O.ziveObjekty({ O: [{ i: 10, t: 'auto', o: 0, d: { v: 3 } }] }); o.lenZmena = [O.auta[0].x, O.auta[0].v];
  O.auta = [{ id: 10, meno: 'Eva', x: 19.34, y: 49.13, a: 0, v: 0, t: 'auto', k: 1, vek: 2 }]; O.objZnova(performance.now()); o.poWebe = O.auta[0].x;
  O.tS = t - 5000; O.tObj = 0; O.ziveObjekty({ O: [{ i: 77, t: 'auto', o: 0, d: { x: 19.2, y: 49.2 } }] }); o.syncNovy = syncov;
  O.ziveObjekty({ X: [10] }); o.poX = O.auta.length;
  const S = O.h.S, run = S.run; s.t = performance.now(); S.run = false; o.pomaly = O.pomaly(performance.now()); s.v2 = false; o.staryServer = O.pomaly(performance.now()); s.v2 = true; O.map.hidden = false; o.mapa = O.pomaly(performance.now()); S.run = run;
  return o;
});
over('vlak nad 30 km/h posiela polohu 2-krát za sekundu', r.rychly === 3, r.rychly);
over('pomalý vlak posiela polohu 4-krát za sekundu', r.pomalyVlak === 5, r.pomalyVlak);
over('hra ohlási verziu 2 a otvorenú mapu, po zavretí znova', r.v.length === 1 && r.v[0].v === 2 && r.v[0].m === 1 && r.vSkryta.length === 1 && r.vSkryta[0].m === 0, [r.v, r.vSkryta]);
over('auto ide správou som 2-krát za sekundu aj so zatáčaním', r.auto.length === 3 && r.auto.every((m) => m[0] === 'som' && m[1] === 'auto' && m[3] === 'auto-2') && r.auto[1][2] > 0.1, r.auto);
over('stojace auto sa ozve raz za 5 sekúnd', r.autoStoji === 2, r.autoStoji);
over('skryté auto skončí správou nesom', r.tajne.join() === 'nesom', r.tajne);
over('chodec ide správou som raz za 1,2 s s rýchlosťou chôdze', r.chodec.length === 3 && r.chodec.every((m) => m[1] === 'chodec') && r.chodec[1][2] > 0.3 && r.chodec[1][2] < 3, r.chodec);
over('kto nastúpil do vlaku, skončí správou nesom', r.voVlaku.join() === 'nesom', r.voVlaku);
over('auto zo servera premávky prepíše polohu z webu aj s vekom údaja', r.autoPrijate.join() === '19.35,49.14,1,12,1,0.3', r.autoPrijate);
over('chodec zo servera premávky sa posunie, hráč vo vlaku nie', r.chodecPrijaty.join() === '19.31,49.11,2' && r.voVlakuNechany === 19.3, [r.chodecPrijaty, r.voVlakuNechany]);
over('čiastočný údaj sa spojí s predošlým', r.lenZmena.join() === '19.35,3', r.lenZmena);
over('po novom zozname z webu platí čerstvejší živý údaj', r.poWebe === 19.35, r.poWebe);
over('na neznámeho hráča sa hra spýta webu, na známych nie', r.syncBezNoveho === 0 && r.syncNovy === 1, [r.syncBezNoveho, r.syncNovy]);
over('odhlásené auto zmizne hneď', r.poX === 0, r.poX);
over('web sa pýta zriedkavejšie len s novým serverom a zavretou mapou', r.pomaly === true && r.staryServer === false && r.mapa === false, [r.pomaly, r.staryServer, r.mapa]);
// metódy Online nesmie prepísať rovnomenná metóda z pripojených častí (Object.assign na konci src/online.js): lenOkolie sa volalo okolie a prepísala ho src/dalsia.js
over('metódy živých polôh neprepísala iná časť', await g.evaluate(() => { const P = Object.getPrototypeOf(MYTN.online), m = (k, t) => String(P[k]).includes(t); return m('vidno', 'ukaz') && m('lenOkolie', 'v2') && m('pomaly', 'v2') && m('mena', 'ids') && m('posliSom', 'nesom') && m('ziveObjekty', 'objZ') && m('objDaj', 'tAuta'); }));
console.log(chyby.length ? 'CHYBY ' + chyby.join('\n') : 'bez chýb'); await b.close(); srv.close(); process.exit(chyby.length ? 1 : 0);
