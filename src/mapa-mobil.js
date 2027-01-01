// Mapa na telefóne a tablete: mapa cez celý displej, hore hľadanie a filtre, dole vyťahovací panel (na šírku je panel vľavo).
// Panely: dom (stav a čo ukázať na mape), vlaky, misie, hraci, karta (vybraný vlak, hráč, stanica, auto, lietadlo). Výšky panela: 0 nízky, 1 polovica, 2 celý.
import { hm } from './cestovny.js';
import { kratko } from './mapa-hracov.js';
import { suma } from './misie.js';
import { jeMiesto, jeSpecialna } from './misie-stanic.js';
import { druhPultu } from './pult-schema.js';

const MOB = '(max-width:760px),(max-height:500px),(pointer:coarse) and (max-width:1400px)', BLIZKO = 260 /* bodov na stupeň, asi 100 km na šírku telefónu */, HORE = 112;
const ik = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const IK = { vrstvy: 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5', ja: 'M12 3v3M12 18v3M3 12h3M18 12h3M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z', vlak: 'M6 4h12a2 2 0 0 1 2 2v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zM4 11h16M8 14.5h.01M16 14.5h.01M8 18l-2 3M16 18l2 3', misie: 'M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 17l-5.6 3.2 1.3-6.3L3 9.6l6.3-.7z', hraci: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 21a7.5 7.5 0 0 1 15 0' };
const km = (a, b) => Math.hypot((a.x - b.x) * 73.5, (a.y - b.y) * 111.3), kmT = (d) => (d < 1 ? 'pri tebe' : Math.round(d) + ' km');

