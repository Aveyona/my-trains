// Hudba v hlavnom menu: malý samostatný súbor, ktorý stránka spustí ešte pred hrou, takže hrá už počas načítavania. Pomaly sa rozoznie z ticha, pri odchode z menu stíchne a pri návrate pokračuje tam, kde skončila.
// Ide mimo zvukov hry (src/sound.js), ktoré sa v menu zastavujú. Súbor sa sťahuje až vtedy, keď má hrať.
const SILA = 0.5, PRVY = 4, DALSI = 2.5, KONIEC = 1.2; // hlasitosť pri plnej celkovej hlasitosti; nábeh prvýkrát, nábeh po návrate a stíšenie v sekundách

export class Hudba {
  /** h = { url, hra() → hra sa po otvorení stránky načítava alebo je otvorené hlavné menu (src/main.js podmienku po spustení nahradí), vol() → celková hlasitosť 0 až 1, on } */
  constructor(h) {
    this.h = h; this.on = h.on; this.ide = false; this.bola = false; if (!h.url || !(window.AudioContext || window.webkitAudioContext)) return;
    // prehliadač pustí zvuk až po prvom kliknutí alebo klávese na stránke
    const g = () => { if (!this.chce()) return; this.postav(); this.c.resume(); if (this.a.paused) this.a.play().then(() => { if (!this.ide) this.a.pause(); }).catch(() => {}); this.krok(); };
    for (const e of ['pointerup', 'click', 'keydown', 'touchend']) addEventListener(e, g, { passive: true });
    document.addEventListener('visibilitychange', () => this.krok()); setInterval(() => this.krok(), 200);
  }
  chce() { return !!(this.on && this.h.url && !document.hidden && this.h.vol() > 0 && this.h.hra()); }
  postav() {
    if (this.a) return; const c = this.c = new (window.AudioContext || window.webkitAudioContext)(), a = this.a = new Audio(); a.loop = true; a.preload = 'auto'; a.src = this.h.url;
    this.g = c.createGain(); this.g.gain.value = 0; c.createMediaElementSource(a).connect(this.g); this.g.connect(c.destination); // cez Web Audio, lebo iPhone hlasitosť prvku audio meniť nedovolí
  }
  /** prehliadač nepustil zvuk sám: na obrazovke načítania sa po chvíli ukáže, že stačí kliknúť */
  vyzva(on) {
    if (!on) { this.tv = 0; if (this.v) { this.v.remove(); this.v = null; } return; } const e = document.querySelector('#mytn-nac:not([hidden]) .nc'), t = performance.now(); if (!e || this.v) return; if (!this.tv) this.tv = t; if (t - this.tv < 700) return;
    const b = this.v = document.createElement('button'); b.type = 'button'; b.textContent = matchMedia('(pointer:coarse)').matches ? '♪ Ťukni a zapne sa hudba' : '♪ Klikni kdekoľvek a zapne sa hudba'; b.style.cssText = 'margin-top:14px;padding:8px 14px;border:1px solid rgba(255,255,255,.35);border-radius:6px;background:rgba(0,0,0,.35);color:#fff;font:inherit;font-size:15px;cursor:pointer'; e.append(b);
  }
  na(x, s) { const p = this.g.gain, t = this.c.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(x, t + s); this.ciel = x; }
  krok() {
    if (!this.h.url) return; const chce = this.chce(), x = SILA * this.h.vol();
    if (chce && !this.ide) {
      if (!this.a) this.postav(); if (this.c.state !== 'running') return this.vyzva(1); this.vyzva(0); if (this.cak) return; // čaká na povolenie prehliadača
      const zac = () => { this.cak = 0; if (!this.chce()) { this.a.pause(); return; } this.ide = true; this.na(SILA * this.h.vol(), this.bola ? DALSI : PRVY); this.bola = true; };
      clearTimeout(this.kon); this.kon = 0; if (!this.a.paused) return zac(); this.cak = 1; this.a.play().then(zac).catch(() => { this.cak = 0; });
    } else if (!chce && this.v) this.vyzva(0); else if (!chce && this.ide) {
      const pos = this.a.currentTime; this.ide = false; this.na(0, KONIEC); clearTimeout(this.kon); // stíšenie sa do piesne nepočíta, pokračuje od miesta, kde hráč z menu odišiel
      this.kon = setTimeout(() => { this.kon = 0; if (this.ide) return; this.a.pause(); this.a.currentTime = pos; }, KONIEC * 1000 + 60);
    } else if (chce && Math.abs(x - this.ciel) > 0.004) this.na(x, 0.25);
  }
}

const CFG = window.MYTN_CONFIG || {}, daj = (k, d) => { try { const v = JSON.parse(localStorage.getItem('mytn_' + k)); return v === null ? d : v; } catch (e) { return d; } }, vol = +daj('vol', 0.7);
window.MYTN_HUDBA = new Hudba({ url: CFG.test ? '' : CFG.hudba, on: +daj('hudba', 1) === 1, vol: () => vol, hra: () => true }); window.MYTN_HUDBA.krok();
