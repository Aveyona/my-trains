// Spoločný panel s možnosťami na výber: rozhovor, práca sprievodcu a miesto, na ktorom hráč sedí. Vyberá sa ťuknutím, myšou alebo číslicami.
// Naraz vidno len to najdôležitejšie; kto = kľúč z PORADIA.
const PORADIE = ['spanok', 'pribeh', 'rogalo', 'lod', 'let', 'pol', 'polo', 'polz', 'polm', 'rozhovor', 'spolu', 'kufor', 'udalost', 'elek', 'karci', 'kna', 'hladac', 'pomoc', 'farma', 'fan', 'kostolany', 'piestany', 'sklad', 'pezinok', 'trnava', 'partak', 'drezina', 'para', 'vyk', 'bana', 'sprievodca', 'stali', 'cesta', 'auto', 'taxitel', 'autozam', 'cestaon', 'kamarat', 'miesto', 'vystup', 'pumpa', 'taxin'];
// Pešo má najdôležitejší úkon (prvý s main, alebo ten s e: 1) kláves E a odloženie, zavretie či „Teraz nie“ kláves Q. Rozhovory (rec: 1) a výber z viacerých rovnocenných možností majú číslice.
// Zrušenie misie na Q zámerne nie je, stlačilo by sa pri chôdzi omylom. Číslice fungujú vždy, aj keď je na tlačidle písmeno.
const ODLOZ = /^(Teraz nie|Schovať|Odložiť|Zavrieť|Späť$|Nechať)/;
/** ponuky, ktoré len sprevádzajú cestu: keď je pri hráčovi niečo na použitie (dvere, sedadlo), E patrí tomu */
const BOCNE = new Set(['stali', 'cesta', 'cestaon', 'taxitel', 'taxin', 'autozam', 'kamarat', 'rogalo']);

export class Volby {
  /** h = { app, touch, esc, zaneprazdneny() = číslice 1 a 2 patria inej otázke, bezi() = hrá sa jazda, peso() = hráč chodí a platia klávesy E a Q, pri() = E má pri hráčovi aj iný úkon, klaves(akcia) = názov klávesu } */
  constructor(h) {
    this.h = h; this.O = {}; this.kto = null; this.H = ''; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-volby'; E.hidden = true; E.setAttribute('role', 'group'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { b.blur(); this.volba(+b.dataset.i); } });
    addEventListener('keydown', (e) => { const n = /^(?:Digit|Numpad)([3-9])$/.exec(e.code); if (!n || e.repeat || e.ctrlKey || e.altKey || e.metaKey || this.el.hidden || !h.bezi() || h.zaneprazdneny() || (e.target.closest && e.target.closest('input,textarea,select,[contenteditable=true]'))) return; if (this.volba(+n[1] - 1)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  }
  /** o = { nadpis, pod, text, volby: [{ t, f, main, bad }], rec: 1 = rozhovor, html = väčší obsah pod textom, siroky: 1 = panel cez šírku obrazovky } alebo null = zavrieť; texty musia byť už ošetrené cez esc */
  ukaz(kto, o) { if (o) this.O[kto] = o; else delete this.O[kto]; this.kresli(); }
  je(kto) { return !!this.O[kto]; }
  kresli() {
    const k = PORADIE.find((q) => this.O[q]) || null, o = k && this.O[k], E = this.el, vid = !!o && this.h.bezi(); this.kto = k; if (E.hidden === vid) E.hidden = !vid; if (!vid) { this.H = ''; this.P = null; return; }
    const P = (this.P = this.pesi(o, k)), H = `<div class="hl"><b>${o.nadpis}</b>${o.pod ? `<span class="malo">${o.pod}</span>` : ''}</div>${o.text ? `<p aria-live="polite">${o.text}</p>` : ''}${o.html || ''}<div class="li">${o.volby.map((v, i) => `<button type="button" data-i="${i}"${v.main ? ' class="main"' : ''}>${this.h.touch ? '' : `<i>${i === P.e ? P.E : i === P.q ? P.Q : i + 1}</i> `}${v.t}</button>`).join('')}</div>`; if (H !== this.H) { this.H = H; E.dataset.k = k; E.toggleAttribute('data-rec', !!o.rec); E.toggleAttribute('data-siroky', !!o.siroky); E.innerHTML = H; }
  }
  /** ktorá možnosť má pešo E a ktorá Q (−1 = žiadna) a ako sa tie klávesy volajú */
  pesi(o, k) {
    const N = { e: -1, q: -1 }, { h } = this; if (!o || o.rec || !h.peso || !h.peso()) return N; const V = o.volby, E = h.klaves('ukon'), Q = h.klaves('zrus');
    let e = V.findIndex((v) => v.e); if (e < 0) e = V.findIndex((v) => v.main); if (e >= 0 && BOCNE.has(k) && h.pri()) e = -1; if (E === '–') e = -1;
    const q = Q === '–' ? -1 : V.findIndex((v, i) => i !== e && !v.main && ODLOZ.test(v.t)); return { e, q, E: h.esc(E), Q: h.esc(Q) };
  }
  /** po zmene chôdze alebo miesta prepíše písmená na tlačidlách */
  obnov() { if (!this.P || !this.kto) return; const P = this.pesi(this.O[this.kto], this.kto), p = this.P; if (P.e !== p.e || P.q !== p.q || P.E !== p.E || P.Q !== p.Q) this.kresli(); }
  /** kláves E alebo Q pešo; true = vybavila ho ponuka */
  stlac(a) { this.obnov(); const i = this.P && !this.el.hidden ? this.P[a === 'zrus' ? 'q' : 'e'] : -1; return i >= 0 && !this.h.zaneprazdneny() && this.volba(i); }
  /** má teraz ponuka kláves E? Potom sa na dverách ukáže ich vlastný kláves. */
  maE() { return !!this.P && !this.el.hidden && this.P.e >= 0; }
  /** i-ta možnosť; true = bola tu */
  volba(i) { const o = this.kto && !this.el.hidden && this.O[this.kto], v = o && o.volby[i]; if (!v) return false; v.f(); return true; }
}
