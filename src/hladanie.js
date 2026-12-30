// Hľadanie staníc a obcí: menu (odkiaľ jazdiť) aj veľká mapa. Obce sú z OpenStreetMap (assets/obce.json) a načítajú sa, až keď ich hráč prvýkrát potrebuje.
export const fold = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[-–.,]+/g, ' ').replace(/\s+/g, ' ').trim();
const DRUH = ['mesto', 'mesto', 'obec', 'časť obce', 'osada'];
export const kmt = (d) => (d < 950 ? Math.round(d / 50) * 50 + ' m' : (d / 1000).toFixed(d < 9950 ? 1 : 0).replace('.', ',') + ' km');
import { ponuka } from './uzke.js';
/** vzdialenosť dvoch miest v metroch, stupne × 10⁷ */
const dl = (a, b) => Math.hypot((a.lon - b.lon) / 1e7 * 111320 * Math.cos(a.lat / 1e7 * Math.PI / 180), (a.lat - b.lat) / 1e7 * 111200);

export class Hladanie {
  constructor(net, url) { this.net = net; this.url = url; this.O = null; this.S = net.stations.map((s, i) => ({ n: s.name, f: fold(s.name), i })).filter((s) => ponuka(net.stations[s.i])); }
  /** načíta obce; hotovo sa zavolá, len keď pribudli */
  nacitaj(hotovo) {
    if (this.O || !this.url) return; if (this.p) { this.p.then((ok) => ok && hotovo()); return; }
    this.p = fetch(this.url).then((r) => (r.ok ? r.json() : null)).then((d) => { if (!Array.isArray(d)) throw 0; this.O = d.map(([n, lat, lon, k]) => ({ n, f: fold(n), lat: lat * 1e3, lon: lon * 1e3, k })); return true; }).catch(() => { this.p = null; return false; }); this.p.then((ok) => ok && hotovo());
  }
  /** najbližšie stanice k miestu: [[číslo, metre]] */
  blizke(m, n = 1) { const s = this.net.stations.map((q, i) => [i, ponuka(q) ? dl(m, q) : 1e12]).sort((a, b) => a[1] - b[1]); return s.slice(0, n); }
  /** poradie zhody: začiatok názvu, začiatok slova, kdekoľvek; -1 = nesedí */
  static zhoda(f, q) { const i = f.indexOf(q); return i < 0 ? -1 : f === q ? 0 : i === 0 ? 1 : f[i - 1] === ' ' ? 2 : 3; }
  /** výsledky: stanice { st, n, halt } a obce { n, druh, lat, lon, st, d } so stanicou, ktorá je k nim najbližšie */
  najdi(text, nS = 8, nO = 8) {
    const q = fold(text); if (!q) return { st: [], ob: [] }; const N = this.net.stations, z = Hladanie.zhoda;
    const st = this.S.map((s) => [z(s.f, q), s]).filter((s) => s[0] >= 0).sort((a, b) => a[0] - b[0] || N[a[1].i].halt - N[b[1].i].halt || a[1].f.localeCompare(b[1].f, 'sk')).slice(0, nS).map(([, s]) => ({ st: s.i, n: s.n, halt: N[s.i].halt, lat: N[s.i].lat, lon: N[s.i].lon }));
    const ob = (q.length < 2 ? [] : this.O || []).map((o) => [z(o.f, q), o]).filter((o) => o[0] >= 0).sort((a, b) => a[0] - b[0] || a[1].k - b[1].k || a[1].f.localeCompare(b[1].f, 'sk')).slice(0, nO).map(([, o]) => { const [s, d] = this.blizke(o)[0]; return { n: o.n, druh: DRUH[o.k], lat: o.lat, lon: o.lon, st: s, d }; });
    return { st, ob };
  }
}

