// Výcvik pilota v menu My Planes: príručka po kapitolách a cvičný test. Obdoba Výcviku rušňovodiča (src/vycvik.js), zatiaľ bez odmeny a bez zápisu na server.
// Čísla o rogale sú zo src/lietanie.js a src/letisko-liskova.js, pri ich zmene oprav aj text. Pravidlá vyhýbania sú skutočné.
const KAP = [
  ['Ako krídlo letí', ['Rogalo bez motora vždy klesá voči vzduchu. Vyššie sa dostaneš len tam, kde vzduch stúpa rýchlejšie, ako ty klesáš.', 'Najpokojnejšie letí okolo 40 km/h. Keď spomalíš pod 30 km/h, krídlo prestáva niesť. Najviac letí asi 65 km/h, vtedy však rýchlo stráca výšku.', 'V ostrej zákrute klesáš rýchlejšie ako v priamom lete. Zatáčaj plynulo a s dostatkom výšky.']],
  ['Štart z kopca', ['Štartuje sa vždy proti vetru. Kam fúka, ukazuje stužka na štartovisku.', 'Podrž |W| a rozbehni sa dolu svahom. Nepúšťaj ho, kým sa nohy neodlepia od zeme.', 'Po odlepení nechaj rogalo nabrať rýchlosť a až potom zatáčaj. Prvú zákrutu rob smerom od kopca.']],
  ['Stúpanie nad svahom', ['Keď vietor narazí na kopec, musí stúpať hore po svahu. Nad náveternou stranou preto získavaš výšku.', 'Lietaj pozdĺž hrebeňa tam a späť, zákruty rob od svahu do voľného priestoru.', 'Za hrebeňom vzduch padá dole. Na záveternú stranu nelietaj nízko.']],
  ['Stúpavé prúdy', ['Slnko zohrieva zem nerovnomerne a teplý vzduch stúpa v prúdoch. Prezradia ich krúžiace vtáky a kopovité oblaky.', 'Variometer pípa, keď stúpaš. Keď sa ozve, začni krúžiť a drž sa tam, kde pípa najčastejšie.', 'Keď prúd stratíš, leť rovno a hľadaj ďalší. Vždy si nechaj výšku na cestu na pristátie.']],
  ['Pristátie', ['Miesto si vyber včas: rovnú lúku bez stromov, vedenia a koľají.', 'Pristáva sa proti vetru. Nad zemou letíš pomalšie a dobeh je kratší.', 'Vyrovnaj krídla a tesne nad zemou podrž |S|. Rogalo spomalí a ľahko dosadne.']],
  ['Motorové rogalo', ['Motorové rogalo má kolesá a štartuje z letiska. |W| pridáva plyn a stúpa, |S| klesá a na zemi brzdí.', 'Na vzlet potrebuješ rýchlosť. Drž plyn a smer dráhy, kým sa kolesá neodlepia.', 'Na pristátie začni klesať už pred letiskom a na dráhu mier rovno.']],
  ['Prednosť vo vzduchu', ['Keď letíte oproti sebe, obaja uhnú doprava.', 'Na svahu má prednosť ten, kto má svah po svojej pravej ruke. Kto ho má vľavo, uhne od kopca.', 'V stúpavom prúde krúžia všetci rovnakým smerom. Smer určí ten, kto prišiel prvý.']],
];
/** [otázka, správna odpoveď, ďalšie odpovede, kapitola] */
const OTAZKY = [
  ['Ktorým smerom sa štartuje?', 'Proti vetru', ['Po vetre', 'Na smere vetra nezáleží'], 1],
  ['Čo na štarte ukazuje smer vetra?', 'Stužka', ['Variometer', 'Kompas na hrazde'], 1],
  ['Kde získaš výšku, keď fúka na kopec?', 'Nad náveternou stranou', ['Za hrebeňom', 'Nad stredom údolia'], 2],
  ['Čo robí vzduch tesne za hrebeňom?', 'Klesá', ['Stúpa', 'Stojí'], 2],
  ['Čo znamená pípanie variometra?', 'Stúpaš', ['Letíš príliš rýchlo', 'Blížiš sa k zemi'], 3],
  ['Čo spravíš, keď nájdeš stúpavý prúd?', 'Začneš v ňom krúžiť', ['Zrýchliš a preletíš ho', 'Hneď pristaneš'], 3],
  ['Čo prezradí stúpavý prúd?', 'Krúžiace vtáky', ['Rovná hladina jazera', 'Hmla v údolí'], 3],
  ['Čo spravíš tesne nad zemou pri pristátí?', 'Vyrovnáš krídla a spomalíš', ['Zrýchliš', 'Ostro zatočíš'], 4],
  ['Čo sa stane, keď letíš príliš pomaly?', 'Krídlo prestane niesť', ['Rogalo začne stúpať', 'Nič, je to najbezpečnejšie'], 0],
  ['Ako sa zmení klesanie v ostrej zákrute?', 'Klesáš rýchlejšie', ['Klesáš pomalšie', 'Nezmení sa'], 0],
  ['Dvaja piloti letia oproti sebe. Kto uhne?', 'Obaja doprava', ['Obaja doľava', 'Len ten nižší'], 6],
  ['Ktorým smerom krúžiš, keď je v prúde už iný pilot?', 'Rovnako ako on', ['Opačne', 'Ako chceš'], 6],
  ['Čím sa na motorovom rogale drží výška?', 'Plynom', ['Mávaním krídel', 'Brzdou'], 5],
];
const POCET = 10, TREBA = 8, mies = (L) => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

