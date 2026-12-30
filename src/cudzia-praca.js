// Nakládka a vykládka vlakov ostatných hráčov: tie isté stroje a zásobník ako pri vlastnom vlaku, riadia sa údajmi z polohy hráča.
// nk = [1 nakládka | 2 vykládka, hotovo v tisícinách]; pri práci po častiach je k druhu pripočítané 10 × počet častí + 100 × poradie časti a hotovo patrí tejto časti, ns = [koľaj, miesto, smer, odstup stĺpov vľavo, vpravo, 1 = naložené]
import { Nakladanie, useky } from './nakladanie.js';
import { Nasypka } from './nasypka.js';
import { Vlak } from './vlak.js';
import { CAST } from './pristavenie.js';

const TRVA = [0, 75, 60];
/** čo z vlastnej práce sa pošle ostatným */
export function odosli(pr) { const u = pr.nk.uloha, n = pr.ns, m = n.G && n.p && n.p.m, o = {}; if (u) o.nk = [(u.vykl ? 2 : 1) + (u.us ? 10 * u.us.n + 100 * u.us.i : 0), Math.round((u.vykl ? 1 - u.k : u.k) * 1000)]; if (m) o.ns = [m.e, m.s, m.d, m.o[0], m.o[1], n.p.stav ? 1 : 0]; return o; }

export class CudziaPraca {
  /** o = Online, V = vlak hráča, N = jeho pohľad na koľaje, sam = sledujem ho (vlak je zároveň vlak hry) */
  constructor(o, V, N, sam) {
    this.V = V; this.S = Object.create(o.h.S, { v: { value: 0, writable: true }, dist: { value: 0, writable: true } }); const h = Object.create(o.h, { vlak: { value: V }, net: { value: N }, S: { value: this.S }, toast: { value: () => {} } });
    const f = (this.o = { h, duchovia: { values: () => [...o.duchovia.values()].filter((q) => q.V !== V) }, cp: null, radio() {}, cpPanel() {}, vlastny: () => { const L = o.h.vlak; return sam || !L.H ? [] : [o.h.loko, ...L.voz.map((w) => w.G.position)]; } }); this.nk = new Nakladanie(f); this.nk.hned = 1; this.ns = new Nasypka(f, { nk: this.nk, hotova() {} }); this.ns.cudzia = 1; this.g = null; this.kl = ''; this.tc = 0; this.zle = 0;
  }
  zrus() { this.nk.zrus(1); this.ns.zrus(); }
  /** nastaví náklad vo vozňoch a pohne strojmi; v = rýchlosť vlaku */
  krok(d, v, dt) {
    const { V, S, o } = this, a = d.nk, b = d.ns; S.v = v;
    if (a) { const vy = a[0] % 10 === 2, n = Math.floor(a[0] / 10) % 10, us = n > 1 ? { n, i: Math.min(n - 1, Math.floor(a[0] / 100)) } : null, T = us ? CAST[vy ? 'vykladka' : 'nakladka'] : TRVA[a[0]] || 75, kl = a.join(); if (kl !== this.kl) { if (this.kl.split(',')[0] !== kl.split(',')[0]) this.g = null; this.kl = kl; this.tc = 0; } else this.tc = Math.min(7, this.tc + dt); const c = Math.min(1, a[1] / 1000 + this.tc / T); this.g = this.g === null || Math.abs(c - this.g) > 0.1 ? c : Math.max(this.g, Math.min(c, this.g + 2 * dt / T)); if (this.g0 !== a[0]) { this.g0 = a[0]; V.nl = d.nl; } const k = vy ? 1 - this.g : this.g; V.naloz(k, vy, us ? us.n : useky(V.nakladne.length), us ? us.i : -1); this.nk.pracuj(vy, k, us); } else { this.g = null; this.kl = ''; this.g0 = 0; }
    if (b) { const p = o.cp && o.cp.prace[0]; if (!p || p.m.e !== b[0] || p.m.s !== b[1]) { this.ns.zrus(); V.nl = d.nl; for (const w of V.voz) w.fr = undefined; o.cp = { cislo: d.vlak, prace: [{ typ: 'nakladka', nas: 1, zac: 1, m: { e: b[0], s: b[1], d: b[2], o: [b[3], b[4]] } }] }; } o.cp.prace[0].stav = b[5] ? 'hotova' : undefined; } else if (o.cp) { o.cp = null; this.ns.zrus(); }
    if (!a && (!b || b[5])) V.nl = d.nl; else if (b && !b[5]) this.oprav(d.nl, dt); this.nk.krok(dt); this.ns.krok(dt);
  }
  /** vozne pod zásobníkom sa plnia podľa pohybu vlaku; keď sa náklad dlhšie líši od údajov hráča, platia jeho údaje */
  oprav(nl, dt) { const { V } = this, s = nl || '9'.repeat(V.voz.length); let r = 0; V.voz.forEach((w, i) => { if (w === this.ns.akt || s[i] === undefined || !w.t.m.tara || Math.abs(+s[i] / 9 - w.nal) < 0.17) return; r = 1; if (this.zle > 9) { w.fr = +s[i] > 0 ? 1 : 0; Vlak.nalozVoz(w, +s[i] / 9); } }); this.zle = r && this.zle <= 9 ? this.zle + dt : 0; }
}
/** cudzia práca sa vytvorí, až keď ju treba; m = miesto, kde je uložená */
export function cudzia(m, o, V, N, d, v, dt, sam) { if (!m.pr) { if (!d.nk && !d.ns) { V.nl = d.nl; return; } m.pr = new CudziaPraca(o, V, N, sam); } m.pr.krok(d, v, dt); }
