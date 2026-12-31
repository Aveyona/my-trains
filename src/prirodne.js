// Športové areály bez koseného trávnika (assets/prirodne.json, vytvára tools/prirodne.py podľa leteckých snímok): motokros, strelnice, letiská modelov, jazdiarne.
// Mapa ich vedie ako ihrisko, hra ich preto natierala farbou futbalového trávnika. Tu je z nich lúka s trávou, holá zem je len na dráhach a chodníkoch.
export const VER = 1;
let S = null, U = '';
/** zoznam areálov [obrys, holé plochy]; keď sa nenačíta, ostanú podľa mapy a pri ďalšej dlaždici sa skúsi znova */
function zoznam(base) { if (!S || U !== base) { U = base; S = fetch(`${base}prirodne.json?v=${VER}`).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(() => { S = null; return []; }); } return S; }
/** a = plochy landuse jednej dlaždice v metroch, X a Z = prevod stupňov na metre */
export async function opravPrirodne(a, base, X, Z) {
  if (!base || !a.some((f) => f.t === 3 && f.c === 'pitch')) return; const L = await zoznam(base), hotove = new Set();
  for (let i = a.length - 1; i >= 0; i--) {
    const f = a[i]; if (f.t !== 3 || f.c !== 'pitch') continue; const q = L.find(([o]) => f.x0 > X(o[0] / 1e6) - 3 && f.x1 < X(o[2] / 1e6) + 3 && f.z0 > Z(o[3] / 1e6) - 3 && f.z1 < Z(o[1] / 1e6) + 3);
    if (q) { a.splice(i, 1); hotove.add(q); }
  }
  for (const [o, P] of hotove) for (const [farba, ...K] of P) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    const r = K.map((p) => { const t = new Float32Array(p.length); let u = o[0], v = o[1]; for (let k = 0; k < p.length; k += 2) { u += p[k]; v += p[k + 1]; const x = t[k] = X(u / 1e6), z = t[k + 1] = Z(v / 1e6); x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return t; });
    a.push({ t: 3, id: 0, c: 'povrch', s: '', b: '', h: 0, o: 0, pe: 0, za: 0, w: 0, farba, maska: '#000000', r, x0, x1, z0, z1 });
  }
}
