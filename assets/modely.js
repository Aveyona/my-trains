(()=>{var yh="170";var fd=0,d0=1,dd=2;var Ru=1,pd=2,di=3,Bi=0,cn=1,Le=2,Ni=0,Vs=1,ia=2,p0=3,m0=4,md=5,cs=100,xd=101,gd=102,vd=103,yd=104,_d=200,Md=201,bd=202,Ed=203,Yc=204,Zc=205,Sd=206,wd=207,Td=208,Ad=209,Rd=210,Cd=211,Pd=212,Id=213,Ld=214,$c=0,Jc=1,Kc=2,qs=3,jc=4,Qc=5,tl=6,el=7,_h=0,Dd=1,zd=2,Fi=0,Ud=1,kd=2,Nd=3,Mh=4,Fd=5,Od=6,Bd=7;var Cu=300,Ys=301,Zs=302,nl=303,il=304,La=306,bn=1e3,us=1001,sl=1002,xn=1003,Hd=1004;var bo=1005;var ni=1006,uc=1007;var mi=1008;var vi=1009,Pu=1010,Iu=1011,Vr=1012,bh=1013,fs=1014,ii=1015,gs=1016,Eh=1017,Sh=1018,$s=1020,Lu=35902,Du=1021,zu=1022,Un=1023,Uu=1024,ku=1025,Gs=1026,Js=1027,wh=1028,Th=1029,Nu=1030,Ah=1031;var Rh=1033,jo=33776,Qo=33777,ta=33778,ea=33779,rl=35840,ol=35841,al=35842,cl=35843,ll=36196,hl=37492,ul=37496,fl=37808,dl=37809,pl=37810,ml=37811,xl=37812,gl=37813,vl=37814,yl=37815,_l=37816,Ml=37817,bl=37818,El=37819,Sl=37820,wl=37821,na=36492,Tl=36494,Al=36495,Fu=36283,Rl=36284,Cl=36285,Pl=36286;var sa=2300,Il=2301,fc=2302,x0=2400,g0=2401,v0=2402;var Vd=3200,Gd=3201;var Ch=0,Wd=1,ki="",pe="srgb",ir="srgb-linear",Da="linear",be="srgb";var ws=7680;var y0=519,Xd=512,qd=513,Yd=514,Ou=515,Zd=516,$d=517,Jd=518,Kd=519,_0=35044;var M0="300 es",xi=2e3,ra=2001,Hi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dc=Math.PI/180,oa=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function jd(i,t){return(i%t+t)%t}function pc(i,t,e){return(1-e)*i+e*t}function Rr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var It=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],g=s[0],x=s[3],p=s[6],v=s[1],_=s[4],y=s[7],T=s[2],w=s[5],A=s[8];return r[0]=o*g+a*v+l*T,r[3]=o*x+a*_+l*w,r[6]=o*p+a*y+l*A,r[1]=c*g+h*v+u*T,r[4]=c*x+h*_+u*w,r[7]=c*p+h*y+u*A,r[2]=f*g+d*v+m*T,r[5]=f*x+d*_+m*w,r[8]=f*p+d*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/m;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(a*n-s*o)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(mc.makeScale(t,e)),this}rotate(t){return this.premultiply(mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},mc=new se;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Qd(){let i=aa("canvas");return i.style.display="block",i}var b0={};function Nr(i){i in b0||(b0[i]=!0,console.warn(i))}function tp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ep(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function np(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ge={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===be&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===be&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?Da:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var E0=[.64,.33,.3,.6,.15,.06],S0=[.2126,.7152,.0722],w0=[.3127,.329],T0=new se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),A0=new se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge.define({[ir]:{primaries:E0,whitePoint:w0,transfer:Da,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:S0,workingColorSpaceConfig:{unpackColorSpace:pe},outputColorSpaceConfig:{drawingBufferColorSpace:pe}},[pe]:{primaries:E0,whitePoint:w0,transfer:be,toXYZ:T0,fromXYZ:A0,luminanceCoefficients:S0,outputColorSpaceConfig:{drawingBufferColorSpace:pe}}});var Ts,Ll=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=aa("canvas")),Ts.width=t.width,Ts.height=t.height;let n=Ts.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ip=0,ca=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xc(s[o].image)):r.push(xc(s[o]))}else r=xc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ll.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var sp=0,ln=class i extends Hi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=us,s=us,r=ni,o=mi,a=Un,l=vi,c=i.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=sr(),this.name="",this.source=new ca(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bn:t.x=t.x-Math.floor(t.x);break;case us:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bn:t.y=t.y-Math.floor(t.y);break;case us:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Cu;ln.DEFAULT_ANISOTROPY=1;var Ee=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],g=l[2],x=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,T=(p+1)/2,w=(h+f)/4,A=(u+g)/4,S=(m+x)/4;return _>y&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=w/n,r=A/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=A/r,s=S/r),this.set(n,s,r,e),this}let v=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(x-m)/v,this.y=(u-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dl=class extends Hi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ca(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends Dl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==m){let x=1-a,p=l*f+c*d+h*m+u*g,v=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),w=Math.atan2(T,p*v);x=Math.sin(x*w)/T,a=Math.sin(a*w)/T}let y=a*v;if(l=l*x+f*y,c=c*x+d*y,h=h*x+m*y,u=u*x+g*y,x===1-a){let T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-a*d,t[e+2]=c*m+h*d+a*f-l*u,t[e+3]=h*m-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(R0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(R0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return gc.copy(this).projectOnVector(t),this.sub(gc)}reflect(t){return this.sub(gc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gc=new O,R0=new ke,Nn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Cr),So.subVectors(this.max,Cr),As.subVectors(t.a,Cr),Rs.subVectors(t.b,Cr),Cs.subVectors(t.c,Cr),Pi.subVectors(Rs,As),Ii.subVectors(Cs,Rs),es.subVectors(As,Cs);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-es.z,es.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,es.z,0,-es.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-es.y,es.x,0];return!vc(e,As,Rs,Cs,So)||(e=[1,0,0,0,1,0,0,0,1],!vc(e,As,Rs,Cs,So))?!1:(wo.crossVectors(Pi,Ii),e=[wo.x,wo.y,wo.z],vc(e,As,Rs,Cs,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new O,new O,new O,new O,new O,new O,new O,new O],Ln=new O,Eo=new Nn,As=new O,Rs=new O,Cs=new O,Pi=new O,Ii=new O,es=new O,Cr=new O,So=new O,wo=new O,ns=new O;function vc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ns.fromArray(i,r);let a=s.x*Math.abs(ns.x)+s.y*Math.abs(ns.y)+s.z*Math.abs(ns.z),l=t.dot(ns),c=e.dot(ns),h=n.dot(ns);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var rp=new Nn,Pr=new O,yc=new O,Fn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Pr.subVectors(t,this.center);let e=Pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Pr.copy(t.center).add(yc)),this.expandByPoint(Pr.copy(t.center).sub(yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new O,_c=new O,To=new O,Li=new O,Mc=new O,Ao=new O,bc=new O,Gr=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(_c);let r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=Li.dot(this.direction),l=-Li.dot(To),c=Li.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*l-a,f=o*a-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let g=1/h;u*=g,f*=g,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_c).addScaledVector(To,f),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Mc.subVectors(e,t),Ao.subVectors(n,t),bc.crossVectors(Mc,Ao);let o=this.direction.dot(bc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let l=a*this.direction.dot(Ao.crossVectors(Li,Ao));if(l<0)return null;let c=a*this.direction.dot(Mc.cross(Li));if(c<0||l+c>o)return null;let h=-a*Li.dot(bc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Et=class i{constructor(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x)}set(t,e,n,s,r,o,a,l,c,h,u,f,d,m,g,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ps.setFromMatrixColumn(t,0).length(),r=1/Ps.setFromMatrixColumn(t,1).length(),o=1/Ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=m+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f+g*a,e[4]=m*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,g=c*u;e[0]=f-g*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,g=a*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=g-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-g*u}else if(t.order==="XZY"){let f=o*l,d=o*c,m=a*l,g=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(op,t,ap)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Di.crossVectors(n,pn),Di.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Di.crossVectors(n,pn)),Di.normalize(),Ro.crossVectors(pn,Di),s[0]=Di.x,s[4]=Ro.x,s[8]=pn.x,s[1]=Di.y,s[5]=Ro.y,s[9]=pn.y,s[2]=Di.z,s[6]=Ro.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],g=n[6],x=n[10],p=n[14],v=n[3],_=n[7],y=n[11],T=n[15],w=s[0],A=s[4],S=s[8],E=s[12],M=s[1],P=s[5],W=s[9],H=s[13],q=s[2],K=s[6],R=s[10],L=s[14],z=s[3],G=s[7],J=s[11],$=s[15];return r[0]=o*w+a*M+l*q+c*z,r[4]=o*A+a*P+l*K+c*G,r[8]=o*S+a*W+l*R+c*J,r[12]=o*E+a*H+l*L+c*$,r[1]=h*w+u*M+f*q+d*z,r[5]=h*A+u*P+f*K+d*G,r[9]=h*S+u*W+f*R+d*J,r[13]=h*E+u*H+f*L+d*$,r[2]=m*w+g*M+x*q+p*z,r[6]=m*A+g*P+x*K+p*G,r[10]=m*S+g*W+x*R+p*J,r[14]=m*E+g*H+x*L+p*$,r[3]=v*w+_*M+y*q+T*z,r[7]=v*A+_*P+y*K+T*G,r[11]=v*S+_*W+y*R+T*J,r[15]=v*E+_*H+y*L+T*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],g=t[7],x=t[11],p=t[15];return m*(+r*l*u-s*c*u-r*a*f+n*c*f+s*a*d-n*l*d)+g*(+e*l*d-e*c*f+r*o*f-s*o*d+s*c*h-r*l*h)+x*(+e*c*u-e*a*d-r*o*u+n*o*d+r*a*h-n*c*h)+p*(-s*a*h-e*l*u+e*a*f+s*o*u-n*o*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],g=t[13],x=t[14],p=t[15],v=u*x*c-g*f*c+g*l*d-a*x*d-u*l*p+a*f*p,_=m*f*c-h*x*c-m*l*d+o*x*d+h*l*p-o*f*p,y=h*g*c-m*u*c+m*a*d-o*g*d-h*a*p+o*u*p,T=m*u*l-h*g*l-m*a*f+o*g*f+h*a*x-o*u*x,w=e*v+n*_+s*y+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/w;return t[0]=v*A,t[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*p-n*f*p)*A,t[2]=(a*x*r-g*l*r+g*s*c-n*x*c-a*s*p+n*l*p)*A,t[3]=(u*l*r-a*f*r-u*s*c+n*f*c+a*s*d-n*l*d)*A,t[4]=_*A,t[5]=(h*x*r-m*f*r+m*s*d-e*x*d-h*s*p+e*f*p)*A,t[6]=(m*l*r-o*x*r-m*s*c+e*x*c+o*s*p-e*l*p)*A,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*d+e*l*d)*A,t[8]=y*A,t[9]=(m*u*r-h*g*r-m*n*d+e*g*d+h*n*p-e*u*p)*A,t[10]=(o*g*r-m*a*r+m*n*c-e*g*c-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*d-e*a*d)*A,t[12]=T*A,t[13]=(h*g*s-m*u*s+m*n*f-e*g*f-h*n*x+e*u*x)*A,t[14]=(m*a*s-o*g*s-m*n*l+e*g*l+o*n*x-e*a*x)*A,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*f+e*a*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,m=r*u,g=o*h,x=o*u,p=a*u,v=l*c,_=l*h,y=l*u,T=n.x,w=n.y,A=n.z;return s[0]=(1-(g+p))*T,s[1]=(d+y)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(d-y)*w,s[5]=(1-(f+p))*w,s[6]=(x+v)*w,s[7]=0,s[8]=(m+_)*A,s[9]=(x-v)*A,s[10]=(1-(f+g))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Dn.copy(this);let c=1/r,h=1/o,u=1/a;return Dn.elements[0]*=c,Dn.elements[1]*=c,Dn.elements[2]*=c,Dn.elements[4]*=h,Dn.elements[5]*=h,Dn.elements[6]*=h,Dn.elements[8]*=u,Dn.elements[9]*=u,Dn.elements[10]*=u,e.setFromRotationMatrix(Dn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xi){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,m;if(a===xi)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ra)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*c,d=(n+s)*h,m,g;if(a===xi)m=(o+r)*u,g=-2*u;else if(a===ra)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ps=new O,Dn=new Et,op=new O(0,0,0),ap=new O(1,1,1),Di=new O,Ro=new O,pn=new O,C0=new Et,P0=new ke,He=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return C0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(C0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return P0.setFromEuler(this),this.setFromQuaternion(P0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};He.DEFAULT_ORDER="XYZ";var ha=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cp=0,I0=new O,Is=new ke,hi=new Et,Co=new O,Ir=new O,lp=new O,hp=new ke,L0=new O(1,0,0),D0=new O(0,1,0),z0=new O(0,0,1),U0={type:"added"},up={type:"removed"},Ls={type:"childadded",child:null},Ec={type:"childremoved",child:null},Oe=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new He,n=new ke,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Et},normalMatrix:{value:new se}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.multiply(Is),this}rotateOnWorldAxis(t,e){return Is.setFromAxisAngle(t,e),this.quaternion.premultiply(Is),this}rotateX(t){return this.rotateOnAxis(L0,t)}rotateY(t){return this.rotateOnAxis(D0,t)}rotateZ(t){return this.rotateOnAxis(z0,t)}translateOnAxis(t,e){return I0.copy(t).applyQuaternion(this.quaternion),this.position.add(I0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(L0,t)}translateY(t){return this.translateOnAxis(D0,t)}translateZ(t){return this.translateOnAxis(z0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Ir,Co,this.up):hi.lookAt(Co,Ir,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(hi),this.quaternion.premultiply(Is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(U0),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(up),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(U0),Ls.child=t,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,lp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Oe.DEFAULT_UP=new O(0,1,0);Oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new O,ui=new O,Sc=new O,fi=new O,Ds=new O,zs=new O,k0=new O,wc=new O,Tc=new O,Ac=new O,Rc=new Ee,Cc=new Ee,Pc=new Ee,ls=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),zn.subVectors(t,e),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){zn.subVectors(s,e),ui.subVectors(n,e),Sc.subVectors(t,e);let o=zn.dot(zn),a=zn.dot(ui),l=zn.dot(Sc),c=ui.dot(ui),h=ui.dot(Sc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(o,fi.y),l.addScaledVector(a,fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Rc.setScalar(0),Cc.setScalar(0),Pc.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Pc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Rc,r.x),o.addScaledVector(Cc,r.y),o.addScaledVector(Pc,r.z),o}static isFrontFacing(t,e,n,s){return zn.subVectors(n,e),ui.subVectors(t,e),zn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return zn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),zn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),zs.subVectors(r,n),wc.subVectors(t,n);let l=Ds.dot(wc),c=zs.dot(wc);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,s);let h=Ds.dot(Tc),u=zs.dot(Tc);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Ds,o);Ac.subVectors(t,r);let d=Ds.dot(Ac),m=zs.dot(Ac);if(m>=0&&d<=m)return e.copy(r);let g=d*c-l*m;if(g<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(zs,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return k0.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(k0,a);let p=1/(x+g+f);return o=g*p,a=f*p,e.copy(n).addScaledVector(Ds,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function Ic(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=jd(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ic(o,r,t+1/3),this.g=Ic(o,r,t),this.b=Ic(o,r,t-1/3)}return ge.toWorkingColorSpace(this,s),this}setStyle(t,e=pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pe){let n=Hu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pe){return ge.fromWorkingColorSpace(tn.copy(this),t),Math.round(en(tn.r*255,0,255))*65536+Math.round(en(tn.g*255,0,255))*256+Math.round(en(tn.b*255,0,255))}getHexString(t=pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=pe){ge.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(zi),this.setHSL(zi.h+t,zi.s+e,zi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(zi),t.getHSL(Po);let n=pc(zi.h,Po.h,e),s=pc(zi.s,Po.s,e),r=pc(zi.l,Po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Bt;Bt.NAMES=Hu;var fp=0,On=class extends Hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=sr(),this.name="",this.blending=Vs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Zc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=y0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==Zc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==qs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==y0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Se=class extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Be=new O,Io=new It,$e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_0,this.updateRanges=[],this.gpuType=ii,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Io.fromBufferAttribute(this,e),Io.applyMatrix3(t),this.setXY(e,Io.x,Io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix3(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=an(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rr(e,this.array)),e}setX(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rr(e,this.array)),e}setY(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rr(e,this.array)),e}setW(t,e){return this.normalized&&(e=an(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=an(e,this.array),n=an(n,this.array),s=an(s,this.array),r=an(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_0&&(t.usage=this.usage),t}};var ua=class extends $e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var fa=class extends $e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ht=class extends $e{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=0,Mn=new Et,Lc=new Oe,Us=new O,mn=new Nn,Lr=new Nn,Xe=new O,ve=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?fa:ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return Lc.lookAt(t),Lc.updateMatrix(),this.applyMatrix4(Lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(mn.min,Lr.min),mn.expandByPoint(Xe),Xe.addVectors(mn.max,Lr.max),mn.expandByPoint(Xe)):(mn.expandByPoint(Lr.min),mn.expandByPoint(Lr.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Xe.fromBufferAttribute(a,c),l&&(Us.fromBufferAttribute(t,c),Xe.add(Us)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let S=0;S<n.count;S++)a[S]=new O,l[S]=new O;let c=new O,h=new O,u=new O,f=new It,d=new It,m=new It,g=new O,x=new O;function p(S,E,M){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,S),d.fromBufferAttribute(r,E),m.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),m.sub(f);let P=1/(d.x*m.y-m.x*d.y);isFinite(P)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(P),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(P),a[S].add(g),a[E].add(g),a[M].add(g),l[S].add(x),l[E].add(x),l[M].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let S=0,E=v.length;S<E;++S){let M=v[S],P=M.start,W=M.count;for(let H=P,q=P+W;H<q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let _=new O,y=new O,T=new O,w=new O;function A(S){T.fromBufferAttribute(s,S),w.copy(T);let E=a[S];_.copy(E),_.sub(T.multiplyScalar(T.dot(E))).normalize(),y.crossVectors(w,E);let P=y.dot(l[S])<0?-1:1;o.setXYZW(S,_.x,_.y,_.z,P)}for(let S=0,E=v.length;S<E;++S){let M=v[S],P=M.start,W=M.count;for(let H=P,q=P+W;H<q;H+=3)A(t.getX(H+0)),A(t.getX(H+1)),A(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new $e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,x),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let g=0,x=l.length;g<x;g++){a.isInterleavedBufferAttribute?d=l[g]*a.data.stride+a.offset:d=l[g]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new $e(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},N0=new Et,is=new Gr,Lo=new Fn,F0=new O,Do=new O,zo=new O,Uo=new O,Dc=new O,ko=new O,O0=new O,No=new O,xt=class extends Oe{constructor(t=new ve,e=new Se){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Dc.fromBufferAttribute(u,t),o?ko.addScaledVector(Dc,h):ko.addScaledVector(Dc.sub(e),h))}e.add(ko)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(r),is.copy(t.ray).recast(t.near),!(Lo.containsPoint(is.origin)===!1&&(is.intersectSphere(Lo,F0)===null||is.origin.distanceToSquared(F0)>(t.far-t.near)**2))&&(N0.copy(r).invert(),is.copy(t.ray).applyMatrix4(N0),!(n.boundingBox!==null&&is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,is)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],v=Math.max(x.start,d.start),_=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let w=a.getX(y),A=a.getX(y+1),S=a.getX(y+2);s=Fo(this,p,t,n,c,h,u,w,A,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(a.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=a.getX(x),_=a.getX(x+1),y=a.getX(x+2);s=Fo(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,g=f.length;m<g;m++){let x=f[m],p=o[x.materialIndex],v=Math.max(x.start,d.start),_=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let y=v,T=_;y<T;y+=3){let w=y,A=y+1,S=y+2;s=Fo(this,p,t,n,c,h,u,w,A,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=m,p=g;x<p;x+=3){let v=x,_=x+1,y=x+2;s=Fo(this,o,t,n,c,h,u,v,_,y),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function pp(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Bi,a),l===null)return null;No.copy(a),No.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(No);return c<e.near||c>e.far?null:{distance:c,point:No.clone(),object:i}}function Fo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Do),i.getVertexPosition(l,zo),i.getVertexPosition(c,Uo);let h=pp(i,t,e,n,Do,zo,Uo,O0);if(h){let u=new O;ls.getBarycoord(O0,Do,zo,Uo,u),s&&(h.uv=ls.getInterpolatedAttribute(s,a,l,c,u,new It)),r&&(h.uv1=ls.getInterpolatedAttribute(r,a,l,c,u,new It)),o&&(h.normal=ls.getInterpolatedAttribute(o,a,l,c,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new O,materialIndex:0};ls.getNormal(Do,zo,Uo,f.normal),h.face=f,h.barycoord=u}return h}var Re=class i extends ve{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(u,2));function m(g,x,p,v,_,y,T,w,A,S,E){let M=y/A,P=T/S,W=y/2,H=T/2,q=w/2,K=A+1,R=S+1,L=0,z=0,G=new O;for(let J=0;J<R;J++){let $=J*P-H;for(let rt=0;rt<K;rt++){let tt=rt*M-W;G[g]=tt*v,G[x]=$*_,G[p]=q,c.push(G.x,G.y,G.z),G[g]=0,G[x]=0,G[p]=w>0?1:-1,h.push(G.x,G.y,G.z),u.push(rt/A),u.push(1-J/S),L+=1}}for(let J=0;J<S;J++)for(let $=0;$<A;$++){let rt=f+$+K*J,tt=f+$+K*(J+1),k=f+($+1)+K*(J+1),j=f+($+1)+K*J;l.push(rt,tt,j),l.push(tt,k,j),z+=6}a.addGroup(d,z,E),d+=z,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function sn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function mp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var xp={clone:Ks,merge:sn},gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gp,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=mp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},da=class extends Oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=xi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new O,B0=new It,H0=new It,Ze=class extends da{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oa*2*Math.atan(Math.tan(dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,B0,H0),e.subVectors(H0,B0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(dc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ks=-90,Ns=1,Ul=class extends Oe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(ks,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Ze(ks,Ns,t,e);r.layers=this.layers,this.add(r);let o=new Ze(ks,Ns,t,e);o.layers=this.layers,this.add(o);let a=new Ze(ks,Ns,t,e);a.layers=this.layers,this.add(a);let l=new Ze(ks,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Ze(ks,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pa=class extends ln{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ys,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},kl=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Re(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Ni});r.uniforms.tEquirect.value=e;let o=new xt(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=ni),new Ul(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},zc=new O,yp=new O,_p=new se,pi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zc.subVectors(n,e).cross(yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(zc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||_p.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ss=new Fn,Oo=new O,Wr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],g=s[10],x=s[11],p=s[12],v=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,x-d,y-p).normalize(),n[1].setComponents(l+r,f+c,x+d,y+p).normalize(),n[2].setComponents(l+o,f+h,x+m,y+v).normalize(),n[3].setComponents(l-o,f-h,x-m,y-v).normalize(),n[4].setComponents(l-a,f-u,x-g,y-_).normalize(),e===xi)n[5].setComponents(l+a,f+u,x+g,y+_).normalize();else if(e===ra)n[5].setComponents(a,u,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ss.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ss.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ss)}intersectsSprite(t){return ss.center.set(0,0,0),ss.radius=.7071067811865476,ss.applyMatrix4(t.matrixWorld),this.intersectsSphere(ss)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Gu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],g=u[d];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Me=class i extends ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],m=[],g=[],x=[];for(let p=0;p<h;p++){let v=p*f-o;for(let _=0;_<c;_++){let y=_*u-r;m.push(y,-v,0),g.push(0,0,1),x.push(_/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<a;v++){let _=v+c*p,y=v+c*(p+1),T=v+1+c*(p+1),w=v+1+c*p;d.push(_,y,w),d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ep=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Sp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ap=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Pp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Dp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Up=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,kp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,qp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$p=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,hm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,um=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,pm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,_m=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,bm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Im=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ym=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$m=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Km=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,s1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,r1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,o1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,a1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,l1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,h1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,u1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,m1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,x1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,v1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,_1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,M1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,R1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,C1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,P1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,I1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,z1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,U1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,k1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,N1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,B1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,V1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,q1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Z1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,J1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,K1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,j1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Q1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,te={alphahash_fragment:bp,alphahash_pars_fragment:Ep,alphamap_fragment:Sp,alphamap_pars_fragment:wp,alphatest_fragment:Tp,alphatest_pars_fragment:Ap,aomap_fragment:Rp,aomap_pars_fragment:Cp,batching_pars_vertex:Pp,batching_vertex:Ip,begin_vertex:Lp,beginnormal_vertex:Dp,bsdfs:zp,iridescence_fragment:Up,bumpmap_pars_fragment:kp,clipping_planes_fragment:Np,clipping_planes_pars_fragment:Fp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:Hp,color_pars_fragment:Vp,color_pars_vertex:Gp,color_vertex:Wp,common:Xp,cube_uv_reflection_fragment:qp,defaultnormal_vertex:Yp,displacementmap_pars_vertex:Zp,displacementmap_vertex:$p,emissivemap_fragment:Jp,emissivemap_pars_fragment:Kp,colorspace_fragment:jp,colorspace_pars_fragment:Qp,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:om,fog_fragment:am,fog_pars_fragment:cm,gradientmap_pars_fragment:lm,lightmap_pars_fragment:hm,lights_lambert_fragment:um,lights_lambert_pars_fragment:fm,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:xm,lights_phong_fragment:gm,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:_m,lights_fragment_begin:Mm,lights_fragment_maps:bm,lights_fragment_end:Em,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:wm,logdepthbuf_pars_vertex:Tm,logdepthbuf_vertex:Am,map_fragment:Rm,map_pars_fragment:Cm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:zm,morphcolor_vertex:Um,morphnormal_vertex:km,morphtarget_pars_vertex:Nm,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:Hm,normal_pars_vertex:Vm,normal_vertex:Gm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:Ym,iridescence_pars_fragment:Zm,opaque_fragment:$m,packing:Jm,premultiplied_alpha_fragment:Km,project_vertex:jm,dithering_fragment:Qm,dithering_pars_fragment:t1,roughnessmap_fragment:e1,roughnessmap_pars_fragment:n1,shadowmap_pars_fragment:i1,shadowmap_pars_vertex:s1,shadowmap_vertex:r1,shadowmask_pars_fragment:o1,skinbase_vertex:a1,skinning_pars_vertex:c1,skinning_vertex:l1,skinnormal_vertex:h1,specularmap_fragment:u1,specularmap_pars_fragment:f1,tonemapping_fragment:d1,tonemapping_pars_fragment:p1,transmission_fragment:m1,transmission_pars_fragment:x1,uv_pars_fragment:g1,uv_pars_vertex:v1,uv_vertex:y1,worldpos_vertex:_1,background_vert:M1,background_frag:b1,backgroundCube_vert:E1,backgroundCube_frag:S1,cube_vert:w1,cube_frag:T1,depth_vert:A1,depth_frag:R1,distanceRGBA_vert:C1,distanceRGBA_frag:P1,equirect_vert:I1,equirect_frag:L1,linedashed_vert:D1,linedashed_frag:z1,meshbasic_vert:U1,meshbasic_frag:k1,meshlambert_vert:N1,meshlambert_frag:F1,meshmatcap_vert:O1,meshmatcap_frag:B1,meshnormal_vert:H1,meshnormal_frag:V1,meshphong_vert:G1,meshphong_frag:W1,meshphysical_vert:X1,meshphysical_frag:q1,meshtoon_vert:Y1,meshtoon_frag:Z1,points_vert:$1,points_frag:J1,shadow_vert:K1,shadow_frag:j1,sprite_vert:Q1,sprite_frag:tx},Pt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},ei={basic:{uniforms:sn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:sn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:sn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:sn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:sn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:sn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:sn([Pt.points,Pt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:sn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:sn([Pt.common,Pt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:sn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:sn([Pt.sprite,Pt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:sn([Pt.common,Pt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:sn([Pt.lights,Pt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};ei.physical={uniforms:sn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Bo={r:0,b:0,g:0},rs=new He,ex=new Et;function nx(i,t,e,n,s,r,o){let a=new Bt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(v){let _=v.isScene===!0?v.background:null;return _&&_.isTexture&&(_=(v.backgroundBlurriness>0?e:t).get(_)),_}function g(v){let _=!1,y=m(v);y===null?p(a,l):y&&y.isColor&&(p(y,1),_=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(v,_){let y=m(_);y&&(y.isCubeTexture||y.mapping===La)?(h===void 0&&(h=new xt(new Re(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ks(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),rs.copy(_.backgroundRotation),rs.x*=-1,rs.y*=-1,rs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(rs.y*=-1,rs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(rs)),h.material.toneMapped=ge.getTransfer(y.colorSpace)!==be,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new xt(new Me(2,2),new si({name:"BackgroundMaterial",uniforms:Ks(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ge.getTransfer(y.colorSpace)!==be,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,_){v.getRGB(Bo,Vu(i)),n.buffers.color.setClear(Bo.r,Bo.g,Bo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(v,_=1){a.set(v),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(a,l)},render:g,addToRenderList:x}}function ix(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,P,W,H,q){let K=!1,R=u(H,W,P);r!==R&&(r=R,c(r.object)),K=d(M,H,W,q),K&&m(M,H,W,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,y(M,P,W,H),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,P,W){let H=W.wireframe===!0,q=n[M.id];q===void 0&&(q={},n[M.id]=q);let K=q[P.id];K===void 0&&(K={},q[P.id]=K);let R=K[H];return R===void 0&&(R=f(l()),K[H]=R),R}function f(M){let P=[],W=[],H=[];for(let q=0;q<e;q++)P[q]=0,W[q]=0,H[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:W,attributeDivisors:H,object:M,attributes:{},index:null}}function d(M,P,W,H){let q=r.attributes,K=P.attributes,R=0,L=W.getAttributes();for(let z in L)if(L[z].location>=0){let J=q[z],$=K[z];if($===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),J===void 0||J.attribute!==$||$&&J.data!==$.data)return!0;R++}return r.attributesNum!==R||r.index!==H}function m(M,P,W,H){let q={},K=P.attributes,R=0,L=W.getAttributes();for(let z in L)if(L[z].location>=0){let J=K[z];J===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let $={};$.attribute=J,J&&J.data&&($.data=J.data),q[z]=$,R++}r.attributes=q,r.attributesNum=R,r.index=H}function g(){let M=r.newAttributes;for(let P=0,W=M.length;P<W;P++)M[P]=0}function x(M){p(M,0)}function p(M,P){let W=r.newAttributes,H=r.enabledAttributes,q=r.attributeDivisors;W[M]=1,H[M]===0&&(i.enableVertexAttribArray(M),H[M]=1),q[M]!==P&&(i.vertexAttribDivisor(M,P),q[M]=P)}function v(){let M=r.newAttributes,P=r.enabledAttributes;for(let W=0,H=P.length;W<H;W++)P[W]!==M[W]&&(i.disableVertexAttribArray(W),P[W]=0)}function _(M,P,W,H,q,K,R){R===!0?i.vertexAttribIPointer(M,P,W,q,K):i.vertexAttribPointer(M,P,W,H,q,K)}function y(M,P,W,H){g();let q=H.attributes,K=W.getAttributes(),R=P.defaultAttributeValues;for(let L in K){let z=K[L];if(z.location>=0){let G=q[L];if(G===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let J=G.normalized,$=G.itemSize,rt=t.get(G);if(rt===void 0)continue;let tt=rt.buffer,k=rt.type,j=rt.bytesPerElement,mt=k===i.INT||k===i.UNSIGNED_INT||G.gpuType===bh;if(G.isInterleavedBufferAttribute){let Mt=G.data,zt=Mt.stride,Wt=G.offset;if(Mt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<z.locationSize;Ut++)p(z.location+Ut,Mt.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let Ut=0;Ut<z.locationSize;Ut++)x(z.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Ut=0;Ut<z.locationSize;Ut++)_(z.location+Ut,$/z.locationSize,k,J,zt*j,(Wt+$/z.locationSize*Ut)*j,mt)}else{if(G.isInstancedBufferAttribute){for(let Mt=0;Mt<z.locationSize;Mt++)p(z.location+Mt,G.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)x(z.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Mt=0;Mt<z.locationSize;Mt++)_(z.location+Mt,$/z.locationSize,k,J,$*j,$/z.locationSize*Mt*j,mt)}}else if(R!==void 0){let J=R[L];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(z.location,J);break;case 3:i.vertexAttrib3fv(z.location,J);break;case 4:i.vertexAttrib4fv(z.location,J);break;default:i.vertexAttrib1fv(z.location,J)}}}}v()}function T(){S();for(let M in n){let P=n[M];for(let W in P){let H=P[W];for(let q in H)h(H[q].object),delete H[q];delete P[W]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let P=n[M.id];for(let W in P){let H=P[W];for(let q in H)h(H[q].object),delete H[q];delete P[W]}delete n[M.id]}function A(M){for(let P in n){let W=n[P];if(W[M.id]===void 0)continue;let H=W[M.id];for(let q in H)h(H[q].object),delete H[q];delete W[M.id]}}function S(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:x,disableUnusedAttributes:v}}function sx(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*f[g];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function rx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Un&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==vi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ii&&!S)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function ox(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pi,a=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||m===null||m.length===0||r&&!x)r?h(null):c();else{let v=r?0:n,_=v*4,y=p.clippingState||null;l.value=y,y=h(m,f,_,d);for(let T=0;T!==_;++T)y[T]=e[T];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,m!==!0||x===null){let p=d+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(x===null||x.length<p)&&(x=new Float32Array(p));for(let _=0,y=d;_!==g;++_,y+=4)o.copy(u[_]).applyMatrix4(v,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function ax(i){let t=new WeakMap;function e(o,a){return a===nl?o.mapping=Ys:a===il&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===nl||a===il)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kl(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var js=class extends da{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,V0=[.125,.215,.35,.446,.526,.582],hs=20,Uc=new js,G0=new Bt,kc=null,Nc=0,Fc=0,Oc=!1,as=(1+Math.sqrt(5))/2,Fs=1/as,W0=[new O(-as,Fs,0),new O(as,Fs,0),new O(-Fs,0,as),new O(Fs,0,as),new O(0,as,-Fs),new O(0,as,Fs),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],ma=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){kc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=q0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kc,Nc,Fc),this._renderer.xr.enabled=Oc,t.scissorTest=!1,Ho(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:gs,format:Un,colorSpace:ir,depthBuffer:!1},s=X0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=X0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cx(r)),this._blurMaterial=lx(r,t,e)}return s}_compileMaterial(t){let e=new xt(this._lodPlanes[0],t);this._renderer.compile(e,Uc)}_sceneToCubeUV(t,e,n,s){let a=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(G0),h.toneMapping=Fi,h.autoClear=!1;let d=new Se({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),m=new xt(new Re,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(G0),g=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):v===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let _=this._cubeSize;Ho(s,v*_,p>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(m,a),h.render(t,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ys||t.mapping===Zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Y0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=q0());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Ho(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Uc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=W0[(s-r-1)%W0.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new xt(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*hs-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):hs;x>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${hs}`);let p=[],v=0;for(let A=0;A<hs;++A){let S=A/g,E=Math.exp(-S*S/2);p.push(E),A===0?v+=E:A<x&&(v+=2*E)}for(let A=0;A<p.length;A++)p[A]=p[A]/v;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let y=this._sizeLods[s],T=3*y*(s>_-Bs?s-_+Bs:0),w=4*(this._cubeSize-y);Ho(e,T,w,3*y,2*y),l.setRenderTarget(e),l.render(u,Uc)}};function cx(i){let t=[],e=[],n=[],s=i,r=i-Bs+1+V0.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Bs?l=V0[o-i+Bs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,g=3,x=2,p=1,v=new Float32Array(g*m*d),_=new Float32Array(x*m*d),y=new Float32Array(p*m*d);for(let w=0;w<d;w++){let A=w%3*2/3-1,S=w>2?0:-1,E=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];v.set(E,g*m*w),_.set(f,x*m*w);let M=[w,w,w,w,w,w];y.set(M,p*m*w)}let T=new ve;T.setAttribute("position",new $e(v,g)),T.setAttribute("uv",new $e(_,x)),T.setAttribute("faceIndex",new $e(y,p)),t.push(T),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function X0(i,t,e){let n=new kn(i,t,e);return n.texture.mapping=La,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ho(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function lx(i,t,e){let n=new Float32Array(hs),s=new O(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function q0(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Y0(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ph(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Ph(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===nl||l===il,h=l===Ys||l===Zs;if(c||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new ma(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new ma(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ux(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Nr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fx(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);for(let m in f.morphAttributes){let g=f.morphAttributes[m];for(let x=0,p=g.length;x<p;x++)t.remove(g[x])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let m in f)t.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let g=d[m];for(let x=0,p=g.length;x<p;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,m=u.attributes.position,g=0;if(d!==null){let v=d.array;g=d.version;for(let _=0,y=v.length;_<y;_+=3){let T=v[_+0],w=v[_+1],A=v[_+2];f.push(T,w,w,A,A,T)}}else if(m!==void 0){let v=m.array;g=m.version;for(let _=0,y=v.length/3-1;_<y;_+=3){let T=_+0,w=_+1,A=_+2;f.push(T,w,w,A,A,T)}}else return;let x=new(Bu(f)?fa:ua)(f,1);x.version=g;let p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function dx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function c(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,r,f*o,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let x=0;for(let p=0;p<m;p++)x+=d[p];e.update(x,n,1)}function u(f,d,m,g){if(m===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)c(f[p]/o,d[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,m);let p=0;for(let v=0;v<m;v++)p+=d[v]*g[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function px(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mx(i,t,e){let n=new WeakMap,s=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let E=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let y=a.attributes.position.count*_,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let w=new Float32Array(y*T*4*u),A=new la(w,y,T,u);A.type=ii,A.needsUpdate=!0;let S=_*4;for(let M=0;M<u;M++){let P=x[M],W=p[M],H=v[M],q=y*T*4*M;for(let K=0;K<P.count;K++){let R=K*S;d===!0&&(s.fromBufferAttribute(P,K),w[q+R+0]=s.x,w[q+R+1]=s.y,w[q+R+2]=s.z,w[q+R+3]=0),m===!0&&(s.fromBufferAttribute(W,K),w[q+R+4]=s.x,w[q+R+5]=s.y,w[q+R+6]=s.z,w[q+R+7]=0),g===!0&&(s.fromBufferAttribute(H,K),w[q+R+8]=s.x,w[q+R+9]=s.y,w[q+R+10]=s.z,w[q+R+11]=H.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new It(y,T)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function xx(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var xa=class extends ln{constructor(t,e,n,s,r,o,a,l,c,h=Gs){if(h!==Gs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Gs&&(n=fs),n===void 0&&h===Js&&(n=$s),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Wu=new ln,Z0=new xa(1,1),Xu=new la,qu=new zl,Yu=new pa,$0=[],J0=[],K0=new Float32Array(16),j0=new Float32Array(9),Q0=new Float32Array(4);function rr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$0[s];if(r===void 0&&(r=new Float32Array(s),$0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ve(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ge(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function za(i,t){let e=J0[t];e===void 0&&(e=new Int32Array(t),J0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2fv(this.addr,t),Ge(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ve(e,t))return;i.uniform3fv(this.addr,t),Ge(e,t)}}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4fv(this.addr,t),Ge(e,t)}}function Mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;Q0.set(n),i.uniformMatrix2fv(this.addr,!1,Q0),Ge(e,n)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;j0.set(n),i.uniformMatrix3fv(this.addr,!1,j0),Ge(e,n)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ve(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ge(e,t)}else{if(Ve(e,n))return;K0.set(n),i.uniformMatrix4fv(this.addr,!1,K0),Ge(e,n)}}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2iv(this.addr,t),Ge(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3iv(this.addr,t),Ge(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4iv(this.addr,t),Ge(e,t)}}function Rx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ve(e,t))return;i.uniform2uiv(this.addr,t),Ge(e,t)}}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ve(e,t))return;i.uniform3uiv(this.addr,t),Ge(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ve(e,t))return;i.uniform4uiv(this.addr,t),Ge(e,t)}}function Lx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Z0.compareFunction=Ou,r=Z0):r=Wu,e.setTexture2D(t||r,s)}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||qu,s)}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yu,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Xu,s)}function kx(i){switch(i){case 5126:return gx;case 35664:return vx;case 35665:return yx;case 35666:return _x;case 35674:return Mx;case 35675:return bx;case 35676:return Ex;case 5124:case 35670:return Sx;case 35667:case 35671:return wx;case 35668:case 35672:return Tx;case 35669:case 35673:return Ax;case 5125:return Rx;case 36294:return Cx;case 36295:return Px;case 36296:return Ix;case 35678:case 36198:case 36298:case 36306:case 35682:return Lx;case 35679:case 36299:case 36307:return Dx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Ux}}function Nx(i,t){i.uniform1fv(this.addr,t)}function Fx(i,t){let e=rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Ox(i,t){let e=rr(t,this.size,3);i.uniform3fv(this.addr,e)}function Bx(i,t){let e=rr(t,this.size,4);i.uniform4fv(this.addr,e)}function Hx(i,t){let e=rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vx(i,t){let e=rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gx(i,t){let e=rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wx(i,t){i.uniform1iv(this.addr,t)}function Xx(i,t){i.uniform2iv(this.addr,t)}function qx(i,t){i.uniform3iv(this.addr,t)}function Yx(i,t){i.uniform4iv(this.addr,t)}function Zx(i,t){i.uniform1uiv(this.addr,t)}function $x(i,t){i.uniform2uiv(this.addr,t)}function Jx(i,t){i.uniform3uiv(this.addr,t)}function Kx(i,t){i.uniform4uiv(this.addr,t)}function jx(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Wu,r[o])}function Qx(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qu,r[o])}function tg(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yu,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=za(e,s);Ve(n,r)||(i.uniform1iv(this.addr,r),Ge(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Xu,r[o])}function ng(i){switch(i){case 5126:return Nx;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return Hx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Wx;case 35667:case 35671:return Xx;case 35668:case 35672:return qx;case 35669:case 35673:return Yx;case 5125:return Zx;case 36294:return $x;case 36295:return Jx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var Nl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=kx(e.type)}},Fl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},Ol=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function tu(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){let n=i.name,s=n.length;for(Bc.lastIndex=0;;){let r=Bc.exec(n),o=Bc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){tu(e,c===void 0?new Nl(a,i,t):new Fl(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ol(a),tu(e,u)),e=u}}}var Xs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);ig(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function eu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sg=37297,rg=0;function og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var nu=new se;function ag(i){ge._getMatrix(nu,ge.workingColorSpace,i);let t=`mat3( ${nu.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Da:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function iu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+og(i.getShaderSource(t),o)}else return s}function cg(i,t){let e=ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case Ud:e="Linear";break;case kd:e="Reinhard";break;case Nd:e="Cineon";break;case Mh:e="ACESFilmic";break;case Od:e="AgX";break;case Bd:e="Neutral";break;case Fd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vo=new O;function hg(){ge.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ug(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fr).join(`
`)}function fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Fr(i){return i!==""}function su(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ru(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(pg,xg)}var mg=new Map;function xg(i,t){let e=te[t];if(e===void 0){let n=mg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bl(e)}var gg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ou(i){return i.replace(gg,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function _g(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case La:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Zs:t="ENVMAP_MODE_REFRACTION";break}return t}function bg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _h:t="ENVMAP_BLENDING_MULTIPLY";break;case Dd:t="ENVMAP_BLENDING_MIX";break;case zd:t="ENVMAP_BLENDING_ADD";break}return t}function Eg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Sg(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yg(e),c=_g(e),h=Mg(e),u=bg(e),f=Eg(e),d=ug(e),m=fg(r),g=s.createProgram(),x,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Fr).join(`
`),p.length>0&&(p+=`
`)):(x=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fr).join(`
`),p=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fi?"#define TONE_MAPPING":"",e.toneMapping!==Fi?te.tonemapping_pars_fragment:"",e.toneMapping!==Fi?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Fr).join(`
`)),o=Bl(o),o=su(o,e),o=ru(o,e),a=Bl(a),a=su(a,e),a=ru(a,e),o=ou(o),a=ou(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===M0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===M0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=v+x+o,y=v+p+a,T=eu(s,s.VERTEX_SHADER,_),w=eu(s,s.FRAGMENT_SHADER,y);s.attachShader(g,T),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(P){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(g).trim(),H=s.getShaderInfoLog(T).trim(),q=s.getShaderInfoLog(w).trim(),K=!0,R=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,w);else{let L=iu(s,T,"vertex"),z=iu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+W+`
`+L+`
`+z)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(H===""||q==="")&&(R=!1);R&&(P.diagnostics={runnable:K,programLog:W,vertexShader:{log:H,prefix:x},fragmentShader:{log:q,prefix:p}})}s.deleteShader(T),s.deleteShader(w),S=new Xs(s,g),E=dg(s,g)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(g,sg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}var wg=0,Hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vl(t),e.set(t,n)),n}},Vl=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Tg(i,t,e,n,s,r,o){let a=new ha,l=new Hl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function x(E,M,P,W,H){let q=W.fog,K=H.geometry,R=E.isMeshStandardMaterial?W.environment:null,L=(E.isMeshStandardMaterial?e:t).get(E.envMap||R),z=L&&L.mapping===La?L.image.height:null,G=m[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let J=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$=J!==void 0?J.length:0,rt=0;K.morphAttributes.position!==void 0&&(rt=1),K.morphAttributes.normal!==void 0&&(rt=2),K.morphAttributes.color!==void 0&&(rt=3);let tt,k,j,mt;if(G){let xe=ei[G];tt=xe.vertexShader,k=xe.fragmentShader}else tt=E.vertexShader,k=E.fragmentShader,l.update(E),j=l.getVertexShaderID(E),mt=l.getFragmentShaderID(E);let Mt=i.getRenderTarget(),zt=i.state.buffers.depth.getReversed(),Wt=H.isInstancedMesh===!0,Ut=H.isBatchedMesh===!0,oe=!!E.map,Jt=!!E.matcap,ae=!!L,Z=!!E.aoMap,ee=!!E.lightMap,Xt=!!E.bumpMap,Zt=!!E.normalMap,Lt=!!E.displacementMap,me=!!E.emissiveMap,Ft=!!E.metalnessMap,U=!!E.roughnessMap,C=E.anisotropy>0,Q=E.clearcoat>0,ut=E.dispersion>0,ft=E.iridescence>0,lt=E.sheen>0,Gt=E.transmission>0,wt=C&&!!E.anisotropyMap,At=Q&&!!E.clearcoatMap,he=Q&&!!E.clearcoatNormalMap,yt=Q&&!!E.clearcoatRoughnessMap,Dt=ft&&!!E.iridescenceMap,Yt=ft&&!!E.iridescenceThicknessMap,Kt=lt&&!!E.sheenColorMap,kt=lt&&!!E.sheenRoughnessMap,ce=!!E.specularMap,ct=!!E.specularColorMap,le=!!E.specularIntensityMap,Y=Gt&&!!E.transmissionMap,Rt=Gt&&!!E.thicknessMap,it=!!E.gradientMap,nt=!!E.alphaMap,bt=E.alphaTest>0,gt=!!E.alphaHash,Nt=!!E.extensions,ne=Fi;E.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(ne=i.toneMapping);let de={shaderID:G,shaderType:E.type,shaderName:E.name,vertexShader:tt,fragmentShader:k,defines:E.defines,customVertexShaderID:j,customFragmentShaderID:mt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&H._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&H.instanceColor!==null,instancingMorph:Wt&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Mt===null?i.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:ir,alphaToCoverage:!!E.alphaToCoverage,map:oe,matcap:Jt,envMap:ae,envMapMode:ae&&L.mapping,envMapCubeUVHeight:z,aoMap:Z,lightMap:ee,bumpMap:Xt,normalMap:Zt,displacementMap:f&&Lt,emissiveMap:me,normalMapObjectSpace:Zt&&E.normalMapType===Wd,normalMapTangentSpace:Zt&&E.normalMapType===Ch,metalnessMap:Ft,roughnessMap:U,anisotropy:C,anisotropyMap:wt,clearcoat:Q,clearcoatMap:At,clearcoatNormalMap:he,clearcoatRoughnessMap:yt,dispersion:ut,iridescence:ft,iridescenceMap:Dt,iridescenceThicknessMap:Yt,sheen:lt,sheenColorMap:Kt,sheenRoughnessMap:kt,specularMap:ce,specularColorMap:ct,specularIntensityMap:le,transmission:Gt,transmissionMap:Y,thicknessMap:Rt,gradientMap:it,opaque:E.transparent===!1&&E.blending===Vs&&E.alphaToCoverage===!1,alphaMap:nt,alphaTest:bt,alphaHash:gt,combine:E.combine,mapUv:oe&&g(E.map.channel),aoMapUv:Z&&g(E.aoMap.channel),lightMapUv:ee&&g(E.lightMap.channel),bumpMapUv:Xt&&g(E.bumpMap.channel),normalMapUv:Zt&&g(E.normalMap.channel),displacementMapUv:Lt&&g(E.displacementMap.channel),emissiveMapUv:me&&g(E.emissiveMap.channel),metalnessMapUv:Ft&&g(E.metalnessMap.channel),roughnessMapUv:U&&g(E.roughnessMap.channel),anisotropyMapUv:wt&&g(E.anisotropyMap.channel),clearcoatMapUv:At&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:Yt&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:kt&&g(E.sheenRoughnessMap.channel),specularMapUv:ce&&g(E.specularMap.channel),specularColorMapUv:ct&&g(E.specularColorMap.channel),specularIntensityMapUv:le&&g(E.specularIntensityMap.channel),transmissionMapUv:Y&&g(E.transmissionMap.channel),thicknessMapUv:Rt&&g(E.thicknessMap.channel),alphaMapUv:nt&&g(E.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Zt||C),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!K.attributes.uv&&(oe||nt),fog:!!q,useFog:E.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:zt,skinning:H.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ne,decodeVideoTexture:oe&&E.map.isVideoTexture===!0&&ge.getTransfer(E.map.colorSpace)===be,decodeVideoTextureEmissive:me&&E.emissiveMap.isVideoTexture===!0&&ge.getTransfer(E.emissiveMap.colorSpace)===be,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Le,flipSided:E.side===cn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Nt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&E.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(E){let M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)M.push(P),M.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(v(M,E),_(M,E),M.push(i.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function _(E,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),E.push(a.mask)}function y(E){let M=m[E.type],P;if(M){let W=ei[M];P=xp.clone(W.uniforms)}else P=E.uniforms;return P}function T(E,M){let P;for(let W=0,H=h.length;W<H;W++){let q=h[W];if(q.cacheKey===M){P=q,++P.usedTimes;break}}return P===void 0&&(P=new Sg(i,M,E,r),h.push(P)),P}function w(E){if(--E.usedTimes===0){let M=h.indexOf(E);h[M]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function S(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:h,dispose:S}}function Ag(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function cu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,m,g,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),t++,p}function a(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,m,g,x){let p=o(u,f,d,m,g,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Rg),n.length>1&&n.sort(f||cu),s.length>1&&s.sort(f||cu)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new lu,i.set(n,[o])):s>=r.length?(o=new lu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Bt};break;case"SpotLight":e={position:new O,direction:new O,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lg=0;function Dg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function zg(i){let t=new Pg,e=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new O);let s=new O,r=new Et,o=new Et;function a(c){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,m=0,g=0,x=0,p=0,v=0,_=0,y=0,T=0,w=0,A=0;c.sort(Dg);for(let E=0,M=c.length;E<M;E++){let P=c[E],W=P.color,H=P.intensity,q=P.distance,K=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=W.r*H,u+=W.g*H,f+=W.b*H;else if(P.isLightProbe){for(let R=0;R<9;R++)n.probe[R].addScaledVector(P.sh.coefficients[R],H);A++}else if(P.isDirectionalLight){let R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,z=e.get(P);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=K,n.directionalShadowMatrix[d]=P.shadow.matrix,v++}n.directional[d]=R,d++}else if(P.isSpotLight){let R=t.get(P);R.position.setFromMatrixPosition(P.matrixWorld),R.color.copy(W).multiplyScalar(H),R.distance=q,R.coneCos=Math.cos(P.angle),R.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),R.decay=P.decay,n.spot[g]=R;let L=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,L.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[g]=L.matrix,P.castShadow){let z=e.get(P);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=K,y++}g++}else if(P.isRectAreaLight){let R=t.get(P);R.color.copy(W).multiplyScalar(H),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),n.rectArea[x]=R,x++}else if(P.isPointLight){let R=t.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),R.distance=P.distance,R.decay=P.decay,P.castShadow){let L=P.shadow,z=e.get(P);z.shadowIntensity=L.intensity,z.shadowBias=L.bias,z.shadowNormalBias=L.normalBias,z.shadowRadius=L.radius,z.shadowMapSize=L.mapSize,z.shadowCameraNear=L.camera.near,z.shadowCameraFar=L.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=P.shadow.matrix,_++}n.point[m]=R,m++}else if(P.isHemisphereLight){let R=t.get(P);R.skyColor.copy(P.color).multiplyScalar(H),R.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[p]=R,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==g||S.rectAreaLength!==x||S.hemiLength!==p||S.numDirectionalShadows!==v||S.numPointShadows!==_||S.numSpotShadows!==y||S.numSpotMaps!==T||S.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=A,S.directionalLength=d,S.pointLength=m,S.spotLength=g,S.rectAreaLength=x,S.hemiLength=p,S.numDirectionalShadows=v,S.numPointShadows=_,S.numSpotShadows=y,S.numSpotMaps=T,S.numLightProbes=A,n.version=Lg++)}function l(c,h){let u=0,f=0,d=0,m=0,g=0,x=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(x),d++}else if(_.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(x),f++}else if(_.isHemisphereLight){let y=n.hemi[g];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:n}}function hu(i){let t=new zg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Ug(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new hu(i),t.set(s,[a])):r>=o.length?(a=new hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gl=class extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wl=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},kg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Fg(i,t,e){let n=new Wr,s=new It,r=new It,o=new Ee,a=new Gl({depthPacking:Gd}),l=new Wl,c={},h=e.maxTextureSize,u={[Bi]:cn,[cn]:Bi,[Le]:Le},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:kg,fragmentShader:Ng}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new xt(m,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let p=this.type;this.render=function(w,A,S){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;let E=i.getRenderTarget(),M=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Ni),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let H=p!==di&&this.type===di,q=p===di&&this.type!==di;for(let K=0,R=w.length;K<R;K++){let L=w[K],z=L.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let G=z.getFrameExtents();if(s.multiply(G),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,z.mapSize.y=r.y)),z.map===null||H===!0||q===!0){let $=this.type!==di?{minFilter:xn,magFilter:xn}:{};z.map!==null&&z.map.dispose(),z.map=new kn(s.x,s.y,$),z.map.texture.name=L.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let J=z.getViewportCount();for(let $=0;$<J;$++){let rt=z.getViewport($);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),W.viewport(o),z.updateMatrices(L,$),n=z.getFrustum(),y(A,S,z.camera,L,this.type)}z.isPointLightShadow!==!0&&this.type===di&&v(z,S),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(E,M,P)};function v(w,A){let S=t.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new kn(s.x,s.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(A,null,S,f,g,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(A,null,S,d,g,null)}function _(w,A,S,E){let M=null,P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)M=P;else if(M=S.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let W=M.uuid,H=A.uuid,q=c[W];q===void 0&&(q={},c[W]=q);let K=q[H];K===void 0&&(K=M.clone(),q[H]=K,A.addEventListener("dispose",T)),M=K}if(M.visible=A.visible,M.wireframe=A.wireframe,E===di?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=i.properties.get(M);W.light=S}return M}function y(w,A,S,E,M){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let H=t.update(w),q=w.material;if(Array.isArray(q)){let K=H.groups;for(let R=0,L=K.length;R<L;R++){let z=K[R],G=q[z.materialIndex];if(G&&G.visible){let J=_(w,G,E,M);w.onBeforeShadow(i,w,A,S,H,J,z),i.renderBufferDirect(S,null,H,J,w,z),w.onAfterShadow(i,w,A,S,H,J,z)}}}else if(q.visible){let K=_(w,q,E,M);w.onBeforeShadow(i,w,A,S,H,K,null),i.renderBufferDirect(S,null,H,K,w,null),w.onAfterShadow(i,w,A,S,H,K,null)}}let W=w.children;for(let H=0,q=W.length;H<q;H++)y(W[H],A,S,E,M)}function T(w){w.target.removeEventListener("dispose",T);for(let S in c){let E=c[S],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}var Og={[$c]:Jc,[Kc]:tl,[jc]:el,[qs]:Qc,[Jc]:$c,[tl]:Kc,[el]:jc,[Qc]:qs};function Bg(i,t){function e(){let Y=!1,Rt=new Ee,it=null,nt=new Ee(0,0,0,0);return{setMask:function(bt){it!==bt&&!Y&&(i.colorMask(bt,bt,bt,bt),it=bt)},setLocked:function(bt){Y=bt},setClear:function(bt,gt,Nt,ne,de){de===!0&&(bt*=ne,gt*=ne,Nt*=ne),Rt.set(bt,gt,Nt,ne),nt.equals(Rt)===!1&&(i.clearColor(bt,gt,Nt,ne),nt.copy(Rt))},reset:function(){Y=!1,it=null,nt.set(-1,0,0,0)}}}function n(){let Y=!1,Rt=!1,it=null,nt=null,bt=null;return{setReversed:function(gt){if(Rt!==gt){let Nt=t.get("EXT_clip_control");Rt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT);let ne=bt;bt=null,this.setClear(ne)}Rt=gt},getReversed:function(){return Rt},setTest:function(gt){gt?Mt(i.DEPTH_TEST):zt(i.DEPTH_TEST)},setMask:function(gt){it!==gt&&!Y&&(i.depthMask(gt),it=gt)},setFunc:function(gt){if(Rt&&(gt=Og[gt]),nt!==gt){switch(gt){case $c:i.depthFunc(i.NEVER);break;case Jc:i.depthFunc(i.ALWAYS);break;case Kc:i.depthFunc(i.LESS);break;case qs:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case Qc:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=gt}},setLocked:function(gt){Y=gt},setClear:function(gt){bt!==gt&&(Rt&&(gt=1-gt),i.clearDepth(gt),bt=gt)},reset:function(){Y=!1,it=null,nt=null,bt=null,Rt=!1}}}function s(){let Y=!1,Rt=null,it=null,nt=null,bt=null,gt=null,Nt=null,ne=null,de=null;return{setTest:function(xe){Y||(xe?Mt(i.STENCIL_TEST):zt(i.STENCIL_TEST))},setMask:function(xe){Rt!==xe&&!Y&&(i.stencilMask(xe),Rt=xe)},setFunc:function(xe,on,Cn){(it!==xe||nt!==on||bt!==Cn)&&(i.stencilFunc(xe,on,Cn),it=xe,nt=on,bt=Cn)},setOp:function(xe,on,Cn){(gt!==xe||Nt!==on||ne!==Cn)&&(i.stencilOp(xe,on,Cn),gt=xe,Nt=on,ne=Cn)},setLocked:function(xe){Y=xe},setClear:function(xe){de!==xe&&(i.clearStencil(xe),de=xe)},reset:function(){Y=!1,Rt=null,it=null,nt=null,bt=null,gt=null,Nt=null,ne=null,de=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,_=null,y=null,T=null,w=null,A=new Bt(0,0,0),S=0,E=!1,M=null,P=null,W=null,H=null,q=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,L=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(z)[1]),R=L>=1):z.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),R=L>=2);let G=null,J={},$=i.getParameter(i.SCISSOR_BOX),rt=i.getParameter(i.VIEWPORT),tt=new Ee().fromArray($),k=new Ee().fromArray(rt);function j(Y,Rt,it,nt){let bt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(Y,gt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<it;Nt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(Rt+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return gt}let mt={};mt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Mt(i.DEPTH_TEST),o.setFunc(qs),Xt(!1),Zt(d0),Mt(i.CULL_FACE),Z(Ni);function Mt(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function zt(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Wt(Y,Rt){return u[Y]!==Rt?(i.bindFramebuffer(Y,Rt),u[Y]=Rt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Rt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Ut(Y,Rt){let it=d,nt=!1;if(Y){it=f.get(Rt),it===void 0&&(it=[],f.set(Rt,it));let bt=Y.textures;if(it.length!==bt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Nt=bt.length;gt<Nt;gt++)it[gt]=i.COLOR_ATTACHMENT0+gt;it.length=bt.length,nt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,nt=!0);nt&&i.drawBuffers(it)}function oe(Y){return m!==Y?(i.useProgram(Y),m=Y,!0):!1}let Jt={[cs]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[gd]:i.FUNC_REVERSE_SUBTRACT};Jt[vd]=i.MIN,Jt[yd]=i.MAX;let ae={[_d]:i.ZERO,[Md]:i.ONE,[bd]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Rd]:i.SRC_ALPHA_SATURATE,[Td]:i.DST_COLOR,[Sd]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[Ad]:i.ONE_MINUS_DST_COLOR,[wd]:i.ONE_MINUS_DST_ALPHA,[Cd]:i.CONSTANT_COLOR,[Pd]:i.ONE_MINUS_CONSTANT_COLOR,[Id]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(Y,Rt,it,nt,bt,gt,Nt,ne,de,xe){if(Y===Ni){g===!0&&(zt(i.BLEND),g=!1);return}if(g===!1&&(Mt(i.BLEND),g=!0),Y!==md){if(Y!==x||xe!==E){if((p!==cs||y!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,y=cs),xe)switch(Y){case Vs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.ONE,i.ONE);break;case p0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case m0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Vs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ia:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case p0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case m0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}v=null,_=null,T=null,w=null,A.set(0,0,0),S=0,x=Y,E=xe}return}bt=bt||Rt,gt=gt||it,Nt=Nt||nt,(Rt!==p||bt!==y)&&(i.blendEquationSeparate(Jt[Rt],Jt[bt]),p=Rt,y=bt),(it!==v||nt!==_||gt!==T||Nt!==w)&&(i.blendFuncSeparate(ae[it],ae[nt],ae[gt],ae[Nt]),v=it,_=nt,T=gt,w=Nt),(ne.equals(A)===!1||de!==S)&&(i.blendColor(ne.r,ne.g,ne.b,de),A.copy(ne),S=de),x=Y,E=!1}function ee(Y,Rt){Y.side===Le?zt(i.CULL_FACE):Mt(i.CULL_FACE);let it=Y.side===cn;Rt&&(it=!it),Xt(it),Y.blending===Vs&&Y.transparent===!1?Z(Ni):Z(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let nt=Y.stencilWrite;a.setTest(nt),nt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),me(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Mt(i.SAMPLE_ALPHA_TO_COVERAGE):zt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(Y){M!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),M=Y)}function Zt(Y){Y!==fd?(Mt(i.CULL_FACE),Y!==P&&(Y===d0?i.cullFace(i.BACK):Y===dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):zt(i.CULL_FACE),P=Y}function Lt(Y){Y!==W&&(R&&i.lineWidth(Y),W=Y)}function me(Y,Rt,it){Y?(Mt(i.POLYGON_OFFSET_FILL),(H!==Rt||q!==it)&&(i.polygonOffset(Rt,it),H=Rt,q=it)):zt(i.POLYGON_OFFSET_FILL)}function Ft(Y){Y?Mt(i.SCISSOR_TEST):zt(i.SCISSOR_TEST)}function U(Y){Y===void 0&&(Y=i.TEXTURE0+K-1),G!==Y&&(i.activeTexture(Y),G=Y)}function C(Y,Rt,it){it===void 0&&(G===null?it=i.TEXTURE0+K-1:it=G);let nt=J[it];nt===void 0&&(nt={type:void 0,texture:void 0},J[it]=nt),(nt.type!==Y||nt.texture!==Rt)&&(G!==it&&(i.activeTexture(it),G=it),i.bindTexture(Y,Rt||mt[Y]),nt.type=Y,nt.texture=Rt)}function Q(){let Y=J[G];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Gt(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function he(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Dt(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Yt(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Kt(Y){tt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),tt.copy(Y))}function kt(Y){k.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),k.copy(Y))}function ce(Y,Rt){let it=c.get(Rt);it===void 0&&(it=new WeakMap,c.set(Rt,it));let nt=it.get(Y);nt===void 0&&(nt=i.getUniformBlockIndex(Rt,Y.name),it.set(Y,nt))}function ct(Y,Rt){let nt=c.get(Rt).get(Y);l.get(Rt)!==nt&&(i.uniformBlockBinding(Rt,nt,Y.__bindingPointIndex),l.set(Rt,nt))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,J={},u={},f=new WeakMap,d=[],m=null,g=!1,x=null,p=null,v=null,_=null,y=null,T=null,w=null,A=new Bt(0,0,0),S=0,E=!1,M=null,P=null,W=null,H=null,q=null,tt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Mt,disable:zt,bindFramebuffer:Wt,drawBuffers:Ut,useProgram:oe,setBlending:Z,setMaterial:ee,setFlipSided:Xt,setCullFace:Zt,setLineWidth:Lt,setPolygonOffset:me,setScissorTest:Ft,activeTexture:U,bindTexture:C,unbindTexture:Q,compressedTexImage2D:ut,compressedTexImage3D:ft,texImage2D:Dt,texImage3D:Yt,updateUBOMapping:ce,uniformBlockBinding:ct,texStorage2D:he,texStorage3D:yt,texSubImage2D:lt,texSubImage3D:Gt,compressedTexSubImage2D:wt,compressedTexSubImage3D:At,scissor:Kt,viewport:kt,reset:le}}function uu(i,t,e,n){let s=Hg(n);switch(e){case Du:return i*t;case Uu:return i*t;case ku:return i*t*2;case wh:return i*t/s.components*s.byteLength;case Th:return i*t/s.components*s.byteLength;case Nu:return i*t*2/s.components*s.byteLength;case Ah:return i*t*2/s.components*s.byteLength;case zu:return i*t*3/s.components*s.byteLength;case Un:return i*t*4/s.components*s.byteLength;case Rh:return i*t*4/s.components*s.byteLength;case jo:case Qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case rl:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case na:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fu:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(i){switch(i){case vi:case Pu:return{byteLength:1,components:1};case Vr:case Iu:case gs:return{byteLength:2,components:1};case Eh:case Sh:return{byteLength:2,components:4};case fs:case bh:case ii:return{byteLength:4,components:1};case Lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Vg(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new It,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,C){return d?new OffscreenCanvas(U,C):aa("canvas")}function g(U,C,Q){let ut=1,ft=Ft(U);if((ft.width>Q||ft.height>Q)&&(ut=Q/Math.max(ft.width,ft.height)),ut<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let lt=Math.floor(ut*ft.width),Gt=Math.floor(ut*ft.height);u===void 0&&(u=m(lt,Gt));let wt=C?m(lt,Gt):u;return wt.width=lt,wt.height=Gt,wt.getContext("2d").drawImage(U,0,0,lt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+lt+"x"+Gt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function x(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,C,Q,ut,ft=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let lt=C;if(C===i.RED&&(Q===i.FLOAT&&(lt=i.R32F),Q===i.HALF_FLOAT&&(lt=i.R16F),Q===i.UNSIGNED_BYTE&&(lt=i.R8)),C===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.R8UI),Q===i.UNSIGNED_SHORT&&(lt=i.R16UI),Q===i.UNSIGNED_INT&&(lt=i.R32UI),Q===i.BYTE&&(lt=i.R8I),Q===i.SHORT&&(lt=i.R16I),Q===i.INT&&(lt=i.R32I)),C===i.RG&&(Q===i.FLOAT&&(lt=i.RG32F),Q===i.HALF_FLOAT&&(lt=i.RG16F),Q===i.UNSIGNED_BYTE&&(lt=i.RG8)),C===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),Q===i.UNSIGNED_INT&&(lt=i.RG32UI),Q===i.BYTE&&(lt=i.RG8I),Q===i.SHORT&&(lt=i.RG16I),Q===i.INT&&(lt=i.RG32I)),C===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),Q===i.UNSIGNED_INT&&(lt=i.RGB32UI),Q===i.BYTE&&(lt=i.RGB8I),Q===i.SHORT&&(lt=i.RGB16I),Q===i.INT&&(lt=i.RGB32I)),C===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),Q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),Q===i.BYTE&&(lt=i.RGBA8I),Q===i.SHORT&&(lt=i.RGBA16I),Q===i.INT&&(lt=i.RGBA32I)),C===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),C===i.RGBA){let Gt=ft?Da:ge.getTransfer(ut);Q===i.FLOAT&&(lt=i.RGBA32F),Q===i.HALF_FLOAT&&(lt=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(lt=Gt===be?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(U,C){let Q;return U?C===null||C===fs||C===$s?Q=i.DEPTH24_STENCIL8:C===ii?Q=i.DEPTH32F_STENCIL8:C===Vr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===fs||C===$s?Q=i.DEPTH_COMPONENT24:C===ii?Q=i.DEPTH_COMPONENT32F:C===Vr&&(Q=i.DEPTH_COMPONENT16),Q}function T(U,C){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==xn&&U.minFilter!==ni?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function w(U){let C=U.target;C.removeEventListener("dispose",w),S(C),C.isVideoTexture&&h.delete(C)}function A(U){let C=U.target;C.removeEventListener("dispose",A),M(C)}function S(U){let C=n.get(U);if(C.__webglInit===void 0)return;let Q=U.source,ut=f.get(Q);if(ut){let ft=ut[C.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&E(U),Object.keys(ut).length===0&&f.delete(Q)}n.remove(U)}function E(U){let C=n.get(U);i.deleteTexture(C.__webglTexture);let Q=U.source,ut=f.get(Q);delete ut[C.__cacheKey],o.memory.textures--}function M(U){let C=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(C.__webglFramebuffer[ut]))for(let ft=0;ft<C.__webglFramebuffer[ut].length;ft++)i.deleteFramebuffer(C.__webglFramebuffer[ut][ft]);else i.deleteFramebuffer(C.__webglFramebuffer[ut]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ut])}else{if(Array.isArray(C.__webglFramebuffer))for(let ut=0;ut<C.__webglFramebuffer.length;ut++)i.deleteFramebuffer(C.__webglFramebuffer[ut]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ut=0;ut<C.__webglColorRenderbuffer.length;ut++)C.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ut]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Q=U.textures;for(let ut=0,ft=Q.length;ut<ft;ut++){let lt=n.get(Q[ut]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),o.memory.textures--),n.remove(Q[ut])}n.remove(U)}let P=0;function W(){P=0}function H(){let U=P;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),P+=1,U}function q(U){let C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function K(U,C){let Q=n.get(U);if(U.isVideoTexture&&Lt(U),U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){let ut=U.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Q,U,C);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+C)}function R(U,C){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){k(Q,U,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+C)}function L(U,C){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){k(Q,U,C);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+C)}function z(U,C){let Q=n.get(U);if(U.version>0&&Q.__version!==U.version){j(Q,U,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+C)}let G={[bn]:i.REPEAT,[us]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},J={[xn]:i.NEAREST,[Hd]:i.NEAREST_MIPMAP_NEAREST,[bo]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[uc]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},$={[Xd]:i.NEVER,[Kd]:i.ALWAYS,[qd]:i.LESS,[Ou]:i.LEQUAL,[Yd]:i.EQUAL,[Jd]:i.GEQUAL,[Zd]:i.GREATER,[$d]:i.NOTEQUAL};function rt(U,C){if(C.type===ii&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===ni||C.magFilter===uc||C.magFilter===bo||C.magFilter===mi||C.minFilter===ni||C.minFilter===uc||C.minFilter===bo||C.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[C.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[C.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[C.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,J[C.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,J[C.minFilter]),C.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,$[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===xn||C.minFilter!==bo&&C.minFilter!==mi||C.type===ii&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function tt(U,C){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",w));let ut=C.source,ft=f.get(ut);ft===void 0&&(ft={},f.set(ut,ft));let lt=q(C);if(lt!==U.__cacheKey){ft[lt]===void 0&&(ft[lt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ft[lt].usedTimes++;let Gt=ft[U.__cacheKey];Gt!==void 0&&(ft[U.__cacheKey].usedTimes--,Gt.usedTimes===0&&E(C)),U.__cacheKey=lt,U.__webglTexture=ft[lt].texture}return Q}function k(U,C,Q){let ut=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ut=i.TEXTURE_3D);let ft=tt(U,C),lt=C.source;e.bindTexture(ut,U.__webglTexture,i.TEXTURE0+Q);let Gt=n.get(lt);if(lt.version!==Gt.__version||ft===!0){e.activeTexture(i.TEXTURE0+Q);let wt=ge.getPrimaries(ge.workingColorSpace),At=C.colorSpace===ki?null:ge.getPrimaries(C.colorSpace),he=C.colorSpace===ki||wt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let yt=g(C.image,!1,s.maxTextureSize);yt=me(C,yt);let Dt=r.convert(C.format,C.colorSpace),Yt=r.convert(C.type),Kt=_(C.internalFormat,Dt,Yt,C.colorSpace,C.isVideoTexture);rt(ut,C);let kt,ce=C.mipmaps,ct=C.isVideoTexture!==!0,le=Gt.__version===void 0||ft===!0,Y=lt.dataReady,Rt=T(C,yt);if(C.isDepthTexture)Kt=y(C.format===Js,C.type),le&&(ct?e.texStorage2D(i.TEXTURE_2D,1,Kt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,yt.width,yt.height,0,Dt,Yt,null));else if(C.isDataTexture)if(ce.length>0){ct&&le&&e.texStorage2D(i.TEXTURE_2D,Rt,Kt,ce[0].width,ce[0].height);for(let it=0,nt=ce.length;it<nt;it++)kt=ce[it],ct?Y&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,kt.width,kt.height,Dt,Yt,kt.data):e.texImage2D(i.TEXTURE_2D,it,Kt,kt.width,kt.height,0,Dt,Yt,kt.data);C.generateMipmaps=!1}else ct?(le&&e.texStorage2D(i.TEXTURE_2D,Rt,Kt,yt.width,yt.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Dt,Yt,yt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,yt.width,yt.height,0,Dt,Yt,yt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ct&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Kt,ce[0].width,ce[0].height,yt.depth);for(let it=0,nt=ce.length;it<nt;it++)if(kt=ce[it],C.format!==Un)if(Dt!==null)if(ct){if(Y)if(C.layerUpdates.size>0){let bt=uu(kt.width,kt.height,C.format,C.type);for(let gt of C.layerUpdates){let Nt=kt.data.subarray(gt*bt/kt.data.BYTES_PER_ELEMENT,(gt+1)*bt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,gt,kt.width,kt.height,1,Dt,Nt)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,kt.width,kt.height,yt.depth,Dt,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Kt,kt.width,kt.height,yt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,kt.width,kt.height,yt.depth,Dt,Yt,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Kt,kt.width,kt.height,yt.depth,0,Dt,Yt,kt.data)}else{ct&&le&&e.texStorage2D(i.TEXTURE_2D,Rt,Kt,ce[0].width,ce[0].height);for(let it=0,nt=ce.length;it<nt;it++)kt=ce[it],C.format!==Un?Dt!==null?ct?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,kt.width,kt.height,Dt,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Kt,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Y&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,kt.width,kt.height,Dt,Yt,kt.data):e.texImage2D(i.TEXTURE_2D,it,Kt,kt.width,kt.height,0,Dt,Yt,kt.data)}else if(C.isDataArrayTexture)if(ct){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Kt,yt.width,yt.height,yt.depth),Y)if(C.layerUpdates.size>0){let it=uu(yt.width,yt.height,C.format,C.type);for(let nt of C.layerUpdates){let bt=yt.data.subarray(nt*it/yt.data.BYTES_PER_ELEMENT,(nt+1)*it/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,yt.width,yt.height,1,Dt,Yt,bt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Dt,Yt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,yt.width,yt.height,yt.depth,0,Dt,Yt,yt.data);else if(C.isData3DTexture)ct?(le&&e.texStorage3D(i.TEXTURE_3D,Rt,Kt,yt.width,yt.height,yt.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Dt,Yt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,yt.width,yt.height,yt.depth,0,Dt,Yt,yt.data);else if(C.isFramebufferTexture){if(le)if(ct)e.texStorage2D(i.TEXTURE_2D,Rt,Kt,yt.width,yt.height);else{let it=yt.width,nt=yt.height;for(let bt=0;bt<Rt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Kt,it,nt,0,Dt,Yt,null),it>>=1,nt>>=1}}else if(ce.length>0){if(ct&&le){let it=Ft(ce[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Kt,it.width,it.height)}for(let it=0,nt=ce.length;it<nt;it++)kt=ce[it],ct?Y&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Dt,Yt,kt):e.texImage2D(i.TEXTURE_2D,it,Kt,Dt,Yt,kt);C.generateMipmaps=!1}else if(ct){if(le){let it=Ft(yt);e.texStorage2D(i.TEXTURE_2D,Rt,Kt,it.width,it.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,Yt,yt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,Dt,Yt,yt);x(C)&&p(ut),Gt.__version=lt.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function j(U,C,Q){if(C.image.length!==6)return;let ut=tt(U,C),ft=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Q);let lt=n.get(ft);if(ft.version!==lt.__version||ut===!0){e.activeTexture(i.TEXTURE0+Q);let Gt=ge.getPrimaries(ge.workingColorSpace),wt=C.colorSpace===ki?null:ge.getPrimaries(C.colorSpace),At=C.colorSpace===ki||Gt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let he=C.isCompressedTexture||C.image[0].isCompressedTexture,yt=C.image[0]&&C.image[0].isDataTexture,Dt=[];for(let nt=0;nt<6;nt++)!he&&!yt?Dt[nt]=g(C.image[nt],!0,s.maxCubemapSize):Dt[nt]=yt?C.image[nt].image:C.image[nt],Dt[nt]=me(C,Dt[nt]);let Yt=Dt[0],Kt=r.convert(C.format,C.colorSpace),kt=r.convert(C.type),ce=_(C.internalFormat,Kt,kt,C.colorSpace),ct=C.isVideoTexture!==!0,le=lt.__version===void 0||ut===!0,Y=ft.dataReady,Rt=T(C,Yt);rt(i.TEXTURE_CUBE_MAP,C);let it;if(he){ct&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ce,Yt.width,Yt.height);for(let nt=0;nt<6;nt++){it=Dt[nt].mipmaps;for(let bt=0;bt<it.length;bt++){let gt=it[bt];C.format!==Un?Kt!==null?ct?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,gt.width,gt.height,Kt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ce,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,0,0,gt.width,gt.height,Kt,kt,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt,ce,gt.width,gt.height,0,Kt,kt,gt.data)}}}else{if(it=C.mipmaps,ct&&le){it.length>0&&Rt++;let nt=Ft(Dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,ce,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(yt){ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Dt[nt].width,Dt[nt].height,Kt,kt,Dt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ce,Dt[nt].width,Dt[nt].height,0,Kt,kt,Dt[nt].data);for(let bt=0;bt<it.length;bt++){let Nt=it[bt].image[nt].image;ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,Nt.width,Nt.height,Kt,kt,Nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ce,Nt.width,Nt.height,0,Kt,kt,Nt.data)}}else{ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Kt,kt,Dt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ce,Kt,kt,Dt[nt]);for(let bt=0;bt<it.length;bt++){let gt=it[bt];ct?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,0,0,Kt,kt,gt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,bt+1,ce,Kt,kt,gt.image[nt])}}}x(C)&&p(i.TEXTURE_CUBE_MAP),lt.__version=ft.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function mt(U,C,Q,ut,ft,lt){let Gt=r.convert(Q.format,Q.colorSpace),wt=r.convert(Q.type),At=_(Q.internalFormat,Gt,wt,Q.colorSpace),he=n.get(C),yt=n.get(Q);if(yt.__renderTarget=C,!he.__hasExternalTextures){let Dt=Math.max(1,C.width>>lt),Yt=Math.max(1,C.height>>lt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,lt,At,Dt,Yt,C.depth,0,Gt,wt,null):e.texImage2D(ft,lt,At,Dt,Yt,0,Gt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),Zt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ft,yt.__webglTexture,0,Xt(C)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ft,yt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(U,C,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,U),C.depthBuffer){let ut=C.depthTexture,ft=ut&&ut.isDepthTexture?ut.type:null,lt=y(C.stencilBuffer,ft),Gt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=Xt(C);Zt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,lt,C.width,C.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,lt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,lt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Gt,i.RENDERBUFFER,U)}else{let ut=C.textures;for(let ft=0;ft<ut.length;ft++){let lt=ut[ft],Gt=r.convert(lt.format,lt.colorSpace),wt=r.convert(lt.type),At=_(lt.internalFormat,Gt,wt,lt.colorSpace),he=Xt(C);Q&&Zt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,At,C.width,C.height):Zt(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,At,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,At,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function zt(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(C.depthTexture);ut.__renderTarget=C,(!ut.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),K(C.depthTexture,0);let ft=ut.__webglTexture,lt=Xt(C);if(C.depthTexture.format===Gs)Zt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(C.depthTexture.format===Js)Zt(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function Wt(U){let C=n.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){let ut=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ut){let ft=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ut.removeEventListener("dispose",ft)};ut.addEventListener("dispose",ft),C.__depthDisposeCallback=ft}C.__boundDepthTexture=ut}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");zt(C.__webglFramebuffer,U)}else if(Q){C.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ut]),C.__webglDepthbuffer[ut]===void 0)C.__webglDepthbuffer[ut]=i.createRenderbuffer(),Mt(C.__webglDepthbuffer[ut],U,!1);else{let ft=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=C.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Mt(C.__webglDepthbuffer,U,!1);else{let ut=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(U,C,Q){let ut=n.get(U);C!==void 0&&mt(ut.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Wt(U)}function oe(U){let C=U.texture,Q=n.get(U),ut=n.get(C);U.addEventListener("dispose",A);let ft=U.textures,lt=U.isWebGLCubeRenderTarget===!0,Gt=ft.length>1;if(Gt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=C.version,o.memory.textures++),lt){Q.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer[wt]=[];for(let At=0;At<C.mipmaps.length;At++)Q.__webglFramebuffer[wt][At]=i.createFramebuffer()}else Q.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let wt=0;wt<C.mipmaps.length;wt++)Q.__webglFramebuffer[wt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Gt)for(let wt=0,At=ft.length;wt<At;wt++){let he=n.get(ft[wt]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&Zt(U)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let wt=0;wt<ft.length;wt++){let At=ft[wt];Q.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[wt]);let he=r.convert(At.format,At.colorSpace),yt=r.convert(At.type),Dt=_(At.internalFormat,he,yt,At.colorSpace,U.isXRRenderTarget===!0),Yt=Xt(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Dt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Mt(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(i.TEXTURE_CUBE_MAP,C);for(let wt=0;wt<6;wt++)if(C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)mt(Q.__webglFramebuffer[wt][At],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,At);else mt(Q.__webglFramebuffer[wt],U,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);x(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let wt=0,At=ft.length;wt<At;wt++){let he=ft[wt],yt=n.get(he);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),rt(i.TEXTURE_2D,he),mt(Q.__webglFramebuffer,U,he,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),x(he)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,ut.__webglTexture),rt(wt,C),C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)mt(Q.__webglFramebuffer[At],U,C,i.COLOR_ATTACHMENT0,wt,At);else mt(Q.__webglFramebuffer,U,C,i.COLOR_ATTACHMENT0,wt,0);x(C)&&p(wt),e.unbindTexture()}U.depthBuffer&&Wt(U)}function Jt(U){let C=U.textures;for(let Q=0,ut=C.length;Q<ut;Q++){let ft=C[Q];if(x(ft)){let lt=v(U),Gt=n.get(ft).__webglTexture;e.bindTexture(lt,Gt),p(lt),e.unbindTexture()}}}let ae=[],Z=[];function ee(U){if(U.samples>0){if(Zt(U)===!1){let C=U.textures,Q=U.width,ut=U.height,ft=i.COLOR_BUFFER_BIT,lt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Gt=n.get(U),wt=C.length>1;if(wt)for(let At=0;At<C.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let At=0;At<C.length;At++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[At]);let he=n.get(C[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,Q,ut,0,0,Q,ut,ft,i.NEAREST),l===!0&&(ae.length=0,Z.length=0,ae.push(i.COLOR_ATTACHMENT0+At),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ae.push(lt),Z.push(lt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let At=0;At<C.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Gt.__webglColorRenderbuffer[At]);let he=n.get(C[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let C=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Xt(U){return Math.min(s.maxSamples,U.samples)}function Zt(U){let C=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Lt(U){let C=o.render.frame;h.get(U)!==C&&(h.set(U,C),U.update())}function me(U,C){let Q=U.colorSpace,ut=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==ir&&Q!==ki&&(ge.getTransfer(Q)===be?(ut!==Un||ft!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),C}function Ft(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=W,this.setTexture2D=K,this.setTexture2DArray=R,this.setTexture3D=L,this.setTextureCube=z,this.rebindTextures=Ut,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Zt}function Gg(i,t){function e(n,s=ki){let r,o=ge.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Pu)return i.BYTE;if(n===Iu)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===bh)return i.INT;if(n===fs)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===gs)return i.HALF_FLOAT;if(n===Du)return i.ALPHA;if(n===zu)return i.RGB;if(n===Un)return i.RGBA;if(n===Uu)return i.LUMINANCE;if(n===ku)return i.LUMINANCE_ALPHA;if(n===Gs)return i.DEPTH_COMPONENT;if(n===Js)return i.DEPTH_STENCIL;if(n===wh)return i.RED;if(n===Th)return i.RED_INTEGER;if(n===Nu)return i.RG;if(n===Ah)return i.RG_INTEGER;if(n===Rh)return i.RGBA_INTEGER;if(n===jo||n===Qo||n===ta||n===ea)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===ol||n===al||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===hl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fl||n===dl||n===pl||n===ml||n===xl||n===gl||n===vl||n===yl||n===_l||n===Ml||n===bl||n===El||n===Sl||n===wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===yl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_l)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===na||n===Tl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===na)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fu||n===Rl||n===Cl||n===Pl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===na)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xl=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},re=class extends Oe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),p=this._getHandJoint(c,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new re;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new Me(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yl=class extends Hi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,g=new ql,x=e.getContextAttributes(),p=null,v=null,_=[],y=[],T=new It,w=null,A=new Ze;A.viewport=new Ee;let S=new Ze;S.viewport=new Ee;let E=[A,S],M=new Xl,P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let j=_[k];return j===void 0&&(j=new Or,_[k]=j),j.getTargetRaySpace()},this.getControllerGrip=function(k){let j=_[k];return j===void 0&&(j=new Or,_[k]=j),j.getGripSpace()},this.getHand=function(k){let j=_[k];return j===void 0&&(j=new Or,_[k]=j),j.getHandSpace()};function H(k){let j=y.indexOf(k.inputSource);if(j===-1)return;let mt=_[j];mt!==void 0&&(mt.update(k.inputSource,k.frame,c||o),mt.dispatchEvent({type:k.type,data:k.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",K);for(let k=0;k<_.length;k++){let j=y[k];j!==null&&(y[k]=null,_[k].disconnect(j))}P=null,W=null,g.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(k){c=k},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",K),x.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let j={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new kn(d.framebufferWidth,d.framebufferHeight,{format:Un,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let j=null,mt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=x.stencil?Js:Gs,mt=x.stencil?$s:fs);let zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new kn(f.textureWidth,f.textureHeight,{format:Un,type:vi,depthTexture:new xa(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(k){for(let j=0;j<k.removed.length;j++){let mt=k.removed[j],Mt=y.indexOf(mt);Mt>=0&&(y[Mt]=null,_[Mt].disconnect(mt))}for(let j=0;j<k.added.length;j++){let mt=k.added[j],Mt=y.indexOf(mt);if(Mt===-1){for(let Wt=0;Wt<_.length;Wt++)if(Wt>=y.length){y.push(mt),Mt=Wt;break}else if(y[Wt]===null){y[Wt]=mt,Mt=Wt;break}if(Mt===-1)break}let zt=_[Mt];zt&&zt.connect(mt)}}let R=new O,L=new O;function z(k,j,mt){R.setFromMatrixPosition(j.matrixWorld),L.setFromMatrixPosition(mt.matrixWorld);let Mt=R.distanceTo(L),zt=j.projectionMatrix.elements,Wt=mt.projectionMatrix.elements,Ut=zt[14]/(zt[10]-1),oe=zt[14]/(zt[10]+1),Jt=(zt[9]+1)/zt[5],ae=(zt[9]-1)/zt[5],Z=(zt[8]-1)/zt[0],ee=(Wt[8]+1)/Wt[0],Xt=Ut*Z,Zt=Ut*ee,Lt=Mt/(-Z+ee),me=Lt*-Z;if(j.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(me),k.translateZ(Lt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),zt[10]===-1)k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Ft=Ut+Lt,U=oe+Lt,C=Xt-me,Q=Zt+(Mt-me),ut=Jt*oe/U*Ft,ft=ae*oe/U*Ft;k.projectionMatrix.makePerspective(C,Q,ut,ft,Ft,U),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function G(k,j){j===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(j.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let j=k.near,mt=k.far;g.texture!==null&&(g.depthNear>0&&(j=g.depthNear),g.depthFar>0&&(mt=g.depthFar)),M.near=S.near=A.near=j,M.far=S.far=A.far=mt,(P!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,W=M.far),A.layers.mask=k.layers.mask|2,S.layers.mask=k.layers.mask|4,M.layers.mask=A.layers.mask|S.layers.mask;let Mt=k.parent,zt=M.cameras;G(M,Mt);for(let Wt=0;Wt<zt.length;Wt++)G(zt[Wt],Mt);zt.length===2?z(M,A,S):M.projectionMatrix.copy(A.projectionMatrix),J(k,M,Mt)};function J(k,j,mt){mt===null?k.matrix.copy(j.matrixWorld):(k.matrix.copy(mt.matrixWorld),k.matrix.invert(),k.matrix.multiply(j.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(j.projectionMatrix),k.projectionMatrixInverse.copy(j.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=oa*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=k)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let $=null;function rt(k,j){if(h=j.getViewerPose(c||o),m=j,h!==null){let mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Mt=!1;mt.length!==M.cameras.length&&(M.cameras.length=0,Mt=!0);for(let Wt=0;Wt<mt.length;Wt++){let Ut=mt[Wt],oe=null;if(d!==null)oe=d.getViewport(Ut);else{let ae=u.getViewSubImage(f,Ut);oe=ae.viewport,Wt===0&&(t.setRenderTargetTextures(v,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(v))}let Jt=E[Wt];Jt===void 0&&(Jt=new Ze,Jt.layers.enable(Wt),Jt.viewport=new Ee,E[Wt]=Jt),Jt.matrix.fromArray(Ut.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Ut.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(oe.x,oe.y,oe.width,oe.height),Wt===0&&(M.matrix.copy(Jt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Mt===!0&&M.cameras.push(Jt)}let zt=s.enabledFeatures;if(zt&&zt.includes("depth-sensing")){let Wt=u.getDepthInformation(mt[0]);Wt&&Wt.isValid&&Wt.texture&&g.init(t,Wt,s.renderState)}}for(let mt=0;mt<_.length;mt++){let Mt=y[mt],zt=_[mt];Mt!==null&&zt!==void 0&&zt.update(Mt,j,c||o)}$&&$(k,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),m=null}let tt=new Gu;tt.setAnimationLoop(rt),this.setAnimationLoop=function(k){$=k},this.dispose=function(){}}},os=new He,Yg=new Et;function Zg(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Vu(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,v,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,v,_):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===cn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===cn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(x.envMap.value=_,os.copy(y),os.x*=-1,os.y*=-1,os.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),x.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(os)),x.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,v,_){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*v,x.scale.value=_*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,v){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=v.texture,x.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){let v=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(v.matrixWorld),x.nearDistance.value=v.shadow.camera.near,x.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $g(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,_){let y=_.program;n.uniformBlockBinding(v,y)}function c(v,_){let y=s[v.id];y===void 0&&(m(v),y=h(v),s[v.id]=y,v.addEventListener("dispose",x));let T=_.program;n.updateUBOMapping(v,T);let w=t.render.frame;r[v.id]!==w&&(f(v),r[v.id]=w)}function h(v){let _=u();v.__bindingPointIndex=_;let y=i.createBuffer(),T=v.__size,w=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let _=s[v.id],y=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let w=0,A=y.length;w<A;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,M=S.length;E<M;E++){let P=S[E];if(d(P,w,E,T)===!0){let W=P.__offset,H=Array.isArray(P.value)?P.value:[P.value],q=0;for(let K=0;K<H.length;K++){let R=H[K],L=g(R);typeof R=="number"||typeof R=="boolean"?(P.__data[0]=R,i.bufferSubData(i.UNIFORM_BUFFER,W+q,P.__data)):R.isMatrix3?(P.__data[0]=R.elements[0],P.__data[1]=R.elements[1],P.__data[2]=R.elements[2],P.__data[3]=0,P.__data[4]=R.elements[3],P.__data[5]=R.elements[4],P.__data[6]=R.elements[5],P.__data[7]=0,P.__data[8]=R.elements[6],P.__data[9]=R.elements[7],P.__data[10]=R.elements[8],P.__data[11]=0):(R.toArray(P.__data,q),q+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,_,y,T){let w=v.value,A=_+"_"+y;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{let S=T[A];if(typeof w=="number"||typeof w=="boolean"){if(S!==w)return T[A]=w,!0}else if(S.equals(w)===!1)return S.copy(w),!0}return!1}function m(v){let _=v.uniforms,y=0,T=16;for(let A=0,S=_.length;A<S;A++){let E=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,P=E.length;M<P;M++){let W=E[M],H=Array.isArray(W.value)?W.value:[W.value];for(let q=0,K=H.length;q<K;q++){let R=H[q],L=g(R),z=y%T,G=z%L.boundary,J=z+G;y+=G,J!==0&&T-J<L.storage&&(y+=T-J),W.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=y,y+=L.storage}}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function g(v){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=48,_.storage=48):v.isMatrix4?(_.boundary=64,_.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),_}function x(v){let _=v.target;_.removeEventListener("dispose",x);let y=o.indexOf(_.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ga=class{constructor(t={}){let{canvas:e=Qd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,v=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pe,this.toneMapping=Fi,this.toneMappingExposure=1;let y=this,T=!1,w=0,A=0,S=null,E=-1,M=null,P=new Ee,W=new Ee,H=null,q=new Bt(0),K=0,R=e.width,L=e.height,z=1,G=null,J=null,$=new Ee(0,0,R,L),rt=new Ee(0,0,R,L),tt=!1,k=new Wr,j=!1,mt=!1,Mt=new Et,zt=new Et,Wt=new O,Ut=new Ee,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function ae(){return S===null?z:1}let Z=n;function ee(b,D){return e.getContext(b,D)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yh}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),Z===null){let D="webgl2";if(Z=ee(D,b),Z===null)throw ee(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Xt,Zt,Lt,me,Ft,U,C,Q,ut,ft,lt,Gt,wt,At,he,yt,Dt,Yt,Kt,kt,ce,ct,le,Y;function Rt(){Xt=new ux(Z),Xt.init(),ct=new Gg(Z,Xt),Zt=new rx(Z,Xt,t,ct),Lt=new Bg(Z,Xt),Zt.reverseDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),me=new px(Z),Ft=new Ag,U=new Vg(Z,Xt,Lt,Ft,Zt,ct,me),C=new ax(y),Q=new hx(y),ut=new Mp(Z),le=new ix(Z,ut),ft=new fx(Z,ut,me,le),lt=new xx(Z,ft,ut,me),Kt=new mx(Z,Zt,U),yt=new ox(Ft),Gt=new Tg(y,C,Q,Xt,Zt,le,yt),wt=new Zg(y,Ft),At=new Cg,he=new Ug(Xt),Yt=new nx(y,C,Q,Lt,lt,d,l),Dt=new Fg(y,lt,Zt),Y=new $g(Z,me,Zt,Lt),kt=new sx(Z,Xt,me),ce=new dx(Z,Xt,me),me.programs=Gt.programs,y.capabilities=Zt,y.extensions=Xt,y.properties=Ft,y.renderLists=At,y.shadowMap=Dt,y.state=Lt,y.info=me}Rt();let it=new Yl(y,Z);this.xr=it,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let b=Xt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Xt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(b){b!==void 0&&(z=b,this.setSize(R,L,!1))},this.getSize=function(b){return b.set(R,L)},this.setSize=function(b,D,N=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}R=b,L=D,e.width=Math.floor(b*z),e.height=Math.floor(D*z),N===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(R*z,L*z).floor()},this.setDrawingBufferSize=function(b,D,N){R=b,L=D,z=N,e.width=Math.floor(b*N),e.height=Math.floor(D*N),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy($)},this.setViewport=function(b,D,N,V){b.isVector4?$.set(b.x,b.y,b.z,b.w):$.set(b,D,N,V),Lt.viewport(P.copy($).multiplyScalar(z).round())},this.getScissor=function(b){return b.copy(rt)},this.setScissor=function(b,D,N,V){b.isVector4?rt.set(b.x,b.y,b.z,b.w):rt.set(b,D,N,V),Lt.scissor(W.copy(rt).multiplyScalar(z).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(b){Lt.setScissorTest(tt=b)},this.setOpaqueSort=function(b){G=b},this.setTransparentSort=function(b){J=b},this.getClearColor=function(b){return b.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(b=!0,D=!0,N=!0){let V=0;if(b){let F=!1;if(S!==null){let st=S.texture.format;F=st===Rh||st===Ah||st===Th}if(F){let st=S.texture.type,ht=st===vi||st===fs||st===Vr||st===$s||st===Eh||st===Sh,dt=Yt.getClearColor(),_t=Yt.getClearAlpha(),Ct=dt.r,St=dt.g,pt=dt.b;ht?(m[0]=Ct,m[1]=St,m[2]=pt,m[3]=_t,Z.clearBufferuiv(Z.COLOR,0,m)):(g[0]=Ct,g[1]=St,g[2]=pt,g[3]=_t,Z.clearBufferiv(Z.COLOR,0,g))}else V|=Z.COLOR_BUFFER_BIT}D&&(V|=Z.DEPTH_BUFFER_BIT),N&&(V|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),At.dispose(),he.dispose(),Ft.dispose(),C.dispose(),Q.dispose(),lt.dispose(),le.dispose(),Y.dispose(),Gt.dispose(),it.dispose(),it.removeEventListener("sessionstart",br),it.removeEventListener("sessionend",Er),Qn.stop()};function nt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let b=me.autoReset,D=Dt.enabled,N=Dt.autoUpdate,V=Dt.needsUpdate,F=Dt.type;Rt(),me.autoReset=b,Dt.enabled=D,Dt.autoUpdate=N,Dt.needsUpdate=V,Dt.type=F}function gt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Nt(b){let D=b.target;D.removeEventListener("dispose",Nt),ne(D)}function ne(b){de(b),Ft.remove(b)}function de(b){let D=Ft.get(b).programs;D!==void 0&&(D.forEach(function(N){Gt.releaseProgram(N)}),b.isShaderMaterial&&Gt.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,N,V,F,st){D===null&&(D=oe);let ht=F.isMesh&&F.matrixWorld.determinant()<0,dt=X(b,D,N,V,F);Lt.setMaterial(V,ht);let _t=N.index,Ct=1;if(V.wireframe===!0){if(_t=ft.getWireframeAttribute(N),_t===void 0)return;Ct=2}let St=N.drawRange,pt=N.attributes.position,$t=St.start*Ct,Qt=(St.start+St.count)*Ct;st!==null&&($t=Math.max($t,st.start*Ct),Qt=Math.min(Qt,(st.start+st.count)*Ct)),_t!==null?($t=Math.max($t,0),Qt=Math.min(Qt,_t.count)):pt!=null&&($t=Math.max($t,0),Qt=Math.min(Qt,pt.count));let ue=Qt-$t;if(ue<0||ue===1/0)return;le.setup(F,V,dt,N,_t);let qt,jt=kt;if(_t!==null&&(qt=ut.get(_t),jt=ce,jt.setIndex(qt)),F.isMesh)V.wireframe===!0?(Lt.setLineWidth(V.wireframeLinewidth*ae()),jt.setMode(Z.LINES)):jt.setMode(Z.TRIANGLES);else if(F.isLine){let Ot=V.linewidth;Ot===void 0&&(Ot=1),Lt.setLineWidth(Ot*ae()),F.isLineSegments?jt.setMode(Z.LINES):F.isLineLoop?jt.setMode(Z.LINE_LOOP):jt.setMode(Z.LINE_STRIP)}else F.isPoints?jt.setMode(Z.POINTS):F.isSprite&&jt.setMode(Z.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)jt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))jt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Ot=F._multiDrawStarts,Pn=F._multiDrawCounts,_e=F._multiDrawCount,In=_t?ut.get(_t).bytesPerElement:1,Ss=Ft.get(V).currentProgram.getUniforms();for(let dn=0;dn<_e;dn++)Ss.setValue(Z,"_gl_DrawID",dn),jt.render(Ot[dn]/In,Pn[dn])}else if(F.isInstancedMesh)jt.renderInstances($t,ue,F.count);else if(N.isInstancedBufferGeometry){let Ot=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Pn=Math.min(N.instanceCount,Ot);jt.renderInstances($t,ue,Pn)}else jt.render($t,ue)};function xe(b,D,N){b.transparent===!0&&b.side===Le&&b.forceSinglePass===!1?(b.side=cn,b.needsUpdate=!0,wr(b,D,N),b.side=Bi,b.needsUpdate=!0,wr(b,D,N),b.side=Le):wr(b,D,N)}this.compile=function(b,D,N=null){N===null&&(N=b),p=he.get(N),p.init(D),_.push(p),N.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),b!==N&&b.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();let V=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let ht=0;ht<st.length;ht++){let dt=st[ht];xe(dt,N,F),V.add(dt)}else xe(st,N,F),V.add(st)}),_.pop(),p=null,V},this.compileAsync=function(b,D,N=null){let V=this.compile(b,D,N);return new Promise(F=>{function st(){if(V.forEach(function(ht){Ft.get(ht).currentProgram.isReady()&&V.delete(ht)}),V.size===0){F(b);return}setTimeout(st,10)}Xt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let on=null;function Cn(b){on&&on(b)}function br(){Qn.stop()}function Er(){Qn.start()}let Qn=new Gu;Qn.setAnimationLoop(Cn),typeof self<"u"&&Qn.setContext(self),this.setAnimationLoop=function(b){on=b,it.setAnimationLoop(b),b===null?Qn.stop():Qn.start()},it.addEventListener("sessionstart",br),it.addEventListener("sessionend",Er),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),b.isScene===!0&&b.onBeforeRender(y,b,D,S),p=he.get(b,_.length),p.init(D),_.push(p),zt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k.setFromProjectionMatrix(zt),mt=this.localClippingEnabled,j=yt.init(this.clippingPlanes,mt),x=At.get(b,v.length),x.init(),v.push(x),it.enabled===!0&&it.isPresenting===!0){let st=y.xr.getDepthSensingMesh();st!==null&&Ai(st,D,-1/0,y.sortObjects)}Ai(b,D,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(G,J),Jt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Jt&&Yt.addToRenderList(x,b),this.info.render.frame++,j===!0&&yt.beginShadows();let N=p.state.shadowsArray;Dt.render(N,b,D),j===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=x.opaque,F=x.transmissive;if(p.setupLights(),D.isArrayCamera){let st=D.cameras;if(F.length>0)for(let ht=0,dt=st.length;ht<dt;ht++){let _t=st[ht];Mo(V,F,b,_t)}Jt&&Yt.render(b);for(let ht=0,dt=st.length;ht<dt;ht++){let _t=st[ht];_o(x,b,_t,_t.viewport)}}else F.length>0&&Mo(V,F,b,D),Jt&&Yt.render(b),_o(x,b,D);S!==null&&(U.updateMultisampleRenderTarget(S),U.updateRenderTargetMipmap(S)),b.isScene===!0&&b.onAfterRender(y,b,D),le.resetDefaultState(),E=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],j===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?x=v[v.length-1]:x=null};function Ai(b,D,N,V){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)N=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||k.intersectsSprite(b)){V&&Ut.setFromMatrixPosition(b.matrixWorld).applyMatrix4(zt);let ht=lt.update(b),dt=b.material;dt.visible&&x.push(b,ht,dt,N,Ut.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||k.intersectsObject(b))){let ht=lt.update(b),dt=b.material;if(V&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ut.copy(b.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ut.copy(ht.boundingSphere.center)),Ut.applyMatrix4(b.matrixWorld).applyMatrix4(zt)),Array.isArray(dt)){let _t=ht.groups;for(let Ct=0,St=_t.length;Ct<St;Ct++){let pt=_t[Ct],$t=dt[pt.materialIndex];$t&&$t.visible&&x.push(b,ht,$t,N,Ut.z,pt)}}else dt.visible&&x.push(b,ht,dt,N,Ut.z,null)}}let st=b.children;for(let ht=0,dt=st.length;ht<dt;ht++)Ai(st[ht],D,N,V)}function _o(b,D,N,V){let F=b.opaque,st=b.transmissive,ht=b.transparent;p.setupLightsView(N),j===!0&&yt.setGlobalState(y.clippingPlanes,N),V&&Lt.viewport(P.copy(V)),F.length>0&&Es(F,D,N),st.length>0&&Es(st,D,N),ht.length>0&&Es(ht,D,N),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Mo(b,D,N,V){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new kn(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?gs:vi,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ge.workingColorSpace}));let st=p.state.transmissionRenderTarget[V.id],ht=V.viewport||P;st.setSize(ht.z,ht.w);let dt=y.getRenderTarget();y.setRenderTarget(st),y.getClearColor(q),K=y.getClearAlpha(),K<1&&y.setClearColor(16777215,.5),y.clear(),Jt&&Yt.render(N);let _t=y.toneMapping;y.toneMapping=Fi;let Ct=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),j===!0&&yt.setGlobalState(y.clippingPlanes,V),Es(b,N,V),U.updateMultisampleRenderTarget(st),U.updateRenderTargetMipmap(st),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let St=!1;for(let pt=0,$t=D.length;pt<$t;pt++){let Qt=D[pt],ue=Qt.object,qt=Qt.geometry,jt=Qt.material,Ot=Qt.group;if(jt.side===Le&&ue.layers.test(V.layers)){let Pn=jt.side;jt.side=cn,jt.needsUpdate=!0,Sr(ue,N,V,qt,jt,Ot),jt.side=Pn,jt.needsUpdate=!0,St=!0}}St===!0&&(U.updateMultisampleRenderTarget(st),U.updateRenderTargetMipmap(st))}y.setRenderTarget(dt),y.setClearColor(q,K),Ct!==void 0&&(V.viewport=Ct),y.toneMapping=_t}function Es(b,D,N){let V=D.isScene===!0?D.overrideMaterial:null;for(let F=0,st=b.length;F<st;F++){let ht=b[F],dt=ht.object,_t=ht.geometry,Ct=V===null?ht.material:V,St=ht.group;dt.layers.test(N.layers)&&Sr(dt,D,N,_t,Ct,St)}}function Sr(b,D,N,V,F,st){b.onBeforeRender(y,D,N,V,F,st),b.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(y,D,N,V,b,st),F.transparent===!0&&F.side===Le&&F.forceSinglePass===!1?(F.side=cn,F.needsUpdate=!0,y.renderBufferDirect(N,D,V,F,b,st),F.side=Bi,F.needsUpdate=!0,y.renderBufferDirect(N,D,V,F,b,st),F.side=Le):y.renderBufferDirect(N,D,V,F,b,st),b.onAfterRender(y,D,N,V,F,st)}function wr(b,D,N){D.isScene!==!0&&(D=oe);let V=Ft.get(b),F=p.state.lights,st=p.state.shadowsArray,ht=F.state.version,dt=Gt.getParameters(b,F.state,st,D,N),_t=Gt.getProgramCacheKey(dt),Ct=V.programs;V.environment=b.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(b.isMeshStandardMaterial?Q:C).get(b.envMap||V.environment),V.envMapRotation=V.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ct===void 0&&(b.addEventListener("dispose",Nt),Ct=new Map,V.programs=Ct);let St=Ct.get(_t);if(St!==void 0){if(V.currentProgram===St&&V.lightsStateVersion===ht)return B(b,dt),St}else dt.uniforms=Gt.getUniforms(b),b.onBeforeCompile(dt,y),St=Gt.acquireProgram(dt,_t),Ct.set(_t,St),V.uniforms=dt.uniforms;let pt=V.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(pt.clippingPlanes=yt.uniform),B(b,dt),V.needsLights=et(b),V.lightsStateVersion=ht,V.needsLights&&(pt.ambientLightColor.value=F.state.ambient,pt.lightProbe.value=F.state.probe,pt.directionalLights.value=F.state.directional,pt.directionalLightShadows.value=F.state.directionalShadow,pt.spotLights.value=F.state.spot,pt.spotLightShadows.value=F.state.spotShadow,pt.rectAreaLights.value=F.state.rectArea,pt.ltc_1.value=F.state.rectAreaLTC1,pt.ltc_2.value=F.state.rectAreaLTC2,pt.pointLights.value=F.state.point,pt.pointLightShadows.value=F.state.pointShadow,pt.hemisphereLights.value=F.state.hemi,pt.directionalShadowMap.value=F.state.directionalShadowMap,pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,pt.spotShadowMap.value=F.state.spotShadowMap,pt.spotLightMatrix.value=F.state.spotLightMatrix,pt.spotLightMap.value=F.state.spotLightMap,pt.pointShadowMap.value=F.state.pointShadowMap,pt.pointShadowMatrix.value=F.state.pointShadowMatrix),V.currentProgram=St,V.uniformsList=null,St}function I(b){if(b.uniformsList===null){let D=b.currentProgram.getUniforms();b.uniformsList=Xs.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function B(b,D){let N=Ft.get(b);N.outputColorSpace=D.outputColorSpace,N.batching=D.batching,N.batchingColor=D.batchingColor,N.instancing=D.instancing,N.instancingColor=D.instancingColor,N.instancingMorph=D.instancingMorph,N.skinning=D.skinning,N.morphTargets=D.morphTargets,N.morphNormals=D.morphNormals,N.morphColors=D.morphColors,N.morphTargetsCount=D.morphTargetsCount,N.numClippingPlanes=D.numClippingPlanes,N.numIntersection=D.numClipIntersection,N.vertexAlphas=D.vertexAlphas,N.vertexTangents=D.vertexTangents,N.toneMapping=D.toneMapping}function X(b,D,N,V,F){D.isScene!==!0&&(D=oe),U.resetTextureUnits();let st=D.fog,ht=V.isMeshStandardMaterial?D.environment:null,dt=S===null?y.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ir,_t=(V.isMeshStandardMaterial?Q:C).get(V.envMap||ht),Ct=V.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,St=!!N.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),pt=!!N.morphAttributes.position,$t=!!N.morphAttributes.normal,Qt=!!N.morphAttributes.color,ue=Fi;V.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ue=y.toneMapping);let qt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,jt=qt!==void 0?qt.length:0,Ot=Ft.get(V),Pn=p.state.lights;if(j===!0&&(mt===!0||b!==M)){let _n=b===M&&V.id===E;yt.setState(V,b,_n)}let _e=!1;V.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Pn.state.version||Ot.outputColorSpace!==dt||F.isBatchedMesh&&Ot.batching===!1||!F.isBatchedMesh&&Ot.batching===!0||F.isBatchedMesh&&Ot.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ot.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ot.instancing===!1||!F.isInstancedMesh&&Ot.instancing===!0||F.isSkinnedMesh&&Ot.skinning===!1||!F.isSkinnedMesh&&Ot.skinning===!0||F.isInstancedMesh&&Ot.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ot.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ot.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ot.instancingMorph===!1&&F.morphTexture!==null||Ot.envMap!==_t||V.fog===!0&&Ot.fog!==st||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==yt.numPlanes||Ot.numIntersection!==yt.numIntersection)||Ot.vertexAlphas!==Ct||Ot.vertexTangents!==St||Ot.morphTargets!==pt||Ot.morphNormals!==$t||Ot.morphColors!==Qt||Ot.toneMapping!==ue||Ot.morphTargetsCount!==jt)&&(_e=!0):(_e=!0,Ot.__version=V.version);let In=Ot.currentProgram;_e===!0&&(In=wr(V,D,F));let Ss=!1,dn=!1,Tr=!1,Ae=In.getUniforms(),ti=Ot.uniforms;if(Lt.useProgram(In.program)&&(Ss=!0,dn=!0,Tr=!0),V.id!==E&&(E=V.id,dn=!0),Ss||M!==b){Lt.buffers.depth.getReversed()?(Mt.copy(b.projectionMatrix),ep(Mt),np(Mt),Ae.setValue(Z,"projectionMatrix",Mt)):Ae.setValue(Z,"projectionMatrix",b.projectionMatrix),Ae.setValue(Z,"viewMatrix",b.matrixWorldInverse);let Ri=Ae.map.cameraPosition;Ri!==void 0&&Ri.setValue(Z,Wt.setFromMatrixPosition(b.matrixWorld)),Zt.logarithmicDepthBuffer&&Ae.setValue(Z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Ae.setValue(Z,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,dn=!0,Tr=!0)}if(F.isSkinnedMesh){Ae.setOptional(Z,F,"bindMatrix"),Ae.setOptional(Z,F,"bindMatrixInverse");let _n=F.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Ae.setValue(Z,"boneTexture",_n.boneTexture,U))}F.isBatchedMesh&&(Ae.setOptional(Z,F,"batchingTexture"),Ae.setValue(Z,"batchingTexture",F._matricesTexture,U),Ae.setOptional(Z,F,"batchingIdTexture"),Ae.setValue(Z,"batchingIdTexture",F._indirectTexture,U),Ae.setOptional(Z,F,"batchingColorTexture"),F._colorsTexture!==null&&Ae.setValue(Z,"batchingColorTexture",F._colorsTexture,U));let Ar=N.morphAttributes;if((Ar.position!==void 0||Ar.normal!==void 0||Ar.color!==void 0)&&Kt.update(F,N,In),(dn||Ot.receiveShadow!==F.receiveShadow)&&(Ot.receiveShadow=F.receiveShadow,Ae.setValue(Z,"receiveShadow",F.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(ti.envMap.value=_t,ti.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(ti.envMapIntensity.value=D.environmentIntensity),dn&&(Ae.setValue(Z,"toneMappingExposure",y.toneMappingExposure),Ot.needsLights&&ot(ti,Tr),st&&V.fog===!0&&wt.refreshFogUniforms(ti,st),wt.refreshMaterialUniforms(ti,V,z,L,p.state.transmissionRenderTarget[b.id]),Xs.upload(Z,I(Ot),ti,U)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Xs.upload(Z,I(Ot),ti,U),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Ae.setValue(Z,"center",F.center),Ae.setValue(Z,"modelViewMatrix",F.modelViewMatrix),Ae.setValue(Z,"normalMatrix",F.normalMatrix),Ae.setValue(Z,"modelMatrix",F.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let _n=V.uniformsGroups;for(let Ri=0,Ci=_n.length;Ri<Ci;Ri++){let f0=_n[Ri];Y.update(f0,In),Y.bind(f0,In)}}return In}function ot(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function et(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(b,D,N){Ft.get(b.texture).__webglTexture=D,Ft.get(b.depthTexture).__webglTexture=N;let V=Ft.get(b);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=N===void 0,V.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){let N=Ft.get(b);N.__webglFramebuffer=D,N.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(b,D=0,N=0){S=b,w=D,A=N;let V=!0,F=null,st=!1,ht=!1;if(b){let _t=Ft.get(b);if(_t.__useDefaultFramebuffer!==void 0)Lt.bindFramebuffer(Z.FRAMEBUFFER,null),V=!1;else if(_t.__webglFramebuffer===void 0)U.setupRenderTarget(b);else if(_t.__hasExternalTextures)U.rebindTextures(b,Ft.get(b.texture).__webglTexture,Ft.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let pt=b.depthTexture;if(_t.__boundDepthTexture!==pt){if(pt!==null&&Ft.has(pt)&&(b.width!==pt.image.width||b.height!==pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(b)}}let Ct=b.texture;(Ct.isData3DTexture||Ct.isDataArrayTexture||Ct.isCompressedArrayTexture)&&(ht=!0);let St=Ft.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(St[D])?F=St[D][N]:F=St[D],st=!0):b.samples>0&&U.useMultisampledRTT(b)===!1?F=Ft.get(b).__webglMultisampledFramebuffer:Array.isArray(St)?F=St[N]:F=St,P.copy(b.viewport),W.copy(b.scissor),H=b.scissorTest}else P.copy($).multiplyScalar(z).floor(),W.copy(rt).multiplyScalar(z).floor(),H=tt;if(Lt.bindFramebuffer(Z.FRAMEBUFFER,F)&&V&&Lt.drawBuffers(b,F),Lt.viewport(P),Lt.scissor(W),Lt.setScissorTest(H),st){let _t=Ft.get(b.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+D,_t.__webglTexture,N)}else if(ht){let _t=Ft.get(b.texture),Ct=D||0;Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,_t.__webglTexture,N||0,Ct)}E=-1},this.readRenderTargetPixels=function(b,D,N,V,F,st,ht){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){Lt.bindFramebuffer(Z.FRAMEBUFFER,dt);try{let _t=b.texture,Ct=_t.format,St=_t.type;if(!Zt.textureFormatReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(St)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-V&&N>=0&&N<=b.height-F&&Z.readPixels(D,N,V,F,ct.convert(Ct),ct.convert(St),st)}finally{let _t=S!==null?Ft.get(S).__webglFramebuffer:null;Lt.bindFramebuffer(Z.FRAMEBUFFER,_t)}}},this.readRenderTargetPixelsAsync=async function(b,D,N,V,F,st,ht){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=Ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ht!==void 0&&(dt=dt[ht]),dt){let _t=b.texture,Ct=_t.format,St=_t.type;if(!Zt.textureFormatReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(St))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-V&&N>=0&&N<=b.height-F){Lt.bindFramebuffer(Z.FRAMEBUFFER,dt);let pt=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,pt),Z.bufferData(Z.PIXEL_PACK_BUFFER,st.byteLength,Z.STREAM_READ),Z.readPixels(D,N,V,F,ct.convert(Ct),ct.convert(St),0);let $t=S!==null?Ft.get(S).__webglFramebuffer:null;Lt.bindFramebuffer(Z.FRAMEBUFFER,$t);let Qt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await tp(Z,Qt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,pt),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,st),Z.deleteBuffer(pt),Z.deleteSync(Qt),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,N=0){b.isTexture!==!0&&(Nr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);let V=Math.pow(2,-N),F=Math.floor(b.image.width*V),st=Math.floor(b.image.height*V),ht=D!==null?D.x:0,dt=D!==null?D.y:0;U.setTexture2D(b,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,N,0,0,ht,dt,F,st),Lt.unbindTexture()},this.copyTextureToTexture=function(b,D,N=null,V=null,F=0){b.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,b=arguments[1],D=arguments[2],F=arguments[3]||0,N=null);let st,ht,dt,_t,Ct,St,pt,$t,Qt,ue=b.isCompressedTexture?b.mipmaps[F]:b.image;N!==null?(st=N.max.x-N.min.x,ht=N.max.y-N.min.y,dt=N.isBox3?N.max.z-N.min.z:1,_t=N.min.x,Ct=N.min.y,St=N.isBox3?N.min.z:0):(st=ue.width,ht=ue.height,dt=ue.depth||1,_t=0,Ct=0,St=0),V!==null?(pt=V.x,$t=V.y,Qt=V.z):(pt=0,$t=0,Qt=0);let qt=ct.convert(D.format),jt=ct.convert(D.type),Ot;D.isData3DTexture?(U.setTexture3D(D,0),Ot=Z.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(U.setTexture2DArray(D,0),Ot=Z.TEXTURE_2D_ARRAY):(U.setTexture2D(D,0),Ot=Z.TEXTURE_2D),Z.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,D.flipY),Z.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),Z.pixelStorei(Z.UNPACK_ALIGNMENT,D.unpackAlignment);let Pn=Z.getParameter(Z.UNPACK_ROW_LENGTH),_e=Z.getParameter(Z.UNPACK_IMAGE_HEIGHT),In=Z.getParameter(Z.UNPACK_SKIP_PIXELS),Ss=Z.getParameter(Z.UNPACK_SKIP_ROWS),dn=Z.getParameter(Z.UNPACK_SKIP_IMAGES);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,ue.width),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,ue.height),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,_t),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ct),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,St);let Tr=b.isDataArrayTexture||b.isData3DTexture,Ae=D.isDataArrayTexture||D.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let ti=Ft.get(b),Ar=Ft.get(D),_n=Ft.get(ti.__renderTarget),Ri=Ft.get(Ar.__renderTarget);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,_n.__webglFramebuffer),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Ci=0;Ci<dt;Ci++)Tr&&Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ft.get(b).__webglTexture,F,St+Ci),b.isDepthTexture?(Ae&&Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ft.get(D).__webglTexture,F,Qt+Ci),Z.blitFramebuffer(_t,Ct,st,ht,pt,$t,st,ht,Z.DEPTH_BUFFER_BIT,Z.NEAREST)):Ae?Z.copyTexSubImage3D(Ot,F,pt,$t,Qt+Ci,_t,Ct,st,ht):Z.copyTexSubImage2D(Ot,F,pt,$t,Qt+Ci,_t,Ct,st,ht);Lt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Ae?b.isDataTexture||b.isData3DTexture?Z.texSubImage3D(Ot,F,pt,$t,Qt,st,ht,dt,qt,jt,ue.data):D.isCompressedArrayTexture?Z.compressedTexSubImage3D(Ot,F,pt,$t,Qt,st,ht,dt,qt,ue.data):Z.texSubImage3D(Ot,F,pt,$t,Qt,st,ht,dt,qt,jt,ue):b.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,F,pt,$t,st,ht,qt,jt,ue.data):b.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,F,pt,$t,ue.width,ue.height,qt,ue.data):Z.texSubImage2D(Z.TEXTURE_2D,F,pt,$t,st,ht,qt,jt,ue);Z.pixelStorei(Z.UNPACK_ROW_LENGTH,Pn),Z.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,_e),Z.pixelStorei(Z.UNPACK_SKIP_PIXELS,In),Z.pixelStorei(Z.UNPACK_SKIP_ROWS,Ss),Z.pixelStorei(Z.UNPACK_SKIP_IMAGES,dn),F===0&&D.generateMipmaps&&Z.generateMipmap(Ot),Lt.unbindTexture()},this.copyTextureToTexture3D=function(b,D,N=null,V=null,F=0){return b.isTexture!==!0&&(Nr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,V=arguments[1]||null,b=arguments[2],D=arguments[3],F=arguments[4]||0),Nr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,N,V,F)},this.initRenderTarget=function(b){Ft.get(b).__webglFramebuffer===void 0&&U.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?U.setTextureCube(b,0):b.isData3DTexture?U.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?U.setTexture2DArray(b,0):U.setTexture2D(b,0),Lt.unbindTexture()},this.resetState=function(){w=0,A=0,S=null,Lt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var hn=class extends Oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new He,this.environmentIntensity=1,this.environmentRotation=new He,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Xr=class extends On{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}};var Zl=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,l,c=xn,h=xn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=class extends $e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Os=new Et,fu=new Et,Go=[],du=new Nn,Jg=new Et,Dr=new xt,zr=new Fn,En=class extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ds(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),du.copy(t.boundingBox).applyMatrix4(Os),this.boundingBox.union(du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Os),zr.copy(t.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Dr.geometry=this.geometry,Dr.material=this.material,Dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Os),fu.multiplyMatrices(n,Os),Dr.matrixWorld=fu,Dr.raycast(t,Go);for(let o=0,a=Go.length;o<a;o++){let l=Go[o];l.instanceId=r,l.object=this,e.push(l)}Go.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zl(new Float32Array(s*this.count),s,this.count,wh,ii));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var qr=class extends On{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},va=new O,ya=new O,pu=new Et,Ur=new Gr,Wo=new Fn,Hc=new O,mu=new O,$l=class extends Oe{constructor(t=new ve,e=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)va.fromBufferAttribute(e,s-1),ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=va.distanceTo(ya);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(s),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;pu.copy(s).invert(),Ur.copy(t.ray).applyMatrix4(pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=h.getX(g),v=h.getX(g+1),_=Xo(this,t,Ur,l,p,v);_&&e.push(_)}if(this.isLineLoop){let g=h.getX(m-1),x=h.getX(d),p=Xo(this,t,Ur,l,g,x);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let g=d,x=m-1;g<x;g+=c){let p=Xo(this,t,Ur,l,g,g+1);p&&e.push(p)}if(this.isLineLoop){let g=Xo(this,t,Ur,l,m-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xo(i,t,e,n,s,r){let o=i.geometry.attributes.position;if(va.fromBufferAttribute(o,s),ya.fromBufferAttribute(o,r),e.distanceSqToSegment(va,ya,Hc,mu)>n)return;Hc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Hc);if(!(l<t.near||l>t.far))return{distance:l,point:mu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var xu=new O,gu=new O,_a=class extends $l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)xu.fromBufferAttribute(e,s),gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+xu.distanceTo(gu);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qs=class extends On{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},vu=new Et,Jl=new Gr,qo=new Fn,Yo=new O,Yr=class extends Oe{constructor(t=new ve,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;vu.copy(s).invert(),Jl.copy(t.ray).applyMatrix4(vu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=f,g=d;m<g;m++){let x=c.getX(m);Yo.fromBufferAttribute(u,x),yu(Yo,x,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,g=d;m<g;m++)Yo.fromBufferAttribute(u,m),yu(Yo,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yu(i,t,e,n,s,r,o){let a=Jl.distanceSqToPoint(i);if(a<e){let l=new O;Jl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Te=class extends ln{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new It:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new O,s=[],r=[],o=[],a=new O,l=new Et;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new O)}r[0]=new O,o[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(en(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(en(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Zr=class extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new It){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Kl=class extends Zr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ih(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Zo=new O,Vc=new Ih,Gc=new Ih,Wc=new Ih,jl=class extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Zo.subVectors(s[0],s[1]).add(s[0]),c=Zo);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Vc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,g,x),Gc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,g,x),Wc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Gc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Vc.calc(l),Gc.calc(l),Wc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function _u(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Kg(i,t){let e=1-i;return e*e*t}function jg(i,t){return 2*(1-i)*i*t}function Qg(i,t){return i*i*t}function Br(i,t,e,n){return Kg(i,t)+jg(i,e)+Qg(i,n)}function t2(i,t){let e=1-i;return e*e*e*t}function e2(i,t){let e=1-i;return 3*e*e*i*t}function n2(i,t){return 3*(1-i)*i*i*t}function i2(i,t){return i*i*i*t}function Hr(i,t,e,n,s){return t2(i,t)+e2(i,e)+n2(i,n)+i2(i,s)}var Ma=class extends Sn{constructor(t=new It,e=new It,n=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ql=class extends Sn{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Hr(t,s.x,r.x,o.x,a.x),Hr(t,s.y,r.y,o.y,a.y),Hr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends Sn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},th=class extends Sn{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Sn{constructor(t=new It,e=new It,n=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new It){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eh=class extends Sn{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y),Br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(_u(a,l.x,c.x,h.x,u.x),_u(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new It().fromArray(s))}return this}},Mu=Object.freeze({__proto__:null,ArcCurve:Kl,CatmullRomCurve3:jl,CubicBezierCurve:Ma,CubicBezierCurve3:Ql,EllipseCurve:Zr,LineCurve:ba,LineCurve3:th,QuadraticBezierCurve:Ea,QuadraticBezierCurve3:eh,SplineCurve:Sa}),nh=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Mu[s.type]().fromJSON(s))}return this}},wa=class extends nh{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ba(this.currentPoint.clone(),new It(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ea(this.currentPoint.clone(),new It(t,e),new It(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ma(this.currentPoint.clone(),new It(t,e),new It(n,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Sa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new Zr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var Ta=class i extends ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new O,h=new It;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ze=class i extends ve{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,g=[],x=n/2,p=0;v(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(d,2));function v(){let y=new O,T=new O,w=0,A=(e-t)/n;for(let S=0;S<=r;S++){let E=[],M=S/r,P=M*(e-t)+t;for(let W=0;W<=s;W++){let H=W/s,q=H*l+a,K=Math.sin(q),R=Math.cos(q);T.x=P*K,T.y=-M*n+x,T.z=P*R,u.push(T.x,T.y,T.z),y.set(K,A,R).normalize(),f.push(y.x,y.y,y.z),d.push(H,1-M),E.push(m++)}g.push(E)}for(let S=0;S<s;S++)for(let E=0;E<r;E++){let M=g[E][S],P=g[E+1][S],W=g[E+1][S+1],H=g[E][S+1];(t>0||E!==0)&&(h.push(M,P,H),w+=3),(e>0||E!==r-1)&&(h.push(P,W,H),w+=3)}c.addGroup(p,w,0),p+=w}function _(y){let T=m,w=new It,A=new O,S=0,E=y===!0?t:e,M=y===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,x*M,0),f.push(0,M,0),d.push(.5,.5),m++;let P=m;for(let W=0;W<=s;W++){let q=W/s*l+a,K=Math.cos(q),R=Math.sin(q);A.x=E*R,A.y=x*M,A.z=E*K,u.push(A.x,A.y,A.z),f.push(0,M,0),w.x=K*.5+.5,w.y=R*.5*M+.5,d.push(w.x,w.y),m++}for(let W=0;W<s;W++){let H=T+W,q=P+W;y===!0?h.push(q,q+1,H):h.push(q+1,q,H),S+=3}c.addGroup(p,S,y===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ih=class i extends ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let _=new O,y=new O,T=new O;for(let w=0;w<e.length;w+=3)d(e[w+0],_),d(e[w+1],y),d(e[w+2],T),l(_,y,T,v)}function l(v,_,y,T){let w=T+1,A=[];for(let S=0;S<=w;S++){A[S]=[];let E=v.clone().lerp(y,S/w),M=_.clone().lerp(y,S/w),P=w-S;for(let W=0;W<=P;W++)W===0&&S===w?A[S][W]=E:A[S][W]=E.clone().lerp(M,W/P)}for(let S=0;S<w;S++)for(let E=0;E<2*(w-S)-1;E++){let M=Math.floor(E/2);E%2===0?(f(A[S][M+1]),f(A[S+1][M]),f(A[S][M])):(f(A[S][M+1]),f(A[S+1][M+1]),f(A[S+1][M]))}}function c(v){let _=new O;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new O;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=x(v)/2/Math.PI+.5,T=p(v)/Math.PI+.5;o.push(y,1-T)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let _=o[v+0],y=o[v+2],T=o[v+4],w=Math.max(_,y,T),A=Math.min(_,y,T);w>.9&&A<.1&&(_<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function m(){let v=new O,_=new O,y=new O,T=new O,w=new It,A=new It,S=new It;for(let E=0,M=0;E<r.length;E+=9,M+=6){v.set(r[E+0],r[E+1],r[E+2]),_.set(r[E+3],r[E+4],r[E+5]),y.set(r[E+6],r[E+7],r[E+8]),w.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),T.copy(v).add(_).add(y).divideScalar(3);let P=x(T);g(w,M+0,v,P),g(A,M+2,_,P),g(S,M+4,y,P)}}function g(v,_,y,T){T<0&&v.x===1&&(o[_]=v.x-1),y.x===0&&y.z===0&&(o[_]=T/2/Math.PI+.5)}function x(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var $r=class extends wa{constructor(t){super(t),this.uuid=sr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new wa().fromJSON(s))}return this}},s2={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zu(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,f,d;if(n&&(r=l2(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let m=e;m<s;m+=e)u=i[m],f=i[m+1],u<a&&(a=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-a,h-l),d=d!==0?32767/d:0}return Jr(r,o,e,a,l,d,0),o}};function Zu(i,t,e,n,s){let r,o;if(s===_2(i,t,e,n)>0)for(r=t;r<e;r+=n)o=bu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=bu(r,i[r],i[r+1],o);return o&&Ua(o,o.next)&&(jr(o),o=o.next),o}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ua(e,e.next)||De(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&p2(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?o2(i,n,s,r):r2(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=a2(ps(i),t,e),Jr(i,t,e,n,s,r,2)):o===2&&c2(i,t,e,n,s,r):Jr(ps(i),t,e,n,s,r,1);break}}}function r2(i){let t=i.prev,e=i,n=i.next;if(De(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>c?a:c:l>c?l:c,m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Hs(s,a,r,l,o,c,m.x,m.y)&&De(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function o2(i,t,e,n){let s=i.prev,r=i,o=i.next;if(De(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=a<l?a<c?a:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,g=a>l?a>c?a:c:l>c?l:c,x=h>u?h>f?h:f:u>f?u:f,p=sh(d,m,t,e,n),v=sh(g,x,t,e,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=p&&y&&y.z<=v;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Hs(a,h,l,u,c,f,_.x,_.y)&&De(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Hs(a,h,l,u,c,f,y.x,y.y)&&De(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=g&&_.y>=m&&_.y<=x&&_!==s&&_!==o&&Hs(a,h,l,u,c,f,_.x,_.y)&&De(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=v;){if(y.x>=d&&y.x<=g&&y.y>=m&&y.y<=x&&y!==s&&y!==o&&Hs(a,h,l,u,c,f,y.x,y.y)&&De(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function a2(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!Ua(s,r)&&$u(s,n,n.next,r)&&Kr(s,r)&&Kr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),jr(n),jr(n.next),n=i=r),n=n.next}while(n!==i);return ps(n)}function c2(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g2(o,a)){let l=Ju(o,a);o=ps(o,o.next),l=ps(l,l.next),Jr(o,t,e,n,s,r,0),Jr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function l2(i,t,e,n){let s=[],r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Zu(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(x2(c));for(s.sort(h2),r=0;r<s.length;r++)e=u2(s[r],e);return e}function h2(i,t){return i.x-t.x}function u2(i,t){let e=f2(i,t);if(!e)return t;let n=Ju(e,i);return ps(n,n.next),ps(e,e.next)}function f2(i,t){let e=t,n=-1/0,s,r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,c=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Hs(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Kr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&d2(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function d2(i,t){return De(i.prev,i,t.prev)<0&&De(t.next,i,i.next)<0}function p2(i,t,e,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,m2(s)}function m2(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x2(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Hs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function g2(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!v2(i,t)&&(Kr(i,t)&&Kr(t,i)&&y2(i,t)&&(De(i.prev,i,t.prev)||De(i,t.prev,t))||Ua(i,t)&&De(i.prev,i,i.next)>0&&De(t.prev,t,t.next)>0)}function De(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ua(i,t){return i.x===t.x&&i.y===t.y}function $u(i,t,e,n){let s=Jo(De(i,t,e)),r=Jo(De(i,t,n)),o=Jo(De(e,n,i)),a=Jo(De(e,n,t));return!!(s!==r&&o!==a||s===0&&$o(i,e,t)||r===0&&$o(i,n,t)||o===0&&$o(e,i,n)||a===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Jo(i){return i>0?1:i<0?-1:0}function v2(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$u(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Kr(i,t){return De(i.prev,i,i.next)<0?De(i,t,i.next)>=0&&De(i,i.prev,t)>=0:De(i,t,i.prev)<0||De(i,i.next,t)<0}function y2(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ju(i,t){let e=new rh(i.i,i.x,i.y),n=new rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(i,t,e,n){let s=new rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _2(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Oi=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Eu(t),Su(n,t);let o=t.length;e.forEach(Eu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Su(n,e[l]);let a=s2.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Eu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Su(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Aa=class i extends ih{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ra=class i extends ve{constructor(t=new $r([new It(0,.5),new It(-.5,-.5),new It(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;Oi.isClockWise(d)===!1&&(d=d.reverse());for(let x=0,p=m.length;x<p;x++){let v=m[x];Oi.isClockWise(v)===!0&&(m[x]=v.reverse())}let g=Oi.triangulateShape(d,m);for(let x=0,p=m.length;x<p;x++){let v=m[x];d=d.concat(v)}for(let x=0,p=d.length;x<p;x++){let v=d[x];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let x=0,p=g.length;x<p;x++){let v=g[x],_=v[0]+u,y=v[1]+u,T=v[2]+u;n.push(_,y,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M2(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function M2(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Bn=class i extends ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new O,f=new O,d=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){let v=[],_=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let T=0;T<=e;T++){let w=T/e;u.x=-t*Math.cos(s+w*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+w*r)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(w+y,1-_),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],T=h[p+1][v],w=h[p+1][v+1];(p!==0||o>0)&&d.push(_,y,w),(p!==n-1||l<Math.PI)&&d.push(y,T,w)}this.setIndex(d),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var tr=class i extends ve{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let m=0;m<=s;m++){let g=m/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(g),u.y=(t+e*Math.cos(x))*Math.sin(g),u.z=e*Math.sin(x),a.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=s;m++){let g=(s+1)*d+m-1,x=(s+1)*(d-1)+m-1,p=(s+1)*(d-1)+m,v=(s+1)*d+m;o.push(g,x,v),o.push(x,p,v)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ie=class extends On{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ne=class extends On{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new He,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ko(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function b2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var er=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},oh=class extends er{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:x0,endingEnd:x0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case g0:r=t,a=2*e-n;break;case v0:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case g0:o=t,l=2*n-e;break;case v0:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),g=m*m,x=g*m,p=-f*x+2*f*g-f*m,v=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*m+1,_=(-1-d)*x+(1.5+d)*g+.5*m,y=d*x-d*g;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+v*o[c+T]+_*o[l+T]+y*o[u+T];return r}},ah=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},ch=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ko(e,this.TimeBufferType),this.values=Ko(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ko(t.times,Array),values:Ko(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new oh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&b2(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===fc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let g=e[u+m];if(g!==e[f+m]||g!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Il;var ms=class extends Hn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=sa;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var lh=class extends Hn{};lh.prototype.ValueTypeName="color";var hh=class extends Hn{};hh.prototype.ValueTypeName="number";var uh=class extends er{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ke.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ca=class extends Hn{InterpolantFactoryMethodLinear(t){return new uh(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends Hn{constructor(t,e,n){super(t,e,n)}};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=sa;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends Hn{};fh.prototype.ValueTypeName="vector";var dh=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},E2=new dh,ph=class{constructor(t){this.manager=t!==void 0?t:E2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends Oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Vi=class extends nr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xc=new Et,wu=new O,Tu=new O,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(wu),Tu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Tu),e.updateMatrixWorld(),Xc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},mh=class extends Qr{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){let e=this.camera,n=oa*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},Pa=class extends nr{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Au=new Et,kr=new O,qc=new O,xh=class extends Qr{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new It(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),kr.setFromMatrixPosition(t.matrixWorld),n.position.copy(kr),qc.copy(n.position),qc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(qc),n.updateMatrixWorld(),s.makeTranslation(-kr.x,-kr.y,-kr.z),Au.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Au)}},to=class extends nr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},gh=class extends Qr{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends nr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oe.DEFAULT_UP),this.updateMatrix(),this.target=new Oe,this.shadow=new gh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ia=class extends ve{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lh="\\[\\]\\.:\\/",S2=new RegExp("["+Lh+"]","g"),Dh="[^"+Lh+"]",w2="[^"+Lh.replace("\\.","")+"]",T2=/((?:WC+[\/:])*)/.source.replace("WC",Dh),A2=/(WCOD+)?/.source.replace("WCOD",w2),R2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),C2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),P2=new RegExp("^"+T2+A2+R2+C2+"$"),I2=["material","materials","bones","map"],vh=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S2,"")}static parseTrackName(t){let e=P2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);I2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=vh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);var Wi=new Bt,Vt=class{constructor(){this.p=[],this.n=[],this.c=[]}tri(t,e,n,s,r){if(!r){let o=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=[n[0]-t[0],n[1]-t[1],n[2]-t[2]];r=[o[1]*a[2]-o[2]*a[1],o[2]*a[0]-o[0]*a[2],o[0]*a[1]-o[1]*a[0]];let l=Math.hypot(...r)||1;r=[r[0]/l,r[1]/l,r[2]/l]}Wi.set(s);for(let o of[t,e,n])this.p.push(o[0],o[1],o[2]),this.n.push(r[0],r[1],r[2]),this.c.push(Wi.r,Wi.g,Wi.b)}quad(t,e,n,s,r){this.tri(t,e,n,r),this.tri(t,n,s,r)}geo(t,e,n){let s=t.index?t.toNonIndexed():t;n&&(s=(s===t?t.clone():s).applyMatrix4(n));let r=s.attributes.position,o=s.attributes.normal;Wi.set(e);for(let a=0;a<r.count;a++)this.p.push(r.getX(a),r.getY(a),r.getZ(a)),this.n.push(o.getX(a),o.getY(a),o.getZ(a)),this.c.push(Wi.r,Wi.g,Wi.b);return this}box(t,e,n,s,r,o,a,l=0,c=0){return this.geo(new Re(s,r,o),a,new Et().makeRotationFromEuler(new He(c,l,0,"YXZ")).setPosition(t,e,n))}rod(t,e,n,s,r=6){let o=new O(...t),a=new O(...e),l=a.clone().sub(o),c=l.length();return this.geo(new ze(n,n,c,r),s,new Et().compose(o.add(a).multiplyScalar(.5),new ke().setFromUnitVectors(new O(0,1,0),l.normalize()),new O(1,1,1)))}get empty(){return!this.p.length}build(){let t=new ve;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("color",new Ht(this.c,3)),t}};var eo=12456729,yi=14869213,Na=8226701,no=5857380,or=2040356,Uh=9147030,ka=3882818,ar=7612962,L2=4936020,Ku={mass:89600,power:4e6,force:21e4,vmax:160,brake:95e3,len:16.74,bogie:4.15,wheel:.625,floor:1.66,electric:!0},D2=new ie({color:9416878,transparent:!0,opacity:.24,roughness:.04,metalness:.35,depthWrite:!1}),un=i=>i<=1.51?7.75:i<=1.8?7.75+(i-1.51)/.29*.25:i<=2.62?8:i<=3.9?8-(i-2.62)/1.28*.92:7.08-(i-3.9)/.13*1.08,zh=i=>i<=3.5?1.47:1.47-(i-3.5)/.5*.33;function z2(){let i=new re,t=new Vt,e=new Vt,n=new Vt,s=(R,L,z,G=[0,2.3,0])=>{let[J,$,rt]=L,tt=[$[0]-J[0],$[1]-J[1],$[2]-J[2]],k=[rt[0]-J[0],rt[1]-J[1],rt[2]-J[2]],j=[tt[1]*k[2]-tt[2]*k[1],tt[2]*k[0]-tt[0]*k[2],tt[0]*k[1]-tt[1]*k[0]];j[0]*(J[0]-G[0])+j[1]*(J[1]-G[1])+j[2]*(J[2]-G[2]*0)<0&&(L=[...L].reverse()),L.length===3?R.tri(...L,z):R.quad(...L,z)},r=R=>5.98-Math.max(0,R-1.73)*.24,o=R=>R<1.21?no:R<1.73?yi:R<3.5?eo:Uh,a=R=>R<1.21?no:R<2.48?yi:R>=3.42&&R<3.5?eo:Na,l=R=>R<1.21?no:R<1.73?eo:R<2.48?yi:Na,c=[.93,1.21,1.51,1.73,1.8,2.48,2.62,2.67,2.74,3.42,3.45,3.5,3.72,3.9,4.03],h=10134946,u=R=>Math.min(1.14,zh(R)-.27-.045),f=[6.35,6.89],d=1513754,m=R=>{let L=[0,2.3,0],[z,G,J]=R,$=[0,1,2].map(k=>G[k]-z[k]),rt=[0,1,2].map(k=>J[k]-z[k]),tt=[$[1]*rt[2]-$[2]*rt[1],$[2]*rt[0]-$[0]*rt[2],$[0]*rt[1]-$[1]*rt[0]];t.quad(...tt[0]*z[0]+tt[1]*(z[1]-L[1])+tt[2]*z[2]>0?[...R].reverse():R,h)},g=(R,L,z)=>{s(t,R,L),z&&m(R)};for(let R=1;R<c.length;R++)for(let L of[-1,1]){let z=c[R-1],G=c[R],J=zh(z),$=zh(Math.min(4,G)),rt=r(z),tt=r(G);s(t,[[L*J,z,-rt],[L*J,z,rt],[L*$,G,tt],[L*$,G,-tt]],o(z));for(let k of[-1,1]){s(t,[[L*J,z,k*rt],[L*J,z,k*6],[L*$,G,k*6],[L*$,G,k*tt]],a(z));let j=un(z),mt=un(G),Mt=ee=>ee-.11,zt=J-.27,Wt=$-.27,Ut=Math.max(6,j-.2),oe=Math.max(6,mt-.2),Jt=z>=2.67&&G<=3.45,ae=z>=1.73,Z=(ee,Xt,Zt,Lt)=>[L*(Xt-.11*(Lt-6)/Math.max(.01,Zt-6)),ee,k*Lt];for(let[ee,Xt]of Jt?[[[6,6],[f[0],f[0]]],[[f[1],f[1]],[Ut,oe]]]:[[[6,6],[Ut,oe]]])g([Z(z,J,Ut,ee[0]),Z(z,J,Ut,Xt[0]),Z(G,$,oe,Xt[1]),Z(G,$,oe,ee[1])],z>=1.21&&z<1.73?yi:a(z),ae);if(g([[L*Mt(J),z,k*Ut],[L*zt,z,k*j],[L*Wt,G,k*mt],[L*Mt($),G,k*oe]],l(z),ae),ae&&m([[L*J,z,k*5.25],[L*J,z,k*6],[L*$,G,k*6],[L*$,G,k*5.25]]),z>=2.74&&G<=3.72){let ee=u(z),Xt=u(G),Zt=(Lt,me,Ft,U,C)=>{let Q=[[L*Lt[0],z+Ft*.58,k*(j+Ft*.81)],[L*Lt[1],z+Ft*.58,k*(j+Ft*.81)],[L*me[1],G+Ft*.58,k*(mt+Ft*.81)],[L*me[0],G+Ft*.58,k*(mt+Ft*.81)]];return s(U,Q,C,[0,2,0]),Q};m(Zt([ee,zt],[Xt,Wt],0,t,l(z))),m(Zt([0,.05],[0,.05],0,t,d)),Zt([ee-.045,ee+.012],[Xt-.045,Xt+.012],.012,t,d),Zt([.04,.09],[.04,.09],.012,t,d),Zt([.08,ee-.04],[.08,Xt-.04],.006,n,16777215)}else L>0&&g([[-zt,z,k*j],[zt,z,k*j],[Wt,G,k*mt],[-Wt,G,k*mt]],l(z),ae)}}t.box(0,4.02,0,2.3,.03,12.1,Uh),t.quad([-1.47,.93,-7.6],[1.47,.93,-7.6],[1.47,.93,7.6],[-1.47,.93,7.6],or);for(let R of[-1,1]){let L=(z,G,J,$,rt,tt,k,j=0)=>t.box(-R*z,G,R*J,$,rt,tt,k,0,j*R);t.box(0,1.64,R*6.5,2.86,.05,2.6,5918790).box(0,3.96,R*6.1,2.6,.04,1.75,13224902).box(0,2.8,R*5.24,2.9,2.35,.05,10003361),L(.95,2.6,5.28,.72,1.9,.03,7172720),L(-.35,3,5.28,.5,.35,.02,15328466),L(.36,2.03,7.42,1.86,.7,.72,1935032),L(.36,2.43,7.32,1.9,.06,.78,8079927),L(.36,2.6,7.7,1.9,.38,.05,2500906,.6),L(-.95,2.02,7.5,.72,.74,.6,10857125);for(let z of[.207,.682])L(z,2.52,7.3,.03,.16,.03,2303527),L(z,2.62,7.3,.11,.045,.045,z>.5?14180378:2303527);L(1.05,2.54,7.42,.14,.18,.14,9278098),L(.45,2.47,7.22,.36,.015,.2,15657952);for(let[z,G]of[[.62,6.3],[-.75,6]])L(z,1.86,G,.1,.36,.1,5593434),L(z,2.08,G,.48,.12,.46,2902627),L(z,2.48,G-.27,.46,.66,.1,2902627,.14),L(z,2.86,G-.33,.28,.14,.08,2902627);for(let z of[-.56,.56])L(z,3.8,6.96,.78,.16,.015,2898484,-.75)}for(let R of[-1,1])s(t,[[R*1.46,.95,-2.5],[R*1.46,.95,2.5],[R*1.46,.62,1.35],[R*1.46,.62,-1.35]],no),t.box(R*1.2,.62,0,.5,.04,2.7,or),t.box(R*1.473,1.21,0,.03,.03,13.2,3817282);for(let R of[-1,1])for(let L=1.79;L<3.46;L+=.093)t.box(R*1.473,L,0,.022,.026,2*r(L)-.08,eo);for(let R of[-1,1])t.box(R*1.475,3.5,0,.05,.045,13,7304568);let x=(R,L,z,G,J,$,rt)=>{t.box(R*1.487,z+J/2,L,.035,$,G+$,rt).box(R*1.487,z-J/2,L,.035,$,G+$,rt).box(R*1.487,z,L-G/2,.035,J,$,rt).box(R*1.487,z,L+G/2,.035,J,$,rt)};for(let R of[-1,1]){e.box(-1.488,2.94,R*.97,.03,.42,.84,2898753),x(-1,R*.97,2.94,.86,.44,.035,2369578),t.box(-1.482,2.94,R*4.37,.025,.5,.9,5857638);for(let L=0;L<17;L++)t.box(-1.5,2.94,R*4.37-.42+L*.0525,.022,.47,.024,10990265);x(-1,R*4.37,2.94,.92,.52,.035,9410975);for(let L of[1.45,4])e.box(1.488,3,R*L,.03,.5,1.14,2898753),x(1,R*L,3,1.16,.52,.04,2369578);for(let L of[-1,1]){t.box(L*1.487,2.13,R*4.2,.02,.58,1.46,11014166),x(L,R*4.2,2.13,1.46,.58,.018,10293269);for(let z of[-.6,.6])t.rod([L*1.49,2.38,R*4.2+z],[L*1.505,2.38,R*4.2+z],.022,8129809,8);if(R<0)for(let z=0;z<7;z++)t.box(L*1.503,1.94+z*.055,-3.75,.015,.02,.24,8129809)}}for(let R of[-1,1]){t.box(R*1.49,1.245,.05,.035,.42,1.62,yi),x(R,.05,1.245,1.64,.44,.025,3817282);for(let L of[-.6,.7])t.box(R*1.512,1.11,L,.02,.05,.12,9410975)}{let z=[1.5,3.47],G=[1.27,4.42],J=rt=>[z[0]+(G[0]-z[0])*rt,z[1]+(G[1]-z[1])*rt],$=10726318;for(let rt of[-1,1]){let tt=(k,j,mt=0)=>{let Mt=J(k);return[rt*(Mt[0]+mt),Mt[1],j*(2.2+-.16000000000000014*k)/2.2]};s(t,[tt(0,-2.2),tt(0,2.2),tt(1,2.2),tt(1,-2.2)],1382426,[0,3.9,0]);for(let[k,j]of[[0,.2],[.88,1]])s(t,[tt(k,-2.2,.025),tt(k,2.2,.025),tt(j,2.2,.025),tt(j,-2.2,.025)],$,[0,3.9,0]);for(let k=0;k<=4;k++){let j=-2.2+k*2.2/2*.985+.02;s(t,[tt(.18,j-.05,.03),tt(.18,j+.05,.03),tt(.9,j+.05,.03),tt(.9,j-.05,.03)],$,[0,3.9,0])}for(let k=0;k<9;k++){let j=J(.24+k*.075);t.box(rt*(j[0]-.005),j[1],0,.05,.016,2*2.04,5988965,0,0)}}for(let rt of[-1,1])s(t,[[-z[0],z[1],rt*2.2],[z[0],z[1],rt*2.2],[G[0],G[1],rt*2.04],[-G[0],G[1],rt*2.04]],$,[0,3.9,0]);t.box(0,G[1]+.015,0,2*G[0]+.1,.04,2*2.04+.1,$);for(let rt=-3;rt<=3;rt++)t.box(0,G[1]+.045,rt*.6,2.3,.03,.05,8291977)}for(let R of[-1,1])for(let L of[-1,1]){let z=L*6.62,G=R*1.442;t.box(G,2.17,z,.05,1,.7,yi).box(G,3.49,z,.05,.08,.7,yi);for(let J of[-.31,.31])t.box(G,3.06,z+J,.05,.78,.08,yi);x(R,z,2.6,.72,1.88,.02,5593434);for(let J of[2.68,3.44])t.box(G+R*.01,J,z,.05,.035,.57,d);for(let J of[-.268,.268])t.box(G+R*.01,3.06,z+J,.05,.79,.035,d);n.box(G,3.06,z,.008,.76,.53,16777215),t.box(G+R*.044,3.41,z,.01,.025,.54,10133667);for(let J of[-.44,.44]){t.rod([R*1.53,1.62,z+J],[R*1.53,3.12,z+J],.017,14672608);for(let $ of[1.62,3.12])t.rod([R*1.53,$,z+J],[R*1.44,$,z+J],.013,14672608,5)}t.box(G+R*.045,1.98,z+.22,.03,.03,.12,10133667);for(let J of[1.3,1.55])t.box(R*1.462,J,z,.04,.13,.42,1316375).box(R*1.475,J-.055,z,.05,.025,.42,14266911);for(let[J,$]of[[1.04,0],[.78,.02],[.5,.04]])t.box(R*(1.4+$),J,z,.2,.03,.44,2435371).box(R*(1.5+$),J,z,.012,.045,.44,14266911);for(let J of[-.23,.23])t.box(R*1.44,.76,z+J,.03,.56,.03,2435371);t.rod([R*1.1,.62,L*7.14],[R*1.42,.62,L*7.14],.21,5988708,18).rod([R*1.42,.62,L*7.14],[R*1.45,.62,L*7.14],.15,8028548,16).rod([R*1.36,.45,L*7.14],[R*1.2,.2,L*6.95],.03,2435371,7)}for(let R of[-1,1]){let L=(G,J,$)=>{let rt=2.62+1.28*J;return[G,rt+$*.58,R*(un(rt)+$*.81)]},z=(G,J,$,rt,tt,k,j)=>s(G,[L(J,rt,k),L($,rt,k),L($,tt,k),L(J,tt,k)],j,[0,2,0]);for(let G of[-1,1]){z(t,G*.05,G*1.13,.085,.122,.012,d),z(t,G*.05,G*(u(3.72)+.01),.832,.868,.012,d);let J=L(G*.75,.05,.05),$=L(G*.35,.55,.05);t.rod(J,$,.012,or),t.rod(L(G*.2,.2,.045),L(G*.48,.78,.045),.012,or),t.rod([G*1.12,2.5,R*8.03],[G*.35,2.5,R*8.05],.015,14672608,7)}t.box(0,3.86,R*7.36,.52,.22,.44,10198943),t.box(0,3.99,R*7.2,.5,.05,.6,Na);for(let G of[-1,1]){t.box(G*.86,1.7,R*7.93,.52,.24,.12,13225162);for(let J of[-.12,.12])t.rod([G*.86+J,1.7,R*7.97],[G*.86+J,1.7,R*8.005],.1,4869712,16)}t.box(0,1.7,R*7.93,.92,.19,.08,8129809);for(let G of[-.45,.45])t.box(G,2.42,R*8.01,.06,.1,.05,or);t.box(0,1.08,R*7.72,2.76,.34,.14,4936021);for(let G of[-1,1])t.rod([G*.875,1.05,R*7.75],[G*.875,1.05,R*8.28],.11,ka,14),t.box(G*.875,1.05,R*8.33,.64,.36,.05,2829872),t.box(G*.875,1.05,R*8.362,.58,.3,.012,5593435);t.box(0,1.05,R*7.95,.09,.2,.42,ka),t.rod([0,1,R*8.14],[0,.58,R*8.08],.035,ka);for(let G of[-.42,.42,-.58,.58])t.rod([G,1,R*7.8],[G*1.05,.68,R*8],.03,or,6),t.box(G,.98,R*7.82,.07,.07,.1,Math.abs(G)>.5?14200862:12854813);for(let G of[-1,1])t.box(G*.72,.42,R*7.86,1.3,.44,.04,L2,-G*R*.12,R*.22),t.box(G*.72,.215,R*7.92,1.32,.05,.05,2830129,-G*R*.12);for(let G of[-.5,-.3])t.rod([G,4.14,R*6.1],[G,4.17,R*6.5],.045,12830664,10)}let p=5909020,v=(R,L,z,G,J=.055)=>{t.rod([R,z,L],[R,G,L],J*.55,p,8);for(let $=z+.04;$<G-.02;$+=.06)t.rod([R,$,L],[R,$+.025,L],J,p,10);t.rod([R,G,L],[R,G+.03,L],J*.5,10133667,8)};for(let R of[-1,1]){for(let L of[2.5,2.85,3.2,5.35,5.75])v(.62,R*L,4.03,4.36);for(let L of[2.5,3.2])v(-.62,R*L,4.03,4.32);t.rod([.62,4.4,R*2.5],[.62,4.4,R*5.75],.018,12088115).rod([.62,4.4,R*2.5],[.62,4.6,R*2.1],.018,12088115).rod([-.62,4.36,R*2.5],[-.62,4.36,R*3.2],.018,12088115).rod([-.62,4.36,R*3.2],[.62,4.4,R*3.2],.018,12088115),t.box(0,4.09,R*6.25,1.5,.12,.34,10133667);for(let L=0;L<8;L++)t.box(-.65+L*.185,4.17,R*6.25,.05,.05,.36,7304568);t.box(.95,4.06,R*3.6,.3,.06,2.4,8291977);for(let L=0;L<9;L++)t.box(.95,4.1,R*(2.5+L*.27),.3,.02,.03,6251623)}for(let R of[-1.9,0,1.9])v(.62,R,4.44,4.58,.045);t.rod([.62,4.62,-2.1],[.62,4.62,2.1],.018,12088115),t.box(-.6,4.16,-3.1,.6,.22,.6,9146515).box(-.6,4.16,3.1,.6,.22,.6,9146515);let _=(R,L,z)=>{let G=L*4.4,J=(j,mt)=>j+(mt-j)*z,$=L*5.86,rt=L*4.1,tt=J(4.52,4.98),k=J(4.62,5.5);R.rod([0,4.38,G],[0,tt,$],.05,ar,8),R.rod([-.3,4.38,G],[-.08,tt,$],.02,ar).rod([-.14,tt,$],[-.44,k-.08,rt],.024,ar).rod([.14,tt,$],[.44,k-.08,rt],.024,ar);for(let j of[-.17,.17]){R.box(0,k-.03,rt+j,1.3,.045,.05,3027251);for(let mt of[-1,1])R.rod([mt*.64,k-.03,rt+j],[mt*.9,k-.22,rt+j],.02,3027251)}return R};for(let R of[-1,1]){for(let L of[-.5,.5])for(let z of[3.75,5.3])t.rod([L,4.02,R*z],[L,4.3,R*z],.055,5909020,8);t.box(0,4.33,R*4.52,1.12,.05,1.7,ar);for(let L of[-.25,.25])t.rod([L,4.42,R*4.7],[L,4.42,R*5.3],.05,4869712,8)}_(t,-1,0);let y=_(new Vt,1,0).build();y.morphAttributes.position=[_(new Vt,1,1).build().attributes.position];let T=new xt(y,new ie({vertexColors:!0,roughness:.5,metalness:.15}));T.castShadow=!0,T.frustumCulled=!1,i.add(T);let w=R=>{let L=R*R*(3-2*R);T.morphTargetInfluences[0]!==L&&(T.morphTargetInfluences[0]=L)};w(1),t.box(0,.5,0,1.5,.36,1.9,3093301);for(let R of[-1,1])t.box(R*.98,.72,0,.6,.4,2.8,ka);let A=new xt(t.build(),new ie({vertexColors:!0,roughness:.42,metalness:.08})),S=new xt(e.build(),new ie({vertexColors:!0,roughness:.06,metalness:.55}));A.castShadow=A.receiveShadow=!0,i.add(A,S);let E=new xt(n.build(),D2);E.renderOrder=4,i.add(E);let M=[],P=(R,L,z,G,J,$,rt,tt)=>{let k=document.createElement("canvas");k.width=512,k.height=Math.round(512*z/L);let j=k.getContext("2d");j.fillStyle="#ffffff",j.textAlign="center",j.textBaseline="middle";let mt=k.height*.95;do j.font=`700 ${mt}px Arial, sans-serif`,mt-=3;while(j.measureText(R).width>500);j.fillText(R,256,k.height*.54);let Mt=new Te(k);Mt.colorSpace=pe,Mt.anisotropy=8;let zt=new xt(new Me(L,z),new ie({map:Mt,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));zt.position.set(G,J,$),zt.rotation.y=rt,i.add(zt),M.push([zt,tt])};for(let R of[-1,1]){let L=document.createElement("canvas");L.width=4096,L.height=84;let z=L.getContext("2d"),G=k=>(R<0?k+6:6-k)/12*4096,J=(k,j,mt,Mt,zt=600)=>{z.font=`${zt} ${Mt}px Arial, sans-serif`,z.fillText(k,G(j),mt)};z.fillStyle="#ffffff",z.strokeStyle="#ffffff",z.lineWidth=3,z.textAlign="center",z.textBaseline="middle";let $=R<0?1:-1;J("SK-ZSSK 91 56 6 350 001-4",$*-2.55,42,58,700),J("89,6 t",$*-4.55,26,24),J("16,74 m",$*-4.55,58,24),z.strokeRect(G($*-5.25)-76,14,152,56),J("350",$*-5.25,43,36,700),J("8,3 m",$*1.35,24,24),J("160 km/h",$*2.2,42,30,700),J("3 kV =   25 kV 50 Hz",$*3.5,42,26),J("Brzda D 104 t \xB7 P 84 t",$*5,42,24);for(let k of[-3.95,4.25])z.beginPath(),z.moveTo(G(k)-14,20),z.lineTo(G(k)+14,20),z.lineTo(G(k),44),z.fill();let rt=new Te(L);rt.colorSpace=pe,rt.anisotropy=8;let tt=new xt(new Me(12,.246),new ie({map:rt,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));tt.position.set(R*1.476,1.075,0),tt.rotation.y=R*Math.PI/2,i.add(tt),M.push([tt,"ram"]),P("1",.12,.17,R*1.476,1.62,-7.2+.05,R*Math.PI/2,"pas"),P("2",.12,.17,R*1.476,1.62,7.15,R*Math.PI/2,"pas")}for(let R of[-1,1])P("350 001-4",.84,.17,0,1.7,R*7.975,R>0?0:Math.PI,"hlavna");let W=[-1,1].map(R=>{let L=new Vt,z=new Vt;for(let rt of[-1,1])L.rod([rt*.74,1.7,R*8.004],[rt*.74,1.7,R*8.016],.085,16774876,16).rod([rt*.98,1.7,R*8.004],[rt*.98,1.7,R*8.016],.085,16774876,16),z.rod([rt*.98,1.7,R*8.004],[rt*.98,1.7,R*8.016],.085,16722458,16);L.box(0,3.86,R*7.585,.42,.14,.01,16774876);let G=new Se({vertexColors:!0}),J=new xt(L.build(),G),$=new xt(z.build(),G);return i.add(J,$),{white:J,red:$}}),H=[-1,1].map(()=>{let R=new re,L=new Vt,z=4869970;for(let tt of[-1,1]){L.box(tt*1.05,.78,0,.16,.24,4.3,z).box(tt*1.05,.56,0,.2,.3,1.1,z);for(let k of[-1.6,1.6]){L.box(tt*1.08,.625,k,.26,.34,.44,3356474).rod([tt*1.18,.625,k],[tt*1.24,.625,k],.13,10396580,14);for(let j of[-.4,.4])for(let mt=0;mt<4;mt++)L.rod([tt*1.12,.66+mt*.075,k+j],[tt*1.12,.7+mt*.075,k+j],.085,mt%2?8225670:5988451,10)}for(let k of[-.22,.22])for(let j=0;j<6;j++)L.rod([tt*1.16,.32+j*.09,k],[tt*1.16,.37+j*.09,k],.13,j%2?9080978:6712430,12);L.box(tt*1.12,.27,0,.32,.06,.8,z);for(let k of[-1,1]){L.rod([tt*1.24,.98,k*.62],[tt*1.24,.42,k*.5],.032,2830129,9).rod([tt*1.24,.72,k*.565],[tt*1.24,.4,k*.497],.045,8028548,10),L.rod([tt*1.22,.93,k*1.15],[tt*1.22,.93,k*.78],.09,3817282,12).rod([tt*1.22,.93,k*1.15],[tt*1.18,.72,k*1.28],.025,10396580,6),L.box(tt*1.1,.78,k*2.2,.2,.36,.22,3356731).rod([tt*1.06,.62,k*2.22],[tt*.86,.12,k*2.32],.022,2040356,6),L.box(tt*.86,.6,k*2.27,.1,.26,.08,5917244);let j=null;for(let mt=0;mt<=7;mt++){let Mt=mt/7,zt=[tt*1.27,.98-Math.sin(Mt*3.14)*.3,k*(.95+Mt*.95)];j&&L.rod(j,zt,.016,1382168,5),j=zt}}L.box(tt*1.2,.8,0,.05,.1,.34,14211798)}L.box(0,.72,0,2,.3,.8,2830129).box(0,.62,-.95,1.1,.6,.7,3356730).box(0,.62,.95,1.1,.6,.7,3356730);let G=new xt(L.build(),new ie({vertexColors:!0,roughness:.75,metalness:.2}));G.castShadow=!0,R.add(G);let J=new Vt;for(let tt of[-1,1]){J.rod([tt*.69,0,0],[tt*.82,0,0],.625,9275779,36).rod([tt*.675,0,0],[tt*.69,0,0],.655,10132896,36).rod([tt*.82,0,0],[tt*.826,0,0],.61,13619661,36).rod([tt*.826,0,0],[tt*.83,0,0],.545,4933444,32).rod([tt*.83,0,0],[tt*.842,0,0],.4,6775389,28).rod([tt*.842,0,0],[tt*.846,0,0],.3,5591116,24).rod([tt*.842,0,0],[tt*.88,0,0],.16,8025455,16);for(let k=0;k<8;k++){let j=k/8*6.283;J.rod([tt*.842,Math.cos(j)*.35,Math.sin(j)*.35],[tt*.856,Math.cos(j)*.35,Math.sin(j)*.35],.024,10130830,6)}}J.rod([-.7,0,0],[.7,0,0],.1,4867393,10);let $=J.build(),rt=new ie({vertexColors:!0,roughness:.5,metalness:.45});return R.userData.wheels=[-1.6,1.6].map(tt=>{let k=new xt($,rt);return k.position.set(0,.625,tt),k.castShadow=!0,R.add(k),k}),R}),q=new re,K=[-1,1].map(R=>{let L=new Pa(16773328,0,420,.24,.6,1.1);return L.position.set(0,2.2,R*8.2),L.target.position.set(0,.2,R*60),q.add(L,L.target),L});return{body:i,head:q,bogies:H,lamps:W,spots:K,napisy:M,zberac:w}}function U2(){let i=new hn,t=new re;i.add(t);let e=10003361,n=8358793,s=10792362,r=10857125,o=1935032,a=2500906,l=8079927,c=1316118,h=5918790,u=Ku.floor,f=new ie({vertexColors:!0,roughness:.78,metalness:.03}),d=[],m=new re,g=(I,B,X,ot,et,b,D,N,V=.07)=>{let F=[X,ot];D.forEach(st=>F.push(st[0],st[1])),F.sort((st,ht)=>st-ht);for(let st=1;st<F.length;st++){let ht=F[st-1],dt=F[st];if(dt-ht<.005)continue;let _t=(ht+dt)/2,Ct=D.find(St=>_t>St[0]&&_t<St[1]);Ct?(I.box(B,(et+Ct[2])/2,_t,V,Ct[2]-et,dt-ht,N),I.box(B,(Ct[3]+b)/2,_t,V,b-Ct[3],dt-ht,N)):I.box(B,(et+b)/2,_t,V,b-et,dt-ht,N)}},x=new re,p=new Vt,v=-5.25,_=null,y=(I,B,X,ot,et)=>{let b=new O(...I),D=new O(...B),N=D.distanceTo(b),V=new Et().lookAt(b,D,new O(1,0,0)).setPosition(b.clone().add(D).multiplyScalar(.5));p.geo(new Re(ot,X,N),et,V)},T=I=>-un(I)+.05;y([0,2.64,T(2.64)],[0,3.84,T(3.84)],.09,.07,r);let w=[],A=(I,B,X)=>{let ot=[0,1,2].map(D=>B[1][D]-B[0][D]),et=[0,1,2].map(D=>B[2][D]-B[0][D]),b=[ot[1]*et[2]-ot[2]*et[1],ot[2]*et[0]-ot[0]*et[2],ot[0]*et[1]-ot[1]*et[0]];I.quad(...b[0]*-B[0][0]+b[2]*(-6-B[0][2])<0?[...B].reverse():B,X)},S=-7.05,E=(I,B)=>{let X=-un(B);return[[I*1.03,B,X+.02],[I*1.05,B,X+.075],[I*1.17,B,X+.085],[I*1.35,B,Math.min(S-.02,X+.27)],[I*1.362,B,S]]};for(let I of[-1,1]){let B=[2.5,2.62,3,3.3,3.54,3.9];for(let ot=1;ot<B.length;ot++){let et=E(I,B[ot-1]),b=E(I,B[ot]);for(let D=0;D<3;D++)A(p,[et[D],et[D+1],b[D+1],b[D]],D?D===1?r:10528675:c);w.push([I,et[3],et[4],b[4],b[3]])}let X=(ot,et,b)=>[I*b,ot,-un(ot)+et];for(let ot of[1.075,1.155])y(X(2.7,.09,ot),X(3.86,.09,ot),.018,.022,9410193);for(let ot=0;ot<6;ot++){let et=2.85+ot*.19;p.rod(X(et,.08,1.115),X(et,.096,1.115),.009,8225663,8)}y([I*.05,2.7,-un(2.7)+.045],[I*1.06,2.7,-un(2.7)+.045],.05,.05,c),y([I*.05,3.85,-un(3.85)+.045],[I*1.06,3.85,-un(3.85)+.045],.05,.05,c)}p.box(0,3.93,-6.98,2.5,.16,.3,r).box(0,2.52,-7.93,2.6,.24,.14,r).box(0,2.05,-7.9,2.6,.8,.1,r),p.box(0,3.95,-6.1,2.7,.06,1.8,13224902).box(0,u-.04,-6.55,2.85,.08,2.7,h);for(let I=0;I<9;I++)p.box(.62,u+.012,-7.35+I*.09,.9,.02,.05,7163700);for(let I of[-1,1]){let B=[-6.93,-6.31,2.66,3.46],X=I*1.352,ot=[B];g(p,I*1.4,-7.3,v,u,2.6,[],n),g(p,I*1.4,S,v,2.6,3.95,[B],e),g(p,I*1.32,-7.9,-7.28,u,2.62,[],n),g(p,X,-7,-6.24,u+.05,3.72,ot,s,.035);for(let et of[-7.03,-6.21])p.box(I*1.35,2.74,et,.05,2.14,.05,7172720);p.box(I*1.35,3.79,-6.62,.05,.05,.86,7172720);for(let et of[B[0],B[1]])p.box(I*1.345,3.06,et,.075,.835,.035,c);for(let et of[B[2],B[3]])p.box(I*1.345,et,-6.62,.075,.035,.655,c);p.box(I*1.352,3.425,-6.62,.02,.03,.59,12172731).box(I*1.33,3.425,-6.62,.035,.022,.14,14211280),p.box(X,2.62,-6.62,.09,.05,.7,5593434).box(I*1.32,2.27,-6.36,.03,.16,.06,5593434).rod([I*1.3,2.28,-6.36],[I*1.3,2.28,-6.52],.014,14211280,8),p.box(X-I*.02,1.95,-6.62,.012,.3,.56,7172720);for(let et of[-7.12,-6.1])p.rod([I*1.3,2.1,et],[I*1.3,3.3,et],.016,14736587,8).rod([I*1.3,2.1,et],[I*1.38,2.1,et],.012,14736587,6).rod([I*1.3,3.3,et],[I*1.38,3.3,et],.012,14736587,6);p.geo(new Re(.8,.2,.015),2898484,new Et().makeRotationX(.75).setPosition(I*.56,3.79,-6.98)).rod([I*.2,3.87,-6.92],[I*.92,3.87,-6.92],.01,10462115,6)}p.box(0,3.905,-6.2,.7,.04,.2,15330276);let M=2.42,P=M+.03,W=13225423,H=15001314;p.box(.36,2.03,-7.42,1.86,.7,.72,o).box(-.2,1.9,-7.2,.06,.5,.5,1735336).box(.36,1.86,-7.05,.9,.34,.02,1184532),p.box(.36,M,-7.32,1.9,.06,.78,l).rod([-.58,M-.005,-6.925],[1.3,M-.005,-6.925],.04,6568490,12).box(-.95,2,-7.5,.72,.74,.6,r).box(-.95,2.39,-7.5,.76,.03,.64,l);let q=-.95,K=2.6,R=-7.7;p.geo(new Re(1.9,.4,.05),a,new Et().makeRotationX(q+.35).setPosition(.36,K,R)),p.geo(new Re(1.9,.02,.17),c,new Et().makeRotationX(-.42).setPosition(.36,2.728,-7.885));let L=(I,B,X,ot,et,b,D=18)=>p.rod([I,P+X,B],[I,P+ot,B],et,b,D),z=(I,B)=>L(I,B,0,.004,.009,W,10),G=(I,B,X)=>{L(I,B,0,.0018,X,H,26),L(I,B,0,.0026,X-.004,1513754,26)},J=(I,B,X,ot=1,et=!1)=>{G(I,B,.052*ot),L(I,B,.002,.026,.032*ot,921360),et&&(L(I,B,.026,.034,.029*ot,2106149),L(I,B,.034,.038,.024*ot,11449268)),p.box(I,P+.036,B,.019*ot,.034,.068*ot,et?14080472:723981,X).box(I+Math.sin(X)*-.022*ot,P+.054,B-Math.cos(X)*.022*ot,.004,.002,.02*ot,15921902,X)},$=[],rt={},tt=(I,B,X,ot,et)=>$.push({id:I,p:[B,X,ot],r:et}),k=(I,B,X,ot=.045)=>tt(I,B,P+.025,X,ot),j=(I,B,X,ot,et)=>{G(B,X,.052*ot);for(let V=0;V<5;V++){let F=-1.1+V*.55;p.box(B+Math.sin(F)*.045*ot,P+.003,X-Math.cos(F)*.045*ot,.002,.002,.006,H,-F)}let b=new Vt,D=(V,F,st,ht)=>b.rod([0,V,0],[0,F,0],st*ot,ht,20);et?(D(.002,.03,.037,1052946),D(.03,.036,.034,2500907),b.box(0,.038,0,.017*ot,.006,.062*ot,14080472)):(D(.002,.012,.036,1513754),D(.012,.03,.03,723981),b.box(0,.034,0,.026*ot,.03,.074*ot,921360).box(0,.05,-.024*ot,.004,.002,.022*ot,15921902));let N=new xt(b.build(),f);return N.position.set(B,P,X),N.name=I,rt[I]=[N],k(I,B,X,.05*ot),N},mt=[];[["svetla",-.308],["stierace",-.219],["kabina",-.128],["kurenie",-.038]].forEach(([I,B])=>mt.push(j(I,B,-7.518,.82,!0))),[["zberac",-.414,-7.37],["kompresor",-.134,-7.366],["vlakkur",-.318,-7.215],["ventil",-.231,-7.215],["vlaksv",-.134,-7.212],["vetranie",-.042,-7.213],["sklo",.05,-7.217],["radenie",.051,-7.069]].forEach(([I,B,X])=>mt.push(j(I,B,X,.86,!1))),G(-.324,-7.356,.046),L(-.324,-7.356,0,.012,.014,W,14),p.box(-.324,P+.013,-7.356,.003,.004,.018,1118481,.5).box(-.49,P+.004,-7.44,.085,.006,.045,14918202,.25).box(-.436,P+.004,-7.43,.03,.004,.006,W,.3),k("kluc",-.324,-7.356,.04),p.box(.05,P+.001,-7.37,.095,.002,.085,1052946),L(.05,-7.37,0,.03,.02,11449268),L(.05,-7.37,.03,.045,.04,13904430,26),L(.05,-7.37,.045,.05,.034,14694458,26),k("hribik",.05,-7.37,.05),[["piesok","ostrek",-.395],["zrkadla","nohy",-.232],["repro","budik",-.068]].forEach(([I,B,X])=>{p.box(X,P+8e-4,-7.072,.13,.002,.088,H).box(X,P+.0014,-7.072,.125,.002,.083,1316375);for(let[et,b]of[[I,-.032],[B,.032]]){p.box(X+b,P+.003,-7.072-.033,.04,.001,.007,12172472),L(X+b,-7.072+.008,.002,.01,.025,12172733,20),L(X+b,-7.072+.008,.01,.022,.019,10133408,20);let D=new Vt;D.rod([0,.02,0],[0,.03,0],.016,1052946,16).box(0,.036,0,.011,.018,.04,723981);let N=new xt(D.build(),f);N.position.set(X+b,P,-7.072+.008),N.name=et,rt[et]=[N],mt.push(N),k(et,X+b,-7.072,.03)}});for(let[I,B]of[[-.555,-7.5],[.09,-7.53],[-.555,-6.985],[.09,-6.985],[.13,-7.55],[.78,-7.55],[.78,-6.985],[.13,-6.985],[1.27,-7]])z(I,B);for(let I of[.11,.8])p.box(I,P+.001,-7.27,.004,.003,.66,9278100);for(let[I,B]of[[.207,-7.305],[.682,-7.296]]){p.geo(new ze(.088,.088,.078,30,1,!1,0,Math.PI),1711133,new Et().makeRotationZ(Math.PI/2).setPosition(I,P-.034,B));for(let X of[-.041,.041])p.geo(new ze(.0895,.0895,.004,30,1,!1,0,Math.PI),9212048,new Et().makeRotationZ(Math.PI/2).setPosition(I+X,P-.034,B));p.box(I,P+.0545,B,.012,.002,.06,329222);for(let X=0;X<9;X++){let ot=-.95+X*.2375;for(let et of[-1,1])p.box(I+et*.024,P-.034+Math.cos(ot)*.0885,B+Math.sin(ot)*.0885,X%2?.01:.018,.002,.004,H,0,ot)}}p.rod([.25,P+.034,-7.082],[.735,P+.034,-7.09],.0145,11897926,14);for(let[I,B,X]of[["bdel1",.238,-7.08],["bdel2",.745,-7.09]])p.box(B,P+.001,X,.085,.003,.075,10335430),L(B,X,0,.02,.024,11186354),L(B,X,.02,.048,.015,2237477),L(B,X,.045,.062,.031,789774,24),tt("bdel",B,P+.045,X,.045);for(let[I,B]of[[0,.27],[.6,.83]]){p.rod([I+.05,M+.01,-6.868],[B-.05,M+.01,-6.868],.019,7103586,14);for(let[X,ot]of[[I,I+.055],[B,B-.055]])p.rod([X,M-.015,-6.92],[ot,M+.01,-6.868],.02,9126696,12)}p.box(.9,P+6e-4,-7.2,.23,.0012,.5,1645340).box(.9,P+.012,-7.34,.17,.024,.13,10397084);for(let I=0;I<9;I++)p.box(.9,P+.0245,-7.385+I*.011,.14,.001,.004,3817274);{let I=document.createElement("canvas");I.width=1024,I.height=560;let B=I.getContext("2d");B.fillStyle="#eeebe0",B.fillRect(0,0,1024,560),B.fillStyle="#d3cfc2",B.fillRect(500,0,24,560),B.fillStyle="#26282a";let X=["\u017Dilina","Vr\xFAtky","Turany","Kra\u013Eovany","\u013Duboch\u0148a","Ru\u017Eomberok","Liptovsk\xE1 Tepl\xE1","Liptovsk\xFD Mikul\xE1\u0161","Kr\xE1\u013Eova Lehota","\u0160trba","\u0160tart","Poprad-Tatry"];for(let b of[24,548]){B.font="700 24px Arial",B.fillText(b<100?"\u017Dilina \u2013 Poprad-Tatry":"Poprad-Tatry \u2013 \u017Dilina",b,40),B.font="500 20px Arial";let D=X.filter(N=>N!=="\u0160tart");b>100&&D.reverse(),D.forEach((N,V)=>{let F=84+V*40;B.fillText(N,b,F),B.fillText(String(6+(V/6|0)).padStart(2,"0")+":"+String(8+V*9%50).padStart(2,"0"),b+290,F),B.fillText("140",b+385,F),B.fillStyle="#b5b1a4",B.fillRect(b,F+11,440,1.5),B.fillStyle="#26282a"})}let ot=new Te(I);ot.colorSpace=pe,ot.anisotropy=8;let et=new xt(new Me(.35,.192),new ie({map:ot,roughness:.9}));et.rotation.x=-Math.PI/2+.12,et.position.set(.445,P+.027,-7.225),x.add(et),p.box(.445,P+.012,-7.225,.36,.02,.2,9144960,0,.12).box(.445,P+.012,-7.112,.38,.022,.012,11120558);for(let b=0;b<4;b++)p.rod([.445,P+.03,-7.29+b*.042],[.445,P+.042,-7.29+b*.042],.006,12173248,6)}p.box(.915,P+8e-4,-7.09,.2,.002,.066,H).box(.915,P+.0014,-7.09,.196,.002,.062,1316375).box(.952,P+8e-4,-6.99,.135,.002,.062,H).box(.952,P+.0014,-6.99,.131,.002,.058,1316375);for(let[I,B,X]of[["hukacka",.851,-7.09],["vysiel",.915,-7.09],["mapa",.979,-7.09],["pohlad",.92,-6.99],["vstat",.985,-6.99]])L(B,X,.002,.012,.024,11844026,22),L(B,X,.012,.016,.018,3817281,20),L(B,X,.016,.018,.013,I==="hukacka"?3826372:3122810,18),k(I,B,X,.03);p.geo(new ze(.05,.1,.15,20),9278098,new Et().makeTranslation(1.05,P+.075,-7.42)),L(1.05,-7.42,0,.02,.115,7764859,24),p.rod([1.05,P+.06,-7.42],[1.26,P+.03,-7.46],.022,7172722,10),L(1.17,-7.05,0,.004,.082,H,28),L(1.17,-7.05,0,.012,.079,1908769,28),L(1.17,-7.05,.01,.07,.036,1711133),L(1.17,-7.05,.07,.078,.022,3817024),p.rod([1.19,P+.06,-7.05],[1.1,P+.066,-7.03],.022,9409685,14).rod([1.1,P+.066,-7.03],[1.075,P+.068,-7.025],.024,11747370,14),tt("pbrzda",1.15,P+.05,-7.045,.085),p.box(-.8,2.425,-7.33,.2,.05,.34,1052946).box(-.8,2.475,-7.33,.06,.035,.3,1513498);for(let I of[-7.46,-7.2])p.box(-.8,2.462,I,.075,.05,.075,1513498);{let I=null;for(let B=0;B<=70;B++){let X=B/70,ot=X*75,et=[-.74+X*.12+Math.cos(ot)*.012,2.44-Math.sin(X*3.14)*.05+Math.sin(ot)*.012,-7.17+X*.2];I&&p.rod(I,et,.0035,789774,4),I=et}}p.box(-1.05,2.415,-7.38,.24,.01,.32,15723227),tt("telefon",-.8,2.47,-7.33,.13),p.geo(new Re(.34,.05,.3),c,new Et().makeRotationX(.35).setPosition(.62,u+.1,-7.3)),p.box(0,2.655,-7.9,2.3,.02,.03,11901530);let Mt=p,zt=new Vt;zt.rod([.62,u,-6.3],[.62,u+.34,-6.3],.05,5593434,12).box(.62,u+.02,-6.3,.42,.04,.42,3817024).box(.62,u+.42,-6.3,.48,.12,.46,2902627).box(.62,u+.82,-6.3+.27,.46,.66,.1,2902627,0,.14).box(.62,u+1.2,-6.3+.33,.28,.14,.08,2902627);for(let I of[-1,1])p.rod([I*1,2.68,-7.94],[I*.42,2.78,-7.88],.006,c);x.add(new xt(Mt.build(),f),new xt(zt.build(),f));let Wt=1.5,Ut=document.createElement("canvas");Ut.width=1536*Wt,Ut.height=324*Wt;let oe=new Te(Ut);oe.colorSpace=pe,oe.anisotropy=8;let Jt=new xt(new Me(1.88,.3966),new Se({map:oe,toneMapped:!1}));Jt.rotation.x=q+.35,Jt.position.set(.36,K+.0146,R+.0212),x.add(Jt);{let I=q+.35,B=Math.sin(I),X=Math.cos(I),ot=new Vt,et=(V,F,st=0)=>{let ht=(V/1536-.5)*1.88,dt=(.5-F/324)*.3966;return[.36+ht,K+.0146+dt*X-st*B,R+.0212+dt*B+st*X]},b=(V,F,st,ht,dt,_t,Ct=20)=>ot.rod(et(V,F,st),et(V,F,ht),dt,_t,Ct),D=(V,F,st,ht,dt,_t)=>{let Ct=et(V,F,dt/2);ot.geo(new Re(st/1536*1.88,ht/324*.3966,dt),_t,new Et().makeRotationX(I).setPosition(...Ct))};for(let V of[20,452]){ot.rod(et(V,26,.028),et(V,206,.028),.008,1382426,10);for(let F of[26,206])b(V,F,0,.03,.009,789774,10)}b(96,262,0,.004,.03,3817024,26),b(96,262,.004,.026,.024,1382170,26),b(96,262,.026,.029,.018,2830129,22);for(let[V,F,st,ht]of[[884,40,288,12],[884,272,288,12],[746,156,12,244],[1022,156,12,244]])D(V,F,st,ht,.02,1777184);D(1066,236,40,62,.045,2106149),D(1066,214,34,12,.055,3817282);{let V=null;for(let F=0;F<=12;F++){let st=F/12,ht=et(1074+Math.sin(st*3.1)*26,262+st*46,.02+Math.sin(st*3.14)*.03);V&&ot.rod(V,ht,.0032,789774,5),V=ht}}b(1332,226,0,.003,.026,5074842,24),b(1332,226,.003,.024,.019,1842988,22),b(1458,46,0,.006,.024,11120045,24),b(1458,46,.006,.01,.019,1711133,22),b(1478,226,0,.022,.022,1118739,22);let N=(V,F,st,ht)=>tt(V,...et(F,st,.01),ht*1.88/1536);N("vysiel",232,112,120),N("osvetl",96,262,34),N("bat",291,266,34),N("vzdm",361,266,34),N("trolej",546,88,58),N("prud1",670,88,58),N("trolej2",546,242,58),N("prud2",670,242,58),N("rychlo",884,156,118),N("mikro",1066,236,40),N("lzb",1066,96,42),N("valec",1196,88,58),N("vzduch",1328,78,58),N("km",1202,240,46),N("jas",1332,226,26),N("kontrola",1458,46,26),N("hvzap",1440,118,26),N("hvvyp",1498,112,26),N("voltm",1478,226,30),x.add(new xt(ot.build(),f))}{let I=document.createElement("canvas");I.width=I.height=32;let B=I.getContext("2d");B.fillStyle="#fff",B.fillRect(0,0,32,32),B.fillStyle="#39403f",B.beginPath(),B.arc(16,16,5.5,0,7),B.fill();for(let St of[-1,1])for(let[pt,$t,Qt,ue]of[[-6.05,-5.32,1.75,3.9]]){let qt=new Te(I);qt.wrapS=qt.wrapT=bn,qt.repeat.set(($t-pt)/.03,(ue-Qt)/.03),qt.colorSpace=pe,qt.anisotropy=8;let jt=new xt(new Me($t-pt,ue-Qt),new ie({map:qt,color:e,roughness:.7}));jt.rotation.y=-St*Math.PI/2,jt.position.set(St*1.362,(Qt+ue)/2,(pt+$t)/2),x.add(jt)}let X=[],ot=[];for(let[St,...pt]of w){let $t=[pt[1][0]-pt[0][0],0,pt[1][2]-pt[0][2]],Qt=[pt[2][0]-pt[0][0],pt[2][1]-pt[0][1],0],qt=($t[1]*Qt[2]-$t[2]*Qt[1])*-St<0?[pt[0],pt[2],pt[1],pt[0],pt[3],pt[2]]:[pt[0],pt[1],pt[2],pt[0],pt[2],pt[3]];for(let jt of qt)X.push(...jt),ot.push(jt[2]/.03,jt[1]/.03)}let et=new Te(I);et.wrapS=et.wrapT=bn,et.colorSpace=pe,et.anisotropy=8;let b=new ve;b.setAttribute("position",new Ht(X,3)),b.setAttribute("uv",new Ht(ot,2)),b.computeVertexNormals(),x.add(new xt(b,new ie({map:et,color:e,roughness:.7})));let D=document.createElement("canvas");D.width=D.height=256;let N=D.getContext("2d");N.fillStyle="rgba(190,222,216,.1)",N.fillRect(0,0,256,256);for(let[St,pt,$t]of[[10,60,.26],[88,16,.2],[165,70,.15]]){let Qt=N.createLinearGradient(St,0,St+pt,pt*.35);Qt.addColorStop(0,"rgba(255,255,255,0)"),Qt.addColorStop(.5,`rgba(255,255,255,${$t})`),Qt.addColorStop(1,"rgba(255,255,255,0)"),N.fillStyle=Qt,N.beginPath(),N.moveTo(St+60,0),N.lineTo(St+pt+60,0),N.lineTo(St+pt,256),N.lineTo(St,256),N.fill()}let V=new Te(D);V.colorSpace=pe,_=new Se({map:V,transparent:!0,depthWrite:!1,side:Le});let F=new ve,st=[],ht=[],dt=[],_t=St=>{let pt=st.length/3;St.forEach($t=>st.push(...$t)),ht.push(0,0,1,0,1,1,0,1),dt.push(pt,pt+1,pt+2,pt,pt+2,pt+3)};for(let St of[-1,1])_t([[St*.04,2.68,-un(2.68)+.03],[St*1.06,2.68,-un(2.68)+.03],[St*1.06,3.87,-un(3.87)+.03],[St*.04,3.87,-un(3.87)+.03]]),_t([[St*1.352,2.66,-6.93],[St*1.352,2.66,-6.31],[St*1.352,3.425,-6.31],[St*1.352,3.425,-6.93]]);F.setAttribute("position",new Ht(st,3)),F.setAttribute("uv",new Ht(ht,2)),F.setIndex(dt);let Ct=new xt(F,_);Ct.renderOrder=5,x.add(Ct)}let ae=(I,B,X,ot,et=2303527)=>{let b=new re,D=new Vt;return ot?D.rod([0,0,0],[0,X*.55,0],.011,2895664,12).rod([0,X*.5,0],[0,X,0],.0145,4145988,14).rod([-.05,X+.008,0],[.04,X+.014,0],.0235,et,18).geo(new Bn(.0235,14,10),et,new Et().makeTranslation(-.05,X+.008,0)).geo(new Bn(.0235,14,10),et,new Et().makeTranslation(.04,X+.014,0)):D.rod([0,0,0],[0,X*.62,0],.024,8225411,14).rod([0,X*.6,0],[.1,X*.86,.03],.021,c,12).geo(new Bn(.026,12,10),12858154,new Et().makeTranslation(0,X*.66,0)),b.add(new xt(D.build(),f)),b.position.set(I,M+.05,B),b.userData.len=X,b};x.add(...mt),x.add(ae(.207,-7.305,.185,!0),ae(.682,-7.296,.185,!0,14180378),ae(1.05,-7.42,.24,!1));let Z=x.clone();Z.rotation.y=Math.PI,m.add(x,Z);for(let I of[x,Z]){let B=I.children.length;d.push({rev:I.children[B-3],power:I.children[B-2],brake:I.children[B-1]})}for(let I in rt)rt[I].push(Z.getObjectByName(I));[x,Z].forEach((I,B)=>{let X=B?-1:1,ot=new Vt,et=(D,N,V,F,st,ht,dt)=>ot.box(D*X,N,V,F,st,ht,dt),b=(D,N,V,F,st,ht)=>ot.rod([D*X,N,F],[D*X,V,F],st,ht,12);et(-.41,2.8,v,1.98,2.3,.07,e),et(.96,3.76,v,.76,.4,.07,e),et(1.36,2.8,v,.09,2.3,.07,e);for(let D of[.59,1.32])et(D,2.6,v,.05,1.92,.12,7172720);et(.955,3.57,v,.78,.05,.12,7172720),et(-1,2.3,v+.1,.5,1.3,.14,11449256),et(-.77,2.35,v+.18,.02,.14,.02,5593434);for(let D=0;D<6;D++)et(-1,1.85+D*.05,v+.172,.34,.015,.01,7172720);b(.35,1.9,2.4,v+.13,.07,12854813),b(.35,2.4,2.47,v+.13,.025,2236962),et(-.35,3,v+.05,.5,.35,.02,15328466),ot.rod([-.1*X,3.45,v+.04],[-.1*X,3.45,v+.075],.15,3356730,24).rod([-.1*X,3.45,v+.07],[-.1*X,3.45,v+.08],.13,15921382,24),et(-.1,3.495,v+.085,.012,.09,.006,c),et(-.065,3.45,v+.085,.07,.012,.006,c),B||ot.rod([-.75,u,-6],[-.75,u+.34,-6],.05,5593434,12).box(-.75,u+.02,-6,.42,.04,.42,3817024).box(-.75,u+.42,-6,.48,.12,.46,2902627).box(-.75,u+.82,-6+.27,.46,.66,.1,2902627,0,.14).box(-.75,u+1.2,-6+.33,.28,.14,.08,2902627),I.add(new xt(ot.build(),f))});let ee=new Vt,Xt=[];ee.box(.96,u-.04,0,.8,.08,10.6,5593434);for(let I=-5.1;I<5.1;I+=.2)ee.box(.96,u+.004,I,.74,.012,.03,7633274);g(ee,1.4,-5.3,5.3,u,3.5,[[-4.59,-3.41,2.73,3.27],[-2.04,-.86,2.73,3.27],[.86,2.04,2.73,3.27],[3.41,4.59,2.73,3.27]],12040882),ee.geo(new Re(.62,.05,10.6),10988196,new Et().makeRotationZ(-.95).setPosition(1.26,3.72,0)).box(-.42,u-.05,0,2,.08,10.6,4869968).box(1.38,u-.05,0,.12,.08,10.6,4869968).box(.75,3.93,0,.8,.05,10.6,10988196).box(-.4,3.95,0,1.9,.05,10.6,9277836).box(-1.4,2.8,0,.06,2.4,10.6,8027770);let Zt=9412748,Lt=.58;for(let I of[-1,1]){ee.rod([-.45,2.7,I*4],[.5,2.7,I*4],.72,Zt,28).rod([.5,2.7,I*4],[.56,2.7,I*4],.5,4870736,28).box(-.45,u+.18,I*4,1.9,.36,1.6,6055010).rod([Lt-.05,2.7,I*4],[Lt,2.7,I*4],.14,13222474,16);for(let B=0;B<6;B++){let X=B/6*6.283;ee.rod([.56,2.7+Math.cos(X)*.14,I*4+Math.sin(X)*.14],[.56,2.7+Math.cos(X)*.49,I*4+Math.sin(X)*.49],.03,7963006,6)}}ee.box(-.4,2.65,-2.72,1.9,1.95,.7,10725276).box(Lt-.02,2.7,-2.72,.03,1.6,.56,9343880).box(Lt+.005,2.7,-2.52,.03,.14,.03,2829871).box(Lt+.01,3.3,-2.72,.01,.12,.3,15911466);for(let I=0;I<4;I++)for(let B=0;B<9;B++){let X=u+.35+I*.42,ot=-1.95+B*.42;ee.box(-.1,X,ot,.5,.26,.22,5913124).box(.2,X+.02,ot,.12,.18,.16,3093301).box(.24,X+.15,ot,.05,.03,.3,12088115)}for(let I=0;I<4;I++)ee.rod([.34,u+.2+I*.42,-2.1],[.34,u+.2+I*.42,1.8],.018,12088115,6);{let I=new Et().makeRotationZ(.42).setPosition(-.3,3.72,-.1);ee.geo(new Re(1.7,.05,4.2),10133658,I)}ee.rod([-.3,2.35,2.35],[-.3,2.35,2.95],.3,4876876,18).rod([.15,u+.5,2.3],[.15,u+.5,3],.2,4876876,18).box(-.2,u+.12,2.65,1.3,.24,.8,4869712);for(let[I,B]of[[.3,2.9],[.42,3.05],[.36,3.2]])ee.rod([I,B,2.2],[I,B,5.1],.022,I>.4?12854813:10133664,8);for(let I of[3.42,3.5])ee.rod([1.33,I,-5.1],[1.33,I,5.1],.02,7370357,8);for(let I of[-4.9,-2.3,2.1,4.9])ee.box(Lt,2.8,I,.05,2.2,.05,6120289);let me=new Vt;for(let I of[-3.6,0,3.6])me.box(1,3.88,I,.12,.04,.7,16774360);m.add(new xt(ee.build(),f),new xt(me.build(),new Se({vertexColors:!0})));let Ft=document.createElement("canvas");Ft.width=Ft.height=64;let U=Ft.getContext("2d");U.strokeStyle="#6f7674",U.lineWidth=5,U.beginPath(),U.moveTo(0,0),U.lineTo(64,64),U.moveTo(64,0),U.lineTo(0,64),U.stroke();let C=new Te(Ft);C.wrapS=C.wrapT=bn,C.repeat.set(62,32),C.colorSpace=pe;let Q=new xt(new Me(4.4,2.2),new ie({map:C,alphaTest:.4,side:Le,roughness:.6}));Q.rotation.y=Math.PI/2,Q.position.set(Lt,2.78,-.1),m.add(Q);let ut=document.createElement("canvas");ut.width=256,ut.height=128;let ft=ut.getContext("2d");ft.fillStyle="#f2ca2a",ft.fillRect(0,0,256,128),ft.fillStyle="#151515",ft.font="700 30px Arial",ft.textAlign="center",ft.fillText("VYSOK\xC9 NAP\xC4TIE",128,54),ft.font="700 22px Arial",ft.fillText("3 000 V / 25 000 V",128,94);let lt=new Te(ut);lt.colorSpace=pe;let Gt=new xt(new Me(.5,.25),new ie({map:lt}));Gt.rotation.y=Math.PI/2,Gt.position.set(Lt+.012,3.05,.5),m.add(Gt);let wt=document.createElement("canvas");wt.width=512,wt.height=160;let At=wt.getContext("2d");At.fillStyle="#1f7a45",At.fillRect(0,0,512,160),At.strokeStyle="#ffffff",At.lineWidth=8,At.strokeRect(10,10,492,140),At.fillStyle="#ffffff",At.font="700 62px Arial",At.textAlign="center",At.textBaseline="middle",At.fillText("DO VLAKU \u25B2",256,84);let he=new Te(wt);he.colorSpace=pe;let yt=new xt(new Me(.72,.225),new Se({map:he}));yt.rotation.y=Math.PI,yt.position.set(.35,3.62,6.75),m.add(yt);let Dt=yt.clone();Dt.position.set(.96,3.74,5.2),Dt.scale.setScalar(.8),m.add(Dt),t.add(m);let Yt=new Vi(16777215,9406330,1.1),Kt=new Gi(16777215,1),kt=[-6.3,-2.4,2.4,6.3].map(I=>{let B=new to(16769720,0,5.5,1.3);return B.position.set(Math.abs(I)>5?0:.95,3.75,I),i.add(B),B});i.add(Yt,Kt);let ce=new to(16758888,0,1.1,1.2);i.add(ce);let ct=Ut.getContext("2d"),le=1,Y=0,Rt="",it=(I,B,X=0)=>{let ot=parseInt(I.slice(1),16),et=ot>>16,b=ot>>8&255,D=ot&255;return`rgb(${Math.min(255,et*(B+X))|0},${Math.min(255,b*(B+X*.8))|0},${Math.min(255,D*(B+X*.5))|0})`},nt=I=>it(I,le),bt=I=>it(I,le,Y*.62),gt=(I,B,X,ot,et,b="left",D=700)=>{ct.font=`${D} ${ot}px Arial`,ct.fillStyle=et,ct.textAlign=b,ct.fillText(I,B,X)},Nt=(I,B,X,ot,et,b=6)=>{ct.fillStyle=et,ct.beginPath(),ct.roundRect(I,B,X,ot,b),ct.fill()},ne=(I,B,X,ot)=>{ct.fillStyle=ot,ct.beginPath(),ct.arc(I,B,X,0,7),ct.fill()},de=(I,B,X,ot,et,b)=>{ct.strokeStyle=b,ct.lineWidth=et,ct.beginPath(),ct.moveTo(I,B),ct.lineTo(X,ot),ct.stroke()},xe=(I,B,X)=>{if(Y<.02)return;let ot=ct.createRadialGradient(I,B,X*.5,I,B,X*1.5);ot.addColorStop(0,`rgba(255,190,110,${.26*Y})`),ot.addColorStop(1,"rgba(255,170,90,0)"),ct.fillStyle=ot,ct.fillRect(I-X*1.5,B-X*1.5,X*3,X*3)},on=(I,B,X)=>{if(Y<.02)return;let ot=ct.createRadialGradient(I,B-X*.5,X*.2,I,B,X*1.35);ot.addColorStop(0,"rgba(0,0,0,0)"),ot.addColorStop(1,`rgba(20,8,0,${.5*Y})`),ct.fillStyle=ot,ct.fillRect(I-X,B-X,X*2,X*2)},Cn=(I,B,X,ot,et,b,D)=>{xe(I+X/2,B+X/2,X*.7),Nt(I-5,B-5,X+10,X+10,nt("#0a0b0b"),3),Nt(I,B,X,X,bt("#f1efe4"),2);let N=I+X*.46,V=B+X*.58,F=dt=>(-215+200*dt)*Math.PI/180,st=bt("#23251f");ct.save(),ct.beginPath(),ct.rect(I,B,X,X),ct.clip(),ct.strokeStyle=bt("#4d8a55"),ct.lineWidth=2,ct.beginPath(),ct.arc(N,V,X*.46,F(.28),F(.75)),ct.stroke();for(let dt=0;dt<=20;dt++){let _t=F(dt/20),Ct=X*.44,St=dt%5?X*.39:X*.34;de(N+Math.cos(_t)*Ct,V+Math.sin(_t)*Ct,N+Math.cos(_t)*St,V+Math.sin(_t)*St,dt%5?1.2:2.4,st),dt%5||gt(String(Math.round(et*dt/20*10)/10),N+Math.cos(_t)*X*.25,V+Math.sin(_t)*X*.25,10,st,"center",600)}gt(b,N+X*.28,V+X*.28,15,st,"center"),gt(D,I+X*.12,B+X*.92,7,st,"left",500);let ht=F(Math.min(1.02,Math.max(0,ot/et)));de(N-Math.cos(ht)*X*.1,V-Math.sin(ht)*X*.1,N+Math.cos(ht)*X*.42,V+Math.sin(ht)*X*.42,2.6,bt("#141514")),ne(N,V,6.5,bt("#202220")),ne(N,V,2.5,bt("#8a8c84")),ct.restore(),on(I+X/2,B+X/2,X/2)},br=(I,B,X)=>{xe(I+29,B+30,34),Nt(I-2,B-2,62,74,nt("#8c9091"),3),Nt(I,B,58,44,bt("#efede3"),2),Nt(I,B+44,58,26,bt("#b9bcb9"),2);let ot=V=>(-150+120*V)*Math.PI/180,et=I+29,b=B+42,D=bt("#222222");ct.save(),ct.beginPath(),ct.rect(I,B,58,44),ct.clip();for(let V=0;V<=10;V++){let F=ot(V/10);de(et+Math.cos(F)*31,b+Math.sin(F)*31,et+Math.cos(F)*(V%5?26:22),b+Math.sin(F)*(V%5?26:22),V%5?1:2,D)}let N=ot(X);de(et,b,et+Math.cos(N)*28,b+Math.sin(N)*28,2,D),ct.restore(),ne(et,B+56,5,nt("#111111"))},Er=(I,B,X,ot,et)=>{xe(I,B,X),ne(I,B,X+6,nt("#1b1d1e")),ne(I,B,X+3,nt("#8a8f90")),ne(I,B,X,bt("#f0eee3"));let b=N=>(-225+270*Math.min(1,Math.max(0,N/et)))*Math.PI/180,D=bt("#202020");for(let N=0;N<=et*5;N++){let V=b(N/5),F=N%10?N%5?.88:.83:.76;de(I+Math.cos(V)*X*.95,B+Math.sin(V)*X*.95,I+Math.cos(V)*X*F,B+Math.sin(V)*X*F,N%5?.9:2,D),N%10||gt(String(N/5),I+Math.cos(V)*X*.58,B+Math.sin(V)*X*.58,13,D,"center")}gt("bar",I,B+X*.62,11,D,"center"),ot.forEach((N,V)=>{let F=b(N);de(I-Math.cos(F)*X*.2,B-Math.sin(F)*X*.2,I+Math.cos(F)*X*.86,B+Math.sin(F)*X*.86,3,bt(V?"#b02818":"#111111"))}),ne(I,B,5,D),on(I,B,X)},Qn=(I,B)=>{ne(I,B,4.5,nt("#a09a90")),de(I-3,B-2,I+3,B+2,1.5,nt("#2b2d2e"))},Ai=(I,B,X,ot)=>{Nt(B-ot/2,X-8,ot,16,nt("#101112"),2),ct.strokeStyle=nt("#9ea3a3"),ct.lineWidth=1,ct.strokeRect(B-ot/2,X-8,ot,16),gt(I,B,X+1,9,bt("#e8e8e0"),"center",600)},_o=(I,B,X,ot,et)=>{let b=.55+.45*le,D=qt=>it(qt,b),N=D("#dfe6ea"),V=D("#8fa3b0"),F=D("#e8c53a"),st=D("#e8402c"),ht=Math.max(0,et.lim||0);Nt(I,B,X,ot,D("#06203c"),2),ct.strokeStyle=D("#1d4468"),ct.lineWidth=1.5;for(let qt of[44,196])de(I+qt,B,I+qt,B+164,1.2,D("#1d4468"));de(I,B+164,I+X,B+164,1.2,D("#1d4468")),de(I,B+24,I+44,B+24,1.2,D("#1d4468"));let dt=I+120,_t=B+86,Ct=70,St=qt=>(-234+288*Math.min(1,Math.max(0,qt/180)))*Math.PI/180;ct.lineCap="butt",ct.lineWidth=6,ct.strokeStyle=D("#6f8391"),ct.beginPath(),ct.arc(dt,_t,Ct+5,St(0),St(ht)),ct.stroke(),et.v>ht+1&&(ct.strokeStyle=et.over?st:D("#f08a24"),ct.lineWidth=9,ct.beginPath(),ct.arc(dt,_t,Ct+5,St(ht),St(et.v)),ct.stroke());{let qt=St(ht);de(dt+Math.cos(qt)*(Ct-8),_t+Math.sin(qt)*(Ct-8),dt+Math.cos(qt)*(Ct+9),_t+Math.sin(qt)*(Ct+9),5,N)}for(let qt=0;qt<=180;qt+=5){let jt=St(qt),Ot=qt%20===0;de(dt+Math.cos(jt)*Ct,_t+Math.sin(jt)*Ct,dt+Math.cos(jt)*(Ct-(Ot?11:qt%10?4:7)),_t+Math.sin(jt)*(Ct-(Ot?11:qt%10?4:7)),Ot?2.2:1,N),Ot&&gt(String(qt),dt+Math.cos(jt)*(Ct-21),_t+Math.sin(jt)*(Ct-21),11,N,"center",600)}let pt=et.over?st:et.v>ht+1?D("#f08a24"):N,$t=St(et.v);de(dt,_t,dt+Math.cos($t)*36,_t+Math.sin($t)*36,8,pt),de(dt+Math.cos($t)*34,_t+Math.sin($t)*34,dt+Math.cos($t)*(Ct-7),_t+Math.sin($t)*(Ct-7),3,pt),ne(dt,_t,19,pt),gt(String(Math.round(et.v)),dt,_t+1,20,pt===N?"#06203c":"#ffffff","center");let Qt=et.ciel>=0?et.ciel:-1;gt(Qt>=0?Qt>=1e3?(Qt/1e3).toFixed(1).replace(".",",")+" km":Math.round(Qt/10)*10+" m":"",I+22,B+13,10,N,"center",600);for(let qt=0;qt<=10;qt++)de(I+8,B+34+qt*12,I+(qt%5?14:18),B+34+qt*12,1,V);if(Qt>=0){let qt=Math.min(1,Math.log10(1+Qt/100)/Math.log10(26));Nt(I+22,B+34+120*(1-qt),12,120*qt,F,0)}let ue=(qt,jt,Ot,Pn)=>{Nt(I+202,B+jt,56,24,D(Ot),2),gt(qt,I+230,B+jt+13,11,D(Pn),"center")};ue("LS",8,"#153a5e","#dfe6ea"),ue("MIREL",40,"#153a5e","#dfe6ea"),ue(et.dir||"VPRED",72,"#153a5e","#8fe0ae"),ue(et.emerg?"BRZDA":et.brake?"BRZD\xCD":"VO\u013DNO",104,et.emerg?"#a5281d":"#153a5e","#dfe6ea"),ue(et.hv===!1?"HV VYP":"HV ZAP",136,"#153a5e",et.hv===!1?"#f08a24":"#8fe0ae"),gt((et.st||"").slice(0,22)+(et.sd?"  "+et.sd:""),I+8,B+178,12,N,"left",600),gt(et.nl?"R\xFDchlos\u0165 "+et.nl:et.gr||"",I+8,B+195,11,V,"left",500),gt("350 001-4",I+8,B+211,10,V,"left",500),gt(et.time,I+X-8,B+207,18,N,"right")};function Mo(I,B){let X=I.osv===void 0?2:I.osv;B=Math.round(B*20)/20,ce.position.set(...I.sed===1?[-.42,2.8,7.42]:[.42,2.8,-7.42]),ce.intensity=B*X*.12;let ot=[I.time,I.st,Math.round(I.v*2),Math.round(I.kv*30),Math.round(I.i1/8),Math.round(I.pipe*25),Math.round(I.cyl*25),I.power>0,I.brake>0,I.emerg,I.over,I.hv,I.zap,Math.round((I.vzd??8.6)*10),Math.floor((I.km||0)*10),I.lim,I.nl,I.sd,I.dir,I.gr,Math.round((I.ciel??-1)/10),B,X].join();if(ot===Rt)return;Rt=ot,le=1-B*.86,Y=B*[0,.5,.85,1.2][X],ct.setTransform(Wt,0,0,Wt,0,0),ct.textBaseline="middle",ct.fillStyle=nt("#191b1c"),ct.fillRect(0,0,1536,324);for(let b of[474,736,1114,1400])de(b,4,b,320,4,nt("#090a0a")),de(b+3,4,b+3,320,1,nt("#3a3e40"));Nt(6,6,462,212,nt("#0c0d0e"),6),Nt(30,12,414,200,nt("#2b2e30"),4),gt("KAPSCH",372,28,17,bt("#d2a63c")),Nt(46,44,196,66,"#040706",3),ct.strokeStyle=nt("#8d9294"),ct.lineWidth=1,ct.strokeRect(40,38,208,78),ct.save(),ct.beginPath(),ct.rect(48,46,192,62),ct.clip(),gt(I.time+"  350 001-4",56,64,19,"#37c79a","left",600),gt((I.st||"").slice(0,20),56,91,16,"#2fae88","left",600),ct.restore();let et=(b,D,N,V,F,st,ht)=>{Nt(b,D,N,V,it(F,le,Y*.28),2),st&&gt(st,b+N/2,D+V/2+1,10,it(ht,le,Y*.4),"center")};ct.strokeStyle=nt("#c8cccc"),ct.lineWidth=1,ct.strokeRect(42,134,212,66),ct.strokeRect(264,40,88,140),ct.strokeRect(364,40,62,140);for(let b=0;b<8;b++)et(46+b*26,138,23,27,b<4?"#d9822f":"#3a97dc",b<4?["TM","\u25C1","ZN",""][b]:"\u263E","#f6efe0"),et(46+b*26,169,23,27,b===0?"#a3262a":b<4?"#d9822f":"#3a97dc","","#fff");for(let b=0;b<5;b++){for(let D=0;D<3;D++)et(268+D*28,44+b*27,24,23,"#b9b8a4",b<3?String(b*3+D+1):b===3?"*0#"[D]:"",b<3?"#0c8a5c":"#5d6054");for(let D=0;D<2;D++)et(368+D*28,44+b*27,24,23,b===1?"#2fa572":"#b9b8a4",b===1?"EN":"","#0b3a28")}gt("OSVETLENIE PR\xCDSTROJOV",96,308,11,bt("#e8e8e0"),"center",600),br(262,232,I.hv===!1?.42:.62),br(332,232,.72);for(let[b,D,N,V,F,st,ht]of[[494,36,I.kv,4,"TROLEJ. NAP\xC4TIE ~","kV","E\u017D"],[618,36,I.i1,1200,"TRAK. PR\xDAD I","A","E\u017D"],[494,190,I.kv*.98,4,"TROLEJ. NAP\xC4TIE =","kV","E\u017D"],[618,190,I.i1*.98,1200,"TRAK. PR\xDAD II","A","E\u017D"]])Cn(b,D,104,N,V,st,ht),Nt(b+2,D-24,100,15,bt("#dcc63a"),2),gt(F,b+52,D-16,9,"#17191a","center",700);_o(752,46,264,220,I),Nt(1030,14,74,166,nt("#0a0b0c"),3),ct.strokeStyle=nt("#303436"),ct.lineWidth=2,ct.strokeRect(1030,14,74,166),Nt(1038,26,58,40,"#140404",2),gt(String(Math.round(I.lim||0)),1067,47,30,I.over?"#ff5a3a":"#e8331f","center"),ne(1050,92,6,"#3f63ff"),ne(1084,92,6,I.over?"#ffb02a":"#3a2c10"),ne(1050,120,6,I.emerg?"#ff3a28":"#3a1210"),ne(1084,120,6,I.hv===!1?"#3a1210":"#2fd07a"),Ai("VLAKOV\xDD ZAB.",1067,152,66),gt("Rad 350",1067,300,10,nt("#8d9294"),"center",500),Er(1196,88,52,[I.pipe,I.cyl],10),Er(1328,78,52,[I.vzd??8.6],12),Ai("POTRUBIE / VALEC",1196,162,98),Ai("VZDUCHOJEM",1328,152,84),Nt(1156,190,92,104,nt("#0d0e0f"),4),Nt(1166,200,72,84,it("#27331d",Math.max(le,.25),Y*.5),2);{let b=it("#a9c24a",Math.max(le,.4),Y*.4);gt((I.km||0).toFixed(1).replace(".",","),1202,228,20,b,"center"),gt("km",1202,252,12,b,"center"),gt(I.hv===!1?"VYP":"HV",1202,272,11,b,"center")}Ai("JAS",1332,262,44);for(let[b,D,N]of[[1458,82,34],[1436,152,50],[1500,146,40]])Nt(b-N/2,D-6,N,12,nt("#d8cf2c"),1);gt("HV ZAP",1436,153,8,nt("#1a1a1a"),"center"),gt("HV VYP",1500,147,8,nt("#1a1a1a"),"center");for(let[b,D]of[[1440,118],[1498,112]])ne(b,D,20,nt("#b0b4b4"));ne(1440,118,15,I.hv===!1?nt("#1f6a40"):it("#2fc274",Math.max(le,.45),Y*.3)),ne(1498,112,15,I.hv===!1||I.emerg?it("#f0444c",Math.max(le,.8)):nt("#a8303a"));for(let[b,D]of[[1430,186],[1510,184],[1428,268],[1508,262]])ne(b,D,4,nt("#c9cdcd"));for(let[b,D]of[[1506,206],[1500,244]])ne(b,D,5,nt("#d8cf2c"));for(let b of[484,728,746,1022,1106,1124,1392,1412,1526])for(let D of[8,316])Qn(b,D);for(let b of[14,460])Qn(b,228);if(I.zap===!1){let b=nt("#07090b");Nt(752,46,264,220,b,2),Nt(48,46,192,62,b,2),Nt(1038,26,58,40,b,2),Nt(1166,200,72,84,b,2);for(let[D,N]of[[1050,92],[1084,92],[1050,120],[1084,120]])ne(D,N,6,nt("#1c2022"))}oe.needsUpdate=!0}let Es=[[-1.2,1.2,-6.72,-5.4],[.74,1.16,-5.6,-4.9],[.74,1.2,-5,5],[.74,1.16,4.9,5.6],[-1.2,1.2,5.4,6.72]],Sr=[{x:.62,z:-6.42,yaw:0},{x:-.62,z:6.42,yaw:Math.PI}];return{scene:i,sklo:_,znaky:[yt,Dt],panel:Mo,levers:d,prvky:$,gomb:rt,hemi:Yt,sun:Kt,lamp:kt,seats:Sr,can:(I,B)=>Es.some(X=>I>=X[0]&&I<=X[1]&&B>=X[2]&&B<=X[3])&&!Sr.some(X=>Math.hypot(I-X.x,B-(X.z+Math.sign(-X.z)*.12))<.36)&&!(Math.hypot(I+.75,B+6.05)<.4),eyeSit:3.08,eyeStand:u+1.68,standAt:[{x:.02,z:-6.3},{x:-.02,z:6.3}]}}var k2=[{id:"hlavna",nazov:"Skri\u0148a",diely:[eo,11014166,10293269,8129809]},{id:"pas",nazov:"P\xE1s a dvere",diely:[yi]},{id:"kabina",nazov:"Kab\xEDny",diely:[Na]},{id:"ram",nazov:"R\xE1m",diely:[no,4936021]},{id:"strecha",nazov:"Strecha",diely:[Uh,10726318]},{id:"podvozok",nazov:"Podvozky",diely:[4869970]},{id:"doplnky",nazov:"Zbera\u010De",diely:[ar]}],N2=[{druh:"riadenie",prvok:"kluc",nazov:"Odomkni riadenie",popis:"Oto\u010D k\u013E\xFA\u010Dom v z\xE1mku riadenia v\u013Eavo na pulte. Zapne sa bat\xE9ria, termin\xE1l a obrazovka ETCS.",cas:2.2},{druh:"zberac",prvok:"zberac",nazov:"Zdvihni zbera\u010D",popis:"Prep\xEDna\u010Dom zbera\u010Da v\u013Eavo na pulte ho zdvihni na trolej. Voltmeter uk\xE1\u017Ee 3 kV."},{druh:"vysielacka",prvok:"vysiel",nazov:"Ohl\xE1s sa v\xFDpravcovi",popis:"Tla\u010Didlom vysiela\u010Dky (alebo T) sa ohl\xE1s a po\u017Eiadaj o povolenie na jazdu."},{druh:"navestidlo",nazov:"Po\u010Dkaj na n\xE1vestidlo",popis:"V\xFDpravca stavia vlakov\xFA cestu, na n\xE1vestidle sa rozsvieti zelen\xE1.",cas:3},{druh:"hv",prvok:"hvzap",nazov:"Zapni hlavn\xFD vyp\xEDna\u010D",popis:"Zelen\xE9 tla\u010Didlo HV ZAP vpravo na paneli pripoj\xED ru\u0161e\u0148 na nap\xE4tie z troleje.",cas:1.5},{druh:"kompresor",prvok:"kompresor",nazov:"Zapni kompresor",popis:"Po\u010Dkaj, k\xFDm hlavn\xFD vzduchojem dosiahne 8,5 baru. Sleduj prav\xFD manometer.",cas:9},{druh:"ventil",prvok:"ventil",nazov:"Zapni ventil\xE1tory motorov",popis:"Chladia trak\u010Dn\xE9 motory a odporn\xEDky, bez nich sa nesmie jazdi\u0165.",cas:2.5},{druh:"svetla",prvok:"svetla",nazov:"Zapni reflektory",popis:"Prep\xEDna\u010D svetiel v\u013Eavo na pulte alebo kl\xE1ves A.",cas:.6},{druh:"brzda",prvok:"brzda",nazov:"Sk\xFA\u0161ka brzdy",popis:"Zabrzdi aspo\u0148 na 5 (Q alebo brzdi\u010D vpravo) a po\u010Dkaj na 2 bary v brzdovom valci."},{druh:"smer",prvok:"smer",nazov:"Smer vpred",popis:"\u013Dav\xFA p\xE1ku smeru prestav do polohy vpred (alebo R).",cas:.6},{druh:"odchod",prvok:"tah",nazov:"Odbrzdi a rozbehni sa",popis:"Skontroluj zelen\xFA, odbrzdi (E) a oran\u017Eovou p\xE1kou pridaj \u0165ah (W)."}],ju={start:N2,tlak:8.5,id:"350",nazov:"Rad 350 \u201EGorila\u201C",popis:"Elektrick\xFD ru\u0161e\u0148, 4 000 kW, 160 km/h",spec:Ku,farby:k2,exterier:z2,interier:U2};var io=[ju];var wn={len:24.5,bogie:8.6,wheel:.46,mass:41e3,brake:43e3},at=1.25,qe=1.41,Je=1.34,Ce=11.95,Ba=3.46,Ha=1.86,F2=2.06,O2=2.98,Fe=i=>(i-4.5)*Ha,Gn=11736347,_i=15787724,B2=8817550,Vn=2369578,Oa=1316118,Ue=12172731,Wn=(i=0,t=9,e=1.36,n=F2,s=O2)=>{let r=[];for(let o=i;o<=t;o++)r.push([Fe(o)-e/2,Fe(o)+e/2,n,s]);return r},tf=()=>[-1,1].map(i=>[i*11.2-.23,i*11.2+.23,2.12,2.95]);function ef(i,t,e,n,s,r,o){let a=[n,s];for(let l of o)a.push(l[0],l[1]);a.sort((l,c)=>l-c);for(let l=1;l<a.length;l++){let c=a[l-1],h=a[l];if(h-c<1e-4)continue;let u=o.find(f=>(c+h)/2>f[0]&&(c+h)/2<f[1]);for(let[f,d,m]of r)for(let[g,x]of u?[[f,Math.min(d,u[2])],[Math.max(f,u[3]),d]]:[[f,d]])if(x-g>1e-4){let p=[[t,g,h],[t,g,c],[t,x,c],[t,x,h]];i.quad(...e>0?p:p.reverse(),m)}}}var kh=(i,t,[e,n,s,r],o,a,l,c)=>{let h=(e+n)/2,u=(s+r)/2;i.box(t*o,s,h,l,a,n-e+a,c).box(t*o,r,h,l,a,n-e+a,c).box(t*o,u,e,l,r-s,a,c).box(t*o,u,n,l,r-s,a,c)};function cr({L:i,P:t,pas:e,batoz:n}){let s=new Vt,r=new Vt,o=12,a=[],l=e||[[.96,1.92,Gn],[1.92,3.12,_i],[3.12,3.34,Gn]];for(let c=0;c<=o;c++){let h=c/o*Math.PI;a.push([Math.sign(Math.cos(h))*Math.abs(Math.cos(h))**.62*qe,3.34+Math.sin(h)**.72*.7])}for(let c=0;c<o;c++){let[h,u]=a[c],[f,d]=a[c+1];s.quad([h,u,Ce],[h,u,-Ce],[f,d,-Ce],[f,d,Ce],c===0||c===o-1?7304568:B2)}for(let[c,h]of[[-1,i],[1,t]]){let u=[...h,...tf()];ef(s,c*qe,c,-Ce,Ce,l,u);for(let f of u){kh(s,c,f,qe,.045,.04,Ue);let d=c*(qe-.012),m=[[d,f[2],f[1]],[d,f[2],f[0]],[d,f[3],f[0]],[d,f[3],f[1]]];r.quad(...c>0?m:m.reverse(),1780272),f[1]-f[0]>1&&s.box(c*qe,f[3]-.26,(f[0]+f[1])/2,.03,.025,f[1]-f[0],Ue)}for(let f of[-1,1]){let d=f*11.2;for(let m of[-.41,.41])s.box(c*qe,2.18,d+m,.02,2,.018,Vn);s.box(c*qe,3.17,d,.02,.018,.82,Vn);for(let m of[-.52,.52])s.rod([c*1.46,1.45,d+m],[c*1.46,2.75,d+m],.015,Ue);s.box(c*1.43,2.02,d-.28,.04,.03,.12,Ue);for(let[m,g]of[[.5,1.36],[.82,1.32]])s.box(c*g,m,d,.26,.035,.76,Vn);s.box(c*1.25,.72,d-.38,.1,.5,.02,Vn).box(c*1.25,.72,d+.38,.1,.5,.02,Vn),s.box(c*(qe+.004),2.5,f*9.95,.01,.62,.5,13095122),kh(s,c,[f*9.95-.25,f*9.95+.25,2.19,2.81],qe,.035,.03,Ue)}s.box(c*(qe+.004),1.92,0,.012,.025,2*Ce,14201946).box(c*1.36,.93,0,.1,.1,2*Ce,Vn)}if(n)for(let c of[-1,1]){s.box(c*(qe+.02),2.16,n,.05,2.1,1.9,14472122);for(let h=-4;h<=4;h++)s.box(c*(qe+.05),2.16,n+h*.21,.015,2,.03,12169625);s.box(c*(qe+.05),3.24,n-.6,.05,.05,3.4,Vn).box(c*(qe+.05),2.1,n+.8,.05,.3,.04,Ue)}for(let c of[-1,1]){let h=[0,2.2,c*Ce],u=[[qe,.96],[qe,3.34],...a,[-qe,3.34],[-qe,.96]];for(let f=0;f<u.length;f++){let d=u[f],m=u[(f+1)%u.length],g=[h,[d[0],d[1],c*Ce],[m[0],m[1],c*Ce]];s.tri(...c>0?g:[g[0],g[2],g[1]],9310486)}s.box(0,2.32,c*(Ce+.005),.86,2.02,.03,4936020).box(0,2.6,c*(Ce+.025),.42,.8,.02,1185819);for(let f of[-1,1])s.rod([f*.56,1.3,c*(Ce+.17)],[f*.56,3.3,c*(Ce+.17)],.15,Oa,12),s.rod([f*.875,1.05,c*(Ce-.1)],[f*.875,1.05,c*12.18],.09,Vn,12).rod([f*.875,1.05,c*12.18],[f*.875,1.05,c*12.24],.24,3883075,18),s.box(f*1.2,1.45,c*(Ce+.02),.16,.16,.05,7998476);s.rod([-.56,3.38,c*(Ce+.17)],[.56,3.38,c*(Ce+.17)],.15,Oa,12).rod([0,1,c*Ce],[0,.95,c*12.34],.05,Vn,8).rod([0,1,c*12.3],[0,.6,c*12.26],.04,Vn,8);for(let f of[-.38,.38])s.rod([f,.98,c*12],[f*.9,.62,c*12.2],.028,Oa,6)}s.quad([-1.36,.96,-Ce],[1.36,.96,-Ce],[1.36,.96,Ce],[-1.36,.96,Ce],Vn);for(let[c,h,u,f,d,m]of[[-.85,-3.2,.7,.5,2.2,3817282],[.85,-2.6,.7,.45,1.5,3356730],[.8,1.1,.75,.5,2,3817282],[-.85,1.6,.7,.4,1.6,3027765]])s.box(c,.93-f/2,h,u,f,d,m);s.rod([0,.62,3.2],[0,.62,5.2],.2,4870227,14).rod([-.4,.55,-5.2],[-.4,.55,-4.4],.17,4870227,14);for(let c of[-9.9,-5,0,5,9.9])s.box(0,4.06,c,.5,.1,.42,7304568);return{telo:s.build(),sklo:r.build()}}var Fa=null,Qu=[.75,.5].map(i=>new ie({vertexColors:!0,roughness:i,metalness:.25}));function so(){if(!Fa){let e=new Vt,n=new Vt,s=3949125;for(let r of[-1,1]){e.box(r*1,.6,0,.13,.17,3.3,s).box(r*1,.45,0,.17,.2,.9,s);for(let o of[-1.3,1.3]){e.box(r*1.03,.46,o,.2,.25,.3,2961972).rod([r*1.12,.46,o],[r*1.16,.46,o],.1,9080721,12);for(let a of[-.27,.27])for(let l=0;l<4;l++)e.rod([r*1.03,.46+l*.05,o+a],[r*1.03,.49+l*.05,o+a],.07,l%2?7830912:5593950,8)}for(let o=0;o<6;o++)e.rod([r*1.03,.42+o*.075,0],[r*1.03,.465+o*.075,0],.13,o%2?8357256:5922915,12)}e.box(0,.62,0,2,.2,.5,s);for(let r of[-1.62,1.62])e.box(0,.6,r,2,.12,.1,s);for(let r of[-1,1])n.rod([r*.69,0,0],[r*.82,0,0],.46,8815228,28).rod([r*.675,0,0],[r*.69,0,0],.488,10132896,28).rod([r*.82,0,0],[r*.825,0,0],.38,3814963,24).rod([r*.825,0,0],[r*.86,0,0],.12,7170146,12);n.rod([-.7,0,0],[.7,0,0],.08,4867393,8);for(let r of[-.3,.3])n.rod([r-.05,0,0],[r+.05,0,0],.3,9409169,20);Fa=[e.build(),n.build()]}let i=new re,t=new xt(Fa[0],Qu[0]);return t.castShadow=!0,i.add(t),i.userData.wheels=[-1.3,1.3].map(e=>{let n=new xt(Fa[1],Qu[1]);return n.position.set(0,.46,e),n.castShadow=!0,i.add(n),n}),i}function lr({L:i,P:t,zad:e,steny:n=14867659,spodok:s=10259310,podlaha:r=5988194,koberec:o=7023150,zaves:a=10104618}){let l=new Vt,c=Ce-.04;l.quad([-Je,at,c],[Je,at,c],[Je,at,-c],[-Je,at,-c],r),o&&l.box(o[1]??0,at+.004,0,.56,.008,18.5,o[0]??o);let h=[[-Je,3.2],[-1.12,3.4],[-.6,Ba],[.6,Ba],[1.12,3.4],[Je,3.2]];for(let u=1;u<h.length;u++)l.quad([h[u-1][0],h[u-1][1],-c],[h[u][0],h[u][1],-c],[h[u][0],h[u][1],c],[h[u-1][0],h[u-1][1],c],15723746);for(let[u,f]of[[-1,i],[1,t]]){let d=[...f,...tf()];ef(l,u*Je,-u,-c,c,[[at,1.9,s],[1.9,3.2,n]],d);for(let m of d)if(kh(l,u,m,1.372,.03,.075,Oa),m[1]-m[0]>1){if(l.box(u*(Je-.03),m[2]-.02,(m[0]+m[1])/2,.09,.03,m[1]-m[0]+.1,Ue),a)for(let g of[0,1])for(let x=0;x<4;x++)l.box(u*(Je-.035-x%2*.012),(m[2]+m[3])/2+.03,m[g]+(g?-1:1)*(.02+x*.035),.012,m[3]-m[2]+.1,.036,x%2?a:new Bt(a).multiplyScalar(.8).getHex());l.rod([u*(Je-.04),m[3]+.09,m[0]-.05],[u*(Je-.04),m[3]+.09,m[1]+.05],.009,Ue)}l.box(u*(Je-.02),at+.09,0,.05,.16,18.6,4869455)}return[-1,1].forEach((u,f)=>{let[d,m]=e[f],g=9.35,x=10.55,p=u*(g+x)/2;for(let v of[-1,1])l.box(v*.88,2.35,u*(c-.02),.94,2.24,.03,14275780).box(v*.43,2.27,u*(c-.03),.05,2.08,.06,9410197).box(v*.46,2.27,u*12.13,.05,2.1,.4,1908513).box(v*.445,2.27,u*12.02,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.14,.05,2.06,.03,3422266).box(v*.445,2.27,u*12.26,.05,2.06,.03,3422266);l.box(0,3.38,u*(c-.02),.9,.18,.03,14275780).box(0,3.29,u*(c-.03),.9,.05,.06,9410197).box(0,3.33,u*12.13,.96,.06,.4,1908513).box(0,at-.02,u*12.1,.92,.05,.46,7172981);for(let v=0;v<5;v++)l.box(0,at+.008,u*(11.95+v*.075),.8,.006,.02,9278614);for(let[v,_]of[[-Je,d],[m,Je]]){if(_-v<.1)continue;l.box((v+_)/2,2.34,p,_-v,2.2,x-g,14275263);let y=v<-1?_+.008:v-.008,T=v<-1?1:-1;l.box(y,2.25,p,.014,1.95,.62,12166527).box(y+T*.02,2.2,p-.22,.03,.03,.1,Ue).box(y+T*.006,2.95,p,.012,.14,.2,2382246)}for(let v of[g,x]){l.box((Math.max(-Je,d)+Math.min(Je,m))/2,3.38,u*v,m-d,.12,.05,9410197);for(let _ of[d,m])Math.abs(_)<1.3&&l.box(_,2.3,u*v,.04,2.1,.07,9410197)}for(let v of[-1,1])l.box(v*(Je-.02),2,u*11.2,.04,.03,.14,Ue).box(v*1.05,at+.006,u*11.2,.5,.012,.7,3882817);l.box(-.9,1.75,u*(c-.14),.4,.9,.2,8357766),l.rod([1.1,1.5,u*(c-.1)],[1.1,1.95,u*(c-.1)],.07,12854813,12)}),l}function nf(i){let t=new Vt,e=10199972,n=2.04,s=at+n/2;t.box(0,at+.42,0,i,.84,.028,e).box(0,at+.42,.016,i-.2,.6,.006,8818319).box(0,at+.42,-.016,i-.2,.6,.006,8818319).box(0,at+n-.09,0,i,.18,.028,e);for(let r of[-1,1])t.box(r*(i/2-.06),s,0,.12,n,.028,e).box(r*(i/2-.125),at+1.35,0,.014,1.02,.034,2500907);t.box(0,at+.85,0,i-.24,.014,.034,2500907).box(0,at+n-.19,0,i-.24,.014,.034,2500907);for(let r of[-1,1])t.box(i/2-.07,at+1,r*.03,.03,.26,.03,Ue);return t.build()}function hr(i,t=-9,e=9){let n=new Vt;for(let s of i)for(let r=t;r<=e+.01;r+=1.86)n.box(s,Ba-.03,r,.14,.03,1.2,16774102);for(let s of[-1,1])n.box(0,Ba-.03,s*11.2,.3,.03,.3,16774102);return n.build()}function Va(i,t,e,n,s,r=.47,o=!0){let a=new Bt(s).multiplyScalar(.78).getHex();if(i.box(t,at+.4,e+n*.02,r,.13,.47,s).box(t,at+.29,e,r-.04,.1,.42,3356730).box(t,at+.8,e-n*.25,r,.74,.1,s,0,-n*.13).box(t,at+1.2,e-n*.29,r*.72,.16,.09,a,0,-n*.13).box(t,at+1.22,e-n*.245,r*.66,.13,.01,15525850,0,-n*.13).box(t,at+.12,e-n*.05,.08,.24,.3,5593435),o)for(let l of[-1,1])i.box(t+l*(r/2+.005),at+.64,e+n*.02,.035,.04,.34,2500907)}function sf(i,t,e,n,s,r=.6,o=[8006180,2903920,3626298,3354670,9071162,5922662]){let a=t*1.1;for(let l of[-.16,-.05,.06,.17])i.rod([a+l,3.06,e],[a+l,3.06,n],.01,Ue,5);for(let l=e;l<=n+.01;l+=(n-e)/Math.max(1,Math.round((n-e)/1.86)))i.box(a,3.05,l,.46,.03,.025,8225669);for(let l=e+.35;l<n-.3;l+=.62)if(s()<r){let c=.17+s()*.08,h=o[s()*o.length|0];i.box(a,3.07+c/2,l,.32,c,.38+s()*.16,h,(s()-.5)*.2),i.box(a-t*.165,3.07+c*.6,l,.015,.02,.12,1381653)}}var rf=[15251606,14460547,15779494,13209450,14921868,11039053],of=[2759700,4861984,7031340,11569744,1446415,10131088,8010268],af=[3099243,9187119,4153157,13222836,4472892,12024372,6965874,2783878,14276303,8007498,5529706],cf=[2371658,2829102,4997688,3820131,7038038];var Tn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},H2=new Bn(1,12,9),V2=new Bn(1,7,5),ye=(i,t,e,n,s,r,o,a,l,c)=>i.geo(c?V2:H2,l,new Et().makeScale(r,o,a).setPosition(e,n,s).premultiply(t)),nn=(i,t,e,n,s,r,o,a=8)=>{let l=new O(...e),c=new O(...n),h=c.clone().sub(l),u=h.length();i.geo(new ze(r,s,u,a,1),o,new Et().compose(l.add(c).multiplyScalar(.5),new ke().setFromUnitVectors(new O(0,1,0),h.normalize()),new O(1,1,1)).premultiply(t))},Ke=(i,t,e,n,s,r,o,a,l,c=0)=>i.geo(new Re(r,o,a),l,new Et().makeRotationX(c).setPosition(e,n,s).premultiply(t));function Ga(i,t,e,n,s){nn(i,t,[0,e-.13,n+.01],[0,e-.02,n],.052,.048,s.plet),ye(i,t,0,e+.075,n-.005,.078,.108,.094,s.plet),ye(i,t,0,e+.065,n-.1,.013,.021,.017,s.plet,1);for(let r of[-1,1])ye(i,t,r*.03,e+.09,n-.09,.012,.0085,.008,16052714,1),ye(i,t,r*.03,e+.09,n-.0965,.0055,.0062,.004,2759956,1),Ke(i,t,r*.031,e+.108,n-.092,.027,.005,.008,s.vlasy),ye(i,t,r*.078,e+.075,n+.005,.011,.026,.016,s.plet,1);if(Ke(i,t,0,e+.024,n-.089,.036,.007,.008,s.zena?11552063:10246730),s.ciapka&&(i.geo(new ze(.118,.092,.06,18),s.ciapka,new Et().makeRotationX(.06).setPosition(0,e+.165,n).premultiply(t)),nn(i,t,[0,e+.128,n],[0,e+.145,n],.094,.094,11017244,18),Ke(i,t,0,e+.125,n-.115,.13,.008,.07,1184274,.25),ye(i,t,0,e+.165,n-.1,.016,.018,.008,14266954,1)),!s.plesaty&&(ye(i,t,0,e+.115,n+.016,.086,s.ciapka?.06:.088,.094,s.vlasy),s.zena)){ye(i,t,0,e+.02,n+.052,.082,.13,.055,s.vlasy);for(let r of[-1,1])ye(i,t,r*.074,e+.03,n+.02,.022,.1,.045,s.vlasy,1)}if(s.okuliare)for(let r of[-1,1])i.geo(new tr(.019,.0028,5,14),1447446,new Et().makeTranslation(r*.031,e+.09,n-.103).premultiply(t));if(s.sluch)for(let r of[-1,1])ye(i,t,r*.088,e+.075,n+.005,.02,.036,.032,1776413,1)}var Nh=i=>{let t=i()<.5;return{zena:t,plet:rf[i()*rf.length|0],vlasy:of[i()*of.length|0],hore:af[i()*af.length|0],dole:cf[i()*cf.length|0],topanky:i()<.6?1841689:13815752,plesaty:!t&&i()<.14,okuliare:i()<.25,sluch:i()<.15,m:.93+i()*.13}},ur=class{constructor(t){this.b=new Vt,this.pa=[],this.r=Tn(t),this.n=0}fix(t,e){for(;this.pa.length*3<this.b.p.length*4;)this.pa.push(t.x,t.y,t.z,e)}sedi(t,e,n,s,r){let{b:o,r:a}=this,l=Nh(a),c=l.m,h=new Et().makeRotationY(s+(a()-.5)*.12).scale(new O(c,c,c)).setPosition(t,e+.47*(1-c),n),u=.05+a()*.06;r=r||["nic","mobil","kniha","nic","mobil","notes","kava"][a()*7|0],this.n++,ye(o,h,0,.56,.08,.175,.115,.16,l.dole),ye(o,h,0,.77,.1+u*.4,.165,.27,.115,l.hore),ye(o,h,0,.95,.1+u,.195,.1,.1,l.hore),!l.zena&&a()<.4&&Ke(o,h,0,.9,0+u,.07,.2,.02,15328990,.12);for(let m of[-1,1]){let g=.075+a()*.06;nn(o,h,[m*.085,.55,.03],[m*g*1.1,.55,-.4],.085,.062,l.dole,9),ye(o,h,m*g*1.1,.55,-.4,.063,.063,.063,l.dole,1),nn(o,h,[m*g*1.1,.54,-.41],[m*g,.09,-.36],.058,.043,l.dole),ye(o,h,m*g,.045,-.41,.045,.045,.125,l.topanky,1)}if({nic:[[-.07,.65,-.17],[.07,.66,-.19]],mobil:[[-.09,.66,-.16],[.06,.8,-.26]],kniha:[[-.09,.76,-.27],[.09,.76,-.27]],notes:[[-.09,.68,-.3],[.09,.68,-.3]],kava:[[-.09,.65,-.16],[.12,.83,-.26]],je:[[-.13,.79,-.34],[.13,.82,-.32]]}[r].forEach((m,g)=>{let x=g?1:-1,p=[x*.235,.74,.03];ye(o,h,x*.185,.955,.1+u,.062,.062,.062,l.hore,1),nn(o,h,[x*.19,.95,.1+u],p,.054,.045,l.hore),ye(o,h,...p,.046,.046,.046,l.hore,1),nn(o,h,p,m,.043,.032,l.hore),ye(o,h,...m,.035,.028,.045,l.plet,1)}),r==="mobil"&&Ke(o,h,.045,.85,-.28,.07,.14,.009,1052948,-.35),r==="kniha")for(let m of[-1,1])Ke(o,h,m*.065,.8,-.3,.125,.19,.012,m>0?15789280:15131091,-.6);r==="notes"&&(Ke(o,h,0,.64,-.32,.31,.015,.21,10132897),Ke(o,h,0,.745,-.44,.31,.2,.01,2763824,-.25)),r==="kava"&&nn(o,h,[.11,.8,-.3],[.11,.9,-.3],.028,.036,15921128,10),r==="je"&&(Ke(o,h,.13,.82,-.4,.008,.008,.16,13225168),Ke(o,h,-.13,.79,-.42,.01,.008,.16,13225168));let d=new O(0,1,.09+u).applyMatrix4(h);this.fix(d,0),Ga(o,new Et().makeRotationX(r==="nic"?0:-.22).setPosition(0,1.11,.08+u).premultiply(h),0,0,l),this.fix(d,1+a()*60)}lezi(t,e,n){let{b:s,r}=this,o=Nh(r),a=new Et().setPosition(t,e,n),l=[9187124,3099256,6975314,8022666][r()*4|0];ye(s,a,0,.05,0,.62,.12,.22,l),ye(s,a,.45,.04,0,.42,.09,.17,l),ye(s,a,.78,.07,.02,.09,.12,.13,l,1),nn(s,a,[-.62,.06,0],[-.42,.06,0],.07,.15,o.hore,10);let c=r()<.5?1:-1;this.fix(new O,0),Ga(s,new Et().makeRotationZ(Math.PI/2).multiply(new Et().makeRotationY(c>0?Math.PI/2:.9*Math.PI)).setPosition(-.66,.1,0).premultiply(a),0,0,{...o,okuliare:!1,sluch:!1}),this.fix(new O,0),this.n++}stoji(t,e,n,s,r={}){let o={...Nh(this.r),...r},a=new Et().makeRotationY(s).setPosition(t,e,n),l=this.b;lf(l,a,o);for(let h of[-1,1])hf(l,new Et().makeTranslation(h*.09,.88,0).premultiply(a),o),uf(l,new Et().makeRotationX(.75).setPosition(h*.21,1.41,0).premultiply(a),o,h);let c=new O(0,1.5,0).applyMatrix4(a);this.fix(c,0),Ga(l,a,1.57,0,o),this.fix(c,1+this.r()*60),this.n++}build(){let t=this.b.build();return t.setAttribute("pa",new Ht(this.pa,4)),t}};function lf(i,t,e){if(ye(i,t,0,.93,0,.165,.13,.115,e.dole),nn(i,t,[0,.9,0],[0,1.4,0],.15,.165,e.hore,14),ye(i,t,0,1.4,0,.2,.1,.105,e.hore),e.uniforma){Ke(i,t,0,1.3,-.145,.09,.22,.03,15789800,.05),Ke(i,t,0,1.28,-.163,.035,.2,.012,11017244,.05);for(let n of[1,1.08,1.16])ye(i,t,.02,n,-.155,.011,.011,.008,14266954,1);Ke(i,t,.1,1.31,-.13,.06,.018,.02,15328990),Ke(i,t,-.24,.86,.02,.09,.2,.26,3810328),nn(i,t,[-.22,.95,.02],[.15,1.46,0],.012,.012,3810328,5)}e.zastera&&Ke(i,t,0,.9,-.15,.3,.55,.02,15921386)}function hf(i,t,e){nn(i,t,[0,.02,0],[0,-.42,0],.088,.062,e.dole,9),nn(i,t,[0,-.42,0],[0,-.82,.01],.062,.048,e.dole,9),ye(i,t,0,-.835,-.045,.047,.045,.13,e.topanky,1)}function uf(i,t,e,n,s){ye(i,t,0,0,0,.066,.066,.066,e.hore,1),nn(i,t,[0,0,0],[n*.03,-.27,.01],.056,.046,e.hore),nn(i,t,[n*.03,-.27,.01],[n*.02,-.5,s?-.12:-.05],.046,.034,e.hore),ye(i,t,n*.02,-.55,s?-.14:-.06,.034,.05,.036,e.plet,1),s&&Ke(i,t,n*.01,-.58,-.2,.08,.02,.16,1908771)}function ro(i,t){let e={plet:14724746,vlasy:5916214,hore:1911626,dole:1712696,topanky:1118481,ciapka:1911626,uniforma:1,...t},n=new re,s=()=>new Et,r=(h,u,f)=>{let d=new Vt;h(d);let m=d.build();m.setAttribute("pa",new Ht(new Float32Array(d.p.length/3*4),4));let g=new xt(m,i);return g.position.set(u,f,0),n.add(g),g};r(h=>lf(h,s(),e),0,0);let o=r(h=>Ga(h,s(),0,0,e),0,1.57),a=[-1,1].map(h=>r(u=>hf(u,s(),e),h*.09,.88)),l=[-1,1].map(h=>r(u=>uf(u,s(),e,h,h>0&&!e.vypravka),h*.215,1.41));if(e.vypravka){let h=new re,u=(d,m,g,x)=>{let p=new xt(new ze(d,d,m,24),new Ne({color:g,emissive:x,emissiveIntensity:.45}));return p.rotation.x=Math.PI/2,p.position.y=-.3,p},f=new xt(new ze(.014,.014,.26,8),new Ne({color:7031340}));f.position.y=-.09,h.add(f,u(.15,.012,16053486,5592399),u(.105,.02,1350204,821808)),h.position.set(.02,-.56,-.06),l[1].add(h)}let c=e.vypravka&&r(h=>{let u=s(),f=[-.055,-.27,-.17],d=[.165,.17,-.165];ye(h,u,0,0,0,.066,.066,.066,e.hore,1),nn(h,u,[0,0,0],f,.056,.048,e.hore),ye(h,u,...f,.049,.049,.049,e.hore,1),nn(h,u,f,d,.046,.034,e.hore),ye(h,u,...d,.034,.045,.036,e.plet,1),Ke(h,u,.208,.183,-.15,.026,.022,.06,14212318),ye(h,u,.208,.178,-.178,.017,.02,.02,14212318,1)},-.215,1.41);return c&&(c.visible=!1),n.userData.hyb=(h,u,f,d=0,m=0,g=0)=>{let x=Math.sin(h)*.5*u;a[0].rotation.x=x,a[1].rotation.x=-x,l[0].rotation.x=-x*.8,l[1].rotation.x=.75+x*.25+(1-u)*.35,e.vypravka&&(l[1].rotation.x=-x*.8*(1-d)+.1+d*2.75),c&&(l[1].rotation.z=Math.sin(f*5.2)*.42*d*m,c.visible=g>0,l[0].visible=!(g>0)),o.rotation.y=u>.5?0:Math.sin(f*.7)*.35,o.rotation.x=u>.5?0:-.15,g>0&&(o.rotation.x=o.rotation.y=0)},n}var Wa=Wn();function ff(i){let t=i?-.18:0,e=i?[-.92]:[-.54,-1.04],n=i?[.4,1]:[.54,1.04],s=i?.56:.47;return{zad:[[-.42,.42],[-.42,.42]],exterier:()=>cr({L:Wa,P:Wa,pas:i&&[[.96,1.92,Gn],[1.92,3.12,_i],[3.12,3.2,15252780],[3.2,3.34,Gn]]}),svetla:()=>hr([-.35,.35]),interier(){let r=Tn(i?11:7),o=lr({L:Wa,P:Wa,zad:[[-.42,.42],[-.42,.42]],koberec:i?[5906480,t]:3819090,zaves:i?8004144:3103352,steny:i?15327437:14867659}),a=[];for(let l=0;l<10;l++)for(let c of[-1,1]){for(let h of[-1,1])for(let u of c<0?e:n){let f=Fe(l)-h*.62;Va(o,u,f,h,i?9054776:3104646,s),a.push({x:u,z:f,ry:h>0?Math.PI:0})}o.box(c*1.05,at+.72,Fe(l),.56,.03,.4,i?8014378:13218956).box(c*1.28,at+.5,Fe(l),.05,.42,.06,8225669),i&&o.rod([c*1.22,at+.735,Fe(l)],[c*1.22,at+.9,Fe(l)],.01,13214282,8).rod([c*1.22,at+.88,Fe(l)],[c*1.22,at+.98,Fe(l)],.05,16768922,14),r()<.45&&o.rod([c*1,at+.735,Fe(l)+.08],[c*1,at+.93,Fe(l)+.08],.032,r()<.5?7320792:9189924,10),r()<.3&&o.box(c*.95,at+.74,Fe(l)-.06,.21,.012,.28,15657696,r())}for(let l of[-1,1])sf(o,l,-9.25,9.25,r);for(let l of[-1,1])for(let c of[-1,1])o.box(c*.88,2.35,l*9.33,.92,2.2,.04,14275263);return{b:o,S:a}},os:[[-11.9,0],[-9.6,0],[-9,t],[9,t],[9.6,0],[11.9,0]],chodba:[[t-.2,t+.2,-9.5,9.5],[-.24,.2,-10.8,-9.2],[-.24,.2,9.2,10.8]]}}var df={id:"B",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 2. triedy",napis:["2","B  2. trieda"],obsad:.6,...ff(!1)},pf={id:"AP",nazov:"Ve\u013Ekopriestorov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda"],obsad:.45,...ff(!0)};var ri=.6,G2=[[.96,1.92,Gn],[1.92,3.12,_i],[3.12,3.2,15252780],[3.2,3.34,Gn]],mf=[[.96,1.7,2307676],[1.7,1.78,_i],[1.78,3.34,2307676]];function oo({druh:i="sed",n:t=10,farba:e=9190190,drevo:n=11108687,pas:s,seed:r=21,prva:o,zaves:a=10711084,kob:l=8010286}){let c=Wn(0,t-1),h=t<10?[...Wn(0,t-1),...Wn(t,9,.7,2.75,2.98)]:Wn(),u=Fe(t-1)+Ha/2,f=[[.74,1.2,-10.8,10.8]];for(let d=0;d<t;d++)f.push([.35,.8,Fe(d)-.2,Fe(d)+.2],[-1,.45,Fe(d)-.17,Fe(d)+.17]);return t<10&&f.push([-.35,1.2,u+.3,9.1]),{zad:[[.5,1.34],[.5,1.34]],exterier:()=>cr({L:c,P:h,pas:s,batoz:t<10?u+2.6:0}),svetla:()=>hr([-.4,.97]),interier(){let d=Tn(r),m=lr({L:c,P:h,zad:[[.5,1.34],[.5,1.34]],koberec:[l,.97],zaves:a,steny:15130572}),g=[],x=[];for(let p=0;p<=t;p++)m.box((-1.34+ri)/2,2.34,(p-5)*Ha,ri+1.34,2.2,.05,n);for(let p=0;p<t;p++){let v=Fe(p);if(i==="sed")for(let _ of[-1,1]){for(let y of[-1.06,-.5,.06]){let T=v-_*.6;Va(m,y,T,_,e,.53,!!o),g.push({x:y,z:T,ry:_>0?Math.PI:0})}m.box(-.5,at+1.55,v-_*.9,.42,.28,.02,4026255).box(-.5,at+1.55,v-_*.893,.38,.07,.02,5208642).box(-.4,3,v-_*.72,1.7,.03,.36,8225669);for(let y=0;y<3;y++)d()<.55&&m.box(-1.05+y*.55,3.12,v-_*.72,.42,.2,.3,[2903920,8006180,3354670,3626298][d()*4|0])}else for(let _ of i==="lez"?[-1,1]:[1]){for(let y of i==="lez"?[.42,1.08,1.72]:[.42,1.12,1.78]){let T=v-_*.6;m.box(-.37,at+y,T,1.86,.09,.6,i==="lez"?3104646:7031340).box(-.37,at+y+.075,T,1.82,.07,.56,15855592).box(-1.1,at+y+.15,T,.34,.09,.44,16777215),m.rod([-.9,at+y+.28,T+_*.3],[.1,at+y+.28,T+_*.3],.012,Ue,6),x.push([-.37,at+y+.11,T])}g.push({x:-.2,z:v-_*.55,ry:_>0?Math.PI:0});for(let y of[-.1,.1])m.rod([.45+y*.6,at,v-_*.26],[.45+y*.6,at+1.75,v-_*.26],.012,Ue,6);for(let y=1;y<6;y++)m.rod([.39,at+y*.28,v-_*.26],[.51,at+y*.28,v-_*.26],.01,Ue,6)}i==="loz"&&m.box(-1.02,at+.42,v+.72,.6,.84,.36,9069112).box(-1.02,at+.86,v+.7,.64,.04,.42,16053488).rod([-1.02,at+.88,v+.68],[-1.02,at+.885,v+.68],.13,13226708,20).rod([-1.02,at+.9,v+.84],[-1.02,at+1.02,v+.84],.014,Ue,8).box(-1.02,at+1.45,v+.885,.5,.7,.02,10466493).box(-.15,at+.95,v+.76,.7,1.9,.26,9069112).box(.05,at+1,v+.62,.02,.14,.02,Ue),i!=="loz"&&(m.box(-1.16,at+.72,v,.32,.03,.36,o?8014378:13215083),d()<.6&&m.rod([-1.15,at+.735,v],[-1.15,at+.92,v],.03,7320792,10));for(let _ of[-1,1]){let y=v+_*.62;if(i==="loz")m.box(ri,2.34,y,.045,2.2,.58,n);else{m.box(ri,1.72,y,.045,.94,.58,n).box(ri,3.3,y,.045,.3,.58,n);for(let T of[-.28,.28])m.box(ri,2.67,y+T,.045,.98,.035,7032364)}}m.box(ri,3.32,v,.05,.28,.7,n).box(ri+.03,3.33,v,.012,.13,.16,15921126),m.rod([ri+.03,2.2,v+.33],[ri+.03,2.5,v+.33],.012,Ue)}return t<10&&W2(m,u,d),m.rod([1.27,2,-9.2],[1.27,2,u],.017,Ue,8),{b:m,S:g,lezia:x}},os:[[-11.9,0],[-10.9,.1],[-10.5,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:f}}function W2(i,t,e){let n=(s,r,o)=>i.geo(new tr(.33,.018,6,24),1513498,new Et().makeRotationY(Math.PI/2).setPosition(s,r,o));for(let s=0;s<5;s++){let r=-1.12+s*.13,o=t+1+s*.1,a=[12854813,2382246,3115594,14725662,14606046][s];n(r,at+.36,o),n(r,at+.36,o+1.05);let l=[r,at+.36,o],c=[r,at+.36,o+1.05],h=[r,at+.85,o+.35],u=[r,at+.85,o+.85],f=[r,at+.36,o+.45];i.rod(l,f,.012,a,6).rod(l,h,.012,a,6).rod(f,h,.016,a,6).rod(h,u,.016,a,6).rod(f,u,.016,a,6).rod(u,c,.014,a,6).box(r,at+.93,o+.32,.08,.05,.22,1381653).rod([r-.05,at+.98,o+.83],[r+.05,at+.98,o+.83],.012,2236962,6).rod(u,[r,at+.98,o+.83],.012,a,6)}i.box(-.86,at+1.2,t+1.6,.9,.05,.05,Ue);for(let s=0;s<16;s++){let r=.24+e()*.3;i.box(-1+s%3*.42,at+.02+r/2+(s>8?.5:0),t+3.4+(s%9/3|0)*.62,.36,r,.5,[10715471,12096090,8006180,2903920,3354670,9071162][e()*6|0],(e()-.5)*.2)}i.box(-.98,at+.74,t+5.9,.66,.04,1.1,9069112).box(-.98,at+.37,t+5.42,.6,.72,.04,9069112).box(-.98,at+.37,t+6.38,.6,.72,.04,9069112).box(-1,at+.77,t+5.8,.3,.02,.22,15789280);for(let s=t+.6;s<t+6.4;s+=1.2)i.box(-1.3,at+1,s,.05,1.9,.06,9278356)}var xf={id:"BC",nazov:"Kup\xE9ov\xFD voze\u0148 2. triedy",napis:["2","B  kup\xE9"],obsad:.55,...oo({})},gf={id:"A",nazov:"Kup\xE9ov\xFD voze\u0148 1. triedy",napis:["1","A  1. trieda, kup\xE9"],obsad:.4,...oo({farba:8004152,drevo:8213555,pas:G2,seed:33,prva:!0,zaves:8004144,kob:5906480})},vf={id:"BDS",nazov:"Slu\u017Eobn\xFD voze\u0148 s bato\u017Einov\xFDm oddielom",napis:["2","BDs  bicykle a bato\u017Eina"],obsad:.5,...oo({n:6,seed:45,farba:3107418,zaves:3107418})},yf={id:"LE",nazov:"Le\u017Eadlov\xFD voze\u0148",napis:["2","Bc  le\u017Eadlov\xFD voze\u0148"],obsad:0,lozka:.6,...oo({druh:"lez",pas:mf,seed:57,zaves:3099256,kob:3359836})},_f={id:"WL",nazov:"L\xF4\u017Ekov\xFD voze\u0148",napis:["","WLAB  l\xF4\u017Ekov\xFD voze\u0148"],obsad:0,lozka:.55,...oo({druh:"loz",drevo:10119998,pas:mf,seed:69,zaves:5913182,kob:3814224})};var Mf=[...Wn(0,6),...Wn(7,9,.8,2.5,2.98)],bf=Wn(),Xa=9067059,Ef={id:"WR",nazov:"Re\u0161taura\u010Dn\xFD voze\u0148",napis:["","RE\u0160TAURA\u010CN\xDD VOZE\u0147"],obsad:.62,jedia:!0,zad:[[-.42,.66],[.5,1.34]],exterier:()=>cr({L:Mf,P:bf,pas:[[.96,1.5,Gn],[1.5,1.58,_i],[1.58,3.2,Gn],[3.2,3.34,_i]]}),svetla:()=>hr([-.1],-8.4,2.8),interier(){let i=lr({L:Mf,P:bf,zad:[[-.42,.66],[.5,1.34]],koberec:[7216935,.22],zaves:11570492,steny:15326400,spodok:Xa}),t=[],e=(n,s,r)=>{i.box(n,at+.45,s,.42,.07,.42,9187124).box(n,at+.78,s-r*.21,.4,.44,.045,Xa,0,-r*.1).box(n,at+.8,s-r*.185,.3,.32,.03,9187124,0,-r*.1);for(let o of[-1,1])for(let a of[-1,1])i.rod([n+o*.17,at,s+a*.17],[n+o*.17,at+.43,s+a*.17],.016,4861723,6);t.push({x:n,z:s,ry:r>0?Math.PI:0})};for(let n=0;n<6;n++){let s=Fe(n);for(let[r,o,a]of[[-.83,.98,[-1.07,-.58]],[1.03,.56,[1.02]]]){i.box(r,at+.73,s,o,.035,.74,16184298).box(r,at+.62,s-.375,o,.22,.012,15460058).box(r,at+.62,s+.375,o,.22,.012,15460058).box(r<0?r+o/2:r-o/2,at+.62,s,.012,.22,.75,15130834).rod([r,at,s],[r,at+.7,s],.04,4861723,10);let l=r<0?-1.2:1.2;i.rod([l,at+.75,s],[l,at+.92,s],.012,13214282,8).rod([l,at+.9,s],[l,at+1.02,s],.06,16768922,14).rod([l*.92,at+.75,s+.13],[l*.92,at+.85,s+.13],.025,15789798,10),i.box(l*.92,at+.88,s+.13,.05,.05,.05,12857914);for(let c of a)for(let h of[-1,1])e(c,s-h*.62,h),i.rod([c,at+.75,s-h*.2],[c,at+.765,s-h*.2],.115,16777215,20).rod([c,at+.765,s-h*.2],[c,at+.785,s-h*.2],.075,[11563052,6983482,13214282,10238498][(n*3+c*10+h+40|0)%4],12).rod([c+h*.15,at+.75,s-h*.05],[c+h*.15,at+.88,s-h*.05],.03,n%2?14263610:11128800,10)}}i.box(-.42,at+.53,3.95,1.82,1.06,.5,Xa).box(-.42,at+1.08,3.93,1.9,.05,.6,2827040).box(-.42,at+.25,3.68,1.8,.03,.03,13214282);for(let n=0;n<6;n++)i.box(-1.2+n*.3,at+.6,3.695,.24,.7,.012,10250813);i.rod([-.75,at+1.1,3.95],[-.75,at+1.42,3.95],.035,14201946,12).rod([-.87,at+1.42,3.95],[-.63,at+1.42,3.95],.035,14201946,12);for(let n of[-.84,-.75,-.66])i.rod([n,at+1.42,3.92],[n,at+1.55,3.92],.014,1907997,8);i.box(.1,at+1.24,4,.36,.28,.32,10331045).box(.1,at+1.2,3.83,.2,.1,.05,2500907);for(let n=0;n<5;n++)i.rod([-.45+n*.09,at+1.1,3.8],[-.45+n*.09,at+1.21,3.8],.032,15266034,10);i.box(-.37,2.34,5.35,1.94,2.2,.06,14272932);for(let n of[2.35,2.7,3.05]){i.box(-.6,n,5.2,1.3,.03,.24,Xa);for(let s=0;s<13;s++)i.rod([-1.2+s*.1,n+.015,5.2],[-1.2+s*.1,n+.2,5.2],.03,[3107642,8010268,14271098,9184304,10470608][(s*7+(n*10|0))%5],8).rod([-1.2+s*.1,n+.2,5.2],[-1.2+s*.1,n+.27,5.2],.011,2763306,6)}i.box(.33,2.3,5.31,.6,2,.03,10331045).box(.33,2.8,5.29,.24,.3,.02,2765366),i.box(.6,2.34,7.35,.05,2.2,4,14272932),i.box(.57,2.3,7.3,.03,2,.7,10331045);for(let n of[6.2,8.4])i.box(.635,2.6,n,.02,.5,.8,4026255).box(.64,2.5,n,.02,.16,.74,5208642);i.box(-1.05,at+.45,7.3,.55,.9,3.6,11844283).box(-1.05,at+.92,7.3,.6,.04,3.6,9278356);for(let n of[6.2,6.7])i.rod([-1,at+.95,n],[-1,at+1.12,n],.13,7172724,16);return i.rod([1.27,2,3],[1.27,2,9.2],.017,Ue,8),{b:i,S:t,stoja:[[-.35,4.6,0,{hore:15921386,dole:2236966,zastera:1,zena:!0,vlasy:4861984}],[-.35,7,Math.PI/2,{hore:16184816,dole:5593436,zastera:1,zena:!1,vlasy:2759700}]]}},os:[[-11.9,0],[-10.6,0],[-9.3,.22],[2.4,.22],[3.2,.96],[10.5,.96],[10.9,.1],[11.9,0]],chodba:[[-.15,.48,-10.8,3.4],[0,1.2,2.2,3.45],[.74,1.2,2.4,10.8]]};var Fh=(i,t=64,e=64)=>{let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let s=new Te(n);return s.colorSpace=pe,s},ao=Fh(i=>{let t=i.createRadialGradient(32,32,1,32,32,31);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,.55)"),t.addColorStop(.5,"rgba(255,255,255,.14)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)}),Sf=Fh((i,t,e)=>{for(let n=0;n<e;n++){let s=1-n/e,r=(.16+.34*s)*t,o=i.createLinearGradient(t/2-r,0,t/2+r,0),a=Math.pow(1-s,1.4)*.8;o.addColorStop(0,"rgba(255,240,210,0)"),o.addColorStop(.5,`rgba(255,240,210,${a})`),o.addColorStop(1,"rgba(255,240,210,0)"),i.fillStyle=o,i.fillRect(0,n,t,1)}},64,128),X2=Fh((i,t,e)=>{for(let n=0;n<9;n++){let s=(n+.5)*t/9;for(let r=0;r<e;r++){let o=r/e;i.fillStyle=`rgba(255,214,150,${.75*(1-o)**1.6})`,i.fillRect(s-t/26*(1+o*.7),r,t/13*(1+o*.7),1)}}},256,64),Xi=i=>({transparent:!0,depthWrite:!1,blending:ia,fog:!1,...i}),gy=new Xr(Xi({map:ao,color:16773327})),vy=new Xr(Xi({map:ao,color:16722456})),yy=new Se(Xi({map:Sf,side:Le})),q2=new Se(Xi({map:X2,side:Le,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),Y2=(()=>{let i=[],t=[],e=[];for(let s of[-1,1]){let r=i.length/3;i.push(s*1.5,-.12,-11,s*1.5,-.12,11,s*5.6,-.5,11,s*5.6,-.5,-11),t.push(0,1,1,1,1,0,0,0),e.push(r,r+1,r+2,r,r+2,r+3)}let n=new ve;return n.setAttribute("position",new Ht(i,3)),n.setAttribute("uv",new Ht(t,2)),n.setIndex(e),n})(),wf=()=>{let i=new xt(Y2,q2);return i.renderOrder=2,i};var _y=new O;function Tf(i,t){let e=new Me(4.6,17).rotateX(-Math.PI/2).translate(0,.09,-8.8),n=new En(e,new Se(Xi({map:Sf,opacity:.5,side:Le,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4})),t);n.count=0,n.frustumCulled=!1,n.renderOrder=2;let s=new ve,r=new Float32Array(t*12),o=new Float32Array(t*12);s.setAttribute("position",new $e(r,3)),s.setAttribute("color",new $e(o,3)),s.setDrawRange(0,0);let a=new Qs({map:ao,size:1.7,vertexColors:!0,...Xi({})});a.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,4.0);
#include <logdepthbuf_vertex>`)};let l=new Yr(s,a);l.frustumCulled=!1,i.add(n,l);let c=0,h=0;return{zac(u,f){c=h=0;for(let d of[n,l])d.position.set(u,0,f)},auto(u,f,d,m,g,x,p,v,_){if(c>=t)return;n.setMatrixAt(c++,u);let y=(v*g+_*x)/(Math.hypot(v,_)||1),T=y>0,w=T?1:-1,A=Math.min(1,Math.abs(y)*1.6);for(let S of[-.66,.66])r.set([f+g*p*w-x*S,d+(T?.66:.8),m+x*p*w+g*S],h*3),o.set(T?[A,A*.92,A*.74]:[A*.75,A*.08,A*.04],h*3),h++},hotovo(){n.count=c,n.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,h),s.attributes.position.needsUpdate=s.attributes.color.needsUpdate=!0}}}var Af=new Qs({map:ao,color:16763267,size:6,...Xi({})});Af.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize=max(gl_PointSize,7.0);
#include <logdepthbuf_vertex>`)};var Z2=new Se(Xi({map:ao,color:16758629,opacity:.42,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));function Rf(i){let t=new re,e=new Float32Array(i.length*3),n=[],s=[],r=[],o=9;i.forEach(([h,u,f,d],m)=>{e.set([h,u,f],m*3);let g=n.length/3;Array.isArray(d[0])?n.push(...d[0],...d[1],...d[2],...d[3]):n.push(h-o,d[0]+.14,f-o,h+o,d[1]+.14,f-o,h+o,d[2]+.14,f+o,h-o,d[3]+.14,f+o),s.push(0,0,1,0,1,1,0,1),r.push(g,g+2,g+1,g,g+3,g+2)});let a=new ve;a.setAttribute("position",new $e(e,3));let l=new ve;l.setAttribute("position",new Ht(n,3)),l.setAttribute("uv",new Ht(s,2)),l.setIndex(r);let c=new xt(l,Z2);return c.renderOrder=1,t.add(new Yr(a,Af),c),t}var co=[{l:4.2},{l:4.7},{l:5.6},{l:8.5},{l:11.8}],Ya=[15330028,12172738,2764081,6120555,10231583,2047866,3104575,13218426,8006172,4157338],vs=16777215,An=1054235,$2=855310,Xn=1776670;function Za(i,t,e,n=.32){for(let s of[-1,1])for(let r of e)i.rod([s*(t-.2),n,r],[s*(t+.005),n,r],n,$2,14),i.rod([s*(t+.005),n,r],[s*(t+.012),n,r],n*.6,9343636,10)}function Oh(i,t,e,n,s=0){let r=t.length;for(let a=0;a<r;a++){let[l,c]=t[a],[h,u]=t[(a+1)%r],f=d=>e-s*Math.max(0,d-.9);i.quad([-f(c),c,l],[-f(u),u,h],[f(u),u,h],[f(c),c,l],n)}let o=[t.reduce((a,l)=>a+l[0],0)/r,t.reduce((a,l)=>a+l[1],0)/r];for(let a of[-1,1])for(let l=0;l<r;l++){let[c,h]=t[l],[u,f]=t[(l+1)%r],d=p=>a*(e-s*Math.max(0,p-.9)),m=[d(h),h,c],g=[d(f),f,u],x=[d(o[1]),o[1],o[0]];a>0?i.tri(x,m,g,n):i.tri(x,g,m,n)}}function qa(i){let t=new Vt,e=i?2.35:2.1,n=.88,s=i?e-.12:e-.35;Oh(t,[[-e,.32],[-e,.68],[-e+.12,.8],[-.98,.98],[e-.06,1],[e,.75],[e,.32]],n,vs),Oh(t,[[-1,.95],[-.32,1.42],[s-.55,1.46],[s,.98]],n-.03,vs,.24);let r=(o,a,l)=>[l*(n-.02-.24*Math.max(0,a-.9)),a,o];for(let o of[-1,1]){let a=[r(-.86,1.01,o),r(s-.14,1.01,o),r(s-.6,1.38,o),r(-.32,1.38,o)];o>0?t.quad(a[1],a[0],a[3],a[2],An):t.quad(...a,An),t.box(o*(n-.05),1.18,.32,.06,.4,.06,vs),t.box(o*(n+.06),1.03,-.72,.14,.1,.08,Xn)}t.quad([.74,1.01,-.95],[-.74,1.01,-.95],[-.68,1.385,-.4],[.68,1.385,-.4],An),t.quad([-.72,1.03,s+0],[.72,1.03,s+0],[.66,1.4,s-.52],[-.66,1.4,s-.52],An),t.box(0,.36,-e,1.7,.16,.08,Xn).box(0,.36,e,1.7,.16,.08,Xn).box(0,.56,-e-.005,.8,.12,.03,Xn).box(0,.5,e+.01,.5,.11,.02,vs);for(let o of[-1,1])t.box(o*.66,.66,-e+0,.32,.13,.06,16053486).box(o*.7,.78,e-.02,.24,.16,.06,11541524);return Za(t,n,[-1.32,1.3]),t.build()}function J2(){let i=new Vt,t=.98;Oh(i,[[-2.8,.4],[-2.8,.95],[-2.2,1.25],[-1.55,2.2],[2.75,2.25],[2.8,.4]],t,vs),i.quad([.86,1.32,-2.17],[-.86,1.32,-2.17],[-.84,2.08,-1.65],[.84,2.08,-1.65],An);for(let e of[-1,1])i.box(e*.985,1.68,-1.05,.02,.56,.8,An).box(e*1.08,1.45,-1.75,.16,.3,.1,Xn).box(e*.75,.86,-2.79,.3,.2,.06,16053486).box(e*.88,1.15,2.8,.14,.5,.04,11541524);return i.box(0,.45,-2.8,1.9,.25,.1,Xn).box(0,.45,2.8,1.9,.2,.1,Xn),Za(i,t,[-1.85,1.75],.35),i.build()}function K2(){let i=new Vt;i.box(0,2.15,.95,2.45,2.5,6.3,15263972).box(0,.85,.6,.9,.2,7,Xn).box(0,1.75,-3.35,2.3,2.1,1.7,vs).box(0,2.15,-4.21,2.05,.85,.04,An).box(0,.75,-4.2,2.3,.35,.12,Xn);for(let t of[-1,1])i.box(t*1.16,2.1,-3.55,.02,.7,.8,An).box(t*1.3,2.1,-4.1,.2,.5,.12,Xn).box(t*.85,.98,-4.23,.35,.18,.05,16053486).box(t*1,.9,4.12,.3,.16,.05,11541524);return Za(i,1.2,[-3.2,1.9,2.95],.48),i.build()}function j2(){let i=new Vt,t=1.27;i.box(0,1.75,0,2.54,2.75,11.8,vs).box(0,.45,0,2.5,.2,11.7,Xn).box(0,1.95,-5.905,2.3,1.5,.03,An).box(0,2.1,5.905,2.1,1.1,.03,An).box(0,2.92,-5.91,1.5,.24,.03,14191134);for(let e of[-1,1]){for(let n=0;n<7;n++)i.box(e*1.275,2.1,-4.6+n*1.55,.02,1.05,1.4,An);i.box(e*1,.85,-5.91,.35,.2,.04,16053486).box(e*1.1,1,5.91,.2,.4,.04,11541524)}for(let e of[-4.9,.6])i.box(1.28,1.6,e,.025,2.1,1.1,An);return Za(i,t,[-3.3,2.7],.48),i.build()}var fr=class{constructor(t,e,n=!0){this.scene=t,this.max=e,this.mat=new ie({vertexColors:!0,roughness:.35,metalness:.25}),this.m=[qa(!1),qa(!0),J2(),K2(),j2()].map(o=>{let a=new En(o,this.mat,e);return a.count=0,a.frustumCulled=!1,a.castShadow=n,a.receiveShadow=!0,a.setColorAt(0,new Bt(1,1,1)),t.add(a),a});let s=new Vt;for(let o of[-1,1])s.box(o*.66,.66,0,.3,.14,.02,16774095);let r=new Vt;for(let o of[-1,1])r.box(o*.7,.8,0,.24,.14,.02,16720400);this.lm=[s,r].map(o=>{let a=new En(o.build(),new Se({vertexColors:!0,fog:!1}),e*2);return a.count=0,a.frustumCulled=!1,t.add(a),a}),this.sv=Tf(t,e),this._m=new Et,this._q=new ke,this._e=new He(0,0,0,"YXZ"),this._p=new O,this._1=new O(1,1,1),this._c=new Bt}draw(t,e,n,s,r){this.sv.zac(e,n);let o=this.m.map(()=>0),a=new O,l=0;for(let c of t){if(o[c.k]>=this.max)continue;let h=o[c.k]++,u=this.m[c.k];if(this._q.setFromEuler(this._e.set(c.p||0,c.a,0)),this._m.compose(this._p.set(c.x-e,c.y,c.z-n),this._q,this._1),u.setMatrixAt(h,this._m),u.setColorAt(h,this._c.setHex(c.c)),s&&!c.off&&l<this.max*2){let f=co[c.k].l/2+.03,d=-Math.sin(c.a),m=-Math.cos(c.a),g=r?r.x-c.x:1,x=r?r.z-c.z:1;g*g+x*x<14e5&&(this._m.compose(a.set(c.x-e+d*f,c.y,c.z-n+m*f),this._q,this._1),this.sv.auto(this._m,c.x-e,c.y+(c.k>1?.2:0),c.z-n,d,m,f+.05,g,x));for(let[p,v]of[[0,1],[1,-1]])this._m.compose(a.set(c.x-e+d*f*v,c.y+(c.k>1?.2:0),c.z-n+m*f*v),this._q,this._1),this.lm[p].setMatrixAt(l,this._m);l++}}this.sv.hotovo(),this.m.forEach((c,h)=>{c.count=o[h],c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0,c.instanceColor.needsUpdate=!0}),this.lm.forEach(c=>{c.count=l,c.position.set(e,0,n),c.instanceMatrix.needsUpdate=!0})}clear(){this.sv.zac(0,0),this.sv.hotovo();for(let t of[...this.m,...this.lm])t.count=0}};var fn=2369578,Bh=7224105,If=4153162,Q2=12172731,oi=9278356;function dr(i,t,e=2.7){let n=new Vt,s=i/2-.62;n.box(0,1.05,0,.5,.34,2*s,fn).box(0,1.13,0,e,.1,2*s,fn);for(let r of[-1,1]){n.box(r*(e/2-.06),1.08,0,.12,.26,2*s,t);for(let o of[-1,1])n.rod([r*.875,1.05,o*s],[r*.875,1.05,o*(i/2-.07)],.09,fn,12).rod([r*.875,1.05,o*(i/2-.07)],[r*.875,1.05,o*(i/2-.01)],.23,3883075,16),n.box(r*(e/2-.12),.62,o*(s-.35),.3,.03,.36,fn).box(r*(e/2-.02),.8,o*(s-.35),.03,.4,.03,fn)}for(let r of[-1,1])n.box(0,1.05,r*s,e,.36,.1,t),n.rod([0,1,r*s],[0,.95,r*(i/2+.05)],.05,fn,8).rod([0,1,r*(i/2)],[0,.6,r*(i/2-.02)],.035,fn,8),n.rod([.4,.98,r*s],[.36,.6,r*(i/2-.1)],.028,fn,6);return n.box(.7,.75,.8,.5,.3,.7,3356730).rod([-.5,.72,-.9],[-.5,.72,.5],.17,4870227,12),n}function tv(i,t,e,n,s,r,o){let l=Math.round(e/.55),c=[],h=new Bt(r);for(let u=0;u<=l;u++){c.push([]);for(let f=0;f<=9;f++){let d=Math.abs(f/9*2-1),m=Math.abs(u/l*2-1);c[u].push(n+s*(1-d*d)*(1-m**6)*(.72+.28*Math.sin(u*.9)**2)+(o()-.5)*.16)}}for(let u=0;u<l;u++)for(let f=0;f<9;f++){let d=y=>-t/2+t*y/9,m=y=>-e/2+e*y/l,g=[d(f),c[u][f],m(u)],x=[d(f+1),c[u][f+1],m(u)],p=[d(f+1),c[u+1][f+1],m(u+1)],v=[d(f),c[u+1][f],m(u+1)],_=y=>h.clone().multiplyScalar(y).getHex();i.tri(g,v,p,_(.75+o()*.5)),i.tri(g,p,x,_(.75+o()*.5))}}function Cf(i,t,e,n,s){let r=Tn(i*100|0),o=dr(i,t),a=i-1.3,l=1.18,c=l+e;o.box(0,l,0,2.7,.06,a,3811874);for(let h of[-1,1]){o.box(h*1.4,(l+c)/2,0,.05,e,a,t).box(h*1.43,c,0,.12,.1,a+.06,t);for(let u=0;u<=9;u++)o.box(h*1.45,(l+c)/2,-a/2+a*u/9,.09,e,.09,t);for(let u of[-.22,.22])for(let f of[.25,.6])o.box(h*1.46,l+e*f,u*a,.05,.05,a*.21,2895664)}for(let h of[-1,1]){o.box(0,(l+c)/2,h*a/2,2.84,e,.05,t).box(0,c,h*a/2,2.9,.1,.1,t);for(let u of[-.9,-.3,.3,.9])o.box(u,(l+c)/2,h*(a/2+.05),.08,e,.07,t)}return tv(o,2.74,a-.06,c-.3,s,n,r),o}function Pf(i,t){let n=dr(14.5,fn,2.5),s=11.6,r=2.72,o=1.42,a=(l,c)=>new Et().makeScale(o,o,.42).setPosition(0,r,l*c);n.geo(new ze(o,o,s,40,1,!0),i,new Et().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-1,1])n.geo(new Bn(1,32,16),i,a(s/2,l));n.geo(new ze(o+.012,o+.012,.5,40,1,!0),t,new Et().makeRotationX(Math.PI/2).setPosition(0,r,0));for(let l of[-4.4,-2.1,2.1,4.4])n.geo(new ze(o+.02,o+.02,.07,40,1,!0),oi,new Et().makeRotationX(Math.PI/2).setPosition(0,r,l));for(let l of[-4.4,4.4])for(let c of[-1,1])n.box(c*.85,1.42,l,.5,.5,.5,fn,0).box(c*.62,1.3,l,.9,.24,.4,fn);n.rod([0,r+o-.1,0],[0,r+o+.2,0],.34,i,22).rod([0,r+o+.2,0],[0,r+o+.25,0],.38,oi,22),n.box(0,r+o+.03,1.4,.7,.03,1.9,oi).box(0,r+o+.03,-1.4,.7,.03,1.9,oi);for(let l of[-1,1]){n.rod([l*.35,r+o+.5,-2.3],[l*.35,r+o+.5,2.3],.018,oi,6);for(let c of[-2.3,.9,-.9,2.3])n.rod([l*.35,r+o,c],[l*.35,r+o+.5,c],.016,oi,6)}for(let l of[-1,1]){for(let c of[-.2,.2])n.rod([l*1.52,1.2,l*.6+c],[l*.45,r+o+.1,l*.6+c],.018,oi,6);for(let c=0;c<9;c++){let h=c/9;n.rod([l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6-.2],[l*(1.52-1.07*h),1.2+(r+o-1.1)*h,l*.6+.2],.013,oi,6)}n.box(l*1.43,r,2.9,.02,.42,.42,15233820).box(l*1.443,r,2.9,.01,.03,.4,1118481)}return n.rod([0,.95,0],[0,1.3,0],.12,oi,12).rod([-1.2,.95,0],[1.2,.95,0],.07,oi,10),n}function ev(){let t=Bh,e=dr(16.5,t),n=16.5-1.3,s=1.18,r=3.42;e.box(0,(s+r)/2,0,2.78,r-s,n,t);let o=10;for(let a=0;a<o;a++){let l=u=>{let f=u/o*Math.PI;return[Math.cos(f)*1.44,r+Math.sin(f)*.62]},c=l(a),h=l(a+1);e.quad([c[0],c[1],n/2+.05],[c[0],c[1],-n/2-.05],[h[0],h[1],-n/2-.05],[h[0],h[1],n/2+.05],11120043);for(let u of[-1,1]){let f=[[0,r,u*n/2],[c[0],c[1],u*(n/2+.03)],[h[0],h[1],u*(n/2+.03)]];e.tri(...u>0?f:[f[0],f[2],f[1]],t)}}for(let a of[-1,1]){for(let l=-n/2+.1;l<n/2;l+=.3)Math.abs(l)>1.85&&e.box(a*1.4,(s+r)/2,l,.05,r-s-.12,.13,t);for(let l of[-1,1]){e.box(a*1.44,2.3,l*.92,.07,2.1,1.8,Q2);for(let c=-3;c<=3;c++)e.box(a*1.48,2.3,l*.92+c*.25,.02,2,.04,10330528);e.box(a*1.42,3.05,l*5.2,.05,.4,.9,3811874);for(let c=0;c<5;c++)e.box(a*1.45,2.9+c*.075,l*5.2,.03,.03,.86,8014392)}e.box(a*1.48,3.38,0,.06,.06,7.4,fn).box(a*1.48,1.22,0,.06,.06,7.4,fn).rod([a*1.52,1.9,0],[a*1.52,2.8,0],.025,fn,8)}for(let a of[-1,1])for(let l of[-.95,-.35,.35,.95])e.box(l,2.3,a*(n/2+.03),.09,2.2,.06,5910304);return e}function nv(){let t=dr(19.74,If,2.5),e=Tn(77),n=[2056090,11743263,3111498,14256670,9080722,8006234],s=e()*6|0;for(let r of[-6.15,0,6.15]){let o=n[s=(s+1+(e()*4|0))%6],a=1.2+1.3,l=new Bt(o).multiplyScalar(.72).getHex();t.box(0,a,r,2.34,2.5,6,o);for(let c of[-1,1]){for(let h=0;h<20;h++)t.box(c*1.19,a,r-2.8+h*.295,.05,2.28,.15,o);for(let h of[-1.24,1.24])t.box(c*1.2,a+h,r,.09,.13,6.06,l);for(let h of[-1,1])t.box(c*1.18,a,r+h*3,.12,2.6,.12,l);t.box(c*1.222,a+.7,r+1.6,.012,.36,1.7,15921386);for(let h of[.3,.75])t.rod([c*h,a-1.15,r+3.04],[c*h,a+1.15,r+3.04],.02,13225423,6)}for(let c=0;c<8;c++)t.box(-1+c*.29,a,r-3.01,.15,2.3,.04,o);t.box(0,a,r+3.02,.03,2.4,.03,l)}return t}function iv(){let t=dr(19.9,Bh),e=Tn(31),n=[7031344,8017464,6045737,8675391];t.box(0,1.2,0,2.7,.06,19.9-1.3,4864556);for(let s of[-4.6,4.6]){for(let a of[-1,1])for(let l of[-3.4,-1.2,1.2,3.4])t.box(a*1.36,2.2,s+l,.09,2.1,.12,3883075);let r=1.42,o=7;for(let a=0;a<6;a++){for(let l=0;l<o;l++){let c=(l-(o-1)/2)*.37+(e()-.5)*.04,h=.165+e()*.035,u=4.05+e()*.25,f=n[e()*4|0],d=(e()-.5)*.2;t.rod([c,r,s-u+d],[c,r,s+u+d],h,f,9);for(let m of[-1,1])t.rod([c,r,s+m*u+d],[c,r,s+m*(u+.012)+d],h*.93,14268552,9)}r+=.325,o=a%2?7:6}}return t}function sv(){let t=dr(20.4,10133666,2.7),e=Tn(91),n=20.4-1.3,s=qa(!1),r=s.attributes.position,o=s.attributes.normal,a=s.attributes.color,l=[[.75,.08,.06],[.1,.22,.5],[.82,.82,.8],[.06,.06,.07],[.35,.38,.4],[.1,.36,.2]];t.box(0,1.2,0,2.7,.05,n,5593435).box(0,2.98,0,2.7,.06,n,10133666);for(let c of[-1,1]){for(let h=0;h<=6;h++)t.box(c*1.36,2.2,-n/2+n*h/6,.09,2.1,.12,10133666);for(let h of[2.98,3.4])t.box(c*1.38,h,0,.05,.1,n,10133666)}for(let c of[1.225,3.01])for(let h=0;h<4;h++){let u=-n/2+n*(h+.5)/4,f=l[e()*6|0];for(let d=0;d<r.count;d++){t.p.push(r.getX(d),r.getY(d)+c,r.getZ(d)+u),t.n.push(o.getX(d),o.getY(d),o.getZ(d));let m=a.getX(d)>.5&&Math.abs(a.getX(d)-a.getZ(d))<.05;t.c.push(...m?f:[a.getX(d),a.getY(d),a.getZ(d)])}}return t}var qi=(i,t,e,n,s,r,o)=>({id:i,nazov:t,napis:["",e],nakl:!0,obsad:0,roz:{len:n,bogie:s,wheel:.46,mass:r,brake:r*.85},exterier:()=>({telo:o().build()})}),Hh={EAS:qi("EAS","Vysokostenn\xFD voze\u0148 s uhl\xEDm","Eas",14.04,4.5,78e3,()=>Cf(14.04,Bh,1.95,1842206,.5)),FAL:qi("FAL","V\xFDsypn\xFD voze\u0148 so \u0161trkom","Falls",12.54,3.8,8e4,()=>Cf(12.54,If,1.5,10130828,.75)),ZAS:qi("ZAS","Cisterna","Zas",14.5,4.7,76e3,()=>Pf(13225163,2382246)),ZAE:qi("ZAE","Cisterna, \u010Dierna","Zaes",14.5,4.7,78e3,()=>Pf(2500907,15233820)),GAG:qi("GAG","Kryt\xFD voze\u0148","Gags",16.5,5.5,6e4,ev),SGS:qi("SGS","Plo\u0161inov\xFD voze\u0148 s kontajnermi","Sgnss",19.74,7.1,74e3,nv),RES:qi("RES","Plo\u0161inov\xFD voze\u0148 s drevom","Roos",19.9,7.45,72e3,iv),LAA:qi("LAA","Voze\u0148 na aut\xE1","Laaers",20.4,7.3,38e3,sv)};var gn={B:df,BC:xf,BDS:vf,WR:Ef,AP:pf,A:gf,LE:yf,WL:_f,...Hh},Vh={B:"velkopriestorovy.js",AP:"velkopriestorovy.js",BC:"kupe.js",A:"kupe.js",BDS:"kupe.js",LE:"kupe.js",WL:"kupe.js",WR:"restauracny.js",...Object.fromEntries(Object.keys(Hh).map(i=>[i,"nakladne.js"]))},Lf=[{id:"osobny",nazov:"Osobn\xFD vlak, 8 voz\u0148ov",voz:["B","B","BC","BC","BDS","WR","AP","A"]},{id:"dlhy",nazov:"Dlh\xFD r\xFDchlik, 12 voz\u0148ov",voz:["B","B","B","B","BC","BC","BC","BDS","WR","AP","AP","A"]},{id:"ic",nazov:"IC \u0160ari\u0161, 8 voz\u0148ov",voz:["B","B","B","BC","BDS","WR","AP","A"]},{id:"nocny",nazov:"No\u010Dn\xFD r\xFDchlik, 8 voz\u0148ov",voz:["B","BC","BDS","LE","LE","WL","WL","LAA"]},{id:"nakladny",nazov:"N\xE1kladn\xFD vlak, 16 voz\u0148ov",voz:["EAS","EAS","EAS","FAL","FAL","ZAS","ZAE","ZAS","GAG","GAG","SGS","SGS","RES","RES","LAA","LAA"]},{id:"uhlie",nazov:"Uho\u013En\xFD vlak, 18 voz\u0148ov",voz:Array(18).fill("EAS")},{id:"kontajnery",nazov:"Kontajnerov\xFD vlak, 14 voz\u0148ov",voz:Array(14).fill("SGS")},{id:"cisterny",nazov:"Cisternov\xFD vlak, 14 voz\u0148ov",voz:["ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAS","ZAE","ZAE","ZAS","ZAS","ZAE","ZAE","ZAE"]},{id:"kratky",nazov:"Kr\xE1tky vlak, 2 vozne",voz:["B","BC"]},{id:"sam",nazov:"Len ru\u0161e\u0148",voz:[]}];var lo=new Bt,rv=i=>"#"+i.toString(16).padStart(6,"0"),Gh=i=>typeof i=="string"&&/^#[0-9a-f]{6}$/i.test(i),Df=i=>parseInt(i.slice(1),16),$a=i=>[i>>16,i>>8&255,i&255],ov=i=>{let[t,e,n]=$a(Df(i));return(t*.299+e*.587+n*.114)/255},av=(i,t,e)=>{let n=Math.max(...$a(e))/Math.max(1,...$a(t)),[s,r,o]=$a(i).map(a=>Math.min(255,Math.round(a*n)));return s<<16|r<<8|o};function cv(i){if(i.userData.skup)return i.userData.skup;let t=i.attributes.color.array,e=new Map;for(let n=0;n<t.length;n+=3){let s=lo.setRGB(t[n],t[n+1],t[n+2]).getHex(),r=e.get(s);r||e.set(s,r=[]),r.push(n)}return i.userData.skup=e}function Wh(i,t){let e=i.attributes.color,n=e.array,s=cv(i),r=i.userData.zmenene||new Set,o=new Set;for(let a of new Set([...r,...t.keys()])){let l=s.get(a);if(!l)continue;let c=t.has(a)?t.get(a):a;c!==a&&o.add(a),lo.setHex(c);for(let h of l)n[h]=lo.r,n[h+1]=lo.g,n[h+2]=lo.b}(r.size||o.size)&&(e.needsUpdate=!0),i.userData.zmenene=o}function lv(i,t){let e={};for(let n of i.farby||[])e[n.id]=[t,i.zakladFarby].map(s=>s&&s[n.id]).find(Gh)||rv(n.diely[0]);return e}function zf(i,t,e){let n=lv(t,e),s=new Map;for(let r of t.farby||[])for(let o of r.diely){let a=Df(n[r.id]);s.set(o,a===r.diely[0]?o:av(a,r.diely[0],o))}for(let r of[i.body,...i.bogies])r.traverse(o=>{o.isMesh&&o.geometry.attributes.color&&!o.material.isMeshBasicMaterial&&Wh(o.geometry,s)});for(let[r,o]of i.napisy||[])r.material.color.set(ov(n[o])>.55?"#26221c":"#f0e6cc");return n}var Ka={uLit:{value:.2},uCas:{value:0}},mr=new Ne({vertexColors:!0});mr.onBeforeCompile=i=>{Object.assign(i.uniforms,Ka),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform float uLit;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0,0.93,0.8) * uLit;`)};mr.customProgramCacheKey=()=>"vagon";var pr=new Ne({vertexColors:!0});pr.onBeforeCompile=i=>{mr.onBeforeCompile(i),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 pa; uniform float uCas;
mat2 otoc(){float f=sin(uCas*0.23+pa.w*1.7)+sin(uCas*0.11+pa.w*3.1);float a=pa.w<0.5?0.0:0.42*smoothstep(0.35,1.1,abs(f))*sign(f);return mat2(cos(a),-sin(a),sin(a),cos(a));}`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal.xz=otoc()*objectNormal.xz;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.xz=pa.xz+otoc()*(transformed.xz-pa.xz);`)};pr.customProgramCacheKey=()=>"ludia";var Uf=new ie({vertexColors:!0,roughness:.4,metalness:.08}),kf=new ie({color:2110266,transparent:!0,opacity:.3,roughness:.05,metalness:.6,depthWrite:!1}),hv=new ie({vertexColors:!0,roughness:.08,metalness:.5}),Nf=new Se({vertexColors:!0}),Ff={},uv=i=>Ff[i]||(Ff[i]=nf(i)),fv=new Ne({color:10467519,transparent:!0,opacity:.16,depthWrite:!1,side:Le}),dv=new Me(1,1.02),Ja={};function pv(i){if(Ja[i])return Ja[i];let t=gn[i],e=t.exterier();if(t.nove&&t.nove.size&&Wh(e.telo,t.nove),t.nakl)return Ja[i]={m:t,telo:e.telo,S:[],stoja:[],lezia:[],napis:Of(t)};let n=t.interier();return Ja[i]={m:t,telo:e.telo,sklo:e.sklo,vn:n.b.build(),sv:t.svetla(),S:n.S,stoja:n.stoja||[],lezia:n.lezia||[],napis:Of(t)}}function Of(i){let t=[],e=(r,o,a)=>{let l=document.createElement("canvas");l.height=64;let c=l.getContext("2d");c.font="700 52px Arial",l.width=Math.ceil(c.measureText(r).width)+12,c=l.getContext("2d"),c.font="700 52px Arial",c.fillStyle=a,c.textBaseline="middle",c.fillText(r,6,34);let h=new Te(l);return h.colorSpace=pe,h.anisotropy=8,[new Me(o*l.width/64,o),new ie({map:h,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2})]},n=i.napis[0]?e(i.napis[0],.3,"#b3151b"):null,s=e(i.napis[1],i.jedia?.24:.16,"#f0e6cc");for(let r of[-1,1]){if(n)for(let o of[-1,1])t.push([n,r,2.55,o*10.5]);t.push([s,r,i.nakl?1.08:i.jedia?1.78:1.35,i.nakl?-i.roz.len*.24:0])}return t}var Bf={},ja=class{constructor(t,e){this.scene=t,this.net=e,this.voz=[],this.P=[],this.H=this.T=null,this.L=0,this.car=0,this.det=!0;let n=this.sc=new hn;this.hemi=new Vi(16777215,10129796,1),this.sun=new Gi(16777215,1),this.koren=new re,n.add(this.hemi,this.sun,this.koren),this.spr=[ro(pr),ro(pr)],this.con={car:1,z:-6,x:0,dir:1,pauza:0,krok:0,w:1,ry:0}}set(t,e){for(let s of this.voz)this.scene.remove(s.G,...s.B),s.hum&&!this.spolu&&s.hum.dispose();this.loko=e;let n=e.len/2;this.voz=t.map((s,r)=>{let o=pv(s),a=o.m.roz||wn;if(o.m.nakl){let w=new re,A=new xt(o.telo,Uf);A.castShadow=A.receiveShadow=!0,w.add(A);for(let[[M,P],W,H,q]of o.napis){let K=new xt(M,P);K.position.set(W*1.362,H,q),K.rotation.y=W*Math.PI/2,w.add(K)}let S=[so(),so()],E={t:o,z:a,G:w,B:S,dv:[],seats:[],n:0,D:n+a.len/2,vnut:[]};return this.scene.add(w,...S),n+=a.len,E}let l=new re,c=this.spolu&&Bf[s],h,u,f;if(c)({L:h,seats:u,hum:f}=c);else{let w=Tn(100+r*17);h=new ur(50+r*31),u=o.S.map(A=>({...A,plne:w()<o.m.obsad}));for(let A of u)A.plne&&h.sedi(A.x,at,A.z,A.ry,o.m.jedia?w()<.7?"je":"kava":null);for(let[A,S,E]of o.lezia)w()<o.m.lozka&&h.lezi(A,S,E);for(let[A,S,E,M]of o.stoja)h.stoji(A,at,S,E,M);f=h.build(),this.spolu&&(Bf[s]={L:{n:h.n},seats:u,hum:f})}let d=new xt(o.telo,Uf),m=new xt(o.sklo,kf),g=new xt(o.vn,mr),x=new xt(f,pr),p=new xt(o.sv,Nf);d.castShadow=d.receiveShadow=g.castShadow=g.receiveShadow=x.receiveShadow=!0,m.renderOrder=3,l.add(d,m,g,x,p,wf());for(let[[w,A],S,E,M]of o.napis){let P=new xt(w,A);P.position.set(S*1.418,E,M),P.rotation.y=S*Math.PI/2,l.add(P)}let v=[so(),so()];this.scene.add(l,...v);let _=new re,y=[];_.add(new xt(o.vn,mr),new xt(f,pr),new xt(o.sv,Nf));for(let w of[-1,1]){let[A,S]=o.m.zad[w<0?0:1];for(let[E,M,P,W,H]of[[0,.84,w*11.935,.8,1],[(A+S)/2,+(S-A).toFixed(2),w*10.6,-Math.min(S-A-.05,.86),0]]){let q=new re,K=new xt(dv,fv);K.scale.x=M-.24,K.position.y=at+1.35,K.renderOrder=4,q.add(new xt(uv(M),mr),K),q.position.set(E,0,P),_.add(q),y.push({k:q,x:E,z:P,posun:W,prechod:H,o:0,chce:0})}}let T={t:o,z:a,G:l,B:v,I:_,dv:y,hum:f,seats:u,n:h.n,D:n+wn.len/2,vnut:[g,x,p],sklo:m};return n+=wn.len,T}),this.len=n+e.len/2,this.L=2*e.bogie,this.voz.length&&(this.L=e.bogie+this.voz[this.voz.length-1].D+this.voz[this.voz.length-1].z.bogie),this.mass=this.voz.reduce((s,r)=>s+r.z.mass,e.mass),this.brake=this.voz.reduce((s,r)=>s+r.z.brake,e.brake),this.spocitaj(),this.car=0,Object.assign(this.con,{car:1,z:-6,dir:1,pauza:0}),this.detail(this.det)}spocitaj(){let t=0;for(;this.voz[t]&&!this.voz[t].t.m.nakl;)t++;this.osob=t}detail(t){this.det=t;for(let e of this.voz)e.sklo&&(e.sklo.material=t?kf:hv)}get ludi(){return this.voz.reduce((t,e)=>t+e.n,0)}place(t,e){this.H={...t},this.T={...t},this.P=[{e:t.e,d:t.d}];let n=this.L;e||(n-=this.vpred(n/2)),n-=this.vzad(n),n>.01&&this.vpred(n)}zPolohy(t){this.P=t.P.map(([n,s])=>({e:n,d:s})),this.H={e:t.e,s:Math.min(t.s,this.net.edges[t.e].len),d:t.d};let e=this.P.length-1;for(;e>=0&&(this.P[e].e!==t.e||this.P[e].d!==t.d);)e--;e<0?this.P=[{e:t.e,d:t.d}]:this.P.length=e+1,this.T=this.at(this.L)}blizko(t){let e=t.position;for(let n of this.voz){let s=this.det&&Math.hypot(n.G.position.x-e.x,n.G.position.y-e.y,n.G.position.z-e.z)<190;for(let r of n.vnut)r.visible=s}}vpred(t,e){return Math.abs(this.net.move(this.H,t,e,n=>this.P.push({e:n.e,d:n.d})))}vzad(t,e){return Math.abs(this.net.move(this.T,-t,e,n=>this.P.unshift({e:n.e,d:n.d})))}move(t,e){let n=t>0?this.vpred(t,e):this.vzad(-t,e),s=this.P;if(t>0)for(this.T=this.at(this.L);s.length>1&&s[0]!==this.T.p;)s.shift();else for(this.H=this.od(this.L);s.length>1&&s[s.length-1]!==this.H.p;)s.pop();return n}at(t){let e=this.P,n=e.length-1,s=this.H.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?s:o.len-s;if(t<=a||!n)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s-r.d*t)),p:r};t-=a,n--;let l=e[n],c=this.net.edges[l.e];s=l.d>0?c.len:0}}od(t){let e=this.P,n=0,s=this.T.s;for(;;){let r=e[n],o=this.net.edges[r.e],a=r.d>0?o.len-s:s;if(t<=a||n===e.length-1)return{e:r.e,d:r.d,s:Math.max(0,Math.min(o.len,s+r.d*t)),p:r};t-=a,n++;let l=e[n];s=l.d>0?0:this.net.edges[l.e].len}}obeh(){this.ids=null;let t=s=>({e:s.e,s:s.s,d:-s.d}),e=this.H;this.H=t(this.T),this.T=t(e),this.P=this.P.reverse().map(s=>({e:s.e,d:-s.d})),this.voz.reverse();{let s=this.loko.len/2;for(let r of this.voz)r.D=s+r.z.len/2,s+=r.z.len}this.spocitaj();let n=this.voz.length;this.car&&(this.car=this.voz.length+1-this.car),this.con.car=n+1-this.con.car,(this.con.car>this.osob||this.con.car<1)&&Object.assign(this.con,{car:1,z:-6})}celo(t){return t>0||!this.voz.length?{l:t>0?this.H:this.T,over:this.loko.len/2-this.loko.bogie}:{l:this.T,over:this.voz[this.voz.length-1].z.len/2-this.voz[this.voz.length-1].z.bogie}}pose(t,e,n){let s={},r={},o=Math.min(1,Math.abs(n)/30);this.sklon=0;for(let[a,l]of this.voz.entries()){let c=[this.at(this.loko.bogie+l.D-l.z.bogie),this.at(this.loko.bogie+l.D+l.z.bogie)];[s,r].forEach((f,d)=>{let m=c[d];this.net.at(m.e,m.s,f),f.y=this.net.y(m.e,m.s),l.B[d].position.set(f.x,f.y,f.z),l.B[d].rotation.order="YXZ"});let h=Math.atan2(s.y-r.y,2*l.z.bogie),u=l.G;l.lim=this.net.limit(c[1].e,c[1].s),this.sklon+=h,l.B.forEach((f,d)=>{let m=d?r:s,g=c[d].d;f.rotation.set(h,Math.atan2(-m.tx*g,-m.tz*g),0);for(let x of f.userData.wheels)x.rotation.x=-e*this.loko.wheel/wn.wheel}),u.position.set((s.x+r.x)/2,(s.y+r.y)/2+Math.sin(t*.7+a)*.005*o,(s.z+r.z)/2),u.rotation.order="YXZ",u.rotation.set(h,Math.atan2(-(s.x-r.x),-(s.z-r.z)),Math.sin(t*.27+a*1.3)*.0035*o)}}priprav(t,e){this.osob&&(this.vstup(1),t.compile(this.sc,e),this.vstup(0))}update(t,e,n,s){if(Ka.uCas.value+=t,Ka.uLit.value=.26+n*.42,!this.osob){for(let d of this.spr)d.parent&&d.parent.remove(d);return}let r=this.con,o=(d,m)=>{let g=d.t.m.os,x=1;for(;x<g.length-1&&g[x][0]<m;)x++;let p=Math.max(0,Math.min(1,(m-g[x-1][0])/(g[x][0]-g[x-1][0])));return g[x-1][1]+(g[x][1]-g[x-1][1])*p},a=this.voz[r.car-1];if(s&&s.car===r.car&&Math.hypot(s.x-r.x,s.z-r.z)<1.15)r.w+=(0-r.w)*Math.min(1,t*8),r.cil=Math.atan2(-(s.x-r.x),-(s.z-r.z));else if(r.pauza>0)r.pauza-=t,r.w+=(0-r.w)*Math.min(1,t*6),r.cil=r.str;else{r.w+=(1-r.w)*Math.min(1,t*6),r.z+=r.dir*.75*t,r.krok+=t*5.4,r.cil=r.dir>0?Math.PI:0;let d=o(a,r.z);if(r.cil+=Math.atan2((d-r.x)*-1,.6)*r.dir*-.4,r.x+=(d-r.x)*Math.min(1,t*5),Math.abs(r.z)<9&&Math.random()<t*.16&&(r.pauza=3+Math.random()*5,r.str=Math.random()<.5&&r.x<.6?-Math.PI/2:Math.PI/2),Math.abs(r.z)>(r.dir<0&&r.car===1||r.dir>0&&r.car===this.osob?11.3:12.25)){let m=r.car+r.dir;m<1||m>this.osob?(r.dir*=-1,r.z=Math.sign(r.z)*11.25,r.pauza=4,r.str=r.dir>0?Math.PI:0):(r.car=m,r.z=-r.dir*12.24,a=this.voz[m-1],r.x=0)}}let c=r.cil-r.ry;for(;c>Math.PI;)c-=6.283185;for(;c<-Math.PI;)c+=6.283185;r.ry+=c*Math.min(1,t*7);let[h,u]=this.spr;for(let d of[h,u])d.position.set(r.x,at,r.z),d.rotation.y=r.ry,d.userData.hyb(r.krok,r.w,Ka.uCas.value);h.parent!==a.G&&a.G.add(h),this.car&&Math.abs(this.car-r.car)<2?u.parent!==a.I&&a.I.add(u):u.parent&&u.parent.remove(u),this.dvere(t,s);let[f]=[e.position];for(let d of this.voz){let m=this.det&&Math.hypot(d.G.position.x-f.x,d.G.position.y-f.y,d.G.position.z-f.z)<190;for(let g of d.vnut)g.visible=m}h.visible=a.vnut[0].visible}vstup(t){if(this.car=t,this.koren.clear(),t){for(let e of[t-1,t,t-2])if(this.voz[e]&&this.voz[e].I){let n=this.voz[e].I;n.position.set(0,0,0),n.quaternion.identity(),this.koren.add(n)}}}susedia(){let t=this.voz[this.car-1].G,e=t.quaternion.clone().invert();for(let n of[this.car-2,this.car]){let s=this.voz[n];!s||!s.I||(s.I.position.copy(s.G.position).sub(t.position).applyQuaternion(e),s.I.quaternion.copy(e).multiply(s.G.quaternion))}}dvere(t,e){let n=this.con;this.voz.slice(0,this.osob).forEach((s,r)=>{let o=r+1,a=e?e.z-(o-e.car)*wn.len:1e9,l=n.z-(o-n.car)*wn.len;if(!(e&&Math.abs(o-e.car)>1&&Math.abs(o-n.car)>1))for(let c of s.dv){let h=c.prechod&&(c.z<0&&o===1&&!e||c.z>0&&o===this.osob),u=Math.abs(a-c.z),f=Math.abs(l-c.z),d=!h&&(u<(c.chce?1.7:1.35)||f<(c.chce?1.3:1))?1:0;if(d!==c.chce&&(c.chce=d,e&&u<9&&this.zvuk&&this.zvuk(d,(c.prechod?1:.8)/(1+u*.35))),c.o!==d){c.o=Math.max(0,Math.min(1,c.o+(d?2.1:-1.5)*t));let m=c.o*c.o*(3-2*c.o);c.k.position.x=c.x+c.posun*m}}})}can(t,e){let n=this.voz[this.car-1],s=Math.abs(e);for(let r of n.dv)if(Math.abs(e-r.z)<.2&&r.o<.6)return!1;return s>=10.65&&s<=11.6&&Math.abs(t)<1.1||s>=11.4&&s<=12.6&&Math.abs(t)<.3||n.t.m.chodba.some(r=>t>=r[0]&&t<=r[1]&&e>=r[2]&&e<=r[3])}volne(t,e){let n=null;for(let s of this.voz[this.car-1].seats)if(!s.plne){let r=Math.hypot(s.x-t,s.z-e);r<1.05&&(!n||r<n.d)&&(n={...s,d:r})}return n}svetlo(t,e,n){this.susedia();let s=t.night;this.hemi.color.copy(t.hemi.color),this.hemi.intensity=(.25+t.hemi.intensity*.95)*(1-e*.75),this.sun.color.copy(t.sun.color),this.sun.intensity=t.sun.intensity*.2*(1-e)*(1-s),this.sun.position.copy(t.dir).applyAxisAngle(Oe.DEFAULT_UP,-n).multiplyScalar(5)}};var ho=class i{constructor(t,e,n){this.idx=t,this.base=e,this.ver=n||"",this.cell=40,this.stations=t.st.map(s=>({name:s[0],lon:s[1],lat:s[2],halt:!!s[3],x:0,z:0,on:[]})),this.clear()}clear(){this.edges=[],this.list=[],this.links=new Map,this.state=new Map,this.onEdge=new Map,this.grid=new Map,this.cells=new Map;for(let t of this.stations)t.on=[]}setOrigin(t){this.clear();let e=t.lat/1e7,n=Math.PI/180;this.raw={lat:e,lon:t.lon/1e7,kx:111412.88*Math.cos(e*n)-93.5*Math.cos(3*e*n),ky:111132.95-559.85*Math.cos(2*e*n),h0:0};for(let s of this.stations)s.x=this.X(s.lon),s.z=this.Z(s.lat);this.gen=(this.gen||0)+1}X(t){return(t/1e7-this.raw.lon)*this.raw.kx}Z(t){return-(t/1e7-this.raw.lat)*this.raw.ky}pts(t){let e=[],n=0,s=0;for(let r=0;r<t.length;r+=2)n+=t[r],s+=t[r+1],e.push([this.X(n),this.Z(s)]);return e}load(t,e,n,s){let r=this.gen,o=[];for(let[a,l,c]of this.idx.c)if(!(Math.max(Math.abs(this.X(l)-t),Math.abs(this.Z(c)-e))>n+this.idx.cs/2)){if(!this.cells.has(a)){let u={ok:0};this.cells.set(a,u),u.p=fetch(this.base+a+".json"+this.ver).then(f=>{if(!f.ok)throw new Error("HTTP "+f.status);return f.json()}).then(f=>{r===this.gen&&(u.ok=1,s(this.add(f),f))}).catch(()=>{r===this.gen&&(u.ok=-1,setTimeout(()=>{r===this.gen&&this.cells.delete(a)},5e3))})}this.cells.get(a).ok||o.push(this.cells.get(a).p)}return Promise.all(o)}add(t){let e=[];return t.e.forEach((n,s)=>{let r=t.g+s,o=this.pts(n.p),a=o.length,l=new Float64Array(a),c=new Float64Array(a),h=new Float64Array(a);for(let v=0;v<a;v++)l[v]=o[v][0],c[v]=o[v][1],v&&(h[v]=h[v-1]+Math.hypot(l[v]-l[v-1],c[v]-c[v-1]));let u=new Float64Array(a),f=Math.PI/180;for(let v=1;v<a;v++){let _=this.raw.lat-(c[v]+c[v-1])/2/this.raw.ky;u[v]=u[v-1]+Math.hypot((l[v]-l[v-1])*(111412.88*Math.cos(_*f)-93.5*Math.cos(3*_*f))/this.raw.kx,c[v]-c[v-1])}let d=h[a-1],m=v=>v/1e5*d,g=0,x=Float32Array.from(n.h,v=>(g+=v)/100);this.raw.h0||(this.raw.h0=Math.round(x[0]));for(let v=0;v<x.length;v++)x[v]-=this.raw.h0;let p={i:r,x:l,z:c,s:h,c:u,n:a,h:x,len:d,br:(n.br||[]).map(v=>v.map(m)),tu:(n.tu||[]).map(v=>v.map(m)),v:n.v.map(([v,_])=>[m(v),_]),main:n.m||0,el:!!n.el};if(this.edges[r]=p,this.list.push(p),e.push(p),n.a&&this.links.set(r*2,n.a),n.b&&this.links.set(r*2+1,n.b),n.st){let v=[];for(let[_,y]of n.st)v.push({st:_,s:m(y)}),this.stations[_].on.push({e:r,s:m(y)});this.onEdge.set(r,v)}for(let v=1;v<a;v++){let _=Math.ceil((h[v]-h[v-1])/20),y=null;for(let T=0;T<=_;T++){let w=Math.floor((l[v-1]+(l[v]-l[v-1])*T/_)/this.cell)+","+Math.floor((c[v-1]+(c[v]-c[v-1])*T/_)/this.cell);w!==y&&(y=w,this.grid.has(w)||this.grid.set(w,[]),this.grid.get(w).push([r,v,l[v-1],c[v-1],l[v],c[v]]))}}}),e}around(t,e,n){let s=Math.ceil(n/this.cell),r=Math.floor(t/this.cell),o=Math.floor(e/this.cell),a=[];for(let l=r-s;l<=r+s;l++)for(let c=o-s;c<=o+s;c++){let h=this.grid.get(l+","+c);if(h)for(let u of h)a.push(u)}return a}static segDist(t,e,n){let s=t[4]-t[2],r=t[5]-t[3],o=s*s+r*r||1e-9,a=((e-t[2])*s+(n-t[3])*r)/o;return a=a<0?0:a>1?1:a,Math.hypot(t[2]+s*a-e,t[3]+r*a-n)}zc(t,e){let n=this.edges[t],s=n.c;if(e<=0)return 0;if(e>=s[n.n-1])return n.len;let r=1,o=n.n-1;for(;r<o;){let a=r+o>>1;s[a]<e?r=a+1:o=a}return n.s[r-1]+(n.s[r]-n.s[r-1])*(e-s[r-1])/(s[r]-s[r-1]||1)}near(t,e,n,s=-1){let r=n;for(let o of this.around(t,e,n))if(o[0]!==s){let a=i.segDist(o,t,e);a<r&&(r=a)}return r}at(t,e,n={}){let s=this.edges[t],r=1,o=s.n-1;for(;r<o;){let c=r+o>>1;s.s[c]<e?r=c+1:o=c}let a=s.s[r]-s.s[r-1]||1e-9,l=(e-s.s[r-1])/a;return n.tx=(s.x[r]-s.x[r-1])/a,n.tz=(s.z[r]-s.z[r-1])/a,n.x=s.x[r-1]+(s.x[r]-s.x[r-1])*l,n.z=s.z[r-1]+(s.z[r]-s.z[r-1])*l,n}y(t,e){let n=this.edges[t],s=n.h.length-1,r=Math.max(0,Math.min(s-1e-6,e/n.len*s)),o=Math.floor(r);return n.h[o]+(n.h[o+1]-n.h[o])*(r-o)}yNear(t,e,n=60){let s=n,r=null;for(let o of this.around(t,e,n)){let a=i.segDist(o,t,e);if(a<s){s=a;let l=this.edges[o[0]],c=o[4]-o[2],h=o[5]-o[3],u=c*c+h*h||1e-9,f=Math.max(0,Math.min(1,((t-o[2])*c+(e-o[3])*h)/u));r=this.y(o[0],l.s[o[1]-1]+Math.sqrt(u)*f)}}return r}limit(t,e){let n=this.edges[t].v,s=n[0][1];for(let r of n)r[0]<=e&&(s=r[1]);return s}next(t){let e=this.links.get(t);if(!e)return-1;let n=e[Math.min(this.state.get(t)||0,e.length-1)];return this.edges[n>>1]?n:-2}move(t,e,n,s){let r=Math.abs(e),o=Math.sign(e);for(;r>0;){let a=t.d*o,l=this.edges[t.e],c=a>0?l.len-t.s:t.s;if(r<=c){t.s+=a*r,r=0;break}r-=c;let h=t.e*2+(a>0?1:0),u=this.next(h);if(u<0){t.s=a>0?l.len:0;break}let f=this.links.get(u);if(f){let m=f.indexOf(h);m>=0&&this.state.set(u,m)}n&&n(f&&f.length>1||this.links.get(h).length>1),t.e=u>>1;let d=u&1;t.s=d?this.edges[t.e].len:0,t.d=(d?-1:1)*o,s&&s(t)}return o*(Math.abs(e)-r)}ahead(t,e,n){let s=[],r=t.e,o=t.s,a=t.d*e,l=0;for(;l<n&&s.length<200;){let c=this.edges[r],h=a>0?c.len-o:o,u=r*2+(a>0?1:0),f=this.links.get(u)||null;s.push({e:r,from:o,sign:a,d0:l,len:h,key:u,opts:f}),l+=h;let d=this.next(u);if(d<0){s.open=d===-2;break}r=d>>1,a=d&1?-1:1,o=d&1?this.edges[r].len:0}return s}leftRight(t){let e=this.links.get(t),n=t>>1,s=t&1,r=this.edges[n],o=this.at(n,s?r.len:0),a=s?1:-1,l=o.tx*a,c=o.tz*a;return e.filter(h=>this.edges[h>>1]).map(h=>{let u=e.indexOf(h),f=this.edges[h>>1],d=Math.min(30,f.len),m=this.at(h>>1,h&1?f.len-d:d);return{i:u,a:Math.atan2(l*(m.z-o.z)-c*(m.x-o.x),l*(m.x-o.x)+c*(m.z-o.z))}}).sort((h,u)=>h.a-u.a)}};var mv=["lavicka","lampast","tabula","pristresok","strecha"],xv=["zastavka","stlp","kontajner"],Gy=["dom","stanica","stavba","stoziar","znacka","lampa","strom",...mv,...xv],Hf={kolaje:1,trakcia:2,navestidla:3,stanice:4,domy:5,stromy:6,upravy:7};function qn(i,t){this.x=i,this.y=t}qn.prototype={clone(){return new qn(this.x,this.y)},add(i){return this.clone()._add(i)},sub(i){return this.clone()._sub(i)},multByPoint(i){return this.clone()._multByPoint(i)},divByPoint(i){return this.clone()._divByPoint(i)},mult(i){return this.clone()._mult(i)},div(i){return this.clone()._div(i)},rotate(i){return this.clone()._rotate(i)},rotateAround(i,t){return this.clone()._rotateAround(i,t)},matMult(i){return this.clone()._matMult(i)},unit(){return this.clone()._unit()},perp(){return this.clone()._perp()},round(){return this.clone()._round()},mag(){return Math.sqrt(this.x*this.x+this.y*this.y)},equals(i){return this.x===i.x&&this.y===i.y},dist(i){return Math.sqrt(this.distSqr(i))},distSqr(i){let t=i.x-this.x,e=i.y-this.y;return t*t+e*e},angle(){return Math.atan2(this.y,this.x)},angleTo(i){return Math.atan2(this.y-i.y,this.x-i.x)},angleWith(i){return this.angleWithSep(i.x,i.y)},angleWithSep(i,t){return Math.atan2(this.x*t-this.y*i,this.x*i+this.y*t)},_matMult(i){let t=i[0]*this.x+i[1]*this.y,e=i[2]*this.x+i[3]*this.y;return this.x=t,this.y=e,this},_add(i){return this.x+=i.x,this.y+=i.y,this},_sub(i){return this.x-=i.x,this.y-=i.y,this},_mult(i){return this.x*=i,this.y*=i,this},_div(i){return this.x/=i,this.y/=i,this},_multByPoint(i){return this.x*=i.x,this.y*=i.y,this},_divByPoint(i){return this.x/=i.x,this.y/=i.y,this},_unit(){return this._div(this.mag()),this},_perp(){let i=this.y;return this.y=this.x,this.x=-i,this},_rotate(i){let t=Math.cos(i),e=Math.sin(i),n=t*this.x-e*this.y,s=e*this.x+t*this.y;return this.x=n,this.y=s,this},_rotateAround(i,t){let e=Math.cos(i),n=Math.sin(i),s=t.x+e*(this.x-t.x)-n*(this.y-t.y),r=t.y+n*(this.x-t.x)+e*(this.y-t.y);return this.x=s,this.y=r,this},_round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this},constructor:qn};qn.convert=function(i){if(i instanceof qn)return i;if(Array.isArray(i))return new qn(+i[0],+i[1]);if(i.x!==void 0&&i.y!==void 0)return new qn(+i.x,+i.y);throw new Error("Expected [x, y] or {x, y} point format")};var Xh=class{constructor(t,e,n,s,r){for(this.properties=Object.create(null),this.extent=n,this.type=0,this.id=void 0,this._pbf=t,this._geometry=-1,this._keys=s,this._values=r;t.pos<e;){let o=t.readVarint();if(o===8)this.id=t.readVarint();else if(o===18){let a=t.readVarint()+t.pos;for(;t.pos<a;){let l=s[t.readVarint()],c=r[t.readVarint()];this.properties[l]=c}}else o===24?this.type=t.readVarint():(o===34&&(this._geometry=t.pos),t.skip(o))}}loadGeometry(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=[],s,r=1,o=0,a=0,l=0;for(;t.pos<e;){if(o<=0){let c=t.readVarint();if(r=c&7,o=c>>3,o===0)continue}if(o--,r===1)a+=t.readSVarint(),l+=t.readSVarint(),s&&n.push(s),s=[new qn(a,l)];else if(r===2)a+=t.readSVarint(),l+=t.readSVarint(),s&&s.push(new qn(a,l));else if(r===7)s&&s.push(s[0].clone());else throw new Error(`unknown command ${r}`)}return s&&n.push(s),n}bbox(){if(this._geometry<0)throw new Error("feature has no geometry");let t=this._pbf;t.pos=this._geometry;let e=t.readVarint()+t.pos,n=1,s=0,r=0,o=0,a=1/0,l=-1/0,c=1/0,h=-1/0;for(;t.pos<e;){if(s<=0){let u=t.readVarint();if(n=u&7,s=u>>3,s===0)continue}if(s--,n===1||n===2)r+=t.readSVarint(),o+=t.readSVarint(),r<a&&(a=r),r>l&&(l=r),o<c&&(c=o),o>h&&(h=o);else if(n!==7)throw new Error(`unknown command ${n}`)}return[a,c,l,h]}toGeoJSON(t,e,n){let s=this.extent*Math.pow(2,n),r=this.extent*t,o=this.extent*e,a=this.loadGeometry();function l(f){return[(f.x+r)*360/s-180,360/Math.PI*Math.atan(Math.exp((1-(f.y+o)*2/s)*Math.PI))-90]}function c(f){return f.map(l)}let h;if(this.type===1){let f=[];for(let m of a)f.push(m[0]);let d=c(f);h=f.length===1?{type:"Point",coordinates:d[0]}:{type:"MultiPoint",coordinates:d}}else if(this.type===2){let f=a.map(c);h=f.length===1?{type:"LineString",coordinates:f[0]}:{type:"MultiLineString",coordinates:f}}else if(this.type===3){let f=gv(a),d=[];for(let m of f)d.push(m.map(c));h=d.length===1?{type:"Polygon",coordinates:d[0]}:{type:"MultiPolygon",coordinates:d}}else throw new Error("unknown feature type");let u={type:"Feature",geometry:h,properties:this.properties};return this.id!=null&&(u.id=this.id),u}};Xh.types=["Unknown","Point","LineString","Polygon"];function gv(i){let t=i.length;if(t<=1)return[i];let e=[],n,s;for(let r=0;r<t;r++){let o=vv(i[r]);o!==0&&(s===void 0&&(s=o<0),s===o<0?(n&&e.push(n),n=[i[r]]):n&&n.push(i[r]))}return n&&e.push(n),e}function vv(i){let t=0;for(let e=0,n=i.length,s=n-1,r,o;e<n;s=e++)r=i[e],o=i[s],t+=(o.x-r.x)*(r.y+o.y);return t}var Zy=typeof TextDecoder>"u"?null:new TextDecoder("utf-8");var yv={leto:[["#b39a50",1.9,"#bfa353"],["#c0a75c",2,"#c9ad5c"],["#4f6a2b",2.7,"#557a2a",.75],["#a8a057",1.6,"#b0a558"],["#5a7a30",1.1,"#5f8a2e"],["#b49c62",.42,"#bfa566",.25,"balik"],["#a8922c",1.6,"#d6ae1e",.75],["#54682f",.9,"#4f7a2c",.75],["#7a6146",0]],jar:[["#4f8430",.9,"#4f9a2c",.25],["#5c9038",.75,"#5fa534",.25],["#765d43",0],["#c6b01f",1.8,"#e0c61c",.5],["#806749",0],["#568a32",.9,"#58963a"],["#7a6245",.4,"#5fa03a",.75],["#649540",.7,"#68a83c",.25],["#6b5540",0]],jesen:[["#a58f5b",.42,"#b59a5c",.25,"balik"],["#654f39",0],["#5a4634",0],["#94793f",2.5,"#a5864a",.75],["#6a6b3a",.32,"#5f9036",.25],["#5f7a38",.4,"#5a9434",.25],["#64783a",.8,"#6d8238"],["#705840",0],["#ab9560",.4,"#b89e62",.25]],zima:[["#58452f",0],["#64503a",0],["#5a6a38",.34,"#4f7a30",.25],["#4f6434",.36,"#4a7430",.25],["#948055",.4,"#a88f58",.25],["#87734a",.36,"#9c8450",.25],["#6f6a42",.45,"#7c7444"],["#523f2d",0],["#7d6845",.4,"#8f7748",.75]]},_v=yv.leto;var qh={uSn:{value:new It(9999,0)},uAlt:{value:0},uRok:{value:new O(0,0,0)},uMok:{value:0},uKraj:{value:0}},Yh=`
uniform vec2 uSn; uniform float uAlt,uMok;
float snehN(float n,float y){ float c=uSn.y*smoothstep(uSn.x-110.0,uSn.x+140.0,y+uAlt+(n-0.5)*170.0), t=mix(0.86,-0.12,c); return smoothstep(t,t+0.2,n)*step(0.01,c); }
float sneh(vec3 w,float ny){ return snehN(mtN(w.xz*0.013)*0.4+mtN(w.xz*0.09)*0.3+mtN(w.xz*0.8)*0.3,w.y)*smoothstep(0.3,0.7,ny); }
const vec3 SNF=vec3(0.76,0.81,0.88);`;function Yn(i,t,e,n){let s=i.onBeforeCompile;return i.customProgramCacheKey=()=>"sneh-"+t,i.onBeforeCompile=(r,o)=>{s&&s.call(i,r,o),Object.assign(r.uniforms,qh),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`).replace("#include <project_vertex>",`#include <project_vertex>
{ vec4 sw=vec4(transformed,1.0);
#ifdef USE_INSTANCING
sw=instanceMatrix*sw;
#endif
vSw=(modelMatrix*sw).xyz; vSy=inverseTransformDirection(transformedNormal,viewMatrix).y; }`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSw; varying float vSy;`+n+Yh).replace("#include <alphatest_fragment>",`diffuseColor.rgb=mix(diffuseColor.rgb,SNF,sneh(vSw,vSy)*${e.toFixed(2)});
#include <alphatest_fragment>`)},i}var $n=-.6;function ai(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var uo=(i,t)=>(Math.imul(i,73856093)^Math.imul(t,19349663))>>>0,Zn=`
uniform vec3 uRok; uniform float uKraj;
float mtH(vec2 p){ p=fract(p*vec2(0.1031,0.1030)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
float mtN(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mtH(i),mtH(i+vec2(1,0)),f.x),mix(mtH(i+vec2(0,1)),mtH(i+vec2(1,1)),f.x),f.y); }
vec3 meadow(vec2 p){
  float a=mtN(p*0.011)*0.6+mtN(p*0.037+17.0)*0.4, b=mtN(p*0.16+5.0)*0.6+mtN(p*0.55)*0.4;
  vec3 c=mix(vec3(0.075,0.135,0.022),vec3(0.155,0.205,0.045),smoothstep(0.25,0.75,a));
  c=mix(c,vec3(0.21,0.205,0.07),smoothstep(0.62,0.9,a*0.55+b*0.5)*0.55);
  float g=dot(c,vec3(0.3,0.6,0.1)); c=mix(c,vec3(1.10,0.93,0.50)*g,uRok.x*0.8); c=mix(c,vec3(1.30,1.02,0.38)*g,uRok.y*0.5); c=mix(c,vec3(0.62,1.28,0.30)*g*1.1,uRok.z*0.55);
  c=mix(c,vec3(1.24,1.02,0.55)*dot(c,vec3(0.3,0.6,0.1)),uKraj*0.42*(1.0-uRok.x)*(1.0-uRok.z*0.7)*(0.6+0.8*a));
  return c*(0.78+0.44*b);
}`;function Mv(i,t,e,n=!0){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new Te(s);return n&&(r.colorSpace=pe),r.anisotropy=8,r}function xr(i,t){let e=ai(i==="needle"||i==="mak"?11:23);return Mv(256,256,(n,s)=>{if(n.clearRect(0,0,s,s),i==="needle"||i==="mak"){let r=i==="needle"?[52,84,44]:t==="zima"?null:t==="jesen"?[186,138,38]:t==="jar"?[116,158,62]:[92,128,58],o=(a,l,c,h,u)=>{let f=a+Math.cos(c)*h,d=l+Math.sin(c)*h;if(n.strokeStyle=r?"#4a3a28":"#7a6650",n.lineWidth=(r?2.5:4.5)-u,n.beginPath(),n.moveTo(a,l),n.lineTo(f,d),n.stroke(),r)for(let m=0;m<h/1.6;m++){let g=m/(h/1.6),x=a+(f-a)*g,p=l+(d-l)*g,v=.7+e()*.5;n.strokeStyle=`rgb(${r[0]*v|0},${r[1]*v|0},${r[2]*v|0})`,n.lineWidth=1.8;for(let _ of[-1,1]){let y=c+_*(.7+e()*.4),T=9+e()*7;n.beginPath(),n.moveTo(x,p),n.lineTo(x+Math.cos(y)*T,p+Math.sin(y)*T),n.stroke()}}if(u<1)for(let m=1;m<9;m++)for(let g of[-1,1])o(a+(f-a)*m/9,l+(d-l)*m/9,c+g*.85,h*.42*(1.1-m/9),u+1)};o(6,s/2,0,s-24,0)}else if(i==="tuft")for(let r=0;r<34;r++){let o=e()*6.28,a=Math.sqrt(e())*s*.3,l=s/2+Math.cos(o)*a,c=s/2+Math.sin(o)*a,h=.62+e()*.55;for(let u=0;u<46;u++){let f=e()*6.28,d=s*(.09+e()*.09);n.strokeStyle=`rgb(${66*h*(.85+e()*.3)|0},${100*h|0},${52*h|0})`,n.lineWidth=2,n.beginPath(),n.moveTo(l,c),n.lineTo(l+Math.cos(f)*d,c+Math.sin(f)*d),n.stroke()}}else if(t==="zima"){let r=(o,a,l,c,h)=>{let u=o+Math.cos(l)*c,f=a+Math.sin(l)*c,d=.8+e()*.4;if(n.strokeStyle=`rgb(${122*d|0},${108*d|0},${94*d|0})`,n.lineWidth=h,n.beginPath(),n.moveTo(o,a),n.lineTo(u,f),n.stroke(),c>16)for(let m=0;m<3;m++){let g=.35+e()*.65;r(o+(u-o)*g,a+(f-a)*g,l+(e()-.5)*1.9,c*(.45+e()*.25),Math.max(1.8,h*.66))}};for(let o=0;o<5;o++)r(s/2,s/2,o/5*6.28+e()*.5,s*(.27+e()*.1),4)}else{let r=t==="jesen"?[[196,120,34],[176,86,28],[206,158,50],[140,110,42]]:t==="jar"?[[108,150,52],[122,164,62]]:[[88,122,46]];for(let o=0;o<(t==="jesen"?170:230);o++){let a=e()*6.28,l=Math.sqrt(e())*s*.43,c=s/2+Math.cos(a)*l,h=s/2+Math.sin(a)*l,u=.65+e()*.6,f=8+e()*8;n.save(),n.translate(c,h),n.rotate(e()*6.28);let d=r[e()*r.length|0];n.fillStyle=`rgb(${d[0]*u|0},${d[1]*u|0},${d[2]*u|0})`,n.beginPath(),n.ellipse(0,0,f,f*.55,0,0,6.3),n.fill(),n.strokeStyle="rgba(210,230,150,.25)",n.beginPath(),n.moveTo(-f,0),n.lineTo(f,0),n.stroke(),n.restore()}}})}var gr=class{constructor(){this.p=[],this.n=[],this.uv=[],this.c=[],this.i=[]}quad(t,e,n,s,r){let o=this.p.length/3;for(let[a,l]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let c=t.clone().addScaledVector(e,a).addScaledVector(n,l);this.p.push(c.x,c.y,c.z);let h=typeof s=="function"?s(c):s;this.n.push(h.x,h.y,h.z),this.uv.push(a/2+.5,l/2+.5),this.c.push(r[0],r[1],r[2])}this.i.push(o,o+1,o+2,o,o+2,o+3)}geo(){let t=new ve;return t.setAttribute("position",new Ht(this.p,3)),t.setAttribute("normal",new Ht(this.n,3)),t.setAttribute("uv",new Ht(this.uv,2)),t.setAttribute("color",new Ht(this.c,3)),t.setIndex(this.i),t}},fe=(i,t,e)=>new O(i,t,e);function fo(i,t={}){let e=ai(i),n=t.H||15,s=new gr;for(let r=1.2;r<n-.2;r+=(.42+(n-r)*.018)*(t.st||1)){let o=1-r/n,a=.35+(t.w||3.3)*Math.pow(o,t.e||.85),l=Math.max(4,Math.round(5+o*5)),c=e()*6.28;for(let h=0;h<l;h++){let u=c+(h+e()*.5)/l*6.28,f=a*(.8+e()*.35),d=-.28-o*.22+e()*.12,m=fe(Math.cos(u)*Math.cos(d),Math.sin(d),Math.sin(u)*Math.cos(d)),g=fe(-Math.sin(u),(e()-.5)*.5,Math.cos(u)).normalize(),x=.75+e()*.3,p=fe(Math.cos(u)*.75,.75,Math.sin(u)*.75).normalize(),v=.8+.5*(1-o)*e();s.quad(m.clone().multiplyScalar(f/2).add(fe(0,r,0)),m.multiplyScalar(f/2),g.multiplyScalar(f*.36*x),p,[v,v,v])}}return s.quad(fe(0,n-.5,0),fe(0,.8,0),fe(.3,0,0),fe(0,1,0),[1,1,1]),s.quad(fe(0,n-.5,0),fe(0,.8,0),fe(0,0,.3),fe(0,1,0),[1,1,1]),{leaf:s.geo(),trunk:new ze(.03,.24,n,7).translate(0,n/2,0),tex:t.tex||"needle",H:n,W:8,bark:t.bark}}function Mi(i,t,e,n={}){let s=ai(i),r=new gr,o=[],a=(n.t||[1,1,1]).map(d=>d*1.3),[l,c]=n.y||[.42,.36];for(let d=0;d<(n.n||9);d++){let m=s()*6.28,g=d?e*.27*(.5+s()*.7):0;o.push([fe(Math.cos(m)*g,t*(l+s()*c),Math.sin(m)*g),e*(.2+s()*.1)*(n.b||1)])}let h=fe(0,t*.56,0),u=n;if(n.vis)for(let d=0;d<90;d++){let m=s()*6.28,g=e*(.28+s()*.2),x=fe(Math.cos(m)*g,t*(.2+s()*.4),Math.sin(m)*g),p=.7+s()*.35;r.quad(x,fe(-Math.sin(m)*.45,0,Math.cos(m)*.45),fe(Math.cos(m)*.12,1.25,Math.sin(m)*.12),fe(Math.cos(m),.5,Math.sin(m)).normalize(),[p*a[0],p*a[1],p*a[2]])}for(let[d,m]of o)for(let g=0;g<(u.f||44);g++){let x=fe(s()-.5,s()-.42,s()-.5).normalize(),p=d.clone().addScaledVector(x,m*(.72+s()*.35)),v=.62+s()*.5,_=fe(s()-.5,s()-.5,s()-.5).cross(x).normalize(),y=x.clone().cross(_).normalize().addScaledVector(x,(s()-.5)*.9).normalize(),T=.62+.55*Math.min(1,p.distanceTo(h)/(e*.46));r.quad(p,_.multiplyScalar(v),y.multiplyScalar(v),p.clone().sub(h).normalize().lerp(x,.4).add(fe(0,.25,0)).normalize(),[T*(.92+s()*.16)*a[0],T*a[1],T*.9*a[2]])}let f=u.k||1;return{leaf:r.geo(),trunk:new ze(.13*f,.3*f,t*.6,7).translate(0,t*.3,0),tex:"leaf",H:t*1.02,W:e*1.15,bark:u.bark}}function bv(i){let t=ai(i),e=16,n=new gr,s=[],r=new Vt,o=a=>fe(Math.sin(a*.35)*.12,a,Math.cos(a*.29)*.1-.1);for(let a=0;a<9;a++){let l=o(e*a*.1),c=o(e*(a+1)*.1),h=c.clone().sub(l),u=h.length();r.geo(new ze(.25-(a+1)*.019,.25-a*.019,u,8,1,!0),16777215,new Et().compose(l.add(c).multiplyScalar(.5),new ke().setFromUnitVectors(fe(0,1,0),h.normalize()),fe(1,1,1)))}for(let a=0;a<11;a++){let l=a/10,c=a*2.4+t()*.7,h=e*(.55+l*.37),u=a===10?0:2.15*Math.sqrt(1-l*.72)*(.75+t()*.3),f=fe(Math.cos(c)*u,h+.5,Math.sin(c)*u),d=1.45-l*.35+t()*.2;s.push([f,d]);let m=o(h-.55);u&&r.rod([m.x,m.y,m.z],[f.x*.85,f.y-.2,f.z*.85],.05,16777215,5)}for(let[a,l]of s)for(let c=0;c<40;c++){let h=t()*6.28,u=t()*1.35-.35,f=Math.sqrt(Math.max(0,1-Math.min(1,u)**2)),d=fe(Math.cos(h)*f,Math.min(1,u),Math.sin(h)*f),m=a.clone().add(fe(d.x*l,d.y*l*.52,d.z*l).multiplyScalar(.62+t()*.4)),g=.4+t()*.2,x=fe(t()-.5,t()-.5,t()-.5).cross(d).normalize(),p=d.clone().cross(x).normalize().addScaledVector(d,(t()-.5)*1.1).normalize(),v=.6+.42*(d.y*.5+.5)+t()*.12;n.quad(m,x.multiplyScalar(g),p.multiplyScalar(g),d.clone().add(fe(0,.55,0)).normalize(),[v*.98,v,v*1.02])}return{leaf:n.geo(),trunk:r.build(),tex:"tuft",H:e*1.01,W:7.4,bark:9066040}}var Ev=i=>{let t=Mi(i,11.5,5.4);return t.trunk=new ze(.07,.17,8.4,7).translate(0,4.2,0),t.bark=13223611,t};function Sv(i){let t=ai(i),e=new gr;for(let n=0;n<150;n++){let s=t()*6.28,r=Math.sqrt(t())*2.4,o=.25+(1-(r/2.6)**2)*1.5*(.5+t()*.5),a=fe(Math.cos(s)*r*.4,1,Math.sin(s)*r*.4).normalize(),l=fe(t()-.5,t()-.5,t()-.5).cross(a).normalize(),c=a.clone().cross(l).addScaledVector(a,.6+t()*.5).normalize(),h=.55+o*.28+t()*.12;e.quad(fe(Math.cos(s)*r,o,Math.sin(s)*r),l.multiplyScalar(.5),c.multiplyScalar(.5),a,[h*.95,h,h*.9])}return{leaf:e.geo(),trunk:new ze(.05,.1,.8,5).translate(0,.4,0),tex:"tuft",H:2.3,W:5.6}}var Vf=[2,3,4,6,8,9,10,11,15].map(i=>"dr=="+i+".0").join("||"),Wf="float prel(vec2 p){ return fract(52.9829189*fract(dot(floor(p),vec2(0.06711056,0.00583715)))); }",wv="smoothstep(uNr-46.0,uNr-8.0,distance(";function Gf(i,t,e){let n=i.onBeforeCompile,s=i.customProgramCacheKey;return i.customProgramCacheKey=()=>"prel-"+e+(e==="kmen"?"":s.call(i)),i.onBeforeCompile=(r,o)=>{n&&n.call(i,r,o),Object.assign(r.uniforms,t),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uNr; uniform vec3 uAt; varying float vFd;`).replace("#include <project_vertex>",`#include <project_vertex>
vFd=0.0;
#ifdef USE_INSTANCING
vFd=${wv}(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz,uAt.xz));
#endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying float vFd; `+Wf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd>0.0&&prel(gl_FragCoord.xy)<vFd) discard;`)},i}var Qa=class{constructor(t,e){this.scene=e,this.nearR=110,this.CAP=1500,this.last=null,this.u={uNr:{value:110},uAt:{value:new O(1e9,0,0)},uHole:{value:0}};let n={needle:xr("needle"),leaf:xr("leaf"),tuft:xr("tuft"),mak:xr("mak")},s=r=>Gf(new Ne({color:r||5062451}),this.u,"kmen");this.types=[fo(1),fo(2),Mi(5,11,8.5),Mi(8,8,7),Mi(9,2.2,2.8),bv(3),Ev(12),fo(21),Mi(31,21,4.6,{n:15,y:[.12,.78],b:1.25,f:26,t:[.95,1.02,.95]}),Mi(33,16,13,{n:13,b:.95,f:46,t:[.86,.92,.85],k:1.7}),Mi(35,9.5,9,{n:8,y:[.5,.3],f:34,vis:1,t:[1.12,1.12,1.1],k:1.5}),Mi(37,12.5,7.6,{n:8,y:[.5,.36],b:.85,f:30,t:[1.18,1.12,.85],bark:6181186}),fo(39,{H:16,st:1.5,w:2.9,e:.7,tex:"mak",bark:7033152}),Sv(41),fo(43,{H:18,w:2.7,e:.55,bark:7828330}),Mi(45,4.6,4.8,{n:6,y:[.5,.26],f:30,t:[1.05,1.08,.95],k:.6})].map(r=>{let o=new Ne({map:n[r.tex],alphaTest:.42,side:Le,vertexColors:!0});o.onBeforeCompile=l=>{l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_begin>",te.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},Yn(o,"list"+(r.tex==="leaf"?1:2),r.tex==="leaf"||r.tex==="mak"?.55:.8,Zn),Gf(o,this.u,"list");let a=(l,c)=>{let h=new En(l,c,this.CAP);return h.count=0,h.frustumCulled=!1,h.castShadow=h.receiveShadow=!0,e.add(h),h};return{...r,map:n[r.tex],leafM:a(r.leaf,o),trunkM:a(r.trunk,s(r.bark))}}),this.renderer=t,this.atlas(t)}rok(t){if(this.obd===t)return;this.obd=t;let e={leaf:xr("leaf",t),mak:xr("mak",t)};for(let n of this.types)e[n.tex]&&(n.map=e[n.tex],n.leafM.material.map=n.map);this.kresliAtlas(),this.last=null}atlas(t){let s=this.types.length,r=new kn(192*s,512,{type:gs,generateMipmaps:!0,minFilter:mi,samples:4}),o=new Bt;this.kresliAtlas=()=>{let d=t.getClearAlpha();t.getClearColor(o),t.setRenderTarget(r),t.setClearColor(2898968,0),t.clear(),this.types.forEach((m,g)=>{let x=new hn,p=new js(-m.W/2,m.W/2,m.H,0,.1,60);p.position.set(0,0,30),x.add(new xt(m.leaf,new Se({map:m.map,alphaTest:.35,side:Le,vertexColors:!0})),new xt(m.trunk,new Se({color:m.bark||5062451}))),r.viewport.set(g*192+6,0,180,512),r.scissor.set(g*192,0,192,512),r.scissorTest=!0,t.setRenderTarget(r),t.render(x,p)}),r.scissorTest=!1,t.setRenderTarget(null),t.setClearColor(o,d)},this.kresliAtlas();let a=[],l=[],c=[],h=[];for(let[d,m]of[[1,0],[0,1]]){let g=a.length/3;for(let[x,p]of[[-1,0],[1,0],[1,1],[-1,1]]){a.push(d*x/2,p,m*x/2);let v=fe(d*x*.6,.35+p*.6,m*x*.6).normalize();l.push(v.x,v.y,v.z),c.push(x/2+.5,p)}h.push(g,g+1,g+2,g,g+2,g+3)}this.quad={p:new Ht(a,3),n:new Ht(l,3),uv:new Ht(c,2),ix:h};let u=this.impM=new Ne({map:r.texture,alphaTest:.3,side:Le}),f=this.types.map(d=>`vec2(${d.W.toFixed(2)},${d.H.toFixed(2)})`).join(",");u.onBeforeCompile=d=>{Object.assign(d.uniforms,this.u,qh),d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
${Zn}${Yh}
attribute vec4 ia; attribute vec3 ib; uniform float uNr; uniform vec3 uAt; varying float vT; varying float vSk; varying float vFd; varying float vLi; const vec2 WH[${s}]=vec2[${s}](${f});`).replace("#include <uv_vertex>",`#include <uv_vertex>
vMapUv=vec2((ib.x+0.03125+uv.x*0.9375)/${s}.0,uv.y); vT=ib.z;`).replace("#include <beginnormal_vertex>","float cr=cos(ib.y),sr=sin(ib.y); vec3 objectNormal=vec3(normal.x*cr-normal.z*sr,normal.y,normal.x*sr+normal.z*cr);").replace("#include <begin_vertex>","vec2 wh=WH[int(ib.x+0.5)]*ia.w; vec3 transformed=vec3(position.x*wh.x,position.y*wh.y,position.z*wh.x); transformed.xz=vec2(transformed.x*cr-transformed.z*sr,transformed.x*sr+transformed.z*cr); vec3 wb=(modelMatrix*vec4(ia.xyz,1.0)).xyz; float nd=distance(wb.xz,uAt.xz); if(nd<uNr-46.0) transformed*=0.0; vFd=uNr>50.0?smoothstep(uNr-46.0,uNr-8.0,nd):1.0; transformed+=ia.xyz; { float dr=floor(ib.x+0.5); vLi=("+Vf+")?1.0:0.0; vSk=sneh(wb,1.0)*(("+Vf+")?0.34:0.52)*(0.45+0.55*position.y); }"),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vT; varying float vSk; varying float vFd; varying float vLi; `+Wf).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vFd<1.0&&prel(gl_FragCoord.xy)>=vFd) discard;`).replace("#include <map_fragment>",`#include <map_fragment>
float lm=dot(diffuseColor.rgb,vec3(0.33)); diffuseColor.rgb*=vT*mix(0.92,0.6,vLi); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.76,0.81,0.88),vSk*(0.55+0.45*smoothstep(0.02,0.12,lm)));`).replace("#include <normal_fragment_begin>",te.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))}}between(t,e,n){let s=new Set,r=200,o=n[0]-t.x,a=n[1]-t.y,l=n[2]-t.z,c=o*o+l*l||1e-9,h=7;for(let u=Math.floor((Math.min(t.x,n[0])-h)/r);u<=Math.floor((Math.max(t.x,n[0])+h)/r);u++)for(let f=Math.floor((Math.min(t.z,n[2])-h)/r);f<=Math.floor((Math.max(t.z,n[2])+h)/r);f++){let d=e.ch.get(u+","+f);if(!(!d||!d.trees))for(let m of d.trees){let g=this.types[m[3]],x=g.W*m[4]*.5+1,p=((m[0]-t.x)*o+(m[2]-t.z)*l)/c;p=p<0?0:p>1?1:p,Math.hypot(t.x+o*p-m[0],t.z+l*p-m[2])<x&&t.y+a*p<m[1]+g.H*m[4]+.5&&s.add(m)}}return s}impostors(t,e,n,s){let r=new Float32Array(t.length*4),o=new Float32Array(t.length*3),a=new Fn,l=1e9,c=-1e9;t.forEach((u,f)=>{r.set([u[0]-e,u[1],u[2]-n,u[4]],f*4),o.set([u[3],u[5],u[6]],f*3),l=Math.min(l,u[1]),c=Math.max(c,u[1]+20)});let h=new Ia;return h.setAttribute("position",this.quad.p),h.setAttribute("normal",this.quad.n),h.setAttribute("uv",this.quad.uv),h.setIndex(this.quad.ix),h.setAttribute("ia",new ds(r,4)),h.setAttribute("ib",new ds(o,3)),h.instanceCount=t.length,a.center.set(100,(l+c)/2,100),a.radius=150+(c-l)/2,h.boundingSphere=a,s&&(a.radius=9e3,a.center.set(0,0,0),this.farM||(this.farM=this.impM.clone(),this.farM.onBeforeCompile=u=>{this.impM.onBeforeCompile(u),u.uniforms.uNr=this.u.uHole},this.farM.customProgramCacheKey=()=>"far")),new xt(h,s?this.farM:this.impM)}update(t,e,n){let s=n?this.between(t,e,n):null,r=s?s.size+":"+[...s].reduce((p,v)=>p+v[0]*7+v[2],0).toFixed(1):"";if(this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=this.nearR,this.last&&this.last.key===r&&Math.hypot(t.x-this.last.x,t.z-this.last.z)<8)return;this.last={x:t.x,z:t.z,key:r};let o=this.nearR,a=200,l=new Et,c=new ke,h=fe(0,1,0),u=fe(0,0,0),f=fe(1,1,1),d=new Bt,m=this.types.map(()=>0),g=Math.floor(t.x/a)*a,x=Math.floor(t.z/a)*a;for(let p=Math.floor((t.x-o)/a);p<=Math.floor((t.x+o)/a);p++)for(let v=Math.floor((t.z-o)/a);v<=Math.floor((t.z+o)/a);v++){let _=e.ch.get(p+","+v);if(!(!_||!_.trees))for(let y of _.trees){if(s&&s.has(y)||Math.hypot(y[0]-t.x,y[2]-t.z)>=o||m[y[3]]>=this.CAP)continue;let T=this.types[y[3]],w=m[y[3]]++;c.setFromAxisAngle(h,y[5]),u.set(y[0]-g,y[1],y[2]-x),f.setScalar(y[4]),l.compose(u,c,f),d.setScalar(y[6]),T.leafM.setMatrixAt(w,l),T.leafM.setColorAt(w,d),T.trunkM.setMatrixAt(w,l)}}this.types.forEach((p,v)=>{for(let _ of[p.leafM,p.trunkM])_.count=m[v],_.visible=m[v]>0,_.position.set(g,0,x),_.instanceMatrix.needsUpdate=!0,_.instanceColor&&(_.instanceColor.needsUpdate=!0)}),this.u.uAt.value.set(t.x,0,t.z),this.u.uNr.value=o}};var Jh="0123456789/-,.abcdefABCDEFGHIJKL",Yi=8,Zh=null;function Xf(){if(Zh)return Zh;let i=document.createElement("canvas"),t=64,e=96;i.width=t*Yi,i.height=e*4;let n=i.getContext("2d");n.fillStyle="#fff",n.textAlign="center",n.textBaseline="middle",n.font="700 88px Arial, sans-serif",[...Jh].forEach((r,o)=>n.fillText(r,(o%Yi+.5)*t,(Math.floor(o/Yi)+.55)*e,t-6));let s=new Te(i);return s.anisotropy=8,Zh=new Ne({alphaMap:s,alphaTest:.4,vertexColors:!0})}var tc=class{constructor(){this.p=[],this.n=[],this.c=[],this.u=[]}text(t,e,n,s,r,o=9){t=[...String(t)].filter(u=>Jh.includes(u));let a=s*.6;a*t.length>o&&(s*=o/(a*t.length),a=o/t.length);let l=-n[1],c=n[0],h=new Bt(r);t.forEach((u,f)=>{let d=Jh.indexOf(u),m=(f-t.length/2)*a,g=m+a,x=d%Yi/Yi,p=1-Math.floor(d/Yi)/4,v=[[m,-s/2,x,p-.25],[g,-s/2,x+1/Yi,p-.25],[g,s/2,x+1/Yi,p],[m,s/2,x,p]];for(let _ of[0,1,2,0,2,3]){let[y,T,w,A]=v[_];this.p.push(e[0]+n[0]*y,e[1]+T,e[2]+n[1]*y),this.n.push(l,0,c),this.c.push(h.r,h.g,h.b),this.u.push(w,A)}})}get empty(){return!this.p.length}build(){let t=new ve;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["uv",this.u,2]])t.setAttribute(e,new Ht(n,s));return t}},vr=15856108,bi=1447962,$h=9278102,Tv=12854813,Av=15909376;function Rv(i,t,e,n,s,r=2.45){for(let o of[1,-1]){let a=t-s*r*o,l=e+n*r*o;if(i.net.near(a,l,5)<r-.2)continue;let c=i.blocked(a,l,4);if(!(c&&c(a,l,.2)))return[a,l]}return null}function qf(i,t,e,n,s,r){let o=e.t==="km",a=Rv(n,e.x,e.z,e.fx,e.fz,e.t==="s"?2.75:2.45);if(!a||n.obj&&n.obj("znacka",a[0],a[1],e.y-.6,.6,3.2,{zt:e.t,v:e.v}))return;let l=a[0]-s,c=a[1]-r,h=e.y,u=[-e.fz,e.fx],f=Math.atan2(-e.fx,-e.fz),d=(p,v,_)=>[l+u[0]*p-e.fx*(_+.05),h+v,c+u[1]*p-e.fz*(_+.05)],m=(p,v=.035,_=$h)=>i.rod([l,h+$n-.2,c],[l,h+p,c],v,_,6),g=(p,v,_,y)=>o?i.box(l,h+p,c,v,_,.075,y,f):i.box(...d(0,p,0),v,_,.03,y,f),x=(p,v,_,y,T)=>t.text(p,d(0,v,.025),u,_,y,T);if(o){let p=Math.floor(e.v/1e3),v=Math.round(e.v%1e3/100),_=v===0;m(_?1:.75);let y=_?1.15:.9,T=Math.max(.3,String(p).length*.15+.08);g(y,T,.52,vr);for(let w of[1,-1]){let A=.042*w,S=[u[0]*w,u[1]*w],E=[l-e.fx*A,0,c-e.fz*A];t.text(p,[E[0],h+y+.12,E[2]],S,.24,bi,T-.05),t.text(v,[E[0],h+y-.13,E[2]],S,.2,bi)}return}if(e.t==="v"){m(2.35),g(2.1,.5,.62,bi),i.box(...d(0,2.1,.006),.44,.56,.03,vr,f),x(e.v,2.1,.36,bi,.4);return}if(e.t==="w"){m(1.95);let p=(v,_,y)=>i.tri(d(-v,2.1+v*.62,_),d(0,2.1-v*1,_),d(v,2.1+v*.62,_),y);p(.52,.03,bi),p(.44,.036,Av),i.tri(d(.52,2.42,0),d(0,1.58,0),d(-.52,2.42,0),$h),t.text(e.v,d(0,2.17,.045),u,.26,bi,.46);return}if(e.t==="k"){for(let p=0;p<6;p++)i.rod([l,h+$n+p*.42,c],[l,h+$n+(p+1)*.42,c],.075,p%2?vr:Tv,8);return}if(e.t==="z"){m(1.75),g(1.75,1.5,.46,bi),i.box(...d(0,1.75,.006),1.44,.4,.03,vr,f);for(let p of[-.42,0,.42]){let v=(_,y)=>d(p+_,1.75+y,.026);i.quad(v(-.17,-.2),v(-.03,-.2),v(.17,.2),v(.03,.2),bi)}return}if(e.t==="s"){m(1.5,.05,vr);let p=Math.max(-.5,Math.min(.5,e.v/24));for(let v of[1,-1]){let _=p*v,y=.62,T=Math.cos(_)*y,w=Math.sin(_)*y,A=.055*v,S=(E,M)=>[l+u[0]*E*v-e.fx*A,h+1.35+M,c+u[1]*E*v-e.fz*A];i.quad(S(0,-.13),S(T,w-.13),S(T,w+.13),S(0,.13),vr),i.quad(S(0,.13),S(T,w+.13),S(T,w-.13),S(0,-.13),$h),t.text(Math.abs(e.v),[l+u[0]*.3*v-e.fx*(A+.012*v),h+1.35+w*.48,c+u[1]*.3*v-e.fz*(A+.012*v)],[u[0]*v,u[1]*v],.19,bi)}}}function Yf(i,t,e,n,s){let r=e.rows.length,{mx:o,mz:a,Y:l,W:c,a:h}=s,u=[-h[1],h[0]],f=Math.atan2(-h[1],h[0]),d=(m,g,x)=>[o+h[0]*m+u[0]*g,l+x,a+h[1]*m+u[1]*g];if(e.n&&n%6===2){let g=Math.max(.5,e.n.length*.26+.16);i.box(...d(0,0,3),g,.52,.07,1196175,f);for(let x of[1,-1])t.text(e.n,d(0,.045*x,3),[-h[0]*x,-h[1]*x],.36,16777215,g-.1)}if(e.k===1&&n===Math.floor(r/2)&&c>1.9&&s.je("pristresok",2.1,2.8)){let g=Math.min(1.5,c-1),x=s.vol*(c/2-g/2-.12);for(let p of[-1.9,1.9])for(let v of[-g/2,g/2])i.rod(d(x+v,p,0),d(x+v,p,2.35),.04,5991024);i.box(...d(x,0,2.42),g+.35,.08,4.2,4082256,f).box(...d(x+(s.vol||1)*g/2,0,1.25),.03,1.8,3.8,10466491,f).box(...d(x+(s.vol||1)*(g/2-.3),0,.45),.4,.05,3,9067052,f);for(let p of[-1.9,1.9])i.box(...d(x,p,1.25),g,1.8,.03,10466491,f)}if(e.k===2&&n>r*.25&&n<r*.75&&c>2&&s.je("strecha",s.L/2,4.2)){let m=c-.5;i.box(...d(0,0,3.75),m,.12,s.L+.05,7173240,f).box(...d(0,0,3.62),.24,.16,s.L+.05,5002072,f);for(let g of[-1,1])i.box(...d(g*m/2,0,3.7),.05,.3,s.L+.05,5002072,f);n%2&&i.rod(d(0,0,0),d(0,0,3.7),.1,5002072,8)}}var ys=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Te(n);return s.wrapS=s.wrapT=bn,s.colorSpace=pe,s.anisotropy=8,s},Cv=()=>ys(256,256,(i,t)=>{let e=ai(17);i.fillStyle="#e6e2da",i.fillRect(0,0,t,t);for(let n=0;n<5200;n++){let s=176+e()*79|0;i.fillStyle=`rgba(${s},${s-6},${s-16},.75)`;let r=e()*t,o=e()*t,a=1.2+e()*2.6;i.fillRect(r,o,a,a),i.fillStyle="rgba(60,50,40,.22)",i.fillRect(r,o+a,a,1)}}),Pv=()=>ys(256,256,(i,t)=>{let e=ai(23);i.fillStyle="#9c8f83",i.fillRect(0,0,t,t);for(let n=0;n<8;n++)for(let s=-1;s<4;s++){let r=.8+e()*.35;i.fillStyle=`rgb(${172*r|0},${84*r|0},${56*r|0})`,i.fillRect(s*64+(n%2?32:0)+2,n*32+2,60,28)}}),yr=null,Zf=()=>{if(yr)return yr;let i=(t,e)=>new ie({map:t,vertexColors:!0,roughness:e});return yr={omietka:i(Cv(),.95),tehla:i(Pv(),.9)},Yn(yr.omietka,"st-omietka",.92,Zn),Yn(yr.tehla,"st-tehla",.92,Zn),yr},Zi=class extends Vt{constructor(t){super(),this.m=t,this.u=[]}kvader(t,e,n,s,r,o,a=16777215){let l=e-t,c=s-n,h=o-r,u=new Re(l,c,h),f=u.attributes.uv,d=[[h,c,r,n],[h,c,r,n],[l,h,t,r],[l,h,t,r],[l,c,t,n],[l,c,t,n]];for(let g=0;g<24;g++){let x=d[g>>2];f.setXY(g,(f.getX(g)*x[0]+x[2])/this.m,(f.getY(g)*x[1]+x[3])/this.m)}let m=u.toNonIndexed();return this.u.push(...m.attributes.uv.array),this.geo(m,a,new Et().setPosition((t+e)/2,(n+s)/2,(r+o)/2))}build(){let t=super.build();return t.setAttribute("uv",new Ht(this.u,2)),t}},Kh=new Map;function $f(i,t,e,n,s,r,o,a){Kh.has(a)||Kh.set(a,new ie({map:ys(e,Math.round(e*t/i),a),transparent:!0,roughness:.8,polygonOffset:!0,polygonOffsetFactor:-2}));let l=new xt(new Me(i,t),Kh.get(a));return l.position.set(s,r,o),l.rotation.y=n,l.receiveShadow=!0,l}var Iv={modra:["#a9dcf2","#3f86bd","#17191c","#5e2769"],ohen:["#ffe07a","#d8452a","#1c1412","#f3f0e6"],zelena:["#d4f07a","#3c8f3a","#10180f","#e9c93a"],chrom:["#f4f6f7","#8f989e","#14171a","#b3262a"],ruzova:["#ffc4e4","#c2368c","#1c0f1a","#54c0c4"]},Jf=i=>()=>(i=i*16807%2147483647)/2147483647,$i=(i,t="modra",e=7)=>(n,s,r)=>{let o=Jf(e*7919+1),[a,l,c,h]=Iv[t],u=[...i],f=u.length;n.lineJoin="round",n.textAlign="center",n.textBaseline="middle";for(let x=0;x<30;x++)n.fillStyle=[h,l,c,h][x%4],n.globalAlpha=.8,n.beginPath(),n.arc(s*(.06+.88*x/29),r*(.5+(x%2?.2:-.24)+(o()-.5)*.1),r*(.05+o()*.09),0,7),n.fill();n.globalAlpha=1;let d=Math.min(r*.68,s*1.18/f),m=u.map((x,p)=>[x,s*(.5+(p-(f-1)/2)*.86/f),r*(.53+(p%2?.035:-.035)),(o()-.5)*.24,.94+o()*.16]),g=x=>{for(let[p,v,_,y,T]of m)n.save(),n.translate(v,_),n.rotate(y),n.scale(T,T*1.12),n.font=`900 ${d}px "Arial Black", Arial, sans-serif`,x(p),n.restore()};g(x=>{n.strokeStyle=h,n.lineWidth=d*.3,n.strokeText(x,0,0)}),g(x=>{n.strokeStyle=n.fillStyle=c,n.lineWidth=d*.17;for(let p=0;p<5;p++)n.strokeText(x,d*.016*p,d*.016*p)}),g(x=>{let p=n.createLinearGradient(0,-d*.42,0,d*.42);p.addColorStop(0,a),p.addColorStop(.55,l),p.addColorStop(1,a),n.fillStyle=p,n.fillText(x,0,0),n.strokeStyle="rgba(255,255,255,.8)",n.lineWidth=d*.018,n.strokeText(x,-d*.018,-d*.018)});for(let x=0;x<7;x++){let p=s*(.1+o()*.8),v=r*.8;n.strokeStyle=c,n.lineWidth=d*.014,n.beginPath(),n.moveTo(p,v),n.lineTo(p,v+r*(.06+o()*.1)),n.stroke()}},_r=(i,t=3)=>(e,n,s)=>{let r=Jf(i*104729+3),o=["Edo","VLK 87","\u0160ina","RUDO","\u0164uk","max","Ko\u013Eaj","ZETA","oko","BUM"];r(),e.lineCap=e.lineJoin="round",e.textAlign="center",e.textBaseline="middle";for(let a=0;a<t;a++){let l=o[r()*o.length|0],c=n/t,h=c*(a+.5),u=s*(.38+r()*.24),f=Math.min(s*.5,c*1.5/l.length);e.save(),e.translate(h,u),e.rotate(-.06-r()*.14),e.transform(1,0,-.22,1,0,0),e.font=`italic 700 ${f}px "Segoe Script", "Brush Script MT", "Comic Sans MS", cursive`,e.strokeStyle=e.fillStyle=["#16181a","#2447a0","#a3262c","#1c1d20","#1f6b3a"][r()*5|0],e.lineWidth=f*.07,e.fillText(l,0,0),e.strokeText(l,0,0);let d=c*.36;e.beginPath(),e.moveTo(-d,f*.52),e.quadraticCurveTo(0,f*.72,d,f*.44),e.lineTo(d*.5,f*.74),e.stroke(),e.lineWidth=f*.03;for(let m=0;m<3;m++){let g=(r()-.5)*d*1.6;e.beginPath(),e.moveTo(g,f*.3),e.lineTo(g,f*(.6+r()*.5)),e.stroke()}e.restore()}},Kf=(i,t,e)=>{i.fillStyle="#5a86cf";for(let[o,a,l]of[[.14,.22,.09],[.3,.12,.07],[.72,.1,.08],[.88,.25,.1],[.09,.5,.07]])for(let c=0;c<5;c++)i.beginPath(),i.arc(t*o+Math.cos(c*1.257)*e*l*.7,e*a+Math.sin(c*1.257)*e*l*.7,e*l*.6,0,7),i.fill();let n=t*.24,s=t*.52,r=t*.12;i.lineWidth=e*.035,i.strokeStyle="#e9d23e",i.fillStyle="#2f7d44",i.beginPath(),i.moveTo(n,e),i.lineTo(n,e*.4+r),i.quadraticCurveTo(n,e*.4,n+r,e*.4),i.lineTo(n+s-r,e*.4),i.quadraticCurveTo(n+s,e*.4,n+s,e*.4+r),i.lineTo(n+s,e),i.fill(),i.stroke();for(let o of[-1,1])i.fillStyle="#eef0ea",i.beginPath(),i.arc(t*.5+o*t*.11,e*.6,e*.085,0,7),i.fill(),i.fillStyle="#16181a",i.beginPath(),i.arc(t*.5+o*t*.1,e*.61,e*.04,0,7),i.fill();i.strokeStyle="#16181a",i.lineWidth=e*.025,i.beginPath(),i.arc(t*.5,e*.72,e*.13,.4,2.74),i.stroke()};var vt=.34,je=vt+3.3,ec=14600364,jh=13350813,Ei=10328204,_s=9383723,Ms=4869195,jf=11840408,Qf=7039591,vn=[-28,-6.2,62,19];function Lv(i,t,e){let n=t/vn[2],s=(()=>{let o=91;return()=>(o=o*16807%2147483647)/2147483647})();i.fillStyle="#5f5e5c",i.fillRect(0,0,t,e);for(let o=0;o<6e4;o++){let a=62+s()*72|0;i.fillStyle=`rgba(${a},${a},${a-5},.4)`;let l=.8+s()*.9;i.fillRect(s()*t,s()*e,l,l)}i.scale(n,n),i.translate(-vn[0],-vn[1]);for(let o=0;o<95;o++){let a=vn[0]+s()*vn[2],l=vn[1]+s()*vn[3],c=.8+s()*3.4,h=i.createRadialGradient(a,l,0,a,l,c),u=s()<.6?"150,144,130":"50,50,50";h.addColorStop(0,`rgba(${u},.34)`),h.addColorStop(1,`rgba(${u},0)`),i.fillStyle=h,i.fillRect(a-c,l-c,2*c,2*c)}i.lineCap=i.lineJoin="round",i.strokeStyle="rgba(70,70,71,.75)",i.lineWidth=.65,i.beginPath(),i.moveTo(15.2,12),i.lineTo(14.6,3),i.lineTo(15.6,-6),i.stroke();let r=o=>{for(let[a,l]of[["rgba(48,46,42,.8)",.1],["rgba(104,116,52,.85)",.07]])i.strokeStyle=a,i.lineWidth=l,l<.1&&i.setLineDash([.9,.5,.3,.8]),i.beginPath(),o.forEach(([c,h],u)=>{if(!u)i.moveTo(c,h);else{let[f,d]=o[u-1];i.quadraticCurveTo((f+c)/2+(s()-.5)*.6,(d+h)/2+(s()-.5)*.6,c,h)}}),i.stroke(),i.setLineDash([])};r([[5,1.8],[10,1.4],[17,.6],[24,1.2],[33,.4]]),r([[8,-5.2],[14,-4.6],[23,-4.9],[33,-4.4]]),r([[20,.8],[21.5,5],[20.6,11]]),r([[27,1],[28.4,6],[31,9]]),r([[-26,8.1],[-15,7.8],[-4,8.3],[7,7.6]]),r([[9,11],[10,6.5],[9.4,1.5]]);for(let[o,a,l]of[[6.6,-1.4,2.1],[8,-.8,1.9],[7.1,.2,1.6]]){let c=i.createRadialGradient(o,a,l*.3,o,a,l);c.addColorStop(0,"rgba(150,145,133,.42)"),c.addColorStop(1,"rgba(150,145,133,0)"),i.fillStyle=c,i.fillRect(o-l,a-l,2*l,2*l)}for(let[o,a]of[[18.6,1.9],[12.4,.2]]){i.fillStyle="#55504a",i.beginPath(),i.arc(o,a,.42,0,7),i.fill(),i.fillStyle="#6d5a4b",i.beginPath(),i.arc(o,a,.34,0,7),i.fill(),i.strokeStyle="#453d36",i.lineWidth=.03;for(let l=-2;l<3;l++)i.beginPath(),i.moveTo(o-.26,a+l*.11),i.lineTo(o+.26,a+l*.11),i.stroke()}i.strokeStyle="rgba(214,212,204,.7)",i.lineWidth=.14,i.beginPath(),i.moveTo(11.2,1.2),i.lineTo(13,2.6),i.moveTo(11.3,2.7),i.lineTo(12.9,1.1),i.stroke()}var nc=null,Dv=()=>(nc||(nc=new ie({map:ys(2048,Math.round(2048*vn[3]/vn[2]),Lv),roughness:.95,polygonOffset:!0,polygonOffsetFactor:-1}),Yn(nc,"st-asfalt",.92,Zn)),nc);function ic(i,t,e,n,s,r=.55,o=.28,a=!1){let l=Math.round(s/(a?1.6:1.1)),c=a?12173251:4931384,h=(u,f,d)=>{let m=r+(o-r)*u/l;return[t+f*m,n+s*u/l,e+d*m]};for(let[u,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){i.rod(h(0,u,f),h(l,u,f),.045,c,4);for(let d=0;d<6&&!a;d++)i.rod(h(d*.35,u*1.02,f*1.02),h((d+1)*.35,u*1.02,f*1.02),.055,d%2?15252764:1776669,4)}for(let u=0;u<l;u++)for(let[f,d,m,g]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])u%2?i.rod(h(u,f,d),h(u+1,m,g),.02,c,3):i.rod(h(u,m,g),h(u+1,f,d),.02,c,3);if(a){for(let u of[.4,-2.6])for(let f=0;f<3;f++){let d=f*2.094+.5,m=t+Math.cos(d)*.75,g=e+Math.sin(d)*.75;i.box(m,n+s+u,g,.16,2.1,.32,15001318,-d)}for(let u of[-.7,-3.7])i.box(t,n+s+u,e,1.7,.06,1.7,10133925);i.rod([t,n+s,e],[t,n+s+3,e],.03,10133925,4);return}for(let u of[0,-1.6]){i.box(t,n+s+u,e,3.4,.14,.14,c);for(let f of[-1.5,0,1.5])i.rod([t+f,n+s+u,e],[t+f,n+s+u+.42,e],.06,7024418,6)}}var we={vlaky:$i("VLAKY","modra",3),liptov:$i("LIPTOV","zelena",5),gorila:$i("GORILA","chrom",9),r350:$i("350","ohen",4),trat:$i("TRA\u0164","ruzova",6),rusen:$i("RU\u0160E\u0147","ohen",8),vlachy:$i("VLACHY","modra",12),p1:_r(3,1),p2:_r(8,3),p3:_r(15,2),p4:_r(21,3),p5:_r(33,1)};function td(i,t,e,n,s,r=2.6){let l=(n-s)/3,c=5915704,h=r/2,u=t,f=n;for(let d=0;d<3;d++){let m=Math.round(l/.165),g=5.5/m,x=l/m;for(let S=0;S<m;S++)i.box(u+(S+.5)*g,f-(S+1)*x-.35+x/2,e,g,x+.7,r,S%2?10854550:9999242);let p=u+5.5,v=f-l;i.box(p+2/2,v-.45,e,2,.9,r,10328204);for(let S of[-1,1]){let E=e+S*(h+.09),M=(H,q)=>[u+5.5*H,f-l*H+q,E],P=[M(0,-1.1),M(1,-1.1),M(1,.28),M(0,.28)],W=P.map(([H,q,K])=>[H,q,K+S*.16]);S>0?(i.quad(...W,10196619),i.quad(...[...P].reverse(),10196619)):(i.quad(...[...W].reverse(),10196619),i.quad(...P,10196619)),i.quad(...S>0?[P[3],W[3],W[2],P[2]].reverse():[P[3],W[3],W[2],P[2]],11315100);for(let H of[.65,1.05])i.rod(M(0,H),M(1,H),.028,c,5).rod(M(1,H),[p+2,v+H,E],.028,c,5);for(let H of[0,.5,1])i.rod(M(H,-.2),M(H,2.55),.05,c,6);i.rod(M(-.12,2.55+l*0),M(1.12,2.55),.05,c,6)}for(let S of[0,.5,1])i.rod([u+5.5*S,f-l*S+2.5,e-h-.1],[u+5.5*S,f-l*S+2.5,e+h+.1],.045,c,5);let _=30,y=0,T=1,w=S=>f+2.72-(l-.42)*S,A=(S,E)=>[u-.35+(5.5+2+.55)*S,w(S)+(E%2?.055:0),e-h-.4+(r+.8)*E/_];for(let S=0;S<_;S++){let E=S%2?10261891:11577749;i.quad(A(y,S),A(y,S+1),A(T,S+1),A(T,S),E),i.quad(A(T,S),A(T,S+1),A(y,S+1),A(y,S),7301726)}for(let S=0;S<4;S++){let E=.08+S*.27,M=u-.35+(5.5+2+.55)*E;i.rod([M,w(E)+.1,e-h-.4],[M,w(E)+.1,e+h+.4],.035,6117196,4)}u=p+2,f=v}}function zv(i,t){let e=new re,n=new Vt,s=new Zi(1.1),r=new Zi(.62),o=[],a=.42,l=(x,p,v,_,y=je,T=ec)=>{r.kvader(x-.03,p+.03,-.7,vt+a,v-.03,_+.03),s.kvader(x,p,vt+a,y,v,_,T)};l(0,4.7,-.35,4.6),l(-17.6,0,-1.7,4.6),l(-22.6,-17.6,-3.4,4.6),l(-37.2,-22.6,-1.8,4.6),l(-40.2,-27.4,3.3,9.5,je+1,ec),n.box(-6.35,vt-.55,-3.05,22.5,1.1,2.72,5983559).box(2.4,vt-.55,-1.02,4.99,1.1,1.4,5983559),n.box(6,.3-.6,-5.05,92,1.2,2.3,Qf).box(-30,vt-.62,-3.1,14.8,1.16,2.7,Qf);let c=(x,p,v=.52)=>{r.kvader(x-v/2-.05,x+v/2+.05,vt-.1,vt+.46,p-v/2-.05,p+v/2+.05),s.kvader(x-v/2,x+v/2,vt+.46,vt+2.66,p-v/2,p+v/2,ec)};for(let x of[4.42,-1.7,-7.8,-13.9])c(x,-4.1);c(4.42,-1.55),s.kvader(-17.6,4.7,vt+2.66,je,-4.36,-3.84,jh),s.kvader(4.16,4.7,vt+2.66,je,-3.84,-.35,ec);for(let x of[-1.7,-7.8,-13.9])s.kvader(x-.2,x+.2,vt+2.8,je,-3.84,-1.7,jh);r.kvader(-.42,.05,vt,vt+1.75,-1.76,-1.3),n.box(-6.5,je-.03,-2.2,22.2,.05,4.2,9078397);let h=(x,p,v,_,y=je)=>{let T=(x+p)/2,w=(v+_)/2,A=p-x,S=_-v;n.box(T,y+.08,w,A-.1,.16,S-.1,Ei).box(T,y+.2,w,A,.13,S,_s).box(T,y+.33,w,A+.1,.14,S+.1,10237490).box(T,y+.42,w,A-.1,.06,S-.1,Ms)};h(-18,5.45,-4.95,5.35),h(-23.4,-17,-4.952,5.352),h(-37.9,-22.8,-2.5,5.348),h(-40.9,-26.7,2.7,10.15,je+1);let u=je+.62;for(let x=-37;x<5;x+=3)n.rod([x,je+.4,.4],[x,u,.4],.012,Ms,4),x<3&&n.rod([x,u,.4],[x+3,u,.4],.008,Ms,4);for(let[x,p]of[[-12,2.4],[-25,1.6]])s.kvader(x-.35,x+.35,je+.4,je+1.35,p-.3,p+.3,jh),n.box(x,je+1.4,p,.86,.1,.76,Ei);n.box(4.71,vt+.45+1.03,.68,.05,2.06,1.12,jf).box(5,vt+2.72,.6,.86,.12,1.95,Ei).box(5.02,vt+2.81,.6,.92,.05,2.02,_s);{let x=vt+2.84,p=vt+3.06,v=[4.72,p,-.35],_=[4.72,p,1.5],y=[5.44,x,1.6],T=[5.44,x,-.4];n.quad(v,_,y,T,_s),n.tri(_,[4.72,x,1.6],y,_s),n.tri(v,T,[4.72,x,-.4],_s)}for(let x=0;x<3;x++)n.box(4.72+(1.05-x*.32)/2,vt+.075+x*.15,.68,1.05-x*.32,.15,1.42-x*.05,x%2?9143930:Ei);for(let x of[-.08,1.44]){let p=(v,_)=>[4.76+v*1,vt+.45*(1-v)+_,x];n.rod(p(0,1),p(1,.92),.02,10504255).rod(p(0,.12),p(1,.1),.015,10504255);for(let v=0;v<=8;v++)n.rod(p(v/8,0),p(v/8,1-v*.01),v%8?.009:.02,10504255,4)}for(let[x,p]of[[4.62,-4.42],[-18.2,4.7],[-8.5,4.7]])n.rod([x,vt,p],[x,je,p],.045,4013888,8);let f=(x,p,v,_=1.2,y=1.15,T=vt+1.95,w=0)=>{n.box(x,T,p+v*.02,_+.14,y+.14,.07,14275782).box(x,T,p+v*.045,_,y,.05,w?jf:2239539).box(x,T-y/2-.1,p+v*.07,_+.24,.05,.16,_s),w||n.box(x,T,p+v*.07,.05,y,.03,14275782).box(x,T+y*.18,p+v*.07,_,.04,.03,14275782)},d=(x,p,v,_=7027244)=>n.box(x,vt+1.04,p+v*.02,1.12,2.12,.08,14275782).box(x,vt+1.02,p+v*.05,.96,2.02,.06,_).box(x+.36,vt+1.02,p+v*.1,.04,.16,.05,12172480);f(-3.4,-1.7,-1),d(-5.9,-1.7,-1),f(-8.6,-1.7,-1,1.2,1.15,vt+1.95,1),f(-11.2,-1.7,-1),d(-15.2,-1.7,-1,5595226),f(-20.1,-3.4,-1,2.6,1.3);for(let x of[-25,-28.4,-31.8,-35.2])f(x,-1.8,-1);for(let x of[-3,-7,-11,-15])f(x,4.6,1);d(-20.4,4.6,1),f(-24.6,4.6,1);for(let x of[-30.5,-34,-37.5])f(x,9.5,1,1,.9,vt+1.85);n.box(-27.37,vt+3.1,7.6,.06,1.35,2.3,12174536);for(let x=0;x<4;x++)n.box(.8+x*1.05,vt+2.45,4.62,.26,.75,.06,2762790);n.rod([-27.3,vt,4.75],[-27.3,je+1,4.75],.05,_s,6),r.kvader(-2.4,-.42,vt,vt+1.2,-1.77,-1.68);for(let x of[-10,-12.9]){n.box(x,vt+.46,-2.1,1.7,.05,.42,3092787).box(x,vt+.78,-1.86,1.7,.36,.05,3092787);for(let p of[-.7,.7])n.box(x+p,vt+.23,-2.08,.06,.46,.4,2303270)}n.box(2.9,vt+.46,-.78,1.7,.05,.42,3092787).box(2.9,vt+.78,-.5,1.7,.36,.05,3092787);for(let x of[-.7,.7])n.box(2.9+x,vt+.23,-.74,.06,.46,.4,2303270);{let x=new xt(new Me(3.4,.5),t(i,{h:150}));x.position.set(-4.75,je-.32,-4.375),x.rotation.y=Math.PI,e.add(x)}for(let x of[1.4,-4.7,-10.8])o.push([x,je-.09,-2.9,1.2,.18]);o.push([5,vt+2.63,.6,.25,.25]);{n.box(-29,.38+1.1,-18.2-.75,6,2.1,.06,3875874).box(-29,.38+2.24,-18.2,6.3,.08,1.8,5909030).box(-29,.38+.45,-18.2-.5,5.4,.06,.38,7162412);for(let y of[-3,3])n.box(-29+y,.38+1.1,-18.2,.06,2.1,1.5,3875874);for(let y of[-3,0,3])n.rod([-29+y,.38,-18.2+.72],[-29+y,.38+2.2,-18.2+.72],.035,Ms)}{let x=[[4.75,-6.2],[33.2,-6.2],[33.2,-2],[32.6,5.5],[33.8,9.6],[31.5,12.2],[24,12],[15,12.4],[9,11.6],[4.6,10.1],[-8,9.7],[-18,9.9],[-27.3,9.5],[-27.3,6.5],[-14,6.3],[-2,6.6],[4,6.1],[5.1,4.8]],p=new Ra(new $r(x.map(([T,w])=>new It(T,-w)))).rotateX(-Math.PI/2),v=p.attributes.position,_=p.attributes.uv;for(let T=0;T<v.count;T++)_.setXY(T,(v.getX(T)-vn[0])/vn[2],1-(v.getZ(T)-vn[1])/vn[3]);let y=new xt(p,Dv());y.position.y=.32,y.receiveShadow=!0,e.add(y)}{let y=vt+6;s.kvader(33.4,43,-.7,y-.5,-1.7,4.1,13087901),s.kvader(33.4-.03,43+.03,-.7,vt+.6,-1.7-.05,4.1+.05,10326146),s.kvader(33.4-.12,33.4+.28,vt+.6,y+.75,-1.7-.12,4.1+.12,12758937),n.box(33.4+.08,y+.8,(-1.7+4.1)/2,.5,.1,4.1- -1.7+.34,Ei),n.box((33.4+43)/2+.3,y-.4,(-1.7+4.1)/2,43-33.4+.5,.22,4.1- -1.7+1.5,Ei).box((33.4+43)/2+.3,y-.26,(-1.7+4.1)/2,43-33.4+.4,.08,4.1- -1.7+1.4,Ms),s.kvader(43,50,-.7,vt+4.6,-1.7+.15,4.1-.1,13483173),n.box(46.6,vt+4.7,1.25,7.4,.2,6.3,Ei).box(46.6,vt+4.83,1.25,7.3,.07,6.2,Ms);let T=(A,S,E,M)=>n.box(A,vt+3.5,S,E+(M?0:.16),.86,M?E+.16:.05,13815231).box(A+(M?.02:0),vt+3.5,S-(M?0:.02),M?.05:E,.7,M?E:.05,3423554).box(A+(M?.04:0),vt+3.5,S-(M?0:.04),M?.05:.06,.7,M?.06:.05,13815231);T(44.8,-1.7+.13,1.7),T(47.9,-1.7+.13,1.7),T(50.02,0,1.7,1),T(50.02,2.6,1.7,1),n.box(41.6,vt+1.5,-1.7-.02,1.7,3,.07,6252395).box(41.6,vt+1.5,-1.7-.06,.03,2.9,.03,4015175);let w=33.4-.13;n.box(w,vt+1.72,2.05,.06,3.44,2.7,9344927);for(let A of[-1,1]){n.box(w-.04,vt+1.7,2.05+A*.65,.05,3.3,1.24,11844806);for(let S of[.05,1.1,2.15,3.33])n.box(w-.075,vt+S,2.05+A*.65,.03,.09,1.24,10660790)}n.box(w-.08,vt+1.75,1.5,.02,.36,.26,13914154).box(w-.09,vt+1.82,1.44,.02,.18,.12,15921124).box(w-.1,vt+1.12,1.95,.05,.05,.16,3882818);for(let A=0;A<4;A++){let S=35.4+A*2.15;n.box(S,vt+2.3,4.1+.01,1.05,2.3,.05,7170656).box(S,vt+2.2,4.1+.03,.95,2.1,.04,10462604).box(S,vt+3.05,4.1+.05,.55,.5,.04,14869212).box(S,vt+3.05,4.1+.07,.42,.37,.03,3752522).box(S,vt+1.1,4.1+.09,1.2,.06,.18,Ei);for(let E=1;E<8;E++)n.box(S,vt+1.15+E*.26,4.1+.052,.95,.015,.01,8357231)}n.rod([33.4+.35,vt,4.1+.14],[33.4+.35,y-.5,4.1+.14],.055,12170140,8);for(let A of[35.6,38.4])f(A,-1.7,-1,1.1,1.2,vt+3.2);for(let A of[36.5,38,39.5])n.rod([A,y-.25,.4],[A,y+.7,.4],.07,7024418,6).box(A,y+.75,.4,.5,.06,.3,Ms)}for(let[x,p,v]of[[13.2,-5.1,-1],[15.5,-19.4,1],[-44,-4.6,-1]]){let _=p+v*(p<-10?5.6:4.8);n.rod([x,-.4,p],[x,8.3,p],.15,3813933,10);for(let y=0;y<12;y++)n.rod([x,.36+y*.17,p],[x,.53+y*.17,p],.158,y%2?1776669:15778586,10);n.rod([x,6.95,p],[x,6.95,_],.03,5982784).rod([x,5.9,p],[x,6.9,_],.025,5982784).rod([x,6.95,p],[x,6.95,p+v*.5],.075,7024418,8)}for(let[x,p]of[[11.6,-4.9],[29,-4.9],[21,11.6]]){let v=p<0?1:-1;n.box(x,vt,p,.5,.14,.5,Ei).rod([x,vt,p],[x,vt+5.2,p],.055,10134182,8).rod([x,vt,p],[x,vt+1,p],.085,10134182,8).box(x,vt+5.22,p+v*.25,.26,.09,.75,6121067),o.push([x,vt+5.16,p+v*.3,.2,.5])}ic(n,31.6,-4.6,.2,10.5),ic(n,34.5,-22.6,-.6,11.4),ic(n,40.5,-4.9,.2,9.4),ic(n,30.7,26.3,-1,40,1.15,.42,!0);for(let x of[-1.5,0,1.5])for(let p of[0,-1.6]){let v=[31.6+x,11.1+p,-4.6],_=[34.5+x,11.2+p,-22.6],y=v;for(let T=1;T<=6;T++){let w=T/6,A=[v[0]+(_[0]-v[0])*w,v[1]+(_[1]-v[1])*w-2.4*w*(1-w),v[2]+(_[2]-v[2])*w];n.rod(y,A,.012,2236962,3),y=A}p||n.rod(v,[38+x,vt+6.75,.4],.012,2236962,3)}td(n,54.6,-7.95,.74,-6.65),n.box(53.95,.3,-7.95,1.4,.86,2.9,10328204),td(n,56.4,-21.9,.72,-6.6),n.box(54.6,.27,-20.4,3.7,.88,5.8,10328204);for(let[x,p]of[[[56.4,.7,-17.6],[56.4,.7,-20.5]],[[52.9,.7,-17.55],[56.4,.7,-17.55]],[[52.9,.7,-23.25],[56.4,.7,-23.25]]]){for(let v of[.55,1.05])n.rod([x[0],x[1]+v,x[2]],[p[0],p[1]+v,p[2]],.028,5915704,5);for(let v of[0,.5,1])n.rod([x[0]+(p[0]-x[0])*v,.6,x[2]+(p[2]-x[2])*v],[x[0]+(p[0]-x[0])*v,1.78,x[2]+(p[2]-x[2])*v],.035,5915704,5)}let m=Math.PI/2,g=(x,p,v,_,y,T,w)=>e.add($f(x,p,x>2.4?1024:512,v,_,y,T,w));g(3.05,1.75,m,4.735,vt+1.28,3.02,we.vlaky),g(1.05,.8,m,4.742,vt+1.75,.68,we.p1),g(3.6,1.6,Math.PI,2,vt+1.5,-.385,we.rusen),g(3.1,1.2,Math.PI,-10,vt+.68,-1.79,we.liptov),g(2.3,1.1,Math.PI,-13.4,vt+1.3,-1.79,we.p3),g(3.4,1.15,Math.PI,-20.1,vt+.66,-3.44,we.gorila),g(3.4,1.2,Math.PI,-26.7,vt+.68,-1.84,we.r350),g(3,1.2,Math.PI,-33.5,vt+1,-1.84,we.p4),g(3,1.2,0,-5,vt+.68,4.64,we.trat),g(3.2,1.2,0,-13,vt+.68,4.64,we.rusen),g(2,1.1,0,-9,vt+.9,4.64,we.p2),g(3.6,1.6,m,-27.36,vt+1.15,7.1,we.vlachy),g(3.2,1.4,0,2.4,vt+1.05,4.64,we.p3);for(let[x,p]of[[4.42,we.p1],[-1.7,we.p5],[-7.8,we.p1],[-13.9,we.p5]])g(.48,.7,m,x+.265,vt+1.35,-4.1,p),g(.48,.7,Math.PI,x,vt+1.5,-4.365,p);return g(.48,.7,m,4.685,vt+1.4,-1.55,we.p5),g(1.9,1.35,-m,33.24,vt+.72,-.55,Kf),g(1.2,.8,-m,33.24,vt+1.95,-.75,we.p1),g(2.4,1.3,-m,33.19,vt+.95,2.05,we.p4),g(4.6,1.7,Math.PI,37.2,vt+1.35,-1.76,we.liptov),g(4.4,1.8,Math.PI,46.4,vt+1.4,-1.6,we.gorila),g(3.6,1.6,m,50.05,vt+1.3,1.6,we.rusen),g(1.4,.9,Math.PI,41.6,vt+1.5,-1.81,we.p1),g(2.8,1.5,0,-30.5,1.35,-18.91,we.trat),g(2.6,1.4,0,-27.6,1.35,-18.91,we.r350),g(3.4,1.5,Math.PI,-29,1.35,-18.99,we.gorila),{G:e,b:n,o:s,t:r,svetla:o}}var ed={nazov:"Liptovsk\xE9 Vlachy",p:[194747001,490877774],os:[17.3,-3.5],podlazia:1,zem:.28,casti:[[-17.6,4.7,-4.4,4.6],[-22.6,-17.6,-3.4,4.6],[-37.2,-22.6,-1.8,4.6],[-40.2,-27.4,3.3,9.5],[33.3,50,-1.7,4.2]],obrys:[[4.7,-4.4],[4.7,4.6],[-27.4,4.6],[-27.4,9.5],[-40.2,9.5],[-40.2,3.3],[-37.2,3.3],[-37.2,-1.8],[-22.6,-1.8],[-22.6,-3.4],[-17.6,-3.4],[-17.6,-4.4]],plocha:[-42,53,-4.9,12.5],postav:zv};var Qh={"Liptovsk\xE9 Vlachy":ed};var Rn=11774874,Si=10261636,nd=8222570,t0=4408906,Uv=14998723,sc=2973608,Jn=11875370,e0=2304817,kv=10465466,Nv=2047817,Tt=-1.2,id=null,Fv=()=>id||(id=new ie({roughness:.35,map:ys(256,512,(i,t,e)=>{let n=i.createLinearGradient(0,0,0,e);n.addColorStop(0,"#39443f"),n.addColorStop(.45,"#5d716d"),n.addColorStop(1,"#a9c0c0"),i.fillStyle=n,i.fillRect(0,0,t,e);let s=5,r=()=>(s=s*16807%2147483647)/2147483647;for(let o=0;o<420;o++){let a=r()*t,l=e*(.12+r()*.5);i.fillStyle=`rgba(${200+r()*55|0},${222+r()*33|0},${222+r()*33|0},${.1+r()*.35})`,i.fillRect(a,l,1+r()*2.5,e-l)}})}));function Ov(){let i=new re,t=new Vt,e=new Zi(1.6),n=new Zi(.62),s=[],r=(h,u,f,d,m,g,x)=>t.box((h+u)/2,(f+d)/2,(m+g)/2,u-h,d-f,g-m,x),o=(h,u=sc)=>{for(let f=1;f<h.length;f++){let[d,m,g]=h[f-1],[x,p,v]=h[f],_=Math.hypot(x-d,v-g),y=Math.max(1,Math.round(_/1.8));for(let T of[.4,.75,1.1])t.rod([d,m+T,g],[x,p+T,v],T>1?.045:.03,u,5);for(let T=0;T<=y;T++){let w=T/y,A=d+(x-d)*w,S=m+(p-m)*w,E=g+(v-g)*w;t.rod([A,S,E],[A,S+1.1,E],.04,u,5)}}},a=[-13.5,-6.2,1.1,8.4],l=.95;r(-14.45,9.35,-20,Tt-1.1,-5.9,20.3,Si),r(-13,8,-18,-17.78,-10.8,-5.9,2442830);for(let h of a)r(h-l,h+l,-20,Tt-1.1,-10.3,-5.9,Rn),r(h-l-.18,h+l+.18,Tt-2.1,Tt-1.1,-10.5,-5.9,Rn),r(h-l-.02,h+l+.02,-20,-16.6,-10.36,-5.9,nd);for(let h=1;h<4;h++){let u=a[h-1]+l,f=a[h]-l,d=(u+f)/2,m=f-u,g=new xt(new Me(m,12.5),Fv());g.position.set(d,-13.4,-6),g.rotation.y=Math.PI,g.receiveShadow=!0,i.add(g),r(u,f,-7.2,-3.4,-6.4,-6.1,4871772);for(let x=0;x<4;x++)r(u,f,-6.9+x*1.1,-6.68+x*1.1,-6.6,-6.4,3687242);r(u,f,-7.3,-7,-6.7,-6,3687242);for(let x of[u+.12,f-.12])r(x-.12,x+.12,-20,Tt-1.1,-7,-6.4,3883847);r(u,f,Tt-1.9,Tt-1.1,-10.1,-9.3,Si)}r(-14.7,9.6,Tt-1.1,Tt-.3,-10.6,20.4,Rn),r(-14.9,9.8,Tt-.3,Tt,-10.8,20.5,10064767);for(let h=1;h<4;h++){let u=(a[h-1]+a[h])/2;r(u-2.5,u+2.5,Tt,Tt+.03,-8.6,-3.4,2896952);for(let f=0;f<6;f++)r(u-2.5,u+2.5,Tt+.03,Tt+.1,-8.4+f*.95,-8.22+f*.95,7309207);for(let f of[-2.55,2.55])r(u+f-.1,u+f+.1,Tt,Tt+.35,-8.7,-3.3,sc)}for(let h=1;h<4;h++){let u=(a[h-1]+a[h])/2;r(u-2.7,u+2.7,Tt,Tt+1.5,2.2,8.4,9149606);for(let f=0;f<18;f++){let d=(m,g)=>[u+Math.cos(m/18*Math.PI)*2.7,Tt+1.5+Math.sin(m/18*Math.PI)*2.7,g];t.quad(d(f,8.4),d(f,2.2),d(f+1,2.2),d(f+1,8.4),kv),t.tri([u,Tt+1.5,2.2],d(f+1,2.2),d(f,2.2),8886692),t.tri([u,Tt+1.5,8.4],d(f,8.4),d(f+1,8.4),8886692)}for(let f=0;f<=5;f++)for(let d=0;d<14;d++){let m=d/14*Math.PI,g=(d+1)/14*Math.PI,x=2.4+f*1.16;t.rod([u+Math.cos(m)*2.74,Tt+1.5+Math.sin(m)*2.74,x],[u+Math.cos(g)*2.74,Tt+1.5+Math.sin(g)*2.74,x],.06,8229019,4)}t.rod([u,Tt+4.2,5.3],[u,Tt+4.9,5.3],.3,8229019,10),r(u-.5,u+.5,Tt,Tt+1.9,2.08,2.22,5072501)}for(let h of[-9.9,-2.6]){for(let u=0;u<8;u++)r(h-2.6,h+2.6,Tt+.35+u*.24,Tt+.48+u*.24,-10.2,-10.02,15790314);for(let u=0;u<=4;u++)t.rod([h-2.6+u*1.3,Tt,-10.05],[h-2.6+u*1.3,Tt+2.25,-10.05],.05,15000797,5)}r(3.2,7.4,Tt,Tt+1.1,-1.8,.8,6258588),r(-13,-10.6,Tt,Tt+1.7,11,14,8360605),r(-6,-2,Tt,Tt+.9,11.4,13.6,6258588),r(2,4.4,Tt,Tt+2.2,11,13.4,12174020),o([[-14.7,Tt,20.2],[-14.7,Tt,-10.6],[-12.7,Tt,-10.6]]),o([[.2,Tt,-10.6],[9.4,Tt,-10.6]]),o([[-14.7,Tt,10],[9.4,Tt,10]]),o([[-14.7,Tt,1.2],[-11,Tt,1.2]]),r(9.3,19.2,Tt-1.3,Tt-.3,-12.2,4.6,Rn),r(9.1,19.4,Tt-.3,Tt,-12.4,4.8,10064767);for(let[h,u]of[[18.6,-11.6],[18.6,-5.6],[13.6,-11.6]])r(h-.55,h+.55,-16,Tt-1.3,u-.55,u+.55,Rn);r(18.3,19.2,-16,Tt-1.3,-1.4,4.6,Rn),r(9.3,19.2,-16,Tt-1.3,3.8,4.6,Si),r(9.4,18.3,-12.6,-12.1,-12,4,7828330),r(11,13.4,-12.1,-9.2,3.6,3.8,5072501),r(9.36,9.5,-12.1,-8.6,-8,-4,e0),r(9.35,19.2,Tt-1.3,Tt,4.6,20.4,Rn);{let h=Tt-1.3,u=(d,m)=>[19.2,m,d],f=(d,m)=>[9.35,m,d];t.quad(u(4.6,h),u(20.4,h),u(20.4,-3.6),u(4.6,-13),Si),t.quad(u(4.6,-13),u(20.4,-3.6),u(20.4,h),u(4.6,h),Si),t.quad(f(4.6,-14),u(4.6,-14),u(4.6,h),f(4.6,h),Rn)}r(-17.3,-14.45,-14,Tt-.6,5.8,20.3,Si),o([[-17.1,Tt-.6,20.2],[-17.1,Tt-.6,6],[-14.9,Tt-.6,6]]),o([[19.1,Tt,20.2],[19.1,Tt,-12.1],[9.6,Tt,-12.1]]),o([[9.6,Tt,4],[9.6,Tt,14]]),r(-13.5,8.5,-6.3,-6.1,20.4,24.5,Nv);for(let h of[-9.9,-2.6,4.7]){r(h-2.8,h+2.8,-12,Tt-1.1,20.3,20.42,1712162);for(let u=0;u<=18;u++)t.box(h-2.7+u*.3,-4.2,20.5,.05,6,.1,5923944)}for(let h of[13.4,19])r(-14,19,Tt,Tt+.12,h-.06,h+.06,7036242);{let u=Tt+.12,f=5.4;for(let d of[-2.4,2.4])for(let m of[13.4,19])t.box(14.2+d,u+.35,m,1.2,.5,.45,3813936),t.rod([14.2+d,u+.5,m],[14.2+d,u+f,m],.2,Jn,8);for(let d of[2.6,f]){for(let m of[13.4,19])r(14.2-2.7,14.2+2.7,u+d-.22,u+d+.22,m-.18,m+.18,Jn);for(let m of[-2.4,2.4])r(14.2+m-.18,14.2+m+.18,u+d-.22,u+d+.22,11.8,21.6,Jn)}for(let d of[-2.4,2.4])t.rod([14.2+d,u+.5,13.4],[14.2+d,u+2.6,19],.08,Jn,5).rod([14.2+d,u+2.6,19],[14.2+d,u+f,13.4],.08,Jn,5);for(let d of[13.4,19])t.rod([14.2-2.4,u+2.6,d],[14.2+2.4,u+f,d],.08,Jn,5).rod([14.2+2.4,u+2.6,d],[14.2-2.4,u+f,d],.08,Jn,5);r(14.2-2.8,14.2+2.8,u+f+.22,u+f+.32,11.6,21.6,9382434),o([[14.2-2.8,u+f+.3,11.6],[14.2+2.8,u+f+.3,11.6],[14.2+2.8,u+f+.3,21.6],[14.2-2.8,u+f+.3,21.6],[14.2-2.8,u+f+.3,11.6]],Jn),r(14.2-2.8,14.2+2.8,u+2.7,u+2.8,11.8,16,9382434),o([[14.2-2.8,u+2.8,11.8],[14.2+2.8,u+2.8,11.8]],Jn),t.box(14.2-.6,u+f+1.1,15.4,2.4,1.5,2.2,Jn).box(14.2+1.2,u+f+.9,18.8,1.4,1.1,1.6,13223096),t.rod([14.2-1.6,u+f+.9,18.8],[14.2+.2,u+f+.9,18.8],.42,8005666,12),t.box(14.2+1.8,u+3.9,12.6,1.7,2,1.6,Jn).box(14.2+1.8,u+4.2,12.6,1.74,.9,1.3,e0),t.box(14.2,u+1.1,20.9,4.2,1.4,.5,8005666);for(let d of[-1.5,1.5])t.rod([14.2+d,u+f,20.9],[14.2+d,u+1.8,20.9],.03,2236962,4)}let c=(h,u=!0)=>{for(let f=1;f<h.length;f++){let[d,m,g]=h[f-1],[x,p,v]=h[f],_=Math.hypot(x-d,p-m),y=-(p-m)/_*.45,T=(x-d)/_*.45,w=[d-y,0,m-T],A=[x-y,0,p-T],S=[x+y,0,p+T],E=[d+y,0,m+T],M=(W,H)=>[W[0],H,W[2]],P=Math.max(1,Math.round(_/6));t.quad(M(A,-20),M(w,-20),M(w,g),M(A,v),Si),t.quad(M(E,-20),M(S,-20),M(S,v),M(E,g),Si),t.quad(M(w,g),M(E,g),M(S,v),M(A,v),10064767),t.quad(M(S,-20),M(A,-20),M(A,v),M(S,v),Rn),t.quad(M(w,-20),M(E,-20),M(E,g),M(w,g),Rn);for(let W=1;W<P;W++){let H=W/P,q=d+(x-d)*H,K=m+(p-m)*H;t.box(q,(g+(v-g)*H-20)/2,K,.12,g+(v-g)*H+19.8,.96,nd,Math.atan2(-(p-m),x-d))}}u&&o(h.map(([f,d,m])=>[f,m,d]))};c([[-14.9,-10.2,-5.4],[-15.6,-20,-8.6],[-17,-40.9,-12.6],[-28,-51,-12.9]]),c([[11.2,-12.4,-10.6],[11,-26,-11.6],[10.6,-41.5,-12.6]]),r(9.6,11.6,-20,-12.6,-43.6,-41.4,Rn);for(let h=0;h<14;h++){let u=h/14;t.box(-28.6-u*1.5,-13.2-h*.34,-51.4-u*4.6,2,.2,.4,11182994,-.3)}for(let h of[-1,1])for(let u of[.6,1.1])t.rod([-28.6+h,-13+u,-51.4],[-30.1+h,-17.6+u,-56],.045,sc,5);for(let h of[[[-15.1,-6,-10.2,-25,-10.6],[-15.6,-13,-11.6,-25,-12.2],[-16,-22,-12.7,-25.5,-13.2],[-17.2,-41.2,-13.1,-27,-14]],[[11.4,-8,-12.2,20,-12.6],[11.4,-14,-12,20,-12.7],[11.2,-26,-12.2,20,-13],[10.9,-41.6,-13,20,-14.6]]])for(let u=1;u<h.length;u++){let[f,d,m,g,x]=h[u-1],[p,v,_,y,T]=h[u],w=[[f,m,d],[p,_,v],[y,T,v],[g,x,d]];t.quad(...f<0?w:w.reverse(),3361039)}{let h=11,u=()=>(h=h*16807%2147483647)/2147483647,f=new Aa(1,0),d=new Et,m=new ke,g=new O;for(let x=0;x<190;x++){let p=-53-u()*52,v=u(),_=x%5===0,y=.35+u()*.55,T=_?9.5+v*4:-19.5-v*5;_&&p>-56||(d.compose(g.set(T,-17.9+v*3.1,p),m.setFromEuler(new He(u()*6,u()*6,u()*6)),new O(y*(.8+u()*.7),y*.75,y*(.8+u()*.6))),t.geo(f,[10722704,9275516,11841183,8157294][u()*4|0],d))}}{let h=[27.5,-.7,19],u=[27.5,-11.6,.5];for(let f of[-1.1,1.1])t.quad([h[0]+f-.15,h[1]+.5,h[2]],[h[0]+f+.15,h[1]+.5,h[2]],[u[0]+f+.15,u[1]+.5,u[2]],[u[0]+f-.15,u[1]+.5,u[2]],10064767),r(h[0]+f-.15,h[0]+f+.15,-13,u[1]+.5,u[2],u[2]+.2,Rn);for(let f=0;f<46;f++){let d=f/46;t.box(27.5,h[1]+(u[1]-h[1])*d,h[2]+(u[2]-h[2])*d,2,.5,.42,f%2?9410720:8358032)}for(let f of[-1.1,1.1])for(let d of[1,1.5])t.rod([27.5+f,h[1]+d,h[2]],[27.5+f,u[1]+d,u[2]],.04,sc,5)}e.kvader(30,48.6,-16,-5.7,-35.6,-21,Uv),r(29.75,48.85,-5.7,-5.35,-35.85,-20.75,14209208),r(30.1,48.5,-5.35,-5.28,-35.5,-21.1,t0),r(38.5,41,-5.3,-4.9,-30,-28,7040366);for(let h of[32.4,35,37.6]){r(h-.6,h+.6,-10.6,-8,-35.72,-35.58,15921382);for(let u of[-.28,.28])r(h+u-.23,h+u+.23,-10.5,-8.1,-35.78,-35.6,e0)}r(39.4,48.4,-9.7,-9.55,-35.75,-35.6,13616813);for(let h of[41.4,45.4])for(let u of[-1.1,0,1.1])t.rod([h+u,-8.3,-35.6],[h+u,-8.1,-36.7],.09,7024418,6).rod([h+u,-8.1,-36.7],[h+u,-11.8,-36.5],.03,2763304,4),r(h+u-.12,h+u+.12,-9.9,-9.4,-36.7,-36.3,5917248);r(48.58,48.7,-12.4,-8.6,-33.5,-30,15789798),r(48.58,48.7,-12.4,-8.6,-28.5,-25,15789798),r(32,35,-12.4,-9,-21.05,-20.9,8358800),r(48.6,51,-13.6,-12.3,-36,-33.5,Si),t.rod([-31,-13,-8],[-31,9,-8],.17,14869730,10).box(-31,9.05,-8,.7,.18,.34,13685456),s.push([-31,8.95,-8,1.2,.4]),t.box(60,-11.4,-11,5,2.6,2.6,9144960,.1).box(60,-10.05,-11,5.4,.15,3,6184279,.1).box(53.5,-11.4,-9.5,3.2,2.5,2.5,2909104,.1),t.box(18,-11.8,-30,1.3,2,.3,5013416).rod([17.4,-13.4,-30],[17.4,-11,-30],.05,t0,5).rod([18.6,-13.4,-30],[18.6,-11,-30],.05,t0,5);for(let[h,u]of[[-13.9,-9.8],[8.8,9.4],[18.7,-11.7]])t.rod([h,Tt,u],[h,Tt+4.4,u],.05,10134182,8),t.box(h,Tt+4.45,u,.7,.1,.3,3817540),s.push([h,Tt+4.37,u,.55,.24]);return{G:i,b:t,o:e,t:n,svetla:s}}var n0=[194472700,490969400],rc=[.62,-.785],Bv=72950,Hv=111200,po=(i,t)=>{let e=Math.hypot(...rc),n=rc[0]/e,s=rc[1]/e;return[Math.round(n0[0]+(i*n-t*s)/Bv*1e7),Math.round(n0[1]-(i*s+t*n)/Hv*1e7)]},sd={nazov:"Vodn\xE1 elektr\xE1re\u0148 Be\u0161e\u0148ov\xE1",druh:"vodn\xE1 elektr\xE1re\u0148",p:n0,os:rc,podlazia:1,dosah:90,casti:[[-17.4,19.2,4.6,20.4],[-14.5,19.2,-12.2,4.6],[30,48.6,-35.6,-21],[21.2,30,-26.1,-19.7]],obrys:[[-17.4,20.4],[-17.4,5.9],[-14.7,5.9],[-14.7,-10.6],[9.2,-10.6],[9.2,-12.3],[19.3,-12.3],[19.3,20.4]],jamy:[[-12,7.4,-13,1,-17.9],[-18.6,13.4,-44,-10,-17.9]],okolie:()=>({travniky:[[[-150,-30],[-90,-70],[-13,-75],[30,-70],[75,-62],[130,-25],[130,21],[40,21],[-40,21],[-150,5],[-150,-30]],[[-150,30],[-40,31],[40,31],[130,38],[130,95],[-150,85],[-150,30]]].map(i=>i.map(t=>po(...t))),voda:[[[-15.3,-8],[-15.6,-22],[-16.8,-42],[10.4,-42],[10.4,-12.6],[8,-8],[-15.3,-8]].map(i=>po(...i))],parkoviska:[{povrch:"asfalt",auta:0,bezCiar:1,p:[[19.4,-12.4],[19.4,1],[30,-4],[62,-14],[100,-20],[100,-24],[60,-18.5],[49,-17],[30,-17.5],[24,-13],[19.4,-12.4]].map(i=>po(...i))}],ploty:[[[29.5,-20],[27,-30],[15,-52],[15,-60],[52,-58],[55,-40],[52,-22]],[[21,21.2],[60,21],[110,17]]].map(i=>({p:i.map(t=>po(...t))})),vysadba:[[-26,9,0,1.15],[-30.5,3,0,.62],[-39,-9,0,1.2],[-43,-14,0,1.05],[-41,-4,1,.8],[-34,-27,4,1],[-40,-31,4,1.4],[-47,-24,12,.95],[-52,-10,12,1.05],[-55,0,12,.9],[-58,-19,6,1],[-60,-8,12,1],[-50,-36,6,.9],[-57,-32,2,.9],[16,-66,4,1.4],[19,-69,4,1.1],[13.5,-71,6,.6],[62,-34,2,.6],[66,-38,4,1.4]].map(([i,t,e,n])=>({p:po(i,t),t:e,s:n}))}),postav:Ov};var rd=[sd];var oc=(i,t,e)=>{let n=!1;for(let s=0,r=i.length-1;s<i.length;r=s++)i[s][1]>e!=i[r][1]>e&&t<(i[r][0]-i[s][0])*(e-i[s][1])/(i[r][1]-i[s][1])+i[s][0]&&(n=!n);return n},Vv=(i,t,e)=>{if(!i.ob)return Math.hypot(i.c[0]-t,i.c[1]-e)-i.r;let[n,s,r,o,a,l,c,h]=i.ob,u=t-n,f=e-s,d=u*r+f*o,m=f*r-u*o;return Math.hypot(Math.max(a-d,0,d-l),Math.max(c-m,0,m-h))},rn=200,Gv=new O(0,1,0);function i0(i,t,e){return i.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vQ=(modelMatrix*vec4(position,1.0)).xyz;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ; float qH(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float qN(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(mix(qH(i),qH(i+vec3(1,0,0)),f.x),mix(qH(i+vec3(0,1,0)),qH(i+vec3(1,1,0)),f.x),f.y),mix(mix(qH(i+vec3(0,0,1)),qH(i+vec3(1,0,1)),f.x),mix(qH(i+vec3(0,1,1)),qH(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 qp=mod(vQ,vec3(2000.0)); diffuseColor.rgb*=${(1-e).toFixed(2)}+${(2*e).toFixed(2)}*(qN(qp*${t.toFixed(1)})*0.55+qN(qp*${(t*5.3).toFixed(1)})*0.45);`)},i}function Wv(){let i=ai(5),t=512,e=document.createElement("canvas");e.width=e.height=t;let n=e.getContext("2d");n.fillStyle="#3d3935",n.fillRect(0,0,t,t);for(let r=0;r<5200;r++){let o=i()*t,a=i()*t,l=4+i()*6,c=5+(i()*3|0),h=i()*6.28,u=92+i()*88,f=i()*16,d=[];for(let m=0;m<c;m++){let g=h+m/c*6.28,x=l*(.7+i()*.45);d.push([Math.cos(g)*x,Math.sin(g)*x*.85])}for(let m of[0,-t,t])for(let g of[0,-t,t]){let x=o+m,p=a+g;if(x<-12||x>t+12||p<-12||p>t+12)continue;let v=(_,y,T)=>{n.beginPath(),d.forEach((w,A)=>A?n.lineTo(x+w[0]*T+_,p+w[1]*T+y):n.moveTo(x+w[0]*T+_,p+w[1]*T+y)),n.closePath(),n.fill()};n.fillStyle="rgba(18,16,14,.75)",v(1.6,2,1.08),n.fillStyle=`rgb(${u+f|0},${u+f*.45|0},${u-5|0})`,v(0,0,1),n.fillStyle="rgba(255,250,240,.16)",v(-.8,-1,.6)}}let s=new Te(e);return s.wrapS=s.wrapT=bn,s.anisotropy=12,s.colorSpace=pe,s}function ac(i,t={}){let e=t.w||1024,n=t.h||192,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d");r.fillStyle=t.bg||"#12408f",r.fillRect(0,0,e,n),t.frame!==!1&&(r.strokeStyle=t.fg||"#fff",r.lineWidth=n*.035,r.strokeRect(n*.06,n*.06,e-n*.12,n-n*.12)),r.fillStyle=t.fg||"#fff",r.textAlign="center",r.textBaseline="middle";let o=n*.56;do r.font=`700 ${o}px Arial, sans-serif`,o-=3;while(r.measureText(i).width>e*.9);r.fillText(i,e/2,n*.53);let a=new Te(s);return a.colorSpace=pe,a.anisotropy=8,new ie({map:a,roughness:.5})}var mo=class{constructor(t,e){this.scene=t,this.net=e,this.loaded=new Map,this.range=1700,this.lamps=[],this.m={ballast:new Ne({map:Wv()}),top:new ie({color:12172480,metalness:.95,roughness:.28}),side:i0(new ie({color:5978664,metalness:.2,roughness:.85}),1.5,.25),sleeper:i0(new Ne({color:16777215}),2.5,.28),stat:i0(new ie({vertexColors:!0,roughness:.82,metalness:.05}),.9,.13),glow:new Se({vertexColors:!0,fog:!1}),wire:new qr({color:2762790}),mast:new ie({vertexColors:!0,roughness:.6,metalness:.35})},Yn(this.m.ballast,"lozko",.62,Zn),Yn(this.m.sleeper,"podval",.5,Zn),Yn(this.m.stat,"stanica",.92,Zn),this.sleeperG=new Re(2.5,.2,.27),this.sleeperG.translate(0,-.27,0),this.mastG=this.mast(),this.reset()}mast(){let t=new Vt,e=9212566,n=7024418;return t.box(.09,3.4,0,.03,8,.24,e).box(-.09,3.4,0,.03,8,.24,e).box(0,3.4,0,.18,8,.03,e).box(0,-.45,0,.7,.5,.7,10131344),t.rod([-.1,6.95,0],[-3.05,6.95,0],.028,e).rod([-.1,5.95,0],[-3.05,6.92,0],.024,e).rod([-1.55,6.42,0],[-2.7,5.78,0],.018,e).rod([-2.7,5.78,0],[-3.1,5.53,0],.014,e),t.rod([-.2,6.95,0],[-.55,6.95,0],.075,n,8).rod([-.2,5.98,0],[-.5,6.08,0],.075,n,8),t.build()}reset(){for(let t of this.loaded.values())this.dispose(t);this.loaded.clear(),this.pieces=new Map,this.platforms=[],this.buildings=[],this.crossings=[],this.lamps=[],this.wait=[],this.navest=new Map,this.predl=new Set,this.plochy=[]}obj(t,e,n,s,r,o,a){let l=this.up?this.up.naj(t,e,n):null;return this.ED&&!l&&this.ED.push({d:t,x:e,z:n,y:s,r,h:o,...a}),!!l}dispose(t){this.scene.remove(t),t.traverse(e=>{e.geometry&&e.geometry!==this.sleeperG&&e.geometry!==this.mastG&&e.geometry!==this.signG&&e.geometry.dispose(),e.isInstancedMesh&&e.dispose()})}put(t,e,n,s){let r=Math.floor(t/rn)+","+Math.floor(e/rn);this.pieces.has(r)||this.pieces.set(r,{runs:[],plats:[],blds:[],sigs:[],stops:[],decks:[],tubes:[],cross:[],zn:[]}),this.pieces.get(r)[n].push(s);let o=this.loaded.get(r);o&&(this.dispose(o),this.loaded.delete(r))}add(t,e){let n=this.net,s=(o,a,l,c)=>this.put(o,a,l,c),r=t.map(o=>{let a=[];for(let u=0;u<o.n;u++){if(u){let f=o.s[u]-o.s[u-1],d=Math.ceil(f/25),m=[];for(let g=1;g<d;g++)m.push(g/d);for(let g of[...o.br,...o.tu])for(let x of g){let p=(x-o.s[u-1])/f;p>.001&&p<.999&&m.push(p)}m.sort((g,x)=>g-x);for(let g of m)a.push([o.x[u-1]+(o.x[u]-o.x[u-1])*g,o.z[u-1]+(o.z[u]-o.z[u-1])*g,o.s[u-1]+f*g])}a.push([o.x[u],o.z[u],o.s[u]])}let l=(u,f)=>u.some(d=>f>=d[0]-.05&&f<=d[1]+.05);a.forEach((u,f)=>{let d=a[Math.max(0,f-1)],m=a[Math.min(a.length-1,f+1)],g=Math.hypot(m[0]-d[0],m[1]-d[1])||1;u.push((m[0]-d[0])/g,(m[1]-d[1])/g,n.y(o.i,u[2]),l(o.tu,u[2])?2:l(o.br,u[2])?1:0)});for(let[u,f]of[[o.br,"decks"],[o.tu,"tubes"]])for(let d of u)for(let m=d[0],g=Math.max(1,Math.ceil((d[1]-d[0])/180)),x=0;x<g;x++){let p=m+(d[1]-m)*x/g,v=m+(d[1]-m)*(x+1)/g,_=n.at(o.i,(p+v)/2);s(_.x,_.z,f,{e:o.i,a:p,b:v,p0:x===0,p1:x===g-1,L:d[1]-d[0]})}let c=null,h=null;for(let u=1;u<a.length;u++){let f=(a[u][0]+a[u-1][0])/2,d=(a[u][1]+a[u-1][1])/2,m=Math.floor(f/rn)+","+Math.floor(d/rn);m!==h&&(h=m,c={e:o.i,pts:[a[u-1]]},s(f,d,"runs",c)),c.pts.push(a[u])}for(let u of[0,1])if(!n.links.has(o.i*2+u)){let f=n.at(o.i,u?o.len:0),d=u?1:-1;s(f.x,f.z,"stops",{y:n.y(o.i,u?o.len:0),x:f.x,z:f.z,fx:f.tx*d,fz:f.tz*d})}return a});for(let o of e.sg){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l);{let h=this.navest.get(o[0]);h||this.navest.set(o[0],h=[]),h.push({s:l,dir:o[2],kind:o[3],dwarf:o[4],ref:o[5],x:c.x,z:c.z,y:n.y(o[0],l),fx:c.tx*o[2],fz:c.tz*o[2]})}s(c.x,c.z,"sigs",{y:n.y(o[0],l),x:c.x,z:c.z,fx:c.tx*o[2],fz:c.tz*o[2],kind:o[3],dwarf:o[4],ref:o[5]})}for(let o of e.x){let a=n.edges[o[0]],l=o[1]/1e5*a.len,c=n.at(o[0],l),h={e:o[0],s:l,x:c.x,z:c.z,y:n.y(o[0],l),u:[o[2],o[3]],w:o[4],track:o[5],bar:o[6]};this.crossings.push(h),s(c.x,c.z,"cross",h)}for(let[o,a,l,c,h]of e.zn||[]){let u=n.zc(o,a/1e5*n.edges[o].c[n.edges[o].n-1]),f=n.at(o,u);s(f.x,f.z,"zn",{t:c,v:h,x:f.x,z:f.z,y:n.y(o,u),fx:f.tx*l,fz:f.tz*l})}for(let[o,a,l]of e.km||[]){let c=n.edges[o];for(let h=l>0?(100-a%100)%100:a%100;h<c.c[c.n-1];h+=100){let u=Math.round((a+l*h)/100)*100,f=n.zc(o,h),d=n.at(o,f);u>=0&&s(d.x,d.z,"zn",{t:"km",v:u,x:d.x,z:d.z,y:n.y(o,f),fx:d.tx,fz:d.tz})}}for(let o of e.pl)this.wait.push(["p",o]);for(let o of e.b)Qh[n.stations[o.s].name]||this.wait.push(["b",o]);return this.predlohy(),this.wait=this.wait.filter(([o,a])=>{let l=n.pts(a.p),c=n.yNear(l[0][0],l[0][1],o==="p"?20:90);if(c===null)return!0;if(o==="p"){let h=[];for(let f=0;f<l.length;f+=2)h.push([...l[f],...l[f+1],n.yNear((l[f][0]+l[f+1][0])/2,(l[f][1]+l[f+1][1])/2,20)??c]);let u={st:a.s,rows:h,n:a.n,k:a.k};this.platforms.push(u);for(let f=1;f<h.length;f++){let d=h[f-1],m=h[f];f%6===2&&this.lamps.push([(d[0]+d[2])/2,(d[1]+d[3])/2,d[4]]),s((d[0]+m[2])/2,(d[1]+m[3])/2,"plats",{p:u,i:f})}}else{let h=l.reduce((f,d)=>[f[0]+d[0]/l.length,f[1]+d[1]/l.length],[0,0]),u={st:a.s,l:a.l,pts:l,c:h,r:Math.max(...l.map(f=>Math.hypot(f[0]-h[0],f[1]-h[1]))),y:n.yNear(h[0],h[1],90)??c};u.nad=this.podBudovou(l),this.buildings.push(u),s(h[0],h[1],"blds",u)}return!1}),r}predlohy(){let t=this.net;for(let e of[...Object.values(Qh),...rd]){if(this.predl.has(e))continue;let n=e.druh?-1:t.stations.findIndex(g=>g.name===e.nazov);if(!e.druh&&(n<0||!t.stations[n].on.length))continue;let s=t.X(e.p[0]),r=t.Z(e.p[1]),o=t.yNear(s,r,e.dosah||40);if(o===null)continue;this.predl.add(e);let a=Math.hypot(...e.os),l=e.os[0]/a,c=e.os[1]/a,h=(g,x)=>[s+g*l-x*c,r+g*c+x*l],u=e.obrys.map(g=>h(...g)),f=([g,x,p,v])=>h((g+x)/2,(p+v)/2),d=g=>[s,r,l,c,...g];for(let g of e.casti){let[x,p,v,_]=g;this.buildings.push({st:n,l:e.podlazia,pts:[[x,v],[p,v],[p,_],[x,_]].map(y=>h(...y)),c:f(g),r:Math.hypot(p-x,_-v)/2,y:o,ob:d(g)})}for(let[g,x,p,v,_]of e.jamy||[])this.plochy.push({c:f([g,x,p,v]),r:Math.hypot(x-g,v-p)/2,y:o+_,ob:d([g,x,p,v]),jama:1});e.plocha&&this.plochy.push({c:f(e.plocha),r:Math.hypot(e.plocha[1]-e.plocha[0],e.plocha[3]-e.plocha[2])/2,y:o+e.zem,ob:d(e.plocha)});let m=f(e.casti[0]);this.put(m[0],m[1],"blds",{st:n,l:e.podlazia,pts:u,c:m,r:Math.max(...u.map(g=>Math.hypot(g[0]-m[0],g[1]-m[1]))),y:o,m:e,x:s,z:r,ux:l,uz:c})}}predloha(t,e,n,s,r){let o=Zf(),{G:a,b:l,o:c,t:h,svetla:u}=n.m.postav(n.m.nazov,ac);for(let[f,d]of[[l,this.m.stat],[c,o.omietka],[h,o.tehla]]){let m=new xt(f.build(),d);m.castShadow=m.receiveShadow=!0,a.add(m)}a.position.set(n.x-s,0,n.z-r),a.rotation.y=Math.atan2(-n.uz,n.ux),e.add(a);for(let[f,d,m,g,x]of u)t.box(n.x-s+f*n.ux-m*n.uz,d,n.z-r+f*n.uz+m*n.ux,g,.05,x,16772548,a.rotation.y)}podBudovou(t,e){let n=t.map(u=>u[0]),s=t.map(u=>u[1]),r=this.net,o=r.cell,a=Math.min(...n),l=Math.max(...n),c=Math.min(...s),h=Math.max(...s);for(let u=Math.floor(a/o);u<=Math.floor(l/o);u++)for(let f=Math.floor(c/o);f<=Math.floor(h/o);f++)for(let[d,,m,g,x,p]of r.grid.get(u+","+f)||[]){let v=Math.ceil(Math.hypot(x-m,p-g)/3)||1;for(let _=0;_<=v;_++)if(oc(t,m+(x-m)*_/v,g+(p-g)*_/v)){let y=r.edges[d];if(y.tu.length){let T=1e9,w=0;for(let A=0;A<y.n;A++){let S=Math.hypot(y.x[A]-m,y.z[A]-g);S<T&&(T=S,w=y.s[A])}if(y.tu.some(A=>w>=A[0]-5&&w<=A[1]+5))continue}if(!e||y.main||!oc(t,y.x[0],y.z[0])&&!oc(t,y.x[y.n-1],y.z[y.n-1]))return!0}}return!1}blocked(t,e,n){let s=this.platforms.filter(o=>o.rows.some(a=>Math.hypot(a[0]-t,a[1]-e)<n+12)),r=this.buildings.filter(o=>Math.hypot(o.c[0]-t,o.c[1]-e)<o.r+n+10);return!s.length&&!r.length?null:(o,a,l=.4)=>{for(let c of r)if(Vv(c,o,a)<l)return!0;for(let c of s)for(let h=1;h<c.rows.length;h++){let u=c.rows[h-1],f=c.rows[h],d=(u[0]+u[2])/2,m=(u[1]+u[3])/2,g=(f[0]+f[2])/2,x=(f[1]+f[3])/2,p=g-d,v=x-m,_=p*p+v*v,y=Math.max(0,Math.min(1,((o-d)*p+(a-m)*v)/_));if(Math.hypot(d+p*y-o,m+v*y-a)<Math.hypot(u[0]-u[2],u[1]-u[3])/2+l)return!0}return!1}}sweep(t,e,n,s,r){let o=[],a=[],l=[],c=[];for(let u of t)for(let[f,d,m,g]of e){let x=Math.hypot(m-f,g-d),p=-(g-d)/x,v=(m-f)/x,_=o.length/3;u.pts.forEach((y,T)=>{let w=-y[4],A=y[3];for(let[S,E]of[[f,d],[m,g]])o.push(y[0]-n+w*S,E+y[5],y[1]-s+A*S),a.push(w*p,v,A*p),r&&l.push((y[0]-n+w*S)/2.5,(y[1]-s+A*S)/2.5);if(T){let S=_+T*2;c.push(S-2,S-1,S,S-1,S+1,S)}})}let h=new ve;return h.setAttribute("position",new Ht(o,3)),h.setAttribute("normal",new Ht(a,3)),r&&h.setAttribute("uv",new Ht(l,2)),h.setIndex(c),h}build(t){let e={},n=m=>{let g=this.vrstvy?m:"vse";return e[g]||(e[g]={b:new Vt,glow:new Vt,glowN:new Vt,T:new tc,LA:[],v:m})},s=this.pieces.get(t),[r,o]=t.split(",").map(Number),a=r*rn,l=o*rn,c=new re;c.position.set(a,0,l);let h=(m,g,x,p=!0)=>{let v=new xt(m,g);return v.castShadow=x,v.receiveShadow=p,c.add(v),v},u=(m,g)=>{let x=n(m),p=c.children.length;if(this.T=x.T,this.LA=x.LA,g(x.b,x.glow,x.glowN),this.vrstvy)for(let v=p;v<c.children.length;v++)c.children[v].traverse(_=>_.layers.set(Hf[m]))};this.ED=this.vrstvy?c.userData.ed=[]:null,s.runs.length&&u("kolaje",()=>{h(this.sweep(s.runs,[[-3.1,$n-.05,-1.95,-.2],[-1.95,-.2,1.95,-.2],[1.95,-.2,3.1,$n-.05]],a,l,!0),this.m.ballast,!1);let m=.7535,g=[],x=[];for(let E of[-m,m])g.push([E-.036,0,E+.036,0]),x.push([E-.036,-.045,E-.036,0],[E-.012,-.15,E-.012,-.045],[E-.072,-.17,E-.012,-.145],[E+.036,0,E+.036,-.045],[E+.012,-.045,E+.012,-.15],[E+.012,-.145,E+.072,-.17]);h(this.sweep(s.runs,g,a,l),this.m.top,!1),h(this.sweep(s.runs,x,a,l),this.m.side,!1);let p=[],v=new ke,_=new Et,y=new O(1,1,1),T=new O;for(let E of s.runs){let M=this.net.edges[E.e];for(let P=1;P<E.pts.length;P++){let W=E.pts[P-1],H=E.pts[P],q=H[2]-W[2],K=Math.atan2(H[0]-W[0],H[1]-W[1]);for(let R=Math.ceil(W[2]/.61)*.61;R<H[2];R+=.61){let L=(R-W[2])/q;p.push([W[0]+(H[0]-W[0])*L-a,W[5]+(H[5]-W[5])*L-.002*(E.e%6),W[1]+(H[1]-W[1])*L-l,K,M.main,Math.atan2(W[5]-H[5],q)])}}}let w=new En(this.sleeperG,this.m.sleeper,p.length),A=new Bt(9276035),S=new He(0,0,0,"YXZ");p.forEach((E,M)=>{v.setFromEuler(S.set(E[5],E[3],0)),_.compose(T.set(E[0],E[1],E[2]),v,y),w.setMatrixAt(M,_),w.setColorAt(M,A)}),w.receiveShadow=!0,w.computeBoundingSphere(),c.add(w),c.userData.sleepers=w}),s.runs.length&&u("trakcia",()=>this.catenary(s.runs,c,a,l));let f=this.SL||[];this.SL=null,u("kolaje",m=>{for(let g of s.decks)this.deck(m,g,a,l);for(let g of s.tubes)this.tube(c,g,a,l);for(let g of s.cross)this.crossing(m,g,a,l)}),u("stanice",(m,g,x)=>{for(let p of s.plats)this.platform(m,x,c,p,a,l)});let d=(m,g,x)=>u(m,(p,v,_)=>{let y=[p,v,_].map(w=>w.p.length),T=c.children.length;x(p,v,_),[p,v,_].forEach((w,A)=>{for(let S=y[A]+1;S<w.p.length;S+=3)w.p[S]+=g});for(let w=T;w<c.children.length;w++)c.children[w].position.y+=g});for(let m of s.blds)this.obj(m.st<0?"stavba":"stanica",m.c[0],m.c[1],m.y+(m.nad?7.3:-1),m.r,m.l*3.5+2,{pts:m.pts,st:m.st,meno:m.m&&m.m.nazov})||d("stanice",m.y,(g,x,p)=>this.building(g,p,c,m,a,l));for(let m of s.sigs)this.obj("navestidlo",m.x-m.fz*2.36,m.z+m.fx*2.36,m.y,.7,m.dwarf?1:5.6,{kind:m.kind,ref:m.ref}),d("navestidla",m.y,(g,x)=>this.signal(g,x,m,a,l));for(let m of s.stops)this.obj("zarazadlo",m.x,m.z,m.y-.5,1.6,2);for(let[m,g]of[[s.decks,"most"],[s.tubes,"tunel"]])for(let x of m){let p=this.net.at(x.e,(x.a+x.b)/2);this.obj(g,p.x,p.z,this.net.y(x.e,(x.a+x.b)/2)-1.8,2.6,g==="most"?1.6:8,{dl:x.L})}for(let m of s.stops)d("kolaje",m.y,g=>this.buffer(g,m,a,l));u("trakcia",(m,g,x)=>{for(let[p,v,_,y,T,w,A]of f)m.rod([p,v+w-.35,_],[p+y*A,v+w,_+T*A],.035,7041654,5).box(p+y*A,v+w,_+T*A,.7,.1,.28,3817540,Math.atan2(-T,y)),x.box(p+y*A,v+w-.07,_+T*A,.55,.04,.2,16769710,Math.atan2(-T,y))}),u("navestidla",m=>{for(let g of s.zn)qf(m,this.T,g,this,a,l)}),c.userData.lamps=[];for(let m of Object.values(e))u(m.v,()=>{if(m.LA.length&&c.add(Rf(m.LA.map(g=>[g[0],g[1],g[2],g[4]||[0,0,0,0].fill(g[3]-.14)]))),m.T.empty||h(m.T.build(),Xf(),!1),m.b.empty||h(m.b.build(),this.m.stat,!0),m.glow.empty||h(m.glow.build(),this.m.glow,!1,!1),!m.glowN.empty){let g=h(m.glowN.build(),this.m.glow,!1,!1);g.visible=this.night>.4,c.userData.lamps.push(g)}});return this.ED=null,c}lampaStoziar(t,e,n,s,r,o,a){let l=uo(Math.round(t),Math.round(e))%100,c=1e9,h=1;for(let x of this.net.stations){let p=Math.hypot(x.x-t,x.z-e);p<c&&(c=p,h=x.halt)}let u=this.crossings.some(x=>Math.hypot(x.x-t,x.z-e)<45);if(l>=(c<(h?130:700)?62:u?80:7))return;let f=7.4,d=1.5,m=t-o,g=e-a;(this.SL||(this.SL=[])).push([m,n,g,s,r,f,d]),this.LA.push([m+s*d,n+f-.12,g+r*d,n-.17])}catenary(t,e,n,s){let r=[],o=[],a=this.net,l=54;for(let c of t){let h=a.edges[c.e];if(!h.el)continue;let u=h.c[h.n-1],f=Math.max(1,Math.round(u/l)),d=u/f,m=h.len/f,g=_=>a.zc(c.e,_*d),x=c.pts[0][2],p=c.pts[c.pts.length-1][2],v=_=>{let y=a.at(c.e,g(_)),T=_===0||_===f?0:_%2?.2:-.2;return{x:y.x,z:y.z,rx:-y.tz,rz:y.tx,zz:T,y:a.y(c.e,g(_))}};for(let _=0;_<f;_++){let y=g(_+.5);if(y<x||y>=p)continue;let T=v(_),w=v(_+1),A=(P,W)=>{let H=g(_+P),q=a.at(c.e,H),K=T.zz+(w.zz-T.zz)*P;return[q.x-q.tz*K-n,W+a.y(c.e,H),q.z+q.tx*K-s]},S=8,E=A(0,5.52),M=A(0,6.95);for(let P=1;P<=S;P++){let W=P/S,H=A(W,5.52),q=6.95-1*4*W*(1-W),K=A(W,m<25?6.95:q);o.push(...E,...H,...M,...K),P<S&&m>=25&&o.push(...H,...K),E=H,M=K}if(_>0||m>40)for(let P of c.e%2?[1,-1]:[-1,1]){let W=T.x+T.rx*3.15*P,H=T.z+T.rz*3.15*P;if(h.tu.some(K=>g(_)>K[0]-1&&g(_)<K[1]+1)||a.near(W,H,6)<2.45)continue;let q=this.blocked(W,H,4);if(!(q&&q(W,H,-.3))){if(this.obj("stoziar",W,H,T.y-.6,.7,8.2))break;r.push([W-n,H-s,Math.atan2(-T.rz*P,T.rx*P),T.y]),this.lampaStoziar(W,H,T.y,-T.rx*P,-T.rz*P,n,s);break}}}}if(o.length){let c=new ve;c.setAttribute("position",new Ht(o,3));let h=new _a(c,this.m.wire);e.add(h),e.userData.wire=h}if(r.length){let c=new En(this.mastG,this.m.mast,r.length),h=new Et,u=new ke;r.forEach((f,d)=>{u.setFromAxisAngle(Gv,f[2]),h.compose(new O(f[0],f[3],f[1]),u,new O(1,1,1)),c.setMatrixAt(d,h)}),c.castShadow=c.receiveShadow=!0,c.computeBoundingSphere(),e.add(c)}}tube(t,e,n,s){let r=this.net,o=e.b-e.a,a=Math.max(1,Math.ceil(o/12)),l=[],c=r.at(e.e,(e.a+e.b)/2),h=p=>r.near(c.x-c.tz*p*4.4,c.z+c.tx*p*4.4,3,e.e)<2.4,u=[[0,6.7],[1.4,6.5],[2.5,5.8],[3.1,4.4],[3.3,2.2],[3.3,-.62]],f=[[0,6.7],[2.5,6.7]],d=new Vt,m=[...h(-1)?f:u].reverse().map(([p,v])=>[-p,v]).concat((h(1)?f:u).slice(1));for(let p=0;p<=a;p++){let v=e.a+o*p/a,_=r.at(e.e,v);l.push({x:_.x-n,z:_.z-s,y:r.y(e.e,v),rx:-_.tz,rz:_.tx,tx:_.tx,tz:_.tz})}let g=(p,v,_,y=0)=>[p.x+p.rx*v+p.tx*y,p.y+_,p.z+p.rz*v+p.tz*y];for(let p=1;p<=a;p++){let v=l[p-1],_=l[p];for(let y=1;y<m.length;y++)d.quad(g(v,...m[y-1]),g(v,...m[y]),g(_,...m[y]),g(_,...m[y-1]),p%2?2828583:3157547);d.quad(g(v,-3.3,-.62),g(_,-3.3,-.62),g(_,3.3,-.62),g(v,3.3,-.62),2499359)}for(let[p,v,_]of[[l[0],e.p0,-.4],[l[a],e.p1,.4]])if(v)for(let y=1;y<m.length;y++){let T=M=>{let P=M[1]>5?1.9:1.2;return[M[0]*(1+1.3/Math.max(3.3,Math.abs(M[0])+.01)*(Math.abs(M[0])>1?1:.4)),M[1]>0?M[1]+(M[1]>4?P:0):M[1]-1]},w=m[y-1],A=m[y],S=T(w),E=T(A);d.quad(g(p,...w,_),g(p,...A,_),g(p,...E,_),g(p,...S,_),10130308),d.quad(g(p,...S,_),g(p,...E,_),g(p,...E,-_*3),g(p,...S,-_*3),9077880),d.quad(g(p,...w,_),g(p,...A,_),g(p,...A,0),g(p,...w,0),6972762)}let x=new xt(d.build(),this.m.tube||(this.m.tube=new Ne({vertexColors:!0,side:Le})));x.castShadow=!0,t.add(x)}deck(t,e,n,s){let r=e.b-e.a,o=Math.max(1,Math.ceil(r/8)),a=this.net,l=2.5,c=[];for(let m=0;m<=o;m++){let g=e.a+r*m/o,x=a.at(e.e,g);c.push({x:x.x-n,z:x.z-s,y:a.y(e.e,g),rx:-x.tz,rz:x.tx})}let h=(m,g,x)=>[m.x+m.rx*g,m.y+x,m.z+m.rz*g],u=9407362,f=5925468,d=r>14?-1.75:-1.25;for(let m=1;m<=o;m++){let g=c[m-1],x=c[m];t.quad(h(g,-l,-.5),h(g,l,-.5),h(x,l,-.5),h(x,-l,-.5),u),t.quad(h(g,l,d),h(g,-l,d),h(x,-l,d),h(x,l,d),u),t.quad(h(g,-l,d),h(g,-l,-.1),h(x,-l,-.1),h(x,-l,d),u),t.quad(h(g,l,-.1),h(g,l,d),h(x,l,d),h(x,l,-.1),u);for(let p of[-l,l])if(!(a.near(g.x+n+g.rx*p*1.7,g.z+s+g.rz*p*1.7,4,e.e)<2.6)){t.rod(h(g,p,-.1),h(g,p,1),.03,f,5);for(let _ of[.5,1])t.rod(h(g,p,_),h(x,p,_),.024,f,5)}}for(let[m,g]of[[c[0],e.p0],[c[o],e.p1]])g&&t.box(m.x,m.y-3.4,m.z,5.4,5.6,1.2,10130826,Math.atan2(-m.rz,m.rx));if(r>34){let m=Math.round(r/24);for(let g=1;g<m;g++){let x=c[Math.round(o*g/m)];t.box(x.x,x.y-11,x.z,3.6,19,1.5,10130826,Math.atan2(-x.rz,x.rx))}}}crossing(t,e,n,s){let r=this.net.at(e.e,e.s),o=e.y,a=r.x-n,l=r.z-s,c=e.u,h=[-c[1],c[0]],u=e.w/2+.4,f=e.track?8023382:5921371,d=(v,_,y)=>[a+c[0]*v+h[0]*_,o+y,l+c[1]*v+h[1]*_],m=Math.max(.45,Math.abs(r.tx*h[0]+r.tz*h[1])),g=1.9/m,x=7.5/m,p=[[-x,-.62],[-g,-.012],[g,-.012],[x,-.62]];for(let v=1;v<4;v++){let[_,y]=p[v-1],[T,w]=p[v];t.quad(d(_,u,y),d(T,u,w),d(T,-u,w),d(_,-u,y),f);for(let A of[-1,1]){let S=[d(_,u*A,y),d(T,u*A,w),d(T,u*A,w-.6),d(_,u*A,y-.6)];A>0&&S.reverse(),t.quad(...S,7235934)}}if(!e.track){for(let v of[-1,1]){let[_,,y]=d(-v*(5.2/m),(u+.9)*v,0),T=Math.atan2(c[0]*v,c[1]*v);if(!(this.net.near(_+n,y+s,4)<2.6)){t.rod([_,o-.7,y],[_,o+2.4,y],.05,14211282);for(let w of[.6,-.6])t.geo(new Re(1.15,.14,.03),15921386,new Et().makeRotationFromEuler(new He(0,T,w,"YXZ")).setPosition(_,o+2.35,y));e.sk=m}}e.sk=m}}platform(t,e,n,{p:s,i:r},o,a){let l=q=>[q[2],q[3],q[0],q[1],q[4]],c=l(s.rows[r-1]),h=l(s.rows[r]),u=.38+c[4],f=.38+h[4],d=[c[0]-o,c[1]-a],m=[c[2]-o,c[3]-a],g=[h[0]-o,h[1]-a],x=[h[2]-o,h[3]-a],p=(q,K,R)=>[q[0]+(K[0]-q[0])*R,q[1]+(K[1]-q[1])*R],v=(q,K)=>[q[0],K,q[1]],_=Math.hypot(m[0]-d[0],m[1]-d[1]),y=[[0,.16,12104874],[.16,.3,15329247],[.3,_-.3,7828590],[_-.3,_-.16,15329247],[_-.16,_,12104874]];for(let[q,K,R]of y)K>q&&t.quad(v(p(d,m,q/_),u),v(p(g,x,q/_),f),v(p(g,x,K/_),f),v(p(d,m,K/_),u),R);let T=$n-.1+Math.min(c[4],h[4]),w=10262413;t.quad(v(d,T),v(g,T),v(g,f),v(d,u),w),t.quad(v(m,u),v(x,f),v(x,T),v(m,T),w),r===1&&t.quad(v(d,u),v(m,u),v(m,T),v(d,T),w),r===s.rows.length-1&&t.quad(v(x,f),v(g,f),v(g,T),v(x,T),w);let A=(d[0]+m[0])/2,S=(d[1]+m[1])/2,E=(m[0]-d[0])/_,M=(m[1]-d[1])/_,P=Math.atan2(-M,E),W=s.rows.length,H=(q,K,R,L)=>!this.obj(q,A+o,S+a,u-.1,K,R,{st:s.st,...L});if(Yf(t,this.T,s,r,{je:H,net:this.net,mx:A,mz:S,Y:u,W:_,a:[E,M],L:Math.hypot(g[0]-d[0],g[1]-d[1]),vol:this.net.near(c[0],c[1],4)<2.2?this.net.near(c[2],c[3],4)<2.2?0:1:-1}),r%3===2&&H("lampast",.5,5)){let q=[A,S],K=(L,z,G)=>[q[0]+E*L-M*z,G,q[1]+M*L+E*z],R=_/2-.05;this.LA.push([A,5.1+c[4],S,0,[K(-R,-10,u+.03),K(R,-10,u+.03),K(R,10,u+.03),K(-R,10,u+.03)]],[A,5.1+c[4],S,c[4]-.17]),t.rod([A,u,S],[A,5.2+c[4],S],.055,5002072).box(A,5.22+c[4],S,Math.min(1.9,_),.07,.12,5002072,P);for(let L of[-1,1])e.box(A+E*L*.7,5.17+c[4],S+M*L*.7,.42,.04,.2,16773320,P)}if(r%6===4&&_>1.6&&H("lavicka",.95,.8)){t.box(A,u+.45,S,.42,.05,1.7,9067052,P);for(let q of[-.65,.65])t.box(A-M*q,u+.22,S+E*q,.36,.44,.06,3817283,P)}if((r===Math.max(1,Math.floor(W*.2))||r===Math.floor(W*.75))&&H("tabula",1.6,3)){let q=this.net.stations[s.st].name,K=(this.signM||(this.signM={}))[q]||(this.signM[q]=ac(q)),R=3.1,L=-M,z=E;for(let G of[-1.3,1.3])t.rod([A+L*G,u,S+z*G],[A+L*G,2.95+c[4],S+z*G],.04,5002072);for(let G of[0,Math.PI]){let J=new xt(this.signG||(this.signG=new Me(3.1,.58)),K);J.position.set(A+(G?-E:E)*.045,2.6+c[4],S+(G?-M:M)*.045),J.rotation.y=Math.atan2(E,M)+G,n.add(J)}t.box(A,2.6+c[4],S,.07,.62,R+.06,864108,P)}}nadTratou(t,e,n,s,r,o){let a=s.pts.map(S=>[S[0]-r,S[1]-o]);a.length>3&&Math.hypot(a[0][0]-a[a.length-1][0],a[0][1]-a[a.length-1][1])<.1&&a.pop();let l=0;a.forEach((S,E)=>{let M=a[(E+1)%a.length];l+=S[0]*M[1]-M[0]*S[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l-1),h=7.35,u=h+1+c*3.6,f=13617336,d=5593434,m=9408394,g=a.map(S=>new It(S[0],S[1])),x=0,p=null;for(let[S,E,M]of Oi.triangulateShape(g,[])){let P=(q,K)=>[a[q][0],K,a[q][1]],W=(a[E][0]-a[S][0])*(a[M][1]-a[S][1])-(a[M][0]-a[S][0])*(a[E][1]-a[S][1]),H=W>0?[S,E,M]:[S,M,E];t.tri(P(H[0],h),P(H[1],h),P(H[2],h),m),t.tri(P(H[0],u),P(H[2],u),P(H[1],u),8224898)}a.forEach((S,E)=>{let M=a[(E+1)%a.length],P=Math.hypot(M[0]-S[0],M[1]-S[1]);if(P<.2)return;let W=(M[0]-S[0])/P,H=(M[1]-S[1])/P,q=H,K=-W,R=Math.atan2(-H,W),L=(z,G,J)=>[S[0]+W*z+q*J,G,S[1]+H*z+K*J];t.quad(L(P,h,0),L(0,h,0),L(0,u+.6,0),L(P,u+.6,0),f),t.box(...L(P/2,h+.35,.1),P+.2,.9,.24,d,R).box(...L(P/2,u+.5,0),P+.3,.3,.4,14999764,R);for(let z=0;z<c;z++){let G=h+2.7+z*3.6,J=Math.max(1,Math.floor(P/2.4));if(P<1.6)break;t.box(...L(P/2,G,.02),P-.5,2.2,.1,15328988,R);for(let $=0;$<J;$++){let rt=($+.5)*P/J;t.box(...L(rt,G,.06),P/J-.24,2,.06,2503742,R),uo($*5+z,E*11)%5<3&&e.box(...L(rt,G,.08),P/J-.28,1.95,.04,16769188,R)}}P>x&&(x=P,p=[L,P,R,W,H])});let[,,,v,_]=p,y=[0,0];for(let S of a)y[0]+=S[0]/a.length,y[1]+=S[1]/a.length;let T=(S,E)=>this.net.near(S+r,E+o,8);for(let S=-14;S<=14;S++)for(let E=-14;E<=14;E++){let M=null;for(let P of[0,.8,-.8,1.6,-1.6,2.4,-2.4]){let W=y[0]+v*S*9-_*(E*7+P),H=y[1]+_*S*9+v*(E*7+P);if(!oc(a,W,H))continue;let q=T(W,H);q>2.35&&(!M||q>M[2])&&(M=[W,H,q])}M&&(t.box(M[0],h/2-.4,M[1],.55,h+.8,.55,10724252,Math.atan2(-_,v)),e.box(M[0]+v*4.5,h-.06,M[1]+_*4.5,1.3,.08,.22,16773327,Math.atan2(-_,v)))}let w=this.net.stations[s.st].name,A=ac(w,{bg:"#0d2f6c",fg:"#ffffff",w:1024,h:100,frame:!1});for(let[S,E]of a.entries()){let M=a[(S+1)%a.length],P=Math.hypot(M[0]-E[0],M[1]-E[1]);if(P<14)continue;let W=(M[1]-E[1])/P,H=-(M[0]-E[0])/P,q=Math.min(12,P*.6),K=new xt(new Me(q,q*.1),A);K.position.set((E[0]+M[0])/2+W*.26,h+.4,(E[1]+M[1])/2+H*.26),K.scale.y=.75,K.rotation.y=Math.atan2(W,H),n.add(K)}}building(t,e,n,s,r,o){if(s.m)return this.predloha(e,n,s,r,o);if(s.nad)return this.nadTratou(t,e,n,s,r,o);let a=s.pts.map($=>[$[0]-r,$[1]-o]),l=0;a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length];l+=$[0]*tt[1]-tt[0]*$[1]}),l<0&&(a=a.reverse());let c=Math.max(1,s.l),h=c*3.5+.5,u=$n-.1,f=14204806,d=9275002,m=0,g=1,x=0;a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length],k=Math.hypot(tt[0]-$[0],tt[1]-$[1]),j=(tt[0]-$[0])/k,mt=(tt[1]-$[1])/k,Mt=mt,zt=-j,Wt=Math.atan2(-mt,j);k>m&&(m=k,g=j,x=mt);let Ut=(Jt,ae,Z)=>[$[0]+j*Jt+Mt*Z,ae,$[1]+mt*Jt+zt*Z];t.quad(Ut(k,.5,0),Ut(0,.5,0),Ut(0,h,0),Ut(k,h,0),f),t.quad(Ut(k,u,.08),Ut(0,u,.08),Ut(0,.5,.08),Ut(k,.5,.08),d),t.quad(Ut(k,.5,.08),Ut(0,.5,.08),Ut(0,.5,0),Ut(k,.5,0),d),t.box(...Ut(k/2,h-.12,.08),k+.16,.24,.16,15722191,Wt);let oe=Math.floor(k/2.9);for(let Jt=0;Jt<c;Jt++)for(let ae=0;ae<oe;ae++){let Z=(ae+.5)*k/oe,ee=2+Jt*3.5,Xt=Jt===0&&oe>2&&ae===oe>>1,Zt=Xt?2.5:1.65,Lt=Xt?1.15:ee;t.box(...Ut(Z,Lt,.03),1.32,Zt+.22,.1,Xt?5913122:15854816,Wt);let me=!Xt&&uo(ae*7+Jt,rt*13)%3===0;t.box(...Ut(Z,Lt+(Xt?.35:0),.07),Xt?.8:1.08,Xt?Zt*.55:Zt,.06,2042419,Wt),Xt||t.box(...Ut(Z,Lt,.1),.06,Zt,.05,15854816,Wt),me&&e.box(...Ut(Z,Lt,.085),1.06,Zt-.03,.04,16766346,Wt)}});let p=1e9,v=-1e9,_=1e9,y=-1e9;for(let $ of a){let rt=$[0]*g+$[1]*x,tt=-$[0]*x+$[1]*g;p=Math.min(p,rt),v=Math.max(v,rt),_=Math.min(_,tt),y=Math.max(y,tt)}let T=.6;p-=T,v+=T,_-=T,y+=T;let w=(y-_)/2,A=w*.62,S=Math.min((v-p)/2-.1,w),E=($,rt,tt)=>[$*g-rt*x,tt,$*x+rt*g],M=(_+y)/2,P=h-.02,W=8141608,H=E(p+S,M,P+A),q=E(v-S,M,P+A),K=E(p,_,P),R=E(v,_,P),L=E(v,y,P),z=E(p,y,P);if(w>11){for(let[$,rt,tt]of Oi.triangulateShape(a.map(k=>new It(k[0],k[1])),[])){let k=(a[rt][0]-a[$][0])*(a[tt][1]-a[$][1])-(a[tt][0]-a[$][0])*(a[rt][1]-a[$][1]),j=mt=>[a[mt][0],h,a[mt][1]];t.tri(j($),k>0?j(tt):j(rt),k>0?j(rt):j(tt),8224898)}a.forEach(($,rt)=>{let tt=a[(rt+1)%a.length],k=Math.hypot(tt[0]-$[0],tt[1]-$[1]);k>.2&&t.box(($[0]+tt[0])/2,h+.3,($[1]+tt[1])/2,k+.3,.7,.35,14998726,Math.atan2($[1]-tt[1],tt[0]-$[0]))})}else t.quad(R,K,H,q,W),t.quad(z,L,q,H,W),t.tri(K,z,H,W),t.tri(L,R,q,W),t.quad(K,R,L,z,12168076);w<=11&&t.box(...E((p+v)/2+1.5,M+.8,P+A),.7,1.7,.7,9062968,Math.atan2(-x,g));let G=this.net.stations[s.st].name,J=ac(G,{bg:"#f4efe2",fg:"#1b1b1b"});for(let[$,rt]of[[_+T,0],[y-T,Math.PI]]){let tt=new xt(new Me(Math.min(6,m*.6),Math.min(6,m*.6)*.1875),J),k=E((p+v)/2,$+(rt?.2:-.2),c>1?3.75:h-.65);tt.position.set(...k),tt.rotation.y=Math.atan2(-x,g)+(rt?0:Math.PI),n.add(tt)}}signal(t,e,n,s,r){let o=-n.fz,a=n.fx,l=Math.atan2(-n.fx,-n.fz),c=n.x-s+o*2.36,h=n.z-r+a*2.36,u=2764080,f=(g,x,p=0)=>[c-n.fx*x+o*p,g,h-n.fz*x+a*p];if(n.dwarf||n.kind==="s"){let g=n.dwarf?.1:3.2;t.box(c,g/2-.4,h,.14,g+.6,.14,10133668,l).box(c,g+.25,h,.3,.55,.2,1382170,l),e.box(...f(g+.12,.11),.13,.13,.02,3108095,l);return}t.rod([c,$n,h],[c,4.3,h],.075,15263972,8).box(c,$n+.15,h,.5,.5,.5,10131344);for(let g=0;g<3;g++)t.rod([c,.6+g*1.2,h],[c,1.2+g*1.2,h],.079,n.kind==="m"?12854813:3093559,8);let d=n.kind==="d"?2:4,m=.28*d+.2;t.box(c,4.3+m/2,h,.42,m,.22,1382170,l);for(let g=0;g<d;g++){let x=4.3+m-.24-g*.28;t.box(...f(x+.09,.19),.2,.02,.16,1382170,l),g===1?e.box(...f(x,.12),.15,.15,.02,4063098,l):t.box(...f(x,.115),.15,.15,.02,3159098,l)}}buffer(t,e,n,s){let r=e.x-n,o=e.z-s,a=Math.atan2(-e.fx,-e.fz),l=-e.fz,c=e.fx;for(let h of[-.75,.75])t.box(r+l*h,.45,o+c*h,.16,1.2,.2,3882819,a).rod([r+l*h,.95,o+c*h],[r+l*h+e.fx*1.4,-.1,o+c*h+e.fz*1.4],.06,3882819);t.box(r,1.05,o,2.4,.34,.22,12854813,a);for(let h of[-.6,.6])t.box(r+l*h-e.fx*.01,1.05,o+c*h-e.fz*.01,.4,.345,.225,15921902,a)}setNight(t){this.night=t;for(let e of this.loaded.values())for(let n of e.userData.lamps||[])n.visible=t>.4}update(t,e=1){let n=Math.ceil(this.range/rn),s=Math.floor(t.x/rn),r=Math.floor(t.z/rn),o=[];for(let l=-n;l<=n;l++)for(let c=-n;c<=n;c++){let h=s+l+","+(r+c),u=Math.hypot((s+l+.5)*rn-t.x,(r+c+.5)*rn-t.z);u<this.range&&this.pieces.has(h)&&!this.loaded.has(h)&&o.push([u,h])}let a=new Set;for(let l of this.way||[]){if(l[2]>(this.ah||0))break;let c=Math.floor(l[0]/rn)+","+Math.floor(l[1]/rn);a.has(c)||(a.add(c),this.pieces.has(c)&&!this.loaded.has(c)&&!o.some(h=>h[1]===c)&&o.push([l[2],c]))}o.sort((l,c)=>l[0]-c[0]);for(let[,l]of o.slice(0,e)){let c=this.build(l);this.loaded.set(l,c),this.scene.add(c)}for(let[l,c]of this.loaded){let h=Math.hypot(c.position.x+rn/2-t.x,c.position.z+rn/2-t.z);c.userData.sleepers&&(c.userData.sleepers.visible=h<900),c.userData.wire&&(c.userData.wire.visible=h<1500),h>this.range+250&&!a.has(l)&&(this.dispose(c),this.loaded.delete(l))}return o.length}};var s0={motorway:[31,2.6,2.6],trunk:[25,2.2,2],primary:[21,1.8,1.7],secondary:[19,1.7,1.2],tertiary:[15,1.6,.9],minor:[10.5,1.4,.32],service:[6,1,.1]},xo=1e3,Xv=[0,900,1800],cc=class{constructor(t,e,n,s,r){Object.assign(this,{scene:t,net:e,world:n,land:s,snd:r}),this.fl=new fr(t,230),this.max=90,this.reset();let o=new Vt;for(let l=0;l<8;l++)o.box(-.3-l*.55-.27,0,0,.55,.11,.05,l%2?16052972:12854813);o.box(.35,0,0,.6,.22,.12,3027509),this.armG=o.build();let a=new Vt;a.box(0,.45,0,.36,1.5,.36,12172477).box(0,1.24,0,.44,.08,.44,5593435),this.postG=a.build(),this.lampG=new Ta(.11,16),this.red=new Se({color:16720914,fog:!1}),this.off=new Se({color:2755850})}reset(){this.cars=[],this.lines=[],this.keys="";for(let t of this.groups||[])this.scene.remove(t.G);this.groups=[],this.gn=-1,this.t=0,this.fl&&this.fl.clear()}roads(t){this.C=this.spots(t);let e=this.land.t,n=[...e.v.values()].filter(l=>l.z===14&&l.ok===1),s=n.map(l=>l.x+"/"+l.y).sort().join()+"|"+this.world.crossings.length;if(s===this.keys&&Math.hypot(t.x-this.lx,t.z-this.lz)<250)return;this.keys=s,this.lx=t.x,this.lz=t.z;let r=new Map(this.lines.map(l=>[l.g,l])),o=[];for(let l of n)for(let c of l.data.transportation||[])if(!(c.t!==2||!s0[c.c]||c.pe||c.za||c.b==="tunnel"||!this.C.some(h=>!(c.x1<h[0]-xo||c.x0>h[0]+xo||c.z1<h[1]-xo||c.z0>h[1]+xo))))for(let h of c.r){let u=r.get(h);if(!u){let f=h.length/2,d=[0];for(let m=1;m<f;m++)d.push(d[m-1]+Math.hypot(h[2*m]-h[2*m-2],h[2*m+1]-h[2*m-1]));if(d[f-1]<12)continue;u={g:h,n:f,s:d,len:d[f-1],c:c.c,k:s0[c.c],f:c,id:o.length}}u.x=[],o.push(u)}this.lines=o;for(let l of this.cars)o.includes(l.l)||(l.dead=!0);for(let l of this.groups)for(let c of o){let h=9,u=0;for(let f=1;f<c.n;f++){let d=c.g[2*f-2],m=c.g[2*f-1],g=c.g[2*f]-d,x=c.g[2*f+1]-m,p=Math.max(0,Math.min(1,((l.x-d)*g+(l.z-m)*x)/(g*g+x*x||1e-9))),v=Math.hypot(d+g*p-l.x,m+x*p-l.z);v<h&&(h=v,u=c.s[f-1]+(c.s[f]-c.s[f-1])*p)}h<7&&c.x.push({G:l,s:u})}this.W=[];let a=0;for(let l of o){let c=1e9;for(let h of this.way||[]){if(h[2]>2700)break;for(let u=0;u<l.n;u+=Math.max(1,l.n>>3))c=Math.min(c,Math.hypot(l.g[2*u]-h[0],l.g[2*u+1]-h[1]))}a+=l.len*l.k[2]*(c<350?2.6:1),this.W.push(a)}this.want=Math.min(this.max,Math.round(a/260))}spots(t){let e=[[t.x,t.z]];for(let n of Xv)if(n){let s=(this.way||[]).find(r=>r[2]===n);s&&e.push(s)}return e}inside(t,e,n=1){return this.C.some(s=>Math.hypot(t-s[0],e-s[1])<xo*n)}pt(t,e,n={}){let s=1;for(;s<t.n-1&&t.s[s]<e;)s++;let r=t.s[s]-t.s[s-1]||1e-9,o=(e-t.s[s-1])/r,a=t.g[2*s-2],l=t.g[2*s-1];return n.tx=(t.g[2*s]-a)/r,n.tz=(t.g[2*s+1]-l)/r,n.x=a+n.tx*r*o,n.z=l+n.tz*r*o,n}spawn(t,e,n,s,r){e.f.o&&(s=e.f.o);let o=Math.random(),a=e.k[0]>14?o<.42?0:o<.78?1:o<.88?2:o<.97?3:4:o<.5?0:o<.9?1:2,l={l:e,s:n,d:s,k:a,v:r??e.k[0]*.8,f:.85+Math.random()*.3,c:a===3?Ya[Math.random()*6|0]:a===4?[15330028,2056090,12728860][Math.random()*3|0]:Ya[Math.random()*Ya.length|0],a:null,lp:e.f.o&&s0[e.c][1]>2&&Math.random()<.3?-1:1};return this.cars.push(l),l}fill(t,e){for(let n=0;n<24&&this.cars.length<this.want;n++){let s=Math.random()*this.W[this.W.length-1],r=this.lines[this.W.findIndex(h=>h>=s)];if(!r)return;let o=Math.random()*r.len,a=r.f.o||(Math.random()<.5?1:-1),l=this.pt(r,o),c=Math.hypot(l.x-t.x,l.z-t.z);!this.inside(l.x,l.z)||!e&&c<750||this.cars.some(h=>h.l===r&&h.d===a&&Math.abs(h.s-o)<16)||r.x.some(h=>Math.abs(h.s-o)<18)||this.spawn(t,r,o,a)}}crossings(){if(this.gn===this.world.crossings.length)return;this.gn=this.world.crossings.length;for(let n of this.groups)this.scene.remove(n.G);this.groups=[];let t=this.world.crossings.filter(n=>!n.track),e=new Set;for(let n of t){if(e.has(n))continue;let s=[n];e.add(n);for(let h=0;h<s.length;h++)for(let u of t)!e.has(u)&&Math.hypot(u.x-s[h].x,u.z-s[h].z)<14&&(e.add(u),s.push(u));let r=n.u,o=s.reduce((h,u)=>h+u.x,0)/s.length,a=s.reduce((h,u)=>h+u.z,0)/s.length,l=s.reduce((h,u)=>h+u.y,0)/s.length,c=s.map(h=>(h.x-o)*r[0]+(h.z-a)*r[1]);this.groups.push({m:s,u:r,x:o,z:a,y:l,a:Math.min(...c),b:Math.max(...c),w:n.w,bar:s.some(h=>h.bar),k:0,closed:!1,sk:Math.max(.45,Math.min(...s.map(h=>{let u=this.net.at(h.e,h.s);return Math.abs(-u.tx*r[1]+u.tz*r[0])})))})}this.keys=""}gear(t){let e=t.G=new re;e.position.set(t.x,t.y,t.z),t.arms=[],t.lamps=[];let n=[-t.u[1],t.u[0]],s=this.world.m.stat;for(let r of[-1,1]){let o=(r<0?t.a:t.b)+r*5.4/t.sk,a=t.w/2+.75,l=t.u[0]*o+n[0]*a*-r,c=t.u[1]*o+n[1]*a*-r,h=Math.atan2(t.u[0]*r,t.u[1]*r);if(this.net.near(t.x+l,t.z+c,4)<2.4)continue;if(t.bar){let f=new xt(this.postG,s);f.position.set(l,-.35,c),f.rotation.y=h,f.castShadow=!0;let d=new xt(this.armG,s),m=new re;m.position.set(l+t.u[0]*r*.24,.78,c+t.u[1]*r*.24),m.rotation.y=h+Math.PI,d.castShadow=!0,m.add(d),m.scale.setScalar(1),d.scale.x=Math.min(1.35,(t.w/2+.5)/4.4+.25),t.arms.push([d,1]),e.add(f,m)}for(let f of[-.16,.16]){let d=new xt(this.lampG,this.off);d.position.set(l+t.u[0]*r*.26+n[0]*f+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.26+n[1]*f+(t.bar?n[1]*-r*.7:0)),d.rotation.y=h,t.lamps.push(d),e.add(d)}let u=new Vt;u.rod([l+(t.bar?n[0]*-r*.7:0),-.7,c+(t.bar?n[1]*-r*.7:0)],[l+(t.bar?n[0]*-r*.7:0),2.4,c+(t.bar?n[1]*-r*.7:0)],.05,14211282).box(l+t.u[0]*r*.2+(t.bar?n[0]*-r*.7:0),2.05,c+t.u[1]*r*.2+(t.bar?n[1]*-r*.7:0),.68,.4,.08,1513755,h),e.add(new xt(u.build(),s))}this.scene.add(e)}guard(t,e,n){let s=new Map;for(let c of t.path){if(c.d0>1600)break;s.set(c.e,c)}let r=new Set([t.front.e,t.rear.e]),o=Math.abs(t.v),a=!1,l=t.ext&&t.ext.length?t.veh.concat(...t.ext.map(c=>c.veh)):t.veh;for(let c of this.groups){let h=Math.hypot(c.x-e.x,c.z-e.z);if(h>2200){c.G&&(this.scene.remove(c.G),c.G=null),c.closed=!1,c.k=0;continue}c.G||this.gear(c);let u=1e9,f=!1;for(let v of c.m){let _=s.get(v.e);if(_){let y=_.d0+(v.s-_.from)*_.sign;y>-2&&(u=Math.min(u,y))}}for(let v of t.ext||[])for(let _ of c.m){let y=v.path.get(_.e);if(y&&v.v>.6){let T=y.d0+(_.s-y.from)*y.sign;T>-2&&T<Math.max(120,v.v*34)&&(f=!0)}}let m=l.some(v=>Math.hypot(v[0]-c.x,v[1]-c.z)<v[2]+(c.b-c.a))||f||u<1e8&&(o>.6?u<Math.max(120,o*34):u<(c.closed?260:45));m&&!c.closed?(c.closed=!0,(c.bar||o>.6)&&this.queue(c,e)):!m&&c.closed&&(c.closed=!1),c.k+=Math.max(-n/5,Math.min(n/7,(c.closed?1:0)-c.k));let g=c.k*c.k*(3-2*c.k);for(let[v]of c.arms)v.rotation.z=-(1-g)*1.45;let x=c.closed||c.k>.05,p=Math.floor(this.t*1.9)%2;c.lamps.forEach((v,_)=>{v.material=x&&_%2===p?this.red:this.off}),x&&h<60&&(a=Math.max(a||0,(1-h/60)**1.5))}a&&(this.bt=(this.bt||0)+n)>.52&&(this.bt=0,this.snd.bell(a*.5))}queue(t,e){if(!(Math.hypot(t.x-e.x,t.z-e.z)<200)){for(let n of this.lines)for(let s of n.x)if(s.G===t)for(let r of n.f.o?[n.f.o]:[1,-1]){let o=n.k[2]>.5?1+(Math.random()*4|0):Math.random()<.5?1:0;for(let a=0;a<o&&this.cars.length<220;a++){let l=(r>0?-t.a:t.b)+7.4/t.sk+2.2+a*7.4,c=s.s-r*(Math.abs(l)+0);c>2&&c<n.len-2&&!this.cars.some(h=>h.l===n&&h.d===r&&Math.abs(h.s-c)<6.6)&&this.spawn(e,n,c,r,0)}}}}hop(t){let e=t.l,n=this.pt(e,t.d>0?e.len:0),s=n.tx*t.d,r=n.tz*t.d,o=null;for(let a of this.lines){if(a===e&&e.len<60)continue;let l=a.f;if(!(n.x<l.x0-6||n.x>l.x1+6||n.z<l.z0-6||n.z>l.z1+6))for(let c=1;c<a.n;c++){let h=a.g[2*c-2],u=a.g[2*c-1],f=a.g[2*c]-h,d=a.g[2*c+1]-u,m=Math.hypot(f,d)||1e-9,g=Math.max(0,Math.min(1,((n.x-h)*f+(n.z-u)*d)/(m*m))),x=Math.hypot(h+f*g-n.x,u+d*g-n.z);if(x>5)continue;let p=a.s[c-1]+m*g;for(let v of[1,-1]){if(a.f.o&&a.f.o!==v||a===e&&Math.abs(p-(t.d>0?e.len:0))<8||(v>0?p>a.len-6:p<6))continue;let _=(f/m*s+d/m*r)*v;if(_<-.5)continue;let y=_+Math.random()*.9+a.k[2]*.15-x*.1;(!o||y>o.sc)&&(o={sc:y,q:a,s:p,d:v})}}}return o?(t.l=o.q,t.s=o.s,t.d=o.d,t.turn=1,!0):!1}ground(t,e){let n=t.l.f,s;if(n.b==="bridge"&&(s=this.land.mosty.vyska(n,e.x,e.z)),s=s??this.land.y(e.x,e.z,null),s===null)return null;for(let r of t.l.x){let o=t.s-r.s;if(Math.abs(o)>26)continue;let a=-1e9;for(let l of r.G.m){let c=Math.abs((e.x-l.x)*r.G.u[0]+(e.z-l.z)*r.G.u[1]),h=l.sk||1,u=1.9/h,f=7.5/h;c<f&&(a=Math.max(a,l.y-(c<u?.012:.012+(c-u)/(f-u)*.6)))}a>s&&(s=a)}return s+.02}update(t,e,n,s){if(this.t+=n,this.crossings(),this.roads(t),this.guard(e,t,n),!this.lines.length){this.fl.clear();return}this.fill(t,!this.cars.length);let r=new Map;for(let c of this.cars){let h=c.l.id*2+(c.d>0?1:0);r.has(h)||r.set(h,[]),r.get(h).push(c)}let o={},a={};for(let c of r.values())c.sort((h,u)=>(u.s-h.s)*h.d);for(let c of r.values())for(let h=0;h<c.length;h++){let u=c[h],f=u.l,d=1e9,m=0;if(h){let v=c[h-1];d=(v.s-u.s)*u.d-(co[v.k].l+co[u.k].l)/2,m=v.v}for(let v of f.x)if(v.G.closed){let _=u.d*1>0?-v.G.a:v.G.b,y=(v.s-u.s)*u.d-Math.abs(_)-6.9/v.G.sk-co[u.k].l/2;y>-3&&y<d&&(d=Math.max(0,y),m=0)}let g=f.k[0]*u.f*(u.turn>0?.45:1),x=2+u.v*1.2+u.v*(u.v-m)/4.5,p=1.7*(1-(u.v/g)**4-(d<200?(Math.max(2,x)/Math.max(.3,d))**2:0));u.v=Math.max(0,u.v+Math.max(-7,p)*n),u.turn>0&&(u.turn-=n*.6),u.s+=u.v*u.d*n,(u.s>f.len||u.s<0)&&(this.hop(u)||(u.dead=!0))}let l=[];for(let c of this.cars){if(c.dead)continue;if(this.pt(c.l,Math.max(0,Math.min(c.l.len,c.s)),o),!this.inside(o.x,o.z,1.15)){c.dead=!0;continue}let h=c.l.f.o&&c.l.k[1]<2?0:c.l.k[1]*(c.l.f.o?c.lp:1),u=o.tx*c.d,f=o.tz*c.d,d=o.x-f*h,m=o.z+u*h,g=Math.atan2(-u,-f),x=this.ground(c,o);if(x===null)continue;c.a===null&&(c.a=g,c.x=d,c.z=m,c.y=x);let p=g-c.a;for(;p>Math.PI;)p-=6.283185;for(;p<-Math.PI;)p+=6.283185;let v=1-Math.exp(-n*(2+c.v*.5));c.a+=p*v;let _=Math.hypot(d-c.x,m-c.z)>14?1:1-Math.exp(-n*7);c.x+=(d-c.x)*_+u*c.v*n*(1-_),c.z+=(m-c.z)*_+f*c.v*n*(1-_);let y=x-c.y;c.p=(c.p||0)*.9+.1*(c.v>1&&n>0?Math.max(-.15,Math.min(.15,Math.atan2(y*_,c.v*n||1))):0),c.y+=y*_,l.push(c)}this.cars=this.cars.filter(c=>!c.dead),this.fl.draw(l,Math.round(t.x/200)*200,Math.round(t.z/200)*200,s>.4,t)}};var r0=new Map,qv=[["power","V\xFDkon","kW",1e3],["force","\u0164a\u017En\xE1 sila","kN",1e3],["mass","Hmotnos\u0165","t",1e3],["vmax","Najvy\u0161\u0161ia r\xFDchlos\u0165","km/h",1]],Yv=i=>gn[i]||io.find(t=>"R"+t.id===i);function Zv(i,t={}){let e=Yv(i);if(!e)return;r0.has(i)||r0.set(i,{nazov:e.nazov,popis:e.popis,spec:{...e.spec}});let n=r0.get(i);if(e.nazov=t.nazov||n.nazov,e.spec){e.popis=t.popis||n.popis;for(let[s]of qv)e.spec[s]=t.spec&&+t.spec[s]||n.spec[s];e.zakladFarby=t.farby||null}else e.nove=new Map(Object.entries(t.farby||{}).filter(([s,r])=>/^[0-9a-f]{6}$/.test(s)&&Gh(r)).map(([s,r])=>[parseInt(s,16),parseInt(r.slice(1),16)]));e.udrzba=!!t.udrzba}function od(i){for(let[t,e]of Object.entries(i||{}))Zv(t,e)}var Ti=document.getElementById("mytn-modely"),Ye=i=>Ti.querySelector(`[data-k="${i}"]`),bs=window.MYTN_ADMIN||{},ts=i=>String(i).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ji=(i,t,e)=>{let n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.innerHTML=e),n};od(bs.modely);var Mr=[...io.map(i=>({id:"R"+i.id,druh:"Ru\u0161ne",nazov:i.nazov,r:i})),...Object.values(gn).map(i=>({id:i.id,druh:i.nakl?"N\xE1kladn\xE9 vozne":"Osobn\xE9 vozne",nazov:i.nazov,v:i}))],cd=new Ne({vertexColors:!0}),ld={stations:[{name:"Stanica"}],near:()=>9,at:()=>({x:0,z:0,tx:0,tz:1})},ad=null,h0=()=>ad||(ad=new mo(new hn,ld)),hc=i=>()=>{let t=h0(),e=new Vt,n=new Vt,s=new re;return i(t,e,n,s),e.empty||s.add(new xt(e.build(),t.m.stat)),n.empty||s.add(new xt(n.build(),t.m.glow)),s},jn=(i,t,e,n,s,r)=>Mr.push({id:i,druh:t,nazov:e,subor:n,f:s,popis:r}),go="Liptovsk\xE1 Tepl\xE1",Qi=null;async function hd(i){Qi=Qi||await fetch(bs.track+"index.json"+bs.trackVer).then(h=>h.json());let t=c0(!0),e=new ho(Qi,bs.track,bs.trackVer),n=new mo(t,e),s=e.stations.find(h=>h.name===i);if(!s)return null;e.setOrigin(s),await e.load(0,0,900,(h,u)=>n.add(h,u)),n.range=420;for(let h=0;h<60&&n.update({x:0,y:0,z:0},4);h++);let r=e.around(0,0,200),o=new Set(r.map(h=>h[0])).size,a=0,l=Qi.st.findIndex(h=>h[0]===i);for(let h of n.buildings||[])h.st===l&&a++;let c=e.yNear(0,0,80)||0;return t.zem.position.y=c-.86,{s:t,vn:null,dl:70,cy:c+4,ud:[["N\xE1zov",i],["Druh",s.halt?"zast\xE1vka":"stanica"],["Poloha",(s.lat/1e7).toFixed(5)+", "+(s.lon/1e7).toFixed(5)],["\xDAseky ko\u013Eaj\xED do 200 m",o],["N\xE1stupi\u0161tia",new Set((n.platforms||[]).filter(h=>h.st===l)).size],["Trojuholn\xEDky",wi(t).toLocaleString("sk")],["S\xFAbor","assets/siet (sie\u0165) a src/world.js"]]}}jn("ST","Stanice","Stanica Liptovsk\xE1 Tepl\xE1","",null,"ko\u013Eaje, n\xE1stupi\u0161tia, budova; d\xE1 sa vybra\u0165 ka\u017Ed\xE1 zo SR");jn("BUD","Stanice","Stani\u010Dn\xE1 budova","src/world.js",hc((i,t,e,n)=>i.building(t,e,n,{pts:[[-9,-5],[9,-5],[9,5],[-9,5]],l:2,st:0},0,0)));jn("NAS","Stanice","N\xE1stupi\u0161te s lampou, lavi\u010Dkou a tabu\u013Eou","src/world.js",hc((i,t,e,n)=>{let s=[];for(let r=0;r<9;r++)s.push([-1.6,r*6-24,1.6,r*6-24,0]);for(let r=1;r<9;r++)i.platform(t,e,n,{p:{rows:s,st:0},i:r},0,0)}));jn("STO","Tra\u0165","Trak\u010Dn\xFD sto\u017Eiar","src/world.js",()=>{let i=h0(),t=new re,e=i.mastG||i.mast();return t.add(e.isObject3D?e.clone():new xt(e,i.m.stat)),t});for(let[i,t]of[["m","Hlavn\xE9 n\xE1vestidlo"],["d","Predzves\u0165"],["s","Zria\u010Fovacie n\xE1vestidlo"]])jn("N"+i.toUpperCase(),"Tra\u0165",t,"src/world.js",hc((e,n,s)=>e.signal(n,s,{x:-2.36,z:0,fx:0,fz:1,kind:i},0,0)));jn("ZAR","Tra\u0165","Zar\xE1\u017Eadlo","src/world.js",hc((i,t)=>i.buffer(t,{x:0,z:0,fx:0,fz:1},0,0)));jn("ZAV","Tra\u0165","Priecestie so z\xE1vorami","src/premavka.js",()=>{let i=new re,t=h0(),e=new cc(new hn,ld,t,null,{bell(){}}),n={u:[1,0],x:0,z:0,y:0,a:0,b:0,w:6,bar:!0,sk:1,m:[]};e.gear(n),i.add(n.G),n.lamps.forEach((r,o)=>{r.material=o%2?e.red:e.off});let s=new Vt;return s.box(0,-.06,0,16,.08,6,5921371),i.add(new xt(s.build(),t.m.stat)),i});var o0=null;["Osobn\xE9 auto","Kombi","Dod\xE1vka","N\xE1kladn\xE9 auto","Autobus"].forEach((i,t)=>jn("A"+t,"Cestn\xE9 vozidl\xE1",i,"src/auta.js",()=>(o0=o0||new fr(new hn,1),new xt(o0.m[t].geometry,new ie({vertexColors:!0,roughness:.35,metalness:.25,color:[12728874,3108277,15790318,3897930,14256670][t]})))));var a0=null;["Smrek","Smrek, druh\xFD tvar","Listnat\xFD strom, vysok\xFD","Listnat\xFD strom","Ker","Borovica","Breza","Smrek, tret\xED tvar","Topo\u013E","Dub","V\u0155ba","Ag\xE1t","Smrekovec","Kosodrevina","Jed\u013Ea","Ovocn\xFD strom"].forEach((i,t)=>jn("S"+t,"Stromy",i,"src/nature.js",()=>{a0=a0||new Qa(Kn,new hn);let e=a0.types[t],n=new re;return n.add(new xt(e.leaf,e.leafM.material),new xt(e.trunk,e.trunkM.material)),n}));jn("L1","\u013Dudia","Cestuj\xFAci","src/modely/vagony/ludia.js",()=>{let i=new ur(12);for(let t=0;t<6;t++)i.stoji((t-2.5)*.75,0,0,0);return new xt(i.build(),cd)});jn("L2","\u013Dudia","Sprievodca","src/modely/vagony/ludia.js",()=>{let i=ro(cd);return i.userData.hyb(0,0,0),i});function c0(i){let t=new hn;t.background=new Bt(13622242);let e=new Vi(16777215,9278863,2),n=new Gi(16777215,2.4);n.position.set(-14,20,-10),t.add(e,n);let s=new xt(new Me(200,200),new Ne({color:11450548}));if(s.rotation.x=-Math.PI/2,s.position.y=-.18,t.add(s),t.zem=s,!i)for(let r of[-.75,.75]){let o=new xt(new Re(.07,.16,60),new ie({color:8223350,metalness:.6,roughness:.4}));o.position.set(r,-.08,0),t.add(o)}return t}var wi=i=>{let t=0;return i.traverse(e=>{e.isMesh&&(t+=(e.geometry.index?e.geometry.index.count:e.geometry.attributes.position.count)/3)}),Math.round(t)};function u0(i){if(i.hotovo)return i.hotovo;if(i.f){let a=c0(!0),l=i.f(),c=new Nn().setFromObject(l),h=c.getSize(new O),u=c.getCenter(new O);return l.position.x-=u.x,l.position.z-=u.z,l.position.y-=c.min.y+.18,a.add(l),i.hotovo={s:a,vn:null,dl:Math.max(1.2,h.y*1.3,Math.max(h.x,h.z)*.85),cy:h.y/2,ud:[["Rozmery (\u0161 \xD7 v \xD7 d)",[h.x,h.y,h.z].map(f=>f.toFixed(1).replace(".",",")).join(" \xD7 ")+" m"],["Trojuholn\xEDky",wi(l).toLocaleString("sk")],["S\xFAbor",i.subor]]}}let t=c0(),e,n,s,r,o;if(i.r){let a=i.r.exterier(),l=i.r.spec,c=i.r.interier();zf(a,i.r),a.bogies.forEach((h,u)=>{h.position.set(0,0,(u?1:-1)*l.bogie),t.add(h)}),t.add(a.body),a.lamps.forEach((h,u)=>{h.white.visible=!u,h.red.visible=!!u}),s=l.len,e=c.scene,c.hemi.intensity=2,c.sun.position.set(-3,5,-4),c.lamp.forEach(h=>{h.intensity=1.2}),c.panel({time:"12:00",dir:"VPRED",st:"Liptovsk\xE1 Tepl\xE1",kv:3,i1:0,v:0,kn:0,pipe:5,cyl:0,power:0,brake:0,lim:120},0),o=h=>[Math.abs(h)<5.4?.95:0,3.32,h],n=[-6.2,6.2],r=[["D\u013A\u017Eka",l.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165",(l.mass/1e3).toFixed(1).replace(".",",")+" t"],["V\xFDkon",(l.power/1e3).toLocaleString("sk")+" kW"],["\u0164a\u017En\xE1 sila",l.force/1e3+" kN"],["Najvy\u0161\u0161ia r\xFDchlos\u0165",l.vmax+" km/h"],["Trojuholn\xEDky",(wi(a.body)+wi(a.bogies[0])*2+wi(e)).toLocaleString("sk")],["S\xFAbor","src/modely/rusne/rad"+i.r.id+".js"]]}else{let a=new ja(t,null);a.set([i.v.id],{len:0,bogie:0,mass:0,brake:0});let l=a.voz[0],c=l.z;if(l.B.forEach((u,f)=>u.position.set(0,0,(f?1:-1)*c.bogie)),i.v.nakl)return i.hotovo={s:t,vn:null,dl:c.len,ud:[["Ozna\u010Denie",i.v.id+" ("+i.v.napis[1]+")"],["D\u013A\u017Eka",c.len.toFixed(2).replace(".",",")+" m"],["Hmotnos\u0165 s n\xE1kladom",c.mass/1e3+" t"],["Trojuholn\xEDky",(wi(l.G)+wi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+Vh[i.v.id]]]};a.vstup(1),a.hemi.intensity=1.7,a.sun.position.set(-3,6,-3),e=a.sc,s=wn.len;let h=i.v.os;o=u=>{let f=1;for(;f<h.length-1&&h[f][0]<u;)f++;let d=Math.max(0,Math.min(1,(u-h[f-1][0])/(h[f][0]-h[f-1][0])));return[h[f-1][1]+(h[f][1]-h[f-1][1])*d,2.9,u]},n=[-11.3,11.3],r=[["Ozna\u010Denie",i.v.id],["D\u013A\u017Eka","24,50 m"],["Hmotnos\u0165",wn.mass/1e3+" t"],[l.t.lezia.length?"L\xF4\u017Eka":"Miesta na sedenie",l.t.lezia.length||l.seats.length],["\u013Dudia vo vozni",l.n],["Trojuholn\xEDky",(wi(l.G)+wi(l.B[0])*2).toLocaleString("sk")],["S\xFAbor","src/modely/vagony/"+Vh[i.v.id]]]}return i.hotovo={s:t,vn:e,os:o,miesta:n,dl:s,ud:r}}var Kn,Ki=Ye("platno"),yn=new Ze(32,2,.05,300),Pe={m:null,rez:"vonku",a:.75,b:.16,d:1,ya:0,yb:0};function $v(){let i=Ki.clientWidth,t=Math.round(i/2);Kn.setPixelRatio(Math.min(2,devicePixelRatio)),Kn.setSize(i,t,!1),yn.aspect=i/t}function ud(i,t,e,n){let s=i.dl*1.62*n;yn.fov=32;let r=i.cy??2;yn.position.set(-Math.sin(t)*Math.cos(e)*s,r+.4+Math.max(-.3,Math.sin(e)*s),-Math.cos(t)*Math.cos(e)*s),yn.lookAt(0,r,0),yn.updateProjectionMatrix()}function ji(){if(!Pe.m)return;let i=u0(Pe.m);if($v(),Ti.querySelector('[data-r="vnutri"]').disabled=Ye("miesto").disabled=!i.vn,Pe.rez==="vonku"||!i.vn)ud(i,Pe.a,Pe.b,Pe.d),Kn.render(i.s,yn);else{let t=+Ye("miesto").value/100,e=i.os(i.miesta[0]+(i.miesta[1]-i.miesta[0])*t);yn.fov=66,yn.position.set(e[0],e[1],e[2]),yn.rotation.set(Pe.yb,Math.PI+Pe.ya,0,"YXZ"),yn.updateProjectionMatrix(),i.vn.background=new Bt(12178402),Kn.render(i.vn,yn)}}async function l0(i){let t=Ye("stanica");if(t.hidden=i.id!=="ST",i.id==="ST"&&!i.hotovo){if(Ye("nazov").textContent="Na\u010D\xEDtavam stanicu "+go+"\u2026",i.hotovo=await hd(go),!i.hotovo)return;i.nazov="Stanica "+go,Jv()}Pe.m=i,(i.f||i.id==="ST")&&(Pe.rez="vonku",Ti.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e.dataset.r==="vonku"))),Pe.ya=Pe.m.r?Math.PI:0,Pe.yb=0,Ye("miesto").value=i.r?0:14,Ye("nazov").textContent=i.nazov,Ye("udaje").innerHTML=u0(i).ud.map(([e,n])=>`<tr><th scope="row">${ts(e)}</th><td>${ts(n)}</td></tr>`).join(""),Ti.querySelectorAll(".mm-karta").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.id===i.id))),ji()}function Jv(){let i=Ye("stlist");if(!(i.children.length||!Qi))for(let t of Qi.st){let e=document.createElement("option");e.value=t[0],i.append(e)}}Ye("stvyber").onchange=async i=>{let t=Mr.find(e=>e.id==="ST");!Qi||!Qi.st.some(e=>e[0]===i.target.value)||(go=i.target.value,t.hotovo=null,await l0(t))};var vo={};async function Kv(){let i=Ye("zoznam");i.innerHTML="";let t="";for(let e of Mr){e.druh!==t&&(t=e.druh,i.append(Ji("h2","",`${t} (${Mr.filter(s=>s.druh===t).length})`)));let n=Ji("button","mm-karta",`<img alt=""><span><strong>${ts(e.nazov)}</strong><small>${ts(e.r?e.r.popis:e.v?"ozna\u010Denie "+e.id:e.popis||e.subor)}</small></span>`);n.type="button",n.dataset.id=e.id,n.setAttribute("aria-pressed","false"),n.onclick=()=>l0(e),i.append(n)}for(let e of Mr){if(e.id==="ST"&&(e.hotovo=await hd(go).catch(()=>null)),e.id==="ST"&&!e.hotovo)continue;let n=u0(e);Kn.setPixelRatio(1),Kn.setSize(396,174,!1),yn.aspect=396/174,ud(n,e.r?.75:.95,e.id==="ST"?.35:.12,e.v?.84:.95),Kn.render(n.s,yn),vo[e.id]=Ki.toDataURL("image/jpeg",.86),i.querySelector(`[data-id="${e.id}"] img`).src=vo[e.id],Ti.querySelectorAll(`.mm-voz img[data-v="${e.id}"]`).forEach(s=>{s.src=vo[e.id]}),e===Mr[0]?l0(e):ji(),await new Promise(s=>setTimeout(s,15))}}var lc=JSON.parse(JSON.stringify(bs.supravy||Lf));function yo(){let i=Ye("editor");i.innerHTML="",lc.forEach((t,e)=>{let n=Ji("div","mm-sup"),s=Ji("div","mm-hlava",`<label>N\xE1zov <input type="text" maxlength="60" value="${ts(t.nazov)}"></label><label>Prida\u0165 voze\u0148 <select>${Object.values(gn).map(a=>`<option value="${a.id}">${ts(a.nazov)}</option>`).join("")}</select></label><button type="button" class="button" data-p>Prida\u0165</button><span data-i></span><button type="button" class="button-link-delete" data-z>Odstr\xE1ni\u0165 s\xFApravu</button>`),r=Ji("div","mm-vlak");s.querySelector("input").oninput=a=>{t.nazov=a.target.value},s.querySelector("[data-p]").onclick=()=>{t.voz.length<(bs.max||15)&&(t.voz.push(s.querySelector("select").value),yo())},s.querySelector("[data-z]").onclick=()=>{lc.splice(e,1),yo()},s.querySelector("[data-i]").textContent=t.voz.length?`${t.voz.length} voz\u0148ov, ${Math.round(t.voz.reduce((a,l)=>a+(gn[l]&&gn[l].roz||wn).len,16.74))} m, ${Math.round(t.voz.reduce((a,l)=>a+(gn[l]&&gn[l].roz||wn).mass/1e3,89.6))} t`:"len ru\u0161e\u0148";let o=(a,l,c)=>{let h=Ji("div","mm-voz",`<img alt="" data-v="${a}"${vo[a]?` src="${vo[a]}"`:""}><b>${ts(l)}</b>`);if(c!==void 0){let u=Ji("div");for(let[f,d,m]of[["\u25C4","Posun\xFA\u0165 dopredu",()=>{c&&([t.voz[c-1],t.voz[c]]=[t.voz[c],t.voz[c-1]])}],["\u2715","Odobra\u0165",()=>t.voz.splice(c,1)],["\u25BA","Posun\xFA\u0165 dozadu",()=>{c<t.voz.length-1&&([t.voz[c+1],t.voz[c]]=[t.voz[c],t.voz[c+1]])}]]){let g=Ji("button","",f);g.type="button",g.title=d,g.setAttribute("aria-label",d),g.onclick=()=>{m(),yo()},u.append(g)}h.append(u)}return h};r.append(o("R"+io[0].id,"Ru\u0161e\u0148 350")),t.voz.forEach((a,l)=>r.append(o(a,gn[a]?gn[a].nazov:a,l))),n.append(s,r),i.append(n)})}Ye("nova").onclick=()=>{lc.push({id:"",nazov:"Nov\xE1 s\xFAprava",voz:["B"]}),yo(),Ye("editor").lastChild.scrollIntoView({behavior:"smooth",block:"center"})};Ye("form").addEventListener("submit",()=>{Ye("supravy").value=JSON.stringify(lc)});yo();try{Kn=new ga({canvas:Ki,antialias:!0,preserveDrawingBuffer:!0}),Kn.toneMapping=Mh,Kn.toneMappingExposure=1;let i=null;Ki.addEventListener("pointerdown",t=>{Ki.setPointerCapture(t.pointerId),i=[t.clientX,t.clientY]}),Ki.addEventListener("pointerup",()=>{i=null}),Ki.addEventListener("pointermove",t=>{if(!i)return;let e=t.clientX-i[0],n=t.clientY-i[1];i=[t.clientX,t.clientY],Pe.rez==="vonku"?(Pe.a+=e*.008,Pe.b=Math.max(-.02,Math.min(1.3,Pe.b+n*.006))):(Pe.ya+=e*.005,Pe.yb=Math.max(-1.1,Math.min(1.1,Pe.yb+n*.004))),ji()}),Ki.addEventListener("wheel",t=>{Pe.rez==="vonku"&&(t.preventDefault(),Pe.d=Math.max(.25,Math.min(1.8,Pe.d*(t.deltaY>0?1.1:.91))),ji())},{passive:!1}),Ti.querySelectorAll("[data-r]").forEach(t=>{t.onclick=()=>{Pe.rez=t.dataset.r,Ti.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("button-primary",e===t)),ji()}}),Ti.querySelector('[data-r="vonku"]').classList.add("button-primary"),Ye("miesto").oninput=()=>{Pe.rez!=="vnutri"?Ti.querySelector('[data-r="vnutri"]').click():ji()},addEventListener("resize",ji),Kv().then(()=>ji())}catch(i){Ye("zoznam").innerHTML="<p>Prehliada\u010D nem\xE1 zapnut\xFA 3D grafiku, n\xE1h\u013Eady modelov sa nedaj\xFA uk\xE1za\u0165. "+ts(i.message)+"</p>"}})();
