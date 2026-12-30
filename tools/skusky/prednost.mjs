// Prednosť pri výhybkách pre hráča s najväčším podielom v stanici: upozornenie, dobehnutie postavenej cesty, odovzdanie, návrat, pohľad majiteľa podielu, počítač aj mobil.
// KROKY=tools/skusky/prednost.mjs node tools/skusky/plan.mjs "Vrútky" 09:00:00   (server premávky je skutočná trieda Kolajisko, web je napodobený)
export default async (g, snim, chyba) => {
  await g.evaluate(() => {
    const O = MYTN.online; K.vypravca([1, 2]); O.h.spojenie = () => ({ prihl: 1, posledne: { ver: '1.12.0' }, posli: (d) => { poslane.push(d); if (d.k === 'vyp') K.prikaz(1, d); return true; } }); O.graf.poloha = () => null; O.plan.vC = null; O.hraci = [{ id: 2, meno: 'Beáta', d: { st: -1, x: 0, y: 0, vlak: '', v: 0 } }];
    K.h.posliDis = (d, id) => { if (id === 1) O.kol.sprava(d); else window.pre2 = d; }; O.kol.stanica(O.plan.st); window.prv = (id, tu) => O.plan.prednost.nova(id ? { pl: O.meno(O.plan.st), id, meno: id === 1 ? 'Skuska' : 'Beáta', tu } : null);
    window.stav = () => { const p = O.plan; return { t: p.q('i').textContent, r: p.q('.pc').textContent, smie: p.smie, ma: p.ma, C: p.cesty.C.length, ST: [...K.ST].map(([s, q]) => [s, q[0]]), V: [...K.V].map(([k, v]) => [k, v[0]]) }; };
  });
  const s = () => g.evaluate(() => stav()), po = (ms) => g.waitForTimeout(ms); await po(300); let q = await s(); chyba(q.smie && q.ST[0][1] === 1, 'stanicu ovládam ja');
  await g.evaluate(() => prv(2, false)); q = await s(); chyba(q.smie && /Prednosť tu má Beáta/.test(q.t), 'keď tam majiteľ podielu nie je, ovláda ju ktokoľvek: ' + q.t); await snim('prednost-kto');
  // cesta cez výhybku, potom príde majiteľ podielu
  const c = await g.evaluate(() => { const P = MYTN.online.plan, N = P.D.N; for (const v of P.D.V) { const l = v.l.find((k) => k >> 1 !== P.cesty.h.plati(v.key)), e = v.key >> 1; if (l === undefined) continue; const z = [[e, v.key & 1 ? 1 : -1], [l >> 1, l & 1 ? -1 : 1]]; if (!N.edges[l >> 1] || P.cesty.prekazka(z)) continue; const zle = P.cesty.postav(z, 'skúšobná cesta'); if (!zle) return { key: v.key, ciel: l >> 1 }; } return null; });
  chyba(!!c, 'cesta je postavená'); const iny = await g.evaluate((c) => { const P = MYTN.online.plan, v = P.D.V.find((q) => q.key !== c.key), k = P.cesty.h.plati(v.key), n = v.l.find((q) => q >> 1 !== k) >> 1; P.cesty.prehod(v.key, n); return { key: v.key, pred: k }; }, c); await po(1200);
  await g.evaluate(() => prv(2, true)); await po(600); q = await s(); chyba(!q.smie && !q.ma && q.C === 1 && q.ST[0][1] === 1, 'kým cesta beží, stanicu držím, nové nestaviam: ' + q.t); await snim('prednost-dobieha');
  await g.evaluate(() => K.prikaz(2, { kom: 'stanica', st: MYTN.online.plan.st })); chyba(await g.evaluate(() => pre2.kto === 1), 'server ju majiteľovi zatiaľ nedá');
  // bezpečnosť: výhybku pod vlakom hráča neprestaví ani ten, kto má prednosť
  await g.evaluate(() => MYTN.online.plan.cesty.zrus(MYTN.online.plan.cesty.C[0].id)); await po(1500); q = await s(); chyba(q.ma === 2 && !q.ST.length, 'po ceste sa stanica uvoľní'); chyba(new Map(q.V).get(iny.key) === iny.pred, 'ručne prestavená výhybka sa vrátila automatike');
  await g.evaluate(() => K.prikaz(2, { kom: 'stanica', st: MYTN.online.plan.st })); chyba(await g.evaluate(() => pre2.kto === 2), 'majiteľ podielu ju má');
  const b = await g.evaluate((c) => { const l = MYTN.online.plan.LK.get(c.key), z = [[c.key >> 1, c.key & 1 ? 1 : -1], [l[0] >> 1, l[0] & 1 ? -1 : 1]]; K.H.set(9, { z, zn: 2, n: 2, zs: [], vy: [], blok: null, mal: new Set() }); K.V.delete(c.key); K.prikaz(2, { kom: 'vyh', key: c.key, ciel: c.ciel }); const pod = K.V.has(c.key); K.H.delete(9); K.prikaz(2, { kom: 'vyh', key: c.key, ciel: c.ciel }); const hned = K.V.has(c.key); K.kto.get(c.key)[1] -= 181e3; K.prikaz(2, { kom: 'vyh', key: c.key, ciel: c.ciel }); return [pod, hned, (K.V.get(c.key) || [])[0] === c.ciel]; }, c); chyba(!b[0], 'výhybka pod vlakom sa neprestaví ani s prednosťou'); chyba(!b[1], 'výhybku, ktorú práve menil predošlý výpravca, ešte nie'); chyba(b[2], 'po troch minútach ju prestaví');
  await po(21000); q = await s(); chyba(q.ma === 2 && q.ST[0][1] === 2, 'stanicu mu neberiem späť: ' + q.t); await snim('prednost-odovzdana');
  await g.evaluate(() => { K.prikaz(2, { kom: 'stanica', st: -1 }); prv(2, false); }); await po(500); q = await s(); chyba(q.smie && q.ST[0][1] === 1, 'keď majiteľ odíde, ovládam ju znova');
  // ja som majiteľ podielu, stanicu má niekto iný
  await g.evaluate(() => { const O = MYTN.online, st = O.plan.st; K.prikaz(1, { kom: 'stanica', st: -1 }); K.prikaz(2, { kom: 'stanica', st }); O.kol.stanica(st); prv(1, true); }); await po(400); q = await s(); chyba(q.ma === 2 && /najväčší podiel, máš prednosť/.test(q.t), 'čakám s prednosťou: ' + q.t); await snim('prednost-cakam');
  await g.evaluate(() => K.prikaz(2, { kom: 'stanica', st: -1 })); await po(1600); q = await s(); chyba(q.smie && q.ST[0][1] === 1 && /Máš tu najväčší podiel/.test(q.t), 'po uvoľnení ju dostanem do sekundy: ' + q.t); await snim('prednost-moja');
  await g.evaluate(() => prv(0)); q = await s(); chyba(q.smie && /^Ťukni na výhybku/.test(q.t), 'bez podielov platí všetko ako doteraz'); await g.evaluate(() => prv(2, false));
};
