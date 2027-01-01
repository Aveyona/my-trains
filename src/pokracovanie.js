// Pokračovanie rozohratej misie po obnovení stránky, po novej verzii hry alebo po páde prehliadača. Spoločné pre všetky misie mimo jazdy online; vlak online si jazdu pamätá sám (stavJazdy v src/main.js).
// Hra si každú sekundu uloží priebeh do prehliadača. Po obnovení stránky sa pokračuje samo, neskôr tlačidlom Pokračovať v menu. Server (includes/pokracovanie.php) najprv potvrdí, že tá istá misia ešte beží,
// a pošle, čo určuje on: obtiažnosť, druhého hráča, krok a uplynutý čas. Obnovenie preto nezačne misiu odznova, nevyplatí ju dvakrát, nestojí denný pokus a nezbaví hráča hliadky, ktorá ho naháňa.
//
// Nová misia sa pripojí tak, že v src/main.js pribudne do zoznamu `misie` a má:
//   nazovMisie                 názov do menu
//   ulozStav()                 { z = začiatok misie zo servera, d = stav } keď sa hrá, null keď nie, undefined keď sa práve uložiť nedá (výsledok, prechod)
//   pokracuj(d, r, hrubo)      postaví misiu podľa d; r = odpoveď servera; hrubo = misia sa v novej verzii zmenila, pokračovať sa dá len od posledného splneného kroku. Vráti false, keď sa podarilo len hrubo, chybu hodí
//   podpis                     (nepovinné) odtlačok miest a krokov misie; keď sa po novej verzii zmení, pokračuje sa hrubo
//   overPokr(z, d)             (nepovinné) vlastné overenie namiesto akcie pokr
// Miesta sa ukladajú ako zemepisné súradnice (miesto, svetom), lebo začiatok osí hry sa po každom načítaní mapy mení.

const NAJ = 108e5, SAMO = 12e4, KAZDY = 1000; // ms: ako dlho sa dá pokračovať, dokedy sa po obnovení stránky pokračuje samo, ako často sa ukladá
/** odkedy (ms) sa čaká na druhého hráča, ktorý sa neozýva, a dokedy: obnovenie stránky aj s načítaním mapy trvá aj minútu */
export const TICHO = 15000, CAKAJ = 90000;

