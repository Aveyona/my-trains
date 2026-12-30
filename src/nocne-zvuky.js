// Noc pri trati: sova v lese, slávik a žaby pri vode na jar a začiatkom leta, psy v dedine, vzdialený vlak a hukot mesta. Cvrčky a výr sú v ruch.js, zvony v blizko.js.
// Podľa nahrávok freesound: sova lesná 63220 a 454842, slávik 97603 a 188619, skokan rapotavý 519272. Nahrávky v hre nie sú, hlasy sa počítajú. Ako často a kde sa ozývajú, je odhad.
import * as P from './priestor.js';
import { hlas, spolu, r, DR, DOSAH } from './hlasy-zvierat.js';
const SR = 22050, R = Math.random, W = 6.283185, med = (v, a, b) => Math.max(a, Math.min(b, v));
const kr = (K, u) => { let i = 1; while (i < K.length - 1 && K[i][0] < u) i++; const [a, x] = K[i - 1], [b, y] = K[i], k = med((u - a) / (b - a || 1), 0, 1); return x + (y - x) * k; };
/** čistý hvizd: d dĺžka, F výška v čase, o hlasitosť v čase, H vyššie tóny, tr [rýchlosť, hĺbka] */
const hvizd = (d, F, o, H = [0.08, 0.03], tr = [0, 0]) => { const n = d * SR | 0, y = new Float32Array(n); let f = 0; for (let i = 0; i < n; i++) { const u = i / n; f += kr(F, u) / SR; let v = Math.sin(W * f); H.forEach((a, k) => { v += a * Math.sin(W * f * (k + 2)); }); y[i] = v * kr(o, u) * Math.min(1, i / 150, (n - i) / 150) * (1 - tr[1] * (0.5 + 0.5 * Math.sin(W * tr[0] * i / SR))); } return y; };
const OB = [[0, 0], [0.12, 1], [0.7, 0.8], [1, 0]];
Object.assign(DR, {
  // samec: dlhé „húú“, pauza, krátke „hu“ a chvejivé dlhé zahúkanie
  sovaL: () => { const k = r(0.94, 1.05), hu = (d, tr) => hvizd(d, [[0, 790 * k], [0.1, 895 * k], [0.6, 850 * k], [0.88, 760 * k], [1, 640 * k]], OB, [0.1, 0.02], tr); return spolu([[0, hu(1)], [2.6, hvizd(0.2, [[0, 700 * k], [0.4, 760 * k], [1, 660 * k]], OB), 0.5], [3.35, hvizd(0.5, [[0, 780 * k], [1, 860 * k]], [[0, 0.3], [1, 0.9]], [0.1], [15, 0.85]), 0.85], [3.84, hu(0.85), 0.95]]); },
  sovaF: () => { const k = r(0.95, 1.06); return spolu([[0, hvizd(0.22, [[0, 1250 * k], [0.5, 2250 * k], [1, 2000 * k]], OB, [0.35, 0.2])], [0.24, hvizd(0.3, [[0, 2300 * k], [0.5, 2550 * k], [1, 1500 * k]], OB, [0.35, 0.2]), 0.8]]); },
  slavik: () => { const L = []; let t = 0; const flauta = () => { const f = r(1900, 2900), n = 4 + R() * 5 | 0; for (let i = 0; i < n; i++) { L.push([t, hvizd(0.26, [[0, f * 1.12], [0.3, f], [1, f * 0.9]], [[0, 0], [0.3, 0.7], [0.7, 1], [1, 0]], [0.03]), 0.25 + 0.75 * i / n]); t += 0.34; } }, trylok = () => { const a = r(1200, 1700), b = a * r(1.6, 2.3), n = 8 + R() * 8 | 0, s = r(0.075, 0.13); for (let i = 0; i < n; i++) { L.push([t, hvizd(s * 0.7, [[0, a], [1, b]], OB, [0.12, 0.05]), 0.75 + 0.25 * i / n]); t += s; } }, bzuk = () => { const f = r(3000, 4600), d = r(0.5, 0.9); L.push([t, hvizd(d, [[0, f], [1, f * 0.94]], [[0, 0.2], [0.3, 0.8], [1, 0.8]], [0.05], [r(28, 40), 0.95]), 0.6]); t += d; };
    for (let i = 0, n = 1 + R() * 3 | 0; i < n; i++) { L.push([t, hvizd(0.09, [[0, r(2200, 3400)], [1, r(1800, 3800)]], OB), 0.4]); t += r(0.14, 0.22); } const q = R(); if (q < 0.35) flauta(); else if (q < 0.8) trylok(); else { trylok(); bzuk(); } L.push([t + 0.02, hvizd(0.07, [[0, 2200], [0.5, 4300], [1, 3000]], OB, [0.2, 0.1]), 0.9]); return spolu(L); },
  // skokan: drsné „kvaak-kvaak“ alebo rapotavé „ke-ke-ke“
  zaba: () => { const f = r(400, 520); if (R() < 0.55) return spolu([0, r(0.36, 0.5)].map((t, i) => [t, hlas({ d: r(0.24, 0.34), f: [[0, f * 0.8], [0.35, f], [1, f * 0.96]], F: [[720, 260, 1], [1350, 380, 0.5], [2700, 700, 0.35]], s: 0.22, o: [[0, 0], [0.4, 0.7], [0.75, 1], [1, 0]], dr: 0.55, tr: [62, 0.5] }), i ? 1 : 0.7])); const n = 5 + R() * 5 | 0, k = r(0.2, 0.27); return spolu(Array.from({ length: n }, (_, i) => [i * k, hlas({ d: 0.13, f: f * 1.25, F: [[1900, 350, 1], [3000, 500, 0.7], [900, 250, 0.4]], s: 0.3, o: [[0, 0], [0.2, 1], [0.6, 0.8], [1, 0]], dr: 0.4, tr: [85, 0.75] }), 0.6 + 0.4 * Math.sin(Math.PI * (i + 0.5) / n)])); },
});
Object.assign(DOSAH, { sovaL: [650, 0.55, 0], sovaF: [500, 0.32, 0], slavik: [420, 0.16, 0], zaba: [480, 0.2, 0] });

