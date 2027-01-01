// Následky zrážky s autom alebo človekom: vlak musí zastaviť, príde polícia, vlak čaká na vyšetrenie a potom sa určí vina.
// Kto húkal, brzdil a dodržal rýchlosť, za nič nemôže. Vyšetrenie robí online server (includes/rozhodca.php), pravidlá sú rovnaké.
import { trestText } from './misie.js';
import { pozitivna } from './dychova-skuska.js';

const PO = { auto: 'auto', autobus: 'autobus', nakladne: 'nákladné auto', motorka: 'motorku', traktor: 'traktor', clovek: 'chodca' }, TRVA = { clovek: 60, autobus: 55, nakladne: 45 };
const UTEK = 2500, CAS = 170; // metre a sekundy, dokedy treba po zrážke zastaviť
/** u.hrac = do cesty vošlo auto iného hráča: húkanie a brzdenie sa vtedy neráta. Previnenia: [body, vety]; vinný je od 2 bodov, platí pokutu a jazda sa mu končí */
export function previnenia(u) { let b = 0; const t = []; for (const [k, n, v] of [[u.utek, 4, 'odišiel z miesta nehody'], [u.cer, 3, 'prešiel návestidlo Stoj'], [u.nad > 5, u.nad > 20 ? 3 : 2, `išiel o ${Math.round(u.nad)} km/h rýchlejšie, než bolo povolené`], [!u.huk && !u.hrac, 1, 'nehúkal'], [!u.brz && !u.hrac, 1, 'nebrzdil']]) if (k) { b += n; t.push(v); } return [b, t]; }
/** zrážky počas splnenej misie pre jej zhrnutie: L = [[druh, meno hráča v aute alebo '']] zo servera. Zavinená zrážka misiu ukončí, preto sú tu len nezavinené */
export const zrazkyHtml = (L) => (L || []).map(([co, meno]) => `<p class="nova"><b>Počas jazdy si zrazil ${PO[co] || 'auto'}.</b> Vyšetrovanie rozhodlo, že nehodu ${co === 'clovek' ? 'zavinil chodec' : meno ? 'zavinil vodič auta, hráč ' + String(meno).replace(/[&<>"]/g, (z) => `&#${z.charCodeAt(0)};`) : 'zavinil vodič vozidla'}, nie ty. Trest nemáš.</p>`).join('');
const dl = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.round(d / 10) * 10 + ' m');

