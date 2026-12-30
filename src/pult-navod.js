// Návod na pulte výpravcu: krátke kroky, ktoré sa dajú čítať popri riadení. Kroky používa aj výcvik, preto KROKY nepotrebujú mapu ani hru.
import { PULT_F as F } from './pult-schema.js';

/** Prečo výpravca nemôže zdržať ani presmerovať vlak podľa grafikonu (o.gvdZam zo servera) */
export const GVD_ZAM = 'Tento vlak ide podľa grafikonu. Zdržať ho alebo poslať po inej koľaji smie len správca.';

/** gvd = pri vlakoch podľa grafikonu to smie len správca; od = verzia servera premávky, od ktorej to ide (1.x); ukaz = čo otvorí tlačidlo; tel = znenie pre malú obrazovku */
export const KROKY = [
  { id: 'schema', n: 'Čo vidíš na schéme', t: ['Čiary sú trate a štvorčeky sú stanice. Šípka je vlak a ukazuje, kam ide. V okienku má číslo.', 'Schému posúvaš ťahaním. Priblížiš ju kolieskom a uvidíš aj menšie stanice.'], tel: ['Čiary sú trate a štvorčeky sú stanice. Šípka je vlak a ukazuje, kam ide. V okienku má číslo.', 'Schému posúvaš prstom. Priblížiš ju dvoma prstami a uvidíš aj menšie stanice.'] },
  { id: 'farby', n: 'Čo znamenajú farby', t: [], f: [[F.volna, 'voľná trať'], [F.obs, 'obsadená trať'], [F.cesta, 'cesta, ktorú si postavil v stanici'], [F.vyb, 'čo máš vybrané'], [F.o, 'osobný vlak'], [F.r, 'rýchlik'], [F.n, 'nákladný vlak'], [F.mes, 'vlak mešká, číslo sú minúty'], [F.hrac, 'hráč']] },
  { id: 'pohlad', n: 'Pozri sa na stanicu naživo', t: ['1. Ťukni na stanicu alebo na vlak a potom vpravo hore na Zapnúť pohľad. Kamera je po otvorení pultu vždy vypnutá, aby nespomaľovala.', '2. Tlačidlom Zväčšiť ho otvoríš na celú obrazovku. Späť sa vrátiš tlačidlom Späť na pult.', '3. V okienku si vyberieš aj kvalitu obrazu. Jednoduchá najmenej zaťažuje počítač.'], tel: ['1. Ťukni na stanicu alebo na vlak a potom na Zapnúť pohľad. Po otvorení pultu je vždy vypnutá.', '2. Tlačidlom Zväčšiť ho otvoríš na celú obrazovku. Späť sa vrátiš tlačidlom Späť na pult.', '3. V okienku si vyberieš aj kvalitu obrazu. Jednoduchá najmenej zaťažuje telefón.'] },
  { id: 'cesta', n: 'Postav vlaku cestu', t: ['1. Ťukni na stanicu, dole sa ukáže jej koľajisko.', '2. Ťukni na koľaj, odkiaľ vlak ide, a potom na koľaj, kam má ísť.', '3. Stlač Postaviť cestu. Cesta zozelenie a výhybky sa prestavia samy.', 'Keď po nej do 3 minút nejde vlak, zruší sa.'], tel: ['1. Ťukni na stanicu a potom na Koľajisko stanice.', '2. Ťukni na koľaj, odkiaľ vlak ide, a potom na koľaj, kam má ísť.', '3. Stlač Postaviť cestu. Cesta zozelenie a výhybky sa prestavia samy.', 'Keď po nej do 3 minút nejde vlak, zruší sa.'], ukaz: 'stanica' },
  { id: 'vyhybka', n: 'Prestav jednu výhybku', t: ['Výhybky sú štvorčeky v koľajisku. Ťukni na jednu a prestaví sa.', 'Biela čiara ukazuje, kam výhybka vedie. Zelenú alebo červenú výhybku neprestavíš, má ju postavená cesta alebo vlak.'], ukaz: 'stanica' },
  { id: 'kolaj', gvd: 1, n: 'Zmeň vlaku koľaj', t: ['1. V koľajisku ťukni na automatický vlak.', '2. Ťukni na koľaj, po ktorej má prejsť stanicou.', '3. Stlač Postaviť cestu. Vlak, ktorý tu berie cestujúcich, musí ísť ku koľaji s nástupišťom.'], ukaz: 'stanica', od: 10, caka: 'Koľaj vlaku pôjde zmeniť, až keď sa obnoví server premávky.' },
  { id: 'zadrz', gvd: 1, n: 'Zadrž vlak v stanici', t: ['1. Ťukni na vlak na schéme, vpravo sa ukáže jeho trasa.', '2. Vyber, či má stáť 2, 5 alebo 10 minút. Tlačidlo Stáť ho zadrží, kým ho nepustíš.', '3. Skôr ho pustíš tlačidlom Pustiť zo stanice.'], tel: ['1. Ťukni na vlak na schéme, dole sa ukáže jeho trasa.', '2. Vyber, či má stáť 2, 5 alebo 10 minút. Tlačidlo Stáť ho zadrží, kým ho nepustíš.', '3. Skôr ho pustíš tlačidlom Pustiť zo stanice.'] },
  { id: 'hrac', n: 'Daj príkaz hráčovi', t: ['1. Ťukni na vlak hráča. Tlačidlom Vysielačka mu pošleš príkaz, upozornenie alebo správu.', '2. Tlačidlom Naplánovať novú trasu otvoríš okno. Ťukaj na stanice v poradí, ako cez ne pôjde, posledná je cieľ.', '3. Stlač Poslať trasu vlaku. Rušňovodič ju prijme alebo odmietne.'] },
  { id: 'vlastny', n: 'Vyprav vlak mimo grafikonu', t: ['1. Stlač Vypraviť vlak mimo grafikonu a vyber druh: osobný, rýchlik, nákladný, služobný alebo pomocný rušeň.', '2. Vyber dôvod a stanice. Dôvod aj tvoje meno uvidia všetci hráči na mape.', '3. Stlač Vypraviť vlak. Vlaky z poriadku majú prednosť, preto tvoj môže v stanici počkať. Naraz môžeš mať tri.'], ukaz: 'vlastny', od: 12, caka: 'Vlak mimo grafikonu pôjde vypraviť, až keď sa obnoví server premávky.' },
  { id: 'stiah', n: 'Stiahni vlak z trate', t: ['Ťukni na vlak mimo grafikonu a stlač Stiahnuť z trate. Vlak dôjde do najbližšej stanice a tam skončí.', 'Vlaky podľa grafikonu sťahuje len správca. Vlak, ktorý vedie hráč, sa stiahnuť nedá.'], od: 12, caka: 'Vlak pôjde stiahnuť, až keď sa obnoví server premávky.' },
];
const UKAZ = { stanica: 'Otvoriť koľajisko', vlastny: 'Otvoriť vlak mimo grafikonu' };

