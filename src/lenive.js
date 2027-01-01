// Kreslenie, ktoré nikdy nečaká na grafickú kartu. Karta naraz pripravuje len niekoľko programov (otázka na hotový program by inak čakala
// za dlhým radom) a v jednej snímke sa prvýkrát použije najviac toľko nových, koľko dovolí prvych. Miesto v Three.js pridáva tools/zostav.mjs.
import { Sphere } from 'three';
const NARAZ = 6; // koľko programov smie karta pripravovať súčasne; pri väčšom rade by nestíhala ukazovať obraz
// Nové tvary a textúry sa na kartu posielajú po dávkach: celá stanica naraz (17 MB) zastavila obraz na štvrť sekundy.
const DAVKA = 3e6, MALE = 6e4, nahrate = new WeakSet();
const vaha = (o) => { const g = o.geometry; let n = g.index ? g.index.array.byteLength : 0; for (const k in g.attributes) n += (g.attributes[k].array || g.attributes[k].data.array).byteLength; for (const m of [].concat(o.material)) { const i = m && m.map && !nahrate.has(m.map) && m.map.image; if (i && i.width) n += i.width * i.height * 4; } return n; };
/** smie sa objekt nakresliť už v tejto snímke? */
export function smie(R, o) {
  if (nahrate.has(o.geometry)) return true; const n = vaha(o); if (R.davka <= 0 && n > MALE && !o.geometry.userData.hned) { R.caka++; return false; }
  R.davka -= n; nahrate.add(o.geometry); for (const m of [].concat(o.material)) if (m && m.map) nahrate.add(m.map); return true;
}
const gula = new Sphere(), vGule = (g) => { if (g.boundingSphere === null) g.computeBoundingSphere(); return g.boundingSphere; };
/** Hromada rovnakých vecí má kusy po celom okolí, takže jej spoločná guľa je v zábere skoro vždy. Tu sa hľadá aspoň jeden kus, ktorý v zábere naozaj je a má dosť bodov;
 *  keď niet žiadneho, celé kreslenie odpadne. Miesta kusov sa pamätajú, kým ich niekto neprepíše. V tieňoch (tien) sa veľkosť ráta od hráča, nie od slnka. */