/** hľadacie políčko vo veľkej mape; h = { hl, esc, stav() → { idem, online }, ukaz(miesto), trasa(i), zacni(i) } */
export class HladacMapy {
  constructor(box, h) {
    this.h = h; const el = this.el = document.createElement('div'); el.className = 'hld'; el.innerHTML = '<input type="search" placeholder="Hľadať obec alebo stanicu" aria-label="Hľadať obec alebo stanicu" autocomplete="off" spellcheck="false" enterkeyhint="search"><div class="vys" hidden></div>'; box.appendChild(el);
    this.inp = el.firstChild; this.vys = el.lastChild; this.cur = 0; this.R = []; const inp = this.inp;
    inp.oninput = () => this.zoznam(); inp.onfocus = () => { h.hl.nacitaj(() => { if (document.activeElement === inp) this.zoznam(); }); if (inp.value) this.zoznam(); };
    for (const t of ['keyup', 'keypress']) inp.addEventListener(t, (e) => e.stopPropagation());
    inp.onkeydown = (e) => { e.stopPropagation(); if (e.key === 'Escape') { e.preventDefault(); this.zrus(); inp.blur(); } else if (e.key === 'Enter') { e.preventDefault(); if (this.R[this.cur]) this.vyber(this.R[this.cur]); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); this.cur = Math.max(0, Math.min(this.R.length - 1, this.cur + (e.key === 'ArrowDown' ? 1 : -1))); this.oznac(); } };
    this.vys.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) return this.vyber(this.R[+b.dataset.k]); const i = +b.dataset.st; if (b.dataset.c === 'zav') this.zrus(); else if (b.dataset.c === 'tr') { h.trasa(i); this.zrus(); } else if (b.dataset.c === 'za') { h.zacni(i); this.zrus(); } });
  }
  otvor() { this.inp.focus(); this.inp.select(); }
  zrus() { this.inp.value = ''; this.vys.hidden = true; this.R = []; this.h.ukaz(null); }
  oznac() { this.vys.querySelectorAll('[data-k]').forEach((b, k) => { b.classList.toggle('on', k === this.cur); if (k === this.cur) b.scrollIntoView({ block: 'nearest' }); }); }
  zoznam() {
    const { hl, esc } = this.h, q = this.inp.value; if (!q.trim()) return this.zrus(); const { st, ob } = hl.najdi(q, 7, 7); this.R = [...st, ...ob.map((o) => ({ ...o, obec: 1 }))]; this.cur = 0; this.vys.hidden = false;
    this.vys.innerHTML = this.R.length ? this.R.map((r, k) => `<button type="button" data-k="${k}"${k ? '' : ' class="on"'}><b>${esc(r.n)}</b><small>${r.obec ? `${r.druh}, ${kmt(r.d)} od stanice ${esc(hl.net.stations[r.st].name)}` : r.halt ? 'zastávka' : 'stanica'}</small></button>`).join('') : `<p>${hl.O || !hl.url ? 'Nič také sa nenašlo. Skús kratší názov.' : 'Načítavam obce…'}</p>`;
  }
  vyber(r) {
    const { hl, esc, stav } = this.h, s = stav(), B = hl.blizke(r, r.obec ? 3 : 1); this.h.ukaz(r); this.inp.blur(); this.R = [];
    this.vys.innerHTML = `<div class="kr"><b>${esc(r.n)}</b><small>${r.obec ? r.druh + ', najbližšie stanice:' : r.halt ? 'zastávka' : 'stanica'}</small>${B.map(([i, d]) => `<div class="sr">${r.obec ? `<span>${esc(hl.net.stations[i].name)}<small>${kmt(d)}</small></span>` : ''}${s.idem && !s.online ? `<button type="button" data-c="tr" data-st="${i}">Nastaviť trasu</button>` : ''}${s.idem ? '' : `<button type="button" data-c="za" data-st="${i}">Začať tu</button>`}</div>`).join('')}${s.online ? '<small>V jazde online určuje trasu misia.</small>' : ''}<button type="button" data-c="zav">Zavrieť</button></div>`; this.vys.hidden = false;
  }
}
