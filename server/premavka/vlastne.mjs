// Vlaky mimo grafikonu, ktoré pustili výpravcovia: server overí trasu a dôvod, nájde vlaku miesto medzi vlakmi z poriadku a rozošle ho všetkým hrám.
import { DOVODY_VL, DRUHY_VL, VLASTNE, cistyText, dovodVl, naplanuj, usekyStanic } from '../../src/riad-trasa.js';
const NAJ = 30, NAJ_KTO = 3, PRIPRAVA = 20000, KONIEC = 3e5, DLZKA_DNA = 864e5, NAJ_CAK = 60 * 60000, VYSTUP = 30000;

export class VlastneVlaky {
  /** G = Grafikon, X = trate.json, D = grafikon.json, meno(st), VT = VlakyNaTrati, posli(správa), udalost(typ, text, údaje); n = posledné použité poradie */
  constructor(o, ulozene, n = 0) { this.udalost = () => {}; Object.assign(this, o); this.V = new Map(); this.mena = new Map(); this.n = +n || 0; for (const q of Array.isArray(ulozene) ? ulozene : []) if (q && q.Z && q.Z.length > 1 && q.Z[q.Z.length - 1][1] > Date.now() - KONIEC) { this.G.vlastny(q.id, q); this.n = Math.max(this.n, q.id % 10000 - VLASTNE + 1); } }
  zoznam() { return [...this.G.vlastne.values()]; }
  moje(kto) { return this.zoznam().filter((q) => q.kto === kto); }
  /** pre web: vlaky, ktoré môže prevziať hráč (includes/server.php) */
  preWeb() { return this.zoznam().filter((q) => !q.stiah).map((q) => [q.id, q.cislo, q.typ || 'Pn', q.kedy || 0, q.Z]); }
  cislo(now) { const d = this.G.dnes(now), z = Math.max(...d.filter((T) => T.id % 10000 < VLASTNE).map((T) => Math.floor(T.id / 10000))); for (let k = 0; k < 900; k++) { const id = z * 10000 + VLASTNE + (this.n++ % 900); if (!this.zoznam().some((q) => q.id % 10000 === id % 10000)) return id; } return 0; }
  /** nový vlak podľa zastávok P, o = { druh, dovod, text }; vráti text, prečo to nejde, alebo vlak */
  vyprav(kto, P, o = {}, now = Date.now()) {
    if (this.moje(kto).length >= NAJ_KTO) return `Na trati už máš ${NAJ_KTO} vlastné vlaky. Ďalší vypravíš, keď niektorý dôjde do cieľa.`; if (this.zoznam().length >= NAJ) return 'Na trati je už priveľa vlakov mimo grafikonu, skús to neskôr.'; if (!Array.isArray(P)) return 'Trasa nie je úplná.';
    const druh = typeof o.druh === 'string' && Object.hasOwn(DRUHY_VL, o.druh) ? o.druh : '', dovod = typeof o.dovod === 'string' && Object.hasOwn(DOVODY_VL, o.dovod) ? o.dovod : '', text = cistyText(typeof o.text === 'string' ? o.text : ''), t = DRUHY_VL[druh]; if (!t) return 'Vyber druh vlaku.'; if (!dovod) return 'Vyber dôvod, prečo vlak púšťaš.'; if (dovod === 'ine' && text.length < 3) return 'Napíš dôvod, prečo vlak púšťaš.';
    P = P.slice(0, 20).map((q) => ({ st: q && Number.isInteger(q.st) ? q.st : -1, a: q && (q.a === 'n' || q.a === 'v') ? q.a : '', co: String((q && q.co) || '').slice(0, 40) })); if (druh === 'n' && !P.some((q) => q.a === 'n')) return 'Vyber, čo a kde sa naloží.';
    if (!this.V.has(druh)) this.V.set(druh, usekyStanic(this.D, this.X, druh)); const r = this.najlepsia(P, now + PRIPRAVA, druh); if (typeof r === 'string') return r;
    const id = this.cislo(now); if (!id) return 'Skús to o chvíľu znova.'; const co = t.co || (r.P.find((q) => q[1] === 'n') || [])[2] || '', q = { id, kto, kym: String(this.mena.get(kto) || '').slice(0, 40), kedy: now, druh, dovod, text, typ: t.typ, cislo: t.typ + ' ' + (90000 + id % 10000 - VLASTNE), co, z: this.meno(P[0].st), ciel: this.meno(P[P.length - 1].st), ...r };
    const C = this.miesto(q, now); if (typeof C === 'string') return C; q.Z = C; this.G.vlastny(id, q); this.posli({ k: 'vlastne', V: { [id]: q } });
    const s = this.kde ? this.kde(P[0].st) : null; this.udalost('vlastny', `Vlak ${q.cislo} mimo grafikonu, ${q.z} – ${q.ciel}. Pustil ho výpravca${q.kym ? ' ' + q.kym : ''}: ${dovodVl(q)}.`, s ? { ...s, gvd: id } : { gvd: id }); return q;
  }
  /** časy, pri ktorých vlak nezdrží žiadny vlak z poriadku; text, keď by cestou priveľa stál */
  miesto(q, now) {
    const G = this.G; G.vlastny(q.id, q); G.srv = null; G.riad(now); const T = G.M.get(q.id), S = T && T.S, k = q.Z.length - 1, zle = !S || S.length !== q.Z.length || S[k].pr > 8e15, C = zle ? null : S.map((s, i) => [s.st, i ? Math.round(s.pr) : q.Z[0][1], i === k ? Math.round(s.pr) + q.Z[k][2] - q.Z[k][1] : Math.round(s.od)]); G.vlastny(q.id, null);
    if (zle) return 'Na trase je nehoda. Vyber inú trasu alebo počkaj.'; const cak = C[k][1] - q.Z[k][1]; return cak > NAJ_CAK ? `Trať je teraz plná, vlak by kvôli vlakom z poriadku stál ${Math.round(cak / 60000)} min. Skús inú trasu alebo to skús neskôr.` : C;
  }
  /** trasa, na ktorej vlak pri dlhšom státí čo najmenej prekáža iným: koľaj, po ktorej vtedy niekto pôjde, dostane pokutu a hľadá sa znova */
  najlepsia(P, od, druh = 'n') {
    const zle = new Map(), V = this.V.get(druh); let naj = null; for (let k = 0; k < 6; k++) { const r = naplanuj(V, P, this.meno, od, (q) => zle.get(q.j) || 0, druh); if (typeof r === 'string') return naj ? naj.r : r; let n = 0; r.Z.forEach(([, a, b], i) => { if (b - a < 3e5) return; const j = r.R[Math.max(0, i - 1)], u = this.X.u[j], e = u[i ? u.length - 2 : 2] >> 1; if (this.VT && this.VT.kolizia(0, new Set([e]), a, b)) { n++; zle.set(j, (zle.get(j) || 0) + 1800); } }); if (!naj || n < naj.n) naj = { r, n }; if (!n) break; } return naj.r;
  }
  /** výpravca stiahne vlak mimo grafikonu z trate, aj cudzí: v prvej stanici zmizne o pol minúty, na trati dôjde do najbližšej stanice */
  ukonci(kto, id, now = Date.now()) {
    const q = id ? this.G.vlastne.get(id) : this.moje(kto)[0]; if (!q) return 'Taký vlak mimo grafikonu na trati nie je.'; if (this.G.ziv.has(q.id)) return 'Vlak práve vedie hráč, stiahnuť sa nedá.'; const T = this.G.vlak(q.id), p = T && this.G.poloha(T, now), hotovo = (n) => { this.G.vlastny(q.id, n); this.posli({ k: 'vlastne', V: { [q.id]: n } }); const m = this.mena.get(kto); this.udalost('vlastny', `Vlak ${q.cislo} mimo grafikonu stiahol z trate výpravca${m ? ' ' + m : ''}.`, p ? { x: +p.x.toFixed(5), y: +p.y.toFixed(5), gvd: q.id } : { gvd: q.id }); return n || q; };
    if (q.stiah) return 'Vlak už končí jazdu.'; if (!p) return hotovo(null); if (p.i === 0) return hotovo({ ...q, stiah: now + VYSTUP }); if (p.i >= q.Z.length - 1) return 'Vlak už prichádza do poslednej stanice.';
    const n = { ...q, Z: q.Z.slice(0, p.i + 1), R: q.R.slice(0, p.i), P: q.P.filter((w) => w[0] <= p.i), ciel: this.meno(q.Z[p.i][0]) }; if (p.stoji) n.Z[p.i] = [n.Z[p.i][0], n.Z[p.i][1], n.Z[p.i][1]]; return hotovo(n);
  }
  zmaz(id) { this.G.vlastny(id, null); this.posli({ k: 'vlastne', V: { [id]: null } }); }
  /** raz za chvíľu: vlaky, ktoré došli, zmiznú */
  uprac(now = Date.now()) { for (const q of this.zoznam()) { const T = this.G.M && this.G.M.get(q.id), C = T && T.S, k = C && C[C.length - 1].pr < 8e15 ? C[C.length - 1].pr : T && T.hav ? T.hav.koniec : q.Z[q.Z.length - 1][1]; if (now > k + KONIEC || now > q.Z[q.Z.length - 1][1] + DLZKA_DNA) this.zmaz(q.id); } }
}
