// Funkčné návestidlá na ceste hráča: Stoj, keď je v úseku za návestidlom vlak, havária alebo protiidúci vlak, alebo keď výpravca nepovolil odchod.
import * as THREE from 'three';
import { Semafory } from './svetla.js';
import { tvarNav, vyskaSvetla, svetloStavu, SVETLA } from './navest-tvar.js';
const FARBY = { stoj: [0xff2a1a, 2, 'Stoj'], vystraha: [0xffb21e, 0, 'Výstraha'], volno: [0x3dff7a, 1, 'Voľno'] };

/** Stoj má prednosť pred Výstrahou a tá pred Voľno */
const SILA = { volno: 1, vystraha: 2, stoj: 3 }, kde = (n) => [n.x - n.fz * (n.o || 2.36), n.z + n.fx * (n.o || 2.36)];

export class Navestidla {
  constructor(scene, net, world) {
    Object.assign(this, { scene, net, world, L: [], pool: [], tN: 0, najblizsie: null, minule: null }); const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(0.25, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); this.tex = new THREE.CanvasTexture(c); this.kryt = new THREE.BoxGeometry(0.18, 0.18, 0.03); this.svet = new THREE.BoxGeometry(0.17, 0.17, 0.04); this.sem = new Semafory(scene); this.cierna = new THREE.MeshBasicMaterial({ color: 0x0c0e0f });
  }
  reset() { for (const p of this.pool) p.G.visible = false; this.L = []; this.X = []; this.S = []; this.najblizsie = this.minule = null; }
  /** cesta = I.path, O = obsadené koľaje, stojim = odchod nepovolený */
  update(t, cesta, O, zakaz, noc, cam) {
    if (t - this.tN > 200) {
      this.tN = t; this.cestaH = cesta; const L = []; for (const p of cesta || []) { if (p.d0 > 4200) break; const E = this.net.edges[p.e], l = (this.world.navest.get(p.e) || []).filter((n) => n.dir === p.sign && !n.dwarf && (n.kind === 'm' || n.kind === 'd') && (n.s - p.from) * p.sign > 0).sort((a, b) => (a.s - b.s) * p.sign); for (const n of l) { const d = p.d0 + (n.s - p.from) * p.sign, z = L[L.length - 1]; if (z && d - z.d < 4 && z.n.kind === n.kind && z.n.ref === n.ref) continue; /* to isté návestidlo zapísané na oboch koľajach spoja */ L.push({ n, d }); } void E; }
      const M = L.filter((q) => q.n.kind === 'm'), dal = (a, b) => { // obsadenosť úseku a..b metrov pred vlakom
        for (const p of cesta) { if (p.d0 > b) break; if (p.d0 + p.len < a) continue; for (const o of O) { if (o.id === 'ja') continue; const r = o.M.get(p.e); if (!r) continue; const x = (r[p.sign > 0 ? 0 : 1] - p.from) * p.sign + p.d0, y = (r[p.sign > 0 ? 1 : 0] - p.from) * p.sign + p.d0; if (y > a && x < b) return o.id && String(o.id).startsWith('ide') ? o.cislo : true; if (r[2] * (o.sm || 1) === -p.sign && Math.abs(o.v) > 0.5 && x > a && x < b + 2500) return true; } } return false; };
      M.forEach((q, i) => { const z = (i === 0 && zakaz) || dal(q.d, i + 1 < M.length ? M[i + 1].d : q.d + 1500); q.stav = z ? 'stoj' : 'volno'; q.pre = typeof z === 'string' ? z : ''; }); for (let i = M.length - 2; i >= 0; i--) if (M[i].stav === 'volno' && M[i + 1].stav === 'stoj') M[i].stav = 'vystraha'; L.forEach((q, i) => { if (q.n.kind === 'd') { const m = L.slice(i + 1).find((z) => z.n.kind === 'm'); q.stav = m && m.stav === 'stoj' ? 'vystraha' : 'volno'; } });
      const a = this.najblizsie, b = M[0] || null; if (a && (!b || b.n !== a.n) && a.d < 45) this.minule = { n: a.n, stav: a.stav, t, od: a.od }; // čelo práve prešlo návestidlom
      if (b) b.od = a && a.n === b.n && a.stav === b.stav ? a.od : t; this.najblizsie = b; this.L = L.slice(0, 7); if (cam) this.ostatne(O, cam);
    }
    const K = this.L.concat(this.X || []); K.forEach((q, i) => { let p = this.pool[i]; if (!p) { const G = new THREE.Group(), k = new THREE.Mesh(this.kryt, this.cierna), m = new THREE.Mesh(this.svet, new THREE.MeshBasicMaterial({ fog: false })), h = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.tex, transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending })); G.add(k, m, h); this.scene.add(G); p = this.pool[i] = { G, k, m, h }; }
      const n = q.n, T = tvarNav(n), j = svetloStavu(T, q.stav), F = SVETLA[T.sv[j]], fx = n.fx, fz = n.fz, v = n.par ? 0.13 : 0, [X, Z] = kde(n), a = Math.atan2(-fx, -fz); p.G.visible = true; p.k.position.set(X - fx * (0.125 + v), n.y + vyskaSvetla(T, T.zakl), Z - fz * (0.125 + v)); p.k.rotation.y = a; p.k.visible = j !== T.zakl; const y = n.y + vyskaSvetla(T, j); p.m.position.set(X - fx * (0.14 + v), y, Z - fz * (0.14 + v)); p.m.rotation.y = a; p.m.material.color.setHex(F); p.h.position.set(X - fx * (0.25 + v), y, Z - fz * (0.25 + v)); p.h.material.color.setHex(F); p.h.material.opacity = 0.6 + noc * 0.4; { const d = cam ? Math.hypot(cam.x - X, cam.z - Z) : 0; p.h.scale.setScalar((1.1 + noc * 1.3) * (1 + d * 0.006)); p.h.visible = !cam || (cam.x - X) * fx + (cam.z - Z) * fz < 0; } });
    // žiara ostatných návestidiel v okolí; tie na ceste vlaku majú svoju farbu
    if (cam && (this.tS = (this.tS || 0) + 1) % 6 === 1) { const S = [], moje = new Set(K.map((q) => q.n)); for (const l of this.world.navest.values()) for (const n of l) { if (n.kopia) continue; const d = Math.abs(n.x - cam.x) + Math.abs(n.z - cam.z); if (d > 3000 || moje.has(n)) continue; const T = tvarNav(n), [X, Z] = kde(n); S.push([X - n.fx * 0.2, n.y + vyskaSvetla(T, T.zakl), Z - n.fz * 0.2, n.fx, n.fz, SVETLA[T.sv[T.zakl]], d]); } S.sort((a, b) => a[6] - b[6]); this.S = S; }
    if (cam) this.sem.kresli(this.S || [], cam, noc);
    for (let i = K.length; i < this.pool.length; i++) this.pool[i].G.visible = false;
  }
  /** stav návestidiel mimo cesty hráča, len pre oko: pred idúcim vlakom Voľno, za vlakom v autobloku Stoj a Výstraha, nízke na ceste hráča nesvietia Stoj */
  ostatne(O, cam) {
    const { net, world } = this, M = new Map(), moje = new Set(this.L.map((q) => q.n)), je = (n) => (n.kopia ? world.navPri(...kde(n), 0.7).find((k) => k.kind === n.kind && k.ref === n.ref && k.fx * n.fx + k.fz * n.fz > 0) || n : n), daj = (n, stav) => { n = je(n); if (moje.has(n) || Math.abs(n.x - cam.x) + Math.abs(n.z - cam.z) > 1400) return; const z = M.get(n); if (!z || SILA[stav] > SILA[z]) M.set(n, stav); };
    const cesta = (H, C) => { const o = []; let d = 0; const k = C ? C.findIndex((q) => q[0] === H.e) : -1; const P = C ? [[H.e, H.d, H.s], ...C.slice(k + 1)] : net.ahead(H, 1, 1600).map((p) => [p.e, p.sign, p.from]); for (const [e, z, od] of P) { const F = net.edges[e]; if (!F || d > 1600) break; const s0 = od === undefined ? (z > 0 ? 0 : F.len) : od; for (const n of world.navest.get(e) || []) if (n.dir === z && n.kind !== 's' && (n.s - s0) * z > 0) o.push({ n, d: d + (n.s - s0) * z }); d += z > 0 ? F.len - s0 : s0; } return o.filter((q) => q.d < 1600).sort((a, b) => a.d - b.d); };
    for (const p of this.cestaH || []) { if (p.d0 > 1400) break; for (const n of world.navest.get(p.e) || []) if (n.dir === p.sign && n.dwarf && n.kind === 'm' && (n.s - p.from) * p.sign > 0) { const b = this.L.find((q) => q.n.kind === 'm' && q.d >= p.d0 + (n.s - p.from) * p.sign); daj(n, b && b.stav === 'stoj' ? 'vystraha' : 'volno'); } }
    for (const o of O) { if (!o.M || !o.M.size || o.vrak || /^(ide|odst|z|v)/.test(String(o.id))) continue; const P = [...o.M], sm = o.sm || 1, kon = ([e, r], predny) => ({ e, s: predny === r[2] > 0 ? r[1] : r[0], d: r[2] * sm }), A = kon(P[P.length - 1], true), B = kon(P[0], false), [H, C] = sm > 0 ? [A, B] : [B, A]; // čelo a koniec vlaku v smere jazdy
      const E = net.edges[H.e]; if (!E || !net.edges[C.e]) continue; const q0 = net.at(H.e, H.s); if (Math.abs(q0.x - cam.x) + Math.abs(q0.z - cam.z) > 5000) continue;
      if (o.id !== 'ja' && Math.abs(o.v) > 0.3) for (const q of cesta(H, o.dalej || (o.cesta && [...o.cesta])).slice(0, 3)) daj(q.n, 'volno'); // po ceste, ktorú má vlak naozaj, aj keď mu výpravca zmenil koľaj
      const Z = []; for (const p of net.ahead(C, -1, 3200)) for (const n of world.navest.get(p.e) || []) if (n.dir === -p.sign && n.kind === 'm' && !n.dwarf && !n.kopia && (n.s - p.from) * p.sign > 0) Z.push({ n, d: p.d0 + (n.s - p.from) * p.sign }); Z.sort((a, b) => a.d - b.d); for (const [i, q] of Z.slice(0, 2).entries()) { if (tvarNav(q.n).k !== 'blok') break; daj(q.n, i ? 'vystraha' : 'stoj'); } }
    this.X = [...M].filter(([n, s]) => svetloStavu(tvarNav(n), s) !== tvarNav(n).zakl).slice(0, 24).map(([n, stav]) => ({ n, stav }));
  }
  text() { const q = this.najblizsie; return q ? [FARBY[q.stav][2], q.d, q.stav] : null; }
}
