// Kariéra na Karte rušňovodiča: stav konta, prejdené misie, výcviky, vlastné vlaky, pozemky a depá. Údaje skladá server (mytn_karta_majetok v includes/karta.php).
import { DRUHY, suma } from './misie.js';

const c = (n) => Math.round(n || 0).toLocaleString('sk'), den = (t) => { const d = new Date(t); return `${d.getDate()}. ${d.getMonth() + 1}. ${d.getFullYear()}`; };
const tvar = (n, a, b, d) => c(n) + ' ' + (n === 1 ? a : n > 1 && n < 5 ? b : d);
const stavVyc = (v) => (v.ok ? ['Hotový', 'preukaz od ' + den(v.ok)] : v.zac ? ['Prebieha', `${v.mam} z ${tvar(v.treba, 'kapitoly', 'kapitol', 'kapitol')}`] : v.netreba ? ['Nepotrebuješ', 'jazdiť môžeš aj bez neho'] : ['Nezačatý', '']);

/** d = karta zo servera, e = esc */
export function majHtml(d, e) {
  const m = d.majetok; if (!m) return ''; const D = d.druhy, r = (n, v, x) => `<div><dt>${n}</dt><dd>${v}${x ? `<small>${x}</small>` : ''}</dd></div>`, zoz = (n, h, nic) => `<h3>${n}</h3>${h ? `<dl>${h}</dl>` : `<p class="nic">${nic}</p>`}`, voz = m.vozidla.reduce((s, q) => s + q.n, 0), hot = m.vycviky.filter((v) => v.ok).length;
  return `<div class="kv k4"><div class="eur"><b>${suma(d.profil.peniaze)}</b>na účte</div><div><b>${c(d.profil.misie)}</b>prejdené misie</div><div><b>${hot} z ${m.vycviky.length}</b>hotové výcviky</div><div><b>${c(voz)}</b>vlastné vozidlá</div></div>
    ${zoz('Prejdené misie', Object.keys(DRUHY).filter((k) => D[k]).map((k) => r(e(DRUHY[k].n), c(D[k]) + '×')).join(''), 'Zatiaľ žiadna. Prvú si vyberieš v ponuke Hrať online.')}
    ${zoz('Výcviky', m.vycviky.map((v) => r(v.n, ...stavVyc(v))).join(''))}
    ${zoz('Vlastné vlaky', m.vozidla.map((q) => r(e(q.nazov), q.n + '×', q.rusen ? 'rušeň' : 'vozeň')).join(''), 'Zatiaľ žiadne. Rušne a vozne sa kupujú v Depe.')}
    ${zoz('Vlastné pozemky', (m.pozemky || (m.depo ? [m.depo] : [])).map((d) => `<div class="cel"><dt>${e(d.nazov || 'Vlastný pozemok')}</dt><dd>${e(d.kde)}<small>${d.o.length ? d.o.map((q) => e(q[0]) + (q[1] > 1 ? ' ' + q[1] + '×' : '')).join(', ') : 'zatiaľ prázdny pozemok'}</small></dd></div>`).join(''), 'Zatiaľ žiadne. Pozemok si kúpiš v Mojom biznise.')}
    ${m.podiely.length ? zoz('Podiely v staniciach', m.podiely.map((q) => r(e(q[0]), q[1] + ' %')).join('')) : ''}${m.sypky.length ? zoz('Sýpky', m.sypky.map((q) => r(e(q[0]), suma(q[2]), tvar(q[1], 'odvezený vlak', 'odvezené vlaky', 'odvezených vlakov'))).join('')) : ''}${(m.bane || []).length ? zoz('Zlaté bane', m.bane.map((q) => r(e(q[0]), suma(q[2]), tvar(q[1], 'odvezený vlak', 'odvezené vlaky', 'odvezených vlakov'))).join('')) : ''}${(m.priemysel || []).length ? zoz('Priemyselné podniky', m.priemysel.map((q) => r(e(q[0]), suma(q[2]), tvar(q[1], 'vlak s nákladom', 'vlaky s nákladom', 'vlakov s nákladom'))).join('')) : ''}${(m.kupele || []).length ? zoz('Kúpele', m.kupele.map((q) => r(e(q[0]), suma(q[2]), tvar(q[1], 'zaplatený vlak', 'zaplatené vlaky', 'zaplatených vlakov'))).join('')) : ''}${(m.letiska || []).length ? zoz('Letiská', m.letiska.map((q) => r(e(q[0]), suma(q[2]), tvar(q[1], 'vyplatený deň', 'vyplatené dni', 'vyplatených dní'))).join('')) : ''}${(m.stadiony || []).length ? zoz('Futbalové štadióny', m.stadiony.map((q) => r(e(q[0]), suma(q[2]), tvar(q[1], 'vyplatený zápas', 'vyplatené zápasy', 'vyplatených zápasov'))).join('')) : ''}`;
}
