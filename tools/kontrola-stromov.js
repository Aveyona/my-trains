// Stromy, ktoré stoja na poli, v areáli alebo na spevnenej ploche, beží v stránke Map editora (tools/kontrola-stromov.py). Vráti { n: počet stromov, O: [[druh, pôvod, dĺžka*1e7, šírka*1e7, výška], …], K: počty všetkých stromov podľa pôvodu }.
(R) => {
  const M = MYTNED, { land, T, trees } = M, AREAL = new Set(['industrial', 'commercial', 'retail', 'quarry', 'railway', 'bus_station', 'garages', 'military', 'construction', 'depot', 'landfill']), N = 1024, ZP = 11, O = [], K = {}; let n = 0;
  const vn = (P, x, z) => { let v = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > z) !== (P[j + 1] > z) && x < (P[j] - P[i]) * (z - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) v = !v; return v; };
  const okraj = (r, x, z) => { let m = 1e9; for (const g of r) for (let i = 2; i < g.length; i += 2) { const ax = g[i - 2], az = g[i - 1], dx = g[i] - ax, dz = g[i + 1] - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1e-9))); m = Math.min(m, Math.hypot(ax + dx * k - x, az + dz * k - z)); } return m; };
  const v = (f, x, z) => x > f.x0 && x < f.x1 && z > f.z0 && z < f.z1 && f.r.filter((g) => vn(g, x, z)).length % 2 === 1;
  /** satelit okolo bodu: podiel poľa a stromov v poli 3 × 3 (asi 14 m na bod) */
  const sat = (x, z) => { const i = Math.floor(land.t.tx(x, ZP) * N), j = Math.floor(land.t.ty(z, ZP) * N), o = [0, 0, 0]; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const X = i + a, Y = j + b, t = land.t.p.get(ZP + '/' + (X >> 10) + '/' + (Y >> 10)); if (t && t.ok === 1) o[t.data[(Y & 1023) * N + (X & 1023)]]++; } return o; };
  const LU = []; for (const t of land.t.v.values()) if (t.z >= 14) for (const f of (t.data && t.data.landuse) || []) if (f.t === 3 && AREAL.has(f.c) && f.x1 > T.x - R && f.x0 < T.x + R && f.z1 > T.z - R && f.z0 < T.z + R) LU.push(f);
  for (const c of land.ch.values()) for (const t of c.trees || []) {
    const x = t[0], z = t[2]; if (Math.hypot(x - T.x, z - T.z) > R) continue; n++; const a = land.at(x, z); if (!a) continue;
    const po = t[7] ? 'editor' : t.presne === 2 ? 'výsadba' : t.presne === 1 ? 'mapa' : t.presne === 0 ? 'laser' : a[3] >= 100 ? 'les' : 'vymyslený', ker = t[3] === 4 ? ' ker' : ''; K[po + ker] = (K[po + ker] || 0) + 1;
    const S = sat(x, z), g = M.upr.gps(x, z), daj = (d) => O.push([d, po + ker, Math.round(g[0]), Math.round(g[1]), +(trees.types[t[3]].H * t[4]).toFixed(1)]);
    const P = (c.po || []).find((p) => p.f.pl !== undefined && v(p.f, x, z)); if (P) { const m = okraj(P.f.r, x, z); if (m > 5) daj('pole ' + (S[2] ? 'pri satelitných stromoch' : S[1] > 6 ? 'potvrdené satelitom' : 'len z mapy')); }
    else if (S[1] === 9 && !(c.po || []).some((p) => p.f.pl !== undefined && okraj(p.f.r, x, z) < 6)) daj('satelitné pole');
    if (LU.some((f) => v(f, x, z))) daj('areál ' + LU.find((f) => v(f, x, z)).c + (S[2] ? ' so satelitnými stromami' : ''));
    if (a[1] < 30 && a[3] < 100 && a[2] < 90) daj('spevnená plocha');
  }
  return { n, O, K };
}
