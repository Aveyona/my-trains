// Cestovný poriadok a hľadanie cesty: medzi stanicami (graf SR z assets/mapa-sr.json) a po koľajach (výhybky pred vlakom).
import { jeVozen } from './kategorie.js';
import { bezOsobnej } from './bez-osobnej.js';
const UZLY = ['Bratislava hlavná stanica', 'Trnava', 'Leopoldov', 'Trenčín', 'Púchov', 'Žilina osobná stanica', 'Čadca', 'Vrútky', 'Kraľovany', 'Ružomberok', 'Liptovský Mikuláš', 'Poprad-Tatry', 'Spišská Nová Ves', 'Kysak', 'Košice', 'Prešov', 'Banská Bystrica', 'Zvolen osobná stanica', 'Lučenec', 'Fiľakovo', 'Nitra', 'Nové Zámky', 'Štúrovo', 'Prievidza', 'Michalovce', 'Humenné', 'Trebišov', 'Čierna nad Tisou', 'Plešivec', 'Levice', 'Topoľčany', 'Malacky', 'Kúty', 'Galanta', 'Dunajská Streda', 'Komárno'];

/** najkratšia cesta v grafe staníc bez obrátenia vlaku; uzol = stanica*2 + smer; vráti [{k, d}] */
export function cestaStanic(g, od, ciel) {
  const D = new Map([[od, 0]]), pr = new Map(), hot = new Set(), H = [[0, od]]; let end = -1;
  while (H.length) { let b = 0; for (let i = 1; i < H.length; i++) if (H[i][0] < H[b][0]) b = i; const [d, k] = H.splice(b, 1)[0]; if (hot.has(k)) continue; hot.add(k); if (k >> 1 === ciel && k !== od) { end = k; break; } for (const [n, l] of g[k >> 1][k & 1]) { const v = d + l; if (!hot.has(n) && !(D.get(n) <= v)) { D.set(n, v); pr.set(n, k); H.push([v, n]); } } }
  if (end < 0) return null; const o = []; for (let k = end; k !== undefined; k = pr.get(k)) o.push({ k, d: D.get(k) }); return o.reverse();
}
export function uzlove(stanice) { return UZLY.map((n) => stanice.findIndex((s) => s.name === n)).filter((i) => i >= 0); }

/** ponuka vlakov zo stanice daným smerom: tri rôzne vzdialené ciele */
export function ponuka(g, stanice, st, smer) {
  const c = uzlove(stanice).filter((i) => i !== st).map((i) => { const p = cestaStanic(g, st * 2 + smer, i); return p && { ciel: i, p, d: p[p.length - 1].d }; }).filter((q) => q && q.d > 8000).sort((a, b) => a.d - b.d); if (!c.length) return [];
  const o = [c[0]]; for (const m of [60000, 160000]) { const q = c.find((x) => x.d > Math.max(m, o[o.length - 1].d * 1.4)); if (q) o.push(q); } return o;
}
/** druh vlaku podľa súpravy */
export const druhVlaku = (voz, VAG, rus = '') => (!voz.length ? (jeVozen(rus) ? 'Os' : 'Lv') : voz.some((v) => VAG[v] && VAG[v].servis) ? 'Sl' : voz.some((v) => VAG[v] && VAG[v].nakl) ? 'Pn' : voz.length > 5 ? 'R' : 'Os');
const RYCH = { Os: [60, 0.7], R: [80, 2], Pn: [52, 0], Lv: [70, 0], Sl: [42, 0] };

