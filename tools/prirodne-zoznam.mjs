// Športové areály, ktoré v skutočnosti nemajú kosený trávnik (motokros, strelnice, letiská modelov, jazdiarne…), z dlaždíc OpenStreetMap (OpenFreeMap).
// Použitie: D=priečinok s dlaždicami (naplní ho tools/hrady-mapa.mjs) node tools/prirodne-zoznam.mjs výstup.json   ; potom tools/prirodne.py výstup.json
import { VectorTile } from '@mapbox/vector-tile'; import Pbf from 'pbf'; import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
const DRUHY = /motocross|motor|karting|shooting|paintball|airsoft|model_aerodrome|equestrian|cycling|bmx|dog_|archery|golf/, SPORT = /soccer|tennis|football|basketball|handball|volleyball|athletics|running|hockey|multi|skateboard|baseball|rugby/;
const P = [], Q = [], O = []; const vn = (R, x, y) => { let v = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++) if ((R[i][1] > y) !== (R[j][1] > y) && x < (R[j][0] - R[i][0]) * (y - R[i][1]) / (R[j][1] - R[i][1]) + R[i][0]) v = !v; return v; };
for (const f of readdirSync(process.env.D)) {
  const [x, y] = f.split('_').map(Number); let L; try { L = new VectorTile(new Pbf(readFileSync(process.env.D + '/' + f))).layers; } catch { continue; } const vsetky = (l, fn) => { if (l) for (let i = 0; i < l.length; i++) fn(l.feature(i)); };
  vsetky(L.poi, (g) => { const s = g.properties.subclass || ''; if (g.properties.class === 'pitch' || DRUHY.test(s)) Q.push([g.toGeoJSON(x, y, 14).geometry.coordinates, s, g.properties.name || '']); });
  vsetky(L.landuse, (g) => { if (g.properties.class !== 'pitch') return; const G = g.toGeoJSON(x, y, 14).geometry; for (const R of G.type === 'Polygon' ? [G.coordinates] : G.coordinates) P.push(R[0]); });
}
for (const R of P) { const s = Q.filter((q) => vn(R, q[0][0], q[0][1])); if (s.some((q) => DRUHY.test(q[1])) && !s.some((q) => SPORT.test(q[1]))) O.push({ R, d: [...new Set(s.map((q) => q[1]))].join(';'), m: s.map((q) => q[2]).find(Boolean) || '' }); }
writeFileSync(process.argv[2], JSON.stringify({ O, P })); console.log('ihrísk', P.length, 'prírodných', O.length);
