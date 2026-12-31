// Práca policajta v jazde online: kontroly vo vlaku a pri ňom, konflikty, policajné auto a vyšetrovanie nehôd. Policajtom je majiteľ areálu Dopravného úradu.
// Čo smie, odmeny, pokuty aj správne odpovede určuje server (includes/policia.php), tu je len ponuka a texty. Misie sú v src/policia-misie.js.
import { suma } from './misie.js';

export const VOZ = { k: 15, c: 0xeef0f2 }; // policajné auto vo Flote
const CO = { stoj: 'prešiel návestidlo Stoj', rychlo: 'prekročil rýchlosť' }, PRI = 480; // m, odkiaľ sa dá nehoda vyšetrovať (server 500 m)
const cas = (t) => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'pred chvíľou' : m < 60 ? `pred ${m} min` : `pred ${Math.round(m / 60)} h`; }, dial = (m) => (m < 950 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km');
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));
const VLAK = { vodic: ['Skontrolovať rušňovodiča', 'Rušňovodič má platný preukaz, je oddýchnutý a rýchlosť dodržal.'], spr: ['Skontrolovať sprievodcu', 'Sprievodca má odznak s číslom, výcvik aj všetky doklady.'], cest: ['Skontrolovať cestujúcich', 'Cestujúci majú lístky a batožina nikomu nezavadzia.'] };

