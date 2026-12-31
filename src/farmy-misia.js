// Misie fariem proti nákaze (data/misie-farmy.json): kontrola pečatí pred odchodom, dezinfekčná rampa, žlté tabuľky na vozňoch a ukazovateľ nákazy 0 až 100.
// Nákaza rastie len chybami. Pod 50 je odmena celá, od 50 polovičná a pri 100 sa misia hneď končí. Odmenu počíta server (includes/farmy.php).
import * as THREE from 'three';
import { Stavbar as Builder } from './build.js';
import { textMat } from './world.js';
import { Clen } from './clen.js';
import { efekty } from './efekty.js';
import { nastavHlavne } from './misie-moje.js';
import { nastavMisieStanic } from './misie-stanic.js';
import { suma } from './misie.js';
import { povolFarmu } from './spolocne.js';
import { OBLEK, kapucna } from './farmy.js';
import { VAZ_CAS } from './leopoldov-ulohy.js';

/** plne = vezie zapečatený náklad: pečate, rampa, bez rýchlobrzdy a státia pri ľuďoch; hladko = krehký alebo živý náklad, bez rýchlobrzdy; dvaja = hrá sa s veterinárom;
 * pred = čo veterinár urobí pred odchodom; cas = limit v minútach (rovnaký je v includes/farmy.php) */
export const MISIE = { hfarma1: {}, hfarma2: { plne: 1 }, hfarma3: { plne: 1 }, hfarma4: { dvaja: 1, hladko: 'box s vakcínou' }, hfarma5: { dvaja: 1, plne: 1, pred: 'pecat' }, hfarma6: { dvaja: 1, plne: 1, pred: 'pecat' }, hfarma7: { dvaja: 1, cas: 45 }, hfarma8: { dvaja: 1, cas: 80, pred: 'vzorky', hladko: 'box so vzorkami' }, hfarma9: { dvaja: 1, cas: 155, pred: 'stado', hladko: 'stádo' } };
const PRED = { pecat: ['Veterinár kontroluje pečate', 'pečate na kontajneroch', 'kontroly pečatí'], vzorky: ['Veterinár odoberá vzorky', 'vzorky', 'vzoriek'], stado: ['Veterinár kontroluje stádo', 'zvieratá pred cestou', 'kontroly stáda'] };
export const PECATE = 4, RAMPA = 60, RYCH = 10, NAK = { pecat: 25, rampa: 25, uloha: 25, brzda: 10, stanica: 10, cas: 5 }, STOJ = 25;
const hod = (ms) => { const m = Math.ceil(ms / 60000); return m >= 60 ? `${m / 60 | 0} h ${m % 60} min` : `${m} min`; };
const TOLER = 15, KLUC = 'mytn-nakaza', MAT = new THREE.MeshLambertMaterial({ vertexColors: true });

