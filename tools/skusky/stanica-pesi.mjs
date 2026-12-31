// V ktorej stanici je hráč pešo: telefón v hre (src/cestujuci-online.js) a server (includes/vezie.php) musia dať to isté, aj tam, kde je úzkorozchodná stanica hneď pri veľkej.
// node tools/skusky/stanica-pesi.mjs   (treba php, asi 2 sekundy)
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { build } from 'esbuild';
import path from 'node:path';
const R = path.resolve(import.meta.dirname, '../..'), o = await build({ entryPoints: [path.join(R, 'src/cestujuci-online.js')], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' }), { stanicePri } = await import('data:text/javascript;base64,' + Buffer.from(o.outputFiles[0].contents).toString('base64'));
const S = JSON.parse(readFileSync(path.join(R, 'assets/siet/index.json'), 'utf8')).st, P = []; for (const s of S) for (const [a, b] of [[0, 0], [0.0004, 0.0003], [-0.0012, 0.0008], [0.003, -0.002], [-0.005, -0.004]]) P.push([s[1] / 1e7 + a, s[2] / 1e7 + b]);
// skutočný výber stanice zo servera, len poloha hráča je daná
const f = readFileSync(path.join(R, 'includes/vezie.php'), 'utf8'), telo = f.slice(f.indexOf('function mytn_cestujuci_kde'), f.indexOf('\n}\n', f.indexOf('function mytn_cestujuci_kde')) + 3);
const php = `function mytn_vezie_vsetci() { return array(); } function mytn_vezie_kde( $u ) { return array( 'n', -1, $GLOBALS['P'][ $u ][0], $GLOBALS['P'][ $u ][1] ); } function mytn_stanice_siet() { return $GLOBALS['S']; } function mytn_vzd( $a, $b, $c, $d ) { return hypot( ( $c - $a ) * 111.32 * cos( deg2rad( ( $b + $d ) / 2 ) ), ( $d - $b ) * 111.32 ); } ${telo} $j = json_decode( stream_get_contents( STDIN ), true ); $S = $j['S']; $P = $j['P']; $o = array(); foreach ( $P as $i => $q ) { $o[] = mytn_cestujuci_kde( $i ); } echo json_encode( $o );`;
const K = JSON.parse(execFileSync('php', ['-r', php], { input: JSON.stringify({ S, P }), maxBuffer: 1e8 }));
let zle = 0; const ok = (n, v, x = '') => { if (!v) zle++; console.log(v ? '  ok ' : '  ZLE', n, x); }, pri = (lon, lat) => { const kx = 111320 * Math.cos(lat * Math.PI / 180); return stanicePri(S.map((s) => ({ name: s[0], rz: s[4] || 1435, x: (s[1] / 1e7 - lon) * kx, z: -(s[2] / 1e7 - lat) * 111320 })), 0, 0).map((i) => S[i][0]); };
const Z = P.map(([a, b], i) => [pri(a, b)[0] || '', K[i], a, b]).filter((q) => q[0] !== q[1]); ok(`${P.length} miest, telefón a server rovnako`, !Z.length, JSON.stringify(Z.slice(0, 5)));
for (const [n, c] of [['Ružomberok, Korytnička', 'Ružomberok'], ['Poprad-Tatry TEŽ', 'Poprad-Tatry'], ['Štrba OŽ', 'Štrba'], ['Tatranská Lomnica TEŽ', 'Tatranská Lomnica']]) { const s = S.find((q) => q[0] === n), L = pri(s[1] / 1e7, s[2] / 1e7); ok(n, L[0] === c && L.includes(n), L.join(' + ')); }
{ const s = S.find((q) => q[0] === 'Starý Smokovec'), L = pri(s[1] / 1e7, s[2] / 1e7); ok('len úzka trať', L[0] === s[0], L.join(' + ')); }
console.log(zle ? `CHÝB ${zle}` : 'bez chýb'); process.exit(zle ? 1 : 0);
