// Hranie na telefóne: rozloženie hlásení na malej obrazovke, nezhasínajúci displej, celá obrazovka a texty bez klávesov.
export const dotyk = matchMedia('(pointer:coarse)').matches;

/** na dotyku nahradí odkazy na klávesy odkazom na Funkcie rušňovodiča */
export const bezKlaves = (t) => (!dotyk ? t : String(t).replace(/klávesom <b>[^<]*<\/b>/g, 'vo Funkciách rušňovodiča').replace(/ alebo kláves [A-Z]\b/g, '').replace(/ \((?:alebo )?[A-Z]\)/g, ''));

export class Telefon {
  /** h = { app, jazdi() → jazda na obrazovke, toast, store, cela } */
  constructor(h) {
    this.h = h; this.on = false; this.zamok = null; if (!dotyk) return; const vel = () => { this.on = Math.min(innerWidth, innerHeight) < 600; h.app.classList.toggle('mt-tel', this.on); }; vel(); addEventListener('resize', vel);
    setInterval(() => this.displej(), 3000); document.addEventListener('visibilitychange', () => this.displej());
    // prvé ťuknutie v jazde prepne na celú obrazovku; kto ju zavrie, tomu sa sama už nezapne
    let uz = false; addEventListener('click', () => { if (uz || !this.on || !h.jazdi() || !h.cela.da() || h.cela.je() || !+h.store.get('telcela', 1)) return; uz = true; h.cela.prepni(true); }, true);
  }
  /** počas jazdy displej nezhasne */
  async displej() {
    const chce = !document.hidden && this.h.jazdi(); if (chce && !this.bola && this.on && innerHeight > innerWidth) { this.bola = 1; if (!this.h.store.get('telsirka', 0)) { this.h.store.set('telsirka', 1); this.h.toast('Otoč telefón naširoko, z kabíny uvidíš viac.'); } }
    if (!navigator.wakeLock || this.caka) return; if (chce && !this.zamok) { this.caka = 1; try { const z = await navigator.wakeLock.request('screen'); this.zamok = z; z.addEventListener('release', () => { if (this.zamok === z) this.zamok = null; }); } catch (e) { /* slabá batéria alebo zákaz */ } this.caka = 0; } else if (!chce && this.zamok) { const z = this.zamok; this.zamok = null; z.release().catch(() => {}); }
  }
  /** hlásenia pod horným pruhom: zmestia sa len najdôležitejšie, ostatné počkajú; vráti true, keď rozloženie prevzal */
  rozloz(zoz) {
    if (!this.on) return false; const { app } = this.h, R = app.getBoundingClientRect(), siroko = R.width > R.height, hud = app.querySelector('.mt-next'), paka = ['.lavy .paka', '.joy'].map((s) => app.querySelector('.mt-dot ' + s)).find((e) => e && e.offsetHeight), pr = paka ? paka.getBoundingClientRect() : null, mapa = app.querySelector('.mt-map'), roh = app.dataset.map === '0' && mapa && mapa.offsetWidth ? [mapa, ...app.querySelectorAll('.mt-dot .hlt button')].map((e) => e.getBoundingClientRect()).filter((r) => r.width) : [], mr = roh.length && siroko ? { left: Math.min(...roh.map((r) => r.left)) } : null, vpravo = pr && pr.left - R.left > R.width / 2;
    let y = (hud && hud.offsetHeight ? hud.getBoundingClientRect().bottom - R.top : 54) + 6; if (roh.length && !siroko) y = Math.max(y, Math.max(...roh.map((r) => r.bottom)) - R.top + 8); const L = siroko && pr && !vpravo ? pr.right - R.left + 8 : 10, W = Math.min(330, (mr ? mr.left - R.left : R.width) - L - 8), pes = app.querySelector('.mt-pes:not([hidden])'), dno = siroko ? R.height - (paka && paka.matches('.joy') ? (pes && pes.offsetHeight && pes.getBoundingClientRect().left - R.left < L + W + 8 ? 66 : 10) : 74) : (pr ? pr.top - R.top : R.height * 0.6) - 8;
    const otv = app.dataset.map === '1' || !app.querySelector('.mt-dot .viac').hidden, V = []; for (const [i, s] of zoz.entries()) for (const e of app.querySelectorAll(s)) if (e.offsetHeight && !V.some((q) => q.e === e)) V.push({ e, i, s });
    const dol = (q) => (q.e.matches('.siroky,.mt-radio:not(.sama)') ? 0 : q.e.matches('.nizka,.mt-spol') ? 7 : { '.mt-start': 1, '.mt-ud': 2, '.mt-nasl': 2, '.mt-toast': 3, '.mt-radio': 4, '.mt-nova': 5 }[q.s] || 6); let zv = dno - y; const ide = new Set(); for (const q of [...V].sort((a, b) => dol(a) - dol(b) || a.i - b.i)) { if (q.s === '.mt-toast' && !q.e.classList.contains('on')) continue; q.e.style.width = W + 'px'; const v = q.e.offsetHeight + 6; if (!ide.size || v <= zv) { ide.add(q); zv -= v; } }
    for (const q of V) { const st = q.e.style; st.width = W + 'px'; st.left = L + 'px'; st.bottom = 'auto'; const vid = ide.has(q) && !(otv && q.s !== '.mt-toast'); q.e.classList.toggle('mt-telskry', !vid && q.s !== '.mt-toast'); if (vid) { st.top = y + 'px'; st.maxHeight = Math.max(90, (siroko && pr ? dno : R.height - 10) - y) + 'px'; y += q.e.offsetHeight + 6; } else if (q.s === '.mt-toast') st.top = y + 'px'; }
    return V.map((q) => q.e);
  }
}
