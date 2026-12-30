// Stránka Grafikony (/grafikony, includes/grafikony.php): tabuľa stanice, trať ako tabuľka a trasa vlaku. Časy počíta src/grafikon.js, teda sú tie isté, podľa ktorých vlaky jazdia v hre.
import { Grafikon, TYP } from './grafikon.js';
import { TRATE } from './trate-zoznam.js';

const CFG = window.GRAFIKONY, BOX = document.getElementById('g'), DEN = 864e5, MIN = 6e4, KS = 40;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';'), bezD = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const FH = new Intl.DateTimeFormat('sk-SK', { timeZone: 'Europe/Bratislava', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }), hm = (t) => FH.format(t), hod = (t) => +hm(t).slice(0, 2);
const FD = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Bratislava' }), denT = (t) => FD.format(t), posun = (d, n) => new Date(Date.parse(d + 'T12:00:00Z') + n * DEN).toISOString().slice(0, 10);
const FN = new Intl.DateTimeFormat('sk-SK', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'numeric' }), denN = (d) => FN.format(Date.parse(d + 'T12:00:00Z'));
/** úzkorozchodná časť stanice (Poprad-Tatry TEŽ, Štrba OŽ) patrí na tabuľu k hlavnej stanici */
const zaklad = (n) => n.replace(/ (TEŽ|OŽ)$/, ''), pekne = (n) => zaklad(n).replace(' osobná stanica', '').replace(/ ?hlavná stanica| ?hl\.st\.$/, ' hl. st.').replace('Wien Westbahnhof', 'Viedeň').replace('Praha-Zahradní Město', 'Praha');
const druh = (T) => { const d = (TYP[T.typ] || TYP.Os)[0]; return d === 'osobak' ? 'o' : d === 'naklad' || d === 'servis' ? 'n' : 'r'; };
const DRUHY = [['v', 'Všetky vlaky'], ['c', 'S cestujúcimi'], ['o', 'Osobné'], ['r', 'Rýchliky'], ['n', 'Nákladné']], jeDruh = (T) => { const f = filter(), d = druh(T); return f === 'v' || f === d || (f === 'c' && d !== 'n'); }, filter = () => Q.druh || (Q.kde === 'trat' ? 'c' : 'v');

let D, X, U, STAN, dnes, G = null, zas = [], Q = {}, viac = 1, hlad = '', naposl = '';
const DNI = new Map(), POC = new Map(); // POC = koľko vlakov v poriadku stanica má

/** grafikon vybraného dňa; dnešný má aj meškania a čakanie na iné vlaky, ostatné dni sú podľa poriadku */
function grafikon(den) {
  const t = Date.now(); dnes = denT(t); let g = DNI.get(den); if (!g) { g = new Grafikon(D); g.bezMim = CFG.mimoriadne === 0; DNI.set(den, g); if (DNI.size > 4) DNI.delete(DNI.keys().next().value); }
  if (den === dnes) { g.trate = X; if (g.verz !== zas) { g.verz = zas; g.zasahy(zas); } /* pred prvým výpočtom, inak by sa vlaky, ktoré už odišli, brali ako načas */ g.dnes(t); g.krok(t); } else g.dnes(Date.parse(den + 'T11:00:00Z'));
  return g;
}
const kolaj = (T, i) => { const L = X.t[T.id % 10000] || [], a = X.u[L[i - 1]], b = X.u[L[i]], h = a ? a[a.length - 2] : b ? b[2] : -1; return h < 0 ? '' : U.k[h >> 1] || ''; };
const uzka = (T, i) => { const m = / (TEŽ|OŽ)$/.exec(U.st[T.Z[i].st]); return m ? m[1] : /^Os 8[12]\d\d$/.test(T.cislo) ? 'TEŽ' : /^Os 1?80\d\d$/.test(T.cislo) ? 'OŽ' : ''; };
const meska = (T, i, p) => { const C = G.casy(T)[i], Z = T.Z[i], a = p ? C.pr : C.od, b = p ? Z.pr : Z.od; return a > 8e15 ? -1 : a ? Math.max(0, Math.round((a - b) / MIN)) : 0; };
const mesT = (m) => (m < 0 ? '<span class="mes">ďalej nejde</span>' : m > 0 ? `<span class="mes">mešká ${m} min</span>` : '');
const meno = (st) => pekne(U.st[st]), nazov = (T) => (T.nazov ? (druh(T) === 'n' ? T.nazov : T.nazov[0] + T.nazov.slice(1).toLowerCase()) : { TEŽ: 'električka TEŽ', OŽ: 'zubačka' }[uzka(T, 0) || uzka(T, T.Z.length - 1)] || '');
const jeDnes = (T) => { const a = T.Z[0].od, b = T.Z[T.Z.length - 1].pr; return denT(a) === Q.den || denT(b) === Q.den; };

