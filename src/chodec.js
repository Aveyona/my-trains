// Pokračovať ako postava: hra si priebežne pamätá, kde hráč naposledy bol pešo alebo vo vozni, a pri ďalšom spustení ho tam vráti, aj na inom zariadení.
// Stav ukladá server (includes/chodec.php) so spojením hry a pri zatvorení, kópia je v prehliadači pre prípad výpadku siete.
// Kto skončil vo vlaku, ktorý ešte ide, vráti sa doň. Keď vlak medzitým skončil jazdu, hráč stojí v stanici, do ktorej mal lístok, alebo v konečnej.

const NAJ_SKOK = 3; // o koľko metrov sa smie hráč posunúť, keď na jeho mieste niečo stojí

/** miesto, kde sa dá stáť, najbližšie k x, z vo výške y: { x, z, y } alebo null; p = Peso. Nie na koľaji, v stene, v dome, vo vozidle ani nad zrázom. */
export function bezpecne(p, net, x, z, y) {
  const da = (X, Z) => { if (net.near(X, Z, 3) < 2.1 && !p.naPerone(X, Z, 0)) return null; if (!p.volne(X, Z) || p.odSteny(X, Z, y) < 0.28) return null; const h = p.podlaha(X, Z, y + 0.3); return h === null || Math.abs(h - y) > 1.6 ? null : { x: X, z: Z, y: h }; };
  const o = da(x, z); if (o) return o; for (let r = 0.6; r <= NAJ_SKOK; r += 0.4) for (let i = 0; i < 12; i++) { const q = da(x + Math.sin(i * Math.PI / 6) * r, z + Math.cos(i * Math.PI / 6) * r); if (q) return q; } return null;
}

