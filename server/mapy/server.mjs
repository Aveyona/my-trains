// Mapové údaje My Trains podľa krajín: dlaždice mapy (OSM), výšky terénu a vyhľadávanie. Údaje pripravuje tools/mapy, tu sa len čítajú.
// DATA/<krajina>/<verzia>/{mapa.pmtiles, vysky-*.pmtiles, hladaj.db, info.json, krajina.geojson, siroke.geojson}; platné verzie sú v DATA/riadenie/platne.json.
// Dlaždice sú verejné, vyhľadávanie a riadenie len s podpisom webu (rovnaký ako pri serveri premávky, includes/server.php).
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { PMTiles } from 'pmtiles';

const VER = '1.1.0', DATA = process.env.DATA || '/data', KLUC = process.env.PREMAVKA_KLUC || '', PORT = +(process.env.PORT || 8098), RI = path.join(DATA, 'riadenie');
const citaj = (f, v = null) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch { return v; } }, zapis = (n, d) => { const f = path.join(RI, n); fs.writeFileSync(f + '.n', JSON.stringify(d)); fs.renameSync(f + '.n', f); };
const log = (...a) => console.log(new Date().toISOString(), ...a);

/** súbor na disku ako zdroj pre PMTiles */
class Subor { constructor(f) { this.f = f; this.fd = fs.openSync(f, 'r'); } getKey() { return this.f; } async getBytes(o, l) { const b = Buffer.allocUnsafe(l), n = await new Promise((r, x) => fs.read(this.fd, b, 0, l, o, (e, k) => (e ? x(e) : r(k)))); return { data: b.buffer.slice(b.byteOffset, b.byteOffset + n) }; } zavri() { fs.closeSync(this.fd); } }
const vnutri = (g, x, y) => { let v = false; for (const p of g.type === 'Polygon' ? [g.coordinates] : g.coordinates) { const P = p[0]; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) v = !v; } return v; };

/** jedna pripravená verzia krajiny */
class Krajina {
  constructor(k, v) {
    const D = path.join(DATA, k, v); this.k = k; this.v = v; this.info = citaj(path.join(D, 'info.json'), {}); this.S = []; const ot = (n) => { const s = new Subor(path.join(D, n)); this.S.push(s); return new PMTiles(s); };
    this.hr = citaj(path.join(D, 'krajina.geojson')); this.mapa = ot('mapa.pmtiles'); this.daleko = ot('vysky-daleko.pmtiles'); this.blizko = new Map(); for (const n of fs.readdirSync(D)) { const m = /^vysky-(\d+)-(\d+)\.pmtiles$/.exec(n); if (m) this.blizko.set(m[1] + '/' + m[2], ot(n)); }
    const f = path.join(D, 'hladaj.db'); if (fs.existsSync(f)) { this.db = new DatabaseSync(f, { readOnly: true }); this.db.exec('PRAGMA cache_size=-16000; PRAGMA mmap_size=0'); this.druhy = new Map(this.db.prepare('SELECT id,k,v,n,km FROM druhy').all().map((q) => [q.id, q])); }
  }
  async dlazdica(co, z, x, y) { if (co === 'mapa') return this.mapa.getZxy(z, x, y); if (z <= 12) return this.daleko.getZxy(z, x, y); const s = 2 ** (z - 6), p = this.blizko.get(Math.floor(x / s) + '/' + Math.floor(y / s)); return p && p.getZxy(z, x, y); }
  zavri() { for (const s of this.S) s.zavri(); if (this.db) this.db.close(); }
}
let KR = [], ZN = '';
/** načíta platné verzie; nová verzia sa použije, až keď sa celá otvorí */
function nacitaj() {
  const P = citaj(path.join(RI, 'platne.json'), {}), N = [], stare = KR; for (const [k, v] of Object.entries(P)) { const b = stare.find((q) => q.k === k && q.v === v); if (b) { N.push(b); continue; } try { N.push(new Krajina(k, v)); log('otvorené', k, v); } catch (e) { log('verzia sa nedá otvoriť', k, v, e.message); const s = stare.find((q) => q.k === k); if (s) N.push(s); } }
  KR = N; ZN = KR.map((q) => q.k + '-' + q.v).join('_') || 'nic'; setTimeout(() => { for (const q of stare) if (!KR.includes(q)) q.zavri(); }, 30000);
}
/** krajiny v poradí, v akom majú dlaždicu dať: najprv tá, v ktorej leží jej stred */
const poradie = (z, x, y) => { if (KR.length < 2) return KR; const n = 2 ** z, lo = (x + 0.5) / n * 360 - 180, la = Math.atan(Math.sinh(Math.PI * (1 - 2 * (y + 0.5) / n))) * 180 / Math.PI; return [...KR].sort((a, b) => vnutri(b.hr, lo, la) - vnutri(a.hr, lo, la)); };

