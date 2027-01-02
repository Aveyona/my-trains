// Ukážky padákového klzáka: nakreslí snímky zo stránky padak-vlnenie.html (alebo CO=start padak-start.html) a zloží z nich video. node tools/skusky/padak-vlnenie.mjs [priečinok výstupu], LEN=1,5 len snímky v týchto sekundách
import { createRequire } from 'node:module'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const { chromium } = createRequire(import.meta.url)('playwright');
const koren = path.resolve(import.meta.dirname, '../..'), von = process.argv[2] || '/tmp/padak', CO = process.env.CO || 'vlnenie', FPS = 20, SEK = +(process.env.SEK || (CO === 'start' ? 19 : 14)), typ = { '.js': 'text/javascript', '.html': 'text/html' };
fs.mkdirSync(von + '/s', { recursive: true });
const srv = http.createServer((q, o) => { const f = path.join(koren, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(koren) || !fs.existsSync(f)) { o.writeHead(404); return o.end(); } o.writeHead(200, { 'content-type': typ[path.extname(f)] || 'application/octet-stream' }); o.end(fs.readFileSync(f)); }).listen(0);
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), s = await b.newPage({ viewport: CO === 'triedy' ? { width: 1600, height: 900 } : CO === 'model' ? { width: 1280, height: 720 } : { width: 960, height: 540 } });
s.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log(m.text().slice(0, 600)); }); s.on('pageerror', (e) => console.log('CHYBA', e.message));
await s.goto(`http://localhost:${srv.address().port}/tools/skusky/padak-${CO}.html${process.env.Q ? '?' + process.env.Q : ''}`); await s.waitForFunction('window.hotovo');
const len = process.env.LEN ? process.env.LEN.split(',').map(Number) : null;
if (len) for (const t of len) { await s.evaluate((t) => { for (let q = (window.cq || 0) + 0.05; q < t; q += 0.05) window.krok(q); window.krok(t); window.cq = t; }, t); await s.screenshot({ path: `${von}/${process.env.N || 't' + t}.png` }); }
else { for (let i = 0; i < FPS * SEK; i++) { await s.evaluate((t) => window.krok(t), i / FPS); await s.screenshot({ path: `${von}/s/${String(i).padStart(4, '0')}.png` }); }
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', FPS, '-i', von + '/s/%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', `${von}/padak-${CO}.mp4`]); }
await b.close(); srv.close(); console.log('hotovo', von);
