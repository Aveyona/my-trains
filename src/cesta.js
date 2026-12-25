// Farebné zobrazenie postavenej cesty na trati pri vlastnom vlaku. Štyri podoby: 1 pás, 2 koľajnice, 3 šípky, 4 značka nad výhybkou.
import * as THREE from 'three';

const DOSAH = 900, VEDLA = 75, ZEL = 0x2fe07a, CER = 0xff4a3a, MOD = 0x35b6ff, ZLT = 0xffc21f;
const mat = (color, opacity, o = {}) => new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, toneMapped: false, ...o });

export class Cesta {
  /** h = { scene, net, I } */
  constructor(h) { this.h = h; this.druh = 0; this.G = null; this.sig = ''; this.M = { zel: mat(ZEL, 0.42), cer: mat(CER, 0.34), mod: mat(MOD, 0.95), cer2: mat(CER, 0.8), zlt: mat(ZLT, 0.92), siv: mat(0x9aa39a, 0.4), znak: mat(ZEL, 0.95, { depthTest: true }), znakC: mat(CER, 0.75) }; }
  skry() { if (this.G) { this.h.scene.remove(this.G); this.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.G = null; } this.sig = ''; }
  /** body osi koľaje: [x, y, z, tx, tz] v smere jazdy */
  body(e, s, dir, len, krok, O = []) { const { net } = this.h, n = Math.max(1, Math.ceil(len / krok)); for (let i = O.length ? 1 : 0; i <= n; i++) { const q = s + dir * len * i / n, a = net.at(e, q); O.push([a.x, net.y(e, q), a.z, a.tx * dir, a.tz * dir]); } return O; }
  /** pás medzi odstupmi a, b od osi vo výške h */
  pas(L, a, b, h, m) { const P = [], X = []; L.forEach((q, i) => { for (const o of [a, b]) P.push(q[0] - this.ox - q[4] * o, q[1] + h, q[2] - this.oz + q[3] * o); if (i) { const k = i * 2; X.push(k - 2, k - 1, k, k, k - 1, k + 1); } }); this.pridaj(P, X, m); }
  pridaj(P, X, m) { if (!X.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(X); const M = new THREE.Mesh(g, m); M.renderOrder = 3; this.G.add(M); }
  sipky(L, roz, m, od = 0) { const P = [], X = []; let d = -od; for (let i = 1; i < L.length; i++) { const a = L[i - 1], q = L[i]; d += Math.hypot(q[0] - a[0], q[2] - a[2]); if (d < roz) continue; d = 0; const k = P.length / 3, b = (u, o) => P.push(q[0] - this.ox + q[3] * u - q[4] * o, q[1] + 0.05, q[2] - this.oz + q[4] * u + q[3] * o); b(1.5, 0); b(0.1, 0.62); b(-0.9, 0.62); b(0.5, 0); b(-0.9, -0.62); b(0.1, -0.62); X.push(k, k + 1, k + 2, k, k + 2, k + 3, k, k + 3, k + 4, k, k + 4, k + 5); } this.pridaj(P, X, m); }
  /** veľká šípka na stĺpiku svetla nad výhybkou, natočená k vlaku; smer −1 vľavo, 0 rovno, 1 vpravo */
  znak(q, smer) {
    const S = new THREE.Shape(); [[0, 1.5], [1.15, 0.25], [0.45, 0.25], [0.45, -1.2], [-0.45, -1.2], [-0.45, 0.25], [-1.15, 0.25]].forEach(([x, y], i) => (i ? S.lineTo(x, y) : S.moveTo(x, y))); const g = new THREE.Group(), tv = (r, m, z) => { const k = new THREE.Mesh(new THREE.CircleGeometry(r, 40), m); k.position.z = z; g.add(k); };
    tv(2.05, this.M.znak, 0); tv(1.85, (this.M.tma = this.M.tma || mat(0x0d1710, 0.9)), 0.02); const a = new THREE.Mesh(new THREE.ShapeGeometry(S), this.M.znak); a.position.z = 0.04; a.rotation.z = -smer * 0.95; a.scale.setScalar(0.92); g.add(a); g.children.forEach((k, i) => { k.renderOrder = 5 + i; }); g.position.set(q[0] - this.ox + q[4] * 0, q[1] + 8.4, q[2] - this.oz); g.rotation.y = Math.atan2(-q[3], -q[4]); this.G.add(g);
  }
  /** zap = má sa ukazovať */
  update(zap) {
    const { net, I, scene } = this.h, P = I.path; if (!zap || !this.druh || !P || !P.length) { if (this.G) this.skry(); return; } const f = P[0], sig = [this.druh, net.gen, f.e, f.sign, Math.floor(f.from / 50), ...P.filter((p) => p.d0 < DOSAH).map((p) => p.e + '/' + (p.opts && p.opts.length > 1 ? net.state.get(p.key) || 0 : ''))].join(); if (sig === this.sig) return; this.skry(); this.sig = sig;
    const G = (this.G = new THREE.Group()), z0 = net.at(f.e, f.from); this.ox = z0.x; this.oz = z0.z; G.position.set(this.ox, 0, this.oz); const L = [], V = [];
    for (const p of P) { if (p.d0 > DOSAH) break; this.body(p.e, p.from, p.sign, Math.min(p.len, DOSAH + 50 - p.d0), 3, L); if (p.opts && p.opts.length > 1 && p.d0 + p.len < DOSAH) { const cur = Math.min(net.state.get(p.key) || 0, p.opts.length - 1), lr = net.leftRight(p.key), st = lr.reduce((b, o, i) => (Math.abs(o.a) < Math.abs(lr[b].a) ? i : b), 0); V.push({ q: L[L.length - 1], smer: Math.sign(lr.findIndex((o) => o.i === cur) - st) }); p.opts.forEach((nx, i) => { const E = net.edges[nx >> 1]; if (i !== cur && E) V[V.length - 1].l = (V[V.length - 1].l || []).concat([this.body(nx >> 1, nx & 1 ? E.len : 0, nx & 1 ? -1 : 1, Math.min(VEDLA, E.len), 3)]); }); } }
    const D = this.druh, M = this.M, vedla = V.flatMap((v) => v.l || []);
    if (D === 1) { this.pas(L, -0.68, 0.68, 0.03, M.zel); for (const l of vedla) this.pas(l, -0.68, 0.68, 0.02, M.cer); }
    else if (D === 2) { for (const s of [-1, 1]) { this.pas(L, s * 0.7, s * 0.82, 0.025, M.mod); for (const l of vedla) this.pas(l, s * 0.7, s * 0.82, 0.02, M.cer2); } }
    else if (D === 3) this.sipky(L, 7, M.zlt);
    else { for (const v of V.slice(0, 3)) this.znak(v.q, v.smer); this.sipky(L, 14, M.znak); for (const l of vedla) this.sipky(l, 14, M.znakC, -4); }
    scene.add(G);
  }
}
