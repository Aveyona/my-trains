// Hangár v My Planes: obdoba Depa pre závesné rogalá. Hráč si tu rogalo prezrie, kúpi, zafarbí, dá naň vzor, nápis a vylepšenia a vyberie, s ktorým poletí.
// Panel používa vzhľad depa (.mt-depo, .dp-*), vlastné pravidlá sú v planes.css (.pl-hg). Nákup a ukladanie má na starosti includes/planes-hangar.php.
import * as THREE from 'three';
import { RogaloModel } from '../rogalo-model.js';
import { ROGALA, najdiRogalo, KLUBOVE, PLOCHY, VZORY, KRESBY, VYL, CENY, NAPIS_MAX, cenaUprav, udaje } from './rogala.js';
import { HIST, VYROBCA } from './rogala-historia.js';
import { nahladRogala, farbyRogala } from './plachta.js';
import { Rogalo3D, HRAZDA } from './rogalo3d.js';
import { hangarHala, H } from './hala.js';

const kopia = (o) => JSON.parse(JSON.stringify(o || {})), cis = (n, d = 0) => n.toLocaleString('sk-SK', { maximumFractionDigits: d }), stred = (x, a, b) => Math.max(a, Math.min(b, x));
const POHLADY = [['sikmo', 'Šikmo'], ['spredu', 'Spredu'], ['zhora', 'Zhora'], ['zospodu', 'Zospodu'], ['hrazda', 'Hrazda']], STRED = [0, 1.75, -1.2];
const UHLY = { sikmo: [2.72, 0.17, 9.2], spredu: [Math.PI, 0.03, 8.6], zhora: [0.32, 0.5, 7.8], zospodu: [2.85, -0.16, 5.6], hrazda: [2.35, 0.0, 3.3] };
/** názov a popis motorového rogala, ktoré patrí letisku */
const MOTOR = { n: 'Motorové rogalo', p: 'S motorom a kolesami. Požičia ti ho letisko, z ktorého vzlietneš. Farby sa meniť nedajú.' };

export class Hangar {
  /** h = { app, renderer, cam, esc, touch, cfg, suma(eur), api(telo), obraz(x), menu(), lietaj(), svetla(cam), kupa() } */
  constructor(h) { Object.assign(this, { h, otv: false, karta: 'moje', zal: 'udaje', co: null, up: null, y: [...UHLY.sikmo], c: [...UHLY.sikmo], N: new Map() }); this.html(); }
  get G() { const r = this.h.cfg.hrac; return (r && r.hangar) || { moje: [], vyb: 'klub' }; }
  get penaze() { const p = this.h.cfg.hrac && this.h.cfg.hrac.profil; return p ? p.peniaze : 0; }
  moje(kod) { return this.G.moje.find((v) => v.kod === kod); }
  /** rogalo, s ktorým hráč poletí: { kod, id, d }, pri motorovom je id prázdne */
  vybrane() { const v = this.moje(this.G.vyb); return v || (this.G.vyb === 'motor' ? { kod: 'motor', id: '', d: {} } : { kod: 'klub', id: KLUBOVE, d: {} }); }
  nazov(v) { return v.kod === 'motor' ? MOTOR.n : (v.d && v.d.m) || najdiRogalo(v.id).n; }

