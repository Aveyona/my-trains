// Cesta dvoch hráčov spolu v jednom vozni: pozvanie kamaráta do vlaku, miesto vedľa neho a rozhovor. Kto sa kde vezie, nesie pravidelné spojenie (online.vezu, includes/vezie.php),
// postavy kreslí src/spoluhraci.js. Hráč, ktorý nastúpil z mapy (S.vezie), vlak nevedie, preto svoje miesto posiela zvlášť.
const VONKU = 60, HLAS = 25; // na koľko metrov sa na stanici vidia a kedy sa ponúkne rozhovor
const PRE = ['Ahoj!', 'Áno.', 'Nie.', 'Pozri von oknom!', 'Vystúpme na ďalšej.'];
/** vlak v označení servera (g345) → označenie pre nástup z mapy (v345) */
const naMapu = (k) => (k[0] === 'g' ? 'v' : k[0]) + k.slice(1);
import { SPR_PRACE } from './jeden-sprievodca.js';

export class Kamarat {
  /** h = { S, app, vlak, look, cab(), act, online(), spoluhr, vagon, volby, miesto, upo() = Upozornenia, nastup(k, rola), pripravene(), toast, esc, snd, touch, odomkni() } */
  constructor(h) {
    this.h = h; this.t = 0; this.otv = ''; this.log = []; this.caka = null; this.chce = 0; const E = (this.el = document.createElement('form')); E.className = 'mt-rec'; /* nie mt-ud: tie okná si telefón ukladá a skrýva sám */ E.hidden = true; E.innerHTML = '<label>Čo povieš? <input type="text" maxlength="120" autocomplete="off" enterkeyhint="send"></label><div><button class="main">Povedať</button><button type="button">Zavrieť</button></div>'; h.app.append(E);
    this.inp = E.querySelector('input'); E.addEventListener('keydown', (e) => { e.stopPropagation(); if (e.key === 'Escape') this.pis(0); }); E.addEventListener('keyup', (e) => e.stopPropagation()); E.addEventListener('submit', (e) => { e.preventDefault(); const t = this.inp.value.trim(); if (t) this.povedz(t).then((ok) => { if (ok) this.inp.value = ''; }); }); E.querySelector('[type=button]').onclick = () => this.pis(0);
  }
  /** čo sa posiela serveru: vlak, práca a miesto vo vozni; null = hráč sa nevezie alebo nechce, aby ho bolo vidno */
  stav() { const { S, spoluhr } = this.h, on = this.h.online(); if (S.run && S.cest) { const taj = on.ukaz || this.chce ? {} : { taj: 1 }; /* kto sa nechce ukazovať, toho ostatní nevidia, server však musí vedieť, že prišiel pešo do stanice (herňa) */ const p = spoluhr.poloha(), m = p && p.length > 4 && /^[gh]/.test(p[4]) ? p.slice(4) : null; return !p ? null : m ? { k: m[0], rola: 'cestujuci', cest: 1, m: [...m.slice(1, 6), p[2]], ...taj } : p[3] ? null : { k: 'n', rola: 'cestujuci', p: p.slice(0, 3), ...taj }; } const d = on.h.spol && on.h.spol.d; if (S.run && d && !d.vediem && S.sleduj === d.s && !(S.vezie && (on.ukaz || this.chce))) return { k: 'h' + d.s, rola: d.rola, m: null, ...(on.ukaz ? {} : { taj: 1 }), ...(S.hr ? { hr: S.hr } : {}) }; /* pomocník v spoločnej misii je v zozname hráčov, len ak sa chce ukazovať, server však musí vedieť, že je vo vlaku, inak by mu vodič neotvoril úlohy */ if (S.run && S.vezie && SPR_PRACE.has(S.vezie.rola) && S.sleduj && S.sleduj !== 'zaznam' && !(on.ukaz || this.chce)) return { k: spoluhr.moj(), rola: S.vezie.rola, m: null, taj: 1 }; /* neukazuje sa, ale sprievodca hry musí z vlaku zmiznúť */ if (!S.run || !S.vezie || !S.sleduj || S.sleduj === 'zaznam' || !(on.ukaz || this.chce)) return null; const m = spoluhr.miesto(); return { k: spoluhr.moj(), rola: S.vezie.rola, m: m && !(S.hr && S.hr[0] === 2) ? m.slice(1, 7) : null, ...(S.hr && d && !d.vediem ? { hr: S.hr } : {}) }; }
  /** iní hráči v mojom vlaku: { id, meno, pes, tu = v tom istom diele } */
  spolu() {
    const { S, spoluhr } = this.h, on = this.h.online(); if (!on || !S.run) return []; const m = spoluhr.miesto(), p = spoluhr.h.peso(); if (!m && p.on && !p.vo) { const N = spoluhr.h.net; return [...on.vezu, ...on.hraci].filter((q) => q.id !== on.cfg.id && q.d.pes && !q.d.pes[3] && on.vek(q) < 25).map((q) => ({ id: q.id, meno: q.meno, pes: q.d.pes, von: 1, d: Math.hypot(N.X(q.d.pes[0] * 1e7) - p.x, N.Z(q.d.pes[1] * 1e7) - p.z) })).filter((q) => q.d < VONKU).map((q) => ({ ...q, tu: q.d < HLAS })).sort((a, b) => a.d - b.d); } const k = m ? m[0] : S.vezie ? spoluhr.moj() : ''; if (!k) return [];
    return [...on.vezu, ...on.hraci.filter((q) => q.id !== on.cfg.id && q.d.pes && q.d.pes[4] === k)].filter((q) => (q.k || k) === k && on.vek(q) < 25 && q.d.pes).map((q) => ({ id: q.id, meno: q.meno, cest: q.cest, pes: q.d.pes, tu: !!m && m[1] === q.d.pes[5], d: m && m[1] === q.d.pes[5] ? Math.hypot(m[2] - q.d.pes[6], m[3] - q.d.pes[7]) : 99 })).sort((a, b) => a.d - b.d);
  }
  /** číslo vozňa podľa dielu vlaku; 0 a menej = diel motorovej jednotky */
  vozen(i) { const t = this.h.spoluhr.najdi(this.h.spoluhr.moj()); return t ? i - (t.D.length - t.V.voz.length) + 1 : 1; }
  kdeJe(q) { const n = this.vozen(q.pes[5]); return n > 0 ? `vo vozni ${n}` : 'v prednej časti vlaku'; }

