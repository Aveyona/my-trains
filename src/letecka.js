// Letecká časť Mapy, spoločná pre obe hry a pre stránku /my-planes: letiská s dráhami, letové zóny, značky lietadiel a texty na kartu. Nepotrebuje Three.js ani spustenú hru.
// Údaje sú v assets/letiska-mapa.json (tools/letiska-mapa.mjs). Zóny sú len pre hru, na skutočné lietanie neslúžia.
export const VERZIA = 2, POZOR = 'Zóny sú len pre hru, neslúžia na skutočné lietanie.', ZDROJ_ZON = 'MIL AIP SR, Dopravný úrad';
const F = 'BarlowT, "Segoe UI", system-ui, sans-serif', FT = 0.3048, cis = (n) => Math.round(n).toLocaleString('sk-SK');
/** farba čiary, výplň, čiarkovanie a slovné vysvetlenie */
export const ZONA = {
  CTR: { c: '#1a56b0', f: 'rgba(26,86,176,.11)', d: [9, 5], s: 'Riadený okrsok letiska', t: 'Lietať sa v ňom smie len s povolením riadiacej veže.' },
  ATZ: { c: '#9a2a78', f: 'rgba(154,42,120,.06)', d: [4, 4], s: 'Prevádzková zóna letiska', t: 'Pred vstupom sa pilot ohlási na frekvencii letiska.' },
  LZP: { c: '#c2210f', f: 'rgba(194,33,15,.2)', d: [], s: 'Zakázaný priestor', t: 'Lietať sa tu nesmie.' },
  LZR: { c: '#8a5200', f: 'rgba(200,120,0,.07)', d: [7, 4], s: 'Obmedzený priestor', t: 'Vstúpiť sa smie len so súhlasom riadenia letovej prevádzky.' },
  LZD: { c: '#7a3fb0', f: 'rgba(122,63,176,.16)', d: [], s: 'Nebezpečný priestor', t: 'Prelietavať sa neodporúča.' },
};
const TYP = { medzinarodne: 'medzinárodné letisko', vojenske: 'vojenské letisko', verejne: 'verejné letisko', sportove: 'športové letisko', ine: 'plocha pre malé lietadlá' }, POVRCH = ['asfalt', 'betón', 'tráva'], VELKE = (a) => a.t === 'medzinarodne' || a.t === 'vojenske';
export const FL = '#9a2a78', FV = '#1a3f86', LIET = '#17253d';
const TVAR = 'M0-11C1-11 1.5-9.4 1.5-7.4V-3L10.5 3.2V5.4L1.5 2.6V7L4.4 9.3V11L0 9.7L-4.4 11V9.3L-1.5 7V2.6L-10.5 5.4V3.2L-1.5-3V-7.4C-1.5-9.4-1-11 0-11Z';
export const IKONY = { lietadla: `<svg viewBox="-12 -12 24 24" aria-hidden="true"><path transform="rotate(45)" d="${TVAR}" fill="currentColor"/></svg>`, letiska: '<svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="8" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M-7 7L7-7" stroke="currentColor" stroke-width="4"/></svg>', zony: '<svg viewBox="-12 -12 24 24" aria-hidden="true"><ellipse rx="10" ry="7" fill="currentColor" fill-opacity=".25" stroke="currentColor" stroke-width="2.2" stroke-dasharray="4 2.6"/></svg>' };
/** je bod v uzavretej čiare [x, y, …]? */
const vnutri = (P, x, y) => { let v = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if ((P[i + 1] > y) !== (P[j + 1] > y) && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) v = !v; return v; };
const PORADIE = { LZP: 0, LZD: 1, CTR: 2, ATZ: 3, LZR: 4 };
/** zóny nad miestom, najprv zakázané, potom od najnižšej */
export const zonyNad = (D, lon, lat) => D.Z.map((z, i) => ({ z, i })).filter((q) => vnutri(q.z.b, lon, lat)).sort((a, b) => PORADIE[a.z.t] - PORADIE[b.z.t] || a.z.od - b.z.od || a.z.do - b.z.do);
/** veta o ďalších zónach na tom istom mieste */
export const zonyTu = (D, i, p) => { const L = p ? zonyNad(D, ...p).filter((q) => q.i !== i).slice(0, 4).map((q) => q.z.n) : []; return L.length ? ` Na tomto mieste ${L.length === 1 ? 'je aj' : 'sú aj'} ${L.join(', ')}.` : ''; };