export class PultNavod {
  /** o = Online; okno sa kreslí do mapy, tlačidlo Návod do jej hlavičky */
  constructor(o) {
    this.o = o; this.i = 0; const b = this.tl = document.createElement('button'), el = this.el = document.createElement('section'); b.type = 'button'; b.className = 'pnt'; b.textContent = 'Návod'; b.onclick = () => (this.el.hidden ? this.otvor() : this.zavri()); o.O('zavri').before(b);
    el.className = 'mt-pnv'; el.hidden = true; el.tabIndex = -1; el.setAttribute('aria-label', 'Návod na pult výpravcu'); o.O('bok').parentNode.append(el);
    el.addEventListener('click', (e) => { const k = e.target.closest('button'); if (!k) return; const a = k.dataset.n; if (a === 'von') this.zavri(); else if (a === 'ukaz') this.ukaz(); else { this.i = Math.max(0, Math.min(KROKY.length - 1, this.i + (a === 'dalej' ? 1 : -1))); this.kresli(); } });
    el.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); this.zavri(); } });
  }
  /** pult sa zapol alebo vypol; prvý raz sa návod otvorí sám */
  rezim(d) { this.tl.hidden = !d; if (!d) this.el.hidden = true; else if (!this.o.h.store.get('pultNavod', 0)) this.otvor(true); }
  otvor(sam) { this.i = 0; this.el.hidden = false; this.kresli(); if (!sam) this.el.focus({ preventScroll: true }); }
  zavri() { this.el.hidden = true; this.o.h.store.set('pultNavod', 1); }
  ukaz() {
    const { o } = this, k = KROKY[this.i].ukaz; if (k === 'vlastny') { if (o.plan.otvoreny) o.plan.skry(); return o.plan.trasa.otvor(); } if (o.plan.trasa.otvoreny) o.plan.trasa.skry();
    const st = o.vStan >= 0 ? o.vStan : o.h.sel.st >= 0 && o.schema.stan(o.h.sel.st) ? o.h.sel.st : [...o.schema.uz.keys()][0]; o.vyb = o.vybV = 0; o.vyberStan(st); o.plan.otvor(st); o.schema.ukaz(st); o.kresli();
  }
  kresli() {
    const { o, i } = this, k = KROKY[i], n = KROKY.length, spoj = o.kol.spoj(), caka = !k.od || o.kol.novy(k.od) ? '' : spoj ? k.caka : 'Server premávky teraz neodpovedá, skús to o chvíľu znova.', H = `<div class="ph"><small>Návod, krok ${i + 1} z ${n}</small><button data-n="von" aria-label="Zavrieť návod">Zavrieť</button></div><h3>${k.n}</h3>${caka ? `<p class="caka"><b>Zatiaľ nejde.</b> ${caka}</p>` : ''}${k.gvd && o.gvdZam ? `<p class="caka"><b>Len vlaky mimo grafikonu.</b> Vlakom podľa grafikonu to smie zmeniť len správca.</p>` : ''}${((o.uzky() && k.tel) || k.t).map((t) => `<p>${t}</p>`).join('')}${k.f ? `<ul>${k.f.map(([f, t]) => `<li><u style="background:${f}"></u>${t}</li>`).join('')}</ul>` : ''}${k.ukaz && !caka ? `<button data-n="ukaz">${UKAZ[k.ukaz]}</button>` : ''}<div class="pd"><button data-n="spat"${i ? '' : ' disabled'}>Späť</button><button class="main" data-n="${i < n - 1 ? 'dalej' : 'von'}">${i < n - 1 ? 'Ďalej' : 'Hotovo'}</button></div>`;
    this.el.innerHTML = H; this.el.scrollTop = 0;
  }
}