const fold = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), VAHA = { place: 9, railway: 8, boundary: 5, public_transport: 5, natural: 4, tourism: 3, historic: 3, amenity: 3, waterway: 3, highway: 2 };
const riadok = (K, q, cele) => { const d = K.druhy.get(q.d); return { id: q.id, osm: q.t + q.osm, k: d.k, v: d.v, nazov: q.nazov, lat: q.y, lon: q.x, m: q.m, zn: JSON.parse(zlib.inflateSync(q.zn)), ...(cele ? { tvar: tvar(K, q.id) } : {}) }; };
const tvar = (K, id) => { const r = K.db.prepare('SELECT b FROM tvar WHERE id=?').get(id); if (!r) return null; const b = Buffer.from(r.b), o = []; for (let i = 0; i + 7 < b.length; i += 8) o.push([b.readInt32LE(i) / 1e7, b.readInt32LE(i + 4) / 1e7]); return o; };
/** p = { k: krajina, q: text, druh: 'railway=station' alebo 'railway', osm: 'w123', lat, lon, r: metre, vyrez: [západ, juh, východ, sever], limit } */
function hladaj(p) {
  const K = KR.find((q) => q.k === p.k) || KR[0]; if (!K || !K.db) return { chyba: 'Krajina nemá pripravené vyhľadávanie.' }; const lim = Math.max(1, Math.min(200, +p.limit || 50)), db = K.db;
  const os = /^([nwr])(\d+)$/.exec(p.osm || ''); if (os) return { L: db.prepare('SELECT * FROM o WHERE osm=? AND t=?').all(+os[2], os[1]).map((q) => riadok(K, q, 1)) };
  const W = [], A = []; let F = 'o', zor = ''; if (p.druh) { const [k, v] = String(p.druh).split('='), ids = [...K.druhy.values()].filter((d) => d.k === k && (v === undefined || d.v === v)).map((d) => d.id); if (!ids.length) return { L: [] }; W.push(`o.d IN (${ids.slice(0, 900).join()})`); }
  let vy = p.vyrez; const la = +p.lat, lo = +p.lon, r = Math.min(50000, +p.r || 0); if (r && Number.isFinite(la) && Number.isFinite(lo)) { const dy = r / 110574, dx = r / (111320 * Math.cos(la * Math.PI / 180)); vy = [lo - dx, la - dy, lo + dx, la + dy]; }
  if (Array.isArray(vy) && vy.length === 4) { F += ' JOIN pole p ON p.id=o.id'; W.push('p.x1>=? AND p.x0<=? AND p.y1>=? AND p.y0<=?'); A.push(vy[0] * 1e7, vy[2] * 1e7, vy[1] * 1e7, vy[3] * 1e7); }
  const S = fold(p.q || '').split(/[^\p{L}\p{N}]+/u).filter(Boolean).slice(0, 8); if (S.length) { F = 'hl JOIN ' + F.replace(/^o/, 'o ON o.id=hl.rowid'); W.unshift('hl MATCH ?'); A.unshift(S.map((s, i) => `"${s}"` + (i === S.length - 1 ? '*' : '')).join(' ')); zor = ' ORDER BY rank'; } else if (!W.length) return { L: [] };
  let L = db.prepare(`SELECT o.* FROM ${F} WHERE ${W.join(' AND ')}${zor} LIMIT ${S.length || r ? 400 : lim}`).all(...A); const q0 = S.join(' '), vz = (q) => Math.hypot((q.x - lo) * 73.2, (q.y - la) * 110.6);
  if (S.length) { const b = (q) => { const f = fold(q.nazov); return (f === q0 ? 20 : f.startsWith(q0) ? 8 : 0) + (VAHA[K.druhy.get(q.d).k] || 0); }; L = L.map((q) => [b(q), q]).sort((a, c) => c[0] - a[0]).map((q) => q[1]); } else if (r) L.sort((a, c) => vz(a) - vz(c));
  return { L: L.slice(0, lim).map((q) => ({ ...riadok(K, q), ...(r ? { d: Math.round(vz(q) * 1000) } : {}) })) };
}
/** čo sa medzi dvoma verziami krajiny zmenilo do r metrov od bodov B = [[lon*1e7, lat*1e7], …]; vráti [[poradie bodu, zmizlo, pribudlo, zmenené]] so značkami */
function zmeny(p) {
  const ok = (v) => /^\d{4}-\d\d-\d\d$/.test(v) && /^[a-z]{2}$/.test(p.k) && fs.existsSync(path.join(DATA, p.k, v, 'hladaj.db')); if (!ok(p.stare) || !ok(p.nove)) return { chyba: 'Predošlá verzia už na serveri nie je.' };
  const r = Math.max(2, Math.min(60, +p.r || 12)), db = [p.stare, p.nove].map((v) => new DatabaseSync(path.join(DATA, p.k, v, 'hladaj.db'), { readOnly: true })), L = [];
  try {
    const Q = db.map((d) => d.prepare("SELECT o.t||o.osm i,o.x,o.y,o.m,o.zn,o.nazov,u.k,u.v FROM pole p JOIN o ON o.id=p.id JOIN druhy u ON u.id=o.d WHERE p.x1>=? AND p.x0<=? AND p.y1>=? AND p.y0<=? AND p.x1-p.x0<80000 AND u.k<>'boundary' LIMIT 60")), po = (q) => `${q.k}=${q.v}${q.nazov ? ' ' + q.nazov : ''}`;
    (Array.isArray(p.B) ? p.B.slice(0, 20000) : []).forEach(([x, y], n) => { const dy = r * 90, dx = r * 90 / Math.cos(y / 1e7 * Math.PI / 180), [A, C] = Q.map((q) => new Map(q.all(x - dx, x + dx, y - dy, y + dy).map((w) => [w.i, w]))), pr = [...A.values()].filter((q) => !C.has(q.i)).map(po), no = [...C.values()].filter((q) => !A.has(q.i)).map(po), zm = [...A.values()].filter((q) => { const w = C.get(q.i); return w && (Math.abs(w.x - q.x) + Math.abs(w.y - q.y) > 5e-6 || Math.abs(w.m - q.m) > 0.5 || !Buffer.from(w.zn).equals(Buffer.from(q.zn))); }).map(po); if (pr.length || no.length || zm.length) L.push([n, pr, no, zm]); });
  } finally { for (const d of db) d.close(); } return { L };
}
/** všetko pre stránku v administrácii */
function prehlad() {
  const P = citaj(path.join(RI, 'platne.json'), {}), o = []; for (const k of fs.readdirSync(DATA)) { if (!/^[a-z]{2}$/.test(k)) continue; const V = fs.readdirSync(path.join(DATA, k)).filter((v) => /^\d{4}-\d\d-\d\d$/.test(v)).sort().reverse().map((v) => ({ v, info: citaj(path.join(DATA, k, v, 'info.json')), stav: citaj(path.join(DATA, k, v, 'stav.json')) })); const K = KR.find((q) => q.k === k); o.push({ k, platna: P[k] || '', V, druhy: K && K.druhy ? [...K.druhy.values()].sort((a, b) => b.n - a.n).slice(0, 400).map((d) => [d.k, d.v, d.n, d.km]) : [] }); }
  const s = fs.statfsSync(DATA); return { ver: VER, krajiny: o, zoznam: citaj(path.join(RI, 'krajiny.json'), {}), volne: s.bavail * s.bsize, disk: s.blocks * s.bsize, ziadost: citaj(path.join(RI, 'ziadost.json')) };
}
function riad(p) {
  const k = String(p.k || ''), v = String(p.v || ''); if (!/^[a-z]{2}$/.test(k)) return { chyba: 'Neznáma krajina.' };
  if (p.akcia === 'prepni') { if (!/^\d{4}-\d\d-\d\d$/.test(v) || !fs.existsSync(path.join(DATA, k, v, 'info.json'))) return { chyba: 'Táto verzia nie je pripravená.' }; zapis('platne.json', { ...citaj(path.join(RI, 'platne.json'), {}), [k]: v }); nacitaj(); return KR.some((q) => q.k === k && q.v === v) ? { ok: 1 } : { chyba: 'Verzia sa nedá otvoriť, ostáva pôvodná.' }; }
  if (p.akcia === 'aktualizuj') { if (!citaj(path.join(RI, 'krajiny.json'), {})[k]) return { chyba: 'Táto krajina ešte nemá nastavený zdroj.' }; if (citaj(path.join(RI, 'ziadost.json'))) return { chyba: 'Jedna príprava už beží.' }; zapis('ziadost.json', { k, t: Date.now() }); return { ok: 1 }; }
  return { chyba: 'Neznáma akcia.' };
}
const podpis = (q, b) => { const t = +(q.headers['x-premavka-cas'] || 0), p = String(q.headers['x-premavka-podpis'] || ''), o = crypto.createHmac('sha256', KLUC).update(t + '.').update(b).digest('hex'); return KLUC.length > 30 && Math.abs(Date.now() / 1000 - t) < 120 && p.length === o.length && crypto.timingSafeEqual(Buffer.from(p), Buffer.from(o)); };
const json = (r, k, d) => { r.writeHead(k, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); r.end(JSON.stringify(d)); };

