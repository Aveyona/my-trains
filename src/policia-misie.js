// Priebeh policajných misií Biela dodávka, Srdce na ceste, Falošný revízor a Kto pustil vozne a práca policajta v misii Korunný vlak pre dvoch.
// Miesta, texty, otázky aj odmeny posiela server (includes/policia-misie.php), ten overuje polohu, čas a odpoveď.
import * as THREE from 'three';
import { suma } from './misie.js';
import { Clen } from './clen.js';
import { VOZ } from './policia.js';
import { autoUloz } from './pokracovanie.js';

const pauza = (ms) => new Promise((r) => setTimeout(r, ms)), NASKOK = 420, UTEK = 45; // m a m/s: dodávka na úteku
const CIV = [{ hore: 0x2f5d8a, dole: 0x33343a, ciapka: 0, uniforma: 0 }, { hore: 0x8a3b2f, dole: 0x2a2c30, ciapka: 0, uniforma: 0 }];

export class PoliciaMisie {
  /** h = rozhranie z Policia a k tomu { scene, ces, world, cars, graf(), ai, spol() } */
  constructor(h) { this.h = h; this.r = null; this.i = 0; this.t = 0; this.nar = 0; h.sofer.naviac = (L) => { if (this.van && this.van.y !== undefined) L.push(this.van); }; }
  get bezi() { return !!this.r; }
  get k() { return this.r && this.r.kroky[this.i]; }
  st(n) { return this.h.net.stations.findIndex((s) => s.name === n); }

