// Pokuty, odobratie preukazu a policajné oddelenia: rozhovor policajta s hráčom aj s cestujúcim, ktorého riadi počítač, cesta na oddelenie, tabuľa pred ním a pokuty, proti ktorým sa dá namietať.
// Sumy, podiel, lehoty aj to, čo je pravda, určuje server (includes/policia-pokuty.php). Texty rozhovorov sú v src/policia-rozhovor.js, miesta oddelení v data/policia-stanice.json.
import * as THREE from 'three';
import ODD from '../data/policia-stanice.json';
import { suma } from './misie.js';
import { Rec } from './rec.js';
import { policajt, kontrolovany, DOVODY, POVAHY } from './policia-rozhovor.js';
import { Builder } from './build.js';
import { textMat } from './world.js';

const PESO = 600, CIEL = 9, VID = 700; // m: kam sa ide pešo, kedy je človek na oddelení, odkiaľ sa tabuľa kreslí
const OBLEC = [{ hore: 0x4a5a78, dole: 0x2b2f38, ciapka: 0, uniforma: 0 }, { hore: 0x8a4a5a, dole: 0x33364a, ciapka: 0, uniforma: 0 }];
const dial = (m) => (m < 950 ? Math.max(10, Math.round(m / 10) * 10) + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km'), min = (ms) => { const s = Math.max(0, Math.round(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const preco = (dov, text) => text || (DOVODY[dov] || DOVODY.iny)[0].toLowerCase(), hodin = (h) => (h === 1 ? '1 hodinu' : h < 5 ? `${h} hodiny` : `${h} hodín`);

export class PoliciaPokuty {
  /** h = polR z main.js: { S, net, land, scene, app, cestO, peso(), sofer, online(), kamarat(), volby, toast, esc, snd, api(telo), pol() = Policia, zbran(), odvez(meno stanice), profil(p) } */
  constructor(h) { this.h = h; this.rec = new Rec({ volby: h.volby, esc: h.esc, snd: h.snd }, 'pol'); this.t = 0; this.tb = 0; this.od = null; this.ja = null; this.hr = null; this.T = new Map(); this.leh = 24; }
  get bezi() { return this.rec.bezi || !!this.K; }
  zavri() { this.rec.zavri(); this.K = null; if (this.F) this.F.hotovo(''); }
  async posli(b) { const r = await this.h.api(b); if (r.profil) this.h.profil(r.profil); return r; }
  chyba(e) { this.h.snd.beep(300, 0.2); this.h.toast(this.h.esc(e.message || 'Skús to o chvíľu.'), 'bad'); }

  // ---------------------------------------------------------------- policajt
  /** okienko na vlastný dôvod */
  napis() {
    return new Promise((ano) => {
      const F = document.createElement('form'); F.className = 'mt-ud mt-pol-d'; F.style.cssText = 'position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);z-index:40;width:min(420px,calc(100vw - 32px));box-sizing:border-box;padding:14px'; F.innerHTML = '<label>Dôvod, ktorý hráč uvidí<input maxlength="60" style="display:block;width:100%;box-sizing:border-box;min-height:44px;margin:8px 0;font-size:16px"></label><button class="main" style="min-height:44px">Použiť</button> <button type="button" style="min-height:44px">Späť</button>';
      const I = F.querySelector('input'), hotovo = (t) => { if (this.F !== F) return; this.F = null; F.remove(); ano(t); }; F.hotovo = hotovo; F.addEventListener('submit', (e) => { e.preventDefault(); hotovo(I.value); }); F.querySelector('[type=button]').onclick = () => hotovo(''); for (const k of ['keydown', 'keyup']) F.addEventListener(k, (e) => { e.stopPropagation(); if (e.key === 'Escape') hotovo(''); });
      if (document.exitPointerLock) document.exitPointerLock(); this.F = F; this.h.app.append(F); I.focus();
    });
  }
  /** r = odpoveď servera na kontrolu hráča id */
  async hrac(id, r) {
    const { h } = this, e = h.esc, kto = r.kto, z = [];
    if (kto === 'vodic') z.push(`Výcvik ${r.ma ? 'má' : 'zatiaľ nemá'}, trestné body: ${r.body}.`, r.odob ? 'Preukaz mu už policajt odobral.' : '', r.pr ? `Záznam vlaku: ${DOVODY[r.pr.co][0].toLowerCase()}${r.pr.co === 'rychlo' ? ` o ${r.pr.nad} km/h` : ''}.` : 'Záznam vlaku je bez priestupku.');
    else z.push(kto === 'cestujuci' ? (r.ma ? 'Lístok je v poriadku.' : 'Lístok nemá.') : kto === 'sprievodca' ? (r.ma ? 'Výcvik sprievodcu má.' : 'Výcvik sprievodcu nemá, vlaku len pomáha.') : 'Doklad je v poriadku.'); z.push(this.h.pol().za(r).trim());
    const o = await policajt(this.rec, { kto, meno: r.meno, hrac: 1, ma: r.ma, pr: r.pr, zistenie: z.filter(Boolean).join(' '), smie: { napomen: 1, pokuta: r.pok, preukaz: kto === 'vodic' && !r.odob, oddelenie: kto === 'cestujuci' || kto === 'peso' }, napis: () => this.napis() });
    if (!o) return; if (o.co === 'ok') return h.toast('Kontrola je skončená, šťastnú cestu.', 'ok');
    try {
      const q = await this.posli({ akcia: o.co, komu: id, dovod: o.dovod, text: o.text, eur: o.eur }), n = `<b>${e(r.meno)}</b>`;
      if (o.co === 'napomen') h.toast(`${n} dostal napomenutie.`, 'ok'); else if (o.co === 'preukaz') h.toast(`${n}: preukaz je odobratý na ${hodin(q.h)}. Rozbehnutú jazdu dokončí.`, 'ok', 8000);
      else if (o.co === 'pokuta') h.toast(`${n}: pokuta ${suma(q.pok)}. ${q.eur ? `Tvoj podiel ${suma(q.eur)} máš na účte.` : q.potom ? `Tvoj podiel ${suma(q.potom)} dostaneš, keď uplynie čas na námietku.` : ''}`, 'ok', 8000);
      else { this.hr = { id: q.id, meno: r.meno, t: 0, stav: 'caka' }; h.toast(`Čaká sa, či ${n} pôjde na oddelenie.`); }
    } catch (x) { this.chyba(x); }
  }
  /** cestujúci vlaku z cestovného poriadku */
  npc() {
    const { h } = this; h.pol().rob({ akcia: 'npc' }, async (r) => {
      h.pol().zavri(); const zena = Math.random() < 0.5 ? 1 : 0, o = await policajt(this.rec, { kto: 'cestujuci', meno: zena ? 'Cestujúca' : 'Cestujúci', zena, povaha: POVAHY[Math.random() * POVAHY.length | 0], ma: r.ma, smie: { napomen: 1, pokuta: r.pok, oddelenie: 1 }, napis: () => this.napis() }), za = r.eur ? ` Za kontrolu ${suma(r.eur)}.` : '';
      if (!o) return; try {
        const q = await this.posli({ akcia: 'npchot', co: o.co, dovod: o.dovod, eur: o.eur });
        if (o.co === 'pokuta') h.toast((q.pok ? `Pokuta ${suma(q.pok)} je zaplatená, tvoj podiel je ${suma(q.eur)}.` : 'Námietka uspela, pokuta sa zrušila. Lístok bol v poriadku alebo na to nebol dôvod.') + za, q.pok ? 'ok' : 'bad', 8000);
        else if (o.co === 'oddelenie' && !r.ma) { this.od = { zena, C: null }; h.toast(`${zena ? 'Cestujúca' : 'Cestujúci'} ide s tebou. Vystúp v stanici a choď na najbližšie policajné oddelenie.${za}`, '', 9000); }
        else h.toast((o.co === 'oddelenie' ? 'Lístok bol v poriadku, cestujúci ostáva vo vlaku.' : 'Kontrola je skončená.') + za, 'ok');
      } catch (x) { this.chyba(x); }
    });
  }
  /** ponuka pre policajta: [voľba] počas cesty na oddelenie */
  polozky() {
    const O = this.od, p = this.h.peso(); if (!O) return []; const V = [{ t: 'Pustiť cestujúceho', f: () => { this.h.pol().zavri(); this.pusti(); this.h.toast('Cestujúci odišiel.'); } }], q = !p.vo && !p.auto && this.najblizsie(); if (q && q.d > PESO) V.unshift({ t: 'Autom na oddelenie', main: 1, f: () => this.autom(q.o) }); return V;
  }
  pusti() { const O = this.od; this.od = null; if (O && O.C) O.C.g.removeFromParent(); }
  autom(o) { const { h } = this, P = h.pol(), T = this.T.get(o), m = T && T.x !== undefined ? this.lonlat(T.x, T.z) : [o.lo, o.la]; return P.auto(P.najblizsia(h.peso().x, h.peso().z), [...m, 'Polícia ' + o.m]); }
  /** zoznam najbližších oddelení */
  zoznam() {
    const P = this.h.pol(), p = this.h.peso(), L = this.vsetky(p.x, p.z).slice(0, 4); P.ukaz({ nadpis: 'Policajné oddelenia', text: L.map((q) => `${this.h.esc(q.o.m)}, ${dial(q.d)}`).join('<br>'), volby: [...(p.auto || !this.h.S.cest ? [] : L.map((q) => ({ t: `Autom: ${this.h.esc(q.o.m)}`, f: () => this.autom(q.o) }))), P.spat] });
  }

  // ---------------------------------------------------------------- oddelenia
  lonlat(x, z) { const r = this.h.net.raw; return [+(r.lon + x / r.kx).toFixed(6), +(r.lat - z / r.ky).toFixed(6)]; }
  vsetky(x, z) { const N = this.h.net; return ODD.map((o) => { const T = this.T.get(o), X = T && T.x !== undefined ? T.x : N.X(o.lo * 1e7), Z = T && T.x !== undefined ? T.z : N.Z(o.la * 1e7); return { o, x: X, z: Z, d: Math.hypot(X - x, Z - z) }; }).sort((a, b) => a.d - b.d); }
  najblizsie() { const p = this.h.peso(); return this.vsetky(p.x, p.z)[0]; }
  /** voľné miesto pred budovou: mimo domov, koľají a ciest */
  miesto(X, Z) {
    const { land, net, sofer } = this.h; if (!land.t || !land.at(X, Z)) return null; const volne = (x, z, r) => { const m = land.at(x, z); return m && !land.vDome(x, z, r) && net.near(x, z, 7) > 6; };
    for (let r = 0; r < 70; r += 3) for (let i = 0, n = Math.max(1, Math.round(r * 1.6)); i < n; i++) { const a = i / n * 6.2832, x = X + Math.cos(a) * r, z = Z + Math.sin(a) * r; if (volne(x, z, 1) && volne(x + 1.4, z, 0.4) && volne(x, z + 1.4, 0.4) && volne(x - 1.4, z, 0.4) && volne(x, z - 1.4, 0.4) && !sofer.vCeste(x, z, 0)) return { x, z, a: r ? Math.atan2(x - X, z - Z) : 0 }; }
    return { x: X, z: Z, a: 0 };
  }
  tabule() {
    const { net, land, scene } = this.h, c = this.h.center(), t = performance.now();
    for (const o of ODD) {
      const X = net.X(o.lo * 1e7), Z = net.Z(o.la * 1e7), d = Math.hypot(X - c.x, Z - c.z); let T = this.T.get(o); if (d > VID * 1.3) { if (T) { T.g.removeFromParent(); this.T.delete(o); } continue; } if (d > VID) continue;
      if (T && Math.hypot(T.X - X, T.Z - Z) > 0.5) { T.g.removeFromParent(); this.T.delete(o); T = null; } /* počiatok súradníc sa posunul */ if (!T) { const m = this.miesto(X, Z); if (!m) continue; T = { ...m, X, Z, g: this.model(), od: t }; T.g.rotation.y = m.a; T.g.position.set(m.x, land.y(m.x, m.z), m.z); scene.add(T.g); this.T.set(o, T); }
      else if (t - T.od < 20000) { if (land.vDome(T.x, T.z, 0.5)) { const m = this.miesto(X, Z); if (m) { Object.assign(T, m); T.g.rotation.y = m.a; } } T.g.position.set(T.x, land.y(T.x, T.z), T.z); } /* domy a terén sa ešte dokresľujú */
    }
  }
  /** stĺpik s tabuľou POLÍCIA a modrým svetlom, bez znaku polície */
  model() {
    if (!this.mG) { const b = new Builder(); b.rod([0, 0, 0], [0, 2.6, 0], 0.05, 0x8d939b, 8); b.rod([0, 0, 0], [0, 0.08, 0], 0.16, 0x5d636b, 10); this.mG = b.build(); this.mM = new THREE.MeshLambertMaterial({ vertexColors: true }); this.mT = textMat('POLÍCIA', { bg: '#1546a0', fg: '#fff', w: 512, h: 128 }); this.mS = new THREE.MeshBasicMaterial({ color: 0x3f7dff }); }
    const g = new THREE.Group(), tab = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.43, 0.1), this.mT), sv = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 8), this.mS); tab.position.y = 2.35; sv.position.y = 2.72; g.add(new THREE.Mesh(this.mG, this.mM), tab, sv); return g;
  }

  // ---------------------------------------------------------------- hráč, ktorého kontroluje policajt
  /** policajt mu dal pokutu, odobral preukaz alebo ho volá na oddelenie */
  async ukazano(m, co, [id, n, dov, text]) {
    const { h } = this, odd = co === 'oddelenie'; h.snd.beep(420, 0.3); if (h.pol().otv) h.pol().zavri(); this.zavri(); const K = kontrolovany(this.rec, { meno: m.meno, co, dovod: dov, text, eur: +n, cas: 60, dokedy: hodin(this.leh) }); this.K = K; const r = await K.slub; if (this.K === K) this.K = null;
    if (!odd) { if (r && r.co === 'namietam') this.namietaj(+id); else if (co === 'preukaz') h.toast(`Preukaz máš odobratý na ${hodin(+n)}. Rozbehnutú jazdu dokončíš. Namietať môžeš v menu v okne Preukaz rušňovodiča.`, 'bad', 9000); else h.toast(`Zaplatil si pokutu ${suma(+n)}. Namietať môžeš do ${hodin(this.leh)} v menu v okne Preukaz rušňovodiča.`, 'bad', 9000); return; }
    try { const ide = r && r.co === 'idem' ? 1 : 0, q = await this.posli({ akcia: 'oddodp', id: +id, ide }); if (q.stav === 'ide') { this.ja = { id: +id, do: Date.now() + q.ms, von: 0 }; h.toast(h.peso().vo ? 'Vystúp v najbližšej stanici a choď na policajné oddelenie, šípka ti ukáže smer.' : 'Choď na policajné oddelenie, šípka ti ukáže smer.', '', 9000); } } catch (x) { this.chyba(x); }
  }
  async namietaj(id, kde) {
    const { h } = this; try {
      const r = await this.posli({ akcia: 'namietka', id }), t = r.v === 'plati' ? 'Záznam zo servera policajtovi dal za pravdu, rozhodnutie platí.' : (r.eur ? `Námietka uspela, ${suma(r.eur)} máš späť na účte.` : 'Námietka uspela, preukaz máš späť.') + (r.v === 'pochyb' ? ' Policajt pochybil a dostal pokutu.' : ''); h.snd.beep(r.v === 'plati' ? 300 : 990, 0.25); h.toast(t, r.v === 'plati' ? 'bad' : 'ok', 9000); if (kde) this.pokuty(kde);
    } catch (x) { this.chyba(x); }
  }
  /** pokuty, proti ktorým sa ešte dá namietať, do okna Preukaz rušňovodiča (src/rusnovodic.js) */
  async pokuty(E) {
    const e = this.h.esc; try {
      const { pok } = await this.h.api({ akcia: 'mojepok' }); if (!E.isConnected) return; const kedy = (t) => new Date(t).toLocaleString('sk', { day: 'numeric', month: 'numeric', hour: 'numeric', minute: '2-digit' });
      E.innerHTML = pok.length ? `<h3>Pokuty od policajta</h3>${pok.map((q) => `<div class="rv-st zle"><b>${q.co === 'preukaz' ? `Odobratý preukaz do ${kedy(q.koniec)}` : `Pokuta ${suma(q.eur)}`}</b><p>Policajt ${e(q.kto)}, ${kedy(q.cas)}. Dôvod: ${e(preco(q.dov, q.text))}.${q.co === 'preukaz' ? ' Dovtedy môžeš viesť osobné vlaky, opravovať trať a jazdiť voľne.' : ''}</p><button type="button" data-nam="${+q.id}">Namietať</button></div>`).join('')}` : '';
      E.onclick = (x) => { const b = x.target.closest('[data-nam]'); if (b) { b.disabled = true; this.namietaj(+b.dataset.nam, E); } };
    } catch { /* bez spojenia sa pokuty nevypíšu */ }
  }

  // ---------------------------------------------------------------- správy
  sprava(m) {
    const { h } = this, e = h.esc, X = String(m.text || '').split('|'), kto = `<b>Policajt ${e(m.meno)}:</b>`;
    if (m.typ === 'polpokuta') this.ukazano(m, 'pokuta', X); else if (m.typ === 'polpreukaz') this.ukazano(m, 'preukaz', X); else if (m.typ === 'poloddel') this.ukazano(m, 'oddelenie', X);
    else if (m.typ === 'polnapom') { h.snd.beep(420, 0.2); h.toast(`${kto} Napomínam ťa, dôvod: ${e(preco(X[0], X[1]))}. Tentoraz bez pokuty.`, 'bad', 8000); }
    else if (m.typ === 'poloddkon') { // [id, eur, ako, vlak]
      this.ja = null; if (this.K) this.zavri(); const t = X[2] === 'prisiel' ? 'Zápisnica je spísaná a si voľný.' : X[2] === 'cas' ? 'Čas vypršal, si voľný.' : 'Odmietol si ísť na oddelenie.'; if (X[3]) h.cestO.vyhodeny({ eur: 0, xp: 0, k: X[3], uz: 1 }, `Policajt ${e(m.meno)}`); h.toast(`${t} Pokuta je ${suma(+X[1])}. Namietať môžeš do ${hodin(this.leh)} v menu v okne Preukaz rušňovodiča.`, 'bad', 9000);
    } else if (m.typ === 'polnamiet') h.toast(X[0] === 'pochyb' ? `Hráč <b>${e(m.meno)}</b> namietal a záznam ti nedal za pravdu. Platíš ${suma(+X[1])}, je to tvoje ${+X[2]}. pochybenie za 30 dní.${+X[3] ? ` Prácu policajta máš zakázanú do ${new Date(+X[3]).toLocaleString('sk', { day: 'numeric', month: 'numeric', hour: 'numeric', minute: '2-digit' })}.` : ''}` : `Hráč <b>${e(m.meno)}</b> namietal. Záznam pokutu nepotvrdil, peniaze sa mu vrátili a podiel z nej nedostaneš.`, 'bad', 10000);
    else return false; if (m.typ === 'polnamiet' && +X[3]) h.pol().nacitaj(); return true;
  }

  // ---------------------------------------------------------------- cesta na oddelenie
  /** ukazovateľ smeru a vzdialenosti */
  smer(q, t) {
    let E = this.E; if (!t) { if (E) E.hidden = true; return; } if (!E) { E = this.E = document.createElement('div'); E.className = 'mt-ud mt-pol-s'; E.setAttribute('role', 'status'); E.style.cssText = 'position:absolute;left:50%;top:64px;transform:translateX(-50%);z-index:6;padding:7px 14px;width:auto;max-width:calc(100vw - 40px);font-size:15px;display:flex;gap:10px;align-items:center;pointer-events:none'; E.innerHTML = '<span aria-hidden="true" style="display:inline-block;font-size:20px;line-height:1">↑</span><span></span>'; this.h.app.append(E); }
    E.hidden = false; E.style.display = 'flex'; const [S, N] = E.children; S.hidden = !q; if (q) { const p = this.h.peso(), a = Math.atan2(q.x - p.x, -(q.z - p.z)) + this.h.look.yaw; S.style.transform = `rotate(${a.toFixed(2)}rad)`; } if (N.textContent !== t) N.textContent = t;
  }
  veduci(dt) {
    const { h } = this, O = this.od, p = h.peso(); if (p.vo || p.auto || !p.on) { if (O.C) O.C.g.visible = false; if (p.vo) return this.smer(null, 'Vystúp v stanici a choď s cestujúcim na oddelenie.'); const q = this.najblizsie(); return this.smer(q, `Polícia ${q.o.m}, ${dial(q.d)}`); }
    if (!O.C) O.C = h.zbran().novyClen(OBLEC[O.zena]); const C = O.C, x = p.x + Math.sin(h.look.yaw) * 0.2, z = p.z + Math.cos(h.look.yaw) * 0.2, d = Math.hypot(C.x - x, C.z - z); if (!C.g.visible || d > 30) C.na(p.x + Math.sin(h.look.yaw) * 1.6, p.z + Math.cos(h.look.yaw) * 1.6, p.y);
    else if ((O.t = (O.t || 0) - dt) <= 0) { O.t = 0.25; C.zrus(); if (d > 2) C.chod(x + (C.x - x) / d * 1.5, z + (C.z - z) / d * 1.5, d > 9 ? 6 : d > 4 ? 3.4 : 1.6); } C.krok(dt, performance.now() / 1000);
    const q = this.najblizsie(); this.smer(q, `Polícia ${q.o.m}, ${dial(q.d)}`); if (q.d > PESO && !O.auto) { O.auto = 1; h.toast(`Najbližšie oddelenie je v meste ${h.esc(q.o.m)}, ${dial(q.d)}. Policajné auto si zavoláš v ponuke Polícia.`, '', 9000); } if (q.d < CIEL && !this.ide) this.privedeny();
  }
  async privedeny() {
    this.ide = 1; try { const { h } = this; await h.online()?.sync(); const r = await this.posli({ akcia: 'npcodd' }); this.pusti(); h.snd.beep(990, 0.25); h.toast(`Zápisnica je spísaná, cestujúci zaplatil ${suma(r.pok)} a je voľný. ${r.eur ? `Dostávaš ${suma(r.eur)}.` : 'Dnešný strop odmien už máš.'}`, 'ok', 9000); } catch (x) { if (/nevedieš/.test(x.message)) this.pusti(); else if ((this.pokus = (this.pokus || 0) + 1) < 2) this.chyba(x); } finally { setTimeout(() => { this.ide = 0; }, 8000); }
  }
  vedeny(dt) {
    const { h } = this, J = this.ja, p = h.peso(), z = J.do - Date.now(); if (!h.S.cest || !p.on) return this.smer(null, ''); if (z < -2000 && !this.ide) return this.dosiel(); if (p.vo) return this.smer(null, 'Vystúp v najbližšej stanici, ideš na policajné oddelenie.');
    if (!J.von) { J.von = 1; (async () => { try { await h.online()?.sync(); const r = await this.posli({ akcia: 'oddvon', id: J.id }); if (r.ms) J.do = Date.now() + r.ms; } catch { J.von = 0; } })(); }
    const q = this.najblizsie(); this.smer(q, `Polícia ${q.o.m}, ${dial(q.d)}, ostáva ${min(z)}`); if (q.d < CIEL && !this.ide) return this.dosiel();
    if (q.d > PESO * 1.5 && !p.auto && !J.odvoz) { J.odvoz = 1; h.volby.ukaz('polo', { nadpis: 'Policajné oddelenie', text: `Pri tejto stanici oddelenie nie je. Najbližšie je v meste ${h.esc(q.o.m)}, ${dial(q.d)}.`, volby: [{ t: 'Odviezť policajným autom', main: 1, f: () => { h.volby.ukaz('polo', null); h.odvez(q.o.st).then(() => { J.odvoz = 0; }, (x) => this.chyba(x)); } }, { t: 'Pôjdem sám', f: () => h.volby.ukaz('polo', null) }] }); }
  }
  async dosiel() { this.ide = 1; const J = this.ja; try { await this.h.online()?.sync(); await this.posli({ akcia: 'oddhot', id: J.id }); this.ja = null; } catch (x) { if (/nenašiel|Neznáma/.test(x.message)) this.ja = null; } finally { setTimeout(() => { this.ide = 0; }, 6000); } } // výsledok príde správou poloddkon
  /** policajt čaká, ako sa hráč rozhodol */
  async cakaj() {
    const H = this.hr, { h } = this, n = `<b>${h.esc(H.meno)}</b>`; try {
      const r = await h.api({ akcia: 'oddstav', id: H.id }); if (this.hr !== H || r.stav === H.stav) return; H.stav = r.stav;
      if (r.stav === 'ide') return h.toast(`${n} ide na oddelenie.`, 'ok'); this.hr = null; h.toast(r.stav === 'nejde' ? `${n} na oddelenie nejde, zaplatil pokutu a z vlaku vystúpi v najbližšej stanici.` : `${n}: vec na oddelení je uzavretá.`, 'ok', 8000);
    } catch { this.hr = null; }
  }
  krok(dt) {
    const { S } = this.h; if (!S.run) { if (this.bezi) this.zavri(); this.smer(null, ''); if (this.od && !S.run) this.pusti(); return; } if (this.K) this.K.krok(dt);
    if ((this.tb -= dt) <= 0) { this.tb = 1; this.tabule(); } if (this.hr && (this.hr.t += dt) > (this.hr.stav === 'caka' ? 8 : 40)) { this.hr.t = 0; this.cakaj(); } if (this.od) this.veduci(dt); else if (this.ja) this.vedeny(dt); else if (this.E && !this.E.hidden) this.smer(null, '');
  }
}
