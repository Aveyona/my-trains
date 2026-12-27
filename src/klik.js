// Zvuk klikania na tlačidlá v celej hre: krátky čistý tón ako na drevenej marimbe. Vypočíta sa raz, bez nahrávok.
// Ide mimo zvukov hry (src/sound.js), lebo tie sa v menu zastavujú. Hlasitosť: Nastavenia → Zvuk → Klikanie tlačidiel.
const KDE = 'button, [role="button"], [role="tab"], summary, a[href], select, input[type="checkbox"], input[type="radio"], label.po input';
/** tóny E a H, okolo ktorých sa točí aj hudba v menu, preto spolu ladia */
export const DRUHY = { bezne: 659.26, hlavne: 329.63, spat: 493.88, volba: 987.77 };
/** podoby zvuku: P = zložky [násobok výšky, sila, rýchlosť doznenia], n = nábeh v s, k = odkiaľ tón nabehne (1 = stojí), o = posun výšky, d = dozvuk */
export const PODOBY = {
  drevo: { P: [[1, 1, 30], [2, 0.1, 42], [3.93, 0.2, 85], [9.1, 0.035, 190]], n: 0.0016, k: 1, o: 1, d: 0.16 }, // drevená marimba
  sklo: { P: [[1, 0.8, 17], [2.002, 0.22, 24], [3.01, 0.1, 40], [5.4, 0.03, 70]], n: 0.004, k: 1, o: 2, d: 0.24 }, // jemné sklo
  bublinka: { P: [[1, 1, 36], [2, 0.08, 60]], n: 0.003, k: 0.62, o: 1, d: 0.12 }, // mäkké „pop“
  zamat: { P: [[1, 1, 44], [2, 0.3, 62], [3, 0.08, 90]], n: 0.0035, k: 1.12, o: 0.5, d: 0.08 }, // tichý zamatový ťuk
};
const PODOBA = 'drevo';
/** čisté tóny bez šumu, na konci krátky mäkký dozvuk */
export const vypocitaj = (c, vyska, { P, n, k, o, d }) => {
  const sr = c.sampleRate, m = sr * 0.36 | 0, B = c.createBuffer(1, m, sr), x = B.getChannelData(0), f = vyska * o; let fa = 0;
  for (let i = 0; i < m; i++) { const t = i / sr; fa += 6.283185 * f * (1 + (k - 1) * Math.exp(-t * 75)) / sr; let v = 0; for (const [q, a, u] of P) if (f * q < 15000) v += Math.sin(fa * q) * a * Math.exp(-t * u); x[i] = v * (t < n ? 0.5 - 0.5 * Math.cos(Math.PI * t / n) : 1); }
  for (const [t, a] of [[0.0113, 0.5], [0.0197, 0.42], [0.0311, 0.34], [0.0467, 0.26], [0.0673, 0.18]]) { const z = t * sr | 0; for (let i = m - 1; i >= z; i--) x[i] += x[i - z] * a * d; }
  let h = 0; for (let i = 0; i < m; i++) h = Math.max(h, Math.abs(x[i])); for (let i = 0; i < m; i++) x[i] *= (1 - i / m) / h; return B;
};

export class Klik {
  /** h = { vol() → 0 až 1,5, menu() → je otvorené menu, kabina() → v kabíne práve cvaklo alebo húka }; doc = stránka */
  constructor(h, doc = document) {
    this.h = h; this.B = {}; this.t = 0;
    doc.addEventListener('click', (e) => {
      if (!e.isTrusted || !e.target.closest) return; const b = e.target.closest(KDE); if (!b || b.disabled || b.getAttribute('aria-disabled') === 'true') return;
      const d = b.matches('.spat, [data-spat]:not(.main)') ? 'spat' : b.matches('.main, .ide, .hl') ? 'hlavne' : b.matches('[aria-pressed], [role="tab"], input, select, summary') ? 'volba' : 'bezne';
      if (h.menu()) this.hraj(d); else setTimeout(() => { if (!h.kabina()) this.hraj(d); }, 0); // páka alebo prepínač v kabíne má vlastné cvaknutie
    }, true);
  }
  hraj(d = 'bezne') {
    const v = this.h.vol(), t = performance.now(); if (!(v > 0.005) || t - this.t < 45) return; this.t = t; const A = window.AudioContext || window.webkitAudioContext; if (!A) return;
    if (!this.c || this.c.state === 'closed') { this.c = new A({ latencyHint: 'interactive' }); this.B = {}; } const c = this.c; clearTimeout(this.sp); this.sp = setTimeout(() => c.suspend(), 8000); // nečinný zvuk nemá brať batériu
    const zahraj = () => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.B[d] || (this.B[d] = vypocitaj(c, DRUHY[d], PODOBY[PODOBA])); g.gain.value = (d === 'hlavne' ? 0.34 : d === 'volba' ? 0.2 : 0.26) * v; s.connect(g); g.connect(c.destination); s.start(); };
    if (c.state === 'running') zahraj(); else c.resume().then(zahraj).catch(() => {});
  }
}