/** zostaví poriadok: body so skutočným časom (ms) */
/** km/h, s ktorými ráta poriadok na úzkych koľajach: 760 mm lesná železnica, 1000 mm Tatry */
const UZKE = { 600: 8, 760: 23, 1000: 32 };
/** Korytnička (760 mm): smie sa 20 až 50 km/h (tools/uzke-rychlosti.mjs), preto rýchlejšie ako lesná železnica. Stanice idú v zozname zdola nahor: hore 27, dolu 30 km/h. */
const KORYT = (p) => (p[p.length - 1].k > p[0].k ? 27 : 30);
/** Pomalý rušeň: priemer v km/h je najviac 75 % jeho najvyššej rýchlosti, do 60 km/h 65 % (stratu v staniciach nemá ako dohnať). Rušne od 100 km/h majú časy bez zmeny. Rovnako ráta server (mytn_priemer v includes/misie.php). */
export const priemer = (v, vmax) => (vmax > 0 && vmax < 100 ? Math.min(v, vmax * (vmax > 60 ? 0.75 : 0.65)) : v);
/** Najkratší čas jazdy (ms) medzi zastávkami podľa skutočného grafikonu, 'z-do'. Na pomalých tratiach je dlhší, ako vyjde z priemernej rýchlosti. Platí len medzi zastávkami, kde stojí aj tento vlak. */
let USEKY = null;
export function casyTrate(graf) {
  USEKY = new Map(); for (const t of graf.tr) { const s = t[5]; for (let i = 3; i < s.length; i += 3) { const k = s[i - 3] + '-' + s[i], c = (s[i + 1] - s[i - 1]) * 30000; if (c > 0 && !(USEKY.get(k) <= c)) USEKY.set(k, c); } }
  for (const [k, c] of [...USEKY]) { const o = k.split('-').reverse().join('-'); if (!USEKY.has(o)) USEKY.set(o, c); } // smer, v ktorom nič nejazdí
}
export function poriadok(stanice, p, druh, od, cislo, vmax = 0) {
  const uz = new Set(uzlove(stanice)), [v0, stoj] = RYCH[druh], v = Math.min(priemer(v0, vmax), (stanice[p[0].k >> 1] || {}).kor ? KORYT(p) : UZKE[(stanice[p[0].k >> 1] || {}).rz] || v0), o = []; let t = od; p.forEach((q, i) => { const st = q.k >> 1, last = i === p.length - 1, zast = !i || last || (druh === 'Os' && !bezOsobnej(stanice[st])) || (druh === 'R' && uz.has(st)); if (i) t += (q.d - p[i - 1].d) / (v / 3.6) * 1000; if (USEKY && zast) for (let j = Math.max(0, i - 60); j < i; j++) if (o[j].zast) t = Math.max(t, o[j].od + (USEKY.get((p[j].k >> 1) + '-' + st) || 0)); const pr = t; if (i && zast && !last) t += Math.max(1, stoj) * 60000 * (druh === 'Os' ? 0.7 : 1); o.push({ st, k: q.k, d: q.d, pr, od: t, zast, stav: i ? '' : 'stoji' }); });
  if (vmax > 0 && vmax <= 60) { const c = o[o.length - 1], z = Math.max(240000, (c.pr - od) * 0.1); c.pr += z; c.od += z; } // rezerva do cieľa: do kopca ide slabý rušeň pomalšie, ako smie
  return { cislo: `${druh} ${cislo || (druh === 'R' ? 600 : druh === 'Os' ? 3000 : druh === 'Pn' ? 48000 : 70000) + Math.floor(Math.random() * 99) * 2 + 1}`, druh, body: o, i: 1, ciel: o[o.length - 1].st };
}

