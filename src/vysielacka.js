// Vysielačka: hlásenia číta slovenský hlas prehliadača, každý účastník má iný. Keď hlas chýba, zaznie krátka nahrávka (rozhlas.js).
export const HLASENIA = [
  { id: 'prichod', text: (c) => `Dispečer, vlak ${c.vlak} vchádza do stanice ${c.stanica}.`, odpoved: (c) => `Vlak ${c.vlak}, rozumiem, vchod voľný.` },
  { id: 'stojim', text: (c) => `Vlak ${c.vlak} stojí v stanici ${c.stanica}.`, odpoved: (c) => `Rozumiem, vlak ${c.vlak} stojí. Vyčkajte na odchod.` },
  { id: 'odchod', text: (c) => `Vlak ${c.vlak} pripravený na odchod zo stanice ${c.stanica}.`, odpoved: (c) => `Vlak ${c.vlak}, odchod povolený. Šťastnú cestu.` },
  { id: 'porucha', text: (c) => `Vlak ${c.vlak} zastavil na trati pre poruchu.`, odpoved: () => 'Rozumiem, trať zastavujem. Hláste ďalší stav.' },
];
export const NAZVY = { prichod: 'Príchod do stanice', stojim: 'Stojím v stanici', odchod: 'Pripravený na odchod', porucha: 'Porucha na trati' };

const DRUHY = { Os: 'osobný vlak', REX: 'regionálny expres', Zr: 'zrýchlený vlak', RRR: 'rýchlik', R: 'rýchlik', Ex: 'expres', EC: 'Eurosity', IC: 'Intersity', SC: 'Supersity', EN: 'nočný vlak', Pn: 'nákladný vlak', Lv: 'rušňový vlak', Sl: 'služobný vlak' };
const sklon = (n, a, b, c) => (n === '1' ? a : /^[234]$/.test(n) ? b : /,/.test(n) ? b === 'metre' ? 'metra' : b === 'kilometre' ? 'kilometra' : c : c);
/** text pre hlas: čísla vlakov po dvojiciach, jednotky a skratky slovami */
export function citaj(t) {
  const po2 = (n) => (n.length < 4 ? n : n.length === 4 ? n.slice(0, 2) + ' ' + n.slice(2) : n.slice(0, 2) + ' ' + n.slice(2)).replace(/ 0(\d)/g, ' nula $1'), J = [['km/h', 'kilometer za hodinu', 'kilometre za hodinu', 'kilometrov za hodinu'], ['km', 'kilometer', 'kilometre', 'kilometrov'], ['min', 'minúta', 'minúty', 'minút'], ['ms', 'milisekunda', 'milisekundy', 'milisekúnd'], ['m', 'meter', 'metre', 'metrov'], ['t', 'tona', 'tony', 'ton'], ['s', 'sekunda', 'sekundy', 'sekúnd'], ['€', 'euro', 'eurá', 'eur']];
  t = t.replace(/(\d)[\u00a0\u202f ](?=\d{3}[\u00a0\u202f ]?(€|km|m|t|kg|XP)(?![a-záéíýž]))/g, '$1').replace(/[Vv]lak (?=(Os|REX|Zr|RRR|R|Ex|EC|IC|SC|EN|Pn|Lv|Sl) \d)/g, '').replace(/\b(Os|REX|Zr|RRR|R|Ex|EC|IC|SC|EN|Pn|Lv|Sl) (\d{2,6})\b/g, (q, d, n) => DRUHY[d] + ' ' + po2(n)).replace(/\b(\d{1,2}):(\d{2})\b/g, (q, h, m) => +h + ' hodín' + (+m ? ' ' + +m + ' minút' : ''));
  for (const [z, a, b, c] of J) t = t.replace(new RegExp('(\\d+(?:,\\d+)?)[\\u00a0\\u202f ]?' + z + '(?![\\wáäčďéíĺľňóôŕšťúýž/])', 'g'), (q, n) => n + ' ' + sklon(n, a, b, c)); return t.replace(/\bXP\b/g, 'bodov skúseností').replace(/[🚂<>]/gu, '');
}
/** ktorá nahrávka zastúpi správu, keď prehliadač nemá slovenský hlas */
export const nahrada = (t) => ([[/okamžite zastavte|prešli ste cieľ/i, 'r_stoj'], [/bez povolenia/, 'r_bez'], [/nesprávnej koľaji/, 'r_zla'], [/prejazdná/, 'r_volna'], [/čakajte|vyčkajte/i, 'r_cakaj'], [/nehoda|havári/i, 'r_nehoda'], [/odchod.* povolen/, 'r_odchod'], [/cieľovej stanici/, 'r_ciel'], [/cesta je postavená|staviam vlakovú cestu/, 'r_postav'], [/vchod voľný/, 'r_vchod'], [/^rozumiem|, rozumiem/i, 'r_rozum']].find(([r]) => r.test(t)) || [0, 'r_sprava'])[1];

