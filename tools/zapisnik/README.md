# Zápisník v kabínach

Miesto papiera s trasou v každej kabíne je v `src/zapisnik-miesta.js`. Po novom vozidle alebo zmene pultu (treba zostavenú hru):

1. `node tools/zapisnik/miesta.mjs 350,840 von.json` nájde voľné rovné miesto, prednosť má nakreslený papier. `TESNE=1` dovolí menší odstup od gombíkov.
2. `node tools/zapisnik/miesta.mjs zapis von1.json von2.json` zapíše **celú** tabuľku, preto treba výstupy pre všetky vozidlá. Jedno vozidlo je jednoduchšie dopísať ručne. Riadky s poznámkou `// ručne` ostanú.
3. `node tools/zapisnik/prehlad.mjs priečinok 350,840` odfotí kabíny, vždy si ich pozri. Naraz spúšťať najviac tri, inak dôjde pamäť.

Vozidlo s dvomi stanovišťami dostane druhý papier zrkadlovo otočený, preto miesto musí byť aj tam (nie napríklad debna len na jednej strane).

Noviny (`src/noviny.js`, miesta v `src/noviny-miesta.js`) majú rovnaký postup, len s premennou `NOVINY=1` pred príkazmi: nehľadajú papier, vyhnú sa zápisníku a stredu výhľadu. `TESNE=1 VOLNE=1` pomôže v tesnej kabíne, tam vždy pozri snímku. `SIROKO=1` hľadá na sedadle pomocníka. Drezina a elektráreň noviny položené nemajú, tam sú vo Funkciách vlaku.
