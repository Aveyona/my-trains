// Údaje do návrhov stránky Grafikony: skutočné vlaky, časy, koľaje a meškania tak, ako ich počíta hra.
// node tools/navrhy-grafikony/udaje.mjs <koreň hry> "2026-12-30T08:10:00+01:00" > udaje.json
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
const R = path.resolve(process.argv[2]), now = Date.parse(process.argv[3]), { build } = createRequire(path.resolve(import.meta.dirname, '../../package.json'))('esbuild'), js = (f) => JSON.parse(readFileSync(path.join(R, f), 'utf8'));
const o = await build({ entryPoints: [path.join(R, 'src/grafikon.js')], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' }), { Grafikon, TYP } = await import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64'));
Date.now = () => now; const G = new Grafikon(js('assets/grafikon.json')), X = js('assets/trate.json'), st = js('assets/siet/index.json').st; G.trate = X; G.dnes(now);
// náhodné meškania podľa toho istého pravidla ako includes/mimoriadnosti.php (5 % vlakov); los je náš, nie dnešný z webu
let sem = +process.argv[4] || 20261230; const los = (a, b) => { sem = (sem * 1103515245 + 12345) % 2147483648; return a + Math.floor(sem / 2147483648 * (b - a + 1)); }, ZAS = [];
for (const T of G.V) if (T.id >= G.V.at(-1).id - G.V.at(-1).id % 10000 && los(0, 9999) < 500) { const k = los(0, Math.max(0, T.Z.length - 2)), l = los(1, 100), q = l <= 60 ? los(120, 300) : l <= 90 ? los(300, 900) : los(900, 2100); ZAS.push([T.id, { [k]: q, d: q < 300 ? los(0, 3) : los(2, 7) }, 1]); }
G.zasahy(ZAS); G.zmena = true; G.riad(now);
// číslo koľaje pozná hra z označenia odchodových návestidiel (S1, L3, Lc2 …), rovnako ako pult výpravcu
const REF = new Map(); for (const f of readdirSync(path.join(R, 'assets/siet'))) { if (f === 'index.json') continue; for (const q of js('assets/siet/' + f).sg || []) { const m = /^[SL]c?(\d+[a-z]?)$/.exec(q[5] || ''); if (m && !REF.has(q[0])) REF.set(q[0], m[1]); } }
const kolaj = (T, i) => { const L = X.t[T.id % 10000] || [], a = X.u[L[i - 1]], b = X.u[L[i]]; const h = a ? a[a.length - 2] : b ? b[2] : -1; return h < 0 ? '' : REF.get(h >> 1) || ''; };
const d0 = G.zac, m = (t) => Math.round((t - d0) / 6000) / 10, dl = (a, b) => { const g = G.d.g[a + '-' + b] || G.d.g[b + '-' + a]; if (!g) return 0; let x = g[0], y = g[1], s = 0; for (let i = 2; i < g.length; i += 2) { s += Math.hypot(g[i] * 7.32, g[i + 1] * 11.12); x += g[i]; y += g[i + 1]; } return s; };
const V = G.V.map((T) => { const C = G.casy(T); return { c: T.cislo, dv: G.dovod(T, 99), n: T.nazov, z: T.z, k: T.ciel, t: T.typ, d: { osobak: 'o', naklad: 'n', servis: 'n' }[(TYP[T.typ] || TYP.Os)[0]] || 'r', Z: T.Z.map((z, i) => [z.st, m(z.pr), m(z.od), C[i].pr > 8e15 ? null : m(C[i].pr), C[i].od > 8e15 || !C[i].od ? null : m(C[i].od), kolaj(T, i)]) }; });
const E = {}; for (const T of G.V) for (let i = 1; i < T.Z.length; i++) { const a = T.Z[i - 1].st, b = T.Z[i].st, k = Math.min(a, b) + '-' + Math.max(a, b); if (!E[k]) E[k] = Math.round(dl(a, b)); }
console.log(JSON.stringify({ now: m(now), S: st.map((s) => [s[0], s[1] / 1e7, s[2] / 1e7, s[3]]), V, E }));
