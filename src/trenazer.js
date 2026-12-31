// Cvičné jazdenie: krátke cvičenia v kabíne (ovládače, rozjazd, presné zastavenie, skúška brzdy, príkaz Stoj; na parnom rušni obsluha kotla, príprava na odchod a jazda). Spúšťa sa z učebnice. Na skúšku netreba, no patrí k celému výcviku, za ktorý je cvičný rušeň.
// Jazdí sa cvičným vlakom bez ostatnej premávky; najlepší výsledok si pamätá účet (akcia cvicenie v includes/vycvik.php).
import { dotyk } from './telefon.js';
import { brzdna } from './navod.js';
import { CVICENIA, CVICENIA_P, hviezdy } from './vycvik.js';
import { PARA, MAXT } from './kotol.js';

const JAZDA_P = 180; // s jazdy pod parou
const zoz = (id) => (CVICENIA_P.some((q) => q[0] === id) ? CVICENIA_P : CVICENIA), c1 = (x) => x.toFixed(1).replace('.', ','), pc = (x) => Math.round(x * 100) + ' %';
const DO = 40, STOJ_M = 700; // m: ako ďaleko od miesta sa zastavenie ešte ráta; ako ďaleko je prekážka pri príkaze Stoj
const mm = (d) => `${Math.round(Math.abs(d))} m`, sek = (t) => t.toFixed(1).replace('.', ',') + ' s';

