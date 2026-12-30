// Zväčšený živý pohľad: žlté tlačidlo Späť na pult nesmie prekrývať mapku ani tri tlačidlá, na počítači aj na mobile, pri každom stave mapy. Púšťa sa cez plan.mjs:
// KROKY=tools/skusky/pohlad-mapka.mjs node tools/skusky/plan.mjs "Kraľovany" 09:00:00
export default async (g, snim, chyba) => {
  await g.evaluate(() => { const nv = document.querySelector('.mt-pnv'), O = MYTN.online; if (nv) nv.hidden = true; O.plan.skry(); O.vStan = -1; const f = () => { MYTN.loop(performance.now()); setTimeout(f, 4); }; f(); O.kresli(); });
  const cakaj = (c) => g.waitForFunction((c) => MYTN.pohlad.je === c && !MYTN.pohlad.bezi && !MYTN.pohlad.text, c, { timeout: 90000 });
  const id = await g.evaluate(() => { const O = MYTN.online, G = O.graf, T = G.dnes().find((T) => { const p = G.poloha(T); return p && !p.stoji && p.v > 10 && T.Z.length - p.i > 1; }); O.vyberVlak(T.id, true); return T.id; }); await cakaj('v' + id);
  await g.click('.mt-poh [data-p=velky]'); await g.waitForTimeout(800);
  for (const [n, width, height] of [['pc', 1280, 720], ['notebook', 1366, 650], ['vyska', 390, 780], ['sirka', 844, 390]]) {
    await g.setViewportSize({ width, height }); await g.waitForTimeout(1500);
    for (const m of ['0', '1', '2']) {
      const z = await g.evaluate(async (m) => { const A = document.querySelector('#mytn-app'), B = document.querySelector('.mt-pohs').getBoundingClientRect(); A.dataset.map = m; const V = document.querySelector('.mt-dot .viac'), bolo = V.hidden, Z = [];
        for (const h of [true, false]) { V.hidden = h; await new Promise((r) => setTimeout(r, 200)); for (const e of A.querySelectorAll('.mt-map,.mt-map *,.mt-dot .hlt button,.mt-dot .viac,.mt-next,.mt-cp,.mt-sw')) { const r = e.getBoundingClientRect(); if (e.checkVisibility({ visibilityProperty: true }) && r.width && r.height && r.left < B.right && r.right > B.left && r.top < B.bottom && r.bottom > B.top) Z.push(e.className || e.tagName); } }
        V.hidden = true; const T = [...A.querySelectorAll('.mt-dot .hlt button')].map((e) => e.getBoundingClientRect()); for (const e of A.querySelectorAll('.mt-next,.mt-cp,.mt-sw,.mt-radio,.mt-toast.on' + (m === '1' ? ',.mt-map' : ''))) { const r = e.getBoundingClientRect(); if (e.checkVisibility({ visibilityProperty: true }) && r.width && T.some((q) => r.left < q.right && r.right > q.left && r.top < q.bottom && r.bottom > q.top)) Z.push('tlačidlá a ' + e.className); }
        V.hidden = bolo; const H = [...A.querySelectorAll('.mt-dot .hlt button')].filter((e) => e.checkVisibility({ visibilityProperty: true })).map((e) => e.getBoundingClientRect()); return { Z: [...new Set(Z)], hl: H.length, von: H.filter((r) => r.left < 0 || r.right > innerWidth || r.bottom > innerHeight).length }; }, m);
      chyba(!z.Z.length && z.hl === 3 && !z.von, `${n}, mapa ${m}: Späť nič neprekrýva ${z.Z.join(', ')} (tlačidiel ${z.hl}, mimo obrazu ${z.von})`); await snim(`spat-${n}-${m}`);
    }
  }
  await g.evaluate(() => { document.querySelector('#mytn-app').dataset.map = '0'; }); await g.setViewportSize({ width: 1280, height: 720 }); await g.click('.mt-pohs'); await g.waitForTimeout(500); chyba(await g.evaluate(() => !MYTN.online.map.hidden), 'tlačidlo vráti na pult');
};
