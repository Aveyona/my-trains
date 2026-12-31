// Hranie na telefóne: rozloženie hlásení na malej obrazovke, nezhasínajúci displej, celá obrazovka a texty bez klávesov.
export const dotyk = matchMedia('(pointer:coarse)').matches;

/** na dotyku nahradí odkazy na klávesy odkazom na Funkcie rušňovodiča */
export const bezKlaves = (t) => (!dotyk ? t : String(t).replace(/klávesom <b>[^<]*<\/b>/g, 'vo Funkciách rušňovodiča').replace(/ alebo kláves [A-Z]\b/g, '').replace(/ \((?:alebo )?[A-Z]\)/g, ''));

export class Telefon {
  /** h = { app, jazdi() → jazda na obrazovke, v() → rýchlosť, toast, store, cela } */
  constructor(h) {
    this.h = h; this.rad = []; this.tH = ''; this.on = false; this.zamok = null; if (!dotyk) return; const vel = () => { this.on = Math.min(innerWidth, innerHeight) < 600; h.app.classList.toggle('mt-tel', this.on); }; vel(); addEventListener('resize', vel);
    setInterval(() => this.displej(), 3000); document.addEventListener('visibilitychange', () => this.displej());
    // prvé ťuknutie v jazde prepne na celú obrazovku; kto ju zavrie, tomu sa sama už nezapne
    let uz = false; addEventListener('click', () => { if (uz || !this.on || !h.jazdi() || !h.cela.da() || h.cela.je() || !+h.store.get('telcela', 1)) return; uz = true; h.cela.prepni(true); }, true);
  }
  /** počas jazdy displej nezhasne */
  async displej() {
    const chce = !document.hidden && this.h.jazdi(); if (chce && !this.bola && this.on && innerHeight > innerWidth) { this.bola = 1; if (!this.h.store.get('telsirka', 0)) { this.h.store.set('telsirka', 1); this.h.toast('Otoč telefón naširoko, z kabíny uvidíš viac.'); } }
    if (!navigator.wakeLock || this.caka) return; if (chce && !this.zamok) { this.caka = 1; try { const z = await navigator.wakeLock.request('screen'); this.zamok = z; z.addEventListener('release', () => { if (this.zamok === z) this.zamok = null; }); } catch (e) { /* slabá batéria alebo zákaz */ } this.caka = 0; } else if (!chce && this.zamok) { const z = this.zamok; this.zamok = null; z.release().catch(() => {}); }
  }
  /** mimo jazdy */
  skry() { if (!this.el) return; this.el.hidden = true; this.rad.length = 0; this.akt = this.otv = null; }
  /** krátke hlásenie do radu: ukáže sa v riadku, keď naň príde rad */
  prevezmiToast() {
    const t = this.h.app.querySelector('.mt-toast'); if (!t) return; const on = t.classList.contains('on'), H = on ? t.innerHTML : ''; if (H && H !== this.tH) { const q = { H, zle: t.classList.contains('bad'), t: performance.now() }; if (!this.rad.some((x) => x.H === H)) { if (q.zle) this.rad.unshift(q); else this.rad.push(q); } if (this.rad.length > 4) this.rad.splice(3, this.rad.length - 4); } this.tH = H;
  }
  /** čo je v paneli podstatné, na jeden riadok */
  zhrn(e, s) {
    const T = (q) => { const x = e.querySelector(q); return x ? x.textContent.trim() : ''; }, esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); if (s === '.mt-radio') { const P = e.querySelectorAll('.log p'); if (!P.length) return ''; const k = P[P.length - 1].cloneNode(true); for (const b of k.querySelectorAll('button')) b.remove(); return esc(k.textContent.trim()); }
    const ter = T('.teraz') || T('.co') || T('li.teraz'), n = s === '.mt-cp' && ter ? 'Teraz' : T('h2') || T('.hl b') || T('b') || T('small'), sp = T('.hl span'), p = (ter !== n && ter) || [...e.querySelectorAll('p')].map((q) => q.textContent.trim()).find((t) => t && t !== n) || '';
    return `${n ? `<b>${esc(n)}</b> ` : ''}${sp ? `<i>${esc(sp)}</i> ` : ''}${esc(p)}`.trim();
  }
  /** riadok s hláškou; ťuknutie ju rozbalí, tlačidlo v ňom stlačí hlavné tlačidlo panela */
  riadok() {
    if (this.el) return this.el; const E = (this.el = document.createElement('div')); E.className = 'mt-hlr'; E.hidden = true; E.innerHTML = '<button type="button" class="tx" aria-label="Rozbaliť hlášku"><span role="status"></span></button><button type="button" class="ak main" hidden></button>'; this.h.app.append(E);
    E.querySelector('.tx').onclick = (e) => { e.currentTarget.blur(); this.zbal = 0; this.od = performance.now(); if (this.q) this.otv = this.otv ? null : this.q; }; E.querySelector('.ak').onclick = (e) => { e.currentTarget.blur(); if (this.ciel && this.ciel.isConnected && !this.ciel.disabled) this.ciel.click(); };
    // rozbalený panel sa zavrie ťuknutím vedľa neho alebo naňho mimo tlačidiel
    this.h.app.addEventListener('click', (e) => { const o = this.otv; if (!o || E.contains(e.target)) return; if (o.e && o.e.contains(e.target) && (o.s === '.mt-cp' || e.target.closest('button,input,select,a,label'))) { this.od = performance.now(); return; } this.otv = null; }); return E;
  }
  /** hlášky na telefóne: výhľad na trať ostane voľný. Naraz jedna v jednom riadku pri okraji, ostatné počkajú; vráti prvky, ktorým zmenil polohu, alebo false mimo telefónu */
  rozloz(zoz) {
    if (!this.on) { if (this.el) this.el.hidden = true; return false; } const { app } = this.h, R = app.getBoundingClientRect(), siroko = R.width > R.height, now = performance.now(), E = this.riadok(), rr = (e) => (e && e.offsetHeight ? e.getBoundingClientRect() : null), hud = rr(app.querySelector('.mt-next')), pr = ['.lavy .paka', '.joy'].map((s) => rr(app.querySelector('.mt-dot ' + s))).find(Boolean), mapa = app.querySelector('.mt-map'), roh = app.dataset.map === '0' && rr(mapa) ? [mapa, ...app.querySelectorAll('.mt-dot .hlt button')].map(rr).filter(Boolean) : [], VY = siroko ? null : rr(app.querySelector('.mt-vy')), RV = 38;
    let y0 = (hud ? hud.bottom - R.top : 54) + 6; if (roh.length && !siroko) y0 = Math.max(y0, Math.max(...roh.map((r) => r.bottom)) - R.top + 8);
    const y = siroko ? y0 : Math.max(y0, Math.min(pr ? pr.top - R.top : R.height * 0.6, VY ? VY.top - R.top : 1e4) - RV - 6), vedla = [mapa, ...app.querySelectorAll('.mt-dot .hlt button')].map(rr).filter((r) => r && r.width < R.width / 2 && r.top - R.top < y + RV + 4 && r.bottom - R.top > y), W = siroko ? Math.min(520, (vedla.length ? Math.min(...vedla.map((r) => r.left)) - R.left : R.width) - 18) : R.width - 20, dno = siroko ? (pr && pr.top - R.top > y + 90 ? R.height - 10 : R.height - 74) : y + RV;
    this.prevezmiToast(); this.rad = this.rad.filter((x) => now - x.t < (x.zle ? 12000 : 7000)); /* čo dlho čakalo, už neplatí */ const V = []; for (const s of ['.mt-nap', '.mt-pozv', ...zoz]) for (const e of app.querySelectorAll(s)) if (s !== '.mt-toast' && e.offsetHeight && !V.some((q) => q.e === e)) V.push({ e, s });
    // otvoril si ho hráč (vysielačka, podrobnosti misie) a voľby v tretej osobe (majú miesto pri okraji) ostávajú celé
    const pes = app.matches('.mt-postava'), cely = (q) => q.e.matches('.siroky,.mt-radio:not(.sama)') || (pes && q.e.matches('.mt-volby'));
    const vaha = (q) => (q.e.matches('[data-d=chyba],[data-s=zle],.nad,.zle,.mt-nap') || q.e.querySelector('.nvd.zle') ? 0 : q.e.matches('[data-s=pyta],.mt-volby,.mt-start,.mt-pozv') || (q.s === '.mt-radio' && q.e.querySelector('.log .ok')) ? 1 : { '.mt-radio': 2, '.mt-ud': 3, '.mt-nasl': 3, '.mt-spol': 5, '.mt-pos': 3, '.mt-cp': 4 }[q.s] || 6), C = V.filter(cely), L = V.filter((q) => !C.includes(q) && q.s !== '.mt-temp' && this.zhrn(q.e, q.s)).sort((a, b) => vaha(a) - vaha(b)), velka = app.dataset.map === '1' || !app.querySelector('.mt-dot .viac').hidden;
    // krátke hlásenie prednostne, najmenej 4 sekundy; čerstvú dôležitú hlášku neprekryje
    const p0 = L[0]; if (!p0 || p0.e !== this.pE) { this.pE = p0 && p0.e; this.pOd = now; } const drzP = p0 && !vaha(p0) && now - this.pOd < 3500; if (this.akt && now > this.akt.do && this.otv !== this.akt) this.akt = null; if (this.akt && !this.akt.zle && this.rad.length && this.rad[0].zle && this.otv !== this.akt) this.akt = null; if (!this.akt && this.rad.length && (!drzP || this.rad[0].zle)) { this.akt = this.rad.shift(); this.akt.do = now + (this.rad.length > 1 ? 2800 : 4500); }
    if (this.otv && !this.otv.H && !L.some((q) => q.e === this.otv.e)) this.otv = null; if (this.otv && this.otv.s !== '.mt-pozv' && now - this.od > (this.otv.s === '.mt-start' ? 40000 : 12000)) this.otv = null; const q = this.otv || this.akt || (velka ? null : p0) || null, dol = !!q && (q.H ? q.zle : !vaha(q)), H = q ? q.H || this.zhrn(q.e, q.s) : ''; this.q = H ? q : null;
    // riadok, ktorý sa nemení, sa za jazdy po chvíli zbalí na malé tlačidlo
    const v = this.h.v ? Math.abs(this.h.v()) : 1, ide = v > 0.5 || app.matches('.mt-chodi'), drzi = q && this.ciel && (q.s !== '.mt-ud' || this.ciel.classList.contains('main')); const kluc = H.replace(/\d+/g, ''); if (kluc !== this.kluc) { this.kluc = kluc; this.od = now; this.zbal = 0; } else if (H && !dol && !this.otv && !drzi && q.s !== '.mt-pozv' && now - this.od > 8000 && ide) this.zbal = 1; else if (!ide && v < 0.1) this.zbal = 0;
    const roz = this.otv && !this.otv.H ? this.otv : null, B = roz || !q || q.H || q.s === '.mt-cp' ? null : [...q.e.querySelectorAll('button')].find((b) => !b.disabled && !b.hidden && (q.s === '.mt-radio' ? b.matches('.ok') : b.closest('.mt-volby') && q.e.querySelectorAll('button').length === 1 ? true : q.s === '.mt-start' ? b.matches('[data-u]') : q.s !== '.mt-pozv' && (b.classList.contains('main') || q.s === '.mt-nap'))) || null; this.ciel = B;
    E.hidden = !H || !!roz || (!dol && !app.querySelector('.mt-dot .viac').hidden); /* otvorená ponuka má prednosť */ if (!E.hidden) {
      const t = E.querySelector('.tx span'), a = E.querySelector('.ak'); if (E._H !== H) { E._H = H; t.innerHTML = H; } a.hidden = !B || !!this.zbal; if (B && a.textContent !== B.textContent) a.textContent = B.textContent; E.classList.toggle('zle', dol); E.classList.toggle('mala', !!this.zbal); E.classList.toggle('cela', !!(this.otv && this.otv.H)); E.style.maxWidth = W + 'px'; E.style.left = '10px'; E.style.top = siroko ? y + 'px' : 'auto'; E.style.bottom = siroko ? 'auto' : R.height - y - RV + 'px';
    }
    let yc = siroko && !E.hidden ? y + RV + 6 : y0; const vidC = velka ? null : C[0]; for (const x of V) { const st = x.e.style; if (x.s === '.mt-temp') { x.e.classList.toggle('mt-telskry', velka || !!vidC || !!roz); st.left = '10px'; st.bottom = 'auto'; st.top = yc + 'px'; continue; } const je = x === vidC || (roz && x.e === roz.e); x.e.classList.toggle('mt-telskry', !je); if (!je || x.s === '.mt-pozv') continue; /* pozvánka je vlastné okno */ const w = Math.min(siroko ? 330 : 1e4, W) + 'px'; st.width = w; st.left = '10px'; st.bottom = 'auto'; if (x === vidC) { st.top = yc + 'px'; st.maxHeight = Math.max(90, (siroko ? dno : E.hidden ? R.height - 10 : y - 6) - yc) + 'px'; } else { st.maxHeight = Math.max(90, dno - y0) + 'px'; st.top = siroko ? y + 'px' : Math.max(y0, y + RV - x.e.offsetHeight) + 'px'; } }
    const t = app.querySelector('.mt-toast'); if (t) { t.classList.add('mt-telskry'); V.push({ e: t }); } return V.map((x) => x.e);
  }
}
