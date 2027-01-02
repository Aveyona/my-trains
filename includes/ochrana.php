<?php
/**
 * My Trains: stránka Ochrana osobných údajov (/ochrana-udajov) s časťou o cookies.
 * Text opisuje, čo hra naozaj ukladá a posiela. Pri zmene ukladania, lehoty alebo cudzej služby treba upraviť aj túto stránku a MYTN_OCHRANA_OD.
 * Repozitár je verejný, preto údaje prevádzkovateľa nie sú v kóde: vypĺňa ich správca v administrácii (includes/admin-ochrana.php).
 * Kým nie sú vyplnené povinné údaje a stránka nie je zverejnená, vidí ju len správca a v hre na ňu nevedie odkaz.
 */
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

const MYTN_OCHRANA_OD = '1. 1. 2027'; // odkedy platí toto znenie
/** Údaje, ktoré vypĺňa správca: názov, povinné, čo na stránke, kým chýba. */
const MYTN_OCHRANA_POLIA = array(
	'meno'    => array( 'Meno alebo názov prevádzkovateľa', true ),
	'adresa'  => array( 'Adresa alebo sídlo', true ),
	'ico'     => array( 'IČO', false ),
	'email'   => array( 'E-mail pre otázky o údajoch', true ),
	'hosting' => array( 'Webhosting a server hry (názov firmy a krajina)', true ),
	'posta'   => array( 'Kto doručuje e-maily hry (názov firmy a krajina)', false ),
);

function mytn_ochrana_udaje() {
	return array_map( 'strval', array_intersect_key( (array) get_option( 'mytn_ochrana', array() ), MYTN_OCHRANA_POLIA + array( 'verejna' => 1 ) ) );
}

function mytn_ochrana_chyba() {
	$u = mytn_ochrana_udaje();
	return array_keys( array_filter( MYTN_OCHRANA_POLIA, fn( $p, $k ) => $p[1] && '' === trim( $u[ $k ] ?? '' ), ARRAY_FILTER_USE_BOTH ) );
}

function mytn_ochrana_verejna() {
	return ! empty( mytn_ochrana_udaje()['verejna'] ) && ! mytn_ochrana_chyba();
}

function mytn_ochrana_adresa() {
	return mytn_url() . 'ochrana-udajov';
}

/** Adresa do hry (cfg.ochranaUrl), prázdna, kým stránka nie je zverejnená. */
function mytn_ochrana_url() {
	return mytn_ochrana_verejna() ? mytn_ochrana_adresa() : '';
}

/** Cesta /ochrana-udajov; vráti false, keď o ňu nejde alebo ju návštevník ešte nemá vidieť. */
function mytn_ochrana_cesta( $path ) {
	if ( '/ochrana-udajov' !== rtrim( $path, '/' ) || ( ! mytn_ochrana_verejna() && ! current_user_can( 'manage_options' ) ) ) {
		return false;
	}
	mytn_ochrana_render();
	return true;
}

/** Vyplnený údaj, alebo vyznačené miesto. Vracia ošetrené HTML. */
function mytn_ochrana_pole( $k ) {
	$v = trim( mytn_ochrana_udaje()[ $k ] ?? '' );
	if ( '' === $v ) {
		return '<mark>[doplniť: ' . esc_html( MYTN_OCHRANA_POLIA[ $k ][0] ) . ']</mark>';
	}
	return 'email' === $k ? '<a href="mailto:' . esc_attr( $v ) . '">' . esc_html( $v ) . '</a>' : esc_html( $v );
}

