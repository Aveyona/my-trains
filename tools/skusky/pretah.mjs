// Rušeň idúci nad vlastnú rýchlosť sa rýchlejšie opotrebuje: krátke prekročenie nevadí, upozornenia prídu raz, server pripočíta len rušňu. node tools/skusky/pretah.mjs   (bez prehliadača)
import { execFileSync } from 'node:child_process'; import path from 'node:path';
import { Pretah, navyse } from '../../src/pretah.js';
let zle = 0; const ok = (n, v, x) => { if (!v) zle++; console.log(v ? 'ok  ' : 'ZLE ', n, x === undefined ? '' : JSON.stringify(x)); };
/** jazda: [[km/h, sekundy], …] → { x = km navyše, H = hlásenia } */
const jazda = (U, vmax = 50) => { const H = [], P = new Pretah((t) => H.push(t)); let x = 0; for (const [v, t] of U) for (let i = 0; i < t * 10; i++) x += P.krok(0.1, v / 36, v, vmax); return { x: +x.toFixed(2), H }; };
{ const r = jazda([[55, 600]]); ok('do 5 km/h nad stále nič', !r.x && !r.H.length, r); }
{ const r = jazda([[60, 4], [48, 30]]); ok('štyri sekundy: nič', !r.x && !r.H.length, r); }
{ const r = jazda([[70, 12], [48, 60]]); ok('12 sekúnd: len upozornenie', !r.x && r.H.length === 1, r); }
{ const r = jazda([[77, 240], [45, 60]]); ok('320.2, 77 km/h, 4 minúty: tri hlásenia, okolo 43 km navyše', r.x > 35 && r.x < 45 && r.H.length === 3, r); }
{ const r = jazda([[77, 60], [54, 5], [77, 60], [54, 5], [77, 60], [45, 60]]); ok('kolísanie okolo hranice hlásenia neopakuje', r.H.length === 3, r.H.length); }
{ const r = jazda([[200, 300]], 0); ok('turbo sa neráta', !r.x && !r.H.length); }
ok('násobky pre 50 km/h: 55, 56, 60, 77, 120', JSON.stringify([55, 56, 60, 77, 120].map((v) => +navyse(v, 50).toFixed(1))) === '[0,2.4,4,9,9]', [55, 56, 60, 77, 120].map((v) => +navyse(v, 50).toFixed(1)));
const R = path.resolve(import.meta.dirname, '../..'), php = `define('ABSPATH','x'); require '${R}/includes/opotrebenie.php'; function mytn_cennik(){return array('v'=>array('B'=>array()));} $o=array(); foreach(array(array(1,0),array(1,45),array(0,45)) as $q){ $r=(object)array('rusen'=>$q[0],'typ'=>$q[0]?'3202':'B','poz'=>1,'op'=>''); mytn_opotrebuj_r($r,5,0,0,0,$q[1]); $o[]=array_map('intval',explode(',',$r->op)); } echo json_encode($o);`;
const [bez, s, voz] = JSON.parse(execFileSync('php', ['-r', php]).toString()); ok('server: podvozok a motor rušňa desaťkrát viac, ostatné rovnako', s[0] === bez[0] * 10 && s[2] === bez[2] * 10 && s[1] === bez[1] && s[3] === bez[3] && s[5] === bez[5], [bez, s]); ok('vozňom nič navyše', voz[0] === bez[0], voz);
console.log(zle ? 'CHYBY: ' + zle : 'bez chýb'); process.exit(zle ? 1 : 0);
