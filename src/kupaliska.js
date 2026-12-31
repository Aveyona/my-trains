// Karta kúpaliska alebo aquaparku v Mojom biznise. Zisk počíta server (includes/kupaliska.php).
import { coHtml, vozbaHtml, cislaHtml, navrat, dni } from './biznis-opis.js';
import { majiteliaHtml } from './majitelia.js';
import { suma } from './misie.js';

/** čo v areáli naozaj je */
const CO = {
  besenova: 'Termálny park s vonkajšími bazénmi s hnedou minerálnou vodou, krytou halou, toboganmi a hotelmi.',
  poprad: 'Aquapark s krytou halou, vonkajšími termálnymi bazénmi a hotelmi priamo pri rieke Poprad.',
  tatry: 'Jeden z najväčších aquaparkov na Slovensku s krytou tropickou halou, bazénmi a množstvom toboganov.',
  vmeder: 'Termálne kúpalisko na Žitnom ostrove s krytými aj letnými bazénmi a toboganmi.',
  sturovo: 'Rozľahlé kúpalisko pri Dunaji s veľkými letnými bazénmi, vlnami, toboganmi a krytou plavárňou.',
  podhajska: 'Kúpalisko s veľmi slanou termálnou vodou, ktorú prirovnávajú k Mŕtvemu moru.',
  senec: 'Aquapark pri Slnečných jazerách s krytými a vonkajšími bazénmi a hotelom.',
  turteplice: 'Kúpeľný aquapark s krytou halou, vonkajšími bazénmi a toboganmi vedľa kúpeľného parku.',
  dstreda: 'Termálne kúpalisko s krytými a vonkajšími bazénmi v parku pri jazere.',
  rajteplice: 'Kúpele v antickom štýle s termálnymi bazénmi a vodným svetom v parku.',
  kubin: 'Mestský aquapark s krytým plaveckým bazénom, vodným svetom a toboganmi.',
  nzamky: 'Letné termálne kúpalisko pri rieke Nitra s plaveckým bazénom a toboganmi.',
};
const km = (n) => `${String(n).replace('.', ',')} km`, den = (d) => new Date(d + 'T12:00').toLocaleDateString('sk', { weekday: 'short', day: 'numeric', month: 'numeric' });

/** p = kúpalisko, N = stav zo servera, nas = % odmeny za iného hráča, zar = môj zárobok, kupa = tlačidlo kúpy a čo na ňu treba */
export function kupaliskoHtml(p, N, nas, esc, zar, kupa, zivy) {
  const V = p.v || [], posl = p.ja && p.d.length ? `<h4>Posledné dni</h4><ul class="sy-j">${p.d.map(([d, e]) => `<li><b>${den(d)}</b><span>vstupné a vlaky</span><em>${suma(e)}</em></li>`).join('')}</ul>` : '';
  const cis = cislaHtml([p.ja ? ['Doteraz zarobilo', suma(p.zar)] : ['Cena', suma(p.cena)], ['V bežný deň', suma(p.bezny), 'priemer za celý rok'], ['Dnešné vstupné', p.dnes ? suma(p.dnes) : 'zatvorené', p.dnes ? '' : 'otvorené od júna do septembra'], ['Najviac z vlakov za deň', suma(p.vlakx)], p.ja ? navrat(zar) : p.bezny > 0 && ['Cena sa vráti', `asi o ${dni(Math.ceil(p.cena / p.bezny))}`, 'bez vlakov, s nimi skôr']]);
  return `${p.ja ? '<p><b>Kúpalisko je tvoje.</b></p>' : ''}${coHtml(`${CO[p.id] || 'Skutočné kúpalisko.'} Od trate je ${km(p.km)}, najbližšia stanica je ${p.st}.`, esc)}${cis}${V.length || !p.ja ? majiteliaHtml(V, esc) : ''}${kupa}${posl}${vozbaHtml([['kúpajúci sa hostia', 'odkiaľkoľvek', `stanica ${p.st}`]], esc)}${zivy}
    <p>Zisk sa skladá z dvoch častí. Vstupné chodí každý deň samo, aj keď nejazdíš.${p.leto ? ' Toto kúpalisko je len letné, od októbra do mája nezarába.' : ' V lete, cez sviatky a cez víkend je vyššie.'}</p>
    <p>Druhá časť je z vlakov: za každý osobný vlak alebo rýchlik, ktorý hráč v jazde online privezie do stanice ${esc(p.st)}, dostaneš ${suma(p.vlak)}, za iného hráča ${suma(p.vlak * nas / 100)}. Jeden hráč sa ráta najviac trikrát za deň. Peniaze za predošlý deň prídu na účet samy.${p.leto ? ' Vlaky sa rátajú, len keď je otvorené.' : ''}</p>
    ${p.ja ? '' : `<p>To isté kúpalisko si môže kúpiť viac hráčov. Každý zaplatí plnú cenu a dostáva celý zisk, s nikým sa nedelí. Pri predaji sa vráti ${N.vykup} % ceny.</p>`}`;
}
