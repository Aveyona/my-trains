// Veľké lomy (assets/lomy.json, vytvára tools/lomy.py podľa leteckých snímok): mapa má ako lom často celé povolené územie aj s lesom,
// v hre je holá len skutočne odťažená plocha. Lomy, ktoré v súbore nie sú, ostávajú podľa mapy.
export const VER = 1;
let S = null, U = '';
/** zoznam lomov [obrys, holé plochy]; keď sa nenačíta, lomy ostanú podľa mapy a pri ďalšej dlaždici sa skúsi znova */
function zoznam(base) { if (!S || U !== base) { U = base; S = fetch(`${base}lomy.json?v=${VER}`).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(() => { S = null; return []; }); } return S; }
/** a = plochy landuse jednej dlaždice v metroch, X a Z = prevod stupňov na metre */
export async function opravLomy(a, base, X, Z) {
  if (!base || !a.some((f) => f.t === 3 && f.c === 'quarry')) return; const L = await zoznam(base), hotove = new Set();
  for (let i = a.length - 1; i >= 0; i--) {
    const f = a[i]; if (f.t !== 3 || f.c !== 'quarry') continue; const x = (f.x0 + f.x1) / 2, z = (f.z0 + f.z1) / 2;
    const q = L.find(([o]) => x > X(o[0] / 1e5) - 20 && x < X(o[2] / 1e5) + 20 && z > Z(o[3] / 1e5) - 20 && z < Z(o[1] / 1e5) + 20); if (!q) continue;
    a.splice(i, 1); hotove.add(q);
  }
  for (const [, P] of hotove) for (const p of P) {
    const r = new Float32Array(p.length); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (let k = 0; k < p.length; k += 2) { const x = r[k] = X(p[k] / 1e5), z = r[k + 1] = Z(p[k + 1] / 1e5); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    a.push({ t: 3, id: 0, c: 'quarry', s: '', b: '', h: 0, o: 0, pe: 0, za: 0, r: [r], x0, x1, z0, z1 });
  }
}