  // ---------------------------------------------------------------- začiatok a koniec
  async start(id) {
    const { h } = this; if (this.ide) return; if (this.r) return h.toast('Najprv dokonči alebo zruš rozohratú misiu.', 'bad'); this.ide = 1;
    try {
      const r = await h.api({ akcia: 'mstart', id }), s = this.st(r.st); Object.assign(this, { i: 0, nar: 0, od: performance.now(), voz: null, krok0: performance.now() });
      try { if (r.zac === 'vlak') await this.doVlaku(r); else await h.cestStart(s, 0); if (r.zac === 'auto') await this.auto(r, s); } catch (e) { h.api({ akcia: 'mzrus' }).catch(() => {}); throw e; }
      this.r = r; h.snd.radio(0.7); h.toast(`<b>${h.esc(r.n)}.</b> ${h.esc(r.kroky[0].t)}`, '', 8000); this.zacniKrok();
    } catch (e) { h.toast(h.esc(e.message || 'Misia sa nezačala.'), 'bad'); } finally { this.ide = 0; }
  }
  // ---- pokračovanie po obnovení stránky (src/pokracovanie.js); krok, čas a nárazy pozná aj server
  get nazovMisie() { const u = this.h.pokr(); return (u && u.d.n) || 'policajta'; }
  ulozStav() { const { r, J } = this; if (!r) return this.ide ? undefined : null; return { z: r.od, d: { n: r.n, i: this.i, nar: Math.max(this.nar, J ? J.narazy : 0), auto: J ? autoUloz(this.h.net, J.T) : 0, voz: this.voz, dv: this.van ? Math.round(this.dv) : 0, ch: this.chyteny ? 1 : 0 } }; }
  async pokracuj(d, o) {
    const { h } = this, r = o.r, s = this.st(r.st); this.ide = 1; try {
      Object.assign(this, { i: o.i, nar: d.nar, voz: d.voz, krok0: performance.now() }); if (r.zac === 'vlak') await this.doVlaku(r); else { await h.cestStart(s, 0); if (d.auto) { await this.auto(r, d.auto, o.i); this.J.narazy = d.nar; } } this.od = performance.now() - o.ubeh; this.r = r;
      if (d.dv && d.i === o.i) { this.naskok = d.dv; this.chytPo = d.ch; } this.zacniKrok();
    } finally { this.ide = 0; }
  }
  zrus(t = 'Misia je zrušená. Začať ju môžeš znova.') { if (!this.r) return; this.uprac(); this.h.api({ akcia: 'mzrus' }).catch(() => {}); this.h.toast(t); }
  uprac() { this.r = null; this.J = null; this.van = null; this.O = null; this.bod = null; this.zmizni(); this.h.volby.ukaz('polm', null); }
  zmizni() { if (this.fig) { this.h.scene.remove(this.fig.g); this.fig = null; } if (this.kruh) this.kruh.visible = false; }
  /** nasadne do policajného auta pri stanici s; cieľ dá prvý krok, ktorý ho má */
  async auto(r, s, i = 0) {
    const { h } = this, k = r.kroky.slice(0, i + 1).reverse().find((q) => q.p) || r.kroky.find((q) => q.p); this.J = await h.sofer.misia({ od: s, voz: { ...VOZ }, ciel: [...k.p, k.n], okruh: 60, text: () => this.text(), prichod: () => this.prisiel(), koniec: (d) => this.vystupil(d) });
  }
  /** hráč vystúpil z policajného auta alebo mal zrážku */
  vystupil(d) { this.J = null; const k = this.k; if (!this.r || (k && !k.p)) return; if (d === 'zrazka') return this.zrus('Policajné auto je po zrážke na odťah. Misiu môžeš začať znova.'); this.van = null; this.zrus('Vystúpil si z policajného auta, misia sa skončila. Začať ju môžeš znova.'); }
  /** Falošný revízor: vlak medzi Bratislavou a Žilinou, ktorý práve ide, inak najbližší odchod */
  async doVlaku(r) {
    const { h } = this, G = h.graf(), C = r.cez.map((n) => this.st(n)), t = Date.now(); if (!G) throw new Error('Cestovný poriadok sa nepodarilo načítať, skús to o chvíľu.'); let ide = null, caka = null;
    for (const T of G.dnes(t)) { const S = G.casySkut(T), A = C.map((c) => S.findIndex((q) => q.st === c)); if (A.some((q) => q < 0)) continue; const od = S[Math.min(...A)], po = S[Math.max(...A)], p = G.poloha(T, t); if (po.pr > 8e15) continue; if (p && !p.havaria && od.od < t && po.pr - t > 15e5 && (!ide || po.pr > ide.do)) ide = { T, do: po.pr }; if (od.od > t + 120000 && od.od < t + 2 * 36e5 && (!caka || od.od < caka.od)) caka = { T, od: od.od, st: od.st }; }
    if (ide) { await h.nastupZ('v' + ide.T.id, 'cestujuci'); if (h.peso().vo) return; } if (caka) return h.cestStart(caka.st, caka.T.id); throw new Error('Medzi Bratislavou a Žilinou teraz dve hodiny nič nejde. Skús misiu ráno.');
  }

