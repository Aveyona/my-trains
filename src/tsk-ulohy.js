// Úlohy v misiách z dielne vozňov a nákladných skladov pri stanici Trnava (data/misie-tsk.json). Kreslí ich src/karci.js, miesta sú v src/pomocnik-miesta.js, jazdné úlohy v src/tsk.js.
/** [čo robiť teraz, tlačidlo alebo hľadanie, koľkokrát, hotovo]; hodiny = príprava hodín, spustia sa až na znamenie vodiča presne na celú minútu */
export const TSK = {
  // Kapor v cisterne
  xtsk11: ['Kapry lapajú po dychu. Pusti im do vody vzduch.', ['Otvoriť poklop', 'Spustiť hadicu do vody', 'Pustiť vzduch', 'Zavrieť poklop'], 4, 'Kapry znova plávajú a tvária sa urazene.'],
  xtsk12: ['Jeden kapor vyskočil. Nájdi ho skôr než mačka výpravcu.', { n: 7, co: 'miesto', zle: 'sa mrská, je to kapor', dobre: 'je prázdne', kl: 'Pozrieť ďalej', ozn: 'Vrátiť kapra do vody' }, 1, 'Kapor je späť vo vode. Mačka odišla naprázdno.'],
  // Noc, keď sa sťahovala stanica
  xtsk21: ['Priprav hodiny pre stanicu Cífer.', { hodiny: ['Otvoriť skrinku hodín', 'Nastaviť ručičky na celú minútu'] }, 3, 'Hodiny idú na sekundu presne.'],
  xtsk22: ['Priprav hodiny pre stanicu Pezinok.', { hodiny: ['Rozbaliť hodiny z deky', 'Natiahnuť pero a nastaviť ručičky'] }, 3, 'Aj posledné hodiny idú presne.'],
  // Vlak číslo 919
  xtsk41: ['Zohrej ľudí, kým pôjdu znova do snehu.', ['Rozdeliť chlieb', 'Naliať horúci čaj', 'Vymeniť mokré rukavice', 'Rozdať lopaty'], 4, 'Všetci sú najedení a majú suché rukavice.'],
  xtsk42: ['Jedna lopata má prasknutú rúčku. Nájdi ju skôr, než sa zlomí v snehu.', { n: 8, co: 'lopata', zle: 'má prasknutú rúčku', dobre: 'je celá', kl: 'Pozrieť ďalšiu', ozn: 'Vymeniť rúčku' }, 1, 'Všetky lopaty sú pevné.'],
};
/** úlohy, ktoré sám hráč urobí tlačidlami; hodiny potrebujú dvoch */
export const jeTsk = (k) => !!TSK[k] && !TSK[k][1].hodiny;

