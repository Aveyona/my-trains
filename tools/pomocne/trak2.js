()=>{const M=MYTNED,n=M.net,W=M.world,L=M.land||W.land;const inv=(x,z)=>{const a=n.X(18),b=n.X(20),c=n.Z(48),d=n.Z(50);return [+(48+(z-c)/(d-c)*2).toFixed(5),+(18+(x-a)/(b-a)*2).toFixed(5)]};
const x=n.X(18.746),z=n.Z(49.2235);const P=[[1294,-310],[-1175,976]].map(p=>inv(...p));
const r=L.mosty.pri(-1175,976).filter(M=>-1175>M.x0&&-1175<M.x1&&976>M.z0&&976<M.z1).map(M=>[M.c,M.w,!!M.Y,M.kol,M.L,...(M.Y?L.mosty.bod(M,-1175,976):[])]);return {P,r,near:n.near(-1175,976,9),y:n.yNear(-1175,976,9)}}
