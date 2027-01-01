// Spoločné nastavenia s My Trains na vlastnej adrese My Planes. Prehliadač ukladá nastavenia podľa adresy, preto si hra otvorí skrytý rámec
// so stránkou na adrese vlakov (includes/planes.php, mypl_most_stranka) a vymenované nastavenia si s ňou vymieňa správami.
// Pred štartom enginu ich prevezme (window.MYTN_PRED, najviac 1,5 s čakania), potom každú zmenu pošle späť. Bez mostíka hra beží s vlastnými.
/** cfg = MYTN_CONFIG.most { url, kluce } alebo null; okno a sklad sa dajú podstrčiť v skúške */
export function zapniMost(cfg, okno = window, sklad = okno.localStorage) {
  if (!cfg || !cfg.url || !Array.isArray(cfg.kluce)) return null;
  const P = new URL(cfg.url).origin, K = cfg.kluce, daj = (k) => { try { return sklad.getItem('mytn_' + k); } catch { return null; } }, stav = () => Object.fromEntries(K.map((k) => [k, daj(k)]));
  let ram = null, zname = null, hotovo = null, cas = 0;
  /** rozdiely oproti tomu, čo má adresa vlakov, sa pošlú tam */
  const posli = () => { if (!zname || !ram) return; const s = stav(), o = {}; let n = 0; for (const k of K) if (s[k] !== zname[k]) { o[k] = s[k]; n++; } if (!n) return; zname = s; try { ram.contentWindow.postMessage({ t: 'uloz', o }, P); } catch { /* rámec zmizol */ } };
  const koniec = () => { if (!hotovo) return; okno.clearTimeout(cas); const f = hotovo; hotovo = null; f(); };
  okno.addEventListener('message', (e) => {
    if (e.origin !== P || !ram || e.source !== ram.contentWindow || !e.data) return;
    if (e.data.t === 'most') ram.contentWindow.postMessage({ t: 'daj' }, P);
    else if (e.data.t === 'mam' && !zname) { // čo majú vlaky, platí; čo majú len lietadlá, pošle sa vlakom
      const o = e.data.o || {}; for (const k of K) if (typeof o[k] === 'string' && o[k] !== daj(k)) { try { JSON.parse(o[k]); sklad.setItem('mytn_' + k, o[k]); } catch { /* poškodená hodnota alebo plné úložisko */ } }
      zname = Object.fromEntries(K.map((k) => [k, typeof o[k] === 'string' ? o[k] : null])); koniec(); posli(); okno.setInterval(posli, 3000);
    }
  });
  okno.addEventListener('pagehide', posli); okno.document.addEventListener('visibilitychange', posli);
  return (f) => { hotovo = f; cas = okno.setTimeout(koniec, 1500); ram = okno.document.createElement('iframe'); ram.hidden = true; ram.title = 'Spoločné nastavenia'; ram.setAttribute('aria-hidden', 'true'); ram.tabIndex = -1; ram.onerror = koniec; ram.src = cfg.url; (okno.document.body || okno.document.documentElement).appendChild(ram); };
}
