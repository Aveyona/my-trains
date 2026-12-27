// Zvuk klikania na tlačidlá v celej hre: krátky, plný a mäkký úder s jemným cvaknutím. Vypočíta sa raz, bez nahrávok.
// Ide mimo zvukov hry (src/sound.js), lebo tie sa v menu zastavujú. Hlasitosť: Nastavenia → Zvuk → Klikanie tlačidiel.
const KDE = 'button, [role="button"], [role="tab"], summary, a[href], select, input[type="checkbox"], input[type="radio"], label.po input';
/** telo = výška úderu (Hz), lesk = sila druhého tónu, dlzka = ako rýchlo doznie */
const DRUHY = { bezne: [205, 0.3, 26], hlavne: [150, 0.55, 15], spat: [170, 0.16, 30], volba: [265, 0.34, 34] };
const vypocitaj = (c, [f, lesk, u]) => {
  const sr = c.sampleRate, n = sr * 0.3 | 0, B = c.createBuffer(1, n, sr), d = B.getChannelData(0); let fa = 0, l = 0, h = 0;
  for (let i = 0; i < n; i++) {
    const t = i / sr, nab = Math.min(1, t / 0.0012); fa += 6.28318 * f * (1 + 0.75 * Math.exp(-t * 95)) / sr; const s = Math.random() * 2 - 1; l += (s - l) * 0.42; h = l - h * 0.55;
    d[i] = nab * (Math.sin(fa) * Math.exp(-t * u * 1.5) * 0.8 + Math.sin(fa * 2.01) * Math.exp(-t * u * 2.6) * lesk * 0.5 + Math.sin(6.28318 * f * 5.4 * t) * Math.exp(-t * u * 3.4) * lesk * 0.2 + h * Math.exp(-t * 620) * 0.42) * (1 - i / n);
  }
  return B;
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
    const zahraj = () => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = this.B[d] || (this.B[d] = vypocitaj(c, DRUHY[d])); s.playbackRate.value = 0.985 + Math.random() * 0.03; g.gain.value = 0.42 * v; s.connect(g); g.connect(c.destination); s.start(); };
    if (c.state === 'running') zahraj(); else c.resume().then(zahraj).catch(() => {});
  }
}
