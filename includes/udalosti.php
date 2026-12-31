<?php
/**
 * My Trains: mimoriadne udalosti počas online jazdy (drogy, terorista, výtržník, pôrod…). Hra ohlási začiatok aj koniec,
 * server stráži najkratší čas, polohu a odstup medzi odmenami a pripíše odmenu. Texty sú v src/udalosti.js.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** udalosť => array( XP, €, body, najmenej sekúnd od prijatia po vyriešenie ) */
const MYTN_UDALOSTI = array(
	'drogy'     => array( 200, 600, 30, 50 ),
	'hrozba'    => array( 400, 1200, 60, 60 ),
	'vytrznik'  => array( 120, 350, 20, 40 ),
	'zlodej'    => array( 140, 400, 20, 45 ),
	'ciernyp'   => array( 110, 320, 18, 38 ),
	'dieta'     => array( 140, 300, 25, 35 ),
	'porod'     => array( 260, 700, 40, 50 ),
	'infarkt'   => array( 220, 600, 35, 45 ),
	'dym'       => array( 230, 650, 35, 45 ),
	'zachranna' => array( 90, 250, 15, 24 ),
	'vip'       => array( 150, 450, 25, 40 ),
	'pasovane'  => array( 230, 700, 35, 55 ),
	'unik'      => array( 260, 800, 40, 60 ),
	'vozne'     => array( 160, 450, 25, 40 ),
	'uviaznute' => array( 90, 250, 20, 14 ), // zastavenie pred autom na priecestí, src/nehody.js
	'cata'      => array( 70, 180, 15, 12 ), // pomalá jazda a húkanie pri pracovnej čate, src/cata-trat.js
	'strom'      => array( 180, 500, 30, 50 ), // úlohy na trati, src/trat-ulohy.js
	'priecestie' => array( 110, 300, 20, 25 ),
	'vyluka'     => array( 110, 300, 20, 60 ),
	'clovek'     => array( 180, 500, 30, 20 ), // úlohy misií podľa skutočných udalostí, data/misie-skutocne.json
	'lavina'     => array( 180, 500, 30, 50 ),
	'kamene'     => array( 180, 500, 30, 50 ),
	'uzovka'     => array( 180, 500, 30, 50 ),
	'medved'     => array( 180, 500, 30, 15 ),
	'zavprud'    => array( 60, 0, 15, 15 ), // priecestie v misii Závory bez prúdu, autá zastavuje Domino
	'utek'       => array( 180, 500, 30, 40 ),
	'dymrus'     => array( 180, 500, 30, 45 ),
	'iskry'      => array( 180, 500, 30, 45 ),
	// pôvodné bočné misie, odmeny rovnaké ako v MYTN_BOCNE
	'presne'    => array( 60, 150, 15, 20 ),
	'balik'     => array( 90, 250, 20, 28 ),
	'lekar'     => array( 70, 200, 15, 45 ),
	'plynulo'   => array( 80, 200, 20, 20 ),
	// bočné misie cez vysielačku, src/radio-misie.js
	'koncove'   => array( 60, 150, 15, 10 ),
	'burka'     => array( 90, 250, 20, 90 ),
	'zavory'    => array( 70, 200, 15, 8 ),
	'rychlik'   => array( 80, 250, 20, 45 ),
	'kolega'    => array( 80, 200, 20, 20 ),
	'signal'    => array( 60, 150, 15, 60 ),
	'bezradia'  => array( 90, 250, 20, 8 ),
	'pes'       => array( 70, 150, 15, 12 ),
	'foto'      => array( 60, 150, 15, 15 ),
	'klud'      => array( 70, 200, 15, 80 ),
	// misie z Handlovej, src/handlova.js
	'pramen1'   => array( 80, 0, 20, 15 ),
	'pramen2'   => array( 80, 0, 20, 15 ),
	'pramen3'   => array( 80, 0, 20, 15 ),
	'pramen4'   => array( 80, 0, 20, 15 ),
	'pramen5'   => array( 80, 0, 20, 15 ),
	'nosnik'    => array( 80, 0, 20, 90 ), // 42 m nosník v oblúkoch, data/misie-kysak.json
	'mosttest'  => array( 80, 0, 20, 90 ), // skúška mosta pri Kysaku, data/misie-kysak.json
	'mostdiel1' => array( 80, 0, 20, 15 ), // Traťové dielne Rampová, data/misie-rampova.json
	'mostdiel2' => array( 80, 0, 20, 15 ),
	'mostdiel3' => array( 80, 0, 20, 15 ),
	'stoz1'     => array( 80, 0, 20, 15 ),
	'stoz2'     => array( 80, 0, 20, 15 ),
	'stoz3'     => array( 80, 0, 20, 15 ),
	'podbitie'  => array( 80, 0, 20, 90 ),
	'setrit'    => array( 80, 0, 20, 60 ), // slabá meniareň Kráľova Lehota, data/misie-menaren.json
	'krpomaly'  => array( 80, 0, 20, 30 ), // provizórne opravená koľaj pred Krompachmi, data/misie-krompachy.json
	'ladvyp1'   => array( 80, 0, 20, 10 ), // falošný výpravca a lampáš, data/misie-ladce.json
	'ladvyp2'   => array( 80, 0, 20, 10 ),
	'ladlamp'   => array( 80, 0, 20, 40 ),
	'potichu'   => array( 80, 0, 20, 50 ), // rušeň bez svetiel, data/misie-depa-trencin.json, src/potichu.js
	'drotvoz'   => array( 80, 0, 20, 50 ), // drôt odvíjaný krokom pred cieľom, data/misie-elektrina.json, src/elektrina.js
	'turteplo'  => array( 80, 0, 20, 60 ), // tlejúce piliny, data/misie-turany.json
	'trzdvih'  => array( 80, 0, 20, 5 ), // opravovňa vozňov v Trnave, data/misie-trnava.json
	'trpodv'   => array( 80, 0, 20, 5 ), // opravovňa vozňov v Trnave, data/misie-trnava.json
	'trspust'  => array( 80, 0, 20, 5 ), // opravovňa vozňov v Trnave, data/misie-trnava.json
	'trkap1'   => array( 80, 0, 20, 30 ), // opravovňa vozňov v Trnave, data/misie-trnava.json
	'trkap2'   => array( 80, 0, 20, 20 ), // opravovňa vozňov v Trnave, data/misie-trnava.json
	'svpriec'   => array( 80, 0, 20, 15 ), // vlečka cez hlavnú cestu, data/misie-svit.json
	'ctpostrk'  => array( 80, 0, 20, 60 ), // postrk do kopca, lampa, krmelec a dispečeri, data/misie-cukrovar.json
	'ctlampa'   => array( 80, 0, 20, 40 ),
	'ctdiviak'  => array( 80, 0, 20, 20 ),
	'ctdisp'    => array( 80, 0, 20, 5 ),
	'kosvyk'    => array( 80, 0, 20, 15 ), // výkoľajka pred starou stanicou, data/misie-kostolany.json
	'lozisko'   => array( 80, 0, 20, 60 ), // horúce ložisko, data/misie-kosice-nakladna.json
	'zrkadlo'   => array( 80, 0, 20, 60 ), // zrkadlo na povrazoch, data/misie-kosice-nakladna.json
	'zvaha1'    => array( 80, 0, 20, 40 ), // ľahký vlak predstiera plnú váhu, data/misie-zilina.json
	'zvaha2'    => array( 80, 0, 20, 40 ),
	'zvyh1'     => array( 80, 0, 20, 4 ),
	'zvyh2'     => array( 80, 0, 20, 4 ),
	'zvyh3'     => array( 80, 0, 20, 4 ),
	'zsklad'    => array( 80, 0, 20, 30 ), // vozne sa tlačia na skládku uhlia
	'vrucisla'  => array( 80, 0, 20, 45 ), // opravovne vo Vrútkach, data/misie-opravovne.json
	'vruspanok' => array( 80, 0, 20, 90 ),
	'vrupomaly' => array( 80, 0, 20, 100 ),
	'vruskuska' => array( 80, 0, 20, 60 ),
	'vrubrzda'  => array( 80, 0, 20, 20 ),
	'nvoda1'    => array( 80, 0, 20, 10 ), // Nové Mesto nad Váhom, src/nove-mesto.js
	'nvoda2'    => array( 80, 0, 20, 10 ),
	'nvoda3'    => array( 80, 0, 20, 10 ),
	'nnavnada'  => array( 80, 0, 20, 60 ),
	'nklici'    => array( 80, 0, 20, 30 ),
	'nprevys'   => array( 80, 0, 20, 60 ),
	'npravdy'   => array( 80, 0, 20, 8 ),
	'nfot1'     => array( 80, 0, 20, 3 ),
	'nfot2'     => array( 80, 0, 20, 3 ),
	'nfot3'     => array( 80, 0, 20, 3 ),
	'npena'     => array( 80, 0, 20, 60 ),
	'hrvaha'    => array( 80, 0, 20, 20 ), // koľajová váha pred terminálom, data/misie-hricov.json
	'hrhladko'  => array( 80, 0, 20, 60 ), // hladká jazda s nádobou pod ventilom
	'pstpocet'  => array( 80, 0, 20, 15 ), // strojársky areál Považská Bystrica, data/misie-strojarne.json
	'pstsvetlo' => array( 80, 0, 20, 10 ),
	'pstzel1'   => array( 80, 0, 20, 20 ),
	'pstzel2'   => array( 80, 0, 20, 20 ),
	'pstlist'   => array( 80, 0, 20, 15 ),
	'pstrych1'  => array( 80, 0, 20, 60 ),
	'pstrych2'  => array( 80, 0, 20, 60 ),
	'tepvaha'   => array( 80, 0, 20, 20 ), // Tepláreň Košice, data/misie-teplaren.json
	'tepkvas'   => array( 80, 0, 20, 60 ),
	'tepmost'   => array( 80, 0, 20, 30 ),
	'tepznac'   => array( 80, 0, 20, 10 ),
	'vkot1'     => array( 80, 0, 20, 15 ), // Veľké Kostoľany, data/misie-vkostolany.json
	'vkot2'     => array( 80, 0, 20, 15 ),
	'vkot3'     => array( 80, 0, 20, 15 ),
	'vkom1'     => array( 80, 0, 20, 40 ),
	'vkom2'     => array( 80, 0, 20, 40 ),
	'vkom3'     => array( 80, 0, 20, 40 ),
	'vkon1'     => array( 80, 0, 20, 12 ),
	'vkon2'     => array( 80, 0, 20, 25 ),
	'vkon3'     => array( 80, 0, 20, 20 ),
	'kovbiel'   => array( 80, 0, 20, 20 ), // západ Trnavy, data/misie-trnava-stroje.json a misie-trnava-sklo.json
	'kovkruh'   => array( 80, 0, 20, 10 ),
	'kovdiely'  => array( 80, 0, 20, 20 ),
	'kovtrub'   => array( 80, 0, 20, 15 ),
	'kovdrot'   => array( 80, 0, 20, 30 ),
	'sklopis'   => array( 80, 0, 20, 15 ),
	'sklklz'    => array( 80, 0, 20, 40 ),
	'skltok'    => array( 80, 0, 20, 30 ),
	'tafoto'    => array( 80, 0, 20, 5 ), // automobilka pri Trnave, data/misie-automobilka.json
	'tanavi1'   => array( 80, 0, 20, 15 ),
	'tanavi2'   => array( 80, 0, 20, 15 ),
	'takrup'    => array( 80, 0, 20, 120 ),
	'tarampa'   => array( 80, 0, 20, 20 ),
	'tavyh1'    => array( 80, 0, 20, 20 ),
	'tavyh2'    => array( 80, 0, 20, 20 ),
	'dvojca'    => array( 80, 0, 20, 5 ), // falošný kontajner, data/misie-prekladisko.json
	'nenapad'   => array( 80, 0, 20, 120 ),
	'kacky'     => array( 80, 0, 20, 120 ),
	'tichy'     => array( 80, 0, 20, 60 ), // okolo stráže v hluku iného vlaku, data/misie-lieh.json
	'pena'      => array( 80, 0, 20, 90 ), // kysnúca melasa, data/misie-lieh.json
	'kotol1'    => array( 80, 0, 20, 30 ), // otáčanie kotla pred úzkym miestom, data/misie-lieh.json
	'kotol2'    => array( 80, 0, 20, 30 ),
	'tskvlna1'  => array( 80, 0, 20, 120 ), // voda v cisterne, jazda v tieni vlaku a záveje, data/misie-tsk.json
	'tskvlna2'  => array( 80, 0, 20, 60 ),
	'tsktien1'  => array( 80, 0, 20, 120 ),
	'tsktien2'  => array( 80, 0, 20, 120 ),
	'tsksneh1'  => array( 80, 0, 20, 60 ),
	'tsksneh2'  => array( 80, 0, 20, 60 ),
	'bohticho'  => array( 80, 0, 20, 60 ), // sklad hnojív Trenčianske Bohuslavice, data/misie-hnojiva.json
	'kotula'    => array( 80, 0, 20, 90 ),
	'mraz'      => array( 80, 0, 20, 90 ),
	'bohhad1'   => array( 80, 0, 20, 10 ),
	'bohhad2'   => array( 80, 0, 20, 10 ),
	'bohhad3'   => array( 80, 0, 20, 10 ),
	'puhlas'    => array( 80, 0, 20, 30 ), // hlásenie z prvého vozňa pri tlačení medzi haly, data/misie-puchov.json
	'trbal1'    => array( 80, 0, 20, 60 ), // zhodenie balíka za jazdy, data/misie-trafo.json
	'trbal2'    => array( 80, 0, 20, 60 ), // zhodenie balíka za jazdy, data/misie-trafo.json
	'trbal3'    => array( 80, 0, 20, 60 ), // zhodenie balíka za jazdy, data/misie-trafo.json
	'trvec1'    => array( 80, 0, 20, 15 ), // vec zo záhradky na vlečke, data/misie-trafo.json
	'trvec2'    => array( 80, 0, 20, 15 ), // vec zo záhradky na vlečke, data/misie-trafo.json
	'trvec3'    => array( 80, 0, 20, 15 ), // vec zo záhradky na vlečke, data/misie-trafo.json
	'trzdv1'    => array( 80, 0, 20, 120 ), // zdvíhanie nákladu za jazdy, data/misie-trafo.json
	'trzdv2'    => array( 80, 0, 20, 120 ), // zdvíhanie nákladu za jazdy, data/misie-trafo.json
	'dnvkluc'   => array( 80, 0, 20, 30 ), // automobilka v Devínskej Novej Vsi, src/devinska.js
	'dnvlinka'  => array( 80, 0, 20, 30 ),
	'dnvfoto'   => array( 80, 0, 20, 30 ),
	'meranie'   => array( 80, 0, 20, 20 ), // váha a meracia brána pred oceliarňami, data/misie-ocel.json
	'kahan1'    => array( 80, 0, 20, 10 ),
	'kahan2'    => array( 80, 0, 20, 10 ),
	'kahan3'    => array( 80, 0, 20, 10 ),
	'supas1'    => array( 80, 0, 20, 15 ), // pásy so štrkom ponad trať, data/misie-sucany.json
	'supas2'    => array( 80, 0, 20, 15 ),
	'racpsy'    => array( 80, 0, 20, 60 ), // psy za vlakom s klobásami, data/misie-raca.json
	'racklob'   => array( 80, 0, 20, 20 ),
	'raclit1'   => array( 80, 0, 20, 20 ),
	'racfarby'  => array( 80, 0, 20, 30 ), // triedenie tyčí podľa farby
	'dynhlas1'  => array( 80, 0, 20, 30 ), // chemická továreň a tepláreň v Bratislave, src/dynamitka.js
	'dynhlas2'  => array( 80, 0, 20, 30 ),
	'dynhliad'  => array( 80, 0, 20, 5 ),
	'dynvol'    => array( 80, 0, 20, 90 ),
	'dynfurm'   => array( 80, 0, 20, 5 ),
	'dynhrn1'   => array( 80, 0, 20, 5 ),
	'dynhrn2'   => array( 80, 0, 20, 5 ),
	'dynhrn3'   => array( 80, 0, 20, 5 ),
	'dynkable'  => array( 80, 0, 20, 15 ),
	'nmtstopa1' => array( 80, 0, 20, 20 ),
	'nmtstopa2' => array( 80, 0, 20, 25 ),
	'nmtkoc1'   => array( 80, 0, 20, 5 ),
	'nmtkoc2'   => array( 80, 0, 20, 5 ),
	'nmtkoc3'   => array( 80, 0, 20, 5 ),
	'nmtkon1'   => array( 80, 0, 20, 12 ),
	'nmtkon2'   => array( 80, 0, 20, 12 ),
	'nmtkon3'   => array( 80, 0, 20, 12 ),
	'leoatr'    => array( 80, 0, 20, 20 ), // Leopoldov, data/misie-leopoldov.json a data/misie-vaznica.json, src/leopoldov.js
	'leohes'    => array( 80, 0, 20, 5 ),
	'leokm1'    => array( 80, 0, 20, 2 ),
	'leokm2'    => array( 80, 0, 20, 2 ),
	'vazspev'   => array( 80, 0, 20, 8 ),
	'vazkm'     => array( 80, 0, 20, 4 ),
	'vazkm2'    => array( 80, 0, 20, 4 ),
);
/** misie cez vysielačku => array( smie sa splniť počas jazdy, zdržia vlak ); zdržanie sa neráta ako meškanie, rovnako ako bezc v src/udalosti.js */
const MYTN_RADIO_MISIE = array(
	'dynhlas1'  => array( 1, 0 ),
	'dynhlas2'  => array( 1, 0 ),
	'dynhliad'  => array( 1, 0 ),
	'dynvol'    => array( 1, 1 ),
	'dynfurm'   => array( 1, 0 ),
	'dynhrn1'   => array( 1, 1 ),
	'dynhrn2'   => array( 1, 1 ),
	'dynhrn3'   => array( 1, 1 ),
	'dynkable'  => array( 1, 1 ),
	'nmtstopa1' => array( 1, 1 ),
	'nmtstopa2' => array( 1, 1 ),
	'nmtkoc1'   => array( 1, 0 ),
	'nmtkoc2'   => array( 1, 0 ),
	'nmtkoc3'   => array( 1, 0 ),
	'nmtkon1'   => array( 0, 1 ),
	'nmtkon2'   => array( 0, 1 ),
	'nmtkon3'   => array( 0, 1 ),
	'koncove'  => array( 1, 0 ),
	'burka'    => array( 1, 1 ),
	'zavory'   => array( 1, 0 ),
	'rychlik'  => array( 0, 1 ),
	'kolega'   => array( 0, 1 ),
	'signal'   => array( 1, 0 ),
	'bezradia' => array( 1, 0 ),
	'pes'      => array( 1, 1 ),
	'foto'     => array( 1, 1 ),
	'klud'     => array( 1, 1 ),
	'meranie'  => array( 1, 1 ),
	'setrit'   => array( 1, 1 ),
	'potichu'  => array( 1, 1 ),
	'drotvoz'  => array( 1, 1 ),
	'turteplo' => array( 1, 1 ),
	'trzdvih'  => array( 0, 1 ),
	'trpodv'   => array( 0, 1 ),
	'trspust'  => array( 0, 1 ),
	'trkap1'   => array( 1, 0 ),
	'trkap2'   => array( 1, 0 ),
	'leoatr'   => array( 1, 0 ),
	'leohes'   => array( 1, 0 ),
	'leokm1'   => array( 1, 0 ),
	'leokm2'   => array( 1, 0 ),
	'vazspev'  => array( 1, 0 ),
	'vazkm'    => array( 1, 0 ),
	'vazkm2'   => array( 1, 0 ),
	'svpriec'  => array( 1, 0 ),
	'ctpostrk' => array( 1, 0 ),
	'ctlampa'  => array( 1, 0 ),
	'ctdiviak' => array( 1, 1 ),
	'ctdisp'   => array( 1, 0 ),
	'tepvaha'  => array( 1, 1 ),
	'tepkvas'  => array( 1, 0 ),
	'tepmost'  => array( 1, 1 ),
	'tepznac'  => array( 1, 0 ),
	'hrvaha'   => array( 1, 1 ),
	'hrhladko' => array( 1, 0 ),
	'nosnik'   => array( 1, 1 ),
	'mosttest' => array( 1, 1 ),
	'kosvyk'   => array( 1, 0 ),
	'krpomaly' => array( 1, 1 ),
	'podbitie' => array( 1, 1 ),
	'stoz3'    => array( 1, 1 ), // na otázku o prúde sa dá odpovedať aj za jazdy
	'lozisko'  => array( 1, 1 ),
	'zrkadlo'  => array( 1, 1 ),
	'zvaha1'   => array( 1, 0 ),
	'zvaha2'   => array( 1, 0 ),
	'zvyh1'    => array( 1, 0 ),
	'zvyh2'    => array( 1, 0 ),
	'zvyh3'    => array( 1, 0 ),
	'zsklad'   => array( 1, 0 ),
	'nvoda1'   => array( 1, 0 ),
	'nvoda2'   => array( 1, 0 ),
	'nvoda3'   => array( 1, 0 ),
	'nnavnada' => array( 1, 0 ),
	'nklici'   => array( 1, 0 ),
	'nprevys'  => array( 1, 0 ),
	'npravdy'  => array( 1, 0 ),
	'nfot1'    => array( 1, 0 ),
	'nfot2'    => array( 1, 0 ),
	'nfot3'    => array( 1, 0 ),
	'npena'    => array( 1, 0 ),
	'ladvyp1'  => array( 1, 0 ),
	'ladvyp2'  => array( 1, 0 ),
	'ladlamp'  => array( 1, 1 ),
	'pstpocet' => array( 1, 1 ),
	'pstsvetlo'=> array( 1, 0 ),
	'pstzel1'  => array( 1, 0 ),
	'pstzel2'  => array( 1, 0 ),
	'pstlist'  => array( 1, 0 ),
	'pstrych1' => array( 1, 0 ),
	'pstrych2' => array( 1, 1 ),
	'vkom1'    => array( 1, 1 ),
	'vkom2'    => array( 1, 1 ),
	'vkom3'    => array( 1, 1 ),
	'vkon1'    => array( 1, 1 ),
	'vkon2'    => array( 1, 1 ),
	'vkon3'    => array( 1, 1 ),
	'kovbiel'  => array( 1, 0 ),
	'kovkruh'  => array( 1, 1 ),
	'kovdiely' => array( 1, 0 ),
	'kovtrub'  => array( 1, 1 ),
	'kovdrot'  => array( 1, 1 ),
	'sklopis'  => array( 1, 1 ),
	'sklklz'   => array( 1, 0 ),
	'skltok'   => array( 1, 1 ),
	'tafoto'   => array( 1, 0 ),
	'tanavi1'  => array( 1, 0 ),
	'tanavi2'  => array( 1, 0 ),
	'takrup'   => array( 1, 0 ),
	'tarampa'  => array( 1, 0 ),
	'tavyh1'   => array( 1, 0 ),
	'tavyh2'   => array( 1, 0 ),
	'dvojca'   => array( 1, 0 ),
	'nenapad'  => array( 1, 0 ),
	'kacky'    => array( 1, 0 ),
	'tichy'    => array( 1, 1 ),
	'pena'     => array( 1, 1 ),
	'kotol1'   => array( 1, 1 ),
	'kotol2'   => array( 1, 1 ),
	'tskvlna1' => array( 1, 1 ),
	'tskvlna2' => array( 1, 1 ),
	'tsktien1' => array( 1, 1 ),
	'tsktien2' => array( 1, 1 ),
	'tsksneh1' => array( 1, 1 ),
	'tsksneh2' => array( 1, 1 ),
	'bohticho' => array( 1, 0 ),
	'kotula'   => array( 1, 0 ),
	'mraz'     => array( 1, 0 ),
	'bohhad1'  => array( 1, 0 ),
	'bohhad2'  => array( 1, 0 ),
	'bohhad3'  => array( 1, 0 ),
	'puhlas'   => array( 1, 1 ),
	'trbal1'   => array( 1, 1 ),
	'trbal2'   => array( 1, 1 ),
	'trbal3'   => array( 1, 1 ),
	'trvec1'   => array( 1, 1 ),
	'trvec2'   => array( 1, 1 ),
	'trvec3'   => array( 1, 1 ),
	'trzdv1'   => array( 1, 1 ),
	'trzdv2'   => array( 1, 1 ),
	'dnvkluc'  => array( 1, 1 ),
	'dnvlinka' => array( 1, 1 ),
	'dnvfoto'  => array( 1, 1 ),
	'vrucisla'  => array( 1, 1 ), // vlak ide zámerne pomaly
	'vruspanok' => array( 1, 0 ),
	'vrupomaly' => array( 1, 1 ),
	'vruskuska' => array( 1, 0 ),
	'vrubrzda'  => array( 0, 1 ),
	'racpsy'   => array( 1, 1 ),
	'racklob'  => array( 1, 0 ),
	'raclit1'  => array( 1, 0 ),
	'racfarby' => array( 1, 1 ),
	'kahan1'   => array( 1, 0 ),
	'kahan2'   => array( 1, 0 ),
	'kahan3'   => array( 1, 0 ),
);
const MYTN_UDALOST_ODSTUP = 180; // sekúnd medzi dvoma odmenami

