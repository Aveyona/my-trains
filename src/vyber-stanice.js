// Výber stanice v ponuke Hrať online: okno so zoznamom všetkých staníc, hľadaním a mapou, na ktorú sa dá ťuknúť. Otvára ho pole stanice vľavo (src/jo.js) a plán trasy vlastného vlaku (src/vyber.js).
// Je tu aj plán trasy vlastného vlaku: cesta cez zastávky zvoleným smerom a pomenovanie smerov.
import { JoMapa } from './jo-mapa.js';
import { uzlove } from './cestovny.js';
import { dosah } from './plan-jazdy.js';
import { cielCez } from './misie.js';
import { domovSt, najdiStanice } from './domov.js';

const POSL = 'jostanice', IKM = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.4"/></svg>';

/** pole, ktoré ukazuje stanicu a po kliknutí otvorí jej výber */
export const poleStanice = (popis, meno, esc, kluc, prazdne = 'Vybrať stanicu') => `<button type="button" class="stv${meno ? '' : ' nic'}" data-stv="${kluc}" aria-haspopup="dialog">${IKM}<span><small>${popis}</small><b>${meno ? esc(meno) : prazdne}</b></span><i>${meno ? 'Zmeniť' : 'Vybrať'}</i></button>`;

/** smery zo stanice st: { 1: názov najbližšej väčšej stanice týmto smerom, 0: … }; smer, ktorým koľaj nevedie, chýba */
export function smery(g, S, st) {
  const D = [0, 1].map((s) => (g[st] && g[st][s] && g[st][s].length ? dosah(g, st * 2 + s) : null)), U = uzlove(S), o = {};
  for (const s of [1, 0]) { const A = D[s], B = D[1 - s]; if (!A) continue; const L = (I) => I.filter((i) => i !== st && A.has(i) && !(B && B.get(i) <= A.get(i))).sort((a, b) => A.get(a) - A.get(b))[0]; let i = L(U); if (i === undefined || A.get(i) > 9e4) i = L([...A.keys()].filter((k) => !S[k].halt)) ?? i ?? L([...A.keys()]); if (i !== undefined) o[s] = S[i].name; }
  return o;
}

/** trasa vlastného vlaku P = { ciel, cez, smer }: { ciel, p, s, d, priamo = dĺžka najkratšej cesty } alebo null */
export function trasaPlanu(g, st, P) { const c = cielCez(g, st, P.cez, P.ciel, P.smer === undefined ? [1, 0] : [P.smer]); if (!c) return null; const z = cielCez(g, st, [], P.ciel); return { ...c, cez: [...P.cez], priamo: z ? z.d : c.d }; }

/** pridá zastávku i na miesto, kde cestu predĺži najmenej; null = cez ňu sa do cieľa nedá */
export function vlozZastavku(g, st, P, i) { let b = null; for (let k = 0; k <= P.cez.length; k++) { const cez = [...P.cez.slice(0, k), i, ...P.cez.slice(k)], c = trasaPlanu(g, st, { ...P, cez }); if (c && (!b || c.d < b.d - 1)) b = { d: c.d, cez }; } return b && b.cez; }

