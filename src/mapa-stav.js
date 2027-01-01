// Lišta so stavom na mape vlakov: čas, počasie, hráči, vlaky, meškania, výpravcovia a nehody. Ukazuje len to, čo hra naozaj vie.
// Počasie dáva náš server (includes/pocasie.php, Open-Meteo), pýta sa po jednom mieste a výsledok platí štvrť hodiny.
import VYSKY from '../data/vysky-stanic.json';
import { hm } from './cestovny.js';
import { druhPultu } from './pult-schema.js';
import { teraz } from './hodiny.js';

const MESTA = ['Bratislava hlavná stanica', 'Košice', 'Žilina osobná stanica', 'Poprad-Tatry', 'Banská Bystrica', 'Trenčín', 'Nitra', 'Humenné', 'Lučenec', 'Štúrovo'];
const pad = (n, a, b, c) => (n === 1 ? a : n > 1 && n < 5 ? b : c), st = (t) => String(Math.round(t)).replace(/^-0$/, '0').replace('-', '−');
/** druh počasia z údajov servera, rovnaké hranice ako v src/pocasie.js */
export const druhPoc = (d) => (d.kod >= 95 ? 'búrka' : (d.kod >= 71 && d.kod <= 77) || d.kod === 85 || d.kod === 86 ? 'sneženie' : d.zr > 0.05 || (d.kod >= 51 && d.kod <= 67) || (d.kod >= 80 && d.kod <= 82) ? 'dážď' : d.kod === 45 || d.kod === 48 ? 'hmla' : d.obl > 85 ? 'zamračené' : d.obl > 40 ? 'polooblačno' : 'jasno');
/** je teraz na Slovensku noc? (výška slnka pre 48,7° a 19,5°) */
const noc = (t) => { const d = new Date(t), n = (d - Date.UTC(d.getUTCFullYear(), 0, 1)) / 864e5, k = -23.44 * Math.cos((n + 10) / 365.25 * 2 * Math.PI) * Math.PI / 180, h = (d.getUTCHours() + d.getUTCMinutes() / 60 + 19.5 / 15 - 12) * Math.PI / 12, f = 48.7 * Math.PI / 180; return Math.sin(f) * Math.sin(k) + Math.cos(f) * Math.cos(k) * Math.cos(h) < -0.01; };
const OBL = 'M7 18h10a4 4 0 0 0 .6-7.95A5.8 5.8 0 0 0 6.5 9.6 4.2 4.2 0 0 0 7 18z', LUC = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return `M${(12 + c * 7).toFixed(1)} ${(12 + s * 7).toFixed(1)}L${(12 + c * 9.8).toFixed(1)} ${(12 + s * 9.8).toFixed(1)}`; }).join('');
/** kresba 24 × 24: [cesta, farba, výplň?] */
const KRESBY = {
  jasno: [['M12 7.5a4.5 4.5 0 1 0 .01 0z', '#c77700', 1], [LUC, '#c77700']], jasnoN: [['M19 14.5A8 8 0 1 1 10 4.6a6.6 6.6 0 0 0 9 9.9z', '#3d4f86', 1]],
  polooblačno: [['M8 3.2a4 4 0 1 0 .01 0z', '#c77700', 1], [OBL, '#7c8a94', 1]], polooblačnoN: [['M13 10A5 5 0 1 1 7.4 3.4 4.4 4.4 0 0 0 13 10z', '#3d4f86', 1], [OBL, '#7c8a94', 1]], zamračené: [[OBL, '#5f6d77', 1]],
  hmla: [['M4 8h16M6 12h14M4 16h13', '#5f6d77']], dážď: [[OBL, '#5f6d77', 1], ['M9 20l-1 3M13 20l-1 3M17 20l-1 3', '#0b57d0']], sneženie: [[OBL, '#5f6d77', 1], ['M8 21.5h.01M12 22.5h.01M16 21.5h.01', '#2d7fc4', 0, 3]], búrka: [[OBL, '#4a555e', 1], ['M13 14l-3 5h4l-2 4', '#c77700']],
};
const kresba = (n, t) => KRESBY[n + (noc(t) ? 'N' : '')] || KRESBY[n], svg = (n, t) => `<svg viewBox="0 0 24 25" aria-hidden="true">${kresba(n, t).map(([p, c, f, w]) => `<path d="${p}" fill="${f ? c : 'none'}" stroke="${f ? 'none' : c}" stroke-width="${w || 2}" stroke-linecap="round"/>`).join('')}</svg>`;

