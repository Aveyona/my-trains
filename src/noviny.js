// Noviny: vo vozni ich otvorí cestujúci zo svojho miesta, v kabíne ležia na pulte. Tri strany: Hedlajner, miesta na trase, Slovensko.
// Správy dáva len vlastný server (includes/noviny.php), cudzie sú titulok, krátky úvod, zdroj a odkaz. Sťahujú sa až po otvorení. Vlak ide ďalej, okno nezastaví hru ani nechytá klávesy.
import * as THREE from 'three';
import { NOVINY } from './noviny-miesta.js';

const STR = [['web', 'Hedlajner'], ['trasa', 'Na trase'], ['sk', 'Slovensko']], X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>', PLATI = 600000;
/** kedy správa vyšla: „pred 5 min“, „pred 3 h“, inak dátum; cas v sekundách */
export const kedy = (cas, teraz = Date.now()) => { const m = Math.round((teraz / 1000 - cas) / 60); if (!cas) return ''; if (m < 1) return 'práve teraz'; if (m < 60) return `pred ${m} min`; if (m < 1440) return `pred ${Math.round(m / 60)} h`; const d = new Date(cas * 1000); return `${d.getDate()}. ${d.getMonth() + 1}.`; };
const jeUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);

export class Noviny {
  /** h = { app, S, url, esc, snd, store, toast, jazda() = dá sa čítať, vedie() = hráč vedie vlak, trasa() = indexy ďalších staníc, odomkni, mysou } */
  constructor(h) {
    this.h = h; this.P = {}; this.str = ''; const E = this.el = document.createElement('section'); E.className = 'mt-nov'; E.hidden = true; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Noviny');
    E.innerHTML = `<header><h2>Noviny</h2><time></time><button type="button" data-x aria-label="Zavrieť noviny">${X}</button></header><nav>${STR.map(([k, t]) => `<button type="button" data-n="${k}">${t}</button>`).join('')}</nav><div class="ob" aria-live="polite"></div>`; h.app.append(E); this.ob = E.querySelector('.ob');
    E.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.n) this.strana(b.dataset.n); else if (b.dataset.znova !== undefined) this.nacitaj(1); else this.zavri(); b.blur(); });
    for (const n of ['pointerdown', 'wheel', 'touchstart']) E.addEventListener(n, (e) => e.stopPropagation(), { passive: true });
    addEventListener('keydown', (e) => { if (e.code === 'Escape' && this.otvorene) { e.preventDefault(); e.stopImmediatePropagation(); this.zavri(); } }, true);
  }
  get otvorene() { return !this.el.hidden; }
  prepni() { if (this.otvorene) this.zavri(); else this.otvor(); }
  otvor() {
    if (!this.h.jazda()) return; if (!this.h.url) return this.h.toast('Noviny teraz nie sú k dispozícii.'); this.el.hidden = false; this.h.app.classList.add('mt-cnov'); this.v = ''; this.krok(); this.h.odomkni(); this.h.snd.click(0.25, 'prep'); const d = new Date(); this.el.querySelector('time').textContent = `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`;
    this.strana(this.str || this.h.store.get('noviny', 'web'));
  }
  zavri() { if (this.el.hidden) return; this.el.hidden = true; this.h.app.classList.remove('mt-cnov', 'mt-cnovV'); this.h.snd.click(0.2, 'prep'); this.h.mysou(); }
  strana(k) { if (!STR.some((q) => q[0] === k)) k = 'web'; this.str = k; this.h.store.set('noviny', k); for (const b of this.el.querySelectorAll('nav button')) b.setAttribute('aria-pressed', String(b.dataset.n === k)); this.nacitaj(); }
  async nacitaj(znova) {
    const k = this.str, st = k === 'trasa' ? this.h.trasa().slice(0, 8) : []; if (k === 'trasa' && !st.length) return this.kresli([], 'Trasa vlaku ešte nie je známa. Keď bude mať vlak najbližšiu stanicu, nájdeš tu správy z miest, cez ktoré ide.');
    const kl = k + st.join(','), p = this.P[k]; if (p && p.kl === kl && !znova && Date.now() - p.t < PLATI) return this.kresli(p.L); this.kl = kl; this.ob.innerHTML = '<p class="nic">Listujem v novinách…</p>';
    let L = null; try { const r = await fetch(this.h.url + (this.h.url.includes('?') ? '&' : '?') + 'co=' + k + (st.length ? '&st=' + st.join(',') : ''), { credentials: 'omit' }); if (!r.ok) throw 0; L = (await r.json()).L; if (!Array.isArray(L)) throw 0; } catch { L = null; }
    if (L) { L = L.filter((q) => q && q.n && jeUrl(q.url)); this.P[k] = { kl, t: Date.now(), L }; } if (this.str !== k || this.kl !== kl) return; if (!L) { this.ob.innerHTML = '<p class="nic">Noviny sa nepodarilo načítať.</p><p><button type="button" class="zn" data-znova>Skúsiť znova</button></p>'; return; } this.kresli(L);
  }
  kresli(L, nic = 'Teraz tu nie sú žiadne nové správy.') {
    const e = (t) => this.h.esc(String(t ?? '')); this.ob.scrollTop = 0; if (!L.length) { this.ob.innerHTML = `<p class="nic">${nic}</p>`; return; }
    this.ob.innerHTML = L.map((q) => `<article>${q.m ? `<b class="mi">${e(q.m)}</b>` : ''}<h3>${e(q.n)}</h3>${q.t ? `<p>${e(q.t)}</p>` : ''}<footer><span>${e(q.zdroj)}${q.cas ? ', ' + kedy(q.cas) : ''}</span><a href="${e(q.url)}" target="_blank" rel="noopener noreferrer">Celý článok<span class="sk"> na webe zdroja, otvorí sa nová karta</span></a></footer></article>`).join('');
  }

  // ---------------------------------------------------------------- noviny položené v kabíne
  /** jedna rovná plocha, jeden spoločný materiál; druhé stanovište má svoje, zrkadlovo otočené */
  doKabiny(C, id) {
    if (!C || C.noviny || !this.h.url) return; C.noviny = 1; const M = NOVINY[id] || NOVINY[String(id).replace(/[a-z]+$/, '')]; if (!M || !C.prvky) return; if (!this.mat) this.mat = new THREE.MeshStandardMaterial({ map: this.titulka(), roughness: 0.95, metalness: 0 });
    const [x, y, z, nx, ny, nz, w, h] = M, os = C.os || 0, dva = C.levers && C.levers.length > 1 && C.levers[1]; for (const m of dva ? [1, -1] : [1]) { const up = new THREE.Vector3(nx * m, ny, nz * m), dole = new THREE.Vector3(0, 0, m), vp = new THREE.Vector3().crossVectors(up, dole).normalize(); dole.crossVectors(vp, up).normalize(); const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.mat); p.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(vp, dole.negate(), up)); p.position.set(x * m, y, z * m + (m < 0 ? 2 * os : 0)).addScaledVector(up, 0.006); p.userData.noviny = 1; C.scene.add(p); }
    C.prvky.push({ id: 'noviny', p: [x, y + 0.008, z], r: Math.max(0.07, Math.min(w, h) * 0.55) });
  }
  titulka() {
    const c = document.createElement('canvas'), W = (c.width = 384), H = (c.height = 512), g = c.getContext('2d'), F = 'BarlowT, "Segoe UI", system-ui, sans-serif'; g.fillStyle = '#e6e1d2'; g.fillRect(0, 0, W, H); g.fillStyle = '#23211c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 72px ${F}`; g.fillText('NOVINY', W / 2, 52, W - 40); g.fillRect(16, 92, W - 32, 3); g.fillRect(16, 118, W - 32, 1.5);
    const r = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); }, text = (x, y, w, n) => { for (let i = 0; i < n; i++) r(x, y + i * 9, w * (i === n - 1 ? 0.6 : 1), 4, '#8b867a'); }; r(16, 102, 90, 6, '#6d685c'); r(W - 106, 102, 90, 6, '#6d685c'); r(16, 134, W - 32, 16, '#2c2a24'); r(16, 158, 250, 16, '#2c2a24');
    r(16, 188, 226, 142, '#77808a'); r(16, 280, 226, 50, '#565c50'); r(40, 246, 170, 46, '#a3312a'); r(40, 254, 170, 12, '#e8e2cf'); for (let i = 0; i < 4; i++) r(52 + i * 40, 290, 18, 8, '#26282a'); // obrázok vlaku
    text(256, 190, 112, 16); r(16, 344, 168, 11, '#2c2a24'); text(16, 364, 108, 15); text(138, 364, 108, 15); text(260, 344, 108, 17); r(W / 2 - 1, 0, 1.5, H, 'rgba(60,50,30,.12)'); r(0, H / 2, W, 2, 'rgba(60,50,30,.2)');
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
  }
  /** po skončení jazdy sa noviny zavrú; na trase ostanú tie, ktoré hráč číta */
  krok() { if (!this.otvorene) return; if (!this.h.jazda()) return this.zavri(); const v = this.h.vedie(), k = `${v} ${innerWidth} ${innerHeight}`; if (k !== this.v) { this.v = k; this.el.classList.toggle('vedie', v); this.h.app.classList.toggle('mt-cnovV', v); this.miesto(v); } }
  /** na mobile nechá pri vedení vlaku voľné páky a tlačidlá pri nich */
  miesto(v) { const D = this.h.app.querySelector('.mt-dot .lavy'), r = v && D && D.querySelector(innerWidth <= 560 ? '.paka' : '.rych').getBoundingClientRect(); this.el.style.setProperty('--dno', r && r.height ? Math.round(innerHeight - r.top + 8) + 'px' : '12px'); }
}
