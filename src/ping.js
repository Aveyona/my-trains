// Ping vedľa FPS: ako dlho ide správa na web a späť. Nič navyše sa neposiela, meria sa na pravidelnej synchronizácii hry (online.sync).
// Čas, ktorý na webe zaberie samotné počítanie odpovede, pošle server v hlavičke Server-Timing a odčíta sa, inak by číslo ukazovalo rýchlosť WordPressu.
const DLHO = 45000; // po takom čase bez odpovede je číslo staré a neukáže sa
export class Ping {
  /** h = { online() } */
  constructor(h) {
    this.h = h; this.L = []; this.t = -1e9; if (typeof PerformanceObserver === 'undefined') return;
    try { new PerformanceObserver((z) => { const o = h.online(), u = o && o.cfg.sync; if (!u) return; const c = new URL(u, location.href).href; for (const e of z.getEntries()) if (e.name === c && e.responseStart > 0 && e.requestStart > 0 && !(e.responseStatus >= 400)) this.nove(e); }).observe({ type: 'resource' }); } catch (e) { /* starý prehliadač ping neukáže */ }
  }
  nove(e) { const s = (e.serverTiming || []).find((q) => q.name === 'php'); this.L.push(Math.max(1, e.responseStart - e.requestStart - (s ? s.duration : 0))); if (this.L.length > 5) this.L.shift(); this.t = performance.now(); }
  /** text za FPS; prázdny, keď hra so serverom nehovorí (neprihlásený hráč) */
  text() { const o = this.h.online(); if (!o) return ''; if (navigator.onLine === false || /^Spojenie/.test(o.chyba || '')) return ' · bez spojenia'; if (!this.L.length || performance.now() - this.t > DLHO) return ''; const S = [...this.L].sort((a, b) => a - b); return ` · ping ${Math.round(S[S.length >> 1])} ms`; }
}
