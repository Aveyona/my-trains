// obrázok kaplnky sv. Ondreja zo štyroch strán, spúšťa kaplnka.py
import * as THREE from 'three'; import { kaplnka } from '../../src/korytnica-priroda.js';
const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(1400, 900); document.body.append(r.domElement); r.autoClear = false; r.setScissorTest(true);
const s = new THREE.Scene(); s.background = new THREE.Color(0xbfd3e0); s.add(new THREE.HemisphereLight(0xffffff, 0x667755, 2)); const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(9, 14, 12); s.add(d); const z = new THREE.Mesh(new THREE.PlaneGeometry(60, 60).rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color: 0x5f8a3c })); z.position.y = -0.4; s.add(z, kaplnka());
[[-0.45, 2.5], [2.4, 7], [0, 4], [1.57, 4]].forEach(([u, y], i) => { const c = new THREE.PerspectiveCamera(38, 700 / 450, 0.1, 100); c.position.set(Math.sin(u) * 21, y, Math.cos(u) * 21); c.lookAt(0, 5, 0); const a = [i % 2 * 700, i < 2 ? 450 : 0, 700, 450]; r.setViewport(...a); r.setScissor(...a); r.clear(); r.render(s, c); });
window.HOTOVO = 1;