/** Časti stránky: adresa časti => array( nadpis, bloky ). Blok je odsek (text), odrážky (pole textov) alebo tabuľka (array( 't' => riadky, prvý je hlavička )). */
function mytn_ochrana_text() {
	$kto = array( mytn_ochrana_pole( 'meno' ), mytn_ochrana_pole( 'adresa' ) );
	if ( '' !== trim( mytn_ochrana_udaje()['ico'] ?? '' ) ) {
		$kto[] = 'IČO ' . mytn_ochrana_pole( 'ico' );
	}
	$o = array(
		'strucne'    => array( 'Stručne', array(
			array(
				'Hrať sa dá aj bez účtu. Účet potrebuješ na jazdu online, odmeny a vlastné vlaky.',
				'Hra nemá reklamy a tvoje údaje nepredávame.',
				'Mikrofón je zapnutý, len kým držíš tlačidlo vysielačky. Hlas sa neukladá.',
				'Svoje údaje si môžeš vyžiadať, dať opraviť alebo zmazať.',
			),
		) ),
		'kto'        => array( 'Kto údaje spracúva', array(
			'Prevádzkovateľom hry My Trains je ' . implode( ', ', $kto ) . '. S otázkou alebo žiadosťou o svojich údajoch napíš na ' . mytn_ochrana_pole( 'email' ) . '.',
			'Účet je spoločný pre hru a web hedlajner.sk, na ktorom hra beží.',
		) ),
		'ucet'       => array( 'Účet a prihlásenie', array(
			'Pri registrácii uložíme e-mail, meno, ktoré uvidia ostatní, heslo v zašifrovanej podobe (odtlačok), jazyk a čas, kedy si súhlasil s podmienkami. Pri prihlásení pribudne čas, počet prihlásení a odtlačok IP adresy. Kým si prihlásený, pri prihlásení je uložená aj IP adresa a názov prehliadača.',
			'Na ochranu pred zneužitím si 90 dní držíme bezpečnostný záznam: prihlásenia aj neúspešné pokusy, žiadosti o nové heslo, registráciu, zmenu práv a zrušenie účtu, s časom, IP adresou, číslom účtu alebo zadaným prihlasovacím menom.',
			'IP adresu, z ktorej niekto háda heslá, hľadá slabiny webu alebo ho nadmerne zaťažuje, systém podľa pevných pravidiel sám zablokuje na 24 hodín, pri opakovaní na 7 dní. Pozerá pritom aj do prístupového záznamu webhostingu. Prehľad pre správcu píše umelá inteligencia, ktorá dostane podozrivé a najaktívnejšie IP adresy, zadané prihlasovacie mená a mená nových účtov. Prehľady vidí len správca a ostávajú, kým ich nezmaže. Ak ťa systém zablokoval omylom, napíš nám.',
			'Ak sa prihlásiš cez Google, Facebook alebo Microsoft, dostaneme od nich tvoje číslo účtu, meno, e-mail a adresu profilového obrázka. Heslo k ich účtu nevidíme. Pri prihlásení prístupovým kľúčom (odtlačok prsta, tvár alebo PIN) uložíme len verejnú časť kľúča, odtlačok prsta ani tvár k nám nejdú.',
			'Na e-mail posielame potvrdenie účtu a obnovu hesla. Novinky len vtedy, ak si o ne požiadaš.',
		) ),
		'hra'        => array( 'Hranie s účtom', array(
			array(
				'<b>Postup v hre:</b> skúsenosti, herné peniaze, misie, lety v My Planes, preukaz, výsledok psychotestu (len body a čas, nič o zdraví), tresty, vlaky, budovy, obchody a pôžičky. Eurá v hre nie sú skutočné peniaze.',
				'<b>Čas hrania:</b> za každý deň čas, prejdené metre a počet otvorení hry.',
				'<b>Jazda online:</b> poloha tvojho vlaku alebo postavy v hre, činnosť a hlásené nehody. Tvoju skutočnú polohu hra nezisťuje.',
				'<b>Čo vidia ostatní:</b> tvoje meno v hre, vlak, polohu na mape hry, miesto v rebríčku a pri niektorých budovách meno majiteľa. E-mail hráči nevidia.',
				'<b>Vyšetrovňa rušňovodičov:</b> výsledok herného testu, odpovede na tri otázky a rozhodnutie. Vidíš ich ty, hráč, ktorý vyšetrovňu vlastní, a správca. Na skutočné zdravie sa nepýtame.',
				'<b>Upozornenia:</b> ak si ich zapneš, uložíme adresu, na ktorú ich tvojmu prehliadaču doručí jeho výrobca (Google, Mozilla, Apple alebo Microsoft). Vypnúť ich môžeš kedykoľvek.',
				'<b>Záznam jazdy:</b> ostáva v tvojom prehliadači. Na server ide, len keď si vytvoríš odkaz na zdieľanie. Otvorí ho každý, kto odkaz má, a môžeš ho zrušiť.',
			),
		) ),
		'spravy'     => array( 'Vysielačka a chat', array(
			'Textové správy z vysielačky vidia hráči v dosahu. Hlas ide cez náš server k hráčom v dosahu, neukladá sa a hráči si navzájom nevidia IP adresu.',
			'Správy v chate vidia ľudia v danej miestnosti a ostávajú v nej. V nastaveniach chatu si v časti Moje údaje môžeš stiahnuť svoje údaje a zmazať všetky svoje správy. Nahlásené správy si môže prečítať správca.',
			'Rušňovodič servisného vlaku môže do chatu poslať chybu so snímkou. Je na nej len obraz hry, môžu tam však byť mená hráčov, ktorí sú práve pri tebe, a ich správy nad postavou. Pred odoslaním ju uvidíš a môžeš ju zrušiť. Pridá sa k nej vlak, rýchlosť, miesto v hre, verzia hry a stupeň grafiky. Správu vidia ľudia v miestnosti Nahlásenie poruchy, samotnú snímku otvorí každý, kto má jej odkaz. Zmaže sa spolu so správou alebo so zrušením účtu.',
		) ),
		'ai'         => array( 'Hermes a umelá inteligencia', array(
			'Hermes je výpravca, ktorého riadi umelá inteligencia Gemini od spoločnosti Google. Keď sa ho niečo spýtaš, Google dostane tvoju otázku a stav hry, v ktorom môžu byť mená hráčov online. V niektorých miestnostiach chatu Hermes správy aj kontroluje alebo hodnotí, vtedy Google dostane text správy a meno autora.',
			'Nepíš mu preto nič osobné. Pri vyšetrovaní nehody posielame len jej okolnosti, bez mien. Umelá inteligencia nerozhoduje o tvojom účte ani o tvojich právach.',
		) ),
		'chyby'      => array( 'Chyby a plynulosť hry', array(
			'Keď sa v hre niečo pokazí alebo ide pomaly, pošle nám správu o chybe, počte snímok za sekundu, type zariadenia, prehliadači, grafickej karte, verzii hry a čísle účtu, ak si prihlásený. Pomáha nám to hru opravovať.',
		) ),
	);
	if ( function_exists( 'mytn_navst' ) ) { // includes/navstevnost.php
		$o['statistika'] = array( 'Štatistika hry', array(
			'Počítame, koľko ľudí hru otvorí, ako dlho sú v menu a v jazde, či hrajú na mobile alebo počítači a z akého webu prišli. Do prehliadača kvôli tomu nič neukladáme a nič z neho nečítame.',
			'Ak si prihlásený, údaje sú pri tvojom účte. Ak nie si, rozlíšime ťa odtlačkom IP adresy a prehliadača, ktorý platí jeden deň a potom ho nahradí náhodné číslo. Samotnú IP adresu ani mesto do štatistiky neukladáme.',
		) );
	}
	return $o + array(
		'cookies'    => array( 'Cookies a pamäť prehliadača', array(
			'Cookie je malý súbor, ktorý si web uloží do prehliadača. Hra nepoužíva reklamné cookies. Kým sa neprihlasuješ, neukladá žiadne cookies. Na zapamätanie nastavení používa pamäť prehliadača.',
			array( 't' => array(
				array( 'Čo', 'Načo', 'Ako dlho' ),
				array( 'Prihlasovacie cookies (wordpress_…)', 'Aby si ostal prihlásený', 'Do odhlásenia alebo zatvorenia prehliadača, pri voľbe zapamätať 14 dní' ),
				array( 'Dočasné cookie prihlásenia cez Google, Facebook alebo Microsoft', 'Ochrana prihlásenia pred zneužitím', 'Najviac niekoľko minút' ),
				array( '_GRECAPTCHA (Google)', 'Ochrana formulárov pred robotmi, až po odoslaní prihlásenia alebo registrácie e-mailom', 'Podľa Googlu 6 mesiacov' ),
				array( 'Nastavenia a rozohratá hra (mytn_…, mytned_…)', 'Grafika, zvuk, ovládanie, posledná jazda, rozpracovaná úprava mapy', 'Kým ich nezmažeš v prehliadači' ),
				function_exists( 'mytn_navst' ) // includes/oznamy.php: číslo vznikne až po zavretí oznamu
					? array( 'Zavreté oznamy (mytn_ozn)', 'Náhodné číslo, aby sa ti zavretý oznam neukázal znova. Vznikne, až keď bez prihlásenia nejaký oznam zavrieš.', 'Kým ho nezmažeš v prehliadači' )
					: array( 'Číslo hosťa (mytn_host)', 'Náhodné číslo, aby sa hosťovi neukazoval ten istý oznam znova a správca videl, koľko ľudí práve hrá', 'Kým ho nezmažeš v prehliadači' ),
				array( 'Záznamy jázd', 'Prehratie posledných 10 jázd', 'Staré nahradí nová jazda' ),
			) ),
			'Cookies aj pamäť hry zmažeš v nastaveniach prehliadača pri údajoch webov. Prídeš tým o nastavenia a uložené záznamy, postup na účte ostane.',
		) ),
		'komu'       => array( 'Komu sa údaje dostanú', array(
			array_filter( array(
				'<b>Webhosting a server hry:</b> ' . mytn_ochrana_pole( 'hosting' ) . '.',
				mytn_ochrana_verejna() && '' === trim( mytn_ochrana_udaje()['posta'] ?? '' ) ? '' : '<b>Doručovanie e-mailov:</b> ' . mytn_ochrana_pole( 'posta' ) . '.', // nepovinné
				'<b>Google:</b> ochrana formulárov reCAPTCHA (dostane IP adresu a údaje o prehliadači) a umelá inteligencia Gemini.',
				'<b>Google, Facebook (Meta) a Microsoft:</b> len ak sa cez ne prihlásiš.',
			) ),
			'Tieto služby kontaktuje priamo tvoj prehliadač, takže vidia tvoju IP adresu:',
			array(
				'<b>OpenStreetMap:</b> podklad mapy.',
				'<b>OpenFreeMap a Mapterhorn:</b> náhradná mapa a terén, len keď nejde náš mapový server.',
				'<b>Rozhlasové stanice:</b> len keď si v hre pustíš rádio.',
				'<b>YouTube (Google):</b> len keď si pustíš video. Hra ťa na to vopred upozorní.',
			),
			'Google, Meta a Microsoft môžu údaje spracúvať aj v USA. Podľa ich vyhlásenia sa pritom riadia rámcom EU-U.S. Data Privacy Framework alebo štandardnými zmluvnými doložkami.',
		) ),
		'preco'      => array( 'Prečo údaje smieme spracúvať', array(
			array( 't' => array(
				array( 'Čo', 'Právny základ podľa GDPR' ),
				array( 'Účet, postup v hre, jazda online, správy, otázky Hermesovi', 'Poskytnutie hry, o ktorú si požiadal, čl. 6 ods. 1 písm. b)' ),
				array( 'Ochrana pred zneužitím, tresty, chyby a plynulosť, štatistika hrania', 'Náš oprávnený záujem na bezpečnej a fungujúcej hre, čl. 6 ods. 1 písm. f)' ),
				array( 'Upozornenia a novinky e-mailom', 'Tvoj súhlas, čl. 6 ods. 1 písm. a). Odvolať ho môžeš kedykoľvek.' ),
			) ),
			'E-mail a meno sú potrebné na založenie účtu, bez nich ho nevytvoríme. Všetko ostatné je dobrovoľné.',
		) ),
		'dokedy'     => array( 'Ako dlho údaje držíme', array(
			array( 't' => array_merge( array(
				array( 'Čo', 'Ako dlho' ),
				array( 'Účet a postup v hre', 'Kým účet nezrušíš' ),
				array( 'Poloha v jazde online', '24 hodín' ),
				array( 'Textové správy vysielačky', '24 hodín, nahlásené 30 dní' ),
				array( 'História dopravy na serveri', '30 dní' ),
				array( 'Vyšetrenia vo vyšetrovni rušňovodičov', '30 dní' ),
				array( 'Správy v chate', 'Kým ich nezmažeš, v niektorých miestnostiach sa mažú samy' ),
				array( 'Bezpečnostný záznam prihlásení', '90 dní, aj po zrušení účtu' ),
				array( 'Hlásenia chýb a plynulosti', '90 dní' ),
				array( 'Zdieľaný záznam jazdy', '90 dní alebo kým ho nezrušíš' ),
			), function_exists( 'mytn_navst' ) ? array( array( 'Štatistika hry', '400 dní, po zrušení účtu bez spojenia s tebou' ) ) : array() ) ),
		) ),
		'zmazanie'   => array( 'Zrušenie účtu', array(
			'Účet zrušíš v časti Môj účet. Zmaže sa všetko, čo k nemu patrí, a vrátiť sa to nedá:',
			array(
				'meno, e-mail, prihlasovacie údaje a prístupové kľúče,',
				'skúsenosti, herné peniaze, misie, lety v My Planes, výsledky pretekov, tresty, vozidlá, budovy a podiely,',
				'obchody s inými hráčmi, nehody, správy z vysielačky, zdieľané jazdy a hlásenia chýb,',
				'správy a prílohy v chate vrátane súkromných, reakcie a hlasy v anketách.',
			),
			'Iným hráčom ostane, čo od teba kúpili alebo dostali, len bez tvojho mena. Na mieste zmazaných správ v chate ostane oznam, že správa bola vymazaná. Dnešné obchody sa zmažú po polnoci. Ponecháme si aj nečitateľný odtlačok e-mailu, aby sa peniaze na uvítanie nedali získať opakovane. Záznam otázok pre Hermesa v chate sa zmaže tiež. Bezpečnostný záznam prihlásení sa zmaže sám do 90 dní.',
		) ),
		'prava'      => array( 'Tvoje práva', array(
			'Môžeš žiadať o prístup k svojim údajom a ich kópiu, o opravu, zmazanie, obmedzenie spracúvania a prenos údajov. Proti spracúvaniu z oprávneného záujmu môžeš namietať. Napíš na ' . mytn_ochrana_pole( 'email' ) . ', odpovieme najneskôr do mesiaca.',
			'Ak si myslíš, že s údajmi nenarábame správne, môžeš podať sťažnosť: Úrad na ochranu osobných údajov Slovenskej republiky, Galvaniho 7/B, 821 04 Bratislava, <a href="mailto:statny.dozor@pdp.gov.sk">statny.dozor@pdp.gov.sk</a>, <a href="http://www.dataprotection.gov.sk/" target="_blank" rel="noopener">dataprotection.gov.sk</a>.',
			'Ak máš menej ako 16 rokov, účet si založ so súhlasom rodiča.',
		) ),
		'zmeny'      => array( 'Zmeny tohto textu', array(
			'Keď sa zmení, čo hra ukladá alebo komu to posiela, upravíme aj túto stránku. Toto znenie platí od ' . MYTN_OCHRANA_OD . '.',
		) ),
	);
}

