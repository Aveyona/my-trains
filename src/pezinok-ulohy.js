// Úlohy v misiách drevárskeho závodu Pezinok (data/misie-pezinok.json). Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js, kompas a lepkavá páka sú v src/pezinok-misia.js.
/** cena lístka v grajciaroch podľa triedy (Bratislava – Pezinok v roku 1841) a mince na vydávanie; 1 zlatý = 60 grajciarov. Že sa vydávalo práve z týchto mincí, je úsudok */
export const CENY = [0, 45, 28, 22], ZLATY = 60, MINCE = [20, 10, 5, 3, 1], TRIEDA = ['', 'Prvá trieda', 'Druhá trieda', 'Tretia trieda'];
/** [čo robiť teraz, tlačidlá alebo lístky, koľkokrát, hotovo]; listky = hostia: [čo o nich vidí vodič v zozname, trieda, koľko dajú predavačovi]. Posledný krok je zrátanie pokladnice */
const L = (listky, ok) => ['Predaj hosťom lístky.', { listky }, listky.length + 1, ok];
export const PEZINOK = {
  // Lepí sa to
  xpez21: ['Umy páku teplou vodou.', ['Odlepiť lakeť od pultu', 'Poliať páku teplou vodou', 'Poutierať ju handrou', 'Odlepiť handru od páky'], 4, 'Páka sa lepí už menej.'],
  xpez22: ['Odlep z páky raňajky.', ['Potiahnuť za rožok', 'Odlepiť z rožka cestovný poriadok', 'Odlepiť z poriadku vlastný rukáv', 'Utrieť páku'], 4, 'Raňajky sú dole a páka sa hýbe ľahšie.'],
  xpez23: ['Obráň páku od peria.', ['Zavrieť okienko', 'Pozbierať perie z páky', 'Vytiahnuť pierko z vlastných vlasov', 'Umyť páku teplou vodou'], 4, 'Perie je dole a páka sa lepí menej.'],
  // Vydaj z jedného zlatého: vodič číta zoznam a hlási triedu, predavač vydáva z mincí
  xpez31: L([['Starosta s kufrom, ktorý nesie niekto iný. V zozname má: <b>najdrahšie miesto, aké máte</b>.', 1, 60], ['Školníčka. V zozname má: <b>hocikde, len nech je to najlacnejšie</b>.', 3, 60], ['Pani učiteľka. V zozname má: <b>nie medzi pánov, ale ani medzi sliepky</b>.', 2, 60]], 'Pokladnica sedí, vlak môže ísť.'),
  xpez32: L([['Vinár s košíkom. V zozname má: <b>stredná cena, stredné pohodlie</b>.', 2, 40], ['Pán, ktorý si utiera lavičku vreckovkou. V zozname má: <b>nič lacnejšie ako prvá</b>.', 1, 120], ['Študent. V zozname má: <b>najlacnejšie miesto a ešte sa pýta na zľavu</b>.', 3, 30]], 'Pokladnica sedí, vlak môže ísť.'),
  xpez33: L([['Ženích. V zozname má: <b>dnes len to najlepšie</b>.', 1, 60], ['Harmonikár. V zozname má: <b>najlacnejšie, harmonika sa vraj neráta</b>.', 3, 40], ['Svokra. V zozname má: <b>o triedu nižšie než ženích, nech vidí, ako šetrím</b>.', 2, 120]], 'Pokladnica sedí, svadba môže ísť.'),
};
/** úlohy, ktoré sám hráč urobí tlačidlami; lístky potrebujú dvoch */
export const jePezinok = (k) => !!PEZINOK[k] && !PEZINOK[k][1].listky;
export const listkyUlohy = (k) => (PEZINOK[k] && PEZINOK[k][1].listky) || null;
/** koľko má byť v pokladnici po všetkých hosťoch */
export const trzba = (q) => q.reduce((s, h) => s + CENY[h[1]], 0);
/** tri možnosti pre pokladnicu, správna je zakaždým na inom mieste */
export const pokladnica = (q) => { const t = trzba(q), M = [t, t - 7, t + 10], k = t % 3; return M.map((_, i) => M[(i + k) % 3]); };
const suma = (g) => (g >= ZLATY ? `${Math.floor(g / ZLATY)} zl.${g % ZLATY ? ` a ${g % ZLATY} gr.` : ''}` : `${g} gr.`);

