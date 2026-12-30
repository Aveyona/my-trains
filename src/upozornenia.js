// Upozornenia do prehliadača (Web Push), aj keď hra nie je otvorená, a zoznam spolujazdcov na Karte rušňovodiča. Server: includes/upozornenia.php, služba: assets/sw.js.
import { ROLE } from './spolocne.js';
const DRUHY = { pozvanka: ['Pozvánky na spoločnú jazdu', 'Aj od hráčov, ktorých nemáš medzi spolujazdcami'], vlak: ['Čakajúci vlak', 'Keď ti spadne hra uprostred misie, príde aj v noci'], kamarat: ['Spolujazdec začal jazdiť', 'Len od hráčov, ktorých si pridáš na Karte rušňovodiča'], vyzvy: ['Denné výzvy', 'O 17:00, keď ti ešte nejaká chýba'], ukaz: ['Oznámiť, že jazdím ja', 'Hráčom, ktorí si ťa pridali medzi spolujazdcov'] };
const u8 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

export class Upozornenia {
  /** h = { cfg: { url, kluc } | null, app, el = miesto v Nastaveniach, esc, toast, posli(url, telo), spol, mapa() } */
  constructor(h) {
    this.h = h; this.sub = null; this.d = null; if (!h.cfg) return; this.vie = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
    if ('serviceWorker' in navigator) { this.reg = navigator.serviceWorker.register('/sw.js').then(() => navigator.serviceWorker.ready).catch(() => null); navigator.serviceWorker.addEventListener('message', (e) => { if (e.data && e.data.mytn === 'upozornenie' && e.data.pozvanka) this.pozvanka(e.data.pozvanka); }); if (this.vie) this.reg.then((r) => r && r.pushManager.getSubscription()).then((s) => { this.sub = s || null; }).catch(() => {}); }
    h.el.addEventListener('click', (e) => { const b = e.target.closest('[data-u]'); if (b) this.klik(b); });
    const p = +new URLSearchParams(location.search).get('pozvanka'); if (p > 0) { history.replaceState(null, '', location.pathname); setTimeout(() => this.pozvanka(p), 800); }
  }
  async api(b) { this.d = await this.h.posli(this.h.cfg.url, b); return this.d; }
  async nastavenia() { if (!this.h.cfg) return; this.kresli(); try { await this.api({ akcia: 'stav' }); } catch (e) { this.ch = e.message; } this.kresli(); }
  kresli() {
    const d = this.d, E = this.h.el, zap = !!this.sub, ios = /iPhone|iPad|iPod/.test(navigator.userAgent); if (!d) { E.innerHTML = `<p class="popis sir">${this.ch ? this.h.esc(this.ch) : 'Načítavam…'}</p>`; return; }
    const hl = !this.vie ? (ios ? 'Na iPhone si hru najprv pridaj na plochu: Zdieľať, Pridať na plochu. Potom ju otvor z plochy a upozornenia zapni tu.' : 'Tento prehliadač upozornenia nepodporuje.') : Notification.permission === 'denied' ? 'Upozornenia máš v prehliadači zakázané. Povolíš ich ikonou vedľa adresy stránky.' : zap ? 'V tomto zariadení sú zapnuté. V noci od 22:00 do 7:00 príde len čakajúci vlak.' : 'Prídu do tohto zariadenia, aj keď hru nemáš otvorenú.';
    E.innerHTML = `<div class="po sir"><b>Upozornenia v tomto zariadení</b><small>${hl}</small><div class="go">${this.vie && Notification.permission !== 'denied' ? (zap ? '<button type="button" data-u="skuska">Poslať skúšobné</button><button type="button" data-u="vypni">Vypnúť</button>' : '<button type="button" class="main" data-u="zapni">Zapnúť upozornenia</button>') : ''}</div></div>` + (d.zar || zap ? Object.entries(DRUHY).map(([k, [n, p]]) => `<div class="po"><b>${n}</b><small>${p}</small><div class="seg" role="group" aria-label="${n}"><button type="button" data-u="volba" data-k="${k}" data-v="1" aria-pressed="${!!d.volby[k]}">Zapnuté</button><button type="button" data-u="volba" data-k="${k}" data-v="0" aria-pressed="${!d.volby[k]}">Vypnuté</button></div></div>`).join('') : '');
  }
  async klik(b) {
    const u = b.dataset.u; b.disabled = true; try {
      if (u === 'zapni') {
        if ((await Notification.requestPermission()) !== 'granted') { this.kresli(); return; } const r = await this.reg; if (!r) throw new Error('Prehliadač nespustil službu upozornení.'); let s = await r.pushManager.getSubscription(); s = s || await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: u8(this.h.cfg.kluc) }); const j = s.toJSON(); await this.api({ akcia: 'zapni', endpoint: j.endpoint, keys: j.keys }); this.sub = s;
      } else if (u === 'vypni') { const s = this.sub; await this.api({ akcia: 'vypni', endpoint: s.endpoint }); await s.unsubscribe().catch(() => {}); this.sub = null; } else if (u === 'skuska') { await this.api({ akcia: 'skuska' }); this.h.toast('Skúšobné upozornenie je na ceste.'); } else if (u === 'volba') await this.api({ akcia: 'volby', volby: { [b.dataset.k]: +b.dataset.v } });
    } catch (e) { this.h.toast(this.h.esc(e.message), 'bad'); } this.kresli();
  }
  /** záložka Spolujazdci na Karte rušňovodiča */
  async spolujazdci(K, zal, akcia) {
    const e = this.h.esc, dole = '<div class="go"><button class="main" data-x>Zavrieť</button></div>'; if (!akcia) K.innerHTML = `${zal}<h2>Spolujazdci</h2><p>Načítavam…</p>${dole}`; try { await this.api(akcia || { akcia: 'stav' }); } catch (x) { if (akcia) this.h.toast(e(x.message), 'bad'); else { K.innerHTML = `${zal}<h2>Spolujazdci</h2><p>${e(x.message)}</p>${dole}`; return; } }
    const d = this.d; K.innerHTML = `${zal}<h2>Spolujazdci</h2><p>Pridaj si hráčov, s ktorými jazdíš. Pozveš ich na spoločnú misiu, aj keď hru nemajú otvorenú, a dozvieš sa, keď začnú jazdiť.</p>
      ${d.spolu.length ? `<ul class="kar spj">${d.spolu.map((q) => `<li class="${q.hra ? 'ma' : ''}"><b>${e(q.meno)}</b><em>${q.hra ? 'Je v hre' : q.push ? 'Mimo hry' : 'Mimo hry, teraz sa pozvať nedá'}</em><div>${q.hra || q.push ? Object.entries(ROLE).filter(([r]) => (r !== 'domino' || this.h.karci()) && (r !== 'pumpar' || this.h.drezina()) && (r !== 'vozmajster' || this.h.opravar()) && (r !== 'veterinar' || this.h.farma())).map(([r, o]) => `<button type="button" data-p="${r}" data-id="${q.id}">Pozvať ako ${{ vypravca: 'výpravcu', posunovac: 'posunovača', sprievodca: 'sprievodcu', domino: 'Domina', pumpar: 'parťáka na drezinu', vozmajster: 'vozmajstra', veterinar: 'veterinára' }[r]}</button>`).join('') : ''}<button type="button" data-o="${q.id}">Odobrať</button></div></li>`).join('')}</ul>` : '<p>Zatiaľ nemáš nikoho.</p>'}
      ${d.navrh.length ? `<h3>Pridať hráča</h3><div class="spn">${d.navrh.map((q) => `<button type="button" data-n="${q.id}">${e(q.meno)}${q.hra ? ' <small>je v hre</small>' : ''}</button>`).join('')}</div>` : ''}${dole}`;
    K.querySelectorAll('[data-n],[data-o]').forEach((b) => { b.onclick = () => { b.disabled = true; this.spolujazdci(K, zal, b.dataset.n ? { akcia: 'pridaj', id: +b.dataset.n } : { akcia: 'odober', id: +b.dataset.o }); }; }); K.querySelectorAll('[data-p]').forEach((b) => { b.onclick = async () => { b.disabled = true; if (!await this.h.spol().pozvi(+b.dataset.id, b.dataset.p, 0)) b.disabled = false; }; });
  }
  /** pozvánka z upozornenia: karta s odpoveďou */
  async pozvanka(id) {
    const S = this.h.spol(), e = this.h.esc; if (!S) return; let q; try { q = await S.h.api({ akcia: 'spolpozvanka', pozvanka: id }); } catch (x) { return this.h.toast(e(x.message), 'bad'); } const kam = q.rola === 'cestujuci' && this.h.kam(), r = ROLE[q.rola] || ROLE.vypravca, E = document.createElement('div'); E.className = 'mt-menu mt-on mt-pozv'; E.setAttribute('role', 'dialog'); E.setAttribute('aria-label', 'Pozvánka');
    E.innerHTML = `<div class="mt-card"><h2>${e(q.meno)} ťa volá ${kam ? 'k sebe do vlaku' : 'na spoločnú jazdu'}</h2><p>${kam ? 'Prisadneš si k nemu do vozňa a môžete sa spolu rozprávať. Stačí nastúpiť, vlak ide sám.' : q.pomaham ? `Chce ti pomáhať ako ${r.n}: ${r.t}. Vlak povedieš ty.` : `Budeš ${r.n}: ${r.t}. Vlak vedie ${e(q.meno)} a ty dostaneš až polovicu odmeny.`}</p><div class="go"><button type="button" class="main" data-a>Ideme spolu</button><button type="button" data-n>Teraz nemôžem</button></div></div>`; this.h.app.append(E); const [a, n] = E.querySelectorAll('button'); E.addEventListener('keydown', (x) => x.stopPropagation()); a.focus();
    if (kam) a.textContent = 'Prisadnúť'; a.onclick = async () => { a.disabled = true; if (kam) { E.remove(); return kam.prijmi(id); } const o = await S.volaj({ akcia: 'spolano', pozvanka: id }, `Jazdíš spolu s hráčom <b>${e(q.meno)}</b>.`); E.remove(); if (o && !S.h.S.run) this.h.mapa(); }; n.onclick = () => { E.remove(); if (kam) return S.h.api({ akcia: 'vezodp', pozvanka: id, ano: 0 }).catch(() => {}); S.volaj({ akcia: 'spolnie', pozvanka: id }); };
  }
}
