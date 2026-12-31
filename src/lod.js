// Loď na Liptovskej Mare naživo: pláva okolo jazera po celý rok, vidno ju z vlaku aj z brehu. Lístok sa kupuje v stanici Liptovské Vlachy (includes/lod.php), cestujúci s ním nastúpi, chodí po palube, sadne si a na móle vystúpi.
// Trasa a čas sú v src/lod-plavba.js, model a móla v src/lod-model.js.
import * as THREE from 'three';
import { REF, KX, KY, HLADINA, MOLA, bod, smer, plavba, kedy, naSvet, doLode } from './lod-plavba.js';
import { LodModel, PALUBA, SEDADLA, OBSADENE, BRANA, volno, molo, MOLO, LAVKA } from './lod-model.js';
import { sprievodca, Ludia } from './modely/vagony/ludia.js';
import { HV } from './modely/vagony/materialy.js';
import { civil } from './spoluhraci.js';
import { textMat } from './world.js';
import { Potvrdenie } from './potvrdenie.js';

export const STANICA = 'Liptovské Vlachy';
const VIDNO = 6000, MOLO_D = 2500, OKO = 1.62, stred = (x, a, b) => Math.max(a, Math.min(b, x)), uhol = (a) => Math.atan2(Math.sin(a), Math.cos(a)), kam = (x, z) => Math.atan2(-x, -z);
const min = (s) => { const m = Math.round(s / 60); return m < 1 ? 'o chvíľu' : m < 60 ? `o ${m} min` : 'o hodinu'; };

