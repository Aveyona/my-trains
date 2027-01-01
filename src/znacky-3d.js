// Otáčateľné 3D modely značiek a návestí v učebnici Výcviku. Nič sa tu nemodeluje: značky kreslí src/znacky.js a návestidlá world.signal(), teda presne to, čo stojí v hre popri trati.
// Jeden malý vykresľovač pre všetky obrázky, výsledok sa kopíruje do plátna na strane. Mimo otvorenej učebnice nič nebeží.
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { Cisla, cisloMat, znacka } from './znacky.js';
import { World } from './world.js';
import { kriz } from './priecestie.js';
import { tvarNav, vyskaSvetla, SVETLA, ZHAS } from './navest-tvar.js';

/** svetelná návesť => [svetlá odhora podľa poradia na štíte, perióda prerušovania v s, pásy pod svetlami, druh návestidla]; štít má svetlá žlté, zelené, červené, biele, žlté */
const SVET = { stoj: [[2]], vystraha: [[0]], volno: [[1]], o40: [[0], 1.1], o60: [[0], 0.45], o80: [[1], 1.1], o100: [[1], 0.45], r40v: [[1, 4]], r60v: [[1, 4], 0, 'z'], r80v: [[1, 4], 0, 'g'], r100v: [[1, 4], 0, 'gg'], r40s: [[0, 4]], priv: [[3], 0.8], posun: [[0], 0, '', 's'], zakaz: [[1], 0, '', 's'] };
const DRUHY = { nhlavne: [{ kind: 'm', ref: 'S1' }, 2], nblok: [{ kind: 'm', ref: '1-2537' }, 1], npredzvest: [{ kind: 'd', ref: 'PrL' }, 0], nposun: [{ kind: 's', ref: 'Se1' }, 1], nnizke: [{ kind: 'm', ref: 'S2', dwarf: 1 }, 2] };
/** výrez [výška stredu, výška záberu]; bez záznamu je to tabuľa vo výške 1,75 m */
const VYREZ = { v: [2.1, 1.1], w: [2.05, 1.5], u: [1.75, 1.9], n: [1.75, 1.1], z: [1.75, 1.7], m: [1.75, 1.1], k: [1, 3], a: [-0.12, 0.8], o: [0.4, 1.9], km: [0.95, 1.1], s: [1.25, 1.6], e: [2.75, 1.6] };
const pohyb = () => !matchMedia('(prefers-reduced-motion:reduce)').matches;

