// 3D pohľad editora počasia: tá istá krajina ako v hre a v nej stupáky ako stĺpy, oblaky vo svojej výške, šípky vetra a zrážky. Načíta ho src/planes/pocasie-editor.js, až keď treba.
// Oranžové stĺpy sú prúdy z editora, zelené sú samočinné stupáky hry (src/stupaky.js), ktoré si letec nájde aj bez editora.
import { zaciatokObrazu } from '../hlbka.js';
import { druhOblaku, mnozstvo } from './oblaky-druhy.js';
import * as THREE from 'three';
import { Net } from '../net.js';
import { Sky } from '../sky.js';
import { World } from '../world.js';
import { Land } from '../land.js';
import { Trees, detailTex } from '../nature.js';
import { Okolie } from '../okolie.js';
import { Upravy } from '../upravy.js';
import { Drobne } from '../drobne.js';
import { Pocasie } from '../pocasie.js';
import { POC, DEN } from '../rocne.js';
import { setRok } from '../paint.js';
import { Stupaky } from '../stupaky.js';
import { vProfile } from '../vzduch.js';
import { platnost, cyklus } from './pocasie-mapa.js';

const med = (x, a, b) => Math.max(a, Math.min(b, x)), DOSAH = 14000, nah = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
window.MYPL_POC3D = (h) => {
  const { cfg, cv, app, toast } = h; let renderer; try { renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch (e) { throw new Error('prehliadač nemá zapnutú 3D grafiku'); }
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.92; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(50, 1, 1, 60000), net = new Net(h.siet, cfg.track, cfg.trackVer), sky = new Sky(renderer, scene), world = new World(scene, net), land = new Land(scene, net, world, detailTex()), trees = land.trees = new Trees(renderer, scene), okolie = new Okolie(scene, net, land), MU = cfg.mapa || {};
  const up = world.up = land.up = new Upravy(net, {}, MU.url), drobne = new Drobne(scene, net, land, (x, z) => land.at(x, z)?.[0] ?? null); let upZ = false; const mapaU = async () => { if (!upZ) { upZ = true; for (const u of h.upravy()) up.pridaj(u); } await up.let.caka; }; /* mapa tak, ako je rozpracovaná v Map editore */ land.full = true; land.range = 1300; world.range = 1500; trees.nearR = 160; sky.nastavTiene('norm', 'high');
  { const s = Pocasie.prototype.snehRoka('leto', ''); sky.den = DEN.leto; setRok('leto'); trees.rok('leto'); POC.uRok.value.set(0, 0, 0); POC.uSn.value.set(s.hr, s.pok); } // lieta sa v lete
  const T = new THREE.Vector3(), P = { d: 4200, yaw: 0.45, pitch: 0.36 }, G = new THREE.Group(), SI = new THREE.Group(), AU = new THREE.Group(); scene.add(G, SI, AU); let on = false, pripravene = false, chod = 0, hodV = -1, stavV = '', L = [], tL = 0, nac = { x: 1e9, z: 0 };
  const gps = (x, z) => [net.raw.lon + x / net.raw.kx, net.raw.lat - z / net.raw.ky], X = (u) => net.X(u.p[0]), Z = (u) => net.Z(u.p[1]), zem = (x, z) => { const y = land.at(x, z); return y ? y[0] : net.yNear(x, z, 400) ?? T.y; }, nad = (m) => m - net.raw.h0, addNet = (e, d) => land.add(world.add(e, d));
  const stup = new Stupaky({ scene, net, land, cas: () => Date.now() / 1000, E: () => sky.E ?? 0, rok: () => 'leto', poc: () => { const s = h.stav(...gps(T.x, T.z)); return { sivo: Math.max(0, s.obl - 0.65) / 0.35 * 0.9, dazd: s.dazd, sneh: 0 }; }, lahke: () => false, pilot: () => (pripravene && on && h.vrstvy().auto && h.d().termika(h.hod()) > 0.15 ? { x: T.x, y: T.y + 300, z: T.z } : null) });

  // ------------------------------------------------------------ tvary počasia
  const stlpG = new THREE.CylinderGeometry(1, 0.82, 1, 40, 1, true).translate(0, 0.5, 0), platno = (w, f) => { const c = document.createElement('canvas'); c.width = c.height = w; f(c.getContext('2d'), w); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
  const mrakT = platno(128, (g) => { for (let i = 0; i < 26; i++) { const a = nah(i, 1) * 6.28, r = nah(i, 2) * 34, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r * 0.7, w = 14 + nah(i, 3) * 14, q = g.createRadialGradient(x, y, 0, x, y, w); q.addColorStop(0, 'rgba(255,255,255,.34)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 128, 128); } });
  const uT = { value: 0 }, mStlp = (farba, sila, hore) => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uT, uF: { value: new THREE.Color(farba) }, uA: { value: sila }, uS: { value: hore } }, vertexShader: 'varying vec2 vU; varying float vN; void main(){ vU=uv; vec3 n=normalize(normalMatrix*normal), v=normalize((modelViewMatrix*vec4(position,1.0)).xyz); vN=abs(dot(n,v)); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }', fragmentShader: 'uniform vec3 uF; uniform float uT,uA,uS; varying vec2 vU; varying float vN; void main(){ float p=fract(vU.y*9.0+(abs(fract(vU.x*10.0)-0.5))*0.5*uS-uT*0.28*uS), s=smoothstep(0.62,0.8,p)*smoothstep(1.0,0.9,p), a=(0.16+0.55*s+0.3*pow(1.0-vN,2.0))*smoothstep(0.0,0.04,vU.y)*smoothstep(1.0,0.9,vU.y); gl_FragColor=vec4(uF,a*uA); }' });
  const upratat = (S) => { for (const o of [...S.children]) { S.remove(o); o.traverse((q) => { if (q.material && q.material.dispose) q.material.dispose(); if (q.isInstancedMesh) q.dispose(); }); } }, farba = (w) => w < 0 ? '#2f7dff' : w < 1.5 ? '#ffb52e' : w < 3.5 ? '#ff7a14' : '#ff3a1c';
  const puf = (S, m, x, y, z, w, v) => { const s = new THREE.Sprite(m); s.position.set(x, y, z); s.scale.set(w * 1.5, v * 1.5, 1); S.add(s); };
  /** kopovitý oblak zo zhlukov: spodok rovný, hore užší */
  function kopa(S, x, y0, z, r, vys, kr, f, seed) { const m = new THREE.SpriteMaterial({ map: mrakT, color: f, transparent: true, depthWrite: false, fog: false, opacity: kr }), n = Math.round(med(26 + r / 60, 26, 70)); for (let i = 0; i < n; i++) { const t = nah(i, seed), a = nah(i, seed + 1) * 6.28, q = Math.sqrt(nah(i, seed + 2)) * r * (1 - t * 0.6), w = Math.max(r * 0.8, vys * 0.55) * (1 - t * 0.35); puf(S, m, x + Math.cos(a) * q, y0 + w * 0.28 + t * Math.max(0, vys - w * 0.5), z + Math.sin(a) * q, w, w * 0.66); } }
  function obnov() {
    if (!pripravene || !on) return; upratat(G); const M = h.d(), V = h.vrstvy(), hod = h.hod(), vyb = h.vyb(); L = [];
    for (const u of M.d.o) {
      if (!V[u.t] || u.t === 'uprava') continue; const x = X(u), z = Z(u), D = Math.hypot(x - T.x, z - T.z); if (D > DOSAH + u.r) continue; const k = platnost(u, hod), zv = u.k === vyb; if (!k && !zv) continue; const sila = k ? 0.35 + 0.65 * k : 0.2, y0 = zem(x, z), S = new THREE.Group(); S.userData.k = u.k; G.add(S);
      const stlp = (r, dno, vrch, f, a, hore) => { const o = new THREE.Mesh(stlpG, mStlp(f, a, hore)); o.position.set(x, dno, z); o.scale.set(r, Math.max(20, vrch - dno), r); o.userData.klik = 1; S.add(o); return o; };
      if (u.t === 'stup') { const o = stlp(u.r, y0 - 10, nad(u.h), farba(u.w), 0, u.w > 0 ? 1 : -1); L.push({ u, m: o.material, sila: sila * (zv ? 1 : 0.8) }); if (u.kopa && u.w > 0) kopa(S, x, nad(u.h) + 20, z, Math.max(180, u.r * 1.8), Math.max(160, u.r * 1.3), 0.9 * sila, 0xffffff, u.p[0] % 97); }
      else if (u.t === 'oblak') { const d = druhOblaku(u.q), a = nad(u.dno), b = nad(u.vrch), mn = mnozstvo(u), sd = u.p[0] % 97, f = new THREE.Color(d.f), tma = f.clone().lerp(new THREE.Color(0x5b6672), d.tien), R = Math.min(u.r, DOSAH);
        if (d.tvar === 'veza') { kopa(S, x, a, z, u.r * 0.7, (b - a) * 0.9, sila, 0x8d97a6, 5); kopa(S, x, b - (b - a) * 0.12, z, u.r, (b - a) * 0.1, 0.9 * sila, 0xe4e9f0, 9); stlp(u.r * 0.6, y0, a + 100, '#5a7396', 0.55 * sila, -2); }
        else if (d.tvar === 'kopa') { const r1 = med(u.r * 0.5, 250, 900), n = u.r < 700 ? 1 : Math.round(med(mn * (R / r1) ** 2 * 0.4, 1, 14)); for (let i = 0; i < n; i++) { const q = n === 1 ? 0 : Math.sqrt((i + 0.5) / n) * (R - r1 * 0.6), c = i * 2.39996 + sd; kopa(S, x + Math.cos(c) * q, a, z + Math.sin(c) * q, n === 1 ? u.r : r1 * (0.7 + nah(i, sd) * 0.5), (b - a) * (n === 1 ? 1 : 0.6 + nah(i, sd + 1) * 0.4), (0.35 + u.kr / 160) * sila, f, sd + i); } }
        else { const ov = d.tvar === 'ovce', ri = d.tvar === 'riasa', za = d.tvar === 'zavoj', m = new THREE.SpriteMaterial({ map: mrakT, color: d.tien > 0.4 ? tma : f, transparent: true, depthWrite: false, fog: false, opacity: (za || ri ? 0.5 : 0.95) * u.kr / 100 * sila }), w = R * (ov ? (d.id === 'cc' ? 0.1 : d.id === 'ac' ? 0.16 : 0.24) : ri ? 0.3 : 0.42), n = ov ? Math.round(med(mn * (R / w) ** 2 * 0.55, 6, 160)) : ri ? Math.round(6 + mn * 40) : 90;
          for (let i = 0; i < n; i++) { if (!ov && !ri && nah(i, sd + 7) > mn + 0.05) continue; const q = Math.sqrt((i + 0.5) / n) * R, c = i * 2.39996; puf(S, m, x + Math.cos(c) * q, (a + b) / 2 + (nah(i, 3) - 0.5) * (b - a) * 0.4, z + Math.sin(c) * q, ri ? w * (0.8 + nah(i, sd)) : w, ov ? Math.max((b - a) * 0.7, w * 0.45) : Math.max(b - a, w * (za || ri ? 0.1 : 0.2)) * (ri ? 0.35 : 1)); }
          if (d.zr > 1) stlp(u.r * 0.8, y0, a + 100, '#5a7396', 0.4 * sila, -2); } }
      else if (u.t === 'vietor') stlp(u.r, y0 - 100, y0 + 500, '#19c9a8', 0.5 * sila, 0); else stlp(u.r, y0 - 100, nad(Math.max(1500, net.raw.h0 + y0 + 900)), u.dazd > 5 ? '#4f83cf' : '#c3cdd3', (u.dazd > 5 ? 0.7 : 1) * sila, -2);
      if (zv) { const o = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 72 }, (_, i) => { const a = i / 72 * 6.2832, X_ = x + Math.cos(a) * u.r, Z_ = z + Math.sin(a) * u.r; return new THREE.Vector3(X_, zem(X_, Z_) + 6, Z_); })), new THREE.LineBasicMaterial({ color: 0x7fe3c4, depthTest: false, fog: false })); o.renderOrder = 20; S.add(o); }
    }
    sipky();
  }
  /** samočinné stupáky hry na tom istom mieste, kde ich má letec; silu násobí Sila termiky */
  let auK = ''; function samocinne() { const k = stup.zap ? h.d().termika(h.hod()) : 0, A = stup.L.filter((t) => t.k > 0.05 && t.W * k > 0.3), c = A.map((t) => t.id + '|' + Math.round(t.k * 5) + '|' + Math.round(t.W * k * 2)).join(); if (c === auK) return; auK = c; upratat(AU); for (const t of A) { const o = new THREE.Mesh(stlpG, mStlp('#39d98a', 0.25 + 0.35 * t.k, 1)); o.position.set(t.x, t.y - 10, t.z); o.scale.set(t.R, t.H, t.R); AU.add(o); } }
  const sipG = (() => { const a = new THREE.ConeGeometry(0.16, 0.34, 10).rotateX(-Math.PI / 2).translate(0, 0, -0.5), b = new THREE.CylinderGeometry(0.045, 0.045, 0.7, 8).rotateX(Math.PI / 2).translate(0, 0, 0), g = new THREE.BufferGeometry(), A = a.toNonIndexed(), B = b.toNonIndexed(); for (const k of ['position', 'normal']) g.setAttribute(k, new THREE.Float32BufferAttribute([...A.attributes[k].array, ...B.attributes[k].array], 3)); return g; })();
  /** šípky vetra vo zvolenej výške nad morom, najmenej 120 m nad zemou */
  function sipky() {
    upratat(SI); if (!h.vrstvy().sipky || !pripravene) return; const N = 9, kr = med(P.d / 5, 250, 1400), cx = Math.round(T.x / kr) * kr, cz = Math.round(T.z / kr) * kr, m = new THREE.InstancedMesh(sipG, new THREE.MeshBasicMaterial({ color: 0x0c7a69, fog: false }), N * N), A = new THREE.Matrix4(), Q = new THREE.Quaternion(), O = new THREE.Vector3(0, 1, 0), p = new THREE.Vector3(), s = new THREE.Vector3(); let n = 0;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = cx + (i - 4) * kr, z = cz + (j - 4) * kr, y = Math.max(nad(h.vyska()), zem(x, z) + 120), R = h.profil(...gps(x, z)); if (!R) return m.dispose(); const w = vProfile(R, y + net.raw.h0), v = Math.hypot(w.v, w.s); if (v < 0.4) continue; const l = kr * (0.28 + Math.min(0.5, v / 22)); A.compose(p.set(x, y, z), Q.setFromAxisAngle(O, Math.atan2(-w.v, w.s)), s.set(l * 0.9, l * 0.9, l)); m.setMatrixAt(n++, A); } m.count = n; m.frustumCulled = false; SI.add(m);
  }

  // ------------------------------------------------------------ kamera a ovládanie
  function kamera() { const y = zem(T.x, T.z); T.y += (y - T.y) * 0.2; const c = Math.cos(P.pitch), p = cam.position, v = T.y + Math.min(900, P.d * 0.16); p.set(T.x + Math.sin(P.yaw) * c * P.d, v + Math.sin(P.pitch) * P.d, T.z + Math.cos(P.yaw) * c * P.d); const g = zem(p.x, p.z) + 3; if (p.y < g) p.y = g; cam.near = zaciatokObrazu(Math.max(0.5, P.d / 400), p, P.d, (x, z) => zem(x, z)); cam.updateProjectionMatrix(); cam.lookAt(T.x, v, T.z); cam.updateMatrixWorld(); }
  const ray = new THREE.Raycaster(), v2 = new THREE.Vector2(), luc = (e) => { const r = cv.getBoundingClientRect(); v2.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); ray.setFromCamera(v2, cam); return ray.ray; };
  function naZemi(R) { const p = new THREE.Vector3(); let t = 1, a = 0; for (let i = 0; i < 700 && t < 16000; i++) { R.at(t, p); const d = p.y - zem(p.x, p.z); if (d <= 0) { let b = t; for (let k = 0; k < 12; k++) { const m = (a + b) / 2; R.at(m, p); if (p.y > zem(p.x, p.z)) a = m; else b = m; } return p; } a = t; t += Math.max(1, d * 0.45); } return null; }
  const dr = new Map(), kl = new Set(); let tl = 0, pos = 0, sir = 0;
  cv.addEventListener('contextmenu', (e) => e.preventDefault()); cv.addEventListener('pointerdown', (e) => { document.activeElement?.blur?.(); cv.setPointerCapture(e.pointerId); dr.set(e.pointerId, [e.clientX, e.clientY]); if (dr.size === 1) { tl = e.button; pos = 0; } sir = 0; });
  cv.addEventListener('pointermove', (e) => { const p = dr.get(e.pointerId); cv.style.cursor = h.nastroj() ? 'crosshair' : ''; if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; dr.set(e.pointerId, [e.clientX, e.clientY]); pos += Math.abs(dx) + Math.abs(dy); if (dr.size === 2) { const [a, b] = [...dr.values()], s = Math.hypot(a[0] - b[0], a[1] - b[1]); if (sir) P.d = med(P.d * sir / s, 60, 12000); sir = s; P.yaw -= dx * 0.002; return; } if (pos < 5) return; if (tl === 0 && !e.altKey) { const k = P.d * 0.0013, s = Math.sin(P.yaw), c = Math.cos(P.yaw), q = dy / Math.max(0.35, Math.sin(P.pitch)); T.x -= (dx * c + q * s) * k; T.z -= (-dx * s + q * c) * k; } else { P.yaw -= dx * 0.005; P.pitch = med(P.pitch + dy * 0.005, 0.02, 1.55); } });
  const pusti = (e) => { if (!dr.delete(e.pointerId) || e.type !== 'pointerup' || pos >= 5 || tl !== 0 || !pripravene || dr.size) return; const R = luc(e); if (h.nastroj()) { const p = naZemi(R); if (p) h.pridaj(...gps(p.x, p.z)); return; } const q = ray.intersectObjects(G.children.flatMap((s) => s.children.filter((o) => o.userData.klik || o.isSprite)), false)[0]; h.vyber(q ? q.object.parent.userData.k : null); };
  cv.addEventListener('pointerup', pusti); cv.addEventListener('pointercancel', pusti); cv.addEventListener('wheel', (e) => { e.preventDefault(); P.d = med(P.d * (e.deltaY > 0 ? 1.16 : 0.86), 60, 12000); tL = 0.4; }, { passive: false });
  addEventListener('keydown', (e) => { if (on && !e.ctrlKey && !e.metaKey && !/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) kl.add(e.code); }); addEventListener('keyup', (e) => kl.delete(e.code)); addEventListener('blur', () => kl.clear());
  function let_(dt) { const ma = (...k) => k.some((q) => kl.has(q)) ? 1 : 0, v = P.d * 0.8 * dt * (ma('ShiftLeft', 'ShiftRight') ? 3 : 1), s = Math.sin(P.yaw), c = Math.cos(P.yaw), f = ma('KeyW', 'ArrowUp') - ma('KeyS', 'ArrowDown'), r = ma('KeyD', 'ArrowRight') - ma('KeyA', 'ArrowLeft'); T.x += (-s * f + c * r) * v; T.z += (-c * f - s * r) * v; P.yaw += (ma('KeyQ') - ma('KeyE')) * dt * 1.4; }

  async function prejdi(lon, lat) {
    const my = ++chod; let s = null, m = 1e9; for (const q of net.stations) { const k = Math.hypot((q.lon / 1e7 - lon) * 73, (q.lat / 1e7 - lat) * 111); if (k < m) { m = k; s = q; } }
    if (!net.raw || Math.hypot(net.X(lon * 1e7), net.Z(lat * 1e7)) > 25000) {
      pripravene = false; stup.vyp(); app.classList.add('cakaj'); await mapaU(); if (my !== chod) return; net.setOrigin(s); world.reset(); okolie.reset(); let zac = true; const zacni = () => { if (!zac) return; zac = false; net.raw.h0 ||= 1; land.origin(net.raw); } /* krajina až po prvej koľaji, tá určí výškový počiatok h0; kde koľaj nie je, platí 1 m */, pridajT = (e, d) => { if (my !== chod) return; zacni(); addNet(e, d); }; const x = net.X(lon * 1e7), z = net.Z(lat * 1e7), cak = (ms) => new Promise((r) => setTimeout(r, ms));
      await Promise.race([Promise.all([net.load(x, z, 4500, pridajT).catch(() => toast('Koľaje v okolí sa nenačítali.', true)), okolie.near(cfg.okolia || {}, x, z, 9000).catch(() => {})]), cak(9000)]); if (my !== chod) return; zacni(); app.classList.remove('cakaj'); nac = { x, z }; pripravene = true; }
    T.set(net.X(lon * 1e7), 0, net.Z(lat * 1e7)); T.y = zem(T.x, T.z); trees.last = null; hodV = -1; obnov();
  }
  /** obloha podľa hodiny a počasia na mieste pohľadu */
  function obloha() { const s = h.stav(...gps(T.x, T.z)), k = [h.hod(), s.obl.toFixed(1), s.dazd.toFixed(1), Math.round(Math.log(s.vid) * 3)].join(); if (k === stavV && hodV >= 0) return; stavV = k; hodV = h.hod(); Object.assign(sky, { obl: 0.18 + s.obl * 0.82, sivo: Math.max(0, s.obl - 0.65) / 0.35 * 0.9, vis: med(s.vid * 1000, 150, 40000), tma: 0 }); sky.setHour(hodV); world.setNight(sky.night); }
  const velkost = () => { const w = app.clientWidth, v = app.clientHeight; renderer.setPixelRatio(Math.min(2, devicePixelRatio)); renderer.setSize(w, v, false); cam.aspect = w / v; };
  let last = 0, tN = 0, Tz = null; function krok(dt) {
    if (!pripravene) return; let_(dt); kamera(); land.fast = land.miss > 30; world.update(T, land.fast ? 4 : 1); land.update(cam.position, T, sky, dt); trees.update(cam.position, land, null); okolie.update(T); drobne.update(T); sky.u.t.value += dt; uT.value = (uT.value + dt) % 1000; stup.krok(dt); const c = Date.now() / 1000; for (const q of L) q.m.uniforms.uA.value = q.sila * (0.18 + 0.82 * cyklus(q.u, c));
    if (tL > 0 && (tL -= dt) <= 0) sipky(); if ((tN += dt) < 0.6) return; tN = 0; obloha(); samocinne(); const d = gps(T.x, T.z); h.poloha(`${d[1].toFixed(4).replace('.', ',')} ; ${d[0].toFixed(4).replace('.', ',')} · zem ${Math.round(zem(T.x, T.z) + net.raw.h0)} m n. m. · ${h.vietorT(d[0], d[1], h.vyska())} v ${h.vyska()} m`);
    if (Math.hypot(T.x - nac.x, T.z - nac.z) > 700) { nac = { x: T.x, z: T.z }; net.load(T.x, T.z, 4500, addNet).catch(() => {}); okolie.near(cfg.okolia || {}, T.x, T.z, 6000).catch(() => {}); }
    const y = L.reduce((a, q) => a + zem(X(q.u), Z(q.u)), 0); if (!Tz || Math.hypot(T.x - Tz[0], T.z - Tz[1]) > 400 || Math.abs(y - Tz[2]) > 3) { Tz = [T.x, T.z, y]; obnov(); } // krajina sa doložila alebo sa pohľad posunul
  }
  const kresli = () => { kamera(); sky.update(cam, 0); land.odraz(renderer, scene, cam, []); renderer.render(scene, cam); };
  function slucka(t) { if (!on) return; requestAnimationFrame(slucka); const dt = Math.min(0.1, (t - last) / 1000 || 0); last = t; land.lim = 60; krok(dt); if (pripravene) kresli(); }
  return { prejdi: (a, b) => prejdi(a, b), obnov, velkost, cas() { hodV = -1; if (pripravene) { obloha(); obnov(); } }, vyska: () => land.at(T.x, T.z)?.[0] + net.raw.h0, miesto: () => (net.raw ? gps(T.x, T.z) : [19.33, 49.11]), zap(a) { if (on === a) return; on = a; if (a) { last = 0; requestAnimationFrame(slucka); } else { kl.clear(); app.classList.remove('cakaj'); } }, get ready() { return pripravene; }, get miss() { return land.miss; }, P, T, stup, G, cam, pocitaj: () => L.length, oblaky: () => G.children.filter((S) => S.children.some((o) => o.isSprite)).length };
};