  // ---------------------------------------------------------------- kroky
  text() { const k = this.k; if (!k) return ''; const z = this.r.min ? this.r.min * 60 - (performance.now() - this.od) / 1000 : 0, n = this.J ? this.J.narazy : 0; return `${this.chyteny && this.van ? 'Dodávka zastavila. Zastav tesne za ňou.' : k.t}${k.typ === 'stihaj' && this.van ? ` Dodávka je ${this.dv < 950 ? Math.round(this.dv / 10) * 10 + ' m' : (this.dv / 1000).toFixed(1).replace('.', ',') + ' km'} pred tebou.` : ''}${this.r.min ? (z > 0 ? ` Ostáva ${Math.ceil(z / 60)} min.` : ' Meškáš, odmena bude nižšia.') : ''}${n ? ` Nárazy: ${n}.` : ''}`; }
  zacniKrok() {
    const k = this.k, { h } = this; this.krok0 = performance.now(); this.zlave = new Set(); this.hl = ''; this.van = null; this.cakaT = 0; this.bod = null; this.zmizni(); if (!k) return;
    if (k.typ === 'zaver') return this.otazka(); if (k.typ === 'straz') { this.vl = 0; if (this.J) this.J.novyCiel(null); return; } if (k.typ === 'stihaj') { this.utek = 1; if (this.J) this.J.novyCiel([...k.p, k.n]).then((L) => this.pustiDodavku(L)); return; }
    if (k.typ === 'auto') { if (this.J) this.J.novyCiel([...k.p, k.n]); else this.auto(this.r, this.st(this.r.st), this.i).catch((e) => this.zrus(h.esc(e.message))); }
  }
  /** auto zastavilo v cieli */
  prisiel() { const k = this.k; if (!k || k.typ !== 'auto') return; if (k.q) { this.h.snd.radio(0.6); this.otazka(); } else this.posli(); }
  otazka() { const { esc } = this.h, k = this.k; this.O = { nadpis: esc(k.n.replace(/^./, (z) => z.toUpperCase())), text: esc(this.hl ? `${this.hl} ${k.q[0]}` : k.q[0]), volby: k.q[1].map((t, o) => ({ t: esc(t), f: () => this.posli(o), o })).filter((q) => !this.zlave.has(q.o)) }; this.h.volby.ukaz('polm', this.O); }
  /** ohlási krok; server overí miesto, čas a odpoveď */
  async posli(o = -1) {
    if (this.ide || !this.r) return; this.ide = 1; const { h } = this, r = this.r, on = h.online(); if (this.J) this.nar = Math.max(this.nar, this.J.narazy); let ch = null, q = null;
    try {
      for (let i = 0; i < 3 && !q; i++) { if (i) await pauza(2500); try { for (let k = 0; k < 50 && on.bezi; k++) await pauza(100); await on.sync(); q = await h.api({ akcia: 'mkrok', o, narazy: this.nar }); } catch (e) { ch = e; if (this.r !== r) return; } } if (!q) throw ch; if (this.r !== r) return;
      if (!q.dobre) { h.snd.beep(300, 0.2); this.zlave.add(o); this.hl = q.t; return this.otazka(); } this.O = null; h.volby.ukaz('polm', null); if (q.koniec) return this.hotovo(q); h.snd.beep(990, 0.2); if (this.k.typ === 'vlak') this.voz = this.vozen(); this.i++; h.toast(h.esc(this.k.t), '', 7000); this.zacniKrok();
    } catch (e) { h.toast(h.esc((e && e.message) || 'Skús to znova.'), 'bad'); if (this.r === r) { this.znova = performance.now() + 4000; if (this.O) h.volby.ukaz('polm', this.O); else if (this.k.typ === 'auto') { this.O = { nadpis: 'Si na mieste', text: 'Príchod sa nepodarilo ohlásiť.', volby: [{ t: 'Skúsiť znova', main: 1, f: () => { this.O = null; this.posli(); } }] }; h.volby.ukaz('polm', this.O); } } } finally { this.ide = 0; }
  }
  hotovo(q) {
    const { h } = this, L = [], J = this.J; if (q.zle) L.push(`omyly: ${q.zle}`); if (q.narazy) L.push(`nárazy: ${q.narazy}`); if (q.mes) L.push('meškanie'); if (q.profil) h.profil(q.profil); this.uprac(); if (J) { J.T.v = 0; h.peso().von(); } h.snd.beep(990, 0.3); if (q.misia) h.pol().D.misia = q.misia;
    this.O = { nadpis: 'Misia je splnená', pod: `${suma(q.eur)} a ${q.xp} XP`, text: h.esc(q.z) + (L.length ? ` Dostal si ${q.k} % odmeny (${L.join(', ')}).` : ''), volby: [{ t: 'Hotovo', main: 1, f: () => { this.O = null; h.volby.ukaz('polm', null); } }] }; h.volby.ukaz('polm', this.O);
  }

