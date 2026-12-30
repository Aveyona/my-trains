// Veľký obrázok do karty po pásoch: 2048 × 2048 bodov naraz by zastavilo hru na desiatky milisekúnd.
import * as THREE from 'three';

/** generátor: d = body RGBA obrázka S × S (prvý riadok je hore), vráti textúru, akú by three.js urobil z plátna. Medzi pásmi sa dá prerušiť, výsledok treba použiť až na konci. */
export function* postupne(R, d, S, riadkov = 128) {
  const gl = R.getContext(), T = gl.TEXTURE_2D, w = gl.createTexture(), n = Math.round(Math.log2(S)) + 1, st = R.state, pas = new Uint8Array(S * riadkov * 4), viaz = () => { st.activeTexture(gl.TEXTURE0); st.bindTexture(T, w); };
  viaz(); gl.texStorage2D(T, n, gl.SRGB8_ALPHA8, S, S); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(T, k, v);
  const an = R.extensions.get('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(T, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, R.capabilities.getMaxAnisotropy())); st.unbindTexture();
  for (let y = 0; y < S; y += riadkov) {
    for (let j = 0; j < riadkov; j++) { const r = (S - 1 - y - j) * S * 4; pas.set(d.subarray(r, r + S * 4), j * S * 4); } // karta má prvý riadok dole
    viaz(); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texSubImage2D(T, 0, 0, y, S, riadkov, gl.RGBA, gl.UNSIGNED_BYTE, pas); st.unbindTexture(); yield;
  }
  viaz(); gl.generateMipmap(T); st.unbindTexture(); const t = new THREE.Texture(), p = R.properties.get(t); p.__webglTexture = w; p.__webglInit = true; t.addEventListener('dispose', () => { gl.deleteTexture(w); R.properties.remove(t); }); return t;
}
