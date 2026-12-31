// Poruchy zo zanedbania: keď je časť vlaku opotrebovaná na 60 % a viac, môže počas jazdy online vypovedať. Rušňovodič zastaví, privolá servisáka,
// ten ju na mieste provizórne opraví, alebo vlak odtiahne iný rušeň do depa. Cenu a stav zapisuje server (includes/opotrebenie.php).
import { Zasah } from './zasah.js';
import { Odtah } from './odtah.js';
import { Nahradny } from './nahradny.js';
import { opotrebenie } from './moje.js';
import { suma } from './misie.js';

/** kľúč = poradie časti v src/stav.js */
export const ZANEDBANE = {
  0: { n: 'Zadiera sa ložisko podvozka', t: 'Snímač hlási horúce ložisko. Nechoď rýchlejšie než 40 km/h, inak sa vlak zastaví sám.', r: 'ložisko' },
  1: { n: 'Brzdy slabnú', t: 'Zdrže sú zodreté a vlak brzdí len na polovicu. Brzdi oveľa skôr.', r: 'brzdy' },
  2: { n: 'Motor stráca výkon', t: 'Motor je zanedbaný, použiť sa dajú len prvé tri stupne ťahu.', r: 'motor' },
  3: { n: 'Vypadla elektrina', t: 'Zoslabnutá izolácia spôsobila skrat, rušeň je bez prúdu a vlak len dobieha.', r: 'elektrinu' },
};
const OD = 6000, PRACA = 26, POKOJ = 45, SANCA = 0.035; // od akého opotrebenia, sekundy práce servisáka, km pokoja po oprave, šanca na km pri úplnom opotrebení

