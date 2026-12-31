// Obsluha točne: samotný rušeň zájde na most, hráč vyberie koľaj a most sa s ním otočí. K rušňu, ktorý čaká na koľaji pri jame, sa most natočí sám.
import { naTocni } from './net.js';
import { DEPA_STAVBY } from './modely/stavby/depa.js';
import { TOCNE_STAVBY } from './modely/stavby/tocne.js';

/** model točne: skutočná zo zoznamu, na pozemku hráča T.model = { nazov, most, a: otočenie pozemku } */
const model = (T) => T.model || TOCNE_STAVBY[T.i] || { nazov: 'Súkromná točňa' };
const RYCH = 0.14, BLIZKO = 45, rozd = (a) => Math.atan2(Math.sin(a), Math.cos(a));
const DEPO_E = new Set(DEPA_STAVBY.filter((m) => m.druh === 'depo').flatMap((m) => m.hrany));

export class Tocne {
  /** h = { app, S, net, vlak, center, esc, toast, snd, volne(), ticho() → rušeň stojí v depe a ukazuje sa panel opravy, duchovia() → [{ e, d, f, a, meno }] vlaky ostatných hráčov } */
  constructor(h) {
    this.h = h; this.t = 0; this.H = ''; this.ide = null; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-opr mt-toc'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
    E.onclick = (e) => { const b = e.target.closest('[data-t]'); if (!b || this.ide || !this.T) return; b.blur(); const v = b.dataset.t; if (v === 'obrat') this.spusti(this.T, this.T.u + Math.PI); else if (v === 'na') this.naKolaj(+E.querySelector('select').value); else this.susedna(+v); };
    E.addEventListener('keydown', (e) => e.stopPropagation()); E.onchange = (e) => { if (e.target.matches('select')) { this.vyber = +e.target.value; e.target.blur(); } };
  }
  /** stojí na moste celý rušeň sám, bez vozňov? */
  cely(T) { const { vlak, net } = this.h, L = net.edges[T.e].len; return !vlak.voz.length && vlak.P.length === 1 && vlak.P[0].e === T.e && [vlak.H.s, vlak.T.s].every((s) => s > 0.7 && s < L - 0.7); }
  /** rušeň skoro taký dlhý ako most (475.1 s tendrom) by pri otáčaní prečnieval, preto sa najprv posunie presne do stredu */
  dlhy(T) { return this.drzi && this.h.vlak.loko && this.h.vlak.loko.len > 2 * T.r - 2; }
  /** posúva rušeň k stredu mosta; true = ešte nie je v strede */
  stred(T, dt) { const { vlak, net } = this.h, o = net.edges[T.e].len / 2 - (vlak.H.s + vlak.T.s) / 2; if (Math.abs(o) < 0.02) return false; vlak.move(Math.sign(o) * vlak.H.d * Math.min(Math.abs(o), 0.7 * dt)); return true; }
  /** je predok rušňa na konci mosta, ktorý ukazuje do smeru u? 1 áno, 0 nie */
  get predok() { return this.h.S.front.d > 0 ? 1 : 0; }
  smer(T) { return T.u + (this.predok ? 0 : Math.PI); }
  /** cudzí vlak na moste alebo práve prechádza cez okraj */
  cudzi(T) { return this.h.duchovia().find((q) => q.e === T.e || (q.P || []).some((p) => p[0] === T.e)); }
  meno(q) { return this.mena.get(q.k); }
  menovky(T) { let k = 0, d = 0; this.mena = new Map(T.K.map((q) => [q.k, T.poz ? (q.k & 1 ? 'Výjazd na trať' : 'Koľaj do haly') : DEPO_E.has(q.k >> 1) ? `Depo, stojisko ${++d}` : `Koľaj ${++k}`])); }
  naKolaj(k) { const T = this.T, q = T.K.find((o) => o.k === k); if (q) { this.vyber = k; this.spusti(T, T.u + rozd(q.u - this.smer(T))); } }
  susedna(s) { const T = this.T, u = this.smer(T), D = T.K.map((q) => ({ q, d: ((q.u - u) * s % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) })).filter((o) => o.d > 0.02 && o.d < 6.26).sort((a, b) => a.d - b.d)[0]; if (D) { this.vyber = D.q.k; this.spusti(T, T.u + s * D.d); } }
  spusti(T, ciel) {
    if (this.ide || Math.abs(ciel - T.u) < 1e-4) return; if (this.cudzi(T)) return this.h.toast('Točňu práve používa iný hráč, počkaj chvíľu.', 'bad'); const S = this.h.S; if (this.h.vlak.P.some((p) => p.e === T.e)) { if (!this.cely(T)) return this.h.toast('Rušeň ešte nestojí celý na moste.', 'bad'); if (Math.abs(S.v) > 0.05) return this.h.toast('Najprv zastav.', 'bad'); S.power = 0; S.brake = Math.max(4, S.brake); }
    this.ide = { T, od: T.u, ciel, v: 0, zv: 0 }; this.h.net.natocMost(T, T.u, false); this.h.snd.hit(0.5, 160);
  }
  /** most sa hýbe s rušňom, preto musí stáť */
  get drzi() { return !!this.ide && this.h.vlak.P.some((p) => p.e === this.ide.T.e); }
  model(T) { const m = model(T); if (m.most) m.most.rotation.y = (m.a || 0) - T.u; }
  uloz() { const o = {}; for (const T of this.h.net.toc.values()) if (T.m) o[T.i] = +T.u.toFixed(5); return o; }
  obnov(o) { for (const [i, u] of Object.entries(o || {})) { const T = this.h.net.toc.get(+i); if (T && Number.isFinite(+u)) { T.m = 1; this.h.net.natocMost(T, +u, true); this.model(T); } } }
  krok(dt) {
    const { net, S, snd } = this.h, I = this.ide;
    if (I && net.toc.get(I.T.i) !== I.T) this.ide = null;
    else if (I && this.dlhy(I.T) && this.stred(I.T, dt)) { S.v = 0; S.power = 0; }
    else if (I) {
      const zv = I.ciel - I.T.u, s = Math.sign(zv), br = Math.sqrt(2 * 0.05 * Math.abs(zv)); I.v = Math.min(I.v + 0.05 * dt, RYCH, Math.max(0.012, br)); const d = Math.min(Math.abs(zv), I.v * dt); if (this.drzi) { S.v = 0; S.power = 0; }
      I.T.m = 1; if (Math.abs(zv) - d < 1e-5) { net.natocMost(I.T, rozd(I.ciel), true); this.ide = null; snd.hit(0.7, 120); if (this.h.vlak.P.some((p) => p.e === I.T.e)) snd.beep(990, 0.15); this.t = 0; } else { net.natocMost(I.T, I.T.u + s * d, false); if ((I.zv -= dt) <= 0) { I.zv = 0.55; if (Math.hypot(I.T.x - this.h.center.x, I.T.z - this.h.center.z) < 120) snd.hit(0.12, 210); } } this.model(I.T);
    }
    if ((this.t -= dt) > 0) return; this.t = 0.25; this.panel();
  }
  panel() {
    const { net, S, vlak, center, esc } = this.h; let T = null, bd = 1e9; for (const q of net.toc.values()) { const d = Math.hypot(q.x - center.x, q.z - center.z); if (d < bd) { bd = d; T = q; } }
    for (const g of this.h.duchovia()) if (naTocni(g.e)) { const Q = [...net.toc.values()].find((q) => q.e === g.e); if (!Q || (this.ide && this.ide.T === Q) || vlak.P.some((p) => p.e === Q.e)) continue; const c = g.f * g.d, u = Math.atan2(-Math.cos(g.a) * c, -Math.sin(g.a) * c), q = Q.K.find((k) => Math.abs(rozd(k.u - u)) < 0.012), p = Q.K.find((k) => Math.abs(rozd(k.u - u - Math.PI)) < 0.012); Q.m = 1; net.natocMost(Q, q ? q.u : p ? rozd(p.u + Math.PI) : u, true); this.model(Q); } // cudzí rušeň si most natočil sám
    if (!T || bd > T.r + BLIZKO + 15 || !S.run || S.havaria || S.sleduj || !S.front || !this.h.volne()) { this.el.hidden = true; this.T = null; return; }
    if (this.T !== T) { this.T = T; this.vyber = null; this.menovky(T); } const hl = (p) => `<div class="hl"><b>${esc(model(T).nazov)}</b><span>${p}</span></div>`, na = vlak.P.some((p) => p.e === T.e); let t = '';
    if (na) {
      if (this.ide) t = hl('') + '<p>Most sa otáča, stoj.</p>'; else if (vlak.voz.length) t = hl('') + '<p>Točňa otočí len samotný rušeň. Vozne nechaj na koľaji pred ňou, odpojíš ich klávesom G.</p>'; else if (!this.cely(T)) t = hl('') + `<p>${vlak.L > 2 * T.r - 1.4 ? 'Toto vozidlo je na túto točňu dlhé.' : 'Zájdi celým rušňom na most a zastav v strede.'}</p>`; else if (Math.abs(S.v) > 0.05) t = hl('') + '<p>Zastav na moste.</p>';
      else { const q = T.spoj[this.predok], z = T.spoj[1 - this.predok]; if (this.vyber === null || !T.K.some((k) => k.k === this.vyber)) this.vyber = (q || T.K[0]).k; t = hl('') + `<p>Vpredu: ${q ? esc(this.meno(q)) : 'bez koľaje'}. Vzadu: ${z ? esc(this.meno(z)) : 'bez koľaje'}.</p><div class="tl"><select aria-label="Kam otočiť rušeň">${T.K.map((k) => `<option value="${k.k}"${k.k === this.vyber ? ' selected' : ''}>${esc(this.meno(k))}</option>`).join('')}</select><button type="button" class="main" data-t="na">Otočiť na vybranú koľaj</button><button type="button" data-t="-1">Susedná vľavo</button><button type="button" data-t="1">Susedná vpravo</button><button type="button" data-t="obrat">Obrátiť rušeň o 180°</button></div>`; }
    } else {
      // rušeň pri jame: ktorý koniec vlaku je na koľaji vedúcej k točni
      for (const l of [vlak.H, vlak.T]) { const q = T.K.find((o) => o.k >> 1 === l.e); if (!q) continue; const d = q.k & 1 ? net.edges[l.e].len - l.s : l.s; if (d > BLIZKO) continue; const spoj = net.links.has(q.k);
        if (this.h.ticho()) break; if (this.ide) t = hl('') + '<p>Most sa otáča k tebe, počkaj.</p>'; else if (this.cudzi(T)) t = hl('') + '<p>Točňu práve používa iný hráč, počkaj.</p>'; else if (!spoj) { const a = rozd(q.u - T.u), b = rozd(q.u - T.u - Math.PI); this.spusti(T, T.u + (Math.abs(a) <= Math.abs(b) ? a : b)); t = hl('') + '<p>Most sa otáča k tebe, počkaj.</p>'; } else t = hl(Math.round(d) + ' m') + (vlak.voz.length ? '<p>Točňa otočí len samotný rušeň. Vozne odpoj klávesom G.</p>' : '<p>Most je pripravený. Zájdi naň pomaly a zastav v strede.</p>'); break; }
    }
    this.el.hidden = !t; if (t !== this.H && !(document.activeElement && this.el.contains(document.activeElement))) { this.H = t; this.el.innerHTML = t; }
  }
}
