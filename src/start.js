// Spúšťanie rušňa pred odchodom zo stanice. Poradie, texty a časy krokov určuje rušeň (model.start), tu je význam jednotlivých druhov krokov.
import { bezKlaves, dotyk } from './telefon.js';
import * as THREE from 'three';
import { Rozjazd } from './rozjazd.js';
import { priloz } from './kotol.js';
import { pumpuj } from './agregat.js';
import { navod } from './start-navod.js';

/** kroky, ktoré majú zmysel až s naloženým vlakom tesne pred odchodom, v tomto poradí */
const PO = ['brzda', 'vysielacka', 'navestidlo', 'odchod'];

const el = (t, c, h) => { const e = document.createElement(t); e.className = c; if (h) e.innerHTML = h; return e; };

/** spúšťanie rušňa v práve bežiacej hre; siaha naň skúška brzdy */
export const postup = { s: null };

export class Start {
  /** h = { S, snd, radio, toast, esc, cab(), cam, online(), stanica(), vlak(), hud() } */
  constructor(app, h) {
    postup.s = this; this.app = app; this.h = h; this.v = new THREE.Vector3(); const E = this.el = el('div', 'mt-start'); E.hidden = true; E.setAttribute('role', 'status');
    E.innerHTML = `<div class="hl"><b data-n></b><span data-c></span></div><p class="co" data-co></p><p data-p></p><p class="pr" data-w></p><i><u></u></i><div class="tl"><button type="button" data-u>Urobiť krok${dotyk ? '' : ' (N)'}</button><button type="button" data-z aria-expanded="false">Celý postup</button><button type="button" data-x>Preskočiť</button></div><ol hidden></ol>`;
    this.r = el('div', 'mt-terc'); this.r.hidden = true; const q = this.q = (s) => E.querySelector(s);
    q('[data-u]').onclick = (e) => { this.urob(); e.target.blur(); }; q('[data-x]').onclick = () => (this.k ? this.preskoc() : this.nap.zavri()); this.nap = new Rozjazd(this); q('[data-z]').onclick = (e) => { const o = q('ol'); o.hidden = !o.hidden; e.target.setAttribute('aria-expanded', String(!o.hidden)); e.target.blur(); };
  }
  /* spec() = údaje práve vedeného rušňa, doplní ich src/pristroje.js */
  get k() { return this.K && this.K[this.i]; }
  /** koľko sekúnd skutočného času trvá alebo trvalo spúšťanie; čakanie na odchod sa už neráta. O toľko sa v náročnej misii posúva odchod. */
  get trvalo() { return this.T0 ? Math.round(((this.T1 || Date.now()) - this.T0) / 1000) : 0; }
  /** spúšťanie sa skončilo, ostáva už len odchod; hotovo(sekundy) sa zavolá raz */
  dokoncene() { if (!this.T0 || this.T1) return; this.T1 = Date.now(); const f = this.poHot; this.poHot = null; if (f) f(this.trvalo); }
  /** vypnutý rušeň na začiatku jazdy v stanici; bezPreskoc = postup sa nedá preskočiť, hotovo(s) = koľko sekúnd trval */
  zacni(model, { bezPreskoc = false, hotovo = null } = {}) {
    const { S } = this.h; this.T0 = this.T1 = 0; this.poHot = null; this.bezPreskoc = false; if (!model.start || !model.start.length) return false; this.T0 = Date.now(); this.poHot = hotovo; this.bezPreskoc = !!bezPreskoc; this.okno(true, true); this.q('[data-x]').hidden = this.q('[data-u]').hidden = this.bezPreskoc; this.tl = model.tlak || 8.5; this.druha = null; let K = model.start; if (this.nakl()) { K = K.filter((k) => !PO.includes(k.druh)); this.druha = { B: this.bezPreskoc, d: null, K: PO.flatMap((d) => model.start.filter((k) => k.druh === d)) }; } this.K = K; this.i = 0; this.t = 0; this.bezi = false;
    Object.assign(S, { start: { povol: 0 }, riad: 0, zb: 0, zbv: 0, hv: false, vent: 0, vzd: this.tl * 0.55, ...(model.spec.electric ? null : { zb: 1, zbv: 1 }), light: 0, rev: 0, brake: 4, cyl: 1.6, power: 0, tract: 0 }); if (!this.el.parentNode) this.app.append(this.el, this.r); this.el.hidden = false; this.app.classList.add('mt-startuje'); this.zoznam(); return true;
  }
  zoznam() { this.q('ol').innerHTML = this.K.map((k) => `<li>${this.h.esc(k.nazov)}</li>`).join(''); this.kresli(); }
  /** vlak sa ešte len nakladá: rušeň stačí spustiť a popotiahnuť, odchod sa pripraví až po nakládke */
  nakl() { const o = this.h.online(), c = o && o.cp, p = c && c.prace && c.prace[0]; return !!(p && p.typ === 'nakladka' && !p.stav); }
  /** po nakládke druhá časť postupu; kto už odišiel, tomu ju hra nevnucuje */
  poNakladke() {
    const { S } = this.h, D = this.druha; if (this.nakl() || !S.run) return; if (!this.h.online()) { this.druha = null; return; } if (D.d === null) D.d = S.dist; if (Math.abs(S.dist - D.d) > 60) { this.druha = null; return; } if (Math.abs(S.v) > 0.05 || (this.skb && this.skb.bezi)) return;
    this.druha = null; this.okno(true, true); this.bezPreskoc = D.B; this.q('[data-x]').hidden = this.q('[data-u]').hidden = D.B; this.K = D.K; this.i = 0; this.t = 0; S.start = { povol: 0 }; this.zoznam();
  }
  /** rušeň pripravený na jazdu */
  zrus() { const { S } = this.h; this.K = null; this.druha = null; this.nap.k = null; this.bezi = false; this.bezPreskoc = false; this.poHot = null; this.T1 = this.T1 || Date.now(); Object.assign(S, { start: null, riad: 1, zb: 1, zbv: 1, hv: true, vent: 1, vzd: this.tl || 8.6 }); if (!S.rev) S.rev = 1; this.el.hidden = this.r.hidden = true; this.app.classList.remove('mt-startuje'); clearTimeout(this.tR); }
  /** to isté okno ukazuje aj nápovedu k rozjazdu (src/rozjazd.js); postup = spúšťanie rušňa */
  okno(on, postup = false) { if (this.k && !postup) return; const q = this.q; this.nap.k = null; this.bezi = false; this.el.classList.toggle('rada', !postup); this.nz = ''; q('[data-co]').hidden = q('[data-w]').hidden = !postup; if (!postup) this.el.dataset.s = ''; q('[data-z]').hidden = q('i').hidden = !postup; if (!postup) q('ol').hidden = true; q('[data-u]').hidden = q('[data-x]').hidden = false; q('[data-x]').textContent = postup ? 'Preskočiť' : 'Zavrieť'; if (on && !this.el.parentNode) this.app.append(this.el, this.r); this.el.hidden = !on; if (!on) this.r.hidden = true; this.app.classList.toggle('mt-startuje', on); }
  preskoc() { if (this.bezPreskoc) return; this.h.S.light = 1; this.zrus(); this.h.toast(this.spec && this.spec().rucna ? 'Drezina je pripravená, začni pumpovať.' : 'Rušeň je pripravený. Odbrzdi a pridaj ťah.', 'ok'); this.h.hud(); }
  kresli() { const k = this.k; if (!k) return; const q = this.q; q('[data-n]').textContent = k.nazov; q('[data-c]').textContent = (this.i + 1) + ' z ' + this.K.length; q('[data-p]').textContent = bezKlaves(k.popis); this.rada(); q('[data-u]').disabled = this.bezi || k.druh === 'odchod' || k.druh === 'navestidlo' || k.druh === 'cakaj'; [...q('ol').children].forEach((l, i) => { l.className = i < this.i ? 'ok' : i === this.i ? 'teraz' : ''; }); }
  /** jednoduchý návod ku kroku, mení sa podľa toho, čo hráč práve robí */
  rada() { const n = navod(this), z = n.co + '|' + n.preco; if (z === this.nz) return; this.nz = z; const q = this.q; q('[data-co]').textContent = n.co; q('[data-w]').textContent = n.preco ? 'Prečo: ' + n.preco : ''; this.el.dataset.s = n.zle ? 'zle' : n.cakaj ? 'cakaj' : ''; }
  dalej() { const { snd } = this.h; this.i++; this.t = 0; this.bezi = false; snd.beep(1250, 0.07, 0.07); if (!this.k || this.k.druh === 'odchod') this.dokoncene(); if (this.i >= this.K.length) { const D = this.druha; this.zrus(); this.druha = D; this.h.toast(D ? 'Rušeň je spustený. Teraz sa vlak nakladá, čo máš robiť, píše panel Nakládka vľavo. Na odchod sa pripravíš potom.' : this.h.online() ? (this.spec && this.spec().rucna ? 'Drezina ide.' : 'Rušeň ide.') + ' Čo robiť ďalej, píše panel misie vľavo.' : this.spec && this.spec().rucna ? 'Drezina ide, šťastnú cestu.' : 'Rušeň je spustený, šťastnú cestu.', 'ok'); } else this.kresli(); }
  /** spustí aktuálny krok; vráti false, keď sa spustiť nedá */
  spusti() {
    const { S, snd } = this.h, k = this.k; if (!k || this.bezi) return; const on = () => { this.bezi = true; this.t = 0; this.kresli(); };
    switch (k.druh) {
      case 'riadenie': snd.click(0.6); snd.beep(900, 0.09, 0.08); S.riad = 1; on(); break;
      case 'zberac': S.zb = 1; snd.puff(0.2, 1.6); on(); break;
      case 'vysielacka': this.ohlas(); on(); break;
      case 'skuska': if (k.prvok === 'pumpa') { pumpuj(); snd.hit(0.12, 210); on(); break; } snd.click(0.4); snd.beep(700, 0.12, 0.09); setTimeout(() => snd.beep(950, 0.12, 0.09), 900); setTimeout(() => snd.beep(1200, 0.2, 0.09), 1800); on(); break;
      case 'motor': S.hv = true; if (this.spec && this.spec().para) { priloz(); snd.hit(0.14, 180); } else { snd.beep(620, 0.1, 0.07); snd.hit(0.28, 60); } on(); break;
      case 'para': snd.click(0.4); snd.puff(0.1, 1.2); on(); break;
      case 'hv': S.hv = true; snd.hit(0.25, 80); on(); break;
      case 'kompresor': snd.click(0.4); on(); break;
      case 'ventil': S.vent = 1; snd.click(0.5); on(); break;
      case 'svetla': S.light = 1; snd.click(0.3); on(); break;
      case 'smer': S.rev = 1; snd.click(0.5); on(); break;
      case 'brzda': if (S.brake < 6) { S.brake = 6; snd.puff(0.12, 0.6); } break;
      default:
    } this.h.hud();
  }
  /** krok na tlačidlo alebo kláves N; v náročnej misii ho hráč musí urobiť prvkom v kabíne. skb = skúška brzdy s vozmajstrom */
  urob() { if (this.k) { if (this.bezPreskoc) this.rucne(); else this.spusti(); } else if (this.skb && this.skb.bezi) this.skb.urob(); else this.nap.urob(); }
  rucne() { const t = performance.now(); if (t - (this.tN || 0) < 1500) return; this.tN = t; this.h.snd.click(0.2); this.h.toast('V náročnej misii urobíš každý krok sám. Použi označený prvok v kabíne.'); }
  ohlas() {
    const { radio, snd } = this.h, v = this.h.vlak(), st = this.h.stanica(), o = this.h.online(), kto = (o && o.dispecer && o.dispecer.meno) || 'Výpravca'; clearTimeout(radio.skry); if (radio.el.hidden) radio.el.classList.add('sama'); radio.el.hidden = false; snd.radio(0.6); radio.line('ja', `Vlak ${v} v stanici ${st}, ${this.spec && this.spec().rucna ? 'drezina pripravená' : this.spec && this.spec().aku ? 'pohon zapnutý' : this.spec && this.spec().para ? 'kotol pod tlakom' : this.K.some((q) => q.druh === 'motor') ? 'motor beží' : 'zberač zdvihnutý'}. Žiadam povolenie na jazdu.`);
    const K = this.K; this.tR = setTimeout(() => { if (this.K !== K) return; radio.prijmi(kto, o && o.zakaz() ? `Vlak ${v}, rozumiem. Pripravte rušeň, návestidlo dostanete v čase odchodu.` : `Vlak ${v}, jazda povolená, staviam vlakovú cestu. Sledujte návestidlo.`); this.odp = 1; }, 2300); this.odp = 0;
  }
  /** klik na prvok v kabíne; true = vybavené tu */
  klik(id) {
    const k = this.k; if (!k) return false; if (id === 'mikro' || id === 'telefon') id = 'vysiel'; const i = this.K.findIndex((q) => q.prvok === id && q.druh !== 'odchod'); if (i < 0 || (i === this.i && k.druh === 'brzda')) return false;
    if (i === this.i) { this.spusti(); return true; } if (i < this.i) return !/^(svetla|vysiel|brzda|smer|hvzap)$/.test(id); this.najprv(); return true;
  }
  /** hráč skúsil niečo, čo ešte nejde: povie, čo treba skôr */
  najprv(co = 'Toto sa ešte zapnúť nedá.') { const t = performance.now(); if (t - (this.tN || 0) < 1500) return; this.tN = t; this.h.snd.click(0.2); this.h.toast(co + ' Najprv: <b>' + this.h.esc(this.k.nazov) + '</b>.' + (this.bezi ? ' Chvíľu počkaj, krok sa práve dokončuje.' : this.k.prvok ? ' Označuje to oranžový krúžok.' : '')); }
  /** klávesy, ktoré majú pri spúšťaní iný význam */
  klaves(a) { const k = this.k; if (!k) return false; if (a === 'radio' && k.druh === 'vysielacka') { this.spusti(); return true; } if (a === 'rev') { if (k.druh === 'smer' && !this.bezi) this.spusti(); else if (this.h.S.rev) return false; /* páka smeru je už zaradená, do prvého rozbehnutia si vodič môže vybrať aj cúvanie */ else this.najprv(); return true; } if (a === 'light' && !this.h.S.riad) { this.najprv(); return true; } return false; }
  get kompresor() { const k = this.k; return !!k && k.druh === 'kompresor' && this.bezi; }
  /** hlasitosť strojov: vypnutý rušeň je tichý */
  get hluk() { const { S } = this.h; return S.start ? (S.vent || (S.hv && this.K && this.K.some((q) => q.druh === 'motor')) ? 1 : S.hv ? 0.4 : 0.03) : 1; }
  krok(dt) {
    const { S, snd } = this.h; if (S.zbv === undefined || !(dt > 0)) return; /* záporný krok času nesmie spustiť zberač */ const z = S.zbv; S.zbv = Math.max(0, Math.min(1, z + (S.zb ? dt / 5.5 : -dt / 4))); if (z < 1 && S.zbv === 1) snd.hit(0.2, 140); if (z > 0 && S.zbv === 0) snd.hit(0.3, 70);
    if (this.spec && !this.spec().electric) S.zb = S.zbv = 1; /* naftový motor od zberača nezávisí */ else if (S.zbv < 0.98 && S.hv) { S.hv = false; S.power = 0; snd.hit(0.4, 90); if (!S.start) this.h.toast('Zberač je dole, hlavný vypínač sa vypol a motory nemajú ťah. Zdvihni zberač a vypínač znova zapni.', 'bad'); }
    const k = this.k; if (!k) { this.r.hidden = true; if (this.druha) this.poNakladke(); if (this.prist && !this.k) this.nap.krok(dt); return; } const cas = k.cas || 0.6, d = k.druh; if (this.bezi) this.t += dt;
    if (d !== 'odchod') { if (S.power > 0) { S.power = 0; this.najprv('Ťah sa ešte pridať nedá.'); } if (S.brake < 3) S.brake = 3; }
    if ((d === 'navestidlo' || d === 'cakaj') && !this.bezi) { this.bezi = true; this.t = 0; }
    let p = this.bezi ? Math.min(1, this.t / cas) : 0, hot = this.bezi && this.t >= cas; if (d === 'zberac') { p = S.zbv; hot = S.zbv >= 1; } else if (d === 'vysielacka') hot = this.bezi && !!this.odp; else if (d === 'kompresor') { if (this.bezi) S.vzd = Math.min(this.tl, S.vzd + dt * this.tl * 0.45 / cas); p = this.bezi ? S.vzd / this.tl : 0; hot = S.vzd >= this.tl - 0.01; } else if (d === 'svetla' && S.light && !this.bezi) this.bezi = true; else if (d === 'brzda') { p = Math.min(1, S.cyl / 2); hot = S.brake >= 5 && S.cyl >= 1.95; }
    else if (d === 'odchod') { const on = this.h.online(), v = Math.abs(S.v); hot = S.brake < 0.5 && ((S.power > 0 && (v > 0.1 || !(on && on.zakaz()))) || v > 1.5); p = 0; /* vlak sa už hýbe: krok je splnený aj pri nakládke, posune či pred návestidlom Stoj, kde povolenie na odchod nie je */ }
    if (d === 'navestidlo' && hot) { S.start.povol = 1; snd.beep(1500, 0.12, 0.1); } this.q('u').style.width = Math.round(p * 100) + '%'; this.terc(k); if (hot) this.dalej(); else this.rada();
  }
  /** krúžok na prvku, ktorý treba použiť; mimo obrazovky ukazuje smer na okraji */
  terc(k) {
    const { S, cam } = this.h, prv = this.nap.prv(), id = k.druh === 'odchod' ? (S.brake > 0 || S.emerg ? 'brzda' : 'tah') : k.prvok, p = prv && id && prv.miesto(id, this.v); if (!p || S.view !== 0 || this.bezi || !S.run || S.sit < 0) { this.r.hidden = true; return; }
    const v = p.project(cam), W = this.app.clientWidth, H = this.app.clientHeight, zad = v.z > 1; let x = (v.x * (zad ? -1 : 1) + 1) / 2 * W, y = (1 - v.y * (zad ? -1 : 1)) / 2 * H; const o = 30, mimo = zad || x < o || y < o || x > W - o || y > H - o; x = Math.max(o, Math.min(W - o, x)); y = Math.max(o, Math.min(H - o, y)); this.r.hidden = false; this.r.classList.toggle('mimo', mimo); this.r.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  }
}
/** popis spúšťania do depa */
export const postupHtml = (m, esc) => (m.start && m.start.length ? `<details class="dp-st"><summary>Ako sa spúšťa (${m.start.length} krokov)</summary><ol>${m.start.map((k) => `<li><b>${esc(k.nazov)}</b><span>${esc(k.popis)}</span></li>`).join('')}</ol></details>` : '');
