// Kontrola vnútra všetkých osobných vozňov bez prehliadača: dá sa prejsť z jedného konca na druhý, sú dostupné dvere a sedadlá,
// sedí každý na niečom, nesedia dvaja na jednom mieste, nevedie chodba cez stenu, majú postele dosť miesta.
// node tools/skusky/vozne-vnutro.mjs [typ typ …]   (bez typov = všetky vozne; „jednotky“ = motorové vozne a jednotky; DETAIL=1 vypíše každé miesto)
import { build } from 'esbuild';
import { mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
const nic = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 1 : k === 'length' ? 0 : k === Symbol.iterator ? function* () {} : nic), apply: () => nic, set: () => true, construct: () => nic });
globalThis.document = { createElement: () => nic, createElementNS: () => nic, fonts: null }; globalThis.window ??= globalThis; globalThis.matchMedia ??= () => ({ matches: false });
const f = join(mkdtempSync(join(tmpdir(), 'vnutro-')), 'm.mjs');
await build({ stdin: { contents: "export { VAGONY } from './src/modely/vagony/index.js'; export { Vlak } from './src/vlak.js'; export * as THREE from 'three'; export { RUSNE } from './src/modely/rusne/index.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' });
const { VAGONY, Vlak, THREE, RUSNE } = await import(pathToFileURL(f));
const chce = process.argv.slice(2), typy = chce.length ? chce : Object.keys(VAGONY).filter((k) => !VAGONY[k].nakl), F = 1.25, K = 0.05, det = process.env.DETAIL, f2 = (n) => n.toFixed(2);

/** lúče do siete: trojuholníky v zásuvkách podľa z */
function luce(geos) {
  const T = [], Z = new Map(), v = new THREE.Vector3(); for (const [g, m] of geos) { const p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count; for (let i = 0; i < n; i += 3) { const t = [0, 1, 2].map((j) => { v.fromBufferAttribute(p, ix ? ix.getX(i + j) : i + j); if (m) v.applyMatrix4(m); return v.clone(); }), k = T.push(t) - 1; for (let z = Math.floor(Math.min(t[0].z, t[1].z, t[2].z) * 4); z <= Math.floor(Math.max(t[0].z, t[1].z, t[2].z) * 4); z++) (Z.get(z) || Z.set(z, []).get(z)).push(k); } }
  const ray = new THREE.Ray(), q = new THREE.Vector3(); return (o, d, max) => { ray.origin.set(...o); ray.direction.set(...d).normalize(); let m = Infinity; const a = o[2], b = o[2] + ray.direction.z * max, vid = new Set(); for (let z = Math.floor(Math.min(a, b) * 4); z <= Math.floor(Math.max(a, b) * 4); z++) for (const k of Z.get(z) || []) { if (vid.has(k)) continue; vid.add(k); if (ray.intersectTriangle(T[k][0], T[k][1], T[k][2], false, q)) { const l = q.distanceTo(ray.origin); if (l < max && l < m) m = l; } } return m; };
}
let zle = 0;
if (chce[0] === 'jednotky') { // sediaci v motorových vozňoch: má každý cestu do uličky a dá sa prejsť celým dielom?
  for (const m of RUSNE.filter((q) => q.spec.osob && (!chce[1] || chce.includes(q.id)))) { const C = m.interier(), n = m.spec.diely || 1, B = C.vyska ? C.eyeStand - 1.6 : C.F, o = [];
    for (let sek = 0; sek < (C.dvojity ? Math.max(2, n) : 1); sek++) { if (C.dvojity) C.nastavSek(sek); C.scene.updateMatrixWorld(true); const vys = 'vys' in C, S = new Map(), Q = [], krok = (x, z, h) => { const p = C.vys; if (vys) C.vys = h; const ok = C.can(x, z) && C.vSalone(z), r = ok ? B + (C.vyska ? C.vyska(z, x) : 0) : null; if (vys) C.vys = p; return r; };
      const daj = (i, j, h) => { const k = i + ',' + j + ',' + Math.round(h * 4); if (S.has(k)) return; S.set(k, [i * K, j * K, h]); Q.push([i, j, h]); }; for (let j = -260; j <= 260; j += 5) for (const h of new Set([C.F, C.vys ?? C.F])) { const r = krok(0, j * K, h); if (r !== null) daj(0, j, r); }
      while (Q.length) { const [i, j, h] = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const r = Math.abs(i + a) > 30 ? null : krok((i + a) * K, (j + b) * K, h); if (r !== null) daj(i + a, j + b, r); } } const P = [...S.values()], zz = P.map((q) => q[1]).sort((a, b) => a - b); let G = null; C.scene.traverse((q) => { if (q.isMesh && q.geometry.userData.ludia && Math.abs(new THREE.Vector3().setFromMatrixPosition(q.matrixWorld).z) < 0.5) G = q; });
      if (!P.length) { o.push(`diel ${sek}: nenašla sa podlaha`); continue; } const d = zz.findIndex((z, i) => i && z - zz[i - 1] > 0.12); if (d > 0) o.push(`diel ${sek}: chodba je prerušená pri z ${f2(zz[d - 1])}`); if (!G) { o.push(`diel ${sek}: nikto v ňom nesedí`); continue; }
      const v = new THREE.Vector3(), L = G.geometry.userData.ludia.sedia, zl = L.filter((s) => { v.set(s.x, s.y ?? C.F, s.z).applyMatrix4(G.matrixWorld); return !P.some((q) => Math.hypot(q[0] - v.x, q[1] - v.z) + Math.max(0, Math.abs(q[2] - v.y) - 0.35) * 4 < 1.4); }); if (zl.length) o.push(`diel ${sek}: ${zl.length} z ${L.length} sediacich nemá cestu do uličky`); }
    zle += o.length ? 1 : 0; console.log(`${o.length ? '✗' : '✓'} ${m.id} ${m.nazov}${o.length ? '\n    ' + o.join('\n    ') : ''}`); }
  process.exit(zle ? 1 : 0);
}
for (const id of typy) {
  const V = new Vlak(new THREE.Scene(), null), CH = []; V.set([id, id, id], { len: 16, bogie: 4, mass: 80000, bv: 60 }); V.vstup(2); const v = V.voz[1], m = v.t.m, pod = m.podlaha, L2 = v.z.len / 2; for (const d of v.dv) d.o = 1;
  // --- kam sa dá dôjsť od predného prechodu; poschodový vozeň aj s výškou
  const S = new Map(), Q = [], kl = (i, j, h) => i + ',' + j + ',' + Math.round(h * 4), daj = (i, j, h) => { const k = kl(i, j, h); if (S.has(k)) return; S.set(k, [i * K, j * K, h]); Q.push([i, j, h]); }, ok = (x, z, h) => { if (Math.abs(x) > 1.4) return null; if (!pod) { V.vys = null; return V.can(x, z) ? F : null; } V.vys = h; if (!V.can(x, z)) return null; return pod(x, z, h); }, F1 = m.F ?? F;
  for (const h of pod ? [0.6, 1.1, 1.3, 2.4] : [F]) { const n = ok(0, -Math.round((L2 - 0.4) / K) * K, h); if (n !== null) { daj(0, -Math.round((L2 - 0.4) / K), n); break; } } if (!S.size && (m.bezMecha || m.bezPrechodu)) for (const d of V.dvereZ(2)) { const n = ok(0, Math.round(d / K) * K, m.F ?? F); if (n !== null) { daj(0, Math.round(d / K), n); break; } }
  if (!S.size) CH.push('pri prednom prechode nie je podlaha'); while (Q.length) { const [i, j, h] = Q.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const n = ok((i + a) * K, (j + b) * K, h); if (n !== null) daj(i + a, j + b, n); } } const B = [...S.values()], zz = B.map((q) => q[1]);
  if (B.length && Math.max(...zz) < L2 - 0.45 && !m.bezMecha && (!m.bezPrechodu || m.mostik) && !m.riadiaci) CH.push(`cez vozeň sa neprejde, posledné miesto z ${f2(Math.max(...zz))}`);
  for (const d of V.dvereZ(2)) { const X = B.filter((q) => Math.abs(q[1] - d) < 0.1).map((q) => q[0]); if (!X.length) CH.push(`k dverám z ${f2(d)} sa nedá dôjsť`); else if (Math.max(...X) < 0.7 || Math.min(...X) > -0.7) { if (m.dvere ? true : Math.max(...X.map(Math.abs)) < 0.7) CH.push(`dvere z ${f2(d)}: x len ${f2(Math.min(...X))} až ${f2(Math.max(...X))}`); } }
  // --- sedadlá
  const vn = luce([[v.t.vn]]), P = []; let bez = 0, vzd = 0; const zoz = { nedost: [], vzduch: [], nohy: [], spolu: [], mimo: [] };
  for (const s of v.seats) { const y = s.y ?? F, D = Math.min(9, ...B.filter((q) => Math.abs(q[2] - y) < 0.45).map((q) => Math.hypot(q[0] - s.x, q[1] - s.z))), kde = `[${f2(s.x)}, ${f2(y)}, ${f2(s.z)}]`; if (D > 1.2) zoz.nedost.push(kde + ' ' + f2(D)); const dol = y + 0.95 - vn([s.x, y + 0.95, s.z + 0.05 * Math.cos(s.ry)], [0, -1, 0], 2) - y; if (Math.abs(dol - 0.47) > 0.1) zoz.vzduch.push(kde + ' sedák ' + f2(dol)); const sx = -Math.sin(s.ry), sz = -Math.cos(s.ry), n = vn([s.x, y + 0.6, s.z], [sx, 0, sz], 0.42); if (n < 0.42) zoz.nohy.push(kde + ' ' + f2(n)); if (Math.abs(s.x) > (m.sirka ? m.sirka - 0.07 : 1.34) - 0.18) zoz.mimo.push(kde); if (P.some((q) => Math.abs((q.y ?? F) - y) < 0.5 && Math.hypot(q.x - s.x, q.z - s.z) < 0.4)) zoz.spolu.push(kde); P.push(s); }
  const pis = { nedost: 'sedadiel, ku ktorým sa nedá dôjsť', vzduch: 'miest, kde sedák nie je pod človekom', nohy: 'miest s kolenami v stene alebo v stole', spolu: 'miest, kde sedia dvaja v sebe', mimo: 'miest s ramenom v stene' }; for (const k in zoz) if (zoz[k].length) CH.push(`${zoz[k].length} ${pis[k]}: ${zoz[k].slice(0, det ? 99 : 3).join(' ')}`);
  // --- steny, cez ktoré sa dá prejsť: medzi susednými miestami vo výške pása a hlavy
  const st = []; for (const [x, z, h] of B) for (const [dx, dz] of [[K, 0], [0, K]]) for (const dy of [0.95, 1.5]) { const n = ok(x + dx, z + dz, h); if (n === null) continue; if (vn([x, h + dy, z], [dx, 0, dz], K + 1e-4) < K) { st.push(`[${f2(x)}, ${f2(z)}] v ${dy}`); break; } } if (st.length > 10 /* pár krokov = držadlo */) CH.push(`${st.length} krokov cez stenu: ${st.filter((_, i) => i % Math.ceil(st.length / (det ? 40 : 4)) === 0).join(' ')}`);
  // --- postele
  const LZ = v.t.lezia; let nl = 0; for (const [x, y, z] of LZ) { if (!B.some((q) => Math.abs(q[1] - z) < 0.95 && Math.abs(q[0] - x) < 1.4)) nl++; } if (nl) CH.push(`${nl} postelí nie je na dosah`);
  zle += CH.length ? 1 : 0; console.log(`${CH.length ? '✗' : '✓'} ${id.padEnd(4)} ${m.nazov}: ${v.seats.length} miest, ${LZ.length} postelí, ľudí ${v.n}${CH.length ? '\n    ' + CH.join('\n    ') : ''}`);
}
console.log(zle ? `S nálezom: ${zle} z ${typy.length}` : `V poriadku všetkých ${typy.length}`); process.exit(zle ? 1 : 0);