function mytn_udalost_rest( $uid, $in, $now ) {
	global $wpdb;
	$typ = (string) ( $in['typ'] ?? '' );
	$o   = mytn_udalost_def( $typ );
	if ( ! $o ) {
		return new WP_Error( 'udalost', 'Takúto udalosť server nepozná.', array( 'status' => 400 ) );
	}
	$s = json_decode( (string) get_user_meta( $uid, 'mytn_udalost', true ), true );
	$s = is_array( $s ) ? $s : array();
	$t = (int) ( $now / 1000 );
	$krok = mytn_misia_krok( $uid, $typ );
	if ( ! $krok && $o[5] > 1 && mytn_profil( $uid )['uroven'] < $o[5] ) {
		return new WP_Error( 'udalost', 'Táto misia je od úrovne ' . $o[5] . '.', array( 'status' => 409 ) );
	}
	if ( 'udalostzac' === $in['akcia'] ) {
		update_user_meta( $uid, 'mytn_udalost', wp_json_encode( array( 'typ' => $typ, 't' => $t, 'st' => (int) ( $in['st'] ?? -1 ), 'odm' => (int) ( $s['odm'] ?? 0 ), 'kr' => $s['kr'] ?? array( '', 0 ) ) ) );
		return array( 'ok' => true );
	}
	if ( ( $s['typ'] ?? '' ) !== $typ || $t - (int) $s['t'] < $o[3] || $t - (int) $s['t'] > 5400 ) {
		return new WP_Error( 'udalost', 'Udalosť sa nedá započítať.', array( 'status' => 409 ) );
	}
	if ( ! mytn_smie_odmenu( $uid ) ) {
		return new WP_Error( 'udalost', 'Odmena je len v jazde online.', array( 'status' => 409 ) );
	}
	$kr = (array) ( $s['kr'] ?? array( '', 0 ) ); // posledná splnená úloha misie a jej čas: tá istá druhý raz čaká, iná udalosť po nej nie
	if ( ! $krok && ( $t - (int) $s['odm'] < MYTN_UDALOST_ODSTUP || ( $kr[0] === $typ && $t - (int) $kr[1] < MYTN_UDALOST_ODSTUP ) ) ) {
		return new WP_Error( 'udalost', 'Od poslednej udalosti prešlo málo času.', array( 'status' => 429 ) );
	}
	$h  = $wpdb->get_row( $wpdb->prepare( "SELECT data, cas FROM {$wpdb->prefix}mytn_hraci WHERE user_id = %d", $uid ) ); // phpcs:ignore WordPress.DB
	$d  = $h ? json_decode( $h->data, true ) : null;
	$st = mytn_stanice_siet();
	$rad = MYTN_RADIO_MISIE[ $typ ] ?? null;
	if ( ! $d || $now - (int) $h->cas > 40000 || ( abs( (float) $d['v'] ) > 15 && empty( $rad[0] ) ) || ( (int) $s['st'] >= 0 && ( ! isset( $st[ (int) $s['st'] ] ) || ! mytn_pri_stanici( $uid, $st[ (int) $s['st'] ], $now ) ) ) ) {
		return new WP_Error( 'udalost', 'Vlak nestojí na mieste udalosti.', array( 'status' => 409 ) );
	}
	if ( ! update_user_meta( $uid, 'mytn_udalost', wp_json_encode( array( 'typ' => '', 't' => 0, 'st' => -1, 'odm' => $krok ? (int) $s['odm'] : $t, 'kr' => $krok ? array( $typ, $t ) : $kr ) ), get_user_meta( $uid, 'mytn_udalost', true ) ) ) {
		return new WP_Error( 'udalost', 'Udalosť už bola započítaná.', array( 'status' => 409 ) );
	}
	if ( $krok && ! mytn_misia_data( $krok[0], array( 'kr' => (int) ( $krok[1]['kr'] ?? 0 ) | 1 << $krok[2] ) + $krok[1] ) ) { // krok sa počíta raz
		return new WP_Error( 'udalost', 'Úloha už bola započítaná.', array( 'status' => 409 ) );
	}
	$k = empty( $in['bonus'] ) ? 1 : 1.4;
	$r = array( 'xp' => (int) round( $o[0] * $k ), 'peniaze' => (int) round( $o[1] * $k ), 'body' => (int) round( $o[2] * $k ) );
	mytn_pripis( $uid, $r['xp'], $r['peniaze'], 0, false, isset( MYTN_BOCNE[ $typ ] ) || $rad || $o[4] ? 'bocna' : 'udalost', false, $r['body'] );
	mytn_pripis( $uid, 0, 0, 0, false, $o[4] ? 'u_vlastna' : 'u_' . $typ, false );
	if ( ! in_array( $typ, array( 'presne', 'plynulo' ), true ) && ! ( $rad && ! $rad[1] ) ) {
		$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->prefix}mytn_misie SET plan = plan + 180000 WHERE user_id = %d AND stav = 'ide' AND druh <> 'preteky'", $uid ) ); // phpcs:ignore WordPress.DB -- zdržanie pri zásahu nie je meškanie
	}
	return $r + array( 'profil' => mytn_profil( $uid ) );
}

/** Kamene na koľaji pri Letanovciach (src/kamene-letanovce.js): číslo hodiny, v ktorej ich už servis odpratal alebo vlak odhodil. Všetkým hráčom potom zmiznú. */
function mytn_kamene_prec( $uid, $in, $now ) {
	$sl = (int) ( $in['slot'] ?? 0 );
	if ( abs( $sl - (int) floor( $now / 3600000 ) ) <= 1 && $sl > (int) get_option( 'mytn_kamene', 0 ) && mytn_smie_odmenu( $uid ) ) {
		update_option( 'mytn_kamene', $sl, true );
	}
	return array( 'ok' => true );
}
