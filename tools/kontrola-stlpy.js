// Stĺpy trolejí, brány a značky v nakreslených domoch (aj v halách nad koľajou). Spúšťa: JS=tools/kontrola-stlpy.js R=250 python3 tools/kontrola.py výstup.json [diel/počet] šírka,dĺžka …
// Miesta s halou nad koľajou vypíše python3 -I tools/domy-pri-kolaji.py. Vráti [druh, dĺžka, šírka, popis, hĺbka v dome v m]; 'súčet' = počet stĺpov, brán a hál.
(R) => {
  const M = MYTNED, { world: W, land, T } = M, O = [], gps = (x, z) => M.upr.gps(x, z).slice(0, 2).map(Math.round), S = [], us = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], k = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1e-9))); return Math.hypot(a[0] + dx * k - x, a[1] + dz * k - z); };
  let w = 0; for (let ok = 0; w < 6000 && ok < 40; w++) { W.update(T, 6); ok = W.robS || [...W.loaded.values()].some((g) => g.userData.znova) ? 0 : ok + 1; }
  for (const c of land.ch.values()) for (const h of c.hs || []) { const P = []; for (let i = 0; i < h.n; i++) P.push([h.g[2 * i], h.g[2 * i + 1]]); S.push({ P, h }); }
  const v = (x, z) => { let m = 0; for (const { P, h } of S) { if (x < h.x0 - 1 || x > h.x1 + 1 || z < h.z0 - 1 || z > h.z1 + 1) continue; let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > z) !== (P[j][1] > z) && x < (P[j][0] - P[i][0]) * (z - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; if (d) m = Math.max(m, Math.min(...P.map((p, i) => us(x, z, p, P[(i + 1) % P.length])))); } return m; };
  const daj = (t, x, z, p) => { const m = v(x, z); if (m > 0.15) O.push([t, ...gps(x, z), p, +m.toFixed(1)]); };
  for (const q of W.stlpy) daj(q.br ? 'stĺp brány' : 'stĺp', q.x, q.z, ''); for (const l of W.znG.values()) for (const z of l) daj('značka', z[0], z[1], z[2].split(',')[0]);
  let hal = 0; for (const c of land.ch.values()) hal += (c.haly || []).length; O.push(['súčet', 0, 0, `stĺpov ${W.stlpy.length}, brán ${W.brany.length}, hál ${hal}, krokov ${w}`, 0]); return { O, poc: {}, bez: 0 };
}
