(()=>{var Sp=Object.defineProperty;var wp=(i,t)=>{for(var e in t)Sp(i,e,{get:t[e],enumerable:!0})};var sf=0,lh=1,rf=2;var nr=1,of=2,Dr=3,ji=0,Yn=1,je=2,ir=0,Nr=1,ki=2,ch=3,hh=4,ll=5;var sr=100,af=101,lf=102,cf=103,hf=104,uf=200,cl=201,ff=202,df=203,uh=204,Eo=205,pf=206,mf=207,gf=208,xf=209,vf=210,yf=211,_f=212,Mf=213,bf=214,Pa=0,Ia=1,La=2,Ar=3,Da=4,Na=5,Fa=6,Ua=7,fh=0,Sf=1,wf=2,Li=0,dh=1,ph=2,mh=3,gh=4,xh=5,vh=6,yh=7;var _h=300,_s=301,zs=302,Co=303,Ro=304,js=1e3,Xi=1001,Oa=1002,Rn=1003,hl=1004;var Mh=1005;var xn=1006,Tf=1007;var Qn=1008;var Zn=1009,bh=1010,Sh=1011,Fr=1012,ul=1013,bi=1014,Si=1015,Gn=1016,fl=1017,dl=1018,rr=1020,wh=35902,Th=35899,Ah=1021,Eh=1022,ii=1023,Zi=1026,Qi=1027,Ur=1028,pl=1029,ts=1030,ml=1031;var gl=1033,Po=33776,Io=33777,Lo=33778,Do=33779,xl=35840,vl=35841,yl=35842,_l=35843,Ml=36196,bl=37492,Sl=37496,wl=37488,Tl=37489,No=37490,Al=37491,El=37808,Cl=37809,Rl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Nl=37815,Fl=37816,Ul=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Gl=36492,Vl=36494,Hl=36495,Wl=36283,ql=36284,Fo=36285,Xl=36286;var ao=2300,Ba=2301,Ca=2302,th=2303,eh=2400,nh=2401,ih=2402;var Af=3200,Ch=3201;var Yl=0,Ef=1,Ms="",Kn="srgb",lo="srgb-linear",co="linear",ln="srgb";var Ra=7680;var Cf=519,Rf=512,Pf=513,If=514,Rh=515,Lf=516,Df=517,Ph=518,Ih=519,Nf=35044,ui=35048;var Lh="300 es",Pi=2e3,Er=2001;function Tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ap={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ap.Float16Array=Float16Array);function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=ho("canvas");return i.style.display="block",i}var Eu={},Cr=null;function Dh(...i){let t="THREE."+i.shift();Cr?Cr("log",t,...i):console.log(t,...i)}function Uf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=Uf(i);let t="THREE."+i.shift();if(Cr)Cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=Uf(i);let t="THREE."+i.shift();if(Cr)Cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Yi(...i){let t=i.join(" ");t in Eu||(Eu[t]=!0,_e(...i))}function Of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Bf={[Pa]:Pa,[La]:Fa,[Da]:Da,[Ar]:Na,[Ia]:Ia,[Fa]:La,[Ua]:Ua,[Na]:Ar},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,za=180/Math.PI;function Uo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function ke(i,t,e){return Math.max(t,Math.min(e,i))}function Cp(i,t){return(i%t+t)%t}function Ic(i,t,e){return(1-e)*i+e*t}function Zl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Nh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zh=class zh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zh.prototype.isVector2=!0;var pe=zh,Re=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||a!==f||c!==p||h!==m){let g=a*f+c*p+h*m+u*x;g<0&&(f=-f,p=-p,m=-m,x=-x,g=-g);let d=1-l;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);d=Math.sin(d*v)/M,l=Math.sin(l*v)/M,a=a*d+f*l,c=c*d+p*l,h=h*d+m*l,u=u*d+x*l}else{a=a*d+f*l,c=c*d+p*l,h=h*d+m*l,u=u*d+x*l;let v=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=v,c*=v,h*=v,u*=v}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],m=r[o+3];return t[e]=l*m+h*u+a*p-c*f,t[e+1]=a*m+h*f+c*u-l*p,t[e+2]=c*m+h*p+l*f-a*u,t[e+3]=h*m-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),m=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"YXZ":this._x=f*h*u+c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"ZXY":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u-f*p*m;break;case"ZYX":this._x=f*h*u-c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u+f*p*m;break;case"YZX":this._x=f*h*u+c*p*m,this._y=c*p*u+f*h*m,this._z=c*h*m-f*p*u,this._w=c*h*u-f*p*m;break;case"XZY":this._x=f*h*u-c*p*m,this._y=c*p*u-f*h*m,this._z=c*h*m+f*p*u,this._w=c*h*u+f*p*m;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kh=class kh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this.z=ke(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this.z=ke(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kh.prototype.isVector3=!0;var k=kh,Lc=new k,Cu=new Re,Gh=class Gh{constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],m=n[8],x=s[0],g=s[3],d=s[6],v=s[1],M=s[4],_=s[7],S=s[2],b=s[5],y=s[8];return r[0]=o*x+l*v+a*S,r[3]=o*g+l*M+a*b,r[6]=o*d+l*_+a*y,r[1]=c*x+h*v+u*S,r[4]=c*g+h*M+u*b,r[7]=c*d+h*_+u*y,r[2]=f*x+p*v+m*S,r[5]=f*g+p*M+m*b,r[8]=f*d+p*_+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,m=e*u+n*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(l*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*a)*x,t[5]=(s*r-l*e)*x,t[6]=p*x,t[7]=(n*a-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var ve=Gh,Dc=new ve,Ru=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pu=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ip(){let i={enabled:!0,workingColorSpace:lo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ln&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ln&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ms?co:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lo]:{primaries:t,whitePoint:n,transfer:co,toXYZ:Ru,fromXYZ:Pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:t,whitePoint:n,transfer:ln,toXYZ:Ru,fromXYZ:Pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),i}var We=Ip();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ur,ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ur===void 0&&(ur=ho("canvas")),ur.width=t.width,ur.height=t.height;let s=ur.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ur}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ho("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Uo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(Nc(s[o].image)):r.push(Nc(s[o]))}else r=Nc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Nc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var Dp=0,Fc=new k,ai=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=xn,o=Qn,l=ii,a=Zn,c=i.DEFAULT_ANISOTROPY,h=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Uo(),this.name="",this.source=new Rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_h)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case js:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case js:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=_h;ai.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ke(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],m=a[9],x=a[2],g=a[6],d=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(p+1)/2,S=(d+1)/2,b=(h+f)/4,y=(u+x)/4,w=(m+g)/4;return M>_&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=y/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=w/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=y/r,s=w/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ke(this.x,t.x,e.x),this.y=ke(this.y,t.y,e.y),this.z=ke(this.z,t.z,e.z),this.w=ke(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ke(this.x,t,e),this.y=ke(this.y,t,e),this.z=ke(this.z,t,e),this.w=ke(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var sn=Vh,Ga=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},uo=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Va=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var al=class al{constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,m,x,g)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,m,x,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=l,d[13]=a,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=m,d[11]=x,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new al().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/fr.setFromMatrixColumn(t,0).length(),r=1/fr.setFromMatrixColumn(t,1).length(),o=1/fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,m=l*h,x=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+m*c,e[5]=f-x*c,e[9]=-l*a,e[2]=x-f*c,e[6]=m+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,m=c*h,x=c*u;e[0]=f+x*l,e[4]=m*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-m,e[6]=x+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,m=c*h,x=c*u;e[0]=f-x*l,e[4]=-o*u,e[8]=m+p*l,e[1]=p+m*l,e[5]=o*h,e[9]=x-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,m=l*h,x=l*u;e[0]=a*h,e[4]=m*c-p,e[8]=f*c+x,e[1]=a*u,e[5]=x*c+f,e[9]=p*c-m,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,m=l*a,x=l*c;e[0]=a*h,e[4]=x-f*u,e[8]=m*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*a,p=o*c,m=l*a,x=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=o*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=l*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Fp)}lookAt(t,e,n){let s=this.elements;return gi.subVectors(t,e),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Rs.crossVectors(n,gi),Rs.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Rs.crossVectors(n,gi)),Rs.normalize(),ta.crossVectors(gi,Rs),s[0]=Rs.x,s[4]=ta.x,s[8]=gi.x,s[1]=Rs.y,s[5]=ta.y,s[9]=gi.y,s[2]=Rs.z,s[6]=ta.z,s[10]=gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],m=n[2],x=n[6],g=n[10],d=n[14],v=n[3],M=n[7],_=n[11],S=n[15],b=s[0],y=s[4],w=s[8],E=s[12],T=s[1],A=s[5],C=s[9],P=s[13],N=s[2],F=s[6],H=s[10],q=s[14],z=s[3],L=s[7],O=s[11],X=s[15];return r[0]=o*b+l*T+a*N+c*z,r[4]=o*y+l*A+a*F+c*L,r[8]=o*w+l*C+a*H+c*O,r[12]=o*E+l*P+a*q+c*X,r[1]=h*b+u*T+f*N+p*z,r[5]=h*y+u*A+f*F+p*L,r[9]=h*w+u*C+f*H+p*O,r[13]=h*E+u*P+f*q+p*X,r[2]=m*b+x*T+g*N+d*z,r[6]=m*y+x*A+g*F+d*L,r[10]=m*w+x*C+g*H+d*O,r[14]=m*E+x*P+g*q+d*X,r[3]=v*b+M*T+_*N+S*z,r[7]=v*y+M*A+_*F+S*L,r[11]=v*w+M*C+_*H+S*O,r[15]=v*E+M*P+_*q+S*X,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],m=t[3],x=t[7],g=t[11],d=t[15],v=a*p-c*f,M=l*p-c*u,_=l*f-a*u,S=o*p-c*h,b=o*f-a*h,y=o*u-l*h;return e*(x*v-g*M+d*_)-n*(m*v-g*S+d*b)+s*(m*M-x*S+d*y)-r*(m*_-x*b+g*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],m=t[12],x=t[13],g=t[14],d=t[15],v=e*l-n*o,M=e*a-s*o,_=e*c-r*o,S=n*a-s*l,b=n*c-r*l,y=s*c-r*a,w=h*x-u*m,E=h*g-f*m,T=h*d-p*m,A=u*g-f*x,C=u*d-p*x,P=f*d-p*g,N=v*P-M*C+_*A+S*T-b*E+y*w;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/N;return t[0]=(l*P-a*C+c*A)*F,t[1]=(s*C-n*P-r*A)*F,t[2]=(x*y-g*b+d*S)*F,t[3]=(f*b-u*y-p*S)*F,t[4]=(a*T-o*P-c*E)*F,t[5]=(e*P-s*T+r*E)*F,t[6]=(g*_-m*y-d*M)*F,t[7]=(h*y-f*_+p*M)*F,t[8]=(o*C-l*T+c*w)*F,t[9]=(n*T-e*C-r*w)*F,t[10]=(m*b-x*_+d*v)*F,t[11]=(u*_-h*b-p*v)*F,t[12]=(l*E-o*A-a*w)*F,t[13]=(e*A-n*E+s*w)*F,t[14]=(x*M-m*S-g*v)*F,t[15]=(h*S-u*M+f*v)*F,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,m=r*u,x=o*h,g=o*u,d=l*u,v=a*c,M=a*h,_=a*u,S=n.x,b=n.y,y=n.z;return s[0]=(1-(x+d))*S,s[1]=(p+_)*S,s[2]=(m-M)*S,s[3]=0,s[4]=(p-_)*b,s[5]=(1-(f+d))*b,s[6]=(g+v)*b,s[7]=0,s[8]=(m+M)*y,s[9]=(g-v)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=fr.set(s[0],s[1],s[2]).length(),l=fr.set(s[4],s[5],s[6]).length(),a=fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Fi.copy(this);let c=1/o,h=1/l,u=1/a;return Fi.elements[0]*=c,Fi.elements[1]*=c,Fi.elements[2]*=c,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=u,Fi.elements[9]*=u,Fi.elements[10]*=u,e.setFromRotationMatrix(Fi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Pi,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),m,x;if(a)m=r/(o-r),x=o*r/(o-r);else if(l===Pi)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Er)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Pi,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),m,x;if(a)m=1/(o-r),x=o/(o-r);else if(l===Pi)m=-2/(o-r),x=-(o+r)/(o-r);else if(l===Er)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};al.prototype.isMatrix4=!0;var At=al,fr=new k,Fi=new At,Np=new k(0,0,0),Fp=new k(1,1,1),Rs=new k,ta=new k,gi=new k,Iu=new At,Lu=new Re,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var fo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Up=0,Du=new k,dr=new Re,hs=new At,ea=new k,eo=new k,Op=new k,Bp=new Re,Nu=new k(1,0,0),Fu=new k(0,1,0),Uu=new k(0,0,1),Ou={type:"added"},zp={type:"removed"},pr={type:"childadded",child:null},Uc={type:"childremoved",child:null},Oc=!0,Bc=!0,ci=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new wn,n=new Re,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new At},normalMatrix:{value:new ve}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new fo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.multiply(dr),this}rotateOnWorldAxis(t,e){return dr.setFromAxisAngle(t,e),this.quaternion.premultiply(dr),this}rotateX(t){return this.rotateOnAxis(Nu,t)}rotateY(t){return this.rotateOnAxis(Fu,t)}rotateZ(t){return this.rotateOnAxis(Uu,t)}translateOnAxis(t,e){return Du.copy(t).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nu,t)}translateY(t){return this.translateOnAxis(Fu,t)}translateZ(t){return this.translateOnAxis(Uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(eo,ea,this.up):hs.lookAt(ea,eo,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),dr.setFromRotationMatrix(hs),this.quaternion.premultiply(dr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ou),pr.child=t,this.dispatchEvent(pr),pr.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),Uc.child=t,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ou),pr.child=t,this.dispatchEvent(pr),pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),m=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};ci.DEFAULT_UP=new k(0,1,0);var hn=class extends ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},Pr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),d=this._getHandJoint(c,x);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},zf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function zc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var be=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Kn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=Cp(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zc(o,r,t+1/3),this.g=zc(o,r,t),this.b=zc(o,r,t-1/3)}return We.colorSpaceToWorking(this,s),this}setStyle(t,e=Kn){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Kn){let n=zf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Kn){return We.workingToColorSpace(ni.copy(this),t),Math.round(ke(ni.r*255,0,255))*65536+Math.round(ke(ni.g*255,0,255))*256+Math.round(ke(ni.b*255,0,255))}getHexString(t=Kn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.workingToColorSpace(ni.copy(this),e);let n=ni.r,s=ni.g,r=ni.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=We.workingColorSpace){return We.workingToColorSpace(ni.copy(this),e),t.r=ni.r,t.g=ni.g,t.b=ni.b,t}getStyle(t=Kn){We.workingToColorSpace(ni.copy(this),t);let e=ni.r,n=ni.g,s=ni.b;return t!==Kn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(Ys),Ui.s===0&&(Ui.h=Ys.h),Ys.s===0&&(Ys.h=Ui.h);let n=Ic(Ui.h,Ys.h,e),s=Ic(Ui.s,Ys.s,e),r=Ic(Ui.l,Ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ni=new be;be.NAMES=zf;var xs=class extends ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Oi=new k,us=new k,kc=new k,fs=new k,mr=new k,gr=new k,Bu=new k,Gc=new k,Vc=new k,Hc=new k,Wc=new sn,qc=new sn,Xc=new sn,po=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Oi.subVectors(t,e),s.cross(Oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Oi.subVectors(s,e),us.subVectors(n,e),kc.subVectors(t,e);let o=Oi.dot(Oi),l=Oi.dot(us),a=Oi.dot(kc),c=us.dot(us),h=us.dot(kc),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,m=(o*h-l*a)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fs)===null?!1:fs.x>=0&&fs.y>=0&&fs.x+fs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,fs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,fs.x),a.addScaledVector(o,fs.y),a.addScaledVector(l,fs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Wc.setScalar(0),qc.setScalar(0),Xc.setScalar(0),Wc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wc,r.x),o.addScaledVector(qc,r.y),o.addScaledVector(Xc,r.z),o}static isFrontFacing(t,e,n,s){return Oi.subVectors(n,e),us.subVectors(t,e),Oi.cross(us).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Oi.cross(us).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;mr.subVectors(s,n),gr.subVectors(r,n),Gc.subVectors(t,n);let a=mr.dot(Gc),c=gr.dot(Gc);if(a<=0&&c<=0)return e.copy(n);Vc.subVectors(t,s);let h=mr.dot(Vc),u=gr.dot(Vc);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(mr,o);Hc.subVectors(t,r);let p=mr.dot(Hc),m=gr.dot(Hc);if(m>=0&&p<=m)return e.copy(r);let x=p*c-a*m;if(x<=0&&c>=0&&m<=0)return l=c/(c-m),e.copy(n).addScaledVector(gr,l);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Bu.subVectors(r,s),l=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Bu,l);let d=1/(g+x+f);return o=x*d,l=f*d,e.copy(n).addScaledVector(mr,o).addScaledVector(gr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ji=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(no),ia.subVectors(this.max,no),xr.subVectors(t.a,no),vr.subVectors(t.b,no),yr.subVectors(t.c,no),!Yc(Gp,xr,vr,yr,ia)))return!1;Ps.subVectors(vr,xr),Is.subVectors(yr,vr),Zs.subVectors(xr,yr);let e=[0,-Ps.z,Ps.y,0,-Is.z,Is.y,0,-Zs.z,Zs.y,Ps.z,0,-Ps.x,Is.z,0,-Is.x,Zs.z,0,-Zs.x,-Ps.y,Ps.x,0,-Is.y,Is.x,0,-Zs.y,Zs.x,0];return Yc(e,xr,vr,yr,ia)?(sa.crossVectors(Ps,Is),e=[sa.x,sa.y,sa.z],Yc(e,xr,vr,yr,ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ds=[new k,new k,new k,new k,new k,new k,new k,new k],Bi=new k,na=new Ji,xr=new k,vr=new k,yr=new k,Ps=new k,Is=new k,Zs=new k,no=new k,ia=new k,sa=new k,$s=new k,Gp=[1,0,0,0,1,0,0,0,1];function Yc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){$s.fromArray(i,r);let l=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),a=t.dot($s),c=e.dot($s),h=n.dot($s);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var kn=new k,ra=new pe,Vp=0,Cn=class extends $i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Vp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nf,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?Nh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ra.fromBufferAttribute(this,e),ra.applyMatrix3(t),this.setXY(e,ra.x,ra.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix3(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyMatrix4(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.applyNormalMatrix(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)kn.fromBufferAttribute(this,e),kn.transformDirection(t),this.setXYZ(e,kn.x,kn.y,kn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Rp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pp(t,this.array)}};var mo=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var go=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var kt=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=new Ji,io=new k,Zc=new k,vs=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;io.subVectors(t,this.center);let e=io.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(io,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(io.copy(t.center).add(Zc)),this.expandByPoint(io.copy(t.center).sub(Zc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Wp=0,Ri=new At,$c=new ci,_r=new k,xi=new Ji,so=new Ji,Wi=new k,oa=new k,aa=new k,Ee=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=Uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?go:mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,e,n){return Ri.makeTranslation(t,e,n),this.applyMatrix4(Ri),this}scale(t,e,n){return Ri.makeScale(t,e,n),this.applyMatrix4(Ri),this}lookAt(t){return $c.lookAt(t),$c.updateMatrix(),this.applyMatrix4($c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,xi.min),aa.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];so.setFromBufferAttribute(l),this.morphTargetsRelative?(oa.addVectors(xi.min,so.min),aa.addVectors(xi.max,so.max),xi.expandByPoint(oa),xi.expandByPoint(aa)):(xi.expandByPoint(so.min),xi.expandByPoint(so.max))}xi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wi));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Wi.fromBufferAttribute(l,c),a&&(_r.fromBufferAttribute(t,c),Wi.add(_r)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let E=0;E<n.count;E++)l[E]=new k,a[E]=new k;let h=new k,u=new k,f=new k,p=new pe,m=new pe,x=new pe,g=new k,d=new k;function v(E,T,A){c[E]=c[T]=c[A]=1,h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,T),f.fromBufferAttribute(n,A),p.fromBufferAttribute(r,E),m.fromBufferAttribute(r,T),x.fromBufferAttribute(r,A),u.sub(h),f.sub(h),m.sub(p),x.sub(p);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(g.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(C),d.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(C),l[E].add(g),l[T].add(g),l[A].add(g),a[E].add(d),a[T].add(d),a[A].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let E=0,T=M.length;E<T;++E){let A=M[E],C=A.start,P=A.count;for(let N=C,F=Math.min(t.count,C+P);N<F;N+=3)v(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let _=new k,S=new k,b=new k,y=new k;function w(E){b.fromBufferAttribute(s,E),y.copy(b);let T=l[E];_.copy(T),_.sub(b.multiplyScalar(b.dot(T))).normalize(),_.lengthSq()===0&&(Math.abs(y.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(y,_).normalize()),S.crossVectors(y,T);let C=S.dot(a[E])<0?-1:1;o.setXYZW(E,_.x,_.y,_.z,C)}for(let E=0,T=n.count;E<T;++E)c[E]&&w(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,o=new k,l=new k,a=new k,c=new k,h=new k,u=new k;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,m),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),l.add(h),a.add(h),c.add(h),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,m=0;for(let x=0,g=a.length;x<g;x++){l.isInterleavedBufferAttribute?p=a[x]*l.data.stride+l.offset:p=a[x]*h;for(let d=0;d<h;d++)f[m++]=c[p++]}return new Cn(f,h,u)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new k,qp=new k,Xp=new ve,vi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Yp=0,ys=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Uo(),this.name="",this.type="Material",this.blending=Nr,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uh,this.blendDst=Eo,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new be(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new be().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new pe().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ps=new k,Kc=new k,la=new k,ca=new k,xo=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ps)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ps.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ps.copy(this.origin).addScaledVector(this.direction,e),ps.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kc.copy(t).add(e).multiplyScalar(.5),la.copy(e).sub(t).normalize(),ca.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(la),l=ca.dot(this.direction),a=-ca.dot(la),c=ca.lengthSq(),h=Math.abs(1-o*o),u,f,p,m;if(h>0)if(u=o*a-l,f=o*l-a,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-m?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Kc).addScaledVector(la,f),p}intersectSphere(t,e){if(t.radius<0)return null;ps.subVectors(t.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ps)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,m=e.x-o.x,x=e.y-o.y,g=e.z-o.z,d=n.x-o.x,v=n.y-o.y,M=n.z-o.z,_=Math.abs(a),S=Math.abs(c),b=Math.abs(h),y,w,E,T,A,C,P,N,F,H,q,z;if(_>=S&&_>=b?(E=a,C=u,F=m,z=d,a>=0?(y=c,w=h,T=f,A=p,P=x,N=g,H=v,q=M):(y=h,w=c,T=p,A=f,P=g,N=x,H=M,q=v)):S>=b?(E=c,C=f,F=x,z=v,c>=0?(y=h,w=a,T=p,A=u,P=g,N=m,H=M,q=d):(y=a,w=h,T=u,A=p,P=m,N=g,H=d,q=M)):(E=h,C=p,F=g,z=M,h>=0?(y=a,w=c,T=u,A=f,P=m,N=x,H=d,q=v):(y=c,w=a,T=f,A=u,P=x,N=m,H=v,q=d)),E===0)return null;let L=y/E,O=w/E,X=1/E,J=T-L*C,tt=A-O*C,W=P-L*F,Q=N-O*F,B=H-L*z,Y=q-O*z,Z=B*Q-Y*W,at=J*Y-tt*B,xt=W*tt-Q*J;if(s){if(Z<0||at<0||xt<0)return null}else if((Z<0||at<0||xt<0)&&(Z>0||at>0||xt>0))return null;let wt=Z+at+xt;if(wt===0)return null;let ie=X*(Z*C+at*F+xt*z);return(wt>0?ie<0:ie>0)?null:this.at(ie/wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zu=new At,Js=new xo,ha=new vs,ku=new k,ua=new k,fa=new k,da=new k,Gu=new k,Vu=new k,Hu=new k,pa=new pe,ma=new pe,ga=new pe,jc=new sn,xa=new sn,Wu=new k,va=new k,Pe=class extends ci{constructor(t=new Ee,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){xa.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(jc.fromBufferAttribute(o[c],e),l?xa.addScaledVector(jc,u):xa.addScaledVector(jc.sub(n),u))}n.add(xa)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(ha.containsPoint(Js.origin)===!1&&(Js.intersectSphere(ha,ku)===null||Js.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(zu.copy(r).invert(),Js.copy(t.ray).applyMatrix4(zu),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,S=M;_<S;_+=3){let b=l.getX(_),y=l.getX(_+1),w=l.getX(_+2);s=ya(this,d,t,n,c,h,u,b,y,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=l.getX(g),M=l.getX(g+1),_=l.getX(g+2);s=ya(this,o,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],d=o[g.materialIndex],v=Math.max(g.start,p.start),M=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let _=v,S=M;_<S;_+=3){let b=_,y=_+1,w=_+2;s=ya(this,d,t,n,c,h,u,b,y,w),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=m,d=x;g<d;g+=3){let v=g,M=g+1,_=g+2;s=ya(this,o,t,n,c,h,u,v,M,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Zp(i,t,e,n,s,r,o,l){let a;if(t.side===Yn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===ji,l),a===null)return null;va.copy(l),va.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(va);return c<e.near||c>e.far?null:{distance:c,point:va.clone(),object:i}}function ya(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,ua),i.getVertexAttribute("position",a,fa),i.getVertexAttribute("position",c,da);let h=Zp(i,t,e,n,ua,fa,da,Wu);if(h){let u=new k;po.getBarycoord(Wu,ua,fa,da,u),s&&(i.getVertexAttribute("uv",l,pa),i.getVertexAttribute("uv",a,ma),i.getVertexAttribute("uv",c,ga),h.uv=new pe().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),r&&(i.getVertexAttribute("uv1",l,pa),i.getVertexAttribute("uv1",a,ma),i.getVertexAttribute("uv1",c,ga),h.uv1=new pe().addScaledVector(pa,u.x).addScaledVector(ma,u.y).addScaledVector(ga,u.z)),o&&(i.getVertexAttribute("normal",l,Gu),i.getVertexAttribute("normal",a,Vu),i.getVertexAttribute("normal",c,Hu),h.normal=new k().addScaledVector(Gu,u.x).addScaledVector(Vu,u.y).addScaledVector(Hu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new k,materialIndex:0};po.getNormal(ua,fa,da,f.normal),h.face=f,h.barycoord=u}return h}var yi=class extends ai{constructor(t=null,e=1,n=1,s,r,o,l,a,c=Rn,h=Rn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vn=class extends Cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new At,qu=new At,_a=[],Xu=new Ji,$p=new At,ro=new Pe,oo=new vs,Pn=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),Xu.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Xu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mr),oo.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(oo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),t.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mr),qu.multiplyMatrices(n,Mr),ro.matrixWorld=qu,ro.raycast(t,_a);for(let o=0,l=_a.length;o<l;o++){let a=_a[o];a.instanceId=r,a.object=this,e.push(a)}_a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new yi(new Float32Array(s*this.count),s,this.count,Ur,Si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ks=new vs,Jp=new pe(.5,.5),Ma=new k,Ns=class{constructor(t=new vi,e=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],m=r[8],x=r[9],g=r[10],d=r[11],v=r[12],M=r[13],_=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,d-m,S-v).normalize(),s[1].setComponents(c+o,p+h,d+m,S+v).normalize(),s[2].setComponents(c+l,p+u,d+x,S+M).normalize(),s[3].setComponents(c-l,p-u,d-x,S-M).normalize(),n)s[4].setComponents(a,f,g,_).normalize(),s[5].setComponents(c-a,p-f,d-g,S-_).normalize();else if(s[4].setComponents(c-a,p-f,d-g,S-_).normalize(),e===Pi)s[5].setComponents(c+a,p+f,d+g,S+_).normalize();else if(e===Er)s[5].setComponents(a,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(t){Ks.center.set(0,0,0);let e=Jp.distanceTo(t.center);return Ks.radius=.7071067811865476+e,Ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ma.x=s.normal.x>0?t.max.x:t.min.x,Ma.y=s.normal.y>0?t.max.y:t.min.y,Ma.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ma)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Yu=new At,Ha=class i{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Yu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ns),n[s].setFromProjectionMatrix(Yu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wa=class extends ys{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zu=new At,sh=new xo,ba=new vs,Sa=new k,Qs=class extends ci{constructor(t=new Ee,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;Zu.copy(s).invert(),sh.copy(t.ray).applyMatrix4(Zu);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let m=f,x=p;m<x;m++){let g=c.getX(m);Sa.fromBufferAttribute(u,g),$u(Sa,g,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let m=f,x=p;m<x;m++)Sa.fromBufferAttribute(u,m),$u(Sa,m,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function $u(i,t,e,n,s,r,o){let l=sh.distanceSqToPoint(i);if(l<e){let a=new k;sh.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var vo=class extends ai{constructor(t=[],e=_s,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yo=class extends ai{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends ai{constructor(t,e,n=bi,s,r,o,l=Rn,a=Rn,c,h=Zi,u=1){if(h!==Zi&&h!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_o=class extends zi{constructor(t,e=bi,n=_s,s,r,o=Rn,l=Rn,a,c=Zi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mo=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2));function m(x,g,d,v,M,_,S,b,y,w,E){let T=_/y,A=S/w,C=_/2,P=S/2,N=b/2,F=y+1,H=w+1,q=0,z=0,L=new k;for(let O=0;O<H;O++){let X=O*A-P;for(let J=0;J<F;J++){let tt=J*T-C;L[x]=tt*v,L[g]=X*M,L[d]=N,c.push(L.x,L.y,L.z),L[x]=0,L[g]=0,L[d]=b>0?1:-1,h.push(L.x,L.y,L.z),u.push(J/y),u.push(1-O/w),q+=1}}for(let O=0;O<w;O++)for(let X=0;X<y;X++){let J=f+X+F*O,tt=f+X+F*(O+1),W=f+(X+1)+F*(O+1),Q=f+(X+1)+F*O;a.push(J,tt,Q),a.push(tt,W,Q),z+=6}l.addGroup(p,z,E),p+=z,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ii=class i extends Ee{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,m=n*2+r,x=s+1,g=new k,d=new k;for(let v=0;v<=m;v++){let M=0,_=0,S=0,b=0;if(v<=n){let E=v/n,T=E*Math.PI/2;_=-h-t*Math.cos(T),S=t*Math.sin(T),b=-t*Math.cos(T),M=E*u}else if(v<=n+r){let E=(v-n)/r;_=-h+E*e,S=t,b=0,M=u+E*f}else{let E=(v-n-r)/n,T=E*Math.PI/2;_=h+t*Math.sin(T),S=t*Math.cos(T),b=t*Math.sin(T),M=u+f+E*u}let y=Math.max(0,Math.min(1,M/p)),w=0;v===0?w=-.5/s:v===m&&(w=.5/s);for(let E=0;E<=s;E++){let T=E/s,A=T*Math.PI*2,C=Math.sin(A),P=Math.cos(A);d.x=-S*P,d.y=_,d.z=S*C,l.push(d.x,d.y,d.z),g.set(-S*P,b,S*C),g.normalize(),a.push(g.x,g.y,g.z),c.push(T+w,y)}if(v>0){let E=(v-1)*x;for(let T=0;T<s;T++){let A=E+T,C=E+T+1,P=v*x+T,N=v*x+T+1;o.push(A,C,P),o.push(C,N,P)}}}this.setIndex(o),this.setAttribute("position",new kt(l,3)),this.setAttribute("normal",new kt(a,3)),this.setAttribute("uv",new kt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var pn=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],m=0,x=[],g=n/2,d=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new kt(u,3)),this.setAttribute("normal",new kt(f,3)),this.setAttribute("uv",new kt(p,2));function v(){let _=new k,S=new k,b=0,y=(e-t)/n;for(let w=0;w<=r;w++){let E=[],T=w/r,A=T*(e-t)+t;for(let C=0;C<=s;C++){let P=C/s,N=P*a+l,F=Math.sin(N),H=Math.cos(N);S.x=A*F,S.y=-T*n+g,S.z=A*H,u.push(S.x,S.y,S.z),_.set(F,y,H).normalize(),f.push(_.x,_.y,_.z),p.push(P,1-T),E.push(m++)}x.push(E)}for(let w=0;w<s;w++)for(let E=0;E<r;E++){let T=x[E][w],A=x[E+1][w],C=x[E+1][w+1],P=x[E][w+1];(t>0||E!==0)&&(h.push(T,A,P),b+=3),(e>0||E!==r-1)&&(h.push(A,C,P),b+=3)}c.addGroup(d,b,0),d+=b}function M(_){let S=m,b=new pe,y=new k,w=0,E=_===!0?t:e,T=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*T,0),f.push(0,T,0),p.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let N=C/s*a+l,F=Math.cos(N),H=Math.sin(N);y.x=E*H,y.y=g*T,y.z=E*F,u.push(y.x,y.y,y.z),f.push(0,T,0),b.x=F*.5+.5,b.y=H*.5*T+.5,p.push(b.x,b.y),m++}for(let C=0;C<s;C++){let P=S+C,N=A+C;_===!0?h.push(N,N+1,P):h.push(N+1,N,P),w+=3}c.addGroup(d,w,_===!0?1:2),d+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qa=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new kt(r,3)),this.setAttribute("normal",new kt(r.slice(),3)),this.setAttribute("uv",new kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(v){let M=new k,_=new k,S=new k;for(let b=0;b<e.length;b+=3)p(e[b+0],M),p(e[b+1],_),p(e[b+2],S),a(M,_,S,v)}function a(v,M,_,S){let b=S+1,y=[];for(let w=0;w<=b;w++){y[w]=[];let E=v.clone().lerp(_,w/b),T=M.clone().lerp(_,w/b),A=b-w;for(let C=0;C<=A;C++)C===0&&w===b?y[w][C]=E:y[w][C]=E.clone().lerp(T,C/A)}for(let w=0;w<b;w++)for(let E=0;E<2*(b-w)-1;E++){let T=Math.floor(E/2);E%2===0?(f(y[w][T+1]),f(y[w+1][T]),f(y[w][T])):(f(y[w][T+1]),f(y[w+1][T+1]),f(y[w+1][T]))}}function c(v){let M=new k;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new k;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=g(v)/2/Math.PI+.5,S=d(v)/Math.PI+.5;o.push(_,1-S)}m(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],_=o[v+2],S=o[v+4],b=Math.max(M,_,S),y=Math.min(M,_,S);b>.9&&y<.1&&(M<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function p(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function m(){let v=new k,M=new k,_=new k,S=new k,b=new pe,y=new pe,w=new pe;for(let E=0,T=0;E<r.length;E+=9,T+=6){v.set(r[E+0],r[E+1],r[E+2]),M.set(r[E+3],r[E+4],r[E+5]),_.set(r[E+6],r[E+7],r[E+8]),b.set(o[T+0],o[T+1]),y.set(o[T+2],o[T+3]),w.set(o[T+4],o[T+5]),S.copy(v).add(M).add(_).divideScalar(3);let A=g(S);x(b,T+0,v,A),x(y,T+2,M,A),x(w,T+4,_,A)}}function x(v,M,_,S){S<0&&v.x===1&&(o[M]=v.x-1),_.x===0&&_.z===0&&(o[M]=S/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function d(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Fs=class i extends qa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var hi=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],m=[],x=[],g=[];for(let d=0;d<h;d++){let v=d*f-o;for(let M=0;M<c;M++){let _=M*u-r;m.push(_,-v,0),x.push(0,0,1),g.push(M/l),g.push(1-d/a)}}for(let d=0;d<a;d++)for(let v=0;v<l;v++){let M=v+c*d,_=v+c*(d+1),S=v+1+c*(d+1),b=v+1+c*d;p.push(M,_,b),p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},bo=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let l=[],a=[],c=[],h=[],u=t,f=(e-t)/s,p=new k,m=new pe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let d=r+g/n*o;p.x=u*Math.cos(d),p.y=u*Math.sin(d),a.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let g=x*(n+1);for(let d=0;d<n;d++){let v=d+g,M=v,_=v+n+1,S=v+n+2,b=v+1;l.push(M,_,b),l.push(_,S,b)}}this.setIndex(l),this.setAttribute("position",new kt(a,3)),this.setAttribute("normal",new kt(c,3)),this.setAttribute("uv",new kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var _n=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new k,f=new k,p=[],m=[],x=[],g=[];for(let d=0;d<=n;d++){let v=[],M=d/n,_=o+M*l,S=t*Math.cos(_),b=Math.sqrt(t*t-S*S),y=0;d===0&&o===0?y=.5/e:d===n&&a===Math.PI&&(y=-.5/e);for(let w=0;w<=e;w++){let E=w/e,T=s+E*r;u.x=-b*Math.cos(T),u.y=S,u.z=b*Math.sin(T),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+y,1-M),v.push(c++)}h.push(v)}for(let d=0;d<n;d++)for(let v=0;v<e;v++){let M=h[d][v+1],_=h[d][v],S=h[d+1][v],b=h[d+1][v+1];(d!==0||o>0)&&p.push(M,_,b),(d!==n-1||a<Math.PI)&&p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new kt(m,3)),this.setAttribute("normal",new kt(x,3)),this.setAttribute("uv",new kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ki=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new k,p=new k,m=new k;for(let x=0;x<=n;x++){let g=o+x/n*l;for(let d=0;d<=s;d++){let v=d/s*r;p.x=(t+e*Math.cos(g))*Math.cos(v),p.y=(t+e*Math.cos(g))*Math.sin(v),p.z=e*Math.sin(g),c.push(p.x,p.y,p.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(p,f).normalize(),h.push(m.x,m.y,m.z),u.push(d/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let d=(s+1)*x+g-1,v=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,_=(s+1)*x+g;a.push(d,v,_),a.push(v,M,_)}this.setIndex(a),this.setAttribute("position",new kt(c,3)),this.setAttribute("normal",new kt(h,3)),this.setAttribute("uv",new kt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function or(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ju(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ju(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function si(i){let t={};for(let e=0;e<i.length;e++){let n=or(i[e]);for(let s in n)t[s]=n[s]}return t}function Ju(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}var kf={clone:or,merge:si},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new be().setHex(s.value);break;case"v2":this.uniforms[n].value=new pe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new At().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Xa=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},So=class extends ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Yl,this.normalScale=new pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ir=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Af,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends Us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case nh:r=t,l=2*e-n;break;case ih:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case nh:o=t,a=2*n-e;break;case ih:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(n-e)/(s-e),x=m*m,g=x*m,d=-f*g+2*f*x-f*m,v=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-p)*g+(1.5+p)*x+.5*m,_=p*g-p*x;for(let S=0;S!==l;++S)r[S]=d*o[h+S]+v*o[c+S]+M*o[a+S]+_*o[u+S];return r}},$a=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},Ja=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ka=class extends Us{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let g=0;g!==l;++g)r[g]=o[c+g]*x+o[a+g]*m;return r}let f=l*2,p=t-1;for(let m=0;m!==l;++m){let x=o[c+m],g=o[a+m],d=p*f+m*2,v=u[d],M=u[d+1],_=t*f+m*2,S=h[_],b=h[_+1],y=em(n,e,v,S,s);r[m]=Gf(y,x,M,b,g)}return r}};function Gf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function tm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function em(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Gf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=tm(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var _i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wa(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $a(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ka(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ao:e=this.InterpolantFactoryMethodDiscrete;break;case Ba:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Ba;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wa(this.settings)&&(Ku(this.settings.inTangents,t),Ku(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wa(this.settings)&&(ju(this.settings.inTangents,t),ju(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){ye("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){ye("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Ep(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[p+m]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ju(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=Ba;var Os=class extends _i{constructor(t,e,n){super(t,e,n)}};Os.prototype.ValueTypeName="bool";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=ao;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="color";var Qa=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};Qa.prototype.ValueTypeName="number";var tl=class extends Us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Re.slerpFlat(r,0,o,c-l,o,c,a);return r}},wo=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};wo.prototype.ValueTypeName="quaternion";wo.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends _i{constructor(t,e,n){super(t,e,n)}};Bs.prototype.ValueTypeName="string";Bs.prototype.ValueBufferType=Array;Bs.prototype.DefaultInterpolation=ao;Bs.prototype.InterpolantFactoryMethodLinear=void 0;Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends _i{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="vector";var nl=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vf=new nl,il=class{constructor(t){this.manager=t!==void 0?t:Vf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var sl=class extends ci{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new be(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Qc=new At,Qu=new k,tf=new k,rl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pe(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ns,this._frameExtents=new pe(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qu),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Er||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ta=new k,Aa=new Re,qi=new k,To=class extends ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,Aa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ta,Aa,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Aa,qi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ls=new k,ef=new pe,nf=new pe,jn=class extends To{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return za*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-t/Ls.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tr=class extends To{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rh=class extends rl{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ao=class extends sl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ci.DEFAULT_UP),this.updateMatrix(),this.target=new ci,this.shadow=new rh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Mi=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Sr=-90,wr=1,Lr=class extends ci{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new jn(Sr,wr,t,e);s.layers=this.layers,this.add(s);let r=new jn(Sr,wr,t,e);r.layers=this.layers,this.add(r);let o=new jn(Sr,wr,t,e);o.layers=this.layers,this.add(o);let l=new jn(Sr,wr,t,e);l.layers=this.layers,this.add(l);let a=new jn(Sr,wr,t,e);a.layers=this.layers,this.add(a);let c=new jn(Sr,wr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},ol=class extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uh="\\[\\]\\.:\\/",nm=new RegExp("["+Uh+"]","g"),Oh="[^"+Uh+"]",im="[^"+Uh.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",Oh),rm=/(WCOD+)?/.source.replace("WCOD",im),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),lm=new RegExp("^"+sm+rm+om+am+"$"),cm=["material","materials","bones","map"],Ea=["__proto__","constructor","prototype"],oh=class{constructor(t,e,n){let s=n||Sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=lm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ea.includes(n)||Ea.includes(e.objectIndex)||Ea.includes(s)||Ea.includes(r)){ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=oh;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Nv=new Float32Array(1);var Hh=class Hh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Hh.prototype.isMatrix2=!0;var ah=Hh;var ms=hm();function hm(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function um(i){Math.abs(i)>65504&&_e("DataUtils.toHalfFloat(): Value out of range."),i=ke(i,-65504,65504),ms.floatView[0]=i;let t=ms.uint32View[0],e=t>>23&511;return ms.baseTable[e]+((t&8388607)>>ms.shiftTable[e])}function fm(i){let t=i>>10;return ms.uint32View[0]=ms.mantissaTable[ms.offsetTable[t]+(i&1023)]+ms.exponentTable[t],ms.floatView[0]}var er=class{static toHalfFloat(t){return um(t)}static fromHalfFloat(t){return fm(t)}};function Bh(i,t,e,n){let s=dm(n);switch(e){case Ah:return i*t;case Ur:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case ts:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:case _l:return Math.max(i,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case bl:case wl:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case No:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fo:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(i){switch(i){case Zn:case bh:return{byteLength:1,components:1};case Fr:case Sh:case Gn:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case bi:case ul:case Si:return{byteLength:4,components:1};case wh:case Th:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hd(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function mm(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let x=f[p],g=f[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,f[p]=g)}f.length=p+1;for(let m=0,x=f.length;m<x;m++){let g=f[m];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ym=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Sm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zm=`#define PI 3.141592653589793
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
} // validated`,km=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,a0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f0=`PhysicalMaterial material;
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
#endif`,d0=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,p0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,S0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,T0=`#if defined( USE_POINTS_UV )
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
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R0=`#if defined( USE_MORPHCOLORS )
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
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,N0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,k0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,V0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,J0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tg=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,bg=`#if DEPTH_PACKING == 3200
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
}`,Sg=`#define DISTANCE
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
}`,wg=`#define DISTANCE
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`uniform float scale;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Ng=`#define MATCAP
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
}`,Fg=`#define NORMAL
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
}`,Ug=`#define NORMAL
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
}`,Og=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,zg=`#define STANDARD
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
}`,kg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Vg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:ym,alphatest_fragment:_m,alphatest_pars_fragment:Mm,aomap_fragment:bm,aomap_pars_fragment:Sm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Am,beginnormal_vertex:Em,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Nm,color_fragment:Fm,color_pars_fragment:Um,color_pars_vertex:Om,color_vertex:Bm,common:zm,defaultnormal_vertex:km,displacementmap_pars_vertex:Gm,displacementmap_vertex:Vm,emissivemap_fragment:Hm,emissivemap_pars_fragment:Wm,colorspace_fragment:qm,colorspace_pars_fragment:Xm,envmap_fragment:Ym,envmap_common_pars_fragment:Zm,envmap_pars_fragment:$m,envmap_pars_vertex:Jm,envmap_physical_pars_fragment:a0,envmap_vertex:Km,fog_vertex:jm,fog_pars_vertex:Qm,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:o0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:f0,lights_physical_pars_fragment:d0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:_0,logdepthbuf_vertex:M0,map_fragment:b0,map_pars_fragment:S0,map_particle_fragment:w0,map_particle_pars_fragment:T0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:E0,morphinstance_vertex:C0,morphcolor_vertex:R0,morphnormal_vertex:P0,morphtarget_pars_vertex:I0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:N0,normal_pars_fragment:F0,normal_pars_vertex:U0,normal_vertex:O0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:z0,clearcoat_normal_fragment_maps:k0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:V0,opaque_fragment:H0,packing:W0,premultiplied_alpha_fragment:q0,project_vertex:X0,dithering_fragment:Y0,dithering_pars_fragment:Z0,roughnessmap_fragment:$0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:tg,skinbase_vertex:eg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:og,tonemapping_fragment:ag,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:fg,uv_vertex:dg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:yg,cube_frag:_g,depth_vert:Mg,depth_frag:bg,distance_vert:Sg,distance_frag:wg,equirect_vert:Tg,equirect_frag:Ag,linedashed_vert:Eg,linedashed_frag:Cg,meshbasic_vert:Rg,meshbasic_frag:Pg,meshlambert_vert:Ig,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Ng,meshnormal_vert:Fg,meshnormal_frag:Ug,meshphong_vert:Og,meshphong_frag:Bg,meshphysical_vert:zg,meshphysical_frag:kg,meshtoon_vert:Gg,meshtoon_frag:Vg,points_vert:Hg,points_frag:Wg,shadow_vert:qg,shadow_frag:Xg,sprite_vert:Yg,sprite_frag:Zg},zo=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:ir});r.uniforms.tEquirect.value=e;let o=new Pe(s,r),l=e.minFilter;return e.minFilter===Qn&&(e.minFilter=xn),new Lr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Lr(1,10,null),this._boxMesh=new Pe(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===_s||t.mapping===zs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,t,e){return new zo(i,{minFilter:Qn,generateMipmaps:t,type:Gn,colorSpace:lo,depthBuffer:e})}function zr(i,t,e){return new Ke({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Yn,blending:ir,depthTest:!1,depthWrite:!1})}function Hf(i){return zr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wf(i){return zr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $g=256,qf=256,Jg=512,Xh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Zl(6/r),16),$g),l=Math.min(2*o,qf),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=jl(o,!1,!1),n.texture.minFilter=xn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Kg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===_s||t.mapping===zs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Zl(s),qf),Jg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Kg(){return zr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Yt={common:{diffuse:{value:new be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new be(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new be(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ns={basic:{uniforms:si([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:si([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new be(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:si([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new be(0)},specular:{value:new be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:si([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:si([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new be(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:si([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:si([Yt.points,Yt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:si([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:si([Yt.common,Yt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:si([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:si([Yt.sprite,Yt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:si([Yt.common,Yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:si([Yt.lights,Yt.fog,{color:{value:new be(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};ns.physical={uniforms:si([ns.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new be(0)},specularColor:{value:new be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var $l={r:0,b:0,g:0},jg=new At,ud=new ve;ud.set(-1,0,0,0,1,0,0,0,1);function Qg(i,t,e,n,s,r){let o=new be(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,m=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let y=b.mapping;(y===_s||y===zs||y===Co||y===Ro)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(S):b=t.get(b)}return b}function g(S){let b=S.background,y=p.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(S,y));let w=S.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==w){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;m===null&&(m=new Xh(i)),y.renderTarget=m.fromTexture(b,w,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=w}return y.renderTarget.texture}function d(S){let b=!1,y=x(S);y===null?M(o,l):y&&y.isColor&&(M(y,1),b=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(S,b){let y=x(b);y&&y.isCubeTexture?(c===void 0&&(c=new Pe(new rn(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:or(ns.backgroundCube.uniforms),vertexShader:ns.backgroundCube.vertexShader,fragmentShader:ns.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(jg.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=We.getTransfer(y.colorSpace)!==ln,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(a===void 0&&(a=new Pe(new hi(2,2),new Ke({name:"BackgroundMaterial",uniforms:or(ns.background.uniforms),vertexShader:ns.background.vertexShader,fragmentShader:ns.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=y,a.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,a.material.toneMapped=We.getTransfer(y.colorSpace)!==ln,y.matrixAutoUpdate===!0&&y.updateMatrix(),a.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),a.layers.enableAll(),S.unshift(a,a.geometry,a.material,0,0,null))}function M(S,b){S.getRGB($l,Fh(i)),e.buffers.color.setClear($l.r,$l.g,$l.b,b,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),l=b,M(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,M(o,l)},render:d,addToRenderList:v,dispose:_}}function t1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(A,C,P,N,F){let H=!1,q=u(A,N,P,C);r!==q&&(r=q,c(r.object)),H=p(A,N,P,F),H&&m(A,N,P,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,_(A,C,P,N),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function a(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,C,P,N){let F=N.wireframe===!0,H=n[C.id];H===void 0&&(H={},n[C.id]=H);let q=A.isInstancedMesh===!0?A.id:0,z=H[q];z===void 0&&(z={},H[q]=z);let L=z[P.id];L===void 0&&(L={},z[P.id]=L);let O=L[F];return O===void 0&&(O=f(a()),L[F]=O),O}function f(A){let C=[],P=[],N=[];for(let F=0;F<e;F++)C[F]=0,P[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:P,attributeDivisors:N,object:A,attributes:{},index:null}}function p(A,C,P,N){let F=r.attributes,H=C.attributes,q=0,z=P.getAttributes();for(let L in z)if(z[L].location>=0){let X=F[L],J=H[L];if(J===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),X===void 0||X.attribute!==J||J&&X.data!==J.data)return!0;q++}return r.attributesNum!==q||r.index!==N}function m(A,C,P,N){let F={},H=C.attributes,q=0,z=P.getAttributes();for(let L in z)if(z[L].location>=0){let X=H[L];X===void 0&&(L==="instanceMatrix"&&A.instanceMatrix&&(X=A.instanceMatrix),L==="instanceColor"&&A.instanceColor&&(X=A.instanceColor));let J={};J.attribute=X,X&&X.data&&(J.data=X.data),F[L]=J,q++}r.attributes=F,r.attributesNum=q,r.index=N}function x(){let A=r.newAttributes;for(let C=0,P=A.length;C<P;C++)A[C]=0}function g(A){d(A,0)}function d(A,C){let P=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;P[A]=1,N[A]===0&&(i.enableVertexAttribArray(A),N[A]=1),F[A]!==C&&(i.vertexAttribDivisor(A,C),F[A]=C)}function v(){let A=r.newAttributes,C=r.enabledAttributes;for(let P=0,N=C.length;P<N;P++)C[P]!==A[P]&&(i.disableVertexAttribArray(P),C[P]=0)}function M(A,C,P,N,F,H,q){q===!0?i.vertexAttribIPointer(A,C,P,F,H):i.vertexAttribPointer(A,C,P,N,F,H)}function _(A,C,P,N){x();let F=N.attributes,H=P.getAttributes(),q=C.defaultAttributeValues;for(let z in H){let L=H[z];if(L.location>=0){let O=F[z];if(O===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),O!==void 0){let X=O.normalized,J=O.itemSize,tt=t.get(O);if(tt===void 0)continue;let W=tt.buffer,Q=tt.type,B=tt.bytesPerElement,Y=Q===i.INT||Q===i.UNSIGNED_INT||O.gpuType===ul;if(O.isInterleavedBufferAttribute){let Z=O.data,at=Z.isInterleavedBuffer===!0?Z.stride:Z.itemSize,xt=O.offset;if(Z.isInstancedInterleavedBuffer||Z.isInstancedBufferAttribute){for(let wt=0;wt<L.locationSize;wt++)d(L.location+wt,Z.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let wt=0;wt<L.locationSize;wt++)g(L.location+wt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let wt=0;wt<L.locationSize;wt++)M(L.location+wt,J/L.locationSize,Q,X,at*B,(xt+J/L.locationSize*wt)*B,Y)}else{if(O.isInstancedBufferAttribute){for(let Z=0;Z<L.locationSize;Z++)d(L.location+Z,O.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Z=0;Z<L.locationSize;Z++)g(L.location+Z);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Z=0;Z<L.locationSize;Z++)M(L.location+Z,J/L.locationSize,Q,X,J*B,J/L.locationSize*Z*B,Y)}}else if(q!==void 0){let X=q[z];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(L.location,X);break;case 3:i.vertexAttrib3fv(L.location,X);break;case 4:i.vertexAttrib4fv(L.location,X);break;default:i.vertexAttrib1fv(L.location,X)}}}}v()}function S(){E();for(let A in n){let C=n[A];for(let P in C){let N=C[P];for(let F in N){let H=N[F];for(let q in H)h(H[q].object),delete H[q];delete N[F]}}delete n[A]}}function b(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let P in C){let N=C[P];for(let F in N){let H=N[F];for(let q in H)h(H[q].object),delete H[q];delete N[F]}}delete n[A.id]}function y(A){for(let C in n){let P=n[C];for(let N in P){let F=P[N];if(F[A.id]===void 0)continue;let H=F[A.id];for(let q in H)h(H[q].object),delete H[q];delete F[A.id]}}}function w(A){for(let C in n){let P=n[C],N=A.isInstancedMesh===!0?A.id:0,F=P[N];if(F!==void 0){for(let H in F){let q=F[H];for(let z in q)h(q[z].object),delete q[z];delete F[H]}delete P[N],Object.keys(P).length===0&&delete n[C]}}}function E(){T(),o=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function e1(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function n1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ii&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let w=y===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Zn&&y!==Si&&!w&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(_e("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:S,samples:b}}function i1(i){let t=this,e=null,n=0,s=!1,r=!1,o=new vi,l=new ve,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,d=i.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:n,M=v*4,_=d.clippingState||null;a.value=_,_=h(m,f,M,p);for(let S=0;S!==M;++S)_[S]=e[S];d.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=a.value,m!==!0||g===null){let d=p+x*4,v=f.matrixWorldInverse;l.getNormalMatrix(v),(g===null||g.length<d)&&(g=new Float32Array(d));for(let M=0,_=p;M!==x;++M,_+=4)o.copy(u[M]).applyMatrix4(v,l),o.normal.toArray(g,_),g[_+3]=o.constant}a.value=g,a.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Xf=256,s1=3,r1=20,fd=256,dd=16,o1=3,a1=new k,l1=new be,Br=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=a1}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,m=a.autoClearStencil,x=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,x===null&&(t.background=a.getClearColor(l1));let g=new Lr(n,s,h);return g.position.copy(l),g.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xf,Zl(t))}_fromTexture(t,e){t.mapping===_s||t.mapping===zs?this._setSize(t.image.length===0?Xf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),n=Math.log2(t)-s1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=c1(),this._integrationMaterial=h1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dd);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-o1)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(fd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=u1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function c1(){return zr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fd}u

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
	`)}function h1(){return zr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dd}},`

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
	`)}function u1(){return zr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${r1}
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
	`)}function f1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Co||p===Ro)if(t.has(f)){let m=t.get(f).texture;return l(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new zo(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",c),l(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===Co||p===Ro,x=p===_s||p===zs;if(m||x){let g=e.get(f),d=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==d)return n===null&&(n=new Br(i)),g=m?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||x&&v&&a(v)?(n===null&&(n=new Br(i)),g=m?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function l(f,p){return p===Co?f.mapping=_s:p===Ro&&(f.mapping=zs),f}function a(f){let p=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function d1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Yi("WebGLRenderer: "+n+" extension not supported."),s}}}function p1(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function l(m){a(m.target)}function a(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",l),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",l),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function u(m){let x=m.index,g=m.attributes.position,d=0;if(g===void 0)return;let v=x!==null?x.count:g.count-1,M=g.count>=65535?go:mo,_=new M(Math.ceil(v/3)*6,1),S=_.array;if(x!==null){let y=x.array;d=x.version;for(let w=0,E=0;w<v;w+=3){let T=y[w+0],A=y[w+1],C=y[w+2];S[E++]=T,S[E++]=A,S[E++]=A,S[E++]=C,S[E++]=C,S[E++]=T}}else{d=g.version;for(let y=0,w=0;y<v;y+=3){let E=y+0,T=y+1,A=y+2;S[w++]=E,S[w++]=T,S[w++]=T,S[w++]=A,S[w++]=A,S[w++]=E}}_.version=d;let b=r.get(m);b&&t.remove(b),r.set(m,_)}function f(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&u(m)}else u(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&a(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function m1(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let x=0;for(let g=0;g<p;g++)x+=f[g];e.update(x,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function g1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:ye("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function x1(i,t,e){let n=new WeakMap,s=new sn;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let E=function(){y.dispose(),n.delete(l),l.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,x=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],d=l.morphAttributes.normal||[],v=l.morphAttributes.color||[],M=0;p===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let _=l.attributes.position.count*M,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*u),y=new uo(b,_,S,u);y.type=Si,y.needsUpdate=!0;let w=M*4;for(let T=0;T<u;T++){let A=g[T],C=d[T],P=v[T],N=_*S*4*T;for(let F=0;F<A.count;F++){let H=F*w;p===!0&&(s.fromBufferAttribute(A,F),b[N+H+0]=s.x,b[N+H+1]=s.y,b[N+H+2]=s.z,b[N+H+3]=0),m===!0&&(s.fromBufferAttribute(C,F),b[N+H+4]=s.x,b[N+H+5]=s.y,b[N+H+6]=s.z,b[N+H+7]=0),x===!0&&(s.fromBufferAttribute(P,F),b[N+H+8]=s.x,b[N+H+9]=s.y,b[N+H+10]=s.z,b[N+H+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new pe(_,S)},n.set(l,f),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let m=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",m),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function v1(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var y1={[dh]:"LINEAR_TONE_MAPPING",[ph]:"REINHARD_TONE_MAPPING",[mh]:"CINEON_TONE_MAPPING",[gh]:"ACES_FILMIC_TONE_MAPPING",[vh]:"AGX_TONE_MAPPING",[yh]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function _1(i,t,e,n,s,r){let o=new Xn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Ee;h.setAttribute("position",new kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kt([0,2,0,0,2,0],2));let u=new Xa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pe(h,u),p=new tr(-1,1,1,-1,0,1),m=null,x=null,g=!1,d,v=null,M=[],_=!1,S=performance.now();this.setSize=function(b,y){o.setSize(b,y),l!==null&&l.setSize(b,y),a!==null&&a.setSize(b,y);for(let w=0;w<M.length;w++){let E=M[w];E.setSize&&E.setSize(b,y)}},this.setEffects=function(b){M=b,_=M.length>0&&M[0].isRenderPass===!0;let y=o.width,w=o.height;M.length>0&&l===null&&(l=new Xn(y,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),a=new Xn(y,w,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&M.some(T=>T.needsDepthTexture===!0);E!==(o.depthTexture!==null)&&(E===!0&&c===null&&(c=new zi(y,w),r===!0&&(c.format=Qi,c.type=rr)),o.dispose(),o.depthTexture=E?c:null,o.resolveDepthBuffer=E,o.storeMultisampledDepthBuffer=E);for(let T=0;T<M.length;T++){let A=M[T];A.setSize&&A.setSize(y,w),E&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,y){if(g||b.toneMapping===Li&&M.length===0)return!1;if(v=y,y!==null){let w=y.width,E=y.height;(o.width!==w||o.height!==E)&&this.setSize(w,E)}return _===!1&&b.setRenderTarget(o),d=b.toneMapping,b.toneMapping=Li,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=d,g=!0;let y=performance.now(),w=(y-S)/1e3;S=y;let E=o,T=l;for(let A=0;A<M.length;A++){let C=M[A];C.enabled!==!1&&(C.render(b,T,E,w),C.needsSwap!==!1&&(E=T,T=T===l?a:l))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},We.getTransfer(m)===ln&&(u.defines.SRGB_TRANSFER="");let A=y1[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(v),b.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var pd=new ai,md=new zi(1,1),gd=new _o(1),xd=new uo,vd=new Va,yd=new vo,Yf=[],Zf=[],$f=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function kr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yf[s];if(r===void 0&&(r=new Float32Array(s),Yf[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Hn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tc(i,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2fv(this.addr,t),Hn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;i.uniform3fv(this.addr,t),Hn(e,t)}}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4fv(this.addr,t),Hn(e,t)}}function T1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;Kf.set(n),i.uniformMatrix2fv(this.addr,!1,Kf),Hn(e,n)}}function A1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),Hn(e,n)}}function E1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(Vn(e,n))return;$f.set(n),i.uniformMatrix4fv(this.addr,!1,$f),Hn(e,n)}}function C1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2iv(this.addr,t),Hn(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3iv(this.addr,t),Hn(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4iv(this.addr,t),Hn(e,t)}}function L1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function D1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;i.uniform2uiv(this.addr,t),Hn(e,t)}}function N1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;i.uniform3uiv(this.addr,t),Hn(e,t)}}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;i.uniform4uiv(this.addr,t),Hn(e,t)}}function ec(i){return i.version===0&&(i.compareFunction=Ih,i.needsUpdate=!0),i}function U1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ec(md):r=pd,e.setTexture2D(t||r,s)}function O1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vd,s)}function B1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ec(gd):r=yd,e.setTextureCube(t||r,s)}function z1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xd,s)}function k1(i){switch(i){case 5126:return M1;case 35664:return b1;case 35665:return S1;case 35666:return w1;case 35674:return T1;case 35675:return A1;case 35676:return E1;case 5124:case 35670:return C1;case 35667:case 35671:return R1;case 35668:case 35672:return P1;case 35669:case 35673:return I1;case 5125:return L1;case 36294:return D1;case 36295:return N1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return U1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}function G1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){let e=kr(t,this.size,2);i.uniform2fv(this.addr,e)}function H1(i,t){let e=kr(t,this.size,3);i.uniform3fv(this.addr,e)}function W1(i,t){let e=kr(t,this.size,4);i.uniform4fv(this.addr,e)}function q1(i,t){let e=kr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function X1(i,t){let e=kr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y1(i,t){let e=kr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Z1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function J1(i,t){i.uniform3iv(this.addr,t)}function K1(i,t){i.uniform4iv(this.addr,t)}function j1(i,t){i.uniform1uiv(this.addr,t)}function Q1(i,t){i.uniform2uiv(this.addr,t)}function tx(i,t){i.uniform3uiv(this.addr,t)}function ex(i,t){i.uniform4uiv(this.addr,t)}function nx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ec(md):o=pd;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function ix(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vd,r[o])}function sx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ec(gd):o=yd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function rx(i,t,e){let n=this.cache,s=t.length,r=tc(e,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||xd,r[o])}function ox(i){switch(i){case 5126:return G1;case 35664:return V1;case 35665:return H1;case 35666:return W1;case 35674:return q1;case 35675:return X1;case 35676:return Y1;case 5124:case 35670:return Z1;case 35667:case 35671:return $1;case 35668:case 35672:return J1;case 35669:case 35673:return K1;case 5125:return j1;case 36294:return Q1;case 36295:return tx;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=k1(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ox(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function jf(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),o=Wh.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){jf(e,c===void 0?new Yh(l,i,t):new Zh(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new $h(l),jf(e,u)),e=u}}}var Or=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);ax(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Qf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var lx=37297,cx=0;function hx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var td=new ve;function ux(i){We._getMatrix(td,We.workingColorSpace,i);let t=`mat3( ${td.elements.map(e=>e.toFixed(4))} )`;switch(We.getTransfer(i)){case co:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ed(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+hx(i.getShaderSource(t),l)}else return r}function fx(i,t){let e=ux(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dx={[dh]:"Linear",[ph]:"Reinhard",[mh]:"Cineon",[gh]:"ACESFilmic",[vh]:"AgX",[yh]:"Neutral",[xh]:"Custom"};function px(i,t){let e=dx[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new k;function mx(){We.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bo).join(`
`)}function xx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Bo(i){return i!==""}function nd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function id(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(yx,_x)}function _x(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(Mx,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Sx={[nr]:"SHADOWMAP_TYPE_PCF",[Dr]:"SHADOWMAP_TYPE_VSM"};function wx(i){return Sx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Tx={[zs]:"ENVMAP_MODE_REFRACTION"};function Ax(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Tx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ex={[fh]:"ENVMAP_BLENDING_MULTIPLY",[Sf]:"ENVMAP_BLENDING_MIX",[wf]:"ENVMAP_BLENDING_ADD"};function Cx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ex[i.combine]||"ENVMAP_BLENDING_NONE"}function Rx(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=wx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ax(e),u=Cx(e),f=gx(e),p=xx(r),m=s.createProgram(),x,g,d=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bo).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bo).join(`
`),g.length>0&&(g+=`
`)):(x=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bo).join(`
`),g=[rd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Li?"#define TONE_MAPPING":"",e.toneMapping!==Li?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Li?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,fx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bo).join(`
`)),o=Jh(o),o=nd(o,e),o=id(o,e),l=Jh(l),l=nd(l,e),l=id(l,e),o=sd(o),l=sd(l),e.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=d+x+o,M=d+g+l,_=Qf(s,s.VERTEX_SHADER,v),S=Qf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,_),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(_)||"",P=s.getShaderInfoLog(S)||"",N=A.trim(),F=C.trim(),H=P.trim(),q=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,_,S);else{let L=ed(s,_,"vertex"),O=ed(s,S,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+N+`
`+L+`
`+O)}else N!==""?_e("WebGLProgram: Program Info Log:",N):(F===""||H==="")&&(z=!1);z&&(T.diagnostics={runnable:q,programLog:N,vertexShader:{log:F,prefix:x},fragmentShader:{log:H,prefix:g}})}s.deleteShader(_),s.deleteShader(S),y=new Or(s,m),w=vx(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(m,lx)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=S,this}var Px=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}};function Ix(i){return i===ts||i===No||i===Fo}function Lx(i,t,e,n,s,r){let o=new fo,l=new Kh,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return a.add(y),y===0?"uv":`uv${y}`}function m(y,w,E,T,A,C){let P=T.fog,N=A.geometry,F=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,H=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,q=t.get(y.envMap||F,H),z=f[y.type],L=n.precision;y.precision!==null&&(L=n.getMaxPrecision(y.precision),L!==y.precision&&_e("WebGLProgram.getParameters:",y.precision,"not supported, using",L,"instead."));let O=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,X=O!==void 0?O.length:0,J=0;N.morphAttributes.position!==void 0&&(J=1),N.morphAttributes.normal!==void 0&&(J=2),N.morphAttributes.color!==void 0&&(J=3);let tt,W,Q,B;if(z){let Vt=ns[z];tt=Vt.vertexShader,W=Vt.fragmentShader}else{tt=y.vertexShader,W=y.fragmentShader;let Vt=l.getVertexShaderStage(y),Te=l.getFragmentShaderStage(y);l.update(y,Vt,Te),Q=Vt.id,B=Te.id}let Y=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),at=A.isInstancedMesh===!0,xt=A.isBatchedMesh===!0,wt=!!y.map,ie=!!y.matcap,Kt=!!q,Gt=Kt&&q.isPMREMTexture===!0,Tt=!!y.aoMap,it=!!y.lightMap,mt=!!y.bumpMap&&y.wireframe===!1,St=!!y.normalMap,Wt=!!y.displacementMap,ae=!!y.emissiveMap,le=!!y.metalnessMap,Ze=!!y.roughnessMap,qe=y.anisotropy>0,j=y.clearcoat>0,mn=y.diffuseRoughness>0,$e=y.dispersion>0,on=y.retroreflectivity>0,Lt=y.iridescence>0,Dn=y.sheen>0,ue=y.transmission>0,de=qe&&!!y.anisotropyMap,G=j&&!!y.clearcoatMap,I=j&&!!y.clearcoatNormalMap,et=j&&!!y.clearcoatRoughnessMap,Mt=mn&&!!y.diffuseRoughnessMap,dt=Lt&&!!y.iridescenceMap,Et=Lt&&!!y.iridescenceThicknessMap,Ct=Dn&&!!y.sheenColorMap,lt=Dn&&!!y.sheenRoughnessMap,ct=!!y.specularMap,Pt=!!y.specularColorMap,Jt=!!y.specularIntensityMap,D=ue&&!!y.transmissionMap,ft=ue&&!!y.thicknessMap,ht=!!y.gradientMap,R=!!y.alphaMap,Dt=y.alphaTest>0,zt=!!y.alphaHash,Zt=!!y.extensions,_t=Li;y.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(_t=i.toneMapping);let Me=Gt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,jt={shaderID:z,shaderType:y.type,shaderName:y.name,vertexShader:tt,fragmentShader:W,defines:y.defines,customVertexShaderID:Q,customFragmentShaderID:B,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:L,batching:xt,batchingColor:xt&&A._colorsTexture!==null,instancing:at,instancingColor:at&&A.instanceColor!==null,instancingMorph:at&&A.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:wt,matcap:ie,envMap:Kt,envMapMode:Kt&&q.mapping,envMapPMREM:Gt,envMapMaxLod:Gt?Me.length-1:null,envMapSize:Gt?Me[0].width:null,aoMap:Tt,lightMap:it,bumpMap:mt,normalMap:St,displacementMap:Wt,emissiveMap:ae,normalMapObjectSpace:St&&y.normalMapType===Ef,normalMapTangentSpace:St&&y.normalMapType===Yl,packedNormalMap:St&&y.normalMapType===Yl&&Ix(y.normalMap.format),metalnessMap:le,roughnessMap:Ze,anisotropy:qe,anisotropyMap:de,clearcoat:j,clearcoatMap:G,clearcoatNormalMap:I,clearcoatRoughnessMap:et,diffuseRoughness:mn,diffuseRoughnessMap:Mt,dispersion:$e,retroreflection:on,iridescence:Lt,iridescenceMap:dt,iridescenceThicknessMap:Et,sheen:Dn,sheenColorMap:Ct,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Pt,specularIntensityMap:Jt,transmission:ue,transmissionMap:D,thicknessMap:ft,gradientMap:ht,opaque:y.transparent===!1&&y.blending===Nr&&y.alphaToCoverage===!1,alphaMap:R,alphaTest:Dt,alphaHash:zt,combine:y.combine,mapUv:wt&&p(y.map.channel),aoMapUv:Tt&&p(y.aoMap.channel),lightMapUv:it&&p(y.lightMap.channel),bumpMapUv:mt&&p(y.bumpMap.channel),normalMapUv:St&&p(y.normalMap.channel),displacementMapUv:Wt&&p(y.displacementMap.channel),emissiveMapUv:ae&&p(y.emissiveMap.channel),metalnessMapUv:le&&p(y.metalnessMap.channel),roughnessMapUv:Ze&&p(y.roughnessMap.channel),anisotropyMapUv:de&&p(y.anisotropyMap.channel),clearcoatMapUv:G&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:I&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(y.sheenRoughnessMap.channel),specularMapUv:ct&&p(y.specularMap.channel),specularColorMapUv:Pt&&p(y.specularColorMap.channel),specularIntensityMapUv:Jt&&p(y.specularIntensityMap.channel),transmissionMapUv:D&&p(y.transmissionMap.channel),thicknessMapUv:ft&&p(y.thicknessMap.channel),alphaMapUv:R&&p(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||qe),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(wt||R),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&St===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Z,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:J,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:wt&&y.map.isVideoTexture===!0&&We.getTransfer(y.map.colorSpace)===ln,decodeVideoTextureEmissive:ae&&y.emissiveMap.isVideoTexture===!0&&We.getTransfer(y.emissiveMap.colorSpace)===ln,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===je,flipSided:y.side===Yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Zt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&y.extensions.multiDraw===!0||xt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return jt.vertexUv1s=a.has(1),jt.vertexUv2s=a.has(2),jt.vertexUv3s=a.has(3),a.clear(),jt}function x(y){let w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(let E in y.defines)w.push(E),w.push(y.defines[E]);return y.isRawShaderMaterial===!1&&(g(w,y),d(w,y)),w.push(y.customProgramCacheKey),w.join()}function g(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function d(y,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let w=f[y.type],E;if(w){let T=ns[w];E=kf.clone(T.uniforms)}else E=y.uniforms;return E}function M(y,w){let E=h.get(w);return E!==void 0?++E.usedTimes:(E=new Rx(i,w,y,s),c.push(E),h.set(w,E)),E}function _(y){if(--y.usedTimes===0){let w=c.indexOf(y);c[w]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function S(y){l.remove(y)}function b(){l.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:S,programs:c,dispose:b}}function Dx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function od(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ad(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,m,x,g,d){let v=i[t];return v===void 0?(v={id:f.id,object:f,geometry:p,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:g,group:d},i[t]=v):(v.id=f.id,v.object=f,v.geometry=p,v.material=m,v.materialVariant=o(f),v.groupOrder=x,v.renderOrder=f.renderOrder,v.z=g,v.group=d),t++,v}function a(f,p,m,x,g,d,v){v.reversedDepth===!0&&(g=-g);let M=l(f,p,m,x,g,d);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function c(f,p,m,x,g,d){let v=l(f,p,m,x,g,d);m.transmission>0?n.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,p){e.length>1&&e.sort(f||Nx),n.length>1&&n.sort(p||od),s.length>1&&s.sort(p||od)}function u(){for(let f=t,p=i.length;f<p;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ad,i.set(n,[o])):s>=r.length?(o=new ad,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ux(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new be};break;case"SpotLight":e={position:new k,direction:new k,color:new be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new be,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new be,groundColor:new be};break;case"RectAreaLight":e={color:new be,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function Ox(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Bx=0;function zx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kx(i){let t=new Ux,e=Ox(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new k,r=new At,o=new At;function l(c){let h=0,u=0,f=0,p=0,m=0,x=0,g=0,d=0,v=0,M=0,_=0,S=0,b=0,y=0,w=0,E=0;c.sort(zx);for(let A=0,C=c.length;A<C;A++){let P=c[A],N=P.color,F=P.intensity,H=P.distance,q=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ts?q=P.shadow.map.texture:q=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=N.r*F,u+=N.g*F,f+=N.b*F;else if(P.isSunLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,O=e.get(P);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[m]=O,n.sunShadowMap[m]=q;let X=L.getViewportCount();for(let J=0;J<X;J++)n.sunShadowMatrix[x+J]=L.getMatrix(J),n.sunShadowCascade[x+J]=L._cascadeData[J];x+=X,m++}n.sun[p]=z,p++}else if(P.isDirectionalLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let L=P.shadow,O=e.get(P);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,n.directionalShadow[g]=O,n.directionalShadowMap[g]=q,n.directionalShadowMatrix[g]=P.shadow.matrix,S++}n.directional[g]=z,g++}else if(P.isSpotLight){let z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(N).multiplyScalar(F),z.distance=H,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[v]=z;let L=P.shadow;if(P.map&&(n.spotLightMap[w]=P.map,w++,L.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[v]=L.matrix,P.castShadow){let O=e.get(P);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,n.spotShadow[v]=O,n.spotShadowMap[v]=q,y++}v++}else if(P.isRectAreaLight){let z=t.get(P);z.color.copy(N).multiplyScalar(F),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[M]=z,M++}else if(P.isPointLight){let z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){let L=P.shadow,O=e.get(P);O.shadowIntensity=L.intensity,O.shadowBias=L.bias,O.shadowNormalBias=L.normalBias,O.shadowRadius=L.radius,O.shadowMapSize=L.mapSize,O.shadowCameraNear=L.camera.near,O.shadowCameraFar=L.camera.far,n.pointShadow[d]=O,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=P.shadow.matrix,b++}n.point[d]=z,d++}else if(P.isHemisphereLight){let z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(F),z.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[_]=z,_++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==M||T.hemiLength!==_||T.numSunShadows!==m||T.numDirectionalShadows!==S||T.numPointShadows!==b||T.numSpotShadows!==y||T.numSpotMaps!==w)&&(n.sun.length=p,n.directional.length=g,n.spot.length=v,n.rectArea.length=M,n.point.length=d,n.hemi.length=_,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,T.sunLength=p,T.directionalLength=g,T.pointLength=d,T.spotLength=v,T.rectAreaLength=M,T.hemiLength=_,T.numSunShadows=m,T.numDirectionalShadows=S,T.numPointShadows=b,T.numSpotShadows=y,T.numSpotMaps=w,n.version=Bx++)}function a(c,h){let u=0,f=0,p=0,m=0,x=0,g=0,d=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),u++}else if(_.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),f++}else if(_.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(d),m++}else if(_.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(_.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let S=n.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(d),p++}else if(_.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(d),g++}}}return{setup:l,setupView:a,state:n}}function ld(i){let t=new kx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Gx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new ld(i),t.set(s,[l])):r>=o.length?(l=new ld(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Wx=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],qx=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],cd=new At,Oo=new k,qh=new k;function Xx(i,t,e){let n=new Ns,s=new pe,r=new pe,o=new sn,l=new Ir,a=new Ya,c={},h=e.maxTextureSize,u={[ji]:Yn,[Yn]:ji,[je]:je},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:Vx,fragmentShader:Hx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Ee;m.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Pe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let d=this.type;this.render=function(b,y,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===of&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let E=i.getRenderTarget(),T=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(ir),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=d!==this.type;P&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(F=>F.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,F=b.length;N<F;N++){let H=b[N],q=H.shadow;if(q===void 0){_e("WebGLShadowMap:",H,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let z=q.getFrameExtents();s.multiply(z),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,q.mapSize.y=r.y));let L=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=L,q.map===null||P===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Dr){if(H.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Xn(s.x,s.y,{format:ts,type:Gn,minFilter:xn,magFilter:xn,generateMipmaps:!1}),q.map.texture.name=H.name+".shadowMap",q.map.depthTexture=new zi(s.x,s.y,Si),q.map.depthTexture.name=H.name+".shadowMapDepth",q.map.depthTexture.format=Zi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Rn,q.map.depthTexture.magFilter=Rn}else H.isPointLight?(q.map=new zo(s.x),q.map.depthTexture=new _o(s.x,bi)):(q.map=new Xn(s.x,s.y),q.map.depthTexture=new zi(s.x,s.y,bi)),q.map.depthTexture.name=H.name+".shadowMap",q.map.depthTexture.format=Zi,this.type===nr?(q.map.depthTexture.compareFunction=L?Ph:Rh,q.map.depthTexture.minFilter=xn,q.map.depthTexture.magFilter=xn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Rn,q.map.depthTexture.magFilter=Rn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let O=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();H.isPointLight!==!0&&q.updateMatrices(H,w);let X=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:w.layers;for(let J=0;J<O;J++){let tt=q.getCamera(J);if(H.isPointLight){let W=q.camera,Q=q.matrix,B=H.distance||W.far;B!==W.far&&(W.far=B,W.updateProjectionMatrix()),Oo.setFromMatrixPosition(H.matrixWorld),W.position.copy(Oo),qh.copy(W.position),qh.add(Wx[J]),W.up.copy(qx[J]),W.lookAt(qh),W.updateMatrixWorld(),Q.makeTranslation(-Oo.x,-Oo.y,-Oo.z),cd.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),q._frustum.setFromProjectionMatrix(cd,W.coordinateSystem,W.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,J),i.clear();else{J===0&&(i.setRenderTarget(q.map),i.clear());let W=q.getViewport(J);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o)}n=q.getFrustum(J),_(y,w,tt,H,X,this.type)}q.isPointLightShadow!==!0&&this.type===Dr&&v(q,w),q.needsUpdate=!1}d=this.type,g.needsUpdate=!1,i.setRenderTarget(E,T,A)};function v(b,y){let w=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Xn(s.x,s.y,{format:ts,type:Gn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,w,f,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,w,p,x,null)}function M(b,y,w,E){let T=null,A=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)T=A;else if(T=w.isPointLight===!0?a:l,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=T.uuid,P=y.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let F=N[P];F===void 0&&(F=T.clone(),N[P]=F,y.addEventListener("dispose",S)),T=F}if(T.visible=y.visible,T.wireframe=y.wireframe,E===Dr?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:u[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,w.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let C=i.properties.get(T);C.light=w}return T}function _(b,y,w,E,T,A){if(b.visible===!1)return;if(b.layers.test(T)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&A===Dr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let N=t.update(b),F=b.material;if(Array.isArray(F)){let H=N.groups;for(let q=0,z=H.length;q<z;q++){let L=H[q],O=F[L.materialIndex];if(O&&O.visible){let X=M(b,O,E,A);b.onBeforeShadow(i,b,y,w,N,X,L),i.renderBufferDirect(w,null,N,X,b,L),b.onAfterShadow(i,b,y,w,N,X,L)}}}else if(F.visible){let H=M(b,F,E,A);b.onBeforeShadow(i,b,y,w,N,H,null),i.renderBufferDirect(w,null,N,H,b,null),b.onAfterShadow(i,b,y,w,N,H,null)}}let P=b.children;for(let N=0,F=P.length;N<F;N++)_(P[N],y,w,E,T,A)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let E=c[w],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function Yx(i,t){function e(){let D=!1,ft=new sn,ht=null,R=new sn(0,0,0,0);return{setMask:function(Dt){ht!==Dt&&!D&&(i.colorMask(Dt,Dt,Dt,Dt),ht=Dt)},setLocked:function(Dt){D=Dt},setClear:function(Dt,zt,Zt,_t,Me){Me===!0&&(Dt*=_t,zt*=_t,Zt*=_t),ft.set(Dt,zt,Zt,_t),R.equals(ft)===!1&&(i.clearColor(Dt,zt,Zt,_t),R.copy(ft))},reset:function(){D=!1,ht=null,R.set(-1,0,0,0)}}}function n(){let D=!1,ft=!1,ht=null,R=null,Dt=null;return{setReversed:function(zt){if(ft!==zt){let Zt=t.get("EXT_clip_control");zt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),ft=zt;let _t=Dt;Dt=null,this.setClear(_t)}},getReversed:function(){return ft},setTest:function(zt){zt?Z(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(zt){ht!==zt&&!D&&(i.depthMask(zt),ht=zt)},setFunc:function(zt){if(ft&&(zt=Bf[zt]),R!==zt){switch(zt){case Pa:i.depthFunc(i.NEVER);break;case Ia:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case Da:i.depthFunc(i.EQUAL);break;case Na:i.depthFunc(i.GEQUAL);break;case Fa:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}R=zt}},setLocked:function(zt){D=zt},setClear:function(zt){Dt!==zt&&(Dt=zt,ft&&(zt=1-zt),i.clearDepth(zt))},reset:function(){D=!1,ht=null,R=null,Dt=null,ft=!1}}}function s(){let D=!1,ft=null,ht=null,R=null,Dt=null,zt=null,Zt=null,_t=null,Me=null;return{setTest:function(jt){D||(jt?Z(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(jt){ft!==jt&&!D&&(i.stencilMask(jt),ft=jt)},setFunc:function(jt,Vt,Te){(ht!==jt||R!==Vt||Dt!==Te)&&(i.stencilFunc(jt,Vt,Te),ht=jt,R=Vt,Dt=Te)},setOp:function(jt,Vt,Te){(zt!==jt||Zt!==Vt||_t!==Te)&&(i.stencilOp(jt,Vt,Te),zt=jt,Zt=Vt,_t=Te)},setLocked:function(jt){D=jt},setClear:function(jt){Me!==jt&&(i.clearStencil(jt),Me=jt)},reset:function(){D=!1,ft=null,ht=null,R=null,Dt=null,zt=null,Zt=null,_t=null,Me=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,M=null,_=null,S=null,b=null,y=null,w=new be(0,0,0),E=0,T=!1,A=null,C=null,P=null,N=null,F=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,z=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(L)[1]),q=z>=1):L.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),q=z>=2);let O=null,X={},J=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),W=new sn().fromArray(J),Q=new sn().fromArray(tt);function B(D,ft,ht,R){let Dt=new Uint8Array(4),zt=i.createTexture();i.bindTexture(D,zt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<ht;Zt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,R,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(ft+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return zt}let Y={};Y[i.TEXTURE_2D]=B(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=B(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=B(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=B(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Z(i.DEPTH_TEST),o.setFunc(Ar),St(!1),Wt(lh),Z(i.CULL_FACE),it(ir);function Z(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function at(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function xt(D,ft){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ft&&f[i.READ_FRAMEBUFFER]===ft?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ft),f[i.DRAW_FRAMEBUFFER]=ft,f[i.READ_FRAMEBUFFER]=ft,!0):f[D]===ft?!1:(i.bindFramebuffer(D,ft),f[D]=ft,!0)}function wt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function ie(D,ft){let ht=m,R=!1;if(D){ht=p.get(ft),ht===void 0&&(ht=[],p.set(ft,ht));let Dt=D.textures;if(ht.length!==Dt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let zt=0,Zt=Dt.length;zt<Zt;zt++)ht[zt]=i.COLOR_ATTACHMENT0+zt;ht.length=Dt.length,R=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,R=!0);R&&i.drawBuffers(ht)}function Kt(D){return x!==D?(i.useProgram(D),x=D,!0):!1}let Gt={[sr]:i.FUNC_ADD,[af]:i.FUNC_SUBTRACT,[lf]:i.FUNC_REVERSE_SUBTRACT};Gt[cf]=i.MIN,Gt[hf]=i.MAX;let Tt={[uf]:i.ZERO,[cl]:i.ONE,[ff]:i.SRC_COLOR,[uh]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[gf]:i.DST_COLOR,[pf]:i.DST_ALPHA,[df]:i.ONE_MINUS_SRC_COLOR,[Eo]:i.ONE_MINUS_SRC_ALPHA,[xf]:i.ONE_MINUS_DST_COLOR,[mf]:i.ONE_MINUS_DST_ALPHA,[yf]:i.CONSTANT_COLOR,[_f]:i.ONE_MINUS_CONSTANT_COLOR,[Mf]:i.CONSTANT_ALPHA,[bf]:i.ONE_MINUS_CONSTANT_ALPHA};function it(D,ft,ht,R,Dt,zt,Zt,_t,Me,jt){if(D===ir){g===!0&&(at(i.BLEND),g=!1);return}if(g===!1&&(Z(i.BLEND),g=!0),D!==ll){if(D!==d||jt!==T){if((v!==sr||S!==sr)&&(i.blendEquation(i.FUNC_ADD),v=sr,S=sr),jt)switch(D){case Nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",D);break}else switch(D){case Nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ch:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",D);break}M=null,_=null,b=null,y=null,w.set(0,0,0),E=0,d=D,T=jt}return}Dt=Dt||ft,zt=zt||ht,Zt=Zt||R,(ft!==v||Dt!==S)&&(i.blendEquationSeparate(Gt[ft],Gt[Dt]),v=ft,S=Dt),(ht!==M||R!==_||zt!==b||Zt!==y)&&(i.blendFuncSeparate(Tt[ht],Tt[R],Tt[zt],Tt[Zt]),M=ht,_=R,b=zt,y=Zt),(_t.equals(w)===!1||Me!==E)&&(i.blendColor(_t.r,_t.g,_t.b,Me),w.copy(_t),E=Me),d=D,T=!1}function mt(D,ft){D.side===je?at(i.CULL_FACE):Z(i.CULL_FACE);let ht=D.side===Yn;ft&&(ht=!ht),St(ht),D.blending===Nr&&D.transparent===!1?it(ir):it(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let R=D.stencilWrite;l.setTest(R),R&&(l.setMask(D.stencilWriteMask),l.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),l.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Z(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(D){A!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),A=D)}function Wt(D){D!==sf?(Z(i.CULL_FACE),D!==C&&(D===lh?i.cullFace(i.BACK):D===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),C=D}function ae(D){D!==P&&(q&&i.lineWidth(D),P=D)}function le(D,ft,ht){D?(Z(i.POLYGON_OFFSET_FILL),(N!==ft||F!==ht)&&(N=ft,F=ht,o.getReversed()&&(ft=-ft,ht=-ht),i.polygonOffset(ft,ht))):at(i.POLYGON_OFFSET_FILL)}function Ze(D){D?Z(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function qe(D){D===void 0&&(D=i.TEXTURE0+H-1),O!==D&&(i.activeTexture(D),O=D)}function j(D,ft,ht){ht===void 0&&(O===null?ht=i.TEXTURE0+H-1:ht=O);let R=X[ht];R===void 0&&(R={type:void 0,texture:void 0},X[ht]=R),(R.type!==D||R.texture!==ft)&&(O!==ht&&(i.activeTexture(ht),O=ht),i.bindTexture(D,ft||Y[D]),R.type=D,R.texture=ft)}function mn(){let D=X[O];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function $e(){try{i.compressedTexImage2D(...arguments)}catch(D){ye("WebGLState:",D)}}function on(){try{i.compressedTexImage3D(...arguments)}catch(D){ye("WebGLState:",D)}}function Lt(){try{i.texSubImage2D(...arguments)}catch(D){ye("WebGLState:",D)}}function Dn(){try{i.texSubImage3D(...arguments)}catch(D){ye("WebGLState:",D)}}function ue(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ye("WebGLState:",D)}}function de(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ye("WebGLState:",D)}}function G(){try{i.texStorage2D(...arguments)}catch(D){ye("WebGLState:",D)}}function I(){try{i.texStorage3D(...arguments)}catch(D){ye("WebGLState:",D)}}function et(){try{i.texImage2D(...arguments)}catch(D){ye("WebGLState:",D)}}function Mt(){try{i.texImage3D(...arguments)}catch(D){ye("WebGLState:",D)}}function dt(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function Et(D,ft){u[D]!==ft&&(i.pixelStorei(D,ft),u[D]=ft)}function Ct(D){W.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function lt(D){Q.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Q.copy(D))}function ct(D,ft){let ht=c.get(ft);ht===void 0&&(ht=new WeakMap,c.set(ft,ht));let R=ht.get(D);R===void 0&&(R=i.getUniformBlockIndex(ft,D.name),i.uniformBlockBinding(ft,R,R),ht.set(D,R))}function Pt(D,ft,ht){let Dt=c.get(ft).get(D);a[Dt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,ht),a[Dt]=ht)}function Jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,X={},f={},a={},p=new WeakMap,m=[],x=null,g=!1,d=null,v=null,M=null,_=null,S=null,b=null,y=null,w=new be(0,0,0),E=0,T=!1,A=null,C=null,P=null,N=null,F=null,W.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Z,disable:at,bindFramebuffer:xt,getBoundFramebuffer:wt,drawBuffers:ie,useProgram:Kt,setBlending:it,setMaterial:mt,setFlipSided:St,setCullFace:Wt,setLineWidth:ae,setPolygonOffset:le,setScissorTest:Ze,activeTexture:qe,bindTexture:j,unbindTexture:mn,compressedTexImage2D:$e,compressedTexImage3D:on,texImage2D:et,texImage3D:Mt,pixelStorei:Et,getParameter:dt,updateUBOMapping:ct,uniformBlockBinding:Pt,texStorage2D:G,texStorage3D:I,texSubImage2D:Lt,texSubImage3D:Dn,compressedTexSubImage2D:ue,compressedTexSubImage3D:de,scissor:Ct,viewport:lt,reset:Jt}}function Zx(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap,u=new Set,f,p=new WeakMap,m=new Set,x=new FinalizationRegistry(G=>m.delete(G)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(G,I){return g?new OffscreenCanvas(G,I):ho("canvas")}function v(G,I,et){let Mt=1,dt=de(G);if((dt.width>et||dt.height>et)&&(Mt=et/Math.max(dt.width,dt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&G instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&G instanceof ImageBitmap||typeof VideoFrame<"u"&&G instanceof VideoFrame){let Et=Math.floor(Mt*dt.width),Ct=Math.floor(Mt*dt.height);f===void 0&&(f=d(Et,Ct));let lt=I?d(Et,Ct):f;return lt.width=Et,lt.height=Ct,lt.getContext("2d").drawImage(G,0,0,Et,Ct),_e("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Et+"x"+Ct+")."),lt}else return"data"in G&&_e("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),G;return G}function M(G){return G.type===Si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:G.generateMipmaps}function _(G){i.generateMipmap(G)}function S(G){return G.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:G.isWebGL3DRenderTarget?i.TEXTURE_3D:G.isWebGLArrayRenderTarget||G.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(G,I,et,Mt,dt,Et=!1){if(G!==null){if(i[G]!==void 0)return i[G];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+G+"'")}let Ct;Mt&&(Ct=t.get("EXT_texture_norm16"),Ct||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=I;if(I===i.RED&&(et===i.FLOAT&&(lt=i.R32F),et===i.HALF_FLOAT&&(lt=i.R16F),et===i.UNSIGNED_BYTE&&(lt=i.R8),et===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.R16_EXT),et===i.SHORT&&Ct&&(lt=Ct.R16_SNORM_EXT)),I===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.R8UI),et===i.UNSIGNED_SHORT&&(lt=i.R16UI),et===i.UNSIGNED_INT&&(lt=i.R32UI),et===i.BYTE&&(lt=i.R8I),et===i.SHORT&&(lt=i.R16I),et===i.INT&&(lt=i.R32I)),I===i.RG&&(et===i.FLOAT&&(lt=i.RG32F),et===i.HALF_FLOAT&&(lt=i.RG16F),et===i.UNSIGNED_BYTE&&(lt=i.RG8),et===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.RG16_EXT),et===i.SHORT&&Ct&&(lt=Ct.RG16_SNORM_EXT)),I===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.RG8UI),et===i.UNSIGNED_SHORT&&(lt=i.RG16UI),et===i.UNSIGNED_INT&&(lt=i.RG32UI),et===i.BYTE&&(lt=i.RG8I),et===i.SHORT&&(lt=i.RG16I),et===i.INT&&(lt=i.RG32I)),I===i.RGB_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),et===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),et===i.UNSIGNED_INT&&(lt=i.RGB32UI),et===i.BYTE&&(lt=i.RGB8I),et===i.SHORT&&(lt=i.RGB16I),et===i.INT&&(lt=i.RGB32I)),I===i.RGBA_INTEGER&&(et===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),et===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),et===i.UNSIGNED_INT&&(lt=i.RGBA32UI),et===i.BYTE&&(lt=i.RGBA8I),et===i.SHORT&&(lt=i.RGBA16I),et===i.INT&&(lt=i.RGBA32I)),I===i.RGB&&(et===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGB16_EXT),et===i.SHORT&&Ct&&(lt=Ct.RGB16_SNORM_EXT),et===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),et===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),I===i.RGBA){let ct=Et?co:We.getTransfer(dt);et===i.FLOAT&&(lt=i.RGBA32F),et===i.HALF_FLOAT&&(lt=i.RGBA16F),et===i.UNSIGNED_BYTE&&(lt=ct===ln?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT&&Ct&&(lt=Ct.RGBA16_EXT),et===i.SHORT&&Ct&&(lt=Ct.RGBA16_SNORM_EXT),et===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(G,I){let et;return G?I===null||I===bi||I===rr?et=i.DEPTH24_STENCIL8:I===Si?et=i.DEPTH32F_STENCIL8:I===Fr&&(et=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===bi||I===rr?et=i.DEPTH_COMPONENT24:I===Si?et=i.DEPTH_COMPONENT32F:I===Fr&&(et=i.DEPTH_COMPONENT16),et}function w(G,I){return M(G)===!0||G.isFramebufferTexture&&G.minFilter!==Rn&&G.minFilter!==xn?Math.log2(Math.max(I.width,I.height))+1:G.mipmaps.length>0?G.mipmaps.length:G.isCompressedTexture&&Array.isArray(G.image)?I.mipmaps.length:1}function E(G){let I=new WeakRef(G);n.get(G).__ref=I,m.add(I),x.register(G,I,I)}function T(G){let I=n.get(G).__ref;I!==void 0&&(m.delete(I),x.unregister(I))}function A(G){P(G.target)}function C(G){N(G.target)}function P(G){G.removeEventListener("dispose",A),T(G),H(G),G.isVideoTexture&&h.delete(G),G.isHTMLTexture&&u.delete(G)}function N(G){G.removeEventListener("dispose",C),T(G),z(G)}function F(){for(let G of m){let I=G.deref();I!==void 0&&(I.isRenderTarget===!0?N(I):P(I))}m.clear(),u.clear()}function H(G){let I=n.get(G);if(I.__webglInit===void 0)return;let et=G.source,Mt=p.get(et);if(Mt){let dt=Mt[I.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&q(G),Object.keys(Mt).length===0&&p.delete(et)}n.remove(G)}function q(G){let I=n.get(G);i.deleteTexture(I.__webglTexture);let et=G.source,Mt=p.get(et);delete Mt[I.__cacheKey],o.memory.textures--}function z(G){let I=n.get(G);I.__depthDisposeCallback&&I.__depthDisposeCallback();let et=G.depthTexture;if(et&&et.renderTarget===G&&P(et),G.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(I.__webglFramebuffer[dt]))for(let Et=0;Et<I.__webglFramebuffer[dt].length;Et++)i.deleteFramebuffer(I.__webglFramebuffer[dt][Et]);else i.deleteFramebuffer(I.__webglFramebuffer[dt]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[dt])}else{if(Array.isArray(I.__webglFramebuffer))for(let dt=0;dt<I.__webglFramebuffer.length;dt++)i.deleteFramebuffer(I.__webglFramebuffer[dt]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let dt=0;dt<I.__webglColorRenderbuffer.length;dt++)I.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[dt]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let Mt=G.textures;for(let dt=0,Et=Mt.length;dt<Et;dt++){let Ct=n.get(Mt[dt]);Ct.__webglTexture&&(i.deleteTexture(Ct.__webglTexture),o.memory.textures--),n.remove(Mt[dt])}n.remove(G)}let L=0;function O(){L=0}function X(){return L}function J(G){L=G}function tt(){let G=L;return G>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(G+1)+" texture units while this GPU supports only "+s.maxTextures),L+=1,G}function W(G){let I=[];return I.push(G.wrapS),I.push(G.wrapT),I.push(G.wrapR||0),I.push(G.magFilter),I.push(G.minFilter),I.push(G.anisotropy),I.push(G.internalFormat),I.push(G.format),I.push(G.type),I.push(G.generateMipmaps),I.push(G.mipmapsAutoUpdate),I.push(G.premultiplyAlpha),I.push(G.flipY),I.push(G.unpackAlignment),I.push(G.colorSpace),I.join()}function Q(G,I){let et=n.get(G);if(G.isVideoTexture&&Dn(G),G.isRenderTargetTexture===!1&&G.isExternalTexture!==!0&&G.version>0&&et.__version!==G.version){let Mt=G.image;if(Mt===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{it(et,G,I);return}}else G.isExternalTexture&&(et.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+I)}function B(G,I){let et=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&et.__version!==G.version){it(et,G,I);return}else G.isExternalTexture&&(et.__webglTexture=G.sourceTexture?G.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+I)}function Y(G,I){let et=n.get(G);if(G.isRenderTargetTexture===!1&&G.version>0&&et.__version!==G.version){it(et,G,I);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+I)}function Z(G,I){let et=n.get(G);if(G.version>0&&et.__version!==G.version){mt(et,G,I);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+I)}let at={[js]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},xt={[Rn]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[Mh]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Tf]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},wt={[Rf]:i.NEVER,[Ih]:i.ALWAYS,[Pf]:i.LESS,[Rh]:i.LEQUAL,[If]:i.EQUAL,[Ph]:i.GEQUAL,[Lf]:i.GREATER,[Df]:i.NOTEQUAL};function ie(G,I){let et=I.magFilter,Mt=I.minFilter;if(I.type===Si&&I.format!==Zi&&I.format!==Qi&&t.has("OES_texture_float_linear")===!1&&((et!==Rn||Mt!==Rn&&Mt!==hl)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=Rn,Mt=Mt!==Rn&&Mt!==xn&&I.mipmaps.length>0?hl:Rn),i.texParameteri(G,i.TEXTURE_WRAP_S,at[I.wrapS]),i.texParameteri(G,i.TEXTURE_WRAP_T,at[I.wrapT]),(G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY)&&i.texParameteri(G,i.TEXTURE_WRAP_R,at[I.wrapR]),i.texParameteri(G,i.TEXTURE_MAG_FILTER,xt[et]),i.texParameteri(G,i.TEXTURE_MIN_FILTER,xt[Mt]),I.compareFunction&&(i.texParameteri(G,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(G,i.TEXTURE_COMPARE_FUNC,wt[I.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Rn||I.minFilter!==Mh&&I.minFilter!==Qn||I.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||n.get(I).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(G,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,s.getMaxAnisotropy())),n.get(I).__currentAnisotropy=I.anisotropy}}}function Kt(G,I){let et=!1;G.__webglInit===void 0&&(G.__webglInit=!0,I.addEventListener("dispose",A),E(I));let Mt=I.source,dt=p.get(Mt);dt===void 0&&(dt={},p.set(Mt,dt));let Et=W(I);if(Et!==G.__cacheKey){dt[Et]===void 0&&(dt[Et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,et=!0),dt[Et].usedTimes++;let Ct=dt[G.__cacheKey];Ct!==void 0&&(dt[G.__cacheKey].usedTimes--,Ct.usedTimes===0&&q(I)),G.__cacheKey=Et,G.__webglTexture=dt[Et].texture}return et}function Gt(G,I,et){return Math.floor(Math.floor(G/et)/I)}function Tt(G,I,et,Mt){let Et=G.updateRanges;if(Et.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,I.width,I.height,et,Mt,I.data);else{Et.sort((Jt,D)=>Jt.start-D.start);let Ct=0;for(let Jt=1;Jt<Et.length;Jt++){let D=Et[Ct],ft=Et[Jt],ht=D.start+D.count,R=Gt(ft.start,I.width,4),Dt=Gt(D.start,I.width,4);ft.start<=ht+1&&R===Dt&&Gt(ft.start+ft.count-1,I.width,4)===R?D.count=Math.max(D.count,ft.start+ft.count-D.start):(++Ct,Et[Ct]=ft)}Et.length=Ct+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,I.width);for(let Jt=0,D=Et.length;Jt<D;Jt++){let ft=Et[Jt],ht=Math.floor(ft.start/4),R=Math.ceil(ft.count/4),Dt=ht%I.width,zt=Math.floor(ht/I.width),Zt=R,_t=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,zt),e.texSubImage2D(i.TEXTURE_2D,0,Dt,zt,Zt,_t,et,Mt,I.data)}G.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function it(G,I,et){let Mt=i.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Mt=i.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Mt=i.TEXTURE_3D);let dt=Kt(G,I),Et=I.source;e.bindTexture(Mt,G.__webglTexture,i.TEXTURE0+et);let Ct=n.get(Et);if(Et.version!==Ct.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+et),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let _t=We.getPrimaries(We.workingColorSpace),Me=I.colorSpace===Ms?null:We.getPrimaries(I.colorSpace),jt=I.colorSpace===Ms||_t===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment);let ct=v(I.image,!1,s.maxTextureSize);ct=ue(I,ct);let Pt=r.convert(I.format,I.colorSpace),Jt=r.convert(I.type),D=b(I.internalFormat,Pt,Jt,I.normalized,I.colorSpace,I.isVideoTexture);ie(Mt,I);let ft,ht=I.mipmaps,R=I.isVideoTexture!==!0,Dt=Ct.__version===void 0||dt===!0,zt=Et.dataReady,Zt=w(I,ct);if(I.isDepthTexture)D=y(I.format===Qi,I.type),Dt&&(R?e.texStorage2D(i.TEXTURE_2D,1,D,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,D,ct.width,ct.height,0,Pt,Jt,null));else if(I.isDataTexture)if(ht.length>0){R&&Dt&&e.texStorage2D(i.TEXTURE_2D,Zt,D,ht[0].width,ht[0].height);for(let _t=0,Me=ht.length;_t<Me;_t++)ft=ht[_t],R?zt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ft.width,ft.height,Pt,Jt,ft.data):e.texImage2D(i.TEXTURE_2D,_t,D,ft.width,ft.height,0,Pt,Jt,ft.data);I.generateMipmaps=!1}else R?(Dt&&e.texStorage2D(i.TEXTURE_2D,Zt,D,ct.width,ct.height),zt&&Tt(I,ct,Pt,Jt)):e.texImage2D(i.TEXTURE_2D,0,D,ct.width,ct.height,0,Pt,Jt,ct.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){R&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,D,ht[0].width,ht[0].height,ct.depth);for(let _t=0,Me=ht.length;_t<Me;_t++)if(ft=ht[_t],I.format!==ii)if(Pt!==null)if(R){if(zt)if(I.layerUpdates.size>0){let jt=Bh(ft.width,ft.height,I.format,I.type);for(let Vt of I.layerUpdates){let Te=ft.data.subarray(Vt*jt/ft.data.BYTES_PER_ELEMENT,(Vt+1)*jt/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,Vt,ft.width,ft.height,1,Pt,Te)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ft.width,ft.height,ct.depth,Pt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_t,D,ft.width,ft.height,ct.depth,0,ft.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else R?zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,_t,0,0,0,ft.width,ft.height,ct.depth,Pt,Jt,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,_t,D,ft.width,ft.height,ct.depth,0,Pt,Jt,ft.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{R&&Dt&&e.texStorage2D(i.TEXTURE_2D,Zt,D,ht[0].width,ht[0].height);for(let _t=0,Me=ht.length;_t<Me;_t++)ft=ht[_t],I.format!==ii?Pt!==null?R?zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,_t,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,_t,D,ft.width,ft.height,0,ft.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):R?zt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,ft.width,ft.height,Pt,Jt,ft.data):e.texImage2D(i.TEXTURE_2D,_t,D,ft.width,ft.height,0,Pt,Jt,ft.data)}else if(I.isDataArrayTexture)if(R){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,D,ct.width,ct.height,ct.depth),zt)if(I.layerUpdates.size>0){let _t=Bh(ct.width,ct.height,I.format,I.type);for(let Me of I.layerUpdates){let jt=ct.data.subarray(Me*_t/ct.data.BYTES_PER_ELEMENT,(Me+1)*_t/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Me,ct.width,ct.height,1,Pt,Jt,jt)}I.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Jt,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ct.width,ct.height,ct.depth,0,Pt,Jt,ct.data);else if(I.isData3DTexture)R?(Dt&&e.texStorage3D(i.TEXTURE_3D,Zt,D,ct.width,ct.height,ct.depth),zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Pt,Jt,ct.data)):e.texImage3D(i.TEXTURE_3D,0,D,ct.width,ct.height,ct.depth,0,Pt,Jt,ct.data);else if(I.isFramebufferTexture){if(Dt)if(R)e.texStorage2D(i.TEXTURE_2D,Zt,D,ct.width,ct.height);else{let _t=ct.width,Me=ct.height;for(let jt=0;jt<Zt;jt++)e.texImage2D(i.TEXTURE_2D,jt,D,_t,Me,0,Pt,Jt,null),_t>>=1,Me>>=1}}else if(I.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _t=i.canvas;if(_t.getAttribute("content")!=="drawable"&&_t.setAttribute("content","drawable"),ct.hasAttribute("drawable")||ct.setAttribute("drawable",""),ct.parentNode!==_t){_t.appendChild(ct),u.add(I),_t.onpaint=Te=>{let Tn=Te.changedElements;for(let Fn of u)Tn.includes(Fn.image)&&(Fn.needsUpdate=!0)},_t.requestPaint();return}let Me;try{Me=_t.getElementImageDefaultSize(ct)}catch(Te){if(Te.name!=="InvalidStateError")throw Te;_t.requestPaint();return}let jt=Math.ceil(Me.width),Vt=Math.ceil(Me.height);if(jt===0||Vt===0)return;(Dt||G.__width!==jt||G.__height!==Vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,jt,Vt,0,i.RGBA,i.UNSIGNED_BYTE,null),G.__width=jt,G.__height=Vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ct,{width:jt,height:Vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(R&&Dt){let _t=de(ht[0]);e.texStorage2D(i.TEXTURE_2D,Zt,D,_t.width,_t.height)}for(let _t=0,Me=ht.length;_t<Me;_t++)ft=ht[_t],R?zt&&e.texSubImage2D(i.TEXTURE_2D,_t,0,0,Pt,Jt,ft):e.texImage2D(i.TEXTURE_2D,_t,D,Pt,Jt,ft);I.generateMipmaps=!1}else if(R){if(Dt){let _t=de(ct);e.texStorage2D(i.TEXTURE_2D,Zt,D,_t.width,_t.height)}zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,Jt,ct)}else e.texImage2D(i.TEXTURE_2D,0,D,Pt,Jt,ct);M(I)&&I.mipmapsAutoUpdate===!0&&_(Mt),Ct.__version=Et.version,I.onUpdate&&I.onUpdate(I)}G.__version=I.version}function mt(G,I,et){if(I.image.length!==6)return;let Mt=Kt(G,I),dt=I.source;e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+et);let Et=n.get(dt);if(dt.version!==Et.__version||Mt===!0){e.activeTexture(i.TEXTURE0+et);let Ct=We.getPrimaries(We.workingColorSpace),lt=I.colorSpace===Ms?null:We.getPrimaries(I.colorSpace),ct=I.colorSpace===Ms||Ct===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,I.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,I.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Pt=I.isCompressedTexture||I.image[0].isCompressedTexture,Jt=I.image[0]&&I.image[0].isDataTexture,D=[];for(let Vt=0;Vt<6;Vt++)!Pt&&!Jt?D[Vt]=v(I.image[Vt],!0,s.maxCubemapSize):D[Vt]=Jt?I.image[Vt].image:I.image[Vt],D[Vt]=ue(I,D[Vt]);let ft=D[0],ht=r.convert(I.format,I.colorSpace),R=r.convert(I.type),Dt=b(I.internalFormat,ht,R,I.normalized,I.colorSpace),zt=I.isVideoTexture!==!0,Zt=Et.__version===void 0||Mt===!0,_t=dt.dataReady,Me=w(I,ft);ie(i.TEXTURE_CUBE_MAP,I);let jt;if(I.isDepthTexture){if(Dt=y(I.format===Qi,I.type),Zt)if(zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,ft.width,ft.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Dt,ft.width,ft.height,0,ht,R,null)}else if(Pt){zt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Dt,ft.width,ft.height);for(let Vt=0;Vt<6;Vt++){jt=D[Vt].mipmaps;for(let Te=0;Te<jt.length;Te++){let Tn=jt[Te];I.format!==ii?ht!==null?zt?_t&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te,0,0,Tn.width,Tn.height,ht,Tn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te,Dt,Tn.width,Tn.height,0,Tn.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te,0,0,Tn.width,Tn.height,ht,R,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te,Dt,Tn.width,Tn.height,0,ht,R,Tn.data)}}}else{if(jt=I.mipmaps,zt&&Zt){jt.length>0&&Me++;let Vt=de(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Me,Dt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(Jt){zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,D[Vt].width,D[Vt].height,ht,R,D[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Dt,D[Vt].width,D[Vt].height,0,ht,R,D[Vt].data);for(let Te=0;Te<jt.length;Te++){let Fn=jt[Te].image[Vt].image;zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te+1,0,0,Fn.width,Fn.height,ht,R,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te+1,Dt,Fn.width,Fn.height,0,ht,R,Fn.data)}}else{zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,ht,R,D[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Dt,ht,R,D[Vt]);for(let Te=0;Te<jt.length;Te++){let Tn=jt[Te];zt?_t&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te+1,0,0,ht,R,Tn.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Te+1,Dt,ht,R,Tn.image[Vt])}}}M(I)&&I.mipmapsAutoUpdate===!0&&_(i.TEXTURE_CUBE_MAP),Et.__version=dt.version,I.onUpdate&&I.onUpdate(I)}G.__version=I.version}function St(G,I,et,Mt,dt,Et){let Ct=r.convert(et.format,et.colorSpace),lt=r.convert(et.type),ct=b(et.internalFormat,Ct,lt,et.normalized,et.colorSpace),Pt=n.get(I),Jt=n.get(et);if(Jt.__renderTarget=I,!Pt.__hasExternalTextures){let D=Math.max(1,I.width>>Et),ft=Math.max(1,I.height>>Et);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Et,ct,D,ft,I.depth,0,Ct,lt,null):e.texImage2D(dt,Et,ct,D,ft,0,Ct,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,G),Lt(I)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,dt,Jt.__webglTexture,0,on(I)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Mt,dt,Jt.__webglTexture,Et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(G,I,et){if(i.bindRenderbuffer(i.RENDERBUFFER,G),I.depthBuffer){let Mt=I.depthTexture,dt=Mt&&Mt.isDepthTexture?Mt.type:null,Et=y(I.stencilBuffer,dt),Ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(I)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(I),Et,I.width,I.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(I),Et,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,Et,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ct,i.RENDERBUFFER,G)}else{let Mt=I.textures;for(let dt=0;dt<Mt.length;dt++){let Et=Mt[dt],Ct=r.convert(Et.format,Et.colorSpace),lt=r.convert(Et.type),ct=b(Et.internalFormat,Ct,lt,Et.normalized,Et.colorSpace);Lt(I)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(I),ct,I.width,I.height):et?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(I),ct,I.width,I.height):i.renderbufferStorage(i.RENDERBUFFER,ct,I.width,I.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(G,I,et){let Mt=I.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,G),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(I.depthTexture);dt.__renderTarget=I;let Et=Mt?I.depthTexture.image[0]:I.depthTexture.image;(!dt.__webglTexture||Et.width!==I.width||Et.height!==I.height)&&(Et.width=I.width,Et.height=I.height,I.depthTexture.needsUpdate=!0),Mt?Z(I.depthTexture,0):Q(I.depthTexture,0);let Ct=dt.__webglTexture,lt=on(I),ct=Mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+et:i.TEXTURE_2D,Pt=I.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(I.depthTexture.format===Zi)Lt(I)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Ct,0);else if(I.depthTexture.format===Qi)Lt(I)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Ct,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function le(G){let I=n.get(G),et=G.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==G.depthTexture){let Mt=G.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Mt){let dt=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Mt.removeEventListener("dispose",dt)};Mt.addEventListener("dispose",dt),I.__depthDisposeCallback=dt}I.__boundDepthTexture=Mt}if(G.depthTexture&&!I.__autoAllocateDepthBuffer)if(et)for(let Mt=0;Mt<6;Mt++)ae(I.__webglFramebuffer[Mt],G,Mt);else G.texture.mipmaps.length>0?ae(I.__webglFramebuffer[0],G,0):ae(I.__webglFramebuffer,G,0);else if(et){I.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[Mt]),I.__webglDepthbuffer[Mt]===void 0)I.__webglDepthbuffer[Mt]=i.createRenderbuffer(),Wt(I.__webglDepthbuffer[Mt],G,!1);else{let dt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=I.__webglDepthbuffer[Mt];i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Et)}}else if(G.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=i.createRenderbuffer(),Wt(I.__webglDepthbuffer,G,!1);else{let dt=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=I.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Et),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(G,I,et){let Mt=n.get(G);I!==void 0&&St(Mt.__webglFramebuffer,G,G.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&le(G)}function qe(G){let I=G.texture,et=n.get(G),Mt=n.get(I);G.addEventListener("dispose",C),E(G);let dt=G.textures,Et=G.isWebGLCubeRenderTarget===!0,Ct=dt.length>1;if(Ct||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture()),Mt.__version=I.version,o.memory.textures++),Et){et.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(I.mipmaps.length>0){et.__webglFramebuffer[lt]=[];for(let ct=0;ct<I.mipmaps.length;ct++)et.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else et.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(I.mipmaps.length>0){et.__webglFramebuffer=[];for(let lt=0;lt<I.mipmaps.length;lt++)et.__webglFramebuffer[lt]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(Ct)for(let lt=0,ct=dt.length;lt<ct;lt++){let Pt=n.get(dt[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),o.memory.textures++)}if(G.samples>0&&Lt(G)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let lt=0;lt<dt.length;lt++){let ct=dt[lt];et.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[lt]);let Pt=r.convert(ct.format,ct.colorSpace),Jt=r.convert(ct.type),D=b(ct.internalFormat,Pt,Jt,ct.normalized,ct.colorSpace,G.isXRRenderTarget===!0),ft=on(G);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,D,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,et.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),G.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(et.__webglDepthRenderbuffer,G,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Et){e.bindTexture(i.TEXTURE_CUBE_MAP,Mt.__webglTexture),ie(i.TEXTURE_CUBE_MAP,I);for(let lt=0;lt<6;lt++)if(I.mipmaps.length>0)for(let ct=0;ct<I.mipmaps.length;ct++)St(et.__webglFramebuffer[lt][ct],G,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else St(et.__webglFramebuffer[lt],G,I,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);M(I)?_(i.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}else if(Ct){for(let lt=0,ct=dt.length;lt<ct;lt++){let Pt=dt[lt],Jt=n.get(Pt),D=i.TEXTURE_2D;(G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(D=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Jt.__webglTexture),ie(D,Pt),St(et.__webglFramebuffer,G,Pt,i.COLOR_ATTACHMENT0+lt,D,0),M(Pt)&&_(D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((G.isWebGL3DRenderTarget||G.isWebGLArrayRenderTarget)&&(lt=G.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,Mt.__webglTexture),ie(lt,I),I.mipmaps.length>0)for(let ct=0;ct<I.mipmaps.length;ct++)St(et.__webglFramebuffer[ct],G,I,i.COLOR_ATTACHMENT0,lt,ct);else St(et.__webglFramebuffer,G,I,i.COLOR_ATTACHMENT0,lt,0);M(I)?_(lt):I.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),e.unbindTexture()}G.depthBuffer&&le(G)}function j(G){let I=G.textures;for(let et=0,Mt=I.length;et<Mt;et++){let dt=I[et];if(M(dt)&&dt.mipmapsAutoUpdate===!0){let Et=S(G),Ct=n.get(dt).__webglTexture;e.bindTexture(Et,Ct),_(Et),e.unbindTexture()}}}let mn=[];function $e(G){if(G.samples>0){if(Lt(G)===!1){let I=G.textures,et=G.width,Mt=G.height,dt=i.COLOR_BUFFER_BIT,Et=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(G),lt=I.length>1;if(lt)for(let Pt=0;Pt<I.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),G.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let Pt=0;Pt<I.length;Pt++){if(G.resolveDepthBuffer&&(G.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),G.stencilBuffer&&G.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let Jt=n.get(I[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,et,Mt,0,0,et,Mt,dt,i.NEAREST),a===!0&&(mn.length=0,mn.push(i.COLOR_ATTACHMENT0+Pt),G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&mn.push(Et),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<I.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[Pt]);let Jt=n.get(I[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(G.depthBuffer&&G.storeMultisampledDepthBuffer===!1&&a){let I=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[I])}}}function on(G){return Math.min(s.maxSamples,G.samples)}function Lt(G){let I=n.get(G);return G.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Dn(G){let I=o.render.frame;h.get(G)!==I&&(h.set(G,I),G.update())}function ue(G,I){let et=G.colorSpace,Mt=G.format,dt=G.type;return G.isCompressedTexture===!0||G.isVideoTexture===!0||et!==lo&&et!==Ms&&(We.getTransfer(et)===ln?(Mt!==ii||dt!==Zn)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",et)),I}function de(G){return typeof HTMLImageElement<"u"&&G instanceof HTMLImageElement?(c.width=G.naturalWidth||G.width,c.height=G.naturalHeight||G.height):typeof VideoFrame<"u"&&G instanceof VideoFrame?(c.width=G.displayWidth,c.height=G.displayHeight):(c.width=G.width,c.height=G.height),c}this.allocateTextureUnit=tt,this.resetTextureUnits=O,this.getTextureUnits=X,this.setTextureUnits=J,this.setTexture2D=Q,this.setTexture2DArray=B,this.setTexture3D=Y,this.setTextureCube=Z,this.rebindTextures=Ze,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=$e,this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=St,this.useMultisampledRTT=Lt,this.dispose=F}function $x(i,t){function e(n,s=Ms){let r,o=We.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===bi)return i.UNSIGNED_INT;if(n===Si)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===Ah)return i.ALPHA;if(n===Eh)return i.RGB;if(n===ii)return i.RGBA;if(n===Zi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===Ur)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Po||n===Io||n===Lo||n===Do)if(o===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===vl||n===yl||n===_l)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===bl||n===Sl||n===wl||n===Tl||n===No||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===bl)return o===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===wl)return r.COMPRESSED_R11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===No)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Cl||n===Rl||n===Pl||n===Il||n===Ll||n===Dl||n===Nl||n===Fl||n===Ul||n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return o===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===ql||n===Fo||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:Jx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new hi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new Qh,d={},v=e.getContextAttributes(),M=null,_=null,S=[],b=[],y=new pe,w=null,E=null,T=new jn;T.viewport=new sn;let A=new jn;A.viewport=new sn;let C=[T,A],P=new ol,N=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=S[W];return Q===void 0&&(Q=new Pr,S[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=S[W];return Q===void 0&&(Q=new Pr,S[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=S[W];return Q===void 0&&(Q=new Pr,S[W]=Q),Q.getHandSpace()};function H(W){let Q=b.indexOf(W.inputSource);if(Q===-1)return;let B=S[Q];B!==void 0&&(B.update(W.inputSource,W.frame,c||o),B.dispatchEvent({type:W.type,data:W.inputSource}))}function q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",z);for(let W=0;W<S.length;W++){let Q=b[W];Q!==null&&(b[W]=null,S[W].disconnect(Q))}N=null,F=null,g.reset();for(let W in d)delete d[W];if(t.setRenderTarget(M),p=null,f=null,u=null,s=null,_=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(y.width,y.height,!1),E!==null){let W=E.camera;W.fov=E.fov,W.zoom=E.zoom,W.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){l=W,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",q),s.addEventListener("inputsourceschange",z),v.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,Y=null,Z=null;v.depth&&(Z=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=v.stencil?Qi:Zi,Y=v.stencil?rr:bi);let at={colorFormat:e.RGBA8,depthFormat:Z,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Xn(f.textureWidth,f.textureHeight,{format:ii,type:Zn,depthTexture:new zi(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let B={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Xn(p.framebufferWidth,p.framebufferHeight,{format:ii,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function z(W){for(let Q=0;Q<W.removed.length;Q++){let B=W.removed[Q],Y=b.indexOf(B);Y>=0&&(b[Y]=null,S[Y].disconnect(B))}for(let Q=0;Q<W.added.length;Q++){let B=W.added[Q],Y=b.indexOf(B);if(Y===-1){for(let at=0;at<S.length;at++)if(at>=b.length){b.push(B),Y=at;break}else if(b[at]===null){b[at]=B,Y=at;break}if(Y===-1)break}let Z=S[Y];Z&&Z.connect(B)}}function L(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,B=W.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(B=g.depthFar)),P.near=A.near=T.near=Q,P.far=A.far=T.far=B,(N!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),N=P.near,F=P.far),P.layers.mask=W.layers.mask|6,T.layers.mask=P.layers.mask&-5,A.layers.mask=P.layers.mask&-3;let Y=W.parent,Z=P.cameras;L(P,Y);for(let at=0;at<Z.length;at++)L(Z[at],Y);P.projectionMatrix.copy(T.projectionMatrix),P.projectionMatrixInverse.copy(T.projectionMatrixInverse),E===null&&W.isPerspectiveCamera&&(E={camera:W,fov:W.fov,zoom:W.zoom}),O(W,P,Y)};function O(W,Q,B){B===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(B.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=za*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(W){a=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(W){return d[W]};let X=null;function J(W,Q){if(h=Q.getViewerPose(c||o),m=Q,h!==null){let B=h.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let Y=!1;B.length!==P.cameras.length&&(P.cameras.length=0,Y=!0);for(let wt=0;wt<B.length;wt++){let ie=B[wt],Kt=null;if(p!==null)Kt=p.getViewport(ie);else{let Tt=u.getViewSubImage(f,ie);Kt=Tt.viewport,wt===0&&(t.setRenderTargetTextures(_,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(_))}let Gt=C[wt];Gt===void 0&&(Gt=new jn,Gt.layers.enable(wt),Gt.viewport=new sn,C[wt]=Gt),Gt.matrix.fromArray(ie.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ie.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),wt===0&&(P.matrix.copy(Gt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Y===!0&&P.cameras.push(Gt)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let wt=u.getDepthInformation(B[0]);wt&&wt.isValid&&wt.texture&&g.init(wt,s.renderState)}if(Z&&Z.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let wt=0;wt<B.length;wt++){let ie=B[wt].camera;if(ie){let Kt=d[ie];Kt||(Kt=new Mo,d[ie]=Kt);let Gt=u.getCameraImage(ie);Kt.sourceTexture=Gt}}}}for(let B=0;B<S.length;B++){let Y=b[B],Z=S[B];Y!==null&&Z!==void 0&&Z.update(Y,Q,c||o)}X&&X(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),m=null}let tt=new hd;tt.setAnimationLoop(J),this.setAnimationLoop=function(W){X=W},this.dispose=function(){}}},jx=new At,_d=new ve;_d.set(-1,0,0,0,1,0,0,0,1);function Qx(i,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function n(g,d){d.color.getRGB(g.fogColor.value,Fh(i)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function s(g,d,v,M,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(g,d):d.isMeshLambertMaterial?(r(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(g,d),u(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(g,d),f(g,d),d.isMeshPhysicalMaterial&&p(g,d,_)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),x(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(o(g,d),d.isLineDashedMaterial&&l(g,d)):d.isPointsMaterial?a(g,d,v,M):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Yn&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Yn&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let v=t.get(d),M=v.envMap,_=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(_d),g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function o(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function l(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function a(g,d,v,M){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*v,g.scale.value=M*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function u(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function f(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,v){g.ior.value=d.ior,d.diffuseRoughness>0&&(g.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=d.diffuseRoughnessMap,e(d.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yn&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.retroreflectivity>0&&(g.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function x(g,d){let v=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function tv(i,t,e,n){let s={},r={};function o(v,M){let _=M.program;n.uniformBlockBinding(v,_,s[v.id])}function l(v,M){let _=s[v.id];_===void 0&&(m(v),_=a(v),s[v.id]=_,v.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function a(v){let M=i.createBuffer(),_=v.__size,S=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,_,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(v){let M=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,y=_.length;b<y;b++){let w=_[b];if(Array.isArray(w))for(let E=0,T=w.length;E<T;E++)h(w[E],b,E,S);else h(w,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,M,_,S){if(f(v,M,_,S)===!0){let b=v.__offset,y=v.value;if(Array.isArray(y)){let w=0;for(let E=0;E<y.length;E++){let T=y[E],A=x(T,!0);u(T,v.__data,w),w+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function f(v,M,_,S){let b=v.value,y=M+"_"+_;if(Array.isArray(b)){S[y]===void 0&&(S[y]=[]);let w=S[y],E=!1;for(let T=0;T<b.length;T++)p(b[T],w,T)===!0&&(E=!0);return E}return p(b,S,y)}function p(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let S=M[_];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function m(v){let M=v.uniforms,_=0,S=16;for(let y=0,w=M.length;y<w;y++){let E=Array.isArray(M[y])?M[y]:[M[y]];for(let T=0,A=E.length;T<A;T++){let C=E[T],P=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(M[y])||Array.isArray(C.value),F=_;for(let q=0,z=P.length;q<z;q++){let L=P[q],O=x(L,N),X=_%S,J=X%O.boundary,tt=X+J;_+=J,tt!==0&&S-tt<O.storage&&(_+=S-tt),q===0&&(F=_),_+=O.storage}let H=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new H((_-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let b=_%S;return b>0&&(_+=S-b),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(v){let M=v.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:l,dispose:d}}var ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function nv(){return es===null&&(es=new yi(ev,16,16,ts,Gn),es.name="DFG_LUT",es.minFilter=xn,es.magFilter=xn,es.wrapS=Xi,es.wrapT=Xi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var Ql=class{constructor(t={}){let{canvas:e=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Zn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=p,g=new Set([gl,ml,pl]),d=new Set([Zn,bi,Fr,rr,fl,dl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,y=[],w=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,A=!1,C=null,P=null,N=null,F=null;this._outputColorSpace=Kn;let H=0,q=0,z=null,L=-1,O=null,X=new sn,J=new sn,tt=null,W=new be(0),Q=0,B=e.width,Y=e.height,Z=1,at=null,xt=null,wt=new sn(0,0,B,Y),ie=new sn(0,0,B,Y),Kt=!1,Gt=new Ns,Tt=new Ha,it=!1,mt=!1,St=new At,Wt=new k,ae=new sn,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ze=!1;function qe(){return z===null?Z:1}let j=n;function mn(U,$){return e.getContext(U,$)}let $e,on,Lt,Dn,ue,de,G,I,et,Mt,dt,Et,Ct,lt,ct,Pt,Jt,D,ft,ht,R,Dt,zt;try{let U={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),j===null){let $="webgl2";if(j=mn($,U),j===null)throw mn($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(U){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),ye("WebGLRenderer: "+U.message),U}function Zt(){$e=new d1(j),$e.init(),R=new $x(j,$e),on=new n1(j,$e,t,R),Lt=new Yx(j,$e),on.reversedDepthBuffer&&f&&Lt.buffers.depth.setReversed(!0),P=j.createFramebuffer(),N=j.createFramebuffer(),F=j.createFramebuffer(),Dn=new g1(j),ue=new Dx,de=new Zx(j,$e,Lt,ue,on,R,Dn),G=new f1(T),I=new mm(j),Dt=new t1(j,I),et=new p1(j,I,Dn,Dt),Mt=new v1(j,et,I,Dt,Dn),D=new x1(j,on,de),ct=new i1(ue),dt=new Lx(T,G,$e,on,Dt,ct),Et=new Qx(T,ue),Ct=new Fx,lt=new Gx($e),Jt=new Qg(T,G,Lt,Mt,m,a),Pt=new Xx(T,Mt,on),zt=new tv(j,Dn,on,Lt),ft=new e1(j,$e,Dn),ht=new m1(j,$e,Dn),Dn.programs=dt.programs,T.capabilities=on,T.extensions=$e,T.properties=ue,T.renderLists=Ct,T.shadowMap=Pt,T.state=Lt,T.info=Dn}x!==Zn&&(E=new _1(x,e.width,e.height,l,s,r));let _t=new tu(T,j);this.xr=_t,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let U=$e.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=$e.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(U){U===void 0||U===Z||(Z=U,this.setSize(B,Y,!1))},this.getSize=function(U){return U.set(B,Y)},this.setSize=function(U,$,ot=!0){if(_t.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}B=U,Y=$,e.width=Math.floor(U*Z),e.height=Math.floor($*Z),ot===!0&&(e.style.width=U+"px",e.style.height=$+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,$)},this.getDrawingBufferSize=function(U){return U.set(B*Z,Y*Z).floor()},this.setDrawingBufferSize=function(U,$,ot){B=U,Y=$,Z=ot,e.width=Math.floor(U*ot),e.height=Math.floor($*ot),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,U,$)},this.setEffects=function(U){if(x===Zn){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(U){for(let $=0;$<U.length;$++)if(U[$].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(U||[])},this.getCurrentViewport=function(U){return U.copy(X)},this.getViewport=function(U){return U.copy(wt)},this.setViewport=function(U,$,ot,nt){U.isVector4?wt.set(U.x,U.y,U.z,U.w):wt.set(U,$,ot,nt),Lt.viewport(X.copy(wt).multiplyScalar(qe()).round())},this.getScissor=function(U){return U.copy(ie)},this.setScissor=function(U,$,ot,nt){U.isVector4?ie.set(U.x,U.y,U.z,U.w):ie.set(U,$,ot,nt),Lt.scissor(J.copy(ie).multiplyScalar(qe()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(U){Lt.setScissorTest(Kt=U)},this.setOpaqueSort=function(U){at=U},this.setTransparentSort=function(U){xt=U},this.getClearColor=function(U){return U.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(U=!0,$=!0,ot=!0){let nt=0;if(U){let st=!1;if(z!==null){let Nt=z.texture.format;st=g.has(Nt)}if(st){let Nt=z.texture.type,ne=d.has(Nt),Ft=Jt.getClearColor(),Xt=Jt.getClearAlpha(),re=Ft.r,ge=Ft.g,Be=Ft.b;ne?(v[0]=re,v[1]=ge,v[2]=Be,v[3]=Xt,j.clearBufferuiv(j.COLOR,0,v)):(M[0]=re,M[1]=ge,M[2]=Be,M[3]=Xt,j.clearBufferiv(j.COLOR,0,M))}else nt|=j.COLOR_BUFFER_BIT}$&&(nt|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(nt|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),nt!==0&&j.clear(nt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(U){U.setRenderer(this),C=U},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),E!==null&&E.dispose(),Jt.dispose(),Ct.dispose(),lt.dispose(),de.dispose(),ue.dispose(),G.dispose(),Mt.dispose(),et.dispose(),Dt.dispose(),zt.dispose(),dt.dispose(),_t.dispose(),_t.removeEventListener("sessionstart",qr),_t.removeEventListener("sessionend",lr),as.stop()};function Me(U){U.preventDefault(),Dh("WebGLRenderer: Context Lost."),A=!0}function jt(){Dh("WebGLRenderer: Context Restored."),A=!1;let U=Dn.autoReset,$=Pt.enabled,ot=Pt.autoUpdate,nt=Pt.needsUpdate,st=Pt.type;Zt(),Dn.autoReset=U,Pt.enabled=$,Pt.autoUpdate=ot,Pt.needsUpdate=nt,Pt.type=st}function Vt(U){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Te(U){let $=U.target;$.removeEventListener("dispose",Te),Tn($)}function Tn(U){Fn(U),ue.remove(U)}function Fn(U){let $=ue.get(U).programs;$!==void 0&&($.forEach(function(ot){dt.releaseProgram(ot)}),(U.isShaderMaterial||U.isNodeMaterial)&&dt.releaseShaderCache(U))}this.renderBufferDirect=function(U,$,ot,nt,st,Nt){$===null&&($=le);let ne=st.isMesh&&st.matrixWorld.determinantAffine()<0,Ft=Ec(U,$,ot,nt,st);Lt.setMaterial(nt,ne);let Xt=ot.index,re=1;if(nt.wireframe===!0){if(Xt=et.getWireframeAttribute(ot),Xt===void 0)return;re=2}let ge=ot.drawRange,Be=ot.attributes.position,te=ge.start*re,Ce=(ge.start+ge.count)*re;Nt!==null&&(te=Math.max(te,Nt.start*re),Ce=Math.min(Ce,(Nt.start+Nt.count)*re)),Xt!==null?(te=Math.max(te,0),Ce=Math.min(Ce,Xt.count)):Be!=null&&(te=Math.max(te,0),Ce=Math.min(Ce,Be.count));let bn=Ce-te;if(bn<0||bn===1/0)return;Dt.setup(st,nt,Ft,ot,Xt);let tn,en=ft;if(Xt!==null&&(tn=I.get(Xt),en=ht,en.setIndex(tn)),st.isMesh)nt.wireframe===!0?(Lt.setLineWidth(nt.wireframeLinewidth*qe()),en.setMode(j.LINES)):en.setMode(j.TRIANGLES);else if(st.isLine){let Un=nt.linewidth;Un===void 0&&(Un=1),Lt.setLineWidth(Un*qe()),st.isLineSegments?en.setMode(j.LINES):st.isLineLoop?en.setMode(j.LINE_LOOP):en.setMode(j.LINE_STRIP)}else st.isPoints?en.setMode(j.POINTS):st.isSprite&&en.setMode(j.TRIANGLES);if(st.isBatchedMesh)if($e.get("WEBGL_multi_draw"))en.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let Un=st._multiDrawStarts,ee=st._multiDrawCounts,An=st._multiDrawCount,Xe=Xt?I.get(Xt).bytesPerElement:1,Es=ue.get(nt).currentProgram.getUniforms();for(let On=0;On<An;On++)Es.setValue(j,"_gl_DrawID",On),en.render(Un[On]/Xe,ee[On])}else if(st.isInstancedMesh)en.renderInstances(te,bn,st.count);else if(ot.isInstancedBufferGeometry){let Un=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,ee=Math.min(ot.instanceCount,Un);en.renderInstances(te,bn,ee)}else en.render(te,bn)};function os(U,$,ot,nt){C!==null&&U.isNodeMaterial&&C.setObject(nt,U),it===!0&&ct.setState(U,ot,!1),U.transparent===!0&&U.side===je&&U.forceSinglePass===!1?(U.side=Yn,U.needsUpdate=!0,ls(U,$,nt),U.side=ji,U.needsUpdate=!0,ls(U,$,nt),U.side=je):ls(U,$,nt)}this.compile=function(U,$,ot=null){ot===null&&(ot=U),C!==null&&C.renderStart(U,$,ot),b=lt.get(ot),b.init($),w.push(b),ot.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),U!==ot&&U.traverseVisible(function(st){st.isLight&&st.layers.test($.layers)&&(b.pushLight(st),st.castShadow&&b.pushShadow(st))}),b.setupLights(),C!==null&&C.updateLights(b.state.lightsArray),mt=this.localClippingEnabled,it=ct.init(this.clippingPlanes,mt),it===!0&&ct.setGlobalState(this.clippingPlanes,$),C!==null&&Pt.render(b.state.shadowsArray,ot,$);let nt=new Set;return U.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Nt=st.material;if(Nt)if(Array.isArray(Nt))for(let ne=0;ne<Nt.length;ne++){let Ft=Nt[ne];os(Ft,ot,$,st),nt.add(Ft)}else os(Nt,ot,$,st),nt.add(Nt)}),b=w.pop(),C!==null&&C.renderEnd(),nt},this.compileAsync=function(U,$,ot=null){let nt=this.compile(U,$,ot);return new Promise(st=>{function Nt(){if(nt.forEach(function(ne){let Xt=ue.get(ne).currentProgram;(Xt===void 0||Xt.isReady())&&nt.delete(ne)}),nt.size===0){st(U);return}setTimeout(Nt,10)}$e.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let ws=null;function Wr(U){ws&&ws(U)}function qr(){as.stop()}function lr(){as.start()}let as=new hd;as.setAnimationLoop(Wr),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(U){ws=U,_t.setAnimationLoop(U),U===null?as.stop():as.start()},_t.addEventListener("sessionstart",qr),_t.addEventListener("sessionend",lr),this.render=function(U,$){if($!==void 0&&$.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(U,$);let ot=_t.enabled===!0&&_t.isPresenting===!0,nt=E!==null&&(z===null||ot)&&E.begin(T,z);if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),_t.enabled===!0&&_t.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(_t.cameraAutoUpdate===!0&&_t.updateCamera($),$=_t.getCamera()),U.isScene===!0&&U.onBeforeRender(T,U,$,z),b=lt.get(U,w.length),b.init($),b.state.textureUnits=de.getTextureUnits(),w.push(b),St.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Tt.setFromArrayCamera($):Gt.setFromProjectionMatrix(St,Pi,$.reversedDepth),mt=this.localClippingEnabled,it=ct.init(this.clippingPlanes,mt),S=Ct.get(U,y.length),S.init(),y.push(S),this.info.render.frame++,_t.enabled===!0&&_t.isPresenting===!0){let ne=T.xr.getDepthSensingMesh();ne!==null&&Xr(ne,$,-1/0,T.sortObjects)}Xr(U,$,0,T.sortObjects),S.finish(),C!==null&&C.updateLights(b.state.lightsArray),T.sortObjects===!0&&S.sort(at,xt),Ze=_t.enabled===!1||_t.isPresenting===!1||_t.hasDepthSensing()===!1,Ze&&Jt.addToRenderList(S,U),this.info.autoReset===!0&&this.info.reset(),it===!0&&ct.beginShadows();let st=b.state.shadowsArray;if(Pt.render(st,U,$),it===!0&&ct.endShadows(),(nt&&E.hasRenderPass())===!1){let ne=S.opaque,Ft=S.transmissive;if(b.setupLights(),$.isArrayCamera){let Xt=$.cameras;if(Ft.length>0)for(let re=0,ge=Xt.length;re<ge;re++){let Be=Xt[re];Yr(ne,Ft,U,Be)}Ze&&Jt.render(U);for(let re=0,ge=Xt.length;re<ge;re++){let Be=Xt[re];Ko(S,U,Be,Be.viewport)}}else Ft.length>0&&Yr(ne,Ft,U,$),Ze&&Jt.render(U),Ko(S,U,$)}z!==null&&q===0&&(de.updateMultisampleRenderTarget(z),de.updateRenderTargetMipmap(z)),nt&&E.end(T),U.isScene===!0&&U.onAfterRender(T,U,$),Dt.resetDefaultState(),L=-1,O=null,w.pop(),w.length>0?(b=w[w.length-1],de.setTextureUnits(b.state.textureUnits),it===!0&&ct.setGlobalState(T.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,C!==null&&C.renderEnd()};function Xr(U,$,ot,nt){if(U.visible===!1)return;if(U.layers.test($.layers)){if(U.isGroup)ot=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update($);else if(U.isLight)b.pushLight(U),U.castShadow&&b.pushShadow(U);else if(U.isSprite){let ne=$.isArrayCamera?Tt:Gt;if(!U.frustumCulled||U.intersectsFrustum(ne)){nt&&ae.setFromMatrixPosition(U.matrixWorld).applyMatrix4(St);let Ft=Mt.update(U),Xt=U.material;Xt.visible&&S.push(U,Ft,Xt,ot,ae.z,null,$)}}else if(U.isMesh||U.isLine||U.isPoints){let ne=$.isArrayCamera?Tt:Gt;if(!U.frustumCulled||U.intersectsFrustum(ne)){let Ft=Mt.update(U),Xt=U.material;if(nt&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ae.copy(U.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),ae.copy(Ft.boundingSphere.center)),ae.applyMatrix4(U.matrixWorld).applyMatrix4(St)),Array.isArray(Xt)){let re=Ft.groups;for(let ge=0,Be=re.length;ge<Be;ge++){let te=re[ge],Ce=Xt[te.materialIndex];Ce&&Ce.visible&&S.push(U,Ft,Ce,ot,ae.z,te,$)}}else Xt.visible&&S.push(U,Ft,Xt,ot,ae.z,null,$)}}}let Nt=U.children;for(let ne=0,Ft=Nt.length;ne<Ft;ne++)Xr(Nt[ne],$,ot,nt)}function Ko(U,$,ot,nt){let{opaque:st,transmissive:Nt,transparent:ne}=U;b.setupLightsView(ot),it===!0&&ct.setGlobalState(T.clippingPlanes,ot),nt&&Lt.viewport(X.copy(nt)),st.length>0&&Ni(st,$,ot),Nt.length>0&&Ni(Nt,$,ot),ne.length>0&&Ni(ne,$,ot),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function Yr(U,$,ot,nt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[nt.id]===void 0){let te=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[nt.id]=new Xn(1,1,{generateMipmaps:!0,type:te?Gn:Zn,minFilter:Qn,samples:Math.max(4,on.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}let Nt=b.state.transmissionRenderTarget[nt.id],ne=nt.viewport||X;Nt.setSize(ne.z*T.transmissionResolutionScale,ne.w*T.transmissionResolutionScale);let Ft=T.getRenderTarget(),Xt=T.getActiveCubeFace(),re=T.getActiveMipmapLevel();T.setRenderTarget(Nt),T.getClearColor(W),Q=T.getClearAlpha(),Q<1&&T.setClearColor(16777215,.5),T.clear(),Ze&&Jt.render(ot);let ge=T.toneMapping;T.toneMapping=Li;let Be=nt.viewport;if(nt.viewport!==void 0&&(nt.viewport=void 0),b.setupLightsView(nt),it===!0&&ct.setGlobalState(T.clippingPlanes,nt),Ni(U,ot,nt),de.updateMultisampleRenderTarget(Nt),de.updateRenderTargetMipmap(Nt),$e.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ce=0,bn=$.length;Ce<bn;Ce++){let tn=$[Ce],{object:en,geometry:Un,material:ee,group:An}=tn;if(ee.side===je&&en.layers.test(nt.layers)){let Xe=ee.side;ee.side=Yn,ee.needsUpdate=!0,Ts(en,ot,nt,Un,ee,An),ee.side=Xe,ee.needsUpdate=!0,te=!0}}te===!0&&(de.updateMultisampleRenderTarget(Nt),de.updateRenderTargetMipmap(Nt))}T.setRenderTarget(Ft,Xt,re),T.setClearColor(W,Q),Be!==void 0&&(nt.viewport=Be),T.toneMapping=ge}function Ni(U,$,ot){let nt=$.isScene===!0?$.overrideMaterial:null;for(let st=0,Nt=U.length;st<Nt;st++){let ne=U[st],{object:Ft,geometry:Xt,group:re}=ne,ge=ne.material;ge.allowOverride===!0&&nt!==null&&(ge=nt),Ft.layers.test(ot.layers)&&Ts(Ft,$,ot,Xt,ge,re)}}function Ts(U,$,ot,nt,st,Nt){C!==null&&st.isNodeMaterial&&C.setObject(U,st),U.onBeforeRender(T,$,ot,nt,st,Nt),U.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),st.onBeforeRender(T,$,ot,nt,U,Nt),st.transparent===!0&&st.side===je&&st.forceSinglePass===!1?(st.side=Yn,st.needsUpdate=!0,T.renderBufferDirect(ot,$,nt,st,U,Nt),st.side=ji,st.needsUpdate=!0,T.renderBufferDirect(ot,$,nt,st,U,Nt),st.side=je):T.renderBufferDirect(ot,$,nt,st,U,Nt),U.onAfterRender(T,$,ot,nt,st,Nt)}function jo(U){let $=0;for(let ot of U)ot.texture!==null&&$++;return $}function ls(U,$,ot){$.isScene!==!0&&($=le);let nt=ue.get(U),st=b.state.lights,Nt=b.state.shadowsArray,ne=st.state.version,Ft=dt.getParameters(U,st.state,Nt,$,ot,b.state.lightProbeGridArray),Xt=dt.getProgramCacheKey(Ft),re=nt.programs;nt.environment=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?$.environment:null,nt.fog=$.fog;let ge=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap;nt.envMap=G.get(U.envMap||nt.environment,ge),nt.envMapRotation=nt.environment!==null&&U.envMap===null?$.environmentRotation:U.envMapRotation,re===void 0&&(U.addEventListener("dispose",Te),re=new Map,nt.programs=re,nt.programVariants=new Map);let Be=re.get(Xt);if(Be!==void 0){if(nt.currentProgram===Be&&nt.lightsStateVersion===ne)return Zr(U,Ft),Be}else Ft.uniforms=dt.getUniforms(U),C!==null&&U.isNodeMaterial&&C.build(U,ot,Ft),U.onBeforeCompile(Ft,T),Be=dt.acquireProgram(Ft,Xt),re.set(Xt,Be),nt.uniforms=Ft.uniforms;let te=nt.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(te.clippingPlanes=ct.uniform),Zr(U,Ft),nt.needsLights=ze(U),nt.lightsStateVersion=ne,nt.needsLights&&(te.ambientLightColor.value=st.state.ambient,te.sunLights.value=st.state.sun,te.sunLightShadows.value=st.state.sunShadow,te.directionalLights.value=st.state.directional,te.directionalLightShadows.value=st.state.directionalShadow,te.spotLights.value=st.state.spot,te.spotLightShadows.value=st.state.spotShadow,te.rectAreaLights.value=st.state.rectArea,te.ltc_1.value=st.state.rectAreaLTC1,te.ltc_2.value=st.state.rectAreaLTC2,te.pointLights.value=st.state.point,te.pointLightShadows.value=st.state.pointShadow,te.hemisphereLights.value=st.state.hemi,te.sunShadowMatrix.value=st.state.sunShadowMatrix,te.sunShadowCascade.value=st.state.sunShadowCascade,te.directionalShadowMatrix.value=st.state.directionalShadowMatrix,te.spotLightMatrix.value=st.state.spotLightMatrix,te.spotLightMap.value=st.state.spotLightMap,te.pointShadowMatrix.value=st.state.pointShadowMatrix),nt.numLightProbeGrids=jo(b.state.lightProbeGridArray),nt.currentProgram=Be,nt.uniformsList=null,Be}function Ac(U,$,ot,nt,st){let Nt=ue.get(U),ne=Nt.currentProgram.id+","+nt+","+st,Ft=Nt.programVariants.get(ne);return Ft===void 0?(Ft=ls(U,$,ot),Nt.programVariants.set(ne,Ft)):(Nt.currentProgram=Ft,Nt.uniformsList=null,Nt.outputColorSpace=nt,Nt.toneMapping=st),Ft}function cr(U){if(U.uniformsList===null){let $=U.currentProgram.getUniforms();U.uniformsList=Or.seqWithValue($.seq,U.uniforms)}return U.uniformsList}function Zr(U,$){let ot=ue.get(U);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Ec(U,$,ot,nt,st){$.isScene!==!0&&($=le),de.resetTextureUnits();let Nt=$.fog,ne=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial?$.environment:null,Ft=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:We.workingColorSpace,Xt=nt.isMeshStandardMaterial||nt.isMeshLambertMaterial&&!nt.envMap||nt.isMeshPhongMaterial&&!nt.envMap,re=G.get(nt.envMap||ne,Xt),ge=nt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,Be=!!ot.attributes.tangent&&(!!nt.normalMap||nt.anisotropy>0),te=!!ot.morphAttributes.position,Ce=!!ot.morphAttributes.normal,bn=!!ot.morphAttributes.color,tn=Li;nt.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(tn=T.toneMapping);let en=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Un=en!==void 0?en.length:0,ee=ue.get(nt),An=b.state.lights;if(it===!0&&(mt===!0||U!==O)){let an=U===O&&nt.id===L;ct.setState(nt,U,an)}let Xe=!1,Es=!1;nt.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==An.state.version||st.isBatchedMesh&&ee.batching===!1||!st.isBatchedMesh&&ee.batching===!0||st.isBatchedMesh&&ee.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&ee.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&ee.instancing===!1||!st.isInstancedMesh&&ee.instancing===!0||st.isSkinnedMesh&&ee.skinning===!1||!st.isSkinnedMesh&&ee.skinning===!0||st.isInstancedMesh&&ee.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&ee.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&ee.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&ee.instancingMorph===!1&&st.morphTexture!==null||ee.envMap!==re||nt.fog===!0&&ee.fog!==Nt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==ct.numPlanes||ee.numIntersection!==ct.numIntersection)||ee.vertexAlphas!==ge||ee.vertexTangents!==Be||ee.morphTargets!==te||ee.morphNormals!==Ce||ee.morphColors!==bn||ee.morphTargetsCount!==Un||ee.numLightProbeGrids!==jo(b.state.lightProbeGridArray)?Xe=!0:(ee.outputColorSpace!==Ft||ee.toneMapping!==tn)&&(Es=!0):(Xe=!0,ee.__version=nt.version);let On=ee.currentProgram;(Xe===!0||Es===!0)&&(On=Es===!0?Ac(nt,$,st,Ft,tn):ls(nt,$,st),C&&nt.isNodeMaterial&&C.onUpdateProgram(nt,On,ee));let Cs=!1,di=!1,cs=!1,Oe=On.getUniforms(),En=ee.uniforms;if(Lt.useProgram(On.program)&&(Cs=!0,di=!0,cs=!0),nt.id!==L&&(L=nt.id,di=!0),Cs||O!==U){Lt.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Oe.setValue(j,"projectionMatrix",U.projectionMatrix),Oe.setValue(j,"viewMatrix",U.matrixWorldInverse);let un=Oe.map.cameraPosition;un!==void 0&&un.setValue(j,Wt.setFromMatrixPosition(U.matrixWorld)),on.logarithmicDepthBuffer&&Oe.setValue(j,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(nt.isMeshPhongMaterial||nt.isMeshToonMaterial||nt.isMeshLambertMaterial||nt.isMeshBasicMaterial||nt.isMeshStandardMaterial||nt.isShaderMaterial)&&Oe.setValue(j,"isOrthographic",U.isOrthographicCamera===!0),O!==U&&(O=U,di=!0,cs=!0)}if(ee.needsLights&&(An.state.sunShadowMap.length>0&&Oe.setValue(j,"sunShadowMap",An.state.sunShadowMap,de),An.state.directionalShadowMap.length>0&&Oe.setValue(j,"directionalShadowMap",An.state.directionalShadowMap,de),An.state.spotShadowMap.length>0&&Oe.setValue(j,"spotShadowMap",An.state.spotShadowMap,de),An.state.pointShadowMap.length>0&&Oe.setValue(j,"pointShadowMap",An.state.pointShadowMap,de)),st.isSkinnedMesh){Oe.setOptional(j,st,"bindMatrix"),Oe.setOptional(j,st,"bindMatrixInverse");let an=st.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),Oe.setValue(j,"boneTexture",an.boneTexture,de))}st.isBatchedMesh&&(Oe.setOptional(j,st,"batchingTexture"),Oe.setValue(j,"batchingTexture",st._matricesTexture,de),Oe.setOptional(j,st,"batchingIdTexture"),Oe.setValue(j,"batchingIdTexture",st._indirectTexture,de),Oe.setOptional(j,st,"batchingColorTexture"),st._colorsTexture!==null&&Oe.setValue(j,"batchingColorTexture",st._colorsTexture,de));let pi=ot.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&D.update(st,ot,On),(di||ee.receiveShadow!==st.receiveShadow)&&(ee.receiveShadow=st.receiveShadow,Oe.setValue(j,"receiveShadow",st.receiveShadow)),(nt.isMeshStandardMaterial||nt.isMeshLambertMaterial||nt.isMeshPhongMaterial)&&nt.envMap===null&&$.environment!==null&&(En.envMapIntensity.value=$.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=nv()),di){if(Oe.setValue(j,"toneMappingExposure",T.toneMappingExposure),ee.needsLights&&$r(En,cs),Nt&&nt.fog===!0&&Et.refreshFogUniforms(En,Nt),Et.refreshMaterialUniforms(En,nt,Z,Y,b.state.transmissionRenderTarget[U.id]),ee.needsLights&&ee.numLightProbeGrids>0){let an=_,un=0;for(let mi of b.state.lightProbeGridArray)mi.texture!==null&&(an.textures[un]=mi.texture,an.min[un]=mi.boundingBox.min,an.max[un]=mi.boundingBox.max,an.resolution[un]=mi.resolution,an.intensity[un]=mi.intensity,un++);for(let mi in an)an[mi].length=un;En.probesSH.value=an.textures,En.probesMin.value=an.min,En.probesMax.value=an.max,En.probesResolution.value=an.resolution,En.probesIntensity.value=an.intensity}Or.upload(j,cr(ee),En,de)}if(nt.isShaderMaterial&&nt.uniformsNeedUpdate===!0&&(Or.upload(j,cr(ee),En,de),nt.uniformsNeedUpdate=!1),nt.isSpriteMaterial&&Oe.setValue(j,"center",st.center),Oe.setValue(j,"modelViewMatrix",st.modelViewMatrix),Oe.setValue(j,"normalMatrix",st.normalMatrix),Oe.setValue(j,"modelMatrix",st.matrixWorld),nt.uniformsGroups!==void 0){let an=nt.uniformsGroups;for(let un=0,mi=an.length;un<mi;un++){let Jr=an[un];zt.update(Jr,On),zt.bind(Jr,On)}}return On}function $r(U,$){U.ambientLightColor.needsUpdate=$,U.sunLights.needsUpdate=$,U.sunLightShadows.needsUpdate=$,U.directionalLights.needsUpdate=$,U.directionalLightShadows.needsUpdate=$,U.pointLights.needsUpdate=$,U.pointLightShadows.needsUpdate=$,U.spotLights.needsUpdate=$,U.spotLightShadows.needsUpdate=$,U.rectAreaLights.needsUpdate=$,U.hemisphereLights.needsUpdate=$}function ze(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(U,$,ot){let nt=ue.get(U);nt.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,nt.__autoAllocateDepthBuffer===!1&&(nt.__useRenderToTexture=!1),ue.get(U.texture).__webglTexture=$,ue.get(U.depthTexture).__webglTexture=nt.__autoAllocateDepthBuffer?void 0:ot,nt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,$){let ot=ue.get(U);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(U,$=0,ot=0){z=U,H=$,q=ot;let nt=null,st=!1,Nt=!1;if(U){let Ft=ue.get(U);if(Ft.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(j.FRAMEBUFFER,Ft.__webglFramebuffer),X.copy(U.viewport),J.copy(U.scissor),tt=U.scissorTest,Lt.viewport(X),Lt.scissor(J),Lt.setScissorTest(tt),L=-1;return}else if(Ft.__webglFramebuffer===void 0)de.setupRenderTarget(U);else if(Ft.__hasExternalTextures)de.rebindTextures(U,ue.get(U.texture).__webglTexture,ue.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let ge=U.depthTexture;if(Ft.__boundDepthTexture!==ge){if(ge!==null&&ue.has(ge)&&(U.width!==ge.image.width||U.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(U)}}let Xt=U.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Nt=!0);let re=ue.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(re[$])?nt=re[$][ot]:nt=re[$],st=!0):U.samples>0&&de.useMultisampledRTT(U)===!1?nt=ue.get(U).__webglMultisampledFramebuffer:Array.isArray(re)?nt=re[ot]:nt=re,X.copy(U.viewport),J.copy(U.scissor),tt=U.scissorTest}else X.copy(wt).multiplyScalar(Z).round(),J.copy(ie).multiplyScalar(Z).round(),tt=Kt;if(ot!==0&&(nt=P),Lt.bindFramebuffer(j.FRAMEBUFFER,nt)&&Lt.drawBuffers(U,nt),Lt.viewport(X),Lt.scissor(J),Lt.setScissorTest(tt),st){let Ft=ue.get(U.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ft.__webglTexture,ot)}else if(Nt){let Ft=$;for(let Xt=0;Xt<U.textures.length;Xt++){let re=ue.get(U.textures[Xt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Xt,re.__webglTexture,ot,Ft)}}else if(U!==null&&ot!==0){let Ft=ue.get(U.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ft.__webglTexture,ot)}L=-1};function As(U){let $=ue.get(U);return($.__readFormat!==U.format||$.__readType!==U.type)&&($.__readFormat=U.format,$.__readType=U.type,$.__formatReadable=on.textureFormatReadable(U.format),$.__typeReadable=on.textureTypeReadable(U.type)),$}this.readRenderTargetPixels=function(U,$,ot,nt,st,Nt,ne,Ft=0){if(!(U&&U.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=ue.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ne!==void 0&&(Xt=Xt[ne]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt){let re=Lt.getBoundFramebuffer(j.READ_FRAMEBUFFER);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,Xt);try{let ge=U.textures[Ft],Be=ge.format,te=ge.type;U.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ft);let Ce=As(ge);if(Ce.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=U.width-nt&&ot>=0&&ot<=U.height-st&&j.readPixels($,ot,nt,st,R.convert(Be),R.convert(te),Nt)}finally{Lt.bindFramebuffer(j.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(U,$,ot,nt,st,Nt,ne,Ft=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=ue.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&ne!==void 0&&(Xt=Xt[ne]),Array.isArray(Xt)&&(Xt=Xt[0]),Xt)if($>=0&&$<=U.width-nt&&ot>=0&&ot<=U.height-st){let re=Lt.getBoundFramebuffer(j.READ_FRAMEBUFFER);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,Xt);let ge=U.textures[Ft],Be=ge.format,te=ge.type;U.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Ft);let Ce=As(ge);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bn=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,bn),j.bufferData(j.PIXEL_PACK_BUFFER,Nt.byteLength,j.STREAM_READ),j.readPixels($,ot,nt,st,R.convert(Be),R.convert(te),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Lt.bindFramebuffer(j.READ_FRAMEBUFFER,re);let tn=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Of(j,tn,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,bn),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Nt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(bn),j.deleteSync(tn),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,$=null,ot=0){let nt=Math.pow(2,-ot),st=Math.floor(U.image.width*nt),Nt=Math.floor(U.image.height*nt),ne=$!==null?$.x:0,Ft=$!==null?$.y:0;de.setTexture2D(U,0),Lt.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,ot,0,0,ne,Ft,st,Nt),Lt.unbindTexture()},this.copyTextureToTexture=function(U,$,ot=null,nt=null,st=0,Nt=0){let ne,Ft,Xt,re,ge,Be,te,Ce,bn,tn=U.isCompressedTexture?U.mipmaps[Nt]:U.image;if(ot!==null)ne=ot.max.x-ot.min.x,Ft=ot.max.y-ot.min.y,Xt=ot.isBox3?ot.max.z-ot.min.z:1,re=ot.min.x,ge=ot.min.y,Be=ot.isBox3?ot.min.z:0;else{let Oe=Math.pow(2,-st);ne=Math.floor(U.width*Oe),Ft=Math.floor(U.height*Oe),U.isDataArrayTexture?Xt=tn.depth:U.isData3DTexture?Xt=Math.floor(tn.depth*Oe):Xt=1,re=0,ge=0,Be=0}nt!==null?(te=nt.x,Ce=nt.y,bn=nt.z):(te=0,Ce=0,bn=0);let en=R.convert($.format),Un=R.convert($.type),ee;$.isData3DTexture?(de.setTexture3D($,0),ee=j.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(de.setTexture2DArray($,0),ee=j.TEXTURE_2D_ARRAY):(de.setTexture2D($,0),ee=j.TEXTURE_2D),Lt.activeTexture(j.TEXTURE0),Lt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,$.flipY),Lt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Lt.pixelStorei(j.UNPACK_ALIGNMENT,$.unpackAlignment);let An=Lt.getParameter(j.UNPACK_ROW_LENGTH),Xe=Lt.getParameter(j.UNPACK_IMAGE_HEIGHT),Es=Lt.getParameter(j.UNPACK_SKIP_PIXELS),On=Lt.getParameter(j.UNPACK_SKIP_ROWS),Cs=Lt.getParameter(j.UNPACK_SKIP_IMAGES);Lt.pixelStorei(j.UNPACK_ROW_LENGTH,tn.width),Lt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,tn.height),Lt.pixelStorei(j.UNPACK_SKIP_PIXELS,re),Lt.pixelStorei(j.UNPACK_SKIP_ROWS,ge),Lt.pixelStorei(j.UNPACK_SKIP_IMAGES,Be);let di=U.isDataArrayTexture||U.isData3DTexture,cs=$.isDataArrayTexture||$.isData3DTexture;if(U.isDepthTexture){let Oe=ue.get(U),En=ue.get($),pi=ue.get(Oe.__renderTarget),an=ue.get(En.__renderTarget);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,pi.__webglFramebuffer),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let un=0;un<Xt;un++)di&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ue.get(U).__webglTexture,st,Be+un),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ue.get($).__webglTexture,Nt,bn+un)),j.blitFramebuffer(re,ge,re+ne,ge+Ft,te,Ce,te+ne,Ce+Ft,j.DEPTH_BUFFER_BIT,j.NEAREST);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(st!==0||U.isRenderTargetTexture||ue.has(U)){let Oe=ue.get(U),En=ue.get($);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,N),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,F);for(let pi=0;pi<Xt;pi++)di?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Oe.__webglTexture,st,Be+pi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Oe.__webglTexture,st),cs?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,En.__webglTexture,Nt,bn+pi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,En.__webglTexture,Nt),st!==0?j.blitFramebuffer(re,ge,re+ne,ge+Ft,te,Ce,te+ne,Ce+Ft,j.COLOR_BUFFER_BIT,j.NEAREST):cs?j.copyTexSubImage3D(ee,Nt,te,Ce,bn+pi,re,ge,ne,Ft):j.copyTexSubImage2D(ee,Nt,te,Ce,re,ge,ne,Ft);Lt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else cs?U.isDataTexture||U.isData3DTexture?j.texSubImage3D(ee,Nt,te,Ce,bn,ne,Ft,Xt,en,Un,tn.data):$.isCompressedArrayTexture?j.compressedTexSubImage3D(ee,Nt,te,Ce,bn,tn.width,tn.height,Xt,en,tn.data):j.texSubImage3D(ee,Nt,te,Ce,bn,ne,Ft,Xt,en,Un,tn):U.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Nt,te,Ce,ne,Ft,en,Un,tn.data):U.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Nt,te,Ce,tn.width,tn.height,en,tn.data):j.texSubImage2D(j.TEXTURE_2D,Nt,te,Ce,ne,Ft,en,Un,tn);Lt.pixelStorei(j.UNPACK_ROW_LENGTH,An),Lt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Xe),Lt.pixelStorei(j.UNPACK_SKIP_PIXELS,Es),Lt.pixelStorei(j.UNPACK_SKIP_ROWS,On),Lt.pixelStorei(j.UNPACK_SKIP_IMAGES,Cs),Nt===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&j.generateMipmap(ee),Lt.unbindTexture()},this.initRenderTarget=function(U){ue.get(U).__webglFramebuffer===void 0&&de.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?de.setTextureCube(U,0):U.isData3DTexture?de.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?de.setTexture2DArray(U,0):de.setTexture2D(U,0),Lt.unbindTexture()},this.resetState=function(){H=0,q=0,z=null,Lt.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=We._getDrawingBufferColorSpace(t),e.unpackColorSpace=We._getUnpackColorSpace()}};var qt=(i,t,e)=>i<t?t:i>e?e:i,Ut=(i,t,e)=>i+(t-i)*e,Ye=(i,t,e)=>(e=qt((e-i)/(t-i),0,1),e*e*(3-2*e)),Ge=i=>()=>(i=i*16807%2147483647)/2147483647,Md=(i,t)=>{let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},bs=new Uint8Array(512);{let i=Ge(1337),t=[...Array(256).keys()];for(let e=255;e>0;e--){let n=i()*(e+1)|0;[t[e],t[n]]=[t[n],t[e]]}for(let e=0;e<512;e++)bs[e]=t[e&255]}var ko=new Float32Array(256),Go=new Float32Array(256);for(let i=0;i<256;i++)ko[i]=Math.cos(i*2.399963),Go[i]=Math.sin(i*2.399963);function Bn(i,t){let e=Math.floor(i),n=Math.floor(t),s=i-e,r=t-n,o=e&255,l=n&255,a=s*s*s*(s*(s*6-15)+10),c=r*r*r*(r*(r*6-15)+10),h=bs[bs[o]+l],u=bs[bs[o+1]+l],f=bs[bs[o]+l+1],p=bs[bs[o+1]+l+1],m=ko[h]*s+Go[h]*r,x=ko[u]*(s-1)+Go[u]*r,g=ko[f]*s+Go[f]*(r-1),d=ko[p]*(s-1)+Go[p]*(r-1),v=m+a*(x-m),M=g+a*(d-g);return(v+c*(M-v))*1.5}function Gi(i,t,e){let n=0,s=.5;for(let r=0;r<e;r++)n+=s*Bn(i,t),i=i*2.03+17.1,t=t*2.03+9.7,s*=.5;return n}function nc(i,t,e){let n=0,s=.5,r=1,o=0;for(let l=0;l<e;l++){let a=1-Math.abs(Bn(i,t));a*=a,a*=r,r=qt(a*1.6,0,1),n+=a*s,o+=s,i=i*2.07+31.4,t=t*2.07+11.2,s*=.5}return n/o}function wi(i,t=4){let e=i.match(/[MLCZ]|-?\d*\.?\d+(?:e-?\d+)?/gi)||[],n=[],s=0,r=null,o="",l=0,a=0,c=()=>+e[s++];for(;s<e.length;)if(/[MLCZ]/i.test(e[s])&&(o=e[s++].toUpperCase()),o=="M")l=c(),a=c(),r={p:[[l,a]],closed:!1},n.push(r),o="L";else if(o=="L")l=c(),a=c(),r.p.push([l,a]);else if(o=="C"){let h=c(),u=c(),f=c(),p=c(),m=c(),x=c(),g=Math.hypot(h-l,u-a)+Math.hypot(f-h,p-u)+Math.hypot(m-f,x-p),d=Math.max(2,Math.ceil(g/t));for(let v=1;v<=d;v++){let M=v/d,_=1-M;r.p.push([_*_*_*l+3*_*_*M*h+3*_*M*M*f+M*M*M*m,_*_*_*a+3*_*_*M*u+3*_*M*M*p+M*M*M*x])}l=m,a=x}else o=="Z"?(r.p.push([...r.p[0]]),r.closed=!0,[l,a]=r.p[0],o=""):s++;return n}function iv(i){let t=[],e=null;for(let n of i){let s=n.p[0];if(e){let r=e[e.length-1],o=e[e.length-2]||r,l=n.p[1]||s,a=Math.atan2(r[1]-o[1],r[0]-o[0]),c=Math.atan2(l[1]-s[1],l[0]-s[0]),h=Math.abs(Math.atan2(Math.sin(a-c),Math.cos(a-c)));if(Math.hypot(r[0]-s[0],r[1]-s[1])<.6&&h<1){e.push(...n.p.slice(1));continue}}e=n.p.slice(),t.push(e)}return t.filter(n=>n.length>1)}function ri(i,t){let e=[0];for(let l=1;l<i.length;l++)e.push(e[l-1]+Math.hypot(i[l][0]-i[l-1][0],i[l][1]-i[l-1][1]));let n=e[e.length-1],s=Math.max(1,Math.round(n/t)),r=[],o=0;for(let l=0;l<=s;l++){let a=n*l/s;for(;o<e.length-2&&e[o+1]<a;)o++;let c=(a-e[o])/(e[o+1]-e[o]||1);r.push([i[o][0]+(i[o+1][0]-i[o][0])*c,i[o][1]+(i[o+1][1]-i[o][1])*c])}return r}var Di=(i,t)=>[Math.round((i-90)/.43-1880),Math.round((t-32)/.43-800)];var ks=i=>{let t=i.map(n=>Di(...n)),e="M"+t[0];for(let n=0;n<t.length-1;n++){let s=t[n-1]||t[n],r=t[n],o=t[n+1],l=t[n+2]||o;e+=`C${[r[0]+(o[0]-s[0])/6,r[1]+(o[1]-s[1])/6]} ${[o[0]-(l[0]-r[0])/6,o[1]-(l[1]-r[1])/6]} ${o}`}return e},nu=[["fast","Grand Coast Highway",[[400,342],[408,480],[480,505],[620,510],[790,505],[802,395],[812,343]]],["mountain","Serpent Pass touge",[[455,342],[490,400],[465,440],[525,455],[545,415],[590,440],[610,490]]],["secondary","Canyon Run",[[610,490],[680,470],[700,420],[770,430],[802,395]]],["main","Festival Drag Strip",[[140,385],[215,416],[300,400]]],["mountain","East Hills Drift Descent",[[1180,300],[1130,350],[1175,390],[1130,420],[1190,470],[1230,488]]],["main","Coast Road East",[[980,342],[1040,300],[1095,205],[1160,175],[1245,185]]],["secondary","Lighthouse Lap",[[665,620],[590,590],[570,615],[610,650],[665,620]]],["secondary","Southport Docks Loop",[[1090,665],[1040,640],[960,650],[945,675],[1040,690],[1090,665]]],["bridge","Southport Link",[[1035,590],[1030,625],[1040,640]]]],ic=[["Snowcap Summit Climb",[[455,360],[430,320],[475,300],[440,255],[500,240],[520,275],[575,255],[560,225]]],["Glacier Hairpins",[[600,385],[625,355],[590,345],[640,320],[610,305],[665,285],[720,300],[750,345]]],["Northwood Ridge Trail",[[850,200],[800,160],[830,135],[775,115],[800,70],[860,55],[930,65],[1010,90],[1040,150],[975,195]]],["East Hills Sky Climb",[[1100,385],[1140,355],[1105,325],[1150,290],[1120,250],[1175,235],[1145,195],[1200,160],[1250,185]]],["Savanna Gravel Loop",[[140,300],[200,265],[270,275],[305,325]]]],Vo=[[150,345],[232,292],[340,312],[440,272],[565,292],[690,282],[775,212],[905,205],[1060,190],[1180,215],[1262,300],[1230,440],[1222,560],[1125,668],[1e3,682],[850,645],[615,628],[545,500],[440,480],[315,425],[190,412],[150,345]],sc=[[150,345,"Amberveld"],[440,272,"Snowcap"],[905,205,"Northwood"],[1262,300,"East Hills"],[1222,560,"Akari"],[1e3,682,"Southport"],[615,628,"Lighthouse"],[315,425,"Pine Valley"]],Ho=[[215,400,"F","#ff2e88","Harbor Festival","Main stage and drag strip: the hub for seasonal events."],[545,455,"D","#57f2b0","Serpent Pass Drift Zone","Chain the hairpins for a drift score."],[1150,405,"D","#57f2b0","East Hills Drift Descent","Downhill switchbacks on the east side."],[640,505,"S","#ffd23f","Coast Highway Speed Trap","Longest flat run on the map."],[1005,325,"S","#ffd23f","Expressway Speed Camera","Flat out from Old Town."],[235,345,"J","#35d0d8","Savanna Big Jump","Stunt ramp over the dunes."],[955,420,"G","#ff8a1f","Harbor Garage","Repair, paint and tune."],[470,345,"\u26FD","#ffffff","Pine Hollow Fuel","Refuel before the climb."],[1285,165,"P","#c64bff","Summit Photo Spot","Sunset view over the whole island."],[615,620,"T","#ff5a3c","Lighthouse Time Trial","One clean lap round the isle."],[1e3,665,"H","#ff5a3c","Docks Heist","Container yards by the water."]],sv={"roads-town":["city",10.5],"roads-pass":["mountain",9],"roads-hollow":["rural",8],"roads-northwood":["rural",8],"roads-village":["village",6],"roads-kingsway":["city",11.5],"roads-akari":["city",11],"roads-bridges":["bridge",10.5],"roads-amberveld":["rural",9]},bd={main:12,mountain:8.5,tunnel:8.5,secondary:8,fast:14,bridge:10},eu={city:0,rural:1,secondary:1,mountain:2,tunnel:2,fast:3,main:3,bridge:4,village:5,trail:6};function Sd(i){let t=[];return i.querySelectorAll("#roads path").forEach(e=>{let[n,s]=sv[e.id];iv(wi(e.getAttribute("d"))).forEach(r=>t.push({name:e.id,cls:eu[n],kind:n,w:s,set:"old",pts:r}))}),i.querySelectorAll("#new-roads path[class^=new]").forEach(e=>{let n=e.getAttribute("class").slice(4),s=(e.querySelector("title")||{textContent:""}).textContent;wi(e.getAttribute("d")).forEach(r=>t.push({name:s,cls:eu[n],kind:n,w:bd[n],set:"new",pts:r.p}))}),nu.forEach(([e,n,s])=>t.push({name:n,cls:eu[e],kind:e,w:bd[e],set:"new",pts:wi(ks(s))[0].p})),ic.forEach(([e,n])=>t.push({name:e,cls:6,kind:"trail",w:3.4,set:"cycle",pts:wi(ks(n))[0].p})),t.push(...rv()),t}var Gs=(i,t)=>{let e=i.length,n=r=>t?i[(r+e)%e]:i[Math.max(0,Math.min(e-1,r))],s="M"+i[0];for(let r=0;r<(t?e:e-1);r++){let o=n(r-1),l=n(r),a=n(r+1),c=n(r+2);s+=`C${[l[0]+(a[0]-o[0])/6,l[1]+(a[1]-o[1])/6]} ${[a[0]-(c[0]-l[0])/6,a[1]-(c[1]-l[1])/6]} ${a}`}return s},iu=[[-455,-470],[-470,-415],[-505,-345],[-545,-280],[-540,-215],[-505,-160],[-490,-100],[-498,-45],[-535,-5],[-570,12],[-535,28],[-485,58],[-435,48],[-395,72],[-398,118],[-418,160],[-378,205],[-318,190],[-282,226],[-318,268],[-350,300],[-352,360]],su=[["forest","Deepwood Road",[[-418,-28],[-375,18],[-325,42],[-286,84],[-283,125],[-256,165],[-247,215],[-252,268],[-292,304]]],["forest","Riverbend Track",[[-487,150],[-455,172],[-437,214],[-402,246],[-398,304]]],["forest","Gorge Road",[[-392,-29],[-418,-78],[-396,-128],[-352,-150],[-326,-200],[-346,-252],[-350,-298]]],["forest","Old Growth Road",[[-262,-630],[-312,-690],[-272,-742],[-190,-772],[-105,-745],[-45,-705],[-8,-650]]],["forest","Eastwood Road",[[250,-560],[318,-586],[388,-562],[432,-505],[402,-448],[432,-402]]],["dirt","Timberline Enduro",[[-250,-72],[-262,-130],[-300,-168],[-284,-226],[-248,-276],[-284,-332],[-332,-348],[-392,-342],[-388,-288],[-372,-232],[-402,-178],[-368,-108],[-425,-62],[-385,-34]]],["dirt","Deepwood Loop",[[-266,112],[-292,150],[-268,200],[-266,248],[-308,292],[-372,286],[-432,272],[-462,226],[-428,186],[-450,138],[-402,142],[-342,134]],1],["dirt","Old Growth Trail",[[-232,-470],[-300,-482],[-352,-540],[-372,-602],[-332,-662],[-326,-738],[-250,-792],[-150,-806],[-62,-772],[18,-742]]],["dirt","Safari Track",[[-1702,-118],[-1650,-152],[-1590,-172],[-1530,-154],[-1478,-132],[-1436,-88],[-1490,-62],[-1540,-104],[-1640,-86]],1],["dirt","Safari Gate",[[-1436,-88],[-1402,-93],[-1364,-95]]]];function rv(){return su.map(([i,t,e,n])=>({name:t,cls:i=="forest"?5:6,kind:i,w:i=="forest"?5.6:2.9,set:i=="forest"?"wild":"dirt",loop:n,pts:wi(Gs(e,n))[0].p}))}var pu={};wp(pu,{C:()=>Ot,F:()=>K,G:()=>me,H:()=>Ve,N:()=>Fe,NX:()=>vt,NZ:()=>Se,SH:()=>Vi,SW:()=>$n,SX:()=>ru,SZ:()=>qo,X0:()=>Ue,Z0:()=>De,at:()=>Le,bil:()=>we,blur:()=>Ss,cellKey:()=>Td,erode:()=>lu,finish:()=>hu,graph:()=>cu,hashNodes:()=>Gr,masks:()=>ou,onLand:()=>av,railDist:()=>oc,shadowSweep:()=>uu,shape:()=>au,streams:()=>du,wildMask:()=>fu});var Ot=2.5,vt=1281,Se=769,Ue=-2050,De=-980,ru=(vt-1)*Ot,qo=(Se-1)*Ot,Fe=vt*Se,K={},Le=(i,t)=>qt(Math.round((t-De)/Ot),0,Se-1)*vt+qt(Math.round((i-Ue)/Ot),0,vt-1);function we(i,t,e){let n=qt((t-Ue)/Ot,0,vt-1.001),s=qt((e-De)/Ot,0,Se-1.001),r=n|0,o=s|0;n-=r,s-=o;let l=o*vt+r;return(i[l]*(1-n)+i[l+1]*n)*(1-s)+(i[l+vt]*(1-n)+i[l+vt+1]*n)*s}var Ve=(i,t)=>we(K.h,i,t);function rc(i,t){let n=new Float32Array(Fe),s=Math.max(vt,Se),r=new Float32Array(s),o=new Float32Array(s),l=new Int32Array(s),a=new Float32Array(s+1);for(let h=0;h<Fe;h++)n[h]=i[h]>127==t?0:1e9;let c=h=>{let u=0;l[0]=0,a[0]=-1e9,a[1]=1e9;for(let f=1;f<h;f++){let p;do{let m=l[u];p=(r[f]+f*f-(r[m]+m*m))/(2*f-2*m)}while(p<=a[u]&&--u>-1);u++,l[u]=f,a[u]=p,a[u+1]=1e9}u=0;for(let f=0;f<h;f++){for(;a[u+1]<f;)u++;let p=l[u];o[f]=(f-p)*(f-p)+r[p]}};for(let h=0;h<vt;h++){for(let u=0;u<Se;u++)r[u]=n[u*vt+h];c(Se);for(let u=0;u<Se;u++)n[u*vt+h]=o[u]}for(let h=0;h<Se;h++){let u=h*vt;for(let f=0;f<vt;f++)r[f]=n[u+f];c(vt);for(let f=0;f<vt;f++)n[u+f]=Math.sqrt(o[f])*Ot}return n}function Ss(i,t,e=3){let n=Float32Array.from(i),s=new Float32Array(Fe);for(let r=0;r<e;r++){for(let o=0;o<Se;o++){let l=o*vt,a=0;for(let c=-t;c<=t;c++)a+=n[l+qt(c,0,vt-1)];for(let c=0;c<vt;c++)s[l+c]=a/(2*t+1),a+=n[l+Math.min(vt-1,c+t+1)]-n[l+Math.max(0,c-t)]}for(let o=0;o<vt;o++){let l=0;for(let a=-t;a<=t;a++)l+=s[qt(a,0,Se-1)*vt+o];for(let a=0;a<Se;a++)n[a*vt+o]=l/(2*t+1),l+=s[Math.min(Se-1,a+t+1)*vt+o]-s[Math.max(0,a-t)*vt+o]}}return n}function ou(i){let t=document.createElement("canvas");t.width=vt,t.height=Se;let e=t.getContext("2d",{willReadFrequently:!0}),n=a=>{e.setTransform(1,0,0,1,0,0),e.fillStyle="#000",e.fillRect(0,0,vt,Se),e.setTransform(1/Ot,0,0,1/Ot,-Ue/Ot+.5,-De/Ot+.5),e.fillStyle=e.strokeStyle="#fff",a();let c=e.getImageData(0,0,vt,Se).data,h=new Uint8Array(Fe);for(let u=0;u<Fe;u++)h[u]=c[u*4];return h},s=a=>[...i.querySelectorAll("#land path")].filter(c=>c.getAttribute("fill")==a&&!c.closest("clipPath")).map(c=>new Path2D(c.getAttribute("d"))),r=a=>n(()=>s(a).forEach(c=>e.fill(c))),o=new Path2D(i.querySelector("#village-river").getAttribute("d")),l=new Path2D(Gs(iu));K.river=ri(wi(Gs(iu))[0].p,5),K.land=n(()=>{s("#6f9a57").concat(s("#a9a698")).forEach(a=>e.fill(a)),e.strokeStyle="#000",e.lineWidth=13,e.stroke(o),e.lineWidth=27,e.lineJoin=e.lineCap="round",e.stroke(l)}),K.riv=n(()=>{e.lineWidth=31,e.lineJoin=e.lineCap="round",e.stroke(l);let a=new Path2D;a.ellipse(-571,8,48,27,0,0,7),e.fill(a)}),K.sand=r("#dcb568"),K.snow=r("#e9eef0"),K.city=r("#a9a698"),K.vill=r("#b9cf72")}function au(){let i=rc(K.land,!1),t=rc(K.land,!0),e=K.sd=new Float32Array(Fe);for(let c=0;c<Fe;c++)e[c]=i[c]>0?i[c]-Ot/2:-(t[c]-Ot/2);K.sd=Ss(e,1,2);let n=K.cityD=rc(K.city,!0),s=Ss(K.snow,14),r=Ss(K.snow,40),o=Ss(K.sand,8),l=Ss(K.vill,5),a=K.h=new Float32Array(Fe);K.sandB=o,K.snowB=s,K.villB=l;for(let c=0;c<Se;c++)for(let h=0;h<vt;h++){let u=c*vt+h,f=Ue+h*Ot,p=De+c*Ot,m=K.sd[u];if(m<=0){let C=-m;if(K.riv[u]>127&&Math.abs(p)<420){a[u]=-Math.min(C*.36+.12,4.2);continue}a[u]=-Math.min(C*.14,5)-Math.min(Math.max(0,C-20)*.12,26)-.05;continue}let x=f+Gi(f/170,p/170,3)*70,g=p+Gi(f/170+40,p/170,3)*70,d=Ye(.04,.8,s[u]/255),v=Ye(.02,.7,r[u]/255),M=o[u]/255,_=l[u]/255,S=d+v>.01?nc(x/235,g/235,6):0,b=6+(Gi(x/210,g/210,5)+.42)*34*(1-_)+v*(26+46*S)+d*(34+185*S*S);b=Ut(b,6+(Gi(f/170,p/170,4)+.35)*10+Math.max(0,Bn(f/90+7,p/90)-.42)*62,M),b=Ut(b,6.5+Gi(f/60,p/60,3)*3,_);let y=1-Ye(4,70,n[u]);b=Ut(b,4,y);let w=Ye(-.12,.22,Bn(f/190+3,p/190-8))*(1-M)*(1-_),E=Ut(58,14,w),T=Ut(m*.075,b,Ye(0,E,m)),A=Math.min(4,m*1.7);a[u]=Ut(T,A,1-Ye(0,14,n[u]))}}function lu(i){let t=K.h,e=Ge(4242),n=[];for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let a=2.6-Math.hypot(l,o);a>0&&n.push([o*vt+l,a])}let s=n.reduce((o,l)=>o+l[1],0);n.forEach(o=>o[1]/=s);let r=[];for(let o=0;o<Fe;o+=3)t[o]>14&&K.sd[o]>12&&K.cityD[o]>30&&r.push(o);if(r.length)for(let o=0;o<i;o++){let l=r[e()*r.length|0],a=l%vt+e(),c=(l/vt|0)+e(),h=0,u=0,f=1,p=1,m=0;for(let x=0;x<34;x++){let g=a|0,d=c|0;if(g<3||d<3||g>vt-5||d>Se-5)break;let v=a-g,M=c-d,_=d*vt+g,S=t[_],b=t[_+1],y=t[_+vt],w=t[_+vt+1],E=(b-S)*(1-M)+(w-y)*M,T=(y-S)*(1-v)+(w-b)*v,A=S*(1-v)*(1-M)+b*v*(1-M)+y*(1-v)*M+w*v*M;h=h*.08-E*.92,u=u*.08-T*.92;let C=Math.hypot(h,u);if(C<1e-5||(h/=C,u/=C,a+=h,c+=u,a<3||c<3||a>vt-5||c>Se-5))break;let P=ov(t,a,c),N=P-A;if(P<3)break;let F=Math.max(-N*f*p*1.6,.04);if(m>F||N>0){let H=N>0?Math.min(N,m):(m-F)*.3;m-=H,t[_]+=H*(1-v)*(1-M),t[_+1]+=H*v*(1-M),t[_+vt]+=H*(1-v)*M,t[_+vt+1]+=H*v*M}else{let H=Math.min((F-m)*.32,-N);for(let[q,z]of n)t[_+q]-=H*z;m+=H}f=Math.sqrt(Math.max(0,f*f-N*3)),p*=.985}}}var ov=(i,t,e)=>{let n=t|0,s=e|0;t-=n,e-=s;let r=s*vt+n;return(i[r]*(1-t)+i[r+1]*t)*(1-e)+(i[r+vt]*(1-t)+i[r+vt+1]*t)*e},me={x:[],z:[],y:[],adj:[],road:[],wet:[]},Td=(i,t,e)=>Math.floor(i/e)*100003+Math.floor(t/e);function Gr(i,t){let e=new Map;for(let n=0;n<me.x.length;n++){if(t&&!t(n))continue;let s=Td(me.x[n],me.z[n],i),r=e.get(s);r?r.push(n):e.set(s,[n])}return(n,s,r)=>{let o=Math.floor(n/i),l=Math.floor(s/i);for(let a=-1;a<2;a++)for(let c=-1;c<2;c++){let h=e.get((o+a)*100003+l+c);if(h)for(let u of h)r(u)}}}function cu(i){let e=i.map(A=>ri(A.pts,4));i.forEach((A,C)=>{if(!(A.set=="old"||A.loop))for(let P of[0,1]){let N=e[C],F=P?N[N.length-1]:N[0],H=A.cls==6?40:A.set=="wild"?60:380,q=null,z=P?N[N.length-4]:N[3],L=z&&Math.hypot(F[0]-z[0],F[1]-z[1])||1,O=z?(F[0]-z[0])/L:0,X=z?(F[1]-z[1])/L:0;if(e.forEach((J,tt)=>{if(tt!=C&&i[tt].cls!=6)for(let W of J){let Q=W[0]-F[0],B=W[1]-F[1],Y=Math.hypot(Q,B),Z=Y<34?Y:Y*(1.5-.5*(Q*O+B*X)/Y)+30;Z<H&&(H=Z,q=W)}}),q){let J=Math.hypot(q[0]-F[0],q[1]-F[1]);if(J>3){let tt=[];if(J<=34)tt.push([...q]);else{let W=J*.45,Q=[F[0]+O*W,F[1]+X*W],B=Math.ceil(J/8);for(let Y=1;Y<=B;Y++){let Z=Y/B,at=1-Z;tt.push([at*at*F[0]+2*at*Z*Q[0]+Z*Z*q[0],at*at*F[1]+2*at*Z*Q[1]+Z*Z*q[1]])}(K.links||(K.links=[])).push([F,...tt])}for(let W of tt)P?A.pts.push(W):A.pts.unshift(W)}}}}),i.forEach((A,C)=>{A.p=ri(A.pts,4),A.i0=me.x.length,A.p.forEach((P,N)=>{let F=me.x.length;if(me.x.push(P[0]),me.z.push(P[1]),me.road.push(C),me.adj.push([]),N){let H=Math.hypot(P[0]-A.p[N-1][0],P[1]-A.p[N-1][1]);me.adj[F].push([F-1,H]),me.adj[F-1].push([F,H])}}),A.i1=me.x.length});let n=Gr(8),s=me.x.length;for(let A=0;A<s;A++)n(me.x[A],me.z[A],C=>{if(C<=A||me.road[A]==me.road[C]&&C-A<10)return;let P=Math.hypot(me.x[A]-me.x[C],me.z[A]-me.z[C]);P<5.2&&(me.adj[A].push([C,P]),me.adj[C].push([A,P]))});let r=Ss(K.h,4,2),o=new Float32Array(s),l=new Uint8Array(s),a=new Float32Array(s);for(let A=0;A<s;A++){let C=me.x[A],P=me.z[A],N=we(K.sd,C,P);me.wet[A]=N<1?1:0,o[A]=N>0?Math.max(3.2,we(r,C,P)):(K.riv[Le(C,P)]>127&&i[me.road[A]].cls>=5?3.7:4.6)+Math.min(6,-N*.06),K.city[Le(C,P)]>127&&N>3&&(o[A]=4,l[A]=1);let F=i[me.road[A]];a[A]=F.kind=="forest"?.125:[.05,.1,.135,.075,.07,.07,.2][F.cls]}let c=(A,C)=>{for(let P=0;P<70;P++){let N=0,F=H=>{for(let[q,z]of me.adj[H]){let L=(a[H]+a[q])*.5*z,O=A[q]+C*L;(C>0?O<A[H]-.001:O>A[H]+.001)&&(A[H]=O,N=1)}};for(let H=0;H<s;H++)F(H);for(let H=s-1;H>=0;H--)F(H);if(!N)break}return A},h=c(o.slice(),1),u=c(o.slice(),-1),f=new Float32Array(s);for(let A=0;A<s;A++)f[A]=h[A]*.6+u[A]*.4;let p=new Float32Array(s).fill(1e4),m=new Float32Array(s).fill(-1e4);for(let A=0;A<s;A++)l[A]&&(p[A]=m[A]=4);c(p,1),c(m,-1);for(let A=0;A<24;A++)for(let C=0;C<s;C++){let P=0,N=me.adj[C];for(let[F]of N)P+=f[F];f[C]=qt(f[C]*.4+P/N.length*.6,m[C],p[C])}me.y=f,me.n=s;let x=K.rf=new Float32Array(Fe),g=K.rd=new Float32Array(Fe).fill(99),d=K.rw=new Uint8Array(Fe);i.forEach(A=>{let C=A.w/2+4.5;for(let P=A.i0;P<A.i1-1;P++)for(let N=0;N<2;N++){let F=N/2,H=Ut(me.x[P],me.x[P+1],F),q=Ut(me.z[P],me.z[P+1],F),z=Ut(f[P],f[P+1],F),L=Math.ceil((H-C-Ue)/Ot),O=(H+C-Ue)/Ot,X=Math.ceil((q-C-De)/Ot),J=(q+C-De)/Ot;for(let tt=X;tt<=J;tt++)for(let W=L;W<=O;W++){if(W<0||tt<0||W>=vt||tt>=Se)continue;let Q=Math.hypot(Ue+W*Ot-H,De+tt*Ot-q)-A.w/2,B=tt*vt+W;Q<g[B]&&Q<4.5&&(g[B]=Q,x[B]=z,d[B]=me.wet[P]?2:1)}}});for(let A=0;A<3;A++){let C=x.slice();for(let P=vt+1;P<Fe-vt-1;P++)if(g[P]<9){let N=0,F=0;for(let H of[0,1,-1,vt,-vt,vt+1,vt-1,-vt+1,-vt-1])g[P+H]<9&&(N+=C[P+H],F++);x[P]=N/F}}let v=K.h,M=new Float32Array(Fe).fill(1e5),_=new Float32Array(Fe).fill(-1e5);for(let A=0;A<Fe;A++)g[A]<2.6&&d[A]==1&&K.sd[A]>1&&(M[A]=_[A]=x[A]);let S=1.05*Ot,b=.72*Ot,y=Math.SQRT2,w=(A,C,P)=>{M[C]+S*P<M[A]&&(M[A]=M[C]+S*P),_[C]-b*P>_[A]&&(_[A]=_[C]-b*P)};for(let A=0;A<2;A++){for(let C=1;C<Se-1;C++)for(let P=1;P<vt-1;P++){let N=C*vt+P;w(N,N-1,1),w(N,N-vt,1),w(N,N-vt-1,y),w(N,N-vt+1,y)}for(let C=Se-2;C>0;C--)for(let P=vt-2;P>0;P--){let N=C*vt+P;w(N,N+1,1),w(N,N+vt,1),w(N,N+vt+1,y),w(N,N+vt-1,y)}}let E=new Uint8Array(Fe);for(let A=0;A<Fe;A++){if(K.sd[A]<=1.5)continue;let C=v[A];v[A]=_[A]>M[A]?(_[A]+M[A])/2:qt(C,_[A],M[A]),Math.abs(v[A]-C)>.3&&(E[A]=1)}let T=v.slice();for(let A=vt+1;A<Fe-vt-1;A++)E[A]&&g[A]>1&&(v[A]=(T[A]*2+T[A-1]+T[A+1]+T[A-vt]+T[A+vt])/6);for(let A=0;A<Fe;A++)d[A]==1&&g[A]<1.6&&K.sd[A]>1&&(v[A]=x[A]-.35);K.cut=E}function oc(i,t){let e=K.rl||(K.rl=new Float32Array(Fe).fill(99));for(let[n,s]of i)for(let o=Math.ceil((s-24-De)/Ot);o<=(s+24-De)/Ot;o++)for(let l=Math.ceil((n-24-Ue)/Ot);l<=(n+24-Ue)/Ot;l++){if(l<0||o<0||l>=vt||o>=Se)continue;let a=Math.hypot(Ue+l*Ot-n,De+o*Ot-s)-t/2,c=o*vt+l;a<e[c]&&(e[c]=a)}}function hu(){let i=K.h,t=Ss(i,4,2),e=Ss(i,22,2);K.ao=new Float32Array(Fe),K.forest=new Float32Array(Fe);let n=rc(K.wildM,!0);K.deep=new Float32Array(Fe),K.slope=new Float32Array(Fe),K.nx=new Float32Array(Fe),K.nz=new Float32Array(Fe);for(let s=1;s<Se-1;s++)for(let r=1;r<vt-1;r++){let o=s*vt+r,l=Ue+r*Ot,a=De+s*Ot,c=(i[o+1]-i[o-1])/(2*Ot),h=(i[o+vt]-i[o-vt])/(2*Ot),u=1/Math.sqrt(1+c*c+h*h);K.nx[o]=-c*u,K.nz[o]=-h*u,K.slope[o]=Math.hypot(c,h),K.ao[o]=qt(1-Math.max(0,t[o]-i[o])*.075-Math.max(0,e[o]-i[o])*.013,.35,1);let f=K.sandB[o]/255,p=K.villB[o]/255,m=Ye(-.3,.12,Gi(l/120,a/120,3))*.95;m*=1-Ye(.75,1.25,K.slope[o]),m*=1-Ye(105,150,i[o]+Bn(l/40,a/40)*24),m*=Ye(2.2,6,i[o])*Ye(5,16,K.cityD[o])*(1-f*.93)*(1-p*.88);let x=(1-Ye(50,115,n[o]))*(1-Ye(.95,1.35,K.slope[o]))*(1-Ye(120,160,i[o]))*Ye(1.6,3.4,i[o])*Ye(4,14,K.cityD[o])*(1-f)*(1-p);K.deep[o]=x,K.forest[o]=Math.max(m,x)}K.edge=K.rd.slice()}function av(i,t){return we(K.sd,i,t)>0}var $n=320,Vi=192,Vs=new Float32Array($n*Vi),Wo=new Float32Array($n*Vi),wd=!1;function uu(i,t,e){if(!wd){for(let u=0;u<Vi;u++)for(let f=0;f<$n;f++)Wo[u*$n+f]=K.h[Math.min(Se-1,u*4+2)*vt+Math.min(vt-1,f*4+2)];wd=!0}let n=Math.hypot(i,e)||1e-4,s=i/n,r=e/n,o=Math.max(Math.abs(s),Math.abs(r)),l=s/o,a=r/o,c=Ot*4/o*Math.max(t,.02)/n,h=Math.abs(l)>=Math.abs(a);if(Vs.fill(-60),h){let u=Math.sign(l);for(let f=1;f<$n;f++){let p=u>0?$n-1-f:f;for(let m=0;m<Vi;m++){let x=qt(m+a,0,Vi-1.001),g=x|0,d=x-g,v=p+u,M=g*$n+v,_=Wo[M]*(1-d)+Wo[M+$n]*d,S=Vs[M]*(1-d)+Vs[M+$n]*d;Vs[m*$n+p]=Math.max(_,S)-c}}}else{let u=Math.sign(a);for(let f=1;f<Vi;f++){let p=u>0?Vi-1-f:f;for(let m=0;m<$n;m++){let x=qt(m+l,0,$n-1.001),g=x|0,d=x-g,v=p+u,M=v*$n+g,_=Wo[M]*(1-d)+Wo[M+1]*d,S=Vs[M]*(1-d)+Vs[M+1]*d;Vs[p*$n+m]=Math.max(_,S)-c}}}return Vs}function fu(i){let t=K.wildM=new Uint8Array(Fe);for(let e of i)if((e.set=="wild"||e.set=="dirt")&&e.name!="Safari Track")for(let n of e.p)t[Le(n[0],n[1])]=255;for(let e of K.river)Math.abs(e[1])<400&&(t[Le(e[0],e[1])]=255)}function du(i){let e=(vt-1)/4+1,n=(Se-1)/4+1,s=new Float32Array(e*n),r=new Int32Array(e*n).fill(-2),o=[],l=K.h;for(let u=0;u<n;u++)for(let f=0;f<e;f++){let p=Math.min(Se-1,u*4)*vt+Math.min(vt-1,f*4);s[u*e+f]=l[p]+(K.rd[p]<4?3:0)+(K.cityD[p]<20?60:0)}let a=(u,f)=>{let p=o.length;for(o.push([u,f]);p;){let m=p-1>>1;if(o[m][0]<=o[p][0])break;[o[m],o[p]]=[o[p],o[m]],p=m}},c=()=>{let u=o[0],f=o.pop();if(o.length){o[0]=f;let p=0;for(;;){let m=2*p+1;if(m>=o.length||(m+1<o.length&&o[m+1][0]<o[m][0]&&m++,o[m][0]>=o[p][0]))break;[o[m],o[p]]=[o[p],o[m]],p=m}}return u};for(let u=0;u<e*n;u++)if(s[u]<-.5){r[u]=-1;let f=u%e,p=u/e|0;[[1,0],[-1,0],[0,1],[0,-1]].some(([m,x])=>f+m>=0&&p+x>=0&&f+m<e&&p+x<n&&s[(p+x)*e+f+m]>=-.5)&&a(0,u)}for(;o.length;){let[u,f]=c(),p=f%e,m=f/e|0;for(let x=-1;x<2;x++)for(let g=-1;g<2;g++){let d=p+g,v=m+x,M=v*e+d;(g||x)&&d>=0&&v>=0&&d<e&&v<n&&r[M]==-2&&(r[M]=f,a(Math.max(u+.02,s[M])+(g&&x?.05:0),M))}}K.st=new Uint8Array(Fe);let h=[];for(let[u,f,p]of i){let m=u,x=f,g=-1;for(let b=f-p;b<=f+p;b+=8)for(let y=u-p;y<=u+p;y+=8){let w=Ve(y,b);w>g&&we(K.rd,y,b)>12&&(g=w,m=y,x=b)}let d=Math.round((x-De)/Ot/4)*e+Math.round((m-Ue)/Ot/4),v=[],M=0;for(;d>=0&&M++<400&&(v.push([Ue+d%e*Ot*4,De+(d/e|0)*Ot*4]),!K.st[Le(...v[v.length-1])]);)d=r[d];if(v.length<8)continue;for(let b=0;b<3;b++)v=v.map((y,w)=>w&&w<v.length-1?[(v[w-1][0]+y[0]*2+v[w+1][0])/4+(b==2?Bn(w*.7,u)*5:0),(v[w-1][1]+y[1]*2+v[w+1][1])/4+(b==2?Bn(w*.7,f)*5:0)]:y);v=ri(v,2.5);let _=g,S=[];for(let b=0;b<v.length;b++){let[y,w]=v[b],E=Ve(y,w);if(_=Math.min(_,E-.25),E<.1&&b>8){S.push([y,.02,w,3.4]);break}_=Math.max(_,.02),S.push([y,_,w,Ut(1.3,3.3,Math.min(1,b/120))])}for(let[b,y,w,E]of S){let T=E+3.2;for(let A=Math.ceil((w-T-De)/Ot);A<=(w+T-De)/Ot;A++)for(let C=Math.ceil((b-T-Ue)/Ot);C<=(b+T-Ue)/Ot;C++){let P=A*vt+C;if(P<0||P>=Fe||K.rd[P]<2.4)continue;let N=Math.hypot(Ue+C*Ot-b,De+A*Ot-w),F=y-.75+Math.max(0,N-E*.62)*.8;F<l[P]&&(l[P]=Math.max(F,-1)),N<E+1.2&&(K.st[P]=1)}}h.push(S)}return K.streams=h,h}var Hs=(i,t,e)=>new k(i,t,e),Bt={uTime:{value:0},uSun:{value:Hs(0,1,0)},uKey:{value:Hs(0,1,0)},uNight:{value:0},uZen:{value:Hs()},uHor:{value:Hs()},uGlow:{value:Hs()},uSunC:{value:Hs()},uFogA:{value:6e-5},uFogB:{value:.012},uCloud:{value:.45},uWet:{value:0},uMap:{value:0},uNoise:{value:null},uWave:{value:null},uHgt:{value:null},uNrm:{value:null},uBio:{value:null},uSh:{value:null},uLit:{value:null},uLitI:{value:0},uRace:{value:0},uTurf:{value:1},uSnow:{value:0},uWind:{value:.2},uFlash:{value:0},uBow:{value:0},uWild:{value:null},uHeadP:{value:Hs()},uHeadD:{value:Hs(1,0,0)},uHeadI:{value:0}};function Ed(){let t=er.toHalfFloat,e=new Uint16Array(512*512*4),n=new Float32Array(512*512),s=(a,c,h,u)=>{let f=c/512,p=h/512;return a(f*u,p*u)*(1-f)*(1-p)+a((f-1)*u,p*u)*f*(1-p)+a(f*u,(p-1)*u)*(1-f)*p+a((f-1)*u,(p-1)*u)*f*p};for(let a=0;a<512;a++)for(let c=0;c<512;c++){let h=(a*512+c)*4;e[h]=t(qt(s((u,f)=>Gi(u+3,f+3,4),c,a,7)*1.4+.5,0,1)),e[h+1]=t(qt(s((u,f)=>Gi(u+50,f+9,4),c,a,42)*1.3+.5,0,1)),e[h+2]=t(qt(s((u,f)=>nc(u+20,f+70,4),c,a,12),0,1)),e[h+3]=t(Math.random()),n[a*512+c]=s((u,f)=>Gi(u+90,f+33,5)+.35*Math.abs(Bn(u*1.7,f*1.7)),c,a,11)}let r=new yi(e,512,512,ii,Gn);r.wrapS=r.wrapT=js,r.magFilter=xn,r.minFilter=Qn,r.generateMipmaps=!0,r.anisotropy=8,r.needsUpdate=!0,Bt.uNoise.value=r;let o=new Uint8Array(512*512*4);for(let a=0;a<512;a++)for(let c=0;c<512;c++){let h=n[a*512+(c+1)%512]-n[a*512+(c+512-1)%512],u=n[(a+1)%512*512+c]-n[(a+512-1)%512*512+c],f=(a*512+c)*4;o[f]=qt(128-h*900,0,255),o[f+1]=qt(128-u*900,0,255),o[f+2]=qt((n[a*512+c]+.4)*200,0,255),o[f+3]=255}let l=new yi(o,512,512);l.wrapS=l.wrapT=js,l.magFilter=xn,l.minFilter=Qn,l.generateMipmaps=!0,l.anisotropy=8,l.needsUpdate=!0,Bt.uWave.value=l}var Xo=(i,t,e,n,s)=>{let r=new yi(i,t,e,n,s);return r.magFilter=xn,r.minFilter=xn,r.needsUpdate=!0,r};function Cd(){let i=new Uint16Array(Fe*2),t=new Uint8Array(Fe*4),e=new Uint8Array(Fe*4),n=new Uint8Array(Fe*4),s=er.toHalfFloat;for(let o=0;o<Fe;o++){i[o*2]=s(K.h[o]),i[o*2+1]=s(K.forest[o]),t[o*4]=128+K.nx[o]*127,t[o*4+1]=128+K.nz[o]*127,t[o*4+2]=K.ao[o]*255,t[o*4+3]=qt(K.edge[o]*20+20,0,255),e[o*4]=K.sandB[o],e[o*4+1]=K.snowB[o],e[o*4+2]=qt(255-K.cityD[o]*28,0,255),e[o*4+3]=K.villB[o];let l=o*4;n[l+1]=K.deep[o]*255,n[l+2]=n[l+3]=128}{let o=new Float32Array(Fe).fill(1e9),l=K.river;for(let a=0;a<l.length;a++){let c=l[Math.max(0,a-2)],h=l[Math.min(l.length-1,a+2)],u=Math.hypot(h[0]-c[0],h[1]-c[1])||1,f=(h[0]-c[0])/u,p=(h[1]-c[1])/u,[m,x]=l[a],g=26;if(!(x<-425||x>325))for(let d=Math.ceil((x-g-De)/2.5);d<=(x+g-De)/2.5;d++)for(let v=Math.ceil((m-g-Ue)/2.5);v<=(m+g-Ue)/2.5;v++){let M=d*vt+v,_=Math.hypot(Ue+v*2.5-m,De+d*2.5-x);if(M<0||M>=Fe||_>g||_>=o[M])continue;o[M]=_;let S=M*4,b=Ye(26,15,_)*Ye(-425,-395,x)*Ye(325,300,x);n[S]=255*b,n[S+2]=128+f*127*b,n[S+3]=128+p*127*b}}for(let a=0;a<Fe;a++)K.riv[a]>127&&n[a*4]<200&&Math.abs(De+(a/vt|0)*2.5)<60&&(n[a*4]=Math.max(n[a*4],210));Bt.uWild.value=Xo(n,vt,Se,ii,Zn)}Bt.uHgt.value=Xo(i,vt,Se,ts,Gn);let r=Xo(t,vt,Se,ii,Zn);r.generateMipmaps=!0,r.minFilter=Qn,r.anisotropy=8,Bt.uNrm.value=r,Bt.uBio.value=Xo(e,vt,Se,ii,Zn),Bt.uSh.value=Xo(new Uint16Array($n*Vi),$n,Vi,Ur,Gn)}function Rd(i){let t=uu(i.x,i.y,i.z),e=Bt.uSh.value,n=e.image.data;for(let s=0;s<t.length;s++)n[s]=er.toHalfFloat(t[s]);e.needsUpdate=!0}var In=`
#ifndef HP
#define HP
varying vec3 vWP;
uniform float uTime,uNight,uFogA,uFogB,uCloud,uWet,uMap,uLitI,uRace,uTurf,uSnow,uWind,uFlash,uBow,uHeadI;uniform vec3 uHeadP,uHeadD, uSun,uKey,uZen,uHor,uGlow,uSunC;
uniform sampler2D uNoise,uWave,uHgt,uNrm,uBio,uSh,uLit,uWild;
const vec2 HO=vec2(${Ue.toFixed(1)},${De.toFixed(1)}),HS=vec2(${ru.toFixed(1)},${qo.toFixed(1)}),HC=vec2(${vt}.,${Se}.);
vec2 huv(vec2 p){return((p-HO)/HS*(HC-1.)+.5)/HC;}
float h1(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 hpSky(vec3 d){float y=max(d.y,0.),mu=max(dot(d,uSun),0.);vec3 c=mix(uHor,uZen,1.-pow(1.-y,2.6));
 float band=exp(-y*5.);c+=uGlow*(pow(mu,5.)*.55*band+pow(mu,28.)*.6+pow(mu,220.)*1.2);c+=vec3(.55,.66,1.)*uFlash*(.35+.65*exp(-y*3.));return c;}
float hpClouds(vec2 p){p+=uTime*vec2(5.,2.);float n=texture2D(uNoise,p/5200.).r*.62+texture2D(uNoise,p/1500.+.37).r*.38;return smoothstep(1.-uCloud*.72,1.12-uCloud*.5,n*1.18);}
vec3 hpFog(vec3 c,vec3 p){vec3 r=p-cameraPosition;float d=length(r);r/=d;float b=uFogB,dy=r.y*d,k=abs(dy*b)>1e-3?(1.-exp(-b*dy))/(b*dy):1.;
 float o=uFogA*d*(exp(-b*max(cameraPosition.y,0.))*k*6.+.35);float f=1.-exp(-o);float mu=max(dot(r,uSun),0.);
 vec3 fc=mix(uHor,uZen,.18)*.92+uGlow*(pow(mu,6.)*.45);fc+=vec3(.5,.6,.9)*uFlash*.20;return mix(c,fc,clamp(f,0.,.97));}
float hpVis(vec3 p){float s=texture2D(uSh,(p.xz-HO)/HS).r;float v=smoothstep(s-2.,s+5.,p.y);vec2 c=p.xz+uKey.xz/max(uKey.y,.18)*500.;return v*(1.-hpClouds(c)*.62*(1.-uNight));}
vec3 hpHead(vec3 p){if(uHeadI<.01)return vec3(0.);vec3 d=p-uHeadP;float l=length(d);d/=max(l,.01);float c=dot(d,uHeadD);float a=smoothstep(.80,.985,c)*.55+smoothstep(.955,.998,c);return vec3(1.,.91,.74)*a*uHeadI*2.6/(1.+l*l*.0042)*smoothstep(1.,3.,l)*smoothstep(95.,40.,l);}
vec3 hpLamp(vec3 p,float g){vec2 u=huv(p.xz);vec3 l=texture2D(uLit,vec2(u.x,u.y)).rgb;return l*l*uLitI*g;}
#endif
`,lv=`vec4 hpw=vec4(transformed,1.);
#ifdef USE_INSTANCING
hpw=instanceMatrix*hpw;
#endif
hpw=modelMatrix*hpw;vWP=hpw.xyz;
#include <project_vertex>`,Ad=null,cv=()=>Ad||(Ad=`float hpSv=hpVis(vWP);
`+Ie.lights_fragment_begin.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=hpSv;")),hv=0;function uv(i,t={}){let e="hp"+hv++;return i.fog=!1,i.onBeforeCompile=n=>{Object.assign(n.uniforms,Bt,t.u||{}),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
`+(t.needU?In:`varying vec3 vWP;
`)+(t.vPars||"")).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
`+(t.vNrm||"")).replace("#include <begin_vertex>",`#include <begin_vertex>
`+(t.vert||"")).replace("#include <project_vertex>",lv+`
`+(t.vPost||""));let s=n.fragmentShader.replace("#include <common>",`#include <common>
`+In+(t.fPars||""));s=s.replace("#include <color_fragment>",`#include <color_fragment>
`+(t.col||"")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
`+(t.rough||"")).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
`+(t.metal||"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(t.nrm||"")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+(t.emi||"")+`
totalEmissiveRadiance+=diffuseColor.rgb*vec3(.55,.66,1.)*uFlash*.55+diffuseColor.rgb*hpHead(vWP);`).replace("#include <lights_fragment_begin>",cv()).replace("#include <aomap_fragment>",`#include <aomap_fragment>
`+(t.ao||"")).replace("#include <fog_fragment>",(t.end||"")+"gl_FragColor.rgb=hpFog(gl_FragColor.rgb,vWP);"),n.fragmentShader=s},i.customProgramCacheKey=()=>e,i}var zn=(i,t)=>uv(new So(i),t);var Hi=64,fv=(vt-1)/Hi,dv=(Se-1)/Hi,mu={};function pv(i){if(mu[i])return mu[i];let t=i+1,e=[];for(let r=0;r<i;r++)for(let o=0;o<i;o++){let l=r*t+o;o+r&1?e.push(l,l+t,l+1,l+1,l+t,l+t+1):e.push(l,l+t,l+t+1,l,l+t+1,l+1)}let n=[];for(let r=0;r<t;r++)n.push(r);for(let r=1;r<t;r++)n.push(r*t+i);for(let r=i-1;r>=0;r--)n.push(i*t+r);for(let r=i-1;r>=0;r--)n.push(r*t);let s=t*t;for(let r=0;r<n.length-1;r++)e.push(n[r],n[r+1],s+r,n[r+1],s+r+1,s+r);return mu[i]={ix:new Cn(new Uint32Array(e),1),rim:n}}function Pd(i){let t=zn({roughness:1,metalness:0},{fPars:`
vec3 gN;float gR,gAO,gSn;
vec4 tri(sampler2D t,vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;return texture2D(t,p.zy)*w.x+texture2D(t,p.xz)*w.y+texture2D(t,p.xy)*w.z;}
vec3 lin(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}
void ground(out vec3 col){vec2 p=vWP.xz,u=huv(p);vec4 nt=texture2D(uNrm,u),bio=texture2D(uBio,u);vec2 hf=texture2D(uHgt,u).rg;
 vec3 n;n.xz=(nt.xy*255.-128.)/127.;n.y=sqrt(max(.02,1.-dot(n.xz,n.xz)));n=normalize(n);
 float dist=length(vWP-cameraPosition),near=1.-smoothstep(60.,420.,dist),mid=1.-smoothstep(400.,1800.,dist);
 vec4 a=texture2D(uNoise,p/310.),b=texture2D(uNoise,p/47.+.3),c=texture2D(uNoise,p/6.3),r=tri(uNoise,vWP/38.,n),r2=tri(uNoise,vWP/9.,n);
 float edge=(nt.a*255.-20.)/20.,sl=1.-n.y,h=vWP.y;
 // meadow and forest floor
 vec3 g=mix(lin(74.,98.,40.),lin(118.,128.,58.),smoothstep(.3,.72,a.r));g=mix(g,lin(150.,138.,78.),smoothstep(.56,.8,a.g*.45+b.r*.6)*.55);g*=.72+.56*mix(.5,b.g,mid);g*=mix(1.,.62+.76*c.g,near);
 g=mix(g,lin(52.,60.,31.)*(.7+.6*b.r),clamp(hf.g*1.15,0.,1.)*.8);
 {vec2 wd=texture2D(uWild,u).rg;float dp=clamp(max(wd.g,hf.g*.7),0.,1.);vec3 lt=mix(lin(92.,68.,42.),lin(120.,88.,50.),c.r);lt=mix(lt,lin(58.,44.,30.),smoothstep(.45,.7,b.g));float sp=texture2D(uNoise,p/1.9).g;lt=mix(lt,lin(158.,112.,54.),smoothstep(.60,.74,sp)*near*.7);vec3 ms=mix(lin(58.,82.,30.),lin(84.,104.,40.),c.g);float mo=smoothstep(.42,.62,b.r*.55+c.r*.25+a.g*.25);g=mix(g,mix(lt,ms,mo)*(.72+.5*c.g*near+.25*(1.-near)),dp*.92);
 float rb=smoothstep(.35,.9,wd.r)*(1.-smoothstep(1.2,3.4,h));g=mix(g,mix(lin(104.,98.,86.),lin(70.,66.,58.),c.r)*(.7+.6*c.g),rb);}
 // savanna
 float S=smoothstep(.25,.75,bio.r+(b.r-.5)*.3);vec3 sv=mix(lin(196.,150.,84.),lin(168.,112.,58.),smoothstep(.35,.7,a.r));sv=mix(sv,lin(138.,128.,62.),smoothstep(.5,.72,b.r)*.6);sv*=.78+.44*mix(.5,b.g,mid);sv*=mix(1.,.75+.5*c.g,near);g=mix(g,sv,S);
 // village fields, laid out as strips
 float V=smoothstep(.55,.95,bio.a);if(V>0.){vec2 q=mat2(.94,-.34,.34,.94)*p,ce=floor(q/vec2(27.,19.)),f=fract(q/vec2(27.,19.));float k=h1(ce);vec3 fc=k<.3?lin(178.,164.,72.):k<.55?lin(96.,132.,48.):k<.8?lin(122.,150.,62.):lin(132.,96.,58.);
  float row=sin((k>.5?q.x:q.y)*4.2);fc*=.86+.2*row*mid+.2*(b.g-.5);float bd=min(min(f.x,1.-f.x)*27.,min(f.y,1.-f.y)*19.);fc=mix(lin(70.,92.,38.),fc,smoothstep(.6,1.3,bd));g=mix(g,fc,V*.85*smoothstep(.15,.0,sl));}
 // rock
 float strata=sin(h*.55+r.r*9.)*.5+.5;vec3 rk=mix(lin(98.,92.,86.),lin(142.,132.,120.),r.r);rk=mix(rk,lin(120.,104.,86.),strata*.45);rk*=.55+.8*r.b;rk*=mix(1.,.6+.8*r2.g,near);rk=mix(rk,lin(176.,112.,70.)*(.6+.8*r.r)*(.8+.35*strata),S);
 float rw=smoothstep(.13,.27,sl+(b.r-.5)*.12+(a.b-.5)*.05);
 col=mix(g,rk,rw);gR=mix(.94,.82,rw);
 // dirt shoulders beside roads
 float dw=(1.-smoothstep(.6,3.4,edge+(c.r-.5)*3.))*(1.-smoothstep(.75,.95,bio.b));col=mix(col,mix(lin(134.,114.,88.),lin(106.,94.,80.),c.r)*(.75+.5*c.g),dw*.75*(1.-V*.3));
 // snow
 float sn=smoothstep(82.,138.,h+(a.r-.5)*46.+(b.r-.5)*26.+bio.g*34.)*smoothstep(.62,.3,sl+(r.r-.5)*.25)*(1.-S)*step(.01,bio.g+.2);sn=max(sn,smoothstep(.45,.8,bio.g+(b.r-.5)*.4)*smoothstep(40.,75.,h)*smoothstep(.5,.24,sl));{float cover=uSnow*1.35-.25*(b.r+c.r*.5)-smoothstep(.30,.62,sl)*1.1-S*.7*(1.-uSnow*.4);sn=max(sn,smoothstep(.05,.42,cover)*step(.6,h));}gSn=sn;
 col=mix(col,vec3(.80,.86,.93)*(.92+.12*b.g),sn);gR=mix(gR,.55,sn);
 // beach and sea bed
 float be=(1.-sn*.9)*(1.-texture2D(uWild,u).r*.85)*(1.-smoothstep(1.1,2.9,h+(b.r-.5)*2.2))*(1.-rw)*smoothstep(-7.,-1.,h+3.);vec3 sd=mix(lin(222.,200.,154.),lin(196.,168.,122.),b.r)*(.9+.2*c.g);col=mix(col,sd,max(be,smoothstep(1.,-1.,h)));float wt=smoothstep(1.1,.1,h+(b.r-.5)*.5);col*=mix(1.,.55,wt);gR=mix(gR,.35,wt);
 // pavement
 float ct=smoothstep(.5,.85,bio.b)*smoothstep(2.4,3.6,h)*(1.-sn*.86);vec2 pv=abs(fract(p/2.4)-.5);float jt=smoothstep(.47,.495,max(pv.x,pv.y))*near;vec3 pc=mix(lin(124.,122.,118.),lin(150.,146.,138.),b.r)*(.82+.3*a.g)*(1.-jt*.35);col=mix(col,pc,ct);gR=mix(gR,.86,ct);
 // surface relief
 vec2 w1=texture2D(uWave,p/21.).xy-.502,w2=texture2D(uWave,p/4.7).xy-.502;if(rw>.02&&mid>.01){vec2 e1=tri(uWave,vWP/21.,n).xy-.502,e2=tri(uWave,vWP/5.3,n).xy-.502;w1=mix(w1,e1,rw);w2=mix(w2,e2,rw);}float amt=mix(.35,1.5,rw)*(1.-ct)*(1.-sn*.6);n=normalize(n+vec3(w1.x,0.,w1.y)*amt*mid*1.3+vec3(w2.x,0.,w2.y)*amt*near*1.2);
 gN=n;gAO=nt.b*mix(1.,.86,clamp(hf.g,0.,1.)*.8);col*=mix(1.,.45,uWet*(1.-sn)*.7);gR=mix(gR,gR*.55,uWet*(1.-sn));
}`,col:"vec3 gc;ground(gc);diffuseColor.rgb=gc;",rough:"roughnessFactor=gR;",nrm:"normal=normalize((viewMatrix*vec4(gN,0.)).xyz);nonPerturbedNormal=normal;".replace("nonPerturbedNormal=normal;",""),emi:"totalEmissiveRadiance+=hpLamp(vWP,1.)*(diffuseColor.rgb+.02);",ao:"reflectedLight.indirectDiffuse*=gAO;reflectedLight.directDiffuse*=mix(1.,gAO,.4);"}),e=new hn,n=[];for(let l=0;l<dv;l++)for(let a=0;a<fv;a++){let c=-99;for(let f=0;f<=Hi;f+=2)for(let p=0;p<=Hi;p+=2)c=Math.max(c,K.h[(l*Hi+f)*vt+a*Hi+p]);if(c<-9)continue;let h=new Pe(new Ee,t);h.receiveShadow=!0,h.castShadow=!0;let u={m:h,lod:-1,tx:a,tz:l,g:{},cx:Ue+(a+.5)*Hi*Ot,cz:De+(l+.5)*Hi*Ot};h.frustumCulled=!0,e.add(h),n.push(u)}let s=(l,a)=>{let c=1<<a,h=Hi/c,{ix:u,rim:f}=pv(h),p=h+1,m=new Float32Array((p*p+f.length)*3),x=new Float32Array(m.length),g=0;for(let v=0;v<=h;v++)for(let M=0;M<=h;M++){let _=l.tx*Hi+M*c,S=l.tz*Hi+v*c,b=S*vt+_;m[g]=Ue+_*Ot,m[g+1]=K.h[b],m[g+2]=De+S*Ot,x[g+1]=1,g+=3}for(let v of f)m[g]=m[v*3],m[g+1]=m[v*3+1]-4-6*a,m[g+2]=m[v*3+2],x[g+1]=1,g+=3;let d=new Ee;return d.setAttribute("position",new Cn(m,3)),d.setAttribute("normal",new Cn(x,3)),d.setIndex(u),d.computeBoundingSphere(),d},r=1;return{grp:e,upd:l=>{for(let a of n){let c=Math.hypot(l.x-a.cx,l.y,l.z-a.cz)*r,h=c<800?0:c<2100?1:2;h!=a.lod&&(a.lod=h,a.m.geometry=a.g[h]||(a.g[h]=s(a,h)))}},setBias:l=>{r=l,n.forEach(a=>a.lod=-1)},mat:t}}var ac=[[-.35,[.006,.011,.03],[.016,.026,.055],[0,0,0],[.3,.42,.78],.75,2.1],[-.12,[.02,.034,.095],[.085,.075,.13],[.16,.05,.05],[.22,.3,.55],.9,1.75],[-.02,[.06,.09,.21],[.42,.23,.2],[.85,.28,.1],[.9,.36,.18],1,1.3],[.07,[.11,.19,.4],[.72,.46,.33],[1.15,.5,.17],[3.4,1.65,.7],1.05,1.02],[.22,[.12,.26,.56],[.7,.62,.55],[.7,.42,.18],[4.9,3.25,1.95],1,.9],[.5,[.1,.27,.64],[.56,.7,.84],[.34,.3,.22],[5.4,4.6,3.7],1,.82],[1,[.08,.24,.62],[.52,.7,.88],[.28,.27,.22],[5.6,5,4.3],1,.8]],gu=`
float hpStar(vec3 d){vec2 q=vec2(atan(d.z,d.x)*170.,d.y*300.);vec2 c=floor(q);float r=h1(c);vec2 f=fract(q)-.5;return step(.972,r)*smoothstep(.30,.0,length(f))*(.15+1.3*pow(h1(c+7.),4.))*smoothstep(.02,.3,d.y);}
vec4 skyClouds(vec3 d,vec3 base){if(d.y<.015)return vec4(base,0.);vec2 p=d.xz/(d.y+.10)*620.;vec2 t=uTime*vec2(3.,1.2);
 float n=texture2D(uNoise,(p+t)/3300.).r*.56+texture2D(uNoise,(p+t*1.6)/1150.+.3).r*.29+texture2D(uNoise,(p+t*2.)/430.).r*.15;
 float s=texture2D(uNoise,(p+t+uKey.xz*170.)/3300.).r*.62+texture2D(uNoise,(p+t*1.6+uKey.xz*170.)/1150.+.3).r*.38;
 float a=smoothstep(.98-uCloud*.72,1.22-uCloud*.6,n*1.35);float lit=clamp(.55+(n-s)*2.6,0.,1.);float mu=max(dot(d,uKey),0.);
 vec3 c=mix(uHor*.62+uZen*.35,uHor*.75+uSunC*.17,lit)+uGlow*pow(mu,7.)*(.35+.9*(1.-a));return vec4(mix(base,c,a*smoothstep(.015,.16,d.y)*.94),a);}`;function Id(i){let t=new Ke({uniforms:Bt,side:Yn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position*50.,1.);gl_Position.z=gl_Position.w;}",fragmentShader:In.replace("varying vec3 vWP;","varying vec3 D;").replace(/float hpVis[\s\S]*?\n(?=vec3 hpLamp)/,"").replace(/vWP/g,"D")+gu+`void main(){vec3 d=normalize(D);vec3 c=hpSky(d);if(d.y<0.)c=mix(c,uHor*.5,smoothstep(0.,-.25,d.y));
 if(uNight>.01){vec3 m=normalize(vec3(-.35,.52,-.62));float k=dot(d,m);c+=uNight*(hpStar(d)*vec3(.85,.92,1.)*1.1+smoothstep(.99955,.9997,k)*vec3(2.2,2.3,2.4)*(.7+.5*texture2D(uNoise,d.xy*9.).r)+pow(max(k,0.),380.)*vec3(.10,.13,.2));}
 vec4 s=skyClouds(d,c);c=s.rgb;if(uBow>.01&&d.y>-.02){float an=acos(clamp(dot(d,-uSun),-1.,1.));float q=(an-.698)/.042;if(q>0.&&q<1.){vec3 r=clamp(abs(fract((1.-q)*.78+vec3(0.,.666,.333))*6.-3.)-1.,0.,1.);c+=r*r*uBow*.17*sin(q*3.1416)*smoothstep(-.02,.08,d.y);}}c+=uSunC*smoothstep(.99972,.99986,dot(d,uSun))*7.*(1.-s.a)*step(-.02,d.y);gl_FragColor=vec4(c,1.);}`}),e=new Pe(new _n(1,48,32),t);e.frustumCulled=!1,e.renderOrder=-100;let n=new Ke({uniforms:Bt,side:Yn,vertexShader:"varying vec3 D;void main(){D=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:t.fragmentShader.replace("c+=uSunC*smoothstep(.99972,.99986,dot(d,uSun))*7.*(1.-s.a)*step(-.02,d.y);","").replace("if(d.y<0.)c=mix(c,uHor*.5,smoothstep(0.,-.25,d.y));","").replace("gl_FragColor=vec4(c,1.);","if(d.y<0.)c=mix(uHor*.55,uHor*vec3(.24,.25,.22),smoothstep(0.,-.3,d.y));gl_FragColor=vec4(c,1.);")}),s=new xs;s.add(new Pe(new _n(10,32,24),n));let r=new Br(i),o=null,l=new Ao(16777215,1),a={dome:e,sun:l,exposure:1,amb:1,el:0},c=(h,u,f,p)=>p.set(Ut(h[0],u[0],f),Ut(h[1],u[1],f),Ut(h[2],u[2],f));return a.set=(h,u)=>{let f=(h-6)/12*Math.PI,p=Math.sin(f)*.86-.015,m=Bt.uSun.value.set(Math.cos(f),p,Math.sin(f)*.42+.16).normalize(),x=0;for(;x<ac.length-2&&m.y>ac[x+1][0];)x++;let g=ac[x],d=ac[x+1],v=qt((m.y-g[0])/(d[0]-g[0]),0,1);c(g[1],d[1],v,Bt.uZen.value),c(g[2],d[2],v,Bt.uHor.value),c(g[3],d[3],v,Bt.uGlow.value),c(g[4],d[4],v,Bt.uSunC.value),a.amb=Ut(g[5],d[5],v),a.exposure=Ut(g[6],d[6],v);let M=qt((.1-m.y)/.17,0,1);if(Bt.uNight.value=M,Bt.uLitI.value=M*2.3,u.gloom){let S=u.gloom,b=Bt.uHor.value,y=(b.x+b.y+b.z)/3;for(let w of[Bt.uZen.value,Bt.uHor.value]){let E=(w.x*.3+w.y*.5+w.z*.2)*.4+y*.28;w.lerp(new k(E*.86,E*.96,E*1.08),S)}Bt.uGlow.value.multiplyScalar(1-S*.85),Bt.uSunC.value.multiplyScalar(1-S*.86)}Bt.uCloud.value=u.cloud,Bt.uFogA.value=u.fog,Bt.uFogB.value=u.fogB,Bt.uWet.value=u.wet;let _=Bt.uKey.value;m.y>-.015?_.copy(m).setY(Math.max(m.y,.035)).normalize():_.set(-.35,.52,-.62).normalize(),l.color.setRGB(Bt.uSunC.value.x,Bt.uSunC.value.y,Bt.uSunC.value.z),a.el=m.y,Rd(_)},a.env=h=>{let u=o;o=r.fromScene(s,0,.1,100),h.environment=o.texture,h.environmentIntensity=a.amb*1.26,u&&u.dispose()},a}function Ld(){let i={uRef:{value:null},uRefM:{value:new At},uRefOn:{value:0}},t=new Ke({uniforms:{...Bt,...i},transparent:!0,depthWrite:!0,vertexShader:In+"uniform mat4 uRefM;varying vec4 vR;void main(){vec4 w=modelMatrix*vec4(position,1.);vWP=w.xyz;vR=uRefM*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:In+gu+`uniform sampler2D uRef;uniform float uRefOn;varying vec4 vR;
 vec2 wv(vec2 p,float s,vec2 v){return texture2D(uWave,(p+v*uTime)/s).xy-.502;}
 vec2 flw(vec2 p,float s,vec2 d){float t=uTime*.16,a=fract(t),b=fract(t+.5);float w=abs(a*2.-1.);vec2 A=texture2D(uWave,(p-d*a*17.)/s).xy-.502,B=texture2D(uWave,(p-d*b*17.)/s+.37).xy-.502;return mix(A,B,w);}
 void main(){vec2 p=vWP.xz;vec3 V=cameraPosition-vWP;float dist=length(V);V/=dist;vec2 u=huv(p);vec2 q=abs((p-HO)/HS-.5);float out_=smoothstep(.44,.5,max(q.x,q.y));float hgt=mix(texture2D(uHgt,u).r,-32.,out_);float dep=max(-hgt,0.);
  float chop=mix(1.,1.9,uWet);mat2 r1=mat2(.80,.60,-.60,.80),r2=mat2(.36,-.933,.933,.36);float fz=1.-smoothstep(900.,3800.,dist)*.72;vec2 g=(wv(r1*p,413.,vec2(4.,2.5))*r1*.95+wv(r2*p,167.,vec2(-3.2,3.))*r2*.9)*fz;float f1=1.-smoothstep(200.,1500.,dist),f2=1.-smoothstep(50.,420.,dist);g+=wv(p,43.,vec2(2.2,-1.6))*.95*f1+wv(p.yx,13.,vec2(-1.2,1.))*.8*f2+wv(p,4.1,vec2(.7,.6))*.55*f2;g*=chop*(.75+uWind*.9);vec4 wd=texture2D(uWild,u);float riv=wd.r*(1.-out_);vec2 fd=(wd.ba*255.-128.)/127.;if(riv>.01){vec2 rg=flw(p,23.,fd)*1.5+flw(p.yx,7.3,fd.yx)*.9*f1+flw(p,2.6,fd)*.6*f2;g=mix(g,rg,riv*.9);}
  float calm=smoothstep(0.,9.,dep)*.75+.25;vec3 n=normalize(vec3(g.x*.62*calm,1.,g.y*.62*calm));
  float nv=max(dot(n,V),.02);float F=.02+.98*pow(1.-nv,5.);F=min(F,.86);
  float day=dot(uHor+uZen,vec3(.33));float vis=hpVis(vWP);vec3 lum=uHor*.75+uZen*.5+uSunC*.115*vis*max(uKey.y,.12)*1.6;
  vec3 deep=vec3(.006,.050,.082),mid=vec3(.012,.155,.185),sh=vec3(.075,.42,.40);float mac=texture2D(uNoise,p/2100.).r;
  vec3 c=mix(sh,mid,smoothstep(.4,5.,dep));c=mix(c,deep,smoothstep(3.5,21.,dep+mac*4.-2.));c=mix(c,mix(vec3(.065,.115,.062),vec3(.018,.052,.044),smoothstep(.3,3.,dep)),riv*.86);c*=lum*1.15;
  // light through the crests
  float crest=texture2D(uWave,(r1*p+vec2(4.,2.5)*uTime)/413.).z;c+=mid*uSunC*.05*smoothstep(.5,.95,crest)*vis;
  vec3 R=reflect(-V,n);R.y=abs(R.y);R=normalize(R+vec3(0.,.03,0.));vec3 r=skyClouds(R,hpSky(R)).rgb;
  if(uRefOn>.5){vec2 ru=vR.xy/vR.w+n.xz*vec2(.055,.09)*mix(.22,1.,f1);vec4 rr=texture2D(uRef,clamp(ru,.002,.998));r=mix(r,rr.rgb,rr.a*(1.-smoothstep(900.,2600.,dist)));}
  c=mix(c,r,F);
  vec3 Hh=normalize(V+uKey);float nh=max(dot(n,Hh),0.);float gl=pow(nh,900.)*9.+pow(nh,160.)*.55;c+=uSunC*gl*vis*mix(1.,.10,uNight)*.8;
  // city light spilled on the harbour
  vec3 lg=texture2D(uLit,huv(p+n.xz*60.)).rgb;c+=lg*lg*uLitI*.35;
  // surf and whitecaps
  float ns=texture2D(uNoise,p/19.+g*.05+uTime*.006).g,nb=texture2D(uNoise,p/83.).r;float ph=dep*1.9+nb*3.-uTime*.55;float surf=smoothstep(.55,.98,sin(ph*2.2)*.5+.5)*smoothstep(2.3,.2,dep)*smoothstep(.40,.72,ns)*.8;surf=max(surf,smoothstep(.62,.08,dep)*smoothstep(.25,.5,ns));
  float wc=smoothstep(.80-uWet*.18,.97-uWet*.1,crest*.75+ns*.35)*smoothstep(4.,12.,dep)*.55*f1;float sk=0.;if(riv>.05){vec2 q1=p-fd*fract(uTime*.09)*30.,q2=p-fd*fract(uTime*.09+.5)*30.;float w=abs(fract(uTime*.09)*2.-1.);float fz2=mix(texture2D(uNoise,q1/11.).g*.6+texture2D(uNoise,q1/3.1).g*.4,texture2D(uNoise,q2/11.+.4).g*.6+texture2D(uNoise,q2/3.1+.4).g*.4,w);sk=smoothstep(.66,.80,fz2+(1.-smoothstep(.1,1.4,dep))*.14)*riv*(.25+.35*f1);}float fo=clamp(surf*.85*(1.-riv)+wc*(1.-riv)+sk,0.,1.)*(1.-out_);
  vec3 fc=(uHor*.8+uZen*.45+uSunC*.2*vis*max(uKey.y,.2))*.95;c=mix(c,fc,fo);
  float a=1.-exp(-dep*mix(.62,1.05,riv));a=clamp(max(max(a,F*.9),fo),0.,1.);a=mix(a,1.,out_);a*=smoothstep(.0,.12,dep+.02);
  c=hpFog(c,vWP);gl_FragColor=vec4(c,a);}`}),e=new bo(.01,1,64,8);e.rotateX(-Math.PI/2);let n=e.attributes.position;for(let r=0;r<n.count;r++){let o=Math.hypot(n.getX(r),n.getZ(r)),l=o>0?Math.pow(o,4)/o:0;n.setX(r,n.getX(r)*l*26e3),n.setZ(r,n.getZ(r)*l*26e3),n.setY(r,0)}let s=new Pe(e,t);return s.frustumCulled=!1,s.renderOrder=5,{mesh:s,u:i}}var lc=class{constructor(){this.rt=new Xn(8,8,{type:Gn,samples:0}),this.cam=new jn,this.pl=new vi,this.n=new k(0,1,0)}render(t,e,n,s,r,o){let l=this.cam;(this.rt.width!=s[0]||this.rt.height!=s[1])&&this.rt.setSize(s[0],s[1]);let a=n.position,c=new k;n.getWorldDirection(c);let h=new k(0,1,0).applyQuaternion(n.quaternion);l.position.set(a.x,-a.y,a.z),l.up.set(h.x,-h.y,h.z),l.lookAt(a.x+c.x,-a.y-c.y,a.z+c.z),l.near=n.near,l.far=n.far,l.updateMatrixWorld(),l.projectionMatrix.copy(n.projectionMatrix);let u=o.uRefM.value;u.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),u.multiply(l.projectionMatrix).multiply(l.matrixWorldInverse),this.pl.setFromNormalAndCoplanarPoint(this.n,new k(0,.05,0)).applyMatrix4(l.matrixWorldInverse);let f=new sn(this.pl.normal.x,this.pl.normal.y,this.pl.normal.z,this.pl.constant),p=l.projectionMatrix.elements,m=new sn((Math.sign(f.x)+p[8])/p[0],(Math.sign(f.y)+p[9])/p[5],-1,(1+p[10])/p[14]);f.multiplyScalar(2/f.dot(m)),p[2]=f.x,p[6]=f.y,p[10]=f.z+1,p[14]=f.w,l.projectionMatrixInverse.copy(l.projectionMatrix).invert();let x=r.map(v=>v.visible);r.forEach(v=>v.visible=!1);let g=t.shadowMap.autoUpdate,d=t.shadowMap.needsUpdate;t.shadowMap.autoUpdate=!1,t.shadowMap.needsUpdate=!1,t.setRenderTarget(this.rt),t.setClearColor(0,0),t.clear(),t.render(e,l),r.forEach((v,M)=>v.visible=x[M]),t.shadowMap.autoUpdate=g,t.shadowMap.needsUpdate=d,o.uRef.value=this.rt.texture}};var mv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}";function Dd(i){let t=new tr(-1,1,1,-1,0,1),e=new Pe(new hi(2,2)),n=new xs;n.add(e),e.frustumCulled=!1;let s=(_,S)=>new Ke({uniforms:S,vertexShader:mv,fragmentShader:_,depthTest:!1,depthWrite:!1}),r=(_,S)=>new Xn(_,S,{type:Gn,depthBuffer:!1,minFilter:xn,magFilter:xn}),o=(_,S)=>{e.material=_,i.setRenderTarget(S),i.render(n,t)},l={main:null,ao:!0,bloom:!0,rays:!0},a=[],c,h,u,f=0,p=0,m=s(`varying vec2 v;uniform sampler2D t;uniform vec2 px;uniform float first;vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*px).rgb,vec3(40.));if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.95,2.4,l)*.9+.1*smoothstep(.6,1.4,l);c/=1.+max(c.r,max(c.g,c.b))*.06;}return c;}
 void main(){vec3 c=s(vec2(0.))*.25+(s(vec2(1.,1.))+s(vec2(-1.,1.))+s(vec2(1.,-1.))+s(vec2(-1.,-1.)))*.125+(s(vec2(2.,0.))+s(vec2(-2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.0625;gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new pe},first:{value:0}}),x=s("varying vec2 v;uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=(texture2D(t,v+px*vec2(1.,0.)).rgb+texture2D(t,v-px*vec2(1.,0.)).rgb+texture2D(t,v+px*vec2(0.,1.)).rgb+texture2D(t,v-px*vec2(0.,1.)).rgb)*2.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+px*vec2(1.,-1.)).rgb+texture2D(t,v+px*vec2(-1.,1.)).rgb;gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*k,1.);}",{t:{value:null},b:{value:null},px:{value:new pe},k:{value:.85}}),g=s(`varying vec2 v;uniform sampler2D d;uniform mat4 ip;uniform vec2 px;uniform float R,fh;
 vec3 P(vec2 u){float z=texture2D(d,u).r;vec4 c=ip*vec4(u*2.-1.,z*2.-1.,1.);return c.xyz/c.w;}
 float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
 void main(){float z=texture2D(d,v).r;if(z>.99999){gl_FragColor=vec4(1.,1.,0.,1.);return;}vec3 p=P(v);vec3 a=P(v+vec2(px.x,0.))-p,a2=p-P(v-vec2(px.x,0.)),b=P(v+vec2(0.,px.y))-p,b2=p-P(v-vec2(0.,px.y));a=abs(a.z)<abs(a2.z)?a:a2;b=abs(b.z)<abs(b2.z)?b:b2;vec3 n=normalize(cross(a,b));
 float rad=clamp(R*fh/-p.z,3.*px.y,.16),o=0.,an=h(gl_FragCoord.xy)*6.283;float w=max(R,-p.z*.012);for(int i=0;i<12;i++){float f=(float(i)+.5)/12.,t=an+float(i)*2.399963;vec2 u=v+vec2(cos(t)*px.x/px.y,sin(t))*rad*f;vec3 s=P(u)-p;float l=length(s);o+=max(0.,dot(s/l,n)-.12)*smoothstep(w*2.2,w*.4,l);}
 gl_FragColor=vec4(clamp(1.-o/12.*2.3,0.,1.),1.,-p.z,1.);}`,{d:{value:null},ip:{value:new At},px:{value:new pe},R:{value:2.5},fh:{value:1}}),d=s("varying vec2 v;uniform sampler2D t;uniform vec2 px;void main(){vec4 c=texture2D(t,v);float s=c.r,w=1.;for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){if(i==0&&j==0)continue;vec4 e=texture2D(t,v+vec2(float(i),float(j))*px);float k=exp(-abs(e.b-c.b)/(c.b*.03+.05));s+=e.r*k;w+=k;}gl_FragColor=vec4(s/w,1.,c.b,1.);}",{t:{value:null},px:{value:new pe}}),v=s("varying vec2 v;uniform sampler2D t,d;uniform vec2 s;uniform float k;float h(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}void main(){vec2 dl=(s-v)/26.*.85;vec2 u=v+dl*h(gl_FragCoord.xy);vec3 c=vec3(0.);float w=1.;for(int i=0;i<26;i++){float z=texture2D(d,u).r;if(z>.99999)c+=min(texture2D(t,u).rgb,vec3(5.))*w*smoothstep(.75,.0,distance(u,s));w*=.955;u+=dl;}gl_FragColor=vec4(c/26.*k,1.);}",{t:{value:null},d:{value:null},s:{value:new pe},k:{value:0}}),M=s(`varying vec2 v;uniform sampler2D t,b,a,r;uniform float ex,ao,bl,ry,tm,vg,rain;uniform vec3 lift,gain;uniform vec2 px;
 vec3 hill(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 x=c*(c+.0245786)-.000090537,y=c*(.983729*c+.4329510)+.238081;c=x/y;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
 void main(){vec2 q=v-.5;float e=dot(q,q);vec2 ca=q*e*.0045;vec3 c=vec3(texture2D(t,v+ca).r,texture2D(t,v).g,texture2D(t,v-ca).b);c=min(c,vec3(60.));
 // light sharpening keeps distant roads and roofs crisp
 vec3 nb=(texture2D(t,v+vec2(px.x,0.)).rgb+texture2D(t,v-vec2(px.x,0.)).rgb+texture2D(t,v+vec2(0.,px.y)).rgb+texture2D(t,v-vec2(0.,px.y)).rgb)*.25;c=max(vec3(0.),c+clamp(c-nb,-.12,.12)*.42);
 if(ao>.5){vec4 o=texture2D(a,v);c*=mix(1.,o.r,.85*(1.-smoothstep(600.,2600.,o.b)));}
 if(bl>.5)c+=texture2D(b,v).rgb*.085;if(ry>.5)c+=texture2D(r,v).rgb;
 c*=ex*1.62;c=hill(c);c=pow(c,vec3(1./2.2));
 float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,1.13);c=c+lift*(1.-l)*(1.-l)*.5;c*=mix(vec3(1.),gain,l);c=mix(c,c*c*(3.-2.*c),.22);c*=1.-vg*smoothstep(.12,.62,e);
 float n=fract(sin(dot(gl_FragCoord.xy+fract(tm)*61.,vec2(12.9898,78.233)))*43758.5453);c+=(n-.5)*.014;gl_FragColor=vec4(c,1.);}`,{t:{value:null},b:{value:null},a:{value:null},r:{value:null},ex:{value:1},ao:{value:1},bl:{value:1},ry:{value:0},tm:{value:0},vg:{value:.36},rain:{value:0},lift:{value:new k(-.01,0,.028)},gain:{value:new k(1.03,1,.955)},px:{value:new pe}});return l.size=(_,S,b)=>{if(l.main&&f==_&&p==S&&l.main.samples==b)return;f=_,p=S,[l.main,c,h,u,...a].forEach(T=>T&&T.dispose());let y=new zi(_,S,bi);l.main=new Xn(_,S,{type:Gn,samples:b,depthTexture:y}),a=[];let w=_,E=S;for(let T=0;T<6;T++)w=Math.max(2,w>>1),E=Math.max(2,E>>1),a.push(r(w,E));a.push(...a.slice(0,5).map(T=>r(T.width,T.height))),c=r(_>>1,S>>1),h=r(_>>1,S>>1),u=r(_>>2,S>>2)},l.render=(_,S)=>{let b=l.main.texture,y=l.main.depthTexture,w=M.uniforms;if(l.bloom){let T=l.main;for(let A=0;A<6;A++)m.uniforms.t.value=T.texture,m.uniforms.px.value.set(1/T.width,1/T.height),m.uniforms.first.value=A?0:1,o(m,a[A]),T=a[A];for(let A=4;A>=0;A--)x.uniforms.t.value=T.texture,x.uniforms.b.value=a[A].texture,x.uniforms.px.value.set(1/T.width,1/T.height),o(x,a[6+A]),T=a[6+A];w.b.value=T.texture}if(l.ao){let T=g.uniforms;T.d.value=y,T.ip.value.copy(_.projectionMatrixInverse),T.px.value.set(2/f,2/p),T.fh.value=_.projectionMatrix.elements[5]*.5,T.R.value=S.aoR,o(g,c),d.uniforms.t.value=c.texture,d.uniforms.px.value.set(2/f,2/p),o(d,h),w.a.value=h.texture}let E=l.rays&&S.ray>0;if(E){let T=v.uniforms;T.t.value=b,T.d.value=y,T.s.value.copy(S.sun),T.k.value=S.ray,o(v,u),w.r.value=u.texture}w.t.value=b,w.ex.value=S.ex,w.ao.value=l.ao?1:0,w.bl.value=l.bloom?1:0,w.ry.value=E?1:0,w.tm.value=S.t,w.px.value.set(1/f,1/p),o(M,null)},l}var cc=new be,yn=i=>(cc.set(i),[cc.r,cc.g,cc.b]),Mn=class{constructor(){this.p=[],this.n=[],this.c=[],this.s=[],this.m=new At}geo(t,e,n,s=.8,r=0,o=0){let l=t.index?t.toNonIndexed():t,a=l.attributes.position,c=l.attributes.normal,h=new k,u=new ve().getNormalMatrix(e),f=yn(n),p=e.determinant()<0;for(let m=0;m<a.count;m++){let x=p?m-m%3+(2-m%3):m;h.fromBufferAttribute(a,x).applyMatrix4(e),this.p.push(h.x,h.y,h.z),h.fromBufferAttribute(c,x).applyMatrix3(u).normalize(),this.n.push(h.x,h.y,h.z),this.c.push(...f),this.s.push(s,r,o)}return this}box(t,e,n,s,r,o,l,a=0,c,h,u){return this.geo(gv,Fd(t,e,n,s,r,o,a),l,c,h,u)}cyl(t,e,n,s,r,o,l,a=10,c,h,u){let f=r/s+"_"+a;return this.geo(Nd[f]||(Nd[f]=new pn(r/s,1,1,a).translate(0,.5,0)),Fd(t,e,n,s,o,s),l,c,h,u)}beam(t,e,n,s,r,o,l,a){let c=new k(e[0]-t[0],e[1]-t[1],e[2]-t[2]),h=c.length(),u=new Re().setFromRotationMatrix(new At().lookAt(new k,c.clone().negate(),Math.abs(c.y/h)>.99?new k(1,0,0):new k(0,1,0)));return this.geo(xv,new At().compose(new k((t[0]+e[0])/2,(t[1]+e[1])/2,(t[2]+e[2])/2),u,new k(n,s,h)),r,o,l,a)}tri(t,e,n,s,r=.8,o=0,l=0){let a=new k(e[0]-t[0],e[1]-t[1],e[2]-t[2]),c=new k(n[0]-t[0],n[1]-t[1],n[2]-t[2]),h=a.cross(c).normalize(),u=yn(s);for(let f of[t,e,n])this.p.push(...f),this.n.push(h.x,h.y,h.z),this.c.push(...u),this.s.push(r,o,l);return this}quad(t,e,n,s,r,o,l,a){return this.tri(t,e,n,r,o,l,a).tri(t,n,s,r,o,l,a)}mesh(t=!0,e=Yo()){let n=this.geometry(),s=new Pe(n,e);return s.castShadow=t,s.receiveShadow=!0,s}geometry(){let t=new Ee;return t.setAttribute("position",new kt(this.p,3)),t.setAttribute("normal",new kt(this.n,3)),t.setAttribute("color",new kt(this.c,3)),t.setAttribute("aS",new kt(this.s,3)),t}},gv=new rn(1,1,1).translate(0,.5,0),xv=new rn(1,1,1),Nd={},Fd=(i,t,e,n=1,s=1,r=1,o=0)=>new At().compose(new k(i,t,e),new Re().setFromAxisAngle(new k(0,1,0),-o),new k(n,s,r)),Ud=null,xu=(i={},t={})=>zn({vertexColors:!0,...i},{vPars:"attribute vec3 aS;varying vec3 vS;"+(t.vPars||""),vert:"vS=aS;"+(t.vert||""),vNrm:t.vNrm,vPost:t.vPost,needU:t.needU,u:t.u,fPars:"varying vec3 vS;"+(t.fPars||""),col:(t.pre||"")+(t.clean?"":"diffuseColor.rgb*=.84+.32*texture2D(uNoise,vWP.xz/7.+vWP.y*.13).g;{vec3 wn=inverseTransformDirection(normalize(vNormal),viewMatrix)*(gl_FrontFacing?1.:-1.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.86,.92),uSnow*smoothstep(.55,.85,wn.y)*.85*(1.-step(.5,vS.z)));}")+(t.col||""),rough:"roughnessFactor=mix(vS.x,vS.x*.4,uWet*.8);"+(t.rough||""),metal:"metalnessFactor=vS.y;"+(t.metal||""),emi:"totalEmissiveRadiance+=diffuseColor.rgb*vS.z*mix(.15,1.,uNight)+hpLamp(vWP,.6)*diffuseColor.rgb;"+(t.emi||"")}),Yo=()=>Ud||(Ud=xu({side:je}));var uc=(i,t)=>{let e=(i-Ue)/Ot,n=(t-De)/Ot,s=e|0,r=n|0;e-=s,n-=r;let o=0,l=0;for(let[a,c,h]of[[0,0,(1-e)*(1-n)],[1,0,e*(1-n)],[0,1,(1-e)*n],[1,1,e*n]]){let u=(r+c)*vt+s+a;K.rd[u]<9&&(o+=K.rf[u]*h,l+=h)}return l>1e-4?o/l:null},Od=[],hc=new Map,Bd=i=>{Od.push(i);let t=(i.x/16|0)+","+(i.z/16|0);hc.has(t)?hc.get(t).push(i):hc.set(t,[i])},vv=(i,t)=>{if(!Od.length)return 0;let e=i/16|0,n=t/16|0;for(let s=-1;s<2;s++)for(let r=-1;r<2;r++){let o=hc.get(e+s+","+(n+r));if(o)for(let l of o){let a=i-l.x,c=t-l.z,h=a*l.c+c*l.s,u=-a*l.s+c*l.c;if(Math.abs(u)<1.75&&Math.abs(h)<8){let f=h<-1?(h+8)/7:h<1.5?1:(8-h)/6.5;return l.h*f*f*(3-2*f)*.35+l.h*f*.65}}}return 0},cn=(i,t)=>{let e=we(K.rd,i,t)<1.2?uc(i,t):null;return(e!==null?e+.02:Ve(i,t))+vv(i,t)},yv=()=>zn({roughness:.9,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{needU:!0,vPars:"attribute vec4 aR;attribute vec3 aJ;varying vec4 vR;varying vec3 vJ;",vert:"vR=aR;vJ=aJ;float cd=distance(cameraPosition,transformed);transformed.y+=.06+aJ.z*.012+max(0.,cd-120.)*.0011;",fPars:`varying vec4 vR;varying vec3 vJ;float ln(float x,float c,float w,float aa){return 1.-smoothstep(w*.5,w*.5+aa,abs(x-c));}
 void road(out vec3 col,out float ro){float a=vR.x,s=vR.y,hw=vR.z,cl=vR.w,j=vJ.x,urban=vJ.y;float d=distance(cameraPosition,vWP),nr=1.-smoothstep(40.,260.,d);
 vec4 n=texture2D(uNoise,vWP.xz/23.),f=texture2D(uNoise,vWP.xz/2.9);float aa=fwidth(a)+.01,as=fwidth(s)+.01;
 if(cl>5.5){vec4 f2=texture2D(uNoise,vWP.xz/.9);col=mix(vec3(.17,.115,.07),vec3(.30,.215,.135),n.r)*(.6+.8*mix(.5,f.g,nr));col*=1.-.45*ln(abs(a),.62,.42,aa+.2);col=mix(col,vec3(.10,.13,.045)*(.7+.6*f.r),(1.-smoothstep(.0,.42,abs(a)))*.45*smoothstep(.4,.6,n.g));col=mix(col,vec3(.21,.18,.145),smoothstep(.60,.80,f2.g)*nr*.5);ro=.95;float pd=smoothstep(.56,.66,f.r+n.r*.2)*max(uWet,.25);col*=mix(1.,.5,max(uWet*.8,pd*.8));ro=mix(ro,.12,pd*uWet);col=mix(col,vec3(.72,.86,.16),uMap*.55);col=mix(col,vec3(.8,.86,.93),uSnow*.7*smoothstep(.3,.55,n.r+f.g*.4)*(1.-.6*ln(abs(a),.62,.42,.3)));return;}
 float base=cl>2.5&&cl<4.5?.052:.066;col=vec3(base*1.0,base*1.02,base*1.06)*(.72+.56*n.r)*(1.+(f.a-.5)*.5*nr)*(.9+.3*mix(.5,f.g,nr));
 float lane=cl==3.?hw*.5:hw*.5;float wh=ln(abs(abs(a)-lane),.85,.55,.35);col*=1.-.16*wh;float cr=smoothstep(.60,.64,f.b)*nr*smoothstep(.5,.7,n.g);col*=1.-.35*cr;ro=mix(.88,.8,wh);
 if(cl>4.5){col=mix(vec3(.30,.235,.16),vec3(.36,.30,.22),n.r)*(.8+.4*mix(.5,f.g,nr));ro=.95;}
 float mk=smoothstep(6.6,7.3,j);vec3 wht=vec3(.72,.71,.66),yel=vec3(.86,.50,.05);float wear=.72+.28*smoothstep(.3,.6,f.g);
 if(cl<4.5){float edge=ln(abs(a),hw-.55,.16,aa)*mk;float dash=smoothstep(.5+as/12.,.5-as/12.,abs(fract(s/12.)-.5)*2.);
  float cen,lan=0.;vec3 cc=yel;if(cl==3.){cen=max(ln(a,.17,.13,aa),ln(a,-.17,.13,aa));lan=ln(abs(a),hw*.5,.13,aa)*dash;}else if(cl==2.){cen=max(ln(a,.15,.12,aa),ln(a,-.15,.12,aa)*step(.45,fract(s/90.)));}else if(cl==0.){cen=ln(a,0.,.16,aa)*dash;cc=wht;edge*=.0;lan=ln(abs(a),hw-2.3,.1,aa)*step(.5,fract(s/6.));}else{cen=ln(a,0.,.15,aa)*dash;cc=cl==4.?wht:yel;}
  col=mix(col,wht,edge*wear*.9);col=mix(col,wht,lan*wear*mk*.85);col=mix(col,cc,cen*wear*mk*.9);
  if(urban>.5&&j<7.){float jj=j;float z=smoothstep(.25,.35,abs(fract(a/1.15)-.5))*step(3.,jj)*step(jj,6.2)*step(abs(a),hw-.7);col=mix(col,wht,z*wear*.85*(1.-smoothstep(120.,420.,d)));}}
 {float tr=ln(abs(abs(a)-(cl>4.5?hw*.42:hw*.5)),.75,.5,.4);float sc=uSnow*(1.-.8*tr)*smoothstep(.25,.6,n.r*.6+f.g*.5);col=mix(col,vec3(.78,.84,.91),clamp(sc,0.,1.)*.85);ro=mix(ro,.7,sc);}
 if(cl>4.5&&cl<5.5){float rut=ln(abs(a),1.05,.55,.3);col*=1.-.32*rut;col=mix(col,vec3(.12,.16,.05)*(.6+.8*f.g),(1.-smoothstep(.1,.75,abs(a)))*.5*smoothstep(.35,.6,n.g));}
 // map legibility from high up
 vec3 mc=cl==3.?vec3(.95,.42,.08):cl==2.?vec3(.16,.62,.40):cl==4.?vec3(.85,.80,.66):cl>4.5?vec3(.62,.48,.30):vec3(.60,.58,.51);col=mix(col,mc,uMap*(cl==0.?.42:.62));
 float pud=smoothstep(.52,.66,n.r)*uWet;col*=mix(1.,.5,uWet);ro=mix(ro,mix(.32,.04,pud),uWet);}`,col:"vec3 rc;float rr;road(rc,rr);diffuseColor.rgb=rc;",rough:"roughnessFactor=rr;",emi:"totalEmissiveRadiance+=hpLamp(vWP,1.)*(diffuseColor.rgb+.015)+diffuseColor.rgb*uMap*uNight*.35;"});function zd(i){let t=yv(),e={old:new hn,new:new hn,cycle:new hn,wild:new hn,dirt:new hn},n=Gr(16),s=[],r=new Mn,o=[],l={old:[],new:[],cycle:[]};i.forEach((a,c)=>{let h=ri(a.pts,3),u=a.w/2,f=h.length,p=[],m=[],x=[],g=[],d=[],v=E=>{let T=h[Math.max(0,E-1)],A=h[Math.min(f-1,E+1)],C=Math.hypot(A[0]-T[0],A[1]-T[1])||1;return[(A[0]-T[0])/C,(A[1]-T[1])/C]};a.line=[];let M=0;for(let E=0;E<f;E++){let[T,A]=h[E],[C,P]=v(E);E&&(M+=Math.hypot(T-h[E-1][0],A-h[E-1][1]));let N=99,F=99;n(T,A,L=>{let O=i[me.road[L]];if(me.road[L]==c||O.cls==6)return;let X=me.adj[L].find(B=>me.road[B[0]]==me.road[L]);if(!X)return;let J=me.x[X[0]]-me.x[L],tt=me.z[X[0]]-me.z[L],W=Math.hypot(J,tt)||1;if(Math.abs((J*C+tt*P)/W)>.86)return;let Q=Math.hypot(me.x[L]-T,me.z[L]-A);Q<F&&(F=Q,N=Q-O.w/2)});let H=F>90?20:Math.max(0,Math.min(20,N)),q=uc(T,A)??Ve(T,A),z=we(K.sd,T,A)<1.5;a.line.push([T,q,A,C,P,z,F]);for(let L=-1;L<=1;L++){let O=L*u,X=T-P*O,J=A+C*O;p.push(X,uc(X,J)??q,J),m.push(O,M,u,a.cls),x.push(H,a.cls==0?1:0,a.cls==6?0:6-a.cls+c%3*.3)}if(E){let L=E*3;for(let O of[0,1])g.push(L-3+O,L-2+O,L+O,L-2+O,L+1+O,L+O)}}let _=new Ee;_.setAttribute("position",new kt(p,3)),_.setAttribute("normal",new kt(p.map((E,T)=>T%3==1?1:0),3)),_.setAttribute("aR",new kt(m,4)),_.setAttribute("aJ",new kt(x,3)),_.setIndex(g);let S=new Pe(_,t);S.receiveShadow=!0,S.renderOrder=1,S.userData.name=a.name,e[a.set].add(S),a.len=M;let b=a.line,y=(E,T)=>[b[E][0]-b[E][4]*T,b[E][2]+b[E][3]*T],w=E=>b[E]&&b[E][5];for(let E=0;E<f-1;E++){let T=b[E],A=b[E+1],C=w(E)||w(E+1);if(!(a.cls==6&&!C)){if(C){for(let q of[-1,1]){let z=q*(u+.45),L=y(E,z),O=y(E+1,z),X=y(E,q*u),J=y(E+1,q*u),tt=.95,W=-1.5,Q=T[6]>u+9&&A[6]>u+9,B=a.cls>=5?"#7a5a3c":"#a7a49b",Y=[L[0],T[1]+(Q?tt:0),L[1]],Z=[O[0],A[1]+(Q?tt:0),O[1]],at=[O[0],A[1]+W,O[1]],xt=[L[0],T[1]+W,L[1]],wt=[X[0],T[1]-.05,X[1]],ie=[J[0],A[1]-.05,J[1]],Kt=[X[0],T[1]+(Q?tt:0),X[1]],Gt=[J[0],A[1]+(Q?tt:0),J[1]];q>0?(r.quad(Y,Z,at,xt,B,.85),Q&&r.quad(Kt,wt,ie,Gt,B,.85).quad(Y,Kt,Gt,Z,B,.85)):(r.quad(Y,xt,at,Z,B,.85),Q&&r.quad(Kt,Gt,ie,wt,B,.85).quad(Y,Z,Gt,Kt,B,.85))}let P=y(E,-u-.45),N=y(E+1,-u-.45),F=y(E,u+.45),H=y(E+1,u+.45);if(r.quad([P[0],T[1]-1.5,P[1]],[F[0],T[1]-1.5,F[1]],[H[0],A[1]-1.5,H[1]],[N[0],A[1]-1.5,N[1]],a.cls>=5?"#5a4029":"#6f6d68",.95),a.cls>=5)for(let q of[-1,1]){let z=y(E,q*(u+.45));r.box(z[0],T[1]-.1,z[1],.16,1.25,.16,"#6b4d33",Math.atan2(T[4],T[3]),.95)}}else if((a.cls==2||a.cls==3||a.cls==1)&&E%1==0&&T[6]>u+8&&A[6]>u+8)for(let P of[-1,1]){let N=y(E,P*(u+7)),F=y(E+1,P*(u+7));if(Ve(N[0],N[1])<T[1]-2.4&&Ve(F[0],F[1])<A[1]-2.2){let H=P*(u+.7),q=y(E,H),z=y(E+1,H);if(we(K.rd,q[0],q[1])<.3||we(K.rd,z[0],z[1])<.3)continue;r.beam([q[0],T[1]+.72,q[1]],[z[0],A[1]+.72,z[1]],.09,.34,"#b9bec2",.38,.85),E%2==0&&r.box(q[0],T[1]-.5,q[1],.13,1.25,.13,"#8a8f93",0,.5,.6)}}}}for(let E=0;E<f;E++){if(!w(E))continue;let T=E;for(;T<f&&w(T);)T++;let A=(T-E)*3;o.push({r:a,i:E,j:T,len:A}),E=T}if(a.cls!=6&&a.cls!=5){let E=a.cls==0?26:a.cls==3||a.cls==4?36:58,T=E*.4,A=0,C=1;for(let P=1;P<f-1;P++){if(A+=3,A<T)continue;let N=b[P];if(N[6]<u+7)continue;T+=E,C=-C;let F=y(P,C*(u+(N[5]?.2:1.3)));!N[5]&&we(K.rd,F[0],F[1])<.4||s.push([F[0],N[5]?N[1]+.9:Math.max(Ve(F[0],F[1]),N[1]-.4),F[1],Math.atan2(N[3]*-C,N[4]*C),a.cls,N[0],N[2]])}}});for(let{r:a,i:c,j:h,len:u}of o){let f=a.line,p=a.w/2,m=u>150&&(a.kind=="fast"||a.kind=="bridge"||a.name=="roads-bridges")&&u<900,x=11,g=M=>{let _=f[M];(K.piers||(K.piers=[])).push([_[0],_[2],2.6]);let S=Ve(_[0],_[2]);if(S>_[1]-2)return;let b=Math.atan2(_[4],_[3]);if(a.cls>=5){for(let y of[-.8,.8])r.box(_[0]-_[4]*p*y,S-1,_[2]+_[3]*p*y,.6,_[1]-S-.4,.6,"#6b4d33",b);return}r.box(_[0],_[1]-2.9,_[2],2.2,1.5,a.w+.6,"#96938b",b,.9);for(let y of[-.55,.55])r.cyl(_[0]-_[4]*p*y,S-2,_[2]+_[3]*p*y,1.15,1.05,_[1]-S-.8,"#8d8a83",12,.9);r.box(_[0],-.9,_[2],4.2,1.9,a.w*.95,"#7d7a74",b,.95)};if(a.name.includes("Skyway"))continue;let d=c+Math.round((h-c)*.24),v=c+Math.round((h-c)*.76);if(u<54){let M=a.cls>=5?"#6b5a48":"#8d8a83";for(let _ of[Math.max(0,c-1),Math.min(f.length-1,h)]){let S=f[_],b=Math.atan2(S[4],S[3]);r.box(S[0],Ve(S[0],S[2])-5,S[2],3.4,Math.max(1,S[1]-Ve(S[0],S[2])+3.6),a.w+1.6,M,b,.95)}continue}for(let M=c+3;M<h-1;M+=x)(!m||Math.abs(M-d)>5&&Math.abs(M-v)>5&&(M<d||M>v||u>520))&&g(M);if(m){let M=a.kind=="fast"?"#e8e4da":"#c4472b",_=qt(u*.13,26,52),S=[d,v].map(y=>{let w=f[y],E=Math.atan2(w[4],w[3]),T=Ve(w[0],w[2]);for(let A of[-1,1]){let C=w[0]-w[4]*(p+1.5)*A,P=w[2]+w[3]*(p+1.5)*A;r.box(C,T-2,P,2.6,w[1]-T+2,2.4,"#8d8a83",E,.9),r.box(C,w[1]-2,P,2,_+2,1.7,M,E,.5,.1),r.box(C,w[1]+_,P,2.7,1.2,2.3,M,E,.5,.1),r.box(C,w[1]+_+1.2,P,.5,1.4,.5,"#ff3020",E,.5,0,5)}for(let A of[.36,.68,.97])r.box(w[0],w[1]+_*A,w[2],1.3,1.9,a.w+3,M,E,.5,.1);return r.box(w[0],w[1]-3,w[2],2.4,1.8,a.w+4,M,E,.5,.1),r.box(w[0],-1,w[2],8,2.4,a.w+7,"#7d7a74",E,.95),y}),b=y=>{let w=f[qt(y,0,f.length-1)][1];if(y<S[0]){let T=(y-c)/(S[0]-c);return w+1.2+_*T*T}if(y>S[1]){let T=(h-y)/(h-S[1]);return w+1.2+_*T*T}let E=(y-S[0])/(S[1]-S[0])*2-1;return w+2.2+(_-2.2)*E*E};for(let y of[-1,1]){let w=E=>{let T=f[qt(E,0,f.length-1)];return[T[0]-T[4]*(p+1.2)*y,b(E),T[2]+T[3]*(p+1.2)*y]};for(let E=c;E<h-1;E+=2){if(r.beam(w(E),w(Math.min(h-1,E+2)),.42,.42,M,.5,.2),E%4==0){let T=w(E),A=f[E][1];T[1]-A>1.6&&r.beam([T[0],A+.5,T[2]],T,.12,.12,"#d9d5ca",.5,.4)}s.push([...w(E),0,9])}}}}return{groups:e,lamps:s,struct:r.mesh(),mat:t}}function fc(i,t){let e=ri(i,4),n=e.length,s=t.closed,r=new Float32Array(n),o=t.w/2,l=new Mn;for(let p=0;p<n;p++){let[m,x]=e[p];r[p]=Math.max(Ve(m,x),0)}if(s){let p=r.slice();for(let m=0;m<n;m++){let x=0;for(let g=-6;g<=6;g++)x=Math.max(x,p[(m+g+n)%n]);r[m]=x}}for(let p=0;p<n;p++)r[p]+=t.h;let a=t.win,c=r;for(let p=0;p<3;p++){let m=new Float32Array(n);for(let x=0;x<n;x++){let g=0;for(let d=-a;d<=a;d++)g+=c[s?(x+d+n*4)%n:qt(x+d,0,n-1)];m[x]=g/(2*a+1)}c=m}if(s)for(let p=0;p<3;p++)for(let m=0;m<n;m++){let[x,g]=e[m];if(we(K.rd,x,g)>4)continue;let d=uc(x,g);if(d===null)continue;let v=d+7.6-c[m];if(!(v<=0||v>17))for(let M=-34;M<=34;M++)c[(m+M+n)%n]+=v*Math.cos(M/34*1.5708)**2}if(s)for(let p=0;p<2;p++){let m=c.slice();for(let x=0;x<n;x++){let g=0;for(let d=-5;d<=5;d++)g+=m[(x+d+n)%n];c[x]=g/11}}let h=e.map((p,m)=>{let x=e[s?(m+1)%(n-1):Math.min(n-1,m+1)],g=e[s?(m-1+n-1)%(n-1):Math.max(0,m-1)],d=Math.hypot(x[0]-g[0],x[1]-g[1])||1;return[p[0],Math.max(c[m],t.min||0),p[1],(x[0]-g[0])/d,(x[1]-g[1])/d]});s&&(h[n-1]=h[0]);let u=(p,m,x)=>[p[0]-p[4]*m,p[1]+x,p[2]+p[3]*m],f=[];for(let p=0;p<n-1;p++){let m=h[p],x=h[p+1],g=Ve(m[0],m[2]),d=g>m[1]+5,v=t.col||"#b5b1a6";if(l.quad(u(m,o,.35),u(x,o,.35),u(x,o,-1.3),u(m,o,-1.3),v,.85).quad(u(m,-o,.35),u(m,-o,-1.3),u(x,-o,-1.3),u(x,-o,.35),v,.85).quad(u(m,-o,-1.3),u(m,o,-1.3),u(x,o,-1.3),u(x,-o,-1.3),"#77746d",.95).quad(u(m,-o,0),u(x,-o,0),u(x,o,0),u(m,o,0),t.deck||"#5c5952",.95),t.rails)for(let _ of t.rails)l.beam(u(m,_,.22),u(x,_,.22),.16,.2,"#c9ced2",.25,.95);if(t.neon)for(let _ of[-1,1])l.beam(u(m,_*o,.5),u(x,_*o,.5),.22,.22,t.neon,.4,0,7);if(p%8==0&&!d&&!(K.riv[Le(m[0],m[2])]>127)){(K.piers||(K.piers=[])).push([m[0],m[2],1.8]);let _=Math.min(g,m[1]-1);if(m[1]-_>2){let S=Math.atan2(m[4],m[3]);if(t.steel){for(let b of[-1,1])l.box(m[0]-m[4]*(o+.6)*b,_-1,m[2]+m[3]*(o+.6)*b,.7,m[1]-_,.7,t.steel,S,.6,.4);l.box(m[0],m[1]-2.4,m[2],.8,1.1,t.w+2,t.steel,S,.6,.4)}else l.cyl(m[0],_-2,m[2],1.35,1.15,m[1]-_,"#a39f95",14,.9),l.box(m[0],m[1]-2.5,m[2],2,1.3,t.w*.86,"#a39f95",S,.9)}}let M=Ve(x[0],x[2])>x[1]+5;if(d!=M){let _=d?x:m;f.push(_)}}for(let p of f){let m=Math.atan2(p[4],p[3]);for(let x of[-1,1])l.box(p[0]-p[4]*(o+1.6)*x,p[1]-6,p[2]+p[3]*(o+1.6)*x,7,14,2.6,"#8f8a7f",m,.95);l.box(p[0],p[1]+7,p[2],7.4,3,t.w+6.4,"#8f8a7f",m,.95),l.box(p[0],p[1],p[2],.6,7,t.w+1,"#0a0a0b",m,1)}return{tr:h,mesh:l.mesh(),step:4,n}}var dc=class{constructor(){this.b=[],this.r=[],this.occ=K.occ=new Uint8Array(vt*Se),this.R=Ge(9001)}box(t,e,n,s,r,o,l,a=0,c=0,h=this.R()){return this.b.push([t,e,n,s,r,o,c,l,a,h]),this}roof(t,e,n,s,r,o,l,a=0,c=0){return this.r.push([t,e,n,s,r,o,a,l,c,this.R()]),this}mark(t,e,n,s,r=0){let o=Math.cos(r),l=Math.sin(r);for(let a=-n/2;a<=n/2+.1;a+=Ot*.9)for(let c=-s/2;c<=s/2+.1;c+=Ot*.9)this.occ[Le(t+a*o-c*l,e+a*l+c*o)]=1}free(t,e,n,s,r=0,o=2.2){let l=Math.cos(r),a=Math.sin(r);for(let c of[-.5,0,.5])for(let h of[-.5,0,.5]){let u=t+c*n*l-h*s*a,f=e+c*n*a+h*s*l;if(we(K.rd,u,f)<o||we(K.rl,u,f)<3||we(K.sd,u,f)<3||K.occ[Le(u,f)])return!1}return!0}build(){let t=(r,o,l,a)=>{let c=r.length,h=new Pn(o,l,c),u=new Re,f=new k(0,1,0),p=new At,m=new Float32Array(c*3),x=new Float32Array(c*3),g=new Float32Array(c*2);return r.forEach((d,v)=>{u.setFromAxisAngle(f,-d[6]),p.compose(new k(d[0],d[1],d[2]),u,new k(d[3],d[4],d[5])),h.setMatrixAt(v,p),m.set([d[3],d[4],d[5]],v*3),x.set(yn(d[7]),v*3),g.set([d[8],d[9]],v*2)}),o.setAttribute("aSz",new vn(m,3)),o.setAttribute("aC",new vn(x,3)),o.setAttribute("aT",new vn(g,2)),h.castShadow=h.receiveShadow=!0,h.computeBoundingSphere(),h.frustumCulled=!1,h},e=new rn(1,1,1).translate(0,.5,0),n=new Ee;{let r=[],o=[],l=(x,g,d)=>{let v=new k().subVectors(g,x),M=new k().subVectors(d,x).cross(v).negate().normalize();for(let _ of[x,g,d])r.push(_.x,_.y,_.z),o.push(M.x,M.y,M.z)},a=(x,g,d)=>new k(x,g,d),c=a(-.5,0,-.5),h=a(.5,0,-.5),u=a(.5,0,.5),f=a(-.5,0,.5),p=a(-.5,1,0),m=a(.5,1,0);l(f,u,m),l(f,m,p),l(h,c,p),l(h,p,m),l(c,f,p),l(u,h,m),n.setAttribute("position",new kt(r,3)),n.setAttribute("normal",new kt(o,3))}let s=new hn;return s.add(t(this.b,e,Mv())),this.r.length&&s.add(t(this.r,n,_v(),1)),s}},kd="attribute vec3 aSz,aC;attribute vec2 aT;varying vec3 vO,vNo,vVo;flat varying vec3 vK,vSz;flat varying vec2 vT;",Gd="vO=position*aSz;vK=aC;vSz=aSz;vT=aT;vNo=normal;{mat3 im=mat3(instanceMatrix);vec3 cp=cameraPosition-(instanceMatrix*vec4(position,1.)).xyz;vVo=vec3(dot(cp,normalize(im[0])),dot(cp,normalize(im[1])),dot(cp,normalize(im[2])));}",_v=()=>zn({roughness:.8,side:je},{vPars:kd,vert:Gd+"transformed.x*=1.;if(aT.x>.5&&position.y>.5)transformed.x*=max(0.,1.-aSz.z/aSz.x*.95);",fPars:"varying vec3 vO,vNo;flat varying vec3 vK,vSz;flat varying vec2 vT;",col:"{float nr=1.-smoothstep(60.,260.,distance(vWP,cameraPosition));vec3 c=vK*(.8+.4*texture2D(uNoise,vWP.xz/8.).r);if(abs(vNo.x)<.5){float run=abs(vO.z)*1.25;float r=fract(run/.42),t=fract(vO.x/.34+floor(run/.42)*.5);c*=mix(1.,(.62+.45*r)*(.86+.2*sin(t*6.283)),nr);c*=.88+.24*h1(floor(vec2(vO.x/.34,run/.42)));}else c=vK*.0+vec3(.55,.5,.42)*.8;float sn=smoothstep(26.,60.,vWP.y)*step(vWP.x,-600.)*step(abs(vNo.x),.5);sn=max(sn,uSnow*step(abs(vNo.x),.5)*smoothstep(.15,.5,uSnow+texture2D(uNoise,vWP.xz/5.).r*.4-.2));c=mix(c,vec3(.82,.87,.93),sn*.92);diffuseColor.rgb=c;}",emi:"totalEmissiveRadiance+=hpLamp(vWP,.35)*diffuseColor.rgb;"}),Mv=()=>zn({roughness:.8,metalness:0},{vPars:kd,vert:Gd,fPars:`varying vec3 vO,vNo,vVo;flat varying vec3 vK,vSz;flat varying vec2 vT;vec3 fEm;float fR,fM;vec3 fN;
 float bx(vec2 f,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,f)*(1.-smoothstep(b-w,b+w,f));return q.x*q.y;}
 vec3 pal(float h){vec3 a=h<.2?vec3(1.,.10,.32):h<.38?vec3(.08,.75,1.):h<.55?vec3(1.,.55,.08):h<.7?vec3(.60,.18,1.):h<.85?vec3(.15,1.,.55):vec3(1.,.92,.8);return a;}
 vec3 room(vec2 cell,vec2 f,vec3 vd,vec2 sz,float id,float lit){// parallax interior behind the glass
  vec3 p=vec3(f*sz,0.);vec3 d=vd;float dep=3.6;vec3 t=vec3(d.x>0.?(sz.x-p.x)/d.x:-p.x/min(d.x,-1e-3),d.y>0.?(sz.y-p.y)/d.y:-p.y/min(d.y,-1e-3),dep/max(d.z,1e-3));float k=min(t.x,min(t.y,t.z));vec3 q=p+d*k;
  vec3 wall=mix(vec3(.55,.47,.38),vec3(.42,.46,.50),h1(cell+id));vec3 c=wall;if(k==t.y)c=d.y>0.?wall*1.25:wall*.45;else if(k==t.z){c=wall*.9;c*=.6+.5*step(.3,abs(fract(q.x*.7+h1(cell)*3.)-.5)+step(1.6,q.y));}
  float fall=1.-.55*q.z/dep;return c*fall;}
 void fac(inout vec3 col){fEm=vec3(0.);fR=.86;fM=0.;fN=vec3(0.);float st=vT.x,sd=vT.y*97.;float dist=distance(vWP,cameraPosition);vec4 n=texture2D(uNoise,vWP.xz/31.+vWP.y*.021),nf=texture2D(uNoise,(vWP.xz+vWP.y*vec2(.7,1.3))/5.);
  col=vK*(.86+.28*n.r);float nr=1.-smoothstep(90.,300.,dist);
  if(vNo.y>.5){vec2 e=vSz.xz*.5-abs(vO.xz);float ed=min(e.x,e.y);vec3 rf=mix(vec3(.17,.17,.175),vec3(.29,.27,.25),fract(sd*.37))*(.7+.6*n.r)*(.85+.3*nf.g);if(st>.5&&st<8.)col=mix(col*.8,rf,smoothstep(.35,.5,ed));if(st==7.)col=vK*(.8+.2*step(.5,fract(vO.x/1.1)))*(.8+.3*n.r);fR=.92;col=mix(col,vec3(.8,.86,.92),uSnow*smoothstep(.1,.6,uSnow+n.r*.5-.2)*.92);col*=mix(1.,.55,uWet);fR=mix(fR,.25,uWet);return;}
  if(vNo.y<-.5)return;bool sx=abs(vNo.x)>.5;float u=(sx?vO.z*sign(vNo.x)*-1.:vO.x*sign(vNo.z)),W=sx?vSz.z:vSz.x,v=vO.y;u+=W*.5;float base=smoothstep(0.,7.,v);
  // sheen of grime toward the street
  col*=mix(.74,1.,base);
  if(st<.5)return;
  if(st>8.5){vec2 q=vec2(u/W,v/vSz.y);float t=uTime*.25+sd;vec3 a=pal(fract(floor(t)*.37+sd)),b=pal(fract(floor(t)*.37+.41+sd));float w=smoothstep(.4,.6,texture2D(uNoise,q*vec2(.5,.3)+t*.04+floor(t)*.3).r);vec3 c=mix(a,b,w);c*=.55+.45*step(.12,fract(q.y*7.+t))*(.7+.5*sin(q.x*9.+t*3.));vec2 px=abs(fract(vec2(u,v)*2.5)-.5);c*=mix(1.,1.3-1.6*max(px.x,px.y)*max(px.x,px.y)*4.*.5,nr);float fr=step(.02,q.x)*step(q.x,.98)*step(.03,q.y)*step(q.y,.97);col=vec3(.02);fEm=c*fr*mix(.55,1.35,uNight);fR=.35;return;}
  if(st>7.5){vec2 q=vec2(u,v);float cw=min(W*.8,2.4);vec2 g=vec2((u-W*.5)/cw+.5,v/cw);float gl=0.;vec2 c=floor(g),f=fract(g);float k=h1(c+sd);if(g.x>0.&&g.x<1.&&v<vSz.y-.4){vec2 m=floor(f*6.);float on=step(.42,h1(m+c*7.+sd))*step(.5,m.x)*step(m.x,4.5)*step(.5,m.y)*step(m.y,4.5);float bar=step(.5,h1(vec2(m.y,sd+c.y)))*step(.5,m.x)*step(m.x,4.5)*step(.5,m.y)*step(m.y,4.5);gl=max(on,bar*.9);gl=mix(.42,gl,smoothstep(420.,120.,dist));}
   vec3 hc=pal(fract(sd*.713));bool inv=fract(sd*.31)>.6;float fl=.88+.12*step(.03,fract(sin(floor(uTime*9.)+sd)*43.7));col=inv?hc*.55:vec3(.035);fEm=(inv?hc*(1.-gl*.93):hc*gl)*mix(.4,1.7*fl,uNight);vec2 e=min(vec2(u,v),vSz.y>0.?vec2(W-u,vSz.y-v):vec2(1.));fEm+=hc*(1.-smoothstep(.06,.14,min(e.x,e.y)))*mix(.2,1.5,uNight);fR=.4;return;}
  float fh=3.5,ww=2.6;vec2 a=vec2(.24,.28),b=vec2(.76,.84);float shop=st==1.||st==3.||st==5.||st==4.?1.:0.;
  if(st==2.){fh=3.9;ww=1.6;a=vec2(.05,.10);b=vec2(.95,.97);}else if(st==3.){fh=3.7;ww=1.9;a=vec2(.03,.34);b=vec2(.97,.86);}else if(st==4.){fh=3.6;ww=2.1;a=vec2(.27,.22);b=vec2(.73,.82);}else if(st==5.){fh=3.1;ww=3.1;a=vec2(.10,.30);b=vec2(.90,.88);}else if(st==6.){fh=3.;ww=3.4;a=vec2(.36,.34);b=vec2(.62,.78);shop=0.;}else if(st==7.){fh=9.;ww=7.;a=vec2(.12,.68);b=vec2(.88,.82);shop=0.;col*=.86+.16*smoothstep(-.2,.2,sin(u*9.))*nr;}
  float nx=max(1.,floor(W/ww)),ny=max(1.,floor((vSz.y-.6)/fh));vec2 cz=vec2(W/nx,(vSz.y-.5)/ny),g=vec2(u,v)/cz,ce=floor(g),f=fract(g);if(v>vSz.y-.5){col*=.9;return;}
  vec2 w=fwidth(g)*.75+.003;float far=smoothstep(.22,.62,max(w.x,w.y));bool gf=shop>.5&&ce.y<.5&&vSz.y>6.&&vWP.y<14.;if(gf){a=vec2(.05,.06);b=vec2(.95,.74);}
  if(st==1.&&fract(sd*.17)>.6)a.y=.12;
  float win=bx(f,a,b,w);float area=(b.x-a.x)*(b.y-a.y);win=mix(win,area,far);vec2 id=ce+(sx?vec2(31.,7.):vec2(0.,53.))*sign(vNo.x+vNo.z+.001)+floor(sd*13.);
  // masonry courses, brick, mullions, sills
  if(st==4.||(st==1.&&fract(sd*.53)>.45)){vec2 bk=vec2(u/.5,v/.17);bk.x+=.5*mod(floor(bk.y),2.);vec2 bf=abs(fract(bk)-.5);float mo=max(smoothstep(.44,.49,bf.x),smoothstep(.36,.46,bf.y));float bn=1.-smoothstep(14.,55.,dist);col*=mix(1.,mix(.82+.36*h1(floor(bk)),1.25,mo*.5),bn);}
  if(st==1.||st==4.){float sill=bx(f,vec2(a.x-.05,a.y-.07),vec2(b.x+.05,a.y),w)*(1.-far);col=mix(col,vK*1.35+.05,sill*.8);float co=smoothstep(.95,.97,f.y)*step(.5,fract(ce.y*.5))*(1.-far);col*=1.-.18*co;}
  if(st==5.){float bal=step(f.y,.27)*(1.-far);col=mix(col,vec3(.62,.62,.60)*(.8+.2*step(.5,fract(u*5.))),bal*.8);float shd=smoothstep(.27,.42,f.y)*.0;col*=1.-.35*bx(f,vec2(0.,.88),vec2(1.,1.),w)*(1.-far);}
  if(gf){vec3 aw=pal(fract(h1(vec2(floor(u/(cz.x*2.)),sd))*7.));float awn=bx(f,vec2(0.,.76),vec2(1.,.95),w);col=mix(col,aw*.30+.05,awn);fEm+=aw*awn*uNight*.5;}
  // glass
  float r=h1(id),on=step(st==2.||st==3.?.62:.60,fract(r*7.13+floor(uTime*.02+r*9.)*.31))*step(.06,uNight);if(gf)on=1.;if(st==6.)on=step(.35,r);if(st==7.)on=step(.6,r);
  vec3 warm=r<.5?vec3(1.,.66,.32):r<.8?vec3(1.,.82,.56):vec3(.74,.86,1.);if(st==2.||st==3.)warm=mix(warm,vec3(.86,.92,1.),.45);
  vec3 vd=sx?vec3(vVo.z*sign(vNo.x)*-1.,vVo.y,abs(vVo.x)):vec3(vVo.x*sign(vNo.z),vVo.y,abs(vVo.z));vd=normalize(vec3(-vd.x,-vd.y,vd.z));
  vec3 inr=vec3(.10,.095,.09);float pr=1.-smoothstep(50.,130.,dist);if(pr>0.)inr=mix(inr,room(id,f,vd,cz,sd,on),pr);
  float cur=step(.55,h1(id+3.))*step(f.x,a.x+(b.x-a.x)*(.2+.4*h1(id+5.)))*pr;inr=mix(inr,vec3(.5,.45,.38),cur*.8);
  vec3 tint=st==2.?mix(vec3(.030,.050,.062),vec3(.05,.07,.07),fract(sd*.77)):vec3(.028,.034,.04);
  if(st==2.||st==3.){float mu=1.-smoothstep(.03,.05+w.x,min(f.x,1.-f.x));mu*=1.-far;tint=mix(tint,vK*.4,mu*.6);}else if(!gf){float mu=max(1.-smoothstep(.015,.02+w.x,abs(f.x-.5)),1.-smoothstep(.015,.02+w.y,abs(f.y-(a.y+(b.y-a.y)*.55))))*(1.-far)*(1.-smoothstep(40.,120.,dist));tint=mix(tint,vec3(.6),mu*.8);}
  if(gf){vec2 sh=vec2(f.x*cz.x,f.y*cz.y);float it=step(.34,h1(floor(vec2(sh.x/.55,sh.y/.62))+id*3.))*step(.12,fract(sh.x/.55))*step(.18,fract(sh.y/.62))*step(sh.y,2.1);vec3 ic=pal(h1(floor(vec2(sh.x/.55,sh.y/.62))+id));ic=mix(vec3(dot(ic,vec3(.33))),ic,.30)*.42+.06;inr=mix(inr*.7,ic,it*.55*pr*step(.45,h1(id+floor(sh.y/.62)*3.)));tint=vec3(.02,.022,.024);}
  vec3 gc=tint+inr*(gf?.26:.10)*pr;float edgeAO=1.-.45*(1.-bx(f,a+vec2(.05,.0),b-vec2(.05,.10),w*2.+.02))*(1.-far);col=mix(col,gc*edgeAO,win);
  float lit=on*uNight;float ln=mix(lit,uNight*.30,far*.85);vec3 le=warm*(pr>0.?mix(vec3(.62),inr*1.15,pr):vec3(.62))*(.45+.9*fract(r*31.));fEm+=le*win*ln*(gf?.80:.60);if(gf)fEm+=warm*inr*win*(1.-uNight)*.35*pr;
  fR=mix(.86,st==2.?.06:.12,win);fM=win*(st==2.?.82:gf?.10:.42);if(st==2.)col=mix(col,mix(vec3(.30,.40,.46),vec3(.46,.50,.50),fract(sd*.77))*(.75+.4*h1(id+4.)),win*.85);else if(!gf)col=mix(col,vec3(.17,.20,.23),win*.55);if(st==2.)fN=(vec3(h1(id+1.),h1(id+2.),h1(id+9.))-.5)*.035*win*(1.-far);col=mix(col,col*.62,uWet*.5*(1.-win));
 }`,col:"vec3 fc;fac(fc);diffuseColor.rgb=fc;",rough:"roughnessFactor=fR;",metal:"metalnessFactor=fM;",nrm:"normal=normalize(normal+fN);",emi:"totalEmissiveRadiance+=fEm+hpLamp(vWP,(1.-smoothstep(4.,24.,vWP.y))*.5)*(diffuseColor.rgb+.02);",ao:"float bAO=vNo.y>.5?1.:mix(.55,1.,smoothstep(0.,16.,vO.y+max(0.,vWP.y-vO.y-6.)));reflectedLight.indirectDiffuse*=bAO;"}),is=(i,t)=>t[i()*t.length|0];function Vd(i,t,e){let n=i.R,s=i,r=[],o=(_,S,b)=>{let y=[];for(let w=0;w<_.length-1;w++)for(let E=0;E<S.length-1;E++)y.push([_[w]+b,S[E]+b,_[w+1]-b,S[E+1]-b,w,E]);return y},l=(_,S,b,y,w,E=0)=>{let T=1+n()*3|0;for(let A=0;A<T;A++){let C=1.4+n()*2.2;s.box(_+(n()-.5)*(y-C*1.6),S,b+(n()-.5)*(w-C*1.6),C,1+n()*1.6,C*(.7+n()*.6),is(n,["#8b8f92","#a5a59f","#6e7274"]),0,E)}},a=(_,S,b)=>{for(let[y,w]of[[-1,-1],[1,-1],[1,1],[-1,1]])t.box(_+y*1.1,S,b+w*1.1,.18,2.6,.18,"#4c4137",0,.8);t.cyl(_,S+2.6,b,1.7,1.6,3.2,"#7a5638",14,.9),t.cyl(_,S+5.8,b,1.8,.1,1.3,"#5b4433",14,.8)},c=(_,S,b=[])=>{let y=_[2]-_[0],w=_[3]-_[1];if(y>w?y>S*2&&(y>S*3||n()<.8):w>S*2&&(w>S*3||n()<.8)){let E=.38+n()*.24;if(y>w){let T=_[0]+y*E;c([_[0],_[1],T,_[3]],S,b),c([T,_[1],_[2],_[3]],S,b)}else{let T=_[1]+w*E;c([_[0],_[1],_[2],T],S,b),c([_[0],T,_[2],_[3]],S,b)}}else b.push(_);return b},h=(_,S,b=.35)=>{let y=_[2]-_[0]-b,w=_[3]-_[1]-b,E=(_[0]+_[2])/2,T=(_[1]+_[3])/2;return y<4||w<4||!s.free(E,T,y,w,0,1.2)?!1:(s.mark(E,T,y,w),S(E,T,y,w),!0)},u=4.2,f=[-222,-198,-148,-95,-42,18,73,128,184,240],p=[-300,-246,-193,-137,-96,-55,-13,24],m=0,x=["#b98d6b","#c9a27c","#d9c3a0","#9a5a45","#a86a50","#e0d2b8","#94867a","#c4b29a","#80503f","#cfae86","#a9b0a8"];return o(f,p,7.6).forEach(([_,S,b,y,w,E])=>{if(b-_<8||y-S<8)return;if(r.push([_-1.6,S-1.6,b+1.6,y+1.6]),w==4&&E==3){r[r.length-1].park=1;return}let T=Math.hypot((_+b)/2-60,(S+y)/2+165)<120;c([_,S,b,y],T?14:9.5).forEach(A=>h(A,(C,P,N,F)=>{let H=n(),q=is(n,x);if(T&&m<20&&N>11&&F>11&&H<.42){m++;let O=46+n()*62,X=n()<.55;s.box(C,u,P,N,7+n()*5,F,X?"#8f9498":"#b4a48e",X?3:1);let J=.78;X?(s.box(C,u,P,N*J,O,F*J,is(n,["#9fb2bd","#8fa6b4","#b9c1c4"]),2),s.box(C,u+O,P,N*J*.55,5,F*J*.55,"#7f878c",3)):(s.box(C,u,P,N*J,O*.62,F*J,q,1),s.box(C,u+O*.62,P,N*J*.76,O*.26,F*J*.76,q,1),s.box(C,u+O*.88,P,N*J*.5,O*.12,F*J*.5,q,1),s.roof(C,u+O,P,N*J*.54,8,F*J*.54,"#4f7f74",0,1)),e.mast.push([C,u+O+(X?5:8),P,6+n()*9]);return}let z=2+(n()*n()*6|0)+(T?2:0),L=z*3.5+.7;if(s.box(C,u,P,N,L,F,q,n()<.85?1:3),n()<.5&&z<5&&N<20&&F<20){let O=N>=F;s.roof(C,u+L-.02,P,(O?N:F)+.7,2.2+n()*2,(O?F:N)+.7,is(n,["#9c4a34","#8a3f2e","#6b5d57","#a65a3c","#5c6468"]),O?0:Math.PI/2,n()<.35?1:0),n()<.6&&t.box(C+N*.25,u+L,P+F*.2,.9,3.6,.9,"#8a5a47",0,.9)}else s.box(C,u+L,P,N+.5,.55,F+.5,"#cfc6b6",0),s.box(C,u+L+.02,P,N-.7,.56,F-.7,"#5b5a58",0),l(C,u+L+.4,P,N,F)}))}),o([172,188,254,320,386,452,470],[266,284,330,376,422,468,500],8).forEach(([_,S,b,y,w,E])=>{if(b-_<6||y-S<6)return;if(r.push([_-1.8,S-1.8,b+1.8,y+1.8]),w==2&&E==2){r[r.length-1].park=1;return}let T=w==3&&E==2,A=(w==1||w==4)&&E==4;c([_,S,b,y],A?7.5:T?18:14).forEach(C=>h(C,(P,N,F,H)=>{if(A){let X=11+n()*4;s.box(P,u,N,F,X,H,is(n,["#7b4334","#8d5140","#6e3a2e","#94634a"]),4),s.box(P,u+X,N,F+.6,.7,H+.6,"#5c3a2e",0),t.box(P,u,N+H/2+.9,1.6,1.2,1.8,"#a58d78",0,.9);return}let q=1-Math.hypot((P-320)/190,(N-376)/130),z=n(),L=24+Math.max(0,q)*92+n()*n()*70;T&&(L=40+n()*30);let O=is(n,["#cbb99b","#bfae96","#d8cbb2","#a99c8a","#c7a883","#b39b80"]);if(z<.5||T){let X=u,J=F,tt=H,W=L,Q=0;for(;W>5&&Q<5;){let B=Q==0?L*(.34+n()*.16):Math.max(6,W*(.38+n()*.2));s.box(P,X,N,J,B,tt,O,1,0,.21+Q*0),s.box(P,X+B-.5,N,J+.7,.9,tt+.7,"#e0d5c0",0),X+=B,W-=B,J*=.76,tt*=.76,Q++}L>85?(s.roof(P,X,N,J*1.25,L*.09,tt*1.25,"#3f7568",0,1),t.cyl(P,X+L*.06,N,.5,.08,L*.2,"#c9b46a",8,.35,.9),e.mast.push([P,X+L*.26,N,.5])):n()<.7&&a(P+(n()-.5)*J*.5,X,N+(n()-.5)*tt*.4)}else if(z<.82){s.box(P,u,N,F,9,H,"#73787c",3);let X=.84;s.box(P,u+9,N,F*X,L,H*X,is(n,["#8ea6b5","#7e98a8","#a7b7bd","#6f8794"]),2),s.box(P,u+9+L,N,F*X*.7,4,H*X*.7,"#60686d",0),L>70&&e.mast.push([P,u+13+L,N,14])}else s.box(P,u,N,F,L*.6,H,is(n,["#8f5c49","#9a6a53","#7c5243"]),1),s.box(P,u+L*.6,N,F+.6,.8,H+.6,"#d4c5ab",0),a(P+(n()-.5)*F*.4,u+L*.6+.8,N+(n()-.5)*H*.4),l(P,u+L*.6+.8,N,F,H);if(T){let X=N>(S+y)/2?1:-1,J=Math.min(F*.8,14);s.box(P,u+7,N+X*(H/2+.25),J,9+n()*9,.5,"#111",9);let tt=P>(_+b)/2?1:-1;s.box(P+tt*(F/2+.25),u+6,N,.5,12+n()*12,Math.min(H*.8,12),"#111",9)}}))}),o([572,595,690,785,860,886],[284,330,395,468,496],7.4).forEach(([_,S,b,y,w,E])=>{if(b-_<6||y-S<6)return;r.push([_-1.6,S-1.6,b+1.6,y+1.6]);let T=w==1&&E==1;c([_,S,b,y],9).forEach(C=>{let P=(C[0]+C[2])/2,N=(C[1]+C[3])/2;T&&P<645&&N>355||w==3&&E==1&&P>800&&N<372||h(C,(F,H,q,z)=>{let L=Math.max(0,1-Math.hypot((F-690)/150,(H-395)/110)),O=13+n()*n()*38+L*72*n(),X=n(),J=is(n,["#d9d8d2","#c5c8c9","#b7a999","#8d949a","#e4dfd4","#9f8f86","#6d757c"]);O>52&&X<.6?(s.box(F,u,H,q,O,z,is(n,["#7f95a3","#90a4ae","#5f7480"]),2),s.box(F,u+O,H,q*.6,3.5,z*.6,"#5d6468",0),e.mast.push([F,u+O+3.5,H,8])):(s.box(F,u,H,q,O,z,J,X<.72?5:3),l(F,u+O,H,q,z),n()<.3&&(t.box(F-2,u+O,H,.2,5,.2,"#555"),t.box(F+2,u+O,H,.2,5,.2,"#555"),s.box(F,u+O+1.6,H,Math.min(q*.9,9),4,.4,"#111",n()<.5?9:8)));let tt=[[1,0,b-C[2]],[-1,0,C[0]-_],[0,1,y-C[3]],[0,-1,C[1]-S]];for(let[W,Q,B]of tt){if(B>.5)continue;let Y=1+(n()*3|0);for(let Z=0;Z<Y;Z++){let at=Math.min(O*.7,5+n()*11),xt=(n()-.5)*((W?z:q)-1.5),wt=u+4.5+n()*Math.max(0,O-at-6);W?s.box(F+W*(q/2+.8),wt,H+xt,1.5,at,.35,"#111",8):s.box(F+xt,wt,H+Q*(z/2+.8),.35,at,1.5,"#111",8),e.glow.push([F+W*(q/2+1.6)+(W?0:xt),H+Q*(z/2+1.6)+(W?xt:0),n()])}n()<.4&&(W?s.box(F+W*(q/2+.2),u+4,H,.35,2.4,z*.8,"#111",8):s.box(F,u+4,H+Q*(z/2+.2),q*.8,2.4,.35,"#111",8))}},.7)})}),r}function bv(){let t=document.createElement("canvas");t.width=256*4,t.height=256;let e=t.getContext("2d"),n=Ge(77),s=(h,u,f)=>`hsl(${h},${u}%,${f}%)`;e.lineCap="round";let r=(h,u,f,p,m,x)=>{e.strokeStyle=x,e.lineWidth=m,e.beginPath(),e.moveTo(h,u),e.lineTo(f,p),e.stroke()};for(let h=0;h<9;h++){let f=-Math.PI/2+(h-4)*.27,p=h==4?225:200-Math.abs(h-4)*16;for(let m=.06;m<1;m+=.021){let x=128+Math.cos(f)*p*m,g=236+Math.sin(f)*p*m,d=30*(1-m*.72);for(let v of[-1,1]){let M=f+v*(.75+n()*.35);r(x,g,x+Math.cos(M)*d,g+Math.sin(M)*d,2.4,s(100+n()*34,26+n()*16,34+n()*26))}}r(128,236,128+Math.cos(f)*p,236+Math.sin(f)*p,3,"#5b4a35")}for(let h=0;h<980;h++){let u=Math.sqrt(n())*114,f=n()*6.283,p=384+Math.cos(f)*u,m=128+Math.sin(f)*u;e.save(),e.translate(p,m),e.rotate(n()*6.28),e.fillStyle=s(76+n()*34,30+n()*20,34+n()*34),e.beginPath(),e.ellipse(0,0,6.5+n()*3.5,3.2+n()*1.8,0,0,7),e.fill(),e.restore()}for(let h=.02;h<1;h+=.013){let u=520+h*240,f=128,p=(20+90*Math.sin(Math.min(1,h*1.15+.12)*Math.PI*.92))*1;for(let m of[-1,1])r(u,f,u+p*.42,f+m*p,3.4,s(84+n()*20,34+n()*16,38+n()*24))}r(256*2+4,128,256*2+246,128,5,"#a89a5c");for(let h=0;h<420;h++){let u=896+(n()+n()-1)*116,f=128+(n()+n()-1)*60;e.fillStyle=s(66+n()*26,30+n()*18,34+n()*28),e.beginPath(),e.ellipse(u,f,8+n()*4,4+n()*2,n()*6,0,7),e.fill()}let o=e.getImageData(0,0,256*4,256),l=o.data,a=[[86,112,62],[112,134,64],[122,140,70],[118,124,64]];for(let h=0;h<l.length;h+=4)if(l[h+3]<8){let u=a[h/4%1024/256|0];l[h]=u[0],l[h+1]=u[1],l[h+2]=u[2]}let c=new yi(new Uint8Array(l.buffer.slice(0)),256*4,256);return c.colorSpace=Kn,c.flipY=!1,c.generateMipmaps=!0,c.minFilter=Qn,c.magFilter=xn,c.anisotropy=4,c.needsUpdate=!0,c}var fi=class{constructor(){this.p=[],this.n=[],this.u=[],this.k=[]}v(t,e,n,s){this.p.push(...t),this.n.push(...e),this.u.push(...n),this.k.push(...s)}card(t,e,n,s,r,o){let l=(u,f)=>[t[0]+e[0]*u+n[0]*f,t[1]+e[1]*u+n[1]*f,t[2]+e[2]*u+n[2]*f],a=u=>{let f=[u[0]-r[0],(u[1]-r[1])*.8+.35,u[2]-r[2]],p=Math.hypot(...f)||1;return f.map(m=>m/p)},c=[l(-1,0),l(1,0),l(1,1),l(-1,1)],h=[[0,1],[1,1],[1,0],[0,0]].map(([u,f])=>[(s+.01+u*.98)/4,f*.98+.01]);for(let u of[0,1,2,0,2,3])this.v(c[u],a(c[u]),h[u],[1,o,1])}tube(t,e,n,s,r,o){let l=new k(e[0]-t[0],e[1]-t[1],e[2]-t[2]).normalize(),a=new k(1,0,.01).cross(l).normalize(),c=l.clone().cross(a),h=(u,f,p)=>{let m=p/r*6.2832,x=Math.cos(m),g=Math.sin(m);return[[u[0]+(a.x*x+c.x*g)*f,u[1]+(a.y*x+c.y*g)*f,u[2]+(a.z*x+c.z*g)*f],[a.x*x+c.x*g,a.y*x+c.y*g,a.z*x+c.z*g]]};for(let u=0;u<r;u++){let f=[h(t,n,u),h(t,n,u+1),h(e,s,u+1),h(e,s,u)];for(let p of[0,2,1,0,3,2])this.v(f[p][0],f[p][1],[-1,-1],[0,o,0])}}cone(t,e,n,s,r,o=0,l=0,a=0){let c=Ge(31+s+(t*7|0)),h=[];for(let u=0;u<s;u++)h.push(e*(1+(c()-.5)*o));for(let u=0;u<s;u++){let f=m=>{let x=m/s*6.2832,g=h[m%s];return[l+Math.cos(x)*g,t,a+Math.sin(x)*g]},p=m=>{let x=m/s*6.2832;return[Math.cos(x)*.8,.6,Math.sin(x)*.8]};this.v(f(u+1),p(u+1),[-1,-1],[1,r*.62,0]),this.v(f(u),p(u),[-1,-1],[1,r*.62,0]),this.v([l,t+n,a],p(u+.5),[-1,-1],[1,r*1.12,0])}}blob(t,e,n,s,r,o){let l=new Fs(1,s),a=l.attributes.position;for(let c=0;c<a.count;c++){let h=a.getX(c),u=a.getY(c),f=a.getZ(c),p=1+Bn(h*2.3+t[0],u*2.3+f*1.9)*o;this.v([t[0]+h*e*p,t[1]+u*n*p,t[2]+f*e*p],[h,u*.8+.2,f],[-1,-1],[1,r*(.72+.38*u),0])}}geo(){let t=new Ee;return t.setAttribute("position",new kt(this.p,3)),t.setAttribute("normal",new kt(this.n,3)),t.setAttribute("uv",new kt(this.u,2)),t.setAttribute("aK",new kt(this.k,3)),t}},Sv=[()=>{let i=new fi,t=Ge(5);i.tube([0,-.5,0],[0,9.6,0],.26,.05,6,.8);for(let e=0;e<12;e++){let n=1.15+e*.76,s=2.75*(1-e/13)*(.9+t()*.2),r=e<8?7:5;for(let o=0;o<r;o++){let l=(o+e*.5+t()*.4)/r*6.283,a=Math.cos(l),c=Math.sin(l),h=s*.62+.12;i.card([a*.05,n+.5,c*.05],[-c*h,0,a*h],[a*s,-s*(.34+t()*.14)+.05,c*s],0,[0,n-.9,0],.66+e*.032)}}for(let e=0;e<6;e++){let n=e/6*3.1416,s=Math.cos(n),r=Math.sin(n);i.card([0,1.6,0],[s*1.25,0,r*1.25],[0,8,0],0,[0,3,0],.6)}return i.cone(1.9,.62,7,6,.42),i.card([0,8.6,0],[.5,0,0],[0,2,0],0,[0,7,0],1.05),i.card([0,8.6,0],[0,0,.5],[0,2,0],0,[0,7,0],1.05),i.geo()},()=>{let i=new fi,t=Ge(9);i.tube([0,-.5,0],[.1,3.4,0],.28,.17,6,.9),i.tube([.1,2.9,0],[1.2,4.8,.5],.13,.05,4,.9),i.tube([.1,2.9,0],[-1,4.9,-.6],.13,.05,4,.9);for(let e=0;e<34;e++){let n=1-(e+.5)/34*1.72,s=Math.sqrt(Math.max(0,1-n*n)),r=e*2.39996,o=[Math.cos(r)*s*2.25,5.1+n*1.95,Math.sin(r)*s*2.25],l=1.15+t()*.35,a=t()*6.283,c=[Math.cos(a)*l,(t()-.5)*.9,Math.sin(a)*l],h=[(t()-.5)*1.3,l*1.55,(t()-.5)*1.3];i.card([o[0]-h[0]/2,o[1]-h[1]/2,o[2]-h[2]/2],c,h,1,[0,4.7,0],.72+.34*(n*.5+.5))}return i.blob([0,5,0],1.75,1.45,1,.86,.2),i.geo()},()=>{let i=new fi,t=Ge(3),e=[[0,-.5,0],[.25,2.2,0],[.7,4.6,.1],[1.35,7,.2]];for(let s=0;s<3;s++)i.tube(e[s],e[s+1],.22-.035*s,.185-.035*s,6,1.15);let n=e[3];for(let s=0;s<13;s++){let r=s/13*6.283+t()*.3,o=Math.cos(r),l=Math.sin(r),a=.55-s%3*.42,c=1.75,h=[n[0]+o*c,n[1]+a,n[2]+l*c],u=.62,f=(p,m,x,g,d)=>{let v=[-l*d,0,o*d],M=(b,y)=>[p[0]+v[0]*b+m[0]*y,p[1]+m[1]*y,p[2]+v[2]*b+m[2]*y],_=[M(-1,0),M(1,0),M(1,1),M(-1,1)],S=[[x,0],[x,1],[g,1],[g,0]].map(([b,y])=>[(2+.01+b*.98)/4,y*.98+.01]);for(let b of[0,1,2,0,2,3])i.v(_[b],[o*.3,.9,l*.3],S[b],[1,.95,1])};f(n,[o*c,a,l*c],0,.55,1),f(h,[o*1.35,-.95-s%3*.4,l*1.35],.55,1,1)}return i.geo()},()=>{let i=new fi,t=Ge(12);i.tube([0,-.4,0],[.2,2.4,0],.26,.17,6,.85);for(let e of[0,1.6,3.1,4.6])i.tube([.2,2.3,0],[Math.cos(e)*1.9,4.3,Math.sin(e)*1.9],.12,.05,4,.85);for(let e=0;e<20;e++){let n=Math.sqrt((e+.5)/20)*2.9,s=e*2.39996,r=[Math.cos(s)*n,4.55+(t()-.5)*.5+.35*(1-n/2.9),Math.sin(s)*n],o=t()*6.283,l=1.5;i.card([r[0]-Math.cos(o+1.57)*l*.6,r[1]-.25,r[2]-Math.sin(o+1.57)*l*.6],[Math.cos(o)*l,0,Math.sin(o)*l],[Math.cos(o+1.57)*l*1.2,.5,Math.sin(o+1.57)*l*1.2],3,[0,3.2,0],.95)}return i.geo()},()=>{let i=new fi,t=Ge(21);i.tube([0,-.5,0],[.12,5,.05],.17,.11,7,2),i.tube([.12,5,.05],[.05,9.6,0],.11,.04,6,2);for(let e=0;e<7;e++){let n=e*2.4,s=3.6+e*.75;i.tube([.1,s,0],[Math.cos(n)*1.3,s+1.1,Math.sin(n)*1.3],.045,.015,4,2)}for(let e=0;e<30;e++){let n=(e+.5)/30,s=3.6+n*6.4,r=1.55*Math.sin(Math.min(1,n*1.15+.12)*Math.PI*.9)+.15,o=e*2.39996,l=.72+t()*.28,a=t()*6.283;i.card([Math.cos(o)*r*.75-.1,s-.7,Math.sin(o)*r*.75],[Math.cos(a)*l,(t()-.5)*.4,Math.sin(a)*l],[(t()-.5)*.7,l*1.6,(t()-.5)*.7],1,[0,s-1.4,0],.86+n*.3)}return i.geo()},()=>{let i=new fi,t=Ge(34),e=[[0,-.8,0],[0,.5,0],[.05,8,.05],[0,16,0],[0,22.6,0]],n=[.86,.55,.4,.23,.04];for(let s=0;s<4;s++)i.tube(e[s],e[s+1],n[s],n[s+1],9,.95);for(let s=0;s<9;s++){let r=s*2.4,o=5+s*.55;i.tube([0,o,0],[Math.cos(r)*(.8+t()),o-.12,Math.sin(r)*(.8+t())],.05,.015,4,.7)}for(let s=0;s<13;s++){let r=8.6+s*1.06,o=3.5*(1-s/14.5)*(.85+t()*.3),l=s<9?7:5;for(let a=0;a<l;a++){let c=(a+s*.5+t()*.5)/l*6.283,h=Math.cos(c),u=Math.sin(c),f=o*.55+.15;i.card([h*.1,r+.6,u*.1],[-u*f,0,h*f],[h*o,-o*(.22+t()*.18),u*o],0,[0,r-1.2,0],.62+s*.032)}}for(let s=0;s<5;s++){let r=s/5*3.1416,o=Math.cos(r),l=Math.sin(r);i.card([0,9.4,0],[o*1.5,0,l*1.5],[0,13.6,0],0,[0,12,0],.6)}return i.geo()}],wv=[()=>{let i=new fi;return i.cone(1,2.45,3.9,7,.7,.42),i.cone(3.1,1.95,3.7,6,.84,.42),i.cone(5.3,1.35,4.9,5,1,.38),i.geo()},()=>{let i=new fi;return i.blob([0,4.9,0],2.7,2.3,0,.92,.5),i.geo()},()=>{let i=new fi;i.tube([0,0,0],[1.35,7,.2],.2,.12,3,1.1);for(let t=0;t<6;t++){let e=t/6*6.283,n=Math.cos(e),s=Math.sin(e),r=[n*.3,.9,s*.3];i.v([1.35,7.1,.2],r,[-1,-1],[1,1,0]),i.v([1.35+n*2.6-s*.6,6.5,.2+s*2.6+n*.6],r,[-1,-1],[1,.9,0]),i.v([1.35+n*2.6+s*.6,6.5,.2+s*2.6-n*.6],r,[-1,-1],[1,.9,0])}return i.geo()},()=>{let i=new fi;return i.tube([0,0,0],[.2,4,0],.25,.15,3,.85),i.blob([0,4.6,0],2.9,.75,0,.95,.4),i.geo()},()=>{let i=new fi;return i.tube([0,0,0],[.1,5,0],.16,.1,4,2),i.blob([0,6.9,0],1.5,3.1,0,1,.45),i.geo()},()=>{let i=new fi;return i.tube([0,0,0],[0,10,0],.5,.34,5,.95),i.cone(8.2,3.1,6,7,.7,.42),i.cone(12.4,2.4,5.4,6,.84,.42),i.cone(16.4,1.6,6.6,5,1,.38),i.geo()}],Hd=[["#5e7a45","#4c6b3d","#6c8450","#587a55"],["#74904c","#668343","#7d8f50","#5c7a40","#8f8a4c"],["#8fa35a","#7e9650"],["#a59a5a","#8f8a4c","#b5a262"],["#93a653","#a8ad55","#86a04e","#c0a848"],["#4a6440","#41593a","#557048"]];function qd(i){let t=Ge(2024),e=[[],[],[],[],[],[]],n=i.treeStep,s=[];for(let l=De+8;l<De+(Se-1)*Ot;l+=n)for(let a=Ue+8;a<Ue+(vt-1)*Ot;a+=n){let c=a+(t()-.5)*n*1.3,h=l+(t()-.5)*n*1.3,u=Le(c,h);if(K.sd[u]<2.5||K.occ[u]||K.st[u]||K.deep[u]>.35)continue;let f=we(K.rd,c,h);if(f<2.6||we(K.rl,c,h)<4.5||K.city[u]>127)continue;let p=K.forest[u],m=K.sandB[u]/255,x=Ve(c,h),g;if(t()<Ye(2.7,14,f)*.6+.4&&t()<p*i.treeFill)g=m>.5?3:K.villB[u]>60?t()<.35?2:1:x>42||Bn(c/95+5,h/95)*.9+(c<-300?.22:-.12)>0?0:1;else if(m>.5&&t()<.035)g=3;else if(x<4.6&&x>1.6&&K.sd[u]<30&&t()<(h>-60?.22:.05)&&K.slope[u]<.35)g=2;else continue;e[g].push([c,x-.15,h,(g==0?.75+t()*.85:.7+t()*.7)*(x>100?.75:1),t()*6.283,t()])}let r=new Map,o=(l,a,c)=>{let h=Math.floor(l/6),u=Math.floor(a/6);for(let p=-1;p<2;p++)for(let m=-1;m<2;m++){let x=r.get((h+p)*9973+u+m);if(x){for(let g of x)if((g[0]-l)**2+(g[1]-a)**2<c*c)return!1}}let f=h*9973+u;return r.has(f)?r.get(f).push([l,a]):r.set(f,[[l,a]]),!0};for(let l=De+8;l<De+(Se-1)*Ot;l+=3.7)for(let a=Ue+8;a<Ue+(vt-1)*Ot;a+=3.7){let c=a+(t()-.5)*3.7,h=l+(t()-.5)*3.7,u=Le(c,h),f=K.deep[u];if(f<.3||K.sd[u]<3||K.occ[u]||K.st[u]||K.slope[u]>1.15)continue;let p=we(K.rd,c,h);if(p<1.5||we(K.rl,c,h)<4||t()>f*.93)continue;let m=Ve(c,h);if(Bn(c/38,h/38)>.52&&p>9)continue;let g=Bn(c/70+3,h/70)+(m>55?.35:0),d=g>.12?t()<.62?5:0:g>-.16?t()<.45?4:t()<.5?5:1:t()<.3?4:t()<.25?0:1,v=d==5;o(c,h,v?3.9:3.1)&&e[d].push([c,m-.2,h,v?.72+t()*.5:d==4?.95+t()*.55:d==0?.8+t()*.8:.95+t()*.75,t()*6.283,t()])}return e}var Wd=(i,t,e)=>zn({roughness:.95,side:t?je:ji},{vPars:"attribute vec3 aK;varying vec3 vK;varying vec2 vU;",needU:!0,vert:"vK=aK;vU=uv;{vec3 ip=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float w=(.55+uWind*2.6)*(sin(uTime*1.3+ip.x*.06+ip.z*.05)*.6+sin(uTime*2.9+ip.x*.3+position.y)*.25+uWind*.5);transformed.xz+=vec2(.05,.03)*w*min(position.y*position.y,130.)*.09;if(aK.z>.5)transformed.y+=sin(uTime*(3.1+uWind*4.)+position.x*2.+ip.z)*(.035+uWind*.07);}",fPars:"varying vec3 vK;varying vec2 vU;uniform sampler2D uLeaf;",u:{uLeaf:{value:i}},col:"{vec3 c=diffuseColor.rgb;if(vK.z>.5){vec4 l=texture2D(uLeaf,vU);float d=distance(vWP,cameraPosition);if(l.a<mix(.42,.2,smoothstep(20.,160.,d)))discard;float ll=dot(l.rgb,vec3(.3,.6,.1));c*=mix(vec3(ll),l.rgb,.12)*3.3;}else if(vK.x<.5){float bn=texture2D(uNoise,vec2((vWP.x+vWP.z)*1.9,vWP.y*.16)).g,mb=texture2D(uNoise,vWP.xz/2.+vWP.y*.3).r;if(vK.y>1.5){c=mix(vec3(.62,.60,.55),vec3(.75,.74,.70),bn);c*=1.-.82*smoothstep(.60,.68,texture2D(uNoise,vec2((vWP.x+vWP.z)*.35,vWP.y*1.4)).g);c*=.25;}else{c=mix(vec3(.052,.036,.025),vec3(.20,.145,.10),smoothstep(.25,.75,bn));float hg=vWP.y-texture2D(uHgt,huv(vWP.xz)).r;c=mix(c,vec3(.07,.11,.028),smoothstep(3.2,.2,hg+mb*2.4-1.)*.85*smoothstep(.2,.7,texture2D(uWild,huv(vWP.xz)).g));}}else c*=.52*(.8+.4*texture2D(uNoise,vWP.xz/3.).g);c*=vK.y*vK.y*1.05;float sn=smoothstep(88.,132.,vWP.y+18.*texture2D(uBio,huv(vWP.xz)).g)*smoothstep(.15,.6,normalize(vNormal).y*.5+.5);float upn=inverseTransformDirection(normalize(vNormal),viewMatrix).y;sn=max(sn,uSnow*smoothstep(-.1,.75,upn+texture2D(uNoise,vWP.xz/1.3+vWP.y).g*.5-.25));diffuseColor.rgb=mix(c,vec3(.80,.86,.92),clamp(sn,0.,1.)*.82*step(.5,vK.x));}",nrm:t?"normal=normalize(vNormal);":"",emi:"{vec3 vv=normalize(cameraPosition-vWP);float tr=pow(max(dot(-vv,uKey),0.),3.);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*(.04+.15*tr)*step(.5,vK.x)*hpVis(vWP)*vK.y+hpLamp(vWP,.35)*diffuseColor.rgb;}",ao:"reflectedLight.indirectDiffuse*=vK.y*.9;"}),pc=class{constructor(t,e){this.L=t,this.tex=bv(),this.g=new hn,this.q=e;let n=Wd(this.tex,!0),s=Wd(this.tex,!1),r=new Ir({depthPacking:Ch,alphaTest:.4,map:null,side:je});r.onBeforeCompile=o=>{o.uniforms.uLeaf={value:this.tex},o.vertexShader=`attribute vec3 aK;varying vec3 vK;varying vec2 vU2;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vK=aK;vU2=uv;`),o.fragmentShader=`varying vec3 vK;varying vec2 vU2;uniform sampler2D uLeaf;
`+o.fragmentShader.replace("#include <map_fragment>","if(vK.z>.5&&texture2D(uLeaf,vU2).a<.35)discard;")},this.set=t.map((o,l)=>{let a=o.length,c=new Float32Array(a*16),h=new Float32Array(a*3),u=new At,f=new Re,p=new k(0,1,0),m=Ge(88+l);o.forEach((v,M)=>{f.setFromAxisAngle(p,v[4]),u.compose(new k(v[0],v[1],v[2]),f,new k(v[3],v[3]*(.88+v[5]*.28),v[3])).toArray(c,M*16);let _=yn(Hd[l][v[5]*Hd[l].length|0]),S=.82+m()*.36;h.set(_.map(b=>b*S),M*3)});let x=(v,M,_)=>{let S=new Pn(v,M,_);return S.instanceColor=new vn(new Float32Array(_*3),3),S.instanceMatrix.setUsage(ui),S.instanceColor.setUsage(ui),S.frustumCulled=!1,S.receiveShadow=!0,S.castShadow=!0,S.count=0,this.g.add(S),S},g=x(Sv[l](),n,Math.min(a,f.nearMax||2600)),d=x(wv[l](),s,Math.max(1,a));return g.customDepthMaterial=r,{n:a,M:c,K:h,N:g,Fm:d,l:o}}),this.last=new k(1e9,0,0),this.dir=new k}update(t,e){let n=t.position,s=new k;if(t.getWorldDirection(s),!e&&n.distanceTo(this.last)<Math.max(3,n.y*.02)&&s.dot(this.dir)>.9985)return;this.last.copy(n),this.dir.copy(s);let r=this.q.nearR*this.q.nearR,o=this.q.farR*this.q.farR,l=Math.cos(Math.min(1.5,Math.atan(Math.tan(t.fov*Math.PI/360)*Math.hypot(1,t.aspect))+.12));for(let a of this.set){let c=0,h=0,u=a.N.instanceMatrix.count,f=a.M,p=a.N.instanceMatrix.array,m=a.Fm.instanceMatrix.array,x=a.N.instanceColor.array,g=a.Fm.instanceColor.array;for(let d=0;d<a.n;d++){let v=d*16,M=f[v+12]-n.x,_=f[v+13]+4-n.y,S=f[v+14]-n.z,b=M*M+_*_+S*S;if(b>o||b>14400&&M*s.x+_*s.y+S*s.z<l*Math.sqrt(b)-30)continue;let y=b<r&&c<u,w=y?p:m,E=y?x:g,T=y?c++:h++;for(let A=0;A<16;A++)w[T*16+A]=f[v+A];E[T*3]=a.K[d*3],E[T*3+1]=a.K[d*3+1],E[T*3+2]=a.K[d*3+2]}a.N.count=c,a.Fm.count=h;for(let[d,v]of[[a.N,c],[a.Fm,h]])d.visible=v>0,d.instanceMatrix.clearUpdateRanges(),d.instanceMatrix.addUpdateRange(0,v*16),d.instanceColor.clearUpdateRanges(),d.instanceColor.addUpdateRange(0,v*3),d.instanceMatrix.needsUpdate=d.instanceColor.needsUpdate=!0}}};function Xd(){let i=Ge(555),t=[];for(let l=0;l<6e4&&t.length<2600;l++){let a=Ue+i()*3200,c=De+i()*1920,h=Le(a,c);if(K.sd[h]<1||K.occ[h]||K.st[h]||K.cityD[h]<8||we(K.rd,a,c)<2.5)continue;let u=K.slope[h],f=K.h[h];i()<Ye(.35,.9,u)*.7+(K.sd[h]<7?.1:0)+.012&&t.push([a,f,c,.5+i()*i()*3.4*(u>.4?1.2:.7),i()*6.28,i()])}let e=new Fs(1,1),n=e.attributes.position;for(let l=0;l<n.count;l++){let a=n.getX(l),c=n.getY(l),h=n.getZ(l),u=1+Bn(a*1.4+3,c*1.4+h)*.55+Bn(a*3.7,h*3.7+c)*.2;n.setXYZ(l,a*u,c*u*.72,h*u)}e.computeVertexNormals();let s=new Pn(e,zn({roughness:.92},{col:"diffuseColor.rgb*=(.5+.95*texture2D(uNoise,vWP.xz/6.+vWP.y*.2).r)*(.75+.5*texture2D(uNoise,vWP.xy/2.3).g);float sq=max(smoothstep(95.,135.,vWP.y),uSnow)*smoothstep(.2,.7,(inverseTransformDirection(normalize(vNormal),viewMatrix)).y);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8,.86,.92),sq);",ao:"reflectedLight.indirectDiffuse*=.8;"}),t.length),r=new At,o=new be;return t.forEach((l,a)=>{r.compose(new k(l[0],l[1]-l[3]*.42,l[2]),new Re().setFromEuler(new wn(l[5]*.6,l[4],l[5]*.4)),new k(l[3],l[3]*(.7+l[5]*.6),l[3]*(.8+l[5]*.5))),s.setMatrixAt(a,r),o.set(K.sandB[Le(l[0],l[2])]>120?"#a86f48":["#8b857b","#7c776f","#948b7d"][l[5]*3|0]),s.setColorAt(a,o)}),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,s}function Yd(i,t){let e=new Mi,n=[],s=[],r=[];for(let u=0;u<5;u++){let f=u*1.257,p=Math.cos(f),m=Math.sin(f),x=[p*.16,m*.16],g=.045,d=[p*.17,m*.17],v=.55+.2*(u%3);n.push(x[0]-m*g,0,x[1]+p*g,x[0]+m*g,0,x[1]-p*g,x[0]+d[0],v,x[1]+d[1]);for(let M=0;M<3;M++)s.push(p*.25,1,m*.25),r.push(M==2?1:0)}e.setAttribute("position",new kt(n,3)),e.setAttribute("normal",new kt(s,3)),e.setAttribute("aT",new kt(r,1));let o=new Float32Array(i*3),l=Ge(99);for(let u=0;u<i*3;u++)o[u]=l();e.setAttribute("aO",new vn(o,3)),e.instanceCount=i;let a={uG:{value:new k},uGR:{value:t}},c=zn({roughness:.95,side:je},{needU:!0,u:a,vPars:"attribute vec3 aO;attribute float aT;uniform vec3 uG;uniform float uGR;varying float vT;varying vec3 vC;",vert:`{vec2 w=mod(aO.xy*uGR-uG.xz,uGR)-uGR*.5+uG.xz;vec2 q=huv(w);vec2 hf=texture2D(uHgt,q).rg;vec4 nt=texture2D(uNrm,q),bi=texture2D(uBio,q);float ed=(nt.a*255.-20.)/20.;vec2 nn=(nt.xy*255.-128.)/127.;float sl=dot(nn,nn);float far=length(w-uG.xz)/(uGR*.5);float n=texture2D(uNoise,w/47.+.3).r;
  float ok=step(1.6,ed)*step(1.9,hf.r)*step(sl,.24)*step(bi.b,.5)*step(hf.r+bi.g*34.,88.)*step(aO.z,.55+n*.7-bi.r*.45);float s=(.55+aO.z*.8)*ok*(1.-smoothstep(.72,1.,far));float a=aO.z*40.;mat2 r=mat2(cos(a),-sin(a),sin(a),cos(a));transformed.xz=r*transformed.xz;transformed*=s;transformed.xz+=vec2(.8,.4)*sin(uTime*1.7+w.x*.35+w.y*.2)*(.12+uWind*.3)*aT*s;transformed.y*=1.-uSnow*.62;transformed+=vec3(w.x,hf.r-.04,w.y);if(ok<.5)transformed.y=-50.;vT=aT;vec3 gc=mix(vec3(.075,.12,.024),vec3(.20,.22,.045),smoothstep(.3,.7,n+aO.z*.25-.1));vC=mix(gc,vec3(.42,.29,.09),bi.r);vC=mix(vC,vec3(.7,.76,.83),uSnow*.8);}`,vNrm:"objectNormal=normalize(objectNormal);",fPars:"varying float vT;varying vec3 vC;",col:"diffuseColor.rgb=vC*(.45+.95*vT);",nrm:"normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);",emi:"{vec3 vv=normalize(cameraPosition-vWP);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*(.03+.22*pow(max(dot(-vv,uKey),0.),3.))*vT*hpVis(vWP);}"}),h=new Pe(e,c);return h.frustumCulled=!1,h.receiveShadow=!0,{mesh:h,u:a}}function Zd(i,t,e,n){let s=Ge(31337),r=(z,L)=>Ve(z,L),o=(z,L,O,X,J,tt,W,Q,B=6,Y=2.4)=>{if(!i.free(z,L,O,X,tt,2))return!1;i.mark(z,L,O+3,X+3,tt);let Z=Math.min(r(z-O/2,L-X/2),r(z+O/2,L+X/2),r(z-O/2,L+X/2),r(z+O/2,L-X/2)),at=Math.max(r(z,L),Z);return at-Z>4?!1:(i.box(z,Z-1.5,L,O+.5,at-Z+1.6,X+.5,"#8b8376",0,tt),i.box(z,at+.05,L,O,J,X,W,B,tt),i.roof(z,at+J,L,O+1.1,Y,X+1.1,Q,tt,0),at)},l=(z,L,O,X)=>{for(let J of n.roads)if(J.name.includes(z)){let tt=0;for(let W=6;W<J.line.length-6;W+=L){let Q=J.line[W],B=tt++&1?1:-1,Y=J.w/2+O;X(Q[0]-Q[4]*Y*B,Q[2]+Q[3]*Y*B,Math.atan2(Q[4],Q[3])+(s()-.5)*.12,B)}}},a=["#6b4a30","#7b5738","#5a4030","#8a6a48"],c=["#4a3b33","#5b4a40","#3f4a4e","#6b3a2c"];l("roads-hollow",5,9,(z,L,O)=>{let X=8+s()*4,J=o(z,L,X,7+s()*2,3.2+s()*2.6,O,a[s()*4|0],c[s()*4|0],6,4.2);J&&t.box(z+X*.25,J+3,L,1,5.4,1,"#8d857a",O,.95)});for(let z=0;z<70;z++){let L=-1100+s()*200,O=-150+s()*130,X=r(L,O);K.slope[Le(L,O)]<.3&&o(L,O,7+s()*4,6+s()*3,3.2+s()*2.4,s()*3.1,a[s()*4|0],c[s()*4|0],6,4)}{let O=r(-1066,-142);i.box(-1066,O-1,-142,26,8,13,"#7a5b3e",7,.1),i.roof(-1066,O+7,-142,28,4,15,"#5b5148",.1);for(let X=0;X<14;X++)for(let J=0;J<4-X%3;J++)t.beam([-1048+X*1.1,r(-1046,-138)+.5+J*.8,-145],[-1048+X*1.1,r(-1046,-138)+.5+J*.8,-137],.75,.75,"#8a6238",.95)}{let z=[-1e3,-78],L=[-905,150],O=9,X=[];for(let Y=0;Y<=O;Y++){let Z=Y/O,at=Ut(z[0],L[0],Z),xt=Ut(z[1],L[1],Z);X.push([at,r(at,xt)+9.5,xt])}let J=Math.atan2(L[1]-z[1],L[0]-z[0]);X.forEach((Y,Z)=>{t.cyl(Y[0],Y[1]-11,Y[2],.42,.3,11,"#4f5a60",8,.5,.5),t.box(Y[0],Y[1]-.2,Y[2],.4,.35,6,"#4f5a60",J,.5,.5)});let tt=(Y,Z)=>{let at=X[Y],xt=X[Y+1];return[Ut(at[0],xt[0],Z),Ut(at[1],xt[1],Z)-Math.sin(Z*Math.PI)*1.6,Ut(at[2],xt[2],Z)]},W=-Math.sin(J)*2.7,Q=Math.cos(J)*2.7;for(let Y of[-1,1])for(let Z=0;Z<O;Z++)for(let at=0;at<5;at++){let xt=tt(Z,at/5),wt=tt(Z,(at+1)/5);t.beam([xt[0]+W*Y,xt[1],xt[2]+Q*Y],[wt[0]+W*Y,wt[1],wt[2]+Q*Y],.07,.07,"#22282b",.5,.5),at%2==0&&(t.box(xt[0]+W*Y,xt[1]-2.4,xt[2]+Q*Y,.08,2.4,.08,"#333",J),t.box(xt[0]+W*Y,xt[1]-2.8,xt[2]+Q*Y,.55,.12,2.1,"#d7482b",J,.5),t.box(xt[0]+W*Y-.3*Math.cos(J),xt[1]-2.7,xt[2]+Q*Y-.3*Math.sin(J),.1,.9,2.1,"#d7482b",J,.5))}o(z[0]-3,z[1]-9,11,8,5,J,"#7b5738","#4a3b33",7,3);let B=r(L[0]+6,L[1]+8);i.box(L[0]+6,B-2,L[1]+8,12,7,9,"#8a6a48",6,J),i.roof(L[0]+6,B+5,L[1]+8,14,3.6,11,"#3f4a4e",J)}let h=["#e6d3b0","#d9b48a","#e9e1cf","#cfa27a","#c9d6d2","#e2c0a4"],u=["#b5653f","#a5573a","#bf7a4c","#96523a"];l("roads-village",4,7.5,(z,L,O)=>{o(z,L,6.5+s()*3.5,6+s()*2.4,3.2+s()*3.4,O,h[s()*6|0],u[s()*4|0],6,1.7)});for(let z=0;z<90;z++){let L=s()*6.28,O=30+s()*85;o(-42+Math.cos(L)*O,288+Math.sin(L)*O*.9,6+s()*4,6+s()*2,3+s()*3,s()*3.1,h[s()*6|0],u[s()*4|0],6,1.6)}{let O=r(-42,386)-.6,X="#c68f5d",J=21;for(let[it,mt,St,Wt]of[[0,-J,2*J,2.6],[0,J,2*J,2.6],[-J,0,2.6,2*J],[J,0,2.6,2*J]]){t.box(-42+it,O,386+mt,St,8.4,Wt,X,0,.95);let ae=Math.round(Math.max(St,Wt)/2.2);for(let le=0;le<ae;le++)t.box(-42+it+(St>Wt?(le+.5)/ae*St-St/2:0),O+8.4,386+mt+(Wt>St?(le+.5)/ae*Wt-Wt/2:0),St>Wt?1.2:2.6,1.2,Wt>St?1.2:2.6,X,0,.95)}for(let it of[-J,J])for(let mt of[-J,J]){t.cyl(-42+it,O,386+mt,4.4,3.9,12,X,16,.95);for(let St=0;St<8;St++){let Wt=St/8*6.283;t.cyl(-42+it+Math.cos(Wt)*3.2,O+12,386+mt+Math.sin(Wt)*3.2,.24,.24,2.6,"#e3cba0",6,.9)}t.geo(new _n(4,18,10,0,6.3,0,1.57),new At().makeTranslation(-42+it,O+14.5,386+mt),"#eadcbc",.75),t.cyl(-42+it,O+18.3,386+mt,.22,.02,1.8,"#d8a83e",8,.3,.9)}i.box(-42,O+.6,386,17,9,13,"#d8a874",6);for(let it=0;it<5;it++)t.geo(new _n(it==0?4.4:2,20,12,0,6.3,0,1.57),new At().makeTranslation(-42+[0,-6,6,-6,6][it],O+9.6,386+[0,-4.4,-4.4,4.4,4.4][it]),"#f0e6cf",.6);t.cyl(-42,O+14,386,.25,.02,2.4,"#d8a83e",8,.3,.9),i.mark(-42,386,52,52);let tt=-108,W=300,Q=r(tt,W);for(let it=0;it<7;it++){let mt=26-it*3.1;for(let[St,Wt,ae,le]of[[0,-mt/2,mt,1.6],[0,mt/2,mt,1.6],[-mt/2,0,1.6,mt],[mt/2,0,1.6,mt]])t.box(tt+St,Q-1,W+Wt,ae,1+(6-it)*.62+.4,le,it%2?"#c99a68":"#b98a58",0,.95)}t.box(tt,Q+.05,W,5.4,.4,5.4,"#1f5a5e",0,.08),i.mark(tt,W,30,30);let B=22,Y=262,Z=r(B,Y)+17.5,at=new Mn;for(let it of[-1.3,1.3]){for(let mt=0;mt<32;mt++){let St=mt/32*6.2832,Wt=(mt+1)/32*6.2832;at.beam([Math.cos(St)*15,Math.sin(St)*15,it],[Math.cos(Wt)*15,Math.sin(Wt)*15,it],.28,.28,mt%2?"#e8b13a":"#d7482b",.4,.2,1.6)}for(let mt=0;mt<16;mt++){let St=mt/16*6.2832;at.beam([0,0,it],[Math.cos(St)*15,Math.sin(St)*15,it],.13,.13,"#f3eee2",.4,.3,.5)}}at.geo(new pn(1.1,1.1,3.6,16).rotateX(Math.PI/2),new At,"#d7482b",.4,.2);let xt=at.mesh();xt.position.set(B,Z,Y),xt.rotation.y=.5;let wt=new Mn,ie=["#d7482b","#e8b13a","#2f8f9d","#7a4fa3"];for(let it=0;it<16;it++);for(let it of[-2.6,2.6])for(let mt of[-7,7]){let St=Math.cos(.5),Wt=Math.sin(.5);t.beam([B+mt*St+it*Wt,Z-18,Y-mt*Wt+it*St],[B+it*Wt,Z,Y+it*St],.5,.5,"#f3eee2",.5,.3)}let Kt=new Pn(new pn(1,.8,1.7,8),zn({roughness:.5}),16),Gt=new be;for(let it=0;it<16;it++)Kt.setColorAt(it,Gt.set(ie[it%4]));Kt.castShadow=!0,Kt.frustumCulled=!1;let Tt=new At;n.add(it=>{xt.rotation.z=it*.12;for(let mt=0;mt<16;mt++){let St=it*.12+mt/16*6.2832,Wt=Math.cos(St)*15;Tt.makeTranslation(B+Wt*Math.cos(.5),Z+Math.sin(St)*15-1.4,Y-Wt*Math.sin(.5)),Kt.setMatrixAt(mt,Tt)}Kt.instanceMatrix.needsUpdate=!0}),n.scene.add(xt,Kt),i.mark(B,Y,34,18);for(let it=0;it<14;it++){let mt=it/14*6.28,St=2+Math.cos(mt)*22,Wt=282+Math.sin(mt)*13;i.free(St,Wt,5,5,0,2)&&f(St,Wt,4.6,ie[it%4])}for(let it=0;it<1;it++){let Wt=r(-44,302);n.big.push([-44,Wt,302])}}function f(z,L,O,X,J=2.4){let tt=r(z,L);for(let B of[-1,1])for(let Y of[-1,1])t.cyl(z+B*O*.45,tt,L+Y*O*.45,.08,.08,J,"#ddd",5);let W=[z,tt+J+O*.42,L],Q=[[z-O/2,tt+J,L-O/2],[z+O/2,tt+J,L-O/2],[z+O/2,tt+J,L+O/2],[z-O/2,tt+J,L+O/2]];for(let B=0;B<4;B++)t.tri(Q[(B+1)%4],Q[B],W,B%2?X:"#f4eee0",.9,0,.35)}l("roads-amberveld",14,14,(z,L,O)=>{if(s()<.55){let X=r(z,L);if(!i.free(z,L,8,8,0,2.5))return;i.mark(z,L,11,11),t.cyl(z,X-.6,L,3.4,3.3,3.4,"#cda77a",14,.95),t.cyl(z,X+2.7,L,4.7,.2,3.5,"#a88a52",14,1)}});let p=(z,L,O,X)=>{let J=r(z,L);t.cyl(z,J-3,L,5.6*O,5.2*O,4.2,"#cfc8b8",20,.9);for(let W=0;W<6;W++)t.cyl(z,J+1.2+W*4.2*O,L,(3.1-W*.24)*O,(2.86-W*.24)*O,4.2*O,W%2?X:"#f3efe6",22,.6);let tt=J+1.2+25.2*O;t.cyl(z,tt,L,2.7*O,2.7*O,.5,"#3a3f42",20,.5,.5),t.cyl(z,tt+.5,L,1.25*O,1.25*O,2.4*O,"#fff1c2",14,.2,0,3.4),t.cyl(z,tt+.5+2.4*O,L,1.8*O,.1,1.7*O,X,16,.5),o(z+13,L+6,10,7,4,.3,"#efe9dc",X=="#c23b2c"?"#9c4a34":"#3c5a73",6,2.6),n.beams.push([z,tt+1.7*O,L]),i.mark(z,L,14,14)};p(-1826,-60,1.15,"#c23b2c"),p(-770,548,1.05,"#2f5f86");{let[z,L]=[-1590,64],O=r(z,L),X=-34;t.box(z,O-1,L,26,2.4,15,"#22262b",0,.7);for(let Q of[-12,12])for(let B of[-6.5,6.5])t.box(z+Q,O,L+B,.9,14,.9,"#2e343a",0,.4,.7);t.box(z,O+14,L,28,1.1,16,"#2e343a",0,.4,.7),i.box(z,O+2.5,L+6.8,20,9.5,.5,"#111",9);for(let Q of[-12.8,12.8])i.box(z+Q,O+2,L-6.9,2,9.4,.5,"#111",8);for(let Q=0;Q<9;Q++)t.box(z-12+Q*3,O+13.4,L-7,.7,.6,.7,["#ff2e88","#35d0d8","#ffd23f"][Q%3],0,.3,0,9);for(let Q=0;Q<30;Q++){let B=z-48+s()*96,Y=L-20-s()*34;i.free(B,Y,5,5,0,2.5)&&(i.mark(B,Y,5,5),f(B,Y,4+s()*2.4,["#ff5a3c","#35a7b0","#e8b13a","#8f4fb3"][s()*4|0]))}n.search.push([z-13,O+14,L],[z+13,O+14,L],[z,O+14,L+6]);for(let Q=0;Q<9;Q++){let B=z-150+s()*360,Y=L-250+s()*230,Z=58+s()*70,at=.85+s()*.5,xt=new Mn,wt=[["#e0452f","#f4e9cf"],["#2f8f9d","#f2c14e"],["#7a4fa3","#f08a4b"],["#e8b13a","#d7482b"],["#3c6fb0","#f4e9cf"]][Q%5],ie=new _n(9,24,18),Kt=ie.attributes.position;for(let mt=0;mt<Kt.count;mt++){let St=Kt.getY(mt);if(St<0){let Wt=1-Math.pow(-St/9,1.6)*.72;Kt.setXYZ(mt,Kt.getX(mt)*Wt,St*1.32,Kt.getZ(mt)*Wt)}}ie.computeVertexNormals();let Gt=ie.toNonIndexed(),Tt=Gt.attributes.position;for(let mt=0;mt<Tt.count;mt+=3){let St=Tt.getX(mt)+Tt.getX(mt+1)+Tt.getX(mt+2),Wt=Tt.getZ(mt)+Tt.getZ(mt+1)+Tt.getZ(mt+2),ae=Math.floor((Math.atan2(Wt,St)/6.2832+1)*12)%2,le=Math.abs(Tt.getY(mt))<1.6,Ze=yn(le?wt[1]:wt[ae]);for(let qe=0;qe<3;qe++)xt.p.push(Tt.getX(mt+qe),Tt.getY(mt+qe),Tt.getZ(mt+qe)),xt.n.push(Gt.attributes.normal.getX(mt+qe),Gt.attributes.normal.getY(mt+qe),Gt.attributes.normal.getZ(mt+qe)),xt.c.push(...Ze),xt.s.push(.7,0,.55)}xt.box(0,-17.5,0,2.4,1.9,2.4,"#7a5636",0,.95);for(let mt of[-1,1])for(let St of[-1,1])xt.beam([mt*1.1,-15.6,St*1.1],[mt*2,-11.6,St*2],.07,.07,"#333");let it=xt.mesh();it.scale.setScalar(at),it.position.set(B,Z,Y),n.scene.add(it),n.add(mt=>{it.position.x=B+Math.sin(mt*.03+Q)*18,it.position.y=Z+Math.sin(mt*.16+Q*2)*3,it.rotation.y=mt*.02+Q})}let[J,tt]=Di(235,345),W=r(J+10,tt-14);t.beam([J+4,W-.6,tt-14],[J+22,W+4.4,tt-14],8,.5,"#e8b13a",.7);for(let Q of[10,16,21])t.box(J+Q,W-1,tt-14,.5,1+Q*.24,7,"#51565a")}for(let[z,L,O]of[[600,-420,1],[665,-468,1.1],[540,-440,.95],[735,-500,1.05],[470,-480,1],[395,-545,.95]]){let X=r(z,L);if(K.sd[Le(z,L)]<8)continue;t.cyl(z,X-3,L,2*O,1.05*O,47*O,"#eceeec",16,.45),t.box(z,X+43.5*O,L+1,2.4*O,2.4*O,6*O,"#eceeec",0,.45),t.box(z,X+46*O,L+2,.4,.5,.4,"#f22",0,.5,0,6);let J=new Mn;J.geo(new _n(1.5*O,12,10),new At,"#eceeec",.45);for(let B=0;B<3;B++){let Y=B*2.0944,Z=new At().makeRotationZ(Y).multiply(new At().makeTranslation(0,12*O,0)).multiply(new At().makeScale(1,1,1)),at=new pn(.18*O,.95*O,24*O,6);at.scale(1,1,.28),J.geo(at,Z,"#f4f5f3",.4)}let tt=J.mesh();tt.position.set(z,X+44.7*O,L-2.8*O);let W=.9+s()*.3,Q=s()*6;n.scene.add(tt),n.add(B=>tt.rotation.z=B*W+Q),i.mark(z,L,8,8)}{let z=870,L=-470,O=-1;for(let X=-520;X<-430;X+=4)for(let J=790;J<920;J+=4)Ve(J,X)>O&&we(K.rd,J,X)>6&&(O=Ve(J,X),z=J,L=X);d(z,O-1,L,34,2.4,["#d7482b","#eee"]),t.box(z+8,O-3,L,7,6,6,"#c9c4b8",0,.9)}for(let z of["East Hills Mountain Loop","East Hills Valley","Coast Road East","Summit service"])l(z,13,11,(L,O,X)=>{s()<.7&&K.slope[Le(L,O)]<.42&&o(L,O,10+s()*6,7+s()*4,4+s()*4,X,["#efe7d8","#dccbb0","#c9d0d0","#e6d9c4"][s()*4|0],["#8a4a36","#4f565b","#6b5a4a"][s()*3|0],s()<.4?3:6,2.2)});for(let z of["roads-northwood","Ranger Valley"])l(z,15,11,(L,O,X)=>{s()<.6&&K.slope[Le(L,O)]<.4&&o(L,O,9+s()*3,7,3.6+s()*2,X,a[s()*4|0],c[s()*4|0],6,3.8)});for(let z of["Lighthouse Lap"])l(z,8,10,(L,O,X)=>o(L,O,8+s()*4,7,3.5+s()*3,X,["#f0ebdf","#dfe7e8","#f1dfc6"][s()*3|0],["#3c5a73","#b5653f","#5c6468"][s()*3|0],6,2.2));l("Southport Docks Loop",11,17,(z,L,O)=>{let X=24+s()*14,J=15+s()*6;if(i.free(z,L,X,J,O,2)){i.mark(z,L,X+3,J+3,O);let tt=r(z,L);i.box(z,tt-3,L,X,11+s()*3,J,["#8b9aa0","#b06a4a","#a9a79c","#5f7f8c"][s()*4|0],7,O)}});let m=[],x=["#b8432f","#2f6f8f","#d08a2e","#3f7d56","#8a8f92","#6a3f6b","#c9c2b0"];for(let z=0;z<460;z++){let L=205+s()*260,O=570+s()*150,X=.12;if(!i.free(L,O,13,3.4,X,2.4))continue;i.mark(L,O,12.6,2.4,X);let J=r(L,O);if(K.slope[Le(L,O)]>.28)continue;let tt=1+s()*4|0;for(let W=0;W<tt;W++)m.push([L,J+.02+W*2.62,O,X,x[s()*7|0]])}let g=(z,L,O)=>{let X=Math.max(3,r(z,L)),J=Math.cos(O),tt=Math.sin(O),W=(Z,at,xt)=>[z+Z*J-xt*tt,X+at,L+Z*tt+xt*J],Q="#e2a52b";for(let Z of[-9,9])for(let at of[-7,7])t.beam(W(Z,-6,at),W(Z,30,at),1.3,1.3,Q,.55,.2);for(let Z of[-7,7])t.beam(W(-9,12,Z),W(9,12,Z),1,1.3,Q,.55,.2).beam(W(-24,31,Z*.4),W(44,31,Z*.4),1.2,1.7,Q,.55,.2);for(let Z of[-9,9])t.beam(W(Z,30,-7),W(Z,30,7),1.2,1.3,Q,.55,.2);t.beam(W(-9,30,0),W(-3,46,0),1.1,1.1,Q,.55,.2),t.beam(W(-3,46,0),W(42,32,0),.35,.35,"#777",.5,.5),t.beam(W(-3,46,0),W(-23,32,0),.35,.35,"#777",.5,.5),t.beam(W(26,30,0),W(26,16,0),.2,.2,"#333"),t.box(...W(26,13,0),12,2.4,2.4,"#2f6f8f",O,.6);let B=W(8,27,3);t.box(B[0],B[1],B[2],3,2.6,3,"#e8e4da",O,.4);let Y=W(-3,46.5,0);t.box(...Y,.7,.7,.7,"#f22",0,.5,0,6)};{let z=[];for(let L=230;L<440;L+=1){let O=520;for(;O<620&&we(K.sd,L,O)<4;)O+=1;z.push([L,O])}for(let L of[20,75,130]){let O=z[L];O&&O[1]<615&&g(O[0],O[1]+6,-1.5708)}}d(824,4.1,350,118,17,["#d9402a","#f1ede4"],!0),i.mark(824,350,34,34);{for(let X of[-3.6,3.6])t.cyl(618+X,4.3,371,.42,.36,6.4,"#d9402a",12,.5);t.box(618,4.3+5.9,371,11,.8,1,"#d9402a",0,.5),t.box(618,4.3+4.4,371,8.6,.55,.6,"#d9402a",0,.5),t.box(618,4.3+6.7,371,12,.5,1.4,"#2b2b2e",0,.6),t.box(618,4.3-.1,385,16,1.2,12,"#9b958a"),i.box(618,4.3+1.1,385,11,4.4,8,"#b5442f",6),i.roof(618,4.3+5.5,385,16,4.6,13,"#3c4a4c"),n.big.push([600,4.3,372],[634,4.3,394],[604,4.3,396],[634,4.3,370])}function d(z,L,O,X,J,tt,W){let Q=Y=>W?J*Math.pow(1-Y,1.9)+1.1:Ut(J,.5,Y),B=W?17:9;for(let Y=0;Y<B;Y++){let Z=Math.pow(Y/B,.86),at=Math.pow((Y+1)/B,.86),xt=Q(Z),wt=Q(at),ie=L+X*Z,Kt=L+X*at,Gt=tt[(Y/(W?2:1)|0)%2],Tt=W?Ut(1.25,.4,Z):.22;for(let[it,mt]of[[-1,-1],[1,-1],[1,1],[-1,1]]){t.beam([z+it*xt/2,ie,O+mt*xt/2],[z+it*wt/2,Kt,O+mt*wt/2],Tt,Tt,Gt,.5,.15,W?.12:0);let[St,Wt]=[-mt,it];t.beam([z+it*xt/2,ie,O+mt*xt/2],[z+St*wt/2,Kt,O+Wt*wt/2],Tt*.5,Tt*.5,Gt,.5,.15,W?.12:0),t.beam([z+St*xt/2,ie,O+Wt*xt/2],[z+it*wt/2,Kt,O+mt*wt/2],Tt*.5,Tt*.5,Gt,.5,.15,W?.12:0),t.beam([z+it*wt/2,Kt,O+mt*wt/2],[z+St*wt/2,Kt,O+Wt*wt/2],Tt*.6,Tt*.6,Gt,.5,.15,W?.12:0)}}if(W){for(let[Y,Z,at]of[[.34,1.9,1.6],[.66,2.2,1.6]]){let xt=Q(Y)*Z;t.box(z,L+X*Y,O,xt,3.6,xt,"#f1ede4",0,.4),t.box(z,L+X*Y+1,O,xt+.3,1.3,xt+.3,"#ffd9a0",0,.2,0,at*2)}t.box(z,L,O,15,6,15,"#d8d4c8",0,.8)}t.cyl(z,L+X,O,.35,.06,X*.16,"#eee",6,.4,.5),e.mast.push([z,L+X*1.16,O,.3])}{t.box(-108,2.1,68,9,.5,64,"#8a6a48",0,.95);for(let L=0;L<9;L++)for(let O of[-3.8,3.8])t.cyl(-108+O,-8,40+L*7.4,.34,.34,10.2,"#5b4532",8,.95);for(let L of[-4.4,4.4])t.beam([-108+L,3.6,38],[-108+L,3.6,99],.12,.12,"#cfc6b4");i.box(-108,2.6,93,8,4.4,9,"#e4dccb",6),i.roof(-108,7,93,10,3,11,"#3c5a73",Math.PI/2);for(let[L,O,X,J]of[[205,8,5,1],[-20,62,0,1]])for(let tt=0;tt<X;tt++)t.box(L+tt*0+18,1.1,O+tt*11,34,.4,2.4,"#a88f70",0,.95)}let v=(z,L,O,X,J)=>{let tt=new Mn,W=9,Q=Y=>L/2*(Y<.55?1:Math.sqrt(Math.max(0,1-Math.pow((Y-.55)/.45,2.1)))),B=(Y,Z,at)=>{let xt=Y/W;return[(xt-.5)*z,at+(xt>.6?(xt-.6)*O*.8:0),Z*Q(xt)*(at>O*.5?1:.72)]};for(let Y=0;Y<W;Y++)for(let Z of[-1,1])tt.quad(B(Y,Z,-.6),B(Y+1,Z,-.6),B(Y+1,Z,O),B(Y,Z,O),X,.4,.1),tt.quad(B(Y,0,O),B(Y+1,0,O),B(Y+1,Z,O),B(Y,Z,O),J,.8);return tt.quad([-z/2,-.6,-L*.36],[-z/2,-.6,L*.36],[-z/2,O,L/2],[-z/2,O,-L/2],X,.5),tt},M=v(13,3.8,1.5,"#f4f3ee","#b98f5e");M.box(-.8,1.5,0,5.4,1.3,2.8,"#f4f3ee",0,.3),M.box(-.6,1.9,0,5.6,.55,2.9,"#1b2a33",0,.1),M.box(-1.4,2.8,0,3,.18,2.8,"#f4f3ee",0,.3);let _=v(10.5,3,1.2,"#e9eef0","#a97b4c");_.cyl(.6,1.2,0,.1,.06,13,"#d9d9d9",8,.4,.7),_.tri([.4,2.4,0],[-4.6,2.4,.7],[.5,13.6,0],"#fbf8ee",.9,0,.1).tri([.9,2,0],[5,1.8,.4],[.7,12.6,0],"#f0e3c4",.9,0,.1);let S=v(46,12,4.6,"#23506b","#c9c4b8");S.box(-3,4.6,0,31,3.2,9.6,"#f2efe6",0,.5),S.box(-3,5.7,0,31.2,1,9.8,"#ffe2ad",0,.2,0,1.7),S.box(-4,7.8,0,25,2.8,8.4,"#f2efe6",0,.5),S.box(-4,8.7,0,25.2,.9,8.6,"#ffe2ad",0,.2,0,1.7),S.box(6,10.6,0,6,2.6,7,"#f2efe6",0,.5),S.cyl(-8,10.6,0,1.7,1.5,4.4,"#d7482b",14,.5);let b=v(132,22,9,"#7c2b22","#6b6a66");b.box(-52,9,0,12,17,19,"#efece2",0,.6),b.box(-46,22,0,2.5,2.4,20,"#ffe2ad",0,.2,0,1.4),b.cyl(-60,9,0,2.4,2,19,"#23506b",14,.5);for(let z=0;z<8;z++)for(let L=0;L<7;L++){let O=2+s()*4|0;for(let X=0;X<O;X++)b.box(-38+z*12.6,9.1+X*2.62,-9+L*2.9,12,2.55,2.5,x[s()*7|0],0,.7)}let y=[],w=(z,L)=>{let O=new Pn(z.geometry(),Yo(),L.length);O.castShadow=!0,O.frustumCulled=!1,n.scene.add(O),y.push({m:O,list:L})},E=(z,L)=>we(K.sd,z,L)<-9,T=[];for(let z=0;z<260&&T.length<46;z++){let[L,O,X]=[[222,10,34],[-690,650,60],[-505,585,40],[20,100,60],[545,250,40]][z%5],J=L+(s()-.5)*X*2,tt=O+(s()-.5)*X*2;we(K.sd,J,tt)<-6&&we(K.sd,J,tt)>-40&&we(K.rd,J,tt)>7&&!T.some(W=>Math.hypot(W.x-J,W.z-tt)<9)&&T.push({x:J,z:tt,a:s()*6.28,v:0})}w(M,T.filter((z,L)=>L%2));let A=T.filter((z,L)=>!(L%2)),C=(z,L,O,X,J,tt)=>({cx:z,cz:L,rx:O,rz:X,v:J,ph:tt});w(_,[...A,C(-820,380,150,40,.012,0),C(80,820,260,60,.008,2),C(1080,-100,60,240,.01,1),C(-500,760,260,60,.009,4),C(-1500,320,250,60,.008,3),C(-620,-560,130,60,.011,2),C(300,-900,380,70,.007,1),C(-200,560,120,40,.013,5)]),w(S,[C(-180,480,170,55,-.02,.8),C(-1050,480,300,90,.012,3)]),w(b,[{x:352,z:530.5+8,a:0,v:0,fix:1},{x:1090,z:330,a:1.9,v:0},{x:-1250,z:-560,a:.4,v:0}]);let P=new At,N=new wn,F=new Re,H=new k(1,1,1),q=z=>{for(let{m:L,list:O}of y)O.forEach((X,J)=>{let tt=X.x,W=X.z,Q=X.a;if(X.rx){let B=X.ph+z*X.v;tt=X.cx+Math.cos(B)*X.rx,W=X.cz+Math.sin(B)*X.rz,Q=Math.atan2(Math.cos(B)*X.rz*X.v,-Math.sin(B)*X.rx*X.v)}N.set(Math.sin(z*.9+J*2)*.03,-Q,Math.sin(z*.7+J)*.018),P.compose(new k(tt,Math.sin(z*.8+J*1.7)*.12,W),F.setFromEuler(N),H),L.setMatrixAt(J,P)}),L.instanceMatrix.needsUpdate=!0};n.add(q);{let z=new Pn(new rn(12.1,2.55,2.44).translate(0,1.3,0),zn({roughness:.7},{col:"diffuseColor.rgb*=(.82+.3*texture2D(uNoise,vWP.xy/5.).r)*(.8+.25*step(.5,fract((vWP.x+vWP.z*.2)*2.2)));",emi:"totalEmissiveRadiance+=hpLamp(vWP,.5)*diffuseColor.rgb;"}),m.length),L=new be;m.forEach((O,X)=>{P.compose(new k(O[0],O[1],O[2]),F.setFromAxisAngle(new k(0,1,0),-O[3]),H),z.setMatrixAt(X,P),z.setColorAt(X,L.set(O[4]))}),z.castShadow=z.receiveShadow=!0,z.frustumCulled=!1,n.scene.add(z)}}function mc(i,t){let e=new Mn,n="#ffffff",s="#070b0e",r="#0c0e10",o=i?1:0,l=(M,_)=>{for(let S=0;S<M.length-1;S++)if(_<=M[S+1][0]){let b=M[Math.max(0,S-1)],y=M[S],w=M[S+1],E=M[Math.min(M.length-1,S+2)],T=w[0]-y[0]||1,A=qt((_-y[0])/T,0,1),C=S?(w[1]-b[1])/(w[0]-b[0])*T:w[1]-y[1],P=S<M.length-2?(E[1]-y[1])/(E[0]-y[0])*T:w[1]-y[1],N=A*A,F=N*A;return(2*F-3*N+1)*y[1]+(F-2*N+A)*C+(-2*F+3*N)*w[1]+(F-N)*P}return M[M.length-1][1]},a=o?-2.24:-2.18,c=o?2.26:2.2,h=o?[[-2.24,.86],[-2.05,.97],[-1.5,.98],[-.6,.9],[.6,.86],[1.3,.8],[1.9,.66],[2.26,.5]]:[[-2.18,.92],[-2,1.02],[-1.4,1.04],[0,.98],[.9,.96],[1.6,.88],[2.05,.74],[2.2,.6]],u=o?[[-2.24,.8],[-1.9,.95],[-1.3,1],[-.3,.93],[.6,.93],[1.35,.97],[1.9,.9],[2.26,.66]]:[[-2.18,.78],[-1.9,.88],[-1.2,.92],[0,.91],[1.2,.91],[1.8,.86],[2.2,.66]],f=o?[[-2.24,.36],[-1.95,.25],[1.9,.2],[2.26,.28]]:[[-2.18,.44],[-1.9,.28],[1.9,.26],[2.2,.36]],p=(M,_,S,b)=>{let y=[],w=[];for(let N=0;N<=M;N++)for(let F=0;F<=_;F++)y.push(...S(N/M,F/_));for(let N=0;N<M;N++)for(let F=0;F<_;F++){let H=N*(_+1)+F;w.push(H,H+_+1,H+1,H+1,H+_+1,H+_+2)}let E=new Ee;E.setAttribute("position",new kt(y,3)),E.setIndex(w),E.computeVertexNormals();let T=E.toNonIndexed(),A=b,C=T.attributes.position,P=T.attributes.normal;for(let N=0;N<C.count;N+=3)for(let F=0;F<3;F++){let H=A(C.getX(N+F),C.getY(N+F),C.getZ(N+F));e.p.push(C.getX(N+F),C.getY(N+F),C.getZ(N+F)),e.n.push(P.getX(N+F),P.getY(N+F),P.getZ(N+F)),e.c.push(...H),e.s.push(.24,.35,0)}},m=[-1.36,1.4],x=.36;p(t?14:56,t?8:28,(M,_)=>{let S=Ut(a,c,M),b=l(h,S),y=l(u,S),w=l(f,S),E=_*Math.PI,T=Math.cos(E),A=Math.sin(E),C=.42,P=.3,N=-y*Math.sign(T)*Math.pow(Math.abs(T),C),F=w+(b-w)*Math.pow(A,P),H=(F-w)/(b-w);N*=1-.1*Math.pow(1-H,3)-.07*Math.pow(H,6)+.018*Math.exp(-Math.pow((H-.62)*7,2)),F+=.035*A*A;for(let q of m)Math.hypot(S-q,F-.36)<.47&&Math.abs(N)>.55&&(N-=Math.sign(N)*.05*0);return[S,F,N]},()=>[1,1,1]);for(let[M,_]of[[a,-1],[c,1]]){let S=l(h,M),b=l(u,M),y=l(f,M),w=28,E=[];for(let T=0;T<=w;T++){let A=T/w*Math.PI,C=Math.cos(A),P=Math.sin(A),N=-b*Math.sign(C)*Math.pow(Math.abs(C),.42),F=y+(S-y)*Math.pow(P,.3),H=(F-y)/(S-y);N*=1-.1*Math.pow(1-H,3)-.07*Math.pow(H,6)+.018*Math.exp(-Math.pow((H-.62)*7,2)),E.push([M,F+.035*P*P,N])}for(let T=0;T<w;T++)for(let A of[[M+_*.03,(S+y)/2,0],E[T],E[T+1]])e.p.push(...A),e.n.push(_,0,0),e.c.push(.013,.014,.016),e.s.push(.6,0,0)}let g=o?[[-1.72,.92],[-1.1,1.12],[-.45,1.24],[.05,1.23],[.5,1.06],[.98,.82]]:[[-1.72,1],[-1.25,1.3],[-.7,1.45],[0,1.46],[.5,1.28],[1.05,.94]],d=g[0][0],v=g[g.length-1][0];p(t?8:30,t?6:22,(M,_)=>{let S=Ut(d,v,M),b=l(g,S),y=l(u,S)*(o?.86:.9)*Math.pow(Math.max(.02,1-Math.pow(Math.abs(M*2-1),7)),.25),w=l(h,S)-.06,E=_*Math.PI,T=Math.cos(E),A=Math.sin(E),C=Math.pow(A,.42);return[S,w+Math.max(0,b-w)*C,-y*Math.sign(T)*Math.pow(Math.abs(T),.55)*(1-.24*C)]},(M,_)=>{let S=l(g,M),b=l(h,M);return[(_-b)/Math.max(.05,S-b),9,0]});for(let M of m)for(let _ of[-1,1]){let S=_*(l(u,M)-.145);if(t){e.geo(new pn(x,x,.28,9).rotateX(Math.PI/2),ss(M,x,S),"#0e0f10",.9);continue}e.geo(new pn(x,x,.27,28).rotateX(Math.PI/2),ss(M,x,S),"#0b0b0c",.92),e.geo(new Ki(x-.035,.045,8,28),ss(M,x,S+_*.125),"#0b0b0c",.92),e.geo(new pn(.245,.245,.02,24).rotateX(Math.PI/2),ss(M,x,S+_*.137),"#1b1e21",.5,.6);for(let b=0;b<5;b++){let y=b/5*6.283;e.geo(new rn(.23,.052,.03),new At().makeTranslation(M,x,S+_*.152).multiply(new At().makeRotationZ(y)).multiply(ss(.125,0,0)),"#c9ced2",.22,.95)}e.geo(new Ki(.238,.017,6,28),ss(M,x,S+_*.148),"#c9ced2",.22,.95)}if(t){for(let M of[-1,1])e.box(c-.14,.56,M*.62,.16,.07,.34,"#fff4d6",0,.1,0,6),e.box(a-.03,.8,M*.55,.05,.07,.44,"#ff1a10",0,.2,0,3.4);return e.geometry()}for(let M of[-1,1]){let _=c-.2,S=l(u,_);e.geo(new rn(.3,.055,.34),new At().makeTranslation(_,l(h,_)-.035,M*(S-.3)).multiply(new At().makeRotationZ(-.42)).multiply(new At().makeRotationY(M*.45)),"#fff4d6",.08,.1,6);let b=a-.03;e.geo(new rn(.05,.06,.44),ss(b,o?.8:.84,M*(l(u,b)-.34)),"#ff1a10",.2,0,3.4);let y=o?.52:.62;e.geo(new _n(.09,10,8).scale(1,.72,1.25),ss(y,l(h,y)+.1,M*(l(u,y)+.06)),n,.25,.3),e.beam([y,l(h,y)+.03,M*(l(u,y)-.1)],[y,l(h,y)+.09,M*(l(u,y)+.02)],.03,.03,r)}if(e.box(a-.04,.5,0,.03,.11,.46,"#d9d6c8",0,.5,0,.3),o){e.box(a-.035,.785,0,.03,.03,.9,"#ff1a10",0,.2,0,2.4),e.geo(new rn(.26,.028,1.62),ss(a+.14,1.1,0),r,.3,.3);for(let M of[-.55,.55])e.box(a+.18,.93,M,.1,.17,.025,r),e.geo(new pn(.055,.055,.12,12).rotateZ(Math.PI/2),ss(a+0,.37,M*.6),"#aeb4b8",.25,.95);e.box(c-.12,.17,0,.3,.03,1.55,r,0,.5)}return e.geometry()}var ss=(i,t,e)=>new At().makeTranslation(i,t,e),gc=()=>xu({side:je,envMapIntensity:1.3},{clean:1,vPars:"attribute vec3 aPaint;varying vec3 vPt,vL;",vert:"vPt=aPaint;vL=position;",fPars:"varying vec3 vPt,vL;float pR,pM;",pre:`{pR=-1.;vec3 k=vec3(.012,.013,.015);float aw=fwidth(vL.x)+fwidth(vL.y)+.002;if(diffuseColor.g>5.){float r=diffuseColor.r;float roof=smoothstep(.86-aw*3.,.86+aw*3.,r)*smoothstep(-1.05-aw,-1.05+aw,vL.x)*(1.-smoothstep(.14-aw,.14+aw,vL.x));float pil=(1.-smoothstep(.03,.03+aw,abs(vL.x+.42)))*step(.40,abs(vL.z));vec3 g=vec3(.010,.015,.019);diffuseColor.rgb=mix(mix(g,k*1.6,pil),vPt,roof);pR=mix(mix(.04,.4,pil),.22,roof);pM=mix(.3,.35,roof);}
 else if(min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b))>.97){float d=min(length(vL.xy-vec2(-1.36,.36)),length(vL.xy-vec2(1.4,.36)));float bk=(1.-smoothstep(.425-aw,.425+aw,d))*step(.45,abs(vL.z));bk=max(bk,1.-smoothstep(.335-aw,.335+aw,vL.y));bk=max(bk,smoothstep(2.08-aw,2.08+aw,vL.x)*(1.-smoothstep(.49-aw,.49+aw,vL.y))*(1.-smoothstep(.52,.54,abs(vL.z))));bk=max(bk,(1.-smoothstep(-2.13-aw,-2.13+aw,vL.x))*(1.-smoothstep(.62-aw,.62+aw,vL.y)));bk=max(bk,1.-smoothstep(-2.262,-2.258,vL.x));float seam=(1.-smoothstep(.004,.006+aw,abs(vL.x-.46)))+(1.-smoothstep(.004,.006+aw,abs(vL.x+.52+vL.y*.12)));seam*=step(.5,abs(vL.z))*step(.36,vL.y);diffuseColor.rgb=mix(vPt*(1.-.6*clamp(seam,0.,1.)),k,bk);pR=mix(.22,.7,bk);pM=mix(.35,0.,bk);}}`,rough:"if(pR>=0.)roughnessFactor=pR;",metal:"if(pR>=0.)metalnessFactor=pM;"});var $d=["#c9ced3","#e9e9e4","#16181b","#5b6168","#8e1f1c","#1f3f73","#2c6e63","#d9a52b","#7b8794","#b4532a"],Jd=new k(0,1,0),Zo=(i,t,e,n,s,r,o)=>{let l=new k(s,r,o).normalize(),a=new k().crossVectors(l,Jd).normalize(),c=new k().crossVectors(a,l);return i.makeBasis(l,c,a).setPosition(t,e,n)},vu=()=>new Ke({uniforms:Bt,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ki,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-8,vertexShader:In+`varying vec2 u;void main(){u=uv;vec4 w=vec4(position,1.);
#ifdef USE_INSTANCING
w=instanceMatrix*w;
#endif
w=modelMatrix*w;vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:In+"varying vec2 u;void main(){float a=exp(-pow(abs(abs(u.y-.5)-.09*u.x-.05)*(6.-3.4*u.x),2.)*2.2)*smoothstep(0.,.06,u.x)*pow(1.-u.x,1.6);gl_FragColor=vec4(vec3(1.,.90,.70)*a*.40*uNight,0.);}"});function yu(i=22,t=9){let e=new hi(i,t);return e.rotateX(-Math.PI/2),e.translate(i/2+2.1,.1,0),e}function Kd(i,t,e,n=[]){let s=Ge(4711),r=i.filter(w=>w.cls<=4&&w.len>130),o=r.reduce((w,E)=>w+E.len*(E.cls==0?2.2:1),0),l=[];for(let w of r){let E=Math.max(2,Math.round(e*w.len*(w.cls==0?2.2:1)/o));w.v=[8,14,13,23,16][w.cls]*(.9+s()*.2);for(let T=0;T<E;T++)l.push({r:w,s:(T+s()*.5)/E*w.len,d:T%2?1:-1})}let a=44,c=gc(),h=(w,E)=>{let T=mc(!1,w),A=new vn(new Float32Array(E*3),3);A.setUsage(ui),T.setAttribute("aPaint",A);let C=new Pn(T,c,E);return C.instanceMatrix.setUsage(ui),C.castShadow=!0,C.frustumCulled=!1,C.count=0,t.add(C),{m:C,a:A}},u=h(!1,a),f=h(!0,l.length+n.length),p=new Pn(yu(),vu(),l.length);p.frustumCulled=!1,p.renderOrder=6,t.add(p);let m=new At,x=()=>yn($d[s()*$d.length|0]);l.forEach(w=>w.col=x());let g=n.map(w=>(Zo(m,w[0],w[1]+.02,w[2],Math.cos(w[3]),0,Math.sin(w[3])),{x:w[0],z:w[2],y:w[1],m:m.toArray(),col:x()})),d=0,v=0,M={x:0,y:0,z:0},_=0,S=(w,E,T,A,C)=>{let P=w-M.x,N=E-M.y,F=T-M.z,H=P*P+N*N+F*F;if(H>_)return;let q=H<3600&&d<a,z=q?u:f,L=q?d++:v++;z.m.instanceMatrix.array.set(A,L*16),z.a.array.set(C,L*3)},b=(w,E)=>{let T=w.line,A=qt(E/w.len*(T.length-1),0,T.length-1.001),C=A|0,P=A-C,N=T[C],F=T[C+1];return[Ut(N[0],F[0],P),Ut(N[1],F[1],P),Ut(N[2],F[2],P),Ut(N[3],F[3],P),(F[1]-N[1])/3,Ut(N[4],F[4],P)]};return{upd:(w,E,T,A)=>{M=A,d=v=0,_=A.y>260?1e9:14e5;for(let C of g)S(C.x,C.y,C.z,C.m,C.col);l.forEach((C,P)=>{let N=1;if(T&&C.x){let q=T.x-C.x[0],z=T.z-C.x[1];q*q+z*z<260&&q*C.x[2]+z*C.x[3]>0&&Math.abs(q*C.x[3]-z*C.x[2])<2.4&&(N=0)}C.k=(C.k??1)+(N-(C.k??1))*Math.min(1,w*4),C.s+=C.d*C.r.v*C.k*w,C.s>C.r.len&&(C.s=C.r.len,C.d=-1),C.s<0&&(C.s=0,C.d=1);let F=b(C.r,C.s),H=C.r.w*(C.r.cls==3?.31:.24)*C.d;Zo(m,F[0]-F[5]*H,F[1]+.09+E*.0011,F[2]+F[3]*H,F[3]*C.d,F[4]*C.d,F[5]*C.d),C.x=[F[0]-F[5]*H,F[2]+F[3]*H,F[3]*C.d,F[5]*C.d,F[1]],S(C.x[0],F[1],C.x[1],m.elements,C.col),p.setMatrixAt(P,m)});for(let[C,P]of[[u,d],[f,v]])C.m.count=P,C.m.visible=P>0,C.m.instanceMatrix.needsUpdate=C.a.needsUpdate=!0;p.visible=Bt.uNight.value>.03,p.visible&&(p.instanceMatrix.needsUpdate=!0)},cars:l,n:l.length,g:[p]}}function xc(i,t,e){let n=r=>{let o=new Mn,l=t,a=2.9;o.box(0,.55,0,l,.5,a*.86,"#2a2e31",0,.7);let c=14;for(let h=0;h<c;h++){let u=(h/c-.5)*l,f=((h+1)/c-.5)*l,p=M=>r?Math.max(.22,Math.min(1,Math.pow(Math.max(0,(l/2-M)/(l*.24)),.5))):1,m=p(u),x=p(f),g=M=>[[a/2*Math.sqrt(M),.95],[a/2*Math.sqrt(M),2*M+.2],[a/2*Math.sqrt(M)*.99,3*M+.1],[a/2*Math.sqrt(M)*.8,3.75*M],[0,3.98*M]],d=g(m),v=g(x);for(let M of[-1,1])for(let _=0;_<4;_++){let S=_==1&&(!r||f<l*.26)&&h%7!=3,b=[[u,d[_][1],d[_][0]*M],[f,v[_][1],v[_][0]*M],[f,v[_+1][1],v[_+1][0]*M],[u,d[_+1][1],d[_+1][0]*M]],y=S?"#ffdf9e":r&&_==2&&u>l*.2?"#0b1013":_==0?e[0]:e[1];o.quad(...b,y,S?.12:.32,S?0:.35,S?1.5:0)}}for(let h of[-l*.32,l*.32])o.box(h,-0,0,3,.6,a*.7,"#1b1d1f",0,.8);if(r)for(let h of[-1,1])o.box(l/2-.25,1.05,h*.62,.4,.25,.4,"#fff4d6",0,.1,0,8);return o.mesh()},s=[];for(let r=0;r<i;r++){let o=n(r==0||r==i-1);o.matrixAutoUpdate=!1,o.frustumCulled=!1,s.push(o)}return s}function vc(i,t,e,n,s){let r=i.tr,o=r.length-1,l=(()=>{let p=0;for(let m=0;m<o;m++)p+=Math.hypot(r[m+1][0]-r[m][0],r[m+1][2]-r[m][2]);return p/o})(),a=o*l,c=a*.62,h=1,u=p=>{let m=p/l;s?m=(m%o+o)%o:m=qt(m,0,o-.001);let x=m|0,g=m-x,d=r[x],v=r[x+1];return[Ut(d[0],v[0],g),Ut(d[1],v[1],g),Ut(d[2],v[2],g)]},f={at:u,L:a,s:()=>c,pos:[0,0,0],dir:[1,0,0],upd(p,m=0){if(c+=n*h*p,s)c=(c+a)%a;else{let g=t.length*e/2+2;c>a-g&&(c=a-g,h=-1),c<g&&(c=g,h=1)}let x=(t.length-1)/2;t.forEach((g,d)=>{let v=c+(x-d)*e,M=u(v-e*.32),_=u(v+e*.32),S=d==t.length-1&&d?-1:1,b=_[0]-M[0],y=_[1]-M[1],w=_[2]-M[2],E=Math.hypot(b,w)||1;Zo(g.matrix,(M[0]+_[0])/2-w/E*m,(M[1]+_[1])/2+.3,(M[2]+_[2])/2+b/E*m,b*S,y*S,w*S),g.matrixWorldNeedsUpdate=!0,d==0&&(f.pos=[(M[0]+_[0])/2,(M[1]+_[1])/2,(M[2]+_[2])/2],f.dir=[b/E,y/E,w/E])})}};return f}function jd(i,t,e,n){let s=new Mn;s.cyl(0,0,0,.13,.08,7.4,"#3d454a",7,.5,.6),s.beam([0,7.3,0],[1.9,7.7,0],.1,.1,"#3d454a",.5,.6),s.box(1.8,7.55,0,.85,.14,.34,"#30373b",0,.5,.5),s.box(1.8,7.49,0,.66,.07,.26,"#ffd9a0",0,.2,0,7);let r=i.filter(g=>g[4]!=9),o=new Pn(s.geometry(),Yo(),r.length),l=new At,a=new Re,c=new k(1,1,1),h=[],u=[],f=[];r.forEach((g,d)=>{let v=g[5]-g[0],M=g[6]-g[2],_=Math.atan2(M,v);l.compose(new k(g[0],g[1],g[2]),a.setFromAxisAngle(Jd,-_),c),o.setMatrixAt(d,l),h.push(g[0]+Math.cos(_)*1.8,g[1]+7.4,g[2]+Math.sin(_)*1.8),u.push(1,.72,.4),f.push(g[4]==0?4.2:5)}),o.castShadow=!0,o.frustumCulled=!1,n.add(o);for(let g of i)g[4]==9&&(h.push(g[0],g[1]+.4,g[2]),u.push(1,.86,.62),f.push(2.4));for(let g of t.mast)h.push(g[0],g[1]+(g[3]>1?0:.6),g[2]),u.push(1,.1,.06),f.push(-7);for(let g of e.beams)h.push(...g),u.push(1,.92,.7),f.push(26);let p=new Ee;p.setAttribute("position",new kt(h,3)),p.setAttribute("aK",new kt(u,3)),p.setAttribute("aZ",new kt(f,1));let m={uPx:{value:900}},x=new Qs(p,new Ke({uniforms:{...Bt,...m},transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ki,vertexShader:"attribute vec3 aK;attribute float aZ;varying vec3 k;uniform float uNight,uTime,uPx;void main(){vec4 v=modelViewMatrix*vec4(position,1.);float r=abs(aZ);float b=aZ<0.?.25+.75*step(.5,fract(uTime*.5+position.x*.013)):1.;gl_Position=projectionMatrix*v;float s=r*uPx/-v.z;k=aK*uNight*b*min(1.,s/2.2);gl_PointSize=clamp(s,1.8,220.);}",fragmentShader:"varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),2.6)+smoothstep(.22,.0,d)*.9;gl_FragColor=vec4(k*a*.7,0.);}"}));return x.frustumCulled=!1,x.renderOrder=8,n.add(x),{posts:o,glow:x,u:m,pts:h,spots:r.map((g,d)=>[h[d*3],h[d*3+2]])}}function Qd(i,t,e){let o=document.createElement("canvas");o.width=2e3,o.height=1200;let l=o.getContext("2d");l.fillStyle="#000",l.fillRect(0,0,2e3,1200),l.globalCompositeOperation="lighter";let a=(u,f,p,m,x=.6)=>{let g=(u+2050)/1.6,d=(f+980)/1.6,v=p/1.6,M=l.createRadialGradient(g,d,0,g,d,v);M.addColorStop(0,`rgba(${m},${x})`),M.addColorStop(.35,`rgba(${m},${x*.46})`),M.addColorStop(1,`rgba(${m},0)`),l.fillStyle=M,l.fillRect(g-v,d-v,v*2,v*2)};for(let[u,f]of i)a(u,f,17,"255,176,96");let c=["255,40,96","40,190,255","255,140,30","150,60,255","50,255,150"];for(let[u,f,p]of t.glow)a(u,f,10,c[p*5|0],.24);for(let[u,f,p,m]of e)a(u,f,p,m,.34);let h=new yo(o);h.flipY=!1,h.generateMipmaps=!0,h.minFilter=Qn,h.anisotropy=4,Bt.uLit.value=h}function tp(){let i=Ge(63),t=[],e=[],n=(l,a,c,h)=>{let u=9+i()*7|0;for(let f=0;f<u;f++){let p=i()*6.28,m=Math.sqrt(i());t.push(l+Math.cos(p)*m*h*1.5,a+i()*h*.34*(1-m),c+Math.sin(p)*m*h*.8),e.push(h*(.55+i()*.6)*(1.15-m*.5),i(),i()*.34*(1-m))}};for(let l=0;l<34;l++){let a=l/34*6.283+i()*.12,c=1.2+i()*.6;n(-450+Math.cos(a)*2250*c,300+i()*170,-30+Math.sin(a)*1500*c,150+i()*190)}for(let[l,a]of[[-1500,-900],[-330,-820],[480,-820],[1250,-250],[1180,420],[-2050,760]])n(l,330+i()*80,a,95+i()*70);let s=new Mi,r=new hi(2,2);s.setIndex(r.index),s.setAttribute("position",r.attributes.position),s.setAttribute("aP",new vn(new Float32Array(t),3)),s.setAttribute("aQ",new vn(new Float32Array(e),3)),s.instanceCount=t.length/3;let o=new Pe(s,new Ke({uniforms:Bt,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:ll,blendSrc:cl,blendDst:Eo,vertexShader:In+"attribute vec3 aP,aQ;varying vec2 q;varying vec3 k;varying float f;void main(){vec3 c=aP;c.x=mod(c.x+uTime*3.+4600.,8200.)-4600.;vec4 v=viewMatrix*vec4(c,1.);float d=-v.z;q=position.xy;k=vec3(aQ.y,aQ.z,0.);v.xy+=position.xy*aQ.x*vec2(1.15,.72);f=smoothstep(260.,1100.,d)*(1.-smoothstep(3300.,4100.,abs(c.x+500.)));vWP=c+vec3(0.,position.y*aQ.x*.6,0.);gl_Position=projectionMatrix*v;}",fragmentShader:In+"varying vec2 q;varying vec3 k;varying float f;void main(){float r=length(q);if(r>1.||f<.01)discard;vec2 u=q*.23+k.x*7.;float n=texture2D(uNoise,u+uTime*.0015).r*.65+texture2D(uNoise,u*2.7).r*.35;float a=smoothstep(1.,.12,r+(.5-n)*1.5);a*=a;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float lt=dot(normalize(rt*q.x+up*q.y+vec3(0.,.4,0.)),uKey)*.5+.5;lt=lt*.75+k.y*.8+(n-.5)*.5;vec3 c=mix(uHor*.55+uZen*.45,uHor*.6+uSunC*.215,clamp(lt,0.,1.));c=hpFog(c,vWP);a*=f*.52*(.35+uCloud);gl_FragColor=vec4(c*a,a);}"}));return o.frustumCulled=!1,o.renderOrder=20,o}function ep(){let t=new Mi;t.setAttribute("position",new kt([-.017,0,0,.017,0,0,.017,1,0,-.017,0,0,.017,1,0,-.017,1,0],3));let e=new Float32Array(9e3*3),n=Ge(5);for(let r=0;r<9e3*3;r++)e[r]=n();t.setAttribute("aO",new vn(e,3)),t.instanceCount=9e3;let s=new Pe(t,new Ke({uniforms:Bt,transparent:!0,depthWrite:!1,side:je,vertexShader:In+"attribute vec3 aO;varying float a;void main(){vec3 B=vec3(70.,42.,70.);vec3 p=aO*B;p.y-=uTime*(26.+aO.x*8.);p.x+=uTime*(1.5+uWind*13.);p=mod(p-cameraPosition,B)-B*.5+cameraPosition;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vWP=p+rt*position.x+vec3(.03+uWind*.42,1.,0.)*position.y*1.25;a=(1.-position.y)*.5+.2;gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}",fragmentShader:In+"varying float a;void main(){gl_FragColor=vec4(uHor*1.25+.03,a*.62);}"}));return s.frustumCulled=!1,s.renderOrder=30,s.visible=!1,s}function np(i,t){let e=new pn(.6,15,1,20,1,!0).translate(0,-.5,0),n=(s,r,o,l,a,c)=>{let h=new Pe(e,new Ke({uniforms:Bt,transparent:!0,depthWrite:!1,side:je,premultipliedAlpha:!0,blending:ki,vertexShader:"varying float t;varying vec3 n,v;void main(){t=-position.y;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float uNight;varying float t;varying vec3 n,v;void main(){float e=pow(abs(dot(normalize(n),normalize(v))),1.6);gl_FragColor=vec4(vec3(1.,.93,.78)*e*pow(1.-t,1.7)*.36*uNight,0.);}"}));return h.position.set(s,r,o),h.scale.set(a,l,a),h.renderOrder=9,h.frustumCulled=!1,t.add(h),i.add(u=>{h.visible=Bt.uNight.value>.05,c(h,u)}),h};i.beams.forEach((s,r)=>{for(let o of[0,Math.PI])n(s[0],s[1],s[2],300,1.15,(l,a)=>l.rotation.set(0,-a*.5-r-o,Math.PI/2+.02,"YXZ"))}),i.search.forEach((s,r)=>n(s[0],s[1],s[2],260,.8,(o,l)=>o.rotation.set(Math.PI+Math.sin(l*.5+r*2)*.45,0,Math.sin(l*.37+r)*.5)))}function ip(i,t){let e=new Ee;e.setAttribute("position",new kt([.5,0,0,-.4,0,.12,0,0,1.5,.5,0,0,0,0,-1.5,-.4,0,-.12],3)),e.setAttribute("normal",new kt([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));let n=70,s=new Pn(e,new Ds({color:14212316,side:je}),n);s.material.onBeforeCompile=u=>{Object.assign(u.uniforms,Bt),u.vertexShader=`uniform float uTime;
`+u.vertexShader.replace("#include <begin_vertex>","vec3 transformed=position;transformed.y+=abs(position.z)*sin(uTime*7.+float(gl_InstanceID)*1.7)*.42;")},s.frustumCulled=!1;let r=new At,o=new Re,l=new wn,a=new k(1,1,1),c=Ge(8),h=[...Array(n)].map((u,f)=>({c:[[-108,80],[120,70],[-770,560],[352,560],[-1826,-40]][f%5],r:18+c()*60,h:16+c()*34,p:c()*6.28,v:.16+c()*.14}));t.add(u=>{h.forEach((f,p)=>{let m=u*f.v+f.p;r.compose(new k(f.c[0]+Math.cos(m)*f.r,f.h+Math.sin(u*.4+p)*3,f.c[1]+Math.sin(m)*f.r*.8),o.setFromEuler(l.set(.25,-m-Math.PI/2,0,"YXZ")),a),s.setMatrixAt(p,r)}),s.instanceMatrix.needsUpdate=!0}),i.add(s)}function sp(){let t=new Mi,e=new hi(1,1);t.setIndex(e.index),t.setAttribute("position",e.attributes.position),t.setAttribute("uv",e.attributes.uv);let n=new Float32Array(7e3*4),s=Ge(15);for(let o=0;o<7e3*4;o++)n[o]=s();t.setAttribute("aO",new vn(n,4)),t.instanceCount=7e3;let r=new Pe(t,new Ke({uniforms:Bt,transparent:!0,depthWrite:!1,vertexShader:In+"attribute vec4 aO;varying vec2 u;varying float a;void main(){vec3 B=vec3(46.,26.,46.);vec3 p=aO.xyz*B;p.y-=uTime*(1.3+aO.w*1.1);p.x+=uTime*(.5+uWind*7.)+sin(uTime*.9+aO.w*40.)*.6;p.z+=cos(uTime*.7+aO.w*50.)*.6;p=mod(p-cameraPosition,B)-B*.5+cameraPosition;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);float d=distance(p,cameraPosition);vWP=p+(rt*position.x+up*position.y)*(.05+aO.w*.05+d*.0016);u=uv;a=smoothstep(.6,2.5,d)*(1.-smoothstep(17.,23.,d));gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}",fragmentShader:In+"varying vec2 u;varying float a;void main(){float d=length(u-.5)*2.;gl_FragColor=vec4(uHor*1.15+uSunC*.05+.04,smoothstep(1.,.25,d)*a*.9);}"}));return r.frustumCulled=!1,r.renderOrder=30,r.visible=!1,r}function rp(i){let e=new Cn(new Float32Array(4680),3),n=new Ee;e.setUsage(ui),n.setAttribute("position",e);let s=new Pe(n,new Ke({uniforms:Bt,transparent:!0,depthWrite:!1,side:je,premultipliedAlpha:!0,blending:ki,vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float uFlash;void main(){gl_FragColor=vec4(vec3(3.2,3.8,6.)*uFlash,0.);}"}));return s.frustumCulled=!1,s.renderOrder=19,s.visible=!1,i.add(s),{m:s,strike(r,o){let l=0,a=420+Math.random()*900,c=o+(Math.random()-.5)*1.1,h=r.x+Math.cos(c)*a,u=r.z+Math.sin(c)*a,f=Math.max(0,Ve(h,u)),p=-Math.sin(c),m=Math.cos(c),x=(d,v,M)=>{if(l>=260)return;let _=(b,y)=>[b[0]+p*y*M,b[1],b[2]+m*y*M];[_(d,-1),_(d,1),_(v,1),_(d,-1),_(v,1),_(v,-1)].forEach((b,y)=>e.setXYZ(l*6+y,...b)),l++},g=(d,v,M,_,S)=>{let b=d[1]-v,y=d;for(let w=0;w<_;w++){let E=[y[0]+p*(Math.random()-.5)*b*.1+(S?p*S*b/_*.7:0),y[1]-b/_,y[2]+m*(Math.random()-.5)*b*.1+(S?m*S*b/_*.7:0)];x(y,E,M*(1-w/_*.5)),!S&&Math.random()<.22&&g(E,E[1]-b*(.12+Math.random()*.22),M*.45,7,Math.random()<.5?1:-1),y=E}};return g([h+p*(Math.random()-.5)*160,430,u+m*(Math.random()-.5)*160],f,a*.0021,26,0),n.setDrawRange(0,l*6),e.needsUpdate=!0,a}}}function ap(i){let t=[],e=[],n=[],s=[],r=[];for(let a of i){let c=0,h=0,u=t.length/3;a.forEach((f,p)=>{let m=a[Math.max(0,p-1)],x=a[Math.min(a.length-1,p+1)],g=Math.hypot(x[0]-m[0],x[2]-m[2])||1,d=(x[0]-m[0])/g,v=(x[2]-m[2])/g,M=qt((m[1]-x[1])/g,0,3);p&&(c+=Math.hypot(f[0]-m[0],f[1]-m[1],f[2]-m[2]));let _=we(K.rd,f[0],f[2])<.8?1:0;for(let S of[-1,0,1]){let b=f[3]*(.62+.75*Math.abs(Bn(p*.21+S*3,c*.07)));t.push(f[0]-v*b*S,f[1]+(S?.02:.06)-_*2,f[2]+d*b*S),n.push(d*M,1,v*M),e.push(S,c,M)}if(p){let S=t.length/3-3;for(let b of[0,1])s.push(S-3+b,S-2+b,S+b,S-2+b,S+1+b,S+b)}M>.85?h+=m[1]-f[1]:(h>5&&r.push([f[0],f[1],f[2],h]),h=0)})}let o=new Ee;o.setAttribute("position",new kt(t,3)),o.setAttribute("normal",new kt(n,3)),o.setAttribute("aU",new kt(e,3)),o.setIndex(s);let l=new Pe(o,zn({roughness:.12,transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4},{vPars:"attribute vec3 aU;varying vec3 vU3;",vert:"vU3=aU;",vNrm:"objectNormal=normalize(objectNormal);",fPars:"varying vec3 vU3;float sFo;",col:"{float sp=2.2+vU3.z*5.;vec2 q=vec2(vU3.x*1.6,vU3.y*.35-uTime*sp*.35);float a=texture2D(uNoise,q*vec2(.22,.10)+q.y*.013).g,b=texture2D(uNoise,q*vec2(.55,.21)+.3).g;float st=vU3.z;float f=smoothstep(.60-st*.30,.84-st*.16,a*.62+b*.5);f=max(f,smoothstep(.72,1.,abs(vU3.x)+a*.25)*.45*smoothstep(.0,.35,st));f=clamp(f,0.,1.);sFo=f;diffuseColor.rgb=mix(vec3(.028,.062,.058),vec3(.80,.86,.88),f);diffuseColor.a=clamp(.66+f*.4,0.,1.)*(1.-smoothstep(.9,1.02,abs(vU3.x)+b*.12));}",rough:"roughnessFactor=mix(.06,.7,sFo);",nrm:"{vec2 w=texture2D(uWave,vec2(vU3.x*.3,vU3.y*.09-uTime*.35)).xy-.502;normal=normalize(normal+vec3(w.x,w.y,0.)*.9);}"}));return l.receiveShadow=!0,l.renderOrder=4,l.frustumCulled=!1,{mesh:l,falls:r}}function Tv(){let t=document.createElement("canvas");t.width=256*4,t.height=256;let e=t.getContext("2d"),n=Ge(123),s=(c,h,u)=>`hsl(${c},${h}%,${u}%)`;e.lineCap="round";for(let c=.02;c<1;c+=.034){let h=250-c*240,u=112*Math.sin(Math.min(1,c*.95+.14)*Math.PI*.88)*(1-c*.25);for(let f of[-1,1]){let p=128+f*u,m=h-26*(1-c*.5);e.strokeStyle=s(80+n()*20,26+n()*12,24+n()*15+c*8),e.lineWidth=2,e.beginPath(),e.moveTo(128,h),e.quadraticCurveTo(128+f*u*.5,h-20,p,m),e.stroke();for(let x=.12;x<1;x+=.095){let g=128+f*u*x,d=h-30*x*(1-c*.5),v=11*(1-x)+4;for(let M of[-1,1])e.lineWidth=2.7,e.beginPath(),e.moveTo(g,d),e.lineTo(g+f*v*.55,d+M*v),e.stroke()}}}e.strokeStyle="#5b5a2c",e.lineWidth=4,e.beginPath(),e.moveTo(128,254),e.lineTo(128,14),e.stroke();for(let c=0;c<520;c++){let h=n()*6.283,u=Math.sqrt(n()),f=384+Math.cos(h)*u*112,p=150+Math.sin(h)*u*96;p>250||(e.save(),e.translate(f,p),e.rotate(n()*6.28),e.fillStyle=s(82+n()*30,30+n()*18,22+n()*22+(1-u)*4+(150-p)*.06),e.beginPath(),e.ellipse(0,0,10+n()*5,5+n()*3,0,0,7),e.fill(),e.restore())}for(let c=0;c<26;c++){let h=640+(n()-.5)*70,u=256*2+22+n()*212,f=30+n()*120;e.strokeStyle=s(92,40,30+n()*12),e.lineWidth=2.6,e.beginPath(),e.moveTo(h,254),e.quadraticCurveTo(h,f+80,u,f),e.stroke();for(let m=0;m<3;m++){let x=.3+n()*.5,g=Ut(h,u,x*x),d=Ut(254,f,x);e.fillStyle=s(94,38,32),e.beginPath(),e.ellipse(g+(n()-.5)*14,d,12,3.4,n()*3,0,7),e.fill()}let p=[[0,0,97],[48,95,60],[272,60,66],[338,75,66],[212,75,66]][c%5];for(let m=0;m<7;m++){let x=m/7*6.283;e.fillStyle=s(...p),e.beginPath(),e.ellipse(u+Math.cos(x)*7,f+Math.sin(x)*7,6.4,4,x,0,7),e.fill()}e.fillStyle="#e0a526",e.beginPath(),e.arc(u,f,4.4,0,7),e.fill()}for(let c=0;c<44;c++){let h=896+(n()-.5)*150,u=(n()-.5)*66,f=8+n()*110;e.strokeStyle=s(72+n()*26,30+n()*16,32+n()*20),e.lineWidth=3+n()*3,e.beginPath(),e.moveTo(h,256),e.quadraticCurveTo(h+u*.2,f+90,h+u,f),e.stroke(),c%4==0&&(e.strokeStyle="#5a3a20",e.lineWidth=10,e.beginPath(),e.moveTo(h+u*.7,f+26),e.lineTo(h+u*.55,f+62),e.stroke())}let r=e.getImageData(0,0,256*4,256),o=r.data,l=[[78,104,48],[70,92,46],[92,118,58],[116,122,66]];for(let c=0;c<o.length;c+=4)if(o[c+3]<8){let h=l[c/4%1024/256|0];o[c]=h[0],o[c+1]=h[1],o[c+2]=h[2]}let a=new yi(new Uint8Array(o.buffer.slice(0)),256*4,256);return a.colorSpace=Kn,a.generateMipmaps=!0,a.minFilter=Qn,a.magFilter=xn,a.anisotropy=4,a.needsUpdate=!0,a}function lp(){let i=Tv(),t=new hn,e={uG:{value:new k},uLeaf2:{value:i}},n=[],s=(o,l,a,c,h,u)=>{let f=[],p=[],m=[];for(let x=0;x<o;x++){let g=x/o*6.283*(o<4?.5:1)+.3*x%.7,d=Math.cos(g),v=Math.sin(g),M=[-v*l/2,0,d*l/2],_=[d*h,a,v*h],S=[d*u,0,v*u],b=(E,T)=>[S[0]+M[0]*E+_[0]*T,_[1]*T*(1-.16*T*(h>.2?1:0)),S[2]+M[2]*E+_[2]*T],y=[b(-1,0),b(1,0),b(1,1),b(-1,1)],w=[[0,1],[1,1],[1,0],[0,0]].map(([E,T])=>[(c+.012+E*.976)/4,T*.98+.01]);for(let E of[0,1,2,0,2,3])f.push(...y[E]),p.push(d*.35,.9,v*.35),m.push(...w[E])}return{p:f,nn:p,uv:m}},r=(o,l,a,c,h,u,f,p=".72")=>{let m=new Mi;m.setAttribute("position",new kt(o.p,3)),m.setAttribute("normal",new kt(o.nn,3)),m.setAttribute("uv",new kt(o.uv,2));let x=new Float32Array(l*3),g=Ge(l+a|0);for(let v=0;v<l*3;v++)x[v]=g();m.setAttribute("aO",new vn(x,3)),m.instanceCount=l;let d=new Pe(m,zn({roughness:.95,side:je},{needU:!0,u:{...e,uGR:{value:a}},vPars:"attribute vec3 aO;uniform vec3 uG;uniform float uGR;varying vec2 vU;varying vec4 vC;",vert:`{vec2 w=mod(aO.xy*uGR-uG.xz,uGR)-uGR*.5+uG.xz;vec2 q=huv(w);vec2 hf=texture2D(uHgt,q).rg;vec4 nt=texture2D(uNrm,q),bi=texture2D(uBio,q),wd=texture2D(uWild,q);float ed=(nt.a*255.-20.)/20.;vec2 nn=(nt.xy*255.-128.)/127.;float sl=dot(nn,nn),n=texture2D(uNoise,w/53.+.1).r,n2=texture2D(uNoise,w/17.).g,far=length(w-uG.xz)/(uGR*.5),h=hf.r;
   float ok=step(bi.b,.45)*step(bi.r,.4)*step(h,118.)*(${c});float s=(${h})*ok*(1.-smoothstep(.76,1.,far))*smoothstep(1.,3.4,distance(w,cameraPosition.xz));float a=aO.z*50.;mat2 r=mat2(cos(a),-sin(a),sin(a),cos(a));transformed.xz=r*transformed.xz;transformed*=s;transformed.xz+=vec2(.8,.45)*sin(uTime*(1.4+uWind*2.)+w.x*.4+w.y*.27)*(.05+uWind*.22)*uv.y*0.+vec2(.8,.45)*sin(uTime*(1.4+uWind*2.)+w.x*.4+w.y*.27)*(.05+uWind*.2)*(1.-uv.y)*s*${f};transformed+=vec3(w.x,h-.05,w.y);if(ok<.5)transformed.y=-60.;vU=uv;vC=vec4(.75+.5*fract(aO.z*17.),uv.y,wd.g,s);}`,fPars:"varying vec2 vU;varying vec4 vC;uniform sampler2D uLeaf2;",col:`vec4 lf=texture2D(uLeaf2,vU);if(lf.a<.4)discard;vec3 k=mix(vec3(dot(lf.rgb,vec3(.3,.6,.1))),lf.rgb,${p})*${u}*vC.x*mix(1.05,.42,vC.y);k=mix(k,vec3(.78,.84,.90),uSnow*.75*smoothstep(.75,.1,vC.y));diffuseColor.rgb=k;`,nrm:"normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz*.8+normalize(vNormal)*.4);",emi:"{vec3 vv=normalize(cameraPosition-vWP);totalEmissiveRadiance+=diffuseColor.rgb*uSunC*(.03+.20*pow(max(dot(-vv,uKey),0.),3.))*hpVis(vWP);}"}));d.frustumCulled=!1,d.receiveShadow=!0,d.userData.n=l,t.add(d),n.push(d)};return r(s(7,.62,1,0,.62,.04),5200,84,"step(1.2,ed)*step(1.2,h)*step(sl,.5)*step(aO.z,wd.g*1.05*smoothstep(.28,.6,n+n2*.4)+hf.g*.10)",".5+.62*fract(aO.z*7.)","vec3(1.38,1.14,.70)",".6"),r(s(4,1.9,1.35,1,.16,.06),2e3,110,"step(2.2,ed)*step(1.3,h)*step(sl,.55)*step(aO.z,(wd.g*.75+hf.g*.35)*smoothstep(.35,.62,n2))",".5+.85*fract(aO.z*5.)","vec3(1.34,1.15,.74)",".3"),r(s(3,.85,.78,2,.1,.02),3600,76,"step(1.1,ed)*step(1.6,h)*step(sl,.3)*step(aO.z,smoothstep(.50,.66,n)*(.85-wd.g*.45))*step(uSnow,.45)",".6+.6*fract(aO.z*9.)","1.6",".8","1."),r(s(4,1.1,1.75,3,.14,.1),3e3,96,"step(.3,wd.r)*step(1.5,ed)*step(-.28,h)*step(h,1.05)*step(aO.z,smoothstep(.34,.58,n2)*1.1)",".75+.7*fract(aO.z*3.)","1.2",".9"),{grp:t,u:e,sets:n,k(o){n.forEach(l=>{l.geometry.instanceCount=Math.round(l.userData.n*o)}),t.visible=o>0}}}function cp(i,t){let e=Ge(909),n=new Mn,s=[],r=1,o="#46512e",l=["#5a4431","#4d3a2a","#6a523b"];K.rocks=[];let a=(f,p)=>{let m=Le(f,p);return K.deep[m]>.45&&K.sd[m]>4&&!K.st[m]&&we(K.rd,f,p)>2.6&&K.slope[m]<.5},c=0;for(let f=0;f<26e3&&c<620;f++){let p=-1100+e()*1650,m=-820+e()*1130;if(!a(p,m))continue;c++;let x=Ve(p,m),g=e();if(g<.34){let d=e()*6.28,v=4+e()*7,M=.24+e()*.26,_=p+Math.cos(d)*v,S=m+Math.sin(d)*v;if(!a(_,S))continue;let b=[p,x+M*.6,m],y=[_,Ve(_,S)+M*.6,S],w=new k(y[0]-b[0],y[1]-b[1],y[2]-b[2]),E=w.length(),T=new At().compose(new k(...b),new Re().setFromUnitVectors(new k(0,1,0),w.clone().normalize()),new k(M,E,M));n.geo(op,T,l[e()*3|0],.95);let A=new At().compose(new k(b[0],b[1]+M*.16,b[2]),new Re().setFromUnitVectors(new k(0,1,0),w.normalize()),new k(M*.96,E*.8,M*.96));n.geo(op,A,o,1),s.push([p,m,_,S,M])}else if(g<.58){let d=.35+e()*.4,v=.4+e()*.8;n.cyl(p,x-.3,m,d*1.35,d,v+.3,l[e()*3|0],10,.95),n.cyl(p,x+v-.02,m,d*.97,d*.97,.05,"#b08d5e",10,.95)}else if(g<.8){let d=.5+e()*1.5;n.geo(_u,new At().compose(new k(p,x-d*.25,m),new Re().setFromEuler(new wn(e(),e()*6,e())),new k(d,d*.8,d*1.1)),"#77756c",.95),n.geo(_u,new At().compose(new k(p,x-d*.08,m),new Re().setFromEuler(new wn(0,e()*6,0)),new k(d*.93,d*.72,d)),o,1)}else for(let d=0;d<4+e()*5;d++){let v=p+(e()-.5)*1.6,M=m+(e()-.5)*1.6,_=.1+e()*.14,S=Ve(v,M);n.cyl(v,S-.03,M,.022,.018,_+.03,"#e8dfc8",6,.8),n.geo(Av,new At().compose(new k(v,S+_-.01,M),new Re,new k(.075+e()*.05,.07,.075+e()*.05)),e()<.5?"#b8321f":"#b98a54",.6)}}let h=K.river;for(let f=0;f<h.length;f++){let p=h[f];if(p[1]<-395||p[1]>300||e()>.22)continue;let m=h[Math.max(0,f-1)],x=h[Math.min(h.length-1,f+1)],g=Math.hypot(x[0]-m[0],x[1]-m[1])||1,d=(e()<.5?-1:1)*(6.5+e()*6),v=p[0]-(x[1]-m[1])/g*d,M=p[1]+(x[0]-m[0])/g*d;if(we(K.rd,v,M)<4)continue;let _=.8+e()*1.5;n.geo(_u,new At().compose(new k(v,Math.max(-1.6,Ve(v,M))+_*.45,M),new Re().setFromEuler(new wn(e()*.6,e()*6,e()*.6)),new k(_,_*1.1,_*1.15)),e()<.5?"#6f6e68":"#7f7a70",.75),K.rocks.push([v,M,_*1.02])}for(let f of i){if(f.set!="dirt"||f.name=="Safari Track")continue;let p=f.line,m=14;for(let x=14;x<p.length-12;x++){if(x-m<30)continue;let g=p[x],d=p[x-5],v=p[x+5],_=Math.abs(Math.atan2(g[3]*v[4]-g[4]*v[3],g[3]*v[3]+g[4]*v[4]))+Math.abs(Math.atan2(d[3]*g[4]-d[4]*g[3],d[3]*g[3]+d[4]*g[4]))>.34||Math.abs(v[1]-d[1])>2.6;for(let A=-6;A<=6;A++){let C=p[x+A];(!C||C[5]||C[6]<9)&&(_=!0)}if(_)continue;m=x;let S=1.25+e()*.55,b={x:g[0],z:g[2],c:g[3],s:g[4],h:S},y=A=>-8+A*.8,w=[];for(let A=0;A<=20;A++){let C=-8+A*.8;w.push([C,cn(g[0]+g[3]*C,g[2]+g[4]*C)])}Bd(b);let E=w.map(([A])=>cn(g[0]+g[3]*A*.995,g[2]+g[4]*A*.995)+.03),T=(A,C,P)=>[g[0]+g[3]*A-g[4]*C,P,g[2]+g[4]*A+g[3]*C];for(let A=0;A<20;A++){let C=w[A][0],P=w[A+1][0],N=A%2?"#8a6640":"#7b5a38";n.quad(T(C,-1.7,E[A]),T(C,1.7,E[A]),T(P,1.7,E[A+1]),T(P,-1.7,E[A+1]),N,.95);for(let F of[-1.7,1.7])n.quad(T(C,F,E[A]),T(P,F,E[A+1]),T(P,F,w[A+1][1]-.6),T(C,F,w[A][1]-.6),"#5d432b",.95)}}}let u=n.mesh();return t.add(u),{mesh:u,logs:s}}var op=new pn(.86,1,1,9,1).translate(0,.5,0),Av=new _n(1,10,6,0,6.3,0,1.6),_u=(()=>{let i=new Fs(1,2),t=i.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),s=t.getY(e),r=t.getZ(e),o=1+Bn(n*1.5+9,s*1.5+r)*.5+Bn(n*4,r*4+s)*.14;t.setXYZ(e,n*o,s*o,r*o)}return i.computeVertexNormals(),i})(),Hr=()=>{let i=new Mi,t=new hi(1,1);return i.setIndex(t.index),i.setAttribute("position",t.attributes.position),i.setAttribute("uv",t.attributes.uv),i},ar=(i,t,e)=>{let n=new Float32Array(t*4),s=Ge(e);for(let r=0;r<t*4;r++)n[r]=s();return i.setAttribute("aO",new vn(n,4)),i.instanceCount=t,i},Ws=(i,t,e,n={})=>{let s=new Pe(i,new Ke({uniforms:{...Bt,uG:{value:new k},...n.u||{}},transparent:!0,depthWrite:!1,side:je,...n.add?{premultipliedAlpha:!0,blending:ki}:{},vertexShader:In+"attribute vec4 aO;uniform vec3 uG;varying vec2 vU;varying vec4 k;"+t,fragmentShader:In+"varying vec2 vU;varying vec4 k;"+e}));return s.frustumCulled=!1,s.renderOrder=n.order||22,s},Vr="vec2 wrp(vec2 a,float R){return mod(a*R-uG.xz,R)-R*.5+uG.xz;}";function hp(){let i=[];i.push(Ws(ar(Hr(),150,3),Vr+"void main(){vec2 w=wrp(aO.xy,110.),q=huv(w);float dp=texture2D(uWild,q).g,h=texture2D(uHgt,q).r;vec3 d=normalize(uKey+vec3(0.,.35,0.));vec3 b=vec3(w.x,h-1.,w.y);float l=15.+aO.z*9.;vec3 c=b+d*l*(position.y+.5);vec3 sd=normalize(cross(d,normalize(cameraPosition-b)));vWP=c+sd*position.x*(.7+aO.w*1.9);float dist=distance(b.xz,cameraPosition.xz);vU=uv;float on=smoothstep(.35,.7,dp)*(1.-uNight)*(1.-smoothstep(.5,.9,uCloud))*smoothstep(.05,.16,uKey.y)*smoothstep(4.,14.,dist)*(1.-smoothstep(38.,54.,dist));k=vec4(uSunC*.034*on*(.5+.5*sin(uTime*.25+aO.z*40.)),1.);gl_Position=on<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vWP,1.);}","void main(){float a=smoothstep(0.,.42,vU.x)*smoothstep(1.,.58,vU.x)*smoothstep(0.,.18,vU.y)*smoothstep(1.,.45,vU.y);gl_FragColor=vec4(k.rgb*a*hpVis(vWP+vec3(0.,8.,0.)),0.);}",{add:1,order:21})),i.push(Ws(ar(Hr(),240,4),Vr+"void main(){vec2 w=wrp(aO.xy+vec2(uTime*.004*(1.+uWind*9.),uTime*.002),56.),q=huv(w);float dp=texture2D(uWild,q).g,h=texture2D(uHgt,q).r;float y=mod(aO.z*11.-uTime*(.7+aO.w*.5+uWind*.7),11.);float s=uTime*(1.4+aO.w)+aO.z*30.;vec3 c=vec3(w.x+sin(s)*.7,h+y,w.y+cos(s*.8)*.7);float a=s*1.6,b=s*1.1;vec3 X=vec3(cos(a),sin(b)*.6,sin(a)),Y=normalize(cross(X,vec3(sin(b),1.2,cos(b))));vWP=c+(X*position.x+Y*position.y*.7)*.15;vU=uv;k=vec4(mix(vec3(.42,.26,.05),mix(vec3(.50,.15,.03),vec3(.30,.34,.07),step(.6,aO.w)),step(.35,aO.w)),step(.3,dp)*step(aO.z,.45+uWind)*(1.-step(.5,uSnow))*step(1.8,distance(c,cameraPosition)));gl_Position=k.a<.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vWP,1.);}","void main(){vec2 p=vU*2.-1.;if(length(p*vec2(1.,1.+p.x*.5))>.9)discard;vec3 c=k.rgb*(uHor*.55+uZen*.5+uSunC*.16*hpVis(vWP));gl_FragColor=vec4(hpFog(c,vWP),1.);}")),i.push(Ws(ar(Hr(),260,5),Vr+"void main(){vec2 w=wrp(aO.xy+vec2(uTime*.0035,uTime*.002),44.),q=huv(w);float h=max(texture2D(uHgt,q).r,0.);vec3 c=vec3(w.x,h+.4+aO.z*5.+sin(uTime*.4+aO.w*20.)*.5,w.y);vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vWP=c+(rt*position.x+up*position.y)*.05;vU=uv;float dy=max(dot(normalize(c-cameraPosition),uSun),0.);k=vec4(uSunC*(.02+.35*pow(dy,4.))*(1.-uNight)*(1.-uWet)*(1.-uSnow)*(1.-step(.5,texture2D(uBio,q).b)),1.);gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}","void main(){float d=length(vU-.5)*2.;gl_FragColor=vec4(k.rgb*pow(max(0.,1.-d),2.)*hpVis(vWP),0.);}",{add:1}));let t=()=>{let s=new Mi,r=[],o=[];for(let l of[-1,1])for(let[a,c]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])r.push(c-.5,0,a*l),o.push(a,c);return s.setAttribute("position",new kt(r,3)),s.setAttribute("uv",new kt(o,2)),s},e=s=>Vr+`void main(){vec2 w=wrp(aO.xy,${s?"60.":"46."});float s=uTime*(${s?".9":".55"}+aO.w*.4)+aO.z*60.;vec2 of=vec2(sin(s)+.6*sin(s*2.3+1.),cos(s*.8)+.5*sin(s*1.9))*${s?"3.2":"1.9"};vec2 v=vec2(cos(s)+1.38*cos(s*2.3+1.),-.8*sin(s*.8)+.95*cos(s*1.9));w+=of;vec2 q=huv(w);vec4 wd=texture2D(uWild,q),bi=texture2D(uBio,q);float h=texture2D(uHgt,q).r;float on=(1.-uNight)*step(uWet,.3)*step(uSnow,.2)*${s?"step(.12,wd.r)*step(h,2.5)":"step(.8,h)*step(h,95.)*step(bi.b,.4)*step(aO.z,.35+.65*texture2D(uNoise,w/60.).r)"};float fl=${s?"sin(uTime*90.+aO.z*9.)*.35":"sin(uTime*(17.+aO.w*7.)+aO.z*40.)*1.05+.25"};vec3 p=position;float an=abs(p.z);p=vec3(p.x*${s?".55":"1."}*(1.-an*.25)+${s?".0":"an*.12"},an*sin(fl),p.z*cos(fl));p*=${s?".13":"(.085+aO.w*.06)"};vec2 d=normalize(v+1e-3);vec3 c=vec3(w.x,max(h,0.)+${s?".45+aO.w*.9":".7+aO.w*1.5"}+sin(s*3.1)*.28,w.y);vWP=c+vec3(d.x*p.x-d.y*p.z,p.y,d.y*p.x+d.x*p.z);vU=uv;k=vec4(aO.zw,sin(fl),1.);on*=step(2.4,distance(c,cameraPosition));gl_Position=on<.4?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vWP,1.);}`;i.push(Ws(ar(t(),150,6),e(0),"void main(){vec2 p=vec2(vU.x,(vU.y-.5)*2.);float up=length((p-vec2(.52,.40))*vec2(1.,1.35)),lo=length((p-vec2(.42,-.42))*vec2(1.25,1.45));float e=min(up/.54,lo/.52);float body=step(vU.x,.07)*step(abs(p.y),.72);if(e>1.&&body<.5)discard;vec3 a=k.x<.25?vec3(.90,.33,.03):k.x<.45?vec3(.06,.24,.85):k.x<.65?vec3(.92,.88,.74):k.x<.82?vec3(.92,.70,.05):vec3(.45,.12,.62);float vein=smoothstep(.80,.93,e);float dot_=1.-smoothstep(.06,.10,length(p-vec2(.78,.5)));vec3 c=mix(a,vec3(.02,.016,.015),max(vein,body));c=mix(c,vec3(.95),dot_*.8);c*=uHor*.6+uZen*.5+uSunC*.20*hpVis(vWP);gl_FragColor=vec4(hpFog(c,vWP),1.);}")),i.push(Ws(ar(t(),46,7),e(1),"void main(){vec2 p=vec2(vU.x,(vU.y-.5)*2.);float w=min(abs(p.y-.34),abs(p.y+.02))/(.13*(1.-pow(vU.x*2.-1.,4.))+.001);float body=step(vU.x,.075)*step(-1.,p.y)*step(p.y,.55);if(w>1.&&body<.5)discard;vec3 a=k.x<.5?vec3(.03,.36,.62):vec3(.55,.08,.04);vec3 c=mix(vec3(.62,.74,.78),a,body);c*=uHor*.6+uZen*.5+uSunC*.2*hpVis(vWP);gl_FragColor=vec4(c,mix(.38,1.,body));}")),i.push(Ws(ar(Hr(),420,8),Vr+"void main(){vec2 w=wrp(aO.xy,84.),q=huv(w);float s=uTime*(.35+aO.w*.3)+aO.z*50.;w+=vec2(sin(s),cos(s*1.3))*1.6;vec4 wd=texture2D(uWild,q);float h=texture2D(uHgt,q).r,f=texture2D(uHgt,q).g;float on=uNight*(1.-uWet)*(1.-uSnow)*step(.25,max(wd.g,max(wd.r,f*.6)));float p=pow(max(0.,sin(uTime*(1.1+aO.w)+aO.z*90.)),3.);vec3 c=vec3(w.x,max(h,0.)+.35+aO.w*2.1+sin(s*2.)*.35,w.y);vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);vWP=c+(rt*position.x+up*position.y)*(.34+.004*distance(c,cameraPosition));vU=uv;k=vec4(vec3(.72,1.,.18)*p*on*1.5,1.);gl_Position=on*p<.01?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vWP,1.);}","void main(){float d=length(vU-.5)*2.;gl_FragColor=vec4(k.rgb*(pow(max(0.,1.-d),2.6)*.6+smoothstep(.2,.05,d)*2.2),0.);}",{add:1})),i.push(Ws(ar(Hr(),220,9),Vr+"void main(){vec2 cl=floor(aO.zz*vec2(9.,5.))*7.31;vec2 w=wrp(fract(cl),70.),q=huv(w);float s=uTime*(2.+aO.w*2.)+aO.x*60.;vec2 wd=texture2D(uWild,q).rg;float h=max(texture2D(uHgt,q).r,0.);vec3 c=vec3(w.x+sin(s*1.7)*.7+sin(s*.6)*.4,h+1.5+sin(s*1.1+aO.y*9.)*.55,w.y+cos(s*1.4)*.7);float on=step(.2,max(wd.r,wd.g))*(1.-uWet)*(1.-uSnow)*(1.-uNight);vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vWP=c+(rt*position.x+vec3(0.,1.,0.)*position.y)*.022;vU=uv;k=vec4(on);gl_Position=on<.5?vec4(2.,2.,2.,1.):projectionMatrix*viewMatrix*vec4(vWP,1.);}","void main(){if(length(vU-.5)>.45)discard;gl_FragColor=vec4(.02,.018,.015,.8);}"));let n=new hn;return i.forEach(s=>n.add(s)),{grp:n,set(s){for(let r of i)r.material.uniforms.uG.value.copy(s)}}}function up(i){let t=Hr(),e=i.length*7,n=new Float32Array(e*4),s=Ge(77);i.forEach((o,l)=>{for(let a=0;a<7;a++)n.set([o[0]+(s()-.5)*4,o[1]+s()*.6,o[2]+(s()-.5)*4,1.4+Math.min(4.5,o[3]*.16)*(.6+s()*.7)],(l*7+a)*4)}),t.setAttribute("aO",new vn(n,4)),t.instanceCount=e;let r=Ws(t,"void main(){float s=fract(uTime*.16+aO.x*3.7);vec3 c=aO.xyz+vec3(0.,s*aO.w*1.1,0.);vec4 v=viewMatrix*vec4(c,1.);v.xy+=position.xy*aO.w*(.6+s);vWP=c;vU=uv;k=vec4(sin(s*3.1416)*.20*(1.-smoothstep(260.,420.,-v.z)));gl_Position=projectionMatrix*v;}","void main(){float d=length(vU-.5)*2.;gl_FragColor=vec4(uHor*.9+uSunC*.12*hpVis(vWP)+.02,pow(max(0.,1.-d),1.6)*k.a);}");return r.visible=e>0,r}var qs=class{constructor(){this.p=[],this.n=[],this.c=[],this.a=[]}geo(t,e,n,s=[0,0,0,0]){let r=t.index?t.toNonIndexed():t,o=r.attributes.position,l=r.attributes.normal,a=new k,c=new ve().getNormalMatrix(e),h=yn(n);for(let u=0;u<o.count;u++)a.fromBufferAttribute(o,u).applyMatrix4(e),this.p.push(a.x,a.y,a.z),a.fromBufferAttribute(l,u).applyMatrix3(c).normalize(),this.n.push(a.x,a.y,a.z),this.c.push(...h),this.a.push(...s);return this}ball(t,e,n,s,r,o,l,a,c=0){return this.geo(Mu,new At().compose(new k(t,e,n),new Re().setFromAxisAngle(new k(0,0,1),c),new k(s,r,o)),l,a)}limb(t,e,n,s,r,o){let l=new k(e[0]-t[0],e[1]-t[1],e[2]-t[2]),a=l.length(),c=new Re().setFromUnitVectors(new k(0,1,0),l.normalize()),h=new pn(s,n,a,8,1).translate(0,a/2,0);return this.geo(h,new At().compose(new k(...t),c,new k(1,1,1)),r,o)}build(){let t=new Ee;return t.setAttribute("position",new kt(this.p,3)),t.setAttribute("normal",new kt(this.n,3)),t.setAttribute("color",new kt(this.c,3)),t.setAttribute("aJ",new kt(this.a,4)),t}},Mu=new _n(1,14,10),rs=(i,t,e)=>[Ut(i[0],t[0],e),Ut(i[1],t[1],e),Ut(i[2],t[2],e)],Ti=(i,t,e)=>(e=qt((e-i)/(t-i),0,1),e*e*(3-2*e));qs.prototype.loft=function(i,t,e,n,s,r=0){let o=i.length,l=v=>i[qt(v,0,o-1)],a=[],c=(v,M,_,S,b)=>.5*(2*M+(_-v)*b+(2*v-5*M+4*_-S)*b*b+(3*M-v-3*_+S)*b*b*b);for(let v=0;v<o-1;v++)for(let M=0;M<(v==o-2?t+1:t);M++){let _=M/t;a.push([0,1,2,3,4].map(S=>c(l(v-1)[S]||0,l(v)[S]||0,l(v+1)[S]||0,l(v+2)[S]||0,_)).concat((v+_)/(o-1)))}let h=a.length,u=[],f=[],p=1,m=0;for(let v=0;v<h;v++){let M=a[Math.max(0,v-1)],_=a[Math.min(h-1,v+1)],S=Math.hypot(_[0]-M[0],_[1]-M[1])||1;p=(_[0]-M[0])/S,m=(_[1]-M[1])/S;let b=a[v];for(let y=0;y<e;y++){let w=y/e*6.28318,E=r&&v&&v<h-1?1+r*(Md(v*7.3+y,y*3.1)-.35):1,T=Math.cos(w)*E,A=Math.sin(w)*E;u.push(b[0]-m*T*Math.max(.001,b[2]),b[1]+p*T*Math.max(.001,b[2]),b[4]+A*Math.max(.001,b[3]))}}for(let v=0;v<h-1;v++)for(let M=0;M<e;M++){let _=v*e+M,S=v*e+(M+1)%e;f.push(_,S,_+e,S,S+e,_+e)}let x=new Ee;x.setAttribute("position",new kt(u,3)),x.setIndex(f),x.computeVertexNormals();let g=x.attributes.normal,d=0;{let v=(h>>1)*e;d=g.getZ(v+(e>>2))<0?-1:1}for(let v of f){let M=a[v/e|0],_=v%e/e*6.28318;this.p.push(u[v*3],u[v*3+1],u[v*3+2]),this.n.push(g.getX(v)*d,g.getY(v)*d,g.getZ(v)*d),this.c.push(...n(M[5],Math.cos(_),u[v*3],u[v*3+1])),this.a.push(...s(M[5],u[v*3],u[v*3+1]))}return this};function li(i){let t=new qs,{L:e,h:n,r:s,c:r,b:o=r,leg:l=n*.52,neck:a=.5,na:c=.8,hd:h=.2,sn:u=.16}=i,f=n-s*.92,p=i.W||.8,m=i.lt||s*.26,x=i.nr||s*.56,g=i.nt||h*.78,d=i.tuck??.1,v=i.hang??-.52,M=yn(r),_=yn(o),S=yn(i.snout||r),b=yn(i.nose||"#17120f"),y=e*.4,w=f+s*.3,E=y+Math.cos(c)*a,T=w+Math.sin(c)*a,A=h*1.55+u*1.25,C=Math.cos(v),P=Math.sin(v),N=(Tt,it)=>[E+C*Tt-P*it,T+P*Tt+C*it],F=[[-e*.505,f+s*.2,s*.1,s*.08],[-e*.475,f+s*.14,s*.62,s*p*.52],[-e*.36,f+s*.08,s*.98,s*p*.9],[-e*.2,f+s*.06,s*(1-d*.3),s*p],[0,f+s*(.02+d*.35),s*(.96-d),s*p*1.02],[e*.18,f-s*.03,s*(1.02-d*.3),s*p*1.02],[e*.32,f+s*(.02+(i.hump?.16:0)),s*(1.05+(i.hump?.22:0)),s*p*.88],[Ut(y,E,.04),Ut(w,T,.04)-s*.1,Ut(s,x,.62),Ut(s*p*.8,x*.8,.55)],[Ut(y,E,.38),Ut(w,T,.38),Ut(x,g,.42),Ut(x,g,.45)*.72],[Ut(y,E,.76),Ut(w,T,.76),Ut(x,g,.86),Ut(x,g,.86)*.7]],H=[[.1,.1,.96,.74],[.62,.06,.92,.78],[1.12,-.04,.74,.66]].map(([Tt,it,mt,St])=>[...N(h*Tt,h*it),h*mt,h*St]),q=i.mz||.52;H.push([...N(h*1.45+u*.35,-h*.12),h*q,h*q*.88],[...N(A-u*.12,-h*.16),h*q*.92,h*q*.9],[...N(A+h*.1,-h*.18),h*q*.62,h*q*.66],[...N(A+h*.17,-h*.18),h*.02,h*.02]);let z=F.concat(H),L=z.length-1,O=6.6/L,X=9/L,J=10/L;t.loft(z,4,16,(Tt,it,mt,St)=>{let Wt=rs(M,_,Ti(-.05,-.75,it)*(Tt<J?1:.75));i.back&&(Wt=rs(Wt,yn(i.back),Ti(.5,.95,it)*(Tt<X?1:.4)));let ae=Ti((L-3.4)/L,(L-2.1)/L,Tt);return Wt=rs(Wt,S,ae*(i.snout?1:0)),rs(Wt,b,Ti((L-1.25)/L,(L-.7)/L,Tt)*(it>-.35?1:.5))},Tt=>[Ti(O,X,Tt),y-s*.1,w-s*.1,2]);let tt=[1,y-s*.1,w-s*.1,2];for(let[Tt,it,mt]of[[1,e*.3,0],[0,-e*.345,3.14159]])for(let St of[-1,1]){let Wt=[mt+(St>0?3.14159:0)*(i.bound?.12:1),it,f-s*.3,1],ae=St*s*p*.5,le=f-s*.05,Ze=.012*n,qe=i.sock?yn(i.sock):null,j=yn(i.hoof||"#1d1814"),mn=l*.5,$e=Tt?[[it-.01*n,le,s*.44,s*.22,ae*1.1],[it-.01*n,f-s*.62,s*.33,s*.21,ae*1.12],[it,Math.max(mn+.06*n,f-s*1.08),m*1.55,m*1.3,ae*1.05],[it+.012*n,mn,m*1.02,m*.94,ae],[it+.004*n,mn*.52,m*.66,m*.62,ae],[it+.008*n,.085*n,m*.84,m*.76,ae],[it+.022*n,.045*n,m*.86,m*.78,ae],[it+.03*n,Ze*.2,m*1.04,m*.94,ae]]:[[it-.01*n,le+s*.12,s*.6,s*.24,ae*1.05],[it+.03*n,f-s*.55,s*.52,s*.26,ae*1.12],[it+.035*n,Math.max(mn+.12*n,f-s*1.05),m*2.1,m*1.45,ae*1.06],[it-.055*n,mn*1.02,m*1.12,m*.86,ae],[it-.05*n,mn*.55,m*.72,m*.66,ae],[it-.036*n,.085*n,m*.86,m*.78,ae],[it-.02*n,.045*n,m*.86,m*.78,ae],[it-.012*n,Ze*.2,m*1.04,m*.94,ae]];t.loft($e,3,9,(on,Lt,Dn,ue)=>{let de=rs(M,_,Ti(.5,1,Math.abs(Lt)*0)+0);return qe&&(de=rs(de,qe,Ti(l*.62,l*.42,ue))),ue<.04*n?j:de},()=>Wt)}for(let Tt of[-1,1]){let it=N(h*.86,h*.36);t.ball(it[0],it[1],Tt*h*.66,h*.12,h*.125,h*.075,"#080605",tt);let mt=i.ear||[.62,.17,.34,.7],St=N(h*.12,h*.8);i.trunk||t.geo(yc,new At().compose(new k(St[0]-h*.05,St[1]+h*mt[0]*.42,Tt*h*(.46+Math.sin(mt[3]??.7)*mt[0]*.42)),new Re().setFromEuler(new wn(Tt*(mt[3]??.7),Tt*.5,.3)),new k(h*mt[1]*.7,h*(mt[0]*.72+.1),h*mt[2]*.86)),i.earc||r,tt)}if(i.mane)for(let Tt=0;Tt<15;Tt++){let it=Tt/14,mt=Ut(y-s*.2,E-h*.1,it),St=Ut(w,T,it),Wt=Ut(x,g,it);t.geo(yc,new At().compose(new k(mt-Math.sin(c)*Wt*1.05,St+Math.cos(c)*Wt*1.05,0),new Re().setFromAxisAngle(new k(0,0,1),c-1.3),new k(h*.34,h*.52,h*.11)),i.mane,[Ti(0,.35,it),y-s*.1,w-s*.1,2])}if(i.ruff){let Tt=yn(i.ruff),it=yn(i.ruff2||i.ruff);t.loft([[y-s*.35,w-s*.35,s*.72,s*.6],[Ut(y,E,.25),Ut(w,T,.25)-s*.12,s*1.02,s*.86],[Ut(y,E,.65),Ut(w,T,.65)-s*.05,s*1.06,s*.92],[E-h*.05,T,h*1.55,h*1.32],[E+h*.22,T-h*.02,h*1.3,h*1.14],[E+h*.3,T-h*.03,h*.84,h*.76]].map(mt=>mt.concat(0)),4,26,(mt,St,Wt,ae)=>rs(Tt,it,Ti(.4,1,mt)*(.55+.45*Math.abs(Math.sin(Math.acos(qt(St,-1,1))*23+Wt*31)))),mt=>[Ti(0,.4,mt),y-s*.1,w-s*.1,2],.34)}let W=N(h*.18,h*.72);if(i.antler)for(let Tt of[-1,1]){let it=i.antler,mt=[W[0],W[1],Tt*h*.28],St="#94795a",Wt=le=>[W[0]-Math.sin(le*2.6)*it*.34,W[1]+Math.pow(le,.85)*it*.92,Tt*(h*.28+Math.sin(le*1.9)*it*.46)],ae=mt;for(let le=1;le<=9;le++){let Ze=Wt(le/9);t.limb(ae,Ze,.024*(1-le/12)+.003,.024*(1-(le+1)/12)+.002,St,tt),ae=Ze}for(let[le,Ze,qe]of[[.1,.3,.1],[.3,.3,.16],[.58,.3,.24],[.8,.24,.26]]){let j=Wt(le),mn=[j[0]+it*Ze*.75,j[1]+it*qe*.6,j[2]+Tt*it*.05],$e=[j[0]+it*Ze,j[1]+it*(qe+.12),j[2]+Tt*it*.05];t.limb(j,mn,.016,.011,St,tt).limb(mn,$e,.011,.004,St,tt)}if(i.palm){let le=Wt(.72);t.geo(Mu,new At().compose(new k(le[0]+it*.02,le[1]+it*.02,le[2]),new Re().setFromEuler(new wn(Tt*.85,0,.25)),new k(it*.3,it*.34,.028)),St,tt)}}if(i.horn)for(let Tt of[-1,1]){let[it,mt,St,Wt,ae]=i.horn,le=[W[0],W[1]-h*.06,Tt*h*.24];for(let Ze=1;Ze<=9;Ze++){let qe=Ze/9,j=[W[0]-Math.sin(qe*mt*.5)*Math.sin(qe*mt*.5)*it*St*1.5,W[1]-h*.06+Math.sin(qe*Math.min(mt,2.9)*.62)*it,Tt*(h*.24+qe*Wt)];t.limb(le,j,ae*(1-qe*.8)+.003,ae*(1-(Ze+1)/9*.8)+.002,i.hornc||"#3a322a",tt),le=j}}if(i.trunk){let Tt=yn(r),it=N(h*1.2,-h*.1),mt=[];for(let St=0;St<=7;St++){let Wt=St/7;mt.push([it[0]+Math.sin(Wt*2.2)*h*.55,it[1]-Wt*i.trunk,h*(.36*(1-Wt*.68)+.02),h*(.34*(1-Wt*.68)+.02),0])}t.loft(mt,3,12,(St,Wt,ae,le)=>rs(Tt,[Tt[0]*.7,Tt[1]*.7,Tt[2]*.7],.5+.5*Math.sin(St*90)),()=>[0,it[0],it[1],3]);for(let St of[-1,1]){let Wt=[it[0]-h*.05,it[1]-h*.32,St*h*.4];for(let ae=1;ae<=6;ae++){let le=ae/6,Ze=[it[0]-h*.05+le*h*1.05,it[1]-h*.32-Math.sin(le*2.6)*h*.34,St*h*(.4+le*.16)];t.limb(Wt,Ze,.062*(1-le*.75)+.004,.062*(1-(ae+1)/6*.75)+.003,"#e6dcc6",tt),Wt=Ze}t.geo(Mu,new At().compose(new k(E-h*.3,T-h*.18,St*h*1.12),new Re().setFromEuler(new wn(St*.1,St*.62,-.12)),new k(h*.7,h*1,.045)),i.earc||r,tt)}}if(i.tusk){let Tt=N(A-u*.35,-h*.42);for(let it of[-1,1])t.limb([Tt[0],Tt[1],it*h*.4],[Tt[0]+h*.28,Tt[1]+h*.36,it*h*.52],.016,.005,"#ece2cc",tt)}let Q=i.tail||[.25,.05,.03,r],B=-e*.475,Y=f+s*.44,Z=Q[4]??.75,at=B-Q[0]*.62,xt=Y-Q[0]*Z,wt=yn(Q[3]),ie=yn(Q[6]||Q[3]),Kt=[1,B,Y,3],Gt=Q[5]||Q[2];return t.loft([[B+s*.1,Y+s*.02,Q[1],Q[1],0],[Ut(B,at,.35),Ut(Y,xt,.18),Ut(Q[1],Q[2],.4),Ut(Q[1],Q[2],.4),0],[Ut(B,at,.72),Ut(Y,xt,.62),Q[5]?Math.max(Q[2],Gt*.8):Q[2],Q[5]?Math.max(Q[2],Gt*.8):Q[2],0],[Ut(B,at,.95),Ut(Y,xt,.9),Gt,Gt,0],[at,xt-Gt*1.1,.003,.003,0]],3,9,Tt=>rs(wt,ie,Ti(.62,.78,Tt)),()=>Kt),t.build()}var yc=new _n(1,8,6);function Ev(i){let t=new qs,{h:e,r:n,c:s}=i;for(let a of[-1,1]){let c=[a>0?0:3.14159,0,e*.55,1];t.limb([0,e*.6,a*n*.3],[0,.02,a*n*.3],.018,.013,i.legc,c),t.ball(.04,.012,a*n*.3,.07,.012,.035,i.legc,c)}let r=yn(s),o=yn(i.c2||s),l=yn("#241a18");t.loft([[-n*2.3,e*.6,n*.06,n*.1,0],[-n*1.7,e*.62,n*.34,n*.36,0],[-n*.7,e*.645,n*.8,n*.66,0],[n*.35,e*.65,n*.84,n*.7,0],[n*1.05,e*.7,n*.46,n*.4,0],[n*1.45,e*.82,n*.23,n*.2,0],[n*1.12,e*.96,n*.17,n*.15,0],[n*1.02,e*1.08,n*.16,n*.14,0],[n*1.36,e*1.17,n*.22,n*.19,0],[n*1.74,e*1.145,n*.19,n*.16,0],[n*2.05,e*1.08,n*.1,n*.09,0],[n*2.12,e*1.02,n*.02,n*.02,0]],3,12,(a,c)=>a>.87?l:rs(o,r,Ti(.05,.26,a)),a=>[Ti(.36,.5,a),n*1.05,e*.7,2]);for(let a of[-1,1])t.ball(n*1.52,e*1.18,a*n*.17,.012,.012,.008,"#111",[1,n*1.05,e*.7,2]);return t.build()}function Cv(){let i=new qs;i.ball(0,.06,0,.21,.115,.125,"#8a7c68"),i.ball(-.19,.1,0,.09,.05,.07,"#d8d2c4",[0,0,0,0],-.4),i.ball(0,.11,0,.16,.07,.115,"#5e5346");let t=[1,.14,.1,2];return i.limb([.14,.09,0],[.19,.23,0],.045,.036,"#1d4a34",t),i.ball(.205,.25,0,.058,.048,.044,"#1d5a3c",t),i.ball(.275,.238,0,.045,.013,.026,"#d9a02c",t),i.build()}function Rv(){let i=new qs,t="#56666f";i.ball(0,0,0,1.15,.3,.27,t),i.ball(.1,-.1,0,.95,.21,.22,"#c3ccd0"),i.ball(.95,.02,0,.42,.2,.19,t),i.limb([1.2,-.03,0],[1.55,-.06,0],.075,.05,t),i.limb([-.9,.02,0],[-1.6,.06,0],.17,.05,t,[0,-.9,0,3]),i.ball(-1.72,.07,0,.17,.025,.38,t,[0,-.9,0,3]),i.geo(yc,new At().compose(new k(-.12,.34,0),new Re().setFromEuler(new wn(0,0,.6)),new k(.13,.28,.03)),t);for(let e of[-1,1])i.geo(yc,new At().compose(new k(.5,-.18,e*.26),new Re().setFromEuler(new wn(e*.9,0,.7)),new k(.1,.27,.03)),t);return i.build()}function Pv(){let i=new qs;i.ball(0,0,0,.42,.13,.13,"#3b2c20"),i.ball(.42,.05,0,.12,.085,.08,"#efe9dc"),i.limb([.52,.045,0],[.6,0,0],.025,.006,"#d9a02c"),i.ball(-.46,0,0,.19,.02,.13,"#efe9dc");for(let t of[-1,1])for(let e=0;e<4;e++)i.ball(.02-e*.045,.01,t*(.22+e*.27),.17-e*.022,.018,.17,"#33261b",[0,0,t,4]);return i.build()}var bu=[{id:"deer",name:"Fallow deer",where:"Forests",n:30,herd:5,zone:"forest",v:12,flee:34,pat:3,g:()=>li({L:1.12,h:.95,r:.235,c:"#8f6a48",b:"#d9cab0",back:"#6d4d34",neck:.42,na:.95,hd:.125,sn:.11,lt:.052,ear:[.7,.22,.42],tail:[.16,.035,.02,"#e9e0cd"]})},{id:"stag",name:"Red stag",where:"Forests",n:10,herd:1,zone:"forest",v:13,flee:32,g:()=>li({L:1.5,h:1.32,r:.33,c:"#6b4a34",b:"#9c8262",back:"#4e3525",ruff0:1,neck:.56,na:1,nr:.24,nt:.15,hd:.155,sn:.15,lt:.068,ear:[.6,.2,.4],antler:.78,tail:[.16,.04,.02,"#d8c7a4"]})},{id:"moose",name:"Moose",where:"Snowcap forests",n:5,herd:1,zone:"forest",v:10,flee:22,g:()=>li({L:2.15,h:1.95,r:.5,c:"#43342a",b:"#5b493b",neck:.55,na:.62,hd:.24,sn:.3,lt:.095,hump:1,sock:"#85786a",antler:.95,palm:1,tail:[.1,.03,.02,"#43342a"]})},{id:"bear",name:"Brown bear",where:"Deep forest",n:7,herd:1,zone:"forest",v:9.5,flee:16,g:()=>li({L:1.55,h:1.06,r:.45,c:"#53361f",b:"#46301e",neck:.34,na:.42,nr:.36,nt:.26,hd:.24,sn:.17,lt:.135,W:.92,hump:1,snout:"#8b6a48",mz:.5,tuck:-.04,ear:[.34,.26,.42,.7],tail:[.08,.05,.04,"#53361f"],hoof:"#2a1c12"})},{id:"wolf",name:"Grey wolf",where:"Snowcap forests",n:12,herd:4,zone:"forest",v:13,flee:26,g:()=>li({L:.98,h:.8,r:.2,c:"#7d7a73",b:"#b5afa2",back:"#4c4a47",neck:.3,na:.62,nr:.17,nt:.13,hd:.135,sn:.13,lt:.046,ear:[.55,.24,.24,.3],tail:[.42,.055,.06,"#6b6a66",.85,.05],hoof:"#55524c"})},{id:"fox",name:"Red fox",where:"Forest edges",n:14,herd:1,zone:"forest",v:11,flee:24,g:()=>li({L:.62,h:.42,r:.115,c:"#a35a2e",b:"#ddd2c0",back:"#8a4823",neck:.17,na:.65,nr:.1,nt:.075,hd:.086,sn:.09,lt:.024,ear:[.85,.3,.26,.3],sock:"#2a1c16",tail:[.38,.05,.075,"#a35a2e",.55,.055,"#f1ebe0"],hoof:"#1d1512"})},{id:"boar",name:"Wild boar",where:"Forests",n:14,herd:4,zone:"forest",v:10,flee:20,g:()=>li({L:1.1,h:.78,r:.29,c:"#4a3c30",b:"#3c3027",leg:.32,neck:.24,hang:-.35,tuck:-.02,na:.05,nr:.25,nt:.19,hd:.18,sn:.22,lt:.05,tusk:1,W:.72,ear:[.35,.22,.28,.4],mane:"#2d241d",tail:[.18,.018,.012,"#3c3027"]})},{id:"rabbit",name:"Wild rabbit",where:"Clearings",n:36,herd:4,zone:"forest",v:8,flee:17,hop:1,g:()=>li({L:.3,h:.19,r:.078,c:"#8d7a62",b:"#cfc4b0",neck:.06,na:.6,nr:.06,nt:.045,hd:.055,sn:.035,lt:.02,bound:1,mz:.6,ear:[2,.22,.34,.16],tail:[.03,.022,.026,"#f3eee2",.1,.026]})},{id:"ibex",name:"Mountain ibex",where:"High slopes",n:14,herd:4,zone:"peak",v:9,flee:30,g:()=>li({L:1.12,h:.92,r:.265,c:"#86715a",b:"#cdbfa5",neck:.34,na:.9,nr:.17,nt:.11,hd:.12,sn:.1,lt:.056,horn:[.44,2.9,.75,.1,.026],tail:[.1,.03,.02,"#4a3c30"]})},{id:"zebra",name:"Plains zebra",where:"Amberveld",n:24,herd:7,zone:"savanna",v:14,flee:32,pat:1,g:()=>li({L:1.55,h:1.32,r:.345,c:"#ece6da",neck:.58,na:.86,nr:.23,nt:.15,hd:.165,sn:.18,lt:.066,snout:"#2a2624",mane:"#1d1a19",ear:[.7,.18,.32,.3],tail:[.46,.03,.02,"#ece6da",.95,.05,"#1d1a19"]})},{id:"giraffe",name:"Giraffe",where:"Amberveld",n:9,herd:3,zone:"savanna",v:10,flee:26,pat:2,g:()=>li({L:1.85,h:2.95,r:.52,c:"#dcb878",b:"#ead6ac",leg:1.95,neck:2.25,na:1.18,nr:.34,nt:.16,hd:.21,sn:.24,lt:.095,W:.7,mane:"#8d5a30",ear:[.55,.18,.34],horn:[.16,1.6,.1,.02,.02],tail:[.75,.03,.02,"#dcb878",1.05,.07,"#2b1d14"]})},{id:"elephant",name:"African elephant",where:"Amberveld",n:9,herd:4,zone:"savanna",v:7,flee:15,g:()=>li({L:3,h:2.95,r:1,c:"#7d756d",leg:1.35,neck:.62,na:.42,nr:.8,nt:.58,hd:.6,sn:.1,lt:.27,W:.84,trunk:1.95,earc:"#857c74",tuck:-.05,hang:-.9,mz:.55,hoof:"#a39a8d",snout:"#7d756d",tail:[.8,.05,.025,"#7d756d",1,.05,"#2e2925"]})},{id:"lion",name:"Lion",where:"Amberveld",n:5,herd:2,zone:"savanna",v:13,flee:14,g:()=>li({L:1.45,h:1,r:.29,c:"#c1935a",b:"#dcc094",neck:.32,na:.55,nr:.25,nt:.18,hd:.215,sn:.085,lt:.075,ruff:"#6e4320",mz:.56,hang:-.3,ruff2:"#9a6a34",ear:[.3,.26,.36,.8],tail:[.72,.03,.022,"#c1935a",.8,.055,"#4f3018"],hoof:"#c1935a"})},{id:"gazelle",name:"Gazelle",where:"Amberveld",n:26,herd:8,zone:"savanna",v:16,flee:38,g:()=>li({L:.88,h:.8,r:.175,c:"#ad8455",b:"#ebe2d0",back:"#96703f",neck:.34,na:1,nr:.1,nt:.07,hd:.095,sn:.085,lt:.034,horn:[.27,1.5,.35,.04,.012],hornc:"#2b231d",ear:[.8,.2,.36],tail:[.18,.022,.02,"#2b231d"]})},{id:"cow",name:"Village cow",where:"Kabutarpur",n:14,herd:3,zone:"village",v:5,flee:9,g:()=>li({L:1.62,h:1.32,r:.42,c:"#cdbd9f",b:"#e6dcc8",mz:.62,tuck:-.05,snout:"#a08f7a",neck:.46,na:.42,nr:.3,nt:.18,hd:.2,sn:.2,lt:.075,hump:1,horn:[.24,1.4,-.25,.13,.024],ear:[.5,.2,.4,1.1],tail:[.72,.03,.02,"#d8c8ae",1.1,.06,"#3a2e26"]})},{id:"flamingo",name:"Flamingo",where:"Amberveld lagoon",n:26,herd:26,zone:"lagoon",v:5,flee:16,g:()=>Ev({h:.92,r:.19,c:"#ef8f86",c2:"#d9564f",legc:"#e58f7f"})},{id:"duck",name:"Mallard",where:"Otter River",n:26,herd:4,zone:"river",v:5,flee:13,swim:1,g:Cv},{id:"dolphin",name:"Dolphin",where:"Open sea",n:15,herd:5,zone:"sea",v:9,flee:0,leap:1,g:Rv},{id:"eagle",name:"Golden eagle",where:"Snowcap peaks",n:9,herd:1,zone:"sky",v:11,flee:0,soar:1,g:Pv}],Iv=i=>zn({vertexColors:!0,roughness:.92},{needU:!0,vPars:`attribute vec4 aJ;attribute vec4 aI;varying vec3 vL;float jA(){float a=0.;if(aJ.w>.5&&aJ.w<1.5)a=sin(aI.x+aJ.x)*aI.y*.62;else if(aJ.w>1.5&&aJ.w<2.5)a=(-aI.z+sin(aI.x*2.)*aI.y*.05)*aJ.x;else if(aJ.w>2.5&&aJ.w<3.5)a=sin(uTime*1.7+aI.w*9.)*.16;return a;}
mat2 jR(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}`,vNrm:"{float a=jA();objectNormal.xy=jR(a)*objectNormal.xy;}",vert:"vL=position;{float a=jA();transformed.xy=jR(a)*(transformed.xy-aJ.yz)+aJ.yz;if(aJ.w<.5||aJ.w>1.5)transformed.y+=abs(sin(aI.x))*aI.y*.05;if(aJ.w>3.5){float f=sin(uTime*2.2+aI.w*20.)*aI.y;transformed.y+=abs(position.z)*abs(position.z)*(.16+f*.55);}}",fPars:"varying vec3 vL;",col:`{vec4 n=texture2D(uNoise,vec2(vL.x*1.3+vL.z*.6,vL.y*1.5)),f=texture2D(uNoise,vec2(vL.x*2.2,vL.y*9.+vL.z*3.));${i==1?"float s=sin((vL.x*1.0+abs(vL.y-.9)*.35)*26.+n.r*2.2);if(vL.y<.62)s=sin(vL.y*48.+n.r*2.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.016,.015),smoothstep(-.02,.16,s)*step(.35,diffuseColor.r));":i==2?"vec2 q=vec2(vL.x,vL.y+vL.z*.6)*3.9+n.rg*.5;vec2 i=floor(q),g=fract(q);float d1=9.,d2=9.;for(int a=-1;a<2;a++)for(int b=-1;b<2;b++){vec2 o=vec2(float(a),float(b));float d=length(o+vec2(h1(i+o),h1(i+o+7.))-g);if(d<d1){d2=d1;d1=d;}else d2=min(d2,d);}diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.34,.15,.055),smoothstep(.10,.17,d2-d1)*smoothstep(.75,1.15,vL.y)*step(.4,diffuseColor.r));":i==3?"vec2 q=vL.xy*13.+n.rg*2.;vec2 i=floor(q),g=fract(q)-.5;float sp=smoothstep(.30,.18,length(g+(h1(i)-.5)*.4))*step(.45,h1(i+3.))*smoothstep(.62,.72,vL.y)*step(vL.x,.42);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.68,.52),sp);":""}diffuseColor.rgb*=.72+.36*n.r+.26*f.g;}`,ao:"reflectedLight.indirectDiffuse*=.62+.38*smoothstep(-.7,.5,inverseTransformDirection(normal,viewMatrix).y);"}),_c=class{constructor(t,e){let n=this.R=Ge(6060);this.g=new hn,t.add(this.g),this.list=[];let s=[];for(let o of e)(o.set=="wild"||o.set=="dirt")&&o.p.forEach(l=>s.push([l[0],l[1],o.name=="Safari Track"]));let r=o=>{for(let l=0;l<900;l++){let a,c;if(o=="forest"){if(n()<.65){let u=s[n()*s.length|0];if(u[2])continue;a=u[0]+(n()-.5)*90,c=u[1]+(n()-.5)*90}else a=-1100+n()*2e3,c=-820+n()*1130;let h=Le(a,c);if(K.forest[h]>.35&&K.slope[h]<.42&&K.sd[h]>8&&K.h[h]<120&&K.rd[h]>3)return[a,c]}else if(o=="savanna"){if(n()<.6){let u=s[n()*s.length|0];if(!u[2])continue;a=u[0]+(n()-.5)*130,c=u[1]+(n()-.5)*130}else a=-1840+n()*540,c=-320+n()*420;let h=Le(a,c);if(K.sandB[h]>200&&K.sd[h]>12&&K.slope[h]<.38&&K.rd[h]>3)return[a,c]}else if(o=="village"){a=-160+n()*250,c=150+n()*270;let h=Le(a,c);if(K.villB[h]>200&&K.sd[h]>6&&K.rd[h]>3&&K.slope[h]<.35)return[a,c]}else if(o=="peak"){a=-1100+n()*2e3,c=-420+n()*650;let h=Le(a,c);if(K.h[h]>70&&K.slope[h]<.62)return[a,c]}else if(o=="lagoon"){a=-1597+(n()-.5)*70,c=-38+(n()-.5)*70;let h=Le(a,c);if(K.h[h]>-.42&&K.h[h]<.7)return[a,c]}else if(o=="river"){let h=K.river[n()*K.river.length|0];if(a=h[0]+(n()-.5)*18,c=h[1]+(n()-.5)*18,K.h[Le(a,c)]<-.8&&Math.abs(c)<330)return[a,c]}else if(o=="sea"){let h=[[-420,420],[60,560],[-700,-560],[540,200],[-1180,240],[980,90]][n()*6|0];if(a=h[0]+(n()-.5)*160,c=h[1]+(n()-.5)*160,K.h[Le(a,c)]<-7)return[a,c]}else if(o=="sky"&&(a=-1e3+n()*1800,c=-420+n()*620,Ve(a,c)>60))return[a,c]}return null};this.kinds=bu.map((o,l)=>{let a=o.g(),c=new Pn(a,Iv(o.pat||0),o.n),h=new vn(new Float32Array(o.n*4),4);h.setUsage(ui),a.setAttribute("aI",h),c.instanceMatrix.setUsage(ui),c.castShadow=!o.swim&&!o.leap,c.receiveShadow=!0,c.frustumCulled=!1,c.count=0,this.g.add(c);let u=null;for(let f=0;f<o.n;f++){if((f%o.herd==0||!u)&&(u=r(o.zone)),!u)continue;let p=u[0],m=u[1];if(o.herd>1&&o.zone!="lagoon")for(let x=0;x<20;x++){let g=u[0]+(n()-.5)*(6+o.herd*2.6),d=u[1]+(n()-.5)*(6+o.herd*2.6);if(this.ok(o,g,d)){p=g,m=d;break}}else if(o.zone=="lagoon"){let x=r("lagoon");x&&(p=x[0],m=x[1])}this.list.push({s:o,si:l,x:p,z:m,hx:u[0],hz:u[1],a:n()*6.28,ta:n()*6.28,v:0,tv:0,gz:0,tg:0,t:n()*4,ph:n()*6,k:n(),sc:.88+n()*.24,y:Ve(p,m),al:0})}return{s:o,m:c,I:h}})}ok(t,e,n){let s=Le(e,n),r=K.h[s];return t.swim?r<-.6&&we(K.rd,e,n)>-9:t.leap?r<-6:t.soar?!0:t.zone=="lagoon"?r>-.5&&r<.9:r<.8||K.occ[s]||K.slope[s]>(t.zone=="peak"?.9:.62)?!1:t.zone=="savanna"?K.sandB[s]>120:t.zone=="village"?K.villB[s]>120:K.cityD[s]>14&&we(K.rd,e,n)>-1}update(t,e,n,s,r,o=620){let l=this.R,a=this.kinds.map(()=>0),c=new At,h=new k,u=new k,f=new k,p=new k(0,1,0),m=[];for(let x of this.list){let g=x.s,d=x.x-e.x,v=x.z-e.z,M=d*d+v*v,_=g.leap||g.soar?1100:o*(g.id=="elephant"||g.id=="giraffe"?1.5:1);if(M>_*_||e.y>700)continue;let S=x.x,b=x.z,y,w=0;if(g.soar){let P=s*.09*(1+x.k*.5)+x.ph,N=46+x.k*60;S=x.hx+Math.cos(P)*N,b=x.hz+Math.sin(P)*N,y=Math.max(0,Ve(x.hx,x.hz))+42+x.k*46+Math.sin(s*.2+x.ph)*8,x.a=P+Math.PI/2,x.v=1,x.y=y,x.fx=S,x.fz=b}else if(g.leap){let P=s*.055+x.hx*.01,N=70,F=x.k*7;S=x.hx+Math.cos(P)*N+Math.cos(x.ph)*5,b=x.hz+Math.sin(P)*N+Math.sin(x.ph)*5;let H=(s*.62+x.ph*1.7)%6.283;y=Math.sin(H)*1.9-1.15,w=Math.cos(H)*.62,x.a=P+Math.PI/2,x.v=6,x.fx=S,x.fz=b,y<-.75&&(y-=1)}else{let P=!1;if(n){let F=x.x-n.x,H=x.z-n.z,q=Math.hypot(F,H),z=g.flee*(.55+Math.min(1,Math.abs(n.v)/16)*.75);q<z&&(P=!0,x.ta=Math.atan2(H,F)+(x.k-.5)*.9,x.tv=g.v*(.85+x.k*.3),x.t=1.6+x.k*2,x.tg=0,q<2.6&&(x.x+=F/(q||1)*3*t*8,x.z+=H/(q||1)*3*t*8))}if(x.t-=t,x.t<=0&&!P){let F=l();if(x.t=2.5+l()*6,F<.52)x.tv=0,x.tg=l()<.78?1:0;else{let H=Math.hypot(x.hx-x.x,x.hz-x.z);x.tv=g.v*(.075+l()*.06),x.tg=0,x.ta=H>26?Math.atan2(x.hz-x.z,x.hx-x.x)+(l()-.5):x.a+(l()-.5)*2.2}r&&l()<.6&&(x.tv=0,x.tg=0)}x.v+=(x.tv-x.v)*Math.min(1,t*(P?5:1.6)),x.gz+=(x.tg-x.gz)*Math.min(1,t*2);let N=Math.atan2(Math.sin(x.ta-x.a),Math.cos(x.ta-x.a));if(x.a+=N*Math.min(1,t*(P?5.5:1.8)),x.v>.05){let F=x.x+Math.cos(x.a)*x.v*t,H=x.z+Math.sin(x.a)*x.v*t;this.ok(g,F,H)?(x.x=F,x.z=H):(x.ta=x.a+(x.k<.5?1:-1)*(1.1+l()),x.a+=(x.k<.5?1:-1)*t*3,this.ok(g,x.x,x.z)||(x.x+=(x.hx-x.x)*t*.5,x.z+=(x.hz-x.z)*t*.5))}if(S=x.x,b=x.z,y=g.swim?Math.sin(s*1.4+x.ph)*.02:K.rd[Le(S,b)]<3?cn(S,b)+.03:Ve(S,b),!g.swim){let H=Ve(S+Math.cos(x.a)*.6,b+Math.sin(x.a)*.6),q=Ve(S-Math.cos(x.a)*.6,b-Math.sin(x.a)*.6);w=qt((H-q)/(2*.6),-.6,.6),g.hop&&x.v>.6&&(y+=Math.abs(Math.sin(x.ph))*.16)}x.fx=S,x.fz=b}x.ph+=t*(g.soar||g.leap?0:Math.min(16,2.2+x.v*(g.hop?2.4:1.5/Math.max(.5,g.v*.09))))*(x.v>.06?1:0),x.y=y;let E=a[x.si]++,T=this.kinds[x.si];h.set(Math.cos(x.a)*Math.cos(w),Math.sin(w),Math.sin(x.a)*Math.cos(w)).normalize(),f.crossVectors(h,p).normalize(),u.crossVectors(f,h);let A=x.sc;c.makeBasis(h.multiplyScalar(A),u.multiplyScalar(A),f.multiplyScalar(A)).setPosition(S,y-(g.swim||g.leap||g.soar?0:.02),b),c.toArray(T.m.instanceMatrix.array,E*16);let C=g.soar?.55:qt(x.v/(g.v*.42),0,1.15)*(g.hop?1.2:1);T.I.array.set([x.ph,C*(g.swim?0:1),x.gz*(g.swim?.35:g.zone=="lagoon"?1.5:.98),x.k],E*4),M<4900&&m.push([x,Math.sqrt(M)])}return this.kinds.forEach((x,g)=>{x.m.count=a[g],x.m.visible=a[g]>0,a[g]&&(x.m.instanceMatrix.needsUpdate=!0,x.I.needsUpdate=!0)}),m}};var He=(i,t,e)=>new At().makeTranslation(i,t,e),fp=i=>new At().makeRotationX(i),Wn=i=>new At().makeRotationZ(i);function dp(){let i=new Mn,t="#f0641e",e="#141618",n="#b9c0c5",s="#f1efe8",r=(c,h,u)=>{i.geo(new Ki(h-u*.62,u*.62,10,30),He(c,h,0),e,.95);for(let f=0;f<34;f++){let p=f/34*6.283;for(let m of[-1,1])i.geo(new rn(.045,.035,u*.45),He(c,h,0).multiply(Wn(p+(m>0?.09:0))).multiply(He(0,h-.012,m*u*.32)),"#0b0c0d",.98)}i.geo(new Ki(h-u*1.35,.014,6,30),He(c,h,0),"#2b5fa8",.35,.6);for(let f=0;f<14;f++)i.geo(new pn(.004,.004,(h-u*1.35)*2,4),He(c,h,0).multiply(Wn(f/14*3.1416)),n,.3,.9);i.geo(new pn(.05,.05,.14,12).rotateX(Math.PI/2),He(c,h,0),n,.3,.9),i.geo(new pn(.13,.13,.006,20).rotateX(Math.PI/2),He(c,h,.07),"#8d9499",.25,.95)};r(-.7,.335,.12),r(.74,.355,.095);for(let c of[-1,1])i.beam([.74,.355,c*.09],[.46,1.02,c*.09],.045,.05,"#d6a834",.3,.8),i.beam([.66,.55,c*.09],[.46,1.02,c*.09],.062,.066,e,.4,.3),i.beam([-.7,.335,c*.085],[-.14,.42,c*.07],.05,.045,n,.35,.85);i.beam([.45,.98,0],[.02,.7,0],.07,.09,"#22262a",.4,.6),i.beam([.4,.86,0],[.12,.36,0],.06,.07,"#22262a",.4,.6),i.beam([.02,.74,0],[-.12,.38,0],.06,.09,"#22262a",.4,.6),i.geo(new rn(.36,.26,.2),He(.04,.43,0),"#43494e",.45,.7),i.geo(new pn(.085,.095,.22,14),He(.13,.6,0).multiply(Wn(-.25)),"#8d9499",.4,.8);for(let c=0;c<4;c++)i.geo(new pn(.112,.112,.012,14),He(.125+c*.012,.55+c*.04,0).multiply(Wn(-.25)),"#777d82",.4,.8);i.geo(new _n(1,16,10),new At().compose(new k(.22,.88,0),new Re().setFromAxisAngle(new k(0,0,1),.18),new k(.26,.12,.12)),t,.3,.05);for(let c of[-1,1])i.geo(new _n(1,12,8),new At().compose(new k(.36,.76,c*.12),new Re().setFromAxisAngle(new k(0,0,1),.7),new k(.24,.1,.035)),t,.3,.05),i.geo(new rn(.36,.15,.012),He(-.42,.82,c*.1).multiply(Wn(-.12)),s,.5);i.geo(new rn(.72,.055,.15),He(-.22,.935,0).multiply(Wn(-.05)),e,.85),i.geo(new rn(.52,.022,.15),He(-.8,.96,0).multiply(Wn(-.22)),t,.35,.05),i.geo(new rn(.5,.022,.13),He(.83,.8,0).multiply(Wn(-.16)),t,.35,.05),i.geo(new rn(.035,.21,.17),He(.57,1,0).multiply(Wn(.38)),s,.45),i.box(.6,.93,0,.03,.07,.11,"#fff4d6",0,.1,0,8),i.box(-1.03,.965,0,.02,.04,.09,"#ff1a10",0,.2,0,4),i.beam([.44,1.1,-.4],[.44,1.1,.4],.026,.026,n,.3,.8);for(let c of[-1,1])i.beam([.43,1.1,c*.3],[.42,1.1,c*.42],.042,.042,e,.9);i.beam([.16,.52,.13],[-.1,.44,.15],.035,.035,n,.25,.95),i.beam([-.1,.44,.15],[-.62,.8,.14],.06,.06,"#c5cbd0",.25,.95);let o="#1f3a5c",l="#f0641e",a="#23272d";for(let c of[-1,1])i.geo(new Ii(.082,.34,5,10),He(0,.97,c*.15).multiply(Wn(-1.22)),a,.8),i.geo(new Ii(.062,.34,5,10),He(.1,.68,c*.175).multiply(Wn(-.3)),a,.8),i.geo(new rn(.29,.1,.1),He(.1,.42,c*.18),e,.7),i.geo(new rn(.12,.28,.115),He(.03,.56,c*.18).multiply(Wn(-.12)),"#e9e6dc",.5),i.geo(new Ii(.055,.25,5,10),He(.05,1.36,c*.25).multiply(Wn(.95)).multiply(fp(c*.35)),o,.85),i.geo(new Ii(.045,.24,5,10),He(.29,1.2,c*.33).multiply(Wn(1.05)),o,.85),i.geo(new _n(.055,10,8),He(.43,1.12,c*.34),e,.8);return i.geo(new Ii(.165,.32,6,14),He(-.1,1.25,0).multiply(Wn(-.38)).multiply(new At().makeScale(.82,1,1.05)),o,.85),i.geo(new rn(.03,.2,.34),He(.06,1.3,0).multiply(Wn(-.38)),s,.7),i.geo(new _n(.09,10,8),He(.04,1.5,0),a,.8),i.geo(new _n(.145,18,14).scale(1.12,1.02,.92),He(.08,1.66,0),l,.22,.1),i.geo(new _n(.135,14,10).scale(.7,.5,.86),He(.165,1.67,0),"#0a0d12",.06,.3),i.geo(new rn(.17,.018,.19),He(.23,1.775,0).multiply(Wn(.12)),s,.4),i.geo(new rn(.1,.07,.12),He(.2,1.575,0),l,.3),i.mesh()}function pp(){let i=new Mn,t=6.4,e=16,n=1.12,s=u=>n*(u<.5?.93+.14*u:Math.sqrt(Math.max(0,1-Math.pow((u-.5)/.5,2.4)))),r=u=>-.42+(u>.55?Math.pow((u-.55)/.45,2)*.62:0),o=u=>.52+u*u*.34,l=u=>(u-.5)*t,a=u=>{let f=s(u),p=r(u),m=o(u);return[[0,p],[f*.62,p+.2],[f*.9,Math.max(p+.24,.04)],[f,m-.1],[f*.985,m]]};for(let u=0;u<e;u++){let f=u/e,p=(u+1)/e,m=a(f),x=a(p);for(let g of[-1,1])for(let d=0;d<4;d++){let v=d<1||d==1?"#e9e6dc":d==2?"#12324a":"#ece8dc";i.quad([l(f),m[d][1],m[d][0]*g],[l(p),x[d][1],x[d][0]*g],[l(p),x[d+1][1],x[d+1][0]*g],[l(f),m[d+1][1],m[d+1][0]*g],v,.22,.08)}for(let g of[-1,1])f>=.62?i.quad([l(f),o(f),0],[l(p),o(p),0],[l(p),o(p),s(p)*.985*g],[l(f),o(f),s(f)*.985*g],"#f3efe4",.3):i.quad([l(f),o(f),s(f)*.985*g],[l(p),o(p),s(p)*.985*g],[l(p),o(p)-.02,s(p)*.78*g],[l(f),o(f)-.02,s(f)*.78*g],"#a5713f",.45);if(f<.62){i.quad([l(f),.06,-s(f)*.78],[l(p),.06,-s(p)*.78],[l(p),.06,s(p)*.78],[l(f),.06,s(f)*.78],u%2?"#8f6238":"#9c6c40",.7);for(let g of[-1,1])i.quad([l(f),.06,s(f)*.78*g],[l(p),.06,s(p)*.78*g],[l(p),o(p)-.02,s(p)*.78*g],[l(f),o(f)-.02,s(f)*.78*g],"#ded8c8",.6)}}i.quad([-t/2,-.42,0],[-t/2,-.18,-n*.58],[-t/2,.52,-n*.93],[-t/2,.52,n*.93],"#e9e6dc",.3),i.tri([-t/2,-.42,0],[-t/2,.52,n*.93],[-t/2,-.18,n*.58],"#e9e6dc",.3),i.quad([l(.62),.06,-.86],[l(.62),.06,.86],[l(.62),.72,.86],[l(.62),.72,-.86],"#ded8c8",.6),i.quad([.98,.7,-.84],[.98,.7,.84],[.52,1.3,.66],[.52,1.3,-.66],"#1b2f3a",.05,.4);for(let u of[-1,1])i.quad([.98,.7,.84*u],[.52,1.3,.66*u],[.02,1.16,.84*u],[.14,.62,.92*u],"#1b2f3a",.05,.4),i.beam([.98,.7,.84*u],[.52,1.31,.66*u],.03,.03,"#c9ced2",.25,.95);i.beam([.52,1.31,-.66],[.52,1.31,.66],.03,.03,"#c9ced2",.25,.95),i.box(.62,.06,.36,.36,.78,.62,"#22303a",0,.6),i.geo(new Ki(.15,.018,8,20),He(.38,.86,.36).multiply(new At().makeRotationY(Math.PI/2)).multiply(fp(-.5)),"#1a1a1a",.5);for(let u of[-.42,.38])i.box(-.16,.06,u,.46,.36,.5,"#efe9da",0,.75),i.box(-.4,.4,u,.13,.5,.5,"#efe9da",0,.75);i.box(-1.9,.06,0,.62,.4,1.55,"#efe9da",0,.75),i.box(-2.22,.4,0,.14,.34,1.55,"#12324a",0,.75),i.box(-3.42,.1,0,.42,.62,.46,"#1a1d20",0,.35,.2),i.box(-3.44,.72,0,.46,.12,.5,"#c23327",0,.35,.2),i.box(-3.44,-.62,0,.16,.78,.13,"#1a1d20",0,.45,.4),i.geo(new pn(.15,.15,.05,12).rotateZ(Math.PI/2),He(-3.62,-.52,0),"#9aa1a6",.3,.9);for(let u of[-1,1])i.box(2.55,.74,u*.26,.1,.06,.12,u>0?"#25d366":"#ff2a1c",0,.2,0,5);i.cyl(-2.95,.5,.72,.02,.016,1.15,"#c9ced2",6,.3,.9),i.box(-2.95,1.62,.72,.09,.09,.09,"#fff4d6",0,.2,0,7);let c="#d9471f",h="#c98e68";i.geo(new Ii(.17,.34,6,12),He(-.14,.82,.38).multiply(new At().makeScale(.8,1,1)),c,.8),i.geo(new _n(.12,14,10).scale(1,1.12,.92),He(-.09,1.3,.38),h,.6),i.geo(new _n(.128,14,8,0,6.3,0,1.5),He(-.1,1.33,.38),"#f1efe8",.7),i.geo(new rn(.14,.015,.16),He(.04,1.355,.38),"#f1efe8",.7);for(let u of[-1,1])i.geo(new Ii(.045,.42,5,8),He(.12,.98,.38+u*.17).multiply(Wn(1.25)),h,.65);for(let u of[-1,1])i.geo(new Ii(.07,.36,5,8),He(.1,.5,.38+u*.11).multiply(Wn(1.45)),"#d8cdb4",.8);return i.mesh()}var Mc=class{constructor(t,e=420){this.n=e,this.i=0,this.d=[...Array(e)].map(()=>({t:9,l:1}));let n=new Ee;this.p=new Cn(new Float32Array(e*3),3),this.c=new Cn(new Float32Array(e*4),4),this.z=new Cn(new Float32Array(e),1);for(let[s,r]of[["position",this.p],["aC",this.c],["aZ",this.z]])r.setUsage(ui),n.setAttribute(s,r);this.u={uPx:{value:900}},this.m=new Qs(n,new Ke({uniforms:{...Bt,...this.u},transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 aC;attribute float aZ;varying vec4 k;uniform float uPx;void main(){vec4 v=modelViewMatrix*vec4(position,1.);k=aC;gl_Position=projectionMatrix*v;gl_PointSize=clamp(aZ*uPx/-v.z,0.,260.);}",fragmentShader:"varying vec4 k;uniform vec3 uHor,uZen,uSunC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),1.4)*k.a;if(a<.004)discard;gl_FragColor=vec4(k.rgb*(uHor*.7+uZen*.45+uSunC*.12),a);}"})),this.m.frustumCulled=!1,this.m.renderOrder=23,t.add(this.m)}add(t,e,n,s,r,o,l,a,c,h=.5,u=0){let f=this.d[this.i=(this.i+1)%this.n];Object.assign(f,{x:t,y:e,z:n,vx:s,vy:r,vz:o,c:l,s:a,l:c,a:h,g:u,t:0})}update(t){let e=0;this.d.forEach((n,s)=>{if(n.t<n.l){e=1,n.t+=t,n.vy-=n.g*t;let r=Math.exp(-t*(n.g?.4:1.6));n.vx*=r,n.vz*=r,n.g||(n.vy*=r),n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t;let o=Math.min(1,n.t/n.l);this.p.setXYZ(s,n.x,n.y,n.z),this.c.setXYZW(s,...n.c,n.a*(1-o)*Math.min(1,o*8)),this.z.setX(s,n.s*(n.g?1:.5+o*1.5))}else this.z.setX(s,0)}),this.m.visible=!!e,e&&(this.p.needsUpdate=this.c.needsUpdate=this.z.needsUpdate=!0)}},bc=class{constructor(t,e=90){this.n=e,this.L=[];let n=new Ee;this.p=new Cn(new Float32Array(e*9),3),this.a=new Cn(new Float32Array(e*9),3),n.setAttribute("position",this.p),n.setAttribute("aA",this.a);let s=[];for(let r=1;r<e;r++){let o=r*3;for(let l of[0,1])s.push(o-3+l,o-2+l,o+l,o-2+l,o+1+l,o+l)}n.setIndex(s),this.m=new Pe(n,new Ke({uniforms:Bt,transparent:!0,depthWrite:!1,side:je,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-8,vertexShader:In+"attribute vec3 aA;varying vec3 k;void main(){k=aA;vWP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}",fragmentShader:In+"varying vec3 k;void main(){float e=abs(k.x),n=texture2D(uNoise,vWP.xz/3.1).g*.6+texture2D(uNoise,vWP.xz/9.).g*.4;float ed=smoothstep(.55,.9,e)*smoothstep(1.,.92,e)*(1.-k.y),mid=(1.-smoothstep(.0,.42,e))*pow(1.-k.y,2.6);float a=clamp((ed*.8+mid*.75)*smoothstep(.44,.66,n+.10*(1.-k.y)-.06*k.y),0.,1.)*k.z*smoothstep(0.,.05,k.y);gl_FragColor=vec4(hpFog(uHor*.8+uZen*.45+uSunC*.18*hpVis(vWP),vWP),a*.72);}"})),this.m.frustumCulled=!1,this.m.renderOrder=7,this.m.visible=!1,t.add(this.m)}clear(){this.L=[],this.m.visible=!1}update(t,e,n,s,r){for(let f of this.L)f.t+=t;let o=Math.cos(s),l=Math.sin(s),a=e-o*2.7,c=n-l*2.7,h=this.L[0];(!h||Math.hypot(h.x-a,h.z-c)>1.5)&&this.L.unshift({x:a,z:c,c:o,s:l,t:0,v:Math.abs(r)}),this.L.length>this.n&&(this.L.length=this.n);let u=this.L;if(u.length<2){this.m.visible=!1;return}this.m.visible=!0;for(let f=0;f<this.n;f++){let p=u[Math.min(f,u.length-1)],m=4.6,x=Math.min(1,p.t/m),g=.8+p.t*2.1,d=Math.min(1,p.v/13)*(f<u.length?1:0);for(let v=-1;v<=1;v++){let M=f*3+v+1;this.p.setXYZ(M,p.x-p.s*g*v,.1,p.z+p.c*g*v),this.a.setXYZ(M,v,x,d)}}this.p.needsUpdate=this.a.needsUpdate=!0}};var Sc=class{constructor(){this.on=!1,this.nb=0,this.nc=0}toggle(t){return this.on=t,t&&!this.c&&this.init(),this.c&&(t?this.c.resume():this.c.suspend()),this.on}init(){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.c=new t,n=this.m=e.createGain();n.gain.value=.55;let s=e.createDynamicsCompressor();n.connect(s),s.connect(e.destination);let r=e.sampleRate*3,o=this.buf=e.createBuffer(1,r,e.sampleRate),l=o.getChannelData(0),a=0;for(let f=0;f<r;f++){let p=Math.random()*2-1;a=(a+.04*p)/1.04,l[f]=p*.32+a*2.2}let c=(f,p,m)=>{let x=e.createBufferSource();x.buffer=o,x.loop=!0;let g=e.createBiquadFilter();g.type=f,g.frequency.value=p,g.Q.value=m;let d=e.createGain();return d.gain.value=0,x.connect(g),g.connect(d),d.connect(n),x.start(0,Math.random()*2),{F:g,g:d}};this.wind=c("lowpass",420,.6),this.rain=c("highpass",1500,.3),this.water=c("bandpass",620,.5),this.roll=c("lowpass",240,.8);let h=this.eg=e.createGain();h.gain.value=0;let u=this.ef=e.createBiquadFilter();u.type="lowpass",u.frequency.value=600,u.Q.value=1.4,u.connect(h),h.connect(n),this.o=[["sawtooth",1,.5],["square",.5,.32],["sawtooth",2.01,.16]].map(([f,p,m])=>{let x=e.createOscillator(),g=e.createGain();return x.type=f,g.gain.value=m,x.connect(g),g.connect(u),x.start(),[x,p]})}tone(t,e,n,s,r="sine",o=0){let l=this.c,a=l.currentTime+o,c=l.createOscillator(),h=l.createGain();c.type=r,c.frequency.setValueAtTime(t,a),c.frequency.exponentialRampToValueAtTime(e,a+n),h.gain.setValueAtTime(0,a),h.gain.linearRampToValueAtTime(s,a+n*.2),h.gain.linearRampToValueAtTime(0,a+n),c.connect(h),h.connect(this.m),c.start(a),c.stop(a+n+.05)}thunder(t,e){if(!this.on||!this.c)return;let n=this.c,s=n.currentTime+t,r=n.createBufferSource(),o=n.createBiquadFilter(),l=n.createGain();r.buffer=this.buf,r.loop=!0,r.playbackRate.value=.5,o.type="lowpass",o.frequency.setValueAtTime(e?900:300,s),o.frequency.exponentialRampToValueAtTime(70,s+3.2),l.gain.setValueAtTime(0,s),l.gain.linearRampToValueAtTime(e?1.5:.7,s+.06),l.gain.exponentialRampToValueAtTime(.001,s+4.4),r.connect(o),o.connect(l),l.connect(this.m),r.start(s),r.stop(s+4.6)}chime(t){!this.on||!this.c||(t?[660,880,1320]:[520,780]).forEach((e,n)=>this.tone(e,e,.22,.16,"triangle",n*.09))}update(t,e){if(!this.on||!this.c)return;let n=this.c.currentTime,s=(c,h,u=.15)=>c.setTargetAtTime(h,n,u);s(this.wind.g.gain,.05+e.wind*.34+Math.min(.25,e.speed*.004)+Math.min(.2,e.height*6e-4)),s(this.wind.F.frequency,300+e.wind*500+e.speed*9),s(this.rain.g.gain,e.rain*.3),s(this.water.g.gain,e.water*.26),s(this.roll.g.gain,e.driving&&e.veh!="boat"?Math.min(.35,e.speed*.008)*(e.ground?1:0):0);let r={car:[46,1.35,.17],bike:[74,3,.13],boat:[52,2.1,.16]}[e.veh]||[50,1.5,.1],o=e.veh=="boat"?0:Math.floor(e.speed/12),l=e.veh=="boat"?e.speed:(e.speed-o*12)*1.7+o*5+4,a=r[0]+l*r[1]*2;for(let[c,h]of this.o)s(c.frequency,Math.max(20,a*h),.07);if(s(this.eg.gain,e.driving?r[2]*(.45+.55*e.gas):0,.1),s(this.ef.frequency,380+l*26+e.gas*700,.08),this.nb-=t,this.nb<=0)if(this.nb=.5+Math.random()*2.6,e.forest>.25&&!e.night&&e.rain<.2&&e.snow<.3){let c=2+Math.random()*4|0,h=2300+Math.random()*2400;for(let u=0;u<c;u++)this.tone(h*(1+Math.random()*.2),h*(.8+Math.random()*.5),.07+Math.random()*.08,.035*e.forest,"sine",u*.13)}else e.sea>.4&&!e.night&&Math.random()<.4&&this.tone(1500,900,.35,.03,"triangle");if(this.nc-=t,this.nc<=0&&(this.nc=.55+Math.random()*.5,e.night&&e.forest>.1&&e.rain<.2&&e.snow<.3))for(let c=0;c<4;c++)this.tone(4300,4250,.045,.022*e.forest,"sine",c*.07)}};var $o=[{id:"deep",veh:"bike",name:"Deepwood Loop",text:"Jumps, roots and timber bridges through the lowland forest. One lap.",trail:"Deepwood Loop",v:[15.5,12.5,9]},{id:"enduro",veh:"bike",name:"Timberline Enduro",text:"Climb from the town edge into the high forest and back to the pass.",trail:"Timberline Enduro",v:[15.5,12.5,9]},{id:"old",veh:"bike",name:"Old Growth Trail",text:"A long point-to-point under the tallest trees in Northwood.",trail:"Old Growth Trail",v:[19,14.5,9]},{id:"river",veh:"boat",name:"Otter River Run",text:"Run the current from the north gorge, across Otter Lake, to the south coast.",river:1,v:[17,13.5,9]},{id:"islands",veh:"boat",name:"Island Hop",text:"Open water: under the Harbor Gate Bridge and round Kingsway, Akari and Southport.",sea:[[-20,108],[95,118],[200,150],[290,165],[430,205],[520,265],[525,385],[525,520],[640,575],[652,700],[560,815],[330,835],[150,795],[40,650],[60,520],[122,420],[120,300],[118,190],[60,108]],v:[19.8,16.5,11]}];function mp(i){for(let t of $o){let e;if(t.trail){let r=i.find(o=>o.name==t.trail);e=r.line.map(o=>[o[0],o[2]]),t.closed=r.loop}else t.river?e=K.river.filter(r=>r[1]>-430&&r[1]<335).map(r=>r.slice()):e=wi(Gs(t.sea))[0].p;t.pts=ri(e,4),t.len=(t.pts.length-1)*4;let n=t.veh=="boat"?t.river?82:120:72,s=Math.round(t.len/n);t.gates=[];for(let r=1;r<=s;r++){let o=Math.min(t.pts.length-1,Math.round(r/s*(t.pts.length-1))),l=t.pts[Math.max(0,o-2)],a=t.pts[Math.min(t.pts.length-1,o+2)],c=Math.hypot(a[0]-l[0],a[1]-l[1])||1;t.gates.push([t.pts[o][0],t.pts[o][1],(a[0]-l[0])/c,(a[1]-l[1])/c])}t.goal=t.v.map(r=>Math.round(t.len/r))}return $o}var wc=class{constructor(t,e){this.o=e,this.run=null;let n=(s,r)=>{let o=new Mn,l=new Mn;for(let a of[-1,1])o.cyl(0,-1.2,a,.05,.04,4.4,"#f3efe4",8,.4,.2),o.box(0,2.2,a,.05,.95,.05,s,0,.4,0,r),l.cyl(0,-.5,a,.62,.5,1.1,s,18,.4,0,r*.5),l.cyl(0,.6,a,.34,.12,1.7,s,16,.4,0,r*.7),l.box(0,2.3,a,.24,.24,.24,"#fff4d6",0,.2,0,r*2);return[o,l]};this.g=[];for(let[s,r]of[["#ffb52e",2.6],["#f1efe8",.35]]){let[o,l]=n(s,r),a=o.mesh(),c=l.mesh();a.visible=c.visible=!1,a.frustumCulled=c.frustumCulled=!1,t.add(a,c);let h=new Mn;h.box(0,3,0,.05,.55,2,s,0,.5,0,r);let u=h.mesh();u.visible=!1,u.frustumCulled=!1,t.add(u),this.g.push({L:a,S:c,B:u})}}place(t,e,n){let s=this.g[t];if(!e){s.L.visible=s.S.visible=s.B.visible=!1;return}let r=n?this.run.river?7:11:2.9,o=n?0:cn(e[0],e[1]);for(let[l,a]of[[s.L,!n],[s.S,n],[s.B,!n]])l.visible=a,l.position.set(e[0],o,e[1]),l.rotation.y=-Math.atan2(e[3],e[2]),l.scale.set(1,1,r),n&&l.scale.set(1.5,1.5,r)}start(t,e){this.run=t,this.i=0,this.t=0,this.cd=3.2,this.last=null;let n=t.pts[1],s=t.pts[5];return e.x=n[0],e.z=n[1],e.ang=Math.atan2(s[1]-n[1],s[0]-n[0]),e.v=e.lat=e.vy=0,e.y=t.veh=="boat"?0:cn(e.x,e.z),this.show(),t}show(){let t=this.run,e=t.veh=="boat";this.place(0,t.gates[this.i],e),this.place(1,t.gates[this.i+1],e)}stop(){this.run=null,this.place(0),this.place(1)}reset(t){let e=this.run;if(!e)return;let n=this.i?e.gates[this.i-1]:[e.pts[1][0],e.pts[1][1],0,0],s=this.i?n:null;if(t.x=n[0],t.z=n[1],s)t.ang=Math.atan2(n[3],n[2]);else{let r=e.pts[1],o=e.pts[5];t.ang=Math.atan2(o[1]-r[1],o[0]-r[0])}t.v=t.lat=t.vy=0,t.y=e.veh=="boat"?0:cn(t.x,t.z)}update(t,e){let n=this.run;if(!n)return null;if(this.cd>0){let u=Math.ceil(this.cd);this.cd-=t;let f=Math.ceil(this.cd);return this.cd<=0?{go:1}:u!=f?{count:f}:{hold:1}}this.t+=t;let s=n.gates[this.i],r=e.x-s[0],o=e.z-s[1],l=r*s[2]+o*s[3],a=Math.abs(-r*s[3]+o*s[2]),c=n.veh=="boat"?n.river?11:17:5.5,h=!1;if(this.last!=null&&this.last<0&&l>=0&&a<c&&(h=!0),Math.hypot(r,o)<(n.veh=="boat"?6:2.6)&&(h=!0),this.last=l,h){if(this.i++,this.last=null,this.i>=n.gates.length){let u=this.t,f=u<=n.goal[0]?"Gold":u<=n.goal[1]?"Silver":u<=n.goal[2]?"Bronze":"Finished";return this.stop(),{done:1,t:u,m:f,r:n}}return this.show(),{gate:this.i}}return{run:1,missed:l>22}}};function gp(){let i=document.createElement("canvas");i.width=vt,i.height=Se;let t=i.getContext("2d"),e=t.createImageData(vt,Se),n=e.data,s=(l,a,c)=>[Ut(l[0],a[0],c),Ut(l[1],a[1],c),Ut(l[2],a[2],c)];for(let l=0;l<Se;l++)for(let a=0;a<vt;a++){let c=l*vt+a,h=K.h[c],u=Ue+a*Ot,f=De+l*Ot,p;if(h<=0){let m=qt(-h/24,0,1),x=Math.pow(m,.55);p=s([92,178,176],[17,62,88],x);let g=Math.min(1,Math.abs(-h*.42%1-.5)*7);h<-2&&(p=p.map(d=>d*(.965+.035*g)))}else{let m=K.sandB[c]/255,x=K.villB[c]/255,g=1-Ye(0,9,K.cityD[c]);p=s([124,148,84],[72,98,58],K.forest[c]*.9),p=s(p,[156,150,104],Ye(30,75,h)*.55),p=s(p,[150,143,134],Ye(.5,.9,K.slope[c])*.8+Ye(70,110,h)*.35),p=s(p,[240,244,248],Ye(88,135,h+K.snowB[c]*.12)*(1-m)),p=s(p,[214,176,112],m*.9),p=s(p,[178,184,96],x*.8),p=s(p,[186,181,168],g),p=s([232,214,172],p,Ye(.8,3,h));let d=K.nx[c],v=K.nz[c],M=Math.sqrt(Math.max(.02,1-d*d-v*v)),_=qt((-d*.62-v*.55+M*.56)/.56,.25,1.5),S=g>.5?1:Ut(.38,1.06,qt(_,0,1.15));p=p.map(b=>b*S*(.82+.18*K.ao[c]))}n[c*4]=p[0],n[c*4+1]=p[1],n[c*4+2]=p[2],n[c*4+3]=255}t.putImageData(e,0,0);let r=document.createElement("canvas");r.width=vt*2,r.height=Se*2;let o=r.getContext("2d");return o.imageSmoothingQuality="high",o.drawImage(i,0,0,r.width,r.height),r}function xp(i,t,e,n){let s=i.getContext("2d"),r=i.width/(vt*Ot);s.save(),s.setTransform(r,0,0,r,(-Ue+Ot/2)*r,(-De+Ot/2)*r),s.lineCap=s.lineJoin="round",s.fillStyle="rgba(74,72,70,.62)";for(let a=0;a<Se;a++)for(let c=0;c<vt;c++)n[a*vt+c]&&K.cityD[a*vt+c]<3&&s.fillRect(Ue+c*Ot-Ot/2,De+a*Ot-Ot/2,Ot,Ot);let o=(a,c,h)=>{s.strokeStyle=h,s.lineWidth=c,s.beginPath(),a.forEach((u,f)=>f?s.lineTo(u[0],u[1]):s.moveTo(u[0],u[1])),s.stroke()},l=t.slice().sort((a,c)=>(a.cls==3)-(c.cls==3)||(c.cls==6)-(a.cls==6));for(let a of l)o(a.p,a.w+4,"rgba(26,34,38,.85)");for(let a of l)o(a.p,a.cls==6?3:a.w,a.cls==3?"#ff9a3c":a.cls==6?"#d9e27a":a.cls==2?"#d5efd0":"#fbf7ea");o(e,5,"#c23327"),s.setLineDash([3,7]),o(e,2.6,"#ffffff"),s.restore()}var It=i=>document.getElementById(i),Lv="http://www.w3.org/2000/svg",oi=(i,t,e)=>{let n=document.createElementNS(Lv,i);for(let s in t)n.setAttribute(s,t[s]);return e&&e.appendChild(n),n},Ln=i=>i.replace(/[&<>]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[t]),vp=i=>{let t=Math.round(i*60)%1440;return String(t/60|0).padStart(2,"0")+":"+String(t%60).padStart(2,"0")};function yp(){let i,t,e,n=[],s=[],r=null,o=0,l=0,a={};a.load=(d,v)=>{It("bar").style.transform=`scaleX(${d})`,v&&(It("stage").textContent=v)},a.fail=()=>{It("stage").textContent="This browser has no WebGL, so the 3D world cannot start. Turn on hardware acceleration, or open the file in Chrome or Edge.",It("load").classList.add("failed")},a.ready=()=>{It("load").classList.add("gone"),setTimeout(()=>It("load").remove(),1200)},a.info=(d,v,M)=>{It("card").hidden=!1,It("card-t").textContent=d,It("card-d").innerHTML=v||"",It("card-a").hidden=!M,It("card-again").hidden=!0};let c=()=>{It("card").hidden=!0,r=null};a.toast=(d,v)=>{let M=It("toast");M.innerHTML=`<b>${Ln(d)}</b> ${Ln(v)}`,M.classList.add("on"),clearTimeout(o),o=setTimeout(()=>M.classList.remove("on"),2800)},a.region=(d,v)=>{let M=It("region");M.innerHTML=`<b>${Ln(d)}</b>${v?`<span>${Ln(v)}</span>`:""}`,M.classList.add("on"),clearTimeout(l),l=setTimeout(()=>M.classList.remove("on"),3600),It("where").textContent=d},a.where=d=>{It("where").textContent!=d&&(It("where").textContent=d)},a.speed=(d,v,M,_)=>{It("kmh").textContent=Math.round(d),It("surf").textContent=v,It("disc").textContent=`${M} of ${_} found`,It("dial").style.strokeDashoffset=251*(1-qt(d/270,0,1))},a.time=d=>{It("clock").textContent=vp(d),It("t-range").value=d,It("t-out").textContent=vp(d)},a.quality=(d,v)=>{document.querySelectorAll("[data-q]").forEach(M=>M.setAttribute("aria-pressed",M.dataset.q==d)),It("q-out").textContent=d=="auto"?`Auto (${v})`:""},a.found=d=>{n.forEach(v=>{v.poi!=null&&v.d.classList.toggle("found",d.has(v.poi))})};let h=d=>`${d/60|0}:${(d%60).toFixed(1).padStart(4,"0")}`;a.air=d=>a.toast("Big air",d.toFixed(1)+" s"),a.wx=d=>{document.querySelectorAll("[data-w]").forEach(v=>{let M=v.dataset.w==d;v.setAttribute("aria-pressed",M),M&&(It("wx").textContent=v.textContent)})};let u=0;a.count=d=>{let v=It("count");v.textContent=d,v.classList.remove("on"),v.offsetWidth,v.classList.add("on"),clearTimeout(u),u=setTimeout(()=>v.classList.remove("on"),900)},a.run=d=>{let v=d.run,M=It("run");if(M.hidden=!v,!v)return;let _=["Gold","Silver","Bronze"].findIndex((S,b)=>d.t<=v.goal[b]);It("run-n").textContent=v.name,It("run-g").textContent=`Gate ${d.i+1} of ${v.gates.length}`,It("run-t").textContent=h(d.t),It("run-m").textContent=_<0?"Finish the run":`${["Gold","Silver","Bronze"][_]} under ${h(v.goal[_]).replace(".0","")}`},a.finish=(d,v,M)=>{a.info(d.m=="Finished"?d.r.name:d.m+" medal",`<p class="who">${Ln(d.r.name)}</p><p class="pay">${h(d.t)}<span>${v?"New best time":"Best "+h(M)}</span></p>`);let _=It("card-again");_.hidden=!1,_.onclick=()=>{c(),i.startRun(d.r.id)},a.runs()},a.runs=()=>{let d=It("runs");d.innerHTML="";for(let v of["bike","boat"]){let M=document.createElement("h2");M.textContent=v=="bike"?"Dirt bike":"Boat",d.appendChild(M),i.RUNS.filter(_=>_.veh==v).forEach(_=>{let S=i.best[_.id],b=S?S<=_.goal[0]?"Gold":S<=_.goal[1]?"Silver":S<=_.goal[2]?"Bronze":"Finished":"",y=document.createElement("button");y.className="runb",y.innerHTML=`<b>${Ln(_.name)}</b><span>${Ln(_.text)}</span><i>${(_.len/1e3).toFixed(1)} km, gold ${h(_.goal[0]).replace(".0","")}${S?`, best ${h(S)} (${b})`:""}</i>`,y.onclick=()=>{y.blur(),It("panel").hidden=!0,document.querySelectorAll("[data-p-open]").forEach(w=>w.setAttribute("aria-expanded",!1)),c(),i.st.view3d||It("v2").click(),i.startRun(_.id)},d.appendChild(y)})}},a.seen=d=>{i&&(It("seen-n").textContent=`${d.size} of ${i.SPECIES.length}`,It("seen").innerHTML=i.SPECIES.map(v=>`<li class="${d.has(v.id)?"y":""}"><b>${Ln(v.name)}</b><span>${Ln(v.where)}</span></li>`).join(""))},a.mode=d=>{let v=i?i.st.veh:"car";document.querySelectorAll("[data-m]").forEach(M=>M.setAttribute("aria-pressed",M.dataset.v?(d=="free"||d=="auto")&&M.dataset.v==v:M.dataset.m==d)),It("game").dataset.mode=d,It("speed").hidden=!(d=="free"||d=="auto"),It("pad-r").hidden=!1,It("hint").textContent={map:"Drag to move, right-drag to rotate, scroll to zoom. Click a road to set a route.",free:v=="boat"?"WASD or arrows to steer, space for a tight turn, R to reset, M for the map.":"WASD or arrows to drive, space for handbrake, R to reset, M for the map.",auto:"Following your route. Press any drive key to take over.",train:"Riding the Harbor Grand Line. M for the map.",tour:"Cinematic tour. M for the map."}[d],It("where").textContent={map:"Whole world",train:"Harbor Grand Line",tour:"Cinematic tour"}[d]||It("where").textContent},a.route=d=>{s=d,e&&e.setAttribute("d",d.length?"M"+d.map(v=>v[0].toFixed(1)+" "+v[1].toFixed(1)).join("L"):"")};let f;a.atlas=(d,v,M)=>{t=v,["land","roads-edge"].forEach(C=>It(C).remove&&(It(C).style.display="none"));let _=oi("image",{x:Ue-Ot/2,y:De-Ot/2,width:vt*Ot,height:qo+Ot,preserveAspectRatio:"none"});_.setAttribute("href",d.toDataURL("image/jpeg",.86)),M.insertBefore(_,M.firstChild);let S=It("new-roads");nu.forEach(([C,P,N])=>{oi("title",{},oi("path",{class:"new-"+C,d:ks(N)},S)).textContent=P}),(K.links||[]).forEach(C=>oi("path",{class:"new-secondary",d:"M"+C.map(P=>P[0].toFixed(1)+" "+P[1].toFixed(1)).join("L")},S)),[...S.querySelectorAll("path")].forEach(C=>{S.insertBefore(oi("path",{d:C.getAttribute("d"),class:"casing"}),S.firstChild)}),document.querySelectorAll("#labels .gap").forEach(C=>C.remove());let y=new Set;document.querySelectorAll("#labels text").forEach(C=>{let P=C.textContent;/LOOP$|Highland scenic|Skyline Summit|Tokyo style|New York style/.test(P)&&!/^EAST HILLS MOUNTAIN/.test(P)&&C.remove()});let w=oi("g",{id:"cycling2"}),E=oi("g",{id:"grand2"});It("labels").before(w,E),ic.forEach(([C,P])=>{oi("path",{d:ks(P),class:"trail"},w)});let T=oi("g",{id:"wild2"});It("labels").before(T),su.forEach(([C,P,N,F])=>{let H=Gs(N,F);C=="forest"&&oi("path",{d:H,class:"fr0"},T),oi("path",{d:H,class:C=="forest"?"fr":"dt"},T)}),[["OTTER RIVER",-470,-262],["DEEPWOOD",-335,150]].forEach(([C,P,N])=>{let F=oi("text",{x:P,y:N,"font-size":24,"text-anchor":"middle",class:"reg"},It("labels"));F.textContent=C});let A=ks(Vo)+"Z";oi("path",{d:A,class:"g0"},E),oi("path",{d:A,class:"g1"},E),e=oi("path",{id:"route2"}),It("labels").before(e),f=oi("path",{d:"M22 0L-15 -15L-7 0L-15 15Z",class:"me2"},M)},a.flat=d=>{i.svg.classList.toggle("far",i.st.dist>1250),f.setAttribute("transform",`translate(${d.x} ${d.z}) rotate(${d.ang*180/Math.PI}) scale(${Math.max(.5,i.st.dist/1100)})`)};let p=It("radar"),m=p.getContext("2d");a.radar=(d,v,M,_)=>{if(!t)return;let S=p.width,b=S/2,y=v.mode=="free"||v.mode=="auto",w=v.mode=="train",E=y?d.x:w?_[0]:v.tx,T=y?d.z:w?_[2]:v.tz,A=y?d.ang+Math.PI/2:v.mode=="map"?v.yaw+Math.PI/2:0,C=y||w?430:qt(v.dist*.9,500,2100),P=S/C,N=t.width/(vt*Ot);if(m.setTransform(1,0,0,1,0,0),m.fillStyle="#113e58",m.fillRect(0,0,S,S),m.translate(b,b),m.rotate(-A),m.scale(P,P),m.translate(-E,-T),m.drawImage(t,Ue-Ot/2,De-Ot/2,vt*Ot,t.height/N),!!i){M.length>1&&(m.strokeStyle="#b76bff",m.lineWidth=5/P*1.6,m.lineJoin="round",m.beginPath(),M.forEach((F,H)=>H?m.lineTo(F[0],F[1]):m.moveTo(F[0],F[1])),m.stroke());for(let F of n)F.poi==null||F.hide||Math.abs(F.x-E)<C*.7&&Math.abs(F.z-T)<C*.7&&(m.fillStyle=F.col,m.beginPath(),m.arc(F.x,F.z,4.5/P*1.3,0,7),m.fill(),m.strokeStyle="#0b1d28",m.lineWidth=2/P,m.stroke());if(i.adv.run){let F=i.adv.run,H=F.gates[i.adv.i];H&&(m.fillStyle="#ffb52e",m.beginPath(),m.arc(H[0],H[1],6/P*1.5,0,7),m.fill())}m.save(),m.translate(d.x,d.z),m.rotate(d.ang),m.scale(1/P*1.5,1/P*1.5),m.beginPath(),m.moveTo(10,0),m.lineTo(-7,-7),m.lineTo(-3,0),m.lineTo(-7,7),m.closePath(),m.fillStyle="#fff",m.fill(),m.strokeStyle="#e8452c",m.lineWidth=2.4,m.stroke(),m.restore(),It("north").style.transform=`rotate(${-A}rad)`}};let x=new k,g=0;return a.tags=(d,v,M)=>{if(g++%2&&v.mode=="map"&&v.dist>900)return;let _=innerWidth,S=innerHeight,b=v.mode!="map",y=v.dist,w=[],E=_<820?96:70;for(let T of n){let A=!T.hide;if(A){x.set(T.x,T.y,T.z);let C=x.distanceTo(d.position);T.kind=="reg"?A=b?!1:y>650||!1:T.kind=="you"?A=!b&&y>300:T.kind=="poi"?A=b?C<520:y<3100:T.kind=="st"?A=b?C<420:y<1500:T.kind=="mis"?A=b?C<300:y<1250:A=b?C<420:y<1150,v.mode=="tour"&&(A=T.kind=="reg"&&C<900&&C>150),A&&(x.project(d),A=x.z<1&&Math.abs(x.x)<1.02&&Math.abs(x.y)<1.02)}if(A){let C=(x.x+1)/2*_,P=(1-x.y)/2*S,N=T.w||(T.w=T.d.offsetWidth||60),F=T.hh||(T.hh=T.d.offsetHeight||24),H=[C-N/2-3,P-F/2-2,C+N/2+3,P+F/2+2];T.kind!="you"&&(w.some(q=>H[0]<q[2]&&H[2]>q[0]&&H[1]<q[3]&&H[3]>q[1])||P<E&&C<360||P>S-215&&C<220)?A=!1:(w.push(H),T.d.style.transform=`translate(${C.toFixed(1)}px,${P.toFixed(1)}px) translate(-50%,-50%)`)}T.on!==A&&(T.on=A,T.d.classList.toggle("on",A),T.d.tabIndex=A?0:-1)}},a.bind=d=>{i=d;let v=d.st,M=d.goal,_=It("tags"),S={};document.querySelectorAll("main table").forEach(B=>{!B.querySelector("th")||B.querySelector("th").textContent!="Given by"||B.querySelectorAll("tbody tr").forEach(Y=>{let Z=[...Y.cells].map(at=>at.textContent);S[Z[1]]={pay:Z[3],time:Z[4],d:Z[5]}})});let b=(B,Y,Z,at,xt,wt,ie,Kt)=>{let Gt=document.createElement(ie?"button":"span");Gt.className="tag "+wt,Gt.innerHTML=xt,ie&&(Gt.onclick=it=>{it.stopPropagation(),ie()}),_.appendChild(Gt);let Tt={kind:B,x:Y,z:Z,y:Math.max(0,d.surfY(Y,Z))+at,d:Gt,...Kt};return n.push(Tt),Tt},y=b("you",0,0,16,"<i></i>You","you"),w=(B,Y,Z,at)=>{r=[B,Y];let xt=d.setRoute(B,Y);a.info(Z,`${at}${xt?`<p class="len">${(xt/1e3).toFixed(1)} km from you</p>`:'<p class="len">No connected road there. Pick a spot closer to a road.</p>'}`,xt>0)};d.REG.forEach(B=>{["Verdant Pass","Otter Lake","Pine Hollow","Deepwood"].includes(B[0])?b("sm",B[2],B[3],14,Ln(B[0]),"sm",null,{lay:"labels"}):b("reg",B[2],B[3],B[0]=="Kingsway"?120:B[0]=="Akari"?150:B[0]=="Old Town"?110:B[0].startsWith("Snow")?210:B[0]=="East Hills"?170:60,`<b>${Ln(B[0])}</b>${B[1]?`<span>${Ln(B[1])}</span>`:""}`,"reg",()=>{d.fly(B[2],B[3],B[4]*2.4,.5)},{lay:"labels"})}),[["Harbor Gate Bridge",252,120],["Kabutar Setu",-42,100],["Harbor Skyway",60,56],["Causeway",-1240,-95],["Coastal Expressway",520,-190],["Eagle's Staircase",760,-200],["Skyline Summit",870,-500],["Glacier Ridge Road",-790,-368],["Highland Ridge Highway",-420,-400],["Ranger Valley Road",-240,-640],["Granite Peak Tunnel",857,-455],["Old Quarry Tunnel",-788,-355],["Otter River Gorge",-542,-250],["Otter River",-318,192],["Deepwood Road",-250,215],["Gorge Road",-330,-200],["Old Growth Road",-272,-742],["Eastwood Road",388,-562]].forEach(([B,Y,Z])=>b("sm",Y,Z,18,Ln(B),"sm",null,{lay:"labels"})),Ho.forEach((B,Y)=>{let[Z,at]=Di(B[0],B[1]);b("poi",Z,at,15,`<em>${B[2]}</em>`,"poi",()=>{w(Z,at,B[4],`<p>${Ln(B[5])}</p>`)},{poi:Y,col:B[3],lay:"poi"}).d.style.setProperty("--c",B[3]),n[n.length-1].d.setAttribute("aria-label",B[4]),n[n.length-1].d.title=B[4]}),d.wild.falls.slice().sort((B,Y)=>Y[3]-B[3]).slice(0,5).forEach(B=>b("sm",B[0],B[2],14,"Waterfall","sm",null,{lay:"labels"})),d.RUNS.forEach(B=>{let Y=B.pts[2];b("st",Y[0],Y[1],10,Ln(B.name),B.veh=="boat"?"bot":"drt",()=>{r=Y,a.info(B.name,`<p class="who">${B.veh=="boat"?"Boat adventure":"Dirt bike adventure"}</p><p>${Ln(B.text)}</p><p class="len">${(B.len/1e3).toFixed(1)} km</p>`);let Z=It("card-again");Z.hidden=!1,Z.textContent="Start run",Z.onclick=()=>{Z.textContent="Try again",c(),d.startRun(B.id)}},{lay:"poi"})}),sc.forEach(B=>{let[Y,Z]=Di(B[0],B[1]);b("st",Y,Z,26,Ln(B[2]+" Station"),"stn",()=>{r=null,a.info(B[2]+" Station","<p>Stop on the Harbor Grand Line. Choose Train below to ride it.</p>")},{lay:"trains"})}),ic.forEach(([B,Y])=>{let[Z,at]=Di(...Y[Y.length>>1]);b("st",Z,at,12,Ln(B),"cyc",()=>w(Z,at,B,"<p>Mountain cycling road.</p>"),{lay:"cycling"})}),d.svg.querySelectorAll("#missions>g").forEach(B=>{let[,Y,Z]=B.getAttribute("transform").match(/translate\(([-\d.]+)[ ,]([-\d.]+)/).map(Number),at=B.querySelector("title").textContent,xt=B.querySelector("circle").getAttribute("fill"),[wt,ie]=at.split(": "),Kt=ie.split(", "),Gt=b("mis",Y,Z,9,`<em>${B.querySelector("text").textContent}</em>`,"mis",()=>w(Y,Z,Kt.length>1?wt:Kt[0],(Kt.length>1?"":`<p class="who">${Ln(wt)}</p>`)+Kt.map(Tt=>{let it=S[Tt]||{};return`<div class="ms">${Kt.length>1?`<h3>${Ln(Tt)}</h3>`:""}<p>${Ln(it.d||"")}</p><p class="pay">${Ln(it.pay||"")}${it.time?`<span>${Ln(it.time)} limit</span>`:""}</p></div>`}).join("")),{lay:"missions",col:xt});Gt.d.style.setProperty("--c",xt),Gt.d.setAttribute("aria-label",at),Gt.d.title=at,B.style.cursor="pointer",B.onclick=()=>Gt.d.click()}),setInterval(()=>{y.x=d.P.x,y.z=d.P.z,y.y=d.P.y+Math.max(6,v.dist*.02),It("fps")},120),It("card-x").onclick=()=>{c(),d.clearRoute()};let E=()=>{if(d.route.length<2)return;c();let B=d.route;d.P.x=B[0][0],d.P.z=B[0][1],d.P.ang=Math.atan2(B[1][1]-B[0][1],B[1][0]-B[0][0]),d.P.v=0,d.setMode("auto")};It("card-go").onclick=E,It("card-warp").onclick=()=>{if(!r)return;let B=r;c(),d.clearRoute(),d.place(B[0],B[1]),d.setMode("free")},document.querySelectorAll("[data-m]").forEach(B=>B.onclick=()=>{B.blur();let Y=B.dataset.m;if(!v.view3d&&Y!="map"&&C(!0),Y=="auto"){if(d.route.length<2){a.toast("No route yet","Click a road or a marker first.");return}E();return}if(Y=="map"&&v.mode=="map"){d.whole();return}if(c(),B.dataset.v){let Z=B.dataset.v,at=v.mode=="map"&&v.dist<900?[v.tx,v.tz]:null;d.adv.run&&d.stopRun(),(v.veh!=Z||Z!="car"&&v.mode=="map")&&d.setVeh(Z,Z=="car"?null:at||(Z=="bike"?[-266,112]:[-560,12])),d.clearRoute()}d.setMode(Y)}),It("run-r").onclick=()=>d.resetRun(),It("run-q").onclick=()=>d.stopRun(),It("snd").onclick=B=>{let Y=d.snd.toggle(!d.snd.on);It("snd").setAttribute("aria-pressed",Y),It("snd").textContent=Y?"Sound on":"Sound off"},It("w-auto").onclick=B=>{let Y=It("w-auto").getAttribute("aria-pressed")!="true";It("w-auto").setAttribute("aria-pressed",Y),d.autoWx(Y)},a.runs();let T=B=>{let Y=It("panel"),Z=!Y.hidden&&Y.dataset.p==B;Y.hidden=Z,Y.dataset.p=B,document.querySelectorAll("[data-s]").forEach(at=>at.hidden=at.dataset.s!=B),document.querySelectorAll("[data-p-open]").forEach(at=>at.setAttribute("aria-expanded",!Z&&at.dataset.pOpen==B))};document.querySelectorAll("[data-p-open]").forEach(B=>B.onclick=()=>T(B.dataset.pOpen)),It("t-range").oninput=B=>{v.play=!1,It("t-play").setAttribute("aria-pressed",!1),d.setHour(+B.target.value),a.time(v.hour)},document.querySelectorAll("[data-h]").forEach(B=>B.onclick=()=>{d.setHour(+B.dataset.h),a.time(v.hour)}),It("t-play").onclick=B=>{v.play=!v.play,B.currentTarget.setAttribute("aria-pressed",v.play)},document.querySelectorAll("[data-w]").forEach(B=>B.onclick=()=>{d.setWx(B.dataset.w),a.wx(B.dataset.w),It("w-auto").setAttribute("aria-pressed",!1),d.autoWx(!1)}),document.querySelectorAll("[data-q]").forEach(B=>B.onclick=()=>d.setQ(B.dataset.q));let A={missions:"missions",races:"races",turfs:"turfs",labels:"labels",newroads:"new-roads",trains:"grand2",cycling:"cycling2",wildroads:"wild2"};document.querySelectorAll("[data-l]").forEach(B=>{let Y=()=>{let Z=B.dataset.l,at=B.checked;d.setLayer(Z,at),n.forEach(xt=>{xt.lay==Z&&(xt.hide=!at)}),A[Z]&&It(A[Z])&&(It(A[Z]).style.display=at?"":"none")};B.onchange=Y,Y()});let C=B=>{d.setView(B),It("v2").textContent=B?"Paper map":"3D world",_.style.display=B?"":"none",!B&&v.mode!="map"&&d.setMode("map"),It("game").classList.toggle("flat",!B)};It("v2").onclick=()=>C(!v.view3d),It("zi").onclick=()=>{M.dist*=.62,d.clampG()},It("zo").onclick=()=>{M.dist*=1.6,d.clampG()},It("rl").onclick=()=>{M.yaw-=Math.PI/4},It("tl").onclick=()=>{M.pitch=M.pitch>1.15?.32:M.pitch>.5?1.42:.72,d.clampG()};let P=B=>{It("game").classList.toggle("clean",B)};It("hide").onclick=()=>{P(!0),a.toast("Interface hidden","Press H or tap to bring it back.")},It("guide").onclick=()=>document.querySelector("main").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});let N=It("gl"),F=new Map,H,q,z,L,O=B=>{if(It("game").classList.contains("clean")){P(!1);return}F.set(B.pointerId,B),B.currentTarget.setPointerCapture(B.pointerId),H=[B.clientX,B.clientY],q=F.size>1,z=B.button==2||B.button==1||B.ctrlKey||B.shiftKey},X=B=>{if(v.view3d)return d.ray(B.clientX,B.clientY);let Y=d.svg.getScreenCTM(),Z=new DOMPoint(B.clientX,B.clientY).matrixTransform(Y.inverse());return[Z.x,Z.y]},J=B=>{let Y=F.get(B.pointerId);if(!Y||(F.set(B.pointerId,B),Math.hypot(B.clientX-H[0],B.clientY-H[1])>6&&(q=!0),!q))return;let Z=B.clientX-Y.clientX,at=B.clientY-Y.clientY;if(v.mode!="map"){v.mode!="tour"&&(d.cs.orb=(d.cs.orb||0)+Z*.006);return}if(F.size==2){let xt=[...F.values()].find(Gt=>Gt!==B),wt=Gt=>Math.hypot(Gt.clientX-xt.clientX,Gt.clientY-xt.clientY),ie=Gt=>Math.atan2(Gt.clientY-xt.clientY,Gt.clientX-xt.clientX),Kt=ie(B)-ie(Y);M.dist*=wt(Y)/(wt(B)||1),M.yaw-=Math.atan2(Math.sin(Kt),Math.cos(Kt)),M.pitch+=at*.0025,d.clampG()}else if(z)M.yaw+=Z*.0055,M.pitch+=at*.0045,d.clampG();else{let xt=v.dist*(v.view3d?.78:1.55)/(v.view3d?innerHeight:innerWidth),wt=Math.cos(v.view3d?v.yaw:-Math.PI/2),ie=Math.sin(v.view3d?v.yaw:-Math.PI/2),Kt=v.view3d?1/Math.max(.35,Math.sin(v.pitch)):1;M.tx+=(wt*at*Kt+ie*Z)*xt,M.tz+=(ie*at*Kt-wt*Z)*xt,v.tx=M.tx,v.tz=M.tz,d.clampG()}},tt=B=>{if(!F.delete(B.pointerId)||q||v.mode!="map"||B.button>0)return;let Y=X(B);Y&&w(Y[0],Y[1],d.regionAt(Y[0],Y[1]),"<p>Waypoint on the nearest road.</p>")};for(let B of[N,d.svg])B.addEventListener("pointerdown",O),B.addEventListener("pointermove",J),B.addEventListener("pointerup",tt),B.addEventListener("pointercancel",Y=>F.delete(Y.pointerId)),B.addEventListener("contextmenu",Y=>Y.preventDefault()),B.addEventListener("wheel",Y=>{if(Y.preventDefault(),v.mode!="map")return;let Z=Math.exp(qt(Y.deltaY,-120,120)*.0021),at=X(Y),xt=M.dist;M.dist*=Z,d.clampG();let wt=M.dist/xt;at&&(M.tx=at[0]-(at[0]-M.tx)*wt,M.tz=at[1]-(at[1]-M.tz)*wt,d.clampG())},{passive:!1});let W={w:"arrowup",a:"arrowleft",s:"arrowdown",d:"arrowright"},Q=(B,Y)=>{if(B.target.matches&&B.target.matches("input"))return;let Z=B.key.toLowerCase();if(Z=W[Z]||Z,!(B.ctrlKey||B.metaKey||B.altKey)){if(Z.startsWith("arrow")||Z==" "&&v.mode!="map"){if(Z==" "&&B.target.tagName=="BUTTON"||document.querySelector("main").getBoundingClientRect().top<innerHeight*.6)return;B.preventDefault(),d.keys[Z]=Y,Y&&(d.cs.orb=0),Y&&v.mode=="auto"&&(d.clearRoute(),d.setMode("free"));return}!Y||B.repeat||(Z=="m"&&d.setMode("map"),Z=="f"&&d.setMode("free"),Z=="r"&&v.mode=="free"&&d.resetRun(),Z=="h"&&P(!It("game").classList.contains("clean")),Z=="q"&&(M.yaw-=.4),Z=="e"&&(M.yaw+=.4),Z=="escape"&&(It("panel").hidden=!0,c()))}};addEventListener("keydown",B=>Q(B,!0)),addEventListener("keyup",B=>Q(B,!1)),addEventListener("blur",()=>{for(let B in d.keys)d.keys[B]=!1}),document.querySelectorAll("#pad button").forEach(B=>{let Y=B.dataset.k;B.onpointerdown=Z=>{B.setPointerCapture(Z.pointerId),d.keys[Y]=!0,v.mode=="auto"&&(d.clearRoute(),d.setMode("free"))},B.onpointerup=B.onpointercancel=()=>d.keys[Y]=!1,B.oncontextmenu=Z=>Z.preventDefault()}),addEventListener("resize",()=>{n.forEach(B=>B.w=0),v.mode=="map"&&v.dist>1700&&d.whole()}),document.fonts&&document.fonts.ready.then(()=>n.forEach(B=>B.w=0)),a.mode("map"),a.time(v.hour)},a}var{F:Qe,G:Jn,H:Ai}=pu,Jo=i=>document.getElementById(i),Su={low:{pr:.8,ms:0,sh:1024,frac:.38,nearR:70,farR:2600,ao:0,ray:0,mir:0,gr:0,bias:2,cl:0,un:0},medium:{pr:1,ms:2,sh:2048,frac:.65,nearR:95,farR:4500,ao:0,ray:1,mir:0,gr:7e3,bias:1.35,cl:1,un:.4},high:{pr:1.25,ms:4,sh:3072,frac:1,nearR:170,farR:9e3,ao:1,ray:1,mir:.5,gr:18e3,bias:1,cl:1,un:.8},ultra:{pr:2,ms:4,sh:4096,frac:1,nearR:300,farR:9e3,ao:1,ray:1,mir:.75,gr:4e4,bias:.6,cl:1,un:1}},Tc={clear:{cloud:.42,fog:4e-5,fogB:.01,wet:0,gloom:0,rain:0,snow:0,wind:.15},cloudy:{cloud:.86,fog:75e-6,fogB:.008,wet:0,gloom:.42,rain:0,snow:0,wind:.35},rain:{cloud:1.05,fog:2e-4,fogB:.004,wet:1,gloom:.8,rain:.6,snow:0,wind:.38},storm:{cloud:1.22,fog:21e-5,fogB:.004,wet:1,gloom:.95,rain:1,snow:0,wind:1},snow:{cloud:.98,fog:26e-5,fogB:.004,wet:0,gloom:.52,rain:0,snow:1,wind:.25},mist:{cloud:.62,fog:36e-5,fogB:.019,wet:.15,gloom:.34,rain:0,snow:0,wind:.06}},wu=[["Amberveld","Savanna island",-1590,-110,270],["Snowcap Highlands","",-760,-250,260],["Pine Hollow","Mountain village",-1010,-95,130],["Verdant Pass","",-560,-60,190],["Otter Lake","",-572,14,50],["Deepwood","Lowland forest",-335,175,125],["Northwood","Forest valley",35,-560,230],["Old Town","",-10,-120,230],["East Hills","",700,-260,330],["Kabutarpur","Village island",-42,290,140],["Kingsway","",320,384,170],["Akari","",729,392,175],["Lighthouse Isle","",-655,545,130],["Southport","Docks",325,660,230]];async function _p(){let i=Jo("map"),t=yp(),e=performance.now();window.HPT=[];let n=async(V,rt)=>{let ut=performance.now();HPT.push(Math.round(ut-e)+" before "+rt),e=ut,t.load(V,rt),await new Promise(gt=>setTimeout(gt,20))},s;try{s=new Ql({canvas:Jo("gl"),antialias:!1,powerPreference:"high-performance",stencil:!1})}catch{t.fail();return}s.toneMapping=Li,s.shadowMap.enabled=!0,s.shadowMap.type=nr,s.shadowMap.autoUpdate=!1,s.autoClear=!0,s.info.autoReset=!1;let r=matchMedia("(pointer:coarse)").matches,o=new URLSearchParams(location.hash.slice(1)),l={};try{l=JSON.parse(localStorage.getItem("harborpoint")||"{}")}catch{}let a=o.get("q")||l.q||"auto",c=a=="auto",h=(()=>{try{let V=s.getContext(),rt=V.getExtension("WEBGL_debug_renderer_info");return V.getParameter(rt?rt.UNMASKED_RENDERER_WEBGL:V.RENDERER)||""}catch{return""}})(),u=/swiftshader|llvmpipe|basic render|software/i.test(h)||r&&(navigator.deviceMemory||8)<=4?"low":r||/intel.*\b(u?hd|gma)\b/i.test(h)?"medium":"high",f=c?u:a,p={...Su[f]};await n(.04,"Reading the map");let m=Sd(i);ou(i),await n(.12,"Raising the mountains"),au(),await n(.28,"Weathering the rock"),lu(11e4),await n(.42,"Cutting the roads"),cu(m),fu(m);let x=du([[-660,-262,50],[-455,-240,50],[-620,120,40],[-920,150,60],[700,-15,50],[560,-230,50]]),g=wi(ks(Vo),6)[0].p.concat([Di(...Vo[0])]);oc(ri(g,8),7);let d=[[196,422],[888,422]],v=[[-158,56],[158,56]];oc(ri(d,8),7),hu(),await n(.52,"Painting the land"),Ed(),Cd();let M=new xs,_=new jn(42,1,1,3e4),S={...Tc.clear},b=new hn,y=new hn,w=new hn,E=new hn;M.add(b,y,w,E);let T=Pd(p);M.add(T.grp);let A=Id(s);M.add(A.dome,A.sun,A.sun.target);let C=Ld();M.add(C.mesh);let P=new lc,N=Dd(s);await n(.6,"Paving and building bridges");let F=zd(m);M.add(F.groups.old,F.groups.new,F.groups.cycle,F.groups.wild,F.groups.dirt,F.struct);let H=ap(x);M.add(H.mesh,up(H.falls));let q=fc(g,{closed:!0,w:6.2,h:9.5,win:16,min:9,rails:[-.75,.75]}),z=fc(d,{w:7.4,h:8.2,win:12,min:12.4,rails:[-2.5,-1,1,2.5],steel:"#4c6a63",col:"#5d7f77"}),L=fc(v,{w:12,h:10,win:10,min:11.5,col:"#d7d9d6",deck:"#2c3036",neon:"#35d0d8"});y.add(q.mesh),M.add(z.mesh,L.mesh),await n(.68,"Raising the city");let O={list:[],add(V){this.list.push(V)},scene:b,roads:m,beams:[],search:[],big:[]},X={mast:[],glow:[]},J=new dc,tt=new Mn,W=Vd(J,tt,X),Q=[],B=[],Y=[];for(let V of W)if(V.park){Q.push(V),tt.box((V[0]+V[2])/2,3.6,(V[1]+V[3])/2,V[2]-V[0],.62,V[3]-V[1],"#50683a",0,.95);let rt=(V[0]+V[2])/2,ut=(V[1]+V[3])/2;tt.box(rt,3.7,ut,V[2]-V[0],.56,3,"#b9a98a",0,.95),tt.box(rt,3.7,ut,3,.56,V[3]-V[1],"#b9a98a",0,.95),tt.cyl(rt,3.9,ut,4.4,4.4,.8,"#c9c0ac",28,.8),tt.cyl(rt,4.5,ut,3.9,3.9,.25,"#2f7f86",28,.06),tt.cyl(rt,4.2,ut,.5,.4,2.2,"#c9c0ac",12,.8)}else tt.box((V[0]+V[2])/2,3.5,(V[1]+V[3])/2,V[2]-V[0],.7,V[3]-V[1],"#a29f97",0,.9);for(let V of["kingsway-island","akari-island"]){let rt=wi(Jo(V).getAttribute("d"))[0].p;for(let ut=0;ut<rt.length-1;ut++){let gt=rt[ut],pt=rt[ut+1];tt.quad([gt[0],4.35,gt[1]],[pt[0],4.35,pt[1]],[pt[0],-9,pt[1]],[gt[0],-9,gt[1]],"#8f8b82",.9),tt.beam([gt[0],4.4,gt[1]],[pt[0],4.4,pt[1]],.8,.5,"#bdb8ab",.9)}}await n(.76,"Opening the villages and docks"),Zd(J,tt,X,O);for(let V of W)if(!V.park)for(let rt=V[1]+3.2;rt<V[3]-2.4;rt+=6)for(let ut=V[0]+3;ut<V[2]-2;ut+=5.6){if(!J.free(ut,rt,3.4,5.4,0,1.4))continue;let gt=J.R();gt<.42?B.push([ut,4.2,rt,Math.PI/2*(J.R()<.5?1:-1)]):gt<.72?Y.push([ut,4.2,rt,.5+J.R()*.35,J.R()*6,J.R()]):gt<.86&&(tt.box(ut,4.1,rt,3.6,.42,4.6,"#4c6236",0,.95),Y.push([ut,4.4,rt,.42+J.R()*.25,1,J.R()])),J.mark(ut,rt,3.4,5)}sc.forEach(([V,rt,ut])=>{let gt=Di(V,rt),pt=0,yt=1e9;q.tr.forEach((Qt,fe)=>{let oe=Math.hypot(Qt[0]-gt[0],Qt[2]-gt[1]);oe<yt&&(yt=oe,pt=fe)});let Rt=q.tr[pt],$t=Math.atan2(Rt[4],Rt[3]);for(let Qt of[-1,1]){let fe=Rt[0]-Rt[4]*5*Qt,oe=Rt[2]+Rt[3]*5*Qt;tt.box(fe,Rt[1]+.1,oe,52,1,3.4,"#cfcabd",$t,.85),tt.box(fe,Rt[1]+4.6,oe,46,.25,4.4,Qt>0?"#c23327":"#e9e4d6",$t,.5);for(let he of[-20,-7,7,20])tt.box(fe+Rt[3]*he,Rt[1]+1,oe+Rt[4]*he,.25,3.7,.25,"#5b6468",$t,.5,.5);tt.box(fe,Rt[1]+4.45,oe,44,.1,.4,"#ffe9bf",$t,.2,0,4),Ai(fe,oe)<Rt[1]-2&&tt.box(fe,Ai(fe,oe)-2,oe,3,Rt[1]-Ai(fe,oe)+2,2.4,"#a39f95",$t,.9)}});let Z=J.build();b.add(Z,tt.mesh()),await n(.82,"Laying logs and ramps");let at=cp(m,b);await n(.84,"Planting the forests");let xt=qd({treeStep:8.6,treeFill:.95});{let V=Ge(17);for(let rt of Q)for(let ut=0;ut<34;ut++){let gt=Ut(rt[0]+2,rt[2]-2,V()),pt=Ut(rt[1]+2,rt[3]-2,V());Math.abs(gt-(rt[0]+rt[2])/2)>3&&Math.abs(pt-(rt[1]+rt[3])/2)>3&&Math.hypot(gt-(rt[0]+rt[2])/2,pt-(rt[1]+rt[3])/2)>7&&xt[1].push([gt,4.2,pt,.55+V()*.4,V()*6,V()])}for(let rt of m)if(rt.cls==0)for(let ut=4;ut<rt.line.length-3;ut+=5){let gt=rt.line[ut];if(!(gt[6]<16||gt[5]))for(let pt of[-1,1]){let yt=rt.w/2+1.6,Rt=gt[0]-gt[4]*yt*pt,$t=gt[2]+gt[3]*yt*pt;V()<.62&&!Qe.occ[Le(Rt,$t)]&&we(Qe.rd,Rt,$t)>.4&&we(Qe.rl,Rt,$t)>1&&xt[1].push([Rt,4.1,$t,.62+V()*.26,V()*6,V()])}}xt[1].push(...Y);for(let[rt,ut,gt]of O.big)xt[1].push([rt,ut,gt,1.9,1,.2]);xt.forEach(rt=>{for(let ut=rt.length-1;ut>0;ut--){let gt=V()*(ut+1)|0;[rt[ut],rt[gt]]=[rt[gt],rt[ut]]}})}let wt=new pc(xt,{...p,nearMax:3400});wt.set.forEach(V=>V.full=V.n),b.add(wt.g,Xd());let ie=lp();b.add(ie.grp);let Kt=new Map;wt.set.forEach((V,rt)=>{let ut=[.24,.26,.2,.24,.16,.62][rt];for(let gt=0;gt<V.full;gt++){let pt=V.M,yt=gt*16,Rt=pt[yt+12],$t=pt[yt+14],Qt=Math.floor(Rt/8)*4099+Math.floor($t/8),fe=[Rt,$t,ut*Math.hypot(pt[yt],pt[yt+2])+.05,V,gt];Kt.has(Qt)?Kt.get(Qt).push(fe):Kt.set(Qt,[fe])}});let Gt=(V,rt,ut)=>{let gt=Math.floor(V/8),pt=Math.floor(rt/8);for(let yt=-1;yt<2;yt++)for(let Rt=-1;Rt<2;Rt++){let $t=Kt.get((gt+yt)*4099+pt+Rt);if($t)for(let Qt of $t){if(Qt[4]>=Qt[3].n)continue;let fe=V-Qt[0],oe=rt-Qt[1],he=ut+Qt[2];if(fe*fe+oe*oe<he*he)return Qt}}return null};await n(.87,"Waking the animals");let Tt=new _c(M,m),it=hp();M.add(it.grp),await n(.9,"Switching on the lights");let mt=Kd(m,M,300,B),St=jd(F.lamps,X,O,M);Qd(St.spots,X,[[320,353,40,"255,90,170"],[353,344,34,"80,170,255"],[690,395,46,"190,90,255"],[824,350,60,"255,120,70"],[-1590,50,80,"255,60,140"],[-1560,60,60,"60,190,255"],[2,280,42,"255,180,80"],[-42,386,46,"255,180,90"],[-960,-90,60,"255,190,110"],[-108,70,26,"255,190,110"],[352,540,60,"255,200,130"],...J.b.filter(V=>V[8]==9).map(V=>[V[0],V[2],22,"120,150,255"])]);let Wt=vc(q,xc(5,17,["#b3322a","#ece8dd"]),18,34,!0),ae=xc(5,17,["#b3322a","#ece8dd"]),le=vc(q,ae,18,34,!0),Ze=xc(4,15,["#2f6f8f","#dfe3e4"]),qe=vc(z,Ze,16,17,!1);y.add(...ae),M.add(...Ze),np(O,M),ip(M,O);let j=tp(),mn=ep(),$e=Yd(4e4,150),on=sp(),Lt=rp(M);M.add(j,mn,on,$e.mesh);let Dn=(V,rt,ut,gt,pt)=>{let yt=ri(V,5),Rt=[],$t=[];yt.forEach((oe,he)=>{let Ne=yt[Math.min(yt.length-1,he+1)],nn=yt[Math.max(0,he-1)],fn=Math.hypot(Ne[0]-nn[0],Ne[1]-nn[1])||1,Je=-(Ne[1]-nn[1])/fn*rt/2,Nn=(Ne[0]-nn[0])/fn*rt/2,qn=Math.max(cn(oe[0],oe[1]),.4)+gt;if(Rt.push(oe[0]+Je,qn,oe[1]+Nn,oe[0]-Je,qn,oe[1]-Nn),he){let bt=he*2;$t.push(bt-2,bt-1,bt,bt-1,bt+1,bt)}});let Qt=new Ee;Qt.setAttribute("position",new kt(Rt,3)),Qt.setIndex($t);let fe=new Pe(Qt,new Ds({color:ut,transparent:!0,opacity:.62,side:je,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-9}));return fe.renderOrder=4,fe};i.querySelectorAll("#races path").forEach(V=>w.add(Dn(wi(V.getAttribute("d"))[0].p,3.4,new be(.55,.16,1.5),1.4))),w.visible=!1,i.querySelectorAll("#turfs circle").forEach(V=>{let rt=+V.getAttribute("cx"),ut=+V.getAttribute("cy"),gt=new pn(32,32,7,64,1,!0).translate(0,3.5,0),pt=new Pe(gt,new Ke({transparent:!0,depthWrite:!1,side:je,vertexShader:"varying float y;void main(){y=position.y/7.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float y;void main(){gl_FragColor=vec4(vec3(1.7,.12,.10),pow(clamp(1.-y,0.,1.),2.2)*.6);}"}));pt.position.set(rt,Ai(rt,ut)+.3,ut),pt.renderOrder=7,E.add(pt)});let ue=mc(!0),de=new be("#e2381f");ue.setAttribute("aPaint",new vn(new Float32Array([de.r,de.g,de.b]),3));let G=new Pn(ue,gc(),1),I=new Pn(yu(34,12),vu(),1);G.castShadow=!0,G.frustumCulled=I.frustumCulled=!1,I.renderOrder=6,M.add(G,I);let et=dp(),Mt=pp();for(let V of[et,Mt])V.matrixAutoUpdate=!1,V.frustumCulled=!1,V.visible=!1,M.add(V);let dt=new Mc(M),Et=new bc(M),Ct=new Sc,lt=new wc(M);mp(m);let ct=new Pe(new Ee,new Ke({uniforms:{...Bt,uW:{value:1},uPl:{value:new sn}},transparent:!0,depthWrite:!1,side:je,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-12,vertexShader:"attribute vec3 aN;attribute float aS;uniform float uW;uniform vec4 uPl;varying vec2 q;varying float nr;void main(){vec3 p=position+aN*uW;nr=mix(1.,smoothstep(3.5,11.,distance(p.xz,uPl.xy))*uPl.w,uPl.z);p.y+=mix(.35,.10,uPl.z)+max(0.,distance(cameraPosition,p)-120.)*.0016;q=vec2(aS,length(aN)*sign(aN.x+aN.z*1.0001));vec4 v=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*v;}",fragmentShader:"uniform float uTime,uW;varying vec2 q;varying float nr;void main(){float c=fract(q.x/(9.*uW)-uTime*.9);gl_FragColor=vec4(mix(vec3(.42,.12,1.25),vec3(1.15,.62,2.3),smoothstep(.35,.0,c)),.88*nr);}"}));ct.frustumCulled=!1,ct.renderOrder=3,ct.visible=!1,M.add(ct),await n(.95,"Finishing the atlas");let Pt=gp(),Jt=document.createElement("canvas");Jt.width=Pt.width,Jt.height=Pt.height,Jt.getContext("2d").drawImage(Pt,0,0),xp(Jt,m,g,Qe.occ),t.atlas(Pt,Jt,i);let D={mode:"map",hour:+(o.get("t")||16.4),wx:"clear",veh:"car",play:!1,view3d:!0,tx:-420,tz:-20,ty:8,dist:2350,yaw:-Math.PI/2,pitch:.62,paused:!1,t:0},ft={...D},ht={tx:D.tx,tz:D.tz,dist:D.dist,yaw:D.yaw,pitch:D.pitch},R={x:0,z:0,y:0,ang:0,v:0,lat:0,vy:0,pitch:0,roll:0,steer:0,air:!1,gas:0,airT:0,wh:0},Dt=0,zt=0,Zt=[],_t=0,Me=0,jt=-1,Vt=0,Te=0,Tn=0,Fn=1,os=!0,ws=()=>{A.set(D.hour,S),os=!0,jt=jt<0?0:Math.min(jt,.25)};A.set(D.hour,S),A.env(M),jt=1e9;let Wr=()=>{p={...Su[f]},T.setBias(p.bias),A.sun.castShadow=!0,A.sun.shadow.mapSize.set(p.sh,p.sh),A.sun.shadow.map&&(A.sun.shadow.map.dispose(),A.sun.shadow.map=null),N.ao=!!p.ao,N.rays=!!p.ray,ie.k(p.un),wt.q={...wt.q,...p},wt.set.forEach(V=>V.n=Math.round(V.full*p.frac)),wt.last.set(1e9,0,0),j.visible=!!p.cl,$e.mesh.geometry.instanceCount=p.gr,Te=0,os=!0,t.quality(c?"auto":f,f)},qr=()=>{let V=innerWidth,rt=innerHeight,ut=Math.min(devicePixelRatio||1,p.pr)*Fn,gt=Math.max(2,Math.round(V*ut)),pt=Math.max(2,Math.round(rt*ut));gt==Te&&pt==Tn||(Te=gt,Tn=pt,s.setPixelRatio(1),s.setSize(gt,pt,!1),N.size(gt,pt,p.ms),_.aspect=V/rt,St.u.uPx.value=pt,dt.u.uPx.value=pt)},lr=(V,rt,ut)=>{let gt=1e9,pt=-1;for(let yt=0;yt<Jn.n;yt++){if(!ut&&m[Jn.road[yt]].cls==6)continue;let Rt=(Jn.x[yt]-V)**2+(Jn.z[yt]-rt)**2;Rt<gt&&(gt=Rt,pt=yt)}return[pt,Math.sqrt(gt)]};function as(V,rt){let ut=new Float64Array(Jn.n).fill(1e9),gt=new Int32Array(Jn.n).fill(-1),pt=[],yt=(Qt,fe)=>{let oe=pt.length;for(pt.push([Qt,fe]);oe;){let he=oe-1>>1;if(pt[he][0]<=pt[oe][0])break;[pt[he],pt[oe]]=[pt[oe],pt[he]],oe=he}},Rt=()=>{let Qt=pt[0],fe=pt.pop();if(pt.length){pt[0]=fe;let oe=0;for(;;){let he=2*oe+1;if(he>=pt.length||(he+1<pt.length&&pt[he+1][0]<pt[he][0]&&he++,pt[he][0]>=pt[oe][0]))break;[pt[he],pt[oe]]=[pt[oe],pt[he]],oe=he}}return Qt};for(ut[V]=0,yt(0,V);pt.length;){let[Qt,fe]=Rt();if(!(Qt>ut[fe])){if(fe==rt)break;for(let[oe,he]of Jn.adj[fe]){let Ne=m[Jn.road[oe]].cls,nn=Qt+he*(Ne==6?3:Ne==3?.85:1)+.01;nn<ut[oe]&&(ut[oe]=nn,gt[oe]=fe,yt(nn,oe))}}}if(ut[rt]>=1e9)return null;let $t=[rt];for(;$t[0]!=V;)$t.unshift(gt[$t[0]]);return $t}function Xr(V,rt){Zt=ri(V,4),_t=(Zt.length-1)*4,Me=0,Yr(rt),t.route(Zt)}function Ko(V,rt){let[ut]=lr(R.x,R.z),[gt]=lr(V,rt,!0),pt=as(ut,gt);if(!pt||pt.length<2)return Ni(),0;let yt=pt.map(Rt=>[Jn.x[Rt],Jn.z[Rt]]);for(let Rt=0;Rt<2;Rt++)yt=yt.map(($t,Qt)=>Qt&&Qt<yt.length-1?[(yt[Qt-1][0]+$t[0]*2+yt[Qt+1][0])/4,(yt[Qt-1][1]+$t[1]*2+yt[Qt+1][1])/4]:$t);return Zt=ri(yt,4),_t=(Zt.length-1)*4,Me=0,Yr(),t.route(Zt),_t}function Yr(V){if(Zt.length<2){ct.visible=!1;return}let rt=[],ut=[],gt=[],pt=[];Zt.forEach(($t,Qt)=>{let fe=Zt[Math.min(Zt.length-1,Qt+1)],oe=Zt[Math.max(0,Qt-1)],he=Math.hypot(fe[0]-oe[0],fe[1]-oe[1])||1,Ne=-(fe[1]-oe[1])/he,nn=(fe[0]-oe[0])/he,fn=V?.12:cn($t[0],$t[1]);for(let Je of V?[-.8,.8]:[-1.3,1.3])rt.push($t[0],fn,$t[1]),ut.push(Ne*Je,0,nn*Je),gt.push(Qt*4);if(Qt){let Je=Qt*2;pt.push(Je-2,Je-1,Je,Je-1,Je+1,Je)}}),ct.geometry.dispose();let Rt=ct.geometry=new Ee;Rt.setAttribute("position",new kt(rt,3)),Rt.setAttribute("aN",new kt(ut,3)),Rt.setAttribute("aS",new kt(gt,1)),Rt.setIndex(pt),ct.visible=!0}let Ni=()=>{Zt=[],_t=0,ct.visible=!1,t.route([])},Ts=(V,rt,ut)=>{let[gt]=lr(V,rt,ut);R.x=Jn.x[gt],R.z=Jn.z[gt];let pt=Jn.adj[gt][0][0];R.ang=Math.atan2(Jn.z[pt]-R.z,Jn.x[pt]-R.x),R.y=cn(R.x,R.z),R.v=R.lat=R.vy=0};Ts(...Di(880,343));let jo=(V,rt)=>{let ut=1e9,gt=null,pt=(yt,Rt)=>{let $t=(yt-V)**2+(Rt-rt)**2;$t<ut&&Ai(yt,Rt)<-1.6&&we(Qe.rd,yt,Rt)>4&&(ut=$t,gt=[yt,Rt])};for(let yt=0;yt<460;yt+=14)for(let Rt=0;Rt<Math.max(1,yt/9);Rt++){let $t=Rt/Math.max(1,yt/9)*6.283;if(pt(V+Math.cos($t)*yt,rt+Math.sin($t)*yt),gt&&yt>Math.sqrt(ut)+16)return gt}return gt||[-560,12]},ls=(V,rt)=>{let ut=D.veh;if(D.veh=V,R.roll=R.pitch=R.wh=0,R.airT=0,V=="boat"){let gt=jo(...rt||[R.x,R.z]),pt=0,yt=1e9;if(Qe.river.forEach((Rt,$t)=>{let Qt=Math.hypot(Rt[0]-gt[0],Rt[1]-gt[1]);Qt<yt&&(yt=Qt,pt=$t)}),R.x=gt[0],R.z=gt[1],R.y=0,R.v=R.lat=R.vy=0,yt<40){let Rt=Qe.river[pt],$t=Qe.river[Math.min(Qe.river.length-1,pt+4)];R.ang=Math.atan2($t[1]-Rt[1],$t[0]-Rt[0])}Et.clear()}else rt?Ts(...rt,V=="bike"):(ut=="boat"||Ai(R.x,R.z)<0&&cn(R.x,R.z)<0)&&Ts(R.x,R.z);ze.init=!1},Ac=(V,rt)=>{let ut=new k(V/innerWidth*2-1,1-rt/innerHeight*2,.5).unproject(_).sub(_.position).normalize(),gt=_.position,pt=0,yt=0;for(let Rt=0;Rt<260;Rt++){let $t=gt.x+ut.x*pt,Qt=gt.y+ut.y*pt,fe=gt.z+ut.z*pt,oe=Math.max(0,cn($t,fe));if(Qt<oe){let he=yt,Ne=pt;for(let nn=0;nn<12;nn++){let fn=(he+Ne)/2;gt.y+ut.y*fn<Math.max(0,cn(gt.x+ut.x*fn,gt.z+ut.z*fn))?Ne=fn:he=fn}return[gt.x+ut.x*Ne,gt.z+ut.z*Ne]}if(yt=pt,pt+=Math.max(1.5,(Qt-oe)*.35),pt>9e3)break}return null},cr=()=>{ht.dist=qt(ht.dist,45,4200),ht.pitch=qt(ht.pitch,.12,1.5),ht.tx=qt(ht.tx,-2100,1200),ht.tz=qt(ht.tz,-1e3,950)},Zr=()=>{let V=innerWidth/innerHeight;Object.assign(ht,V<.8?{tx:-330,tz:-10,dist:qt(1760/V,2300,4100),yaw:0,pitch:1.12}:{tx:-400,tz:-30,dist:qt(2380*1.78/Math.min(V,1.95),1700,4200),yaw:-Math.PI/2,pitch:.66})},Ec=(V,rt,ut=420,gt=.55)=>{ht.tx=V,ht.tz=rt,ht.dist=ut,ht.pitch=gt,cr()},$r=V=>{let rt=D.mode;if(V!="free"&&lt.run&&(lt.stop(),Ni(),t.run(lt)),V=="auto"&&D.veh=="boat"&&(D.veh="car"),V=="tour"&&(ze.init=!1),D.mode=V,t.mode(V),V=="map"&&rt!="map"){let ut=new k;_.getWorldDirection(ut),D.yaw=Math.atan2(ut.z,ut.x),D.pitch=qt(Math.asin(-ut.y),.2,1.4),ht.yaw=D.yaw,D.tx=ht.tx=rt=="train"?le.pos[0]:R.x,D.tz=ht.tz=rt=="train"?le.pos[2]:R.z,D.dist=60,ht.dist=520,ht.pitch=.6,_.fov=60}(V=="free"||V=="auto")&&(ze.init=!1),V=="train"&&(ze.init=!1),V=="tour"&&(As.t=0),os=!0},ze={x:0,y:0,z:0,lx:0,ly:0,lz:0,init:!1},As={t:0,k:[[-1650,60,130,-1500,-60,20],[-1400,-330,150,-1e3,-100,60],[-1010,40,95,-700,-190,120],[-560,-180,95,-530,20,4],[-470,130,70,-360,215,4],[-300,250,60,-200,60,30],[-60,170,46,30,-150,45],[200,-40,60,330,370,40],[470,560,64,700,390,40],[960,420,110,740,330,50],[900,-40,190,700,-330,120],[420,-690,170,60,-520,50],[-300,-560,190,-120,-160,30],[-480,520,130,-42,300,20]]},U=(V,rt,ut,gt,pt)=>.5*(2*rt+(ut-V)*pt+(2*V-5*rt+4*ut-gt)*pt*pt+(3*rt-V-3*ut+gt)*pt*pt*pt),$={},ot=(V,rt)=>Qe.occ[Le(V,rt)]&&Ai(V,rt)>0,nt=()=>{let V=Math.abs(R.v);if(V<5||R.air)return;let rt=Le(R.x,R.z),ut=Qe.rd[rt]<.5?m[me.road[Nt(R.x,R.z)]].cls:9;if(ut<5&&Bt.uWet.value<.3&&Math.abs(R.lat)<5||Math.random()>V/26)return;let gt=Bt.uSnow.value>.45?[.95,1,1.05]:Bt.uWet.value>.4?ut<5?[.7,.75,.8]:[.16,.11,.07]:Qe.sandB[rt]>120?[.85,.6,.34]:[.42,.32,.22],pt=Math.cos(R.ang),yt=Math.sin(R.ang),Rt=Bt.uWet.value>.4;dt.add(R.x-pt*1.1+(Math.random()-.5)*.6,R.y+.15,R.z-yt*1.1+(Math.random()-.5)*.6,-pt*V*.12+(Math.random()-.5)*2,(Rt?2.4:.9)+Math.random()*1.4,-yt*V*.12+(Math.random()-.5)*2,gt,Rt?.22:D.veh=="bike"?.9:1.5,Rt?.7:1.5+Math.random(),Rt?.8:.34,Rt?9:0)},st=Gr(12),Nt=(V,rt)=>{let ut=1e9,gt=0;return st(V,rt,pt=>{let yt=(Jn.x[pt]-V)**2+(Jn.z[pt]-rt)**2;yt<ut&&(ut=yt,gt=pt)}),gt};function ne(V){let rt=$.arrowup?1:0,ut=$.arrowdown?1:0,gt=Le(R.x,R.z),pt=Qe.riv[gt]>127,yt=29;R.gas+=((rt||ut*.6)-R.gas)*Math.min(1,V*4),rt&&(R.v+=10.5*(1-Math.max(0,R.v)/yt)*V),ut&&(R.v-=(R.v>0?9:4)*V),R.v-=R.v*Math.abs(R.v)*.006*V+Math.sign(R.v)*Math.min(Math.abs(R.v),(rt||ut?0:1.5)*V),R.v=qt(R.v,-6,yt);let Rt=($.arrowright?1:0)-($.arrowleft?1:0);R.steer+=(Rt-R.steer)*Math.min(1,V*4);let $t=Math.abs(R.v),Qt=R.steer*($t<.6?.25*$t:Math.min(1,.32+$t/9))*(1.25-.45*Math.min(1,$t/29))*($[" "]?1.35:1)*Math.sign(R.v||1);R.ang+=Qt*V,R.lat+=-Qt*R.v*V*.62,R.lat-=R.lat*Math.min(1,V*1.9),$[" "]&&(R.v-=R.v*V*.8);let fe=0,oe=0;if(pt){let bt=1e9,Ht=0;Qe.river.forEach((gn,dn)=>{let Ei=(gn[0]-R.x)**2+(gn[1]-R.z)**2;Ei<bt&&(bt=Ei,Ht=dn)});let se=Qe.river[Math.max(0,Ht-1)],ce=Qe.river[Math.min(Qe.river.length-1,Ht+1)],xe=Math.hypot(ce[0]-se[0],ce[1]-se[1])||1,Ae=bt<400&&Ht>8&&Ht<Qe.river.length-8?1.5:0;fe=(ce[0]-se[0])/xe*Ae,oe=(ce[1]-se[1])/xe*Ae}let he=Math.cos(R.ang),Ne=Math.sin(R.ang),nn=R.x+(he*R.v-Ne*R.lat+fe)*V,fn=R.z+(Ne*R.v+he*R.lat+oe)*V,Je=null;for(let[bt,Ht]of[[3.1,0],[1.6,1],[1.6,-1],[-2.8,.9],[-2.8,-.9]])Ai(nn+he*bt-Ne*Ht,fn+Ne*bt+he*Ht)>-.36&&(Je=[bt,Ht]);if(!Je)for(let bt of[Qe.rocks,Qe.piers||[]])for(let Ht of bt){let se=nn-Ht[0],ce=fn-Ht[1],xe=Math.abs(se*he+ce*Ne),Ae=Math.abs(-se*Ne+ce*he);if(xe<2.7+Ht[2]&&Ae<.85+Ht[2]){Je=[se,ce,1];break}}if(Je){let bt=we(Qe.sd,R.x+3,R.z)-we(Qe.sd,R.x-3,R.z),Ht=we(Qe.sd,R.x,R.z+3)-we(Qe.sd,R.x,R.z-3),se=-bt,ce=-Ht;Je[2]&&(se=Je[0],ce=Je[1]);let xe=Math.hypot(se,ce)||1,Ae=R.x+se/xe*3.2*V,gn=R.z+ce/xe*3.2*V;if($t>5)for(let dn=0;dn<9;dn++)dt.add(R.x+he*2.6,.4,R.z+Ne*2.6,(Math.random()-.5)*6,2+Math.random()*3,(Math.random()-.5)*6,[1,1,1],.4,.8,.7,9);R.v*=$t>2?-.32:.2,R.lat*=.3,R.x=Ae,R.z=gn}else R.x=nn,R.z=fn;(R.x<-2500||R.x>1600||R.z<-1450||R.z>1400)&&(R.x=qt(R.x,-2500,1600),R.z=qt(R.z,-1450,1400),R.v*=-.3,t.toast("Edge of the map","Turn back toward the islands."));let Nn=qt((-Ai(R.x,R.z)-3)/8,0,1)*(1-(pt?1:0))*(.35+Bt.uWind.value*1.6),qn=D.t;if(R.y=.04+Nn*(Math.sin(qn*1.5+R.x*.07)*.24+Math.sin(qn*2.3+R.z*.11)*.13)+Math.min(.16,$t*.007),R.pitch+=(qt($t*.0062+(rt?.05:0),0,.17)+Nn*Math.cos(qn*1.7+R.x*.05)*.06-R.pitch)*Math.min(1,V*3),R.roll+=(R.steer*Math.min(1,$t/16)*.34+Nn*Math.sin(qn*1.3+R.z*.06)*.06-R.roll)*Math.min(1,V*4),R.air=!1,$t>4)for(let bt of[-1,1,-1,1])Math.random()<$t/30&&dt.add(R.x+he*(1.4+Math.random())-Ne*bt*.95,.25,R.z+Ne*(1.4+Math.random())+he*bt*.95,-Ne*bt*$t*.16+he*$t*.25,1.2+$t*.075+Math.random(),he*bt*$t*.16+Ne*$t*.25,[1.05,1.08,1.1],.13+Math.random()*.12+$t*.004,.7,.7,9)}function Ft(V){let rt=D.veh=="bike",ut=we(Qe.rd,R.x,R.z)<.6,gt=$[" "],pt=rt?ut?41:29:ut?72:24,yt=$.arrowup?1:0,Rt=$.arrowdown?1:0;R.gas+=(yt-R.gas)*Math.min(1,V*6);let $t=R.air?0:1;yt&&(R.v+=(rt?ut?15:13:ut?19:11)*(1-Math.max(0,R.v)/pt*.86)*V*$t),Rt&&(R.v-=(R.v>0?34:9)*V*$t),!yt&&!Rt&&(R.v-=Math.sign(R.v)*Math.min(Math.abs(R.v),(ut?3.2:rt?5:9)*V)),gt&&(R.v-=Math.sign(R.v)*Math.min(Math.abs(R.v),11*V)),R.v=qt(R.v,-12,pt),!ut&&R.v>pt&&(R.v-=20*V);let Qt=($.arrowright?1:0)-($.arrowleft?1:0);R.steer+=(Qt-R.steer)*Math.min(1,V*7);let fe=Math.abs(R.v),oe=R.steer*Math.min(1,fe/7)*(rt?2.35-1*Math.min(1,fe/40):1.95-.95*Math.min(1,fe/60))*Math.sign(R.v||1)*(gt?1.35:1)*$t;R.ang+=oe*V,R.lat+=-oe*R.v*V*(gt?.95:.34),R.lat-=R.lat*Math.min(1,V*(gt?1.5:ut?6.5:rt?5:3.4));let he=Math.cos(R.ang),Ne=Math.sin(R.ang),nn=R.x+(he*R.v-Ne*R.lat)*V,fn=R.z+(Ne*R.v+he*R.lat)*V,Je=rt?1:2.1,Nn=[nn+he*Je*Math.sign(R.v||1),fn+Ne*Je*Math.sign(R.v||1)],qn=R.y-cn(nn,fn)<3?Gt(nn+he*Je*.6*Math.sign(R.v||1),fn+Ne*Je*.6*Math.sign(R.v||1),rt?.32:.8):null,bt=cn(nn,fn),Ht=null;for(let ce of mt.cars)if(ce.x&&Math.abs(ce.x[0]-nn)<4&&Math.abs(ce.x[1]-fn)<4&&Math.abs(ce.x[4]-R.y)<2.5){let xe=nn-ce.x[0],Ae=fn-ce.x[1],gn=xe*ce.x[2]+Ae*ce.x[3],dn=xe*ce.x[3]-Ae*ce.x[2];Math.abs(gn)<4.1&&Math.abs(dn)<1.85&&(Ht=[xe,Ae])}if(qn){let ce=R.x-qn[0],xe=R.z-qn[1],Ae=Math.hypot(ce,xe)||1,gn=-(qn[0]-R.x)*Ne+(qn[1]-R.z)*he>0?-1:1,dn=R.x,Ei=R.z;if(R.x+=ce/Ae*.1-Ne*gn*.07,R.z+=xe/Ae*.1+he*gn*.07,(ot(R.x,R.z)||cn(R.x,R.z)<-.3)&&(R.x=dn,R.z=Ei),R.v*=fe>4?-.16:.4,R.lat*=.3,R.ang+=gn*.035,fe>7)for(let Ci=0;Ci<7;Ci++)dt.add(qn[0],R.y+1+Math.random()*2,qn[1],(Math.random()-.5)*4,1+Math.random()*2,(Math.random()-.5)*4,[.35,.42,.16],.3,1.1,.8,4)}else if(Ht){let ce=Math.hypot(...Ht)||1;R.x+=Ht[0]/ce*.12,R.z+=Ht[1]/ce*.12,R.v*=-.18,R.lat*=.4}else ot(...Nn)||bt-R.y>2.2?(R.v*=-.25,R.lat=0):bt<-.35&&R.y<1.2?(R.v*=-.2,R.lat=0,t.toast("Water ahead","Stay on the bridges and causeways.")):(R.x=nn,R.z=fn);let se=Math.max(-.3,cn(R.x,R.z));if(R.vy-=17*V,R.y+=R.vy*V,R.y<=se){let ce=(se-(R.py??se))/Math.max(V,.004);if(R.vy=qt(ce,-6,9),R.y=se,R.air&&R.airT>.55&&fe>6){t.air(R.airT);for(let xe=0;xe<8;xe++)dt.add(R.x,R.y+.1,R.z,(Math.random()-.5)*5,1+Math.random(),(Math.random()-.5)*5,[.45,.35,.24],1.1,1.2,.4)}R.air=!1,R.airT=0}else R.air=R.y>se+.25,R.air&&(R.airT+=V);R.py=se,rt?R.wh+=((yt&&fe<15&&fe>1.5&&!R.air?.2*(1-fe/15):R.air?.05:0)-R.wh)*Math.min(1,V*5):R.wh=0,nt()}let Xt=()=>{let V=Math.cos(R.ang),rt=Math.sin(R.ang),ut=cn(R.x+V*1.4,R.z+rt*1.4),gt=cn(R.x-V*1.4,R.z-rt*1.4),pt=cn(R.x+rt*.8,R.z-V*.8),yt=cn(R.x-rt*.8,R.z+V*.8);R.air||(R.pitch+=((ut-gt)/2.8-R.pitch)*.25,R.roll+=((yt-pt)/1.6-R.roll)*.25)},re=new At,ge=new At,Be=V=>{let rt=D.veh=="boat",ut=D.veh=="bike";rt||Xt(),Zo(re,R.x,R.y+(rt?0:ut?.05:.07),R.z,Math.cos(R.ang),R.pitch+(ut?R.wh:0),Math.sin(R.ang)),ge.makeRotationX(rt?R.roll:ut?-qt(R.roll,-.5,.5)*.5+R.steer*Math.min(1,Math.abs(R.v)/14)*.62:-qt(R.roll,-.5,.5)-R.steer*Math.min(1,Math.abs(R.v)/30)*.045),re.multiply(ge);let gt=D.mode=="map"?Math.max(1,D.dist/260):1;re.scale(new k(gt,gt,gt)),G.visible=D.veh=="car",et.visible=ut,Mt.visible=rt,(ut?et:Mt).matrix.copy(re),(ut?et:Mt).matrixWorldNeedsUpdate=!0,G.setMatrixAt(0,re),G.instanceMatrix.needsUpdate=!0,I.setMatrixAt(0,re),I.instanceMatrix.needsUpdate=!0,I.visible=!1},te=new Set(l.seen||[]),Ce=l.best||{},bn=!1,tn=0,en=4,Un=0,ee=0,An=new Set(l.found||[]),Xe="",Es=0,On=()=>{try{localStorage.setItem("harborpoint",JSON.stringify({q:c?"auto":f,found:[...An],seen:[...te],best:Ce}))}catch{}},Cs=(V,rt)=>{let ut=1e9,gt="Open water";for(let pt of wu){let yt=Math.hypot(pt[2]-V,pt[3]-rt)/pt[4];yt<ut&&(ut=yt,gt=pt[0])}return ut<1.25?gt:"Harbor waters"};function di(V){let rt=D.t+=V;Bt.uTime.value=rt,D.play&&(D.hour=(D.hour+V*.12)%24,ws(),t.time(D.hour));let ut=Tc[D.wx],gt=!1;for(let bt in ut){let Ht=ut[bt]-S[bt];if(bt=="snow"){S.snow+=qt(Ht,-V*.1,V*.085),Bt.uSnow.value=S.snow;continue}if(bt=="wind"){S.wind+=Ht*Math.min(1,V*.8),Bt.uWind.value=Math.max(0,S.wind*(.82+.3*Math.sin(rt*.37)+.18*Math.sin(rt*1.13)));continue}if(bt=="rain"){S.rain+=Ht*Math.min(1,V*.9);continue}Math.abs(Ht)>Math.abs(ut[bt])*.004+1e-7&&(S[bt]+=Ht*Math.min(1,V*1.6),gt=!0)}if(gt&&ws(),mn.visible=S.rain>.04,mn.geometry.instanceCount=Math.round(9e3*Math.min(1,S.rain)*(p.un||.35)),on.visible=D.wx=="snow"||S.snow>.15&&ut.snow>0,on.geometry.instanceCount=Math.round(7e3*(p.un||.35)*(D.wx=="snow"?Math.min(1,.25+S.snow*2):0)),bn&&(tn-=V,tn<=0)){tn=55+Math.random()*50;let bt=["clear","cloudy","rain","clear","storm","mist","clear","snow"].filter(se=>se!=D.wx),Ht=bt[Math.random()*bt.length|0];Qo.setWx(Ht),t.wx(Ht)}if(D.wx=="storm"&&S.rain>.7&&(en-=V,en<=0)){en=2.6+Math.random()*7;let bt=new k;_.getWorldDirection(bt);let Ht=Lt.strike(_.position,Math.atan2(bt.z,bt.x));Dt=1,zt=.16+Math.random()*.12,Ct.thunder(Ht/340,Ht<650)}if(Dt>0){Dt-=V*2.6,zt-=V;let bt=Dt>0?(zt>0&&zt<.07?.15:1)*Dt*Dt:0;Bt.uFlash.value=bt*1.15,Lt.m.visible=bt>.12}else Bt.uFlash.value=0,Lt.m.visible=!1;D.wx=="rain"||D.wx=="storm"?Un=1:S.rain<.3&&Un>0&&(Un-=V/75),Bt.uBow.value=S.rain<.45&&(D.wx=="clear"||D.wx=="cloudy")&&A.el>.03&&A.el<.72?Math.min(1,Un*1.4)*(1-S.gloom)*(1-S.rain):0,jt<1e8&&(jt-=V,jt<=0&&(A.env(M),jt=1e9));for(let bt of O.list)bt(rt);le.upd(V),qe.upd(V,1.75);let pt=Math.max(0,_.position.y-120);if(mt.upd(V,pt,D.mode=="free"||D.mode=="auto"?R:null,_.position),D.mode=="free"){let bt=lt.update(V,R);if(bt&&(bt.hold||bt.count)?(R.v=R.lat=0,D.veh!="boat"&&(R.y=cn(R.x,R.z))):D.veh=="boat"?ne(V):Ft(V),bt){if((bt.count!=null||bt.go)&&(t.count(bt.go?"Go":bt.count),Ct.chime(!!bt.go)),bt.gate&&Ct.chime(0),bt.done){let Ht=Ce[bt.r.id],se=!Ht||bt.t<Ht;se&&(Ce[bt.r.id]=bt.t),On(),Ni(),Ct.chime(1),t.finish(bt,se,Ht)}t.run(lt)}}if(D.veh=="boat"&&D.mode=="free"?Et.update(V,R.x,R.z,R.ang,R.v):Et.m.visible&&Et.clear(),dt.update(V),D.mode=="auto"&&Zt.length>1){let bt=Math.min(Zt.length-1,Me/4),Ht=bt|0,se=Zt[Ht],ce=Zt[Math.min(Zt.length-1,Ht+1)],xe=Zt[Math.min(Zt.length-1,Ht+7)],Ae=Zt[Math.min(Zt.length-1,Ht+13)],gn=Math.atan2(ce[1]-se[1],ce[0]-se[0]),dn=Math.atan2(Ae[1]-xe[1],Ae[0]-xe[0]),Ei=Math.abs(Math.atan2(Math.sin(dn-gn),Math.cos(dn-gn))),Ci=Math.min(qt(58-Ei*48,13,58),Math.max(5,(_t-Me)*.55));R.v+=(Ci-R.v)*Math.min(1,V*(Ci<R.v?2.6:.75)),Me+=R.v*V;let Xs=bt-Ht,Kr=Ut(se[0],ce[0],Xs),jr=Ut(se[1],ce[1],Xs),Qr=2.1,hr=Math.atan2(xe[1]-jr,xe[0]-Kr),to=Math.atan2(Math.sin(hr-R.ang),Math.cos(hr-R.ang));R.ang+=to*Math.min(1,V*5),R.steer+=(qt(to*2,-1,1)-R.steer)*Math.min(1,V*5),R.x=Kr-Math.sin(gn)*Qr,R.z=jr+Math.cos(gn)*Qr,R.y=cn(R.x,R.z),Me>=_t-3&&(R.v=0,Ni(),t.toast("You have arrived",Xe),$r("free"))}if(Be(),D.mode=="free"||D.mode=="auto"){let bt=Cs(R.x,R.z);bt!=Xe&&(Xe=bt,t.region(bt,wu.find(Ht=>Ht[0]==bt)?.[1]||"")),t.speed(Math.abs(R.v)*3.6,D.veh=="boat"?Qe.riv[Le(R.x,R.z)]>127?"Fresh water":"Open sea":R.air?"In the air":we(Qe.rd,R.x,R.z)<.6?D.veh=="bike"?"On trail":"On road":"Off road",An.size,Ho.length),Ho.forEach((Ht,se)=>{let[ce,xe]=Di(Ht[0],Ht[1]);!An.has(se)&&Math.hypot(ce-R.x,xe-R.z)<60&&(An.add(se),On(),t.toast("Discovered",Ht[4]),t.found(An))})}{let bt=D.mode=="free"||D.mode=="auto",Ht=Tt.update(V,_.position,bt?R:null,rt,Bt.uNight.value>.5);if(ee-=V,bt&&ee<=0){ee=.4;for(let[se,ce]of Ht)if(!(te.has(se.s.id)||ce>48||(se.fx-_.position.x)*Math.cos(R.ang)+(se.fz-_.position.z)*Math.sin(R.ang)<0)){te.add(se.s.id),On(),t.toast("Spotted",se.s.name),t.seen(te),Ct.chime(0);break}}if(Ct.on){let se=_.position.x,ce=_.position.z,xe=Le(se,ce),Ae=qt(1-_.position.y/260,0,1),gn=Bt.uWild.value.image.data;Ct.update(V,{wind:Bt.uWind.value,rain:Math.min(1,S.rain),snow:S.snow,night:Bt.uNight.value>.5,forest:Qe.forest[xe]*Ae,water:Math.max(gn[xe*4]/255,qt(1-Math.abs(Qe.sd[xe])/40,0,.6))*Ae,sea:Qe.sd[xe]<30?Ae:0,speed:bt?Math.abs(R.v):0,gas:R.gas,driving:bt,veh:D.veh,ground:!R.air,height:_.position.y})}}let yt=_,Rt=D.mode,$t=1,Qt,fe,oe,he=0,Ne;if(Rt=="map"){if($.arrowup||$.arrowdown||$.arrowleft||$.arrowright){let gn=ht.dist*.75*V,dn=Math.cos(D.yaw),Ei=Math.sin(D.yaw),Ci=($.arrowup?1:0)-($.arrowdown?1:0),Xs=($.arrowright?1:0)-($.arrowleft?1:0);ht.tx+=(dn*Ci-Ei*Xs)*gn,ht.tz+=(Ei*Ci+dn*Xs)*gn,cr()}let bt=1-Math.exp(-V*7),Ht=1-Math.exp(-V*5);D.tx+=(ht.tx-D.tx)*bt,D.tz+=(ht.tz-D.tz)*bt,D.dist*=Math.pow(ht.dist/D.dist,Ht),D.yaw+=(ht.yaw-D.yaw)*bt,D.pitch+=(ht.pitch-D.pitch)*bt;let se=Math.max(0,cn(D.tx,D.tz));D.ty+=(se-D.ty)*bt;let ce=Math.cos(D.pitch),xe=Math.sin(D.pitch);yt.position.set(D.tx-Math.cos(D.yaw)*ce*D.dist,D.ty+xe*D.dist,D.tz-Math.sin(D.yaw)*ce*D.dist);let Ae=Math.max(0,Ai(yt.position.x,yt.position.z))+7;yt.position.y<Ae&&(yt.position.y=Ae),yt.up.set(Math.cos(D.yaw)*xe,ce,Math.sin(D.yaw)*xe),yt.lookAt(D.tx,D.ty,D.tz),Ne=42,$t=qt(D.dist*.03,1,40),Qt=qt(D.dist*.82,130,1750),fe=D.tx+Math.cos(D.yaw)*D.dist*.12,oe=D.tz+Math.sin(D.yaw)*D.dist*.12,he=D.ty}else if(Rt=="tour"){As.t+=V/7.5;let bt=As.k,Ht=bt.length,se=Math.floor(As.t)%Ht,ce=As.t%1,xe=dn=>bt[(se+dn+Ht)%Ht],Ae=[0,1,2,3,4,5].map(dn=>U(xe(-1)[dn],xe(0)[dn],xe(1)[dn],xe(2)[dn],ce)),gn=Math.max(Ae[1]*0+Ae[2],Math.max(0,Ai(Ae[0],Ae[1]))+32);yt.up.set(0,1,0),ze.y=ze.init?ze.y+(gn-ze.y)*Math.min(1,V*1.6):gn,ze.init=!0,yt.position.set(Ae[0],ze.y,Ae[1]),yt.lookAt(Ae[3],Ae[5],Ae[4]),Ne=54,$t=1.5,Qt=620,fe=Ut(Ae[0],Ae[3],.55),oe=Ut(Ae[1],Ae[4],.55)}else{let bt=Rt=="train",Ht,se,ce,xe,Ae;bt?([Ht,se,ce]=le.pos,xe=Math.atan2(le.dir[2],le.dir[0]),Ae=34):(Ht=R.x,se=R.y,ce=R.z,xe=R.ang-R.lat*.018,Ae=Math.abs(R.v));let gn=!bt&&D.veh=="boat",dn=!bt&&D.veh=="bike",Ei=gn?(Mp,bp)=>Math.max(0,Ai(Mp,bp)):cn,Ci=bt?30:gn?9.4+Ae*.05:dn?4.9+Ae*.035:7.4+Ae*.028,Xs=bt?11.5:gn?3.5:dn?2.15:2.55,Kr=ze.orb||0,jr=Ht-Math.cos(xe+Kr)*Ci,Qr=ce-Math.sin(xe+Kr)*Ci,hr=se+Xs;hr=Math.max(hr,Ei(jr,Qr)+(dn?.8:1.1));let to=ze.init?1-Math.exp(-V*(bt?3:9)):1;ze.x+=(jr-ze.x)*to,ze.z+=(Qr-ze.z)*to,ze.y+=(hr-ze.y)*(ze.init?1-Math.exp(-V*6):1);let Tu=ze.x-Ht,Au=ze.z-ce,Cc=Math.hypot(Tu,Au)||1,Rc=Ci*1.16;Cc>Rc&&(ze.x=Ht+Tu/Cc*Rc,ze.z=ce+Au/Cc*Rc),ze.y=Math.max(ze.y,Ei(ze.x,ze.z)+(dn?.6:.9)),ze.init=!0,yt.up.set(0,1,0),yt.position.set(ze.x,ze.y,ze.z),yt.lookAt(Ht+Math.cos(xe)*(bt?26:5),se+(bt?4.5:dn?1.2:1.25),ce+Math.sin(xe)*(bt?26:5)),Ne=(bt?56:58)+Ae*.2,$t=.35,Qt=bt?330:dn||Qe.deep[Le(Ht,ce)]>.3?130:210,fe=Ht+Math.cos(xe)*Qt*.55,oe=ce+Math.sin(xe)*Qt*.55,he=se}_.aspect<1&&(Ne*=1.18),yt.fov+=(Ne-yt.fov)*(1-Math.exp(-V*4)),yt.fov||(yt.fov=Ne),yt.near=$t,yt.far=3e4,yt.updateProjectionMatrix(),yt.updateMatrixWorld(),Bt.uMap.value=Rt=="map"?Ye(700,1900,D.dist)*.9:0;let nn=Bt.uKey.value,fn=Qt*2/p.sh,Je=A.sun,Nn=Je.shadow.camera,qn=Math.abs(Qt-(Nn.R||0))>Qt*.02||Math.hypot(fe-(Nn.X||0),oe-(Nn.Z||0))>Qt*.02;if(qn){Nn.R=Qt,Nn.X=fe,Nn.Z=oe,Nn.left=Nn.bottom=-Qt,Nn.right=Nn.top=Qt,Nn.near=1,Nn.far=Qt*4+900,Nn.updateProjectionMatrix();let bt=new k().crossVectors(cs,nn).normalize(),Ht=new k().crossVectors(nn,bt),se=new k(fe,he,oe),ce=Math.round(se.dot(bt)/fn)*fn,xe=Math.round(se.dot(Ht)/fn)*fn,Ae=se.dot(nn);se.set(0,0,0).addScaledVector(bt,ce).addScaledVector(Ht,xe).addScaledVector(nn,Ae),Je.target.position.copy(se),Je.position.copy(se).addScaledVector(nn,Qt*2+450),Je.target.updateMatrixWorld(),Je.updateMatrixWorld(),Je.shadow.normalBias=qt(fn*1.3,.04,1.4),Je.shadow.bias=-25e-5,Je.shadow.radius=2}Vt-=V,(qn||os||Vt<=0||Rt!="map"&&Qt<340)&&(s.shadowMap.needsUpdate=!0,Vt=Rt=="map"?.12:0,os=!1),T.upd(yt.position),wt.update(yt),$e.u.uG.value.copy(Rt=="map"?new k(D.tx,0,D.tz):yt.position.clone().add(yt.getWorldDirection(new k).multiplyScalar(52))),$e.mesh.visible=p.gr>0&&(Rt!="map"||D.dist<150);{let bt=yt.getWorldDirection(new k),Ht=Rt!="map"||D.dist<170;if(ie.grp.visible=p.un>0&&Ht,it.grp.visible=Ht,Ht){let se=Rt=="map"?new k(D.tx,0,D.tz):yt.position.clone().addScaledVector(bt,30);ie.u.uG.value.copy(se),it.set(Rt=="map"?se:yt.position.clone().addScaledVector(bt,17))}}ct.material.uniforms.uW.value=Rt=="map"?Math.max(1.1,D.dist/190):lt.run?.34:1,ct.material.uniforms.uPl.value.set(R.x,R.z,Rt=="map"?0:1,lt.run?.55:1);{let bt=Rt=="free"||Rt=="auto",Ht=R.ang,se=D.veh=="bike"?-.06:-.05;Bt.uHeadI.value=bt?Bt.uNight.value*(D.veh=="bike"?.95:1):0,bt&&(Bt.uHeadP.value.set(R.x+Math.cos(Ht)*.6,R.y+(D.veh=="boat"?1.7:1.05),R.z+Math.sin(Ht)*.6),Bt.uHeadD.value.set(Math.cos(Ht),R.pitch*.9+se,Math.sin(Ht)).normalize())}St.posts.visible=yt.position.y<700}let cs=new k(0,1,0),Oe=new k;function En(){qr();let V=p.mir&&_.position.y<620;C.u.uRefOn.value=V?1:0,s.info.reset(),V&&P.render(s,M,_,[Math.round(Te*p.mir*.8),Math.round(Tn*p.mir*.8)],[C.mesh,A.dome,j,mn,on,$e.mesh,ie.grp,it.grp,dt.m,Et.m,ct,w,E,I,...mt.g],C.u),s.setRenderTarget(N.main),s.setClearColor(0,1),s.clear(),s.render(M,_),Oe.copy(_.position).addScaledVector(Bt.uSun.value,1e3).project(_);let rt=new k;_.getWorldDirection(rt);let ut=rt.dot(Bt.uSun.value),gt=ut>0?Ye(0,.45,ut)*(1-Ye(1.2,1.9,Math.max(Math.abs(Oe.x),Math.abs(Oe.y))))*(1-Bt.uNight.value)*(1-S.gloom)*.6:0;N.render(_,{ex:A.exposure*(1+.2*Bt.uMap.value),t:D.t,aoR:D.mode=="map"?qt(D.dist*.012,2.5,14):1.5,ray:gt,sun:new pe(Oe.x*.5+.5,Oe.y*.5+.5)}),t.tags(_,D,R)}let pi=()=>{let V=D.dist*1.55*Math.max(1,.9),rt=innerWidth/innerHeight;i.setAttribute("viewBox",[D.tx-V/2,D.tz-V/rt/2,V,V/rt].join(" ")),t.flat(R)},an=0,un=[],mi=!0;new IntersectionObserver(V=>{mi=V[0].isIntersecting}).observe(Jo("game"));function Jr(V){requestAnimationFrame(Jr);let rt=Math.min(.05,(V-an)/1e3),ut=V-an;if(an=V,!(D.paused||!mi||document.hidden)&&(di(rt),D.view3d?En():pi(),t.radar(R,D,Zt,le.pos),D.mode=="map"&&(V/400|0)!=((V-ut)/400|0)&&t.where(D.dist>1500?"Whole world":Cs(D.tx,D.tz)),ut<3e3&&D.view3d&&(un.push(ut),un.length>=50||un.length>=5&&un.reduce((gt,pt)=>gt+pt)>4e3))){un.sort((pt,yt)=>pt-yt);let gt=un[un.length>>1];if(un=[],gt>25&&gt<80&&Fn>.7)Fn=Math.max(.7,Fn-.12);else if(gt>30&&c&&f!="low"){let pt=["ultra","high","medium","low"];f=pt[pt.indexOf(f)+1],Fn=1,Wr()}else gt<13&&Fn<1&&(Fn=Math.min(1,Fn+.06))}}let Qo={st:D,goal:ht,P:R,U:Bt,Q:Su,REG:wu,cam:_,G:Jn,F:Qe,H:Ai,surfY:cn,svg:i,keys:$,cs:ze,scene:M,renderer:s,trees:wt,L:T,S:A,wx:S,WX:Tc,layers:{scenery:b,trains:y,races:w,turfs:E,newroads:F.groups.new,cycling:F.groups.cycle,wildroads:{set visible(V){F.groups.wild.visible=F.groups.dirt.visible=V},get visible(){return F.groups.dirt.visible}},wildlife:Tt.g},setMode:$r,setRoute:Ko,clearRoute:Ni,fly:Ec,whole:Zr,clampG:cr,ray:Ac,place:Ts,step:(V=0)=>{di(V),En(),t.radar(R,D,Zt,le.pos)},update:di,draw:En,size:qr,get lvl(){return f},get route(){return Zt},get found(){return An},setHour:V=>{D.hour=V,ws()},veh:V=>ls(V),setVeh:ls,fauna:Tt,adv:lt,snd:Ct,RUNS:$o,SPECIES:bu,roads:m,wild:{river:Qe.river,falls:H.falls,floor:at},get best(){return Ce},get seen(){return te},startRun(V){let rt=$o.find(ut=>ut.id==V);D.mode!="free"&&$r("free"),D.veh=rt.veh,R.roll=R.pitch=R.wh=0,Et.clear(),lt.start(rt,R),ze.init=!1,ze.orb=0,Xr(rt.pts,rt.veh=="boat"),t.run(lt),t.mode("free")},stopRun(){lt.stop(),Ni(),t.run(lt)},resetRun(){lt.run?lt.reset(R):D.veh=="boat"?ls("boat"):Ts(R.x,R.z),ze.init=!1},autoWx(V){bn=V,tn=V?1:0},setWx:V=>{D.wx=V},snapWx(){Object.assign(S,Tc[D.wx]),Bt.uSnow.value=S.snow,Bt.uWind.value=S.wind,ws(),A.env(M),jt=1e9},setQ:V=>{c=V=="auto",f=c?u:V,Fn=1,Wr(),On()},setView:V=>{D.view3d=V,i.style.display=V?"none":"block",Jo("gl").style.visibility=V?"":"hidden",Te=0},setLayer(V,rt){this.layers[V]&&(this.layers[V].visible=rt),os=!0},snap(){Object.assign(D,{tx:ht.tx,tz:ht.tz,dist:ht.dist,yaw:ht.yaw,pitch:ht.pitch}),D.ty=Math.max(0,cn(ht.tx,ht.tz))},regionAt:Cs};window.HP=Qo,Wr(),Zr(),Qo.snap(),t.bind(Qo),t.found(An),t.seen(te),o.get("hold")&&(D.paused=!0),await n(.99,"Rolling out"),di(0),En(),t.load(1),t.ready(),requestAnimationFrame(V=>{an=V,Jr(V)})}_p().catch(i=>{console.error(i);let t=document.getElementById("stage");t&&(t.textContent="The world could not start: "+i.message)});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
