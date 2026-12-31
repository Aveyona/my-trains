// Výber Sám alebo Vo dvojici priamo v príkaze misie, ktorá sa dá hrať oboma spôsobmi: zoznam hráčov, pozvánka a čakanie na odpoveď.
// Pozvánku posiela a dvojicu drží src/spolocne.js, tu sa len ukazuje, čo práve platí. Voľba ostáva v o.vy.dv (0 = sám, 1 = vo dvojici).
const CAKA = 60000; // ms, po ktorých sa dá ten istý hráč pozvať znova

/** o = Online, E = príkaz, g = tlačidlo Štart, q = jazda { id, nazov, zam, nie } */
export function vyberDvaja(o, E, g, q) {
  const y = o.vy, e = o.h.esc, B = document.createElement('div'), dl = E.querySelector('dl'); B.className = 'dvj'; if (dl) dl.before(B); else E.append(B); clearInterval(o.tDv);
  const D = () => o.h.spol.d, druhy = () => { const d = D(); return d && !d.vediem; }, hraci = () => [...o.hraci, ...(o.bv || [])].filter((h, i, L) => h.id !== o.cfg.id && L.findIndex((x) => x.id === h.id) === i); if (y.dv === undefined) y.dv = D() ? 1 : 0; let bolo = '';
  const kresli = () => {
    const d = D(), P = y.dvPoz, ceka = P && Date.now() - P.t < CAKA, H = hraci(), stav = !y.dv ? '<p>Strážnikov aj výhybku zvládneš na vlastnú päsť.</p>' : druhy() ? `<p><b>Misiu začína ${e(d.meno)}.</b> Keď ju spustí, príde ti výzva a pridáš sa.</p>` : d ? `<p class="ok"><b>${e(d.meno)} ide s tebou.</b> Ty povedieš drezinu, druhý hráč zamestná strážnikov. Odmenu dostanete obaja.</p>`
      : `<p>Ty povedieš drezinu, druhý hráč zamestná strážnikov.${ceka ? ` <b>Čakáš na odpoveď hráča ${e(P.meno)}.</b>` : ' Koho pozveš?'}</p>${H.length ? `<div class="dvj-l">${H.slice(0, 30).map((h) => `<button type="button" data-poz="${h.id}"${ceka && P.id === h.id ? ' disabled' : ''}><b>${e(h.meno)}</b><span>${ceka && P.id === h.id ? 'pozvaný' : 'Pozvať'}</span></button>`).join('')}</div>` : '<p>Nikto ďalší teraz nie je v hre.</p>'}${o.h.pozvi ? '<button type="button" class="pz2" data-von>Pozvať niekoho, kto nie je v hre</button>' : ''}`;
    const t = `<div class="seg" role="radiogroup" aria-label="Počet hráčov">${['Sám', 'Vo dvojici'].map((n, i) => `<button type="button" role="radio" data-dv="${i}" aria-checked="${y.dv === i}" aria-pressed="${y.dv === i}">${n}</button>`).join('')}</div>${stav}`; g.textContent = y.dv ? 'Začať vo dvojici' : 'Začať sám'; g.disabled = !!(q.zam || q.nie) || (!!y.dv && (!d || druhy()));
    if (t === bolo) return; bolo = t; const l = B.querySelector('.dvj-l'), s = l ? l.scrollTop : 0; B.innerHTML = t; { const n = B.querySelector('.dvj-l'); if (n) n.scrollTop = s; }
    B.querySelectorAll('[data-dv]').forEach((b) => { b.onclick = () => { y.dv = +b.dataset.dv; kresli(); if (y.dv) o.sync(); const n = B.querySelector(`[data-dv="${y.dv}"]`); if (n) n.focus({ preventScroll: true }); }; });
    B.querySelectorAll('[data-poz]').forEach((b) => { b.onclick = async () => { const h = hraci().find((x) => x.id === +b.dataset.poz); if (!h) return; b.disabled = true; if (await o.h.spol.pozvi(h.id)) y.dvPoz = { id: h.id, meno: h.meno, t: Date.now() }; bolo = ''; kresli(); }; }); const v = B.querySelector('[data-von]'); if (v) v.onclick = () => o.h.pozvi();
  };
  kresli(); let n = 0; o.tDv = setInterval(() => { if (!B.isConnected || o.vy !== y) return clearInterval(o.tDv); if (y.dv && ++n % 3 === 0 && B.offsetParent && !document.hidden) o.sync(); kresli(); }, 1000);
}
