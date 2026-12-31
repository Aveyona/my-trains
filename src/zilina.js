// Misie okolo papierne a teplárne v Žiline (data/misie-zilina.json): predstieranie plnej váhy, výhovorky výpravcom a tlačenie vozňov na skládku podľa hlásení. Miesta zastavenia v areáli sú v src/mondi.js.
/** kroky, ktoré plní sám vodič; pomocníkovi sa nerátajú, rovnako na serveri includes/karci.php a includes/zilina.php */
export const VODIC = new Set(['meranie', 'setrit', 'svpriec', 'zvaha1', 'zvaha2', 'zvyh1', 'zvyh2', 'zvyh3', 'zsklad', 'racpsy', 'racklob', 'raclit1', /* ostatné zo zoznamu na serveri, inak by sa poradie úloh druhého hráča posunulo (mytn_karci_ulohy v includes/karci.php) */ 'podbitie', 'lozisko', 'ladvyp1', 'ladvyp2', 'hrvaha', 'hrhladko', 'pstpocet', 'pstsvetlo', 'pstzel1', 'pstzel2', 'pstlist', 'pstrych1', 'pstrych2', 'dvojca', 'nenapad', 'kacky', 'tichy', 'pena', 'turteplo']);
/** predstieranie váhy: o koľko metrov sa začne, dĺžka, najväčšie zrýchlenie a brzdenie v m/s², koľko sekúnd to inšpektor znesie, rýchlosti */
export const VAHA = { od: 800, dl: 2500, a: 0.22, b: 0.5, s: 6, lim: { zvaha1: 60, zvaha2: 50 } };
/** skládka: koľaj a metre, kde má stáť čelo vozňov (to isté ako AREALY[-55]), odkiaľ sa navádza, tolerancia pred a za, najviac km/h */
export const SKLADKA = { e: 11434, s: 240, od: 400, pred: 20, za: 15, v: 8, ticho: 25, caka: 60 };
const kde = (d) => (d >= 1000 ? (d / 1000).toFixed(1).replace('.', ',') + ' km' : Math.max(0, Math.round(d / 10) * 10) + ' m');
const HLAS = { 1: 'Pokračuj, ešte je ďaleko.', 2: 'Spomaľ, už sa blížiš.', 3: 'Krokom, posledné metre.', 4: 'Stoj! Zastav!' };
const NAV = { d: 0, t: -1e9 }, DV = { spol: null };
/** dvojica hráčov zo src/spolocne.js, dostane ju pri štarte src/karci.js */
export const nastavDvojicu = (spol) => { DV.spol = spol; };
/** druhý hráč, ktorý vodiča navádza, alebo null */
export const druhy = () => { const s = DV.spol, d = s && s.d; return d && d.vediem && d.rola === 'vozmajster' && s.druhy() ? d : null; };
/** tlačia sa práve vozne na skládku? Kým sa netrafia pod prístrešok, uhlie sa nesype. */
export const naSkladke = () => performance.now() - NAV.t < 1500;
/** poloha vozňov pre druhého hráča, posiela sa s polohou vlaku */
export const navVon = (m) => (m && m.vl === 'hzil3' && naSkladke() ? { nav: Math.max(1, Math.min(900, Math.round(NAV.d) + 100)) } : {});