/** zóny pod trate a značky; xy(lon, lat) → bod, K = bodov na stupeň dĺžky, vyb = poradie vybranej zóny */
export function kresliZony(g, xy, D, K, vyb, w, h) {
  g.save(); g.lineJoin = 'round'; for (const t of ['LZR', 'ATZ', 'CTR', 'LZD', 'LZP']) for (let i = 0; i < D.Z.length; i++) {
    const z = D.Z[i]; if (z.t !== t || (t === 'ATZ' && K < 210 && i !== vyb)) continue; const S = ZONA[t]; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; g.beginPath();
    for (let k = 0; k < z.b.length; k += 2) { const [x, y] = xy(z.b[k], z.b[k + 1]); if (k) g.lineTo(x, y); else g.moveTo(x, y); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (x1 < 0 || y1 < 0 || x0 > w || y0 > h) continue;
    g.closePath(); g.fillStyle = S.f; if (!z.od || i === vyb) g.fill(); if (i === vyb) { g.fill(); if (t === 'LZR') g.fill(); } g.setLineDash(S.d); g.strokeStyle = S.c; g.lineWidth = i === vyb ? 3.4 : t === 'ATZ' ? 1.4 : t === 'LZR' ? (z.od ? 0.9 : 1.3) : 2; g.stroke();
  } g.restore();
}
/** názvy zón, až keď je na ne miesto */
export function popisZony(xy, D, K, text, v) { if (K < 700) return; for (const z of D.Z) { const L = z.b.length; let x = 0, y = 1e9; for (let k = 0; k < L; k += 2) { const [a, b] = xy(z.b[k], z.b[k + 1]); x += a * 2 / L; y = Math.min(y, b); } if (z.t !== 'LZR' || K > 1100) text(`${z.n}, ${z.od ? cis(z.od * FT) + ' až ' : 'do '}${cis(z.do * FT)} m`, x, y + 12, `600 ${v}px ${F}`, ZONA[z.t].c, [0, 12]); } }

/** viditeľné letiská: [{ a, x, y, r }]; miesto pre značku treba zabrať pred popismi. male = ukázať aj plochy bez označenia */
export function letiskaNa(xy, D, K, vid, vyb) { const o = []; for (const a of D.L) { const v = VELKE(a), s = a.t === 'sportove' || a.t === 'verejne'; if (!v && a.id !== vyb && (s ? K < 130 : K < 420)) continue; const [x, y] = xy(...a.p); if (vid(x, y)) o.push({ a, x, y, r: v ? (K < 200 ? 8 : 11) : s ? (K < 330 ? 5 : 8) : 4.5 }); } return o; }
export function popisLetisk(LT, K, text, v) { const P = (q) => (VELKE(q.a) ? 0 : q.a.t === 'ine' ? 2 : 1); for (const q of LT.slice().sort((a, b) => P(a) - P(b))) { const p = P(q); if (K < [0, 420, 900][p]) continue; text(q.a.n + (q.a.i && K > 900 ? ' ' + q.a.i : ''), q.x, q.y, `${p ? 600 : 700} ${p ? v - 1.5 : v}px ${F}`, p ? FL : FV, [q.r + 4, q.r + 10]); } }
/** značka: krúžok s dráhou v skutočnom smere, zblízka skutočné dráhy v mierke */
export function kresliLetiska(g, xy, LT, K, vyb) {
  g.save(); g.lineCap = 'butt'; const M = K / 73500; // bodov na meter
  for (const { a, x, y, r } of LT) { const on = a.id === vyb, c = VELKE(a) ? FV : FL, naj = a.d[0], blizko = naj && naj[2] * M > r * 3.4;
    if (on) { g.beginPath(); g.arc(x, y, r + 9, 0, 7); g.fillStyle = 'rgba(11,87,208,.25)'; g.strokeStyle = '#0b57d0'; g.lineWidth = 3; g.fill(); g.stroke(); }
    if (blizko) { for (const k of [0, 1]) for (const d of a.d) { const [X, Y] = xy(d[0], d[1]), u = d[4] * Math.PI / 180, l = d[2] * M / 2, s = Math.sin(u) * l, q = Math.cos(u) * l; g.beginPath(); g.moveTo(X - s, Y + q); g.lineTo(X + s, Y - q); g.strokeStyle = k ? (d[5] === 2 ? '#3f8f3a' : '#3b4048') : '#fff'; g.lineWidth = Math.max(3, d[3] * M) + (k ? 0 : 4); g.stroke(); } continue; }
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = r * 0.3 + 3.4; g.stroke(); g.strokeStyle = c; g.lineWidth = Math.max(1.6, r * 0.26); g.stroke();
    if (naj) { const u = naj[4] * Math.PI / 180, l = a.t === 'ine' ? r * 0.7 : r * 1.35, s = Math.sin(u) * l, q = Math.cos(u) * l; g.beginPath(); g.moveTo(x - s, y + q); g.lineTo(x + s, y - q); g.strokeStyle = c; g.lineWidth = Math.max(1.8, r * 0.42); g.stroke(); }
  } g.restore();
}

// ---- texty na kartu
const vyskaT = (ft) => `${cis(ft * FT)} m (${cis(ft)} ft)`;
export const letiskoPopis = (a) => TYP[a.t] || 'letisko', povrch = (d) => POVRCH[d[5]] || '';
/** riadky [názov, hodnota] */
export const letiskoRiadky = (a) => [['Označenie', a.i], ['Nadmorská výška', cis(a.v) + ' m'], ...a.d.slice(0, 4).map((d) => ['Dráha ' + d[6], `${cis(d[2])} m, ${povrch(d)}`]), ['Najbližšia stanica', a.st]].filter((q) => q[1]);
export const zonaRiadky = (z) => [['Druh', z.t], ['Od', z.od ? vyskaT(z.od) + (z.odT ? ' ' + z.odT : ' nad morom') : 'zeme'], ['Do', z.doT ? `${cis(z.do * FT)} m (${z.doT})` : vyskaT(z.do) + ' nad morom'], ['Platí', z.c]].filter((q) => q[1]);
/** veta o zónach nad miestom */
export const zonyVeta = (D, lon, lat) => { const Z = zonyNad(D, lon, lat).slice(0, 3); return Z.length ? 'Nad letiskom: ' + Z.map(({ z }) => `${z.n} ${z.od ? `od ${cis(z.od * FT)} ` : ''}do ${z.doT || vyskaT(z.do)}`).join(', ') + '.' : ''; };
/** letiská a zóny, ktoré vyhovujú hľadaniu (text bez dĺžňov) */
export const hladajLetiska = (D, q, bezD) => D.L.filter((a) => bezD(a.n + ' ' + a.i).includes(q)).sort((a, b) => VELKE(b) - VELKE(a)).slice(0, 5);
let P = null; /** údaje sa stiahnu raz */
export const letiskaUdaje = (url) => P || (P = fetch(url).then((r) => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch((e) => { P = null; throw e; }));
