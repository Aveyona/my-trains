// Jednotné ovládanie na všetkých zariadeniach: páka brzdy vľavo, páka ťahu vpravo, ostatné príkazy v ponuke vpravo hore.
// Farby pák určuje model rušňa (model.pult), aby sedeli k jeho kabíne.

const P = {
  okno: 'M4 4h16v16H4zM4 12h16M12 4v8M9 20c0-4 6-4 6 0', horn: 'M4 10v4h3l9 5V5l-9 5zM19 9c1.2 1.8 1.2 4.2 0 6', hornV: 'M4 13v4h3l7 4V9l-7 4zM18 14V3M15 6l3-3 3 3', hornP: 'M3 9h11v3h7M3 9v2M14 12a5 5 0 1 1-9 0M9 6V3M13 6l2-2', light: 'M12 5c9 0 9 14 0 14-3-4-3-10 0-14zM8 7 3 6M7 12H2M8 17l-5 1', wiper: 'M4 9c5-4 11-4 16 0M12 20 7 8M12 20l6-9', rev: 'M7 20V5M3 9l4-4 4 4M17 4v15M13 15l4 4 4-4', view: 'M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', walk: 'M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 8v7M12 10l-4 3M12 10l4 2M12 15l-4 6M12 15l4 6', vlak: 'M6 4h12v13H6zM6 11h12M9 21l-2 0M8 17l-3 4M16 17l3 4M9 14h.1M15 14h.1', karta: 'M3 5h18v14H3zM8 9a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM5 17c0-4 6-4 6 0M14 10h4M14 14h4', spriahlo: 'M3 9h6v6H3zM15 9h6v6h-6zM9 12h2M13 12h2M12 5v3M12 16v3', chat: 'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5', radio: 'M8 8h9v13H8zM10 8V2M11 12h3M11 16h.1M14 16h.1', cabin: 'M4 8h13l-3-3M20 16H7l3 3', von: 'M4 3h10v18H4zM11 12h.1M14 12h7M18 9l3 3-3 3', map: 'M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14', vzhlad: 'M12 3a9 9 0 1 0 0 18c2 0 1-2 1-3s1-2 3-2h2c2 0 3-2 3-4 0-5-4-9-9-9zM8 10h.1M12 7h.1M16 10h.1', menu: 'M4 7h16M4 12h16M4 17h16', emerg: 'M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 7v6M12 16.500h.1', viac: 'M5 12h.1M12 12h.1M19 12h.1', zavri: 'M6 6l12 12M18 6 6 18',
};
const ik = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n]}"/></svg>`;
const but = (a, t, c = '') => `<button data-d="${a}" class="${c}" aria-label="${t}">${ik(a)}<span>${t}</span></button>`;
/** tlačidlá pri pákach na dotykovom displeji */
const rych = (a, t, c = '') => `<button type="button" data-d="${a}" class="${c}" aria-label="${t}">${ik(a)}</button>`;
const VIAC = [['light', 'Svetlá'], ['wiper', 'Stierače'], ['horn', 'Húkať'], ['hornV', 'Vysoký tón'], ['hornP', 'Píšťala'], ['emerg', 'Rýchlobrzda', 'stop'], ['rev', 'Smer'], ['view', 'Pohľad'], ['okno', 'Okienko'], ['walk', 'Vstať'], ['vlak', 'Do vlaku'], ['von', 'Vystúpiť'], ['radio', 'Vysielačka'], ['chat', 'Nahlásiť poruchu'], ['cabin', 'Druhý koniec'], ['spriahlo', 'Odpojiť vozne'], ['karta', 'Moja karta'], ['menu', 'Menu'], ['zavri', 'Zavrieť']];

