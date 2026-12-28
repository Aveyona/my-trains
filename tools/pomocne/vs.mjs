import { PREDLOHY } from '/home/claude/my-trains/src/modely/stanice/index.js';
console.log(JSON.stringify(Object.fromEntries(Object.entries(PREDLOHY).map(([n,m])=>[n,{p:m.p,os:m.os,dl:m.dlazba,c:m.casti,o:m.obrys}]))));
