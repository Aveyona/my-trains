// Vysielačka: základ. Hlásenia sú v zozname, hlas pribudne ako súbor (hlas: 'nazov.mp3' v assets/hlasy), zatiaľ len text a šum.
export const HLASENIA = [
  { id: 'prichod', text: (c) => `Dispečer, vlak ${c.vlak} vchádza do stanice ${c.stanica}.`, odpoved: (c) => `Vlak ${c.vlak}, rozumiem, vchod voľný.` },
  { id: 'stojim', text: (c) => `Vlak ${c.vlak} stojí v stanici ${c.stanica}.`, odpoved: (c) => `Rozumiem, vlak ${c.vlak} stojí. Vyčkajte na odchod.` },
  { id: 'odchod', text: (c) => `Vlak ${c.vlak} pripravený na odchod zo stanice ${c.stanica}.`, odpoved: (c) => `Vlak ${c.vlak}, odchod povolený. Šťastnú cestu.` },
  { id: 'porucha', text: (c) => `Vlak ${c.vlak} zastavil na trati pre poruchu.`, odpoved: () => 'Rozumiem, trať zastavujem. Hláste ďalší stav.' },
];
export const NAZVY = { prichod: 'Príchod do stanice', stojim: 'Stojím v stanici', odchod: 'Pripravený na odchod', porucha: 'Porucha na trati' };

export class Vysielacka {
  constructor(app, snd, ctx) {
    this.snd = snd; this.ctx = ctx; const e = this.el = document.createElement('div'); e.className = 'mt-radio'; e.hidden = true;
    e.innerHTML = '<b>Vysielačka</b><div class="log" role="log"></div><div class="tl">' + HLASENIA.map((h) => `<button data-h="${h.id}">${NAZVY[h.id]}</button>`).join('') + '</div>';
    e.addEventListener('click', (q) => { const b = q.target.closest('[data-h]'); if (b) this.say(b.dataset.h); }); app.append(e); this.log = e.querySelector('.log');
  }
  toggle() { clearTimeout(this.skry); const sam = !this.el.hidden && this.el.classList.contains('sama'); this.el.classList.remove('sama'); this.el.hidden = sam && this.el.parentNode && this.el.parentNode.classList.contains('mt-dotyk') ? false : !this.el.hidden; }
  line(who, t) { const p = document.createElement('p'); p.className = who; p.textContent = t; this.log.append(p); while (this.log.children.length > 6) this.log.firstChild.remove(); this.log.scrollTop = 1e6; }
  /** správa od výpravcu: zašumí, prečíta sa nahlas a dá sa potvrdiť */
  prijmi(kto, t, odp, nie) {
    if (this.el.hidden) this.el.classList.add('sama'); this.el.hidden = false; this.snd.radio(0.7); this.line('on', kto + ': ' + t); if (odp) { const b = document.createElement('button'); b.className = 'ok'; b.textContent = nie ? 'Prijať misiu' : 'Rozumiem'; let z = null; b.onclick = () => { b.remove(); if (z) z.remove(); this.snd.radio(0.4); this.line('ja', nie ? 'Misiu prijímam.' : 'Rozumiem.'); odp(); }; if (nie) { z = document.createElement('button'); z.className = 'nie'; z.textContent = 'Odmietnuť'; z.onclick = () => { b.remove(); z.remove(); this.line('ja', 'Misiu neberiem.'); nie(); }; } this.log.append(b); if (z) this.log.append(z); this.log.scrollTop = 1e6; } this.hovor(t); clearTimeout(this.skry); if (!odp) this.skry = setTimeout(() => { this.el.hidden = true; }, 14000);
  }
  hovor(t) { try { const q = window.speechSynthesis; if (!q || this.snd.repro === 0 || this.snd.vol < 0.03 || this.snd.sk.hlas < 0.03) return; const v = q.getVoices(), g = v.find((x) => /^sk/i.test(x.lang)) || v.find((x) => /^cs/i.test(x.lang)); if (!g) return; const u = new SpeechSynthesisUtterance(t); u.voice = g; u.lang = g.lang; u.rate = 1.05; u.pitch = 0.9; u.volume = Math.min(1, this.snd.vol * 1.2 * this.snd.sk.hlas); u.onend = () => this.snd.radio(0.25); q.cancel(); setTimeout(() => q.speak(u), 450); } catch (e) { /* bez hlasu ostane text */ } }
  say(id) { if (this.busy) return; const h = HLASENIA.find((q) => q.id === id), c = this.ctx(); this.busy = true; this.snd.radio(0.5); this.line('ja', h.text(c)); if (this.online && this.online(h.text(c))) { this.busy = false; return; } setTimeout(() => { this.snd.radio(0.9); this.line('on', h.odpoved(c)); this.hovor(h.odpoved(c)); this.busy = false; }, 1900); }
}
