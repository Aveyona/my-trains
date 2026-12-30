// Časť moje-depo.mjs (LEN=jazda POZ=LM5): celá cesta v hre. Starý pozemok v Liptovskom Mikuláši → bezplatný presun na POZ → hala → jazda rušňom z trate do haly a späť na trať, potom 12 hodín vlakov z grafikonu. OBR=1 uloží aj obrázky.
import { build } from 'esbuild';
import { existsSync } from 'node:fs';
export async function jazda({ g, kam, kl, over, R, POZ, stary, ja }) {
  g.setDefaultTimeout(180000); const LM = POZ === 'LM5';
  const o = await build({ stdin: { contents: "export { hladaj, naTrat } from './src/vyjazd-cesta.js'; export { POZEMKY, OS } from './src/depo-pravidla.js';", resolveDir: R }, bundle: true, write: false, format: 'iife', globalName: 'VC', logLevel: 'error' }); await g.addScriptTag({ content: o.outputFiles[0].text + ';window.VC=VC;' });
  // depo na starom pozemku bez prípojky, v Mikuláši ešte bez haly
  stary([{ i: 1, t: 'kanc', x: -30, z: -12, r: 0, c: 8000 }, ...(LM ? [] : [{ i: 2, t: 'hala', x: 10, z: 5, r: 30, c: 25000 }])]); await g.evaluate(async () => { const m = MYTN.mojeDepo; await m.posli({ akcia: 'stav' }); m.tab = 'depo'; m.kresli(); }); await kl('presun'); await kl('vyber', POZ); over('pri presune je príjem zo zaplatenej ceny', true, await g.evaluate(() => /zarábať 500 €/.test(document.querySelector('.mt-md').textContent.replace(/\u00a0/g, ' ')))); await kl('presunut'); await g.waitForFunction((p) => MYTN.mojeDepo.ja.poz === p, POZ); over('presunuté', POZ, ja().poz);
  if (LM) over('bez haly koľaj nie je', true, await g.evaluate(() => /postavíš halu/.test(document.querySelector('.mt-md').textContent)));
  const idx = await g.evaluate((p) => 2000000 + VC.POZEMKY.findIndex((q) => q.id === p), POZ), krok = (n, d = 0.05) => g.evaluate(([n, d]) => { for (let i = 0; i < n; i++) MYTN.step(d); }, [n, d]);
  await g.evaluate(() => { MYTN.mojeDepo.zavri(); }); await g.evaluate(async (p) => { const q = VC.POZEMKY.find((x) => x.id === p), M = MYTN, i = M.net.stations.findIndex((s) => s.name === q.m); M.choose(i, 1); if (!M.S.ready || M.net.raw === undefined) await 0; M.depaH.tN = 0; }, POZ); await g.waitForFunction('MYTN.S.ready');
  console.log('rušeň:', await g.evaluate(async () => { const M = MYTN, r = document.querySelector('[data-m=rusen]'), o = [...r.options].find((x) => /^754/.test(x.value)) || [...r.options].find((x) => /^7/.test(x.value)); r.value = o.value; r.dispatchEvent(new Event('change', { bubbles: true })); for (let i = 0; i < 100 && !M.S.ready; i++) await new Promise((q) => setTimeout(q, 100)); return o.value; }));
  for (let i = 0; i < 8; i++) { await g.evaluate(async () => { MYTN.depaH.t = 0; await MYTN.net.load(MYTN.center.x, MYTN.center.z, 6000, () => 0).catch(() => {}); }); await krok(10); await g.waitForTimeout(400); }
  const mam = () => g.evaluate((e) => !!MYTN.net.edges[e], idx);
  await g.evaluate(() => { const M = MYTN; localStorage.setItem('mytn_seen', '1'); M.go(); if (M.S.start) M.start.zrus(); M.vlak.set([], M.spec()); M.place(M.sel.st, M.sel.east); M.S.napVsade = 1; });
  await krok(20); console.log('jazda:', await g.evaluate(() => [MYTN.net.stations[MYTN.sel.st].name, MYTN.spec().meno || MYTN.vlak.L, MYTN.vlak.voz.length, MYTN.S.run].join(', ')));
  if (LM) { // hala sa postaví, až keď hráč už jazdí: koľaj pribudne za jazdy
    over('pred halou koľaj v krajine nie je', false, await mam()); await g.evaluate(() => { MYTN.mojeDepo.otvor(); }); await g.waitForFunction("document.querySelector('.mt-md [data-a=pridaj]') || document.querySelector('.mt-md [data-a=tab]')"); if (!(await g.locator('.mt-md [data-a=pridaj]').count())) await kl('tab', 'depo'); await g.waitForSelector('.mt-md [data-a=pridaj]', { state: 'attached' }); await kl('pridaj', 'hala'); await kl('uloz'); await kl('ano'); await g.waitForFunction('!MYTN.mojeDepo.zmenene'); await g.evaluate(() => MYTN.mojeDepo.zavri()); for (let i = 0; i < 20 && !(await mam()); i++) { await g.evaluate(() => { MYTN.depaH.tN = 0; MYTN.depaH.t = 0; }); await krok(5); await g.waitForTimeout(300); }
  }
  else await g.evaluate(() => MYTN.depaH.nacitaj());
  over('koľaj do depa je v sieti', true, await mam());
  const ist = (kam) => g.evaluate(async ([idx, kam]) => {
    const M = MYTN, { S, net, vlak } = M, zakaz = (e) => net.edges[e].rz !== 1435 || (!!net.edges[e].depo && e !== idx), dnu = (e, dir) => (e === idx && dir > 0 ? { d: net.edges[e].len - 4 } : null), ciel = kam === 'dnu' ? dnu : VC.naTrat(net, zakaz), T = []; let kl = '', max = 0, hot = false, stop = '', U0 = null, n = 0, sk = S.dist;
    for (; n < 40000; n++) {
      if (n % 400 === 0) { await net.load(M.center.x, M.center.z, 6000, () => 0).catch(() => {}); await new Promise((r) => setTimeout(r, 1)); }
      if (n % 8 === 0) {
        const F = M.celo(1), B = M.celo(-1), L = F.over + B.over + Math.abs(vlak.L || 0), hala = net.edges[idx];
        const poz = [S.front, S.rear].map((l) => l.e); if (kam === 'von' && poz.every((e) => net.edges[e].main) && Math.abs(S.dist - sk) > 60) { hot = true; break; }
        if (kam === 'dnu' && F.l.e === idx && S.front.e === idx && Math.max(F.l.s, B.l.s) > hala.len - 6) { if (Math.abs(S.v) < 0.05) { hot = true; break; } S.power = 0; S.brake = 9; M.step(0.05); continue; }
        if (kam === 'dnu' && B.l.e === idx && Math.max(F.l.s, B.l.s) > hala.len - 6) { if (Math.abs(S.v) < 0.05) { hot = true; break; } S.power = 0; S.brake = 9; M.step(0.05); continue; }
        const c = VC.hladaj(net, [{ e: F.l.e, s: F.l.s, d: F.l.d, sg: 1 }, { e: B.l.e, s: B.l.s, d: -B.l.d, sg: -1 }], Math.max(17, L), ciel, { zakaz }); if (!c) { stop = 'cesta sa nenašla z ' + F.l.e; break; } if (!U0) U0 = c.U.map((u) => [u.sg, Math.round(u.m)]);
        const u = c.U[0], posl = c.U.length === 1; for (const [k, i] of u.sw) { net.state.set(k, i); M.rucne.add(k); } const v = Math.min(9, Math.max(0.7, Math.sqrt(0.5 * Math.max(0, u.m - (posl && kam === 'dnu' ? 1 : 0)))));
        S.emerg = false; if (S.rev !== u.sg) { S.power = 0; S.brake = 8; if (Math.abs(S.v) < 0.03) S.rev = u.sg; } else { S.brake = Math.abs(S.v) > v + 0.4 ? 5 : 0; S.power = Math.abs(S.v) < v ? 3 : 0; }
        const t = u.sg + ' ' + c.U.length; if (t !== kl) { kl = t; T.push(`${Math.round(n * 0.05)} s: ${u.sg > 0 ? 'vpred' : 'vzad'} ${Math.round(u.m)} m, úsekov ${c.U.length}`); }
      }
      M.step(0.05); max = Math.max(max, Math.abs(S.v)); if (S.havaria) { stop = 'havária'; break; }
    }
    const l = S.front, p = net.at(l.e, l.s), q = VC.POZEMKY[idx - 2000000], a = q.u * Math.PI / 180, X = p.x - net.X(q.lo), Z = p.z - net.Z(q.la); return { hot, stop, T, U0, s: Math.round(n * 0.05), m: Math.round(Math.abs(S.dist - sk)), kmh: Math.round(max * 3.6), e: l.e, len: Math.round(net.edges[l.e].len), miesto: [+(X * Math.cos(a) + Z * Math.sin(a)).toFixed(1), +(-X * Math.sin(a) + Z * Math.cos(a)).toFixed(1)] };
  }, [idx, kam]);
  const foto = async (n) => { if (!process.env.OBR) return; await g.evaluate(async () => { const M = MYTN; M.S.view = 1; Object.assign(M.look, { dist: 55, op: 0.4, oy: 2.4 }); document.querySelectorAll('.mt-nac,.mt-load').forEach((e) => { e.hidden = true; }); for (let i = 0; i < 60; i++) { M.depaH.t = 0; M.step(0.02); M.draw(); await new Promise((r) => setTimeout(r, 50)); if (i > 25 && !M.renderer.poslCaka) break; } }); await g.screenshot({ path: `${kam}-${POZ}-${n}.jpg`, quality: 85, type: 'jpeg' }); };
  const d = await ist('dnu'); console.log(JSON.stringify(d)); over('z trate až do haly', [true, ''], [d.hot, d.stop]); over('rušeň stojí na osi haly', true, Math.abs(d.miesto[1] - 14) < 0.5); await foto('1-v-hale');
  const v = await ist('von'); console.log(JSON.stringify(v)); over('z haly späť na trať', [true, ''], [v.hot, v.stop]); await foto('2-na-trati');
  // dvanásť hodín grafikonu okolo stanice: kadiaľ šli vlaky, na koľaj do depa nesmie ani jeden
  const a = await g.evaluate(async (idx) => {
    const M = MYTN, { ai, net } = M, D = Date.now, P = performance.now, skut = P.bind(performance), t0 = skut(); let cas = D(), pn = skut(); Date.now = () => cas; performance.now = () => pn; ai.max = 4; const vid = new Set(), dnu = new Set(), od = new Set(VC.POZEMKY[idx - 2000000].od.map((k) => k >> 1)), pri = new Set(); let n = 0;
    try { for (; n < 4320 && skut() - t0 < 200000; n++) { cas += 1e4; pn += 500; ai.update(0.05, M.graf, new Set(), []); for (const [id, q] of ai.V) { if (!q.ok || !q.V.P) continue; vid.add(id); for (const p of q.V.P) { if (net.edges[p.e] && net.edges[p.e].depo) dnu.add(id); if (od.has(p.e)) pri.add(id); } } if (n % 50 === 0) await new Promise((r) => setTimeout(r, 0)); } } finally { Date.now = D; performance.now = P; }
    return { hodin: +(n * 10 / 3600).toFixed(1), vlaky: vid.size, priVyhybke: pri.size, dnu: [...dnu] };
  }, idx); console.log(JSON.stringify(a)); over('vlaky z grafikonu jazdili', true, a.vlaky > 0); over('žiadny z nich nezašiel na koľaj do depa', [], a.dnu);
  // predĺženie vlaku za koniec kusej koľaje nesmie viesť do depa
  over('vlak na kusej koľaji sa nepredĺži do depa', true, await g.evaluate((idx) => { const M = MYTN, N = M.net; return VC.POZEMKY[idx - 2000000].od.every((k) => { const E = N.edges[k >> 1], o = { K: [[E.i, k & 1 ? 1 : -1, E.len]], x: E.len / 2 }; M.ai.predlz(o, 400); return !o.K.some((q) => q[0] >= 2000000); }); }, idx));
}
