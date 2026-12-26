// Depo: hala, v ktorej si každý hráč prezrie rušeň a vozne, vojde do kabíny a nafarbí si rušeň. Správca tu upravuje modely.
import { draha } from './brzda.js';
import { KAT_RUSNE, KAT_VOZNE, katRusna, katVozna, moznosti, prepinac, skupiny } from './kategorie.js';
import * as THREE from 'three';
import { RUSNE } from './modely/rusne/index.js';
import { VAGONY } from './modely/vagony/index.js';
import { Vlak, PODLAHA, paletaVozna, premalujVozen } from './vlak.js';
import { hala, smie, HALA } from './hala.js';
import { farbyRusna, nafarbi, hex } from './farby.js';
import { celkom, prejdi, rozloz, dielSek } from './dvojica.js';
import { postupHtml } from './start.js';
import { POLIA, model, pouzi, povodne } from './upravy-modelov.js';

const VZORY = [['ZSSK', null], ['Modrý', { hlavna: '#1d4f91', kabina: '#8fa3b5' }], ['Zelený', { hlavna: '#2c6b3f', pas: '#e8dfb8', kabina: '#d9cf9f' }], ['Žltý', { hlavna: '#e0a315', pas: '#20344f', kabina: '#e0a315', ram: '#20344f' }], ['Čierny', { hlavna: '#22262a', pas: '#c8322a', kabina: '#3b4043', ram: '#22262a' }], ['Retro', { hlavna: '#b3151b', pas: '#f0e6cc', kabina: '#b3151b', ram: '#8e1116' }]];
const LX = HALA.kol[1], VX = HALA.kol[2], VZ = 4.2, LZ = 1.6, CELO = -14; // jednotky z viacerých dielov stoja celé, čelom kúsok za bránou
const CHODZA = { KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyQ: 'u', KeyE: 'd' };

export class Depo {
  /** h = { app, renderer, cam, cabCam, svetla, esc, store, touch, cfg, model(), cab(), rusen(id), farby(), ulozFarby(f), jazdit(), menu(), zmenene(id) } */
  constructor(h) { this.h = h; this.otv = false; this.dr = new Set(); this.P = { x: 5.6, y: 2.6, z: -13.5, yaw: 0, pitch: 0 }; this.vnutri = null; this.voz = ''; this.html(); }