/** stav je v adrese, takže sa dá poslať odkaz a funguje tlačidlo Späť */
function zAdresy() {
  const p = new URLSearchParams(location.search), d = p.get('den'), h = p.get('hod'), koniec = posun(D.od, D.dni - 1); dnes = denT(Date.now());
  Q = { den: /^\d{4}-\d\d-\d\d$/.test(d || '') && !isNaN(Date.parse(d)) ? (d < D.od ? D.od : d > koniec ? koniec : d) : dnes, hod: h !== null && +h >= 0 && +h < 24 ? Math.floor(+h) : -1, st: '', trat: -1, vlak: p.get('vlak') || '', druh: DRUHY.some((q) => q[0] === p.get('druh')) ? p.get('druh') : '', smer: p.get('smer') === 'spat' ? 1 : 0, pri: p.get('pohlad') === 'prichody' ? 1 : 0, kde: 'stanica' };
  const s = zaklad(p.get('stanica') || ''); Q.st = STAN.has(s) ? s : [...STAN.keys()].find((n) => pekne(n) === s) || (STAN.has('Poprad-Tatry') ? 'Poprad-Tatry' : [...STAN.keys()][0]); const t = TRATE.findIndex((q) => q[0] === p.get('trat')); Q.trat = t >= 0 && jeTrat(TRATE[t]) ? t : 1;
  Q.kde = p.has('trat') ? 'trat' : p.has('vlak') && !p.has('stanica') ? 'vlak' : 'stanica'; viac = 1;
}
function adresa() {
  const p = new URLSearchParams(); if (Q.kde === 'trat') p.set('trat', TRATE[Q.trat][0]); else if (Q.kde === 'stanica') p.set('stanica', Q.st); if (Q.vlak && Q.kde !== 'trat') p.set('vlak', Q.vlak); if (Q.den !== dnes) p.set('den', Q.den); if (Q.hod >= 0) p.set('hod', Q.hod); if (Q.druh) p.set('druh', Q.druh); if (Q.smer && Q.kde === 'trat') p.set('smer', 'spat'); if (Q.pri && Q.kde === 'stanica') p.set('pohlad', 'prichody'); return location.pathname + '?' + p;
}
function chod(z, hore = true) { Object.assign(Q, z); viac = 1; const a = adresa(); if (a !== location.pathname + location.search) history.pushState(null, '', a); kresli(); if (hore) scrollTo(0, 0); }
/** trať, na ktorej podľa poriadku naozaj niečo jazdí */
const jeTrat = (q) => q.slice(1).every((n) => { const i = U.st.indexOf(n); return i >= 0 && (STAN.get(zaklad(n)) || []).includes(i); });
/** od ktorej chvíle sa vlaky ukazujú: vybraná hodina, dnes teraz, inak začiatok dňa */
const odkedy = () => (Q.hod >= 0 ? G.zac + hodPos(Q.hod) : Q.den === dnes ? Date.now() - MIN : G.zac);
const hodPos = (h) => { for (let k = -1; k < 2; k++) { const t = (h + k) * 36e5; if (hod(G.zac + t) === h && denT(G.zac + t) === Q.den) return t; } return h * 36e5; };

