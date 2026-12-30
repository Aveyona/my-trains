// Nová trasa pre vlak, ktorý vedie hráč: výpravca ťuká na mape stanice v poradí, posledná je cieľ. Trasa odíde ako príkaz vysielačkou (src/radio-pult.js), rozhodne rušňovodič.
import { cestaStanic } from './cestovny.js';
import { PULT_F } from './pult-schema.js';

const NAJ = 12, km = (m) => (m / 1000).toFixed(m < 10000 ? 1 : 0).replace('.', ',') + ' km';
export class TrasaHraca {
  /** w = okno vlaku mimo grafikonu (TrasaVlaku), miesto na mape majú spoločné */
  constructor(w) { this.w = w; this.o = w.o; this.id = 0; this.P = []; this.C = null; this.ide = 0; }
  get otvoreny() { return !!this.el && !this.el.hidden; }
  hrac() { return this.o.hraci.find((q) => q.id === this.id); }
  html() {
    const { o } = this, el = this.el = document.createElement('div'); el.className = 'mt-vtr'; el.hidden = true; o.O('bok').parentNode.append(el);
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; const f = { zavri: () => this.skry(), von: () => { this.P.splice(+b.dataset.i, 1); this.prepocitaj(); }, posli: () => this.posli() }[b.dataset.h]; if (f) f(); });
    el.addEventListener('change', (e) => { const s = this.w.najdi(e.target.value); if (s === null || s < 0) return; this.pridaj(s); });
    const vyber = o.vyberStan.bind(o); o.vyberStan = (s) => { if (!this.otvoreny) return vyber(s); if (s >= 0) this.pridaj(s); };
  }
  otvor(id) { if (!this.w.dis) return; if (!this.el) this.html(); this.w.skry(); if (id !== this.id) this.P = []; this.id = id; if (!this.hrac()) return this.o.h.toast('Hráč už nie je pripojený.', 'bad'); this.o.vStan = -1; this.o.vTrasa = null; this.el.hidden = false; this.w.tl.hidden = true; clearInterval(this.tk); this.tk = setInterval(() => this.prepocitaj(), 4000); this.prepocitaj(); const d = this.hrac().d, z = d.stoji >= 0 ? d.stoji : d.st; if (z >= 0) { this.w.zarovnaj([[z]], this.el); this.o.kresli(); } }
  skry() { clearInterval(this.tk); if (!this.otvoreny) return; this.el.hidden = true; this.w.tl.hidden = !this.w.dis; this.o.kresli(); }
  /** cesta od vlaku cez zvolené stanice bez otáčania; text = prečo nejde */
  cesta(P, otoc = 0) {
    const q = this.hrac(), { o } = this; if (!q) return 'Hráč už nie je pripojený.'; const d = q.d, z = d.stoji >= 0 ? d.stoji : d.st; if (!(z >= 0) || !o.m) return 'Poloha vlaku ešte nie je známa.'; const s = Math.sin(d.a), sm = Math.abs(s) > 0.15 ? (s < 0 ? 1 : 0) : (Math.cos(d.a) > 0 ? 1 : 0); let u = z * 2 + (otoc ? 1 - sm : sm), m = 0; const L = [z];
    for (let i = 0; i < P.length; i++) { if (!i && P[0] === z) { if (d.stoji >= 0) return `Vlak už v stanici ${o.meno(z)} stojí.`; continue; } const T = cestaStanic(o.m.g, u, P[i]); if (!T) return `Do stanice ${o.meno(P[i])} sa vlak ${i ? `zo stanice ${o.meno(P[i - 1])} ` : ''}bez obrátenia nedostane.`; m += T[T.length - 1].d; u = T[T.length - 1].k; for (const x of T.slice(1)) L.push(x.k >> 1); } if (otoc) return { L, m }; const B = m > 60000 && this.cesta(P, 1); return { L, m, obch: !!B && typeof B !== 'string' && B.m * 2 < m };
  }
  pridaj(s) { const { o } = this, t = (x) => o.h.toast(o.h.esc(x), 'bad'); if (this.P[this.P.length - 1] === s) return t(`Stanica ${o.meno(s)} už je cieľom.`); if (this.P.length >= NAJ) return t(`Trasa môže mať najviac ${NAJ} staníc.`); const r = this.cesta([...this.P, s]); if (typeof r === 'string') return t(r); this.P.push(s); this.prepocitaj(); this.w.zarovnaj(r.L.map((x) => [x]), this.el); o.kresli(); }
  prepocitaj() { if (!this.otvoreny) return; this.C = this.cesta(this.P); this.kresliOkno(); this.o.kresli(); }
  async posli() {
    const { o } = this, C = this.C; if (this.ide || !this.P.length || typeof C === 'string') return; const ciel = this.P[this.P.length - 1], q = this.hrac(); this.ide = 1; this.kresliOkno(); let ok = false;
    try { if (o.vysielac) ok = await o.vysielac.trasa(q.id, { P: this.P.slice(), ciel, km: C.m / 1000 }); else { o.posli({ typ: 'trasa', komu: q.id, ciel, text: this.P.length > 1 ? 'Cez ' + this.P.slice(0, -1).map((s) => o.meno(s)).join(', ') : '' }); ok = true; } } finally { this.ide = 0; }
    if (ok) { o.h.toast(`Trasa je odoslaná, <b>${o.h.esc(q.meno)}</b> ju môže prijať alebo odmietnuť.`, 'ok'); this.P = []; this.skry(); } else this.kresliOkno();
  }
  kresliOkno() {
    const { o, C } = this, e = o.h.esc, q = this.hrac(); let H = '<div class="vh"><b>Nová trasa pre vlak</b><button data-h="zavri">Zavrieť</button></div>';
    if (!q) H += '<p>Hráč už nie je pripojený.</p>'; else { H += `<p><b>${e(q.d.vlak)}</b>, vedie ho ${e(q.meno)}.<br>${q.d.stoji >= 0 ? 'Stojí v stanici ' + e(o.meno(q.d.stoji)) : q.d.st >= 0 ? 'Ide k stanici ' + e(o.meno(q.d.st)) : 'Je na trati'}.</p><p>Ťukaj na mape stanice v poradí, ako cez ne vlak pôjde. Posledná je cieľ.</p>`;
      if (this.P.length) H += `<ol class="hst">${this.P.map((s, i) => `<li><span>${e(o.meno(s))}${i === this.P.length - 1 ? '<small>cieľ</small>' : ''}</span><button data-h="von" data-i="${i}" aria-label="Vynechať stanicu ${e(o.meno(s))}">×</button></li>`).join('')}</ol>`; if (this.P.length < NAJ) H += `<label>${this.P.length ? 'Ďalšia stanica' : 'Prvá stanica'}<input data-k="hst" list="mt-hst" placeholder="Napíš názov alebo ťukni na mape"></label><datalist id="mt-hst">${this.zoz || (this.zoz = o.st.map((s) => `<option value="${e(s.name)}">`).join(''))}</datalist>`;
      if (typeof C === 'string') H += this.P.length ? `<p class="zle">${e(C)}</p>` : ''; else if (this.P.length) H += `<p>Spolu ${km(C.m)}.</p>${C.obch ? '<p class="zle">Vlak je otočený opačným smerom, preto pôjde veľkou obchádzkou.</p>' : ''}<div class="vt"><button class="main" data-h="posli"${this.ide ? ' disabled' : ''}>${this.ide ? 'Posielam…' : 'Poslať trasu vlaku'}</button></div>`; }
    if (H === this.lH) return; const i = this.el.querySelector('input'), v = i && i.value, f = i && document.activeElement === i; this.lH = H; this.el.innerHTML = H; if (v && f) { const n = this.el.querySelector('input'); if (n) { n.value = v; n.focus(); } }
  }
  kresli(g) {
    const { o, C } = this; if (!this.otvoreny || !this.P.length || !C || typeof C === 'string') return; g.save(); g.lineJoin = g.lineCap = 'round'; g.beginPath(); const G = o.graf, bod = (s) => [o.st[s].lon / 1e7, o.st[s].lat / 1e7]; for (let i = 1; i < C.L.length; i++) (G && G.d.g[C.L[i - 1] + '-' + C.L[i]] ? G.trat(C.L[i - 1], C.L[i]).P : [bod(C.L[i - 1]), bod(C.L[i])]).forEach((p, k) => { const [x, y] = o.xy(p[0], p[1]); if (k) g.lineTo(x, y); else g.moveTo(x, y); }); g.strokeStyle = PULT_F.pod; g.lineWidth = 8; g.stroke(); g.strokeStyle = PULT_F.vyb; g.lineWidth = 4.5; g.stroke();
    for (const s of this.P) { const S = o.st[s], [x, y] = o.xy(S.lon / 1e7, S.lat / 1e7); g.beginPath(); g.arc(x, y, 6, 0, 7); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = PULT_F.vyb; g.lineWidth = 3; g.stroke(); } g.restore();
  }
}
/** tlačidlá na karte hráča na pulte */
export const hracTl = (id) => `<div class="tl2"><button class="main" data-rad="${id}">Vysielačka</button><button data-a="trasah" data-id="${id}">Naplánovať novú trasu</button></div>`;
