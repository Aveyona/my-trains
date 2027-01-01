// Povrch areálov do 150 m od trate (závody, sklady, obchody, železničné plochy): tráva, asfalt, svetlý betón alebo štrk a hlina podľa leteckých snímok namiesto jednej sivej plochy.
// Údaje assets/arealy vyrába tools/arealy-plochy.py.
import ZOZNAM from './arealy-zoznam.json';
/** zvýšiť pri zmene údajov */ export const VER = 4; export const ZA = 11; const MA = new Set(ZOZNAM);
/** [farba, maska] podľa druhu: na tráve (červená maska) rastú steblá */
const DRUH = [null, ['#64793a', '#ff0000'], ['#706f6d', '#000000'], ['#7f7e7b', '#000000'] /* betón len o málo svetlejší než asfalt: rozdelenie zo snímky má nepravidelné okraje a z výšky robilo fľaky */, ['#85745a', '#000000']];

/** načíta dlaždicu a prevedie ju na útvary v metroch hry */
export async function nacitajArealy(base, T, x, y) {
  if (!MA.has(x + '_' + y)) throw new Error('404'); const r = await fetch(`${base}${x}_${y}.json?v=${VER}`); if (!r.ok) throw new Error('HTTP ' + r.status); const d = await r.json(), F = []; let [u, w] = d.o;
  for (const [k, ...R] of d.p) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; const rs = R.map((a) => { const o = new Float32Array(a.length + 2); for (let i = 0; i < a.length; i += 2) { u += a[i]; w += a[i + 1]; const q = o[i] = (u / 2e5 - T.lon0) * T.kx, s = o[i + 1] = (T.lat0 - w / 2e5) * T.ky; if (q < x0) x0 = q; if (q > x1) x1 = q; if (s < z0) z0 = s; if (s > z1) z1 = s; } o[a.length] = o[0]; o[a.length + 1] = o[1]; return o; });
    F.push({ t: 3, c: 'areal', farba: DRUH[k][0], maska: DRUH[k][1], r: rs, x0, x1, z0, z1 });
  }
  return { landuse: F };
}
