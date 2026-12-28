// Ktoré časti štvorcov sa smú kresliť spolu (balíky sú v baliky.js). Každý príkaz na kreslenie stojí procesor rovnako, či ide o 100 alebo 100 000 trojuholníkov.
import * as THREE from 'three';

/** objekty sa smú spojiť, keď majú ten istý materiál a rovnako uložené údaje */
export function kluc(o) {
  const g = o.geometry, m = o.material; if (!g || !m || Array.isArray(m) || !g.attributes.position || g.morphAttributes.position) return null; o.updateWorldMatrix(true, false); /* štvorec, ktorý sa ešte nekreslil, nemá prepočítanú polohu */ const e = o.matrixWorld.elements; if (Math.abs(e[0] - 1) + Math.abs(e[5] - 1) + Math.abs(e[10] - 1) + Math.abs(e[8]) + Math.abs(e[4]) > 1e-4) return null;
  if (o.isInstancedMesh) return 'I' + g.id + '|' + m.id + '|' + (o.instanceColor ? 1 : 0); let k = (o.isPoints ? 'P' : 'M') + m.id + '|' + (o.receiveShadow ? 1 : 0) + o.renderOrder; for (const a of Object.keys(g.attributes).sort()) { const q = g.attributes[a]; if (!q.array || q.isInstancedBufferAttribute) return null; k += '|' + a + q.itemSize + q.array.constructor.name + (q.normalized ? 'n' : ''); } return g.drawRange.count === Infinity ? k : null;
}