/** znamenie smie prísť o toľko sekúnd vedľa celej minúty a druhý hráč má toľko sekúnd, aby hodiny spustil */
export const PRESNE = 1.5, STIHNI = 8;
/** o koľko sekúnd je čas vedľa najbližšej celej minúty, záporné = ešte nebola */
export const vedlaMinuty = (t) => { const s = (t % 60000) / 1000; return s > 30 ? s - 60 : s; };
const dve = (n) => String(n).padStart(2, '0');
/** hodiny s ručičkami a časom na Slovensku */
export function cifernik(t) {
  const [h, m, s] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).format(t).split(':').map(Number), r = (u, d, w, f) => `<line x1="40" y1="40" x2="${(40 + Math.sin(u) * d).toFixed(1)}" y2="${(40 - Math.cos(u) * d).toFixed(1)}" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`, K = Math.PI * 2;
  const c = [...Array(12)].map((_, i) => { const a = K * i / 12; return `<line x1="${(40 + Math.sin(a) * 31).toFixed(1)}" y1="${(40 - Math.cos(a) * 31).toFixed(1)}" x2="${(40 + Math.sin(a) * 35).toFixed(1)}" y2="${(40 - Math.cos(a) * 35).toFixed(1)}" stroke="#222" stroke-width="${i % 3 ? 1.5 : 3}"/>`; }).join('');
  return `<svg viewBox="0 0 80 80" width="72" height="72" style="float:right;margin:0 0 4px 10px" aria-hidden="true"><circle cx="40" cy="40" r="38" fill="#f4efe0" stroke="#3b3a36" stroke-width="3"/>${c}${r(K * (h % 12 + m / 60) / 12, 19, 4, '#222')}${r(K * (m + s / 60) / 60, 28, 3, '#222')}${r(K * s / 60, 32, 1.5, '#b3202a')}</svg><b>${dve(h)}:${dve(m)}:${dve(s)}</b>`;
}
/** vodič: keď sú hodiny nastavené, dá presne na celú minútu znamenie; K = Karci. true = panel je jeho */
export function hodinyVodic(K, d, i) {
  const { volby, snd, toast, udal } = K.h, k = i >= 0 && udal.u ? udal.u.k : '', q = TSK[k] && TSK[k][1].hodiny; if (!q || !(d.karc > i)) return false; const n = (d.karp || [])[0] === i ? d.karp[1] : 0, H = d.karh || [], dal = H[0] === i && H[1] === n, t = Date.now(), ukaz = (text, V = []) => volby.ukaz('karci', { nadpis: 'Znamenie na celú minútu', pod: '', text: `${cifernik(t)}<br><b>Teraz:</b> ${text}`, volby: V });
  if (n < q.length) ukaz('Druhý hráč nastavuje hodiny. Počkaj, kým bude hotový.');
  else if (dal) ukaz('Znamenie si dal. Druhý hráč spúšťa hodiny.');
  else ukaz(`Hodiny čakajú${n > q.length ? ' na nové znamenie' : ''}. Keď bude sekundová ručička presne hore, daj znamenie.`, [{ t: 'Dať znamenie', main: 1, f: () => { if (K.ide) return; const o = vedlaMinuty(Date.now()); if (Math.abs(o) > PRESNE) { snd.beep(300, 0.2); toast(`Znamenie musí padnúť <b>na celú minútu</b>. Teraz je ${Math.abs(Math.round(o))} s ${o < 0 ? 'pred ňou' : 'po nej'}.`, 'bad'); return; } snd.beep(1320, 0.35); K.posli({ akcia: 'karstoj', i, n, hvizd: 1 }); K.t = 1; } }]);
  return true;
}
/** druhý hráč: pripraví hodiny a po znamení ich do niekoľkých sekúnd spustí. Keď to nestihne, čaká na ďalšiu celú minútu */
export function hodinyDruhy(K, d, i, D, T) {
  const { volby, snd, toast, spol } = K.h, q = D[1].hodiny, H = d.karh || [], t = Date.now(), ukaz = (text, V = []) => volby.ukaz('karci', { nadpis: 'Hodinár', pod: '', text: `${cifernik(t)}<br><b>Teraz:</b> ${text}`, volby: V }), krok = () => { K.n++; K.hodO = 0; spol.volaj({ akcia: 'karkrok', i, n: K.n }); K.t = 1; };
  if (K.hodU !== K.k) { K.hodU = K.k; K.hodS = 0; K.hodZ = ''; K.hodO = 0; } K.hodO += T;
  if (K.hodS) { if (!K.ide && !(d.kar >> i & 1)) K.posli({ akcia: 'karkrok', i }).then(() => { const e = K.d; if (e && e.kar >> i & 1) { snd.beep(990, 0.25); toast(`<b>${D[3]}</b>`); } }); return ukaz(D[3]); } // pri výpadku siete sa hlásenie pošle znova
  if (K.n < q.length) return ukaz(`${D[0]} Znamenie ti dá rušňovodič.`, [{ t: q[K.n], main: 1, f: () => { snd.beep(880, 0.06); krok(); } }]);
  if ((!d.karp || d.karp[0] !== i || d.karp[1] < K.n) && K.hodO > 2.5) { K.hodO = 0; spol.volaj({ akcia: 'karkrok', i, n: K.n }); }
  const zn = H[0] === i && H[1] === K.n, kl = `${i}.${K.n}`; if (zn && K.hodZ !== kl) { K.hodZ = kl; K.hodT = t; snd.beep(1320, 0.35); } const po = zn ? (t - K.hodT) / 1000 : 0;
  if (zn && po > STIHNI && K.n < 19) { toast('Hodiny ostali stáť priskoro. Počkaj na <b>ďalšie znamenie</b>.', 'bad'); krok(); return ukaz('Počkaj na ďalšie znamenie.'); }
  ukaz(zn ? 'Znamenie! Hneď spusti hodiny.' : 'Ruku nechaj na kyvadle a čakaj na znamenie. Príde presne na celú minútu.', [{ t: 'Spustiť hodiny', main: 1, f: () => { if (!zn) { snd.beep(300, 0.2); toast('Ešte neprišlo znamenie, hodiny by išli zle.', 'bad'); return; } K.hodS = 1; K.t = 1; K.krok(0); } }]);
}