export const STAV = {
  // ---------------------------------------------------------------- počasie
  /** počasie na mieste, alebo null, kým ho nevieme; prvy = pýtať sa naň pred ostatnými */
  pocKde(x, y, v, prvy) {
    const url = (window.MYTN_CONFIG || {}).pocasie; if (!url) return null; const M = this.pocM || (this.pocM = new Map()), k = [Math.round(x * 5) / 5, Math.round(y * 10) / 10, Math.round(v / 100) * 100].join(), q = M.get(k), t = performance.now(); if (q && t - q.t < (q.d ? 9e5 : 3e5)) return q.d;
    const F = this.pocF || (this.pocF = []); if (prvy) this.pocF = [k, ...F.filter((a) => a !== k)]; else if (!F.includes(k)) F.push(k); this.pocDalej(url); return q ? q.d : null;
  },
  async pocDalej(url) {
    if (this.pocB) return; this.pocB = 1; while (this.pocF.length && !this.map.hidden) { const k = this.pocF.shift(), [x, y, v] = k.split(','), bol = this.pocM.get(k); let d = null; try { const r = await fetch(`${url}${url.includes('?') ? '&' : '?'}x=${x}&y=${y}&v=${v}`); if (r.ok) d = await r.json(); } catch (e) { /* bez spojenia počasie neukážeme */ } this.pocM.set(k, { t: performance.now(), d: d && Number.isFinite(d.t) ? d : bol && performance.now() - bol.t < 36e5 ? bol.d : null }); this.stavH(); await new Promise((r) => setTimeout(r, 250)); }
    this.pocB = 0; if (!this.map.hidden) { this.zoznam(); this.kresli(); }
  },
  mestaH() { return this.mesta || (this.mesta = MESTA.map((n) => this.st.findIndex((s) => s.name === n)).filter((i) => i >= 0)); },
  vyskaH(i) { return (VYSKY[i] || 30) * 10; },
  pocSt(i, prvy) { const s = this.st[i]; return s ? this.pocKde(s.lon / 1e7, s.lat / 1e7, this.vyskaH(i), prvy) : null; },
  /** veta do karty vybraného vlaku, hráča alebo stanice */
  pocVeta(d, t) { return d ? `<span class="mh-poc" title="Počasie na tomto mieste">${svg(druhPoc(d), t)}${st(d.t)} °C, ${druhPoc(d)}${d.vie >= 20 ? ', vietor ' + Math.round(d.vie) + ' km/h' : ''}</span>` : ''; },
  /** značky počasia pri mestách; miesto() hľadá voľné miesto, vráti kreslenie na neskôr */
  pocMapa(g, xy, miesto, uz, F) {
    if (!this.pocOn) return () => {}; const L = [], t = teraz(), v = uz ? 12 : 14; for (const i of this.mestaH().slice(0, uz && this.zoom < 1.4 ? 5 : 10)) { const d = this.pocSt(i); if (!d) continue; const s = this.st[i], [x, y] = xy(s.lon / 1e7, s.lat / 1e7); if (x < 0 || y < 0 || x > g.canvas.clientWidth || y > g.canvas.clientHeight) continue; const T = st(d.t) + '°'; g.font = `600 ${v}px ${F}`; const W = g.measureText(T).width + v * 1.4 + 11, H = v + 9, m = miesto(x, y, W, H, [14, 24, 36, 50]); if (m) L.push([kresba(druhPoc(d), t), T, m[0], m[1], W, H]); }
    return () => { for (const [K, T, x, y, W, H] of L) { g.beginPath(); g.roundRect(x, y, W, H, 6); g.fillStyle = '#fff'; g.strokeStyle = '#8b9689'; g.lineWidth = 1; g.fill(); g.stroke(); g.save(); g.translate(x + 4, y + (H - v * 1.4) / 2); g.scale(v * 1.4 / 24, v * 1.4 / 24); for (const [p, c, f, w] of K) { const P = new Path2D(p); g.lineCap = 'round'; if (f) { g.fillStyle = c; g.fill(P); } else { g.strokeStyle = c; g.lineWidth = w || 2; g.stroke(P); } } g.restore(); g.font = `600 ${v}px ${F}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#141a13'; g.fillText(T, x + v * 1.4 + 6, y + H / 2 + 1); } };
  },

  // ---------------------------------------------------------------- lišta
  /** počty vlakov práve na trati vrátane tých, ktoré vedú hráči */
  pocty(t) {
    const G = this.graf, N = { o: 0, r: 0, n: 0, m: 0, spolu: 0, mim: 0, vl: 0, hr: 0, sum: 0, naj: null }, H = new Map(this.hraci.filter((q) => q.d.gvd && this.vek(q) < 25).map((q) => [q.d.gvd, q])); if (!G) return N;
    for (const T of G.dnes(t)) { const h = H.get(T.id), p = h ? null : G.poloha(T, t); if (!h && !p) continue; N.spolu++; N[druhPultu(T)]++; if (T.vlastny) N.vl++; else if (T.mim) N.mim++; if (h) N.hr++; const m = h ? h.d.mes || 0 : G.nejde(T, p.i) ? 0 : G.meska(T, p.i); if (m > 0) { N.m++; N.sum += m; if (!N.naj || m > N.naj.m) N.naj = { m, id: T.id, h: h && h.id, c: T.cislo }; } } return N;
  },
  stavHtml() { const S = this.stE = document.createElement('div'); S.className = 'mh-st'; S.innerHTML = `<button type="button" class="mh-zb" data-h="zbal"></button><div class="mh-sc">${['cas', 'poc', 'hr', 'vl', 'fi', 'hv', 'mes', 'vyp', 'lie', 'let', 'ces', 'neh'].map((k) => `<div class="mc" data-c="${k}"></div>`).join('')}</div>`; this.map.querySelector('.hl').after(S); S.addEventListener('click', (e) => { const b = e.target.closest('[data-h]'); if (b) this.klikHl(b.dataset); }); this.pocOn = this.h.store.get('mapapoc', 1); this.stOn = this.h.store.get('mapastav', 0); this.liOn = this.h.store.get('mapalie', 1); this.zakOn = this.h.store.get('mapazak', 1); this.speOn = this.h.store.get('mapaspe', 1); },
  stavH() {
    const S = this.stE; if (!S || !this.graf || this.map.hidden) return; const t = teraz(), e = this.h.esc, N = this.pocty(t), D = this.mestaH().map((i) => this.pocSt(i)).filter(Boolean), V = this.vypravcoviaH(), hav = (this.hav || []).filter((q) => q.koniec > t), n = this.pocetH(), rs = new Set(V.filter((v) => v.st >= 0).map((v) => v.st)).size;
    const daj = (k, H) => { const E = S.querySelector(`[data-c="${k}"]`); if (E.hs === H) return; E.hs = H; E.innerHTML = H; E.hidden = !H; }, c = (a, b, z = '') => `<b class="${z}">${a}</b><small>${b}</small>`;
    let pt = '', P = ''; if (D.length > 2) { const T = D.map((d) => Math.round(d.t)), a = Math.min(...T), b = Math.max(...T), M = {}; for (const d of D) M[druhPoc(d)] = (M[druhPoc(d)] || 0) + 1; const w = Object.keys(M).sort((x, y) => M[y] - M[x])[0]; pt = a === b ? st(a) + ' °C' : `${st(a)} až ${st(b)} °C`; P = `<button type="button" data-h="poc" aria-pressed="${!!this.pocOn}" title="Ukázať alebo skryť počasie na mape">${svg(w, t)}<span>${c(pt, `${M[w] === D.length ? '' : 'prevažne '}${w}`)}</span></button>`; }
    const den = new Date(t).toLocaleDateString('sk-SK', { weekday: 'long', day: 'numeric', month: 'numeric' }); daj('cas', c(hm(t), den)); daj('poc', P); daj('hr', c(n, pad(n, 'hráč online', 'hráči online', 'hráčov online')));
    const pz = [N.mim ? N.mim + ' ' + pad(N.mim, 'mimoriadny', 'mimoriadne', 'mimoriadnych') : '', N.vl ? N.vl + ' od výpravcov' : ''].filter(Boolean).join(', '); daj('vl', c(N.spolu, pad(N.spolu, 'vlak', 'vlaky', 'vlakov') + ' na trati' + (pz ? `<i>, ${pz}</i>` : '')));
    daj('fi', `<div class="mh-fi" role="group" aria-label="Čo ukázať na mape">${[['o', 'Osobné'], ['r', 'Rýchliky'], ['n', 'Nákladné'], ['m', 'Meškajú']].map(([f, q]) => `<button type="button" data-h="filt" data-f="${f}" aria-pressed="${this.filt === f}"><u class="f-${f}"></u>${q} <b>${N[f]}</b></button>`).join('')}</div>`);
    daj('hv', c(N.hr, pad(N.hr, 'vedie hráč', 'vedú hráči', 'vedú hráči'))); daj('mes', N.naj ? `<button type="button" data-h="${N.naj.h ? 'hrac' : 'vlak'}" data-id="${N.naj.h || N.naj.id}" title="Ukázať vlak, ktorý mešká najviac">${c('priemer ' + Math.max(1, Math.round(N.sum / N.m)) + ' min', `mešká, najviac ${e(N.naj.c)} +${N.naj.m}`, 'mes')}</button>` : c('načas', 'nič nemešká', 'ok'));
    daj('vyp', c(rs, pad(rs, 'stanicu riadi hráč', 'stanice riadia hráči', 'staníc riadia hráči'))); daj('lie', this.lietadlaStav(c)); daj('let', this.letiskaStav()); daj('ces', this.cestyStav()); daj('neh', hav.length ? `<button type="button" class="zl" data-h="hav" title="Ukázať na mape">${c(hav.length, pad(hav.length, 'nehoda', 'nehody', 'nehôd'))}</button>` : '');
    S.classList.toggle('on', !!this.stOn); const Z = S.querySelector('.mh-zb'), H = `<b>${hm(t)}</b>${pt ? `<span>${pt}</span>` : ''}<span>${n} ${pad(n, 'hráč', 'hráči', 'hráčov')}</span><span>${N.spolu} ${pad(N.spolu, 'vlak', 'vlaky', 'vlakov')}</span><i aria-hidden="true"></i>`; Z.setAttribute('aria-expanded', String(!!this.stOn)); Z.setAttribute('aria-label', this.stOn ? 'Zbaliť stav' : 'Rozbaliť stav'); if (Z.hs !== H) Z.innerHTML = Z.hs = H;
  },
};