export class NocneZvuky {
  /** r = Ruch; r.hlasy = prehrávač HlasyZvierat */
  constructor(ru) { this.r = ru; this.t = 0; this.d = { sova: 15, sl: 4, zab: 1, pes: 25, vlak: 90 }; this.M = null; this.k = 0; }
  /** čo je v okolí: les, voda a domy; miesta ostanú, kým sa hráč neposunie o 150 m */
  okolie(p) { const { land, world } = this.r.h, M = { x: p.x, z: p.z, les: [], voda: [], ker: [] }; for (const [d, n] of [[55, 8], [110, 12], [190, 14], [290, 14]]) for (let i = 0; i < n; i++) { const u = (i + d * 0.013) / n * W, x = p.x + Math.cos(u) * d, z = p.z + Math.sin(u) * d, q = land.at(x, z); if (!q) continue; if (q[2] > 130) M.voda.push({ x, z }); else if (q[3] > 150 && d < 200) M.les.push({ x, z }); else if (q[3] > 45 && d < 200) M.ker.push({ x, z }); } M.domy = world.buildings.filter((b) => Math.hypot(b.c[0] - p.x, b.c[1] - p.z) < 330); return M; }
  vyber(L) { return L.length ? L[R() * L.length | 0] : null; }
  sova(q) { const h = this.r.hlasy; h.ozvi(q, 'sovaL', 1); if (R() < 0.5) this.po(4.9 + R() * 1.5, () => h.ozvi({ x: q.x + 60, z: q.z - 40 }, 'sovaF', 1)); }
  /** v dedine sa rozšteká jeden pes, druhý mu odpovie */
  psy(A, B) { const h = this.r.hlasy; let t = 0; for (let i = 0, n = 3 + R() * 5 | 0; i < n; i++) { this.po(t, () => h.ozvi(A, 'pes', 0.9)); if (B && i > 1 && R() < 0.6) this.po(t + 0.4, () => h.ozvi(B, 'pes', 0.7)); t += 0.5 + R() * 0.9; } }
  /** vlak na inej trati: hukot sa priblíži a stratí, niekedy zahúka */
  vlak(sila = 1) { const { r: ru } = this, { snd } = ru.h, c = snd.c, t = c.currentTime + 0.05, L = 20 + R() * 12, s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), p = P.smerovac(c, snd.g.priroda, snd.sluch), a = R() < 0.5 ? -0.8 : 0.8, v = (ru.h.dnu() ? 0.3 : 1) * 0.075 * sila; s.buffer = snd.buf; s.loop = true; f.type = 'lowpass'; f.frequency.setValueAtTime(130, t); f.frequency.linearRampToValueAtTime(330, t + L * 0.5); f.frequency.linearRampToValueAtTime(120, t + L); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + L * 0.5); g.gain.linearRampToValueAtTime(0.0001, t + L); p.daj(a, 0.2); p.daj(-a, 0.2, L / 3); s.connect(f); f.connect(g); g.connect(p.n); s.start(t, R() * 5); s.stop(t + L + 0.1); if (R() < 0.6) this.po(L * 0.3, () => ru.truba(['350', '754', '363'][R() * 3 | 0], 620, a * 0.6, 1.1, 0.2)); }
  /** odložené udalosti idú podľa času hry, pri pauze počkajú */
  po(t, f) { (this.F || (this.F = [])).push([this.r.t + t, f]); }
  krok(dt) {
    const { r: ru } = this, { S, snd, cam, land, pocasie, sky } = ru.h; if (this.F && this.F.length) { const T = ru.t; this.F = this.F.filter(([t, f]) => t > T || (f(), false)); }
    if ((this.t -= dt) > 0) return; const D = 0.5 - this.t; this.t = 0.5; if (!S.run || !land.t || !ru.hlasy) return;
    if (this.c !== snd.c) { this.c = snd.c; const s = snd.c.createBufferSource(), f = snd.c.createBiquadFilter(), g = (this.hu = snd.c.createGain()); s.buffer = snd.buf; s.loop = true; f.type = 'lowpass'; f.frequency.value = 210; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(snd.o.priroda); P.brana(g, snd.o.priroda); s.start(0, R() * 5); }
    const h = sky.hour ?? 12, noc = h > 21 || h < 4.6 ? 1 : h > 20 || h < 5.4 ? 0.5 : 0, a = pocasie.a || {}, zle = Math.max(a.dazd || 0, a.sneh || 0), rych = Math.abs(ru.rychlost()), p = cam.position, tu = ru.h.tunel() ? 1 : 0, rok = pocasie.rok(), t = snd.c.currentTime; if (!this.M || Math.hypot(this.M.x - p.x, this.M.z - p.z) > 150 || (this.k += D) > 30) { this.k = 0; if (noc) this.M = this.okolie(p); }
    const M = this.M, ticho = !noc || tu || !M ? 0 : med(1 - rych / 40, 0, 1) * (1 - Math.min(1, zle * 1.7)); P.nastav(this.hu.gain, M ? ticho * Math.min(1, M.domy.length / 25) * 0.05 * (ru.h.dnu() ? 0.3 : 1) : 0, t, 1.5, t); if (ticho < 0.3) return;
    const d = this.d, cas = (k, x) => (d[k] -= D * noc) < 0 && ((d[k] = x), true), SOVA = { jesen: 40, zima: 65, jar: 80, leto: 130 }[rok];
    if (M.les.length && cas('sova', SOVA * (0.6 + R()))) this.sova(this.vyber(M.les));
    // slávik spieva dlho z jedného kra, potom stíchne; v horách nežije
    if (rok === 'jar' && p.y < 550 && M.ker.length + M.les.length && cas('sl', 0)) { if (!this.sl || this.sl.M !== M || --this.sl.n < 0) { const prvy = !this.sl; this.sl = { M, n: 14 + R() * 20 | 0, q: this.vyber(M.ker.length ? M.ker : M.les) }; d.sl = prvy ? 0.5 : 20 + R() * 60; } else { ru.hlasy.ozvi(this.sl.q, 'slavik', 0.8 + R() * 0.4); d.sl = 2.6 + R() * 2.6; } }
    if ((rok === 'jar' || rok === 'leto') && M.voda.length && cas('zab', 0)) { if (!this.zb || --this.zb < 0) { this.zb = 20 + R() * 50 | 0; d.zab = this.zc ? 6 + R() * 15 : 0.5; this.zc = 1; } else { ru.hlasy.ozvi(this.vyber(M.voda.slice(0, 6)), 'zaba', (rok === 'jar' ? 1 : 0.7) * (0.6 + R() * 0.5)); d.zab = 0.5 + R() * 2.2; } }
    if (M.domy.length > 2 && cas('pes', 45 + R() * 90)) { const q = () => { const b = this.vyber(M.domy); return { x: b.c[0], z: b.c[1] }; }; this.psy(q(), q()); }
    if (rych < 8 && cas('vlak', 240 + R() * 300)) this.vlak();
  }
}
