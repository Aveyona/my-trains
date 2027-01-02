// Živý pohľad na pulte výpravcu: vybraná stanica alebo vlak v malom okienku. Kreslí ho tá istá hra do zmenšeného plátna, nie druhá krajina.
// Kamera je po otvorení pultu vždy vypnutá, zapne ju len hráč. S vypnutou kamerou beží na pulte iba mapa a spojenie, hra v pozadí stojí.
// Jednoduchá kvalita má vlastný ľahký obraz (src/riad-obraz.js), ostatné kreslia celú hru.
import { teraz } from './hodiny.js';
const KV = [ // úspora krajiny (usporit v main.js), snímky za sekundu, rozlíšenie
  { n: 'Jednoduchá', u: 3, fps: 8, pr: 1, lahky: 1 }, { n: 'Stredná', u: 1, fps: 25, pr: 1 }, { n: 'Pekná', u: 0, fps: 50, pr: 2 }];

export class Pohlad {
  /** o = Online, h = časti hry z main.js */
  constructor(o, h) { this.o = o; this.h = h; const s = h.store.get('pohlad', {}); this.zap = 0; this.kv = KV[s.kv] ? s.kv : 0; this.ciel = this.je = ''; this.velky = this.male = 0; this.t = this.tT = 0; this.zmenene = 0; this.text = ''; }
  uloz() { this.h.store.set('pohlad', { kv: this.kv }); }
  html() {
    const el = this.el = document.createElement('div'); el.className = 'mt-poh'; el.hidden = true; el.innerHTML = `<div class="pho"><b></b><button data-p="velky">Zväčšiť</button><button data-p="zavri" aria-label="Zavrieť živý pohľad">×</button></div><div class="plocha"><div class="phl" role="status"><span></span><i><u></u></i><button data-p="zavri">Zrušiť</button></div></div><label>Kvalita<select>${KV.map((q, i) => `<option value="${i}">${q.n}</option>`).join('')}</select></label>`; this.o.O('bok').parentNode.append(el);
    const z = this.zapni = document.createElement('div'); z.className = 'mt-pohz'; z.hidden = true; z.innerHTML = '<b></b><div class="mh-k"><div class="mh-f"></div></div><button type="button">Zapnúť pohľad na vlak</button>'; z.querySelector('button').onclick = () => { this.zap = 1; this.tT = 0; }; el.parentNode.append(z); const v = this.spatB = document.createElement('button'); v.className = 'mt-pohs'; v.textContent = 'Späť na pult'; v.hidden = true; v.onclick = () => this.spat(); this.h.app.append(v);
    el.querySelector('select').value = this.kv; el.querySelector('select').onchange = (e) => { this.kv = +e.target.value; this.uloz(); this.kvalita(); }; el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.p === 'zavri') { this.zap = 0; this.skry(); this.zapni.hidden = false; } else this.zvacsi(); });
    addEventListener('resize', () => { this.rozmer = ''; }); addEventListener('keydown', (e) => { if (this.velky && e.key === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); this.spat(); } }, true);
  }
  /** iná mapa si okienko vloží do svojho prvku: online.pohlad.vloz(prvok), null = už ho nechce. Výber číta rovnako: vybV, vyb, vStan */
  vloz(prvok) { this.miesto = prvok || null; }
  /** ľahký obraz kreslí len trať a vlaky, pilot preto potrebuje celú hru aj pri Jednoduchej kvalite */
  get lahko() { return !!KV[this.kv].lahky && this.je[0] !== 'a'; }
  get dis() { return this.o.rezim === 'dispecer'; }
  /** pult výpravcu alebo mapa, ktorá si okienko vložila, je na obrazovke */
  get pult() { return !this.zamok && !this.o.map.hidden && (this.dis || !!(this.miesto && this.miesto.isConnected)); }
  usad() { const kam = this.dis ? this.o.O('bok').parentNode : this.miesto; if (this.el.parentNode === kam) return; kam.append(this.el, this.zapni); for (const x of [this.el, this.zapni]) x.classList.toggle('vloz', !this.dis); this.rozmer = ''; }
  /** vybraný pilot na Mape (rogalo, lietadlo, vetroň, padák, vrtuľník iného hráča), inak null */
  pilot() { const o = this.o, q = o.vybA && o.vybAuto ? o.vybAuto() : null; return q && !q.ja && (q.t === 'rogalo' || q.t === 'liet') ? q : null; }
  vyber() { const o = this.o; return o.vybV ? 'v' + o.vybV : o.vyb && o.vyb !== o.cfg.id ? 'h' + o.vyb : this.pilot() ? 'a' + o.vybA : o.vStan >= 0 ? 's' + o.vStan : o.plan.st >= 0 ? 's' + o.plan.st : ''; }
  /** zakrýva okienko na mobile koľajový plán alebo okno vlastného vlaku? */
  get zakryte() { const m = innerWidth <= 760, o = this.o; return this.dis ? m && (o.plan.otvoreny || o.plan.trasa.otvoreny) : o.plan.otvoreny || (m && o.gt.otvoreny); }
  /** volá hlavná slučka v každej snímke; true = kreslenie si riadi okienko */
  slucka(raw, t) {
    if (this.je[0] === 'a') this.h.pilotKrok(this.pilot());
    if (this.velky) { if (t - this.tT > 3000) { this.tT = t; this.o.sync(); } return false; }
    if (!this.pult) { if (this.je || this.male) this.koniec(); return false; } if (!this.el) this.html(); this.usad(); const jazdi = this.h.jazdim(); if (t - this.tT > 200) { this.tT = t; this.stav(jazdi); } if (jazdi) return false;
    this.cas = (this.cas || 0) + Math.min(1, raw); const L = this.h.lahky, lah = this.lahko; if (this.male && lah) L.dostav(raw, this.hot); const lim = this.male ? 1 / KV[this.kv].fps : 0.1; if (this.cas < lim - 0.004) return true; const dt = this.cas; this.cas = 0; if (!this.male) { this.o.update(dt); return true; } if (lah) { L.krok(dt); L.kresli(() => this.h.kresli()); } else { this.h.krok(dt); this.h.kresli(); } this.n = (this.n || 0) + 1; return true;
  }
  /** podľa výberu na pulte ukáže, prepne alebo skryje okienko */
  stav(jazdi) {
    const c = this.vyber(); const inde = !this.dis && (jazdi || (this.h.S.sleduj && !this.je && !this.bezi)); /* na mape hráčov má prednosť vlastná jazda aj pozeraný vlak */ this.zapni.hidden = !(c && !this.zap) || inde || this.zakryte; if (!this.zapni.hidden) this.obrazok(c); if (!c || !this.zap || this.zakryte || inde) { if (!this.el.hidden || this.male) this.skry(); return; } if (this.el.hidden) { this.el.hidden = false; this.rozmer = ''; }
    if (jazdi) return this.pis('Živý pohľad uvidíš, keď opustíš svoj vlak.'); if (c !== this.ciel) { this.ciel = c; this.p = this.naj = 0; this.od = performance.now(); this.pis(c[0] === 'a' ? 'Načítavam krajinu pod pilotom…' : 'Načítavam koľaje a stanicu…'); this.nadpis(c); } if (!this.bezi && this.je !== c && performance.now() - this.od > 350) this.prepni(c);
    if (!this.hot || this.je !== c) this.pasik();
    if (this.je === c && !this.bezi && this.zle !== c) { if (!this.male) this.zmensi(); this.umiestni(); const hot = this.hot || this.h.hotovo(), dlho = performance.now() - this.nac > 40000; this.hot = hot; this.h.cv.style.visibility = hot ? '' : 'hidden'; this.pis(hot ? (c[0] === 'a' && !this.h.pilotVidno(+c.slice(1)) && performance.now() - this.nac > 8000 ? 'Stroj je ešte ďaleko, čakám na jeho polohu…' : '') : dlho ? 'Krajina sa nenačítala. Vypni kameru a skús to znova.' : this.p < 0.8 ? 'Staviam okolie…' : 'Pripravujem obraz…'); this.h.S.pohladN = hot ? 0 : 1; }
  }
  nadpis(c) { const o = this.o, id = +c.slice(1), T = c[0] === 'v' && o.graf.vlak(id), q = c[0] === 'h' && o.hraci.find((x) => x.id === id); this.el.querySelector('b').textContent = c[0] === 'a' ? (this.pilot() ? o.menoA(this.pilot()) : '') : T ? T.cislo : q ? q.meno : c[0] === 's' ? o.meno(id) : ''; }
  /** kamera je vypnutá: obrázok vybraného vlaku z depa, pri stanici vlak, ktorý v nej stojí alebo príde najskôr. Nič sa nekreslí */
  obrazok(c) {
    const Z = this.zapni, o = this.o, G = o.graf, id = +c.slice(1); Z.querySelector('button').textContent = c[0] === 's' ? 'Zapnúť pohľad na stanicu' : c[0] === 'a' ? 'Zapnúť pohľad na pilota' : 'Zapnúť pohľad na vlak'; if (!this.dis) return; const t = teraz(); if (this.obK === c && t - this.obT < 5000) return; this.obK = c; this.obT = t;
    let T = null, hore = c[0] === 's' ? o.meno(id) : '', dolu = ''; if (c[0] === 'v') T = G && G.vlak(id); else if (c[0] === 's' && G) { let m = 1e18; for (const q of G.dnes(t)) { const i = q.Z.findIndex((z) => z.st === id); if (i < 0) continue; const p = G.poloha(q, t); if (!p || p.havaria || p.i > i || (p.i === i && !p.stoji)) continue; const k = p.i === i && p.stoji ? 0 : G.casy(q)[i].pr; if (k < m) { m = k; T = q; } } dolu = !T ? 'Teraz sem nejde žiadny vlak.' : m === 0 ? 'V stanici stojí ' + T.cislo : `Najbližší vlak ${T.cislo} príde o ${new Date(m).toLocaleTimeString('sk-SK', { hour: 'numeric', minute: '2-digit', timeZone: 'Europe/Bratislava' })}`; }
    const q = c[0] === 'h' && o.hraci.find((x) => x.id === id); if (T && !hore) hore = T.cislo; if (q) hore = q.meno; Z.querySelector('b').textContent = hore; const F = Z.querySelector('.mh-f'), st = [o.vybV, o.vyb, o.vStan]; o.vybV = T ? T.id : 0; o.vyb = q ? id : 0; try { o.fotoH(F, o.h.esc); } catch (e) { F.innerHTML = '<p></p>'; } [o.vybV, o.vyb, o.vStan] = st; if (dolu) { F.hs = ''; F.querySelector('p').textContent = dolu; }
  }
  /** pásik prípravy: najprv koľaje a stanica, potom terén a budovy, nakoniec programy pre grafickú kartu. Späť sa neposúva */
  pasik() { const [krajina, caka] = this.h.priprava(), d = (performance.now() - this.od) / 1000; let p = this.je !== this.ciel ? 0.3 * (1 - Math.exp(-d / 4)) : 0.3 + 0.5 * Math.min(1, krajina); if (krajina >= 1 && this.je === this.ciel) { this.naj = Math.max(this.naj || 1, caka); p = 0.8 + 0.2 * (1 - caka / this.naj); } this.p = Math.max(this.p || 0, p); this.el.querySelector('.phl u').style.width = Math.round(this.p * 100) + '%'; }
  pis(t) { if (t === this.text) return; this.text = t; const s = this.el.querySelector('.plocha span'); s.textContent = t; this.el.querySelector('.phl').hidden = !t; }
  async prepni(c) {
    this.bezi = 1; this.zle = ''; const id = +c.slice(1), o = this.o, S = this.h.S; try {
      this.h.zvuk(false); this.h.S.pilotPoh = null; if (c[0] === 'a') { const q = this.pilot(); if (!q || o.vybA !== id) throw new Error('Pilot už neletí.'); this.zmenene = 1; await this.h.pilot(id, q.x, q.y); }
      else if (c[0] === 's') { this.zmenene = 1; await this.h.stanica(id); }
      else { let d = null; const q = o.hraci.find((x) => (c[0] === 'h' ? x.id === id : x.d.gvd === id && o.vek(x) < 25)); if (q) d = [q.id, q]; else if (c[0] === 'v') { const T = o.graf.vlak(id), p = T && o.graf.poloha(T); if (p && this.h.ai.trate) { const { rus, voz } = this.h.ai.zlozenie(T); o.bez = 0; S.gvd = id; d = ['gvd', { meno: T.cislo, d: { x: p.x, y: p.y, rus, voz } }]; } } if (!d) throw new Error('Vlak už nejazdí.'); this.zmenene = 1; await this.h.vlak(d[0], o.naj(d[1].d.x, d[1].d.y), d[1]); }
      this.je = c; this.nac = performance.now(); this.hot = false; if (!this.pult || !this.zap) return this.skry(); this.h.zvuk(false); this.kvalita();
    } catch (e) { this.je = this.zle = c; this.pis(e.message || 'Pohľad sa nepodarilo načítať.'); this.uvolni(); } finally { this.bezi = 0; }
  }
  /** plátno hry presne nad okienko */
  umiestni() { const r = this.el.querySelector('.plocha').getBoundingClientRect(), a = this.h.app.getBoundingClientRect(), k = [r.left - a.left, r.top - a.top, r.width, r.height].map(Math.round), t = k.join(); if (t === this.rozmer || !k[2]) return; const vel = this.rozmer && this.h.S.okno3d && this.h.S.okno3d.w === k[2] && this.h.S.okno3d.h === k[3]; this.rozmer = t; const s = this.h.cv.style; [s.left, s.top, s.width, s.height] = k.map((x) => x + 'px'); { const B = this.o.O('bok'), b = B.getBoundingClientRect(), U = B.querySelector('.mm-u') /* na telefóne ostáva úchyt panela navrchu */, vr = U && U.offsetHeight ? U.getBoundingClientRect().bottom : b.top; s.clipPath = this.dis ? '' : `inset(${Math.max(0, vr - r.top)}px 0 ${Math.max(0, r.bottom - b.bottom)}px 0)`; } /* na mobile sa okienko posúva s panelom */ if (vel) return; this.h.S.okno3d = { w: k[2], h: k[3], pr: Math.min(devicePixelRatio, KV[this.kv].pr) }; this.h.size(); }
  zmensi() { this.male = 1; this.rozmer = ''; this.h.app.classList.add('mt-pohlad'); this.kvalita(); this.umiestni(); }
  kvalita() { if (!this.male) return; if (this.usp === undefined) this.usp = this.h.usporit(); this.h.lahky.vypni(); this.h.usporit(KV[this.kv].u); if (this.lahko) this.h.lahky.zapni(); this.rozmer = ''; this.umiestni(); }
  /** plátno späť na celú obrazovku s nastavením hráča */
  uvolni() { if (!this.male) return; this.male = 0; this.h.app.classList.remove('mt-pohlad'); const s = this.h.cv.style; s.left = s.top = s.width = s.height = s.clipPath = s.visibility = ''; this.h.lahky.vypni(); this.h.S.okno3d = null; this.h.S.pohladN = 0; if (this.usp !== undefined) { this.h.usporit(this.usp); this.usp = undefined; } this.h.size(); }
  skry() { this.uvolni(); if (this.el) this.el.hidden = true; this.ciel = ''; this.h.S.pilotPoh = null; if (!this.bezi && this.je) { this.h.stoj(); this.je = ''; } }
  zvacsi() { if (!this.male || this.bezi || this.je !== this.ciel) return; this.uvolni(); this.velky = 1; this.spatB.textContent = this.dis ? 'Späť na pult' : 'Späť na mapu'; this.spatB.hidden = false; this.o.map.hidden = true; this.h.app.classList.add('mt-pohladV'); if (this.lahko) this.h.nacitaj('Pripravujem celý pohľad…', () => this.spat()); this.h.zvuk(true); }
  /** z celej hry späť na pult s tým istým výberom */
  spat() { if (!this.velky) return; this.velky = 0; this.h.nacitaj(); this.spatB.hidden = true; this.h.app.classList.remove('mt-pohladV'); this.o.map.hidden = false; this.h.zvuk(false); this.o.kresli(); this.o.zoznam(true); }
  /** pozeraný vlak skončil jazdu alebo hráč odišiel; true = vybavené tu */
  skoncil(t) { if (!this.je && !this.bezi && !this.velky) return false; this.spat(); if (!t) return true; /* tlačidlo Skončiť pozeranie */ this.h.stoj(); this.uvolni(); this.zle = this.je; this.pis(t); return true; }
  /** hráč ide z mapy do iného vlaku: okienko sa pustí hry a nevráti ju do stanice z menu. true = krajina je teraz inde. Po skončení treba zamok = 0 */
  async pusti() { this.zamok = 1; while (this.bezi) await new Promise((r) => setTimeout(r, 100)); this.skry(); this.je = ''; this.h.S.pohlad = 0; const z = !!this.zmenene; this.zmenene = 0; return z; }
  /** pult sa zavrel: hra sa vráti do stanice z menu */
  koniec() { this.zap = 0; this.skry(); this.je = ''; if (this.zapni) this.zapni.hidden = true; if (this.zmenene && !this.bezi) { this.zmenene = 0; this.h.vrat(); } }
}
