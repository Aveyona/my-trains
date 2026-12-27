// Hlavné menu: obrazovky, prepínanie medzi nimi a nastavenie klávesov. Hodnoty číta a mení main.js cez data-m.
import { AKCIE } from './klavesy.js';
import { ZVUKY } from './sound.js';

const seg = (k, meno, L, on) => `<div class="seg" data-m="${k}" role="group" aria-label="${meno}">${L.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(on)}">${t}</button>`).join('')}</div>`;
const pole = (meno, obsah, pod = '') => `<div class="po"><b>${meno}</b>${pod ? `<small>${pod}</small>` : ''}${obsah}</div>`;
const hlava = (t, spat = '') => `<header><button type="button" class="spat" data-spat="${spat}">‹ ${spat ? 'Späť' : 'Menu'}</button><h2>${t}</h2></header>`;

/** súpravy na výber, vlastné z depa sú prvé */
export const supMoznosti = (S, sup, esc) => { const f = (L) => L.map((q) => `<option value="${q.id}"${q === sup ? ' selected' : ''}>${esc(q.nazov)}</option>`).join(''), M = S.filter((q) => q.moj); return M.length ? `<optgroup label="Moje">${f(M)}</optgroup><optgroup label="Z ponuky hry">${f(S.filter((q) => !q.moj))}</optgroup>` : f(S); };
/** o = { esc, cfg, qual, supravy, sup, roky, pocasie, typy, hodiny, stanica, get(k, d), profil, touch, sk, vol, cela } */
export function menuHtml(o) {
  const { esc, cfg, get } = o, zap = (k, m, a, b, d = 1) => seg(k, m, [[1, a], [0, b]], get(d === 1 ? { poru: 'poruchy', udal: 'udalosti', noc: 'noc', napaj: 'napajanie', ai: 'aivlaky', start: 'start', kyv: 'kyvanie' }[k] : k, 1) ? 1 : 0);
  const nav = [['hrat', 'Hrať'], ['nast', 'Nastavenia'], ['depo', 'Depo'], ['karta', 'Karta rušňovodiča'], ['ovl', 'Ovládanie'], ['mapa', 'Mapa']];
  return `<div class="hl"><h1>My Trains</h1>
    <nav aria-label="Hlavné menu"><button type="button" data-m="back" class="ide" hidden>Pokračovať</button>${nav.map(([k, t]) => `<button type="button" data-str="${k}" data-m="${{ karta: 'karta', mapa: 'mapa', depo: 'depo' }[k] || 'n_' + k}">${t}</button>`).join('')}${o.cela ? `<button type="button" data-m="cela">Celá obrazovka${o.touch ? ' ' : ' <kbd>F11</kbd>'}</button>` : ''}<button type="button" data-m="inst" class="ins" hidden>Nainštalovať ako aplikáciu</button></nav>
    <div class="pa"><div data-m="prof">${o.profil}</div>${cfg.hrac && cfg.ucet ? `<div class="uc in"><a href="${esc(cfg.ucet.ucet)}" target="_blank" rel="noopener">Môj účet</a><a href="${esc(cfg.ucet.odhlas)}">Odhlásiť sa</a></div>` : !cfg.hrac && cfg.ucet ? `<div class="uc"><p>S účtom jazdíš online, plníš misie a máš vlastné rušne.</p><button type="button" class="hl2" data-prihlas="in">Prihlásiť sa</button><button type="button" data-prihlas="reg">Vytvoriť účet</button></div>` : ''}<p class="foot"><a href="${esc(cfg.homeUrl || '/')}">Hedlajner.sk</a> · verzia ${esc(cfg.version || '')} · mapa © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> · <button type="button" class="od" data-str="zdroje">Zdroje údajov</button>${cfg.adminUrl ? ` · <a href="${esc(cfg.adminUrl)}">Administrácia</a>` : ''}</p></div></div>
  <section data-s="hrat">${hlava('Hrať')}<p class="mt-ide" data-m="ide"></p><div class="zam" data-m="zam" hidden></div>
    <div class="rez" data-m="rezim" role="group" aria-label="Herný režim">${[['volna', 'Voľná jazda', 'Jazdíš, kam chceš. Cieľ vyberieš na mape, výhybky sa postavia samy.'], ['online', 'Jazda online', 'Osobný, nákladný, servisný vlak alebo posunovač v skutočnej premávke.'], ['riadit', 'Riadenie premávky', 'Stavíš vlakom cesty, zadržíš ich a pomáhaš hráčom.']].map(([k, t, p]) => `<button type="button" data-v="${k}"${k !== 'volna' && !cfg.hrac ? (cfg.ucet ? ' data-prihlas="reg"' : ' disabled') : ''}><strong>${t}</strong>${p}${k !== 'volna' && !cfg.hrac && cfg.ucet ? '<em>Treba účet, je zadarmo</em>' : ''}</button>`).join('')}</div>
    <p class="popis" data-m="popis"></p>
    <div class="dole"><div class="suh" data-m="suhrn"></div><button type="button" data-m="zmen" data-str="vlak">Zmeniť</button><button type="button" data-m="lock" hidden>Zamknúť a odstaviť</button><button type="button" data-m="leave" hidden>Opustiť vlak</button><button type="button" class="main" data-m="go">Jazdiť</button></div></section>
  <section data-s="vlak" class="pl">${hlava('Vlak a stanica', 'hrat')}<div class="mr">
      <div class="po sir"><b data-m="katl">Rušeň</b><div class="mt-kat" data-m="katr" role="group" aria-label="Kategória rušňov"></div><select data-m="rusen" aria-label="Rušeň"></select><p class="napt" data-m="napt" hidden></p></div>
      <label class="po"><b>Vlak</b><select data-m="supr">${supMoznosti(o.supravy, o.sup, esc)}</select></label>
      <label class="po st"><b>Začať v stanici</b><span class="find"><input type="search" data-m="st" autocomplete="off" spellcheck="false" aria-label="Hľadať stanicu" value="${esc(o.stanica)}"><span class="list" hidden></span></span></label>
      ${pole('Smer jazdy', '<div class="seg" data-m="east" role="group" aria-label="Smer jazdy"><button type="button" data-v="0">◄</button><button type="button" data-v="1">►</button></div>')}
      <div data-m="okol" class="mr sir">${pole('Denná doba', seg('hour', 'Denná doba', o.hodiny, ''))}
      <label class="po"><b>Ročné obdobie</b><select data-m="rok">${o.roky.map(([k, t]) => `<option value="${k}"${k === o.pocasie.volba.rok ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="po"><b>Počasie</b><select data-m="poc">${Object.entries(o.typy).map(([k, t]) => `<option value="${k}"${k === o.pocasie.volba.typ ? ' selected' : ''}>${t[0]}</option>`).join('')}</select></label></div></div>
    <div class="dole"><button type="button" data-m="depo2">Depo a vlastné vozidlá</button><i></i><button type="button" class="main" data-spat="hrat">Hotovo</button></div></section>
  <section data-s="nast" class="pl">${hlava('Nastavenia')}<div class="kar" role="tablist" aria-label="Nastavenia">${[['graf', 'Grafika'], ['zvuk', 'Zvuk'], ['hra', 'Hra'], ...(cfg.push ? [['upo', 'Upozornenia']] : [])].map(([k, t], i) => `<button type="button" role="tab" data-kar="${k}" aria-selected="${!i}">${t}</button>`).join('')}</div>
    <div class="mr" data-k2="graf">
      ${pole('Kvalita detailov', seg('q', 'Kvalita detailov', [...Object.entries(o.qual).map(([k, v]) => [k, v.name]), ['vl', 'Vlastná']], ''))}
      ${pole('Tiene', seg('tien', 'Tiene', [['vyp', 'Vypnuté'], ['niz', 'Nízke'], ['norm', 'Normálne']], ''), 'Normálne sú najkrajšie a ich jemnosť sa riadi kvalitou detailov. Nízke šetria grafickú kartu.')}
      ${pole('Ostrosť obrazu', seg('ostr', 'Ostrosť obrazu', [['auto', 'Automatická'], ['plna', 'Plná'], ['stredna', '80 %'], ['usporna', '60 %']], get('ostrost', 'auto')), 'Automatická sa prispôsobí rýchlosti zariadenia')}
      <label class="po"><b>Vzdialenosť generovania objektov<output data-m="dohladT"></output></b><small>Domy, stromy, stĺpy a stanice okolo vlaku</small><input type="range" min="400" max="4000" step="100" data-m="dohlad"></label>
      <label class="po"><b>Počet stromov<output data-m="stromyT"></output></b><small>Hustota lesov okolo trate</small><input type="range" min="0" max="200" step="5" data-m="stromy"></label>
      <label class="po"><b>Dohľadnosť stromov<output data-m="stromyDT"></output></b><small>Kratšia zrýchli hru na slabšom počítači, dlhšia ukáže lesy aj na vzdialených kopcoch</small><input type="range" min="0" max="7000" step="500" data-m="stromyD"></label>
      ${pole('Kývanie kabíny', zap('kyv', 'Kývanie kabíny', 'Zapnuté', 'Vypnuté'), 'Pohľad sa jemne hýbe na výhybkách, stykoch a pri trhnutí.')}
      ${pole('Noc v jazde online', zap('noc', 'Noc v jazde online', 'Ako v skutočnosti', 'Vždy deň'))}
      ${o.cela ? pole('Celá obrazovka', seg('cela2', 'Celá obrazovka', [[0, 'Vypnutá'], [1, o.touch ? 'Zapnutá' : 'Zapnutá (F11)']], 0)) : ''}</div>
    <div class="mr" data-k2="zvuk" hidden data-m="zv"><label class="po sir"><b>Celková hlasitosť</b><input type="range" min="0" max="1" step="0.05" value="${o.vol}" data-m="vol"></label>${pole('Hudba v hlavnom menu', seg('hudba', 'Hudba v hlavnom menu', [[1, 'Zapnutá'], [0, 'Vypnutá']], +get('hudba', 1)), 'Po odchode z menu stíchne, po návrate pokračuje')}${Object.entries(ZVUKY).map(([k, t]) => `<label class="po"><b>${t}</b><input type="range" min="0" max="1.5" step="0.05" value="${o.sk[k]}" data-z="${k}"></label>`).join('')}
      ${pole('Kvalita zvuku', seg('zvkv', 'Kvalita zvuku', [['auto', 'Automatická'], ['plna', 'Plná'], ['usporna', 'Úsporná']], get('zvkv', 'auto')), 'Úsporná šetrí slabší telefón, nemá dozvuky')}${pole('Slúchadlá', seg('sluch', 'Slúchadlá', [[1, 'Priestorový zvuk'], [0, 'Obyčajné stereo']], get('sluch', 0)), 'Počuť aj to, čo je za tebou')}
      ${pole('Rýchla voľba', `<div class="seg" data-m="zvpr" role="group" aria-label="Rýchla voľba"><button type="button" data-v="kabina">Tichá kabína</button><button type="button" data-v="okolie">Výrazné okolie</button></div>`, 'Nastaví posuvníky naraz')}
      <div class="snd sir"><button type="button" data-m="snd">Vyskúšať zvuk</button><i><u></u></i><span></span></div><div class="go sir"><button type="button" data-m="zvOn">Vrátiť predvolené</button><button type="button" data-m="zvOff">Všetko stlmiť</button></div></div>
    <div class="mr" data-k2="hra" hidden>
      ${pole('Poruchy rušňa', zap('poru', 'Poruchy rušňa', 'Zapnuté', 'Vypnuté'))}${pole('Spúšťanie rušňa', zap('start', 'Spúšťanie rušňa', 'Celý postup', 'Pripravený rušeň'), 'Vo voľnej jazde')}
      ${pole('Ostatné vlaky', zap('ai', 'Ostatné vlaky', 'Podľa poriadku', 'Vypnuté'), 'Vo voľnej jazde')}${pole('Misie a udalosti počas jazdy', zap('udal', 'Misie a udalosti počas jazdy', 'Zapnuté', 'Vypnuté'), 'V jazde online')}
      ${pole('Elektrické rušne', zap('napaj', 'Elektrické rušne', 'Len pod trolejom', 'Jazdia všade'))}</div>
    <div class="mr" data-k2="upo" data-m="upo" hidden></div>
    <div class="dole" data-dole="graf"><span>Zmeny vidíš hneď v pozadí.</span><button type="button" data-m="grafOn">Vrátiť predvolené</button></div></section>
  <section data-s="ovl" class="pl">${hlava('Ovládanie')}<div class="mr"${o.touch ? '' : ' hidden'}>${pole('Páky na dotykovom displeji', seg('paky', 'Strana pák', [['lp', 'Brzda vľavo, ťah vpravo'], ['pl', 'Ťah vľavo, brzda vpravo']], get('paky', 'lp')))}${pole('Veľkosť pák', seg('pakyV', 'Veľkosť pák', [['0.85', 'Malé'], ['1', 'Stredné'], ['1.2', 'Veľké']], get('pakyV', '1')))}${pole('Celá obrazovka v jazde na telefóne', seg('telcela', 'Celá obrazovka v jazde na telefóne', [[1, 'Zapne sa sama'], [0, 'Len ručne']], +get('telcela', 1)))}</div>${o.touch ? '<ul class="zdr"><li>Páky: potiahni alebo ťukni na stupnicu.</li><li>Výhľad: potiahnutím sa rozhliadneš, dvoma prstami priblížiš.</li><li>Pri pákach sú rýchlobrzda, smer, pohľad a húkačka. Húkačku drž.</li><li>Tri bodky vpravo hore: svetlá, stierače, vysielačka, chôdza a ostatné.</li><li>Mapka: ťuknutím sa zväčší.</li></ul>' : ''}
    <p class="popis">${o.touch ? 'S pripojenou klávesnicou platia tieto klávesy. ' : ''}Klikni na kláves a stlač nový. Esc zmenu zruší, Delete kláves odoberie. Myšou sa rozhliadaš a ovládaš prvky v kabíne, kolieskom pridávaš ťah a brzdíš, Ctrl a koliesko približuje. Stále platí Esc = menu, F1 = pomoc, F11 = celá obrazovka.</p>
    <div data-m="klav"></div><div class="dole"><span data-m="klavT" role="status"></span><button type="button" data-m="klavOn">Vrátiť predvolené</button></div></section>
  <section data-s="inst" class="pl">${hlava('Nainštalovať ako aplikáciu')}<p class="popis">Hra sa bude otvárať vo vlastnom okne z ikony, ako iné programy. Na hranie treba naďalej internet.</p><ol class="zdr" data-m="instK"></ol></section>
  <section data-s="zdroje" class="pl">${hlava('Zdroje údajov')}<ul class="zdr"><li>Koľaje a stanice: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">prispievatelia OpenStreetMap</a></li><li>Krajina: <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a>, © OpenMapTiles</li><li>Výšky terénu: <a href="https://mapterhorn.com/attribution" target="_blank" rel="noopener">© Mapterhorn</a></li><li>Polia: <a href="https://esa-worldcover.org" target="_blank" rel="noopener">ESA WorldCover 2021</a>, © ESA WorldCover, upravené údaje Copernicus Sentinel</li><li>Hranice polí a plodiny: Pôdohospodárska platobná agentúra, Hranice užívania 2026 (CC0)</li><li>Druhy stromov v lesoch: <a href="https://www.enviroportal.sk/atlas-krajiny-sr" target="_blank" rel="noopener">Atlas krajiny SR</a>, © SAŽP, CC BY 4.0, upravené</li><li>Počasie: <a href="https://open-meteo.com" target="_blank" rel="noopener">Open-Meteo</a></li><li>Výšky a tvary budov, stromy: <a href="https://www.geoportal.sk/en/zbgis/als/" target="_blank" rel="noopener">letecké laserové skenovanie</a>, © ÚGKK SR; farby striech: Ortofotomozaika SR, © GKÚ Bratislava, NLC; oboje <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>, upravené</li></ul></section>`;
}

/** zoznam klávesov: v menu tlačidlá na zmenu, v pomoci (F1) len text */
export const klavHtml = (kl, zmena) => AKCIE.map(([n, L]) => `<div class="kls"><h3>${n}</h3>${L.map(([id, t]) => `<div class="klr"><span>${t}</span>${zmena ? [0, 1].map((i) => `<button type="button" data-kl="${id}" data-i="${i}" aria-label="${t}, ${i ? 'druhý' : 'prvý'} kláves">${kl.meno(kl.K[id][i]) || '+'}</button>`).join('') : `<kbd>${kl.popis(id) || '–'}</kbd>`}</div>`).join('')}</div>`).join('');

export class Menu {
  /** h = { kl, otvorKartu(), zavriKartu(), jeKarta(), zmena(stránka) } */
  constructor(el, h) {
    this.el = el; this.h = h; this.str = ''; this.chyta = null;
    el.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b || !el.contains(b)) return; if (b.dataset.spat !== undefined) return this.otvor(b.dataset.spat); if (b.dataset.kar) return this.karta(b.dataset.kar); if (b.dataset.kl) return this.chyt(b); if (b.dataset.str && !/^(karta|mapa|depo)$/.test(b.dataset.str)) this.otvor(b.dataset.str); });
    addEventListener('keydown', (e) => { if (!this.chyta || el.hidden) return; e.preventDefault(); e.stopImmediatePropagation(); const { id, i } = this.chyta; if (e.code === 'Escape') return this.chyt(null); const r = h.kl.nastav(id, i, /^(Delete|Backspace)$/.test(e.code) ? '' : e.code); if (r.chyba) return this.pis(r.chyba); this.chyta = null; this.klav(); this.pis(r.vzal ? `Kláves si vzal akcii „${r.vzal}“.` : 'Uložené.'); const n = el.querySelector(`[data-kl="${id}"][data-i="${i}"]`); if (n) n.focus({ preventScroll: true }); }, true);
    this.q('klavOn').onclick = () => { h.kl.predvolene(); this.chyta = null; this.klav(); this.pis('Klávesy sú predvolené.'); }; this.klav(); this.otvor('');
  }
  q(k) { return this.el.querySelector(`[data-m="${k}"]`); }
  pis(t) { this.q('klavT').textContent = t; }
  klav() { this.q('klav').innerHTML = klavHtml(this.h.kl, true); }
  chyt(b) { this.klav(); if (!b || (this.chyta && this.chyta.id === b.dataset.kl && this.chyta.i === +b.dataset.i)) { this.chyta = null; this.pis(''); return; } this.chyta = { id: b.dataset.kl, i: +b.dataset.i }; const n = this.el.querySelector(`[data-kl="${b.dataset.kl}"][data-i="${b.dataset.i}"]`); n.textContent = '…'; n.classList.add('caka'); n.focus({ preventScroll: true }); this.pis('Stlač nový kláves.'); }
  karta(k) { this.el.querySelectorAll('[data-kar]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.kar === k))); this.el.querySelectorAll('[data-k2]').forEach((b) => { b.hidden = b.dataset.k2 !== k; }); this.el.querySelector('[data-dole=graf]').hidden = k !== 'graf'; if (k === 'upo' && this.h.upo) this.h.upo(); }
  /** '' = úvod: na počítači vidno aj Hrať, na mobile len zoznam ponúk */
  otvor(s) {
    if (this.chyta) this.chyt(null); this.str = s; if (s !== 'karta') this.h.zavriKartu(); this.el.dataset.str = s; const v = s || 'hrat'; this.el.querySelectorAll('section').forEach((e) => { e.classList.toggle('on', e.dataset.s === v); if (e.dataset.s === v) e.scrollTop = 0; });
    this.el.querySelectorAll('nav [data-str]').forEach((b) => { if (b.dataset.str === (v === 'vlak' ? 'hrat' : v)) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); if (this.h.zmena) this.h.zmena(s);
  }
}

/** celá obrazovka; Esc v nej ostáva hre, ak to prehliadač dovolí */
export const cela = {
  da: () => !!(document.fullscreenEnabled || document.webkitFullscreenEnabled), je: () => !!(document.fullscreenElement || document.webkitFullscreenElement),
  async prepni(on = !cela.je()) { try { if (!on) { if (cela.je()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; } const e = document.documentElement; await (e.requestFullscreen ? e.requestFullscreen({ navigationUI: 'hide' }) : e.webkitRequestFullscreen()); if (navigator.keyboard && navigator.keyboard.lock) await navigator.keyboard.lock(['Escape']); } catch (e) { /* prehliadač nedovolil */ } },
};
