// Krajina v balíkoch: povrch zeme, steny, strechy a stromy z mnohých štvorcov ležia v niekoľkých veľkých zásobníkoch na karte a kreslia sa jedným príkazom.
// Štvorec sa do balíka len pridá alebo sa z neho odoberie, nič sa neprerába nanovo. Procesor tak posiela karte zlomok príkazov, karta má výkonu dosť.
import * as THREE from 'three';
import { kluc } from './zlej.js';
import { nehotove } from './lenive.js';
import { PN } from './prud.js';
import { TYCE } from './build.js';
import { Spolu } from './spolu.js';

const DROB = 90, REZ = 90, BLOK = 1600; // rezerva proti prepínaniu budov s tieňmi a bez nich (hranica je land.tienD); strana bloku stromov
const M4 = new THREE.Matrix4(), S0 = new THREE.Sphere();

/** Ktorý úsek zásobníka sa má poslať na kartu. Prehliadač na Windows pri každom poslaní pracuje s celým zásobníkom, preto sa pri viacerých zmenách pošle jeden spoločný úsek. */
function zmena(a, z, n) { const U = a.updateRanges, p = U[U.length - 1]; if (p && p.start + p.count === z) { p.count += n; return; } if (U.length < 3) { a.addUpdateRange(z, n); return; } let k = z + n; for (const u of U) { z = Math.min(z, u.start); k = Math.max(k, u.start + u.count); } U.length = 1; U[0].start = z; U[0].count = k - z; }
/** pridelovanie súvislých úsekov v zásobníku */
class Miesto {
  constructor(n) { this.V = [[0, n]]; this.n = n; this.obs = 0; }
  daj(k) { for (let i = 0; i < this.V.length; i++) { const q = this.V[i]; if (q[1] >= k) { const z = q[0]; q[0] += k; q[1] -= k; if (!q[1]) this.V.splice(i, 1); this.obs += k; return z; } } return -1; }
  vrat(z, k) { const V = this.V; this.obs -= k; let i = 0; while (i < V.length && V[i][0] < z) i++; V.splice(i, 0, [z, k]); if (i + 1 < V.length && z + k === V[i + 1][0]) { V[i][1] += V[i + 1][1]; V.splice(i + 1, 1); } if (i && V[i - 1][0] + V[i - 1][1] === z) { V[i - 1][1] += V[i][1]; V.splice(i, 1); } }
}

