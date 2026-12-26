// Zoznam dlaždíc (priblíženie 11), v ktorých sú budovy podľa skutočnosti z tools/okraj.py → src/okraj-zoznam.json. Map editor podľa neho farbí trate svetlomodrou. Spúšťa ho npm run build.
import fs from 'node:fs';
const D = 'assets/okraj/', L = fs.readdirSync(D).filter((f) => f.endsWith('.json') && (JSON.parse(fs.readFileSync(D + f)).b || []).length > 0).map((f) => f.slice(0, -5)).sort();
fs.writeFileSync('src/okraj-zoznam.json', JSON.stringify(L) + '\n');