/** misia farmy bez časového limitu: meškanie sa pri nej neráta */
export const bezCasu = (m) => !!(m && MISIE[m.vl] && !MISIE[m.vl].cas);
/** limit misie na čas v ms, inak 0; rušeň pomalší ako 80 km/h má pomerne viac (rovnako mytn_far_plan v includes/farmy.php) */
export const limitMisie = (m, vmax = 0) => Math.round(((m && ((MISIE[m.vl] && MISIE[m.vl].cas) || VAZ_CAS[m.vl])) || 0) * (vmax > 0 && vmax < 80 ? 80 / vmax : 1)) * 60000;
/** hráč má v ponuke misie farmy pre dvoch, môže niekoho pozvať ako veterinára */
export const maFarmuDvaja = (hlavne) => (hlavne || []).some((m) => MISIE[m.id] && MISIE[m.id].dvaja);
/** ukazovateľ nákazy; n = 0 až 100 */
export const nakazaHtml = (n) => `<div class="boc nak${n >= 50 ? ' zle' : ''}"><b>Nákaza ${n} zo 100</b><i role="img" aria-label="Nákaza ${n} zo 100"><b style="width:${n}%"></b></i>${n ? `<span>${n >= 50 ? 'Odmena je už len polovičná. Pri 100 misia končí.' : 'Od 50 bude odmena len polovičná.'}</span>` : ''}</div>`;
/** odsek na kartu v cieli; r = odpoveď servera */
export function farmaKarta(r, e) {
  const f = r.farma, zo = r.farmy ? `<p class="nova">Tvoje zachránené farmy dnes zarobili ${suma(r.farmy)}, už ich máš na účte.</p>` : ''; if (!f) return zo;
  return `${f.zach ? `<h3>${e(f.n)} je zachránená!</h3><p class="nova">Splnil si všetky misie. Kravy sú späť na pastve a farma ti bude zarábať ${suma(f.prijem)} každý deň, keď dokončíš jazdu.</p>` : `<p class="nova">${e(f.n)}: ${f.ma} z ${f.z} misií.${f.sam ? '' : f.ma < f.z ? ' Ďalšia misia sa odomkla.' : ''}</p>`}${f.dar ? `<p class="nova">Zachránil si všetky farmy na juhu! Dostávaš odznak Záchranca fariem a ${suma(f.dar)} navyše.</p>` : ''}${f.sam ? '<p><b>Misia sa farme nezapočítala</b>, veterinár s tebou neprišiel do cieľa alebo neurobil žiadnu úlohu. Odmena je polovičná.</p>' : ''}<p>Nákaza na konci: ${f.nak} zo 100.${f.po ? ' Prišiel si po termíne, odmena je polovičná.' : f.pol && !f.sam ? ' Preto je odmena polovičná.' : ''}</p>${zo}`;
}
/** po kúpe farmy alebo splnení misie: nová ponuka misií a stav farmy v krajine; krajina = Farmy z farmy.js */
export function farmaZmena(f, krajina) { if (!f) return; if (f.misie) { nastavHlavne(f.misie); povolFarmu(maFarmuDvaja(f.misie)); } nastavMisieStanic(f.misieStanic); if (krajina) krajina.nastav(f.farmy && !Array.isArray(f.farmy) ? f.farmy : f.hra); }

/** rám s tryskami po stranách koľaje, hore otvorený, aby neprekážal troleju; koľaj ide pozdĺž z */
export function rampa(b) { for (const s of [-1, 1]) { b.box(s * 2.35, 0.1, 0, 0.4, 0.5, 3.2, 0x8a8f90); for (const z of [-1.3, 0, 1.3]) { b.rod([s * 2.35, 0, z], [s * 2.35, 4.1, z], 0.05, 0x2b6cab, 9); for (let v = 0.8; v < 4.1; v += 0.65) b.rod([s * 2.35, v, z], [s * 2.12, v, z], 0.028, 0xf0c419, 7); } for (const v of [0.6, 4.1]) b.rod([s * 2.35, v, -1.3], [s * 2.35, v, 1.3], 0.05, 0x2b6cab, 9); b.box(s * 2.35, 1.35, -1.42, 0.5, 0.5, 0.03, 0xf4f4ee).box(s * 2.35, 1.35, -1.44, 0.4, 0.1, 0.01, 0xc4231d); } return b; }

