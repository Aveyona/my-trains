// Kde na vysokých kopcoch rastie kosodrevina, kde les a kde je holo (assets/kosodrevina, vytvára tools/kosodrevina.py z mapy výšky porastu a družicovej mapy).
export const VER = 1, ZK = 10, N = 1024, KOSO = 1, LES = 2, HOLO = 3, RIEDKA = 4;
/** dlaždice, ktoré existujú; mimo nich nie sú kopce nad 1 250 m */
const JE = new Set('564_349 564_353 565_350 565_351 565_352 565_353 566_349 566_350 566_351 566_352 567_348 567_349 567_350 567_351 567_352 567_353 568_350 568_351 568_352 568_353 569_349 569_350 569_351 569_352 570_349 570_350 570_352 576_351 576_352'.split(' '));

/** načíta dlaždicu: bajt na bod, 0 = bez údaja; null = nižšia krajina, nič sa nesťahuje */
export async function nacitajKoso(base, x, y) {
  if (!base || !JE.has(x + '_' + y)) return null; const r = await fetch(`${base}${x}_${y}.png?v=${VER}`); if (!r.ok) throw new Error('HTTP ' + r.status);
  const im = await createImageBitmap(await r.blob(), { colorSpaceConversion: 'none' }), c = document.createElement('canvas'); c.width = c.height = N; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0); im.close();
  const p = g.getImageData(0, 0, N, N).data, d = new Uint8Array(N * N); for (let i = 0; i < d.length; i++) d[i] = Math.round(p[i * 4] / 60); return d;
}
/** porast na mieste: 0 = bez údaja, KOSO, LES, HOLO, RIEDKA = kosodrevina so smrekmi; h = náhoda, ktorá rozmaže hranice štvorcov */
export function porast(T, x, z, h = 0) {
  const u = T.tx(x + ((h & 255) / 255 - 0.5) * 22, ZK) * N, v = T.ty(z + ((h >>> 8 & 255) / 255 - 0.5) * 22, ZK) * N, X = Math.floor(u), Y = Math.floor(v), t = T.k.get(ZK + '/' + (X >> 10) + '/' + (Y >> 10));
  return t && t.ok === 1 && t.data ? t.data[(Y & 1023) * N + (X & 1023)] : 0;
}
/** pri hranici lesa sú stromy nižšie */
export const nizsie = (m) => 1 - 0.5 * Math.max(0, Math.min(1, (m - 1230) / 320));
/** povrch do diaľky: tmavý porast kosodreviny a svetlé hole nad hranicou lesa */
const FARBY = [0, '#3a4f26', 0, '#6c7440', '#37492a'].map((q) => { if (!q) return 0; const f = parseInt(q.slice(1), 16); return (255 << 24 | (f & 255) << 16 | f & 65280 | f >> 16) >>> 0; });
export function* doDialky(g, T, t) {
  if (t.ok !== 1 || !t.data) return; const c = document.createElement('canvas'); c.width = c.height = N; const h = c.getContext('2d', { willReadFrequently: true }), B = N / 4, im = h.createImageData(N, B), d = new Uint32Array(im.data.buffer);
  for (let y = 0; y < N; y += B) { for (let i = 0, o = y * N; i < N * B; i++) d[i] = FARBY[t.data[o + i]]; h.putImageData(im, 0, y); yield; }
  const x = T.mx(t.x, t.z), z = T.mz(t.y, t.z); g.drawImage(c, x, z, T.mx(t.x + 1, t.z) - x, T.mz(t.y + 1, t.z) - z);
}
