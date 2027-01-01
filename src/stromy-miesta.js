// Stromy a kry na presných miestach mimo staníc (okolie letísk): zoznamy z leteckej snímky a pohľadu z ulice sú v tools/stromy-miesta/, súbor data/stromy-miesta.json z nich robí tools/stromy-miesta.py.
import MIESTA from '../data/stromy-miesta.json';

/** Zapíše do výsadby krajiny miesta v dosahu r od bodu [x, z]. ok = Okolie; volá sa z Okolie.near, zoznam miest čistí Okolie.reset(). */
export function stromyMiest(ok, x, z, r) {
  for (const k in MIESTA) {
    const m = MIESTA[k], id = 'stromy:' + k; if (ok.d.has(id)) continue; const X = ok.net.X(m.p[0]), Z = ok.net.Z(m.p[1]); if (Math.hypot(X - x, Z - z) > r + m.r) continue; ok.d.set(id, {});
    ok.land.vysadba.push(...m.s.map(([a, b, t, s]) => [...ok.xy([a, b]), t, s / 100])); (ok.land.sadene || (ok.land.sadene = [])).push(...m.v.map((P) => P.map((p) => ok.xy(p)))); // v.: tu hra sama nesadí, aby nestáli dva stromy na sebe
    for (const [q, c] of ok.land.ch) { const [a, b] = q.split(',').map(Number); if (Math.hypot(a * 200 + 100 - X, b * 200 + 100 - Z) < m.r + 300) c.zle = 1; } // štvorce krajiny postavené skôr sa prestavajú
  }
}
