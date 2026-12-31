// Karta futbalového štadióna a stávky na zápasy v Mojom biznise. Zisk, kurzy a výsledky počíta server (includes/stadiony.php, includes/stavky.php).
import { coHtml, cislaHtml, navrat } from './biznis-opis.js';
import { majiteliaHtml } from './majitelia.js';
import { suma } from './misie.js';

const TIPY = ['1', '0', '2'], den = (d) => new Date(d + 'T12:00').toLocaleDateString('sk', { weekday: 'short', day: 'numeric', month: 'numeric' }), kurz = (k) => (k / 100).toFixed(2).replace('.', ',');

/** „Žilina – Trnava“ */
const tim = (N, id) => (N.p.find((q) => q.id === id) || { m: id }).m, dvojica = (N, z) => `${tim(N, z.d)} – ${tim(N, z.h)}`, naCo = (N, z, t) => (t === '0' ? 'remíza' : 'vyhrá ' + tim(N, t === '1' ? z.d : z.h));
const druh = (z) => (z.l ? (z.kolo ? `Liga, ${z.kolo}. kolo` : 'Liga') : 'Prípravný zápas'), stav = (z) => (z.zr ? 'zrušený' : z.vys ? (z.skut ? 'skutočný výsledok' : 'výsledok vyžrebovala hra') : 'čaká sa na výsledok');
const moja = (N, z, esc) => { if (!z.moja) return ''; const [t, e, k, s, v] = z.moja; return `<small class="bz-st${s}">Tvoja stávka: ${esc(naCo(N, z, t))}, ${suma(e)}, kurz ${kurz(k)}. ${s === 1 ? `Výhra ${suma(v)}.` : s === 2 ? 'Nevyšla.' : s === 3 ? 'Vrátená.' : `Možná výhra ${suma(Math.floor(e * k / 100))}.`}</small>`; };

/** p = štadión, N = stav zo servera, akcie = tlačidlá nad zoznamom zápasov */
export function stadionHtml(p, N, esc, akcie, zar) {
  const Z = N.z.filter((z) => z.d === p.id || z.h === p.id), bud = Z.filter((z) => !z.vys && !z.zr).slice(0, 4), byv = Z.filter((z) => z.vys).slice(-4).reverse(), V = p.v || [], pc = N.vyhra;
  const r = (z, e) => `<li><b>${esc(dvojica(N, z))}</b><em>${e}</em><span>${den(z.den)} ${druh(z)}${z.d === p.id ? ', doma' : ', vonku'}${z.vys ? ', ' + stav(z) : ''}</span></li>`;
  return `${p.ja ? '<p><b>Štadión je tvoj.</b></p>' : ''}${coHtml(`Skutočný futbalový štadión pre ${p.kap.toLocaleString('sk')} divákov. Zarába za každý domáci zápas. Fanúšikov privážajú vlaky do stanice ${p.st}.`, esc)}${cislaHtml([p.ja ? ['Doteraz zarobil', suma(p.zar)] : !p.mimo && ['Cena', suma(p.cena)], ['Domáci ligový zápas', suma(p.liga)], ['Keď domáci vyhrajú', suma(p.liga * (1 + pc / 100))], ['Prípravný zápas', suma(p.pri)], p.ja ? navrat(zar) : !p.mimo && p.liga > 0 && ['Cena sa vráti', `asi po ${Math.ceil(p.cena / p.liga)} zápasoch`, 'domácich ligových']])}${V.length || !p.ja ? majiteliaHtml(V, esc) : ''}
    ${p.mimo ? '<p>Klub už v lige nehrá, preto sa štadión nepredáva. Kto ho má, dostane pri predaji celú cenu späť.</p>' : `<p>Kúp ho najneskôr deň pred zápasom do ${N.uzav}:00, inak zisk z toho zápasu nedostaneš. Peniaze prídu samy, aj keď práve nejazdíš.</p>`}
    ${p.ja || p.mimo ? '' : `<p>Ten istý štadión si môže kúpiť viac hráčov. Každý zaplatí plnú cenu a dostáva celý zisk, s nikým sa nedelí. Pri predaji sa vráti ${N.vykup} % ceny. Kto má štadión, môže stavať na zápasy.</p>`}
    ${akcie}
    ${bud.length ? `<h4>Najbližšie zápasy</h4><ul class="bz-mi">${bud.map((z) => r(z, '')).join('')}</ul>` : ''}${byv.length ? `<h4>Posledné výsledky</h4><ul class="bz-mi">${byv.map((z) => r(z, z.vys.join(' : '))).join('')}</ul>` : ''}
    <p><small>Keď sa liga nehrá, hra rozpíše prípravné zápasy a výsledok vyžrebuje. Pri ligových zápasoch zapisuje skutočný výsledok správca. Keď ho nemá do ${N.caka} dní, vyžrebuje ho hra.</small></p>`;
}

