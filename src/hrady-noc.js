// Nočné nasvietenie hradov a zámkov bez vlastného modelu: domy z mapy, ktoré k nim patria, svietia ako kamenné steny v svetle reflektorov.
// Hrady s modelom (src/modely/stavby/hrady.js) majú to isté svetlo v materiáli, src/plochy.js. Miesta sú z OpenStreetMap, vypísal ich tools/hrady-mapa.mjs, okruh v metroch je vybraný ručne.
// Zrúcaniny v lese ostávajú v noci tmavé (rozhodol majiteľ 31. 12. 2026), preto sú zvlášť; z hradov s modelom sú to TMAVE v src/modely/stavby/hrady.js.
/** [meno, šírka, dĺžka, okruh] */
export const HRADY_MAPY = [
  ['Krásna Hôrka', 48.65827, 20.60028, 90], ['Kežmarský zámok', 49.13986, 20.43382, 60], ['Ľubovniansky hrad', 49.31521, 20.69955, 90], ['Smolenický zámok', 48.51355, 17.43242, 90], ['Zámok Topoľčianky', 48.4216, 18.41327, 80],
  ['Zámok v Humennom', 48.93902, 21.90696, 50], ['Levický hrad', 48.22161, 18.60155, 90], ['Mestský hrad v Kremnici', 48.70624, 18.91761, 60], ['Nový zámok Banská Štiavnica', 48.45577, 18.89616, 20], ['Starý zámok Banská Štiavnica', 48.45953, 18.89099, 35], ['Mestský hrad Banská Bystrica', 48.7371, 19.14672, 55],
  ['Hrad Ilava', 48.9985, 18.23166, 55], ['Zámok Pezinok', 48.291, 17.26863, 50], ['Markušovský hrad', 48.91583, 20.62026, 30], ['Hrad Devín', 48.17311, 16.98037, 110], ['Haličský zámok', 48.35682, 19.57551, 70], ['Bytčiansky zámok', 49.22054, 18.55832, 60],
];
/** zrúcaniny v lese: v noci bez reflektorov aj bez svetiel v oknách */
const TMAVE = [
  ['Čachtický hrad', 48.72492, 17.76134, 80], ['Hrad Lietava', 49.16077, 18.68491, 90], ['Hrad Brekov', 48.90231, 21.8321, 90], ['Kapušiansky hrad', 49.05487, 21.32041, 90], ['Šarišský hrad', 49.05233, 21.17615, 160], ['Hrad Muráň', 48.75865, 20.0587, 160], ['Hrad Gýmeš', 48.41144, 18.22235, 90], ['Hrad Hričov', 49.21164, 18.61974, 60], ['Hrad Plaveč', 49.25532, 20.84772, 60], ['Hrad Slanec', 48.63723, 21.47095, 70], ['Pustý hrad dolný', 48.56144, 19.11464, 70], ['Pustý hrad horný', 48.55688, 19.10921, 90], ['Hrad Kamenica', 49.19589, 20.97006, 60], ['Hrad Šomoška', 48.17141, 19.85705, 60], ['Hrad Veľký Kamenec', 48.35874, 21.80805, 30], ['Hrad Parič', 48.62134, 21.7275, 40],
];
let raw = null, L = [];
/** patrí dom so stredom x, z k hradu? 1 = nasvietený hrad, 2 = tmavá zrúcanina, 0 = nie */
export function vHrade(net, x, z) {
  if (raw !== net.raw) { raw = net.raw; L = [HRADY_MAPY, TMAVE].flatMap((q, i) => q.map(([, la, lo, r]) => [net.X(lo * 1e7), net.Z(la * 1e7), r, i + 1])); } const h = L.find((q) => Math.hypot(q[0] - x, q[1] - z) < q[2]); return h ? h[3] : 0;
}
/** steny domu od bodu r0 označí pre shader (wuv.z): dom s oknami +100, stena bez okien −100; strecha ostane tmavá; pri zrúcanine (druh 2) sa okná len zrušia */
export function oznacHrad(B, r0, druh = 1) { if (druh === 2) { for (let i = r0; i < B.p.length; i += 3) if (B.u[i + 2] > 0.5) B.u[i + 2] = 0; return; } for (let i = r0; i < B.p.length; i += 3) if (Math.abs(B.n[i + 1]) < 0.3) B.u[i + 2] = B.u[i + 2] > 0.5 ? B.u[i + 2] + 100 : -100; }
/** svetlo reflektorov na stene vo svetových súradniciach p (GLSL): od súmraku, nerovnomerné ako od viacerých svetiel, z diaľky o trochu silnejšie, aby hrad nezanikol v tme; v = vzdialenosť od oka */
export const SVETLO_HRADU = `vec3 hradSv(vec3 p,float noc,float v){ float sv=0.62+0.38*sin(p.x*0.21+1.3*sin(p.z*0.17))*sin(p.z*0.19); return vec3(1.0,0.72,0.42)*(smoothstep(0.1,0.55,noc)*sv*(1.0+min(2.6,v/1300.0))); }`;
