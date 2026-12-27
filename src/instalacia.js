// Inštalácia hry ako aplikácie: posledná položka hlavného menu. Kde to prehliadač vie, otvorí jeho okno na inštaláciu, inde ukáže krátky návod.
// Ponuku prehliadača (beforeinstallprompt) zachytí už stránka v includes/page.php do window.MYTN_INST, lebo môže prísť skôr, ako sa načíta hra.
export const jeAplikacia = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

/** kroky ručnej inštalácie podľa prehliadača */
export function navod(ua = navigator.userAgent, dotyk = navigator.maxTouchPoints > 1) {
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && dotyk), and = /Android/.test(ua);
  if (ios) return ['Ťukni na tlačidlo Zdieľať (štvorček so šípkou nahor).', 'Vyber Pridať na plochu.', 'Potvrď Pridať. Ikona My Trains sa objaví na ploche.'];
  if (/Firefox\//.test(ua)) return and ? ['Ťukni na ponuku s tromi bodkami.', 'Vyber Pridať na plochu alebo Inštalovať.'] : ['Firefox v počítači nemusí inštaláciu stránok ponúkať.', 'Otvor hru v prehliadači Chrome alebo Edge a zvoľ túto položku znova.'];
  if (/Edg\//.test(ua)) return ['Otvor ponuku s tromi bodkami vpravo hore.', 'Vyber Aplikácie a potom Nainštalovať túto lokalitu ako aplikáciu.', 'Ak tam táto možnosť nie je, hru už máš nainštalovanú. Nájdeš ju medzi aplikáciami.'];
  if (/Chrome\//.test(ua)) return and ? ['Ťukni na ponuku s tromi bodkami vpravo hore.', 'Vyber Pridať na plochu a potom Inštalovať.', 'Ak tam táto možnosť nie je, hru už máš nainštalovanú.'] : ['Klikni na ikonu inštalácie vpravo v riadku s adresou.', 'Ak tam nie je, otvor ponuku s tromi bodkami, vyber Prenášať, uložiť a zdieľať a potom Inštalovať stránku ako aplikáciu.', 'Ak namiesto inštalácie vidíš Otvoriť v aplikácii, hru už máš nainštalovanú.'];
  if (/Macintosh/.test(ua) && /Safari\//.test(ua)) return ['V hornej lište otvor ponuku Súbor.', 'Vyber Pridať do Docku a potvrď Pridať.'];
  return ['Otvor ponuku prehliadača.', 'Vyber inštaláciu stránky ako aplikácie alebo pridanie na plochu.'];
}

/** h = { b: tlačidlo v menu, kroky: zoznam v návode, otvor() → ukáže návod, toast(text, druh) } */
export function instalacia(h) {
  const W = window.MYTN_INST = window.MYTN_INST || {}, ukaz = () => { h.b.hidden = jeAplikacia() || !!W.hotovo; };
  h.kroky.innerHTML = navod().map((t) => `<li>${t}</li>`).join(''); ukaz();
  h.b.onclick = async () => {
    const e = W.e; if (!e) return h.otvor(); W.e = null; // ponuka prehliadača sa dá použiť len raz, potom pošle novú
    try { await e.prompt(); } catch (x) { h.otvor(); }
  };
  addEventListener('appinstalled', () => { W.hotovo = 1; W.e = null; ukaz(); h.toast('<b>Hra je nainštalovaná.</b> My Trains nájdeš medzi aplikáciami.', 'ok'); });
}