export const VYBERST = {
  /** otvorí výber stanice; q = { nadpis, st = teraz vybratá, od = stanica, okolo ktorej sú blízke, tl = text tlačidla, vsade = aj banské stanice, obsadene = označiť stanice s vlakom hráča, bez = [stanice, ktoré sa vybrať nedajú], hotovo(i) } */
  stVyber(q) {
    const J = this.vyKarta && this.vyKarta.querySelector('.jo'); if (!J || J.querySelector('.jo-vs')) return; const e = this.h.esc, S = this.st, od = q.od ?? q.st, spat = document.activeElement, bez = q.bez || [], smie = (i) => !!S[i] && (q.vsade || S[i].rz !== 600) && !bez.includes(i), dal = (i) => Math.hypot((S[i].lon - S[od].lon) * 0.66, S[i].lat - S[od].lat), km = (i) => { const d = dal(i) * 1.112e-5; return d < 1 ? 'menej ako 1 km' : Math.round(d) + ' km vzdušnou čiarou'; };
    const E = document.createElement('div'); E.className = 'jo-vs'; E.dataset.co = 'zoznam'; E.setAttribute('role', 'dialog'); E.setAttribute('aria-modal', 'true'); E.setAttribute('aria-label', q.nadpis);
    E.innerHTML = `<div class="vs-l"><div class="vs-h"><h2>${e(q.nadpis)}</h2><button type="button" data-zav>Zavrieť</button></div><input type="search" autocomplete="off" spellcheck="false" enterkeyhint="done" placeholder="Napíš názov stanice" aria-label="Hľadať stanicu"><div class="vs-t"><button type="button" data-co="zoznam">Zoznam</button><button type="button" data-co="mapa">Na mape</button></div><div class="vs-z"></div></div><div class="vs-m"><div class="jo-m"></div><div class="vs-p"></div></div>`; J.append(E);
    const O = (s) => E.querySelector(s), inp = O('input'), Z = O('.vs-z'), P = O('.vs-p'), home = domovSt(S, this.cfg), posl = (this.h.store.get(POSL, []) || []).map((n) => S.findIndex((s) => s.name === n)).filter((i) => i >= 0 && smie(i) && i !== home); let M = null, v = -1, zac = '';
    const rad = (i, p = '') => `<button type="button" data-i="${i}"${i === q.st ? ' class="on"' : ''}><b>${e(this.meno(i))}</b><small>${[i === q.st ? 'práve vybratá' : '', S[i].halt ? 'zastávka' : '', q.obsadene && !this.volna(i) ? 'stojí tu vlak hráča' : '', p].filter(Boolean).join(', ')}</small></button>`, sek = (n, L, p) => (L.length ? `<div class="lab">${n}</div>` + L.map((i) => rad(i, p && p(i))).join('') : '');
    const kresli = () => { const t = inp.value.trim(); if (t) { const L = najdiStanice(S, t, 60).map((x) => (typeof x === 'number' ? x : x.i ?? x[1])).filter(smie); Z.innerHTML = L.length ? L.map((i) => rad(i, km(i))).join('') : '<p>Taká stanica v zozname nie je. Skús kratší názov.</p>'; } else { if (!zac) { const I = S.map((_, i) => i).filter(smie); zac = sek('Domáca stanica', smie(home) ? [home] : []) + sek('Naposledy vybraté', posl.slice(0, 4)) + sek('Najbližšie', I.filter((i) => i !== od && !S[i].halt).sort((a, b) => dal(a) - dal(b)).slice(0, 6), km) + sek('Veľké stanice', uzlove(S).filter(smie).sort((a, b) => this.meno(a).localeCompare(this.meno(b), 'sk'))) + sek(`Všetky stanice (${I.length})`, I.sort((a, b) => this.meno(a).localeCompare(this.meno(b), 'sk'))); } Z.innerHTML = zac; } Z.scrollTop = 0; };
    const zavri = () => { E.remove(); if (spat && spat.isConnected) spat.focus({ preventScroll: true }); }, hotovo = (i) => { this.h.store.set(POSL, [this.meno(i), ...(this.h.store.get(POSL, []) || []).filter((n) => n !== this.meno(i))].slice(0, 6)); zavri(); q.hotovo(i); };
    const oznac = (i) => { v = i; P.innerHTML = i < 0 ? '<span>Ťukni na stanicu na mape. Mapu posúvaš ťahaním.</span>' : `<span><b>${e(this.meno(i))}</b><small>${[S[i].halt ? 'zastávka' : 'stanica', q.obsadene && !this.volna(i) ? 'stojí tu vlak hráča' : ''].filter(Boolean).join(', ')}</small></span><button type="button" class="main" data-ano>${q.tl || 'Vybrať'}</button>`; if (M) M.oznac(i); };
    const mapa = () => { if (M || !E.isConnected || !this.tr) return; M = new JoMapa(O('.jo-m'), { tr: this.tr, hr: this.hr, st: S, esc: e, cele: 'Celé Slovensko', smie, bod: oznac }); M.daj([], od); M.vyber(-1); if (M.z) { M.z.k = Math.min(M.z.k, 900); M.kresli(); } if (v >= 0) M.oznac(v); };
    E.addEventListener('click', (ev) => { const b = ev.target.closest('button'); if (!b || b.dataset.z) return; if (b.dataset.zav !== undefined) zavri(); else if (b.dataset.i) hotovo(+b.dataset.i); else if (b.dataset.ano !== undefined && v >= 0) hotovo(v); else if (b.dataset.co) { E.dataset.co = b.dataset.co; if (b.dataset.co === 'mapa') { inp.blur(); mapa(); } } });
    E.addEventListener('keydown', (ev) => { ev.stopPropagation(); const L = [...Z.querySelectorAll('[data-i]')], k = L.indexOf(document.activeElement); if (ev.key === 'Escape') { ev.preventDefault(); zavri(); } else if (ev.key === 'Enter' && ev.target === inp) { ev.preventDefault(); if (inp.value.trim() && L[0]) hotovo(+L[0].dataset.i); } else if (/^Arrow(Up|Down)$/.test(ev.key) && (ev.target === inp || k >= 0)) { ev.preventDefault(); const n = k + (ev.key === 'ArrowDown' ? 1 : -1); (n < 0 ? inp : L[Math.min(n, L.length - 1)] || inp).focus(); } else if (ev.key === 'Tab') { const F = [...E.querySelectorAll('button,input')].filter((x) => x.offsetParent), a = F.indexOf(document.activeElement); if (ev.shiftKey ? a <= 0 : a === F.length - 1) { ev.preventDefault(); F[ev.shiftKey ? F.length - 1 : 0].focus(); } } });
    inp.oninput = () => { E.dataset.co = 'zoznam'; kresli(); }; kresli(); oznac(-1); if (matchMedia('(pointer:coarse)').matches) O('[data-zav]').focus({ preventScroll: true }); else inp.focus({ preventScroll: true }); // na telefóne sa klávesnica sama neotvorí
    setTimeout(() => { if (O('.vs-m') && O('.vs-m').offsetParent) mapa(); }, 30);
  },
};