  // ---------------------------------------------------------------- miesto vedľa kamaráta
  /** presunie hráča ku kamarátovi a posadí ho vedľa neho */
  k(id) { this.caka = { id, t: 0 }; this.otv = ''; this.t = 1; }
  /** hráč, ktorý chodí pešo po cudzom vlaku (src/peso.js): sadne si k tomu, kto sedí v tom istom vozni */
  vedla(q) { const w = this.h.spoluhr.h.peso().vo, W = w && w.car && w.V.voz[w.car - 1]; if (!W || !W.seats) return; const obs = this.h.vagon.W === W ? this.h.vagon.sediaci().map((k) => this.h.vagon.lu.sedia[k]) : [], s = W.seats.filter((o) => !o.plne && !this.obsadil(o, q.pes[5]) && !obs.some((x) => Math.hypot(x.x - o.x, x.z - o.z) < 0.35)).map((o) => ({ o, d: Math.hypot(o.x - q.pes[6], o.z - q.pes[7]) })).sort((a, b) => a.d - b.d)[0]; if (!s || s.d > 4) return this.h.toast('Pri hráčovi teraz nie je voľné miesto.'); w.lezi = null; w.ws = s.o; w.x = s.o.x; w.z = s.o.z; this.h.look.yaw = s.o.ry ?? 0; this.h.look.pitch = 0; this.h.toast(`Sedíš ${s.d < 1.3 ? 'vedľa hráča' : 'neďaleko hráča'} <b>${this.h.esc(q.meno)}</b>.`, 'ok'); this.t = 1; }
  presun(dt) {
    const C = this.caka, { S, vlak, look, vagon, app, toast, esc } = this.h; C.t += dt; if (!S.run) { this.caka = null; return; } const q = this.spolu().find((x) => x.id === C.id); if (!q) { if (C.t > 12) { this.caka = null; toast('Kamaráta vo vlaku nevidím. Prejdi sa po vozňoch, možno práve presadá.'); } return; }
    const n = this.vozen(q.pes[5]), [, , , , , , fx, fz, fy, sed] = q.pes, y = sed === 1 ? fy - 1.2 : fy, na = (s) => { S.ws = { ...s }; S.lezi = null; S.wx = s.x; S.wz = s.z; look.yaw = s.ry ?? 0; look.pitch = 0; this.caka = null; toast(`Sedíš ${Math.hypot(s.x - fx, s.z - fz) < 1.3 ? 'vedľa hráča' : 'neďaleko hráča'} <b>${esc(q.meno)}</b>.`, 'ok'); this.t = 1; };
    if (n < 1) { const c = this.h.cab(); if (S.sit >= 0 && c.salon) this.h.act.vlak(); if (!q.tu && C.t < 3) return; if (q.tu && c.volne) for (const [a, b] of [[0, 0], [0, 0.8], [0, -0.8], [0.9, 0], [-0.9, 0]]) { const s = c.volne(fx + a, fz + b); if (s && !this.obsadil(s, q.pes[5])) return na(s); } this.caka = null; return toast(q.tu ? `Pri hráčovi <b>${esc(q.meno)}</b> nie je voľné miesto, postav sa k nemu.` : `<b>${esc(q.meno)}</b> je v inej časti vlaku, prejdi za ním dverami.`); }
    const W = vlak.voz[n - 1]; if (!W || !W.seats) { this.caka = null; return; } if (vlak.car !== n || S.view !== 0) { S.view = 0; app.dataset.view = 0; S.ws = null; S.lezi = null; S.sit = -1; app.classList.add('mt-walk'); if (vlak.car !== n) vlak.vstup(n); vlak.vys = W.t.m.podlaha ? y : null; S.wx = 0; S.wz = fz; look.yaw = 0; }
    if (sed !== 1 && C.t > 1) { this.caka = null; const o = [0.7, -0.7, 1.1, -1.1].find((d) => vlak.can(fx, fz + d)); if (o) { S.ws = null; S.wx = fx; S.wz = fz + o; look.yaw = o > 0 ? 0 : Math.PI; } return toast(`Stojíš pri hráčovi <b>${esc(q.meno)}</b>. Keď si sadne, sadni si vedľa neho.`); }
    if (C.t < 0.4 || (!(vagon.W === W && vagon.P && vagon.P.hotova) && C.t < 5)) return; // kým sa vozeň pripraví
    if (C.k !== undefined) { if (C.t > C.do) na(C.s); return; }
    const L = W.seats.filter((s) => (s.y === undefined || Math.abs(s.y - y) < 0.5) && !this.obsadil(s, q.pes[5])).map((s) => ({ s, d: Math.hypot(s.x - fx, s.z - fz) + (Math.abs(s.z - fz) < 0.35 ? 0 : 0.25) })).sort((a, b) => a.d - b.d), v = L.find((o) => !o.s.plne); if (v && v.d < 1.35) return na(v.s);
    // vedľa sedí cestujúci: uvoľní miesto a prejde do iného vozňa
    const p = L[0], k = p && p.d < 1.35 && vagon.W === W ? vagon.sediaci().find((i) => { const s = vagon.lu.sedia[i]; return Math.hypot(s.x - p.s.x, s.z - p.s.z) < 0.35; }) : undefined; if (k !== undefined && vagon.vstan(k, 'odchod')) { C.k = k; C.s = p.s; C.do = C.t + 1.6; return toast('<b>Cestujúci:</b> Vy ste spolu? Nech sa páči, presadnem si.'); }
    if (v) return na(v.s); this.caka = null; toast('V tomto vozni už nie je voľné miesto.');
  }
  /** sedí na mieste s v dieli i iný hráč? */
  obsadil(s, i) { return this.spolu().some((q) => q.pes[5] === i && q.pes[9] && Math.hypot(q.pes[6] - s.x, q.pes[7] - s.z) < 0.35); }
  /** kde sedí iný hráč, tam sa cestujúci nekreslí */
  uvolni(L) {
    const V = this.h.vagon, K = V.K; if (this.uW !== V.W) { this.uW = V.W; this.uv = new Set(); } if (!V.W || !K || !K.v || !V.M) return; const N = new Set(); for (const q of L) if (q.tu && q.pes[9] === 1) for (const k of this.uv.size ? [...V.sediaci(), ...this.uv] : V.sediaci()) { const s = V.lu.sedia[k]; if (Math.hypot(s.x - q.pes[6], s.z - q.pes[7]) < 0.35 && Math.abs((s.y ?? 0) + 1.2 - q.pes[8]) < 0.7) N.add(k); }
    for (const k of N) if (!this.uv.has(k)) { this.uv.add(k); V.ukaz(k, false); } for (const k of this.uv) if (!N.has(k)) { this.uv.delete(k); V.ukaz(k, true); }
  }

