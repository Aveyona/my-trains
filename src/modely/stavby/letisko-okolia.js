// Okolie letísk do 500 m podľa pohľadu z ulice a leteckej snímky: parkoviská s autami, zvodidlá a ploty. Kľúč je názov areálu zo súboru udaje-letisko-areal.js, body sú [dĺžka, šírka] × 1e7.
// Stromy sú v tools/stromy-miesta, polia a lúky zapisuje mapa z /mnt/project-files/letiska/okolie. Stavia to src/okolie.js rovnako ako okolie staníc.
export const OKOLIA = {
  'Letisko Poprad, terminál': { parkoviska: [{ povrch: 'asfalt', auta: 45, p: [[202488500, 490688900], [202500600, 490694900], [202502000, 490692600], [202492300, 490687000], [202488500, 490688900]] }] }, // pohľad z cesty 3082 (6/2026), snímka 2019
};
