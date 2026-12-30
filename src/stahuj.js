// Sťahovanie súborov hry. Hosting pri veľa žiadostiach naraz odpovie 429 alebo 502, preto sa súbory mapy a hry žiadajú postupne
// a odmietnutý sa po chvíli skúsi znova. Obalí fetch, takže platí pre všetky moduly; volaní servera (misie, online, chat) sa netýka, len čítania okolia staníc.
const NARAZ = 8, ZASOBA = 24, ZA_S = 25; // súčasných žiadostí; koľko môže odísť hneď a koľko potom za sekundu
const CAKAJ = [800, 2000, 5000], ZNOVA = new Set([429, 502, 503, 504]); // odstupy opakovania v ms
const pauza = (ms) => new Promise((r) => setTimeout(r, ms));

/** f = pôvodný fetch, nas(url) = súbor hry z nášho hostingu */
export function postupne(f, nas, cas = () => performance.now()) {
  const rad = []; let bezi = 0, zas = ZASOBA, t0 = cas(), stoj = 0, budik = 0;
  const pusti = () => {
    const t = cas(); zas = Math.min(ZASOBA, zas + (t - t0) / 1000 * ZA_S); t0 = t;
    while (rad.length && bezi < NARAZ && zas >= 1 && t >= stoj) { zas--; bezi++; rad.shift()(); }
    if (rad.length && bezi < NARAZ && !budik) budik = setTimeout(() => { budik = 0; pusti(); }, Math.max(20, stoj - t, (1 - zas) / ZA_S * 1000));
  };
  const jeden = async (u, o) => { await new Promise((r) => { rad.push(r); pusti(); }); try { return await f(u, o); } finally { bezi--; pusti(); } };
  return async (u, o) => {
    if (typeof u !== 'string' || (o && o.method && o.method !== 'GET') || !nas(u)) return f(u, o);
    for (let i = 0; ; i++) {
      let r = null, e = null; try { r = await jeden(u, o); } catch (q) { e = q; }
      const zrus = o && o.signal && o.signal.aborted; if ((r && !ZNOVA.has(r.status)) || zrus || i >= CAKAJ.length) { if (e) throw e; return r; }
      const ra = r ? +r.headers.get('Retry-After') || 0 : 0, d = Math.max(CAKAJ[i], Math.min(10, ra) * 1000) * (0.85 + Math.random() * 0.3);
      if (r && r.status === 429) { stoj = Math.max(stoj, cas() + Math.min(d, 1500)); zas = Math.min(zas, 4); } // server je zahltený: chvíľu počkajú všetky
      await pauza(d);
    }
  };
}
if (typeof window !== 'undefined' && window.fetch && !window.fetch.postupne) {
  const c = window.MYTN_CONFIG || {}, z = [String(c.track || '').replace(/siet\/$/, ''), c.mapy ? c.mapy + '/d/' : ''].filter((q) => q.length > 1);
  if (z.length) { window.fetch = postupne(window.fetch.bind(window), (u) => z.some((q) => u.startsWith(q)) || u.includes('/my-trains/v1/stanica/')); window.fetch.postupne = true; }
}
