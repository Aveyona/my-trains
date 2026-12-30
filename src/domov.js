// Domáca stanica hráča: stojí v nej jeho vlak a z nej sa ponúkajú jazdy online. Mení sa na karte rušňovodiča, ukladá sa k účtu (includes/karta.php).
export const PREDVOLENA = 'Liptovská Teplá';
const fold = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

/** poradie domácej stanice v sieti; neznáma alebo žiadna = predvolená */
export const domovSt = (st, hrac) => { const i = hrac && hrac.domov ? st.findIndex((s) => s.name === hrac.domov) : -1; return i >= 0 ? i : Math.max(0, st.findIndex((s) => s.name === PREDVOLENA)); };

/** kde vlak doma naozaj stojí: ak na koľaje domácej stanice (úzky rozchod, ozubnica) hráč nemá vozidlo, je to najbližšia stanica, kam ho má; mam(stanica) → bool */
export const domovKde = (st, i, mam) => { if (!st[i] || mam(st[i])) return i; let k = i, m = 1e18; st.forEach((q, j) => { const d = Math.hypot((q.lon - st[i].lon) * 0.66, q.lat - st[i].lat); if (d < m && !q.halt && mam(q)) { m = d; k = j; } }); return k; };

/** stanice podľa hľadaného textu, najprv tie, čo sa ním začínajú, a stanice pred zastávkami */
export const najdiStanice = (st, text, max = 30) => { const q = fold(text.trim()); return st.map((s, i) => [fold(s.name), i]).filter(([n]) => n && n.includes(q)).sort((a, b) => b[0].startsWith(q) - a[0].startsWith(q) || st[a[1]].halt - st[b[1]].halt || a[0].localeCompare(b[0], 'sk')).slice(0, max).map((q1) => q1[1]); };

/** riadok na karte rušňovodiča */
export const domovHtml = (meno, esc, text = '') => `<div class="dom" data-dom><div><small>Domáca stanica</small><b>${esc(meno)}</b></div><button type="button" data-domz>Zmeniť</button><p role="status">${text ? esc(text) : 'Stojí v nej tvoj vlak a z nej sa ponúkajú jazdy online.'}</p></div>`;

/** h = { esc, st(), meno(), uloz(i) → Promise }; prepne riadok karty na hľadanie stanice */
export function domovZmena(box, h) {
  const e = h.esc, st = h.st(); let cur = 0, caka = 0; box.innerHTML = '<div><small>Domáca stanica</small><span class="find"><input type="search" autocomplete="off" spellcheck="false" placeholder="Napíš názov stanice" aria-label="Hľadať domácu stanicu"><span class="list"></span></span></div><button type="button" data-domx>Zrušiť</button><p role="status"></p>';
  const inp = box.querySelector('input'), L = box.querySelector('.list'), P = box.querySelector('p'), spat = (t) => { box.outerHTML = domovHtml(h.meno(), e, t); };
  const daj = () => { const r = najdiStanice(st, inp.value); cur = 0; L.innerHTML = r.length ? r.map((i, k) => `<button type="button" data-i="${i}"${k ? '' : ' class="on"'}>${e(st[i].name)}${st[i].halt ? '<small> zastávka</small>' : ''}</button>`).join('') : '<em>Taká stanica v zozname nie je.</em>'; };
  const vyber = async (i) => { if (caka) return; caka = 1; inp.disabled = true; L.hidden = true; P.className = ''; P.textContent = 'Ukladám…'; try { spat(await h.uloz(i)); } catch (x) { caka = 0; inp.disabled = false; L.hidden = false; P.className = 'zle'; P.textContent = 'Stanicu sa nepodarilo uložiť: ' + x.message; } };
  inp.oninput = daj; L.onclick = (ev) => { const b = ev.target.closest('[data-i]'); if (b) vyber(+b.dataset.i); }; box.querySelector('[data-domx]').onclick = () => { if (!caka) spat(''); };
  inp.onkeydown = (ev) => { ev.stopPropagation(); const b = [...L.querySelectorAll('button')]; if (ev.key === 'Enter') { ev.preventDefault(); if (b[cur]) vyber(+b[cur].dataset.i); } else if (ev.key === 'Escape') { if (!caka) spat(''); } else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); if (b[cur]) b[cur].className = ''; cur = Math.max(0, Math.min(b.length - 1, cur + (ev.key === 'ArrowDown' ? 1 : -1))); if (b[cur]) { b[cur].className = 'on'; b[cur].scrollIntoView({ block: 'nearest' }); } } };
  daj(); inp.focus({ preventScroll: true });
}
