// Záťaž živých polôh na serveri premávky bez siete: N hráčov posiela polohu 4-krát za sekundu, meria sa čas rozdávania a koľko bajtov dostane jeden hráč.
// node tools/skusky/zataz-zive.mjs [počet hráčov, predvolene 1000] [koľko percent je na jednom mieste, predvolene 0]. Beží len miestne, na skutočný server nesiaha.
import { Zive } from '../../server/premavka/zive.mjs';
const N = +process.argv[2] || 1000, SPOLU = (+process.argv[3] || 0) / 100, SEK = 10;
let rnd = 7; const r = () => (rnd = (rnd * 16807) % 2147483647) / 2147483647;
const S = { H: new Map(), W: new Set(), hlas: { uprac() {}, sprava: () => false }, K: { H: new Map() } };
const W = []; for (let i = 0; i < N; i++) { const spolu = i < N * SPOLU; const w = { readyState: 1, bufferedAmount: 0, B: 0, n: 0, send(t) { this.B += Buffer.byteLength(t); this.n++; }, h: { id: i + 1, plati: Date.now() + 3e6 }, dal: new Map(), x0: spolu ? 19.3 + r() * 0.1 : 17 + r() * 5.2, y0: spolu ? 49.08 + r() * 0.06 : 47.9 + r() * 1.5, s: r() * 900, v: r() < 0.3 ? 0 : 5 + r() * 35 }; S.W.add(w); W.push(w); }
const P = []; for (let k = 0; k < 30; k++) P.push([Math.floor(r() * 90000), 1]);
const sprava = Zive.prototype.sprava, rozdaj = Zive.prototype.rozdaj; let tS = 0, tR = 0, maxR = 0, prijate = 0;
for (let krok = 0; krok < SEK * 4; krok++) {
  let t = process.hrtime.bigint();
  for (const w of W) { w.s += w.v * 0.25; const d = { e: 1234, d: 1, f: 1, te: 1230, s: +w.s.toFixed(2), ts: 12.5, v: w.v, x: +(w.x0 + w.s / 73200 * 0.01).toFixed(5), y: w.y0, a: 1.23, st: 12, stoji: -1, gi: 0, vs: 0, por: 0, rob: 0, hk: 0, zv: 0, lim: 100, mes: 0 }; if (w.v === 0 && krok % 8) continue; /* stojaci posiela raz za 2 s */ const m = JSON.stringify({ k: 'ja', cele: krok ? 0 : 1, d: krok ? d : { ...d, P, c: P.slice(0, 8), cs: 1, voz: ['BMZ', 'BMZ', 'BMZ', 'WRMZ'] } }); prijate += m.length; sprava.call(S, w, JSON.parse(m)); }
  tS += Number(process.hrtime.bigint() - t) / 1e6; if (!krok) for (const w of W) { w.B = 0; w.n = 0; }
  t = process.hrtime.bigint(); rozdaj.call(S); const d = Number(process.hrtime.bigint() - t) / 1e6; if (krok) { tR += d; maxR = Math.max(maxR, d); }
  await new Promise((q) => setTimeout(q, 250)); /* skutočný takt, vzdialení dostávajú raz za sekundu */
}
const B = W.map((w) => w.B / SEK).sort((a, b) => a - b), sum = B.reduce((a, b) => a + b, 0);
console.log(`hráčov ${N}, na jednom mieste ${Math.round(SPOLU * 100)} %: príjem správ ${(tS / SEK / 10).toFixed(1)} % jadra, rozdávanie ${(tR / SEK / 10).toFixed(1)} % jadra (najdlhší takt ${maxR.toFixed(0)} ms z 250), hráč posiela ${(prijate / N / SEK / 1000).toFixed(2)} kB/s, dostáva stredne ${(B[N >> 1] / 1000).toFixed(1)} kB/s a najviac ${(B[N - 1] / 1000).toFixed(1)} kB/s, server odosiela spolu ${(sum / 1e6).toFixed(2)} MB/s = ${(sum * 86400 / 1e9).toFixed(0)} GB za deň`);
