// Obrázky modelov rogál bez hry: každé závesné aj motorové rogalo z Hangára v letovej polohe z troch strán a zblízka. Slúži na porovnanie pred a po úprave tvarov.
// node tools/skusky/rogalo-obr.mjs   (asi 20 s; ROG=alpha,xt582 len vybrané, VYSTUP priečinok, MIERKA=2 ostrejšie, T=1.5 čas animácie v sekundách, LOD=1 pohľad z diaľky)
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
const rq = createRequire(import.meta.url), { chromium } = rq('playwright'), esbuild = rq('esbuild');
const R = path.resolve(import.meta.dirname, '../..'), V = process.env.VYSTUP || '/tmp/rogalo-obr'; mkdirSync(V, { recursive: true });
const vstup = `
import * as THREE from 'three';
import { ROGALA } from './src/planes/rogala.js';
import { RogaloLet, TrikeLet } from './src/planes/rogalo3d.js';
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setPixelRatio(window.devicePixelRatio); r.setSize(innerWidth, innerHeight); r.shadowMap.enabled = true; document.body.style.margin = 0; document.body.appendChild(r.domElement);
const s = new THREE.Scene(); s.background = new THREE.Color(0x9cc4e4); s.add(new THREE.HemisphereLight(0xffffff, 0x6f8a63, 1.5)); const d = new THREE.DirectionalLight(0xfff4e0, 2.2); d.position.set(6, 12, -4); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); s.add(d);
const zem = new THREE.Mesh(new THREE.PlaneGeometry(400, 400).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x6f9a55 })); zem.position.y = -40; s.add(zem);
const k = new THREE.PerspectiveCamera(38, innerWidth / innerHeight, 0.05, 900);
window.ROG = ROGALA.map((q) => [q.id, q.druh || 'zaves']);
let M = null;
window.daj = (id, t = 1.5, zemi = 0) => { if (M) M.uprac(); const q = ROGALA.find((q) => q.id === id), mot = q.druh === 'motor'; M = new (mot ? TrikeLet : RogaloLet)(s, { id, d: {}, op: [] }); const T = { x: 0, y: zemi ? 0 : 0, z: 0, a: 0, p: 0.04, r: zemi ? 0 : 0.28, v: zemi ? 0 : 11, let: zemi ? 0 : 1, ot: mot ? 0.9 : 0, po: null }; zem.position.y = zemi ? 0 : -40; for (let i = 0; i < t * 30; i++) M.daj(T, 1 / 30, zemi ? 0 : -40); if (M.tien) M.tien.visible = false; return { mot, tri: r.info.render.triangles }; };
window.snim = (p, c) => { k.position.set(...p); k.lookAt(...c); r.render(s, k); return { kresleni: r.info.render.calls, troj: r.info.render.triangles }; };
window.hotovo = 1;`;
writeFileSync(R + '/.rogalo-obr.tmp.js', vstup);
const von = await esbuild.build({ entryPoints: [R + '/.rogalo-obr.tmp.js'], bundle: true, write: false, format: 'iife', logLevel: 'error' }); (await import('node:fs')).unlinkSync(R + '/.rogalo-obr.tmp.js');
const b = await chromium.launch({ args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), g = await b.newPage({ deviceScaleFactor: +(process.env.MIERKA || 1), viewport: { width: 1100, height: 620 } });
const chyby = []; g.on('pageerror', (e) => chyby.push(String(e))); g.on('console', (m) => { if (m.type() === 'error') chyby.push(m.text()); });
await g.setContent('<!doctype html><meta charset=utf-8><body></body>'); await g.addScriptTag({ content: von.outputFiles[0].text }); await g.waitForFunction('window.hotovo', null, { timeout: 30000 });
const vsetky = await g.evaluate(() => ROG), chcem = process.env.ROG ? process.env.ROG.split(',') : vsetky.map((q) => q[0]), t = +(process.env.T || 1.5), D = process.env.LOD ? 12 : 1;
for (const id of chcem) {
  const m = await g.evaluate(([id, t]) => daj(id, t), [id, t]), y = m.mot ? 1.6 : 1.3, P = m.mot ? { spredu: [[-5 * D, y + 0.6, -7.5 * D], [0, y + 0.5, 0]], zboku: [[9 * D, y - 0.2, 1.5], [0, y + 0.3, 0.4]], zhora: [[4 * D, y + 7 * D, 8 * D], [0, y + 0.6, 0]], detail: [[2.6, y - 0.1, -2.4], [0, y - 0.4, 0.3]], zozadu: [[-2.2, y + 0.4, 4.2], [0, y - 0.2, 0.8]] } : { spredu: [[-5 * D, y - 1.2, -7.5 * D], [0, y + 0.3, 0]], zboku: [[9 * D, y - 0.2, 1.5], [0, y + 0.1, 0.4]], zhora: [[4 * D, y + 7 * D, 8 * D], [0, y + 0.6, 0]], detail: [[2.2, y - 0.7, -2.2], [0, y - 0.1, 0.2]], zozadu: [[-1.6, y + 0.1, 3.4], [0, y - 0.1, 0.2]] };
  let q; for (const [n, [p, c]] of Object.entries(P)) { q = await g.evaluate(([p, c]) => snim(p, c), [p, c]); await g.screenshot({ path: `${V}/${id}-${n}.png` }); }
  console.log(id, JSON.stringify(q));
}
console.log(chyby.length ? 'CHYBY ' + chyby.join(' | ').slice(0, 600) : 'VŠETKO OK'); await b.close(); process.exit(chyby.length ? 1 : 0);
