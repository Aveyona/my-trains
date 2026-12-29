// Vjazdy do budov: kde kolaj vchádza do haly alebo depa, je v stene tmavá otvorená brána; kde cesta z mapy vedie popod dom, je v ňom prejazd. Bez nich by vlak aj auto prechádzali plnou stenou.
const TMA = [0.012, 0.012, 0.014], RAM = [0.2, 0.2, 0.19];

/** priesečník úsečiek ab a cd: [podiel na ab, podiel na cd], alebo null */
function kriz(ax, az, bx, bz, cx, cz, dx, dz) { const ux = bx - ax, uz = bz - az, vx = dx - cx, vz = dz - cz, D = ux * vz - uz * vx; if (Math.abs(D) < 1e-6) return null; const t = ((cx - ax) * vz - (cz - az) * vx) / D, s = ((cx - ax) * uz - (cz - az) * ux) / D; return t < 0 || t > 1 || s < 0 || s > 1 ? null : [t, s]; }

/** Vráti počet nakreslených vjazdov. B = siete štvorca, g/n = pôdorys, r0 = kde v B.p dom začína, segs = kolaje [x0, z0, x1, z1, y0, y1, 1 most / 2 tunel], cesty = [[x0, z0, x1, z1, polovica šírky]], zem(x, z) */
export function vjazdy(B, g, n, r0, f, segs, cesty, ox, oz, zem) {
  const vedla = (s) => Math.max(s[0], s[2]) < f.x0 || Math.min(s[0], s[2]) > f.x1 || Math.max(s[1], s[3]) < f.z0 || Math.min(s[1], s[3]) > f.z1, K = segs.filter((s) => !s[6] && !vedla(s)), C = cesty.filter((s) => !vedla(s)); if (!K.length && !C.length) return 0; const r1 = B.p.length; let poc = 0;
  for (let i = 0; i < n; i++) {
    const ax = g[2 * i], az = g[2 * i + 1], bx = g[2 * i + 2], bz = g[2 * i + 3], L = Math.hypot(bx - ax, bz - az); if (L < 3.2) continue; const ux = (bx - ax) / L, uz = (bz - az) / L, bolo = [];
    /** vrch steny v rohu domu; brána nesmie trčať nad odkvap */
    const vrch = (x, z) => { let m = -1e9; for (let k = r0; k < r1; k += 3) if (Math.abs(B.p[k] + ox - x) < 0.06 && Math.abs(B.p[k + 2] + oz - z) < 0.06) m = Math.max(m, B.p[k + 1]); return m; }; let top = null;
    const otvor = (s, sir, vys, kol) => {
      const q = kriz(ax, az, bx, bz, s[0], s[1], s[2], s[3]); if (!q) return; const l = Math.hypot(s[2] - s[0], s[3] - s[1]), sin = Math.abs((s[2] - s[0]) * uz - (s[3] - s[1]) * ux) / l; if (sin < 0.35) return; // kolaj popri stene
      const w = Math.min(L - 0.4, sir / sin), m = Math.max(0.2 + w / 2, Math.min(L - 0.2 - w / 2, q[0] * L)); if (bolo.some((v) => Math.abs(v - m) < 1.5)) return; bolo.push(m); if (top === null) top = Math.min(vrch(ax, az), vrch(bx, bz));
      const y0 = (kol ? s[4] + (s[5] - s[4]) * q[1] : zem(ax + ux * m, az + uz * m)) - 0.4, y1 = Math.min(y0 + 0.4 + vys, top - 0.3); if (y1 - y0 < 2.4) return; poc++;
      for (const [r, von, col] of [[0.22, 0.05, RAM], [0, 0.09, TMA]]) for (const sd of [1, -1]) { const nx = -uz * sd, nz = ux * sd, P = (u, y) => [ax + ux * u + nx * von - ox, y, az + uz * u + nz * von - oz], a = P(m - w / 2 - r, y0), b = P(m + w / 2 + r, y0), c = P(m + w / 2 + r, y1 + r), d = P(m - w / 2 - r, y1 + r); for (const v of sd > 0 ? [a, b, c, a, c, d] : [b, a, d, b, d, c]) { B.p.push(...v); B.n.push(nx, 0, nz); B.c.push(...col); B.u.push(0, 0.1, 0); } }
    };
    for (const s of K) otvor(s, 4.6, 5.3, true); for (const s of C) otvor(s, 2 * s[4] + 0.8, 4.2, false);
  }
  return poc;
}
