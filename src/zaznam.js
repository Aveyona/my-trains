// Záznam jazdy: počas misie sa raz za sekundu uloží poloha vlaku a rýchlosť, po dojazde sa dá jazda prehrať z vonkajších kamier.
// Pod obrazom je graf rýchlosti so značkami, kde hráč stratil body. Záznamy sú len v tomto prehliadači (IndexedDB), najviac KOLKO posledných.
import { prestav } from './online.js';

const KOLKO = 10, KAM = { auto: 'Automaticky', trat: 'Pri trati', bok: 'Zboku', zhora: 'Zhora', volne: 'Voľná' }, RYCH = [1, 2, 4, 8], hms = (s) => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60), h = Math.floor(m / 60); return (h ? h + ':' + String(m % 60).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
// ---------------------------------------------------------------- úložisko
let dbP = null; const db = () => dbP || (dbP = new Promise((ok, zle) => { const r = indexedDB.open('mytn', 1); r.onupgradeneeded = () => r.result.createObjectStore('jazdy', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => zle(r.error); }));
const sklad = async (rezim, f) => { const d = await db(); return new Promise((ok, zle) => { const t = d.transaction('jazdy', rezim), r = f(t.objectStore('jazdy')); t.oncomplete = () => ok(r && r.result); t.onerror = () => zle(t.error); }); };

export class Zaznam {
  /** h = { app, S, I, net, vlak, center, land, cam, zem(o) → [x, y], cp(), hodn, ver, rusen(), meno(i), esc, toast, locs(), spec(), spusti(z) , koniec(), nacitaj(x, y) → Promise, hodina(h), uid, zavrel() } */
  constructor(h) { this.h = h; this.z = null; this.t = 0; this.id = new Set(); this.p = null; sklad('readonly', (s) => s.getAllKeys()).then((L) => { for (const k of L || []) this.id.add(k); }).catch(() => {}); this.html(); }
  // ---------------------------------------------------------------- nahrávanie
  /** každý krok hry počas jazdy */
  krokNahravania(dt) {
    const { S, vlak: V } = this.h, c = this.h.cp(); if (!c || !c.misia || c.zav || !S.run || S.sleduj || S.havaria || !V.H) { if (this.z && !(c && c.misia)) this.z = null; return; }
    if (!this.z || this.z.id !== c.misia.id) { if (this.caka === c.misia.id) return; this.zacni(c); return; } if (this.z.hotovy) return; const z = this.z; z.cas += dt; if ((this.t += dt) < 1) return; this.t = 0; this.vzorka(c);
    if ((this.tU = (this.tU || 0) + 1) >= 45) { this.tU = 0; this.uloz(); }
  }
  zacni(c) {
    const id = c.misia.id; this.caka = id; const novy = () => ({ id, uid: this.h.uid, ver: this.h.ver, kedy: Date.now(), nazov: c.misia.nazov, cislo: c.cislo, rus: this.h.rusen(), cas: 0, D: [], P: [], V: [], U: [] });
    sklad('readonly', (s) => s.get(id)).then((q) => { this.z = q && q.ver === this.h.ver && !q.hotovy ? q : novy(); }).catch(() => { this.z = novy(); }).finally(() => { this.caka = 0; const q = c.hod || {}; this.b = this.z.stav ? { ...this.z.stav } : { trh: q.trh || 0, em: q.em || 0, stoj: q.stoj || 0, vyn: c.vyn || 0, z: (q.z || []).length }; });
  }
  /** jedna vzorka: [čas, hrana, s, smer, rýchlosť v smere osi vlaku, povolená, otočenie, x, y, hodina]; reťaz hrán, súprava a chyby len pri zmene */
  vzorka(c) {
    const { S, I, vlak: V, center } = this.h, z = this.z, i = z.D.length, [x, y] = this.h.zem(center), P = V.P.map((p) => [p.e, p.d]), kP = JSON.stringify(P), voz = V.voz.map((v) => v.t.m.id), kV = voz.join() + '|' + (V.nl || '');
    if (kP !== this.kP || !z.P.length) { this.kP = kP; z.P.push([i, P]); } if (kV !== this.kV || !z.V.length) { this.kV = kV; z.V.push([i, voz, V.nl || '']); }
    z.D.push([+z.cas.toFixed(1), V.H.e, +V.H.s.toFixed(2), V.H.d, +(S.v * S.flip).toFixed(2), I.lim || 0, S.flip, x, y, +(S.hour ?? 12).toFixed(2)]); this.chyby(c, i);
  }
  chyby(c, i) {
    const z = this.z, b = this.b || (this.b = {}), q = c.hod || {}, U = (t, txt, zle = 1) => z.U.push([i, t, txt, zle]), v = Math.abs(this.h.S.v) * 3.6, lim = this.h.I.lim || 0;
    if ((q.trh || 0) > (b.trh || 0)) U('trh', 'Prudké brzdenie'); if ((q.em || 0) > (b.em || 0)) U('em', 'Rýchlobrzda'); if ((q.stoj || 0) > (b.stoj || 0)) U('stoj', 'Návestidlo Stoj'); if ((c.vyn || 0) > (b.vyn || 0)) U('vyn', 'Vynechaná zastávka');
    const zn = (q.z || []).length; if (zn > (b.z || 0)) { const m = Math.round(q.z[zn - 1]), st = c.body[Math.max(0, c.i - 1)]; U('zast', `${st ? this.h.meno(st.st) + ', ' : ''}zastavenie ${m} m od stredu stanice`, m > 60 ? 1 : 0); }
    if (lim && v > lim + 5) { const p = z.U.length && z.U.filter((u) => u[1] === 'nad').pop(); if (!p || i - (b.nadI || 0) > 8) U('nad', `Prekročená rýchlosť: ${Math.round(v)} km/h, povolené ${lim}`); else if (v > (b.nadV || 0)) p[2] = `Prekročená rýchlosť: ${Math.round(v)} km/h, povolené ${lim}`; b.nadV = !p || i - (b.nadI || 0) > 8 ? v : Math.max(v, b.nadV || 0); b.nadI = i; }
    Object.assign(b, { trh: q.trh || 0, em: q.em || 0, stoj: q.stoj || 0, vyn: c.vyn || 0, z: zn }); z.stav = b;
  }
  async uloz() { const z = this.z; if (!z || z.D.length < 5) return; try { await sklad('readwrite', (s) => s.put(z)); this.id.add(z.id); } catch (e) { /* súkromné okno alebo plný disk */ } }
  /** misia je v cieli: záznam sa uzavrie a najstaršie sa zmažú */
  async hotovo(id, r) {
    const z = this.z; if (!z || z.id !== id || z.D.length < 20) return false; z.hotovy = 1; z.zn = r && r.hod ? r.hod.z : 0; z.bodov = r && r.hod ? r.hod.b : 0; await this.uloz(); try { const L = (await sklad('readonly', (s) => s.getAll())).sort((a, b) => b.kedy - a.kedy); for (const q of L.slice(KOLKO)) { await sklad('readwrite', (s) => s.delete(q.id)); this.id.delete(q.id); } } catch (e) { /* bez úložiska */ } return this.id.has(id);
  }
  // ---------------------------------------------------------------- prehrávanie
  html() {
    const E = (this.el = document.createElement('div')); E.className = 'mt-zaz'; E.hidden = true; E.setAttribute('role', 'region'); E.setAttribute('aria-label', 'Záznam jazdy');
    E.innerHTML = `<div class="hl"><b data-z="nazov"></b><span data-z="info"></span><button type="button" data-z="zavri">Zavrieť</button></div><canvas data-z="graf" tabindex="0" role="slider" aria-label="Miesto v zázname" aria-valuemin="0"></canvas><p data-z="tip"></p><div class="ov"><button type="button" class="main" data-z="hraj">Pauza</button><div class="seg" role="group" aria-label="Rýchlosť prehrávania">${RYCH.map((r) => `<button type="button" data-r="${r}">${r}×</button>`).join('')}</div><div class="seg" role="group" aria-label="Kamera">${Object.entries(KAM).map(([k, n]) => `<button type="button" data-k="${k}">${n}</button>`).join('')}</div><button type="button" data-z="den" aria-pressed="false">Denné svetlo</button><button type="button" data-z="posli">Poslať odkaz</button></div><div class="odk" data-z="odk" hidden><label>Odkaz na jazdu<input type="text" readonly data-z="url"></label><button type="button" class="main" data-z="kop">Kopírovať</button><button type="button" data-z="zrus">Zrušiť odkaz</button><small data-z="odi"></small></div>`;
    this.h.app.append(E); const Q = (this.Q = (k) => E.querySelector(`[data-z="${k}"]`)); this.cv = Q('graf'); Q('zavri').onclick = () => this.h.koniec(); Q('hraj').onclick = () => this.pauza(); Q('posli').onclick = () => this.posli(); Q('kop').onclick = () => this.kopiruj(); Q('zrus').onclick = () => this.zrus(); Q('den').onclick = () => { this.p.den = !this.p.den; this.p.hod = null; this.tlacidla(); };
    E.querySelectorAll('[data-r]').forEach((b) => { b.onclick = () => { this.p.r = +b.dataset.r; this.p.stoji = 0; this.tlacidla(); }; }); E.querySelectorAll('[data-k]').forEach((b) => { b.onclick = () => { this.p.kam = b.dataset.k; this.p.kT = 0; this.tlacidla(); }; });
    const cas = (e) => { const r = this.cv.getBoundingClientRect(); return Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * this.p.T; }; let drz = 0; this.cv.onpointerdown = (e) => { drz = 1; this.cv.setPointerCapture(e.pointerId); const t = cas(e), u = this.blizka(t); this.chod(u ? Math.max(0, u.t - 6) : t); }; this.cv.onpointermove = (e) => { const t = cas(e), u = this.blizka(t); this.Q('tip').textContent = u ? u.txt : this.popis(t); if (drz) this.chod(t); }; this.cv.onpointerup = this.cv.onpointercancel = () => { drz = 0; };
    addEventListener('keydown', (e) => { if (!this.p || this.el.hidden || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return; const k = { Space: () => this.pauza(), ArrowLeft: () => this.chod(this.p.t - 10), ArrowRight: () => this.chod(this.p.t + 10), Escape: () => this.h.koniec() }[e.code]; if (!k) return; if (e.code === 'Space' && e.target.tagName === 'BUTTON') return; e.preventDefault(); e.stopImmediatePropagation(); k(); }, true);
  }
  /** pošle záznam na server a ukáže odkaz; začína sa tam, kde je prehrávanie práve teraz */
  async posli() {
    const p = this.p, b = this.Q('posli'), od = Math.floor(p.t); b.disabled = true; try {
      const z = p.z, r = await this.h.posli({ misia: z.id, z: { ver: z.ver, nazov: z.nazov, cislo: z.cislo, rus: z.rus, D: z.D, P: z.P, V: z.V, U: z.U } }); if (this.p !== p) return; if (!p.stoji) this.pauza();
      this.Q('url').value = r.url + (od > 5 && od < p.T - 3 ? '&t=' + od : ''); this.Q('odi').textContent = `${od > 5 && od < p.T - 3 ? 'Jazda sa otvorí od ' + hms(od) + '. ' : ''}Kto má odkaz, uvidí túto jazdu a tvoje meno v hre. Odkaz platí ${r.dni} dní, zrušiť ho môžeš kedykoľvek.`; this.Q('odk').hidden = false; this.Q('url').select();
    } catch (e) { this.h.toast(this.h.esc(e.message || 'Odkaz sa nepodarilo vytvoriť.'), 'bad'); } finally { b.disabled = false; }
  }
  async kopiruj() { const u = this.Q('url'); try { await navigator.clipboard.writeText(u.value); this.h.toast('Odkaz je skopírovaný.'); } catch (e) { u.focus(); u.select(); this.h.toast('Odkaz je označený, skopíruj ho cez Ctrl + C.'); } }
  async zrus() { try { await this.h.posli({ misia: this.p.z.id, zrus: 1 }); this.Q('odk').hidden = true; this.h.toast('Odkaz je zrušený, nikto ho už neotvorí.'); } catch (e) { this.h.toast(this.h.esc(e.message || 'Odkaz sa nepodarilo zrušiť.'), 'bad'); } }
  /** otvorí záznam s číslom misie */
  async otvor(id) { let z = null; try { z = await sklad('readonly', (s) => s.get(id)); } catch (e) { /* nedá sa čítať */ } if (!z || z.D.length < 5) return this.h.toast('Záznam tejto jazdy už v prehliadači nie je.', 'bad'); return this.prehraj(z, 0); }
  /** záznam z odkazu od iného hráča: ?zaznam=kód&t=sekundy */
  async zOdkazu(kod, t) { try { const r = await fetch(`${this.h.url}/${encodeURIComponent(kod)}`, { cache: 'no-store' }), z = await r.json(); if (!r.ok) throw new Error(z.message); await this.prehraj(z, t); } catch (e) { this.h.toast(this.h.esc(e.message || 'Záznam sa nepodarilo načítať.'), 'bad'); } }
  async prehraj(z, od) {
    if (z.ver !== this.h.ver) return this.h.toast('Koľaje sa odvtedy zmenili, túto jazdu už prehrať nejde.', 'bad');
    const D = z.D, S = new Float64Array(D.length); for (let i = 1; i < D.length; i++) S[i] = S[i - 1] + (D[i][4] + D[i - 1][4]) / 2 * Math.min(3, D[i][0] - D[i - 1][0]); this.p = { z, D, S, T: D[D.length - 1][0], t: 0, r: 1, kam: 'auto', stoji: 0, kT: 0, i: 0, kP: -1, kV: -1, U: z.U.map(([i, typ, txt, zle]) => ({ t: D[Math.min(i, D.length - 1)][0], typ, txt, zle })) };
    if (!await this.h.spusti(z, D[0])) { this.p = null; return; } this.Q('nazov').textContent = `${z.cislo}: ${z.nazov}${z.meno ? ', jazdil ' + z.meno : ''}`; this.Q('posli').hidden = !z.id || !z.hotovy || !this.h.posli; this.Q('odk').hidden = true; this.cv.setAttribute('aria-valuemax', Math.round(this.p.T)); this.el.hidden = false; this.tlacidla(); this.chod(od || 0);
  }
  zavri() { this.p = null; this.el.hidden = true; }
  pauza() { const p = this.p; if (p.t >= p.T - 0.1) p.t = 0; p.stoji = p.stoji ? 0 : 1; this.tlacidla(); }
  tlacidla() { const p = this.p; this.Q('den').setAttribute('aria-pressed', String(!!p.den)); this.Q('hraj').textContent = p.stoji ? 'Prehrať' : 'Pauza'; this.el.querySelectorAll('[data-r]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.r === p.r))); this.el.querySelectorAll('[data-k]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === p.kam))); }
  /** poradie vzorky pre čas t */
  kde(t) { const D = this.p.D; let a = 0, b = D.length - 1; while (b - a > 1) { const m = (a + b) >> 1; if (D[m][0] <= t) a = m; else b = m; } return a; }
  popis(t) { const q = this.p.D[this.kde(t)]; return `${hms(t)}, ${Math.round(Math.abs(q[4]) * 3.6)} km/h${q[5] ? ', povolené ' + q[5] : ''}`; }
  blizka(t) { const d = this.p.T / Math.max(200, this.cv.clientWidth) * 7; let n = null; for (const u of this.p.U) { const m = Math.abs(u.t - t); if (m < d && (!n || m < Math.abs(n.t - t))) n = u; } return n; }
  chod(t) { const p = this.p; p.t = Math.max(0, Math.min(p.T, t)); p.kT = 0; p.kP = -1; }
  /** reťaz hrán okolo vzorky i aj s cestou dopredu, aby výhybky sedeli so skutočnou jazdou */
  retaz(i) {
    const { z } = this.p, L = z.P; let a = 0; while (a + 1 < L.length && L[a + 1][0] <= i) a++; let K = L[a][1].slice(); const spoj = (N) => { const p = K[0], q = K[K.length - 1], j = N.findIndex((e) => e[0] === q[0] && e[1] === q[1]); if (j >= 0) K = K.concat(N.slice(j + 1)); const k = N.findIndex((e) => e[0] === p[0] && e[1] === p[1]); if (k > 0) K = N.slice(0, k).concat(K); }; for (let b = a + 1; b < L.length && b < a + 14; b++) spoj(L[b][1]); return { a, P: L[a][1], K };
  }
  /** každý krok hry pri prehrávaní */
  krok(dt) {
    const p = this.p, { S, net, vlak: V } = this.h; if (!p) return; if (!p.stoji && !p.caka) p.t = Math.min(p.T, p.t + dt * p.r); if (p.t >= p.T && !p.stoji) { p.stoji = 1; this.tlacidla(); } const i = this.kde(p.t), q = p.D[i], n = p.D[Math.min(i + 1, p.D.length - 1)], f = n[0] > q[0] ? Math.min(1, (p.t - q[0]) / (n[0] - q[0])) : 0;
    const { a, P, K } = this.retaz(i); if (K.some((e) => !net.edges[e[0]]) && P.some((e) => !net.edges[e[0]])) { S.v = 0; if (!p.caka) { p.caka = 1; this.Q('info').textContent = 'Načítavam trať…'; this.h.nacitaj(q[7], q[8]).finally(() => { if (this.p === p) p.caka = 0; }); } return; }
    const vi = p.z.V.reduce((o, x, k) => (x[0] <= i ? k : o), 0); if (vi !== p.kV) { p.kV = vi; const [, voz, nl] = p.z.V[vi]; if (V.voz.map((v) => v.t.m.id).join() !== voz.join()) { V.set(voz, this.h.spec()); V.ids = null; } V.nl = nl; } if (a !== p.kP) { p.kP = a; prestav(net, K.filter((e) => net.edges[e[0]])); }
    // dráha medzi vzorkami podľa rýchlosti v oboch; koniec úseku sedí s ďalšou vzorkou na centimetre
    const T = Math.max(0.01, n[0] - q[0]), ds = f && n !== q ? this.usek(q, n, K, T) : 0; V.zPolohy({ P, e: q[1], s: q[2], d: q[3] }); if (ds && f) { const u = f * T, c = q[4] * u + (n[4] - q[4]) * u * u / (2 * T), cely = (q[4] + n[4]) / 2 * T, m = cely ? c * ds / cely : ds * f; if (Math.abs(m) > 0.001) V.move(Math.abs(m) > Math.abs(ds) * 1.5 ? ds * f : m); }
    const v = q[4] + (n[4] - q[4]) * f, w = p.stoji || p.caka ? 0 : v * p.r; S.flip = q[6]; S.rev = 1; S.v = (p.stoji ? 0 : v) * S.flip; S.dist += Math.abs(w) * dt; S.wheel = (S.wheel || 0) + w * S.flip * dt / this.h.spec().wheel; S.tract = 0; S.view = p.kam === 'trat' || (p.kam === 'auto' && p.zaber === 'trat') ? 2 : 1; this.h.locs();
    const hod = p.den ? 12 : q[9]; if (Math.abs(hod - (p.hod ?? -9)) > 0.05) { p.hod = hod; this.h.hodina(hod); } if ((p.tG = (p.tG || 0) + dt) > 0.12) { p.tG = 0; this.kresli(v, q[5]); }
  }
  /** vzdialenosť po koľaji medzi dvoma vzorkami */
  usek(q, n, K, T) {
    const { net } = this.h, u = (e, s, d) => { let o = 0; for (const [k, z] of K) { const E = net.edges[k]; if (!E) return null; if (k === e && z === d) return o + (z > 0 ? s : E.len - s); o += E.len; } return null; }, a = u(q[1], q[2], q[3]), b = u(n[1], n[2], n[3]); const m = a === null || b === null ? (q[4] + n[4]) / 2 * T : b - a; return Math.abs(m) > 90 * T ? 0 : m;
  }
  /** vlastné kamery; vráti true, keď polohu nastavil záznam */
  kamera(cam, dt) {
    const p = this.p; if (!p || p.kam === 'volne') return; const { S, center: c, land } = this.h; p.kT = (p.kT || 0) - dt; if (p.kam === 'auto') { if (p.kT <= 0 || !p.zaber) { const L = ['trat', 'bok', 'trat', 'zhora']; p.kn = ((p.kn ?? -1) + 1) % L.length; p.zaber = L[p.kn]; p.kT = p.zaber === 'trat' ? 13 : 10; p.poz = null; } } else p.zaber = p.kam; if (p.zaber === 'trat') return;
    const f = [-Math.sin(S.yaw), -Math.cos(S.yaw)], sg = (p.D[this.kde(p.t)][4] < 0 ? -1 : 1) * S.flip, F = [f[0] * sg, f[1] * sg], R = [-f[1], f[0]]; const cel = (a, b, h) => [c.x + F[0] * a + R[0] * b, c.y + h, c.z + F[1] * a + R[1] * b];
    let ciel, mier; if (p.zaber === 'zhora') { ciel = cel(-58, 20, 32); mier = cel(-6, 0, 0); } else { if (p.str === undefined || p.kT > 9.9) p.str = [1, -1].find((k) => { const q = cel(9, 17 * k, 3.4); return !land.hit(c.x, c.y + 3, c.z, q[0], q[1], q[2]); }) || 0; if (!p.str) { ciel = cel(-58, 20, 32); mier = cel(-6, 0, 0); } else { ciel = cel(13, 17 * p.str, 3.6); mier = cel(-5, 0, 2); } }
    ciel[1] = Math.max(ciel[1], land.y(ciel[0], ciel[2], -99) + 1.8); const k = p.poz && Math.hypot(p.poz[0] - ciel[0], p.poz[2] - ciel[2]) < 60 ? 1 - Math.exp(-dt * 3.5 * Math.max(1, p.r)) : 1; p.poz = p.poz ? p.poz.map((x, i) => x + (ciel[i] - x) * k) : ciel; p.mier = p.mier && k < 1 ? p.mier.map((x, i) => x + (mier[i] - x) * k) : mier; cam.position.set(...p.poz); cam.lookAt(...p.mier); cam.fov = 50; return true;
  }
  kresli(v, lim) {
    const p = this.p, C = this.cv, dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(C.clientWidth * dpr), H = Math.round(C.clientHeight * dpr); if (!W || !H) return; if (C.width !== W || C.height !== H) { C.width = W; C.height = H; p.obr = null; } const g = C.getContext('2d'), mx = p.mx || (p.mx = Math.max(60, ...p.D.map((q) => Math.max(Math.abs(q[4]) * 3.6, Math.min(200, q[5]))) ) * 1.12), X = (t) => t / p.T * W, Y = (k) => H - k / mx * (H - 16 * dpr) - 3 * dpr;
    if (!p.obr) {
      const o = (p.obr = document.createElement('canvas')); o.width = W; o.height = H; const q = o.getContext('2d'); q.fillStyle = 'rgba(255,255,255,.05)'; q.fillRect(0, 0, W, H); const krok = Math.max(1, Math.floor(p.D.length / W)); q.beginPath(); q.moveTo(0, H); for (let i = 0; i < p.D.length; i += krok) q.lineTo(X(p.D[i][0]), Y(Math.abs(p.D[i][4]) * 3.6)); q.lineTo(W, H); q.closePath(); q.fillStyle = 'rgba(98,170,255,.35)'; q.fill(); q.beginPath(); for (let i = 0; i < p.D.length; i += krok) q.lineTo(X(p.D[i][0]), Y(Math.abs(p.D[i][4]) * 3.6)); q.strokeStyle = '#8fc4ff'; q.lineWidth = 1.6 * dpr; q.stroke();
      q.beginPath(); let b = 0; for (const d of p.D) { if (d[5] && d[5] !== b) { q.lineTo(X(d[0]), Y(b || d[5])); q.lineTo(X(d[0]), Y(d[5])); b = d[5]; } } if (b) q.lineTo(W, Y(b)); q.setLineDash([5 * dpr, 4 * dpr]); q.strokeStyle = 'rgba(255,255,255,.55)'; q.lineWidth = dpr; q.stroke(); q.setLineDash([]); for (const u of p.U) { q.fillStyle = u.zle ? '#ff6b4a' : '#8fe0ae'; q.beginPath(); q.arc(X(u.t), 7 * dpr, 4.5 * dpr, 0, 7); q.fill(); if (u.zle) { q.fillStyle = 'rgba(255,107,74,.35)'; q.fillRect(X(u.t) - dpr / 2, 7 * dpr, dpr, H); } }
    }
    g.clearRect(0, 0, W, H); g.drawImage(p.obr, 0, 0); g.fillStyle = '#ffd27a'; g.fillRect(X(p.t) - dpr, 0, 2 * dpr, H); C.setAttribute('aria-valuenow', Math.round(p.t)); C.setAttribute('aria-valuetext', this.popis(p.t)); if (!p.caka) this.Q('info').textContent = `${hms(p.t)} z ${hms(p.T)}, ${Math.round(Math.abs(v) * 3.6)} km/h${lim ? ', povolené ' + lim : ''}`;
    const u = p.U.filter((x) => p.t >= x.t - 5 && p.t <= x.t + 5).pop(), tip = u ? u.txt : p.U.some((x) => x.zle) ? 'Červené značky ukazujú, kde si stratil body. Klikni na ne.' : 'Čistá jazda, bez straty bodov.'; if (p.tip !== tip) { p.tip = tip; const T = this.Q('tip'); T.textContent = tip; T.classList.toggle('zle', !!(u && u.zle)); }
  }
}
