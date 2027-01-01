// Oprava osamotených výšok (bezSpicov v src/tiles.js): čisté dlaždice nesmie zmeniť, po pokazení farieb musí vrátiť pôvodné výšky.
// node tools/skusky/vysky-spice.mjs [z/x/y …]   (predvolené: Liptov, Tatry, Roháče, Slovenský raj)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import path from 'node:path';
const src = readFileSync(path.resolve(import.meta.dirname, '../../src/tiles.js'), 'utf8'), a = src.indexOf('export function bezSpicov'), bezSpicov = new Function(src.slice(a + 7, src.indexOf('\n}\n', a) + 2) + ';return bezSpicov')();
const T = process.argv.length > 2 ? process.argv.slice(2) : ['12/2268/1403', '12/2269/1403', '12/2276/1401', '12/2277/1401', '12/2278/1402', '12/2271/1400', '12/2281/1406', '10/567/350', '10/569/350', '10/570/350'];
const PY = "import sys,io,subprocess\nfrom PIL import Image\nd=subprocess.run(['curl','-sfL','-m','40','--retry','2',sys.argv[1]],capture_output=True,check=True).stdout\nsys.stdout.buffer.write(Image.open(io.BytesIO(d)).convert('RGB').tobytes())";
let zle = 0, s = 7; const r = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff, vys = (p) => Float32Array.from({ length: p.length / 3 }, (_, i) => p[i * 3] * 256 + p[i * 3 + 1] + p[i * 3 + 2] / 256 - 32768);
for (const t of T) {
  const p = execFileSync('python3', ['-I', '-c', PY, `https://tiles.mapterhorn.com/${t}.webp`], { maxBuffer: 1e8 }), n = Math.sqrt(p.length / 3), h = vys(p), c = h.slice(), cisto = bezSpicov(c, n);
  const q = Buffer.from(p); let R = 0; for (let i = 0; i < 255; i++) { const k = Math.floor(r() * n * n) * 3; if (i < 85) R++; q[k + (i < 85 ? 0 : i % 2 + 1)] ^= 1; }
  const v = vys(q), t0 = performance.now(), opr = bezSpicov(v, n), ms = performance.now() - t0; let mx = 0; for (let i = 0; i < v.length; i++) mx = Math.max(mx, Math.abs(v[i] - h[i]));
  const ok = cisto === 0 && mx < 3; if (!ok) zle++; console.log(ok ? '  ok ' : '  ZLE', t, 'čistá: zmenených', cisto, '| pokazených', R, 'opravených', opr, 'najväčší rozdiel', mx.toFixed(1), 'm,', ms.toFixed(1), 'ms');
}
process.exit(zle ? 1 : 0);
