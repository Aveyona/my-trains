// Spoločné koľajisko v jazde online: hra žiada server o jazdnú cestu (server/premavka/kolajisko.mjs). Kým cestu drží iný hráč, návestidlo ukazuje Stoj.
// Bez servera platia len návestidlá podľa obsadených koľají (src/navestidla.js).
const von = (q) => q[0] * 2 + (q[1] > 0 ? 1 : 0), dnu = (q) => q[0] * 2 + (q[1] > 0 ? 0 : 1), HORIZONT = 2000, DLZKA = 15000;

export class KolajiskoHry {
  /** o = Online */
  constructor(o) { Object.assign(this, { o, h: o.h, ine: new Map(), vsetky: new Map(), vyh: new Map(), obch: { mam: new Map(), presli: new Set(), ok: () => !!this.spoj() && this.jazdimAleboVidim(), posli: (id, r) => { const s = this.spoj(); if (s) s.posli({ k: 'obch', id, r }); } }, cakaju: new Map(), blok: null, ide: 1, posl: '', t: 0 }); }
  spoj() { const s = this.h.spojenie && this.h.spojenie(); return s && s.prihl ? s : null; }
  jazdim() { const { S, net } = this.h, V = this.h.vlak; return S.run && !S.sleduj && !S.havaria && (S.online || S.plne) && this.o.rezim === 'online' && !(this.o.cp && this.o.cp.zav) && !!V.H && V.P.every((p) => net.edges[p.e]); }
  jazdimAleboVidim() { return this.o.rezim === 'online' || !!this.h.S.sleduj || !!this.h.S.pohlad; }
  vypadok() { this.ine.clear(); this.vsetky.clear(); this.blok = null; this.ide = 1; this.posl = ''; this.kreslenie(); }
  sprava(d) {
    if (d.k === 'obch') { if (d.cele) this.obch.mam.clear(); for (const [id, r] of Object.entries(d.V)) { if (r) { const s = this.obch.mam.get(+id); if (!s || s.vyp !== r.vyp) this.obch.presli.delete(+id); this.obch.mam.set(+id, r); } else { this.obch.mam.delete(+id); this.obch.presli.delete(+id); } } if (this.o.plan) this.o.plan.zmenaKolaje(); return; }
    if (d.k === 'stanica') return this.o.plan && this.o.plan.vedie(d.st, d.kto);
    if (d.k === 'vlastne') { for (const [id, q] of Object.entries(d.V)) if (q && (q.stiah || this.o.ciele3 && this.o.ciele3.get(+id) > q.Z.length)) this.o.stiahnuty(+id, q.stiah ? q.Z[0][0] : q.Z[q.Z.length - 1][0]); this.o.ciele3 = new Map(this.o.graf ? [...this.o.graf.vlastne.values()].map((q) => [q.id, q.Z.length]) : []); }
    if (d.k === 'vlastne') return this.o.plan && this.o.plan.trasa.zmena(); if (d.k === 'vyprav') return this.o.plan.trasa.odpoved(d);
    if (d.k === 'vyhnie' && d.t) return this.h.toast(this.h.esc(d.t), 'bad'); if (d.k === 'vyhnie') return this.h.toast('Výhybka je v postavenej ceste, má ju <b>' + this.h.esc(this.kto(d.id)) + '</b>. Prestavíš ju, až keď prejde.', 'bad');
    if (d.k === 'vyh') { if (d.r) for (const [k, c] of d.V) this.odVypravcu(k, c); if (d.cele) this.vyh.clear(); for (const [k, c] of d.V) { this.vyh.set(k, c); this.cakaju.set(k, c); } if (this.o.plan) this.o.plan.kresli(); return; }
    if (d.k === 'drzi') { if (d.cele) { this.ine.clear(); this.vsetky.clear(); this.posl = ''; } for (const [id, q] of Object.entries(d.H)) if (q) this.vsetky.set(+id, q); else this.vsetky.delete(+id); for (const [id, q] of Object.entries(d.H)) if (+id !== this.o.cfg.id) { if (q) this.ine.set(+id, q); else this.ine.delete(+id); } this.kreslenie(); return; }
    const mal = this.blok; this.ide = d.ide; this.blok = d.kto !== null ? { kto: d.kto, vlak: d.vlak, e: d.e, id: mal && mal.kto === d.kto && mal.vlak === d.vlak ? mal.id : 0 } : null; const { toast, snd, esc } = this.h; if (!this.jazdim()) return;
    if (this.blok && !this.blok.id) { this.blok.id = 1; if (d.kto < 0) toast('<b>Výpravca ťa drží.</b> Ďalšiu cestu dostaneš, až keď ťa pustí. Zastav pred návestidlom Stoj.', 'bad'); else toast('Cestu pred tebou má postavenú <b>' + esc(d.vlak || this.kto(d.kto)) + '</b>. Návestidlo bude ukazovať Stoj, kým ju neuvoľní.'); snd.beep(620, 0.2); } else if (mal && !this.blok) { toast('Cesta pred tebou je voľná.', 'ok'); snd.beep(990, 0.15); }
  }
  kto(id) { const q = this.o.hraci.find((x) => x.id === id); return q ? (q.d.vlak ? q.d.vlak + ' (' + q.meno + ')' : q.meno) : 'iný vlak'; }
  /** koľaje obsadené inými hráčmi alebo postavené pre opačný smer; trasa sa im podľa možnosti vyhne */
  kreslenie() { const M = new Map(), P = new Map(); for (const q of this.ine.values()) q.z.forEach(([e, s], i) => { M.set(e, i < q.n ? 0 : s); if (i < q.n) P.set(e, s); }); this.h.net.drzane = M; this.h.net.predomnou = P; /* kam ide vlak, ktorý na koľaji stojí */ }
  /** výpravca prestavil výhybku: na ceste, ktorú vlak ešte nemá pridelenú, platí jeho voľba a automatika ju nemení */
  odVypravcu(k, c) { if (!this.jazdim()) return; const { net, I, rucne, toast, dist } = this.h, p = (I.path || []).find((q) => q.key === k), l = net.links.get(k); if (!p || !l) return; const j = l.findIndex((q) => q >> 1 === c), v = this.vsetky.get(this.o.cfg.id); if (j < 0 || (v && v.z.slice(0, v.n + 1).some(([e]) => e === p.e))) return; if ((net.state.get(k) || 0) !== j) toast('Výpravca prestavil výhybku pred tebou o <b>' + dist(p.d0 + p.len) + '</b>.'); net.state.set(k, j); rucne.add(k); }
  prestavVyh(key, ciel) { const s = this.spoj(); if (!s) return this.h.toast('Server premávky teraz neodpovedá, výhybka sa nedá prestaviť.', 'bad'); s.posli({ k: 'vyp', kom: 'vyh', key, ciel }); }
  /** vie server poslať automatický vlak po inej koľaji a rozdeliť stanice medzi výpravcov? (od verzie 1.10) */
  novy(n = 10) { const s = this.spoj(), v = String((s && s.posledne && s.posledne.ver) || '').split('.').map(Number); return v[0] > 1 || (v[0] === 1 && v[1] >= n); }
  stanica(st) { if (this.novy()) this.spoj().posli({ k: 'vyp', kom: 'stanica', st }); }
  /** automatický vlak po inej koľaji; r = null zmenu zruší */
  presmeruj(id, r) { if (!this.novy()) return false; return this.spoj().posli({ k: 'vyp', kom: 'kolaj', id, r }); }
  /** je výhybka v postavenej ceste niektorého vlaku */
  drziCokolvek(key) { for (const q of this.vsetky.values()) for (let i = 1; i < q.z.length; i++) if (von(q.z[i - 1]) === key || dnu(q.z[i]) === key) return true; return false; }
  /** stav jazdnej cesty hráča slovom, do zoznamu na mape */
  popis(id, esc) { const q = this.vsetky.get(id); return !q ? '' : q.s ? '<br><span class="zle">drží ho výpravca</span>' : q.b !== null && q.b !== undefined ? '<br><span class="zle">čaká na cestu, má ju ' + esc(q.v || this.kto(q.b)) + '</span>' : q.z.length > q.n ? '<br>cesta je postavená' : ''; }
  /** tlačidlo výpravcu */
  tlacidlo(id) { const q = this.vsetky.get(id); return q ? `<div class="tl2"><button data-a="cestah" data-id="${id}" data-k="${q.s ? 'pust' : 'drz'}">${q.s ? 'Pustiť vlak ďalej' : 'Zastaviť pred ďalšou cestou'}</button></div>` : ''; }
  prikaz(id, kom) { const s = this.spoj(); if (!s) return this.h.toast('Server premávky teraz neodpovedá, príkaz sa nedá poslať.', 'bad'); s.posli({ k: 'vyp', id, kom }); const n = this.kto(id); this.o.zapis('Ty', kom === 'drz' ? `${n}, zastavte pred najbližším návestidlom Stoj.` : `${n}, cesta je povolená, pokračujte.`); setTimeout(() => this.o.zoznam(true), 400); }
  /** postavené cesty na mape: od vlaku po najbližšiu stanicu, zelená = má ju, červená = čaká */
  kresli(g, w, h) {
    if (this.o.plan) this.o.plan.trasa.kresli(g);
    for (const [id, q] of this.vsetky) { const x = this.o.hraci.find((p) => p.id === id), s = x && this.o.st[x.d.st]; if (!s) continue; const c = q.s || (q.b !== null && q.b !== undefined); if (!c && q.z.length <= q.n) continue; const T = this.usek(x.d, s); if (!T) continue; g.beginPath(); T.forEach((b, i) => { const [a, y] = this.o.xy(b[0], b[1]); if (i) g.lineTo(a, y); else g.moveTo(a, y); }); g.strokeStyle = c ? '#ff5a45' : '#5ad16a'; g.lineWidth = 5; g.globalAlpha = 0.75; if (c) g.setLineDash([7, 8]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1; } void w; void h;
  }
  /** kus čiary na mape medzi vlakom a stanicou */
  usek(d, s) {
    const X = s.lon / 1e7, Y = s.lat / 1e7, vz = (a, b, x, y) => Math.hypot((a - x) * 73.2, (b - y) * 111.2); let naj = null; for (const t of this.o.tr) { let i = -1, a = 0.6, j = -1, b = 0.9; for (let k = 0; k < t.p.length; k += 2) { const u = vz(t.p[k], t.p[k + 1], d.x, d.y), v = vz(t.p[k], t.p[k + 1], X, Y); if (u < a) { a = u; i = k; } if (v < b) { b = v; j = k; } } if (i >= 0 && j >= 0 && (!naj || a + b < naj.m)) naj = { m: a + b, t, i, j }; }
    const o = [[d.x, d.y]]; if (naj) { const { t, i, j } = naj; for (let k = i; j > i ? k <= j : k >= j; k += j > i ? 2 : -2) o.push([t.p[k], t.p[k + 1]]); } o.push([X, Y]); return o;
  }
  /** kto drží výhybku v inej polohe; ciel = hrana, na ktorú má viesť */
  drzi(key, ciel) { for (const [id, q] of this.ine) for (let i = 1; i < q.z.length; i++) { const a = q.z[i - 1], b = q.z[i]; if ((von(a) === key && b[0] !== ciel) || (dnu(b) === key && a[0] !== ciel)) return this.kto(id); } return ''; }
  /** sled hrán v smere jazdy: pod vlakom, potom cesta po prvú rozvetvenú výhybku za 2 km, teda až po vchod ďalšej stanice */
  sled() {
    const { S, net, I, celo, world } = this.h, V = this.h.vlak, os = I.sg * S.flip, z = V.P.map((p) => [p.e, p.d * os]), zs = [], vy = []; if (os < 0) z.reverse(); const zn = z.length, l = celo(I.sg).l, p0 = this.o.cp && this.o.cp.body[this.o.cp.i - 1], skoro = p0 && p0.od - Date.now() < 20000;
    if (!S.start && !(this.h.spol && this.h.spol.pomocCaka) /* pomocník ešte robí pri výhybke, cestu zatiaľ dostane iný vlak */ && (!this.o.zakaz() || (skoro && !this.o.praca.drzi(this.o.cp)))) for (const p of net.ahead(l, I.sg, DLZKA)) {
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
  /** pred odchodom: na ceste za najbližšie návestidlo je iný vlak. Odchod sa nepovolí a vlak z poriadku, ktorý by čakal na hráča, mu uvoľní trať (src/stretnutie.js) */
  obsadene(p, iba) { const { ai, stret } = this.h, n = ai && ai.h.navest, b = n && this.o.rezim === 'online' && !ai.volno ? n.brani : null, s = stret ? stret.odchod() : null; if (s) { p.cak = s; return true; } /* oproti je hráč a za touto stanicou sa nemajú kde vyhnúť */ if (!b || (b.hrac && s === '' && !n.najblizsie)) return false; /* na trati bez návestidiel je miesto na vyhnutie pred ním */ if (!iba) ai.str.cakaOdchod(b.id); /* iba = len otázka, vlak z poriadku kvôli nej neuhýba */ p.cak = b.cislo || p.cak; return true; }
  /** pred odchodom: server ešte nepridelil ani prvý úsek cesty */
  stoji() { return !!(this.blok && !this.ide); }
}
