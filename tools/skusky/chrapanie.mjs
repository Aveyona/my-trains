// Ukážka chrápania z nočného vlaku (src/noc-vlaku.js) alebo Matejovej pesničky (src/stali.js) ako WAV na vypočutie. node tools/skusky/chrapanie.mjs [výstup.wav] [piesen], pár sekúnd
import { build } from 'esbuild';
import { writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
const { chromium } = createRequire(import.meta.url)('playwright'), R = path.resolve(import.meta.dirname, '../..'), SR = 44100, PI = process.argv[3] === 'piesen', DL = PI ? 26 : 20;
const o = await build({ stdin: { contents: "import { NocVlaku } from './src/noc-vlaku.js'; import * as P from './src/priestor.js'; import { piesen } from './src/stali.js'; window.piesen = piesen; window.N = NocVlaku; window.P = P;", resolveDir: R }, bundle: true, write: false, format: 'iife', loader: { '.json': 'json' }, logLevel: 'error' });
const b = await chromium.launch(), g = await b.newPage(); await g.setContent('<div></div>'); await g.addScriptTag({ content: o.outputFiles[0].text });
const L = await g.evaluate(async ([SR, DL, PI]) => {
  const c = new OfflineAudioContext(1, SR * DL, SR), buf = P.sum(c); // čas sa posúva ako v hre, vdych asi každých 4,5 sekundy
  if (PI) { piesen(c, c.destination, 0, [0, 0]); const k = { currentTime: 14 }; for (const f of ['createBiquadFilter', 'createGain', 'createOscillator']) k[f] = () => c[f](); piesen(k, c.destination, 1, [1, 0]); } else for (let t = 0.3; t < DL - 3; t += 4.2 + Math.random() * 0.8) { const k = { currentTime: t }; for (const f of ['createBufferSource', 'createBiquadFilter', 'createGain', 'createOscillator']) k[f] = () => c[f](); N.prototype.chrap.call({ h: { snd: { c: k, buf, g: { jazda: c.destination } } } }, 0.3); }
  return [...(await c.startRendering()).getChannelData(0)];
}, [SR, DL, PI]); await b.close();
const max = L.reduce((a, v) => Math.max(a, Math.abs(v)), 0), w = Buffer.alloc(44 + L.length * 2); w.write('RIFF'); w.writeUInt32LE(36 + L.length * 2, 4); w.write('WAVEfmt ', 8); w.writeUInt32LE(16, 16); w.writeUInt16LE(1, 20); w.writeUInt16LE(1, 22); w.writeUInt32LE(SR, 24); w.writeUInt32LE(SR * 2, 28); w.writeUInt16LE(2, 32); w.writeUInt16LE(16, 34); w.write('data', 36); w.writeUInt32LE(L.length * 2, 40); L.forEach((v, i) => w.writeInt16LE(Math.round(v / max * 0.7 * 32767), 44 + i * 2));
await writeFile(process.argv[2] || '/tmp/chrapanie.wav', w); const rms = []; for (let s = 0; s < DL * 2; s++) rms.push(Math.round(Math.sqrt(L.slice(s * SR / 2, (s + 1) * SR / 2).reduce((a, v) => a + v * v, 0) / (SR / 2)) / max * 100)); console.log('špička', max.toFixed(3), 'hlasitosť po pol sekunde', rms.join(' '));