/** hráč na palube; správa sa ako auto hráča (peso.auto) */
export class NaPalube {
  constructor(l) { Object.assign(this, { l, h: l.h, x: 1.9, z: BRANA, sed: -1, von3: 0, dl: 26, a: l.T.a, pa: 0, pf: 0, pw: 0, pt: 0, tP: 1 }); this.T = l.T; const u = this.h.uid || 0, f = (this.fig = sprievodca(HV, { ...civil(u), prazdne: 1 })), L = new Ludia(77); L.sedi(0, 0, 0, 0, 'nic', { ...civil(u) }); this.sf = new THREE.Mesh(L.build(), HV); l.M.lod.add(f, this.sf); }
  uprac() { for (const o of [this.fig, this.sf]) { o.removeFromParent(); o.traverse((m) => { if (m.isMesh) m.geometry.dispose(); }); } this.h.volby.ukaz('lod', null); }
  dnu() { return !this.von3; }
  vidno() { return false; }
  /** voľné miesto na sedenie pri hráčovi */
  priSed() { let n = -1, m = 1.2; SEDADLA.forEach(([x, z], i) => { if (this.l.den && OBSADENE.has(i)) return; const d = Math.hypot(x - this.x, z - this.z); if (d < m) { m = d; n = i; } }); return n; }
  priBrane() { return this.l.J.mol >= 0 && Math.hypot(this.x - 1.9, this.z - BRANA) < 1.6; }
  sadni() { const i = this.priSed(); if (i < 0) return; this.sed = i; this.tP = 1; }
  vstan() { this.sed = -1; this.tP = 1; }
  /** jeden kláves na všetko: vstať, vystúpiť, sadnúť si */
  von() { if (this.sed >= 0) this.vstan(); else if (this.priBrane()) this.l.vystup(); else if (this.priSed() >= 0) this.sadni(); else this.h.toast(this.l.J.mol >= 0 ? 'Vystúpiš bránou na pravom boku, hneď za kormidlovňou.' : 'Vystúpiš na najbližšom móle.'); }
  popis() { return ['Loď Liptovská Mara', this.sed >= 0 ? 'Vstať' : this.priBrane() ? 'Vystúpiť' : this.priSed() >= 0 ? 'Sadnúť si' : '']; }
  pohlad() { this.von3 = this.von3 ? 0 : 1; this.h.toast(this.von3 ? 'Pohľad na loď zvonku.' : 'Pohľad z paluby.'); }
  priblizenie(k) { if (!this.von3) return false; this.dl = stred(this.dl * k, 12, 90); return true; }
  krok(dt, f, r) {
    const { l, T } = this, { look } = this.h, p = this.h.peso(), da = uhol(T.a - this.a); this.a = T.a; look.yaw += da; if (this.sed >= 0 && (f || r)) this.vstan(); let mv = 0; // loď sa otáča aj s tým, kto na nej stojí
    if (this.sed < 0 && (f || r)) { const n = Math.min(1, Math.hypot(f, r)) / Math.hypot(f, r), v = 1.7 * dt * n, y = look.yaw - T.a, s = Math.sin(y), k = Math.cos(y), dx = (-s * f + k * r) * v, dz = (-k * f - s * r) * v; for (const [a, b] of [[dx, dz], [dx, 0], [0, dz]]) if ((a || b) && volno(this.x + a, this.z + b)) { this.x += a; this.z += b; mv = Math.hypot(a, b); this.pa += uhol(kam(a, b) - this.pa) * Math.min(1, dt * 10); break; } }
    const S = this.sed >= 0 ? SEDADLA[this.sed] : null, [X, Z] = S ? naSvet(T, S[0], S[1]) : naSvet(T, this.x, this.z), y = T.y + PALUBA; Object.assign(p, { x: X, y, z: Z, oko: y, px: X, pz: Z, vy: 0, way: null });
    this.pf += mv * 4.2; this.pw += ((mv ? 1 : 0) - this.pw) * Math.min(1, dt * 9); this.pt += dt; this.fig.visible = !!this.von3 && !S; this.sf.visible = !!this.von3 && !!S; if (this.fig.visible) { this.fig.position.set(this.x, PALUBA, this.z); this.fig.rotation.y = this.pa; this.fig.userData.hyb(this.pf, this.pw, this.pt); } if (S) { this.sf.position.set(S[0], PALUBA, S[1]); this.sf.rotation.y = S[2]; }
    if ((this.tP += dt) > 0.3) { this.tP = 0; this.panel(); } if (l.J.mol >= 0 && !l.plati()) l.vystup('Lístok na loď sa skončil, vystúpil si na móle.');
  }
  kamera(cam) {
    const { T } = this, { look, land } = this.h, cp = Math.cos(look.pitch), fx = -Math.sin(look.yaw) * cp, fy = Math.sin(look.pitch), fz = -Math.cos(look.yaw) * cp; cam.rotation.order = 'YXZ'; cam.rotation.set(look.pitch, look.yaw, 0);
    if (this.von3) { const d = this.dl, x = T.x - fx * d, z = T.z - fz * d, m = land.t && land.at(x, z); cam.position.set(x, Math.max(T.y + 2 - fy * d, (m ? m[0] : T.y) + 1), z); return; }
    const S = this.sed >= 0 ? SEDADLA[this.sed] : null, q = this._q || (this._q = new THREE.Vector3()); q.set(S ? S[0] : this.x, PALUBA + (S ? 1.2 : OKO), S ? S[1] : this.z); const G = this.l.M.lod; G.updateWorldMatrix(true, false); G.localToWorld(q); cam.position.copy(q);
  }
  panel() {
    const { l } = this, J = l.J, n = MOLA[J.dalej].n, t = this.h.touch, V = []; if (J.mol >= 0) V.push({ t: 'Vystúpiť na mólo', main: J.zost < 60 ? 1 : 0, f: () => l.vystup() }); if (this.sed >= 0) V.push({ t: 'Vstať', f: () => this.vstan() }); else if (this.priSed() >= 0) V.push({ t: 'Sadnúť si', f: () => this.sadni() }); V.push({ t: this.von3 ? 'Pohľad z paluby' : 'Pozrieť loď zvonku', f: () => this.pohlad() }, { t: `Späť na stanicu ${STANICA}`, f: () => l.naStanicu() });
    this.h.volby.ukaz('lod', { nadpis: 'Loď Liptovská Mara', pod: l.plati() ? `lístok platí ${l.zostava()}` : 'lístok sa skončil', text: J.mol >= 0 ? `<b>Teraz:</b> Loď stojí pri móle ${n}. Odchádza ${min(J.zost)}, môžeš vystúpiť alebo ísť ďalej.` : `<b>Teraz:</b> Prejdi sa po palube ${t ? 'kruhom vľavo dole' : 'klávesmi W A S D'} alebo si sadni. Mólo ${n} ${J.zost < 45 ? 'je hneď pred tebou' : 'bude ' + min(J.zost)}.`, volby: V });
  }
}

