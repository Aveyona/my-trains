// Misie pre dvoch sa servera pýtajú každé 1,4 až 2 sekundy a popri tom ide pravidelná synchronizácia hry. Keď je jej čas blízko, pošlú sa obe naraz v jednej požiadavke.
// Server: koniec mytn_sync() v includes/online.php, odpoveď misie je v poli ako.
export const SPOLU = new Set(['bmstav', 'pdstav', 'kvstav']);

/** môže otázka misie b ísť spolu so synchronizáciou? o = Online, t = teraz (ms) */
export const mozeSpolu = (o, b, t) => SPOLU.has(b.akcia) && !!o.treba && !o.bezSpolu && !o.bezi && !o.chyba && t - o.tS > (o.rychlo ? 1100 : 2000);

/** pošle ju; undefined = server ju nespracoval a treba ju poslať samostatne */
export async function posliSpolu(o, b) {
  const ak = { b }; await o.sync(ak); if (!ak.poslane) return undefined; if (ak.chyba) { if (ak.chyba.nespracovane) return undefined; throw ak.chyba; }
  if (!ak.r) { o.bezSpolu = 1; return undefined; } /* staršia verzia servera */ if (ak.r.zle) throw Object.assign(new Error(ak.r.zle), { status: ak.r.status }); return ak.r.j;
}