export class Znacky3d {
  constructor() { this.M = new Map(); this.P = new Set(); this.tik = this.tik.bind(this); }
  zaklad() {
    if (this.r) return; const r = (this.r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true })); r.setClearColor(0, 0); this.cam = new THREE.PerspectiveCamera(24, 1, 0.1, 100); this.sc = new THREE.Scene();
    this.sc.add(new THREE.HemisphereLight(0xffffff, 0x9a917c, 2.3)); const s = new THREE.DirectionalLight(0xffffff, 1.7); s.position.set(2, 4, 6); this.sc.add(s); this.mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
  }
  /** model značky: G = otočná skupina s lícom k divákovi, y a h = výrez, B = prerušované svetlá a ich perióda */
  model(id) {
    let q = this.M.get(id); if (q) return q; const b = new Builder(), T = new Cisla(), G = new THREE.Group(), N = SVET[id] ? [{ kind: SVET[id][3] || 'm', ref: SVET[id][3] ? 'Se1' : 'L' }, ...SVET[id]] : DRUHY[id] && [DRUHY[id][0], [DRUHY[id][1]]]; let y = 1.75, h = 1.3, B = null;
    if (N) {
      const [s, on, per = 0, pas = ''] = N, t = tvarNav(s), z0 = -0.08, dol = vyskaSvetla(t, t.sv.length - 1), v = t.y0 - dol, maly = t.k.startsWith('nizk') || t.k === 'posun', sl = maly ? 0.066 : 0.085, svieti = new Builder();
      World.prototype.signal.call({ T }, b, new Builder(), { ...s, x: 0, z: 0, y: 0, fx: 0, fz: 1, dir: 1 }, -2.36, 0);
      [...t.sv].forEach((f, i) => { const L = vyskaSvetla(t, i); if (on.includes(i)) svieti.rod([0, L, z0], [0, L, z0 - 0.04], sl, SVETLA[f], 18); if (i === t.zakl) b.rod([0, L, z0 + 0.01], [0, L, z0 - (on.includes(i) && !per ? 0 : 0.03)], sl, ZHAS[f], 18); });
      [...pas].forEach((f, i) => b.box(0, dol - 0.7 - i * 0.16, -0.12, 0.62, 0.15, 0.03, 0x17191b).box(0, dol - 0.7 - i * 0.16, -0.14, 0.56, 0.09, 0.02, SVETLA[f]));
      const m = new THREE.Mesh(svieti.build(), new THREE.MeshBasicMaterial({ vertexColors: true })); G.add(m); if (per) B = [m, per]; if (SVET[id]) { y = (t.y0 + dol) / 2 - (pas ? 0.32 : 0); h = v + (pas ? 1.75 : 1.05); } else { h = t.y0 + 0.9; y = h / 2 - 0.2; }
    } else if (/^zar/.test(id)) { World.prototype.buffer.call({}, b, { x: 0, z: 0, fx: 0, fz: 1 }, 0, 0, +id.slice(3)); y = id === 'zar4' ? 0.85 : 0.65; h = id === 'zar4' ? 2.6 : 2.1; } else if (id === 'kriz') { const m = new THREE.Mesh(kriz(), this.mat); m.rotation.y = Math.PI; G.add(m); y = 1.6; h = 3.5; } else {
      const [, t, c] = /^z(e\d|ep|km|[a-z])(-?\d+)?$/.exec(id) || [0, 'k', 0], v = { v: 80, w: 60, m: 130, km: 12300 }[t] ?? +(c || 0); znacka(b, T, { t, v, x: 0, z: 0, y: 0, fx: 0, fz: 1 }, { net: { near: () => 9 }, blocked: () => null }, -2.45, 0); [y, h] = VYREZ[t] || VYREZ[t[0]];
    }
    if (!b.empty) G.add(new THREE.Mesh(b.build(), this.mat)); if (!T.empty) G.add(new THREE.Mesh(T.build(), cisloMat()));
    if (/^z/.test(id)) { const X = new THREE.Box3().setFromObject(G), c = (X.min.x + X.max.x) / 2; if (!/^zs/.test(id)) for (const o of G.children) o.position.x -= c; } // značka stojí vedľa koľaje, tu má byť v strede plátna
    const R = new THREE.Group(); R.add(G); this.M.set(id, (q = { G: R, y, h, B })); return q;
  }
  /** obrázky zo zoznamu, ktoré by ostali prázdne: značka v hre už nie je alebo sa jej model nepodarilo postaviť */
  prazdne(L) {
    const nove = !this.r, zle = L.filter((id) => { if (!SVET[id] && !DRUHY[id] && !/^(kriz$|zar\d*$|z(e\d|ep|km|[a-z])-?\d*$)/.test(id)) return true; try { return !this.model(id).G.children[0].children.length; } catch { return true; } });
    if (nove) { for (const q of this.M.values()) q.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.M.clear(); } return zle; // bez vykresľovača nemajú modely svoj materiál
  }
  /** nájde na strane plátna canvas[data-tvar] a nakreslí ich; plátno s triedou toc sa dá otáčať */
  obnov(K) { this.K = K; const L = K.querySelectorAll('canvas[data-tvar]'), uz = new Set([...this.P].map((p) => p.c)); if (!L.length) return; this.zaklad(); L.forEach((c) => uz.has(c) || this.pridaj(c)); if (!this.bezi) { this.bezi = 1; requestAnimationFrame(this.tik); } }
  pridaj(c) {
    const p = { c, id: c.dataset.tvar, a: -0.45, auto: c.classList.contains('toc') && pohyb(), t0: performance.now() }; this.P.add(p); if (!c.classList.contains('toc')) return; let x = null;
    c.onpointerdown = (e) => { x = e.clientX; p.auto = false; c.setPointerCapture(e.pointerId); }; c.onpointermove = (e) => { if (x === null) return; p.a += (e.clientX - x) * 0.012; x = e.clientX; p.zmena = 1; }; c.onpointerup = c.onpointercancel = () => { x = null; };
    c.onkeydown = (e) => { const d = { ArrowLeft: -0.2, ArrowRight: 0.2 }[e.key]; if (!d) return; e.preventDefault(); e.stopPropagation(); p.auto = false; p.a += d; p.zmena = 1; };
  }
  tik(t) {
    const K = this.K, von = !K || !K.isConnected || !!K.closest('[hidden]'); if (!this.P.size || von) { this.bezi = 0; this.zavri(); return; } requestAnimationFrame(this.tik);
    let n = 0; for (const p of this.P) {
      if (!p.c.isConnected) { this.P.delete(p); continue; } const B = !p.hot || p.auto || p.zmena || p.w !== p.c.clientWidth ? 1 : 0, q = B || p.blik ? this.model(p.id) : null; if (!q) continue; if (!p.hot && n++ > 3) continue; // najviac pár nových modelov za snímku
      let sv = true; if (q.B) { p.blik = pohyb(); sv = !p.blik || (t / 1000 / q.B[1]) % 1 < 0.5; } if (!B && p.sv === sv) continue; p.sv = sv; if (p.auto) p.a = -0.1 + Math.sin((t - p.t0) / 1900) * 0.75; p.zmena = 0; this.kresli(p, q, sv);
    }
  }
  kresli(p, q, sv) {
    const d = Math.min(2, devicePixelRatio || 1), w = Math.max(20, p.c.clientWidth), h = Math.max(20, p.c.clientHeight), W = Math.round(w * d), H = Math.round(h * d); if (p.c.width !== W || p.c.height !== H) { p.c.width = W; p.c.height = H; } const s = this.r.getSize(new THREE.Vector2()); if (s.x < W || s.y < H) this.r.setSize(Math.max(s.x, W), Math.max(s.y, H), false);
    const S = this.r.getSize(s); this.r.setViewport(0, 0, W, H); this.r.setScissor(0, 0, W, H); this.r.setScissorTest(true); q.G.rotation.y = Math.PI + p.a; if (q.B) q.B[0].visible = sv; this.sc.add(q.G);
    const vyska = p.c.classList.contains('toc') ? q.h * 1.12 : q.h, C = this.cam; C.aspect = W / H; const k = Math.max(vyska, (q.sir || vyska * 0.85) / C.aspect) / (2 * Math.tan(C.fov * Math.PI / 360)); C.position.set(0, q.y + k * 0.06, k); C.lookAt(0, q.y, 0); C.updateProjectionMatrix(); this.r.clear(); this.r.render(this.sc, C); this.sc.remove(q.G);
    const g = p.c.getContext('2d'); g.clearRect(0, 0, W, H); g.drawImage(this.r.domElement, 0, S.y - H, W, H, 0, 0, W, H); p.hot = 1; p.w = p.c.clientWidth;
  }
  zavri() { if (!this.r) return; for (const q of this.M.values()) q.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); this.M.clear(); this.P.clear(); this.r.dispose(); this.r.forceContextLoss(); this.mat.dispose(); this.r = null; }
}
