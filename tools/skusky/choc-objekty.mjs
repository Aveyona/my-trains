// Štartoviská (Predný Choč, Jakubcová, Veľký Choč): sedia objekty na teréne, ktorý hráč naozaj vidí? Vypíše rozdiel výšky objektov oproti zemi a uloží snímky.
// node tools/skusky/choc-objekty.mjs [choc|kopec|velky] [low|mid|full|ultra] [zima]   VYSTUP=priečinok snímok, LET=600 pridá snímku z letu v tejto výške nad štartom. Začiatok (server, prehliadač, vstup do hry) berie z choc.mjs.
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs';
import path from 'node:path';
const D = import.meta.dirname, [ID = 'velky', KV = 'full', ROK = 'leto'] = process.argv.slice(2), hlava = readFileSync(path.join(D, 'choc.mjs'), 'utf8').split("\nawait poc('leto'")[0].replace('await g.goto(', `await g.addInitScript(() => { document.hasFocus = () => false; localStorage.setItem('mytn_detaily', JSON.stringify('${KV}')); }); await g.goto(`);
const chvost = `
await poc('${ROK}', 'jasno', 13); await g.evaluate(() => { window.NL = 0; MYTN.letisko.choc.smie = () => true; MYTN.letisko.choc.naStart('${ID}').then(() => { window.NL = 1; }); }); ok('štart sa načítal', await cakaj(() => window.NL && MYTN.letisko.choc.blizko && MYTN.land.ch.size > 40, 200), await g.evaluate(() => [window.NL, MYTN.letisko.choc.blizko, MYTN.land.ch.size])); await krok(60); await cakaj(() => MYTN.land.miss === 0, 60);
const mer = await g.evaluate(() => { const M = MYTN, C = M.letisko.choc, L = M.land, z = (x, y) => { const m = L.at(x, y); return m ? m[0] : null; }, r = (v) => v === null ? null : Math.round(v * 100) / 100, O = [];
  const prejdi = (o, n) => { if (!o || !o.position) return; o.updateWorldMatrix(true, false); const e = o.matrixWorld.elements, g = z(e[12], e[14]); O.push([n, r(e[13] - (g ?? 0)), r(Math.hypot(e[12] - C.sx, e[14] - C.sz))]); };
  (C.O || []).forEach((o, i) => prejdi(o.G || o, 'vec ' + i + ' ' + ((o.G || o).name || ''))); if (C.stoj) prejdi(C.stoj.G, 'moje rogalo'); if (C.L) { C.L.r.forEach((q, i) => { prejdi(q.m.G, 'rogalo ' + i); prejdi(q.o.G, 'rogalista ' + i); }); (C.L.p || []).forEach((q, i) => { prejdi(q.m, 'padák ' + i); prejdi(q.o.G, 'paraglajdista ' + i); }); if (C.L.t) prejdi(C.L.t.G, 'tréner'); }
  M.scene.traverse((o) => { if (o.userData && o.userData.stavba && Math.hypot(o.position.x - C.sx, o.position.z - C.sz) < 200) prejdi(o, 'stavba ' + o.userData.stavba); });
  const p = M.peso; window.PK = Object.keys(p).join(" "); return { zem: r(z(C.sx, C.sz)), h0: M.net.raw.h0, stred: [r(C.sx), r(C.sz)], hrac: [r(p.x - C.sx), r(p.y - (z(p.x, p.z) ?? 0)), r(p.z - C.sz)], O }; });
console.log('${ID} ${KV}', JSON.stringify(mer)); if (process.env.KLUCE) console.log(await g.evaluate(() => window.PK));
process.env.SNIM = '1'; await snim('${ID}-${KV}-${ROK}-1'); await g.evaluate(() => { const p = MYTN.peso; p.yaw = (p.yaw || 0) + 2.1; p.a = (p.a || 0) + 2.1; }); await krok(4); await snim('${ID}-${KV}-${ROK}-2');
if (process.env.LET) { // snímka z letu vysoko nad zemou: nad 300 m sa kreslí len vzdialená krajina a zem musí byť vidno
  const r = await g.evaluate(async (h) => { const C = MYTN.letisko.choc; C.sadni(); const J = MYTN.peso.auto; if (!J) return 'nesedí'; J.let = 1; J.T.v = 12; J.tV = J.cas - 20; for (let i = 0; i < 40; i++) { J.T.y += h / 40; J.T.v = 12; MYTN.step(0.05); } for (let i = 0; i < 30; i++) { J.T.v = 12; MYTN.step(0.05); await new Promise((k) => setTimeout(k, 60)); } return [Math.round(J.ag), MYTN.land.zVysky, MYTN.land.far.visible, MYTN.land.far.zVysky || 0]; }, +process.env.LET);
  console.log('let', JSON.stringify(r)); await snim('${ID}-${KV}-${ROK}-let'); }
await b.close(); srv.close(); process.exit(0);
`;
const f = path.join(D, '.choc-objekty-' + process.pid + '.mjs'); writeFileSync(f, hlava + chvost); try { await import(f); } finally { try { unlinkSync(f); } catch { /* už zmazaný */ } }
