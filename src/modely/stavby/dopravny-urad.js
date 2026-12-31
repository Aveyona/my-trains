// Dopravný úrad, železničná divízia v Bratislave (Prístavná 10). Jeho majiteľ je v hre policajt, viď includes/urad.php. Na budove je len názov, žiadny znak ani logo.
// Pôdorys © prispievatelia OpenStreetMap, výška 11 m a výška terénu z laserového merania © ÚGKK SR. Odhad: farba omietky, rozdelenie okien, vchod a nápis.
// Osi: x = východ, z = juh, y = 0 terén pri budove.
import * as THREE from 'three';
import { Stavbar as Builder } from '../../build.js';
import { Mur, obraz, textura } from '../stanice/spolocne.js';
import { Plast } from './centralna-banka.js';

const P0 = [171294300, 481388400], V = 11, OB = [[-16, 4], [17.9, 11.6], [20.2, 0.5], [5.1, -3.1], [4.7, -2.3], [-0.4, -3.5], [2.3, -15.9], [-10.8, -19]], SOK = 0x8b8780, BI = 0xeceae4, STR = 0x8f9192, SKLO = 0x35505e;
const napis = (t, m = 0.6) => (g, w, h) => { g.fillStyle = '#23405c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.font = `600 ${Math.round(h * m)}px Inter, Arial, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h * 0.54, w * 0.94); }, URAD = napis('DOPRAVNÝ ÚRAD'), POLICIA = napis('POLÍCIA');
let OK = null;
const okna = () => (OK ||= new THREE.MeshStandardMaterial({ roughness: 0.85, map: textura(256, 256, (g, w, h) => {
  g.fillStyle = '#ddd6c6'; g.fillRect(0, 0, w, h); g.fillStyle = '#c9c1b0'; g.fillRect(0, h - 10, w, 10); g.fillStyle = '#f1f0ec'; g.fillRect(48, 58, 160, 128); g.fillStyle = '#34444d'; g.fillRect(58, 68, 66, 108); g.fillRect(132, 68, 66, 108); g.fillStyle = 'rgba(200,220,230,.28)'; g.fillRect(58, 68, 66, 34); g.fillRect(132, 68, 66, 34); g.fillStyle = '#a7a297'; g.fillRect(42, 186, 172, 8);
}) }));

export const dopravnyUrad = {
  nazov: 'Dopravný úrad', druh: 'úrad', p: P0, os: [1, 0], podlazia: 3, nm: 137.5, casti: [[-13, 18, -3, 9], [-12, 1, -18, -3]], obrys: OB, stred: [3, -1],
  postav() {
    const G = new THREE.Group(), b = new Builder(), S = new Plast(okna(), 3.4, 3.3), n = OB.length;
    // obrys ide proti smeru hodinových ručičiek pri pohľade zhora (z na juh); steny pozerajú von
    S.stena(OB, 0.5, 10.4); const D = THREE.ShapeUtils.triangulateShape(OB.map((p) => new THREE.Vector2(...p)), []); for (const t of D) { let [i, j, k] = t.map((q) => OB[q]); if ((j[0] - i[0]) * (k[1] - i[1]) - (k[0] - i[0]) * (j[1] - i[1]) > 0) [j, k] = [k, j]; b.tri([i[0], V - 0.35, i[1]], [j[0], V - 0.35, j[1]], [k[0], V - 0.35, k[1]], STR); }
    for (let i = 0; i < n; i++) { const [x0, z0] = OB[i], [x1, z1] = OB[(i + 1) % n], l = Math.hypot(x1 - x0, z1 - z0), r = Math.atan2(-(z1 - z0), x1 - x0), x = (x0 + x1) / 2, z = (z0 + z1) / 2; b.box(x, -0.75, z, l + 0.12, 2.6, 0.14, SOK, r).box(x, V - 0.32, z, l + 0.3, 0.64, 0.34, BI, r); }
    // vchod v západnej stene, kde je terén pri dverách rovný: schod, presklené dvere, strieška, nápis nad ňou; k trati je len veľký nápis
    { const [q, w] = OB; G.add(obraz(8.4, 0.9, 1024, Math.atan2(-(w[1] - q[1]), w[0] - q[0]), (q[0] + w[0]) / 2 - 0.02, 7, (q[1] + w[1]) / 2 + 0.09, URAD)); }
    const a = OB[7], c = OB[0], r = Math.atan2(-(c[1] - a[1]), c[0] - a[0]), l = Math.hypot(c[0] - a[0], c[1] - a[1]), ux = (c[0] - a[0]) / l, uz = (c[1] - a[1]) / l, W = (u, v) => [a[0] + ux * u - uz * v, a[1] + uz * u + ux * v], kv = (u, y, v, w, h, d, f) => { const [x, z] = W(u, v); b.box(x, y, z, w, h, d, f, r); };
    kv(12, 0.1, 1.1, 4.2, 0.6, 2.2, SOK); kv(12, 1.75, 0.06, 3, 2.7, 0.14, BI); kv(11.32, 1.7, 0.1, 1.2, 2.4, 0.14, SKLO); kv(12.68, 1.7, 0.1, 1.2, 2.4, 0.14, SKLO); kv(12, 3.3, 0.9, 4, 0.18, 1.8, BI);
    { const [x, z] = W(12, 0.09); G.add(obraz(8.4, 0.9, 1024, r, x, 7, z, URAD)); } { const [x, z] = W(12, 1.82); G.add(obraz(2.6, 0.42, 512, r, x, 3.65, z, POLICIA)); }
    for (const [x, z, w, d] of [[-6, -10, 2.4, 1.6], [-8, -2, 1.4, 1.4], [10, 3, 2.8, 1.8]]) b.box(x, V + 0.3, z, w, 1.3, d, 0xb9bcbd, r); // vzduchotechnika na streche
    G.add(S.mesh()); return { G, b, o: new Mur(1.1), t: new Mur(0.62), svetla: [[W(12, 1)[0], 3.15, W(12, 1)[1], 1.4, 0.3]] };
  },
};