export class Dotyk {
  constructor(app, h) {
    this.app = app; this.h = h; const paka = (k, t) => `<div class="paka ${k}" data-p="${k}" role="slider" aria-label="${t}" aria-valuemin="0" aria-valuemax="10" tabindex="0"><div class="drah">${'<i></i>'.repeat(11)}<u></u></div><span>${t}</span></div>`;
    const E = this.el = document.createElement('div'); E.className = 'mt-dot'; E.innerHTML = `<div class="lavy">${paka('brzda', 'Brzda')}<div class="rych">${rych('emerg', 'Rýchlobrzda', 'stop')}${rych('rev', 'Smer')}</div><div class="joy" data-j aria-label="Chôdza"><u></u></div></div><div class="pravy">${paka('tah', 'Ťah')}<div class="rych">${rych('view', 'Pohľad')}${rych('horn', 'Húkať')}</div></div><button class="tri" aria-label="Ďalšie ovládanie" aria-expanded="false">${ik('viac')}</button><div class="viac" hidden>${VIAC.map((q) => but(...q)).join('')}</div>`;
    app.append(E); this.V = E.querySelector('.viac'); this.T = E.querySelector('.tri'); this.naviaz();
  }
  /** farby podľa kabíny rušňa */
  pult(m) { const q = (m && m.pult) || {}; for (const [k, v] of [['--plech', q.plech || '#3a413c'], ['--tah', q.tah || '#2b8f46'], ['--brzda', q.brzda || '#c63323']]) this.el.style.setProperty(k, v); }
  tah(v) { const { S, snd } = this.h; v = Math.max(0, Math.min(10, v)); if (v === S.power && !S.brake) return; S.emerg = false; if (v > 0) S.brake = 0; S.power = v; snd.stupen('tah'); this.brn(); this.krok(); }
  brzda(v) { const { S, snd } = this.h; v = Math.max(0, Math.min(10, v)); if (v === S.brake && !S.power) return; const u = v < S.brake; if (v < 10) S.emerg = false; if (v > 0) S.power = 0; S.brake = v; snd.stupen('brzda', u); this.brn(); this.krok(); }
  brn() { try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) { /* bez vibrácií */ } }
  ponuka(on) { this.V.hidden = !on; this.T.setAttribute('aria-expanded', String(on)); }
  naviaz() {
    const E = this.el, { S, act, hud, snd, ukon } = this.h, drz = (q, dolu, tah, hore) => { q.addEventListener('pointerdown', (e) => { e.preventDefault(); q.setPointerCapture(e.pointerId); q._id = e.pointerId; dolu(e); }); q.addEventListener('pointermove', (e) => { if (q._id === e.pointerId && tah) tah(e); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) q.addEventListener(n, (e) => { if (q._id !== e.pointerId) return; q._id = null; if (hore) hore(e); }); };
    this.T.onclick = () => this.ponuka(this.V.hidden);
    E.querySelectorAll('[data-d]').forEach((b) => { const a = b.dataset.d; if (/^horn/.test(a)) return drz(b, () => { ukon(a); snd.horn(true, { hornV: 'v', hornP: 'p' }[a]); }, null, () => snd.horn(false)); b.onclick = () => { if (!/^(light|wiper|rev|view)$/.test(a)) this.ponuka(false); if (a === 'zavri') return; ukon(a); act[a](); hud(); this.brn(); if (/^(walk|vlak|view|cabin|von)$/.test(a)) this.h.mysou(); b.blur(); }; });
    E.querySelectorAll('[data-p]').forEach((q) => { const k = q.dataset.p, D = q.querySelector('.drah'), daj = (e) => { const r = D.getBoundingClientRect(); this[k](Math.round(Math.max(0, Math.min(1, (r.bottom - 14 - e.clientY) / (r.height - 28))) * 10)); hud(); }; drz(q, (e) => { ukon('up'); daj(e); }, daj); });
    const J = E.querySelector('[data-j]'), u = J.firstChild, joy = (e) => { const r = J.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } u.style.transform = `translate(${x * R * 0.6}px,${y * R * 0.6}px)`; S.tw = Math.abs(y) < 0.12 ? 0 : -y; S.tr = Math.abs(x) < 0.12 ? 0 : x; }; drz(J, joy, joy, () => { S.tw = S.tr = 0; u.style.transform = ''; });
  }
  /** prenesie stav vlaku do pák a ponuky */
  krok() {
    const { S } = this.h, E = this.el, pes = S.view === 4 || (S.view === 0 && S.sit < 0); for (const [k, v] of [['tah', S.power], ['brzda', S.brake]]) { const q = E.querySelector(`[data-p=${k}]`); q.querySelector('u').style.bottom = `calc(${v * 10}% - ${v * 2.8}px)`; q.setAttribute('aria-valuenow', v); }
    this.app.classList.toggle('mt-chodi', pes); const vz = E.querySelector('[data-d=spriahlo]'), vt = this.h.vozne(); vz.hidden = !vt; if (vt) { vz.disabled = Math.abs(S.v) > 0.05; if (vz.lastChild.textContent !== vt) { vz.lastChild.textContent = vt; vz.setAttribute('aria-label', vt); } } for (const [a, on] of [['light', S.light], ['wiper', S.stier], ['emerg', S.emerg]]) E.querySelectorAll(`[data-d=${a}]`).forEach((b) => b.setAttribute('aria-pressed', String(!!on))); const sp = E.querySelector('[data-d=walk] span'), n = pes ? 'Sadnúť' : 'Vstať'; if (sp.textContent !== n) sp.textContent = n; const sm = E.querySelector('.viac [data-d=rev] span'), m = S.rev > 0 ? 'Vpred' : 'Vzad'; if (sm.textContent !== m) sm.textContent = m;
  }
}
