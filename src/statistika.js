// Štatistika hráča na Karte rušňovodiča a trojica najlepších a najaktívnejších v hlavnom menu. Čísla počíta server (includes/statistika.php).
import { suma } from './misie.js';
import { znamka } from './hodnotenie.js';

const c = (n) => Math.round(n || 0).toLocaleString('sk'), tvar = (n, a, b, d) => c(n) + ' ' + (n === 1 ? a : n > 1 && n < 5 ? b : d);
const DNI = ['pondelok', 'utorok', 'streda', 'štvrtok', 'piatok', 'sobota', 'nedeľa'];
const strop = (n) => { for (let r = 1; ; r *= 10) for (const k of [2, 4, 10]) if (n <= k * r) return k * r; };

/** obsah záložky Štatistika; d = karta zo servera, h = { esc, stanica(i) } */
export function statHtml(d, h) {
  const e = h.esc, s = d.statistika; if (!s) return '<h2>Štatistika</h2><p>Štatistiku sa nepodarilo načítať, skús kartu otvoriť znova.</p>'; if (!d.misie.hotove) return '<h2>Štatistika</h2><p>Zatiaľ nemáš žiadnu splnenú jazdu. Po prvej tu uvidíš, ako sa ti darí.</p>';
  const a = s.teraz, b = s.predtym, dl = (n, v, p) => `<div><b>${v}</b>${n}${b.misie ? `<small>predtým ${p}</small>` : ''}</div>`, r = (n, v, x) => `<div><dt>${n}</dt><dd>${v}${x ? `<small>${x}</small>` : ''}</dd></div>`, naj = (L) => L.indexOf(Math.max(...L)), cesta = (q) => `${e(h.stanica(q.z))} › ${e(h.stanica(q.c))}`;
  const T = s.tyzdne, max = strop(Math.max(1, ...T.map((q) => q.misie))), D = (t) => { const [, m, x] = t.split('-'); return `${+x}. ${+m}.`; }, hod = naj(s.hodiny);
  return `<h2>Štatistika</h2>${s.poradie ? `<p>Podľa XP si na ${c(s.poradie)}. mieste z ${c(s.zo)}.</p>` : ''}<h3>Posledných 30 dní</h3><div class="kv">${dl('splnené jazdy', c(a.misie), c(b.misie))}${dl('kilometre', c(a.km) + ' km', c(b.km) + ' km')}${dl('zarobené', suma(a.eur), suma(b.eur))}${dl('XP', c(a.xp), c(b.xp))}${dl('priemerná známka', a.hod ? znamka(a.hod) : '–', b.hod ? znamka(b.hod) : '–')}${dl('km na jazdu', a.misie ? c(a.km / a.misie) + ' km' : '–', b.misie ? c(b.km / b.misie) + ' km' : '–')}</div>
    <h3>Splnené jazdy po týždňoch</h3><div class="kg"><div class="ky"><span>${c(max)}</span><span>${c(max / 2)}</span><span>0</span></div><div class="kp">${T.map((q, i) => `<div tabindex="0" aria-label="týždeň od ${D(q.od)}: ${tvar(q.misie, 'jazda', 'jazdy', 'jázd')}, ${c(q.km)} km"><i style="height:${q.misie / max * 100}%"></i>${i % 3 ? '' : `<em>${D(q.od)}</em>`}<span class="kn"><b>${tvar(q.misie, 'jazda', 'jazdy', 'jázd')}</b>${c(q.km)} km<br>týždeň od ${D(q.od)}</span></div>`).join('')}</div></div>
    <h3>Rekordy a zvyky</h3><dl>${s.daleko ? r('Najdlhšia jazda', c(s.daleko.n) + ' km', cesta(s.daleko)) : ''}${s.odmena ? r('Najvyššia odmena', suma(s.odmena.n), cesta(s.odmena)) : ''}${r('Dni po sebe s jazdou', c(s.snura), 'najviac ' + c(s.snuranaj))}${r('Najčastejší deň', DNI[naj(s.dni)])}${r('Najčastejšia hodina', `${hod}:00 až ${hod + 1}:00`)}</dl>`;
}

/** vloží do obrazovky Hrať trojicu najlepších a najaktívnejších; naj = CFG.naj zo servera */
export function najPas(menu, naj, esc) {
  const L = naj ? [['Najlepší rušňovodiči', naj.naj, (q) => c(q.xp) + ' XP', 'podľa XP'], ['Najaktívnejší rušňovodiči', naj.akt, (q) => tvar(q.n, 'jazda', 'jazdy', 'jázd'), 'za 30 dní']].filter((q) => q[1] && q[1].length) : [], pred = menu.querySelector('[data-m=sut]'); if (!L.length || !pred) return;
  const E = document.createElement('div'); E.className = 'naj'; E.innerHTML = L.map(([n, R, f, p]) => `<div><b>${n}</b><small>${p}</small><ol>${R.map((q) => `<li><span>${esc(q.meno)}</span><em>${f(q)}</em></li>`).join('')}</ol></div>`).join(''); pred.before(E);
}
