// Kreslenie posunuté pozdĺž vozňa o dz, prípadne zrkadlovo podľa osi vozňa (sx = −1) alebo naprieč (sz = −1).
import * as THREE from 'three';
export function posun(b, dz = 0, sx = 1, sz = 1) {
  const p = ([x, y, z]) => [sx * x, y, sz * z + dz], rov = sx * sz > 0, o = {
    box(x, y, z, w, h, l, c, ry = 0, rx = 0) { b.box(sx * x, y, sz * z + dz, w, h, l, c, sx * sz * ry, sz * rx); return o; }, kufor(x, y, z, w, h, l, c, ry = 0) { b.kufor(sx * x, y, sz * z + dz, w, h, l, c, sx * sz * ry); return o; }, rod(a, c, ...q) { b.rod(p(a), p(c), ...q); return o; },
    geo(g, c, m) {
      if (rov && sx > 0) { b.geo(g, c, new THREE.Matrix4().makeTranslation(0, 0, dz).multiply(m)); return o; } const e = m.elements;
      if (sz > 0) { b.geo(g, c, new THREE.Matrix4().makeTranslation(-e[12], e[13], e[14] + dz)); return o; } // podľa osi vozňa sa zrkadlia len súmerné tvary, stačí ich premiestniť
      const q = g.clone().applyMatrix4(m).scale(sx, 1, sz).translate(0, 0, dz), I = q.index; if (!rov) { if (I) for (let i = 0; i < I.count; i += 3) { const t = I.getX(i); I.setX(i, I.getX(i + 1)); I.setX(i + 1, t); } } b.geo(q, c, new THREE.Matrix4()); return o;
    },
    tri(a, c, d, f) { if (rov) b.tri(p(a), p(c), p(d), f); else b.tri(p(a), p(d), p(c), f); }, quad(a, c, d, e, f) { if (rov) b.quad(p(a), p(c), p(d), p(e), f); else b.quad(p(e), p(d), p(c), p(a), f); },
  }; return o;
}
/** miesta na sedenie z poľa Q pridá do S posunuté alebo zrkadlovo */
export const miesta = (S, Q, dz = 0, sx = 1, sz = 1) => { for (const m of Q) S.push({ ...m, x: sx * m.x, z: sz * m.z + dz, ry: sz < 0 ? Math.PI - sx * m.ry : sx * m.ry }); };
