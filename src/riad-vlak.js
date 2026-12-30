// Vlastný nákladný vlak výpravcu, okno na mape: tovar, nakládka, stanice po ceste a vykládka. Trasu počíta src/riad-trasa.js, vlak vypraví server premávky.
import { nakladaSa, vykladaSa } from './miesta-nakladky.js';
import { NAKLADY } from './misie.js';
import { PULT_F } from './pult-schema.js';
import { NAJ_ZAST, naplanuj, usekyStanic } from './riad-trasa.js';
const hm = (t) => new Date(t).toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Bratislava' }), trva = (ms) => { const m = Math.round(ms / 60000); return m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + m % 60 + ' min' : ''); };

export class TrasaVlaku {
  /** o = Online */
  constructor(o) { this.o = o; this.co = ''; this.z = this.c = -1; this.cez = []; this.r = null; this.caka = 0; }
  get dis() { return this.o.rezim === 'dispecer'; }
  get otvoreny() { return !!this.el && !this.el.hidden; }
  moj() { const G = this.o.graf; return G && [...G.vlastne.values()].find((q) => +q.kto === +this.o.cfg.id); }
  /** zmenil sa režim mapy: tlačidlo má len výpravca */
  rezim(dis = this.dis) { if (dis && !this.el) this.html(); if (!this.el) return; this.tl.hidden = !dis; if (!dis) this.skry(); }
  html() {
    const { o } = this, tl = this.tl = document.createElement('button'), el = this.el = document.createElement('div'); tl.className = 'mt-vtl'; tl.textContent = 'Vlastný nákladný vlak'; tl.onclick = () => this.otvor(); el.className = 'mt-vtr'; el.hidden = true; o.O('bok').parentNode.append(tl, el);
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const f = { zavri: () => this.skry(), vyprav: () => this.vyprav(), ukonci: () => this.posli({ kom: 'ukonci' }), ukaz: () => { const q = this.moj(); this.skry(); if (q) o.vyberVlak(q.id); }, von: () => { this.cez.splice(+b.dataset.i, 1); this.prepocitaj(); } }[b.dataset.p]; if (f) f(); });
    el.addEventListener('change', (e) => { const k = e.target.dataset.k, v = e.target.value; if (k === 'co') { this.co = v; this.z = this.c = -1; this.cez = []; } else if (k === 'z') { this.z = +v; this.c = -1; this.cez = []; } else if (k === 'c') this.c = +v; else if (k === 'cez') { const s = o.st.findIndex((q) => q.name.toLowerCase() === v.trim().toLowerCase()); if (s < 0) return v.trim() && o.h.toast('Takú stanicu nepoznám. Vyber ju zo zoznamu.', 'bad'); this.pridaj(s); } this.prepocitaj(); });
    // kým je okno otvorené, ťuknutie na stanicu na mape ju pridá do trasy
    const vyber = o.vyberStan.bind(o); o.vyberStan = (s) => { if (!this.otvoreny || this.moj() || this.c < 0) return vyber(s); if (s >= 0) { this.pridaj(s); this.prepocitaj(); } };
  }
  async otvor() {
    const { o } = this, h = o.h; o.vyb = o.vybV = 0; o.vStan = -1; o.vTrasa = null; this.el.hidden = false; this.tl.hidden = true; if (!this.V) { this.el.innerHTML = '<p>Načítavam trate…</p>'; for (let i = 0; i < 100 && !(o.graf && h.ai.trate); i++) await new Promise((r) => setTimeout(r, 200)); if (!o.graf || !h.ai.trate) { this.el.innerHTML = '<p>Trate sa nenačítali. Skús to o chvíľu znova.</p><button data-p="zavri">Zavrieť</button>'; return; } this.V = usekyStanic(o.graf.d, h.ai.trate); this.mozne(); }
    clearInterval(this.tk); this.tk = setInterval(() => { if (this.moj()) this.kresliOkno(); }, 5000); this.prepocitaj();
  }
  skry() { clearInterval(this.tk); if (!this.el) return; this.el.hidden = true; this.tl.hidden = !this.dis; this.o.kresli(); }
  /** tovar -> stanice nakládky a vykládky, do ktorých vedie trať z poriadku */
  mozne() { const { st } = this.o, do_ = new Set([...this.V.values()].flat().map((q) => q.c)), M = this.M = new Map(); st.forEach((s, i) => { for (const [f, k, je] of [[nakladaSa, 'n', this.V.has(i)], [vykladaSa, 'v', do_.has(i)]]) if (je) for (const co of f(s.name)) { if (!NAKLADY.some((q) => q[0] === co)) continue; if (!M.has(co)) M.set(co, { n: [], v: [] }); M.get(co)[k].push(i); } }); for (const [co, q] of M) if (!q.n.length || !q.v.length) M.delete(co); const meno = (a, b) => this.o.meno(a).localeCompare(this.o.meno(b), 'sk'); for (const q of M.values()) { q.n.sort(meno); q.v.sort(meno); } }
  zastavky(c = this.c, cez = this.cez) { return [{ st: this.z, a: 'n', co: this.co }, ...cez.map((st) => ({ st, a: '' })), { st: c, a: 'v', co: this.co }]; }
  skus(P) { return naplanuj(this.V, P, (i) => this.o.meno(i), Date.now() + 20000); }
  /** stanica po ceste; poradie sa zvolí tak, aby bola trasa čo najkratšia */
  pridaj(s) {
    const { h } = this.o, t = (x) => h.toast(h.esc(x), 'bad'); if (s === this.z || s === this.c || this.cez.includes(s)) return t(`Stanica ${this.o.meno(s)} už v trase je.`); if (this.cez.length >= NAJ_ZAST - 2) return t(`Po ceste môže byť najviac ${NAJ_ZAST - 2} staníc.`); let naj = null, zle = ''; for (let i = 0; i <= this.cez.length; i++) { const C = [...this.cez.slice(0, i), s, ...this.cez.slice(i)], r = this.skus(this.zastavky(this.c, C)); if (typeof r === 'string') zle = r; else { const k = r.Z[r.Z.length - 1][1]; if (!naj || k < naj.k) naj = { k, C }; } } if (naj) this.cez = naj.C; else t(zle);
  }
  prepocitaj() {
    this.ciele = null; if (this.co && this.z >= 0) { this.ciele = this.M.get(this.co).v.filter((c) => c !== this.z).map((c) => [c, this.skus(this.zastavky(c, []))]).filter(([, r]) => typeof r !== 'string').map(([c, r]) => [c, r.Z[r.Z.length - 1][1] - r.Z[0][2]]).sort((a, b) => a[1] - b[1]); if (!this.ciele.some(([c]) => c === this.c)) this.c = -1; }
    this.r = this.c >= 0 ? this.skus(this.zastavky()) : null; this.kresliOkno(); this.ukazTrasu(); this.o.kresli();
  }
  posli(d) { const s = this.o.kol.spoj(); if (!s) return this.o.h.toast('Server premávky teraz neodpovedá, skús to o chvíľu znova.', 'bad'); this.caka = Date.now(); s.posli({ k: 'vyp', ...d }); this.kresliOkno(); setTimeout(() => { if (this.caka && Date.now() - this.caka > 7000) { this.caka = 0; this.kresliOkno(); } }, 8000); }
  vyprav() { if (this.r && typeof this.r !== 'string' && !this.caka) this.posli({ kom: 'vyprav', P: this.zastavky() }); }
  /** server odpovedal na vypravenie alebo ukončenie */
  odpoved(d) { this.caka = 0; const { h } = this.o; if (d.t) h.toast(h.esc(d.t), 'bad'); else if (d.kom === 'vyprav') { this.cez = []; this.c = this.z = -1; this.co = ''; this.r = null; h.toast('Vlak je pristavený na nakládku.', 'ok'); } else h.toast('Vlak končí jazdu.', 'ok'); this.kresliOkno(); this.o.kresli(); }
  /** zmenil sa niektorý vlastný vlak */
  zmena() { if (this.otvoreny) this.kresliOkno(); this.o.kresli(); }
  stav(q) { // čo vlak práve robí
    const G = this.o.graf, T = G.vlak(q.id), p = T && G.poloha(T), e = (i) => this.o.meno(T.Z[i].st); if (!T) return ''; const C = G.casy(T); if (!p) return Date.now() < C[0].od ? `Pristavujú ho na nakládku v stanici ${e(0)}.` : 'Vlak došiel do cieľa.'; if (p.havaria) return 'Vlak havaroval.'; const w = q.P.find((x) => x[0] === p.i), m = G.meska(T, p.i), me = m ? ` Mešká ${m} min.` : ''; if (!p.stoji) return `Ide do stanice ${e(p.i)}, ${Math.round(p.v * 3.6)} km/h.` + me; if (w && Date.now() < Math.max(C[p.i].od, T.Z[p.i].od) && C[p.i].od < 8e15) return `${w[1] === 'n' ? 'Nakladá sa' : 'Vykladá sa'} ${w[2]} v stanici ${e(p.i)}.` + (p.i < C.length - 1 ? ` Odíde o ${hm(C[p.i].od)}.` : ''); return `Stojí v stanici ${e(p.i)}${C[p.i].cak ? ', čaká na uvoľnenie trate' : ''}.` + me;
  }
  tabulka(Z, P, uz) { const e = this.o.h.esc, pr = new Map(P.map((q) => [q[0], q])), n = Z.length - 1; return '<table>' + Z.map(([st, a, b], i) => { const w = pr.get(i), cez = this.mojeCez && this.mojeCez.has(st); if (i && i < n && !w && !cez && b - a < 60000) return ''; return `<tr${uz !== undefined && i < uz ? ' class="uz"' : ''}><td>${hm(i ? a : b)}</td><td>${e(this.o.meno(st))}${w ? `<small>${w[1] === 'n' ? 'naloží' : 'vyloží'} ${e(w[2])}</small>` : b - a >= 900000 && i < n ? '<small>zmena smeru</small>' : ''}</td></tr>`; }).join('') + '</table>'; }
  kresliOkno() {
    if (!this.otvoreny || !this.V) return; const e = this.o.h.esc, q = this.moj(), vol = (v, t, on) => `<option value="${e(String(v))}"${on ? ' selected' : ''}>${e(t)}</option>`; let H = '<div class="vh"><b>Vlastný nákladný vlak</b><button data-p="zavri">Zavrieť</button></div>'; this.mojeCez = null;
    if (!this.o.kol.novy(11)) H += this.o.kol.spoj() ? '<p>Vlastné vlaky pôjdu vypraviť, keď sa obnoví server premávky.</p>' : '<p>Server premávky teraz neodpovedá, skús to o chvíľu znova.</p>';
    else if (q) { const G = this.o.graf, T = G.vlak(q.id), p = T && G.poloha(T), C = T ? G.casy(T) : []; H += `<p><b>${e(q.cislo)}, ${e(q.z)} › ${e(q.ciel)}</b><br>${e(this.stav(q))}</p>${this.tabulka(q.Z.map((z, i) => [z[0], C[i] && C[i].pr < 8e15 ? C[i].pr : z[1], C[i] && C[i].od > 1e6 && C[i].od < 8e15 ? C[i].od : z[2]]), q.P, p ? p.i : undefined)}<div class="vt"><button class="main" data-p="ukaz">Ukázať na mape</button><button data-p="ukonci"${this.caka ? ' disabled' : ''}>Ukončiť jazdu</button></div><p><small>Pred odchodom vlak zmizne hneď, na trati dôjde do najbližšej stanice.</small></p>`; }
    else {
      const M = this.M.get(this.co); H += `<label>Čo povezie<select data-k="co">${vol('', 'Vyber tovar', !this.co)}${[...this.M.keys()].sort((a, b) => a.localeCompare(b, 'sk')).map((c) => vol(c, c, c === this.co)).join('')}</select></label>`; if (M) H += `<label>Kde sa naloží<select data-k="z">${vol(-1, 'Vyber stanicu', this.z < 0)}${M.n.map((s) => vol(s, this.o.meno(s), s === this.z)).join('')}</select></label>`;
      if (this.ciele) H += this.ciele.length ? `<label>Kde sa vyloží<select data-k="c">${vol(-1, 'Vyber stanicu', this.c < 0)}${this.ciele.map(([s, t]) => vol(s, this.o.meno(s) + ', ' + trva(t), s === this.c)).join('')}</select></label>` : '<p class="zle">Z tejto stanice sa na žiadnu vykládku vlakom nedostaneš. Vyber inú.</p>';
      if (this.c >= 0) { this.mojeCez = new Set(this.cez); H += `<label>Cez ktorú stanicu (nemusíš)<input data-k="cez" list="mt-vst" placeholder="Napíš názov alebo ťukni na mape"><datalist id="mt-vst">${[...this.V.keys()].map((s) => `<option value="${e(this.o.meno(s))}">`).join('')}</datalist></label>${this.cez.length ? '<div class="cez">' + this.cez.map((s, i) => `<button data-p="von" data-i="${i}" aria-label="Vynechať stanicu ${e(this.o.meno(s))}">${e(this.o.meno(s))} ×</button>`).join('') + '</div>' : ''}`; if (typeof this.r === 'string') H += `<p class="zle">${e(this.r)}</p>`; else if (this.r) { const Z = this.r.Z; H += `${this.tabulka(Z, this.r.P)}<p>Celkom ${trva(Z[Z.length - 1][2] - Z[0][1])} aj s nakládkou a vykládkou.</p><div class="vt"><button class="main" data-p="vyprav"${this.caka ? ' disabled' : ''}>${this.caka ? 'Posielam…' : 'Vypraviť vlak'}</button></div>`; } }
      else if (!this.co) H += '<p>Vlak naložíš aj vyložíš len tam, kde sa to robí aj v skutočnosti. Po ceste mu v koľajovom pláne stanice zmeníš koľaj ako ostatným vlakom.</p>';
    } if (H !== this.lH || !this.el.firstChild) { const a = this.el.scrollTop; this.lH = H; this.el.innerHTML = H; this.el.scrollTop = a; }
  }
  /** mapa sa posunie tak, aby bola celá trasa v časti, ktorú okno nezakrýva */
  ukazTrasu() {
    const o = this.o, q = this.moj(), Z = q ? q.Z : this.r && this.r.Z; if (!Z) return; const c = o.cv.getBoundingClientRect(), k = this.el.getBoundingClientRect(), bok = k.width < c.width * 0.9, x0 = bok ? k.right - c.left : 0, w = c.width - x0, h = bok ? c.height : Math.max(120, k.top - c.top); let a = 1e9, b = -1e9, d = 1e9, f = -1e9; o.zoom = 1; o.px = o.py = 0; for (const z of Z) { const s = o.st[z[0]], [x, y] = o.xy(s.lon / 1e7, s.lat / 1e7); a = Math.min(a, x); b = Math.max(b, x); d = Math.min(d, y); f = Math.max(f, y); }
    o.zoom = Math.max(0.8, Math.min(12, w * 0.75 / Math.max(1, b - a), h * 0.65 / Math.max(1, f - d))); const B = Z.map((z) => o.xy(o.st[z[0]].lon / 1e7, o.st[z[0]].lat / 1e7)), X = B.map((p) => p[0]), Y = B.map((p) => p[1]); o.px += x0 + w / 2 - (Math.min(...X) + Math.max(...X)) / 2; o.py += h / 2 - (Math.min(...Y) + Math.max(...Y)) / 2;
  }
  /** trasa na mape: plánovaná alebo môjho vlaku */
  kresli(g) {
    if (!this.otvoreny) return; const q = this.moj(), Z = q ? q.Z : this.r && this.r.Z, { graf, o } = { graf: this.o.graf, o: this.o }; if (!Z) return; g.save(); g.lineJoin = g.lineCap = 'round'; g.beginPath(); for (let i = 1; i < Z.length; i++) graf.trat(Z[i - 1][0], Z[i][0]).P.forEach((p, k) => { const [x, y] = o.xy(p[0], p[1]); if (k) g.lineTo(x, y); else g.moveTo(x, y); }); g.strokeStyle = PULT_F.pod; g.lineWidth = 8; g.stroke(); g.strokeStyle = PULT_F.vyb; g.lineWidth = 4.5; g.stroke();
    const B = q ? q.P.map((w) => Z[w[0]][0]) : [this.z, ...this.cez, this.c]; for (const s of B) { const S = o.st[s], [x, y] = o.xy(S.lon / 1e7, S.lat / 1e7); g.beginPath(); g.arc(x, y, 6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = PULT_F.vyb; g.lineWidth = 3; g.stroke(); } g.restore();
  }
}
