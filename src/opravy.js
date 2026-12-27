// Oprava vlaku v depe pri stanici: rušeň zastaví v hale a čata opraví jeho aj pripojené vozne, vlastné aj požičané, za polovicu ceny depa v menu.
// Cenu aj to, či vlak v depe naozaj stojí, overuje server (includes/opotrebenie.php).
import { DEPA_STAVBY, DRUHY_HAL } from './modely/stavby/depa.js';
import { suma } from './misie.js';
import { useky } from './nakladanie.js';
import { CASTI, lacnejsie, treba, najviac, ponuka } from './stav.js';

/** stanice, pri ktorých je depo */
export const STANICE_S_DEPOM = [...new Set(DEPA_STAVBY.filter((m) => m.druh === 'depo').map((m) => m.stanica))].sort((a, b) => a.localeCompare(b, 'sk'));
const CAS = 9, CAS_V = 16, NAKLAD = 40, BLIZKO = 700, km = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m');

export class Opravy {
  /** h = { app, S, net, center, esc, toast, snd, vozidla() → vozidlá vlaku, ktoré majú záznam o stave, cisti() → rušeň je znečistený z voľnej jazdy, vycisti(), cata(vozidlo alebo null, práca) = ľudia začnú pracovať, cataKoniec(), meno(vozidlo), api(telo), prihlaseny, vidno() → server pozná polohu vlaku, volne() → nič dôležitejšie sa nedeje, vlak, misia() → vlak vezie náklad z misie, stroje() → Nakladanie alebo null, ticho() → ukazuje sa panel točne } */
  constructor(h) {
    this.h = h; this.t = 0; this.g = -1; this.co = null; this.H = ''; this.d = null; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-opr'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
    E.onclick = (e) => { const q = e.target.closest('[data-n]'); if (q && !this.n) { q.blur(); const v = +q.dataset.n, u = this.h.vlak.uroven; this.n = { vykl: !!v, g: v ? 1 - u : u }; this.t = 0; return; } if (e.target.closest('[data-z]')) { if (this.g >= 0) return; this.co = { V: [], co: 7, cena: 0, zad: 1 }; this.g = 0; this.t = 0; this.h.snd.beep(660, 0.12); this.h.cata(null, 7); return; } const b = e.target.closest('[data-k]'); if (!b || this.g >= 0 || this.caka) return; b.blur(); this.zacni(b.dataset.k, b.dataset.co === undefined ? undefined : +b.dataset.co); };
  }
  /** najbližšie depo: { m, d = metre od stredu haly, dnu } */
  najdi() {
    const { net, center } = this.h; let n = null; if (!net.raw) return n; for (const m of DEPA_STAVBY) { if (m.druh !== 'depo') continue; const dx = center.x - net.X(m.p[0]), dz = center.z - net.Z(m.p[1]), d = Math.hypot(dx, dz); if (d > BLIZKO) continue; const [ux, uz] = m.os, dnu = m.vnutri(dx * ux + dz * uz, -dx * uz + dz * ux); if (!n || (dnu && !n.dnu) || (dnu === n.dnu && d < n.d)) n = { m, d, dnu }; }
    return n;
  }
  get V() { return this.h.vozidla().filter((v) => v.oprava); }
  /** vlak stojí v sklade alebo výrobnej hale: aspoň jeden nákladný vozeň je vnútri */
  sklad() {
    const { net, vlak } = this.h, W = vlak.nakladne; if (!net.raw || !W.length) return null; for (const m of DEPA_STAVBY) { if (m.druh === 'depo' || !m.geo) continue; const x0 = net.X(m.p[0]), z0 = net.Z(m.p[1]), [ux, uz] = m.os; for (const w of W) { const dx = w.G.position.x - x0, dz = w.G.position.z - z0; if (Math.abs(dx) + Math.abs(dz) < 400 && m.vnutri(dx * ux + dz * uz, -dx * uz + dz * ux)) return m; } }
    return null;
  }
  /** nakládka alebo vykládka celého vlaku v sklade, bez odmeny; peniaze sú za náklad z misií */
  nakladka(m, stoji, dt) {
    const { vlak, esc } = this.h, D = DRUHY_HAL[m.druh], n = this.n, hl = (p) => `<div class="hl"><b>${esc(m.nazov)}</b><span>${p}</span></div>`;
    if (n) {
      if (!stoji) { this.n = null; return hl('') + '<p>Práca sa prerušila, vlak sa pohol.</p>'; } n.g = Math.min(1, n.g + dt / NAKLAD); const k = n.vykl ? 1 - n.g : n.g, s = this.h.stroje(); if (s) s.pracuj(n.vykl, k); vlak.naloz(k, n.vykl ? 1 : 0, useky(vlak.nakladne.length));
      if (n.g >= 1) { this.n = null; this.h.snd.beep(990, 0.2); this.h.toast(n.vykl ? '<b>Vyložené.</b> Vozne sú prázdne.' : '<b>Naložené.</b> Vlak môže odísť.', 'ok'); } return hl(Math.round(n.g * 100) + ' %') + `<p>${n.vykl ? 'Vykladá sa' : 'Nakladá sa'}, stoj.</p><i><u style="width:${Math.round(n.g * 100)}%"></u></i>`;
    }
    if (this.h.misia()) return hl('') + '<p>Vezieš náklad z misie, ten sa vykladá v cieľovej stanici.</p>'; if (!vlak.nakladne.every((w) => D.co.includes(w.t.m.zaklad || w.t.m.id))) return hl('') + `<p>Tu sa nakladajú a vykladajú len ${D.t}.</p>`; if (!stoji) return hl('') + '<p>Zastav, vozne sa tu dajú naložiť aj vyložiť.</p>';
    const u = vlak.uroven; return hl(Math.round(u * 100) + ' % nákladu') + `<div class="tl">${u < 0.99 ? '<button type="button" class="main" data-n="0">Naložiť vlak</button>' : ''}${u > 0.01 ? `<button type="button"${u >= 0.99 ? ' class="main"' : ''} data-n="1">Vyložiť vlak</button>` : ''}</div>`;
  }
  async zacni(kod, co) {
    this.caka = true; try { await this.h.api({ akcia: 'stav' }); } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); this.caka = false; return; } this.caka = false;
    const V = this.V.filter((v) => (!kod || v.kod === kod) && lacnejsie(v, co)); if (!V.length || !this.d || !this.d.dnu) return; this.co = { V, co, cena: V.reduce((a, v) => a + lacnejsie(v, co), 0) }; this.g = 0; this.h.snd.beep(660, 0.12); this.h.cata(V.find((v) => v.rusen) || V[0], co);
  }
  get cas() { return this.co && this.co.co === undefined ? CAS_V : CAS; }
  async hotovo() {
    const { V, co, zad } = this.co; this.h.cataKoniec(); if (zad) { this.g = -1; this.co = null; this.h.vycisti(); this.h.snd.beep(990, 0.2); this.h.toast('<b>Vyčistené.</b> Vo voľnej jazde zadarmo.', 'ok'); return; } this.g = -1; this.co = null; this.caka = true; let eur = 0, ch = ''; for (const v of V) { try { const r = await this.h.api({ akcia: 'oprav', stanica: 1, kod: v.kod, cena: lacnejsie(v, co), ...(co === undefined ? {} : { co }) }); eur += r.eur; } catch (e) { ch = e.message; break; } }
    this.caka = false; if (eur) { this.h.snd.beep(990, 0.2); this.h.toast(`<b>Opravené.</b> Zaplatené ${suma(eur)}, polovica ceny depa v menu.`, 'ok'); } if (ch) this.h.toast(this.h.esc(ch), 'bad');
  }
  krok(dt) {
    const { S, esc } = this.h; if (this.g >= 0) this.g += dt; if ((this.t -= dt) > 0) return; this.t = 0.25; const ide = S.run && !S.havaria && !S.sleduj && this.h.volne(), n = (this.d = ide ? this.najdi() : null), stoji = Math.abs(S.v) < 0.1;
    if (this.g >= 0 && (!n || !n.dnu || !stoji)) { this.g = -1; this.co = null; this.h.cataKoniec(); this.h.toast('Oprava sa prerušila, vlak musí stáť v depe. Nič si nezaplatil.', 'bad'); }
    if (this.g >= 0 && this.g >= this.cas) this.hotovo();
    const m = ide && !(n && n.dnu) ? this.sklad() : null; if (!m) this.n = null; else { const t = this.nakladka(m, stoji, 0.25); this.el.hidden = false; this.el.dataset.s = ''; if (t !== this.H) { this.H = t; this.el.innerHTML = t; } return; }
    if (!n) { this.el.hidden = true; this.kde = null; return; } if (!n.dnu) this.kde = null; const V = this.V; if (!n.dnu && ((!V.length && !this.h.cisti()) || this.h.ticho())) { this.el.hidden = true; return; }
    if (n.dnu && stoji && this.kde !== n.m && this.h.prihlaseny && this.h.vozidla().length) { this.kde = n.m; this.h.api({ akcia: 'stav' }).catch(() => {}); }
    let t; const hl = (p) => `<div class="hl"><b>${esc(n.m.nazov)}</b><span>${p}</span></div>`;
    if (!n.dnu) t = Math.abs(S.v) > 17 ? '' : hl(km(n.d)) + '<p>Zájdi s rušňom do haly, oprava je tu o polovicu lacnejšia.</p>';
    else if (this.g >= 0) t = hl(this.co.zad ? 'zadarmo' : suma(this.co.cena)) + `<p>${this.co.co === undefined ? 'Čata opravuje, čistí a kontroluje vlak.' : esc(CASTI[this.co.co][0]) + ': čata na tom pracuje.'} Stoj.</p><i><u style="width:${Math.min(100, Math.round(this.g / this.cas * 100))}%"></u></i>`;
    else if (this.h.cisti()) t = hl('') + (stoji ? '<p>Rušeň je po zrážke znečistený.</p><div class="tl"><button type="button" class="main" data-z>Vyčistiť zadarmo</button></div>' : '<p>Zastav a čata rušeň po zrážke vyčistí.</p>');
    else if (!this.h.prihlaseny || !V.length) t = hl('') + '<p>Vlak je v poriadku, nie je čo opravovať.</p>';
    else if (!stoji) t = hl('') + '<p>Si v depe. Zastav a čata môže začať.</p>';
    else if (!this.h.vidno()) t = hl('') + '<p>Opravu overuje server, ale tvoja poloha je skrytá. V mape online klikni na Na mape ma nevidno.</p>';
    else { // celý vlak, jednotlivé vozidlá a pri rušni aj jednotlivé práce
      const sp = V.reduce((a, v) => a + lacnejsie(v), 0), pl = V.reduce((a, v) => a + v.oprava, 0), R = V.find((v) => v.rusen), tl = (v, i) => `<button type="button" data-k="${esc(v.kod)}"${i === undefined ? '' : ` data-co="${i}"`}>`;
      t = hl(suma(sp)) + `<p>Polovica ceny, v depe v menu stojí ${suma(pl)}.</p><div class="tl"><button type="button" class="main" data-k="">${V.length > 1 ? 'Všetko na celom vlaku' : 'Všetko, ' + esc(this.h.meno(V[0]))} za ${suma(sp)}</button>${R ? CASTI.map(([, c], i) => [c, i]).filter(([, i]) => ponuka(R, i)).map(([c, i]) => `${tl(R, i)}${c}: ${suma(lacnejsie(R, i))}</button>`).join('') : ''}${V.length > 1 ? V.filter((v) => !v.rusen).slice(0, 5).map((v) => `${tl(v)}${esc(this.h.meno(v))}, ${treba(v) ? 'treba ' + treba(v) : 'opotrebenie ' + najviac(v) + ' %'}: ${suma(lacnejsie(v))}</button>`).join('') : ''}</div>`;
    }
    this.el.hidden = !t; this.el.dataset.s = n.dnu ? 'ok' : ''; if (t !== this.H) { this.H = t; this.el.innerHTML = t; }
  }
}
