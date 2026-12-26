// Odpojenie a pripojenie súpravy počas jazdy: vozne ostanú stáť na koľaji, rušeň odíde a môže sa po ne vrátiť z oboch strán.
// Online sa odstavené vozne ukladajú na server (includes/vozne.php), vidia ich všetci hráči a ostanú na trati, kým ich niekto neodtiahne.
import { Vlak } from './vlak.js';
import { posunDielu } from './dvojica.js';

const DOSAH = 6; // najviac koľko metrov od vozňov sa dá spriahnuť
const NECINNY = 180; // sekúnd bez pohybu, po ktorých sa dá odtiahnuť vlak iného hráča
const obrat = (l) => ({ e: l.e, s: l.s, d: -l.d });
const BEZ = { len: 0, bogie: 0, wheel: 0.5 }; // odstavená súprava nemá rušeň, poloha H je predné spriahadlo prvého vozňa

export class Spriahlo {
  /** h = { S, net, scene, vlak, celo, locs, center, spec(), toast, snd, povol() → dôvod alebo '', hotovo(), online() → null alebo { vozne, api }, vidno() → vozne na zobrazenie (aj keď hráč len sleduje iného) alebo null, zemepis(o) → [x, y], esc, zname(typ), ver } */
  constructor(h) { this.h = h; this.M = new Map(); this.t = 0; this.tS = 0; this.n = 0; this.nech = false; this.vzate = new Map(); this.caka = false; }
  /** moje vozne ostali niekde na trati */
  get odpojene() { return this.nech; }
  get vsetky() { return [...this.M.values()]; }
  get popis() { return this.h.vlak.voz.length ? 'Odpojiť vozne' : 'Pripojiť vozne'; }
  novy(id, j, meno) { const o = new Vlak(this.h.scene, this.h.net); o.spolu = true; o.id = id; o.j = j; o.meno = meno || ''; o.gen = this.h.net.gen; o.loko = BEZ; return o; }
  zmaz(id) { const o = this.M.get(id); if (!o) return; this.M.delete(id); for (const v of o.voz) this.h.scene.remove(v.G, ...v.B); }
  /** nová jazda alebo opustenie vlaku: miestne vozne zmiznú, spoločné ostanú na trati */
  zrus() { this.nech = false; for (const o of this.vsetky) this.zmaz(o.id); this.tS = 0; }
  zapis(o) { const [x, y] = this.h.zemepis(o.voz[0].G.position); return { voz: o.voz.map((v) => v.t.m.id), P: o.P.slice(-60).map((p) => [p.e, p.d]), e: o.H.e, s: +o.H.s.toFixed(2), d: o.H.d, x, y }; }
  /** postaví vozne podľa záznamu; vráti false, keď tam ešte nie sú načítané koľaje */
  postav(id, j, meno) { const { net } = this.h; if (!j || !j.voz || !j.voz.length || !j.P.length || j.P.some((p) => !net.edges[p[0]]) || !net.edges[j.e] || j.voz.some((v) => !this.h.zname(v))) return false; this.zmaz(id); const o = this.novy(id, j, meno); o.set(j.voz, BEZ); o.zPolohy(j); this.M.set(id, o); o.pose(0, 0, 0); return true; }
  prepni() {
    const { S, toast, vlak } = this.h; if (Math.abs(S.v) > 0.05) return toast('Vozne sa dajú odpojiť a pripojiť, až keď vlak stojí.'); if (vlak.car) return toast('Najprv sa vráť do rušňa (K).'); if (this.caka) return; const n = this.h.povol(); if (n) return toast(n); if (vlak.voz.length) return this.odpoj(); return this.pripoj();
  }
  odpoj() {
    const { vlak, S, snd, toast } = this.h, k = vlak.loko, id = 'm' + ++this.n, H = vlak.at(k.bogie + k.len / 2 + posunDielu(k)), o = this.novy(id, null, ''), i = vlak.P.indexOf(H.p); Object.assign(o, { voz: vlak.voz, P: vlak.P.slice(0, i + 1).map((p) => ({ e: p.e, d: p.d })), H: obrat(obrat(H)), T: obrat(obrat(vlak.T)) }); o.prepocitaj(); this.M.set(id, o);
    vlak.voz = []; vlak.ids = null; vlak.prepocitaj(); vlak.T = vlak.at(vlak.L); while (vlak.P.length > 1 && vlak.P[0] !== vlak.T.p) vlak.P.shift(); for (const g of vlak.spr) if (g.parent) g.parent.remove(g);
    S.power = 0; S.brake = Math.max(4, S.brake); o.pose(0, 0, 0); o.j = this.zapis(o); this.nech = true; this.h.locs(); snd.hit(0.5, 90); snd.puff(0.3, 1.2); this.h.hotovo(); const on = this.h.online(); toast('Vozne sú odpojené a zabrzdené' + (on ? ', na trati ostanú pre všetkých hráčov' : '') + '. Späť ich pripojíš klávesom <b>G</b>, keď prídeš k nim.'); if (on) this.posli(o, on);
  }
  /** uloží odstavené vozne na server, aby ich videli aj ostatní */
  async posli(o, on) {
    for (let i = 0; i < 5; i++) { if (!this.M.has(o.id)) return; try { const r = await on.api({ akcia: 'voznenechaj', d: o.j, ver: this.h.ver }); if (!this.M.has(o.id)) { /* medzitým ich hráč zasa pripojil */ on.api({ akcia: 'voznevezmi', vozne: r.id }).catch(() => {}); return; } this.zmaz('v' + r.id); this.M.delete(o.id); o.id = 'v' + r.id; this.M.set(o.id, o); this.nove = { id: o.id, t: performance.now() }; return; } catch (e) { this.chyba = e.message; await new Promise((z) => setTimeout(z, 2500)); } }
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
    const { center } = this.h, o = []; for (const q of this.h.cudzie()) {
      const V = q.V; if (!V.H || !V.T || !V.P.length || Math.hypot(q.L.body.position.x - center.x, q.L.body.position.z - center.z) > 700) continue; const u = this.sRusnom(V, q.L, q.rus); u.c = q; o.push(u);
    } return o;
  }
  /** celý vlak V aj s rušňom L ako súprava bez rušňa; H = predné spriahadlo rušňa */
  sRusnom(V, L, rus) {
      const { net } = this.h, s = V.loko, dva = s.diely > 1 && L.par, zR = dva ? { len: s.len + posunDielu(s), bogie: posunDielu(s) / 2 + s.bogie } : { len: s.len, bogie: s.bogie };
      const u = Object.create(Vlak.prototype); let D = 0; const voz = [zR, ...V.voz.map((v) => v.z)].map((z) => { const w = { z, D: D + z.len / 2 }; D += z.len; return w; }), P = V.P.map((p) => ({ e: p.e, d: p.d })), H = { e: V.H.e, s: V.H.s, d: V.H.d }; net.move(H, s.len / 2 - s.bogie, null, (l) => P.push({ e: l.e, d: l.d })); Object.assign(u, { net, loko: BEZ, voz, P, H, L: D - voz[voz.length - 1].z.len / 2 + voz[voz.length - 1].z.bogie }); u.T = u.at(u.L); u.ids = ['R' + rus.toUpperCase(), ...V.voz.map((v) => v.t.m.id)]; return u;
  }
  najblizsie(C = []) { let n = null; for (const s of [-1, 1]) { const q = this.pred(s, 400, this.blizke(460).concat(C)); if (q && q.m > -8 && (!n || q.m < n.m)) n = q; } return n; }
  async pripoj() {
    const { S, toast } = this.h, n = this.najblizsie(this.cudzie()); if (!n) return toast('Na tvojej koľaji nie sú žiadne odstavené vozne ani stojaci vlak. Prestav výhybky a príď k nim.'); if (n.m > DOSAH) return toast(`Vozne sú ďaleko, ešte <b>${Math.round(n.m)} m</b>. Príď k nim bližšie než na ${DOSAH} metrov.`);
    if (n.o.c) return this.vezmiVlak(n.o); const id = String(n.o.id); if (id[0] === 'd') return toast('Vozne sa práve odpájajú, skús to o chvíľu.'); if (id[0] === 'v') { const on = this.h.online(); if (!on) return toast('Tieto vozne patria do jazdy online, pripojíš ich len tam.'); this.caka = true; try { await on.api({ akcia: 'voznevezmi', vozne: +id.slice(1) }); } catch (e) { this.caka = false; if (e.status === 409 || /vzal/.test(e.message)) this.zmaz(n.o.id); return toast(this.h.esc(e.message), 'bad'); } this.caka = false; this.vzate.set(id, performance.now()); if (!S.run) return; S.v = 0; }
    const q = this.najblizsie(); this.spoj(q && q.o === n.o ? q : n);
  }
  /** pripojí cudzí stojaci vlak aj s rušňom */
  async vezmiVlak(u) {
    const { S, toast, esc } = this.h, c = u.c; if (c.dovod) return toast(esc(c.dovod), 'bad'); if (u.ids.length > 15) return toast('Taký dlhý vlak neutiahneš.', 'bad'); if (c.typ === 'hrac' && c.nec < NECINNY) return toast(`Vlak vedie hráč <b>${esc(c.cislo)}</b>. Odtiahnuť sa dá, až keď aspoň 3 minúty stojí a nič nerobí.`, 'bad');
    const on = this.h.online(); this.caka = true; try { if (on) await on.api(c.typ === 'hrac' ? { akcia: 'voznehrac', hrac: c.id } : { akcia: 'voznegvd', gvd: c.id }); } catch (e) { this.caka = false; return toast(esc(e.message), 'bad'); } this.caka = false; if (!S.run) return; S.v = 0;
    const id = 'm' + ++this.n, j = { voz: u.ids, P: u.P.map((p) => [p.e, p.d]), e: u.H.e, s: u.H.s, d: u.H.d }; this.h.odtiahnuty(c); if (!this.postav(id, j)) return toast('Vlak sa nepodarilo pripojiť.', 'bad'); const n = this.najblizsie(); if (n && n.o.id === id) { this.spoj(n); toast(`Vlak <b>${esc(c.cislo)}</b> je pripojený aj s rušňom, môžeš ho odtiahnuť.`, 'ok'); }
  }
  spoj(n) {
    const { vlak, S, toast, snd } = this.h, o = n.o, V = o.voz, a = V[0], b = V[V.length - 1], N = o.at(a.D - a.z.bogie), Z = o.at(b.D + b.z.bogie), dl = b.D + b.z.bogie - a.D + a.z.bogie; let P = o.P.slice(o.P.indexOf(Z.p), o.P.indexOf(N.p) + 1).map((p) => ({ e: p.e, d: p.d })), H = { e: N.e, s: N.s, d: N.d }, T = { e: Z.e, s: Z.s, d: Z.d };
    if (n.k === 'z') { P = P.reverse().map((p) => ({ e: p.e, d: -p.d })); [H, T] = [obrat(T), obrat(H)]; V.reverse(); }
    this.M.delete(o.id); this.nech = false; vlak.loko = this.h.spec(); vlak.voz = V; vlak.ids = null; vlak.P = P; vlak.H = H; vlak.T = T; vlak.prepocitaj(); vlak.vpred(vlak.L - dl); vlak.detail(vlak.det); Object.assign(S, { flip: 1, rev: 1, power: 0, brake: Math.max(4, S.brake), wheel: 0, sit: S.sit < 0 ? S.sit : 0 });
    this.h.locs(); snd.hit(0.8, 80); snd.puff(0.25, 0.9); this.h.hotovo(); toast('Vozne sú pripojené. Skús brzdu a môžeš ísť, vpred je smer od vozňov.');
  }
  /** iný hráč (alebo sledovaný vlak V) práve odpojil vozne: ostanú stáť na mieste, kým ich neohlási server */
  zanechane(V, uid) {
    if (!V.voz.length || !V.H || !V.P.length || !this.h.vidno()) return; const k = V.loko, H = V.at(k.bogie + k.len / 2 + posunDielu(k)), i = V.P.indexOf(H.p), id = 'd' + uid; if (i < 0) return;
    if (this.postav(id, { voz: V.voz.map((v) => v.t.m.id), P: V.P.slice(0, i + 1).map((p) => [p.e, p.d]), e: H.e, s: H.s, d: H.d })) { const o = this.M.get(id); o.do = performance.now() + 15000; o.uz = new Set((this.h.vidno() || []).map((q) => q.id)); }
  }
  /** spoločné vozne podľa servera: pridá nové, odoberie odtiahnuté */
  zosulad(L) {
    const t = performance.now(), mam = new Set(); for (const q of L) {
      const id = 'v' + q.id; if (t - (this.vzate.get(id) || -1e9) < 30000 || (q.ver || '') !== (this.h.ver || '')) continue; mam.add(id); const o = this.M.get(id), d = this.h.vzdial(q); if (d > 3600) { if (o && d > 4200) this.zmaz(id); continue; } if (!o || o.gen !== this.h.net.gen) this.postav(id, q, q.meno); const z = this.M.get('d' + q.uid); if (z && !z.uz.has(q.id) && this.M.has(id)) this.zmaz('d' + q.uid);
    } for (const o of this.vsetky) if (o.do && t > o.do) this.zmaz(o.id); for (const o of this.vsetky) if (String(o.id)[0] === 'v' && !mam.has(o.id) && !(this.nove && this.nove.id === o.id && t - this.nove.t < 15000)) this.zmaz(o.id);
  }
  /** odstavené vozne v scéne; dt = sekundy */
  krok(dt, cam) {
    this.t += dt; this.tS -= dt; if (this.tS <= 0) { this.tS = 1; const L = this.h.vidno(); if (L) this.zosulad(L); else for (const o of this.vsetky) if (String(o.id)[0] !== 'm') this.zmaz(o.id); } if (!this.M.size) return;
    const p = this.t > 1; if (p) this.t = 0; for (const o of this.vsetky) { if (o.gen !== this.h.net.gen) { const { id, j, meno } = o; this.zmaz(id); if (!this.postav(id, j, meno)) continue; } this.M.get(o.id).blizko(cam); if (p) this.M.get(o.id).pose(0, 0, 0); }
  }
  /** pre obnovenie po F5: spoločné vozne pošle server, miestne sa uložia v prehliadači */
  uloz() { return { nech: this.nech, m: this.vsetky.filter((o) => String(o.id)[0] === 'm').map((o) => o.j) }; }
  obnov(j) { this.zrus(); if (!j) return; for (const q of j.m || (j.voz ? [] : [])) this.postav('m' + ++this.n, q); this.nech = !!j.nech; }
}