/** jeden zásobník trojuholníkov; kus = súvislý úsek jedného štvorca, každý sa zvlášť skúša, či je v zábere */
class Zasobnik {
  /** atr = [[názov, zložiek, typ, normalizované]], nv = vrcholov, ni = indexov (0 = bez nich) */
  constructor(scene, mat, atr, nv, ni, X, Z, tien, vrha = false, ciary = false) {
    const g = new THREE.BufferGeometry(); this.atr = atr; for (const [k, n, T, nor] of atr) { const a = new THREE.BufferAttribute(new T(nv * n), n, !!nor); g.setAttribute(k, a); } if (ni) { g.setIndex(new THREE.BufferAttribute(new Uint32Array(ni), 1)); }
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9); g.userData.hned = 1; this.g = g; this.v = new Miesto(nv); this.i = ni ? new Miesto(ni) : null; this.X = X; this.Z = Z; this.scene = scene; this.K = new Set();
    const m = this.mesh = ciary === 2 ? new THREE.Points(g, mat) : ciary ? new THREE.LineSegments(g, mat) : new THREE.Mesh(g, mat); m.position.set(X, 0, Z); m.updateMatrix(); m.matrixAutoUpdate = false; m.updateMatrixWorld(true); m.receiveShadow = tien; m.castShadow = vrha; m.kusy = this; if (vrha) m.onBeforeShadow = (r, o, c, sc) => { M4.multiplyMatrices(sc.projectionMatrix, sc.matrixWorldInverse); (this.fr ||= new THREE.Frustum()).setFromProjectionMatrix(M4); this.vyber(this.fr, sc, null); }; m._multiDrawInstances = null; m._multiDrawCount = 0; m._multiDrawStarts = new Int32Array(64); m._multiDrawCounts = new Int32Array(64);
    m.onBeforeRender = (r, s, cam) => { if (this.cam !== cam || !r.lenive) { M4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); (this.fr ||= new THREE.Frustum()).setFromProjectionMatrix(M4); this.vyber(this.fr, cam, r); } this.cam = null; };
    scene.add(m);
  }
  /** údaje = {názov: pole}, ix = indexy; vráti kus alebo null, keď nie je miesto */
  pridaj(udaje, nv, ix, dx, dy, dz, gula, navyse) {
    const z = this.v.daj(nv); if (z < 0) return null; const ni = ix ? ix.length : 0, j = ni ? this.i.daj(ni) : 0; if (j < 0) { this.v.vrat(z, nv); return null; }
    for (const [k, n] of this.atr) { const a = this.g.attributes[k], q = udaje[k]; if (typeof q === 'number') a.array.fill(q, z * n, (z + nv) * n); else a.array.set(q.length === nv * n ? q : q.subarray(0, nv * n), z * n); if (k === 'position' && (dx || dy || dz)) for (let i = z * 3, e = i + nv * 3, A = a.array; i < e; i += 3) { A[i] += dx; A[i + 1] += dy; A[i + 2] += dz; } zmena(a, z * n, nv * n); a.needsUpdate = true; }
    if (ni) { const a = this.g.index; for (let i = 0; i < ni; i++) a.array[j + i] = ix[i] + z; zmena(a, j, ni); a.needsUpdate = true; }
    const c = gula.center, K = { b: this, z, nv, j, ni, x: c.x + dx + this.X, y: c.y + dy, zz: c.z + dz + this.Z, r: gula.radius, vid: true, ...navyse }; this.K.add(K); return K;
  }
  uber(K) { this.K.delete(K); this.v.vrat(K.z, K.nv); if (K.ni) this.i.vrat(K.j, K.ni); }
  get prazdny() { return !this.K.size; }
  /** ktoré kusy vidí kamera; susedné úseky sa spoja do jedného */
  vyber(fr, cam, R) {
    const m = this.mesh, o = [], e = cam.matrixWorld.elements, dos = R && R.dosah || 1e9; this.cam = cam;
    for (const k of this.K) { if (!k.vid) continue; S0.center.set(k.x, k.y, k.zz); S0.radius = k.r; if (dos < 1e9 && Math.hypot(k.x - e[12], k.zz - e[14]) > dos + 140) continue; if (fr.intersectsSphere(S0)) o.push(k); }
    const ix = this.i, od = ix ? (a) => a.j : (a) => a.z, kol = ix ? (a) => a.ni : (a) => (a.hl !== undefined && TYCE.hrube && Math.hypot(a.x - e[12], a.zz - e[14]) - a.r > DROB ? a.hl : a.nv); /* Mobil: z diaľky bez drobností */ o.sort((a, b) => od(a) - od(b)); if (m._multiDrawStarts.length < o.length) { m._multiDrawStarts = new Int32Array(o.length * 2); m._multiDrawCounts = new Int32Array(o.length * 2); }
    let n = 0, kon = -1; const A = m._multiDrawStarts, B = m._multiDrawCounts, b = ix ? 4 : 1; for (const k of o) { const z = od(k), c = kol(k); if (!c) continue; if (z === kon) B[n - 1] += c; else { A[n] = z * b; B[n++] = c; } kon = z + c; } m._multiDrawCount = n; return n > 0;
  }
  zahod() { this.scene.remove(this.mesh); this.g.dispose(); this.K.clear(); }
}

/** viac zásobníkov s jedným materiálom: keď je jeden plný, pridá sa ďalší */
class Balik {
  constructor(scene, mat, atr, nv, ni, tien, vrha = false, ciary = false) { Object.assign(this, { scene, mat, atr, nv, ni, tien, vrha, ciary }); this.L = []; }
  pridaj(udaje, nv, ix, x, y, z, gula) {
    for (const q of this.L) { const k = q.v.n - q.v.obs >= nv && q.pridaj(udaje, nv, ix, x - q.X, y, z - q.Z, gula); if (k) return k; }
    const q = new Zasobnik(this.scene, this.mat, this.atr, Math.max(this.nv, nv), ix ? Math.max(this.ni, ix.length) : 0, Math.round(x / 1000) * 1000, Math.round(z / 1000) * 1000, this.tien, this.vrha, this.ciary); q.mesh.visible = !this.skryty; q.mesh.renderOrder = this.por || 0; this.L.push(q); return q.pridaj(udaje, nv, ix, x - q.X, y, z - q.Z, gula);
  }
  uprac() { if (this.L.length > 1) this.L = this.L.filter((q) => { if (!q.prazdny) return true; q.zahod(); return false; }); }
  zahod() { for (const q of this.L) q.zahod(); this.L = []; }
}

