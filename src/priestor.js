// Podklady pre zvuky: šum, ozveny a tvary vĺn sa spočítajú raz a pri ďalšom štarte zvuku sa použijú znova. Žiadne nahrávky.
const C = new Map();
const raz = (k, f) => { if (!C.has(k)) C.set(k, f()); return C.get(k); };
/** opakovateľná náhoda, aby mal každý rad stále ten istý hlas */
export const nahoda = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
/** široký stereo šum: časť je spoločná, časť má každé ucho vlastnú; konce sú prelínané, slučku nepočuť */
export const sum = (c) => raz('s' + c.sampleRate, () => {
  const n = c.sampleRate * 7, p = c.sampleRate >> 1, B = c.createBuffer(2, n, c.sampleRate), L = new Float32Array(n + p), R = new Float32Array(n + p); let a = 0, b = 0;
  for (let i = 0; i < n + p; i++) { const s = Math.random() * 2 - 1, l = s * 0.75 + (Math.random() * 2 - 1) * 0.66, r = s * 0.75 + (Math.random() * 2 - 1) * 0.66; a = a * 0.97 + l * 0.03; b = b * 0.97 + r * 0.03; L[i] = a * 3 + l * 0.25; R[i] = b * 3 + r * 0.25; }
  [L, R].forEach((Z, k) => { const d = B.getChannelData(k); for (let i = 0; i < n; i++) { const q = i / p; d[i] = i < p ? Z[i] * Math.sqrt(q) + Z[n + i] * Math.sqrt(1 - q) : Z[i]; } });
  return B;
});
/** pomalé nepravidelné kolísanie od -1 do 1: nič v stroji nebeží úplne rovnomerne */
export const vlnenie = (c) => raz('v' + c.sampleRate, () => {
  const n = c.sampleRate * 11, B = c.createBuffer(1, n, c.sampleRate), d = B.getChannelData(0), V = [0.27, 0.73, 1.55, 3.1, 5.9].map((f) => [Math.round(f * 11), Math.random() * 6.28, 1 / (1 + f * 0.45)]), m = V.reduce((s, q) => s + q[2], 0);
  for (let i = 0; i < n; i++) { let s = 0; for (const [k, f, a] of V) s += Math.sin(i / n * 6.28318531 * k + f) * a; d[i] = s / m; }
  return B;
});
/** ozvena tunela: hustý dozvuk medzi stenami */
export const tunel = (c) => raz('t' + c.sampleRate, () => {
  const n = Math.round(c.sampleRate * 1.9), B = c.createBuffer(2, n, c.sampleRate);
  for (let k = 0; k < 2; k++) { const d = B.getChannelData(k); let y = 0; for (let i = 0; i < n; i++) { const t = i / c.sampleRate, u = Math.max(0.05, 0.55 - t * 0.35); y += u * (Math.random() * 2 - 1 - y); d[i] = y * Math.exp(-t * 3.3) * Math.min(1, t / 0.006); } }
  return B;
});
/** ozvena v krajine: niekoľko vzdialených odrazov od kopcov, čím neskorší, tým tmavší */
export const krajina = (c) => raz('k' + c.sampleRate, () => {
  const n = Math.round(c.sampleRate * 2.6), B = c.createBuffer(2, n, c.sampleRate);
  for (let k = 0; k < 2; k++) { const d = B.getChannelData(k); for (const [t0, a, l] of [[0.19 + k * 0.03, 0.6, 0.1], [0.47 - k * 0.04, 1, 0.22], [0.86 + k * 0.07, 0.75, 0.32], [1.42 - k * 0.05, 0.4, 0.45]]) { let y = 0; const i0 = Math.round(t0 * c.sampleRate), m = Math.min(n - i0, Math.round(l * 3 * c.sampleRate)), u = 0.32 / (1 + t0 * 2.4); for (let i = 0; i < m; i++) { const t = i / c.sampleRate; y += u * (Math.random() * 2 - 1 - y); d[i0 + i] += y * a * Math.exp(-t / l * 2.2) * Math.min(1, t / 0.03); } } }
  return B;
});
/** tlačidlo bdelosti, slučka 0,7 s: 0 = starší bzučiak (drsný tón 0,38 s), 1 = novší dvojitý tón; okraje sú zaoblené, aby necvakalo */
export const bdelost = (c, novy) => raz('b' + novy + c.sampleRate, () => {
  const sr = c.sampleRate, n = Math.round(sr * 0.7), B = c.createBuffer(1, n, sr), d = B.getChannelData(0), T = novy ? [[0, 0.13], [0.22, 0.13]] : [[0, 0.38]];
  for (const [t0, l] of T) { const i0 = Math.round(t0 * sr), m = Math.round(l * sr); for (let i = 0; i < m; i++) { const t = i / sr, o = Math.min(1, t / 0.008, (l - t) / 0.02), w = 6.28318531 * t; let v = 0; if (novy) v = Math.sin(w * 1175) * 0.8 + Math.sin(w * 2350) * 0.16; else { for (let k = 1; k < 10; k += 2) v += Math.sin(w * 415 * k) / k ** 0.4 * 0.36; v *= 0.72 + 0.28 * Math.sin(w * 100); } d[i0 + i] = v * o; } }
  return B;
});
/** úder kolesa na styku koľajníc: tupý náraz a krátke zazvonenie ocele, päť rôznych podôb */
export const kolesa = (c) => raz('o' + c.sampleRate, () => [1, 2, 3, 4, 5].map((s) => {
  const N = nahoda(s * 7717), n = Math.round(c.sampleRate * 0.34), B = c.createBuffer(1, n, c.sampleRate), d = B.getChannelData(0), P = [[86, 1, 26], [187, 0.55, 34], [412, 0.24, 30], [873, 0.15, 26], [1490, 0.1, 30], [2310, 0.065, 38], [3420, 0.035, 52]].map(([f, a, k]) => [f * (0.94 + N() * 0.12), a * (0.7 + N() * 0.6), k, N() * 6.28]); let y = 0;
  for (let i = 0; i < n; i++) { const t = i / c.sampleRate; let v = 0; for (const [f, a, k, z] of P) v += Math.sin(6.28318531 * f * t + z) * a * Math.exp(-t * k); y += 0.3 * (Math.random() * 2 - 1 - y); d[i] = (v + y * 1.5 * Math.exp(-t * 60)) * Math.min(1, t / 0.0012) * Math.min(1, (n - i) / 400); }
  return B;
}));
/** tón ozubenia alebo ventilátora: vyššie tóny slabnú, každý má trochu inú silu */
export const vlna = (c, s, n = 18, sklon = 1.25) => { const N = nahoda(s * 911 + 3), re = new Float32Array(n + 1), im = new Float32Array(n + 1); for (let i = 1; i <= n; i++) { const a = (0.45 + N()) / i ** sklon, f = N() * 6.28; re[i] = a * Math.cos(f); im[i] = a * Math.sin(f); } return c.createPeriodicWave(re, im); };
/** celý pracovný cyklus naftového motora: každý valec zaberá trochu inak silno a trochu inokedy */
export const valce = (c, V, klop, s, zl) => {
  if (zl) { const F = nahoda(s * 577 + 11), n = zl.length + 1, re = new Float32Array(n), im = new Float32Array(n); zl.forEach((d, i) => { const a = 10 ** (-d / 20), f = F() * 6.28; re[i + 1] = a * Math.cos(f); im[i + 1] = a * Math.sin(f); }); return c.createPeriodicWave(re, im); } // zložky namerané zo skutočného motora
  const N = nahoda(s * 577 + 11), k = V * 2, H = k * 9, re = new Float32Array(H + 1), im = new Float32Array(H + 1), P = Array.from({ length: k }, (_, i) => [(i + (N() - 0.5) * 0.16 * klop) / k, 1 + (N() - 0.5) * 0.5 * klop]);
  for (let h = 1; h <= H; h++) { const a = 1 / (1 + (h / k / 1.7) ** 1.7); for (const [f, z] of P) { re[h] += Math.cos(6.28318531 * h * f) * z * a; im[h] += Math.sin(6.28318531 * h * f) * z * a; } }
  return c.createPeriodicWave(re, im);
};
/** jemné skreslenie membrány húkačky */
export const membrana = () => raz('m', () => { const d = new Float32Array(1025); for (let i = 0; i < 1025; i++) { const x = i / 512 - 1; d[i] = Math.tanh(x * 2.1 + 0.18) - Math.tanh(0.18); } return d; });
/** štyri kanály v poradí vľavo vpredu, vpravo vpredu, vľavo vzadu, vpravo vzadu; stereo do nich vstúpi vpredu */
export const styri = (n) => { n.channelCount = 4; n.channelCountMode = 'explicit'; n.channelInterpretation = 'speakers'; return n; };
/** do ozveny: prehliadač ju počíta len v stereu a pri zlučovaní štyroch kanálov by zvuk zoslabil na polovicu */
export const doOzveny = (c, kam, rez) => { if (rez !== 2) return kam; const g = c.createGain(); g.gain.value = 2; g.connect(kam); return g; };
/** zvuk všade okolo (dážď, vietor, kolesá, ozvena): vpredu ako doteraz, vzadu oneskorený a s vymenenými stranami, aby nesplynul do jedného miesta. rez: 0 stereo, 1 slúchadlá, 2 reproduktory vpredu aj vzadu; zad = sila vzadu */
export const okolo = (c, kam, rez, zad = 0.7, usp = false) => {
  if (!rez || usp) return kam; const v = c.createGain(), s = c.createChannelSplitter(2); v.channelCount = 2; v.channelCountMode = 'explicit'; v.connect(s);
  const z = [0.019, 0.027].map((t) => { const d = c.createDelay(0.1), g = c.createGain(); d.delayTime.value = t; g.gain.value = zad; d.connect(g); return { d, g }; }); s.connect(z[0].d, 1); s.connect(z[1].d, 0);
  if (rez === 2) { const m = c.createChannelMerger(4); s.connect(m, 0, 0); s.connect(m, 1, 1); z[0].g.connect(m, 0, 2); z[1].g.connect(m, 0, 3); m.connect(kam); return v; }
  v.connect(kam); z.forEach((q, i) => { const n = c.createPanner(); n.panningModel = 'HRTF'; n.distanceModel = 'linear'; n.rolloffFactor = 0; if (n.positionX) { n.positionX.value = i ? 0.8 : -0.8; n.positionZ.value = 0.8; } q.g.connect(n); n.connect(kam); }); return v;
};
/** smer zvuku: stereo, pri slúchadlách (1) priestorový, pri reproduktoroch vpredu aj vzadu (2) medzi štyri kanály. daj(x, z, k): x = −1 vľavo až 1 vpravo, z = −1 vzadu až 1 vpredu */
export const smerovac = (c, kam, sluch) => {
  const daj = (p, v, k) => (k ? p.setTargetAtTime(v, c.currentTime, k) : (p.value = v));
  if (sluch === 2) {
    const n = c.createGain(), m = c.createChannelMerger(4), G = [0, 1, 2, 3].map((i) => { const g = c.createGain(); g.gain.value = i < 2 ? 0.65 : 0.27; n.connect(g); g.connect(m, 0, i); return g.gain; }); n.channelCount = 1; n.channelCountMode = 'explicit'; m.connect(kam); // súčet výkonov je vždy rovnaký
    return { n, daj: (x, z = 0.5, k) => { const a = (Math.max(-1, Math.min(1, x || 0)) + 1) * 0.7853982, b = (Math.max(-1, Math.min(1, z)) + 1) * 0.7853982, l = Math.cos(a), r = Math.sin(a), p = Math.sin(b), q = Math.cos(b); [l * p, r * p, l * q, r * q].forEach((v, i) => daj(G[i], v, k)); } };
  }
  if (sluch === 1 && c.createPanner) { const n = c.createPanner(); n.panningModel = 'HRTF'; n.distanceModel = 'linear'; n.rolloffFactor = 0; n.connect(kam); if (n.positionX) { n.positionZ.value = -1; return { n, daj: (x, z = 0.5, k) => { daj(n.positionX, x, k); daj(n.positionZ, -(Math.abs(z) < 0.15 ? 0.15 : z), k); } }; } n.disconnect(); }
  if (c.createStereoPanner) { const n = c.createStereoPanner(); n.connect(kam); return { n, daj: (x, z, k) => daj(n.pan, x * 0.85, k) }; }
  const n = c.createGain(); n.connect(kam); return { n, daj() {} };
};
/** zdroj, ktorý 4 sekundy nehrá, sa odpojí a nezaťažuje procesor; brana() ho prihlási, nastav() mení hlasitosť a podľa nej ho pripája; cas v sekundách */
export const brana = (g, kam) => { g.gain._z = { g, kam, t: 0, off: 0 }; };
export const nastav = (p, x, t, k, cas) => { const z = p._z; if (z) { if (x > 1e-5) { z.t = cas; if (z.off) { z.off = 0; z.g.connect(z.kam); } } else if (z.off) return; else if (cas - z.t > 4) { z.off = 1; z.g.disconnect(); } } p.setTargetAtTime(x, t, k); };