const NAJ_KUSOV = 400, KUSY = new WeakMap(), OCI = { x: 0, y: 0, z: 0, k: 935 };
function maKus(fr, o, x, y, z, k, min) {
  const im = o.instanceMatrix, n = o.count, g = o.geometry; if (n > NAJ_KUSOV || o.morphTexture) return true; let q = KUSY.get(o); if (!q) KUSY.set(o, q = { v: -1, g: null, n: 0, p: 0, a: new Float32Array(4 * Math.min(NAJ_KUSOV, im.count)) });
  if (q.v !== im.version || q.g !== g) { q.v = im.version; q.g = g; q.n = 0; } const A = q.a;
  if (q.n < n) { const M = im.array, s = vGule(g), c = s.center; for (let i = q.n, j = i * 16; i < n; i++, j += 16) { const a = Math.max(M[j] ** 2 + M[j + 1] ** 2 + M[j + 2] ** 2, M[j + 4] ** 2 + M[j + 5] ** 2 + M[j + 6] ** 2, M[j + 8] ** 2 + M[j + 9] ** 2 + M[j + 10] ** 2); A[i * 4] = M[j] * c.x + M[j + 4] * c.y + M[j + 8] * c.z + M[j + 12]; A[i * 4 + 1] = M[j + 1] * c.x + M[j + 5] * c.y + M[j + 9] * c.z + M[j + 13]; A[i * 4 + 2] = M[j + 2] * c.x + M[j + 6] * c.y + M[j + 10] * c.z + M[j + 14]; A[i * 4 + 3] = a < 1e-8 ? -1 : s.radius * Math.sqrt(a); } q.n = n; }
  const e = o.matrixWorld.elements, m = o.matrixWorld.getMaxScaleOnAxis(), P = fr.planes; if (q.p >= n) q.p = 0;
  kus: for (let i = 0, j = q.p; i < n; i++, j = j + 1 === n ? 0 : j + 1) { // od kusa, ktorý bolo vidno naposledy: väčšinou stačí jediná skúška
    const r0 = A[j * 4 + 3]; if (r0 < 0) continue; const u = A[j * 4], v = A[j * 4 + 1], w = A[j * 4 + 2], X = e[0] * u + e[4] * v + e[8] * w + e[12], Y = e[1] * u + e[5] * v + e[9] * w + e[13], Z = e[2] * u + e[6] * v + e[10] * w + e[14], r = r0 * m, R = r * 1.1 + 0.3; // rezerva na kývanie v shaderi
    for (let l = 0; l < 6; l++) { const N = P[l].normal; if (N.x * X + N.y * Y + N.z * Z + P[l].constant < -R) continue kus; }
    const d = Math.hypot(X - x, Y - y, Z - z) - r; if (d < 20 || r * k > min * d) { q.p = j; return true; }
  }
  return false;
}
/** odkiaľ sa pozerá hráč (nastavujú tiene): drobné veci v diaľke tieň nevrhajú, mal by menej než pár bodov obrazu */
export function oci(cam) { const p = cam.position; OCI.x = p.x; OCI.y = p.y; OCI.z = p.z; OCI.k = cam.projectionMatrix.elements[5] * 540; }
export function vrhaTien(fr, o) {
  if (o.isInstancedMesh) { if (!o.count || (o.frustumCulled && !fr.intersectsObject(o))) return false; return maKus(fr, o, OCI.x, OCI.y, OCI.z, OCI.k, 2.5); }
  if (!o.frustumCulled) return true; if (!fr.intersectsObject(o)) return false; if (o.kusy || o.isBatchedMesh) return true;
  gula.copy(o.boundingSphere || o.geometry.boundingSphere).applyMatrix4(o.matrixWorld); const c = gula.center, d = Math.hypot(c.x - OCI.x, c.y - OCI.y, c.z - OCI.z) - gula.radius; return d < 20 || gula.radius * OCI.k > 2.5 * d;
}
/** pomocný obraz, do ktorého sa práve kreslí (zrkadlo, odraz vo vode); obraz dokončovaný v src/obraz.js sa ráta ako plátno */
const ciel = (R) => { const t = R.getRenderTarget(); return t && !t.hlavny ? t : null; };
const hromada = (R, fr, o, cam, e) => { const t = ciel(R); return maKus(fr, o, e[12], e[13], e[14], cam.projectionMatrix.elements[5] * (t ? t.height : R.domElement.height) * 0.5, R.dosah ? 5 : t ? 2.5 : 0.8); };
/** je objekt v zábere a dosť veľký, aby ho bolo vidno? Veci pod pár bodov obrazu sa nekreslia: každé kreslenie stojí procesor rovnako, nech je akokoľvek malé */
export function vidno(R, fr, o, cam) {
  if (o.kusy) return o.kusy.vyber(fr, cam, R); // balík krajiny: každý štvorec sa skúša zvlášť
  if (o.isInstancedMesh && !o.count) return false; // prázdna hromada stojí procesor rovnako ako plná
  const g = o.geometry, el = cam.matrixWorld.elements, hr = o.isInstancedMesh; if (hr && !o.frustumCulled) return hromada(R, fr, o, cam, el); let s = o.boundingSphere; if (s === undefined) { if (g.boundingSphere === null) g.computeBoundingSphere(); s = g.boundingSphere; } else if (s === null) { o.computeBoundingSphere(); s = o.boundingSphere; }
  gula.copy(s).applyMatrix4(o.matrixWorld); if (!fr.intersectsSphere(gula)) return false; const t = ciel(R), e = cam.matrixWorld.elements, c = gula.center, d = Math.hypot(c.x - e[12], c.y - e[13], c.z - e[14]) - gula.radius; if (d < 20) return !hr || hromada(R, fr, o, cam, el);
  const px = gula.radius / d * cam.projectionMatrix.elements[5] * (t ? t.height : R.domElement.height) * 0.5, m = o.material; if (R.dosah && t && o.isInstancedMesh && o.geometry.boundingSphere && o.geometry.boundingSphere.radius < 4 && o.geometry.boundingSphere.radius / R.dosahV * cam.projectionMatrix.elements[5] * t.height * 0.5 < 6) return false; /* v odraze vo vode (t = obraz odrazu, jednoduchý pohľad na stanicu má dosah tiež, ale kreslí rovno na plátno): rad malých vecí (autá, zvieratá), každá by mala menej než pár bodov */ const min = R.dosah ? 5 : t ? 2.5 : m.transparent && m.map && gula.radius < 1.5 ? 4 : 1.1; if (t) return px > min && (!hr || hromada(R, fr, o, cam, el)); return o.bolVidno = px > (o.bolVidno ? min * 0.75 : min) && (!hr || hromada(R, fr, o, cam, el)); // čo už vidno, zmizne až keď je o štvrtinu menšie, inak by na hranici preblikávalo
  // nápisy na vozňoch sú čitateľné až zblízka
}
/** vykoná f a vráti počet vecí, ktoré sa ešte nenakreslili */
export function lenivo(R, f, prvych = 4, naraz = NARAZ) {
  if (typeof MYTN_LENIVE !== 'undefined' && !MYTN_LENIVE) { f(); return 0; } // Map editor a správa modelov majú pôvodné Three.js bez úprav z tools/zostav.mjs: zahrej() by tam prepísalo miesta obrázkov už použitým programom a stromy a koľajnice by sčerneli
  const st = [R.lenive, R.caka]; R.lenive = true; R.caka = 0; R.prvych = prvych; R.naraz = naraz; R.davka = prvych > 4 ? Infinity : DAVKA; R.smie = smie; R.vidno = vidno; R.vrhaTien = vrhaTien; R.hotovy = hotovy; zahrej(R, prvych > 4 ? 6 : 2); R.nehotove = nehotove(R); try { f(); } finally { const n = R.caka; [R.lenive, R.caka] = st; R.poslCaka = n; } return R.poslCaka;
}
/** Ovládač karty dokončí program až pri jeho prvom kreslení, čo zastavilo obraz aj na sekundu. Hotový program sa preto najprv použije nanečisto
 *  (mimo obrazu, najradšej pod obrazovkou načítania) a skutočné veci sa ním kreslia, až keď karta ohlási, že skúšku dokončila. */
