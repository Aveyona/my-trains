// Skutočná história a video k misiám, ktoré odomkne podiel v stanici. Údaje sú v data/historia.json podľa id misie, posun vo dvojici má kľúč pd: + stanica:
// { h: [odseky], z: [[názov zdroja, https adresa]], v: { yt: id videa na YouTube, n: názov videa, a: autor } }, v môže chýbať. Vymyslené časti misie treba v texte priznať.
// Video sa nesťahuje ani neukladá: prehrá ho priamo prehrávač YouTube a načíta sa až po kliknutí. Použiť sa smie len video, ktorého autor vloženie na iné stránky povolil.
import DATA from '../data/historia.json';
import { pribehOs, pribehZdroje } from './pribeh-miesta.js';

const CISTE = /^[\w-]{11}$/;
/** časť vlakového príkazu s históriou, '' = misia ju nemá */
export function historiaHtml(id, e) {
  const q = DATA[id]; if (!q) return ''; const v = q.v && CISTE.test(q.v.yt) ? q.v : null, odkaz = (n, u) => `<a href="${e(u)}" target="_blank" rel="noopener">${e(n)}</a>`;
  return `<section class="hist">${pribehOs(id, e)}<h4>Skutočná história</h4>${q.h.map((t) => `<p>${e(t)}</p>`).join('')}${v ? `<div class="hist-v"><button type="button" data-yt="${v.yt}">Prehrať video: ${e(v.n)}</button></div><p class="zdr">Video: ${e(v.a)}, ${odkaz('YouTube', 'https://www.youtube.com/watch?v=' + v.yt)}. Po spustení sa načíta zo stránky YouTube.</p>` : ''}<p class="zdr">Zdroj: ${[...q.z, ...pribehZdroje(id)].map(([n, u]) => odkaz(n, u)).join(', ')}</p></section>`;
}
/** tlačidlo v prvku E otvorí prehrávač na svojom mieste */
export function historiaVideo(E) {
  const b = E.querySelector('[data-yt]'); if (b) b.onclick = () => { const f = document.createElement('iframe'); f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0`; f.title = b.textContent; f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen'; f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin'; b.replaceWith(f); f.focus(); };
}