export class FarmaMisia {
  /** h = { S, I, spol() → Spolocne, online(), volby, snd, toast, esc, net, scene, ces, vlak, dlzka(), radio(kto, text), udal(), nav(), ine(), krajina } */
  constructor(h) { this.h = h; this.id = 0; this.t = 0; this.C = []; this.tab = []; }
  get m() { const o = this.h.online(), c = o && o.cp, m = c && !c.hotovo && c.misia; return this.h.S.online && m && MISIE[m.vl] ? m : null; }
  /** do požiadavky na dokončenie */
  telo(m) { const p = this.posl; return m && MISIE[m.vl] ? { nak: p && p.id === m.id ? p.n : 50 } : {}; }
  html() { const m = this.m; if (!m || this.id !== m.id) return ''; const z = this.zostava(); return (z === null ? '' : `<div class="boc${z < 0 ? ' zle' : ''}"><b>${z < 0 ? 'Po termíne' : 'Do termínu ostáva'} ${hod(Math.abs(z))}</b>${z < 0 ? `<span>Odmena je už polovičná a každú minútu pribudne nákaza ${NAK.cas}.</span>` : ''}</div>`) + nakazaHtml(this.n); }
  /** ms do termínu misie na čas, null = bez limitu; čakanie na signál, križovanie a nakládku sa neráta */
  zostava() { const o = this.h.online(), c = o && o.cp; if (!c || !this.M || !this.M.cas || !c.body.length) return null; return c.body[c.body.length - 1].pr + (c.cakal || 0) + (c.kriz || 0) + (c.nakl || 0) - Date.now(); }
  /** pred odchodom sa čaká na veterinára (vlak stojí) */
  get predVet() { return !!(this.id && this.M.dvaja && this.f === 'pecat'); }
  /** o koľko sú úlohy veterinára posunuté oproti krokom misie */
  get posunUloh() { return this.M && this.M.pred ? 1 : 0; }
  vet() { const s = this.h.spol && this.h.spol(), d = s && s.d; return d && d.vediem && d.rola === 'veterinar' ? d : null; }
  uloz() { this.posl = { id: this.id, n: this.n }; /* odosiela sa až v cieli, keď už misia v hre nebeží */ try { sessionStorage.setItem(KLUC, JSON.stringify({ id: this.id, n: this.n, f: this.f === 'jazda' ? 'jazda' : 'pecat', u: [...this.U], po: this.po })); } catch { /* bez úložiska sa po obnovení stránky začína od nuly */ } }
  zacni(m) {
    this.zrus(); let z = null; try { z = JSON.parse(sessionStorage.getItem(KLUC)); } catch { /* nič */ } if (!z || z.id !== m.id) z = null; Object.assign(this, { id: m.id, M: MISIE[m.vl], n: z ? z.n : 0, U: new Set(z ? z.u : []), p: 0, po: z ? z.po || 0 : 0, bezV: 0, brz: 0, stal: 0, rych: 0, od: this.h.S.dist }); this.f = (this.M.plne || this.M.pred) && !(z && z.f === 'jazda') ? 'pecat' : 'jazda'; this.posl = { id: this.id, n: this.n }; this.panel();
  }
  zrus() { this.id = 0; this.f = ''; this.zrusRampu(); for (const c of this.C) c.zahod(); this.C = []; for (const o of this.tab) { o.removeFromParent(); o.geometry.dispose(); } this.tab = []; if (this.h.volby.je('farma')) this.h.volby.ukaz('farma', null); }
  panel() { const o = this.h.online(); if (o && o.cp) o.cpPanel(); }
  /** nákaza stúpla o n; preco = celá veta */
  pridaj(n, preco) { this.n = Math.min(100, this.n + n); this.uloz(); this.h.snd.beep(330, 0.3); this.h.toast(`<b>Nákaza +${n}.</b> ${preco}`, 'bad'); this.panel(); if (this.n >= 100) this.koniec(); }
  async koniec() { if (this.kon) return; this.kon = 1; const o = this.h.online(); this.zrus(); try { await o.uvolni(); } finally { this.kon = 0; } this.h.radio('Veterinárka', 'Nákaza sa rozšírila, vlak musíme zastaviť a celý vyčistiť. Misia sa nepodarila.'); this.h.toast('<b>Misia sa nepodarila.</b> Nákaza dosiahla 100. Nič si nestratil a misiu môžeš hneď skúsiť znova.', 'bad'); }

