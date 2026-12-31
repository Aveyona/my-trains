// Vlak, ktorý sa skladá z dvoch častí (misia Autá v krabiciach, data/misie-prekladisko.json): druhá časť stojí na susednej koľaji prekladiska a hráč ju pripojí tak ako každé odstavené vozne (src/spriahlo.js).
/** st = zastávka, na ktorej sa pripája (src/mondi.js), e, s, d = kde stojí čelo vozňov, prve = koľko vozňov má prvá časť */
export const DRUHA = { hkon3: { st: -53, e: 10287, s: 380, d: 1, prve: 5, voz: Array(4).fill('SGS') } };
const ID = 'mdruha';
/** cp.cast: 0 = vozne ešte nie sú na mieste, 1 = čakajú, 2 = pripojené; h = { cp, S, net, vlak, spr } */
export function krokDruhej(h) {
  const { cp, S, net, vlak, spr } = h, D = cp && !cp.hotovo && cp.misia && DRUHA[cp.misia.vl]; if (!D || !S.run || !vlak.voz.length || cp.cast === 2) return; const n = D.prve + D.voz.length;
  if (vlak.voz.length >= n) { cp.cast = 2; if (cp.misia.kroky) cp.misia.kroky.spojene = 1; return; } const i = cp.body.findIndex((b) => b.st === D.st); if (i < 0) return;
  if (!spr.M.has(ID)) { if (!net.edges[D.e] || Math.hypot(net.stations[D.st].x - h.center.x, net.stations[D.st].z - h.center.z) > 2500) return; if (spr.postav(ID, { voz: D.voz, P: [[D.e, D.d]], e: D.e, s: D.s, d: D.d, nl: '' })) cp.cast = 1; return; }
  if (cp.i === i && !spr.nech) { spr.plny = n; spr.nech = true; } /* od tejto chvíle sa zastávka ráta len s celým vlakom a riadok Teraz vedie k vozňom */
}
/** čo povie výpravca, keď vlak pri druhej časti stojí a ešte nie je spojený */
export const vetaDruhej = (cp) => (cp.cast === 1 && cp.body[cp.i] && cp.misia && DRUHA[cp.misia.vl] && cp.body[cp.i].st === DRUHA[cp.misia.vl].st ? 'pripojte druhú časť vlaku. Zastávka sa počíta, až keď je vlak celý.' : '');
