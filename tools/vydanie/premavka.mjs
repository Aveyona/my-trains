const j=async()=>{const r=await fetch('https://live.hedlajner.sk/vlaky/stav.json',{cache:'no-store'});const s=await r.json();return s};
const a=await j();const t=(s)=>JSON.stringify(s,(k,v)=>Array.isArray(v)&&k?`[${v.length}]`:v).slice(0,900);
console.log(new Date().toTimeString().slice(0,8),t(a));
