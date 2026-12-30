// Vlastné nákladné vlaky výpravcov: server overí trasu, zaradí vlak medzi ostatné a rozošle ho všetkým hrám. Každý výpravca má naraz jeden.
import { VLASTNE, naplanuj, usekyStanic } from '../../src/riad-trasa.js';
const NAJ = 30, PRIPRAVA = 20000, KONIEC = 3e5, DLZKA_DNA = 864e5;

export class VlastneVlaky {
  /** G = Grafikon, X = trate.json, D = grafikon.json, meno(st), VT = VlakyNaTrati, posli(správa) */
  constructor(o, ulozene) { Object.assign(this, o); this.V = null; this.n = 0; for (const q of Array.isArray(ulozene) ? ulozene : []) if (q && q.Z && q.Z.length > 1 && q.Z[q.Z.length - 1][1] > Date.now() - KONIEC) { this.G.vlastny(q.id, q); this.n = Math.max(this.n, q.id % 10000 - VLASTNE + 1); } }
  zoznam() { return [...this.G.vlastne.values()]; }
  vlak(kto) { return this.zoznam().find((q) => q.kto === kto); }
  cislo(now) { const d = this.G.dnes(now), z = Math.max(...d.filter((T) => T.id % 10000 < VLASTNE).map((T) => Math.floor(T.id / 10000))); for (let k = 0; k < 900; k++) { const id = z * 10000 + VLASTNE + (this.n++ % 900); if (!this.zoznam().some((q) => q.id % 10000 === id % 10000)) return id; } return 0; }
  /** nový vlak podľa zastávok P; vráti text, prečo to nejde, alebo vlak */
  vyprav(kto, P, now = Date.now()) {
    if (this.vlak(kto)) return 'Jeden vlastný vlak už na trati máš. Ďalší vypravíš, keď dôjde do cieľa.'; if (this.zoznam().length >= NAJ) return 'Na trati je už priveľa vlastných vlakov, skús to neskôr.'; if (!Array.isArray(P)) return 'Trasa nie je úplná.';
    P = P.slice(0, 20).map((q) => ({ st: q && Number.isInteger(q.st) ? q.st : -1, a: q && (q.a === 'n' || q.a === 'v') ? q.a : '', co: String((q && q.co) || '').slice(0, 40) })); this.V = this.V || usekyStanic(this.D, this.X); const r = this.najlepsia(P, now + PRIPRAVA); if (typeof r === 'string') return r;
    const id = this.cislo(now); if (!id) return 'Skús to o chvíľu znova.'; const co = (r.P.find((q) => q[1] === 'n') || [])[2] || '', q = { id, kto, cislo: 'Pn ' + (90000 + id % 10000 - VLASTNE), co, z: this.meno(P[0].st), ciel: this.meno(P[P.length - 1].st), ...r }; this.G.vlastny(id, q); this.posli({ k: 'vlastne', V: { [id]: q } }); return q;
  }
  /** trasa, na ktorej vlak pri dlhšom státí čo najmenej prekáža iným: koľaj, po ktorej vtedy niekto pôjde, dostane pokutu a hľadá sa znova */
  najlepsia(P, od) {
    const zle = new Map(); let naj = null; for (let k = 0; k < 6; k++) { const r = naplanuj(this.V, P, this.meno, od, (q) => zle.get(q.j) || 0); if (typeof r === 'string') return naj ? naj.r : r; let n = 0; r.Z.forEach(([, a, b], i) => { if (b - a < 3e5) return; const j = r.R[Math.max(0, i - 1)], u = this.X.u[j], e = u[i ? u.length - 2 : 2] >> 1; if (this.VT && this.VT.kolizia(0, new Set([e]), a, b)) { n++; zle.set(j, (zle.get(j) || 0) + 1800); } }); if (!naj || n < naj.n) naj = { r, n }; if (!n) break; } return naj.r;
  }
  /** výpravca vlak ukončí: pred odchodom zmizne hneď, na trati dôjde do najbližšej stanice */
  ukonci(kto, now = Date.now()) {
    const q = this.vlak(kto); if (!q) return 'Žiadny vlastný vlak na trati nemáš.'; const T = this.G.vlak(q.id), p = T && this.G.poloha(T, now); if (!p || p.i === 0) { this.zmaz(q.id); return q; } if (p.i >= q.Z.length - 1) return 'Vlak už prichádza do poslednej stanice.';
    const n = { ...q, Z: q.Z.slice(0, p.i + 1), R: q.R.slice(0, p.i), P: q.P.filter((w) => w[0] <= p.i), ciel: this.meno(q.Z[p.i][0]) }; if (p.stoji) n.Z[p.i] = [n.Z[p.i][0], n.Z[p.i][1], n.Z[p.i][1]]; this.G.vlastny(q.id, n); this.posli({ k: 'vlastne', V: { [q.id]: n } }); return n;
  }
  zmaz(id) { this.G.vlastny(id, null); this.posli({ k: 'vlastne', V: { [id]: null } }); }
  /** raz za chvíľu: vlaky, ktoré došli, zmiznú */
  uprac(now = Date.now()) { for (const q of this.zoznam()) { const T = this.G.M && this.G.M.get(q.id), C = T && T.S, k = C && C[C.length - 1].pr < 8e15 ? C[C.length - 1].pr : T && T.hav ? T.hav.koniec : q.Z[q.Z.length - 1][1]; if (now > k + KONIEC || now > q.Z[q.Z.length - 1][1] + DLZKA_DNA) this.zmaz(q.id); } }
}