export class Vysielacka {
  constructor(app, snd, ctx) {
    this.snd = snd; this.ctx = ctx; this.rad = []; this.ide = null; try { window.speechSynthesis.getVoices(); } catch (e) { /* bez hlasu */ } const e = this.el = document.createElement('div'); e.className = 'mt-radio'; e.hidden = true;
    e.innerHTML = '<b>Vysielačka</b><div class="log" role="log"></div><div class="tl">' + HLASENIA.map((h) => `<button data-h="${h.id}">${NAZVY[h.id]}</button>`).join('') + '</div>';
    e.addEventListener('click', (q) => { const b = q.target.closest('[data-h]'); if (b) this.say(b.dataset.h); }); app.append(e); this.log = e.querySelector('.log');
  }
  toggle() { clearTimeout(this.skry); const sam = !this.el.hidden && this.el.classList.contains('sama'); this.el.classList.remove('sama'); this.el.hidden = sam && this.el.parentNode && this.el.parentNode.classList.contains('mt-dotyk') ? false : !this.el.hidden; }
  line(who, t) { const p = document.createElement('p'); p.className = who; p.textContent = t; this.log.append(p); while (this.log.children.length > 6) this.log.firstChild.remove(); this.log.scrollTop = 1e6; }
  /** správa od výpravcu: zašumí, prečíta sa nahlas a dá sa potvrdiť */
  /** odpoveď klávesom 1 alebo 2, keď vysielačka čaká na rozhodnutie */
  volba(i) { const b = [...this.log.querySelectorAll('button')].slice(-2)[i]; if (!b || this.el.hidden || !b.parentNode.querySelector('.nie')) return false; b.click(); return true; }
  prijmi(kto, t, odp, nie, T = nie ? ['Prijať misiu', 'Odmietnuť', 'Misiu prijímam.', 'Misiu neberiem.'] : ['Rozumiem', '', 'Rozumiem.', '']) {
    if (this.meno) kto = this.meno(kto); let zrus = () => {}; const zavri = () => { clearTimeout(this.skry); this.skry = setTimeout(() => { if (!this.log.querySelector('button')) this.el.hidden = true; }, 14000); };
    if (this.el.hidden) this.el.classList.add('sama'); this.el.hidden = false; this.snd.radio(0.7); this.line('on', kto + ': ' + t); if (odp) { const b = document.createElement('button'); b.className = 'ok'; b.textContent = T[0]; let z = null; b.onclick = () => { b.remove(); if (z) z.remove(); this.snd.radio(0.4); this.line('ja', T[2]); this.hovor(T[2], { ja: 1 }); if (nie) zavri(); odp(); }; if (nie) { z = document.createElement('button'); z.className = 'nie'; z.textContent = T[1]; z.onclick = () => { b.remove(); z.remove(); this.line('ja', T[3]); zavri(); nie(); }; } zrus = () => { b.remove(); if (z) z.remove(); zavri(); }; this.log.append(b); if (z) this.log.append(z); this.log.scrollTop = 1e6; } this.hovor(t, { kto }); clearTimeout(this.skry); if (!odp) this.skry = setTimeout(() => { this.el.hidden = true; }, 14000); return zrus;
  }
  hlas() { const q = window.speechSynthesis; if (!q) return null; const v = q.getVoices(); return v.find((x) => /^sk/i.test(x.lang)) || v.find((x) => /^cs/i.test(x.lang)) || null; }
  /** prečíta text; o = { ja: hovorí rušňovodič, kto, po: zavolá sa po dohovorení }. Vráti false, keď sa nehovorí. */
  hovor(t, o = {}) {
    if (this.snd.repro === 0 || this.snd.vol < 0.03 || this.snd.sk.hlas < 0.03) return false; const surne = /okamžite|bez povolenia|^pozor/i.test(t);
    if (surne) { this.rad = []; if (this.ide) { try { window.speechSynthesis.cancel(); } catch (e) { /* nič */ } this.ide.kon(); } } if (this.rad.length > 2) this.rad.shift(); this.rad.push({ t, o }); this.dalsi(); return true;
  }
  dalsi() {
    if (this.ide || !this.rad.length) return; const { t, o } = this.rad.shift(), g = this.hlas(), ide = this.ide = {}; let bol = 0; ide.kon = () => { if (bol) return; bol = 1; clearTimeout(ide.t); if (this.ide === ide) { this.ide = null; this.snd.hovori = 0; } this.snd.radio(0.25); if (o.po) o.po(); setTimeout(() => this.dalsi(), 350); }; ide.t = setTimeout(ide.kon, 5000 + t.length * 110);
    if (!g) { const k = o.ja ? null : nahrada(t); if (!k || !this.nahravka) return void setTimeout(ide.kon, 1200); this.snd.radio(0.3); this.nahravka(k).then(ide.kon, ide.kon); return; } // bez slovenského hlasu v prehliadači zaznie nahrávka
    try { const u = new SpeechSynthesisUtterance(citaj(t)); u.voice = g; u.lang = g.lang; const h = o.ja ? 0 : [...(o.kto || '')].reduce((a, z) => (a * 31 + z.charCodeAt(0)) % 997, 7); u.rate = o.ja ? 1.12 : 1.02 + (h % 5) * 0.02; u.pitch = o.ja ? 1.15 : 0.72 + (h % 7) * 0.05; u.volume = Math.min(1, this.snd.vol * 1.2 * this.snd.sk.hlas); u.onend = u.onerror = ide.kon; ide.u = u; this.snd.radio(0.35); setTimeout(() => { if (!bol) { this.snd.hovori = 1; window.speechSynthesis.speak(u); } }, 380); } catch (e) { ide.kon(); }
  }
  say(id) {
    if (this.busy) return; const h = HLASENIA.find((q) => q.id === id), c = this.ctx(); this.busy = true; this.snd.radio(0.5); this.line('ja', h.text(c)); const on = this.online && this.online(h.text(c)); let hot = 0; const po = () => { if (hot) return; hot = 1; this.busy = false; if (on) return; this.snd.radio(0.6); this.line('on', h.odpoved(c)); this.hovor(h.odpoved(c), { kto: 'Výpravca' }); };
    if (this.hovor(h.text(c), { ja: 1, po: () => setTimeout(po, 500) })) setTimeout(po, 12000); else setTimeout(po, 1900);
  }
}
