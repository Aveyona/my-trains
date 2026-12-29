// Čím prehliadač kreslí 3D. Bez grafickej karty (vypnutá hardvérová akcelerácia) trvá jedna snímka aj desiatky sekúnd a hra by ticho visela.
const SOFT = /swiftshader|llvmpipe|softpipe|software|basic render|\bwarp\b/i;

/** { meno, soft } alebo null, keď 3D nejde vôbec */
export function kartaGrafiky() {
  const c = document.createElement('canvas'), gl = c.getContext('webgl2', { powerPreference: 'high-performance' }); if (!gl) return null;
  const x = gl.getExtension('WEBGL_debug_renderer_info'), meno = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || ''), l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); return { meno, soft: SOFT.test(meno) };
}
/** kde sa v tomto prehliadači zapína hardvérová akcelerácia */
export function navodAkceleracia(ua = navigator.userAgent) {
  const p = /OPR\//.test(ua) ? ['Opere', 'opera://settings/system'] : /Edg\//.test(ua) ? ['Edge', 'edge://settings/system'] : /Firefox\//.test(ua) ? ['Firefoxe', 'about:preferences, časť Výkon'] : /Chrome\//.test(ua) ? ['prehliadači', 'chrome://settings/system'] : null;
  return p ? `V ${p[0]} otvor adresu <b>${p[1]}</b>, zapni hardvérovú (grafickú) akceleráciu a prehliadač reštartuj.` : 'V nastaveniach prehliadača zapni hardvérovú akceleráciu a prehliadač reštartuj.';
}
// Zabudované karty Intel bez Iris a Arc: plné detaily na ne nestačia.
const SLABA = /intel(?!.*\b(iris|arc)\b).*\bu?hd graphics/i;
/** stupeň grafiky pre voľbu Automaticky. touch = ovláda sa prstom, meno = karta, pamat = GB podľa prehliadača (nie každý ju hlási), strana = kratšia strana obrazovky */
export function stupenZariadenia({ touch, meno = '', pamat, strana = 0 }) {
  if (touch) return strana >= 700 && !(pamat <= 4) ? 'mid' : 'low';
  return pamat <= 4 || SLABA.test(meno) ? 'mid' : 'full';
}
