// Miesto, na ktorom hráč vo vlaku sedí alebo leží, vo vlastnom aj v cudzom: lišta s tlačidlami Osloviť suseda, Ľahnúť si, Vlak zvonku a Vstať.
export class MiestoVozen {
  /** h = { S, look, app, vlak, peso(), vagon, volby, touch, toast, act, teraz() = pokyn cesty (src/listok.js), noc() = src/noc-vlaku.js, kam() = tlačidlo z src/kamarat.js, noviny() = src/noviny.js, hudba() = tlačidlo z src/kabradio.js } */
  constructor(h) { this.h = h; this.t = 0; }
  /** v ktorom vlaku je: { w = cudzí vlak alebo null, V, car, ws, lezi, von } alebo null */
  stav() { const { S, vlak } = this.h, p = this.h.peso(), w = p && p.on ? p.vo : null; if (!S.run || S.sleduj === 'zaznam' || (p && p.on && !w)) return null; if (w) return { w, V: w.V, car: w.car, ws: w.ws, lezi: w.lezi, von: !!w.von }; return { w: null, V: vlak, car: vlak.car, ws: S.ws, lezi: S.lezi, von: S.view === 1 || S.view === 2 }; }
  sedi() { const s = this.stav(); return !!(s && s.ws); }
  zvonku() { const s = this.stav(); return !!(s && s.von); }
  /** najbližší cestujúci na dosah od sedadla: údaje pre rozhovor */
  sused(max = 1.9) { const V = this.h.vagon, K = V.K, s = this.stav(); if (!K || !V.W || !s || !s.ws) return null; let n = null, m = max; for (const k of V.sediaci()) { const q = V.lu.sedia[k]; if (Math.abs((q.y ?? 0) - (s.ws.y ?? q.y ?? 0)) > 0.6) continue; const d = Math.hypot(q.x - s.ws.x, q.z - s.ws.z); if (d < m) { m = d; n = k; } } return n === null ? null : { k: n }; }
  oslov(sam) { const q = this.sused(); if (q) this.h.vagon.rozprava(q.k, 'sedi', sam); return !!q; }
  lahni() { const s = this.stav(), { S, look, touch, toast } = this.h; if (!s || !s.ws || !s.car) return false; if (s.w) return this.h.peso().lahni(); const l = s.V.lah(s.ws); if (!l) return false; S.lezi = l; look.yaw = l.uh; look.pitch = 0.12; toast('Ležíš. ' + (touch ? 'Tlačidlom vstaneš.' : 'E = vstať, C = vlak zvonku.')); return true; }
  posad() { const s = this.stav(); if (!s) return; if (s.w) s.w.lezi = null; else this.h.S.lezi = null; this.h.look.yaw = s.ws.ry; this.h.look.pitch = 0; }
  von(on) { const s = this.stav(); if (!s) return; if (s.w) this.h.peso().zvonku(on); else { this.h.act.view(on ? undefined : 0); if (!on) { const l = s.lezi; this.h.look.yaw = l ? l.uh : s.ws ? s.ws.ry ?? 0 : 0; } } }
  krok(dt) {
    if ((this.t += dt) < 0.3) return; this.t = 0; const s = this.stav(), { volby, vagon } = this.h; if (!s || !s.ws || (vagon.casnik && s.car && s.V.voz[s.car - 1].t.m.jedia && !s.von)) { if (volby.je('miesto')) volby.ukaz('miesto', null); return; }
    const L = [], b = (t, f, main, e) => L.push({ t, f: () => { f(); this.t = 1; }, main, e }); const noc = this.h.noc && this.h.noc(); if (noc && noc.spi) { if (volby.je('miesto')) volby.ukaz('miesto', null); return; } if (s.von) { const f = this.h.foto && this.h.foto(); if (f) b(f.t, f.f, 1); b('Späť dovnútra', () => this.von(0), !f); } else { for (const t of noc ? noc.tlacidla(s) : []) b(t.t, t.f); if (!(s.lezi && noc && noc.jeNoc) && this.sused()) b('Osloviť suseda', () => this.oslov()); if (s.lezi) b('Sadnúť si', () => this.posad()); else if (s.car && s.V.lah(s.ws)) b('Ľahnúť si', () => this.lahni()); const kam = this.h.kam && this.h.kam(); if (kam) b(kam.t, kam.f); if (this.h.noviny) b('Čítať noviny', () => this.h.noviny()); const hud = this.h.hudba && this.h.hudba(); if (hud) b(hud.t, hud.f); b('Vlak zvonku', () => this.von(1)); b('Vstať', () => { this.vstan(); }, 0, 1); if (this.h.vystup()) b('Vystúpiť', () => this.h.vystup()()); }
    const teraz = this.h.teraz ? this.h.teraz() : ''; volby.ukaz('miesto', { nadpis: s.von ? 'Vlak zvonku' : s.lezi ? 'Ležíš' : 'Sedíš', text: teraz ? `<b>Teraz:</b> ${teraz}` : '', volby: L });
  }
  /** vstane aj z lôžka, na ktorom by si klávesom najprv ľahol */
  vstan() { const s = this.stav(); if (!s) return; if (s.w) { s.w.lezi = s.w.lezi || s.ws; this.h.peso().sadni(); } else { this.h.S.lezi = this.h.S.lezi || s.ws; this.h.act.walk(); } }
}
