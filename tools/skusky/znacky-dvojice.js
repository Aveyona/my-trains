// Rovnaké značky pri sebe v hotovej hre, aj po prestavbe štvorcov: JS=tools/skusky/znacky-dvojice.js R=400 python3 tools/kontrola.py výstup.json šírka,dĺžka …
// Celú sieť bez prehliadača za pár sekúnd prejde tools/kontrola-dvojic.mjs. O = chyby [popis, dĺžka, šírka, text, vzdialenosť]; posledný riadok sú počty pred prestavbou a po nej.
(R) => {
  const M = MYTNED, W = M.world, O = [], vsetky = () => [...W.znG.values()].flat(), postav = () => { for (let i = 0; i < 1500; i++) W.update(M.T, 6); };
  const najdi = (kedy) => { const L = vsetky(); L.forEach((a, i) => L.slice(0, i).forEach((b) => { const p = a[3], q = b[3], x = a[0] - b[0], z = a[1] - b[1]; if (p.t === q.t && p.v === q.v && p.fx * q.fx + p.fz * q.fz > 0.7 && Math.hypot(x, z) < 14 && Math.abs(x * p.fz - z * p.fx) < 2.2) O.push(['rovnaké ' + kedy, ...M.upr.gps(a[0], a[1]).slice(0, 2).map(Math.round), p.t + p.v, +Math.hypot(x, z).toFixed(1)]); })); return L.length; };
  postav(); const n = najdi('po postavení'); for (const g of W.loaded.values()) g.userData.znova = 1; postav(); const m = najdi('po prestavbe'); O.push(['súčet', 0, 0, `značiek ${n}, po prestavbe ${m}`, 0]); return { O, poc: {}, bez: 0 };
}
