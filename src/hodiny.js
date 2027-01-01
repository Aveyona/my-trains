// Spoločné hodiny hry: čas servera namiesto hodín počítača, aby všetci hráči videli vlaky podľa cestovného poriadku na tom istom mieste.
// Hodiny počítača bývajú posunuté o sekundy až minúty; vlak sa pri 100 km/h posunie o 28 m za každú sekundu rozdielu.
// zmeraj(url) sa pýta servera na hlavičku Date (celé sekundy) a z viacerých odpovedí zúži rozdiel pod pol sekundy. Malý rozdiel (do PRAH) sa neopravuje, aby sa nič nemenilo tam, kde hodiny sedia. Po prvom meraní sa oprava mení, len keď sa nová líši o viac než sekundu.
const PRAH = 1500, ZNOVA = 600000;
let posun = 0, kedy = -1e12, beh = null, mer = null;
/** čas servera v ms; kde hodiny počítača sedia, je to Date.now() */
export const teraz = () => Date.now() + posun;
/** o koľko ms sa hodiny počítača opravujú */
export const posunHodin = () => posun;
/** zmeria rozdiel oproti serveru, najviac raz za 10 minút; url = malý súbor na tom istom serveri */
export function zmeraj(url, hned) {
  if (beh || (!hned && performance.now() - kedy < ZNOVA) || typeof fetch !== 'function') return beh || Promise.resolve(posun); kedy = performance.now();
  beh = (async () => {
    let od = -Infinity, po = Infinity;
    for (let i = 0; i < 5; i++) {
      const a = Date.now(), r = await fetch(url + (url.includes('?') ? '&' : '?') + 'hod=' + a, { method: 'HEAD', cache: 'no-store' }), b = Date.now(), d = Date.parse(r.headers.get('date') || '');
      if (Number.isFinite(d) && !r.headers.get('age') && b - a < 4000) { od = Math.max(od, d - b); po = Math.min(po, d + 1000 - a); } // server odpovedal medzi a a b, jeho čas bol d až d + 1 s
      await new Promise((f) => setTimeout(f, 230));
    }
    if (od <= po && po - od < 3000) { const s = Math.round((od + po) / 2), n = Math.abs(s) > PRAH ? s : 0; if (mer === null || Math.abs(s - mer) > 1000) { mer = s; posun = n; } /* pri opakovanom meraní sa mení len pri rozdiele nad sekundu, inak by vlaky v jazde poskočili */ }
    return posun;
  })().catch(() => posun).finally(() => { beh = null; });
  return beh;
}