/** cesta po koľajach od miesta loc (smer loc.d) k stanici; vráti prestavenia výhybiek a koniec, alebo null */
export function cestaKolaj(net, loc, st, max = 60000) {
  const na = (e, s, dir) => { let b = null; for (const o of net.onEdge.get(e) || []) if (o.st === st && (o.s - s) * dir > 0.1 && (!b || Math.abs(o.s - s) < Math.abs(b.s - s))) b = o; return b; };
  const E0 = net.edges[loc.e]; if (!E0) return null; const n0 = na(loc.e, loc.s, loc.d); if (n0) return { sw: [], E: [loc.e], l: { e: loc.e, s: n0.s, d: loc.d } };
  const k0 = loc.e * 2 + (loc.d > 0 ? 1 : 0), D = new Map([[k0, loc.d > 0 ? E0.len - loc.s : loc.s]]), pr = new Map(), hot = new Set(), H = [[D.get(k0), k0]]; let c = 0, G = null; // G = zatiaľ najlacnejší príchod do cieľa
  const vysl = () => { if (!G) return null; const sw = [[G.k, G.i]]; for (let q = G.k; pr.has(q); q = pr.get(q)[0]) sw.push(pr.get(q)); return { sw, E: sw.map((q) => q[0] >> 1).concat(G.e), l: { e: G.e, s: G.s, d: G.d } }; };
  // rýchlejšia koľaj má prednosť pred kratšou odbočkou
  while (H.length && c++ < 4000) { let b = 0; for (let i = 1; i < H.length; i++) if (H[i][0] < H[b][0]) b = i; const [d, k] = H.splice(b, 1)[0]; if (hot.has(k)) continue; if (d > max || (G && G.v <= d)) break; hot.add(k); const op = net.links.get(k); if (!op) continue;
    for (let i = 0; i < op.length; i++) { const nx = op[i], e = nx >> 1, E = net.edges[e]; if (!E) continue; const dir = nx & 1 ? -1 : 1, key = e * 2 + (dir > 0 ? 1 : 0), s = dir > 0 ? 0 : E.len, f = na(e, s - dir * 0.2, dir);
      const v = d + (f ? Math.abs(f.s - s) : E.len) * (E.main > 1 ? 1 : E.main ? 1.1 : 1.6) * Math.max(1, 110 / Math.max(20, net.limit(e, E.len / 2))) * (net.smer && net.smer.get(e) === -dir ? 2.2 : 1) /* koľaj opačného smeru */ * (net.drzane && net.drzane.has(e) && net.drzane.get(e) !== dir && !(E.len > 900 && net.smer && net.smer.get(e) === dir && net.predomnou && net.predomnou.get(e) === dir) ? 8 : 1) /* drží ju iný hráč; za hráčom, ktorý ide na širej trati tým istým smerom, sa čaká, neobchádza sa po nesprávnej koľaji */ * (E.len < 900 && net.stojace && net.stojace.has(e) ? 8 : 1) /* v stanici na nej stojí vlak */ * (net.odstavene && net.odstavene.has(e) ? 8 : 1) /* stojí na nej odstavená súprava (assets/odstavene.json) */ * (net.vyhni && net.vyhni.has(e) ? 12 : 1) /* koľaj určená hráčovi, s ktorým sa tu vyhne (src/stretnutie-hracov.js) */ * (net.bezNapajania && net.bezNapajania(E) ? 6 : 1) /* bez správneho troleja */ + (op.length > 1 ? 3 : 0); if (f) { if (!G || v < G.v) G = { v, k, i, e, s: f.s, d: dir }; continue; } if (!hot.has(key) && !(D.get(key) <= v)) { D.set(key, v); pr.set(key, [k, i]); H.push([v, key]); } } }
  return vysl();
}
/** postaví výhybky pre vlak v mieste l k staniciam B (poradia staníc). Vráti false, keď k prvej z nich nevedie cesta. */
/** Na pomalej trati (odbočka v Kraľovanoch na Oravu) prekročia prirážky za rýchlosť a smer hranicu hľadania, hoci je stanica pár kilometrov ďaleko. Druhý pokus hľadá ďalej, ale platí len cesta bez veľkej obchádzky. */
export function vedieKu(net, l, st, max = 6e5) {
  const S = net.stations[st], p = net.at(l.e, l.s); if (!S || !p) return null; const R = Math.hypot(S.x - p.x, S.z - p.z); if (R > 15000) return null;
  const t = cestaKolaj(net, l, st, max); return t && t.E.reduce((a, e) => a + net.edges[e].len, 0) < R * 1.8 + 1500 ? t : null;
}
export function postavCestu(net, l, B, cez = null) {
  // stanica, z ktorej sú načítané len niektoré koľaje, sa ešte neráta: cesta by viedla na tú načítanú, hoci je pre opačný smer
  const je = (q) => net.stations[q].on.some((o) => net.edges[o.e]), cela = (q) => net.nacitane(net.stations[q].x, net.stations[q].z), daj = (sw) => { for (const [k, i] of sw) if ((net.links.get(k) || []).length > 1) net.state.set(k, i); };
  // k stanici bez všetkých koľají sa stavia len po miesto, kde by vlak prešiel na nesprávnu koľaj; tam zatiaľ ostane na svojej
  const smer = (n, z) => !!net.smer && net.smer.get(n >> 1) === (n & 1 ? -z : z), kus = (sw) => { const A = sw.slice().reverse(), x = A.findIndex(([k, i]) => smer(net.links.get(k)[i], -1)); if (x < 0 || smer(l.e * 2 + (l.d > 0 ? 0 : 1), -1)) return sw; for (let m = x; m >= 0; m--) { const [k, i] = A[m], j = net.links.get(k).findIndex((n) => smer(n, 1)); if (j >= 0 && j !== i) return A.slice(0, m).concat([[k, j]]); } return sw; };
  // najprv cesta až k najvzdialenejšej z najbližších staníc, aby vlak pred nimi nezišiel na koľaj, ktorá ďalej nevedie
  for (let j = B.length - 1; j > 0; j--) { if (!je(B[j]) || !cela(B[j])) continue; const t = cestaKolaj(net, l, B[j]); if (t && B.slice(0, j).every((q) => !je(q) || net.stations[q].on.some((o) => t.E.includes(o.e)))) { daj(t.sw); return true; } }
  // cez prvú stanicu sa len prechádza a z jej koľají sa ďalej nedá (Vrútky nákladná z Turian do Priekopy): vlak ju obíde po vedľajších koľajach
  if (cez && cez.has(B[0]) && B.length > 1 && je(B[0]) && cela(B[0]) && je(B[1]) && cela(B[1])) { const a = cestaKolaj(net, l, B[0]), t = a && !cestaKolaj(net, a.l, B[1]) && cestaKolaj(net, l, B[1]); if (t) { daj(t.sw); return true; } }
  for (const q of B.slice(0, 3)) { const c = cela(q); if (!c && q !== B[0]) return true; const t = cestaKolaj(net, l, q) || vedieKu(net, l, q); if (!t) return q !== B[0] || !je(q); daj(c ? t.sw : kus(t.sw)); if (!c) return true; l = t.l; } return true;
}
/** bez trasy: keď cesta vpredu končí slepou koľajou, zvolí na výhybke smer, ktorý vedie ďalej; rucne = výhybky nastavené na mape */
export function mimoSlepej(net, l, rucne, max = 9000) {
  const dlz = (P) => { const z = P[P.length - 1]; return P.open ? 1e9 : z.d0 + z.len; }; let P = net.ahead(l, 1, max), D = dlz(P); if (D >= max) return;
  for (const p of P.filter((q) => q.opts && q.opts.length > 1 && !rucne.has(q.key)).reverse()) { const old = Math.min(net.state.get(p.key) || 0, p.opts.length - 1); let b = old; for (let i = 0; i < p.opts.length; i++) { net.state.set(p.key, i); const d = dlz(net.ahead(l, 1, max)); if (d > D + 300) { D = d; b = i; } } net.state.set(p.key, b); if (b !== old && D >= max) return; }
}
export const hm = (t) => { const d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