/** vodič: podľa zoznamu nahlási triedu; true = panel je jeho. K = Karci */
export function listkyVodic(K, d, i) {
  const k = i >= 0 && K.h.udal.u ? K.h.udal.u.k : '', q = listkyUlohy(k); if (!q || !(d.karc > i)) return false; const n = (d.karp || [])[0] === i ? d.karp[1] : 0, H = d.karh || [], caka = H[0] === i && H[1] === n, { volby, snd, toast } = K.h;
  if (n >= q.length) { volby.ukaz('karci', { nadpis: 'Zoznam hostí', pod: `${n} z ${q.length}`, text: '<b>Teraz:</b> Stoj, predavač ráta pokladnicu. Vlak môže ísť, až keď sedí.', volby: [] }); return true; }
  const [co, treba] = q[n], daj = (t) => { if (K.ide) return; if (t !== treba) { snd.beep(300, 0.2); toast('To nesedí so zoznamom, <b>prečítaj si ho znova</b>.', 'bad'); return; } snd.beep(880, 0.08); K.posli({ akcia: 'karstoj', i, n, hvizd: t }); K.t = 1; };
  volby.ukaz('karci', { nadpis: 'Zoznam hostí', pod: `${n} z ${q.length}`, text: `<b>Teraz:</b> ${caka ? `Nahlásená je ${TRIEDA[treba].toLowerCase()}. Počkaj, kým predavač vydá.` : `${co}<br>Do ktorej triedy patrí?`}`, volby: caka ? [] : [1, 2, 3].map((t) => ({ t: TRIEDA[t], f: () => daj(t) })) }); return true;
}
/** predavač: počuje triedu, pozrie cenník a z mincí poskladá výdavok; K.n = koľký hosť, f = krok hotový, H = vlastná postava alebo null */
export function listkyPredavac(K, d, i, D, f, H) {
  const q = D[1].listky, n = K.n, { volby, snd, toast } = K.h, zn = () => { K.t = 1; K.krok(0); }, V = [], kl = `${K.k}.${n}`; if (K.pokl !== kl) { K.pokl = kl; K.vyd = 0; }
  const cennik = `<br>Cenník: ${[1, 2, 3].map((t) => `${TRIEDA[t].toLowerCase()} ${CENY[t]} gr.`).join(', ')}. 1 zlatý = ${ZLATY} gr.`; let t = D[0]; const hotovo = () => (H ? H.rob(c, f) : f()), c = H && H.ciel(K.k.slice(0, -1), n, D[2], 'Predať lístok'), k = c && H.kam(c); if (H) { H.akcia = null; H.ukaz(k); }
  if (H && H.praca) t = 'Podávaš lístok…';
  else if (H && !k.tu) { t = `${k.cez ? k.cez + ' ' : ''}${k.pomoc ? '' : K.kde({ ...k, cez: '' }, 'Hosť s lístkom')}`; if (k.pomoc) { V.push({ t: k.pomoc.t, main: 1, f: () => { k.pomoc.f(); zn(); } }); H.akcia = k.pomoc.f; } V.push({ t: 'Presunúť ma na miesto', f: () => { H.presun(c); zn(); } }); }
  else if (n >= q.length) { t = `Zrátaj pokladnicu. Predal si: ${q.map((h) => TRIEDA[h[1]].toLowerCase()).join(', ')}. Koľko v nej má pribudnúť?`; const dobre = trzba(q); for (const m of pokladnica(q)) V.push({ t: suma(m), f: () => { if (m !== dobre) { snd.beep(300, 0.2); toast('Toľko to nie je, <b>zrátaj ceny lístkov znova</b>.', 'bad'); return; } hotovo(); zn(); } }); }
  else {
    const h = d.karh || [], tr = h[0] === i && h[1] === n ? h[2] : 0, dal = q[n][2]; if (!tr) t = `Hosť ti podáva <b>${suma(dal)}</b>. Čakaj, kým rušňovodič nahlási jeho triedu.`;
    else {
      const treba = dal - CENY[tr]; t = `Rušňovodič hlási: <b>${TRIEDA[tr].toLowerCase()}</b>. Hosť dal <b>${suma(dal)}</b>. V ruke máš na vydanie <b>${K.vyd} gr.</b>`;
      if (K.vyd) V.push({ t: `Vydať ${K.vyd} gr.`, main: 1, f: () => { if (K.vyd !== treba) { snd.beep(300, 0.2); toast(K.vyd > treba ? 'Hosť sa usmieva. Dávaš mu <b>priveľa</b>, prerátaj to.' : 'Hosť nechá ruku vystretú. Je to <b>málo</b>, prerátaj to.', 'bad'); K.vyd = 0; return zn(); } snd.beep(990, 0.1); hotovo(); zn(); } }); for (const m of MINCE) V.push({ t: `+ ${m}`, f: () => { K.vyd = Math.min(150, K.vyd + m); snd.beep(760, 0.03); zn(); } }); if (K.vyd) V.push({ t: 'Vziať späť', f: () => { K.vyd = 0; zn(); } });
    }
  }
  volby.ukaz('karci', { nadpis: 'Predavač lístkov', pod: `${n} z ${D[2]}`, text: `<b>Teraz:</b> ${t}${cennik}`, volby: V });
}
