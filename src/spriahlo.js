// Odpojenie a pripojenie vozňov počas jazdy: odpojiť sa dá aj časť vlaku a k vozňom za rušňom sa dajú pripojiť ďalšie. Vozne ostanú stáť na koľaji, rušeň odíde a môže sa po ne vrátiť z oboch strán.
// Online sa odstavené vozne ukladajú na server (includes/vozne.php), vidia ich všetci hráči a ostanú na trati, kým ich niekto neodtiahne.
import { Vlak } from './vlak.js';
import { posunDielu } from './dvojica.js';
import { OdstaveneDialka } from './odstavene-dialka.js';

const DOSAH = 6; // najviac koľko metrov od vozňov sa dá spriahnuť
const NECINNY = 180; // sekúnd bez pohybu, po ktorých sa dá odtiahnuť vlak iného hráča
const obrat = (l) => ({ e: l.e, s: l.s, d: -l.d });
const BEZ = { len: 0, bogie: 0, wheel: 0.5 }; // odstavená súprava nemá rušeň, poloha H je predné spriahadlo prvého vozňa

export class Spriahlo {
  /** h = { S, net, scene, vlak, celo, locs, center, spec(), toast, snd, povol() → dôvod alebo '', hotovo(), online() → null alebo { vozne, api }, vidno() → vozne na zobrazenie (aj keď hráč len sleduje iného) alebo null, zemepis(o) → [x, y], esc, zname(typ), ver } */
  constructor(h) { this.h = h; this.M = new Map(); this.t = 0; this.tS = 0; this.n = 0; this.nech = false; this.plny = 0; this.vzate = new Map(); this.caka = false; this.vyber = null; this.bral = new Set(); }
  /** vozne, ktoré hráč práve odťahuje ako misiu ('v' + číslo), alebo '' */
  odt() { return (this.h.odt && this.h.odt()) || ''; }
  /** moje vozne ostali niekde na trati */
  get odpojene() { return this.nech; }
  get vsetky() { return [...this.M.values()]; }
  get popis() { const n = this.h.vlak.voz.length && this.zaVlakom(); return this.h.vlak.voz.length && !n ? 'Odpojiť vozne' : 'Pripojiť vozne'; }
  novy(id, j, meno) { const o = new Vlak(this.h.scene, this.h.net); o.spolu = true; o.id = id; o.j = j; o.meno = meno || ''; o.gen = this.h.net.gen; o.loko = BEZ; return o; }
  zmaz(id) { const o = this.M.get(id); if (!o) return; this.M.delete(id); for (const v of o.voz) this.h.scene.remove(v.G, ...v.B); }
  /** nová jazda alebo opustenie vlaku: miestne vozne zmiznú, spoločné ostanú na trati */
  zrus() { this.zavriVyber(); this.nech = false; this.plny = 0; this.bral.clear(); for (const o of this.vsetky) this.zmaz(o.id); this.tS = 0; }
  zapis(o) { const [x, y] = this.h.zemepis(o.voz[0].G.position); return { voz: o.voz.map((v) => v.t.m.id), nl: o.nl, P: o.P.slice(-60).map((p) => [p.e, p.d]), e: o.H.e, s: +o.H.s.toFixed(2), d: o.H.d, x, y }; }
  /** postaví vozne podľa záznamu; vráti false, keď tam ešte nie sú načítané koľaje */
  postav(id, j, meno) { const { net } = this.h; if (!j || !j.voz || !j.voz.length || !j.P.length || j.P.some((p) => !net.edges[p[0]]) || !net.edges[j.e] || j.voz.some((v) => !this.h.zname(v))) return false; this.zmaz(id); const o = this.novy(id, j, meno); o.set(j.voz, BEZ); o.nl = j.nl; o.zPolohy(j); this.M.set(id, o); o.pose(0, 0, 0); return true; }
  prepni() {
    const { S, toast, vlak } = this.h; if (Math.abs(S.v) > 0.05) return toast('Vozne sa dajú odpojiť a pripojiť, až keď vlak stojí.'); if (vlak.car) return toast('Najprv sa vráť do rušňa (K).'); if (this.caka) return; const n = this.h.povol(); if (n) return toast(n); if (this.vyber) return this.odpoj(0); if (!vlak.voz.length || this.zaVlakom()) return this.pripoj(); if (vlak.voz.length === 1 || this.odt()) return this.odpoj(0); this.otvorVyber();
  }
  /** vozne alebo stojaci vlak hneď za posledným vozňom */
  zaVlakom() { const { vlak, S } = this.h; if (!vlak.voz.length || Math.abs(S.v) > 0.05) return null; const q = this.pred(-S.flip, 30, this.blizke(700).concat(this.cudzie())); return q && q.m > -8 && q.m <= DOSAH ? q : null; }
  /** výber, koľko vozňov ostane pri rušni; G ešte raz odpojí všetky */
  otvorVyber() {
    const { vlak, app, klavesy } = this.h, n = vlak.voz.length, E = document.createElement('div'); E.className = 'mt-odp'; E.innerHTML = `<b>Koľko vozňov ostane pri rušni?</b><div>${Array.from({ length: n }, (_, i) => `<button type="button" data-n="${i}">${i || 'Žiadny'}</button>`).join('')}</div><p>${klavesy('Klávesom <b>G</b> odpojíš všetky.')}</p><button type="button" data-n="x">Nechať tak</button>`;
    E.onclick = (e) => { const b = e.target.closest('[data-n]'); if (!b) return; if (b.dataset.n === 'x' || Math.abs(this.h.S.v) > 0.05 || !this.h.S.run) return this.zavriVyber(); this.odpoj(+b.dataset.n); }; app.append(E); this.vyber = E; if (this.h.odomkni) this.h.odomkni();
  }
  zavriVyber() { if (!this.vyber) return; this.vyber.remove(); this.vyber = null; if (this.h.mysou) this.h.mysou(); }
  /** nechaj = koľko vozňov ostane za rušňom */
  odpoj(nechaj = 0) {
    this.zavriVyber();     const { vlak, S, snd, toast } = this.h, k = vlak.loko, V = vlak.voz, id = 'm' + ++this.n; if (nechaj >= V.length) return; const H = vlak.at(k.bogie + V[nechaj].D - V[nechaj].z.len / 2), o = this.novy(id, null, ''), i = vlak.P.indexOf(H.p); this.plny = Math.max(this.plny, V.length); Object.assign(o, { voz: V.slice(nechaj), P: vlak.P.slice(0, i + 1).map((p) => ({ e: p.e, d: p.d })), H: obrat(obrat(H)), T: obrat(obrat(vlak.T)) }); o.prepocitaj(); this.M.set(id, o);
    vlak.voz = V.slice(0, nechaj); vlak.ids = null; vlak.prepocitaj(); vlak.T = vlak.at(vlak.L); while (vlak.P.length > 1 && vlak.P[0] !== vlak.T.p) vlak.P.shift(); for (const g of vlak.spr) if (g.parent) g.parent.remove(g);
    S.power = 0; S.brake = Math.max(4, S.brake); if (this.spriahnute) this.spriahnute('odpoj', V[nechaj], nechaj ? V[nechaj - 1] : this.h.telo()); o.pose(0, 0, 0); o.j = this.zapis(o); this.nech = true; this.h.locs(); snd.tech.rozpojenie(o.voz.length); this.h.hotovo(); const on = this.h.online(); if (!this.odt()) toast((nechaj ? `Odpojené a zabrzdené vozne: ${V.length - nechaj}, pri rušni ostáva ${nechaj}` : 'Vozne sú odpojené a zabrzdené') + (on ? ', na trati ostanú pre všetkých hráčov' : '') + '. Späť ich pripojíš klávesom <b>G</b>, keď prídeš k nim.'); if (on) this.posli(o, on);
  }
  /** posledné vozidlo sa za jazdy odpojí a po chvíli zmizne, vlak ide ďalej bez zmeny ťahu (postrk, src/kosice-vlaky.js) */
  pustiKoniec() {
    const { vlak } = this.h, k = vlak.loko, V = vlak.voz, n = V.length - 1, id = 'm' + ++this.n; if (n < 1) return; const H = vlak.at(k.bogie + V[n].D - V[n].z.len / 2), o = this.novy(id, null, ''), i = vlak.P.indexOf(H.p); Object.assign(o, { voz: V.slice(n), P: vlak.P.slice(0, i + 1).map((p) => ({ e: p.e, d: p.d })), H: obrat(obrat(H)), T: obrat(obrat(vlak.T)) }); o.prepocitaj(); this.M.set(id, o);
    vlak.voz = V.slice(0, n); vlak.ids = null; vlak.prepocitaj(); vlak.T = vlak.at(vlak.L); while (vlak.P.length > 1 && vlak.P[0] !== vlak.T.p) vlak.P.shift(); for (const g of vlak.spr) if (g.parent) g.parent.remove(g); o.pose(0, 0, 0); this.h.locs(); setTimeout(() => this.zmaz(id), 25000);
  }
  /** odpojí vozne ako súčasť misie: pri rušni ostane n vozňov, do vlaku už nepatria a hráč sa po ne nevracia */
  nechajStat(n) { if (n < 1 || n >= this.h.vlak.voz.length) return; this.odpoj(n); this.nech = false; this.plny = this.h.vlak.voz.length; }
  /** uloží odstavené vozne na server, aby ich videli aj ostatní */
  async posli(o, on) {
    for (let i = 0; i < 5; i++) { if (!this.M.has(o.id)) return; try { const r = await on.api({ akcia: 'voznenechaj', d: o.j, ver: this.h.ver, ...(this.odt() ? { narazy: this.h.odtNarazy() } : {}) }); this.vzate.delete('v' + r.id); if (r.odt) this.h.odtHotovo(r.odt); if (!this.M.has(o.id)) { /* medzitým ich hráč zasa pripojil */ on.api({ akcia: 'voznevezmi', vozne: r.id }).catch(() => {}); return; } this.zmaz('v' + r.id); this.M.delete(o.id); o.id = 'v' + r.id; this.M.set(o.id, o); this.nove = { id: o.id, t: performance.now() }; return; } catch (e) { this.chyba = e.message; await new Promise((z) => setTimeout(z, 2500)); } }
    this.h.toast('Vozne vidíš len ty, server ich neuložil: ' + this.h.esc(this.chyba), 'bad');
  }
  /** konce odstavenej súpravy: p = predný, z = zadný; l = krajný podvozok */
  konce(o) { const a = o.voz[0], b = o.voz[o.voz.length - 1]; return [{ k: 'p', l: o.at(a.D - a.z.bogie), over: a.z.len / 2 - a.z.bogie }, { k: 'z', l: o.at(b.D + b.z.bogie), over: b.z.len / 2 - b.z.bogie }]; }
  blizke(r) { const c = this.h.center; return this.vsetky.filter((o) => [o.voz[0], o.voz[o.voz.length - 1]].some((v) => Math.hypot(v.G.position.x - c.x, v.G.position.z - c.z) < r)); }
  /** najbližší koniec vozňov po koľaji pred čelom vlaku v smere sg; vráti { m: medzera, k, o } alebo null */
  pred(sg, max = 90, O = this.blizke(max + 60)) {
    if (!O.length) return null; const { net, celo } = this.h, c = celo(sg), P = net.ahead(c.l, sg, max); let n = null;
    for (const o of O) for (const q of this.konce(o)) for (const p of P) { if (p.e !== q.l.e) continue; const d = (q.l.s - p.from) * p.sign; if (d < -0.01 || d > p.len + 0.01) continue; const m = p.d0 + d - c.over - q.over; if (!n || m < n.m) n = { m, k: q.k, o }; break; } return n;
  }
  /** koľko metrov je voľných po odstavené vozne; počíta sa len blízko nich */
  volno(sg) { if (!this.M.size) return 1e9; const O = this.blizke(90); if (!O.length) return 1e9; const n = this.pred(sg, 90, O); return n && n.m > -8 ? Math.max(0, n.m) : 1e9; }
  /** cudzie vlaky v okolí ako súpravy na pripojenie: rušeň je prvé vozidlo; c = { typ: 'ai' | 'hrac', id, cislo, dovod } */
  cudzie() {
    if (this.h.posun && this.h.posun()) return []; const { center } = this.h, o = []; for (const q of this.h.cudzie()) {
      const V = q.V; if (!V.H || !V.T || !V.P.length || Math.hypot(q.L.body.position.x - center.x, q.L.body.position.z - center.z) > 700) continue; const u = this.sRusnom(V, q.L, q.rus); u.c = q; o.push(u);
    } return o;
  }
  /** celý vlak V aj s rušňom L ako súprava bez rušňa; H = predné spriahadlo rušňa */
  /** vlak hráča aj s rušňom v tvare pre server; null, keď sa ako odstavená súprava uložiť nedá */
  stojaci(V, L, rus) { const u = this.sRusnom(V, L, rus); if (u.ids.length > 24 || !u.ids.every((k) => this.h.zname(k))) return null; const [x, y] = this.h.zemepis(L.body.position); return { voz: u.ids, nl: u.nakl, P: u.P.slice(-60).map((p) => [p.e, p.d]), e: u.H.e, s: +u.H.s.toFixed(2), d: u.H.d, x, y }; }
  sRusnom(V, L, rus) {
      const { net } = this.h, s = V.loko, dva = s.diely > 1 && L.par, zR = dva ? { len: s.len + posunDielu(s), bogie: posunDielu(s) / 2 + s.bogie } : { len: s.len, bogie: s.bogie };
      const u = Object.create(Vlak.prototype); let D = 0; const voz = [zR, ...V.voz.map((v) => v.z)].map((z) => { const w = { z, D: D + z.len / 2 }; D += z.len; return w; }), nl = V.nl, P = V.P.map((p) => ({ e: p.e, d: p.d })), H = { e: V.H.e, s: V.H.s, d: V.H.d }; net.move(H, s.len / 2 - s.bogie, null, (l) => P.push({ e: l.e, d: l.d })); Object.assign(u, { net, loko: BEZ, voz, P, H, L: D - voz[voz.length - 1].z.len / 2 + voz[voz.length - 1].z.bogie }); u.T = u.at(u.L); u.ids = ['R' + rus.toUpperCase(), ...V.voz.map((v) => v.t.m.id)]; u.nakl = nl && '9' + nl; return u;
  }
  /** do vozňov o niekto narazil: zmiznú z odstavených a ostane z nich vrak; miesto = kde k nárazu došlo */
  vrak(id, miesto) {
    const o = this.M.get(id); if (!o || !o.voz.length) return null; const poz = this.zapis(o), a = o.voz[0].G.position, b = o.voz[o.voz.length - 1].G.position, r = { id: String(id)[0] === 'v' ? +String(id).slice(1) : 0, kod: String(id)[0] === 'v' ? String(id) : id + '-' + Date.now(), poz, zad: b.distanceTo(miesto) < a.distanceTo(miesto), strana: Math.random() < 0.5 ? 1 : -1 };
    if (String(id)[0] === 'p') { const n = +String(id).slice(1), on = this.h.online(); this.bral.add(n); if (on) on.api({ akcia: 'voznestan', stan: n }).catch(() => {}); } // prázdny vlak zo stanice zmizne všetkým
    this.vzate.set(String(id), performance.now()); this.zmaz(id); if (![...this.M.keys()].some((k) => String(k)[0] === 'm' || (this.nove && k === this.nove.id))) this.nech = false; return r;
  }
  najblizsie(C = []) { let n = null; const { vlak, S } = this.h; for (const s of vlak.voz.length ? [-S.flip] : [-1, 1]) { const q = this.pred(s, 400, this.blizke(460).concat(C)); if (q && q.m > -8 && (!n || q.m < n.m)) { n = q; n.sg = s; } } return n; }
  async pripoj() {
    const { S, toast } = this.h, n = this.najblizsie(this.cudzie()); if (!n && this.h.vlak.voz.length) return; if (!n) return toast('Na tvojej koľaji nie sú žiadne odstavené vozne ani stojaci vlak. Prestav výhybky a príď k nim.'); if (n.m > DOSAH) return toast(`Vozne sú ďaleko, ešte <b>${Math.round(n.m)} m</b>. Príď k nim bližšie než na ${DOSAH} metrov.`);
    if (n.o.c) return this.vezmiVlak(n.o); const id = String(n.o.id); if (id[0] === 'u') return toast('Tento rušeň si odvezie posunovač, stačí pred ním zastaviť.'); if (id[0] === 'd') return toast('Vozne sa práve odpájajú, skús to o chvíľu.'); if (id[0] !== 'm' && id !== this.odt() && this.h.posun && this.h.posun()) return toast('Tieto vozne nepatria k tvojej úlohe. Pripoj ich, až keď posun skončíš.'); if (id[0] === 'v') { const on = this.h.online(); if (!on) return toast('Tieto vozne patria do jazdy online, pripojíš ich len tam.'); this.caka = true; try { await on.api({ akcia: 'voznevezmi', vozne: +id.slice(1) }); } catch (e) { this.caka = false; if (e.status === 409 || /vzal/.test(e.message)) this.zmaz(n.o.id); return toast(this.h.esc(e.message), 'bad'); } this.caka = false; this.vzate.set(id, performance.now()); if (!S.run) return; S.v = 0; }
    if (id[0] === 'p') { const on = this.h.online(); if (on) { this.caka = true; try { await on.api({ akcia: 'voznestan', stan: +id.slice(1) }); } catch (e) { this.caka = false; if (e.status === 409 || /vzal/.test(e.message)) this.zmaz(n.o.id); return toast(this.h.esc(e.message), 'bad'); } this.caka = false; if (!S.run) { this.zmaz(id); return; } S.v = 0; } this.bral.add(+id.slice(1)); }
    const q = this.najblizsie(); this.spoj(q && q.o === n.o ? q : n);
  }
  /** dĺžka vozidiel v metroch */
  dlzka(voz) { return voz.reduce((a, v) => a + this.h.dlzkaVoz(v), 0); }
  /** prázdne vlaky na odstavných koľajach veľkých staníc (assets/odstavene.json): L = [[hrana, stanica, smer, stred × 1e4, vozidlá, dĺžka, šírka], …], preč = čísla tých, ktoré si už niekto vzal */
  stanicne(L, prec) {
    const { net, vlak, vzdial, center } = this.h, D = this.dialka || (this.dialka = new OdstaveneDialka({ scene: this.h.scene, net, touch: this.h.touch, dlzka: (v) => this.h.dlzkaVoz(v) })), zab = new Set(vlak.P.map((p) => p.e)); for (const o of this.vsetky) if (String(o.id)[0] !== 'p') for (const p of o.P) zab.add(p.e);
    const mob = this.h.touch, C = new Map(); { let d = 0; for (const p of this.h.cesta() || []) { d += p.len; C.set(p.e, d - p.len); if (d > 700) break; } } const Q = []; if (L !== this.Lp || this.nObs !== prec.size + this.bral.size) { this.Lp = L; this.nObs = prec.size + this.bral.size; net.odstavene = new Set(L.map((q) => q[0]).filter((e) => !prec.has(e) && !this.bral.has(e))); }
    for (const q of L) { const id = 'p' + q[0], o = this.M.get(id), d0 = vzdial({ x: q[5], y: q[6] }); if (d0 > (mob ? 1500 : 2600)) { if (o) this.zmaz(id); continue; }
      if (prec.has(q[0]) || this.bral.has(q[0]) || (zab.has(q[0]) && !(o && o.gen === net.gen))) { if (o) this.zmaz(id); continue; } if (!net.edges[q[0]]) continue; const c = C.get(q[0]); if (!o && c > 300 && this.h.vedie()) { this.bral.add(q[0]); continue; } /* trasa hráča vedie po tejto koľaji a inak sa nedá */ const d = D.vzdial(q, center); Q.push({ q, id, o, d, r: c !== undefined ? -1 : o ? d * 0.8 - 30 : d }); }
    Q.sort((a, b) => a.r - b.r); let n = 0; const S = Q.filter((x) => x.r < 0 || (x.d < (OdstaveneDialka.osobna(x.q) ? (mob ? 400 : 900) : mob ? 80 : 160) && n++ < (mob ? 4 : 8))), sk = new Set(S); let naj = null; for (const x of Q) if (x.o && !sk.has(x)) { this.zmaz(x.id); x.o = null; } for (const x of S) if (!naj && (!x.o || x.o.gen !== net.gen)) naj = x; // najbližšie súpravy a tie na ceste pred vlakom sú skutočné
    if (naj) this.postavStanicnu(naj.q, naj.id); D.ukaz(Q.filter((x) => !this.bral.has(x.q[0])).map((x) => [x.q, x.d, this.M.get(x.id)]), (q) => !Spriahlo.prazdna(q), center);
  }
  /** dve z piatich súprav sú prázdne, u všetkých hráčov tie isté */
  static prazdna(q) { return (q[0] * 7919 >> 3) % 5 < 2; }
  postavStanicnu(q, id) {
    const { net } = this.h, E = net.edges[q[0]], l = this.dlzka(q[4]), s = Math.max(l / 2 + 1, Math.min(E.len - l / 2 - 1, q[3] / 1e4 * E.len)) + q[2] * l / 2; if (!this.postav(id, { voz: q[4], P: [[q[0], q[2]]], e: q[0], s, d: q[2], x: q[5], y: q[6], nl: Spriahlo.prazdna(q) ? '0'.repeat(q[4].length) : '' })) return void this.bral.add(q[0]); // jeden za sekundu, aby hra nesekala
    for (const v of this.M.get(id).voz) { v.prazdny = 1; if (v.zb) v.zb(0); if (!v.I) continue; for (const m of v.G.children.slice(3, 6)) v.G.remove(m); v.vnut = v.vnut.slice(0, 1); v.I.remove(v.I.children[1]); v.seats = v.seats.map((k) => ({ ...k, plne: false })); v.n = 0; } // bez ľudí a svetiel
  }
  /** pripojí cudzí stojaci vlak aj s rušňom */
  async vezmiVlak(u) {
    const { S, toast, esc } = this.h, c = u.c; if (c.dovod) return toast(esc(c.dovod), 'bad'); if (u.ids.length + this.h.vlak.voz.length > 15) return toast('Taký dlhý vlak neutiahneš.', 'bad'); if (c.typ === 'hrac' && c.nec < NECINNY) return toast(`Vlak vedie hráč <b>${esc(c.cislo)}</b>. Odtiahnuť sa dá, až keď aspoň 3 minúty stojí a nič nerobí.`, 'bad');
    const on = this.h.online(); this.caka = true; try { if (on) await on.api(c.typ === 'hrac' ? { akcia: 'voznehrac', hrac: c.id } : { akcia: 'voznegvd', gvd: c.id }); } catch (e) { this.caka = false; return toast(esc(e.message), 'bad'); } this.caka = false; if (!S.run) return; S.v = 0;
    const id = 'm' + ++this.n, j = { voz: u.ids, nl: u.nakl, P: u.P.map((p) => [p.e, p.d]), e: u.H.e, s: u.H.s, d: u.H.d }; this.h.odtiahnuty(c); if (!this.postav(id, j)) return toast('Vlak sa nepodarilo pripojiť.', 'bad'); const n = this.najblizsie(); if (n && n.o.id === id) { this.spoj(n); toast(`Vlak <b>${esc(c.cislo)}</b> je pripojený aj s rušňom, môžeš ho odtiahnuť.`, 'ok'); }
  }
  static vidno(V) { for (const v of V) { v.G.visible = true; for (const b of v.B) b.visible = true; } }
  /** pripojí ďalšie vozne za posledný vozeň vlaku; n.m = medzera, o ktorú vlak docúva */
  pridaj(n) {
    const { vlak, net, S, toast, snd } = this.h, o = n.o, V = o.voz.slice(); Spriahlo.vidno(V); if (n.m > 0.01) vlak.move(-n.m); // hrany pod vozňami od rušňa ďalej
    let R = o.P.map((p) => ({ e: p.e, d: p.d })); if (n.k === 'z') V.reverse(); else R = R.reverse().map((p) => ({ e: p.e, d: -p.d }));
    for (let i = 1; i < R.length; i++) { const key = R[i - 1].e * 2 + (R[i - 1].d > 0 ? 1 : 0), L = net.links.get(key) || [], j = L.findIndex((q) => q >> 1 === R[i].e); if (j >= 0) net.state.set(key, j); }
    this.M.delete(o.id); if (this.spriahnute) this.spriahnute('spoj', V[0], vlak.voz[vlak.voz.length - 1]); const L0 = vlak.L; vlak.voz = vlak.voz.concat(V); vlak.ids = null; vlak.prepocitaj(); vlak.vzad(vlak.L - L0); vlak.detail(vlak.det); this.nech = vlak.voz.length < this.plny; Object.assign(S, { power: 0, brake: Math.max(4, S.brake) });
    this.h.locs(); snd.tech.spojenie(V.length); this.h.hotovo(); toast(`Pripojené vozne: ${V.length}, spolu ich máš ${vlak.voz.length}.`);
  }
  spoj(n) {
    if (this.h.vlak.voz.length) return this.pridaj(n); Spriahlo.vidno(n.o.voz); if (this.dialka) this.dialka.kluc = '';
    const { vlak, S, toast, snd } = this.h, o = n.o, V = o.voz, a = V[0], b = V[V.length - 1], N = o.at(a.D - a.z.bogie), Z = o.at(b.D + b.z.bogie), dl = b.D + b.z.bogie - a.D + a.z.bogie; let P = o.P.slice(o.P.indexOf(Z.p), o.P.indexOf(N.p) + 1).map((p) => ({ e: p.e, d: p.d })), H = { e: N.e, s: N.s, d: N.d }, T = { e: Z.e, s: Z.s, d: Z.d };
    if (n.k === 'z') { P = P.reverse().map((p) => ({ e: p.e, d: -p.d })); [H, T] = [obrat(T), obrat(H)]; V.reverse(); }
    this.M.delete(o.id); if (this.spriahnute) this.spriahnute('spoj', V[0], this.h.telo()); this.nech = V.length < this.plny; vlak.loko = this.h.spec(); vlak.voz = V; vlak.ids = null; vlak.P = P; vlak.H = H; vlak.T = T; vlak.prepocitaj(); vlak.vpred(vlak.L - dl); vlak.detail(vlak.det); Object.assign(S, { flip: 1, rev: 1, power: 0, brake: Math.max(4, S.brake), wheel: 0, sit: S.sit < 0 ? S.sit : 0 });
    this.h.locs(); snd.tech.spojenie(V.length); this.h.hotovo(); toast('Vozne sú pripojené. Skús brzdu a môžeš ísť, vpred je smer od vozňov.');
  }
  /** iný hráč (alebo sledovaný vlak V) práve odpojil vozne: ostanú stáť na mieste, kým ich neohlási server */
  zanechane(V, uid, od = 0, ms = 15000) {
    if (V.voz.length <= od || !V.H || !V.P.length || !this.h.vidno()) return; const k = V.loko, H = V.at(od ? k.bogie + V.voz[od].D - V.voz[od].z.len / 2 : k.bogie + k.len / 2 + posunDielu(k)), i = V.P.indexOf(H.p), id = 'd' + uid + (od ? '_' + od : ''); if (i < 0) return;
    if (this.postav(id, { voz: V.voz.slice(od).map((v) => v.t.m.id), nl: V.nl && od ? V.nl.slice(od) : V.nl, P: V.P.slice(0, i + 1).map((p) => [p.e, p.d]), e: H.e, s: H.s, d: H.d })) { const o = this.M.get(id); o.do = performance.now() + ms; o.uz = new Set((this.h.vidno() || []).map((q) => q.id)); }
  }
  /** spoločné vozne podľa servera: pridá nové, odoberie odtiahnuté */
  zosulad(L) {
    const t = performance.now(), mam = new Set(); for (const q of L) {
      const id = 'v' + q.id; if (t - (this.vzate.get(id) || -1e9) < 30000 || (q.ver || '') !== (this.h.ver || '')) continue; mam.add(id); if (q.uid === this.h.ja) this.kdeSu(q); const o = this.M.get(id), d = this.h.vzdial(q); if (d > 3600) { if (o && d > 4200) this.zmaz(id); continue; } const kl = q.e + ':' + q.s; if (!o || o.gen !== this.h.net.gen || (o.kl && o.kl !== kl)) this.postav(id, q, q.meno); const m = this.M.get(id); if (m) { m.kl = kl; m.q = q; } if (q.pos) this.oznam(q, d); const z = this.M.get('d' + q.uid); if (z && !z.uz.has(q.id) && this.M.has(id)) this.zmaz('d' + q.uid);
    } for (const o of this.vsetky) if (o.do && t > o.do) this.zmaz(o.id); for (const o of this.vsetky) if (String(o.id)[0] === 'v' && !mam.has(o.id) && !(this.nove && this.nove.id === o.id && t - this.nove.t < 15000)) this.zmaz(o.id);
  }
  /** odstavené vozne v scéne; dt = sekundy */
  krok(dt, cam) {
    if (this.vyber && Math.abs(this.h.S.v) > 0.05) this.zavriVyber(); this.t += dt; this.tS -= dt; if (this.tS <= 0) { this.tS = 1; const L = this.h.vidno(); if (L) this.zosulad(L); else for (const o of this.vsetky) if (/^[vd]/.test(o.id)) this.zmaz(o.id); const Z = this.h.stanicne(); if (Z) this.stanicne(Z.L, Z.prec); else { for (const o of this.vsetky) if (String(o.id)[0] === 'p') this.zmaz(o.id); if (this.dialka) this.dialka.ukaz([], null, this.h.center); this.h.net.odstavene = this.Lp = null; } } if (!this.M.size) return;
    const p = this.t > 1; if (p) { this.t = 0; this.odvezOpustene(); } for (const o of this.vsetky) { if (o.gen !== this.h.net.gen) { const { id, j, meno, q, kl, opu } = o; this.zmaz(id); if (String(id)[0] === 'p' || !this.postav(id, q || j, meno)) continue; Object.assign(this.M.get(id), { q, kl, opu }); } if (o.q && o.q.pos && this.M.has(o.id)) this.odvoz(this.M.get(o.id), dt); this.M.get(o.id).blizko(cam); if (p) this.M.get(o.id).pose(0, 0, 0); }
  }
  /** vlak, z ktorého hráč presadol vo voľnej jazde: keď zavadzia na trati a hráč je preč, po 3 minútach ho odvezú. Online to robí server (mytn_posunovac) */
  opusteny(id) { const o = this.M.get(id); if (o) o.opu = performance.now(); }
  odvezOpustene() {
    for (const o of this.vsetky) { if (!o.opu || performance.now() - o.opu < 180000) continue; const g = o.voz[0].G.position, c = this.h.center; if (Math.hypot(g.x - c.x, g.z - c.z) < 400) continue; let zav = false; for (let d = 0; d <= o.L && !zav; d += 12) zav = this.h.hlavna(o.at(d).e); if (!zav) { o.opu = 0; continue; }
      this.zmaz(o.id); if (![...this.M.keys()].some((k) => String(k)[0] === 'm')) this.nech = false; this.h.toast('Tvoj pôvodný vlak zavadzal na trati, odviezol ho iný rušňovodič.'); }
  }
  /** moje vozne medzitým odviezli na bočnú koľaj: povie, kde stoja, aby ich hráč nehľadal na pôvodnom mieste */
  kdeSu(q) {
    const M = this.miesta || (this.miesta = new Map()), bol = M.get(q.id), st = this.h.net.stations[q.st]; M.set(q.id, q.e); if (bol === undefined || bol === q.e || !st) return;
    this.h.toast(`Tvoje odpojené vozne zavadzali na trati. Stoja na bočnej koľaji v stanici <b>${this.h.esc(st.name)}</b>.`);
  }
  /** posunovač ide po vozne, ktoré blokujú trať: raz to povie ich majiteľovi a tomu, kto je nablízku */
  oznam(q, d) {
    const k = q.id + ':' + q.pos[0]; if (this.ozn === k || Date.now() > q.pos[1]) return; const moje = q.uid === this.h.ja; if (!moje && d > 1500) return; this.ozn = k; const st = this.h.net.stations[q.pos[2]];
    this.h.toast(q.hav ? `Vlak po nehode preberá iný rušňovodič${st ? ' a odvezie ho do stanice <b>' + this.h.esc(st.name) + '</b>' : ''}.` : `${moje ? 'Tvoje odpojené vozne blokujú' : 'Odstavené vozne tu blokujú'} trať. Posunovač ich odvezie na bočnú koľaj${st ? ' v stanici <b>' + this.h.esc(st.name) + '</b>' : ''}.`);
  }
  /** posunovací rušeň sa pripojí na tú stranu, kde má voľnú trať, a vozne odtiahne; čas je u všetkých hráčov rovnaký */
  odvoz(o, dt) {
    const t = (Date.now() - o.q.pos[0]) / 1000, { net } = this.h; if (t < 0) return; if (!o.odv) {
      const z = o.voz[o.voz.length - 1].z, T = { ...o.T }, P = o.P.map((p) => ({ ...p })), sucet = (l, sg) => net.ahead(l, sg, 2500).reduce((a, p) => a + p.len, 0); let H = { ...o.H }, voz = o.voz.map((v) => v.t.m.id), nl = o.nl, Q = P;
      if (sucet(T, -1) > sucet(H, 1) + 50) { net.move(T, z.bogie - z.len / 2, null, (l) => P.unshift({ e: l.e, d: l.d })); Q = P.reverse().map((p) => ({ e: p.e, d: -p.d })); H = obrat(T); voz.reverse(); nl = [...nl].reverse().join(''); }
      net.move(H, this.h.dlzkaVoz('R742'), null, (l) => Q.push({ e: l.e, d: l.d })); const { q, kl, id, meno } = o; if (!this.postav(id, { voz: ['R742', ...voz], nl: nl && '9' + nl, P: Q.map((p) => [p.e, p.d]), e: H.e, s: H.s, d: H.d, x: q.x, y: q.y }, meno)) return; o = this.M.get(id); Object.assign(o, { q, kl, odv: { s: 0, v: 0 } });
    }
    const V = 8.3, d = o.odv, kam = t < 20 ? 0.5 * (V / 20) * t * t : V * (t - 10); let ds = kam - d.s; if (!(ds > 0)) return; const G = o.voz[0].G.position, c = this.h.loko || this.h.center, D = Math.hypot(G.x - c.x, G.z - c.z); // pred vlakom hráča počká
    if (d.D !== undefined && D < 60 && D <= d.D + 1e-4) { d.D = D; d.caka = 1; return; } d.D = D; if (d.caka) ds = Math.min(ds, V * 1.4 * dt); const g = o.move(ds); d.s += ds; d.kol = (d.kol || 0) + g / 0.5; o.pose(d.s, d.kol, V); if (g < ds * 0.5) d.s = 1e9;
  }
  /** pre obnovenie po F5: spoločné vozne pošle server, miestne sa uložia v prehliadači */
  uloz() { return { nech: this.nech, plny: this.plny, b: [...this.bral], m: this.vsetky.filter((o) => String(o.id)[0] === 'm').map((o) => o.j) }; }
  obnov(j) { this.zrus(); if (!j) return; for (const q of j.m || (j.voz ? [] : [])) this.postav('m' + ++this.n, q); this.nech = !!j.nech; this.plny = j.plny || 0; this.bral = new Set(j.b || []); }
}
