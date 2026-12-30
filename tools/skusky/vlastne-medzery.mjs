// Ako často sa vlak mimo grafikonu zmestí medzi vlaky z poriadku a koľko cestou čaká. node tools/skusky/vlastne-medzery.mjs
import fs from 'node:fs';
import { Grafikon } from '../../src/grafikon.js';
import { VlakyNaTrati } from '../../server/premavka/vlaky.mjs';
import { VlastneVlaky } from '../../server/premavka/vlastne.mjs';
const A = (n) => JSON.parse(fs.readFileSync(new URL('../../assets/' + n, import.meta.url))), D = A('grafikon.json'), X = A('trate.json'), IX = A('siet/index.json'), ST = IX.stations || IX.st, meno = (i) => (ST[i] ? ST[i].name || ST[i][0] : ''), S = (n) => ST.findIndex((s) => (s.name || s[0]) === n);
let now = 0; Date.now = () => now; const t0 = Date.parse('2026-12-30T07:00:00+01:00'), TR = [['Žilina osobná stanica', 'Poprad-Tatry'], ['Poprad-Tatry', 'Žilina osobná stanica'], ['Zvolen osobná stanica', 'Banská Bystrica'], ['Žilina osobná stanica', 'Košice'], ['Trnava', 'Žilina osobná stanica'], ['Prešov', 'Košice']];
for (const [z, c] of TR) for (const druh of ['o', 'r', 's']) {
  const W0 = []; let nie = 0, dlzka = 0, bodov = 0; for (let k = 0; k < 12; k++) { now = t0 + k * 3e6; const G = new Grafikon(D); G.trate = X; G.krok(now); const W = new VlastneVlaky({ G, X, D, meno, VT: new VlakyNaTrati(G, X), posli() {} }); const m0 = W.miesto.bind(W); let pl = 0; W.miesto = (q, n) => { pl = q.Z[q.Z.length - 1][1]; dlzka = (pl - q.Z[0][2]) / 60000; bodov = q.Z.length; return m0(q, n); }; const q = W.vyprav(1, [{ st: S(z), a: '' }, { st: S(c), a: '' }], { druh, dovod: 'pos' }); if (typeof q === 'string') { nie++; W0.push((/(\d+) min/.exec(q) || [0, q])[1]); } else W0.push(Math.round((q.Z[q.Z.length - 1][1] - pl) / 60000)); }
  console.log(z.slice(0, 10), '-', c.slice(0, 10), druh, 'plán', Math.round(dlzka), 'min, staníc', bodov, '| čakanie', W0.join(' '), '| odmietnuté', nie);
}