export class Nasledky {
  /** h = { store, uid, toast, server() → volanie servera alebo null, app, S, esc, snd, center, radio(kto, text), zasah, udal, lim(), huka(), api() → funkcia alebo null, posun(), koniecMisie() → či nejaká bežala, odvolaj(o) → koniec jazdy a návrat do menu (src/odvolanie.js), profil(p), vPretekoch(), turbo(), odovzdaj() → { vlak, ver } stojaci online vlak, ktorý po zavinenej nehode odvezie iný rušňovodič, stanica(i) → meno } */
  constructor(h) { this.h = h; this.T = 0; this.tHuk = -99; this.tBrz = -99; this.u = null; this.vys = null; this.tH = 0; const E = (this.el = document.createElement('div')); E.className = 'mt-ud mt-nasl'; E.hidden = true; E.setAttribute('role', 'status'); h.app.append(E); }
  get bezi() { return !!this.u; }
  /** od zrážky až po zapísaný záver: misia sa dovtedy nesmie skončiť */
  get otvorena() { return !!(this.u || this.pise); }
  /** vlak stojí a vyšetruje sa */
  get drzi() { return !!(this.u && this.u.faza === 'stoji'); }
  /** vyšetrovanie beží len v jednom okne, zámok po zavretí stránky zmizne sám */
  zamkni(u) { try { navigator.locks.request('mytn_zrazka', { ifAvailable: true }, () => new Promise((r) => { if (u.volny) r(); else u.pusti = r; })).catch(() => {}); } catch (e) { void e; } }
  /** pošle záver na server; kým ho server nepotvrdí, ostáva uložený a skúsi sa znova pri ďalšom spustení hry */
  async posli(api, b) {
    const { store, uid } = this.h; store.set('zrazka', { uid, b }); let ch = ''; for (let i = 0; i < 3; i++) try { if (i) await new Promise((q) => setTimeout(q, 2000)); const r = await api(b); store.set('zrazka', null); return r; } catch (e) { ch = e.message; if (e.status) { store.set('zrazka', null); break; } } throw new Error(ch);
  }
  utiekol(r) { if (r.profil) this.h.profil(r.profil); if (r.vinny) this.h.toast(`<b>Útek z miesta nehody.</b> ${trestText(r)}${r.misia ? ' Misia sa pre teba skončila.' : ''}`, 'bad'); }
  /** odchod do menu alebo do inej jazdy počas vyšetrovania je útek */
  async odchod(u) { const api = this.h.server(); u.kon = 1; if (!(await u.ok) || !api) { u.volny = 1; if (u.pusti) u.pusti(); return; } try { this.utiekol(await this.posli(api, { akcia: 'zrazka', co: u.co, brz: u.brz ? 1 : 0, utek: this.h.S.havaria ? 0 : 1 })); } catch (e) { void e; } u.volny = 1; if (u.pusti) u.pusti(); }
  /** pri spustení hry: neuložený záver alebo vyšetrovanie, ktoré hráč prerušil zavretím stránky */
  async start() {
    const api = this.h.server(), q = this.h.store.get('zrazka', null); if (!api) return; try { if (q && q.uid === this.h.uid) { const r = await this.posli(api, q.b); if (r.profil) this.h.profil(r.profil); if (r.vinny) this.odvolaj(r); return; }
      const L = navigator.locks ? await navigator.locks.query() : { held: [] }; if (L.held.some((l) => l.name === 'mytn_zrazka')) return; const r = await api({ akcia: 'zrazkautek' }); if (r.nic) return; if (r.profil) this.h.profil(r.profil); if (r.vinny) this.odvolaj(r); } catch (e) { void e; }
  }
  /** zavinená nehoda: hráča z jazdy odvolajú, vlak preberie automatika a ostáva len hlavné menu */
  odvolaj(r, poz = '') { this.vys = null; this.el.hidden = true; const m = this.h.misia(); this.h.odvolaj({ co: `Zrazil si ${PO[r.co] || 'auto'}. Vyšetrenie sa skončilo a zavinenie je na tvojej strane.`, preco: r.dovody && r.dovody.length ? `Komisia zistila: rušňovodič ${r.dovody.join(', ')}.` : '', trest: poz ? null : r, poz, misia: r.misia || m, vlak: r.odvoz === undefined ? '' : `Vlak prevzal iný rušňovodič${this.h.stanica(r.odvoz) ? ` a odvezie ho do stanice ${this.h.stanica(r.odvoz)}` : ' a odvezie ho z trate'}.` }); }
  reset() { const u = this.u; if (u && u.ok && !u.kon) this.odchod(u); if (this.u && this.u.faza === 'stoji') this.h.zasah.reset(); this.u = this.vys = null; this.el.hidden = true; }
  stalo(co, v, hrac) {
    const { S, h } = { S: this.h.S, h: this.h }; if (h.vPretekoch()) return; if (this.u) { this.u.n++; if (co === 'clovek' && this.u.faza === 'zastav') { this.u.co = co; } return; }
    if (h.udal.bezi) h.udal.koniec('Po zrážke udalosť preberá niekto iný.', ''); this.vys = null; const kmh = v * 3.6, lim = h.lim(), u = this.u = { co, v, hrac: hrac ? 1 : 0, n: 1, faza: 'zastav', od: this.T, x: h.center.x, z: h.center.z, huk: this.T - this.tHuk < 12, brz: S.cyl > 0.8 || this.T - this.tBrz < 5, nad: lim ? Math.max(0, kmh - lim) : 0, cer: !!(S.ev && S.ev.cervena), dy: h.dych ? h.dych() : null, draha: 0, g: 0, treba: TRVA[co] || 40 };
    u.turbo = h.turbo(); u.dych = !u.turbo && u.dy && pozitivna(u.dy) ? 1 : 0; /* online to hneď spresní server */ const api = !u.turbo && h.api(); if (api) u.ok = api({ akcia: 'zrazkazac', co, huk: u.huk ? 1 : 0, nad: Math.round(u.nad), cer: u.cer ? 1 : 0, dy: u.dy }).then((r) => { u.dych = r.dych ? 1 : 0; return !r.bez; }).catch(() => false); if (api) this.zamkni(u);
    setTimeout(() => h.radio('Výpravca', 'Prijal som hlásenie o zrážke. Zastavte a zostaňte na mieste, posielam políciu a záchranárov.'), 1500); this.kresli(1);
  }
  zastal() { const u = this.u, h = this.h; u.faza = 'stoji'; u.t0 = this.T; u.sx = h.center.x; u.sz = h.center.z; h.zasah.prid('policia', -1, 'zrazka'); h.radio('Polícia', u.co === 'clovek' ? 'Sme na mieste, záchranári už pomáhajú. Zostaňte v rušni, kým všetko nezapíšeme.' : 'Sme na mieste. Zostaňte stáť, zisťujeme, ako k zrážke došlo.'); if (h.cestujuci && h.cestujuci()) setTimeout(() => { if (this.drzi) h.radio('Sprievodca', 'Prešiel som celý vlak, cestujúci sú v poriadku. Oznámil som im, že stojíme pre nehodu a budeme meškať.'); }, 9000); this.kresli(1); }
  async uzavri() { const u = this.u; if (!u || u.kon) return; this.pise = 1; try { await this.zaver(u); } finally { this.pise = 0; } }
  async zaver(u) {
    const h = this.h; u.kon = 1; this.u = null; if (u.faza === 'stoji') h.zasah.odidi(false); const [b, d] = previnenia(u); let r = { vinny: b >= 2, dovody: d, peniaze: 0, xp: 0 }, poz = 'Vo voľnej jazde sa nič nestrháva.';
    this.vys = { ...r, co: u.co, u, poz: u.ok ? 'Zapisujem záver…' : poz, t: this.T + 20 }; this.kresli(1); const api = h.api(); const zap = !!(u.ok && (await u.ok) && api); if (zap) { try { r = await this.posli(api, { akcia: 'zrazka', co: u.co, brz: u.brz ? 1 : 0, utek: u.utek ? 1 : 0, ...h.odovzdaj() }); poz = ''; } catch (e) { poz = 'Server záver nezapísal: ' + e.message; } } u.volny = 1; if (u.pusti) u.pusti();
    if (r.profil) h.profil(r.profil); if (r.vinny) { h.snd.beep(420, 0.25); if (h.S.run && !h.S.sleduj && !this.u) this.odvolaj({ ...r, co: u.co }, poz); else h.toast(`<b>Nehodu si zavinil.</b> ${poz || trestText(r)}`, 'bad'); return; }
    if (u.ok) h.posun(); this.vys = { ...r, co: u.co, u, poz: poz || 'O nič neprichádzaš a zdržanie sa ti neráta ako meškanie.', t: this.T + 16 }; h.snd.beep(990, 0.25); h.radio('Polícia', 'Vyšetrenie je uzavreté, rušňovodič nehodu nezavinil. Môžete pokračovať.'); this.kresli(1);
  }
  krok(dt) {
    this.T += dt; const { S, center } = this.h; if (this.h.huka()) this.tHuk = this.T; if (S.cyl > 0.8 || S.emerg || S.brake > 2) this.tBrz = this.T; if (!S.run || S.sleduj || S.havaria) { if (this.u || this.vys) this.reset(); return; }
    const u = this.u; if (!u) { if (this.vys && this.T > this.vys.t) { this.vys = null; this.el.hidden = true; } return; } const v = Math.abs(S.v);
    if (u.faza === 'zastav') { u.draha += v * dt; if (this.T - u.od < 5 && (S.cyl > 0.8 || S.emerg || S.brake > 2)) u.brz = true; if (v < 0.05) return this.zastal(); if (u.draha > UTEK || this.T - u.od > CAS) { u.utek = 1; return this.uzavri(); } }
    else { const z = this.h.zasah; if (v < 0.05) { u.pohyb = 0; if (z.namieste || this.T - u.t0 > 35) u.g += dt; } else { u.pohyb = 1; if (Math.hypot(center.x - u.sx, center.z - u.sz) > 120) { u.utek = 1; return this.uzavri(); } } z.postup = u.g / u.treba; if (u.g >= u.treba) return this.uzavri(); } this.kresli();
  }
  kresli(hned) {
    const t = performance.now(); if (!hned && t - this.tH < 250) return; this.tH = t; const u = this.u, w = this.vys, E = this.el, e = this.h.esc; E.hidden = !(u || w); if (!u && !w) return; let H; const rad = (ok, a, b) => `<li class="${ok ? 'ano' : 'nie'}">${ok ? '✓ ' + a : '✕ ' + b}</li>`, dok = (q, n) => `<ul class="dk">${[...(q.hrac ? [rad(true, 'auto vošlo na trať pred vlak', '')] : [rad(q.huk, 'húkal si', 'nehúkal si'), rad(q.brz, 'brzdil si', 'nebrzdil si')]), rad(!(q.nad > 5), 'rýchlosť bola v poriadku', `rýchlosť o ${Math.round(q.nad)} km/h vyššia`), rad(!q.cer, 'návestidlá dodržané', 'prešiel si Stoj'), rad(!(q.dych && previnenia(q)[0] >= 2), 'dychová skúška negatívna', 'dychová skúška pozitívna')].slice(0, n).join('')}</ul>`;
    if (w) H = `<div class="hl"><b>${w.vinny ? 'Nehodu si zavinil' : 'Nehodu si nezavinil'}</b></div>${dok(w.u, 5)}${w.dovody.length ? `<p>Komisia zistila: rušňovodič ${e(w.dovody.join(', '))}.</p>` : ''}<p>${e(w.poz)}</p>`;
    else if (u.faza === 'zastav') H = `<div class="hl"><b>Zrazil si ${PO[u.co]}</b><span class="malo">${Math.max(0, Math.round(CAS - (this.T - u.od)))} s</span></div><p>Zastav vlak a zostaň na mieste. Do hranice odchodu z miesta nehody ostáva ${dl(Math.max(0, UTEK - u.draha))}.</p>`;
    else { const p = Math.min(1, u.g / u.treba); H = `<div class="hl"><b>Vyšetrovanie zrážky</b><span>stoj</span></div><p>${u.pohyb ? 'Zastav, vyšetrovanie ešte trvá. Odchod z miesta je útek a pokuta navyše.' : (u.g ? ['Policajti fotia vlak a miesto zrážky.', 'Merajú brzdnú dráhu.', 'Čítajú záznam z čiernej skrinky rušňa.', 'Vypočúvajú svedkov.', 'Robia ti dychovú skúšku a spisujú zápisnicu.'][Math.min(4, Math.floor(p * 5))] : 'Polícia ide k vlaku.') + ' Odchod do menu alebo zavretie hry je útek a pokuta navyše.'}</p>${dok(u, Math.floor(p * 6))}<i><u style="width:${Math.round(p * 100)}%"></u></i>`; }
    E.dataset.s = w ? (w.vinny ? 'zle' : 'ok') : u.faza === 'zastav' ? 'pyta' : ''; if (H !== this.H) { this.H = H; E.innerHTML = H; }
  }
}
