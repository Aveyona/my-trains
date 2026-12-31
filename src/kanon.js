// Kanón pancierového vlaku: mierenie z veže, výstrel, dráha strely, dopad a terče. Náboje a kto smie strieľať stráži server (includes/kanon.php),
// poškodenie vlakov robí src/nicenie.js. Ľudia, zvieratá a budovy sa zasiahnuť nedajú. Zbraň vozňa (v.zbr) má model src/modely/vagony/hurban.js.
import * as THREE from 'three';
import { vozidla } from './nicenie.js';
import { Builder } from './build.js';

const G = 9.81, LET = 8, DOTYK = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
/** ústie = rýchlosť strely v m/s, sila zásahu do vlaku, otoc a dvih = rýchlosť mierenia v rad/s. 675 m/s je údaj 37 mm kanóna vz. 34, ostatné sú odhad. */
const DRUHY = { veza: { nazov: 'Tankový vozeň', v: 675, sila: 0.85, otoc: 0.75, dvih: 0.4, spat: 0.22 }, delo: { nazov: 'Delový vozeň', v: 500, sila: 1, otoc: 0.3, dvih: 0.25, spat: 0.42 } };
const druhZ = (z) => (z.medze.otoc > 3 ? DRUHY.veza : DRUHY.delo);
const V1 = new THREE.Vector3(), V2 = new THREE.Vector3(), V3 = new THREE.Vector3(), Q1 = new THREE.Quaternion(), OTOC = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI), M4 = new THREE.Matrix4();
const med = (x, a, b) => Math.max(a, Math.min(b, x));

/** prienik úsečky a → b s kvádrom v súradniciach telesa O (stred x = 0, polšírka w, výška y0 až y1, polovica dĺžky l); vráti podiel dráhy 0 až 1, alebo null */
export function prienik(O, a, b, w, y0, y1, l) {
  M4.copy(O.matrixWorld).invert(); const p = V1.copy(a).applyMatrix4(M4), q = V2.copy(b).applyMatrix4(M4); let t0 = 0, t1 = 1;
  for (const [k, lo, hi] of [['x', -w, w], ['y', y0, y1], ['z', -l, l]]) { const d = q[k] - p[k]; if (Math.abs(d) < 1e-9) { if (p[k] < lo || p[k] > hi) return null; continue; } let u = (lo - p[k]) / d, v = (hi - p[k]) / d; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return null; } return t0;
}

/** dym, prach a záblesk: malý zásobník obláčikov, nič sa nepridáva počas streľby */
class Oblaky {
  constructor(scene) { this.scene = scene; this.D = null; }
  priprav() {
    const obr = (f) => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), q = g.createRadialGradient(32, 32, 1, 32, 32, 31); f(q); g.fillStyle = q; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
    const dym = obr((q) => { q.addColorStop(0, 'rgba(255,255,255,.85)'); q.addColorStop(0.5, 'rgba(255,255,255,.4)'); q.addColorStop(1, 'rgba(255,255,255,0)'); }), ohen = obr((q) => { q.addColorStop(0, 'rgba(255,250,220,1)'); q.addColorStop(0.3, 'rgba(255,190,80,.85)'); q.addColorStop(1, 'rgba(255,90,10,0)'); });
    this.D = Array.from({ length: DOTYK ? 14 : 34 }, () => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: dym, transparent: true, depthWrite: false })); s.visible = false; this.scene.add(s); return { s, v: new THREE.Vector3(), t: 0, T: 1 }; });
    this.O = [0, 1].map(() => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ohen, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); s.visible = false; this.scene.add(s); return { s, t: 0 }; });
  }
  daj(p, v, T, k, r0, r1, farba) { if (!this.D) this.priprav(); const d = this.D.find((q) => !q.s.visible) || this.D.reduce((a, q) => (q.t / q.T > a.t / a.T ? q : a)); d.s.position.copy(p); d.v.copy(v); Object.assign(d, { t: 0, T, k, r0, r1 }); d.s.material.color.set(farba); d.s.material.rotation = Math.random() * 6; d.s.material.opacity = 0; d.s.scale.setScalar(r0); d.s.visible = true; }
  blesk(p, r) { if (!this.D) this.priprav(); const o = this.O[0].t < this.O[1].t ? this.O[0] : this.O[1]; o.t = 0.09; o.s.position.copy(p); o.s.scale.setScalar(r); o.s.material.rotation = Math.random() * 6; o.s.visible = true; }
  krok(dt, noc) {
    if (!this.D) return; for (const o of this.O) if (o.s.visible && (o.t -= dt) <= 0) o.s.visible = false;
    for (const d of this.D) if (d.s.visible) { d.t += dt; if (d.t > d.T) { d.s.visible = false; continue; } d.v.multiplyScalar(1 - Math.min(0.9, dt * 1.6)); d.s.position.addScaledVector(d.v, dt); const u = d.t / d.T; d.s.scale.setScalar(d.r0 + (d.r1 - d.r0) * Math.sqrt(u)); d.s.material.opacity = d.k * (1 - u) ** 1.4 * Math.min(1, d.t * 20) * (1 - noc * 0.6); }
  }
}

