var Yr={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Zr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Qd=0,xh=1,ep=2;var ga=1,tp=2,xo=3,Kr=0,Fn=1,si=2,wr=0,vo=1,vh=2,yh=3,bh=4,ys=5;var Li=100,np=101,ip=102,rp=103,sp=104,op=200,nr=201,ap=202,lp=203,_h=204,Xi=205,cp=206,up=207,hp=208,fp=209,dp=210,pp=211,mp=212,gp=213,xp=214,wl=0,El=1,Tl=2,oo=3,Al=4,Rl=5,Cl=6,Pl=7,Mh=0,vp=1,yp=2,ir=0,Sh=1,wh=2,Eh=3,Th=4,Ah=5,Rh=6,Ch=7;var Ph=300,bs=301,yo=302,Jl=303,jl=304,ao=1e3,Ri=1001,Il=1002,Ut=1003,bp=1004;var xa=1005;var Zt=1006,Ql=1007;var qi=1008;var wn=1009,Ih=1010,Lh=1011,$r=1012,ec=1013,Hn=1014,Jn=1015,Yi=1016,tc=1017,nc=1018,_s=1020,Dh=35902,Nh=35899,Fh=1021,kh=1022,yn=1023,Sr=1026,Er=1027,Oh=1028,ic=1029,Jr=1030,rc=1031;var bo=1033,va=33776,ya=33777,ba=33778,_a=33779,sc=35840,oc=35841,ac=35842,lc=35843,cc=36196,uc=37492,hc=37496,fc=37488,dc=37489,Ma=37490,pc=37491,mc=37808,gc=37809,xc=37810,vc=37811,yc=37812,bc=37813,_c=37814,Mc=37815,Sc=37816,wc=37817,Ec=37818,Tc=37819,Ac=37820,Rc=37821,Cc=36492,Pc=36494,Ic=36495,Lc=36283,Dc=36284,Sa=36285,Nc=36286;var Qo=2300,Ll=2301,Ml=2302,hh=2303,fh=2400,dh=2401,ph=2402;var _p=3200;var Uh=0,Mp=1,jn="",Zn="srgb",ea="srgb-linear",ta="linear",Vt="srgb";var Sl=7680;var Sp=519,wp=512,Ep=513,Tp=514,Bh=515,Ap=516,Rp=517,zh=518,Vh=519,Cp=35044,Hh=35048;var un="300 es",Ci=2e3,na=2001;function Mx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Sx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pp(){let n=ia("canvas");return n.style.display="block",n}var Cd={},lo=null;function Gh(...n){let e="THREE."+n.shift();lo?lo("log",e,...n):console.log(e,...n)}function Ip(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function je(...n){n=Ip(n);let e="THREE."+n.shift();if(lo)lo("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=Ip(n);let e="THREE."+n.shift();if(lo)lo("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $o(...n){let e=n.join(" ");e in Cd||(Cd[e]=!0,je(...n))}function Lp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Dp={[wl]:wl,[Tl]:Cl,[Al]:Al,[oo]:Rl,[El]:El,[Cl]:Tl,[Pl]:Pl,[Rl]:oo},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,Jo=Math.PI/180,co=180/Math.PI;function _o(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Wh(n,e){return(n%e+e)%e}function wx(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Ex(n,e,t){return n!==e?(t-n)/(e-n):0}function jo(n,e,t){return(1-t)*n+t*e}function Tx(n,e,t,i){return jo(n,e,1-Math.exp(-t*i))}function Ax(n,e=1){return e-Math.abs(Wh(n,e*2)-e)}function Rx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Cx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Px(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Ix(n,e){return n+Math.random()*(e-n)}function Lx(n){return n*(.5-Math.random())}function Dx(n){n!==void 0&&(Pd=n);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nx(n){return n*Jo}function Fx(n){return n*co}function kx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Ox(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Xh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ux(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),d=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*d,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*d,a*c);break;case"ZXZ":n.set(l*d,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*m,l*f,a*c);break;case"YXY":n.set(l*f,a*u,l*m,a*c);break;case"ZYZ":n.set(l*m,l*f,a*u,a*c);break;default:je("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function qh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(n,e){if(e.constructor===Float32Array)return n;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Fp(n,e){if(e.constructor===Float32Array)return n;let t=qh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var oi={DEG2RAD:Jo,RAD2DEG:co,generateUUID:_o,clamp:vt,euclideanModulo:Wh,mapLinear:wx,inverseLerp:Ex,lerp:jo,damp:Tx,pingpong:Ax,smoothstep:Rx,smootherstep:Cx,randInt:Px,randFloat:Ix,randFloatSpread:Lx,seededRandom:Dx,degToRad:Nx,radToDeg:Fx,isPowerOfTwo:kx,ceilPowerOfTwo:Ox,floorPowerOfTwo:Xh,setQuaternionFromProperEuler:Ux,normalize:Fp,denormalize:Np},Ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],h=s[o+0],f=s[o+1],m=s[o+2],x=s[o+3];if(d!==x||l!==h||c!==f||u!==m){let p=l*h+c*f+u*m+d*x;p<0&&(h=-h,f=-f,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let y=Math.acos(p),_=Math.sin(y);g=Math.sin(g*y)/_,a=Math.sin(a*y)/_,l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+x*a}else{l=l*g+h*a,c=c*g+f*a,u=u*g+m*a,d=d*g+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=y,c*=y,u*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[o],h=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-a*f,e[t+2]=c*m+u*f+a*h-l*d,e[t+3]=u*m-a*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),d=a(s/2),h=l(i/2),f=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+a+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-r)*f}else if(i>a&&i>d){let f=2*Math.sqrt(1+i-a-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+c)/f}else if(a>d){let f=2*Math.sqrt(1+a-i-d);this._w=(s-c)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-i-a);this._w=(o-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*u,this.y=i+l*u+a*c-s*d,this.z=r+l*d+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gu=new V,Id=new vi,rt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],x=r[0],p=r[3],g=r[6],y=r[1],_=r[4],b=r[7],w=r[2],S=r[5],v=r[8];return s[0]=o*x+a*y+l*w,s[3]=o*p+a*_+l*S,s[6]=o*g+a*b+l*v,s[1]=c*x+u*y+d*w,s[4]=c*p+u*_+d*S,s[7]=c*g+u*b+d*v,s[2]=h*x+f*y+m*w,s[5]=h*p+f*_+m*S,s[8]=h*g+f*b+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,h=a*l-u*s,f=c*s-o*l,m=t*d+i*h+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return $o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wu.makeScale(e,t)),this}rotate(e){return $o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wu.makeRotation(-e)),this}translate(e,t){return $o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wu=new rt,Ld=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dd=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bx(){let n={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Vt&&(r.r=Mr(r.r),r.g=Mr(r.g),r.b=Mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(r.r=so(r.r),r.g=so(r.g),r.b=so(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===jn?ta:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ea]:{primaries:e,whitePoint:i,transfer:ta,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zn},outputColorSpaceConfig:{drawingBufferColorSpace:Zn}},[Zn]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:Ld,fromXYZ:Dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zn}}}),n}var Et=Bx();function Mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function so(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var qs,Dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qs===void 0&&(qs=ia("canvas")),qs.width=e.width,qs.height=e.height;let r=qs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=qs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mr(t[i]/255)*255):t[i]=Mr(t[i]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},zx=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=_o(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Xu(r[o].image)):s.push(Xu(r[o]))}else s=Xu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var Vx=0,qu=new V,$n=class n extends Gi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ri,r=Ri,s=Zt,o=qi,a=yn,l=wn,c=n.DEFAULT_ANISOTROPY,u=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=_o(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qu).x}get height(){return this.source.getSize(qu).y}get depth(){return this.source.getSize(qu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ao:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ao:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Ph;$n.DEFAULT_ANISOTROPY=1;var Dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],x=l[2],p=l[6],g=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,b=(f+1)/2,w=(g+1)/2,S=(u+h)/4,v=(d+x)/4,M=(m+p)/4;return _>b&&_>w?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=S/i,s=v/i):b>w?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=S/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=v/s,r=M/s),this.set(i,r,s,t),this}let y=Math.sqrt((p-m)*(p-m)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(p-m)/y,this.y=(d-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Gi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new $n({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Zt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Nl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ra=class extends $n{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends $n{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ut,this.minFilter=Ut,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var sn=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,d,h,f,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,d,h,f,m,x,p)}set(e,t,i,r,s,o,a,l,c,u,d,h,f,m,x,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/Ys.setFromMatrixColumn(e,0).length(),s=1/Ys.setFromMatrixColumn(e,1).length(),o=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*d,m=a*u,x=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h+x*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,f=l*d,m=c*u,x=c*d;t[0]=h-x*a,t[4]=-o*d,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,f=o*d,m=a*u,x=a*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+x,t[1]=l*d,t[5]=x*c+h,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=x-h*d,t[8]=m*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-x*d}else if(e.order==="XZY"){let h=o*l,f=o*c,m=a*l,x=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+x,t[5]=o*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=a*u,t[10]=x*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hx,e,Gx)}lookAt(e,t,i){let r=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),Nr.crossVectors(i,mi),Nr.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),Nr.crossVectors(i,mi)),Nr.normalize(),nl.crossVectors(mi,Nr),r[0]=Nr.x,r[4]=nl.x,r[8]=mi.x,r[1]=Nr.y,r[5]=nl.y,r[9]=mi.y,r[2]=Nr.z,r[6]=nl.z,r[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],x=i[6],p=i[10],g=i[14],y=i[3],_=i[7],b=i[11],w=i[15],S=r[0],v=r[4],M=r[8],P=r[12],R=r[1],C=r[5],L=r[9],B=r[13],N=r[2],U=r[6],X=r[10],O=r[14],H=r[3],z=r[7],K=r[11],ie=r[15];return s[0]=o*S+a*R+l*N+c*H,s[4]=o*v+a*C+l*U+c*z,s[8]=o*M+a*L+l*X+c*K,s[12]=o*P+a*B+l*O+c*ie,s[1]=u*S+d*R+h*N+f*H,s[5]=u*v+d*C+h*U+f*z,s[9]=u*M+d*L+h*X+f*K,s[13]=u*P+d*B+h*O+f*ie,s[2]=m*S+x*R+p*N+g*H,s[6]=m*v+x*C+p*U+g*z,s[10]=m*M+x*L+p*X+g*K,s[14]=m*P+x*B+p*O+g*ie,s[3]=y*S+_*R+b*N+w*H,s[7]=y*v+_*C+b*U+w*z,s[11]=y*M+_*L+b*X+w*K,s[15]=y*P+_*B+b*O+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],x=e[7],p=e[11],g=e[15],y=l*f-c*h,_=a*f-c*d,b=a*h-l*d,w=o*f-c*u,S=o*h-l*u,v=o*d-a*u;return t*(x*y-p*_+g*b)-i*(m*y-p*w+g*S)+r*(m*_-x*w+g*v)-s*(m*b-x*S+p*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],x=e[13],p=e[14],g=e[15],y=t*a-i*o,_=t*l-r*o,b=t*c-s*o,w=i*l-r*a,S=i*c-s*a,v=r*c-s*l,M=u*x-d*m,P=u*p-h*m,R=u*g-f*m,C=d*p-h*x,L=d*g-f*x,B=h*g-f*p,N=y*B-_*L+b*C+w*R-S*P+v*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return e[0]=(a*B-l*L+c*C)*U,e[1]=(r*L-i*B-s*C)*U,e[2]=(x*v-p*S+g*w)*U,e[3]=(h*S-d*v-f*w)*U,e[4]=(l*R-o*B-c*P)*U,e[5]=(t*B-r*R+s*P)*U,e[6]=(p*b-m*v-g*_)*U,e[7]=(u*v-h*b+f*_)*U,e[8]=(o*L-a*R+c*M)*U,e[9]=(i*R-t*L-s*M)*U,e[10]=(m*S-x*b+g*y)*U,e[11]=(d*b-u*S-f*y)*U,e[12]=(a*P-o*C-l*M)*U,e[13]=(t*C-i*P+r*M)*U,e[14]=(x*_-m*w-p*y)*U,e[15]=(u*w-d*_+h*y)*U,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,d=a+a,h=s*c,f=s*u,m=s*d,x=o*u,p=o*d,g=a*d,y=l*c,_=l*u,b=l*d,w=i.x,S=i.y,v=i.z;return r[0]=(1-(x+g))*w,r[1]=(f+b)*w,r[2]=(m-_)*w,r[3]=0,r[4]=(f-b)*S,r[5]=(1-(h+g))*S,r[6]=(p+y)*S,r[7]=0,r[8]=(m+_)*v,r[9]=(p-y)*v,r[10]=(1-(h+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Ys.set(r[0],r[1],r[2]).length(),a=Ys.set(r[4],r[5],r[6]).length(),l=Ys.set(r[8],r[9],r[10]).length();s<0&&(o=-o),zi.copy(this);let c=1/o,u=1/a,d=1/l;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=u,zi.elements[5]*=u,zi.elements[6]*=u,zi.elements[8]*=d,zi.elements[9]*=d,zi.elements[10]*=d,t.setFromRotationMatrix(zi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=Ci,l=!1){let c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),m,x;if(l)m=s/(o-s),x=o*s/(o-s);else if(a===Ci)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===na)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ci,l=!1){let c=this.elements,u=2/(t-e),d=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),m,x;if(l)m=1/(o-s),x=o/(o-s);else if(a===Ci)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===na)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ys=new V,zi=new sn,Hx=new V(0,0,0),Gx=new V(1,1,1),Nr=new V,nl=new V,mi=new V,Nd=new sn,Fd=new vi,Vr=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vr.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Wx=0,kd=new V,Zs=new vi,xr=new sn,il=new V,qo=new V,Xx=new V,qx=new vi,Od=new V(1,0,0),Ud=new V(0,1,0),Bd=new V(0,0,1),zd={type:"added"},Yx={type:"removed"},Ks={type:"childadded",child:null},Yu={type:"childremoved",child:null},Ii=class n extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wx++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Vr,i=new vi,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new sn},normalMatrix:{value:new rt}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.multiply(Zs),this}rotateOnWorldAxis(e,t){return Zs.setFromAxisAngle(e,t),this.quaternion.premultiply(Zs),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(Ud,e)}rotateZ(e){return this.rotateOnAxis(Bd,e)}translateOnAxis(e,t){return kd.copy(e).applyQuaternion(this.quaternion),this.position.add(kd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(Ud,e)}translateZ(e){return this.translateOnAxis(Bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?il.copy(e):il.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(qo,il,this.up):xr.lookAt(il,qo,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),Zs.setFromRotationMatrix(xr),this.quaternion.premultiply(Zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yx),Yu.child=e,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,e,Xx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qo,qx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ii.DEFAULT_UP=new V(0,1,0);Ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ms=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zx={type:"move"},ho=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),g=this._getHandJoint(c,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zx)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ms;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fr={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Zu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Et.workingColorSpace){return this.r=e,this.g=t,this.b=i,Et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Et.workingColorSpace){if(e=Wh(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Zu(o,s,e+1/3),this.g=Zu(o,s,e),this.b=Zu(o,s,e-1/3)}return Et.colorSpaceToWorking(this,r),this}setStyle(e,t=Zn){function i(s){s!==void 0&&parseFloat(s)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zn){let i=kp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mr(e.r),this.g=Mr(e.g),this.b=Mr(e.b),this}copyLinearToSRGB(e){return this.r=so(e.r),this.g=so(e.g),this.b=so(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zn){return Et.workingToColorSpace(Bn.copy(this),e),Math.round(vt(Bn.r*255,0,255))*65536+Math.round(vt(Bn.g*255,0,255))*256+Math.round(vt(Bn.b*255,0,255))}getHexString(e=Zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Et.workingColorSpace){Et.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,r=Bn.g,s=Bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Et.workingColorSpace){return Et.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Zn){Et.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,r=Bn.b;return e!==Zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Fr),this.setHSL(Fr.h+e,Fr.s+t,Fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Fr),e.getHSL(rl);let i=jo(Fr.h,rl.h,t),r=jo(Fr.s,rl.s,t),s=jo(Fr.l,rl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Tt;Tt.NAMES=kp;var Sn=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vr,this.environmentIntensity=1,this.environmentRotation=new Vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new V,vr=new V,Ku=new V,yr=new V,$s=new V,Js=new V,Vd=new V,$u=new V,Ju=new V,ju=new V,Qu=new Dt,eh=new Dt,th=new Dt,Br=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Vi.subVectors(e,t),r.cross(Vi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Vi.subVectors(r,t),vr.subVectors(i,t),Ku.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(vr),l=Vi.dot(Ku),c=vr.dot(vr),u=vr.dot(Ku),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let h=1/d,f=(c*l-a*u)*h,m=(o*u-a*l)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,yr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yr.x),l.addScaledVector(o,yr.y),l.addScaledVector(a,yr.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Qu.setScalar(0),eh.setScalar(0),th.setScalar(0),Qu.fromBufferAttribute(e,t),eh.fromBufferAttribute(e,i),th.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Qu,s.x),o.addScaledVector(eh,s.y),o.addScaledVector(th,s.z),o}static isFrontFacing(e,t,i,r){return Vi.subVectors(i,t),vr.subVectors(e,t),Vi.cross(vr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Vi.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;$s.subVectors(r,i),Js.subVectors(s,i),$u.subVectors(e,i);let l=$s.dot($u),c=Js.dot($u);if(l<=0&&c<=0)return t.copy(i);Ju.subVectors(e,r);let u=$s.dot(Ju),d=Js.dot(Ju);if(u>=0&&d<=u)return t.copy(r);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector($s,o);ju.subVectors(e,s);let f=$s.dot(ju),m=Js.dot(ju);if(m>=0&&f<=m)return t.copy(s);let x=f*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(i).addScaledVector(Js,a);let p=u*m-f*d;if(p<=0&&d-u>=0&&f-m>=0)return Vd.subVectors(s,r),a=(d-u)/(d-u+(f-m)),t.copy(r).addScaledVector(Vd,a);let g=1/(p+x+h);return o=x*g,a=h*g,t.copy(i).addScaledVector($s,o).addScaledVector(Js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hi):Hi.fromBufferAttribute(s,o),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yo),ol.subVectors(this.max,Yo),js.subVectors(e.a,Yo),Qs.subVectors(e.b,Yo),eo.subVectors(e.c,Yo),kr.subVectors(Qs,js),Or.subVectors(eo,Qs),hs.subVectors(js,eo);let t=[0,-kr.z,kr.y,0,-Or.z,Or.y,0,-hs.z,hs.y,kr.z,0,-kr.x,Or.z,0,-Or.x,hs.z,0,-hs.x,-kr.y,kr.x,0,-Or.y,Or.x,0,-hs.y,hs.x,0];return!nh(t,js,Qs,eo,ol)||(t=[1,0,0,0,1,0,0,0,1],!nh(t,js,Qs,eo,ol))?!1:(al.crossVectors(kr,Or),t=[al.x,al.y,al.z],nh(t,js,Qs,eo,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(br[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),br[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),br[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),br[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),br[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),br[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),br[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),br[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(br),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},br=[new V,new V,new V,new V,new V,new V,new V,new V],Hi=new V,sl=new Hr,js=new V,Qs=new V,eo=new V,kr=new V,Or=new V,hs=new V,Yo=new V,ol=new V,al=new V,fs=new V;function nh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){fs.fromArray(n,s);let a=r.x*Math.abs(fs.x)+r.y*Math.abs(fs.y)+r.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),u=i.dot(fs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var vn=new V,ll=new Ze,Kx=0,zn=class extends Gi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Cp,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=e!==void 0?qh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ll.fromBufferAttribute(this,t),ll.applyMatrix3(e),this.setXY(t,ll.x,ll.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Np(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fp(e,this.array)}};var oa=class extends zn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var aa=class extends zn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pi=class extends zn{constructor(e,t,i){super(new Float32Array(e),t,i)}},$x=new Hr,Zo=new V,ih=new V,Wi=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$x.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zo.subVectors(e,this.center);let t=Zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ih.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zo.copy(e.center).add(ih)),this.expandByPoint(Zo.copy(e.center).sub(ih))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jx=0,Ai=new sn,rh=new Ii,to=new V,gi=new Hr,Ko=new Hr,Pn=new V,Vn=class n extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Mx(e)?aa:oa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new rt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ai.makeRotationFromQuaternion(e),this.applyMatrix4(Ai),this}rotateX(e){return Ai.makeRotationX(e),this.applyMatrix4(Ai),this}rotateY(e){return Ai.makeRotationY(e),this.applyMatrix4(Ai),this}rotateZ(e){return Ai.makeRotationZ(e),this.applyMatrix4(Ai),this}translate(e,t,i){return Ai.makeTranslation(e,t,i),this.applyMatrix4(Ai),this}scale(e,t,i){return Ai.makeScale(e,t,i),this.applyMatrix4(Ai),this}lookAt(e){return rh.lookAt(e),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pi(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(gi.min,Ko.min),gi.expandByPoint(Pn),Pn.addVectors(gi.max,Ko.max),gi.expandByPoint(Pn)):(gi.expandByPoint(Ko.min),gi.expandByPoint(Ko.max))}gi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Pn.fromBufferAttribute(a,c),l&&(to.fromBufferAttribute(e,c),Pn.add(to)),r=Math.max(r,i.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new zn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new V,l[P]=new V;let u=new V,d=new V,h=new V,f=new Ze,m=new Ze,x=new Ze,p=new V,g=new V;function y(P,R,C){c[P]=c[R]=c[C]=1,u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,C),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,R),x.fromBufferAttribute(s,C),d.sub(u),h.sub(u),m.sub(f),x.sub(f);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(L),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(L),a[P].add(p),a[R].add(p),a[C].add(p),l[P].add(g),l[R].add(g),l[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let P=0,R=_.length;P<R;++P){let C=_[P],L=C.start,B=C.count;for(let N=L,U=L+B;N<U;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new V,w=new V,S=new V,v=new V;function M(P){S.fromBufferAttribute(r,P),v.copy(S);let R=a[P];b.copy(R),b.sub(S.multiplyScalar(S.dot(R))).normalize(),w.crossVectors(v,R);let L=w.dot(l[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,L)}for(let P=0,R=i.count;P<R;++P)c[P]&&M(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new zn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,d=new V;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,h=new c.constructor(l.length*u),f=0,m=0;for(let x=0,p=l.length;x<p;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let g=0;g<u;g++)h[m++]=c[f++]}return new zn(h,u,d)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new V,jx=new V,Qx=new rt,xi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=sh.subVectors(i,t).cross(jx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(sh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Qx.getNormalMatrix(e),r=this.coplanarPoint(sh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ev=0,gs=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=vo,this.side=Kr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=Xi,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Sl,this.stencilZFail=Sl,this.stencilZPass=Sl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new xi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var _r=new V,oh=new V,cl=new V,ul=new V,fo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){oh.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),ul.copy(this.origin).sub(oh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(cl),a=ul.dot(this.direction),l=-ul.dot(cl),c=ul.lengthSq(),u=Math.abs(1-o*o),d,h,f,m;if(u>0)if(d=o*l-a,h=o*a-l,m=s*u,d>=0)if(h>=-m)if(h<=m){let x=1/u;d*=x,h*=x,f=d*(d+o*h+2*a)+h*(o*d+h+2*l)+c}else h=s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-o*s+a)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(o*s+a)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=o>0?-s:s,d=Math.max(0,-(o*h+a)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(oh).addScaledVector(cl,h),f}intersectSphere(e,t){if(e.radius<0)return null;_r.subVectors(e.center,this.origin);let i=_r.dot(this.direction),r=_r.dot(_r)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(a=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,x=t.y-o.y,p=t.z-o.z,g=i.x-o.x,y=i.y-o.y,_=i.z-o.z,b=Math.abs(l),w=Math.abs(c),S=Math.abs(u),v,M,P,R,C,L,B,N,U,X,O,H;if(b>=w&&b>=S?(P=l,L=d,U=m,H=g,l>=0?(v=c,M=u,R=h,C=f,B=x,N=p,X=y,O=_):(v=u,M=c,R=f,C=h,B=p,N=x,X=_,O=y)):w>=S?(P=c,L=h,U=x,H=y,c>=0?(v=u,M=l,R=f,C=d,B=p,N=m,X=_,O=g):(v=l,M=u,R=d,C=f,B=m,N=p,X=g,O=_)):(P=u,L=f,U=p,H=_,u>=0?(v=l,M=c,R=d,C=h,B=m,N=x,X=g,O=y):(v=c,M=l,R=h,C=d,B=x,N=m,X=y,O=g)),P===0)return null;let z=v/P,K=M/P,ie=1/P,xe=R-z*L,Ne=C-K*L,j=B-z*U,ve=N-K*U,fe=X-z*H,Ue=O-K*H,be=fe*ve-Ue*j,Je=xe*Ue-Ne*fe,at=j*Ne-ve*xe;if(r){if(be<0||Je<0||at<0)return null}else if((be<0||Je<0||at<0)&&(be>0||Je>0||at>0))return null;let _e=be+Je+at;if(_e===0)return null;let wt=ie*(be*L+Je*U+at*H);return(_e>0?wt<0:wt>0)?null:this.at(wt/_e,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fl=class extends gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hd=new sn,ds=new fo,hl=new Wi,Gd=new V,fl=new V,dl=new V,pl=new V,ah=new V,ml=new V,Wd=new V,gl=new V,pn=class extends Ii{constructor(e=new Vn,t=new Fl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ml.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],d=s[l];u!==0&&(ah.fromBufferAttribute(d,e),o?ml.addScaledVector(ah,u):ml.addScaledVector(ah.sub(t),u))}t.add(ml)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hl.copy(i.boundingSphere),hl.applyMatrix4(s),ds.copy(e.ray).recast(e.near),!(hl.containsPoint(ds.origin)===!1&&(ds.intersectSphere(hl,Gd)===null||ds.origin.distanceToSquared(Gd)>(e.far-e.near)**2))&&(Hd.copy(s).invert(),ds.copy(e.ray).applyMatrix4(Hd),!(i.boundingBox!==null&&ds.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,w=_;b<w;b+=3){let S=a.getX(b),v=a.getX(b+1),M=a.getX(b+2);r=xl(this,g,e,i,c,u,d,S,v,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=a.getX(p),_=a.getX(p+1),b=a.getX(p+2);r=xl(this,o,e,i,c,u,d,y,_,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=h.length;m<x;m++){let p=h[m],g=o[p.materialIndex],y=Math.max(p.start,f.start),_=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,w=_;b<w;b+=3){let S=b,v=b+1,M=b+2;r=xl(this,g,e,i,c,u,d,S,v,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let p=m,g=x;p<g;p+=3){let y=p,_=p+1,b=p+2;r=xl(this,o,e,i,c,u,d,y,_,b),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function tv(n,e,t,i,r,s,o,a){let l;if(e.side===Fn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Kr,a),l===null)return null;gl.copy(a),gl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(gl);return c<t.near||c>t.far?null:{distance:c,point:gl.clone(),object:n}}function xl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,fl),n.getVertexPosition(l,dl),n.getVertexPosition(c,pl);let u=tv(n,e,t,i,fl,dl,pl,Wd);if(u){let d=new V;Br.getBarycoord(Wd,fl,dl,pl,d),r&&(u.uv=Br.getInterpolatedAttribute(r,a,l,c,d,new Ze)),s&&(u.uv1=Br.getInterpolatedAttribute(s,a,l,c,d,new Ze)),o&&(u.normal=Br.getInterpolatedAttribute(o,a,l,c,d,new V),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new V,materialIndex:0};Br.getNormal(fl,dl,pl,h.normal),u.face=h,u.barycoord=d}return u}var Gr=class extends $n{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Ut,u=Ut,d,h){super(null,o,a,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=new Wi,nv=new Ze(.5,.5),vl=new V,xs=class{constructor(e=new xi,t=new xi,i=new xi,r=new xi,s=new xi,o=new xi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ci,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],d=s[5],h=s[6],f=s[7],m=s[8],x=s[9],p=s[10],g=s[11],y=s[12],_=s[13],b=s[14],w=s[15];if(r[0].setComponents(c-o,f-u,g-m,w-y).normalize(),r[1].setComponents(c+o,f+u,g+m,w+y).normalize(),r[2].setComponents(c+a,f+d,g+x,w+_).normalize(),r[3].setComponents(c-a,f-d,g-x,w-_).normalize(),i)r[4].setComponents(l,h,p,b).normalize(),r[5].setComponents(c-l,f-h,g-p,w-b).normalize();else if(r[4].setComponents(c-l,f-h,g-p,w-b).normalize(),t===Ci)r[5].setComponents(c+l,f+h,g+p,w+b).normalize();else if(t===na)r[5].setComponents(l,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=nv.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(vl.x=r.normal.x>0?e.max.x:e.min.x,vl.y=r.normal.y>0?e.max.y:e.min.y,vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xd=new sn,kl=class n{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Xd.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new xs),i[r].setFromProjectionMatrix(Xd,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new xs),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var la=class extends $n{constructor(e=[],t=bs,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ca=class extends $n{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends $n{constructor(e,t,i=Hn,r,s,o,a=Ut,l=Ut,c,u=Sr,d=1){if(u!==Sr&&u!==Er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends yi{constructor(e,t=Hn,i=bs,r,s,o=Ut,a=Ut,l,c=Sr){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ha=class extends $n{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},po=class n extends Vn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],d=[],h=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Pi(c,3)),this.setAttribute("normal",new Pi(u,3)),this.setAttribute("uv",new Pi(d,2));function m(x,p,g,y,_,b,w,S,v,M,P){let R=b/v,C=w/M,L=b/2,B=w/2,N=S/2,U=v+1,X=M+1,O=0,H=0,z=new V;for(let K=0;K<X;K++){let ie=K*C-B;for(let xe=0;xe<U;xe++){let Ne=xe*R-L;z[x]=Ne*y,z[p]=ie*_,z[g]=N,c.push(z.x,z.y,z.z),z[x]=0,z[p]=0,z[g]=S>0?1:-1,u.push(z.x,z.y,z.z),d.push(xe/v),d.push(1-K/M),O+=1}}for(let K=0;K<M;K++)for(let ie=0;ie<v;ie++){let xe=h+ie+U*K,Ne=h+ie+U*(K+1),j=h+(ie+1)+U*(K+1),ve=h+(ie+1)+U*K;l.push(xe,Ne,ve),l.push(Ne,j,ve),H+=6}a.addGroup(f,H,P),f+=H,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ol=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ze:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],s=[],o=[],a=new V,l=new sn;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),d=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),h<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(vt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(vt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Yh(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,d){let h=(o-s)/c-(a-s)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+d)+(l-a)/d;h*=u,f*=u,r(o,a,h,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var qd=new V,Yd=new V,lh=new Yh,ch=new Yh,uh=new Yh,vs=class extends Ol{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Yd.subVectors(r[0],r[1]).add(r[0]),c=Yd);let d=r[a%s],h=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(qd.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=qd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(u),f);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),lh.initNonuniformCatmullRom(c.x,d.x,h.x,u.x,m,x,p),ch.initNonuniformCatmullRom(c.y,d.y,h.y,u.y,m,x,p),uh.initNonuniformCatmullRom(c.z,d.z,h.z,u.z,m,x,p)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,d.x,h.x,u.x,this.tension),ch.initCatmullRom(c.y,d.y,h.y,u.y,this.tension),uh.initCatmullRom(c.z,d.z,h.z,u.z,this.tension));return i.set(lh.calc(l),ch.calc(l),uh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var fa=class n extends Vn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,d=e/a,h=t/l,f=[],m=[],x=[],p=[];for(let g=0;g<u;g++){let y=g*h-o;for(let _=0;_<c;_++){let b=_*d-s;m.push(b,-y,0),x.push(0,0,1),p.push(_/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,b=y+c*(g+1),w=y+1+c*(g+1),S=y+1+c*g;f.push(_,b,S),f.push(b,w,S)}this.setIndex(f),this.setAttribute("position",new Pi(m,3)),this.setAttribute("normal",new Pi(x,3)),this.setAttribute("uv",new Pi(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ms(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(Zd(r))r.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Zd(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Gn(n){let e={};for(let t=0;t<n.length;t++){let i=Ms(n[t]);for(let r in i)e[r]=i[r]}return e}function Zd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function iv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Zh(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Et.workingColorSpace}var Op={clone:Ms,merge:Gn},rv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,er=class extends gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rv,this.fragmentShader=sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=iv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new rt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new sn().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},on=class extends er{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ul=class extends gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bl=class extends gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function no(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function yl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Wr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Wr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:s=e,a=2*t-i;break;case ph:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=e,l=2*i-t;break;case ph:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),x=m*m,p=x*m,g=-h*p+2*h*x-h*m,y=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*m+1,_=(-1-f)*p+(1.5+f)*x+.5*m,b=f*p-f*x;for(let w=0;w!==a;++w)s[w]=g*o[u+w]+y*o[c+w]+_*o[l+w]+b*o[d+w];return s}},Vl=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),d=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*d+o[l+h]*u;return s}},Hl=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Gl=class extends Wr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let m=(i-t)/(r-t),x=1-m;for(let p=0;p!==a;++p)s[p]=o[c+p]*x+o[l+p]*m;return s}let h=a*2,f=e-1;for(let m=0;m!==a;++m){let x=o[c+m],p=o[l+m],g=f*h+m*2,y=d[g],_=d[g+1],b=e*h+m*2,w=u[b],S=u[b+1],v=av(i,t,y,w,r);s[m]=Up(v,x,_,S,p)}return s}};function Up(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function ov(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function av(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Up(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=ov(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),yl(e.settings)&&(i.settings={inTangents:no(e.settings.inTangents,Array),outTangents:no(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Hl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Gl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Qo:t=this.InterpolantFactoryMethodDiscrete;break;case Ll:t=this.InterpolantFactoryMethodLinear;break;case Ml:t=this.InterpolantFactoryMethodSmooth;break;case hh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return je("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qo;case this.InterpolantFactoryMethodLinear:return Ll;case this.InterpolantFactoryMethodSmooth:return Ml;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;yl(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;yl(this.settings)&&($d(this.settings.inTangents,e),$d(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){tt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Sx(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ml,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let d=a*i,h=d-i,f=d+i;for(let m=0;m!==i;++m){let x=t[d+m];if(x!==t[h+m]||x!==t[f+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[d+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,yl(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Kd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function $d(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Ll;var Xr=class extends bi{constructor(e,t,i){super(e,t,i)}};Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Qo;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};Wl.prototype.ValueTypeName="color";var Xl=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};Xl.prototype.ValueTypeName="number";var ql=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)vi.slerpFlat(s,0,o,c-a,o,c,l);return s}},da=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ql(this.times,this.values,this.getValueSize(),e)}};da.prototype.ValueTypeName="quaternion";da.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends bi{constructor(e,t,i){super(e,t,i)}};qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Qo;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Yl=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};Yl.prototype.ValueTypeName="vector";var Zl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bp=new Zl,Kl=class{constructor(e){this.manager=e!==void 0?e:Bp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var bl=new V,_l=new vi,Qi=new V,pa=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bl,_l,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,_l,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(bl,_l,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,_l,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ur=new V,Jd=new Ze,jd=new Ze,Kn=class extends pa{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return co*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ur.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z),Ur.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ur.x,Ur.y).multiplyScalar(-e/Ur.z)}getViewSize(e,t){return this.getViewBounds(e,Jd,jd),t.subVectors(jd,Jd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var tr=class extends pa{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var io=-90,ro=1,mo=class extends Ii{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kn(io,ro,e,t);r.layers=this.layers,this.add(r);let s=new Kn(io,ro,e,t);s.layers=this.layers,this.add(s);let o=new Kn(io,ro,e,t);o.layers=this.layers,this.add(o);let a=new Kn(io,ro,e,t);a.layers=this.layers,this.add(a);let l=new Kn(io,ro,e,t);l.layers=this.layers,this.add(l);let c=new Kn(io,ro,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},$l=class extends Kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",lv=new RegExp("["+Kh+"]","g"),$h="[^"+Kh+"]",cv="[^"+Kh.replace("\\.","")+"]",uv=/((?:WC+[\/:])*)/.source.replace("WC",$h),hv=/(WCOD+)?/.source.replace("WCOD",cv),fv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$h),dv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$h),pv=new RegExp("^"+uv+hv+fv+dv+"$"),mv=["material","materials","bones","map"],mh=class{constructor(e,t,i){let r=i||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},jt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lv,"")}static parseTrackName(e){let t=pv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);mv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=mh;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mw=new Float32Array(1);var go=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=vt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(vt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var gh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var ma=class extends Gi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Jh(n,e,t,i){let r=gv(i);switch(t){case Fh:return n*e;case Oh:return n*e/r.components*r.byteLength;case ic:return n*e/r.components*r.byteLength;case Jr:return n*e*2/r.components*r.byteLength;case rc:return n*e*2/r.components*r.byteLength;case kh:return n*e*3/r.components*r.byteLength;case yn:return n*e*4/r.components*r.byteLength;case bo:return n*e*4/r.components*r.byteLength;case va:case ya:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ba:case _a:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oc:case lc:return Math.max(n,16)*Math.max(e,8)/4;case sc:case ac:return Math.max(n,8)*Math.max(e,8)/2;case cc:case uc:case fc:case dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hc:case Ma:case pc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case xc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case vc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case yc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _c:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Sc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case wc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ac:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Rc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Cc:case Pc:case Ic:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Lc:case Dc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Sa:case Nc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gv(n){switch(n){case wn:case Ih:return{byteLength:1,components:1};case $r:case Lh:case Yi:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case Hn:case ec:case Jn:return{byteLength:4,components:1};case Dh:case Nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function a0(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function vv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let u=l.array,d=l.updateRanges;if(n.bindBuffer(c,a),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){let m=d[h],x=d[f];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++h,d[h]=x)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){let x=d[f];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var yv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bv=`#ifdef USE_ALPHAHASH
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
#endif`,_v=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ev=`#ifdef USE_AOMAP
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
#endif`,Tv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Av=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Rv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lv=`#ifdef USE_IRIDESCENCE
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
#endif`,Dv=`#ifdef USE_BUMPMAP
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
#endif`,Nv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Gv=`vec3 transformedNormal = objectNormal;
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
#endif`,Wv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$v=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Jv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,n1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,i1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,o1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c1=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,u1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,p1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,m1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,g1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,x1=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,v1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y1=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,b1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N1=`#ifdef USE_MORPHTARGETS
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
#endif`,F1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,O1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,U1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,V1=`#ifdef USE_NORMALMAP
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
#endif`,H1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Z1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,iy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,ry=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,oy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fy=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,xy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,vy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yy=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_y=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ty=`#define DISTANCE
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
}`,Ay=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,ky=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,Uy=`#define NORMAL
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
}`,By=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,zy=`#define PHONG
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
}`,Vy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Hy=`#define STANDARD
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
}`,Gy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Wy=`#define TOON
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
}`,Xy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,qy=`uniform float size;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,Zy=`#include <common>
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
}`,Ky=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,$y=`uniform float rotation;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:yv,alphahash_pars_fragment:bv,alphamap_fragment:_v,alphamap_pars_fragment:Mv,alphatest_fragment:Sv,alphatest_pars_fragment:wv,aomap_fragment:Ev,aomap_pars_fragment:Tv,batching_pars_vertex:Av,batching_vertex:Rv,begin_vertex:Cv,beginnormal_vertex:Pv,bsdfs:Iv,iridescence_fragment:Lv,bumpmap_pars_fragment:Dv,clipping_planes_fragment:Nv,clipping_planes_pars_fragment:Fv,clipping_planes_pars_vertex:kv,clipping_planes_vertex:Ov,color_fragment:Uv,color_pars_fragment:Bv,color_pars_vertex:zv,color_vertex:Vv,common:Hv,defaultnormal_vertex:Gv,displacementmap_pars_vertex:Wv,displacementmap_vertex:Xv,emissivemap_fragment:qv,emissivemap_pars_fragment:Yv,colorspace_fragment:Zv,colorspace_pars_fragment:Kv,envmap_fragment:$v,envmap_common_pars_fragment:Jv,envmap_pars_fragment:jv,envmap_pars_vertex:Qv,envmap_physical_pars_fragment:u1,envmap_vertex:e1,fog_vertex:t1,fog_pars_vertex:n1,fog_fragment:i1,fog_pars_fragment:r1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:o1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:l1,lights_pars_begin:c1,lights_toon_fragment:h1,lights_toon_pars_fragment:f1,lights_phong_fragment:d1,lights_phong_pars_fragment:p1,lights_physical_fragment:m1,lights_physical_pars_fragment:g1,lights_fragment_begin:x1,lights_fragment_maps:v1,lights_fragment_end:y1,lightprobes_pars_fragment:b1,logdepthbuf_fragment:_1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:w1,map_fragment:E1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:R1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:P1,morphinstance_vertex:I1,morphcolor_vertex:L1,morphnormal_vertex:D1,morphtarget_pars_vertex:N1,morphtarget_vertex:F1,normal_fragment_begin:k1,normal_fragment_maps:O1,normal_pars_fragment:U1,normal_pars_vertex:B1,normal_vertex:z1,normalmap_pars_fragment:V1,clearcoat_normal_fragment_begin:H1,clearcoat_normal_fragment_maps:G1,clearcoat_pars_fragment:W1,iridescence_pars_fragment:X1,opaque_fragment:q1,packing:Y1,premultiplied_alpha_fragment:Z1,project_vertex:K1,dithering_fragment:$1,dithering_pars_fragment:J1,roughnessmap_fragment:j1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:ey,shadowmap_pars_vertex:ty,shadowmap_vertex:ny,shadowmask_pars_fragment:iy,skinbase_vertex:ry,skinning_pars_vertex:sy,skinning_vertex:oy,skinnormal_vertex:ay,specularmap_fragment:ly,specularmap_pars_fragment:cy,tonemapping_fragment:uy,tonemapping_pars_fragment:hy,transmission_fragment:fy,transmission_pars_fragment:dy,uv_pars_fragment:py,uv_pars_vertex:my,uv_vertex:gy,worldpos_vertex:xy,background_vert:vy,background_frag:yy,backgroundCube_vert:by,backgroundCube_frag:_y,cube_vert:My,cube_frag:Sy,depth_vert:wy,depth_frag:Ey,distance_vert:Ty,distance_frag:Ay,equirect_vert:Ry,equirect_frag:Cy,linedashed_vert:Py,linedashed_frag:Iy,meshbasic_vert:Ly,meshbasic_frag:Dy,meshlambert_vert:Ny,meshlambert_frag:Fy,meshmatcap_vert:ky,meshmatcap_frag:Oy,meshnormal_vert:Uy,meshnormal_frag:By,meshphong_vert:zy,meshphong_frag:Vy,meshphysical_vert:Hy,meshphysical_frag:Gy,meshtoon_vert:Wy,meshtoon_frag:Xy,points_vert:qy,points_frag:Yy,shadow_vert:Zy,shadow_frag:Ky,sprite_vert:$y,sprite_frag:Jy},Ae={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},sr={basic:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Gn([Ae.common,Ae.specularmap,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Gn([Ae.common,Ae.envmap,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.roughnessmap,Ae.metalnessmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Gn([Ae.common,Ae.aomap,Ae.lightmap,Ae.emissivemap,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.gradientmap,Ae.fog,Ae.lights,{emissive:{value:new Tt(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,Ae.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Gn([Ae.points,Ae.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Gn([Ae.common,Ae.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Gn([Ae.common,Ae.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Gn([Ae.common,Ae.bumpmap,Ae.normalmap,Ae.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Gn([Ae.sprite,Ae.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:Gn([Ae.common,Ae.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:Gn([Ae.lights,Ae.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};sr.physical={uniforms:Gn([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Fc={r:0,b:0,g:0},jy=new sn,l0=new rt;l0.set(-1,0,0,0,1,0,0,0,1);function Qy(n,e,t,i,r,s){let o=new Tt(0),a=r===!0?0:1,l,c,u=null,d=0,h=null;function f(y){let _=y.isScene===!0?y.background:null;if(_&&_.isTexture){let b=y.backgroundBlurriness>0;_=e.get(_,b)}return _}function m(y){let _=!1,b=f(y);b===null?p(o,a):b&&b.isColor&&(p(b,1),_=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(y,_){let b=f(_);b&&b.isCubeTexture?(c===void 0&&(c=new pn(new po(1,1,1),new er({name:"BackgroundCubeMaterial",uniforms:Ms(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,S,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(_.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(l0),c.material.toneMapped=Et.getTransfer(b.colorSpace)!==Vt,(u!==b||d!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new pn(new fa(2,2),new er({name:"BackgroundMaterial",uniforms:Ms(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Et.getTransfer(b.colorSpace)!==Vt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Fc,Zh(n)),t.buffers.color.setClear(Fc.r,Fc.g,Fc.b,_,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),a=_,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,p(o,a)},render:m,addToRenderList:x,dispose:g}}function eb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(C,L,B,N,U){let X=!1,O=d(C,N,B,L);s!==O&&(s=O,c(s.object)),X=f(C,N,B,U),X&&m(C,N,B,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,b(C,L,B,N),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(C){return n.bindVertexArray(C)}function u(C){return n.deleteVertexArray(C)}function d(C,L,B,N){let U=N.wireframe===!0,X=i[L.id];X===void 0&&(X={},i[L.id]=X);let O=C.isInstancedMesh===!0?C.id:0,H=X[O];H===void 0&&(H={},X[O]=H);let z=H[B.id];z===void 0&&(z={},H[B.id]=z);let K=z[U];return K===void 0&&(K=h(l()),z[U]=K),K}function h(C){let L=[],B=[],N=[];for(let U=0;U<t;U++)L[U]=0,B[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:N,object:C,attributes:{},index:null}}function f(C,L,B,N){let U=s.attributes,X=L.attributes,O=0,H=B.getAttributes();for(let z in H)if(H[z].location>=0){let ie=U[z],xe=X[z];if(xe===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(xe=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(xe=C.instanceColor)),ie===void 0||ie.attribute!==xe||xe&&ie.data!==xe.data)return!0;O++}return s.attributesNum!==O||s.index!==N}function m(C,L,B,N){let U={},X=L.attributes,O=0,H=B.getAttributes();for(let z in H)if(H[z].location>=0){let ie=X[z];ie===void 0&&(z==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),z==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));let xe={};xe.attribute=ie,ie&&ie.data&&(xe.data=ie.data),U[z]=xe,O++}s.attributes=U,s.attributesNum=O,s.index=N}function x(){let C=s.newAttributes;for(let L=0,B=C.length;L<B;L++)C[L]=0}function p(C){g(C,0)}function g(C,L){let B=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;B[C]=1,N[C]===0&&(n.enableVertexAttribArray(C),N[C]=1),U[C]!==L&&(n.vertexAttribDivisor(C,L),U[C]=L)}function y(){let C=s.newAttributes,L=s.enabledAttributes;for(let B=0,N=L.length;B<N;B++)L[B]!==C[B]&&(n.disableVertexAttribArray(B),L[B]=0)}function _(C,L,B,N,U,X,O){O===!0?n.vertexAttribIPointer(C,L,B,U,X):n.vertexAttribPointer(C,L,B,N,U,X)}function b(C,L,B,N){x();let U=N.attributes,X=B.getAttributes(),O=L.defaultAttributeValues;for(let H in X){let z=X[H];if(z.location>=0){let K=U[H];if(K===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let ie=K.normalized,xe=K.itemSize,Ne=e.get(K);if(Ne===void 0)continue;let j=Ne.buffer,ve=Ne.type,fe=Ne.bytesPerElement,Ue=ve===n.INT||ve===n.UNSIGNED_INT||K.gpuType===ec;if(K.isInterleavedBufferAttribute){let be=K.data,Je=be.isInterleavedBuffer===!0?be.stride:be.itemSize,at=K.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let _e=0;_e<z.locationSize;_e++)g(z.location+_e,be.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let _e=0;_e<z.locationSize;_e++)p(z.location+_e);n.bindBuffer(n.ARRAY_BUFFER,j);for(let _e=0;_e<z.locationSize;_e++)_(z.location+_e,xe/z.locationSize,ve,ie,Je*fe,(at+xe/z.locationSize*_e)*fe,Ue)}else{if(K.isInstancedBufferAttribute){for(let be=0;be<z.locationSize;be++)g(z.location+be,K.meshPerAttribute);C.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let be=0;be<z.locationSize;be++)p(z.location+be);n.bindBuffer(n.ARRAY_BUFFER,j);for(let be=0;be<z.locationSize;be++)_(z.location+be,xe/z.locationSize,ve,ie,xe*fe,xe/z.locationSize*be*fe,Ue)}}else if(O!==void 0){let ie=O[H];if(ie!==void 0)switch(ie.length){case 2:n.vertexAttrib2fv(z.location,ie);break;case 3:n.vertexAttrib3fv(z.location,ie);break;case 4:n.vertexAttrib4fv(z.location,ie);break;default:n.vertexAttrib1fv(z.location,ie)}}}}y()}function w(){P();for(let C in i){let L=i[C];for(let B in L){let N=L[B];for(let U in N){let X=N[U];for(let O in X)u(X[O].object),delete X[O];delete N[U]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let B in L){let N=L[B];for(let U in N){let X=N[U];for(let O in X)u(X[O].object),delete X[O];delete N[U]}}delete i[C.id]}function v(C){for(let L in i){let B=i[L];for(let N in B){let U=B[N];if(U[C.id]===void 0)continue;let X=U[C.id];for(let O in X)u(X[O].object),delete X[O];delete U[C.id]}}}function M(C){for(let L in i){let B=i[L],N=C.isInstancedMesh===!0?C.id:0,U=B[N];if(U!==void 0){for(let X in U){let O=U[X];for(let H in O)u(O[H].object),delete O[H];delete U[X]}delete B[N],Object.keys(B).length===0&&delete i[L]}}}function P(){R(),o=!0,s!==r&&(s=r,c(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function tb(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function nb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==yn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==wn&&v!==Jn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(je("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:b,maxSamples:w,samples:S}}function ib(n){let e=this,t=null,i=0,r=!1,s=!1,o=new xi,a=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let m=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,g=n.get(d);if(!r||m===null||m.length===0||s&&!p)s?u(null):c();else{let y=s?0:i,_=y*4,b=g.clippingState||null;l.value=b,b=u(m,h,_,f);for(let w=0;w!==_;++w)b[w]=t[w];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,m){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,m!==!0||p===null){let g=f+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<g)&&(p=new Float32Array(g));for(let _=0,b=f;_!==x;++_,b+=4)o.copy(d[_]).applyMatrix4(y,a),o.normal.toArray(p,b),p[b+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Ta=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new la(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new po(5,5,5),s=new er({name:"CubemapFromEquirect",uniforms:Ms(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:wr});s.uniforms.tEquirect.value=t;let o=new pn(r,s),a=t.minFilter;return t.minFilter===qi&&(t.minFilter=Zt),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},zp=256,rb=3,sb=20,c0=256,u0=16,ob=3,ab=new V,lb=new Tt,Oc=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new pn(new po(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=ab}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(lb));let p=new mo(i,r,u);return p.position.copy(a),p.update(l,e),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=m,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(zp,Xh(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===yo?this._setSize(e.image.length===0?zp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Vp(e,!1,!1),i=Math.log2(e)-rb;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Vp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===bs||e.mapping===yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cb(),this._integrationMaterial=ub());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/u0);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-ob)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(c0*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hb());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}};function Vp(n,e,t){return new Ta(n,{minFilter:qi,generateMipmaps:e,type:Yi,colorSpace:ea,depthBuffer:t})}function Aa(n,e,t){return new er({name:n,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:Fn,blending:wr,depthTest:!1,depthWrite:!1})}function cb(){return Aa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ub(){return Aa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function hb(){return Aa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sb}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hp(){return Aa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Gp(){return Aa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fb(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Jl||f===jl)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let x=new Ta(m.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",c),a(x.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===Jl||f===jl,x=f===bs||f===yo;if(m||x){let p=t.get(h),g=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Oc(n)),p=m?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let y=h.image;return m&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Oc(n)),p=m?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function a(h,f){return f===Jl?h.mapping=bs:f===jl&&(h.mapping=yo),h}function l(h){let f=0,m=6;for(let x=0;x<m;x++)h[x]!==void 0&&f++;return f===m}function c(h){let f=h.target;f.removeEventListener("dispose",c);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function db(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&$o("WebGLRenderer: "+i+" extension not supported."),r}}}function pb(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let x=s.get(m);x&&(e.remove(x),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(m){let x=m.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function d(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let y=x!==null?x.array.length:p.array.length/3-1,_=p.count>=65535?aa:oa,b=new _(Math.ceil(y/3)*6,1),w=b.array;if(x!==null){let v=x.array;g=x.version;for(let M=0,P=0;M<y;M+=3){let R=v[M+0],C=v[M+1],L=v[M+2];w[P++]=R,w[P++]=C,w[P++]=C,w[P++]=L,w[P++]=L,w[P++]=R}}else{g=p.version;for(let v=0,M=0;v<y;v+=3){let P=v+0,R=v+1,C=v+2;w[M++]=P,w[M++]=R,w[M++]=R,w[M++]=C,w[M++]=C,w[M++]=P}}b.version=g;let S=s.get(m);S&&e.remove(S),s.set(m,b)}function h(m){let x=s.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&d(m)}else d(m);return s.get(m)}function f(){for(let m in r){let x=r[m].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function mb(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function c(d,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,d*o,f),t.update(h,i,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,f);let x=0;for(let p=0;p<f;p++)x+=h[p];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function gb(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:tt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function xb(n,e,t){let i=new WeakMap,r=new Dt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==d){let P=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;f===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let b=a.attributes.position.count*_,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*w*4*d),v=new ra(S,b,w,d);v.type=Jn,v.needsUpdate=!0;let M=_*4;for(let R=0;R<d;R++){let C=p[R],L=g[R],B=y[R],N=b*w*4*R;for(let U=0;U<C.count;U++){let X=U*M;f===!0&&(r.fromBufferAttribute(C,U),S[N+X+0]=r.x,S[N+X+1]=r.y,S[N+X+2]=r.z,S[N+X+3]=0),m===!0&&(r.fromBufferAttribute(L,U),S[N+X+4]=r.x,S[N+X+5]=r.y,S[N+X+6]=r.z,S[N+X+7]=0),x===!0&&(r.fromBufferAttribute(B,U),S[N+X+8]=r.x,S[N+X+9]=r.y,S[N+X+10]=r.z,S[N+X+11]=B.itemSize===4?r.w:1)}}h={count:d,texture:v,size:new Ze(b,w)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function vb(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,d=c.geometry,h=e.get(c,d);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var yb={[Sh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Eh]:"CINEON_TONE_MAPPING",[Th]:"ACES_FILMIC_TONE_MAPPING",[Rh]:"AGX_TONE_MAPPING",[Ch]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function bb(n,e,t,i,r,s){let o=new cn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Vn;u.setAttribute("position",new Pi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Pi([0,2,0,0,2,0],2));let d=new on({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new pn(u,d),f=new tr(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,y=null,_=[],b=!1;this.setSize=function(w,S){o.setSize(w,S),a!==null&&a.setSize(w,S),l!==null&&l.setSize(w,S);for(let v=0;v<_.length;v++){let M=_[v];M.setSize&&M.setSize(w,S)}},this.setEffects=function(w){_=w,b=_.length>0&&_[0].isRenderPass===!0;let S=o.width,v=o.height;_.length>0&&a===null&&(a=new cn(S,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new cn(S,v,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&_.some(P=>P.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new yi(S,v),s===!0&&(c.format=Er,c.type=_s)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let P=0;P<_.length;P++){let R=_[P];R.setSize&&R.setSize(S,v),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,S){if(p||w.toneMapping===ir&&_.length===0)return!1;if(y=S,S!==null){let v=S.width,M=S.height;(o.width!==v||o.height!==M)&&this.setSize(v,M)}return b===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=ir,!0},this.hasRenderPass=function(){return b},this.end=function(w,S){w.toneMapping=g,p=!0;let v=o,M=a;for(let P=0;P<_.length;P++){let R=_[P];R.enabled!==!1&&(R.render(w,M,v,S),R.needsSwap!==!1&&(v=M,M=M===a?l:a))}if(m!==w.outputColorSpace||x!==w.toneMapping){m=w.outputColorSpace,x=w.toneMapping,d.defines={},Et.getTransfer(m)===Vt&&(d.defines.SRGB_TRANSFER="");let P=yb[x];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,w.setRenderTarget(y),w.render(h,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var h0=new $n,f0=new yi(1,1),d0=new ua(1),p0=new ra,m0=new zr,g0=new la,Wp=[],Xp=[],qp=new Float32Array(16),Yp=new Float32Array(9),Zp=new Float32Array(4);function So(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Wp[r];if(s===void 0&&(s=new Float32Array(r),Wp[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function En(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bc(n,e){let t=Xp[e];t===void 0&&(t=new Int32Array(e),Xp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _b(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Mb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function Sb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function Eb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;Zp.set(i),n.uniformMatrix2fv(this.addr,!1,Zp),Tn(t,i)}}function Tb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;Yp.set(i),n.uniformMatrix3fv(this.addr,!1,Yp),Tn(t,i)}}function Ab(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(En(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,i))return;qp.set(i),n.uniformMatrix4fv(this.addr,!1,qp),Tn(t,i)}}function Rb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Cb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function Pb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function Ib(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function Lb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Db(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function Nb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function Fb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function zc(n){return n.version===0&&(n.compareFunction=Vh,n.needsUpdate=!0),n}function kb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=zc(f0):s=h0,t.setTexture2D(e||s,r)}function Ob(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||m0,r)}function Ub(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=zc(d0):s=g0,t.setTextureCube(e||s,r)}function Bb(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||p0,r)}function zb(n){switch(n){case 5126:return _b;case 35664:return Mb;case 35665:return Sb;case 35666:return wb;case 35674:return Eb;case 35675:return Tb;case 35676:return Ab;case 5124:case 35670:return Rb;case 35667:case 35671:return Cb;case 35668:case 35672:return Pb;case 35669:case 35673:return Ib;case 5125:return Lb;case 36294:return Db;case 36295:return Nb;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return kb;case 35679:case 36299:case 36307:return Ob;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Bb}}function Vb(n,e){n.uniform1fv(this.addr,e)}function Hb(n,e){let t=So(e,this.size,2);n.uniform2fv(this.addr,t)}function Gb(n,e){let t=So(e,this.size,3);n.uniform3fv(this.addr,t)}function Wb(n,e){let t=So(e,this.size,4);n.uniform4fv(this.addr,t)}function Xb(n,e){let t=So(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function qb(n,e){let t=So(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Yb(n,e){let t=So(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Zb(n,e){n.uniform1iv(this.addr,e)}function Kb(n,e){n.uniform2iv(this.addr,e)}function $b(n,e){n.uniform3iv(this.addr,e)}function Jb(n,e){n.uniform4iv(this.addr,e)}function jb(n,e){n.uniform1uiv(this.addr,e)}function Qb(n,e){n.uniform2uiv(this.addr,e)}function e_(n,e){n.uniform3uiv(this.addr,e)}function t_(n,e){n.uniform4uiv(this.addr,e)}function n_(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);En(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=zc(f0):o=h0;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function i_(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);En(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||m0,s[o])}function r_(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);En(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=zc(d0):o=g0;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function s_(n,e,t){let i=this.cache,r=e.length,s=Bc(t,r);En(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||p0,s[o])}function o_(n){switch(n){case 5126:return Vb;case 35664:return Hb;case 35665:return Gb;case 35666:return Wb;case 35674:return Xb;case 35675:return qb;case 35676:return Yb;case 5124:case 35670:return Zb;case 35667:case 35671:return Kb;case 35668:case 35672:return $b;case 35669:case 35673:return Jb;case 5125:return jb;case 36294:return Qb;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return r_;case 36289:case 36303:case 36311:case 36292:return s_}}var ef=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=zb(t.type)}},tf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}},nf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Kp(n,e){n.seq.push(e),n.map[e.id]=e}function a_(n,e,t){let i=n.name,r=i.length;for(jh.lastIndex=0;;){let s=jh.exec(i),o=jh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Kp(t,c===void 0?new ef(a,n,e):new tf(a,n,e));break}else{let d=t.map[a];d===void 0&&(d=new nf(a),Kp(t,d)),t=d}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);a_(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function $p(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var l_=37297,c_=0;function u_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Jp=new rt;function h_(n){Et._getMatrix(Jp,Et.workingColorSpace,n);let e=`mat3( ${Jp.elements.map(t=>t.toFixed(4))} )`;switch(Et.getTransfer(n)){case ta:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function jp(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+u_(n.getShaderSource(e),a)}else return s}function f_(n,e){let t=h_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d_={[Sh]:"Linear",[wh]:"Reinhard",[Eh]:"Cineon",[Th]:"ACESFilmic",[Rh]:"AgX",[Ch]:"Neutral",[Ah]:"Custom"};function p_(n,e){let t=d_[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kc=new V;function m_(){Et.getLuminanceCoefficients(kc);let n=kc.x.toFixed(4),e=kc.y.toFixed(4),t=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function x_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function v_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ea(n){return n!==""}function Qp(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function e0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var y_=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(n){return n.replace(y_,b_)}function b_(n,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rf(t)}var __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(n){return n.replace(__,M_)}function M_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function n0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var S_={[ga]:"SHADOWMAP_TYPE_PCF",[xo]:"SHADOWMAP_TYPE_VSM"};function w_(n){return S_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[yo]:"ENVMAP_MODE_REFRACTION"};function T_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var A_={[Mh]:"ENVMAP_BLENDING_MULTIPLY",[vp]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function R_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":A_[n.combine]||"ENVMAP_BLENDING_NONE"}function C_(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=w_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=T_(t),d=R_(t),h=g_(t),f=x_(s),m=r.createProgram(),x,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ea).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ea).join(`
`),p.length>0&&(p+=`
`)):(x=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),p=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ir?"#define TONE_MAPPING":"",t.toneMapping!==ir?yt.tonemapping_pars_fragment:"",t.toneMapping!==ir?p_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,f_("linearToOutputTexel",t.outputColorSpace),m_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),o=rf(o),o=Qp(o,t),o=e0(o,t),a=rf(a),a=Qp(a,t),a=e0(a,t),o=t0(o),a=t0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===un?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===un?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=g+x+o,_=g+p+a,b=$p(r,r.VERTEX_SHADER,y),w=$p(r,r.FRAGMENT_SHADER,_);r.attachShader(m,b),r.attachShader(m,w),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function S(R){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(m)||"",L=r.getShaderInfoLog(b)||"",B=r.getShaderInfoLog(w)||"",N=C.trim(),U=L.trim(),X=B.trim(),O=!0,H=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,b,w);else{let z=jp(r,b,"vertex"),K=jp(r,w,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+z+`
`+K)}else N!==""?je("WebGLProgram: Program Info Log:",N):(U===""||X==="")&&(H=!1);H&&(R.diagnostics={runnable:O,programLog:N,vertexShader:{log:U,prefix:x},fragmentShader:{log:X,prefix:p}})}r.deleteShader(b),r.deleteShader(w),v=new Mo(r,m),M=v_(r,m)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,l_)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}var P_=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new of(e),t.set(e,i)),i}},of=class{constructor(e){this.id=P_++,this.code=e,this.usedTimes=0}};function I_(n){return n===Jr||n===Ma||n===Sa}function L_(n,e,t,i,r,s){let o=new sa,a=new sf,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,M,P,R,C,L){let B=R.fog,N=C.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||U,X),H=h[v.type],z=i.precision;v.precision!==null&&(z=i.getMaxPrecision(v.precision),z!==v.precision&&je("WebGLProgram.getParameters:",v.precision,"not supported, using",z,"instead."));let K=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ie=K!==void 0?K.length:0,xe=0;N.morphAttributes.position!==void 0&&(xe=1),N.morphAttributes.normal!==void 0&&(xe=2),N.morphAttributes.color!==void 0&&(xe=3);let Ne,j,ve,fe;if(H){let Se=sr[H];Ne=Se.vertexShader,j=Se.fragmentShader}else{Ne=v.vertexShader,j=v.fragmentShader;let Se=a.getVertexShaderStage(v),bt=a.getFragmentShaderStage(v);a.update(v,Se,bt),ve=Se.id,fe=bt.id}let Ue=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Je=C.isInstancedMesh===!0,at=C.isBatchedMesh===!0,_e=!!v.map,wt=!!v.matcap,ht=!!O,ft=ht&&O.isPMREMTexture===!0,rn=!!v.aoMap,Ft=!!v.lightMap,ln=!!v.bumpMap&&v.wireframe===!1,kt=!!v.normalMap,hn=!!v.displacementMap,pt=!!v.emissiveMap,Yt=!!v.metalnessMap,en=!!v.roughnessMap,we=v.anisotropy>0,D=v.clearcoat>0,Fe=v.diffuseRoughness>0,ze=v.dispersion>0,mt=v.retroreflectivity>0,ce=v.iridescence>0,Ot=v.sheen>0,qe=v.transmission>0,Ye=we&&!!v.anisotropyMap,I=D&&!!v.clearcoatMap,E=D&&!!v.clearcoatNormalMap,W=D&&!!v.clearcoatRoughnessMap,se=Fe&&!!v.diffuseRoughnessMap,te=ce&&!!v.iridescenceMap,de=ce&&!!v.iridescenceThicknessMap,ue=Ot&&!!v.sheenColorMap,$=Ot&&!!v.sheenRoughnessMap,Q=!!v.specularMap,pe=!!v.specularColorMap,F=!!v.specularIntensityMap,ne=qe&&!!v.transmissionMap,J=qe&&!!v.thicknessMap,me=!!v.gradientMap,he=!!v.alphaMap,ge=v.alphaTest>0,He=!!v.alphaHash,it=!!v.extensions,le=ir;v.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(le=n.toneMapping);let Ge=ft?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Qe={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:Ne,fragmentShader:j,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:fe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:z,batching:at,batchingColor:at&&C._colorsTexture!==null,instancing:Je,instancingColor:Je&&C.instanceColor!==null,instancingMorph:Je&&C.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Et.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:_e,matcap:wt,envMap:ht,envMapMode:ht&&O.mapping,envMapPMREM:ft,envMapMaxLod:ft?Ge.length-1:null,envMapSize:ft?Ge[0].width:null,aoMap:rn,lightMap:Ft,bumpMap:ln,normalMap:kt,displacementMap:hn,emissiveMap:pt,normalMapObjectSpace:kt&&v.normalMapType===Mp,normalMapTangentSpace:kt&&v.normalMapType===Uh,packedNormalMap:kt&&v.normalMapType===Uh&&I_(v.normalMap.format),metalnessMap:Yt,roughnessMap:en,anisotropy:we,anisotropyMap:Ye,clearcoat:D,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:W,diffuseRoughness:Fe,diffuseRoughnessMap:se,dispersion:ze,retroreflection:mt,iridescence:ce,iridescenceMap:te,iridescenceThicknessMap:de,sheen:Ot,sheenColorMap:ue,sheenRoughnessMap:$,specularMap:Q,specularColorMap:pe,specularIntensityMap:F,transmission:qe,transmissionMap:ne,thicknessMap:J,gradientMap:me,opaque:v.transparent===!1&&v.blending===vo&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:ge,alphaHash:He,combine:v.combine,mapUv:_e&&f(v.map.channel),aoMapUv:rn&&f(v.aoMap.channel),lightMapUv:Ft&&f(v.lightMap.channel),bumpMapUv:ln&&f(v.bumpMap.channel),normalMapUv:kt&&f(v.normalMap.channel),displacementMapUv:hn&&f(v.displacementMap.channel),emissiveMapUv:pt&&f(v.emissiveMap.channel),metalnessMapUv:Yt&&f(v.metalnessMap.channel),roughnessMapUv:en&&f(v.roughnessMap.channel),anisotropyMapUv:Ye&&f(v.anisotropyMap.channel),clearcoatMapUv:I&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:te&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:pe&&f(v.specularColorMap.channel),specularIntensityMapUv:F&&f(v.specularIntensityMap.channel),transmissionMapUv:ne&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:he&&f(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(kt||we),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!N.attributes.uv&&(_e||he),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&kt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:be,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:_e&&v.map.isVideoTexture===!0&&Et.getTransfer(v.map.colorSpace)===Vt,decodeVideoTextureEmissive:pt&&v.emissiveMap.isVideoTexture===!0&&Et.getTransfer(v.emissiveMap.colorSpace)===Vt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===si,flipSided:v.side===Fn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:it&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&v.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)M.push(P),M.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(M,v),g(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function p(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=h[v.type],P;if(M){let R=sr[M];P=Op.clone(R.uniforms)}else P=v.uniforms;return P}function _(v,M){let P=u.get(M);return P!==void 0?++P.usedTimes:(P=new C_(n,M,v,r),c.push(P),u.set(M,P)),P}function b(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function S(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:y,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:c,dispose:S}}function D_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function N_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function i0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function r0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,x,p,g){let y=n[e];return y===void 0?(y={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:g},n[e]=y):(y.id=h.id,y.object=h,y.geometry=f,y.material=m,y.materialVariant=o(h),y.groupOrder=x,y.renderOrder=h.renderOrder,y.z=p,y.group=g),e++,y}function l(h,f,m,x,p,g,y){y.reversedDepth===!0&&(p=-p);let _=a(h,f,m,x,p,g);m.transmission>0?i.push(_):m.transparent===!0?r.push(_):t.push(_)}function c(h,f,m,x,p,g){let y=a(h,f,m,x,p,g);m.transmission>0?i.unshift(y):m.transparent===!0?r.unshift(y):t.unshift(y)}function u(h,f){t.length>1&&t.sort(h||N_),i.length>1&&i.sort(f||i0),r.length>1&&r.sort(f||i0)}function d(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:u}}function F_(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new r0,n.set(i,[o])):r>=s.length?(o=new r0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function k_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Tt};break;case"SpotLight":t={position:new V,direction:new V,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":t={color:new Tt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function O_(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var U_=0;function B_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function z_(n){let e=new k_,t=O_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new V);let r=new V,s=new sn,o=new sn;function a(c){let u=0,d=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,m=0,x=0,p=0,g=0,y=0,_=0,b=0,w=0,S=0,v=0,M=0,P=0,R=0;c.sort(B_);for(let L=0,B=c.length;L<B;L++){let N=c[L],U=N.color,X=N.intensity,O=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Jr?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=U.r*X,d+=U.g*X,h+=U.b*X;else if(N.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(N.sh.coefficients[z],X);R++}else if(N.isSunLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ie=t.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[m]=ie,i.sunShadowMap[m]=H;let xe=K.getViewportCount();for(let Ne=0;Ne<xe;Ne++)i.sunShadowMatrix[x+Ne]=K.getMatrix(Ne),i.sunShadowCascade[x+Ne]=K._cascadeData[Ne];x+=xe,m++}i.sun[f]=z,f++}else if(N.isDirectionalLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let K=N.shadow,ie=t.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.directionalShadow[p]=ie,i.directionalShadowMap[p]=H,i.directionalShadowMatrix[p]=N.shadow.matrix,w++}i.directional[p]=z,p++}else if(N.isSpotLight){let z=e.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(U).multiplyScalar(X),z.distance=O,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,i.spot[y]=z;let K=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,K.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[y]=K.matrix,N.castShadow){let ie=t.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,i.spotShadow[y]=ie,i.spotShadowMap[y]=H,v++}y++}else if(N.isRectAreaLight){let z=e.get(N);z.color.copy(U).multiplyScalar(X),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),i.rectArea[_]=z,_++}else if(N.isPointLight){let z=e.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let K=N.shadow,ie=t.get(N);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,i.pointShadow[g]=ie,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=N.shadow.matrix,S++}i.point[g]=z,g++}else if(N.isHemisphereLight){let z=e.get(N);z.skyColor.copy(N.color).multiplyScalar(X),z.groundColor.copy(N.groundColor).multiplyScalar(X),i.hemi[b]=z,b++}}_>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ae.LTC_FLOAT_1,i.rectAreaLTC2=Ae.LTC_FLOAT_2):(i.rectAreaLTC1=Ae.LTC_HALF_1,i.rectAreaLTC2=Ae.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==g||C.spotLength!==y||C.rectAreaLength!==_||C.hemiLength!==b||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==M||C.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=_,i.point.length=g,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-P,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=R,C.sunLength=f,C.directionalLength=p,C.pointLength=g,C.spotLength=y,C.rectAreaLength=_,C.hemiLength=b,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=M,C.numLightProbes=R,i.version=U_++)}function l(c,u){let d=0,h=0,f=0,m=0,x=0,p=0,g=u.matrixWorldInverse;for(let y=0,_=c.length;y<_;y++){let b=c[y];if(b.isSunLight){let w=i.sun[d];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),d++}else if(b.isDirectionalLight){let w=i.directional[h];w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),h++}else if(b.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),m++}else if(b.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:i}}function s0(n){let e=new z_(n),t=[],i=[],r=[];function s(d){u.camera=d,t.length=0,i.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),r.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function V_(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new s0(n),e.set(r,[a])):s>=o.length?(a=new s0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var H_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,W_=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],X_=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],o0=new sn,wa=new V,Qh=new V;function q_(n,e,t){let i=new xs,r=new Ze,s=new Ze,o=new Dt,a=new Ul,l=new Bl,c={},u=t.maxTextureSize,d={[Kr]:Fn,[Fn]:Kr,[si]:si},h=new er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:H_,fragmentShader:G_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new Vn;m.setAttribute("position",new zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pn(m,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let g=this.type;this.render=function(S,v,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===tp&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ga);let P=n.getRenderTarget(),R=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),L=n.state;L.setBlending(wr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let B=g!==this.type;B&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=S.length;N<U;N++){let X=S[N],O=X.shadow;if(O===void 0){je("WebGLShadowMap:",X,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let H=O.getFrameExtents();r.multiply(H),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/H.x),r.x=s.x*H.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/H.y),r.y=s.y*H.y,O.mapSize.y=s.y));let z=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=z,O.map===null||B===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===xo){if(X.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new cn(r.x,r.y,{format:Jr,type:Yi,minFilter:Zt,magFilter:Zt,generateMipmaps:!1}),O.map.texture.name=X.name+".shadowMap",O.map.depthTexture=new yi(r.x,r.y,Jn),O.map.depthTexture.name=X.name+".shadowMapDepth",O.map.depthTexture.format=Sr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ut,O.map.depthTexture.magFilter=Ut}else X.isPointLight?(O.map=new Ta(r.x),O.map.depthTexture=new ua(r.x,Hn)):(O.map=new cn(r.x,r.y),O.map.depthTexture=new yi(r.x,r.y,Hn)),O.map.depthTexture.name=X.name+".shadowMap",O.map.depthTexture.format=Sr,this.type===ga?(O.map.depthTexture.compareFunction=z?zh:Bh,O.map.depthTexture.minFilter=Zt,O.map.depthTexture.magFilter=Zt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ut,O.map.depthTexture.magFilter=Ut);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let K=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();X.isPointLight!==!0&&O.updateMatrices(X,M);let ie=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let xe=0;xe<K;xe++){let Ne=O.getCamera(xe);if(X.isPointLight){let j=O.camera,ve=O.matrix,fe=X.distance||j.far;fe!==j.far&&(j.far=fe,j.updateProjectionMatrix()),wa.setFromMatrixPosition(X.matrixWorld),j.position.copy(wa),Qh.copy(j.position),Qh.add(W_[xe]),j.up.copy(X_[xe]),j.lookAt(Qh),j.updateMatrixWorld(),ve.makeTranslation(-wa.x,-wa.y,-wa.z),o0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O._frustum.setFromProjectionMatrix(o0,j.coordinateSystem,j.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,xe),n.clear();else{xe===0&&(n.setRenderTarget(O.map),n.clear());let j=O.getViewport(xe);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),L.viewport(o)}i=O.getFrustum(xe),b(v,M,Ne,X,ie,this.type)}O.isPointLightShadow!==!0&&this.type===xo&&y(O,M),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,n.setRenderTarget(P,R,C)};function y(S,v){let M=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new cn(r.x,r.y,{format:Jr,type:Yi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,M,h,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,M,f,x,null)}function _(S,v,M,P){let R=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)R=C;else if(R=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let L=R.uuid,B=v.uuid,N=c[L];N===void 0&&(N={},c[L]=N);let U=N[B];U===void 0&&(U=R.clone(),N[B]=U,v.addEventListener("dispose",w)),R=U}if(R.visible=v.visible,R.wireframe=v.wireframe,P===xo?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let L=n.properties.get(R);L.light=M}return R}function b(S,v,M,P,R,C){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===xo)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let N=e.update(S),U=S.material;if(Array.isArray(U)){let X=N.groups;for(let O=0,H=X.length;O<H;O++){let z=X[O],K=U[z.materialIndex];if(K&&K.visible){let ie=_(S,K,P,C);S.onBeforeShadow(n,S,v,M,N,ie,z),n.renderBufferDirect(M,null,N,ie,S,z),S.onAfterShadow(n,S,v,M,N,ie,z)}}}else if(U.visible){let X=_(S,U,P,C);S.onBeforeShadow(n,S,v,M,N,X,null),n.renderBufferDirect(M,null,N,X,S,null),S.onAfterShadow(n,S,v,M,N,X,null)}}let B=S.children;for(let N=0,U=B.length;N<U;N++)b(B[N],v,M,P,R,C)}function w(S){S.target.removeEventListener("dispose",w);for(let M in c){let P=c[M],R=S.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function Y_(n,e){function t(){let F=!1,ne=new Dt,J=null,me=new Dt(0,0,0,0);return{setMask:function(he){J!==he&&!F&&(n.colorMask(he,he,he,he),J=he)},setLocked:function(he){F=he},setClear:function(he,ge,He,it,le){le===!0&&(he*=it,ge*=it,He*=it),ne.set(he,ge,He,it),me.equals(ne)===!1&&(n.clearColor(he,ge,He,it),me.copy(ne))},reset:function(){F=!1,J=null,me.set(-1,0,0,0)}}}function i(){let F=!1,ne=!1,J=null,me=null,he=null;return{setReversed:function(ge){if(ne!==ge){let He=e.get("EXT_clip_control");ge?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT),ne=ge;let it=he;he=null,this.setClear(it)}},getReversed:function(){return ne},setTest:function(ge){ge?be(n.DEPTH_TEST):Je(n.DEPTH_TEST)},setMask:function(ge){J!==ge&&!F&&(n.depthMask(ge),J=ge)},setFunc:function(ge){if(ne&&(ge=Dp[ge]),me!==ge){switch(ge){case wl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Tl:n.depthFunc(n.LESS);break;case oo:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ge}},setLocked:function(ge){F=ge},setClear:function(ge){he!==ge&&(he=ge,ne&&(ge=1-ge),n.clearDepth(ge))},reset:function(){F=!1,J=null,me=null,he=null,ne=!1}}}function r(){let F=!1,ne=null,J=null,me=null,he=null,ge=null,He=null,it=null,le=null;return{setTest:function(Ge){F||(Ge?be(n.STENCIL_TEST):Je(n.STENCIL_TEST))},setMask:function(Ge){ne!==Ge&&!F&&(n.stencilMask(Ge),ne=Ge)},setFunc:function(Ge,Qe,Se){(J!==Ge||me!==Qe||he!==Se)&&(n.stencilFunc(Ge,Qe,Se),J=Ge,me=Qe,he=Se)},setOp:function(Ge,Qe,Se){(ge!==Ge||He!==Qe||it!==Se)&&(n.stencilOp(Ge,Qe,Se),ge=Ge,He=Qe,it=Se)},setLocked:function(Ge){F=Ge},setClear:function(Ge){le!==Ge&&(n.clearStencil(Ge),le=Ge)},reset:function(){F=!1,ne=null,J=null,me=null,he=null,ge=null,He=null,it=null,le=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,_=null,b=null,w=null,S=null,v=null,M=new Tt(0,0,0),P=0,R=!1,C=null,L=null,B=null,N=null,U=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),O=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),O=H>=2);let K=null,ie={},xe=n.getParameter(n.SCISSOR_BOX),Ne=n.getParameter(n.VIEWPORT),j=new Dt().fromArray(xe),ve=new Dt().fromArray(Ne);function fe(F,ne,J,me){let he=new Uint8Array(4),ge=n.createTexture();n.bindTexture(F,ge),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let He=0;He<J;He++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,he):n.texImage2D(ne+He,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,he);return ge}let Ue={};Ue[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),be(n.DEPTH_TEST),o.setFunc(oo),ln(!1),kt(xh),be(n.CULL_FACE),rn(wr);function be(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Je(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function at(F,ne){return h[F]!==ne?(n.bindFramebuffer(F,ne),h[F]=ne,F===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ne),F===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ne),!0):!1}function _e(F,ne){let J=m,me=!1;if(F){J=f.get(ne),J===void 0&&(J=[],f.set(ne,J));let he=F.textures;if(J.length!==he.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,He=he.length;ge<He;ge++)J[ge]=n.COLOR_ATTACHMENT0+ge;J.length=he.length,me=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,me=!0);me&&n.drawBuffers(J)}function wt(F){return x!==F?(n.useProgram(F),x=F,!0):!1}let ht={[Li]:n.FUNC_ADD,[np]:n.FUNC_SUBTRACT,[ip]:n.FUNC_REVERSE_SUBTRACT};ht[rp]=n.MIN,ht[sp]=n.MAX;let ft={[op]:n.ZERO,[nr]:n.ONE,[ap]:n.SRC_COLOR,[_h]:n.SRC_ALPHA,[dp]:n.SRC_ALPHA_SATURATE,[hp]:n.DST_COLOR,[cp]:n.DST_ALPHA,[lp]:n.ONE_MINUS_SRC_COLOR,[Xi]:n.ONE_MINUS_SRC_ALPHA,[fp]:n.ONE_MINUS_DST_COLOR,[up]:n.ONE_MINUS_DST_ALPHA,[pp]:n.CONSTANT_COLOR,[mp]:n.ONE_MINUS_CONSTANT_COLOR,[gp]:n.CONSTANT_ALPHA,[xp]:n.ONE_MINUS_CONSTANT_ALPHA};function rn(F,ne,J,me,he,ge,He,it,le,Ge){if(F===wr){p===!0&&(Je(n.BLEND),p=!1);return}if(p===!1&&(be(n.BLEND),p=!0),F!==ys){if(F!==g||Ge!==R){if((y!==Li||w!==Li)&&(n.blendEquation(n.FUNC_ADD),y=Li,w=Li),Ge)switch(F){case vo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFunc(n.ONE,n.ONE);break;case yh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",F);break}else switch(F){case vo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case vh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",F);break}_=null,b=null,S=null,v=null,M.set(0,0,0),P=0,g=F,R=Ge}return}he=he||ne,ge=ge||J,He=He||me,(ne!==y||he!==w)&&(n.blendEquationSeparate(ht[ne],ht[he]),y=ne,w=he),(J!==_||me!==b||ge!==S||He!==v)&&(n.blendFuncSeparate(ft[J],ft[me],ft[ge],ft[He]),_=J,b=me,S=ge,v=He),(it.equals(M)===!1||le!==P)&&(n.blendColor(it.r,it.g,it.b,le),M.copy(it),P=le),g=F,R=!1}function Ft(F,ne){F.side===si?Je(n.CULL_FACE):be(n.CULL_FACE);let J=F.side===Fn;ne&&(J=!J),ln(J),F.blending===vo&&F.transparent===!1?rn(wr):rn(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let me=F.stencilWrite;a.setTest(me),me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),pt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):Je(n.SAMPLE_ALPHA_TO_COVERAGE)}function ln(F){C!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),C=F)}function kt(F){F!==Qd?(be(n.CULL_FACE),F!==L&&(F===xh?n.cullFace(n.BACK):F===ep?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Je(n.CULL_FACE),L=F}function hn(F){F!==B&&(O&&n.lineWidth(F),B=F)}function pt(F,ne,J){F?(be(n.POLYGON_OFFSET_FILL),(N!==ne||U!==J)&&(N=ne,U=J,o.getReversed()&&(ne=-ne,J=-J),n.polygonOffset(ne,J))):Je(n.POLYGON_OFFSET_FILL)}function Yt(F){F?be(n.SCISSOR_TEST):Je(n.SCISSOR_TEST)}function en(F){F===void 0&&(F=n.TEXTURE0+X-1),K!==F&&(n.activeTexture(F),K=F)}function we(F,ne,J){J===void 0&&(K===null?J=n.TEXTURE0+X-1:J=K);let me=ie[J];me===void 0&&(me={type:void 0,texture:void 0},ie[J]=me),(me.type!==F||me.texture!==ne)&&(K!==J&&(n.activeTexture(J),K=J),n.bindTexture(F,ne||Ue[F]),me.type=F,me.texture=ne)}function D(){let F=ie[K];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Fe(){try{n.compressedTexImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function ze(){try{n.compressedTexImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function mt(){try{n.texSubImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function ce(){try{n.texSubImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function Ot(){try{n.compressedTexSubImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function qe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function Ye(){try{n.texStorage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function I(){try{n.texStorage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function E(){try{n.texImage2D(...arguments)}catch(F){tt("WebGLState:",F)}}function W(){try{n.texImage3D(...arguments)}catch(F){tt("WebGLState:",F)}}function se(F){return d[F]!==void 0?d[F]:n.getParameter(F)}function te(F,ne){d[F]!==ne&&(n.pixelStorei(F,ne),d[F]=ne)}function de(F){j.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),j.copy(F))}function ue(F){ve.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function $(F,ne){let J=c.get(ne);J===void 0&&(J=new WeakMap,c.set(ne,J));let me=J.get(F);me===void 0&&(me=n.getUniformBlockIndex(ne,F.name),n.uniformBlockBinding(ne,me,me),J.set(F,me))}function Q(F,ne,J){let he=c.get(ne).get(F);l[he]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,he,J),l[he]=J)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},K=null,ie={},h={},l={},f=new WeakMap,m=[],x=null,p=!1,g=null,y=null,_=null,b=null,w=null,S=null,v=null,M=new Tt(0,0,0),P=0,R=!1,C=null,L=null,B=null,N=null,U=null,j.set(0,0,n.canvas.width,n.canvas.height),ve.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:be,disable:Je,bindFramebuffer:at,drawBuffers:_e,useProgram:wt,setBlending:rn,setMaterial:Ft,setFlipSided:ln,setCullFace:kt,setLineWidth:hn,setPolygonOffset:pt,setScissorTest:Yt,activeTexture:en,bindTexture:we,unbindTexture:D,compressedTexImage2D:Fe,compressedTexImage3D:ze,texImage2D:E,texImage3D:W,pixelStorei:te,getParameter:se,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:Ye,texStorage3D:I,texSubImage2D:mt,texSubImage3D:ce,compressedTexSubImage2D:Ot,compressedTexSubImage3D:qe,scissor:de,viewport:ue,reset:pe}}function Z_(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,u=new WeakMap,d=new Set,h,f=new WeakMap,m=new Set,x=new FinalizationRegistry(I=>m.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return p?new OffscreenCanvas(I,E):ia("canvas")}function y(I,E,W){let se=1,te=Ye(I);if((te.width>W||te.height>W)&&(se=W/Math.max(te.width,te.height)),se<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let de=Math.floor(se*te.width),ue=Math.floor(se*te.height);h===void 0&&(h=g(de,ue));let $=E?g(de,ue):h;return $.width=de,$.height=ue,$.getContext("2d").drawImage(I,0,0,de,ue),je("WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+de+"x"+ue+")."),$}else return"data"in I&&je("WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),I;return I}function _(I){return I.generateMipmaps}function b(I){n.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(I,E,W,se,te,de=!1){if(I!==null){if(n[I]!==void 0)return n[I];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ue;se&&(ue=e.get("EXT_texture_norm16"),ue||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=E;if(E===n.RED&&(W===n.FLOAT&&($=n.R32F),W===n.HALF_FLOAT&&($=n.R16F),W===n.UNSIGNED_BYTE&&($=n.R8),W===n.UNSIGNED_SHORT&&ue&&($=ue.R16_EXT),W===n.SHORT&&ue&&($=ue.R16_SNORM_EXT)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.R8UI),W===n.UNSIGNED_SHORT&&($=n.R16UI),W===n.UNSIGNED_INT&&($=n.R32UI),W===n.BYTE&&($=n.R8I),W===n.SHORT&&($=n.R16I),W===n.INT&&($=n.R32I)),E===n.RG&&(W===n.FLOAT&&($=n.RG32F),W===n.HALF_FLOAT&&($=n.RG16F),W===n.UNSIGNED_BYTE&&($=n.RG8),W===n.UNSIGNED_SHORT&&ue&&($=ue.RG16_EXT),W===n.SHORT&&ue&&($=ue.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RG8UI),W===n.UNSIGNED_SHORT&&($=n.RG16UI),W===n.UNSIGNED_INT&&($=n.RG32UI),W===n.BYTE&&($=n.RG8I),W===n.SHORT&&($=n.RG16I),W===n.INT&&($=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGB8UI),W===n.UNSIGNED_SHORT&&($=n.RGB16UI),W===n.UNSIGNED_INT&&($=n.RGB32UI),W===n.BYTE&&($=n.RGB8I),W===n.SHORT&&($=n.RGB16I),W===n.INT&&($=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&($=n.RGBA8UI),W===n.UNSIGNED_SHORT&&($=n.RGBA16UI),W===n.UNSIGNED_INT&&($=n.RGBA32UI),W===n.BYTE&&($=n.RGBA8I),W===n.SHORT&&($=n.RGBA16I),W===n.INT&&($=n.RGBA32I)),E===n.RGB&&(W===n.UNSIGNED_SHORT&&ue&&($=ue.RGB16_EXT),W===n.SHORT&&ue&&($=ue.RGB16_SNORM_EXT),W===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),E===n.RGBA){let Q=de?ta:Et.getTransfer(te);W===n.FLOAT&&($=n.RGBA32F),W===n.HALF_FLOAT&&($=n.RGBA16F),W===n.UNSIGNED_BYTE&&($=Q===Vt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT&&ue&&($=ue.RGBA16_EXT),W===n.SHORT&&ue&&($=ue.RGBA16_SNORM_EXT),W===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function v(I,E){let W;return I?E===null||E===Hn||E===_s?W=n.DEPTH24_STENCIL8:E===Jn?W=n.DEPTH32F_STENCIL8:E===$r&&(W=n.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Hn||E===_s?W=n.DEPTH_COMPONENT24:E===Jn?W=n.DEPTH_COMPONENT32F:E===$r&&(W=n.DEPTH_COMPONENT16),W}function M(I,E){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ut&&I.minFilter!==Zt?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function P(I){let E=new WeakRef(I);i.get(I).__ref=E,m.add(E),x.register(I,E,E)}function R(I){let E=i.get(I).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function C(I){B(I.target)}function L(I){N(I.target)}function B(I){I.removeEventListener("dispose",C),R(I),X(I),I.isVideoTexture&&u.delete(I),I.isHTMLTexture&&d.delete(I)}function N(I){I.removeEventListener("dispose",L),R(I),H(I)}function U(){for(let I of m){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):B(E))}m.clear(),d.clear()}function X(I){let E=i.get(I);if(E.__webglInit===void 0)return;let W=I.source,se=f.get(W);if(se){let te=se[E.__cacheKey];te.usedTimes--,te.usedTimes===0&&O(I),Object.keys(se).length===0&&f.delete(W)}i.remove(I)}function O(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let W=I.source,se=f.get(W);delete se[E.__cacheKey],o.memory.textures--}function H(I){let E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&B(W),I.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(E.__webglFramebuffer[te]))for(let de=0;de<E.__webglFramebuffer[te].length;de++)n.deleteFramebuffer(E.__webglFramebuffer[te][de]);else n.deleteFramebuffer(E.__webglFramebuffer[te]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[te])}else{if(Array.isArray(E.__webglFramebuffer))for(let te=0;te<E.__webglFramebuffer.length;te++)n.deleteFramebuffer(E.__webglFramebuffer[te]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let te=0;te<E.__webglColorRenderbuffer.length;te++)E.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[te]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let se=I.textures;for(let te=0,de=se.length;te<de;te++){let ue=i.get(se[te]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(se[te])}i.remove(I)}let z=0;function K(){z=0}function ie(){return z}function xe(I){z=I}function Ne(){let I=z;return I>=r.maxTextures&&je("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,I}function j(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function ve(I,E){let W=i.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let se=I.image;if(se===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft(W,I,E);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function fe(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ft(W,I,E);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function Ue(I,E){let W=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){Ft(W,I,E);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function be(I,E){let W=i.get(I);if(I.version>0&&W.__version!==I.version){ln(W,I,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let Je={[ao]:n.REPEAT,[Ri]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},at={[Ut]:n.NEAREST,[bp]:n.NEAREST_MIPMAP_NEAREST,[xa]:n.NEAREST_MIPMAP_LINEAR,[Zt]:n.LINEAR,[Ql]:n.LINEAR_MIPMAP_NEAREST,[qi]:n.LINEAR_MIPMAP_LINEAR},_e={[wp]:n.NEVER,[Vh]:n.ALWAYS,[Ep]:n.LESS,[Bh]:n.LEQUAL,[Tp]:n.EQUAL,[zh]:n.GEQUAL,[Ap]:n.GREATER,[Rp]:n.NOTEQUAL};function wt(I,E){if(E.type===Jn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Zt||E.magFilter===Ql||E.magFilter===xa||E.magFilter===qi||E.minFilter===Zt||E.minFilter===Ql||E.minFilter===xa||E.minFilter===qi)&&je("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Je[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Je[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Je[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,at[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,at[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,_e[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ut||E.minFilter!==xa&&E.minFilter!==qi||E.type===Jn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ht(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",C),P(E));let se=E.source,te=f.get(se);te===void 0&&(te={},f.set(se,te));let de=j(E);if(de!==I.__cacheKey){te[de]===void 0&&(te[de]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),te[de].usedTimes++;let ue=te[I.__cacheKey];ue!==void 0&&(te[I.__cacheKey].usedTimes--,ue.usedTimes===0&&O(E)),I.__cacheKey=de,I.__webglTexture=te[de].texture}return W}function ft(I,E,W){return Math.floor(Math.floor(I/W)/E)}function rn(I,E,W,se){let de=I.updateRanges;if(de.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,W,se,E.data);else{de.sort((F,ne)=>F.start-ne.start);let ue=0;for(let F=1;F<de.length;F++){let ne=de[ue],J=de[F],me=ne.start+ne.count,he=ft(J.start,E.width,4),ge=ft(ne.start,E.width,4);J.start<=me+1&&he===ge&&ft(J.start+J.count-1,E.width,4)===he?ne.count=Math.max(ne.count,J.start+J.count-ne.start):(++ue,de[ue]=J)}de.length=ue+1;let $=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let F=0,ne=de.length;F<ne;F++){let J=de[F],me=Math.floor(J.start/4),he=Math.ceil(J.count/4),ge=me%E.width,He=Math.floor(me/E.width),it=he,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(n.UNPACK_SKIP_ROWS,He),t.texSubImage2D(n.TEXTURE_2D,0,ge,He,it,le,W,se,E.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,$),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function Ft(I,E,W){let se=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(se=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(se=n.TEXTURE_3D);let te=ht(I,E),de=E.source;t.bindTexture(se,I.__webglTexture,n.TEXTURE0+W);let ue=i.get(de);if(de.version!==ue.__version||te===!0){if(t.activeTexture(n.TEXTURE0+W),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let le=Et.getPrimaries(Et.workingColorSpace),Ge=E.colorSpace===jn?null:Et.getPrimaries(E.colorSpace),Qe=E.colorSpace===jn||le===Ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let Q=y(E.image,!1,r.maxTextureSize);Q=qe(E,Q);let pe=s.convert(E.format,E.colorSpace),F=s.convert(E.type),ne=S(E.internalFormat,pe,F,E.normalized,E.colorSpace,E.isVideoTexture);wt(se,E);let J,me=E.mipmaps,he=E.isVideoTexture!==!0,ge=ue.__version===void 0||te===!0,He=de.dataReady,it=M(E,Q);if(E.isDepthTexture)ne=v(E.format===Er,E.type),ge&&(he?t.texStorage2D(n.TEXTURE_2D,1,ne,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,ne,Q.width,Q.height,0,pe,F,null));else if(E.isDataTexture)if(me.length>0){he&&ge&&t.texStorage2D(n.TEXTURE_2D,it,ne,me[0].width,me[0].height);for(let le=0,Ge=me.length;le<Ge;le++)J=me[le],he?He&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,pe,F,J.data):t.texImage2D(n.TEXTURE_2D,le,ne,J.width,J.height,0,pe,F,J.data);E.generateMipmaps=!1}else he?(ge&&t.texStorage2D(n.TEXTURE_2D,it,ne,Q.width,Q.height),He&&rn(E,Q,pe,F)):t.texImage2D(n.TEXTURE_2D,0,ne,Q.width,Q.height,0,pe,F,Q.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){he&&ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,ne,me[0].width,me[0].height,Q.depth);for(let le=0,Ge=me.length;le<Ge;le++)if(J=me[le],E.format!==yn)if(pe!==null)if(he){if(He)if(E.layerUpdates.size>0){let Qe=Jh(J.width,J.height,E.format,E.type);for(let Se of E.layerUpdates){let bt=J.data.subarray(Se*Qe/J.data.BYTES_PER_ELEMENT,(Se+1)*Qe/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Se,J.width,J.height,1,pe,bt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,Q.depth,pe,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ne,J.width,J.height,Q.depth,0,J.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?He&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,Q.depth,pe,F,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ne,J.width,J.height,Q.depth,0,pe,F,J.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{he&&ge&&t.texStorage2D(n.TEXTURE_2D,it,ne,me[0].width,me[0].height);for(let le=0,Ge=me.length;le<Ge;le++)J=me[le],E.format!==yn?pe!==null?he?He&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,pe,J.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ne,J.width,J.height,0,J.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?He&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,J.width,J.height,pe,F,J.data):t.texImage2D(n.TEXTURE_2D,le,ne,J.width,J.height,0,pe,F,J.data)}else if(E.isDataArrayTexture)if(he){if(ge&&t.texStorage3D(n.TEXTURE_2D_ARRAY,it,ne,Q.width,Q.height,Q.depth),He)if(E.layerUpdates.size>0){let le=Jh(Q.width,Q.height,E.format,E.type);for(let Ge of E.layerUpdates){let Qe=Q.data.subarray(Ge*le/Q.data.BYTES_PER_ELEMENT,(Ge+1)*le/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ge,Q.width,Q.height,1,pe,F,Qe)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pe,F,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ne,Q.width,Q.height,Q.depth,0,pe,F,Q.data);else if(E.isData3DTexture)he?(ge&&t.texStorage3D(n.TEXTURE_3D,it,ne,Q.width,Q.height,Q.depth),He&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pe,F,Q.data)):t.texImage3D(n.TEXTURE_3D,0,ne,Q.width,Q.height,Q.depth,0,pe,F,Q.data);else if(E.isFramebufferTexture){if(ge)if(he)t.texStorage2D(n.TEXTURE_2D,it,ne,Q.width,Q.height);else{let le=Q.width,Ge=Q.height;for(let Qe=0;Qe<it;Qe++)t.texImage2D(n.TEXTURE_2D,Qe,ne,le,Ge,0,pe,F,null),le>>=1,Ge>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in n){let le=n.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),Q.parentNode!==le){le.appendChild(Q),d.add(E),le.onpaint=Ge=>{let Qe=Ge.changedElements;for(let Se of d)Qe.includes(Se.image)&&(Se.needsUpdate=!0)},le.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let Qe=n.RGBA,Se=n.RGBA,bt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Qe,Se,bt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(he&&ge){let le=Ye(me[0]);t.texStorage2D(n.TEXTURE_2D,it,ne,le.width,le.height)}for(let le=0,Ge=me.length;le<Ge;le++)J=me[le],he?He&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,pe,F,J):t.texImage2D(n.TEXTURE_2D,le,ne,pe,F,J);E.generateMipmaps=!1}else if(he){if(ge){let le=Ye(Q);t.texStorage2D(n.TEXTURE_2D,it,ne,le.width,le.height)}He&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,F,Q)}else t.texImage2D(n.TEXTURE_2D,0,ne,pe,F,Q);_(E)&&E.mipmapsAutoUpdate===!0&&b(se),ue.__version=de.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ln(I,E,W){if(E.image.length!==6)return;let se=ht(I,E),te=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let de=i.get(te);if(te.version!==de.__version||se===!0){t.activeTexture(n.TEXTURE0+W);let ue=Et.getPrimaries(Et.workingColorSpace),$=E.colorSpace===jn?null:Et.getPrimaries(E.colorSpace),Q=E.colorSpace===jn||ue===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let pe=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,ne=[];for(let Se=0;Se<6;Se++)!pe&&!F?ne[Se]=y(E.image[Se],!0,r.maxCubemapSize):ne[Se]=F?E.image[Se].image:E.image[Se],ne[Se]=qe(E,ne[Se]);let J=ne[0],me=s.convert(E.format,E.colorSpace),he=s.convert(E.type),ge=S(E.internalFormat,me,he,E.normalized,E.colorSpace),He=E.isVideoTexture!==!0,it=de.__version===void 0||se===!0,le=te.dataReady,Ge=M(E,J);wt(n.TEXTURE_CUBE_MAP,E);let Qe;if(E.isDepthTexture){if(ge=v(E.format===Er,E.type),it)if(He)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ge,J.width,J.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ge,J.width,J.height,0,me,he,null)}else if(pe){He&&it&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ge,J.width,J.height);for(let Se=0;Se<6;Se++){Qe=ne[Se].mipmaps;for(let bt=0;bt<Qe.length;bt++){let Rt=Qe[bt];E.format!==yn?me!==null?He?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,0,0,Rt.width,Rt.height,me,Rt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,ge,Rt.width,Rt.height,0,Rt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,0,0,Rt.width,Rt.height,me,he,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt,ge,Rt.width,Rt.height,0,me,he,Rt.data)}}}else{if(Qe=E.mipmaps,He&&it){Qe.length>0&&Ge++;let Se=Ye(ne[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ge,ge,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(F){He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ne[Se].width,ne[Se].height,me,he,ne[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ge,ne[Se].width,ne[Se].height,0,me,he,ne[Se].data);for(let bt=0;bt<Qe.length;bt++){let _n=Qe[bt].image[Se].image;He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,0,0,_n.width,_n.height,me,he,_n.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,ge,_n.width,_n.height,0,me,he,_n.data)}}else{He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,me,he,ne[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,ge,me,he,ne[Se]);for(let bt=0;bt<Qe.length;bt++){let Rt=Qe[bt];He?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,0,0,me,he,Rt.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,bt+1,ge,me,he,Rt.image[Se])}}}_(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),de.__version=te.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function kt(I,E,W,se,te,de){let ue=s.convert(W.format,W.colorSpace),$=s.convert(W.type),Q=S(W.internalFormat,ue,$,W.normalized,W.colorSpace),pe=i.get(E),F=i.get(W);if(F.__renderTarget=E,!pe.__hasExternalTextures){let ne=Math.max(1,E.width>>de),J=Math.max(1,E.height>>de);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,de,Q,ne,J,E.depth,0,ue,$,null):t.texImage2D(te,de,Q,ne,J,0,ue,$,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),ce(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,se,te,F.__webglTexture,0,mt(E)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,se,te,F.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function hn(I,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let se=E.depthTexture,te=se&&se.isDepthTexture?se.type:null,de=v(E.stencilBuffer,te),ue=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ce(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(E),de,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(E),de,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,de,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,I)}else{let se=E.textures;for(let te=0;te<se.length;te++){let de=se[te],ue=s.convert(de.format,de.colorSpace),$=s.convert(de.type),Q=S(de.internalFormat,ue,$,de.normalized,de.colorSpace);ce(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt(E),Q,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt(E),Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(I,E,W){let se=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let te=i.get(E.depthTexture);te.__renderTarget=E;let de=se?E.depthTexture.image[0]:E.depthTexture.image;(!te.__webglTexture||de.width!==E.width||de.height!==E.height)&&(de.width=E.width,de.height=E.height,E.depthTexture.needsUpdate=!0),se?be(E.depthTexture,0):ve(E.depthTexture,0);let ue=te.__webglTexture,$=mt(E),Q=se?n.TEXTURE_CUBE_MAP_POSITIVE_X+W:n.TEXTURE_2D,pe=E.depthTexture.format===Er?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Sr)ce(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,ue,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,ue,0);else if(E.depthTexture.format===Er)ce(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,Q,ue,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,pe,Q,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(I){let E=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let se=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),se){let te=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,se.removeEventListener("dispose",te)};se.addEventListener("dispose",te),E.__depthDisposeCallback=te}E.__boundDepthTexture=se}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(W)for(let se=0;se<6;se++)pt(E.__webglFramebuffer[se],I,se);else I.texture.mipmaps.length>0?pt(E.__webglFramebuffer[0],I,0):pt(E.__webglFramebuffer,I,0);else if(W){E.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[se]),E.__webglDepthbuffer[se]===void 0)E.__webglDepthbuffer[se]=n.createRenderbuffer(),hn(E.__webglDepthbuffer[se],I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer[se];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),hn(E.__webglDepthbuffer,I,!1);else{let te=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function en(I,E,W){let se=i.get(I);E!==void 0&&kt(se.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Yt(I)}function we(I){let E=I.texture,W=i.get(I),se=i.get(E);I.addEventListener("dispose",L),P(I);let te=I.textures,de=I.isWebGLCubeRenderTarget===!0,ue=te.length>1;if(ue||(se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture()),se.__version=E.version,o.memory.textures++),de){W.__webglFramebuffer=[];for(let $=0;$<6;$++)if(E.mipmaps.length>0){W.__webglFramebuffer[$]=[];for(let Q=0;Q<E.mipmaps.length;Q++)W.__webglFramebuffer[$][Q]=n.createFramebuffer()}else W.__webglFramebuffer[$]=n.createFramebuffer()}else{if(E.mipmaps.length>0){W.__webglFramebuffer=[];for(let $=0;$<E.mipmaps.length;$++)W.__webglFramebuffer[$]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ue)for(let $=0,Q=te.length;$<Q;$++){let pe=i.get(te[$]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&ce(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let $=0;$<te.length;$++){let Q=te[$];W.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[$]);let pe=s.convert(Q.format,Q.colorSpace),F=s.convert(Q.type),ne=S(Q.internalFormat,pe,F,Q.normalized,Q.colorSpace,I.isXRRenderTarget===!0),J=mt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,ne,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,W.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),hn(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture),wt(n.TEXTURE_CUBE_MAP,E);for(let $=0;$<6;$++)if(E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)kt(W.__webglFramebuffer[$][Q],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else kt(W.__webglFramebuffer[$],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let $=0,Q=te.length;$<Q;$++){let pe=te[$],F=i.get(pe),ne=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,F.__webglTexture),wt(ne,pe),kt(W.__webglFramebuffer,I,pe,n.COLOR_ATTACHMENT0+$,ne,0),_(pe)&&b(ne)}t.unbindTexture()}else{let $=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture($,se.__webglTexture),wt($,E),E.mipmaps.length>0)for(let Q=0;Q<E.mipmaps.length;Q++)kt(W.__webglFramebuffer[Q],I,E,n.COLOR_ATTACHMENT0,$,Q);else kt(W.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,$,0);_(E)?b($):E.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Yt(I)}function D(I){let E=I.textures;for(let W=0,se=E.length;W<se;W++){let te=E[W];if(_(te)&&te.mipmapsAutoUpdate===!0){let de=w(I),ue=i.get(te).__webglTexture;t.bindTexture(de,ue),b(de),t.unbindTexture()}}}let Fe=[];function ze(I){if(I.samples>0){if(ce(I)===!1){let E=I.textures,W=I.width,se=I.height,te=n.COLOR_BUFFER_BIT,de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(I),$=E.length>1;if($)for(let pe=0;pe<E.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let pe=0;pe<E.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let F=i.get(E[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,F,0)}n.blitFramebuffer(0,0,W,se,0,0,W,se,te,n.NEAREST),l===!0&&(Fe.length=0,Fe.push(n.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Fe.push(de),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let pe=0;pe<E.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ue.__webglColorRenderbuffer[pe]);let F=i.get(E[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,F,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function mt(I){return Math.min(r.maxSamples,I.samples)}function ce(I){let E=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ot(I){let E=o.render.frame;u.get(I)!==E&&(u.set(I,E),I.update())}function qe(I,E){let W=I.colorSpace,se=I.format,te=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ea&&W!==jn&&(Et.getTransfer(W)===Vt?(se!==yn||te!==wn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",W)),E}function Ye(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Ne,this.resetTextureUnits=K,this.getTextureUnits=ie,this.setTextureUnits=xe,this.setTexture2D=ve,this.setTexture2DArray=fe,this.setTexture3D=Ue,this.setTextureCube=be,this.rebindTextures=en,this.setupRenderTarget=we,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ze,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=ce,this.dispose=U}function K_(n,e){function t(i,r=jn){let s,o=Et.getTransfer(r);if(i===wn)return n.UNSIGNED_BYTE;if(i===tc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ih)return n.BYTE;if(i===Lh)return n.SHORT;if(i===$r)return n.UNSIGNED_SHORT;if(i===ec)return n.INT;if(i===Hn)return n.UNSIGNED_INT;if(i===Jn)return n.FLOAT;if(i===Yi)return n.HALF_FLOAT;if(i===Fh)return n.ALPHA;if(i===kh)return n.RGB;if(i===yn)return n.RGBA;if(i===Sr)return n.DEPTH_COMPONENT;if(i===Er)return n.DEPTH_STENCIL;if(i===Oh)return n.RED;if(i===ic)return n.RED_INTEGER;if(i===Jr)return n.RG;if(i===rc)return n.RG_INTEGER;if(i===bo)return n.RGBA_INTEGER;if(i===va||i===ya||i===ba||i===_a)if(o===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===va)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===va)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_a)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sc||i===oc||i===ac||i===lc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ac)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cc||i===uc||i===hc||i===fc||i===dc||i===Ma||i===pc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cc||i===uc)return o===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===fc)return s.COMPRESSED_R11_EAC;if(i===dc)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return s.COMPRESSED_RG11_EAC;if(i===pc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mc||i===gc||i===xc||i===vc||i===yc||i===bc||i===_c||i===Mc||i===Sc||i===wc||i===Ec||i===Tc||i===Ac||i===Rc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===mc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_c)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Sc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===wc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ec)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ac)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rc)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cc||i===Pc||i===Ic)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Cc)return o===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ic)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lc||i===Dc||i===Sa||i===Nc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Lc)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Dc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_s?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J_=`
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

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new er({vertexShader:$_,fragmentShader:J_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pn(new fa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lf=class extends Gi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null,x=typeof XRWebGLBinding<"u",p=new af,g={},y=t.getContextAttributes(),_=null,b=null,w=[],S=[],v=new Ze,M=null,P=null,R=new Kn;R.viewport=new Dt;let C=new Kn;C.viewport=new Dt;let L=[R,C],B=new $l,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ve=w[j];return ve===void 0&&(ve=new ho,w[j]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(j){let ve=w[j];return ve===void 0&&(ve=new ho,w[j]=ve),ve.getGripSpace()},this.getHand=function(j){let ve=w[j];return ve===void 0&&(ve=new ho,w[j]=ve),ve.getHandSpace()};function X(j){let ve=S.indexOf(j.inputSource);if(ve===-1)return;let fe=w[ve];fe!==void 0&&(fe.update(j.inputSource,j.frame,c||o),fe.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",H);for(let j=0;j<w.length;j++){let ve=S[j];ve!==null&&(S[j]=null,w[j].disconnect(ve))}N=null,U=null,p.reset();for(let j in g)delete g[j];if(e.setRenderTarget(_),f=null,h=null,d=null,r=null,b=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),P!==null){let j=P.camera;j.fov=P.fov,j.zoom=P.zoom,j.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",O),r.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Ue=null,be=null;y.depth&&(be=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=y.stencil?Er:Sr,Ue=y.stencil?_s:Hn);let Je={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};d=this.getBinding(),h=d.createProjectionLayer(Je),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new cn(h.textureWidth,h.textureHeight,{format:yn,type:wn,depthTexture:new yi(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let fe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new cn(f.framebufferWidth,f.framebufferHeight,{format:yn,type:wn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ne.setContext(r),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function H(j){for(let ve=0;ve<j.removed.length;ve++){let fe=j.removed[ve],Ue=S.indexOf(fe);Ue>=0&&(S[Ue]=null,w[Ue].disconnect(fe))}for(let ve=0;ve<j.added.length;ve++){let fe=j.added[ve],Ue=S.indexOf(fe);if(Ue===-1){for(let Je=0;Je<w.length;Je++)if(Je>=S.length){S.push(fe),Ue=Je;break}else if(S[Je]===null){S[Je]=fe,Ue=Je;break}if(Ue===-1)break}let be=w[Ue];be&&be.connect(fe)}}function z(j,ve){ve===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ve.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ve=j.near,fe=j.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(fe=p.depthFar)),B.near=C.near=R.near=ve,B.far=C.far=R.far=fe,(N!==B.near||U!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,U=B.far),B.layers.mask=j.layers.mask|6,R.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let Ue=j.parent,be=B.cameras;z(B,Ue);for(let Je=0;Je<be.length;Je++)z(be[Je],Ue);B.projectionMatrix.copy(R.projectionMatrix),B.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&j.isPerspectiveCamera&&(P={camera:j,fov:j.fov,zoom:j.zoom}),K(j,B,Ue)};function K(j,ve,fe){fe===null?j.matrix.copy(ve.matrixWorld):(j.matrix.copy(fe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ve.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ve.projectionMatrix),j.projectionMatrixInverse.copy(ve.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=co*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(B)},this.getCameraTexture=function(j){return g[j]};let ie=null;function xe(j,ve){if(u=ve.getViewerPose(c||o),m=ve,u!==null){let fe=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ue=!1;fe.length!==B.cameras.length&&(B.cameras.length=0,Ue=!0);for(let _e=0;_e<fe.length;_e++){let wt=fe[_e],ht=null;if(f!==null)ht=f.getViewport(wt);else{let rn=d.getViewSubImage(h,wt);ht=rn.viewport,_e===0&&(e.setRenderTargetTextures(b,rn.colorTexture,rn.depthStencilTexture),e.setRenderTarget(b))}let ft=L[_e];ft===void 0&&(ft=new Kn,ft.layers.enable(_e),ft.viewport=new Dt,L[_e]=ft),ft.matrix.fromArray(wt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(wt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(ht.x,ht.y,ht.width,ht.height),_e===0&&(B.matrix.copy(ft.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ue===!0&&B.cameras.push(ft)}let be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let _e=d.getDepthInformation(fe[0]);_e&&_e.isValid&&_e.texture&&p.init(_e,r.renderState)}if(be&&be.includes("camera-access")&&x){e.state.unbindTexture(),d=i.getBinding();for(let _e=0;_e<fe.length;_e++){let wt=fe[_e].camera;if(wt){let ht=g[wt];ht||(ht=new ha,g[wt]=ht);let ft=d.getCameraImage(wt);ht.sourceTexture=ft}}}}for(let fe=0;fe<w.length;fe++){let Ue=S[fe],be=w[fe];Ue!==null&&be!==void 0&&be.update(Ue,ve,c||o)}ie&&ie(j,ve),ve.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ve}),m=null}let Ne=new a0;Ne.setAnimationLoop(xe),this.setAnimationLoop=function(j){ie=j},this.dispose=function(){}}},j_=new sn,x0=new rt;x0.set(-1,0,0,0,1,0,0,0,1);function Q_(n,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function i(p,g){g.color.getRGB(p.fogColor.value,Zh(n)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function r(p,g,y,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(p,g):g.isMeshLambertMaterial?(s(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(p,g),d(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(p,g),h(p,g),g.isMeshPhysicalMaterial&&f(p,g,b)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),x(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,y,_):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Fn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Fn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let y=e.get(g),_=y.envMap,b=y.envMapRotation;_&&(p.envMap.value=_,p.envMapRotation.value.setFromMatrix4(j_.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(x0),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,y,_){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*y,p.scale.value=_*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function h(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,y){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let y=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function eM(n,e,t,i){let r={},s={};function o(y,_){let b=_.program;i.uniformBlockBinding(y,b,r[y.id])}function a(y,_){let b=r[y.id];b===void 0&&(m(y),b=l(y),r[y.id]=b,y.addEventListener("dispose",p));let w=_.program;i.updateUBOMapping(y,w);let S=e.render.frame;s[y.id]!==S&&(c(y),s[y.id]=S)}function l(y){let _=n.createBuffer(),b=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),_}function c(y){let _=r[y.id],b=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,v=b.length;S<v;S++){let M=b[S];if(Array.isArray(M))for(let P=0,R=M.length;P<R;P++)u(M[P],S,P,w);else u(M,S,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,_,b,w){if(h(y,_,b,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let P=0;P<v.length;P++){let R=v[P],C=x(R,!0);d(R,y.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function d(y,_,b){typeof y=="number"||typeof y=="boolean"?_[b]=y:y.isMatrix3?(_[b]=y.elements[0],_[b+1]=y.elements[1],_[b+2]=y.elements[2],_[b+3]=0,_[b+4]=y.elements[3],_[b+5]=y.elements[4],_[b+6]=y.elements[5],_[b+7]=0,_[b+8]=y.elements[6],_[b+9]=y.elements[7],_[b+10]=y.elements[8],_[b+11]=0):ArrayBuffer.isView(y)?_.set(y.subarray(0,_.length-b),b):y.toArray(_,b)}function h(y,_,b,w){let S=y.value,v=_+"_"+b;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let M=w[v],P=!1;for(let R=0;R<S.length;R++)f(S[R],M,R)===!0&&(P=!0);return P}return f(S,w,v)}function f(y,_,b){if(_[b]===void 0)return typeof y=="number"||typeof y=="boolean"?_[b]=y:ArrayBuffer.isView(y)?_[b]=y.slice():_[b]=y.clone(),!0;{let w=_[b];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return _[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function m(y){let _=y.uniforms,b=0,w=16;for(let v=0,M=_.length;v<M;v++){let P=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,C=P.length;R<C;R++){let L=P[R],B=Array.isArray(L.value)?L.value:[L.value],N=Array.isArray(_[v])||Array.isArray(L.value),U=b;for(let O=0,H=B.length;O<H;O++){let z=B[O],K=x(z,N),ie=b%w,xe=ie%K.boundary,Ne=ie+xe;b+=xe,Ne!==0&&w-Ne<K.storage&&(b+=w-Ne),O===0&&(U=b),b+=K.storage}let X=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new X((b-U)/Float32Array.BYTES_PER_ELEMENT),L.__offset=U}}let S=b%w;return S>0&&(b+=w-S),y.__size=b,y.__cache={},this}function x(y,_){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let _=y.target;_.removeEventListener("dispose",p),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:g}}var tM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rr=null;function nM(){return rr===null&&(rr=new Gr(tM,16,16,Jr,Yi),rr.name="DFG_LUT",rr.minFilter=Zt,rr.magFilter=Zt,rr.wrapS=Ri,rr.wrapT=Ri,rr.generateMipmaps=!1,rr.needsUpdate=!0),rr}var Uc=class{constructor(e={}){let{canvas:t=Pp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=wn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let x=f,p=new Set([bo,rc,ic]),g=new Set([wn,Hn,$r,_s,tc,nc]),y=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},w=null,S=null,v=[],M=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,L=null,B=null,N=null,U=null;this._outputColorSpace=Zn;let X=0,O=0,H=null,z=-1,K=null,ie=new Dt,xe=new Dt,Ne=null,j=new Tt(0),ve=0,fe=t.width,Ue=t.height,be=1,Je=null,at=null,_e=new Dt(0,0,fe,Ue),wt=new Dt(0,0,fe,Ue),ht=!1,ft=new xs,rn=new kl,Ft=!1,ln=!1,kt=new sn,hn=new V,pt=new Dt,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function we(){return H===null?be:1}let D=i;function Fe(T,k){return t.getContext(T,k)}let ze,mt,ce,Ot,qe,Ye,I,E,W,se,te,de,ue,$,Q,pe,F,ne,J,me,he,ge,He;try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Se,!1),D===null){let k="webgl2";if(D=Fe(k,T),D===null)throw Fe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}it()}catch(T){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),tt("WebGLRenderer: "+T.message),T}function it(){ze=new db(D),ze.init(),he=new K_(D,ze),mt=new nb(D,ze,e,he),ce=new Y_(D,ze),mt.reversedDepthBuffer&&h&&ce.buffers.depth.setReversed(!0),B=D.createFramebuffer(),N=D.createFramebuffer(),U=D.createFramebuffer(),Ot=new gb(D),qe=new D_,Ye=new Z_(D,ze,ce,qe,mt,he,Ot),I=new fb(R),E=new vv(D),ge=new eb(D,E),W=new pb(D,E,Ot,ge),se=new vb(D,W,E,ge,Ot),ne=new xb(D,mt,Ye),Q=new ib(qe),te=new L_(R,I,ze,mt,ge,Q),de=new Q_(R,qe),ue=new F_,$=new V_(ze),F=new Qy(R,I,ce,se,m,l),pe=new q_(R,se,mt),He=new eM(D,Ot,mt,ce),J=new tb(D,ze,Ot),me=new mb(D,ze,Ot),Ot.programs=te.programs,R.capabilities=mt,R.extensions=ze,R.properties=qe,R.renderLists=ue,R.shadowMap=pe,R.state=ce,R.info=Ot}x!==wn&&(P=new bb(x,t.width,t.height,a,r,s));let le=new lf(R,D);this.xr=le,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=ze.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ze.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(T){T!==void 0&&(be=T,this.setSize(fe,Ue,!1))},this.getSize=function(T){return T.set(fe,Ue)},this.setSize=function(T,k,Z=!0){if(le.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}fe=T,Ue=k,t.width=Math.floor(T*be),t.height=Math.floor(k*be),Z===!0&&(t.style.width=T+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(fe*be,Ue*be).floor()},this.setDrawingBufferSize=function(T,k,Z){fe=T,Ue=k,be=Z,t.width=Math.floor(T*Z),t.height=Math.floor(k*Z),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(x===wn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,k,Z,q){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,k,Z,q),ce.viewport(ie.copy(_e).multiplyScalar(we()).round())},this.getScissor=function(T){return T.copy(wt)},this.setScissor=function(T,k,Z,q){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,k,Z,q),ce.scissor(xe.copy(wt).multiplyScalar(we()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(T){ce.setScissorTest(ht=T)},this.setOpaqueSort=function(T){Je=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Z=!0){let q=0;if(T){let Y=!1;if(H!==null){let ye=H.texture.format;Y=p.has(ye)}if(Y){let ye=H.texture.type,Le=g.has(ye),oe=F.getClearColor(),Ee=F.getClearAlpha(),Oe=oe.r,et=oe.g,ot=oe.b;Le?(y[0]=Oe,y[1]=et,y[2]=ot,y[3]=Ee,D.clearBufferuiv(D.COLOR,0,y)):(_[0]=Oe,_[1]=et,_[2]=ot,_[3]=Ee,D.clearBufferiv(D.COLOR,0,_))}else q|=D.COLOR_BUFFER_BIT}k&&(q|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),L=T},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),F.dispose(),ue.dispose(),$.dispose(),Ye.dispose(),qe.dispose(),I.dispose(),se.dispose(),W.dispose(),ge.dispose(),He.dispose(),te.dispose(),le.dispose(),le.removeEventListener("sessionstart",Pr),le.removeEventListener("sessionend",ji),Oi.stop()};function Ge(T){T.preventDefault(),Gh("WebGLRenderer: Context Lost."),C=!0}function Qe(){Gh("WebGLRenderer: Context Restored."),C=!1;let T=Ot.autoReset,k=pe.enabled,Z=pe.autoUpdate,q=pe.needsUpdate,Y=pe.type;it(),Ot.autoReset=T,pe.enabled=k,pe.autoUpdate=Z,pe.needsUpdate=q,pe.type=Y}function Se(T){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function bt(T){let k=T.target;k.removeEventListener("dispose",bt),Rt(k)}function Rt(T){_n(T),qe.remove(T)}function _n(T){let k=qe.get(T).programs;k!==void 0&&(k.forEach(function(Z){te.releaseProgram(Z)}),T.isShaderMaterial&&te.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Z,q,Y,ye){k===null&&(k=Yt);let Le=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,oe=di(T,k,Z,q,Y);ce.setMaterial(q,Le);let Ee=Z.index,Oe=1;if(q.wireframe===!0){if(Ee=W.getWireframeAttribute(Z),Ee===void 0)return;Oe=2}let et=Z.drawRange,ot=Z.attributes.position,De=et.start*Oe,lt=(et.start+et.count)*Oe;ye!==null&&(De=Math.max(De,ye.start*Oe),lt=Math.min(lt,(ye.start+ye.count)*Oe)),Ee!==null?(De=Math.max(De,0),lt=Math.min(lt,Ee.count)):ot!=null&&(De=Math.max(De,0),lt=Math.min(lt,ot.count));let qt=lt-De;if(qt<0||qt===1/0)return;ge.setup(Y,q,oe,Z,Ee);let Gt,Lt=J;if(Ee!==null&&(Gt=E.get(Ee),Lt=me,Lt.setIndex(Gt)),Y.isMesh)q.wireframe===!0?(ce.setLineWidth(q.wireframeLinewidth*we()),Lt.setMode(D.LINES)):Lt.setMode(D.TRIANGLES);else if(Y.isLine){let gn=q.linewidth;gn===void 0&&(gn=1),ce.setLineWidth(gn*we()),Y.isLineSegments?Lt.setMode(D.LINES):Y.isLineLoop?Lt.setMode(D.LINE_LOOP):Lt.setMode(D.LINE_STRIP)}else Y.isPoints?Lt.setMode(D.POINTS):Y.isSprite&&Lt.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(ze.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let gn=Y._multiDrawStarts,Ie=Y._multiDrawCounts,gt=Y._multiDrawCount,ct=Ee?E.get(Ee).bytesPerElement:1,xt=qe.get(q).currentProgram.getUniforms();for(let fn=0;fn<gt;fn++)xt.setValue(D,"_gl_DrawID",fn),Lt.render(gn[fn]/ct,Ie[fn])}else if(Y.isInstancedMesh)Lt.renderInstances(De,qt,Y.count);else if(Z.isInstancedBufferGeometry){let gn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ie=Math.min(Z.instanceCount,gn);Lt.renderInstances(De,qt,Ie)}else Lt.render(De,qt)};function as(T,k,Z,q){L!==null&&T.isNodeMaterial&&L.setObject(q,T),Ft===!0&&Q.setState(T,Z,!1),T.transparent===!0&&T.side===si&&T.forceSinglePass===!1?(T.side=Fn,T.needsUpdate=!0,ls(T,k,q),T.side=Kr,T.needsUpdate=!0,ls(T,k,q),T.side=si):ls(T,k,q)}this.compile=function(T,k,Z=null){Z===null&&(Z=T),L!==null&&L.renderStart(T,k,Z),S=$.get(Z),S.init(k),M.push(S),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),T!==Z&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),ln=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,ln),Ft===!0&&Q.setGlobalState(this.clippingPlanes,k),L!==null&&pe.render(S.state.shadowsArray,Z,k);let q=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let ye=Y.material;if(ye)if(Array.isArray(ye))for(let Le=0;Le<ye.length;Le++){let oe=ye[Le];as(oe,Z,k,Y),q.add(oe)}else as(ye,Z,k,Y),q.add(ye)}),S=M.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(T,k,Z=null){let q=this.compile(T,k,Z);return new Promise(Y=>{function ye(){if(q.forEach(function(Le){let Ee=qe.get(Le).currentProgram;(Ee===void 0||Ee.isReady())&&q.delete(Le)}),q.size===0){Y(T);return}setTimeout(ye,10)}ze.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let fi=null;function Cr(T){fi&&fi(T)}function Pr(){Oi.stop()}function ji(){Oi.start()}let Oi=new a0;Oi.setAnimationLoop(Cr),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(T){fi=T,le.setAnimationLoop(T),T===null?Oi.stop():Oi.start()},le.addEventListener("sessionstart",Pr),le.addEventListener("sessionend",ji),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(T,k);let Z=le.enabled===!0&&le.isPresenting===!0,q=P!==null&&(H===null||Z)&&P.begin(R,H);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(k),k=le.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,k,H),S=$.get(T,M.length),S.init(k),S.state.textureUnits=Ye.getTextureUnits(),M.push(S),kt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?rn.setFromArrayCamera(k):ft.setFromProjectionMatrix(kt,Ci,k.reversedDepth),ln=this.localClippingEnabled,Ft=Q.init(this.clippingPlanes,ln),w=ue.get(T,v.length),w.init(),v.push(w),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&Os(Le,k,-1/0,R.sortObjects)}Os(T,k,0,R.sortObjects),w.finish(),L!==null&&L.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(Je,at),en=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,en&&F.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&Q.beginShadows();let Y=S.state.shadowsArray;if(pe.render(Y,T,k),Ft===!0&&Q.endShadows(),(q&&P.hasRenderPass())===!1){let Le=w.opaque,oe=w.transmissive;if(S.setupLights(),k.isArrayCamera){let Ee=k.cameras;if(oe.length>0)for(let Oe=0,et=Ee.length;Oe<et;Oe++){let ot=Ee[Oe];Ho(Le,oe,T,ot)}en&&F.render(T);for(let Oe=0,et=Ee.length;Oe<et;Oe++){let ot=Ee[Oe];Vo(w,T,ot,ot.viewport)}}else oe.length>0&&Ho(Le,oe,T,k),en&&F.render(T),Vo(w,T,k)}H!==null&&O===0&&(Ye.updateMultisampleRenderTarget(H),Ye.updateRenderTargetMipmap(H)),q&&P.end(R),T.isScene===!0&&T.onAfterRender(R,T,k),ge.resetDefaultState(),z=-1,K=null,M.pop(),M.length>0?(S=M[M.length-1],Ye.setTextureUnits(S.state.textureUnits),Ft===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,L!==null&&L.renderEnd()};function Os(T,k,Z,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)S.pushLight(T),T.castShadow&&S.pushShadow(T);else if(T.isSprite){let Le=k.isArrayCamera?rn:ft;if(!T.frustumCulled||T.intersectsFrustum(Le)){q&&pt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(kt);let oe=se.update(T),Ee=T.material;Ee.visible&&w.push(T,oe,Ee,Z,pt.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Le=k.isArrayCamera?rn:ft;if(!T.frustumCulled||T.intersectsFrustum(Le)){let oe=se.update(T),Ee=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),pt.copy(T.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),pt.copy(oe.boundingSphere.center)),pt.applyMatrix4(T.matrixWorld).applyMatrix4(kt)),Array.isArray(Ee)){let Oe=oe.groups;for(let et=0,ot=Oe.length;et<ot;et++){let De=Oe[et],lt=Ee[De.materialIndex];lt&&lt.visible&&w.push(T,oe,lt,Z,pt.z,De,k)}}else Ee.visible&&w.push(T,oe,Ee,Z,pt.z,null,k)}}}let ye=T.children;for(let Le=0,oe=ye.length;Le<oe;Le++)Os(ye[Le],k,Z,q)}function Vo(T,k,Z,q){let{opaque:Y,transmissive:ye,transparent:Le}=T;S.setupLightsView(Z),Ft===!0&&Q.setGlobalState(R.clippingPlanes,Z),q&&ce.viewport(ie.copy(q)),Y.length>0&&Us(Y,k,Z),ye.length>0&&Us(ye,k,Z),Le.length>0&&Us(Le,k,Z),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ho(T,k,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let De=ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new cn(1,1,{generateMipmaps:!0,type:De?Yi:wn,minFilter:qi,samples:Math.max(4,mt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Et.workingColorSpace})}let ye=S.state.transmissionRenderTarget[q.id],Le=q.viewport||ie;ye.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let oe=R.getRenderTarget(),Ee=R.getActiveCubeFace(),Oe=R.getActiveMipmapLevel();R.setRenderTarget(ye),R.getClearColor(j),ve=R.getClearAlpha(),ve<1&&R.setClearColor(16777215,.5),R.clear(),en&&F.render(Z);let et=R.toneMapping;R.toneMapping=ir;let ot=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),Ft===!0&&Q.setGlobalState(R.clippingPlanes,q),Us(T,Z,q),Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye),ze.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let lt=0,qt=k.length;lt<qt;lt++){let Gt=k[lt],{object:Lt,geometry:gn,material:Ie,group:gt}=Gt;if(Ie.side===si&&Lt.layers.test(q.layers)){let ct=Ie.side;Ie.side=Fn,Ie.needsUpdate=!0,Go(Lt,Z,q,gn,Ie,gt),Ie.side=ct,Ie.needsUpdate=!0,De=!0}}De===!0&&(Ye.updateMultisampleRenderTarget(ye),Ye.updateRenderTargetMipmap(ye))}R.setRenderTarget(oe,Ee,Oe),R.setClearColor(j,ve),ot!==void 0&&(q.viewport=ot),R.toneMapping=et}function Us(T,k,Z){let q=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,ye=T.length;Y<ye;Y++){let Le=T[Y],{object:oe,geometry:Ee,group:Oe}=Le,et=Le.material;et.allowOverride===!0&&q!==null&&(et=q),oe.layers.test(Z.layers)&&Go(oe,k,Z,Ee,et,Oe)}}function Go(T,k,Z,q,Y,ye){L!==null&&Y.isNodeMaterial&&L.setObject(T,Y),T.onBeforeRender(R,k,Z,q,Y,ye),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(R,k,Z,q,T,ye),Y.transparent===!0&&Y.side===si&&Y.forceSinglePass===!1?(Y.side=Fn,Y.needsUpdate=!0,R.renderBufferDirect(Z,k,q,Y,T,ye),Y.side=Kr,Y.needsUpdate=!0,R.renderBufferDirect(Z,k,q,Y,T,ye),Y.side=si):R.renderBufferDirect(Z,k,q,Y,T,ye),T.onAfterRender(R,k,Z,q,Y,ye)}function Bs(T){let k=0;for(let Z of T)Z.texture!==null&&k++;return k}function ls(T,k,Z){k.isScene!==!0&&(k=Yt);let q=qe.get(T),Y=S.state.lights,ye=S.state.shadowsArray,Le=Y.state.version,oe=te.getParameters(T,Y.state,ye,k,Z,S.state.lightProbeGridArray),Ee=te.getProgramCacheKey(oe),Oe=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let et=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=I.get(T.envMap||q.environment,et),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",bt),Oe=new Map,q.programs=Oe,q.programVariants=new Map);let ot=Oe.get(Ee);if(ot!==void 0){if(q.currentProgram===ot&&q.lightsStateVersion===Le)return Ir(T,oe),ot}else oe.uniforms=te.getUniforms(T),L!==null&&T.isNodeMaterial&&L.build(T,Z,oe),T.onBeforeCompile(oe,R),ot=te.acquireProgram(oe,Ee),Oe.set(Ee,ot),q.uniforms=oe.uniforms;let De=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=Q.uniform),Ir(T,oe),q.needsLights=zs(T),q.lightsStateVersion=Le,q.needsLights&&(De.ambientLightColor.value=Y.state.ambient,De.lightProbe.value=Y.state.probe,De.sunLights.value=Y.state.sun,De.sunLightShadows.value=Y.state.sunShadow,De.directionalLights.value=Y.state.directional,De.directionalLightShadows.value=Y.state.directionalShadow,De.spotLights.value=Y.state.spot,De.spotLightShadows.value=Y.state.spotShadow,De.rectAreaLights.value=Y.state.rectArea,De.ltc_1.value=Y.state.rectAreaLTC1,De.ltc_2.value=Y.state.rectAreaLTC2,De.pointLights.value=Y.state.point,De.pointLightShadows.value=Y.state.pointShadow,De.hemisphereLights.value=Y.state.hemi,De.sunShadowMatrix.value=Y.state.sunShadowMatrix,De.sunShadowCascade.value=Y.state.sunShadowCascade,De.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,De.spotLightMatrix.value=Y.state.spotLightMatrix,De.spotLightMap.value=Y.state.spotLightMap,De.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=Bs(S.state.lightProbeGridArray),q.currentProgram=ot,q.uniformsList=null,ot}function Wo(T,k,Z,q,Y){let ye=qe.get(T),Le=ye.currentProgram.id+","+q+","+Y,oe=ye.programVariants.get(Le);return oe===void 0?(oe=ls(T,k,Z),ye.programVariants.set(Le,oe)):(ye.currentProgram=oe,ye.uniformsList=null,ye.outputColorSpace=q,ye.toneMapping=Y),oe}function qn(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=Mo.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Ir(T,k){let Z=qe.get(T);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function di(T,k,Z,q,Y){k.isScene!==!0&&(k=Yt),Ye.resetTextureUnits();let ye=k.fog,Le=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,oe=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Et.workingColorSpace,Ee=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Oe=I.get(q.envMap||Le,Ee),et=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ot=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),De=!!Z.morphAttributes.position,lt=!!Z.morphAttributes.normal,qt=!!Z.morphAttributes.color,Gt=ir;q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Gt=R.toneMapping);let Lt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,gn=Lt!==void 0?Lt.length:0,Ie=qe.get(q),gt=S.state.lights;if(Ft===!0&&(ln===!0||T!==K)){let Jt=T===K&&q.id===z;Q.setState(q,T,Jt)}let ct=!1,xt=!1;q.version===Ie.__version?Ie.needsLights&&Ie.lightsStateVersion!==gt.state.version||Y.isBatchedMesh&&Ie.batching===!1||!Y.isBatchedMesh&&Ie.batching===!0||Y.isBatchedMesh&&Ie.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ie.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ie.instancing===!1||!Y.isInstancedMesh&&Ie.instancing===!0||Y.isSkinnedMesh&&Ie.skinning===!1||!Y.isSkinnedMesh&&Ie.skinning===!0||Y.isInstancedMesh&&Ie.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ie.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ie.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ie.instancingMorph===!1&&Y.morphTexture!==null||Ie.envMap!==Oe||q.fog===!0&&Ie.fog!==ye||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==Q.numPlanes||Ie.numIntersection!==Q.numIntersection)||Ie.vertexAlphas!==et||Ie.vertexTangents!==ot||Ie.morphTargets!==De||Ie.morphNormals!==lt||Ie.morphColors!==qt||Ie.morphTargetsCount!==gn||Ie.numLightProbeGrids!==Bs(S.state.lightProbeGridArray)?ct=!0:(Ie.outputColorSpace!==oe||Ie.toneMapping!==Gt)&&(xt=!0):(ct=!0,Ie.__version=q.version);let fn=Ie.currentProgram;(ct===!0||xt===!0)&&(fn=xt===!0?Wo(q,k,Y,oe,Gt):ls(q,k,Y),L&&q.isNodeMaterial&&L.onUpdateProgram(q,fn,Ie));let gr=!1,Ui=!1,Ei=!1,At=fn.getUniforms(),dn=Ie.uniforms;if(ce.useProgram(fn.program)&&(gr=!0,Ui=!0,Ei=!0),q.id!==z&&(z=q.id,Ui=!0),gr||K!==T){ce.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),At.setValue(D,"projectionMatrix",T.projectionMatrix),At.setValue(D,"viewMatrix",T.matrixWorldInverse);let xn=At.map.cameraPosition;xn!==void 0&&xn.setValue(D,hn.setFromMatrixPosition(T.matrixWorld)),mt.logarithmicDepthBuffer&&At.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&At.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Ui=!0,Ei=!0)}if(Ie.needsLights&&(gt.state.sunShadowMap.length>0&&At.setValue(D,"sunShadowMap",gt.state.sunShadowMap,Ye),gt.state.directionalShadowMap.length>0&&At.setValue(D,"directionalShadowMap",gt.state.directionalShadowMap,Ye),gt.state.spotShadowMap.length>0&&At.setValue(D,"spotShadowMap",gt.state.spotShadowMap,Ye),gt.state.pointShadowMap.length>0&&At.setValue(D,"pointShadowMap",gt.state.pointShadowMap,Ye)),Y.isSkinnedMesh){At.setOptional(D,Y,"bindMatrix"),At.setOptional(D,Y,"bindMatrixInverse");let Jt=Y.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),At.setValue(D,"boneTexture",Jt.boneTexture,Ye))}Y.isBatchedMesh&&(At.setOptional(D,Y,"batchingTexture"),At.setValue(D,"batchingTexture",Y._matricesTexture,Ye),At.setOptional(D,Y,"batchingIdTexture"),At.setValue(D,"batchingIdTexture",Y._indirectTexture,Ye),At.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&At.setValue(D,"batchingColorTexture",Y._colorsTexture,Ye));let ii=Z.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&ne.update(Y,Z,fn),(Ui||Ie.receiveShadow!==Y.receiveShadow)&&(Ie.receiveShadow=Y.receiveShadow,At.setValue(D,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=nM()),Ui){if(At.setValue(D,"toneMappingExposure",R.toneMappingExposure),Ie.needsLights&&Lr(dn,Ei),ye&&q.fog===!0&&de.refreshFogUniforms(dn,ye),de.refreshMaterialUniforms(dn,q,be,Ue,S.state.transmissionRenderTarget[T.id]),Ie.needsLights&&Ie.numLightProbeGrids>0){let Jt=b,xn=0;for(let Bi of S.state.lightProbeGridArray)Bi.texture!==null&&(Jt.textures[xn]=Bi.texture,Jt.min[xn]=Bi.boundingBox.min,Jt.max[xn]=Bi.boundingBox.max,Jt.resolution[xn]=Bi.resolution,xn++);for(let Bi in Jt)Jt[Bi].length=xn;dn.probesSH.value=Jt.textures,dn.probesMin.value=Jt.min,dn.probesMax.value=Jt.max,dn.probesResolution.value=Jt.resolution}Mo.upload(D,qn(Ie),dn,Ye)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Mo.upload(D,qn(Ie),dn,Ye),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&At.setValue(D,"center",Y.center),At.setValue(D,"modelViewMatrix",Y.modelViewMatrix),At.setValue(D,"normalMatrix",Y.normalMatrix),At.setValue(D,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let Jt=q.uniformsGroups;for(let xn=0,Bi=Jt.length;xn<Bi;xn++){let Ja=Jt[xn];He.update(Ja,fn),He.bind(Ja,fn)}}return fn}function Lr(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function zs(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(T,k,Z){let q=qe.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),qe.get(T.texture).__webglTexture=k,qe.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Z=qe.get(T);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Z=0){H=T,X=k,O=Z;let q=null,Y=!1,ye=!1;if(T){let oe=qe.get(T);if(oe.__useDefaultFramebuffer!==void 0){ce.bindFramebuffer(D.FRAMEBUFFER,oe.__webglFramebuffer),ie.copy(T.viewport),xe.copy(T.scissor),Ne=T.scissorTest,ce.viewport(ie),ce.scissor(xe),ce.setScissorTest(Ne),z=-1;return}else if(oe.__webglFramebuffer===void 0)Ye.setupRenderTarget(T);else if(oe.__hasExternalTextures)Ye.rebindTextures(T,qe.get(T.texture).__webglTexture,qe.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let et=T.depthTexture;if(oe.__boundDepthTexture!==et){if(et!==null&&qe.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ye.setupDepthRenderbuffer(T)}}let Ee=T.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ye=!0);let Oe=qe.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Oe[k])?q=Oe[k][Z]:q=Oe[k],Y=!0):T.samples>0&&Ye.useMultisampledRTT(T)===!1?q=qe.get(T).__webglMultisampledFramebuffer:Array.isArray(Oe)?q=Oe[Z]:q=Oe,ie.copy(T.viewport),xe.copy(T.scissor),Ne=T.scissorTest}else ie.copy(_e).multiplyScalar(be).floor(),xe.copy(wt).multiplyScalar(be).floor(),Ne=ht;if(Z!==0&&(q=B),ce.bindFramebuffer(D.FRAMEBUFFER,q)&&ce.drawBuffers(T,q),ce.viewport(ie),ce.scissor(xe),ce.setScissorTest(Ne),Y){let oe=qe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,oe.__webglTexture,Z)}else if(ye){let oe=k;for(let Ee=0;Ee<T.textures.length;Ee++){let Oe=qe.get(T.textures[Ee]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Ee,Oe.__webglTexture,Z,oe)}}else if(T!==null&&Z!==0){let oe=qe.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,oe.__webglTexture,Z)}z=-1};function Mn(T){let k=qe.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=mt.textureFormatReadable(T.format),k.__typeReadable=mt.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,Z,q,Y,ye,Le,oe=0){if(!(T&&T.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){ce.bindFramebuffer(D.FRAMEBUFFER,Ee);try{let Oe=T.textures[oe],et=Oe.format,ot=Oe.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+oe);let De=Mn(Oe);if(De.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&Z>=0&&Z<=T.height-Y&&D.readPixels(k,Z,q,Y,he.convert(et),he.convert(ot),ye)}finally{let Oe=H!==null?qe.get(H).__webglFramebuffer:null;ce.bindFramebuffer(D.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,k,Z,q,Y,ye,Le,oe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=qe.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Le!==void 0&&(Ee=Ee[Le],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(k>=0&&k<=T.width-q&&Z>=0&&Z<=T.height-Y){ce.bindFramebuffer(D.FRAMEBUFFER,Ee);let Oe=T.textures[oe],et=Oe.format,ot=Oe.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+oe);let De=Mn(Oe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.bufferData(D.PIXEL_PACK_BUFFER,ye.byteLength,D.STREAM_READ),D.readPixels(k,Z,q,Y,he.convert(et),he.convert(ot),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let qt=H!==null?qe.get(H).__webglFramebuffer:null;ce.bindFramebuffer(D.FRAMEBUFFER,qt);let Gt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Lp(D,Gt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,lt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ye),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(lt),D.deleteSync(Gt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Z=0){let q=Math.pow(2,-Z),Y=Math.floor(T.image.width*q),ye=Math.floor(T.image.height*q),Le=k!==null?k.x:0,oe=k!==null?k.y:0;Ye.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,Z,0,0,Le,oe,Y,ye),ce.unbindTexture()},this.copyTextureToTexture=function(T,k,Z=null,q=null,Y=0,ye=0){let Le,oe,Ee,Oe,et,ot,De,lt,qt,Gt=T.isCompressedTexture?T.mipmaps[ye]:T.image;if(Z!==null)Le=Z.max.x-Z.min.x,oe=Z.max.y-Z.min.y,Ee=Z.isBox3?Z.max.z-Z.min.z:1,Oe=Z.min.x,et=Z.min.y,ot=Z.isBox3?Z.min.z:0;else{let At=Math.pow(2,-Y);Le=Math.floor(Gt.width*At),oe=Math.floor(Gt.height*At),T.isDataArrayTexture?Ee=Gt.depth:T.isData3DTexture?Ee=Math.floor(Gt.depth*At):Ee=1,Oe=0,et=0,ot=0}q!==null?(De=q.x,lt=q.y,qt=q.z):(De=0,lt=0,qt=0);let Lt=he.convert(k.format),gn=he.convert(k.type),Ie;k.isData3DTexture?(Ye.setTexture3D(k,0),Ie=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ye.setTexture2DArray(k,0),Ie=D.TEXTURE_2D_ARRAY):(Ye.setTexture2D(k,0),Ie=D.TEXTURE_2D),ce.activeTexture(D.TEXTURE0),ce.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),ce.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ce.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let gt=ce.getParameter(D.UNPACK_ROW_LENGTH),ct=ce.getParameter(D.UNPACK_IMAGE_HEIGHT),xt=ce.getParameter(D.UNPACK_SKIP_PIXELS),fn=ce.getParameter(D.UNPACK_SKIP_ROWS),gr=ce.getParameter(D.UNPACK_SKIP_IMAGES);ce.pixelStorei(D.UNPACK_ROW_LENGTH,Gt.width),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Gt.height),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,Oe),ce.pixelStorei(D.UNPACK_SKIP_ROWS,et),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,ot);let Ui=T.isDataArrayTexture||T.isData3DTexture,Ei=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let At=qe.get(T),dn=qe.get(k),ii=qe.get(At.__renderTarget),Jt=qe.get(dn.__renderTarget);ce.bindFramebuffer(D.READ_FRAMEBUFFER,ii.__webglFramebuffer),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let xn=0;xn<Ee;xn++)Ui&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.get(T).__webglTexture,Y,ot+xn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qe.get(k).__webglTexture,ye,qt+xn)),D.blitFramebuffer(Oe,et,Oe+Le,et+oe,De,lt,De+Le,lt+oe,D.DEPTH_BUFFER_BIT,D.NEAREST);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||qe.has(T)){let At=qe.get(T),dn=qe.get(k);ce.bindFramebuffer(D.READ_FRAMEBUFFER,N),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,U);for(let ii=0;ii<Ee;ii++)Ui?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,At.__webglTexture,Y,ot+ii):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,At.__webglTexture,Y),Ei?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,ye,qt+ii):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,ye),Y!==0?D.blitFramebuffer(Oe,et,Oe+Le,et+oe,De,lt,De+Le,lt+oe,D.COLOR_BUFFER_BIT,D.NEAREST):Ei?D.copyTexSubImage3D(Ie,ye,De,lt,qt+ii,Oe,et,Le,oe):D.copyTexSubImage2D(Ie,ye,De,lt,Oe,et,Le,oe);ce.bindFramebuffer(D.READ_FRAMEBUFFER,null),ce.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ei?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ie,ye,De,lt,qt,Le,oe,Ee,Lt,gn,Gt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Ie,ye,De,lt,qt,Le,oe,Ee,Lt,Gt.data):D.texSubImage3D(Ie,ye,De,lt,qt,Le,oe,Ee,Lt,gn,Gt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ye,De,lt,Le,oe,Lt,gn,Gt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ye,De,lt,Gt.width,Gt.height,Lt,Gt.data):D.texSubImage2D(D.TEXTURE_2D,ye,De,lt,Le,oe,Lt,gn,Gt);ce.pixelStorei(D.UNPACK_ROW_LENGTH,gt),ce.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ct),ce.pixelStorei(D.UNPACK_SKIP_PIXELS,xt),ce.pixelStorei(D.UNPACK_SKIP_ROWS,fn),ce.pixelStorei(D.UNPACK_SKIP_IMAGES,gr),ye===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(Ie),ce.unbindTexture()},this.initRenderTarget=function(T){qe.get(T).__webglFramebuffer===void 0&&Ye.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ye.setTextureCube(T,0):T.isData3DTexture?Ye.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ye.setTexture2DArray(T,0):Ye.setTexture2D(T,0),ce.unbindTexture()},this.resetState=function(){X=0,O=0,H=null,ce.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Et._getDrawingBufferColorSpace(e),t.unpackColorSpace=Et._getUnpackColorSpace()}};var cf=[[new URL("../assets/filmmaking-set.jpg",import.meta.url),0,0,1440,1080],[new URL("../assets/kiwi-ui.png",import.meta.url),564,94,790,986],[new URL("../assets/koolio-ui.png",import.meta.url),629,362,650,356],[new URL("../assets/uts-mark.png",import.meta.url),305,226,2400,1050],[new URL("../assets/manthan-case-study-02.svg",import.meta.url),0,0,1092,607],[new URL("../assets/tipsy-tiger-13.jpg",import.meta.url),622,752,1170,650]],ai={film:0,kiwi:1,koolio:2,uts:3,manthan:4,tiger:5};function v0(n){let e=document.createElement("canvas"),t=1024;e.width=t*2,e.height=t*Math.ceil(cf.length/2);let i=e.getContext("2d");i.imageSmoothingEnabled=!0,i.imageSmoothingQuality="high";let r=new ca(e);r.colorSpace=Zn,r.flipY=!0,r.generateMipmaps=!0,r.magFilter=Zt,r.minFilter=qi;let s=[],o=0;return cf.forEach(([a,l,c,u,d],h)=>{let f=new Image;s.push(f),f.onload=()=>{i.drawImage(f,l,c,u,d,h%2*t,Math.floor(h/2)*t,t,t),f.onload=null,o++,r.needsUpdate=!0},f.onerror=n,f.src=a.href}),{texture:r,ready:()=>o===cf.length,dispose(){for(let a of s)a.onload=a.onerror=null;s.length=0,r.dispose(),e.width=e.height=0}}}var y0=`
#ifdef BARE
out vec3 vRest;
#endif
`,b0=`
#ifdef BARE
in vec3 vRest;
#endif
uniform float uSeasonOn;
uniform vec4 uSeason;       // weights: spring, summer, autumn, winter
uniform vec4 uTrees;        // turn, bare, blossom, cold
uniform vec4 uSnow;         // cover, thaw, falling, ice
uniform vec4 uWet;          // wet, rain, cloud, frost (grass where no snow lies)
uniform vec3 uLeafRef;      // the greens the pieces were built in (linear)
uniform vec3 uGrassRef;
uniform vec3 uSpringGreen;
uniform float uSpringMix;
uniform vec3 uAutumnGrass;
uniform float uAutumnGrassMix;
uniform vec3 uLeafA;
uniform vec3 uLeafB;
uniform vec3 uLeafC;
uniform vec3 uLeafD;
uniform vec3 uFrost;
uniform vec3 uSnowCol;
uniform vec3 uSnowShade;
uniform float uSnowEdge;
uniform vec3 uWetTint;
uniform vec3 uIce;
uniform vec3 uTwig;
uniform vec3 uBlossomA;
uniform vec3 uBlossomB;

float lumOf(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
// The foliage code (0 for anything else).
float foliageOf(){ return (vEdge > 200.5 && vEdge < 206.5) ? floor(vEdge - 199.5) : 0.0; }
// A tree's own numbers, from its crown's ink id.
float treeSeed(float k){ return h1(vId * 255.0 + k); }
// Each tree turns, and drops its leaves, at its own time: the early ones first on both counts.
float treeTurn(){ float o = treeSeed(0.71) * 0.45; return smoothstep(o, o + 0.45, uTrees.x); }
float treeBare(){ float o = treeSeed(0.71) * 0.38; return smoothstep(o, o + 0.6, uTrees.y); }
vec3 ratio(vec3 a, vec3 b){ return a / max(b, vec3(1e-3)); }

#ifdef BARE
// A falling leaf: the crown dissolves in blobs (fixed to the tree at rest, so they do not crawl as it
// sways), the early trees first.
bool bareCut(){
  float fol = foliageOf();
  if (fol < 0.5 || (fol > 1.5 && fol < 2.5) || fol > 3.5) return false;
  float tb = treeBare();
  if (tb <= 0.0) return false;
  float nz = 0.6 * n2(vRest.xy * 6.5 + treeSeed(2.3) * 40.0) + 0.4 * n2(vRest.zy * 11.0 + 5.0);
  return nz < tb * 1.2 - 0.08;
}
#endif

vec3 seasonLeaves(vec3 col, float fol){
  float L = lumOf(col) / max(lumOf(uLeafRef), 1e-3);
  if (fol > 1.5 && fol < 2.5) {
    // Evergreens keep their green, a little darker and bluer in winter.
    return col * mix(vec3(1.0), vec3(0.86, 0.9, 0.98), uSeason.w);
  }
  if (fol > 5.5) return col;                                   // branches
  if (fol > 2.5 && fol < 3.5) {
    // Fruit and blossom: white or pink blossom in spring, the fruit in summer and autumn.
    vec3 bl = treeSeed(6.1) < 0.55 ? uBlossomA : uBlossomB;
    return mix(col, bl, uTrees.z);
  }
  // Spring: a fresher, lighter green.
  col = mix(col, col * ratio(uSpringGreen, uLeafRef), uSeason.x * uSpringMix);
  if (uTrees.z > 0.0 && fol > 0.5 && fol < 1.5 && treeSeed(8.2) < 0.38) {
    // About a third of the broadleaves flower: a pale wash over the crown, thick with blossom.
    vec3 bl = treeSeed(6.1) < 0.5 ? uBlossomA : mix(uBlossomB, uBlossomA, 0.35);
    vec2 bp = vW.xz * 11.0 + vW.y * 7.0; vec2 bc = floor(bp); vec2 bf = fract(bp) - 0.5;
    bf -= (vec2(h1(bc + 1.3), h1(bc + 4.1)) - 0.5) * 0.5;
    float flower = lineAA(length(bf), 0.2) * step(0.35, h1(bc + 2.7)) * fade(0.09);
    col = mix(col, bl * mix(0.82, 1.0, step(0.9, lumOf(col) / max(lumOf(uLeafRef), 1e-3))), uTrees.z * (0.45 + 0.5 * flower));
    return col;
  }
  float turn = treeTurn();
  if (fol > 3.5 && fol < 4.5) {
    // A willow: yellow in autumn, then bare golden whips through winter.
    col = mix(col, uLeafA * L, turn * 0.85);
    return mix(col, uTwig * mix(0.8, 1.15, step(0.9, L)), treeBare());
  }
  if (fol > 0.5 && fol < 1.5) {
    // A broadleaf: one of four colours, mottled with a second, green lingering in flecks.
    float pick = treeSeed(4.13);
    vec3 t = pick < 0.3 ? uLeafA : (pick < 0.55 ? uLeafB : (pick < 0.8 ? uLeafC : uLeafD));
    vec3 t2 = pick < 0.3 ? uLeafB : (pick < 0.55 ? uLeafC : (pick < 0.8 ? uLeafD : uLeafB));
    t = mix(t, t2, smoothstep(0.5, 0.75, n2(vW.xz * 2.1 + vW.y * 1.7 + pick * 20.0)) * 0.55);
    float fleck = n2(vW.xz * 3.3 + vW.y * 2.9 + 11.0);
    float k = clamp(turn * 1.3 - (1.0 - turn) * (fleck - 0.3), 0.0, 1.0);
    return mix(col, t * L, k);
  }
  // Shrubs and hedges: a touch of autumn, duller in winter.
  col = mix(col, uLeafC * L * 0.9, turn * 0.22);
  return mix(col, vec3(lumOf(col)) * vec3(0.95, 1.0, 0.95), uSeason.w * 0.25);
}

vec3 seasonGrass(vec3 g){
  float spots = smoothstep(0.35, 0.65, n2(vW.xz * 0.37 + 21.0));
  g = mix(g, g * ratio(uSpringGreen, uGrassRef), uSeason.x * uSpringMix);
  g = mix(g, g * ratio(uAutumnGrass, uGrassRef), uSeason.z * uAutumnGrassMix * (0.5 + 0.5 * spots));
  g = mix(g, g * ratio(uFrost, uGrassRef), uWet.w * (0.75 + 0.25 * spots));
  if (uSeason.x > 0.0) {
    // Spring meadows: many more flowers, in drifts.
    vec2 fp = vW.xz * 3.1 + 5.7; vec2 fc = floor(fp); vec2 ff = fract(fp) - 0.5;
    float r = h1(fc + 31.0);
    ff -= (vec2(h1(fc + 6.4), h1(fc + 2.2)) - 0.5) * 0.7;
    float drift = smoothstep(0.4, 0.7, n2(vW.xz * 0.27 + 61.0));
    float bloom = lineAA(length(ff), max(0.075, 1.0 / PX)) * step(1.0 - uSeason.x * (0.08 + 0.3 * drift), r);
    g = mix(g, r > 0.97 ? uFlowerB : (r > 0.93 ? uFlowerA : uFlowerC), bloom);
  }
  return g;
}

vec3 seasonWater(vec3 c, float sd, float riv, bool inland, inout float pen){
  // Winter and a grey sky take the summer out of the sea.
  c = mix(c, vec3(lumOf(c)) * vec3(0.9, 0.96, 1.04), uSeason.w * 0.32 + uWet.z * 0.22);
  c *= 1.0 - 0.08 * uSeason.w;
  if (uSnow.w > 0.0) {
    // Ice: ponds and basins freeze over; the sea and the rivers freeze only along a sheltered rim.
    float e = inland ? uSnow.w * 1.6 - 0.6 : uSnow.w * (riv > 0.5 ? 0.32 : 0.36) - sd;
    e += (n2(vW.xz * 2.7) - 0.5) * 0.14 + (n2(vW.xz * 9.0) - 0.5) * 0.04;
    float fw = max(fwidth(e), 1e-4);
    float frozen = smoothstep(-fw, fw, e);
    vec3 ice = uIce * (0.97 + 0.05 * n2(vW.xz * 1.6));
    // Cracks, and settled snow lying on it.
    float cr = abs(fract(vW.x * 0.9 + vW.z * 0.6 + n2(vW.xz * 1.3) * 1.5) - 0.5);
    float crack = lineAA(cr, 0.012) * smoothstep(0.5, 0.7, n2(vW.xz * 0.8 + 3.0)) * fade(0.4);
    ice = mix(ice, uSnowCol, smoothstep(0.35, 0.6, uSnow.x + (n2(vW.xz * 1.9) - 0.5) * 0.5) * 0.85);
    c = mix(c, ice, frozen);
    pen += frozen * crack * 0.25 + (1.0 - smoothstep(0.7, 1.7, abs(e) / fw)) * 0.4;
  }
  if (uWet.y > 0.0) {
    // Rain on the water: little rings that open and fade, each at its own place and moment.
    vec2 p = vW.xz * 2.2; vec2 ci = floor(p); vec2 f = fract(p) - 0.5;
    float r = h1(ci + 7.3);
    f -= (vec2(h1(ci + 1.1), h1(ci + 2.9)) - 0.5) * 0.5;
    float age = fract(uTime * (0.9 + 0.5 * r) + r * 13.0);
    float ring = lineAA(abs(length(f * vec2(1.0, 1.3)) - age * 0.32), 0.022) * (1.0 - age) * step(1.0 - uWet.y * 0.85, h1(ci + floor(uTime * (0.9 + 0.5 * r) + r * 13.0)));
    c = mix(c, uSnowCol, ring * 0.75 * fade(0.3));
  }
  return c;
}

vec3 seasonSurface(vec3 col, vec3 n, float s, int pat, bool top, inout float pen, inout float hatchable, out float snowAmt){
  snowAmt = 0.0;
  float fol = foliageOf();
  bool leafy = fol > 0.5 && fol < 5.5 || pat == 17;
  if (leafy) col = seasonLeaves(col, fol);
  if (pat == 20 && top) {
    // Crops: cut to pale stubble in autumn, the soil showing through in winter.
    col = mix(col, col * vec3(1.12, 1.0, 0.72), uSeason.z * 0.55);
    col = mix(col, col * vec3(0.82, 0.74, 0.66), uSeason.w * 0.6);
  }
  if (pat == 7 || pat == 25 || pat == 24) return col;     // glass, lamps and foam: never wet or snowed on
  vec2 jit = (vec2(n2(vW.xz * 2.3), n2(vW.xz * 2.3 + 9.0)) - 0.5) * 0.09;
  float over = heightOver(vW.xz + jit) - vW.y;
  // Under something (an eave, an arch, an awning, a crown in leaf): no rain and no snow. Crowns and
  // branches are what is over everything else, so they always count as open.
  float open = (leafy || fol > 5.5) ? 1.0 : 1.0 - smoothstep(0.03, 0.16, over);
  if (uWet.x > 0.0) {
    float up = smoothstep(0.2, 0.7, n.y);
    float w = uWet.x * mix(0.3, 1.0, up * open) * (leafy ? 0.45 : 1.0);
    col *= mix(vec3(1.0), uWetTint, w);
    if (top && open > 0.5 && (pat == 5 || pat == 14 || pat == 23 || pat == 0)) {
      // Puddles in the low spots of paving, cobbles and trails: dark, with a pale streak of sky.
      float pd = n2(vW.xz * 0.9 + 17.0) + (n2(vW.xz * 3.7) - 0.5) * 0.18;
      float pfw = max(fwidth(pd), 1e-4);
      float puddle = smoothstep(0.69 - pfw, 0.69 + pfw, pd + uWet.x * 0.06 - 0.06) * smoothstep(0.3, 0.8, uWet.x);
      float sky = smoothstep(0.62, 0.8, fract((vW.x - vW.z) * 1.4 + n2(vW.xz * 2.0) * 0.4));
      col = mix(col, mix(col * vec3(0.62, 0.66, 0.78), uSnowCol * 0.92, sky * 0.45), puddle);
      pen += (1.0 - smoothstep(0.7, 1.7, abs(pd + uWet.x * 0.06 - 0.06 - 0.69) / pfw)) * 0.3 * smoothstep(0.3, 0.8, uWet.x);
      if (uWet.y > 0.0 && puddle > 0.5) {
        vec2 p = vW.xz * 3.0; vec2 ci = floor(p); vec2 f = fract(p) - 0.5;
        float r = h1(ci + 3.3);
        float age = fract(uTime * (1.1 + 0.5 * r) + r * 7.0);
        pen += lineAA(abs(length(f) - age * 0.36), 0.03) * (1.0 - age) * step(0.4, r) * uWet.y * 0.5 * fade(0.3);
      }
    }
  }
  if (uSnow.x > 0.0) {
    // Settled snow. Crowns are lit by tone, not by their true slope: their lit lumps carry it.
    float face = leafy ? smoothstep(0.12, 0.26, n.y) : smoothstep(0.3, 0.72, n.y);
    // Evergreens hold it in clumps on their sunny boughs, green showing between.
    if (fol > 1.5 && fol < 2.5) face *= 0.6;
    if (face > 0.0 && open > 0.0) {
      float corner = smoothstep(0.1, 0.5, texture(tShade, (vW.xz + jit - uMap.xy) * uMap.z).r);
      float eave = 0.0, lip = 0.0;
      if (n.y > 0.3 && n.y < 0.95) {
        vec2 down = normalize(n.xz);
        eave = smoothstep(0.2, 0.5, vW.y - heightOver(vW.xz + down * 0.16));
        // The very edge of a roof keeps a thin strip of its own colour under the snow's lip, so the
        // eave line still draws the house.
        lip = smoothstep(0.25, 0.45, vW.y - heightOver(vW.xz + down * 0.045));
      }
      float drift = n2(vW.xz * 1.1 + vW.y * 0.7) * 0.6 + n2(vW.xz * 4.3 + vW.y * 2.0 + 3.0) * 0.4;
      // Melting: the sunny faces first.
      float sun = uSnow.y * smoothstep(0.85, 1.0, s) * 0.25;
      // Streets and squares are trodden and swept: the paving shows down the middle, the snow banked
      // against the walls and kerbs (the contact shade says where they are) and in a few heaps.
      bool paved = top && (pat == 5 || pat == 14 || pat == 23);
      float swept = paved ? (0.92 + 0.3 * n2(vW.xz * vec2(0.7, 2.3) + 7.0)) * smoothstep(0.15, 0.6, uSnow.x) : 0.0;
      float e = uSnow.x * 1.3 * face * open + (drift - 0.5) * 0.45 + corner * (paved ? 0.62 : 0.22) + eave * 0.18 - sun - swept - lip * 0.7;
      float fw = max(fwidth(e), 1e-4);
      float cov = smoothstep(0.5 - fw, 0.5 + fw, e);
      // Before it lies, a dusting: flecks that thicken.
      vec2 dp = vW.xz * 8.0 + vW.y * 3.0; vec2 dc = floor(dp); vec2 df = fract(dp) - 0.5;
      df -= (vec2(h1(dc + 2.0), h1(dc + 9.0)) - 0.5) * 0.6;
      float dust = lineAA(length(df), 0.16) * step(1.0 - smoothstep(0.0, 0.6, uSnow.x) * 0.8, h1(dc + 5.0)) * face * open * fade(0.12);
      snowAmt = max(cov, dust * 0.85);
      // Swept paving is wet and dark with slush.
      if (paved) col *= mix(vec3(1.0), vec3(0.86, 0.88, 0.94), swept * (1.0 - cov));
      // The paper, toned like any surface but cooler in the shade.
      float st = mix(s, 1.0, 0.55);
      vec3 cool = uSnowShade / max(uSnowCol, vec3(1e-3));
      vec3 sc = uSnowCol * st * mix(vec3(1.0), cool, clamp((1.0 - s) * 2.6, 0.0, 1.0));
      // Form: the drifts rise and fall, their hollows a little cool, and the snow thins to blue at its edge.
      sc *= mix(vec3(1.0), cool, (1.0 - drift) * 0.32 + (1.0 - smoothstep(0.5, 0.75, e)) * 0.35);
      col = mix(col, sc, snowAmt);
      pen *= 1.0 - cov * 0.85;
      // A soft inked edge where the snow ends, and faint drift lines on wide snow.
      pen += (1.0 - smoothstep(0.7, 1.7, abs(e - 0.5) / fw)) * uSnowEdge * face * open;
      pen += lineAA(abs(fract(drift * 4.0 + vW.y) - 0.5), 0.02) * cov * 0.07 * fade(0.25) * step(0.9, n.y);
      hatchable = mix(hatchable, hatchable * 0.7, cov);
    }
  }
  return col;
}
`;var Hc=`
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h1(i), h1(i + vec2(1.0, 0.0)), f.x), mix(h1(i + vec2(0.0, 1.0)), h1(i + vec2(1.0, 1.0)), f.x), f.y); }
`,Gc=`
vec3 toLinear(vec3 c){ return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(vec3(0.04045), c)); }
vec3 toSrgb(vec3 c){ c = max(c, vec3(0.0)); return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(vec3(0.0031308), c)); }
`,Ss=`
precision highp float;
precision highp int;
precision highp sampler2D;

in vec3 position;
in vec4 normal;   // xyz, sway in w
in vec4 color;    // rgb (sRGB), pattern id / 255 in a
in vec2 ink;      // ink id, edge distance * 256
in float slot;    // 0 = fixed; otherwise a row of the slot table

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler2D uSlots;
uniform sampler2D uWind;
uniform float uTime;
uniform float uSway;
uniform float uZStep;     // the coplanar tie-break: one level, in clip-space depth
uniform vec3 uZOrigin;    // depth, worked out near the numbers it works on: the camera's target ...
uniform vec3 uZAxis;      // ... and the way it looks, over half the depth range
uniform float uBulbCss;   // Seasons: CSS pixels per world unit, for the bulbs' least size
#ifdef PERSP
uniform float uFocal;     // fly mode: CSS pixels per world unit at a distance of one
#endif

out vec3 vW;
out vec3 vN;
out vec3 vVN;
out vec3 vCol;
out float vEdge;
flat out vec4 vParams;
flat out float vPat;
flat out vec2 vId;
flat out vec3 vOrigin;   // the slot's origin in the world (a glow centre)
flat out float vCut;     // EDGECUT: 1 if this is cut off at the edge of the map (2: and its cross-section filled)
#ifdef PERSP
// Fly mode: the distance along the view (uZOrigin is the eye, uZAxis the unit forward), interpolated
// exactly (it is affine in the world) and written as the fragment's depth; and the tie-break level.
out float vLin;
flat out float vTie;
#endif

${y0}
${Gc}

void main(){
  vec3 p = position;
  vec3 n = normal.xyz;
  vec4 params = vec4(1.0, 0.0, 0.0, 0.0);
  vOrigin = vec3(0.0);
  int s = int(slot + 0.5);
  if (s > 0) {
    ivec2 at = ivec2((s & 63) * 4, s >> 6);
    vec4 r0 = texelFetch(uSlots, at, 0);
    vec4 r1 = texelFetch(uSlots, at + ivec2(1, 0), 0);
    vec4 r2 = texelFetch(uSlots, at + ivec2(2, 0), 0);
    params = texelFetch(uSlots, at + ivec2(3, 0), 0);
    vOrigin = vec3(r0.w, r1.w, r2.w);
    p = vec3(dot(r0.xyz, position) + r0.w, dot(r1.xyz, position) + r1.w, dot(r2.xyz, position) + r2.w);
    n = vec3(dot(r0.xyz, n), dot(r1.xyz, n), dot(r2.xyz, n));
  }
  float pat = color.a * 255.0;
  // The AIRBORNE bit (src/gen/airborne.ts) only matters to the grounding picture.
  bool aloft = pat > 127.5;
  if (aloft) pat -= 128.0;
  // The edge of the map is a wall things pass through (EDGECUT, the movers): anything that moves on the
  // water is cut off there; things in the air only when their instance asks (params.w < 0: escort gulls),
  // and an instance with params.w < -1.5 (a ship crossing the edge) has its cross-section filled.
  vCut = s > 0 && (!aloft || params.w < -0.5) ? (params.w < -1.5 ? 2.0 : 1.0) : 0.0;
#if defined(CAP)
  if (vCut < 1.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#endif
  // Three passes share this shader and each draws its own triangles: the page (everything solid),
  // OVERLAY (light beams and mist) and GHOST (the preview: slots whose glow is negative).
  bool beam = abs(pat - 27.0) < 0.5 || abs(pat - 28.0) < 0.5;
  bool ghost = params.x < -0.5;
#if defined(GHOST)
  if (!ghost || beam) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#elif defined(OVERLAY)
  if (!beam || ghost) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#else
  if (beam || ghost) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
#endif
  float len = length(n);
  n = len > 0.0 ? n / len : vec3(0.0, 1.0, 0.0);

#ifdef BARE
  vRest = p;   // Seasons: where the point is at rest, for the falling leaves' dissolve
#endif
  // Seasons: a festival bulb (edge 207, src/gen/foliage.ts) never draws smaller than a couple of pixels.
#ifdef PERSP
  // (Fly mode: the scale of the page at the bulb's own distance from the eye.)
  float bulbCss = uFocal / max(dot(p - uZOrigin, uZAxis), 1e-3);
#else
  float bulbCss = uBulbCss;
#endif
  if (abs(ink.y / 256.0 - 207.0) < 0.5) p += n * max(0.0, 2.2 / max(bulbCss, 1.0) - 0.04);
  // Wind: the same field every behaviour samples, so a gust crosses baked trees and moving flags together.
  float sway = max(normal.w, 0.0);
  if (sway > 0.0) {
    vec2 w = (textureLod(uWind, (p.xz + 8.0) / 64.0, 0.0).rg * 2.0 - 1.0) * 1.25;
    float st = length(w);
    // A fixed rate: a rate that followed the strength would spin the phase (uTime is large) and make
    // everything shiver as a gust arrived, instead of leaning into it.
    float ph = uTime * 2.1 + p.x * 0.9 + p.z * 1.3 + params.y;
    vec2 d = w * (0.55 + 0.45 * sin(ph)) + vec2(-w.y, w.x) * 0.25 * sin(ph * 1.7 + 1.3);
    p.xz += d * sway * uSway;
    p.y -= st * sway * uSway * 0.15 * (0.5 + 0.5 * sin(ph));
  }

  vW = p;
  vN = n;
  vVN = mat3(viewMatrix) * n;
  vCol = pat == 42.0 ? color.rgb : toLinear(color.rgb);
  vEdge = ink.y / 256.0;
  vParams = params;
  vPat = pat;
  float id = ink.x;
  vId = vec2(floor(id / 256.0), mod(id, 256.0)) / 255.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
#ifdef PERSP
  vLin = dot(p - uZOrigin, uZAxis);
  vTie = floor(fract(id * 0.6180339) * 24.0);
#ifdef REVZ
  // A reversed depth buffer in floating point (index.ts): depth is relatively as fine near as far,
  // and the coplanar tie-break is relative too: each ink id a few float steps nearer the eye.
  gl_Position.z += vTie * uZStep * gl_Position.z;
#endif
  return;
#endif
  // The same depth as the matrices give (the camera is orthographic), but measured from the target
  // rather than from the eye 200 units away, where a float's rounding is a whole step of the depth
  // buffer: two surfaces in one plane then come out equal, not a step apart one way or the other.
  gl_Position.z = dot(p - uZOrigin, uZAxis) * gl_Position.w;
  // Two surfaces in the same plane (a coping flush with a wall top, a floor laid on a terrace) would
  // otherwise trade pixels as the view turns, and where their ink ids differ every traded pixel draws
  // a seam: a scribble that flickers over the face. Each ink id is nudged toward the eye by its own
  // few depth steps (index.ts, Z_STEP), so one of the two always wins, whichever way the camera looks.
  gl_Position.z -= floor(fract(id * 0.6180339) * 24.0) * uZStep * gl_Position.w;
}
`,Wc=`
precision highp float;
precision highp int;
precision highp sampler2D;

in vec3 vW;
in vec3 vN;
in vec3 vVN;
in vec3 vCol;
in float vEdge;
flat in vec4 vParams;
flat in float vPat;
flat in vec2 vId;
flat in vec3 vOrigin;
flat in float vCut;
#ifdef PERSP
in float vLin;
flat in float vTie;
uniform float uFocal;     // CSS pixels per world unit at a distance of one
uniform vec2 uClip;       // near, far
uniform float uZStep;
uniform vec3 uZOrigin;    // the eye
#endif

uniform vec3 uLight;
uniform float uSlab;      // the slab's corner radius: the map's edge is a rounded square
uniform float uTime;
uniform float uPx;        // device pixels per world unit in the render target
uniform float uCss;       // CSS pixels per world unit
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform float uPencil;
uniform float uHatch;
uniform float uHatchSpacing;
uniform float uGlow;      // 0 by day to 1 at night
// Palette colours the patterns need (linear).
uniform vec3 uInk;
uniform vec3 uSand;
uniform vec3 uDirt;
uniform vec3 uSea;
uniform vec3 uSeaDeep;
uniform vec3 uShallow;
uniform vec3 uFoam;
uniform vec4 uShores;
uniform sampler2D uDisplays;
uniform float uIsletWave;
uniform vec3 uSeaKeep;    // multiplies the sea: undoes most of a warm tint's pull toward grey
uniform float uSeaY;      // the waterline
uniform vec3 uWhite;
uniform vec3 uTimber;
uniform vec3 uLamp;
uniform vec3 uFlowerA;
uniform vec3 uFlowerB;
uniform vec3 uFlowerC;
// Grounding (shaders/ground.ts): the town's heights seen from above, and the shade baked from them.
uniform sampler2D tHeight;
uniform sampler2D tShade;
uniform vec4 uMap;        // x0, z0, 1 / size, top
uniform float uMapRange;
uniform float uGround;    // strength of the whole effect
uniform float uSlope;     // how steeply the light falls: lower is a longer cast shadow
uniform float uCast;      // strength of the cast shadow

#if defined(OVERLAY) || defined(GHOST)
uniform sampler2D tDepth;
uniform vec2 uCanvas;
uniform vec3 uStar;
uniform vec3 uMagic;
uniform vec3 uRed;
uniform vec3 uTint;
uniform vec3 uLift;
#endif
#ifdef OVERLAY
out vec4 oColor;
#else
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
#endif

${Hc}
${Gc}

// The scale of the page at this fragment. The orbit camera has one for the whole picture; the fly
// camera's falls off with distance, so patterns, hatching and fading follow each surface's own size on screen.
#ifdef PERSP
float cssNow = 1.0;
float pxNow = 1.0;
#define CSS cssNow
#define PX pxNow
#else
#define CSS uCss
#define PX uPx
#endif

float heightOver(vec2 xz){ return uMap.w - texture(tHeight, (xz - uMap.xy) * uMap.z).x * uMapRange; }

// How much this point is grounded: 0 open, toward 1 in the deepest contact shade. The lookups are
// nudged by a slow noise, so the edge of the shade wanders like a pencilled one instead of being ruled.
float grounding(vec3 n){
  if (uGround <= 0.0) return 0.0;
  vec2 xz = vW.xz + (vec2(n2(vW.xz * 2.3), n2(vW.xz * 2.3 + 9.0)) - 0.5) * 0.09;
  if (n.y > 0.5) {
    vec4 sh = texture(tShade, (xz - uMap.xy) * uMap.z);
    float contact = smoothstep(0.06, 0.45, sh.r) * 0.72;
    float thrown = smoothstep(uSlope - 0.1, uSlope + 0.1, sh.g * 3.0) * uCast;
    float cover = smoothstep(0.22, 0.5, heightOver(xz) - vW.y) * 0.8;       // under a crown, an arch, a deck
    return max(max(contact, thrown), cover);
  }
  if (abs(n.y) < 0.5 && length(n.xz) > 0.1) {
    vec2 away = normalize(n.xz);
    float up = vW.y - heightOver(xz + away * 0.27);                          // height above the ground at the wall's foot
    float foot = (1.0 - smoothstep(0.0, 0.26, up)) * step(-0.04, up) * 0.7;
    float under = heightOver(vW.xz + away * 0.05) - vW.y;                    // just under an eave or a ledge
    float eave = (1.0 - smoothstep(0.02, 0.2, under)) * step(0.025, under) * 0.7;
    return max(foot, eave);
  }
  return 0.0;
}

// One layer of pencil strokes on a surface. p is a position in the surface's own plane (world
// units) and dir the direction the strokes run in that plane, so the strokes belong to the surface
// and do not slide over it when the view moves. Their spacing on the page still stays near
// uHatchSpacing at every zoom: each time the zoom doubles the spacing halves, and the new strokes
// fade in between the old ones, which stay exactly where they were.
float hatchLayer(vec2 p, vec2 dir, float seed){
  float lod = log2(max(CSS, 1.0) / 32.0);
  float o = floor(lod), fr = lod - o, scr = exp2(fr);
  vec2 q = p * (32.0 * exp2(o) / uHatchSpacing);          // in stroke spacings
  float hv = dot(q, vec2(-dir.y, dir.x)) + (mix(n2(q * 0.16 + seed), n2(q * 0.32 + seed), fr) - 0.5) * 1.1 / scr;
  float ha = dot(q, dir);
  float d = abs(fract(hv) - 0.5);
  float stroke = 1.0 - smoothstep(0.14 / scr, 0.36 / scr, d);
  float between = (1.0 - smoothstep(0.14 / scr, 0.36 / scr, 0.5 - d)) * smoothstep(0.1, 0.9, fr);
  // The pencil lifts here and there: patches of strokes, not a ruled screen.
  float lifted = mix(n2(vec2(hv * 0.9 + seed, ha * 0.2)), n2(vec2(hv * 1.8 + seed, ha * 0.4)), fr);
  return max(stroke, between) * smoothstep(0.3, 0.62, lifted);
}

// One layer of wave marks on the water: a short dash along r (level on the page) in a cell of the
// water C wide in the world, its centre moved by up to j. Only the cell the point is in is read: a
// dash reaches no more than its taper's length past the cell (one cell is a quarter of the cost of
// four, over the whole sea).
float waveMarks(vec2 p, vec2 r, float C, float j, float seed, float lenA, float lenB, float taper,
                float wFreq, float wAmp, float wSpeed, float lifeSpeed, float keep, float w, float fw){
  vec2 id = floor(p / C);
  float rr = h1(id + seed);
  if (rr < keep) return 0.0;
  vec2 d = p - (id + 0.5) * C - (vec2(h1(id + seed + 1.7), h1(id + seed + 5.3)) - 0.5) * 2.0 * j;
  vec2 lp = vec2(dot(d, r), dot(d, vec2(-r.y, r.x)));
  float len = lenA + rr * lenB;
  float wav = sin(lp.x * wFreq + rr * 6.0 + uTime * wSpeed) * wAmp;
  float life = 0.5 + 0.5 * sin(uTime * lifeSpeed + rr * 40.0);
  return (1.0 - smoothstep(w - fw, w + fw, abs(lp.y - wav))) * smoothstep(len, len - taper, abs(lp.x)) * smoothstep(0.25, 0.7, life);
}

float lineAA(float d, float w){ float fw = fwidth(d) * 1.2; return 1.0 - smoothstep(w - fw, w + fw, d); }
float fadeAt(float period);

// Earth: speckles and strata. Returns the toned colour; the pencil marks come back in pen.
vec3 earthLook(vec3 c, out float pen){
  vec2 p = vec2(vW.x + vW.z, vW.y) * vec2(5.0, 7.0); vec2 ci = floor(p); vec2 f = fract(p) - 0.5;
  float r = h1(ci);
  pen = lineAA(length(f - (vec2(h1(ci + 2.0), h1(ci + 9.0)) - 0.5) * 0.6), 0.07) * step(0.62, r) * 0.35 * fadeAt(0.14);
  pen += lineAA(abs(fract(vW.y * 2.2 + sin((vW.x + vW.z) * 1.3) * 0.08) - 0.5), 0.012) * 0.25;
  return c * (0.97 + 0.06 * n2(vec2(vW.x + vW.z, vW.y * 3.0)));
}

// Rock. Everything is a function of the world position alone (no "along the wall" coordinate), so
// beds and cracks carry on unbroken round the curve of a cliff.
vec3 rockLook(vec3 c, bool top, out float pen){
  if (top) {
    // a flat of bare rock: blotchy, with a few wandering cracks
    vec2 p = vW.xz;
    c *= 0.95 + 0.1 * n2(p * 1.3);
    float v = abs(fract(p.x * 0.7 + p.y * 0.45 + n2(p * 0.9) * 1.4) - 0.5);
    pen = lineAA(v, 0.012) * smoothstep(0.45, 0.7, n2(p * 0.5 + 7.0)) * 0.3 * fadeAt(0.5);
    return c;
  }
  // Beds: tilted a few degrees, sagging a little, each of its own thickness and tone.
  float bed = vW.y * 2.2 + vW.x * 0.15 + vW.z * 0.1 + 0.4 * n2(vec2(vW.x + vW.z * 0.7, vW.y * 0.6) * 0.5);
  bed += 0.5 * n2(vec2(bed * 0.85, 3.7));
  float row = floor(bed), f = fract(bed);
  c *= 0.925 + 0.12 * h1(vec2(row, 5.0));
  c *= 1.0 - 0.06 * smoothstep(0.7, 1.0, f);                       // each bed darkens toward its underside
  c *= 0.97 + 0.06 * n2(vec2(vW.x * 0.8 + vW.z, vW.y * 2.0) * 1.6);
  float ax = vW.x * 0.83 + vW.z * 0.61;                            // runs along any face
  float lifted = smoothstep(0.3, 0.5, n2(vec2(ax * 0.9 + row * 3.1, row * 1.7)));   // the pencil lifts along a bed line
  float line = lineAA(0.5 - abs(f - 0.5), 0.02) * lifted;
  // Cracks: three or four to a face, each wandering down part of it.
  float cx = ax * 0.72;
  float ci = floor(cx), cr = h1(vec2(ci, 9.0));
  float wob = (n2(vec2(vW.y * 1.6 + ci * 5.0, ci)) - 0.5) * 0.34 + (n2(vec2(vW.y * 6.0, ci * 3.0)) - 0.5) * 0.07 + (cr - 0.5) * 0.3;
  float d = abs(fract(cx) - 0.5 - wob) / 0.72;
  float fwc = fwidth(cx) / 0.72 * 1.2 + 1e-4;                      // from the unbroken coordinate: no hairline between cells
  float reach = smoothstep(0.34, 0.52, n2(vec2(ci * 7.0, vW.y * 0.5 + cr * 9.0)));
  float crack = (1.0 - smoothstep(0.017 - fwc, 0.017 + fwc, d)) * step(0.28, cr) * reach;
  // and a short scratch here and there off a bed line
  vec2 sp = vec2(ax * 2.3, bed * 1.0); vec2 si = floor(sp); vec2 sf = fract(sp) - 0.5;
  float scratch = lineAA(abs(sf.x * 0.5 + sf.y * 0.25), 0.02) * step(abs(sf.y), 0.32) * step(0.8, h1(si + 3.0));
  pen = max(max(line * 0.4, crack * 0.5), scratch * 0.26 * fadeAt(0.3)) * fadeAt(0.25);
  return c;
}
float band(float d, float w){ float fw = fwidth(d) * 1.2; return 1.0 - smoothstep(w - fw, w + fw, abs(d)); }
// Marks whose period shrinks to a couple of pixels fade out instead of turning to noise.
float fade(float period){ return clamp((period * PX - 2.5) / 4.0, 0.0, 1.0); }
float fadeAt(float period){ return fade(period); }

// The stepped tone for a normal: 1 lit, down to 0.66 facing away.
float toneOf(vec3 n){
  float d = dot(n, uLight);
  return d > 0.75 ? 1.0 : (d > 0.35 ? 0.9 : (d > -0.1 ? 0.79 : (d > -0.42 ? 0.71 : 0.66)));
}
vec3 shade(vec3 c, float s){
  // Shadows drift slightly cool and violet rather than just darker: it reads as paint, not plastic.
  return c * s * mix(vec3(1.0), vec3(0.93, 0.92, 1.06), (1.0 - s) * 3.0);
}
${b0}

/** Signed distance from the map's edge (a rounded square 48 across): negative inside, positive beyond. */
float mapEdge(vec2 p) {
  vec2 q = abs(p - vec2(24.0)) - vec2(24.0 - uSlab);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uSlab;
}

void main(){
#ifdef PERSP
  cssNow = uFocal / max(vLin, 1e-3);
  pxNow = cssNow * uPx;   // uPx is the target's device pixels per CSS pixel here
#ifndef REVZ
  // Without a reversed float depth buffer (no EXT_clip_control): depth is the distance along the view,
  // straight, written here, so the near plane can sit at arm's length without costing the far town its
  // precision; the coplanar tie-break is the orbit camera's. It costs the early depth test.
  float lin01 = (vLin - uClip.x) / (uClip.y - uClip.x);
  gl_FragDepth = clamp(lin01 - vTie * uZStep * 0.5, 0.0, 1.0);
#endif
#ifdef NEAR_FADE
  // Things that move (people, birds) are gone when within arm's length, so nobody flies through the
  // flyer's face. They go over a few centimetres (a quick stipple as they cross the line, never a
  // standing one). uZOrigin is the eye; vOrigin the thing's own origin.
  {
    float away = length(vOrigin.xz - uZOrigin.xz);
    float keep = smoothstep(0.27, 0.31, away) + step(0.9, abs(vOrigin.y + 0.25 - uZOrigin.y));
    vec2 q = floor(gl_FragCoord.xy);
    float dither = fract(dot(q, vec2(0.7548777, 0.5698403)));
    if (keep < 1.0 && dither > keep) discard;
  }
#endif
#endif
#if defined(EDGECUT)
  // The edge of the map is a wall: what crosses it is cut off there, bow first, and shown again bow first.
  if (vCut > 0.5 && mapEdge(vW.xz) > 0.0) discard;
  // And the sea is a floor they pass through: nothing that moves on the water is drawn below its surface
  // (the sea is opaque, so this hides nothing that could be seen; but a ship going down, a capsized boat or a
  // wreck sinking near the slab's edge would otherwise show through it and hang under the map).
  if (vCut > 0.5 && vW.y < uSeaY - 0.015) discard;
#endif
#if defined(CAP)
  // The cut face of a ship crossing the edge: its back faces, seen through the cut, drawn as a flat dark
  // section, with its own ink id so the pen draws a line round the cut.
  oColor = vec4(toSrgb(mix(vCol * 0.32, uInk, 0.35)), 0.0);
  oId = vec4(0.5, 0.5, vId.y, 1.0 - vId.x);
  return;
#endif
  vec3 n = normalize(vN);
  int pat = int(vPat + 0.5);
  float s = toneOf(n);
  bool top = n.y > 0.9;
  bool side = abs(n.y) < 0.5;
  // The horizontal direction along this face, and the coordinate along it.
  vec2 tang = length(n.xz) > 0.05 ? normalize(vec2(-n.z, n.x)) : vec2(1.0, 0.0);
  float along = abs(n.x) > abs(n.z) ? vW.z : vW.x;
  if (!side && !top) along = dot(vW.xz, tang);
  vec2 wall = vec2(along, vW.y);

  vec3 base = vCol;
  float pen = 0.0;      // pencil mark, drawn toward the ink colour
  float glow = 0.0;     // self-lit amount, kept out of the night grade
  float hatchable = 1.0;
  vec3 col;

#if defined(OVERLAY)
  // A shaft of light, drawn over the finished page: edge runs 0 at the source to 1 at the tip.
#if defined(PERSP) && defined(REVZ)
  // (Relative: a thousandth of the distance, the orbit camera's allowance at about ten units.)
  if (gl_FragCoord.z < texture(tDepth, gl_FragCoord.xy / uCanvas).x * 0.999) discard;
#elif defined(PERSP)
  if (lin01 > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
#else
  if (gl_FragCoord.z > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
  // A soft patch lying flat (a cloud's shadow, param d below) leaves no depth behind. Two clouds' shadows
  // lie in one plane, and where they cross each would otherwise hide the other wherever its own triangles
  // (a fan of twenty) round a hair nearer: a dark star of streaks over the sea that flickers as they drift.
  // Written as the far plane it passes the overlay's depth test wherever nothing nearer has been drawn,
  // as before, and never stops another from drawing. Puffs and beams keep their depth.
  gl_FragDepth = pat == 28 && vParams.w > 0.0 ? 1.0 : gl_FragCoord.z;
#endif
  vec3 vn = normalize(vVN);
  if (pat == 28) {
    // Mist (smoke, cloud): a watercolour wash, thick where the puff faces you and thinning to
    // nothing at its rim, so it has no edge to ink; a slow grain breaks it up like pigment on paper.
    // Graded like the page (it is drawn after the grade). Param a is its opacity.
#ifdef PERSP
    // Fly mode: the page's own pixels (the scale of the page changes across a puff seen in perspective).
    vec2 spx = gl_FragCoord.xy / uPx;
#else
    vec2 spx = vec2(dot(vW, uCamRight), dot(vW, uCamUp)) * CSS;
#endif
    float face = smoothstep(0.0, 0.5, abs(vn.z));
    // Param d > 0: a soft round patch lying flat (a cloud's shadow), d its radius in world units.
    // It has no flat middle: it fades from its centre all the way out, so it reads as a passing shade.
    if (vParams.w > 0.0) face = 1.0 - smoothstep(0.0, 1.0, length(vW.xz - vOrigin.xz) / vParams.w);
#ifdef PERSP
    // In perspective a cloud's shadow is what it is, a sheet hanging in the air (from below a dark
    // shape in the sky, from above a smudge floating over the town): it is not drawn.
    if (vParams.w > 0.0) discard;
#endif
    float grain = 0.8 + 0.2 * n2(spx * 0.09 + vParams.y * 17.0) + 0.1 * (n2(spx * 0.33) - 0.5);
    float a = clamp(max(vParams.x, 0.0) * face * grain, 0.0, 1.0);
    vec3 c = toSrgb(base) * uTint + uLift;
    // A cloud's shadow darkens what it falls on and cools it a little, keeping each surface's own
    // colour (warm stone stays warm stone): nearly black, so the wash scales the page down rather
    // than mixing grey into it.
    if (vParams.w > 0.0) c = toSrgb(base) * uTint * 0.18;
    // Param c > 0.5: a cloud, whose wash is edged with a soft graphite line where it thins.
    if (vParams.z > 0.5 && vParams.w <= 0.0) {
      float rim = smoothstep(0.04, 0.16, face) * (1.0 - smoothstep(0.18, 0.42, face));
      float line = rim * (0.55 + 0.45 * n2(spx * 0.05 + 3.0));
      c = mix(c, toSrgb(uInk) * uTint, line * 0.55);
      a = max(a, line * 0.5 * max(vParams.x, 0.0) * 1.6);
    }
    oColor = vec4(c * a, a);
  } else if (vParams.w < -0.5) {
    // A tractor beam (the UFO, param d = -1): a wash of turquoise light painted over the finished page,
    // ink and all, as the mist is (no pen line of its own, the paper's grain through it). Its vertex colour
    // is not a colour but where the fragment is: param c < 0.5, the beam, a flat shape the UFO turns to
    // face the camera, r across it (0 one edge, 1 the other) and g down it (0 at the hatch, 1 at the
    // ground); param c >= 0.5, the pool of light on the ground, r out from its middle (1 at its outer
    // edge). Param a is how far on it is, b the phase of the bands travelling along it; c 0.25 leaves
    // the sparkles out (a weak device). By day a pale, see-through wash that also lifts what is under
    // it (the town's ink turns a pale turquoise line, not black); at night it glows and lights the page.
#ifdef PERSP
    vec2 spx = gl_FragCoord.xy / uPx;
#else
    vec2 spx = vec2(dot(vW, uCamRight), dot(vW, uCamUp)) * CSS;
#endif
    float grain = 0.8 + 0.2 * n2(spx * 0.09) + 0.12 * (n2(spx * 0.31) - 0.5);
    vec3 tint = vec3(0.13, 0.8, 0.78), pale = vec3(0.78, 1.0, 0.97);
    float m = clamp(vParams.x, 0.0, 1.0);
    float a, lift, add;
    vec3 c;
    if (vParams.z < 0.5) {
      float u = vCol.r * 2.0 - 1.0, g = clamp(vCol.g, 0.0, 1.0);
      // Its edges drawn by hand: they waver a little down their length (and drift slowly).
      float wob = 0.09 * (n2(vec2(spx.y * 0.035, uTime * 0.35)) - 0.5) + 0.05 * (n2(vec2(spx.y * 0.11, 7.0 + u)) - 0.5);
      float x = abs(u) / 0.86 + wob;
      float body = 1.0 - smoothstep(0.7, 1.0, x);
      // Brighter soft walls (you look through more of it there) and a soft core.
      float walls = smoothstep(0.35, 0.85, x) * body;
      float core = exp(-x * x * 5.0);
      // Strong under the hatch, thinning toward the ground; melting into the pool at its foot.
      float along = mix(1.0, 0.52, smoothstep(0.0, 1.0, g)) * (1.0 - 0.6 * smoothstep(0.86, 1.0, g));
      // Bands of slightly deeper turquoise travelling along it, curved like rings seen from above.
      float gg = fract(g * 4.0 + vParams.y + 0.05 * sqrt(max(0.0, 1.0 - u * u)));
      float band = smoothstep(0.0, 0.05, gg) * (1.0 - smoothstep(0.06, 0.2, gg)) * body;
      float wash = body * along * (0.55 + 0.25 * core + 0.35 * walls);
      // A little more body than at first (Derek, 2026-11-25: "slightly more opaque, it's a bit thin").
      a = m * grain * (wash * 0.66 + band * 0.14);
      c = mix(pale, tint, 0.72 + 0.25 * band + 0.03 * walls);
      lift = m * wash * 0.1;
      add = m * wash * (0.04 + 0.5 * uGlow) * grain;
      // Sparkles: small soft glints rising in it (page pixels, so the same size at every zoom).
      if (vParams.z < 0.1) {
        vec2 q = vec2(spx.x, spx.y - uTime * 26.0) / 13.0;
        vec2 cell = floor(q), f = fract(q) - 0.5;
        float h = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);
        vec2 at = vec2(fract(h * 7.13), fract(h * 3.71)) - 0.5;
        float d = length(f - at * 0.6) * 13.0;
        float tw = 0.5 + 0.5 * sin(uTime * 6.0 + h * 40.0);
        add += m * body * along * step(0.72, h) * (1.0 - smoothstep(0.4, 1.8, d)) * tw * (0.5 + 0.6 * uGlow);
      }
    } else {
      // The pool: a soft glow fading out from its middle, a pale soft rim (pulsing a little) where the
      // beam's foot meets the ground, the whole edge wavering by hand.
      float r = clamp(vCol.r, 0.0, 1.0) * 1.6 + 0.07 * (n2(spx * 0.045 + 5.0) - 0.5);
      float glow = 1.0 - smoothstep(0.15, 1.35, r);
      float ring = exp(-pow((r - 1.0 - 0.04 * sin(uTime * 7.0)) / 0.09, 2.0));
      a = m * grain * (0.38 * glow + 0.18 * ring);
      c = mix(tint, pale, 0.45 + 0.5 * ring);
      lift = m * (0.12 * glow + 0.12 * ring);
      add = m * (glow * 0.7 + ring * 0.5) * (0.03 + 0.55 * uGlow);
    }
    a = clamp(a, 0.0, 0.7);
    oColor = vec4(c * a + pale * lift + tint * add + vec3(add * 0.35), a);
  } else {
    // A shaft of light. Seen end on (pointing at you) its walls are edge-on: it fades away there,
    // instead of laying a flat sheet of light over the lighthouse it comes out of.
    float side = smoothstep(0.15, 0.55, abs(vn.z));
    {
      // Turned toward you, the shaft runs down over the tower it stands on: there it fades in only
      // well clear of the lantern on the page. Seen across, it starts at the lamp.
      vec3 off = vW - vOrigin;
      float onPage = length(vec2(dot(off, uCamRight), dot(off, uCamUp)));
      float across = onPage / max(length(off), 1e-3);
      side *= mix(smoothstep(0.2, 4.5, onPage), 1.0, smoothstep(0.62, 0.95, across));
    }
    float a = pow(clamp(1.0 - vEdge, 0.0, 1.0), 1.4) * (0.10 + 0.42 * uGlow) * max(vParams.x, 0.0) * side;
    oColor = vec4(uStar * a, 0.0);
  }
#elif defined(GHOST)
  // The ghost preview, into a buffer of its own (colour with its opacity, and normal + ink id), which
  // the ghost composite then outlines in pencil. Anything hidden behind the finished drawing is left out.
  if (gl_FragCoord.z > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
  vec2 spx = vec2(dot(vW, uCamRight), dot(vW, uCamUp)) * CSS;
  vec4 fill;
  float hatch = smoothstep(0.28, 0.5, abs(fract((spx.x - spx.y) / 5.0 + n2(spx * 0.05) * 0.6) - 0.5));
  if (vParams.z > 3.5) {            // what the Erase tool would take: a red wash in loose strokes
    fill = vec4(mix(uRed, vec3(1.0), 0.2), 0.3 + 0.3 * hatch);
  } else if (vParams.z > 2.5) {     // grounding: the footprint's corner brackets and the plumb line, in pencil
    fill = vec4(uInk, 0.28);
  } else if (vParams.z > 1.5) {     // an illegal target
    fill = vec4(uRed, 0.88);
  } else if (vParams.z > 0.5) {     // an Auto neighbour that would change: a travelling glint
    float g = smoothstep(0.7, 1.0, sin((spx.x + spx.y) * 0.07 - uTime * 5.0));
    fill = vec4(mix(uMagic, vec3(1.0), g * 0.6), 0.16 + 0.4 * g);
  } else {
    // The piece itself as a wash of its own colours, thinned with white and laid in loose strokes.
    vec3 g = mix(toSrgb(shade(base, s)), vec3(1.0), 0.42);
    float strokes = smoothstep(0.28, 0.5, abs(fract((spx.x - spx.y) / 6.0 + n2(spx * 0.05) * 0.6) - 0.5));
    fill = vec4(g, 0.3 + 0.24 * strokes);
  }
  oColor = fill;
  oId = vec4(normalize(vVN).xy * 0.5 + 0.5, vId);
#else
#ifdef BARE
  if (bareCut()) discard;   // Seasons: a broadleaf losing its leaves
#endif

  if (pat == 41) {
    float tile = floor(vEdge + 0.5);
    vec2 grid = vec2(2.0, float(textureSize(uDisplays, 0).y) * 2.0 / float(textureSize(uDisplays, 0).x));
    vec2 origin = vec2(mod(tile, grid.x), grid.y - 1.0 - floor(tile / grid.x));
    // Keep the filter footprint inside its tile even on foreshortened signs.
    // Use the original gradients so clamping the border cannot sharpen the mip level.
    vec2 dx = dFdx(vCol.rg), dy = dFdy(vCol.rg);
    vec2 inset = clamp(abs(dx) + abs(dy), vec2(0.001), vec2(0.5));
    vec2 uv = (origin + clamp(vCol.rg, inset, 1.0 - inset)) / grid;
    vec4 photo = textureGrad(uDisplays, uv, dx / grid, dy / grid);
    if (photo.a < 0.5) discard;
    col = photo.rgb;
  } else if ((pat == 11 || pat == 40 || pat == 42) && top) {
    // \u2500\u2500 water: flat colour, deeper patches, a pale shallow band, little wave marks, foam at the shore.
    //    Pattern 40 is river water (src/gen/terrain): the vertex colour carries how much river it is (r,
    //    0 out at sea to 1 in the channel) and the way it flows (g, b), not a colour.
    hatchable = 0.0;
    float riv = 0.0;
    vec2 flow = vec2(1.0, 0.0);
    if (pat == 40) {
      vec3 raw = pow(max(vCol, vec3(0.0)), vec3(1.0 / 2.2));
      riv = clamp(raw.r, 0.0, 1.0);
      vec2 fd = raw.gb * 2.0 - 1.0;
      flow = length(fd) > 0.08 ? normalize(fd) : vec2(1.0, 0.0);
    }
    float inRiver = smoothstep(0.55, 0.95, riv);   // the channel itself
    float fan = riv * (1.0 - inRiver);              // the shallows off the mouth
    vec3 c = uSea;
    float m = n2(vW.xz * 0.32 + vec2(uTime * 0.03, 0.0));
    c = mix(c, uSeaDeep, smoothstep(0.5, 0.8, m) * 0.45);
    // A river is a touch greener and deeper than the sea, with a darker thread down the middle.
    c = mix(c, uSeaDeep * vec3(0.66, 0.9, 0.76), inRiver * 0.85);
    float reveal = 1.0;
    if (pat == 42) {
      reveal = mix(mix(uShores.x,uShores.y,vCol.g),mix(uShores.z,uShores.w,vCol.g),vCol.b);
      float smallShore = smoothstep(0.0,0.5,vCol.r);
      float islet = smoothstep(0.0,2.4,uIsletWave-round(vCol.b*255.0));
      reveal = mix(reveal,islet,smallShore);
      reveal = mix(reveal,1.0,smoothstep(0.51,1.0,vCol.r));
    }
    float coast = mix(9.0, vEdge, reveal);
    float sd = coast + (n2(vW.xz * 2.3 + uTime * 0.05) - 0.5) * 0.09;
    // Round the island the water pales in two steps, like the contours of a chart: a wide lazy
    // shelf with a pencilled edge, then the pale shallows at the shore itself. Not in a river.
    float sd2 = coast + (n2(vW.xz * 0.8 + 4.0) - 0.5) * 0.6 + (n2(vW.xz * 3.1) - 0.5) * 0.1;
    float fw2 = max(fwidth(sd2), 1e-4);
    float chart = 1.0 - inRiver;
    c = mix(c, uShallow, (1.0 - smoothstep(1.3 - fw2, 1.3 + fw2, sd2)) * 0.3 * chart);
    c = mix(c, uSeaDeep, (1.0 - smoothstep(0.5, 1.5, abs(sd2 - 1.3) / fw2)) * 0.55 * step(coast, 3.0) * chart);
    // The pale shallows: a narrow band along a river's banks, a fan of them off its mouth.
    c = mix(c, uShallow, (1.0 - smoothstep(0.0, mix(0.62, 0.2, inRiver), sd)) * 0.7);
    c = mix(c, uShallow, fan * 0.45 * (0.8 + 0.2 * n2(vW.xz * 1.4)));
    c *= uSeaKeep;       // the sea keeps its blue through a warm dusk (index.ts)
    // Wave marks lie level on the page whichever way the island is turned, each at its own place on
    // the water (waveMarks), so turning the view turns no mark out of its place.
    vec2 r2 = normalize(uCamRight.xz);
    float fwq = fwidth(dot(vW.xz, vec2(-r2.y, r2.x))) * 1.2;   // from the unbroken coordinate: no hairline between cells
    float open = smoothstep(0.25, 0.5, sd) * (1.0 - inRiver);
    // Each layer is read only where it shows: near the shore neither, and at most zooms only one.
    float near = fade(0.2) * open;
    if (near > 0.0) c = mix(c, uFoam, waveMarks(vW.xz - uTime * 0.07, r2, 0.55, 0.1, 0.0, 0.11, 0.08, 0.05, 26.0, 0.014, 1.5, 0.7, 0.45, 0.011, fwq) * 0.85 * near);
    // Seen from far off the small marks are too fine to draw, so longer, lazier swells take over.
    float far = (1.0 - fade(0.2)) * open;
    if (far > 0.0) c = mix(c, uFoam, waveMarks(vW.xz - uTime * 0.155, r2, 1.9, 0.12, 31.0, 0.4, 0.4, 0.2, 5.5, 0.05, 0.9, 0.45, 0.34, max(0.03, 0.75 / PX), fwq) * 0.7 * far);
    if (riv > 0.0) {
      // Flow marks: the same hand as the wave marks, laid along the current and drifting down it, each at
      // its own place on the water. Long and close in the channel; seen from far off, fewer and bolder.
      float fwf = fwidth(dot(vW.xz, vec2(-flow.y, flow.x))) * 1.2;
      float wet = smoothstep(0.12, 0.3, sd) * riv;
      float fm = waveMarks(vW.xz - flow * uTime * 0.22, flow, 0.42, 0.09, 53.0, 0.12, 0.12, 0.06, 14.0, 0.012, 1.1, 0.8, 0.4, 0.011, fwf) * fade(0.2)
               + waveMarks(vW.xz - flow * uTime * 0.3, flow, 1.1, 0.14, 71.0, 0.32, 0.3, 0.14, 4.0, 0.03, 0.8, 0.5, 0.45, max(0.026, 0.8 / PX), fwf) * (1.0 - fade(0.2));
      c = mix(c, uFoam, clamp(fm, 0.0, 1.0) * 0.8 * wet);
      // and the water catches the light down the middle of the channel
      c = mix(c, uShallow, smoothstep(0.35, 0.75, sd) * inRiver * 0.16 * (0.6 + 0.4 * n2(vW.xz * 0.9 - flow * uTime * 0.1)));
    }
    float rw = max(0.024, 0.9 / PX);     // the foam line never thins below a pixel
    float ring1 = band(sd - 0.1 - 0.035 * sin(uTime * 1.1), rw);
    float ring2 = band(sd - 0.34 - 0.06 * sin(uTime * 1.1 + 1.4), 0.014) * step(0.42, n2(vW.xz * 2.5 + uTime * 0.2)) * fade(0.12) * (1.0 - inRiver);
    c = mix(c, uFoam, clamp(ring1 * 0.95 + ring2 * 0.7, 0.0, 1.0));
    if (pat == 42) c = mix(c, uFoam, smoothstep(0.51,1.0,vCol.r) * (1.0-smoothstep(0.0,0.95,sd))*0.68);
    // Seasons: winter's grey sea, ice, rain rings.
    if (uSeasonOn > 0.5) c = seasonWater(c, sd, riv, pat == 11 && vW.y > uSeaY + 0.05, pen);
    // Things standing in the water (a dock, a hull) darken it a little where they meet it.
    c *= mix(vec3(1.0), vec3(0.8, 0.84, 0.93), grounding(n) * uGround * smoothstep(0.15, 0.4, sd));
    col = c;
  } else {
    col = shade(base, s);

    if (pat == 1) {
      if (top) {
        // \u2500\u2500 grass: ticks, the odd tuft and flower, soft uneven tone. Terrain passes "distance from sand"
        //    in edge (0 sand to 1 grass; anything else leaves it at EDGE_FAR), so beaches get a drawn border.
        float sandy = 0.0;
        if (vEdge < 1.5) {
          float e = vEdge + (n2(vW.xz * 1.9) - 0.5) * 0.55 + (n2(vW.xz * 6.3) - 0.5) * 0.14;
          float fw = max(fwidth(e), 1e-4);
          sandy = 1.0 - smoothstep(0.5 - fw, 0.5 + fw, e);
          pen += (1.0 - smoothstep(0.7, 1.6, abs(e - 0.5) / fw)) * 0.32;
        }
        vec3 grass = col * (0.965 + 0.07 * n2(vW.xz * 0.45 + 3.0));
        // Meadow: wide patches of longer, deeper grass with a wandering edge, so open ground is not one flat green.
        float meadow = n2(vW.xz * 0.21 + 13.0) + (n2(vW.xz * 1.7 + 5.0) - 0.5) * 0.16;
        float mfw = max(fwidth(meadow), 1e-4);
        float deep = smoothstep(0.56 - mfw, 0.56 + mfw, meadow);
        grass *= mix(vec3(1.0), vec3(0.93, 0.965, 0.9), deep);
        grass = mix(grass, grass * vec3(0.78, 0.88, 0.74), (1.0 - smoothstep(0.6, 1.6, abs(meadow - 0.56) / mfw)) * 0.5);
        vec2 p = vW.xz * 3.6; vec2 c = floor(p); vec2 f = fract(p) - 0.5;
        float r = h1(c);
        f -= (vec2(h1(c + 3.1), h1(c + 7.7)) - 0.5) * 0.5;
        vec2 dir = normalize(vec2(1.0, -1.0) + (r - 0.5) * 1.1);
        float t = clamp(dot(f, dir), -0.15, 0.15);
        float m = lineAA(length(f - dir * t), 0.042) * step(0.34, r);
        // a second, sparser layer: two-stroke tufts
        vec2 p2 = vW.xz * 1.7 + 5.3; vec2 c2 = floor(p2); vec2 f2 = fract(p2) - 0.5;
        float r2 = h1(c2 + 11.0);
        f2 -= (vec2(h1(c2 + 2.3), h1(c2 + 8.9)) - 0.5) * 0.6;
        vec2 d1 = normalize(vec2(0.55, -1.0)), d2 = normalize(vec2(1.0, -0.4));
        float tuft = max(lineAA(length(f2 - d1 * clamp(dot(f2, d1), 0.0, 0.1)), 0.016), lineAA(length(f2 - d2 * clamp(dot(f2, d2), 0.0, 0.085)), 0.016)) * step(0.5, r2);
        grass = mix(grass, grass * vec3(0.54, 0.73, 0.5), max(m * fade(0.28), tuft * fade(0.5)));
        if (uSeasonOn > 0.5) grass = seasonGrass(grass);   // Seasons
        // flowers: rare specks of palette colour
        vec2 p3 = vW.xz * 2.3 + 1.7; vec2 c3 = floor(p3); vec2 f3 = fract(p3) - 0.5;
        float r3 = h1(c3 + 4.0);
        f3 -= (vec2(h1(c3 + 6.1), h1(c3 + 9.7)) - 0.5) * 0.7;
        float dotm = lineAA(length(f3), 0.085) * step(0.93, r3) * fade(0.2);
        vec3 fl = r3 > 0.977 ? uFlowerA : (r3 > 0.953 ? uFlowerB : uFlowerC);
        grass = mix(grass, fl, dotm);
        // From far off single flowers vanish, so they gather into drifts: looser, bigger specks where a slow noise says so.
        float drift = smoothstep(0.55, 0.75, n2(vW.xz * 0.33 + 41.0));
        vec2 p4 = vW.xz * 1.15 + 7.3; vec2 c4 = floor(p4); vec2 f4 = fract(p4) - 0.5;
        float r4 = h1(c4 + 17.0);
        f4 -= (vec2(h1(c4 + 3.3), h1(c4 + 8.1)) - 0.5) * 0.7;
        float speck = lineAA(length(f4), max(0.07, 1.25 / PX)) * step(1.0 - 0.55 * drift, r4) * (1.0 - fade(0.2)) * (1.0 - sandy);
        grass = mix(grass, r4 > 0.85 ? uFlowerA : (r4 > 0.7 ? uFlowerB : uFlowerC), speck * 0.8);
        // ... and the deeper meadow carries a few darker tussocks.
        vec2 p5 = vW.xz * 0.9 + 3.1; vec2 c5 = floor(p5); vec2 f5 = fract(p5) - 0.5;
        f5 -= (vec2(h1(c5 + 5.3), h1(c5 + 1.1)) - 0.5) * 0.7;
        float tussock = lineAA(length(f5 * vec2(1.0, 1.7)), max(0.09, 1.4 / PX)) * step(0.62, h1(c5 + 23.0)) * deep * (1.0 - fade(0.3));
        grass = mix(grass, grass * vec3(0.8, 0.9, 0.76), tussock * 0.8);
        // sand: stipple
        vec3 sand = shade(uSand, s) * (0.975 + 0.05 * n2(vW.xz * 0.7));
        vec2 ps = vW.xz * 9.0; vec2 cs = floor(ps); vec2 fs = fract(ps) - 0.5;
        float rs = h1(cs);
        float st = lineAA(length(fs - (vec2(h1(cs + 2.0), h1(cs + 9.0)) - 0.5) * 0.6), 0.09) * step(0.74, rs);
        pen += st * 0.3 * fade(0.11) * sandy;
        col = mix(grass, sand, sandy);
      } else {
        col *= 0.97 + 0.05 * n2(wall * 3.0);
      }
    } else if (pat == 2) {
      // \u2500\u2500 shingles: rows down the slope, short joints, each shingle a hair different
      if (n.y > 0.15 && n.y < 0.985) {
        float y = vW.y * 11.0;
        float row = floor(y);
        float x = dot(vW.xz, tang) * 6.0 + row * 0.5 + h1(vec2(row, 1.0)) * 0.3;
        col *= 0.955 + 0.09 * h1(vec2(floor(x), row));
        pen = lineAA(abs(fract(y) - 0.5), 0.05) * 0.22;
        pen += lineAA(abs(fract(x) - 0.5), 0.03) * (1.0 - step(0.35, fract(y + 0.5))) * 0.14;
        pen *= fade(0.09);
      }
    } else if (pat == 3) {
      // \u2500\u2500 earth: speckles and strata on slab and bank sides
      if (side) col = earthLook(col, pen);
    } else if (pat == 4) {
      // \u2500\u2500 stone courses
      float y = vW.y * 6.0; float row = floor(y);
      float a = side ? along : vW.x + vW.z;
      float x = a * 3.2 + row * 0.5;
      float m = lineAA(abs(fract(y) - 0.5), 0.04);
      if (side) {
        m = max(m, lineAA(abs(fract(x) - 0.5), 0.025));
        col *= 0.965 + 0.07 * h1(vec2(floor(x + 0.5), row));
      }
      pen = m * 0.22 * fade(0.16);
    } else if (pat == 5) {
      // \u2500\u2500 paving: one tile per grid cell (it shows the build grid), quartered faintly
      if (top) {
        vec2 f = abs(fract(vW.xz) - 0.5);
        pen = lineAA(0.5 - max(f.x, f.y), 0.012) * 0.28 * fade(1.0);
        vec2 g = abs(fract(vW.xz * 2.0) - 0.5);
        pen += lineAA(0.5 - max(g.x, g.y), 0.008) * 0.08 * fade(0.5);
        col *= 0.975 + 0.05 * h1(floor(vW.xz * 2.0));
      }
    } else if (pat == 6 || pat == 26) {
      // \u2500\u2500 planks: boards along x (6) or along z (26) on tops, level boards on sides
      float across = top ? (pat == 6 ? vW.z : vW.x) : vW.y;
      float run = top ? (pat == 6 ? vW.x : vW.z) : along;
      float b = across * 9.0;
      float board = floor(b + 0.5);
      col *= 0.955 + 0.09 * h1(vec2(board, 7.0));
      pen = lineAA(abs(fract(b) - 0.5), 0.05) * 0.25;
      float jr = run * 1.6 + h1(vec2(board, 2.0)) * 5.0;
      pen += lineAA(abs(fract(jr) - 0.5), 0.012) * 0.2 * step(abs(fract(b + 0.5) - 0.5), 0.42);
      pen *= fade(0.11);
    } else if (pat == 7) {
      // \u2500\u2500 glass: a diagonal glint by day; at dusk the windows come on one by one
      hatchable = 0.0;
      float g = fract((vW.x - vW.z) * 2.2 + vW.y * 2.6);
      float glint = smoothstep(0.02, 0.0, abs(g - 0.35) - 0.06) * 0.45;
      col = mix(col, vec3(1.0), glint);
      float hsh = h1(vId * 255.0 + 0.37);
      // Param c of the slot brings the panes forward (a shop lights before the street: L07).
      float at = hsh * 0.75 - vParams.z;
      // Param d of the slot: panes below this height are dark (downstairs has gone to bed: L07). Every
      // pane of a lit house lights in the end (a silhouette in a window must be in a lit one).
      float upstairs = vParams.w > 0.0 ? step(vParams.w, vW.y) : 1.0;
      float on = smoothstep(at, at + 0.12, uGlow) * upstairs * vParams.x * step(0.001, uGlow);
      vec3 lit = mix(uLamp, uWhite, glint * 0.5) * (0.9 + 0.1 * h1(vId * 91.0));
      col = mix(col, lit, on);
      glow = on;
    } else if (pat == 8) {
      // \u2500\u2500 marble: soft tone drift, faint veins, and a bevel under marked top edges
      vec2 p = abs(n.y) > 0.5 ? vW.xz : (abs(n.x) > abs(n.z) ? vec2(vW.z, vW.y) : vec2(vW.x, vW.y));
      col *= 0.955 + 0.08 * n2(p * 0.8 + 7.0);
      float warp = n2(p * 1.3) * 1.8 + n2(p * 3.1) * 0.6;
      float v = abs(fract((p.x * 0.6 + p.y * 0.4) + warp) - 0.5);
      float fd = smoothstep(0.25, 0.7, n2(p * 0.6 + 3.0));
      col = mix(col, col * vec3(0.9, 0.9, 0.96), lineAA(v, 0.05) * fd * 0.5);
      col = mix(col, col * vec3(0.7, 0.72, 0.84), lineAA(v, 0.007) * fd * 0.8);
      if (abs(n.y) < 0.5) {
        col = mix(col, base * 1.02, lineAA(abs(vEdge - 0.032), 0.032));
        pen = lineAA(abs(vEdge - 0.07), 0.006) * 0.5;
      }
    } else if (pat == 9) {
      // \u2500\u2500 sand: stipple
      vec2 p = (top ? vW.xz : wall) * 9.0; vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      pen = lineAA(length(f - (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.6), 0.09) * step(0.74, r) * 0.3 * fade(0.11);
      col *= 0.975 + 0.05 * n2(p * 0.08);
      if (!top) {
        // Wet sand: a darker band where the beach slopes into the water, with an uneven upper edge.
        float wet = 1.0 - smoothstep(0.03, 0.06, vW.y - uSeaY - 0.07 - 0.05 * n2(vW.xz * 2.1));
        col *= mix(vec3(1.0), vec3(0.84, 0.86, 0.9), wet);
      }
    } else if (pat == 10) {
      // \u2500\u2500 rock: beds of stone lying a few degrees off level, a few long cracks. The terrain passes
      //    "how rocky" in edge (0 earth to 1 rock; anything else leaves it at EDGE_FAR and gets plain
      //    rock), so earth banks and cliffs interleave along a drawn, wandering border.
      float penR;
      vec3 rc = rockLook(col, top, penR);
      col = rc;
      pen = penR;
      if (side && vEdge < 1.5) {
        float e = vEdge + (n2(vec2(vW.x * 0.9 + vW.z * 0.6, vW.y * 1.5 + vW.z * 0.5 - vW.x * 0.3) * 1.15 + 2.0) - 0.5) * 0.78
                        + (n2(vec2(vW.x * 0.7 - vW.z, vW.y * 1.2) * 4.3) - 0.5) * 0.14;
        float fw = max(fwidth(e), 1e-4);
        float rk = smoothstep(0.5 - fw, 0.5 + fw, e);
        float penE;
        vec3 ec = earthLook(shade(uDirt, s), penE);
        col = mix(ec, rc, rk);
        pen = mix(penE, penR, rk) + (1.0 - smoothstep(0.7, 1.7, abs(e - 0.5) / fw)) * 0.42;
      }
    } else if (pat == 12) {
      // \u2500\u2500 plaster: almost flat, a few flecks
      vec2 p = wall * vec2(4.0, 7.0); vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.6;
      pen = lineAA(abs(f.y), 0.035) * step(abs(f.x), 0.16) * step(0.84, r) * 0.2 * fade(0.14);
      col *= 0.98 + 0.04 * n2(wall * 1.3);
    } else if (pat == 13) {
      // \u2500\u2500 brick: running bond
      float y = (top ? vW.z : vW.y) * 10.0; float row = floor(y);
      float x = (top ? vW.x : along) * 4.0 + mod(row, 2.0) * 0.5;
      col *= 0.94 + 0.12 * h1(vec2(floor(x), row));
      pen = max(lineAA(abs(fract(y) - 0.5), 0.05), lineAA(abs(fract(x) - 0.5), 0.02) * step(abs(fract(y + 0.5) - 0.5), 0.4)) * 0.2 * fade(0.1);
    } else if (pat == 14) {
      // \u2500\u2500 cobbles: rounded stones
      vec2 p = (top ? vW.xz : wall) * 5.0; vec2 c = floor(p); vec2 f = fract(p);
      float f1 = 9.0, f2 = 9.0; vec2 who = vec2(0.0);
      for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        vec2 o = vec2(float(i), float(j));
        vec2 pt = o + 0.5 + (vec2(h1(c + o + 1.3), h1(c + o + 7.1)) - 0.5) * 0.7;
        float d = length(pt - f);
        if (d < f1) { f2 = f1; f1 = d; who = c + o; } else if (d < f2) { f2 = d; }
      }
      col *= 0.94 + 0.12 * h1(who + 3.0);
      pen = (1.0 - smoothstep(0.05, 0.13, f2 - f1)) * 0.26 * fade(0.2);
    } else if (pat == 15) {
      // \u2500\u2500 thatch: layers of straw strokes with a ragged lower edge
      float u = dot(vW.xz, tang) * 20.0;
      float v = vW.y * 3.4 + 0.22 * n2(vec2(u * 0.35, 0.0));
      float row = floor(v);
      col *= 0.9 + 0.12 * fract(v);
      float stroke = lineAA(abs(fract(u + h1(vec2(row, 2.0)) * 0.7) - 0.5), 0.1) * step(0.4, h1(vec2(floor(u), row)));
      pen = stroke * 0.14 * fade(0.05) + lineAA(abs(fract(v) - 0.5) - 0.48, 0.02) * 0.3 * fade(0.29);
    } else if (pat == 16) {
      // \u2500\u2500 half-timber: posts at the cell lines and mid-cell, rails at each storey, a brace here and there
      if (side) {
        vec2 f = vec2(fract(along), fract(vW.y / 0.8));
        vec2 c = vec2(floor(along), floor(vW.y / 0.8));
        float post = max(lineAA(0.5 - abs(f.x - 0.5), 0.05), lineAA(abs(f.x - 0.5), 0.035));
        float rail = lineAA(0.5 - abs(f.y - 0.5), 0.07);
        float half_ = step(0.5, f.x);
        vec2 g = vec2(fract(f.x * 2.0), f.y);
        float lean = h1(c + half_ * 3.0 + 1.0) > 0.5 ? g.x : 1.0 - g.x;
        float brace = lineAA(abs(lean - g.y) * 0.7, 0.04) * step(0.55, h1(c + half_ * 7.0));
        float beam = max(max(post, rail), brace);
        float rim = max(max(lineAA(abs(0.5 - abs(f.x - 0.5) - 0.05), 0.008), lineAA(abs(abs(f.x - 0.5) - 0.035), 0.008)), lineAA(abs(0.5 - abs(f.y - 0.5) - 0.07), 0.01));
        col = mix(col, shade(uTimber, s), beam);
        pen = rim * 0.4 * fade(0.1);
      }
    } else if (pat == 17) {
      // \u2500\u2500 leaves: scallops and blotches
      vec2 p = (abs(n.y) > 0.8 ? vW.xz : vec2(vW.x + vW.z * 0.6, vW.y * 1.15)) * 5.5;
      vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 3.1), h1(c + 7.7)) - 0.5) * 0.45;
      float arc = lineAA(abs(length(f) - 0.2), 0.035) * step(f.y, 0.03) * step(0.5, r);
      col = shade(base, mix(s, 1.0, 0.3)) * (0.95 + 0.1 * n2(p * 0.33 + 2.0));
      col = mix(col, col * vec3(0.62, 0.78, 0.6), arc * fade(0.18));
    } else if (pat == 18) {
      // \u2500\u2500 bark: broken upright strokes
      float x = along * 18.0 + sin(vW.y * 9.0) * 0.6;
      pen = lineAA(abs(fract(x) - 0.5), 0.12) * step(0.4, h1(vec2(floor(x), floor(vW.y * 3.0)))) * 0.24 * fade(0.055);
    } else if (pat == 19) {
      // \u2500\u2500 stripes: awning bands of the surface colour and white
      float a = (top ? vW.x : dot(vW.xz, tang)) * 4.0;
      float bandm = smoothstep(0.5 - fwidth(a), 0.5 + fwidth(a), abs(fract(a) - 0.5) * 2.0);
      col = mix(col, shade(uWhite, s), bandm);
      pen = lineAA(abs(abs(fract(a) - 0.5) - 0.25), 0.012) * 0.22 * fade(0.125);
    } else if (pat == 20) {
      // \u2500\u2500 crops: furrows with a row of plants in each
      if (top) {
        float z = vW.z * 5.0; float row = floor(z);
        col *= 0.95 + 0.05 * mod(row, 2.0);
        pen = lineAA(abs(fract(z) - 0.5) - 0.46, 0.03) * 0.22 * fade(0.2);
        vec2 p = vec2(vW.x * 7.0 + h1(vec2(row, 1.0)), z); vec2 f = fract(p) - 0.5;
        float r = h1(floor(p));
        float tick = lineAA(length(vec2(f.x, f.y * 0.55) - vec2(0.0, (r - 0.5) * 0.1)), 0.13) * step(0.25, r) * fade(0.14);
        col = mix(col, col * vec3(0.66, 0.82, 0.6), tick);
      }
    } else if (pat == 21) {
      // \u2500\u2500 cloth: soft folds
      float a = top ? vW.x : dot(vW.xz, tang);
      col *= 0.96 + 0.05 * sin(a * 16.0 + vW.y * 3.0 + n2(wall * 2.0) * 3.0);
      pen = lineAA(abs(fract(a * 4.0 + 0.3 * sin(vW.y * 5.0)) - 0.5), 0.015) * step(0.6, h1(vec2(floor(a * 4.0), 1.0))) * 0.14 * fade(0.25);
    } else if (pat == 22) {
      // \u2500\u2500 metal: one soft streak of light, no pencil
      hatchable = 0.3;
      float g = fract((vW.x - vW.z) * 1.3 + vW.y * 1.7);
      col = mix(col, col * 1.45 + 0.03, smoothstep(0.09, 0.0, abs(g - 0.3)) * 0.5);
    } else if (pat == 23) {
      // \u2500\u2500 dirt: speckles and scuffs
      vec2 p = (top ? vW.xz : wall) * 6.0; vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.6;
      pen = lineAA(length(f), 0.08) * step(0.66, r) * 0.3 * fade(0.16);
      pen += lineAA(abs(f.y + f.x * 0.3), 0.03) * step(abs(f.x), 0.2) * step(r, 0.16) * 0.22 * fade(0.16);
      col *= 0.95 + 0.09 * n2(p * 0.12);
    } else if (pat == 24) {
      // \u2500\u2500 foam: churned white water, little rings
      hatchable = 0.0;
      vec2 p = vW.xz * 7.0 + vec2(uTime * 0.15, uTime * 0.07); vec2 c = floor(p); vec2 f = fract(p) - 0.5;
      float r = h1(c);
      f -= (vec2(h1(c + 2.0), h1(c + 9.0)) - 0.5) * 0.4;
      float ring = lineAA(abs(length(f) - 0.2 - 0.06 * sin(uTime * 2.0 + r * 30.0)), 0.05) * step(0.45, r);
      col = mix(col, shade(uSea, s), ring * 0.55 * fade(0.14));
    } else if (pat == 25) {
      // \u2500\u2500 glow: lamp glass, lanterns. Unshaded by day, radiant at night.
      hatchable = 0.0;
      col = shade(base, mix(s, 1.0, 0.7));
      float on = uGlow * vParams.x;
      col = mix(col, base * 1.04, on);
      glow = on;
    } else if (pat == 11) {
      // water on a side face (a fall, a basin wall): falling streaks
      hatchable = 0.0;
      float x = along * 9.0 + sin(vW.y * 6.0 - uTime * 3.0) * 0.25;
      col = mix(col, shade(uFoam, s), lineAA(abs(fract(x) - 0.5), 0.08) * step(0.5, h1(vec2(floor(x), 0.0))) * 0.5 * fade(0.11));
    }

    // Seasons: autumn leaves, wet ground, settled snow.
    float snowAmt = 0.0;
    if (uSeasonOn > 0.5) col = seasonSurface(col, n, s, pat, top, pen, hatchable, snowAmt);

    // \u2500\u2500 pencil hatching in the shade, laid on the surface itself (see hatchLayer): it stays put when
    //    the view pans, orbits or zooms.
    bool flatish = abs(n.y) > 0.7;
    vec2 hp = flatish ? vW.xz : vec2(dot(vW.xz, tang), vW.y);
    float ang = (flatish ? 0.35 : 0.95) + (h1(vId * 91.7) - 0.5) * 0.4;
    vec2 hd = vec2(cos(ang), sin(ang));
    float depth = s > 0.95 ? 0.22 : (s > 0.85 ? 0.5 : (s > 0.75 ? 0.8 : 1.0));
    // Grounding: a cooler, darker tone, and the pencil pressed harder there.
    float gnd = hatchable > 0.5 ? grounding(n) * uGround : 0.0;
    col *= mix(vec3(1.0), vec3(0.76, 0.77, 0.9), gnd);
    depth = max(depth, gnd * 1.15);
    float amount = hatchLayer(hp, hd, 0.0) * depth;
    if (s < 0.75) {
      // the darkest faces get a second, crossing layer
      amount = max(amount, hatchLayer(hp / 1.3, vec2(-hd.y, hd.x), 9.0) * 0.6);
    }
    col *= 1.0 - uHatch * hatchable * amount * 0.17;
    col = mix(col, uInk, clamp(pen * uPencil, 0.0, 1.0));
  }

  oColor = vec4(toSrgb(col), glow);
  oId = vec4(normalize(vVN).xy * 0.5 + 0.5, vId);
#endif
}
`;var or=`
precision highp float;
in vec3 position;
out vec2 vUv;
void main(){
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,_0=`
precision highp float;
in vec2 vUv;
uniform vec3 uPaper;        // sRGB
uniform vec3 uInk;          // sRGB
uniform vec3 uEye;          // centre of the camera plane
uniform vec3 uRight;        // camera right * half width
uniform vec3 uUp;           // camera up * half height
uniform vec3 uForward;
uniform vec4 uSlab;         // centre x, centre z, half size x, half size z
uniform float uShadowY;
uniform float uShadow;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 p = uEye + uRight * ndc.x + uUp * ndc.y;
  // Where this pixel's ray meets the sheet of paper the island floats above.
  float t = (uShadowY - p.y) / min(uForward.y, -0.01);
  vec3 hit = p + uForward * t;
  float d = sdRound(hit.xz - uSlab.xy - vec2(-0.5, -0.9), uSlab.zw, 3.4);
  float sh = uShadow * (1.0 - smoothstep(-1.4, 2.6, d));
  oColor = vec4(mix(uPaper, uInk, sh), 0.0);
  oId = vec4(0.5, 0.5, 0.0, 0.0);
}
`,M0=`
precision highp float;
in vec2 vUv;
uniform vec3 uPaper;        // sRGB
uniform vec3 uInk;          // sRGB
uniform vec3 uSeaWash;      // sRGB
uniform vec3 uEye;
uniform vec3 uRight;        // right * tan(half fov across)
uniform vec3 uUp;           // up * tan(half fov up)
uniform vec3 uForward;
uniform vec4 uSlab;         // centre x, centre z, half size x, half size z
uniform float uSeaY;
uniform float uPxAngle;     // the height of a CSS pixel, as a tangent, at the screen's centre
uniform float uFlat;        // 0 the sky, to 1 the builder's paper (a narrow field of view: eyecam.ts)
uniform float uShadowY;     // the builder's paper: the sheet under the slab, and its shadow's strength
uniform float uShadow;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
${Hc}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 ndc = vUv * 2.0 - 1.0;
  vec3 dir = normalize(uForward + uRight * ndc.x + uUp * ndc.y);
  float az = atan(dir.x, dir.z);
  vec3 col = uPaper;
  // A wash low in the sky, its upper edge wandering as a brush's does.
  float reach = 0.16 + 0.05 * (n2(vec2(az * 3.0, 1.0)) - 0.5) + 0.03 * (n2(vec2(az * 11.0, 4.0)) - 0.5);
  float sky = 1.0 - smoothstep(0.0, reach, max(dir.y, 0.0));
  col = mix(col, uSeaWash, sky * 0.32 * step(0.0, dir.y));
  if (dir.y < 0.0) {
    // The far sea: where this ray meets the water's level, outside the slab.
    float t = (uSeaY - uEye.y) / dir.y;
    vec2 hit = uEye.xz + dir.xz * max(t, 0.0);
    vec2 q = abs(hit - uSlab.xy) - uSlab.zw;
    float out_ = length(max(q, 0.0));
    float fadeAway = 1.0 - smoothstep(4.0, 70.0 + 30.0 * n2(vec2(az * 2.0, 7.0)), out_);
    float wash = (0.55 + 0.45 * fadeAway) * fadeAway * smoothstep(0.0, 0.004, -dir.y);
    wash *= 0.92 + 0.16 * n2(hit * 0.05);
    col = mix(col, uSeaWash, clamp(wash, 0.0, 1.0) * 0.9);
    // A few long swells in pencil, lying on the water, thinning out with the wash.
    float w = hit.y * 0.35 + 0.6 * n2(hit * 0.04);
    float fw = max(fwidth(w), 1e-4);
    float line = 1.0 - smoothstep(0.0, fw * 1.4, abs(fract(w) - 0.5) - 0.0);
    float broken = smoothstep(0.55, 0.7, n2(vec2(hit.x * 0.08, floor(w) * 3.1)));
    col = mix(col, mix(uSeaWash, uInk, 0.35), line * broken * fadeAway * 0.5 * step(fw, 0.4));
  }
  // The horizon, pencilled lightly where the sea wash has thinned away.
  float hz = abs(dir.y) / max(uPxAngle, 1e-5);
  col = mix(col, uInk, (1.0 - smoothstep(0.3, 1.1, hz)) * 0.18 * (0.6 + 0.4 * n2(vec2(az * 40.0, 2.0))));
  if (uFlat > 0.0) {
    // Seen down a narrow field of view from far off, the picture is the orbit camera's, and so is the
    // page behind it: paper, with the slab's shadow where this ray meets the sheet under it (paperFragment).
    float sh = 0.0;
    if (dir.y < -1e-4) {
      vec3 hit = uEye + dir * ((uShadowY - uEye.y) / dir.y);
      sh = uShadow * (1.0 - smoothstep(-1.4, 2.6, sdRound(hit.xz - uSlab.xy - vec2(-0.5, -0.9), uSlab.zw, 3.4)));
    }
    col = mix(col, mix(uPaper, uInk, sh), uFlat);
  }
  oColor = vec4(col, 0.0);
  oId = vec4(0.5, 0.5, 0.0, 0.0);
}
`,Xc=`
precision highp float;
precision highp sampler2D;
precision highp sampler3D;
in vec2 vUv;
out vec4 oColor;

uniform sampler2D tColor;
uniform sampler2D tId;
uniform sampler2D tDepth;
uniform sampler3D tNoise;
#ifdef INK_TEX
uniform sampler2D tInk;
#endif
uniform vec2 uOut;         // this pass's target size, device pixels
uniform float uPR;         // device pixels per CSS pixel in this target
uniform vec2 uOrigin;      // the world origin on screen, CSS pixels from the bottom left
uniform float uTime;
uniform vec3 uEye;         // the camera: centre of its plane, right and up times the half size,
uniform vec3 uRight;       // the way it looks, and the near plane's distance (world units)
uniform vec3 uUp;
uniform vec3 uForward;
uniform float uNear;
uniform float uCss;        // CSS pixels per world unit
uniform float uThick;      // line width of a silhouette, CSS pixels
uniform float uInner;      // width of seams and creases, as a share of it
uniform float uDepthRange; // far - near, world units
uniform float uDepthT;     // depth jump threshold, world units
uniform vec3 uWeights;     // ink strength of a silhouette, a seam, a crease
uniform float uWobble;
uniform float uBoil;
uniform float uPaperAmt;
uniform vec3 uInk;
uniform vec3 uTint;
uniform vec3 uLift;
uniform float uSat;
uniform vec3 uShadeTint;   // the tint of faces turned away from the light
uniform vec3 uLightView;   // the light's direction in view space
uniform float uChroma;
uniform float uContrast;
uniform vec3 uLampWarm;
uniform vec3 uStar;
uniform float uGlow;
uniform float uStars;
uniform float uHalo;
uniform float uFestive;
uniform float uFog;        // Seasons: mist, 0 to 1 (lying low, by the water)
uniform vec3 uFogCol;      // its colour, graded (the paper's)
uniform float uFogY;       // the waterline    // Seasons: festival lights up; halos take each light's own colour
#ifdef PERSP
// Fly mode. uEye is the eye, uRight and uUp are the screen's right and up times the tangent of the
// half field of view, so a pixel's ray is uForward + uRight * ndc.x + uUp * ndc.y. linZ() turns a
// depth sample into the distance along the view: from a reversed floating-point buffer (REVZ, 1 at
// the near plane, 0 at the far one) or from the straight distance the surface wrote itself.
uniform float uFocal;      // CSS pixels per world unit at a distance of one
uniform vec4 uInkW;        // line widths: far, near outline, inner; and the far detail share
uniform vec2 uInkPx;       // the zooms (CSS pixels per unit) called far and near
uniform float uFlat;       // 0 stars on the sky, to 1 stars on the page (a narrow field of view: eyecam.ts)
uniform vec3 uMoon;        // the moon's direction
float gInner = 1.0;
vec3 gWeights = vec3(1.0);
#define INNER gInner
#define WEIGHTS gWeights
float linZ(float d){
#ifdef REVZ
  return uNear * (uNear + uDepthRange) / (d * uDepthRange + uNear);
#else
  return uNear + d * uDepthRange;
#endif
}
#else
#define INNER uInner
#define WEIGHTS uWeights
#endif
// Of two depth samples, the nearer.
#if defined(PERSP) && defined(REVZ)
#define NEARER max
#else
#define NEARER min
#endif

${Hc}
${Gc}

// Value noise in 3D, four channels at once: a 32-cube of random values (index.ts) read with the
// hardware's filtering at smoothed coordinates, so it is as smooth as computed value noise for one
// texture read instead of eight hashes.
vec4 n3(vec3 p){
  vec3 i = floor(p), f = p - i;
  return texture(tNoise, (i + f * f * (3.0 - 2.0 * f) + 0.5) / 32.0);
}

// The pen at this pixel: x, y the line's wobble (-0.5 to 0.5, CSS pixels), z its weight and w its
// ink density (0 to 1, slow). The noise is read at the world point under the pixel, so it travels
// with the drawing. Across an outline the two sides lie far apart, so it is read at the nearest
// surface within two pixels: both sides of a line, and the line itself, share one point. Its scale
// follows the zoom in powers of two, blended (as the hatching's spacing is), so the wobble stays
// about five pixels long at every zoom and nothing jumps while zooming.
vec4 penAt(vec2 uv, float t){
  vec2 r = 2.0 * uPR / uOut;
  float d = texture(tDepth, uv).x;
#ifndef INK_TEX
  // (Where the lines came from the half-resolution ink pass only the density is read here, and a
  // density that differs either side of an outline does not show.)
  d = NEARER(d, NEARER(texture(tDepth, uv + vec2(r.x, 0.0)).x, texture(tDepth, uv - vec2(r.x, 0.0)).x));
  d = NEARER(d, NEARER(texture(tDepth, uv + vec2(0.0, r.y)).x, texture(tDepth, uv - vec2(0.0, r.y)).x));
#endif
  vec2 ndc = uv * 2.0 - 1.0;
#ifdef PERSP
  float z = linZ(d);
  vec3 p = uEye + (uForward + uRight * ndc.x + uUp * ndc.y) * z + t;
  float lod = log2(max(uFocal / z, 1e-3));
#else
  vec3 p = uEye + uRight * ndc.x + uUp * ndc.y + uForward * (uNear + d * uDepthRange) + t;
  float lod = log2(max(uCss, 1e-3));
#endif
  float o = floor(lod), fr = lod - o, s = exp2(o);
  // Each pair of octaves spans a factor of two on the page around the pen's own scale: about five
  // pixels for the wobble (0.21 a pixel) and a few dozen for weight and density (0.04).
  // The finer octave of one zoom is the coarser of the next, offset and all, so there is no seam.
  vec2 slow = mix(n3(p * s * 0.04 + 41.0).zw, n3(p * s * 0.08 + 41.0).zw, fr);
#ifdef INK_TEX
  return vec4(0.0, 0.0, slow);          // the lines were found in the ink pass; only the density is left
#else
  vec2 wob = mix(n3(p * s * 0.21).xy, n3(p * s * 0.42).xy, fr);
  return vec4(wob - 0.5, slow);
#endif
}

vec3 decN(vec4 s){ vec2 xy = s.xy * 2.0 - 1.0; return vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy)))); }

// px is the pen's half-width for silhouettes; seams and creases, the lines inside a shape, are
// drawn with a finer one (uInner of it), so a close-up keeps a delicate interior and a firm outline.
// Seams and creases: the ink id changes or the normal turns between a point and its four neighbours.
float surfaceEdgeAt(vec2 uv, vec2 px){
  vec4 s0 = texture(tId, uv);
  vec3 n0 = decN(s0);
  vec2 ox = vec2(px.x * INNER, 0.0), oy = vec2(0.0, px.y * INNER);
  vec4 sa = texture(tId, uv + ox), sb = texture(tId, uv - ox), sc = texture(tId, uv + oy), sd = texture(tId, uv - oy);
  float eId = step(0.5 / 255.0, abs(sa.z - s0.z) + abs(sa.w - s0.w));
  eId = max(eId, step(0.5 / 255.0, abs(sb.z - s0.z) + abs(sb.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sc.z - s0.z) + abs(sc.w - s0.w)));
  eId = max(eId, step(0.5 / 255.0, abs(sd.z - s0.z) + abs(sd.w - s0.w)));
  float turn = min(min(dot(n0, decN(sa)), dot(n0, decN(sb))), min(dot(n0, decN(sc)), dot(n0, decN(sd))));
  float eN = 1.0 - smoothstep(0.8, 0.9, turn);
  return max(eId * WEIGHTS.y, eN * WEIGHTS.z);
}

// Silhouettes: the depth jumps. Depth is read at whole texels, the same distance either side of the
// centre, so that the second difference is exactly zero across a flat surface at any slant and any
// zoom, and large across a jump. At the frame's edge the centre is pulled in until both sides exist: a
// missing side would read as a jump on any sloping surface (the sea running off the top of the
// picture) and draw a row of scribble.
float depthEdgeAt(vec2 uv, vec2 px){
  ivec2 size = textureSize(tDepth, 0);
  ivec2 o = min(max(ivec2(1), ivec2(px * vec2(size) + 0.5)), (size - 1) / 2);
  ivec2 c = clamp(ivec2(floor(uv * vec2(size))), o, size - 1 - o);
  float dm = texelFetch(tDepth, c, 0).x;
  float da = texelFetch(tDepth, c + ivec2(o.x, 0), 0).x, db = texelFetch(tDepth, c - ivec2(o.x, 0), 0).x;
  float dc = texelFetch(tDepth, c + ivec2(0, o.y), 0).x, dd = texelFetch(tDepth, c - ivec2(0, o.y), 0).x;
#ifdef PERSP
  // In perspective a flat surface's depth is not linear across the screen, its reciprocal is: the
  // second difference of 1 / depth is zero on any flat face, and times depth squared it is the jump
  // in world units again, so the threshold means what it means to the orbit camera.
  float zm = linZ(dm);
  float im = 1.0 / zm;
  float ia = 1.0 / linZ(da), ib = 1.0 / linZ(db);
  float ic = 1.0 / linZ(dc), id = 1.0 / linZ(dd);
  float jump = max(abs(ia + ib - 2.0 * im), abs(ic + id - 2.0 * im)) * zm * zm;
#else
  float jump = max(abs(da + db - 2.0 * dm), abs(dc + dd - 2.0 * dm)) * uDepthRange;
#endif
  vec4 s0 = texture(tId, uv);
  float drawn = step(0.5 / 255.0, s0.z + s0.w);   // bare paper has ink id 0 and no depth of its own
  return smoothstep(uDepthT, uDepthT * 2.0, jump) * drawn * WEIGHTS.x;
}

// Four rotated sub-samples, a pixel's width apart: cheap anti-aliasing for the ink. With fewer (there
// used to be two where the picture is not super-sampled: phones, and screens of 1.5x and up) a seam or
// crease a pixel or less wide popped on and off as it crossed pixel centres while the camera moved.
// Where the picture is not super-sampled, silhouettes (the wider outline) keep two: the other two
// would read the same depth texels. Where it is (FINE_DEPTH), each tap has depth texels of its own.
float edge(vec2 uv, float thick){
  vec2 px = thick * uPR * 0.5 / uOut;
  vec2 q = 0.5 / uOut;
  vec2 t1 = vec2(q.x, 0.5 * q.y), t2 = vec2(-0.5 * q.x, q.y), t3 = vec2(-q.x, -0.5 * q.y), t4 = vec2(0.5 * q.x, -q.y);
#ifdef FINE_DEPTH
  return 0.25 * (max(surfaceEdgeAt(uv + t1, px), depthEdgeAt(uv + t1, px)) + max(surfaceEdgeAt(uv + t2, px), depthEdgeAt(uv + t2, px))
               + max(surfaceEdgeAt(uv + t3, px), depthEdgeAt(uv + t3, px)) + max(surfaceEdgeAt(uv + t4, px), depthEdgeAt(uv + t4, px)));
#else
  float surf = 0.25 * (surfaceEdgeAt(uv + t1, px) + surfaceEdgeAt(uv + t2, px) + surfaceEdgeAt(uv + t3, px) + surfaceEdgeAt(uv + t4, px));
  float depth = 0.5 * (depthEdgeAt(uv + t1, px) + depthEdgeAt(uv + t3, px));
  return max(surf, depth);
#endif
}

void main(){
  vec2 fc = gl_FragCoord.xy / uPR;     // CSS pixels, so grain and wobble do not depend on the pixel ratio
  vec2 fw = fc - uOrigin;              // ... and these follow the world when the view pans
  float t = uBoil * floor(uTime * 2.0) * 17.31;
  float steady = min(uWobble, 1.0);

  vec4 pen = penAt(vUv, t);
  float thick = uThick;
#ifdef PERSP
  // Line weight by distance, as the orbit camera's is by zoom (index.ts): the scale of the page is
  // read at the nearest surface round this pixel, so both sides of an outline agree.
  {
    vec2 r = 2.0 * uPR / uOut;
    float d = texture(tDepth, vUv).x;
    d = NEARER(d, NEARER(texture(tDepth, vUv + vec2(r.x, 0.0)).x, texture(tDepth, vUv - vec2(r.x, 0.0)).x));
    d = NEARER(d, NEARER(texture(tDepth, vUv + vec2(0.0, r.y)).x, texture(tDepth, vUv - vec2(0.0, r.y)).x));
    float css = uFocal / linZ(d);
    float nearPx = max(uInkPx.x + 1.0, uInkPx.y);
    float closeness = clamp((css - uInkPx.x) / (nearPx - uInkPx.x), 0.0, 1.0);
    float beyond = clamp(css / max(1.0, uInkPx.x), 0.3, 1.0);
    float detail = (uInkW.w + (1.0 - uInkW.w) * closeness) * beyond;
    float outline = (uInkW.x + (uInkW.y - uInkW.x) * closeness) * max(0.7, beyond);
    // Closer than the builder can ever zoom (a door at arm's length), the outline keeps growing a
    // little, as a pen drawing's does round the thing in front: a thin line round a huge shape reads as
    // a rendering, not a drawing.
    outline *= 1.0 + 0.5 * smoothstep(150.0, 600.0, css);
    float ease = clamp((closeness - 0.25) / 0.6, 0.0, 1.0);
    float inner = outline + (min(outline, uInkW.z) - outline) * ease * ease * (3.0 - 2.0 * ease);
    thick = outline;
    gInner = inner / max(1e-3, outline);
    gWeights = vec3(uWeights.x, uWeights.y * detail, uWeights.z * detail);
  }
#endif
#ifndef INK_TEX
  float weight = mix(1.0, 0.72 + 0.56 * pen.z, steady);
  float e = edge(vUv + pen.xy * uWobble * uPR / uOut, thick * weight);
#else
  float e = texture(tInk, vUv).r;
#endif

#if defined(INK_ONLY)
  oColor = vec4(e, e, e, 1.0);
#elif defined(GHOST)
  // The ghost preview over the finished page: its wash, graded like the page, outlined in pencil
  // (graphite: lighter than the pen, and the pressure comes and goes along the stroke).
  vec4 c0 = texture(tColor, vUv);
  vec3 wash = c0.rgb * uTint;
  wash = mix(vec3(dot(wash, vec3(0.299, 0.587, 0.114))), wash, uSat) + uLift;
  float pencil = clamp(e * 1.15, 0.0, 1.0) * (0.55 + 0.45 * n2(fw * 0.13 + 5.0 + t));
  vec3 lead = mix(uInk, uTint * 0.7, 0.28);
  oColor = vec4(mix(wash * c0.a, lead, pencil), 1.0 - (1.0 - c0.a) * (1.0 - pencil));
#else
  vec4 c0 = texture(tColor, vUv);
  vec4 sid = texture(tId, vUv);
  float bg = 1.0 - step(0.5 / 255.0, sid.z + sid.w);     // bare paper
  vec3 col = c0.rgb;
  float glow = c0.a;

  // The dusk grade: the whole page is tinted, paper included. Lit glass keeps its own colour.
  // (grade.ts has the same arithmetic as gradeColor(); change both together.)
  //   chroma    materials are pushed apart in hue first, so a strong tint cannot merge them;
  //   contrast  pale things keep their brightness and mid-tones drop;
  //   tint      warm (or moonlit) on faces turned to the light, cool on faces turned away.
  const vec3 LUM = vec3(0.299, 0.587, 0.114);
  vec3 g = mix(vec3(dot(col, LUM)), col, uChroma);
  g *= pow(max(dot(g, LUM), 1e-3), uContrast - 1.0);
  float facing = mix(dot(decN(sid), uLightView), 1.0, bg);
  g *= mix(uShadeTint, uTint, smoothstep(-0.15, 0.35, facing));
  g = mix(vec3(dot(g, LUM)), g, uSat) + uLift;
  g = mix(g, col, glow);
  if (uGlow > 0.01 && uHalo > 0.0) {
    // A warm halo round anything lit: two rings of taps on the glow channel.
    float h = 0.0;
    vec3 hc = vec3(0.0);
    for (int i = 0; i < 8; i++) {
      float a = float(i) * 0.7854;
      vec2 d = vec2(cos(a), sin(a)) * uPR / uOut;
      vec4 t1 = texture(tColor, vUv + d * 4.5), t2 = texture(tColor, vUv + d * 10.0);
      h += t1.a + 0.6 * t2.a;
      hc += t1.rgb * t1.a + 0.6 * t2.rgb * t2.a;
    }
    // Seasons: while the festival's lights are up, a halo takes the colour of what glows.
    vec3 warm = uFestive > 0.0 ? mix(uLampWarm, hc / max(h, 1e-3), uFestive * 0.7) : uLampWarm;
    h = clamp(h / 8.0, 0.0, 1.0);
    g += warm * h * uHalo * uGlow * (1.0 - glow) * 0.55;
  }

#ifdef PERSP
  // Fly mode: the stars and the moon belong to the sky, not to the screen. A pixel's direction is
  // laid flat (seen from straight below, so the sky's every direction has one place) and the same
  // stars are drawn there at the same size in pixels as on the orbit camera's page. Down a narrow
  // field of view (uFlat, a dolly zoom out to the builder's view) they give way to the page's own.
  vec2 ndcS = vUv * 2.0 - 1.0;
  vec3 dirS = normalize(uForward + uRight * ndcS.x + uUp * ndcS.y);
  float skyUp = smoothstep(0.0, 0.08, dirS.y);
  vec3 gSky = g;
  if (uStars > 0.0 && skyUp > 0.0 && uFlat < 1.0) {
    vec2 fs = dirS.xz / (1.0 + dirS.y) * 640.0;
    vec2 sc = fs / 27.0; vec2 ci = floor(sc); vec2 f = fract(sc) - 0.5;
    float r = h1(ci);
    vec2 d = (f - (vec2(h1(ci + 1.7), h1(ci + 5.3)) - 0.5) * 0.7) * 27.0;
    float size = 0.7 + 1.5 * h1(ci + 9.1);
    float twinkle = 0.7 + 0.3 * sin(uTime * (0.8 + r * 2.0) + r * 40.0);
    float star = 1.0 - smoothstep(size * 0.55, size, length(d));
    star = max(star, (1.0 - smoothstep(0.0, 0.5, min(abs(d.x), abs(d.y)))) * (1.0 - smoothstep(size, size * 2.6, length(d))) * step(1.6, size));
    gSky = mix(gSky, uStar, star * step(0.82, r) * twinkle * uStars * bg * skyUp);
    // The moon: the orbit camera's drawing, laid on the sky in the moon's direction.
    vec3 mr = normalize(cross(uMoon, vec3(0.0, 1.0, 0.0)));
    vec3 mu = cross(mr, uMoon);
    float facing = dot(dirS, uMoon);
    vec2 q = vec2(dot(dirS, mr), dot(dirS, mu)) / max(facing, 0.05) * 560.0 * step(0.0, facing);
    q += vec2(1e4) * (1.0 - step(0.0, facing));
    float md = length(q);
    float moon = 1.0 - smoothstep(26.0, 27.5, md);
    float bite = 1.0 - smoothstep(24.0, 25.5, length(q - vec2(11.0, 6.0)));
    float lit = moon * (1.0 - bite * 0.85);
    float mrim = (1.0 - smoothstep(0.0, 1.2, abs(md - 26.5))) * 0.5;
    gSky = mix(gSky, uStar * 1.04, lit * uStars * bg * (0.8 + 0.2 * n2(q * 0.12)));
    gSky = mix(gSky, uInk, mrim * uStars * bg * 0.5);
  }
#define PAGE_STARS (uFlat > 0.0)
#else
#define PAGE_STARS true
#endif
  if (uStars > 0.0 && PAGE_STARS) {
    vec2 sc = fc / 27.0; vec2 ci = floor(sc); vec2 f = fract(sc) - 0.5;
    float r = h1(ci);
    vec2 d = (f - (vec2(h1(ci + 1.7), h1(ci + 5.3)) - 0.5) * 0.7) * 27.0;
    float size = 0.7 + 1.5 * h1(ci + 9.1);
    float twinkle = 0.7 + 0.3 * sin(uTime * (0.8 + r * 2.0) + r * 40.0);
    float star = 1.0 - smoothstep(size * 0.55, size, length(d));
    // the bigger ones are drawn as a little four-point sparkle
    star = max(star, (1.0 - smoothstep(0.0, 0.5, min(abs(d.x), abs(d.y)))) * (1.0 - smoothstep(size, size * 2.6, length(d))) * step(1.6, size));
    g = mix(g, uStar, star * step(0.82, r) * twinkle * uStars * bg);
    // L10: the moon, a pale disc with a pencilled rim, high on the page's right, on bare paper only.
    vec2 mc = vec2(uOut.x / uPR - 120.0, uOut.y / uPR - 110.0);
    float md = length(fc - mc);
    float moon = 1.0 - smoothstep(26.0, 27.5, md);
    float bite = 1.0 - smoothstep(24.0, 25.5, length(fc - mc - vec2(11.0, 6.0)));
    float lit = moon * (1.0 - bite * 0.85);
    float mrim = (1.0 - smoothstep(0.0, 1.2, abs(md - 26.5))) * 0.5;
    g = mix(g, uStar * 1.04, lit * uStars * bg * (0.8 + 0.2 * n2(fc * 0.12)));
    g = mix(g, uInk, mrim * uStars * bg * 0.5);
    // L10: rarely, a shooting star: in one window of ~23 s in four, a short bright streak across the
    // paper that draws itself and is gone in under a second.
    float win = floor(uTime / 23.0);
    float tw = uTime - win * 23.0;
    if (h1(vec2(win, 7.7)) > 0.75 && tw < 0.9) {
      vec2 s0 = vec2(h1(vec2(win, 1.3)), 0.55 + 0.4 * h1(vec2(win, 2.9))) * uOut / uPR;
      vec2 sd = normalize(vec2(-1.0, -0.45 - 0.3 * h1(vec2(win, 4.1))));
      float len = 140.0 * tw / 0.9;
      vec2 rel = fc - s0;
      float along = dot(rel, sd), off = abs(dot(rel, vec2(-sd.y, sd.x)));
      float trail = step(0.0, along) * step(along, len) * (along / max(len, 1.0));
      float fadeOut = 1.0 - smoothstep(0.6, 0.9, tw);
      g = mix(g, uStar, (1.0 - smoothstep(0.4, 1.4, off)) * trail * fadeOut * uStars * bg);
    }
  }
#ifdef PERSP
  g = mix(gSky, g, uFlat);
#endif

  // Seasons: mist. It lies low, thickest at the water and thinning up the hills, in slow banks that
  // drift; it is read at the world point under the pixel, so it stays put when the view turns.
  float mist = 0.0;
  if (uFog > 0.0) {
    float dd = texture(tDepth, vUv).x;
    vec2 ndc = vUv * 2.0 - 1.0;
#ifdef PERSP
    // (Fly mode: along the pixel's ray. Bare sky has no point under it; the far plane stands in.)
    vec3 wp = uEye + (uForward + uRight * ndc.x + uUp * ndc.y) * linZ(dd);
#else
    vec3 wp = uEye + uRight * ndc.x + uUp * ndc.y + uForward * (uNear + dd * uDepthRange);
#endif
    float banks = n2(wp.xz * 0.13 + uTime * vec2(0.025, 0.01)) * 0.65 + n2(wp.xz * 0.41 - uTime * 0.02) * 0.35;
    float low = 1.0 - smoothstep(uFogY + 0.05, uFogY + 2.8, wp.y + (banks - 0.5) * 1.6);
    mist = uFog * mix(low * (0.45 + 0.55 * banks), 0.35, bg) * (1.0 - glow * 0.7);
    g = mix(g, uFogCol, clamp(mist, 0.0, 0.85));
  }
  float dens = mix(1.0, 0.8 + 0.2 * pen.w, steady);
  dens *= 1.0 - 0.55 * clamp(mist, 0.0, 1.0);
  // Seasons: a small light glowing is not swallowed by its own outline.
  if (uFestive > 0.0) dens *= 1.0 - glow * uFestive * 0.6;
#ifdef DIORAMA
  // Keep one-pixel highlights and white lettering from being swallowed by seams.
  float white = smoothstep(0.63, 0.87, min(g.r, min(g.g, g.b))) * (1.0 - bg);
  dens *= 1.0 - 0.85 * white;
#endif
  g = mix(g, uInk, clamp(e * 1.15, 0.0, 1.0) * dens);

  // Paper grain, after everything: per-pixel tooth, short fibres, soft mottling, the odd fleck.
  float speck = h1(floor(fc)) - 0.5;
  float fibre = n2(vec2(fc.x * 0.08 + fc.y * 0.03, fc.y * 0.9 - fc.x * 0.25)) - 0.5;
  float mott = (n2(fc * 0.011) - 0.5) + 0.6 * (n2(fc * 0.032 + 5.0) - 0.5);
  float fleck = step(0.9965, h1(floor(fc * 0.5) + 3.1));
  float grain = speck * 0.05 + fibre * 0.04 + mott * 0.05 - fleck * 0.06;
  float page = 0.4 + 0.6 * dot(uTint, vec3(0.3333));     // darker paper shows less tooth
  g += uPaperAmt * grain * mix(0.36, 1.0, bg) * page * (1.0 - glow);
#ifdef DIORAMA
  // Preserve the page colour through the palette pass. Ink and cloud washes still render.
  if (bg > 0.5 && e <= 0.0 && glow == 0.0) {
#ifdef PIXEL_ART
    oColor = vec4(col, 0.0);
#else
    oColor = vec4(col, 1.0);
#endif
    return;
  }
#ifndef PIXEL_ART
  // Preserve the illustrated colour grade without palette reduction or another pass.
  g = clamp((mix(vec3(dot(g, LUM)), g, 1.12) - 0.5) * 1.045 + 0.5, 0.0, 1.0);
#endif
#endif
#if defined(DIORAMA) && defined(PIXEL_ART) && !defined(PERSP)
  // Feather the canvas perimeter and the organic water rim back into paper.
  vec2 pageEdge = min(vUv, 1.0 - vUv);
  float coverage = smoothstep(0.0, 0.075, min(pageEdge.x, pageEdge.y));
  vec2 mapNdc = vUv * 2.0 - 1.0;
  vec3 ray = uEye + uRight * mapNdc.x + uUp * mapNdc.y;
  vec3 hit = ray + uForward * ((uFogY - ray.y) / min(uForward.y, -0.01));
  float depth = texture(tDepth, vUv).x;
  float surfaceY = (ray + uForward * (uNear + depth * uDepthRange)).y;
  if (bg > 0.5 || abs(surfaceY - uFogY) < 0.12) {
    vec2 fromCenter = hit.xz - vec2(24.0);
    float a = atan(fromCenter.y, fromCenter.x);
    // Keep this profile in sync with radius(a) in world/water.ts.
    float shore = 1.2 * (33.8 - 2.2*cos(4.0*a) + 2.1*sin(3.0*a+1.0)
      + 2.05*sin(7.0*a) + 1.14*cos(11.0*a+1.5) + 0.45*cos(17.0*a));
    coverage *= smoothstep(0.15, 4.2, shore - length(fromCenter));
  }
  oColor = vec4(g, coverage);
#else
  oColor = vec4(g, 1.0);
#endif
#endif
}
`;var uf=!0,Yc={width:.95,strength:.9},iM=1,rM=1.25,sM=1.05,oM=2.5,qc={quantize:!0,overviewStrength:.43,paletteStrength:.8,outline:.99},Ra=()=>Math.min(2,globalThis.devicePixelRatio||1),hf=n=>Math.min(48/45,48*n/100);function aM(n,e){let t=oi.smoothstep(n,sM,oM),i=(r,s)=>r+(s-r)*t;return{block:Math.round(i(iM,Math.max(2,rM*e))),strength:qc.quantize?i(qc.overviewStrength,qc.paletteStrength):0,ink:qc.outline*i(.86,1),lineWidth:i(.85,1)}}var lM=`
211c2d 30273b 41344a 4c4559 676074 898397 b2adad ded5c6
472c31 654038 84503a 9e684a b78255 d49b64 eab97d f4d1a0
655150 80665b 9a8071 b79679 ceac88 dfc59e f0dcba ffeaca
243648 305166 467589 559695 6bbdb6 88d7cc b2e6db e0f4e9
4a7095 568ebc 73acd9 8ec3ea 9dcef1 b2dcf7 cceafa e4f4ff
273f46 325951 41725a 579360 77ac65 99c875 b9df8d dbefa9
495333 647642 839c52 a0b964 bbd481 d0e599 e1efb7 eaf3d5
802e39 b4363a d74b3e f06447 ff9054 ffb133 ffd569 fff5b4
62529e 8564b8 b789c9 f497ad f3e4c9 f6eddd fbf6ec fffefa`;function S0(n,e,t){let i=Math.cbrt(.4122*n+.5363*e+.0515*t),r=Math.cbrt(.2119*n+.6807*e+.1074*t),s=Math.cbrt(.0883*n+.2817*e+.63*t);return[.21045*i+.79362*r-.00407*s,1.978*i-2.429*r+.451*s,.026*i+.783*r-.809*s]}function cM(){let n=lM.trim().split(/\s+/).map(s=>{let o=new Tt("#"+s);return{p:S0(o.r,o.g,o.b),rgb:parseInt(s,16)}}),e=32,t=new Uint8Array(e**3*4),i=Array.from({length:e},(s,o)=>new Tt(o/(e-1),0,0).convertSRGBToLinear().r);for(let s=0;s<e**3;s++){let[o,a,l]=S0(i[s%e],i[Math.floor(s/e)%e],i[Math.floor(s/(e*e))]),c=1/0,u=0;for(let{p:d,rgb:h}of n){let f=(o-d[0])**2+1.45*((a-d[1])**2+(l-d[2])**2);f<c&&(c=f,u=h)}t.set([u>>16,u>>8&255,u&255,255],s*4)}let r=new zr(t,e,e,e);return r.minFilter=r.magFilter=Ut,r.needsUpdate=!0,r}function w0(n){let e=new cn(1,1,{minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),t=cM(),i=new on({glslVersion:un,vertexShader:or,depthTest:!1,depthWrite:!1,uniforms:{picture:{value:e.texture},palette:{value:t},strength:{value:0},block:{value:1}},fragmentShader:`
      precision highp float;
      uniform sampler2D picture;
      uniform highp sampler3D palette;
      uniform float strength;
      uniform float block;
      out vec4 color;
      void main(){
        ivec2 last = textureSize(picture, 0) - 1;
        int size = max(1, int(block));
        ivec2 p = ivec2(gl_FragCoord.xy);
        ivec2 samplePixel = (p / size) * size + ivec2(size / 2);
        vec4 sampleColor = texelFetch(picture, min(samplePixel, last), 0);
        const vec3 paperColor = vec3(253., 253., 251.) / 255.;
        if (sampleColor.a == 0.0) { color = vec4(paperColor, 1.); return; }
        vec3 c=sampleColor.rgb;
        float light=dot(c,vec3(.299,.587,.114));
        vec3 graded=clamp((mix(vec3(light),c,1.12)-.5)*1.045+.5,0.,1.);
        vec3 ramp=texture(palette,(graded*31.+.5)/32.).rgb;
        // Retain fine variations in pale highlights.
        float paper=smoothstep(.84,.95,light)*step(c.b,c.r);
        color=vec4(mix(paperColor, mix(graded,ramp,strength*(1.-.78*paper)), sampleColor.a),1.);
      }`}),r=new pn(n,i);return r.frustumCulled=!1,{target:e,scene:new Sn().add(r),update(s,o,a){let l=aM(s/hf(o),a);return i.uniforms.block.value=l.block,i.uniforms.strength.value=l.strength,l},dispose(){e.dispose(),i.dispose(),t.dispose()}}}function jr(n,e,t){return n|t<<6|e<<12}function Zi(n){return n&63}function ar(n){return n>>12}function Ki(n){return n>>6&63}function An(n,e){return n>=0&&n<48&&e>=0&&e<48}function tn(n,e){return n+e*48}var Ca=[[0,-1],[1,0],[0,1],[-1,0]];var uM=Math.ceil(48/16),hM=Math.ceil(48/16);function fM(n,e){return{cx:n,cz:e,x0:n*16,z0:e*16,x1:Math.min(48,(n+1)*16)-1,z1:Math.min(48,(e+1)*16)-1}}function ff(){let n=[];for(let e=0;e<hM;e++)for(let t=0;t<uM;t++)n.push(fM(t,e));return n}function kn(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function dt(n,e,t){return[1,0,0,0,0,1,0,0,0,0,1,0,n,e,t,1]}function lr(n,e=n,t=n){return[n,0,0,0,0,e,0,0,0,0,t,0,0,0,0,1]}function In(n){let e=Math.cos(n),t=Math.sin(n);return[1,0,0,0,0,e,t,0,0,-t,e,0,0,0,0,1]}function _i(n){let e=Math.cos(n),t=Math.sin(n);return[e,0,-t,0,0,1,0,0,t,0,e,0,0,0,0,1]}function Qn(n){let e=Math.cos(n),t=Math.sin(n);return[e,t,0,0,-t,e,0,0,0,0,1,0,0,0,0,1]}function ws(n,e){let t=new Array(16);for(let i=0;i<4;i++)for(let r=0;r<4;r++)t[i*4+r]=n[r]*e[i*4]+n[4+r]*e[i*4+1]+n[8+r]*e[i*4+2]+n[12+r]*e[i*4+3];return t}function _t(...n){let e=kn();for(let t of n)e=ws(e,t);return e}function Zc(n,e,t,i){return[e[0],e[1],e[2],0,t[0],t[1],t[2],0,i[0],i[1],i[2],0,n[0],n[1],n[2],1]}function Kc(n,e){return[n[0]*e[0]+n[4]*e[1]+n[8]*e[2]+n[12],n[1]*e[0]+n[5]*e[1]+n[9]*e[2]+n[13],n[2]*e[0]+n[6]*e[1]+n[10]*e[2]+n[14]]}function df(n){return[n[12],n[13],n[14]]}var pf=new Map,dM=0;function nn(n,e,t={}){let i=pf.get(n);if(i)return i.values;let r={...e};return pf.set(n,{name:n,values:r,ranges:t,defaults:{...e}}),r}function E0(){return[...pf.values()].sort((n,e)=>n.name<e.name?-1:n.name>e.name?1:0)}function Tr(){return dM}var T0=.35,A0=[0,1,0];function $c(n,e,t){let i=Math.hypot(e,t)||1,r=e/i,s=t/i;return Zc(n,[s,0,-r],A0,[r,0,s])}function pM(n,e,t=0){let[i,r]=Ca[e];return $c([Zi(n)+.5+.5*i,ar(n)*.8+t,Ki(n)+.5+.5*r],i,r)}var mM={c:[0,0],n:[0,-1],e:[1,0],s:[0,1],w:[-1,0],ne:[1,-1],se:[1,1],sw:[-1,1],nw:[-1,-1]};function gM(n,e,t){let[i,r]=mM[e],s=[Zi(n)+.5+i*T0,ar(n)*.8,Ki(n)+.5+r*T0];return t!==void 0?$c(s,Ca[t][0],Ca[t][1]):e==="c"?$c(s,0,1):$c(s,-i,-r)}function R0(n){return n.dir!==void 0?pM(n.cell,n.dir,.8/2):Zc([Zi(n.cell)+.5,(ar(n.cell)+1)*.8,Ki(n.cell)+.5],[1,0,0],A0,[0,0,1])}function C0(n,e){if("socket"in n){let t=e(n.socket);return t?{frame:Array.from(t),span:0}:null}if("from"in n){let t=e(n.from),i=e(n.to);if(!t||!i)return null;let r=df(t),s=df(i),o=[s[0]-r[0],s[1]-r[1],s[2]-r[2]],a=Math.hypot(o[0],o[1],o[2]);if(a===0)return{frame:Array.from(t),span:0};let l=[o[0]/a,o[1]/a,o[2]/a],c=[-l[2],0,l[0]],u=Math.hypot(c[0],c[2]);c=u<1e-6?[0,0,1]:[c[0]/u,0,c[2]/u];let d=[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]];return{frame:Zc(r,l,d,c),span:a}}return{frame:gM(n.cell,n.pos,n.face),span:0}}function P0(n){let{shape:e,dressing:t}=n,i=n.anchors instanceof Map?h=>n.anchors.get(h):h=>n.anchors[h],r=new Map;for(let h of e.sockets)r.set(h.id,h);let s=new Map,o=new Map;if(t){for(let h of t.sockets)r.set(h.id,h);for(let h of t.props)s.set(h.id,h),o.set(h.id,h);for(let h of t.actors)s.set(h.id,h)}let a=new Map,l=new Map,c=new Set,u=h=>{let f=a.get(h);if(f!==void 0)return f;let m=r.get(h),x=null;if(m&&!c.has(`s:${h}`)){c.add(`s:${h}`);let p=i(h);if(p)x=Array.from(p);else{let g=m.owner!==void 0?o.get(m.owner):void 0;if(g){let y=d(g.id),_=y?n.propOutput?.(g,y.span)?.anchors?.[m.name??m.type]:void 0;y&&_&&(x=ws(y.frame,_))}x??=R0(m)}c.delete(`s:${h}`)}return a.set(h,x),x},d=h=>{let f=l.get(h);if(f!==void 0)return f;let m=s.get(h),x=null;return m&&m.at&&!c.has(`i:${h}`)&&(c.add(`i:${h}`),x=C0(m.at,u),c.delete(`i:${h}`)),l.set(h,x),x};return{socket:u,item:d}}function Qr(n,e){return e=Math.imul(e,3432918353),e=e<<15|e>>>17,e=Math.imul(e,461845907),n^=e,n=n<<13|n>>>19,Math.imul(n,5)+3864292196|0}function L0(n){return n^=n>>>16,n=Math.imul(n,2246822507),n^=n>>>13,n=Math.imul(n,3266489909),n^=n>>>16,n>>>0}var D0=new Float64Array(1),I0=new Uint32Array(D0.buffer);function wo(n,...e){let t=Qr(2538058380,n|0);for(let i=0;i<e.length;i++){let r=e[i];if(typeof r=="number")Number.isInteger(r)&&r>=-2147483648&&r<=4294967295?t=Qr(t,r|0):(D0[0]=r,t=Qr(Qr(t,I0[0]|0),I0[1]|0)),t=Qr(t,110);else{for(let s=0;s<r.length;s++)t=Qr(t,r.charCodeAt(s));t=Qr(t,115+r.length)}}return L0(t^e.length)}function Bt(n,...e){return wo(n,...e)/4294967296}function Pa(n,...e){let t=n|0;for(let i=0;i<e.length;i++)t=Qr(t,e[i]|0);return L0(t)}var Wn=9,Pe={none:0,grass:1,shingles:2,earth:3,stone:4,paving:5,planks:6,glass:7,marble:8,sand:9,rock:10,water:11,plaster:12,brick:13,cobbles:14,thatch:15,timber:16,leaves:17,bark:18,stripes:19,crops:20,cloth:21,metal:22,dirt:23,foam:24,glow:25,planksAcross:26,ocean:42,display:41,beam:27};function bn(n){if(typeof n=="number")return[n>>16&255,n>>8&255,n&255];if(typeof n=="string"){let e=n.startsWith("#")?n.slice(1):n,t=e.length===3?e.replace(/./g,"$&$&"):e,i=Number.parseInt(t,16);if(t.length!==6||Number.isNaN(i))throw new Error(`parseColor: '${n}' is not #rrggbb`);return[i>>16&255,i>>8&255,i&255]}return[n[0],n[1],n[2]]}var an=class n{pos=[];nor=[];col=[];pat=[];ink=[];edg=[];swy=[];inkBase;state;matrix=kn();stack=[];isIdentity=!0;flip=!1;normalMat=[1,0,0,0,1,0,0,0,1];constructor(e={}){this.inkBase=wo(7262,e.ink??0),this.state={r:255,g:255,b:255,pattern:0,ink:this.inkOf(0),edge:Wn,sway:0}}setColor(e){let[t,i,r]=bn(e);return this.state.r=t,this.state.g=i,this.state.b=r,this}setPattern(e){return this.state.pattern=e&255,this}setInk(e){return this.state.ink=this.inkOf(e),this}setInkId(e){return this.state.ink=e&65535,this}inkOf(e){return wo(this.inkBase,e)%65535+1}setEdge(e){return this.state.edge=e,this}setSway(e){return this.state.sway=e,this}with(e,t){let i={...this.state};e.color!==void 0&&this.setColor(e.color),e.pattern!==void 0&&this.setPattern(e.pattern),e.ink!==void 0&&this.setInk(e.ink),e.inkId!==void 0&&this.setInkId(e.inkId),e.edge!==void 0&&this.setEdge(e.edge),e.sway!==void 0&&this.setSway(e.sway);try{t()}finally{this.state=i}return this}push(e){return this.stack.push(this.matrix),e&&this.transform(e),this}pop(){let e=this.stack.pop();if(!e)throw new Error("MeshBuilder.pop: nothing to pop");return this.setMatrix(e),this}at(e,t){this.push(e);try{t()}finally{this.pop()}return this}transform(e){return this.setMatrix(ws(this.matrix,e)),this}translate(e,t,i){return this.transform(dt(e,t,i))}rotateX(e){return this.transform(In(e))}rotateY(e){return this.transform(_i(e))}rotateZ(e){return this.transform(Qn(e))}scale(e,t=e,i=e){return this.transform(lr(e,t,i))}resetTransform(){return this.setMatrix(kn()),this}setMatrix(e){this.matrix=e;let t=e[0],i=e[1],r=e[2],s=e[4],o=e[5],a=e[6],l=e[8],c=e[9],u=e[10];this.isIdentity=t===1&&o===1&&u===1&&i===0&&r===0&&s===0&&a===0&&l===0&&c===0&&e[12]===0&&e[13]===0&&e[14]===0;let d=t*(o*u-a*c)-s*(i*u-r*c)+l*(i*a-r*o);this.flip=d<0;let h=d<0?-1:1;this.normalMat=[h*(o*u-a*c),h*(r*c-i*u),h*(i*a-r*o),h*(a*l-s*u),h*(t*u-r*l),h*(r*s-t*a),h*(s*c-o*l),h*(i*l-t*c),h*(t*o-i*s)]}tri(e,t,i,r){return this.emit([e,t,i],r),this}quad(e,t,i,r,s){if(s&&(s.colors||s.edge||s.normals)){let o=(l,c,u)=>({colors:s.colors&&[s.colors[l],s.colors[c],s.colors[u]],edge:s.edge&&[s.edge[l],s.edge[c],s.edge[u]],normals:s.normals&&[s.normals[l],s.normals[c],s.normals[u]]}),a=s.normals?void 0:mf(e,t,i,r);this.emit([e,t,i],o(0,1,2),a),this.emit([e,i,r],o(0,2,3),a)}else{let o=mf(e,t,i,r);this.emit([e,t,i],void 0,o),this.emit([e,i,r],void 0,o)}return this}polygon(e,t){if(e.length<3)return this;let i=F0(e),r=Math.abs(i[0]),s=Math.abs(i[1]),o=Math.abs(i[2]),a=e.map(u=>s>=r&&s>=o?[u[2],u[0]]:r>=o?[u[1],u[2]]:[u[0],u[1]]),l=s>=r&&s>=o?i[1]:r>=o?i[0]:i[2],c=N0(a);for(let[u,d,h]of c){let f=l>=0?[u,d,h]:[u,h,d];this.emit([e[f[0]],e[f[1]],e[f[2]]],t?.normals&&{normals:[t.normals[f[0]],t.normals[f[1]],t.normals[f[2]]]},t?.normals?void 0:i)}return this}box(e,t,i={}){let[r,s,o]=e,[a,l,c]=t,u=m=>i.only?i.only.includes(m):!i.skip?.includes(m),d=l-s,h=i.bevelTop?{edge:[d,d,0,0]}:void 0,f=i.bevelTop?{edge:[d,0,0,d]}:void 0;return u("top")&&this.quad([r,l,c],[a,l,c],[a,l,o],[r,l,o]),u("bottom")&&this.quad([a,s,o],[a,s,c],[r,s,c],[r,s,o]),u("s")&&this.quad([r,s,c],[a,s,c],[a,l,c],[r,l,c],h),u("n")&&this.quad([r,s,o],[r,l,o],[a,l,o],[a,s,o],f),u("e")&&this.quad([a,s,c],[a,s,o],[a,l,o],[a,l,c],h),u("w")&&this.quad([r,s,c],[r,l,c],[r,l,o],[r,s,o],f),this}boxAt(e,t,i){let[r,s,o]=e,[a,l,c]=t;return this.box([r-a/2,s,o-c/2],[r+a/2,s+l,o+c/2],i)}extrude(e,t,i,r={}){let s=e.length;if(s<3)return this;let o=0;for(let u=0;u<s;u++){let d=e[u],h=e[(u+1)%s];o+=d[0]*h[1]-h[0]*d[1]}let a=o>=0?e:[...e].reverse(),l=u=>{let d=a[u],h=a[(u+1)%s],f=h[0]-d[0],m=h[1]-d[1],x=Math.hypot(f,m)||1;return[m/x,0,-f/x]};for(let u=0;u<s;u++){let d=a[u],h=a[(u+1)%s],f=[h[0],t,h[1]],m=[d[0],t,d[1]],x=[d[0],i,d[1]],p=[h[0],i,h[1]];if(r.smooth){let g=l(u),y=l((u+s-1)%s),_=l((u+1)%s),b=Ia([g[0]+y[0],0,g[2]+y[2]]),w=Ia([g[0]+_[0],0,g[2]+_[2]]);this.quad(f,m,x,p,{normals:[w,b,b,w]})}else this.quad(f,m,x,p)}let c=r.cap??"both";if(c!=="none"){let u=N0(a);for(let[d,h,f]of u){let m=(x,p)=>[a[x][0],p,a[x][1]];(c==="both"||c==="top")&&this.emit([m(d,i),m(f,i),m(h,i)],void 0,[0,1,0]),(c==="both"||c==="bottom")&&this.emit([m(d,t),m(h,t),m(f,t)],void 0,[0,-1,0])}}return this}lathe(e,t={}){let i=Math.max(3,Math.floor(t.segments??12)),r=t.smooth??!0,s=t.start??0,o=t.sweep??Math.PI*2,a=(d,h,f)=>[d*Math.cos(f),h,d*Math.sin(f)];for(let d=0;d+1<e.length;d++){let[h,f]=e[d],[m,x]=e[d+1];if(h===0&&m===0)continue;let p=m-h,g=x-f,y=Math.hypot(p,g)||1,_=g/y,b=-p/y;for(let w=0;w<i;w++){let S=s+o*w/i,v=s+o*(w+1)/i,M=a(h,f,v),P=a(h,f,S),R=a(m,x,S),C=a(m,x,v);if(r){let L=[_*Math.cos(S),b,_*Math.sin(S)],B=[_*Math.cos(v),b,_*Math.sin(v)];h===0?this.emit([M,R,C],{normals:[B,L,B]}):m===0?this.emit([M,P,R],{normals:[B,L,L]}):this.quad(M,P,R,C,{normals:[B,L,L,B]})}else h===0?this.emit([M,R,C]):m===0?this.emit([M,P,R]):this.quad(M,P,R,C)}}let l=(d,h,f)=>{for(let m=0;m<i;m++){let x=s+o*m/i,p=s+o*(m+1)/i;f?this.emit([[0,h,0],a(d,h,p),a(d,h,x)],void 0,[0,1,0]):this.emit([[0,h,0],a(d,h,x),a(d,h,p)],void 0,[0,-1,0])}},c=e[0],u=e[e.length-1];return t.capBottom&&c&&c[0]>0&&l(c[0],c[1],!1),t.capTop&&u&&u[0]>0&&l(u[0],u[1],!0),this}add(e,t){let i=e instanceof n?e.build():e;t&&this.push(t);let r=i.position.length/3,s=i.position,o=i.normal;for(let a=0;a<r;a+=3){let l=this.flip?[a+2,a+1,a]:[a,a+1,a+2];for(let c of l)this.pushVertex(s[c*3],s[c*3+1],s[c*3+2],o[c*3],o[c*3+1],o[c*3+2]),this.col.push(i.color[c*3],i.color[c*3+1],i.color[c*3+2]),this.pat.push(i.pattern[c]),this.ink.push(i.inkId[c]),this.edg.push(i.edge[c]),this.swy.push(i.sway[c])}return t&&this.pop(),this}get vertexCount(){return this.pos.length/3}get triangleCount(){return this.pos.length/9}build(){return{position:new Float32Array(this.pos),normal:new Float32Array(this.nor),color:new Uint8Array(this.col),pattern:new Uint8Array(this.pat),inkId:new Uint16Array(this.ink),edge:new Float32Array(this.edg),sway:new Float32Array(this.swy)}}pushVertex(e,t,i,r,s,o){if(this.isIdentity){this.pos.push(e,t,i),this.nor.push(r,s,o);return}let a=this.matrix,l=this.normalMat;this.pos.push(a[0]*e+a[4]*t+a[8]*i+a[12],a[1]*e+a[5]*t+a[9]*i+a[13],a[2]*e+a[6]*t+a[10]*i+a[14]);let c=l[0]*r+l[1]*s+l[2]*o,u=l[3]*r+l[4]*s+l[5]*o,d=l[6]*r+l[7]*s+l[8]*o,h=Math.hypot(c,u,d)||1;this.nor.push(c/h,u/h,d/h)}emit(e,t,i){let r=t||void 0,s=r?.normals?void 0:i??mf(e[0],e[1],e[2]);if(s&&s[0]===0&&s[1]===0&&s[2]===0)return;let o=this.state,a=this.flip?[2,1,0]:[0,1,2];for(let l of a){let c=e[l],u=r?.normals?Ia(r.normals[l]):s;if(this.pushVertex(c[0],c[1],c[2],u[0],u[1],u[2]),r?.colors){let[h,f,m]=bn(r.colors[l]);this.col.push(h,f,m)}else this.col.push(o.r,o.g,o.b);this.pat.push(o.pattern),this.ink.push(o.ink),this.edg.push(r?.edge?r.edge[l]:o.edge);let d=typeof o.sway=="function"?o.sway(c[0],c[1],c[2]):o.sway;this.swy.push(d<0?0:d>1?1:d)}}};function Ia(n){let e=Math.hypot(n[0],n[1],n[2]);return e===0?[0,0,0]:[n[0]/e,n[1]/e,n[2]/e]}function mf(n,e,t,i){if(i)return F0([n,e,t,i]);let r=e[0]-n[0],s=e[1]-n[1],o=e[2]-n[2],a=t[0]-n[0],l=t[1]-n[1],c=t[2]-n[2];return Ia([s*c-o*l,o*a-r*c,r*l-s*a])}function F0(n){let e=0,t=0,i=0;for(let r=0;r<n.length;r++){let s=n[r],o=n[(r+1)%n.length];e+=(s[1]-o[1])*(s[2]+o[2]),t+=(s[2]-o[2])*(s[0]+o[0]),i+=(s[0]-o[0])*(s[1]+o[1])}return Ia([e,t,i])}function N0(n){let e=n.length;if(e<3)return[];let t=0;for(let l=0;l<e;l++){let c=n[l],u=n[(l+1)%e];t+=c[0]*u[1]-u[0]*c[1]}let i=[];for(let l=0;l<e;l++)i.push(t>=0?l:e-1-l);let r=(l,c,u)=>{let d=n[l],h=n[c],f=n[u];return(h[0]-d[0])*(f[1]-d[1])-(h[1]-d[1])*(f[0]-d[0])},s=(l,c,u,d)=>r(l,c,d)>=0&&r(c,u,d)>=0&&r(u,l,d)>=0,o=[],a=e*e+8;for(;i.length>3&&a-- >0;){let l=!1;for(let c=0;c<i.length;c++){let u=i[(c+i.length-1)%i.length],d=i[c],h=i[(c+1)%i.length];if(r(u,d,h)<=0)continue;let f=!0;for(let m of i)if(!(m===u||m===d||m===h)&&s(u,d,h,m)){f=!1;break}if(f){o.push([u,d,h]),i.splice(c,1),l=!0;break}}l||i.splice(0,1)}return i.length===3&&o.push([i[0],i[1],i[2]]),o}function k0(n){let e=0;for(let r of n)e+=r.position.length/3;let t={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Uint8Array(e*3),pattern:new Uint8Array(e),inkId:new Uint16Array(e),edge:new Float32Array(e),sway:new Float32Array(e)},i=0;for(let r of n)t.position.set(r.position,i*3),t.normal.set(r.normal,i*3),t.color.set(r.color,i*3),t.pattern.set(r.pattern,i),t.inkId.set(r.inkId,i),t.edge.set(r.edge,i),t.sway.set(r.sway,i),i+=r.position.length/3;return t}var li=nn("season",{days:3,blend:.6,start:1/3,holdSpring:.45,holdSummer:.5,holdAutumn:.58,holdWinter:.35,holdFestival:.84,festivalStart:.667,festivalUp:.08,festivalEnd:.975,festivalDown:.05},{days:[1,12,1],blend:[.1,2,.05],start:[0,1,.01],holdSpring:[0,1,.01],holdSummer:[0,1,.01],holdAutumn:[0,1,.01],holdWinter:[0,1,.01],holdFestival:[0,1,.01],festivalStart:[0,1,.01],festivalUp:[.01,.3,.01],festivalEnd:[0,1,.01],festivalDown:[.01,.3,.01]}),Ln=nn("weather",{spell:160,jitter:.45,ease:18,rushFor:6,rushEase:1.2,rushGround:20,settle:70,melt:110,soak:25,dry:140,rainInk:.55,flakeInk:.45,capDesktop:14e3,capPhone:4e3},{spell:[20,600,5],jitter:[0,.9,.05],ease:[2,60,1],rushFor:[1,20,.5],rushEase:[.2,6,.1],rushGround:[1,60,1],settle:[5,300,5],melt:[5,400,5],soak:[2,120,1],dry:[5,600,5],rainInk:[0,1,.01],flakeInk:[0,1,.01],capDesktop:[0,3e4,500],capPhone:[0,1e4,250]}),mn=nn("season-look",{springGreen:"#c4e88e",springMix:.35,autumnGrass:"#d9c579",autumnGrassMix:.8,leafYellow:"#f1c94f",leafOrange:"#ec9a43",leafRusset:"#cf6a3f",leafBrown:"#b88a55",frost:"#dfe4d6",frostMix:.6,snow:"#fbf9f4",snowShade:"#c9d2ec",snowEdge:.34,wet:"#c7c8cf",paperWinter:"#eef0f2",paperAutumn:"#f3eadb",paperGrey:"#e2e2de",ice:"#e3eef5",twig:"#c9a35c"});var Di=nn("time",{day:270,dusk:60,night:105,dawn:45,maxStep:.1});var La=["spring","summer","autumn","winter"],O0=["clear","cloudy","rain","storm","fog","wind","snow"],Mi=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)},U0=n=>Math.min(1,Math.max(0,n));function xM(){return(Di.day+Di.dusk+Di.night+Di.dawn)*Math.max(.01,li.days)*4}function B0(n){if(n==="festival")return(3+li.holdFestival)/4;let e={spring:li.holdSpring,summer:li.holdSummer,autumn:li.holdAutumn,winter:li.holdWinter}[n];return(La.indexOf(n)+e)/4}function Da(n,e){let t=((e-n)%1+1)%1;return t>.5&&(t-=1),t}function z0(n){let e=U0((n-li.festivalStart)/Math.max(.001,li.festivalUp)),t=1-U0((n-li.festivalEnd)/Math.max(.001,li.festivalDown));return Math.min(e,t)}function es(n){let e=(n%1+1)%1,t=e*4,i=Math.min(3,Math.floor(t)),r=t-i,s=Math.min(.49,Math.max(.001,li.blend/Math.max(.01,li.days)/2)),o={spring:0,summer:0,autumn:0,winter:0},a=La[i],l=La[(i+3)%4],c=La[(i+1)%4];if(r<s){let y=Mi((r+s)/(2*s));o[a]=y,o[l]=1-y}else if(r>1-s){let y=Mi((r-(1-s))/(2*s));o[c]=y,o[a]=1-y}else o[a]=1;let u=Object.keys(o).reduce((y,_)=>o[_]>o[y]?_:y,a),d=i===0?r:-1,h=i===2?Mi(r/.8):i===3?1:0,f=i===2?Mi((r-.5)/.48):i===3?1:i===0?1-Mi(r/.38):0,m=d>=0?Mi((d-.15)/.2)*(1-Mi((d-.7)/.25)):0,x=(y,_)=>y==="winter"?1:y==="autumn"?.55*Mi((_-.6)/.4):y==="spring"?.6*(1-Mi(_/.3)):0,p=o[a]*x(a,r)+o[l]*x(l,1)+o[c]*x(c,0),g=i===3?z0(r):i===0?z0(1+r):0;return{year:e,season:u,progress:u===a?r:u===c?0:1,weights:o,cold:p,turn:h,bare:f,blossom:m,festival:g}}var vM=Object.freeze(es(.375)),G0=Object.freeze({kind:"clear",rain:0,snow:0,cloud:0,fog:0,gust:0,cover:0,thaw:0,wet:0,flash:0});function gf(n){return n.season??vM}function xf(n){return n.weather??G0}var yM={clear:{spring:.32,summer:.5,autumn:.24,winter:.2},cloudy:{spring:.18,summer:.18,autumn:.22,winter:.22},rain:{spring:.3,summer:.1,autumn:.26,winter:.04},storm:{spring:.02,summer:.07,autumn:.02,winter:0},fog:{spring:.1,summer:.03,autumn:.14,winter:.08},wind:{spring:.08,summer:.12,autumn:.1,winter:.04},snow:{spring:0,summer:0,autumn:.02,winter:.42}};function bM(n,e,t){let i=0,r=O0.map(o=>{let a=0;for(let l of La)a+=yM[o][l]*t.weights[l];return o==="snow"&&(a*=t.weights.winter>.5?1:Mi((t.cold-.3)/.2)),i+=a,a}),s=Bt(n,"weather",e)*i;for(let o=0;o<r.length;o++)if(s-=r[o],s<0)return O0[o];return"clear"}function V0(n,e){switch(n){case"cloudy":return{precip:0,cloud:.62,fog:0,gust:.1};case"rain":return{precip:.45+.4*e,cloud:.8,fog:0,gust:.2};case"storm":return{precip:1,cloud:1,fog:0,gust:.85};case"fog":return{precip:0,cloud:.3,fog:.85,gust:0};case"wind":return{precip:0,cloud:.25,fog:0,gust:.9};case"snow":return{precip:.55+.4*e,cloud:.45,fog:.1,gust:.05};default:return{precip:0,cloud:0,fog:0,gust:0}}}function H0(n){return n.isDawn||n.isNight?1:n.isDusk?.55:1-.7*Mi((n.phase-.08)/.25)}function _M(n,e,t){if(t<=.3)return 0;let i=7,r=Math.floor(e/i),s=0;for(let o of[r-1,r]){if(Bt(n,"flash",o)>t*.75)continue;let a=e-(o*i+Bt(n,"flash",o,"at")*(i-1));a<0||a>.6||(s=Math.max(s,a<.07?1:a<.14?.35:a<.22?.8:Math.max(0,1-(a-.22)/.38)*.5))}return s}function MM(n){let e="auto",t=0,i=0,r="clear",s=Ln.spell*(1+Ln.jitter*(Bt(n,"spell",0)*2-1)),o=!1,a={...G0},l=0,c=()=>e==="auto"?Bt(n,"weather",i,"strength"):.75,u=()=>e==="auto"?r:e,d=x=>{let p=e;return p==="snow"?1:p==="rain"||p==="storm"?0:Mi((x.cold-.45)/.2)},h=(x,p,g)=>{i++;let y=p.weights.winter>.5;r=g??(y&&!o?"snow":bM(n,i,p)),o=y,s=x+Ln.spell*(1+Ln.jitter*(Bt(n,"spell",i)*2-1))},f=(x,p,g)=>x<p?Math.min(p,x+g):Math.max(p,x-g),m={get signal(){return a},get holding(){return e},hurry:0,step(x,p,g,y){if(e==="auto"){let L=0;for(;p>=s&&L++<64;)h(s,g)}let _=V0(u(),c()),b=t>0;t=Math.max(0,t-x);let w=Math.max(1+14*m.hurry,b?Ln.rushGround:1),S=b?x/Math.max(.05,Ln.rushEase):x*Math.min(w,4)/Math.max(.1,Ln.ease);l=f(l,_.precip,S);let v=d(g);a.rain=l*(1-v),a.snow=l*v,a.cloud=f(a.cloud,_.cloud,S),a.fog=f(a.fog,_.fog*H0(y),b?S:S*.5),a.gust=f(a.gust,_.gust,S),a.kind=u();let M=e==="snow"?0:1-Mi((g.cold-.4)/.2),P=a.cover;a.snow>.02?a.cover=Math.min(1,a.cover+a.snow*x*w/Math.max(1,Ln.settle)):M>0&&(a.cover=Math.max(0,a.cover-(M+a.rain*2)*x*w/Math.max(1,Ln.melt)));let R=a.cover<P?1:0;a.thaw=f(a.thaw,R,x/6);let C=a.rain+(R?.3:0);C>.02?a.wet=Math.min(1,a.wet+C*x*w/Math.max(1,Ln.soak)):a.wet=Math.max(0,a.wet-(1-.6*a.cloud)*x*w/Math.max(1,Ln.dry)),a.flash=u()==="storm"?_M(n,p,l):0},hold(x,p,g){x!==e&&(t=Ln.rushFor),e=x,x==="auto"&&h(p,g)},restart(x,p,g){e==="auto"&&h(x,p,g)},settle(x,p){let g=V0(u(),c());l=g.precip;let y=d(x);a.rain=l*(1-y),a.snow=l*y,a.cloud=g.cloud,a.fog=g.fog*H0(p),a.gust=g.gust,a.kind=u(),a.cover=a.snow>.02||x.cold>.6?1:0,a.thaw=0,a.wet=a.rain>.02?1:0,a.flash=0}};return m}function W0(n){let e=(li.start%1+1)%1,t="run",i=es(e),r=MM(n),s=null,o=.9;return{get season(){return i},get weather(){return r.signal},advance(a,l,c,u=!0){if(s!==null){let d=Da(e,s),h=d*(1-Math.exp(-a/o))+Math.sign(d)*Math.min(Math.abs(d),a*.004);e=((e+h)%1+1)%1,Math.abs(Da(e,s))<1e-4&&(e=s,s=null),r.hurry=1;let f=es(e).season;f!==i.season&&r.restart(l,es(e),f==="winter"?"snow":void 0)}else t==="run"&&u&&(e=(e+a/xM())%1),r.hurry=Math.max(0,r.hurry-a/4);i=es(e),r.step(a,l,i,c)},controls(a,l){return{holdSeason(c){let u=i.season;t=c,s=null,c!=="run"&&(e=B0(c)),i=es(e);let d=c==="festival"?"winter":c;d!=="run"&&d!==u&&r.restart(a(),i,d==="winter"?"snow":void 0)},glideSeason(c){if(t=c,c==="run"){s=null;return}s=B0(c),o=.9},scrubYear(c){s=(c%1+1)%1,o=.18;let u=es(s);t=u.festival>.5?"festival":u.season},get seasonHolding(){return t},setYear(c){s=null,e=(c%1+1)%1,i=es(e)},holdWeather(c){r.hold(c,a(),i)},get weatherHolding(){return r.holding},settleWeather(){r.settle(i,l())}}}}}var Mt=nn("look",{inkWidth:1.5,inkWidthInner:.85,inkWidthFar:.95,inkNearPx:110,inkFarPx:18,inkSilhouette:1,inkSeam:.95,inkCrease:.8,inkDetailFar:.6,inkDepth:.07,wobble:1,boil:0,hatch:.55,hatchSpacing:5.5,pencil:1,paper:1,ground:.85,seaKeep:1.1,slabShadow:.16,halo:.5,sway:.11},{inkWidth:[.6,3,.05],inkWidthInner:[.4,3,.05],inkWidthFar:[.4,2,.05],inkSilhouette:[0,1,.05],inkSeam:[0,1,.05],inkCrease:[0,1,.05],inkDetailFar:[0,1,.05],inkDepth:[.01,.3,.01],wobble:[0,2,.05],boil:[0,1,1],hatch:[0,1,.05],hatchSpacing:[3,12,.5],pencil:[0,1.5,.05],paper:[0,2,.05],ground:[0,1.5,.05],seaKeep:[0,2,.05],slabShadow:[0,.4,.01],halo:[0,1,.05],sway:[0,.3,.01]}),st=nn("grade",{dayTint:"#ffffff",dayShade:"#ffffff",dayLift:"#000000",dayInk:"#3a2f2a",dayChroma:1,dayContrast:1,daySat:1,daySea:1,daySlope:1.25,dayCast:.55,duskTint:"#ffe6cc",duskShade:"#dcc6e2",duskLift:"#0c0409",duskInk:"#4a2c33",duskChroma:1.3,duskContrast:1.35,duskSat:1,duskSea:1,duskSlope:.6,duskCast:.7,nightTint:"#626cab",nightShade:"#4a5390",nightLift:"#080a1c",nightInk:"#11112c",nightChroma:1,nightContrast:2.6,nightSat:.72,nightSea:.74,nightSlope:1.45,nightCast:.35,dawnTint:"#f0dcea",dawnShade:"#cfc4e6",dawnLift:"#07050c",dawnInk:"#3b2e40",dawnChroma:1.15,dawnContrast:1.25,dawnSat:.94,dawnSea:.95,dawnSlope:.65,dawnCast:.6,lamp:"#ffd96e",lampWarm:"#ffb45e",star:"#fff6d8"},Object.fromEntries(["day","dusk","night","dawn"].flatMap(n=>[[`${n}Chroma`,[0,2,.01]],[`${n}Contrast`,[.5,4,.05]],[`${n}Sat`,[0,1.5,.01]],[`${n}Sea`,[.3,1.2,.01]],[`${n}Slope`,[.3,3,.05]],[`${n}Cast`,[0,1,.05]]])));var re=nn("palette",{ink:"#3a2f2a",paper:"#f2ede3",grass:"#b9dc94",grassSide:"#a3cf80",grassHigh:"#d6eeae",dirt:"#dcc39c",dirtDark:"#c7a982",sand:"#f0e2b6",rock:"#c8b59c",path:"#f3e8d0",plaza:"#ece3d1",garden:"#a9d488",sea:"#a7d1f0",seaDeep:"#8fc0ea",seaSide:"#86b6e0",foam:"#f4fbff",shallow:"#c3e3f6",stone:"#f4eee3",stoneShade:"#dfd5c5",wood:"#c99764",white:"#fdfaf3",glass:"#7b96cf",leaf:"#9bcd76",leafDark:"#6fab62",bush:"#88c26b",trunk:"#9a6b4a",brick:"#d98a6c",redDark:"#bb5a4d",red:"#e56b58",yellow:"#ffd96e",pink:"#f4a3bf",metal:"#4b4a55",marble:"#f8f5ef",magic:"#c6b2ff"}),Dn=nn("ramps",{wall:["#f6d77c","#c6b5e6","#f5b0a6","#b0dcc6","#aacdee","#faf3e6","#f3c59a","#d9e3a4"],stone:["#f4eee3","#e9e2d6","#e3ddd6","#efe6d2","#dcd9d2","#f1e9e0","#e6dccb","#d9d4cc"],wood:["#c99764","#b98656","#d3a674","#a97a50","#c08d5e","#dbb183","#b48a63","#9f7248"],roof:["#e47a66","#6d8ccf","#eaa65c","#7cbf9b","#9a92b8"]});var Ct=nn("terrain",{radius:.5,radiusVary:.1,radiusBuilt:.1,wobble:.045,levelTint:.34,turf:.12,ledge:.17,turfOut:.025,beachRun:.3,earthRun:.06,rockRun:0,shoreRun:.1,bankRun:.34,rockTop:"#d9d0c0",rockMoss:"#c3c99e",grassDry:"#c6d29a",rockWander:.6,rockTufts:.22,screeDrop:3,slabRadius:3,seaDepth:.52,earthDepth:.95},{radius:[.1,.5,.01],radiusVary:[0,.3,.01],radiusBuilt:[.02,.5,.01],wobble:[0,.12,.005],levelTint:[0,1,.02],turf:[0,.3,.01],ledge:[0,.3,.01],turfOut:[0,.08,.005],beachRun:[0,.45,.01],earthRun:[0,.2,.01],rockRun:[0,.2,.01],shoreRun:[0,.3,.01],bankRun:[0,.45,.01],rockWander:[0,1.2,.02],rockTufts:[0,.6,.01],screeDrop:[2,8,1],slabRadius:[.5,4,.1],seaDepth:[.1,1.5,.02],earthDepth:[.2,2,.05]});function Na(n){let e=s=>{let o=Number.parseInt(s.slice(1),16);return[o>>16&255,o>>8&255,o&255]},t=e(re.grass),i=e(re.grassHigh),r=Math.min(1,Math.max(0,n-1)*Ct.levelTint);return[Math.round(t[0]+(i[0]-t[0])*r),Math.round(t[1]+(i[1]-t[1])*r),Math.round(t[2]+(i[2]-t[2])*r)]}var wM=10,EM=85,q0=14,Fa=200,Ts=Fa-130,ka=Fa+130,Jc=3,TM=14,vf=Math.PI/180,Es=(n,e,t)=>Math.min(t,Math.max(e,n));function Y0(n){return Es(n*.62,.22,.7)}function cr(n,e){return{yaw:n.yaw,pitch:Es(n.pitch,wM,EM),zoom:Es(n.zoom,Y0(e),q0),target:[Es(n.target[0],-Jc,48+Jc),Es(n.target[1],0,64),Es(n.target[2],-Jc,48+Jc)]}}function Eo(n,e,t){let i=n.yaw*vf,r=n.pitch*vf,s=Math.cos(r),o=Math.sin(r),a=Math.cos(i),l=Math.sin(i),c=[s*l,o,s*a],u=[n.target[0],n.target[1]*.8,n.target[2]],d=48/2/n.zoom;return{target:u,right:[a,0,-l],up:[-o*l,s,-o*a],forward:[-c[0],-c[1],-c[2]],eye:[u[0]+c[0]*Fa,u[1]+c[1]*Fa,u[2]+c[2]*Fa],halfW:d*(e/Math.max(1,t)),halfH:d}}var X0=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function yf(n,e,t,i){let r=[e[0]-n.target[0],e[1]-n.target[1],e[2]-n.target[2]];return[(X0(r,n.right)/n.halfW+1)/2*t,(1-X0(r,n.up)/n.halfH)/2*i]}function Z0(n,e,t,i,r){let s=(e/i*2-1)*n.halfW,o=(1-t/r*2)*n.halfH;return{origin:[n.eye[0]+n.right[0]*s+n.up[0]*o,n.eye[1]+n.right[1]*s+n.up[1]*o,n.eye[2]+n.right[2]*s+n.up[2]*o],dir:n.forward}}function K0(n,e,t,i){let r=Math.hypot(n.up[0],n.up[2])||1,s=1/Math.max(.17,Math.sin(e*vf));return[n.right[0]*t+n.up[0]/r*i*s,n.right[2]*t+n.up[2]/r*i*s]}function $0(n,e,t,i,r){let s=Eo(n,i,r),o=s.halfH*2/Math.max(1,r),[a,l]=K0(s,n.pitch,-e*o,t*o);return cr({...n,target:[n.target[0]+a,n.target[1],n.target[2]+l]},i/Math.max(1,r))}function J0(n,e,t,i,r,s){let o=t/Math.max(1,i),a=Es(n.zoom*e,Y0(o),q0);if(r===void 0||s===void 0||a===n.zoom)return cr({...n,zoom:a},o);let l=Eo(n,t,i),c=(r/t*2-1)*l.halfW,u=(1-s/i*2)*l.halfH,[d,h]=K0(l,n.pitch,c,u),f=1-n.zoom/a;return cr({...n,zoom:a,target:[n.target[0]+d*f,n.target[1],n.target[2]+h*f]},o)}function j0(n,e,t){if(!(t>0))return e;let i=1-Math.exp(-TM*t),r=(s,o)=>Math.abs(o-s)<1e-4?o:s+(o-s)*i;return{yaw:r(n.yaw,e.yaw),pitch:r(n.pitch,e.pitch),zoom:Math.abs(e.zoom-n.zoom)<1e-4?e.zoom:Math.exp(r(Math.log(n.zoom),Math.log(e.zoom))),target:[r(n.target[0],e.target[0]),r(n.target[1],e.target[1]),r(n.target[2],e.target[2])]}}function Q0(n,e){return n.yaw===e.yaw&&n.pitch===e.pitch&&n.zoom===e.zoom&&n.target[0]===e.target[0]&&n.target[1]===e.target[1]&&n.target[2]===e.target[2]}function em(n,e){return e*n.zoom/48}var $i=nn("wind",{base:.28,breath:.12,wander:.7,gustEvery:14,gustSpeed:6,gustPeak:.7,gustLead:2,gustTail:8},{base:[0,1,.01],breath:[0,.5,.01],wander:[0,3.14,.05],gustEvery:[3,40,.5],gustSpeed:[2,30,.5],gustPeak:[0,1,.05],gustLead:[.5,8,.5],gustTail:[2,30,.5]});var nm=["day","dusk","night","dawn"],tm=Math.hypot(48,48)/2+6;function im(){return Di.day+Di.dusk+Di.night+Di.dawn}function Ua(){let n=im(),e={},t=0;for(let i of nm){let r=Di[i];e[i]={start:t/n,mid:(t+r/2)/n,end:(t+r)/n},t+=r}return e}function Oa(n,e){let t=Ua(),i=nm.find(a=>n<t[a].end)??"dawn",r=(n-t[i].start)/(t[i].end-t[i].start),s=r*r*(3-2*r),o=i==="day"?1:i==="night"?0:i==="dusk"?1-s:s;return{phase:n,part:i,isDay:i==="day",isDusk:i==="dusk",isNight:i==="night",isDawn:i==="dawn",light:o,seconds:e}}function AM(n,e){let t=Bt(n,"wind","bearing")*Math.PI*2,i=Bt(n,"wind","p1")*Math.PI*2,r=Bt(n,"wind","p2")*Math.PI*2,s=Bt(n,"wind","p3")*Math.PI*2,o=t+$i.wander*(.62*Math.sin(e*Math.PI*2/97+i)+.38*Math.sin(e*Math.PI*2/41+r)),a=Math.max(0,$i.base+$i.breath*(.65*Math.sin(e*Math.PI*2/23+s)+.35*Math.sin(e*Math.PI*2/7.3+i))),l=Math.max(1,$i.gustEvery),c=(2*tm+$i.gustTail*2)/Math.max(.5,$i.gustSpeed),u=[],d=Math.floor(e/l);for(let h=d;h>=0&&h>=d-Math.ceil(c/l)-1;h--){let f=h*l+(Bt(n,"gust",h,"t")-.5)*l*.66,m=e-f;m<0||m>c||u.push({position:-tm+m*$i.gustSpeed,peak:$i.gustPeak*(.45+.55*Bt(n,"gust",h,"peak"))})}return{dirX:Math.cos(o),dirZ:Math.sin(o),base:a,fronts:u}}function RM(n,e,t){let i=(e-48/2)*n.dirX+(t-48/2)*n.dirZ,r=n.base;for(let s of n.fronts){let o=i-s.position,a=o>0?Math.exp(-((o/$i.gustLead)**2)):Math.exp(-((o/$i.gustTail)**2));r+=s.peak*a}return{dirX:n.dirX,dirZ:n.dirZ,strength:Math.min(1.2,r)}}function rm(n){let e=0,t=0,i="run",r=Oa(e,t),s=null,o=new Map,a=W0(n),l=a.controls(()=>t,()=>r),c=null,u=.45,d=!1;return{get time(){return r},get season(){return a.season},get weather(){return a.weather},wind(h,f){s??=AM(n,t);let m=RM(s,h,f),x=a.weather.gust;return x>0&&(m.strength=Math.min(1.2,m.strength*(1+1.1*x)+.12*x)),m},on(h,f){let m=o.get(h);return m||o.set(h,m=new Set),m.add(f),()=>{m.delete(f)}},advance(h){let f=Math.min(Math.max(Number.isFinite(h)?h:0,0),Di.maxStep);if(t+=f,c!==null){let m=Da(e,c);!d&&m<-.04&&(m+=1);let x=m*(1-Math.exp(-f/u))+Math.sign(m)*Math.min(Math.abs(m),f*.03);e=((e+x)%1+1)%1,Math.abs(Da(e,c))<1e-4&&(e=c,c=null)}else i==="run"&&(e=(e+f/im())%1);return r=Oa(e,t),s=null,a.advance(f,t,r,i==="run"),f},hold(h){c=null,i=h,h!=="run"&&(e=Ua()[h].mid),r=Oa(e,t)},get holding(){return i},setPhase(h){c=null,e=(h%1+1)%1,r=Oa(e,t)},glideTime(h){i=h,c=h==="run"?null:Ua()[h].mid,u=.45,d=!1},scrubTime(h){c=(h%1+1)%1,u=.12,d=!0,i=Oa(c,t).part},holdSeason:h=>l.holdSeason(h),glideSeason:h=>l.glideSeason(h),scrubYear:h=>l.scrubYear(h),get seasonHolding(){return l.seasonHolding},setYear:h=>l.setYear(h),holdWeather:h=>l.holdWeather(h),get weatherHolding(){return l.weatherHolding},settleWeather:()=>l.settleWeather(),emit(h,f){for(let m of[...o.get(h)??[]])m(f)}}}var Xn=n=>{let[e,t,i]=bn(n);return[e/255,t/255,i/255]},jc=(n,e,t)=>[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t,n[2]+(e[2]-n[2])*t],As=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function CM(){return{day:{tint:Xn(st.dayTint),shade:Xn(st.dayShade),chroma:st.dayChroma,contrast:st.dayContrast,sea:st.daySea,lift:Xn(st.dayLift),ink:Xn(st.dayInk),sat:st.daySat,slope:st.daySlope,cast:st.dayCast},dusk:{tint:Xn(st.duskTint),shade:Xn(st.duskShade),chroma:st.duskChroma,contrast:st.duskContrast,sea:st.duskSea,lift:Xn(st.duskLift),ink:Xn(st.duskInk),sat:st.duskSat,slope:st.duskSlope,cast:st.duskCast},night:{tint:Xn(st.nightTint),shade:Xn(st.nightShade),chroma:st.nightChroma,contrast:st.nightContrast,sea:st.nightSea,lift:Xn(st.nightLift),ink:Xn(st.nightInk),sat:st.nightSat,slope:st.nightSlope,cast:st.nightCast},dawn:{tint:Xn(st.dawnTint),shade:Xn(st.dawnShade),chroma:st.dawnChroma,contrast:st.dawnContrast,sea:st.dawnSea,lift:Xn(st.dawnLift),ink:Xn(st.dawnInk),sat:st.dawnSat,slope:st.dawnSlope,cast:st.dawnCast}}}var Ba=(n,e,t)=>({tint:jc(n.tint,e.tint,t),shade:jc(n.shade,e.shade,t),chroma:n.chroma+(e.chroma-n.chroma)*t,contrast:n.contrast+(e.contrast-n.contrast)*t,sea:n.sea+(e.sea-n.sea)*t,lift:jc(n.lift,e.lift,t),ink:jc(n.ink,e.ink,t),sat:n.sat+(e.sat-n.sat)*t,slope:n.slope+(e.slope-n.slope)*t,cast:n.cast+(e.cast-n.cast)*t}),Qc=.42,eu=.6;function sm(n){let e=CM(),t=Ua()[n.part],i=Math.min(1,Math.max(0,(n.phase-t.start)/(t.end-t.start))),r;n.part==="day"?r=Ba(e.day,e.dusk,.25*As((i-.9)/.1)):n.part==="dusk"?r=i<Qc?Ba(e.day,e.dusk,.25+.75*As(i/Qc)):Ba(e.dusk,e.night,As((i-Qc)/(1-Qc))):n.part==="night"?r=e.night:r=i<eu?Ba(e.night,e.dawn,As(i/eu)):Ba(e.dawn,e.day,As((i-eu)/(1-eu)));let s=1-n.light;return{...r,glow:As((s-.3)/.45),stars:As((s-.62)/.33)}}function om(n){let e=Math.max(1,Math.min(3,n||1));if(e<1.5)return[{pixelRatio:e,superSample:2,halfInk:!1},{pixelRatio:e,superSample:1.5,halfInk:!1},{pixelRatio:e,superSample:1,halfInk:!1},{pixelRatio:e,superSample:1,halfInk:!0},{pixelRatio:e*.75,superSample:1,halfInk:!1,rough:!0},{pixelRatio:e*.5,superSample:1,halfInk:!1,rough:!0}];let t=[{pixelRatio:e,superSample:1,halfInk:!1}];for(let r of[2.5,2])r<e-.25&&t.push({pixelRatio:r,superSample:1,halfInk:!1});let i=Math.min(e,2);t.push({pixelRatio:i,superSample:1,halfInk:!0}),i>1.5&&t.push({pixelRatio:1.5,superSample:1,halfInk:!0});for(let r of[1,.7])t.push({pixelRatio:r,superSample:1,halfInk:!1,rough:!0});return t}function am(n,e){let t=new Set(e);return[...new Set([...n,...e])].filter(i=>t.has(i))}function za(n,e){if(n===e)return!0;if(n.length!==e.length)return!1;for(let t=0;t<n.length;t++)if(n[t]!==e[t])return!1;return!0}function lm(n,e){let t=Object.keys(n);if(t.length!==Object.keys(e).length)return!1;for(let i of t){let r=e[i];if(!r||!za(n[i],r))return!1}return!0}function bf(n,e,t,i=()=>performance.now()){let r=i();for(let s=0;s<n.length;s++)if(e(n[s]),i()-r>=t)return n.slice(s+1);return[]}var PM=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function cm(n,e){let t=n.weights,i=t.winter*PM((n.cold-.6)/.3),r=t.winter*mn.frostMix*(1-.5*e.cover),s={on:!1,season:[t.spring,t.summer,t.autumn,t.winter],trees:[n.turn,n.bare,n.blossom,n.cold],snow:[e.cover,e.thaw,e.snow,i],wet:[e.wet,e.rain,e.cloud,r],fog:e.fog,flash:e.flash};return s.on=t.summer<1||n.turn>0||n.bare>0||n.blossom>0||[...s.snow,...s.wet,s.fog,s.flash].some(o=>o>0),s}var tu=(n,e)=>typeof e=="number"?[n[0]*e,n[1]*e,n[2]*e]:[n[0]*e[0],n[1]*e[1],n[2]*e[2]],_f=(n,e,t)=>n+(e-n)*t,ur=(n,e,t)=>[_f(n[0],e[0],t),_f(n[1],e[1],t),_f(n[2],e[2],t)];function um(n,e){if(!e.on)return n;let[t,,i,r]=e.season,[s,o,a]=e.wet,l=tu(n.tint,ur([1,1,1],[.965,.985,1.03],r));l=tu(l,ur([1,1,1],[1.025,1,.945],i)),l=tu(l,1-.07*a-.06*o);let c=tu(n.shade,ur([1,1,1],[.96,.98,1.04],r)),u=n.sat*(1+.05*t-.1*r-.28*a),d=n.chroma*(1+.07*i),h=n.cast*(1-.75*a),f=ur(n.lift,[n.lift[0]+.035,n.lift[1]+.035,n.lift[2]+.045],a*.6+s*.1),m=e.flash;return{...n,tint:ur(l,[1.25,1.25,1.32],m*.6),shade:ur(c,[1.1,1.1,1.2],m*.6),lift:ur(f,[.12,.12,.16],m),sat:u,chroma:d,cast:h}}function Mf(n){let e=s=>{let[o,a,l]=bn(s);return[o/255,a/255,l/255]},t=e(re.paper);if(!n.on)return t;let[,,i,r]=n.season;return t=ur(t,e(mn.paperAutumn),i),t=ur(t,e(mn.paperWinter),r),ur(t,e(mn.paperGrey),Math.min(1,n.wet[2]*.6+n.wet[1]*.4))}var IM=128,Rs=28;var LM=n=>n>=IM||n===Rs||n===Pe.beam;function hm(n){let e=n.pattern;if(e.length===0)return!1;for(let t=0;t<e.length;t++)if(!LM(e[t]))return!1;return!0}var DM=256,fm=65535,NM=1536,nu=class{capacity=0;count=0;garbage=0;position=new Float32Array(0);normal=new Int8Array(0);color=new Uint8Array(0);ink=new Uint16Array(0);slot=new Uint16Array(0);entries=new Map;generation=0;min=[1/0,1/0,1/0];max=[-1/0,-1/0,-1/0];beamEntries=0;solidEntries=0;dirty=[];slotDirty=[];put(e,t,i,r){let s=this.entries.get(e),o=r??s?.slot??0;s&&(this.retire(s),this.entries.delete(e));let a=i.position.length/3;this.reserve(a);let l=this.count,c=kM(this,l,i,o),u=c>0,d=c<a;this.count+=a;let h={key:e,hash:t,offset:l,count:a,slot:o,beams:u,solid:d};return this.entries.set(e,h),u&&this.beamEntries++,d&&this.solidEntries++,a>0&&(this.mark(this.dirty,l,l+a),this.mark(this.slotDirty,l,l+a),FM(this,i.position)),h}remove(e){let t=this.entries.get(e);return t?(this.retire(t),this.entries.delete(e),this.maybeCompact(),!0):!1}setSlot(e,t){e.slot!==t&&(e.slot=t,this.slot.fill(t,e.offset,e.offset+e.count),this.mark(this.slotDirty,e.offset,e.offset+e.count))}takeDirty(){let e={data:this.dirty,slots:this.slotDirty};return this.dirty=[],this.slotDirty=[],e}compact(){if(this.garbage===0)return;let e=[...this.entries.values()].sort((i,r)=>i.offset-r.offset),t=0;for(let i of e)i.offset!==t&&(this.position.copyWithin(t*3,i.offset*3,(i.offset+i.count)*3),this.normal.copyWithin(t*4,i.offset*4,(i.offset+i.count)*4),this.color.copyWithin(t*4,i.offset*4,(i.offset+i.count)*4),this.ink.copyWithin(t*2,i.offset*2,(i.offset+i.count)*2),this.slot.copyWithin(t,i.offset,i.offset+i.count),i.offset=t),t+=i.count;this.count=t,this.garbage=0,this.dirty=t>0?[[0,t]]:[],this.slotDirty=t>0?[[0,t]]:[]}clear(){this.entries.clear(),this.count=0,this.garbage=0,this.beamEntries=0,this.solidEntries=0,this.dirty=[],this.slotDirty=[],this.min.fill(1/0),this.max.fill(-1/0)}retire(e){e.count>0&&(this.position.fill(0,e.offset*3,(e.offset+e.count)*3),this.mark(this.dirty,e.offset,e.offset+e.count),this.garbage+=e.count),e.beams&&this.beamEntries--,e.solid&&this.solidEntries--}maybeCompact(){this.garbage>4096&&this.garbage>this.count*.4&&this.compact()}reserve(e){if(this.count+e<=this.capacity){this.maybeCompact();return}if(this.compact(),this.count+e<=this.capacity)return;let t=Math.max(NM,Math.ceil((this.count+e)*1.5)),i=(r,s)=>{let o=new r.constructor(t*s);return o.set(r.subarray(0,this.count*s)),o};this.position=i(this.position,3),this.normal=i(this.normal,4),this.color=i(this.color,4),this.ink=i(this.ink,2),this.slot=i(this.slot,1),this.capacity=t,this.generation++,this.dirty=[],this.slotDirty=[]}mark(e,t,i){for(let o of e)if(t<=o[1]&&i>=o[0]){o[0]=Math.min(o[0],t),o[1]=Math.max(o[1],i);return}if(e.length<8){e.push([t,i]);return}let r=t,s=i;for(let o of e)r=Math.min(r,o[0]),s=Math.max(s,o[1]);e.length=0,e.push([r,s])}};function FM(n,e){let{min:t,max:i}=n;for(let r=0;r<e.length;r+=3){let s=e[r],o=e[r+1],a=e[r+2];s<t[0]&&(t[0]=s),s>i[0]&&(i[0]=s),o<t[1]&&(t[1]=o),o>i[1]&&(i[1]=o),a<t[2]&&(t[2]=a),a>i[2]&&(i[2]=a)}}function Sf(n){return n.pattern.some(dm)}var dm=n=>(n&127)===Pe.beam||(n&127)===Rs;function kM(n,e,t,i){let r=t.position.length/3;n.position.set(t.position,e*3);let{normal:s,color:o,ink:a}=n,l=t.normal,c=t.color,u=t.pattern,d=t.inkId,h=t.edge,f=t.sway,m=0;for(let x=0;x<r;x++){let p=(e+x)*4;s[p]=Math.round(l[x*3]*127),s[p+1]=Math.round(l[x*3+1]*127),s[p+2]=Math.round(l[x*3+2]*127),s[p+3]=Math.round(f[x]*127),o[p]=c[x*3],o[p+1]=c[x*3+1],o[p+2]=c[x*3+2];let g=u[x];o[p+3]=g,dm(g)&&m++;let y=(e+x)*2;a[y]=d[x];let _=h[x]*DM;a[y+1]=_>=fm?fm:_<=0?0:Math.round(_)}return n.slot.fill(i,e,e+r),m}var iu=class{constructor(e,t,i){this.cull=i;this.mesh=new pn(this.geometry,e),this.overlay=new pn(this.geometry,t);for(let r of[this.mesh,this.overlay])r.matrixAutoUpdate=!1,r.frustumCulled=i,r.visible=!1}pool=new nu;mesh;overlay;geometry=new Vn;generation=-1;views=[];addView(e){let t=new pn(this.geometry,e);return t.matrixAutoUpdate=!1,t.frustumCulled=!1,this.views.push(t),t}sync(){let e=this.pool,t=!0;if(e.generation!==this.generation){this.generation=e.generation,this.geometry.dispose();let r=new Vn,s=(o,a,l)=>{let c=new zn(o,a,l);return c.setUsage(Hh),c};r.setAttribute("position",s(e.position,3,!1)),r.setAttribute("normal",s(e.normal,4,!0)),r.setAttribute("color",s(e.color,4,!0)),r.setAttribute("ink",s(e.ink,2,!1)),r.setAttribute("slot",s(e.slot,1,!1)),this.cull||(r.boundingSphere=new Wi(new V(48/2,0,48/2),48)),this.geometry=r,this.mesh.geometry=r,this.overlay.geometry=r;for(let o of this.views)o.geometry=r;e.takeDirty()}else{let{data:r,slots:s}=e.takeDirty();t=r.length>0||s.length>0;let o=(a,l,c)=>{if(c.length===0)return;let u=this.geometry.getAttribute(a);for(let[d,h]of c)u.addUpdateRange(d*l,(h-d)*l);u.needsUpdate=!0};o("position",3,r),o("normal",4,r),o("color",4,r),o("ink",2,r),o("slot",1,s)}this.geometry.setDrawRange(0,e.count);let i=e.count-e.garbage>0;if(this.mesh.visible=i&&e.solidEntries>0,this.overlay.visible=i&&e.beamEntries>0,this.cull&&i){let{min:r,max:s}=e,o=this.geometry.boundingSphere??=new Wi;o.center.set((r[0]+s[0])/2,(r[1]+s[1])/2,(r[2]+s[2])/2),o.radius=Math.hypot(s[0]-r[0],s[1]-r[1],s[2]-r[2])/2+2}return t}dispose(){this.mesh.removeFromParent(),this.overlay.removeFromParent();for(let e of this.views)e.removeFromParent();this.geometry.dispose()}};var pm=`
precision highp float;
precision highp int;
precision highp sampler2D;

uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform vec3 uZOrigin;
uniform vec3 uZAxis;
uniform sampler2D tHeight;
uniform vec4 uMap;
uniform float uMapRange;
uniform vec2 uBase;      // the first tile of the square of tiles drawn
uniform float uTiles;    // tiles a side
uniform float uPer;      // particles a tile
uniform float uTile;     // tile size, world units
uniform float uKeep;     // the share of particles shown (intensity, the cap, the zoom)
uniform float uTime;
uniform float uTop;
uniform float uFloor;
uniform float uSpeed;    // units a second, falling
uniform vec2 uDrift;     // the wind, units a second
uniform float uSnow;     // 0 rain, 1 snow
uniform vec2 uView;      // drawing buffer size, pixels
uniform float uPR;       // device pixels per CSS pixel
uniform float uLen;      // a rain streak's length, world units
in float position;       // the vertex's number (gl_VertexID is not dependable on every GPU)

out vec2 vC;
out float vA;
#ifdef PERSP
// Fly mode: uZOrigin is the eye and uZAxis the unit way it looks; vLin is the distance along it.
uniform float uFocal;    // CSS pixels per world unit at a distance of one
uniform vec2 uClip;      // near, far
out float vLin;
#endif

uvec3 pcg3d(uvec3 v){
  v = v * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return v;
}
vec4 rnd(ivec2 tile, int j){
  uvec3 a = pcg3d(uvec3(uint(tile.x + 4096), uint(tile.y + 4096), uint(j)));
  uvec3 b = pcg3d(a ^ uvec3(0x9e3779b9u));
  return vec4(vec3(a & 0xffffu) / 65536.0, float(b.x & 0xffffu) / 65536.0);
}
float heightOver(vec2 xz){ return uMap.w - textureLod(tHeight, (xz - uMap.xy) * uMap.z, 0.0).x * uMapRange; }

void main(){
  int id = int(position + 0.5);
  int slot = id / 6, c = id - slot * 6;
  const vec2 CORNERS[6] = vec2[6](vec2(-1.0, -1.0), vec2(1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, -1.0), vec2(1.0, 1.0), vec2(-1.0, 1.0));
  vec2 corner = CORNERS[c];
  int per = int(uPer + 0.5), tiles = int(uTiles + 0.5);
  int t = slot / per, j = slot - t * per;
  ivec2 tile = ivec2(uBase + 0.5) + ivec2(t - (t / tiles) * tiles, t / tiles);
  vec4 r = rnd(tile, j);
  gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
  vC = corner;
  vA = 0.0;
  if (r.w >= uKeep) return;
  float H = uTop - uFloor;
  float speed = uSpeed * (0.8 + 0.4 * r.z);
  float fall = H / speed;
  float age = fract(uTime / fall + r.y);
  vec2 at = (vec2(tile) + r.xz) * uTile;
  vec3 p = vec3(at.x, uTop - age * H, at.y);
  p.xz += uDrift * age * fall;
  if (uSnow > 0.5) {
    // A flake flutters: a slow swing across its fall.
    float s = sin(uTime * (0.9 + 0.8 * r.x) + r.z * 40.0);
    p.xz += vec2(s, cos(uTime * 0.7 + r.x * 30.0)) * 0.12;
  }
  // Only over the island's square, and only in the open: not under a roof, an arch or a crown, and
  // not below the ground (where it has landed).
  if (p.x < -1.0 || p.z < -1.0 || p.x > 49.0 || p.z > 49.0) return;
  if (p.y < heightOver(p.xz) + 0.02) return;
  vec4 head = projectionMatrix * viewMatrix * vec4(p, 1.0);
  float z = dot(p - uZOrigin, uZAxis);
  vec2 px = 2.0 * uPR / uView;     // one CSS pixel in clip space
#ifdef PERSP
  // Fly mode. Nothing at or behind the eye; nearer than the builder ever comes, a particle grows
  // with its nearness (to a few times its page size), so the near ones read as nearer.
  vLin = z;
  if (z < uClip.x + 0.04) return;
  float grow = clamp(uFocal / z / 40.0, 1.0, 4.0);
  if (uSnow > 0.5) {
    float size = (1.2 + 1.8 * r.x * r.x * r.x) * grow;
    gl_Position = head + vec4(corner * px * size * head.w, 0.0, 0.0);
  } else {
    vec3 vel = vec3(uDrift.x, -speed, uDrift.y);
    vec3 q = p - normalize(vel) * uLen * (0.7 + 0.6 * r.x);
    float zq = dot(q - uZOrigin, uZAxis);
    if (zq < uClip.x + 0.04) return;
    vec4 tail = projectionMatrix * viewMatrix * vec4(q, 1.0);
    // Across the stroke on the page: its direction on the screen (in pixels), turned a quarter.
    vec2 seen = (head.xy / head.w - tail.xy / tail.w) / px;
    vec2 dir = normalize(seen + vec2(1e-5, 0.0));
    vec2 side = vec2(-dir.y, dir.x) * px;
    float k = corner.y * 0.5 + 0.5;
    vec4 mid = mix(tail, head, k);
    gl_Position = mid + vec4(side * corner.x * 0.75 * grow * mid.w, 0.0, 0.0);
    vLin = mix(zq, z, k);
  }
  vA = 0.55 + 0.45 * r.y;
  return;
#endif
  vec2 off;
  if (uSnow > 0.5) {
    float size = 1.2 + 1.8 * r.x * r.x * r.x;
    off = corner * px * size;
    gl_Position = vec4(head.xy + off, z, 1.0);
  } else {
    vec3 vel = vec3(uDrift.x, -speed, uDrift.y);
    vec3 q = p - normalize(vel) * uLen * (0.7 + 0.6 * r.x);
    vec4 tail = projectionMatrix * viewMatrix * vec4(q, 1.0);
    // Across the stroke on the page: the fall's direction seen by the camera (orthographic, so the
    // view's x and y are the page's), turned a quarter.
    vec3 seen = mat3(viewMatrix) * vel;
    vec2 dir = normalize(seen.xy + vec2(1e-5, 0.0));
    vec2 side = vec2(-dir.y, dir.x) * px;
    vec2 mid = mix(tail.xy, head.xy, corner.y * 0.5 + 0.5);
    gl_Position = vec4(mid + side * corner.x * 0.75, mix(dot(q - uZOrigin, uZAxis), z, corner.y * 0.5 + 0.5), 1.0);
  }
  vA = 0.55 + 0.45 * r.y;
}
`,mm=`
precision highp float;
precision highp sampler2D;
in vec2 vC;
in float vA;
out vec4 oColor;
uniform sampler2D tDepth;
uniform vec2 uCanvas;
uniform float uSnow;
uniform vec3 uRainCol;     // sRGB, already graded
uniform vec3 uFlakeCol;
uniform vec3 uRimCol;
uniform float uRainInk;
uniform float uFlakeInk;
uniform float uAmount;
#ifdef PERSP
in float vLin;
uniform vec2 uClip;        // near, far
#endif
void main(){
#ifdef PERSP
  // Fly mode: hidden by the drawing in front, compared as distances along the view (index.ts: a
  // reversed floating-point depth buffer with REVZ, the straight distance written by the surfaces without).
  float dz = texture(tDepth, gl_FragCoord.xy / uCanvas).x;
#ifdef REVZ
  float lz = uClip.x * uClip.y / (dz * (uClip.y - uClip.x) + uClip.x);
#else
  float lz = uClip.x + dz * (uClip.y - uClip.x);
#endif
  if (vLin > lz * 1.002) discard;
#else
  if (gl_FragCoord.z > texture(tDepth, gl_FragCoord.xy / uCanvas).x + 0.00003) discard;
#endif
  if (uSnow > 0.5) {
    float d = length(vC);
    float fill = 1.0 - smoothstep(0.55, 0.85, d);
    float rim = smoothstep(0.45, 0.7, d) * (1.0 - smoothstep(0.8, 1.0, d));
    float a = max(fill, rim * uFlakeInk) * vA * uAmount;
    vec3 c = mix(uFlakeCol, uRimCol, rim * uFlakeInk * (1.0 - fill * 0.6));
    oColor = vec4(c * a, a);
  } else {
    // A pencil stroke: heavier in the middle, lifting at both ends, soft across.
    float across = 1.0 - smoothstep(0.35, 1.0, abs(vC.x));
    float along = smoothstep(-1.0, -0.4, vC.y) * (1.0 - smoothstep(0.5, 1.0, vC.y));
    float a = across * along * uRainInk * vA * uAmount;
    oColor = vec4(uRainCol * a, a);
  }
}
`;var To=3,wf=128,OM=18,UM=12,gm=.3,xm=11,vm=n=>{let[e,t,i]=bn(n);return[e/255,t/255,i/255]};function ym(n,e,t){let i=e?UM:OM,r=i*i*wf,s=new Vn,o=new Float32Array(r*6);for(let f=0;f<o.length;f++)o[f]=f;s.setAttribute("position",new zn(o,1)),s.boundingSphere=new Wi(new V,1/0);let a=new Sn,l=f=>{let m={...n,uBase:{value:new Ze},uTiles:{value:1},uPer:{value:wf},uTile:{value:To},uKeep:{value:0},uTime:{value:0},uTop:{value:xm},uFloor:{value:gm},uSpeed:{value:f?.85:9},uDrift:{value:new Ze},uSnow:{value:f?1:0},uView:{value:new Ze(1,1)},uPR:{value:t},uLen:{value:.85},uRainCol:{value:new V},uFlakeCol:{value:new V},uRimCol:{value:new V},uRainInk:{value:.4},uFlakeInk:{value:.3},uAmount:{value:1}},x=new on({glslVersion:un,vertexShader:pm,fragmentShader:mm,uniforms:m,transparent:!0,side:si,depthTest:!1,depthWrite:!1,blending:ys,blendEquation:Li,blendSrc:nr,blendDst:Xi,blendSrcAlpha:nr,blendDstAlpha:Xi}),p=new pn(s,x);return p.frustumCulled=!1,p.matrixAutoUpdate=!1,a.add(p),{mesh:p,u:m,material:x,twin:null}},c=l(!1),u=l(!0),d={rain:[0,0],snow:[0,0]},h=0;return{scene:a,get shown(){return h},perspective(f){for(let m of[c,u]){if(!f){m.mesh.material=m.material;continue}m.twin||(m.twin=m.material.clone(),m.twin.uniforms=m.u,m.twin.defines={...f}),m.mesh.material=m.twin}},update(f){h=0;let{frame:m}=f,x,p,g;if(f.eye){let{at:U,forward:X}=f.eye,O=Math.hypot(X[0],X[2])||1,H=X[1]<-.05?U[1]/-X[1]*O:20;g=i;let z=g*To/2,K=ie=>2*z>=50?24:Math.min(49-z,Math.max(z-1,ie));x=K(U[0]+X[0]/O*H),p=K(U[2]+X[2]/O*H)}else{let U=Math.max(.17,-m.forward[1]),X=(xm-gm)*Math.sqrt(1-U*U)/U,O=m.forward[0],H=m.forward[2],z=Math.hypot(O,H)||1,K=Math.max(m.halfW,m.halfH/U)+X*.5+To;x=m.target[0]-O/z*X*.5,p=m.target[2]-H/z*X*.5,g=Math.min(i,Math.ceil(2*K/To)+1)}let y=Math.floor(x/To-g/2),_=Math.floor(p/To-g/2),b=e?Ln.capPhone:Ln.capDesktop,[w,S,v]=f.grade.tint,[M,P,R]=f.grade.lift,C=U=>[U[0]*w+M,U[1]*S+P,U[2]*v+R],L=vm(re.ink),B=vm(re.white),N=!1;for(let[U,X]of[["rain",f.rain],["snow",f.snow]]){let O=U==="rain"?c:u,H=X>.01;if(O.mesh.visible=H,!H)continue;N=!0;let z=g*g*wf,K=Math.min(b,z)*Math.min(1,X*1.25),ie=Math.min(1,K/z);h+=Math.round(z*ie);let xe=d[U],Ne=U==="rain"?2.6:.8,j=[f.wind.dirX*f.wind.strength*Ne,f.wind.dirZ*f.wind.strength*Ne],ve=1-Math.exp(-f.dt/(U==="rain"?.6:3));xe[0]+=(j[0]-xe[0])*ve,xe[1]+=(j[1]-xe[1])*ve;let fe=O.u;fe.uBase.value.set(y,_),fe.uTiles.value=g,fe.uKeep.value=ie,fe.uTime.value=f.seconds,fe.uDrift.value.set(xe[0],xe[1]),fe.uView.value.copy(n.uCanvas.value),f.pixelRatio!==void 0&&(fe.uPR.value=f.pixelRatio),fe.uAmount.value=Math.min(1,.6+X*.5),fe.uRainInk.value=Ln.rainInk*(1-.35*f.night),fe.uFlakeInk.value=Ln.flakeInk;let Ue=[w,S,v],be=L.map((at,_e)=>at*.55+[.42,.48,.62][_e]*.45),Je=[.82,.86,.98];fe.uRainCol.value.set(...C(be.map((at,_e)=>at+(Je[_e]/Math.max(.2,Ue[_e])-at)*f.night))),fe.uFlakeCol.value.set(...C(B.map(at=>Math.min(1.25,at/Math.max(.35,1-.55*f.night))))),fe.uRimCol.value.set(...C(L.map((at,_e)=>at+([.5,.55,.7][_e]-at)*.35))),O.mesh.geometry.setDrawRange(0,Math.min(r,z)*6)}return N},dispose(){s.dispose();for(let f of[c,u])f.material.dispose(),f.twin?.dispose()}}}function Ni(n){let e=n.feature!==void 0?"feature":n.prop!==void 0?"prop":"actor",t=n.feature??n.prop??n.actor;if(!t)throw new Error("definePart: give one of feature, prop or actor");return Object.freeze({$type:"part",category:e,type:t,build:n.build})}function bm(n,e){let t=new Map;for(let s of n){let o=`${s.category}:${s.type}`;if(t.has(o))throw new Error(`two parts draw the ${s.category} type '${s.type}'`);t.set(o,s)}let i=(s,o,a)=>{let l=a.structure?a.structure.seed:a.plan.world.seed,c=wo(l,o.id),u={plan:a.plan,structure:a.structure,seed:c,rand:(...h)=>Bt(c,...h),span:a.span??0,mesh:()=>new an({ink:o.id}),parts:r},d=t.get(`${s}:${o.type}`);return d?d.build(o,u):e(s,o,u)},r={has:(s,o)=>t.has(`${s}:${o}`),list:()=>[...t.values()],feature:(s,o)=>i("feature",s,o),prop:(s,o)=>i("prop",s,o),actor:(s,o)=>i("actor",s,o)};return r}function Ef(n){return Object.freeze({...n,$type:"generator"})}function _m(n){if(!n.layer)throw new Error("defineLayer: a layer needs a name");return Object.freeze({...n,$type:"layer"})}function Mm(n,e,t){let i=new Map;for(let l of n){if(i.has(l.kind))throw new Error(`two generators draw the kind '${l.kind}'`);i.set(l.kind,l)}let r=new Set;for(let l of e){if(r.has(l.layer))throw new Error(`two layers are named '${l.layer}'`);r.add(l.layer)}let s=[...e].sort((l,c)=>l.layer<c.layer?-1:l.layer>c.layer?1:0),o=new Map,a=l=>{let c=i.get(l);if(c)return c;let u=o.get(l);return u||o.set(l,u=Ef({kind:l,build:t})),u};return{has:l=>i.has(l),forKind:a,build:(l,c,u)=>a(l.kind).build(l,c,u),layers:()=>s}}var _3=nn("dressing",{lampStreet:4,lampEvery:4,lampGap:2,lampSquare:5,lampCornerGap:3,benchView:.7,bunting:.5,alleyLantern:.4,creeper:.4,doorPots:.4,doorBarrel:.2,doorBicycle:.2,dockRope:.3,dockPots:.2,dockCrates:.25,laundry:.6,laundryGapMax:3,laundryPerThree:2,boxSunny:.5,boxShade:.2,boxTopStorey:3,flagWatchtower:.5,flagPier:.5,flagSquare:4,tuftFar:.4,tuftNear:.04,tuftDrift:.3,tuftDriftSize:3.2,tuftReach:5,tuftFlowers:.55,boulder:.3,beachFind:.09,reeds:.5,lilyPads:.22,parkMin:2,parkMax:16,fieldMin:6,parkTrees:3,yardMax:6,treeEvery:3,treeStreet:6,edgeYard:.4,centreReach:4,nook:1,wallMaxRise:3,wallCreeper:.3,wallDrain:.35},{lampStreet:[2,12,1],lampEvery:[2,8,1],lampGap:[0,4,1],lampSquare:[3,9,1],lampCornerGap:[1,8,1],benchView:[0,1,.05],bunting:[0,1,.05],alleyLantern:[0,1,.05],creeper:[0,1,.05],doorPots:[0,1,.05],doorBarrel:[0,1,.05],doorBicycle:[0,1,.05],dockRope:[0,1,.05],dockPots:[0,1,.05],dockCrates:[0,1,.05],laundry:[0,1,.05],laundryGapMax:[1,3,1],laundryPerThree:[1,3,1],boxSunny:[0,1,.05],boxShade:[0,1,.05],boxTopStorey:[1,6,1],flagWatchtower:[0,1,.05],flagPier:[0,1,.05],flagSquare:[3,8,1],tuftFar:[0,1,.02],tuftNear:[0,1,.02],tuftDrift:[0,1,.02],tuftDriftSize:[1,8,.2],tuftReach:[1,10,1],tuftFlowers:[0,1,.05],boulder:[0,1,.05],beachFind:[0,.5,.01],reeds:[0,1,.05],lilyPads:[0,1,.05],parkMin:[1,6,1],parkMax:[4,30,1],fieldMin:[2,16,1],parkTrees:[1,8,1],yardMax:[2,12,1],treeEvery:[2,6,1],treeStreet:[3,12,1],edgeYard:[0,1,.05],nook:[0,1,.05],centreReach:[0,10,1],wallMaxRise:[1,5,1],wallCreeper:[0,1,.05],wallDrain:[0,1,.05]}),hr=nn("prop",{lampHeight:.86,lampPost:.028,lampLantern:.13,fourArmHeight:1.18,fourArmReach:.2,bridgeLampHeight:.46,lineSag:.07,garmentDrop:.2,garmentSway:.85,flagPole:1.5,flagSway:.9,wallProud:.105,wallCoping:.05,wallCopingOut:.03,wallBack:.08,fenceHeight:.3,gateHalf:.2},{lampHeight:[.6,1.2,.01],lampPost:[.015,.05,.001],lampLantern:[.08,.2,.005],fourArmHeight:[.9,1.6,.01],fourArmReach:[.1,.35,.01],bridgeLampHeight:[.3,.8,.01],lineSag:[0,.2,.005],garmentDrop:[.1,.35,.01],garmentSway:[0,1,.05],flagPole:[1,2.4,.02],flagSway:[0,1,.05],wallProud:[.04,.14,.005],wallCoping:[.02,.1,.005],wallCopingOut:[0,.08,.005],wallBack:[.04,.2,.005],fenceHeight:[.2,.45,.01],gateHalf:[.12,.3,.01]});var fr=n=>(...e)=>Bt(n,...e),Ao=n=>Math.max(0,Math.min(255,Math.round(n)));function ei(n,e,t=1){let[i,r,s]=bn(n),o=1+(e-.5)*.12*t,a=(e*7.31%1-.5)*10*t;return[Ao(i*o+a),Ao(r*o),Ao(s*o-a)]}function ti(n,e,t){let[i,r,s]=bn(n),[o,a,l]=bn(e);return[Ao(i+(o-i)*t),Ao(r+(a-r)*t),Ao(s+(l-s)*t)]}function Cs(n,e,t){let i=Math.hypot(n,e,t)||1;return[n/i,e/i,t/i]}var Tf=Math.hypot(.35,.6),ts=[.35/Tf,.6/Tf],BM=Math.atan2(1,Tf),ru=n=>{let e=BM-n*Math.PI/180;return[Math.cos(e)*ts[0],Math.sin(e),Math.cos(e)*ts[1]]},Rn=[.37,-.93],nt={lit:ru(38.5),mid:ru(46),shade:ru(71),up:[0,1,0]};function Sm(n){return ru(38.5+32.5*Math.max(0,Math.min(1,n)))}function Kt(n,e,t,i,r,s=r,o=r,a={}){let l=Math.max(3,a.seg??8),c=Math.max(2,a.rings??5),u=a.twist??0,d=Array.isArray(a.normal)?a.normal:null,h=typeof a.normal=="function"?a.normal:null,f=(y,_)=>{let b=y/c*Math.PI,w=u+_/l*Math.PI*2,S=y===0||y===c?0:Math.sin(b);return[S*Math.cos(w),-Math.cos(b),S*Math.sin(w)]},m=y=>[e+y[0]*r,t+y[1]*s,i+y[2]*o],x=y=>d||(h?h(y[0],y[1],y[2]):Cs(y[0]/r,y[1]/s,y[2]/o)),p=a.facing,g=a.cut??-.25;for(let y=0;y<c;y++)for(let _=0;_<l;_++){let b=f(y,_+1),w=f(y,_),S=f(y+1,_),v=f(y+1,_+1);if(p){let M=Cs(b[0]+w[0]+S[0]+v[0],b[1]+w[1]+S[1]+v[1],b[2]+w[2]+S[2]+v[2]);if(M[0]*p[0]+M[1]*p[1]+M[2]*p[2]<g)continue}y===0?n.tri(m(b),m(S),m(v),{normals:[x(b),x(S),x(v)]}):y===c-1?n.tri(m(b),m(w),m(S),{normals:[x(b),x(w),x(S)]}):n.quad(m(b),m(w),m(S),m(v),{normals:[x(b),x(w),x(S),x(v)]})}}function Ro(n,e,t,i,r,s=r,o=r,a={}){let l=Math.max(3,a.seg??8),c=Math.max(1,a.rings??3),u=a.twist??0,d=Array.isArray(a.normal)?a.normal:null,h=typeof a.normal=="function"?a.normal:null,f=(p,g)=>{let y=p/c*Math.PI*.5,_=u+g/l*Math.PI*2,b=p===c?0:Math.cos(y);return[b*Math.cos(_),Math.sin(y),b*Math.sin(_)]},m=p=>[e+p[0]*r,t+p[1]*s,i+p[2]*o],x=p=>d||(h?h(p[0],p[1],p[2]):Cs(p[0]/r,p[1]/s+.001,p[2]/o));for(let p=0;p<c;p++)for(let g=0;g<l;g++){let y=f(p,g+1),_=f(p,g),b=f(p+1,g),w=f(p+1,g+1);p===c-1?n.tri(m(y),m(_),m(b),{normals:[x(y),x(_),x(b)]}):n.quad(m(y),m(_),m(b),m(w),{normals:[x(y),x(_),x(b),x(w)]})}}function su(n,e,t,i,r,s=nt.up,o=5,a=r*.6){let l=[s,s,s];for(let c=0;c<o;c++){let u=c/o*Math.PI*2,d=(c+1)/o*Math.PI*2;n.tri([e,t+a,i],[e+r*Math.cos(d),t,i+r*Math.sin(d)],[e+r*Math.cos(u),t,i+r*Math.sin(u)],{normals:l})}}function zM(n,e,t){let i=Math.abs(e)>.9?[1,0,0]:[0,1,0],r=Cs(e*i[2]-t*i[1],t*i[0]-n*i[2],n*i[1]-e*i[0]),s=Cs(e*r[2]-t*r[1],t*r[0]-n*r[2],n*r[1]-e*r[0]);return[r,s]}function Fi(n,e,t,i={}){let r=Math.max(3,i.seg??6),s=e.length;if(s<2)return;let o=p=>typeof t=="number"?t:t[Math.min(p,t.length-1)],a=[],l=[],c=e[0],u=e[s-1],[d,h]=zM(...Cs(u[0]-c[0],u[1]-c[1],u[2]-c[2]));for(let p=0;p<s;p++){let g=e[p],y=o(p),_=[],b=[];for(let w=0;w<r;w++){let S=w/r*Math.PI*2,v=d[0]*Math.cos(S)+h[0]*Math.sin(S),M=d[1]*Math.cos(S)+h[1]*Math.sin(S),P=d[2]*Math.cos(S)+h[2]*Math.sin(S);_.push([g[0]+v*y,g[1]+M*y,g[2]+P*y]),b.push(i.normal??[v,M,P])}a.push(_),l.push(b)}let f=Cs(u[0]-c[0],u[1]-c[1],u[2]-c[2]),m=(d[1]*h[2]-d[2]*h[1])*f[0]+(d[2]*h[0]-d[0]*h[2])*f[1]+(d[0]*h[1]-d[1]*h[0])*f[2];for(let p=0;p+1<s;p++)for(let g=0;g<r;g++){let y=(g+1)%r,_=a[p][g],b=a[p][y],w=a[p+1][y],S=a[p+1][g],v=l[p][g],M=l[p][y],P=l[p+1][y],R=l[p+1][g];m>0?n.quad(_,b,w,S,{normals:[v,M,P,R]}):n.quad(b,_,S,w,{normals:[M,v,R,P]})}let x=(p,g)=>{let y=e[p],_=i.normal??[f[0]*g,f[1]*g,f[2]*g];for(let b=0;b<r;b++){let w=(b+1)%r,S=a[p][b],v=a[p][w];m*g<0?n.tri(y,S,v,{normals:[_,_,_]}):n.tri(y,v,S,{normals:[_,_,_]})}};i.capEnd&&o(s-1)>0&&x(s-1,1),i.capStart&&o(0)>0&&x(0,-1)}function Af(n,e,t,i,r,s=4){let o=typeof r=="number"?[r,r,r,r]:r,a=[],l=(c,u,d,h)=>{if(d<=0){a.push([c,u]);return}for(let f=0;f<=s;f++){let m=h+f/s*Math.PI*.5;a.push([c+Math.cos(m)*d,u+Math.sin(m)*d])}};return l(n+o[0],e+o[0],o[0],Math.PI),l(t-o[1],e+o[1],o[1],Math.PI*1.5),l(t-o[2],i-o[2],o[2],0),l(n+o[3],i-o[3],o[3],Math.PI*.5),a.filter((c,u)=>{let d=a[(u+a.length-1)%a.length];return Math.abs(c[0]-d[0])>1e-6||Math.abs(c[1]-d[1])>1e-6})}function Ps(n,e,t,i,r,s,o=3){for(let a=0;a<o;a++){let l=s("ta",a)*Math.PI*2,c=r*(.25+s("to",a)*.35),u=r*(.7+s("th",a)*.5),d=Math.cos(l),h=Math.sin(l),f=-h*r*.14,m=d*r*.14,x=[e+d*c,t+u,i+h*c],p=[nt.up,nt.up,nt.up];n.tri([e-f,t,i-m],[e+f,t,i+m],x,{normals:p}),n.tri([e+f+d*.004,t,i+m+h*.004],[e-f+d*.004,t,i-m+h*.004],[x[0]+d*.004,x[1],x[2]+h*.004],{normals:p})}}function Va(n,e,t="lantern",i=re.metal){let r=e*.31,s=e*.5,o=e*1.05;return n.at(_i(Math.PI/4),()=>{n.with({color:i,pattern:Pe.metal,ink:`${t}-cap`},()=>{n.lathe([[r*1.5,0],[r*1.5,e*.1]],{segments:4,smooth:!1,capTop:!0,capBottom:!0})}),n.with({color:re.yellow,pattern:Pe.glow,ink:`${t}-glass`},()=>{n.lathe([[r*1.2,e*.1],[s*1.3,e*.1+o]],{segments:4,smooth:!1})}),n.with({color:i,pattern:Pe.metal,ink:`${t}-cap`},()=>{let a=e*.1+o;n.lathe([[s*1.75,a],[s*.6,a+e*.42],[0,a+e*.62]],{segments:4,smooth:!1,capBottom:!0})})}),e*.1+o*.5}function VM(n,e,t,i=.115){n.with({color:re.metal,pattern:Pe.metal,ink:"post"},()=>{n.boxAt([0,0,0],[i,.045,i],{skip:["bottom"]}),n.lathe([[i*.42,.045],[t*1.45,.15],[t,.2],[t*.8,e]],{segments:6})})}var wm=Ni({prop:"lamp",build(n,e){let t=e.mesh(),i=n.variant??"post",r=(e.rand("lean")-.5)*.03,s=dt(0,.7,0),o=n.params?.back??0;return t.at(_t(dt(0,0,-o),Qn(r),_i((e.rand("turn")-.5)*.3)),()=>{if(i==="four-arm"){let a=hr.fourArmHeight*(.98+e.rand("h")*.04),l=hr.fourArmReach,c=a-.33;t.with({color:re.metal,pattern:Pe.metal,ink:"post"},()=>{t.boxAt([0,0,0],[.2,.05,.2],{skip:["bottom"]}),t.boxAt([0,.05,0],[.13,.07,.13],{skip:["bottom"]}),t.lathe([[.05,.12],[.034,.3],[.03,a-.2]],{segments:6});for(let d=0;d<4;d++)t.at(_i(d*Math.PI/2),()=>{t.box([.015,c,-.014],[l+.02,c+.024,.014],{skip:["w"]}),Fi(t,[[.02,c-.14,0],[l-.03,c+.005,0]],.012,{seg:3})})});for(let d=0;d<4;d++)t.at(_t(_i(d*Math.PI/2),dt(l,c+.024,0)),()=>Va(t,hr.lampLantern*.8,`l${d}`));let u=0;t.at(dt(0,a-.2,0),()=>{u=Va(t,hr.lampLantern*1.05,"top")}),s=dt(0,a-.2+u,0)}else if(i==="pier"){t.with({color:re.wood,pattern:Pe.bark,ink:"post"},()=>t.boxAt([0,0,0],[.075,.9,.075],{skip:["bottom"]})),t.with({color:re.metal,pattern:Pe.metal,ink:"bracket"},()=>{t.box([-.012,.9-.09,0],[.012,.9-.066,.2]),Fi(t,[[0,.9-.24,.03],[0,.9-.085,.16]],.012,{seg:3}),t.box([-.006,.9-.13,.164],[.006,.9-.09,.176])});let l=0,c=hr.lampLantern*.85,u=.9-.13-c*1.77;t.at(dt(0,u,.17),()=>{l=Va(t,c,"lantern")}),s=dt(0,u+l,.17),t.at(_t(dt(-.04,.47,0),Qn(Math.PI/2),_i(Math.PI/4)),()=>{let d=[[.062,-.022],[.098,-.022],[.098,.022],[.062,.022],[.062,-.022]];for(let h=0;h<4;h++)t.with({color:h%2?re.white:re.red,pattern:Pe.none,ink:"buoy"},()=>t.lathe(d,{segments:2,start:h*Math.PI/2,sweep:Math.PI/2}))})}else{let a=i==="bridge",l=(a?hr.bridgeLampHeight:hr.lampHeight)*(.97+e.rand("h")*.06),c=hr.lampLantern*(a?.9:1),u=l-c*1.77;VM(t,u,hr.lampPost,a?.09:.115),a||t.with({color:re.metal,pattern:Pe.metal,ink:"post"},()=>t.at(_t(dt(0,u-.07,0),In(0)),()=>t.box([-.085,-.01,-.01],[.085,.01,.01])));let d=0;t.at(dt(0,u,0),()=>{d=Va(t,c,"lantern")}),s=dt(0,u+d,0)}}),{mesh:t.build(),anchors:{"lamp-head":_t(dt(0,0,-o),s)}}}});function HM(n,e,t){let i=(r,s)=>{let o=Math.PI*(1-r/t),a=r===0||r===t?0:Math.sin(o),l=Math.PI*2*s/e;return[a*Math.cos(l),-Math.cos(Math.PI*(r/t)),a*Math.sin(l)]};for(let r=0;r<t;r++)for(let s=0;s<e;s++){let o=i(r,s+1),a=i(r,s),l=i(r+1,s),c=i(r+1,s+1);r===0?n.tri(o,l,c,{normals:[o,l,c]}):r===t-1?n.tri(o,a,l,{normals:[o,a,l]}):n.quad(o,a,l,c,{normals:[o,a,l,c]})}}function Em(n,e,t,i,r,s=r,o=r,a=10,l=6){n.at(_t(dt(e,t,i),lr(r,s,o)),()=>HM(n,a,Math.max(2,l)))}function Co(n,e,t,i,r,s=r,o=r,a=10,l=6){Em(n,e,t,i,r,s,o,a,l)}function ou(n,e,t,i,r=24,s=0,o=Math.PI*2){let a=[0,1,0];for(let l=0;l<r;l++){let c=s+(o-s)*l/r,u=s+(o-s)*(l+1)/r,d=Math.cos(c),h=Math.sin(c),f=Math.cos(u),m=Math.sin(u);n.quad([d*t,e,-h*t],[d*i,e,-h*i],[f*i,e,-m*i],[f*t,e,-m*t],{normals:[a,a,a,a]})}}function Tm(){return new an({ink:"terrain"}).inkOf("sea")}function Am(n,e){let t=e%4*1.7+.4;n.setColor(re.white).setPattern(Rs).setInk("mist"),Co(n,0,0,0,.42,.36,.42,9,5),Co(n,Math.cos(t)*.24,.09,Math.sin(t)*.24,.27,.24,.27,7,4)}var Rm=Ni({actor:"cloud",build(n,e){let t=e.mesh();return Am(t,Math.abs(Math.round(n.params?.look??0))),{mesh:t.build(),animated:!0}}});var Ha=n=>n<0?0:n>1?1:n,GM=n=>{let e=Ha(n);return e*e*(3-2*e)},Ga=(n,e)=>[n[0]-e[0],n[1]-e[1],n[2]-e[2]],au=(n,e)=>[n[1]*e[2]-n[2]*e[1],n[2]*e[0]-n[0]*e[2],n[0]*e[1]-n[1]*e[0]],WM=(n,e)=>n[0]*e[0]+n[1]*e[1]+n[2]*e[2];function Is(n,e=[0,1,0]){let t=Math.hypot(n[0],n[1],n[2]);return t<1e-9?e:[n[0]/t,n[1]/t,n[2]/t]}var ki=[0,1,0];function dr(n,e,t){let i=(r,s,o)=>{let a=au(Ga(e[s],e[r]),Ga(e[o],e[r]));if(Math.hypot(a[0],a[1],a[2])<1e-8)return;let l=[t[r][0]+t[s][0]+t[o][0],t[r][1]+t[s][1]+t[o][1],t[r][2]+t[s][2]+t[o][2]];WM(a,l)>=0?n.tri(e[r],e[s],e[o],{normals:[t[r],t[s],t[o]]}):n.tri(e[r],e[o],e[s],{normals:[t[r],t[o],t[s]]})};i(0,1,2),e.length===4&&i(0,2,3)}function Rf(n,e,t){let i=s=>[-s[0],s[1],s[2]],r=e.length===4?[[0,1,2],[0,2,3]]:[[0,1,2]];for(let s of r)s.every(o=>Math.abs(e[o][0])<1e-6)||dr(n,s.map(o=>i(e[o])),s.map(o=>i(t[o])))}function Po(n,e,t){let i=0,r=0,s=0;for(let o=0;o<e.length;o++){let a=e[o],l=e[(o+1)%e.length];i+=(a[1]-l[1])*(a[2]+l[2]),r+=(a[2]-l[2])*(a[0]+l[0]),s+=(a[0]-l[0])*(a[1]+l[1])}Math.hypot(i,r,s)<1e-9||n.polygon(i*t[0]+r*t[1]+s*t[2]>=0?e:[...e].reverse())}function lu(n){let e=n.beam/2,t=l=>{let c=Math.max(0,(l-.4)/.6),u=Math.max(0,(.4-l)/.4);return n.freeboard+n.bowRise*c*c+n.sternRise*u*u},i=l=>{let c=Ha((l-.55)/.45),u=Ha((.3-l)/.3);return n.draft*(1-.78*c*c)*(1-.35*u*u)},r=l=>{if(l<=n.widest){let u=(n.widest-l)/n.widest;return e*(n.transom+(1-n.transom)*(1-u*u))}let c=Ha((l-n.widest)/(1-n.widest));return e*Math.max(0,1-c*c)**n.bowPoint},s=(l,c)=>{let u=t(l),d=i(l),h=Ha((c+d)/(u+d)),f=n.round+(n.vee-n.round)*GM((l-.45)/.55);return r(l)*h**f},o=n.length-n.stemRake*t(1)-n.transomRake*t(0),a=(l,c)=>(l-.5)*o+n.stemRake*c*l*l*l-n.transomRake*c*(1-l)**3;return{spec:n,z:a,t:l=>l/o+.5,sheer:t,keel:i,outer:s,inner:(l,c)=>Math.max(0,s(l,c)-n.skin),stemHead:[0,t(1),a(1,t(1))],sternHead:[0,t(0),a(0,t(0))]}}function cu(n,e,t,i={hull:"hull",inside:"inside"}){let r=lu(e),s=Math.max(4,Math.round(e.stations??10)),o=[];for(let g=0;g<=s;g++)o.push(1-(1-g/s)**1.2);let a=g=>{let y=r.sheer(g),_=-r.keel(g),b=Math.max(e.boot+.012,y-e.strake);return[_,_*.5,0,e.boot,(e.boot+b)/2,b,y]},l=7,c=o.map(g=>a(g).map(y=>[r.outer(g,y),y,r.z(g,y)])),u=(g,y,_,b,w)=>{let S=Ga(g[Math.min(s,y+1)][_],g[Math.max(0,y-1)][_]),v=Ga(g[y][Math.min(b-1,_+1)],g[y][Math.max(0,_-1)]),M=Is(au(v,S),[1,0,0]);return w?[-M[0],-M[1],-M[2]]:M},d=c.map((g,y)=>g.map((_,b)=>{let w=u(c,y,b,l,!1);return b===l-1?Is([w[0],w[1]+.9,w[2]]):w})),h=g=>[-g[0],g[1],g[2]],f=[t.bottom,t.bottom,t.bottom,t.topsides,t.topsides,t.strake];n.with({ink:i.hull},()=>{for(let S=0;S+1<l;S++){n.setColor(f[S]);for(let v=0;v<s;v++){let M=[c[v][S],c[v+1][S],c[v+1][S+1],c[v][S+1]],P=[d[v][S],d[v+1][S],d[v+1][S+1],d[v][S+1]];dr(n,M,P),Rf(n,M,P)}}n.setColor(t.rail);for(let S=0;S<s;S++){let v=c[S][l-1],M=c[S+1][l-1],P=[Math.max(0,v[0]-e.skin),v[1],v[2]],R=[Math.max(0,M[0]-e.skin),M[1],M[2]],C=[v,M,R,P],L=[d[S][l-1],d[S+1][l-1],ki,ki];dr(n,C,L),Rf(n,C,L)}let g=c[0],y=[...g.slice(1).map(h),...g.slice(1).reverse()],_=g[0];n.setColor(t.topsides),Po(n,[_,...y],[0,0,-1]);let b=g[l-1],w=Math.max(0,b[0]-e.skin);n.setColor(t.rail),Po(n,[[-w,b[1],b[2]],[w,b[1],b[2]],[w,b[1],b[2]+e.skin],[-w,b[1],b[2]+e.skin]],ki)});let m=g=>{let y=r.sheer(g),_=Math.min(e.sole,y-.01);return[_,(_+y)/2,y]},x=o.map(g=>m(g).map(y=>[r.inner(g,y),y,r.z(g,y)])),p=x.map((g,y)=>g.map((_,b)=>u(x,y,b,3,!0)));return n.with({ink:i.inside,color:t.inside},()=>{for(let _=0;_<2;_++)for(let b=0;b<s;b++){let w=[x[b][_],x[b+1][_],x[b+1][_+1],x[b][_+1]],S=[p[b][_],p[b+1][_],p[b+1][_+1],p[b][_+1]];dr(n,w,S),Rf(n,w,S)}let g=x[0],y=e.skin;Po(n,[h(g[0]),g[0],g[1],g[2],h(g[2]),h(g[1])].map(_=>[_[0],_[1],_[2]+y]),[0,0,1]),n.setColor(t.sole);for(let _=0;_<s;_++){let b=x[_][0],w=x[_+1][0];dr(n,[h(b),b,w,h(w)],[ki,ki,ki,ki])}}),r}function Io(n,e,t,i,r,s=.02){let o=e.z(t,r),a=Math.min(e.inner(e.t(o-i/2),r),e.inner(e.t(o+i/2),r))+e.spec.skin*.4;a<=.01||n.box([-a,r-s,o-i/2],[a,r,o+i/2],{skip:["w","e"]})}function Cm(n,e,t,i,r=.012,s=.012,o=5){let a=[];for(let u=0;u<=o;u++){let d=t+(i-t)*u/o,h=e.sheer(d)-r,f=e.inner(d,h)+e.spec.skin*.5,m=e.z(d,h);a.push({l:[-f,h,m],m:[0,h+s*Math.min(1,f/.08),m],r:[f,h,m]})}let l=u=>Is([u*.18,1,0]);for(let u=0;u<o;u++){let d=a[u],h=a[u+1];dr(n,[d.m,d.r,h.r,h.m],[ki,l(1),l(1),ki]),dr(n,[d.l,d.m,h.m,h.l],[l(-1),ki,ki,l(-1)])}let c=(u,d)=>{let h=e.sheer(u)-r,f=Math.min(e.spec.sole,h-.005),m=e.inner(u,h)+e.spec.skin*.5,x=e.inner(u,f)+e.spec.skin*.5;if(m<.012)return;let p=e.z(u,h),g=e.z(u,f);Po(n,[[-x,f,g],[x,f,g],[m,h,p],[0,h+s*Math.min(1,m/.08),p],[-m,h,p]],[0,0,d])};t>.02&&c(t,-1),i<.98&&c(i,1)}function Pm(n,e,t,i,r,s,o=s,a=6){n.at([1,0,0,0,0,1,0,0,0,0,1,0,e,0,t,1],()=>n.lathe([[s,i],[o,r]],{segments:a,capTop:!0}))}function Ls(n,e,t,i,r=i){let s=Is(Ga(t,e),[0,0,1]),o=Is(au(ki,s),[1,0,0]),a=Is(au(s,o)),l=(u,d,h)=>[u[0]+o[0]*d*i*.5+a[0]*h*r*.5,u[1]+o[1]*d*i*.5+a[1]*h*r*.5,u[2]+o[2]*d*i*.5+a[2]*h*r*.5],c=[[1,1],[-1,1],[-1,-1],[1,-1]];for(let u=0;u<4;u++){let[d,h]=c[u],[f,m]=c[(u+1)%4],x=Is([o[0]*(d+f)+a[0]*(h+m),o[1]*(d+f)+a[1]*(h+m),o[2]*(d+f)+a[2]*(h+m)]);dr(n,[l(e,d,h),l(e,f,m),l(t,f,m),l(t,d,h)],[x,x,x,x])}Po(n,c.map(([u,d])=>l(e,u,d)),[-s[0],-s[1],-s[2]]),Po(n,c.map(([u,d])=>l(t,u,d)),s)}function XM(){return[[re.white,Dn.roof[0]],[re.white,Dn.roof[1]],[Dn.wall[0],re.white],[re.white,Dn.roof[3]],[Dn.wall[2],re.redDark],[Dn.roof[1],re.white],[Dn.wall[3],re.white],[re.white,Dn.roof[2]]]}function uu(n){let e=XM(),[t,i]=e[Math.abs(Math.round(n??0))%e.length];return{bottom:re.redDark,topsides:t,strake:i,rail:Dn.wood[5],inside:re.wood,sole:Dn.wood[3],accent:i===re.white?t:i,seat:Dn.wood[5],spar:Dn.wood[1]}}var ci=nn("boats",{rowLength:.62,rowBeam:.27,sailLength:.95,sailBeam:.35,mast:1.02,fishLength:1.1,fishBeam:.44,bob:.012,roll:.045,pitch:.025,bobPeriod:2.3,wakeEvery:2.8,wakeLife:1.8,rowPerCells:2,rowMinCells:1,line:.34,drift:.55,lineSpring:26,damping:2.2,clear:.26,swing:.42,sailMax:3,laneClear:3,laneEdge:.7,laneMin:12,speed:1.15,beatSpeed:.45,speedMin:.22,turn:1.6,heel:.2,boomIn:.2,boomOut:1.25,tack:.55,tackDead:.12},{rowLength:[.4,.9,.01],rowBeam:[.18,.4,.01],sailLength:[.7,1.3,.01],sailBeam:[.25,.5,.01],mast:[.7,1.5,.01],fishLength:[.8,1.5,.01],fishBeam:[.3,.6,.01],bob:[0,.05,.001],roll:[0,.2,.005],pitch:[0,.1,.005],bobPeriod:[.8,6,.1],wakeEvery:[.5,8,.1],wakeLife:[.5,5,.1],rowPerCells:[1,8,1],rowMinCells:[1,6,1],line:[.15,.8,.01],drift:[0,2,.05],lineSpring:[4,30,1],damping:[.5,6,.1],clear:[.15,.5,.01],swing:[.1,.8,.01],sailMax:[0,6,1],laneClear:[2,5,.25],laneEdge:[.4,2,.05],laneMin:[4,40,1],speed:[.2,4,.05],beatSpeed:[.1,1,.05],speedMin:[0,1,.02],turn:[.3,6,.1],heel:[0,.5,.01],boomIn:[0,.6,.01],boomOut:[.6,1.5,.01],tack:[.1,2,.05],tackDead:[0,.5,.01]});function Cf(){return{length:ci.sailLength,beam:ci.sailBeam,freeboard:.1,bowRise:.075,sternRise:.022,draft:.08,widest:.4,transom:.62,bowPoint:1.15,stemRake:.5,transomRake:.16,round:.42,vee:.95,skin:.024,strake:.036,boot:.02,sole:.02,stations:10}}function Lo(){let n=lu(Cf()),e=.62,t=n.z(e,0),i=ci.mast,r=.27,s=t-.012-(n.z(0,0)+.09),o=[0,n.stemHead[1]+.012,n.stemHead[2]-.03],a=[0,i*.9,t+.02],l=a[1]-o[1],c=a[2]-o[2],u=Math.atan2(-c,l),d=r-.01-o[1],h=t+.05-o[2],f=Math.sin(u),m=Math.cos(u);return{mastT:e,mastZ:t,mastTop:i,gooseneck:[0,r,t-.012],foot:s,luff:i-r-.05,jibTack:o,jibSlant:u,jibLuff:Math.hypot(l,c),jibClew:[0,d*m-h*f,d*f+h*m]}}var Im=Ni({actor:"sailboat",build(n,e){let t=e.mesh(),i=uu(n.params?.look),r=Lo(),s=cu(t,Cf(),i);t.with({color:i.seat,ink:"deck"},()=>Cm(t,s,r.mastT-.035,1)),t.with({color:i.seat,ink:"thwarts"},()=>{Io(t,s,.36,.08,s.sheer(.36)-.03),Io(t,s,.075,.1,s.sheer(.075)-.03)}),t.with({color:i.spar,ink:"mast"},()=>Pm(t,0,r.mastZ,s.spec.sole,r.mastTop,.021,.013)),t.with({ink:"rudder"},()=>{let l=s.sheer(0),c=s.z(0,l);t.setColor(i.accent),t.box([-.009,-.07,c-.085],[.009,l+.03,c-.004]),t.setColor(i.spar);let u=(e.rand("tiller")-.5)*.05;Ls(t,[0,l+.026,c-.04],[u,l+.05,c+.2],.018)});let o=r.mastTop,a=.13;return t.with({color:n.params?.look!==void 0&&Math.round(n.params.look)%2===1?re.yellow:re.red,ink:"pennant",sway:(l,c,u)=>Math.min(1,Math.max(0,(r.mastZ-u)/a))*.8},()=>{for(let l of[-1,1]){let c=l*.003,u=[[c,o-.005,r.mastZ],[c,o-.065,r.mastZ],[c,o-.035,r.mastZ-a]],d=[l,0,0];t.tri(u[0],l>0?u[1]:u[2],l>0?u[2]:u[1],{normals:[d,d,d]})}}),{mesh:t.build(),animated:!0}}});function qM(){return{length:ci.rowLength,beam:ci.rowBeam,freeboard:.085,bowRise:.06,sternRise:.02,draft:.05,widest:.42,transom:.7,bowPoint:1,stemRake:.4,transomRake:.14,round:.38,vee:.85,skin:.022,strake:.03,boot:.016,sole:.012,stations:9}}var Lm=Ni({actor:"rowboat",build(n,e){let t=e.mesh(),i=uu(n.params?.look),r=cu(t,qM(),i);return t.with({color:i.seat,ink:"thwarts"},()=>{for(let s of[.36,.62])Io(t,r,s,.075,r.sheer(s)-.026);Io(t,r,.085,.085,r.sheer(.085)-.026)}),t.with({ink:"oars"},()=>{let s=r.sheer(.5)-.014;for(let o of[-1,1]){let a=(e.rand("oar",o)-.5)*.025,l=[o*.05+a,s,r.z(.2,s)],c=[o*.036,s+.004,r.z(.68,s)],u=[o*.026,s+.006,r.z(.84,s)];t.setColor(i.spar),Ls(t,l,c,.018),t.setColor(re.white),Ls(t,c,u,.04,.012)}}),{mesh:t.build(),animated:!0}}});var YM=.1,ZM=.075,KM=.003;function Dm(n,e,t,i,r,s,o){for(let a of[1,-1]){let l=[a,0,0],c=(u,d)=>{let h=u/t,f=d/i,m=r(h,f);return[e*s(h,f)+a*KM,m[1],m[2]]};for(let u=0;u<i;u++){n.setColor(o(u));for(let d=0;d<t;d++)dr(n,[c(d,u),c(d+1,u),c(d+1,u+1),c(d,u+1)],[l,l,l,l])}}}function Nm(n,e,t){let i=[Dn.roof[0],Dn.roof[1],re.yellow,Dn.roof[3]],r=i[n%i.length],s=Math.floor(n/i.length)%3;return t?()=>s===1?re.white:r:o=>s===0?re.white:s===1?o===e-2||o===e-1?r:re.white:o===1?r:re.white}var Fm=Ni({actor:"boat-sail",build(n,e){let t=e.mesh(),i=Lo(),r=(n.params?.side??1)<0?-1:1,s=Math.abs(Math.round(n.params?.look??0));if(t.setInk("sail"),n.variant==="jib"){let o=i.jibLuff*.96,a=i.jibClew,l=4;Dm(t,r,3,l,(c,u)=>{let d=.03+u*(o-.03),h=a[1]+u*(o-a[1]),f=a[2]*(1-u)*(1-.18*u);return[0,d+(h-d)*c,f*c]},(c,u)=>ZM*Math.sin(Math.PI*c**.85)*(1-u)**.6,Nm(s,l,!0))}else{let o=i.foot,a=i.luff,l=5,c=u=>o*(1-u)*(1+.5*u*(1-u)*1.6);Dm(t,r,4,l,(u,d)=>[0,.025+d*a+u*(1-d)*.035,-c(d)*u],(u,d)=>YM*Math.sin(Math.PI*u**.8)*(1-d)**.55*(.35+.65*Math.min(1,d*6+.2)),Nm(s,l,!1)),t.with({color:Dn.wood[1],ink:"boom"},()=>Ls(t,[0,0,.01],[0,.03,-o-.03],.024))}return{mesh:t.build(),animated:!0}}});var km=.09,Om=Ni({actor:"water-ring",build(n,e){let t=e.mesh();t.setColor(re.foam).setInkId(Tm());let i=[0,1,0],r=n.variant==="hull",s=r?4:3,o=e.rand("turn")*Math.PI*2,a=Math.PI*2/s,l=r?5:6;for(let c=0;c<s;c++){let u=a*(.14+.2*e.rand("gap",c)),d=o+c*a+u/2,h=o+(c+1)*a-u/2;for(let f=0;f<l;f++){let m=d+(h-d)*f/l,x=d+(h-d)*(f+1)/l,p=km*Math.sin(Math.PI*(f+.15)/(l+.3))**.6,g=km*Math.sin(Math.PI*(f+1.15)/(l+.3))**.6,y=(_,b,w)=>[Math.cos(_)*b,w,-Math.sin(_)*b];t.quad(y(m,1-p,0),y(m,1,1),y(x,1,1),y(x,1-g,0),{normals:[i,i,i,i]}),t.quad(y(m,1,1),y(m,1+p,0),y(x,1+g,0),y(x,1,1),{normals:[i,i,i,i]})}}return{mesh:t.build(),animated:!0}}});var $M={generators:Mm([],[],()=>{throw new Error("Unexpected structure")}),parts:bm([wm,Rm,Im,Lm,Fm,Om],()=>{throw new Error("Unknown scene part")})},Pf=()=>$M;function zm(n){let e=n.getExtension("WEBGL_debug_renderer_info");return[n.getParameter(n.RENDERER),e&&n.getParameter(e.UNMASKED_RENDERER_WEBGL)].some(i=>typeof i=="string"&&i.includes("Direct3D"))}var Um=`layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;`,Bm="void main(){",JM=`
void main(){
  lcMain();
  oPacked = (uvec4(floor(clamp(oColor, 0.0, 1.0) * 255.0 + 0.5)) << 8u) | uvec4(floor(clamp(oId, 0.0, 1.0) * 255.0 + 0.5));
}
`;function Vm(n){if(n.split(Um).length!==2||n.split(Bm).length!==2)throw new Error("packOutputs: not a shader with the two outputs and one main");return n.replace(Um,`vec4 oColor;
vec4 oId;
layout(location = 0) out highp uvec4 oPacked;`).replace(Bm,"void lcMain(){")+JM}var Hm=`
precision highp float;
uniform highp usampler2D tPacked;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oId;
void main(){
  uvec4 p = texelFetch(tPacked, ivec2(gl_FragCoord.xy), 0);
  oColor = vec4(p >> 8u) / 255.0;
  oId = vec4(p & 255u) / 255.0;
}
`;var Do={x0:-2,z0:-2,size:52,top:56,range:58},Gm=`
precision highp float;
precision highp int;
precision highp sampler2D;
in vec3 position;
in vec4 color;
in float slot;
in vec2 ink;
uniform sampler2D uSlots;
uniform vec4 uMap;        // x0, z0, 1 / size, top
uniform float uMapRange;
uniform float uBare;      // Seasons: how far the broadleaves have lost their leaves (src/render/shaders/season.ts)
float h1(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
void main(){
  // Seasons: a broadleaf that has dropped most of its leaves no longer shelters the ground under it
  // (the same per-tree timing as the surface shader's treeBare).
  if (uBare > 0.0) {
    float e = ink.y / 256.0;
    if ((e > 200.5 && e < 201.5) || (e > 202.5 && e < 203.5)) {
      vec2 id = vec2(floor(ink.x / 256.0), mod(ink.x, 256.0));
      float o = h1(id + 0.71) * 0.38;
      if (smoothstep(o, o + 0.6, uBare) > 0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
    }
  }
  vec3 p = position;
  float glow = 1.0;
  int s = int(slot + 0.5);
  if (s > 0) {
    ivec2 at = ivec2((s & 63) * 4, s >> 6);
    vec4 r0 = texelFetch(uSlots, at, 0);
    vec4 r1 = texelFetch(uSlots, at + ivec2(1, 0), 0);
    vec4 r2 = texelFetch(uSlots, at + ivec2(2, 0), 0);
    glow = texelFetch(uSlots, at + ivec2(3, 0), 0).x;
    p = vec3(dot(r0.xyz, position) + r0.w, dot(r1.xyz, position) + r1.w, dot(r2.xyz, position) + r2.w);
  }
  // Light beams, mist, things in the air (src/gen/airborne.ts) and ghosts are not there as far as
  // the ground is concerned.
  float pat = color.a * 255.0;
  if (pat > 127.5 || abs(pat - 27.0) < 0.5 || abs(pat - 28.0) < 0.5 || glow < -0.5) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 uv = (p.xz - uMap.xy) * uMap.z;
  gl_Position = vec4(uv * 2.0 - 1.0, (uMap.w - p.y) / uMapRange * 2.0 - 1.0, 1.0);
}
`,Wm=`
precision highp float;
out vec4 oColor;
void main(){ oColor = vec4(0.0); }
`,Xm=`
precision highp float;
precision highp sampler2D;
in vec2 vUv;
out vec4 oColor;
uniform sampler2D tHeight;
uniform vec4 uMap;
uniform float uMapRange;
uniform vec2 uToLight;    // unit vector on the ground, toward the light
float heightAt(vec2 xz){ return uMap.w - texture(tHeight, (xz - uMap.xy) * uMap.z).x * uMapRange; }
void main(){
  vec2 p = vUv / uMap.z + uMap.xy;
  float h0 = heightAt(p);
  // Contact: two rings of taps; anything a hand's width taller than here counts.
  float contact = 0.0;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.7854;
    vec2 d = vec2(cos(a), sin(a));
    contact += smoothstep(0.1, 0.45, heightAt(p + d * 0.13) - h0) * 0.6;
    contact += smoothstep(0.1, 0.45, heightAt(p + vec2(d.x * 0.9239 - d.y * 0.3827, d.x * 0.3827 + d.y * 0.9239) * 0.3) - h0) * 0.4;
  }
  contact /= 8.0;
  // Cast: walk toward the light and remember the steepest thing in the way.
  float horizon = 0.0;
  for (int i = 0; i < 32; i++) {
    float t = 0.05 + 2.4 * pow(float(i) / 31.0, 1.3);
    horizon = max(horizon, (heightAt(p + uToLight * t) - h0 - 0.06) / t);
  }
  oColor = vec4(contact, clamp(horizon / 3.0, 0.0, 1.0), 0.0, 1.0);
}
`;var jM=[1,0,0,0],hu=class{rows=4;data=new Float32Array(this.rows*256*4);generation=0;dirty=!0;moved=!0;urgent=!0;free=[];next=1;matrix=new Float32Array(this.rows*64*12);hidden=new Uint8Array(this.rows*64);aloof=new Uint8Array(this.rows*64);kind=new Uint8Array(this.rows*64);constructor(){this.reset(0)}get capacity(){return this.rows*64}get used(){return this.next-1-this.free.length}alloc(e=!1){let t=this.free.pop()??this.next++;return t>=this.capacity&&this.grow(),this.aloof[t]=e?1:0,this.reset(t),t}release(e){e<=0||(this.reset(e),this.free.push(e))}setMatrix(e,t){let i=e*12,r=this.matrix;r[i]=t[0],r[i+1]=t[4],r[i+2]=t[8],r[i+3]=t[12],r[i+4]=t[1],r[i+5]=t[5],r[i+6]=t[9],r[i+7]=t[13],r[i+8]=t[2],r[i+9]=t[6],r[i+10]=t[10],r[i+11]=t[14],this.hidden[e]||this.write(e)}setKind(e,t){this.kind[e]=t}setVisible(e,t){!!this.hidden[e]!=!t&&(this.hidden[e]=t?0:1,t?this.write(e):(this.data.fill(0,e*16,e*16+12),this.dirty=!0,this.touch(e)))}isVisible(e){return!this.hidden[e]}setParams(e,t,i=0,r=0,s=0){let o=e*16+12,a=this.data;a[o]===t&&a[o+1]===i&&a[o+2]===r&&a[o+3]===s||(a[o]=t,a[o+1]=i,a[o+2]=r,a[o+3]=s,this.dirty=!0)}write(e){let t=this.matrix,i=this.data;for(let r=0,s=e*12,o=e*16;r<12;r++)i[o+r]=t[s+r];this.dirty=!0,this.touch(e)}touch(e){if(this.aloof[e])return;let t=this.kind[e];t!==1&&(this.moved=!0,t===2&&(this.urgent=!0))}reset(e){let t=e*12;this.matrix.fill(0,t,t+12),this.matrix[t]=1,this.matrix[t+5]=1,this.matrix[t+10]=1,this.hidden[e]=0,this.kind[e]=0,this.write(e),this.data.set(jM,e*16+12)}grow(){this.rows*=2;let e=new Float32Array(this.rows*256*4);e.set(this.data),this.data=e;let t=new Float32Array(this.capacity*12);t.set(this.matrix),this.matrix=t;let i=new Uint8Array(this.capacity);i.set(this.hidden),this.hidden=i;let r=new Uint8Array(this.capacity);r.set(this.aloof),this.aloof=r;let s=new Uint8Array(this.capacity);s.set(this.kind),this.kind=s,this.generation++,this.dirty=!0}};var ni={water:0,sand:1,grass:2,rock:3};var Ar=6,kf=4,If=4,Jm=4,Of=10,jm=.12,qm={sand:0,earth:1,rock:2},fu=(n,e,t)=>({run:n.run+(e.run-n.run)*t,rock:n.rock+(e.rock-n.rock)*t,lip:n.lip+(e.lip-n.lip)*t,shelf:n.shelf+(e.shelf-n.shelf)*t}),Wa=49,Lf=1<<22;function Fo(n,e,t){let i=Math.floor(e),r=Math.floor(t),s=e-i,o=t-r,a=s*s*(3-2*s),l=o*o*(3-2*o),c=Bt(n,i,r),u=Bt(n,i+1,r),d=Bt(n,i,r+1),h=Bt(n,i+1,r+1);return c+(u-c)*a+(d-c)*l+(c-u-d+h)*a*l}function du(n,e,t,i,r){if(!An(t,i))return!1;let s=n.height[tn(t,i)];if(s===r)return e.blocks.has(jr(t,r,i))||e.floors.has(jr(t,r,i));if(s<r){for(let o=s;o<r;o++)if(e.blocks.has(jr(t,o,i)))return!0}return!1}function xu(n,e){let t=n.terrain,i=n.world,r=t.seed,s=(h,f)=>An(h,f)?t.height[tn(h,f)]:0,o=(h,f)=>An(h,f)&&t.material[tn(h,f)]===kf,a=(h,f,m)=>{let x=(C,L)=>s(C,L)>=m,p=[[h-1,f-1],[h,f-1],[h-1,f],[h,f]],g=0,y=!1;for(let[C,L]of p)x(C,L)?g++:o(C,L)&&(y=!0);if(!y||g!==1&&g!==3)return 0;let _=g===1,[b,w]=p.find(([C,L])=>x(C,L)===_),S=b===h-1?1:-1,v=w===f-1?1:-1,M=(C,L)=>x(C,L)===_,P=M(b,w-v)&&M(b+S,w-v),R=M(b-S,w)&&M(b-S,w+v);return P&&R?1:P||R?.6:0},l=new Uint8Array(Wa*49*(Of+1)),c=h=>{let f=l[h];if(f===0){let m=h%Wa,x=Math.floor(h/Wa)%49,p=Math.floor(h/(Wa*49)),g=du(t,i,m-1,x-1,p)||du(t,i,m,x-1,p)||du(t,i,m-1,x,p)||du(t,i,m,x,p);l[h]=f=g?2:1}return f===2},u=(h,f,m)=>{let x=h+Wa*(f+49*m),p=c(x);return e?.list?.add(x*2+(p?1:0)),p},d=(h,f,m,x)=>{if(i.floors.has(jr(h,m,f)))return!0;for(let p=m;p<x;p++)if(i.blocks.has(jr(h,p,f)))return!0;return!1};return{seed:r,h:s,mat:(h,f)=>An(h,f)?t.material[tn(h,f)]:ni.water,radius(h,f,m){if(u(h,f,m))return Math.min(Ct.radiusBuilt,Ct.radius);let x=Math.max(.05,Ct.radius-Ct.radiusVary*Bt(r,"r",h,f)),p=a(h,f,m);return p>0?x+(.5-x)*p:x},straight(h,f,m){return u(h,f,m)?0:a(h,f,m)},warp(h,f){let m=Ct.wobble*2;return[h+(Fo(r^81,h*.83,f*.83)-.5)*m,f+(Fo(r^167,h*.83,f*.83)-.5)*m]},built(h,f,m,x){if(!An(h,f))return!1;let p=d(h,f,m,x);return e?.list?.add(Lf+((tn(h,f)*16+m)*16+x)*2+(p?1:0)),p},shelf(h,f,m){let x=Fo(r^493+m*977,h*.5,f*.5),p=Math.min(1,Math.max(0,(x-.5)/.2));return p*p*(3-2*p)},holds(h){let f=(h&1)===1;if(h<Lf)return c(h>>1)===f;let m=h-Lf>>1,x=m>>8;return d(x%48,x/48|0,m>>4&15,m&15)===f}}}function No(n,e,t,i,r,s){let o=n.h(e,t),a=n.h(i,r),l=n.mat(e,t),c=o-a>=2||l===ni.rock?"rock":l===ni.sand?"sand":"earth",u=s===1&&a===0,d=u&&o===1&&l===ni.grass,h=c==="sand"?Ct.beachRun:d?Ct.bankRun:u?Ct.shoreRun:c==="earth"?Ct.earthRun:Ct.rockRun,f=a+Math.max(1,Math.floor((o-a)/2)),m=o>s&&s===f&&!u&&!n.built(i,r,a,o)?1:0;return{shore:c,run:h,rock:c==="rock"?1:0,lip:c!=="sand"&&l===ni.grass&&o===s?1:0,shelf:m}}var Ym=(n,e)=>qm[e.shore]>qm[n.shore]?e.shore:n.shore;function ko(n,e,t,i,r,s,o){(t[2]-e[2])*(i[0]-e[0])-(t[0]-e[0])*(i[2]-e[2])>=0?n.tri(e,t,i,{edge:[r,s,o]}):n.tri(e,i,t,{edge:[r,o,s]})}var Zm=(n,e,t)=>[Math.round(n[0]+(e[0]-n[0])*t),Math.round(n[1]+(e[1]-n[1])*t),Math.round(n[2]+(e[2]-n[2])*t)],pu=(n,e,t)=>({p:[n.p[0]+(e.p[0]-n.p[0])*t,n.p[1],n.p[2]+(e.p[2]-n.p[2])*t],e:n.e+(e.e-n.e)*t,r:n.r+(e.r-n.r)*t}),QM=3;function Df(n,e){let[t,,i]=e.p,r=Fo(n.seed^961,t*1.6,i*1.6)-.5+(Fo(n.seed^1917,t*4.3,i*4.3)-.5)*.35,s=Fo(n.seed^1449,t*2.9,i*2.9),o=s>.74?(s-.74)*4*Ct.rockTufts*4:0;return e.r+r*Ct.rockWander-o}function Xa(n,e,t,i,r,s,o){let a=Df(e,i),l=Df(e,r),c=Df(e,s),u=Math.min(a,l,c),d=Math.max(a,l,c),h=1.1*Ct.rockWander*(.5/(1<<o))+.03;if(o<QM&&u<.5+h&&d>.5-h){let S=pu(i,r,.5),v=pu(r,s,.5),M=pu(s,i,.5);Xa(n,e,t,i,S,M,o+1),Xa(n,e,t,S,r,v,o+1),Xa(n,e,t,M,v,s,o+1),Xa(n,e,t,S,v,M,o+1);return}let f=[i,r,s],m=[a,l,c],x=[],p=[];for(let S=0;S<3;S++){let v=f[S],M=f[(S+1)%3],P=m[S],R=m[(S+1)%3];if((P>=.5?x:p).push([v,P]),P>=.5!=R>=.5){let C=pu(v,M,(.5-P)/(R-P));x.push([C,.5]),p.push([C,.5])}}let g=Na(t),y=bn(Ct.grassDry),_=bn(Ct.rockTop),b=bn(Ct.rockMoss),w=(S,v)=>{if(S.length<3)return;v?n.setPattern(Pe.rock).setInk(`ground${t}`):n.setPattern(Pe.grass).setInk(`ground${t}`);let M=([P,R])=>v?Zm(_,b,Math.min(1,Math.max(0,(.78-R)/.28))*.55):Zm(g,y,Math.min(1,Math.max(0,(R-.12)/.38))*.8*Math.min(1,P.e));for(let P=1;P+1<S.length;P++){let R=S[0],C=S[P],L=S[P+1],B=v?[Wn,Wn,Wn]:[R[0].e,C[0].e,L[0].e];(C[0].p[2]-R[0].p[2])*(L[0].p[0]-R[0].p[0])-(C[0].p[0]-R[0].p[0])*(L[0].p[2]-R[0].p[2])>=0?n.tri(R[0].p,C[0].p,L[0].p,{edge:B,colors:[M(R),M(C),M(L)]}):n.tri(R[0].p,L[0].p,C[0].p,{edge:[B[0],B[2],B[1]],colors:[M(R),M(L),M(C)]})}};w(x,!0),w(p,!1)}function eS(n,e,t,i){return n&&!e&&!t||!n&&e&&t&&i}function Ff(n,e,t,i,r,s,o,a,l,c=Wn,u=Wn){let d=t[0]-e[0],h=t[1]-e[1],f=t[2]-e[2],m=r[0]-e[0],x=r[1]-e[1],p=r[2]-e[2];(h*p-f*x)*s[0]+(f*m-d*p)*s[1]+(d*x-h*m)*s[2]>=0?n.quad(e,t,i,r,{normals:[s,o,a,l],edge:[c,u,u,c]}):n.quad(t,e,r,i,{normals:[o,s,l,a],edge:[u,c,c,u]})}function mu(n,e,t,i,r,s){if(e.length<2)return;let o=t==="sand",a=c=>{if(o)return 0;let u=Math.min(1,c.out/.05);return Math.min(Ct.turf*(1-.4*c.rock),(r-i)*.4)*Math.max(c.lip,u)};o?n.setColor(re.sand).setPattern(Pe.sand).setInk(`ground${s}`):n.setColor(re.rock).setPattern(Pe.rock).setInk("bank");let l=(c,u,d=0)=>[c.x+c.nx*(c.out+d),u,c.z+c.nz*(c.out+d)];for(let c=0;c+1<e.length;c++){let u=e[c],d=e[c+1],h=m=>{let x=r-a(m)-i,p=Math.hypot(x,m.run)||1;return[m.nx*x/p,m.run/p,m.nz*x/p]},f=m=>o?tS([m.nx*.5,1,m.nz*.5]):h(m);Ff(n,l(u,i,u.run),l(d,i,d.run),l(d,r-a(d)),l(u,r-a(u)),h(u),h(d),f(d),f(u),o?Wn:u.rock,o?Wn:d.rock)}if(!o){n.setColor(re.grassSide).setPattern(Pe.none).setInk("turf");for(let c=0;c+1<e.length;c++){let u=e[c],d=e[c+1],h=a(u),f=a(d);if(h<.004&&f<.004)continue;let m=[u.nx,0,u.nz],x=[d.nx,0,d.nz],p=g=>Ct.turfOut*Math.min(1,g/.03);Ff(n,l(u,r-h,p(h)),l(d,r-f,p(f)),l(d,r),l(u,r),m,x,x,m)}n.setColor(Na(s)).setPattern(Pe.grass).setInk(`ground${s}`);for(let c=0;c+1<e.length;c++){let u=e[c],d=e[c+1];if(u.out<.004&&d.out<.004)continue;let h=[u.x,r,u.z],f=[d.x,r,d.z];ko(n,h,f,l(d,r),Wn,Wn,Wn),ko(n,h,l(d,r),l(u,r),Wn,Wn,Wn)}}}function tS(n){let e=Math.hypot(n[0],n[1],n[2])||1;return[n[0]/e,n[1]/e,n[2]/e]}function ns(n,e,t,i,r,s,o){let a=e.h(t,i),l=e.h(t+r,i),c=e.h(t,i+s),u=e.h(t+r,i+s),d=a>=o,h=l>=o,f=c>=o,m=u>=o,x=!d&&h&&f&&m;if(!d&&!x||a>o&&l>o&&c>o&&u>o)return;let p=t+(r>0?1:0),g=i+(s>0?1:0),y=Math.min(.5,e.radius(p,g,o)),_=o*.8,b=(we,D,Fe)=>{let ze=p-r*we,mt=g-s*D;return Fe?e.warp(ze,mt):[ze,mt]},w=(we,D)=>we<o?null:we===o&&D===ni.sand?0:1,S=w(a,e.mat(t,i)),v=w(l,e.mat(t+r,i)),M=w(c,e.mat(t,i+s)),P=w(u,e.mat(t+r,i+s)),R=(...we)=>{let D=0,Fe=0;for(let ze of we)ze!==null&&(D+=ze,Fe++);return Fe?D/Fe:1},C=R(S,v,M,P),L=S??C,B=S===null?C:R(S,M),N=S===null?C:R(S,v),U=(we,D)=>{let Fe=we*2,ze=D*2;return C*(1-Fe)*(1-ze)+B*Fe*(1-ze)+N*(1-Fe)*ze+L*Fe*ze},X=(we,D)=>we===o?D===ni.rock?1:0:null,O=X(a,e.mat(t,i)),H=X(l,e.mat(t+r,i)),z=X(c,e.mat(t,i+s)),K=X(u,e.mat(t+r,i+s)),ie=O===1||H===1||z===1||K===1,xe=R(O,H,z,K),Ne=O??xe,j=O===null?xe:R(O,z),ve=O===null?xe:R(O,H),fe=(we,D)=>{let Fe=we*2,ze=D*2;return xe*(1-Fe)*(1-ze)+j*Fe*(1-ze)+ve*(1-Fe)*ze+Ne*Fe*ze};n.setColor(Na(o)).setPattern(Pe.grass).setInk(`ground${o}`);let Ue=eS(d,h,f,m)?e.straight(p,g,o):0,be=we=>{let D=we/Ar*(Math.PI/2),Fe=we/Ar;return[y-y*Math.sin(D)+(y*(1-Fe)-(y-y*Math.sin(D)))*Ue,y-y*Math.cos(D)+(y*Fe-(y-y*Math.cos(D)))*Ue]},Je=we=>{let D=we/Ar*(Math.PI/2),Fe=Math.sin(D)+(Math.SQRT1_2-Math.sin(D))*Ue,ze=Math.cos(D)+(Math.SQRT1_2-Math.cos(D))*Ue,mt=Math.hypot(Fe,ze)||1;return[Fe/mt,ze/mt]},at=[.5,.5],_e=[],wt=d&&!h&&!f;if(x){at=[0,0];for(let we=0;we<=Ar;we++)_e.push([...be(we),!0])}else if(wt){for(let we=0;we<=Ar;we++)_e.push([...be(we),!0]);y<.5&&_e.push([0,.5,!0]),_e.push([.5,.5,!1]),y<.5&&_e.push([.5,0,!0])}else{let we=!h&&f&&m,D=h&&!f&&m;_e.push([0,0,!(h&&f)&&!we&&!D]),D&&_e.push([y,0,!0]),_e.push([.5,0,!f]),_e.push([.5,.5,!1]),_e.push([0,.5,!h]),we&&_e.push([0,y,!0])}let ht=we=>{let[D,Fe]=b(we[0],we[1],we[2]);return[D,_,Fe]},ft=[p-r*at[0],_,g-s*at[1]],rn=U(at[0],at[1]),Ft=we=>we[0]===at[0]&&we[1]===at[1],ln=we=>{let D=we.length===3&&we[2],[Fe,ze]=b(we[0],we[1],D);return{p:[Fe,_,ze],e:U(we[0],we[1]),r:fe(we[0],we[1])}},kt={p:ft,e:rn,r:fe(at[0],at[1])};for(let we=0;we<_e.length;we++){let D=_e[we],Fe=_e[(we+1)%_e.length];Ft(D)||Ft(Fe)||x&&we===_e.length-1||(ie?Xa(n,e,o,kt,ln(D),ln(Fe),0):ko(n,ft,ht(D),ht(Fe),rn,U(D[0],D[1]),U(Fe[0],Fe[1])))}ie&&n.setColor(Na(o)).setPattern(Pe.grass).setInk(`ground${o}`);let hn=o===1?.4-jm:(o-1)*.8,pt=(we,D,Fe,ze,mt,ce=1/0)=>{let[Ot,qe]=b(we,D,!0),Ye=Math.min(ce,mt.run),I=Math.min(Math.max(0,ce-Ye),mt.shelf*Ct.ledge*e.shelf(Ot,qe,o));return{...mt,run:Ye,x:Ot,z:qe,nx:-r*Fe,nz:-s*ze,out:I}};if(x){let we=No(e,t+r,i,t,i,o),D=No(e,t,i+s,t,i,o),Fe=[];for(let ze=0;ze<=Ar;ze++){let[mt,ce]=be(ze),[Ot,qe]=Je(ze);Fe.push(pt(mt,ce,Ot,qe,fu(D,we,ze/Ar),y*.8))}mu(n,Fe,Ym(we,D),hn,_,o);return}let Yt=h?null:No(e,t,i,t+r,i,o),en=f?null:No(e,t,i,t,i+s,o);if(Yt&&en){let we=[];for(let D=0;D<=Ar;D++){let[Fe,ze]=be(D),[mt,ce]=Je(D);we.push(pt(Fe,ze,-mt,-ce,fu(en,Yt,D/Ar)))}mu(n,we,Ym(Yt,en),hn,_,o)}if(Yt){let we=f&&!m,D=we?0:y;if(D<.5){let Fe=we?fu(Yt,No(e,t,i+s,t+r,i+s,o),.5):Yt;mu(n,[pt(0,D,-1,0,Fe),pt(0,.5,-1,0,Yt)],Yt.shore,hn,_,o)}}if(en){let we=h&&!m,D=we?0:y;if(D<.5){let Fe=we?fu(en,No(e,t+r,i,t+r,i+s,o),.5):en;mu(n,[pt(D,0,0,-1,Fe),pt(.5,0,0,-1,en)],en.shore,hn,_,o)}}}function nS(n,e,t,i){let r=e.h(t,i);if(r<1||e.built(t,i,r,r+1))return;let s=[[1,0],[-1,0],[0,1],[0,-1]];for(let o=0;o<4;o++){let[a,l]=s[o],c=e.h(t+a,i+l);if(c-r<Ct.screeDrop||e.mat(t+a,i+l)!==ni.rock)continue;let u=1+Math.floor(Bt(e.seed,"scree",t,i,o)*Math.min(4,c-r));for(let d=0;d<u;d++){let h=.12+.76*Bt(e.seed,"screeA",t,i,o,d),f=.1+.32*Bt(e.seed,"screeO",t,i,o,d)**1.5,m=t+.5+a*(.5-f)+(l!==0?h-.5:0),x=i+.5+l*(.5-f)+(a!==0?h-.5:0),p=.05+.08*Bt(e.seed,"screeR",t,i,o,d)*(1.2-f),g=.9+.14*Bt(e.seed,"screeT",t,i,o,d),y=bn(re.rock);n.setColor([Math.round(y[0]*g),Math.round(y[1]*g),Math.round(y[2]*g)]).setPattern(Pe.rock).setEdge(Wn).setInk(`scree${t},${i},${o},${d}`),n.push(),n.translate(m,r*.8-.01,x),n.rotateY(Bt(e.seed,"screeY",t,i,o,d)*Math.PI*2),n.scale(1,1,.7+.5*Bt(e.seed,"screeS",t,i,o,d)),n.lathe([[p,0],[p*.85,p*.55],[p*.4,p*.95],[0,p*1.05]],{segments:5,smooth:!1}),n.pop()}}}function iS(n,e){let t=Ct.slabRadius,i=n<t?t:n>48-t?48-t:n,r=e<t?t:e>48-t?48-t:e,s=n-i,o=e-r,a=Math.hypot(s,o);return a<=t||a===0?[n,e]:[i+s/a*t,r+o/a*t]}function Qm(n,e,t){let i=Math.floor(e),r=Math.floor(t),s=Jm,o=(.8-.4)/(.8-.4+jm);for(let a=r-2;a<=r+2;a++)for(let l=i-2;l<=i+2;l++){if(n.h(l,a)<1)continue;let c=e-(l+.5),u=t-(a+.5),d=c>=0?1:-1,h=u>=0?1:-1,f=l+(d>0?1:0),m=a+(h>0?1:0),x=n.h(l+d,a)<1&&n.h(l,a+h)<1,p=x?Math.min(.5,n.radius(f,m,1)):0,g=Math.abs(c)-.5+p,y=Math.abs(u)-.5+p,_=Math.hypot(Math.max(g,0),Math.max(y,0))+Math.min(Math.max(g,y),0)-p,b=x?n.straight(f,m,1):0;if(b>0){let v=Math.abs(c)-.5,M=Math.abs(u)-.5,P=Math.hypot(Math.max(v,0),Math.max(M,0))+Math.min(Math.max(v,M),0);_+=(Math.max(P,(v+M+p)/Math.SQRT2)-_)*b}let w=n.h(l,a)===1,S=(w&&n.mat(l,a)===ni.sand?Ct.beachRun:w&&n.mat(l,a)===ni.grass?Ct.bankRun:Ct.shoreRun)*o;_-S<s&&(s=_-S)}for(let a=r-1;a<=r+1;a++)for(let l=i-1;l<=i+1;l++)if(!(n.h(l,a)!==0||n.mat(l,a)!==kf))for(let[c,u]of[[1,1],[1,-1],[-1,1],[-1,-1]]){if(n.h(l+c,a)<1||n.h(l,a+u)<1||n.h(l+c,a+u)<1)continue;let d=l+(c>0?1:0),h=a+(u>0?1:0),f=Math.min(.5,n.radius(d,h,1)),m=n.straight(d,h,1),x=(d-e)*c,p=(h-t)*u;if(x<-.05||p<-.05||x>1.5||p>1.5)continue;let g=x<f&&p<f?f-Math.hypot(x-f,p-f):Math.min(Math.hypot(x-f,p),Math.hypot(x,p-f)),y=(x+p-f)/Math.SQRT2,_=g+(y-g)*m-Ct.bankRun*o*.8;_<s&&(s=_)}return Math.max(0,s)}var rS=40,gu=new WeakMap;function eg(n){if(gu.has(n))return gu.get(n);let e=2304,t=p=>n.material[p]===kf,i=!1;for(let p=0;p<e&&!i;p++)i=t(p);if(!i)return gu.set(n,null),null;let r=p=>n.height[p]===0,s=(p,g)=>{let y=new Int32Array(e).fill(-1),_=[];for(let b=0;b<e;b++)p(b)&&(y[b]=0,_.push(b));for(let b=0;b<_.length;b++){let w=_[b],S=w%48,v=w/48|0;for(let[M,P]of[[1,0],[-1,0],[0,1],[0,-1]]){let R=S+M,C=v+P;if(!An(R,C))continue;let L=tn(R,C);y[L]===-1&&g(L)&&(y[L]=y[w]+1,_.push(L))}}return y},o=s(p=>r(p)&&!t(p),t),a=s(t,p=>r(p)&&!t(p)),l=new Float32Array(e),c=new Float32Array(e);for(let p=0;p<e;p++)r(p)&&(t(p)?(l[p]=-Math.max(1,o[p]<0?1:o[p]),c[p]=1):(l[p]=a[p]<0?99:a[p],c[p]=a[p]<0?0:Math.max(0,1-a[p]/4)));let u=new Float32Array(e),d=new Float32Array(e);for(let p=0;p<e;p++){if(!r(p)||c[p]===0)continue;let g=p%48,y=p/48|0,_=0,b=0;for(let[w,S]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!An(g+w,y+S))continue;let v=tn(g+w,y+S);if(!r(v))continue;let M=Math.min(3,l[v]-l[p]);_+=w*M,b+=S*M}u[p]=_,d[p]=b}for(let p=0;p<3;p++){let g=u.slice(),y=d.slice();for(let _=0;_<e;_++){if(!r(_)||c[_]===0)continue;let b=_%48,w=_/48|0;for(let[S,v]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!An(b+S,w+v))continue;let M=tn(b+S,w+v);!r(M)||c[M]===0||(g[_]+=u[M]*.5,y[_]+=d[M]*.5)}}u=g,d=y}for(let p=0;p<e;p++){let g=Math.hypot(u[p],d[p]);g>1e-6&&(u[p]=u[p]/g,d[p]=d[p]/g)}let h=c.slice(),f=u.slice(),m=d.slice();for(let p=0;p<e;p++){if(r(p))continue;let g=p%48,y=p/48|0,_=0,b=0,w=0,S=0;for(let[v,M]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!An(g+v,y+M))continue;let P=tn(g+v,y+M);r(P)&&(_+=c[P],b+=u[P],w+=d[P],S++)}S&&(h[p]=_/S,f[p]=b/S,m[p]=w/S)}let x={riv:h,fx:f,fz:m};return gu.set(n,x),x}function Nf(n,e,t){let i=e-.5,r=t-.5,s=Math.floor(i),o=Math.floor(r),a=i-s,l=r-o,c=(u,d)=>n[tn(Math.min(47,Math.max(0,u)),Math.min(47,Math.max(0,d)))];return(c(s,o)*(1-a)+c(s+1,o)*a)*(1-l)+(c(s,o+1)*(1-a)+c(s+1,o+1)*a)*l}function sS(n,e,t,i,r=null){let s=!1,o=!1;for(let f=-2;f<=2;f++)for(let m=-2;m<=2;m++)e.h(t+m,i+f)>0?o=!0:Math.abs(m)<=1&&Math.abs(f)<=1&&(s=!0);if(!s)return;let a=.4,l=(f,m)=>{let[x,p]=iS(f,m);return{p:[x,a,p],e:o?Qm(e,x,p):Jm}},c=!1;if(r)for(let f=-1;f<=1&&!c;f++)for(let m=-1;m<=1;m++)An(t+m,i+f)&&r.riv[tn(t+m,i+f)]>0&&(c=!0);if(r&&c){n.setPattern(rS);let f=If,m=[];for(let x=0;x<=f;x++)for(let p=0;p<=f;p++){let g=l(t+p/f,i+x/f),y=t+p/f,_=i+x/f,b=Math.min(1,Math.max(0,Nf(r.riv,y,_))),w=Nf(r.fx,y,_),S=Nf(r.fz,y,_),v=Math.hypot(w,S)||1;w/=v,S/=v,m.push({...g,c:[Math.round(b*255),Math.round(127.5+127*w),Math.round(127.5+127*S)]})}for(let x=0;x<f;x++)for(let p=0;p<f;p++){let g=m[x*(f+1)+p],y=m[x*(f+1)+p+1],_=m[(x+1)*(f+1)+p+1],b=m[(x+1)*(f+1)+p];n.tri(g.p,_.p,y.p,{edge:[g.e,_.e,y.e],colors:[g.c,_.c,y.c]}),n.tri(g.p,b.p,_.p,{edge:[g.e,b.e,_.e],colors:[g.c,b.c,_.c]})}n.setPattern(Pe.water);return}if(o){let f=If,m=[];for(let x=0;x<=f;x++)for(let p=0;p<=f;p++)m.push(l(t+p/f,i+x/f));for(let x=0;x<f;x++)for(let p=0;p<f;p++){let g=m[x*(f+1)+p],y=m[x*(f+1)+p+1],_=m[(x+1)*(f+1)+p+1],b=m[(x+1)*(f+1)+p];ko(n,g.p,y.p,_.p,g.e,y.e,_.e),ko(n,g.p,_.p,b.p,g.e,_.e,b.e)}return}let u=If,d=l(t+.5,i+.5),h=[];for(let f=0;f<u;f++)h.push(l(t+f/u,i));for(let f=0;f<u;f++)h.push(l(t+1,i+f/u));for(let f=0;f<u;f++)h.push(l(t+1-f/u,i+1));for(let f=0;f<u;f++)h.push(l(t,i+1-f/u));for(let f=0;f<h.length;f++){let m=h[f],x=h[(f+1)%h.length];ko(n,d.p,m.p,x.p,d.e,m.e,x.e)}}function oS(){let n=Ct.slabRadius,e=[],t=(r,s,o,a,l,c)=>{let u=Math.round(Math.hypot(o-r,a-s));for(let d=0;d<u;d++)e.push({x:r+(o-r)*d/u,z:s+(a-s)*d/u,nx:l,nz:c})},i=(r,s,o)=>{for(let l=0;l<10;l++){let c=o+l/10*(Math.PI/2);e.push({x:r+Math.cos(c)*n,z:s+Math.sin(c)*n,nx:Math.cos(c),nz:Math.sin(c)})}};return t(n,0,48-n,0,0,-1),i(48-n,n,-Math.PI/2),t(48,n,48,48-n,1,0),i(48-n,48-n,0),t(48-n,48,n,48,0,1),i(n,48-n,Math.PI/2),t(0,48-n,0,n,-1,0),i(n,n,Math.PI),e}function aS(n,e){let t=oS(),i=.4,r=.4-Ct.seaDepth,s=r-Ct.earthDepth*.72,o=r-Ct.earthDepth,a=[[r,i,re.seaSide,Pe.none,"seaside"],[s,r,re.dirt,Pe.earth,"slab"],[o,s,re.dirtDark,Pe.earth,"slabfoot"]];for(let l=0;l<t.length;l++){let c=t[l],u=t[(l+1)%t.length],d=Math.min(47,Math.max(0,Math.floor((c.x+u.x)/2))),h=Math.min(47,Math.max(0,Math.floor((c.z+u.z)/2)));if(d<e.x0||d>e.x1||h<e.z0||h>e.z1)continue;let f=[c.nx,0,c.nz],m=[u.nx,0,u.nz];for(let[x,p,g,y,_]of a)n.setColor(g).setPattern(y).setInk(_),Ff(n,[c.x,x,c.z],[u.x,x,u.z],[u.x,p,u.z],[c.x,p,c.z],f,m,m,f)}}function tg(n,e,t,i){let r=0;for(let s=-1;s<=1;s++)for(let o=-1;o<=1;o++)r=Math.max(r,e.h(t+o,i+s));for(let s=1;s<=Math.min(r,Of);s++)ns(n,e,t,i,-1,-1,s),ns(n,e,t,i,1,-1,s),ns(n,e,t,i,-1,1,s),ns(n,e,t,i,1,1,s);nS(n,e,t,i)}function ng(n,e,t,i,r){let s=new an({ink:"terrain"}),o=xu(n);for(let a=t;a<r;a++)for(let l=e;l<i;l++)tg(s,o,l,a);return s.build()}function ig(n){let e=xu(n);return(t,i)=>Qm(e,t,i)}function lS(n,e,t,i,r){tg(n,e,t,i),n.setColor(re.sea).setPattern(Pe.water).setInk("sea"),sS(n,e,t,i,r)}var Km=new Map,cS=new Int32Array(0),uS=(n,e,t)=>({position:n.position.subarray(e*3,t*3),normal:n.normal.subarray(e*3,t*3),color:n.color.subarray(e*3,t*3),pattern:n.pattern.subarray(e,t),inkId:n.inkId.subarray(e,t),edge:n.edge.subarray(e,t),sway:n.sway.subarray(e,t)});function hS(n,e){let t=`${n.cx}:${n.cz}`,i=Tr(),r=Km.get(t),s=r&&r.terrain===e.terrain&&r.style===i?r:null,o={list:null},a=xu(e,o),l=eg(e.terrain),c=new an({ink:"terrain"}),u=(n.x1-n.x0+1)*(n.z1-n.z0+1),d=new Uint32Array(u+2),h=[],f=[],m=0,x=(y,_,b)=>{m+=b-_;let w=f[f.length-1];w&&w.copy===y&&w.to===_?w.to=b:b>_&&f.push({copy:y,from:_,to:b})};for(let y=0,_=n.z0;_<=n.z1;_++)for(let b=n.x0;b<=n.x1;b++,y++){if(d[y]=m,s&&s.asked[y].every(a.holds)){x(!0,s.starts[y],s.starts[y+1]),h.push(s.asked[y]);continue}let w=c.vertexCount,S=o.list=new Set;lS(c,a,b,_,l),o.list=null,x(!1,w,c.vertexCount),h.push(S.size>0?Int32Array.from(S):cS)}if(d[u]=m,s)x(!0,s.starts[u],s.starts[u+1]);else{let y=c.vertexCount;aS(c,n),x(!1,y,c.vertexCount)}d[u+1]=m;let p=c.build(),g=s?k0(f.map(y=>uS(y.copy?s.mesh:p,y.from,y.to))):p;return Km.set(t,{terrain:e.terrain,style:i,mesh:g,starts:d,asked:h}),g}function Uf(n,e,t="terrain"){let i=xu(e),r=new an({ink:t});for(let s of n){let o=s%48,a=s/48|0,l=Math.min(i.h(o,a),Of);for(let c=1;c<=l;c++)ns(r,i,o,a,-1,-1,c),ns(r,i,o,a,1,-1,c),ns(r,i,o,a,-1,1,c),ns(r,i,o,a,1,1,c)}return r}var $m=new Map;function fS(n,e){let t=`${n.cx}:${n.cz}`,i=$m.get(t);if(i?.terrain===e)return i;let r=Pa(e.seed,n.cx,n.cz);for(let c=n.z0-3;c<=n.z1+3;c++)for(let u=n.x0-3;u<=n.x1+3;u++){if(!An(u,c))continue;let d=tn(u,c);r=Pa(r,e.height[d],e.material[d])}let s=eg(e);if(s)for(let c=n.z0-1;c<=n.z1+1;c++)for(let u=n.x0-1;u<=n.x1+1;u++){if(!An(u,c))continue;let d=tn(u,c);s.riv[d]!==0&&(r=Pa(r,d,Math.round(s.riv[d]*64),Math.round(s.fx[d]*64),Math.round(s.fz[d]*64)))}let o=[],a=(c,u)=>An(c,u)?e.height[tn(c,u)]:0;for(let c=n.z0-2;c<=n.z1+2;c++)for(let u=n.x0-2;u<=n.x1+2;u++){if(!An(u,c))continue;let d=a(u,c),h=0;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++)h=Math.max(h,Math.abs(a(u+x,c+m)-d),a(u+x,c+m)-d);if(h===0)continue;let f=d;for(let m=-1;m<=1;m++)for(let x=-1;x<=1;x++)f=Math.max(f,a(u+x,c+m));o.push(u,c,d,f)}let l={terrain:e,land:r,steps:Int16Array.from(o)};return $m.set(t,l),l}var JR=_m({layer:"terrain",build(n,e){return{mesh:hS(n,e),anchors:{}}},hash(n,e){let t=e.world,{land:i,steps:r}=fS(n,e.terrain),s=i;for(let o=0;o<r.length;o+=4){let a=r[o],l=r[o+1],c=r[o+2],u=r[o+3],d=t.floors.has(jr(a,c,l))?1:0;for(let h=c;h<=u;h++)t.blocks.has(jr(a,h,l))&&(d|=2<<h-c);d&&(s=Pa(s,a,l,d))}return s}});var dS=.34,pS=.42,mS=.045,gS=160;function xS(n){if(n>=1)return 0;if(n<.35){let t=n/.35;return-.5+.72*(1-(1-t)*(1-t))}let e=(n-.35)/.65;return .22*Math.cos(e*Math.PI*1.5)*(1-e)}function vS(n){return n<=0?0:n>=1?-1:-(n*n*(3-2*n))}function rg(n,e,t){let i=[],r=0,s=-1/0,o=[],a=new Float32Array(16),l=h=>{n.remove(h.key),e.release(h.slot)},c=()=>{for(let h of i)l(h);i=[]},u=(h,f)=>{let m=Math.max(0,(f-h.start)/h.time),x=h.dy>0?xS(Math.min(1,m)):vS(Math.min(1,m));return a.fill(0),a[0]=a[5]=a[10]=a[15]=1,a[13]=x*.8,e.setMatrix(h.slot,a),m<1},d=(h,f,m,x)=>{let p=t(h,f);if(p.position.length===0)return;let g=e.alloc(!0),y={key:`ground:${r++}`,slot:g,dy:m,start:x,time:m>0?dS:pS};u(y,x),n.put(y.key,0,p,g),i.push(y)};return{changed(h,f,m){if(o=[],!h||h.terrain===f.terrain||m<s)return;let x=h.terrain.height,p=f.terrain.height,g=[],y=[];for(let v=0;v<x.length;v++)if(x[v]!==p[v]&&((p[v]>x[v]?g:y).push(v),g.length+y.length>gS)){o=[],c();return}if(o=[...g,...y],g.length&&d(g,f,1,m),!y.length)return;let _=new Map,b=[],w=new Set(y);for(let v of y){let M=v%48,P=v/48|0;for(let[R,C]of[[1,0],[-1,0],[0,1],[0,-1]]){if(!An(M+R,P+C))continue;let L=tn(M+R,P+C);if(!w.has(L)&&x[L]===0&&p[v]===0){_.set(v,0),b.push(v);break}}}for(let v=0;v<b.length;v++){let M=b[v],P=M%48,R=M/48|0;for(let[C,L]of[[1,0],[-1,0],[0,1],[0,-1]]){if(P+C<0||R+L<0||P+C>=48||R+L>=48)continue;let B=tn(P+C,R+L);w.has(B)&&!_.has(B)&&(_.set(B,_.get(M)+1),b.push(B))}}let S=new Map;for(let v of y){let M=_.get(v)??0,P=S.get(M);P?P.push(v):S.set(M,[v])}for(let[v,M]of S)d(M,h,-1,m+v*mS)},tick(h){let f=h<s;if(s=h,f&&c(),i.length===0)return;let m=[];for(let x of i)u(x,h)?m.push(x):l(x);i=m},get last(){return o},clear:c}}var bS=new Set(["hanging-sign"]),sg=new WeakMap;function vu(n){let e=sg.get(n);return e===void 0&&sg.set(n,e=hm(n)),e}function og(n,e){return bS.has(n)||vu(e)?1:0}var _S=.012,ag=150,MS=.5,SS=120,lg=12,zf=Math.PI/180;function cg(n,e,t){let i=n.yaw*zf,r=Math.max(-89,Math.min(89,n.pitch))*zf,s=Math.cos(i),o=Math.sin(i),a=Math.cos(r),l=Math.sin(r),c=[-o*a,l,-s*a],u=[s,0,-o],d=[u[1]*c[2]-u[2]*c[1],u[2]*c[0]-u[0]*c[2],u[0]*c[1]-u[1]*c[0]],h=Math.max(MS,Math.min(SS,n.fov)),f=Math.tan(h*zf/2),m=e/Math.max(1,t),x=[n.eye[0],n.eye[1],n.eye[2]],p=Math.hypot(x[0]-48/2,x[1],x[2]-48/2),g=Math.min(1,Math.max(0,(lg-h)/(lg*.75))),y=f*m,_=Math.sqrt(1+y*y+f*f);return{eye:x,right:u,up:d,forward:c,tanX:y,tanY:f,near:Math.max(_S,(p-ag)/_),far:p+ag,focal:t/2/f,flat:g*g*(3-2*g)}}var ES=4,is=(()=>{let n=[.35,1,.6],e=Math.hypot(...n);return[n[0]/e,n[1]/e,n[2]/e]})(),TS=new Set(["look","grade","wind","time","season","weather","season-look"]);function dg(){return JSON.stringify(E0().filter(n=>!TS.has(n.name)).map(n=>[n.name,n.values]))}var Vf=1.5*(2/2**24),Hf=8,Rr=32,AS=-3.2,Gf=n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4;function rs(n,e){let[t,i,r]=bn(e);n.set(t/255,i/255,r/255)}function Ht(n,e){let[t,i,r]=bn(e);n.set(Gf(t/255),Gf(i/255),Gf(r/255))}function RS(){let n=globalThis,e=n.matchMedia?.("(pointer: coarse)").matches??!1,t=Math.min(n.screen?.width??4e3,n.screen?.height??4e3)<700;return e&&t}function pg(n,e={}){let t=new Uc({canvas:n,antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:e.preserveDrawingBuffer??!1});e.displayAtlas&&(e.displayAtlas.anisotropy=Math.min(t.capabilities.getMaxAnisotropy(),8));let i=RS(),s=e.pixelRatio!==void 0||e.ink==="full"||e.ink==="half"?(()=>{let A=e.pixelRatio??Math.min(globalThis.devicePixelRatio??1,2),G=e.ink==="half";return[{pixelRatio:A,superSample:G||A>=1.5?1:2,halfInk:G}]})():om(globalThis.devicePixelRatio??1),o=0,a=s[0].pixelRatio,l=s[0].superSample,c=s[0].halfInk;t.setPixelRatio(a),t.autoClear=!1,t.setClearColor(0,0),t.info.autoReset=!1;let u=Math.max(1,n.clientWidth||n.width||1),d=Math.max(1,n.clientHeight||n.height||1),h=e.packed??zm(t.getContext()),f=(()=>{let A=t.getContext(),G=A.getExtension("WEBGL_debug_renderer_info");return String((G&&A.getParameter(G.UNMASKED_RENDERER_WEBGL))??"")})(),m=(A,G,Me)=>{let ae=new cn(A,G,{count:2,type:wn,format:yn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1,depthBuffer:!h,stencilBuffer:!1,colorSpace:jn}),ee=new yi(A,G,Me);if(ae.textures[0].minFilter=ae.textures[0].magFilter=Zt,!h)return ae.depthTexture=ee,{out:ae,draw:ae,depth:ee};let Ve=new cn(A,G,{type:$r,format:bo,internalFormat:"RGBA16UI",minFilter:Ut,magFilter:Ut,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,colorSpace:jn});return Ve.depthTexture=ee,{out:ae,draw:Ve,depth:ee}},x=A=>{A.depth.dispose(),A.out.dispose(),A.draw!==A.out&&A.draw.dispose()},p=m(4,4,Hn),g=p.out,y=g.textures[0],_=g.textures[1],b=A=>h?Vm(A):A,w=b(Wc),S=null,v=()=>S||(S=new cn(4,4,{type:wn,format:yn,minFilter:Zt,magFilter:Zt,depthBuffer:!1,generateMipmaps:!1,colorSpace:jn}),ht.tInk.value=S.texture,S),M=i||c?512:1024,P=new cn(M,M,{minFilter:Ut,magFilter:Ut,depthBuffer:!0,stencilBuffer:!1,generateMipmaps:!1});P.depthTexture=new yi(M,M,Hn);let R=new cn(M/2,M/2,{type:wn,format:yn,minFilter:Zt,magFilter:Zt,depthBuffer:!1,generateMipmaps:!1,colorSpace:jn}),C=new hu,L=-1,B=new Gr(C.data,256,C.rows,yn,Jn),N=new Uint8Array(Rr*Rr*4),U=new Gr(N,Rr,Rr,yn,wn);U.minFilter=U.magFilter=Zt,U.wrapS=U.wrapT=Ri;let X=new Uint8Array(1024*32*4);for(let A=0,G=625341585;A<X.length;A++)G=Math.imul(G^G>>>15,739982445),G=Math.imul(G^G>>>12,695872825),X[A]=(G^G>>>15)&255;let O=new zr(X,32,32,32);O.format=yn,O.minFilter=O.magFilter=Zt,O.wrapS=O.wrapT=O.wrapR=ao,O.unpackAlignment=1,O.needsUpdate=!0;let H=()=>({value:new V}),z={uIsletWave:e.isletWave??{value:12},uDisplays:{value:e.displayAtlas??null},uSlots:{value:B},uWind:{value:U},uTime:{value:0},uSway:{value:0},uZStep:{value:Vf},uZOrigin:H(),uZAxis:H(),uLight:{value:new V(...is)},uPx:{value:1},uCss:{value:1},uCamRight:H(),uCamUp:H(),uPencil:{value:1},uHatch:{value:0},uHatchSpacing:{value:5},uGlow:{value:0},uInk:H(),uSand:H(),uDirt:H(),uSea:H(),uSeaDeep:H(),uShallow:H(),uFoam:H(),uShores:{value:new Dt(1,1,1,1)},uSeaKeep:{value:new V(1,1,1)},uSeaY:{value:.4},uSlab:{value:Ct.slabRadius},uWhite:H(),uTimber:H(),uLamp:H(),uFlowerA:H(),uFlowerB:H(),uFlowerC:H(),tHeight:{value:P.depthTexture},tShade:{value:R.texture},uMap:{value:new Dt(Do.x0,Do.z0,1/Do.size,Do.top)},uMapRange:{value:Do.range},uGround:{value:0},uSlope:{value:1.25},uCast:{value:.5},uSeasonOn:{value:0},uBulbCss:{value:1},uSeason:{value:new Dt(0,1,0,0)},uTrees:{value:new Dt},uSnow:{value:new Dt},uWet:{value:new Dt},uLeafRef:H(),uGrassRef:H(),uSpringGreen:H(),uSpringMix:{value:0},uAutumnGrass:H(),uAutumnGrassMix:{value:0},uLeafA:H(),uLeafB:H(),uLeafC:H(),uLeafD:H(),uFrost:H(),uSnowCol:H(),uSnowShade:H(),uSnowEdge:{value:0},uWetTint:H(),uIce:H(),uTwig:H(),uBlossomA:H(),uBlossomB:H(),uFocal:{value:1},uClip:{value:new Ze(.01,100)},tDepth:{value:p.depth},uCanvas:{value:new Ze(1,1)},uTint:H(),uLift:H(),uStar:H(),uMagic:H(),uRed:H()},K=new on({glslVersion:un,vertexShader:Ss,fragmentShader:w,uniforms:z}),ie=new on({glslVersion:un,defines:{BARE:1},vertexShader:Ss,fragmentShader:w,uniforms:z}),xe=new on({glslVersion:un,defines:{EDGECUT:1},vertexShader:Ss,fragmentShader:w,uniforms:z}),Ne=new on({glslVersion:un,defines:{EDGECUT:1,CAP:1},vertexShader:Ss,fragmentShader:w,uniforms:z,side:Fn}),j=!1,ve=0,fe=new on({glslVersion:un,defines:{OVERLAY:1},vertexShader:Ss,fragmentShader:Wc,uniforms:z,transparent:!0,blending:ys,blendEquation:Li,blendSrc:nr,blendDst:Xi,blendSrcAlpha:nr,blendDstAlpha:Xi,depthTest:!0,depthWrite:!0}),Ue=new on({glslVersion:un,vertexShader:Gm,fragmentShader:Wm,uniforms:{uSlots:z.uSlots,uMap:z.uMap,uMapRange:z.uMapRange,uBare:{value:0}},side:si,colorWrite:!1}),be=Math.hypot(is[0],is[2]),Je=new on({glslVersion:un,vertexShader:or,fragmentShader:Xm,uniforms:{tHeight:z.tHeight,uMap:z.uMap,uMapRange:z.uMapRange,uToLight:{value:new Ze(is[0]/be,is[2]/be)}},depthTest:!1,depthWrite:!1}),at=new on({glslVersion:un,defines:{GHOST:1},vertexShader:Ss,fragmentShader:Wc,uniforms:z,blending:wr}),_e={uPaper:H(),uInk:H(),uEye:H(),uRight:H(),uUp:H(),uForward:H(),uSlab:{value:new Dt(48/2,48/2,48/2,48/2)},uShadowY:{value:AS},uShadow:{value:0}},wt=new on({glslVersion:un,vertexShader:or,fragmentShader:b(_0),uniforms:_e,depthTest:!1,depthWrite:!1}),ht={tColor:{value:y},tId:{value:_},tDepth:{value:p.depth},tNoise:{value:O},tInk:{value:null},uOut:{value:new Ze(1,1)},uPR:{value:1},uOrigin:{value:new Ze},uTime:{value:0},uEye:H(),uRight:H(),uUp:H(),uForward:H(),uNear:{value:Ts},uCss:{value:1},uThick:{value:1.5},uInner:{value:1},uDepthRange:{value:ka-Ts},uDepthT:{value:.07},uWeights:H(),uWobble:{value:1},uBoil:{value:0},uPaperAmt:{value:1},uInk:H(),uTint:H(),uLift:H(),uSat:{value:1},uShadeTint:H(),uLightView:H(),uChroma:{value:1},uContrast:{value:1},uLampWarm:H(),uStar:H(),uGlow:{value:0},uStars:{value:0},uHalo:{value:0},uFestive:{value:0},uFog:{value:0},uFogCol:H(),uFogY:{value:.4},uFocal:{value:1},uInkW:{value:new Dt},uInkPx:{value:new Ze},uMoon:{value:new V(.45,.42,-.79).normalize()},uFlat:{value:0}},ft=A=>new on({glslVersion:un,defines:A,vertexShader:or,fragmentShader:Xc,uniforms:ht,depthTest:!1,depthWrite:!1}),rn=()=>({...c?{INK_TEX:1}:l>1?{FINE_DEPTH:1}:{},...e.diorama?{DIORAMA:1}:{},...e.diorama&&uf?{PIXEL_ART:1}:{}}),Ft=ft(rn()),ln={...ht,uOut:{value:new Ze(1,1)},uPR:{value:1}},kt=new on({glslVersion:un,defines:{INK_ONLY:1},vertexShader:or,fragmentShader:Xc,uniforms:ln,depthTest:!1,depthWrite:!1}),hn=ym({tHeight:z.tHeight,tDepth:z.tDepth,uMap:z.uMap,uMapRange:z.uMapRange,uZOrigin:z.uZOrigin,uZAxis:z.uZAxis,uCanvas:z.uCanvas,uFocal:z.uFocal,uClip:z.uClip},i,a),pt=null,Yt={...ht,tColor:{value:null},tId:{value:null},tDepth:{value:null}},en=new on({glslVersion:un,defines:{GHOST:1},vertexShader:or,fragmentShader:Xc,uniforms:Yt,depthTest:!1,depthWrite:!1,transparent:!0,blending:ys,blendEquation:Li,blendSrc:nr,blendDst:Xi,blendSrcAlpha:nr,blendDstAlpha:Xi}),we=()=>{let A=Math.max(1,n.width),G=Math.max(1,n.height);return pt?(pt.width!==A||pt.height!==G)&&pt.setSize(A,G):(pt=new cn(A,G,{count:2,type:wn,format:yn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,colorSpace:jn}),pt.depthTexture=new yi(A,G,Hn),pt.textures[0].minFilter=pt.textures[0].magFilter=Zt,Yt.tColor.value=pt.textures[0],Yt.tId.value=pt.textures[1],Yt.tDepth.value=pt.depthTexture),pt},D={uPaper:_e.uPaper,uInk:_e.uInk,uSeaWash:H(),uEye:H(),uRight:H(),uUp:H(),uForward:H(),uSlab:_e.uSlab,uSeaY:{value:.4},uPxAngle:{value:.001},uFlat:{value:0},uShadowY:_e.uShadowY,uShadow:_e.uShadow},Fe=null,ze=t.extensions.has("EXT_clip_control"),mt=ze?3*2**-23:Vf,ce=null,Ot=()=>ce??=m(g.width,g.height,ze?Jn:Hn),qe=()=>{if(Fe)return Fe;let A=(G,Me,ae={})=>{let ee=G.clone();return ee.uniforms=Me??G.uniforms,ee.defines={...G.defines,PERSP:1,...ze?{REVZ:1}:{},...ae},ee};return Fe={surface:A(K),bare:A(ie),movers:A(xe,void 0,{NEAR_FADE:1}),cap:A(Ne,void 0,{NEAR_FADE:1}),overlay:A(fe),sky:new on({glslVersion:un,vertexShader:or,fragmentShader:b(M0),uniforms:D,depthTest:!1,depthWrite:!1}),composite:A(Ft),ink:A(kt,ln)},Fe},Ye=null,I=null,E=!1,W=null,se="orbit",te=new Kn(60,1,.01,100);te.matrixAutoUpdate=!1;let de=new Vn;de.setAttribute("position",new zn(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));let ue=A=>{let G=new pn(de,A);return G.frustumCulled=!1,G},$=e.diorama&&uf?w0(de):null,Q=new Sn,pe=new Sn,F=ue(wt);F.renderOrder=-1,Q.add(F);let ne=new Sn,J=ue(Ft);ne.add(J);let me=ue(kt),he=new Sn().add(me),ge=new Sn().add(ue(Je)),He={tPacked:{value:p.draw.texture}},it=h?new on({glslVersion:un,vertexShader:or,fragmentShader:Hm,uniforms:He,depthTest:!1,depthWrite:!1}):null,le=it?new Sn().add(ue(it)):null,Ge=new tr(-40,40,40,-40,1,120);Ge.position.set(48/2,80,48/2),Ge.up.set(0,0,-1),Ge.lookAt(48/2,0,48/2),Ge.updateMatrixWorld(!0);let Qe=!0,Se=0,bt=new tr(-1,1,1,-1,0,1),Rt=new tr(-1,1,1,-1,Ts,ka);Rt.matrixAutoUpdate=!1;let _n=new Map,as=(A,G=K)=>{let Me=new iu(G,fe,A);return Q.add(Me.mesh),pe.add(Me.overlay),Me};for(let A of ff())_n.set(`${A.cx}:${A.cz}`,as(!0));let fi=as(!1),Cr=as(!1,xe),Pr=as(!1,xe),ji=[Cr,Pr],Oi=ji.map(A=>{let G=A.addView(Ne);return G.renderOrder=1,Q.add(G),G}),Os=(A,G,Me,ae)=>{let[ee,Ve]=Sf(Me)?[Pr,Cr]:[Cr,Pr];Ve.pool.remove(A),ee.pool.put(A,G,Me,ae)},Vo=A=>{for(let G of ji)G.pool.remove(A)},Ho=(A,G)=>{G.mover?Vo(`i:${A}`):fi.pool.remove(`i:${A}`)},Us=new Sn().add(fi.addView(at)),Go=new Sn().add(ue(en)),Bs=[..._n.values(),fi,...ji];globalThis.__lcMovers=Cr.pool;let ls=(A,G)=>`${Math.floor(A/16)}:${Math.floor(G/16)}`,Wo=rg(fi.pool,C,(A,G)=>Uf(A,G).build()),qn=new Map,Ir=new Map,di=new Map,Lr=new Map,zs=new Map,Mn=null,T=null,k=null,Z=new Map,q=null,Y=Tr(),ye=dg(),Le=0,oe={generators:0,layers:0,parts:0,view:0,structures:0,vertices:0},Ee={...oe},Oe=()=>(oe.generators=oe.layers=oe.parts=oe.structures=oe.vertices=0,performance.now()),et=A=>{Le=performance.now()-A,oe.view=Math.max(0,Le-oe.generators-oe.layers-oe.parts),Ee={...oe}},ot=new Set,De=0,lt=!1,qt=new Map,Gt=0,Lt=[],gn=[],Ie=()=>u/d,gt=cr({yaw:45,pitch:35,zoom:1.6,target:[48/2,1,48/2]},Ie()),ct=gt,xt=Eo(ct,u,d),fn=null,gr=()=>{xt=Eo(ct,u,d),Rt.left=-xt.halfW,Rt.right=xt.halfW,Rt.top=xt.halfH,Rt.bottom=-xt.halfH,Rt.updateProjectionMatrix();let{right:A,up:G,forward:Me,eye:ae}=xt;Rt.matrix.set(A[0],G[0],-Me[0],ae[0],A[1],G[1],-Me[1],ae[1],A[2],G[2],-Me[2],ae[2],0,0,0,1),Rt.matrixWorldNeedsUpdate=!0,Rt.updateMatrixWorld(!0)},Ui=()=>{if(!Ye){W=null;return}let A=W=cg(Ye,u,d);te.fov=Math.atan(A.tanY)*2*180/Math.PI,te.aspect=u/d,te.near=A.near,te.far=A.far,te.updateProjectionMatrix();let{right:G,up:Me,forward:ae,eye:ee}=A;te.matrix.set(G[0],Me[0],-ae[0],ee[0],G[1],Me[1],-ae[1],ee[1],G[2],Me[2],-ae[2],ee[2],0,0,0,1),te.matrixWorldNeedsUpdate=!0,te.updateMatrixWorld(!0)},Ei=()=>{let A=se==="fly"?qe():null;for(let G of Bs)G.mesh.material=G===Cr||G===Pr?A?.movers??xe:j?A?.bare??ie:A?.surface??K,G.overlay.material=A?.overlay??fe;for(let G of Oi)G.material=A?.cap??Ne;F.material=A?.sky??wt,J.material=A?.composite??Ft,me.material=A?.ink??kt,hn.perspective(A?{PERSP:1,...ze?{REVZ:1}:{}}:null)},At=A=>{if(se===A)return;se=A,Ei();let G=A==="fly"?Ot():p;ht.tColor.value=G.out.textures[0],ht.tId.value=G.out.textures[1],ht.tDepth.value=G.depth,z.tDepth.value=G.depth},dn=()=>{let A=Math.max(1,n.width),G=Math.max(1,n.height);$?.target.setSize(A,G);let Me=Math.max(1,Math.round(A*l)),ae=Math.max(1,Math.round(G*l));for(let ee of ce?[p,ce]:[p])ee.out.setSize(Me,ae),ee.draw!==ee.out&&ee.draw.setSize(Me,ae);c&&v().setSize(Math.max(1,A>>1),Math.max(1,G>>1))},ii=A=>{let G=A.halfInk!==c||A.superSample>1!=l>1;a=A.pixelRatio,l=A.superSample,c=A.halfInk,t.setPixelRatio(a),t.setSize(u,d,!1),dn(),G&&(Ft.defines=rn(),Ft.needsUpdate=!0,Fe&&(Fe.composite.defines={...Ft.defines,PERSP:1,...ze?{REVZ:1}:{}},Fe.composite.needsUpdate=!0))},Jt=()=>{Wo.clear();for(let A of _n.values())A.pool.clear();for(let A of qn.values())A.alive=!1,C.release(A.slot);qn.clear(),Ir.clear(),Lr.clear(),zs.clear();for(let[A,G]of di)Ho(A,G),C.release(G.slot);di.clear(),qt.clear(),Z.clear(),k=null},xn=()=>{for(let A of qn.values())A.hash=NaN;for(let A of Ir.values())A.hash=NaN;for(let A of di.values())A.hash=NaN;Lr.clear(),zs.clear()},Bi=()=>{if(Tr()===Y)return!1;Y=Tr();let A=dg();return A===ye?!1:(ye=A,!0)},Ja=A=>{let G=A.cells[0]??A.edges[0]>>1;return ls(Zi(G),Ki(G))},Fu=(A,G)=>{let{generators:Me,parts:ae}=q,ee=qn.get(A.id),Ve=performance.now(),Re=Me.build(A,G,ae);oe.generators+=performance.now()-Ve,oe.structures++,oe.vertices+=Re.mesh.position.length/3;let Te=Ja(A);ee&&ee.chunk!==Te&&_n.get(ee.chunk).pool.remove(`s:${A.id}`),_n.get(Te).pool.put(`s:${A.id}`,A.hash,Re.mesh,ee?.slot??0);let We=!ee||!lm(ee.anchors,Re.anchors);return ku(ee?.anchors,Re.anchors),ee?(ee.hash=A.hash,ee.chunk=Te,ee.anchors=Re.anchors,ee.cells=A.cells,ee.edges=A.edges):qn.set(A.id,{hash:A.hash,chunk:Te,anchors:Re.anchors,cells:A.cells,edges:A.edges,slot:0,lifts:0,alive:!0}),We},hd=(A,G=!1,Me=!0)=>{let ae=Pf();(!q||ae.generators!==q.generators||ae.parts!==q.parts)&&(Jt(),q=ae),Bi()&&(xn(),G=!1);let{generators:ee,parts:Ve}=ae;for(let[We,Xe]of qn)A.structures.has(We)||(_n.get(Xe.chunk).pool.remove(`s:${We}`),Xe.alive=!1,C.release(Xe.slot),ku(Xe.anchors,{}),qn.delete(We));let Re=new Map;for(let We of A.structures.values()){let Xe=qn.get(We.id);if(Xe&&Xe.hash===We.hash)continue;(G===!0||G==="waiting"&&ot.has(We.id))&&Xe&&za(Xe.cells,We.cells)&&za(Xe.edges,We.edges)?Re.set(We.id,We):Fu(We,A)}let Te=am(ot,[...Re.keys()]);ot=new Set(G===!0&&Me?bf(Te,We=>Fu(Re.get(We),A),6):Te);for(let We of ee.layers())if(!(e.shores&&We.layer==="terrain"))for(let Xe of ff()){let St=`${Xe.cx}:${Xe.cz}`,Wt=`l:${We.layer}:${St}`,Pt=performance.now(),pi=We.hash(Xe,A),ri=Ir.get(Wt),ke=ri&&ri.hash===pi?null:We.build(Xe,A,Ve);oe.layers+=performance.now()-Pt,ke&&(oe.vertices+=ke.mesh.position.length/3,_n.get(St).pool.put(Wt,pi,ke.mesh,0),ku(ri?.anchors,ke.anchors),Ir.set(Wt,{hash:pi,anchors:ke.anchors}))}},fd=(A,G,Me)=>{let ae=`${G}:${A.id}:${A.hash}:${Me.toFixed(3)}`,ee=Lr.get(ae);if(!ee){let Ve={plan:Mn,span:Me},Re=performance.now();ee=G==="prop"?q.parts.prop(A,Ve):q.parts.actor(A,Ve),oe.parts+=performance.now()-Re,Lr.set(ae,ee)}return ee},ja=()=>{k=null},dd=()=>(!k&&Mn&&(k=P0({shape:Mn,dressing:T,anchors:Z,propOutput:(A,G)=>fd(A,"prop",G)})),k),ku=(A,G)=>{if(A)for(let Me in A)Z.delete(Me);for(let Me in G)Z.set(Me,G[Me])},Qa=new Set,Ou=(A,G,Me)=>({get base(){return G()},setMatrix(ae){let ee=A();ee>0&&C.setMatrix(ee,ae)},setVisible(ae){let ee=A();ee>0&&C.setVisible(ee,ae)},setParams(ae,ee,Ve,Re){let Te=A();Te>0&&C.setParams(Te,ae,ee,Ve,Re),Te>0&&Re!==void 0&&Re<-1.5?Qa.add(Te):Qa.delete(Te)},release(){Qa.delete(A()),Me()}}),px=()=>{},mx=(A,G)=>Ou(()=>di.get(A)===G?G.slot:0,()=>G.base,px),pd=(A,G,Me)=>{let ae=fd(G,A.mover?"actor":"prop",Me).mesh;A.mover?Os(`i:${G.id}`,A.hash,ae,A.slot):fi.pool.put(`i:${G.id}`,A.hash,ae,A.slot),C.setKind(A.slot,og(G.type,ae)),A.drawn=!0},md=()=>{for(let[A,{item:G,span:Me}]of qt){let ae=di.get(A);ae&&!C.isVisible(ae.slot)||(qt.delete(A),ae&&pd(ae,G,Me))}},el=(A,G=!1)=>{let Me=new Set,ae=new Set,ee=dd(),Ve=(Re,Te)=>{Me.add(Re.id);let We=ee.item(Re.id),Xe=We?.span??0,St=We?.frame??kn();ae.add(`${Te}:${Re.id}:${Re.hash}:${Xe.toFixed(3)}`);let Wt=di.get(Re.id);if(!Wt){let ri=Te==="actor",ke=C.alloc(ri),Ti={hash:NaN,drawn:!1,mover:ri,slot:ke,base:St,handle:null};Ti.handle=mx(Re.id,Ti),di.set(Re.id,Wt=Ti)}let Pt=Re.hash*31+Math.round(Xe*1e3),pi=Wt.hash===Pt&&za(Wt.base,St);Wt.hash!==Pt&&(Wt.hash=Pt,Wt.drawn?pd(Wt,Re,Xe):qt.set(Re.id,{item:Re,span:Xe})),Wt.base=St,!(G&&pi)&&(C.setMatrix(Wt.slot,St),C.setVisible(Wt.slot,We!==null||Re.at===null))};for(let Re of A.props)Ve(Re,"prop");for(let Re of A.actors)Ve(Re,"actor");for(let[Re,Te]of di)Me.has(Re)||(Ho(Re,Te),C.release(Te.slot),di.delete(Re),qt.delete(Re));for(let Re of Lr.keys())ae.has(Re)||Lr.delete(Re)},gd=(A,G)=>{let Me=`x:${Gt++}`,ae=e.groundStageProps&&!vu(A)&&!Sf(A),ee=C.alloc(!ae);return vu(A)&&C.setKind(ee,1),C.setMatrix(ee,G),ae?fi.pool.put(Me,0,A,ee):Os(Me,0,A,ee),Ou(()=>ee,()=>G,()=>{ee!==0&&(ae?fi.pool.remove(Me):Vo(Me),C.release(ee),ee=0)})},gx={instance(A){return di.get(A)?.handle??null},spawn(A,G){if(!Mn||!q)throw new Error("stage.spawn: no town yet");let Me=JSON.stringify(A),ae=zs.get(Me);if(!ae){let ee={id:`spawn:${Me}`,at:null,rule:"spawn",hash:0,variant:A.variant,params:A.params};ae="prop"in A?q.parts.prop({...ee,type:A.prop,at:{cell:0,pos:"c"}},{plan:Mn}):q.parts.actor({...ee,type:A.actor},{plan:Mn}),zs.set(Me,ae)}return gd(ae.mesh,G)},spawnMesh:gd,liftStructure(A){let G=qn.get(A);if(!G)return null;let Me=()=>_n.get(G.chunk).pool.entries.get(`s:${A}`);if(G.slot===0){G.slot=C.alloc(),C.setKind(G.slot,2);let Ve=Me();Ve&&_n.get(G.chunk).pool.setSlot(Ve,G.slot)}G.lifts++;let ae=!0,ee=kn();return Ou(()=>ae&&G.alive?G.slot:0,()=>ee,()=>{if(!ae||(ae=!1,!G.alive||--G.lifts>0))return;let Ve=Me();Ve&&_n.get(G.chunk).pool.setSlot(Ve,0),C.release(G.slot),G.slot=0})},socket(A){return dd()?.socket(A)??null}},xd=()=>{for(let A of Lt)fi.pool.remove(A);for(let A of gn)C.release(A);Lt=[],gn=[]},Vs=A=>{let G=C.alloc(!0);return C.setParams(G,-1,0,A,0),gn.push(G),G},vd=(A,G,Me)=>{let ae=Zi(G),ee=ar(G)*.8,Ve=Ki(G);A.box([ae-Me,ee-Me,Ve-Me],[ae+1+Me,ee+.8+Me,Ve+1+Me])},xx=()=>{let A=z;Ht(A.uInk.value,re.ink),Ht(A.uSand.value,re.sand),Ht(A.uDirt.value,re.dirt),Ht(A.uSea.value,re.sea),Ht(A.uSeaDeep.value,re.seaDeep),Ht(A.uShallow.value,re.shallow),Ht(A.uFoam.value,re.foam),Ht(A.uWhite.value,re.white),Ht(A.uTimber.value,re.trunk),Ht(A.uLamp.value,st.lamp),Ht(A.uFlowerA.value,re.white),Ht(A.uFlowerB.value,re.yellow),Ht(A.uFlowerC.value,re.pink),rs(A.uStar.value,st.star),rs(A.uMagic.value,re.magic),rs(A.uRed.value,re.red),rs(_e.uPaper.value,re.paper),Ht(A.uLeafRef.value,re.leaf),Ht(A.uGrassRef.value,re.grass),Ht(A.uSpringGreen.value,mn.springGreen),Ht(A.uAutumnGrass.value,mn.autumnGrass),Ht(A.uLeafA.value,mn.leafYellow),Ht(A.uLeafB.value,mn.leafOrange),Ht(A.uLeafC.value,mn.leafRusset),Ht(A.uLeafD.value,mn.leafBrown),Ht(A.uFrost.value,mn.frost),Ht(A.uSnowCol.value,mn.snow),Ht(A.uSnowShade.value,mn.snowShade),Ht(A.uWetTint.value,mn.wet),Ht(A.uIce.value,mn.ice),Ht(A.uTwig.value,mn.twig),Ht(A.uBlossomA.value,re.white),Ht(A.uBlossomB.value,re.pink),A.uSpringMix.value=mn.springMix,A.uAutumnGrassMix.value=mn.autumnGrassMix,A.uSnowEdge.value=mn.snowEdge,rs(ht.uLampWarm.value,st.lampWarm),rs(ht.uStar.value,st.star)},yd=-1,vx=A=>{let G=48+Hf*2;for(let Me=0;Me<Rr;Me++)for(let ae=0;ae<Rr;ae++){let ee=A.wind((ae+.5)/Rr*G-Hf,(Me+.5)/Rr*G-Hf),Ve=(Me*Rr+ae)*4;N[Ve]=Math.round(Math.min(1,Math.max(0,ee.dirX*ee.strength/2.5+.5))*255),N[Ve+1]=Math.round(Math.min(1,Math.max(0,ee.dirZ*ee.strength/2.5+.5))*255),N[Ve+3]=255}U.needsUpdate=!0};gr(),t.setSize(u,d,!1),dn();let Hs=h?new Set:null,Uu=!h||t.extensions.has("KHR_parallel_shader_compile"),cs=null,bd=(...A)=>{let G=new Sn;for(let Me of A)G.add(ue(Me));if(t.compile(G,Rt),Hs)for(let Me of A)Hs.add(Me)};bd(K,xe,fe,Je,Ue,wt,...it?[it]:[]),queueMicrotask(()=>bd(Ft,...c?[kt]:[]));let yx=()=>{if(!Hs)return!0;let A=t.getContext(),G=t.properties;for(let Me of Hs){let ae=G.get(Me).currentProgram;if(ae&&!ae.isReady())return!1}if(!t.extensions.has("KHR_parallel_shader_compile")){if(cs||(cs=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0),A.flush()),cs&&A.clientWaitSync(cs,0,0)===A.TIMEOUT_EXPIRED)return!1;cs&&A.deleteSync(cs),cs=null}return Hs=null,Uu&&queueMicrotask(()=>void Sd.prepareEye?.()),!0},_d=0,Md=0,Sd={canvas:n,stage:gx,setTown(A,G,Me){let ae=!lt;lt=!0;let ee=Oe();Wo.changed(Mn,A,fn??0),Mn=A,hd(A,Me?.spread,ae),G&&(T=G),ja(),G&&el(G),et(ee)},setDressing(A){if(!Mn)throw new Error("setDressing before setTown");lt=!0;let G=Oe();T=A,ja(),el(A),et(G)},drawSeen(){if(qt.size===0)return;let A=performance.now();md(),Le+=performance.now()-A,Ee={...oe}},setGhost(A){if(xd(),!A)return;let G=Pf(),Me=0,ae=(ee,Ve)=>{if(ee.position.length===0)return;let Re=`g:${Me++}`;fi.pool.put(Re,0,ee,Ve),Lt.push(Re)};if(A.show.length>0){let ee=Vs(0);for(let Ve of A.show){let Re=A.plan.structures.get(Ve);Re&&ae(G.generators.build(Re,A.plan,G.parts).mesh,ee)}}if(Mn&&A.plan.terrain!==Mn.terrain){let ee=Mn.terrain.height,Ve=A.plan.terrain.height,Re=[],Te=new an({ink:"ghost"}).setColor(re.sea);for(let We=0;We<ee.length;We++)if(ee[We]!==Ve[We]&&(Re.push(We),Ve[We]===0)){let Xe=We%48,St=We/48|0;Te.box([Xe+.04,.4-.06,St+.04],[Xe+.96,.4,St+.96])}if(Re.length>0&&Re.length<=64){let We=Vs(0);ae(Uf(Re,A.plan,"ghost").build(),We),ae(Te.build(),We)}}if(A.shimmer&&A.shimmer.length>0){let ee=new an({ink:"ghost"});for(let Ve of A.shimmer)vd(ee,Ve,.03);ae(ee.build(),Vs(1))}if(A.refuse!==void 0){let ee=new an({ink:"ghost"}),Ve=A.refuse,Re=Zi(Ve),Te=ar(Ve)*.8,We=Ki(Ve),Xe=.035;for(let[St,Wt]of[[0,0],[1,0],[0,1],[1,1]])ee.box([Re+St-Xe,Te,We+Wt-Xe],[Re+St+Xe,Te+.8,We+Wt+Xe]);for(let St of[0,.8])for(let Wt of[0,1])ee.box([Re,Te+St-Xe,We+Wt-Xe],[Re+1,Te+St+Xe,We+Wt+Xe]),ee.box([Re+Wt-Xe,Te+St-Xe,We],[Re+Wt+Xe,Te+St+Xe,We+1]);ae(ee.build(),Vs(2))}if(A.erase){let ee=new an({ink:"ghost"}),Ve=A.erase,Re=Zi(Ve.cell),Te=ar(Ve.cell)*.8,We=Ki(Ve.cell),Xe=.03;Ve.part==="block"?vd(ee,Ve.cell,Xe):Ve.part==="floor"?ee.box([Re-Xe,Te-Xe,We-Xe],[Re+1+Xe,Te+.14,We+1+Xe]):Ve.part==="edge"&&Ve.side==="E"?ee.box([Re+1-.14,Te-Xe,We-Xe],[Re+1+.14,Te+.8+Xe,We+1+Xe]):ee.box([Re-Xe,Te-Xe,We+1-.14],[Re+1+Xe,Te+.8+Xe,We+1+.14]),ae(ee.build(),Vs(4))}if(A.ground&&A.ground.length>0){let ee=new an({ink:"ghost"}),Ve=.012,Re=.16,Te=.12,We=.012,Xe=.2,St=.01,Wt=(Pt,pi,ri,ke,Ti)=>void ee.box([Math.min(Pt,ri)-St,Ti+.004,Math.min(pi,ke)-St],[Math.max(Pt,ri)+St,Ti+Ve,Math.max(pi,ke)+St]);for(let Pt of A.ground){let pi=Math.min(Xe,(Pt.x1-Pt.x0)/3),ri=Math.min(Xe,(Pt.z1-Pt.z0)/3);for(let[Yn,Xo]of[[Pt.x0,1],[Pt.x1,-1]])for(let[Gs,Dr]of[[Pt.z0,1],[Pt.z1,-1]])Wt(Yn,Gs,Yn+pi*Xo,Gs,Pt.floor),Wt(Yn,Gs,Yn,Gs+ri*Dr,Pt.floor);if(Pt.base-Pt.floor<.8*.5)continue;let ke=(Pt.x0+Pt.x1)/2,Ti=(Pt.z0+Pt.z1)/2;for(let Yn=Pt.floor+Ve+Te;Yn<Pt.base-.02;Yn+=Re+Te)ee.box([ke-We,Yn,Ti-We],[ke+We,Math.min(Yn+Re,Pt.base-.02),Ti+We])}ae(ee.build(),Vs(3))}},getCamera:()=>({...gt,target:[...gt.target]}),setCamera(A){gt=cr({yaw:A.yaw??gt.yaw,pitch:A.pitch??gt.pitch,zoom:A.zoom??gt.zoom,target:A.target?[A.target[0],A.target[1],A.target[2]]:gt.target},Ie()),e.shores&&A.zoom&&A.zoom<gt.zoom&&(gt={...gt,zoom:A.zoom}),ct=gt,gr()},orbit(A,G){gt=cr({...gt,yaw:gt.yaw+A,pitch:gt.pitch+G},Ie())},pan(A,G){gt=$0(gt,A,G,u,d)},zoomBy(A,G,Me){gt=J0(gt,A,u,d,G,Me)},screenToRay(A,G){return Z0(xt,A,G,u,d)},worldToScreen(A){return yf(xt,A,u,d)},resize(A,G){u=Math.max(1,A),d=Math.max(1,G),t.setSize(u,d,!1),dn(),gt=cr(gt,Ie()),ct=cr(ct,Ie()),gr(),Ui()},setEyeCamera(A){Ye=A?{eye:[A.eye[0],A.eye[1],A.eye[2]],yaw:A.yaw,pitch:A.pitch,fov:A.fov}:null,Ui()},prepareEye(){if(I||W)return I??Promise.resolve();Ot(),se="fly",Ei();let A=t.getRenderTarget();t.setRenderTarget(Ot().draw);let G=[t.compileAsync(Q,te)];return t.setRenderTarget(null),G.push(t.compileAsync(ne,bt),t.compileAsync(pe,te)),c&&(t.setRenderTarget(v()),G.push(t.compileAsync(he,bt))),I=Promise.allSettled(G).then(()=>{}),t.setRenderTarget(A),se="orbit",Ei(),t.setRenderTarget(Ot().draw),t.clear(!0,!0,!1),h&&(t.setRenderTarget(Ot().out),t.clear(!0,!1,!1)),t.setRenderTarget(A),I},prepareGhost(){if(E)return;E=!0;let A=new pn(new Vn,at);A.frustumCulled=!1,t.compileAsync(new Sn().add(A),Rt).then(()=>A.geometry.dispose(),()=>A.geometry.dispose()),t.compileAsync(Go,bt).catch(()=>{}),t.compileAsync(hn.scene,Rt).catch(()=>{}),t.compileAsync(new Sn().add(ue(Ne),...Uu?[ue(ie)]:[]),Rt).catch(()=>{})},gpu(){return f},quality(){return{level:o,levels:s.map(A=>({...A}))}},setQuality(A){let G=Math.max(0,Math.min(s.length-1,Math.round(A)));G!==o&&(o=G,ii(s[G]))},getEyeCamera(){return Ye?{...Ye,eye:[Ye.eye[0],Ye.eye[1],Ye.eye[2]]}:null},buildsAhead(){return Uu},started(){return Hs===null},render(A){if(e.diorama&&a!==Ra()){let Be=Ra();ii({pixelRatio:Be,superSample:Be>=1.5?1:2,halfInk:!1})}if(!yx())return;if(Mn&&Tr()!==Y){let Be=Oe();hd(Mn),ja(),T&&el(T),et(Be)}if(De=0,!lt&&ot.size>0&&Mn){let Be=performance.now(),Xt=Mn,us=!1;ot=new Set(bf([...ot],Ad=>{let Hu=Xt.structures.get(Ad),Rd=qn.get(Ad);Hu&&Rd&&Rd.hash!==Hu.hash&&(us=Fu(Hu,Xt)||us)},6)),ja(),us&&T&&el(T,!0),De=performance.now()-Be}lt=!1;let G=A.time.seconds,Me=fn===null?0:Math.max(0,G-fn);fn=G,Wo.tick(G),Q0(ct,gt)||(ct=j0(ct,gt,Me),gr()),yd!==Tr()&&(yd=Tr(),xx());let ae=cm(gf(A),xf(A)),ee=um(sm(A.time),ae);At(W?"fly":"orbit");let Ve=em(ct,d),Re=a*l,Te=z;e.shores&&Te.uShores.value.set(...e.shores),Te.uTime.value=G,Te.uSway.value=Mt.sway,Te.uPx.value=Ve*Re,Te.uCss.value=Ve,Te.uCamRight.value.set(...xt.right),Te.uCamUp.value.set(...xt.up),Te.uZOrigin.value.set(...xt.target),Te.uZAxis.value.set(...xt.forward).multiplyScalar(2/(ka-Ts)),Te.uPencil.value=Mt.pencil,Te.uHatch.value=Mt.hatch,Te.uHatchSpacing.value=Mt.hatchSpacing,Te.uGlow.value=ee.glow,Te.uCanvas.value.set(n.width,n.height),Te.uTint.value.set(...ee.tint),Te.uLift.value.set(...ee.lift),Te.uSeasonOn.value=ae.on?1:0,Te.uBulbCss.value=Ve,Te.uSeason.value.set(...ae.season),Te.uTrees.value.set(...ae.trees),Te.uSnow.value.set(...ae.snow),Te.uWet.value.set(...ae.wet);let We=ae.on&&ae.trees[1]>0;We!==j&&(j=We,Ei());let Xe=We?ae.trees[1]:0;(Math.abs(Xe-ve)>.02||Xe===0!=(ve===0))&&(ve=Xe,Ue.uniforms.uBare.value=Xe,Qe=!0);let St=_e;e.diorama?rs(St.uPaper.value,"#fdfdfb"):St.uPaper.value.set(...Mf(ae)),St.uInk.value.set(...ee.ink),St.uEye.value.set(...xt.eye),St.uRight.value.set(xt.right[0]*xt.halfW,xt.right[1]*xt.halfW,xt.right[2]*xt.halfW),St.uUp.value.set(xt.up[0]*xt.halfH,xt.up[1]*xt.halfH,xt.up[2]*xt.halfH),St.uForward.value.set(...xt.forward),St.uShadow.value=e.shores?0:Mt.slabShadow;let Wt=Math.max(Mt.inkFarPx+1,Mt.inkNearPx),Pt=Math.min(1,Math.max(0,(Ve-Mt.inkFarPx)/(Wt-Mt.inkFarPx))),pi=Math.min(1,Math.max(.3,Ve/Math.max(1,Mt.inkFarPx))),ri=(Mt.inkDetailFar+(1-Mt.inkDetailFar)*Pt)*pi,ke=ht;ke.uOut.value.set(n.width,n.height),ke.uPR.value=a;let Ti=yf(xt,[0,0,0],u,d);ke.uOrigin.value.set(Ti[0],d-Ti[1]),ke.uTime.value=G,ke.uEye.value.copy(St.uEye.value),ke.uRight.value.copy(St.uRight.value),ke.uUp.value.copy(St.uUp.value),ke.uForward.value.copy(St.uForward.value),ke.uCss.value=Ve;let Yn=(Mt.inkWidthFar+(Mt.inkWidth-Mt.inkWidthFar)*Pt)*Math.max(.7,pi),Xo=Math.min(1,Math.max(0,(Pt-.25)/.6)),Gs=Yn+(Math.min(Yn,Mt.inkWidthInner)-Yn)*Xo*Xo*(3-2*Xo);if(ke.uThick.value=Yn,ke.uInner.value=Gs/Math.max(.001,Yn),ke.uDepthT.value=Mt.inkDepth,ke.uWeights.value.set(Mt.inkSilhouette,Mt.inkSeam*ri,Mt.inkCrease*ri),ke.uWobble.value=Mt.wobble,ke.uBoil.value=Mt.boil,$){let Be=$.update(ct.zoom,Ie(),a);ke.uWeights.value.multiplyScalar(Be.ink),ke.uThick.value*=Be.lineWidth}else e.diorama&&(ke.uThick.value=Yc.width,ke.uInner.value=Math.min(1,Mt.inkWidthInner/Yc.width),ke.uWeights.value.multiplyScalar(Yc.strength),ke.uWobble.value*=.35);ke.uPaperAmt.value=Mt.paper*(e.diorama?.43:1),ke.uInk.value.set(...ee.ink),ke.uTint.value.set(...ee.tint),ke.uLift.value.set(...ee.lift),ke.uSat.value=ee.sat,ke.uShadeTint.value.set(...ee.shade),ke.uChroma.value=ee.chroma,ke.uContrast.value=ee.contrast;let Dr=Be=>Be[0]*is[0]+Be[1]*is[1]+Be[2]*is[2];ke.uLightView.value.set(Dr(xt.right),Dr(xt.up),-Dr(xt.forward)),ke.uGlow.value=ee.glow,ke.uStars.value=ee.stars;let wd=gf(A).festival;if(ke.uHalo.value=Mt.halo*(1+.7*ae.snow[0]+wd*(.6+1.6*(1-Pt))),ke.uFestive.value=wd,ke.uFog.value=ae.fog,ae.fog>0){let Be=Mf(ae);ke.uFogCol.value.set(Be[0]*ee.tint[0]+ee.lift[0],Be[1]*ee.tint[1]+ee.lift[1],Be[2]*ee.tint[2]+ee.lift[2])}if(W){let Be=W;Te.uPx.value=Re,Te.uCss.value=1,Te.uFocal.value=Be.focal,Te.uClip.value.set(Be.near,Be.far),Te.uZStep.value=mt,Te.uZOrigin.value.set(...Be.eye),Te.uZAxis.value.set(...Be.forward),Te.uCamRight.value.set(...Be.right),Te.uCamUp.value.set(...Be.up);let Xt=D;Xt.uEye.value.set(...Be.eye),Xt.uRight.value.set(Be.right[0]*Be.tanX,Be.right[1]*Be.tanX,Be.right[2]*Be.tanX),Xt.uUp.value.set(Be.up[0]*Be.tanY,Be.up[1]*Be.tanY,Be.up[2]*Be.tanY),Xt.uForward.value.set(...Be.forward),Xt.uPxAngle.value=1/Be.focal,Xt.uFlat.value=Be.flat,ke.uFlat.value=Be.flat,rs(Xt.uSeaWash.value,re.sea),ke.uEye.value.copy(Xt.uEye.value),ke.uRight.value.copy(Xt.uRight.value),ke.uUp.value.copy(Xt.uUp.value),ke.uForward.value.copy(Xt.uForward.value),ke.uNear.value=Be.near,ke.uDepthRange.value=Be.far-Be.near,ke.uCss.value=1,ke.uFocal.value=Be.focal,ke.uInkW.value.set(Mt.inkWidthFar,Mt.inkWidth,Mt.inkWidthInner,Mt.inkDetailFar),ke.uInkPx.value.set(Mt.inkFarPx,Mt.inkNearPx),ke.uWeights.value.set(Mt.inkSilhouette,Mt.inkSeam,Mt.inkCrease),ke.uLightView.value.set(Dr(Be.right),Dr(Be.up),-Dr(Be.forward))}else Te.uZStep.value=Vf,ke.uNear.value=Ts,ke.uDepthRange.value=ka-Ts;c&&S&&(ln.uOut.value.set(S.width,S.height),ln.uPR.value=a/2),md(),vx(A),C.generation!==L&&(L=C.generation,B.dispose(),B=new Gr(C.data,256,C.rows,yn,Jn),z.uSlots.value=B,C.dirty=!0),C.dirty&&(C.dirty=!1,B.needsUpdate=!0);let Ed=!1,Td=!1;for(let Be of Bs){let Xt=Be.sync();Be!==Cr&&Be!==Pr&&(Td||=Xt),Ed||=Be.overlay.visible}Te.uGround.value=Mt.ground;let bx=Math.min(1,Math.max(0,(ee.tint[0]-ee.tint[2])*4)),_x=Math.min(ee.tint[0],ee.tint[1],ee.tint[2]),Bu=Be=>1+bx*((_x/Math.max(.001,ee.tint[Be]))**(Mt.seaKeep*2.2)-1);if(Te.uSeaKeep.value.set(Bu(0)*ee.sea,Bu(1)*ee.sea,Bu(2)*ee.sea),Te.uSlope.value=ee.slope,Te.uCast.value=ee.cast,t.info.reset(),Se++,(Td||C.urgent&&Se>=2||C.moved&&Se>=ES)&&(Qe=!0),Qe&&Mt.ground>0){Qe=!1,C.moved=!1,C.urgent=!1,Se=0;let Be=ji.map(Xt=>Xt.mesh.visible);F.visible=!1;for(let Xt of ji)Xt.mesh.visible=!1;for(let Xt of Oi)Xt.visible=!1;Q.overrideMaterial=Ue,t.setRenderTarget(P),t.clear(!0,!0,!1),t.render(Q,Ge),Q.overrideMaterial=null,F.visible=!0,ji.forEach((Xt,us)=>Xt.mesh.visible=Be[us]),t.setRenderTarget(R),t.render(ge,bt)}Oi.forEach((Be,Xt)=>Be.visible=ji[Xt].mesh.visible&&Qa.size>0),z.uSlab.value=Ct.slabRadius;let zu=W?te:Rt,Ws=t.state.buffers.depth,Xs=W!==null&&ze,Vu=W?Ot():p;t.setRenderTarget(Vu.draw),Xs&&Ws.setReversed(!0),t.clear(!0,!0,!1),t.render(Q,zu),Xs&&Ws.setReversed(!1),le&&(He.tPacked.value=Vu.draw.texture,t.setRenderTarget(Vu.out),t.render(le,bt)),c&&(t.setRenderTarget(v()),t.render(he,bt)),t.setRenderTarget($?.target??null),t.render(ne,bt);let tl=xf(A);if(tl.rain>.01||tl.snow>.01){let Be=W?W.eye:xt.target,Xt=A.wind(Be[0],Be[2]),us=W?{eye:{at:W.eye,forward:W.forward}}:{};hn.update({pixelRatio:a,frame:xt,rain:tl.rain,snow:tl.snow,wind:Xt,grade:ee,night:ee.glow,seconds:G,dt:Math.max(0,Me),...us})&&(Xs&&Ws.setReversed(!0),t.render(hn.scene,zu),Xs&&Ws.setReversed(!1))}Ed&&(Xs&&Ws.setReversed(!0),t.clear(!1,!0,!1),t.render(pe,zu),Xs&&Ws.setReversed(!1)),Lt.length>0&&!W&&(t.setRenderTarget(we()),t.clear(!0,!0,!1),t.render(Us,Rt),t.setRenderTarget($?.target??null),t.render(Go,bt)),$&&(t.setRenderTarget(null),t.render($.scene,bt)),_d=t.info.render.calls,Md=t.info.render.triangles},stats(){return{drawCalls:_d,triangles:Md,rebuildMs:Le,rebuild:{...Ee},pending:ot.size}},pending:()=>ot.size,spreadMs:()=>De,dispose(){xd();for(let A of Bs)A.dispose();for(let A of qn.values())A.alive=!1;qn.clear(),Ir.clear(),di.clear(),$?.dispose(),hn.dispose(),pt?.depthTexture?.dispose(),pt?.dispose(),P.depthTexture?.dispose(),P.dispose(),R.dispose(),x(p),ce&&x(ce),it?.dispose(),S?.dispose(),B.dispose(),U.dispose(),O.dispose(),de.dispose();for(let A of[K,ie,xe,Ne,fe,wt,Ft,kt,Ue,Je,at,en])A.dispose();if(Fe)for(let A of Object.values(Fe))A?.dispose();t.dispose(),t.forceContextLoss()}};return Sd}var yu=1.2,Ds=n=>24+(n-24)*yu,Wf=[[-3,34,1.75,"pine"],[6,0,1.6,"stacks"],[25,-4,1.45,"palm"],[48,5,2.15,"beacon"],[51,26,1.4,"stacks"],[37,49,1.85,"pool"],[24,49,1.48,"driftwood"],[28,30,1.25,"palm"],[1,26,1.25,"stacks"]].map(([n,e,t,i])=>[Ds(n),Ds(e),t,i]);function Xf(n){return yu*(33.8-2.2*Math.cos(4*n)+2.1*Math.sin(3*n+1)+2.05*Math.sin(7*n)+1.14*Math.cos(11*n+1.5)+.45*Math.cos(17*n))}function mg(n,e){let t=new an({ink:"sea"}).setPattern(Pe.ocean),i=384,r=106;function s(l,c){let u=l*2*Math.PI/i,d=Xf(u),h=d*c/r,f=24+Math.cos(u)*h,m=24+Math.sin(u)*h,x=0,p=1/0;e.forEach(([b,w],S)=>{let v=(b-f)**2+(w-m)**2;v<p&&(p=v,x=S)});let g=n(f,m,x),y=-1;for(let[b,[w,S,v]]of Wf.entries()){let M=Math.hypot(w-f,S-m)-v*.88;M<g&&(g=Math.max(0,M),y=b)}let _=d-h;return{p:[f,.4,m],edge:Math.min(g,_),color:_<g?16711680:y>=0?8388608+y:(x&1?65280:0)|(x&2?255:0)}}function o(l,c,u){t.tri(l.p,c.p,u.p,{edge:[l.edge,c.edge,u.edge],colors:[l.color,c.color,u.color]})}let a=Array.from({length:i},(l,c)=>s(c,0));for(let l=1;l<=r;l++){let c=Array.from({length:i},(u,d)=>s(d,l));for(let u=0;u<i;u++){let d=(u+1)%i;o(a[u],c[d],c[u]),l>1&&o(a[u],a[d],c[d])}a=c}return t.build()}var qf=.8,CS=1.68,PS=.175,gg=.48,_u=n=>qf+n*CS,Fs=(n,e)=>_u(n)+e*PS,Yf=11.55,qa=Fs(3,Yf)+gg,xg=.064,vg=n=>qa+n*xg,ss=qa+.87,Ya=ss+1.15,Ns=n=>Math.min(1,Math.max(0,n));function Mu(n){let e=Ns(n)-1;return 1+e*e*(2.36*e+1.36)}var bu=class{isletWave={value:-1};shores=[0,0,0,0];tracks=[];origin;add(e,t){let{start:i,pivot:r=0,duration:s=gg,base:o=e.base,motion:a,opacity:l}=t,c=!1;this.tracks.push((u,d)=>{let h=Ns((u-i)/s);if(h===1&&c&&!a&&!l||(c=h===1,e.setVisible(h>0),!h))return;let f=a?.(d);if(c)e.setMatrix(f?_t(o,f):o);else{let m=Mu(h),x=_t(dt(0,r*(1-m),0),lr(1,m,1));e.setMatrix(f?_t(o,x,f):_t(o,x))}l&&e.setParams(l(d))})}replay(){this.origin=void 0}sample(e,t,i=!1){this.origin??=e;let r=i?Ya:Math.max(0,(e-this.origin)/1e3);for(let s=0;s<4;s++)this.shores[s]=Ns((r-_u(s))/.23);this.isletWave.value=(r-qa)/xg;for(let s of this.tracks)s(r,t);return r}};function Zf(n,e){if(e.length!==2304)throw new Error("terrainFromHeights: height must have 48 \xD7 48 entries");let t=new Uint8Array(2304),i=(r,s)=>An(r,s)?e[tn(r,s)]:0;for(let r=0;r<48;r++)for(let s=0;s<48;s++){let o=i(s,r),a=ni.grass;o===0?a=ni.water:o===1&&(i(s-1,r)===0||i(s+1,r)===0||i(s,r-1)===0||i(s,r+1)===0)&&(a=ni.sand),t[tn(s,r)]=a}return{seed:n,height:e,material:t}}var Nn=nn("tree",{scale:1.3,jitter:.12,lean:.07,lumps:5,shadeMix:.22,sway:.9,companion:.55,mixRound:.5,mixCypress:.28,grove:5,pineLevel:4},{scale:[.6,1.8,.02],jitter:[0,.25,.01],lean:[0,.2,.01],lumps:[3,8,1],shadeMix:[0,.6,.02],sway:[0,1,.05],companion:[0,1,.05],mixRound:[0,1,.02],mixCypress:[0,1,.02],grove:[2,12,1],pineLevel:[1,6,1]}),qC=nn("floor",{pathMargin:.15,pathRound:.3,pathFillet:.12,pathWobble:.03,pathLift:.012,plazaLift:.03,gardenLift:.02,verge:.3,doorMargin:.04,kerb:.07,plazaBorder:.14,plazaRound:.06,gardenRound:.16,hedgeHeight:.2,hedgeWidth:.16,parkCells:9,wheatCells:4,wheatReach:2,motifSquare:5},{pathMargin:[.05,.3,.01],pathRound:[0,.35,.01],pathFillet:[0,.3,.01],pathWobble:[0,.08,.005],pathLift:[.004,.04,.002],plazaLift:[.004,.06,.002],gardenLift:[.004,.06,.002],verge:[0,1,.05],doorMargin:[0,.15,.01],kerb:[.03,.15,.01],plazaBorder:[.05,.3,.01],plazaRound:[0,.3,.01],gardenRound:[0,.4,.01],hedgeHeight:[.1,.4,.01],hedgeWidth:[.08,.3,.01],parkCells:[4,25,1],wheatCells:[1,12,1],wheatReach:[1,5,1],motifSquare:[3,9,1]});var On={crown:201,evergreen:202,fruit:203,strand:204,shrub:205,branch:206,bulb:207};function Oo(n){return(e,t)=>{let i=Math.max(0,Math.min(1,t/n));return i*i*Nn.sway}}function Uo(n,e,t,i,r,s=ei(re.trunk,e("trunk"),.6)){let o=t.map((l,c)=>i*(1-c/(t.length-1)*.3)),a=t.map((l,c)=>c===0?[l[0],l[1]-.025,l[2]]:l);n.with({color:s,pattern:Pe.bark,ink:"trunk",sway:r},()=>Fi(n,a,o,{seg:6}))}function IS(n,e,t){let{x:i,y:r,z:s,R:o}=t,a=o*t.squash,l=t.ink??"crown",c=t.foliage??On.crown,u={color:t.color,pattern:Pe.none,ink:l,sway:t.sway,edge:c},d={color:ti(t.color,re.leafDark,Nn.shadeMix),pattern:Pe.leaves,ink:l,sway:t.sway,edge:c};n.with(u,()=>Kt(n,i,r,s,o,a,o,{seg:16,rings:6,normal:nt.lit,twist:e("tw")*6})),n.with(d,()=>Kt(n,i+Rn[0]*o*.2,r-a*.36,s+Rn[1]*o*.2,o*.93,a*.74,o*.93,{seg:12,rings:5,normal:nt.shade,twist:.3,facing:[0,-1,0],cut:-.35}));let h=t.tops??1+(e("tops")<.55?1:0),f=e("t0")*6.28;n.with(u,()=>{for(let p=0;p<h;p++){let g=f+p*2.6+(e("ta",p)-.5)*.8,y=o*(.36+e("td",p)*.14),_=o*(.46+e("tr",p)*.1),b=r+a*(.42+e("ty",p)*.12),w=Math.hypot(y,b-r);Kt(n,i+Math.cos(g)*y,b,s+Math.sin(g)*y,_,_*.9,_,{seg:10,rings:4,normal:nt.lit,twist:g,facing:[Math.cos(g)*y/w,(b-r)/w,Math.sin(g)*y/w],cut:-.1})}});let m=Math.max(3,Math.round(t.lumps??Nn.lumps+(e("n")<.5?0:1))),x=e("a0")*6.28;for(let p=0;p<m;p++){let g=x+p*6.28/m+(e("ja",p)-.5)*.5,y=Math.cos(g),_=Math.sin(g),b=y*Rn[0]+_*Rn[1]>.3,w=r+a*(b?-.35+e("jy",p)*.3:-.28+e("jy",p)*.36),S=o*(.78+e("jd",p)*.1),v=o*(.3+e("jr",p)*.12),M=Math.hypot(S,w-r);n.with(b?d:u,()=>Kt(n,i+y*S,w,s+_*S,v,v*.9,v,{seg:8,rings:4,normal:b?nt.shade:nt.lit,twist:g,facing:[y*S/M,(w-r)/M,_*S/M],cut:-.2}))}}function LS(n,e,t,i,r,s,o,a,l,c,u,d="crown"){n.with({color:a,pattern:Pe.none,ink:d,sway:u,edge:On.fruit},()=>{for(let h=0;h<l;h++){let f=Math.atan2(ts[1],ts[0])+(e("fa",h)-.5)*3.4,m=-.25+e("fu",h)*1.05,x=Math.sqrt(Math.max(0,1-m*m));Kt(n,t+Math.cos(f)*x*s*1.02,i+m*o*1.02,r+Math.sin(f)*x*s*1.02,c,c,c,{seg:6,rings:3,normal:nt.lit})}})}function bg(n,e,t,i,r,s,o,a,l,c){let u=4+(e("limbs")<.5?1:0),d=e("limb0")*6.28;n.with({color:c,pattern:Pe.bark,ink:"trunk",sway:l,edge:On.branch},()=>{for(let h=0;h<u;h++){let f=d+h*6.28/u+(e("la",h)-.5)*.7,m=Math.cos(f),x=Math.sin(f),p=o*(.48+e("lr",h)*.12),g=a*(-.1+e("ly",h)*.4),y=[i+m*p,r+g,s+x*p],_=[t[0]+(y[0]-t[0])*.45,t[1]+(y[1]-t[1])*.7,t[2]+(y[2]-t[2])*.45];Fi(n,[t,_,y],[.022,.014,.008],{seg:4});for(let b=0;b<2;b++){let w=f+(b===0?-.55:.5)+(e("ta",h,b)-.5)*.3,S=o*(.18+e("tl",h,b)*.08),v=[y[0]+Math.cos(w)*S,y[1]+S*(.5+e("tu",h,b)*.6)*(a/o),y[2]+Math.sin(w)*S];Fi(n,[y,v],[.008,.003],{seg:3})}}})}function DS(n,e){let t=(.3+n("th")*.14)*(e.tall??1),i=(.27+n("R")*.06)*(e.size??1),r=.8+n("sq")*.14,o=(n("lean")-.5)*2*Nn.lean*t*1.6,a=(n("lz")-.5)*.05,l=t+i*r*.72;return{th:t,R:i,squash:r,tx:o,tz:a,cy:l,top:l+i*r,radius:.05+n("tr")*.016}}var NS={tall:.85,size:.95};function wu(n,e,t={}){let{th:i,R:r,squash:s,tx:o,tz:a,cy:l,top:c,radius:u}=DS(e,t),d=Oo(c),h=ei(re.trunk,e("trunk"),.6);Uo(n,e,[[0,0,0],[o*.35,i*.55,a*.5],[o,i+r*.25,a]],u,d,h);let f=t.color??ei(re.leaf,e("leaf"));return bg(n,(...m)=>e("branch",...m),[o,i+r*.2,a],o,l,a,r,r*s,d,h),IS(n,e,{x:o,y:l,z:a,R:r,squash:s,color:f,sway:d}),t.fruit&&LS(n,e,o,l,a,r,r*s,t.fruit,t.fruitCount??6,.04,d),c}function _g(n,e){let t=1+e("h")*.4,i=.15+e("rad")*.04,r=.13,s=r+t,o=Oo(s);Uo(n,e,[[0,0,0],[0,.22,0]],.045,o);let a=ei(re.leafDark,e("leaf")),l=e("tw")*6;return n.with({color:a,pattern:Pe.none,ink:"crown",sway:o,edge:On.evergreen},()=>{Kt(n,0,r+t*.46,0,i,t*.46,i,{seg:12,rings:7,normal:nt.lit,twist:l}),Kt(n,(e("tx")-.5)*.05,r+t*.82,(e("tz")-.5)*.05,i*.6,t*.2,i*.6,{seg:8,rings:5,normal:nt.lit,facing:[0,1,0],cut:-.2});for(let c=0;c<2;c++){let u=e("ba",c)*6.28;Kt(n,Math.cos(u)*i*.42,r+t*(.22+e("by",c)*.3),Math.sin(u)*i*.42,i*.78,t*.2,i*.78,{seg:8,rings:5,normal:nt.lit,facing:[Math.cos(u),0,Math.sin(u)],cut:-.2})}}),n.with({color:ti(a,re.leafDark,Nn.shadeMix),pattern:Pe.leaves,ink:"crown",sway:o,edge:On.evergreen},()=>Kt(n,Rn[0]*i*.4,r+t*.42,Rn[1]*i*.4,i*.96,t*.42,i*.96,{seg:12,rings:7,normal:nt.shade,twist:l,facing:[Rn[0],0,Rn[1]],cut:-.1})),s}var Su=[re.red,re.pink,re.yellow,re.white];function Kf(n,e,t=1,i=0,r=0,s="bush",o=e("flower")<.5){let a=ei(re.bush,e("bc"),.8),l=.15*t,c=t>1.2,u=(d,h)=>Math.max(0,Math.min(1,h/(l*1.8)))*Nn.sway*.3;if(n.with({color:ti(a,re.leafDark,Nn.shadeMix),pattern:Pe.leaves,ink:s,sway:u,edge:On.shrub},()=>Ro(n,i+Rn[0]*l*.3,0,r+Rn[1]*l*.3,l*1.25,l*.95,l*1.25,{seg:c?12:8,rings:c?3:2,normal:nt.shade})),n.with({color:a,pattern:Pe.none,ink:s,sway:u,edge:On.shrub},()=>{Kt(n,i,l*.75,r,l,l*.85,l,{seg:c?12:9,rings:c?5:4,normal:nt.lit,twist:e("bt")*6,facing:[0,1,0],cut:-.7});let d=c?2+Math.floor(e("bn")*2):2,h=e("ba")*6.28;for(let f=0;f<d;f++){let m=h+f*(6.28/d)+(e("bj",f)-.5)*.6,x=l*(.62+e("bd",f)*.2),p=l*(.45+e("br",f)*.18);Kt(n,i+Math.cos(m)*x,p*.85,r+Math.sin(m)*x,p,p*.9,p,{seg:c?8:7,rings:c?4:3,normal:nt.lit,twist:m,facing:[Math.cos(m)*.8,.6,Math.sin(m)*.8],cut:-.3})}}),o){let d=typeof o=="string"?o:Su[Math.floor(e("fc")*Su.length)];n.with({color:d,pattern:Pe.none,ink:s,sway:u,edge:On.shrub},()=>{for(let h=0;h<4;h++){let f=Math.atan2(ts[1],ts[0])+(e("fa",h)-.5)*3.6,m=.15+e("fu",h)*.7,x=Math.sqrt(1-m*m);Kt(n,i+Math.cos(f)*x*l,l*.75+m*l*.85,r+Math.sin(f)*x*l,.036*t,.036*t,.036*t,{seg:5,rings:2,normal:nt.lit})}})}}function Mg(n,e){let t=e("a")*6.28;return Kf(n,(...i)=>e("big",...i),1.55,0,0,"crown",!0),Kf(n,(...i)=>e("small",...i),.95,Math.cos(t)*.3,Math.sin(t)*.3,"crown2"),.5}function Sg(n,e){let t=.95+e("h")*.3,i=e("lean")*6.28,r=.08+e("reach")*.12,s=Math.cos(i)*r,o=Math.sin(i)*r,a=t+.22,l=Oo(a),c=[];for(let x=0;x<=4;x++){let p=x/4,g=1-(1-p)*(1-p);c.push([s*g,t*p,o*g])}Uo(n,e,c,.062,l,ti(re.trunk,re.dirt,.4));let u=s,d=o,h=ei(re.leafDark,e("leaf"),.7),f=7,m=e("fa")*6.28;return n.with({color:h,pattern:Pe.none,ink:"crown",sway:l,edge:On.evergreen},()=>{for(let x=0;x<f;x++){let p=m+x/f*6.28+(e("fj",x)-.5)*.35,g=.4+e("fl",x)*.12,y=.1+e("fr",x)*.1,_=.34+e("fd",x)*.14,b=Math.cos(p),w=Math.sin(p),S=[],v=[.03,.085,.09,.065,.012];for(let M=0;M<=4;M++){let P=M/4;S.push([u+b*g*P,t+y*Math.sin(P*2.2)-_*P*P,d+w*g*P])}for(let M=0;M<4;M++){let P=S[M],R=S[M+1],C=v[M],L=v[M+1],B=-w,N=b,U=.03,X=[P[0]-B*C,P[1]-U*(C/.09),P[2]-N*C],O=[P[0]+B*C,P[1]-U*(C/.09),P[2]+N*C],H=[R[0]-B*L,R[1]-U*(L/.09),R[2]-N*L],z=[R[0]+B*L,R[1]-U*(L/.09),R[2]+N*L],K=[nt.lit,nt.lit,nt.lit,nt.lit],ie=[nt.mid,nt.mid,nt.mid,nt.mid],xe=[nt.shade,nt.shade,nt.shade,nt.shade];n.quad(X,P,R,H,{normals:K}),n.quad(P,O,z,R,{normals:ie});let Ne=.012;n.quad([H[0],H[1]-Ne,H[2]],[z[0],z[1]-Ne,z[2]],[O[0],O[1]-Ne,O[2]],[X[0],X[1]-Ne,X[2]],{normals:xe})}}Kt(n,u,t+.02,d,.075,.06,.075,{seg:6,rings:3,normal:nt.lit})}),n.with({color:ti(re.trunk,re.brick,.3),ink:"nuts",sway:l},()=>{let x=2+Math.floor(e("nuts")*2);for(let p=0;p<x;p++){let g=m+p*2.2;Kt(n,u+Math.cos(g)*.07,t-.07,d+Math.sin(g)*.07,.045,.045,.045,{seg:5,rings:3})}}),a}function wg(n,e){let t=.6+e("th")*.1,i=.3+e("R")*.03,r=.68,s=e("la")*6.28,o=.1+e("lean")*.08,a=Math.cos(s)*o,l=Math.sin(s)*o,c=t+i*r*.55,u=c+i*r*1.3,d=Oo(u),h=ei(re.trunk,e("trunk"),.6);Uo(n,e,[[0,0,0],[a*.25,t*.5,l*.25],[a,c,l]],.07,d,h),bg(n,(...g)=>e("branch",...g),[a,c-i*r*.4,l],a,c,l,i,i*r,d,h);let f=ei(ti(re.leaf,re.yellow,.14),e("leaf"),.7),m=ti(f,re.leafDark,Nn.shadeMix+.08);n.with({color:f,pattern:Pe.none,ink:"crown",sway:d,edge:On.crown},()=>{Kt(n,a,c,l,i,i*r,i,{seg:16,rings:6,normal:nt.lit,twist:e("tw")*6});let g=e("ta")*6.28;Kt(n,a+Math.cos(g)*i*.3,c+i*r*.45,l+Math.sin(g)*i*.3,i*.5,i*.4,i*.5,{seg:10,rings:5,normal:nt.lit,facing:[0,1,0],cut:-.1})}),n.with({color:m,pattern:Pe.leaves,ink:"crown",sway:d,edge:On.crown},()=>Kt(n,a+Rn[0]*i*.16,c-i*r*.3,l+Rn[1]*i*.16,i*.92,i*r*.8,i*.92,{seg:12,rings:5,normal:nt.shade,facing:[0,-1,0],cut:-.3}));let x=9+Math.floor(e("strands")*4),p=e("a0")*6.28;for(let g=0;g<x;g++){let y=p+g/x*6.28+(e("sa",g)-.5)*.3,_=Math.cos(y),b=Math.sin(y),w=_*Rn[0]+b*Rn[1]>.3,S=c-i*r*.1,v=Math.min(S-.07,.3+e("sl",g)*.36),M=i*(.9+e("so",g)*.12),P=.058+e("sw",g)*.018,R=[[a+_*i*.7,S+.04,l+b*i*.7],[a+_*M,S-v*.45,l+b*M],[a+_*(M-.015),S-v,l+b*(M-.015)]],C=(L,B)=>Math.min(1,Nn.sway*(.35+.75*Math.max(0,Math.min(1,(S-B)/v))));n.with({color:w?m:f,pattern:Pe.none,ink:"crown",sway:C,edge:On.strand},()=>Fi(n,R,[P*.85,P,.008],{seg:4,normal:w?nt.shade:g%3===1?nt.mid:nt.lit}))}return u}function Eg(n,e){let t=3+(e("tiers")<.45?1:0),i=.95+e("h")*.3,r=.25+e("y0")*.05,s=r+i,o=Oo(s);Uo(n,e,[[0,0,0],[0,r+.14,0]],.055,o);let a=ei(ti(ti(re.leafDark,re.glass,.24),re.metal,.1),e("leaf"),.5),l=ti(a,re.metal,.22),c=(e("bx")-.5)*.12,u=(e("bz")-.5)*.12,d=p=>{let g=Math.max(0,(p-r)/i);return[c*g*g,u*g*g]},h=.86,f=0;for(let p=0;p<t;p++)f+=Math.pow(h,p)*(p===t-1?1:2/3);let m=i/f,x=r;for(let p=0;p<t;p++){let g=m*Math.pow(h,p),y=(.37-p/t*.25)*(.95+e("R",p)*.1),b=(7+Math.floor(e("lobes",p)*3))*3,w=e("tw",p)*6.28,S=[],v=[],M=[];for(let U=0;U<b;U++){let X=w+U/b*6.28,O=Math.floor(U/3),H=U%3===0,z=H?.83:.96+e("lr",p,O)*.08,K=H?x+.04:x-.015-e("ld",p,O)*.04,[ie,xe]=d(K),[Ne,j]=d(x+g*.5);S.push([ie+Math.cos(X)*y*z,K,xe+Math.sin(X)*y*z]),v.push([Ne+Math.cos(X)*y*.6,x+g*.5,j+Math.sin(X)*y*.6]);let ve=Math.cos(X)*Rn[0]+Math.sin(X)*Rn[1],fe=Math.max(0,Math.min(1,(ve-.05)/.5));M.push(Sm(fe*fe*(3-2*fe)))}let[P,R]=d(x+g),C=[P,x+g,R];n.with({color:a,pattern:Pe.leaves,ink:`skirt${p}`,sway:o,edge:On.evergreen},()=>{for(let U=0;U<b;U++){let X=(U+1)%b;n.tri(C,v[X],v[U],{normals:[M[U],M[X],M[U]]}),n.quad(v[U],v[X],S[X],S[U],{normals:[M[U],M[X],M[X],M[U]]})}});let[L,B]=d(x+.1),N=[L,x+.1,B];n.with({color:l,pattern:Pe.none,ink:`skirt${p}`,sway:o,edge:On.evergreen},()=>{for(let U=0;U<b;U++)n.tri(N,S[U],S[(U+1)%b],{normals:[nt.shade,nt.shade,nt.shade]})}),x+=g*2/3}return s}function Tg(n,e){n.with({color:re.stoneShade,pattern:Pe.stone,ink:"planter"},()=>{n.boxAt([0,0,0],[.5,.2,.5],{skip:["bottom","top"]}),n.boxAt([0,.2,0],[.5+.06,.05,.5+.06],{skip:["bottom"]})}),n.with({color:re.dirtDark,pattern:Pe.dirt,ink:"earth"},()=>n.quad([-.19,.2+.052,.19],[.19,.2+.052,.19],[.19,.2+.052,-.19],[-.19,.2+.052,-.19]));let r=.4+e("th")*.1,s=.31+e("R")*.04,o=e("double")<.3,a=.2+r+s*.8,l=o?a+s*1.55:a+s,c=Oo(l);Uo(n,e,[[0,.2,0],[0,a,0]],.04,c);let u=ei(re.leafDark,e("leaf"),.6),d=(h,f)=>{n.with({color:u,pattern:Pe.none,ink:"crown",sway:c,edge:On.evergreen},()=>Kt(n,0,h,0,f,f*.94,f,{seg:f>.2?16:12,rings:f>.2?8:6,normal:nt.lit,facing:[0,1,0],cut:-.8})),n.with({color:ti(u,re.leafDark,Nn.shadeMix),pattern:Pe.leaves,ink:"crown",sway:c,edge:On.evergreen},()=>Kt(n,Rn[0]*f*.14,h-f*.48,Rn[1]*f*.14,f*.88,f*.64,f*.88,{seg:14,rings:6,normal:nt.shade,facing:[0,-1,0],cut:-.25}))};return d(a,s),o&&d(a+s*1.12,s*.52),l}var yg=[re.red,re.yellow,re.pink,re.brick];function Ag(n,e){let t=Math.floor(e("fruit")*yg.length);return wu(n,e,{...NS,fruit:yg[t],fruitCount:t===2?9:7})}function Rg(n,e){let t=wu(n,e,{tall:1.35,size:1.08,color:ei(ti(re.leaf,re.leafDark,.45),e("leaf"))}),i=2+Math.floor(e("under")*2);for(let r=0;r<i;r++){let s=e("ua",r)*6.28,o=.2+e("ud",r)*.16,a=Math.cos(s)*o,l=Math.sin(s)*o,c=.09+e("us",r)*.05;n.with({color:ei(re.leafDark,e("uc",r),.8),pattern:Pe.leaves,ink:"under"},()=>Ro(n,a,0,l,c*1.3,c,c*1.3,{seg:6,rings:2,normal:r%2?nt.mid:nt.shade,twist:s}))}if(e("toadstool")<.6){let r=e("ma")*6.28,s=Math.cos(r)*.17,o=Math.sin(r)*.17;n.with({color:re.white,ink:"toadstool"},()=>Fi(n,[[s,0,o],[s,.06,o]],.018,{seg:4})),n.with({color:re.red,ink:"toadstool"},()=>Ro(n,s,.055,o,.05,.04,.05,{seg:6,rings:2}))}return n.with({color:re.leafDark,ink:"under"},()=>Ps(n,-.2,0,.14,.14,(...r)=>e("tuft",...r))),t}function Cg(n,e,t,i){if(e("what")<.6){Kf(n,(...r)=>e("bush",...r),.8+e("size")*.3,t,i,"companion");return}n.with({color:re.leafDark,ink:"companion"},()=>Ps(n,t,0,i,.13,(...r)=>e("tuft",...r),4)),n.with({color:Su[Math.floor(e("fc")*Su.length)],ink:"companion"},()=>{for(let r=0;r<3;r++)su(n,t+(e("fx",r)-.5)*.2,.012,i+(e("fz",r)-.5)*.2,.03)})}function FS(n){return n<Nn.mixRound?"round-tree":n<Nn.mixRound+Nn.mixCypress?"cypress":"bush"}var $f={palm:Sg,willow:wg,pine:Eg,"planter-tree":Tg,"fruit-tree":Ag,"grove-tree":Rg,"round-tree":(n,e)=>wu(n,e),cypress:_g,bush:Mg},uP=Object.keys($f);function Jf(n,e,t,i=!1){let r=fr(t);if($f[e](n,r),i){let s=r("companion-at")*6.28;Cg(n,(...o)=>r("companion",...o),Math.cos(s)*.3,Math.sin(s)*.3)}}function kS(n,e){return e!==void 0&&e in $f?e:FS(fr(n)("species"))}function OS(n,e){let t=fr(n),i=e==="planter-tree"?0:Nn.jitter;return{jx:(t("jx")-.5)*2*i,jz:(t("jz")-.5)*2*i,scale:Nn.scale*(e==="planter-tree"?1:.92+t("scale")*.18)}}var hP=Ef({kind:"tree",build(n,e){let t={},i=new an({ink:n.id}),r=e.roles.get(n.id)?.role;for(let s of n.cells){let o=fr(n.seed),a=kS(n.seed,r),{jx:l,jz:c,scale:u}=OS(n.seed,a),d=a==="round-tree"||a==="cypress";i.at(_t(dt(Zi(s)+.5+l,ar(s)*.8,Ki(s)+.5+c),lr(u)),()=>Jf(i,a,n.seed,d&&o("companion?")<Nn.companion))}return{mesh:i.build(),anchors:t}}});var $e="#253044",Qt="#fff0cc",ui="#f35b40",Si="#ffb52d",Eu="#218d93",Tu=1.6,Ce=(n,e,t,i=0,r=1)=>_t(dt(n,e,t),_i(i),lr(r)),Nt=class extends an{screen(e,[t,i,r],s,o){let a=t-s/2,l=t+s/2;this.with({pattern:Pe.display,edge:e,ink:"display"},()=>this.quad([a,i,r],[l,i,r],[l,i+o,r],[a,i+o,r],{colors:[0,16711680,16776960,65280]}))}block(e,t,i,r=Pe.none){this.with({color:e,pattern:r,ink:e},()=>this.boxAt(t,i))}slab(e,t,i,r,s,o=.3,a=Pe.none){this.with({color:e,pattern:a,ink:e},()=>this.at(dt(...t),()=>this.extrude(Af(-i/2,-s/2,i/2,s/2,o),0,r)))}rod(e,t,i,r=.06){this.with({color:e,ink:e},()=>Fi(this,[t,i],r))}disc(e,t,i,r,s=!0){this.with({color:e,ink:e},()=>this.at(_t(dt(...t),In(s?Math.PI/2:0)),()=>this.lathe([[i,0],[i,r]],{segments:20,capTop:!0,capBottom:!0})))}halo(e){this.with({color:"#ffcb55",pattern:Rs},()=>Co(this,0,0,0,e))}plant(e,t,i,r,s){this.at(Ce(t,i,r,t*r,s),()=>Jf(this,e,Math.round(t*131+r*37+4e3)))}};function Pg(n,e,t,i,r){let s=[];t((o,a=0,l)=>{let c=new Nt;return s.push({model:c,start:Fs(r,o),pivot:a,duration:l}),c},(o,a,l,c=0)=>{let{start:u,pivot:d,duration:h}=s[s.length-1];i.add(n.spawnMesh(o.build(),e),{base:e,start:u+c,pivot:d,duration:h,motion:a,opacity:l})});for(let{model:o,start:a,pivot:l,duration:c}of s){let u=o.build();u.position.length&&i.add(n.spawnMesh(u,e),{start:a,pivot:l,duration:c})}}var jf=["film","mumbai","bangalore","sydney"],Au=[9.6,9.25,8.59,8.31],Ru=[[12.5,37.5,-.19],[10.5,14.5,.21],[31.5,10.5,-.38],[37.5,32.5,.13]],Bo=[[-1,6],[-3,-5],[2,-6],[5,3]],Ji=Ru.map(([n,e,t],i)=>[n+Bo[i][0],e+Bo[i][1],t]),pr=229;function Cu(n){let[e,t,i]=Ji[n];return Ce(e,Tu+(n===2?.8:0)+(n===0?.49:.13),t,i,.88)}function Ig(n,e){Wf.forEach(([t,i,r,s],o)=>{let a=new Nt,l=s==="stacks",c=Array.from({length:14},(u,d)=>{let h=d*Math.PI/7,f=r*(.94+.11*Math.sin(3*h+o)+.05*Math.sin(6*h));return[f*Math.cos(h),f*.81*Math.sin(h)]});if(a.with({ink:"sand",color:l?"#bca88f":"#f4d398",pattern:Pe.sand},()=>a.extrude(c,-.23,.29)),s==="pine"||s==="palm"||s==="beacon")if(a.disc("#9abb65",[0,.27,0],r*.69,.2,!1),a.plant("bush",.56,.47,.23,1.23),s==="beacon"){for(let u=0;u<4;u++)a.disc(u%2?ui:Qt,[0,.47+.68*u,0],.79-u*.08,.68,!1);a.disc($e,[0,3.19,0],.83,.16,!1),a.disc(Si,[0,3.35,0],.48,.7,!1),a.with({color:ui,ink:ui},()=>a.lathe([[.73,4.05],[.07,4.61]],{segments:10,capBottom:!0}))}else a.plant(s,0,.47,0,2.5);else s==="pool"?a.disc("#54bfbd",[0,.29,0],.85,.04,!1):s==="driftwood"&&(a.rod("#99613b",[-1,.39,.23],[.86,.39,-.25],.14),a.rod("#99613b",[0,.39,0],[.35,.65,.37],.08));for(let u=0;u<5;u++){let d=u*2.4+o,h=l?.65-u*.07:.22+u*.05,f=r*(l?.45:.87);a.with({color:u%2?"#a39487":"#c8af96",ink:"stone"},()=>Kt(a,f*Math.cos(d),.25,.79*f*Math.sin(d),h,l?h*(2.3+Math.sin(o+u)):h,h))}e.add(n.spawnMesh(a.build(),Ce(t,.4,i,o)),{start:vg(o),duration:.32})})}function Lg(n){let e=fr(pr),t=Array.from({length:12},(i,r)=>{let s=Array.from({length:8},(o,a)=>n.stage.spawn({actor:"cloud",params:{look:a}},dt(0,0,0)));return(o,a,l)=>{let c=r*Math.PI/6+.12+o*(.003+6e-4*(r%4)),u=Ns((l-r%5*.1)/2.7),d=Xf(Math.PI/2-c)*(.28+.72*u)+1.6+r%3*1.4,h=.72-.61*Math.max(0,Math.cos(c-a))**3;s.forEach((f,m)=>{let x=Math.sin(m*Math.PI/7);f.setParams(h*(1.55-.55*u),m,1),f.setMatrix(Ce(24+Math.sin(c)*d+m*.85-3,2+r%4*1.6+x*1.35,24+Math.cos(c)*d+e(r,m)*1.6,0,1.85+x*2.05))})}});return(i,r)=>{let s=n.getCamera().yaw*Math.PI/180;for(let o of t)o(i,s,r)}}var Dg=Symbol("computing");function Ng(n){let e=new Map,t=null,i={world:n.world,terrain:n.terrain,seed:n.world.seed,kinds:n.kinds,structures:n.structures,structureAt:n.structureAt,floorAt:n.floorAt,edgeAt:n.edgeAt,supports:n.supports,get shape(){if(!t)throw new Error("facts.shape was read during the shape stage. Facts that use roles, features or sockets are only available to decoration, urban and life rules; shape-stage rules read ctx.plan.");return t},get shapeReady(){return t!==null},get(r){let s=e.get(r);if(s===Dg)throw new Error(`fact '${r.factName}' depends on itself`);if(s!==void 0||e.has(r))return s;e.set(r,Dg);try{let o=r.compute(i);return e.set(r,o),o}catch(o){throw e.delete(r),o}},attachShape(r){t=r}};return i}function Fg(n){let e=new Uint8Array(2304);return Ru.forEach(([t,i,r],s)=>{if(!(n!==void 0&&n!==s))for(let o=0;o<48;o++)for(let a=0;a<48;a++){let l=a+.5-t,c=o+.5-i,u=Math.atan2(c,l),d=Math.hypot(l,c),h=Au[s]+.55*Math.cos(3*u+s*2)+.44*Math.sin(5*u+s)+.29*Math.cos(8*u+s*3),f=l*Math.sin(r)+c*Math.cos(r),m=s===0?Math.min(h-d,8.85-c,(11.65-l-.9*c)/1.35):h-d,x=m<0?0:m<1.25?1:s!==1&&f<-4.2&&m>1.8?s===0&&f<-5.6?4:3:2,p=tn(a,o);e[p]=Math.max(e[p],x+(s===2&&m>1.85?1:0))}}),e}function US(n){for(let e of[-1,1])n.block($e,[e,0,0],[.12,.64,.7]),n.block($e,[e,.55,-.32],[.12,.76,.11]);for(let e=0;e<3;e++)n.block("#c47945",[0,.62,-.28+e*.28],[2.7,.12,.24]);for(let e=0;e<2;e++)n.block("#d79050",[0,.87+e*.25,-.32],[2.7,.21,.11])}function kg(n,e){let t=Fg(),i={world:{version:1,seed:pr,nextSeq:1,blocks:new Map,floors:new Map,edges:new Map},terrain:Zf(pr,t),kinds:new Map,structures:new Map,structureAt:new Map,floorAt:new Map,edgeAt:new Map,supports:[]},r=Ng(i),s={...i,facts:r,roles:new Map,tags:new Map,features:[],featuresByStructure:new Map,sockets:[],socketsByOwner:new Map,claims:new Map,trace:[],hash:pr};r.attachShape(s),n.setTown(s,null);let o=Ji.map((u,d)=>({...s,terrain:Zf(pr,Fg(d))})),a=o.map(ig);n.stage.spawnMesh(mg((u,d,h)=>a[h](u-Bo[h][0],d-Bo[h][1]),Ji),dt(0,0,0)),Ig(n.stage,e);let l=fr(pr),c=(u,d)=>.8*t[tn(Math.floor(u),Math.floor(d))];return Ru.forEach(([u,d,h],f)=>{let[m,x]=Bo[f],p=dt(m,0,x),g=o[f],y=ng(g,0,0,48,48);if(e.add(n.stage.spawnMesh(y,p),{start:_u(f),duration:.56}),f===1)return;let _=f===0?1.18:1,b=Ce(u,0,d,h),w=new Nt,S=f===3?8.65:7,v=(P,R=Tu)=>{e.add(n.stage.spawnMesh(w.build(),p),{start:Fs(f,P),pivot:R}),w=new Nt};function M(P,R){let[C,,L]=Kc(b,[P,0,R]);return Ce(C,c(C,L),L,h)}for(let[P,R]of[[-4.7,2.7],[4.7,2.9],[4.6,-3.4]])e.add(n.stage.spawn({prop:"lamp"},_t(p,M(P*_,R*_),Ce(0,0,0,0,2.15))),{start:Fs(f,S+.2*P/5)});if(f!==2&&w.at(_t(M(4.85*_,.55),Ce(0,0,0,-1.45,.85)),()=>US(w)),f!==3)for(let P=0;P<6;P++)w.at(M(.46*Math.sin(P*.7),3.2*_+P*.61),()=>w.slab(P%2?"#dbc496":"#f5deb6",[0,-.03,0],1.42,.09,.56,.14));w.at(M(-5.14*_,-1.2),()=>{for(let P=0;P<3;P++)w.at(Ce(0,P===2?.87:0,P===2?.42:P,.08*P),()=>{w.block("#b87944",[0,0,0],[.96,.85,.87]);for(let R of[-.36,.36])w.block("#f4b673",[R,0,0],[.1,.89,.93]);for(let R of[.05,.7])w.block("#79472d",[0,R,0],[1,.08,.91])})}),v(S);for(let P=0;P<16;P++){if(f!==0&&P%2===1)continue;let R=Math.PI+(P+l(f,P)*.65)*Math.PI/16,C=Math.cos(R)*6.1*_,L=Math.sin(R)*5.64*_,B=new Nt,N=1.95+l(f,P,12)*1.6;B.plant(f===2?"palm":P%3===0?"pine":P%3===1?"round-tree":"cypress",0,0,0,N),B.plant("bush",.45,0,.33,1.56),e.add(n.stage.spawnMesh(B.build(),_t(p,M(C,L))),{start:Fs(f,S+.26)+P*.012,duration:.38})}for(let P of[-1,1])for(let R=0;R<9;R++){let C=P*(2.83+R*.32),L=5.14-R*.22;f===3&&C<0&&C>-3.14||w.at(M(C*_,L*_),()=>w.plant("bush",0,0,0,.84+.64*l(f,R,91)))}for(let P=0;P<135;P++){let R=P*2.4+f,C=(4.9+l(f,P)*4.7)*_,L=u+C*Math.cos(R),B=d+C*Math.sin(R),N=c(L,B),U=Math.cos(R+h)*C,X=Math.sin(R+h)*C;if(N!==0)if(N===.8){let O=.13+.41*l(f,P,3);w.with({color:P%2?"#a8998a":"#c9b49a",ink:"shore"},()=>Kt(w,L,N-.07,B,O,O*.77,O*.86))}else if(X<-4.15*_||Math.abs(U)>5.55*_)if(P<13&&(X<0||f===0)){let O=f===2?"palm":P%4===0?"pine":P%3===0?"cypress":P%2?"fruit-tree":"round-tree";w.plant(O,L,N,B,1.6+l(f,P,5)*1.65)}else P%3===0?w.plant("bush",L,N,B,.95+l(f,P,9)*.65):Ps(w,L,N,B,.2+l(f,P)*.26,l);else Math.abs(U)>1.55&&X>4.7&&f!==3&&Ps(w,L,N,B,.21,l)}v(S+.58,.8)}),Lg(n)}var Og=(n,e)=>{let t=n(2,-.56);for(let l=0;l<19;l++){t.block(["#c38857","#dda56e","#d39962"][l%3],[0,-.18,-4.14+l*.46],[11.32,.18,.448]);for(let c of[-1,1])t.disc($e,[c*5.4,0,-4.14+l*.46],.035,.013,!1)}for(let l=-2;l<=2;l++)t.block("#75432c",[l*2.55,-.61,0],[.36,.44,8.65]);for(let l=0;l<2;l++)t.block("#c28b57",[0,-.29-l*.17,4.58+l*.39],[2.69,.17,.41]);t=n(6.9);for(let l of[-2.4,4.02])t.at(Ce(l,0,3.34,l<0?.12:-.43),()=>{t.block("#354355",[0,0,0],[1.92,.85,1.09]),t.block($e,[0,.62,0],[1.99,.23,1.13]);for(let c of[-1,1])t.block("#aea89b",[c*.74,0,0],[.11,.89,1.15]),t.block(Si,[c*.43,.49,.58],[.16,.25,.06]);l<0&&t.block($e,[0,.84,0],[.58,.12,.2])});for(let l=0;l<3;l++)for(let c=0;c<24;c++){let u=d=>[1.82+(.52+l*.11)*Math.cos(d),.05,3.44+(.36+l*.075)*Math.sin(d)];t.rod($e,u(c*Math.PI/12),u((c+1)*Math.PI/12),.039)}t.rod($e,[2.3,.04,3.09],[3.15,.04,1.8],.04),t.rod($e,[3.15,.04,1.8],[4.48,.04,-.92],.04);function i(l,c,u){for(let d=0;d<3;d++)t.rod($e,[l,c*.72,u],[l+Math.cos(d*2.094),0,u+Math.sin(d*2.094)],.09);t.rod($e,[l,c*.65,u],[l,c,u],.13)}t=n(4.5),i(-4.62,5.25,-3.12),t.at(Ce(-4.62,5.25,-3.12,.46),()=>{t.block($e,[0,-.87,0],[1.81,1.88,.76]),t.block(Qt,[0,-.75,.38],[1.55,1.64,.07])}),t=n(5.2);let r=[4.48,6.85,-3.24];i(...r),t.rod($e,[5.5,6.55,-3.85],r,.085),t.rod($e,r,[.6,7.96,-.56],.075),t.disc(Si,r,.16,.14),t.rod($e,[.6,7.96,-.56],[.6,7.49,-.56],.045),t.rod("#525566",[.1,7.67,-.56],[1.07,7.31,-.56],.19),t=n(3.5),t.block($e,[-1.84,2.54,1],[.36,1.39,1.56]),t.block("#385664",[-2.04,2.76,1],[.07,.92,1.12]),t.block($e,[-2.02,3.88,1],[.72,.09,1.62]),i(.5,2.6,1),t.block($e,[.5,2.5,1],[2.5,1.35,1.2]),t.screen(ai.film,[.45,2.59,1.62],1.57,1.18),t.rod($e,[-.7,3.2,1],[-1.6,3.2,1],.5),t.rod(Si,[-1.4,3.2,1],[-1.56,3.2,1],.56);for(let l of[-.28,1.25]){let c=new Nt;c.disc($e,[0,0,0],.82,.62),c.disc("#a7adb1",[0,0,.62],.69,.05);for(let u=0;u<5;u++)c.disc($e,[Math.cos(u*1.257)*.43,Math.sin(u*1.257)*.43,.68],.17,.04);c.disc(Si,[0,0,.68],.1,.05),e(c,u=>_t(dt(l,4.38,.8),Qn(u*.45)))}t=n(3),t.at(Ce(-4.16,0,1.5,.39),()=>{for(let l of[-1,1]){t.rod("#a45a33",[-l,.05,.7],[l,1.45,-.7],.09);for(let c of[-1,1])t.rod("#a45a33",[l*.92,0,c*.8],[l*.92,1.5,-c*.8],.1);t.block($e,[l*.92,1.4,-.66],[.14,1.7,.16]),t.block($e,[l*.92,1.95,0],[.2,.14,1.6])}t.block(ui,[0,1.37,0],[2,.16,1.55]),t.block(ui,[0,2.27,-.65],[2,.87,.15]),t.disc(Qt,[0,2.7,-.56],.21,.04)}),t=n(4.9),i(4.48,5.28,-.92),t.at(Ce(4.48,5.28,-.92,-.46),()=>t.block($e,[0,-1,0],[2.15,2.2,.85]));let s=new Nt;s.block("#ffe294",[0,-.96,.42],[1.95,2,.12]),s.block("#fff9d6",[0,-.83,.54],[1.72,1.74,.05]),e(s,()=>Ce(4.48,5.28,-.92,-.46));let o=new Nt;o.halo(1.65),e(o,()=>Ce(4.19,5.28,-.36),l=>.22+.15*Math.cos(l*2)),t=n(5.9),t.at(Ce(-2.32,.62,-3.19,-.2,.6),()=>{t.rod($e,[0,-1.04,0],[0,3,0],.11),t.block($e,[0,2,0],[3.35,2.3,.22]);for(let l of[2.4,2.85,3.25])t.block(Qt,[0,l,.13],[2.8,.08,.04]);for(let l of[0,.29])t.at(_t(dt(-1.65,3.9,0),Qn(l)),()=>{t.block($e,[1.65,0,0],[3.35,.42,.25]);for(let c=0;c<5;c++)t.at(_t(dt(.27+c*.65,.02,.13),Qn(-.4)),()=>t.block(Qt,[0,0,0],[.33,.44,.04]))})});let a=Ce(4.02,0,3.34,-.43);t=n(7.1,.85),t.at(a,()=>{t.block($e,[0,.85,0],[1.05,.13,.57]),t.block($e,[0,.94,0],[.19,.64,.22]),t.block($e,[0,1.56,0],[2.86,2.2,.2]),t.screen(ai.film,[0,1.68,.12],2.61,1.96),t.disc(ui,[1.2,1.62,.12],.045,.03)}),t=n(7.42,3.76),t.at(a,()=>{t.block($e,[.84,3.74,0],[.22,.24,.11]),t.at(_t(dt(.84,4.24,0),In(Math.PI/2)),()=>{t.slab($e,[0,-.08,0],1.46,.16,1,.23),t.slab("#ff0000",[0,.08,0],1.36,.045,.9,.19)}),t.with({color:"#ffffff"},()=>t.tri([.67,4,.14],[1.12,4.24,.14],[.67,4.48,.14]))})};var Wg="#D4B07A",mr="#C69D63",Pu="#754C32",ks="#F2D299",wi="#EDE2CC",os="#D8C7A8",ed="#B9533B",Xg="#81392D",qg="#39434B";function td(n,e,t,i,r){n.with({color:e,ink:e},()=>n.at(In(-Math.PI/2),()=>n.extrude(t,-r,-i)))}function nd(n,e,t=0){return Array.from({length:11},(i,r)=>{let s=r*Math.PI/10;return[n*Math.cos(s),e+n*(Math.sin(s)+t*(1-Math.abs(Math.cos(s))))]})}function Za(n,e,t){td(n,qg,[[e,0],...nd(e,t),[-e,0]],-.02,.025),n.block(os,[0,t*.65,.03],[2*e,.047,.05]),n.block(wi,[0,-.03,.035],[2*e+.09,.065,.12])}function Ug(n,e,t,i,r,s){let o=nd(r,s,.38);for(let a of[-1,1]){let l=e/2-r;n.block(Wg,[a*(r+l/2),0,0],[l,i,t]),n.block(mr,[a*(r+l/2),0,0],[l+.045,.23,t+.14]),n.at(Ce(0,0,0,a>0?0:Math.PI),()=>{let c=t/2;td(n,ks,[...nd(r+.09,s,.38),...o.slice().reverse()],c,c+.085);for(let u of[-1,1])n.block(ks,[u*(r+.045),0,c+.04],[.09,s,.085]),n.block(Pu,[u*(r+.12),.2,c+.02],[.04,s-.2,.055])})}td(n,mr,[...o,[-r,i],[r,i]],-t/2,t/2);for(let a of[-1,1])n.block(Pu,[a*r,0,0],[.028,s,t-.07]);for(let[a,l,c,u]of[[0,.085,.12,Pu],[.085,.12,.24,ks],[.205,.38,0,mr],[.585,.09,.14,ks]])n.block(u,[0,i+a,0],[e+c,l,t+c]);for(let a of[-1,1])for(let l=0;l<Math.floor(e/.21);l++)n.block(mr,[(l-(Math.floor(e/.21)-1)/2)*.21,i-.14,a*(t/2+.04)],[.1,.14,.12])}function BS(n){Ug(n,2.94,2.56,3.12,1.03,1.38);for(let e of[-1,1]){n.at(Ce(e*2.34,0,0),()=>Ug(n,1.74,2.03,2.4,.36,.89)),n.block(mr,[e*3.22,.27,0],[.09,1.88,1.55]),n.at(Ce(e*3.27,.38,0,e*Math.PI/2),()=>Za(n,.41,.96)),n.block(ks,[0,3.4,e*1.29],[2.26,.24,.045]);for(let t=-5;t<=5;t++)n.block(Wg,[t*.2,3.79,e*1.24],[.12,.12,.13]);for(let t of[-1.26,1.26])n.at(Ce(e*1.42,0,t),()=>{n.with({ink:"minaret",color:mr},()=>n.lathe([[.26,0],[.26,.37],[.19,.54],[.19,3.73],[.25,3.85],[.2,4.21],[.24,4.28],[.15,4.48],[0,4.71]],{segments:8,smooth:!1}));for(let i of[.39,2.5,3.14,3.79,4.22])n.disc(ks,[0,i,0],.255,.085,!1);for(let i=0;i<8;i++)n.at(Ce(0,0,0,i*Math.PI/4),()=>n.block(Pu,[0,3.93,.22],[.065,.22,.032]))})}}function Bg(n,e,t){let i=e*t;n.block(os,[0,0,-.77],[i,4.55,1.54]);for(let r=0;r<4;r++){let s=r*1.09;n.block(wi,[0,s+1.035,0],[i,.095,.26]);for(let o=0;o<e;o++){let a=(o-(e-1)/2)*t;if(n.at(Ce(a,s+.12,0),()=>Za(n,r?.192:.253,r?.56:.62)),r>0){n.block("#b59876",[a,s+.04,.11],[t*.78,.085,.26]),n.block(wi,[a,s+.28,.215],[t*.76,.07,.06]);for(let l of[-1,1])n.block(wi,[a+l*.21,s+.12,.21],[.055,.17,.065])}}}for(let r=0;r<=e;r++){let s=(r-e/2)*t;n.block(wi,[s,0,.041],[r%3?.07:.14,4.52,.14]),r%3===0&&n.block("#c88766",[s,.31,.12],[.061,3.84,.05])}n.block(wi,[0,4.45,-.77],[i+.12,.17,1.84])}function zg(n,e){let t=[[e/2,.92,0],[e/2-.34,.48,.59],[e/2-.52,.12,.78]];for(let i of[-1,1])for(let r=1;r<t.length;r++){let[s,o,a]=t[r-1],[l,c,u]=t[r];n.at(Ce(0,0,0,i===1?0:Math.PI),()=>{n.with({color:r===1?ed:"#cd7052",ink:"roof"},()=>{n.quad([-s,a,o],[s,a,o],[l,u,c],[-l,u,c]),n.quad([s,a,o],[s,a,-o],[l,u,-c],[l,u,c])})})}n.block(Xg,[0,.77,0],[e-1,.07,.25])}function Yg(n){let e=[[.95,0],[1.08,.25],[1.1,.52],[1,.93],[.77,1.32],[.36,1.65],[.14,1.79]];n.disc(wi,[0,-.09,0],1.09,.15,!1),n.with({color:ed,ink:"dome"},()=>n.lathe(e,{segments:16,smooth:!1,capTop:!0}));for(let t=0;t<8;t++)n.at(Ce(0,0,0,t*Math.PI/4),()=>{for(let i=1;i<e.length;i++)n.rod(Xg,[...e[i-1],0],[...e[i],0],.028)});n.disc(ks,[0,1.72,0],.19,.25,!1),n.disc(ed,[0,1.96,0],.16,.13,!1),n.disc("#dfaa54",[0,2.08,0],.04,.39,!1)}function zS(n){for(let e of[-1,1])n.at(Ce(0,0,e*2.22,e>0?0:Math.PI),()=>Bg(n,14,.73)),n.at(Ce(e*5.11,0,0,e*Math.PI/2),()=>Bg(n,6,.74));n.block(wi,[0,0,1.5],[2.05,5.56,2.08]);for(let e=0;e<4;e++)n.at(Ce(0,0,1.5,e*Math.PI/2),()=>{for(let t of[-1,0,1])n.at(Ce(.55*t,4.68,1.05),()=>Za(n,.18,.49))});for(let e=0;e<3;e++)for(let t of[-1,1])n.at(Ce(.51*t,1.26+e*1.08,2.55),()=>Za(n,.27,.57));n.at(Ce(0,.05,2.55),()=>Za(n,.5,.61));for(let e of[1.22,2.3,3.38,4.46])n.block(mr,[0,e-.09,2.59],[2.12,.085,.22]),n.block(wi,[0,e,2.64],[2.17,.08,.25]);for(let e of[-.96,.96])n.block(os,[e,0,2.6],[.11,5.54,.15]);n.block(os,[0,5.53,1.5],[2.25,.15,2.25])}function VS(n){for(let e of[-1,1]){n.at(Ce(0,0,e*1.45),()=>zg(n,10.45)),n.at(Ce(e*4.34,0,0,Math.PI/2),()=>zg(n,4.55));for(let t of[-1,1])n.at(Ce(e*4.89,0,t*2.02),()=>{n.disc(wi,[0,-.37,0],.49,1.04,!1),n.disc(mr,[0,.59,0],.54,.12,!1),n.at(Ce(0,.72,0,0,.43),()=>Yg(n))})}}function HS(n,e,t,i){let r=e*.55,s=i?.65:.08;n.slab("#b8b1a2",[0,-1.38,0],t,r+1.38,1.5,s);for(let o=0;o<e;o++)n.slab("#5e686b",[0,.12+o*.55,0],t+.025,.32,1.53,s),n.slab("#ddd3bf",[0,.44+o*.55,0],t+.1,.1,1.61,s);for(let o of[-1,1]){if(!i)for(let a=-2;a<=2;a++)n.block("#cdc2ac",[a*t*.19,0,o*.78],[.065,r,.06]);i||n.block("#d4cbbb",[o*t/2,0,0],[.08,r,.32])}n.block("#c6bca8",[0,r,0],[t*.87,.35,1.28]),n.block("#e1d8c6",[0,r+.35,0],[t*.56,.32,.89]),e>12&&n.rod("#8c8577",[0,r+.67,0],[0,r+1.47,0],.044)}var Vg=_i(-1.13),zo=.865,GS=1.17,Qf=-1.08,Ka=.068,Hg=32,Gg=new vs([[0,2.92],[3.9,2.68],[5.36,2.05],[6,.45],[6,-2.37],[5.35,-3.88],[3.9,-4.43],[0,-4.54],[-3.9,-4.43],[-5.35,-3.88],[-6,-2.37],[-6,.45],[-5.36,2.05],[-3.9,2.68]].map(([n,e])=>new V(n*1.065,Ka,e*1.085)),!0);function id(n){let e=Gg.getPointAt(n),t=Gg.getTangentAt(n);return{x:e.x,z:e.z,yaw:Math.atan2(-t.z,t.x),edge:i=>[e.x-i*t.z,Ka,e.z+i*t.x]}}function WS(n){n.slab(os,[0,-1.45,-.75],18.14,1.45,10.56,1.93,Pe.paving),n.slab("#c5ad8b",[0,-1.46,-4.1],17.76,1.42,9.16,2.56),n.slab("#dbc7a6",[0,-1.45,6.96],9.51,1.47,5.5,.42,Pe.stone),n.slab(os,[0,.02,6.96],9.62,.12,5.56,.45,Pe.paving);for(let t=0;t<5;t++)n.block(os,[0,-.11-t*.24,9.87+t*.24],[3.94,.25,.27]);for(let t of[-1,1])for(let i=0;i<4;i++)n.disc(mr,[t*(2.32+i*.56),.14,9.54],.08,.28,!1);let e=112;for(let t=0;t<e;t++){let i=id(t/e),r=id((t+1)/e);n.with({color:"#474750",ink:"road"},()=>n.quad(i.edge(.76),r.edge(.76),r.edge(-.76),i.edge(-.76)));for(let s of[-1,1]){let o=i.edge(s*.76),a=r.edge(s*.76),l=[o[0],0,o[2]],c=[a[0],0,a[2]];n.with({color:os,ink:"kerb"},()=>s>0?n.quad(l,c,a,o):n.quad(c,l,o,a))}t%3===0&&n.at(Ce(i.x,Ka+.003,i.z,i.yaw),()=>n.block(wi,[0,0,.64],[.38,.012,.043]))}}function XS(n,e){let t="#292935";for(let i of[-1.05,1.05])n.block(qg,[i,0,0],[.14,1.36,.16]),n.block(mr,[i,0,0],[.39,.16,.4]),n.rod(t,[i,.55,0],[i,1.43,-.36],.055);n.block(t,[0,1.12,0],[4.16,2.43,.22]),n.block(wi,[0,1.21,.12],[3.98,2.25,.045]),n.screen(e<0?ai.manthan:ai.tiger,[0,1.26,.16],3.87,2.15),n.block(t,[0,1.03,0],[4.27,.11,.47]);for(let i of[-1.05,1.05])n.block(t,[i,1.12,-.22],[.11,2.38,.24])}function qS(n,e){let t="#22212a",i="#ffc126";n.slab(t,[0,.13,0],1.61,.36,.72,.12),n.slab(i,[-.06,.49,0],1.03,.36,.67,.12),n.slab(i,[-.06,.85,0],.96,.055,.68,.1),n.block(t,[0,.9,0],[.2,.09,.23]);for(let r of[-1,1]){n.block("#64828b",[r*.515-.06,.53,0],[.024,.25,.49]),n.block(wi,[r*.81,.19,0],[.045,.06,.61]),n.block("#ffefad",[.8,.32,r*.23],[.045,.1,.11]);for(let s of[-1,1])n.block("#516978",[s*.224-.06,.54,r*.335],[.37,.23,.018]),e.disc("#151520",[s*.5,.165,r*.35-.052],.165,.104),e.disc("#c0b6a5",[s*.5,.165,r*.35-.06],.079,.12)}}var Zg=(n,e)=>{function t(r,s,o,a,l,c=0,u=1,d=o){let h=n(r,d);h.at(Vg,()=>h.at(Ce(s,o,a,c,u),()=>l(h)))}t(1.85,0,0,0,WS,0,1,-1.45),[[-7.52,-2.67,1.46,10],[-5.04,-6.4,2.26,14],[-2.45,-6.56,1.67,10],[0,-6.83,1.77,9],[2.26,-6.61,1.58,11],[4.53,-6.25,1.98,9],[7.04,-4.64,1.47,11],[7.61,-1.81,1.28,6]].forEach(([r,s,o,a],l)=>t(2.1+l*.22,r*1.105,0,s*1.14,c=>HS(c,a,o,l%3===0),-r*.09,1,-1.38)),t(2.75,0,0,Qf,zS,0,zo),t(4.2,0,4.62*zo,Qf,VS,0,zo),t(4.96,0,5.68*zo,Qf+1.5*zo,Yg,0,zo),t(5.5,0,.14,7.38,BS,.1,GS);for(let r of[-1,1])t(6.2+r*.18,7.38*r,0,3.05,s=>XS(s,r),.27-r*.17),t(6.7+r*.14,7.91*r,0,-.12,s=>s.plant("palm",0,0,0,2.38),r),t(7.1+r*.14,4.39*r,.14,4.95,s=>s.plant("palm",0,0,0,1.52),r*1.7);for(let[r,s]of[.127,.49,.835].entries()){let l=function(c,u=0){let{x:d,z:h,yaw:f}=id((c/Hg+s)%1);return _t(Vg,Ce(d,Ka+u,h,f))};n(6.48+r*.3,Ka);let o=new Nt,a=new Nt;qS(o,a),e(a,c=>l(c)),e(o,c=>l(c,.015*Math.sin(2*Math.PI*(c*34/Hg+s))))}};var Kg=(n,e)=>{let t=n(2);t.slab("#ded9c9",[0,-.21,.66],10.1,.21,8.2,.97,Pe.paving),t=n(7);for(let i of[-1,1]){let r=i*3.23;t.slab(Qt,[r,0,3.85],2.87,.59,1.24,.51),t.slab("#477f69",[r,.59,3.85],2.62,.055,.99,.41);for(let s=-1;s<=1;s++)t.plant("bush",r+s*.78,.65,3.79,1.39);t.slab($e,[r,0,4.56],2,.42,.43,.12),t.slab("#c9905e",[r,.42,4.56],2.78,.21,.69,.28)}t=n(2.6);for(let i=0;i<3;i++){let r=-3.76+i*1.32,s=1.66+i*.7;t.block("#2c646c",[r,0,-2.36],[1.32,s,1.69]),t.block("#92d2d5",[r,.15,-1.5],[1.13,s-.38,.05],Pe.glass),t.block(Qt,[r,s,-2.36],[1.47,.24,1.92]),t.plant("bush",r,s+.24,-2.35,1.58)}t=n(4.3,4.74),t.slab(Qt,[.64,4.74,-1.16],3.12,.48,2.36,.54),t.slab("#83ad56",[.64,5.22,-1.16],2.94,.1,2.19,.46),t.plant("palm",-.04,5.32,-1.3,1.96),t.plant("bush",.54,5.32,-.68,1.54),t=n(2);for(let i=0;i<2;i++){let r=i*2.22,s=1+i*.36;t.slab("#237781",[s,r,-.6],5.1,2.25,4.1,.66);for(let o=-2;o<=2;o++)t.block("#87d8d2",[s+o*.92,r+.25,1.44],[.77,1.63,.08]);for(let o=-1;o<=1;o++)t.block("#87d8d2",[s+2.55,r+.25,-.6+o],[.08,1.63,.83]);for(let o=-2;o<=2;o++)t.block("#74bdbd",[s+o*.89,r+.25,-2.65],[.75,1.63,.07],Pe.glass);for(let o=-1;o<=1;o++)t.block("#74bdbd",[s-2.55,r+.25,-.6+o],[.07,1.63,.83],Pe.glass);t.slab(Qt,[s,r+2,-.6],5.7,.36,4.7,.8)}t=n(3.9,4.59),t.slab("#83ad56",[1.35,4.59,-.6],5,.15,4,.7),t.plant("palm",2.94,4.74,-.96,2.55);for(let i=0;i<4;i++)t.plant("bush",i-.25,4.71,.6,1.15);t=n(5.5),t.slab($e,[1,.02,2.32],3.1,.2,1.35),t.block(Qt,[1,.2,2.32],[.9,.94,.65]),t.slab(Qt,[1,1.14,2.32],3.1,.17,1.35),t.block($e,[1,1.32,2.12],[1.65,1,.12]),t.screen(ai.koolio,[1,1.4,2.21],1.49,.84),t.block($e,[1,1.31,2.6],[1.65,.07,.7]),t.block(Qt,[2.59,1.32,2.28],[.61,.17,.59]),t.block($e,[2.59,1.49,2.28],[.58,1.13,.12]),t.screen(ai.kiwi,[2.59,1.57,2.36],.5,.92);for(let i=0;i<4;i++)t.block(Qt,[.46+.33*i,1.44,2.67],[.26,.025,.16]);n(5.8);for(let i=0;i<2;i++){let r=new Nt,s=i?3.7:2.74,o=i?2.04:3.43;r.block($e,[0,0,0],[s+.24,o+.24,.22]),r.screen(i?ai.koolio:ai.kiwi,[0,.12,.13],s,o),e(r,a=>Ce(-3.68+i*1.39,1.75-i+.21*Math.sin(a+i),-.3+2.35*i,-.28+.18*Math.sin(a*.8+i),1-i*.14),void 0,i*.085)}};var YS="#fffaf0",$a="#ede4d4",ZS="#d2b49a",KS="#507383",Iu=-.69,rd=Ce(4.95,0,9.6,-.51);function sd(n,e,t,i,r,s,o,a,l){let c=[[e-r,t],[e+r,t]];for(let u=0;u<=14;u++){let d=Math.PI*u/14;c.push([e+r*Math.cos(d),i+s*Math.sin(d)])}n.with({color:l,ink:l},()=>n.extrude(c,o,o+a))}function $g(n,e,t,i,r,s,o){let a=new V(e,0,0),l=new V(0,t,i),c=new V(0,s,-r),u=l.clone().sub(a),d=c.clone().sub(a),h=u.clone().cross(d),f=a.clone().add(d.clone().cross(h).multiplyScalar(u.lengthSq()).add(h.clone().cross(u).multiplyScalar(d.lengthSq())).divideScalar(2*h.lengthSq()));f.addScaledVector(h.normalize(),f.distanceTo(a)*1.21);let m=f.distanceTo(a),x=new V(0,f.y,f.z),p=x.distanceTo(l),g=10;for(let y of[-1,1]){let _=function(b,w,S=!1){let v=b+w,M=l.clone().lerp(c,w/(v||1));return M.sub(x).setLength(p).add(x),v<g&&M.lerp(a,1-v/g).sub(f).setLength(m).add(f),[y*M.x,M.y-(S&&v>0?.052:0),M.z]};for(let b of[!1,!0])n.with({color:b?"#dacfc4":y===1?YS:"#fffdf9",ink:"shell"},()=>{let w=(S,v,M)=>y===(b?1:-1)?n.tri(S,v,M):n.tri(S,M,v);for(let S=0;S<g;S++)for(let v=0;v<g-S;v++){let M=_(S,v,b),P=_(S+1,v,b),R=_(S,v+1,b);w(M,P,R),S+v+1<g&&w(P,_(S+1,v+1,b),R)}});for(let b of[!1,!0]){let w=b&&o,S=(v,M)=>{let[P,R,C]=b?_(v,0):_(0,v),L=w?.54+.13*M:b?.14+.62*M:.62+.38*M;return[P*(1-(1-M)*.035*v/g),Math.max(0,R-.045)*M,C*L]};if(n.with({color:w?KS:b?"#ece4d6":"#dbd1c4",ink:w?"glazing":"soffit"},()=>{for(let v=0;v<g;v++){let M=S(v,1),P=S(v+1,1),R=S(v+1,0),C=S(v,0);if(y===1===b?(n.tri(M,P,R),v&&n.tri(M,R,C)):(n.tri(M,R,P),v&&n.tri(M,C,R)),b){let L=_(v,0,!0),B=_(v+1,0,!0);v?y===1?n.quad(L,B,P,M):n.quad(M,P,B,L):y===1?n.tri(L,B,P):n.tri(L,P,B)}}}),w){for(let v=2;v<=(y===1?g:g-2);v+=2)n.rod($a,S(v,0),S(v,1),.019);for(let v=0;v<g;v++)n.rod("#bad2d1",S(v,.55),S(v+1,.55),.014)}}n.with({color:$a,ink:"shell"},()=>{for(let b=0;b<g;b++){let w=(S,v,M,P)=>y===-1?n.quad(S,v,M,P):n.quad(P,M,v,S);if(!b){let S=_(0,0),v=(M,P)=>y===1?n.tri(S,P,M):n.tri(S,M,P);v(_(1,0,!0),_(1,0)),v(_(0,1),_(0,1,!0));continue}w(_(b,0),_(b,0,!0),_(b+1,0,!0),_(b+1,0)),w(_(0,b+1),_(0,b+1,!0),_(0,b,!0),_(0,b))}})}}function Jg(n){let e=n(9,-1.56);e.at(rd,()=>{sd(e,0,-3.51,2.37,3.38,1.26,-1.64,.39,ZS),sd(e,0,-3.46,2.36,3.33,1.22,-1.25,.11,$a),e.slab("#d8bda6",[-.3,-1.14,-.8],5.87,.39,4.96,.18),e.slab("#f3e6d4",[-.3,-.75,-.8],5.94,.06,5.06,.21);for(let[r,s,o]of[[.73,1.43,1.38],[-1.92,1.03,1.18]])for(let a=0;a<5;a++)sd(e,r,.64,s+.64-a*.136,o+.09-a*.037,.76-a*.045,-1.14+.09*a,.091,a%2?$a:"#f7e9d7")}),[{x:.73,z:1.43,w:1.32,yaw:.055,scale:1},{x:-1.92,z:1.03,w:1.11,yaw:-.065,scale:.83}].forEach(({x:r,z:s,w:o,yaw:a,scale:l},c)=>{let u=[[0,1.08,1.08,1.16,.73],[-1.02,2.36,1.03,1.53,.91],[-2.34,3.42,1.03,1.37,.88]];c||u.push([-3.43,1.96,.93,1.12,.72]),u.forEach(([d,h,f,m,x],p)=>{let g=n(9.75+p*.46+c*.22,Iu,.39);g.at(rd,()=>g.at(Ce(r,Iu,s,a),()=>g.at(Ce(0,0,d*l,p===3?Math.PI:0),()=>{$g(g,o,h*l,f*l,m*l,x*l,p===0||p===3)})))})});let i=n(Yf,Iu,.38);i.at(rd,()=>i.at(Ce(2.63,Iu,-2.05,-.28),()=>{i.slab($a,[0,-.45,0],1.38,.45,2.05,.34);for(let r of[-1,1])i.at(Ce(0,0,r*.26,r===1?0:Math.PI),()=>{$g(i,.6,r===1?.92:.67,.63,.55,.33,!0)})}))}function $S(n){let e="#fffdf6";for(let t of[0,.56])n.block(e,[t,.04,0],[.16,.85,.065]);n.block(e,[.28,0,0],[.56,.17,.065]),n.block(e,[1.12,0,0],[.16,.89,.065]),n.block(e,[1.12,.73,0],[.72,.16,.065]);for(let t of[0,.37,.73])n.block(e,[1.99,t,0],[.66,.16,.065]);n.block(e,[1.74,.42,0],[.16,.42,.065]),n.block(e,[2.24,.06,0],[.16,.38,.065])}var jg=n=>(e,t)=>{let i=e(2);i.slab("#dfcba9",[0,-.21,0],10.3,.21,7.25,.55,Pe.paving);let r="#754d37",s="#c69b68",o="#302f33";i.at(Ce(-.52,0,-1.18),()=>{for(let d=0;d<2;d++){let h=8.45-d*1.1,f=4.58-d*.82,m=d*1.25;i.block("#594339",[0,m,0],[h,1.23,f]);for(let x of[-1,1]){for(let p=-4;p<=4;p++)i.block(o,[p*.77,m+.36,x*f/2],[.57,.48,.06]);for(let p=-2;p<=2;p++)i.block(o,[x*h/2,m+.36,p*.69],[.06,.48,.42])}i.block(r,[0,m+.99,0],[h+.24,.29,f+.25])}i.block($e,[0,.01,2.35],[2.4,1.03,.21]);for(let d of[-1,0,1])i.block("#ac9373",[d*1.08,0,2.49],[.1,1.06,.09]);i.block("#ac9373",[0,1,2.56],[2.8,.21,1.03])}),i=e(3.6,2.5,.68),i.at(Ce(-.52,0,-1.18),()=>{i.block(o,[0,2.5,0],[5.85,9.5,2.86]);for(let d=0;d<13;d++){let h=2.5+d*.72;i.block("#ab784b",[0,h,0],[6.18,.32,3.22]),i.block(s,[0,h+.24,0],[6.37,.15,3.39]);for(let f of[-1,1]){for(let m=-5;m<=5;m++)i.block("#896044",[m*.53,h+.39,1.44*f],[.061,.33,.07]);for(let m=-2;m<=2;m++)i.block("#896044",[2.94*f,h+.39,m*.52],[.07,.33,.061])}}}),i=e(6.05,11.86,.34),i.at(Ce(-.52,0,-1.18),()=>{i.block("#ad7f50",[0,11.86,0],[6.36,1.58,3.38]),i.block("#daba8e",[0,13.44,0],[6.45,.15,3.46]),i.block("#8a705c",[0,13.59,0],[6.09,.07,3.11]);for(let d of[-1,1])i.at(Ce(-1.23*d,11.94,d*1.71,d===1?0:Math.PI),()=>i.screen(ai.uts,[0,0,0],3.27,1.42)),i.at(Ce(3.2*d,11.98,0,d*Math.PI/2),()=>i.screen(ai.uts,[0,0,0],3.06,1.34)),i.block("#aa825d",[d*2.22,13.66,0],[1.26,.37,2.4])}),i=e(6.8),i.rod($e,[-3.9,0,2.2],[-3.9,4.4,2.2],.07),i.rod($e,[-3.9,4.32,2.2],[-2.49,4.32,2.2],.06),e(7.1,4.32);let a=new Nt;a.block("#da231f",[0,-2.87,0],[1.15,2.84,.08]),a.at(Ce(-.45,-.69,.06,0,.4),()=>$S(a)),a.block(Qt,[0,-2.62,.06],[.73,.08,.06]),t(a,d=>_t(dt(-3.17,4.32,2.2),In(.07*Math.sin(1.7*d)))),i=e(8.3),i.disc(Qt,[1.7,0,1.94],1.28,.23,!1),i.block(ui,[1.7,.23,1.94],[1,.88,.6]),i.block($e,[1.7,1.1,1.94],[1.65,1.39,.4]),i.block(Eu,[1.7,1.21,2.16],[1.4,1.13,.08]),i.disc(Qt,[1.7,1.78,2.26],.32,.04);let l=new Nt;l.block(Si,[0,0,0],[1.4,1.13,.06]),l.rod($e,[-.39,.55,.08],[-.12,.27,.08],.08),l.rod($e,[-.12,.27,.08],[.38,.86,.08],.08),t(l,()=>Ce(1.7,1.21,n.open?2.36:1.94));let c=new Nt;c.halo(.83),t(c,d=>Ce(1.7,3.34+.12*Math.sin(d*2),2),d=>.36+.18*Math.sin(d*2));let u=new Nt;u.disc(Si,[0,0,0],.37,.16),u.disc(Qt,[0,0,.17],.22,.04),t(u,d=>Ce(1.7,3.34+.12*Math.sin(d*2),2,0,.9+.2*Math.sin(d*2))),i=e(7.7,-1.45);for(let d=0;d<5;d++)i.block("#c9af91",[1.48,-.26-d*.24,6.89+d*.59],[3.2,.27,.61]);Jg(e)};var Qg={type:"change"},ad={type:"start"},tx={type:"end"},Lu=new fo,ex=new xi,JS=Math.cos(70*oi.DEG2RAD),Cn=new V,hi=2*Math.PI,zt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},od=1e-6,Du=class extends ma{constructor(e,t=null){super(e,t),this.state=zt.NONE,this.target=new V,this.cursor=new V,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Yr.ROTATE,MIDDLE:Yr.DOLLY,RIGHT:Yr.PAN},this.touches={ONE:Zr.ROTATE,TWO:Zr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new V,this._lastQuaternion=new vi,this._lastTargetPosition=new V,this._quat=new vi().setFromUnitVectors(e.up,new V(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new go,this._sphericalDelta=new go,this._scale=1,this._panOffset=new V,this._rotateStart=new Ze,this._rotateEnd=new Ze,this._rotateDelta=new Ze,this._panStart=new Ze,this._panEnd=new Ze,this._panDelta=new Ze,this._dollyStart=new Ze,this._dollyEnd=new Ze,this._dollyDelta=new Ze,this._dollyDirection=new V,this._mouse=new Ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=QS.bind(this),this._onPointerDown=jS.bind(this),this._onPointerUp=ew.bind(this),this._onContextMenu=aw.bind(this),this._onMouseWheel=iw.bind(this),this._onKeyDown=rw.bind(this),this._onTouchStart=sw.bind(this),this._onTouchMove=ow.bind(this),this._onMouseDown=tw.bind(this),this._onMouseMove=nw.bind(this),this._interceptControlDown=lw.bind(this),this._interceptControlUp=cw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=zt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Qg),this.update(),this.state=zt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Cn.copy(t).sub(this.target),Cn.applyQuaternion(this._quat),this._spherical.setFromVector3(Cn),this.autoRotate&&this.state===zt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=hi:i>Math.PI&&(i-=hi),r<-Math.PI?r+=hi:r>Math.PI&&(r-=hi),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Cn.setFromSpherical(this._spherical),Cn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Cn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Cn.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){let a=new V(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;let c=new V(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Cn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Lu.origin.copy(this.object.position),Lu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lu.direction))<JS?this.object.lookAt(this.target):(ex.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lu.intersectPlane(ex,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>od||8*(1-this._lastQuaternion.dot(this.object.quaternion))>od||this._lastTargetPosition.distanceToSquared(this.target)>od?(this.dispatchEvent(Qg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hi/60*this.autoRotateSpeed*e:hi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Cn.setFromMatrixColumn(t,0),Cn.multiplyScalar(-e),this._panOffset.add(Cn)}_panUp(e,t){this.screenSpacePanning===!0?Cn.setFromMatrixColumn(t,1):(Cn.setFromMatrixColumn(t,0),Cn.crossVectors(this.object.up,Cn)),Cn.multiplyScalar(e),this._panOffset.add(Cn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Cn.copy(r).sub(this.target);let s=Cn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/t.clientHeight),this._rotateUp(hi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/t.clientHeight),this._rotateUp(hi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function jS(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function QS(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function ew(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(tx),this.state=zt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function tw(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Yr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=zt.DOLLY;break;case Yr.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=zt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=zt.ROTATE}break;case Yr.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=zt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=zt.PAN}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(ad)}function nw(n){switch(this.state){case zt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case zt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case zt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function iw(n){this.enabled===!1||this.enableZoom===!1||this.state!==zt.NONE||(n.preventDefault(),this.dispatchEvent(ad),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(tx))}function rw(n){this.enabled!==!1&&this._handleKeyDown(n)}function sw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Zr.ROTATE:if(this.enableRotate===!1){this.state=zt.NONE;break}this._handleTouchStartRotate(n),this.state=zt.TOUCH_ROTATE;break;case Zr.PAN:if(this.enablePan===!1){this.state=zt.NONE;break}this._handleTouchStartPan(n),this.state=zt.TOUCH_PAN;break;default:this.state=zt.NONE}break;case 2:switch(this.touches.TWO){case Zr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=zt.TOUCH_DOLLY_PAN;break;case Zr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=zt.TOUCH_DOLLY_ROTATE;break;default:this.state=zt.NONE}break;default:this.state=zt.NONE}this.state!==zt.NONE&&this.dispatchEvent(ad)}function ow(n){switch(this._trackPointer(n),this.state){case zt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case zt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case zt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case zt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=zt.NONE}}function aw(n){this.enabled!==!1&&n.preventDefault()}function lw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nx(n,e,t,i){let r=n.canvas,s=new tr(-24,24,24,-24,.1,400),o=new Du(s,r);o.dampingFactor=.095,o.rotateSpeed=.62,o.zoomToCursor=!0,o.screenSpacePanning=!1,o.minPolarAngle=oi.degToRad(15),o.maxPolarAngle=oi.degToRad(69);let a=new V(24,2.6,24),l=new V(-81,62,112),c=matchMedia("(prefers-reduced-motion: reduce)"),u=()=>{o.enableDamping=!c.matches};u(),c.addEventListener("change",u);let d=()=>{h=void 0};o.addEventListener("start",d);let h,f=1;function m(){h=void 0,o.enableDamping=!1,o.update(),u(),o.target.copy(a),s.position.copy(a).add(l),s.zoom=f,s.updateProjectionMatrix(),o.update()}function x(R){o.enableDamping=!1,o.update(),u(),h={start:performance.now(),position:s.position.clone(),target:o.target.clone(),zoom:s.zoom,chapter:R},c.matches&&y(performance.now())}let p=new V,g=new V;function y(R){if(!h)return;let C=c.matches?1:Math.min(1,(R-h.start)/820),L=C*C*(3-2*C),B=h.chapter?jf.indexOf(h.chapter):-1;B===-1?p.copy(a):p.set(Ji[B][0],a.y,Ji[B][1]);let N=B===-1?f:Math.min(3.2,f*2.85);o.target.lerpVectors(h.target,p,L),g.copy(p).add(l),s.position.lerpVectors(h.position,g,L),s.zoom=oi.lerp(h.zoom,N,L),s.updateProjectionMatrix(),C===1&&(h=void 0)}function _(){let R=Math.max(1,r.clientWidth),C=Math.max(1,r.clientHeight);n.resize(R,C);let L=R/C;s.right=24*L,s.left=-s.right;let B=f;f=hf(L)/yu,o.minZoom=f,o.maxZoom=5,s.zoom*=f/B,h&&(h.zoom*=f/B),s.updateProjectionMatrix()}_(),m();let b=new ResizeObserver(_);b.observe(r),r.ondblclick=m;let w=Kc(Cu(3),[1.7,1.92,2.26]);function S(R){let C=r.getBoundingClientRect(),L=(R.clientX-C.left)*r.clientWidth/C.width,B=(R.clientY-C.top)*r.clientHeight/C.height,[N,U]=n.worldToScreen(w);if(t[3]>=.2&&Math.hypot(N-L,U-B)<Math.max(11,s.zoom*r.clientHeight/58))return"kiosk";if(!i)return;let{origin:X,dir:O}=n.screenToRay(L,B);for(let H of[1.6,4,7,10,13]){let z=(H-X[1])/O[1],K=Ji.findIndex(([ie,xe],Ne)=>t[Ne]>=.2&&H<=[7,13,10,13][Ne]&&Math.hypot(X[0]+z*O[0]-ie,X[2]+z*O[2]-xe)<Au[Ne]*(H<2?1:H<8?.72:.38));if(K>=0)return jf[K]}}let v;r.onpointerdown=R=>{v=R.isPrimary&&R.button===0?R:void 0},r.onpointercancel=()=>{v=void 0},r.onpointermove=R=>{v&&Math.hypot(R.clientX-v.clientX,R.clientY-v.clientY)>=5&&(v=void 0),r.style.cursor=R.buttons?"grabbing":S(R)?"pointer":"grab"},r.onpointerup=R=>{let C=v&&R.pointerId===v.pointerId&&R.button===0&&Math.hypot(R.clientX-v.clientX,R.clientY-v.clientY)<5;v=void 0;let L=S(R);r.style.cursor=L?"pointer":"grab",C&&(L==="kiosk"?e():L&&i?.(L))};let M=new V;return{reset:m,getCameraPose:()=>({position:s.position.toArray(),target:o.target.toArray(),zoom:s.zoom}),focus:x,dispose(){b.disconnect(),c.removeEventListener("change",u),o.removeEventListener("start",d),o.dispose(),r.ondblclick=r.onpointerdown=r.onpointermove=r.onpointerup=r.onpointercancel=null},update:R=>{y(R),o.update();let C=o.target;M.copy(C);let L=22*oi.smoothstep(s.zoom/f,1,2.4);C.x=oi.clamp(C.x,a.x-L,a.x+L),C.z=oi.clamp(C.z,a.z-L,a.z+L),C.y=a.y,s.position.sub(M.sub(C)),n.setCamera({yaw:oi.radToDeg(o.getAzimuthalAngle()),pitch:90-oi.radToDeg(o.getPolarAngle()),zoom:s.zoom,target:[C.x,C.y/.8,C.z]})}}}var ld="#355d79",uw="#669db1",hw="#daf4ed";function fw(){let n=new Nt,e=[[-1.42,-.18,.075,.08],[-1,-.09,.18,.16],[-.52,.02,.34,.31],[0,.04,.4,.38],[.52,.025,.37,.335],[.8,.02,.285,.22],[.99,-.03,.14,.12],[1.36,-.065,.055,.06]];function t(r,s){let[o,a,l,c]=e[r],u=s*Math.PI/5;return[o,a+l*Math.cos(u),c*Math.sin(u)]}for(let r=0;r<10;r++){let s=Math.min(r,9-r);n.with({color:s<2?ld:s<3?uw:hw,ink:"dolphin"},()=>{let o=e.length-1;for(let a=0;a<o;a++)n.quad(t(a,r),t(a,r+1),t(a+1,r+1),t(a+1,r));n.tri([e[0][0],e[0][1],0],t(0,r+1),t(0,r)),n.tri([e[o][0],e[o][1],0],t(o,r),t(o,r+1))})}n.with({color:ld,ink:"dolphin"},()=>{n.at(In(-Math.PI/2),()=>n.extrude([[-.52,.28],[-.48,.53],[-.63,.85],[-.29,.69],[.06,.33]],-.05,.05));for(let r of[-1,1])n.at(In(r*.48),()=>n.extrude([[.5,r*.2],[.2,r*.66],[-.24,r*.83],[.03,r*.23]],-.045,.045))});for(let r of[-1,1])n.with({color:$e},()=>Co(n,.71,.045,r*.26,.063));let i=new Nt;return i.with({color:ld,ink:"dolphin"},()=>i.extrude([[.17,0],[-.04,.47],[-.45,.72],[-.29,0],[-.45,-.72],[-.04,-.47]],-.045,.045)),{body:n.build(),flukes:i.build()}}var cd=4,sx=2*Math.PI/(3*cd),ix=Math.acos(.32/1.55)/(3*sx);function rx(n,e){let t=sx*(n-2),i=t+.65+(e?-.42:.42),r=e?3.4:3.95,s=57.6-r*Math.sin(i),o=37.45+r*Math.cos(i),a=1.55*Math.cos(3*t)-.32;return{x:s,y:a,z:o,yaw:Math.atan2(Math.sin(i),-Math.cos(i)),pitch:Math.atan2(-4.65*Math.sin(3*t),r)}}function ox(n){let{body:e,flukes:t}=fw(),i=new Nt;i.with({color:"#efffff"},()=>{ou(i,0,.91,1,20,.25,4.9),ou(i,0,.89,.98,6,5.2,6.25),ou(i,0,.67,.72,10,3,5.9)});let r=i.build(),s=[!1,!0].map(o=>{let a=n.spawnMesh(e,kn()),l=n.spawnMesh(t,kn()),c=[2-ix,2+ix].map(u=>({at:u,ring:n.spawnMesh(r,kn())}));return(u,d)=>{let h=u-(o?.45:0),f=o?.8:1.12,{x:m,y:x,z:p,yaw:g,pitch:y}=rx(h,o);if(a.setVisible(d),l.setVisible(d),d){let _=_t(Ce(m,.4+x,p,g,f),Qn(y));a.setMatrix(_),l.setMatrix(_t(_,dt(-1.42,-.18,0),Qn(.35*Math.sin(h*6))))}for(let{at:_,ring:b}of c){let w=(h-_+cd)%cd;if(b.setVisible(d&&h>=_&&w<1),d&&h>=_&&w<1){let S=rx(h-w,o);b.setMatrix(Ce(S.x,.4+.03,S.z,S.yaw,f*(.25+w)))}}}});return(o,a)=>{let l=o===0&&a>=Ya;for(let c of s)c(l?2.08:o,l||a>ss&&o>0)}}function ax(n,e,t,i=0,r=1,s=r,o=r,a=new Array(16)){let l=Math.cos(i),c=Math.sin(i);return a[0]=l*r,a[1]=0,a[2]=-c*r,a[3]=0,a[4]=0,a[5]=s,a[6]=0,a[7]=0,a[8]=c*o,a[9]=0,a[10]=l*o,a[11]=0,a[12]=n,a[13]=e,a[14]=t,a[15]=1,a}var ud=Math.PI*2;function cx(n,e,t,i,r={heave:0,roll:0,pitch:0}){let s=ci.bobPeriod*Math.sqrt(t/ci.rowLength),o=.55+.9*Math.min(1.2,i),a=Math.sqrt(ci.rowLength/t);return r.heave=ci.bob*o*Math.sin((n/s+e)*ud),r.roll=ci.roll*o*a*Math.sin((n/(s*1.37)+e*3.1)*ud),r.pitch=ci.pitch*o*a*Math.sin((n/(s*.81)+e*5.3)*ud),r}var lx=.012;function ux(n,e,t,i,r,s,o,a){let l=1+(o-1)*(1-(1-n)**3),c=Math.min(1,n/.12)*(1-n)**1.2;ax(e,.4+lx*(c-1)-4e-4,t,i,r*l,lx,s*l,a)}var Nu=new vs([[23,23],[21.8,29],[24,38],[20,46],[12,49],[4,45],[0,38],[1,31],[7,26],[0,21],[-1,12],[2,4.8],[12,1.6],[21,1],[32,-2.6],[41,4],[43,13],[37,21],[30,22]].map(([n,e])=>new V(Ds(n),.4,Ds(e))),!0),dw=[[19,24],[25,34],[21,8],[28,25],[9,27],[44,20],[46,39],[18,50]].map(([n,e])=>[Ds(n),Ds(e)]);function pw(){let n=new Nt;n.slab("#b42f25",[0,-.15,0],1.32,.44,3.36,.62),n.slab(Qt,[0,.28,0],1.44,.15,3.46,.64),n.slab(Eu,[0,.43,0],1.18,.62,2.67,.34);for(let e of[-1,1])for(let t=-2;t<=2;t++)n.block($e,[e*.59,.57,t*.45],[.045,.34,.31]),n.block($e,[t*.17,.57,e*1.33],[.13,.34,.045]);return n.slab(Qt,[0,1,0],1.39,.14,2.94,.35),n.block($e,[0,1.14,.65],[.88,.37,.78]),n.block(Si,[0,1.51,.65],[1,.1,.92]),n.disc(ui,[0,1.14,-.55],.23,.6,!1),n.disc($e,[0,1.67,-.55],.245,.13,!1),n.build()}function hx(n){let e=Lo(),t=["ferry","sailboat","rowboat","sailboat","ferry","rowboat","sailboat","rowboat"].map((a,l)=>{let c=a==="sailboat",u=c?3.2:a==="rowboat"?3.4:1,d=a==="ferry"?n.spawnMesh(pw(),kn()):n.spawn({actor:c?"sailboat":"rowboat",params:{look:l}},kn()),h=c?["main","jib"].map(x=>n.spawn({actor:"boat-sail",variant:x,params:{look:l,side:1}},kn())):null,f=Array.from({length:4},()=>n.spawn({actor:"water-ring",variant:"hull"},kn())),m=a==="rowboat"?2.1:3.3;return(x,p)=>{let g=p-ss-l*.085,y=g>0;d.setVisible(y),h?.forEach(R=>R.setVisible(y));for(let R of f)R.setVisible(g>.45);if(!y)return;let _=Mu(g/.5),b=(l/8+x/132+.012)%1,w=Nu.getPointAt(b),S=Nu.getTangentAt(b),v=Math.atan2(S.x,S.z),M=cx(x,l/8,m,.48),P=_t(Ce(w.x,.4+M.heave*2-.36*(1-_),w.z,v,u*_),Qn(M.roll),In(M.pitch));d.setMatrix(P),h&&(h[0].setMatrix(_t(P,Ce(...e.gooseneck,-.65+.14*Math.sin(x*.65+l)))),h[1].setMatrix(_t(P,Ce(...e.jibTack,-.22),In(-e.jibSlant)))),f.forEach((R,C)=>{let L=(x*.56+C*.25)%1,B=Nu.getPointAt((1+b-(L*2.1+m*.39)/Nu.getLength())%1),N=kn();ux(L,B.x,B.z,v,.45,.32,2.7,N),R.setMatrix(N)})}}),i=new Nt;i.disc(ui,[0,-.18,0],.33,.42,!1),i.disc(Qt,[0,.24,0],.24,.18,!1),i.disc(ui,[0,.42,0],.15,.39,!1),i.disc(Si,[0,.81,0],.1,.13,!1);let r=i.build(),s=ox(n),o=dw.map(([a,l],c)=>{let u=n.spawnMesh(r,dt(a,.4,l));return(d,h)=>{let f=h-ss+.24-c*.045;u.setVisible(f>0),!(f<=0)&&u.setMatrix(_t(Ce(a,.4+.065*Math.sin(c+d*1.6),l,0,Mu(f/.42)),Qn(.12*Math.cos(d*1.28+c))))}});return(a,l)=>{s(a,l);for(let c of t)c(a,l);for(let c of o)c(a,l)}}function fx(n,e){let[t,i]=Ji[1],[r,s]=Ji[2],o=Math.atan2(r-t,s-i),a=(Math.hypot(r-t,s-i)-16.7)/2,l=Math.ceil(2*a);for(let c=0;c<=l;c++){let u=(2*c/l-1)*a+.65,d=new Nt,h=.84+.11*Math.cos(u*.84);d.slab(c%2?"#c7a782":"#dac09a",[0,0,0],1.29,h,.87,.32);let f=Ce((t+r)/2+u*Math.sin(o),0,(i+s)/2+u*Math.cos(o)+.27*Math.sin(u),o+.17*Math.cos(u));e.add(n.spawnMesh(d.build(),f),{start:qa+c/l*.33,duration:.29})}}function dx(n,{waitForBuild:e,onFirstFrame:t,onReady:i,onReplay:r,onSelectChapter:s,onError:o}){let a=v0(o),l={open:!1},c=!1,u=!1,d=!0,h=0,f=new bu,m=[a.dispose];function x(){if(!c){c=!0,cancelAnimationFrame(h);for(let p of m.reverse())p();m.length=0}}try{let L=function(O=!1){R=!1,C=O,u=!1,f.replay(),P=0},B=function(){c||(b.reset(),r(),L())},N=function(O){c||O===!!h||(S=void 0,O?h=requestAnimationFrame(U):(cancelAnimationFrame(h),h=0))},U=function(O){try{X(O),!c&&h&&(h=requestAnimationFrame(U))}catch{o(),x()}},X=function(O){let H=S===void 0?0:Math.max(0,(O-S)/1e3);v+=H*1e3,S=O;let z=w.matches?0:Math.min(.1,H);if(M+=z,g.advance(z),b.update(O),p.started?.()===!1){p.canvas.style.opacity="0",p.render(g);return}let K=R?0:f.sample(v,M,w.matches||C),ie=Ns(K/qf);p.canvas.style.opacity=String(ie*ie*(3-2*ie)),K>ss&&(P+=z),_(P,K),y(M,K),p.render(g),d&&(d=!1,t()),!u&&K>=Ya&&a.ready()&&(u=!0,i())},p=pg(n,{displayAtlas:a.texture,groundStageProps:!0,diorama:!0,pixelRatio:Ra(),shores:f.shores,isletWave:f.isletWave});m.push(()=>p.dispose());let g=rm(pr);g.hold("day"),g.holdSeason("summer"),g.holdWeather("clear"),g.settleWeather();let y=kg(p,f),_=hx(p.stage);[Og,Zg,Kg,jg(l)].forEach((O,H)=>Pg(p.stage,Cu(H),O,f,H)),fx(p.stage,f);let b=nx(p,()=>{l.open=!l.open},f.shores,s);m.push(b.dispose);let w=matchMedia("(prefers-reduced-motion: reduce)"),S,v=0,M=0,P=0,R=!!e,C=!1;return N(!0),{replayBuild:B,getCameraPose:b.getCameraPose,focus:b.focus,setActive:N,startBuild:L,dispose:x}}catch(p){throw x(),p}}function b5({container:n,...e}){let t=document.createElement("canvas");t.tabIndex=-1,t.setAttribute("aria-label","Career archipelago. Drag to orbit, scroll over the canvas to zoom, press R to replay."),t.style.opacity="0";let i=t.getContext("webgl2",{antialias:!1,alpha:!1,depth:!0,stencil:!1,powerPreference:"high-performance"});if(!i)throw new Error("WebGL 2 is unavailable.");let r=new AbortController,{signal:s}=r;n.append(t);try{t.addEventListener("wheel",a=>{(a.ctrlKey||a.metaKey||Math.abs(a.deltaX)>Math.abs(a.deltaY))&&a.stopImmediatePropagation()},{capture:!0,passive:!0,signal:s}),t.addEventListener("webglcontextlost",e.onError,{signal:s});let o=dx(t,e);return{canvas:t,...o,dispose(){r.abort(),o.dispose(),t.remove()}}}catch(o){throw r.abort(),i.isContextLost()||i.getExtension("WEBGL_lose_context")?.loseContext(),t.remove(),o}}export{b5 as mountArchipelago};
/*! Mini Island — https://github.com/sohamdesigns98-prog/Mini-Island
 * MIT License
 *
 * Copyright (c) 2026 Derek Yao and contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
/*! Bundled license information:

three-archipelago/build/three.core.js:
three-archipelago/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
