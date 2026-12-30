// Vodorovný rad v karte na Mape (misie a odchody stanice, trasa vlaku): zvislo sa v karte neroluje nikdy.
// Koliesko myši posúva rad do strán, šípky na okrajoch ukazujú, že ďalej je ešte niečo. Na telefóne sa posúva prstom.
const RAD = '.mh-vo,.mh-tr', VSETKY = RAD + ',.mh-vo section';
export const rad = (obsah, nazov) => `<div class="mh-vw"><button type="button" class="mh-si l" tabindex="-1" aria-hidden="true" hidden>‹</button><div class="mh-vo" tabindex="0" role="group" aria-label="${nazov}">${obsah}</div><button type="button" class="mh-si p" tabindex="-1" aria-hidden="true" hidden>›</button></div>`;
/** posunutie radov pred prekreslením karty a jeho vrátenie po ňom */
export const posuny = (K) => [...K.querySelectorAll(VSETKY)].map((r) => r.scrollLeft);
export const vratPosuny = (K, P) => K.querySelectorAll(VSETKY).forEach((r, i) => { if (P[i]) r.scrollLeft = P[i]; });
export function sipky(K) {
  const w = K.querySelector('.mh-vw'), r = w && w.querySelector('.mh-vo'); if (!r) return; const zv = r.scrollWidth - r.clientWidth;
  w.querySelector('.l').hidden = r.scrollLeft < 4; w.querySelector('.p').hidden = r.scrollLeft > zv - 4;
}
/** raz na kartu: koliesko, šípky; výšku karty dá do --kh, aby nad ňou končili panely aj graf */
export function zapojRad(K, mapa, zmena) {
  K.addEventListener('wheel', (e) => {
    const r = e.target.closest(RAD) || K.querySelector(RAD); if (!r || e.ctrlKey || r.scrollWidth <= r.clientWidth + 1 || getComputedStyle(r).overflowX !== 'auto' || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    e.preventDefault(); r.scrollLeft += e.deltaY * (e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? r.clientWidth : 1);
  }, { passive: false });
  K.addEventListener('scroll', () => sipky(K), true);
  K.addEventListener('click', (e) => { const b = e.target.closest('.mh-si'); if (!b) return; const r = b.parentNode.querySelector('.mh-vo'); r.scrollBy({ left: (b.classList.contains('p') ? 1 : -1) * r.clientWidth * 0.8, behavior: 'smooth' }); });
  let v = 0; new ResizeObserver(() => { sipky(K); const n = K.offsetHeight; if (n && n !== v) { v = n; mapa.style.setProperty('--kh', n + 'px'); if (zmena) zmena(); } }).observe(K);
}
