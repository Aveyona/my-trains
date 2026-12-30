// Vlaky kúpeľov Korytnica v ponuke misií: len majiteľ, len správny koniec trate a druh jazdy, len s rušňom Korytničky. node tools/skusky/kupele-vlaky.mjs
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';
/* moduly hry si pri načítaní pripravia plátna, tu na ne netreba prehliadač */ const nic = new Proxy(function () {}, { get: (_, k) => (k === Symbol.toPrimitive ? () => 0 : k === Symbol.iterator ? function* () {} : nic), apply: () => nic, construct: () => nic, set: () => true }); globalThis.document = nic;
globalThis.window = { MYTN_CONFIG: { korytnica: { zap: 1, ma: 0 } } }; const sub = join(tmpdir(), `mytn-kupele-${process.pid}.mjs`); await build({ entryPoints: [fileURLToPath(new URL('../../src/kupele.js', import.meta.url))], bundle: true, outfile: sub, logLevel: 'error', format: 'esm', loader: { '.json': 'json' } }); const { kupeleVlaky, nastavKupele } = await import(sub); rmSync(sub);
const S = ['Korytnica kúpele', 'Ružomberok, Korytnička', 'Podsuchá'], meno = (i) => S[i]; let zle = 0; const over = (n, ma, je) => { const ok = JSON.stringify(ma) === JSON.stringify(je); zle += !ok; console.log(ok ? 'ok  ' : 'ZLE ', n, JSON.stringify(je)); };
const p = (typ, z, mam) => kupeleVlaky({ typ, z: S[z], C: S.map((_, ciel) => ({ ciel, d: 23000, p: [] })).filter((c) => c.ciel !== z), meno, mam }).map((q) => [q.druh, q.co || '', q.voz.length, q.voz[0], q.rus, S[q.ciel]]);
over('bez kúpeľov nič', [], p('nakladny', 0, ['u37'])); nastavKupele({ ma: 1 });
over('voda z kúpeľov', [['naklad', 'minerálna voda', 4, 'KOZ', 'u37', S[1]]], p('nakladny', 0, ['742', 'u37'])); over('hostia do kúpeľov', [['osobak', '', 3, 'KBA', 't47', S[0]]], p('osobny', 1, ['u37', 't47'])); over('parný vlak má dobové vozne', 'KOB', p('osobny', 1, ['u37'])[0][3]);
over('iná stanica, iný druh, iný rušeň nič', [[], [], []], [p('nakladny', 2, ['u37']), p('osobny', 0, ['u37']), p('nakladny', 0, ['742'])]); process.exit(zle ? 1 : 0);