  // ---------------------------------------------------------------- naháňačka
  pustiDodavku(L) { const J = this.J; if (!J || !J.G || !L || !this.k || this.k.typ !== 'stihaj') { if (this.k && this.k.typ === 'stihaj') this.utek = 2; return; } this.utek = 0; const n0 = Math.min(L, this.naskok ?? NASKOK), b = J.bod(J.G.P, n0); this.naskok = undefined; if (this.chytPo) { this.chyteny = 1; this.chytPo = 0; } this.van = { k: 2, c: 0xf4f4f0, P: J.G.P, L, s: n0, v: 12, x: b.x, z: b.z, a: Math.atan2(-b.tx, -b.tz), p: 0, r: 0, ro: 0, y: undefined }; this.zac = J.xz(this.r.kroky[this.i - 1].p); /* server chce aspoň 2,5 km od priecestia */ this.dv = n0; this.pri = 0; this.h.snd.radio(0.7); }
  dodavka(dt) {
    const v = this.van, J = this.J, T = J.T, { sofer } = this.h; this.dv = Math.hypot(v.x - T.x, v.z - T.z); const b1 = J.bod(v.P, Math.min(v.L, v.s + 60)), b0 = J.bod(v.P, v.s), zak = Math.abs(Math.atan2(Math.sin(Math.atan2(b1.tx, b1.tz) - Math.atan2(b0.tx, b0.tz)), Math.cos(Math.atan2(b1.tx, b1.tz) - Math.atan2(b0.tx, b0.tz)))), chce = this.chyteny || v.s >= v.L - 5 ? 0 : (this.dv > 1500 ? 16 : UTEK) * (zak > 0.8 ? 0.28 : zak > 0.3 ? 0.55 : 1); /* keď je hráč ďaleko, dodávka uviazne v premávke */
    v.v += Math.max(-9 * dt, Math.min(4 * dt, chce - v.v)); v.s = Math.min(v.L, v.s + v.v * dt); const b = J.bod(v.P, v.s), X = b.x - b.tz * 2, Z = b.z + b.tx * 2, j = 1 - Math.exp(-dt * 6); v.x += b.tx * v.v * dt; v.z += b.tz * v.v * dt; v.x += (X - v.x) * j; v.z += (Z - v.z) * j; const a = Math.atan2(-b.tx, -b.tz); v.a += Math.atan2(Math.sin(a - v.a), Math.cos(a - v.a)) * Math.min(1, dt * 5); v.ro += v.v * dt; v.brz = chce < v.v - 1;
    const y = sofer.zem(v.x, v.z, (v.y ?? 1e9) + 2, -Math.sin(v.a), -Math.cos(v.a)); if (y === null) v.y = undefined; else { v.y = v.y === undefined ? y : v.y + (y - v.y) * Math.min(1, dt * 12); const yy = v.y; sofer.sklon(v); v.y = yy; }
    if (this.chyteny) { if (v.v < 0.3 && Math.abs(T.v) < 0.6 && this.dv < 60 && !this.O && !this.ide) this.otazka(); return; } if (this.dv < 22 && (Math.hypot(T.x - this.zac[0], T.z - this.zac[1]) > 2800 || v.s >= v.L - 10)) { if ((this.pri += dt) > 2.5) { this.chyteny = 1; this.h.toast('Dodávka zastavuje. Zastav za ňou.', 'ok'); } } else this.pri = 0;
  }