/** tvary terčov; vracajú { O, w, y1, l } */
const TVARY = {
  terc() { const b = new Builder(); for (const x of [-1, 1]) b.box(x * 1.05, 1.1, 0.06, 0.1, 2.2, 0.1, 0x6b5136); b.box(0, 1.9, 0, 2.4, 2.4, 0.05, 0xe9e4d4); for (const [r, c] of [[1.05, 0x24272a], [0.78, 0xe9e4d4], [0.5, 0x24272a], [0.24, 0xc4261d]]) for (const s of [-1, 1]) b.rod([0, 1.9, s * 0.026], [0, 1.9, s * (0.03 + (1.1 - r) * 0.01)], r, c, 28); return { b, w: 1.2, y0: 0, y1: 3.1, l: 0.1 }; },
  skala() { const g = new THREE.DodecahedronGeometry(1.5, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { V1.fromBufferAttribute(p, i); const k = 1 + 0.22 * Math.sin(V1.x * 4.1 + V1.y * 2.3) * Math.cos(V1.z * 3.7 + V1.y); p.setXYZ(i, V1.x * k, (V1.y * k + 1.1) * 0.95, V1.z * k); } g.computeVertexNormals(); const b = new Builder(); b.geo(g, 0x77736b); for (const [x, z, r] of [[-1.7, 0.6, 0.45], [1.6, -0.8, 0.5], [0.7, 1.7, 0.35]]) b.geo(new THREE.DodecahedronGeometry(r, 0), 0x6c6860, new THREE.Matrix4().makeTranslation(x, r * 0.6, z)); return { b, w: 1.6, y0: 0, y1: 2.6, l: 1.6 }; },
  lad() { const b = new Builder(); for (let i = 0; i < 15; i++) { const x = -2.1 + (i % 5) * 1.05, y = Math.floor(i / 5), q = Math.sin(i * 12.7) * 0.12; b.box(x + q, 0.55 + y * 1.0, q, 1.06, 1.1, 0.9 + q * 2, i % 3 ? 0xbfe0ee : 0xd8eef6); } for (let i = 0; i < 9; i++) b.geo(new THREE.ConeGeometry(0.16, 1 + (i % 3) * 0.4, 6), 0xe6f6fb, new THREE.Matrix4().makeTranslation(-2.2 + i * 0.55, 3.4, 0)); return { b, w: 2.6, y0: 0, y1: 3.6, l: 0.6 }; },
};
const TMAT = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });

export class Kanon {
  /** h = { app, S, scene, snd, cam, land, touch, esc, noc(), toast, ja() = id hráča, vlak(), loko(), nic(), aiV(), online(), stav() = CFG.hrac.garaz.kanon, nastavNaboje(n), api() alebo null, lokoNova, vozenG } */
  constructor(h) {
    this.h = h; this.on = null; this.S = []; this.T = new Set(); this.ob = new Oblaky(h.scene); this.cvic = null; this.nab = 0; this.videne = new Map(); this.klav = new Set(); this.tM = 0; this.ciel_ = null; this.smie = 0;
    const E = (this.el = document.createElement('div')); E.className = 'mt-kan'; E.hidden = true; E.innerHTML = '<div class="plo"></div><svg class="kriz" viewBox="-100 -100 200 200" aria-hidden="true"><path d="M-90 0H-14M14 0H90M0 14V84M-6 28H6M-9 42H9M-6 56H6M-9 70H9M0 -90V-14"/><circle r="1.6"/></svg><p class="co" aria-live="polite"></p><div class="lis"><b class="naz"></b><span class="nab"></span><i class="pas"><u></u></i><div class="tl"><button type="button" data-k="iny">Iný kanón</button><button type="button" data-k="von">Odísť od kanóna</button></div></div><button type="button" class="ohen" data-k="ohen">Výstrel</button>'; h.app.append(E);
    const B = (this.b = document.createElement('button')); B.type = 'button'; B.className = 'mt-kanb'; B.hidden = true; B.textContent = 'Ku kanónu'; h.app.append(B); B.addEventListener('click', () => { B.blur(); this.sadni(); });
    const P = E.querySelector('.plo'), pt = new Map(); this.plo = P;
    P.addEventListener('pointerdown', (e) => { e.preventDefault(); if (e.pointerType === 'mouse') { if (document.pointerLockElement === P) return void this.vystrel(); if (P.requestPointerLock) try { const r = P.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (x) { /* prehliadač nedovolil, mieri sa ťahaním */ } } P.setPointerCapture(e.pointerId); pt.set(e.pointerId, [e.clientX, e.clientY]); });
    P.addEventListener('pointermove', (e) => { if (document.pointerLockElement === P) return this.mier(e.movementX, e.movementY); const p = pt.get(e.pointerId); if (!p) return; this.mier(p[0] - e.clientX, p[1] - e.clientY); pt.set(e.pointerId, [e.clientX, e.clientY]); });
    for (const n of ['pointerup', 'pointercancel']) P.addEventListener(n, (e) => pt.delete(e.pointerId)); P.addEventListener('contextmenu', (e) => e.preventDefault()); P.addEventListener('wheel', (e) => { e.preventDefault(); this.zoom(e.deltaY > 0 ? 1.15 : 0.87); }, { passive: false });
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; b.blur(); ({ iny: () => this.iny(), von: () => this.vstan(), ohen: () => this.vystrel() })[b.dataset.k](); });
    addEventListener('keydown', (e) => { if (!this.on || e.ctrlKey || e.altKey || e.metaKey || (e.target.closest && e.target.closest('input,textarea,select,[contenteditable=true]'))) return; const k = e.code; if (/^(Arrow(Up|Down|Left|Right)|Key[WASD])$/.test(k)) this.klav.add(k); else if (k === 'Space' || k === 'Enter') { if (!e.repeat) this.vystrel(); } else if (k === 'KeyQ') { if (!e.repeat) this.iny(); } else if (k === 'Escape' || k === 'KeyK') this.vstan(); else if (k === 'Equal' || k === 'NumpadAdd') this.zoom(0.87); else if (k === 'Minus' || k === 'NumpadSubtract') this.zoom(1.15); else return; e.preventDefault(); e.stopImmediatePropagation(); }, true);
    addEventListener('keyup', (e) => { this.klav.delete(e.code); }, true); addEventListener('blur', () => this.klav.clear());
  }
  /** vlak, v ktorom hráč je: { V, id ('ja' alebo 'h12'), cudzi } */
  kde() { const { S } = this.h, k = S.vezie && String(S.vezie.k || ''); if (k) { const m = /^h(\d+)$/.exec(k), g = m && this.duch(+m[1]); return g ? { V: g.V, id: k, cudzi: +m[1] } : null; } return S.sleduj ? null : { V: this.h.vlak(), id: 'ja', cudzi: 0 }; }
  /** vlak iného hráča; ktorý hráč práve pozerá, ten je postavený z jeho vlastného vlaku a medzi ostatnými chýba */
  duch(id) { const on = this.h.online(); return this.h.S.sleduj === id ? { V: this.h.vlak() } : on && on.duchovia.get(id); }
  zbrane(V) { return V.voz.map((v, i) => (v.zbr ? { v, d: i + 1, z: v.zbr, D: druhZ(v.zbr) } : null)).filter(Boolean); }
  /** čas medzi výstrelmi v sekundách */
  pauza() { const s = this.h.stav(); return (s && s.pauza) || 4; }
  naboje() { return this.cvic ? this.cvic.n : this.nab; }

  async sadni(d = 0) {
    const K = this.kde(), { toast, S } = this.h; if (!K) return; const Z = this.zbrane(K.V); if (!Z.length) return; const s = this.h.stav();
    if (!K.cudzi && Math.abs(S.v) > 0.05) return toast('Ku kanónu prejdeš, až keď vlak stojí. Za jazdy môže strieľať spoluhráč.', 'bad');
    if (K.cudzi && !this.cvic) { const api = this.h.api(); if (!api) return; try { const r = await api({ akcia: 'naboje' }); if (!r.smie) { await api({ akcia: 'kanonziadam' }); clearTimeout(this.tZ); this.tZ = setTimeout(() => { if (!this.on && S.vezie) toast('Rušňovodič zatiaľ neodpovedal. Môžeš ho požiadať znova, alebo z vlaku vystúpiť.'); }, 30000); return toast('Rušňovodič dostal tvoju prosbu. Keď ťa pustí ku kanónu, ozve sa.'); } this.nab = r.naboje; this.pz = r.pauza; } catch (e) { return toast(this.h.esc(e.message), 'bad'); } } else if (!this.cvic) this.nab = s ? s.naboje : 0;
    if (!K.V.voz.length) return; this.K = K; this.on = Z.find((q) => q.d === d) || Z[0]; this.chce = { a: this.on.z.stav.a, z: this.on.z.stav.z }; this.fov = 38; this.st = { view: S.view }; this.klav.clear(); if (!K.cudzi) { S.brake = Math.max(S.brake, 5); S.power = 0; } S.view = 1; this.h.app.dataset.view = 1; this.h.app.classList.add('mt-kanon'); this.el.hidden = false; this.el.querySelector('[data-k=iny]').hidden = Z.length < 2; if (document.pointerLockElement) document.exitPointerLock(); this.kresli(1);
    if (this.h.snd.nabitie) this.h.snd.nabitie(); this.tN = 1.3; toast(this.h.touch ? 'Ťahaním mieriš, tlačidlom Výstrel vystrelíš.' : 'Klikni do obrazu a mier myšou alebo šípkami. Strieľa kliknutie alebo medzerník, koliesko približuje, K ťa vráti späť.');
  }
  vstan() {
    if (!this.on) return; const { S, app } = this.h; this.on = null; this.klav.clear(); this.el.hidden = true; app.classList.remove('mt-kanon'); if (document.pointerLockElement === this.plo) document.exitPointerLock(); S.view = S.run ? this.st.view : 1; app.dataset.view = S.view; this.K = null;
  }
  iny() { if (!this.on) return; const Z = this.zbrane(this.K.V), i = Z.findIndex((q) => q.d === this.on.d); if (Z.length < 2) return; this.on = Z[(i + 1) % Z.length]; this.chce = { a: this.on.z.stav.a, z: this.on.z.stav.z }; this.tN = Math.max(this.tN || 0, 0.8); this.kresli(1); }
  zoom(k) { this.fov = med((this.fov || 38) * k, 9, 55); }
  mier(dx, dy) { if (!this.on) return; const k = 0.0022 * this.fov / 60, c = (v) => med(v, -150, 150), m = this.on.z.medze; let a = this.chce.a - c(dx) * k; if (m.otoc < 3.1) a = med(a, -m.otoc, m.otoc); this.chce.a = a; this.chce.z = med(this.chce.z - c(dy) * k, m.dole, m.hore); }

  /** smer a miesto ústia vo svete */
  ustie(z, P, D) { z.usti.updateWorldMatrix(true, false); P.setFromMatrixPosition(z.usti.matrixWorld); D.set(0, 0, 1).transformDirection(z.usti.matrixWorld); }
  kamera(cam) { const z = this.on.z; z.oko.updateWorldMatrix(true, false); cam.position.setFromMatrixPosition(z.oko.matrixWorld); z.oko.matrixWorld.decompose(V1, Q1, V2); cam.quaternion.copy(Q1).multiply(OTOC); cam.fov = this.fov; if (cam.near !== 0.22) cam.near = 0.22; }

  async vystrel() {
    if (!this.on || this.tN > 0 || this.caka) return; const { toast, snd } = this.h, w = this.on; if (this.naboje() < 1) { if (snd.click) snd.click(0.5); return toast(this.cvic ? 'Cvičné náboje sa minuli.' : 'Nemáš náboje. Kúpiš ich v depe.', 'bad'); }
    this.tN = this.pz && this.K.cudzi ? this.pz : this.pauza(); const P = new THREE.Vector3(), D = new THREE.Vector3(); this.ustie(w.z, P, D); const slepe = this.cvic && this.cvic.slepe; let uzna = Promise.resolve(true);
    if (this.cvic) { this.cvic.n--; if (this.cvic.vystrel) this.cvic.vystrel(P.clone(), D.clone()); } else { this.nab--; const api = this.h.api(); if (api) uzna = api({ akcia: 'vystrel', d: w.d, a: +w.z.stav.a.toFixed(3), z: +w.z.stav.z.toFixed(3) }).then((r) => { this.nab = r.naboje; if (this.K && !this.K.cudzi) this.h.nastavNaboje(r.naboje); this.kresli(1); return true; }, (e) => { this.nab++; toast(this.h.esc(e.message), 'bad'); this.kresli(1); return false; }); }
    this.vypal(w, P, D, true); if (!slepe) this.S.push(this.strela(P, D, w.D, { moja: true, uzna, od: this.K.id, cvic: !!this.cvic })); this.kresli(1);
  }
  /** záblesk, dym, spätný ráz a zvuk */
  vypal(w, P, D, dnu) {
    w.z.stav.spat = w.D.spat; const r = w.D === DRUHY.delo ? 1.5 : 1; this.ob.blesk(V3.copy(P).addScaledVector(D, 0.5 * r), dnu ? 1.1 * this.fov / 38 : 2.6 * r); /* strelca záblesk nesmie oslepiť */ for (let i = 0; i < (DOTYK ? 3 : 7); i++) this.ob.daj(V3.copy(P).addScaledVector(D, i * 0.45 * r), V1.copy(D).multiplyScalar(9 - i).add(V2.set(Math.random() - 0.5, Math.random() * 0.8, Math.random() - 0.5)), 1.6 + Math.random() * 1.4, 0.5, 0.5, 2.6 * r, i % 2 ? 0xd9d6cf : 0xb5b1a8);
    const c = this.h.cam, o = V1.copy(P).sub(c.position), d = o.length(); o.applyQuaternion(Q1.copy(c.quaternion).invert()); if (this.h.snd.vystrel) this.h.snd.vystrel({ d: dnu ? 2 : d, smer: d > 1 ? med(o.x / d, -1, 1) : 0, vpred: d > 1 ? med(-o.z / d, -1, 1) : 0.5, dnu, sila: w.D.sila }); if (dnu) this.tras = 0.35;
  }
  strela(P, D, d, o) { if (!this.svet) { this.svet = new THREE.MeshBasicMaterial({ color: 0xffd9a0, fog: false }); this.tvar = new THREE.CylinderGeometry(0.035, 0.035, 5, 6).rotateX(Math.PI / 2); } const m = new THREE.Mesh(this.tvar, this.svet); m.position.copy(P); m.quaternion.setFromUnitVectors(V1.set(0, 0, 1), D); m.frustumCulled = false; this.h.scene.add(m); return { m, p: P.clone(), v: D.clone().multiplyScalar(d.v), t: 0, D: d, ...o }; }

  /** vlaky v okolí: [id, L, V] */
  vlaky() { const o = []; for (const [id, g] of this.h.aiV()) if (g.ok && g.L && g.L.body.visible) o.push([String(id), g.L, g.V]); const on = this.h.online(); if (on) for (const [id, g] of on.duchovia) if (g.L && g.L.body.visible) o.push(['h' + id, g.L, g.V]); return o; }
  /** čo je na úsečke a → b najbližšie: { t, P, ...} */
  narazi(a, b, od) {
    let n = null; const L = a.distanceTo(b), berie = (t, q) => { if (t !== null && (!n || t < n.t)) n = { t, ...q }; };
    for (const c of this.T) if (c.O.position.distanceToSquared(a) < (L + 30) ** 2) { c.O.updateMatrixWorld(true); berie(prienik(c.O, a, b, c.w, c.y0, c.y1, c.l), { ciel: c }); }
    for (const [id, Lo, V] of this.vlaky()) { if (id === od) continue; const p = Lo.body.position, dl = (V.len || 200) + 60; if (Math.hypot(p.x - a.x, p.z - a.z) > L + dl) continue; for (const u of vozidla(Lo, V)) { if (u.G.position.distanceToSquared(a) > (L + u.l + 5) ** 2) continue; u.G.updateMatrixWorld(true); berie(prienik(u.G, a, b, 1.5, 0.4, 4.2, u.l), { id, dielec: u.d }); } }
    // terén a budovy strelu zastavia, budova sa pritom nepoškodí
    const { land } = this.h, k = Math.max(1, Math.ceil(L / 4)); for (let i = 1; i <= k; i++) { const t = i / k; if (n && t > n.t) break; const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t; if (y < land.y(x, z, -1e4)) { berie(t, { zem: 1 }); break; } }
    const kon = n ? n.t : 1; if (land.hit(a.x, a.y, a.z, a.x + (b.x - a.x) * kon, a.y + (b.y - a.y) * kon, a.z + (b.z - a.z) * kon, 0.1)) n = { t: kon, dom: 1 }; if (n) n.P = new THREE.Vector3().lerpVectors(a, b, n.t); return n;
  }
  async dopad(s, n) {
    const P = n.P, sm = s.v.clone().normalize(), prach = (f, k) => { for (let i = 0; i < (DOTYK ? 3 : 8); i++) this.ob.daj(P, V1.set((Math.random() - 0.5) * 5, 2 + Math.random() * 6, (Math.random() - 0.5) * 5), 1.4 + Math.random() * 1.6, k, 0.5, 3.4, f); };
    if (n.zem || n.dom) { prach(n.dom ? 0xb8b0a2 : 0x8a7a62, 0.6); const d = P.distanceTo(this.h.cam.position); if (s.moja && this.h.snd.vystrel && d > 60) this.h.snd.vystrel({ d: d * 1.4, smer: 0, vpred: 1, sila: 0.35 }); return; }
    if (n.ciel) return this.zasahCiel(n.ciel, P, sm, s); if (!s.moja) return; if (s.cvic) return void this.h.toast('Cvičné náboje vlaku neublížia.');
    if (!(await s.uzna)) return; const r = await this.h.nic().zasah({ id: n.id, dielec: n.dielec, P: P.toArray(), smer: sm.toArray(), sila: s.D.sila, kto: 'ja' }); if (r.preco) this.h.toast(this.h.esc(r.preco), r.ok ? '' : 'bad'); else if (r.ok) this.h.toast(r.znicene ? 'Vlak je zničený.' : 'Zásah!');
  }

  // ---------------------------------------------------------------- terče a prekážky pre misie
  /** pridá terč: { x, z, y (výška, inak terén), ry (otočenie), druh: terc | skala | lad | vozen | rusen, zivot = koľko plných zásahov vydrží, typ = typ vozňa alebo rušňa, onZasah({ zivot, znicene, P, kto }) }. Vráti { O, zivot, zasiahni(P, smer, sila), zrus() } */
  ciel({ x, z, y, ry = 0, druh = 'terc', zivot = 1, typ, onZasah }) {
    const c = { x, z, druh, zivot, onZasah, O: new THREE.Group() }; if (druh === 'vozen' || druh === 'rusen') { const q = druh === 'vozen' ? this.h.vozenG(typ || 'EAS') : this.h.rusenG(typ || '742'); c.O.add(q.O); Object.assign(c, { w: 1.5, y0: 0.4, y1: 4.1, l: q.l }); } else { const q = TVARY[druh](), m = new THREE.Mesh(q.b.build(), TMAT); m.castShadow = m.receiveShadow = true; c.O.add(m); Object.assign(c, { w: q.w, y0: q.y0, y1: q.y1, l: q.l }); }
    c.O.position.set(x, y ?? this.h.land.y(x, z, 0), z); c.O.rotation.y = ry; this.h.scene.add(c.O); this.T.add(c); c.zrus = () => { if (!this.T.delete(c)) return; this.h.scene.remove(c.O); }; c.zasiahni = (P, sm, sila = 1, kto = 'iny') => this.zasahCiel(c, new THREE.Vector3(...P), new THREE.Vector3(...sm), { D: { sila }, kto }); return c;
  }
  zasahCiel(c, P, sm, s) {
    if (!this.T.has(c)) return; c.zivot = Math.max(0, +(c.zivot - s.D.sila / 0.85).toFixed(3)); if (c.zivot < 0.05) c.zivot = 0; const zn = c.zivot <= 0, n = this.h.nic(), od = sm.clone().negate(); const f = { terc: 0xcfc6ae, skala: 0x8d877c, lad: 0xe8f5fb }[c.druh];
    if (n) { if (f === undefined || c.druh === 'terc') n.ef.iskry(P, od, 0.7, 1.2); if (zn) n.ef.plechy('ciel' + Math.random(), c.O.position.clone(), sm, f === undefined ? 0.8 : 0.5, 7, 0, f === undefined ? [0x7d3a2a, 0x54585c] : [f, f, f]); }
    for (let i = 0; i < (zn ? 14 : 7) / (DOTYK ? 2 : 1); i++) this.ob.daj(V3.copy(P).add(V2.set((Math.random() - 0.5) * 2, Math.random() * 1.5, (Math.random() - 0.5) * 2)), V1.set((Math.random() - 0.5) * 6, 1 + Math.random() * 5, (Math.random() - 0.5) * 6), 1.6 + Math.random() * 1.8, 0.6, 0.6, zn ? 5 : 3, f ?? 0x4a4843); if (zn) c.zrus(); if (c.onZasah) c.onZasah({ zivot: c.zivot, znicene: zn, P, kto: s.moja ? 'ja' : s.kto || 'iny' });
  }
  /** cvičné náboje z misie, zo zásoby vlaku sa neberie a iným vlakom neublížia; slepe = bez strely, vystrel(P, D) po každom výstrele; n = 0 cvičenie ukončí */
  cvicne(n, { slepe = false, vystrel = null } = {}) { const bolo = !!this.cvic; this.cvic = n > 0 ? { n, slepe, vystrel } : null; if (bolo && !this.cvic) this.vstan(); /* aby strelec po cvičení omylom nevystrelil drahý ostrý náboj */ this.kresli(1); }

  /** výstrel iného hráča zo zosúladenia: h = hráč, ktorého vlak strieľal, ka = { t, vek, kto, d, a, z } */
  zoServera(id, ka) {
    if (!ka || this.videne.get(id) === ka.t) return; this.videne.set(id, ka.t); if (ka.kto === this.h.ja()) return; const g = id === this.h.ja() ? { V: this.h.vlak() } : this.duch(id), v = g && g.V.voz[ka.d - 1]; if (!v || !v.zbr) return; const w = { v, z: v.zbr, d: ka.d, D: druhZ(v.zbr) };
    w.z.stav.a = ka.a; w.z.stav.z = ka.z; w.z.nastav(); const P = new THREE.Vector3(), D = new THREE.Vector3(); this.ustie(w.z, P, D); if (P.distanceTo(this.h.cam.position) > 4000) return; this.ziv = this.ziv || new Set(); this.ziv.add(w.z); this.vypal(w, P, D, false); this.S.push(this.strela(P, D, w.D, { moja: false, od: id === this.h.ja() ? 'ja' : 'h' + id })); if (id === this.h.ja()) this.h.nastavNaboje(null);
  }
  /** správy medzi strelcom a rušňovodičom */
  sprava(m) {
    const sedel = !!this.on; if (/^kanon(ano|nie)$/.test(m.typ)) clearTimeout(this.tZ); if (m.typ === 'kanonano') { this.h.toast('Rušňovodič ťa pustil ku kanónu.'); if (!this.on) this.sadni(); return true; } if (m.typ === 'kanonnie') { if (this.on && this.K.cudzi) this.vstan(); this.h.toast(sedel ? 'Rušňovodič ťa od kanóna odvolal.' : 'Rušňovodič ťa ku kanónu nepustil.'); return true; }
    if (m.typ === 'kanonziadam') { this.h.pytaj(m.meno, `${m.meno} chce strieľať z tvojho kanóna. Bude míňať tvoje náboje.`, (on) => { const a = this.h.api(); if (a) a({ akcia: 'kanonpusti', komu: m.od, on: on ? 1 : 0 }).then((r) => { this.strelec = r.strelec; this.h.toast(on ? `${this.h.esc(m.meno)} sedí pri kanóne.` : 'Kanón ostáva zatvorený.'); }).catch((e) => this.h.toast(this.h.esc(e.message), 'bad')); }); return true; } return false;
  }

  kresli(nutne) {
    if (!this.on) return; const n = this.naboje(), t = n + (n === 1 ? ' náboj' : n > 1 && n < 5 ? ' náboje' : ' nábojov') + (this.cvic ? (this.cvic.slepe ? ', slepé' : ', cvičné') : ''), k = [this.on.d, t, this.ciel_].join(); if (k === this.kk && !nutne) return; this.kk = k; const E = this.el; E.querySelector('.naz').textContent = this.on.D.nazov + (this.zbrane(this.K.V).filter((q) => q.D === this.on.D).length > 1 ? ', vozeň ' + this.on.d : ''); E.querySelector('.nab').textContent = t; E.querySelector('.co').textContent = this.ciel_ || '';
  }
  /** na čo hlaveň práve mieri */
  naCo() { const P = new THREE.Vector3(), D = new THREE.Vector3(); this.ustie(this.on.z, P, D); const n = this.narazi(P, V3.copy(P).addScaledVector(D, 1200).clone(), this.K.id), d = n && Math.round(n.P.distanceTo(P) / 10) * 10; if (!n) return ''; if (n.ciel) return `Terč, ${d} m`; if (n.id) { const s = this.cvic ? { ok: true } : this.h.nic().smie(n.id); return s.ok ? `Vlak, ${d} m` + (s.ostava ? `, môžeš zničiť ešte ${s.ostava}` : '') : s.preco; } return n.dom ? 'V ceste je budova' : ''; }

  krok(dt) {
    const { S } = this.h, w = this.on, noc = this.h.noc(); if (this.tN > 0) { const bolo = this.tN; this.tN = Math.max(0, this.tN - dt); if (bolo > 1.3 && this.tN <= 1.3 && w && this.naboje() > 0 && this.h.snd.nabitie) this.h.snd.nabitie(); }
    if (w && (!S.run || S.havaria || S.start || !w.v.G.parent || (this.K.cudzi ? !this.kde() || this.kde().cudzi !== this.K.cudzi : Math.abs(S.v) > 0.3))) { if (S.run && !S.havaria && !this.K.cudzi) this.h.toast('Vlak sa pohol, vraciaš sa do rušňa.'); this.vstan(); }
    if (this.on) {
      const z = w.z, s = z.stav, m = z.medze, K = this.klav, r = (a, b) => (K.has(a) || K.has(b) ? 1 : 0), kr = 0.5 * this.fov / 38 * dt; let a = this.chce.a + (r('ArrowLeft', 'KeyA') - r('ArrowRight', 'KeyD')) * kr; if (m.otoc < 3.1) a = med(a, -m.otoc, m.otoc); this.chce.a = a; this.chce.z = med(this.chce.z + (r('ArrowUp', 'KeyW') - r('ArrowDown', 'KeyS')) * kr * 0.6, m.dole, m.hore); // veža sa otáča kľukou, za myšou dobieha
      s.a += med(this.chce.a - s.a, -w.D.otoc * dt, w.D.otoc * dt); s.z += med(this.chce.z - s.z, -w.D.dvih * dt, w.D.dvih * dt); s.spat = Math.max(0, s.spat - dt * 0.35); z.nastav(); const u = this.el.querySelector('.pas u'); u.style.width = (100 * (1 - this.tN / Math.max(0.1, this.pauza()))).toFixed(0) + '%'; this.el.querySelector('.ohen').disabled = this.tN > 0; this.tC = (this.tC || 0) - dt; if (this.tC <= 0) { this.tC = 0.25; this.ciel_ = this.naCo(); this.kresli(); }
    }
    if (this.cvic && !S.run) this.cvicne(0); // cvičné náboje neprežijú koniec jazdy
    if (this.ziv) for (const z of this.ziv) { z.stav.spat = Math.max(0, z.stav.spat - dt * 0.35); z.nastav(); if (!z.stav.spat) this.ziv.delete(z); }
    for (let i = this.S.length - 1; i >= 0; i--) { const s = this.S[i], a = s.p.clone(); s.t += dt; s.v.y -= G * dt; s.p.addScaledVector(s.v, dt); const n = this.narazi(a, s.p, s.od); if (n || s.t > LET) { this.h.scene.remove(s.m); this.S.splice(i, 1); if (n) this.dopad(s, n); continue; } s.m.position.copy(s.p); s.m.quaternion.setFromUnitVectors(V1.set(0, 0, 1), V2.copy(s.v).normalize()); }
    this.ob.krok(dt, noc); this.tM -= dt; if (this.tM <= 0) { this.tM = 0.4; const K = !this.on && S.run && !S.havaria && !S.start && this.kde(), je = !!K && this.h.volno() && this.zbrane(K.V).length > 0 && (K.cudzi || (Math.abs(S.v) < 0.05 && (S.view === 0 || S.view === 1))); if (this.b.hidden === je) this.b.hidden = !je; }
  }
}