const TLAC = (a, t, x = '', v = '') => `<button type="button" data-a="${a}" ${x}${v}>${t}</button>`;
function hlava() {
  const Z = [['stanica', 'Stanica'], ['trat', 'Trať'], ['vlak', 'Vlak']];
  return `<header><h1>Grafikony</h1><nav class="seg" aria-label="Čo ukázať">${Z.map(([k, t]) => TLAC('kde', t, `data-v="${k}" `, Q.kde === k ? 'aria-current="page"' : '')).join('')}</nav><div class="hl"><input id="hl" type="search" autocomplete="off" placeholder="Hľadať stanicu, trať alebo vlak" aria-label="Hľadať stanicu, trať alebo vlak"><div class="na" hidden></div></div><div class="den">${TLAC('den', '‹', 'data-v="-1" aria-label="Predchádzajúci deň" ', Q.den <= D.od ? 'disabled' : '')}<label><span id="dn"></span><input id="dd" type="date" min="${D.od}" max="${posun(D.od, D.dni - 1)}" aria-label="Deň"></label>${TLAC('den', '›', 'data-v="1" aria-label="Nasledujúci deň" ', Q.den >= posun(D.od, D.dni - 1) ? 'disabled' : '')}</div><a class="kn" data-a="spat" href="${esc(CFG.hra)}?mapa=1">Mapa vlakov</a></header>`;
}
function hodiny(P) {
  const mx = Math.max(1, ...P), t = Q.den === dnes ? hod(Date.now()) : -1, on = Q.hod >= 0 ? Q.hod : t;
  return `<div class="hod" role="group" aria-label="Hodina">${P.map((p, h) => `<button type="button" data-a="hod" data-v="${h}" ${h === on ? 'aria-current="true"' : ''} aria-label="${h} hodín, vlakov ${p}"><i style="height:${Math.round(p / mx * 100)}%"></i>${h}</button>`).join('')}</div>`;
}
const cas = () => `<button type="button" class="cas" data-a="teraz" title="${Q.hod >= 0 || Q.den !== dnes ? 'Vrátiť sa na teraz' : 'Teraz'}">${Q.hod >= 0 ? String(Q.hod).padStart(2, '0') + ':00' : Q.den === dnes ? hm(Date.now()) : '00:00'}${Q.hod >= 0 || Q.den !== dnes ? '<small>späť na teraz</small>' : ''}</button>`;
const vyberDruhu = () => `<select id="dr" aria-label="Druh vlakov">${DRUHY.map(([k, t]) => `<option value="${k}"${k === filter() ? ' selected' : ''}>${t}</option>`).join('')}</select>`;