/** otázky zvedavých výpravcov: [otázka, dobrá výhovorka, prezradenie, čo povie, keď uverí, čo sa stane, keď neuverí] */
const OTAZKY = {
  zvyh1: [
    ['Vlak do Trenčína, v poriadku nemám napísané, čo veziete. Čo je to?', 'Filtračný papier pre závody', 'Niečo, čo doma nemáte', 'Filtračný papier? To nepotrebujem. Šťastnú cestu.', 'A čo doma nemáme? Počkajte! Na ďalšej stanici chýba dvanásť kotúčov.'],
    ['Vlak do Trenčína, skladník vraví, že máte ľahký náklad. Veziete perie?', 'Kartón na krabice', 'Skoro, tiež je mäkké', 'Kartón, dobre. Zapisujem.', 'Mäkké, biele a v kotúčoch? Volám manželke! Na ďalšej stanici chýba dvadsať kotúčov.'],
  ],
  zvyh2: [
    ['Tu výpravca. Prečo na vás na nástupišti čaká rad ľudí s taškami?', 'Čakajú na osobný vlak', 'Asi sa to už rozkríklo', 'Aha, osobný mešká. Povolené, choďte.', 'Čo sa rozkríklo? Už utekajú k vozňom! Štyridsať kotúčov je preč.'],
    ['Tu výpravca. Kolega tvrdí, že veziete strategickú surovinu. Je to pravda?', 'Áno, drevnú vlákninu', 'Áno, dvojvrstvovú', 'Vláknina, to znie nudne. Voľno.', 'Dvojvrstvovú? V stanici už stojí rad. Tridsať kotúčov je preč.'],
  ],
  zvyh3: [
    ['Posledná kontrola pred Trenčínom. Môžem sa pozrieť do vozňa?', 'Je zaplombovaný, žiaľ', 'Len ak si nič nevezmete', 'Plomba je plomba. Choďte.', 'Čo by som si mal vziať? Aha! Päťdesiat kotúčov je preč, výpravca má na rok pokoj.'],
    ['Pred Trenčínom ešte jedna vec. Z vozňa vám veje niečo biele.', 'To je baliaci papier', 'Prosím, neťahajte za to', 'Baliaci papier, dobre. Priviažte ho.', 'Už ťahám a nemá to konca! Celý kotúč je na nástupišti.'],
  ],
};
/** pridá úlohy k misiám vysielačky (src/radio-misie.js) */
export function pridajZilinu(P) {
  const kP = P.kPrameni;
  P.kPrameni = function (k) {
    if (k !== 'zsklad') return kP.call(this, k); const { net, trat } = this.h, c = net.edges[SKLADKA.e] && trat.h.celo(1); if (!c || !c.l) return null;
    for (const q of net.ahead(c.l, 1, 2600)) { const d = (SKLADKA.s - q.from) * q.sign; if (q.e === SKLADKA.e && d >= 0 && d <= q.len + 0.01) return { e: SKLADKA.e, s: SKLADKA.s, sm: q.sign, d: q.d0 + d }; } return null;
  };
  // ------------------------------------------------------------ predstieranie plnej váhy (misia Ľahké debny)
  for (const k of ['zvaha1', 'zvaha2']) {
    const lim = VAHA.lim[k];
    P['z_' + k] = function () { return VAHA.od + VAHA.dl + 400 > this.h.trat.h.koniec() ? null : { lim, t: k === 'zvaha1' ? `V papieroch máte dvesto ton strojov. O ${kde(VAHA.od)} si zapíšem, ako sa vlak rozbieha. S takou váhou sa predsa ide pomaly, najviac ${lim} km/h.` : `Ešte raz sa pozriem, ako taký ťažký vlak brzdí. Začnem o ${kde(VAHA.od)}, najviac ${lim} km/h.` }; };
    P['k_' + k] = function (s, dt, v) {
      const d = this.h.S.dist - s.D0 - VAHA.od, a = dt > 0 && s.v0 !== undefined ? (v - s.v0) / dt : 0; s.v0 = v; s.a = (s.a || 0) + (a - (s.a || 0)) * Math.min(1, dt / 1.2); s.d = -d;
      if (d < 0) { s.txt = `Inšpektor si berie zápisník. O ${kde(-d)} choď najviac ${lim} km/h, rozbiehaj sa aj brzdi zľahka.`; return; }
      const rych = v * 3.6 > lim + 4, roz = s.a > VAHA.a, brz = s.a < -VAHA.b, zle = rych || roz || brz; s.pod = Math.min(1, d / VAHA.dl);
      s.zle = zle ? s.zle + dt : Math.max(0, s.zle - dt / 4); if (s.zle > VAHA.s) return this.hotovo(false, 'Inšpektor sa zamračil a napísal si, že na dvesto ton je tento vlak akýsi čulý.');
      s.txt = rych ? `Ťažký vlak nejde tak rýchlo, spomaľ zľahka na ${lim} km/h!` : roz ? 'Takto sa ťažký vlak nerozbehne, uber ťah!' : brz ? 'Ťažký vlak tak rýchlo nezastaví, povoľ brzdu!' : `Inšpektor prikyvuje. Drž najviac ${lim} km/h, ešte ${kde(VAHA.dl - d)}.`;
      if (d >= VAHA.dl) this.hotovo(true, k === 'zvaha1' ? 'Inšpektor zapísal: rozjazd ťažkého vlaku v poriadku.' : 'Inšpektor zapísal: brzdenie ťažkého vlaku v poriadku. Zápisník zavrel.');
    };
  }
  // ------------------------------------------------------------ výhovorky (misia Strategická surovina)
  for (const k of Object.keys(OTAZKY)) {
    P['z_' + k] = function () { return { q: OTAZKY[k][Math.random() * OTAZKY[k].length | 0], t: 'Vlak do Trenčína, tu výpravca. Mám na vás jednu otázku.' }; };
    P['k_' + k] = function (s) {
      s.txt = 'Výpravca sa chystá niečo opýtať.'; if (s.pyt || this.T - s.t0 < 4) return; s.pyt = 1; const [t, dob, zla, uver, prez] = s.q, pr = Math.random() < 0.5;
      this.pytaj('Výpravca', t, pr ? dob : zla, pr ? zla : dob, 30, (i) => (i < 0 ? this.hotovo(false, 'Mlčíte? Tak to si pozriem sám. Na ďalšej stanici chýba desať kotúčov.') : this.hotovo((i === 0) === pr, (i === 0) === pr ? uver : prez)));
    };
  }
  // ------------------------------------------------------------ naslepo na skládku (misia Tisíc ton do rána)
  P.z_zsklad = function () { const L = this.kPrameni('zsklad'); if (!L || L.d < 60) return null; const { net } = this.h; return { ...L, a: net.at(L.e, L.s, {}), y: net.y(L.e, L.s), t: `Vozne tlačte krokom pod prístrešok, najviac ${SKLADKA.v} km/h. Koniec vlaku z rušňa nevidíte, budeme vám hlásiť.` }; };
  P.k_zsklad = function (s, dt, v, d) {
    const D = druhy(), now = performance.now(); NAV.d = d; NAV.t = now; s.tajne = D ? 1 : 0; s.hl = s.hl || 'Tlač vozne pomaly.'; if (D && s.zn === undefined) { s.zn = D.znav || 0; s.tP = this.T; }
    if (d < -SKLADKA.za) return this.hotovo(false, 'Vozne prešli za prístrešok a uhlie sa vysype vedľa. Do rána ho nahrnú späť.'); if (d < SKLADKA.od && this.rychlo(s, dt, SKLADKA.v, 'Na skládku si tlačil vozne príliš rýchlo. Robotníci museli odskočiť.')) return;
    if (D && D.znav && D.znav !== s.zn) { s.zn = D.znav; s.tP = this.T; s.po = D.znav % 10; s.hl = HLAS[s.po]; this.h.radio(D.meno, s.hl); }
    if (!D || this.T - s.tP > SKLADKA.ticho) { // sám hráč, alebo druhý hráč mlčí: hlási skládka
      const m = [300, 200, 100, 50, 20, 5].filter((x) => d <= x).pop(); if (m && m !== s.m) { s.m = m; s.po = m <= 5 ? 4 : m <= 50 ? 3 : m <= 100 ? 2 : 1; s.hl = m <= 5 ? HLAS[4] : `Ešte ${m} metrov${m <= 50 ? ', krokom' : ''}.`; this.h.radio('Skládka teplárne', s.hl); }
    }
    if (v < 0.05 && d < SKLADKA.od) { s.stat = (s.stat || 0) + dt; if (d <= SKLADKA.pred && s.stat > 1.5) return this.hotovo(true, 'Presne! Všetky vozne stoja pod prístreškom.'); if (s.stat > SKLADKA.caka) return this.hotovo(false, 'Posledné vozne ostali pred prístreškom. Uhlie sa vysype aj vedľa, do rána ho nahrnú.'); } else s.stat = 0;
    s.txt = v * 3.6 > SKLADKA.v + 2 && d < SKLADKA.od ? `Spomaľ, tlač vozne najviac ${SKLADKA.v} km/h!` : D ? `Koniec vlaku nevidíš. ${D.meno} hlási: ${s.hl}` : `Skládka hlási: ${s.hl}`;
  };
}
/** riadok Teraz pri tlačení na skládku s druhým hráčom: metre vodič nevidí, null = ukáže sa bežný návod so vzdialenosťou */
export function naSkladku(s, S) {
  if (!s.tajne) return null; const stoj = s.po === 4, ide = Math.abs(S.v) > 0.05; if (stoj) return { t: ide ? 'Zastav!' : 'Stoj, čakaj na ďalšie hlásenie.', p: s.txt, zle: ide ? 1 : 0 };
  return { t: `Tlač vozne najviac ${s.po === 3 ? 4 : SKLADKA.v} km/h.`, p: s.txt };
}
/** panel druhého hráča: vidí, koľko metrov chýba, a hlási to vodičovi; false = teraz sa nenavádza */
export function navadza(K, d) {
  const { spol, volby, S } = K.h, q = d.rola === 'vozmajster' && !d.vediem && S.sleduj === d.s && spol.druhy(), n = q && q.d && q.d.nav; if (!n) return false;
  const m = n - 100, posli = (h) => () => { if (K.nvT && performance.now() - K.nvT < 1200) return; K.nvT = performance.now(); K.nvH = h; spol.volaj({ akcia: 'zilnav', h }); K.t = 1; K.krok(0); }, rada = m > 100 ? 1 : m > 50 ? 2 : m > 8 ? 3 : 4, T = [, 'Pokračuj', 'Spomaľ', 'Krokom', 'Stoj!'];
  volby.ukaz('karci', { nadpis: 'Navádzanie na skládku', pod: `${Math.round(Math.abs((q.d.v || 0) * 3.6))} km/h`, text: `<b>Teraz:</b> ${m > 0 ? `Vozňom chýba <b>${m} m</b> pod prístrešok.` : m > -SKLADKA.za ? 'Vozne sú pod prístreškom, zastav vlak!' : 'Vozne idú za prístrešok, zastav vlak!'} Vodič ich nevidí, hlás mu, čo má robiť. Hlásenie príde o chvíľu, preto volaj radšej skôr.${K.nvH ? ` Naposledy si hlásil: ${T[K.nvH]}` : ''}`, volby: [1, 2, 3, 4].map((h) => ({ t: T[h], main: h === rada, f: posli(h) })) }); return true;
}