export const MAPA_MOB = {
  /** zistí, či platí mobilný vzhľad a či je panel vľavo; klávesnica pri hľadaní zmenší výšku, preto vtedy rozloženie nemení */
  mobMer() {
    const M = this.map, w = M.clientWidth, h = M.clientHeight; if (!w || !h) return; const pise = this.hlH && this.hlH.contains(document.activeElement) && document.activeElement.tagName === 'INPUT' && this.mW === w;
    const mob = M.classList.contains('hraci') && matchMedia(MOB).matches, bok = pise ? this.mBok : w > h && w >= 561, zm = mob !== !!this.mob || bok !== this.mBok; this.mob = mob; this.mBok = bok; this.mW = w; if (!pise) M.classList.toggle('niz', mob && h <= 500);
    M.classList.toggle('mob', mob); M.classList.toggle('bok', mob && bok); if (mob && !this.mE) this.mobHtml(); if (zm) { this.O('bok').scrollTop = 0; if (mob && !this.mP) { this.mP = 'dom'; this.mS = 0; } this.vysM(); }
  },
  mobHtml() {
    const M = this.map, B = this.O('bok'), E = this.mE = document.createElement('div'); E.className = 'mm-b'; E.innerHTML = `<button type="button" data-mm="vrstvy" aria-label="Čo ukázať na mape">${ik(IK.vrstvy)}</button><button type="button" data-mm="ja" aria-label="Ukázať, kde som">${ik(IK.ja)}</button>`; B.parentNode.append(E); this.mUvod = 1;
    new MutationObserver(() => { if (M.hidden) this.mUvod = 1; }).observe(M, { attributes: true, attributeFilter: ['hidden'] });
    M.addEventListener('click', (e) => { const b = e.target.closest('[data-mm]'); if (b) return this.klikM(b.dataset.mm); const h = e.target.closest('.mm-z [data-h]'); if (h) this.klikHl(h.dataset); });
    this.tahanieM(B);
  },
  klikM(a) {
    const daj = (p, s) => { this.mP = p; this.mS = s; this.O('bok').scrollTop = 0; }; if (a === 'ja') return this.jaM(); if (a === 'cela') { this.mCela = !this.mCela; if (this.mCela && this.mS < 2) this.mS = 2; }
    else if (a === 'vrstvy') { const on = this.mP === 'dom' && this.mS; this.zrusM(); daj('dom', on ? 0 : 1); } else if (a === 'uch') this.mS = this.mP === 'dom' ? (this.mS ? 0 : 1) : this.mS === 1 ? 2 : 1; else if (a === 'zavri') { if (this.mP === 'karta') this.zrusM(); else daj('dom', 0); } else if (a === 'mok' || a === 'mvs') this.mVs = a === 'mvs'; else { this.zrusM(); daj(a, 1); }
    this.zoznam(true); this.vysM(); this.kresli();
  },
  /** nič nie je vybraté */
  zrusM() { this.vybV = this.vyb = this.vybA = 0; this.vybL = this.vybP = ''; this.vStan = -1; this.vTrasa = null; },
  /** kde je hráč: jeho vlak, auto alebo stanica, z ktorej začína */
  ktoM() { const q = this.hraci.find((x) => x.id === this.cfg.id), a = q ? null : this.autaH().find((x) => x.id === this.cfg.id), s = this.st[this.h.sel.st]; return q ? { x: q.d.x, y: q.d.y } : a ? { x: a.x, y: a.y } : s ? { x: s.lon / 1e7, y: s.lat / 1e7, st: this.h.sel.st } : null; },
  jaM(ticho) { const p = this.ktoM(); if (!p) return; this.zoom = 1; this.priblizNa(p.x, p.y, BLIZKO / this.plochaH().s); if (!ticho) { if (p.st >= 0) this.h.toast('Teraz nejazdíš, ukazujem stanicu <b>' + this.h.esc(this.meno(p.st)) + '</b>, z ktorej začneš.'); this.kresli(); } },

  // ---------------------------------------------------------------- výška panela
  /** výšky panela v bodoch: nízky, polovica, celý */
  vyskyM() { const H = this.map.clientHeight, z = this.O('bok').querySelector('.mm-x'); return [this.mP === 'dom' ? (z ? z.offsetTop : 124) : 118, Math.round(H * (this.mW >= 700 ? 0.42 : 0.5)), H - 74]; },
  vysM(px) {
    const M = this.map, B = this.O('bok'); if (!this.mob) { this.mV = 0; this.mSy = undefined; M.style.removeProperty('--mv'); return; } M.dataset.p = this.mP; M.dataset.s = this.mS; M.classList.toggle('cela', !!this.mCela); this.mV = px || (this.mBok ? 0 : this.vyskyM()[this.mS]); M.style.setProperty('--mv', this.mV + 'px'); M.classList.toggle('taha', !!px); if (!px) { const sy = this.plochaH().sy; if (this.mSy !== undefined) this.py += sy - this.mSy; this.mSy = sy; } /* stred mapy ostane v strede voľnej plochy */
    const P = this.pohlad, t0 = performance.now(), u = () => { if (P && P.male) P.umiestni(); if (!px && performance.now() - t0 < 350) requestAnimationFrame(u); }; if (P && P.male) u(); if (!px && !this.mS) B.scrollTop = 0;
  },
  /** ťahanie panela prstom; keď je celý hore, prst v ňom posúva obsah */
  tahanieM(B) {
    let T = null; B.addEventListener('touchstart', (e) => { T = !this.mob || this.mBok || e.touches.length > 1 || e.target.closest('input,select,canvas') ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY, v: this.mV, t: performance.now(), hl: !!e.target.closest('.mm-h') }; }, { passive: true });
    B.addEventListener('touchmove', (e) => {
      if (!T) return; const p = e.touches[0], dx = p.clientX - T.x, dy = p.clientY - T.y; if (!T.on) { if (Math.hypot(dx, dy) < 3) return; if (Math.abs(dx) > Math.abs(dy) || !(T.hl || (dy < 0 ? this.mS < 2 : B.scrollTop <= 0))) { T = null; return; } T.on = 1; }
      if (e.cancelable) e.preventDefault(); const V = this.vyskyM(); this.vysM(Math.max(V[0] * 0.8, Math.min(V[2], T.v - dy)));
    }, { passive: false });
    const pusti = () => { if (!T || !T.on) { T = null; return; } const V = this.vyskyM(), r = (this.mV - T.v) / Math.max(1, performance.now() - T.t), v = this.mV; if (Math.abs(r) > 0.35) { const i = r > 0 ? V.findIndex((q) => q > v) : V.findLastIndex((q) => q < v); this.mS = i < 0 ? (r > 0 ? 2 : 0) : i; } else this.mS = V.reduce((b, q, i) => (Math.abs(q - v) < Math.abs(V[b] - v) ? i : b), 0); T = null; this.vysM(); this.kresli(); }; B.addEventListener('touchend', pusti); B.addEventListener('touchcancel', pusti);
  },
  /** voľná plocha mapy medzi hľadaním a panelom; základ mapy od výšky panela nezávisí, aby pri ťahaní neskákala */
  plochaM(w, h, SIR, VYS) { const L = this.mBok ? Math.min(400, Math.max(300, w * 0.36)) + 20 : 0, s = Math.min((w - L) / 5.9, h / 3) * 0.96, dol = this.mBok ? 0 : this.mV || 124; return { w, h, H: h, s, x: L + (w - L - SIR * s) / 2, y: (h - VYS * s) / 2, sx: (L + w) / 2, sy: this.mBok ? h / 2 : dol > h * 0.7 ? h / 2 : (HORE + h - dol) / 2, L }; },
  /** po otočení alebo zmene výšky ostane v strede to isté miesto */
  naVyberM() { const S = this.sM; this.mobMer(); this.vysM(); if (!S) return; this.zoom = 1; this.px = this.py = 0; this.zoom = Math.max(0.8, Math.min(60, S.K / this.plochaH().s)); this.priblizNa(S.x, S.y, 0); },
  /** vybraný bod nesmie zostať pod panelom */
  ukazM() { const h = this.hraci.find((q) => q.id === this.vyb), T = this.vybV && this.graf.vlak(this.vybV), s = this.st[this.vStan], l = this.vybLiet(), a = this.vybAuto(), p = l ? { x: l.lon, y: l.lat } : this.vybP ? this.bodP() : a || (h ? h.d : T ? this.graf.poloha(T) : s ? { x: s.lon / 1e7, y: s.lat / 1e7 } : null); if (!p) return; const q = this.plochaH(), [x, y] = this.xyH(p.x, p.y); if (x < q.L + 40 || x > q.w - 40 || y < HORE + 20 || y > q.h - (this.mV || 0) - 40) this.priblizNa(p.x, p.y, 0); },

  // ---------------------------------------------------------------- obsah
  zoznamMob(B, e, t) {
    const sel = this.vybP ? 'p' + this.vybP : this.vybV ? 'v' + this.vybV : this.vybL ? 'l' + this.vybL : this.vybA ? 'a' + this.vybA : this.vyb ? 'h' + this.vyb : this.vStan >= 0 ? 's' + this.vStan : '', nove = sel !== (this.mSel || ''); if (nove) { this.mSel = sel; this.mCela = 0; if (sel) { if (this.mP !== 'karta') this.mZ = [this.mP, this.mS]; this.mP = 'karta'; this.mS = 1; } else if (this.mP === 'karta') [this.mP, this.mS] = this.mZ || ['dom', 0]; B.scrollTop = 0; }
    const Z = B.querySelector('.mm-z'), P = this.mP, H = P === 'dom' ? this.domM(e, t) : P === 'vlaky' ? this.vlakyM(e, t) : P === 'misie' ? this.misieM(e) : ''; if (Z.hs !== H) { const y = B.scrollTop; Z.innerHTML = Z.hs = H; B.scrollTop = y; }
    if (nove || this.map.dataset.p !== P || (!this.mBok && !this.mS && P === 'dom' && !this.map.classList.contains('taha'))) this.vysM(); if (nove && sel) { this.ukazM(); this.kresli(); }
  },
  domM(e, t) {
    const N = this.pocty(t), n = this.pocetH(), hav = (this.hav || []).filter((q) => q.koniec > t).length, C = (k) => { const E = this.stE.querySelector(`[data-c="${k}"]`); return E && E.hs ? `<div class="mc" data-c="${k}">${E.hs}</div>` : ''; }, pt = this.stE.querySelector('[data-h=poc] b'), pr = (h, on, n, f) => `<button type="button" class="mm-p" ${f ? `data-a="mfil" data-f="${f}"` : `data-h="${h}"`} aria-pressed="${!!on}"><span>${n}</span><u></u></button>`;
    return `${this.chyba ? `<p class="mm-c">${e(this.chyba)}</p>` : ''}${hav ? '<button type="button" class="mm-c" data-h="hav">Na trati je nehoda, ukázať na mape</button>' : ''}${this.odtahMapa(e)}${(this.hav || []).filter((q) => q.koniec > t).slice(0, 1).map((q) => this.nehodaTl(q)).filter(Boolean).map((q) => `<div class="mh-ha"><b>Servis po nehode</b>${q}</div>`).join('')}<button type="button" class="mm-st" data-mm="vrstvy"><b>${hm(t)}</b>, ${[pt && pt.textContent, `${n} ${n === 1 ? 'hráč' : n > 1 && n < 5 ? 'hráči' : 'hráčov'}`, `${N.spolu} vlakov`, N.m ? 'mešká ' + N.m : 'nič nemešká'].filter(Boolean).join(', ')}</button><div class="mm-t">${[['vlaky', 'Vlaky', 'vlak'], ['misie', 'Misie', 'misie'], ['hraci', 'Hráči', 'hraci']].map(([k, m, i]) => `<button type="button" data-mm="${k}">${ik(IK[i])}${m}</button>`).join('')}</div><div class="mm-x"><h3>Čo ukázať na mape</h3>${pr('poc', this.pocOn, 'Počasie')}${pr('liet', this.liOn, 'Lietadlá')}${pr('letis', this.letOnH(), 'Letiská a zóny')}${pr('cesty', this.cestyOn(), 'Hlavné cesty')}${pr('', this.zakOn, 'Základné misie', 'zak')}${pr('', this.speOn, 'Špeciálne misie', 'spe')}${pr('ukaz', this.ukaz, 'Ostatní ma na mape vidia')}<h3>Teraz na trati</h3><div class="mm-s">${['hr', 'vl', 'hv', 'mes', 'vyp'].map(C).join('')}</div><button type="button" class="mm-g" data-h="grafikony">Otvoriť Grafikony</button><p class="mm-zd">Cestovný poriadok: ŽSR, data.slovensko.sk, CC BY, počasie: Open-Meteo.com, CC BY 4.0, lietadlá: FlyItalyADSB, CC BY-SA 4.0, upravené, cesty a letiská: © OpenStreetMap. Letové zóny: MIL AIP SR, Dopravný úrad, len pre hru, neslúžia na skutočné lietanie.</p></div>`;
  },
  vlakyM(e, t) {
    const G = this.graf, M = this.ktoM(), Z = this.zabrate(), L = []; if (!G) return '<h3>Vlaky</h3><p>Načítavam grafikon…</p>'; for (const T of G.dnes(t)) { const p = G.poloha(T, t); if (!p) continue; const m = G.meska(T, p.i), d = druhPultu(T); if (this.filt && this.filt !== d && !(this.filt === 'm' && m)) continue; L.push({ T, p, m, d, k: M ? Math.round(km(M, p) / 5) : 0 }); } L.sort((a, b) => a.k - b.k || a.T.id - b.T.id);
    return `<h3>${{ o: 'Osobné vlaky', r: 'Rýchliky', n: 'Nákladné vlaky', m: 'Meškajúce vlaky' }[this.filt] || 'Vlaky'} <small>najbližšie k tebe hore</small></h3>${this.map.classList.contains('niz') ? `<div class="mm-fi">${this.stE.querySelector('[data-c=fi]').innerHTML}</div>` : ''}<div class="mm-l">${L.map(({ T, p, m, d }) => { const C = G.casy(T)[p.i], s = e(this.meno(C.st)); return `<button type="button" data-h="vlak" data-id="${T.id}"><i class="t-${d}">${e(T.cislo)}</i><span><b>${e(kratko(T.ciel))}</b><small>${p.stoji ? 'stojí, ' + s : `${s} o ${hm(C.pr)}`}${Z.has(T.id) ? ', vedie hráč' : ''}</small></span><em class="${m ? 'mes' : 'ok'}">${m ? '+' + m + ' min' : 'načas'}</em></button>`; }).join('') || '<p>Taký vlak teraz na trati nie je.</p>'}</div>`;
  },
  misieM(e) {
    const M = this.ktoM(), V = [...this.misieH().values()].map((o) => { const s = this.st[o.i], L = o.L.filter((q) => !jeMiesto(q)); return { i: o.i, L, k: M ? km(M, { x: s.lon / 1e7, y: s.lat / 1e7 }) : 0 }; }).sort((a, b) => a.k - b.k), n = V.reduce((a, o) => a + o.L.length, 0), nk = V.reduce((a, o) => a + o.L.filter((q) => q.ok).length, 0), vs = this.mVs;
    const od = (q) => (Array.isArray(q.eur) ? 'od ' + suma(q.eur[0]) : q.eur > 0 ? suma(q.eur) : ''), hr = (q) => [q.hraci > 1 ? 'pre dvoch' : 'pre jedného', Array.isArray(q.eur) && q.eur[1] > q.eur[0] ? 'až ' + suma(q.eur[1]) : '', jeSpecialna(q) ? 'špeciálna' : ''].filter(Boolean).join(', ');
    return `<h3>Misie <small>najbližšie k tebe hore</small></h3><div class="mm-pr" role="group" aria-label="Ktoré misie"><button type="button" data-mm="mok" aria-pressed="${!vs}">Môžem hrať ${nk}</button><button type="button" data-mm="mvs" aria-pressed="${!!vs}">Všetky ${n}</button></div>${V.map((o) => { const L = vs ? o.L : o.L.filter((q) => q.ok); return L.length ? `<h4>${e(this.meno(o.i))}, ${kmT(o.k)}</h4><div class="mm-l">${L.map((q) => `<button type="button" data-h="stan" data-id="${o.i}"><i class="hv${jeSpecialna(q) ? ' spe' : ''}${q.ok ? '' : ' zam'}"></i><span><b>${e(q.n)}</b><small>${hr(q)}</small></span><em class="${q.ok ? 'ok' : ''}">${q.ok ? od(q) : 'zamknuté'}</em></button>`).join('')}</div>` : ''; }).join('') || '<p>Teraz tu nie je žiadna misia, ktorú môžeš hrať. Pozri si všetky.</p>'}`;
  },
};
