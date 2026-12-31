// Čo sa práve deje s vlakom, pre vysielačku. Číta skutočný stav hry, nič v nej nemení. Príkazy: radio-prikazy.js, hlásenia staníc: radio-trat.js.
import { PORUCHY } from './poruchy.js';
/** h = { S, I, net, navest, ai, vlak, celo, zaned, poruchy, zverT, udal, posunU, start, pocasie, graf(), online(), klud(), vzdial(x, y) v metroch, meno() → číslo vlaku, st() → stanica } */
const TRAT = 1500;

/** voľné metre za vlakom (najviac TRAT) a čo tam stojí */
export function zaVlakom(h) {
  const { S, net, ai, celo } = h; if (!S.front) return { d: 0, co: '' }; let cesta; const c = celo(-1); try { cesta = net.ahead(c.l, -1, TRAT); } catch (e) { return { d: 0, co: '' }; }
  let naj = TRAT, co = ''; for (const p of cesta) for (const o of ai.O || []) { if (o.id === 'ja' || !o.M) continue; const r = o.M.get(p.e); if (!r) continue; const a = p.d0 + Math.min((r[0] - p.from) * p.sign, (r[1] - p.from) * p.sign), b = p.d0 + Math.max((r[0] - p.from) * p.sign, (r[1] - p.from) * p.sign); if (b > 5 && Math.max(0, a) < naj) { naj = Math.max(0, a); co = o.cislo || 'odstavené vozne'; } }
  const p = cesta[cesta.length - 1], kon = p ? p.d0 + p.len : 0; if (kon < naj) { naj = kon; co = 'koniec koľaje'; } return { d: naj, co };
}

/** o koľko minút uvoľní trať vlak cislo: príchod do jeho najbližšej stanice podľa grafikonu; 0 = nevieme */
export function kedyUvolni(graf, cislo, now) {
  if (!graf || !cislo) return 0; const T = graf.dnes(now).find((q) => q.cislo === cislo); if (!T) return 0; const z = graf.casy(T).find((q) => q.pr > now); return z ? Math.max(1, Math.min(30, Math.ceil((z.pr - now) / 60000))) : 0;
}

export function stav(h, now = Date.now()) {
  const { S, I } = h, on = h.online(), cp = (S.online && on && on.cp) || null, graf = h.graf(), n = h.navest.najblizsie, p = h.ai.pred, st = I.st && h.net.stations[I.st.i], vSt = S.stopped >= 0 ? h.net.stations[S.stopped] : null;
  const c = { now, vlak: h.meno(), kto: (on && on.dispecer && on.dispecer.meno) || '', zivy: !!(on && on.dispecer && on.rezim === 'online'), v: Math.abs(S.v) * 3.6, stoji: Math.abs(S.v) < 0.05, bezi: !!S.run && !S.sleduj, plne: !!S.plne && !S.online, priprava: !!(h.start && h.start.k), vozne: h.vlak.voz.length,
    vStanici: vSt ? vSt.name : '', stanica: vSt ? vSt.name : st ? st.name : h.st(), dalsia: st ? { meno: st.name, d: Math.max(0, I.st.d), zast: !!st.halt, i: I.st.i } : null, vedlajsia: false,
    nav: n ? { stav: n.stav, d: n.d, pre: n.pre || '', kedy: n.stav === 'stoj' ? kedyUvolni(graf, n.pre, now) : 0 } : null, pred: p ? { d: p.d, cislo: p.cislo, oproti: !!p.oproti, v: p.v * 3.6, vrak: !!p.vrak } : null,
    cp: null, por: '', zan: null, kam: null, hav: null, zver: !!(h.zverT && (h.zverT.bezi || h.zverT.pozor)), udal: !!(h.udal && h.udal.bezi), hmla: !!(h.pocasie && h.pocasie.a && h.pocasie.a.vis < 1000), posun: !!(h.posunU && h.posunU.akt), klud: h.klud ? h.klud() : true, havaria: !!S.havaria };
  if (cp) {
    const o = cp.body[cp.i - 1], b = cp.body[cp.i], stojiT = c.stoji && o && S.stopped === o.st; c.cp = { odchod: o ? o.od : 0, povol: !!(o && o.povol), tu: !!stojiT, meska: on.meskanie(), hotovo: !!cp.hotovo, zav: !!cp.zav, gvd: !!cp.gvd, ludia: !!cp.ludia, caka: (o && o.cak) || '', blok: (on.kol && on.kol.stoji() && on.kol.blok && (on.kol.blok.vlak || (on.kol.kto && on.kol.kto(on.kol.blok.kto)))) || '', praca: !!(on.praca && on.praca.drzi && on.praca.drzi(cp)), ciel: on.meno(cp.ciel), stoj: null };
    if (b) c.cp.stoj = { meno: on.meno(b.st), i: b.st, zast: !!b.zast, od: b.od, pr: b.pr, posl: cp.i === cp.body.length - 1 };
  }
  if (h.kam && h.kam.bezi) c.kam = { d: h.kam.m.d || 0, faza: h.kam.m.faza, moze: h.kam.mozeVolat };
  if (h.zaned && h.zaned.d !== null) c.zan = { stav: h.zaned.stav }; else if (h.poruchy && h.poruchy.d) { const P = PORUCHY[h.poruchy.d], k = P && P.kroky[h.poruchy.i]; c.por = P ? P.n : 'porucha'; c.krok = k ? k[1] : ''; }
  const z = graf && graf.hav && graf.hav.filter((q) => q.koniec > now && q.x).map((q) => ({ q, d: h.vzdial ? h.vzdial(q.x, q.y) : 1e9 })).sort((a, b) => a.d - b.d)[0]; if (z && z.d < 12000) c.hav = { d: z.d, min: Math.max(1, Math.ceil((z.q.koniec - now) / 60000)) };
  if (st && I.path && h.net.edges) { const o = (h.net.onEdge && I.path.find((q) => (h.net.onEdge.get(q.e) || []).some((x) => x.st === I.st.i))); const E = o && h.net.edges[o.e]; c.vedlajsia = !!(E && !E.main); c.kolaj = !!E; }
  return c;
}