const VZOR = { 35678: 11, 35680: 12, 35682: 13, 36289: 14, 35679: 15, 36298: 11, 36306: 11, 36293: 12, 36292: 14 }, SKUS = new WeakMap(), JEDN = new Int32Array(16);
export function zahrej(R, najviac = 1) {
  const gl = R.getContext(); let n = 0, z = SKUS.get(R); if (gl.isContextLost()) return;
  for (const p of R.info.programs) {
    if (p.uzPouzity || p.teply === 2) continue;
    if (p.teply === 1) { const s = gl.getSyncParameter(p.plot, gl.SYNC_STATUS) === gl.SIGNALED; if (s || performance.now() - p.tepT > 8000) { gl.deleteSync(p.plot); p.plot = null; p.teply = 2; } continue; }
    if (n >= najviac || !p.isReady()) continue; const P = p.program;
    if (!n++) { if (!z) { z = { f: gl.createFramebuffer(), t: gl.createTexture(), d: gl.createRenderbuffer(), v: gl.createVertexArray() }; SKUS.set(R, z); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, z.t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, 4, 4); gl.bindRenderbuffer(gl.RENDERBUFFER, z.d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, 4, 4); gl.bindFramebuffer(gl.FRAMEBUFFER, z.f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, z.t, 0); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z.d); }
      R.resetState(); gl.bindFramebuffer(gl.FRAMEBUFFER, z.f); gl.viewport(0, 0, 4, 4); gl.bindVertexArray(z.v); gl.enable(gl.DEPTH_TEST); for (let i = 11; i < 16; i++) { gl.activeTexture(gl.TEXTURE0 + i); for (const t of [gl.TEXTURE_2D, gl.TEXTURE_CUBE_MAP, gl.TEXTURE_2D_ARRAY, gl.TEXTURE_3D]) gl.bindTexture(t, null); } }
    if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { p.teply = 2; continue; } gl.useProgram(P);
    for (let i = 0, k = gl.getProgramParameter(P, gl.ACTIVE_UNIFORMS); i < k; i++) { const u = gl.getActiveUniform(P, i), j = u && VZOR[u.type]; if (j) gl.uniform1iv(gl.getUniformLocation(P, u.name), JEDN.fill(j).subarray(0, u.size)); } // každý druh textúry má vlastné miesto
    gl.drawArrays(gl.TRIANGLES, 0, 3); p.plot = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); p.tepT = performance.now(); p.teply = 1;
  }
  if (n) { gl.bindVertexArray(null); R.resetState(); R.setRenderTarget(null); gl.flush(); }
}
/** program je pripravený a vyskúšaný */
export const hotovy = (p) => p.uzPouzity === true || p.teply === 2;
export const nehotove = (R) => R.info.programs.reduce((a, p) => a + (hotovy(p) ? 0 : 1), 0);
