// Ako vyzerá rušeň z diaľky nad 330 m, kde ho src/dialka.js kreslí zlúčený: node tools/skusky/dialka.mjs [obrazok.png]
import { createRequire } from 'node:module'; import { build } from 'esbuild';
const { chromium } = createRequire(import.meta.url)('playwright');
const src = `import * as THREE from 'three'; import { dialka } from './src/dialka.js'; import { rady193 } from './src/modely/rusne/rad383.js';
window.go = async () => { const r = new THREE.WebGLRenderer({ preserveDrawingBuffer: true }); r.setSize(1400, 420); document.body.append(r.domElement); const s = new THREE.Scene(); s.background = new THREE.Color(0x99aabb); s.add(new THREE.HemisphereLight(0xffffff, 0x888888, 3));
 const out = []; let i = 0; const Ls = [];
 for (const m of [rady193[0], rady193[1]]) { const E = m.exterier(), body = new THREE.Group(); body.add(E.body); body.position.set(i * 8, 0, 500 + i * 22); body.rotation.y = 0.2; s.add(body); Ls.push({ model: m, body, bogies: E.bogies }); i++; }
 const c = new THREE.PerspectiveCamera(4, 1400 / 420, 1, 3000); c.position.set(-500, 20, 510); c.lookAt(0, 2, 510);
 for (let k = 0; k < 4000 && !Ls.every(L => L.dl); k++) { for (const L of Ls) dialka({ L, V: { voz: [] } }, s, c); await new Promise(q => setTimeout(q, 5)); }
 r.render(s, c); return Ls.map(L => [!!L.dl, L.dl && L.dl.children.length]); };`;
const o = await build({ stdin: { contents: src, resolveDir: new URL('../..', import.meta.url).pathname }, bundle: true, write: false, loader: { '.json': 'json' } });
const b = await chromium.launch({ executablePath: process.env.CHROME, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 1420, height: 440 } }); p.on('pageerror', e => console.log('CHYBA', e.message));
await p.setContent('<body>'); await p.addScriptTag({ content: o.outputFiles[0].text }); console.log(JSON.stringify(await p.evaluate('go()'))); await p.screenshot({ path: process.argv[2] || '/tmp/dialka.png' }); await b.close();