  krok(dt) {
    const m = this.m; if (!m || this.kon) { if (this.id) this.zrus(); return; } if (this.id !== m.id) this.zacni(m); const { S } = this.h, v = Math.abs(S.v); this.T = (this.T || 0) + dt; for (const c of this.C) c.krok(dt, this.T);
    if (this.f === 'rampa') this.krokRampa(dt, v); else if (this.R && Math.abs(S.dist - this.R.kon) > 250) this.zrusRampu();
    if ((this.t += dt) < 0.25) return; const d = this.t; this.t = 0; if (this.M.plne) this.tabulky(); if (this.M.plne || this.M.pred) this.pecate(v); if (this.id && (this.M.plne || this.M.hladko)) this.jazda(d, v);
    if (!this.id) return; if (this.M.dvaja) this.dvojica(d); if (this.M.cas) this.termin(); if (!this.id) return; const K = m.kroky; if (K) for (const [i, q] of K.L.entries()) if (q.s === 'zle' && !this.U.has(i)) { this.U.add(i); this.pridaj(NAK.uloha, `Úloha ${this.h.esc(q.n)} sa nepodarila.`); if (!this.id) return; }
  }
  /** vodič má vedieť, že bez veterinára sa misia farme nezapočíta */
  dvojica(d) { if (this.vet()) { this.bezV = 0; return; } const b = this.bezV; this.bezV += d; if (b < 8 && this.bezV >= 8) this.h.toast('<b>Veterinár s tebou nejde.</b> Bez neho sa misia farme nezapočíta. Pozvi ho znova: Mapa, klikni na hráča.', 'bad'); }
  /** po termíne pribúda nákaza každú minútu */
  termin() { const z = this.zostava(); if (z === null) return; const n = z < 0 ? Math.floor(-z / 60000) + 1 : 0; if (n > this.po) { const k = n - this.po; this.po = n; this.pridaj(k * NAK.cas, 'Si po termíne.'); } if ((this.tT = (this.tT || 0) + 1) % 4 === 0) this.panel(); }
  // ---- pečate a ohlásenie
  pecate(v) {
    const { volby, S } = this.h; if (this.f !== 'pecat' && this.f !== 'ohlas') { if (volby.je('farma')) volby.ukaz('farma', null); return; }
    if (v > 0.5 && Math.abs(S.dist - this.od) > 5) { const bez = this.f === 'pecat'; this.f = this.M.plne ? 'rampa' : 'jazda'; this.pustiLudi(); this.uloz(); volby.ukaz('farma', null); if (bez) this.pridaj(NAK.pecat, `Odišiel si bez ${PRED[this.M.pred || 'pecat'][2]}.`); return; }
    if (v > 0.05 || this.h.ine()) { if (volby.je('farma')) volby.ukaz('farma', null); return; } this.od = S.dist; if (!this.M.dvaja) this.ludia(); if (this.M.dvaja && this.f === 'pecat') { const d = this.vet(); if (d && d.kar & 1) { this.f = 'ohlas'; this.h.snd.beep(990, 0.2); } else { const P = PRED[this.M.pred]; volby.ukaz('farma', { nadpis: P[0], pod: '', text: d ? '<b>Teraz:</b> Počkaj, kým veterinár skončí. Úlohu vidí vo svojej hre.' : '<b>Teraz:</b> Veterinár s tebou nejde. Pozvi ho v Mape.', volby: [] }); return; } } const caka = this.dalsi > performance.now();
    if (this.f === 'pecat' && this.p >= PECATE && !caka) this.f = 'ohlas';
    if (this.f === 'pecat') volby.ukaz('farma', { nadpis: 'Kontrola pečatí', pod: `${this.p} zo ${PECATE}`, text: caka ? 'Pečať je celá. Veterinárka ide k ďalšiemu vozňu.' : '<b>Teraz:</b> Pred odchodom skontroluj pečate na kontajneroch.', volby: caka ? [] : [{ t: `Skontrolovať pečať ${this.p + 1}`, main: 1, f: () => this.pecat() }] });
    else volby.ukaz('farma', { nadpis: this.M.plne ? 'Všetky pečate sú celé' : 'Veterinár je hotový', pod: '', text: '<b>Teraz:</b> Ohlás, že vlak je pripravený.', volby: [{ t: 'Ohlásiť odchod', main: 1, f: () => { this.f = this.M.plne ? 'rampa' : 'jazda'; this.pustiLudi(); volby.ukaz('farma', null); if (!this.M.plne) { this.uloz(); this.h.radio('Výpravca', 'Rozumiem, máte prednosť. Termín platí, šťastnú cestu.'); return; } this.h.radio('Veterinárka', `Rozumiem, pečate sú celé. Pred vami je dezinfekčná rampa, choďte cez ňu najviac ${RYCH} km/h, kým neprejde celý vlak.`); } }] });
  }
  pecat() { if (this.f !== 'pecat' || this.dalsi > performance.now()) return; this.p++; this.dalsi = performance.now() + 1500; this.h.snd.beep(880, 0.08); const c = this.C[0]; if (c) { c.zrus(); const P = this.miesto(this.p); if (P) c.chod(P[0], P[1], 2.2); } this.t = 1; this.pecate(0); }
  /** miesto pri i-tom vozni na strane, kde je viac miesta */
  miesto(i) { const V = this.h.vlak.voz, w = V[Math.min(V.length - 1, i)]; if (!w) return null; const p = (s) => w.G.localToWorld(new THREE.Vector3(s * 2.5, 0, 3)), a = p(1), b = p(-1), { net } = this.h; if (this.str === undefined) this.str = net.near(a.x, a.z, 9) >= net.near(b.x, b.z, 9) ? 1 : -1; const q = this.str > 0 ? a : b; return [q.x, q.z, Math.atan2(q.x - w.G.position.x, q.z - w.G.position.z), w.G.position.y]; }
  ludia() { if (this.C.length) { const c = this.C[0]; if (c.volny) { const P = this.miesto(this.p); c.cakaj(3, this.p < PECATE ? 'praca' : 'zapisuje', P ? P[2] : undefined); } return; } const P = this.miesto(0); if (!P) return; const c = new Clen({ scene: this.h.scene, ces: this.h.ces }, MAT, OBLEK, { doplnky: kapucna }); c.na(P[0], P[1], P[3]); c.a = P[2]; this.C.push(c); }
  pustiLudi() { this.str = undefined; const c = this.C[0]; if (!c) return; c.zrus(); c.cakaj(25, 'mava').zmiz(); }
  /** žlté tabuľky na kontajneroch */
  tabulky() {
    const V = this.h.vlak.voz.filter((w) => w.t && w.t.m && w.t.m.id === 'SGS'); if (this.tab.length && this.tab.every((o) => o.parent) && this.tab.length === V.length) return; for (const o of this.tab) { o.removeFromParent(); o.geometry.dispose(); } this.tab = []; this.mt ||= textMat('UZAVRETÉ – NÁKAZA', { w: 512, h: 96, bg: '#f0c419', fg: '#15181a' });
    for (const w of V) { const g = new THREE.BufferGeometry(), P = [], U = [], N = []; for (const s of [-1, 1]) for (const z of [3.045, -6.11]) { const a = 1.15, y0 = 2.2, y1 = y0 + a * 2 * 96 / 512, x = s * 1.235, q = (k, y, u, t) => { P.push(x, y, z - s * k * a); U.push(u, t); N.push(s, 0, 0); }; q(-1, y0, 0, 0); q(1, y0, 1, 0); q(1, y1, 1, 1); q(-1, y0, 0, 0); q(1, y1, 1, 1); q(-1, y1, 0, 1); } g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); const o = new THREE.Mesh(g, this.mt); w.G.add(o); this.tab.push(o); }
  }
  // ---- rampa
  zrusRampu() { if (!this.R) return; this.R.o.removeFromParent(); this.R.o.geometry.dispose(); this.R = null; }
  postavRampu() {
    const { I, S, net, scene } = this.h; this.zrusRampu(); const q = (I.path || []).find((x) => RAMPA >= x.d0 && RAMPA < x.d0 + x.len); if (!q || !net.edges[q.e]) return; const s = q.from + q.sign * (RAMPA - q.d0), a = net.at(q.e, s, {}), y = net.y(q.e, s), o = new THREE.Mesh(rampa(new Builder()).build(), MAT); o.castShadow = o.receiveShadow = true; o.position.set(a.x, y - 0.35, a.z); o.rotation.y = Math.atan2(a.tx, a.tz); scene.add(o);
    this.R = { o, x: a.x, y, z: a.z, tx: a.tx, tz: a.tz, sg: S.v < -0.05 || (S.v < 0.05 && S.rev < 0) ? -1 : 1, flip: S.flip, d: RAMPA, kon: 0 };
  }
  krokRampa(dt, v) {
    const { S, scene } = this.h, L = this.h.dlzka(); if (!this.R) { this.postavRampu(); if (!this.R) { if ((this.bezR = (this.bezR || 0) + dt) > 20) this.f = 'jazda'; } return; } const R = this.R;
    if (R.d > RAMPA - 1 && (R.flip !== S.flip || (v > 0.3 && Math.sign(S.v) !== R.sg)) || R.d > RAMPA + 25) return this.postavRampu(); // vlak odchádza opačným smerom
    R.d -= S.v * R.sg * dt; if (R.d < 3 && R.d > -L) { for (const s of [-1, 1]) for (const h of [0.9, 2.1, 3.3]) efekty(scene).daj('voda', [R.x - R.tz * 2.1 * s, R.y + h, R.z + R.tx * 2.1 * s], [R.tz * 2.4 * s, 0.4, -R.tx * 2.4 * s], 16 * dt, 0.5, 0.1); if (v * 3.6 > TOLER) this.rych += dt; if (this.rych > 1.5 && !this.U.has('r')) { this.U.add('r'); this.pridaj(NAK.rampa, `Cez dezinfekciu sa ide najviac ${RYCH} km/h.`); if (!this.id) return; } }
    if (R.d < -L) { this.f = 'jazda'; R.kon = S.dist; this.uloz(); this.h.snd.beep(990, 0.2); this.h.toast('<b>Celý vlak je vydezinfikovaný.</b> Môžeš zrýchliť. S nákladom nepoužívaj rýchlobrzdu a nestoj zbytočne v staniciach.'); }
  }
  // ---- jazda s nákladom
  jazda(d, v) {
    const { S } = this.h, u = this.h.udal(), c = this.h.online().cp; if (S.emerg && v > 3 && !this.brz && !(u && u.sc)) { this.brz = 1; this.pridaj(NAK.brzda, `Rýchlobrzda otriasla ${{ 'stádo': 'stádom', 'box s vakcínou': 'boxom s vakcínou', 'box so vzorkami': 'boxom so vzorkami' }[this.M.hladko] || 'kontajnermi'}.`); if (!this.id) return; } else if (!S.emerg && v < 0.1) this.brz = 0;
    if (!this.M.plne) return; const n = this.h.nav(), zle = this.f === 'jazda' && v < 0.05 && S.stopped >= 0 && !c.body.some((b) => b.st === S.stopped && b.zast !== false) && !(u && u.st === S.stopped) && !(n && n.stav === 'stoj' && n.d < 400); if (!zle) { this.stal = 0; return; } const p = this.stal; this.stal += d; if (p < STOJ && this.stal >= STOJ) this.pridaj(NAK.stanica, 'S nákladom sa v stanici medzi ľuďmi nestojí.');
  }
  /** pokyn do návodu: { t, p, zle } je celý pokyn, { lim, dalej } len dopĺňa bežný */
  navod() {
    if (!this.id || !this.m) return null; if (this.f === 'pecat' && this.M.dvaja) return this.vet() ? { t: `Počkaj, kým veterinár skontroluje ${PRED[this.M.pred][1]}.`, p: `Stoj na mieste. Bez toho pribudne nákaza ${NAK.pecat}.` } : { t: 'Pozvi druhého hráča ako veterinára.', p: 'Otvor Mapu, klikni na hráča a vyber Misie fariem.', zle: 1 }; if (this.f === 'pecat') return { t: `Skontroluj pečate na kontajneroch, hotové ${this.p} zo ${PECATE}.`, p: `Stoj a ťukaj na Skontrolovať pečať. Bez kontroly pribudne nákaza ${NAK.pecat}.` }; if (this.f === 'ohlas') return { t: 'Ohlás odchod, ťukni na Ohlásiť odchod.', p: !this.M.plne ? 'Potom choď hladko, bez rýchlobrzdy, a stihni termín.' : `Potom pôjdeš cez dezinfekčnú rampu, najviac ${RYCH} km/h.` };
    if (this.f === 'rampa' && this.R) { const R = this.R, r = (x) => Math.max(5, Math.round(x / 5) * 5); return { lim: RYCH, dalej: R.d > 0 ? `Dezinfekčná rampa je o ${r(R.d)} m, choď cez ňu najviac ${RYCH} km/h.` : `Vlak prechádza dezinfekciou, ostáva ${r(this.h.dlzka() + R.d)} m.` }; }
    if (this.stal > 3 && this.stal < STOJ) return { t: 'Tu stáť nemáš, choď hneď ďalej.', p: `Vezieš nebezpečný náklad. O ${Math.ceil(STOJ - this.stal)} s pribudne nákaza ${NAK.stanica}.`, zle: 1 }; return null;
  }
}
