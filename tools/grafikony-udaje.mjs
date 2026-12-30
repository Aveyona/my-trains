// Údaje pre stránku Grafikony (assets/grafikony.json): názvy staníc a číslo koľaje na hranách, kde vlaky z poriadku zastavujú. Spúšťa ho npm run build.
// Číslo koľaje je z označenia odchodových návestidiel (S1, L3, Lc2 …), rovnako ako na pulte výpravcu. Kde ho sieť nemá, koľaj sa neukáže.
import fs from 'node:fs';
const js = (f) => JSON.parse(fs.readFileSync('assets/' + f, 'utf8')), X = js('trate.json'), H = new Set(), k = {};
for (const u of X.u) if (u) { H.add(u[2] >> 1); H.add(u[u.length - 2] >> 1); }
for (const f of fs.readdirSync('assets/siet').sort()) if (f !== 'index.json') for (const q of js('siet/' + f).sg || []) { const m = H.has(q[0]) && !k[q[0]] && /^[SL]c?(\d+[a-z]?)$/.exec(q[5] || ''); if (m) k[q[0]] = m[1]; }
fs.writeFileSync('assets/grafikony.json', JSON.stringify({ st: js('siet/index.json').st.slice(0, js('siet/index.json').kor?.[0]).map((s) => s[0]) /* bez vypnutej Korytničky */, k }) + '\n');