export class Chodec {
  /** h = { S, cfg, menu, pred() = prvok menu, za ktorý tlačidlo patrí, store, net, peso(), online(), listok(), graf(), skut(T), zabrana() = postava patrí misii alebo inej hre, jazdim(), posl() = menu už ponúka vlastnú jazdu s tou istou postavou,
   *        nastup(k, o) → true, cestNa(o), otvorMenu(), toast, esc } */
  constructor(h) {
    this.h = h; this.d = h.cfg && h.cfg.chodec || null; { const l = h.store.get('chodec', null); if (l && h.cfg && l.uid === h.cfg.id && l.d && l.t > (this.d ? this.d.t + 5000 : 0)) { this.d = { ...l.d, t: l.t }; this.nov = 1; } }
    if (this.d && !(Array.isArray(this.d.p) && this.d.p.length === 4)) this.d = null; setInterval(() => this.uloz(), 5000); addEventListener('pagehide', () => this.hned()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.hned(); });
  }
  /** kde je postava práve teraz, alebo null */
  stav() {
    const { h } = this, { S } = h, p = h.peso(); if (!h.cfg || !S.run || !p || !p.on || this.bezi || S.havaria || S.sleduj || h.zabrana()) return null; const u = p.uloz(), w = p.vo; if (!u || !Number.isFinite(u.x) || !Number.isFinite(u.v)) return null; const d = { p: [u.x, u.y, u.v, u.a], k: '', lis: null };
    if (w && w.typ !== 'odst') { const T = w.typ === 'ai' ? w.g.T : null, q = w.typ === 'hrac' && h.online().hraci.find((o) => o.id === w.id), gv = q && q.d.gvd || 0, G = h.graf(), R = T || (gv && G ? G.vlak(gv) : null), kon = R && R.Z[R.Z.length - 1], s = w.cab ? w.cab.sek || 0 : 0; Object.assign(d, { k: (T ? 'g' : 'h') + w.id, m: [w.car, +w.x.toFixed(2), +w.z.toFixed(2), w.ws ? 1 : 0, s > 1 ? s : w.flip > 0 ? s : 1 - s], gv, c: String(w.cislo || ''), kon: kon ? h.net.stations[kon.st].name : '' }); }
    const P = h.listok().P; if (S.cest && P && P.faza === 'cesta') d.lis = [P.z ?? 0, P.st, Math.round(P.pr || 0), P.eur || 0, d.k && !P.zly ? 1 : 0]; return d;
  }
  /** do prehliadača; vráti stav */
  uloz() { const d = this.stav(); if (d) { this.d = { ...d, t: Date.now() }; this.h.store.set('chodec', { uid: this.h.cfg.id, t: this.d.t, d }); } return d; }
  /** hra sa zatvára alebo hráč končí: server to musí vedieť hneď */
  hned() {
    const d = this.uloz(), c = this.h.cfg; if (!d) return; try { fetch(c.misia, { method: 'POST', credentials: 'same-origin', keepalive: true, headers: { 'Content-Type': 'application/json', 'X-WP-Nonce': c.nonce }, body: JSON.stringify({ akcia: 'chodec', d }) }).catch(() => { /* ostáva kópia v prehliadači */ }); } catch { /* staršie prehliadače */ }
  }
  /** názov stanice pri mieste, kde postava skončila */
  pri(d = this.d) { const X = d.p[0] * 1e7, Y = d.p[1] * 1e7; let n = 0, m = 1e18; this.h.net.stations.forEach((s, i) => { const l = Math.hypot((s.lon - X) * 0.66, s.lat - Y); if (l < m) { m = l; n = i; } }); return n; }
  /** krátky popis miesta do menu */
  popis() { const { d } = this; if (!d) return ''; return d.k ? (d.k[0] === 'h' ? `Vo vlaku hráča ${d.c}` : `Vo vlaku ${d.c}${d.kon ? `, smer ${d.kon}` : ''}`) : `Pešo pri stanici ${this.h.net.stations[this.pri()].name}`; }
  get mozno() { const { h } = this; return !!(this.d && h.cfg && h.net.stations && h.online() && !this.bezi); }
  /** tlačidlo v hlavnom menu */
  menu() {
    const { h } = this, vid = this.mozno && !h.jazdim() && !h.posl(); let b = this.b; if (!vid) { if (b) b.hidden = true; return; }
    if (!b) { b = this.b = document.createElement('button'); b.type = 'button'; b.className = 'ide'; b.dataset.m = 'chod'; b.textContent = 'Pokračovať ako postava'; const s = document.createElement('small'); s.className = 'caka'; b.append(s); b.onclick = () => this.pokracuj(); }
    if (!b.isConnected) h.pred().after(b); b.hidden = false; const t = this.popis(); if (b.lastChild.textContent !== t) b.lastChild.textContent = t;
  }
  /** vráti hráča tam, kde skončil */
  async pokracuj() {
    const { h } = this, { net, toast, esc } = h; if (this.bezi || !this.d) return false; const pov = this.d; this.bezi = 1; let ok = false; if (this.b) this.b.hidden = true;
    try {
      let d = pov; try { const { t, ...z } = pov, r = await h.online().api({ akcia: 'chodec', ...(this.nov ? { d: z } : {}) }); if (r.chodec) d = r.chodec; this.nov = 0; void t; } catch (e) { if (e.status !== 400) throw e; /* staršia verzia na serveri */ d = { ...pov, lis: null }; }
      const L = d.lis && net.stations[d.lis[1]] ? { faza: 'cesta', Z: [], z: d.lis[0], st: d.lis[1], pr: d.lis[2], eur: d.lis[3], m: null } : null; await h.online().grafP; const G = h.graf();
      if (d.k) {
        const k = d.vyh ? '' : this.vlakTeraz(d, G); if (k) { ok = (await h.nastup(k, { L, m: d.m, a: d.p[3] })) === true; if (ok) toast(`Pokračuješ tam, kde si skončil, vo vlaku <b>${esc(d.c)}</b>.`, 'ok'); return ok; }
        const kam = d.vyh ? -1 : L && d.lis[4] ? L.st : net.stations.findIndex((s) => s.name === d.kon), st = kam >= 0 ? kam : this.pri(d); await h.cestNa({ st, L }); ok = true; toast(d.vyh ? `Z vlaku <b>${esc(d.c)}</b> ťa sprievodca vyhodil, lebo si nemal lístok. Si v stanici <b>${esc(net.stations[st].name)}</b>.` : `Vlak <b>${esc(d.c)}</b> medzitým skončil jazdu, si v stanici <b>${esc(net.stations[st].name)}</b>.`, '', 9000); if (L && L.st === st) h.listok().vystupil(st); return true;
      }
      const m = await h.cestNa({ st: this.pri(d), L, p: d.p }); ok = true; toast(m === 'peron' ? `Na tvojom mieste teraz niečo stojí, si na nástupišti stanice <b>${esc(net.stations[this.pri(d)].name)}</b>.` : 'Pokračuješ tam, kde si skončil.', 'ok'); return true;
    } catch (e) { toast(esc(e.message || 'Nepodarilo sa pokračovať, skús to znova.'), 'bad'); return false; } finally { this.bezi = 0; if (!ok) { this.d = this.d || pov; if (!h.S.run) h.otvorMenu(); } }
  }
  /** ide ešte ten istý vlak? Vráti v345 alebo h12 (ako NastupMapa), inak ''. Vlak z poriadku mohol medzitým prevziať hráč alebo automatika. */
  vlakTeraz(d, G) {
    const on = this.h.online(), id = +d.k.slice(1), g = d.k[0] === 'g' ? id : d.gv; if (d.k[0] === 'h') { const q = on.hraci.find((x) => x.id === id && on.vek(x) < 25); if (q && (q.d.gvd || 0) === (d.gv || 0)) return d.k; }
    if (!g || !G) return ''; const T = G.vlak(g); return T && G.poloha(T, this.h.skut(T)) ? 'v' + g : '';
  }
}