export class Trenazer {
  /** h = { app, S, I, net, vlak, skBrzdy, radio(kto, text), klaves(id), priprav() → sľub, že cvičný vlak stojí v stanici, vrat() → pôvodný vlak a stanica, postav(poloha čela), smie() → '' alebo prečo nie, ucebnica(), uloz(cvičenie, hviezdičky) → sľub; 0 = začiatok, huka() → či práve húka, ukaz(prvok) → krúžok na prvku v kabíne, vráti, kde prvok je; priprav(zapni, para), para = cvičí sa na parnom rušni } */
  constructor(h) {
    this.h = h; this.on = false; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-tre'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E);
    E.addEventListener('click', (e) => { const b = e.target.closest('[data-t]'); if (!b) return; b.blur(); if (b.dataset.t === 'von') this.koniec(true); else this.zacni(b.dataset.t); });
  }
  smie() { return this.h.smie(); }
  kl(id, t) { return dotyk ? t : `klávesom ${this.h.klaves(id)}`; }
  /** z učebnice */
  async spusti(id) { if (this.on || this.caka || this.h.smie()) return; this.caka = true; this.id = ''; try { this.para = zoz(id) === CVICENIA_P; if (await this.h.priprav(() => { this.on = true; }, this.para)) this.zacni(id); else { this.on = false; this.h.vrat(); } } finally { this.caka = false; } }
  zacni(id) {
    const { S, I, net, vlak, skBrzdy } = this.h; this.id = id; this.H = ''; this.t = this.stoji = this.drzi = this.pov = 0; this.chyby = []; this.vysl = null; this.d = this.t0 = this.rea = null; this.h.postav(); S.emerg = false; this.h.uloz(id, 0); PARA.rucne = this.para ? 1 : 0; this.cas = this.ventil = 0; this.d0 = S.dist; this.p0 = 0; this.tP = -9; this.nP = 0; this.fb = ''; this.o0 = null; this.pauza = 0; this.ins = ''; this.insQ = []; this.nes = 0;
    if (id !== 'b') skBrzdy.ma = 0;
    if (id === 'z') {
      const M = 1000, L = net.ahead(vlak.H, -1, M), p = L[L.length - 1], z = Math.min(M, p.d0 + p.len) - 1, k = I.kn ? I.kn.d - 5 : 100; // bez konca nástupišťa sa stojí 100 m za stredom stanice
      const q = L.find((x) => x.d0 + x.len >= z); this.h.postav({ e: q.e, s: q.from + q.sign * (z - q.d0), d: -q.sign }); S.stopped = -1; skBrzdy.ma = 0; this.d = z + k; this.d0 = S.dist; this.rozbehni(50, 0);
    } else if (id === 's') { this.rozbehni(60, 2); this.kedy = 7 + Math.random() * 8; } else if (id === 'b') { S.brake = S.cyl = 0; }
    else if (id === 'k') this.kotol(11, 0.55, 0.5); else if (id === 'p') { this.kotol(9.5, 0.3, 0.3); S.brake = 8; } else if (id === 'j') { this.kotol(10, 0.42, 0.35); this.rozbehni(35, 4); }
    this.krok(0);
  }
  kotol(tlak, voda, ohen) { Object.assign(PARA, { tlak, voda, ohen, uhlie: 1, nadrz: 1, prik: 0, nap: 0, otv: 0, dvere: 0, sam: 0 }); this.ok = 0; }
  rozbehni(kmh, tah) { const { S } = this.h; S.v = kmh / 3.6; S.brake = S.cyl = 0; S.power = tah; S.tract = tah / 10; this.p0 = tah; }
  chyba(t) { if (!this.chyby.includes(t)) { this.chyby.push(t); this.rada(t); } }
  /** inštruktor hneď napíše, čo je zle; hláška svieti 9 s pod pokynom */
  rada(t) { if (this.ins) { this.insQ.push(t); return; } this.ins = t; this.insT = 9; this.ukazRadu(); }
  ukazRadu() { const E = this.el.querySelector('[data-ins]'); if (!E) return; E.hidden = !this.ins; E.lastChild.textContent = this.ins || ''; }
  hotovo(n, veta) {
    n = Math.max(0, n); this.vysl = { n, veta }; if (n) this.h.uloz(this.id, n);
    const Z = zoz(this.id), i = Z.findIndex((q) => q[0] === this.id), dal = Z[i + 1]; this.el.dataset.s = n ? 'ok' : 'zle'; this.el.hidden = false; this.H = '';
    this.el.innerHTML = `<div class="hl"><b>${Z[i][1]}: ${n ? 'zvládnuté' : 'skús to znova'}</b><span class="hv" role="img" aria-label="${n} z 3 hviezdičiek">${hviezdy(n)}</span></div><p>${veta}</p>${this.chyby.length ? `<ul>${this.chyby.map((c) => `<li>${c}</li>`).join('')}</ul>` : ''}<div class="tl"><button type="button" data-t="${this.id}">Znova</button>${dal && n ? `<button type="button" class="main" data-t="${dal[0]}">Ďalšie: ${dal[1]}</button>` : ''}<button type="button" data-t="von">Späť do učebnice</button></div>`;
  }
  /** pokyn, druhý riadok, naliehavosť */
  pis(t, p = '', zle = 0) {
    const Z = zoz(this.id), i = Z.findIndex((q) => q[0] === this.id), H = t + p + zle; this.el.hidden = false; if (H === this.H) return; this.H = H; this.el.dataset.s = zle ? 'zle' : '';
    if (!this.el.querySelector('[data-co]')) this.el.innerHTML = `<div class="hl"><b></b><span></span></div><p class="co" data-co></p><p data-pp></p><p class="ins" data-ins hidden><b>Inštruktor: </b><span></span></p><div class="tl"><button type="button" data-t="von">Späť do učebnice</button></div>`;
    const q = (s) => this.el.querySelector(s); q('b').textContent = Z[i][1]; q('.hl span').textContent = `cvičenie ${i + 1} z ${Z.length}`; q('[data-co]').textContent = t; q('[data-pp]').textContent = p; this.ukazRadu();
  }
  /** okno preč, pôvodný vlak späť; ucebnica = hneď ju aj otvoriť */
  koniec(ucebnica) { if (!this.on) return; this.on = false; PARA.rucne = 0; this.el.hidden = true; this.el.innerHTML = this.H = ''; this.h.skBrzdy.reset(); this.h.vrat(); if (ucebnica) this.h.ucebnica(this.para ? 'p' : 'r'); }
  krok(dt) {
    if (!this.on || !this.id) return; const { S } = this.h; if (!S.run) return this.koniec(false); if (S.havaria) { this.el.hidden = true; return; }
    if (this.vysl) return; if (this.ins && (this.insT -= dt) <= (this.insQ.length ? 4 : 0)) { this.ins = ''; if (this.insQ.length) this.rada(this.insQ.shift()); else this.ukazRadu(); } this.t += dt; const v = Math.abs(S.v) * 3.6; this.stoji = v < 0.2 ? this.stoji + dt : 0; this['k_' + this.id](dt, v, S.dist - this.d0);
  }
  /** prehliadka ovládačov: každý krok čaká, kým hráč ovládač naozaj použije */
  k_o(dt, v) {
    const { S } = this.h, f = 'Prepínač je na pulte, ťukni naň. Názov prvku sa ukáže nad prstom.', K = [
      ['Prepni svetlá', 'light', '', f, () => S.light !== this.o0.light], ['Pusti stierače', 'wiper', '', f, () => (S.stier || 0) !== this.o0.stier], ['Zahúkaj', 'horn', 'tlačidlom húkačky', 'Húka sa pred priecestím a keď je niekto na trati.', () => this.h.huka()],
      ['Povoľ brzdu', 'up', 'ľavou pákou nadol', 'Páka brzdy musí byť celkom dole, na nule.', () => !S.emerg && S.brake === 0], ['Pridaj ťah aspoň na druhý stupeň', 'up', 'pravou pákou nahor', 'Vlak sa o chvíľu pohne.', () => S.power >= 2], ['Uber ťah na nulu', 'down', 'pravou pákou nadol', 'Vlak ide zotrvačnosťou ďalej.', () => S.power === 0],
      ['Zabrzdi a zastav', 'down', 'ľavou pákou nahor', 'Drž brzdu, kým vlak nestojí.', () => S.brake > 0 && v < 0.2], ['Použi rýchlobrzdu', 'emerg', 'červeným tlačidlom Rýchlobrzda', 'V núdzi zastaví vlak najrýchlejšie.', () => S.emerg], ['Povoľ rýchlobrzdu', 'emerg', 'tým istým tlačidlom', 'Potom ešte treba povoliť brzdu ako na začiatku.', () => !S.emerg]];
    if (!this.o0) { this.o0 = { light: S.light, stier: S.stier || 0 }; this.ok = 0; } if (this.pauza > 0) { this.pauza -= dt; return; }
    if (K[this.ok][4]()) { this.ok++; this.pauza = 0.7; if (this.ok === K.length) return this.hotovo(this.t <= 60 ? 3 : this.t <= 120 ? 2 : 1, `Základné ovládače poznáš. Trvalo ti to ${Math.round(this.t)} s, tri hviezdičky sú do minúty.`); }
    const [n, id, t, p] = K[this.ok]; this.pis(`${n}${dotyk ? (t ? ' ' + t : '') : ' klávesom ' + this.h.klaves(id)}.`, `${dotyk || p !== f ? p : 'Alebo klikni na prepínač na pulte.'} Krok ${this.ok + 1} z ${K.length}.`);
  }
  k_r(dt, v) {
    const { S } = this.h; if (S.power > this.p0) { this.nP = this.t - this.tP < 1.5 ? this.nP + S.power - this.p0 : S.power - this.p0; this.tP = this.t; if (this.nP > 3) this.chyba('Ťah si pridal priveľmi naraz. Pridávaj po jednom stupni a chvíľu počkaj, inak vlakom trhne.'); } this.p0 = S.power;
    if (S.power > 0 && S.cyl > 1) this.chyba('Ťah si pridal, kým vlak ešte brzdil. Najprv počkaj, kým sa brzda uvoľní.'); if (v > 45) this.chyba('Prekročil si 45 km/h. Uber ťah skôr, vlak chvíľu zrýchľuje aj po ubratí.');
    this.drzi = v >= 36 && v <= 45 ? this.drzi + dt : 0; if (this.drzi > 8) return this.hotovo(3 - this.chyby.length, this.chyby.length ? 'Vlak si rozbehol. Nabudúce si daj pozor na toto:' : 'Vlak sa pohol plynule a rýchlosť si udržal.');
    const W = this.kl('up', 'pákou'); if (S.emerg || S.brake > 0) return this.pis(`Odbrzdi vlak ${W}, až na nulu.`, 'Ťah zatiaľ nepridávaj.'); if (S.cyl > 0.3 && v < 1) return this.pis('Počkaj, kým sa brzda uvoľní.', 'Vzduch z brzdových valcov odchádza niekoľko sekúnd.');
    if (v < 1) return this.pis(S.power ? 'Vlak sa pohýna. Ak stojí, pridaj ešte stupeň.' : `Pridaj ťah ${W}, po jednom stupni.`, 'Medzi stupňami chvíľu počkaj.'); if (v < 36) return this.pis('Zrýchľuj na 40 km/h.', v > 28 ? `Už uberaj ťah ${this.kl('down', 'pákou')}, vlak má zotrvačnosť.` : 'Pridávaj po stupňoch.');
    this.pis(v > 45 ? 'Spomaľ na 40 km/h.' : `Drž 40 km/h ešte ${Math.max(1, Math.ceil(8 - this.drzi))} s.`, 'Ťah nechaj len taký, aby vlak nespomaľoval.', v > 45);
  }
  k_z(dt, v, m) {
    const { S } = this.h, d = this.d - m; if (S.emerg) this.chyba('Použil si rýchlobrzdu. V stanici sa brzdí prevádzkovou brzdou, cestujúci stoja pri dverách.');
    if (d < -DO) return this.hotovo(0, `Miesto zastavenia si prešiel o viac ako ${DO} metrov. Začni brzdiť skôr.`);
    if (this.stoji > 2 && d <= DO) { const o = Math.abs(d), n = o <= 5 ? 3 : o <= 15 ? 2 : 1; return this.hotovo(Math.max(1, n - this.chyby.length), o < 1 ? 'Zastavil si presne na mieste.' : `Zastavil si ${mm(d)} ${d > 0 ? 'pred miestom' : 'za miestom'}. Tri hviezdičky sú do 5 metrov.`); }
    this.nes = v > 20 && S.brake < 0.5 && d < brzdna(v / 3.6, 0, 0, this.h.brz()) * 0.8 ? this.nes + dt : 0; if (this.nes > 1 && !this.ins) this.rada(`Brzdíš neskoro. Z rýchlosti ${Math.round(v)} km/h potrebuje vlak na pokojné zastavenie asi ${Math.round(brzdna(v / 3.6, 0, 0, this.h.brz()) / 10) * 10} m.`); const br = d < brzdna(v / 3.6, 0, 0, this.h.brz()) * (S.brake > 0.5 ? 1.7 : 1), p = `Ostáva ${d > 0 ? mm(d) : '0 m'}, ideš ${Math.round(v)} km/h.`;
    if (this.stoji > 1) return this.pis('Stojíš priskoro, popojdi bližšie.', p); this.pis(br ? (S.brake > 0 && v < 15 ? 'Dobrzďuj jemne, brzdu po troche povoľuj.' : `Brzdi ${this.kl('down', 'pákou Brzda')}, po stupňoch.`) : 'Choď do stanice a priprav sa brzdiť.', p + ' Zastav 5 m pred koncom nástupišťa.');
  }
  k_b(dt) {
    const B = this.h.skBrzdy, f = B.f; if (f === 'zabrzdi' || f === 'odbrzdi') this.pov += dt;
    if (f === 'dobre') { B.odstup(); return this.hotovo(this.pov <= 12 ? 3 : this.pov <= 30 ? 2 : 1, `Brzda je v poriadku. Vozmajster na teba čakal spolu ${Math.round(this.pov)} s, tri hviezdičky sú do 12 s.`); }
    if ((this.fb && (!f || f === 'von')) || (!f && Math.abs(this.h.S.v) > 0.3)) return this.hotovo(0, 'Skúška sa prerušila. Počas skúšky musí vlak stáť a okno skúšky sa nezatvára.');
    this.fb = f || this.fb; if (f) this.el.hidden = true; else this.pis('Stoj, vozmajster prichádza k vlaku.', 'Čakaj na jeho pokyn vo vysielačke.');
  }
  k_s(dt, v, m) {
    const { S } = this.h;
    if (this.t0 === null) {
      this.kedy -= v > 45 ? dt : 0; if (this.kedy > 0) return this.pis(v > 45 ? 'Choď asi 60 km/h a počúvaj vysielačku.' : `Rozbehni sa na 60 km/h ${this.kl('up', 'pákou Ťah')}.`, 'Príkaz príde nečakane.');
      this.t0 = this.t; this.m0 = m; this.v0 = v; this.brz0 = S.brake; this.h.radio('Výpravca', 'Stoj! Všetky vlaky okamžite zastavte! Na trati je prekážka.');
    }
    if (this.rea === null && (S.emerg || (S.brake >= 8 && S.brake > this.brz0))) { this.rea = this.t - this.t0; if (!S.emerg) this.chyba('Brzdil si naplno, ale pri príkaze Stoj patrí rýchlobrzda.'); }
    const u = m - this.m0; if (u > STOJ_M) return this.hotovo(0, `Prešiel si ${STOJ_M} metrov a do prekážky by si narazil. Pri príkaze Stoj hneď použi rýchlobrzdu.`);
    if (this.stoji > 1) { const r = this.rea ?? 99; if (r > 4) this.chyba('Reaguj do 4 sekúnd, pri 60 km/h prejde vlak každú sekundu 17 metrov.'); return this.hotovo(Math.max(1, (r <= 2 ? 3 : r <= 4 ? 2 : 1) - (this.rea !== null && this.chyby.some((c) => c.startsWith('Brzdil')) ? 1 : 0)), `${this.rea === null ? 'Zastavil si bez rýchlobrzdy' : `Zareagoval si za ${sek(this.rea)}`} a z ${Math.round(this.v0)} km/h si zastavil na ${mm(u)}.`); }
    this.pis(this.rea === null ? `STOJ! Rýchlobrzda ${this.kl('emerg', 'tlačidlom Rýchlobrzda')}!` : 'Drž brzdu, kým vlak nezastaví.', `Od príkazu si prešiel ${mm(u)}.`, 1);
  }
  /** v kabíne ukáže krúžkom prvok a doplní, kde je; mimo kabíny povie, ako sa do nej vrátiť */
  prvok(co, id, p, zle = 0) { const k = this.h.ukaz(id), S = this.h.S; this.pis(S.view !== 0 ? `Vráť sa do kabíny${dotyk ? ' tlačidlom Pohľad' : ' klávesom C'}.` : `${co}${k ? ` (${k})` : ''}.`, p, zle); }
  /** poistné ventily: krátke odfúknutie sa toleruje, dlhšie je chyba */
  poistky(dt) { this.ventil = PARA.otv ? this.ventil + dt : this.ventil; if (this.ventil > 6) this.chyba('Poistné ventily dlho púšťali paru. Nad 12 barov už neprikladaj a pusti do kotla vodu, tá tlak zníži.'); }
  k_k(dt, v) {
    const { S } = this.h, P = PARA, kl = dotyk ? 'Ťukni' : 'Klikni', K = [
      [() => this.pis(`Zapískaj parnou píšťalou${dotyk ? ', tlačidlom húkačky' : ' klávesom ' + this.h.klaves('horn')}.`, 'Aj píšťala berie paru z kotla. Pred pohybom ňou upozorníš ľudí okolo.'), () => this.h.huka()],
      [() => this.prvok(`${kl} na dvierka ohniska`, 'ohen', `Priložíš uhlie. Oheň je teraz na ${pc(P.ohen)}.`), () => P.prik > 0],
      [() => this.pis('Počkaj, kým sa uhlie priloží.', 'Dvierka sú otvorené čo najkratšie, studený vzduch kotlu škodí.'), () => P.prik <= 0],
      [() => this.prvok(`${kl} na koliesko napájania kotla`, 'injektor', `Injektor ženie vodu z nádrže do kotla. Vo vodoznaku je ${pc(P.voda)}.`), () => P.nap > 0],
      [() => this.pis('Sleduj vodoznak a manometer.', `Voda stúpa, je na ${pc(P.voda)}. Studená voda zároveň uberá tlak, teraz je ${c1(P.tlak)} baru.`), () => P.nap < 9],
      [() => this.prvok(`${kl} na koliesko napájania ešte raz`, 'injektor', 'Prívod vody zastavíš, keď je vody dosť. Na 90 % je jej už priveľa.'), () => P.nap <= 0],
      [() => this.pis(`Povoľ brzdu ${this.kl('up', 'ľavou pákou nadol')}, až na nulu.`, 'Rozvod je už nastavený vpred.'), () => !S.emerg && S.brake === 0],
      [() => (S.view === 0 && this.h.ukaz('tah'), this.pis(`Otvor regulátor aspoň na druhý stupeň ${this.kl('up', 'pravou pákou nahor')}.`, 'Regulátor púšťa paru do valcov. Otváraj ho pomaly, inak sa kolesá prešmyknú.')), () => S.power >= 2 && v > 1],
      [() => this.pis(`Zavri regulátor ${this.kl('down', 'pravou pákou nadol')}.`, 'Para do valcov už nejde, rušeň ide zotrvačnosťou.'), () => S.power === 0],
      [() => this.pis(`Zabrzdi a zastav ${this.kl('down', 'ľavou pákou nahor')}.`, 'Aj parný rušeň brzdí vzduchom. Vyrába ho čerpadlo poháňané parou.'), () => S.brake > 0 && v < 0.2]];
    if (this.pauza > 0) { this.pauza -= dt; return; }
    if (K[this.ok][1]()) { this.ok++; this.pauza = 0.7; if (this.ok === K.length) return this.hotovo(this.t <= 100 ? 3 : this.t <= 200 ? 2 : 1, `Vieš, čím sa obsluhuje kotol. Trvalo ti to ${Math.round(this.t)} s, tri hviezdičky sú do 100 sekúnd.`); if (this.ok === 5 && P.nap <= 0) this.ok = 6; return; }
    K[this.ok][0]();
  }
  k_p(dt, v) {
    const { S } = this.h, P = PARA, T = P.tlak >= 11, V = P.voda >= 0.6, O = P.ohen >= 0.5; this.poistky(dt); if (P.voda > 0.9) this.chyba('Napustil si priveľa vody. Vysoká hladina sa s parou dostane do valcov a môže ich poškodiť.');
    if (v > 3) return this.hotovo(0, 'Rušeň sa pohol. Pri príprave kotla musí stáť zabrzdený.');
    if (T && V && O) return this.hotovo(Math.max(1, (this.t <= 110 ? 3 : this.t <= 180 ? 2 : 1) - this.chyby.length), `Kotol je pripravený za ${Math.round(this.t)} s: tlak ${c1(P.tlak)} baru, voda ${pc(P.voda)}. Tri hviezdičky sú do 110 sekúnd.`);
    const p = `Tlak ${c1(P.tlak)} z 11 barov, voda ${pc(P.voda)} zo 60 %, oheň ${pc(P.ohen)} z 50 %.`, kl = dotyk ? 'ťukni' : 'klikni';
    if (!V && P.nap <= 0) return this.prvok(`Doplň vodu, ${kl} na koliesko napájania`, 'injektor', p); if (P.ohen < 0.7 && P.prik <= 0 && P.tlak < 11.5) return this.prvok(`Prilož uhlie, ${kl} na dvierka ohniska`, 'ohen', p);
    this.pis(P.prik > 0 ? 'Uhlie sa prikladá.' : P.nap > 0 ? 'Voda tečie do kotla.' : 'Počkaj, tlak stúpa.', p);
  }
  k_j(dt, v) {
    const { S } = this.h, P = PARA, kl = dotyk ? 'ťukni' : 'klikni', ide = v >= 30 && v <= 45; if (ide) this.cas += dt; this.poistky(dt);
    if (P.tlak < 8) this.chyba('Tlak klesol pod 8 barov. Prikladaj skôr, kým je oheň ešte silný, a vodu nedopĺňaj pri slabom ohni.');
    if (P.voda < 0.3) this.chyba('Voda klesla pod 30 %. Strop ohniska musí byť stále pod vodou, inak sa prehreje.'); if (P.voda > 0.9) this.chyba('V kotle bolo priveľa vody. Voda by sa s parou dostala do valcov.');
    if (P.voda < 0.12) return this.hotovo(0, 'Voda klesla až na spodok vodoznaku. V skutočnosti by si musel zastaviť a uhasiť oheň.');
    if (v > 52) this.chyba('Prekročil si 50 km/h, viac rušeň 320.2 ísť nesmie.'); if (this.cas >= JAZDA_P) return this.hotovo(3 - this.chyby.length, this.chyby.length ? 'Tri minúty si prešiel. Nabudúce si daj pozor na toto:' : `Tri minúty bez chyby: tlak ${c1(P.tlak)} baru, voda ${pc(P.voda)}.`);
    if (this.stoji > 20) return this.hotovo(0, 'Rušeň zastal. Regulátor pridaj skôr, než stratíš rýchlosť.');
    const p = `Tlak ${c1(P.tlak)} baru, voda ${pc(P.voda)}, oheň ${pc(P.ohen)}. Ostáva ${Math.floor((JAZDA_P - this.cas) / 60)}:${String(Math.floor((JAZDA_P - this.cas) % 60)).padStart(2, '0')}.`;
    if (S.emerg || S.brake > 0) return this.pis(`Povoľ brzdu ${this.kl('up', 'ľavou pákou nadol')}.`, p); if (P.voda < 0.42 && P.nap <= 0) return this.prvok(`Doplň vodu, ${kl} na koliesko napájania`, 'injektor', p, P.voda < 0.34);
    if (P.tlak > MAXT - 0.7) return P.nap <= 0 && P.voda < 0.8 ? this.prvok(`Tlak je vysoký. Pusti do kotla vodu, ${kl} na koliesko napájania`, 'injektor', p) : this.pis('Tlak je vysoký, zatiaľ neprikladaj.', p); if (P.ohen < 0.45 && P.prik <= 0) return this.prvok(`Prilož uhlie, ${kl} na dvierka ohniska`, 'ohen', p, P.ohen < 0.3);
    this.pis(v < 30 ? `Pridaj paru ${this.kl('up', 'regulátorom')}, čas beží od 30 km/h.` : v > 45 ? `Uber paru ${this.kl('down', 'regulátorom')}, drž najviac 45 km/h.` : 'Dobre. Drž rýchlosť a sleduj vodoznak aj manometer.', p, v > 48);
  }
}
