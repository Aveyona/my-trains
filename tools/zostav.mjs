// Zostaví src/*.js do assets. Do Three.js pri tom doplní „lenivé“ kreslenie: kým renderer.lenive platí, objekt, ktorého program grafická karta
// ešte pripravuje, sa v snímke vynechá a hra naň nečaká (inak by stránka stála celé sekundy). Po zmene verzie Three.js zostavenie zlyhá, ak miesta nesedia.
import fs from 'node:fs';
import * as esbuild from 'esbuild';
const ZMENY = [
  ['\t\t\tif ( needsProgramChange === true ) {\n\n\t\t\t\tprogram = getProgram( material, scene, object );', '\t\t\tif ( needsProgramChange === true ) {\n\n\t\t\t\tif ( _this.lenive === true && _this.nehotove >= _this.naraz ) { materialProperties.__version = - 1; _this.caka ++; return null; }\n\t\t\t\tprogram = getProgram( material, scene, object );'],
  ['\t\t\tlet refreshProgram = false;\n\t\t\tlet refreshMaterial = false;', '\t\t\tif ( _this.lenive === true && program.uzPouzity !== true ) { if ( program.isReady() === false ) { if ( program.videny !== true ) { program.videny = true; _this.nehotove ++; } _this.caka ++; return null; } if ( _this.nehotove >= _this.naraz || _this.prvych <= 0 ) { _this.caka ++; return null; } _this.prvych --; program.uzPouzity = true; }\n\n\t\t\tlet refreshProgram = false;\n\t\t\tlet refreshMaterial = false;'],
  ['\t\t\tconst program = setProgram( camera, scene, geometry, material, object );\n', '\t\t\tconst program = setProgram( camera, scene, geometry, material, object );\n\t\t\tif ( program === null ) return;\n'],
];
const lenive = { name: 'lenive-programy', setup(b) { b.onLoad({ filter: /three[\\/]build[\\/]three\.module\.js$/ }, (a) => { let s = fs.readFileSync(a.path, 'utf8'); for (const [z, na] of ZMENY) { if (s.split(z).length !== 2) throw new Error('Three.js sa zmenil, uprav tools/zostav.mjs: ' + z.trim().slice(0, 60)); s = s.replace(z, () => na); } return { contents: s, loader: 'js' }; }); } };
for (const [z, na] of [['main', 'trains'], ['admin-modely', 'modely'], ['editor', 'editor'], ['admin-misie', 'misie']]) await esbuild.build({ entryPoints: [`src/${z}.js`], bundle: true, minify: true, format: 'iife', target: 'es2020', legalComments: 'external', outfile: `assets/${na}.js`, plugins: z === 'main' ? [lenive] : [], logLevel: 'warning' });