  // ---------------------------------------------------------------- scéna
  postav() {
    const s = (this.scene = new THREE.Scene()), R = this.h.renderer; s.background = new THREE.Color(0xbcd9e8); s.fog = new THREE.Fog(0xbcd9e8, 120, 700); s.add((this.hala = hangarHala())); this.hemi = new THREE.HemisphereLight(0xeaf4ff, 0x8d7a5c, 1.0); s.add(this.hemi);
    const d = (this.slnko = new THREE.DirectionalLight(0xfff0d6, 2.7)); d.position.set(-13, 15, -24); d.target.position.set(0, 0, 0); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -13, right: 13, top: 12, bottom: -12, near: 4, far: 60 }); d.shadow.bias = -0.0006; d.shadow.normalBias = 0.03; s.add(d, d.target);
    for (const [x, z] of [[-4.3, -3.6], [4.3, -3.6], [-4.3, 5], [4.3, 5]]) { const l = new THREE.PointLight(0xffe2b4, 20, 15, 1.7); l.position.set(x, 3.65, z); s.add(l); }
    this.st = new THREE.Group(); this.st.position.set(0, -HRAZDA.y + 0.016, STRED[2]); s.add(this.st); const pm = new THREE.PMREMGenerator(R), t = this.bezLenivosti(() => pm.fromScene(s, 0.03, 0.5, 300)); s.environment = t.texture; s.environmentIntensity = 0.5; this.hemi.intensity = 0.7; pm.dispose();
  }
  /** hala je malá, preto sa nakreslí naraz celá a nič sa z nej nevynechá */
  bezLenivosti(f) { const R = this.h.renderer, l = R.lenive; R.lenive = false; try { return f(); } finally { R.lenive = l; } }
  /** vystaví rogalo v strede haly */
  vystav(v) {
    this.co = v; const mot = v.kod === 'motor'; if (mot && !this.mot) { this.mot = new RogaloModel(this.scene); } if (this.mot) { if (mot) this.mot.daj({ x: 0, y: 0, z: STRED[2], a: 0 }, 0, null); else this.mot.skry(); }
    if (!mot) { const i = { id: v.id, d: v.d || {} }; if (this.R) this.R.daj(i); else { this.R = new Rogalo3D(i); this.R.prilba([1.95, -0.89, 0.5 - 0.1]); this.st.add(this.R.G); } const k = (v.d && v.d.x) || []; this.st.position.y = -HRAZDA.y + (k.includes('kol') ? 0.13 : 0.016); this.R.prilba([1.95, 0.64 - this.st.position.y, 0.5 - STRED[2]]); } this.st.visible = !mot; this.tZ = performance.now();
  }
  async priprav(stav, dych) { stav(0.1, 'Otváram vráta hangára…'); await dych(); if (this.h.cfg.hrac && !this.h.cfg.hrac.hangar) await this.h.api({ akcia: 'stav' }); if (!this.scene) this.postav(); stav(0.6, 'Rozkladám rogalo…'); await dych(); this.otvor(); this.kresli(); stav(1, 'Hotovo'); await dych(); }
  otvor() { this.otv = true; this.h.obraz(this); this.el.hidden = false; this.h.app.classList.add('mt-vdepe'); this.up = null; if (!this.scene) this.postav(); this.karta = this.G.moje.length ? 'moje' : 'obchod'; this.vystav(this.karta === 'moje' ? this.vybrane() : this.polozkaObchodu(this.h.uvodne || ROGALA[0].id)); this.pohlad('sikmo', 1); this.panel(true); this.obsah(); }
  zavri() { if (!this.otv) return; this.otv = false; this.h.obraz(null); this.up = null; this.koniecKupy(); this.h.cam.clearViewOffset(); this.h.renderer.shadowMap.autoUpdate = true; this.el.hidden = true; this.h.app.classList.remove('mt-vdepe'); }
  polozkaObchodu(id) { return { kod: '', id, d: {} }; }

  // ---------------------------------------------------------------- pohľad
  pohlad(k, hned) { this.ph = k; this.y = [...UHLY[k]]; if ((this.h.cam.aspect || 1) < 1) this.y[2] *= k === 'hrazda' ? 1.1 : 1.75; while (this.y[0] - this.c[0] > Math.PI) this.y[0] -= 2 * Math.PI; while (this.y[0] - this.c[0] < -Math.PI) this.y[0] += 2 * Math.PI; if (hned) this.c = [...this.y]; this.el.querySelectorAll('[data-ph]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ph === k))); }
  krok(dt) { const k = 1 - Math.exp(-Math.min(dt, 0.1) * 7); for (let i = 0; i < 3; i++) this.c[i] += (this.y[i] - this.c[i]) * k; if (this.kup && (this.kup.t += dt) > 3.6) this.koniecKupy(); }
  /** miesto kamery; steny a strecha ju pritiahnu bližšie, cez vráta môže von */
  kamera() {
    const { cam } = this.h, [a, p] = this.c, c = Math.cos(p), v = [Math.sin(a) * c, Math.sin(p), Math.cos(a) * c], T = [STRED[0], this.ph === 'hrazda' ? 1.0 : STRED[1], STRED[2]], dnu = (x, y, z) => y > 0.28 && (z < H.z0 - 1 ? y < 12 && z > -40 : Math.abs(x) < H.x - 0.35 && z < H.z1 - 1.3 && y < (z < H.z0 + 0.4 ? H.y - 0.3 : H.y - 0.4 + (H.hr - H.y) * (1 - Math.abs(x) / H.x))); let d = this.c[2]; while (d > 1.2 && !dnu(T[0] + v[0] * d, T[1] + v[1] * d, T[2] + v[2] * d)) d -= 0.1;
    for (const q of this.hala.userData.hore) q.visible = T[1] + v[1] * d < 3.6; // pri pohľade zhora by väzníky zakryli krídlo
    cam.position.set(T[0] + v[0] * d, T[1] + v[1] * d, T[2] + v[2] * d); cam.up.set(0, 1, 0); cam.rotation.order = 'YXZ'; cam.rotation.set(-p, a, 0); cam.fov = 58; const W = innerWidth, V = innerHeight, r = this.pn.getBoundingClientRect(), dole = r.width > W * 0.9; cam.setViewOffset(W, V, dole ? 0 : -r.width / 2, dole ? Math.min(r.height, V * 0.6) / 2 : 0, W, V); cam.updateProjectionMatrix();
  }
  kresli() {
    const t = performance.now(), k = this.c.map((q) => q.toFixed(3)).join() + innerWidth + 'x' + innerHeight + this.pn.className; if (k !== this.kB) { this.kB = k; this.tB = t; } if (t - (this.tZ || 0) > 1200 && t - (this.tB || 0) > 300 && t - (this.tK || 0) < 1000) return; this.tK = t;
    const R = this.h.renderer, { cam } = this.h; this.kamera(); this.h.svetla(cam); R.shadowMap.autoUpdate = false; if (t - (this.tZ || 0) < 1200) R.shadowMap.needsUpdate = true; this.bezLenivosti(() => { R.clear(); R.render(this.scene, cam); });
  }

  // ---------------------------------------------------------------- panel
  html() {
    const E = (this.el = document.createElement('div')); E.className = 'mt-depo pl-hg'; E.hidden = true;
    E.innerHTML = `<div class="dp-pl"></div><aside class="dp-panel" aria-label="Hangár"><header><button type="button" data-a="menu">‹ Menu</button><h2>Hangár</h2><b class="dp-eur"></b><button type="button" class="dp-m" aria-expanded="true" aria-label="Zbaliť panel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button></header><nav class="dp-nav" role="tablist"></nav><div class="dp-telo"></div><footer class="dp-pata" hidden></footer></aside><div class="pl-ph" role="group" aria-label="Pohľad">${POHLADY.map(([k, t]) => `<button type="button" data-ph="${k}">${t}</button>`).join('')}</div><p class="dp-spr" role="status"></p>`;
    this.h.app.append(E); const q = (s) => E.querySelector(s); this.pn = q('.dp-panel'); this.sp = q('.dp-spr'); this.T = q('.dp-telo'); this.F = q('.dp-pata'); this.Nv = q('.dp-nav'); this.E = q('.dp-eur');
    q('.dp-m').onclick = () => this.panel(!E.classList.contains('dp-otv')); q('[data-a="menu"]').onclick = () => this.spat(); q('.pl-ph').onclick = (e) => { const b = e.target.closest('[data-ph]'); if (b) this.pohlad(b.dataset.ph); }; this.Nv.onclick = (e) => { const b = e.target.closest('[data-k]'); if (!b || b.dataset.k === this.karta) return; this.karta = b.dataset.k; this.T.scrollTop = 0; this.vystav(this.karta === 'moje' ? this.vybrane() : this.polozkaObchodu(this.co.id || ROGALA[0].id)); this.obsah(); };
    const pl = q('.dp-pl'), D = new Map(); let roz = 0; const bod = (e) => D.set(e.pointerId, [e.clientX, e.clientY]), dial = () => { const [a, b] = [...D.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }, zoom = (k) => { this.y[2] = stred(this.y[2] * k, 2, 17); };
    pl.addEventListener('pointerdown', (e) => { pl.setPointerCapture(e.pointerId); bod(e); if (D.size === 2) roz = dial(); }); pl.addEventListener('pointermove', (e) => { const p = D.get(e.pointerId); if (!p) return; if (D.size === 1) { this.y[0] -= (e.clientX - p[0]) * 0.006; this.y[1] = stred(this.y[1] + (e.clientY - p[1]) * 0.005, -0.32, 1.1); } bod(e); if (D.size === 2) { const d = dial(); if (d > 10 && roz > 10) zoom(roz / d); roz = d; } });
    for (const n of ['pointerup', 'pointercancel']) pl.addEventListener(n, (e) => D.delete(e.pointerId)); pl.addEventListener('wheel', (e) => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.1 : 0.91); }, { passive: false }); pl.addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('keydown', (e) => { if (!this.otv) return; if (e.code === 'Escape') { e.preventDefault(); return this.spat(); } if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT)$/.test((e.target || {}).tagName)) return; const k = { ArrowLeft: [0, -0.25], KeyA: [0, -0.25], ArrowRight: [0, 0.25], KeyD: [0, 0.25], ArrowUp: [1, 0.12], KeyW: [1, 0.12], ArrowDown: [1, -0.12], KeyS: [1, -0.12] }[e.code]; if (k) { e.preventDefault(); this.y[k[0]] += k[1]; this.y[1] = stred(this.y[1], -0.32, 1.1); } else if (e.code === 'Equal' || e.code === 'NumpadAdd') zoom(0.88); else if (e.code === 'Minus' || e.code === 'NumpadSubtract') zoom(1.13); });
  }
  panel(o) { this.el.classList.toggle('dp-otv', o); const b = this.el.querySelector('.dp-m'); b.setAttribute('aria-expanded', String(o)); b.setAttribute('aria-label', o ? 'Zbaliť panel' : 'Rozbaliť panel'); }
  sprava(t, zle) { this.sp.textContent = t; this.sp.className = 'dp-spr on' + (zle ? ' zle' : ''); clearTimeout(this.tS); this.tS = setTimeout(() => { this.sp.className = 'dp-spr'; }, 3800); }
  spat() { if (!this.up) return this.h.menu(); if (this.cena() && !this.up.iste) { this.up.iste = 1; return this.sprava('Zmeny nie sú zaplatené. Ďalším kliknutím na Späť ich zahodíš.', true); } this.up = null; this.vystav(this.moje(this.co.kod) || this.vybrane()); this.obsah(); }
  async posli(b, t) { if (this.caka) return null; this.caka = 1; this.el.classList.add('dp-caka'); try { const r = await this.h.api(b); if (t) this.sprava(t(r)); return r; } catch (e) { this.sprava(e.message, true); return null; } finally { this.caka = 0; this.el.classList.remove('dp-caka'); } }
  obr(r, d) { const k = r.id + JSON.stringify([d && d.f, d && d.k]); if (!this.N.has(k)) { if (this.N.size > 60) this.N.clear(); this.N.set(k, nahladRogala(r, d)); } return `<img class="pl-ob" src="${this.N.get(k)}" alt="">`; }
  obsah() {
    const { cfg } = this.h, y = this.T.scrollTop, F = document.activeElement, fk = F && this.T.contains(F) ? F.dataset : null; this.E.textContent = cfg.hrac ? this.h.suma(this.penaze) : ''; this.Nv.hidden = !!this.up; this.F.hidden = true; this.F.innerHTML = ''; this.pn.querySelector('h2').textContent = this.up ? 'Úprava rogala' : 'Hangár'; this.pn.querySelector('[data-a="menu"]').textContent = this.up ? '‹ Späť' : '‹ Menu';
    this.Nv.innerHTML = [['moje', 'Moje'], ['obchod', 'Obchod']].map(([k, t]) => `<button type="button" role="tab" data-k="${k}" aria-selected="${k === this.karta}">${t}</button>`).join(''); if (this.up) this.uUprava(); else if (this.karta === 'moje') this.uMoje(); else this.uObchod(); this.T.scrollTop = y;
    if (fk) for (const k in fk) { const e = this.T.querySelector(`[data-${k}="${fk[k]}"]`); if (e) { e.focus({ preventScroll: true }); break; } }
  }
  na(s, f) { this.T.querySelectorAll(`[data-${s}]`).forEach((b) => { b.onclick = () => f(b.dataset[s], b); }); }
  polozka(kl, on, ob, hore, dole, vpravo, telo) { return `<li class="${on ? 'on' : ''}"><button type="button" class="dp-pol" data-v="${kl}" aria-expanded="${on}">${ob}<span><b>${hore}</b><small>${dole}</small></span><em>${vpravo}</em></button>${on ? `<div class="dp-det">${telo()}</div>` : ''}</li>`; }
  /** záložky Údaje, História a Výrobca */
  zalozky(r, d) {
    const u = udaje(r, d), o = (k) => (r.odhad.includes(k) ? ' <i class="pl-od">odhad</i>' : ''), L = (t) => `<dl class="dp-os">${t.map((x) => { const i = x.indexOf('|'); return i > 0 ? `<dt>${x.slice(0, i)}</dt><dd>${x.slice(i + 1)}</dd>` : `<dd class="cel">${x}</dd>`; }).join('')}</dl>`, V = VYROBCA[r.vyr], Hi = HIST[r.id], zm = (a, b) => (Math.abs(a - b) > 0.01 ? ' class="pl-zl"' : '');
    const T = { udaje: () => `<table>${[['Kategória', r.kat], ['Výrobca', V.n], ...(Hi.od ? [[r.spec ? 'Vyrábalo sa' : 'Vyrába sa', Hi.od]] : []), ['Rozpätie', cis(r.roz, 2) + ' m'], ['Plocha krídla', cis(r.plo, 1) + ' m²'], ['Uhol nosa', r.uhol + '°' + o('uhol')], ['Hmotnosť', cis(u.kg, 1) + ' kg', zm(u.kg, r.kg)], ['Hmotnosť pilota', r.pilot + ' kg'], ['Najmenšia rýchlosť', r.pad + ' km/h' + o('pad')], ['Bežná rýchlosť', r.let + ' km/h' + o('let')], ['Najvyššia dovolená', cis(u.vne) + ' km/h' + o('vne'), zm(u.vne, r.vne)], ['Kĺzavosť', cis(u.klz, 1) + ' : 1' + o('klz'), zm(u.klz, r.klz)], ['Najmenšie klesanie', cis(r.kles, 1) + ' m/s' + o('kles')]].map(([a, b, c = '']) => `<tr><th>${a}</th><td${c}>${b}</td></tr>`).join('')}</table><p class="dp-p">Z výšky 100 metrov doletí v pokojnom vzduchu asi ${cis(Math.round(u.klz * 10) * 10)} metrov.</p>`, hist: () => `<div class="dp-ozl"><h4>${r.n}</h4>${L(Hi.t)}</div>`, vyr: () => `<div class="dp-ozl"><h4>${V.n}</h4><p class="dp-p">${V.kde}</p>${L(V.t)}</div>` };
    return `<div class="dp-zal" role="group" aria-label="O rogale">${[['udaje', 'Údaje'], ['hist', 'História'], ['vyr', 'Výrobca']].map(([k, t]) => `<button type="button" data-zal="${k}" aria-pressed="${k === this.zal}">${t}</button>`).join('')}</div>${T[this.zal]()}`;
  }
  poZaloz() { this.na('zal', (k) => { this.zal = k; this.obsah(); }); this.na('v', (k) => { this.vystav(k === 'klub' ? { kod: 'klub', id: KLUBOVE, d: {} } : k === 'motor' ? { kod: 'motor', id: '', d: {} } : this.moje(k) || this.polozkaObchodu(k)); this.obsah(); const e = this.T.querySelector(`[data-v="${k}"]`); if (e) e.parentNode.scrollIntoView({ block: 'nearest' }); }); }
  uMoje() {
    const { esc, cfg } = this.h, G = this.G, vb = this.vybrane().kod, je = (k) => this.co.kod === k, lt = (k) => `<div class="dp-g"><button type="button" class="main" data-let="${k}">${k === vb ? 'Letieť s týmto' : 'Vybrať na lietanie'}</button></div>`, pr = (k) => (k === vb ? 'vybrané' : ''), kl = najdiRogalo(KLUBOVE);
    if (!cfg.hrac) { this.T.innerHTML = `<div class="dp-nic"><b>Nie si prihlásený</b><p>Vlastné rogalá sa ukladajú k účtu. V obchode si ich môžeš prezrieť aj tak.</p></div>`; return; }
    this.T.innerHTML = `${G.moje.length ? '' : '<div class="dp-nic"><b>Zatiaľ nemáš vlastné rogalo</b><p>Lietať môžeš na klubovom. Vlastné si zafarbíš, popíšeš a vylepšíš.</p><button type="button" class="main" data-obch="1">Otvoriť obchod</button></div>'}<ul class="dp-zoz">${G.moje.map((v) => { const r = najdiRogalo(v.id); return this.polozka(v.kod, je(v.kod), this.obr(r, v.d), esc(this.nazov(v)), v.d.m ? r.n : r.kat, pr(v.kod), () => `${lt(v.kod)}<div class="dp-g"><button type="button" data-upr="${v.kod}">Upraviť</button><button type="button" data-pred="${v.kod}">Predať za ${this.h.suma(Math.round(v.cena * G.vykup))}</button></div>${this.zalozky(r, v.d)}`); }).join('')}</ul><h3>Požičané</h3><ul class="dp-zoz">${this.polozka('klub', je('klub'), this.obr(kl, {}), 'Klubové ' + kl.n, 'Školské, zadarmo', pr('klub'), () => `<p class="dp-p">Patrí letisku Lisková, požičia ti ho zadarmo. Meniť sa nedá.</p>${lt('klub')}${this.zalozky(kl, {})}`)}${this.polozka('motor', je('motor'), '', MOTOR.n, 'Z letiska, zadarmo', pr('motor'), () => `<p class="dp-p">${MOTOR.p}</p>${lt('motor')}`)}</ul>`;
    this.poZaloz(); this.na('obch', () => { this.karta = 'obchod'; this.vystav(this.polozkaObchodu(ROGALA[0].id)); this.obsah(); }); this.na('upr', (k) => this.zacni(k)); this.na('let', async (k) => { if (k === vb) return this.h.lietaj(); const r = await this.posli({ akcia: 'vyber', kod: k }, () => 'Vybrané, s týmto rogalom poletíš.'); if (r) { this.h.zmena(); this.obsah(); } });
    this.na('pred', async (k, b) => { if (!b.dataset.iste) { b.dataset.iste = 1; b.textContent = 'Naozaj predať? Úpravy sa stratia'; b.classList.add('zle'); return; } const r = await this.posli({ akcia: 'predaj', kod: k }, (q) => 'Predané, na účet pribudlo ' + this.h.suma(q.eur) + '.'); if (r) { this.vystav(this.vybrane()); this.h.zmena(); this.obsah(); } });
  }
  uObchod() {
    const { esc, cfg } = this.h, G = this.G; this.T.innerHTML = `<p class="dp-p">Skutočné rogalá od prvých krokov po preteky a jedno, ktoré sa zapísalo do histórie. Platí sa hernými eurami. Za vyvezenie na Predný Choč sa platí malý poplatok, majiteľ letiska Lisková ho má zadarmo.</p>${[0, 1].map((sp) => `${sp ? '<h3>Špeciálne</h3>' : ''}<ul class="dp-zoz">${ROGALA.filter((r) => !r.spec === !sp).map((r) => { const n = G.moje.filter((v) => v.id === r.id).length; return this.polozka(r.id, this.co.id === r.id, this.obr(r, {}), r.n, `${r.spec || r.kat}${n ? ', máš ' + (n > 1 ? n + ' ks' : 'ho') : ''}`, this.h.suma(r.cena), () => `<p class="dp-p">${r.p}</p><p class="pl-stup" aria-label="Náročnosť ${r.stup} z 5"><span>Náročnosť</span>${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= r.stup ? 'ma' : ''}"></i>`).join('')}</p>${this.zalozky(r, {})}`); }).join('')}</ul>`).join('')}`; this.poZaloz();
    const r = najdiRogalo(this.co.id) || ROGALA[0], ma = cfg.hrac && this.penaze >= r.cena; this.F.hidden = false; this.F.innerHTML = cfg.hrac ? `<span>${ma ? r.n : 'Chýba ti ' + this.h.suma(r.cena - this.penaze)}<b>${this.h.suma(r.cena)}</b></span><button type="button" class="main"${ma ? '' : ' disabled'}>Kúpiť</button>` : `<span>Kúpiť môžeš po <a href="${esc(cfg.loginUrl || '/')}">prihlásení</a></span>`;
    const b = this.F.querySelector('.main'); if (b) b.onclick = async () => { const q = await this.posli({ akcia: 'kup', id: r.id, cena: r.cena }); if (!q) return; this.karta = 'moje'; this.vystav(this.moje(q.kod)); this.h.zmena(); this.obsah(); this.T.scrollTop = 0; this.oslava(r.n); };
  }
  /** nápis a konfety po kúpe, rovnaké ako v depe (.dp-kupa) */
  oslava(n) { this.koniecKupy(); this.pohlad('sikmo'); const E = document.createElement('div'), r = (a, b) => (a + Math.random() * (b - a)).toFixed(2), malo = matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : this.h.touch ? 14 : 44, F = ['#7fe3c4', '#e5484d', '#3f8efc', '#f2b21c', '#fffaf0']; E.className = 'dp-kupa'; E.style.setProperty('--t', '3.5s'); E.innerHTML = `<div class="dp-kn1" role="status"><small>Nové rogalo v tvojom hangári</small><b>${n}</b></div>${Array.from({ length: malo }, (_, i) => `<i style="left:${r(2, 98)}%;background:${F[i % 5]};--x:${r(-60, 60)}px;--o:${r(-900, 900)}deg;animation-delay:${r(0, 0.7)}s;animation-duration:${r(1.6, 2.7)}s"></i>`).join('')}`; this.el.append(E); this.kup = { E, t: 0 }; if (this.h.kupa) this.h.kupa(); }
  koniecKupy() { if (this.kup) { this.kup.E.remove(); this.kup = null; } }

  // ---------------------------------------------------------------- úprava
  zacni(kod) { const v = this.moje(kod); this.up = { v, stare: kopia(v.d), d: kopia(v.d), sek: 'farby' }; this.T.scrollTop = 0; this.vystav({ ...v, d: this.up.d }); this.obsah(); }
  cena() { const u = this.up; return cenaUprav(najdiRogalo(u.v.id), u.stare, u.d); }
  zmena(cely = 1) { this.up.iste = 0; this.vystav({ ...this.up.v, d: this.up.d }); if (cely) this.obsah(); else this.pata(); }
  pata() {
    const u = this.up, e = this.cena(), zm = JSON.stringify(u.d) !== JSON.stringify(u.stare), ma = e <= this.penaze; this.F.hidden = false; this.F.innerHTML = `<span>${ma ? 'Úpravy spolu' : 'Chýba ti ' + this.h.suma(e - this.penaze)}<b>${this.h.suma(e)}</b></span><button type="button" class="main"${zm && ma ? '' : ' disabled'}>${e ? 'Zaplatiť' : 'Uložiť'}</button>`;
    this.F.querySelector('.main').onclick = async () => { const r = await this.posli({ akcia: 'uprav', kod: u.v.kod, d: u.d, cena: e }, (q) => (q.eur ? 'Zaplatené ' + this.h.suma(q.eur) + '.' : 'Uložené.')); if (!r || this.up !== u) return; this.up = null; this.vystav(this.moje(u.v.kod)); this.h.zmena(); this.obsah(); };
  }
  uUprava() {
    const u = this.up, { esc } = this.h, r = najdiRogalo(u.v.id), d = u.d, F = farbyRogala(r, d), S = { farby: 'Farby', vzor: 'Vzor', napis: 'Nápis', vyl: 'Vylepšenia' };
    const T = {
      farby: () => `<h3>Hotové farby <small>${this.h.suma(CENY.plocha)} za plochu</small></h3><div class="dp-vz">${VZORY.map(([n, f], i) => `<button type="button" data-vz="${i}">${this.obr(r, { f: f ? Object.fromEntries(PLOCHY.map(([k], j) => [k, f.split(' ')[j]])) : {}, k: d.k })}${n}</button>`).join('')}</div><h3>Vlastné farby</h3><div class="dp-f">${PLOCHY.map(([k, n]) => `<label>${n}<input type="color" data-f="${k}" value="${F[k]}"></label>`).join('')}</div>`,
      vzor: () => `<h3>Vzor cez celé krídlo <small>${this.h.suma(CENY.kresba)}</small></h3><div class="dp-vz pl-kr">${KRESBY.map(([k, n]) => `<button type="button" data-kr="${k}" aria-pressed="${(d.k || '') === k}">${this.obr(r, { f: d.f, k })}${!k && r.zv ? 'Pôvodný vzor' : n}</button>`).join('')}</div><p class="dp-p">Farbu vzoru zmeníš v časti Farby. Vzory používajú aj farbu koncov krídla.</p>`,
      napis: () => `<h3>Nápis na krídle <small>${this.h.suma(CENY.napis)}</small></h3><label class="dp-po">Text, najviac ${NAPIS_MAX} znakov<input type="text" data-t="1" maxlength="${NAPIS_MAX}" value="${esc(d.t || '')}" placeholder="Napríklad CHOČ 1611"></label><p class="dp-p">Je na oboch stranách krídla, zospodu ho prečítajú ľudia na zemi.</p><h3>Meno rogala <small>zadarmo</small></h3><label class="dp-po">Vidíš ho len ty v hangári<input type="text" data-m="1" maxlength="24" value="${esc(d.m || '')}" placeholder="${esc(r.n)}"></label>`,
      vyl: () => `<p class="dp-p">Kúpené vylepšenie na rogale ostane navždy.</p><ul class="dp-vyl">${Object.entries(VYL).map(([k, [n, p, c]]) => { const ma = (u.stare.x || []).includes(k), on = (d.x || []).includes(k); return `<li class="${ma ? 'ma' : on ? 'on' : ''}"><div><b>${n}</b><span>${p}</span></div>${ma ? '<em>Namontované</em>' : `<button type="button" data-vyl="${k}" aria-pressed="${on}">${this.h.suma(c)}</button>`}</li>`; }).join('')}</ul>${(() => { const a = udaje(r, u.stare), b = udaje(r, d); return `<table>${[['Kĺzavosť', a.klz, b.klz, 1, ' : 1'], ['Najvyššia dovolená', a.vne, b.vne, 0, ' km/h'], ['Hmotnosť', a.kg, b.kg, 1, ' kg']].map(([n, x, y, q, j]) => `<tr><th>${n}</th><td${Math.abs(x - y) > 0.01 ? ' class="pl-zl"' : ''}>${Math.abs(x - y) > 0.01 ? cis(x, q) + ' → ' : ''}${cis(y, q)}${j}</td></tr>`).join('')}</table>`; })()}`,
    };
    this.T.innerHTML = `<div class="dp-seg">${Object.entries(S).map(([k, t]) => `<button type="button" data-sek="${k}" aria-pressed="${k === u.sek}">${t}</button>`).join('')}</div>${T[u.sek]()}`; this.pata();
    this.na('sek', (k) => { u.sek = k; if (k === 'napis') this.pohlad('zospodu'); else if (k === 'vzor') this.pohlad('zhora'); this.T.scrollTop = 0; this.obsah(); }); const far = (k, v) => { const f = { ...(d.f || {}) }; if (v === r.far[k]) delete f[k]; else f[k] = v; if (Object.keys(f).length) d.f = f; else delete d.f; };
    this.na('vz', (i) => { const f = VZORY[i][1]; PLOCHY.forEach(([k], j) => far(k, f ? f.split(' ')[j] : r.far[k])); this.zmena(); }); this.T.querySelectorAll('[data-f]').forEach((i) => { i.oninput = () => { far(i.dataset.f, i.value); this.zmena(0); }; i.onchange = () => this.zmena(); });
    this.na('kr', (k) => { if (k) d.k = k; else delete d.k; this.zmena(); }); const txt = (s, k) => { const i = this.T.querySelector(`[data-${s}]`); if (i) i.oninput = () => { const t = i.value.trim(); if (t) d[k] = t; else delete d[k]; this.zmena(0); }; }; txt('t', 't'); txt('m', 'm');
    this.na('vyl', (k) => { const L = d.x || [], n = L.includes(k) ? L.filter((q) => q !== k) : [...L, k]; if (n.length) d.x = Object.keys(VYL).filter((q) => n.includes(q)); else delete d.x; this.zmena(); });
  }
}