export class Lod {
  /** h = rozhranie šoféra z main.js a cas() = spoločný čas servera, api(b) = akcia hry, ucet() = eurá hráča, noc() 0 až 1 */
  constructor(h) { Object.assign(this, { h, P: null, M: null, J: plavba(0), T: { x: 0, y: 0, z: 0, a: 0, v: 0 }, t: 0, D: [], do: 0, eur: 12, hod: 2, info: 0, pan: 0, stal: -2 }); }
  svet([E, N]) { const { net } = this.h; return [net.X((REF[0] + E / KX) * 1e7), net.Z((REF[1] + N / KY) * 1e7)]; }
  // ------------------------------------------------------------ lístok
  plati() { return this.do > Date.now(); }
  zostava() { const m = Math.ceil(Math.max(0, this.do - Date.now()) / 60000); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : m + ' min'; }
  prijmi(r) { this.do = Date.now() + (r.zost || 0); this.eur = r.eur ?? this.eur; this.hod = r.hod ?? this.hod; this.info = 1; }
  async zisti() { if (this.info || this.pyta || !this.h.uid) return; this.pyta = 1; try { this.prijmi(await this.h.api({ akcia: 'lodlistok' })); } catch { this.info = 1; /* cenu a platnosť overí server pri kúpe */ } finally { this.pyta = 0; } }
  async kup() {
    const { h } = this; if (this.kupuje) return false; this.kupuje = 1;
    try {
      if (!this.vStanici()) { h.toast(`Lístok na loď sa predáva v stanici ${STANICA}.`); return false; } if (!this.pt) { const O = document.createElement('div'); O.className = 'mt-md mt-ptl'; h.app.append(O); this.pt = new Potvrdenie(O, h.esc, () => h.ucet()); }
      h.odomkni(); if (!await this.pt.pytaj({ co: 'kúpiť', n: 'Lístok na loď Liptovská Mara', eur: -this.eur, t: `Platí ${this.hod} hodiny, celý okruh okolo jazera trvá hodinu. Lístok na vlak zostáva zvlášť.` })) return false;
      this.prijmi(await h.api({ akcia: 'lodlistok', kup: 1 })); h.toast(`Máš lístok na loď Liptovská Mara, platí ${this.zostava()}. Na mólo ťa zavedie tlačidlo v paneli.`, 'ok'); return true;
    } catch (e) { h.toast(h.esc(e.message || 'Lístok sa nepodarilo kúpiť.'), 'bad'); return false; } finally { this.kupuje = 0; h.zmena(); }
  }
  stanica() { return (this.sta ||= this.h.net.stations.findIndex((s) => s.name === STANICA)); }
  vStanici() { const p = this.h.peso(), s = this.h.net.stations && this.h.net.stations[this.stanica()]; return !!(s && p.on && !p.vo && !p.auto && Math.hypot(s.x - p.x, s.z - p.z) < 500); }
  /** tlačidlo do panela cestujúceho v stanici Liptovské Vlachy */
  tlacidlo() { if (!this.h.S.cest || !this.h.uid || !this.vStanici()) return null; this.zisti(); return this.plati() ? { t: 'Na mólo k lodi', f: () => this.naMolo(0) } : { t: `Lístok na loď po Liptovskej Mare, ${this.eur} €`, f: () => this.kup() }; }
  /** riadok do telefónu */
  html() { if (!this.tlacidlo()) return ''; const m = this.plati(), k = kedy(this.h.cas(), 0); return `<h4>Loď</h4><button type="button" class="od cas" data-lod><b>${m ? 'Mólo' : '1 h'}</b><span><b>${m ? 'Na mólo k lodi' : 'Plavba okolo Liptovskej Mary'}</b><small>${m ? `Lístok platí ešte ${this.zostava()}.` : `Lístok platí ${this.hod} hodiny.`} ${k ? `Loď pripláva ${min(k)}.` : 'Loď práve stojí pri móle.'}</small></span><em>${m ? '' : this.eur + ' €'}</em></button>`; }
  klik() { return this.plati() ? this.naMolo(0) : this.kup(); }

