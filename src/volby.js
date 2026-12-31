// Spoločný panel s možnosťami na výber: rozhovor, práca sprievodcu a miesto, na ktorom hráč sedí. Vyberá sa ťuknutím, myšou alebo číslicami 1 až 5.
// Naraz vidno len to najdôležitejšie; kto = kľúč z PORADIA.
const PORADIE = ['spanok', 'pribeh', 'rogalo', 'lod', 'let', 'pol', 'polz', 'polm', 'rozhovor', 'spolu', 'udalost', 'karci', 'kna', 'pomoc', 'farma', 'fan', 'kostolany', 'sklad', 'partak', 'drezina', 'para', 'vyk', 'bana', 'sprievodca', 'stali', 'cesta', 'auto', 'taxitel', 'autozam', 'cestaon', 'kamarat', 'miesto', 'vystup', 'pumpa', 'taxin'];

export class Volby {
  /** h = { app, touch, esc, zaneprazdneny() = číslice 1 a 2 patria inej otázke, bezi() = hrá sa jazda } */
  constructor(h) {
    this.h = h; this.O = {}; this.kto = null; this.H = ''; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-volby'; E.hidden = true; E.setAttribute('role', 'group'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-i]'); if (b) { b.blur(); this.volba(+b.dataset.i); } });
    addEventListener('keydown', (e) => { const n = /^(?:Digit|Numpad)([3-6])$/.exec(e.code); if (!n || e.repeat || e.ctrlKey || e.altKey || e.metaKey || this.el.hidden || !h.bezi() || h.zaneprazdneny() || (e.target.closest && e.target.closest('input,textarea,select,[contenteditable=true]'))) return; if (this.volba(+n[1] - 1)) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  }
  /** o = { nadpis, pod, text, volby: [{ t, f, main, bad }], rec: 1 = rozhovor, html = väčší obsah pod textom, siroky: 1 = panel cez šírku obrazovky } alebo null = zavrieť; texty musia byť už ošetrené cez esc */
  ukaz(kto, o) { if (o) this.O[kto] = o; else delete this.O[kto]; this.kresli(); }
  je(kto) { return !!this.O[kto]; }
  kresli() {
    const k = PORADIE.find((q) => this.O[q]) || null, o = k && this.O[k], E = this.el, vid = !!o && this.h.bezi(); this.kto = k; if (E.hidden === vid) E.hidden = !vid; if (!vid) { this.H = ''; return; }
    const H = `<div class="hl"><b>${o.nadpis}</b>${o.pod ? `<span class="malo">${o.pod}</span>` : ''}</div>${o.text ? `<p aria-live="polite">${o.text}</p>` : ''}${o.html || ''}<div class="li">${o.volby.map((v, i) => `<button type="button" data-i="${i}"${v.main ? ' class="main"' : ''}>${this.h.touch ? '' : `<i>${i + 1}</i> `}${v.t}</button>`).join('')}</div>`; if (H !== this.H) { this.H = H; E.dataset.k = k; E.toggleAttribute('data-rec', !!o.rec); E.toggleAttribute('data-siroky', !!o.siroky); E.innerHTML = H; }
  }
  /** i-ta možnosť; true = bola tu */
  volba(i) { const o = this.kto && !this.el.hidden && this.O[this.kto], v = o && o.volby[i]; if (!v) return false; v.f(); return true; }
}