/** obrázky povrchu vo vrstvách jednej textúry: všetky štvorce tak majú spoločný materiál */
class Vrstvy {
  constructor(renderer, S, n, srgb) {
    const gl = this.gl = renderer.getContext(); this.R = renderer; this.S = S; this.t = new THREE.DataArrayTexture(null, S, S, n); const w = this.w = gl.createTexture(), T = gl.TEXTURE_2D_ARRAY; renderer.state.activeTexture(gl.TEXTURE0); renderer.state.bindTexture(T, w); this.u = Math.round(Math.log2(S)) + 1;
    gl.texStorage3D(T, this.u, srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, S, S, n); gl.texParameteri(T, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(T, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(T, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(T, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    const an = renderer.extensions.get('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(T, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, renderer.capabilities.getMaxAnisotropy())); renderer.state.unbindTexture();
    const d = this.d = gl.createTexture(); renderer.state.bindTexture(gl.TEXTURE_2D, d); gl.texStorage2D(gl.TEXTURE_2D, this.u, srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, S, S); renderer.state.unbindTexture(); this.f = Array.from({ length: this.u }, () => gl.createFramebuffer());
    const p = renderer.properties.get(this.t); p.__webglTexture = w; p.__webglInit = true;
  }
  /** obrázok a jeho zmenšeniny do jednej vrstvy; zmenšuje a kopíruje karta */
  nahraj(c, v) {
    const { gl, R } = this, st = R.state, T = gl.TEXTURE_2D, A = gl.TEXTURE_2D_ARRAY; st.activeTexture(gl.TEXTURE0); st.bindTexture(T, this.d); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texSubImage2D(T, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.generateMipmap(T); st.unbindTexture(); st.bindTexture(A, this.w);
    for (let u = 0, s = this.S; u < this.u; u++, s >>= 1) { st.bindFramebuffer(gl.READ_FRAMEBUFFER, this.f[u]); if (!this.ok) gl.framebufferTexture2D(gl.READ_FRAMEBUFFER, gl.COLOR_ATTACHMENT0, T, this.d, u); gl.copyTexSubImage3D(A, u, 0, 0, v, 0, 0, s, s); } this.ok = true; st.bindFramebuffer(gl.READ_FRAMEBUFFER, null); st.unbindTexture(); const t = R.getRenderTarget(); if (t) R.setRenderTarget(t);
  }
  zahod() { this.gl.deleteTexture(this.w); this.gl.deleteTexture(this.d); for (const f of this.f) this.gl.deleteFramebuffer(f); this.R.properties.remove(this.t); }
}
const ZATR = [['position', 3, Float32Array], ['normal', 3, Float32Array], ['uv', 2, Float32Array], ['vr', 1, Float32Array]], VR = [16, 32, 128]; // vrstiev na stranu podľa podrobnosti
class Strana {
  constructor(scene, renderer, mat, S, n, nv, ni, X, Z) { this.S = S; this.a = new Vrstvy(renderer, S, n, true); this.b = new Vrstvy(renderer, S >> 1, n, false); this.V = Array.from({ length: n }, (_, i) => n - 1 - i); this.mat = mat(this.a.t, this.b.t); this.z = new Zasobnik(scene, this.mat, ZATR, nv * n, ni * n, X, Z, true); }
  zahod() { this.z.zahod(); this.a.zahod(); this.b.zahod(); this.mat.dispose(); }
}

/** hladiny riek a jazier: každý štvorec má svoju vrstvu s hĺbkou, brehmi a prúdom */
const HN = 48, HM = 256, HATR = [['position', 3, Float32Array], ['ae', 1, Float32Array], ['uv', 2, Float32Array], ['vr', 1, Float32Array]];
const pole = (S, n, f, mip) => { const t = new THREE.DataArrayTexture(new Uint8Array(S * S * n * (f === THREE.RGBAFormat ? 4 : 1)), S, S, n); t.format = f; t.magFilter = THREE.LinearFilter; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.generateMipmaps = mip; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
class Hladiny {
  constructor(scene, rieka, mat, X, Z) { this.rieka = rieka; this.D = pole(208, HN, THREE.RedFormat, false); this.M = pole(HM, HN, THREE.RedFormat, true); this.P = rieka ? pole(PN, HN, THREE.RGBAFormat, false) : null; this.V = Array.from({ length: HN }, (_, i) => HN - 1 - i); this.mat = mat(rieka, this.D, this.M, this.P); this.z = new Zasobnik(scene, this.mat, HATR, HN * 500, HN * 2500, X, Z, false); const m = this.z.mesh; m.renderOrder = -1; m.userData.rieka = rieka; m.userData.pole = true; }
  pridaj(c) {
    const o = c.vod, g = o.geometry, p = g.attributes.position.array, nv = p.length / 3, G = c.G.position, v = this.V[this.V.length - 1], uv = new Float32Array(nv * 2); if (v === undefined) return null; for (let i = 0; i < nv; i++) { uv[2 * i] = (p[3 * i] + 4) / 208; uv[2 * i + 1] = (p[3 * i + 2] + 4) / 208; }
    if (!g.boundingSphere) g.computeBoundingSphere(); const k = this.z.pridaj({ position: p, ae: g.attributes.ae.array, uv, vr: v }, nv, g.index.array, G.x - this.z.X, 0, G.z - this.z.Z, g.boundingSphere); if (!k) return null; this.V.pop();
    this.daj(this.D, v, o.userData.pd); if (this.P) this.daj(this.P, v, o.userData.pp); const n = c.ms, q = c.mk, W = this.M.image.data, z = v * HM * HM, m = n / HM; // brehy z masky povrchu, zelená zložka
    if (m >= 1) for (let j = 0; j < HM; j++) for (let i = 0; i < HM; i++) { let a = 0; for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) a += q[((j * m + y) * n + i * m + x) * 4 + 1]; W[z + j * HM + i] = a / (m * m); }
    else for (let j = 0; j < HM; j++) { const b = Math.max(0, Math.min(n - 1, (j + 0.5) * m - 0.5)), J = Math.min(n - 2, b | 0), f = b - J; for (let i = 0; i < HM; i++) { const a = Math.max(0, Math.min(n - 1, (i + 0.5) * m - 0.5)), I = Math.min(n - 2, a | 0), e = a - I, k = (J * n + I) * 4 + 1; W[z + j * HM + i] = (q[k] * (1 - e) + q[k + 4] * e) * (1 - f) + (q[k + n * 4] * (1 - e) + q[k + n * 4 + 4] * e) * f; } }
    this.M.addLayerUpdate(v); this.M.needsUpdate = true; return { h: this, k, v };
  }
  daj(t, v, q) { t.image.data.set(q, v * q.length); t.addLayerUpdate(v); t.needsUpdate = true; }
  uber(q) { this.z.uber(q.k); this.V.push(q.v); }
  zahod() { this.z.zahod(); this.D.dispose(); this.M.dispose(); if (this.P) this.P.dispose(); this.mat.dispose(); }
}

/** obrázky stromov v jednom veľkom bloku krajiny */
class Les {
  constructor(scene, vzor, X, Z, n = 2048) { this.scene = scene; this.X = X; this.Z = Z; this.K = new Set(); this.mat = vzor.material; this.q = vzor.geometry; this.zaloz(n); }
  zaloz(n) {
    const g = new THREE.InstancedBufferGeometry(), a = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); for (const t of ['position', 'normal', 'uv']) g.setAttribute(t, this.q.attributes[t].clone()); g.setIndex(this.q.index.clone()); a.setUsage(THREE.DynamicDrawUsage); b.setUsage(THREE.DynamicDrawUsage); g.setAttribute('ia', a); g.setAttribute('ib', b); g.userData.hned = 1; g.instanceCount = 0;
    const st = this.g; if (st) { a.array.set(st.attributes.ia.array); b.array.set(st.attributes.ib.array); g.instanceCount = st.instanceCount; const m = new Miesto(n); m.V = this.m.V.map((q) => [...q]); m.obs = this.m.obs; const p = m.V[m.V.length - 1]; if (p && p[0] + p[1] === this.m.n) p[1] += n - this.m.n; else m.V.push([this.m.n, n - this.m.n]); this.m = m; g.boundingSphere = st.boundingSphere; st.dispose(); } else { this.m = new Miesto(n); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(BLOK / 2, 0, BLOK / 2), 1); this.y0 = 1e9; this.y1 = -1e9; }
    this.g = g; if (this.mesh) this.mesh.geometry = g; else { const o = this.mesh = new THREE.Mesh(g, this.mat); o.position.set(this.X, 0, this.Z); o.updateMatrix(); o.matrixAutoUpdate = false; o.updateMatrixWorld(true); this.scene.add(o); }
  }
  pridaj(imp, X, Z) {
    const g0 = imp.geometry, n = g0.instanceCount; let z = this.m.daj(n); if (z < 0) { this.zaloz(Math.max(this.m.n * 2, this.m.n + n)); z = this.m.daj(n); } const g = this.g, a = g.attributes.ia, b = g.attributes.ib, dx = X - this.X, dz = Z - this.Z; a.array.set(g0.attributes.ia.array.subarray(0, n * 4), z * 4); b.array.set(g0.attributes.ib.array.subarray(0, n * 3), z * 3);
    for (let i = z, A = a.array; i < z + n; i++) { A[i * 4] += dx; A[i * 4 + 2] += dz; const y = A[i * 4 + 1]; if (y < this.y0) this.y0 = y; if (y > this.y1) this.y1 = y; } zmena(a, z * 4, n * 4); zmena(b, z * 3, n * 3); a.needsUpdate = b.needsUpdate = true; g.instanceCount = Math.max(g.instanceCount, z + n);
    g.boundingSphere.center.y = (this.y0 + this.y1) / 2 + 10; g.boundingSphere.radius = Math.hypot(BLOK * 0.71, (this.y1 - this.y0) / 2 + 20) + 20; const K = { l: this, z, n }; this.K.add(K); return K;
  }
  uber(K) { this.K.delete(K); this.m.vrat(K.z, K.n); const a = this.g.attributes.ia; for (let i = K.z; i < K.z + K.n; i++) a.array[i * 4 + 3] = 0; zmena(a, K.z * 4, K.n * 4); a.needsUpdate = true; const V = this.m.V, p = V[V.length - 1]; if (p && p[0] + p[1] === this.m.n) this.g.instanceCount = Math.min(this.g.instanceCount, p[0]); }
  zahod() { this.scene.remove(this.mesh); this.g.dispose(); }
}
/** hromadne kreslené veci s rovnakým tvarom (lampy, stĺpiky) */
class Hromada {
  constructor(scene, o, X, Z, B = BLOK, vrha = o.castShadow) { this.vrha = vrha; this.B = B; this.scene = scene; this.o = o; this.X = X; this.Z = Z; this.K = new Set(); this.zaloz(Math.max(64, o.count * 4)); }
  zaloz(n) {
    const { o } = this, m = new THREE.InstancedMesh(o.geometry, o.material, n), st = this.mesh; m.count = 0; if (o.instanceColor) m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.position.set(this.X, 0, this.Z); m.updateMatrix(); m.matrixAutoUpdate = false; m.updateMatrixWorld(true); m.receiveShadow = o.receiveShadow; m.castShadow = this.vrha; m.renderOrder = o.renderOrder; m.boundingSphere = new THREE.Sphere(new THREE.Vector3(this.B / 2, 0, this.B / 2), this.B * 0.75 + 300);
    if (st) { m.instanceMatrix.array.set(st.instanceMatrix.array); if (m.instanceColor) m.instanceColor.array.set(st.instanceColor.array); m.count = st.count; m.boundingSphere = st.boundingSphere; const k = new Miesto(n); k.V = this.m.V.map((q) => [...q]); k.obs = this.m.obs; const p = k.V[k.V.length - 1]; if (p && p[0] + p[1] === this.m.n) p[1] += n - this.m.n; else k.V.push([this.m.n, n - this.m.n]); this.m = k; this.scene.remove(st); st.dispose(); } else this.m = new Miesto(n); this.mesh = m; this.scene.add(m);
  }
  pridaj(o) {
    const n = o.count; let z = this.m.daj(n); if (z < 0) { this.zaloz(Math.max(this.m.n * 2, this.m.n + n)); z = this.m.daj(n); } const m = this.mesh, P = m.instanceMatrix.array, e = o.matrixWorld.elements, dx = e[12] - this.X, dy = e[13], dz = e[14] - this.Z; P.set(o.instanceMatrix.array.subarray(0, n * 16), z * 16); for (let i = z; i < z + n; i++) { P[i * 16 + 12] += dx; P[i * 16 + 13] += dy; P[i * 16 + 14] += dz; } if (z === 0 || !this.K.size) m.boundingSphere.center.y = P[z * 16 + 13];
    zmena(m.instanceMatrix, z * 16, n * 16); m.instanceMatrix.needsUpdate = true; if (m.instanceColor) { m.instanceColor.array.set(o.instanceColor.array.subarray(0, n * 3), z * 3); zmena(m.instanceColor, z * 3, n * 3); m.instanceColor.needsUpdate = true; } m.count = Math.max(m.count, z + n); const K = { l: this, z, n }; this.K.add(K); return K;
  }
  uber(K) { this.K.delete(K); this.m.vrat(K.z, K.n); const m = this.mesh; m.instanceMatrix.array.fill(0, K.z * 16, (K.z + K.n) * 16); zmena(m.instanceMatrix, K.z * 16, K.n * 16); m.instanceMatrix.needsUpdate = true; const V = this.m.V, p = V[V.length - 1]; if (p && p[0] + p[1] === this.m.n) m.count = Math.min(m.count, p[0]); }
  zahod() { this.scene.remove(this.mesh); this.mesh.dispose(); }
}

/** nemá v sebe nič, čo by sa kreslilo? Taká skupina sa pri kreslení preskočí naraz (nic) */
const prazdna = (o) => { if (!o.visible) return true; if (o.isMesh || o.isLine || o.isPoints || o.isSprite || o.isLight || o.isLOD) return false; for (const c of o.children) if (!prazdna(c)) return false; return true; };
const oznac = (G) => { let n = true; for (const c of G.children) { if (c.children.length) c.nic = prazdna(c); if (n && !(c.nic || prazdna(c))) n = false; } G.nic = n; };
export class Baliky {
  /** matZem(obrázky, maska) = materiál povrchu s vrstvami */
  constructor(land, renderer, matZem, matVoda) { Object.assign(this, { land, renderer, matZem, matVoda }); this.spolu = new Spolu(land.scene, renderer); this.W = []; this.wv = new Map(); this.S = []; this.rad = new Set(); this.Z = new Map(); this.B = new Map(); this.L = new Map(); this.H = new Map(); this.I = new Map(); this.D = new Map(); this.t = 0; }
  // --- povrch zeme
  /** Nový štvorec čaká v rade. Kým karta pripravuje programy, do balíka sa nič neposiela: prehliadač by pri obrázku čakal, kým karta skončí, aj niekoľko sekúnd. Dovtedy sa štvorec kreslí samostatne. */
  pridajZem(c) { this.rad.add(c); }
  zRadu(lim, naj = 1e9) { if (!this.rad.size || nehotove(this.renderer)) return; const t0 = performance.now(); for (const c of this.rad) { this.rad.delete(c); if (this.land.ch.get(c.cx + ',' + c.cz) === c) this.vlozZem(c); if (--naj <= 0 || performance.now() - t0 > lim) return; } }
  vlozZem(c) {
    if (c.tun || c.osm || this.Z.has(c)) return; const a = c.mat.map.image, b = c.mat.userData.mask.value.image, g = c.geo, nv = g.attributes.position.count, ix = g.index.array, G = c.G.position, S = a.width; if (!S || b.width !== S >> 1) return; if (!g.boundingSphere) g.computeBoundingSphere();
    const u = { position: g.attributes.position.array, normal: g.attributes.normal.array, uv: g.attributes.uv.array, vr: 0 }; let k = null, s; for (s of this.S) { if (s.S !== S || !s.V.length) continue; u.vr = s.V[s.V.length - 1]; if ((k = s.z.pridaj(u, nv, ix, G.x - s.z.X, 0, G.z - s.z.Z, g.boundingSphere))) break; }
    if (!k) { const l = Math.min(2, c.lod), n = VR[l], r = [7300, 2100, 620][l]; s = new Strana(this.land.scene, this.renderer, this.matZem, S, n, Math.max(r, nv), Math.max(r * 6, ix.length), Math.round(G.x / 1000) * 1000, Math.round(G.z / 1000) * 1000); this.S.push(s); u.vr = s.V[s.V.length - 1]; k = s.z.pridaj(u, nv, ix, G.x - s.z.X, 0, G.z - s.z.Z, g.boundingSphere); }
    const v = s.V.pop(); s.a.nahraj(a, v); s.b.nahraj(b, v); k.vid = c.G.visible; c.mesh.visible = false; if (!this.nechaj) { a.width = a.height = 0; if (!c.vod) b.width = b.height = 0; } /* plátna už netreba, pamäť sa uvoľní; masku ešte používa hladina vody */ this.Z.set(c, { k, s, v });
  }
  uberZem(c) { this.rad.delete(c); const q = this.Z.get(c); if (!q) return; this.Z.delete(c); if (this.nechaj) { c.mesh.visible = true; c.G.nic = false; } q.s.z.uber(q.k); q.s.V.push(q.v); if (q.s.z.prazdny && this.S.filter((s) => s.S === q.s.S).length > 1) { q.s.zahod(); this.S.splice(this.S.indexOf(q.s), 1); } }
  // --- hladiny; pri vode zblízka ostáva samostatná s jemnejším brehom
  voda(c) {
    const r = c.vod.userData.rieka, G = c.G.position; let q = null; for (const w of this.W) if (w.rieka === r && (q = w.pridaj(c))) break;
    if (!q) { const w = new Hladiny(this.land.scene, r, this.matVoda, Math.round(G.x / 1000) * 1000, Math.round(G.z / 1000) * 1000); this.W.push(w); q = w.pridaj(c); if (!q) return; } this.wv.set(c, q); c.vod.visible = false;
  }
  vodaVon(c) { const q = this.wv.get(c); this.wv.delete(c); q.h.uber(q); if (c.vod) c.vod.visible = true; c.G.nic = false; }
  // --- stromy
  strom(c, chce) {
    const m = c.imp, q = m && this.L.get(m); if (chce && !q) { const X = Math.floor(c.G.position.x / BLOK) * BLOK, Z = Math.floor(c.G.position.z / BLOK) * BLOK, k = X + ',' + Z; let l = this.I.get(k); if (!l) this.I.set(k, l = new Les(this.land.scene, m, X, Z)); this.L.set(m, l.pridaj(m, c.G.position.x, c.G.position.z)); m.visible = false; } else if (!chce && q) this.von(m);
  }
  von(m) { const q = this.L.get(m); this.L.delete(m); q.l.uber(q); m.visible = true; if (m.parent) m.parent.nic = false; }
  // --- budovy a ostatné časti štvorca
  dom(b, dal) { // dal = ďaleko: bez tieňov a bez plotov
    const K = [], skr = [], G = b.parent; let kaluze = null; b.traverse((o) => {
      const sv = !!(o.material && o.material.userData && o.material.userData.spaj); /* svetlo lámp */ const kal = o === b.userData.kaluze; if ((!o.visible && !kal) || !(o.isMesh || (sv && o.isPoints)) || o.children.length || Array.isArray(o.material) || (o.material.transparent && !sv) || o.material.isShaderMaterial || o.geometry.isInstancedBufferGeometry) { if (dal && o.userData.plot && o.isMesh && o.visible) skr.push(o); return; } if (dal && o.userData.plot) { skr.push(o); return; } // ploty z diaľky nevidno
      const vrha = !dal && o.castShadow, e0 = kluc(o); if (!e0) return; const e = e0 + (vrha ? 'T' : ''), w = o.matrixWorld.elements;
      if (o.isInstancedMesh) { const X = Math.floor(w[12] / BLOK) * BLOK, Z = Math.floor(w[14] / BLOK) * BLOK, k = X + ',' + Z + e; let h = this.H.get(k); if (!h) this.H.set(k, h = new Hromada(this.land.scene, o, X, Z, BLOK, vrha)); K.push(h.pridaj(o)); skr.push(o); return; }
      const g = o.geometry, nv = g.attributes.position.count, wall = o.material === this.land.wall; let q = this.B.get(e + (g.index ? 'i' : '')); if (!q) this.B.set(e + (g.index ? 'i' : ''), q = new Balik(this.land.scene, o.material, Object.keys(g.attributes).map((k) => [k, g.attributes[k].itemSize, g.attributes[k].array.constructor, g.attributes[k].normalized]), wall ? 220000 : sv ? 12000 : 100000, g.index ? (sv ? 18000 : 200000) : 0, o.receiveShadow, vrha, o.isPoints ? 2 : false)); q.por = o.renderOrder;
      if (!g.boundingSphere) g.computeBoundingSphere(); const u = {}; for (const k in g.attributes) u[k] = g.attributes[k].array; K.push(q.pridaj(u, nv, g.index && g.index.array, w[12], w[13], w[14], g.boundingSphere)); skr.push(o); if (kal) kaluze = { o, k: K[K.length - 1] };
    }); for (const o of skr) o.visible = false; if (kaluze) b.userData.kaluze = null; /* svetlo na zemi zapína a vypína balík, nie land.js */ return { K, skr, G, dal, kaluze };
  }
  domVon(b) { b.nic = false; if (b.parent) b.parent.nic = false; const q = this.D.get(b); this.D.delete(b); for (const k of q.K) { if (k.b) k.b.uber(k); else k.l.uber(k); } for (const o of q.skr) o.visible = true; if (q.kaluze) b.userData.kaluze = q.kaluze.o; }
  /** asi 15-krát za sekundu: čo pribudlo, zmizlo alebo zmenilo vzdialenosť */
  update(cam, dt) {
    this.t += dt; const t0 = performance.now(), { land } = this, IM = new Set(), BM = new Set(), D = land.stromyD || 0, BUD = land.tienD; let i = 0; this.kolo = (this.kolo || 0) + 1;
    for (const c of land.ch.values()) {
      if ((i++ & 7) === (this.kolo & 7)) oznac(c.G); const z = this.Z.get(c), v = c.G.visible; if (z) z.k.vid = v; const d = Math.hypot(c.G.position.x + 100 - cam.x, c.G.position.z + 100 - cam.z);
      if (c.imp) { IM.add(c.imp); const chce = v && !(D && d > D + 60); this.strom(c, chce); c.imp.layers.mask = chce ? 1 : 0; }
      if (c.vod) { const q = this.wv.get(c); if (q) q.k.vid = v; else if (c.lod && c.mk && v && (land.fast || performance.now() - t0 < 1.2)) this.voda(c); }
      if (c.bld) { BM.add(c.bld); let q = this.D.get(c.bld); if (q && (!v || (q.dal ? d < BUD : d > BUD + REZ && performance.now() - t0 < 1.2))) { this.domVon(c.bld); q = null; } if (!q && v && (land.fast || performance.now() - t0 < 1.2)) this.D.set(c.bld, q = this.dom(c.bld, d > BUD + REZ / 2)); if (q && q.kaluze) q.kaluze.k.vid = d < 1100; }
    }
    this.zRadu(1.5);
    for (const c of this.wv.keys()) if (land.ch.get(c.cx + ',' + c.cz) !== c) this.vodaVon(c);
    for (const m of this.L.keys()) if (!IM.has(m)) this.von(m); for (const b of this.D.keys()) if (!BM.has(b)) this.domVon(b); for (const c of this.Z.keys()) if (land.ch.get(c.cx + ',' + c.cz) !== c) this.uberZem(c);
    if ((this.tU = (this.tU || 0) + dt) > 5) { this.tU = 0; for (const [k, l] of this.I) if (!l.K.size) { l.zahod(); this.I.delete(k); } for (const [k, h] of this.H) if (!h.K.size) { h.zahod(); this.H.delete(k); } for (const b of this.B.values()) b.uprac(); if (this.W.length > 1) this.W = this.W.filter((w) => { if (!w.z.prazdny) return true; w.zahod(); return false; }); }
  }
  reset() { for (const m of [...this.L.keys()]) this.von(m); for (const b of [...this.D.keys()]) this.domVon(b); for (const c of [...this.Z.keys()]) this.uberZem(c); for (const c of [...this.wv.keys()]) this.vodaVon(c); for (const w of this.W) w.zahod(); this.W = []; for (const l of this.I.values()) l.zahod(); for (const h of this.H.values()) h.zahod(); for (const b of this.B.values()) b.zahod(); for (const s of this.S) s.zahod(); this.I.clear(); this.H.clear(); this.B.clear(); this.S = []; }
}

/** trať v balíkoch: štrk, koľajnice, podvaly, stožiare, lampy a nástupištia zo všetkých štvorcov */
export class BalikTrate {
  constructor(world, scene) { this.w = world; this.scene = scene; this.B = new Map(); this.H = new Map(); this.G = new Map(); this.t = this.tU = 0; }
  vezmi(o, noc) {
    const C = o.isLineSegments, sv = !!(o.material && o.material.userData && o.material.userData.spaj); if (!(o.isMesh || C || (sv && o.isPoints)) || o.children.length || Array.isArray(o.material) || (o.material.transparent && !C && !sv) || o.material.isShaderMaterial || o.onBeforeRender !== THREE.Object3D.prototype.onBeforeRender) return null; const e0 = kluc(o); if (!e0) return null; const e = e0 + (o.castShadow ? 'T' : '') + (noc ? 'N' : ''), w = o.matrixWorld.elements;
    if (o.isInstancedMesh) { if (!o.count) return null; const S = 1600, X = Math.floor(w[12] / S) * S, Z = Math.floor(w[14] / S) * S, k = X + ',' + Z + e; let h = this.H.get(k); if (!h) this.H.set(k, h = new Hromada(this.scene, o, X, Z, S)); return h.pridaj(o); }
    const g = o.geometry, i = g.index ? 'i' : ''; let q = this.B.get(e + i); if (!q) { this.B.set(e + i, q = new Balik(this.scene, o.material, Object.keys(g.attributes).map((k) => [k, g.attributes[k].itemSize, g.attributes[k].array.constructor, g.attributes[k].normalized]), o.material === this.w.m.stat ? 250000 : sv ? 6000 : 60000, i ? (sv ? 9000 : 120000) : 0, o.receiveShadow, o.castShadow, o.isPoints ? 2 : C)); q.noc = noc; q.skryty = noc && !this.jeNoc; q.por = o.renderOrder; }
    if (!g.boundingSphere) g.computeBoundingSphere(); const u = {}; for (const k in g.attributes) u[k] = g.attributes[k].array; const K = q.pridaj(u, g.attributes.position.count, g.index && g.index.array, w[12], w[13], w[14], g.boundingSphere); if (K && !g.index) K.hl = g.userData.hl; return K;
  }
  von(k) { if (k.b) k.b.uber(k); else k.l.uber(k); }
  pridaj(g) {
    const L = g.userData.lamps || [], P = [g.userData.sleepers, g.userData.podvalyUz, g.userData.zuby, g.userData.wire, ...(g.userData.znacky || [])].filter(Boolean), q = { K: [], O: [], P: P.map((o) => ({ o, k: null })) }; for (const o of g.children.flatMap((c) => (c.userData.lampy ? c.children : c))) { if (P.includes(o)) continue; const noc = L.includes(o); if (!noc && !o.visible) continue; const k = this.vezmi(o, noc); if (!k) continue; q.K.push(k); q.O.push(o); o.visible = false; if (noc) o.vBaliku = true; } this.G.set(g, q);
  }
  /** podvaly a trolej sa kreslia len do určitej vzdialenosti */
  zblizka(p) { const { o } = p; if (o.blizko && !p.k) { p.k = this.vezmi(o, false); if (p.k) { o.vBaliku = true; o.visible = false; } } else if (!o.blizko && p.k) { this.von(p.k); p.k = null; o.vBaliku = false; } }
  uber(g, q) { g.nic = false; for (const k of q.K) this.von(k); for (const { o, k } of q.P) { if (k) this.von(k); o.vBaliku = false; o.visible = !!o.blizko; } for (const o of q.O) { o.vBaliku = false; o.visible = true; } this.G.delete(g); }
  update(cam, dt) {
    let i = 0; this.kolo = (this.kolo || 0) + 1; const T = new Set(), t0 = performance.now(), { w } = this, noc = w.night > 0.4; if (noc !== this.jeNoc) { this.jeNoc = noc; for (const b of this.B.values()) if (b.noc) { b.skryty = !noc; for (const q of b.L) q.mesh.visible = noc; } }
    for (const g of w.loaded.values()) { T.add(g); let q = this.G.get(g); if (!q) { if (this.G.size && performance.now() - t0 > 2) continue; this.pridaj(g); q = this.G.get(g); oznac(g); } else if ((i++ & 7) === (this.kolo & 7)) oznac(g); for (const p of q.P) this.zblizka(p); }
    for (const [g, q] of this.G) if (!T.has(g)) this.uber(g, q);
    if ((this.tU += dt) > 5) { this.tU = 0; for (const [k, h] of this.H) if (!h.K.size) { h.zahod(); this.H.delete(k); } for (const b of this.B.values()) b.uprac(); }
  }
  reset() { for (const [g, q] of [...this.G]) this.uber(g, q); for (const h of this.H.values()) h.zahod(); for (const b of this.B.values()) b.zahod(); this.H.clear(); this.B.clear(); }
}
