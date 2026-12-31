// Železničné mosty: kde stoja piliere a skutočná podoba známych mostov. Pilier siaha HLBKA metrov pod koľaj, teda vždy až pod terén alebo dno, nech je dolina akokoľvek hlboká.
export const HLBKA = 90;
/** známe mosty: stred (stupne), rozpätia polí v metroch, typ. Ružín: štyri oceľové nitované konštrukcie po 69,3 m s hornou mostovkou zvlášť pre každú koľaj, tri spoločné betónové piliere
 *  (kosiceregion.com, poloha pilierov z ortofotomozaiky GKÚ, NLC 2019). Výška priehradoviny a sklon stien piliera sú odhad. */
const ZNAME = [{ la: 48.8762, lo: 21.1122, polia: [69.3, 69.3, 69.3, 69.3], typ: 'priehrada', vys: 7.5 }];

export function znamyTrat(net, e, A, B) {
  const p = net.at(e, (A + B) / 2); return ZNAME.find((m) => { const l = m.polia.reduce((a, b) => a + b, 0); return Math.abs(l - (B - A)) < 15 && Math.hypot(net.X(m.lo * 1e7) - p.x, net.Z(m.la * 1e7) - p.z) < 25; }) || null;
}
/** piliere mosta na hrane e od A po B: [{ s, x, z, y, tx, tz, w = šírka naprieč, d = hrúbka pozdĺž, h = o koľko nižšie než koľaj sa začína }] */
export function piliereTrat(net, e, A, B) {
  const L = B - A, z = znamyTrat(net, e, A, B), o = [], bod = (s) => { const p = net.at(e, s); return { s, x: p.x, z: p.z, y: net.y(e, s), tx: p.tx, tz: p.tz }; };
  if (z) { const k = L / z.polia.reduce((a, b) => a + b, 0); let s = A; for (const r of z.polia.slice(0, -1)) { s += r * k; o.push({ ...bod(s), w: 7.8, d: 3, h: z.vys + 1.1, skos: 1 }); } return o; }
  if (L <= 34) return o; const m = Math.round(L / 24), velky = L > 100;
  for (let i = 1; i < m; i++) for (const d of [0, 6, -6, 10, -10]) { const q = bod(A + L * i / m + d); if (net.vedla(q.x, q.z, q.y, 5, e, true) <= 3.9) continue; /* pilier nestojí na koľaji pod mostom */ o.push({ ...q, w: velky ? 4 : 3.6, d: velky ? 1.9 : 1.5, h: 1.2 }); break; }
  return o;
}
/** nakreslí pilier; skos = steny sa smerom dolu rozširujú */
export function pilierTrat(b, q, ox, oz, col) {
  const P = (u, v, y) => [q.x - ox + q.tx * u - q.tz * v, y, q.z - oz + q.tz * u + q.tx * v], y1 = q.y - q.h, y0 = q.y - HLBKA, r = q.skos ? (y1 - y0) : 0, a = q.d / 2, c = q.w / 2, A = a + r * 0.03, C = c + r * 0.05;
  for (const [u, v, s, t] of [[-1, -1, -1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, 1, 1, 1]]) b.quad(P(u * A, v * C, y0), P(s * A, t * C, y0), P(s * a, t * c, y1), P(u * a, v * c, y1), col);
  if (q.skos) { const e = 0.35, F = (u, v, y) => P(u * (a + e), v * (c + e), y); for (const [u, v, s, t] of [[-1, -1, -1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, 1, 1, 1]]) b.quad(F(u, v, y1 - 0.9), F(s, t, y1 - 0.9), F(s, t, y1), F(u, v, y1), col); b.quad(F(-1, -1, y1), F(-1, 1, y1), F(1, 1, y1), F(1, -1, y1), col); }
}
/** oceľová priehradová konštrukcia pod koľajou od a po c (časť mosta A až B) */
export function priehrada(b, net, e, A, B, a, c, m, ox, oz) {
  const l = m.polia.reduce((x, y) => x + y, 0), k = (B - A) / l, col = 0x5d544a; let s = A;
  for (const r of m.polia) {
    const R = r * k, n = 10, h = R / n; for (let i = 0; i < n; i++) {
      const s0 = s + i * h, s1 = s0 + h; if ((s0 + s1) / 2 < a || (s0 + s1) / 2 >= c) continue; const p = net.at(e, s0), q = net.at(e, s1), y = net.y(e, s0), z = net.y(e, s1), H = -0.75, D = -m.vys - 0.6, P = (g, t, v, w) => [g.x - ox - g.tz * v, t + w, g.z - oz + g.tx * v], T = (x, w, y2) => b.rod(x, w, y2, col, 4);
      for (const v of [-1.7, 1.7]) { T(P(p, y, v, H), P(q, z, v, H), 0.3); if (i > 0) T(P(p, y, v, H), P(p, y, v, D), 0.15); if (i > 0 && i < n - 1) T(P(p, y, v, D), P(q, z, v, D), 0.27); i < n / 2 ? T(P(p, y, v, i ? D : H), P(q, z, v, i ? H : D), 0.2) : T(P(p, y, v, i < n - 1 ? H : D), P(q, z, v, i < n - 1 ? D : H), 0.2); if (i === n - 1) T(P(p, y, v, D), P(q, z, v, H), 0.2); }
      if (i > 0) { T(P(p, y, -1.7, D), P(p, y, 1.7, D), 0.13); T(P(p, y, -1.7, H), P(p, y, 1.7, D), 0.1); T(P(p, y, 1.7, H), P(p, y, -1.7, D), 0.1); }
    } s += R;
  }
}
