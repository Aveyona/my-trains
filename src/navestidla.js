// Funkčné návestidlá na ceste hráča: Stoj, keď je v úseku za návestidlom vlak, havária alebo protiidúci vlak, alebo keď výpravca nepovolil odchod.
import * as THREE from 'three';
import { Semafory } from './svetla.js';
const FARBY = { stoj: [0xff2a1a, 2, 'Stoj'], vystraha: [0xffb21e, 0, 'Výstraha'], volno: [0x3dff7a, 1, 'Voľno'] };

export class Navestidla {
  constructor(scene, net, world) {
    Object.assign(this, { scene, net, world, L: [], pool: [], tN: 0, najblizsie: null, minule: null }); const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); this.tex = new THREE.CanvasTexture(c); this.kryt = new THREE.BoxGeometry(0.18, 0.18, 0.03); this.svet = new THREE.BoxGeometry(0.17, 0.17, 0.04); this.sem = new Semafory(scene); this.cierna = new THREE.MeshBasicMaterial({ color: 0x0c0e0f });
  }
  reset() { for (const p of this.pool) p.G.visible = false; this.L = []; this.najblizsie = this.minule = null; }
  /** cesta = I.path, O = obsadené koľaje, stojim = odchod nepovolený */
  update(t, cesta, O, zakaz, noc, cam) {
    if (t - this.tN > 200) {
      this.tN = t; const L = []; for (const p of cesta || []) { if (p.d0 > 4200) break; const E = this.net.edges[p.e], l = (this.world.navest.get(p.e) || []).filter((n) => n.dir === p.sign && !n.dwarf && (n.kind === 'm' || n.kind === 'd') && (n.s - p.from) * p.sign > 0).sort((a, b) => (a.s - b.s) * p.sign); for (const n of l) L.push({ n, d: p.d0 + (n.s - p.from) * p.sign }); void E; }
      const M = L.filter((q) => q.n.kind === 'm'), dal = (a, b) => { // obsadenosť úseku a..b metrov pred vlakom
        for (const p of cesta) { if (p.d0 > b) break; if (p.d0 + p.len < a) continue; for (const o of O) { if (o.id === 'ja') continue; const r = o.M.get(p.e); if (!r) continue; const x = (r[p.sign > 0 ? 0 : 1] - p.from) * p.sign + p.d0, y = (r[p.sign > 0 ? 1 : 0] - p.from) * p.sign + p.d0; if (y > a && x < b) return o.id && String(o.id).startsWith('ide') ? o.cislo : true; if (r[2] * (o.sm || 1) === -p.sign && Math.abs(o.v) > 0.5 && x > a && x < b + 2500) return true; } } return false; };
      M.forEach((q, i) => { const z = (i === 0 && zakaz) || dal(q.d, i + 1 < M.length ? M[i + 1].d : q.d + 1500); q.stav = z ? 'stoj' : 'volno'; q.pre = typeof z === 'string' ? z : ''; }); for (let i = M.length - 2; i >= 0; i--) if (M[i].stav === 'volno' && M[i + 1].stav === 'stoj') M[i].stav = 'vystraha'; L.forEach((q, i) => { if (q.n.kind === 'd') { const m = L.slice(i + 1).find((z) => z.n.kind === 'm'); q.stav = m && m.stav === 'stoj' ? 'vystraha' : 'volno'; } });
      const a = this.najblizsie, b = M[0] || null; if (a && (!b || b.n !== a.n) && a.d < 45) this.minule = { n: a.n, stav: a.stav, t, od: a.od }; // čelo práve prešlo návestidlom
      if (b) b.od = a && a.n === b.n && a.stav === b.stav ? a.od : t; this.najblizsie = b; this.L = L.slice(0, 7);
    }
    this.L.forEach((q, i) => { let p = this.pool[i]; if (!p) { const G = new THREE.Group(), k = new THREE.Mesh(this.kryt, this.cierna), m = new THREE.Mesh(this.svet, new THREE.MeshBasicMaterial({ fog: false })), h = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); G.add(k, m, h); this.scene.add(G); p = this.pool[i] = { G, k, m, h }; }
      const n = q.n, F = FARBY[q.stav], pr = n.kind === 'd', H = 0.28 * (pr ? 2 : 4) + 0.2, y = (j) => n.y + 4.3 + H - 0.24 - j * 0.28, j = pr ? (F[1] === 1 ? 1 : 0) : F[1], fx = n.fx, fz = n.fz; p.G.visible = true; p.G.rotation.y = 0; const X = n.x - fz * (n.o || 2.36), Z = n.z + fx * (n.o || 2.36), a = Math.atan2(-fx, -fz); p.k.position.set(X - fx * 0.125, y(1), Z - fz * 0.125); p.k.rotation.y = a; p.k.visible = j !== 1; p.m.position.set(X - fx * 0.14, y(j), Z - fz * 0.14); p.m.rotation.y = a; p.m.material.color.setHex(F[0]); p.h.position.set(X - fx * 0.25, y(j), Z - fz * 0.25); p.h.material.color.setHex(F[0]); p.h.material.opacity = 0.6 + noc * 0.4; { const d = cam ? Math.hypot(cam.x - X, cam.z - Z) : 0; p.h.scale.setScalar((1.1 + noc * 1.3) * (1 + d * 0.006)); p.h.visible = !cam || (cam.x - X) * fx + (cam.z - Z) * fz < 0; } });
    // žiara ostatných návestidiel v okolí; tie na ceste vlaku majú svoju farbu
    if (cam && (this.tS = (this.tS || 0) + 1) % 6 === 1) { const S = [], moje = new Map(this.L.map((q) => [q.n, FARBY[q.stav][0]])); for (const l of this.world.navest.values()) for (const n of l) { const d = Math.abs(n.x - cam.x) + Math.abs(n.z - cam.z); if (d > 3000) continue; const pr = n.kind === 'd', nz = n.dwarf || n.kind === 's', H = 0.28 * (pr ? 2 : 4) + 0.2, y = nz ? (n.dwarf ? 0.22 : 3.32) : 4.3 + H - 0.24 - 0.28; if (moje.has(n)) continue; S.push([n.x - n.fz * (n.o || 2.36) - n.fx * 0.2, n.y + y, n.z + n.fx * (n.o || 2.36) - n.fz * 0.2, n.fx, n.fz, nz ? 0x2f6cff : 0x3dff7a, d]); } S.sort((a, b) => a[6] - b[6]); this.S = S; }
    if (cam) this.sem.kresli(this.S || [], cam, noc);
    for (let i = this.L.length; i < this.pool.length; i++) this.pool[i].G.visible = false;
  }
  text() { const q = this.najblizsie; return q ? [FARBY[q.stav][2], q.d, q.stav] : null; }
}