export class Policia {
  /** h = { S, net, prihl, cestO, peso(), sofer, online(), kamarat(), volby, toast, esc, snd, api(telo), cestStart(stanica, vlak), nastupZ(vlak, rola), misia() = PoliciaMisie, profil(p), kupit() } */
  constructor(h) { this.h = h; this.ma = 0; this.D = null; this.N = []; this.t = 0; this.otv = 0; if (h.prihl) this.nacitaj(); h.sofer.tlPol = () => (this.ma ? [{ t: 'Polícia', f: () => this.ponuka() }] : []); }
  async nacitaj() { try { this.D = await this.h.api({ akcia: 'stav' }); this.ma = this.D.ma; this.h.zbran().stav(this.D.zb); } catch { /* bez spojenia: skúsi sa pri otvorení ponuky */ } return this.D; }
  /** tlačidlo do panela cestujúceho, na nástupišti aj vo vlaku */
  tlacidlo() { return this.ma ? { t: 'Polícia', f: () => this.ponuka() } : null; }
  ukaz(o) { this.otv = o ? 1 : 0; this.h.volby.ukaz('pol', o); }
  zavri() { this.ukaz(null); }
  get spat() { return { t: 'Späť', f: () => this.ponuka() }; }
  get koniec() { return { t: 'Zavrieť', f: () => this.zavri() }; }
  /** pošle polohu a hneď akciu, ktorú server podľa nej overí */
  async rob(b, f) {
    if (this.ide) return; this.ide = 1; const { h } = this, on = h.online();
    try { if (on) { for (let k = 0; k < 40 && on.bezi; k++) await pauza(100); await on.sync(); } const r = await h.api(b); if (r.profil) h.profil(r.profil); f(r); } catch (e) { h.snd.beep(300, 0.2); h.toast(h.esc(e.message || 'Skús to o chvíľu.'), 'bad'); } finally { this.ide = 0; }
  }
  za(r) { return r.eur ? ` Odmena ${suma(r.eur)}.` : ' Odmenu za tú istú kontrolu dostaneš znova až po šiestich hodinách.'; }
  /** v čom sa policajt vezie: g345, h12 alebo '' */
  vlak() { const s = this.h.peso().vo ? this.h.kamarat().stav() : null; return s && /^[gh]/.test(s.k) ? s.k : ''; }
  ponuka() {
    const { h } = this, e = h.esc, p = h.peso(), k = this.vlak(), Z = h.zbran(), zk = Z.zakazana(); if (zk) return this.ukaz(zk); const V = Z.polozky(), zb = V.length && !V[0].main ? V.pop() : null; if (h.misia().bezi && !p.auto) V.push({ t: 'Zrušiť misiu', f: () => { this.zavri(); h.misia().zrus(); } });
    if (k) {
      if (k[0] === 'h') V.push({ t: VLAK.vodic[0], main: 1, f: () => this.vodic(+k.slice(1)) }); else V.push({ t: 'Kontrola vo vlaku', main: 1, f: () => this.vPoriadku() });
      const L = h.kamarat().spolu(); if (L.length) V.push({ t: `Hráči vo vlaku (${L.length})`, f: () => this.hraci(L) }); V.push({ t: 'Riešiť konflikt', f: () => this.konflikt() });
      return this.ukaz({ nadpis: 'Polícia', pod: 'v službe vo vlaku', text: 'Cestuješ zadarmo. Skontroluj posádku alebo pomôž cestujúcim, ktorí sa hádajú.', volby: [...V.slice(0, 5), this.koniec] });
    }
    if (!p.auto) { const L = this.stoja(); if (L.length) V.push({ t: `Skontrolovať: ${e(L[0].meno)}`, main: 1, f: () => this.vodic(L[0].id) }); if (h.S.cest) { if (!h.misia().bezi) V.push({ t: 'Policajné auto', main: L.length ? 0 : 1, f: () => this.auto() }); V.push({ t: 'Riešiť konflikt', f: () => this.konflikt() }); } if (zb) V.push(zb); }
    V.push({ t: 'Nehody na trati', f: () => this.nehody() }); this.ukaz({ nadpis: 'Polícia', pod: 'v službe', text: p.auto ? 'Policajným autom sa dostaneš k nehode. Majáky zapneš v paneli auta.' : 'Vlaky hráčov skontroluješ, keď pri nich stojíš a vlak stojí, alebo keď sa v nich vezieš.', volby: [...V.slice(0, 5), this.koniec] });
  }
  /** vlaky hráčov, ktoré stoja do 140 m */
  stoja() { const on = this.h.online(), p = this.h.peso(), N = this.h.net; return !on ? [] : on.hraci.filter((q) => q.id !== on.cfg.id && !q.d.pes && Math.abs(q.d.v) < 0.3 && on.vek(q) < 25).map((q) => ({ id: q.id, meno: q.meno, d: Math.hypot(N.X(q.d.x * 1e7) - p.x, N.Z(q.d.y * 1e7) - p.z) })).filter((q) => q.d < 140).sort((a, b) => a.d - b.d); }
  // ---------------------------------------------------------------- kontroly
  vodic(id) {
    const { h } = this, e = h.esc; this.rob({ akcia: 'vodic', komu: id }, (r) => {
      const t = `Preukaz: ${r.preukaz ? 'platný výcvik' : 'zatiaľ bez výcviku'}. Trestné body: ${r.body}. ${r.pr ? `Záznam vlaku: ${CO[r.pr.co]}${r.pr.co === 'rychlo' ? ` o ${r.pr.nad} km/h` : ''}.` : 'Záznam vlaku je bez priestupku.'}${this.za(r)}`;
      if (!r.pr) return this.ukaz({ nadpis: e(r.meno), pod: 'kontrola rušňovodiča', text: t, volby: [this.spat, this.koniec] });
      this.ukaz({ nadpis: e(r.meno), pod: 'kontrola rušňovodiča', text: t + (r.uz ? ' Pokutu už v posledných šiestich hodinách dostal.' : ''), volby: [...(r.pok ? [{ t: `Dať pokutu ${suma(r.pok)}`, f: () => this.rob({ akcia: 'pokuta', komu: id }, (q) => { this.zavri(); h.toast(`Pokuta ${suma(q.pok)} je zapísaná.`, 'ok'); }) }] : []), { t: 'Napomenúť', main: 1, f: () => this.rob({ akcia: 'napomen', komu: id }, () => { this.zavri(); h.toast('Rušňovodič dostal napomenutie.', 'ok'); }) }, this.koniec] });
    });
  }
  vPoriadku() { this.ukaz({ nadpis: 'Kontrola vo vlaku', text: 'Koho skontroluješ?', volby: [...Object.entries(VLAK).map(([co, [t, ok]]) => ({ t, f: () => this.rob({ akcia: 'vlak', co }, (r) => { this.h.snd.beep(880, 0.12); this.ukaz({ nadpis: 'V poriadku', text: ok + this.za(r), volby: [{ t: 'Ďalšia kontrola', main: 1, f: () => this.vPoriadku() }, this.spat, this.koniec] }); }) })), this.spat] }); }
  hraci(L) {
    const e = this.h.esc; this.ukaz({ nadpis: 'Hráči vo vlaku', text: 'Koho skontroluješ?', volby: [...L.slice(0, 5).map((q) => ({ t: e(q.meno) + (q.cest ? ', cestujúci' : ', sprievodca'), f: () => this.rob({ akcia: q.cest ? 'cestujuci' : 'sprievodca', komu: q.id }, (r) => {
      const t = q.cest ? (r.listok ? 'Lístok je v poriadku.' : r.uz ? 'Lístok nemá, pokutu v tomto vlaku už zaplatil.' : `Lístok nemá, zaplatil pokutu ${suma(r.pok)}.`) : r.vycvik ? 'Výcvik sprievodcu má, doklady sú v poriadku.' : 'Výcvik sprievodcu nemá, vlaku len pomáha.'; this.ukaz({ nadpis: e(r.meno), text: t + this.za(r), volby: [this.spat, this.koniec] });
    }) })), this.spat] });
  }
  // ---------------------------------------------------------------- konflikty
  konflikt() { const e = this.h.esc; this.rob({ akcia: 'konflikt' }, (r) => { this.h.snd.radio(0.6); const daj = (pred) => this.ukaz({ nadpis: e(r.n), pod: 'konflikt', text: e(pred ? `${pred} ${r.t}` : r.t), volby: [...r.o.map((t, o) => ({ t: e(t), f: () => this.rob({ akcia: 'konfliktodp', o }, (q) => { if (!q.dobre) { this.h.snd.beep(300, 0.2); return daj(q.t); } this.h.snd.beep(990, 0.25); this.ukaz({ nadpis: 'Vyriešené', text: e(q.t) + (q.eur ? ` Odmena ${suma(q.eur)}.` : ''), volby: [{ ...this.koniec, main: 1 }] }); }) })), this.koniec] }); daj(''); }); }
  // ---------------------------------------------------------------- auto a nehody
  najblizsia(x, z) { let n = -1, D = 1e18; const A = this.h.sofer.st; this.h.net.stations.forEach((s, i) => { if (A && !(A[s.name] && A[s.name].p)) return; const d = (s.x - x) ** 2 + (s.z - z) ** 2; if (d < D) { D = d; n = i; } }); return n; }
  async auto(od = -1, ciel = null) {
    const { h } = this, p = h.peso(); if (this.ide) return; this.zavri(); this.ide = 1; h.toast('Policajné auto sa pristavuje…');
    try { if (!h.sofer.st) h.sofer.st = await fetch(h.sofer.h.cfg.st).then((r) => r.json()); const J = await h.sofer.misia({ od: od >= 0 ? od : this.najblizsia(p.x, p.z), voz: { ...VOZ }, volne: 1 }); if (ciel) await J.novyCiel(ciel); else h.toast('Policajné auto ide až 350 km/h. Majáky zapneš v paneli auta.'); } catch (e) { h.toast(h.esc(e.message), 'bad'); } finally { this.ide = 0; }
  }
  nehody() {
    const { h } = this, N = h.net, e = h.esc; this.rob({ akcia: 'nehody' }, (r) => {
      const p = h.peso(), L = r.nehody.filter((q) => !q.hot && !q.moja).map((q) => ({ ...q, d: Math.hypot(N.X(q.x * 1e7) - p.x, N.Z(q.y * 1e7) - p.z) })).sort((a, b) => a.d - b.d).slice(0, 4);
      if (!L.length) return this.ukaz({ nadpis: 'Nehody na trati', text: 'Za posledných šesť hodín niet čo vyšetrovať. Trať je pokojná.', volby: [this.spat, this.koniec] });
      this.ukaz({ nadpis: 'Nehody na trati', text: L.map((q, i) => `${i + 1}. ${e(q.t)} ${cas(q.cas)}, ${dial(q.d)}`).join('<br>'), volby: [...L.map((q, i) => ({ t: q.d < PRI ? `Vyšetriť nehodu ${i + 1}` : `Ísť k nehode ${i + 1}`, main: !i, f: () => (q.d < PRI ? this.vysetri(q) : this.kNehode(q)) })), this.spat] });
    });
  }
  async kNehode(q) { const { h } = this, N = h.net, J = h.sofer.J, c = [q.x, q.y, 'miesto nehody']; this.zavri(); if (J && J.T.k === VOZ.k) { if (!await J.novyCiel(c)) h.toast('Cesta sa nenašla, choď podľa mapy.', 'bad'); return; } if (J) return h.toast('Najprv vystúp z auta.'); await this.auto(this.najblizsia(N.X(q.x * 1e7), N.Z(q.y * 1e7)), c); }
  vysetri(q) {
    const { h } = this, e = h.esc; this.rob({ akcia: 'vysetruj', id: q.id }, (r) => {
      const S = r.stopy, stopa = (i) => this.ukaz({ nadpis: `Stopa ${i + 1} z ${S.length}`, pod: 'vyšetrovanie', text: e(S[i]), volby: [{ t: i < S.length - 1 ? 'Ďalšia stopa' : 'Vysvetliť nehodu', main: 1, f: () => (i < S.length - 1 ? stopa(i + 1) : zaver('')) }, this.koniec] });
      const zaver = (pred) => this.ukaz({ nadpis: 'Ako sa to stalo?', pod: 'záver vyšetrovania', text: e(pred || r.popis), volby: [...r.o.map((t, o) => ({ t: e(t), f: () => this.rob({ akcia: 'zaver', id: q.id, o }, (x) => { if (!x.dobre) { h.snd.beep(300, 0.2); return zaver(x.t); } h.snd.beep(990, 0.3); this.ukaz({ nadpis: 'Nehoda je objasnená', text: `${e(x.t)} Účastníci dostali správu.${x.eur ? ` Odmena ${suma(x.eur)}.` : ''}`, volby: [{ ...this.koniec, main: 1 }] }); }) })), { t: 'Pozrieť stopy', f: () => stopa(0) }] });
      if (S.length) stopa(0); else zaver('');
    });
  }
  // ---------------------------------------------------------------- správy od policajta
  sprava(m) {
    if (!/^pol/.test(m.typ)) return false; if (m.typ === 'polzasah') { this.h.zbran().zasiahnuty(m.meno); return true; } const { esc, toast, snd } = this.h, kto = `<b>Policajt ${esc(m.meno)}:</b>`;
    if (m.typ === 'polkontrola') toast(`${kto} Kontrola je v poriadku, šťastnú cestu.`, 'ok'); else if (m.typ === 'polnapom') { snd.beep(420, 0.2); toast(`${kto} Napomínam ťa, tvoj vlak ${CO[m.text] || 'porušil predpis'}. Tentoraz bez pokuty.`, 'bad'); }
    else if (m.typ === 'polpokuta') { const [eur, co, nad] = String(m.text).split('|'); snd.beep(420, 0.3); toast(`${kto} Tvoj vlak ${CO[co] || 'porušil predpis'}${co === 'rychlo' ? ` o ${+nad} km/h` : ''}. Pokuta ${suma(+eur)}.`, 'bad', 9000); }
    else if (m.typ === 'polzaver') { snd.radio(0.6); toast(`${kto} ${esc(m.text)}`, '', 9000); } else if (m.typ === 'polvysledok') toast(`Vyšetrovanie sa skončilo: policajt <b>${esc(m.meno)}</b> pochybil a dostal pokutu.`, '', 9000); return true;
  }
  krok(dt) { if (!this.otv || (this.t += dt) < 1) return; this.t = 0; if (!this.h.S.run) this.zavri(); }
}
