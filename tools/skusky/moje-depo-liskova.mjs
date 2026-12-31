// Letisko Lisková v Mojom biznise: upozornenie pred kúpou, potvrdenie, vlastná karta, zatvorené letisko a predaj na počítači aj na telefóne. Spúšťa ho moje-depo.mjs s LEN=liskova, server skúša letisko-liskova.php.
export async function liskova({ g, obr, kl, over, q, eur }) {
  const T = () => g.evaluate(() => document.querySelector('.bz-d').textContent.replace(/\u00a0/g, ' ')), hl = (r) => g.waitForFunction((r) => new RegExp(r).test(document.querySelector('.md-hl').textContent), r, { timeout: 5000 });
  const ukaz = (n) => g.evaluate(async (n) => { const m = MYTN.mojeDepo; m.h.hrac.profil = { ...m.h.hrac.profil, peniaze: n }; await m.karty.ma.nacitaj(['L']); m.klik('bmiesto', 'letisko|liskova'); }, n);
  const mobil = async (n) => { await g.setViewportSize({ width: 390, height: 844 }); await g.waitForTimeout(200); await g.evaluate(() => document.querySelector('.bz-d').scrollIntoView()); await obr(n); over('mobil bez vodorovného posúvania', true, await g.evaluate(() => { const e = document.querySelector('.mt-md'); return e.scrollWidth <= e.clientWidth + 1; })); await g.setViewportSize({ width: 1280, height: 800 }); };
  await g.waitForFunction(() => { const m = MYTN.mojeDepo.karty.ma.M; return m && m.hr && m.ko; });
  eur(1000); await ukaz(1000); over('bez peňazí sa kúpiť nedá', [true, true], [/Chýba ti 399 000 €/.test(await T()), await g.evaluate(() => document.querySelector('.bz-d [data-a=bkup]').disabled)]);
  eur(1e6); await ukaz(1e6); const t = await T(); over('pred kúpou je jasné, že nezarába, a vidno dotáciu a misie', [true, true, true], [/Letisko nikdy nezarába/.test(t), /2 500 € každý deň, aj keď práve nehrá/.test(t), /600 €.*700 €.*900 €/s.test(t)]); await obr('li1-pred'); await mobil('li1-mobil');
  await kl('bkup'); over('varovanie je aj v potvrdení', true, /nikdy nezarobí.*2 500 €/s.test(await g.evaluate(() => document.querySelector('.pt').textContent.replace(/\u00a0/g, ' ')))); await obr('li2-potvrd'); await kl('ano'); await hl('Prvú dotáciu'); over('zaplatené', 600000, eur());
  over('moje letisko', true, /Letisko je tvoje.*Dotácia za deň.*Misie s rogalom/s.test(await T())); await obr('li3-moje');
  Object.assign(q, { zatv: true, zar: -7500 }); await ukaz(600000); over('zatvorené', true, /ale je zatvorené.*Misie sú zamknuté.*Otvoriť za 2 500 €.*7 500 €/s.test(await T())); await obr('li4-zatvorene'); await mobil('li4-mobil'); await kl('botvor'); await hl('znova otvorené'); over('otvorené za jeden deň', 597500, eur());
  await kl('bpredaj'); await kl('ano'); await hl('predané|Predané'); over('predaj vráti 80 %', 917500, eur());
}
