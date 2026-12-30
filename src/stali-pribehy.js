// Príbehy stálych cestujúcich. Každý má štyri kroky; server si pamätá, kde hráč skončil (includes/stali.php, počet krokov aj úlohy musia sedieť).
// Rozhovor = zoznam replík { t: text, v: [[odpoveď hráča, reakcia, body alebo číslo voľby]] }, ide po poradí. Krok s uloha sa robí medzi rozhovormi.
// D = čísla z doterajších krokov: študentka počet správnych odpovedí, hudobník zvolené verše.
const REFREN = [['Koľaj za koľajou, domov ma vez,', 'Vlak ide pomaly, nikam sa neponáhľam,'], ['za oknom svieti posledná z hviezd.', 'v každej stanici na teba mávam.']];
export const VERSE = REFREN;
const ot = (t, v) => ({ t, v });
const TAK = [['Pokračujte', '']];

export const STALI = {
  ema: {
    meno: 'študentka Ema', koho: 'študentku Emu', zena: true, stary: false, kroky: [
      { r: () => [ot('Dobrý deň, prepáčte, vy sa vo vlakoch vyznáte? Som Ema, učím sa na skúšku z návestidiel a už sa mi pletú všetky farby.', [['Samozrejme, pomôžem', 'To ma zachránite!'], ['Skúsme to spolu', 'Výborne, dvaja sú viac ako jeden.']]),
        ot('Prvá otázka: na návestidle svieti jedno žlté svetlo. Čo to znamená?', [['Výstraha, ďalšie môže byť Stoj', 'Áno! Treba sa pripraviť na zastavenie.', 1], ['Voľno, môže zrýchliť', 'Hm, v skriptách je Výstraha. Ďalšie návestidlo môže zakazovať jazdu.', 0], ['Pokazené svetlo', 'To by sa mi hodilo, ale nie. Je to Výstraha.', 0]]),
        ot('A keď svieti jedno zelené?', [['Stoj', 'Nie, Stoj je červené. Zelené je Voľno, to by som mala vedieť aj ja.', 0], ['Voľno', 'Správne, Voľno. Toto si už zapamätám.', 1]]), ot('Ďakujem vám! Do školy jazdím vlakom, určite sa ešte stretneme.', [['Držím palce', '']])] },
      { r: () => [ot('Jé, to ste vy! Pokročila som na svetlá pre posun a už zase tápem.', [['Tak sa pýtajte', 'Dobre, ale nesmejte sa.']]),
        ot('Čo znamená modré svetlo na návestidle?', [['Posun zakázaný', 'Presne tak, modrá posunu nedovolí ísť.', 1], ['Posun dovolený', 'Naopak, modré je Posun zakázaný. Dovolený je biele svetlo.', 0]]),
        ot('A keď na hlavnom návestidle kmitá biele svetlo?', [['Výhybka je pokazená', 'Nie, je to privolávacia návesť. Ide sa opatrne podľa toho, kam rušňovodič vidí.', 0], ['Privolávacia návesť', 'Áno, ide sa pomaly a opatrne, podľa rozhľadu.', 1]]), ot('Skúška je už o pár dní. Mama mi zakázala hovoriť o návestidlách pri večeri.', [['Zvládnete to', '']])] },
      { r: () => [ot('Zajtra je to tu! V noci sa mi snívalo, že som semafor.', [['Ešte jedno kolo?', 'Áno, posledné. Tie najťažšie.']]),
        ot('Na návestidle svietia dve žlté svetlá pod sebou. Čo povie rušňovodič?', [['Rýchlosť 40 km/h a Výstraha', 'Áno! Spodné obmedzuje rýchlosť, horné varuje pred ďalším návestidlom.', 1], ['Dvojitá Výstraha', 'Taká nie je. Je to rýchlosť 40 km/h a Výstraha.', 0]]),
        ot('A čo ak žlté svetlo pomaly bliká?', [['Očakávaj rýchlosť 40 km/h', 'Správne, pri ďalšom návestidle pôjde štyridsiatkou.', 1], ['Stoj', 'Nie, to je očakávaj rýchlosť 40 km/h. Stoj je vždy červené.', 0]]), ot('Dobre. Teraz zavriem skriptá a budem pozerať z okna. Ďakujem!', [['Veľa šťastia zajtra', '']])] },
      { r: (D) => { const b = D.reduce((a, x) => a + x, 0); return [ot('Hľadala som vás! Mám po skúške!', [['A ako to dopadlo?', '']]), ot(b >= 5 ? 'Za výbornú! Skúšajúci sa pýtal práve na dve žlté a ja som vám v duchu poďakovala.' : b >= 3 ? 'Dvojka! Na jednej otázke som sa zasekla, ale zvyšok som vysypala z rukáva.' : 'Prešla som na druhý pokus. Niektoré odpovede sme si pomýlili obaja, ale zato si ich už nikdy nezabudnem!', [['Gratulujem', 'Ďakujem. Bez vás by som to vzdala.']]), ot('Od leta idem na prax k výpravcovi. Keď niekedy uvidíte na nástupišti mladú výpravkyňu, zamávajte mi.', [['Určite zamávam', '']])]; } },
    ] },
  jozef: {
    meno: 'dedko Jozef', koho: 'dedka Jozefa', zena: false, stary: true, kroky: [
      { r: () => [ot('Sadnite si ku mne, mladosť. Ja som Jozef. Na tejto trati som kedysi jazdil na pare.', [['Boli ste rušňovodič?', 'Bol. A vedľa mňa Štefan, najlepší kurič na svete.'], ['To muselo byť krásne', 'Bolo. A horúco. Kuril nám Štefan, najlepší kurič na svete.']]), ot('Keď paru zrušili, Štefan sa odsťahoval a stratili sme sa. Vraj stále rád jazdí vlakom, ale ja už celý vlak neprejdem.', [['Popýtam sa ľudí', 'To by ste urobili? Volá sa Štefan a stále nosí kuričskú čiapku.']]), ot('Pýtajte sa hocikoho, v hociktorom vlaku. Kurič sa nestratí, po ňom ostáva sadza a dobrá nálada.', [['Nájdem ho', '']])] },
      { uloha: 'pytaj', n: 3 },
      { r: () => [ot('Tak čo, nesiete mi nejakú správu?', [['Štefan žije a jazdí vlakom', 'Naozaj? Počkajte, musím si utrieť okuliare.']]), ot('A čo o ňom hovorili?', [['Má záhradu pri trati', 'Vždy sadil rajčiny. Aj na tendri raz jednu dopestoval!'], ['Stále nosí tú čiapku', 'Tú som mu daroval ja, keď sme spolu odjazdili prvý rok.']]), ot('Napíšem mu list a vy ste mi dali odvahu. Keď odpíše, hneď vám to poviem.', [['Teším sa', '']])] },
      { r: () => [ot('Poďte sem, poďte! Hádajte, kto mi zavolal.', [['Štefan?', 'Štefan! Hneď ma vynadal, že som sa neozval skôr.']]), ot('Včera sme sa stretli na stanici. Dve hodiny sme sedeli na lavičke a hádali sa, či sme v zime meškali pre sneh alebo pre jeho kávu.', [['A pre čo to bolo?', 'Pre kávu, samozrejme. Ale to mu nehovorte.'], ['Hlavne, že ste sa našli', 'Hlavne to. Zvyšok bol aj tak pre jeho kávu.']]), ot('Odteraz jazdíme každú stredu spolu. Ďakujem vám. Dobrý kurič sa dá nájsť, ale dobrý človek vo vlaku, to je vzácnosť.', [['Šťastnú cestu obom', '']])] },
    ] },
  matej: {
    meno: 'hudobník Matej', koho: 'hudobníka Mateja', zena: false, stary: false, kroky: [
      { r: () => [ot('Ťu-du-dum, ťu-du-dum… Prepáčte, ja si len pospevujem. Som Matej a píšem pesničku o vlaku. Chýba mi refrén.', [['A o čom má byť?', 'O ceste domov. Teda, ak ma niekto nakopne.']]), ot('Mám dva začiatky a neviem sa rozhodnúť. Ktorý sa vám páči viac?', REFREN[0].map((t, i) => [`„${t}“`, i ? 'Pokojná, áno. Taká na dlhý večer.' : 'To má ťah! Presne ako rozjazd zo stanice.', i])), ot('Zapíšem si to na cestovný lístok, iný papier nemám. Keď vás zase stretnem, budem mať ďalší kúsok.', [['Budem počúvať', '']])] },
      { r: (D) => [ot('Vy! Vďaka vám mám prvý riadok. Pamätáte?', [[`„${REFREN[0][D[0] || 0]}“`, 'Presne ten! Nejde mi z hlavy.']]), ot('Lenže čo potom? Skúste vybrať druhý riadok.', REFREN[1].map((t, i) => [`„${t}“`, i ? 'To je milé. Trochu clivé, ale milé.' : 'Pri tom mám zimomriavky.', i])), ot('Teraz ešte rytmus. Ten sa vo vlaku hľadá sám, stačí počúvať kolesá.', [['Tak počúvajte', '']])] },
      { r: () => [ot('Počujete ich? Kolesá. Skúšam podľa nich hrať, ale neviem, ako rýchlo.', [['Ako rýchlik', 'Dobre, nech to letí!', 1], ['Ako osobný vlak', 'Áno, nech má človek čas pozerať z okna.', 0]]), ot('Mám všetko. Nabudúce beriem gitaru a zahrám to rovno vo vozni. Len dúfam, že sprievodca má rád hudbu.', [['Prídem si vypočuť', '']])] },
      { r: (D) => [ot('Ste tu! Gitaru mám, hlas mám, trému mám. Môžem?', [['Hrajte!', '', 0, 'hraj']]), ot(`♪ ${REFREN[0][D[0] || 0]}<br>♪ ${REFREN[1][D[1] || 0]}`, [['Zatlieskať', 'Tlieska celý vozeň! Aj pani s nákupom.']]), ot('Pesnička je z polovice vaša. Keď ju raz budú hrať v rádiu, budem hovoriť, že vznikla vo vlaku.', [['Bola krásna', '']])] },
    ] },
  hana: {
    meno: 'milovníčka železníc Hana', koho: 'milovníčku železníc Hanu', zena: true, stary: null, kroky: [
      { r: () => [ot('Pst, počujete ten zvuk pod nami? Krása. Som Hana, fotím rušne. Mám celý album, len tri strany sú prázdne.', [['Čo na nich chýba?', 'Elektrický rušeň, dieselový rušeň a motorová jednotka. Všetky v jazde!']]), ot('Ja mám aparát v oprave. Neodfotili by ste mi ich? Stačí sa z vlaku, v ktorom sa veziete, pozrieť zvonku.', [['Odfotím vám ich', 'Ste poklad! Každý vlak má iný rušeň, tak ich striedajte.']])] },
      { uloha: 'fotka', n: 3 },
      { r: () => [ot('Máte tie fotky? Ukážte, ukážte!', [['Tu sú všetky tri', 'Páni! Tá dieselová má presne ten správny dym.']]), ot('Viete, čo je na fotke vlaku najťažšie?', [['Stihnúť to', 'Presne! Vlak nepočká, ani keď ho pekne poprosíte.'], ['Svetlo', 'Vidím, že sa vyznáte. Svetlo je polovica fotky.']]), ot('Pošlem ich na výstavu do knižnice. A viete čo? Pošlem ich pod naším spoločným menom.', [['To je veľká česť', '']])] },
      { r: () => [ot('Mám novinky! Naša výstava sa otvorila a prišlo päťdesiat ľudí. Teda štyridsaťdeväť a jeden pes.', [['A čo sa páčilo najviac?', 'Motorová jednotka. Pes na ňu dokonca zavrtel chvostom.']]), ot('Riaditeľka chce na jar ďalšiu, tentoraz o staniciach. Aparát mám už opravený, ale poradcu by som ešte potrebovala.', [['Kedykoľvek', 'Beriem vás za slovo.']]), ot('Posledná strana v albume je vaša. Napísala som tam: Kto cestuje s otvorenými očami, nikdy nemešká.', [['Ďakujem', '']])] },
    ] },
};
/** čo cestujúci povedia o Štefanovi: prvý, druhý a tretí opýtaný */
export const STEFAN = ['Štefan v kuričskej čiapke? Toho som videl{|a} minulý týždeň, ponúkal ľuďom rajčiny.', 'Áno, ten pán má záhradu hneď pri trati. Máva každému vlaku.', 'Štefana poznám, to je môj sused! Tu máte jeho adresu, bude mať veľkú radosť.'];
export const FOTKY = { e: 'elektrický rušeň', d: 'dieselový rušeň', j: 'motorová jednotka' };