export class Zanedbane {
  /** h = { ob() = obtiažnosť misie alebo '', app, S, snd, esc, toast, radio(kto, text), rusen(), kody() → kódy vlaku, zap(), zas = údaje pre Zasah, neh, telo() → skupina rušňa, net, brzda(k) = účinnosť bŕzd, api(telo), prijmi(vozidlo), profil(p), odtiahni(kód) = koniec jazdy a otvorí depo, tah = údaje pre Odtah, osoby() = veziem cestujúcich?, vagon() = ľudia vo vozni s hráčom } */
  constructor(h) { this.h = h; this.d = null; this.T = 0; this.km = 0; this.dal = 6; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-zan'; E.dataset.d = 'chyba'; E.hidden = true; E.dataset.s = 'zle'; E.setAttribute('role', 'status'); h.app.append(E); E.addEventListener('click', (e) => { const b = e.target.closest('[data-z]'); if (!b) return; b.blur(); if (b.dataset.z === 'servis') this.zavolaj(); else if (b.dataset.z === 'preskoc') this.od && this.od.koniec(); else if (b.dataset.z === 'prestup') this.presli(1); else this.odtiahni(b); }); this.od = null; }
  reset() { if (this.nah) { this.nah.reset(); this.nah = null; } this.caka = this.presi = 0; if (this.od) { this.od.reset(); this.od = null; } if (this.ev) { this.ev.reset(); this.ev = null; } this.stoj = 0; if (this.z) { this.z.reset(); this.z = null; } this.koniecPoruchy(); this.el.hidden = true; this.el.innerHTML = this.H = ''; }
  koniecPoruchy() { this.stoj = 0; if (this.d === null) return; this.h.brzda(1); if (this.d === 3) this.h.S.hv = true; this.d = null; this.stav = ''; this.dal = POKOJ; }
  /** najhoršia časť rušňa, pri brzdách a podvozku celého vlaku: [časť, opotrebenie] alebo null */
  najhorsia() { let n = null; this.h.kody().forEach((k, i) => { const o = opotrebenie(k); for (const c of i ? [0, 1] : [0, 1, 2, 3]) if (o[c] >= OD && (!n || o[c] > n[1])) n = [c, o[c], k]; }); return n; }
  zacni(c, o, kod, vl = null) { /* vl = { n, t }: vlastný názov a opis, keď porucha nevznikla zo zanedbania */
    this.vl = vl; this.d = c; this.o = o; this.kod = kod; this.stav = 'ide'; this.rych = 0; const p = this.p, { S, snd } = this.h; if (c === 1) this.h.brzda(0.5); if (c === 3) { S.power = 0; S.hv = false; snd.hit(0.4, 80); } snd.beep(720, 0.4, 0.1); setTimeout(() => snd.beep(720, 0.4, 0.1), 600); this.h.toast(`<b>${p.n}.</b> ${vl ? 'Zastav a privolaj servis.' : 'Takto to dopadne, keď sa vlak neopravuje.'}`, 'bad'); this.kresli();
  }
  get p() { return this.vl || ZANEDBANE[this.d]; }
  /** servisák príde autom k rušňu */
  zavolaj() {
    const { S, h } = { S: this.h.S, h: this.h }; if (this.stav !== 'ide' || Math.abs(S.v) > 0.05) return; this.stav = 'cesta'; this.g = 0; this.odC = this.T; h.radio('Servis', 'Vlak máme na mape, technik vyráža. Zostaňte stáť.'); const G = h.telo(); G.updateWorldMatrix(true, false);
    const m = (s) => { let n = 0; for (const o of [3, 5, 8]) { const p = G.localToWorld(G.position.clone().set(s * o, 0, 0)); n += Math.min(8, h.net.near(p.x, p.z, 8)) - Math.min(4, Math.abs(h.zas.ces.zem(p.x, p.z, G.position.y - 0.8) - G.position.y + 0.8)) * 0.8; } return n; }, d = { w: { G }, s: m(1) >= m(-1) ? 1 : -1, z: this.d === 0 ? 3.6 : -1.5, sch: 1.5, F: 1.2, nad: true };
    this.z = new Zasah({ ...h.zas, mimo: 1, ine: () => h.neh.miesta(this.z) }); this.z.prid('servis', -1, 'servis', d); this.kresli();
  }
  async hotovo() {
    const h = this.h, c = this.d; this.stav = 'zapis'; let r = null; try { r = await h.api({ akcia: 'servisak', kod: this.kod, rus: this.kod === h.rusen() ? 1 : 0, cast: c }); } catch (e) { h.toast(h.esc(e.message), 'bad'); } if (this.d === null) return; if (this.z) this.z.odidi(false);
    if (r && r.ok === 0) { this.stav = 'nejde'; h.radio('Servis', 'Toto na trati neopravím, vlak musí do depa. Posielam po vás iný rušeň.'); if (h.osoby()) this.evakuuj(); return this.kresli(); }
    if (r && r.vozidlo) h.prijmi(r.vozidlo); if (r && r.profil) h.profil(r.profil); this.koniecPoruchy(); this.el.hidden = true; h.snd.beep(990, 0.2); h.radio('Servis', 'Hotovo, ale je to len provizórna oprava. Dajte vlak čo najskôr do depa.'); h.toast('<b>Technik poruchu odstránil.</b>' + (r && r.eur ? ` Zaplatil si ${suma(r.eur)}.` : '') + ' Poriadnu opravu urob v depe.', 'ok');
  }
  async odtiahni(b) {
    const h = this.h; if (Math.abs(h.S.v) > 0.05) return h.toast('Najprv zastav.'); if (b && !b.dataset.iste) { b.dataset.iste = 1; b.textContent = 'Naozaj? Jazda sa skončí'; return; } if (this.stav === 'odtah') return; this.stav = 'odtah'; const kod = this.kod; let r = null; try { r = await h.api({ akcia: 'odtah' }); } catch (e) { this.stav = 'nejde'; this.kresli(); return h.toast(h.esc(e.message), 'bad'); }
    if (r.profil) h.profil(r.profil); const hot = () => { this.od = null; this.reset(); h.odtiahni(kod); h.toast(`Vlak odtiahol iný rušeň do depa.${r.eur ? ` Odtiahnutie stálo ${suma(r.eur)}.` : ''} Tu ho môžeš opraviť.`, ''); };
    this.od = new Odtah({ ...h.tah, S: h.S, snd: h.snd, hotovo: hot }); if (!this.od.start()) return hot(); this.stav = 'tahaju'; if (this.z) this.z.odidi(false); h.radio('Výpravca', 'Po váš vlak ide iný rušeň. Zostaňte stáť, posunovač ho zavesí.'); this.kresli();
  }
  /** cestujúcich vyvedú hasiči na bezpečné miesto vedľa trate */
  evakuuj() { const h = this.h; if (this.ev) return; h.radio('Sprievodca', 'Rozumiem. Cestujúcich s hasičmi vyvedieme z vlaku a prestúpia do náhradného.'); this.ev = new Zasah({ ...h.zas, mimo: 1, ine: () => h.neh.miesta(this.ev) }); this.ev.prid('hasici', -1, 'evak'); this.caka = 1; }
  /** cestujúci sú preč z trate; skok = hráč nechcel čakať */
  presli(skok) { const h = this.h; if (!this.caka) return; this.caka = 0; this.presi = 1; if (skok) { h.tah.vyprazdni(1); if (this.nah) { this.nah.reset(); this.nah = null; } if (this.ev) { this.ev.reset(); this.ev = null; } } this.kresli(); }
  /** keď sú ľudia vonku, príde po nich motorový vozeň; bez voľnej koľaje pred vlakom počkajú pri trati */
  nahradny() {
    const h = this.h; this.nah = new Nahradny({ ...h.tah, rusen: h.tah.motorak, S: h.S, snd: h.snd, ev: this.ev, nastupili: () => h.radio('Sprievodca', 'Všetci cestujúci sú v náhradnom vlaku, odchádzajú. Ďakujem za pomoc.'), hotovo: () => { this.nah = null; this.presli(0); } });
    if (this.nah.start()) h.radio('Výpravca', 'Náhradný vlak je na ceste, príde po vašej koľaji. Zostaňte stáť.'); else { this.nah = null; this.caka = 0; this.kresli(); }
  }
  /** vlak s cestujúcimi stojí na trati: sprievodca hlási, ako to vyzerá vo vozňoch */
  vlude(dt, v) { const h = this.h; if (this.presi || this.ev || v > 0.05 || !h.osoby()) return; const p = this.stoj || 0, n = (this.stoj = p + dt), cez = (t) => p < t && n >= t; if (cez(9)) { h.radio('Sprievodca', 'Cestujúcim som oznámil, že máme poruchu a chvíľu budeme stáť. Zatiaľ sú pokojní.'); h.vagon().porucha(); } else if (cez(55)) h.radio('Sprievodca', 'Ľudia sa pýtajú, kedy pôjdeme, a volajú domov. Roznášam vodu a zapisujem prípoje.'); else if (cez(130)) h.radio('Sprievodca', 'Už sú nervózni, najmä tí, čo prestupujú. Dajte vedieť, hneď ako budete vedieť viac.'); }
  krok(dt) {
    this.T += dt; const { S, h } = { S: this.h.S, h: this.h }, v = Math.abs(S.v); if (this.z) { this.z.krok(dt); if (!this.z.G) this.z = null; } if (this.ev) { this.ev.krok(dt); if (!this.ev.G) this.ev = null; } if (!S.run || S.sleduj || S.havaria) { if (this.d !== null || this.z) this.reset(); return; }
    if (this.d === null && h.ob && h.ob()) { if (S.zanLos && h.zap()) { const L = S.zanLos; S.zanLos = null; this.zacni(...L); } return; } // misia s obtiažnosťou: o poruche rozhoduje jeden žreb v src/poruchy.js
    if (this.d === null) { this.km += v * dt / 1000; if (this.km < 1) return; this.km -= 1; if ((this.dal -= 1) > 0 || v < 8 || !h.zap()) return; const n = this.najhorsia(); if (n && Math.random() < SANCA * Math.max(0.25, (n[1] - OD) / (1e4 - OD))) this.zacni(...n); return; }
    this.vlude(dt, v); if (this.caka) { if (!this.ev) this.presli(0); else if (this.nah) this.nah.krok(dt); else if (this.ev.namieste) this.nahradny(); } if (this.od) { this.od.krok(dt); if (!this.od) return; }
    if (this.d === 3) { S.power = 0; S.hv = false; } if (this.d === 2 && S.power > 3) S.power = 3;
    if (this.d === 0 && this.stav === 'ide') { this.rych = Math.max(0, this.rych + (v * 3.6 > 42 ? dt : -dt * 0.5)); if (this.rych > 25) { S.emerg = true; S.brake = 10; S.power = 0; if (!this.blok) { this.blok = 1; h.toast('Ložisko sa prehrialo a ochrana vlak zastavuje.', 'bad'); } if (v < 0.05) this.rych = 24; } else this.blok = 0; }
    if (this.stav === 'cesta' || this.stav === 'praca') { if (v > 0.6) { if (this.z) this.z.odidi(false); this.stav = 'ide'; this.g = 0; h.toast('Vlak sa pohol, technik odišiel.', 'bad'); } else if (this.stav === 'cesta' && ((this.z && this.z.namieste) || this.T - this.odC > 35)) this.stav = 'praca'; else if (this.stav === 'praca' && (this.g += dt) > PRACA) this.hotovo(); }
    if ((this.tK = (this.tK || 0) - dt) <= 0) { this.tK = 0.3; this.kresli(); }
  }
  kresli() {
    const p = this.p, E = this.el; if (!p) return; const st = Math.abs(this.h.S.v) < 0.05, B = (servis) => `<div class="tl">${servis ? `<button type="button" class="main" data-z="servis"${st ? '' : ' disabled'}>Privolať servis</button>` : ''}<button type="button" ${servis ? '' : 'class="main" '}data-z="odtah"${st ? '' : ' disabled'}>Dať odtiahnuť do depa</button></div>`;
    const H = `<div class="dr">Porucha</div><div class="hl"><b>${p.n}</b></div>` + (this.stav === 'ide' ? `<p>${p.t}${st ? '' : ' Zastav a privolaj servis.'}</p>${B(1)}` : this.stav === 'cesta' ? '<p>Technik je na ceste. Stoj a počkaj.</p>' : this.stav === 'praca' ? `<p>Technik opravuje ${p.r}. Stoj.</p><i><u style="width:${Math.min(100, Math.round(this.g / PRACA * 20) * 5)}%"></u></i>` : this.stav === 'nejde' && this.caka ? `<p>${{ ide: 'Cestujúci vystupujú, po trati ide náhradný vlak.', prestup: 'Cestujúci prestupujú do náhradného vlaku.', zavri: 'Všetci nastúpili, náhradný vlak odchádza.', odchod: 'Všetci nastúpili, náhradný vlak odchádza.' }[this.nah ? this.nah.f : ''] || 'Hasiči idú vyviesť cestujúcich z vlaku.'} Stoj.</p><div class="tl"><button type="button" data-z="prestup">Preskočiť prestup</button></div>` : this.stav === 'nejde' ? `<p>Na trati sa to opraviť nedá. Vlak odtiahne iný rušeň, jazda sa tým skončí.</p>${B(0)}` : this.stav === 'tahaju' ? '<p>Po vlak prišiel iný rušeň, posunovač ho zavesí a odtiahne vás do depa.</p><div class="tl"><button type="button" data-z="preskoc">Preskočiť</button></div>' : '<p>Chvíľu počkaj…</p>');
    E.hidden = false; if (H !== this.H) { if (E.querySelector('[data-iste]') && (this.stav === 'ide' || this.stav === 'nejde') && !this.caka && st) return; this.H = H; E.innerHTML = H; }
  }
}
