// Aké oblaky sú na oblohe podľa živej predpovede (Open-Meteo cez includes/pocasie.php) alebo podľa počasia hry. Bez Three.js, pre obe hry.
// skladba() povie druhy oblakov, ich výšky a koľko ich je, objekty() z nej rozloží oblaky po okolí tak, že ich každý hráč vidí na tom istom mieste.
// Pravidlá sú zjednodušená synoptika, nie meranie: spodok kopy z rozdielu teploty a rosného bodu (125 m na stupeň), búrkový oblak podľa kódu počasia a energie CAPE, vrstvy podľa oblačnosti v troch patrách.
const med = (x, a, b) => Math.min(b, Math.max(a, x)), nah = (a, b, c) => { const s = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return s - Math.floor(s); };
/** d = { t °C, rb rosný bod °C, obl, ol, om, oh oblačnosť %, cape J/kg, kod WMO, zr mm/h, pre prehánky mm, h výška miesta m }, den = 0 až 1 (ako vysoko je slnko), leto = 0 až 1.
 *  vie, nar = vietor a nárazy v km/h. Druhy q sú v src/oblaky-druhy.js (0 až 13).
 *  Vráti { dno: spodok kôp m n. m., ter: sila termiky 0 až 1,4 (násobí bežnú), burka 0 až 1, V: [{ q druh, mn 0 až 1, dno, vrch, r, bunka m, kr }] } */
