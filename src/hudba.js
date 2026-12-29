// Hudba v hlavnom menu: malý samostatný súbor, ktorý stránka spustí ešte pred hrou, takže hrá už počas načítavania. Pomaly sa rozoznie z ticha, pri odchode z menu stíchne a pri návrate pokračuje tam, kde skončila.
// Ide mimo zvukov hry (src/sound.js), ktoré sa v menu zastavujú. Skladby idú dookola a pri konci sa prelínajú. Ďalšia sa sťahuje až krátko pred koncom tej, ktorá hrá.
const SILA = 0.5, PRVY = 4, DALSI = 2.5, KONIEC = 1.2, VOPRED = 45; // hlasitosť pri plnej celkovej hlasitosti; nábeh prvýkrát, nábeh po návrate a stíšenie v sekundách; koľko sekúnd pred koncom sa začne sťahovať ďalšia

export class Hudba {
  /** h = { S: [{ url, pred, stlm }] skladby (ďalšia začne „pred“ sekúnd pred koncom, táto za „stlm“ sekúnd dohrá do ticha), hra() → hra sa po otvorení stránky načítava alebo je otvorené hlavné menu (src/main.js podmienku po spustení nahradí), vol() → celková hlasitosť 0 až 1, on } */
  constructor(h) {
    this.h = h; this.on = h.on; this.ide = false; this.bola = false; this.S = h.S.filter((s) => s.url); this.i = 0; if (!this.S.length || !(window.AudioContext || window.webkitAudioContext)) { this.S = []; return; }
    // hudba sa skúsi spustiť hneď; ak ju prehliadač bez kliknutia nepustí, začne pri prvom stlačení myši alebo klávesy
    const g = () => { if (!this.chce()) return; this.postav(); this.c.resume(); if (this.a.paused) { const a = this.a; a.play().then(() => { if (!this.ide) a.pause(); }).catch(() => {}); } this.krok(); };
    for (const e of ['pointerdown', 'mousedown', 'pointerup', 'click', 'keydown', 'touchend']) addEventListener(e, g, { passive: true });
    document.addEventListener('visibilitychange', () => this.krok()); setInterval(() => this.krok(), 200);
  }
  chce() { return !!(this.on && this.S.length && !document.hidden && this.h.vol() > 0 && this.h.hra()); }
  /** prvok audio práve hrajúcej skladby */
  get a() { return this.S.length ? this.S[this.i].a : undefined; }
  /** pripraví skladbu, tým sa začne sťahovať; ide cez Web Audio, lebo iPhone hlasitosť prvku audio meniť nedovolí */
  skladba(s) { if (s.a) return; const a = s.a = new Audio(); a.preload = 'auto'; a.src = s.url; s.g = this.c.createGain(); this.c.createMediaElementSource(a).connect(s.g); s.g.connect(this.g); a.addEventListener('ended', () => { if (a === this.a && this.ide) { a.currentTime = 0; a.play().catch(() => {}); } }); /* ďalšia sa nestihla načítať: radšej tá istá než ticho */ }
  postav() {
    if (!this.c) { const c = this.c = new (window.AudioContext || window.webkitAudioContext)(); this.g = c.createGain(); this.g.gain.value = 0; this.g.connect(c.destination); } this.skladba(this.S[this.i]);
  }
  na(x, s) { const p = this.g.gain, t = this.c.currentTime; p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(x, t + s); this.ciel = x; }
  /** plynulý prechod na ďalšiu skladbu */
  prechod() {
    if (this.S.length < 2 || this.meni) return; const s = this.S[this.i], n = (this.i + 1) % this.S.length, d = this.S[n], zost = s.a.duration - s.a.currentTime; if (!(zost < VOPRED)) return; this.skladba(d); if (d.a.currentTime && d.a.paused) d.a.currentTime = 0; if (zost > s.pred || s.a.ended || d.a.readyState < 3) return;
    this.meni = 1; d.g.gain.cancelScheduledValues(0); d.g.gain.value = 1; d.a.play().then(() => {
      this.meni = 0; if (!this.ide) { d.a.pause(); d.a.currentTime = 0; return; } const t = this.c.currentTime; this.i = n; s.g.gain.setValueAtTime(1, t); s.g.gain.linearRampToValueAtTime(0, t + Math.min(s.stlm, Math.max(0.05, s.a.duration - s.a.currentTime)));
    }).catch((e) => { // iPhone nepustí druhý prvok bez dotyku: skladba sa prehrá v tom istom, bez prelínania
      this.meni = 0; if (!this.ide || e.name !== 'NotAllowedError') return; const A = s.a, G = s.g; s.a = s.g = null; d.a = A; d.g = G; this.i = n; A.src = d.url; A.play().catch(() => {});
    });
  }
  krok() {
    if (!this.S.length) return; const chce = this.chce(), x = SILA * this.h.vol();
    if (chce && !this.ide) {
      if (!this.a) this.postav(); if (this.c.state !== 'running') return; if (this.cak) return; // čaká na povolenie prehliadača
      const a = this.a, zac = () => { this.cak = 0; if (!this.chce()) { a.pause(); return; } this.ide = true; this.na(SILA * this.h.vol(), this.bola ? DALSI : PRVY); this.bola = true; };
      clearTimeout(this.kon); this.kon = 0; if (!a.paused) return zac(); this.cak = 1; a.play().then(zac).catch(() => { this.cak = 0; });
    } else if (!chce && this.ide) {
      const a = this.a, pos = a.currentTime; this.ide = false; this.na(0, KONIEC); clearTimeout(this.kon); // stíšenie sa do piesne nepočíta, pokračuje od miesta, kde hráč z menu odišiel
      this.kon = setTimeout(() => { this.kon = 0; if (this.ide) return; for (const s of this.S) if (s.a) s.a.pause(); a.currentTime = pos; }, KONIEC * 1000 + 60);
    } else if (chce) { if (Math.abs(x - this.ciel) > 0.004) this.na(x, 0.25); this.prechod(); }
  }
}

const CFG = window.MYTN_CONFIG || {}, daj = (k, d) => { try { const v = JSON.parse(localStorage.getItem('mytn_' + k)); return v === null ? d : v; } catch (e) { return d; } }, vol = +daj('vol', 0.7);
window.MYTN_HUDBA = new Hudba({ S: CFG.test ? [] : [{ url: CFG.hudba, pred: 4.5, stlm: 3.2 }, { url: CFG.hudba2, pred: 5, stlm: 4.5 }], on: +daj('hudba', 1) === 1, vol: () => vol, hra: () => true }); window.MYTN_HUDBA.krok();