  // ---------------------------------------------------------------- scéna
  postav() {
    const s = this.scene = new THREE.Scene(), R = this.h.renderer; s.background = new THREE.Color(0xbcd6e6); s.fog = new THREE.Fog(0xbcd6e6, 90, 620);
    const H = hala(); s.add(H.G); this.hemi = new THREE.HemisphereLight(0xf2f7ff, 0x8a8375, 1.15); s.add(this.hemi);
    const d = this.slnko = new THREE.DirectionalLight(0xfff1d8, 2.6); d.position.set(-26, 38, -52); d.target.position.set(0, 0, -2); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -34, right: 34, top: 30, bottom: -30, near: 10, far: 130 }); d.shadow.bias = -0.0006; d.shadow.normalBias = 0.04; s.add(d, d.target);
    this.lampy = [-9, 7, 23].flatMap((z) => [-5.25, 5.25].map((x) => { const l = new THREE.PointLight(0xffe6bd, z < 20 ? 62 : 0, 26, 1.6); l.position.set(x, 6.5, z); s.add(l); return l; }));
    const pm = new THREE.PMREMGenerator(R), t = pm.fromScene(s, 0.03, 0.5, 400); s.environment = t.texture; s.environmentIntensity = 0.55; pm.dispose(); this.hemi.intensity = 0.75;
    this.gL = new THREE.Group(); this.gL.position.set(LX, 0, LZ); this.gV = new THREE.Group(); this.gV.position.set(VX, 0, VZ); s.add(this.gL, this.gV); this.vlak = new Vlak(this.gV, null);
  }
  /** rušeň podľa výberu hry, svetlá bez reflektorov */
  rusen() {
    this.gL.clear(); const m = this.h.model(), L = this.L = m.exterier(); rozloz(L, m.spec, L.par ? CELO - LZ + m.spec.len / 2 : 0); const zc = L.body.position.z + LZ - m.spec.len / 2; this.rozsah = [zc, zc + celkom(m.spec)]; this.gL.add(L.body, ...L.bogies); if (L.zberac) L.zberac(0); L.lamps.forEach((l, k) => { l.white.visible = !k; l.red.visible = !!k; }); for (const o of [L.body, ...(L.par ? [L.par.body] : [])]) o.traverse((q) => { if (q.isMesh) q.receiveShadow = true; }); nafarbi(L, m, this.h.farby());
  }
  vozen() { const id = this.voz; this.vlak.set(id && VAGONY[id] ? [id] : [], { len: 0, bogie: 0, mass: 0, brake: 0 }); const w = this.vlak.voz[0]; if (w) w.B.forEach((b, k) => b.position.set(0, 0, (k ? 1 : -1) * w.z.bogie)); }
  otvor() {
    if (this.otv) return; if (!this.scene) this.postav(); this.rusen(); this.vozen(); this.otv = true; this.el.hidden = false; this.h.app.classList.add('mt-vdepe'); this.von(); Object.assign(this.P, { x: 5.6, y: 2.7, z: -13.6, yaw: 2.74, pitch: -0.04 }); this.dr.clear(); this.obsah();
  }
  zavri() { if (!this.otv) return; this.otv = false; this.el.hidden = true; this.h.app.classList.remove('mt-vdepe'); this.dr.clear(); this.vnutri = null; }

  // ---------------------------------------------------------------- kabína a vozeň
  /** L: vojsť do najbližšieho vozidla alebo vystúpiť */
  vstup(co) {
    if (this.vnutri) return this.von(true); const w = this.vlak.voz[0], ide = w && !w.t.m.nakl, dV = Math.max(Math.abs(this.P.x - VX), Math.abs(this.P.z - VZ) - 12), [zA, zB] = this.rozsah, dL = Math.max(Math.abs(this.P.x - LX), zA - this.P.z, this.P.z - zB), kam = co || (ide && dV < dL ? 'vozen' : 'rusen');
    this.pred = { ...this.P }; if (kam === 'vozen') { if (!ide) return this.sprava('Do nákladného vozňa sa vojsť nedá.'); this.vlak.vstup(1); this.K = { x: 0, z: -11.1, yaw: Math.PI, pitch: -0.05 }; this.vnutri = 'vozen'; } else { const p = this.h.cab().standAt[0]; if (this.h.cab().dvojity) this.h.cab().nastavSek(0); this.K = { x: p.x, z: p.z, yaw: 0, pitch: -0.12 }; this.vnutri = 'rusen'; if (this.h.cab().dvojity && !co && this.P.z > (zA + zB) / 2) this.druhe(); /* pri zadnom konci do zadnej kabíny */ else this.panel(); }
    this.tip(); this.znacky();
  }
  von(spat) { if (this.vnutri === 'vozen') this.vlak.vstup(0); this.vnutri = null; if (spat && this.pred) Object.assign(this.P, this.pred); this.tip(); this.znacky(); }
  /** V: druhé stanovište */
  druhe() { if (this.vnutri !== 'rusen') { this.vstup('rusen'); if (this.vnutri !== 'rusen') return; } const c = this.h.cab(), i = c.dvojity ? (c.sek ? 0 : 1) : this.K.z < (c.os || 0) ? 1 : 0, p = c.standAt[i]; if (c.dvojity) c.nastavSek(i); this.K = { x: p.x, z: p.z, yaw: c.seats[i].yaw, pitch: -0.12 }; this.panel(); }
  panel() { this.h.cab().panel({ time: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }), dir: 'VPRED', zap: true, st: 'Depo', kv: 0, i1: 0, v: 0, kn: 0, pipe: 5, cyl: 3.8, power: 0, brake: 0, km: 0, lim: 5, sd: '', gr: 'Rovina', sed: this.h.cab().dvojity ? this.h.cab().sek : this.K.z < (this.h.cab().os || 0) ? 0 : 1 }, 0); }

  // ---------------------------------------------------------------- každý snímok
  krok(dt) {
    dt = Math.min(dt, 0.1); const D = this.dr, o = (a, b) => (D.has(a) ? 1 : 0) - (D.has(b) ? 1 : 0), f = o('f', 'b'), r = o('r', 'l'), u = o('u', 'd'), V = this.vnutri, k = V ? this.K : this.P, sh = D.has('shift') ? 2.6 : 1, s = Math.sin(k.yaw), c = Math.cos(k.yaw);
    if (V) { const l = Math.hypot(f, r); if (l) { const v = 1.5 * Math.min(sh, 1.8) * dt / l, dx = (-s * f + c * r) * v, dz = (-c * f - s * r) * v, can = V === 'rusen' ? this.h.cab().can : (x, z) => Math.abs(z) < 11.45 && this.vlak.can(x, z); if (can(k.x + dx, k.z + dz)) { k.x += dx; k.z += dz; } else if (can(k.x + dx, k.z)) k.x += dx; else if (can(k.x, k.z + dz)) k.z += dz; if (V === 'rusen') { const n = prejdi(this.h.cab(), k.z); if (n !== null) k.z = n; } } } else {
      // lietanie smerom pohľadu, plynulý rozbeh
      const q = Math.cos(k.pitch), W = this.W || (this.W = [0, 0, 0]), n = Math.max(1, Math.hypot(f, r, u)), v = 5.2 * sh / n, C = [(-s * q * f + c * r) * v, (Math.sin(k.pitch) * f + u) * v, (-c * q * f - s * r) * v], a = 1 - Math.exp(-dt * 9);
      for (let i = 0; i < 3; i++) W[i] += (C[i] - W[i]) * a; ['x', 'y', 'z'].forEach((e, i) => { const n1 = { x: k.x, y: k.y, z: k.z }; n1[e] += W[i] * dt; if (smie(n1.x, n1.y, n1.z)) k[e] = n1[e]; else W[i] = 0; }); }
    if (this.vlak.osob) { this.h.cam.position.set(this.P.x, this.P.y, this.P.z); this.vlak.update(dt, this.h.cam, 0, V === 'vozen' ? { car: 1, x: k.x, z: k.z } : null); const w = this.vlak.voz[0]; for (const m of w.vnut) m.visible = true; }
  }
  /** hala je dlhá: tri rady lámp a tiene slnka idú po skokoch za kamerou, jas sa pritom mení plynule */
  osvetli(z) {
    z = Math.max(-1, Math.min(HALA.z1 - 12, z)); const r = Math.max(0, Math.round((z + 9) / 16) - 1); this.lampy.forEach((l, i) => { const y = -9 + 16 * (r + (i >> 1)); l.position.z = y; l.intensity = 62 * Math.max(0, Math.min(1, (24 - Math.abs(y - z)) / 12)); });
    const t = Math.max(-2, Math.min(HALA.z1 - 22, Math.round((z - 6) / 8) * 8 - 2)); if (this.slnko.target.position.z !== t) { this.slnko.position.z = t - 50; this.slnko.target.position.z = t; }
  }
  kresli() {
    const { renderer: R, cam, cabCam } = this.h, V = this.vnutri; cam.fov = V ? 64 : 58; this.L.body.visible = V !== 'rusen'; this.L.bogies.forEach((b) => { b.visible = V !== 'rusen'; }); const w = this.vlak.voz[0]; if (w) { w.G.visible = V !== 'vozen'; w.B.forEach((b) => { b.visible = V !== 'vozen'; }); }
    if (V) { const K = this.K, O = V === 'rusen' ? this.gL : this.gV; cabCam.fov = 64; const vk = V === 'rusen' && this.h.cab().vyska; cabCam.far = V === 'rusen' && this.h.cab().dvojity ? 170 : V === 'vozen' || vk ? 70 : 20; cabCam.position.set(K.x, V === 'rusen' ? this.h.cab().eyeStand + (vk ? vk(K.z, K.x) : 0) : PODLAHA + 1.66, K.z); cabCam.rotation.set(K.pitch, K.yaw, 0, 'YXZ'); cabCam.updateProjectionMatrix(); cam.position.copy(cabCam.position).add(O.position); if (V === 'rusen') { const o = dielSek(this.L, this.h.cab().sek).body.position; cam.position.x += o.x; cam.position.z += o.z; } cam.quaternion.copy(cabCam.quaternion); } else { cam.position.set(this.P.x, this.P.y, this.P.z); cam.rotation.set(this.P.pitch, this.P.yaw, 0, 'YXZ'); }
    this.osvetli(cam.position.z); cam.updateProjectionMatrix(); this.h.svetla(cam); R.clear(); R.render(this.scene, cam); if (!V) return; R.clearDepth();
    if (V === 'rusen') { const c = this.h.cab(); if (c.sklo) c.sklo.opacity = 1; c.hemi.color.set(0xeef3f5); c.hemi.intensity = 1.0; c.sun.color.set(0xfff1d8); c.sun.intensity = 0.7; c.sun.position.set(-2, 4, -4); c.lamp.forEach((l) => { l.intensity = 1.5; }); R.render(c.scene, cabCam); } else { const v = this.vlak; v.hemi.color.set(0xeef3f5); v.hemi.intensity = 1.25; v.sun.color.set(0xfff1d8); v.sun.intensity = 0.5; v.sun.position.set(-3, 5, -4); R.render(v.sc, cabCam); }
  }

  // ---------------------------------------------------------------- ovládanie a menu
  html() {
    const { app, touch } = this.h, E = this.el = document.createElement('div'); E.className = 'mt-depo'; E.hidden = true;
    E.innerHTML = `<div class="dp-pl"></div><button class="dp-m" type="button" aria-expanded="false" aria-controls="dp-panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>Menu depa</button><div class="dp-panel" id="dp-panel" hidden></div><p class="dp-tip"></p><p class="dp-spr" role="status"></p>${touch ? `<div class="dp-joy">${[['f', '▲', 'Dopredu'], ['l', '◄', 'Doľava'], ['r', '►', 'Doprava'], ['b', '▼', 'Dozadu']].map(([k, z, t]) => `<button type="button" data-d="${k}" class="d-${k}" aria-label="${t}">${z}</button>`).join('')}</div><div class="dp-hd"><button type="button" data-d="u" aria-label="Hore">Hore</button><button type="button" data-d="d" aria-label="Dole">Dole</button></div>` : ''}`;
    app.append(E); const q = (s) => E.querySelector(s); this.pn = q('.dp-panel'); this.bm = q('.dp-m'); this.tp = q('.dp-tip'); this.sp = q('.dp-spr');
    this.bm.onclick = () => this.menu(this.pn.hidden); const pl = q('.dp-pl'); let t = null;
    pl.addEventListener('pointerdown', (e) => { if (t) return; t = [e.pointerId, e.clientX, e.clientY]; pl.setPointerCapture(e.pointerId); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); });
    pl.addEventListener('pointermove', (e) => { if (!t || e.pointerId !== t[0]) return; const k = this.vnutri ? this.K : this.P; k.yaw += (e.clientX - t[1]) * 0.0036; k.pitch = Math.max(-1.35, Math.min(1.35, k.pitch + (e.clientY - t[2]) * 0.0032)); t[1] = e.clientX; t[2] = e.clientY; }); for (const n of ['pointerup', 'pointercancel']) pl.addEventListener(n, (e) => { if (t && e.pointerId === t[0]) t = null; });
    pl.addEventListener('contextmenu', (e) => e.preventDefault()); pl.addEventListener('wheel', (e) => { e.preventDefault(); if (this.vnutri) return; const k = this.P, d = e.deltaY > 0 ? -0.7 : 0.7, c = Math.cos(k.pitch), n = [k.x - Math.sin(k.yaw) * c * d, k.y + Math.sin(k.pitch) * d, k.z - Math.cos(k.yaw) * c * d]; if (smie(...n)) [k.x, k.y, k.z] = n; }, { passive: false });
    E.querySelectorAll('[data-d]').forEach((b) => { b.addEventListener('pointerdown', (e) => { e.preventDefault(); this.dr.add(b.dataset.d); }); for (const n of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(n, () => this.dr.delete(b.dataset.d)); });
    addEventListener('keydown', (e) => {
      if (!this.otv) return; if (e.code === 'F1') { e.preventDefault(); return this.tip(true); } if (e.code === 'Escape') { e.preventDefault(); return this.vnutri ? this.von(true) : this.pn.hidden ? this.h.menu() : this.menu(false); }
      if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test((e.target || {}).tagName)) return; if (/^Shift/.test(e.code)) return this.dr.add('shift'); const k = CHODZA[e.code]; if (k) { e.preventDefault(); this.dr.add(k); } else if (!e.repeat && e.code === 'KeyL') this.vstup(); else if (!e.repeat && e.code === 'KeyV') this.druhe();
    });
    addEventListener('keyup', (e) => { if (/^Shift/.test(e.code)) this.dr.delete('shift'); const k = CHODZA[e.code]; if (k) this.dr.delete(k); }); addEventListener('blur', () => this.dr.clear());
  }
  menu(o) { this.pn.hidden = !o; this.bm.setAttribute('aria-expanded', String(o)); this.el.classList.toggle('dp-otv', o); }
  tip() { this.tp.innerHTML = this.h.touch ? (this.vnutri ? 'Šípkami chodíš, ťahaním sa rozhliadaš.' : 'Šípkami lietaš, ťahaním sa rozhliadaš.') : this.vnutri ? `<b>W A S D</b> chodíš · <b>myš</b> ťahaním sa rozhliadaš${this.vnutri === 'rusen' ? ' · <b>V</b> druhé stanovište' : ''} · <b>L</b> von` : '<b>W A S D</b> lietaš · <b>Q</b> hore · <b>E</b> dole · <b>Shift</b> rýchlejšie · <b>myš</b> ťahaním sa rozhliadaš · <b>L</b> do kabíny · <b>V</b> druhé stanovište'; }
  sprava(t, zle) { this.sp.textContent = t; this.sp.className = 'dp-spr on' + (zle ? ' zle' : ''); clearTimeout(this.tS); this.tS = setTimeout(() => { this.sp.className = 'dp-spr'; }, 3200); }
  znacky() { const b = this.pn.querySelector('[data-a="kab"]'); if (b) b.textContent = this.vnutri ? 'Vystúpiť (L)' : 'Do kabíny (L)'; const v = this.pn.querySelector('[data-a="dov"]'); if (v) v.hidden = !this.voz || !VAGONY[this.voz] || !!VAGONY[this.voz].nakl; }
  obsah() {
    const { esc, cfg } = this.h, m = this.h.model(), s = m.spec, F = farbyRusna(m, this.h.farby()), P = this.pn, cis = (n, d = 0) => n.toLocaleString('sk-SK', { maximumFractionDigits: d }), vid = (v) => !v.udrzba || cfg.depoSprava, ST = this.h.store, LR = RUSNE.filter((r) => r === m || vid(r)), LV = Object.values(VAGONY).filter(vid);
    let kR = ST.get('katr', ''), kV = ST.get('katv', ''); if (kR && katRusna(m) !== kR) kR = ''; if (kV && this.voz && katVozna(VAGONY[this.voz]) !== kV) kV = ''; const SR = skupiny(LR, KAT_RUSNE, katRusna), SV = skupiny(LV, KAT_VOZNE, katVozna), len = (S, k) => S.filter((q) => !k || q[0] === k);
    P.innerHTML = `<h2>Rušeň</h2><div class="mt-kat" data-a="katr" role="group" aria-label="Kategória rušňov">${prepinac(SR, kR)}</div><select data-a="rusen" aria-label="Rušeň v depe">${moznosti(len(SR, kR), m.id, esc)}</select><p class="dp-p">${esc(m.popis)}</p>
      <table>${s.motor ? `<tr><th>Naftový motor</th><td>${cis(s.motor / 1000)} kW</td></tr>` : `<tr><th>Výkon</th><td>${cis(s.power / 1000)} kW</td></tr>`}<tr><th>Ťažná sila</th><td>${cis(s.force / 1000)} kN</td></tr><tr><th>Hmotnosť</th><td>${cis(s.mass / 1000, 1)} t</td></tr><tr><th>Brzdiaca hmotnosť</th><td>${cis(s.bv, 1)} t (${Math.round(s.bv * 1e5 / s.mass)} %)</td></tr><tr><th>Rýchlobrzda zo ${Math.min(s.vmax, 100)} km/h</th><td>asi ${cis(Math.round(draha(s, Math.min(s.vmax, 100)) / 10) * 10)} m</td></tr><tr><th>Najvyššia rýchlosť</th><td>${s.vmax} km/h</td></tr><tr><th>Dĺžka</th><td>${cis(celkom(s), 2)} m</td></tr></table>
      <div class="dp-g"><button type="button" data-a="kab">Do kabíny (L)</button><button type="button" data-a="druhe">Druhé stanovište (V)</button></div>
      ${postupHtml(m, esc)}<h2>Moja farba rušňa</h2><div class="dp-vz">${VZORY.map(([n, f], i) => { const z = farbyRusna(m, f); return `<button type="button" data-vz="${i}" title="${n}" aria-label="Náter ${n.toLowerCase()}"><i style="background:linear-gradient(${z.hlavna} 0 38%,${z.pas} 38% 62%,${z.hlavna} 62%)"></i>${n}</button>`; }).join('')}</div>
      <div class="dp-f">${(m.farby || []).map((f) => `<label>${esc(f.nazov)}<input type="color" data-f="${f.id}" value="${F[f.id]}"></label>`).join('')}</div>
      <p class="dp-p">${cfg.hrac ? 'Farba sa ukladá k tvojmu účtu. Vidíš ju v hre ty aj ostatní hráči.' : `Farba ostane v tomto prehliadači. Aby ju videli aj ostatní hráči, <a href="${esc(cfg.loginUrl || '/')}">prihlás sa</a>.`}</p>
      <h2>Vozeň</h2><div class="mt-kat" data-a="katv" role="group" aria-label="Kategória vozňov">${prepinac(SV, kV)}</div><select data-a="voz" aria-label="Vozeň v depe"><option value="">Žiadny</option>${moznosti(len(SV, kV), this.voz, esc)}</select><div class="dp-g"><button type="button" data-a="dov">Vojsť do vozňa</button></div>
      ${cfg.depoSprava ? '<div class="dp-s"></div>' : ''}<div class="dp-g dp-k"><button type="button" class="main" data-a="jazdit">Jazdiť s týmto rušňom</button><button type="button" data-a="menu">Hlavné menu</button></div>`;
    const a = (k) => P.querySelector(`[data-a="${k}"]`); a('kab').onclick = () => (this.vnutri ? this.von(true) : this.vstup('rusen')); a('druhe').onclick = () => this.druhe(); a('jazdit').onclick = () => this.h.jazdit(); a('menu').onclick = () => this.h.menu();
    a('dov').onclick = () => { if (this.vnutri) this.von(true); this.vstup('vozen'); }; const vyberVoz = (id) => { if (this.vnutri === 'vozen') this.von(true); this.voz = id; this.vozen(); this.znacky(); if (VAGONY[this.sprId]) this.sprId = this.voz || 'R' + this.h.model().id; this.sprava_(); }; a('voz').onchange = (e) => vyberVoz(e.target.value);
    const vyberRus = (id) => { if (id === this.h.model().id) return; if (this.vnutri === 'rusen') this.von(true); this.h.rusen(id); this.rusen(); this.sprId = null; this.obsah(); }; a('rusen').onchange = (e) => vyberRus(e.target.value);
    // prepnutie kategórie: ukáže jej zoznam, a ak v nej terajší rušeň alebo vozeň nie je, postaví prvý z nej
    const kat = (el, kluc, S, teraz, f) => { a(el).onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k; ST.set(kluc, k); const L = S.find((q) => q[0] === k); if (L && teraz() && !L[2].some((q) => q.id === teraz())) f(L[2][0].id); this.obsah(); const n = this.pn.querySelector(`[data-a="${el}"] [data-k="${k}"]`); if (n) n.focus({ preventScroll: true }); }; };
    kat('katr', 'katr', SR, () => m.id, vyberRus); kat('katv', 'katv', SV, () => this.voz, vyberVoz);
    const nova = (f) => { nafarbi(this.L, this.h.model(), f); this.h.ulozFarby(f, (t, z) => this.sprava(t, z)); };
    P.querySelectorAll('[data-vz]').forEach((b) => { b.onclick = () => { const f = VZORY[+b.dataset.vz][1]; nova(f ? { ...f } : null); const n = farbyRusna(this.h.model(), f); P.querySelectorAll('[data-f]').forEach((i) => { i.value = n[i.dataset.f]; }); }; });
    P.querySelectorAll('[data-f]').forEach((i) => { i.oninput = () => { const f = { ...(this.h.farby() || {}) }; f[i.dataset.f] = i.value; nova(f); }; }); this.znacky(); this.sprava_();
  }

  // ---------------------------------------------------------------- správa modelov (len správca, práva overuje aj server)
  sprava_() {
    const E = this.pn.querySelector('.dp-s'); if (!E) return; const { esc, cfg } = this.h, U = cfg.depoSprava.modely, R = 'R' + this.h.model().id, id = this.sprId || (this.sprId = R), m = model(id), z = povodne(id), u = U[id] || {}, jeR = !VAGONY[id], zoz = [R, ...(this.voz ? [this.voz] : [])];
    const fa = jeR ? m.farby.map((f) => [f.id, f.nazov, (u.farby || {})[f.id] || hex(f.diely[0])]) : paletaVozna(id).map((c, i) => [c.slice(1), 'Plocha ' + (i + 1), (u.farby || {})[c.slice(1)] || c]);
    E.innerHTML = `<h2>Správa modelov</h2><div class="dp-r dp-2">${zoz.map((k) => `<button type="button" data-s="${k}" aria-pressed="${k === id}">${VAGONY[k] ? 'Vozeň' : 'Rušeň'}</button>`).join('')}</div>
      <label>Názov<input type="text" data-u="nazov" maxlength="60" value="${esc(u.nazov || '')}" placeholder="${esc(z.nazov)}"></label>${jeR ? `<label>Popis<input type="text" data-u="popis" maxlength="120" value="${esc(u.popis || '')}" placeholder="${esc(z.popis)}"></label>${POLIA.map(([k, t, j, d]) => `<label>${t} (${j})<input type="number" min="1" step="any" data-t="${k}" data-k="${d}" value="${u.spec && u.spec[k] ? u.spec[k] / d : ''}" placeholder="${z.spec[k] / d}"></label>`).join('')}` : ''}
      <p class="dp-p">Základný náter pre všetkých${jeR ? ', hráč si ho môže zmeniť len pre seba' : ''}.</p><div class="dp-f">${fa.map(([k, n, c]) => `<label>${esc(n)}<input type="color" data-c="${k}" value="${c}"></label>`).join('')}</div>
      <label class="dp-ch"><input type="checkbox" data-u="udrzba"${u.udrzba ? ' checked' : ''}> V údržbe, hráči ho nemajú vo výbere</label>
      <h3>Kniha údržby</h3><ul class="dp-kn"></ul><div class="dp-g"><input type="text" maxlength="200" data-nova aria-label="Nová úloha" placeholder="Čo treba opraviť"><button type="button" data-prid>Pridať</button></div>
      <div class="dp-g"><button type="button" class="main" data-uloz>Uložiť úpravy</button><button type="button" data-povodne>Vrátiť pôvodné</button></div>`;
    const q = (s) => E.querySelector(s), kn = (u.kniha || []).map((k) => ({ ...k })), ul = q('.dp-kn'), knK = () => { ul.innerHTML = kn.length ? kn.map((k, i) => `<li><label><input type="checkbox" data-h="${i}"${k.h ? ' checked' : ''}><span>${esc(k.t)}</span></label><button type="button" data-x="${i}" aria-label="Zmazať úlohu">✕</button></li>`).join('') : '<li class="nic">Zatiaľ bez úloh.</li>'; ul.querySelectorAll('[data-h]').forEach((c) => { c.onchange = () => { kn[+c.dataset.h].h = c.checked ? 1 : 0; }; }); ul.querySelectorAll('[data-x]').forEach((b) => { b.onclick = () => { kn.splice(+b.dataset.x, 1); knK(); }; }); }; knK();
    const zmenF = new Set(Object.keys(u.farby || {})), zober = () => { const o = { nazov: q('[data-u="nazov"]').value.trim(), udrzba: q('[data-u="udrzba"]').checked ? 1 : 0, kniha: kn, farby: {} }; if (jeR) { o.popis = q('[data-u="popis"]').value.trim(); o.spec = {}; E.querySelectorAll('[data-t]').forEach((i) => { if (+i.value > 0) o.spec[i.dataset.t] = +i.value * +i.dataset.k; }); } E.querySelectorAll('[data-c]').forEach((i) => { if (zmenF.has(i.dataset.c)) o.farby[i.dataset.c] = i.value; }); return o; };
    const ukaz = (o) => { pouzi(id, o); if (jeR) nafarbi(this.L, m, this.h.farby()); else premalujVozen(id); }; E.querySelectorAll('[data-c]').forEach((i) => { i.oninput = () => { zmenF.add(i.dataset.c); ukaz({ ...u, farby: zober().farby }); }; });
    const prid = () => { const i = q('[data-nova]'), t = i.value.trim(); if (!t || kn.length >= 60) return; kn.push({ t, h: 0 }); i.value = ''; knK(); i.focus(); }; q('[data-prid]').onclick = prid; q('[data-nova]').onkeydown = (e) => { if (e.key === 'Enter') prid(); };
    const posli = async (o) => { const b = q('[data-uloz]'); b.disabled = true; try { const r = await this.h.post(cfg.depoSprava.url, { id, ...o }); U[id] = r.uprava || {}; ukaz(U[id]); this.h.zmenene(id); this.sprava('Úpravy sú uložené, ostatní hráči ich uvidia po obnovení stránky.'); const y = this.pn.scrollTop; this.obsah(); this.pn.scrollTop = y; } catch (e) { b.disabled = false; this.sprava('Neuložené: ' + e.message, true); } };
    q('[data-uloz]').onclick = () => posli(zober()); q('[data-povodne]').onclick = () => posli({ kniha: kn, farby: {} }); E.querySelectorAll('[data-s]').forEach((b) => { b.onclick = () => { ukaz(U[id] || {}); this.sprId = b.dataset.s; this.sprava_(); }; });
  }
}