http.createServer(async (q, r) => {
  try {
    const u = new URL(q.url, 'http://x'), c = u.pathname; r.setHeader('Access-Control-Allow-Origin', '*');
    const m = /^\/mapy\/d\/[a-z0-9_-]+\/(mapa|vysky)\/(\d{1,2})\/(\d{1,6})\/(\d{1,6})$/.exec(c); if (m && (q.method === 'GET' || q.method === 'HEAD')) {
      const z = +m[2], x = +m[3], y = +m[4]; if (z > 15 || x >= 2 ** z || y >= 2 ** z) return r.writeHead(404).end(); for (const K of poradie(z, x, y)) { const d = await K.dlazdica(m[1], z, x, y); if (!d) continue; let b = Buffer.from(d.data); const gz = m[1] === 'mapa' && /\bgzip\b/.test(q.headers['accept-encoding'] || ''); if (gz) b = await new Promise((ok, zle) => zlib.gzip(b, { level: 5 }, (e, v) => (e ? zle(e) : ok(v)))); r.writeHead(200, { ...(gz ? { 'Content-Encoding': 'gzip' } : {}), ...(m[1] === 'mapa' ? { Vary: 'Accept-Encoding' } : {}), 'Content-Type': m[1] === 'mapa' ? 'application/x-protobuf' : 'image/webp', 'Cache-Control': 'public, max-age=31536000, immutable', 'Content-Length': b.length }); return r.end(q.method === 'HEAD' ? undefined : b); }
      r.writeHead(404, { 'Cache-Control': 'public, max-age=86400' }); return r.end();
    }
    if (c === '/mapy/platne') { r.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' }); return r.end(JSON.stringify({ zn: ZN, krajiny: KR.map((k) => ({ k: k.k, v: k.v, nazov: k.info.nazov })) })); }
    if (c === '/mapy/zdravie') return json(r, KR.length ? 200 : 503, { ok: !!KR.length, ver: VER, zn: ZN });
    if (q.method === 'POST' && /^\/mapy\/(hladaj|prehlad|riad|zmeny)$/.test(c)) { const B = []; let n = 0; for await (const b of q) { n += b.length; if (n > (c.endsWith('zmeny') ? 600000 : 20000)) return json(r, 413, {}); B.push(b); } const b = Buffer.concat(B); if (!podpis(q, b)) return json(r, 403, { chyba: 'podpis' }); const p = b.length ? JSON.parse(b) : {}, t = performance.now(), o = c.endsWith('hladaj') ? hladaj(p) : c.endsWith('prehlad') ? prehlad() : c.endsWith('zmeny') ? zmeny(p) : riad(p); o.ms = +(performance.now() - t).toFixed(1); return json(r, 200, o); }
    json(r, 404, {});
  } catch (e) { log('chyba', e.message); if (!r.headersSent) json(r, 500, { chyba: 'Služba má problém.' }); else r.end(); }
}).listen(PORT, () => log('mapy', VER, 'port', PORT));
fs.mkdirSync(RI, { recursive: true }); nacitaj(); setInterval(() => { const P = citaj(path.join(RI, 'platne.json'), {}); if (Object.entries(P).some(([k, v]) => !KR.some((q) => q.k === k && q.v === v))) nacitaj(); }, 60000);
