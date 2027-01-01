// Stránka hedlajner.sk/my-planes: hlavné menu My Planes bez hry. Lietať sa odtiaľ zatiaľ nedá, časti za menu ukážu Pripravujeme.
// Menu je to isté ako v hre (src/menu.js a src/planes/menu.js), stránky, ktoré potrebujú spustenú hru, sa nahradia textom. Údaje stránky sú v includes/planes.php.
import { menuHtml, cela } from '../menu.js';
import { PlanesMenu, str, neskor } from './menu.js';

const CFG = window.MYTN_CONFIG || {}, app = document.getElementById('mytn-app'), touch = matchMedia('(pointer:coarse)').matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get(k, d) { try { const v = JSON.parse(localStorage.getItem('mytn_' + k)); return v === null ? d : v; } catch { return d; } }, set(k, v) { try { localStorage.setItem('mytn_' + k, JSON.stringify(v)); } catch { /* súkromné okno */ } } };
const menu = document.createElement('div'); menu.className = 'mt-menu mt-hm pl-uvod'; app.append(menu);
menu.innerHTML = menuHtml({ esc, cfg: CFG, qual: {}, supravy: [], sup: '', roky: [], pocasie: { volba: {} }, typy: {}, hodiny: [], stanica: '', domov: '', get: (k, d) => store.get(k, d), profil: CFG.hrac ? `<div class="mt-prof"><b>${esc(CFG.hrac.meno)}</b><span></span><span></span><span>${Number(CFG.hrac.eur || 0).toLocaleString('sk')} €</span></div>` : '<div class="mt-prof"><b>Nie si prihlásený</b>' + (CFG.loginUrl ? `<a class="pl-pri" href="${esc(CFG.loginUrl)}">Prihlásiť sa</a>` : '') + '</div>', sk: {}, vol: 1, cela: cela.da(), touch, mobil: touch });
new PlanesMenu(menu, { cfg: CFG, esc, store, touch, uvod: 1 });
menu.querySelector('h1').insertAdjacentHTML('beforeend', '<small>Beta, pracuje sa</small>');

const q = (s) => menu.querySelector(s), nahrad = (k, t, telo) => { const s = q(`section[data-s=${k}]`); if (s) s.remove(); menu.insertAdjacentHTML('beforeend', str(k, t, telo)); };
{ const o = q('.pl-ovl').outerHTML; nahrad('ovl', 'Ovládanie', o); }
nahrad('nast', 'Nastavenia', neskor('Nastavenia grafiky, zvuku a hry sú spoločné s My Trains. Čo zmeníš v jednej hre, platí aj v druhej. Táto stránka zatiaľ hru nespúšťa, preto ich nájdeš v My Trains.'));
nahrad('mdepo', 'Moje impérium', neskor('Túto časť v My Planes pripravujeme. Moje impérium bude spoločné s My Trains, už teraz ho nájdeš v hre My Trains.'));
nahrad('mapa', 'Mapa', CFG.mapaJs ? '<div class="pl-mapa"></div>' : neskor('Mapu v My Planes pripravujeme. Bude spoločná s My Trains.'));
/** letecká mapa je vlastný súbor (adresa v CFG.mapaJs), stiahne sa až pri otvorení: window.MYPL_MAPA = { otvor(prvok, h), zavri() } */
let mapaS = null, mapaOn = false; const mapa = async (on) => {
  if (!CFG.mapaJs || on === mapaOn) return; mapaOn = on; if (!on) { if (window.MYPL_MAPA) window.MYPL_MAPA.zavri(); return; }
  const P = q('.pl-mapa'); if (!window.MYPL_MAPA) P.textContent = 'Načítavam mapu…';
  try { await (mapaS = mapaS || new Promise((ok, zle) => { const s = document.createElement('script'); s.src = CFG.mapaJs; s.onload = ok; s.onerror = () => zle(new Error('stiahnutie')); document.head.append(s); })); if (!mapaOn) return; P.textContent = ''; await window.MYPL_MAPA.otvor(P, { cfg: CFG, esc, store, touch }); } catch (e) { console.error('Mapa', e); mapaS = null; mapaOn = false; P.textContent = 'Mapu sa nepodarilo načítať. Otvor ju znova o chvíľu.'; }
};
q('section[data-s=plvyc] .popis').textContent = 'Výcvik pripravujeme. Naučí ťa rozbehnúť sa, nájsť stúpavý prúd a pristáť.';
for (const s of ['vlak', 'pauza', 'inst']) q(`section[data-s=${s}]`).remove();

/** '' = úvod: na počítači vidno aj Hrať, na mobile len ponuku */
const otvor = (s) => { menu.dataset.str = s; const v = s || 'hrat'; menu.querySelectorAll('section').forEach((e) => { e.classList.toggle('on', e.dataset.s === v); if (e.dataset.s === v) e.scrollTop = 0; }); menu.querySelectorAll('nav [data-str]').forEach((b) => { if (b.dataset.str === v) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); mapa(s === 'mapa'); };
menu.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.m === 'cela') return cela.prepni(); if (b.dataset.spat !== undefined) return otvor(b.dataset.spat); if (b.dataset.str) otvor(b.dataset.str); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') otvor(''); });
for (const n of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(n, () => { const b = q('[data-m=cela]'); if (b) b.firstChild.textContent = cela.je() ? 'Zavrieť celú obrazovku' : 'Celá obrazovka'; });
otvor('');