/** najlepší výsledok cvičného testu v tomto prehliadači, alebo null */
export const vysledokTestu = (store) => store.get('plTest', null);

export class PlanesVycvik {
  /** el = prvok stránky, h = { esc, store, touch, zmena() } */
  constructor(el, h) {
    Object.assign(this, { el, h, k: Math.min(KAP.length - 1, +h.store.get('plKap', 0) || 0), T: null }); this.kniha();
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || b.disabled) return; const d = b.dataset; if (d.kap !== undefined) { this.k = +d.kap; h.store.set('plKap', this.k); this.kniha(); const A = el.querySelector('article'); if (A.offsetLeft < el.offsetLeft + 60) A.scrollIntoView({ block: 'start' }); /* na mobile je text pod zoznamom kapitol */ } else if (d.vt === 'test') this.test(); else if (d.vt === 'kniha') { this.T = null; this.kniha(); } else if (d.odp !== undefined) this.odpoved(+d.odp); else if (d.vt === 'dalej') { this.T.i++; this.otazka(); } });
  }
  kresli(t) { this.el.innerHTML = t; const s = this.el.closest('section'); if (s) s.scrollTop = 0; }
  kniha() {
    const { h, k } = this, v = vysledokTestu(h.store), klaves = (t) => h.esc(t).replace(/\|(.)\|/g, (_, q) => (h.touch ? (q === 'W' ? 'kruh hore' : 'kruh dole') : `<kbd>${q}</kbd>`));
    this.kresli(`<div class="pl-vy"><div class="pl-vk" role="group" aria-label="Kapitoly">${KAP.map(([t], i) => `<button type="button" data-kap="${i}" aria-pressed="${i === k}">${i + 1}. ${t}</button>`).join('')}</div><article><h3>${k + 1}. ${KAP[k][0]}</h3>${KAP[k][1].map((t) => `<p>${klaves(t)}</p>`).join('')}<p class="pl-pozn">Príručka je pre hru, skutočný letecký výcvik nenahrádza.</p></article></div>
      <div class="dole"><div class="suh"><div>Cvičný test<b>${v === null ? `${POCET} otázok` : `Najlepšie ${v} z ${POCET}${v >= TREBA ? ', splnený' : ''}`}</b></div></div>${k < KAP.length - 1 ? `<button type="button" data-kap="${k + 1}">Ďalšia kapitola</button>` : ''}<button type="button" class="main" data-vt="test">Spustiť test</button></div>`);
  }
  test() { this.T = { i: 0, ok: 0, zle: new Set(), L: mies(OTAZKY).slice(0, POCET).map((o) => ({ o, m: mies([o[1], ...o[2]]) })) }; this.otazka(); }
  otazka() {
    const { T } = this; if (T.i >= T.L.length) return this.koniec(); const { o, m } = T.L[T.i];
    this.kresli(`<div class="pl-ot"><p class="popis">Otázka ${T.i + 1} z ${T.L.length}</p><h3>${o[0]}</h3><div class="pl-odp">${m.map((t, i) => `<button type="button" data-odp="${i}">${t}</button>`).join('')}</div><p class="pl-vys" role="status"></p></div><div class="dole"><button type="button" data-vt="kniha">Späť k príručke</button><i></i><button type="button" class="main" data-vt="dalej" disabled>Ďalej</button></div>`);
  }
  odpoved(i) {
    const { T } = this, { o, m } = T.L[T.i], dobre = m[i] === o[1]; if (dobre) T.ok++; else T.zle.add(o[3]);
    this.el.querySelectorAll('[data-odp]').forEach((b, j) => { b.disabled = true; if (m[j] === o[1]) b.classList.add('ano'); else if (j === i) b.classList.add('nie'); }); this.el.querySelector('.pl-vys').textContent = dobre ? 'Správne.' : `Nesprávne. Správna odpoveď: ${o[1]}.`; const d = this.el.querySelector('[data-vt=dalej]'); d.disabled = false; d.focus();
  }
  koniec() {
    const { T, h } = this, ok = T.ok >= TREBA; if (T.ok > (vysledokTestu(h.store) ?? -1)) h.store.set('plTest', T.ok); this.T = null; if (h.zmena) h.zmena();
    this.kresli(`<div class="pl-ot"><h3>${ok ? 'Test máš splnený' : 'Tentoraz to nevyšlo'}</h3><p>Správne máš ${T.ok} z ${T.L.length}, treba aspoň ${TREBA}.</p>${T.zle.size ? `<p class="popis">Zopakuj si:</p><div class="pl-odp">${[...T.zle].sort().map((i) => `<button type="button" data-kap="${i}">${i + 1}. ${KAP[i][0]}</button>`).join('')}</div>` : ''}</div><div class="dole"><button type="button" data-vt="kniha">Späť k príručke</button><i></i><button type="button" class="main" data-vt="test">Skúsiť znova</button></div>`);
  }
}
