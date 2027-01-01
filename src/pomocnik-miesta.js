// Kde pri vlaku robí pomocník svoju prácu v misiách pre dvoch (vozmajster, veterinár, strážca zlata, usporiadateľ, pomocník z Handlovej, dozorca). Miesta používa src/pomocnik-hrac.js, texty sú v súboroch *-ulohy.js.
// Bez grafiky, aby sa dali skúšať samostatne. Miesto je { car, u, dnu } : car 0 = rušeň, 1.. = vozeň, −1 = posledný; u = −1 predok až 1 koniec vozidla; dnu = vo vozni; typ 'celo' = pred čelom, 'tunel' = pri stene tunela.
import { CIELE } from './strelec-ulohy.js';

const M = (car, u = 0, dnu = 0) => ({ car, u, dnu }), I = (car, u = 0) => M(car, u, 1);
const K0 = M(0, -0.8), K1 = M(0, 0.8), V1 = M(1), V2 = M(2), V3 = M(3), L1 = M(1, -0.8), SPOJ = M(0, 1), POSL = M(-1, 0.9), CELO = { typ: 'celo' }, KON = (x) => ({ typ: 'koniec', x }), DV = (car) => ({ typ: 'dvere', car }), HUB = (car) => [M(car, 0.9), M(car, 0), M(car, 0.9)];
/** jedno miesto pre celú úlohu, zoznam miest podľa krokov, 'vlak' alebo 'vozne' = každý krok pri ďalšom kolese vlaku */
export const MIESTO = {
  xmik53: [K0, K0, K1, K1], xmik54: SPOJ, xmik55: SPOJ, xmik62: L1, xmik63: L1, xmik65: L1, xzvo53: [K0, K1, K1], xzvo55: K1, xcad41: K0, xcad43: K0, xcad44: K0, xcie51: 'vozne', xcie52: SPOJ, xcie54: POSL,
  xkrm11: 'vozne', xkrm12: 'vozne', xkrm13: V1, xkrm14: V2, xkrm21: 'vozne', xkrm22: V2, xkrm23: 'vozne', xkrm24: V2, xkrm31: SPOJ, xkrm32: 'vozne', xkrm33: 'vozne', xkrm34: SPOJ,
  xram11: V3, xram12: POSL, mostdiel1: [V3, POSL, POSL], mostdiel2: [V3, POSL, POSL], mostdiel3: [V3, POSL, POSL, POSL], xram21: V1, xram22: [V1, K0, K0], xram23: V2, xram31: 'vozne', xram32: V3, stoz1: [K0, V2, K0], stoz2: [K0, V2, K0], stoz3: [K0, V2, K0, V2],
  xmen11: 'vozne', xmen12: 'vozne', xmen13: V1, xmen14: V1, xmen21: 'vozne', xmen22: 'vozne', xmen23: V1, xmen24: V1, xmen31: I(1), xmen32: V2, xmen33: SPOJ, xmen41: 'vozne', xmen42: 'vozne',
  xkys11: 'vozne', xkys12: 'vozne', xkys13: V1, xkys14: V2, xkys22: 'vozne', xkys23: [V2, V1, V1], xkys24: 'vozne', xkys31: [K0, K1, K1], mosttest: K1, xkys33: K1, xkys34: K1,
  xhut11: 'vozne', xhut12: 'vozne', xhut13: [V1, V2, V2], xhut14: V2, xhut21: V2, xhut22: 'vozne', xhut23: V2, xhut31: 'vozne', xhut32: 'vozne', xhut33: V1, xhut41: 'vozne', xhut42: 'vozne', xhut43: V1, xhut44: V1, xhut51: 'vozne', xhut52: 'vozne', xhut53: POSL, xhut54: 'vozne',
  xspv11: 'vozne', xspv12: 'vozne', xspv13: V2, xspv21: 'vozne', xspv22: 'vozne', xspv23: 'vozne', xspv24: V2, xspv31: CELO, xspv32: CELO, xspv33: CELO,
  xmag11: 'vozne', xmag12: 'vozne', xmag13: 'vozne', xmag21: 'vozne', xmag22: V2, xmag23: 'vozne', xmag24: V2, xmag31: CELO, xmag32: CELO, xmag33: CELO, xmag34: CELO,
  xsiz11: 'vozne', xsiz12: V2, xsiz13: 'vozne', xsiz21: 'vozne', xsiz22: V2, xsiz23: V2, xsiz31: 'vozne', xsiz32: 'vozne', xsiz33: V1,
  xtrn11: 'vozne', xtrn12: V2, xtrn13: 'vozne', xtrn21: POSL, xtrn22: POSL, xtrn23: POSL, xtrn24: 'vozne', trzdvih: 'vozne', trpodv: K1, trspust: 'vozne', xtrn41: K1, xtrn42: K1,
  xmon11: 'vozne', xmon12: POSL, xmon13: V1, xmon21: V2, xmon22: 'vozne', xmon23: V2, xmon31: 'vozne', xmon32: 'vozne', xmon33: V1,
  xkro11: 'vozne', xkro12: V2, xkro13: 'vozne', xkro21: 'vozne', xkro22: POSL, xkro31: V1, xkro32: 'vozne',
  xtau12: 'vozne', xtau31: 'vozne', xtau32: 'vozne',
  xkon11: 'vozne', xkon12: V2, xkon21: V3, xkon22: 'vozne', xkon31: V3, xkon32: 'vozne', xkon33: V2,
  xvru11: 'vozne', xvru12: V2, xvru13: 'vozne', xvru21: I(1), xvru22: 'vozne', xvru31: 'vozne', xvru32: 'vozne', xvru33: V1, xvru41: 'vlak', xvru42: [K0, K0, K1, K1],
  xsvi11: 'vozne', xsvi12: 'vozne', xsvi13: V1, xsvi21: POSL, xsvi22: 'vozne', xsvi31: 'vozne', xsvi32: 'vozne', xsvi33: V2,
  xcuk11: POSL, xcuk12: POSL, xcuk13: [K0, POSL, POSL], xcuk21: 'vozne', xcuk22: V1, xcuk31: 'vozne', xcuk32: V2, xcuk33: V2,
  xlad11: 'vozne', xlad12: 'vozne', xlad13: V2, xlad21: 'vozne', xlad22: V1, xlad31: K0, xlad32: K0, xlad33: K0, xlad41: POSL, xlad42: POSL,
  xtep11: 'vozne', xtep12: 'vozne', xtep13: V2, xtep21: K1, xtep22: [K1, K0, V1, K0], xtep31: V2, xtep32: V2, xhri11: 'vozne', xhri12: 'vozne', xhri21: K1, xhri22: 'vozne', xhri23: [V2, V1, K1], xhri31: 'vozne', xhri32: V2, xhri33: V2,
  xpbs21: 'vozne', xpbs22: 'vozne', xpbs23: K1, xpbs31: 'vozne', xpbs32: 'vozne', xpbs33: 'vozne',
  xpez21: K0, xpez22: K0, xpez23: K0, xpez31: V1, xpez32: V1, xpez33: V1,
  xtur11: K0, xtur12: K1, xtur21: 'vozne', xtur22: 'vozne', xtur23: V1, xtur24: V1, xtur31: V1, xtur32: 'vozne', xtur33: [V1, V1, V2, V2], xtur41: V1, xtur42: V1, xtur43: V1,
  xsuc21: 'vozne', xsuc22: V2, xsuc23: 'vozne', supas1: CELO, supas2: CELO,
  xleo11: 'vozne', xleo21: V1, xleo22: V1, xleo31: 'vozne', xleo32: V1, xleo33: V1, xleo34: V2, xvaz11: 'vozne', xvaz12: 'vozne', xvaz13: 'vozne', xvaz21: [V2, V2, V3, V3], xvaz22: V2, xvaz23: 'vozne', xvaz31: V1, xvaz32: [K1, V1, V1, V2], xvaz33: 'vozne', xvaz41: V2, xvaz42: [V2, V3, V3, V3], xvaz43: V2,
  xvar11: 'spoj', xvar12: 'vozne', xvar13: 'spoj', xvar14: 'vozne', xvar15: 'spoj', xvar16: 'vozne', xvar17: V1, xvar21: 'cestujuci', xvar22: [I(1, 0.6), DV(1), DV(1)], xvar31: 'vozne', xvar32: 'vozne', xvar41: 'vozne', xvar42: [V1, V2, V2, V1], xvar43: V1, hub1: HUB(1), hub2: HUB(2), hub3: HUB(3), hub4: HUB(4), hub5: HUB(5), hub6: HUB(6),
  xrac11: [V1, POSL, POSL], xrac12: 'vozne', xrac21: V2, xrac22: 'vozne', xrac31: [V1, V2, V2, V1], racfarby: [V1, V2, V3, M(4), M(5), M(6)],
  xdyn41: V1, xdyn42: V1, dynkable: V1, nmtkon1: CELO, nmtkon2: CELO, nmtkon3: CELO,
  xpil11: 'vozne', xpil12: 'vozne', xpil13: 'vozne', xpil21: 'vozne', xpil22: V1, xpil23: V2,
  xkos11: 'vozne', xkos12: POSL, xkos21: 'vozne', xkos22: 'vozne', xkos23: V2, xkos31: [V1, POSL, POSL], xkos32: 'vozne',
  xkna11: 'vozne', xkna12: POSL, xkna13: 'vozne', xkna14: POSL,
  xpie11: V1, xpie12: V2, xpie21: 'vozne', xpie22: 'vozne', xpie23: V2, xpie31: V2, xpie32: V2, xpie33: V2, xpie34: V2, xpie35: V2, xpie36: V2, xpie41: V2, xpie42: 'vozne',
  xzil11: 'vozne', xzil12: V2, xzil21: 'vozne', xzil22: V1, xzil31: 'vozne', xzil32: 'vozne', xzil33: 'vozne',
  xsla11: V2, xsla12: V3, xsla13: POSL, xsla21: POSL, xsla22: 'vozne', xsla23: POSL, xsla31: V1, xsla32: V2, xsla33: V3,
  xvyh11: 'vozne', xvyh12: 'vozne', xvyh13: [V1, POSL, POSL], xvyh21: V1, xvyh22: 'vozne', xvyh31: 'vozne', xvyh32: 'vozne', xsnm11: 'vozne', xsnm21: 'vozne', xsnm22: 'vozne', xsnm31: V1, xsnm32: 'vozne', xsnm33: V2, nvoda1: K0, nvoda2: K0, nvoda3: K0, nnavnada: V1,
  xbyt11: 'vozne', xbyt12: [K0, K0, V1, V1], xbyt13: K0, xbyt21: 'vozne', xbyt22: 'vozne', xbyt23: 'vozne', xbyt24: V2, xbyt31: V1, xbyt32: 'vozne', xbyt33: 'vozne', xbyt34: 'vozne',
  xvko11: V2, xvko12: V2, xvko13: V2, xvko14: V2, vkot1: 'vozne', vkot2: [M(6, 0.9), M(6, 0.9), M(6, 0.9), K0], vkot3: [M(3, 0.9), M(3, 0.9), M(3, 0.9), K0],
  xkov11: 'vozne', xkov21: 'vozne', xkov22: 'vozne', xkov31: 'vozne', xkov33: V1, xskl11: 'vozne', xskl12: 'vozne', xskl21: 'vozne', xskl22: V2, xskl31: V1,
  xpst21: V1, xpst22: 'vozne', xpst31: V1, xpst32: 'vozne', xpst33: 'vozne',
  xkub12: [K1, K1, K1, K0], xkub13: [K0, K1, K1, K1], xkub21: K0, xkub22: K0, xkub23: K1, xkub24: K0, xkub31: K0, xkub32: K0, xkub33: K0, xkub41: 'vlak', xkub42: [K0, K0, K0, K1, K1], xkub43: 'vlak', xkub44: K1,
  xlie11: 'vozne', xlie12: 'vozne', xlie21: V1, xlie22: V1, xlie31: V2, xlie32: V2, kotol1: V2, kotol2: V2,
  xtsk11: V1, xtsk12: 'vozne', xtsk21: K0, xtsk22: K0, xtsk41: V1, xtsk42: 'vozne',
  xboh11: 'vozne', xboh12: V2, xboh13: V2, xboh21: V2, xboh22: V2, xboh31: [V1, V1, V2, V3], bohhad1: V1, bohhad2: V2, bohhad3: V3,
  xpuc11: V1, xpuc12: V1, xpuc13: V1, xpuc21: K0, xpuc22: V2, xpuc23: K0, xpuc24: K0, xpuc31: K0, xpuc41: V1, xpuc42: 'vozne', xpuc43: V1, puhlas: POSL,
  xtrf31: V2,
  xdnv11: 'vozne', xdnv12: 'vozne', xdnv13: 'vozne', xdnv21: K0, xdnv22: V2, xdnv31: [V1, V2, V3, V3], xdnv41: K0, dnvlinka: V3,
  pecat: 'vozne', vzorky: V1, stado: [V1, V2, V2], xfar41: V1, xfar42: V1, xfar51: K0, xfar52: 'vozne', xfar61: V1, xfar62: 'vozne', xfar63: 'vozne', xfar71: 'vozne', xfar72: 'vozne', xfar81: V1, xfar82: V1, xfar91: [V1, V2, V3, M(4)], xfar92: [V1, V1, V2], xfar93: V1,
  xzla41: [V1, V1, V2, V3], xzla42: 'vozne', xzla43: [V1, V2, V3, V3], xzla51: 'vozne', xzla52: V1, xzla53: [V1, V2, V3, V3], xzla61: K0, xzla62: K0, xzla63: V1, xzla71: [V1, V2, POSL, POSL], xcba31: V1, xcba32: V1, xcba33: V1,
  nastup: [I(1, -0.6), I(1, 0.1), I(1, 0.8), I(1, 0.8)], xfut51: [I(1, -0.4), I(1, 0.3), I(2, -0.5), I(2, -0.5)], xfut52: [I(1), I(2, -0.5), I(2, 0.1), I(2, 0.1)], xfut53: [I(1, 0.8), I(1), I(-1), I(-1)], xfut54: [I(1), I(2, -0.4), I(2, 0.3), I(2, 0.3)], xfut55: I(1, 0.4),
  xhan51: [I(1, -0.4), I(1, 0.2), I(1, 0.6), I(1, 0.6)], xhan52: CELO, xhan53: [I(1, -0.5), I(1, -0.1), I(1, 0.3), I(1, 0.6)], xhan54: 'dnu',
  // práca navyše, src/pomoc-ulohy.js
  pomzar: [K0, K1, K0], pomspr: SPOJ, pombrz: 'brzda', pomnal: 'vozne', pomnak: 'vozne', pomsve: [KON(-0.7), KON(0.7), KON(0)], pomkuf: [DV(1), DV(1), DV(2)], pomisk: M(2, 0.8), pomdym: K0, pomhad: SPOJ, pomzas: [K1, V1, V1], pomvyz: [V1, K1, K1], pomcol: 'vozne', pomvag: 'dnuvlak',
  pramen1: 'tunel', pramen2: { typ: 'tunel', w: 0 }, pramen3: 'tunel', pramen4: { typ: 'tunel', w: 0 }, pramen5: 'tunel',
};
for (const k of Object.keys(CIELE)) MIESTO[k] = V1; // strelec bez kanóna: práca pri prvom vozni
/** rozloží n miest po vlaku: dve na vozidlo, na krátkom vlaku viac; od = prvé vozidlo, voz = počet vozňov */
export function poVlaku(i, n, voz, od = 0) { if (od > voz) od = 0; const p = Math.min(voz - od + 1, Math.ceil(n / 2)), na = Math.ceil(n / p), c = Math.min(p - 1, Math.floor(i / na)); return M(od + c, na < 2 ? 0 : -0.8 + 1.6 * (i - c * na) / (na - 1)); }
/** miesto kroku i z n v úlohe key; voz = počet vozňov, osob = vozne, ktorými sa dá prejsť */
export function miestoKroku(key, i, n, voz, osob) {
  let m = MIESTO[key] || 'vlak'; if (Array.isArray(m)) m = m[Math.min(i, m.length - 1)]; if (m === 'spoj') m = M(Math.max(0, Math.ceil(voz / 2)), 1); else if (m === 'cestujuci') { const c = osob ? 1 + Math.floor(i * osob / n) : 0, na = Math.ceil(n / (osob || 1)); m = I(c, -0.7 + 1.4 * (i % na) / Math.max(1, na - 1)); } else if (m === 'vlak') m = poVlaku(i, n, voz); else if (m === 'vozne') m = poVlaku(i, n, voz, 1); else if (m === 'dnu') m = I(1, -0.75 + 1.5 * i / Math.max(1, n - 1)); else if (m === 'tunel') m = { typ: 'tunel', w: n > 1 ? (i / (n - 1) - 0.5) * 12 : 0 };
  if (m === 'brzda') m = i < n - 1 ? poVlaku(i, n - 1, voz) : K0; else if (m === 'dnuvlak') { const c = osob ? Math.min(osob, 1 + Math.floor(i * osob / n)) : 0; m = I(c, [-0.8, -0.2, 0.3, 0.8][i % 4]); }
  if (m.typ) return m.car ? { ...m, car: Math.min(m.car, osob) } : m; const naj = m.dnu ? osob : voz; return { ...m, car: m.car < 0 ? naj : Math.min(m.car, naj) };
}
/** pohyb tela podľa toho, čo je na tlačidle */
export const pozaPrace = (t) => (/zap[íi]s|podp[íi]s|číslo|zoznam|list|papier|povolen|spočít/i.test(t) ? 'zapisuje' : /klop|klep|koles|klátik|zarážk|skrutk|ložisk/i.test(t) ? 'klaci' : /posviet|pozrieť|skontrol|odmer|zmera|prečítať|ísť k/i.test(t) ? 'hlada' : /posun|potlač|pritlač|dvere/i.test(t) ? 'tlaci' : /ohlás|zavolať|poprosiť/i.test(t) ? 'mava' : 'praca');