  // ---------------------------------------------------------------- rozhovor
  pis(on) { this.el.hidden = !on; if (on) { this.h.odomkni(); this.inp.focus(); } else this.inp.blur(); this.t = 1; }
  async povedz(t) { try { const r = await this.h.online().api({ akcia: 'vezrec', text: t }); this.zapis('Ty', r.text || t); this.h.online().skor(); return true; } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); return false; } }
  zapis(kto, t) { this.log.push([kto, t]); if (this.log.length > 3) this.log.shift(); this.t = 1; }
  async pozvi(id, meno) { this.chce = 1; try { await this.h.online().sync(); await this.h.online().api({ akcia: 'vezpozvi', komu: id }); this.h.toast(`Pozvánka pre hráča <b>${this.h.esc(meno)}</b> odišla. Keď ju prijme, prisadne si k tebe.`); this.otv = ''; this.t = 1; } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } }
  async zoznam() { this.otv = 'pozvi'; this.L = null; this.t = 1; const tu = new Set(this.spolu().map((q) => q.id)), L = await this.hraci(); this.L = L.filter((q) => !tu.has(q.id)).slice(0, 5); this.t = 1; }
  /** koho možno pozvať: spolujazdci, aj mimo hry, keď majú upozornenia, a hráči v hre */
  async hraci() { const on = this.h.online(), M = new Map(); try { const U = this.h.upo(), d = U && U.h.cfg && await U.api({ akcia: 'stav' }); for (const q of (d && d.spolu) || []) if (q.hra || q.push) M.set(q.id, { id: q.id, meno: q.meno, hra: q.hra }); } catch { /* bez spolujazdcov */ } for (const q of on ? [...on.vezu, ...on.hraci, ...(on.bv || [])] : []) if (q.id !== on.cfg.id) M.set(q.id, { id: q.id, meno: q.meno, hra: 1 }); return [...M.values()]; }
  /** pozvánku prijal: nastúpi do vlaku toho, kto volá, a sadne si k nemu */
  async prijmi(id) {
    const { toast, esc } = this.h, on = this.h.online(); let r; try { r = await on.api({ akcia: 'vezodp', pozvanka: id, ano: 1 }); } catch (e) { return toast(esc(e.message), 'bad'); } for (let i = 0; i < 120 && !this.h.pripravene(); i++) await new Promise((q) => setTimeout(q, 500)); /* hra otvorená z upozornenia sa ešte načítava */
    this.chce = 1; await this.kHracovi(naMapu(r.k), r.od);
  }
  async kHracovi(k, id) { if (k[0] === 'h' && !this.h.online().hraci.some((q) => q.id === +k.slice(1))) await this.h.online().sync(); const vo = await this.h.nastup(k, 'cestujuci', id); if (vo === true && this.h.S.cest) { this.chce = 1; this.h.online().sync(); for (let i = 0; i < 16 && this.vCest(); i++) { await new Promise((r) => setTimeout(r, 500)); const q = this.spolu().find((x) => x.id === id); if (q && q.tu && q.pes[9] === 1 && i > 1) return this.vedla(q); } return; } /* chodí vlastnou postavou, sadne si vedľa kamaráta */ if (this.h.S.vezie && this.h.S.vezie.k === k) { this.h.online().sync(); this.k(id); } }
  /** pozvánka k rulete z upozornenia (src/herna.js) */
  kRulete(id, ano) { return ano ? this.h.herna().pridem(id) : this.h.herna().odpovedz(id, 0); }
  /** správy od servera; true = spracovaná */
  sprava(m) {
    if (/^her/.test(m.typ)) return this.h.herna().sprava(m); if (!/^vez/.test(m.typ)) return false; const { esc, toast, snd } = this.h, on = this.h.online(), kto = esc(m.meno);
    if (m.typ === 'vezlistok') toast(`<b>Sprievodca ${kto}:</b> Lístok je v poriadku, šťastnú cestu.`, 'ok'); else if (m.typ === 'vezpokuta') { const [eur, xp] = String(m.text).split('|').map(Number); snd.beep(420, 0.2); if (this.h.pokuta) this.h.pokuta({ eur, xp, hrac: 1 }, `Sprievodca ${kto}`); }
    else if (m.typ === 'vezvyhod') { const [eur, xp, k, uz] = String(m.text).split('|'); snd.beep(420, 0.3); if (this.h.vyhodeny) this.h.vyhodeny({ eur: +eur, xp: +xp, k, uz: +uz }, `Sprievodca ${kto}`); }
    else if (m.typ === 'vezrec') { this.zapis(m.meno, m.text); snd.beep(880, 0.08); this.h.spoluhr.povedal(m.od, m.text); if (!this.otv && this.h.volby.kto !== 'spolu') toast(`<b>${kto}:</b> ${esc(m.text)}`, '', 6000); }
    else if (m.typ === 'vezano') { snd.beep(990, 0.2); toast(`<b>${kto}</b> prijal pozvánku a nastupuje k tebe.`, 'ok'); } else if (m.typ === 'veznie') toast(`<b>${kto}</b> teraz nemôže.`);
    else if (m.typ === 'vezpozvi') { const T = m.text[0] === 'g' && on.graf && on.graf.vlak(+m.text.slice(1)); snd.radio(0.7); on.radio(m.meno, `Veziem sa vlakom${T ? ` ${T.cislo} do stanice ${T.ciel}` : ''}. Prisadneš si ku mne?`, () => this.prijmi(m.id), () => on.api({ akcia: 'vezodp', pozvanka: m.id, ano: 0 }).catch(() => {}), ['Prisadnúť', 'Odmietnuť', 'Už idem.', 'Teraz nemôžem.']); }
    return true;
  }

  // ---------------------------------------------------------------- panel
  /** hráč pracuje ako sprievodca: skontroluje lístok hráčovi, ktorý hrá ako cestujúci (includes/cestujuci.php) */
  async kontrola(q) { const { toast, esc } = this.h, n = esc(q.meno); (this.sk ||= new Set()).add(q.id); this.t = 1; try { const r = await this.h.online().api({ akcia: 'ceskontrola', komu: q.id }); toast(r.listok ? `<b>${n}</b> má platný lístok.` : r.uz ? `<b>${n}</b> už v tomto vlaku pokutu zaplatil.` : `<b>${n}</b> nemá lístok, dostáva pokutu ${r.eur} €. Môžeš ho aj vyhodiť z vlaku.`, 'ok'); this.bezL ||= new Set(); this.bezL[r.listok ? 'delete' : 'add'](q.id); setTimeout(() => this.sk.delete(q.id), 600000); } catch (e) { this.sk.delete(q.id); toast(esc(e.message), 'bad'); } }
  /** kto pri kontrole nemal lístok, toho sprievodca vyhodí: vystúpi v najbližšej stanici, pokutu má za ten istý priestupok len raz (server overí lístok znova) */
  async vyhod(q) { const { toast, esc } = this.h, n = esc(q.meno); if (this.vh) return; this.vh = 1; try { const r = await this.h.online().api({ akcia: 'cesvyhod', komu: q.id }); toast(r.listok ? `<b>${n}</b> si medzitým kúpil lístok, zostáva vo vlaku.` : `<b>${n}</b> ${r.eur ? `platí pokutu ${r.eur} € a ` : ''}vystúpi, keď vlak zastaví v stanici.`, 'ok'); this.bezL.delete(q.id); } catch (e) { toast(esc(e.message), 'bad'); } finally { this.vh = 0; this.t = 1; } }
  /** hrá ako cestujúci a práve sedí alebo stojí vo vlaku, do ktorého sa dá niekoho pozvať */
  vCest() { const w = this.h.S.cest && this.h.spoluhr.h.peso().vo; return !!w && w.typ !== 'odst'; }
  /** tlačidlo v paneli miesta, na ktorom hráč sedí */
  tlacidlo() { if (!this.h.online()) return null; const q = this.spolu().find((x) => x.tu); return !q && !this.h.S.vezie && !this.vCest() ? null : q ? { t: `Hovoriť: ${this.h.esc(q.meno)}`, f: () => { this.otv = 'rec'; this.t = 1; } } : { t: 'Pozvať kamaráta', f: () => this.zoznam() }; }
  krok(dt) {
    if (this.caka) this.presun(dt); if ((this.t += dt) < 0.4) return; this.t = 0; const { S, volby, esc } = this.h, on = this.h.online(), L = on ? this.spolu() : [], tu = L.find((q) => q.tu); this.uvolni(L); this.blizko = !!tu; if (on) on.rychlo = !!tu;
    if (!S.run || !(S.vezie || tu || this.vCest())) { this.otv = ''; if (!S.vezie && !S.cest) this.chce = 0; } if (!tu && this.otv === 'rec') this.otv = ''; if (!this.el.hidden && !tu) this.pis(0); if (!tu && this.log.length) this.log = [];
    const zav = { t: 'Zavrieť', f: () => { this.otv = ''; this.pis(0); } };
    volby.ukaz('spolu', this.otv === 'rec' ? { nadpis: `Rozprávaš sa s hráčom ${esc(tu.meno)}`, text: this.log.map(([k, t]) => `<b>${esc(k)}:</b> ${esc(t)}`).join('<br>') || '<b>Teraz:</b> Vyber, čo povieš, alebo napíš vlastnú vetu.', volby: [...PRE.map((t) => ({ t, f: () => this.povedz(t) })), { t: 'Napísať', main: 1, f: () => this.pis(1) }, zav] }
      : this.otv === 'pozvi' ? { nadpis: 'Koho pozveš k sebe?', text: !this.L ? 'Hľadám hráčov…' : this.L.length ? '<b>Teraz:</b> Vyber hráča. Keď pozvánku prijme, prisadne si k tebe.' : 'Teraz nehrá nikto iný. Kamaráta mimo hry pozveš, keď si ho pridáš na Karte rušňovodiča medzi spolujazdcov.', volby: [...(this.L || []).map((q) => ({ t: esc(q.meno) + (q.hra ? '' : ' (mimo hry)'), f: () => this.pozvi(q.id, q.meno) })), zav] } : null);
    // kamarát je vo vlaku, ale nesedia spolu
    const q = L[0], s = this.h.miesto.stav(), vedla = q && q.tu && q.pes[9] === 1 && s && s.ws && q.d < 1.6; if (q && q.von) return void volby.ukaz('kamarat', q.tu && !S.cest ? { nadpis: esc(q.meno) + ' stojí pri tebe', text: '<b>Teraz:</b> Môžete sa porozprávať.', volby: [{ t: 'Hovoriť', main: 1, f: () => { this.otv = 'rec'; this.t = 1; } }] } : null); volby.ukaz('kamarat', (S.vezie || this.vCest() || (q && q.tu)) && q && !vedla && !this.caka && s && !s.ws && !s.von ? { nadpis: esc(q.meno) + ' je v tvojom vlaku', text: `<b>Teraz:</b> ${q.tu ? (q.pes[9] === 1 ? 'Sadni si vedľa neho.' : 'Stojí v tvojom vozni.') : 'Je ' + this.kdeJe(q) + ', choď za ním.'}`, volby: [...(s.w ? (q.tu && s.car && q.pes[9] === 1 ? [{ t: 'Sadnúť si vedľa', main: 1, f: () => this.vedla(q) }] : []) : [{ t: q.pes[9] === 1 ? 'Sadnúť si vedľa' : 'Ísť k nemu', main: 1, f: () => this.k(q.id) }]), ...(q.tu && q.cest && S.vezie && S.vezie.rola === 'sprievodca' && !(this.sk && this.sk.has(q.id)) ? [{ t: 'Skontrolovať lístok', main: 1, f: () => this.kontrola(q) }] : []), ...(q.tu && q.cest && S.vezie && S.vezie.rola === 'sprievodca' && this.bezL && this.bezL.has(q.id) ? [{ t: 'Vyhodiť z vlaku', main: 1, f: () => this.vyhod(q) }] : []), ...(q.tu ? [{ t: 'Hovoriť', f: () => { this.otv = 'rec'; this.t = 1; } }] : [])] } : null);
  }
}
/** na karte vlaku v mape: kto sa v ňom vezie a tlačidlo prisadnúť si */
export const vezuHtml = (L, k, e) => (L.length ? `<div class="mh-na"><b>Vezú sa</b>${L.map((q) => `<button type="button" data-a="prisadni" data-id="${q.id}" data-k="${naMapu(k)}">Prisadnúť si: ${e(q.meno)}</button>`).join('')}</div>` : '');
/** v zozname hráčov na mape */
export const vezuZoznam = (L, G, e) => L.map((q) => { if (q.k === 'n') return `<div class="mh-ri"><i></i><span><b>${e(q.meno)}</b> čaká na stanici</span></div>`; const T = q.k[0] === 'g' && G && G.vlak(+q.k.slice(1)); return `<button type="button" class="mh-ri" data-a="vezie" data-k="${q.k}"><i></i><span><b>${e(q.meno)}</b> vezie sa vlakom${T ? ' ' + e(T.cislo) : ''}</span></button>`; }).join('');
