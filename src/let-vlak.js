// Vlakové misie letísk (hlev1 až hlev3, data/misie-letiska-2.json): cestujúcich vezie len vlak a v cieli ho čaká odlet. Panel ukazuje, koľko ostáva do odletu, a vysielačka to cestou pripomína.
// Rezervu po príchode podľa rozpisu a neskorý príchod počíta server (MYTN_LEV v includes/letiska-vlak.php), čísla musia byť rovnaké.
/** rez = minúty od príchodu podľa rozpisu do odletu; skor = o koľko minút menej ostane po prvej úlohe a v; t = oznámenie po nej; volaj = veta letiska, @ sú minúty */
export const LETY = {
  hlev1: { rez: 1, skor: 5, t: 'Zbor je celý, ale čakanie zobralo päť minút. Teraz ten čas treba dohnať.', volaj: 'Tu letisko. Odlet zboru je o @, nástup sa už začal.' },
  hlev2: { rez: 3, skor: 0, t: '', volaj: 'Tu letisko. Cestujúci už sedia v lietadle a bez pilota vydržia čakať ešte @.' },
  hlev3: { rez: 2, skor: 10, t: 'Tu letisko. Búrka sa blíži, lietadlo odletí o desať minút skôr. Poponáhľajte sa, prosím.', volaj: 'Tu letisko. Sneženie silnie, odlietame o @.' },
};
const min = (n) => `${n} ${n === 1 ? 'minútu' : n < 5 ? 'minúty' : 'minút'}`, mmss = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

export class LetVlak {
  /** h = { online(), radio(kto, text), snd } */
  constructor(h) { this.h = h; this.t = 0; this.id = 0; }
  get m() { const o = this.h.online(), c = o && o.cp; return c && c.misia && LETY[c.misia.vl] ? c : null; }
  /** úloha, po ktorej je menej času, už skončila */
  skorsi(c) { const K = c.misia.kroky; return !K || !K.L[0] || /^(ok|zle|nic)$/.test(K.L[0].s); }
  /** ms do odletu; zdržanie, ktoré hráč nezavinil, sa neráta */
  ostava(c, now = Date.now()) { const L = LETY[c.misia.vl], b = c.body[c.body.length - 1]; return b.pr + (c.kriz || 0) + (L.rez + (this.skorsi(c) ? 0 : L.skor)) * 60000 - (c.hotovo && b.skut ? b.skut : now); }
  /** odsek do panela jazdy */
  html() { const c = this.m; if (!c) return ''; const z = this.ostava(c); return `<div class="boc${z < 0 ? ' zle' : ''}"><b>${z < 0 ? 'Lietadlo už odletelo' : `Do odletu ostáva <span data-odlet>${mmss(z)}</span>`}</b>${z < 0 ? '<span>Dostaneš tretinu odmeny. Misiu môžeš ísť hneď znova.</span>' : ''}</div>`; }
  krok(dt) {
    if ((this.t += dt) < 0.5) return; this.t = 0; const c = this.m; if (!c || c.hotovo) return; const L = LETY[c.misia.vl], o = this.h.online();
    if (this.id !== c.misia.id) { this.id = c.misia.id; this.sk = !L.skor || this.skorsi(c); this.pr = this.ostava(c) < 0; this.n = 0; }
    const z = this.ostava(c), E = o.panel && o.panel.querySelector('[data-odlet]'); if (E && z >= 0) E.textContent = mmss(z);
    if (!this.sk && this.skorsi(c)) { this.sk = 1; this.h.radio(c.misia.vl === 'hlev1' ? 'Zbormajsterka' : 'Letisko', L.t); this.h.snd.beep(620, 0.2); o.cpPanel(); return; }
    if (!this.pr && z < 0) { this.pr = 1; this.h.radio('Letisko', 'Lietadlo muselo odletieť. Dovezte cestujúcich do cieľa, nájdeme im ďalší let.'); o.cpPanel(); return; }
    const d = c.i / Math.max(1, c.body.length - 1), k = d > 0.8 ? 2 : d > 0.5 ? 1 : 0; if (k > this.n) { this.n = k; if (this.sk && z > 60000) this.h.radio('Letisko', L.volaj.replace('@', min(Math.floor(z / 60000)))); }
  }
}
/** na kartu, keď vlak k lietadlu prišiel neskoro */
export const letUsiel = () => '<p class="nova"><b>Lietadlo odletelo bez tvojich cestujúcich.</b> Dostal si tretinu odmeny. Misiu môžeš ísť hneď znova, pripíše sa ti rozdiel.</p>';
