// Stojí v jame točne stĺpik priecestia, stožiar, lampa alebo značka? JS=tools/kontrola-tocne.js R=60 python3 tools/kontrola.py výstup.json šírka,dĺžka …   (stredy toční sú v assets/tocne.json, kľúč p)
(R) => {
  const M = MYTNED, { net, T, world: W } = M, O = [], daj = (d, x, z, t) => { const g = M.upr.gps(x, z); O.push([d, Math.round(g[0]), Math.round(g[1]), t, 1]); }; let n = 0; for (let ok = 0; n < 6000 && ok < 40; n++) { W.update(T, 6); ok = W.robS || [...W.loaded.values()].some((g) => g.userData.znova) ? 0 : ok + 1; }
  let poc = 0; const p = (d, x, z) => { if (Math.hypot(x - T.x, z - T.z) > R) return; poc++; if (net.vTocni(x, z, -0.7)) daj('v jame točne', x, z, d); };
  for (const q of W.stlpy) p('stožiar alebo lampa', q.x, q.z); for (const q of W.brany) for (const a of q.nohy) p('brána', a[0], a[1]); for (const l of W.znG.values()) for (const z of l) p('značka ' + z[2], z[0], z[1]); for (const l of W.navest.values()) for (const q of l) if (!q.kopia) p('návestidlo ' + q.ref, q.x - q.fz * q.o, q.z + q.fx * q.o);
  const P = M.cars; P.gn = -1; P.crossings(); for (const g of P.groups) for (const q of P.stlpiky(g)) p('stĺpik priecestia', g.x + q.px, g.z + q.pz); return { O, poc, bez: 0 };
}
