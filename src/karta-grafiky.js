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