/** miesto vo svete → [dĺžka, šírka] a späť */
export const miesto = (net, x, z) => [+(net.raw.lon + x / net.raw.kx).toFixed(7), +(net.raw.lat - z / net.raw.ky).toFixed(7)];
export const svetom = (net, [a, b]) => [(a - net.raw.lon) * net.raw.kx, -(b - net.raw.lat) * net.raw.ky];
/** miesto a natočenie auta v tvare, ktorý berie Sofer.misia ako začiatok */
export const autoUloz = (net, T) => [...miesto(net, T.x, T.z), Math.round(-T.a * 18000 / Math.PI) / 100];
/** krátky odtlačok údajov misie */
export const odtlacok = (...U) => { const s = JSON.stringify(U); let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
const c2 = (x) => Math.round((x || 0) * 100) / 100;

/** hliadka (src/straznici.js) aj s tým, koho a kde práve hľadá alebo naháňa */
export const strazUloz = (net, S) => S.L.map((s) => ({ p: miesto(net, s.x, s.z), a: c2(s.a), n: s.n, st: s.st, t: Math.min(1e9, c2(s.t)), pod: c2(s.pod), e: s.ex || s.ez ? miesto(net, s.ex, s.ez) : 0, str: c2(s.strata), kto: s.kto }));
export const strazVrat = (net, S, U) => U.forEach((u, i) => { const s = S.L[i]; if (!s) return; [s.x, s.z] = svetom(net, u.p); if (u.e) [s.ex, s.ez] = svetom(net, u.e); Object.assign(s, { a: u.a, n: u.n < s.T.length ? u.n : 0, st: u.st, t: u.t, pod: u.pod, strata: u.str, kto: u.kto, obch: 0, v: 0 }); });

/** druhý hráč sa neozýva: 0 = je tu, 1 = asi obnovuje hru, treba naňho počkať, 2 = odišiel. d = jeho posledná správa, vek jej vek v ms */
export const neozyva = (d, vek) => (d && vek < TICHO ? 0 : d && vek < CAKAJ ? 1 : 2);
/** spoločná časť prislo() nočných misií: vráti true, keď sa správa už nemá spracovať, lebo druhý hráč práve nie je pri hre. b = m.par */
export function cakaNaDruheho(m, d, vek, zije) {
  const b = m.par, n = zije ? neozyva(d, vek) : 2; if (n === 0) { if (b && b.nie) m.h.toast(`<b>${m.h.esc(m.meno)}</b> je späť.`); return false; }
  if (n === 1) { if (b && !b.nie) { b.nie = 1; b.r = null; m.h.toast(`<b>${m.h.esc(m.meno)}</b> má prerušené spojenie alebo obnovuje hru. Chvíľu naňho počkaj.`, 'bad'); } return true; }
  if (b || (m.vedie && m.zas)) { m.par = null; if (b) m.h.toast(m.vedie ? `<b>${m.h.esc(m.meno)}</b> odišiel. Stáli strážnici sú preč, misiu dokončíš sám.` : `Čakám na spojenie s hráčom <b>${m.h.esc(m.meno)}</b>.`, 'bad'); if (m.vedie) { m.bezStrazi(); m.prevoz = 0; } } return true;
}

export class Pokracovanie {
  /** h = { store, uid, verzia, misie: { druh: misia }, api(telo), hra() = hráč práve hrá, pripravene() = počká na načítanie prvej stanice, pred() = prvok menu, za ktorý tlačidlo patrí, menu, toast, esc, chyba(e) } */
  constructor(h) {
    this.h = h; this.a = null; if (!h.uid) return; const u = h.store.get('pokr', null); this.u = u && u.uid === h.uid && h.misie[u.druh] && u.d && Date.now() - u.t < NAJ ? u : null; if (u && !this.u) h.store.set('pokr', null);
    setInterval(() => this.uloz(), KAZDY); addEventListener('pagehide', () => this.uloz()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.uloz(); });
  }
  /** zapíše priebeh hranej misie; keď sa misia skončila, záznam zmaže */
  uloz() {
    if (this.ide) return; const { misie, store, uid, verzia } = this.h; for (const [druh, m] of Object.entries(misie)) { let s; try { s = m.ulozStav(); } catch (e) { console.warn('pokracovanie', druh, e); continue; } if (s === undefined && this.a === druh) return; if (!s) continue; this.a = druh; this.u = null; this.zmizni(); store.set('pokr', { uid, t: Date.now(), druh, ver: verzia, pod: m.podpis || '', z: s.z, d: s.d }); return; }
    if (this.a) { this.a = null; store.set('pokr', null); }
  }
  /** po obnovení stránky sa pokračuje samo */
  get samo() { const n = ((performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {}).type; return !!this.u && n === 'reload' && Date.now() - this.u.t < SAMO; }
  zmizni() { if (this.b) { this.b.remove(); this.b = null; } clearInterval(this.tik); }
  /** tlačidlo v menu */
  ponukni(samo = this.samo) {
    const u = this.u; if (!u) return null; const { menu, pred } = this.h, m = this.h.misie[u.druh], b = (this.b = document.createElement('button')), s = document.createElement('small'); menu.querySelectorAll('[data-m=posl]').forEach((q) => q.remove()); b.className = 'ide'; b.dataset.m = 'posl'; b.textContent = samo ? 'Obnovujem misiu…' : 'Pokračovať'; s.className = 'caka'; s.textContent = `Misia ${m.nazovMisie}`; b.append(s); pred().after(b); b.onclick = () => this.pokracuj();
    this.tik = setInterval(() => { if (!this.ide && this.h.hra()) this.zmizni(); }, 1000); if (samo) this.pokracuj(); return b;
  }
  async pokracuj() {
    const u = this.u, { h, b } = this, m = u && h.misie[u.druh]; if (!u || this.ide) return; if (h.hra()) return h.toast('Najprv opusti vlak, v ktorom ideš.', 'bad'); this.ide = 1; if (b) b.disabled = true; let von = 1; try {
      if (h.pripravene) await h.pripravene();
      const r = m.overPokr ? await m.overPokr(u.z, u.d) : await h.api({ akcia: 'pokr', druh: u.druh, z: u.z }); if (r.hotovo && m.hotovoPokr) return void m.hotovoPokr(r.hotovo, u.d);
      const zmena = u.pod !== (m.podpis || ''), presne = await m.pokracuj(u.d, r, zmena); this.a = u.druh; h.toast(zmena ? 'Misia sa v novej verzii hry zmenila, preto pokračuješ od posledného splneného kroku.' : presne === false ? 'Presné miesto sa nepodarilo obnoviť, pokračuješ od posledného splneného kroku.' : 'Pokračuješ v misii tam, kde si skončil.', 'ok');
    } catch (e) {
      if (e.status >= 400 && e.status < 500 && e.status !== 403 && e.status !== 429) { h.store.set('pokr', null); h.toast(h.esc(e.message), 'bad'); } else { von = 0; h.toast(`Misiu sa zatiaľ nepodarilo obnoviť: ${h.esc(e.message || 'skús to znova')}. V menu to môžeš skúsiť znova.`, 'bad'); if (h.chyba) h.chyba(e); }
    } finally { this.ide = 0; if (von) { this.u = null; this.zmizni(); } else if (!b || !b.isConnected) this.ponukni(false); else { b.disabled = false; b.firstChild.textContent = 'Pokračovať'; } }
  }
}
