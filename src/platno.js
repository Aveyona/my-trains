// Kreslenie na plátna (textúry terénu, nápisy, budíky) robí procesor. Prehliadač by ich inak posielal grafickej karte, tá ich spracúva v tom istom rade
// ako obraz hry a pri jazde sa preto obraz zastavoval aj na sekundu (merané 15 → 32 snímok za sekundu). Veľké mapy na obrazovke si to vypínajú sami.
const povodne = HTMLCanvasElement.prototype.getContext;
HTMLCanvasElement.prototype.getContext = function (druh, volby) { return druh === '2d' ? povodne.call(this, druh, { willReadFrequently: true, ...volby }) : povodne.call(this, druh, volby); };
