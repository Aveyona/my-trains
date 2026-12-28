// V(prvé číslo, 'lat,lon,smer,rozsahy|…'): osem pohľadov z ulice na jednu obrazovku, pod domami pásik s číslom.
// Vkladá sa do konzoly stránky https://www.google.com/maps/about/ (iný pôvod okná nedovolí). Riadky vypisuje n.py.
// Zapísané nanovo podľa opisu postupu, pred ďalšou dávkou vyskúšať na jednom riadku.
window.V = async (n, S) => {
  const cakaj = (t) => new Promise((r) => setTimeout(r, t)), Z = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopq';
  document.querySelectorAll('iframe').forEach((f) => { f.src = 'about:blank'; });
  await cakaj(900);
  document.body.replaceChildren(); document.body.style.cssText = 'margin:0;background:#000;overflow:hidden';
  let i = 0;
  for (const v of S.split('|')) {
    const [la, lo, h, r] = v.split(','), d = document.createElement('div'), f = document.createElement('iframe');
    d.style.cssText = `position:absolute;overflow:hidden;width:560px;height:320px;left:${(i % 3) * 560}px;top:${(i / 3 | 0) * 321}px`;
    f.style.cssText = 'border:0;width:800px;height:457px;transform:scale(.7);transform-origin:0 0';
    f.src = `https://www.google.com/maps?layer=c&cbll=${la},${lo}&cbp=12,${h},0,0,0&output=svembed`; d.append(f);
    for (let k = 0; k < r.length; k += 2) {
      const a = Z.indexOf(r[k]) * 11.2, b = Z.indexOf(r[k + 1]) * 11.2, p = document.createElement('div');
      p.style.cssText = `position:absolute;left:${a}px;width:${b - a}px;bottom:${(k / 2 % 2) * 24}px;height:22px;background:${['#ff0', '#0ff', '#f8f'][k / 2 % 3]};font:bold 20px Arial;text-align:center;box-sizing:border-box;border:solid red;border-width:0 2px`;
      p.textContent = n++; d.append(p);
    }
    document.body.append(d); i++; await cakaj(250);
  }
  await cakaj(8000); return 1;
};