  // ---------------------------------------------------------------- pešo a vo vlaku
  vozen() { const s = this.h.peso().vo ? this.h.kamarat().stav() : null; return s && s.k[0] === 'g' && s.m ? s.k + '/' + s.m[0] : ''; }
  /** miesto na nástupišti: u = 0 začiatok, 1 koniec */
  miesto(u) {
    const p = this.h.peso(); let P = null, D = 1e9; for (const q of this.h.world.platforms) { if (q.rows.length < 3) continue; for (const r of q.rows) { const d = Math.hypot(r[0] - p.x, r[1] - p.z); if (d < D) { D = d; P = q; } } } if (!P || D > 60) return null; let s = 0; const S = P.rows.map((r, i) => (s += i ? Math.hypot(r[0] - P.rows[i - 1][0], r[1] - P.rows[i - 1][1]) : 0)), c = s * u, i = Math.max(1, S.findIndex((q) => q >= c)), k = (c - S[i - 1]) / (S[i] - S[i - 1] || 1), A = P.rows[i - 1], B = P.rows[i]; return { x: A[0] + (B[0] - A[0]) * k, z: A[1] + (B[1] - A[1]) * k };
  }
  pesi(k) {
    const { h } = this, p = h.peso(); if (!p.on || p.vo || p.auto) return; if (!this.bod) { this.bod = this.miesto(k.u); if (!this.bod) return h.volby.ukaz('polm', null); this.postav(this.bod); }
    const d = Math.hypot(p.x - this.bod.x, p.z - this.bod.z), E = { t: 'Zrušiť misiu', f: () => this.zrus() }; if (this.O || this.ide) return; if (d < 5 && performance.now() > (this.znova || 0)) return this.otazka();
    if (this.kruh) this.kruh.visible = d < 15; /* kruh pomôže až zblízka, svedka si hráč nájde sám */ const u = Math.atan2(-(this.bod.x - p.x), -(this.bod.z - p.z)) - h.look.yaw, s = Math.atan2(Math.sin(u), Math.cos(u)), kam = Math.abs(s) < 0.5 ? 'rovno pred tebou' : Math.abs(s) > 2.5 ? 'za tebou' : s > 0 ? 'vľavo' : 'vpravo'; h.volby.ukaz('polm', { nadpis: h.esc(this.r.n), pod: `${this.i + 1} z ${this.r.kroky.length}`, text: `<b>Teraz:</b> ${h.esc(this.text())} Je to ${d < 15 ? 'hneď' : d < 60 ? 'kúsok' : 'ďalej'} ${kam}.`, volby: [E] });
  }
  /** svedok a svetelný kruh na mieste, kam má hráč prísť */
  postav(b) {
    const { h } = this, y = h.ces.zem(b.x, b.z, h.peso().y); if (!this.kruh) { this.kruh = new THREE.Mesh(new THREE.RingGeometry(1.1, 1.4, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x4db2ff, transparent: true, opacity: 0.85, depthWrite: false })); h.scene.add(this.kruh); } this.kruh.position.set(b.x, y + 0.06, b.z); this.kruh.visible = true;
    this.mat ||= new THREE.MeshLambertMaterial({ vertexColors: true }); const c = (this.fig = new Clen({ scene: h.scene, ces: h.ces }, this.mat, CIV[this.i % 2])); c.na(b.x, b.z, y); const p = h.peso(); c.a = Math.atan2(-(p.x - b.x), -(p.z - b.z)); c.cakaj(1e9, 'volny');
  }
  voVlaku(k) {
    const { h } = this, e = h.esc, p = h.peso(); if (this.O || this.ide) return; if (!p.vo) return h.volby.ukaz('polm', null); /* kým nenastúpi, vedie ho panel cestujúceho */ const v = this.vozen(), dalsi = v && v !== this.voz;
    h.volby.ukaz('polm', { nadpis: e(this.r.n), pod: `${this.i + 1} z ${this.r.kroky.length}`, text: `<b>Teraz:</b> ${e(dalsi ? k.typ === 'vlak' && this.i === this.r.kroky.length - 1 ? 'Tu to môžeš uzavrieť.' : `V tomto vozni sedí ${k.n}.` : k.t)}`, volby: [...(dalsi ? [{ t: this.i === this.r.kroky.length - 1 ? 'Označiť falošného revízora' : 'Porozprávať sa', main: 1, f: () => this.otazka() }] : []), { t: 'Zrušiť misiu', f: () => this.zrus() }] });
  }

  // ---------------------------------------------------------------- stráž priecestia
  straz() {
    const k = this.k, { h } = this, J = this.J; if (!J || this.ide || performance.now() < (this.znova || 0)) return; const [x, z] = J.xz(k.p), g = h.cars.groups.filter((q) => q.m.length).sort((a, b) => Math.hypot(a.x - x, a.z - z) - Math.hypot(b.x - x, b.z - z))[0], tu = g && Math.hypot(g.x - x, g.z - z) < 90, s = (performance.now() - this.krok0) / 1000;
    if (tu && g.closed) this.vl = 1; else if (this.vl === 1) this.vl = 2; if ((this.vl === 2 && s > 46) || s > 240) this.posli();
  }

  // ---------------------------------------------------------------- Korunný vlak: policajt ide pred vlakom
  /** ďalšie priecestie, ktoré ešte nie je zabezpečené, alebo −1 */
  dalsie() { const d = this.h.spol().d; return d ? [0, 1, 2].findIndex((i) => i >= (this.di || 0) && !((d.kar || 0) >> i & 1)) : -1; }
  async dvaja() {
    const { h } = this, d = h.spol().d; if (this.ide || !d || d.vediem) return; this.ide = 1; this.di = 0;
    try { const D = h.pol().D && h.pol().D.misia ? h.pol().D : await h.pol().nacitaj(); this.PR = D.misia.priec; const i = Math.max(0, this.dalsie()), s = this.st('Sereď'); this.di = i; await h.cestStart(s, 0); const c = this.PR[i]; this.D2 = await h.sofer.misia({ od: s, voz: { ...VOZ, maj: 1, hu: 1 }, ciel: c, okruh: 60, text: () => this.text2(), prichod: () => this.zaisti(), koniec: () => { this.D2 = null; } }); h.toast('Choď pred vlakom a zastav pri každom priecestí skôr, než k nemu dôjde.'); }
    catch (e) { h.toast(h.esc(e.message), 'bad'); } finally { this.ide = 0; }
  }
  text2() { const d = this.h.spol().d, n = d ? [0, 1, 2].filter((i) => (d.kar || 0) >> i & 1).length : 0; return this.di > 2 ? `Zabezpečené priecestia: ${n} z 3. Vlak má voľnú cestu do Piešťan.` : `Zastav pri priecestí skôr, než k nemu dôjde korunný vlak. Zabezpečené: ${n} z 3.`; }
  async zaisti() {
    const { h } = this, i = this.di, J = this.D2, on = h.online(); if (!J || i > 2) return; let ch = null, ok = 0; for (let n = 0; n < 3 && !ok; n++) { if (n) await pauza(3000); try { for (let k = 0; k < 50 && on.bezi; k++) await pauza(100); await on.sync(); const r = await h.api({ akcia: 'mzaisti', i }); if (r.spol) h.spol().stav(r.spol); ok = 1; } catch (e) { ch = e; } } if (this.D2 !== J) return;
    if (!ok) { h.toast(h.esc(ch.message), 'bad'); if (!/prešiel/.test(ch.message)) { setTimeout(() => { if (this.D2 === J && this.di === i) this.zaisti(); }, 8000); return; } } else { h.snd.beep(990, 0.25); h.toast(`Priecestie je zabezpečené, autá stoja. ${i < 2 ? 'Ponáhľaj sa k ďalšiemu.' : 'Vlak má voľnú cestu.'}`, 'ok'); }
    this.di = i + 1; if (this.di < 3) { if (!await J.novyCiel(this.PR[this.di])) h.toast('Cesta sa nenašla, choď podľa mapy.', 'bad'); } else J.novyCiel(null);
  }

  // ---------------------------------------------------------------- každý snímok
  krok(dt) {
    if (this.fig) this.fig.krok(dt, performance.now() / 1000); if (this.van && this.J) this.dodavka(dt); else if (this.chyteny) this.chyteny = 0; if ((this.t += dt) < 0.4) return; this.t = 0; const { S, volby } = this.h; if (!S.run) { if (this.r) this.zrus('Jazda sa skončila, policajná misia tiež. Začať ju môžeš znova.'); if (this.O) { this.O = null; volby.ukaz('polm', null); } return; }
    const k = this.k; if (!k) return; if (k.typ === 'pesi') this.pesi(k); else if (k.typ === 'vlak') this.voVlaku(k); else if (k.typ === 'straz') this.straz(); else if (k.typ === 'stihaj' && this.utek === 2 && this.J) { this.utek = 1; this.J.novyCiel([...k.p, k.n]).then((L) => this.pustiDodavku(L)); }
  }
}