function mytn_ochrana_blok( $b ) {
	if ( ! is_array( $b ) ) {
		return '<p>' . $b . '</p>';
	}
	if ( ! isset( $b['t'] ) ) {
		return '<ul><li>' . implode( '</li><li>', $b ) . '</li></ul>';
	}
	$h = array_shift( $b['t'] );
	$o = '<table><thead><tr><th scope="col">' . implode( '</th><th scope="col">', $h ) . '</th></tr></thead><tbody>';
	foreach ( $b['t'] as $r ) {
		$o .= '<tr>';
		foreach ( $r as $i => $x ) { // na telefóne je názov stĺpca pri údaji
			$o .= $i ? '<td data-h="' . esc_attr( $h[ $i ] ) . '">' . $x . '</td>' : '<th scope="row">' . $x . '</th>';
		}
		$o .= '</tr>';
	}
	return $o . '</tbody></table>';
}

function mytn_ochrana_render() {
	$T = mytn_ochrana_text();
	$v = mytn_ochrana_verejna();
	status_header( 200 );
	header( 'Content-Type: text/html; charset=utf-8' );
	header( 'Cache-Control: ' . ( $v ? 'no-cache' : 'private, no-store' ) );
	?>
<!doctype html>
<html lang="sk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Ochrana osobných údajov · My Trains</title>
<meta name="description" content="Aké údaje hra My Trains ukladá, načo, ako dlho a ako ich dáš zmazať.">
<?php echo $v ? '' : "<meta name=\"robots\" content=\"noindex\">\n"; ?>
<link rel="canonical" href="<?php echo esc_url( mytn_ochrana_adresa() ); ?>">
<meta name="theme-color" content="#0c0e14">
<link rel="icon" type="image/svg+xml" href="<?php echo esc_url( mytn_asset( 'icon.svg' ) ); ?>">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'novinky.css' ) ); ?>">
<link rel="stylesheet" href="<?php echo esc_url( mytn_asset( 'ochrana.css' ) ); ?>">
</head>
<body>
<header class="h"><a class="z" href="<?php echo esc_url( mytn_url() ); ?>">My Trains</a><nav><a href="<?php echo esc_url( mytn_novinky_url() ); ?>">Novinky</a><a class="hra" href="<?php echo esc_url( mytn_url() ); ?>">Hrať</a></nav></header>
<main><article class="oc">
<?php echo $v ? '' : '<p class="nie" role="status">Návrh, vidí ho len správca. Zverejníš ho v administrácii, My Trains, Ochrana údajov.</p>'; ?>
<h1>Ochrana osobných údajov</h1>
<p class="uv">Čo o tebe hra My Trains vie, načo to potrebuje a ako to dáš zmazať.</p>
<nav class="ob" aria-label="Obsah"><ul><?php
	foreach ( $T as $id => $c ) {
		echo '<li><a href="#' . esc_attr( $id ) . '">' . esc_html( $c[0] ) . '</a></li>';
	}
?></ul></nav>
<?php
	foreach ( $T as $id => $c ) {
		echo '<section id="' . esc_attr( $id ) . '"><h2>' . esc_html( $c[0] ) . '</h2>' . implode( '', array_map( 'mytn_ochrana_blok', $c[1] ) ) . "</section>\n"; // phpcs:ignore WordPress.Security.EscapeOutput -- pevný text z tohto súboru, údaje správcu ošetrí mytn_ochrana_pole
	}
?>
</article></main>
<footer><p><a href="<?php echo esc_url( mytn_url() ); ?>">Späť do hry</a> · verzia <?php echo esc_html( MYTN_VERSION ); ?></p></footer>
</body>
</html>
	<?php
}
