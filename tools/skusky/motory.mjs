// Zvuk naftových motorov bez prehliadača: hlasitosť (dBA) a podiel hĺbok pre voľnobeh a plný výkon v kabíne a vonku.
// node motory.mjs <priečinok src> <rad:volnobeh:max> ...   potrebuje node-web-audio-api a esbuild v aktuálnom priečinku
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { resolve } from 'path';
const req = createRequire(resolve('package.json')), { OfflineAudioContext } = req('node-web-audio-api'), [, , src, ...rady] = process.argv, SR = 44100, LEN = 6;
const out = resolve('m_motory_' + process.pid + '.mjs'); req('esbuild').buildSync({ entryPoints: [resolve(src, 'sound.js')], bundle: true, platform: 'node', format: 'esm', outfile: out, logLevel: 'error' });
const { Sound } = await import(pathToFileURL(out)); (await import('fs')).unlinkSync(out);
const A = (f) => { const q = f * f; return (12194 ** 2 * q * q) / ((q + 20.6 ** 2) * Math.sqrt((q + 107.7 ** 2) * (q + 737.9 ** 2)) * (q + 12194 ** 2)) * 1.2589; };
const spektrum = (x) => { const n = x.length, re = Float64Array.from(x, (v, i) => v * (0.5 - 0.5 * Math.cos(6.283185307 * i / n))), im = new Float64Array(n);
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) [re[i], re[j]] = [re[j], re[i]]; }
  for (let l = 2; l <= n; l <<= 1) { const w = -6.283185307 / l; for (let i = 0; i < n; i += l) for (let k = 0; k < l / 2; k++) { const c = Math.cos(w * k), s = Math.sin(w * k), a = i + k, b = a + l / 2, r = re[b] * c - im[b] * s, m = re[b] * s + im[b] * c; re[b] = re[a] - r; im[b] = im[a] - m; re[a] += r; im[a] += m; } }
  return Array.from({ length: n / 2 }, (_, i) => (re[i] ** 2 + im[i] ** 2) * 2.667 / n / n * 2); };
async function meraj(id, ot, otm, tah, dnu, v) {
  const c = new OfflineAudioContext(2, SR * LEN, SR); Object.defineProperty(c, 'state', { get: () => 'running' }); c.close = () => {}; const res = c.resume.bind(c); c.resume = () => {};
  const snd = new Sound(); snd.vystup = 1; snd.start(c); let cas = 0; const pn = performance.now; performance.now = () => cas * 1000;
  const krok = () => snd.update(v, tah, 0, dnu, { id, komp: 0, fuk: 0.15, smyk: 0, lok: 1, ot, otm, room: false, far: 1, okno: 0, ai: null, auta: 0, tun: 0, dazd: 0 });
  krok(); for (let i = 1; i < LEN * 10 - 1; i++) { const t = i / 10; c.suspend(t).then(() => { cas = t; krok(); res(); }); }
  await new Promise((ok) => setTimeout(ok, 60)); // zastavenia sa zapisujú súbežne, musia byť hotové pred výpočtom
  const b = await c.startRendering(); performance.now = pn; const N = 131072, s = spektrum(b.getChannelData(0).subarray(SR * LEN - N, SR * LEN)); let e = 0, h = 0, p = 0, naj = 0;
  s.forEach((q, i) => { const f = i * SR / N; if (f < 20) return; e += q * A(f) ** 2; p += q; if (f < 100) h += q; if (f < 1000 && q > (s[naj] || 0)) naj = i; });
  return [10 * Math.log10(e), h / p * 100, naj * SR / N]; }
for (const r of rady) { const [id, lo, hi] = r.split(':'), q = []; for (const dnu of [true, false]) for (const [ot, tah, v] of [[+lo, 0, 0], [+hi, 1, 50]]) { const [a, h, f] = await meraj(id, ot, +hi, tah, dnu, v); q.push(`${dnu ? 'kabína' : 'vonku'} ${tah ? 'plný' : 'voľno'} ${a.toFixed(1)} dBA, hĺbky ${h.toFixed(0)} %, ${f.toFixed(0)} Hz`); } console.log(id.padEnd(5), q.join(' | ')); }
process.exit(0);