/** tip = { z zápas, t tip, eur } rozpísaná stávka alebo null */
export function stavkyHtml(N, tip, peniaze, esc) {
  const S = N.s, Z = N.z.filter((z) => z.k), byv = N.z.filter((z) => !z.k && z.moja).reverse(), max = Math.min(S.max, S.zost, Math.floor(peniaze - S.rez)), smie = S.zap && !S.dlh && N.p.some((p) => p.ja) && max >= S.min;
  const proc = !S.zap ? 'Stávky sú teraz vypnuté.' : S.dlh ? 'Kým nesplatíš pôžičku v banke, stavať nemôžeš.' : S.zost < S.min ? 'Dnes si už stavil najviac, koľko sa dá. Zajtra môžeš znova.' : max < S.min ? `Na účte ti musí po stávke ostať aspoň ${suma(S.rez)}.` : '';
  const riadok = (z) => {
    const on = tip && tip.z === z.id, i = on ? TIPY.indexOf(tip.t) : -1;
    return `<li><b>${esc(dvojica(N, z))}</b><em></em><span>${den(z.den)} ${druh(z)}</span>${z.moja ? moja(N, z, esc) : smie ? `<div class="bz-ku" role="group" aria-label="${esc(dvojica(N, z))}">${TIPY.map((t, j) => `<button type="button" data-a="btip" data-v="${z.id}|${t}" aria-pressed="${j === i}" aria-label="${esc(naCo(N, z, t))}, kurz ${kurz(z.k[j])}">${['1', 'X', '2'][j]}<b>${kurz(z.k[j])}</b></button>`).join('')}</div>${on ? `<div class="bz-sv"><label>${esc(naCo(N, z, tip.t))}, vklad v €<input type="number" inputmode="numeric" min="${S.min}" max="${max}" step="10" value="${esc(String(Math.min(max, +tip.eur || 100)))}"></label><button type="button" class="main" data-a="bstav">Staviť s kurzom ${kurz(z.k[i])}</button></div>` : ''}` : `<small>Kurzy: 1 ${kurz(z.k[0])}, X ${kurz(z.k[1])}, 2 ${kurz(z.k[2])}</small>`}</li>`;
  };
  return `<p>1 je výhra domácich, X remíza, 2 výhra hostí. Stavia sa len za herné eurá, od ${suma(S.min)} do ${suma(S.max)} na zápas. Dnes môžeš ešte staviť ${suma(S.zost)}.</p>${proc ? `<p class="zle">${proc}</p>` : ''}
    <p>Stávky sa zatvoria v deň zápasu o ${N.uzav}:00 a potom sa už nedajú zmeniť ani zrušiť. Keď sa zápas zruší alebo sa preloží o viac ako dva dni, peniaze sa vrátia.</p>
    ${Z.length ? `<ul class="bz-mi">${Z.map(riadok).join('')}</ul>` : '<p>Teraz nie je na čo staviť, ďalšie zápasy pribudnú čoskoro.</p>'}
    ${byv.length ? `<h4>Tvoje posledné stávky</h4><ul class="bz-mi">${byv.map((z) => `<li><b>${esc(dvojica(N, z))}</b><em>${z.vys ? z.vys.join(' : ') : ''}</em><span>${den(z.den)} ${druh(z)}, ${stav(z)}</span>${moja(N, z, esc)}</li>`).join('')}</ul>` : ''}
    <p><small>Kurzy sú nastavené tak, že dlhodobo si hra nechá asi ${S.marza} % zo stávok. Ber ich ako zábavu, zarobiť sa dá jazdami.</small></p>`;
}