/** zastavenia v stanici v tento deň: { T, i } */
function vStanici() { const S = STAN.get(Q.st), o = []; for (const T of G.V) if (jeDruh(T)) T.Z.forEach((z, i) => { if (S.includes(z.st)) o.push({ T, i }); }); return o; }
const tuT = (e, p) => { const C = G.casy(e.T)[e.i], Z = e.T.Z[e.i], a = p ? C.pr : C.od; return a > 8e15 || !a ? (p ? Z.pr : Z.od) : a; };
function tabula(L, p) {
  const od = odkedy(), P = (e) => (p ? e.T.Z[e.i].pr : e.T.Z[e.i].od), V = L.filter((e) => (p ? e.i > 0 : e.i < e.T.Z.length - 1) && denT(P(e)) === Q.den && (Q.hod >= 0 ? P(e) : tuT(e, p)) >= od).sort((a, b) => P(a) - P(b)), n = V.length;
  return `<section class="tb${!!Q.pri === !!p ? ' vid' : ''}"><h3>${p ? 'Príchody' : 'Odchody'}</h3>${V.slice(0, KS * viac).map((e) => { const T = e.T, k = kolaj(T, e.i), u = uzka(T, e.i); return `<button type="button" class="rd ${druh(T)}" data-a="vlak" data-v="${esc(T.cislo)}"${T.cislo === Q.vlak ? ' aria-current="true"' : ''}><b class="h">${hm(P(e))}</b><span><b class="c">${esc(pekne(p ? T.z : T.ciel))}</b><small><b>${esc(T.cislo)}</b> ${esc(nazov(T))} ${mesT(meska(T, e.i, p))}</small></span>${k ? `<span class="kl" title="koľaj ${k}"><small>koľaj</small>${k}</span>` : u ? `<span class="kl t">${u}</span>` : '<span></span>'}</button>`; }).join('')}${n > KS * viac ? TLAC('viac', 'Ukázať ďalšie', 'class="kn" ') : ''}${n ? '' : `<p class="nic">${Q.hod >= 0 || Q.den === dnes ? 'V tento deň už odtiaľto nič nejde.' : 'V tento deň tu nič nejde.'}</p>`.replace('odtiaľto nič nejde', p ? 'sem nič nepríde' : 'odtiaľto nič nejde')}</section>`;
}
/** vlak podľa čísla: ten, ktorý ide v daný deň */
const najdiVlak = (c) => { const V = G.V.filter((T) => T.cislo === c); return V.find((T) => denT(T.Z[0].od) === Q.den) || V.find(jeDnes) || null; };
function vlakH(T, siroky) {
  if (!T) return `<h2>${esc(Q.vlak)}</h2><p>${Q.vlak ? 'V tento deň tento vlak nejde. Vyber iný deň.' : 'Vyber vlak na tabuli alebo ho nájdi hore podľa čísla či mena.'}</p>`;
  const C = G.casy(T), S = STAN.get(Q.st), t = Date.now(), n = T.Z.length - 1, tu = Q.den === dnes && t > C[0].od && !(t > C[n].pr) && G.poloha ? T.Z.findIndex((z, i) => i && !(C[i].od && C[i].od < t) || i === n) : -1, dov = G.dovod(T, 99), mm = Math.max(...T.Z.map((z, i) => meska(T, i, i > 0)));
  return `<h2>${esc(T.cislo)} ${esc(nazov(T))}</h2><p>${esc(pekne(T.z))} – ${esc(pekne(T.ciel))}, ${hm(T.Z[0].od)} – ${hm(T.Z[n].pr)}${mm > 0 && dov ? `. Mešká, dôvod: ${esc(dov)}` : ''}</p><ol class="ro ${druh(T)}${siroky ? ' si' : ''}">${T.Z.map((z, i) => { const p = i > 0, m = meska(T, i, p) || (i < n ? meska(T, i, false) : 0), st = Math.round((z.od - z.pr) / MIN), k = kolaj(T, i), bol = Q.den === dnes && (i < n ? C[i].od : C[i].pr) < t; return `<li class="${S.includes(z.st) && Q.kde === 'stanica' ? 'tu' : ''}${bol ? ' bol' : ''}${i === tu ? ' te' : ''}"><b>${hm(p ? z.pr : z.od)}</b><u></u><span><button type="button" data-a="stan" data-v="${esc(zaklad(U.st[z.st]))}">${esc(meno(z.st))}</button>${p && i < n && st > 1 ? `<small>odchod ${hm(z.od)}, stojí ${st} min</small>` : ''}</span><span>${m ? `<span class="mes">${m < 0 ? 'nejde' : '+' + m}</span> ` : ''}${k ? 'koľaj ' + k : ''}</span></li>`; }).join('')}</ol>`;
}
function stanica() {
  const L = vStanici(), P = Array(24).fill(0); for (const e of L) { const z = e.T.Z[e.i]; if (denT(z.pr) === Q.den) P[hod(z.pr)]++; }
  return `<div class="st"><h2>${esc(pekne(Q.st))}</h2>${hodiny(P)}${cas()}</div><div class="seg pr">${TLAC('pri', 'Odchody', 'data-v="0" ', Q.pri ? '' : 'aria-current="true"')}${TLAC('pri', 'Príchody', 'data-v="1" ', Q.pri ? 'aria-current="true"' : '')}</div><main class="s3">${tabula(L, 0)}${tabula(L, 1)}<aside>${vyberDruhu()}<div class="dt">${vlakH(Q.vlak && najdiVlak(Q.vlak))}</div></aside></main>`;
}

