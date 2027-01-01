// Nápoveda k rozjazdu: rušeň je spustený, ale vlak sa nepohne. Ukáže jeden najbližší krok a zvýrazní prvok v kabíne, po splnení ďalší.
// Používa okno a krúžok zo src/start.js. V náročnej misii len radí, inak krok na tlačidlo aj urobí.
import { dotyk } from './telefon.js';
import { PARA, priloz, tlakBar } from './kotol.js';

const NECINNY = 12, POKUS = 3, DOZVUK = 20; // sekundy: nový vlak bez pohybu, márny pokus o rozjazd, ako dlho po poslednom dotyku pák radiť

export class Rozjazd {
  /** st = Start; prístroje a prepínače sú v st.prist */
  constructor(st) { this.st = st; this.nova(); }
  nova() { this.schovaj(); this.d0 = null; this.vysiel = false; this.t = this.cin = 0; this.pokus = -99; this.stoj = 0; this.k = null; this.sk = ''; this.auto = 0; this.p = this.b = undefined; }
  kl(id, z) { const f = this.st.h.klaves; return `<b>${(f && f(id)) || z}</b>`; }
  prv() { const p = this.st.prist.h.poruchy; return p && p.h.prv; }
  /** najbližší krok: { id, prvok, n: názov, p: popis, urob() } alebo null; cakaj = nič netreba robiť */
  dalsi() {
    const { S } = this.st.h, pr = this.st.prist, P = pr.h.P(), el = this.st.spec().electric, C = this.st.h.cab(), ma = (id) => (C.prvky || []).some((q) => q.id === id), v = Math.abs(S.v) > 0.05, W = this.kl('up', 'W'), zap = () => { this.auto = 1; };
    if (el && S.bezN) return null; // bez správneho troleja sa nepôjde, hlási to hra zvlášť
    if (el && !S.zb) return { id: 'zberac', prvok: 'zberac', n: 'Zdvihni zberač', p: 'Rušeň nemá prúd z troleja.' + (ma('zberac') ? ' Klikni na označený prepínač.' : ''), urob: zap };
    if (el && S.zbv < 0.98) return { id: 'zbv', cakaj: 1, n: 'Zberač sa zdvíha', p: 'Chvíľu počkaj.' };
    if (el && S.hv === false) return { id: 'hv', prvok: 'hvzap', n: 'Zapni hlavný vypínač', p: 'Motory sú bez prúdu.' + (ma('hvzap') ? ' Klikni na označené tlačidlo.' : ''), urob: zap };
    if (!el && !pr.p('cerpadlo')) return { id: 'cerpadlo', prvok: 'cerpadlo', n: 'Zapni palivové čerpadlo', p: 'Motor nedostáva naftu.' + (ma('cerpadlo') ? ' Klikni na označený prepínač.' : ''), urob: zap };
    if (!el && S.hv === false) return { id: 'motor', prvok: 'motorzap', n: 'Naštartuj motor', p: 'Motor stojí.' + (ma('motorzap') ? ' Stlač označené tlačidlo štartu.' : ''), urob: zap };
    if (v) return null;
    if (this.st.spec().para && !PARA.sam && !PARA.druhy && (PARA.tlak < 6 || PARA.ohen < 0.3)) return { id: 'kotol', cakaj: PARA.prik > 0 && PARA.ohen >= 0.3 ? 1 : 0, n: PARA.ohen < 0.3 ? 'Oheň v kotle dohasína' : 'Kotol má málo pary', p: `Tlak je len ${tlakBar().toFixed(1).replace('.', ',')} baru a rušeň vlak neutiahne. Choď do kabíny, ${dotyk ? 'ťukni' : 'klikni'} niekoľkokrát po sebe na <b>dvierka ohniska</b> a so stiahnutým ťahom počkaj, kým tlak vystúpi. Potom prikladaj priebežne.`, urob: () => { priloz(); PARA.ohen = Math.max(PARA.ohen, 0.6); PARA.tlak = Math.max(PARA.tlak, 6.5); } }; // parný rušeň v náročnej misii kúri hráč sám: s vyhasnutým ohňom vlak stojí a nebolo z čoho zistiť prečo
    if (!el && pr.h.ot() < 200) return { id: 'ot', cakaj: 1, n: 'Motor sa rozbieha', p: 'Chvíľu počkaj.' };
    if (S.rucka) return { id: 'rucka', prvok: 'rucka', n: 'Povoľ ručnú brzdu', p: 'Ručná brzda drží rušeň na mieste.', urob: () => { S.rucka = 0; this.st.h.snd.hit(0.14, 130); } };
    if (S.vzd < 4.8) return pr.p('kompresor') ? { id: 'vzduch', cakaj: 1, prvok: 'vzduch', n: 'Počkaj na vzduch', p: 'Bez vzduchu sa brzdy nepovolia. Kompresor ho práve dopĺňa.' } : { id: 'kompresor', prvok: 'kompresor', n: 'Zapni kompresor', p: 'Vo vzduchojeme nie je vzduch a brzdy sa nepovolia.', urob: () => { P.kompresor = 1; this.st.h.snd.click(0.4); } };
    if (!S.rev) return { id: 'smer', prvok: 'smer', n: 'Zaraď smer vpred', p: `Páka smeru je na nule. ${dotyk ? 'Stlač tlačidlo Smer.' : `Stlač ${this.kl('rev', 'R')}.`}`, urob: () => { S.rev = 1; this.st.h.snd.click(0.5); } };
    if (S.pb > 0) return { id: 'pb', prvok: 'pbrzda', n: 'Povoľ priamočinnú brzdu', p: 'Brzda rušňa je zatiahnutá.', urob: () => { S.pb = 0; this.st.h.snd.puff(0.12, 0.6); } };
    if (S.emerg || S.brake > 0) return { id: 'brzda', prvok: 'brzda', paka: 'brzda', n: S.emerg ? 'Povoľ rýchlobrzdu' : 'Odbrzdi vlak', p: dotyk ? 'Ľavú páku Brzda potiahni celkom dolu.' : `Drž ${W}, kým brzda neklesne na nulu.`, urob: () => { S.emerg = false; S.brake = 0; this.st.h.snd.puff(0.12, 0.9); } };
    if (pr.pokazeny && pr.p('radenie') !== 1) return { id: 'radenie', prvok: 'radenie', n: 'Prepni motory na podvozok 1', p: 'Motory druhého podvozka sú pokazené.' };
    if (!S.power) return { id: 'tah', prvok: 'tah', paka: 'tah', n: 'Pridaj ťah', p: dotyk ? 'Pravú páku Ťah potiahni hore aspoň na 3.' : `Stlač niekoľkokrát ${W} alebo otoč kolieskom myši dopredu.`, urob: () => { S.power = 3; this.st.h.snd.stupen('tah'); } };
    if (S.cyl > 0.3) return { id: 'cyl', cakaj: 1, n: 'Brzda sa uvoľňuje', p: 'O chvíľu sa vlak pohne.' };
    if (S.power < 8 && !S.plos && S.tract > S.power / 10 - 0.02) return { id: 'viac', prvok: 'tah', paka: 'tah', n: 'Pridaj viac ťahu', p: 'Vlak je ťažký alebo stojí do kopca.', urob: () => { S.power = Math.min(10, S.power + 3); this.st.h.snd.stupen('tah'); } };
    return null;
  }
  /** stojí vlak preto, že ešte nemá ísť? */
  zamer() { const o = this.st.h.online(); if (!o) return false; if (o.zakaz() || (o.kol && o.kol.stoji && o.kol.stoji())) return true; const c = o.cp, p = c && !c.hotovo && c.body && c.body[c.i - 1]; return !!(p && !p.povol && p.od > Date.now() && (!this.vysiel || this.st.h.S.stopped === p.st)); }
  mozno() { const { S } = this.st.h, pr = this.st.prist; if (!pr || !S.run || S.dr /* drezinu vedie src/pumpari.js */ || S.start || S.havaria || S.sleduj || S.ended || S.rv || S.sit < 0 || S.view === 4) return false; if (pr.h.poruchy && pr.h.poruchy.d) return false; const mr = S.hv === false; for (const e of this.ud || (this.ud = this.st.app.getElementsByClassName('mt-ud'))) if (!e.hidden && !e.classList.contains('mt-vyz') /* výjazd z depa hovorí len, kam ísť */ && (!mr || e.classList.contains('mt-zan'))) return false; /* iné okno práve hovorí, čo robiť */ return true; }
  krok(dt) {
    const { S, snd } = this.st.h; this.t += dt; const v = Math.abs(S.v) > 0.05; if (this.d0 === null) this.d0 = S.dist; if (Math.abs(S.dist - this.d0) > 5) this.vysiel = true;
    if (this.p !== undefined && (S.power !== this.p || S.brake !== this.b)) { if (S.power > this.p || S.brake < this.b) this.pokus = this.t; else { this.pokus = -99; if (!S.power) this.schovaj(); /* brzdí, chce stáť */ } this.cin = this.t; } this.p = S.power; this.b = S.brake; this.stoj = v ? 0 : this.stoj + dt;
    if (!this.mozno()) { this.auto = 0; this.schovaj(); this.cin = Math.max(this.cin, this.t - 4); return; }
    if (this.auto) this.zapni();
    // kedy radiť: motor bez prúdu počas jazdy alebo pri pokuse o rozjazd hneď, inak po márnom pokuse, alebo keď sa nový vlak ešte nepohol
    const el = this.st.spec().electric, mrtvy = S.hv === false, chce = S.power > 0 || !!this.k || this.t - this.pokus < DOZVUK, stal = Math.min(this.stoj, this.t - this.cin), rad = v ? mrtvy && (!el || S.power > 0) : mrtvy && chce ? stal > 0.6 : chce ? (this.k || stal > POKUS) && !this.zamer() : !this.vysiel && stal > NECINNY && !this.zamer();
    const k = rad || this.auto ? this.dalsi() : null; if (!k) { this.schovaj(); this.sk = v ? '' : this.sk; return; } if (this.sk === k.id) return this.schovaj(); if (!this.k || this.k.id !== k.id) { if (this.k) snd.beep(1250, 0.07, 0.07); this.kresli(k); } this.k = k;
    this.st.terc({ prvok: k.prvok || '', druh: 'rada' });
  }
  /** celé zapnutie rušňa na jedno tlačidlo */
  zapni() {
    const { S, snd } = this.st.h, P = this.st.prist.h.P(), el = this.st.spec().electric; if (el) { if (!S.zb) { S.zb = 1; snd.puff(0.2, 1.6); } if (S.zbv < 0.98) return; if (!S.hv) { S.hv = true; snd.hit(0.25, 80); } } else { P.cerpadlo = 1; if (!S.hv) { S.hv = true; snd.beep(620, 0.1, 0.07); snd.hit(0.28, 60); } }
    this.auto = 0; const q = this.prv(); if (q) q.otoc();
  }
  get radi() { const o = this.st.h.online(), m = o && o.cp && o.cp.misia; return !!m && m.ob === 'narocna'; }
  urob() { const k = this.k; if (!k || !k.urob || this.radi) return; k.urob(); this.cin = this.t - 99; if (!this.auto) { const q = this.prv(); if (q) q.otoc(); } this.p = this.st.h.S.power; this.b = this.st.h.S.brake; this.pokus = this.t; this.st.h.hud(); }
  /** hráč nápovedu zavrel: ten istý krok sa už neukáže, kým sa vlak nepohne */
  zavri() { if (this.k) this.sk = this.k.id; this.schovaj(); }
  paka(id) { for (const q of this.st.app.querySelectorAll('.mt-dot [data-p]')) q.classList.toggle('rada', q.dataset.p === id); }
  schovaj() { if (!this.k) return; this.k = null; this.st.okno(false); this.paka(''); }
  kresli(k) { const q = this.st.q; this.st.okno(true); this.k = k; q('[data-n]').textContent = k.n; q('[data-c]').textContent = 'Ako sa pohnúť'; q('[data-p]').innerHTML = k.p; q('u').style.width = 0; const b = q('[data-u]'); b.hidden = this.radi || !k.urob; b.disabled = false; this.paka(dotyk ? k.paka : ''); }
}
