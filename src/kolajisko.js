// Spoločné koľajisko v jazde online: hra žiada server o jazdnú cestu (server/premavka/kolajisko.mjs). Kým cestu drží iný hráč, návestidlo ukazuje Stoj.
// Bez servera platia len návestidlá podľa obsadených koľají (src/navestidla.js).
const von = (q) => q[0] * 2 + (q[1] > 0 ? 1 : 0), dnu = (q) => q[0] * 2 + (q[1] > 0 ? 0 : 1), HORIZONT = 2000, DLZKA = 15000;

export class KolajiskoHry {
  /** o = Online */
  constructor(o) { Object.assign(this, { o, h: o.h, ine: new Map(), vyh: new Map(), cakaju: new Map(), blok: null, ide: 1, posl: '', t: 0 }); }
  spoj() { const s = this.h.spojenie && this.h.spojenie(); return s && s.prihl ? s : null; }
  jazdim() { const { S, net } = this.h, V = this.h.vlak; return S.run && !S.sleduj && !S.havaria && (S.online || S.plne) && this.o.rezim === 'online' && !(this.o.cp && this.o.cp.zav) && !!V.H && V.P.every((p) => net.edges[p.e]); }
  vypadok() { this.ine.clear(); this.blok = null; this.ide = 1; this.posl = ''; this.kreslenie(); }
  sprava(d) {
    if (d.k === 'vyh') { if (d.cele) this.vyh.clear(); for (const [k, c] of d.V) { this.vyh.set(k, c); this.cakaju.set(k, c); } return; }
    if (d.k === 'drzi') { if (d.cele) { this.ine.clear(); this.posl = ''; } for (const [id, q] of Object.entries(d.H)) if (+id !== this.o.cfg.id) { if (q) this.ine.set(+id, q); else this.ine.delete(+id); } this.kreslenie(); return; }
    const mal = this.blok; this.ide = d.ide; this.blok = d.kto !== null ? { kto: d.kto, vlak: d.vlak, e: d.e, id: mal && mal.kto === d.kto && mal.vlak === d.vlak ? mal.id : 0 } : null; const { toast, snd, esc } = this.h; if (!this.jazdim()) return;
    if (this.blok && !this.blok.id) { this.blok.id = 1; toast('Cestu pred tebou má postavenú <b>' + esc(d.vlak || this.kto(d.kto)) + '</b>. Návestidlo bude ukazovať Stoj, kým ju neuvoľní.'); snd.beep(620, 0.2); } else if (mal && !this.blok) { toast('Cesta pred tebou je voľná.', 'ok'); snd.beep(990, 0.15); }
  }
  kto(id) { const q = this.o.hraci.find((x) => x.id === id); return q ? (q.d.vlak ? q.d.vlak + ' (' + q.meno + ')' : q.meno) : 'iný vlak'; }
  /** koľaje obsadené inými hráčmi alebo postavené pre opačný smer; trasa sa im podľa možnosti vyhne */
  kreslenie() { const M = new Map(); for (const q of this.ine.values()) q.z.forEach(([e, s], i) => M.set(e, i < q.n ? 0 : s)); this.h.net.drzane = M; }
  /** kto drží výhybku v inej polohe; ciel = hrana, na ktorú má viesť */
  drzi(key, ciel) { for (const [id, q] of this.ine) for (let i = 1; i < q.z.length; i++) { const a = q.z[i - 1], b = q.z[i]; if ((von(a) === key && b[0] !== ciel) || (dnu(b) === key && a[0] !== ciel)) return this.kto(id); } return ''; }
  /** sled hrán v smere jazdy: pod vlakom, potom cesta po prvú rozvetvenú výhybku za 2 km, teda až po vchod ďalšej stanice */
  sled() {
    const { S, net, I, celo, world } = this.h, V = this.h.vlak, os = I.sg * S.flip, z = V.P.map((p) => [p.e, p.d * os]), zs = [], vy = []; if (os < 0) z.reverse(); const zn = z.length, l = celo(I.sg).l, p0 = this.o.cp && this.o.cp.body[this.o.cp.i - 1], skoro = p0 && p0.od - Date.now() < 20000;
    if (!S.start && (!this.o.zakaz() || (skoro && !this.o.praca.drzi(this.o.cp)))) for (const p of net.ahead(l, I.sg, DLZKA)) {
      const u = z[z.length - 1]; if (u[0] !== p.e || u[1] !== p.sign) z.push([p.e, p.sign]); for (const n of world.navest.get(p.e) || []) if (n.dir === p.sign && n.kind === 'm' && !n.dwarf && (n.s - p.from) * p.sign > 0) { zs.push(z.length - 1); break; } if (z.length >= 88 || (p.d0 + p.len > HORIZONT && p.opts && p.opts.length > 1)) break;
    }
    for (let i = 1; i < z.length; i++) for (const [k, c] of [[von(z[i - 1]), z[i][0]], [dnu(z[i]), z[i - 1][0]]]) if ((net.links.get(k) || []).length > 1) vy.push([k, c]); return { z, zn, zs, vy };
  }
  krok(now) {
    if (now - this.t < 500) return; this.t = now; const s = this.spoj(); if (!s) { if (this.posl || this.ine.size || this.blok) this.vypadok(); return; }
    if (!this.jazdim()) { if (this.posl) { this.posl = ''; this.blok = null; this.ide = 1; s.posli({ k: 'ziad', z: [] }); } return; } this.nastavVyh(); if (!this.o.bolZivo) return; const d = this.sled(), g = (this.o.cp && this.o.cp.gvd) || 0, k = JSON.stringify([d, g]); if (k !== this.posl && s.posli({ k: 'ziad', g, ...d })) this.posl = k;
  }
  /** výhybky tak, ako ich nechali ostatní; cesta vlastného vlaku sa nemení */
  nastavVyh() { if (!this.cakaju.size && this.gen === this.h.net.gen) return; const { net, I } = this.h; if (this.gen !== net.gen) { this.gen = net.gen; this.cakaju = new Map(this.vyh); } const moje = new Set((I.path || []).map((p) => p.key)); for (const p of this.h.vlak.P) { moje.add(p.e * 2); moje.add(p.e * 2 + 1); } for (const [k, c] of this.cakaju) { const l = net.links.get(k); if (!l) continue; this.cakaju.delete(k); if (moje.has(k)) continue; const j = l.findIndex((q) => q >> 1 === c); if (j >= 0) net.state.set(k, j); } }
  /** prekážka pre návestidlá: prvá hrana, ktorú drží iný vlak */
  telesa(O) { const b = this.blok, E = b && b.e && this.h.net.edges[b.e[0]]; return E ? O.concat({ id: 'cesta', v: 0, sm: 1, M: new Map([[b.e[0], [0, E.len, b.e[1]]]]) }) : O; }
  /** pred odchodom: server ešte nepridelil ani prvý úsek cesty */
  stoji() { return !!(this.blok && !this.ide); }
}
