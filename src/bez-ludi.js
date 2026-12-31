// Vlaky, do ktorých cestujúci nenastupujú, hoci misia má druh osobný vlak (majiteľ 31. 12. 2026: „v misii ukazuje cestujucich a pritom vlak nikoho nevezie“).
// Bez grafiky, používa ho aj src/vlak.js a skúška tools/skusky/bez-ludi.mjs.
/** misie, v ktorých vlak nikoho nevezie, a prečo; text je v zozname misií aj pri čakaní na odchod */
export const PRAZDNE = {
  hzvo1: 'skúšobná jazda, vezie len posádku a majstra',
  hzvo3: 'výstavný vlak, vezie len posádku',
  hzvo5: 'poškodený vlak do dielne, vezie len posádku a vozmajstra',
  hfut3b: 'prázdny vlak, ide po druhú skupinu',
};
/** mimoriadne vlaky s pozvanými ľuďmi: nastúpia na začiatku a vystúpia v cieli, z nástupíšť cestou nikto nepristupuje */
export const HOSTIA = { hzvo4: 'mimoriadny vlak, vezie ľudí s lampášmi', hzvo6: 'spomienkový vlak, vezie pozvaných hostí' };
/** pancierové vozne nemajú miesta pre cestujúcich */
export const jePancier = (id) => /^(HTA|HTU|HDE|HGU|HTY)(Q[0-9A-Z]{1,8})?$/i.test(String(id));
/** prečo vlak cestujúcich neberie, prázdne = berie ich ako každý osobný vlak; voz = súprava */
export const bezLudiPreco = (vl, voz = []) => PRAZDNE[vl] || HOSTIA[vl] || (voz.length && voz.every(jePancier) ? 'pancierový vlak, vezie len posádku' : '');
/** z osobnej jazdy cp urobí služobný vlak: v staniciach stojí len pri úlohách, čas do cieľa aj odmena ostávajú. Dá sa zavolať aj opakovane (návrat do rozohratej misie) */
export function bezLudi(cp, vl, voz = []) {
  const preco = cp && cp.ludia && bezLudiPreco(vl, voz); if (!preco) return cp;
  if (HOSTIA[vl]) cp.ludia = { ...cp.ludia, kap: Math.min(cp.ludia.kap, 60), hostia: 1 }; else delete cp.ludia;
  cp.sluz = preco; cp.cislo = String(cp.cislo).replace(/^(Os|R|IC|EN) /, 'Sv ');
  cp.body.forEach((b, i) => { if (i >= Math.max(1, cp.i) && i < cp.body.length - 1 && b.zast) b.zast = false; });
  return cp;
}