// ---------------------------------------------------------------- trať
const CESTY = new Map(); let SUS = null;
/** stanice trate v poradí s kilometrami: ide cez najkratšie úseky, aby nevynechala zastávky */
function cesta(k) {
  if (CESTY.has(k)) return CESTY.get(k); if (!SUS) { SUS = new Map(); const uz = new Set(), pr = (a, b, d) => { if (!SUS.has(a)) SUS.set(a, []); SUS.get(a).push([b, d]); }; for (const t of D.tr) for (let i = 3; i < t[5].length; i += 3) { const a = t[5][i - 3], b = t[5][i], q = Math.min(a, b) * 1e4 + Math.max(a, b); if (a === b || uz.has(q)) continue; uz.add(q); const d = G.trat(a, b).d; if (d > 0) { pr(a, b, d); pr(b, a, d); } } }
  const V = TRATE[k].slice(1).map((n) => U.st.indexOf(n)), o = [[V[0], 0]]; let km = 0;
  for (let j = 1; j < V.length; j++) { const d = new Map([[V[j - 1], 0]]), p = new Map(), H = new Set([V[j - 1]]); while (H.size) { let u = -1; for (const h of H) if (u < 0 || d.get(h) < d.get(u)) u = h; H.delete(u); if (u === V[j]) break; for (const [y, l] of SUS.get(u) || []) { const n = d.get(u) + l ** 1.08; if (!(d.get(y) <= n)) { d.set(y, n); p.set(y, [u, l]); H.add(y); } } } if (!p.has(V[j])) continue; const c = []; for (let u = V[j]; u !== V[j - 1]; u = p.get(u)[0]) c.unshift([u, p.get(u)[1]]); for (const [u, l] of c) o.push([u, km += l]); }
  CESTY.set(k, o); return o;
}
function trat() {
  let R = cesta(Q.trat); const dl = R[R.length - 1][1]; if (Q.smer) R = [...R].reverse().map(([s, d]) => [s, dl - d]); const poz = new Map(R.map(([s], i) => [s, i])), W = [], P = Array(24).fill(0), od = odkedy();
  for (const T of G.V) { if (!jeDruh(T)) continue; const M = new Map(); let l = -1, s = 0; T.Z.forEach((z, i) => { const p = poz.get(z.st); if (p === undefined) return; if (l >= 0) s += Math.sign(p - l); l = p; M.set(p, i); }); if (s <= 0 || M.size < 2) continue; const a = [...M.keys()].sort((x, y) => x - y), i0 = M.get(a[0]), i1 = M.get(a[a.length - 1]), t = T.Z[i0].od; if (denT(t) !== Q.den) continue; P[hod(t)]++; const C = G.casy(T)[i1].pr; if (Q.hod >= 0 ? t >= od : (C > 8e15 ? T.Z[i1].pr : C) >= od) W.push({ T, M, a: a[0], b: a[a.length - 1], t }); }
  W.sort((x, y) => x.t - y.t); const V = W.slice(0, 24 * viac), I = R.map((q, i) => i).filter((i) => V.some((w) => w.M.has(i)) || i === 0 || i === R.length - 1), t = Date.now(), J = TRATE[Q.trat], N = [J[1], J[J.length - 1]].map(pekne); if (Q.smer) N.reverse();
  return `<div class="st tr"><div><h2>${esc(N.join(' – '))}</h2><p>${Math.round(dl / 1000)} km</p></div>${hodiny(P)}${cas()}</div><div class="vo"><select id="tr" aria-label="Trať">${TRATE.map((q, i) => (jeTrat(q) ? `<option value="${i}"${i === Q.trat ? ' selected' : ''}>${esc(q[0])}</option>` : '')).join('')}</select>${TLAC('smer', 'Opačný smer', 'class="kn" ')}${vyberDruhu()}</div>${V.length ? `<div class="po" tabindex="0" role="region" aria-label="Vlaky na trati"><table><thead><tr><th scope="col">km, stanica</th>${V.map(({ T }) => `<th scope="col" class="${druh(T)}">${TLAC('vlak', esc(T.cislo).replace(' ', '<br>'), `data-v="${esc(T.cislo)}" `)}</th>`).join('')}</tr></thead><tbody>${I.map((i) => `<tr><th scope="row"><i>${Math.round(R[i][1] / 1000)}</i>${TLAC('stan', esc(meno(R[i][0])), `data-v="${esc(zaklad(U.st[R[i][0]]))}" `)}</th>${V.map((w) => { const k = w.M.get(i); if (k === undefined) return `<td>${i > w.a && i < w.b ? '<i>|</i>' : ''}</td>`; const kon = i === w.b, z = w.T.Z[k], m = meska(w.T, k, kon), C = G.casy(w.T)[k], x = kon ? C.pr : C.od || C.pr; return `<td class="${Q.den === dnes && x < t ? 'bol' : ''}">${hm(kon ? z.pr : z.od)}${m > 0 ? `<sup>+${m}</sup>` : m < 0 ? '<sup>nejde</sup>' : ''}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>${W.length > V.length ? TLAC('viac', 'Ukázať ďalšie vlaky', 'class="kn vi" ') : ''}<p class="vy"><b>|</b> vlak tam nestojí, <span class="mes">+5</span> meškanie v minútach</p>` : '<p class="nic">V tomto čase tu už nič nejde.</p>'}`;
}
function vlak() { return `<main class="v1">${vlakH(Q.vlak && najdiVlak(Q.vlak), 1)}</main>`; }

/** výsledky hľadania: stanice, trate, vlaky */
function najdene() {
  const N = BOX.querySelector('.na'), q = bezD(hlad.trim()); if (q.length < 2) { N.hidden = true; return; } const zac = (a) => (bezD(a).startsWith(q) ? 0 : 1), S = [...STAN.keys()].filter((n) => bezD(n).includes(q) || bezD(pekne(n)).includes(q)).sort((a, b) => zac(a) - zac(b) || POC.get(b) - POC.get(a)).slice(0, 7), T = TRATE.map((t, i) => [t, i]).filter(([t]) => jeTrat(t) && bezD(t[0]).includes(q)).slice(0, 4), V = [], uz = new Set();
  for (const v of G.V) { if (V.length >= 10) break; const c = bezD(v.cislo); if (!uz.has(v.cislo) && jeDnes(v) && (c.includes(q) || c.replace(/\D/g, '').startsWith(q) || bezD(nazov(v)).includes(q))) { uz.add(v.cislo); V.push(v); } }
  const r = (a, v, t, c) => `<button type="button" data-a="${a}" data-v="${esc(v)}"><b>${esc(t)}</b> <small>${esc(c)}</small></button>`; N.innerHTML = S.map((n) => r('stan', n, pekne(n), 'stanica')).join('') + T.map(([t, i]) => r('trat', i, t[0], 'trať')).join('') + V.map((v) => r('vlak1', v.cislo, v.cislo + ' ' + nazov(v), pekne(v.z) + ' – ' + pekne(v.ciel) + ', ' + hm(v.Z[0].od))).join('') || '<p>Nič sa nenašlo.</p>'; N.hidden = false;
}

function kresli() {
  G = grafikon(Q.den); const roluj = [...BOX.querySelectorAll('.tb,.dt,.po')].map((e) => [e.scrollTop, e.scrollLeft]), kl = [Q.kde, Q.st, Q.trat, Q.smer, Q.hod, Q.den, Q.druh].join(), ten = kl === naposl, A = document.activeElement, fok = A && A.dataset && A.dataset.a ? `[data-a="${A.dataset.a}"]${A.dataset.v !== undefined ? `[data-v="${CSS.escape(A.dataset.v)}"]` : ''}` : A && A.id ? '#' + A.id : ''; naposl = kl;
  BOX.innerHTML = hlava() + (Q.kde === 'trat' ? trat() : Q.kde === 'vlak' ? vlak() : stanica()) + '<footer>Cestovný poriadok: ŽSR, data.slovensko.sk, CC BY. Čas odchodu je podľa poriadku, meškanie podľa toho, ako vlak ide v hre. Koľaj je uvedená tam, kde ju hra pozná. Nákladné vlaky sú z hry.</footer>';
  BOX.querySelector('#dn').textContent = denN(Q.den); BOX.querySelector('#dd').value = Q.den; const i = BOX.querySelector('#hl'); i.value = hlad; document.title = (Q.kde === 'trat' ? TRATE[Q.trat][0] : Q.kde === 'vlak' ? Q.vlak || 'Vlak' : pekne(Q.st)) + ' · Grafikony vlakov';
  const H = BOX.querySelector('.hod'), h1 = H && H.querySelector('[aria-current]'); if (h1 && H.scrollWidth > H.clientWidth) H.scrollLeft = h1.offsetLeft - H.offsetLeft - H.clientWidth / 2 + h1.offsetWidth / 2;
  if (ten) [...BOX.querySelectorAll('.tb,.dt,.po')].forEach((e, k) => { if (roluj[k]) [e.scrollTop, e.scrollLeft] = roluj[k]; }); if (fok) { const f = BOX.querySelector(fok); if (f) f.focus({ preventScroll: true }); }
}

const uzko = () => matchMedia('(max-width:900px)').matches;
BOX.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]'); if (!b) { const N = BOX.querySelector('.na'); if (N && !e.target.closest('.hl')) N.hidden = true; return; } const a = b.dataset.a, v = b.dataset.v;
  if (a === 'spat') { if (window.opener) { e.preventDefault(); window.close(); setTimeout(() => { location.href = b.href; }, 300); } return; }
  if (a === 'kde') chod({ kde: v }); else if (a === 'den') chod({ den: posun(Q.den, +v) }, false); else if (a === 'hod') chod({ hod: +v === Q.hod ? -1 : +v }, false); else if (a === 'teraz') chod({ hod: -1, den: dnes }, false); else if (a === 'pri') chod({ pri: +v }, false); else if (a === 'smer') chod({ smer: Q.smer ? 0 : 1 }, false);
  else if (a === 'viac') { viac++; kresli(); } else { hlad = ''; if (a === 'stan') chod({ kde: 'stanica', st: v }); else if (a === 'trat') chod({ kde: 'trat', trat: +v, smer: 0 }); else if (a === 'vlak1' || Q.kde === 'trat' || uzko()) chod({ kde: 'vlak', vlak: v }); else chod({ vlak: v }, false); }
});
BOX.addEventListener('input', (e) => { if (e.target.id === 'hl') { hlad = e.target.value; najdene(); } });
BOX.addEventListener('change', (e) => { const t = e.target; if (t.id === 'dd' && t.value && t.value >= D.od && t.value <= posun(D.od, D.dni - 1)) chod({ den: t.value }, false); else if (t.id === 'dr') chod({ druh: t.value }, false); else if (t.id === 'tr') chod({ trat: +t.value, smer: 0 }, false); });
BOX.addEventListener('click', (e) => { if (e.target.id === 'dd' && e.target.showPicker) try { e.target.showPicker(); } catch { /* prehliadač otvorí výber sám */ } });
addEventListener('keydown', (e) => { if (e.target.id !== 'hl') return; const N = BOX.querySelector('.na'); if (e.key === 'Enter') { const b = N.querySelector('button'); if (b && !N.hidden) b.click(); } else if (e.key === 'Escape') { hlad = e.target.value = ''; N.hidden = true; } });
addEventListener('popstate', () => { zAdresy(); kresli(); });

