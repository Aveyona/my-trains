// Malé lietadlá bez prehliadača: rovnaký výsledok dvakrát, počet vo vzduchu cez deň a v noci, odstup od terénu, skoky v polohe; skutočné: plynulosť medzi snímkami.
// node tools/skusky/lietadla.mjs [priečinok s dlaždicami výšok z tools/lietadla-udaje.py]   (pár sekúnd; odstup od terénu potrebuje python3 s numpy a Pillow)
import { build } from 'esbuild'; import { mkdtempSync, writeFileSync } from 'node:fs'; import { execFileSync } from 'node:child_process'; import path from 'node:path'; import os from 'node:os';
const R = path.resolve(import.meta.dirname, '../..'), D = mkdtempSync(path.join(os.tmpdir(), 'liet-')), f = path.join(D, 'l.mjs');
await build({ stdin: { contents: "export * from './src/lietadla.js'; export * from './src/lietadla-udaje.js'; export * from './src/lietadla-modely.js';", resolveDir: R }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' });
const L = await import(f), N = L.LETISKA.length, den = Date.UTC(2026, 5, 20, 10) / 1000, zima = Date.UTC(2026, 11, 30, 11) / 1000, noc = Date.UTC(2026, 11, 30, 21) / 1000; let body = [];
for (const [n, t] of [['leto deň', den], ['zima deň', zima], ['zima noc', noc]]) {
  let vz = 0, skok = 0, naj = 0; for (let i = 0; i < N; i++) for (let r = 0; r < 2; r++) for (let k = Math.floor(t / 2700); k < Math.floor(t / 2700) + 3; k++) {
    const l = L.letMaly(i, r, k); if (JSON.stringify(l) !== JSON.stringify(L.letMaly(i, r, k))) throw Error('nerovnaké'); if (!l) continue; if (L.polohaMaleho(l, t + 2700)) vz++;
    let p = null; for (let s = 0; s <= l.cas; s += 4) { const q = L.polohaMaleho(l, l.od + s); if (!q) continue; if (p) { const d = Math.hypot((q[0] - p[0]) * 111200, (q[1] - p[1]) * 73500); skok = Math.max(skok, d / 4 / l.v); naj = Math.max(naj, Math.abs(q[2] - p[2]) / 4); } p = q; if (s > 60 && s < l.cas - 60) body.push([q[0], q[1], q[2]]); }
  } console.log(n, 'vo vzduchu', vz, 'najväčšia rýchlosť voči plánu', skok.toFixed(2), 'stúpanie m/s', naj.toFixed(1));
}
{ const s = new L.Snimky(), t0 = 1e9, v = 800 / 3.6; for (let i = 0; i < 6; i++) s.pridaj([[t0 + i * 30, [['abc', 'RYR1', 'B738', 48 + v * (i * 30 - i % 3) / 111200, 19, 10000, 800, 0, 0, i % 3]]]]); const o = s.M.get('abc'); let p = null, mi = 9e9, ma = 0; for (let t = t0; t < t0 + 150; t += 0.5) { const q = s.poloha(o, t); if (p) { const d = (q[0] - p[0]) * 111200 / 0.5 / v; mi = Math.min(mi, d); ma = Math.max(ma, d); } p = q; } console.log('skutočné: rýchlosť medzi snímkami', mi.toFixed(3), 'až', ma.toFixed(3), 'násobok'); if (mi < 0.95 || ma > 1.05) process.exitCode = 1; }
for (const [k, c] of [...Object.keys(L.TYPY).map((k) => [k, L.farbySpol('RYR', 0)]), ['mh', 0], ['md', 1], ['mu', 2], ['mk', 3]]) { const g = L.tvar(k, c).g; g.computeBoundingBox(); const b = g.boundingBox; console.log(k, 'trojuholníkov', g.attributes.position.count / 3, 'rozpätie', (b.max.x - b.min.x).toFixed(1), 'dĺžka', (b.max.z - b.min.z).toFixed(1), [...g.attributes.position.array].some((x) => !isFinite(x)) ? 'CHYBA NaN' : ''); }
if (process.argv[2]) { writeFileSync(path.join(D, 'b.json'), JSON.stringify(body)); console.log(execFileSync('python3', ['-c', `import sys,json,math,numpy as np
from PIL import Image
T={};B=json.load(open(sys.argv[1]));O=[]
for la,lo,y in B:
    n=256*512;X=int((lo+180)/360*n);r=math.radians(la);Y=int((1-math.asinh(math.tan(r))/math.pi)/2*n);k=(X//512,Y//512)
    if k not in T: a=np.asarray(Image.open(f'{sys.argv[2]}/{k[0]}_{k[1]}.webp').convert('RGB')).astype(float);T[k]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    O.append(y-T[k][Y%512,X%512])
O=np.array(O);print('odstup od terénu: bodov',len(O),'pod zemou',int((O<0).sum()),'pod 60 m',round(float((O<60).mean()*100),2),'%, stred',round(float(np.median(O))),'m, najmenej',round(float(O.min())))`, path.join(D, 'b.json'), process.argv[2]]).toString().trim()); }
