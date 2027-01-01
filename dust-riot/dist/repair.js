(()=>{var Ff=0,Ou=1,Nf=2;var Xo=1,Bf=2,gi=3,ei=0,sn=1,ut=2,Bi=0,Er=1,Sn=2,zu=3,ku=4,Of=5,or=100,zf=101,kf=102,Vf=103,Gf=104,Hf=200,Wf=201,Xf=202,qf=203,$a=204,Ka=205,Yf=206,Zf=207,Jf=208,$f=209,Kf=210,Qf=211,jf=212,ed=213,td=214,Il=0,Pl=1,Dl=2,Cr=3,Ll=4,Ul=5,Fl=6,Nl=7,Bl=0,nd=1,id=2,Oi=0,rd=1,sd=2,od=3,ad=4,ld=5,cd=6,ud=7;var Vu=300,Nr=301,Br=302,Rs=303,Ol=304,qo=306,vn=1e3,rr=1001,fi=1002,Mn=1003,hd=1004;var Yo=1005;var Vt=1006,zl=1007;var on=1008;var ti=1009,Gu=1010,Hu=1011,Is=1012,kl=1013,xi=1014,ni=1015,Ps=1016,Vl=1017,Gl=1018,Ds=1020,Wu=35902,Xu=35899,qu=1021,Yu=1022,yn=1023,gs=1026,Ls=1027,Hl=1028,Wl=1029,Zu=1030,Xl=1031;var ql=1033,Zo=33776,Jo=33777,$o=33778,Ko=33779,Yl=35840,Zl=35841,Jl=35842,$l=35843,Kl=36196,Ql=37492,jl=37496,ec=37808,tc=37809,nc=37810,ic=37811,rc=37812,sc=37813,oc=37814,ac=37815,lc=37816,cc=37817,uc=37818,hc=37819,fc=37820,dc=37821,pc=36492,mc=36494,gc=36495,xc=36283,vc=36284,yc=36285,_c=36286;var wo=2300,Qa=2301,Za=2302,Iu=2400,Pu=2401,Du=2402;var fd=3200,dd=3201;var bc=0,pd=1,ii="",yt="srgb",Rr="srgb-linear",To="linear",mt="srgb";var Ar=7680;var Lu=519,md=512,gd=513,xd=514,Ju=515,vd=516,yd=517,_d=518,bd=519,ja=35044,wt=35048;var $u="300 es",jn=2e3,Ao=2001;var Ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var eu=Math.PI/180,el=180/Math.PI;function sr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function nt(i,e,t){return Math.max(e,Math.min(t,i))}function m0(i,e){return(i%e+e)%e}function tu(i,e,t){return(1-t)*i+t*e}function hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Le=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],p=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||l!==p||c!==d||h!==m){let x=1-a,f=l*p+c*d+h*m+u*v,_=f>=0?1:-1,w=1-f*f;if(w>Number.EPSILON){let y=Math.sqrt(w),b=Math.atan2(y,f*_);x=Math.sin(x*b)/y,a=Math.sin(a*b)/y}let g=a*_;if(l=l*x+p*g,c=c*x+d*g,h=h*x+m*g,u=u*x+v*g,x===1-a){let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],p=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+l*d-c*p,e[t+1]=l*m+h*p+c*u-a*d,e[t+2]=c*m+h*d+a*p-l*u,e[t+3]=h*m-a*u-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),p=l(n/2),d=l(r/2),m=l(s/2);switch(o){case"XYZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"YXZ":this._x=p*h*u+c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"ZXY":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u-p*d*m;break;case"ZYX":this._x=p*h*u-c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u+p*d*m;break;case"YZX":this._x=p*h*u+c*d*m,this._y=c*d*u+p*h*m,this._z=c*h*m-p*d*u,this._w=c*h*u-p*d*m;break;case"XZY":this._x=p*h*u-c*d*m,this._y=c*d*u-p*h*m,this._z=c*h*m+p*d*u,this._w=c*h*u+p*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(h-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,p=Math.sin(t*h)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=r*u+this._y*p,this._z=s*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nu=new B,rf=new Bt,Ke=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],d=n[5],m=n[8],v=r[0],x=r[3],f=r[6],_=r[1],w=r[4],g=r[7],y=r[2],b=r[5],E=r[8];return s[0]=o*v+a*_+l*y,s[3]=o*x+a*w+l*b,s[6]=o*f+a*g+l*E,s[1]=c*v+h*_+u*y,s[4]=c*x+h*w+u*b,s[7]=c*f+h*g+u*E,s[2]=p*v+d*_+m*y,s[5]=p*x+d*w+m*b,s[8]=p*f+d*g+m*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*s,d=c*s-o*l,m=t*u+n*p+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*c-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=p*v,e[4]=(h*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(iu.makeScale(e,t)),this}rotate(e){return this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},iu=new Ke;function Ku(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function xs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Md(){let i=xs("canvas");return i.style.display="block",i}var sf={};function vs(i){i in sf||(sf[i]=!0,console.warn(i))}function Sd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var of=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),af=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function g0(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===mt&&(r.r=Fi(r.r),r.g=Fi(r.g),r.b=Fi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(r.r=ms(r.r),r.g=ms(r.g),r.b=ms(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ii?To:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return vs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return vs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:e,whitePoint:n,transfer:To,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:of,fromXYZ:af,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var lt=g0();function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kr===void 0&&(Kr=xs("canvas")),Kr.width=e.width,Kr.height=e.height;let r=Kr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Fi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},x0=0,ys=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ru(r[o].image)):s.push(ru(r[o]))}else s=ru(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var v0=0,su=new B,un=class i extends Ni{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=rr,r=rr,s=Vt,o=on,a=yn,l=ti,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v0++}),this.uuid=sr(),this.name="",this.source=new ys(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vn:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case fi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vn:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case fi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Vu;un.DEFAULT_ANISOTROPY=1;var pt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],d=l[5],m=l[9],v=l[2],x=l[6],f=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(m+x)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,g=(d+1)/2,y=(f+1)/2,b=(h+p)/4,E=(u+v)/4,A=(m+x)/4;return w>g&&w>y?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=b/n,s=E/n):g>y?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=b/r,s=A/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=E/s,r=A/s),this.set(n,r,s,t),this}let _=Math.sqrt((x-m)*(x-m)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-v)/_,this.z=(p-h)/_,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nl=class extends Ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new un(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Vt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ys(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends nl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Eo=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var il=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Mn,this.minFilter=Mn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,$n):$n.fromBufferAttribute(s,o),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ba.copy(n.boundingBox)),ba.applyMatrix4(e.matrixWorld),this.union(ba)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(uo),Ma.subVectors(this.max,uo),Qr.subVectors(e.a,uo),jr.subVectors(e.b,uo),es.subVectors(e.c,uo),Qi.subVectors(jr,Qr),ji.subVectors(es,jr),Mr.subVectors(Qr,es);let t=[0,-Qi.z,Qi.y,0,-ji.z,ji.y,0,-Mr.z,Mr.y,Qi.z,0,-Qi.x,ji.z,0,-ji.x,Mr.z,0,-Mr.x,-Qi.y,Qi.x,0,-ji.y,ji.x,0,-Mr.y,Mr.x,0];return!ou(t,Qr,jr,es,Ma)||(t=[1,0,0,0,1,0,0,0,1],!ou(t,Qr,jr,es,Ma))?!1:(Sa.crossVectors(Qi,ji),t=[Sa.x,Sa.y,Sa.z],ou(t,Qr,jr,es,Ma))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ri=[new B,new B,new B,new B,new B,new B,new B,new B],$n=new B,ba=new di,Qr=new B,jr=new B,es=new B,Qi=new B,ji=new B,Mr=new B,uo=new B,Ma=new B,Sa=new B,Sr=new B;function ou(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Sr.fromArray(i,s);let a=r.x*Math.abs(Sr.x)+r.y*Math.abs(Sr.y)+r.z*Math.abs(Sr.z),l=e.dot(Sr),c=t.dot(Sr),h=n.dot(Sr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var y0=new di,ho=new B,au=new B,pi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):y0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ho.subVectors(e,this.center);let t=ho.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ho,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ho.copy(e.center).add(au)),this.expandByPoint(ho.copy(e.center).sub(au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ii=new B,lu=new B,wa=new B,er=new B,cu=new B,Ta=new B,uu=new B,_s=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){lu.copy(e).add(t).multiplyScalar(.5),wa.copy(t).sub(e).normalize(),er.copy(this.origin).sub(lu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(wa),a=er.dot(this.direction),l=-er.dot(wa),c=er.lengthSq(),h=Math.abs(1-o*o),u,p,d,m;if(h>0)if(u=o*l-a,p=o*a-l,m=s*h,u>=0)if(p>=-m)if(p<=m){let v=1/h;u*=v,p*=v,d=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p=-s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*s+a)),p=u>0?-s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(u=Math.max(0,-(o*s+a)),p=u>0?s:Math.min(Math.max(-s,-l),s),d=-u*u+p*(p+2*l)+c);else p=o>0?-s:s,u=Math.max(0,-(o*p+a)),d=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(lu).addScaledVector(wa,p),d}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);let n=Ii.dot(this.direction),r=Ii.dot(Ii)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,r,s){cu.subVectors(t,e),Ta.subVectors(n,e),uu.crossVectors(cu,Ta);let o=this.direction.dot(uu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;er.subVectors(this.origin,e);let l=a*this.direction.dot(Ta.crossVectors(er,Ta));if(l<0)return null;let c=a*this.direction.dot(cu.cross(er));if(c<0||l+c>o)return null;let h=-a*er.dot(uu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rt=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,p,d,m,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,p,d,m,v,x)}set(e,t,n,r,s,o,a,l,c,h,u,p,d,m,v,x){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=p,f[3]=d,f[7]=m,f[11]=v,f[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ts.setFromMatrixColumn(e,0).length(),s=1/ts.setFromMatrixColumn(e,1).length(),o=1/ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let p=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+m*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,d=l*u,m=c*h,v=c*u;t[0]=p+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,d=l*u,m=c*h,v=c*u;t[0]=p-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,d=o*u,m=a*h,v=a*u;t[0]=l*h,t[4]=m*c-d,t[8]=p*c+v,t[1]=l*u,t[5]=v*c+p,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-p*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+m,t[10]=p-v*u}else if(e.order==="XZY"){let p=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_0,e,b0)}lookAt(e,t,n){let r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),tr.crossVectors(n,Rn),tr.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),tr.crossVectors(n,Rn)),tr.normalize(),Aa.crossVectors(Rn,tr),r[0]=tr.x,r[4]=Aa.x,r[8]=Rn.x,r[1]=tr.y,r[5]=Aa.y,r[9]=Rn.y,r[2]=tr.z,r[6]=Aa.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],d=n[13],m=n[2],v=n[6],x=n[10],f=n[14],_=n[3],w=n[7],g=n[11],y=n[15],b=r[0],E=r[4],A=r[8],M=r[12],S=r[1],R=r[5],C=r[9],T=r[13],I=r[2],U=r[6],L=r[10],J=r[14],W=r[3],re=r[7],he=r[11],k=r[15];return s[0]=o*b+a*S+l*I+c*W,s[4]=o*E+a*R+l*U+c*re,s[8]=o*A+a*C+l*L+c*he,s[12]=o*M+a*T+l*J+c*k,s[1]=h*b+u*S+p*I+d*W,s[5]=h*E+u*R+p*U+d*re,s[9]=h*A+u*C+p*L+d*he,s[13]=h*M+u*T+p*J+d*k,s[2]=m*b+v*S+x*I+f*W,s[6]=m*E+v*R+x*U+f*re,s[10]=m*A+v*C+x*L+f*he,s[14]=m*M+v*T+x*J+f*k,s[3]=_*b+w*S+g*I+y*W,s[7]=_*E+w*R+g*U+y*re,s[11]=_*A+w*C+g*L+y*he,s[15]=_*M+w*T+g*J+y*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],d=e[14],m=e[3],v=e[7],x=e[11],f=e[15];return m*(+s*l*u-r*c*u-s*a*p+n*c*p+r*a*d-n*l*d)+v*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*h-s*l*h)+x*(+t*c*u-t*a*d-s*o*u+n*o*d+s*a*h-n*c*h)+f*(-r*a*h-t*l*u+t*a*p+r*o*u-n*o*p+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],d=e[11],m=e[12],v=e[13],x=e[14],f=e[15],_=u*x*c-v*p*c+v*l*d-a*x*d-u*l*f+a*p*f,w=m*p*c-h*x*c-m*l*d+o*x*d+h*l*f-o*p*f,g=h*v*c-m*u*c+m*a*d-o*v*d-h*a*f+o*u*f,y=m*u*l-h*v*l-m*a*p+o*v*p+h*a*x-o*u*x,b=t*_+n*w+r*g+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return e[0]=_*E,e[1]=(v*p*s-u*x*s-v*r*d+n*x*d+u*r*f-n*p*f)*E,e[2]=(a*x*s-v*l*s+v*r*c-n*x*c-a*r*f+n*l*f)*E,e[3]=(u*l*s-a*p*s-u*r*c+n*p*c+a*r*d-n*l*d)*E,e[4]=w*E,e[5]=(h*x*s-m*p*s+m*r*d-t*x*d-h*r*f+t*p*f)*E,e[6]=(m*l*s-o*x*s-m*r*c+t*x*c+o*r*f-t*l*f)*E,e[7]=(o*p*s-h*l*s+h*r*c-t*p*c-o*r*d+t*l*d)*E,e[8]=g*E,e[9]=(m*u*s-h*v*s-m*n*d+t*v*d+h*n*f-t*u*f)*E,e[10]=(o*v*s-m*a*s+m*n*c-t*v*c-o*n*f+t*a*f)*E,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*d-t*a*d)*E,e[12]=y*E,e[13]=(h*v*r-m*u*r+m*n*p-t*v*p-h*n*x+t*u*x)*E,e[14]=(m*a*r-o*v*r-m*n*l+t*v*l+o*n*x-t*a*x)*E,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,p=s*c,d=s*h,m=s*u,v=o*h,x=o*u,f=a*u,_=l*c,w=l*h,g=l*u,y=n.x,b=n.y,E=n.z;return r[0]=(1-(v+f))*y,r[1]=(d+g)*y,r[2]=(m-w)*y,r[3]=0,r[4]=(d-g)*b,r[5]=(1-(p+f))*b,r[6]=(x+_)*b,r[7]=0,r[8]=(m+w)*E,r[9]=(x-_)*E,r[10]=(1-(p+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ts.set(r[0],r[1],r[2]).length(),o=ts.set(r[4],r[5],r[6]).length(),a=ts.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Kn.copy(this);let c=1/s,h=1/o,u=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=jn,l=!1){let c=this.elements,h=2*s/(t-e),u=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),m,v;if(l)m=s/(o-s),v=o*s/(o-s);else if(a===jn)m=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ao)m=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),m,v;if(l)m=1/(o-s),v=o/(o-s);else if(a===jn)m=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ao)m=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ts=new B,Kn=new rt,_0=new B(0,0,0),b0=new B(1,1,1),tr=new B,Aa=new B,Rn=new B,lf=new rt,cf=new Bt,hn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cf.setFromEuler(this),this.setFromQuaternion(cf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},M0=0,uf=new B,ns=new Bt,Pi=new rt,Ea=new B,fo=new B,S0=new B,w0=new Bt,hf=new B(1,0,0),ff=new B(0,1,0),df=new B(0,0,1),pf={type:"added"},T0={type:"removed"},is={type:"childadded",child:null},hu={type:"childremoved",child:null},gt=class i extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:M0++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new hn,n=new Bt,r=new B(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new Ke}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(hf,e)}rotateY(e){return this.rotateOnAxis(ff,e)}rotateZ(e){return this.rotateOnAxis(df,e)}translateOnAxis(e,t){return uf.copy(e).applyQuaternion(this.quaternion),this.position.add(uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hf,e)}translateY(e){return this.translateOnAxis(ff,e)}translateZ(e){return this.translateOnAxis(df,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(fo,Ea,this.up):Pi.lookAt(Ea,fo,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),ns.setFromRotationMatrix(Pi),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pf),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(T0),hu.child=e,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pf),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,e,S0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};gt.DEFAULT_UP=new B(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=new B,Di=new B,fu=new B,Li=new B,rs=new B,ss=new B,mf=new B,du=new B,pu=new B,mu=new B,gu=new pt,xu=new pt,vu=new pt,Ui=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Qn.subVectors(e,t),r.cross(Qn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Qn.subVectors(r,t),Di.subVectors(n,t),fu.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(Di),l=Qn.dot(fu),c=Di.dot(Di),h=Di.dot(fu),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let p=1/u,d=(c*l-a*h)*p,m=(o*h-a*l)*p;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Li.x),l.addScaledVector(o,Li.y),l.addScaledVector(a,Li.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return gu.setScalar(0),xu.setScalar(0),vu.setScalar(0),gu.fromBufferAttribute(e,t),xu.fromBufferAttribute(e,n),vu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gu,s.x),o.addScaledVector(xu,s.y),o.addScaledVector(vu,s.z),o}static isFrontFacing(e,t,n,r){return Qn.subVectors(n,t),Di.subVectors(e,t),Qn.cross(Di).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),Qn.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;rs.subVectors(r,n),ss.subVectors(s,n),du.subVectors(e,n);let l=rs.dot(du),c=ss.dot(du);if(l<=0&&c<=0)return t.copy(n);pu.subVectors(e,r);let h=rs.dot(pu),u=ss.dot(pu);if(h>=0&&u<=h)return t.copy(r);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(rs,o);mu.subVectors(e,s);let d=rs.dot(mu),m=ss.dot(mu);if(m>=0&&d<=m)return t.copy(s);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(ss,a);let x=h*m-d*u;if(x<=0&&u-h>=0&&d-m>=0)return mf.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(mf,a);let f=1/(x+v+p);return o=v*f,a=p*f,t.copy(n).addScaledVector(rs,o).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},nr={h:0,s:0,l:0},Ca={h:0,s:0,l:0};function yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Oe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=lt.workingColorSpace){if(e=m0(e,1),t=nt(t,0,1),n=nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yu(o,s,e+1/3),this.g=yu(o,s,e),this.b=yu(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=wd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return lt.workingToColorSpace(cn.copy(this),e),Math.round(nt(cn.r*255,0,255))*65536+Math.round(nt(cn.g*255,0,255))*256+Math.round(nt(cn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(cn.copy(this),t);let n=cn.r,r=cn.g,s=cn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e=yt){lt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,r=cn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(nr),this.setHSL(nr.h+e,nr.s+t,nr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nr),e.getHSL(Ca);let n=tu(nr.h,Ca.h,t),r=tu(nr.s,Ca.s,t),s=tu(nr.l,Ca.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Oe;Oe.NAMES=wd;var A0=0,Vn=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=Er,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$a,this.blendDst=Ka,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$a&&(n.blendSrc=this.blendSrc),this.blendDst!==Ka&&(n.blendDst=this.blendDst),this.blendEquation!==or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},St=class extends Vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new B,Ra=new Le,E0=0,Qe=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ja,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ra.fromBufferAttribute(this,t),Ra.applyMatrix3(e),this.setXY(t,Ra.x,Ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ja&&(e.usage=this.usage),e}};var Ro=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Io=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var He=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},C0=0,zn=new rt,_u=new gt,os=new B,In=new di,po=new di,$t=new B,$e=class i extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ku(e)?Io:Ro)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Ke().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];In.setFromBufferAttribute(s),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];po.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(In.min,po.min),In.expandByPoint($t),$t.addVectors(In.max,po.max),In.expandByPoint($t)):(In.expandByPoint(po.min),In.expandByPoint(po.max))}In.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)$t.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared($t));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(os.fromBufferAttribute(e,c),$t.add(os)),r=Math.max(r,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qe(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new B,l[A]=new B;let c=new B,h=new B,u=new B,p=new Le,d=new Le,m=new Le,v=new B,x=new B;function f(A,M,S){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),p.fromBufferAttribute(s,A),d.fromBufferAttribute(s,M),m.fromBufferAttribute(s,S),h.sub(c),u.sub(c),d.sub(p),m.sub(p);let R=1/(d.x*m.y-m.x*d.y);isFinite(R)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(R),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(R),a[A].add(v),a[M].add(v),a[S].add(v),l[A].add(x),l[M].add(x),l[S].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,M=_.length;A<M;++A){let S=_[A],R=S.start,C=S.count;for(let T=R,I=R+C;T<I;T+=3)f(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let w=new B,g=new B,y=new B,b=new B;function E(A){y.fromBufferAttribute(r,A),b.copy(y);let M=a[A];w.copy(M),w.sub(y.multiplyScalar(y.dot(M))).normalize(),g.crossVectors(b,M);let R=g.dot(l[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,R)}for(let A=0,M=_.length;A<M;++A){let S=_[A],R=S.start,C=S.count;for(let T=R,I=R+C;T<I;T+=3)E(e.getX(T+0)),E(e.getX(T+1)),E(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new B,s=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let p=0,d=e.count;p<d;p+=3){let m=e.getX(p+0),v=e.getX(p+1),x=e.getX(p+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,x),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),d=0,m=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let f=0;f<h;f++)p[m++]=c[d++]}return new Qe(p,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let p=0,d=u.length;p<d;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gf=new rt,wr=new _s,Ia=new pi,xf=new B,Pa=new B,Da=new B,La=new B,bu=new B,Ua=new B,vf=new B,Fa=new B,Ze=class extends gt{constructor(e=new $e,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Ua.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(bu.fromBufferAttribute(u,e),o?Ua.addScaledVector(bu,h):Ua.addScaledVector(bu.sub(t),h))}t.add(Ua)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),wr.copy(e.ray).recast(e.near),!(Ia.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Ia,xf)===null||wr.origin.distanceToSquared(xf)>(e.far-e.near)**2))&&(gf.copy(s).invert(),wr.copy(e.ray).applyMatrix4(gf),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let x=p[m],f=o[x.materialIndex],_=Math.max(x.start,d.start),w=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let g=_,y=w;g<y;g+=3){let b=a.getX(g),E=a.getX(g+1),A=a.getX(g+2);r=Na(this,f,e,n,c,h,u,b,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let x=m,f=v;x<f;x+=3){let _=a.getX(x),w=a.getX(x+1),g=a.getX(x+2);r=Na(this,o,e,n,c,h,u,_,w,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let x=p[m],f=o[x.materialIndex],_=Math.max(x.start,d.start),w=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let g=_,y=w;g<y;g+=3){let b=g,E=g+1,A=g+2;r=Na(this,f,e,n,c,h,u,b,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let x=m,f=v;x<f;x+=3){let _=x,w=x+1,g=x+2;r=Na(this,o,e,n,c,h,u,_,w,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function R0(i,e,t,n,r,s,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===ei,a),l===null)return null;Fa.copy(a),Fa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Fa);return c<t.near||c>t.far?null:{distance:c,point:Fa.clone(),object:i}}function Na(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Pa),i.getVertexPosition(l,Da),i.getVertexPosition(c,La);let h=R0(i,e,t,n,Pa,Da,La,vf);if(h){let u=new B;Ui.getBarycoord(vf,Pa,Da,La,u),r&&(h.uv=Ui.getInterpolatedAttribute(r,a,l,c,u,new Le)),s&&(h.uv1=Ui.getInterpolatedAttribute(s,a,l,c,u,new Le)),o&&(h.normal=Ui.getInterpolatedAttribute(o,a,l,c,u,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new B,materialIndex:0};Ui.getNormal(Pa,Da,La,p.normal),h.face=p,h.barycoord=u}return h}var Kt=class i extends $e{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function m(v,x,f,_,w,g,y,b,E,A,M){let S=g/E,R=y/A,C=g/2,T=y/2,I=b/2,U=E+1,L=A+1,J=0,W=0,re=new B;for(let he=0;he<L;he++){let k=he*R-T;for(let G=0;G<U;G++){let X=G*S-C;re[v]=X*_,re[x]=k*w,re[f]=I,c.push(re.x,re.y,re.z),re[v]=0,re[x]=0,re[f]=b>0?1:-1,h.push(re.x,re.y,re.z),u.push(G/E),u.push(1-he/A),J+=1}}for(let he=0;he<A;he++)for(let k=0;k<E;k++){let G=p+k+U*he,X=p+k+U*(he+1),se=p+(k+1)+U*(he+1),ne=p+(k+1)+U*he;l.push(G,X,ne),l.push(X,se,ne),W+=6}a.addGroup(d,W,M),d+=W,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function fn(i){let e={};for(let t=0;t<i.length;t++){let n=Or(i[t]);for(let r in n)e[r]=n[r]}return e}function I0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Td={clone:Or,merge:fn},P0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ft=class extends Vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=I0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Po=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ir=new B,yf=new Le,_f=new Le,rn=class extends Po{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=el*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return el*2*Math.atan(Math.tan(eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,yf,_f),t.subVectors(_f,yf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(eu*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},as=-90,ls=1,rl=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rn(as,ls,e,t);r.layers=this.layers,this.add(r);let s=new rn(as,ls,e,t);s.layers=this.layers,this.add(s);let o=new rn(as,ls,e,t);o.layers=this.layers,this.add(o);let a=new rn(as,ls,e,t);a.layers=this.layers,this.add(a);let l=new rn(as,ls,e,t);l.layers=this.layers,this.add(l);let c=new rn(as,ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===jn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,p,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Do=class extends un{constructor(e=[],t=Nr,n,r,s,o,a,l,c,h){super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sl=class extends kn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Do(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Kt(5,5,5),s=new ft({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Bi});s.uniforms.tEquirect.value=t;let o=new Ze(r,s),a=t.minFilter;return t.minFilter===on&&(t.minFilter=Vt),new rl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},bt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},L0={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let x=t.getJointPose(v,n),f=this._getHandJoint(c,v);x!==null&&(f.matrix.fromArray(x.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=x.radius),f.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&p>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ms=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Uo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ja,this.updateRanges=[],this.version=0,this.uuid=sr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=sr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new B,Ss=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),r=vt(r,this.array),s=vt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Qe(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ws=class extends Vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},cs,mo=new B,us=new B,hs=new B,fs=new Le,go=new Le,Ad=new rt,Ba=new B,xo=new B,Oa=new B,bf=new Le,Mu=new Le,Mf=new Le,Fo=class extends gt{constructor(e=new ws){if(super(),this.isSprite=!0,this.type="Sprite",cs===void 0){cs=new $e;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uo(t,5);cs.setIndex([0,1,2,0,2,3]),cs.setAttribute("position",new Ss(n,3,0,!1)),cs.setAttribute("uv",new Ss(n,2,3,!1))}this.geometry=cs,this.material=e,this.center=new Le(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),Ad.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-hs.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;za(Ba.set(-.5,-.5,0),hs,o,us,r,s),za(xo.set(.5,-.5,0),hs,o,us,r,s),za(Oa.set(.5,.5,0),hs,o,us,r,s),bf.set(0,0),Mu.set(1,0),Mf.set(1,1);let a=e.ray.intersectTriangle(Ba,xo,Oa,!1,mo);if(a===null&&(za(xo.set(-.5,.5,0),hs,o,us,r,s),Mu.set(0,1),a=e.ray.intersectTriangle(Ba,Oa,xo,!1,mo),a===null))return;let l=e.ray.origin.distanceTo(mo);l<e.near||l>e.far||t.push({distance:l,point:mo.clone(),uv:Ui.getInterpolation(mo,Ba,xo,Oa,bf,Mu,Mf,new Le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function za(i,e,t,n,r,s){fs.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(go.x=s*fs.x-r*fs.y,go.y=r*fs.x+s*fs.y):go.copy(fs),i.copy(e),i.x+=go.x,i.y+=go.y,i.applyMatrix4(Ad)}var Pn=class extends un{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Mn,h=Mn,u,p){super(null,o,a,l,c,h,r,s,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class extends Qe{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ds=new rt,Sf=new rt,ka=[],wf=new di,U0=new rt,vo=new Ze,yo=new pi,jt=class extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Qt(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,U0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),wf.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(wf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),yo.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(yo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vo.geometry=this.geometry,vo.material=this.material,vo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yo.copy(this.boundingSphere),yo.applyMatrix4(n),e.ray.intersectsSphere(yo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ds),Sf.multiplyMatrices(n,ds),vo.matrixWorld=Sf,vo.raycast(e,ka);for(let o=0,a=ka.length;o<a;o++){let l=ka[o];l.instanceId=s,l.object=this,t.push(l)}ka.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Qt(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(r*this.count),r,this.count,Hl,ni));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Su=new B,F0=new B,N0=new Ke,ui=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Su.subVectors(n,t).cross(F0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Su),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||N0.getNormalMatrix(e),r=this.coplanarPoint(Su).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Tr=new pi,B0=new Le(.5,.5),Va=new B,Ts=class{constructor(e=new ui,t=new ui,n=new ui,r=new ui,s=new ui,o=new ui){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=jn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],u=s[5],p=s[6],d=s[7],m=s[8],v=s[9],x=s[10],f=s[11],_=s[12],w=s[13],g=s[14],y=s[15];if(r[0].setComponents(c-o,d-h,f-m,y-_).normalize(),r[1].setComponents(c+o,d+h,f+m,y+_).normalize(),r[2].setComponents(c+a,d+u,f+v,y+w).normalize(),r[3].setComponents(c-a,d-u,f-v,y-w).normalize(),n)r[4].setComponents(l,p,x,g).normalize(),r[5].setComponents(c-l,d-p,f-x,y-g).normalize();else if(r[4].setComponents(c-l,d-p,f-x,y-g).normalize(),t===jn)r[5].setComponents(c+l,d+p,f+x,y+g).normalize();else if(t===Ao)r[5].setComponents(l,p,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Tr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Tr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Tr)}intersectsSprite(e){Tr.center.set(0,0,0);let t=B0.distanceTo(e.center);return Tr.radius=.7071067811865476+t,Tr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Tr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Va.x=r.normal.x>0?e.max.x:e.min.x,Va.y=r.normal.y>0?e.max.y:e.min.y,Va.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Va)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var As=class extends Vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ol=new B,al=new B,Tf=new rt,_o=new _s,Ga=new pi,wu=new B,Af=new B,ll=class extends gt{constructor(e=new $e,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ol.fromBufferAttribute(t,r-1),al.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ol.distanceTo(al);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),Ga.radius+=s,e.ray.intersectsSphere(Ga)===!1)return;Tf.copy(r).invert(),_o.copy(e.ray).applyMatrix4(Tf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){let f=h.getX(v),_=h.getX(v+1),w=Ha(this,e,_o,l,f,_,v);w&&t.push(w)}if(this.isLineLoop){let v=h.getX(m-1),x=h.getX(d),f=Ha(this,e,_o,l,v,x,m-1);f&&t.push(f)}}else{let d=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let v=d,x=m-1;v<x;v+=c){let f=Ha(this,e,_o,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=Ha(this,e,_o,l,m-1,d,m-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ha(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ol.fromBufferAttribute(a,r),al.fromBufferAttribute(a,s),t.distanceSqToSegment(ol,al,wu,Af)>n)return;wu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(wu);if(!(c<e.near||c>e.far))return{distance:c,point:Af.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ef=new B,Cf=new B,No=class extends ll{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ef.fromBufferAttribute(t,r),Cf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ef.distanceTo(Cf);e.setAttribute("lineDistance",new He(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cl=class extends Vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rf=new rt,Uu=new _s,Wa=new pi,Xa=new B,Ir=class extends gt{constructor(e=new $e,t=new cl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wa.copy(n.boundingSphere),Wa.applyMatrix4(r),Wa.radius+=s,e.ray.intersectsSphere(Wa)===!1)return;Rf.copy(r).invert(),Uu.copy(e.ray).applyMatrix4(Rf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=p,v=d;m<v;m++){let x=c.getX(m);Xa.fromBufferAttribute(u,x),If(Xa,x,l,r,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=p,v=d;m<v;m++)Xa.fromBufferAttribute(u,m),If(Xa,m,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function If(i,e,t,n,r,s,o){let a=Uu.distanceSqToPoint(i);if(a<t){let l=new B;Uu.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var en=class extends un{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pr=class extends un{constructor(e,t,n=xi,r,s,o,a=Mn,l=Mn,c,h=gs,u=1){if(h!==gs&&h!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:u};super(p,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ys(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Bo=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var mi=class i extends $e{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],p=[],d=[],m=0,v=[],x=n/2,f=0;_(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2));function _(){let g=new B,y=new B,b=0,E=(t-e)/n;for(let A=0;A<=s;A++){let M=[],S=A/s,R=S*(t-e)+e;for(let C=0;C<=r;C++){let T=C/r,I=T*l+a,U=Math.sin(I),L=Math.cos(I);y.x=R*U,y.y=-S*n+x,y.z=R*L,u.push(y.x,y.y,y.z),g.set(U,E,L).normalize(),p.push(g.x,g.y,g.z),d.push(T,1-S),M.push(m++)}v.push(M)}for(let A=0;A<r;A++)for(let M=0;M<s;M++){let S=v[M][A],R=v[M+1][A],C=v[M+1][A+1],T=v[M][A+1];(e>0||M!==0)&&(h.push(S,R,T),b+=3),(t>0||M!==s-1)&&(h.push(R,C,T),b+=3)}c.addGroup(f,b,0),f+=b}function w(g){let y=m,b=new Le,E=new B,A=0,M=g===!0?e:t,S=g===!0?1:-1;for(let C=1;C<=r;C++)u.push(0,x*S,0),p.push(0,S,0),d.push(.5,.5),m++;let R=m;for(let C=0;C<=r;C++){let I=C/r*l+a,U=Math.cos(I),L=Math.sin(I);E.x=M*L,E.y=x*S,E.z=M*U,u.push(E.x,E.y,E.z),p.push(0,S,0),b.x=U*.5+.5,b.y=L*.5*S+.5,d.push(b.x,b.y),m++}for(let C=0;C<r;C++){let T=y+C,I=R+C;g===!0?h.push(I,I+1,T):h.push(I+1,I,T),A+=3}c.addGroup(f,A,g===!0?1:2),f+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,d=(o-h)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Le:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new B,r=[],s=[],o=[],a=new B,l=new rt;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new B)}s[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(nt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(nt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Oo=class extends Gn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Le){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*h-d*u+this.aX,c=p*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends Oo{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let p=(o-s)/c-(a-s)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,d*=h,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var qa=new B,Tu=new ju,Au=new ju,Eu=new ju,Dn=class extends Gn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new B){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(qa.subVectors(r[0],r[1]).add(r[0]),c=qa);let u=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(qa.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=qa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(p),d),x=Math.pow(p.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),x<1e-4&&(x=v),Tu.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,v,x),Au.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,v,x),Eu.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,v,x)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Au.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Eu.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(Tu.calc(l),Au.calc(l),Eu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function O0(i,e){let t=1-i;return t*t*e}function z0(i,e){return 2*(1-i)*i*e}function k0(i,e){return i*i*e}function Mo(i,e,t,n){return O0(i,e)+z0(i,t)+k0(i,n)}function V0(i,e){let t=1-i;return t*t*t*e}function G0(i,e){let t=1-i;return 3*t*t*i*e}function H0(i,e){return 3*(1-i)*i*i*e}function W0(i,e){return i*i*i*e}function So(i,e,t,n,r){return V0(i,e)+G0(i,t)+H0(i,n)+W0(i,r)}var hl=class extends Gn{constructor(e=new Le,t=new Le,n=new Le,r=new Le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(So(e,r.x,s.x,o.x,a.x),So(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fl=class extends Gn{constructor(e=new B,t=new B,n=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(So(e,r.x,s.x,o.x,a.x),So(e,r.y,s.y,o.y,a.y),So(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends Gn{constructor(e=new Le,t=new Le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends Gn{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ml=class extends Gn{constructor(e=new Le,t=new Le,n=new Le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Le){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Mo(e,r.x,s.x,o.x),Mo(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends Gn{constructor(e=new B,t=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new B){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Mo(e,r.x,s.x,o.x),Mo(e,r.y,s.y,o.y),Mo(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Le){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(Pf(a,l.x,c.x,h.x,u.x),Pf(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Le().fromArray(r))}return this}},X0=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Dn,CubicBezierCurve:hl,CubicBezierCurve3:fl,EllipseCurve:Oo,LineCurve:dl,LineCurve3:pl,QuadraticBezierCurve:ml,QuadraticBezierCurve3:zo,SplineCurve:gl});var ar=class i extends $e{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=nt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],h=1/t,u=new B,p=new Le,d=new B,m=new B,v=new B,x=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-x,d.z=f*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:x=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,d.x=f*1,d.y=-x,d.z=f*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=t;_++){let w=n+_*h*r,g=Math.sin(w),y=Math.cos(w);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*g,u.y=e[b].y,u.z=e[b].x*y,o.push(u.x,u.y,u.z),p.x=_/t,p.y=b/(e.length-1),a.push(p.x,p.y);let E=l[3*b+0]*g,A=l[3*b+1],M=l[3*b+0]*y;c.push(E,A,M)}}for(let _=0;_<t;_++)for(let w=0;w<e.length-1;w++){let g=w+_*e.length,y=g,b=g+e.length,E=g+e.length+1,A=g+1;s.push(y,b,A),s.push(E,A,b)}this.setIndex(s),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(a,2)),this.setAttribute("normal",new He(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var It=class i extends $e{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,p=t/l,d=[],m=[],v=[],x=[];for(let f=0;f<h;f++){let _=f*p-o;for(let w=0;w<c;w++){let g=w*u-s;m.push(g,-_,0),v.push(0,0,1),x.push(w/a),x.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<a;_++){let w=_+c*f,g=_+c*(f+1),y=_+1+c*(f+1),b=_+1+c*f;d.push(w,g,b),d.push(g,y,b)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ko=class i extends $e{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=e,p=(t-e)/r,d=new B,m=new Le;for(let v=0;v<=r;v++){for(let x=0;x<=n;x++){let f=s+x/n*o;d.x=u*Math.cos(f),d.y=u*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=p}for(let v=0;v<r;v++){let x=v*(n+1);for(let f=0;f<n;f++){let _=f+x,w=_,g=_+n+1,y=_+n+2,b=_+1;a.push(w,g,b),a.push(g,y,b)}}this.setIndex(a),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gt=class i extends $e{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,p=new B,d=[],m=[],v=[],x=[];for(let f=0;f<=n;f++){let _=[],w=f/n,g=0;f===0&&o===0?g=.5/t:f===n&&l===Math.PI&&(g=-.5/t);for(let y=0;y<=t;y++){let b=y/t;u.x=-e*Math.cos(r+b*s)*Math.sin(o+w*a),u.y=e*Math.cos(o+w*a),u.z=e*Math.sin(r+b*s)*Math.sin(o+w*a),m.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),x.push(b+g,1-w),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<t;_++){let w=h[f][_+1],g=h[f][_],y=h[f+1][_],b=h[f+1][_+1];(f!==0||o>0)&&d.push(w,g,b),(f!==n-1||l<Math.PI)&&d.push(g,y,b)}this.setIndex(d),this.setAttribute("position",new He(m,3)),this.setAttribute("normal",new He(v,3)),this.setAttribute("uv",new He(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var dt=class i extends $e{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new B,u=new B,p=new B;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,x=d/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(v),u.y=(e+t*Math.cos(x))*Math.sin(v),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(u,h).normalize(),l.push(p.x,p.y,p.z),c.push(m/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,x=(r+1)*(d-1)+m-1,f=(r+1)*(d-1)+m,_=(r+1)*d+m;o.push(v,x,_),o.push(x,f,_)}this.setIndex(o),this.setAttribute("position",new He(a,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var lr=class i extends $e{constructor(e=new zo(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new Le,h=new B,u=[],p=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(p,3)),this.setAttribute("uv",new He(d,2));function v(){for(let w=0;w<t;w++)x(w);x(s===!1?t:0),_(),f()}function x(w){h=e.getPointAt(w/t,h);let g=o.normals[w],y=o.binormals[w];for(let b=0;b<=r;b++){let E=b/r*Math.PI*2,A=Math.sin(E),M=-Math.cos(E);l.x=M*g.x+A*y.x,l.y=M*g.y+A*y.y,l.z=M*g.z+A*y.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let w=1;w<=t;w++)for(let g=1;g<=r;g++){let y=(r+1)*(w-1)+(g-1),b=(r+1)*w+(g-1),E=(r+1)*w+g,A=(r+1)*(w-1)+g;m.push(y,b,A),m.push(b,E,A)}}function _(){for(let w=0;w<=t;w++)for(let g=0;g<=r;g++)c.x=w/t,c.y=g/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new X0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var at=class extends Vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Vo=class extends Vn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xl=class extends Vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},vl=class extends Vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ya(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function q0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Dr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yl=class extends Dr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:s=e,a=2*t-n;break;case Du:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:o=e,l=2*n-t;break;case Du:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,x=v*m,f=-p*x+2*p*v-p*m,_=(1+p)*x+(-1.5-2*p)*v+(-.5+p)*m+1,w=(-1-d)*x+(1.5+d)*v+.5*m,g=d*x-d*v;for(let y=0;y!==a;++y)s[y]=f*o[h+y]+_*o[c+y]+w*o[l+y]+g*o[u+y];return s}},_l=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let p=0;p!==a;++p)s[p]=o[c+p]*u+o[l+p]*h;return s}},bl=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ya(t,this.TimeBufferType),this.values=Ya(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ya(e.times,Array),values:Ya(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case wo:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Za:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Za}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&q0(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Za,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,p=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[p+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Qa;var cr=class extends Ln{constructor(e,t,n){super(e,t,n)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=wo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};Ml.prototype.ValueTypeName="color";var Sl=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};Sl.prototype.ValueTypeName="number";var wl=class extends Dr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Go=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new wl(this.times,this.values,this.getValueSize(),e)}};Go.prototype.ValueTypeName="quaternion";Go.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Ln{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=wo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Tl=class extends Ln{constructor(e,t,n,r){super(e,t,n,r)}};Tl.prototype.ValueTypeName="vector";var Ja={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Al=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ed=new Al,Es=class{constructor(e){this.manager=e!==void 0?e:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Es.DEFAULT_MATERIAL_NAME="__DEFAULT";var ps=new WeakMap,El=class extends Es{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ja.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let u=ps.get(o);u===void 0&&(u=[],ps.set(o,u)),u.push({onLoad:t,onError:r})}return o}let a=xs("img");function l(){h(),t&&t(this);let u=ps.get(this)||[];for(let p=0;p<u.length;p++){let d=u[p];d.onLoad&&d.onLoad(this)}ps.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Ja.remove(`image:${e}`);let p=ps.get(this)||[];for(let d=0;d<p.length;d++){let m=p[d];m.onError&&m.onError(u)}ps.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ja.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Lr=class extends Es{constructor(e){super(e)}load(e,t,n,r){let s=new un,o=new El(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Cs=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ho=class extends Cs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Cu=new rt,Df=new B,Lf=new B,Cl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Df.setFromMatrixPosition(e.matrixWorld),t.position.copy(Df),Lf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lf),t.updateMatrixWorld(),Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Uf=new rt,bo=new B,Ru=new B,Fu=class extends Cl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Le(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),bo.setFromMatrixPosition(e.matrixWorld),n.position.copy(bo),Ru.copy(n.position),Ru.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ru),n.updateMatrixWorld(),r.makeTranslation(-bo.x,-bo.y,-bo.z),Uf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uf,n.coordinateSystem,n.reversedDepth)}},Ur=class extends Cs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Fu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fr=class extends Po{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nu=class extends Cl{constructor(){super(new Fr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wo=class extends Cs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Nu}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hn=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Rl=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var eh="\\[\\]\\.:\\/",Y0=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",Z0="[^"+eh.replace("\\.","")+"]",J0=/((?:WC+[\/:])*)/.source.replace("WC",th),$0=/(WCOD+)?/.source.replace("WCOD",Z0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),Q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),j0=new RegExp("^"+J0+$0+K0+Q0+"$"),em=["material","materials","bones","map"],Bu=class{constructor(e,t,n){let r=n||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Rt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(e){let t=j0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);em.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=Bu;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oy=new Float32Array(1);function nh(i,e,t,n){let r=tm(n);switch(t){case qu:return i*e;case Hl:return i*e/r.components*r.byteLength;case Wl:return i*e/r.components*r.byteLength;case Zu:return i*e*2/r.components*r.byteLength;case Xl:return i*e*2/r.components*r.byteLength;case Yu:return i*e*3/r.components*r.byteLength;case yn:return i*e*4/r.components*r.byteLength;case ql:return i*e*4/r.components*r.byteLength;case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:case $l:return Math.max(i,16)*Math.max(e,8)/4;case Yl:case Jl:return Math.max(i,8)*Math.max(e,8)/2;case Kl:case Ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case rc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case pc:case mc:case gc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case xc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tm(i){switch(i){case ti:case Gu:return{byteLength:1,components:1};case Is:case Hu:case Ps:return{byteLength:2,components:1};case Vl:case Gl:return{byteLength:2,components:4};case xi:case kl:case ni:return{byteLength:4,components:1};case Wu:case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Kd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function om(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let p=0;for(let d=1;d<u.length;d++){let m=u[p],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,u[p]=v)}u.length=p+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lm=`#ifdef USE_ALPHAHASH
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
#endif`,cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Pm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zm=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qm=`uniform bool receiveShadow;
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
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,e1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,t1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,n1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,i1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r1=`PhysicalMaterial material;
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
#endif`,s1=`struct PhysicalMaterial {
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
}`,o1=`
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
#endif`,a1=`#if defined( RE_IndirectDiffuse )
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
#endif`,l1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,c1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,u1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,h1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,d1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,p1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,m1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,g1=`#if defined( USE_POINTS_UV )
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
#endif`,x1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,M1=`#ifdef USE_MORPHTARGETS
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
#endif`,S1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,R1=`#ifdef USE_NORMALMAP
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
#endif`,I1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,P1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,L1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,N1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,O1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,z1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,H1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,X1=`float getShadowMask() {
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
}`,q1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y1=`#ifdef USE_SKINNING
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
#endif`,Z1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J1=`#ifdef USE_SKINNING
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
#endif`,$1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,K1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`#include <common>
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
}`,dg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,bg=`uniform vec3 diffuse;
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
}`,Mg=`#define LAMBERT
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
}`,Sg=`#define LAMBERT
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
}`,wg=`#define MATCAP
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
}`,Tg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Cg=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Ig=`#define STANDARD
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
}`,Pg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Lg=`#define TOON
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
}`,Ug=`uniform float size;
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Bg=`uniform vec3 color;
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
}`,Og=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:am,alphahash_pars_fragment:lm,alphamap_fragment:cm,alphamap_pars_fragment:um,alphatest_fragment:hm,alphatest_pars_fragment:fm,aomap_fragment:dm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:xm,beginnormal_vertex:vm,bsdfs:ym,iridescence_fragment:_m,bumpmap_pars_fragment:bm,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:wm,clipping_planes_vertex:Tm,color_fragment:Am,color_pars_fragment:Em,color_pars_vertex:Cm,color_vertex:Rm,common:Im,cube_uv_reflection_fragment:Pm,defaultnormal_vertex:Dm,displacementmap_pars_vertex:Lm,displacementmap_vertex:Um,emissivemap_fragment:Fm,emissivemap_pars_fragment:Nm,colorspace_fragment:Bm,colorspace_pars_fragment:Om,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Vm,envmap_pars_vertex:Gm,envmap_physical_pars_fragment:jm,envmap_vertex:Hm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Zm,lightmap_pars_fragment:Jm,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Km,lights_pars_begin:Qm,lights_toon_fragment:e1,lights_toon_pars_fragment:t1,lights_phong_fragment:n1,lights_phong_pars_fragment:i1,lights_physical_fragment:r1,lights_physical_pars_fragment:s1,lights_fragment_begin:o1,lights_fragment_maps:a1,lights_fragment_end:l1,logdepthbuf_fragment:c1,logdepthbuf_pars_fragment:u1,logdepthbuf_pars_vertex:h1,logdepthbuf_vertex:f1,map_fragment:d1,map_pars_fragment:p1,map_particle_fragment:m1,map_particle_pars_fragment:g1,metalnessmap_fragment:x1,metalnessmap_pars_fragment:v1,morphinstance_vertex:y1,morphcolor_vertex:_1,morphnormal_vertex:b1,morphtarget_pars_vertex:M1,morphtarget_vertex:S1,normal_fragment_begin:w1,normal_fragment_maps:T1,normal_pars_fragment:A1,normal_pars_vertex:E1,normal_vertex:C1,normalmap_pars_fragment:R1,clearcoat_normal_fragment_begin:I1,clearcoat_normal_fragment_maps:P1,clearcoat_pars_fragment:D1,iridescence_pars_fragment:L1,opaque_fragment:U1,packing:F1,premultiplied_alpha_fragment:N1,project_vertex:B1,dithering_fragment:O1,dithering_pars_fragment:z1,roughnessmap_fragment:k1,roughnessmap_pars_fragment:V1,shadowmap_pars_fragment:G1,shadowmap_pars_vertex:H1,shadowmap_vertex:W1,shadowmask_pars_fragment:X1,skinbase_vertex:q1,skinning_pars_vertex:Y1,skinning_vertex:Z1,skinnormal_vertex:J1,specularmap_fragment:$1,specularmap_pars_fragment:K1,tonemapping_fragment:Q1,tonemapping_pars_fragment:j1,transmission_fragment:eg,transmission_pars_fragment:tg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:rg,worldpos_vertex:sg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:ug,cube_frag:hg,depth_vert:fg,depth_frag:dg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:xg,linedashed_vert:vg,linedashed_frag:yg,meshbasic_vert:_g,meshbasic_frag:bg,meshlambert_vert:Mg,meshlambert_frag:Sg,meshmatcap_vert:wg,meshmatcap_frag:Tg,meshnormal_vert:Ag,meshnormal_frag:Eg,meshphong_vert:Cg,meshphong_frag:Rg,meshphysical_vert:Ig,meshphysical_frag:Pg,meshtoon_vert:Dg,meshtoon_frag:Lg,points_vert:Ug,points_frag:Fg,shadow_vert:Ng,shadow_frag:Bg,sprite_vert:Og,sprite_frag:zg},Pe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},vi={basic:{uniforms:fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:fn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:fn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:fn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:fn([Pe.points,Pe.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:fn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:fn([Pe.common,Pe.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:fn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:fn([Pe.sprite,Pe.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distanceRGBA:{uniforms:fn([Pe.common,Pe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distanceRGBA_vert,fragmentShader:je.distanceRGBA_frag},shadow:{uniforms:fn([Pe.lights,Pe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};vi.physical={uniforms:fn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Mc={r:0,b:0,g:0},zr=new hn,kg=new rt;function Vg(i,e,t,n,r,s,o){let a=new Oe(0),l=s===!0?0:1,c,h,u=null,p=0,d=null;function m(w){let g=w.isScene===!0?w.background:null;return g&&g.isTexture&&(g=(w.backgroundBlurriness>0?t:e).get(g)),g}function v(w){let g=!1,y=m(w);y===null?f(a,l):y&&y.isColor&&(f(y,1),g=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,g){let y=m(g);y&&(y.isCubeTexture||y.mapping===qo)?(h===void 0&&(h=new Ze(new Kt(1,1,1),new ft({name:"BackgroundCubeMaterial",uniforms:Or(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),zr.copy(g.backgroundRotation),zr.x*=-1,zr.y*=-1,zr.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zr.y*=-1,zr.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(kg.makeRotationFromEuler(zr)),h.material.toneMapped=lt.getTransfer(y.colorSpace)!==mt,(u!==y||p!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,p=y.version,d=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ze(new It(2,2),new ft({name:"BackgroundMaterial",uniforms:Or(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=lt.getTransfer(y.colorSpace)!==mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||p!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,p=y.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,g){w.getRGB(Mc,Qu(i)),n.buffers.color.setClear(Mc.r,Mc.g,Mc.b,g,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,g=1){a.set(w),l=g,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(a,l)},render:v,addToRenderList:x,dispose:_}}function Gg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(S,R,C,T,I){let U=!1,L=u(T,C,R);s!==L&&(s=L,c(s.object)),U=d(S,T,C,I),U&&m(S,T,C,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,g(S,R,C,T),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,C){let T=C.wireframe===!0,I=n[S.id];I===void 0&&(I={},n[S.id]=I);let U=I[R.id];U===void 0&&(U={},I[R.id]=U);let L=U[T];return L===void 0&&(L=p(l()),U[T]=L),L}function p(S){let R=[],C=[],T=[];for(let I=0;I<t;I++)R[I]=0,C[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:T,object:S,attributes:{},index:null}}function d(S,R,C,T){let I=s.attributes,U=R.attributes,L=0,J=C.getAttributes();for(let W in J)if(J[W].location>=0){let he=I[W],k=U[W];if(k===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(k=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(k=S.instanceColor)),he===void 0||he.attribute!==k||k&&he.data!==k.data)return!0;L++}return s.attributesNum!==L||s.index!==T}function m(S,R,C,T){let I={},U=R.attributes,L=0,J=C.getAttributes();for(let W in J)if(J[W].location>=0){let he=U[W];he===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(he=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(he=S.instanceColor));let k={};k.attribute=he,he&&he.data&&(k.data=he.data),I[W]=k,L++}s.attributes=I,s.attributesNum=L,s.index=T}function v(){let S=s.newAttributes;for(let R=0,C=S.length;R<C;R++)S[R]=0}function x(S){f(S,0)}function f(S,R){let C=s.newAttributes,T=s.enabledAttributes,I=s.attributeDivisors;C[S]=1,T[S]===0&&(i.enableVertexAttribArray(S),T[S]=1),I[S]!==R&&(i.vertexAttribDivisor(S,R),I[S]=R)}function _(){let S=s.newAttributes,R=s.enabledAttributes;for(let C=0,T=R.length;C<T;C++)R[C]!==S[C]&&(i.disableVertexAttribArray(C),R[C]=0)}function w(S,R,C,T,I,U,L){L===!0?i.vertexAttribIPointer(S,R,C,I,U):i.vertexAttribPointer(S,R,C,T,I,U)}function g(S,R,C,T){v();let I=T.attributes,U=C.getAttributes(),L=R.defaultAttributeValues;for(let J in U){let W=U[J];if(W.location>=0){let re=I[J];if(re===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(re=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(re=S.instanceColor)),re!==void 0){let he=re.normalized,k=re.itemSize,G=e.get(re);if(G===void 0)continue;let X=G.buffer,se=G.type,ne=G.bytesPerElement,V=se===i.INT||se===i.UNSIGNED_INT||re.gpuType===kl;if(re.isInterleavedBufferAttribute){let z=re.data,ie=z.stride,q=re.offset;if(z.isInstancedInterleavedBuffer){for(let $=0;$<W.locationSize;$++)f(W.location+$,z.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let $=0;$<W.locationSize;$++)x(W.location+$);i.bindBuffer(i.ARRAY_BUFFER,X);for(let $=0;$<W.locationSize;$++)w(W.location+$,k/W.locationSize,se,he,ie*ne,(q+k/W.locationSize*$)*ne,V)}else{if(re.isInstancedBufferAttribute){for(let z=0;z<W.locationSize;z++)f(W.location+z,re.meshPerAttribute);S.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let z=0;z<W.locationSize;z++)x(W.location+z);i.bindBuffer(i.ARRAY_BUFFER,X);for(let z=0;z<W.locationSize;z++)w(W.location+z,k/W.locationSize,se,he,k*ne,k/W.locationSize*z*ne,V)}}else if(L!==void 0){let he=L[J];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(W.location,he);break;case 3:i.vertexAttrib3fv(W.location,he);break;case 4:i.vertexAttrib4fv(W.location,he);break;default:i.vertexAttrib1fv(W.location,he)}}}}_()}function y(){A();for(let S in n){let R=n[S];for(let C in R){let T=R[C];for(let I in T)h(T[I].object),delete T[I];delete R[C]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let C in R){let T=R[C];for(let I in T)h(T[I].object),delete T[I];delete R[C]}delete n[S.id]}function E(S){for(let R in n){let C=n[R];if(C[S.id]===void 0)continue;let T=C[S.id];for(let I in T)h(T[I].object),delete T[I];delete C[S.id]}}function A(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:x,disableUnusedAttributes:_}}function Hg(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function l(c,h,u,p){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)o(c[m],h[m],p[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,p,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*p[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Wg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==yn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===Ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ti&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ni&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=m>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:x,maxAttributes:f,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:g,vertexTextures:y,maxSamples:b}}function Xg(i){let e=this,t=null,n=0,r=!1,s=!1,o=new ui,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let d=u.length!==0||p||n!==0||r;return r=p,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,p){t=h(u,p,0)},this.setState=function(u,p,d){let m=u.clippingPlanes,v=u.clipIntersection,x=u.clipShadows,f=i.get(u);if(!r||m===null||m.length===0||s&&!x)s?h(null):c();else{let _=s?0:n,w=_*4,g=f.clippingState||null;l.value=g,g=h(m,p,w,d);for(let y=0;y!==w;++y)g[y]=t[y];f.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,p,d,m){let v=u!==null?u.length:0,x=null;if(v!==0){if(x=l.value,m!==!0||x===null){let f=d+v*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<f)&&(x=new Float32Array(f));for(let w=0,g=d;w!==v;++w,g+=4)o.copy(u[w]).applyMatrix4(_,a),o.normal.toArray(x,g),x[g+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,x}}function qg(i){let e=new WeakMap;function t(o,a){return a===Rs?o.mapping=Nr:a===Ol&&(o.mapping=Br),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rs||a===Ol)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new sl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fs=4,Cd=[.125,.215,.35,.446,.526,.582],Gr=20,ih=new Fr,Rd=new Oe,rh=null,sh=0,oh=0,ah=!1,Vr=(1+Math.sqrt(5))/2,Us=1/Vr,Id=[new B(-Vr,Us,0),new B(Vr,Us,0),new B(-Us,0,Vr),new B(Us,0,Vr),new B(0,Vr,-Us),new B(0,Vr,Us),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Yg=new B,Tc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Yg}=s;rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(rh,sh,oh),this._renderer.xr.enabled=ah,e.scissorTest=!1,Sc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Nr||e.mapping===Br?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),rh=this._renderer.getRenderTarget(),sh=this._renderer.getActiveCubeFace(),oh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Vt,minFilter:Vt,generateMipmaps:!1,type:Ps,format:yn,colorSpace:Rr,depthBuffer:!1},r=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zg(s)),this._blurMaterial=Jg(s,e,t)}return r}_compileMaterial(e){let t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,ih)}_sceneToCubeUV(e,t,n,r,s){let l=new rn(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,d=u.toneMapping;u.getClearColor(Rd),u.toneMapping=Oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new St({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),x=new Ze(new Kt,v),f=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,f=!0):(v.color.copy(Rd),f=!0);for(let w=0;w<6;w++){let g=w%3;g===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[w],s.y,s.z)):g===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[w]));let y=this._cubeSize;Sc(r,g*y,w>2?y:0,y,y),u.setRenderTarget(r),f&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=p,e.background=_}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Nr||e.mapping===Br;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dd());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Sc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ih)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Id[(r-s-1)%Id.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ze(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Gr-1),v=s/m,x=isFinite(s)?1+Math.floor(h*v):Gr;x>Gr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Gr}`);let f=[],_=0;for(let E=0;E<Gr;++E){let A=E/v,M=Math.exp(-A*A/2);f.push(M),E===0?_+=M:E<x&&(_+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/_;p.envMap.value=e.texture,p.samples.value=x,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=m,p.mipInt.value=w-n;let g=this._sizeLods[r],y=3*g*(r>w-Fs?r-w+Fs:0),b=4*(this._cubeSize-g);Sc(t,y,b,3*g,2*g),l.setRenderTarget(t),l.render(u,ih)}};function Zg(i){let e=[],t=[],n=[],r=i,s=i-Fs+1+Cd.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Fs?l=Cd[o-i+Fs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,p=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,x=2,f=1,_=new Float32Array(v*m*d),w=new Float32Array(x*m*d),g=new Float32Array(f*m*d);for(let b=0;b<d;b++){let E=b%3*2/3-1,A=b>2?0:-1,M=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];_.set(M,v*m*b),w.set(p,x*m*b);let S=[b,b,b,b,b,b];g.set(S,f*m*b)}let y=new $e;y.setAttribute("position",new Qe(_,v)),y.setAttribute("uv",new Qe(w,x)),y.setAttribute("faceIndex",new Qe(g,f)),e.push(y),r>Fs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pd(i,e,t){let n=new kn(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Sc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Jg(i,e,t){let n=new Float32Array(Gr),r=new B(0,1,0);return new ft({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Dd(){return new ft({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xh(),fragmentShader:`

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
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Ld(){return new ft({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function xh(){return`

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
	`}function $g(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rs||l===Ol,h=l===Nr||l===Br;if(c||h){let u=e.get(a),p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Tc(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return c&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new Tc(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&vs("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Qg(i,e,t,n){let r={},s=new WeakMap;function o(u){let p=u.target;p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(u,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(u){let p=u.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(u){let p=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let w=0,g=_.length;w<g;w+=3){let y=_[w+0],b=_[w+1],E=_[w+2];p.push(y,b,b,E,E,y)}}else if(m!==void 0){let _=m.array;v=m.version;for(let w=0,g=_.length/3-1;w<g;w+=3){let y=w+0,b=w+1,E=w+2;p.push(y,b,b,E,E,y)}}else return;let x=new(Ku(p)?Io:Ro)(p,1);x.version=v;let f=s.get(u);f&&e.remove(f),s.set(u,x)}function h(u){let p=s.get(u);if(p){let d=u.index;d!==null&&p.version<d.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function jg(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,p*o,m),t.update(d,n,m))}function h(p,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,m);let x=0;for(let f=0;f<m;f++)x+=d[f];t.update(x,n,1)}function u(p,d,m,v){if(m===0)return;let x=e.get("WEBGL_multi_draw");if(x===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],v[f]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,v,0,m);let f=0;for(let _=0;_<m;_++)f+=d[_]*v[_];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ex(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function tx(i,e,t){let n=new WeakMap,r=new pt;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let M=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],w=0;d===!0&&(w=1),m===!0&&(w=2),v===!0&&(w=3);let g=a.attributes.position.count*w,y=1;g>e.maxTextureSize&&(y=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let b=new Float32Array(g*y*4*u),E=new Eo(b,g,y,u);E.type=ni,E.needsUpdate=!0;let A=w*4;for(let S=0;S<u;S++){let R=x[S],C=f[S],T=_[S],I=g*y*4*S;for(let U=0;U<R.count;U++){let L=U*A;d===!0&&(r.fromBufferAttribute(R,U),b[I+L+0]=r.x,b[I+L+1]=r.y,b[I+L+2]=r.z,b[I+L+3]=0),m===!0&&(r.fromBufferAttribute(C,U),b[I+L+4]=r.x,b[I+L+5]=r.y,b[I+L+6]=r.z,b[I+L+7]=0),v===!0&&(r.fromBufferAttribute(T,U),b[I+L+8]=r.x,b[I+L+9]=r.y,b[I+L+10]=r.z,b[I+L+11]=T.itemSize===4?r.w:1)}}p={count:u,texture:E,size:new Le(g,y)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function nx(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Qd=new un,Ud=new Pr(1,1),jd=new Eo,ep=new il,tp=new Do,Fd=[],Nd=[],Bd=new Float32Array(16),Od=new Float32Array(9),zd=new Float32Array(4);function Bs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Fd[r];if(s===void 0&&(s=new Float32Array(r),Fd[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Xt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ac(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function ix(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function sx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),qt(t,n)}}function lx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),qt(t,n)}}function cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Bd.set(n),i.uniformMatrix4fv(this.addr,!1,Bd),qt(t,n)}}function ux(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function hx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function fx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function px(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function mx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function gx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function vx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ud.compareFunction=Ju,s=Ud):s=Qd,t.setTexture2D(e||s,r)}function yx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ep,r)}function _x(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||tp,r)}function bx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||jd,r)}function Mx(i){switch(i){case 5126:return ix;case 35664:return rx;case 35665:return sx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return ux;case 35667:case 35671:return hx;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return vx;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return _x;case 36289:case 36303:case 36311:case 36292:return bx}}function Sx(i,e){i.uniform1fv(this.addr,e)}function wx(i,e){let t=Bs(e,this.size,2);i.uniform2fv(this.addr,t)}function Tx(i,e){let t=Bs(e,this.size,3);i.uniform3fv(this.addr,t)}function Ax(i,e){let t=Bs(e,this.size,4);i.uniform4fv(this.addr,t)}function Ex(i,e){let t=Bs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cx(i,e){let t=Bs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Rx(i,e){let t=Bs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ix(i,e){i.uniform1iv(this.addr,e)}function Px(i,e){i.uniform2iv(this.addr,e)}function Dx(i,e){i.uniform3iv(this.addr,e)}function Lx(i,e){i.uniform4iv(this.addr,e)}function Ux(i,e){i.uniform1uiv(this.addr,e)}function Fx(i,e){i.uniform2uiv(this.addr,e)}function Nx(i,e){i.uniform3uiv(this.addr,e)}function Bx(i,e){i.uniform4uiv(this.addr,e)}function Ox(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Qd,s[o])}function zx(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ep,s[o])}function kx(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||tp,s[o])}function Vx(i,e,t){let n=this.cache,r=e.length,s=Ac(t,r);Xt(n,s)||(i.uniform1iv(this.addr,s),qt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||jd,s[o])}function Gx(i){switch(i){case 5126:return Sx;case 35664:return wx;case 35665:return Tx;case 35666:return Ax;case 35674:return Ex;case 35675:return Cx;case 35676:return Rx;case 5124:case 35670:return Ix;case 35667:case 35671:return Px;case 35668:case 35672:return Dx;case 35669:case 35673:return Lx;case 5125:return Ux;case 36294:return Fx;case 36295:return Nx;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return zx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Vx}}var ch=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Mx(t.type)}},uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gx(t.type)}},hh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function kd(i,e){i.seq.push(e),i.map[e.id]=e}function Hx(i,e,t){let n=i.name,r=n.length;for(lh.lastIndex=0;;){let s=lh.exec(n),o=lh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){kd(t,c===void 0?new ch(a,i,e):new uh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new hh(a),kd(t,u)),t=u}}}var Ns=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Hx(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Vd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wx=37297,Xx=0;function qx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gd=new Ke;function Yx(i){lt._getMatrix(Gd,lt.workingColorSpace,i);let e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case To:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+qx(i.getShaderSource(e),a)}else return s}function Zx(i,e){let t=Yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jx(i,e){let t;switch(e){case rd:t="Linear";break;case sd:t="Reinhard";break;case od:t="Cineon";break;case ad:t="ACESFilmic";break;case cd:t="AgX";break;case ud:t="Neutral";break;case ld:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new B;function $x(){lt.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qo).join(`
`)}function Qx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Qo(i){return i!==""}function Wd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(i){return i.replace(ev,nv)}var tv=new Map;function nv(i,e){let t=je[e];if(t===void 0){let n=tv.get(e);if(n!==void 0)t=je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return fh(t)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(iv,rv)}function rv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function sv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Xo?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Bf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gi&&(e="SHADOWMAP_TYPE_VSM"),e}function ov(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case Br:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function av(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Br&&(e="ENVMAP_MODE_REFRACTION"),e}function lv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bl:e="ENVMAP_BLENDING_MULTIPLY";break;case nd:e="ENVMAP_BLENDING_MIX";break;case id:e="ENVMAP_BLENDING_ADD";break}return e}function cv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function uv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=sv(t),c=ov(t),h=av(t),u=lv(t),p=cv(t),d=Kx(t),m=Qx(s),v=r.createProgram(),x,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qo).join(`
`),x.length>0&&(x+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Qo).join(`
`),f.length>0&&(f+=`
`)):(x=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qo).join(`
`),f=[Yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Oi?"#define TONE_MAPPING":"",t.toneMapping!==Oi?je.tonemapping_pars_fragment:"",t.toneMapping!==Oi?Jx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Zx("linearToOutputTexel",t.outputColorSpace),$x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qo).join(`
`)),o=fh(o),o=Wd(o,t),o=Xd(o,t),a=fh(a),a=Wd(a,t),a=Xd(a,t),o=qd(o),a=qd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,f=["#define varying in",t.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let w=_+x+o,g=_+f+a,y=Vd(r,r.VERTEX_SHADER,w),b=Vd(r,r.FRAGMENT_SHADER,g);r.attachShader(v,y),r.attachShader(v,b),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(R){if(i.debug.checkShaderErrors){let C=r.getProgramInfoLog(v)||"",T=r.getShaderInfoLog(y)||"",I=r.getShaderInfoLog(b)||"",U=C.trim(),L=T.trim(),J=I.trim(),W=!0,re=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,b);else{let he=Hd(r,y,"vertex"),k=Hd(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+he+`
`+k)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(L===""||J==="")&&(re=!1);re&&(R.diagnostics={runnable:W,programLog:U,vertexShader:{log:L,prefix:x},fragmentShader:{log:J,prefix:f}})}r.deleteShader(y),r.deleteShader(b),A=new Ns(r,v),M=jx(r,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,Wx)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=b,this}var hv=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ph(e),t.set(e,n)),n}},ph=class{constructor(e){this.id=hv++,this.code=e,this.usedTimes=0}};function fv(i,e,t,n,r,s,o){let a=new Co,l=new dh,c=new Set,h=[],u=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,S,R,C,T){let I=C.fog,U=T.geometry,L=M.isMeshStandardMaterial?C.environment:null,J=(M.isMeshStandardMaterial?t:e).get(M.envMap||L),W=J&&J.mapping===qo?J.image.height:null,re=m[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let he=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,k=he!==void 0?he.length:0,G=0;U.morphAttributes.position!==void 0&&(G=1),U.morphAttributes.normal!==void 0&&(G=2),U.morphAttributes.color!==void 0&&(G=3);let X,se,ne,V;if(re){let ht=vi[re];X=ht.vertexShader,se=ht.fragmentShader}else X=M.vertexShader,se=M.fragmentShader,l.update(M),ne=l.getVertexShaderID(M),V=l.getFragmentShaderID(M);let z=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),q=T.isInstancedMesh===!0,$=T.isBatchedMesh===!0,de=!!M.map,ae=!!M.matcap,F=!!J,Ce=!!M.aoMap,be=!!M.lightMap,Te=!!M.bumpMap,ye=!!M.normalMap,Ie=!!M.displacementMap,Ae=!!M.emissiveMap,me=!!M.metalnessMap,Ye=!!M.roughnessMap,tt=M.anisotropy>0,N=M.clearcoat>0,P=M.dispersion>0,ee=M.iridescence>0,O=M.sheen>0,K=M.transmission>0,H=tt&&!!M.anisotropyMap,fe=N&&!!M.clearcoatMap,ue=N&&!!M.clearcoatNormalMap,ge=N&&!!M.clearcoatRoughnessMap,Z=ee&&!!M.iridescenceMap,Q=ee&&!!M.iridescenceThicknessMap,ce=O&&!!M.sheenColorMap,Re=O&&!!M.sheenRoughnessMap,Ee=!!M.specularMap,_e=!!M.specularColorMap,ke=!!M.specularIntensityMap,Y=K&&!!M.transmissionMap,ve=K&&!!M.thicknessMap,we=!!M.gradientMap,Ue=!!M.alphaMap,xe=M.alphaTest>0,pe=!!M.alphaHash,ze=!!M.extensions,Je=Oi;M.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Je=i.toneMapping);let Mt={shaderID:re,shaderType:M.type,shaderName:M.name,vertexShader:X,fragmentShader:se,defines:M.defines,customVertexShaderID:ne,customFragmentShaderID:V,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:$,batchingColor:$&&T._colorsTexture!==null,instancing:q,instancingColor:q&&T.instanceColor!==null,instancingMorph:q&&T.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:z===null?i.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Rr,alphaToCoverage:!!M.alphaToCoverage,map:de,matcap:ae,envMap:F,envMapMode:F&&J.mapping,envMapCubeUVHeight:W,aoMap:Ce,lightMap:be,bumpMap:Te,normalMap:ye,displacementMap:p&&Ie,emissiveMap:Ae,normalMapObjectSpace:ye&&M.normalMapType===pd,normalMapTangentSpace:ye&&M.normalMapType===bc,metalnessMap:me,roughnessMap:Ye,anisotropy:tt,anisotropyMap:H,clearcoat:N,clearcoatMap:fe,clearcoatNormalMap:ue,clearcoatRoughnessMap:ge,dispersion:P,iridescence:ee,iridescenceMap:Z,iridescenceThicknessMap:Q,sheen:O,sheenColorMap:ce,sheenRoughnessMap:Re,specularMap:Ee,specularColorMap:_e,specularIntensityMap:ke,transmission:K,transmissionMap:Y,thicknessMap:ve,gradientMap:we,opaque:M.transparent===!1&&M.blending===Er&&M.alphaToCoverage===!1,alphaMap:Ue,alphaTest:xe,alphaHash:pe,combine:M.combine,mapUv:de&&v(M.map.channel),aoMapUv:Ce&&v(M.aoMap.channel),lightMapUv:be&&v(M.lightMap.channel),bumpMapUv:Te&&v(M.bumpMap.channel),normalMapUv:ye&&v(M.normalMap.channel),displacementMapUv:Ie&&v(M.displacementMap.channel),emissiveMapUv:Ae&&v(M.emissiveMap.channel),metalnessMapUv:me&&v(M.metalnessMap.channel),roughnessMapUv:Ye&&v(M.roughnessMap.channel),anisotropyMapUv:H&&v(M.anisotropyMap.channel),clearcoatMapUv:fe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Q&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Re&&v(M.sheenRoughnessMap.channel),specularMapUv:Ee&&v(M.specularMap.channel),specularColorMapUv:_e&&v(M.specularColorMap.channel),specularIntensityMapUv:ke&&v(M.specularIntensityMap.channel),transmissionMapUv:Y&&v(M.transmissionMap.channel),thicknessMapUv:ve&&v(M.thicknessMap.channel),alphaMapUv:Ue&&v(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ye||tt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!U.attributes.uv&&(de||Ue),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:T.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:G,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Je,decodeVideoTexture:de&&M.map.isVideoTexture===!0&&lt.getTransfer(M.map.colorSpace)===mt,decodeVideoTextureEmissive:Ae&&M.emissiveMap.isVideoTexture===!0&&lt.getTransfer(M.emissiveMap.colorSpace)===mt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ut,flipSided:M.side===sn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ze&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&M.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Mt.vertexUv1s=c.has(1),Mt.vertexUv2s=c.has(2),Mt.vertexUv3s=c.has(3),c.clear(),Mt}function f(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(_(S,M),w(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function _(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function g(M){let S=m[M.type],R;if(S){let C=vi[S];R=Td.clone(C.uniforms)}else R=M.uniforms;return R}function y(M,S){let R;for(let C=0,T=h.length;C<T;C++){let I=h[C];if(I.cacheKey===S){R=I,++R.usedTimes;break}}return R===void 0&&(R=new uv(i,S,M,s),h.push(R)),R}function b(M){if(--M.usedTimes===0){let S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function A(){l.dispose()}return{getParameters:x,getProgramCacheKey:f,getUniforms:g,acquireProgram:y,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:A}}function dv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Zd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Jd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,p,d,m,v,x){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:p,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:x},i[e]=f):(f.id=u.id,f.object=u,f.geometry=p,f.material=d,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=v,f.group=x),e++,f}function a(u,p,d,m,v,x){let f=o(u,p,d,m,v,x);d.transmission>0?n.push(f):d.transparent===!0?r.push(f):t.push(f)}function l(u,p,d,m,v,x){let f=o(u,p,d,m,v,x);d.transmission>0?n.unshift(f):d.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,p){t.length>1&&t.sort(u||pv),n.length>1&&n.sort(p||Zd),r.length>1&&r.sort(p||Zd)}function h(){for(let u=e,p=i.length;u<p;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function mv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Jd,i.set(n,[o])):r>=s.length?(o=new Jd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Oe};break;case"SpotLight":t={position:new B,direction:new B,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function xv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vv=0;function yv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function _v(i){let e=new gv,t=xv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let r=new B,s=new rt,o=new rt;function a(c){let h=0,u=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,m=0,v=0,x=0,f=0,_=0,w=0,g=0,y=0,b=0,E=0;c.sort(yv);for(let M=0,S=c.length;M<S;M++){let R=c[M],C=R.color,T=R.intensity,I=R.distance,U=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=C.r*T,u+=C.g*T,p+=C.b*T;else if(R.isLightProbe){for(let L=0;L<9;L++)n.probe[L].addScaledVector(R.sh.coefficients[L],T);E++}else if(R.isDirectionalLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let J=R.shadow,W=t.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=R.shadow.matrix,_++}n.directional[d]=L,d++}else if(R.isSpotLight){let L=e.get(R);L.position.setFromMatrixPosition(R.matrixWorld),L.color.copy(C).multiplyScalar(T),L.distance=I,L.coneCos=Math.cos(R.angle),L.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),L.decay=R.decay,n.spot[v]=L;let J=R.shadow;if(R.map&&(n.spotLightMap[y]=R.map,y++,J.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[v]=J.matrix,R.castShadow){let W=t.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=U,g++}v++}else if(R.isRectAreaLight){let L=e.get(R);L.color.copy(C).multiplyScalar(T),L.halfWidth.set(R.width*.5,0,0),L.halfHeight.set(0,R.height*.5,0),n.rectArea[x]=L,x++}else if(R.isPointLight){let L=e.get(R);if(L.color.copy(R.color).multiplyScalar(R.intensity),L.distance=R.distance,L.decay=R.decay,R.castShadow){let J=R.shadow,W=t.get(R);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=U,n.pointShadowMatrix[m]=R.shadow.matrix,w++}n.point[m]=L,m++}else if(R.isHemisphereLight){let L=e.get(R);L.skyColor.copy(R.color).multiplyScalar(T),L.groundColor.copy(R.groundColor).multiplyScalar(T),n.hemi[f]=L,f++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let A=n.hash;(A.directionalLength!==d||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==x||A.hemiLength!==f||A.numDirectionalShadows!==_||A.numPointShadows!==w||A.numSpotShadows!==g||A.numSpotMaps!==y||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=x,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=g+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,A.directionalLength=d,A.pointLength=m,A.spotLength=v,A.rectAreaLength=x,A.hemiLength=f,A.numDirectionalShadows=_,A.numPointShadows=w,A.numSpotShadows=g,A.numSpotMaps=y,A.numLightProbes=E,n.version=vv++)}function l(c,h){let u=0,p=0,d=0,m=0,v=0,x=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let w=c[f];if(w.isDirectionalLight){let g=n.directional[u];g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),u++}else if(w.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(x),g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),d++}else if(w.isRectAreaLight){let g=n.rectArea[m];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(x),o.identity(),s.copy(w.matrixWorld),s.premultiply(x),o.extractRotation(s),g.halfWidth.set(w.width*.5,0,0),g.halfHeight.set(0,w.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let g=n.point[p];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(x),p++}else if(w.isHemisphereLight){let g=n.hemi[v];g.direction.setFromMatrixPosition(w.matrixWorld),g.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:n}}function $d(i){let e=new _v(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function bv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new $d(i),e.set(r,[a])):s>=o.length?(a=new $d(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Mv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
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
}`;function wv(i,e,t){let n=new Ts,r=new Le,s=new Le,o=new pt,a=new xl({depthPacking:dd}),l=new vl,c={},h=t.maxTextureSize,u={[ei]:sn,[sn]:ei,[ut]:ut},p=new ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:Mv,fragmentShader:Sv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let m=new $e;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(m,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xo;let f=this.type;this.render=function(b,E,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Bi),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let T=f!==gi&&this.type===gi,I=f===gi&&this.type!==gi;for(let U=0,L=b.length;U<L;U++){let J=b[U],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let re=W.getFrameExtents();if(r.multiply(re),s.copy(W.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/re.x),r.x=s.x*re.x,W.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/re.y),r.y=s.y*re.y,W.mapSize.y=s.y)),W.map===null||T===!0||I===!0){let k=this.type!==gi?{minFilter:Mn,magFilter:Mn}:{};W.map!==null&&W.map.dispose(),W.map=new kn(r.x,r.y,k),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let he=W.getViewportCount();for(let k=0;k<he;k++){let G=W.getViewport(k);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),C.viewport(o),W.updateMatrices(J,k),n=W.getFrustum(),g(E,A,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===gi&&_(W,A),W.needsUpdate=!1}f=this.type,x.needsUpdate=!1,i.setRenderTarget(M,S,R)};function _(b,E){let A=e.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new kn(r.x,r.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,A,p,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function w(b,E,A,M){let S=null,R=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)S=R;else if(S=A.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let C=S.uuid,T=E.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let U=I[T];U===void 0&&(U=S.clone(),I[T]=U,E.addEventListener("dispose",y)),S=U}if(S.visible=E.visible,S.wireframe=E.wireframe,M===gi?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:u[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let C=i.properties.get(S);C.light=A}return S}function g(b,E,A,M,S){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===gi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let T=e.update(b),I=b.material;if(Array.isArray(I)){let U=T.groups;for(let L=0,J=U.length;L<J;L++){let W=U[L],re=I[W.materialIndex];if(re&&re.visible){let he=w(b,re,M,S);b.onBeforeShadow(i,b,E,A,T,he,W),i.renderBufferDirect(A,null,T,he,b,W),b.onAfterShadow(i,b,E,A,T,he,W)}}}else if(I.visible){let U=w(b,I,M,S);b.onBeforeShadow(i,b,E,A,T,U,null),i.renderBufferDirect(A,null,T,U,b,null),b.onAfterShadow(i,b,E,A,T,U,null)}}let C=b.children;for(let T=0,I=C.length;T<I;T++)g(C[T],E,A,M,S)}function y(b){b.target.removeEventListener("dispose",y);for(let A in c){let M=c[A],S=b.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var Tv={[Il]:Pl,[Dl]:Fl,[Ll]:Nl,[Cr]:Ul,[Pl]:Il,[Fl]:Dl,[Nl]:Ll,[Ul]:Cr};function Av(i,e){function t(){let Y=!1,ve=new pt,we=null,Ue=new pt(0,0,0,0);return{setMask:function(xe){we!==xe&&!Y&&(i.colorMask(xe,xe,xe,xe),we=xe)},setLocked:function(xe){Y=xe},setClear:function(xe,pe,ze,Je,Mt){Mt===!0&&(xe*=Je,pe*=Je,ze*=Je),ve.set(xe,pe,ze,Je),Ue.equals(ve)===!1&&(i.clearColor(xe,pe,ze,Je),Ue.copy(ve))},reset:function(){Y=!1,we=null,Ue.set(-1,0,0,0)}}}function n(){let Y=!1,ve=!1,we=null,Ue=null,xe=null;return{setReversed:function(pe){if(ve!==pe){let ze=e.get("EXT_clip_control");pe?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ve=pe;let Je=xe;xe=null,this.setClear(Je)}},getReversed:function(){return ve},setTest:function(pe){pe?z(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(pe){we!==pe&&!Y&&(i.depthMask(pe),we=pe)},setFunc:function(pe){if(ve&&(pe=Tv[pe]),Ue!==pe){switch(pe){case Il:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Dl:i.depthFunc(i.LESS);break;case Cr:i.depthFunc(i.LEQUAL);break;case Ll:i.depthFunc(i.EQUAL);break;case Ul:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=pe}},setLocked:function(pe){Y=pe},setClear:function(pe){xe!==pe&&(ve&&(pe=1-pe),i.clearDepth(pe),xe=pe)},reset:function(){Y=!1,we=null,Ue=null,xe=null,ve=!1}}}function r(){let Y=!1,ve=null,we=null,Ue=null,xe=null,pe=null,ze=null,Je=null,Mt=null;return{setTest:function(ht){Y||(ht?z(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(ht){ve!==ht&&!Y&&(i.stencilMask(ht),ve=ht)},setFunc:function(ht,Ci,ci){(we!==ht||Ue!==Ci||xe!==ci)&&(i.stencilFunc(ht,Ci,ci),we=ht,Ue=Ci,xe=ci)},setOp:function(ht,Ci,ci){(pe!==ht||ze!==Ci||Je!==ci)&&(i.stencilOp(ht,Ci,ci),pe=ht,ze=Ci,Je=ci)},setLocked:function(ht){Y=ht},setClear:function(ht){Mt!==ht&&(i.clearStencil(ht),Mt=ht)},reset:function(){Y=!1,ve=null,we=null,Ue=null,xe=null,pe=null,ze=null,Je=null,Mt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},p=new WeakMap,d=[],m=null,v=!1,x=null,f=null,_=null,w=null,g=null,y=null,b=null,E=new Oe(0,0,0),A=0,M=!1,S=null,R=null,C=null,T=null,I=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,J=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),L=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),L=J>=2);let re=null,he={},k=i.getParameter(i.SCISSOR_BOX),G=i.getParameter(i.VIEWPORT),X=new pt().fromArray(k),se=new pt().fromArray(G);function ne(Y,ve,we,Ue){let xe=new Uint8Array(4),pe=i.createTexture();i.bindTexture(Y,pe),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<we;ze++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(ve+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return pe}let V={};V[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),V[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),V[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),z(i.DEPTH_TEST),o.setFunc(Cr),Te(!1),ye(Ou),z(i.CULL_FACE),Ce(Bi);function z(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function ie(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function q(Y,ve){return u[Y]!==ve?(i.bindFramebuffer(Y,ve),u[Y]=ve,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ve),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ve),!0):!1}function $(Y,ve){let we=d,Ue=!1;if(Y){we=p.get(ve),we===void 0&&(we=[],p.set(ve,we));let xe=Y.textures;if(we.length!==xe.length||we[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,ze=xe.length;pe<ze;pe++)we[pe]=i.COLOR_ATTACHMENT0+pe;we.length=xe.length,Ue=!0}}else we[0]!==i.BACK&&(we[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(we)}function de(Y){return m!==Y?(i.useProgram(Y),m=Y,!0):!1}let ae={[or]:i.FUNC_ADD,[zf]:i.FUNC_SUBTRACT,[kf]:i.FUNC_REVERSE_SUBTRACT};ae[Vf]=i.MIN,ae[Gf]=i.MAX;let F={[Hf]:i.ZERO,[Wf]:i.ONE,[Xf]:i.SRC_COLOR,[$a]:i.SRC_ALPHA,[Kf]:i.SRC_ALPHA_SATURATE,[Jf]:i.DST_COLOR,[Yf]:i.DST_ALPHA,[qf]:i.ONE_MINUS_SRC_COLOR,[Ka]:i.ONE_MINUS_SRC_ALPHA,[$f]:i.ONE_MINUS_DST_COLOR,[Zf]:i.ONE_MINUS_DST_ALPHA,[Qf]:i.CONSTANT_COLOR,[jf]:i.ONE_MINUS_CONSTANT_COLOR,[ed]:i.CONSTANT_ALPHA,[td]:i.ONE_MINUS_CONSTANT_ALPHA};function Ce(Y,ve,we,Ue,xe,pe,ze,Je,Mt,ht){if(Y===Bi){v===!0&&(ie(i.BLEND),v=!1);return}if(v===!1&&(z(i.BLEND),v=!0),Y!==Of){if(Y!==x||ht!==M){if((f!==or||g!==or)&&(i.blendEquation(i.FUNC_ADD),f=or,g=or),ht)switch(Y){case Er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFunc(i.ONE,i.ONE);break;case zu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}_=null,w=null,y=null,b=null,E.set(0,0,0),A=0,x=Y,M=ht}return}xe=xe||ve,pe=pe||we,ze=ze||Ue,(ve!==f||xe!==g)&&(i.blendEquationSeparate(ae[ve],ae[xe]),f=ve,g=xe),(we!==_||Ue!==w||pe!==y||ze!==b)&&(i.blendFuncSeparate(F[we],F[Ue],F[pe],F[ze]),_=we,w=Ue,y=pe,b=ze),(Je.equals(E)===!1||Mt!==A)&&(i.blendColor(Je.r,Je.g,Je.b,Mt),E.copy(Je),A=Mt),x=Y,M=!1}function be(Y,ve){Y.side===ut?ie(i.CULL_FACE):z(i.CULL_FACE);let we=Y.side===sn;ve&&(we=!we),Te(we),Y.blending===Er&&Y.transparent===!1?Ce(Bi):Ce(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let Ue=Y.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ae(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function Te(Y){S!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),S=Y)}function ye(Y){Y!==Ff?(z(i.CULL_FACE),Y!==R&&(Y===Ou?i.cullFace(i.BACK):Y===Nf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),R=Y}function Ie(Y){Y!==C&&(L&&i.lineWidth(Y),C=Y)}function Ae(Y,ve,we){Y?(z(i.POLYGON_OFFSET_FILL),(T!==ve||I!==we)&&(i.polygonOffset(ve,we),T=ve,I=we)):ie(i.POLYGON_OFFSET_FILL)}function me(Y){Y?z(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function Ye(Y){Y===void 0&&(Y=i.TEXTURE0+U-1),re!==Y&&(i.activeTexture(Y),re=Y)}function tt(Y,ve,we){we===void 0&&(re===null?we=i.TEXTURE0+U-1:we=re);let Ue=he[we];Ue===void 0&&(Ue={type:void 0,texture:void 0},he[we]=Ue),(Ue.type!==Y||Ue.texture!==ve)&&(re!==we&&(i.activeTexture(we),re=we),i.bindTexture(Y,ve||V[Y]),Ue.type=Y,Ue.texture=ve)}function N(){let Y=he[re];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function O(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ue(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ge(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Z(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Q(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ce(Y){X.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),X.copy(Y))}function Re(Y){se.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),se.copy(Y))}function Ee(Y,ve){let we=c.get(ve);we===void 0&&(we=new WeakMap,c.set(ve,we));let Ue=we.get(Y);Ue===void 0&&(Ue=i.getUniformBlockIndex(ve,Y.name),we.set(Y,Ue))}function _e(Y,ve){let Ue=c.get(ve).get(Y);l.get(ve)!==Ue&&(i.uniformBlockBinding(ve,Ue,Y.__bindingPointIndex),l.set(ve,Ue))}function ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},re=null,he={},u={},p=new WeakMap,d=[],m=null,v=!1,x=null,f=null,_=null,w=null,g=null,y=null,b=null,E=new Oe(0,0,0),A=0,M=!1,S=null,R=null,C=null,T=null,I=null,X.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:z,disable:ie,bindFramebuffer:q,drawBuffers:$,useProgram:de,setBlending:Ce,setMaterial:be,setFlipSided:Te,setCullFace:ye,setLineWidth:Ie,setPolygonOffset:Ae,setScissorTest:me,activeTexture:Ye,bindTexture:tt,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:ee,texImage2D:Z,texImage3D:Q,updateUBOMapping:Ee,uniformBlockBinding:_e,texStorage2D:ue,texStorage3D:ge,texSubImage2D:O,texSubImage3D:K,compressedTexSubImage2D:H,compressedTexSubImage3D:fe,scissor:ce,viewport:Re,reset:ke}}function Ev(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,u,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(N,P){return d?new OffscreenCanvas(N,P):xs("canvas")}function v(N,P,ee){let O=1,K=tt(N);if((K.width>ee||K.height>ee)&&(O=ee/Math.max(K.width,K.height)),O<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let H=Math.floor(O*K.width),fe=Math.floor(O*K.height);u===void 0&&(u=m(H,fe));let ue=P?m(H,fe):u;return ue.width=H,ue.height=fe,ue.getContext("2d").drawImage(N,0,0,H,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+H+"x"+fe+")."),ue}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),N;return N}function x(N){return N.generateMipmaps}function f(N){i.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(N,P,ee,O,K=!1){if(N!==null){if(i[N]!==void 0)return i[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let H=P;if(P===i.RED&&(ee===i.FLOAT&&(H=i.R32F),ee===i.HALF_FLOAT&&(H=i.R16F),ee===i.UNSIGNED_BYTE&&(H=i.R8)),P===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(H=i.R8UI),ee===i.UNSIGNED_SHORT&&(H=i.R16UI),ee===i.UNSIGNED_INT&&(H=i.R32UI),ee===i.BYTE&&(H=i.R8I),ee===i.SHORT&&(H=i.R16I),ee===i.INT&&(H=i.R32I)),P===i.RG&&(ee===i.FLOAT&&(H=i.RG32F),ee===i.HALF_FLOAT&&(H=i.RG16F),ee===i.UNSIGNED_BYTE&&(H=i.RG8)),P===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(H=i.RG8UI),ee===i.UNSIGNED_SHORT&&(H=i.RG16UI),ee===i.UNSIGNED_INT&&(H=i.RG32UI),ee===i.BYTE&&(H=i.RG8I),ee===i.SHORT&&(H=i.RG16I),ee===i.INT&&(H=i.RG32I)),P===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(H=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(H=i.RGB16UI),ee===i.UNSIGNED_INT&&(H=i.RGB32UI),ee===i.BYTE&&(H=i.RGB8I),ee===i.SHORT&&(H=i.RGB16I),ee===i.INT&&(H=i.RGB32I)),P===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),ee===i.UNSIGNED_INT&&(H=i.RGBA32UI),ee===i.BYTE&&(H=i.RGBA8I),ee===i.SHORT&&(H=i.RGBA16I),ee===i.INT&&(H=i.RGBA32I)),P===i.RGB&&(ee===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),P===i.RGBA){let fe=K?To:lt.getTransfer(O);ee===i.FLOAT&&(H=i.RGBA32F),ee===i.HALF_FLOAT&&(H=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(H=fe===mt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function g(N,P){let ee;return N?P===null||P===xi||P===Ds?ee=i.DEPTH24_STENCIL8:P===ni?ee=i.DEPTH32F_STENCIL8:P===Is&&(ee=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===xi||P===Ds?ee=i.DEPTH_COMPONENT24:P===ni?ee=i.DEPTH_COMPONENT32F:P===Is&&(ee=i.DEPTH_COMPONENT16),ee}function y(N,P){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==Mn&&N.minFilter!==Vt?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function b(N){let P=N.target;P.removeEventListener("dispose",b),A(P),P.isVideoTexture&&h.delete(P)}function E(N){let P=N.target;P.removeEventListener("dispose",E),S(P)}function A(N){let P=n.get(N);if(P.__webglInit===void 0)return;let ee=N.source,O=p.get(ee);if(O){let K=O[P.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(N),Object.keys(O).length===0&&p.delete(ee)}n.remove(N)}function M(N){let P=n.get(N);i.deleteTexture(P.__webglTexture);let ee=N.source,O=p.get(ee);delete O[P.__cacheKey],o.memory.textures--}function S(N){let P=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(P.__webglFramebuffer[O]))for(let K=0;K<P.__webglFramebuffer[O].length;K++)i.deleteFramebuffer(P.__webglFramebuffer[O][K]);else i.deleteFramebuffer(P.__webglFramebuffer[O]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[O])}else{if(Array.isArray(P.__webglFramebuffer))for(let O=0;O<P.__webglFramebuffer.length;O++)i.deleteFramebuffer(P.__webglFramebuffer[O]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let O=0;O<P.__webglColorRenderbuffer.length;O++)P.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[O]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let ee=N.textures;for(let O=0,K=ee.length;O<K;O++){let H=n.get(ee[O]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(ee[O])}n.remove(N)}let R=0;function C(){R=0}function T(){let N=R;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),R+=1,N}function I(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function U(N,P){let ee=n.get(N);if(N.isVideoTexture&&me(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&ee.__version!==N.version){let O=N.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(ee,N,P);return}}else N.isExternalTexture&&(ee.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+P)}function L(N,P){let ee=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){V(ee,N,P);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+P)}function J(N,P){let ee=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){V(ee,N,P);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+P)}function W(N,P){let ee=n.get(N);if(N.version>0&&ee.__version!==N.version){z(ee,N,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+P)}let re={[vn]:i.REPEAT,[rr]:i.CLAMP_TO_EDGE,[fi]:i.MIRRORED_REPEAT},he={[Mn]:i.NEAREST,[hd]:i.NEAREST_MIPMAP_NEAREST,[Yo]:i.NEAREST_MIPMAP_LINEAR,[Vt]:i.LINEAR,[zl]:i.LINEAR_MIPMAP_NEAREST,[on]:i.LINEAR_MIPMAP_LINEAR},k={[md]:i.NEVER,[bd]:i.ALWAYS,[gd]:i.LESS,[Ju]:i.LEQUAL,[xd]:i.EQUAL,[_d]:i.GEQUAL,[vd]:i.GREATER,[yd]:i.NOTEQUAL};function G(N,P){if(P.type===ni&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Vt||P.magFilter===zl||P.magFilter===Yo||P.magFilter===on||P.minFilter===Vt||P.minFilter===zl||P.minFilter===Yo||P.minFilter===on)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,re[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,re[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,re[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,he[P.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,he[P.minFilter]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,k[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Mn||P.minFilter!==Yo&&P.minFilter!==on||P.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function X(N,P){let ee=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",b));let O=P.source,K=p.get(O);K===void 0&&(K={},p.set(O,K));let H=I(P);if(H!==N.__cacheKey){K[H]===void 0&&(K[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ee=!0),K[H].usedTimes++;let fe=K[N.__cacheKey];fe!==void 0&&(K[N.__cacheKey].usedTimes--,fe.usedTimes===0&&M(P)),N.__cacheKey=H,N.__webglTexture=K[H].texture}return ee}function se(N,P,ee){return Math.floor(Math.floor(N/ee)/P)}function ne(N,P,ee,O){let H=N.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,ee,O,P.data);else{H.sort((Q,ce)=>Q.start-ce.start);let fe=0;for(let Q=1;Q<H.length;Q++){let ce=H[fe],Re=H[Q],Ee=ce.start+ce.count,_e=se(Re.start,P.width,4),ke=se(ce.start,P.width,4);Re.start<=Ee+1&&_e===ke&&se(Re.start+Re.count-1,P.width,4)===_e?ce.count=Math.max(ce.count,Re.start+Re.count-ce.start):(++fe,H[fe]=Re)}H.length=fe+1;let ue=i.getParameter(i.UNPACK_ROW_LENGTH),ge=i.getParameter(i.UNPACK_SKIP_PIXELS),Z=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let Q=0,ce=H.length;Q<ce;Q++){let Re=H[Q],Ee=Math.floor(Re.start/4),_e=Math.ceil(Re.count/4),ke=Ee%P.width,Y=Math.floor(Ee/P.width),ve=_e,we=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ke),i.pixelStorei(i.UNPACK_SKIP_ROWS,Y),t.texSubImage2D(i.TEXTURE_2D,0,ke,Y,ve,we,ee,O,P.data)}N.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ue),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z)}}function V(N,P,ee){let O=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(O=i.TEXTURE_3D);let K=X(N,P),H=P.source;t.bindTexture(O,N.__webglTexture,i.TEXTURE0+ee);let fe=n.get(H);if(H.version!==fe.__version||K===!0){t.activeTexture(i.TEXTURE0+ee);let ue=lt.getPrimaries(lt.workingColorSpace),ge=P.colorSpace===ii?null:lt.getPrimaries(P.colorSpace),Z=P.colorSpace===ii||ue===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let Q=v(P.image,!1,r.maxTextureSize);Q=Ye(P,Q);let ce=s.convert(P.format,P.colorSpace),Re=s.convert(P.type),Ee=w(P.internalFormat,ce,Re,P.colorSpace,P.isVideoTexture);G(O,P);let _e,ke=P.mipmaps,Y=P.isVideoTexture!==!0,ve=fe.__version===void 0||K===!0,we=H.dataReady,Ue=y(P,Q);if(P.isDepthTexture)Ee=g(P.format===Ls,P.type),ve&&(Y?t.texStorage2D(i.TEXTURE_2D,1,Ee,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Ee,Q.width,Q.height,0,ce,Re,null));else if(P.isDataTexture)if(ke.length>0){Y&&ve&&t.texStorage2D(i.TEXTURE_2D,Ue,Ee,ke[0].width,ke[0].height);for(let xe=0,pe=ke.length;xe<pe;xe++)_e=ke[xe],Y?we&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,_e.width,_e.height,ce,Re,_e.data):t.texImage2D(i.TEXTURE_2D,xe,Ee,_e.width,_e.height,0,ce,Re,_e.data);P.generateMipmaps=!1}else Y?(ve&&t.texStorage2D(i.TEXTURE_2D,Ue,Ee,Q.width,Q.height),we&&ne(P,Q,ce,Re)):t.texImage2D(i.TEXTURE_2D,0,Ee,Q.width,Q.height,0,ce,Re,Q.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Y&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Ee,ke[0].width,ke[0].height,Q.depth);for(let xe=0,pe=ke.length;xe<pe;xe++)if(_e=ke[xe],P.format!==yn)if(ce!==null)if(Y){if(we)if(P.layerUpdates.size>0){let ze=nh(_e.width,_e.height,P.format,P.type);for(let Je of P.layerUpdates){let Mt=_e.data.subarray(Je*ze/_e.data.BYTES_PER_ELEMENT,(Je+1)*ze/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Je,_e.width,_e.height,1,ce,Mt)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,_e.width,_e.height,Q.depth,ce,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,Ee,_e.width,_e.height,Q.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?we&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,_e.width,_e.height,Q.depth,ce,Re,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,Ee,_e.width,_e.height,Q.depth,0,ce,Re,_e.data)}else{Y&&ve&&t.texStorage2D(i.TEXTURE_2D,Ue,Ee,ke[0].width,ke[0].height);for(let xe=0,pe=ke.length;xe<pe;xe++)_e=ke[xe],P.format!==yn?ce!==null?Y?we&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,_e.width,_e.height,ce,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,Ee,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?we&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,_e.width,_e.height,ce,Re,_e.data):t.texImage2D(i.TEXTURE_2D,xe,Ee,_e.width,_e.height,0,ce,Re,_e.data)}else if(P.isDataArrayTexture)if(Y){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ue,Ee,Q.width,Q.height,Q.depth),we)if(P.layerUpdates.size>0){let xe=nh(Q.width,Q.height,P.format,P.type);for(let pe of P.layerUpdates){let ze=Q.data.subarray(pe*xe/Q.data.BYTES_PER_ELEMENT,(pe+1)*xe/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,Q.width,Q.height,1,ce,Re,ze)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ce,Re,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ee,Q.width,Q.height,Q.depth,0,ce,Re,Q.data);else if(P.isData3DTexture)Y?(ve&&t.texStorage3D(i.TEXTURE_3D,Ue,Ee,Q.width,Q.height,Q.depth),we&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ce,Re,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Ee,Q.width,Q.height,Q.depth,0,ce,Re,Q.data);else if(P.isFramebufferTexture){if(ve)if(Y)t.texStorage2D(i.TEXTURE_2D,Ue,Ee,Q.width,Q.height);else{let xe=Q.width,pe=Q.height;for(let ze=0;ze<Ue;ze++)t.texImage2D(i.TEXTURE_2D,ze,Ee,xe,pe,0,ce,Re,null),xe>>=1,pe>>=1}}else if(ke.length>0){if(Y&&ve){let xe=tt(ke[0]);t.texStorage2D(i.TEXTURE_2D,Ue,Ee,xe.width,xe.height)}for(let xe=0,pe=ke.length;xe<pe;xe++)_e=ke[xe],Y?we&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ce,Re,_e):t.texImage2D(i.TEXTURE_2D,xe,Ee,ce,Re,_e);P.generateMipmaps=!1}else if(Y){if(ve){let xe=tt(Q);t.texStorage2D(i.TEXTURE_2D,Ue,Ee,xe.width,xe.height)}we&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,Re,Q)}else t.texImage2D(i.TEXTURE_2D,0,Ee,ce,Re,Q);x(P)&&f(O),fe.__version=H.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function z(N,P,ee){if(P.image.length!==6)return;let O=X(N,P),K=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+ee);let H=n.get(K);if(K.version!==H.__version||O===!0){t.activeTexture(i.TEXTURE0+ee);let fe=lt.getPrimaries(lt.workingColorSpace),ue=P.colorSpace===ii?null:lt.getPrimaries(P.colorSpace),ge=P.colorSpace===ii||fe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let Z=P.isCompressedTexture||P.image[0].isCompressedTexture,Q=P.image[0]&&P.image[0].isDataTexture,ce=[];for(let pe=0;pe<6;pe++)!Z&&!Q?ce[pe]=v(P.image[pe],!0,r.maxCubemapSize):ce[pe]=Q?P.image[pe].image:P.image[pe],ce[pe]=Ye(P,ce[pe]);let Re=ce[0],Ee=s.convert(P.format,P.colorSpace),_e=s.convert(P.type),ke=w(P.internalFormat,Ee,_e,P.colorSpace),Y=P.isVideoTexture!==!0,ve=H.__version===void 0||O===!0,we=K.dataReady,Ue=y(P,Re);G(i.TEXTURE_CUBE_MAP,P);let xe;if(Z){Y&&ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ke,Re.width,Re.height);for(let pe=0;pe<6;pe++){xe=ce[pe].mipmaps;for(let ze=0;ze<xe.length;ze++){let Je=xe[ze];P.format!==yn?Ee!==null?Y?we&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,0,0,Je.width,Je.height,Ee,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,ke,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Y?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,0,0,Je.width,Je.height,Ee,_e,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze,ke,Je.width,Je.height,0,Ee,_e,Je.data)}}}else{if(xe=P.mipmaps,Y&&ve){xe.length>0&&Ue++;let pe=tt(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ke,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Q){Y?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ce[pe].width,ce[pe].height,Ee,_e,ce[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ke,ce[pe].width,ce[pe].height,0,Ee,_e,ce[pe].data);for(let ze=0;ze<xe.length;ze++){let Mt=xe[ze].image[pe].image;Y?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,0,0,Mt.width,Mt.height,Ee,_e,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,ke,Mt.width,Mt.height,0,Ee,_e,Mt.data)}}else{Y?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ee,_e,ce[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ke,Ee,_e,ce[pe]);for(let ze=0;ze<xe.length;ze++){let Je=xe[ze];Y?we&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,0,0,Ee,_e,Je.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ze+1,ke,Ee,_e,Je.image[pe])}}}x(P)&&f(i.TEXTURE_CUBE_MAP),H.__version=K.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ie(N,P,ee,O,K,H){let fe=s.convert(ee.format,ee.colorSpace),ue=s.convert(ee.type),ge=w(ee.internalFormat,fe,ue,ee.colorSpace),Z=n.get(P),Q=n.get(ee);if(Q.__renderTarget=P,!Z.__hasExternalTextures){let ce=Math.max(1,P.width>>H),Re=Math.max(1,P.height>>H);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,H,ge,ce,Re,P.depth,0,fe,ue,null):t.texImage2D(K,H,ge,ce,Re,0,fe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Ae(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,K,Q.__webglTexture,0,Ie(P)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,K,Q.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function q(N,P,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){let O=P.depthTexture,K=O&&O.isDepthTexture?O.type:null,H=g(P.stencilBuffer,K),fe=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Ie(P);Ae(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,H,P.width,P.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,H,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,H,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,N)}else{let O=P.textures;for(let K=0;K<O.length;K++){let H=O[K],fe=s.convert(H.format,H.colorSpace),ue=s.convert(H.type),ge=w(H.internalFormat,fe,ue,H.colorSpace),Z=Ie(P);ee&&Ae(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Z,ge,P.width,P.height):Ae(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Z,ge,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,ge,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let O=n.get(P.depthTexture);O.__renderTarget=P,(!O.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),U(P.depthTexture,0);let K=O.__webglTexture,H=Ie(P);if(P.depthTexture.format===gs)Ae(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(P.depthTexture.format===Ls)Ae(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function de(N){let P=n.get(N),ee=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let O=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),O){let K=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,O.removeEventListener("dispose",K)};O.addEventListener("dispose",K),P.__depthDisposeCallback=K}P.__boundDepthTexture=O}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");let O=N.texture.mipmaps;O&&O.length>0?$(P.__webglFramebuffer[0],N):$(P.__webglFramebuffer,N)}else if(ee){P.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[O]),P.__webglDepthbuffer[O]===void 0)P.__webglDepthbuffer[O]=i.createRenderbuffer(),q(P.__webglDepthbuffer[O],N,!1);else{let K=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=P.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,H)}}else{let O=N.texture.mipmaps;if(O&&O.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),q(P.__webglDepthbuffer,N,!1);else{let K=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(N,P,ee){let O=n.get(N);P!==void 0&&ie(O.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&de(N)}function F(N){let P=N.texture,ee=n.get(N),O=n.get(P);N.addEventListener("dispose",E);let K=N.textures,H=N.isWebGLCubeRenderTarget===!0,fe=K.length>1;if(fe||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=P.version,o.memory.textures++),H){ee.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(P.mipmaps&&P.mipmaps.length>0){ee.__webglFramebuffer[ue]=[];for(let ge=0;ge<P.mipmaps.length;ge++)ee.__webglFramebuffer[ue][ge]=i.createFramebuffer()}else ee.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){ee.__webglFramebuffer=[];for(let ue=0;ue<P.mipmaps.length;ue++)ee.__webglFramebuffer[ue]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(fe)for(let ue=0,ge=K.length;ue<ge;ue++){let Z=n.get(K[ue]);Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Ae(N)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let ue=0;ue<K.length;ue++){let ge=K[ue];ee.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[ue]);let Z=s.convert(ge.format,ge.colorSpace),Q=s.convert(ge.type),ce=w(ge.internalFormat,Z,Q,ge.colorSpace,N.isXRRenderTarget===!0),Re=Ie(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,ce,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,ee.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),q(ee.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),G(i.TEXTURE_CUBE_MAP,P);for(let ue=0;ue<6;ue++)if(P.mipmaps&&P.mipmaps.length>0)for(let ge=0;ge<P.mipmaps.length;ge++)ie(ee.__webglFramebuffer[ue][ge],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ge);else ie(ee.__webglFramebuffer[ue],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);x(P)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let ue=0,ge=K.length;ue<ge;ue++){let Z=K[ue],Q=n.get(Z),ce=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ce=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),G(ce,Z),ie(ee.__webglFramebuffer,N,Z,i.COLOR_ATTACHMENT0+ue,ce,0),x(Z)&&f(ce)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,O.__webglTexture),G(ue,P),P.mipmaps&&P.mipmaps.length>0)for(let ge=0;ge<P.mipmaps.length;ge++)ie(ee.__webglFramebuffer[ge],N,P,i.COLOR_ATTACHMENT0,ue,ge);else ie(ee.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,ue,0);x(P)&&f(ue),t.unbindTexture()}N.depthBuffer&&de(N)}function Ce(N){let P=N.textures;for(let ee=0,O=P.length;ee<O;ee++){let K=P[ee];if(x(K)){let H=_(N),fe=n.get(K).__webglTexture;t.bindTexture(H,fe),f(H),t.unbindTexture()}}}let be=[],Te=[];function ye(N){if(N.samples>0){if(Ae(N)===!1){let P=N.textures,ee=N.width,O=N.height,K=i.COLOR_BUFFER_BIT,H=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(N),ue=P.length>1;if(ue)for(let Z=0;Z<P.length;Z++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);let ge=N.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let Z=0;Z<P.length;Z++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Z]);let Q=n.get(P[Z]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Q,0)}i.blitFramebuffer(0,0,ee,O,0,0,ee,O,K,i.NEAREST),l===!0&&(be.length=0,Te.length=0,be.push(i.COLOR_ATTACHMENT0+Z),N.depthBuffer&&N.resolveDepthBuffer===!1&&(be.push(H),Te.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Te)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Z=0;Z<P.length;Z++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,fe.__webglColorRenderbuffer[Z]);let Q=n.get(P[Z]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.TEXTURE_2D,Q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function Ie(N){return Math.min(r.maxSamples,N.samples)}function Ae(N){let P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function me(N){let P=o.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function Ye(N,P){let ee=N.colorSpace,O=N.format,K=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ee!==Rr&&ee!==ii&&(lt.getTransfer(ee)===mt?(O!==yn||K!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),P}function tt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=C,this.setTexture2D=U,this.setTexture2DArray=L,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=ae,this.setupRenderTarget=F,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Ae}function Cv(i,e){function t(n,r=ii){let s,o=lt.getTransfer(r);if(n===ti)return i.UNSIGNED_BYTE;if(n===Vl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gu)return i.BYTE;if(n===Hu)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Ps)return i.HALF_FLOAT;if(n===qu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===yn)return i.RGBA;if(n===gs)return i.DEPTH_COMPONENT;if(n===Ls)return i.DEPTH_STENCIL;if(n===Hl)return i.RED;if(n===Wl)return i.RED_INTEGER;if(n===Zu)return i.RG;if(n===Xl)return i.RG_INTEGER;if(n===ql)return i.RGBA_INTEGER;if(n===Zo||n===Jo||n===$o||n===Ko)if(o===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Zo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Zo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$o)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===Jl||n===$l)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Yl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$l)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Ql||n===jl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Kl||n===Ql)return o===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===jl)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ec||n===tc||n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===lc||n===cc||n===uc||n===hc||n===fc||n===dc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ec)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===uc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return o===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===pc||n===mc||n===gc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===pc)return o===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xc||n===vc||n===yc||n===_c)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===xc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iv=`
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

}`,mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ft({vertexShader:Rv,fragmentShader:Iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gh=class extends Ni{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,d=null,m=null,v=typeof XRWebGLBinding<"u",x=new mh,f={},_=t.getContextAttributes(),w=null,g=null,y=[],b=[],E=new Le,A=null,M=new rn;M.viewport=new pt;let S=new rn;S.viewport=new pt;let R=[M,S],C=new Rl,T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let z=y[V];return z===void 0&&(z=new bs,y[V]=z),z.getTargetRaySpace()},this.getControllerGrip=function(V){let z=y[V];return z===void 0&&(z=new bs,y[V]=z),z.getGripSpace()},this.getHand=function(V){let z=y[V];return z===void 0&&(z=new bs,y[V]=z),z.getHandSpace()};function U(V){let z=b.indexOf(V.inputSource);if(z===-1)return;let ie=y[z];ie!==void 0&&(ie.update(V.inputSource,V.frame,c||o),ie.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",J);for(let V=0;V<y.length;V++){let z=b[V];z!==null&&(b[V]=null,y[V].disconnect(z))}T=null,I=null,x.reset();for(let V in f)delete f[V];e.setRenderTarget(w),d=null,p=null,u=null,r=null,g=null,ne.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",L),r.addEventListener("inputsourceschange",J),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,q=null,$=null;_.depth&&($=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=_.stencil?Ls:gs,q=_.stencil?Ds:xi);let de={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};u=this.getBinding(),p=u.createProjectionLayer(de),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new kn(p.textureWidth,p.textureHeight,{format:yn,type:ti,depthTexture:new Pr(p.textureWidth,p.textureHeight,q,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ie={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new kn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(V){for(let z=0;z<V.removed.length;z++){let ie=V.removed[z],q=b.indexOf(ie);q>=0&&(b[q]=null,y[q].disconnect(ie))}for(let z=0;z<V.added.length;z++){let ie=V.added[z],q=b.indexOf(ie);if(q===-1){for(let de=0;de<y.length;de++)if(de>=b.length){b.push(ie),q=de;break}else if(b[de]===null){b[de]=ie,q=de;break}if(q===-1)break}let $=y[q];$&&$.connect(ie)}}let W=new B,re=new B;function he(V,z,ie){W.setFromMatrixPosition(z.matrixWorld),re.setFromMatrixPosition(ie.matrixWorld);let q=W.distanceTo(re),$=z.projectionMatrix.elements,de=ie.projectionMatrix.elements,ae=$[14]/($[10]-1),F=$[14]/($[10]+1),Ce=($[9]+1)/$[5],be=($[9]-1)/$[5],Te=($[8]-1)/$[0],ye=(de[8]+1)/de[0],Ie=ae*Te,Ae=ae*ye,me=q/(-Te+ye),Ye=me*-Te;if(z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ye),V.translateZ(me),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),$[10]===-1)V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{let tt=ae+me,N=F+me,P=Ie-Ye,ee=Ae+(q-Ye),O=Ce*F/N*tt,K=be*F/N*tt;V.projectionMatrix.makePerspective(P,ee,O,K,tt,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function k(V,z){z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let z=V.near,ie=V.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(ie=x.depthFar)),C.near=S.near=M.near=z,C.far=S.far=M.far=ie,(T!==C.near||I!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),T=C.near,I=C.far),C.layers.mask=V.layers.mask|6,M.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let q=V.parent,$=C.cameras;k(C,q);for(let de=0;de<$.length;de++)k($[de],q);$.length===2?he(C,M,S):C.projectionMatrix.copy(M.projectionMatrix),G(V,C,q)};function G(V,z,ie){ie===null?V.matrix.copy(z.matrixWorld):(V.matrix.copy(ie.matrixWorld),V.matrix.invert(),V.matrix.multiply(z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=el*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(C)},this.getCameraTexture=function(V){return f[V]};let X=null;function se(V,z){if(h=z.getViewerPose(c||o),m=z,h!==null){let ie=h.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let q=!1;ie.length!==C.cameras.length&&(C.cameras.length=0,q=!0);for(let F=0;F<ie.length;F++){let Ce=ie[F],be=null;if(d!==null)be=d.getViewport(Ce);else{let ye=u.getViewSubImage(p,Ce);be=ye.viewport,F===0&&(e.setRenderTargetTextures(g,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(g))}let Te=R[F];Te===void 0&&(Te=new rn,Te.layers.enable(F),Te.viewport=new pt,R[F]=Te),Te.matrix.fromArray(Ce.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Ce.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(be.x,be.y,be.width,be.height),F===0&&(C.matrix.copy(Te.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),q===!0&&C.cameras.push(Te)}let $=r.enabledFeatures;if($&&$.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let F=u.getDepthInformation(ie[0]);F&&F.isValid&&F.texture&&x.init(F,r.renderState)}if($&&$.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let F=0;F<ie.length;F++){let Ce=ie[F].camera;if(Ce){let be=f[Ce];be||(be=new Bo,f[Ce]=be);let Te=u.getCameraImage(Ce);be.sourceTexture=Te}}}}for(let ie=0;ie<y.length;ie++){let q=b[ie],$=y[ie];q!==null&&$!==void 0&&$.update(q,z,c||o)}X&&X(V,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),m=null}let ne=new Kd;ne.setAnimationLoop(se),this.setAnimationLoop=function(V){X=V},this.dispose=function(){}}},kr=new hn,Pv=new rt;function Dv(i,e){function t(x,f){x.matrixAutoUpdate===!0&&x.updateMatrix(),f.value.copy(x.matrix)}function n(x,f){f.color.getRGB(x.fogColor.value,Qu(i)),f.isFog?(x.fogNear.value=f.near,x.fogFar.value=f.far):f.isFogExp2&&(x.fogDensity.value=f.density)}function r(x,f,_,w,g){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(x,f):f.isMeshToonMaterial?(s(x,f),u(x,f)):f.isMeshPhongMaterial?(s(x,f),h(x,f)):f.isMeshStandardMaterial?(s(x,f),p(x,f),f.isMeshPhysicalMaterial&&d(x,f,g)):f.isMeshMatcapMaterial?(s(x,f),m(x,f)):f.isMeshDepthMaterial?s(x,f):f.isMeshDistanceMaterial?(s(x,f),v(x,f)):f.isMeshNormalMaterial?s(x,f):f.isLineBasicMaterial?(o(x,f),f.isLineDashedMaterial&&a(x,f)):f.isPointsMaterial?l(x,f,_,w):f.isSpriteMaterial?c(x,f):f.isShadowMaterial?(x.color.value.copy(f.color),x.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(x,f){x.opacity.value=f.opacity,f.color&&x.diffuse.value.copy(f.color),f.emissive&&x.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.bumpMap&&(x.bumpMap.value=f.bumpMap,t(f.bumpMap,x.bumpMapTransform),x.bumpScale.value=f.bumpScale,f.side===sn&&(x.bumpScale.value*=-1)),f.normalMap&&(x.normalMap.value=f.normalMap,t(f.normalMap,x.normalMapTransform),x.normalScale.value.copy(f.normalScale),f.side===sn&&x.normalScale.value.negate()),f.displacementMap&&(x.displacementMap.value=f.displacementMap,t(f.displacementMap,x.displacementMapTransform),x.displacementScale.value=f.displacementScale,x.displacementBias.value=f.displacementBias),f.emissiveMap&&(x.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,x.emissiveMapTransform)),f.specularMap&&(x.specularMap.value=f.specularMap,t(f.specularMap,x.specularMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest);let _=e.get(f),w=_.envMap,g=_.envMapRotation;w&&(x.envMap.value=w,kr.copy(g),kr.x*=-1,kr.y*=-1,kr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),x.envMapRotation.value.setFromMatrix4(Pv.makeRotationFromEuler(kr)),x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=f.reflectivity,x.ior.value=f.ior,x.refractionRatio.value=f.refractionRatio),f.lightMap&&(x.lightMap.value=f.lightMap,x.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,x.lightMapTransform)),f.aoMap&&(x.aoMap.value=f.aoMap,x.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,x.aoMapTransform))}function o(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform))}function a(x,f){x.dashSize.value=f.dashSize,x.totalSize.value=f.dashSize+f.gapSize,x.scale.value=f.scale}function l(x,f,_,w){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.size.value=f.size*_,x.scale.value=w*.5,f.map&&(x.map.value=f.map,t(f.map,x.uvTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function c(x,f){x.diffuse.value.copy(f.color),x.opacity.value=f.opacity,x.rotation.value=f.rotation,f.map&&(x.map.value=f.map,t(f.map,x.mapTransform)),f.alphaMap&&(x.alphaMap.value=f.alphaMap,t(f.alphaMap,x.alphaMapTransform)),f.alphaTest>0&&(x.alphaTest.value=f.alphaTest)}function h(x,f){x.specular.value.copy(f.specular),x.shininess.value=Math.max(f.shininess,1e-4)}function u(x,f){f.gradientMap&&(x.gradientMap.value=f.gradientMap)}function p(x,f){x.metalness.value=f.metalness,f.metalnessMap&&(x.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,x.metalnessMapTransform)),x.roughness.value=f.roughness,f.roughnessMap&&(x.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,x.roughnessMapTransform)),f.envMap&&(x.envMapIntensity.value=f.envMapIntensity)}function d(x,f,_){x.ior.value=f.ior,f.sheen>0&&(x.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),x.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(x.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,x.sheenColorMapTransform)),f.sheenRoughnessMap&&(x.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,x.sheenRoughnessMapTransform))),f.clearcoat>0&&(x.clearcoat.value=f.clearcoat,x.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(x.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,x.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(x.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&x.clearcoatNormalScale.value.negate())),f.dispersion>0&&(x.dispersion.value=f.dispersion),f.iridescence>0&&(x.iridescence.value=f.iridescence,x.iridescenceIOR.value=f.iridescenceIOR,x.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(x.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,x.iridescenceMapTransform)),f.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),f.transmission>0&&(x.transmission.value=f.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(x.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,x.transmissionMapTransform)),x.thickness.value=f.thickness,f.thicknessMap&&(x.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=f.attenuationDistance,x.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(x.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(x.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=f.specularIntensity,x.specularColor.value.copy(f.specularColor),f.specularColorMap&&(x.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,x.specularColorMapTransform)),f.specularIntensityMap&&(x.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,f){f.matcap&&(x.matcap.value=f.matcap)}function v(x,f){let _=e.get(f).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Lv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,w){let g=w.program;n.uniformBlockBinding(_,g)}function c(_,w){let g=r[_.id];g===void 0&&(m(_),g=h(_),r[_.id]=g,_.addEventListener("dispose",x));let y=w.program;n.updateUBOMapping(_,y);let b=e.render.frame;s[_.id]!==b&&(p(_),s[_.id]=b)}function h(_){let w=u();_.__bindingPointIndex=w;let g=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,g),g}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let w=r[_.id],g=_.uniforms,y=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,E=g.length;b<E;b++){let A=Array.isArray(g[b])?g[b]:[g[b]];for(let M=0,S=A.length;M<S;M++){let R=A[M];if(d(R,b,M,y)===!0){let C=R.__offset,T=Array.isArray(R.value)?R.value:[R.value],I=0;for(let U=0;U<T.length;U++){let L=T[U],J=v(L);typeof L=="number"||typeof L=="boolean"?(R.__data[0]=L,i.bufferSubData(i.UNIFORM_BUFFER,C+I,R.__data)):L.isMatrix3?(R.__data[0]=L.elements[0],R.__data[1]=L.elements[1],R.__data[2]=L.elements[2],R.__data[3]=0,R.__data[4]=L.elements[3],R.__data[5]=L.elements[4],R.__data[6]=L.elements[5],R.__data[7]=0,R.__data[8]=L.elements[6],R.__data[9]=L.elements[7],R.__data[10]=L.elements[8],R.__data[11]=0):(L.toArray(R.__data,I),I+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,w,g,y){let b=_.value,E=w+"_"+g;if(y[E]===void 0)return typeof b=="number"||typeof b=="boolean"?y[E]=b:y[E]=b.clone(),!0;{let A=y[E];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return y[E]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function m(_){let w=_.uniforms,g=0,y=16;for(let E=0,A=w.length;E<A;E++){let M=Array.isArray(w[E])?w[E]:[w[E]];for(let S=0,R=M.length;S<R;S++){let C=M[S],T=Array.isArray(C.value)?C.value:[C.value];for(let I=0,U=T.length;I<U;I++){let L=T[I],J=v(L),W=g%y,re=W%J.boundary,he=W+re;g+=re,he!==0&&y-he<J.storage&&(g+=y-he),C.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=g,g+=J.storage}}}let b=g%y;return b>0&&(g+=y-b),_.__size=g,_.__cache={},this}function v(_){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=48,w.storage=48):_.isMatrix4?(w.boundary=64,w.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),w}function x(_){let w=_.target;w.removeEventListener("dispose",x);let g=o.indexOf(w.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function f(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var jo=class{constructor(e={}){let{canvas:t=Md(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),x=null,f=null,_=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,y=!1;this._outputColorSpace=yt;let b=0,E=0,A=null,M=-1,S=null,R=new pt,C=new pt,T=null,I=new Oe(0),U=0,L=t.width,J=t.height,W=1,re=null,he=null,k=new pt(0,0,L,J),G=new pt(0,0,L,J),X=!1,se=new Ts,ne=!1,V=!1,z=new rt,ie=new B,q=new pt,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},de=!1;function ae(){return A===null?W:1}let F=n;function Ce(D,j){return t.getContext(D,j)}try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",we,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",xe,!1),F===null){let j="webgl2";if(F=Ce(j,D),F===null)throw Ce(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let be,Te,ye,Ie,Ae,me,Ye,tt,N,P,ee,O,K,H,fe,ue,ge,Z,Q,ce,Re,Ee,_e,ke;function Y(){be=new Kg(F),be.init(),Ee=new Cv(F,be),Te=new Wg(F,be,e,Ee),ye=new Av(F,be),Te.reversedDepthBuffer&&p&&ye.buffers.depth.setReversed(!0),Ie=new ex(F),Ae=new dv,me=new Ev(F,be,ye,Ae,Te,Ee,Ie),Ye=new qg(g),tt=new $g(g),N=new om(F),_e=new Gg(F,N),P=new Qg(F,N,Ie,_e),ee=new nx(F,P,N,Ie),Q=new tx(F,Te,me),ue=new Xg(Ae),O=new fv(g,Ye,tt,be,Te,_e,ue),K=new Dv(g,Ae),H=new mv,fe=new bv(be),Z=new Vg(g,Ye,tt,ye,ee,d,l),ge=new wv(g,ee,Te),ke=new Lv(F,Ie,Te,ye),ce=new Hg(F,be,Ie),Re=new jg(F,be,Ie),Ie.programs=O.programs,g.capabilities=Te,g.extensions=be,g.properties=Ae,g.renderLists=H,g.shadowMap=ge,g.state=ye,g.info=Ie}Y();let ve=new gh(g,F);this.xr=ve,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let D=be.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=be.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(D){D!==void 0&&(W=D,this.setSize(L,J,!1))},this.getSize=function(D){return D.set(L,J)},this.setSize=function(D,j,oe=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=D,J=j,t.width=Math.floor(D*W),t.height=Math.floor(j*W),oe===!0&&(t.style.width=D+"px",t.style.height=j+"px"),this.setViewport(0,0,D,j)},this.getDrawingBufferSize=function(D){return D.set(L*W,J*W).floor()},this.setDrawingBufferSize=function(D,j,oe){L=D,J=j,W=oe,t.width=Math.floor(D*oe),t.height=Math.floor(j*oe),this.setViewport(0,0,D,j)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(k)},this.setViewport=function(D,j,oe,le){D.isVector4?k.set(D.x,D.y,D.z,D.w):k.set(D,j,oe,le),ye.viewport(R.copy(k).multiplyScalar(W).round())},this.getScissor=function(D){return D.copy(G)},this.setScissor=function(D,j,oe,le){D.isVector4?G.set(D.x,D.y,D.z,D.w):G.set(D,j,oe,le),ye.scissor(C.copy(G).multiplyScalar(W).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(D){ye.setScissorTest(X=D)},this.setOpaqueSort=function(D){re=D},this.setTransparentSort=function(D){he=D},this.getClearColor=function(D){return D.copy(Z.getClearColor())},this.setClearColor=function(){Z.setClearColor(...arguments)},this.getClearAlpha=function(){return Z.getClearAlpha()},this.setClearAlpha=function(){Z.setClearAlpha(...arguments)},this.clear=function(D=!0,j=!0,oe=!0){let le=0;if(D){let te=!1;if(A!==null){let Se=A.texture.format;te=Se===ql||Se===Xl||Se===Wl}if(te){let Se=A.texture.type,De=Se===ti||Se===xi||Se===Is||Se===Ds||Se===Vl||Se===Gl,Be=Z.getClearColor(),Fe=Z.getClearAlpha(),Xe=Be.r,qe=Be.g,Ge=Be.b;De?(m[0]=Xe,m[1]=qe,m[2]=Ge,m[3]=Fe,F.clearBufferuiv(F.COLOR,0,m)):(v[0]=Xe,v[1]=qe,v[2]=Ge,v[3]=Fe,F.clearBufferiv(F.COLOR,0,v))}else le|=F.COLOR_BUFFER_BIT}j&&(le|=F.DEPTH_BUFFER_BIT),oe&&(le|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",we,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Z.dispose(),H.dispose(),fe.dispose(),Ae.dispose(),Ye.dispose(),tt.dispose(),ee.dispose(),_e.dispose(),ke.dispose(),O.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ci),ve.removeEventListener("sessionend",Kh),_r.stop()};function we(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=Ie.autoReset,j=ge.enabled,oe=ge.autoUpdate,le=ge.needsUpdate,te=ge.type;Y(),Ie.autoReset=D,ge.enabled=j,ge.autoUpdate=oe,ge.needsUpdate=le,ge.type=te}function xe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function pe(D){let j=D.target;j.removeEventListener("dispose",pe),ze(j)}function ze(D){Je(D),Ae.remove(D)}function Je(D){let j=Ae.get(D).programs;j!==void 0&&(j.forEach(function(oe){O.releaseProgram(oe)}),D.isShaderMaterial&&O.releaseShaderCache(D))}this.renderBufferDirect=function(D,j,oe,le,te,Se){j===null&&(j=$);let De=te.isMesh&&te.matrixWorld.determinant()<0,Be=c0(D,j,oe,le,te);ye.setMaterial(le,De);let Fe=oe.index,Xe=1;if(le.wireframe===!0){if(Fe=P.getWireframeAttribute(oe),Fe===void 0)return;Xe=2}let qe=oe.drawRange,Ge=oe.attributes.position,it=qe.start*Xe,xt=(qe.start+qe.count)*Xe;Se!==null&&(it=Math.max(it,Se.start*Xe),xt=Math.min(xt,(Se.start+Se.count)*Xe)),Fe!==null?(it=Math.max(it,0),xt=Math.min(xt,Fe.count)):Ge!=null&&(it=Math.max(it,0),xt=Math.min(xt,Ge.count));let Ft=xt-it;if(Ft<0||Ft===1/0)return;_e.setup(te,le,Be,oe,Fe);let Ct,_t=ce;if(Fe!==null&&(Ct=N.get(Fe),_t=Re,_t.setIndex(Ct)),te.isMesh)le.wireframe===!0?(ye.setLineWidth(le.wireframeLinewidth*ae()),_t.setMode(F.LINES)):_t.setMode(F.TRIANGLES);else if(te.isLine){let We=le.linewidth;We===void 0&&(We=1),ye.setLineWidth(We*ae()),te.isLineSegments?_t.setMode(F.LINES):te.isLineLoop?_t.setMode(F.LINE_LOOP):_t.setMode(F.LINE_STRIP)}else te.isPoints?_t.setMode(F.POINTS):te.isSprite&&_t.setMode(F.TRIANGLES);if(te.isBatchedMesh)if(te._multiDrawInstances!==null)vs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_t.renderMultiDrawInstances(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount,te._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))_t.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let We=te._multiDrawStarts,Dt=te._multiDrawCounts,ct=te._multiDrawCount,En=Fe?N.get(Fe).bytesPerElement:1,$r=Ae.get(le).currentProgram.getUniforms();for(let Cn=0;Cn<ct;Cn++)$r.setValue(F,"_gl_DrawID",Cn),_t.render(We[Cn]/En,Dt[Cn])}else if(te.isInstancedMesh)_t.renderInstances(it,Ft,te.count);else if(oe.isInstancedBufferGeometry){let We=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Dt=Math.min(oe.instanceCount,We);_t.renderInstances(it,Ft,Dt)}else _t.render(it,Ft)};function Mt(D,j,oe){D.transparent===!0&&D.side===ut&&D.forceSinglePass===!1?(D.side=sn,D.needsUpdate=!0,_a(D,j,oe),D.side=ei,D.needsUpdate=!0,_a(D,j,oe),D.side=ut):_a(D,j,oe)}this.compile=function(D,j,oe=null){oe===null&&(oe=D),f=fe.get(oe),f.init(j),w.push(f),oe.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(f.pushLight(te),te.castShadow&&f.pushShadow(te))}),D!==oe&&D.traverseVisible(function(te){te.isLight&&te.layers.test(j.layers)&&(f.pushLight(te),te.castShadow&&f.pushShadow(te))}),f.setupLights();let le=new Set;return D.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Se=te.material;if(Se)if(Array.isArray(Se))for(let De=0;De<Se.length;De++){let Be=Se[De];Mt(Be,oe,te),le.add(Be)}else Mt(Se,oe,te),le.add(Se)}),f=w.pop(),le},this.compileAsync=function(D,j,oe=null){let le=this.compile(D,j,oe);return new Promise(te=>{function Se(){if(le.forEach(function(De){Ae.get(De).currentProgram.isReady()&&le.delete(De)}),le.size===0){te(D);return}setTimeout(Se,10)}be.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let ht=null;function Ci(D){ht&&ht(D)}function ci(){_r.stop()}function Kh(){_r.start()}let _r=new Kd;_r.setAnimationLoop(Ci),typeof self<"u"&&_r.setContext(self),this.setAnimationLoop=function(D){ht=D,ve.setAnimationLoop(D),D===null?_r.stop():_r.start()},ve.addEventListener("sessionstart",ci),ve.addEventListener("sessionend",Kh),this.render=function(D,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(j),j=ve.getCamera()),D.isScene===!0&&D.onBeforeRender(g,D,j,A),f=fe.get(D,w.length),f.init(j),w.push(f),z.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),se.setFromProjectionMatrix(z,jn,j.reversedDepth),V=this.localClippingEnabled,ne=ue.init(this.clippingPlanes,V),x=H.get(D,_.length),x.init(),_.push(x),ve.enabled===!0&&ve.isPresenting===!0){let Se=g.xr.getDepthSensingMesh();Se!==null&&Qc(Se,j,-1/0,g.sortObjects)}Qc(D,j,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(re,he),de=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,de&&Z.addToRenderList(x,D),this.info.render.frame++,ne===!0&&ue.beginShadows();let oe=f.state.shadowsArray;ge.render(oe,D,j),ne===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=x.opaque,te=x.transmissive;if(f.setupLights(),j.isArrayCamera){let Se=j.cameras;if(te.length>0)for(let De=0,Be=Se.length;De<Be;De++){let Fe=Se[De];jh(le,te,D,Fe)}de&&Z.render(D);for(let De=0,Be=Se.length;De<Be;De++){let Fe=Se[De];Qh(x,D,Fe,Fe.viewport)}}else te.length>0&&jh(le,te,D,j),de&&Z.render(D),Qh(x,D,j);A!==null&&E===0&&(me.updateMultisampleRenderTarget(A),me.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(g,D,j),_e.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(f=w[w.length-1],ne===!0&&ue.setGlobalState(g.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function Qc(D,j,oe,le){if(D.visible===!1)return;if(D.layers.test(j.layers)){if(D.isGroup)oe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(j);else if(D.isLight)f.pushLight(D),D.castShadow&&f.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||se.intersectsSprite(D)){le&&q.setFromMatrixPosition(D.matrixWorld).applyMatrix4(z);let De=ee.update(D),Be=D.material;Be.visible&&x.push(D,De,Be,oe,q.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||se.intersectsObject(D))){let De=ee.update(D),Be=D.material;if(le&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),q.copy(D.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),q.copy(De.boundingSphere.center)),q.applyMatrix4(D.matrixWorld).applyMatrix4(z)),Array.isArray(Be)){let Fe=De.groups;for(let Xe=0,qe=Fe.length;Xe<qe;Xe++){let Ge=Fe[Xe],it=Be[Ge.materialIndex];it&&it.visible&&x.push(D,De,it,oe,q.z,Ge)}}else Be.visible&&x.push(D,De,Be,oe,q.z,null)}}let Se=D.children;for(let De=0,Be=Se.length;De<Be;De++)Qc(Se[De],j,oe,le)}function Qh(D,j,oe,le){let te=D.opaque,Se=D.transmissive,De=D.transparent;f.setupLightsView(oe),ne===!0&&ue.setGlobalState(g.clippingPlanes,oe),le&&ye.viewport(R.copy(le)),te.length>0&&ya(te,j,oe),Se.length>0&&ya(Se,j,oe),De.length>0&&ya(De,j,oe),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function jh(D,j,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[le.id]===void 0&&(f.state.transmissionRenderTarget[le.id]=new kn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?Ps:ti,minFilter:on,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let Se=f.state.transmissionRenderTarget[le.id],De=le.viewport||R;Se.setSize(De.z*g.transmissionResolutionScale,De.w*g.transmissionResolutionScale);let Be=g.getRenderTarget(),Fe=g.getActiveCubeFace(),Xe=g.getActiveMipmapLevel();g.setRenderTarget(Se),g.getClearColor(I),U=g.getClearAlpha(),U<1&&g.setClearColor(16777215,.5),g.clear(),de&&Z.render(oe);let qe=g.toneMapping;g.toneMapping=Oi;let Ge=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),f.setupLightsView(le),ne===!0&&ue.setGlobalState(g.clippingPlanes,le),ya(D,oe,le),me.updateMultisampleRenderTarget(Se),me.updateRenderTargetMipmap(Se),be.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let xt=0,Ft=j.length;xt<Ft;xt++){let Ct=j[xt],_t=Ct.object,We=Ct.geometry,Dt=Ct.material,ct=Ct.group;if(Dt.side===ut&&_t.layers.test(le.layers)){let En=Dt.side;Dt.side=sn,Dt.needsUpdate=!0,ef(_t,oe,le,We,Dt,ct),Dt.side=En,Dt.needsUpdate=!0,it=!0}}it===!0&&(me.updateMultisampleRenderTarget(Se),me.updateRenderTargetMipmap(Se))}g.setRenderTarget(Be,Fe,Xe),g.setClearColor(I,U),Ge!==void 0&&(le.viewport=Ge),g.toneMapping=qe}function ya(D,j,oe){let le=j.isScene===!0?j.overrideMaterial:null;for(let te=0,Se=D.length;te<Se;te++){let De=D[te],Be=De.object,Fe=De.geometry,Xe=De.group,qe=De.material;qe.allowOverride===!0&&le!==null&&(qe=le),Be.layers.test(oe.layers)&&ef(Be,j,oe,Fe,qe,Xe)}}function ef(D,j,oe,le,te,Se){D.onBeforeRender(g,j,oe,le,te,Se),D.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),te.onBeforeRender(g,j,oe,le,D,Se),te.transparent===!0&&te.side===ut&&te.forceSinglePass===!1?(te.side=sn,te.needsUpdate=!0,g.renderBufferDirect(oe,j,le,te,D,Se),te.side=ei,te.needsUpdate=!0,g.renderBufferDirect(oe,j,le,te,D,Se),te.side=ut):g.renderBufferDirect(oe,j,le,te,D,Se),D.onAfterRender(g,j,oe,le,te,Se)}function _a(D,j,oe){j.isScene!==!0&&(j=$);let le=Ae.get(D),te=f.state.lights,Se=f.state.shadowsArray,De=te.state.version,Be=O.getParameters(D,te.state,Se,j,oe),Fe=O.getProgramCacheKey(Be),Xe=le.programs;le.environment=D.isMeshStandardMaterial?j.environment:null,le.fog=j.fog,le.envMap=(D.isMeshStandardMaterial?tt:Ye).get(D.envMap||le.environment),le.envMapRotation=le.environment!==null&&D.envMap===null?j.environmentRotation:D.envMapRotation,Xe===void 0&&(D.addEventListener("dispose",pe),Xe=new Map,le.programs=Xe);let qe=Xe.get(Fe);if(qe!==void 0){if(le.currentProgram===qe&&le.lightsStateVersion===De)return nf(D,Be),qe}else Be.uniforms=O.getUniforms(D),D.onBeforeCompile(Be,g),qe=O.acquireProgram(Be,Fe),Xe.set(Fe,qe),le.uniforms=Be.uniforms;let Ge=le.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ge.clippingPlanes=ue.uniform),nf(D,Be),le.needsLights=h0(D),le.lightsStateVersion=De,le.needsLights&&(Ge.ambientLightColor.value=te.state.ambient,Ge.lightProbe.value=te.state.probe,Ge.directionalLights.value=te.state.directional,Ge.directionalLightShadows.value=te.state.directionalShadow,Ge.spotLights.value=te.state.spot,Ge.spotLightShadows.value=te.state.spotShadow,Ge.rectAreaLights.value=te.state.rectArea,Ge.ltc_1.value=te.state.rectAreaLTC1,Ge.ltc_2.value=te.state.rectAreaLTC2,Ge.pointLights.value=te.state.point,Ge.pointLightShadows.value=te.state.pointShadow,Ge.hemisphereLights.value=te.state.hemi,Ge.directionalShadowMap.value=te.state.directionalShadowMap,Ge.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ge.spotShadowMap.value=te.state.spotShadowMap,Ge.spotLightMatrix.value=te.state.spotLightMatrix,Ge.spotLightMap.value=te.state.spotLightMap,Ge.pointShadowMap.value=te.state.pointShadowMap,Ge.pointShadowMatrix.value=te.state.pointShadowMatrix),le.currentProgram=qe,le.uniformsList=null,qe}function tf(D){if(D.uniformsList===null){let j=D.currentProgram.getUniforms();D.uniformsList=Ns.seqWithValue(j.seq,D.uniforms)}return D.uniformsList}function nf(D,j){let oe=Ae.get(D);oe.outputColorSpace=j.outputColorSpace,oe.batching=j.batching,oe.batchingColor=j.batchingColor,oe.instancing=j.instancing,oe.instancingColor=j.instancingColor,oe.instancingMorph=j.instancingMorph,oe.skinning=j.skinning,oe.morphTargets=j.morphTargets,oe.morphNormals=j.morphNormals,oe.morphColors=j.morphColors,oe.morphTargetsCount=j.morphTargetsCount,oe.numClippingPlanes=j.numClippingPlanes,oe.numIntersection=j.numClipIntersection,oe.vertexAlphas=j.vertexAlphas,oe.vertexTangents=j.vertexTangents,oe.toneMapping=j.toneMapping}function c0(D,j,oe,le,te){j.isScene!==!0&&(j=$),me.resetTextureUnits();let Se=j.fog,De=le.isMeshStandardMaterial?j.environment:null,Be=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Rr,Fe=(le.isMeshStandardMaterial?tt:Ye).get(le.envMap||De),Xe=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,qe=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ge=!!oe.morphAttributes.position,it=!!oe.morphAttributes.normal,xt=!!oe.morphAttributes.color,Ft=Oi;le.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ft=g.toneMapping);let Ct=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,_t=Ct!==void 0?Ct.length:0,We=Ae.get(le),Dt=f.state.lights;if(ne===!0&&(V===!0||D!==S)){let gn=D===S&&le.id===M;ue.setState(le,D,gn)}let ct=!1;le.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Dt.state.version||We.outputColorSpace!==Be||te.isBatchedMesh&&We.batching===!1||!te.isBatchedMesh&&We.batching===!0||te.isBatchedMesh&&We.batchingColor===!0&&te.colorTexture===null||te.isBatchedMesh&&We.batchingColor===!1&&te.colorTexture!==null||te.isInstancedMesh&&We.instancing===!1||!te.isInstancedMesh&&We.instancing===!0||te.isSkinnedMesh&&We.skinning===!1||!te.isSkinnedMesh&&We.skinning===!0||te.isInstancedMesh&&We.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&We.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&We.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&We.instancingMorph===!1&&te.morphTexture!==null||We.envMap!==Fe||le.fog===!0&&We.fog!==Se||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ue.numPlanes||We.numIntersection!==ue.numIntersection)||We.vertexAlphas!==Xe||We.vertexTangents!==qe||We.morphTargets!==Ge||We.morphNormals!==it||We.morphColors!==xt||We.toneMapping!==Ft||We.morphTargetsCount!==_t)&&(ct=!0):(ct=!0,We.__version=le.version);let En=We.currentProgram;ct===!0&&(En=_a(le,j,te));let $r=!1,Cn=!1,co=!1,Lt=En.getUniforms(),Bn=We.uniforms;if(ye.useProgram(En.program)&&($r=!0,Cn=!0,co=!0),le.id!==M&&(M=le.id,Cn=!0),$r||S!==D){ye.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Lt.setValue(F,"projectionMatrix",D.projectionMatrix),Lt.setValue(F,"viewMatrix",D.matrixWorldInverse);let bn=Lt.map.cameraPosition;bn!==void 0&&bn.setValue(F,ie.setFromMatrixPosition(D.matrixWorld)),Te.logarithmicDepthBuffer&&Lt.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&Lt.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,Cn=!0,co=!0)}if(te.isSkinnedMesh){Lt.setOptional(F,te,"bindMatrix"),Lt.setOptional(F,te,"bindMatrixInverse");let gn=te.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Lt.setValue(F,"boneTexture",gn.boneTexture,me))}te.isBatchedMesh&&(Lt.setOptional(F,te,"batchingTexture"),Lt.setValue(F,"batchingTexture",te._matricesTexture,me),Lt.setOptional(F,te,"batchingIdTexture"),Lt.setValue(F,"batchingIdTexture",te._indirectTexture,me),Lt.setOptional(F,te,"batchingColorTexture"),te._colorsTexture!==null&&Lt.setValue(F,"batchingColorTexture",te._colorsTexture,me));let On=oe.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&Q.update(te,oe,En),(Cn||We.receiveShadow!==te.receiveShadow)&&(We.receiveShadow=te.receiveShadow,Lt.setValue(F,"receiveShadow",te.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Bn.envMap.value=Fe,Bn.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&j.environment!==null&&(Bn.envMapIntensity.value=j.environmentIntensity),Cn&&(Lt.setValue(F,"toneMappingExposure",g.toneMappingExposure),We.needsLights&&u0(Bn,co),Se&&le.fog===!0&&K.refreshFogUniforms(Bn,Se),K.refreshMaterialUniforms(Bn,le,W,J,f.state.transmissionRenderTarget[D.id]),Ns.upload(F,tf(We),Bn,me)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Ns.upload(F,tf(We),Bn,me),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&Lt.setValue(F,"center",te.center),Lt.setValue(F,"modelViewMatrix",te.modelViewMatrix),Lt.setValue(F,"normalMatrix",te.normalMatrix),Lt.setValue(F,"modelMatrix",te.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let gn=le.uniformsGroups;for(let bn=0,jc=gn.length;bn<jc;bn++){let br=gn[bn];ke.update(br,En),ke.bind(br,En)}}return En}function u0(D,j){D.ambientLightColor.needsUpdate=j,D.lightProbe.needsUpdate=j,D.directionalLights.needsUpdate=j,D.directionalLightShadows.needsUpdate=j,D.pointLights.needsUpdate=j,D.pointLightShadows.needsUpdate=j,D.spotLights.needsUpdate=j,D.spotLightShadows.needsUpdate=j,D.rectAreaLights.needsUpdate=j,D.hemisphereLights.needsUpdate=j}function h0(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,j,oe){let le=Ae.get(D);le.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ae.get(D.texture).__webglTexture=j,Ae.get(D.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:oe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,j){let oe=Ae.get(D);oe.__webglFramebuffer=j,oe.__useDefaultFramebuffer=j===void 0};let f0=F.createFramebuffer();this.setRenderTarget=function(D,j=0,oe=0){A=D,b=j,E=oe;let le=!0,te=null,Se=!1,De=!1;if(D){let Fe=Ae.get(D);if(Fe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(F.FRAMEBUFFER,null),le=!1;else if(Fe.__webglFramebuffer===void 0)me.setupRenderTarget(D);else if(Fe.__hasExternalTextures)me.rebindTextures(D,Ae.get(D.texture).__webglTexture,Ae.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Ge=D.depthTexture;if(Fe.__boundDepthTexture!==Ge){if(Ge!==null&&Ae.has(Ge)&&(D.width!==Ge.image.width||D.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(D)}}let Xe=D.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(De=!0);let qe=Ae.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(qe[j])?te=qe[j][oe]:te=qe[j],Se=!0):D.samples>0&&me.useMultisampledRTT(D)===!1?te=Ae.get(D).__webglMultisampledFramebuffer:Array.isArray(qe)?te=qe[oe]:te=qe,R.copy(D.viewport),C.copy(D.scissor),T=D.scissorTest}else R.copy(k).multiplyScalar(W).floor(),C.copy(G).multiplyScalar(W).floor(),T=X;if(oe!==0&&(te=f0),ye.bindFramebuffer(F.FRAMEBUFFER,te)&&le&&ye.drawBuffers(D,te),ye.viewport(R),ye.scissor(C),ye.setScissorTest(T),Se){let Fe=Ae.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+j,Fe.__webglTexture,oe)}else if(De){let Fe=j;for(let Xe=0;Xe<D.textures.length;Xe++){let qe=Ae.get(D.textures[Xe]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Xe,qe.__webglTexture,oe,Fe)}}else if(D!==null&&oe!==0){let Fe=Ae.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,oe)}M=-1},this.readRenderTargetPixels=function(D,j,oe,le,te,Se,De,Be=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Ae.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe){ye.bindFramebuffer(F.FRAMEBUFFER,Fe);try{let Xe=D.textures[Be],qe=Xe.format,Ge=Xe.type;if(!Te.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=D.width-le&&oe>=0&&oe<=D.height-te&&(D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Be),F.readPixels(j,oe,le,te,Ee.convert(qe),Ee.convert(Ge),Se))}finally{let Xe=A!==null?Ae.get(A).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(D,j,oe,le,te,Se,De,Be=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Ae.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&De!==void 0&&(Fe=Fe[De]),Fe)if(j>=0&&j<=D.width-le&&oe>=0&&oe<=D.height-te){ye.bindFramebuffer(F.FRAMEBUFFER,Fe);let Xe=D.textures[Be],qe=Xe.format,Ge=Xe.type;if(!Te.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.bufferData(F.PIXEL_PACK_BUFFER,Se.byteLength,F.STREAM_READ),D.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Be),F.readPixels(j,oe,le,te,Ee.convert(qe),Ee.convert(Ge),0);let xt=A!==null?Ae.get(A).__webglFramebuffer:null;ye.bindFramebuffer(F.FRAMEBUFFER,xt);let Ft=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Sd(F,Ft,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,it),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Se),F.deleteBuffer(it),F.deleteSync(Ft),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,j=null,oe=0){let le=Math.pow(2,-oe),te=Math.floor(D.image.width*le),Se=Math.floor(D.image.height*le),De=j!==null?j.x:0,Be=j!==null?j.y:0;me.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,oe,0,0,De,Be,te,Se),ye.unbindTexture()};let d0=F.createFramebuffer(),p0=F.createFramebuffer();this.copyTextureToTexture=function(D,j,oe=null,le=null,te=0,Se=null){Se===null&&(te!==0?(vs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Se=te,te=0):Se=0);let De,Be,Fe,Xe,qe,Ge,it,xt,Ft,Ct=D.isCompressedTexture?D.mipmaps[Se]:D.image;if(oe!==null)De=oe.max.x-oe.min.x,Be=oe.max.y-oe.min.y,Fe=oe.isBox3?oe.max.z-oe.min.z:1,Xe=oe.min.x,qe=oe.min.y,Ge=oe.isBox3?oe.min.z:0;else{let On=Math.pow(2,-te);De=Math.floor(Ct.width*On),Be=Math.floor(Ct.height*On),D.isDataArrayTexture?Fe=Ct.depth:D.isData3DTexture?Fe=Math.floor(Ct.depth*On):Fe=1,Xe=0,qe=0,Ge=0}le!==null?(it=le.x,xt=le.y,Ft=le.z):(it=0,xt=0,Ft=0);let _t=Ee.convert(j.format),We=Ee.convert(j.type),Dt;j.isData3DTexture?(me.setTexture3D(j,0),Dt=F.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(me.setTexture2DArray(j,0),Dt=F.TEXTURE_2D_ARRAY):(me.setTexture2D(j,0),Dt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,j.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,j.unpackAlignment);let ct=F.getParameter(F.UNPACK_ROW_LENGTH),En=F.getParameter(F.UNPACK_IMAGE_HEIGHT),$r=F.getParameter(F.UNPACK_SKIP_PIXELS),Cn=F.getParameter(F.UNPACK_SKIP_ROWS),co=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ct.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Xe),F.pixelStorei(F.UNPACK_SKIP_ROWS,qe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ge);let Lt=D.isDataArrayTexture||D.isData3DTexture,Bn=j.isDataArrayTexture||j.isData3DTexture;if(D.isDepthTexture){let On=Ae.get(D),gn=Ae.get(j),bn=Ae.get(On.__renderTarget),jc=Ae.get(gn.__renderTarget);ye.bindFramebuffer(F.READ_FRAMEBUFFER,bn.__webglFramebuffer),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,jc.__webglFramebuffer);for(let br=0;br<Fe;br++)Lt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get(D).__webglTexture,te,Ge+br),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ae.get(j).__webglTexture,Se,Ft+br)),F.blitFramebuffer(Xe,qe,De,Be,it,xt,De,Be,F.DEPTH_BUFFER_BIT,F.NEAREST);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(te!==0||D.isRenderTargetTexture||Ae.has(D)){let On=Ae.get(D),gn=Ae.get(j);ye.bindFramebuffer(F.READ_FRAMEBUFFER,d0),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,p0);for(let bn=0;bn<Fe;bn++)Lt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,On.__webglTexture,te,Ge+bn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,On.__webglTexture,te),Bn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,gn.__webglTexture,Se,Ft+bn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gn.__webglTexture,Se),te!==0?F.blitFramebuffer(Xe,qe,De,Be,it,xt,De,Be,F.COLOR_BUFFER_BIT,F.NEAREST):Bn?F.copyTexSubImage3D(Dt,Se,it,xt,Ft+bn,Xe,qe,De,Be):F.copyTexSubImage2D(Dt,Se,it,xt,Xe,qe,De,Be);ye.bindFramebuffer(F.READ_FRAMEBUFFER,null),ye.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Bn?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Dt,Se,it,xt,Ft,De,Be,Fe,_t,We,Ct.data):j.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,Se,it,xt,Ft,De,Be,Fe,_t,Ct.data):F.texSubImage3D(Dt,Se,it,xt,Ft,De,Be,Fe,_t,We,Ct):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Se,it,xt,De,Be,_t,We,Ct.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Se,it,xt,Ct.width,Ct.height,_t,Ct.data):F.texSubImage2D(F.TEXTURE_2D,Se,it,xt,De,Be,_t,We,Ct);F.pixelStorei(F.UNPACK_ROW_LENGTH,ct),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,En),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$r),F.pixelStorei(F.UNPACK_SKIP_ROWS,Cn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,co),Se===0&&j.generateMipmaps&&F.generateMipmap(Dt),ye.unbindTexture()},this.initRenderTarget=function(D){Ae.get(D).__webglFramebuffer===void 0&&me.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?me.setTextureCube(D,0):D.isData3DTexture?me.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?me.setTexture2DArray(D,0):me.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){b=0,E=0,A=null,ye.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var np=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var Uv=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function ip(i){return[i,...Uv.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Ec=[16735235,40959,16759809,16716581,13511935,63642];var ea=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],sp=ip(ea),wn=12e3;var{sin:Yt,cos:Os,abs:Pc,atan:r3,exp:s3,max:Fv,min:vh}=Math,Ne=(i,e,t)=>Fv(e,vh(i,t));function zs(i){return i=Ne(i,0,1),i*i*(3-2*i)}var hr=i=>zs(vh((i-3920)/260,(6110-i)/260)),dn=i=>9.64+.55*Yt(i/131)+.32*Yt(i/64)+hr(i)*1.2-.79*zs(vh((i-6e3)/250,(8050-i)/240)),Hr=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],Rc=new Float32Array(wn+1);function rp(i){if(!i||i===Hr.length-1)return 0;let[e,t]=Hr[i],[n,r]=Hr[i-1],[s,o]=Hr[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Hr.length;i++){let[e,t]=Hr[i-1],[n,r]=Hr[i],s=n-e,o=rp(i-1)*s,a=rp(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;Rc[l]=t+(r-t)*zs(c)+c*(1-c)*(o*(1-c)-a*c)}}function Ut(i){if(i<=0||i>=wn)return 0;let e=Math.floor(i);return Rc[e]+(i-e)*(Rc[e+1]-Rc[e])}var ri=i=>(Ut(i+2)-Ut(i-2))*.25,ki=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Cc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Vi=[];function zi(i,e,t){Vi.push({s:i,x:Ut(i)+e,kind:t})}zi(65,-2.65,"nitro");zi(65,2.65,"shield");for(let i=0;i<ki.length;i++){let[e]=ki[i],t=i%2?1:-1,n=ki[i+1]?.[0]??wn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(zi(e+25,s,Cc[i%3]),i%4===2&&zi(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);zi(o,-a,Cc[(i+1)%3]),zi(o,a,Cc[3+[2,3,1,0,1,3][i%6]])}i+1<ki.length&&r>270&&zi(n-76,-t*(i%4===1?.25:2.8),Cc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;Vi.every(t=>Pc(t.s-e)>14)&&ki.every(t=>Pc(t[0]-e)>22)&&zi(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(Vi.some(r=>Pc(r.s-n)<14)||ki.some(r=>n>=r[0]-13&&n<r[0]+48))){zi(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Vi.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Ic=new Float32Array(wn+1);for(let[i,e,t]of ki)for(let n=-t;n<=t;n++)Ic[i+n]=e*.5*(1+Os(n*Math.PI/t));function Nv(i){let e=Math.floor(i);return(i>0&&i<wn?Ic[e]+(i-e)*(Ic[e+1]-Ic[e]):0)+(1-hr(i))*(3.5*Yt(i*.011)+1.3*Yt(i*.023)+.28*Yt(i*.047))+.19*Yt(i*.031)}function Me(i,e){let t=i-Ut(e),n=Pc(t);if(n>=240)return 0;let r=1-hr(e),s=0;if(n<84){s=Nv(e)+r*(t*.019*Yt(e*.026)+.067*Yt(e*.095+i*.22)+.028*Os(e*.159-i*.16));let m=zs((n-dn(e)+1.1)/51);if(m&&(s+=m*(13+8*Yt(e/48+i/26)+3*Yt(i/11+e/17)+6*Os(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*Yt(.024*e-.013*i)+.15*Yt(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Os(e*.052+i*.017),l=.058*i-.019*e+.81*Yt(.018*i+.027*e),c=Yt(o+.24*Os(2*o)+.065*Yt(l)),h=1.17-1.155*Math.sqrt(c*c+.025),u=Yt(l*.73+Yt(o)*1.23),p=1.1-1.09*Math.sqrt(u*u+.018),d=1.7+(.09+.91*r)*(h*(16.8+6.5*Os(a))+5.2*Yt(a*.73)+2.3*Yt(.041*i+.023*e)+p*(2.3+2.8*h));return n<84?s+zs((n-20)/64)*(d-s):d*(1-zs((n-120)/120))}var Bv=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function Ov(i,e={},t=!1){let n=t?48:Math.floor(i/2)*7,r=t?0:i%2?2.65:-2.65;return{i,name:e.name||Bv[i],model:e.model??i%5,bot:!e.name,x:r,s:n,y:Me(r,n),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:36,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function op(i=[],e=!1){let t=e?1:Ne(i.length,2,10),n=Array.from({length:t},(r,s)=>Ov(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var ks;function zv(){if(ks)return ks;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,h=3+n()*4.7,u=e.createRadialGradient(l,c,0,l,c,5*h);u.addColorStop(0,"#ff0000"),u.addColorStop(.18,"#ff0000"),u.addColorStop(.206,"#481100"),u.addColorStop(.238,"#460000"),u.addColorStop(1,"#000"),e.fillStyle=u,e.fillRect(l-h*5,c-h*5,h*10,h*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,h*1.15,1.13,2.97),e.stroke();for(let p=0;p<8;p++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let d=n()*6.28,m=h+n()*8;e.moveTo(l+m*Math.cos(d),c+m*Math.sin(d)),e.lineTo(l+(m+5)*Math.cos(d),c+(m+3)*Math.sin(d)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,h=19+n()*98;e.moveTo(l,c),e.lineTo(l+h*.3,c-7),e.lineTo(l+h,c-h*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,h=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let u=1;u<6;u++)c+=(n()-.5)*.25,e.lineTo(o+u*h*Math.cos(c),a+u*h*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return ks=new en(i),ks.wrapS=ks.wrapT=vn,ks}var yh=new WeakMap;function kv(i,e,t){if(yh.has(i))return yh.get(i);let n=[i],r=zv();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
`+a.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    scarPoint=position;
    float fold=smoothstep(.68,1.52,position.z)*smoothstep(.12,.81,-position.x)*smoothstep(.76,1.22,position.y);
    transformed+=vec3(.053,-.092,-.098)*fold*max(0.,stage-1.);
   `),a.fragmentShader=`varying vec3 scarPoint; uniform float stage; uniform sampler2D scarMap;
`+a.fragmentShader.replace("#include <opaque_fragment>",`
    vec3 pHit=scarPoint;
    float reach=smoothstep(.03,.38,stage*.49-.16-pHit.x*.45+.1*pHit.z);
    vec2 uvHit=vec2(pHit.x+pHit.z*.56,pHit.y-pHit.z*.39)*.353;
    vec3 scar=texture2D(scarMap,uvHit).rgb;
    float burn=clamp(.89-length((pHit-vec3(-.52,1.18,1.62))*vec3(.81,1.14,.89)),0.,1.);
    burn*=.47*stage;
    float pit=smoothstep(.54,.92,scar.r)*reach;
    float soot=clamp((scar.r*.8+.058*stage)*reach+burn,0.,.94);
    outgoingLight=mix(outgoingLight,vec3(.012,.009,.008),soot);
    outgoingLight=mix(outgoingLight,vec3(.54,.455,.34),scar.g*reach);
    outgoingLight=mix(outgoingLight,vec3(.003,.002,.001),pit);
    ${e?"outgoingLight+=vec3(.72,.8,.82)*scar.b*max(0.,stage-1.)*reach;":""}
    ${t?"if(stage>1.5 && pHit.x<-.045 && pHit.z>.48)outgoingLight=vec3(.026,.004,.002);":""}
    #include <opaque_fragment>
   `)},n.push(o)}return yh.set(i,n),n}var Vs;function Vv(i){if(Vs)return Vs.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,h)=>{let u=new $e;u.setAttribute("position",new He([...o,...a,...l,...c],3)),u.setIndex([0,1,2,0,2,3]),u.computeVertexNormals(),e.put(u,h,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],h=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let u=0;u<3;u++)r(s[u],h[u],h[u+1],s[u+1],u===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=h}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Vs=e.finish(new at({vertexColors:!0,side:ut,metalness:.51,roughness:.41})),Vs.castShadow=!0,Vs.name="Torn armor",Vs.clone()}function ap(i,e,t,n,r,s){let o=[];for(let p of i.children)!p.isMesh||p.material.map||o.push({node:p,slots:kv(p.material,p.material===r,p.material===s)});let a=Vv(n),[l,c,h]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,h),i.add(a),a.visible=!1;let u=0;return function(d,m,v){let x=d<=26?3:d<=53?2:d<=80?1:0;if(x!==u){for(let f=0;f<o.length;f++)o[f].node.material=o[f].slots[x];a.visible=x>=2,u=x}if(a.visible){let f=.037*Math.sin(m*18)+.059*Math.min(1,v/37)*Math.sin(m*33);a.rotation.set(-.16+f,.24+f,x===3?.92+f:.26+f)}}}var ta=new B;function Wn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;ta.copy(e),ta[n]=0,ta.normalize();let c=.5*o/(o+a),h=1-ta.angleTo(i)/l;return Math.sign(ta[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Gs=class i extends Kt{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new B,c=new B,h=new B(e,t,n).divideScalar(2).subScalar(s),u=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,m=u.length/6,v=new B,x=.5/o;for(let f=0,_=0;f<u.length;f+=3,_+=2)switch(l.fromArray(u,f),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),u[f+0]=h.x*Math.sign(l.x)+c.x*s,u[f+1]=h.y*Math.sign(l.y)+c.y*s,u[f+2]=h.z*Math.sign(l.z)+c.z*s,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/m)){case 0:v.set(1,0,0),d[_+0]=Wn(v,c,"z","y",s,n),d[_+1]=1-Wn(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),d[_+0]=1-Wn(v,c,"z","y",s,n),d[_+1]=1-Wn(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),d[_+0]=1-Wn(v,c,"x","z",s,e),d[_+1]=Wn(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),d[_+0]=1-Wn(v,c,"x","z",s,e),d[_+1]=1-Wn(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),d[_+0]=1-Wn(v,c,"x","y",s,e),d[_+1]=1-Wn(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),d[_+0]=Wn(v,c,"x","y",s,e),d[_+1]=1-Wn(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Gi=B,si=8947068,Xn=1250583,Hs=3290426,bh=13155755,na=14062910,lp=16767614,cp=.866,Dc=-.756,up=[1.66,1.74,1.58,1.66],_h=new Map,ia,Mh,hp,fp,dp;function Gv(i,e,t){if(!_h.has(t)){let n=i(),r=up[t];for(let o of[-1,1]){let a=o*cp;n.box(Hs,a,r-.137,Dc,.224,.068,.489),n.box(si,a,r-.177,Dc,.209,.024,.472);for(let l of[-1,1]){let c=Dc+l*.16;n.bar(Hs,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(Xn,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(si,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(Xn,a,r-.093,c,.211,.045,.055),n.bar(bh,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,_h.set(t,s)}return _h.get(t).clone()}function Hv(i,e){if(ia)return;let t=i(),n=(u,p,d,m,v=12,x=p)=>t.bar(u,p,[0,0,d],[0,0,m],v,x);t.put(new Gs(.193,.184,.623,1,.023),Hs,0,0,-.046),t.box(Xn,0,.088,-.059,.118,.043,.532),t.box(si,0,.111,-.084,.07,.009,.452),t.box(Xn,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(Xn,0,.011,.268,.139,.12,.045),t.box(si,0,.015,.292,.11,.087,.012),t.box(Xn,0,.013,.301,.073,.049,.008),t.box(na,0,.009,.306,.05,.013,.005),t.box(si,.1,0,-.026,.019,.104,.238),t.box(Xn,.112,.003,-.029,.01,.081,.19),t.box(na,.117,-.024,-.026,.006,.013,.139),t.box(Hs,-.125,.013,.005,.071,.138,.308);for(let u=0;u<6;u++){let p=u*.051-.123;t.bar(na,.018,[-.137,.093,p],[-.068,.093,p],6),t.box(Xn,-.117,.099,p,.023,.028,.027)}for(let u of[-1,1]){for(let p of[.187,-.252])t.bar(bh,.014,[u*.099,.025,p],[u*.108,.025,p],6);t.box(si,u*.098,.063,-.052,.01,.013,.52),t.box(Xn,u*.084,-.064,-.099,.037,.051,.448)}n(si,.083,-.348,-.407),n(Xn,.078,-.408,-.869);for(let u=0;u<8;u++)n(u===0?si:Hs,.087,-.429-.054*u,-.46-.054*u,10);n(si,.087,-.866,-.93,10,.056),n(Hs,.044,-.928,-1.361),n(bh,.049,-1.021,-1.059),n(Xn,.066,-1.34,-1.539),n(si,.07,-1.337,-1.374),n(na,.071,-1.38,-1.397),n(si,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let u=0;u<4;u++)t.box(Xn,0,0,-1.418-u*.033,.137,.045,.018);ia=t.finish(e),ia.castShadow=!0,ia.name="Riot pod";let r=i();r.bar(na,.024,[0,-.059,0],[0,.051,0],8),r.bar(lp,.026,[0,-.063,0],[0,-.055,0],8),r.bar(lp,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Mh=r.finish(new at({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let u=0;u<10;u++){let p=2.4*u,d=.135+.21*(u%3)/2;s.bar(u%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(p),d*Math.sin(p),-.31-.13*(u%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),hp=s.finish(new St({vertexColors:!0,transparent:!0,blending:Sn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[u,p]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(u,p);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new en(o);c.colorSpace=yt,fp=new Fo(new ws({map:c,blending:Sn,depthWrite:!1,toneMapped:!1}));let h=i();h.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),h.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),dp=h.finish(new St({vertexColors:!0,transparent:!0,blending:Sn,depthWrite:!1,toneMapped:!1,side:ut}))}function pp(i,e,t,n,r){Hv(n,r),e.add(Gv(n,r,t));let s=[-1,1].map(E=>{let A=new bt,M=ia.clone(),S=hp.clone(),R=fp.clone();return A.position.set(E*cp,up[t],Dc),A.rotation.order="YXZ",M.scale.x=E,A.add(M),e.add(A),M.add(S,R),S.position.z=-1.566,R.position.z=-1.82,S.visible=R.visible=!1,{d:E,pivot:A,gun:M,spark:S,glow:R,age:5,gain:1}}),o=Array.from({length:14},()=>({life:0,p:new Gi,v:new Gi,spin:0})),a=new jt(Mh.geometry,Mh.material,o.length);a.name="Spent brass",a.frustumCulled=!1,a.instanceMatrix.setUsage(wt);let l=dp.clone(),c=new gt,h=new Gi(0,1,0);l.visible=a.visible=!1,i.add(a,l);let u=0,p=0,d=1,m=0,v=new Bt,x=new Gi,f=new Gi,_=new Gi,w=new Gi,g=new Gi,y=new Gi;function b(E,A){let M=E.round||0,S=M>u&&!E.out&&!E.reboot;if(M<u||E.reboot||E.out){d=1;for(let C of o)C.life=0;for(let C of s)C.age=1}u=M,d+=A,v.copy(i.quaternion).invert(),S&&(d=0,_.set(E.dx,1.91+E.dy,-E.beam).add(i.position),f.copy(_).sub(i.position).applyQuaternion(v).sub(e.position).applyQuaternion(c.quaternion.copy(e.quaternion).invert()));for(let C of s){let{pivot:T,gun:I,d:U,glow:L,spark:J}=C;if(C.age+=A,S){let re=g.copy(f).sub(T.position),he=Math.max(3,-re.z);T.rotation.y=Ne(-Math.atan2(re.x,he),-.2,.2),T.rotation.x=Ne(Math.atan2(re.y,he),-.107,.158)}else if(d>.19){let re=Math.exp(-A*10);T.rotation.y*=re,T.rotation.x*=re}if(S&&U===(M%2?1:-1)){C.age=0,C.gain=.73+Math.random()*.59,J.rotation.z=Math.random()*6.28;let re=o[p++%o.length];re.life=1,re.spin=14+Math.random()*26,re.p.set(.15*U,.023,-.032).applyQuaternion(T.quaternion).add(T.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),re.v.set(U*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),re.v.x+=E.vx,re.v.z-=E.v*Math.cos(E.yaw),re.v.y+=E.vy,w.set(0,0,-1.49).applyQuaternion(T.quaternion).add(T.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),x.copy(_).sub(w),m=x.length(),x.normalize()}I.position.z=.081*Math.exp(-C.age*26);let W=Math.max(0,1-C.age*16)*C.gain;J.visible=L.visible=W>0,W>0&&(J.scale.setScalar(W),L.scale.setScalar(1.32*W))}let R=Ne(d/.078,0,1);if(l.visible=R<1&&m>.3,l.visible){let C=Math.min(m,.5+R*m),T=Math.max(0,C-Math.min(4.15,m*.32));l.position.copy(w).addScaledVector(x,(C+T)*.5).sub(i.position).applyQuaternion(v),l.scale.set(1,C-T,1),l.quaternion.setFromUnitVectors(h,y.copy(x).applyQuaternion(v))}a.count=0;for(let C of o)if(C.life>0){let T=S&&C===o[(p-1)%o.length]?0:A;if(C.life-=T,C.p.addScaledVector(C.v,T),C.v.multiplyScalar(Math.exp(-.44*T)),C.v.y-=9.81*T,C.p.y<=Me(C.p.x,-C.p.z)){C.life=0;continue}c.position.copy(C.p).sub(i.position).applyQuaternion(v),c.rotation.set(C.life*C.spin,C.life*17,C.life*9),c.scale.setScalar(Math.min(1,Math.max(0,5*C.life))),c.updateMatrix(),a.setMatrixAt(a.count++,c.matrix)}a.visible=a.count>0,a.visible&&(a.instanceMatrix.needsUpdate=!0)}return{update:b,dispose(){a.dispose()}}}var{PI:Lc,sin:ra,cos:Ys,sqrt:gp,abs:Wv,min:xp,max:Uc}=Math,Ws=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Zs(i,e){let t=0;for(;t<Ws.length-2&&Ws[t+1][0]<i;)t++;let n=Ws[t],r=Ws[t+1],s=Ws[t-1]||n,o=Ws[t+2]||r,a=r[0]-n[0],l=Uc(0,xp(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),h=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-h*l)}function mp(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new $e;return o.setAttribute("position",new He(n,3)),o.setAttribute("uv",new He(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Tn(i,e,t,n=0){let r=Zs(e,2),s=Zs(e,3),o=t>0?s*(1-.112*t)*gp(Uc(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Zs(e,1)-r:.746),e]}function sa(i,e,t=0){let n=Ys(e*Lc/2),r=Zs(i,2);return[Math.sign(e)*Zs(i,3)*(1-.112*n)*gp(Uc(0,1-n**5)),r+(Zs(i,1)-r)*n+t,i]}function Un(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function Wt(i,e,t,n,r=6){let s=new Dn(n.map(o=>new B(...o)));i.put(new lr(s,r,t,6,!1),e,0,0,0)}function Hi(i,e,t,n,r,s,o,a,l=0){i.put(new Gt(1,18,10).scale(s,o,a),e,t,n,r,l)}function Xs(i,e,t,n,r,s,o,a,l=0){let c=new dt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var tn=12630706,Wi=14868958,_n=921619,qs=2303272,oi=4802631,Xv=[13555164,1053466,10790828,14248740,1255760],qv=[47103,16721184,16763648,16759884,16773071],Yv=["526","71","13","27","88"];function vp(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new bt,c=e(),h=e(),u=e(),p=e(),d=e(),m=e(),v=Xv[i],x=qv[i],f=i===1||i===4,_=i===1||i===3?1.37:1.327,w=(S,R,C,T,I)=>S.put(mp(C,T,I),R,0,0,0);w(c,v,32,54,(S,R)=>sa(-1.84+3.37*R,2*S-1));function g(S,R,C){w(d,1582127,R,C,S);for(let T of[I=>S(I,0),I=>S(I,1),I=>S(0,I),I=>S(1,I)]){let I=Un(12,T);Wt(u,_n,.016,I,12),Wt(h,i===1?oi:tn,.007,I.map(([U,L,J])=>[U*1.01,L+.011,J*1.007]),12)}}for(let S of[-1,1]){let R=S>0;g((C,T)=>{let I=2*C-1,U=2*T-1,L=R?1.164+.191*U*(1-.23*I**6)-.077*I*I:-.578+.171*U*(1-.14*I**8)+.108*I*I;return sa(L,I*(R?.367:.418)*(1-.068*U**6),.014)},24,10)}for(let S=-16;S<=16;S++){let R=S/16;Wt(u,_n,.009,Un(4,C=>sa(1.391-.063*R*R+.095*C,R*.37,.009)),4)}Wt(h,tn,.009,Un(14,S=>sa(-1.836+1.03*S,0,.007)),18),u.box(_n,0,.606,-.071,1.08,.347,2.95),u.box(qs,0,.993,.012,1.02,.477,2.87),h.box(oi,0,.419,-.12,.91,.053,2.86),w(c,v,20,6,(S,R)=>{let C=2*S-1;return[C*(.253+.112*R),.908-.068*R+.036*(1-C*C),-1.843+.048*C*C-.026*R]}),u.box(_n,0,.869,-1.691,.73,.154,.281),h.bar(tn,.057,[0,.993,-1.828],[0,.996,-1.86],24),u.bar(_n,.047,[0,.996,-1.859],[0,.998,-1.863],24),h.bar(Wi,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,v,18,5,(S,R)=>{let C=sa(1.53,2*S-1);return[C[0],C[1]*(1-R)+R*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let b=y.getContext("2d");b.fillStyle=f?"#f7ebd5":"#10151b",b.translate(519,256),b.transform(1,-.035,-.09,1,0,0),b.textAlign="center",b.textBaseline="middle",b.font="900 484px Title, sans-serif",b.fillText(Yv[i],0,13,972);let E=new en(y);E.colorSpace=yt,E.anisotropy=8;let A=new at({map:E,side:ut,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(w(c,v,40,10,(I,U)=>{let L=-1.84+3.37*I,J=xp(1,Uc(0,(Wv(L)-.61)/.48)),W=Tn(S,L,-U*(1-.74*J));return W[0]-=S*J*U*.116,W}),u.box(qs,S*.548,.773,-.126,.065,.504,2.456),Wt(u,qs,.022,Un(10,I=>Tn(S,-.587+1.15*I,-.97,.003)),11),Wt(h,tn,.009,Un(10,I=>Tn(S,-.587+1.15*I,-.915,.003)),11),i===2||i===3||i===4)for(let I=0;I<4;I++){let U=.054*I;Wt(u,_n,.021,Un(5,L=>Tn(S,.409+U+(.338-U)*L,-.083-1.66*U,.024)),7),Wt(h,oi,.008,Un(5,L=>Tn(S,.409+U+(.338-U)*L,-.055-1.66*U,.025)),7)}g((I,U)=>{let L=.045*(2*U-1)**6,J=-.675+.882*I+(.319*U+L)*(1-I)-L*I;return Tn(S,J,.064+.768*U-.025*(2*I-1)**8*(2*U-1),.013)},16,9),g((I,U)=>{let L=.067*(2*U-1)**6,J=.276+.698*I+(.048*U+L)*(1-I)-(.212*U*U+L)*I;return Tn(S,J,.069+.734*U-.07*I*I*U,.013)},16,9);let R=(I,U,L,J,W,re,he)=>w(p,I,24,2,(k,G)=>Tn(S,U+L*k,J+(W-J)*k+re*(G-.5)*(.2+.8*k),he));R(f?12501951:_n,-.61,1.42,-.895,-.122,.29,.006),R(x,-.62,1.465,-.94,-.31,.067,.009),R(f?oi:qs,-.448,1.221,-.944,-.458,.086,.006);let C=new Ze(mp(14,7,(I,U)=>Tn(S,-.21-S*(I-.5)*.63,-.525+U*.453,.012)),A);C.receiveShadow=!0,l.add(C);for(let I of[-.66,.236])Wt(u,1512730,.006,Un(9,U=>Tn(S,I,-.964*U,.012)),9);Wt(h,f?oi:tn,.009,Un(22,I=>Tn(S,-1.35+2.537*I,0,.005)),22),h.bar(Wi,.018,Tn(S,.067,-.102,.034),Tn(S,.19,-.102,.04)),h.bar(tn,.014,Tn(S,-.51,.122),[.945*S,1.464,-.527]),Hi(h,v,.971*S,1.48,-.527,.078,.061,.043),Hi(d,7506578,.971*S,1.48,-.494,.066,.051,.012),h.bar(tn,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let I of[-1,1]){let U=(L,J)=>{let W=(L-.5)*2.52,re=.455+.523*J-.083*(2*L-1)**4;return[S*re,.665+(.646-.082*J**4-.055*(1-J)**4)*Ys(W),I*(_+.628*ra(W))]};w(c,v,26,10,U),Wt(h,f?oi:tn,.012,Un(26,L=>U(L,1)),26),w(p,_n,21,5,(L,J)=>{let W=U(L,J);return W[1]-=.021,W}),Wt(h,oi,.014,Un(18,L=>U(L,.993)).map(([L,J,W])=>[L,J-.017,W]),18),Wt(u,_n,.023,Un(26,L=>U(L,.02)),26);for(let L of[0,1])Wt(h,oi,.014,Un(10,J=>U(L,J)),10);h.bar(oi,.032,[S*.5,.785,I*_],[S*.62,I<0?1.073:1.178,I*(_+.119)])}let T=.737*S;Hi(u,_n,T,1.015,-1.718,.14,.133,.158),Hi(c,v,T,1.045,-1.802,.193,.193,.193),Hi(h,Wi,T,1.05,-1.916,.181,.181,.094,.18),Hi(d,1382174,T,1.057,-1.955,.153,.153,.071,.18),Xs(h,tn,T,1.051,-1.98,.165,.165,.013,.18),Xs(m,16775393,T,1.064,-2.001,.122,.122,.012,.18),m.bar(16775919,.009,[T-.096,1.07,-2.028],[T+.096,1.07,-2.028]),Hi(u,_n,T,1.017,1.722,.129,.126,.154,-.45),Hi(c,v,T,1.037,1.806,.141,.182,.149,-.45),Hi(u,3671045,T,1.059,1.948,.103,.166,.046,-.45),Xs(m,16717576,T,1.077,1.987,.072,.117,.012,-.45),Xs(m,16740676,T,1.08,1.991,.073,.117,.004,-.45)}h.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)u.bar(_n,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),h.bar(tn,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);Wt(h,tn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])Wt(h,tn,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);u.box(qs,0,.79,1.467,.94,.56,.22),h.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)h.box(tn,S*.047,.632,1.751,.012,.305,.042);let M=(S,R,C,T,I,U=24)=>S.bar(R,C,[0,.99,T],[0,.99,T+I],U);M(h,oi,.284,1.47,.236),M(u,_n,.257,1.694,.018),Xs(h,Wi,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let R=2*Lc*S/13;h.box(S%3?10392969:tn,.157*Ys(R),.99+.157*ra(R),1.725,.19,.018,.055,.61,0,R+.165)}M(h,8749176,.094,1.705,.077),M(u,qs,.068,1.776,.011),M(h,Wi,.041,1.78,.03,8);for(let S of[-1,1]){let R=S*.389;for(let C=0;C<4;C++){let T=Lc*(C+.5)/4;h.bar(Wi,.013,[S*.269*ra(T),.99+.269*Ys(T),1.707],[S*.269*ra(T),.99+.269*Ys(T),1.734],6)}for(let C=0;C<2;C++){let T=R+S*.038*C;Wt(u,1315348,.013,[[T,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*C,1.511]],10)}for(let C=0;C<5;C++)h.box(9997182,.077*S,.427+C*.037,1.748,.138,.012,.088);h.box(5854548,R,.731,1.595,.226,.245,.22);for(let C=0;C<6;C++)h.box(tn,R,.624+C*.041,1.606,.262,.013,.236);u.bar(_n,.104,[R,1.034,1.564],[R,1.211,1.564],16);for(let C=0;C<16;C++){let T=C*Lc/8,I=R+.102*ra(T),U=1.564+.102*Ys(T);h.bar(7893092,.008,[I,1.039,U],[I,1.215,U],5)}for(let C of[1.038,1.215])h.bar(Wi,.115,[R,C,1.564],[R,C+.021,1.564],18);for(let C=0;C<2;C++){let T=S*(.427-.114*C);Wt(h,C?10583896:9926753,.04,[[T,.661,1.523],[T,.48,1.715],[T*.39,.453+.083*C,1.85],[T*.37,.645+.081*C,1.861],[R,.79,1.702],[R,.917,1.65]],22)}h.bar(7563614,.098,[R,.938,1.532],[S*.377,.937,1.877],20),Xs(h,Wi,S*.377,.937,1.877,.092,.092,.012),u.bar(_n,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),Wt(h,tn,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),h.bar(tn,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),Wt(h,Wi,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),h.bar(oi,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let C=0;C<3;C++)h.bar(tn,.013,[S*.44,.505+C*.11,1.681],[S*.44,.515+C*.11,1.71],6)}for(let[S,R]of[[c,i===0?s:r],[h,t],[u,n],[p,r],[d,a],[m,o]]){let C=S.finish(R);C.castShadow=S!==m&&S!==p,l.add(C)}return l}function yp(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new bt,h=e(),u=e(),p=e(),d=e(),m=e(),v=[12290396,3487805,15066335,12529691,15789798][i],x=[15255444,7567745,14276816,15556155,13750474][i],f=4472891,_=9733752,w=1053207,g=461068,y=1976886,b=i===1||i===3?1.37:1.327,{cos:E,sin:A,PI:M,abs:S}=Math,R=(ne,V,z)=>ne+(V-ne)*z,C=(ne,V,z)=>ne.map((ie,q)=>R(ie,V[q],z));function T(ne,V,z,ie,q=7){for(let $=1;$<ie.length;$++)ne.bar(V,z,ie[$-1],ie[$],q)}function I(ne,V,z,ie=!1){let q=z[0].length,$=[];for(let ae=1;ae<z.length;ae++)for(let F=1;F<q;F++){let Ce=ae*q+F,be=Ce-q;$.push(be-1,Ce-1,Ce,be-1,Ce,be)}let de=new $e;de.setAttribute("position",new He(z.flat(2),3)),de.setIndex(ie?$.reverse():$),de.computeVertexNormals(),ne.put(de,V,0,0,0)}function U(ne,V,...z){let ie=new $e,q=[];for(let $=2;$<z.length;$++)q.push(...z[0],...z[$-1],...z[$]);ie.setAttribute("position",new He(q,3)),ie.computeVertexNormals(),ne.put(ie,V,0,0,0)}function L(ne,V,z,ie,q=!1){let $=z[0].map((ae,F)=>new Dn(z.map(Ce=>new B(...Ce[F])),!1,"catmullrom",.37)),de=Array.from({length:ie+1},(ae,F)=>$.map(Ce=>Ce.getPoint(F/ie).toArray()));return I(ne,V,de,q),de}function J(ne,V,z,ie,q,$=14){ne.bar(V,q,z,ie,$)}function W(ne,V,z,ie,q,$,de=8){J(ne,V,[z,ie,q],[z,ie,q+Math.sign(q)*.009],$,de)}p.box(w,0,.696,.048,1.31,.418,3.38),p.box(2500394,0,.47,.015,1.19,.079,3.16),p.box(g,0,.975,.08,1.45,.31,1.88);let re=ne=>1.984-.119*ne*ne,he=ne=>ne<.22?.931:ne<.43?.931-(ne-.22)*.46:.835+(ne-.43)*.24,k=ne=>1.218+.047*Math.exp(-110*(ne-.71)**2)-.126*Math.max(0,ne-.8)*3.8,G=e();for(let ne=-15;ne<=15;ne++){let V=ne*.059;for(let z=0;z<7;z++){let ie=.825+.051*z,q=V+.0295*(z%2);if(S(q)>.949||ie<he(S(q))+.023||ie>k(S(q))-.018)continue;let $=Array.from({length:7},(de,ae)=>{let F=(ae+.5)*M/3,Ce=q+.033*E(F);return[Ce,ie+.032*A(F),re(Ce)-.008]});T(G,5460307,.0029,$.slice(0,4),4)}}let X=.133;for(let ne of[-1,1]){let de=function(Z,Q,ce,Re,Ee,_e){return L(Z,Q,$.slice(ce,Re+1).map(ke=>ke.slice(Ee,_e+1)),(Re-ce)*5,ne<0)},V=(Z,Q,ce)=>[ne*Z,Q,ce],z=(Z,Q,...ce)=>U(Z,Q,...ce.map(([Re,Ee,_e])=>V(Re,Ee,_e))),ie=(Z,Q,ce,Re)=>L(Z,Q,ce.map(Ee=>Ee.map(_e=>V(..._e))),Re,ne<0),q=(Z,Q,ce,...Re)=>T(Z,Q,ce,Re.map(Ee=>V(...Ee))),$=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([Z,Q,ce,Re,Ee,_e],ke)=>{let Y=ke===0?.18:ke===14?-.06:0,ve=V(0,Q,Z),we=V(ce,Re,Z+Y*.48),Ue=V(Ee,_e,Z+Y),xe=C(ve,we,.61);xe[1]+=.008;let pe=C(we,Ue,.43);return pe[1]+=ke>4&&ke<12?.038:.008,[ve,xe,we,pe,Ue]});de(h,v,0,4,0,2),de(h,v,0,4,2,4);let ae=de(m,y,4,7,0,4);de(h,v,7,10,0,2);let F=de(m,y,7,10,2,4);de(h,v,10,14,0,4),T(u,f,.011,[...ae,...F.slice(1)].map(Z=>Z.at(-1))),T(u,w,.018,$[7].slice(2)),T(u,w,.025,$.slice(7,11).map(Z=>Z[2])),T(u,x,.009,$.slice(7,11).map(Z=>Z[2].map((Q,ce)=>ce===1?Q+.019:Q)));for(let Z=0;Z<3;Z++){let Q=1.087+Z*.026,ce=-1.47+Z*.111;q(p,w,.014,[.111,Q,ce],[.288,Q+.005,ce])}z(m,g,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let Z=0;Z<8;Z++){let Q=.823+Z*.101,ce=1.506-(Q-.823)*.259;q(u,f,.014,[.126,ce,Q],[.343+Z*.019,ce-.01,Q+.02])}let Ce=ie(h,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-b],[.914,1.299,-b],[1.116,1.244,-b]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,b],[.957,1.354,b],[1.128,1.255,b]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);I(h,v,Ce.map(([Z])=>{let Q=Z[2],ce=$.findIndex(ke=>ke[4][2]>=Q),Re=ce<0?$.length-1:Math.max(1,ce),Ee=$[Re-1][4],_e=$[Re][4];return[C(Ee,_e,(Q-Ee[2])/(_e[2]-Ee[2])),Z]}),ne>0);let be=Ce.map(Z=>Z[2]);T(u,x,.009,be),I(h,2499361,be.map(([Z,Q,ce])=>[[Z,Q,ce],[Z-ne*.032,Q-.028,ce],[Z-ne*.106,Q-.036,ce]]),ne<0);for(let Z of[-1,1]){p.box(w,ne*.53,.748,Z*b,.16,.363,.771),q(u,f,.021,[.584,.87,Z*b-.33],[.59,1.065,Z*b],[.582,.87,Z*b+.33]),q(u,9010019,.021,[.597,.999,Z*b],[.595,1.196,Z*b]);for(let Q=0;Q<3;Q++)q(u,i===2?_:14127647,.013,[.527,1.036+Q*.043,Z*b],[.604,1.042+Q*.043,Z*b+.059],[.665,1.05+Q*.043,Z*b])}let Te=[.953,1.078,-.643],ye=[.964,1.144,.02],Ie=[.996,1.191,.677],Ae=[.885,.626,-.713],me=[.929,.689,.526],Ye=[.891,.572,.726],tt=[.938,1.068,.24],N=[.922,.728,-.21];z(h,v,Te,ye,tt,N,Ae),z(h,v,ye,Ie,tt),z(h,v,Ie,Ye,me),z(h,2434086,Ae,N,me,Ye),z(h,v,Te,Ae,[.698,.615,-.729],[.679,1.101,-.714]),z(h,v,Ie,[.664,1.157,.745],[.644,.596,.698],Ye);let P=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ee=[tt,Ie,me,N];for(let Z=0;Z<4;Z++)z(h,Z===3?3749945:2368553,ee[Z],ee[(Z+1)%4],P[(Z+1)%4],P[Z]);z(m,g,...P);for(let Z=0;Z<4;Z++)q(u,f,.009,[.777,.819+Z*.048,.23+Z*.023],[.775,.819+Z*.048,.495+Z*.021]);z(h,w,Ae,Ye,[.923,.45,.68],[.921,.458,-.692]),z(h,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),q(u,f,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),u.box(_,ne*.876,.494,0,.114,.091,1.346);for(let Z=0;Z<8;Z++)u.bar(f,.014,V(.932,.498,-.611+Z*.17),V(.946,.498,-.611+Z*.17),6);q(u,f,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let O=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let Z=0;Z<2;Z++){let Q=Z?i+1:0;for(let ce of["012345","12","01643","01623","5612","05623"][Q]){let[Re,Ee,_e,ke]=O[ce],Y=(ve,we)=>[.941+we*.026,.833+.179*we,-.425-ne*((Z-.5)*.121+(ve-.5)*.078+.026*we)];q(p,i===1?16770232:g,.018,Y(Re,Ee),Y(_e,ke))}}let K=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let Z=0;Z<3;Z++){let Q=K[Z],ce=K[Z+1];z(h,Z===0?v:2368293,Q,ce,[ce[0],.668,ce[2]+.063],[Q[0],.668,Q[2]+.063]),q(u,x,.008,Q,ce)}let H=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];z(h,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),q(p,w,.024,...H);for(let Z=0;Z<3;Z++){let Q=C(H[0],H[1],Z/3+.025),ce=C(H[0],H[1],(Z+1)/3-.006);q(d,16774623,.013,[Q[0],Q[1],Q[2]-.032],[ce[0],ce[1],ce[2]-.032])}q(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),z(h,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),z(h,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),q(u,_,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let Z=0;Z<4;Z++)q(u,f,.012,[Z*.081,.553,-1.953],[Z*.081,.692,-2.046]);z(h,_,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),z(h,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let fe=[];for(let Z=0;Z<=24;Z++){let Q=Z*.04,ce=re(Q);fe.push([V(Q,k(Q),ce-.021),V(Q,he(Q),ce-.021)])}I(m,g,fe,ne<0),T(u,f,.022,fe.map(Z=>Z[1])),T(u,x,.009,fe.map(Z=>Z[0]));let ue=Array.from({length:17},(Z,Q)=>V(.052*Q,1.154+.003*A(Q*.18),re(.052*Q)+.016));T(p,4196359,.029,ue),T(d,16718603,.014,ue.map(([Z,Q,ce])=>[Z,Q,ce+.022])),T(d,16738387,.005,ue.map(([Z,Q,ce])=>[Z,Q,ce+.033]));let ge=V(.851,1.063,1.942);J(u,w,V(.851,1.063,1.84),ge,.105,28),d.put(new dt(.073,.009,7,32),16717830,ge[0],ge[1],ge[2]+.006),u.put(new dt(.095,.009,7,32),f,...ge),W(p,g,ge[0],ge[1],ge[2],.063,28),z(h,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),z(h,f,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),z(h,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),J(u,f,V(X,.805,1.813),V(X,.805,2.088),.104,28),J(p,g,V(X,.805,2.088),V(X,.805,2.102),.091,28),u.put(new dt(.097,.008,7,32),_,ne*X,.805,2.1),z(h,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),q(u,_,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),z(h,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let Z of[.286,.476,.612]){let Q=1.981-Z*.081;z(h,f,[Z,.682,Q],[Z,.417,Q-.12],[Z,.408,1.486],[Z,.612,1.65]),q(u,_,.011,[Z,.674,Q],[Z,.412,Q-.127])}for(let Z=0;Z<3;Z++)W(u,w,ne*(.079+Z*.207),.687,1.999-.013*Z,.012);z(h,_,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),W(u,f,ne*.205,.594,1.98,.019)}let se=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let ne of[-1,1])L(h,v,se.map(([V,z,ie,q])=>[[0,q,V],[ne*(ie-.028),q-.005,V],[ne*ie,q-.024,V],[ne*(ie+.022),z,V]]),12,ne<0),U(m,g,[0,1.581,0],[0,1.655,0],[ne*.14,1.65,0],[ne*.17,1.629,0],[ne*.188,1.581,0]);for(let ne=-4;ne<=4;ne++)u.box(f,ne*.029,1.61,-.003,.006,.037,.018);for(let[ne,V]of[[h,i===2?s:r],[u,t],[p,o],[G,n],[m,l],[d,a]]){let z=ne.finish(V);z.castShadow=V!==a&&ne!==G,c.add(z)}return c}var Sh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function _p(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new bt,h=i===1||i===4,u=i===0,p=i===2,d=e(),m=e(),v=e(),x=e(),f=e(),_=e(),w=[5464426,1063218,16119803,13963809,14937846][i],g=[13168636,8974380,411851,15856107,35583][i],y=h?15398126:1384497,b=1250841,E=4277066,A=395531,M=12105130,S=1253930,R=Sh(i),{sin:C,cos:T,PI:I}=Math,U=(G,X,se)=>G.map((ne,V)=>ne+(X[V]-ne)*se);function L(G,X,se,...ne){for(let V=1;V<ne.length;V++)G.bar(X,se,ne[V-1],ne[V],7)}function J(G,X,se,ne=!1){let V=[],z=se[0].length;for(let q=1;q<se.length;q++)for(let $=1;$<z;$++){let de=q*z+$;V.push(de-z-1,de-1,de,de-z-1,de,de-z)}let ie=new $e;ie.setAttribute("position",new He(se.flat(2),3)),ie.setIndex(ne?V.reverse():V),ie.computeVertexNormals(),G.put(ie,X,0,0,0)}function W(G,X,se,ne=!1,V=4){let z=se[0].map(($,de)=>new Dn(se.map(ae=>new B(...ae[de])),!1,"catmullrom",.42)),ie=V*(se.length-1),q=Array.from({length:ie+1},($,de)=>z.map(ae=>ae.getPoint(de/ie).toArray()));return J(G,X,q,ne),q}let re=h?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];x.box(b,0,.762,0,1.27,.534,3.71),x.box(3093558,0,.479,0,1.2,.072,3.25),x.box(A,0,.937,.01,1.349,.344,1.676);let he=re[0][0],k=re[11][0];x.box(b,0,.851,he+.123,1.507,.45,.293),x.box(b,0,.91,k-.117,1.484,.572,.254),x.box(E,0,.582,he+.18,1.126,.088,.544,.18);for(let G of[-1,1]){let X=(O,K,H)=>[O*G,K,H],se=(O,K,H,...fe)=>L(O,K,H,...fe.map(ue=>X(...ue))),ne=(O,K,H,fe,ue,ge)=>J(O,K,[[X(...H),X(...fe)],[X(...ge),X(...ue)]],G<0),V=re.map(([O,K,H,fe,ue,ge],Z)=>{let Q=Z===0?.031:Z===11?-.043:0;return[X(0,K,O),X(H*.59,K*.72+fe*.28+.006,O),X(H,fe,O+Q*.46),X(H*.43+ue*.57,fe*.51+ge*.49+.015,O+Q*.76),X(ue,ge,O+Q)]}),z=(O,K,H,fe,ue=0,ge=4)=>W(O,K,V.slice(H,fe+1).map(Z=>Z.slice(ue,ge+1)),G<0),ie=z(d,w,0,3),q=z(v,S,3,5),$=z(d,h?b:w,5,8,0,2),de=z(v,659737,5,8,2,4),ae=z(v,S,8,10,0,2);z(d,h?b:w,8,10,2,4),z(d,w,10,11),L(x,b,.013,...V[3]),L(x,b,.016,...V[5].slice(0,3)),L(x,b,.012,...V[8].slice(0,3)),L(x,b,.012,...ae.map(O=>O[2])),L(x,b,.02,...q.map(O=>O[2])),L(x,b,.02,...$.map(O=>O[2])),L(x,b,.021,...de[de.length-1]),L(x,b,.016,...de[8]),L(x,b,.016,...de.map(O=>O[2])),L(x,E,.007,...ie.map(O=>O[2]));let F=(O,K,H)=>J(d,w,[O,O.map(([fe,ue,ge])=>[fe,H,K])]);if(F(V[0],he-.013,1.016),F(V[11],k+.012,h?1.12:1.057),h){let O=[...q,...$.slice(1),...ae.slice(1)].map(K=>K[2]);L(x,E,.025,...O),L(_,g,.008,...O.map(([K,H,fe])=>[K+G*.012,H+.02,fe])),se(x,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),x.box(b,G*.933,1.517,-.482,.117,.062,.101)}else se(x,b,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new Gt(1,12,7).scale(.1,.056,.057),p?b:w,G*.905,1.349,-.19),m.box(M,G*.91,1.35,-.143,.136,.066,.012,0,-G*.16);let Ce=h?.931:.847,be=h?1.32:1.17,ye=V.map(O=>O[4]).map(([O,K,H])=>{let fe=Math.abs(H)<.793?Ce:.635;return[[O,K,H],X(fe,K-.06,H),X(fe,.675,H),X(fe-.054,.548,H)]});W(d,w,ye,G<0,3);for(let O of[-1,1]){let K=[],H=[],fe=[],ue=h?1.62:1.45;for(let ge=0;ge<=26;ge++){let Z=ue*(2*ge/26-1),Q=R*O+(.647+Math.max(0,1.327-R)*Math.max(0,O*C(Z)))*C(Z),ce=.62+.657*T(Z),Re=1.116+.046*T(Z),Ee=.642+.179*T(Z),_e=.702+(h?.706:.604)*T(Z);K.push([X(Ee-.043,_e-.046,Q),X(Ee+.015,_e,Q),X(.946,ce+.055,Q),X(Re-.027,ce+.007,Q),X(Re,ce-.024,Q)]),H.push([X(Re,ce-.023,Q),X(Re-.007,ce-.06,Q),X(Re-.066,ce-.065,Q),X(.694,ce-.088,Q)]),fe.push(X(Re,ce-.024,Q))}if(J(d,p?O<0?w:g:h?w:2106408,K,G<0),p&&O<0){let ge=K.slice(1,12).map((Z,Q)=>{let ce=U(Z[3],Z[4],.11),Re=U(Z[2],Z[3],.43+Q*.048);return[ce,Re].map(([Ee,_e,ke])=>[Ee+.005*G,_e+.006,ke-.005])});J(_,g,ge,G<0)}J(d,A,H,G<0),L(x,b,.011,...fe);for(let ge=3;ge<25;ge+=5){let[Z,Q,ce]=fe[ge];m.bar(M,.009,[Z-.01*G,Q,ce],[Z+.005*G,Q,ce],6)}}let Ie=(O,K,H=0)=>[Ce+H+.025*(K-.646),K,O];ne(d,w,Ie(-.764,.645),Ie(.763,.645),Ie(.763,be),Ie(-.764,be));let Ae=(O,K,H,fe,ue,ge)=>{ne(_,O,Ie(K,H,.006),Ie(K+ge,H,.006),Ie(fe+ge,ue,.006),Ie(fe,ue,.006))};if(h){for(let O=0;O<3;O++){let K=-.353+.088*O;Ae(O===2?y:g,K,.686,K+.192,1.244,.057),Ae(O===0?y:g,K+.539,.774,K+.67,1.112,.054)}ne(_,g,Ie(-.255,.757,.009),Ie(.217,.907,.009),Ie(.245,1.007,.009),Ie(-.214,.866,.009)),ne(_,y,Ie(.218,1.013,.009),Ie(.742,1.187,.009),Ie(.742,1.234,.009),Ie(.216,1.068,.009)),se(x,A,.013,Ie(-.524,1.304,.015),Ie(-.476,.671,.015),Ie(.614,.671,.015),Ie(.567,1.323,.015))}else if(p){ne(_,g,Ie(-.71,.658,.01),Ie(.72,.658,.01),Ie(.72,.974,.01),Ie(-.71,.775,.01)),Ae(g,.301,.793,.609,1.169,.149),Ae(6471423,.236,.819,.526,1.169,.022),se(x,A,.007,Ie(.59,1.17,.013),Ie(.58,.676,.013),Ie(-.517,.676,.013),Ie(-.52,1.163,.013));for(let O=0;O<2;O++){let K=(fe,ue)=>Ie(-.23-G*(fe+(O-.5)*.169+.024*ue),1.003+ue*.106,.018),H=(fe,ue)=>[[-fe,-ue*.67],[-fe,ue*.67],[-fe*.53,ue],[fe*.53,ue],[fe,ue*.67],[fe,-ue*.67],[fe*.53,-ue],[-fe*.53,-ue],[-fe,-ue*.67]].map(([ge,Z])=>K(ge,O?.395+.606*Z:Z));J(_,A,[H(.071,1),H(.04,O?.55:.734)].map(fe=>fe.map(ue=>X(...ue)))),O&&ne(_,A,K(.035,.171),K(.071,.171),K(.017,-1),K(-.022,-1))}x.box(A,G*.486,1.715,.176,.044,.121,.16),ne(_,g,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),ne(_,g,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ae(g,-.394,.659,-.067,1.172,.198),Ae(y,-.172,.659,.155,1.172,.039);for(let O=0;O<4;O++)Ae(A,-.702+O*.056,.73,-.643+O*.056,1.071,.036);se(x,A,.01,Ie(.616,1.2,.014),Ie(.615,.67,.014),Ie(-.504,.67,.014))}x.box(b,G*(Ce+.018),be-.063,.47,.026,.034,.153),se(x,b,.049,[Ce,.58,-.708],[Ce,.58,.707]),se(m,M,.014,[Ce+.04,.574,-.695],[Ce+.04,.574,.695]);let me=he-.047,Ye=h?1.102:1.056,tt=h?.626:.884,N=h?.178:.135,ee=(h?[[.042,Ye-.055],[.124,Ye],[.323,Ye-.013],[.388,Ye-.096],[.319,tt+.054],[.226,tt],[.078,tt+.036]]:[[.028,Ye-.023],[.088,Ye],[.281,Ye-.014],[.294,Ye-.06],[.266,tt+.016],[.106,tt],[.031,tt+.037]]).map(([O,K])=>X(O,K,me));ee.push(ee[0]),J(d,A,[ee,ee.map(()=>X(N,(Ye+tt)/2,me-.002))]),L(p?_:m,p?g:h?E:M,h||p?.02:.011,...ee);for(let O=0;O<7;O++){let K=.07+O*(h?.041:.032);se(x,h?b:E,.007,[K,tt+.036,me-.006],[K,Ye-.025,me-.006])}if(h){se(f,12124159,.016,[.433,1.092,me],[.78,1.122,he-.017],[.88,1.165,-1.886]),se(f,g,.008,[.462,1.063,me],[.781,1.09,he-.017]),se(x,b,.027,[.39,.668,me],[.725,.737,me],[.864,1.044,-1.928]);for(let O=0;O<3;O++)se(x,E,.013,[.473,.766+O*.052,me],[.689,.824+O*.052,me])}else if(p){ne(_,A,[.313,.917,me-.012],[.715,.924,me+.006],[.796,1.084,me+.052],[.34,1.047,me-.01]),x.box(A,G*.529,.985,me,.378,.118,.036);for(let H of[.428,.588])m.bar(E,.043,X(H,.997,me-.022),X(H,.997,me-.027),20),x.bar(S,.032,X(H,.997,me-.028),X(H,.997,me-.031),16),f.bar(16773066,.012,X(H,.997,me-.032),X(H,.997,me-.033),12);for(let H of[.354,.515])se(f,16755466,.014,[H,1.005,me-.036],[H+.04,.956,me-.036],[H+.112,.961,me-.036],[H+.166,1.024,me-.036]);se(f,16759066,.009,[.34,1.017,me-.036],[.569,1.027,me-.036],[.732,1.041,me-.036]);let O=[[0,me-.056,.83,.584],[.46,me-.053,.849,.584],[.74,me-.029,.884,.598],[.87,me+.008,.922,.605],[1.013,me+.061,.979,.639],[1.12,me+.134,1.015,.703]],K=O.map(([H,fe,ue,ge])=>[X(H,ue+.023,fe+.084),X(H,ue,fe),X(H,ue-.057,fe-.016),X(H,ue-.079,fe+.014)]);W(d,w,K,G<0),W(d,w,O.slice(3).map(([H,fe,ue,ge])=>[X(H,ue-.05,fe-.006),X(H,ge+.041,fe-.008),X(H,ge,fe-.025)]),G<0),W(x,A,O.map(([H,fe,ue,ge])=>[X(H,ge+.035,fe+.074),X(H,ge+.031,fe-.056),X(H,ge,fe-.055),X(H,ge,fe+.13)]),G<0),ne(_,A,[.514,.6,me-.021],[.873,.628,me+.001],[.867,.865,me+.015],[.548,.796,me-.02]);for(let H=0;H<8;H++)x.box(b,G*(.589+.027*H),.713,me-.022,.01,.15,.012);se(_,g,.017,[0,1.085,he-.012],[.29,1.084,he-.012],[.714,1.102,he+.028],[.88,1.149,he+.147]);for(let H of[.278,.578])m.bar(M,.017,X(H,1.161,-1.811),X(H,1.177,-1.811),14);d.box(w,G*.516,.701,he-.057,.058,.23,.099,0,0,G*.126),d.box(w,G*.851,.718,he-.057,.065,.246,.108,0,-G*.22,-G*.09),x.box(A,G*.245,.712,he-.051,.489,.166,.02);for(let H=0;H<4;H++)x.box(E,G*.249,.65+.033*H,he-.067,.391,.01,.014);se(_,g,.024,[.713,.868,me-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{W(d,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([O,K])=>{let H=he+.317-K;return[X(O,.903,H+.031),X(O,.88,H),X(O,.853,H+.01),X(O,.848,H+.067)]}),G<0),x.box(A,G*.525,.985,he-.036,.395,.157,.073);for(let O of[.444,.596])x.bar(E,.067,X(O,.989,me),X(O,.989,me-.034),18),f.put(new dt(.048,.008,5,22),16773070,G*O,.989,me-.037),f.bar(16774374,.022,X(O,.989,me-.034),X(O,.989,me-.039),12);f.box(16756524,G*.697,.984,me-.027,.025,.082,.014),se(x,b,.024,[.133,.675,me],[.733,.7,me]);for(let O=0;O<3;O++)se(x,E,.008,[.13,.75+O*.036,me],[.666,.75+O*.036,me])}if(p||se(m,M,.023,[.498,.533,he+.386],[.599,.634,he-.044],[.764,.684,he-.038]),h){x.box(A,G*.558,.704,2.006,.228,.109,.065);for(let O of[.684,.715])se(m,M,.006,[.47,O,2.041],[.646,O,2.041]);f.box(11726591,G*.558,.739,2.041,.17,.008,.007)}else if(p)for(let O of[.487,.629])x.bar(A,.069,X(O,.714,1.858),X(O,.714,2.016),24),m.bar(M,.065,X(O,.714,2.015),X(O,.714,2.035),24),x.bar(A,.052,X(O,.714,2.035),X(O,.714,2.041),24);else se(x,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),se(m,M,.088,[.558,.714,1.931],[.558,.714,2.035]),se(x,A,.07,[.558,.714,2.03],[.558,.714,2.041]);x.put(new dt(.052,.014,6,14),16007439,G*.331,.55,1.974);for(let O of[.074,.224,.369])x.box(b,O*G,.528,1.819,.027,.133,.342,-.15);if(h){let O=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];se(x,b,.066,...O),se(f,16720392,.019,...O.map(([K,H,fe])=>[K,H,fe+.065])),se(f,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let K=0;K<5;K++)se(x,E,.015,[.084,.792+K*.063,2.014],[.603,.815+K*.063,2.014]);se(m,g,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),se(x,b,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(p)x.box(A,G*.566,1.081,1.93,.468,.159,.037),ne(_,A,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),se(f,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),se(f,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),se(f,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),se(d,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),se(f,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),x.box(b,G*.422,1.707,.107,.052,.112,.094);else if(x.bar(A,.121,X(.63,1.075,1.83),X(.63,1.075,1.934),24),f.put(new dt(.088,.019,6,24),16718089,G*.63,1.075,1.943),f.box(16760183,G*.63,1.074,1.947,.104,.017,.013),!u){for(let K=0;K<4;K++)x.box(E,G*.214,.809+.046*K,1.924,.419,.012,.021);se(d,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(se(x,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),x.box(b,G*.913,1.554,1.881,.032,.145,.21,-.095),se(x,E,.031,[.73,.602,1.652],[.71,.658,u?2.286:1.995],[0,.658,u?2.286:1.995]),u){se(x,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),se(x,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let K of[.189,.784])se(x,E,.031,[.467,1.659,K],[.467,1.795,K]);for(let K of[1.79,1.931])se(x,b,.02,[.642,K,.061],[.642,K,.944]);for(let K of[.061,.33,.65,.944])se(x,b,.017,[.642,1.794,K],[.642,1.932,K]);x.box(6119492,.295*G,1.977,.521,.542,.342,.664),x.box(3159597,.295*G,2.086,.521,.558,.035,.688);for(let K of[.103,.263,.423])x.box(b,K*G,1.972,.521,.04,.367,.682);for(let K of[.241,.74])x.box(b,.298*G,1.974,K,.555,.37,.038);for(let K of[.324,.63])x.box(M,.581*G,2.078,K,.017,.074,.051)}}}if(p){x.box(A,0,1.79,.108,1.198,.114,.139);for(let G=-6;G<=6;G++)m.bar(M,.042,[G*.086,1.79,.03],[G*.086,1.79,.041],10),f.bar(14809087,.033,[G*.086,1.79,.021],[G*.086,1.79,.031],10);x.box(b,0,1.256,-.86,.667,.095,.611,.127),x.box(A,0,1.308,-1.168,.59,.065,.022),d.box(g,0,1.007,1.908,.683,.267,.058),x.box(A,0,.995,1.956,.598,.164,.034);for(let G=-1;G<=1;G++)m.box(E,0,.995+G*.041,1.978,.559,.009,.009)}if(h||(x.box(b,0,1.564,1.886,1.821,.045,.202,-.1),d.box(p?g:w,0,1.568,1.98,1.808,.042,.027),f.box(16718856,0,1.539,1.981,.515,.016,.013)),u){let G=l(3355444,!1,1,0);G.rotation.y=-I/2,G.position.set(0,1.004,2.028),c.add(G);for(let X of[1.79,1.931])for(let se of[.061,.944])x.bar(b,.019,[-.649,X,se],[.649,X,se]);x.box(b,0,1.853,.027,1.236,.098,.059);for(let X=-10;X<=10;X++)f.box(16772286,X*.054,1.858,-.004,.041,.053,.014)}for(let[G,X]of[[x,n],[d,r],[m,t],[v,a],[f,o],[_,r]]){let se=G.finish(X);se.castShadow=X!==o,se.receiveShadow=X!==o,p&&(se.scale.y=.927),c.add(se)}return c}var{sin:Wr,cos:Fc,PI:bp,min:x3,max:yi}=Math,Nc=B,Zv=new Nc(0,1,0);function Jv(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(Zv,n.normalize())}var Mp=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Sp(i,e,t){let n=new Nc,r=new Nc,s=new Nc,o=0,a=0,l=0,c=0,h=0,u=0,p,d=0,m=0,v=0;return(x,f)=>{if(!f&&p!==void 0)return;let _=Mp[x.suspension]||Mp[0],w=p===void 0||x.s<p-4||x.s>p+22;w&&(o=a=l=c=h=u=v=0,d=x.v,m=x.vy);let g=Ne(f,0,.075),y=Wr(x.yaw),b=Fc(x.yaw),E=Wr(x.pitch),A=Fc(x.pitch),M=Wr(x.roll),S=Fc(x.roll),R=Ne((x.v-d)/Math.max(.001,g),-29,23),C=Ne((x.vy-m)/yi(.001,g),-10,24);d=x.v,m=x.vy,p=x.s;let T=S*b-M*E*y,I=-M*E*b-S*y,U=M*A,L=-M*b-S*E*y,J=-S*E*b+M*y,W=S*A,re=0,he=0,k=0;for(let ae of e){let F=ae.d*.931,Ce=ae.z;ae.baseX=x.x-Ce*A*y,ae.baseS=x.s-Ce*A*b;let be=ae.baseX+F*T+t*L,Te=ae.baseS+F*I+t*J,ye=(Me(be+.22,Te)-Me(be-.22,Te))/.44,Ie=(Me(be,Te+.22)-Me(be,Te-.22))/.44;ae.radiusY=t/Math.sqrt(1+ye*ye+Ie*Ie),ae.baseX+=ye*ae.radiusY,ae.baseS+=Ie*ae.radiusY;let Ae=Me(be+ye*ae.radiusY,Te+Ie*ae.radiusY);ae.axisY=yi(.55,W-ye*L-Ie*J),ae.axisX=U-ye*T-Ie*I,ae.ground=(Ae-x.y+ae.radiusY+Ce*E-F*U-t*W)/ae.axisY,ae.bump=Ce<0?_.front:_.rear,ae.contact??={x:0,s:0,y:0,gap:0,load:0};let me=Ne(x.v/14,0,1)*(.019*Wr(Te*.438+be*.63)+.012*Wr(Te*.882-be*1.27)),Ye=ae.ground+me;Ce<0?re+=Ye*.5:he+=Ye*.5,k+=Ye*ae.d*.25}let G=Ne(1-x.air*9,0,1),se=Ne((re-he)*.32,-.155,.155)*G+R*.00164*G,ne=Ne(k*.8+x.steer*Ne(x.v*.003,0,.103),-.16,.16)*G,V=Ne((re+he)*.47-C*.00275,-.071,.105)*G;!w&&x.land>v+.06&&(a-=x.land*(5.25+7*_.ride),c+=Ne(re-he,-.3,.3)*x.land*3),v=x.land;let z=Math.max(1,Math.ceil(g*180)),ie=g/z;for(let ae=0;ae<z;ae++)a+=((V-o)*_.rate-a*_.damping)*ie,o+=a*ie,c+=((se-l)*205-c*(14+_.damping*.42))*ie,l+=c*ie,u+=((ne-h)*146-u*(10+_.damping*.39))*ie,h+=u*ie;let q=-.3,$=-.3;for(let ae of e){ae.bias=ae.d*.93*Wr(h)*Fc(l)-ae.z*Wr(l);let F=ae.ground-ae.bias-ae.bump;ae.z<0?q=yi(q,F):$=yi($,F)}let de=yi(q,$);if(o<de&&(o=Math.min(.33,de),a<0)){let ae=Ne(($-q)/.14,-1,1);c+=a*ae*.56/Math.abs(e[0].z),a*=.62*Math.abs(ae)-.13}i.position.y=o+_.ride,i.rotation.set(l,0,h),i.updateMatrix();for(let ae of e){let{w:F,d:Ce,z:be,lower:Te,upper:ye,spring:Ie,sleeve:Ae,blade:me}=ae,Ye=o+ae.bias,tt=Ne(ae.ground-Ye,-_.drop,ae.bump)-_.ride,N=Math.sqrt(yi(.18,.682**2+.068**2-(tt-.068)**2)),P=Ce*(N-.682)*ae.axisX/ae.axisY,ee=Ne(ae.ground-Ye-P,-_.drop,ae.bump);w&&(ae.stroke=ee,ae.rate=0,ae.spin=0);let O=ae.stroke;for(let Ee=0;Ee<z;Ee++)if(ae.rate+=((-_.drop-ae.stroke)*404-ae.rate*_.shock)*ie,ae.stroke+=ie*ae.rate,ae.stroke<=ee){ae.stroke=ee,ae.rate=Ne((ee-O)/yi(.001,g),-3,0);break}let K=ae.stroke-_.ride,H=Ce*(.931+Math.sqrt(yi(.18,.682**2+.068**2-(K-.068)**2))-.682),fe=t+Ye+ae.stroke,ue=ae.contact;ue.x=ae.baseX+H*T+fe*L,ue.s=ae.baseS+H*I+fe*J,ue.y=Me(ue.x,ue.s),ue.gap=yi(0,x.y+H*U+fe*W-be*E-ae.radiusY-ue.y);let ge=(ae.stroke-O)/yi(.001,g),Z=1+ae.stroke*2.6+ge*.124;ue.load=Ne(Z,.03,2.15)*Ne(1-ue.gap/.018,0,1),ae.spin=(ae.spin-Ce*x.v*g/t)%(2*bp),F.position.set(H,fe,be),F.rotation.set(ae.spin,(Ce<0?bp:0)+(be<0?-x.steer*.37:0),Ce*K*.196,"ZYX");let Q=(Ee,_e,ke,Y,ve,we,Ue,xe=!1)=>{n.set(Ce*_e,ke,Y).applyMatrix4(i.matrix),r.set(H-Ce*ve,fe+we,be+Ue),Jv(Ee,n,r,s,xe)};Q(Te,.159,.462,be,.09,-.054,0),Q(ye,.291,.646,be,.128,.083,0),me&&Q(me,.555,.497,.417,.119,-.066,.048);let ce=be<0?-1:1,Re=be<0?1.043:1.167;Q(Ie,.596,Re,be+ce*.136,.194,-.036,ce*.114),Q(Ae,.596,Re,be+ce*.136,.194,-.036,ce*.114,!0)}}}function Js(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new $e,c=0;for(let h=0;h<i.length;++h){let u=i[h],p=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0,u=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[p].attributes.position.count}l.setIndex(u)}for(let h in s){let u=wp(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][p]);let m=wp(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function wp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new Qe(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let p=0,d=h.count;p<d;p++)for(let m=0;m<t;m++){let v=h.getComponent(p,m);a.setComponent(p+u,m,v)}}else o.set(h.array,l);l+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var et=2106155,Tt=1053979,oa=10266030,fr=16774607,dr=B,aa=new at({vertexColors:!0,roughness:.58,metalness:.13}),Bc=new St({vertexColors:!0});function Pt(){let i=[];function e(s,o,a,l,c,h=0,u=0,p=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof h=="object"?s.applyQuaternion(h):s.rotateX(h).rotateY(u).rotateZ(p),s.translate(a,l,c);let d=new Oe(o),m=new Float32Array(s.attributes.position.count*3);for(let v=0;v<m.length;v+=3)d.toArray(m,v);s.setAttribute("color",new Qe(m,3)),i.push(s)}function t(s,o,a,l,c,h,u,...p){e(new Kt(c,h,u),s,o,a,l,...p)}function n(s,o,a,l,c=7,h=o){let u=new dr(...l).sub(new dr(...a));e(new mi(h,o,u.length(),c),s,...a.map((p,d)=>(p+l[d])/2),new Bt().setFromUnitVectors(new dr(0,1,0),u.normalize()))}function r(s=aa){let o=new Ze(Js(i),s);return o.castShadow=s===aa,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var wh=new Map,Th=new Map,Ep=["07","21","46","13","88"],_i=new at({vertexColors:!0,metalness:.72,roughness:.243}),Cp=new at({vertexColors:!0,side:ut,roughness:.208,metalness:.28}),Ih=new at({vertexColors:!0,roughness:.94});var Zt=2369322,Ve=4933961,Ks=1184535,At=12105391,{PI:ot,sin:Et,cos:nn}=Math,$s={value:null};function $v(i){if($s.value&&(!i||$s.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Oc(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,h=(t()*39+2)*o/512,u=r.createRadialGradient(l,c,0,l,c,h);u.addColorStop(0,"#9628008a"),u.addColorStop(1,"#3c200000"),r.fillStyle=u,r.fillRect(l-h,c-h,h*2,h*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,h=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,h,h*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=fi,n.colorSpace=ii,$s.value?.dispose(),$s.value=n}function Qs(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 raidEye=normalize(vViewPosition);
   vec3 rayRaid=inverseTransformDirection(reflect(-raidEye,normal),viewMatrix);
   float raidEdge=pow(clamp(1.-dot(normal,raidEye),0.,1.),4.);
   float azRaid=rayRaid.x*7.+rayRaid.z*2.;
   float crestRaid=.046*sin(azRaid)+.018*cos(3.7*azRaid);
   float altitudeRaid=rayRaid.y-crestRaid;
   float widthRaid=.008+.28*roughnessFactor*roughnessFactor;
   vec3 bankRaid=mix(vec3(.11,.065,.045),vec3(.89,.54,.29),smoothstep(-1.,-.14,altitudeRaid));
   bankRaid*=1.-.87*exp(-abs(altitudeRaid+.052)*13.);
   vec3 vaultRaid=mix(vec3(1.2,1.13,1.),vec3(.085,.22,.39),smoothstep(.05,.81,altitudeRaid));
   vec3 skyRaid=mix(bankRaid,vaultRaid,smoothstep(-widthRaid,widthRaid,altitudeRaid));
   float sunRaid=max(0.,dot(rayRaid,normalize(vec3(42.,29.,-33.))));
   skyRaid+=vec3(1.5,1.29,1.)*pow(sunRaid,28.);
   vec3 F0Raid=mix(vec3(.04),diffuseColor.rgb,metalnessFactor);
   vec3 levelRaid=mix(F0Raid,vec3(.84),raidEdge);
   outgoingLight+=skyRaid*levelRaid*(1.-roughnessFactor*.79)*(${e});
   #include <opaque_fragment>
 `)}_i.onBeforeCompile=i=>Qs(i,".95");function ca(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=$s,n.vertexShader=`varying vec3 vRaidPos;
`+n.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vRaidPos=position;
  `),n.fragmentShader=`varying vec3 vRaidPos; uniform sampler2D raidWearMap;
`+n.fragmentShader.replace("#include <color_fragment>",`
    #include <color_fragment>
    vec2 raidUV=vec2(vRaidPos.x+vRaidPos.z*.95,vRaidPos.y+vRaidPos.z*.146);
    vec3 grit=texture2D(raidWearMap,vec2(.23,.92)*raidUV+vec2(.5,0.)).rgb;
    vec3 fineGrit=texture2D(raidWearMap,raidUV.yx*vec2(.94,3.76)).rgb;
    grit.r=mix(grit.r,fineGrit.r,.14);
    grit.g+=fineGrit.g*.27;
    float patina=(.027+grit.r*.43+grit.g*.63)*${e.toFixed(2)};
    patina*=.17+.65*(1.-smoothstep(.53,1.59,vRaidPos.y));
    diffuseColor.rgb*=1.-grit.g*.21;
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.344,.177,.076),min(.55,patina));
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.54,.44),grit.b*.67);
  `).replace("#include <roughnessmap_fragment>",`
    #include <roughnessmap_fragment>
    roughnessFactor=clamp(roughnessFactor+patina*.49-grit.b*.24,.13,.97);
  `),(i===Cp||i===_i||i===aa)&&Qs(n,(i===aa?".39":i===_i?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Ph=ca(aa,.76),Rp=ca(_i,.58),Ip=ca(Cp,.69),Kv=ca(_i,.93),la=ca(new at({vertexColors:!0,side:ut,metalness:.83,roughness:.187}),.24),Qv=la.onBeforeCompile;la.onBeforeCompile=i=>{Qv(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
  float sy=refl.y;
  vec3 dune=mix(vec3(.164,.113,.078),vec3(.76,.57,.372),smoothstep(-1.,.01,sy));
  vec3 atmosphere=mix(vec3(.954,.953,.97),vec3(.098,.175,.253),smoothstep(.02,.82,sy));
  vec3 silver=mix(dune,atmosphere,smoothstep(-.025,.024,sy));
  silver*=1.-.79*exp(-abs(sy+.046)*23.);
  silver+=vec3(.55,.54,.5)*pow(max(.0,dot(refl,normalize(vec3(.54,.43,-.63)))),11.);
  silver=mix(silver,vec3(dot(silver,vec3(.299,.587,.114))),.56);
  silver*=.93+.07*texture2D(raidWearMap,raidUV*vec2(.61,8.)).r;
  outgoingLight+=silver*diffuseColor.rgb*.95;
  #include <opaque_fragment>
 `)};var Rh=new at({vertexColors:!0,metalness:.21,roughness:.24});Rh.onBeforeCompile=i=>{Qs(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Xr(i,e,t){let n=e.finish(t);return n.castShadow=t!==Bc,i.add(n),n}function st(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new $e;r.setAttribute("position",new He(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Oc(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new en(n);return r.colorSpace=yt,r.anisotropy=4,r}function Tp(i,e,t,n,r,s,o,a=0,l=0){let c=new Ze(new It(s,o),new at({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=h=>Qs(h,".51"),a){let h=c.geometry.attributes.position;for(let u=0;u<h.count;u++)h.setY(u,h.getY(u)-h.getX(u)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function jv(i,e){let t="#"+e.toString(16).padStart(6,"0");return Oc(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(h,u,p,d,m,v,x=v)=>{n.fillStyle=h,n.beginPath(),n.moveTo(u,p),n.lineTo(u+d,p-m),n.lineTo(u+d+x,p-m),n.lineTo(u+v,p),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(Ep[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(ea[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let h of[15,r-15])for(let u of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(h,u,11,0,2*ot),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(h-1,u-1,8,0,2*ot),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let h=0;h<370;h++){n.strokeStyle=h%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let u=a()*r,p=a()*s;n.beginPath(),n.moveTo(u,p),n.lineTo(u+a()**4*133,p-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let h=0;h<9200;h++){let u=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,u,u*.6)}})}var Ah,Pp=Ih.clone();Pp.onBeforeCompile=i=>{Ah||(Ah=Oc(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(ot)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(ot/36)})),i.uniforms.tireArtwork={value:Ah},i.uniforms.raidWearMap=$s,i.vertexShader=`varying vec3 vTire;
`+i.vertexShader.replace("#include <begin_vertex>",`
  #include <begin_vertex>
  vTire=position;
 `),i.fragmentShader=`varying vec3 vTire;uniform sampler2D tireArtwork,raidWearMap;
`+i.fragmentShader.replace("#include <color_fragment>",`
  #include <color_fragment>
  vec3 rubberInk=texture2D(tireArtwork,vec2(-vTire.z,vTire.y)*1.22+.5).rgb;
  float tyreR=length(vTire.yz);
  vec3 fines=texture2D(raidWearMap,vec2(vTire.x*.74+vTire.y*.34,vTire.z*2.1-vTire.y*.81)).rgb;
  float side=smoothstep(.13,.167,abs(vTire.x));
  float face=smoothstep(.414,.447,tyreR);
  float cavity=smoothstep(.208,.251,tyreR);
  float tint=(.057+fines.r*.41+fines.g*.76)*(.29+.46*side+.58*face)*cavity;
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.212,.111),min(.46,tint));
  diffuseColor.rgb*=mix(.41,1.,max(side,face));
  diffuseColor.rgb+=rubberInk*vec3(.46,.41,.32)*smoothstep(.12,.15,vTire.x);
 `)};function e2(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,h=(v,x)=>i.put(new ar(x.map(([f,_])=>new Le(_,f)),o),v,0,0,0,0,0,-ot/2),u=(v,x,f,_,w=0,g=0,y=8)=>{let b=g*nn(w),E=g*Et(w);i.bar(v,x,[f,b,E],[_,b,E],y)};u(c,r-.006,-.128,.049,0,0,o),u(7827819,s*.88,.049,.061,0,0,o),u(2697003,s*.64,.061,.068,0,0,o),h(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),h(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let p=e?5:t?12:8,d=e?12302512:t?11118498:1579292,m=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<p;v++){let x=v*ot*2/p,f=nn(x),_=Et(x),w=(g,y,b)=>[y,g*f-b*_,g*_+b*f];for(let g=1;g<m.length;g++){let[y,b,E]=m[g-1],[A,M,S]=m[g];if(st(i,d,w(y,b,-E),w(A,M,-S),w(A,M,S),w(y,b,E)),!!n)for(let R of[-1,1]){let C=[w(y,b,E*R),w(A,M,S*R),w(A,M-.008,(S+.006)*R),w(y,b-.008,(E+.006)*R)],T=[C[3],C[2],w(A,M-.039,S*R),w(y,b-.039,E*R)];st(i,e?a:t?13420997:l,...R>0?C:C.reverse()),st(i,l,...R>0?T:T.reverse())}}n&&e&&st(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(u(d,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),u(l,.039,.108,.141,0,0,n?20:10),u(t?a:c,.031,.14,.148,0,0,n?20:10),n){let v=e?5:6;for(let x=0;x<v;x++){let f=(x+.5)*2*ot/v;u(c,.012,.108,.128,f,.053,8),u(a,.008,.128,.139,f,.053,6)}for(let x=0;x<24;x++){let f=x*ot/12;u(c,.005,.061,.062,f,s*.785,6)}}if(!e)for(let v=0;v<(n?24:12);v++){let x=v*2*ot/(n?24:12);u(l,.008,.151,.156,x,.19,6),n&&u(a,.0055,.156,.161,x,.19,6)}}function Dh(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(wh.has(o))return wh.get(o).clone();let a=new bt,l=Pt(),c=Pt(),h=Pt(),u=r?.244:.196,p=[[u,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[u,.128],[u,-.128]];l.put(new ar(p.map(y=>new Le(...y)),e?48:24),2697001,0,0,0,0,0,-ot/2);let d=(y,b,E)=>{let A=[],M=y.length;for(let T of[0,1])for(let[I,U]of y){let L=T?.87:1.04;I=b+(I-b)*L,U=E+(U-E)*L;let J=.448-.86*Math.max(0,Math.abs(I)-.027)**2-5*Math.max(0,I-.109)**2-.041*(1-T);A.push(I,J*nn(U/.44),J*Et(U/.44))}let S=new $e,R=[];for(let T=0;T<M;T++){let I=(T+1)%M;R.push(T,I,M+I,T,M+I,M+T),T>1&&R.push(M,M+T-1,M+T)}S.setAttribute("position",new He(A,3)),S.setIndex(R);let C=S.toNonIndexed();return C.computeVertexNormals(),C},m=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),x=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),f=r?e?32:23:t===1?e?28:20:e?30:21;for(let y=0;y<f;y++){let b=y*2*ot/f;for(let E of[-1,1]){let A=b+(E===1?0:ot/f),M=(S,R,C)=>{let T=new Bt().setFromEuler(new hn(C,E<0?ot:0,0));h.put(S.clone(),R,0,0,0,T)};M(m,y%4===1?5260859:4340791,A),M(v,4209462,A+.058*E),e&&!(y%2)&&M(x,3617325,A-.035*E),(e||!(y%3))&&h.box(3552047,.153*E,.362*nn(A),.362*Et(A),.018,t===1?.092:.068,t===1?.046:.032,A)}}if(t)e2(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new dt(.161,.009,6,36),1578777,.122,0,0,0,ot/2),c.put(new dt(.183,.013,6,36),3486258,.138,0,0,0,ot/2),c.put(new dt(.202,.006,6,44),At,.152,0,0,0,ot/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Ks,.094,[.096,0,0],[.125,0,0],16),c.bar(At,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let b=y*ot/5;if(c.box(4472376,.124,.13*nn(b),.13*Et(b),.043,.134,.033,b),!!e){c.box(10062969,.147,.12*nn(b),.12*Et(b),.007,.111,.009,b),c.bar(Ks,.01,[.097,.121*nn(b+.29),.121*Et(b+.29)],[.102,.121*nn(b+.29),.121*Et(b+.29)],7);for(let E of[0,.5]){let A=b+E*ot/5;c.bar(14931911,.007,[.151,.196*nn(A),.196*Et(A)],[.164,.196*nn(A),.196*Et(A)],5)}}}if(c.put(new dt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,ot/2),e){l.put(new dt(.26,.006,4,36),6641740,.149,0,0,0,ot/2),l.put(new dt(.32,.005,4,36),5984840,.155,0,0,0,ot/2);for(let y=0;y<6;y++){let b=y*ot/3;c.bar(14538185,.011,[.126,.071*nn(b),.071*Et(b)],[.151,.071*nn(b),.071*Et(b)],6)}}}let _=Xr(a,l,Pp),w=h.finish(Ih),g=_.geometry;return _.geometry=Js([g,w.geometry]),g.dispose(),w.geometry.dispose(),Xr(a,c,_i),wh.set(o,a),a.clone()}function Ap(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,h=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],u;for(let[m,v,x,f,_,w]of h){let g=(S,R)=>[S*r,R,m],y=l?(m-.574)/1.153:-m-.753,b=(S,R)=>g(f+(v-f)*S,_+(x-_)*S+R),E=.27+.32*y,A=.11-.083*y,M=[g(f,_),b(E-A,.023),b(E,.028),b(E+.036,.033),b(.721,.033),g(v-.044,x+.008),g(v-.016,x-.006),g(v+.002,x-.033),g(v+.006,w+.036),g(v+.003,w),g(v-.036,w-.012),g(f-.015,w-.014)];if(u){let S=[s,et,o===2?Ve:16378313,s,s,s,s,Zt,Tt,et,Tt,et];for(let R=0;R<M.length;R++){let C=(R+1)%M.length;st(i,S[R],u[R],M[R],M[C],u[C])}e.bar(Ve,.011,u[9],M[9],6),e.bar(o===2?At:16444624,.005,u[7],M[7],5),(l||y<.87)&&e.bar(Ve,.007,u[4],M[4],6)}else st(i,Zt,...M);if(e.bar(At,.01,g(v-.006,w+.032),g(v+.012,w+.032),6),y>.16&&y<.94){let[S,R,C]=M[4];e.bar(Ks,.016,[S,R-.004,C],[S,R+.003,C],9),e.bar(At,.009,[S,R+.002,C],[S,R+.009,C],6)}u=M}if(st(i,s,...u),!l){st(i,Tt,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let p=1.754;st(i,et,[r*.462,1.209,p],[r*.77,1.253,p],[r*.961,1.231,p],[r*.922,1.092,p],[r*.682,1.029,p],[r*.46,1.107,p]),t.box(Tt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(m,v,x,f,_=.014,w=16720138)=>n.bar(w,_,[m*r,v,p+.01],[x*r,f,p+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let m=0;m<4;m++)d(.65+.054*m,1.106+.005*m,.69+.054*m,1.11+.005*m,.011);for(let m=0;m<9;m++)n.box(16756096,r*(.566+.038*m),1.171+.00355*m,p+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(Ve,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(Ve,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function Dp(i){if(Th.has(i))return Th.get(i).clone();let e=new bt,t=Pt(),n=Pt(),r=Pt(),s=Pt(),o=i===2?15857147:ea[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,h=a?-.38:-.44,u=a?.64:.55,p=a?.774:.752,d=jv(i,o);t.box(Tt,0,.56,-.127,1.13,.25,2.64),t.box(Ve,0,.424,-.12,.94,.04,2.74),t.box(Zt,0,.823,.14,1.39,.446,1.53),t.box(et,0,.965,-.713,1.32,.22,.39),t.box(Ks,0,.837,.985,.891,.498,.83),t.bar(Ve,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(Ve,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(Ve,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(Ve,0,.579,1.447,.53,.367,.43),t.box(Ks,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let y=g*p,b=g*c;Ap(r,n,t,s,g,o,i,a,!1),i!==2&&Ap(r,n,t,s,g,o,i,a,!0),st(r,9998985,[0,.391,-1.327],[g*.46,.409,-1.344],[g*.367,.619,-1.879],[0,.618,-1.901]),n.bar(At,.014,[g*.371,.618,-1.882],[0,.618,-1.908],8);for(let T=0;T<3;T++){let I=g*(.056+.112*T);n.bar(Ve,.014,[I,.597,-1.85],[I,.59,-1.871],6),n.bar(oa,.01,[I,.59,-1.87],[I,.582,-1.879],6),t.bar(Tt,.02,[I,.568,-1.785],[I,.506,-1.642],7)}for(let T=0;T<7;T++)n.box(7829881,g*(.021+T*.045),.798,-1.794,.008,.226,.008);st(r,Ve,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),st(r,Zt,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),st(r,8682608,[0,.478,1.811],[g*.243,.497,1.81],[g*.34,.588,1.828],[0,.591,1.836]);for(let T=0;T<3;T++){let I=g*(.047+T*.081);n.bar(Tt,.024,[I,.541,1.811],[I,.548,1.832],8),n.bar(14538690,.012,[I,.541,1.832],[I,.545,1.838],6)}n.bar(Ve,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar(Ve,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),t.box(Ks,g*.217,.601,1.85,.089,.097,.072),n.bar(At,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),t.put(new dt(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let T=0;T<3;T++)t.box(Tt,.111*g,.677+.021*T,1.809,.195,.012,.023);n.bar(Ve,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let T of[-.737,.737])n.bar(Ve,.031,[.802*g,.503,T],[.613*g,.527,T*1.103],8);t.bar(et,.045,[y*.77,.52,-.882],[y,.53,.869]),t.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),t.bar(et,.035,[y,1.09,-.957],[b,l,h]),t.bar(et,.033,[b,l,h],[b,l,u]),t.bar(et,.035,[b,l,u],[y,.78,.76]),t.bar(et,.032,[b,l,u],[y*.84,1.11,1.415]),t.bar(et,.026,[b,l,u],[-b,1.017,.582]),t.bar(et,.021,[y,1.017,-.76],[y,1.15,.602]),t.bar(et,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),st(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),st(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),st(r,et,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),st(r,Zt,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),Tp(e,d,y+g*.004,.876,-.029,1.129,.469,g*ot/2);for(let T=0;T<4;T++)n.bar(oa,.012,[y,.623,T*.335-.58],[y+g*.018,.623,T*.335-.58],6);let E=(T,I)=>{let U=c+(p-c)*I,L=h+(u-h)*T;return[U*g,l-.006-(l-1.071-T*.123)*I,L+(T*.732+(1-T)*-.915-L)*I]};for(let T=1;T<8;T++)t.bar(2500136,.01,E(T/8,0),E(T/8,1),5);for(let T=1;T<5;T++)t.bar(2434087,.011,E(0,T/5),E(1,T/5),5);t.bar(et,.025,[y,1.204,.713],[y*.896,l-.018,u]),t.bar(et,.032,[y,1.07,-.92],[y,1.084,-.756]),t.bar(et,.023,[y*.862,.869,1.152],[y,1.193,.591]),st(r,Zt,[y,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let T=0;T<4;T++)n.bar(Ve,.015,[g*(.776+T*.006),.919+T*.065,.638],[g*(.812+T*.021),.983+T*.065,.841],5);let A=a?.882:1.002;st(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,A+.036,-1.72],[0,A,-1.79]),st(r,o,[y*.85,1.152,-.898],[y*.91,A+.036,-1.72],[.594*g,A+.055,-1.709],[.595*g,1.17,-.911]),st(r,et,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,A+.033,-1.71],[0,A+.022,-1.8]),st(r,et,[y*.91,A+.036,-1.72],[0,A,-1.79],[0,A-.158,-1.783],[y*.91,A-.121,-1.741]),t.bar(et,.023,[0,1.103,-.909],[y,1.132,-.9]),st(r,Zt,[y*.845,1.152,-.898],[g,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),st(r,Zt,[y*.92,A+.036,-1.72],[g*.36,A,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]);let M=(T,I)=>[T*g,A+I,-1.855+.095*T];st(r,Tt,M(.368,-.046),M(.81,.069),M(.761,-.038),M(.484,-.154)),n.bar(Ve,.015,M(.368,-.046),M(.81,.069),7),t.box(Tt,.591*g,A-.043,-1.729,.39,.124,.113,0,.109*g,.27*g),n.bar(Ve,.018,[.396*g,A-.139,-1.825],[.793*g,A-.037,-1.786],9);for(let T=0;T<3;T++){let I=.555+T*.084;t.bar(6314326,.03,[g*I,A-.073+T*.022,-1.764],[g*I,A-.073+T*.022,-1.803+.009*T],10),s.bar(16774874,.019,[g*I,A-.072+T*.022,-1.803+.009*T],[g*I,A-.072+T*.022,-1.812+.009*T],9)}let S=Math.atan((1.113-A)/.896),R=(T,I,U)=>[g*T,1.112-(1.113-A)*I+U,-.896-.894*I];t.bar(Ve,.014,R(.572,.03,.042),R(.591,.936,.037),7);for(let T of[.13,.802])n.bar(At,.028,R(.498,T,.027),R(.498,T,.037),12),t.bar(Tt,.017,R(.498,T,.036),R(.498,T,.042),10);t.box(et,...R(.372,.456,.025),.184,.029,.319,-S);for(let T=0;T<5;T++)n.box(Ve,...R(.372,.323+.066*T,.048),.16,.012,.041,-S-.358);if(s.bar(fr,.011,M(.41,-.05),M(.758,.04),7),s.bar(fr,.009,M(.759,.04),M(.724,-.027),7),s.bar(fr,.009,M(.424,-.056),M(.489,-.124),7),st(r,et,R(.537,.1,.057),R(.554,.83,.055),R(.272,.96,.045)),st(r,fr,R(.497,.742,.057),R(.527,.794,.058),R(.281,.96,.047)),t.bar(Ve,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?fr:Ve,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?fr:Ve,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new dt(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let T=0;T<5;T++){let I=.425+.077*T;n.bar(Ve,.014,[g*I,A-.186+.027*T,-1.846],[g*(I+.05),A+.012+.026*T,-1.838],5)}i===3&&(st(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,A+.049,-1.71],[g*.033,A+.034,-1.791]),n.bar(At,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),t.bar(Tt,.021,[0,1.148,-.913],[p*g,1.148,-.913]),n.bar(Ve,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),t.bar(Tt,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),t.bar(et,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),t.box(Tt,y*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(oa,y*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),t.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),t.box(et,.365*g,1.131,.047,.42,.423,.311),t.put(new Gt(.166,16,12),g>0?Ve:Zt,.345*g,1.407,.031),t.put(new Gt(.168,16,3,0,ot*2,.89,.184),o,.345*g,1.407,.031),n.put(new Gt(.169,16,3,0,ot*2,1.87,.087),At,.345*g,1.407,.031),t.box(Zt,.345*g,1.329,-.088,.179,.067,.114,.14),n.put(new Gt(.17,16,5,-.16,ot+.32,1.12,.67),2699835,.345*g,1.407,.031,0,ot,0);for(let T of[-1,1])t.bar(T===1?o:Zt,.048,[g*.347+T*.16,1.274,.017],[g*.347+T*.137,1.141,-.382]);let C=new Dn([new dr(g*.321,.773,1.633),new dr(g*.539,.811,1.691),new dr(g*.62,1.16,1.412),new dr(g*.568,1.321,1.104)]);t.put(new lr(C,14,.017,5,!1),2632493,0,0,0);for(let T=0;T<3;T++){let I=C.getPoint(T*.27+.24),U=C.getTangent(T*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,I.clone().sub(U).toArray(),I.clone().add(U).toArray(),6)}t.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let T of[-.64,.59]){n.box(Ve,y+g*.008,.813,T,.032,.171,.073);for(let I of[.762,.867])n.bar(At,.011,[y,I,T],[y+.029*g,I,T],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*g,1.121,.568],14),t.bar(1645596,.043,[y+.016*g,1.121,.568],[y+.022*g,1.121,.568],12),n.box(8750212,y+.026*g,1.121,.568,.018,.013,.058);for(let T=0;T<6;T++){let I=T*.052;n.bar(T%2?11707281:7362629,.083,[g*(.336+I*.1),.87+I*.155,1.445+I],[g*(.338+I*.1),.873+I*.155,1.464+I],12)}for(let T=0;T<4;T++){let I=T*ot/2+.785;n.bar(15720647,.007,[g*.375+.078*nn(I),.931+.077*Et(I),1.856],[g*.377+.078*nn(I),.934+.077*Et(I),1.883],5)}n.bar(Ve,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(At,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let T of[-1,1]){let I=T*(a?1.37:1.327),U=I+T*.136,L=T<0?1.043:1.167;t.bar(et,.053,[g*.424,.666,I],[g*.538,L,U],8),n.bar(Ve,.036,[g*.53,L,U],[g*.675,L,U],9),n.bar(At,.022,[g*.676,L,U],[g*.703,L,U],6);for(let J of[-1,1])n.bar(Ve,.041,[g*.177,.462,I+.173*J],[g*.378,.685,I+.174*J],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let T of[.965,1.35])t.box(et,.558*g,T,1.114,.122,.04,.13);t.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),t.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),t.bar(et,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar(Ve,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(oa,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new dt(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),t.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let m=Pt();st(m,7574687,[-p,1.135,-.928],[p,1.135,-.928],[c,l-.027,h-.025],[-c,l-.027,h-.025]);let v=m.finish(new at({vertexColors:!0,side:ut,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=g=>{Qs(g,"3.8"),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(v),t.box(1514527,0,l-.092,h-.065,c*2,.098,.015,.666),t.bar(Tt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new dt(.156,.017,7,24),Ve,-.356,1.184,-.39,-.395),t.bar(Ve,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Zt,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])t.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),t.box(o,g*.259,.668,-1.877,.103,.037,.062),t.box(et,g*.259,.661,-1.902,.047,.022,.031);t.box(Tt,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box(Ve,0,.695+.052*g,-1.795,.671,.016,.022);t.bar(et,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(et,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(et,.035,[-c,l,h],[c,l,h]),t.bar(et,.032,[-c,l,u],[c,l,u]),t.bar(et,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(et,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new dt(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let y=0;y<8;y++){let b=y*ot/4;t.box(Ve,g*.245+.105*nn(b),1.365+.105*Et(b),.801,.131,.052,.023,0,0,b+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}t.box(Zt,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box(Ve,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)t.box(Tt,0,1.36+.051*g,.784+.005*g,.956,.018,.014);t.box(et,0,l-.115,.701,1.285,.102,.061);for(let g of[-1,1])t.bar(et,.026,[c*g,l,u],[.593*g,l-.106,.701]),n.bar(Ve,.016,[c*g,l,u],[.591*g,l-.233,.692]);t.box(Zt,0,l-.044,(u+.701)/2,1.238,.115,.712-u);for(let g=-8;g<=8;g++)n.box(Ve,.065*g,l-.043,.715,.049,.014,.026);if(i===2&&t.box(et,0,l-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,l-.11,.737,.214,.065,.021),s.box(16759393,.283*g,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,l-.121,.752,.042,.017,.009)}let x=Dh(o),f=a?.521:.239,_=a?1.51:1.659;x.rotation.set(f,0,ot/2),x.position.set(0,1.363,_),e.add(x);for(let g of[-1,1]){let y=i===0?14907172:i===2?15247927:o,b=(M,S,R)=>[M*g,1.363+S*nn(f)-R*Et(f),_+S*Et(f)+R*nn(f)],E=[g*.188,1.197,_-.464];for(let M of[b(.185,.118,-.422),b(.185,.168,-.352),b(.185,.168,.351),b(.185,.089,.414),b(.185,-.106,.415),[.185*g,.956,1.806]]){let[S,R,C]=E,[T,I,U]=M;n.box(y,S,(R+I)*.5,(C+U)*.5,.053,.012,Math.hypot(I-R,U-C)+.005,Math.atan2(R-I,U-C)),t.box(2631204,S+g*.013,(R+I)*.5,(C+U)*.5,.006,.014,Math.hypot(I-R,U-C)+.005,Math.atan2(R-I,U-C)),E=M}let A=b(.183,.183,.221);n.box(Ve,...A,.077,.028,.097,f);for(let M of[.179,.255])n.box(At,...b(.183,.208,M),.087,.015,.019,f);n.box(14140075,...b(.183,.215,.217),.036,.015,.057,f),n.bar(Ve,.026,[.277*g,1.151,_-.217],[.277*g,1.171,_+.221],8),n.bar(Ve,.022,[.277*g,1.171,_+.221],[g*.144,.942,1.791],8)}let w=Oc(512,214,(g,y,b)=>{g.fillStyle="#191c1c",g.fillRect(0,0,y,b),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+Ep[i],y/2,178,459);let E=g.createLinearGradient(0,37,0,b);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),g.fillStyle=E,g.fillRect(0,0,y,b),g.fillStyle="#dfab6c80";let A=191;for(let M=0;M<1985;M++)A=A*16807%2147483647,g.fillRect(A%y,b-(A%186)**2/187,1+M%4,2);for(let M of[17,y-17])for(let S of[17,b-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(M,S,8,0,2*ot),g.fill()});t.box(et,0,.853,1.787,.495,.223,.085),Tp(e,w,0,.857,1.834,.472,.197),t.box(Tt,0,l+.004,(h+u)/2,c*2+.055,.035,u-h+.14),t.box(o,0,l+.035,(h+u)/2,c*2+.033,.029,u-h+.148);for(let g of[-1,1]){let y=[g*(c+.016),l+.049,h-.074],b=[g*(c+.016),l+.049,u+.074],E=[g*(c+.045),l+.011,h-.068],A=[g*(c+.045),l+.011,u+.068];st(r,o,y,b,A,E),n.bar(Ve,.01,E,A,7);for(let M=0;M<4;M++){let S=h+M*(u-h)/3;n.bar(At,.01,[g*(c-.014),l+.049,S],[g*(c-.014),l+.055,S],6)}}for(let g of[-1,1])t.box(Zt,g*(c-.072),l+.051,(h+u)/2,.087,.009,u-h+.145),t.box(16181710,g*(c-.133),l+.051,(h+u)/2,.015,.006,u-h+.145),st(r,et,[g*.41,l+.053,.453],[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[g*.385,l+.054,-.341]),st(r,Ve,[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(Tt,g*.49,l-.141,.71,.262,.153,.044);t.box(Tt,0,l+.064,.161,.58,.083,.744),t.box(Tt,0,l+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box(Ve,0,l+.061+g*.023,.598,.506,.011,.023,.412);t.box(et,0,l+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar(Ve,.043,[g*.122,l+.124,.038],[g*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(At,.048,[g*.122,l+.124,y],[g*.122,l+.124,y+.031],8);t.bar(Tt,.033,[g*.122,l+.124,-.635],[g*.122,l+.124,-.641],8)}t.box(Tt,0,l-.042,h-.114,1.083,.123,.127),n.bar(Ve,.014,[-.557,l+.023,h-.176],[.557,l+.023,h-.176],8);for(let g=0;g<6;g++){let y=(g-2.5)*.176;n.box(Ve,y,l-.042,h-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,h-.188,.14,.071,.012);for(let b=-1;b<=1;b++)s.box(i===0?16770197:fr,y+b*.044,l-.042,h-.198,.033,.048,.011)}if(t.bar(Tt,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let b=0;b<4;b++){let E=(b-1.5)*.268;t.bar(Tt,.131,[E,l+.149,h+.048],[E,l+.149,h-.128],16),n.bar(fr,.129,[E,l+.149,h-.129],[E,l+.149,h-.148],16),s.bar(16772036,.108,[E,l+.149,h-.148],[E,l+.149,h-.157],16)}let g=Pt(),y=15199730;for(let b of[-1,1]){st(g,y,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.965,1.22,1.667],[b*.752,1.34,1.601],[b*.481,1.315,1.63]),st(g,12306386,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.811,1.38,.796],[b*.693,1.43,1.01],[b*.752,1.34,1.601]),st(g,y,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.823,1.147,.826],[b*.9,1.081,1.533],[b*.882,1.075,1.718]),st(g,At,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.763,1.022,1.65],[b*.524,1.047,1.691]),t.box(Tt,b*.699,1.216,1.748,.353,.115,.053,0,0,-b*.103),s.box(12000013,b*.699,1.216,1.778,.32,.062,.025,0,0,-b*.103);for(let E=-3;E<=3;E++){let A=.699+.043*E;s.box(16738120,b*A,1.216-.0044*E,1.795,.033,.037,.011,0,0,-b*.103)}for(let E of[1.078,1.337,1.587])n.bar(Ve,.012,[b*.937,1.196,E],[b*.991,1.196,E],6);g.bar(y,.035,[b*.476,1.16,1.787],[b*.33,.641,1.798],10),g.bar(y,.037,[b*.332,.628,1.811],[b*.493,.717,1.794],10),g.bar(y,.033,[b*.49,.714,1.793],[b*.78,1.112,1.717],10),g.bar(y,.028,[b*.684,l-.083,.71],[b*.541,1.297,1.561],10),g.bar(y,.034,[b*.692,l+.024,h],[b*.66,l+.036,u+.11],10),t.box(16757248,b*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])g.bar(y,.021,[b*.809,.561,E*.698],[b*.798,1.071,E*.718],8)}g.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),g.box(y,0,l+.018,.649,1.379,.061,.161),Xr(e,g,la)}if(i===4){for(let g of[-1,1])n.bar(Ve,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar(Ve,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),t.box(Zt,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Zt,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Xr(e,t,Ph),Xr(e,n,Rp),Xr(e,r,i===2?la:Ip),Xr(e,s,Bc),Th.set(i,e),e.clone()}var Eh=new Map;function t2(i,e){let t=i+(e?16777216:0);if(Eh.has(t))return Eh.get(t);let n=Pt(),r=Pt(),s=Pt(),o=Pt(),a=Pt(),l=[],c=e?144:72,h=9;for(let m=0;m<=c;m++){let v=m/c,x=v+.036*Et(v*ot)-.012*Et(2*ot*v),f=v*h*2*ot;l.push(new dr(.069*nn(f),.117+.737*x,.069*Et(f)))}let u=new Oe(i).multiplyScalar(1.47);n.put(new lr(new Dn(l),c,.0165,e?7:5,!1),u,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let m of[.075,.846])n.bar(2631722,.088,[0,m,0],[0,m+.047,0],10),n.bar(16768170,.089,[0,m+.015,0],[0,m+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let m of[.059,.274,.321])a.bar(3882049,.055,[0,m,0],[0,m+.019,0],10);a.bar(At,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let p=(m,v,x,f)=>a.bar(f,x,[.12,m,0],[.12,m+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),p(.038,.293,.038,u),p(.072,.036,.041,Zt),p(.131,.124,.0395,15984335),p(.173,.019,.041,At),p(.292,.034,.042,Zt),p(.331,.014,.031,At),p(.345,.021,.015,i),a.bar(At,.014,[0,.033,0],[.12,.033,0],8);for(let m of[-1,1])r.bar(8618627,.036,[0,0,m*.184],[0,1,0],7),r.bar(At,.039,[0,0,m*.184],[0,.135,m*.159],7),s.bar(10197134,.027,[0,0,m*.156],[0,1,0],7),s.bar(u,.034,[0,.72,m*.044],[0,.91,m*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let m=0;m<5;m++)r.bar(2630954,.069,[0,.515+m*.061,0],[0,.569+m*.061,0],8,.045);r.bar(At,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(Ve,.042,[0,.84,-.128],[0,.84,.128],8);for(let m of[-1,1])r.bar(At,.026,[0,.84,.115*m],[0,.975,.012*m],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(At,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(Ve,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let m of[-1,1])o.box(u,.036*m,.59,0,.004,.46,.036);for(let m of[-1,1])o.box(8815225,0,.502,.052*m,.093,.876,.014);for(let m of[.045,.944])o.bar(Ve,.064,[-.056,m,0],[.056,m,0],8);let d=[r.finish(_i),s.finish(_i),n.finish(Rh),a.finish(Rh),o.finish(Rp)];for(let m of d)m.castShadow=!0;return Eh.set(t,d),d}function n2(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let h=new mi(.282,.282,2.52,16).rotateX(ot/2).translate(c*t,n,r+1.11),u=new Float32Array(h.attributes.position.count).fill(c);return h.setAttribute("sideSign",new Qe(u,1)),h}),o=Js(s);for(let c of s)c.dispose();let a=new ft({transparent:!0,side:ei,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
   attribute float sideSign;
   varying vec4 jet;
   varying vec3 ray;
   void main(){
    float d=sideSign;
    jet=vec4(position-vec3(${t}*d,${n},${r}),d);
    vec4 mv=modelViewMatrix*vec4(position,1.);
    ray=mv.xyz*mat3(modelViewMatrix);
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform float time,thrust;
   varying vec4 jet;
   varying vec3 ray;
   const int STEPS=${i?16:8};
   void main(){
    vec3 dir=-normalize(ray);
    float a=dot(jet.xy,dir.xy),b=max(.00001,dot(dir.xy,dir.xy));
    float radial=(a+sqrt(max(0.,a*a+b*(.079524-dot(jet.xy,jet.xy)))))/b;
    float axial=dir.z>0.?(jet.z+.15)/max(.0001,dir.z):(2.37-jet.z)/max(.0001,-dir.z);
    float ds=min(axial,radial)/float(STEPS);
    float t=time*31.+jet.w*2.77;
    float len=thrust*(1.54+.109*sin(t)+.079*sin(t*1.79));
    vec3 light=vec3(0.);
    for(int i=0;i<STEPS;i++){
     vec3 p=jet.xyz-(float(i)+.5)*ds*dir;
     float u=p.z/len;
     float fade=smoothstep(-.025,.025,p.z)*(1.-smoothstep(.44,1.09,u));
     p.xy-=vec2(.043*jet.w,.026)*p.z;
     p.xy-=u*u*vec2(.027*sin(16.*p.z-t),.04*sin(13.*p.z-t*.84));
     float wave=.5+.5*sin(21.*p.z-t*.4);
     float r=length(p.xy);
     float width=.064+.033*smoothstep(.0,.26,u)+.018*wave-.066*clamp(u,0.,1.);
     float ratio=r/width;
     float cone=exp(-ratio*ratio*1.65)*fade;
     float core=exp(-ratio*ratio*4.)*fade*(1.-smoothstep(.04,.58,u));
     float bloom=exp(-r*r*51.)*fade*(1.-smoothstep(.13,.86,u));
     light+=vec3(.005,.063,1.)*(cone*1.6+.078*bloom)
           +vec3(.087,.82,1.)*cone*(.53+.42*wave)
           +vec3(2.85,2.8,2.)*core;
    }
    vec3 radiance=light*ds;
    float coverage=1.-exp(-radiance.b*13.);
    vec3 rgb=1.-exp(-radiance*vec3(3.7,4.3,13.));
    gl_FragColor=vec4(rgb+vec3(.019,.093,.47),coverage);
    #include <colorspace_fragment>
   }`}),l=new Ze(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function i2(){let e=new Float32Array(57),t=new Float32Array(19),n=new $e;n.setAttribute("position",new Qe(e,3).setUsage(wt)),n.setAttribute("phase",new Qe(t,1).setUsage(wt));let r=new ft({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
  uniform float pixelScale;attribute float phase;varying float age;
  void main(){
   age=phase;
   vec4 mv=modelViewMatrix*vec4(position,1.);
   gl_Position=projectionMatrix*mv;
   gl_PointSize=clamp(pixelScale*(.34+phase*1.13)/max(.2,-mv.z),1.,310.);
  }`,fragmentShader:`
  uniform float severity;varying float age;
  void main(){
   vec2 p=gl_PointCoord-.5;
   float noise=sin(26.*p.x+age*7.1)*sin(p.y*15.-age*6.);
   float d=length(p)+.017*noise;
   float alpha=(1.-smoothstep(.09,.49,d))*(1.-age)*severity*.61;
   if(alpha<.008)discard;
   vec3 col=mix(vec3(.023,.021,.019),vec3(.17,.16,.147),age);
   gl_FragColor=vec4(col,alpha);
   #include <colorspace_fragment>
  }`}),s=new Ir(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let h=Ne((38-l.hp)/32,0,1);if(a+=(h-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let u=0;u<19;u++){let p=t[u]=(o*1.12+u/19)%1,d=.39+Et(12.39*u)*(.021+p*.35);e[u*3]=d+Et(o*3)*p*.25,e[u*3+1]=1.08+p*(1.67+.48*Et(u*35.81)),e[u*3+2]=1.85+p*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var Lh=new at({vertexColors:!0,metalness:.4,roughness:.136,side:ut});Lh.onBeforeCompile=i=>Qs(i,".65");var r2=[Dp,vp,yp,_p],Ch=new Map;function s2(i,e){if(!i)return Dp(e);let t=i*5+e;if(!Ch.has(t)){let n=r2[i](e,{kit:Pt,metal:_i,paint:Ph,lacquer:Ip,nickel:la,rubber:Ih,bulb:Bc,glass:Lh,tire:Dh});Ch.set(t,n)}return Ch.get(t).clone()}function Lp(i,e=!1,t=null,n=0,r=!1){let s=Ec.includes(t)?t:Ec[np[n][i]];$v(e);let o=new bt,a=s2(n,i),l=[],c=[],h=.448,u=i===2?15857147:ea[i].color,p=n===3?Sh(i):i===1||i===3?1.37:1.327;o.add(a);let d=ap(a,n,i,Pt,Lh,Bc);for(let M of[-1,1]){for(let I of[-p,p]){let U=Dh(u,e,n,i),L=t2(s,e),[J,W,re,he,k]=L.slice(0,I<0?4:5).map(G=>G.clone());he.scale.x=M,U.position.set(M*.93,h,I),U.rotation.y=M<0?ot:0,U.name=(I<0?"front":"rear")+(M<0?"-left":"-right"),re.name=U.name+"-spring",l.push({w:U,d:M,z:I,lower:J,upper:W,spring:re,sleeve:he,blade:k}),o.add(U,J,W,re,he),k&&o.add(k)}let S=Pt();S.box(6579558,0,0,0,.082,.137,1.199),S.box(11247245,.046*M,-.066,0,.048,.033,1.187);for(let I of[-1,1])for(let U of[.16,.35,.547])S.bar(At,.012,[.053*M,.048,I*U],[.071*M,.048,I*U],6);for(let I=-1;I<=1;I++)S.box(Ve,.035*M,0,I*.508,.054,.139,.086);S.box(n?s:u,.051*M,0,0,.027,.037,.85);let R=S.finish(Kv),C=Pt();R.castShadow=!0;for(let I of[-1,1])C.bar(oa,.027,[0,0,.38*I],[M,0,.38*I]);let T=C.finish(_i);R.position.set(M*.791,.633,0),T.position.set(M*.544,.635,0),T.scale.x=.25,c.push({head:R,shaft:T,d:M}),a.add(R,T)}let m=r?{update(){},dispose(){}}:pp(o,a,n,Pt,Ph),v=n2(e,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let x=i2();o.add(x.points);let f=i===1||i===3?1.697:i===2?1.894:1.783,_=Pt();for(let M of[-1,1])_.bar(16777215,.014,[M*.719,.629,1.59],[M*.719,1.202,1.55]),_.bar(16777215,.018,[M*.738,1.245,.709],[M*.671,f-.038,.605]),_.box(16777215,.859*M,.62,0,.011,.025,1.002);_.box(16777215,0,f-.028,.728,1.305,.033,.016);let w=_.finish(new St({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Sn}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let g=Sp(a,l,h),y=0,b=!1,E=1.8,A=0;return{group:o,tires:l,dispose(){for(let{head:M,shaft:S}of c)M.geometry.dispose(),S.geometry.dispose();m.dispose();for(let M of[v,x.points,w])M.geometry.dispose(),M.material.dispose();o.clear()},update(M,S){o.position.set(M.x,M.y,-M.s),o.rotation.set(M.pitch,-M.yaw,M.roll,"YXZ"),y+=S,M.shield>1&&!M.out&&(b=!0),(!M.shield||M.out)&&(b=!1),M.ram>A+.01&&(E=M.fury?.72:1.8),A=M.ram,w.visible=!!(b||M.fury||M.hit>.28)&&!M.out,w.visible&&(w.material.color.setHex(M.hit>.28?16751927:M.fury&&(!b||Et(y*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*Et(y*9.5)),d(M.hp,y,M.v),x.update(M,S),g(M,S);for(let{head:R,shaft:C,d:T}of c){let I=M.dir===T&&M.ram>E-.46?2.6*Et((E-M.ram)*6.82):0;R.position.x=T*(.791+I),C.scale.x=.251+I}if(v.visible=!!M.boost&&!M.out,v.visible){let R=v.material.uniforms;R.time.value=y,R.thrust.value=.86+.26*Ne(M.v/78,0,1)+(M.nitro>0?.12:0)}m.update(M,S)}}}var{sin:pr,cos:qr,PI:Uh,max:F3,min:o2}=Math,zc=2*Uh;function a2(i){let e=Pt(),t=2499110,n=16747275,r=9865850;e.put(new Gt(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new dt(.198,.023,6,16),n,0,a*.155,0,Uh/2);for(let l=0;l<10;l++){let c=l*zc/10;e.box(l%2?n:13127692,.235*pr(c),.069*a,.235*qr(c),.126,.113,.039,0,c,0)}}e.put(new dt(.248,.012,6,16),16771968,0,0,0,Uh/2);let s=new at({vertexColors:!0,roughness:.36,metalness:.32}),o=new jt(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(wt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function l2(i){let e=new Hn().copy(new It(2,2)),t=2600,n=p=>{let d=new Qt(new Float32Array(t*4),4);return d.setUsage(wt),e.setAttribute(p,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new ft({transparent:!0,depthWrite:!1,side:ut,vertexShader:`
   attribute vec4 startRad,endAlpha,tint;
   varying vec2 coord;
   varying vec4 colorBand;
   void main(){
    vec3 a=(viewMatrix*vec4(startRad.xyz,1.)).xyz;
    vec3 b=(viewMatrix*vec4(endAlpha.xyz,1.)).xyz;
    vec3 axis=b-a;
    float lengthAB=max(.0001,length(axis));
    axis/=lengthAB;
    vec3 mid=.5*(a+b);
    vec3 lateral=cross(mid,axis);
    lateral/=max(.00001,length(lateral));
    float w=startRad.w;
    vec3 p=mid+axis*position.x*(lengthAB*.5+w*.33)+lateral*position.y*w;
    colorBand=vec4(tint.rgb,endAlpha.a*smoothstep(.38,1.46,-p.z));
    coord=vec2(position.x,position.y);
    gl_Position=projectionMatrix*vec4(p,1.);
   }`,fragmentShader:`
   varying vec2 coord;
   varying vec4 colorBand;
   void main(){
    float r=abs(coord.y);
    float core=1.-smoothstep(.045,.19,r);
    float fall=pow(1.-min(r,1.),2.);
    float alpha=colorBand.a*min(1.,1.98*fall)*(1.-smoothstep(.83,1.,abs(coord.x)));
    gl_FragColor=vec4(mix(colorBand.rgb,vec3(1.,.95,.94),core*.86),alpha);
    #include <colorspace_fragment>
   }`}),l=new Ze(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function h(p,d,m,v,x,f,_,w,g){c>=t||w<.01||(r.setXYZW(c,p,d,m,_),s.setXYZW(c,v,x,f,w),o.setXYZW(c++,g.r,g.g,g.b,1))}function u(){if(l.visible=c>0,e.instanceCount=c,c)for(let p of[r,s,o])p.clearUpdateRanges(),p.addUpdateRange(0,c*4),p.needsUpdate=!0;c=0}return{segment:h,flush:u}}function Up(i){let e=a2(i),t=new gt,{segment:n,flush:r}=l2(i),s=new Oe(16738568),o=new Oe(16760103),a=new Oe(8659455),l=new Oe(11953663);function c(m,v){let x=m.tx-m.ox,f=m.ty-m.oy,_=m.ts-m.os,w=m.ox+v*x,g=m.oy+v*f+20*v*(1-v),y=-m.os-v*_;t.position.set(w,g,y),t.rotation.set(13*v,7*v+m.i,9*v),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let b=w,E=g,A=y;for(let S=1;S<=15;S++){let R=v-S*.009;if(R<0)break;let C=m.ox+R*x,T=m.oy+R*f+20*R*(1-R),I=-m.os-R*_;if(n(b,E,A,C,T,I,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let U=R*54+m.i;n(C,T,I,C+pr(U)*.2,T+.22*qr(U),I+.27,.048,1-S/16,o)}b=C,E=T,A=I}let M=1.24+2*(1-v);for(let S=0;S<=36;S++){let R=zc*(S/36+v*.19),C=m.tx+M*pr(R),T=-m.ts+M*qr(R),I=Me(C,-T)+.13;S%9>0&&n(b,E,A,C,I,T,.12,.66+.24*pr(v*35),s),b=C,E=I,A=T}}function h(m,v){let x=25*(1-(1-v)**2),f=1-v*v,_,w,g;for(let y=0;y<=88;y++){let b=zc*y/88,E=m.ox+x*pr(b),A=-m.os+x*qr(b),M=Me(E,-A)+.43+.21*qr(23*b+v*39)+.12*pr(33*b-v*27);y&&(n(_,w,g,E,M,A,.44,f,a),n(_,w+.18,g,E,M+.18,A,1.79,f*.21,l)),_=E,w=M,g=A}}function u(m,v,x){let f=Math.floor(v*21)+m.i*107;for(let _=0;_<3;_++){let w,g,y;for(let b=0;b<=10;b++){let E=f*19+b*9+_*8,A=1.37+.21*qr(E*5.54),M=b/10*2.74+_*zc/3+f,S=m.x+pr(M)*A,R=-m.s+qr(M)*A*1.46,C=m.y+1.27+.69*pr(E*4.31);b&&n(w,g,y,S,C,R,.116,x,_===2?l:a),w=S,g=C,y=R}}}function p(){e.visible=!1,e.count=0,r()}function d(m,v,x){e.count=0;for(let f of m.list){if(f.jam>0&&!f.out&&!f.reboot&&u(f,m.t,o2(1,f.jam*4)),!f.used)continue;let _=m.t-f.useT;_>=0&&_<.8&&(f.used===1&&e.count<10&&c(f,Ne(_/.8,0,1)),f.used===2&&_<.6&&h(f,_/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return p(),{update:d,reset:p}}var{sin:ua,cos:Fh,max:Fp,min:c2,exp:u2}=Math;function h2(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let h=0;h<6;h++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+Fp(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*ua(c),.55*Fh(c)-.36+l,a+(o===12?ua(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,h,u]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,h),s(o+1,l,h),s(o+1,a,c),u)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],h=.58+.35*ua(a*.92);e.push(...l,0,-.06*s,0,...c);for(let u=0;u<3;u++)t.push(h,h,h);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new $e;return r.setAttribute("position",new He(e,3)),r.setAttribute("color",new He(t,3)),r.computeVertexNormals(),r}function Np(i){let e=new at({vertexColors:!0,side:ut,metalness:.65,roughness:.38}),t=[1,2,10,14].map((p,d)=>{let m=new jt(h2(d),e,p*6);m.instanceMatrix.setUsage(wt),m.frustumCulled=!1,m.visible=!1,m.castShadow=d<2,i.add(m);let v=Array.from({length:m.count},()=>({life:0,axis:new B,quat:new Bt,color:new Oe}));return{mesh:m,pool:v,count:p,kind:d}}),n=new Bt,r=new B(0,1,0),s=new B,o=new B,a=new gt,l=0;function c(){l=0;for(let{mesh:p,pool:d}of t){p.visible=!1,p.count=0;for(let m of d)m.life=0}}function h(p,d,m,v,x,f,_){let w=_|0,g=0,y=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,b=l++%6,E=y()*6.28;for(let{kind:A,count:M,pool:S}of t)for(let R=0;R<M;R++){let C=S[b*M+R],T=A<2,I=E+g++*2.4+y()*.35,U=(T?7+4*y():6+17*y())*x;C.x=p+Fh(I)*.82*x,C.z=m+ua(I)*.82*x,C.y=d+y()*.57,C.dx=U*Fh(I),C.dz=U*ua(I)-v*(T?.58:.2+.57*y()),C.dy=(T?7.5+y()*5:1.6+y()*17)*x,C.span=x*(A===0?1:A===1?.79+.38*y():A===2?.24+.28*y():.072+.17*y()),C.drag=T?.49:.87+y()*.68,C.spin=T?6+y()*6:10+24*y(),C.quat.setFromAxisAngle(r,I),C.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),C.age=0,C.life=(T?5:3)+y()*1.2,C.rest=!1,C.color.setHex(A===0?6511958:g%3===0?f:[3552313,6445651,10065554,2498332][R%4])}}function u(p){for(let{kind:d,mesh:m,pool:v}of t){let x=0;for(let f of v){if(!f.life||(f.age+=p)>=f.life)continue;if(!f.rest&&p>0){let w=u2(-f.drag*p),g=(1-w)/f.drag;f.x+=f.dx*g,f.z+=f.dz*g,f.y+=f.dy*g-4.905*p*p,f.dx*=w,f.dz*=w,f.dy=f.dy*w-9.81*p,f.quat.premultiply(n.setFromAxisAngle(f.axis,f.spin*p));let y=Me(f.x,-f.z);if(f.y<y+.61*f.span){s.set(Me(f.x-.5,-f.z)-Me(f.x+.5,-f.z),1,Me(f.x,-f.z+.5)-Me(f.x,-f.z-.5)).normalize(),o.copy(r).applyQuaternion(f.quat);let b=s.dot(o),E=d===1?.205:d===0?.049:.069,A=y+f.span*(E+.38*Math.sqrt(Fp(0,1-b*b)));if(f.y<=A){f.y=A;let M=f.dx*s.x+f.dy*s.y+f.dz*s.z;M<0&&(f.dx=(f.dx-1.39*M*s.x)*.56,f.dz=(f.dz-1.39*M*s.z)*.56,f.dy=(f.dy-1.39*M*s.y)*.65,f.spin*=-.52,M>-1.55&&(b<0&&o.negate(),f.quat.premultiply(n.setFromUnitVectors(o,s)),f.y=y+f.span*E,f.rest=!0))}}}let _=f.span*c2(1,3*(f.life-f.age));a.position.set(f.x,f.y,f.z),a.scale.setScalar(_),a.quaternion.copy(f.quat),a.updateMatrix(),m.setMatrixAt(x,a.matrix),m.setColorAt(x++,f.color)}m.count=x,m.visible=x>0,x&&(m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=!0)}}return{burst:h,update:u,reset:c}}var{sin:Xi,cos:qi,exp:Nh,min:mr,max:ha,PI:Bh}=Math;function f2(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let h=c%512*o/512,u=Math.floor(c/512)*o/512,p=h|0,d=u|0,m=(p+1)%o,v=(d+1)%o;h-=p,u-=d,h=h*h*(3-2*h),u=u*u*(3-2*u),e[c]+=a*((1-u)*((1-h)*l[o*d+p]+h*l[o*d+m])+u*((1-h)*l[o*v+p]+h*l[o*v+m]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=mr(255,e[o]*255),t[4*o+1]=mr(255,ha(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=mr(255,ha(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=mr(255,ha(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new Pn(t,512,512);return s.wrapS=s.wrapT=vn,s.generateMipmaps=!0,s.magFilter=Vt,s.minFilter=on,s.needsUpdate=!0,s}function d2(i){let t=new Hn().copy(new It(2,2)),n=new Qt(new Float32Array(640*4),4).setUsage(wt),r=new Qt(new Float32Array(640*4),4).setUsage(wt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new ft({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 place,state;
   varying vec4 attr;
   varying vec2 q;
   varying vec2 rotation;
   void main(){
    vec4 p=viewMatrix*vec4(place.xyz,1.);
    attr=state;
    float haze=step(3.5,state.x);
    float nearFade=mix(1.15+.53*place.w,3.6,haze);
    attr.w*=smoothstep(nearFade,nearFade+2.65+2.9*haze,-p.z)*(1.-smoothstep(125.,238.,-p.z));
    if(attr.w<.004){gl_Position=vec4(2.,2.,2.,1.);return;}
    float angle=state.z*71.+state.y*(fract(state.z*27.)-.5)*.78;
    rotation=vec2(cos(angle),sin(angle));
    q=position.xy;
    p.xy+=q*place.w*vec2(1.,state.x<-.5?.53:1.);
    gl_Position=projectionMatrix*p;
   }`,fragmentShader:`
   uniform sampler2D cloud;
   varying vec4 attr;
   varying vec2 q;
   varying vec2 rotation;
   void main(){
    float r2=dot(q,q);
    if(r2>1.)discard;
    float age=attr.y,seed=attr.z,heat=attr.x;
    if(heat>2.&&heat<3.5){
     float glow=(1.-smoothstep(.4,1.,r2))*exp(-4.8*r2);
     gl_FragColor=vec4(1.,.47+.51*glow,.12+.71*glow,attr.w*glow);
    }else{
     mat2 spin=mat2(rotation,vec2(-rotation.y,rotation.x));
     // Bulging cap with finer eddies at its edges. Use the same
     // density field to carry incandescence, soot and the sunlit rim.
     vec2 pos=q*(.29+.068*r2)-vec2(0.,age*.046);
     vec2 uv=spin*pos+seed;
     vec4 warp=texture2D(cloud,uv*.68+vec2(.04,-.041)*age);
     vec2 roll=(warp.ra-.5)*vec2(.22,.071);
     vec2 flow=uv+roll+vec2(.046,.027)*age;
     vec4 shape=texture2D(cloud,flow);
     vec4 fine=texture2D(cloud,uv*3.43+roll*1.4-vec2(.034,.08)*age);
     float f=shape.r-.5+.54*(warp.r-.5)+.36*(fine.r-.5)+.078*(fine.a-.5);
     float depth=.604-r2+f*1.22;
     float alpha=smoothstep(-.155,.177,depth)*(1.-smoothstep(.66,1.,r2))*attr.w;
     if(alpha<.004)discard;
     vec2 sun=vec2(.49,.87);
     vec2 dir=spin*sun;
     float lit=texture2D(cloud,flow+dir*.037).r;
     float light=clamp(.41+.41*dot(q,sun)+1.04*(shape.r-lit)
       +dot(dir,.39*(shape.gb-.5)+.21*(fine.gb-.5))+.12*(warp.a-.5),0.,1.);
     vec3 color;
     if(heat<0.){
      color=mix(vec3(.205,.084,.032),vec3(.97,.617,.298),light);
      alpha*=smoothstep(-.1,.68,depth);
     }else if(heat>3.5){
      color=mix(vec3(.009,.011,.014),vec3(.25,.244,.224),light*light);
      color+=vec3(.115,.098,.083)*smoothstep(.4,.83,r2)*light;
     }else{
      // Dense carbon casts deep shadows. At the boundary the thinner
      // folds catch the sun and the last light from the burning interior.
      float rim=(1.-smoothstep(.0,.4,depth))*light;
      color=vec3(.005,.004,.004)+vec3(.168,.139,.119)*light*light
        +vec3(.24,.177,.122)*rim*rim;
      float grit=texture2D(cloud,uv*8.3+roll*2.1+shape.ra*.15+age*.086).r-.5;
      float fuel=heat*(.94-.46*r2-.23*q.y)+.79*f+.27*(shape.a-.5)+.28*grit;
      float t=clamp(fuel,0.,1.1)*smoothstep(0.,.23,heat);
      color+=vec3(.51,.064,.005)*heat*heat*(1.-light*.38);
      color=mix(color,vec3(.85,.047,.001),smoothstep(.075,.39,t));
      color=mix(color,vec3(1.12,.323,.006),smoothstep(.32,.59,t));
      color=mix(color,vec3(1.31,.788,.14),smoothstep(.53,.81,t));
      color=mix(color,vec3(1.45,1.16,.8),smoothstep(.73,.98,t));
     }
     gl_FragColor=vec4(color,alpha);
    }
    #include <colorspace_fragment>
   }`});return{mesh:new Ze(t,s),position:n,data:r,capacity:640}}function p2(){let e=new Hn().copy(new It(1,1)),t=new Qt(new Float32Array(1500*4),4).setUsage(wt),n=new Qt(new Float32Array(1500*4),4).setUsage(wt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new ft({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Sn,vertexShader:`
   attribute vec4 start,velocity;
   uniform float clock;
   varying vec2 v;
   varying float fade;
   void main(){
    float t=clock-start.w;
    float u=t/velocity.w;
    if(u>=1.||t<0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float ember=step(1.31,velocity.w);
    float slow=exp(-2.17*t);
    vec3 p=start.xyz+velocity.xyz*(1.-slow)/2.17;
    p.y-=4.905*t*t;
    p+=ember*vec3(.68*t*t+.23*sin(velocity.x+7.*t),4.905*t*t+1.05*t,.22*sin(velocity.z+6.*t));
    vec4 m=viewMatrix*vec4(p,1.);
    vec3 d=mat3(viewMatrix)*(velocity.xyz*slow-vec3(0.,9.81*t,0.));
    vec2 vel=d.xy+d.z*m.xy/max(.1,-m.z);
    vec2 norm=normalize(vel+vec2(.00001));
    float width=clamp(-m.z*.0032,.028,.088);
    m.xy+=norm*position.y*(width+mix(.033,.002,ember)*length(vel))+vec2(norm.y,-norm.x)*position.x*width;
    gl_Position=projectionMatrix*m;
    v=uv;fade=(1.-u*u)*smoothstep(1.,2.6,-m.z)*(1.-ember*.43*(.5+.5*sin(22.*t+velocity.z)));
   }`,fragmentShader:`
   varying vec2 v;varying float fade;
   void main(){
    float a=fade*(1.-smoothstep(.04,.5,abs(v.x-.5)))*smoothstep(0.,.75,v.y);
    gl_FragColor=vec4(1.,.26+.47*v.y,.075*v.y,a);
    #include <colorspace_fragment>
   }`});return{mesh:new Ze(e,s),capacity:1500,start:t,velocity:n,clock:r}}function Bp(i){let e=f2(),t=d2(e),n=p2(),r=t.mesh,s=n.mesh,o=Np(i),a=new jt(new It(1,1).rotateX(-Bh/2),new ft({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
   varying vec2 q;varying vec3 tint;
   void main(){
    q=uv-.5;tint=instanceColor;
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform sampler2D cloud;
   varying vec2 q;varying vec3 tint;
   void main(){
    float d=length(q),n=texture2D(cloud,q).r;
    float a=1.-smoothstep(.0,.49,d);
    float f=1.-smoothstep(.025,.27,d+n*.065);
    float glow=tint.r*a;
    gl_FragColor=vec4(mix(vec3(.027,.015,.011),vec3(1.,.32,.015),tint.r),max(glow,f*.87)*tint.g);
    #include <colorspace_fragment>
   }`}),16),l=[a,r,s];for(let M of l)M.frustumCulled=!1,i.add(M);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=M=>Array.from({length:M},()=>({life:0})),h=c(t.capacity),u=c(16),p=[],d=new Oe,m=new rt,v=0,x=0,f=0,_=0,w=0,g=!1,y=0;function b(){o.reset(),v=x=f=_=w=y=0,g=!1;for(let M of[h,u])for(let S of M)S.life=0;for(let M of l)M.visible=!1}b();function E(M,S,R,C=0,T="wreck",I=1,U=6645609){let L=-R,J=T==="wreck",W=J||T==="drum",re=T==="sand",he=T==="crash",k=J?1:W?.66:he?.51:.21,G=I*93211+M*91+R*357|0,X=()=>((G=Math.imul(G,1664525)+1013904223|0)>>>0)/4294967296,se=mr(72,ha(0,C));function ne(V,z,ie,q,$,de,ae,F,Ce,be=0,Te=0){let ye=h[Ce===4?480+w++%160:x++%480];ye.x=V,ye.y=z,ye.z=ie,ye.dx=q,ye.dy=$,ye.dz=de,ye.r=ae,ye.life=F,ye.jet=Te,ye.heat=Ce,ye.t=v+be,ye.seed=X()}if(T==="smoke"){for(let V=0;V<16;V++){let z=V*2.4,ie=V<5?.32:1.53,q=V<8?0:(V-7)*.155;ne(M+qi(z)*ie,S+X()*1.52,L+Xi(z)*ie,qi(z)*5.3,.26+X()*.44,Xi(z)*4,2.25+X()*.83,4-q,4,q)}return}if(W){let V=Me(M,R),z=u[_++%u.length];z.x=M,z.y=V+.047,z.z=L,z.t=v,z.life=10,z.size=k*13,z.dx=Me(M+.5,R)-Me(M-.5,R),z.dz=Me(M,R-.5)-Me(M,R+.5),o.burst(M,S,L,se,k,U,I);for(let ie=0;ie<17;ie++){let q=ie*2*Bh/17,$=k*(18+X()*13);ne(M,V+.3,L,qi(q)*$,X()*1.69,Xi(q)*$,1.62+X()*1.59,1.24+X()*.74,-1)}for(let ie=0;ie<19;ie++){let q=ie*2.4,$=ie>6,de=k*($?.68:.28),ae=2.2+X()*5,F=($?6:2)+X()*4;ne(M+qi(q)*de,S+X()*.37,L+Xi(q)*de,qi(q)*F*k,ae,Xi(q)*F*k-se*.26,k*(1.83+1.36*X()),3.2+X()*1.84,($?.99:1.51)+X()*.54-.084*ae,X()*.131)}for(let ie=0;ie<(J?9:5);ie++){let q=ie*2.4,$=k*(13+X()*16),de=7+X()*15;for(let ae=0;ae<9;ae++){let F=.5+ae*.069,Ce=$*F;ne(M,S,L,qi(q)*Ce,de*F,Xi(q)*Ce-se*.32,k*(1.12-.085*ae+X()*.19),.81+X()*.96,.18+X()*.63,.018+X()*.016,1)}}for(let ie=0;ie<13;ie++){let q=ie*2.4;ne(M+qi(q)*k,V+.27,L+Xi(q)*k,qi(q)*3,1.97+X()*2,Xi(q)*3-1,k*(.87+.77*X()),2.2,.88+.49*X(),.125*ie)}ne(M,S,L,0,1,-se*.28,8.9*k,.36,3)}else{for(let V=0;V<(he?4:2);V++)ne(M,S,L,(X()-.5)*6,1+X()*2,(X()-.5)*6-se*.28,k*(1.9+X()),.38+X()*.34,re?-.1:he?.43:.19);re||ne(M,S,L,0,0,-se*.54,he?1.6:.77,.104,3)}for(let V=0;V<(W?176:he?40:re?0:10);V++){let z=X()*2*Bh,ie=(W?9:3)+X()*(W?29:13),q=f++%n.capacity;n.start.setXYZW(q,M,S,L,v);let $=W&&V%4===0;n.velocity.setXYZW(q,qi(z)*ie*($?.31:1),(X()-.13)*($?10:W?24:10),(Xi(z)*ie-se*.44)*($?.31:1),$?1.5+X()*1.4:(W?.37:.14)+X()*(W?.93:.27)),g=!0,y=ha(y,v+(W?2.91:.42))}}function A(M,S){v+=M,n.clock.value=v;let R=S.position;p.length=0;for(let T of h){let I=v-T.t;if(!T.life||I<0||I>=T.life)continue;let U=(1-Nh(-3.6*I))*.278;T.px=T.x+T.dx*U+I*I*(T.heat===4?.047:.42),T.pz=T.z+T.dz*U,T.py=T.y+T.dy*(T.heat<0||T.jet?U:I*.71+.29*U),T.jet&&(T.py+=.51*I-.24*I*I),T.distance=(R.x-T.px)**2+(R.y-T.py)**2+(R.z-T.pz)**2,p.push(T)}p.sort((T,I)=>I.distance-T.distance);let C=0;for(let T of p){let I=v-T.t,U=I/T.life,L=T.heat===3,J=T.r*(L?.82+U:.21+.66*(1-Nh(-12*I))+.54*U),W=L?(1-U)**2:T.heat===4?.86*(1-U**6):.96*(1-U*U)*(T.heat<0?.79:1),re=T.heat>=3||T.heat<0?T.heat:T.heat*(1-mr(1,I*(T.jet?1.71:.827)))**1.15;t.position.setXYZW(C,T.px,T.py,T.pz,J),t.data.setXYZW(C++,re,I,T.seed,W)}r.geometry.instanceCount=C,r.visible=C>0,C&&(t.position.needsUpdate=t.data.needsUpdate=!0),g&&(s.geometry.instanceCount=mr(n.capacity,f),n.velocity.needsUpdate=n.start.needsUpdate=!0,g=!1),s.visible=v<y,C=0,o.update(M);for(let T of u){let I=v-T.t;if(!T.life||I>=T.life)continue;let U=T.size;m.set(U,0,0,T.x,U*T.dx,1,U*T.dz,T.y,0,0,U,T.z,0,0,0,1),a.setMatrixAt(C,m),a.setColorAt(C++,d.setRGB(Nh(-I*3.4),mr(1,T.life-I),0))}a.count=C,a.visible=C>0,C&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:b,burst:E,update:A}}var pn=B,da=1/120,js=2567477,qn=1053206,eo=1841945,kc=12039341,Yr=5264481,bi=16737552,Oh=16772038,m2=332580,kp=[];function Vh(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new Oe(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new Qe(a,3)),kp.push(s)}function Ot(i,e,t,n,r,s,o){Vh(new Gt(1,12,8).scale(r,s,o),i,e,t,n)}function Mi(i,e,t,n,r,s,o,a=0){Vh(new Kt(r,s,o).rotateZ(a),i,e,t,n)}function Jt(i,e,t,n,r,s=1,o=1){Vh(new mi(t,n,r,12).scale(s,1,o),i,0,e,0)}function to(){return Js(kp.splice(0))}function g2(){Jt(js,.05,.221,.162,.48,1,.755),Ot(js,0,.211,0,.223,.139,.158),Ot(qn,0,-.185,0,.192,.146,.139),Jt(eo,-.11,.187,.194,.088,1,.78),Jt(Yr,.276,.186,.219,.083,1,.75),Jt(qn,.343,.116,.154,.105,1,.94),Mi(eo,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Mi(Yr,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Ot(bi,.202*o,.256,.006,.114,.101,.127),Ot(qn,.208*o,.231,.012,.114,.085,.128),Mi(bi,o*.105,.1,-.147,.056,.41,.031,-o*.257),Mi(bi,o*.102,.117,.151,.053,.396,.036,-o*.275),Mi(kc,o*.106,.067,-.17,.072,.055,.014),Mi(kc,o*.145,.26,.168,.044,.038,.011),Mi(qn,o*.169,-.131,0,.065,.12,.158);Mi(kc,0,-.107,-.145,.083,.075,.025);let i=to();Ot(Oh,0,.005,0,.156,.173,.17),Ot(qn,0,-.112,0,.131,.056,.148),Ot(bi,0,-.081,-.046,.156,.07,.167),Ot(m2,0,.012,-.066,.164,.088,.147),Ot(4093333,0,.048,-.109,.138,.018,.101),Ot(qn,0,.064,-.056,.171,.028,.163),Mi(qn,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Ot(qn,o*.151,.008,-.035,.025,.044,.041),Ot(kc,o*.164,.008,-.035,.018,.025,.023),Ot(bi,o*.069,.011,.071,.043,.16,.094);let e=to();Jt(js,0,.093,.074,.304),Jt(bi,.082,.099,.096,.095),Jt(Oh,.02,.089,.087,.021),Ot(eo,0,-.15,0,.087,.086,.085);let t=to();Jt(js,0,.081,.058,.294),Jt(Yr,.038,.086,.076,.149),Jt(bi,-.063,.076,.073,.038),Jt(qn,-.105,.069,.071,.05),Ot(qn,0,-.196,0,.071,.096,.067),Ot(bi,0,-.178,.036,.063,.066,.036),Ot(qn,0,-.197,-.053,.05,.049,.039);let n=to();Jt(js,0,.119,.092,.43,1,1.055),Jt(Yr,.038,.12,.109,.143),Jt(bi,-.063,.108,.105,.031),Ot(eo,0,-.206,0,.1,.108,.106),Ot(Yr,0,-.203,-.067,.096,.107,.065);let r=to();Jt(js,0,.093,.065,.42),Jt(eo,-.061,.096,.071,.302),Jt(Oh,.081,.101,.099,.029),Jt(bi,.042,.099,.098,.035);for(let o of[-.02,-.092])Jt(Yr,o,.092,.088,.023);Ot(eo,0,-.215,-.053,.087,.082,.155),Mi(qn,0,-.265,-.053,.157,.046,.284),Ot(Yr,0,-.211,-.152,.082,.054,.069);let s=to();return[i,e,t,n,r,s,t,n,r,s]}var Zi=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],Vp=[];function Fn(i,e,t,n=t){Vp.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)Fn(i,e,new pn(...Zi[i]).distanceTo(new pn(...Zi[e])));for(let i=0;i<2;i++){Fn(i,4,.312,.325),Fn(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new pn(s,o,a).setLength(l).add(new pn(...Zi[r]));Fn(r,Zi.length,l),Zi.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),Fn(i,t+1,.235,.586),Fn(i+2,t+3,.33,.849),Fn(1-i,t,.398,.751),Fn(i,t+2,.537,.918),Fn(3-i,t+2,.36,.687),Fn(4,t+1,.219,2),Fn(4,t,.218,2)}Fn(7,11,.211,1.19);Fn(8,12,.196,1.91);var x2=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Vc=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],an=new pn,no=new pn,io=new pn;function v2(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];an.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(an),r.y-=18.8*da*da}for(let n=0;n<6;n++){for(let[r,s,o,a]of Vp){let l=e[r],c=e[s],h=an.subVectors(l,c).length();if(h<1e-8||h>=o&&h<=a)continue;let u=(Ne(h,o,a)/h-1)/(Vc[r]+Vc[s]);l.addScaledVector(an,u*Vc[r]),c.addScaledVector(an,-u*Vc[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Me(o,a),c=l+x2[r]-s.y;if(c<=0)continue;io.set(l-Me(o+.08,a),.08,l-Me(o,a-.08)).normalize(),an.subVectors(s,t[r]);let h=Math.min(0,an.dot(io));s.addScaledVector(io,Math.min(c,.24)*io.y),an.addScaledVector(io,-h).multiplyScalar(Math.max(0,.986+h*6.1)),t[r].copy(s).sub(an).addScaledVector(io,h*.24)}}}var fa=new pn,Yi=new pn,Gc=new pn,zh=new pn,kh=new pn,Op=new rt;function zp(i){let{p:e,group:t}=i,n=t.children;zh.lerpVectors(e[0],e[1],.5),kh.lerpVectors(e[2],e[3],.5),fa.subVectors(e[1],e[0]).normalize(),Yi.subVectors(zh,kh).normalize(),Gc.crossVectors(fa,Yi).normalize(),fa.crossVectors(Yi,Gc).normalize(),n[0].position.lerpVectors(zh,kh,.542),n[0].quaternion.setFromRotationMatrix(Op.makeBasis(fa,Yi,Gc)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Yi.subVectors(e[o],e[a]).normalize(),no.crossVectors(Yi,Gc),no.lengthSq()<.01&&no.crossVectors(Yi,fa),no.normalize(),an.crossVectors(no,Yi),n[s].quaternion.setFromRotationMatrix(Op.makeBasis(no,Yi,an)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function Gp(i){let e,t=[];function n(){e??=g2();let a=new bt;a.name="Rally driver";let l=new at({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let h=new Ze(c,l);h.castShadow=h.receiveShadow=!0,a.add(h)}return i.add(a),{group:a,material:l,p:Zi.map(()=>new pn),old:Zi.map(()=>new pn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,h,u,p,d){let m=t.find(_=>!_.group.visible);m||(t.length<10?(m=n(),t.push(m)):m=t.reduce((_,w)=>_.age>w.age?_:w)),m.age=m.acc=0,m.group.visible=!0,m.material.opacity=1,m.material.color.setHex(d??16777215).lerp(new Oe(16777215),.81);let v=p&1?1:-1,x=new pn((p&4?-1:1)*(5.8+p%11*.127),v*2.9,-v*4.71),f=new pn(v*9.4+Ne(u,-12,12)*.23,12.45,-Math.max(4,h*.637));for(let _=0;_<Zi.length;_++){let w=m.p[_].fromArray(Zi[_]);an.crossVectors(x,w).add(f),(_===6||_===10)&&(an.y+=3,an.x+=(_===6?-1:1)*1.48),(_===8||_===12)&&(an.y-=1.33,an.z+=_===8?-2:2),w.x+=a+v*.426,w.y+=l+1.65,w.z-=c,m.old[_].copy(w).addScaledVector(an,-da)}zp(m)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Ne((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=da;)v2(l),l.acc-=da;zp(l)}}}return{launch:s,update:o,reset:r}}function Hp(i){let e=Bp(i),t=Gp(i),n=Up(i),r=new Ur(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Bt,h=new B;function u(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function p(f,_,w,g,y){let b=y/(1+.05*g);b>r.intensity&&(r.position.set(f,_,-w),r.intensity=b),l=Math.max(l,Math.min(1,b/310)/(1+g*.06))}function d(f,_,w,g){for(s=f,r.intensity*=Math.exp(-g*6),l*=Math.exp(-g*6.5);a<f.spent.length;a++){let y=Vi[f.spent[a]],b=Math.hypot(y.x-_.x,y.s-_.s);if(b>112)continue;let E=Me(y.x,y.s)+.74;e.burst(y.x,E,y.s,0,"drum",y.id+207,14498067),p(y.x,E+1.1,y.s,b,224)}for(let y of f.list){let b=o[y.i]??={round:0,wreck:0,hit:0},E=w[y.i],A=Math.hypot(y.x-_.x,y.s-_.s),M=sp[f.series||0][y.model].color;if(y.det&&(b.det||0)<y.det&&Math.hypot(y.tx-_.x,y.ts-_.s)<115&&(e.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),p(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-_.x,y.ts-_.s),346)),b.det=y.det,y.fogT>=0&&y.fogT!==b.fog&&A<110&&f.t-y.fogT<4&&e.burst(y.fx,Me(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),b.fog=y.fogT,b.round<y.round&&A<100){let S=y.target>=0?f.list[y.target]:null;if(S){let R=S.x+Math.sin(y.round*14)*.56,C=S.s-1.82;e.burst(R,S.y+1.07+.23*Math.sin(y.round*2),C,S.v,"hit",y.round,M)}else if(y.target===-1){let R=y.x+y.dx,C=y.s+y.beam,T=Me(R,C);y.y+1.91+y.dy<T+.25&&e.burst(R,T+.08,C,0,"sand",y.round,M)}A<18&&p(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,A,7)}if(b.wreck<y.wreck&&A<160&&(y.reboot||y.out)){let S=113*y.i+244*y.wreck+Math.round(y.s*3);E.update(y,0);let R=S&1?1:-1;b.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:R,base:E.group.quaternion.clone()},e.burst(y.x,y.y+1,y.s,y.launchV,"wreck",S,M),t.launch(y.x,y.y,y.s,y.launchV,y.launchX,S,M),p(y.x,y.y+1.85,y.s,A,462)}else y.hit>b.hit+.22&&A<80&&!y.out&&!y.reboot&&y.event!==3&&e.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(f.t*16),M);b.hit=y.hit,b.wreck=y.wreck,b.round=y.round,!y.out&&!y.reboot&&(b.toss=null)}}function m(f,_,w){let g=o[f.i].toss;if(!g||g.age>=3.5)return!1;let y=g.age=Math.min(3.5,g.age+w),b=(1-Math.exp(-y*1.78))*.39,E=g.x+b*(g.vx-9*g.sign),A=g.s+b*g.v,M=Me(E,A),S=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,R=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),C=M+Math.max(0,g.y-M)*(1-Ne(y*2,0,1))+S+.92+.27*Math.abs(Math.sin(R));return c.setFromEuler(_.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-g.sign*b*2,g.sign*R,"YXZ")),_.group.quaternion.copy(g.base).multiply(c),h.set(0,.92,0).applyQuaternion(_.group.quaternion),_.group.position.set(E,C,-A).sub(h),_.group.visible=_.shade.visible=!0,_.shade.position.set(E,M+.06,-A),_.shade.material.opacity=.63/(1+S),y>=1.16&&!g.contact&&(g.contact=!0,e.burst(E,M+.42,A,0,"crash",f.i,7957847)),g.cx=E,g.cy=C,g.cs=A,!0}function v(f,_,w){let g=o[f.i]?.toss;if(!g)return!1;let y=g.age,b=Ne(y*1.6,0,1),E=g.cx+g.sign*(6.5+b*8.5),A=g.cs-12.8+b*17+Math.min(y,1.9)*2.6;return _.position.set(E,Math.max(Me(E,A)+1.4,g.cy+3.4),-A),w.set(g.cx+g.sign*Math.min(y*5,3.5),g.cy+.94,-g.cs-1.4),!0}function x(f,_){n.update(s,f,_),e.update(f,_),t.update(f)}return{reset:u,step:d,tumble:m,follow:v,update:x,get shake(){return l}}}function y2(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new ar(e.map(s=>new Le(...s)),32),n=new ft({uniforms:i,vertexShader:`
   varying vec3 N,P; varying vec2 v; varying float seed;
   void main(){
    vec4 p=instanceMatrix*vec4(position,1.);
    N=mat3(instanceMatrix)*normal;
    P=p.xyz;
    seed=instanceMatrix[3].x;
    v=vec2(uv.x,position.y);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,fragmentShader:`
   uniform sampler2D noiseMap;
   uniform float clock;
   varying vec3 N,P; varying vec2 v; varying float seed;
   void main(){
    vec2 uv=vec2(v.x*2.,v.y)+seed;
    vec3 G=texture2D(noiseMap,uv*.5).rgb;
    float f=G.x+.28*G.y+.16*G.z;
    float scorch=smoothstep(.65,1.03,v.y+.23*(G.x-.5));
    vec3 rust=mix(vec3(.063,.025,.011),vec3(.32,.098,.024),G.x);
    vec3 enamel=mix(vec3(.21,.027,.009),vec3(.054,.062,.07),step(.0,sin(seed*17.)));
    float band=1.-smoothstep(.092,.105,abs(v.y-.54));
    float stripe=smoothstep(.45,.51,fract(12.*v.x+v.y*2.86));
    enamel=mix(enamel,mix(vec3(.018,.014,.012),vec3(.74,.32,.046),stripe),band);
    vec3 albedo=mix(rust,enamel,smoothstep(.48,.62,f));
    vec3 n=normalize(N+(G.yzx-.5)*.21);
    vec3 L=normalize(vec3(42.,29.,-33.));
    float glint=pow(max(0.,dot(n,normalize(normalize(cameraPosition-P)+L))),20.);
    vec3 col=albedo*(.37+.94*max(dot(n,L),0.))+.51*glint;
    col*=mix(.55,1.37,G.y)*(.28+.72*smoothstep(-.11,.28,v.y))*(1.-.85*scorch);
    // Hot punctures just below the rim, and reflected fire in both beads.
    vec2 hole=vec2(fract(v.x*14.)-.5,(v.y-.902)*6.5);
    float glow=1.-smoothstep(.104,.17,length(hole));
    float light=.89+.14*sin(clock*17.+seed)+.11*sin(clock*25.+seed*17.);
    col+=vec3(1.,.191,.012)*light*(glow*2.1+pow(max(0.,n.y),3.)*.31+.19*pow(max(v.y,0.),6.));
    gl_FragColor=vec4(mix(col,vec3(.99,.68,.39),smoothstep(49.,210.,distance(cameraPosition,P))),1.);
    #include <colorspace_fragment>
   }`}),r=new jt(t,n,48);return r.castShadow=!0,r}function _2(i){let e=new Hn().copy(new It(1,1)),t=1392;e.setAttribute("source",new Qt(new Float32Array(t*4),4)),e.setAttribute("kind",new Qt(new Float32Array(t),1));let n=new ft({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
   attribute vec4 source;
   attribute float kind;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   varying vec2 spin;
   void main(){
    vec3 p=source.xyz;
    float seed=source.w;
    float t=clock+seed;
    float age=0.;
    float theta=kind*43.14+seed;
    float r=fract(sin(theta)*231.12);
    vec2 size;
    v=uv;
    float turn=seed+kind*2.4+t*(r-.5)*1.73;
    spin=vec2(cos(turn),sin(turn));
    if(kind<0.){
     // The oldest smoke is highest and mostly dispersed.
     age=fract(t*.32-kind/12.);
     float drift=age*age;
     p+=vec3(drift*4.1+age*sin(theta+t*1.4)*.79,age*7.1+.62,age*cos(theta)*.74-drift*.68);
     size=vec2(1.42+age*(3.42+1.13*r));
    }else if(kind>0.){
     age=fract(t*(.9+r*.64)+r);
     p+=vec3(.98*age*age+sin(theta+age*3.4)*(.19+.47*age),age*(1.86+1.93*r),cos(theta+age*3.)*.41);
     size=vec2(.017+.023*r,.05+.081*r);
    }else{
     size=vec2(2.55,2.56+.33*sin(t*7.)+.22*sin(t*17.));
     p.y+=size.y*.42;
    }
    vec4 mv=viewMatrix*vec4(p,1.);
    data=vec4(kind,age,seed, smoothstep(1.5,4.7,-mv.z)*(1.-smoothstep(85.,156.,-mv.z)));
    if(data.w<.005){gl_Position=vec4(2.,2.,2.,1.);return;}
    vec2 offset=position.xy*size;
    if(kind>0.)offset.x+=offset.y*(.48*age+.39*cos(theta+age*3.4));
    mv.xy+=offset;
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   uniform sampler2D noiseMap;
   uniform float clock;
   varying vec2 v;
   varying vec4 data;
   varying vec2 spin;
   void main(){
    float age=data.y;
    float t=clock+data.z;
    vec2 q=v-.5;
    if(data.x<0.){
     float radius=length(q);
     if(radius>.5)discard;
     vec2 u=mat2(spin,vec2(-spin.y,spin.x))*(q*(.76-.64*radius*radius)-vec2(0.,age*.15))+vec2(data.x*.23,data.z);
     vec2 curl=texture2D(noiseMap,u*.72+vec2(0.,t*.023)).ra-.5;
     vec4 f=texture2D(noiseMap,u+curl*vec2(.27,.12));
     float d=radius+.44*(f.x-.5)+.063*(f.y-.5)+.14*curl.x;
     float opacity=(1.-smoothstep(.37,.5,radius))*(1.-smoothstep(.17,.47,d))*(1.-age*age)*.62;
     float lit=clamp(.38+.7*q.y+.3*q.x+.89*(f.a-.5)+.41*(f.x-.5),0.,1.);
     vec3 smoke=mix(vec3(.011,.009,.008),vec3(.229,.197,.178),lit*lit+.19*age);
     smoke+=vec3(.51,.079,.004)*pow(1.-age,13.);
     gl_FragColor=vec4(smoke,opacity*data.w);
    }else if(data.x>0.){
     float glint=.73+.27*sin(t*28.+data.x*1.7);
     gl_FragColor=vec4(1.,.19+.56*glint,.065,(1.-age)*glint*data.w*(1.-smoothstep(.14,.50,length(q))));
    }else{
     float y=v.y-.047;
     vec2 p=vec2(q.x,y);
     vec2 flow=vec2(p.x*1.91,p.y*.80-t*.79);
     vec2 warp=texture2D(noiseMap,flow*.58+data.z).ra-.5;
     float curl=texture2D(noiseMap,flow*.89+warp*.142+vec2(.27,t*.21)).x-.5;
     vec4 fine=texture2D(noiseMap,flow*2.95+warp*.26);
     float detail=fine.x-.5+.27*(fine.a-.5);
     float x=p.x-y*(.077+.054*sin(t*4.))+(curl*.47+warp.x*.3)*(.24+y);
     float fire=1.-abs(x)*5.1-y*1.37+(curl*1.46+detail*.63+warp.x*1.09)*(.49+y);
     float under=smoothstep(-.025,.038,y);
     float intensity=smoothstep(-.029,.375,fire)*under*(1.-smoothstep(.74,.91,y));
     float halo=smoothstep(.0,.06,v.y)*.44*exp(-5.6*length(vec2(q.x*1.48,y-.12)))*(1.-smoothstep(.35,.49,abs(q.x)));
     vec3 color=mix(vec3(1.,.045,.001),vec3(1.,.45,.01),smoothstep(.05,.63,fire));
     color=mix(color,vec3(1.,.982,.57),smoothstep(.42,.86,fire));
     gl_FragColor=vec4(color,max(intensity,halo)*data.w*(1.-smoothstep(.41,.5,abs(q.x))));
    }
    if(gl_FragColor.a<.004)discard;
    #include <colorspace_fragment>
   }`}),r=new Ze(e,n);return r.renderOrder=3,r}function b2(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let h=a|0,u=l|0,p=h+1&c-1,d=u+1&c-1,m=a-h,v=l-u;return m*=m*(3-2*m),v*=v*(3-2*v),(n[u*t+h]*(1-m)+n[u*t+p]*m)*(1-v)+(n[d*t+h]*(1-m)+n[d*t+p]*m)*v}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Pn(r,t,t);return o.wrapS=o.wrapT=vn,o.generateMipmaps=!0,o.magFilter=Vt,o.minFilter=on,o.needsUpdate=!0,o}function M2(i){let e=new ft({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
   varying vec2 q;varying float seed;
   void main(){
    q=uv-.5;seed=instanceMatrix[3].x;
    gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);
   }`,fragmentShader:`
   uniform float clock;varying vec2 q;varying float seed;
   void main(){
    float d=length(q);
    float soot=1.-smoothstep(.069,.205,d);
    float pool=(1.-smoothstep(.05,.49,d))*(.26+.045*sin(clock*17.+seed));
    gl_FragColor=vec4(mix(vec3(1.,.233,.021),vec3(.024,.01,.005),soot),pool+.59*soot);
    #include <colorspace_fragment>
   }`});return new jt(new It(4,4).rotateX(-Math.PI/2),e,48)}function Wp(i){let e={clock:{value:0},noiseMap:{value:b2()}},t=y2(e),n=_2(e),r=M2(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,h){for(let u=0;u<h;u++){let p=l+(u===2?-.82:u===1?.91:0),d=Ut(p)+c*(dn(p)+.5+(u===1?.37:u===2?.72:0)),m=Me(d,p),v=3.85*Math.sin(d*17.3+p*.8),x=new rt().makeRotationY(v).setPosition(d,m,-p),f=Me(d+.5,p)-Me(d-.5,p),_=Me(d,p-.5)-Me(d,p+.5),w=new rt().set(1,0,0,d,f,1,_,m+.055,0,0,1,-p,0,0,0,1);s.push({x:d,y:m,s:p,seed:v,drum:x,spill:w})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<wn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=wn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,h)=>{if(h>0&&(e.clock.value+=h),Math.abs(c.s-a)<8)return;a=c.s;let u=0,p=0,{source:d,kind:m}=n.geometry.attributes;for(let v of s){let{x,y:f,s:_,seed:w,drum:g,spill:y}=v;if(!(_<c.s-46)){if(_>c.s+168)break;t.setMatrixAt(u,g),r.setMatrixAt(u,y),u++;for(let b=-12;b<=16;b++)d.setXYZW(p,x,f+.99,-_,w),m.setX(p++,b)}}t.count=r.count=u,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=p,d.needsUpdate=m.needsUpdate=!0}}var{sin:$i,cos:gr,PI:Zn,abs:S2,max:eM,min:Xp}=Math,Yn={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},w2={4:Yn.nitro,5:Yn.repair,6:Yn.shield,7:Yn.fury,11:Yn.bomb,12:Yn.emp,13:Yn.smoke},mn=1712163,T2=2301983,A2=3222569,Ji=9407875,Zr=4999235,pa=8799273,Hc=16759316;function Wc(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new en(n);return r.colorSpace=yt,r.anisotropy=4,r}function E2(){let i=Wc((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,Zn*2),e.fill())}});return i.wrapS=i.wrapT=vn,new at({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function C2(i,e){let t=Pt(),{box:n,bar:r,put:s}=t;function o(u,p,d,m){n(mn,u,p,d,m,.22,.046);for(let v=0;v<5;v++)n(Hc,u+m*(v-2)*.188,p,d+.027,m*.091,.236,.013,0,0,-.48)}function a(u,p,d,m,v,x,f=0,_=0){s(new dt(m,v,6,24),x,u,p,d,f,_)}if(i==="tires"){for(let u=0;u<3;u++){let p=u===2?.07:u===0?-.52:.53,d=u===2?.83:.23,m=u===2?.04:-.11,v=u===2?.57:Zn*.5;a(p,d,m,.374,.156,T2,v);for(let x=0;x<20;x++){let f=2*Zn*x/20,_=gr(f)*.52,w=$i(f)*.52,g=new Bt().setFromEuler(new hn(v,0,f));s(new Kt(.057,.111,.225),A2,p+_,d+w*gr(v),m+w*$i(v),g)}a(p,d-.102*$i(v),m+.102*gr(v),.295,.019,Zr,v)}o(0,.29,.473,1.86);for(let u of[-1,1])n(pa,.76*u,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let u=0;u<2;u++){let p=u===0?-.48:.46,d=u===0?-.17:.09,m=u===0?1.23:1.07;r(u===0?12334876:13976593,.419,[p,0,d],[p,m,d],24);for(let v of[.04,m*.31,m*.68,m-.02])a(p,v,d,.42,.023,Zr,Zn*.5);r(16768925,.422,[p,m*.38,d],[p,m*.61,d],24),r(mn,.083,[p+.21,m,d],[p+.21,m+.036,d],10),n(mn,p,.49*m,d+.428,.212,.212,.02,0,0,Zn*.25),n(Hc,p,.49*m,d+.442,.162,.162,.015,0,0,Zn*.25),n(mn,p,.51*m,d+.455,.042,.11,.012),n(mn,p,.423*m,d+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?pa:Zr,p+.36*$i(v*.21),m*.21+.024*v,d+.415*gr(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(pa,0,.46,0,1.48,.71,1.02,.04,0,.03),n(mn,0,.19,.04,1.78,.23,1.13),n(Zr,0,.77,0,1.61,.18,1.12);for(let u of[-1,1]){n(mn,.52*u,.92,0,.56,.29,1.11,0,0,-.34*u);for(let p=0;p<4;p++){let d=p*.25-.39;r(Ji,.074,[.57*u,1.03,d],[.96*u,.69,d],8),r(Zr,.077,[.96*u,.69,d],[.92*u,.41,d],8),r(mn,.053,[.34*u,.78,d],[.34*u,1.18,d],8),r(pa,.109,[.34*u,1.18,d],[.34*u,1.21,d],8)}for(let p=0;p<6;p++)n(p%2?Ji:mn,.52*u,.75+p*.045,.578,.49,.027,.14,0,0,-.34*u)}for(let[u,p,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[u,p,.51],[u,p,.646],16),a(u,p,.655,d-.021,.018,Ji),r(Ji,d*.32,[u,p,.66],[u,p,.705],8);r(pa,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(Zr,0,2,0,.08,4.28,.083),n(mn,0,.27,0,.18,.61,.18),n(Hc,0,.55,0,.19,.102,.19),n(Ji,0,4.17,0,1.23,.045,.075);else{let u=Yn[i],p=i==="smoke"||i==="emp"||i==="bomb";if(n(mn,0,.54,0,1.48,.94,1.11),p){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(Ji,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let m=0;m<3;m++)n(u,.66*d,.429+m*.093,.627,.134,.05,.025,0,0,d*.25);for(let m of[.253,.848])n(u,0,m,.614*d,1.068,.039,.026)}r(mn,.04,[-.37,1.237,0],[.37,1.237,0])}n(u,0,.58,0,1.55,.71,1.165),n(Zr,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(mn,0,.55,.586*d,.94,.538,.042),n(mn,.767*d,.548,0,.09,.56,.68);for(let m of[-1,1])n(mn,.65*d,.556,.5*m,.242,1.11,.24),n(Ji,.65*d,.873,.607*m,.146,.21,.054),r(Ji,.039,[d*.637,.238,.6*m],[d*.637,.238,.646*m],6);for(let m=-2;m<=2;m++)n(Ji,.627*d,1.15,m*.17,.165,.068,.112);n(mn,0,.545+.484*d,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,h=new Float32Array(c.count*2);for(let u=0;u<c.count;u++)h[2*u]=c.getX(u)+c.getZ(u)*.43,h[2*u+1]=c.getY(u)+c.getZ(u)*.69;return l.setAttribute("uv",new Qe(h,2)),l}function R2(i){let e="#"+(Yn[i]??Hc).toString(16).padStart(6,"0");return Wc(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*Zn),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*Zn),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Zn:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*Zn),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function I2(i,e,t,n=!1){let r=new jt(e,t,64);return r.instanceMatrix.setUsage(wt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function P2(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new $e;o.setAttribute("position",new Qe(t,3)),o.setAttribute("color",new Qe(n,3));let a=new No(o,new As({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Sn}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,h,u)=>{c!==l&&(l=c,r.length=0,s.clear());for(let d of c.list){let m=s.get(d.i)||[0,0],v=d.flash||0,x=d.hit||0;if(!c.test&&S2(d.s-h.s)<70&&(v>m[0]+.15||x>m[1]+.08)){let f=v>m[0]&&w2[d.event]||16747044;for(let _=0;_<42&&r.length<210;_++){let w=_%2?1:-1,g=Math.random;r.push({x:d.x+w*.92,y:d.y+.47+g()*.8,z:-d.s-.53,dx:w*(1+g()*10)+d.vx,dy:1+g()*9,dz:-d.v*(.32+g()*.81)+g()*6,life:.2+g()*.4,c:new Oe(_%4?f:16776416)})}}s.set(d.i,[v,x])}let p=0;for(let d=0;d<r.length;d++){let m=r[d];if(m.life-=u,m.dy-=u*20,m.life<=0)continue;r[p]=m;let v=.006+.009*Xp(1,m.life*5);m.x+=m.dx*u,m.y+=m.dy*u,m.z+=m.dz*u;let x=Xp(1,m.life*5);t.set([m.x,m.y,m.z,m.x-m.dx*v,m.y-m.dy*v,m.z-m.dz*v],p*6),n.set([m.c.r*x*3,m.c.g*x*3,m.c.b*x*3,m.c.r*x*.1,m.c.g*x*.1,m.c.b*x*.1],p*6),p++}r.length=p,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function qp(i){let e={},t={},n=[],r=E2(),s=new It(1,1),o=(f,_,w=!1)=>{let g=I2(i,f,_,w);return n.push(g),g};for(let f of["tires","barrel","wreck","jump",...Object.keys(Yn)])e[f]=o(C2(f,r),r,!0);for(let f of["jump","danger",...Object.keys(Yn)])t[f]=o(s,new St({map:R2(f),alphaTest:.37,side:ut}));let a=Wc((f,_)=>{let w=f.createLinearGradient(0,0,_,0);for(let[y,b]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(y,"rgba(255,255,255,"+b+")");f.fillStyle=w,f.fillRect(0,0,_,_),f.globalCompositeOperation="destination-in";let g=f.createLinearGradient(0,0,0,_);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),f.fillStyle=g,f.fillRect(0,0,_,_)}),l=Wc((f,_)=>{let w=f.createRadialGradient(_/2,_/2,0,_/2,_/2,_/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),f.fillStyle=w,f.fillRect(0,0,_,_)});function c(f,_){return o(s,new St({map:f,transparent:!0,opacity:_,blending:Sn,depthWrite:!1}))}let h=c(l,.85),u=c(a,.91),p=o(s,new St({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new gt,m=new Oe,v=P2(i);function x(f,_,w,g,y,b=1,E=1,A=0,M=0,S){d.position.set(_,w,g),d.rotation.set(A,y,M,"YXZ"),d.scale.set(b,E,1),d.updateMatrix(),S!==void 0&&f.setColorAt(f.count,m.setHex(S)),f.setMatrixAt(f.count++,d.matrix)}return(f,_,w)=>{for(let g of n)g.count=0;if(v(f,_,w),!f.test){for(let g=_.cursor||0;g<Vi.length;g++){let{x:y,s:b,kind:E}=Vi[g],A=b-_.s;if(A>196)break;if(A<0||E==="barrel"&&f.spent.includes(g))continue;let M=Me(y,b),S=-Math.atan(ri(b)),R=Yn[E],C=-b,T=gr(S),I=$i(S),U=Math.atan(Me(y-I*.5,b+T*.5)-Me(y+I*.5,b-T*.5)),L=Math.atan(Me(y+T*.5,b+I*.5)-Me(y-T*.5,b-I*.5));x(e[E],y,M,C,S,1,1,U,L),x(p,y,M+.048,C,S,3.65,2.72,-Zn*.5+U,L);let J=Math.atan2(_.x-y,A+9),W=Ne((A-30)/95,0,1),re=Ne(A/9,.035,1);if(R){let he=1+.09*$i(f.t*6.3+g),k=2.61+W*1.16,G=(1.44+W*1.5)*re;x(u,y,M+1.05+3.6*re,C,J,1.62*he*re,7.2*re,0,0,R),x(h,y,M+k,C,J,G*2.9*he,G*2.9*he,0,0,R),x(t[E],y+.15*$i(J),M+k,C+.15*gr(J),J,G,G),x(h,y,M+.075,C,S,4.5,4,-Zn*.5+U,L,R),x(t[E],y+.654*$i(S),M+.547,C+.654*gr(S),S,.522,.522)}else{let he=(.92+1.32*W)*re;x(t.danger,y,M+1.98+W*.78,C,J,he,he)}}for(let[g,,y]of ki){let b=g-y*.57;if(!(b<_.s-12||b>_.s+212))for(let E of[-1,1]){let A=Ut(b)+E*(dn(b)+.38),M=Me(A,b),S=-Math.atan(ri(b-27))-.18*E;x(e.jump,A,M,-b,S),x(t.jump,A+.068*$i(S),M+2.82,-b+.068*gr(S),S,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}var{min:D2,max:oo,abs:Nn,sin:Nt,cos:li,PI:qc}=Math,Jn=i=>(i=Ne(i,0,1),i*i*(3-2*i)),ro=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function L2(){let e=ro(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,h=a|0,u=Jn(o-c),p=Jn(a-h),d=l-1,m=c&d,v=c+1&d,x=(h&d)*32,f=(h+1&d)*32;return(n[x+m]*(1-u)+n[x+v]*u)*(1-p)+(n[f+m]*(1-u)+n[f+v]*u)*p}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),h=r(a,o,16),u=r(a,o,32),p=(o*22+a*4)*qc*2/512+c*14+h*1.3+u*.62,d=(o*19+a*7)*qc*2/512+c*11+h*2.2,m=p+.31*li(p)+.33*Nt(d-p);t[l]=e()*255,t[l+1]=Ne(125+Nt(m)*83+li(2*m+.7)*25+Nt(d)*27,0,255),t[l+2]=(c*.57+h*.31+u*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let h=-4;h<=4;h++)for(let u=-4;u<=4;u++)u*u+h*h*1.8<c*c&&(t[4*((l+h&511)*512+(a+u&511))+3]=u+h>.35*c?234:45+90*e())}let s=new Pn(t,512,512,yn);return s.wrapT=s.wrapS=vn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Vt,s.minFilter=on,s.needsUpdate=!0,s}var U2=[.963,.963,1.036,.906,.897];function F2(i){let e=1.42*Nt(.039*i)+.47*Nt(.102*i);return[-2.65+e+.84*Nt(.061*i),2.65+e-.76*Nt(.084*i),-6.02+1.82*Nt(.026*i+.9)+.63*Nt(.124*i+.21),6.13+1.78*Nt(.043*i+2.45)+.74*li(.112*i),3.6*Nt(.031*i+.17)+.56*li(.106*i)]}function N2(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,h)=>Ne(128+(t[a+c]-t[l+c])*h,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),h=4*(a*e+(l-1&r)),u=4*(a*e+(l+1&r)),p=4*((a-1&r)*e+l),d=4*((a+1&r)*e+l);n[c]=s(u,h,1,1.43),n[c+1]=s(d,p,1,1.43),n[c+2]=s(u,h,3,.72),n[c+3]=s(d,p,3,.72)}let o=new Pn(n,e,e,yn);return o.wrapS=o.wrapT=vn,o.anisotropy=4,o.minFilter=on,o.magFilter=Vt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function B2(i){let e=new at({roughness:.97,vertexColors:!0}),t={value:0},n=N2(i),r=new Lr().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=fi,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
   attribute vec4 grooves;
   attribute float skid;
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
  `+s.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vDrift=vec4(position.x,-position.z,uv);
   vGrooves=grooves;
   vSkid=skid;
  `),s.fragmentShader=`
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
   uniform sampler2D driftAtlas,sandPhoto,driftSlopes;
   uniform float photoReady;
   // Each pair contributes a cut, an upturned edge and a signed distance
   // from the nearest tyre centre. Width varies with churn and speed.
   vec3 sandTrack(float d,float width,float wear,float widthAA){
    float off=abs(d)-width;
    float cut=1.-smoothstep(.083,.24+widthAA,abs(off));
    float lip=1.-smoothstep(.018,.14+widthAA,abs(abs(off)-.235));
    return vec3(cut*wear,lip*wear,off);
   }
  `+s.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 p=vDrift.xy;
   float q=vDrift.z;
   float viewDist=length(vViewPosition);
   float pix=fwidth(q);
   vec4 coarse=texture2D(driftAtlas,mat2(.013,-.004,.004,.013)*p);
   vec4 basin=texture2D(driftAtlas,mat2(.046,.021,-.021,.046)*p);
   // Wind streams curl along the hill flanks. Break up the source image
   // with two non-parallel, smoothly warped world-space projections.
   mat2 windDir=mat2(.82,.57,-.57,.82);
   vec2 warp=vec2(coarse.b-.5,basin.b-.5);
   vec2 wind=windDir*p*.116+warp*.157;
   vec4 rip=texture2D(driftAtlas,wind);
   vec4 grit=texture2D(driftAtlas,mat2(.36,.093,-.093,.36)*p);
   vec4 fineSand=texture2D(driftAtlas,mat2(.573,.713,-.713,.573)*p);
   vec4 slip=texture2D(driftAtlas,mat2(.037,.045,-.045,.037)*p+.126*warp);
   float erosion=smoothstep(.27,.67,slip.b+.13*(slip.g-.5)+.28*warp.y);
   float loose=basin.b-.5;
   float rough=grit.b-.5;
   float cloud=coarse.b-.5;
   float verge=abs(q)-vDrift.w+2.1*loose+2.2*cloud+1.1*(rip.b-.5)+.4*rough+1.32*(erosion-.5);
   float road=1.-smoothstep(-2.4,1.03,verge);
   float shoulder=1.-smoothstep(.03,2.,abs(verge+.26));
   // Cluster pebbles on shoulders and in small washouts.
   float rubble=smoothstep(.45,.72,rip.b+.43*rough+.43*loose);
   float gravel=clamp(.12+1.31*rubble+.62*shoulder,0.,1.);
   float gravelColor=gravel*(1.04*(rip.a-.717)+.86*(grit.a-.717));
   // Blend two non-parallel projections so a feature in the source does
   // not become a recognisable stamp (or a mirror seam) beside the road.
   vec2 photoUV=wind+warp*.036;
   vec3 sand1=texture2D(sandPhoto,photoUV).rgb;
   vec3 sand2=texture2D(sandPhoto,mat2(.217,-.083,.083,.217)*p+.12*warp).rgb;
   vec3 sandBlend=mix(sand1,sand2,.18+.52*erosion+.068*road);
   float sandDetail=photoReady*(dot(sandBlend,vec3(.28,.63,.09))-.705);
   vec2 gradPhoto=vec2(texture2D(sandPhoto,photoUV+vec2(.0016,0.)).g,
                       texture2D(sandPhoto,photoUV+vec2(0.,.0016)).g)-sand1.gg;
   vec4 braid=texture2D(driftAtlas,vec2(q*.54+basin.b*.12,p.y*.049));
   vec4 scour=texture2D(driftAtlas,vec2((q-.41*vSkid)*1.46+rough*.037,p.y*.135));
   float threads=braid.b-.5;
   float broken=scour.b-.5;
   float lane=q+rough*.071+.043*(rip.b-.5)+.072*threads+.031*broken;
   float aa=min(pix*.65,.27);
   vec3 a=sandTrack(lane-vGrooves.x,.963,.88+loose*.29+threads*.44,aa);
   vec3 b=sandTrack(lane-vGrooves.y,.963,.86-cloud*.32+threads*.52,aa);
   vec3 c=sandTrack(lane-vGrooves.z,1.036,.57+.57*cloud+.61*threads,aa);
   vec3 d=sandTrack(lane-vGrooves.w,.906,.58-.61*loose+.55*threads,aa);
   vec3 e=sandTrack(lane-vSkid,.897,.48+.66*loose-.56*cloud,aa);
   vec2 pair=max(max(a.xy,b.xy),max(c.xy,d.xy));
   vec2 print=max(pair,e.xy)*road*(1.-smoothstep(.11,.43,pix));
   // Wind fills old indentations first. Exposed lips stay crisp where
   // the surface has been freshly disturbed.
   float scuff=smoothstep(.22,.69,.49+.6*cloud+.44*loose+1.17*broken+.46*rough);
   print*=.68+.32*scuff;
   float cut=print.x;
   float lip=print.y*(1.-cut*.66);
   // Filter the chevrons according to the projected footprint, to avoid
   // aliasing from the chase camera as the surface recedes.
   float axis=min(min(abs(a.z),abs(b.z)),min(min(abs(c.z),abs(d.z)),abs(e.z)));
   float treadPhase=p.y*6.7+axis*4.9+threads*.22;
   float shoe=smoothstep(.004,.019,abs(axis-.103));
   float tread=(smoothstep(.05,.32,abs(fract(treadPhase)-.5))-.63)
               *cut*shoe*(1.-smoothstep(.16,.56,fwidth(treadPhase)));
   float furrow=road*(.46*threads+.39*broken+.08*(braid.r-.5));
   float gust=smoothstep(.13,.69,basin.b+.52*cloud+.25*(rip.b-.5));
   float rippleFade=1.-smoothstep(.046,.163,length(fwidth(p)));
   float windAmount=(.13+.83*gust)*(.72+.38*erosion)*(1.-road*.94);
   float dunes=(rip.g-.5)*windAmount*rippleFade;
   float banks=(slip.g-.5)*(.34+.66*erosion)*(1.-road*.91);
   vec4 windSlope=texture2D(driftSlopes,wind)-vec4(.502);
   vec2 gravelSlope=texture2D(driftSlopes,mat2(.36,.093,-.093,.36)*p).ba-.502;
   vec2 driftSlope=(windSlope.rg*windAmount*.91+windSlope.ba*.44*gravel
                   +gradPhoto*photoReady*1.95)*windDir+gravelSlope*.27*gravel;
   float mineral=.17*(fineSand.r-.5)+.142*(grit.r-.5)+.073*(rip.r-.5);
   float silt=mix(.75,1.,smoothstep(.18,.64,sandBlend.g))*photoReady;
   float albedo=1.+(2.35-.64*cut)*sandDetail+.19*dunes+.135*banks+.14*rough+.27*loose+.28*cloud+mineral;
   albedo-=.36*(photoReady-silt)+.051*shoulder*erosion;
   albedo+=furrow+.207*lip-.291*cut+.31*tread+gravelColor;
   vec3 compacted=mix(vec3(1.),vec3(.75,.712,.662),road);
   float dust=smoothstep(.17,.82,coarse.b+.59*loose);
   vec3 mineralTint=mix(vec3(.94,.889,.799),vec3(1.011,1.051,1.085),dust);
   diffuseColor.rgb*=compacted*mineralTint*clamp(albedo,.17,1.68);
   // Heights in metres. Layer broad corrugations, ridges and wind-carved
   // crests, retaining fine sand and gravel relief only under the camera.
   float relief=.043*banks+.036*road*(.52*threads+.22*broken)-.046*cut+.022*lip+.006*tread;
   relief+=.006*rough+.008*(rip.b-.5);
   relief*=1.-smoothstep(44.,105.,viewDist);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   // Surface gradient from the projected tangents, in view space. Works
   // on slopes and in banked turns without a separate tangent attribute.
   vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
   vec3 rx=cross(sy,normal),ry=cross(normal,sx);
   float det=dot(sx,rx);
   vec3 grad=(dFdx(relief)*rx+dFdy(relief)*ry)*sign(det);
   normal=normalize(max(.00000001,abs(det))*normal-grad);
   float sunward=dot(normal,mat3(viewMatrix)*vec3(.692,.478,-.544));
   float slopeFade=(.31+.69*smoothstep(.02,.39,sunward))*(1.-smoothstep(21.,67.,viewDist));
   vec3 slopeView=mat3(viewMatrix)*vec3(driftSlope.x,0.,-driftSlope.y)*slopeFade;
   normal=normalize(normal-(slopeView-dot(normal,slopeView)*normal));
  `)},e}function Yp(){let i=[],e=[],t=[],n=new Map;function r(c,h,u,p,d=1){let m=i.length/3,v=n.get(p);return v||(v=new Oe(p),n.set(p,v)),i.push(c,h,u),e.push(v.r*d,v.g*d,v.b*d),m}function s(c,h,u,p){t.push(c,h,u,c,u,p)}function o(c,h,u,p,d,m=1,v=1){s(r(...c,d,m),r(...h,d,m),r(...u,d,v),r(...p,d,v))}function a(c,h,u,p,d,m,v){let x=c-p/2,f=c+p/2,_=u-m/2,w=u+m/2,g=h+d;o([x,h,w],[f,h,w],[f,g,w],[x,g,w],v,.77),o([f,h,w],[f,h,_],[f,g,_],[f,g,w],v,.77),o([f,h,_],[x,h,_],[x,g,_],[f,g,_],v,.77),o([x,h,_],[x,h,w],[x,g,w],[x,g,_],v,.77),o([x,g,w],[f,g,w],[f,g,_],[x,g,_],v)}function l(c){let h=new $e;h.setAttribute("position",new He(i,3)),h.setAttribute("color",new He(e,3)),h.setIndex(t),h.computeVertexNormals();let u=new Ze(h,c);return u.castShadow=u.receiveShadow=!0,u}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,h,u)=>t.push(c,h,u)}}var wi=[0];for(let i=1;i<=40;i++)wi.push(i*.3);for(let i=1;i<=7;i++)wi.push(12+i*6/7);for(let i=1;i<=72;i++)wi.push(18+i*1.75);for(let i=1;i<=31;i++)wi.push(144+i*2.4);for(let i=1;i<=6;i++)wi.push(218.4+i*3.6);for(let i=1;i<=12;i++)wi.push(240+8*2**i);wi.unshift(...wi.slice(1).reverse().map(i=>-i));function*O2(i,e,t){let n=wi.length,r=e/2,s=new $e,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),h=new Float32Array(o),u=new Float32Array(o*3),p=new Uint16Array(r*(n-1)*6),d=0;for(let x=0;x<=r;x++){x%10===0&&(yield);let f=i+x*2,_=Ut(f),w=dn(f),g=hr(f),y=F2(f),b=f<500?46:1e3*Math.round(f/1e3),E=Nn(f-b)<2.5&&b<=wn;for(let A=0;A<n;A++){let M=wi[A],S=Nn(M),R=_+M,C=Me(R,f);if(S<w){let U=0;for(let L=0;L<5;L++){let J=Nn(Nn(M-y[L])-U2[L]);U=oo(U,Jn(1-J/.48)*(L<2?1:.66))}C-=.019*U*Jn(w-S)}let T=x*n+A;for(let U=0;U<4;U++)c[T*4+U]=y[U];h[T]=y[4],a[3*T]=R,a[3*T+1]=C,a[3*T+2]=-f,l[2*T]=M,l[2*T+1]=w;let I=.962+(1-Jn((S-156)/84))*(.052*li(R*.19+f*.1)+.079*Nt(C*.32+R*.04));if(S>16&&S<178&&g<.95){let U=0;for(let L of[7,17,29]){let J=R+L*.786,W=f+L*.618,re=Me(J,W)-C;U=oo(U,Jn((re/L-.411)/.215))}I*=1-.44*U*Jn((S-16)/12)*Jn((178-S)/60)}if(E){let U=Nn(R-Ut(b))-dn(b)-1.38;I*=1-.64*Jn(1-Math.hypot(U*.57,(f-b)*.48))}if(u[3*T]=(.887-.076*g)*I,u[3*T+1]=(.484+.226*g)*I,u[3*T+2]=(.219+.328*g)*I,x&&A){let U=T-n-1,L=T-n,J=T-1,W=!1;if(S>13&&S<240){let re=a[U*3+1]+C,he=a[L*3+1]+a[J*3+1];if(Nn(re-he)>.01){let k=2*Me((R+a[U*3])*.5,f-1);W=Nn(re-k)>Nn(he-k)}}W?(p[d++]=U,p[d++]=L,p[d++]=J,p[d++]=L,p[d++]=T,p[d++]=J):(p[d++]=U,p[d++]=L,p[d++]=T,p[d++]=U,p[d++]=T,p[d++]=J)}}}yield,s.setAttribute("position",new Qe(a,3)),s.setAttribute("uv",new Qe(l,2)),s.setAttribute("color",new Qe(u,3)),s.setAttribute("grooves",new Qe(c,4)),s.setAttribute("skid",new Qe(h,1)),s.setIndex(new Qe(p,1)),s.computeVertexNormals();for(let x of[0,r]){let f=i+x*2;for(let _=0;_<n;_++){let w=x*n+_,g=a[w*3],y=Me(g-.65,f)-Me(g+.65,f),b=Me(g,f+.65)-Me(g,f-.65),E=1/Math.hypot(y,1.3,b);s.attributes.normal.setXYZ(w,E*y,E*1.3,E*b)}}let m=s.attributes.normal.array;for(let x=0;x<m.length;x+=3){let f=.69*m[x]+.48*m[x+1]-.54*m[x+2],_=Jn((.43-f)/.48);u[x]*=1-.42*_,u[x+1]*=1-.43*_,u[x+2]*=1-.21*_}let v=new Ze(s,t);return v.receiveShadow=!0,v}function z2(i){let e=new Vo({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vButte=position;
   float horizon=smoothstep(370.,512.,distance(cameraPosition.xz,(modelMatrix*vec4(position,1.)).xz));
   transformed.y-=(position.y+48.)*horizon;
  `),t.fragmentShader=`varying vec3 vButte;uniform sampler2D scree;
`+t.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float rFace=vButte.x*.57+vButte.z*.83;
   // Cross-bedded sandstone. Horizontal beds split by deep vertical faults.
   float rDistFine=length(vViewPosition);
   vec2 coords=vec2(rFace,vButte.y);
   float exposed=1.-smoothstep(135.,380.,rDistFine);
   float erosion=texture2D(scree,coords*.029).b;
   vec4 flake=texture2D(scree,vec2(rFace*.232,vButte.y*.47));
   float rAlt=vButte.y+.78*sin(rFace*.051)+.22*cos(rFace*.29)+.71*(erosion-.5);
   vec4 cracks=texture2D(scree,vec2(rFace*.112,rAlt*.008));
   vec4 layers=texture2D(scree,vec2(rFace*.012,rAlt*.094+.046*cracks.b));
   vec4 grit=texture2D(scree,vec2(rFace*.164,rAlt*.148));
   float ao=.48+.54*smoothstep(.23,.65,cracks.b)+.31*(grit.b-.5);
   ao*=.64+.56*layers.b+.16*grit.r;
   vec4 bed=texture2D(scree,vec2(rFace*.023,rAlt*.34+.09*grit.b));
   float fissure=smoothstep(.22,.465,cracks.b+.27*(grit.b-.5));
   float ledges=smoothstep(.239,.56,bed.b+.24*(flake.b-.5));
   float stoneHeight=.36*ledges+.91*fissure+.24*grit.b+.26*flake.b;
   ao*=mix(1.,(.43+.67*ledges)*(.63+.53*fissure)+.56*(flake.b-.5),exposed);
   diffuseColor.rgb*=mix(vec3(.83,.735,.647),vec3(1.1,1.067,1.016),layers.b)*max(.12,ao);
  `).replace("#include <normal_fragment_maps>",`
   #include <normal_fragment_maps>
   vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
   vec3 rx=cross(sy,normal),ry=cross(normal,sx);
   float det=dot(sx,rx);
   vec3 grad=(dFdx(stoneHeight)*rx+dFdy(stoneHeight)*ry)*sign(det);
   normal=normalize(max(.00000001,abs(det))*normal-grad*.67*exposed);
  `).replace("#include <fog_fragment>",`
   float rDist=length(vViewPosition);
   float rHaze=clamp(.075+.87*smoothstep(85.,530.,rDist)+.19*(1.-smoothstep(6.,46.,vButte.y)),.085,.96);
   vec3 hazeColor=mix(vec3(.72,.469,.306),vec3(.516,.375,.308),smoothstep(9.,43.,vButte.y));
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeColor,rHaze);
  `)},e}function k2(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),h=.83+.68*e(),u=e()*.42;for(let f=0;f<34;f++){let _=a+2*qc*(f+.34*e())/34,w=e()**4,g=.93+.078*Nt(5*_)+.058*li(7*_)+e()*.1-.17*w,y=.012*Nt(_*3)+.03*e()-.08*w-u*Jn((.46+Nt(_))*.9);l.push([li(_)*g,Nt(_)*g*h,y,.91+.15*e()-.51*w])}let p=.43+.19*e(),d=ro(t*713+n*831|0),m=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[p-.11,.9,10703669],[p-.05,.8,8404528],[p,.81,11757121],[p+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],v;for(let f=0;f<m.length;f++){let[_,w,g]=m[f],y=[],b=f>=2&&f<=6?d:e;for(let E=0;E<34;E++){let[A,M,S,R]=l[E],C=w*(1+oo(0,_)*(c-.66))*(.96+.08*b())*s,T=r*(_+oo(0,_)**2*S)+.34*(d()-.5);y.push(i.pt(t+A*C,T,n+M*C,g,R*(.84+d()*.32)))}if(f)for(let E=0;E<34;E++){let A=(E+1)%34;i.quad(v[A],v[E],y[E],y[A])}v=y}let x=i.pt(t,r*(.998-u*.2),n,13074515);for(let f=0;f<34;f++)i.tri(v[f],x,v[(f+1)%34])}function Zp(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),h=i.pt(t,n+c,r,o),u;for(let p=0;p<5;p++){let d=l+p*2*qc/5,m=s*(.69+e()*.52),v=li(d)*m,x=Nt(d)*m,f=i.pt(t+v,n-.31*s,r+x,o,.39);p||(u=f),i.pt(t+.61*v,n+c*(.56+.43*e()),r+.61*x,o,.97+e()*.23)}for(let p=0;p<5;p++){let d=u+p*2,m=u+(p+1)%5*2;i.quad(m,d,d+1,m+1),i.tri(m+1,d+1,h)}}function V2(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),h=s*(.035+e()*.07),u=li(a)*c,p=Nt(a)*c,d=o%3?12162891:8943681;i.tri(i.pt(t+u*.16-h,n-.09,r+p*.16,d,.3),i.pt(t+u*.16+h,n-.09,r+p*.16+h,d,.42),i.pt(t+u+.18*l,n+l,r+p,d,1.55))}}var ai=1384744,so=16774104,Si=16733964,Xc=6709849;function G2(i,e,t){let n=Ut(e)+t*(dn(e)+.3),r=Me(n,e),s=-e,o=(ri(e+16)-ri(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,so),i.post(n,r+.79,s,.118,.31,.103,Si),i.post(n,r+.68,s,.111,.11,.105,ai),Nn(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,Xc);let a=Math.atan(ri(e-16))+.22*t,l=(c,h,u=0)=>[n+c*li(a)-u*Nt(a),r+h,s+c*Nt(a)+u*li(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),so),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),ai);for(let c of[-.52,.52]){let h=c+t*.49,u=c+t*.06;i.panel(l(h,1.17,.023),l(u,1.17,.023),l(u-t*.57,1.71,.023),l(h-t*.57,1.71,.023),16763941),i.panel(l(h-t*.57,1.71,.023),l(u-t*.57,1.71,.023),l(u,2.25,.023),l(h,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,ai);let a=(h,u)=>{let p=Ne((h-3.52)*1.42,0,1),d=Ne((h-1.21)/3,0,1);return[n+t*(u?.85-p*p*.8:.018),r+h,s+.11*Nt(4*d+e)*u]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[ai,so,ai,Si,so,Si,Si,Si,Si,Si];for(let h=1;h<l.length;h++){let u=l[h-1],p=l[h];i.panel(a(u,0),a(u,1),a(p,1),a(p,0),c[h-1])}}}function H2(i,e,t){let n=Ut(e),r=Me(n,e),s=dn(e)+1.38,o=oo(r,Me(n-s,e),Me(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let h=n+c*s,u=Me(h,e)-.13;i.post(h,u-.94,a,1.04,o-u+2.32,.81,ai),i.post(h,u-.94,a,1.39,1.19,1.19,ai),i.post(h,u-.94,a,1.13,1.38,.86,Xc),i.post(h,u+.44,a,1.11,.84,.85,Si);for(let p=0;p<3;p++){let d=u+1.54+p*.66;i.panel([h-.51,d,a+.41],[h+.51,d+.41,a+.41],[h+.51,d+.72,a+.41],[h-.51,d+.31,a+.41],so)}for(let p of[-1,1])i.post(h+p*.507,u,a+.394,.072,o-u+1.28,.068,10263968);for(let p of[-1,1]){let d=h+c*p*1.39;i.post(d,Me(d,e)-.7,a,.056,o-Me(d,e)+3.4,.056,Xc),i.post(d,Me(d,e)-.7,a,.161,.884,.161,ai),i.panel([d,o+1.41,a],[d+c*1.53,o+1.16,a-.43],[d+c*1.53,o+2.11,a-.43],[d,o+2.7,a],p>0?Si:ai)}}i.post(n,o,a,2*s+1.05,1.91,1.04,ai),i.post(n,o-.11,a,2*s+1.05,.12,1.04,Si),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Xc),i.post(n,o-.17,a,2*s+.25,.07,.77,ai);for(let c of[-1,1])for(let h=0;h<7;h++)for(let u=0;u<5;u++)(h+u)%2===0&&i.post(n+c*(s-h*.36),o+.05+u*.36,a+.546,.36,.36,.04,so);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let h=c.getContext("2d");h.fillStyle="#152128",h.fillRect(0,0,1024,128),h.fillStyle="#fff1d9",h.textBaseline="middle",h.textAlign="center",h.font="102px Head, sans-serif",h.fillText(e===46?"DUST RIOT   /   START":e===wn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let u=new en(c);u.colorSpace=yt,u.anisotropy=4,t.set(e,new St({map:u}))}let l=new Ze(new It(D2(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function Gh(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,h=Math.floor(n()*(o-2))+1,u=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],p;for(let d=0;d<=o;d++){let m=e+d*s,v=dn(m)+r+.48*Nt(d*.87),x=Ut(m)+t*v,f=-m,_=Me(x,m),w=d===h||d===o,g=.92-.36*n()-(w?.83:0),y=t*(.21*n()+(w?.57:0)),b=u.map(([E,A])=>[x+y*A-t*(E+.08),_+g+A,f+.18*A]);if(w||(i.post(x,_-.81,f,.143,g+1.23,.171,a),i.post(x,_+g+.306,f,.167,.095,.197,c),i.post(x-t*.134,_+g-.034,f,.142,.068,.072,2696997)),d&&d!==h+1){let E=n()>.5;for(let A=1;A<b.length;A++){let M=A===9||A===4?a:E&&A>5?c:l;i.panel(p[A-1],b[A-1],b[A],p[A],M,.64+.31*n(),.75+.33*n())}}p=b}}function W2(i){let e=new at({vertexColors:!0,roughness:.92,side:ut});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
`+t.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vSurface=position;
  `),t.fragmentShader=`varying vec3 vSurface;uniform sampler2D wearAtlas;
`+t.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 local=vec2(vSurface.x*.76+vSurface.z*.63,vSurface.y-.12*vSurface.z);
   vec4 corrosion=texture2D(wearAtlas,local*vec2(.42,.13));
   vec4 grit=texture2D(wearAtlas,local*vec2(2.9,2.38));
   float gritAmount=.64*corrosion.b+.28*grit.b+.08*grit.r;
   float metal=1.-smoothstep(.017,.115,abs(diffuseColor.r-diffuseColor.g));
   float rust=smoothstep(.58,.71,gritAmount)*metal;
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.055,.016),rust*.82);
   diffuseColor.rgb*=.47+.93*gritAmount+.11*grit.r;
  `)},e}function*X2(i,e,t,n,r){let s=Yp(),o=ro(38708+i),a=!1,l=Yp(),c=ro(i+9476),h=ro(8517+i),u=[],p=hr(i),d=i<2e3||i>5900&&i<8100,m=ro(11689+i*23);i>=0&&i<wn&&p<.65&&(i===0?(Gh(l,19,1,m),Gh(l,74,-1,m)):m()<(d?.67:.32)&&Gh(l,i+7+m()*67,m()>.5?1:-1,m));for(let v of[-1,1]){for(let x=0;x<e;x+=12){let f=i+x;f>=0&&f<=wn&&Nn(f-46)>4&&Nn(f-1e3*Math.round(f/1e3))>3&&G2(l,f,v)}if(yield,p<.5&&o()<(d?.81:.24)){let x=i+o()*e,f=Ut(x)+v*(d?164+o()*51:184+o()*65),_=d?41+o()*44:22+o()*26,w=d?2+Math.floor(o()*3):2;for(let g=0;g<w;g++){let y=f+v*o()*25,b=-x+o()*90-45,E=g===0?34+o()*19:14+o()*19;k2(s,o,y,b,_*(1-g*.17)+o()*3,E),a=!0}}for(let x=0;x<48;x++){x%16===0&&(yield);let f=i+c()*e,_=dn(f)+.78+c()**2*19,w=Ut(f)+_*v,g=.11+c()**2*(_<dn(f)+4?.29:.76);if(x%3===0&&p<.8){let y=2+c()*3;for(let b=0;b<y;b++){let E=w+c()-.5,A=f+c()-.5;V2(l,c,E,Me(E,A)-.045,-A,.15+c()*.77)}}else if(p<.5||c()>.57){let y=1+c()*2.3;for(let b=0;b<y;b++){let E=w+c()-.5,A=f+c()-.5;Zp(l,c,E,Me(E,A)-g*.21,-A,g,c()>.42?10049332:12748883),g*=.47}}}}if(p<.7)for(let v=0;v<28;v++){v===14&&(yield);let x=i+h()*e,f=(h()>.5?-1:1)*(dn(x)-1.73+h()*5.26),_=.047+h()**2*.102,w=5+h()*12;for(let g=0;g<w;g++){let y=x+(h()-.5)*4.3,b=Ut(y)+f+h()+h()-1,E=_*(.21+.81*h()**2);Zp(l,h,b,Me(b,y)-E*.34,-y,E,h()>.41?9133888:11501914)}}for(let v=Math.ceil(i/1e3)*1e3;v<i+e;v+=1e3)v>=0&&v<=wn&&u.push(H2(l,v===0?46:v,n));if(yield,a){let v=s.finish(r);v.castShadow=v.receiveShadow=!1,u.push(v),yield}return u.push(l.finish(t)),u}function Jp(i){let e=L2(),t=B2(e),n=z2(e),r=W2(e),s=120,o=new Map,a=new Map,l=new Map;function*c(h){let u=h*s,p=yield*O2(u,s,t),d=yield*X2(u,s,r,a,n);return[p,...d]}return(h,u=Ut(h))=>{let p=Math.floor(h/s);for(let[v,x]of o)if(v<p-1||v>p+5){for(let f of x)i.remove(f),f.geometry.dispose();o.delete(v)}for(let v of l.keys())(v<p-1||v>p+5)&&l.delete(v);for(let v=p-1;v<=p+5;v++)if(!o.has(v)){l.has(v)||l.set(v,c(v));let x=l.get(v),f=x.next();if(v<=p+2)for(;!f.done;)f=x.next();if(f.done&&(o.set(v,f.value),i.add(...f.value),l.delete(v)),v>p+2)break}let d=u-Ut(h),m=Math.sign(d)*oo(0,Nn(d)-20)*Jn((Nn(d)-20)/20);for(let v of o.values())for(let x of v)x.material===n&&(x.position.x=m)}}var{min:ma,max:q2,abs:Hh,sin:Yc,cos:Y2,hypot:Z2,random:An}=Math;function J2(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let h=Math.floor(l),u=Math.floor(c),p=l-h,d=c-u;p=p*p*(3-2*p),d=d*d*(3-2*d);let m=h&255,v=h+1&255,x=(u&255)*256,f=(u+1&255)*256;return(s[x+m]*(1-p)+s[x+v]*p)*(1-d)+(s[f+m]*(1-p)+s[f+v]*p)*d}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let h=(c-128)/128,u=(l-128)/128,p=0,d=.77,m=2*h+o(h*3,u*3)*.62,v=2*u+o(u*3,h*3)*.62;for(let _=0;_<6;_++){p+=d*(o(m+23,v+16)-.5),d*=.57;let w=m;m=m*1.61-v*1.23,v=w*1.23+v*1.61}let x=h*h+u*u,f=q2(0,1-x);t[l*256+c]=Ne((f+p*.92-.19)*f*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let h=l*256+c,u=h*4;e[u]=Ne(128+(t[h-1]-t[h+1])*860,0,255),e[u+1]=Ne(128+(t[h-256]-t[h+256])*860,0,255),e[u+2]=r()*255,e[u+3]=t[h]*255}let a=new Pn(e,256,256);return a.magFilter=Vt,a.minFilter=on,a.generateMipmaps=!0,a.needsUpdate=!0,a}function $p(i,e,t){let n=t?9e3:1900,r=t?new $e:new Hn,s=t?Qe:Qt,o=new s(new Float32Array(n*4),4).setUsage(wt),a=new s(new Float32Array(n*4),4).setUsage(wt),l=new s(new Float32Array(n*4),4).setUsage(wt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new Qe(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new He([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new ft({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
   attribute vec4 spawn,launch,state;
   uniform vec3 sun,pace;
   uniform float clock,px;
   varying vec4 pigment;
   varying vec2 uvP,illum;
   void main(){
    float age=clock-spawn.w,life=age/launch.w;
    if(age<0.||life>=1.){gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=1.;return;}
    float r=state.x;
    vec3 p=spawn.xyz;
    float dense=state.w;
    ${t?`
    p+=launch.xyz*age;p.y-=4.905*age*age;
    vec4 mv=viewMatrix*vec4(p,1.);
    // Project the ballistic velocity relative to the chase camera. Short
    // streaks fan out naturally under perspective, even driving straight.
    vec3 vel=mat3(viewMatrix)*(launch.xyz-pace-vec3(0.,9.81*age,0.));
    float scale=px/max(.25,-mv.z);
    vec2 travel=(vel.xy+mv.xy*vel.z/max(.25,-mv.z))*vec2(1.,-1.);
    float size=scale*state.y;
    float smear=min(size*2.25,length(travel)*scale*.0024);
    gl_PointSize=clamp(size+smear,1.,18.);
    uvP=normalize(travel+vec2(.0001));
    illum=vec2(max(1.,gl_PointSize/max(1.1,size)),r);
    float a=(1.-life*life)*smoothstep(.12,1.15,size)*smoothstep(1.6,4.6,-mv.z);
    float glint=smoothstep(.85,.99,r)*(.6+.4*cos(age*61.+r*110.));
    vec3 tint=mix(vec3(.13,.047,.013),vec3(.95,.58,.28),r*r);
    pigment=vec4(tint+vec3(.87,.59,.42)*glint,a*state.z);
    `:`
    // Light fines rapidly shed their forward speed. Ejected clumps retain
    // more momentum and return to the road on a low parabolic trajectory.
    float drift=(1.-exp(-age*3.6))*.278;
    p+=launch.xyz*mix(drift,age*.84,dense);
    p.y+=mix(age*(.74+r*.74),-4.905*age*age,dense);
    p.x+=age*age*(.38+.46*r)*(1.-dense);
    vec4 mv=viewMatrix*vec4(p,1.);
    float w=state.y+age*mix(3.24,1.63,dense);
    vec2 shape=position.xy*vec2(1.06,.75+r*.34);
    mv.xy+=w*shape;
    float th=6.283*r+age*(r-.5)*2.22;
    float s=sin(th),c=cos(th);
    mat2 spin=mat2(c,s,-s,c);
    uvP=spin*position.xy+.5;
    vec3 light=mat3(viewMatrix)*sun;
    illum=spin*light.xy;
    float glow=pow(max(0.,dot(normalize(p-cameraPosition),sun)),4.);
    float fade=smoothstep(1.2,5.15,-mv.z)*(1.-smoothstep(90.,166.,-mv.z));
    float rise=smoothstep(.0,.36,life);
    vec3 dark=vec3(.226,.096,.033);
    vec3 amber=vec3(.765,.413,.177);
    vec3 pale=vec3(.99,.705,.436);
    vec3 base=mix(mix(amber,pale,.27+.62*rise),mix(dark,amber,r),dense);
    float shade=.85+.25*r+.18*glow+.12*shape.y;
    float a=state.z*fade*(1.-life)*(1.-life*.64);
    pigment=vec4(base*shade,a);
    `}
    gl_Position=projectionMatrix*mv;
   }`,fragmentShader:`
   varying vec4 pigment;
   varying vec2 uvP,illum;
   uniform sampler2D cloud;
   void main(){
   ${t?`
    vec2 q=gl_PointCoord-.5;
    vec2 local=vec2(dot(q,uvP),dot(q,vec2(-uvP.y,uvP.x))*illum.x);
    float d=length(local)+abs(local.x+local.y)*.14;
    if(d>.55)discard;
    float shade=1.-q.y*.81+q.x*.54;
    gl_FragColor=vec4(pigment.rgb*shade,pigment.a*(1.-smoothstep(.34,.55,d)));
   `:`
    vec4 field=texture2D(cloud,uvP);
    float alpha=field.a*pigment.a;
    if(alpha<.004)discard;
    vec2 norm=field.rg-.502;
    float lit=1.+dot(illum,norm)*.69+(field.b-.5)*.09;
    gl_FragColor=vec4(pigment.rgb*lit,alpha);
   `}
   #include <colorspace_fragment>
   }`}),h=t?new Ir(r,c):new Ze(r,c);h.frustumCulled=!1,h.renderOrder=t?5:4,i.add(h);let u=0,p=0;return{add(d,m,v,x,f,_,w,g,y,b,E){let A=u++%n;o.setXYZW(A,d,m,-v,e.clock.value-E),a.setXYZW(A,x,f,_,w),l.setXYZW(A,t?An()**.68:An(),g,y,b),p++},update(){if(!p)return;let d=ma(n,u);t?r.setDrawRange(0,d):r.instanceCount=d;for(let m of[o,a,l])m.needsUpdate=!0;p=0},clear(){u=p=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function $2(i,e){let n=new $e,r=new Uint16Array(2200*6),s=new Qe(new Float32Array(2200*12),3).setUsage(wt),o=new Qe(new Float32Array(2200*16),4).setUsage(wt);for(let p=0;p<2200;p++){let d=p*4;r.set([d,d+1,d+2,d+2,d+1,d+3],p*6)}n.setIndex(new Qe(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new ft({transparent:!0,uniforms:e,depthWrite:!1,side:ut,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
    void main(){
     vec4 mv=viewMatrix*vec4(position,1.);
     stamp=vec3(info.xy,(1.-smoothstep(2.,4.,clock-info.z))*info.w*(1.-smoothstep(56.,114.,-mv.z)));
     gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`varying vec3 stamp;
   void main(){
    float u=stamp.x,v=stamp.y,t=abs(u);
    float ripple=sin(v*17.+u*5.)*.028+sin(v*51.)*.017;
    float edge=t+ripple;
    float cut=1.-smoothstep(.39,.66,edge);
    float rib=1.-smoothstep(.04,.24,abs(edge-.68));
    float tread=abs(fract(v*6.4+t*.33+step(0.,u)*.32)-.5);
    float bite=(1.-smoothstep(.11,.28,tread))*(1.-smoothstep(.12,.66,fwidth(v)*6.4));
    float shade=cut*(.2+.15*bite)+.12*rib;
    vec3 tint=mix(vec3(.123,.057,.026),vec3(1.,.76,.49),step(0.,u)*rib);
    gl_FragColor=vec4(tint,shade*stamp.z);
    #include <colorspace_fragment>
   }`});a.forceSinglePass=!0;let l=new Ze(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,h=!1;function u(p,d,m,v){let x=d.x+m*.302*d.cy,f=d.s-m*.302*d.sy;s.setXYZ(p,x,Me(x,f)+.023,-f),o.setXYZW(p,m,d.travel,e.clock.value,v)}return{add(p,d,m){let v=c++%2200*4;u(v,p,-1,m),u(v+1,p,1,m),u(v+2,d,-1,m),u(v+3,d,1,m),h=!0},update(){h&&(n.setDrawRange(0,ma(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,h=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function Kp(i){let e={cloud:{value:J2()},clock:{value:0},px:{value:720},pace:{value:new B},sun:{value:new B(42,29,-33).normalize()}},t=$p(i,e,!1),n=$p(i,e,!0),r=$2(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function h(u,p,d,m,v=u.i===0){if(p<=0)return;let x=u.land>.16&&u.land>(o[u.i]||0)+.055;o[u.i]=u.land;let f=Yc(u.yaw),_=Y2(u.yaw),w=u.model===1||u.model===3?1.37:1.327;v&&e.pace.value.set(u.vx,u.vy,-u.v*_);let g=Ne((Hh(u.x-Ut(u.s))-dn(u.s)+2)/4,0,1),y=Ne((u.vx-u.v*f)/6,-1,1),b=Ne(Hh(y)+Hh(u.steer)*.42,0,1.35),A=Ne(u.v/46,0,1.19)*(.86+g*.64+u.boost*.33+b*.44)*(1-hr(u.s)*.66);for(let M=0;M<4;M++){let S=m?.[M],R=u.i*4+M,C=S?.d??(M<2?-1:1),T=S?.z??(M%2?w:-w),I=T>0,U=S?.contact,L=U?.x??u.x+C*.93*_-T*f,J=U?.s??u.s-T*_-C*.93*f,W=U?.y??Me(L,J),re=U?.load??1;if((U?U.gap>.052||re<=0:u.y-T*Yc(u.pitch)+C*.93*Yc(u.roll)-W>.237)||u.v<1.6&&!x){s[R]=null;continue}let k=s[R],G=k?Z2(J-k.s,L-k.x):0;(G>9||k&&J<k.s)&&(k=null);let X=k?k.travel+G:0,se=(x||!k&&(u.land>.135||re>1.48))&&e.clock.value-(a[R]??-1)>.16;se&&(a[R]=e.clock.value);let ne=s[R]={x:L,s:J,sy:f,cy:_,travel:X,y:W},V=Ne(.42+.58*re+.21*C*y,.33,1.38);k&&G>.002&&r.add(k,ne,(I?.84:.34)*(.78+g*.29+b*.21)*V);let z=(k?G:ma(u.v*p,.6))*V,ie=ma(1.65,(I?1:.56)*A*V),q=Math.floor(An()+z*(v?7.6:d?2.9:1.17)*(I?1:.42)+(se?v?18:d?9:4:0)),$=d?Math.floor(An()+z*(v?68:7)*(I?1:.24)*(1+b*.33)+(se?v?138:39:0)):0;for(let de=0;de<q+$;de++){let ae=de>=q,F=ae||An()<(v?.71:I?.52:.37),Ce=k&&!se?An():0,be=(An()-.5)*.36,Te=L+(k?(k.x-L)*Ce:0)+be*_,ye=J+(k?(k.s-J)*Ce:0)-be*f,Ie=W+(k?(k.y-W)*Ce:0),Ae=An(),me=(se?1.85:.5+ie)*(.32+.68*Ae),Ye=F?(.17+.38*Ae)*u.v:0,tt=(C*(I?3.2:3.85)+(An()-.5)*4.2+y*2.9)*me,N=(I?An()*6:An()*4-6)*me-Ye,P=tt*_-N*f,ee=tt*f+N*_,O=(ae?5.14:F?4.2:3.25)*me+Ye*Yc(u.pitch),K=ae?.23+.39*Ae:F?.29+.31*Ae:1.28+An()*.84,H=ae?.007+.025*An()**3:(F?.62:1.27)*(.64+An()*.66)*(se?1.38:1),fe=ae?.91:(F?.81:v?.263:.323)*ma(1.2,ie+.14)*(d?1:1.18);(ae?n:t).add(Te,Ie+.095,ye,P,O,ee,K,H,fe,+F,(se?0:Ce-1)*p)}}}return{emit:h,clear:c,update(u,p){l||(l=i.children.find(d=>d.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=u,e.px.value=p,t.update(),n.update(),r.update()}}}var{PI:Wh,sin:xr,cos:ga,abs:ao,random:K2,max:Ti,min:Jr}=Math,Qp=B;function Q2(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new en(t);return n.colorSpace=yt,n}function j2(i){let e=new Lr().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new en(s);c.mapping=Rs,c.colorSpace=yt,i.environmentIntensity=.24,i.environment=c});e.colorSpace=yt,e.wrapS=fi;let t=new ft({side:sn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
 void main(){
  vec3 d=normalize(direction);
  float az=atan(d.x,-d.z);
  vec2 uv=vec2(.5+az/3.141593,.151+asin(clamp(d.y,-1.,1.))*.94);
  vec3 sky=texture2D(photo,uv).rgb;
  sky=mix(sky,vec3(.052,.135,.215),smoothstep(.79,1.4,uv.y));
  sky=mix(vec3(.98,.61,.34),sky,smoothstep(-.085,.016,d.y));
  float rad=length(d-normalize(vec3(42.,29.,-33.)));
  sky+=vec3(1.,.77,.45)*(.077/(rad+.037)+.85*(1.-smoothstep(.012,.015,rad)));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
 }`}),n=new Ze(new Gt(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function ey(i){let e=new Pr(1,1,xi),t=new kn(1,1,{depthTexture:e,samples:0,colorSpace:yt}),n=new Ms,r=new Fr(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Le},focal:{value:0},motion:{value:0},seed:{value:0}},o=new ft({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
 uniform vec2 px;
 uniform float focal;
 // Eye distance in metres, matching the chase camera's near and far planes.
 float eye(vec2 p){return 210./(1500.-1499.86*texture2D(depthMap,p).r);}
 float coverage(float h,float rad){
  return smoothstep(.035,.42,h/rad)*(1.-smoothstep(.63,1.42,abs(h)/rad));
 }
 float cavity(vec2 offset,float z,float radius){
  float a=z-eye(coord+offset), b=z-eye(coord-offset);
  // A flat incline gives equal and opposite offsets. Only concavities collect shade.
  float ca=coverage(a,radius), cb=coverage(b,radius);
  return (ca+cb)*mix(smoothstep(0.,radius*.25,a+b),.55,smoothstep(radius,radius*2.,max(abs(a),abs(b))));
 }
 void main(){
  vec2 d=coord-vec2(.5,.56);
  float r=dot(d,d);
  vec2 v=d*(motion*smoothstep(.065,.32,r)*smoothstep(.12,.58,1.-coord.y));
  vec3 c=texture2D(frame,coord).rgb;
  float z=eye(coord);
  if(z<44.){
   float rad=clamp(z*.034,.12,.8);
   vec2 q=px*clamp(focal*rad/z,2.,64.);
   float occ=cavity(q*vec2(.23,.03),z,rad)+cavity(q*vec2(-.04,.29),z,rad)
     +cavity(q*vec2(.34,.32),z,rad)+cavity(q*vec2(-.40,.38),z,rad)
     +cavity(q*vec2(.16,.74),z,rad)+cavity(q*vec2(-.81,.16),z,rad);
   c*=1.-min(.46,.088*occ)*(1.-smoothstep(19.,44.,z));
  }
  if(length(v)>.0002){
   c=(c*2.+texture2D(frame,coord-v*.25).rgb+texture2D(frame,coord-v*.5).rgb+
     texture2D(frame,coord-v*.75).rgb+texture2D(frame,coord-v).rgb)/6.;
  }else if(z<120.){
   vec3 center=texture2D(frame,coord).rgb;
   vec3 lo=(texture2D(frame,coord+vec2(px.x,0.)).rgb+texture2D(frame,coord-vec2(px.x,0.)).rgb+
     texture2D(frame,coord+vec2(0.,px.y)).rgb+texture2D(frame,coord-vec2(0.,px.y)).rgb)*.25;
   vec3 limit=.11*c+.001;
   c+=clamp((center-lo)*.35,-limit,limit);
  }
  float lum=dot(c,vec3(.2126,.7152,.0722));
  c=mix(c,vec3(lum),.034);
  c*=mix(vec3(.90,.967,1.035),vec3(1.04,1.023,.994),smoothstep(.01,.48,lum));
  c=c*(1.033-r*.34)+vec3(.001,.003,.005)*(1.-smoothstep(.0,.16,lum));
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
  float noise=fract(52.982*fract(dot(gl_FragCoord.xy+seed,vec2(.06711,.005837))));
  gl_FragColor.rgb+=(noise-.5)*.008;
 }`});return n.add(new Ze(new It(2,2),o)),(a,l,c,h)=>{let{width:u,height:p}=i.domElement,d=u*p>36e5?0:Jr(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(u,p),s.px.value.set(1/u,1/p),s.focal.value=.5*p*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=h%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function jp(i,e,t=null){let n=new Ms,r=new rn(63,1,.14,1500),s=j2(n),o=Jp(n),a=qp(n),l=Kp(n),c=Wp(n);n.fog=new Lo(16766629,.00345);let h=new Wo(16771271,3.2);n.add(h,h.target,new Ho(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Xo,h.castShadow=!0,h.shadow.mapSize.set(2048,2048),Object.assign(h.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),h.shadow.normalBias=.014,h.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let u=Q2(64,C=>{let T=C.createRadialGradient(32,32,1,32,32,32);T.addColorStop(0,"#fff"),T.addColorStop(.55,"#ffffffb0"),T.addColorStop(1,"#ffffff00"),C.fillStyle=T,C.fillRect(0,0,64,64)}),p=new jt(new It(1,1).rotateX(-Wh/2),new St({map:u,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),d=new gt;p.frustumCulled=!1,p.instanceMatrix.setUsage(wt),p.renderOrder=-1,n.add(p);let m=ey(e),v=Hp(n),x=[],f=0,_=0,w=0,g=0,y=1,b=!1,E=0;function A(C,T=0,I=!1){y=1,g=0,E=0,I!==b&&(b=I,h.shadow.mapSize.setScalar(Jr(e.capabilities.maxTextureSize,I?4096:2048)),h.shadow.map?.dispose(),h.shadow.map=null);for(let U of x)n.remove(U.group,U.shade),U.shade.geometry.dispose(),U.shade.material.dispose(),U.dispose?.();v.reset(),l.clear(),w=_=f=0,x=C.list.map(U=>{let L=Lp(U.model,U.i===T,U.i===T?U.shockColor:null,C.series||0,!!t&&U.i===T);return L.shade=new Ze(new It(3.8,5.85,5,8).rotateX(-Wh/2),new St({color:4661526,map:u,depthWrite:!1,transparent:!0})),n.add(L.group,L.shade),L})}let M=new Qp,S=new Qp;function R(C,T,I,U,L=null){let J=innerWidth,W=innerHeight,re=Jr(3840/J,2160/W,(e.capabilities.maxTextureSize||4096)/Ti(J,W)),he=b||L?.capture?re:Jr(Ti(1,devicePixelRatio),re)*y;(e.domElement.width!==Math.floor(J*he)||e.domElement.height!==Math.floor(W*he))&&e.setDrawingBufferSize(J,W,he),o(T.s,T.x),t||a(C,T,I),c(C,T,I);let k=T.y,G=T.s,X=T.x;h.position.set(X+42,k+29,-G-33),h.target.position.set(X,k,-G),v.step(C,T,x,I),p.count=0;for(let q of C.list){let $=x[q.i];if($.group.visible=$.shade.visible=!q.out&&ao(q.s-G)<290&&ao(q.x-X)<290&&(!q.done||q===T),q.reboot||q.out){$.group.visible=$.shade.visible=!1,v.tumble(q,$,I);continue}if(!$.group.visible)continue;$.update(q,I);let de=Me(q.x,q.s),ae=$.shade.geometry.attributes.position,F=xr(q.yaw),Ce=ga(q.yaw);for(let be=0;be<ae.count;be++){let Te=ae.getX(be),ye=ae.getZ(be);ae.setY(be,Me(q.x+Te*Ce-ye*F,q.s-Te*F-ye*Ce)-de)}if(ae.needsUpdate=!0,$.shade.position.set(q.x,de+.048,-q.s),$.shade.rotation.y=-q.yaw,$.shade.material.opacity=.73/(1+Ti(0,q.y-de)*2.5),ao(q.s-G)<50)for(let be of $.tires){let Te=be.contact;if(!Te||Te.gap>.22)continue;let ye=Math.sqrt(1-Te.gap/.22)*(.86+.14*Jr(Te.load,1.6));d.position.set(Te.x,Te.y+.035,-Te.s);let Ie=Math.atan2(Me(Te.x,Te.s+.38)-Me(Te.x,Te.s-.38),.76),Ae=Math.atan2(Me(Te.x+.27,Te.s)-Me(Te.x-.27,Te.s),.54);d.rotation.set(Ie,-q.yaw-(be.z<0?q.steer*.37:0),Ae,"XZY"),d.scale.set(.69*ye,1,.91*ye),d.updateMatrix(),p.setMatrixAt(p.count++,d.matrix)}ao(q.s-G)<130&&ao(q.x-X)<130&&l.emit(q,I,ao(q.s-G)<24,$.tires,q===T)}p.instanceMatrix.needsUpdate=!0,l.update(I,W*he*.89);let se=1-Math.exp(-I*7);w+=(T.yaw*.78+Math.atan2(T.vx,Math.max(T.v,4))*.13-w)*se;let ne=Ne((T.v-10)/55,0,1);f+=(T.boost-f)*se;let V=U===1?13.1:U===4?7.35+.49*ne+.4*f:10.36+.48*ne+.29*f,z=U===1?6.07:U===4?2.83+.25*ne:3.98+.32*ne,ie=.091*v.shake+.049*T.hit+.034*T.land;if(L){let q=L.angle-T.yaw,$=L.dist*Math.cos(L.elev),de=X+$*xr(q),ae=G-$*ga(q);r.position.set(de,Ti(k+1.05+L.dist*xr(L.elev),Me(de,ae)+.22),-ae),M.set(X,k+1.03,-G)}else if(U===2)r.position.set(X+8.93,k+1.33,-G+3.2+2.8*xr(C.t*1.12)),r.position.y=Ti(r.position.y,Me(r.position.x,-r.position.z)+.32),M.set(X,k+1.03,-G+.55);else if(U===3){let q=Ne(C.t/5.8,0,1),$=12+xr(Wh*q)*4;r.position.set(X-$,Ti(Me(X-$,G+18-35*q)+1.5,k+1.45),-G-18+35*q),M.set(X,k+1.02,-G-.47)}else{let q=X-V*xr(w),$=G-V*ga(w),de=Ti(k+z+.16*f,Me(q,$)+1.34);for(let F=2;F<6;F++){let Ce=F/6,be=Me(X+Ce*(q-X),G+Ce*($-G));de=Ti(de,k+1+(be+.48-k-1)/Ce)}r.position.set(q,de,-$);let ae=Me(X+xr(w)*14,G+14*ga(w))-Me(X,G);_+=(Ne(ae*.52,-1.12,1.07)-_)*se,M.set(X+xr(w)*11,k+1.28+_-Ti(0,de-k-z-.16*f)*11/V,-G-11*ga(w))}L||v.follow(T,r,M),L||(r.position.y+=ie*(K2()-.5)*4),r.fov=L?34:U===3?23:U===2?40:(U===1?64:U===4?54:58)+ne*8.5+f*5.5,t&&(r.aspect=J/W,t.view(r,M,x[0].group,I)),r.aspect=J/W,r.updateProjectionMatrix(),r.lookAt(M),!L&&!t&&r.rotateZ(-T.steer*.022),s.position.copy(r.position),v.update(I,r),L||y>.72?m(n,r,L||U===2||U===3?0:ne*ne*.009+f*.024,C.t):e.render(n,r),!b&&!L&&I>.001&&(g=g*.95+Jr(.08,I)*.05,E++,E>42&&g>.031&&y>.53&&(y=Ti(.53,y*.84),E=0,g=.019),E>220&&g<.018&&y<1&&(y=Jr(1,y/.84),E=0,g=.021))}return{quality:!0,reset:A,replay(){w=_=f=0,v.reset(),l.clear()},draw:R,project(C){return S.set(C.x,C.y+3,-C.s).project(r),S.z<1&&S.z>0?[(S.x+1)*innerWidth/2,(1-S.y)*innerHeight/2]:null}}}function e0(){let i,e,t,n,r,s=!1,o=0,a=1;function l(m){s=!!m,e&&e.gain.setTargetAtTime(s?0:.69,i.currentTime,.012)}function c(){let m=globalThis.AudioContext||globalThis.webkitAudioContext;if(m){if(!i)try{i=new m({latencyHint:"interactive"});let v=i.createDynamicsCompressor();v.threshold.value=-13,v.knee.value=7,v.ratio.value=7,v.attack.value=.002,v.release.value=.095,e=i.createGain(),e.gain.value=0,e.connect(v).connect(i.destination);let x=(_,w)=>{let g=i.createBuffer(1,Math.round(_*i.sampleRate),i.sampleRate),y=g.getChannelData(0);for(let b=0;b<y.length;b++)y[b]=w(b/y.length);return g};r=x(2,()=>2*Math.random()-1);let f=(_,w)=>{let g=i.createBufferSource(),y=i.createBiquadFilter(),b=i.createGain();return b.gain.value=0,y.frequency.value=w,g.buffer=_,g.loop=!0,g.connect(y).connect(b).connect(e),g.start(),{gain:b.gain,rate:g.playbackRate,cut:y.frequency}};t=f(x(.32,_=>{let w=2*Math.PI*32*_+.105*Math.sin(_*16*Math.PI);return Math.tanh(Math.sin(w)+.6*Math.sin(.5*w)+.32*Math.sin(2*w)+.21*Math.sin(3.5*w))}),480),n=f(r,830),l(s)}catch{i?.close().catch(()=>{}),i=e=null;return}i.state!=="running"&&i.resume().catch(()=>{})}}function h(m,v,x,f,_,w=0,g=0){if(!i||s||i.state!=="running")return;let y=i.currentTime+g,b=m==="bandpass",E=b?i.createBufferSource():i.createOscillator(),A=b?i.createBiquadFilter():E;b&&(E.buffer=r,E.connect(A)),A.type=m,A.frequency.setValueAtTime(v,y),A.frequency.exponentialRampToValueAtTime(x,y+_);let M=i.createGain(),S=i.createStereoPanner();S.pan.value=w,M.gain.setValueAtTime(0,y),M.gain.linearRampToValueAtTime(f,y+.002),M.gain.exponentialRampToValueAtTime(1e-4,y+_),A.connect(M).connect(S).connect(e),b?E.start(y,Math.random()):E.start(y),E.stop(y+_+.005)}function u(m=0,v=0){if(!i||i.state!=="running")return;let x=i.currentTime,f=Math.min(1,Math.abs(m)/54),_=.54+1.29*f+.014*Math.sin(21*x)+.009*Math.sin(13*x);if(t.rate.setTargetAtTime(_,x,.06),t.cut.setTargetAtTime(205+f*610,x,.08),t.gain.setTargetAtTime(.069+.066*f,x,.05),n.cut.setTargetAtTime(460+f*1250,x,.12),n.gain.setTargetAtTime(.019+.245*f,x,.1),v>.025&&x>=o){o=x+.28-.12*v,a*=-1;let w=.32*a,g=.38+.62*v;h("triangle",380+42*a,1130,.034*g,.175,w),h("bandpass",1220,3300,.094*g,.136,w),h("sine",413,191,.078*g,.088,w,.098),h("bandpass",3800,1840,.17*g,.074,w,.098)}}function p(){let m=.95+.1*Math.random();h("sine",199*m,66,.39,.206),h("bandpass",954,260,.48,.135),h("bandpass",7190,2740,.42,.081,.15);for(let[v,x,f,_]of[[378,.156,.325,-.12],[824,.128,.43,.18],[1397,.096,.57,-.2],[2341,.078,.34,.23],[3907,.057,.225,-.14]])h("sine",v*m,v*m*.987,x,f,_);h("bandpass",3900,1560,.18,.079,-.22,.045)}function d(){h("sine",980,1560,.119,.105,.1),h("sine",1410,2120,.1,.16,-.1,.067)}return{start:c,update:u,hammer:p,success:d,mute:l}}var Zc=B,{sin:Ai,cos:xa,PI:t0}=Math,n0=new Zc(0,1,0);function i0(){let i=new bt;i.name="Pit mechanic";function e(k,G=.55,X=.34){return new at({color:k,metalness:G,roughness:X})}let t=e(16755721,.29,.28),n=e(16767064,.26,.26),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),h=new St({color:5303551}),u=new St({color:16121855}),p=new St({color:16731672}),d=new Map;function m(k,G=0,X=0,se=0){let ne=new bt;return ne.position.set(G,X,se),k.add(ne),ne}function v(k,G,X,se,ne,V){let z=new Ze(G,X);return z.position.set(se,ne,V),k.add(z),z.castShadow=!X.isMeshBasicMaterial,z.receiveShadow=!0,z}function x(k,G){return d.has(k)||d.set(k,G()),d.get(k)}function f(k,G,X,se,ne,V,z,ie,q=0){let $=q?x([V,z,ie,q].join(),()=>new Gs(V,z,ie,2,q)):x("cube",()=>new Kt),de=v(k,$,G,X,se,ne);return q||de.scale.set(V,z,ie),de}function _(k,G,X,se,ne,V,z,ie="y",q=16){let $=v(k,x("tube"+q,()=>new mi(1,1,1,q)),G,X,se,ne);return $.scale.set(V,z,V),ie==="x"&&($.rotation.z=t0/2),ie==="z"&&($.rotation.x=t0/2),$}function w(k,G,X,se,ne,V){let z=v(k,x("sphere",()=>new Gt(1,18,12)),G,X,se,ne);return z.scale.setScalar(V),z}function g(k,G,X){k.position.copy(G),k.scale.y=k.position.distanceTo(X),k.quaternion.setFromUnitVectors(n0,y.subVectors(X,G).normalize())}let y=new Zc;function b(k,G,X=t){let se=m(k);return _(se,s,0,.5,0,G*.65,1),_(se,r,0,.42,0,G,.67),_(se,X,0,.36,0,G*1.08,.42),_(se,l,0,.68,0,G*1.09,.065),se}let E=m(i),A=m(E),M=m(A,0,.148,-.028);_(A,r,0,-.101,0,.077,.081),_(A,s,0,-.114,0,.083,.015),f(A,o,0,0,0,.202,.185,.161,.042),f(A,t,0,.009,-.027,.211,.153,.148,.035),f(A,r,0,-.014,-.099,.092,.061,.016,.009);for(let k=0;k<4;k++)f(A,k===3?n:h,-.029+.019*k,-.014,-.109,.011,.022,.003);f(A,r,0,.015,.081,.16,.14,.056,.012);for(let k=-2;k<=2;k++)f(A,s,0,.019+k*.018,.109,.113,.007,.013);for(let k of[-1,1])_(A,l,k*.076,.01,.084,.019,.143),_(A,o,k*.076,.054,.084,.022,.019),_(A,s,k*.112,.025,0,.039,.048,"x"),_(A,r,k*.14,.025,0,.035,.012,"x");_(A,r,0,.102,-.025,.058,.071),_(A,l,0,.105,-.025,.062,.016),f(M,r,0,.035,0,.291,.145,.143,.036),f(M,t,0,.059,.013,.31,.141,.142,.038),f(M,n,0,.108,-.041,.311,.026,.114,.012),f(M,r,0,.074,.083,.195,.052,.012,.005);for(let k=-3;k<=3;k++)f(M,k===-3?p:k===3?h:o,k*.023,.073,.09,.012,.026,.004);let S=[];for(let k of[-1,1]){let G=m(M,k*.073,.032,-.066);_(G,r,0,0,0,.072,.065,"z",32),_(G,s,0,0,-.028,.065,.018,"z",32),_(G,o,0,0,-.039,.059,.009,"z",32),_(G,c,0,0,-.044,.053,.009,"z",32);let X=m(G,0,0,-.049);S.push(X),_(X,h,0,0,0,.034,.006,"z",32),_(X,r,0,0,-.004,.026,.005,"z",32),_(X,c,0,0,-.007,.018,.005,"z"),w(X,u,-.011,.014,-.011,.008),w(X,u,.007,-.004,-.011,.003),f(G,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=k*.089,_(M,o,k*.155,.038,.009,.042,.025,"x"),_(M,s,k*.17,.038,.009,.028,.013,"x"),_(M,r,k*.18,.038,.009,.012,.013,"x",6)}let R=m(M,-.109,.127,.04);_(R,o,0,.011,0,.014,.024),_(R,s,0,.065,0,.004,.105),w(R,p,0,.117,0,.014);let C=[];for(let k of[-1,1])for(let G of[-1,1]){let X=m(E);f(X,a,0,.011,0,.083,.022,.103,.008),f(X,t,0,.027,0,.08,.028,.091,.009);for(let ne of[-1,1])f(X,s,.023*ne,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(X,r,0,.049,0,.023);let se=m(E);_(se,o,0,0,0,.033,.054,"x"),_(se,s,k*.028,0,0,.022,.013,"x"),_(se,r,k*.037,0,0,.011,.006,"x",6),C.push({s:k,front:G,foot:X,knee:se,upper:b(E,.019,o),lower:b(E,.021)})}let T=m(i);f(T,o,0,0,0,.061,.081,.082,.009);for(let k of[-1,1])_(T,s,0,k*.044,0,.047,.025,"y",8),_(T,r,0,k*.04,0,.048,.006,"y",8),_(T,s,k*.031,0,0,.013,.008,"x",6);_(T,t,0,0,.128,.017,.196,"z"),_(T,r,0,0,.067,.021,.039,"z"),_(T,a,0,0,.219,.022,.113,"z"),_(T,l,0,0,.277,.025,.011,"z");let I=[];for(let k of[-1,1]){let G=m(i),X=m(i);_(X,o,0,0,0,.032,.054,"x"),_(X,l,k*.03,0,0,.024,.012,"x"),f(G,r,0,0,0,.069,.054,.061,.014);for(let se=-1;se<=1;se++)f(G,s,-k*.014,.011,se*.023,.056,.031,.019,.005),f(G,o,-k*.041,-.004,se*.023,.018,.027,.019,.005);f(G,t,k*.029,0,0,.025,.05,.06,.009),I.push({hand:G,elbow:X,s:k,upper:b(i,.022,o),fore:b(i,.024)})}let U=[];for(let k=0;k<18;k++){let G=f(i,k%3?n:u,0,0,0,.003,.025,.003);G.material=k%3?p:u,G.castShadow=!1,U.push(G)}let L=new Ur(16752949,0,.73,2);L.position.set(.037,.075,-.36),i.add(L);let J=new Zc,W=new Zc;function re(k,G,X,se){let ne=k*15,V=Ai(ne),z=V*se;E.visible=!X,A.position.set(.014*z,.342-.044*G+.012*se*xa(ne*2)+.003*Ai(k*4),-.05*G),A.rotation.set(-.13*G-.08*se,.12*z,.058*z),M.rotation.set(-.18-.24*G+.038*Ai(k*5),.16*Ai(k*3.4),-.07*z+.047*Ai(k*3)),R.rotation.set(.22+.21*se+.16*Ai(k*17),0,.15*Ai(k*12));for(let q of S)q.position.x=.009*Ai(k*3.4),q.position.y=-.005-.006*G,q.scale.y=1-.92*Math.pow(Math.max(0,xa(k*2.6)),170);for(let{s:q,front:$,foot:de,knee:ae,upper:F,lower:Ce}of C){let be=q*$*se,Te=.057*he(V*be);de.position.set(.153*q,Te,.117*$+.061*xa(ne)*be),ae.position.set(.195*q,.169+.51*Te-.023*G,.092*$+.042*xa(ne)*be),J.set(.048*q,-.105,.05*$).applyQuaternion(A.quaternion).add(A.position),g(F,J,ae.position),W.copy(de.position),W.y+=.049,g(Ce,ae.position,W)}T.position.set(.038+.087*(1-G),.058+.332*(1-G)+.008*z,-.364+.089*(1-G)),T.rotation.set(.96-1.29*G,.41,0,"YXZ");for(let{s:q,elbow:$,hand:de,upper:ae,fore:F}of I)J.set(q*.126,.025,0).applyQuaternion(A.quaternion).add(A.position),q===1?(de.position.set(.013,0,.215).applyQuaternion(T.quaternion).add(T.position),de.quaternion.copy(T.quaternion),$.position.set(.231,.239-.091*G,-.039+.024*z)):(de.position.set(-.148,.058+.054*(1-G)+.023*z,-.241+.048*z),de.rotation.set(-.24+.09*z,.4,.76),$.position.set(-.235,.216-.057*G,-.071+.025*z)),g(ae,J,$.position),g(F,$.position,de.position);let ie=Math.max(0,G*10-9);L.intensity=.19*ie;for(let q=0;q<U.length;q++){let $=U[q],de=(k*7+.378*q)%1,ae=q*2.4;$.visible=ie>.005,$.visible&&(y.set(xa(ae),.5+Ai(q*21)*.4,Ai(ae)),$.position.copy(y).multiplyScalar(de*.19).add(J.set(.038,.018-.049*de*de,-.365)),$.quaternion.setFromUnitVectors(n0,y.normalize()),$.scale.set(.003,.028,.003).multiplyScalar(ie*(1-de)))}}function he(k){return Math.max(0,k)}return re(0,0,!1,0),{group:i,update:re}}var{sin:vr,cos:ty,atan:Xh,hypot:ny,exp:Jc,max:iy,min:r0}=Math,Ei=i=>i<=0?0:i>=1?1:i*i*(3-2*i),qh=B,va=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]];function ry(i){let e=new bt,[t,n]=va[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(h,u,p,d,m,v,x){let f=new Ze(new Kt(u,p,d),new at({color:h,metalness:.62,roughness:.38}));return f.position.set(m,v,x),f.castShadow=f.receiveShadow=!0,e.add(f),f}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let h=-2;h<=2;h++)o.push(r(1053206,.141,.011,.014,0,.047,h*.032));for(let h of[-.107,.107])for(let u of[-.079,.079])r(13814716,.021,.014,.021,h,.048,u);let a=new St({color:16740373,transparent:!0,depthWrite:!1}),l=new Ze(new ko(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(h,u,p){l.visible=p&&u<3,l.scale.setScalar(1+.056*vr(h*7)),a.color.setHex(u===3?5701083:p?16757270:16726018),a.opacity=p?.88+.12*ty(h*6):.85,s.rotation.z=(3-u)*.093,s.position.y=.032+.008*(3-u),s.material.color.setHex(u===3?8958140:7360580),o.forEach((d,m)=>{d.rotation.y=vr(m*4)*(3-u)*.067,d.position.y=.047+.007*(3-u)})}}}function s0(i){let e=op([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=i0(),r=va.map((L,J)=>ry(J)),s=new bt;s.add(n.group,...r.map(L=>L.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,h=0,u=0,p=0,d=0,m=0,v=-1,x=0,f=0,_=0,w=!1,g=0,y=0,b=0,E=[0,2,1];function A(L=!0){a=e.t=0,l=c=-10,v=-1,h=u=f=x=b=_=0,w=!1,Object.assign(o,{demo:L,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),g=-.11,y=-.675,t.s=38,t.hp=19,t.v=25,M(0)}function M(L){L<0||L>2||(v=-1,o.idx=L,d=g,m=y,p=a,u=.32+ny(va[L][0]-.11-g,va[L][1]+.36-y)*.71,x=a+u,o.turn=o.look=0)}function S(L){if(L==="demo"){A(!0);return}if(L==="restart"){A(!1);return}if(L==="drive"){o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let J=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}J&&L!=="camera"&&(o.mode="eyes"),L==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(L==="left"||L==="right")&&M((o.idx+(L==="left"?2:1))%3),typeof L=="number"&&M(L)}A();function R(L,J={}){a+=L,e.t=a,t.s>=938?(A(o.demo),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",_=Ei((a-4.15)/.6)*(1-Ei((a-5.25)/.6)),(b===0&&a>5.72||b===1&&a>8.64)&&(b++,M(E[b]))):_=0,o.look+=((J.look||_||0)-o.look)*(1-Jc(-L*9)),o.turn+=((J.turn||0)-o.turn)*(1-Jc(-L*8));let W=o.mode==="drive";h=Ne(h+(W?-L:L)*1.38,0,1);let re=va[o.idx],he=Ei((a-p)/u);g=d+(re[0]-.038-d)*he,y=m+(re[1]+.36-m)*he;let k=!W&&he===1&&h>=1&&o.look<.38&&Math.abs(o.turn)<.55,G=o.demo?a>1.79&&a>x+.24:J.hit;k||(v=-1),k&&G&&a-l>.354&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),o.fix[o.idx]++,t.hp=r0(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0));let X=v>=0?.88*Ei((a-v)/.127):1-Ei((a-c)/.276);o.hit=X,o.done=w,o.moving=he<1||h<1,o.label=re[2];let se=o.moving?1:0,ne=Ei(h),V=-.31+(y+.31)*ne,z=.102*(1-Ei((Math.abs(g)-.26)/.13))*(1-Ei((-V-1.03)/.22));n.group.position.set(g*ne,1.133+.063*(V+1.5)+z+.012*se*vr(24*a),V),n.group.visible=h>.015,n.group.scale.setScalar(iy(.01,ne)),n.update(a,X,o.mode==="eyes"&&h>.8,se),r.forEach(($,de)=>$.update(a,o.fix[de],de===o.idx)),o.speed=t.v,o.time=a,W&&!o.demo?(f=Ne(f+(J.steer||0)*L*7,-6.3,6.3),t.v=Ne(t.v+(J.gas?10:J.brake?-14:0)*L,12,39)):(f*=Jc(-L*1.5),t.v+=(25+2*vr(a*.85)-t.v)*(1-Jc(-L*1.5))),t.s+=L*t.v,o.distance=r0(900,t.s-38);let ie=[f,-4.8,4.8,-4.4],q=[0,-35+a*6,46-a*4,28+a*2];for(let $ of e.list){let de=$.i;$.s=t.s+q[de],de&&($.v=t.v+[0,6,-4,2][de]),$.x=Ut($.s)+ie[de]+(de?.36*vr(a+de):0),$.y=Me($.x,$.s),$.yaw=Xh(ri($.s))+(de||!W?0:(J.steer||0)*.113),$.pitch=Xh((Me($.x,$.s+1)-Me($.x,$.s-1))*.5),$.roll=Xh((Me($.x+.9,$.s)-Me($.x-.9,$.s))*.556),$.vx=$.v*vr($.yaw),$.steer=Ne(ri($.s+6)-ri($.s-6),-.5,.5)}i.update(t.v,se*(W?0:1))}let C=new qh,T=new qh,I=new qh;function U(L,J,W){let re=W.children[0];if(s.parent!==re&&re.add(s),re.updateWorldMatrix(!0,!0),o.mode==="eyes"&&h>.8){let k=n.group.position;C.set(k.x,k.y+.51+.004*vr(a*19),k.z+.065),T.set(k.x+.032+.6*o.turn,k.y+.113+.455*o.look,k.z-.382),L.fov=70,L.near=.026}else if(o.mode==="drive")C.set(0,3.54,7.4),T.set(0,1.16,-7.8),L.fov=57,L.near=.14;else{let k=o.demo?1-Ei((a-.22)/2.04)+Ei((a-12.1)/2.6):.105,G=vr(a*.43)*.27;C.set(-1.71-1.7*k+G,2.03+.58*k,-3.33-2.72*k),T.set(-.075,1.395-.32*k,-1.03+.96*k),L.fov=37,L.near=.074}L.position.copy(re.localToWorld(C)),J.copy(re.localToWorld(T)),L.lookAt(J),L.updateProjectionMatrix(),L.updateMatrixWorld(),o.marks=r.map(({part:k})=>(I.set(0,.104,0),k.localToWorld(I).project(L),[(1+I.x)*50,(1-I.y)*50,I.z]))}return{sim:e,p:t,state:o,view:U,update:R,act:S}}var zt=i=>document.getElementById(i),o0=[...document.querySelectorAll(".mark")],$c=new Set,Ki=i=>$c.has(i),lo=!1,$h=!1,a0=[],Yh=!1,Zh=!1,l0=0,yr=!1,Kc=e0();function Jh(){$h||($h=!0,lo=!0,Kc.start(),zt("sound").textContent="Sound on")}function sy(){let i=new jo({antialias:!1,alpha:!1});i.setSize(innerWidth,innerHeight,!1);let e=s0(Kc),t=e.state,n=jp(zt("road"),i,e);n.reset(e.sim);function r(d){if(Jh(),d==="try"){e.act("restart"),e.act("camera");return}if(d==="cycle"){e.act(t.mode==="drive"?"camera":"drive");return}if(d==="hammer"){(t.demo||t.mode==="drive")&&e.act("eyes");return}e.act(d)}zt("sound").onclick=()=>{if(!$h){Jh();return}lo=!lo,Kc.mute(!lo),zt("sound").textContent=lo?"Sound on":"Sound off"},zt("replay").onclick=()=>r("demo"),zt("reset").onclick=()=>r("try"),zt("eye").onclick=()=>r("camera"),zt("exit").onclick=()=>r("cycle");let s=!1;zt("primary").onpointerdown=d=>{s=!1,!(t.demo||t.done||t.mode==="drive")&&(s=!0,Yh=!0,d.currentTarget.setPointerCapture(d.pointerId),r("hammer"))},zt("primary").onclick=d=>{if(s){s=!1;return}(t.demo||t.done||t.mode==="drive")&&r(t.done&&!t.demo&&t.mode!=="drive"?"drive":t.mode==="drive"&&!t.done&&!t.demo?"camera":"try")};function o(){Yh=!1}addEventListener("pointerup",o),addEventListener("pointercancel",o),o0.forEach((d,m)=>d.onclick=()=>r(m));let a={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"try",KeyV:"demo",Space:"hammer",Enter:"try"};addEventListener("keydown",d=>{if(d.ctrlKey||d.metaKey||d.altKey)return;let m=d.code;!a[m]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(m)||(d.preventDefault(),!d.repeat&&($c.add(m),Jh(),!(t.mode==="drive"&&["left","right"].includes(a[m]))&&a[m]&&r(a[m])))}),addEventListener("keyup",d=>$c.delete(d.code)),addEventListener("blur",()=>{$c.clear(),o()}),document.addEventListener("visibilitychange",()=>{Zh=document.hidden,Kc.mute(Zh||!lo)});function l(){let d=Array.from(navigator.getGamepads?.()||[]).find(_=>_?.connected),m=d?.buttons.map(_=>_.pressed)||[],v=d?.axes[0]||0;yr=!!d;let x=v<-.65?-1:v>.65?1:0;x&&l0===0&&t.mode!=="drive"&&r(x<0?"left":"right"),l0=x;for(let[_,w]of[[0,"hammer"],[1,"cycle"],[3,"camera"],[9,"try"],[14,"left"],[15,"right"]])m[_]&&!a0[_]&&!(t.mode==="drive"&&_>=14)&&r(w);a0=m;let f=Ki("KeyW")||Ki("ArrowUp")||m[12];return{hit:Ki("Space")||Yh||m[0],look:f?1:Math.max(0,-(d?.axes[3]||0)),turn:Math.abs(d?.axes[2]||0)>.14?d.axes[2]:0,steer:Ki("KeyA")||Ki("ArrowLeft")||m[14]?-1:Ki("KeyD")||Ki("ArrowRight")||m[15]?1:Math.abs(v)>.12?v:0,gas:f||m[7],brake:Ki("KeyS")||Ki("ArrowDown")||m[6]}}let c=(d,m)=>{zt(d).textContent!==m&&(zt(d).textContent=m)};function h(){let d=t.mode==="drive",m=t.mode==="eyes",v=t.fix.filter(x=>x===3).length;c("mode",t.demo?"\u25B6  Demo  /  Autodrive":d?"Manual drive":"Autodrive active"),c("view",m?"Unit 07   /   Optics":d?"Atlas 09   /   Chase":"Unit 07   /   Exterior"),c("hp",e.p.hp),c("repaired",v+" / 3 repaired"),zt("bar").firstElementChild.style.cssText="width:"+e.p.hp+"%;background:"+(t.done?"var(--mint)":"var(--orange)"),c("mph",Math.round(e.p.v*2.237)),c("lap","Loop "+String(t.loop).padStart(2,"0")+"   \xB7   "+Math.floor(t.distance)+" / 900 m"),c("status",t.done?"Armor restored":d?"You have the wheel":t.look>.55?"Road ahead":t.label+"   /   "+(t.moving?"Moving":t.fix[t.idx]===3?"Sealed":t.fix[t.idx]+" of 3 strikes")),c("help",t.demo?"Watch the repair or take control of the bot.":d?yr?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":t.done?"Return to the wheel or restart the test.":yr?"Left stick to move   \xB7   Right stick to look   \xB7   Hold bottom button to hammer":"A / D to move   \xB7   Hold W to look up   \xB7   Hold Space to hammer"),c("primary",t.demo||d&&t.done?yr?"Try repair \xB7 Start":"Try repair \xB7 Enter":d?"Deploy bot":t.done?"Drive":yr?"Hammer \xB7 Hold":"Hammer \xB7 Space"),zt("eye").hidden=d||t.demo,zt("exit").hidden=d||t.done||t.demo,zt("reset").hidden=t.demo,c("eye",(m?"Exterior":"Bot view")+(yr?" \xB7 Top":" \xB7 C")),c("exit",yr?"Drive \xB7 Right button":"Drive \xB7 B"),c("reset",yr?"Reset \xB7 Start":"Reset \xB7 R"),o0.forEach((x,f)=>{let[_,w,g]=t.marks[f];x.hidden=d||t.look>.36||g<0||g>1||_<4||_>96||w<17||w>85||!m,!x.hidden&&(x.style.left=_+"%",x.style.top=w-(m?15:8)+"%",x.className="mark "+(t.fix[f]===3?"fixed":f===t.idx?"active":""),x.textContent=t.fix[f]===3?"\u2713":f===t.idx?"0"+(f+1)+"  /  "+t.fix[f]+"\xB73":"0"+(f+1))})}let u=0;function p(d){let m=Math.min(.064,Math.max(.001,(d-u)*.001));u=d,Zh||(e.update(m,l()),(t.wrapped||t.time<.07)&&n.replay(),n.draw(e.sim,e.p,m,0),h(),zt("load").hidden=!0),requestAnimationFrame(p)}requestAnimationFrame(p)}try{sy()}catch(i){zt("load").innerHTML=`<div>FIELD REPAIR   /   STILL PREVIEW</div>
 <img id="preview" src="bot-exterior.jpg" alt="Repair bot on the hood">
 <div><button data-view="exterior">Exterior</button> <button data-view="hammer">Hammer</button> <button data-view="look">Look up</button></div>
 <section>For the playable loop, open in a browser with WebGL 2 and hardware acceleration enabled.</section>
 <a href="./">Back to garage</a>`;for(let e of zt("load").querySelectorAll("button"))e.onclick=()=>{zt("preview").src="bot-"+e.dataset.view+".jpg",zt("preview").alt=e.textContent};console.error(i)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