export function skladba(d, den = 1, leto = 0.5) {
  const ma = (x) => typeof x === 'number' && x > -50, h = d.h ?? 500, t = d.t ?? 10, rb = ma(d.rb) ? d.rb : t - 6, obl = d.obl ?? 40, ol = ma(d.ol) && d.ol >= 0 ? d.ol : obl * 0.6, om = ma(d.om) && d.om >= 0 ? d.om : obl * 0.4, oh = ma(d.oh) && d.oh >= 0 ? d.oh : obl * 0.3, cape = d.cape || 0, kod = d.kod || 0, zr = d.zr || 0, pre = d.pre || 0, vie = Math.max(d.vie || 0, (d.nar || 0) * 0.65) * (d.kmh === 0 ? 1 : 1 / 3.6); // vietor v m/s, predpoveď ho dáva v km/h
  const dno = Math.round(med(h + 125 * Math.max(0.5, t - rb), h + 300, 3800) / 50) * 50, burka = kod >= 95 ? (kod > 95 ? 1 : 0.75) : med((cape - 700) / 1500, 0, 0.6), prehanky = pre > 0.05 || (kod >= 80 && kod <= 86), trvalo = !prehanky && kod < 95 && (zr > 0.1 || (kod >= 51 && kod <= 77)), hmla = kod === 45 || kod === 48;
  const konv = burka > 0 || prehanky || cape > 150 || (den > 0.35 && leto > 0.3 && ol >= 5 && ol < 70 && !trvalo) /* pri nulovej nízkej oblačnosti kopy z predpovede nie sú, ostanú len tie nad stupákmi */, V = [], P = (q, mn, dn, vr, r, bunka, kr = 80) => { if (mn > 0.06) V.push({ q, mn: med(mn, 0.1, 1), dno: Math.round(dn), vrch: Math.round(vr), r, bunka, kr }); };
  if (oh > 8) { if (oh >= 75) P(5, oh / 100, 8200, 9000, 9000, 14000, 60); else if (oh >= 40 && cape > 50) P(4, oh / 100, 7200, 7500, 6000, 12000, 70); else P(3, oh / 100, 8500, 9200, 8000, 13000, 60); }
  if (trvalo && om + ol > 120) P(15, 1, Math.max(h + 300, Math.min(dno, h + 800)) - 100, 1900, 11000, 9000, 100), P(8, 1, Math.max(h + 350, Math.min(dno, h + 900)), 4200, 9000, 11000, 95); // dažďová sloha spája nízke a stredné patro
  else {
    if (om > 10) { if (om >= 75) P(7, om / 100, 3400, 4600, 9000, 13000, 75); else P(6, om / 100, 3600, 4100, 6000, 11000, 75); }
    if (hmla) { P(1, 1, h + 80, h + 350, 8000, 10000, 90); P(13, 1, h + 20, h + 260, 8000, 10000, 100); } // hmla v údolí: more hmly pri zemi, vrcholy nad ňou
    else if (konv) { if (burka > 0) P(burka >= 0.75 ? 16 : 2, 0.25 + 0.5 * burka, dno, med((d.nula ?? 3000) + 5500, 6500, 11500), 3200, 12000, 100); P(0, med(Math.max(ol, burka || prehanky ? 45 : 12) / 100, 0.12, 0.85), dno, dno + med(500 + cape * 1.2 + (prehanky ? 900 : 0), 400, 2800), 2600, 7000, 85);
      if (prehanky || cape > 400) P(11, med(0.15 + cape / 4000 + (prehanky ? 0.15 : 0), 0.15, 0.5), dno, dno + med(2500 + cape * 1.5, 2500, 5500), 1500, 9000, 100); // veľká kopa: veže pred búrkou a pri prehánkach
      if (!prehanky && burka === 0 && ol < 35) P(10, 0.3, dno + 30, dno + 230, 450, 5000, 50); } // rozpadnuté kopy medzi kopami pekného dňa
    else if (ol >= 92 && obl >= 90) { const sp = Math.max(h + 300, Math.min(dno, h + 900)), tm = om >= 70 || zr > 0; P(tm ? 15 : 14, 1, sp, sp + (tm ? 1400 : 700), 11000, 9000, 100); } // úplne zamračené: súvislá vrstva bez medzier, tmavá pri hrubej oblačnosti
    else if (ol >= 80) P(1, ol / 100, Math.max(h + 200, Math.min(dno, h + 700)), Math.max(h + 200, Math.min(dno, h + 700)) + 350, 8000, 10000, 90);
    else if (ol > 12) P(9, ol / 100, Math.max(dno, h + 500), Math.max(dno, h + 500) + 400, 6000, 9000, 85);
  }
  if (vie >= 9 && cape < 150 && !trvalo && !hmla && burka === 0) P(12, med((vie - 7) / 14, 0.12, 0.5), 4000, 4450, 2800, 16000, 90); // šošovkovitý oblak: silný vietor a pokojné zvrstvenie, vlna za horami
  const ter = trvalo || hmla ? 0 : med((1 - ol / 140 - om / 260 - oh / 900) * (1 + med(cape / 1500, 0, 0.4)), 0.08, 1.4);
  return { dno, ter, burka, V };
}
/** Keď predpoveď nie je (hra bez servera, počasie zvolené v My Trains): skladba z toho, čo hra práve ukazuje. a = { obl, sivo, dazd, sneh, burka }, rok = 'zima' … */
export function zPocasia(a, rok = 'leto', h = 500) {
  a ||= {}; const siv = a.sivo || 0, pr = (a.dazd || 0) > 0.08 || (a.sneh || 0) > 0.05, bu = a.burka || 0, zima = rok === 'zima';
  return { h, t: zima ? 0 : 20, rb: zima ? -2 : pr ? 16 : 9, obl: med(((a.obl ?? 0.4) - 0.18) / 0.82, 0, 1) * 100, ol: pr || siv > 0.6 ? 90 : siv * 70 + 15, om: pr ? 90 : siv * 80, oh: 25, cape: bu ? 1500 : 0, kod: bu ? 95 : a.sneh > 0.05 ? 73 : pr ? 63 : 0, zr: pr ? 1 : 0 };
}
/** Oblaky skladby do vzdialenosti dosah m okolo miesta, v tvare objektov počasia (src/planes/pocasie-mapa.js). Miesto oblaku určuje len mriežka a číslo dňa, nie poloha hráča. */
export function objekty(S, lon, lat, den = 0, dosah = 12000) {
  const ky = 111320, kx = 73500, /* pevná mierka, aby oblak nestál inde podľa toho, odkiaľ sa pilot pozerá */ o = [];
  S.V.forEach((v, n) => {
    const I0 = Math.floor(lon * kx / v.bunka), J0 = Math.floor(lat * ky / v.bunka), k = Math.ceil(dosah / v.bunka), veza = v.q === 2 || v.q === 16 || v.q === 11 || v.q === 12, kopy = v.q === 0 || v.q === 10;
    for (let i = -k; i <= k; i++) for (let j = -k; j <= k; j++) {
      const I = I0 + i, J = J0 + j; if (nah(I, J, den * 7 + v.q) > (veza ? v.mn * 0.6 : kopy ? 0.35 + v.mn : v.mn * 1.15)) continue;
      const x = (I + 0.2 + 0.6 * nah(I, J, 3 + v.q)) * v.bunka / kx, y = (J + 0.2 + 0.6 * nah(I, J, 5 + v.q)) * v.bunka / ky, pos = (nah(I, J, 9) - 0.5) * 150;
      o.push({ k: 'z' + v.q + '_' + I + '_' + J, t: 'oblak', p: [Math.round(x * 1e7), Math.round(y * 1e7)], q: v.q, r: Math.round(v.r * (0.8 + 0.4 * nah(I, J, 11))), dno: v.dno + (kopy || veza ? 0 : Math.round(pos)), vrch: v.vrch + Math.round(pos), kr: v.kr, mn: Math.round((kopy || veza ? v.mn : Math.min(1, v.mn * 1.2)) * 100), od: 0, do: 24 });
    }
  });
  return o;
}