  // ------------------------------------------------------------ móla
  miesta() { const { net } = this.h; if (!net.raw) return false; if (this.raw === net.raw) return true; this.raw = net.raw; /* nový počiatok krajiny */ for (const d of this.D) this.zmaz(d); this.T.y = 0; this.D = MOLA.map((m, i) => { const [x, z] = this.svet(bod(m.s)); return { i, n: m.n, T: { x, z, a: smer(m.s), y: HLADINA - net.raw.h0 }, G: null, dl: [] }; }); return true; }
  hladina(x, z, y) { const { land } = this.h, m = land.t && land.at(x, z); return m && m[2] > 140 ? m[0] : y; }
  /** mólo sa stavia, až keď je známy breh, aby lávka siahala presne naň */
  postav(d) {
    const { land, scene, world } = this.h, T = d.T; if (!land.at(T.x, T.z)) return; T.y = this.hladina(T.x, T.z, T.y); let L = 0; for (let e = 4; e <= 70; e += 0.5) { const [x, z] = naSvet(T, MOLO.x1 + e, 0), m = land.at(x, z); if (!m) return; if (m[2] < 140 && m[0] > T.y + MOLO.y - 0.35) { L = e + 1.5; break; } } L ||= 30;
    d.L = L; const G = (d.G = new THREE.Group()), mt = new THREE.Mesh(molo(L), (this.mm ||= new THREE.MeshLambertMaterial({ vertexColors: true }))); mt.castShadow = mt.receiveShadow = true; G.add(mt); this.tm ||= textMat('LOĎ LIPTOVSKÁ MARA', { bg: '#1f4fa8', w: 1024, h: 260 }); for (const s of [-1, 1]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.42), this.tm); q.position.set(MOLO.x1 - 0.35 + s * 0.045, MOLO.y + 2.2, -3); q.rotation.y = s * Math.PI / 2; G.add(q); } G.position.set(T.x, T.y, T.z); G.rotation.y = T.a; scene.add(G);
    const ux = Math.cos(T.a), uz = -Math.sin(T.a), y = T.y + MOLO.y; d.dl = [{ ob: [T.x, T.z, ux, uz, MOLO.x0, MOLO.x1, MOLO.z0, MOLO.z1], y }, { ob: [T.x, T.z, ux, uz, MOLO.x1 - 0.1, MOLO.x1 + L, -LAVKA / 2, LAVKA / 2], y }]; world.dlazby.push(...d.dl);
  }
  zmaz(d) { if (!d.G) return; this.h.scene.remove(d.G); d.G.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); d.G = null; const W = this.h.world; W.dlazby = W.dlazby.filter((q) => !d.dl.includes(q)); d.dl = []; }
  /** mólo, na ktorom alebo pri ktorom hráč stojí */
  priMole(r = 90) { const p = this.h.peso(); return p.on && !p.vo && !p.auto ? this.D.find((d) => Math.hypot(p.x - d.T.x, p.z - d.T.z) < r) : null; }

  // ------------------------------------------------------------ presuny hráča
  naDosku(d, x = 3.9, z = BRANA) { const p = this.h.peso(), [X, Z] = naSvet(d.T, x, z), y = d.T.y + MOLO.y; Object.assign(p, { x: X, z: Z, y, oko: y, px: X, pz: Z, vy: 0, tri: null, L: [], dk: 0.8, drzY: 0 }); this.h.look.yaw = d.T.a + Math.PI / 2; this.h.look.pitch = -0.06; p.pa = this.h.look.yaw; }
  /** zo stanice na mólo, asi 2 km po ceste; hráč sa tam ocitne hneď */
  async naMolo(i) {
    const { h } = this, d = this.D[i]; if (this.ide || !d) return; this.ide = 1; h.toast('Ideš na mólo k lodi…');
    try { const { net } = h, r = net.raw, [x, z] = naSvet(d.T, 3.9, BRANA); await h.presunBod(r.lon + x / r.kx, r.lat - z / r.ky); const p = h.peso(); for (let k = 0; k < 250 && p.on && !p.auto && !d.G; k++) { p.y = p.oko = d.T.y + MOLO.y; p.vy = 0; p.drzY = 1; await new Promise((q) => setTimeout(q, 100)); } p.drzY = 0; if (p.on && !p.auto) { if (!d.G) throw new Error('Jazero sa nepodarilo načítať, skús to znova.'); this.naDosku(d); this.pan = 1; const on = h.online(); if (on) on.skor(); } } catch (e) { h.toast(h.esc(e.message || 'Na mólo sa nepodarilo dostať, skús to znova.'), 'bad'); this.ide = 0; await this.naStanicu(); } finally { this.ide = 0; }
  }
  async naStanicu() { if (this.ide) return; this.ide = 1; if (this.P) { const T = this.T; this.koniec(); const p = this.h.peso(); p.y = p.oko = T.y; } this.h.volby.ukaz('lod', null); try { await this.h.presun(this.stanica()); this.h.toast(`Si späť v stanici ${STANICA}.`, 'ok'); } catch { this.h.toast('Stanicu sa nepodarilo načítať, skús to znova.', 'bad'); } finally { this.ide = 0; } }
  nastup() {
    const p = this.h.peso(), d = this.priMole(); if (this.P || !d || !this.M) return null; if (!this.plati()) { this.h.toast(`Na loď treba lístok, kúpiš si ho v stanici ${STANICA}.`, 'bad'); return null; } this.P = p.auto = new NaPalube(this); this.h.look.yaw = this.T.a; this.h.look.pitch = -0.05; this.h.zmena(); const on = this.h.online(); if (on) on.skor(); return this.P;
  }
  vystup(t = 'Vystúpil si na mólo.') { const i = this.J.mol; if (!this.P) return; const d = this.D[i]; if (i < 0 || !d) return void this.h.toast('Vystúpiť môžeš, až keď loď stojí pri móle.'); if (!d.G) this.postav(d); this.koniec(); this.naDosku(d, 3.6); this.h.toast(t, 'ok'); }
  koniec() { const p = this.h.peso(); if (!this.P) return; this.P.uprac(); this.P = p.auto = null; p.way = null; this.h.zmena(); const on = this.h.online(); if (on) on.skor(); }
  /** loď, na ktorú sa dá z tohto miesta nastúpiť (kláves E) */
  pri(x, z, y) { if (this.P || this.J.mol < 0 || !this.M || !this.plati()) return null; const [a, b] = doLode(this.T, x, z); return a > 2 && a < 4.6 && Math.abs(b - BRANA) < 2.4 && Math.abs(y - this.T.y - MOLO.y) < 1 ? { meno: 'Loď Liptovská Mara', co: 'Nastúpiť', vojdi: () => this.nastup() } : null; }
  /** panel pre toho, kto stojí pri móle */
  pesi() {
    const d = !this.ide && this.h.S.run && this.h.S.cest && !this.h.zamknute() && this.priMole(); if (!d) { if (this.pan) { this.pan = 0; if (!this.P) this.h.volby.ukaz('lod', null); } return; } this.pan = 1; this.zisti(); const m = this.plati(), k = kedy(this.h.cas(), d.i), tu = !k, spat = { t: `Späť na stanicu ${STANICA}`, f: () => this.naStanicu() };
    this.h.volby.ukaz('lod', { nadpis: 'Mólo ' + d.n, pod: m ? `lístok platí ${this.zostava()}` : 'bez lístka', text: !m ? `<b>Teraz:</b> Lístok na loď si kúpiš v stanici ${STANICA}.` : tu ? `<b>Teraz:</b> Loď stojí pri móle, nastúp. Odchádza ${min(this.J.zost)}.` : `<b>Teraz:</b> Loď pripláva ${min(k)}. Počkaj na ňu, alebo nastúp hneď tam, kde práve pláva.`, volby: [...(m ? [{ t: tu ? 'Nastúpiť na loď' : 'Nastúpiť hneď', main: 1, f: () => this.nastup() }] : []), ...(d.G && !this.h.world.dlazby.some((q) => d.dl.includes(q) && this.naDoske(q)) ? [{ t: 'Prejsť na mólo', f: () => this.naDosku(d) }] : []), spat] });
  }
  naDoske({ ob: [X, Z, ux, uz, a, b, c, e], y }) { const p = this.h.peso(), dx = p.x - X, dz = p.z - Z, u = dx * ux + dz * uz, w = -dx * uz + dz * ux; return u > a && u < b && w > c && w < e && Math.abs(p.y - y) < 0.6; }

  // ------------------------------------------------------------ zvuk
  zvuk(d, dt) {
    const { snd } = this.h, c = snd.c, zap = c && snd.out && c.state !== 'closed' && d < 260 && this.h.S.run; if (!zap) { if (this.Z) { const Z = this.Z; this.Z = null; if (Z.c.state !== 'closed') { Z.g.gain.setTargetAtTime(0, Z.c.currentTime, 0.2); Z.o.stop(Z.c.currentTime + 1); Z.o2.stop(Z.c.currentTime + 1); } } return; }
    if (this.Z && this.Z.c !== c) this.Z = null; if (!this.Z) { const o = c.createOscillator(), o2 = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o2.type = 'triangle'; f.type = 'lowpass'; f.frequency.value = 170; g.gain.value = 0; o.connect(f); o2.connect(f); f.connect(g); g.connect(snd.out); o.start(); o2.start(); this.Z = { c, o, o2, f, g }; }
    if ((this.tZ = (this.tZ || 0) - dt) > 0) return; this.tZ = 0.15; const Z = this.Z, t = c.currentTime, k = Math.min(1, this.T.v / 5), hz = 27 + 17 * k; Z.o.frequency.setTargetAtTime(hz, t, 0.4); Z.o2.frequency.setTargetAtTime(hz * 2.02, t, 0.4); Z.g.gain.setTargetAtTime((0.03 + 0.035 * k) * Math.max(0, 1 - d / 260) ** 2, t, 0.25);
  }
  /** krátke zahúkanie pri odchode od móla */
  hukac(d) { const { snd } = this.h, c = snd.c; if (!c || !snd.out || c.state !== 'running' || d > 700) return; const g = c.createGain(), t = c.currentTime, k = 0.09 * (1 - d / 700) ** 1.5; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(k, t + 0.08); g.gain.setValueAtTime(k, t + 1); g.gain.linearRampToValueAtTime(0, t + 1.3); g.connect(snd.out); for (const f of [233, 294]) { const o = c.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.connect(g); o.start(t); o.stop(t + 1.4); } setTimeout(() => g.disconnect(), 1700); }

  // ------------------------------------------------------------ každý snímok
  poloha(t) { const J = plavba(t), [x, z] = this.svet(bod(J.s)); return { J, x, z, a: smer(J.s) }; }
  krok(dt, noc = 0) {
    const { center, S, world } = this.h; if (!this.miesta()) return; if (!S.run && this.P) this.koniec(); const t = this.h.cas(), q = this.poloha(t), T = this.T; this.J = q.J; const y0 = HLADINA - this.h.net.raw.h0; T.y ||= y0; T.x = q.x; T.z = q.z; T.a = q.a; T.v = q.J.v; T.y += (this.hladina(T.x, T.z, y0) - T.y) * Math.min(1, dt * 2);
    const d = Math.hypot(T.x - center.x, T.z - center.z), vid = d < VIDNO || !!this.P || (this.pan && !!this.priMole()); if (this.stal >= 0 && q.J.mol < 0) this.hukac(d); this.stal = q.J.mol;
    if (vid) { this.M ||= new LodModel(this.h.scene); const h = new Date(t * 1000).getHours(); this.den = h >= 7 && h < 21; this.M.daj(T, t % 100000, noc, this.den); } else if (this.M) this.M.skry(); this.zvuk(d, dt);
    if ((this.t -= dt) > 0) return; this.t = 0.5; for (const m of this.D) { const D = Math.hypot(center.x - m.T.x, center.z - m.T.z); if (!m.G && D < MOLO_D) this.postav(m); else if (m.G && D > MOLO_D + 600) this.zmaz(m); else if (m.G && !world.dlazby.includes(m.dl[0])) world.dlazby.push(...m.dl); } if (!this.P) this.pesi();
  }
  /** hráč g, ktorý pred vek sekundami poslal polohu X, Z: stojí na lodi? Vráti jeho terajšie miesto vo svete { x, y, z } alebo null */
  cudzi(g, X, Z, vek) { if (!this.M || !this.M.G.visible || Math.hypot(X - this.T.x, Z - this.T.z) > 200) return null; const [a, b] = doLode(this.poloha(this.h.cas() - vek), X, Z); if (Math.abs(a) > 2.7 || Math.abs(b) > 22) return null; const l = g.naLodi && performance.now() - g.naLodi[2] < 3000 ? g.naLodi : [a, b, 0], A = l[0] + (stred(a, -2, 2) - l[0]) * 0.06, B = l[1] + (stred(b, -6.8, 7.8) - l[1]) * 0.06; g.naLodi = [A, B, performance.now()]; /* čas správy nie je presný, preto sa miesto na palube mení plynulo */ const [x, z] = naSvet(this.T, A, B); return { x, z, y: this.T.y + PALUBA }; }
}
