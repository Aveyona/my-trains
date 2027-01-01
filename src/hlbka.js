// Presnosť hĺbky: čím ďalej od kamery začína obraz, tým presnejšie karta rozozná, čo je vpredu. Pri začiatku 0,22 m sa vo vzdialenosti 2 km
// zlejú plochy do 1,1 m od seba a steny, strechy aj koľaje z výšky blikajú. Vysoko nad zemou pri kamere nič nestojí, začiatok sa preto posunie ďalej.
const NAD = 35, NAJ = 6, OKOLO = [[0, 0], [60, 0], [-60, 0], [0, 60], [0, -60]]; // m: čo môže trčať zo zeme, najďalší začiatok, kde sa meria výška zeme

/** zaklad = doterajší začiatok obrazu v m, vlastne = ako ďaleko je najbližšia vlastná vec (krídlo, vlak), zem(x, z) = výška terénu alebo null */
export function zaciatokObrazu(zaklad, p, vlastne, zem) {
  const k = Math.min(NAJ, vlastne * 0.3); if (k <= zaklad) return zaklad; let h = 1e9;
  for (const [a, b] of OKOLO) { const y = zem(p.x + a, p.z + b); if (y !== null && p.y - y < h) h = p.y - y; }
  return h > 1e8 ? zaklad : Math.max(zaklad, Math.min(k, (h - NAD) * 0.15));
}

/** Kus menší než bod obrazu (koľajnica, podval) pri pohybe bliká: raz ho bod trafí, raz nie. Preto sa z diaľky postupne zafarbí ako štrk okolo.
    sirka = šírka kusu v m. uBod = od koľkých šírok v jednom bode obrazu: s vyhladením hrán neskôr, na Mobile skôr. Volá sa až po zasnez(). */
export const BOD = { value: 3 };
export function splyn(m, sirka, kov, sneh) {
  const f = m.onBeforeCompile, k = m.customProgramCacheKey; m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.uniforms.uBod = BOD; Object.assign(s.uniforms, sneh.u);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uBod;' + (kov ? sneh.hlava : '') + ' float gSpl;').replace('#include <alphatest_fragment>', `{ float w=fwidth(vViewPosition.x)/${sirka.toFixed(3)}; gSpl=smoothstep(uBod,uBod*3.5,w)*0.96; vec3 st=vec3(0.235,0.215,0.195);${kov ? ' st=mix(st,SNF,snehN(0.5,0.0)*0.5);' : ' st=mix(st,SNF,sneh(vSw,1.0)*0.6);'} diffuseColor.rgb=mix(diffuseColor.rgb,st,gSpl); }\n#include <alphatest_fragment>`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=normalize(mix(normal,normalize((viewMatrix*vec4(0.0,1.0,0.0,0.0)).xyz),gSpl)+1e-4);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor*=1.0-gSpl; roughnessFactor=mix(roughnessFactor,1.0,gSpl);'); };
  m.customProgramCacheKey = () => k.call(m) + '|splyn' + sirka; return m;
}