/** server hry občas vráti 502 alebo 429, preto sa údaje pýtajú znova */
async function json(u) { for (let n = 0; ; n++) try { const r = await fetch(u); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } catch (x) { if (n > 3) throw x; await new Promise((r) => setTimeout(r, [800, 2000, 5000, 9000][n])); } }
const obnovZas = () => fetch(CFG.zasahy).then((r) => (r.ok ? r.json() : null)).then((d) => { if (d && Array.isArray(d.zas)) zas = d.zas; }).catch(() => 0);
async function start() {
  try { [D, X, U] = await Promise.all([json(CFG.grafikon), json(CFG.trate), json(CFG.udaje), obnovZas()]); } catch { BOX.innerHTML = '<p class="nac">Grafikon sa nepodarilo stiahnuť. <button type="button" class="kn">Skúsiť znova</button></p>'; BOX.querySelector('button').onclick = () => { BOX.innerHTML = '<p class="nac">Načítavam grafikon…</p>'; start(); }; return; }
  const J = new Set(D.tr.flatMap((t) => t[5].filter((x, i) => i % 3 === 0))); STAN = new Map(); U.st.forEach((n, i) => { if (!J.has(i)) return; const z = zaklad(n); if (!STAN.has(z)) STAN.set(z, []); STAN.get(z).push(i); }); for (const t of D.tr) for (let i = 0; i < t[5].length; i += 3) { const n = zaklad(U.st[t[5][i]]); POC.set(n, (POC.get(n) || 0) + 1); } zAdresy(); kresli();
  const volno = () => { const A = document.activeElement; return !document.hidden && !(A && /^(INPUT|SELECT)$/.test(A.tagName)); }; setInterval(() => { if (Q.den === dnes && volno()) kresli(); }, 3e4); setInterval(() => { if (!document.hidden) obnovZas(); }, 6e4);
}
start();
