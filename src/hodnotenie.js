// Hodnotenie jazdy: počas misie meria prekročenú rýchlosť, prudké brzdenie a presnosť zastavenia. Známku z nich počíta server (includes/rebricek.php).
export const ZNAMKA = ['', 'Výborne', 'Chválitebne', 'Dobre', 'Dostatočne', 'Nedostatočne'];
const CAST = { presnost: 'meškanie', rychlost: 'prekročená rýchlosť', plynulost: 'prudké brzdenie', zastavenie: 'nepresné zastavenie', zastavky: 'vynechané zastávky', navestidla: 'návestidlo Stoj' };
export const znamka = (b) => (b >= 90 ? 1 : b >= 75 ? 2 : b >= 60 ? 3 : b >= 40 ? 4 : 5);
export class Hodnotenie {
  /** h = { S, lim(), stred() → { x, z } stredu vlaku, os() → [fx, fz] smer vlaku, rusen() → stred rušňa, koniec(st) → [m] čela od miesta zastavenia (src/zastavenie.js), bez údajov od miesta 5 m pred koncom nástupišťa, vynimka() = rýchlobrzda bola potrebná } */
  constructor(h) { this.h = h; }
  krok(dt, c) {
    const { S } = this.h; if (!c || !c.misia || c.zav || c.hotovo) return; const q = c.hod || (c.hod = { nad: 0, trh: 0, em: 0, stoj: 0, z: [] }), v = Math.abs(S.v), lim = this.h.lim(); if (lim && v * 3.6 > lim + 5) q.nad += dt;
    const br = v > 3 && (S.a || 0) * Math.sign(S.v || 1) < -0.95 && !this.h.vynimka(); if (br) { this.tb = (this.tb || 0) + dt; if (this.tb > 0.8 && !this.b) { this.b = 1; if (!S.emerg) q.trh++; } } else { this.tb = 0; if (v < 1 || (S.a || 0) * Math.sign(S.v || 1) > -0.4) this.b = 0; }
    if (S.emerg && v > 3 && !this.e && !this.h.vynimka()) q.em++; this.e = S.emerg; const ce = !!(S.ev && S.ev.cervena); if (ce && !this.c) q.stoj++; this.c = ce;
  }
  /** vlak zastavil v stanici s = { x, z }, st = jej číslo: presné je miesto, ktoré ukazuje návod (tabuľa Miesto zastavenia, inak čelo 5 m pred koncom nástupišťa alebo rušeň v strede stanice), aj stred vlaku v strede stanice; platí to bližšie */
  zastal(c, s, st) { if (!c.hod) return; const m = this.h.stred(), [fx, fz] = this.h.os(); const od = (q) => Math.abs((q.x - s.x) * fx + (q.z - s.z) * fz); c.hod.z.push(Math.min(400, od(m), ...(this.h.rusen ? [od(this.h.rusen())] : []), ...(this.h.koniec ? this.h.koniec(st) : []))); }
  /** hodnoty pre server */
  telo(c) { const q = c.hod; return q ? { nad: Math.round(q.nad), trh: q.trh, em: q.em, stoj: q.stoj, zast: q.z.length ? Math.round(q.z.reduce((a, b) => a + b, 0) / q.z.length) : -1 } : {}; }
}
export const hodHtml = (h) => (h ? `<div class="hod z${h.z}"><b>${h.z}</b><p><strong>${ZNAMKA[h.z]}</strong>, ${h.b} bodov zo 100${Object.keys(h.c || {}).length ? '<small>' + Object.entries(h.c).map(([k, n]) => `${CAST[k] || k} −${n}`).join(', ') + '</small>' : '<small>bez jedinej chyby</small>'}</p></div>` : '');
