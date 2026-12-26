// Misie upravené v administrácii (includes/misie-editor.php): zmeny predvolených bočných misií, nové misie a sadzby za km.
import { DRUHY, NAKLADY, SERVIS, odhad, rusenPre, ciel } from './misie.js';
import { UDALOSTI } from './udalosti.js';
import { BOCNE } from './bocne.js';
import { jeVozen } from './kategorie.js';
import { SUPRAVY_MUV } from './modely/vagony/servisne.js';

export const TYP_DRUHU = { osobak: 'osobny', rychlik: 'osobny', ic: 'osobny', nocny: 'osobny', naklad: 'nakladny', rusen: 'nakladny', servis: 'servis' };
let HLAVNE = [];

/** použije nastavenie z administrácie, volá sa raz pri štarte hry */
export function nastavMisie(cfg) {
  if (!cfg) return; HLAVNE = Array.isArray(cfg.hlavne) ? cfg.hlavne : [];
  for (const [d, r] of Object.entries(cfg.druhy || {})) if (DRUHY[d]) Object.assign(DRUHY[d], { eur: r.eur, xp: r.xp, vyp: !r.zap });
  for (const [k, b] of Object.entries(cfg.bocne || {})) {
    if (!b.zap) { delete UDALOSTI[k]; delete BOCNE[k]; continue; }
    const z = UDALOSTI[k], q = { ...(z || { bocna: 1, vl: 1 }), ...b }; if (b.do === null) delete q.do; if (!b.volba) delete q.volba; if (!b.dalej) delete q.dalej; if (!b.konceB || !b.konceB.length) delete q.konceB; UDALOSTI[k] = q; if (BOCNE[k]) Object.assign(BOCNE[k], { n: b.n, eur: b.eur, xp: b.xp, body: b.body });
  }
}
/** misia sa práve splnila: jednorazová a denná zmizne z ponuky */
export const splnena = (id) => { HLAVNE = HLAVNE.filter((m) => m.id !== id || m.opak === 'vzdy'); };

/** hlavné misie z editora pre typ jazdy; o = { typ, st = stanica, stanice, C = ciele(), g, mam = rušne, el(c), uroven, supravy } → { tu: [misie], inde: [{ m, st }] } */
export function hlavneMisie(o, rnd = Math.random) {
  const tu = [], inde = [], idx = (n) => (n ? o.stanice.findIndex((s) => s.name === n) : -1); for (const m of HLAVNE) {
    if (TYP_DRUHU[m.druh] !== o.typ) continue; const z = idx(m.zac), c = idx(m.ciel); if ((m.zac && z < 0) || (m.ciel && c < 0)) continue; if (m.uroven > o.uroven) { inde.push({ m, st: -1 }); continue; } if (z >= 0 && z !== o.st) { inde.push({ m, st: z }); continue; } if (c === o.st) continue;
    let k = null; if (c >= 0) k = ciel(o.g, o.st, c); else { const v = o.C.filter((q) => q.d >= m.kmod * 1000 && q.d <= m.kmdo * 1000); k = v.length ? v[rnd() * v.length | 0] : null; } if (!k) continue;
    const rus = m.rus && o.mam.includes(m.rus) ? m.rus : rusenPre(m.druh, o.mam, o.el(k), rnd, k.d), sup = m.supr && o.supravy.find((q) => q.id === m.supr), nak = m.druh === 'naklad' && NAKLADY.find((q) => q[0] === m.co), srv = m.druh === 'servis' && SERVIS.find((q) => q[0] === m.co), voz = sup ? sup.voz : jeVozen(rus) ? [] : nak ? nak[1] : srv ? SUPRAVY_MUV[srv[1]].voz : DRUHY[m.druh].voz, od = odhad(m.druh, k.d);
    tu.push({ druh: m.druh, ...k, voz, rus, co: m.co || (m.druh === 'naklad' ? 'uhlie' : ''), od: { eur: m.eur || od.eur, xp: m.xp || od.xp }, vl: m });
  }
  return { tu, inde };
}
