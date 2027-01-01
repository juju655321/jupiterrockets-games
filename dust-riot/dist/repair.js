(()=>{var cd=0,uh=1,ud=2;var ha=1,hd=2,Ii=3,hi=0,cn=1,ft=2,ji=0,Hr=1,Ln=2,hh=3,fh=4,fd=5,_r=100,dd=101,pd=102,md=103,gd=104,xd=200,vd=201,yd=202,_d=203,xl=204,vl=205,bd=206,Md=207,Sd=208,wd=209,Td=210,Ad=211,Ed=212,Cd=213,Rd=214,Kl=0,Ql=1,jl=2,Wr=3,ec=4,tc=5,nc=6,ic=7,rc=0,Id=1,Pd=2,er=0,Dd=1,Ld=2,Ud=3,Fd=4,Nd=5,Bd=6,Od=7;var dh=300,Qr=301,jr=302,Js=303,sc=304,fa=306,wn=1e3,vr=1001,Ai=1002,Dn=1003,zd=1004;var da=1005;var Wt=1006,oc=1007;var un=1008;var fi=1009,ph=1010,mh=1011,$s=1012,ac=1013,Pi=1014,di=1015,Ks=1016,lc=1017,cc=1018,Qs=1020,gh=35902,xh=35899,vh=1021,yh=1022,Tn=1023,Ns=1026,js=1027,uc=1028,hc=1029,_h=1030,fc=1031;var dc=1033,pa=33776,ma=33777,ga=33778,xa=33779,pc=35840,mc=35841,gc=35842,xc=35843,vc=36196,yc=37492,_c=37496,bc=37808,Mc=37809,Sc=37810,wc=37811,Tc=37812,Ac=37813,Ec=37814,Cc=37815,Rc=37816,Ic=37817,Pc=37818,Dc=37819,Lc=37820,Uc=37821,Fc=36492,Nc=36494,Bc=36495,Oc=36283,zc=36284,kc=36285,Vc=36286;var Wo=2300,yl=2301,ml=2302,nh=2400,ih=2401,rh=2402;var kd=3200,Vd=3201;var Gc=0,Gd=1,pi="",Mt="srgb",Xr="srgb-linear",Xo="linear",vt="srgb";var Gr=7680;var sh=519,Hd=512,Wd=513,Xd=514,bh=515,qd=516,Yd=517,Zd=518,Jd=519,_l=35044,Et=35048;var Mh="300 es",ui=2e3,qo=2001;var Qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Au=Math.PI/180,bl=180/Math.PI;function yr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function rt(i,e,t){return Math.max(e,Math.min(t,i))}function Z0(i,e){return(i%e+e)%e}function Eu(i,e,t){return(1-t)*i+t*e}function Ti(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function bt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],h=n[r+3],p=s[o+0],d=s[o+1],x=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=v;return}if(h!==v||l!==p||c!==d||u!==x){let g=1-a,f=l*p+c*d+u*x+h*v,b=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let y=Math.sqrt(T),_=Math.atan2(y,f*b);g=Math.sin(g*_)/y,a=Math.sin(a*_)/y}let m=a*b;if(l=l*g+p*m,c=c*g+d*m,u=u*g+x*m,h=h*g+v*m,g===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],h=s[o],p=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+u*h+l*d-c*p,e[t+1]=l*x+u*p+c*h-a*d,e[t+2]=c*x+u*d+a*p-l*h,e[t+3]=u*x-a*h-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),h=a(s/2),p=l(n/2),d=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=p*u*h+c*d*x,this._y=c*d*h-p*u*x,this._z=c*u*x+p*d*h,this._w=c*u*h-p*d*x;break;case"YXZ":this._x=p*u*h+c*d*x,this._y=c*d*h-p*u*x,this._z=c*u*x-p*d*h,this._w=c*u*h+p*d*x;break;case"ZXY":this._x=p*u*h-c*d*x,this._y=c*d*h+p*u*x,this._z=c*u*x+p*d*h,this._w=c*u*h-p*d*x;break;case"ZYX":this._x=p*u*h-c*d*x,this._y=c*d*h+p*u*x,this._z=c*u*x-p*d*h,this._w=c*u*h+p*d*x;break;case"YZX":this._x=p*u*h+c*d*x,this._y=c*d*h+p*u*x,this._z=c*u*x-p*d*h,this._w=c*u*h-p*d*x;break;case"XZY":this._x=p*u*h-c*d*x,this._y=c*d*h-p*u*x,this._z=c*u*x+p*d*h,this._w=c*u*h+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=n+a+h;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*h+this._w*p,this._x=n*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Df.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Cu.copy(this).projectOnVector(e),this.sub(Cu)}reflect(e){return this.sub(Cu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cu=new W,Df=new kt,je=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],p=n[2],d=n[5],x=n[8],v=r[0],g=r[3],f=r[6],b=r[1],T=r[4],m=r[7],y=r[2],_=r[5],E=r[8];return s[0]=o*v+a*b+l*y,s[3]=o*g+a*T+l*_,s[6]=o*f+a*m+l*E,s[1]=c*v+u*b+h*y,s[4]=c*g+u*T+h*_,s[7]=c*f+u*m+h*E,s[2]=p*v+d*b+x*y,s[5]=p*g+d*T+x*_,s[8]=p*f+d*m+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,p=a*l-u*s,d=c*s-o*l,x=t*h+n*p+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=h*v,e[1]=(r*c-u*n)*v,e[2]=(a*n-r*o)*v,e[3]=p*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ru.makeScale(e,t)),this}rotate(e){return this.premultiply(Ru.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new je;function Sh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Bs("canvas");return i.style.display="block",i}var Lf={};function Os(i){i in Lf||(Lf[i]=!0,console.warn(i))}function Kd(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Uf=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ff=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function J0(){let i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=Ki(r.r),r.g=Ki(r.g),r.b=Ki(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Fs(r.r),r.g=Fs(r.g),r.b=Fs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===pi?Xo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Os("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Os("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:e,whitePoint:n,transfer:Xo,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:Uf,fromXYZ:Ff,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}}),i}var ut=J0();function Ki(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xs,Ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xs===void 0&&(xs=Bs("canvas")),xs.width=e.width,xs.height=e.height;let r=xs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=xs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ki(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ki(t[n]/255)*255):t[n]=Ki(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$0=0,zs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=yr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Iu(r[o].image)):s.push(Iu(r[o]))}else s=Iu(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var K0=0,Pu=new W,gn=class i extends Qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=vr,r=vr,s=Wt,o=un,a=Tn,l=fi,c=i.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:K0++}),this.uuid=yr(),this.name="",this.source=new zs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wn:e.x=e.x-Math.floor(e.x);break;case vr:e.x=e.x<0?0:1;break;case Ai:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wn:e.y=e.y-Math.floor(e.y);break;case vr:e.y=e.y<0?0:1;break;case Ai:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=dh;gn.DEFAULT_ANISOTROPY=1;var xt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],d=l[5],x=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,m=(d+1)/2,y=(f+1)/2,_=(u+p)/4,E=(h+v)/4,C=(x+g)/4;return T>m&&T>y?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=_/n,s=E/n):m>y?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=_/r,s=C/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=E/s,r=C/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-x)*(g-x)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(h-v)/b,this.z=(p-u)/b,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=rt(this.x,e.x,t.x),this.y=rt(this.y,e.y,t.y),this.z=rt(this.z,e.z,t.z),this.w=rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=rt(this.x,e,t),this.y=rt(this.y,e,t),this.z=rt(this.z,e,t),this.w=rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sl=class extends Qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new gn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new zs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends Sl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Yo=class extends gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends gn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Dn,this.minFilter=Dn,this.wrapR=vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ei=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(s,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ga.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(e.matrixWorld),this.union(Ga)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Po),Ha.subVectors(this.max,Po),vs.subVectors(e.a,Po),ys.subVectors(e.b,Po),_s.subVectors(e.c,Po),fr.subVectors(ys,vs),dr.subVectors(_s,ys),Or.subVectors(vs,_s);let t=[0,-fr.z,fr.y,0,-dr.z,dr.y,0,-Or.z,Or.y,fr.z,0,-fr.x,dr.z,0,-dr.x,Or.z,0,-Or.x,-fr.y,fr.x,0,-dr.y,dr.x,0,-Or.y,Or.x,0];return!Du(t,vs,ys,_s,Ha)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,vs,ys,_s,Ha))?!1:(Wa.crossVectors(fr,dr),t=[Wa.x,Wa.y,Wa.z],Du(t,vs,ys,_s,Ha))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xi=[new W,new W,new W,new W,new W,new W,new W,new W],ai=new W,Ga=new Ei,vs=new W,ys=new W,_s=new W,fr=new W,dr=new W,Or=new W,Po=new W,Ha=new W,Wa=new W,zr=new W;function Du(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){zr.fromArray(i,s);let a=r.x*Math.abs(zr.x)+r.y*Math.abs(zr.y)+r.z*Math.abs(zr.z),l=e.dot(zr),c=t.dot(zr),u=n.dot(zr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Q0=new Ei,Do=new W,Lu=new W,Ci=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Q0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Do,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Lu)),this.expandByPoint(Do.copy(e.center).sub(Lu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qi=new W,Uu=new W,Xa=new W,pr=new W,Fu=new W,qa=new W,Nu=new W,ks=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qi.copy(this.origin).addScaledVector(this.direction,t),qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Uu.copy(e).add(t).multiplyScalar(.5),Xa.copy(t).sub(e).normalize(),pr.copy(this.origin).sub(Uu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Xa),a=pr.dot(this.direction),l=-pr.dot(Xa),c=pr.lengthSq(),u=Math.abs(1-o*o),h,p,d,x;if(u>0)if(h=o*l-a,p=o*a-l,x=s*u,h>=0)if(p>=-x)if(p<=x){let v=1/u;h*=v,p*=v,d=h*(h+o*p+2*a)+p*(o*h+p+2*l)+c}else p=s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;else p<=-x?(h=Math.max(0,-(-o*s+a)),p=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+p*(p+2*l)+c):p<=x?(h=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(h=Math.max(0,-(o*s+a)),p=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+p*(p+2*l)+c);else p=o>0?-s:s,h=Math.max(0,-(o*p+a)),d=-h*h+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Uu).addScaledVector(Xa,p),d}intersectSphere(e,t){qi.subVectors(e.center,this.origin);let n=qi.dot(this.direction),r=qi.dot(qi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(a=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,qi)!==null}intersectTriangle(e,t,n,r,s){Fu.subVectors(t,e),qa.subVectors(n,e),Nu.crossVectors(Fu,qa);let o=this.direction.dot(Nu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;pr.subVectors(this.origin,e);let l=a*this.direction.dot(qa.crossVectors(pr,qa));if(l<0)return null;let c=a*this.direction.dot(Fu.cross(pr));if(c<0||l+c>o)return null;let u=-a*pr.dot(Nu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ot=class i{constructor(e,t,n,r,s,o,a,l,c,u,h,p,d,x,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,h,p,d,x,v,g)}set(e,t,n,r,s,o,a,l,c,u,h,p,d,x,v,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=d,f[7]=x,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/bs.setFromMatrixColumn(e,0).length(),s=1/bs.setFromMatrixColumn(e,1).length(),o=1/bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let p=o*u,d=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+x*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*h,x=c*u,v=c*h;t[0]=p+v*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*h,x=c*u,v=c*h;t[0]=p-v*a,t[4]=-o*h,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*h,x=a*u,v=a*h;t[0]=l*u,t[4]=x*c-d,t[8]=p*c+v,t[1]=l*h,t[5]=v*c+p,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=v-p*h,t[8]=x*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+x,t[10]=p-v*h}else if(e.order==="XZY"){let p=o*l,d=o*c,x=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+v,t[5]=o*u,t[9]=d*h-x,t[2]=x*h-d,t[6]=a*u,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(j0,e,em)}lookAt(e,t,n){let r=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),mr.crossVectors(n,zn),mr.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),mr.crossVectors(n,zn)),mr.normalize(),Ya.crossVectors(zn,mr),r[0]=mr.x,r[4]=Ya.x,r[8]=zn.x,r[1]=mr.y,r[5]=Ya.y,r[9]=zn.y,r[2]=mr.z,r[6]=Ya.z,r[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],p=n[9],d=n[13],x=n[2],v=n[6],g=n[10],f=n[14],b=n[3],T=n[7],m=n[11],y=n[15],_=r[0],E=r[4],C=r[8],S=r[12],M=r[1],I=r[5],R=r[9],A=r[13],D=r[2],N=r[6],z=r[10],J=r[14],K=r[3],ue=r[7],fe=r[11],Q=r[15];return s[0]=o*_+a*M+l*D+c*K,s[4]=o*E+a*I+l*N+c*ue,s[8]=o*C+a*R+l*z+c*fe,s[12]=o*S+a*A+l*J+c*Q,s[1]=u*_+h*M+p*D+d*K,s[5]=u*E+h*I+p*N+d*ue,s[9]=u*C+h*R+p*z+d*fe,s[13]=u*S+h*A+p*J+d*Q,s[2]=x*_+v*M+g*D+f*K,s[6]=x*E+v*I+g*N+f*ue,s[10]=x*C+v*R+g*z+f*fe,s[14]=x*S+v*A+g*J+f*Q,s[3]=b*_+T*M+m*D+y*K,s[7]=b*E+T*I+m*N+y*ue,s[11]=b*C+T*R+m*z+y*fe,s[15]=b*S+T*A+m*J+y*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],d=e[14],x=e[3],v=e[7],g=e[11],f=e[15];return x*(+s*l*h-r*c*h-s*a*p+n*c*p+r*a*d-n*l*d)+v*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*u-s*l*u)+g*(+t*c*h-t*a*d-s*o*h+n*o*d+s*a*u-n*c*u)+f*(-r*a*u-t*l*h+t*a*p+r*o*h-n*o*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],d=e[11],x=e[12],v=e[13],g=e[14],f=e[15],b=h*g*c-v*p*c+v*l*d-a*g*d-h*l*f+a*p*f,T=x*p*c-u*g*c-x*l*d+o*g*d+u*l*f-o*p*f,m=u*v*c-x*h*c+x*a*d-o*v*d-u*a*f+o*h*f,y=x*h*l-u*v*l-x*a*p+o*v*p+u*a*g-o*h*g,_=t*b+n*T+r*m+s*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=b*E,e[1]=(v*p*s-h*g*s-v*r*d+n*g*d+h*r*f-n*p*f)*E,e[2]=(a*g*s-v*l*s+v*r*c-n*g*c-a*r*f+n*l*f)*E,e[3]=(h*l*s-a*p*s-h*r*c+n*p*c+a*r*d-n*l*d)*E,e[4]=T*E,e[5]=(u*g*s-x*p*s+x*r*d-t*g*d-u*r*f+t*p*f)*E,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*f-t*l*f)*E,e[7]=(o*p*s-u*l*s+u*r*c-t*p*c-o*r*d+t*l*d)*E,e[8]=m*E,e[9]=(x*h*s-u*v*s-x*n*d+t*v*d+u*n*f-t*h*f)*E,e[10]=(o*v*s-x*a*s+x*n*c-t*v*c-o*n*f+t*a*f)*E,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*d-t*a*d)*E,e[12]=y*E,e[13]=(u*v*r-x*h*r+x*n*p-t*v*p-u*n*g+t*h*g)*E,e[14]=(x*a*r-o*v*r-x*n*l+t*v*l+o*n*g-t*a*g)*E,e[15]=(o*h*r-u*a*r+u*n*l-t*h*l-o*n*p+t*a*p)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,p=s*c,d=s*u,x=s*h,v=o*u,g=o*h,f=a*h,b=l*c,T=l*u,m=l*h,y=n.x,_=n.y,E=n.z;return r[0]=(1-(v+f))*y,r[1]=(d+m)*y,r[2]=(x-T)*y,r[3]=0,r[4]=(d-m)*_,r[5]=(1-(p+f))*_,r[6]=(g+b)*_,r[7]=0,r[8]=(x+T)*E,r[9]=(g-b)*E,r[10]=(1-(p+v))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=bs.set(r[0],r[1],r[2]).length(),o=bs.set(r[4],r[5],r[6]).length(),a=bs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);let c=1/s,u=1/o,h=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=u,li.elements[5]*=u,li.elements[6]*=u,li.elements[8]*=h,li.elements[9]*=h,li.elements[10]*=h,t.setFromRotationMatrix(li),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=ui,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),x,v;if(l)x=s/(o-s),v=o*s/(o-s);else if(a===ui)x=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===qo)x=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=ui,l=!1){let c=this.elements,u=2/(t-e),h=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),x,v;if(l)x=1/(o-s),v=o/(o-s);else if(a===ui)x=-2/(o-s),v=-(o+s)/(o-s);else if(a===qo)x=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},bs=new W,li=new ot,j0=new W(0,0,0),em=new W(1,1,1),mr=new W,Ya=new W,zn=new W,Nf=new ot,Bf=new kt,xn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(rt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,Of=new W,Ms=new kt,Yi=new ot,Za=new W,Lo=new W,nm=new W,im=new kt,zf=new W(1,0,0),kf=new W(0,1,0),Vf=new W(0,0,1),Gf={type:"added"},rm={type:"removed"},Ss={type:"childadded",child:null},Bu={type:"childremoved",child:null},yt=class i extends Qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=yr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new xn,n=new kt,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new je}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(e,t){return Ms.setFromAxisAngle(e,t),this.quaternion.premultiply(Ms),this}rotateX(e){return this.rotateOnAxis(zf,e)}rotateY(e){return this.rotateOnAxis(kf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return Of.copy(e).applyQuaternion(this.quaternion),this.position.add(Of.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(zf,e)}translateY(e){return this.translateOnAxis(kf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Lo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yi.lookAt(Lo,Za,this.up):Yi.lookAt(Za,Lo,this.up),this.quaternion.setFromRotationMatrix(Yi),r&&(Yi.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(Yi),this.quaternion.premultiply(Ms.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gf),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),Bu.child=e,this.dispatchEvent(Bu),Bu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Yi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gf),Ss.child=e,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lo,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),p=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};yt.DEFAULT_UP=new W(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ci=new W,Zi=new W,Ou=new W,Ji=new W,ws=new W,Ts=new W,Hf=new W,zu=new W,ku=new W,Vu=new W,Gu=new xt,Hu=new xt,Wu=new xt,$i=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ci.subVectors(e,t),r.cross(ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){ci.subVectors(r,t),Zi.subVectors(n,t),Ou.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(Zi),l=ci.dot(Ou),c=Zi.dot(Zi),u=Zi.dot(Ou),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let p=1/h,d=(c*l-a*u)*p,x=(o*u-a*l)*p;return s.set(1-d-x,x,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ji.x),l.addScaledVector(o,Ji.y),l.addScaledVector(a,Ji.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Gu.setScalar(0),Hu.setScalar(0),Wu.setScalar(0),Gu.fromBufferAttribute(e,t),Hu.fromBufferAttribute(e,n),Wu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Gu,s.x),o.addScaledVector(Hu,s.y),o.addScaledVector(Wu,s.z),o}static isFrontFacing(e,t,n,r){return ci.subVectors(n,t),Zi.subVectors(e,t),ci.cross(Zi).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Zi.subVectors(this.a,this.b),ci.cross(Zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ws.subVectors(r,n),Ts.subVectors(s,n),zu.subVectors(e,n);let l=ws.dot(zu),c=Ts.dot(zu);if(l<=0&&c<=0)return t.copy(n);ku.subVectors(e,r);let u=ws.dot(ku),h=Ts.dot(ku);if(u>=0&&h<=u)return t.copy(r);let p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ws,o);Vu.subVectors(e,s);let d=ws.dot(Vu),x=Ts.dot(Vu);if(x>=0&&d<=x)return t.copy(s);let v=d*c-l*x;if(v<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Ts,a);let g=u*x-d*h;if(g<=0&&h-u>=0&&d-x>=0)return Hf.subVectors(s,r),a=(h-u)/(h-u+(d-x)),t.copy(r).addScaledVector(Hf,a);let f=1/(g+v+p);return o=v*f,a=p*f,t.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gr={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function Xu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ke=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ut.workingColorSpace){if(e=Z0(e,1),t=rt(t,0,1),n=rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Xu(o,s,e+1/3),this.g=Xu(o,s,e),this.b=Xu(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,t=Mt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Mt){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ki(e.r),this.g=Ki(e.g),this.b=Ki(e.b),this}copyLinearToSRGB(e){return this.r=Fs(e.r),this.g=Fs(e.g),this.b=Fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Mt){return ut.workingToColorSpace(mn.copy(this),e),Math.round(rt(mn.r*255,0,255))*65536+Math.round(rt(mn.g*255,0,255))*256+Math.round(rt(mn.b*255,0,255))}getHexString(e=Mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(mn.copy(this),t);let n=mn.r,r=mn.g,s=mn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-n)/h+2;break;case s:l=(n-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Mt){ut.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,r=mn.b;return e!==Mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gr),this.setHSL(gr.h+e,gr.s+t,gr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gr),e.getHSL(Ja);let n=Eu(gr.h,Ja.h,t),r=Eu(gr.s,Ja.s,t),s=Eu(gr.l,Ja.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new ke;ke.NAMES=Qd;var sm=0,Kn=class extends Qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=yr(),this.name="",this.type="Material",this.blending=Hr,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=vl,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gr,this.stencilZFail=Gr,this.stencilZPass=Gr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==vl&&(n.blendDst=this.blendDst),this.blendEquation!==_r&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},At=class extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Ht=new W,$a=new Fe,om=0,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)$a.fromBufferAttribute(this,t),$a.applyMatrix3(e),this.setXY(t,$a.x,$a.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ti(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ti(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ti(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ti(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_l&&(e.usage=this.usage),e}};var Jo=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var $o=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xe=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},am=0,Jn=new ot,qu=new yt,As=new W,kn=new Ei,Uo=new Ei,en=new W,Qe=class i extends Qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=yr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sh(e)?$o:Jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return qu.lookAt(e),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xe(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];kn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ci);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Uo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(kn.min,Uo.min),kn.expandByPoint(en),en.addVectors(kn.max,Uo.max),kn.expandByPoint(en)):(kn.expandByPoint(Uo.min),kn.expandByPoint(Uo.max))}kn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)en.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(en));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)en.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(e,c),en.add(As)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new W,l[C]=new W;let c=new W,u=new W,h=new W,p=new Fe,d=new Fe,x=new Fe,v=new W,g=new W;function f(C,S,M){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),p.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),h.sub(c),d.sub(p),x.sub(p);let I=1/(d.x*x.y-x.x*d.y);isFinite(I)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(h,-d.y).multiplyScalar(I),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(I),a[C].add(v),a[S].add(v),a[M].add(v),l[C].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,S=b.length;C<S;++C){let M=b[C],I=M.start,R=M.count;for(let A=I,D=I+R;A<D;A+=3)f(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let T=new W,m=new W,y=new W,_=new W;function E(C){y.fromBufferAttribute(r,C),_.copy(y);let S=a[C];T.copy(S),T.sub(y.multiplyScalar(y.dot(S))).normalize(),m.crossVectors(_,S);let I=m.dot(l[C])<0?-1:1;o.setXYZW(C,T.x,T.y,T.z,I)}for(let C=0,S=b.length;C<S;++C){let M=b[C],I=M.start,R=M.count;for(let A=I,D=I+R;A<D;A+=3)E(e.getX(A+0)),E(e.getX(A+1)),E(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,h=new W;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)en.fromBufferAttribute(e,t),en.normalize(),e.setXYZ(t,en.x,en.y,en.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,p=new c.constructor(l.length*u),d=0,x=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*u;for(let f=0;f<u;f++)p[x++]=c[d++]}return new tt(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let p=0,d=h.length;p<d;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wf=new ot,kr=new ks,Ka=new Ci,Xf=new W,Qa=new W,ja=new W,el=new W,Yu=new W,tl=new W,qf=new W,nl=new W,$e=class extends yt{constructor(e=new Qe,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){tl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(Yu.fromBufferAttribute(h,e),o?tl.addScaledVector(Yu,u):tl.addScaledVector(Yu.sub(t),u))}t.add(tl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),kr.copy(e.ray).recast(e.near),!(Ka.containsPoint(kr.origin)===!1&&(kr.intersectSphere(Ka,Xf)===null||kr.origin.distanceToSquared(Xf)>(e.far-e.near)**2))&&(Wf.copy(s).invert(),kr.copy(e.ray).applyMatrix4(Wf),!(n.boundingBox!==null&&kr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,kr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let g=p[x],f=o[g.materialIndex],b=Math.max(g.start,d.start),T=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let m=b,y=T;m<y;m+=3){let _=a.getX(m),E=a.getX(m+1),C=a.getX(m+2);r=il(this,f,e,n,c,u,h,_,E,C),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=x,f=v;g<f;g+=3){let b=a.getX(g),T=a.getX(g+1),m=a.getX(g+2);r=il(this,o,e,n,c,u,h,b,T,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,v=p.length;x<v;x++){let g=p[x],f=o[g.materialIndex],b=Math.max(g.start,d.start),T=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let m=b,y=T;m<y;m+=3){let _=m,E=m+1,C=m+2;r=il(this,f,e,n,c,u,h,_,E,C),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let g=x,f=v;g<f;g+=3){let b=g,T=g+1,m=g+2;r=il(this,o,e,n,c,u,h,b,T,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function lm(i,e,t,n,r,s,o,a){let l;if(e.side===cn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===hi,a),l===null)return null;nl.copy(a),nl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nl);return c<t.near||c>t.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Qa),i.getVertexPosition(l,ja),i.getVertexPosition(c,el);let u=lm(i,e,t,n,Qa,ja,el,qf);if(u){let h=new W;$i.getBarycoord(qf,Qa,ja,el,h),r&&(u.uv=$i.getInterpolatedAttribute(r,a,l,c,h,new Fe)),s&&(u.uv1=$i.getInterpolatedAttribute(s,a,l,c,h,new Fe)),o&&(u.normal=$i.getInterpolatedAttribute(o,a,l,c,h,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new W,materialIndex:0};$i.getNormal(Qa,ja,el,p.normal),u.face=p,u.barycoord=h}return u}var tn=class i extends Qe{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],p=0,d=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(h,2));function x(v,g,f,b,T,m,y,_,E,C,S){let M=m/E,I=y/C,R=m/2,A=y/2,D=_/2,N=E+1,z=C+1,J=0,K=0,ue=new W;for(let fe=0;fe<z;fe++){let Q=fe*I-A;for(let q=0;q<N;q++){let j=q*M-R;ue[v]=j*b,ue[g]=Q*T,ue[f]=D,c.push(ue.x,ue.y,ue.z),ue[v]=0,ue[g]=0,ue[f]=_>0?1:-1,u.push(ue.x,ue.y,ue.z),h.push(q/E),h.push(1-fe/C),J+=1}}for(let fe=0;fe<C;fe++)for(let Q=0;Q<E;Q++){let q=p+Q+N*fe,j=p+Q+N*(fe+1),he=p+(Q+1)+N*(fe+1),le=p+(Q+1)+N*fe;l.push(q,j,le),l.push(j,he,le),K+=6}a.addGroup(d,K,S),d+=K,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function es(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=es(i[t]);for(let r in n)e[r]=n[r]}return e}function cm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var jd={clone:es,merge:vn},um=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pt=class extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=um,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=es(e.uniforms),this.uniformsGroups=cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ko=class extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xr=new W,Yf=new Fe,Zf=new Fe,ln=class extends Ko{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bl*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Yf,Zf),t.subVectors(Zf,Yf)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Au*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Es=-90,Cs=1,Tl=class extends yt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ln(Es,Cs,e,t);r.layers=this.layers,this.add(r);let s=new ln(Es,Cs,e,t);s.layers=this.layers,this.add(s);let o=new ln(Es,Cs,e,t);o.layers=this.layers,this.add(o);let a=new ln(Es,Cs,e,t);a.layers=this.layers,this.add(a);let l=new ln(Es,Cs,e,t);l.layers=this.layers,this.add(l);let c=new ln(Es,Cs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,p,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Qo=class extends gn{constructor(e=[],t=Qr,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Al=class extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Qo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new tn(5,5,5),s=new pt({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:ji});s.uniforms.tEquirect.value=t;let o=new $e(r,s),a=t.minFilter;return t.minFilter===un&&(t.minFilter=Wt),new Tl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},wt=class extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}},fm={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Gs=class extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ea=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=_l,this.updateRanges=[],this.version=0,this.uuid=yr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new W,Hs=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ti(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ti(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ti(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ti(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ti(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),r=bt(r,this.array),s=bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ws=class extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rs,Fo=new W,Is=new W,Ps=new W,Ds=new Fe,No=new Fe,ep=new ot,rl=new W,Bo=new W,sl=new W,Jf=new Fe,Zu=new Fe,$f=new Fe,ta=class extends yt{constructor(e=new Ws){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ea(t,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new Hs(n,3,0,!1)),Rs.setAttribute("uv",new Hs(n,2,3,!1))}this.geometry=Rs,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ps.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;ol(rl.set(-.5,-.5,0),Ps,o,Is,r,s),ol(Bo.set(.5,-.5,0),Ps,o,Is,r,s),ol(sl.set(.5,.5,0),Ps,o,Is,r,s),Jf.set(0,0),Zu.set(1,0),$f.set(1,1);let a=e.ray.intersectTriangle(rl,Bo,sl,!1,Fo);if(a===null&&(ol(Bo.set(-.5,.5,0),Ps,o,Is,r,s),Zu.set(0,1),a=e.ray.intersectTriangle(rl,sl,Bo,!1,Fo),a===null))return;let l=e.ray.origin.distanceTo(Fo);l<e.near||l>e.far||t.push({distance:l,point:Fo.clone(),uv:$i.getInterpolation(Fo,rl,Bo,sl,Jf,Zu,$f,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ol(i,e,t,n,r,s){Ds.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(No.x=s*Ds.x-r*Ds.y,No.y=r*Ds.x+s*Ds.y):No.copy(Ds),i.copy(e),i.x+=No.x,i.y+=No.y,i.applyMatrix4(ep)}var Vn=class extends gn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Dn,u=Dn,h,p){super(null,o,a,l,c,u,r,s,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nn=class extends tt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ls=new ot,Kf=new ot,al=[],Qf=new Ei,dm=new ot,Oo=new $e,zo=new Ci,rn=class extends $e{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new nn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,dm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),Qf.copy(e.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Qf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ci),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ls),zo.copy(e.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(zo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zo.copy(this.boundingSphere),zo.applyMatrix4(n),e.ray.intersectsSphere(zo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ls),Kf.multiplyMatrices(n,Ls),Oo.matrixWorld=Kf,Oo.raycast(e,al);for(let o=0,a=al.length;o<a;o++){let l=al[o];l.instanceId=s,l.object=this,t.push(l)}al.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new nn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vn(new Float32Array(r*this.count),r,this.count,uc,di));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ju=new W,pm=new W,mm=new je,wi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ju.subVectors(n,t).cross(pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ju),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mm.getNormalMatrix(e),r=this.coplanarPoint(Ju).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Vr=new Ci,gm=new Fe(.5,.5),ll=new W,Xs=class{constructor(e=new wi,t=new wi,n=new wi,r=new wi,s=new wi,o=new wi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],p=s[6],d=s[7],x=s[8],v=s[9],g=s[10],f=s[11],b=s[12],T=s[13],m=s[14],y=s[15];if(r[0].setComponents(c-o,d-u,f-x,y-b).normalize(),r[1].setComponents(c+o,d+u,f+x,y+b).normalize(),r[2].setComponents(c+a,d+h,f+v,y+T).normalize(),r[3].setComponents(c-a,d-h,f-v,y-T).normalize(),n)r[4].setComponents(l,p,g,m).normalize(),r[5].setComponents(c-l,d-p,f-g,y-m).normalize();else if(r[4].setComponents(c-l,d-p,f-g,y-m).normalize(),t===ui)r[5].setComponents(c+l,d+p,f+g,y+m).normalize();else if(t===qo)r[5].setComponents(l,p,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(e){Vr.center.set(0,0,0);let t=gm.distanceTo(e.center);return Vr.radius=.7071067811865476+t,Vr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ll.x=r.normal.x>0?e.max.x:e.min.x,ll.y=r.normal.y>0?e.max.y:e.min.y,ll.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ll)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var qs=class extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},El=new W,Cl=new W,jf=new ot,ko=new ks,cl=new Ci,$u=new W,ed=new W,Rl=class extends yt{constructor(e=new Qe,t=new qs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)El.fromBufferAttribute(t,r-1),Cl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=El.distanceTo(Cl);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cl.copy(n.boundingSphere),cl.applyMatrix4(r),cl.radius+=s,e.ray.intersectsSphere(cl)===!1)return;jf.copy(r).invert(),ko.copy(e.ray).applyMatrix4(jf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let v=d,g=x-1;v<g;v+=c){let f=u.getX(v),b=u.getX(v+1),T=ul(this,e,ko,l,f,b,v);T&&t.push(T)}if(this.isLineLoop){let v=u.getX(x-1),g=u.getX(d),f=ul(this,e,ko,l,v,g,x-1);f&&t.push(f)}}else{let d=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let v=d,g=x-1;v<g;v+=c){let f=ul(this,e,ko,l,v,v+1,v);f&&t.push(f)}if(this.isLineLoop){let v=ul(this,e,ko,l,x-1,d,x-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ul(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(El.fromBufferAttribute(a,r),Cl.fromBufferAttribute(a,s),t.distanceSqToSegment(El,Cl,$u,ed)>n)return;$u.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($u);if(!(c<e.near||c>e.far))return{distance:c,point:ed.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var td=new W,nd=new W,na=class extends Rl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)td.fromBufferAttribute(t,r),nd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+td.distanceTo(nd);e.setAttribute("lineDistance",new Xe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Il=class extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},id=new ot,oh=new ks,hl=new Ci,fl=new W,qr=class extends yt{constructor(e=new Qe,t=new Il){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hl.copy(n.boundingSphere),hl.applyMatrix4(r),hl.radius+=s,e.ray.intersectsSphere(hl)===!1)return;id.copy(r).invert(),oh.copy(e.ray).applyMatrix4(id);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=p,v=d;x<v;x++){let g=c.getX(x);fl.fromBufferAttribute(h,g),rd(fl,g,l,r,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let x=p,v=d;x<v;x++)fl.fromBufferAttribute(h,x),rd(fl,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function rd(i,e,t,n,r,s,o){let a=oh.distanceSqToPoint(i);if(a<t){let l=new W;oh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var sn=class extends gn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Yr=class extends gn{constructor(e,t,n=Pi,r,s,o,a=Dn,l=Dn,c,u=Ns,h=1){if(u!==Ns&&u!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ia=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Ri=class i extends Qe{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],p=[],d=[],x=0,v=[],g=n/2,f=0;b(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(d,2));function b(){let m=new W,y=new W,_=0,E=(t-e)/n;for(let C=0;C<=s;C++){let S=[],M=C/s,I=M*(t-e)+e;for(let R=0;R<=r;R++){let A=R/r,D=A*l+a,N=Math.sin(D),z=Math.cos(D);y.x=I*N,y.y=-M*n+g,y.z=I*z,h.push(y.x,y.y,y.z),m.set(N,E,z).normalize(),p.push(m.x,m.y,m.z),d.push(A,1-M),S.push(x++)}v.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){let M=v[S][C],I=v[S+1][C],R=v[S+1][C+1],A=v[S][C+1];(e>0||S!==0)&&(u.push(M,I,A),_+=3),(t>0||S!==s-1)&&(u.push(I,R,A),_+=3)}c.addGroup(f,_,0),f+=_}function T(m){let y=x,_=new Fe,E=new W,C=0,S=m===!0?e:t,M=m===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,g*M,0),p.push(0,M,0),d.push(.5,.5),x++;let I=x;for(let R=0;R<=r;R++){let D=R/r*l+a,N=Math.cos(D),z=Math.sin(D);E.x=S*z,E.y=g*M,E.z=S*N,h.push(E.x,E.y,E.z),p.push(0,M,0),_.x=N*.5+.5,_.y=z*.5*M+.5,d.push(_.x,_.y),x++}for(let R=0;R<r;R++){let A=y+R,D=I+R;m===!0?u.push(D,D+1,A):u.push(D+1,D,A),C+=3}c.addGroup(f,C,m===!0?1:2),f+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,d=(o-u)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Fe:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],o=[],a=new W,l=new ot;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(rt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(rt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ra=class extends Qn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*h+this.aX,c=p*h+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pl=class extends ra{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Th(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;p*=u,d*=u,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var dl=new W,Ku=new Th,Qu=new Th,ju=new Th,Gn=class extends Qn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(dl.subVectors(r[0],r[1]).add(r[0]),c=dl);let h=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(dl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=dl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(h),d),v=Math.pow(h.distanceToSquared(p),d),g=Math.pow(p.distanceToSquared(u),d);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Ku.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,x,v,g),Qu.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,x,v,g),ju.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,x,v,g)}else this.curveType==="catmullrom"&&(Ku.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),Qu.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),ju.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return n.set(Ku.calc(l),Qu.calc(l),ju.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function xm(i,e){let t=1-i;return t*t*e}function vm(i,e){return 2*(1-i)*i*e}function ym(i,e){return i*i*e}function Go(i,e,t,n){return xm(i,e)+vm(i,t)+ym(i,n)}function _m(i,e){let t=1-i;return t*t*t*e}function bm(i,e){let t=1-i;return 3*t*t*i*e}function Mm(i,e){return 3*(1-i)*i*i*e}function Sm(i,e){return i*i*i*e}function Ho(i,e,t,n,r){return _m(i,e)+bm(i,t)+Mm(i,n)+Sm(i,r)}var Dl=class extends Qn{constructor(e=new Fe,t=new Fe,n=new Fe,r=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ho(e,r.x,s.x,o.x,a.x),Ho(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ll=class extends Qn{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ho(e,r.x,s.x,o.x,a.x),Ho(e,r.y,s.y,o.y,a.y),Ho(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ul=class extends Qn{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fl=class extends Qn{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends Qn{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Go(e,r.x,s.x,o.x),Go(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sa=class extends Qn{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Go(e,r.x,s.x,o.x),Go(e,r.y,s.y,o.y),Go(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return n.set(sd(a,l.x,c.x,u.x,h.x),sd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Fe().fromArray(r))}return this}},wm=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:Gn,CubicBezierCurve:Dl,CubicBezierCurve3:Ll,EllipseCurve:ra,LineCurve:Ul,LineCurve3:Fl,QuadraticBezierCurve:Nl,QuadraticBezierCurve3:sa,SplineCurve:Bl});var br=class i extends Qe{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=rt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new W,p=new Fe,d=new W,x=new W,v=new W,g=0,f=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,d.x=f*1,d.y=-g,d.z=f*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,f=e[b+1].y-e[b].y,d.x=f*1,d.y=-g,d.z=f*0,x.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(x)}for(let b=0;b<=t;b++){let T=n+b*u*r,m=Math.sin(T),y=Math.cos(T);for(let _=0;_<=e.length-1;_++){h.x=e[_].x*m,h.y=e[_].y,h.z=e[_].x*y,o.push(h.x,h.y,h.z),p.x=b/t,p.y=_/(e.length-1),a.push(p.x,p.y);let E=l[3*_+0]*m,C=l[3*_+1],S=l[3*_+0]*y;c.push(E,C,S)}}for(let b=0;b<t;b++)for(let T=0;T<e.length-1;T++){let m=T+b*e.length,y=m,_=m+e.length,E=m+e.length+1,C=m+1;s.push(y,_,C),s.push(E,C,_)}this.setIndex(s),this.setAttribute("position",new Xe(o,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Lt=class i extends Qe{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,h=e/a,p=t/l,d=[],x=[],v=[],g=[];for(let f=0;f<u;f++){let b=f*p-o;for(let T=0;T<c;T++){let m=T*h-s;x.push(m,-b,0),v.push(0,0,1),g.push(T/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<a;b++){let T=b+c*f,m=b+c*(f+1),y=b+1+c*(f+1),_=b+1+c*f;d.push(T,m,_),d.push(m,y,_)}this.setIndex(d),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},oa=class i extends Qe{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,p=(t-e)/r,d=new W,x=new Fe;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let f=s+g/n*o;d.x=h*Math.cos(f),d.y=h*Math.sin(f),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}h+=p}for(let v=0;v<r;v++){let g=v*(n+1);for(let f=0;f<n;f++){let b=f+g,T=b,m=b+n+1,y=b+n+2,_=b+1;a.push(T,m,_),a.push(m,y,_)}}this.setIndex(a),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Xt=class i extends Qe{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new W,p=new W,d=[],x=[],v=[],g=[];for(let f=0;f<=n;f++){let b=[],T=f/n,m=0;f===0&&o===0?m=.5/t:f===n&&l===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let _=y/t;h.x=-e*Math.cos(r+_*s)*Math.sin(o+T*a),h.y=e*Math.cos(o+T*a),h.z=e*Math.sin(r+_*s)*Math.sin(o+T*a),x.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),g.push(_+m,1-T),b.push(c++)}u.push(b)}for(let f=0;f<n;f++)for(let b=0;b<t;b++){let T=u[f][b+1],m=u[f][b],y=u[f+1][b],_=u[f+1][b+1];(f!==0||o>0)&&d.push(T,m,_),(f!==n-1||l<Math.PI)&&d.push(m,y,_)}this.setIndex(d),this.setAttribute("position",new Xe(x,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mt=class i extends Qe{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new W,h=new W,p=new W;for(let d=0;d<=n;d++)for(let x=0;x<=r;x++){let v=x/r*s,g=d/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(v),h.y=(e+t*Math.cos(g))*Math.sin(v),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),p.subVectors(h,u).normalize(),l.push(p.x,p.y,p.z),c.push(x/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=r;x++){let v=(r+1)*d+x-1,g=(r+1)*(d-1)+x-1,f=(r+1)*(d-1)+x,b=(r+1)*d+x;o.push(v,g,b),o.push(g,f,b)}this.setIndex(o),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Mr=class i extends Qe{constructor(e=new sa(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Fe,u=new W,h=[],p=[],d=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(d,2));function v(){for(let T=0;T<t;T++)g(T);g(s===!1?t:0),b(),f()}function g(T){u=e.getPointAt(T/t,u);let m=o.normals[T],y=o.binormals[T];for(let _=0;_<=r;_++){let E=_/r*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*m.x+C*y.x,l.y=S*m.y+C*y.y,l.z=S*m.z+C*y.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function f(){for(let T=1;T<=t;T++)for(let m=1;m<=r;m++){let y=(r+1)*(T-1)+(m-1),_=(r+1)*T+(m-1),E=(r+1)*T+m,C=(r+1)*(T-1)+m;x.push(y,_,C),x.push(_,E,C)}}function b(){for(let T=0;T<=t;T++)for(let m=0;m<=r;m++)c.x=T/t,c.y=m/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new wm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ct=class extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var aa=class extends Kn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gc,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ol=class extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Zr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},kl=class extends Zr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:s=e,a=2*t-n;break;case rh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,l=2*n-t;break;case rh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-t)/(r-t),v=x*x,g=v*x,f=-p*g+2*p*v-p*x,b=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*x+1,T=(-1-d)*g+(1.5+d)*v+.5*x,m=d*g-d*v;for(let y=0;y!==a;++y)s[y]=f*o[u+y]+b*o[c+y]+T*o[l+y]+m*o[h+y];return s}},Vl=class extends Zr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),h=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*h+o[l+p]*u;return s}},Gl=class extends Zr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Hn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pl(t,this.TimeBufferType),this.values=pl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pl(e.times,Array),values:pl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Wo:t=this.InterpolantFactoryMethodDiscrete;break;case yl:t=this.InterpolantFactoryMethodLinear;break;case ml:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return yl;case this.InterpolantFactoryMethodSmooth:return ml}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Tm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ml,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*n,p=h-n,d=h+n;for(let x=0;x!==n;++x){let v=t[h+x];if(v!==t[p+x]||v!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=yl;var Sr=class extends Hn{constructor(e,t,n){super(e,t,n)}};Sr.prototype.ValueTypeName="bool";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Wo;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Hl.prototype.ValueTypeName="color";var Wl=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};Wl.prototype.ValueTypeName="number";var Xl=class extends Zr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)kt.slerpFlat(s,0,o,c-a,o,c,l);return s}},la=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}};la.prototype.ValueTypeName="quaternion";la.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Hn{constructor(e,t,n){super(e,t,n)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=Wo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var ql=class extends Hn{constructor(e,t,n,r){super(e,t,n,r)}};ql.prototype.ValueTypeName="vector";var gl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Yl=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){let d=c[h],x=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},tp=new Yl,Ys=class{constructor(e){this.manager=e!==void 0?e:tp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var Us=new WeakMap,Zl=class extends Ys{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=gl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let h=Us.get(o);h===void 0&&(h=[],Us.set(o,h)),h.push({onLoad:t,onError:r})}return o}let a=Bs("img");function l(){u(),t&&t(this);let h=Us.get(this)||[];for(let p=0;p<h.length;p++){let d=h[p];d.onLoad&&d.onLoad(this)}Us.delete(this),s.manager.itemEnd(e)}function c(h){u(),r&&r(h),gl.remove(`image:${e}`);let p=Us.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onError&&x.onError(h)}Us.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),gl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var Jr=class extends Ys{constructor(e){super(e)}load(e,t,n,r){let s=new gn,o=new Zl(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Zs=class extends yt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ca=class extends Zs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},eh=new ot,od=new W,ad=new W,Jl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;od.setFromMatrixPosition(e.matrixWorld),t.position.copy(od),ad.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ad),t.updateMatrixWorld(),eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ld=new ot,Vo=new W,th=new W,ah=class extends Jl{constructor(){super(new ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new xt(2,1,1,1),new xt(0,1,1,1),new xt(3,1,1,1),new xt(1,1,1,1),new xt(3,0,1,1),new xt(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Vo.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vo),th.copy(n.position),th.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(th),n.updateMatrixWorld(),r.makeTranslation(-Vo.x,-Vo.y,-Vo.z),ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ld,n.coordinateSystem,n.reversedDepth)}},$r=class extends Zs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new ah}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Kr=class extends Ko{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lh=class extends Jl{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ua=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var jn=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var $l=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ah="\\[\\]\\.:\\/",Am=new RegExp("["+Ah+"]","g"),Eh="[^"+Ah+"]",Em="[^"+Ah.replace("\\.","")+"]",Cm=/((?:WC+[\/:])*)/.source.replace("WC",Eh),Rm=/(WCOD+)?/.source.replace("WCOD",Em),Im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),Pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),Dm=new RegExp("^"+Cm+Rm+Im+Pm+"$"),Lm=["material","materials","bones","map"],ch=class{constructor(e,t,n){let r=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Am,"")}static parseTrackName(e){let t=Dm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Lm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=ch;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Gy=new Float32Array(1);function Ch(i,e,t,n){let r=Um(n);switch(t){case vh:return i*e;case uc:return i*e/r.components*r.byteLength;case hc:return i*e/r.components*r.byteLength;case _h:return i*e*2/r.components*r.byteLength;case fc:return i*e*2/r.components*r.byteLength;case yh:return i*e*3/r.components*r.byteLength;case Tn:return i*e*4/r.components*r.byteLength;case dc:return i*e*4/r.components*r.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case mc:case xc:return Math.max(i,16)*Math.max(e,8)/4;case pc:case gc:return Math.max(i,8)*Math.max(e,8)/2;case vc:case yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case _c:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Uc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fc:case Nc:case Bc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Oc:case zc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case kc:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Um(i){switch(i){case fi:case ph:return{byteLength:1,components:1};case $s:case mh:case Ks:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case Pi:case ac:case di:return{byteLength:4,components:1};case gh:case xh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Tp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function zm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<h.length;d++){let x=h[p],v=h[d];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,h[p]=v)}h.length=p+1;for(let d=0,x=h.length;d<x;d++){let v=h[d];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var km=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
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
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,Ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zm=`#ifdef USE_BATCHING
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
#endif`,Jm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jm=`#ifdef USE_IRIDESCENCE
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
#endif`,e1=`#ifdef USE_BUMPMAP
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
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,r1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,c1=`#define PI 3.141592653589793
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
} // validated`,u1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,h1=`vec3 transformedNormal = objectNormal;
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
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,d1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,m1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,g1="gl_FragColor = linearToOutputTexel( gl_FragColor );",x1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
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
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_1=`#ifdef USE_ENVMAP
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
#endif`,b1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,M1=`#ifdef USE_ENVMAP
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
#endif`,S1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,w1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,E1=`#ifdef USE_GRADIENTMAP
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
}`,C1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,R1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,P1=`uniform bool receiveShadow;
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
#endif`,D1=`#ifdef USE_ENVMAP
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
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,U1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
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
#endif`,O1=`struct PhysicalMaterial {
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
}`,z1=`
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
#endif`,k1=`#if defined( RE_IndirectDiffuse )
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
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,W1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Y1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J1=`#if defined( USE_POINTS_UV )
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
#endif`,$1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tg=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ag=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lg=`#ifdef USE_NORMALMAP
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
#endif`,cg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ag=`#ifdef USE_SKINNING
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
#endif`,Eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`#include <common>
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
}`,qg=`#if DEPTH_PACKING == 3200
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
}`,Yg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,jg=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,tx=`#define LAMBERT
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define MATCAP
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
}`,rx=`#define MATCAP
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
}`,sx=`#define NORMAL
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
}`,ox=`#define NORMAL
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
}`,ax=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,cx=`#define STANDARD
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
}`,ux=`#define STANDARD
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
}`,hx=`#define TOON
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
}`,fx=`#define TOON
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
}`,dx=`uniform float size;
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
}`,px=`uniform vec3 diffuse;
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
}`,mx=`#include <common>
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
}`,gx=`uniform vec3 color;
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
}`,xx=`uniform float rotation;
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
}`,vx=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:km,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Hm,alphatest_fragment:Wm,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Ym,batching_pars_vertex:Zm,batching_vertex:Jm,begin_vertex:$m,beginnormal_vertex:Km,bsdfs:Qm,iridescence_fragment:jm,bumpmap_pars_fragment:e1,clipping_planes_fragment:t1,clipping_planes_pars_fragment:n1,clipping_planes_pars_vertex:i1,clipping_planes_vertex:r1,color_fragment:s1,color_pars_fragment:o1,color_pars_vertex:a1,color_vertex:l1,common:c1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:h1,displacementmap_pars_vertex:f1,displacementmap_vertex:d1,emissivemap_fragment:p1,emissivemap_pars_fragment:m1,colorspace_fragment:g1,colorspace_pars_fragment:x1,envmap_fragment:v1,envmap_common_pars_fragment:y1,envmap_pars_fragment:_1,envmap_pars_vertex:b1,envmap_physical_pars_fragment:D1,envmap_vertex:M1,fog_vertex:S1,fog_pars_vertex:w1,fog_fragment:T1,fog_pars_fragment:A1,gradientmap_pars_fragment:E1,lightmap_pars_fragment:C1,lights_lambert_fragment:R1,lights_lambert_pars_fragment:I1,lights_pars_begin:P1,lights_toon_fragment:L1,lights_toon_pars_fragment:U1,lights_phong_fragment:F1,lights_phong_pars_fragment:N1,lights_physical_fragment:B1,lights_physical_pars_fragment:O1,lights_fragment_begin:z1,lights_fragment_maps:k1,lights_fragment_end:V1,logdepthbuf_fragment:G1,logdepthbuf_pars_fragment:H1,logdepthbuf_pars_vertex:W1,logdepthbuf_vertex:X1,map_fragment:q1,map_pars_fragment:Y1,map_particle_fragment:Z1,map_particle_pars_fragment:J1,metalnessmap_fragment:$1,metalnessmap_pars_fragment:K1,morphinstance_vertex:Q1,morphcolor_vertex:j1,morphnormal_vertex:eg,morphtarget_pars_vertex:tg,morphtarget_vertex:ng,normal_fragment_begin:ig,normal_fragment_maps:rg,normal_pars_fragment:sg,normal_pars_vertex:og,normal_vertex:ag,normalmap_pars_fragment:lg,clearcoat_normal_fragment_begin:cg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:hg,iridescence_pars_fragment:fg,opaque_fragment:dg,packing:pg,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:xg,dithering_pars_fragment:vg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:_g,shadowmap_pars_fragment:bg,shadowmap_pars_vertex:Mg,shadowmap_vertex:Sg,shadowmask_pars_fragment:wg,skinbase_vertex:Tg,skinning_pars_vertex:Ag,skinning_vertex:Eg,skinnormal_vertex:Cg,specularmap_fragment:Rg,specularmap_pars_fragment:Ig,tonemapping_fragment:Pg,tonemapping_pars_fragment:Dg,transmission_fragment:Lg,transmission_pars_fragment:Ug,uv_pars_fragment:Fg,uv_pars_vertex:Ng,uv_vertex:Bg,worldpos_vertex:Og,background_vert:zg,background_frag:kg,backgroundCube_vert:Vg,backgroundCube_frag:Gg,cube_vert:Hg,cube_frag:Wg,depth_vert:Xg,depth_frag:qg,distanceRGBA_vert:Yg,distanceRGBA_frag:Zg,equirect_vert:Jg,equirect_frag:$g,linedashed_vert:Kg,linedashed_frag:Qg,meshbasic_vert:jg,meshbasic_frag:ex,meshlambert_vert:tx,meshlambert_frag:nx,meshmatcap_vert:ix,meshmatcap_frag:rx,meshnormal_vert:sx,meshnormal_frag:ox,meshphong_vert:ax,meshphong_frag:lx,meshphysical_vert:cx,meshphysical_frag:ux,meshtoon_vert:hx,meshtoon_frag:fx,points_vert:dx,points_frag:px,shadow_vert:mx,shadow_frag:gx,sprite_vert:xx,sprite_frag:vx},Le={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Di={basic:{uniforms:vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ke(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:vn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:vn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:vn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new ke(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:vn([Le.points,Le.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:vn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:vn([Le.common,Le.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:vn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:vn([Le.sprite,Le.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:vn([Le.common,Le.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:vn([Le.lights,Le.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Di.physical={uniforms:vn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Hc={r:0,b:0,g:0},ts=new xn,yx=new ot;function _x(i,e,t,n,r,s,o){let a=new ke(0),l=s===!0?0:1,c,u,h=null,p=0,d=null;function x(T){let m=T.isScene===!0?T.background:null;return m&&m.isTexture&&(m=(T.backgroundBlurriness>0?t:e).get(m)),m}function v(T){let m=!1,y=x(T);y===null?f(a,l):y&&y.isColor&&(f(y,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,m){let y=x(m);y&&(y.isCubeTexture||y.mapping===fa)?(u===void 0&&(u=new $e(new tn(1,1,1),new pt({name:"BackgroundCubeMaterial",uniforms:es(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ts.copy(m.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(yx.makeRotationFromEuler(ts)),u.material.toneMapped=ut.getTransfer(y.colorSpace)!==vt,(h!==y||p!==y.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=y,p=y.version,d=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new $e(new Lt(2,2),new pt({name:"BackgroundMaterial",uniforms:es(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ut.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,m){T.getRGB(Hc,wh(i)),n.buffers.color.setClear(Hc.r,Hc.g,Hc.b,m,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,m=1){a.set(T),l=m,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:v,addToRenderList:g,dispose:b}}function bx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(M,I,R,A,D){let N=!1,z=h(A,R,I);s!==z&&(s=z,c(s.object)),N=d(M,A,R,D),N&&x(M,A,R,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,m(M,I,R,A),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,I,R){let A=R.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let N=D[I.id];N===void 0&&(N={},D[I.id]=N);let z=N[A];return z===void 0&&(z=p(l()),N[A]=z),z}function p(M){let I=[],R=[],A=[];for(let D=0;D<t;D++)I[D]=0,R[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:R,attributeDivisors:A,object:M,attributes:{},index:null}}function d(M,I,R,A){let D=s.attributes,N=I.attributes,z=0,J=R.getAttributes();for(let K in J)if(J[K].location>=0){let fe=D[K],Q=N[K];if(Q===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),fe===void 0||fe.attribute!==Q||Q&&fe.data!==Q.data)return!0;z++}return s.attributesNum!==z||s.index!==A}function x(M,I,R,A){let D={},N=I.attributes,z=0,J=R.getAttributes();for(let K in J)if(J[K].location>=0){let fe=N[K];fe===void 0&&(K==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),K==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));let Q={};Q.attribute=fe,fe&&fe.data&&(Q.data=fe.data),D[K]=Q,z++}s.attributes=D,s.attributesNum=z,s.index=A}function v(){let M=s.newAttributes;for(let I=0,R=M.length;I<R;I++)M[I]=0}function g(M){f(M,0)}function f(M,I){let R=s.newAttributes,A=s.enabledAttributes,D=s.attributeDivisors;R[M]=1,A[M]===0&&(i.enableVertexAttribArray(M),A[M]=1),D[M]!==I&&(i.vertexAttribDivisor(M,I),D[M]=I)}function b(){let M=s.newAttributes,I=s.enabledAttributes;for(let R=0,A=I.length;R<A;R++)I[R]!==M[R]&&(i.disableVertexAttribArray(R),I[R]=0)}function T(M,I,R,A,D,N,z){z===!0?i.vertexAttribIPointer(M,I,R,D,N):i.vertexAttribPointer(M,I,R,A,D,N)}function m(M,I,R,A){v();let D=A.attributes,N=R.getAttributes(),z=I.defaultAttributeValues;for(let J in N){let K=N[J];if(K.location>=0){let ue=D[J];if(ue===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor)),ue!==void 0){let fe=ue.normalized,Q=ue.itemSize,q=e.get(ue);if(q===void 0)continue;let j=q.buffer,he=q.type,le=q.bytesPerElement,Z=he===i.INT||he===i.UNSIGNED_INT||ue.gpuType===ac;if(ue.isInterleavedBufferAttribute){let Y=ue.data,ce=Y.stride,ee=ue.offset;if(Y.isInstancedInterleavedBuffer){for(let oe=0;oe<K.locationSize;oe++)f(K.location+oe,Y.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let oe=0;oe<K.locationSize;oe++)g(K.location+oe);i.bindBuffer(i.ARRAY_BUFFER,j);for(let oe=0;oe<K.locationSize;oe++)T(K.location+oe,Q/K.locationSize,he,fe,ce*le,(ee+Q/K.locationSize*oe)*le,Z)}else{if(ue.isInstancedBufferAttribute){for(let Y=0;Y<K.locationSize;Y++)f(K.location+Y,ue.meshPerAttribute);M.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Y=0;Y<K.locationSize;Y++)g(K.location+Y);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Y=0;Y<K.locationSize;Y++)T(K.location+Y,Q/K.locationSize,he,fe,Q*le,Q/K.locationSize*Y*le,Z)}}else if(z!==void 0){let fe=z[J];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(K.location,fe);break;case 3:i.vertexAttrib3fv(K.location,fe);break;case 4:i.vertexAttrib4fv(K.location,fe);break;default:i.vertexAttrib1fv(K.location,fe)}}}}b()}function y(){C();for(let M in n){let I=n[M];for(let R in I){let A=I[R];for(let D in A)u(A[D].object),delete A[D];delete I[R]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let R in I){let A=I[R];for(let D in A)u(A[D].object),delete A[D];delete I[R]}delete n[M.id]}function E(M){for(let I in n){let R=n[I];if(R[M.id]===void 0)continue;let A=R[M.id];for(let D in A)u(A[D].object),delete A[D];delete R[M.id]}}function C(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function Mx(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let x=0;x<h;x++)d+=u[x];t.update(d,n,1)}function l(c,u,h,p){if(h===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,h);let x=0;for(let v=0;v<h;v++)x+=u[v]*p[v];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Sx(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Tn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let C=E===Ks&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==fi&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==di&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:T,maxFragmentUniforms:m,vertexTextures:y,maxSamples:_}}function wx(i){let e=this,t=null,n=0,r=!1,s=!1,o=new wi,a=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){let d=h.length!==0||p||n!==0||r;return r=p,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,d){let x=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let b=s?0:n,T=b*4,m=f.clippingState||null;l.value=m,m=u(x,p,T,d);for(let y=0;y!==T;++y)m[y]=t[y];f.clippingState=m,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,p,d,x){let v=h!==null?h.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let f=d+v*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let T=0,m=d;T!==v;++T,m+=4)o.copy(h[T]).applyMatrix4(b,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function Tx(i){let e=new WeakMap;function t(o,a){return a===Js?o.mapping=Qr:a===sc&&(o.mapping=jr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Js||a===sc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Al(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var to=4,np=[.125,.215,.35,.446,.526,.582],rs=20,Rh=new Kr,ip=new ke,Ih=null,Ph=0,Dh=0,Lh=!1,is=(1+Math.sqrt(5))/2,eo=1/is,rp=[new W(-is,eo,0),new W(is,eo,0),new W(-eo,0,is),new W(eo,0,is),new W(0,is,-eo),new W(0,is,eo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],Ax=new W,qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Ax}=s;Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ap(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=op(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ih,Ph,Dh),this._renderer.xr.enabled=Lh,e.scissorTest=!1,Wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qr||e.mapping===jr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ih=this._renderer.getRenderTarget(),Ph=this._renderer.getActiveCubeFace(),Dh=this._renderer.getActiveMipmapLevel(),Lh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:Ks,format:Tn,colorSpace:Xr,depthBuffer:!1},r=sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ex(s)),this._blurMaterial=Cx(s,e,t)}return r}_compileMaterial(e){let t=new $e(this._lodPlanes[0],e);this._renderer.compile(t,Rh)}_sceneToCubeUV(e,t,n,r,s){let l=new ln(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,d=h.toneMapping;h.getClearColor(ip),h.toneMapping=er,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let v=new At({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),g=new $e(new tn,v),f=!1,b=e.background;b?b.isColor&&(v.color.copy(b),e.background=null,f=!0):(v.color.copy(ip),f=!0);for(let T=0;T<6;T++){let m=T%3;m===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):m===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));let y=this._cubeSize;Wc(r,m*y,T>2?y:0,y,y),h.setRenderTarget(r),f&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=p,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Qr||e.mapping===jr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ap()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=op());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new $e(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Wc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Rh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=rp[(r-s-1)%rp.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new $e(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*rs-1),v=s/x,g=isFinite(s)?1+Math.floor(u*v):rs;g>rs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rs}`);let f=[],b=0;for(let E=0;E<rs;++E){let C=E/v,S=Math.exp(-C*C/2);f.push(S),E===0?b+=S:E<g&&(b+=2*S)}for(let E=0;E<f.length;E++)f[E]=f[E]/b;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:T}=this;p.dTheta.value=x,p.mipInt.value=T-n;let m=this._sizeLods[r],y=3*m*(r>T-to?r-T+to:0),_=4*(this._cubeSize-m);Wc(t,y,_,3*m,2*m),l.setRenderTarget(t),l.render(h,Rh)}};function Ex(i){let e=[],t=[],n=[],r=i,s=i-to+1+np.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-to?l=np[o-i+to-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,x=6,v=3,g=2,f=1,b=new Float32Array(v*x*d),T=new Float32Array(g*x*d),m=new Float32Array(f*x*d);for(let _=0;_<d;_++){let E=_%3*2/3-1,C=_>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];b.set(S,v*x*_),T.set(p,g*x*_);let M=[_,_,_,_,_,_];m.set(M,f*x*_)}let y=new Qe;y.setAttribute("position",new tt(b,v)),y.setAttribute("uv",new tt(T,g)),y.setAttribute("faceIndex",new tt(m,f)),e.push(y),r>to&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function sp(i,e,t){let n=new $n(i,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Cx(i,e,t){let n=new Float32Array(rs),r=new W(0,1,0);return new pt({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function op(){return new pt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ap(){return new pt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function Rx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Js||l===sc,u=l===Qr||l===jr;if(c||u){let h=e.get(a),p=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new qc(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new qc(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Ix(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Os("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Px(i,e,t,n){let r={},s=new WeakMap;function o(h){let p=h.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(h,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(h){let p=h.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(h){let p=[],d=h.index,x=h.attributes.position,v=0;if(d!==null){let b=d.array;v=d.version;for(let T=0,m=b.length;T<m;T+=3){let y=b[T+0],_=b[T+1],E=b[T+2];p.push(y,_,_,E,E,y)}}else if(x!==void 0){let b=x.array;v=x.version;for(let T=0,m=b.length/3-1;T<m;T+=3){let y=T+0,_=T+1,E=T+2;p.push(y,_,_,E,E,y)}}else return;let g=new(Sh(p)?$o:Jo)(p,1);g.version=v;let f=s.get(h);f&&e.remove(f),s.set(h,g)}function u(h){let p=s.get(h);if(p){let d=h.index;d!==null&&p.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Dx(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,s,p*o,x),t.update(d,n,x))}function u(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,x);let g=0;for(let f=0;f<x;f++)g+=d[f];t.update(g,n,1)}function h(p,d,x,v){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/o,d[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,v,0,x);let f=0;for(let b=0;b<x;b++)f+=d[b]*v[b];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Lx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Ux(i,e,t){let n=new WeakMap,r=new xt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],T=0;d===!0&&(T=1),x===!0&&(T=2),v===!0&&(T=3);let m=a.attributes.position.count*T,y=1;m>e.maxTextureSize&&(y=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*y*4*h),E=new Yo(_,m,y,h);E.type=di,E.needsUpdate=!0;let C=T*4;for(let M=0;M<h;M++){let I=g[M],R=f[M],A=b[M],D=m*y*4*M;for(let N=0;N<I.count;N++){let z=N*C;d===!0&&(r.fromBufferAttribute(I,N),_[D+z+0]=r.x,_[D+z+1]=r.y,_[D+z+2]=r.z,_[D+z+3]=0),x===!0&&(r.fromBufferAttribute(R,N),_[D+z+4]=r.x,_[D+z+5]=r.y,_[D+z+6]=r.z,_[D+z+7]=0),v===!0&&(r.fromBufferAttribute(A,N),_[D+z+8]=r.x,_[D+z+9]=r.y,_[D+z+10]=r.z,_[D+z+11]=A.itemSize===4?r.w:1)}}p={count:h,texture:E,size:new Fe(m,y)},n.set(a,p),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function Fx(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Ap=new gn,lp=new Yr(1,1),Ep=new Yo,Cp=new wl,Rp=new Qo,cp=[],up=[],hp=new Float32Array(16),fp=new Float32Array(9),dp=new Float32Array(4);function io(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=cp[r];if(s===void 0&&(s=new Float32Array(r),cp[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yc(i,e){let t=up[e];t===void 0&&(t=new Int32Array(e),up[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function kx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;dp.set(n),i.uniformMatrix2fv(this.addr,!1,dp),$t(t,n)}}function Vx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;fp.set(n),i.uniformMatrix3fv(this.addr,!1,fp),$t(t,n)}}function Gx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;hp.set(n),i.uniformMatrix4fv(this.addr,!1,hp),$t(t,n)}}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Yx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Kx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(lp.compareFunction=bh,s=lp):s=Ap,t.setTexture2D(e||s,r)}function Qx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Cp,r)}function jx(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Rp,r)}function e2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||Ep,r)}function t2(i){switch(i){case 5126:return Nx;case 35664:return Bx;case 35665:return Ox;case 35666:return zx;case 35674:return kx;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return Jx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return Kx;case 35679:case 36299:case 36307:return Qx;case 35680:case 36300:case 36308:case 36293:return jx;case 36289:case 36303:case 36311:case 36292:return e2}}function n2(i,e){i.uniform1fv(this.addr,e)}function i2(i,e){let t=io(e,this.size,2);i.uniform2fv(this.addr,t)}function r2(i,e){let t=io(e,this.size,3);i.uniform3fv(this.addr,t)}function s2(i,e){let t=io(e,this.size,4);i.uniform4fv(this.addr,t)}function o2(i,e){let t=io(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function a2(i,e){let t=io(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function l2(i,e){let t=io(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function c2(i,e){i.uniform1iv(this.addr,e)}function u2(i,e){i.uniform2iv(this.addr,e)}function h2(i,e){i.uniform3iv(this.addr,e)}function f2(i,e){i.uniform4iv(this.addr,e)}function d2(i,e){i.uniform1uiv(this.addr,e)}function p2(i,e){i.uniform2uiv(this.addr,e)}function m2(i,e){i.uniform3uiv(this.addr,e)}function g2(i,e){i.uniform4uiv(this.addr,e)}function x2(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ap,s[o])}function v2(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Cp,s[o])}function y2(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Rp,s[o])}function _2(i,e,t){let n=this.cache,r=e.length,s=Yc(t,r);Jt(n,s)||(i.uniform1iv(this.addr,s),$t(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ep,s[o])}function b2(i){switch(i){case 5126:return n2;case 35664:return i2;case 35665:return r2;case 35666:return s2;case 35674:return o2;case 35675:return a2;case 35676:return l2;case 5124:case 35670:return c2;case 35667:case 35671:return u2;case 35668:case 35672:return h2;case 35669:case 35673:return f2;case 5125:return d2;case 36294:return p2;case 36295:return m2;case 36296:return g2;case 35678:case 36198:case 36298:case 36306:case 35682:return x2;case 35679:case 36299:case 36307:return v2;case 35680:case 36300:case 36308:case 36293:return y2;case 36289:case 36303:case 36311:case 36292:return _2}}var Fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t2(t.type)}},Nh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=b2(t.type)}},Bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Uh=/(\w+)(\])?(\[|\.)?/g;function pp(i,e){i.seq.push(e),i.map[e.id]=e}function M2(i,e,t){let n=i.name,r=n.length;for(Uh.lastIndex=0;;){let s=Uh.exec(n),o=Uh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){pp(t,c===void 0?new Fh(a,i,e):new Nh(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Bh(a),pp(t,h)),t=h}}}var no=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);M2(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function mp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var S2=37297,w2=0;function T2(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var gp=new je;function A2(i){ut._getMatrix(gp,ut.workingColorSpace,i);let e=`mat3( ${gp.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Xo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function xp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+T2(i.getShaderSource(e),a)}else return s}function E2(i,e){let t=A2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function C2(i,e){let t;switch(e){case Dd:t="Linear";break;case Ld:t="Reinhard";break;case Ud:t="Cineon";break;case Fd:t="ACESFilmic";break;case Bd:t="AgX";break;case Od:t="Neutral";break;case Nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Xc=new W;function R2(){ut.getLuminanceCoefficients(Xc);let i=Xc.x.toFixed(4),e=Xc.y.toFixed(4),t=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function I2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(va).join(`
`)}function P2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function D2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function va(i){return i!==""}function vp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var L2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oh(i){return i.replace(L2,F2)}var U2=new Map;function F2(i,e){let t=nt[e];if(t===void 0){let n=U2.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Oh(t)}var N2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _p(i){return i.replace(N2,B2)}function B2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function O2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ha?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ii&&(e="SHADOWMAP_TYPE_VSM"),e}function z2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Qr:case jr:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function k2(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===jr&&(e="ENVMAP_MODE_REFRACTION"),e}function V2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rc:e="ENVMAP_BLENDING_MULTIPLY";break;case Id:e="ENVMAP_BLENDING_MIX";break;case Pd:e="ENVMAP_BLENDING_ADD";break}return e}function G2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=O2(t),c=z2(t),u=k2(t),h=V2(t),p=G2(t),d=I2(t),x=P2(s),v=r.createProgram(),g,f,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(va).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(va).join(`
`),f.length>0&&(f+=`
`)):(g=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(va).join(`
`),f=[bp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==er?"#define TONE_MAPPING":"",t.toneMapping!==er?nt.tonemapping_pars_fragment:"",t.toneMapping!==er?C2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,E2("linearToOutputTexel",t.outputColorSpace),R2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(va).join(`
`)),o=Oh(o),o=vp(o,t),o=yp(o,t),a=Oh(a),a=vp(a,t),a=yp(a,t),o=_p(o),a=_p(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Mh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=b+g+o,m=b+f+a,y=mp(r,r.VERTEX_SHADER,T),_=mp(r,r.FRAGMENT_SHADER,m);r.attachShader(v,y),r.attachShader(v,_),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(I){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",A=r.getShaderInfoLog(y)||"",D=r.getShaderInfoLog(_)||"",N=R.trim(),z=A.trim(),J=D.trim(),K=!0,ue=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,_);else{let fe=xp(r,y,"vertex"),Q=xp(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+N+`
`+fe+`
`+Q)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(z===""||J==="")&&(ue=!1);ue&&(I.diagnostics={runnable:K,programLog:N,vertexShader:{log:z,prefix:g},fragmentShader:{log:J,prefix:f}})}r.deleteShader(y),r.deleteShader(_),C=new no(r,v),S=D2(r,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,S2)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w2++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=_,this}var W2=0,zh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kh(e),t.set(e,n)),n}},kh=class{constructor(e){this.id=W2++,this.code=e,this.usedTimes=0}};function X2(i,e,t,n,r,s,o){let a=new Zo,l=new zh,c=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,R,A){let D=R.fog,N=A.geometry,z=S.isMeshStandardMaterial?R.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),K=J&&J.mapping===fa?J.image.height:null,ue=x[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let fe=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Q=fe!==void 0?fe.length:0,q=0;N.morphAttributes.position!==void 0&&(q=1),N.morphAttributes.normal!==void 0&&(q=2),N.morphAttributes.color!==void 0&&(q=3);let j,he,le,Z;if(ue){let dt=Di[ue];j=dt.vertexShader,he=dt.fragmentShader}else j=S.vertexShader,he=S.fragmentShader,l.update(S),le=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);let Y=i.getRenderTarget(),ce=i.state.buffers.depth.getReversed(),ee=A.isInstancedMesh===!0,oe=A.isBatchedMesh===!0,xe=!!S.map,re=!!S.matcap,O=!!J,Ie=!!S.aoMap,Te=!!S.lightMap,Ce=!!S.bumpMap,we=!!S.normalMap,Pe=!!S.displacementMap,Re=!!S.emissiveMap,_e=!!S.metalnessMap,Ze=!!S.roughnessMap,k=S.anisotropy>0,P=S.clearcoat>0,w=S.dispersion>0,B=S.iridescence>0,L=S.sheen>0,V=S.transmission>0,F=k&&!!S.anisotropyMap,H=P&&!!S.clearcoatMap,ne=P&&!!S.clearcoatNormalMap,ie=P&&!!S.clearcoatRoughnessMap,G=B&&!!S.iridescenceMap,$=B&&!!S.iridescenceThicknessMap,X=L&&!!S.sheenColorMap,me=L&&!!S.sheenRoughnessMap,ge=!!S.specularMap,Se=!!S.specularColorMap,Ge=!!S.specularIntensityMap,te=V&&!!S.transmissionMap,Me=V&&!!S.thicknessMap,Ae=!!S.gradientMap,Ne=!!S.alphaMap,be=S.alphaTest>0,ve=!!S.alphaHash,Ve=!!S.extensions,Ke=er;S.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ke=i.toneMapping);let Tt={shaderID:ue,shaderType:S.type,shaderName:S.name,vertexShader:j,fragmentShader:he,defines:S.defines,customVertexShaderID:le,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:oe,batchingColor:oe&&A._colorsTexture!==null,instancing:ee,instancingColor:ee&&A.instanceColor!==null,instancingMorph:ee&&A.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Xr,alphaToCoverage:!!S.alphaToCoverage,map:xe,matcap:re,envMap:O,envMapMode:O&&J.mapping,envMapCubeUVHeight:K,aoMap:Ie,lightMap:Te,bumpMap:Ce,normalMap:we,displacementMap:p&&Pe,emissiveMap:Re,normalMapObjectSpace:we&&S.normalMapType===Gd,normalMapTangentSpace:we&&S.normalMapType===Gc,metalnessMap:_e,roughnessMap:Ze,anisotropy:k,anisotropyMap:F,clearcoat:P,clearcoatMap:H,clearcoatNormalMap:ne,clearcoatRoughnessMap:ie,dispersion:w,iridescence:B,iridescenceMap:G,iridescenceThicknessMap:$,sheen:L,sheenColorMap:X,sheenRoughnessMap:me,specularMap:ge,specularColorMap:Se,specularIntensityMap:Ge,transmission:V,transmissionMap:te,thicknessMap:Me,gradientMap:Ae,opaque:S.transparent===!1&&S.blending===Hr&&S.alphaToCoverage===!1,alphaMap:Ne,alphaTest:be,alphaHash:ve,combine:S.combine,mapUv:xe&&v(S.map.channel),aoMapUv:Ie&&v(S.aoMap.channel),lightMapUv:Te&&v(S.lightMap.channel),bumpMapUv:Ce&&v(S.bumpMap.channel),normalMapUv:we&&v(S.normalMap.channel),displacementMapUv:Pe&&v(S.displacementMap.channel),emissiveMapUv:Re&&v(S.emissiveMap.channel),metalnessMapUv:_e&&v(S.metalnessMap.channel),roughnessMapUv:Ze&&v(S.roughnessMap.channel),anisotropyMapUv:F&&v(S.anisotropyMap.channel),clearcoatMapUv:H&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:X&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(S.sheenRoughnessMap.channel),specularMapUv:ge&&v(S.specularMap.channel),specularColorMapUv:Se&&v(S.specularColorMap.channel),specularIntensityMapUv:Ge&&v(S.specularIntensityMap.channel),transmissionMapUv:te&&v(S.transmissionMap.channel),thicknessMapUv:Me&&v(S.thicknessMap.channel),alphaMapUv:Ne&&v(S.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(we||k),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(xe||Ne),fog:!!D,useFog:S.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ce,skinning:A.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:q,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ke,decodeVideoTexture:xe&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===vt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&ut.getTransfer(S.emissiveMap.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ft,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ve&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&S.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(M,S),T(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function m(S){let M=x[S.type],I;if(M){let R=Di[M];I=jd.clone(R.uniforms)}else I=S.uniforms;return I}function y(S,M){let I;for(let R=0,A=u.length;R<A;R++){let D=u[R];if(D.cacheKey===M){I=D,++I.usedTimes;break}}return I===void 0&&(I=new H2(i,M,S,s),u.push(I)),I}function _(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:m,acquireProgram:y,releaseProgram:_,releaseShaderCache:E,programs:u,dispose:C}}function q2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Y2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Mp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,p,d,x,v,g){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:d,groupOrder:x,renderOrder:h.renderOrder,z:v,group:g},i[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=d,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=v,f.group=g),e++,f}function a(h,p,d,x,v,g){let f=o(h,p,d,x,v,g);d.transmission>0?n.push(f):d.transparent===!0?r.push(f):t.push(f)}function l(h,p,d,x,v,g){let f=o(h,p,d,x,v,g);d.transmission>0?n.unshift(f):d.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,p){t.length>1&&t.sort(h||Y2),n.length>1&&n.sort(p||Mp),r.length>1&&r.sort(p||Mp)}function u(){for(let h=e,p=i.length;h<p;h++){let d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Z2(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Sp,i.set(n,[o])):r>=s.length?(o=new Sp,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function J2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new ke};break;case"SpotLight":t={position:new W,direction:new W,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function $2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var K2=0;function Q2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j2(i){let e=new J2,t=$2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new ot,o=new ot;function a(c){let u=0,h=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,x=0,v=0,g=0,f=0,b=0,T=0,m=0,y=0,_=0,E=0;c.sort(Q2);for(let S=0,M=c.length;S<M;S++){let I=c[S],R=I.color,A=I.intensity,D=I.distance,N=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=R.r*A,h+=R.g*A,p+=R.b*A;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],A);E++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,K=t.get(I);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=I.shadow.matrix,b++}n.directional[d]=z,d++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(R).multiplyScalar(A),z.distance=D,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[v]=z;let J=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,J.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[v]=J.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=N,m++}v++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(R).multiplyScalar(A),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=z,g++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let J=I.shadow,K=t.get(I);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=N,n.pointShadowMatrix[x]=I.shadow.matrix,T++}n.point[x]=z,x++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(A),z.groundColor.copy(I.groundColor).multiplyScalar(A),n.hemi[f]=z,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=p;let C=n.hash;(C.directionalLength!==d||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==f||C.numDirectionalShadows!==b||C.numPointShadows!==T||C.numSpotShadows!==m||C.numSpotMaps!==y||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=x,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=m+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,C.directionalLength=d,C.pointLength=x,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=f,C.numDirectionalShadows=b,C.numPointShadows=T,C.numSpotShadows=m,C.numSpotMaps=y,C.numLightProbes=E,n.version=K2++)}function l(c,u){let h=0,p=0,d=0,x=0,v=0,g=u.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let T=c[f];if(T.isDirectionalLight){let m=n.directional[h];m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),h++}else if(T.isSpotLight){let m=n.spot[d];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),d++}else if(T.isRectAreaLight){let m=n.rectArea[x];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(g),o.identity(),s.copy(T.matrixWorld),s.premultiply(g),o.extractRotation(s),m.halfWidth.set(T.width*.5,0,0),m.halfHeight.set(0,T.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(T.isPointLight){let m=n.point[p];m.position.setFromMatrixPosition(T.matrixWorld),m.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){let m=n.hemi[v];m.direction.setFromMatrixPosition(T.matrixWorld),m.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function wp(i){let e=new j2(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ev(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new wp(i),e.set(r,[a])):s>=o.length?(a=new wp(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var tv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nv=`uniform sampler2D shadow_pass;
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
}`;function iv(i,e,t){let n=new Xs,r=new Fe,s=new Fe,o=new xt,a=new Ol({depthPacking:Vd}),l=new zl,c={},u=t.maxTextureSize,h={[hi]:cn,[cn]:hi,[ft]:ft},p=new pt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:tv,fragmentShader:nv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new $e(x,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ha;let f=this.type;this.render=function(_,E,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ji),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=f!==Ii&&this.type===Ii,D=f===Ii&&this.type!==Ii;for(let N=0,z=_.length;N<z;N++){let J=_[N],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let ue=K.getFrameExtents();if(r.multiply(ue),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ue.x),r.x=s.x*ue.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ue.y),r.y=s.y*ue.y,K.mapSize.y=s.y)),K.map===null||A===!0||D===!0){let Q=this.type!==Ii?{minFilter:Dn,magFilter:Dn}:{};K.map!==null&&K.map.dispose(),K.map=new $n(r.x,r.y,Q),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();let fe=K.getViewportCount();for(let Q=0;Q<fe;Q++){let q=K.getViewport(Q);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),R.viewport(o),K.updateMatrices(J,Q),n=K.getFrustum(),m(E,C,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===Ii&&b(K,C),K.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,I)};function b(_,E){let C=e.update(v);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new $n(r.x,r.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(E,null,C,p,v,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(E,null,C,d,v,null)}function T(_,E,C,S){let M=null,I=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let R=M.uuid,A=E.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let N=D[A];N===void 0&&(N=M.clone(),D[A]=N,E.addEventListener("dispose",y)),M=N}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Ii?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=C}return M}function m(_,E,C,S,M){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===Ii)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);let A=e.update(_),D=_.material;if(Array.isArray(D)){let N=A.groups;for(let z=0,J=N.length;z<J;z++){let K=N[z],ue=D[K.materialIndex];if(ue&&ue.visible){let fe=T(_,ue,S,M);_.onBeforeShadow(i,_,E,C,A,fe,K),i.renderBufferDirect(C,null,A,fe,_,K),_.onAfterShadow(i,_,E,C,A,fe,K)}}}else if(D.visible){let N=T(_,D,S,M);_.onBeforeShadow(i,_,E,C,A,N,null),i.renderBufferDirect(C,null,A,N,_,null),_.onAfterShadow(i,_,E,C,A,N,null)}}let R=_.children;for(let A=0,D=R.length;A<D;A++)m(R[A],E,C,S,M)}function y(_){_.target.removeEventListener("dispose",y);for(let C in c){let S=c[C],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var rv={[Kl]:Ql,[jl]:nc,[ec]:ic,[Wr]:tc,[Ql]:Kl,[nc]:jl,[ic]:ec,[tc]:Wr};function sv(i,e){function t(){let te=!1,Me=new xt,Ae=null,Ne=new xt(0,0,0,0);return{setMask:function(be){Ae!==be&&!te&&(i.colorMask(be,be,be,be),Ae=be)},setLocked:function(be){te=be},setClear:function(be,ve,Ve,Ke,Tt){Tt===!0&&(be*=Ke,ve*=Ke,Ve*=Ke),Me.set(be,ve,Ve,Ke),Ne.equals(Me)===!1&&(i.clearColor(be,ve,Ve,Ke),Ne.copy(Me))},reset:function(){te=!1,Ae=null,Ne.set(-1,0,0,0)}}}function n(){let te=!1,Me=!1,Ae=null,Ne=null,be=null;return{setReversed:function(ve){if(Me!==ve){let Ve=e.get("EXT_clip_control");ve?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT),Me=ve;let Ke=be;be=null,this.setClear(Ke)}},getReversed:function(){return Me},setTest:function(ve){ve?Y(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(ve){Ae!==ve&&!te&&(i.depthMask(ve),Ae=ve)},setFunc:function(ve){if(Me&&(ve=rv[ve]),Ne!==ve){switch(ve){case Kl:i.depthFunc(i.NEVER);break;case Ql:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case Wr:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ne=ve}},setLocked:function(ve){te=ve},setClear:function(ve){be!==ve&&(Me&&(ve=1-ve),i.clearDepth(ve),be=ve)},reset:function(){te=!1,Ae=null,Ne=null,be=null,Me=!1}}}function r(){let te=!1,Me=null,Ae=null,Ne=null,be=null,ve=null,Ve=null,Ke=null,Tt=null;return{setTest:function(dt){te||(dt?Y(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(dt){Me!==dt&&!te&&(i.stencilMask(dt),Me=dt)},setFunc:function(dt,Wi,Si){(Ae!==dt||Ne!==Wi||be!==Si)&&(i.stencilFunc(dt,Wi,Si),Ae=dt,Ne=Wi,be=Si)},setOp:function(dt,Wi,Si){(ve!==dt||Ve!==Wi||Ke!==Si)&&(i.stencilOp(dt,Wi,Si),ve=dt,Ve=Wi,Ke=Si)},setLocked:function(dt){te=dt},setClear:function(dt){Tt!==dt&&(i.clearStencil(dt),Tt=dt)},reset:function(){te=!1,Me=null,Ae=null,Ne=null,be=null,ve=null,Ve=null,Ke=null,Tt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},p=new WeakMap,d=[],x=null,v=!1,g=null,f=null,b=null,T=null,m=null,y=null,_=null,E=new ke(0,0,0),C=0,S=!1,M=null,I=null,R=null,A=null,D=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(K)[1]),z=J>=1):K.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),z=J>=2);let ue=null,fe={},Q=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),j=new xt().fromArray(Q),he=new xt().fromArray(q);function le(te,Me,Ae,Ne){let be=new Uint8Array(4),ve=i.createTexture();i.bindTexture(te,ve),i.texParameteri(te,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(te,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<Ae;Ve++)te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,Ne,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Me+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return ve}let Z={};Z[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Wr),Ce(!1),we(uh),Y(i.CULL_FACE),Ie(ji);function Y(te){u[te]!==!0&&(i.enable(te),u[te]=!0)}function ce(te){u[te]!==!1&&(i.disable(te),u[te]=!1)}function ee(te,Me){return h[te]!==Me?(i.bindFramebuffer(te,Me),h[te]=Me,te===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Me),te===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function oe(te,Me){let Ae=d,Ne=!1;if(te){Ae=p.get(Me),Ae===void 0&&(Ae=[],p.set(Me,Ae));let be=te.textures;if(Ae.length!==be.length||Ae[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ve=be.length;ve<Ve;ve++)Ae[ve]=i.COLOR_ATTACHMENT0+ve;Ae.length=be.length,Ne=!0}}else Ae[0]!==i.BACK&&(Ae[0]=i.BACK,Ne=!0);Ne&&i.drawBuffers(Ae)}function xe(te){return x!==te?(i.useProgram(te),x=te,!0):!1}let re={[_r]:i.FUNC_ADD,[dd]:i.FUNC_SUBTRACT,[pd]:i.FUNC_REVERSE_SUBTRACT};re[md]=i.MIN,re[gd]=i.MAX;let O={[xd]:i.ZERO,[vd]:i.ONE,[yd]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[Sd]:i.DST_COLOR,[bd]:i.DST_ALPHA,[_d]:i.ONE_MINUS_SRC_COLOR,[vl]:i.ONE_MINUS_SRC_ALPHA,[wd]:i.ONE_MINUS_DST_COLOR,[Md]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Ed]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ie(te,Me,Ae,Ne,be,ve,Ve,Ke,Tt,dt){if(te===ji){v===!0&&(ce(i.BLEND),v=!1);return}if(v===!1&&(Y(i.BLEND),v=!0),te!==fd){if(te!==g||dt!==S){if((f!==_r||m!==_r)&&(i.blendEquation(i.FUNC_ADD),f=_r,m=_r),dt)switch(te){case Hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}else switch(te){case Hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ln:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",te);break}b=null,T=null,y=null,_=null,E.set(0,0,0),C=0,g=te,S=dt}return}be=be||Me,ve=ve||Ae,Ve=Ve||Ne,(Me!==f||be!==m)&&(i.blendEquationSeparate(re[Me],re[be]),f=Me,m=be),(Ae!==b||Ne!==T||ve!==y||Ve!==_)&&(i.blendFuncSeparate(O[Ae],O[Ne],O[ve],O[Ve]),b=Ae,T=Ne,y=ve,_=Ve),(Ke.equals(E)===!1||Tt!==C)&&(i.blendColor(Ke.r,Ke.g,Ke.b,Tt),E.copy(Ke),C=Tt),g=te,S=!1}function Te(te,Me){te.side===ft?ce(i.CULL_FACE):Y(i.CULL_FACE);let Ae=te.side===cn;Me&&(Ae=!Ae),Ce(Ae),te.blending===Hr&&te.transparent===!1?Ie(ji):Ie(te.blending,te.blendEquation,te.blendSrc,te.blendDst,te.blendEquationAlpha,te.blendSrcAlpha,te.blendDstAlpha,te.blendColor,te.blendAlpha,te.premultipliedAlpha),o.setFunc(te.depthFunc),o.setTest(te.depthTest),o.setMask(te.depthWrite),s.setMask(te.colorWrite);let Ne=te.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(te.stencilWriteMask),a.setFunc(te.stencilFunc,te.stencilRef,te.stencilFuncMask),a.setOp(te.stencilFail,te.stencilZFail,te.stencilZPass)),Re(te.polygonOffset,te.polygonOffsetFactor,te.polygonOffsetUnits),te.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(te){M!==te&&(te?i.frontFace(i.CW):i.frontFace(i.CCW),M=te)}function we(te){te!==cd?(Y(i.CULL_FACE),te!==I&&(te===uh?i.cullFace(i.BACK):te===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),I=te}function Pe(te){te!==R&&(z&&i.lineWidth(te),R=te)}function Re(te,Me,Ae){te?(Y(i.POLYGON_OFFSET_FILL),(A!==Me||D!==Ae)&&(i.polygonOffset(Me,Ae),A=Me,D=Ae)):ce(i.POLYGON_OFFSET_FILL)}function _e(te){te?Y(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Ze(te){te===void 0&&(te=i.TEXTURE0+N-1),ue!==te&&(i.activeTexture(te),ue=te)}function k(te,Me,Ae){Ae===void 0&&(ue===null?Ae=i.TEXTURE0+N-1:Ae=ue);let Ne=fe[Ae];Ne===void 0&&(Ne={type:void 0,texture:void 0},fe[Ae]=Ne),(Ne.type!==te||Ne.texture!==Me)&&(ue!==Ae&&(i.activeTexture(Ae),ue=Ae),i.bindTexture(te,Me||Z[te]),Ne.type=te,Ne.texture=Me)}function P(){let te=fe[ue];te!==void 0&&te.type!==void 0&&(i.bindTexture(te.type,null),te.type=void 0,te.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function B(){try{i.compressedTexImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function L(){try{i.texSubImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function V(){try{i.texSubImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function H(){try{i.compressedTexSubImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ne(){try{i.texStorage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function ie(){try{i.texStorage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function G(){try{i.texImage2D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function $(){try{i.texImage3D(...arguments)}catch(te){console.error("THREE.WebGLState:",te)}}function X(te){j.equals(te)===!1&&(i.scissor(te.x,te.y,te.z,te.w),j.copy(te))}function me(te){he.equals(te)===!1&&(i.viewport(te.x,te.y,te.z,te.w),he.copy(te))}function ge(te,Me){let Ae=c.get(Me);Ae===void 0&&(Ae=new WeakMap,c.set(Me,Ae));let Ne=Ae.get(te);Ne===void 0&&(Ne=i.getUniformBlockIndex(Me,te.name),Ae.set(te,Ne))}function Se(te,Me){let Ne=c.get(Me).get(te);l.get(Me)!==Ne&&(i.uniformBlockBinding(Me,Ne,te.__bindingPointIndex),l.set(Me,Ne))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ue=null,fe={},h={},p=new WeakMap,d=[],x=null,v=!1,g=null,f=null,b=null,T=null,m=null,y=null,_=null,E=new ke(0,0,0),C=0,S=!1,M=null,I=null,R=null,A=null,D=null,j.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Y,disable:ce,bindFramebuffer:ee,drawBuffers:oe,useProgram:xe,setBlending:Ie,setMaterial:Te,setFlipSided:Ce,setCullFace:we,setLineWidth:Pe,setPolygonOffset:Re,setScissorTest:_e,activeTexture:Ze,bindTexture:k,unbindTexture:P,compressedTexImage2D:w,compressedTexImage3D:B,texImage2D:G,texImage3D:$,updateUBOMapping:ge,uniformBlockBinding:Se,texStorage2D:ne,texStorage3D:ie,texSubImage2D:L,texSubImage3D:V,compressedTexSubImage2D:F,compressedTexSubImage3D:H,scissor:X,viewport:me,reset:Ge}}function ov(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,h,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return d?new OffscreenCanvas(P,w):Bs("canvas")}function v(P,w,B){let L=1,V=k(P);if((V.width>B||V.height>B)&&(L=B/Math.max(V.width,V.height)),L<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let F=Math.floor(L*V.width),H=Math.floor(L*V.height);h===void 0&&(h=x(F,H));let ne=w?x(F,H):h;return ne.width=F,ne.height=H,ne.getContext("2d").drawImage(P,0,0,F,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+F+"x"+H+")."),ne}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),P;return P}function g(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,w,B,L,V=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let F=w;if(w===i.RED&&(B===i.FLOAT&&(F=i.R32F),B===i.HALF_FLOAT&&(F=i.R16F),B===i.UNSIGNED_BYTE&&(F=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.R8UI),B===i.UNSIGNED_SHORT&&(F=i.R16UI),B===i.UNSIGNED_INT&&(F=i.R32UI),B===i.BYTE&&(F=i.R8I),B===i.SHORT&&(F=i.R16I),B===i.INT&&(F=i.R32I)),w===i.RG&&(B===i.FLOAT&&(F=i.RG32F),B===i.HALF_FLOAT&&(F=i.RG16F),B===i.UNSIGNED_BYTE&&(F=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.RG8UI),B===i.UNSIGNED_SHORT&&(F=i.RG16UI),B===i.UNSIGNED_INT&&(F=i.RG32UI),B===i.BYTE&&(F=i.RG8I),B===i.SHORT&&(F=i.RG16I),B===i.INT&&(F=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.RGB8UI),B===i.UNSIGNED_SHORT&&(F=i.RGB16UI),B===i.UNSIGNED_INT&&(F=i.RGB32UI),B===i.BYTE&&(F=i.RGB8I),B===i.SHORT&&(F=i.RGB16I),B===i.INT&&(F=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),B===i.UNSIGNED_INT&&(F=i.RGBA32UI),B===i.BYTE&&(F=i.RGBA8I),B===i.SHORT&&(F=i.RGBA16I),B===i.INT&&(F=i.RGBA32I)),w===i.RGB&&(B===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),w===i.RGBA){let H=V?Xo:ut.getTransfer(L);B===i.FLOAT&&(F=i.RGBA32F),B===i.HALF_FLOAT&&(F=i.RGBA16F),B===i.UNSIGNED_BYTE&&(F=H===vt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return(F===i.R16F||F===i.R32F||F===i.RG16F||F===i.RG32F||F===i.RGBA16F||F===i.RGBA32F)&&e.get("EXT_color_buffer_float"),F}function m(P,w){let B;return P?w===null||w===Pi||w===Qs?B=i.DEPTH24_STENCIL8:w===di?B=i.DEPTH32F_STENCIL8:w===$s&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Pi||w===Qs?B=i.DEPTH_COMPONENT24:w===di?B=i.DEPTH_COMPONENT32F:w===$s&&(B=i.DEPTH_COMPONENT16),B}function y(P,w){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==Dn&&P.minFilter!==Wt?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function _(P){let w=P.target;w.removeEventListener("dispose",_),C(w),w.isVideoTexture&&u.delete(w)}function E(P){let w=P.target;w.removeEventListener("dispose",E),M(w)}function C(P){let w=n.get(P);if(w.__webglInit===void 0)return;let B=P.source,L=p.get(B);if(L){let V=L[w.__cacheKey];V.usedTimes--,V.usedTimes===0&&S(P),Object.keys(L).length===0&&p.delete(B)}n.remove(P)}function S(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let B=P.source,L=p.get(B);delete L[w.__cacheKey],o.memory.textures--}function M(P){let w=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let L=0;L<6;L++){if(Array.isArray(w.__webglFramebuffer[L]))for(let V=0;V<w.__webglFramebuffer[L].length;V++)i.deleteFramebuffer(w.__webglFramebuffer[L][V]);else i.deleteFramebuffer(w.__webglFramebuffer[L]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[L])}else{if(Array.isArray(w.__webglFramebuffer))for(let L=0;L<w.__webglFramebuffer.length;L++)i.deleteFramebuffer(w.__webglFramebuffer[L]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let L=0;L<w.__webglColorRenderbuffer.length;L++)w.__webglColorRenderbuffer[L]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[L]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=P.textures;for(let L=0,V=B.length;L<V;L++){let F=n.get(B[L]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(B[L])}n.remove(P)}let I=0;function R(){I=0}function A(){let P=I;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),I+=1,P}function D(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function N(P,w){let B=n.get(P);if(P.isVideoTexture&&_e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&B.__version!==P.version){let L=P.image;if(L===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(L.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(B,P,w);return}}else P.isExternalTexture&&(B.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function z(P,w){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Z(B,P,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function J(P,w){let B=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&B.__version!==P.version){Z(B,P,w);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function K(P,w){let B=n.get(P);if(P.version>0&&B.__version!==P.version){Y(B,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}let ue={[wn]:i.REPEAT,[vr]:i.CLAMP_TO_EDGE,[Ai]:i.MIRRORED_REPEAT},fe={[Dn]:i.NEAREST,[zd]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[oc]:i.LINEAR_MIPMAP_NEAREST,[un]:i.LINEAR_MIPMAP_LINEAR},Q={[Hd]:i.NEVER,[Jd]:i.ALWAYS,[Wd]:i.LESS,[bh]:i.LEQUAL,[Xd]:i.EQUAL,[Zd]:i.GEQUAL,[qd]:i.GREATER,[Yd]:i.NOTEQUAL};function q(P,w){if(w.type===di&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Wt||w.magFilter===oc||w.magFilter===da||w.magFilter===un||w.minFilter===Wt||w.minFilter===oc||w.minFilter===da||w.minFilter===un)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ue[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ue[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ue[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,fe[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Q[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Dn||w.minFilter!==da&&w.minFilter!==un||w.type===di&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function j(P,w){let B=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",_));let L=w.source,V=p.get(L);V===void 0&&(V={},p.set(L,V));let F=D(w);if(F!==P.__cacheKey){V[F]===void 0&&(V[F]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),V[F].usedTimes++;let H=V[P.__cacheKey];H!==void 0&&(V[P.__cacheKey].usedTimes--,H.usedTimes===0&&S(w)),P.__cacheKey=F,P.__webglTexture=V[F].texture}return B}function he(P,w,B){return Math.floor(Math.floor(P/B)/w)}function le(P,w,B,L){let F=P.updateRanges;if(F.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,B,L,w.data);else{F.sort(($,X)=>$.start-X.start);let H=0;for(let $=1;$<F.length;$++){let X=F[H],me=F[$],ge=X.start+X.count,Se=he(me.start,w.width,4),Ge=he(X.start,w.width,4);me.start<=ge+1&&Se===Ge&&he(me.start+me.count-1,w.width,4)===Se?X.count=Math.max(X.count,me.start+me.count-X.start):(++H,F[H]=me)}F.length=H+1;let ne=i.getParameter(i.UNPACK_ROW_LENGTH),ie=i.getParameter(i.UNPACK_SKIP_PIXELS),G=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let $=0,X=F.length;$<X;$++){let me=F[$],ge=Math.floor(me.start/4),Se=Math.ceil(me.count/4),Ge=ge%w.width,te=Math.floor(ge/w.width),Me=Se,Ae=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,te),t.texSubImage2D(i.TEXTURE_2D,0,Ge,te,Me,Ae,B,L,w.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),i.pixelStorei(i.UNPACK_SKIP_ROWS,G)}}function Z(P,w,B){let L=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(L=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(L=i.TEXTURE_3D);let V=j(P,w),F=w.source;t.bindTexture(L,P.__webglTexture,i.TEXTURE0+B);let H=n.get(F);if(F.version!==H.__version||V===!0){t.activeTexture(i.TEXTURE0+B);let ne=ut.getPrimaries(ut.workingColorSpace),ie=w.colorSpace===pi?null:ut.getPrimaries(w.colorSpace),G=w.colorSpace===pi||ne===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,G);let $=v(w.image,!1,r.maxTextureSize);$=Ze(w,$);let X=s.convert(w.format,w.colorSpace),me=s.convert(w.type),ge=T(w.internalFormat,X,me,w.colorSpace,w.isVideoTexture);q(L,w);let Se,Ge=w.mipmaps,te=w.isVideoTexture!==!0,Me=H.__version===void 0||V===!0,Ae=F.dataReady,Ne=y(w,$);if(w.isDepthTexture)ge=m(w.format===js,w.type),Me&&(te?t.texStorage2D(i.TEXTURE_2D,1,ge,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,ge,$.width,$.height,0,X,me,null));else if(w.isDataTexture)if(Ge.length>0){te&&Me&&t.texStorage2D(i.TEXTURE_2D,Ne,ge,Ge[0].width,Ge[0].height);for(let be=0,ve=Ge.length;be<ve;be++)Se=Ge[be],te?Ae&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Se.width,Se.height,X,me,Se.data):t.texImage2D(i.TEXTURE_2D,be,ge,Se.width,Se.height,0,X,me,Se.data);w.generateMipmaps=!1}else te?(Me&&t.texStorage2D(i.TEXTURE_2D,Ne,ge,$.width,$.height),Ae&&le(w,$,X,me)):t.texImage2D(i.TEXTURE_2D,0,ge,$.width,$.height,0,X,me,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){te&&Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ge,Ge[0].width,Ge[0].height,$.depth);for(let be=0,ve=Ge.length;be<ve;be++)if(Se=Ge[be],w.format!==Tn)if(X!==null)if(te){if(Ae)if(w.layerUpdates.size>0){let Ve=Ch(Se.width,Se.height,w.format,w.type);for(let Ke of w.layerUpdates){let Tt=Se.data.subarray(Ke*Ve/Se.data.BYTES_PER_ELEMENT,(Ke+1)*Ve/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,Ke,Se.width,Se.height,1,X,Tt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,Se.width,Se.height,$.depth,X,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,be,ge,Se.width,Se.height,$.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?Ae&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,be,0,0,0,Se.width,Se.height,$.depth,X,me,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,be,ge,Se.width,Se.height,$.depth,0,X,me,Se.data)}else{te&&Me&&t.texStorage2D(i.TEXTURE_2D,Ne,ge,Ge[0].width,Ge[0].height);for(let be=0,ve=Ge.length;be<ve;be++)Se=Ge[be],w.format!==Tn?X!==null?te?Ae&&t.compressedTexSubImage2D(i.TEXTURE_2D,be,0,0,Se.width,Se.height,X,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,be,ge,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?Ae&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,Se.width,Se.height,X,me,Se.data):t.texImage2D(i.TEXTURE_2D,be,ge,Se.width,Se.height,0,X,me,Se.data)}else if(w.isDataArrayTexture)if(te){if(Me&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,ge,$.width,$.height,$.depth),Ae)if(w.layerUpdates.size>0){let be=Ch($.width,$.height,w.format,w.type);for(let ve of w.layerUpdates){let Ve=$.data.subarray(ve*be/$.data.BYTES_PER_ELEMENT,(ve+1)*be/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ve,$.width,$.height,1,X,me,Ve)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,X,me,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ge,$.width,$.height,$.depth,0,X,me,$.data);else if(w.isData3DTexture)te?(Me&&t.texStorage3D(i.TEXTURE_3D,Ne,ge,$.width,$.height,$.depth),Ae&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,X,me,$.data)):t.texImage3D(i.TEXTURE_3D,0,ge,$.width,$.height,$.depth,0,X,me,$.data);else if(w.isFramebufferTexture){if(Me)if(te)t.texStorage2D(i.TEXTURE_2D,Ne,ge,$.width,$.height);else{let be=$.width,ve=$.height;for(let Ve=0;Ve<Ne;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,ge,be,ve,0,X,me,null),be>>=1,ve>>=1}}else if(Ge.length>0){if(te&&Me){let be=k(Ge[0]);t.texStorage2D(i.TEXTURE_2D,Ne,ge,be.width,be.height)}for(let be=0,ve=Ge.length;be<ve;be++)Se=Ge[be],te?Ae&&t.texSubImage2D(i.TEXTURE_2D,be,0,0,X,me,Se):t.texImage2D(i.TEXTURE_2D,be,ge,X,me,Se);w.generateMipmaps=!1}else if(te){if(Me){let be=k($);t.texStorage2D(i.TEXTURE_2D,Ne,ge,be.width,be.height)}Ae&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,X,me,$)}else t.texImage2D(i.TEXTURE_2D,0,ge,X,me,$);g(w)&&f(L),H.__version=F.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Y(P,w,B){if(w.image.length!==6)return;let L=j(P,w),V=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+B);let F=n.get(V);if(V.version!==F.__version||L===!0){t.activeTexture(i.TEXTURE0+B);let H=ut.getPrimaries(ut.workingColorSpace),ne=w.colorSpace===pi?null:ut.getPrimaries(w.colorSpace),ie=w.colorSpace===pi||H===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let G=w.isCompressedTexture||w.image[0].isCompressedTexture,$=w.image[0]&&w.image[0].isDataTexture,X=[];for(let ve=0;ve<6;ve++)!G&&!$?X[ve]=v(w.image[ve],!0,r.maxCubemapSize):X[ve]=$?w.image[ve].image:w.image[ve],X[ve]=Ze(w,X[ve]);let me=X[0],ge=s.convert(w.format,w.colorSpace),Se=s.convert(w.type),Ge=T(w.internalFormat,ge,Se,w.colorSpace),te=w.isVideoTexture!==!0,Me=F.__version===void 0||L===!0,Ae=V.dataReady,Ne=y(w,me);q(i.TEXTURE_CUBE_MAP,w);let be;if(G){te&&Me&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ge,me.width,me.height);for(let ve=0;ve<6;ve++){be=X[ve].mipmaps;for(let Ve=0;Ve<be.length;Ve++){let Ke=be[Ve];w.format!==Tn?ge!==null?te?Ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,Ke.width,Ke.height,ge,Ke.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,Ge,Ke.width,Ke.height,0,Ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,0,0,Ke.width,Ke.height,ge,Se,Ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve,Ge,Ke.width,Ke.height,0,ge,Se,Ke.data)}}}else{if(be=w.mipmaps,te&&Me){be.length>0&&Ne++;let ve=k(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ne,Ge,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if($){te?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,X[ve].width,X[ve].height,ge,Se,X[ve].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ge,X[ve].width,X[ve].height,0,ge,Se,X[ve].data);for(let Ve=0;Ve<be.length;Ve++){let Tt=be[Ve].image[ve].image;te?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,Tt.width,Tt.height,ge,Se,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,Ge,Tt.width,Tt.height,0,ge,Se,Tt.data)}}else{te?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,ge,Se,X[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Ge,ge,Se,X[ve]);for(let Ve=0;Ve<be.length;Ve++){let Ke=be[Ve];te?Ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,0,0,ge,Se,Ke.image[ve]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ve+1,Ge,ge,Se,Ke.image[ve])}}}g(w)&&f(i.TEXTURE_CUBE_MAP),F.__version=V.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function ce(P,w,B,L,V,F){let H=s.convert(B.format,B.colorSpace),ne=s.convert(B.type),ie=T(B.internalFormat,H,ne,B.colorSpace),G=n.get(w),$=n.get(B);if($.__renderTarget=w,!G.__hasExternalTextures){let X=Math.max(1,w.width>>F),me=Math.max(1,w.height>>F);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?t.texImage3D(V,F,ie,X,me,w.depth,0,H,ne,null):t.texImage2D(V,F,ie,X,me,0,H,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Re(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,V,$.__webglTexture,0,Pe(w)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,L,V,$.__webglTexture,F),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(P,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let L=w.depthTexture,V=L&&L.isDepthTexture?L.type:null,F=m(w.stencilBuffer,V),H=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=Pe(w);Re(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,F,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,F,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,F,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,P)}else{let L=w.textures;for(let V=0;V<L.length;V++){let F=L[V],H=s.convert(F.format,F.colorSpace),ne=s.convert(F.type),ie=T(F.internalFormat,H,ne,F.colorSpace),G=Pe(w);B&&Re(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,G,ie,w.width,w.height):Re(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,G,ie,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ie,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(P,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let L=n.get(w.depthTexture);L.__renderTarget=w,(!L.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),N(w.depthTexture,0);let V=L.__webglTexture,F=Pe(w);if(w.depthTexture.format===Ns)Re(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(w.depthTexture.format===js)Re(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function xe(P){let w=n.get(P),B=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let L=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),L){let V=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,L.removeEventListener("dispose",V)};L.addEventListener("dispose",V),w.__depthDisposeCallback=V}w.__boundDepthTexture=L}if(P.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let L=P.texture.mipmaps;L&&L.length>0?oe(w.__webglFramebuffer[0],P):oe(w.__webglFramebuffer,P)}else if(B){w.__webglDepthbuffer=[];for(let L=0;L<6;L++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[L]),w.__webglDepthbuffer[L]===void 0)w.__webglDepthbuffer[L]=i.createRenderbuffer(),ee(w.__webglDepthbuffer[L],P,!1);else{let V=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer[L];i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,F)}}else{let L=P.texture.mipmaps;if(L&&L.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),ee(w.__webglDepthbuffer,P,!1);else{let V=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,F),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,F)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(P,w,B){let L=n.get(P);w!==void 0&&ce(L.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&xe(P)}function O(P){let w=P.texture,B=n.get(P),L=n.get(w);P.addEventListener("dispose",E);let V=P.textures,F=P.isWebGLCubeRenderTarget===!0,H=V.length>1;if(H||(L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture()),L.__version=w.version,o.memory.textures++),F){B.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[ne]=[];for(let ie=0;ie<w.mipmaps.length;ie++)B.__webglFramebuffer[ne][ie]=i.createFramebuffer()}else B.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let ne=0;ne<w.mipmaps.length;ne++)B.__webglFramebuffer[ne]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(H)for(let ne=0,ie=V.length;ne<ie;ne++){let G=n.get(V[ne]);G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Re(P)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ne=0;ne<V.length;ne++){let ie=V[ne];B.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ne]);let G=s.convert(ie.format,ie.colorSpace),$=s.convert(ie.type),X=T(ie.internalFormat,G,$,ie.colorSpace,P.isXRRenderTarget===!0),me=Pe(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,me,X,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,B.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(B.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(F){t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture),q(i.TEXTURE_CUBE_MAP,w);for(let ne=0;ne<6;ne++)if(w.mipmaps&&w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)ce(B.__webglFramebuffer[ne][ie],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ie);else ce(B.__webglFramebuffer[ne],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);g(w)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let ne=0,ie=V.length;ne<ie;ne++){let G=V[ne],$=n.get(G),X=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(X=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,$.__webglTexture),q(X,G),ce(B.__webglFramebuffer,P,G,i.COLOR_ATTACHMENT0+ne,X,0),g(G)&&f(X)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ne=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,L.__webglTexture),q(ne,w),w.mipmaps&&w.mipmaps.length>0)for(let ie=0;ie<w.mipmaps.length;ie++)ce(B.__webglFramebuffer[ie],P,w,i.COLOR_ATTACHMENT0,ne,ie);else ce(B.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ne,0);g(w)&&f(ne),t.unbindTexture()}P.depthBuffer&&xe(P)}function Ie(P){let w=P.textures;for(let B=0,L=w.length;B<L;B++){let V=w[B];if(g(V)){let F=b(P),H=n.get(V).__webglTexture;t.bindTexture(F,H),f(F),t.unbindTexture()}}}let Te=[],Ce=[];function we(P){if(P.samples>0){if(Re(P)===!1){let w=P.textures,B=P.width,L=P.height,V=i.COLOR_BUFFER_BIT,F=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=n.get(P),ne=w.length>1;if(ne)for(let G=0;G<w.length;G++)t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer);let ie=P.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let G=0;G<w.length;G++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,H.__webglColorRenderbuffer[G]);let $=n.get(w[G]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$,0)}i.blitFramebuffer(0,0,B,L,0,0,B,L,V,i.NEAREST),l===!0&&(Te.length=0,Ce.length=0,Te.push(i.COLOR_ATTACHMENT0+G),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Te.push(F),Ce.push(F),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ce)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let G=0;G<w.length;G++){t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,H.__webglColorRenderbuffer[G]);let $=n.get(w[G]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,H.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.TEXTURE_2D,$,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Pe(P){return Math.min(r.maxSamples,P.samples)}function Re(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function _e(P){let w=o.render.frame;u.get(P)!==w&&(u.set(P,w),P.update())}function Ze(P,w){let B=P.colorSpace,L=P.format,V=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||B!==Xr&&B!==pi&&(ut.getTransfer(B)===vt?(L!==Tn||V!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function k(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=K,this.rebindTextures=re,this.setupRenderTarget=O,this.updateRenderTargetMipmap=Ie,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=Re}function av(i,e){function t(n,r=pi){let s,o=ut.getTransfer(r);if(n===fi)return i.UNSIGNED_BYTE;if(n===lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===ac)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===vh)return i.ALPHA;if(n===yh)return i.RGB;if(n===Tn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===js)return i.DEPTH_STENCIL;if(n===uc)return i.RED;if(n===hc)return i.RED_INTEGER;if(n===_h)return i.RG;if(n===fc)return i.RG_INTEGER;if(n===dc)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===pa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===pa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===xc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===pc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===yc||n===_c)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===vc||n===yc)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===_c)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===Mc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc||n===Ic||n===Pc||n===Dc||n===Lc||n===Uc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===bc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Sc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fc||n===Nc||n===Bc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Fc)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Oc||n===zc||n===kc||n===Vc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Oc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===zc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===kc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Vc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ia(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new pt({vertexShader:lv,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $e(new Lt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Qi{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,p=null,d=null,x=null,v=typeof XRWebGLBinding<"u",g=new Vh,f={},b=t.getContextAttributes(),T=null,m=null,y=[],_=[],E=new Fe,C=null,S=new ln;S.viewport=new xt;let M=new ln;M.viewport=new xt;let I=[S,M],R=new $l,A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Y=y[Z];return Y===void 0&&(Y=new Vs,y[Z]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(Z){let Y=y[Z];return Y===void 0&&(Y=new Vs,y[Z]=Y),Y.getGripSpace()},this.getHand=function(Z){let Y=y[Z];return Y===void 0&&(Y=new Vs,y[Z]=Y),Y.getHandSpace()};function N(Z){let Y=_.indexOf(Z.inputSource);if(Y===-1)return;let ce=y[Y];ce!==void 0&&(ce.update(Z.inputSource,Z.frame,c||o),ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",N),r.removeEventListener("selectstart",N),r.removeEventListener("selectend",N),r.removeEventListener("squeeze",N),r.removeEventListener("squeezestart",N),r.removeEventListener("squeezeend",N),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",J);for(let Z=0;Z<y.length;Z++){let Y=_[Z];Y!==null&&(_[Z]=null,y[Z].disconnect(Y))}A=null,D=null,g.reset();for(let Z in f)delete f[Z];e.setRenderTarget(T),d=null,p=null,h=null,r=null,m=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",N),r.addEventListener("selectstart",N),r.addEventListener("selectend",N),r.addEventListener("squeeze",N),r.addEventListener("squeezestart",N),r.addEventListener("squeezeend",N),r.addEventListener("end",z),r.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ee=null,oe=null;b.depth&&(oe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=b.stencil?js:Ns,ee=b.stencil?Qs:Pi);let xe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(xe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),m=new $n(p.textureWidth,p.textureHeight,{format:Tn,type:fi,depthTexture:new Yr(p.textureWidth,p.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),m=new $n(d.framebufferWidth,d.framebufferHeight,{format:Tn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Z){for(let Y=0;Y<Z.removed.length;Y++){let ce=Z.removed[Y],ee=_.indexOf(ce);ee>=0&&(_[ee]=null,y[ee].disconnect(ce))}for(let Y=0;Y<Z.added.length;Y++){let ce=Z.added[Y],ee=_.indexOf(ce);if(ee===-1){for(let xe=0;xe<y.length;xe++)if(xe>=_.length){_.push(ce),ee=xe;break}else if(_[xe]===null){_[xe]=ce,ee=xe;break}if(ee===-1)break}let oe=y[ee];oe&&oe.connect(ce)}}let K=new W,ue=new W;function fe(Z,Y,ce){K.setFromMatrixPosition(Y.matrixWorld),ue.setFromMatrixPosition(ce.matrixWorld);let ee=K.distanceTo(ue),oe=Y.projectionMatrix.elements,xe=ce.projectionMatrix.elements,re=oe[14]/(oe[10]-1),O=oe[14]/(oe[10]+1),Ie=(oe[9]+1)/oe[5],Te=(oe[9]-1)/oe[5],Ce=(oe[8]-1)/oe[0],we=(xe[8]+1)/xe[0],Pe=re*Ce,Re=re*we,_e=ee/(-Ce+we),Ze=_e*-Ce;if(Y.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ze),Z.translateZ(_e),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),oe[10]===-1)Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{let k=re+_e,P=O+_e,w=Pe-Ze,B=Re+(ee-Ze),L=Ie*O/P*k,V=Te*O/P*k;Z.projectionMatrix.makePerspective(w,B,L,V,k,P),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Q(Z,Y){Y===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Y.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let Y=Z.near,ce=Z.far;g.texture!==null&&(g.depthNear>0&&(Y=g.depthNear),g.depthFar>0&&(ce=g.depthFar)),R.near=M.near=S.near=Y,R.far=M.far=S.far=ce,(A!==R.near||D!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),A=R.near,D=R.far),R.layers.mask=Z.layers.mask|6,S.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let ee=Z.parent,oe=R.cameras;Q(R,ee);for(let xe=0;xe<oe.length;xe++)Q(oe[xe],ee);oe.length===2?fe(R,S,M):R.projectionMatrix.copy(S.projectionMatrix),q(Z,R,ee)};function q(Z,Y,ce){ce===null?Z.matrix.copy(Y.matrixWorld):(Z.matrix.copy(ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Y.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Y.projectionMatrix),Z.projectionMatrixInverse.copy(Y.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=bl*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(Z){l=Z,p!==null&&(p.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(R)},this.getCameraTexture=function(Z){return f[Z]};let j=null;function he(Z,Y){if(u=Y.getViewerPose(c||o),x=Y,u!==null){let ce=u.views;d!==null&&(e.setRenderTargetFramebuffer(m,d.framebuffer),e.setRenderTarget(m));let ee=!1;ce.length!==R.cameras.length&&(R.cameras.length=0,ee=!0);for(let O=0;O<ce.length;O++){let Ie=ce[O],Te=null;if(d!==null)Te=d.getViewport(Ie);else{let we=h.getViewSubImage(p,Ie);Te=we.viewport,O===0&&(e.setRenderTargetTextures(m,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(m))}let Ce=I[O];Ce===void 0&&(Ce=new ln,Ce.layers.enable(O),Ce.viewport=new xt,I[O]=Ce),Ce.matrix.fromArray(Ie.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(Ie.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Te.x,Te.y,Te.width,Te.height),O===0&&(R.matrix.copy(Ce.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ee===!0&&R.cameras.push(Ce)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=n.getBinding();let O=h.getDepthInformation(ce[0]);O&&O.isValid&&O.texture&&g.init(O,r.renderState)}if(oe&&oe.includes("camera-access")&&v){e.state.unbindTexture(),h=n.getBinding();for(let O=0;O<ce.length;O++){let Ie=ce[O].camera;if(Ie){let Te=f[Ie];Te||(Te=new ia,f[Ie]=Te);let Ce=h.getCameraImage(Ie);Te.sourceTexture=Ce}}}}for(let ce=0;ce<y.length;ce++){let ee=_[ce],oe=y[ce];ee!==null&&oe!==void 0&&oe.update(ee,Y,c||o)}j&&j(Z,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),x=null}let le=new Tp;le.setAnimationLoop(he),this.setAnimationLoop=function(Z){j=Z},this.dispose=function(){}}},ns=new xn,uv=new ot;function hv(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,wh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function r(g,f,b,T,m){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),u(g,f)):f.isMeshStandardMaterial?(s(g,f),p(g,f),f.isMeshPhysicalMaterial&&d(g,f,m)):f.isMeshMatcapMaterial?(s(g,f),x(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,b,T):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===cn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===cn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=e.get(f),T=b.envMap,m=b.envMapRotation;T&&(g.envMap.value=T,ns.copy(m),ns.x*=-1,ns.y*=-1,ns.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),g.envMapRotation.value.setFromMatrix4(uv.makeRotationFromEuler(ns)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,T){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=T*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function d(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===cn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){let b=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function fv(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,T){let m=T.program;n.uniformBlockBinding(b,m)}function c(b,T){let m=r[b.id];m===void 0&&(x(b),m=u(b),r[b.id]=m,b.addEventListener("dispose",g));let y=T.program;n.updateUBOMapping(b,y);let _=e.render.frame;s[b.id]!==_&&(p(b),s[b.id]=_)}function u(b){let T=h();b.__bindingPointIndex=T;let m=i.createBuffer(),y=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,m),m}function h(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let T=r[b.id],m=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let _=0,E=m.length;_<E;_++){let C=Array.isArray(m[_])?m[_]:[m[_]];for(let S=0,M=C.length;S<M;S++){let I=C[S];if(d(I,_,S,y)===!0){let R=I.__offset,A=Array.isArray(I.value)?I.value:[I.value],D=0;for(let N=0;N<A.length;N++){let z=A[N],J=v(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,R+D,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,D),D+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,T,m,y){let _=b.value,E=T+"_"+m;if(y[E]===void 0)return typeof _=="number"||typeof _=="boolean"?y[E]=_:y[E]=_.clone(),!0;{let C=y[E];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return y[E]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function x(b){let T=b.uniforms,m=0,y=16;for(let E=0,C=T.length;E<C;E++){let S=Array.isArray(T[E])?T[E]:[T[E]];for(let M=0,I=S.length;M<I;M++){let R=S[M],A=Array.isArray(R.value)?R.value:[R.value];for(let D=0,N=A.length;D<N;D++){let z=A[D],J=v(z),K=m%y,ue=K%J.boundary,fe=K+ue;m+=ue,fe!==0&&y-fe<J.storage&&(m+=y-fe),R.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=m,m+=J.storage}}}let _=m%y;return _>0&&(m+=y-_),b.__size=m,b.__cache={},this}function v(b){let T={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(T.boundary=4,T.storage=4):b.isVector2?(T.boundary=8,T.storage=8):b.isVector3||b.isColor?(T.boundary=16,T.storage=12):b.isVector4?(T.boundary=16,T.storage=16):b.isMatrix3?(T.boundary=48,T.storage=48):b.isMatrix4?(T.boundary=64,T.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),T}function g(b){let T=b.target;T.removeEventListener("dispose",g);let m=o.indexOf(T.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function f(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}var ya=class{constructor(e={}){let{canvas:t=$d(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),v=new Int32Array(4),g=null,f=null,b=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,y=!1;this._outputColorSpace=Mt;let _=0,E=0,C=null,S=-1,M=null,I=new xt,R=new xt,A=null,D=new ke(0),N=0,z=t.width,J=t.height,K=1,ue=null,fe=null,Q=new xt(0,0,z,J),q=new xt(0,0,z,J),j=!1,he=new Xs,le=!1,Z=!1,Y=new ot,ce=new W,ee=new xt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function re(){return C===null?K:1}let O=n;function Ie(U,se){return t.getContext(U,se)}try{let U={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",be,!1),O===null){let se="webgl2";if(O=Ie(se,U),O===null)throw Ie(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let Te,Ce,we,Pe,Re,_e,Ze,k,P,w,B,L,V,F,H,ne,ie,G,$,X,me,ge,Se,Ge;function te(){Te=new Ix(O),Te.init(),ge=new av(O,Te),Ce=new Sx(O,Te,e,ge),we=new sv(O,Te),Ce.reversedDepthBuffer&&p&&we.buffers.depth.setReversed(!0),Pe=new Lx(O),Re=new q2,_e=new ov(O,Te,we,Re,Ce,ge,Pe),Ze=new Tx(m),k=new Rx(m),P=new zm(O),Se=new bx(O,P),w=new Px(O,P,Pe,Se),B=new Fx(O,w,P,Pe),$=new Ux(O,Ce,_e),ne=new wx(Re),L=new X2(m,Ze,k,Te,Ce,Se,ne),V=new hv(m,Re),F=new Z2,H=new ev(Te),G=new _x(m,Ze,k,we,B,d,l),ie=new iv(m,B,Ce),Ge=new fv(O,Pe,Ce,we),X=new Mx(O,Te,Pe),me=new Dx(O,Te,Pe),Pe.programs=L.programs,m.capabilities=Ce,m.extensions=Te,m.properties=Re,m.renderLists=F,m.shadowMap=ie,m.state=we,m.info=Pe}te();let Me=new Gh(m,O);this.xr=Me,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let U=Te.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=Te.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(U){U!==void 0&&(K=U,this.setSize(z,J,!1))},this.getSize=function(U){return U.set(z,J)},this.setSize=function(U,se,de=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=U,J=se,t.width=Math.floor(U*K),t.height=Math.floor(se*K),de===!0&&(t.style.width=U+"px",t.style.height=se+"px"),this.setViewport(0,0,U,se)},this.getDrawingBufferSize=function(U){return U.set(z*K,J*K).floor()},this.setDrawingBufferSize=function(U,se,de){z=U,J=se,K=de,t.width=Math.floor(U*de),t.height=Math.floor(se*de),this.setViewport(0,0,U,se)},this.getCurrentViewport=function(U){return U.copy(I)},this.getViewport=function(U){return U.copy(Q)},this.setViewport=function(U,se,de,pe){U.isVector4?Q.set(U.x,U.y,U.z,U.w):Q.set(U,se,de,pe),we.viewport(I.copy(Q).multiplyScalar(K).round())},this.getScissor=function(U){return U.copy(q)},this.setScissor=function(U,se,de,pe){U.isVector4?q.set(U.x,U.y,U.z,U.w):q.set(U,se,de,pe),we.scissor(R.copy(q).multiplyScalar(K).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(U){we.setScissorTest(j=U)},this.setOpaqueSort=function(U){ue=U},this.setTransparentSort=function(U){fe=U},this.getClearColor=function(U){return U.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(U=!0,se=!0,de=!0){let pe=0;if(U){let ae=!1;if(C!==null){let Ee=C.texture.format;ae=Ee===dc||Ee===fc||Ee===hc}if(ae){let Ee=C.texture.type,Ue=Ee===fi||Ee===Pi||Ee===$s||Ee===Qs||Ee===lc||Ee===cc,ze=G.getClearColor(),Be=G.getClearAlpha(),Ye=ze.r,Je=ze.g,We=ze.b;Ue?(x[0]=Ye,x[1]=Je,x[2]=We,x[3]=Be,O.clearBufferuiv(O.COLOR,0,x)):(v[0]=Ye,v[1]=Je,v[2]=We,v[3]=Be,O.clearBufferiv(O.COLOR,0,v))}else pe|=O.COLOR_BUFFER_BIT}se&&(pe|=O.DEPTH_BUFFER_BIT),de&&(pe|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",be,!1),G.dispose(),F.dispose(),H.dispose(),Re.dispose(),Ze.dispose(),k.dispose(),B.dispose(),Se.dispose(),Ge.dispose(),L.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Si),Me.removeEventListener("sessionend",Af),Nr.stop()};function Ae(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let U=Pe.autoReset,se=ie.enabled,de=ie.autoUpdate,pe=ie.needsUpdate,ae=ie.type;te(),Pe.autoReset=U,ie.enabled=se,ie.autoUpdate=de,ie.needsUpdate=pe,ie.type=ae}function be(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ve(U){let se=U.target;se.removeEventListener("dispose",ve),Ve(se)}function Ve(U){Ke(U),Re.remove(U)}function Ke(U){let se=Re.get(U).programs;se!==void 0&&(se.forEach(function(de){L.releaseProgram(de)}),U.isShaderMaterial&&L.releaseShaderCache(U))}this.renderBufferDirect=function(U,se,de,pe,ae,Ee){se===null&&(se=oe);let Ue=ae.isMesh&&ae.matrixWorld.determinant()<0,ze=G0(U,se,de,pe,ae);we.setMaterial(pe,Ue);let Be=de.index,Ye=1;if(pe.wireframe===!0){if(Be=w.getWireframeAttribute(de),Be===void 0)return;Ye=2}let Je=de.drawRange,We=de.attributes.position,st=Je.start*Ye,_t=(Je.start+Je.count)*Ye;Ee!==null&&(st=Math.max(st,Ee.start*Ye),_t=Math.min(_t,(Ee.start+Ee.count)*Ye)),Be!==null?(st=Math.max(st,0),_t=Math.min(_t,Be.count)):We!=null&&(st=Math.max(st,0),_t=Math.min(_t,We.count));let Bt=_t-st;if(Bt<0||Bt===1/0)return;Se.setup(ae,pe,ze,de,Be);let Pt,St=X;if(Be!==null&&(Pt=P.get(Be),St=me,St.setIndex(Pt)),ae.isMesh)pe.wireframe===!0?(we.setLineWidth(pe.wireframeLinewidth*re()),St.setMode(O.LINES)):St.setMode(O.TRIANGLES);else if(ae.isLine){let qe=pe.linewidth;qe===void 0&&(qe=1),we.setLineWidth(qe*re()),ae.isLineSegments?St.setMode(O.LINES):ae.isLineLoop?St.setMode(O.LINE_LOOP):St.setMode(O.LINE_STRIP)}else ae.isPoints?St.setMode(O.POINTS):ae.isSprite&&St.setMode(O.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Os("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(Te.get("WEBGL_multi_draw"))St.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let qe=ae._multiDrawStarts,Ft=ae._multiDrawCounts,ht=ae._multiDrawCount,Bn=Be?P.get(Be).bytesPerElement:1,gs=Re.get(pe).currentProgram.getUniforms();for(let On=0;On<ht;On++)gs.setValue(O,"_gl_DrawID",On),St.render(qe[On]/Bn,Ft[On])}else if(ae.isInstancedMesh)St.renderInstances(st,Bt,ae.count);else if(de.isInstancedBufferGeometry){let qe=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ft=Math.min(de.instanceCount,qe);St.renderInstances(st,Bt,Ft)}else St.render(st,Bt)};function Tt(U,se,de){U.transparent===!0&&U.side===ft&&U.forceSinglePass===!1?(U.side=cn,U.needsUpdate=!0,Va(U,se,de),U.side=hi,U.needsUpdate=!0,Va(U,se,de),U.side=ft):Va(U,se,de)}this.compile=function(U,se,de=null){de===null&&(de=U),f=H.get(de),f.init(se),T.push(f),de.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),U!==de&&U.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(f.pushLight(ae),ae.castShadow&&f.pushShadow(ae))}),f.setupLights();let pe=new Set;return U.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ee=ae.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let ze=Ee[Ue];Tt(ze,de,ae),pe.add(ze)}else Tt(Ee,de,ae),pe.add(Ee)}),f=T.pop(),pe},this.compileAsync=function(U,se,de=null){let pe=this.compile(U,se,de);return new Promise(ae=>{function Ee(){if(pe.forEach(function(Ue){Re.get(Ue).currentProgram.isReady()&&pe.delete(Ue)}),pe.size===0){ae(U);return}setTimeout(Ee,10)}Te.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let dt=null;function Wi(U){dt&&dt(U)}function Si(){Nr.stop()}function Af(){Nr.start()}let Nr=new Tp;Nr.setAnimationLoop(Wi),typeof self<"u"&&Nr.setContext(self),this.setAnimationLoop=function(U){dt=U,Me.setAnimationLoop(U),U===null?Nr.stop():Nr.start()},Me.addEventListener("sessionstart",Si),Me.addEventListener("sessionend",Af),this.render=function(U,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(se),se=Me.getCamera()),U.isScene===!0&&U.onBeforeRender(m,U,se,C),f=H.get(U,T.length),f.init(se),T.push(f),Y.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),he.setFromProjectionMatrix(Y,ui,se.reversedDepth),Z=this.localClippingEnabled,le=ne.init(this.clippingPlanes,Z),g=F.get(U,b.length),g.init(),b.push(g),Me.enabled===!0&&Me.isPresenting===!0){let Ee=m.xr.getDepthSensingMesh();Ee!==null&&wu(Ee,se,-1/0,m.sortObjects)}wu(U,se,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(ue,fe),xe=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,xe&&G.addToRenderList(g,U),this.info.render.frame++,le===!0&&ne.beginShadows();let de=f.state.shadowsArray;ie.render(de,U,se),le===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let pe=g.opaque,ae=g.transmissive;if(f.setupLights(),se.isArrayCamera){let Ee=se.cameras;if(ae.length>0)for(let Ue=0,ze=Ee.length;Ue<ze;Ue++){let Be=Ee[Ue];Cf(pe,ae,U,Be)}xe&&G.render(U);for(let Ue=0,ze=Ee.length;Ue<ze;Ue++){let Be=Ee[Ue];Ef(g,U,Be,Be.viewport)}}else ae.length>0&&Cf(pe,ae,U,se),xe&&G.render(U),Ef(g,U,se);C!==null&&E===0&&(_e.updateMultisampleRenderTarget(C),_e.updateRenderTargetMipmap(C)),U.isScene===!0&&U.onAfterRender(m,U,se),Se.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(f=T[T.length-1],le===!0&&ne.setGlobalState(m.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function wu(U,se,de,pe){if(U.visible===!1)return;if(U.layers.test(se.layers)){if(U.isGroup)de=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(se);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||he.intersectsSprite(U)){pe&&ee.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Y);let Ue=B.update(U),ze=U.material;ze.visible&&g.push(U,Ue,ze,de,ee.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||he.intersectsObject(U))){let Ue=B.update(U),ze=U.material;if(pe&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),ee.copy(U.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),ee.copy(Ue.boundingSphere.center)),ee.applyMatrix4(U.matrixWorld).applyMatrix4(Y)),Array.isArray(ze)){let Be=Ue.groups;for(let Ye=0,Je=Be.length;Ye<Je;Ye++){let We=Be[Ye],st=ze[We.materialIndex];st&&st.visible&&g.push(U,Ue,st,de,ee.z,We)}}else ze.visible&&g.push(U,Ue,ze,de,ee.z,null)}}let Ee=U.children;for(let Ue=0,ze=Ee.length;Ue<ze;Ue++)wu(Ee[Ue],se,de,pe)}function Ef(U,se,de,pe){let ae=U.opaque,Ee=U.transmissive,Ue=U.transparent;f.setupLightsView(de),le===!0&&ne.setGlobalState(m.clippingPlanes,de),pe&&we.viewport(I.copy(pe)),ae.length>0&&ka(ae,se,de),Ee.length>0&&ka(Ee,se,de),Ue.length>0&&ka(Ue,se,de),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Cf(U,se,de,pe){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[pe.id]===void 0&&(f.state.transmissionRenderTarget[pe.id]=new $n(1,1,{generateMipmaps:!0,type:Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float")?Ks:fi,minFilter:un,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ut.workingColorSpace}));let Ee=f.state.transmissionRenderTarget[pe.id],Ue=pe.viewport||I;Ee.setSize(Ue.z*m.transmissionResolutionScale,Ue.w*m.transmissionResolutionScale);let ze=m.getRenderTarget(),Be=m.getActiveCubeFace(),Ye=m.getActiveMipmapLevel();m.setRenderTarget(Ee),m.getClearColor(D),N=m.getClearAlpha(),N<1&&m.setClearColor(16777215,.5),m.clear(),xe&&G.render(de);let Je=m.toneMapping;m.toneMapping=er;let We=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),f.setupLightsView(pe),le===!0&&ne.setGlobalState(m.clippingPlanes,pe),ka(U,de,pe),_e.updateMultisampleRenderTarget(Ee),_e.updateRenderTargetMipmap(Ee),Te.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,Bt=se.length;_t<Bt;_t++){let Pt=se[_t],St=Pt.object,qe=Pt.geometry,Ft=Pt.material,ht=Pt.group;if(Ft.side===ft&&St.layers.test(pe.layers)){let Bn=Ft.side;Ft.side=cn,Ft.needsUpdate=!0,Rf(St,de,pe,qe,Ft,ht),Ft.side=Bn,Ft.needsUpdate=!0,st=!0}}st===!0&&(_e.updateMultisampleRenderTarget(Ee),_e.updateRenderTargetMipmap(Ee))}m.setRenderTarget(ze,Be,Ye),m.setClearColor(D,N),We!==void 0&&(pe.viewport=We),m.toneMapping=Je}function ka(U,se,de){let pe=se.isScene===!0?se.overrideMaterial:null;for(let ae=0,Ee=U.length;ae<Ee;ae++){let Ue=U[ae],ze=Ue.object,Be=Ue.geometry,Ye=Ue.group,Je=Ue.material;Je.allowOverride===!0&&pe!==null&&(Je=pe),ze.layers.test(de.layers)&&Rf(ze,se,de,Be,Je,Ye)}}function Rf(U,se,de,pe,ae,Ee){U.onBeforeRender(m,se,de,pe,ae,Ee),U.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ae.onBeforeRender(m,se,de,pe,U,Ee),ae.transparent===!0&&ae.side===ft&&ae.forceSinglePass===!1?(ae.side=cn,ae.needsUpdate=!0,m.renderBufferDirect(de,se,pe,ae,U,Ee),ae.side=hi,ae.needsUpdate=!0,m.renderBufferDirect(de,se,pe,ae,U,Ee),ae.side=ft):m.renderBufferDirect(de,se,pe,ae,U,Ee),U.onAfterRender(m,se,de,pe,ae,Ee)}function Va(U,se,de){se.isScene!==!0&&(se=oe);let pe=Re.get(U),ae=f.state.lights,Ee=f.state.shadowsArray,Ue=ae.state.version,ze=L.getParameters(U,ae.state,Ee,se,de),Be=L.getProgramCacheKey(ze),Ye=pe.programs;pe.environment=U.isMeshStandardMaterial?se.environment:null,pe.fog=se.fog,pe.envMap=(U.isMeshStandardMaterial?k:Ze).get(U.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&U.envMap===null?se.environmentRotation:U.envMapRotation,Ye===void 0&&(U.addEventListener("dispose",ve),Ye=new Map,pe.programs=Ye);let Je=Ye.get(Be);if(Je!==void 0){if(pe.currentProgram===Je&&pe.lightsStateVersion===Ue)return Pf(U,ze),Je}else ze.uniforms=L.getUniforms(U),U.onBeforeCompile(ze,m),Je=L.acquireProgram(ze,Be),Ye.set(Be,Je),pe.uniforms=ze.uniforms;let We=pe.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(We.clippingPlanes=ne.uniform),Pf(U,ze),pe.needsLights=W0(U),pe.lightsStateVersion=Ue,pe.needsLights&&(We.ambientLightColor.value=ae.state.ambient,We.lightProbe.value=ae.state.probe,We.directionalLights.value=ae.state.directional,We.directionalLightShadows.value=ae.state.directionalShadow,We.spotLights.value=ae.state.spot,We.spotLightShadows.value=ae.state.spotShadow,We.rectAreaLights.value=ae.state.rectArea,We.ltc_1.value=ae.state.rectAreaLTC1,We.ltc_2.value=ae.state.rectAreaLTC2,We.pointLights.value=ae.state.point,We.pointLightShadows.value=ae.state.pointShadow,We.hemisphereLights.value=ae.state.hemi,We.directionalShadowMap.value=ae.state.directionalShadowMap,We.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,We.spotShadowMap.value=ae.state.spotShadowMap,We.spotLightMatrix.value=ae.state.spotLightMatrix,We.spotLightMap.value=ae.state.spotLightMap,We.pointShadowMap.value=ae.state.pointShadowMap,We.pointShadowMatrix.value=ae.state.pointShadowMatrix),pe.currentProgram=Je,pe.uniformsList=null,Je}function If(U){if(U.uniformsList===null){let se=U.currentProgram.getUniforms();U.uniformsList=no.seqWithValue(se.seq,U.uniforms)}return U.uniformsList}function Pf(U,se){let de=Re.get(U);de.outputColorSpace=se.outputColorSpace,de.batching=se.batching,de.batchingColor=se.batchingColor,de.instancing=se.instancing,de.instancingColor=se.instancingColor,de.instancingMorph=se.instancingMorph,de.skinning=se.skinning,de.morphTargets=se.morphTargets,de.morphNormals=se.morphNormals,de.morphColors=se.morphColors,de.morphTargetsCount=se.morphTargetsCount,de.numClippingPlanes=se.numClippingPlanes,de.numIntersection=se.numClipIntersection,de.vertexAlphas=se.vertexAlphas,de.vertexTangents=se.vertexTangents,de.toneMapping=se.toneMapping}function G0(U,se,de,pe,ae){se.isScene!==!0&&(se=oe),_e.resetTextureUnits();let Ee=se.fog,Ue=pe.isMeshStandardMaterial?se.environment:null,ze=C===null?m.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Xr,Be=(pe.isMeshStandardMaterial?k:Ze).get(pe.envMap||Ue),Ye=pe.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,Je=!!de.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),We=!!de.morphAttributes.position,st=!!de.morphAttributes.normal,_t=!!de.morphAttributes.color,Bt=er;pe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Bt=m.toneMapping);let Pt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,St=Pt!==void 0?Pt.length:0,qe=Re.get(pe),Ft=f.state.lights;if(le===!0&&(Z===!0||U!==M)){let Mn=U===M&&pe.id===S;ne.setState(pe,U,Mn)}let ht=!1;pe.version===qe.__version?(qe.needsLights&&qe.lightsStateVersion!==Ft.state.version||qe.outputColorSpace!==ze||ae.isBatchedMesh&&qe.batching===!1||!ae.isBatchedMesh&&qe.batching===!0||ae.isBatchedMesh&&qe.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&qe.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&qe.instancing===!1||!ae.isInstancedMesh&&qe.instancing===!0||ae.isSkinnedMesh&&qe.skinning===!1||!ae.isSkinnedMesh&&qe.skinning===!0||ae.isInstancedMesh&&qe.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&qe.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&qe.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&qe.instancingMorph===!1&&ae.morphTexture!==null||qe.envMap!==Be||pe.fog===!0&&qe.fog!==Ee||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==ne.numPlanes||qe.numIntersection!==ne.numIntersection)||qe.vertexAlphas!==Ye||qe.vertexTangents!==Je||qe.morphTargets!==We||qe.morphNormals!==st||qe.morphColors!==_t||qe.toneMapping!==Bt||qe.morphTargetsCount!==St)&&(ht=!0):(ht=!0,qe.__version=pe.version);let Bn=qe.currentProgram;ht===!0&&(Bn=Va(pe,se,ae));let gs=!1,On=!1,Io=!1,Nt=Bn.getUniforms(),Yn=qe.uniforms;if(we.useProgram(Bn.program)&&(gs=!0,On=!0,Io=!0),pe.id!==S&&(S=pe.id,On=!0),gs||M!==U){we.buffers.depth.getReversed()&&U.reversedDepth!==!0&&(U._reversedDepth=!0,U.updateProjectionMatrix()),Nt.setValue(O,"projectionMatrix",U.projectionMatrix),Nt.setValue(O,"viewMatrix",U.matrixWorldInverse);let Pn=Nt.map.cameraPosition;Pn!==void 0&&Pn.setValue(O,ce.setFromMatrixPosition(U.matrixWorld)),Ce.logarithmicDepthBuffer&&Nt.setValue(O,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&Nt.setValue(O,"isOrthographic",U.isOrthographicCamera===!0),M!==U&&(M=U,On=!0,Io=!0)}if(ae.isSkinnedMesh){Nt.setOptional(O,ae,"bindMatrix"),Nt.setOptional(O,ae,"bindMatrixInverse");let Mn=ae.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),Nt.setValue(O,"boneTexture",Mn.boneTexture,_e))}ae.isBatchedMesh&&(Nt.setOptional(O,ae,"batchingTexture"),Nt.setValue(O,"batchingTexture",ae._matricesTexture,_e),Nt.setOptional(O,ae,"batchingIdTexture"),Nt.setValue(O,"batchingIdTexture",ae._indirectTexture,_e),Nt.setOptional(O,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Nt.setValue(O,"batchingColorTexture",ae._colorsTexture,_e));let Zn=de.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&$.update(ae,de,Bn),(On||qe.receiveShadow!==ae.receiveShadow)&&(qe.receiveShadow=ae.receiveShadow,Nt.setValue(O,"receiveShadow",ae.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(Yn.envMap.value=Be,Yn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&se.environment!==null&&(Yn.envMapIntensity.value=se.environmentIntensity),On&&(Nt.setValue(O,"toneMappingExposure",m.toneMappingExposure),qe.needsLights&&H0(Yn,Io),Ee&&pe.fog===!0&&V.refreshFogUniforms(Yn,Ee),V.refreshMaterialUniforms(Yn,pe,K,J,f.state.transmissionRenderTarget[U.id]),no.upload(O,If(qe),Yn,_e)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(no.upload(O,If(qe),Yn,_e),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&Nt.setValue(O,"center",ae.center),Nt.setValue(O,"modelViewMatrix",ae.modelViewMatrix),Nt.setValue(O,"normalMatrix",ae.normalMatrix),Nt.setValue(O,"modelMatrix",ae.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){let Mn=pe.uniformsGroups;for(let Pn=0,Tu=Mn.length;Pn<Tu;Pn++){let Br=Mn[Pn];Ge.update(Br,Bn),Ge.bind(Br,Bn)}}return Bn}function H0(U,se){U.ambientLightColor.needsUpdate=se,U.lightProbe.needsUpdate=se,U.directionalLights.needsUpdate=se,U.directionalLightShadows.needsUpdate=se,U.pointLights.needsUpdate=se,U.pointLightShadows.needsUpdate=se,U.spotLights.needsUpdate=se,U.spotLightShadows.needsUpdate=se,U.rectAreaLights.needsUpdate=se,U.hemisphereLights.needsUpdate=se}function W0(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(U,se,de){let pe=Re.get(U);pe.__autoAllocateDepthBuffer=U.resolveDepthBuffer===!1,pe.__autoAllocateDepthBuffer===!1&&(pe.__useRenderToTexture=!1),Re.get(U.texture).__webglTexture=se,Re.get(U.depthTexture).__webglTexture=pe.__autoAllocateDepthBuffer?void 0:de,pe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(U,se){let de=Re.get(U);de.__webglFramebuffer=se,de.__useDefaultFramebuffer=se===void 0};let X0=O.createFramebuffer();this.setRenderTarget=function(U,se=0,de=0){C=U,_=se,E=de;let pe=!0,ae=null,Ee=!1,Ue=!1;if(U){let Be=Re.get(U);if(Be.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(O.FRAMEBUFFER,null),pe=!1;else if(Be.__webglFramebuffer===void 0)_e.setupRenderTarget(U);else if(Be.__hasExternalTextures)_e.rebindTextures(U,Re.get(U.texture).__webglTexture,Re.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let We=U.depthTexture;if(Be.__boundDepthTexture!==We){if(We!==null&&Re.has(We)&&(U.width!==We.image.width||U.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(U)}}let Ye=U.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ue=!0);let Je=Re.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Je[se])?ae=Je[se][de]:ae=Je[se],Ee=!0):U.samples>0&&_e.useMultisampledRTT(U)===!1?ae=Re.get(U).__webglMultisampledFramebuffer:Array.isArray(Je)?ae=Je[de]:ae=Je,I.copy(U.viewport),R.copy(U.scissor),A=U.scissorTest}else I.copy(Q).multiplyScalar(K).floor(),R.copy(q).multiplyScalar(K).floor(),A=j;if(de!==0&&(ae=X0),we.bindFramebuffer(O.FRAMEBUFFER,ae)&&pe&&we.drawBuffers(U,ae),we.viewport(I),we.scissor(R),we.setScissorTest(A),Ee){let Be=Re.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+se,Be.__webglTexture,de)}else if(Ue){let Be=se;for(let Ye=0;Ye<U.textures.length;Ye++){let Je=Re.get(U.textures[Ye]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ye,Je.__webglTexture,de,Be)}}else if(U!==null&&de!==0){let Be=Re.get(U.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Be.__webglTexture,de)}S=-1},this.readRenderTargetPixels=function(U,se,de,pe,ae,Ee,Ue,ze=0){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Re.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be){we.bindFramebuffer(O.FRAMEBUFFER,Be);try{let Ye=U.textures[ze],Je=Ye.format,We=Ye.type;if(!Ce.textureFormatReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=U.width-pe&&de>=0&&de<=U.height-ae&&(U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ze),O.readPixels(se,de,pe,ae,ge.convert(Je),ge.convert(We),Ee))}finally{let Ye=C!==null?Re.get(C).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(U,se,de,pe,ae,Ee,Ue,ze=0){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Re.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ue!==void 0&&(Be=Be[Ue]),Be)if(se>=0&&se<=U.width-pe&&de>=0&&de<=U.height-ae){we.bindFramebuffer(O.FRAMEBUFFER,Be);let Ye=U.textures[ze],Je=Ye.format,We=Ye.type;if(!Ce.textureFormatReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.bufferData(O.PIXEL_PACK_BUFFER,Ee.byteLength,O.STREAM_READ),U.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ze),O.readPixels(se,de,pe,ae,ge.convert(Je),ge.convert(We),0);let _t=C!==null?Re.get(C).__webglFramebuffer:null;we.bindFramebuffer(O.FRAMEBUFFER,_t);let Bt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Kd(O,Bt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,st),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ee),O.deleteBuffer(st),O.deleteSync(Bt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(U,se=null,de=0){let pe=Math.pow(2,-de),ae=Math.floor(U.image.width*pe),Ee=Math.floor(U.image.height*pe),Ue=se!==null?se.x:0,ze=se!==null?se.y:0;_e.setTexture2D(U,0),O.copyTexSubImage2D(O.TEXTURE_2D,de,0,0,Ue,ze,ae,Ee),we.unbindTexture()};let q0=O.createFramebuffer(),Y0=O.createFramebuffer();this.copyTextureToTexture=function(U,se,de=null,pe=null,ae=0,Ee=null){Ee===null&&(ae!==0?(Os("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=ae,ae=0):Ee=0);let Ue,ze,Be,Ye,Je,We,st,_t,Bt,Pt=U.isCompressedTexture?U.mipmaps[Ee]:U.image;if(de!==null)Ue=de.max.x-de.min.x,ze=de.max.y-de.min.y,Be=de.isBox3?de.max.z-de.min.z:1,Ye=de.min.x,Je=de.min.y,We=de.isBox3?de.min.z:0;else{let Zn=Math.pow(2,-ae);Ue=Math.floor(Pt.width*Zn),ze=Math.floor(Pt.height*Zn),U.isDataArrayTexture?Be=Pt.depth:U.isData3DTexture?Be=Math.floor(Pt.depth*Zn):Be=1,Ye=0,Je=0,We=0}pe!==null?(st=pe.x,_t=pe.y,Bt=pe.z):(st=0,_t=0,Bt=0);let St=ge.convert(se.format),qe=ge.convert(se.type),Ft;se.isData3DTexture?(_e.setTexture3D(se,0),Ft=O.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(_e.setTexture2DArray(se,0),Ft=O.TEXTURE_2D_ARRAY):(_e.setTexture2D(se,0),Ft=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,se.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,se.unpackAlignment);let ht=O.getParameter(O.UNPACK_ROW_LENGTH),Bn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),gs=O.getParameter(O.UNPACK_SKIP_PIXELS),On=O.getParameter(O.UNPACK_SKIP_ROWS),Io=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Pt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Pt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ye),O.pixelStorei(O.UNPACK_SKIP_ROWS,Je),O.pixelStorei(O.UNPACK_SKIP_IMAGES,We);let Nt=U.isDataArrayTexture||U.isData3DTexture,Yn=se.isDataArrayTexture||se.isData3DTexture;if(U.isDepthTexture){let Zn=Re.get(U),Mn=Re.get(se),Pn=Re.get(Zn.__renderTarget),Tu=Re.get(Mn.__renderTarget);we.bindFramebuffer(O.READ_FRAMEBUFFER,Pn.__webglFramebuffer),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,Tu.__webglFramebuffer);for(let Br=0;Br<Be;Br++)Nt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(U).__webglTexture,ae,We+Br),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Re.get(se).__webglTexture,Ee,Bt+Br)),O.blitFramebuffer(Ye,Je,Ue,ze,st,_t,Ue,ze,O.DEPTH_BUFFER_BIT,O.NEAREST);we.bindFramebuffer(O.READ_FRAMEBUFFER,null),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(ae!==0||U.isRenderTargetTexture||Re.has(U)){let Zn=Re.get(U),Mn=Re.get(se);we.bindFramebuffer(O.READ_FRAMEBUFFER,q0),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,Y0);for(let Pn=0;Pn<Be;Pn++)Nt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Zn.__webglTexture,ae,We+Pn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Zn.__webglTexture,ae),Yn?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Mn.__webglTexture,Ee,Bt+Pn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Mn.__webglTexture,Ee),ae!==0?O.blitFramebuffer(Ye,Je,Ue,ze,st,_t,Ue,ze,O.COLOR_BUFFER_BIT,O.NEAREST):Yn?O.copyTexSubImage3D(Ft,Ee,st,_t,Bt+Pn,Ye,Je,Ue,ze):O.copyTexSubImage2D(Ft,Ee,st,_t,Ye,Je,Ue,ze);we.bindFramebuffer(O.READ_FRAMEBUFFER,null),we.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Yn?U.isDataTexture||U.isData3DTexture?O.texSubImage3D(Ft,Ee,st,_t,Bt,Ue,ze,Be,St,qe,Pt.data):se.isCompressedArrayTexture?O.compressedTexSubImage3D(Ft,Ee,st,_t,Bt,Ue,ze,Be,St,Pt.data):O.texSubImage3D(Ft,Ee,st,_t,Bt,Ue,ze,Be,St,qe,Pt):U.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ee,st,_t,Ue,ze,St,qe,Pt.data):U.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ee,st,_t,Pt.width,Pt.height,St,Pt.data):O.texSubImage2D(O.TEXTURE_2D,Ee,st,_t,Ue,ze,St,qe,Pt);O.pixelStorei(O.UNPACK_ROW_LENGTH,ht),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Bn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,gs),O.pixelStorei(O.UNPACK_SKIP_ROWS,On),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Io),Ee===0&&se.generateMipmaps&&O.generateMipmap(Ft),we.unbindTexture()},this.initRenderTarget=function(U){Re.get(U).__webglFramebuffer===void 0&&_e.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?_e.setTextureCube(U,0):U.isData3DTexture?_e.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?_e.setTexture2DArray(U,0):_e.setTexture2D(U,0),we.unbindTexture()},this.resetState=function(){_=0,E=0,C=null,we.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var Zc=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var dv=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Ip(i){return[i,...dv.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var ro=[16735235,40959,16759809,16716581,13511935,63642];var os=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Dp=Ip(os),hn=12e3;var{sin:Kt,cos:so,abs:Qc,atan:kb,exp:Vb,max:pv,min:Wh}=Math,De=(i,e,t)=>pv(e,Wh(i,t));function oo(i){return i=De(i,0,1),i*i*(3-2*i)}var gi=i=>oo(Wh((i-3920)/260,(6110-i)/260)),Ot=i=>9.64+.55*Kt(i/131)+.32*Kt(i/64)+gi(i)*1.2-.79*oo(Wh((i-6e3)/250,(8050-i)/240)),ss=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],$c=new Float32Array(hn+1);function Pp(i){if(!i||i===ss.length-1)return 0;let[e,t]=ss[i],[n,r]=ss[i-1],[s,o]=ss[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<ss.length;i++){let[e,t]=ss[i-1],[n,r]=ss[i],s=n-e,o=Pp(i-1)*s,a=Pp(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;$c[l]=t+(r-t)*oo(c)+c*(1-c)*(o*(1-c)-a*c)}}function gt(i){if(i<=0||i>=hn)return 0;let e=Math.floor(i);return $c[e]+(i-e)*($c[e+1]-$c[e])}var xi=i=>(gt(i+2)-gt(i-2))*.25,mi=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Jc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Un=[];function tr(i,e,t){Un.push({s:i,x:gt(i)+e,kind:t})}tr(65,-2.65,"nitro");tr(65,2.65,"shield");for(let i=0;i<mi.length;i++){let[e]=mi[i],t=i%2?1:-1,n=mi[i+1]?.[0]??hn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(tr(e+25,s,Jc[i%3]),i%4===2&&tr(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);tr(o,-a,Jc[(i+1)%3]),tr(o,a,Jc[3+[2,3,1,0,1,3][i%6]])}i+1<mi.length&&r>270&&tr(n-76,-t*(i%4===1?.25:2.8),Jc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;Un.every(t=>Qc(t.s-e)>14)&&mi.every(t=>Qc(t[0]-e)>22)&&tr(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(Un.some(r=>Qc(r.s-n)<14)||mi.some(r=>n>=r[0]-13&&n<r[0]+48))){tr(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Un.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Kc=new Float32Array(hn+1);for(let[i,e,t]of mi)for(let n=-t;n<=t;n++)Kc[i+n]=e*.5*(1+so(n*Math.PI/t));function mv(i){let e=Math.floor(i);return(i>0&&i<hn?Kc[e]+(i-e)*(Kc[e+1]-Kc[e]):0)+(1-gi(i))*(3.5*Kt(i*.011)+1.3*Kt(i*.023)+.28*Kt(i*.047))+.19*Kt(i*.031)}function ye(i,e){let t=i-gt(e),n=Qc(t);if(n>=240)return 0;let r=1-gi(e),s=0;if(n<84){s=mv(e)+r*(t*.019*Kt(e*.026)+.067*Kt(e*.095+i*.22)+.028*so(e*.159-i*.16));let x=oo((n-Ot(e)+1.1)/51);if(x&&(s+=x*(13+8*Kt(e/48+i/26)+3*Kt(i/11+e/17)+6*so(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*Kt(.024*e-.013*i)+.15*Kt(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*so(e*.052+i*.017),l=.058*i-.019*e+.81*Kt(.018*i+.027*e),c=Kt(o+.24*so(2*o)+.065*Kt(l)),u=1.17-1.155*Math.sqrt(c*c+.025),h=Kt(l*.73+Kt(o)*1.23),p=1.1-1.09*Math.sqrt(h*h+.018),d=1.7+(.09+.91*r)*(u*(16.8+6.5*so(a))+5.2*Kt(a*.73)+2.3*Kt(.041*i+.023*e)+p*(2.3+2.8*u));return n<84?s+oo((n-20)/64)*(d-s):d*(1-oo((n-120)/120))}var gv=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function xv(i,e={},t=!1){let n=t?48:Math.floor(i/2)*7,r=t?0:i%2?2.65:-2.65;return{i,name:e.name||gv[i],model:e.model??i%5,bot:!e.name,x:r,s:n,y:ye(r,n),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:36,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Lp(i=[],e=!1){let t=e?1:De(i.length,2,10),n=Array.from({length:t},(r,s)=>xv(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var ao;function vv(){if(ao)return ao;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,h=e.createRadialGradient(l,c,0,l,c,5*u);h.addColorStop(0,"#ff0000"),h.addColorStop(.18,"#ff0000"),h.addColorStop(.206,"#481100"),h.addColorStop(.238,"#460000"),h.addColorStop(1,"#000"),e.fillStyle=h,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let p=0;p<8;p++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let d=n()*6.28,x=u+n()*8;e.moveTo(l+x*Math.cos(d),c+x*Math.sin(d)),e.lineTo(l+(x+5)*Math.cos(d),c+(x+3)*Math.sin(d)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let h=1;h<6;h++)c+=(n()-.5)*.25,e.lineTo(o+h*u*Math.cos(c),a+h*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return ao=new sn(i),ao.wrapS=ao.wrapT=wn,ao}var Xh=new WeakMap;function yv(i,e,t){if(Xh.has(i))return Xh.get(i);let n=[i],r=vv();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Xh.set(i,n),n}var lo;function _v(i){if(lo)return lo.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let h=new Qe;h.setAttribute("position",new Xe([...o,...a,...l,...c],3)),h.setIndex([0,1,2,0,2,3]),h.computeVertexNormals(),e.put(h,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let h=0;h<3;h++)r(s[h],u[h],u[h+1],s[h+1],h===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),lo=e.finish(new ct({vertexColors:!0,side:ft,metalness:.51,roughness:.41})),lo.castShadow=!0,lo.name="Torn armor",lo.clone()}function Up(i,e,t,n,r,s){let o=[];for(let p of i.children)!p.isMesh||p.material.map||o.push({node:p,slots:yv(p.material,p.material===r,p.material===s)});let a=_v(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let h=0;return function(d,x,v){let g=d<=26?3:d<=53?2:d<=80?1:0;if(g!==h){for(let f=0;f<o.length;f++)o[f].node.material=o[f].slots[g];a.visible=g>=2,h=g}if(a.visible){let f=.037*Math.sin(x*18)+.059*Math.min(1,v/37)*Math.sin(x*33);a.rotation.set(-.16+f,.24+f,g===3?.92+f:.26+f)}}}var _a=new W;function ei(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;_a.copy(e),_a[n]=0,_a.normalize();let c=.5*o/(o+a),u=1-_a.angleTo(i)/l;return Math.sign(_a[t])===1?u*c:a/(o+a)+c+c*(1-u)}var co=class i extends tn{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,u=new W(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=h.length/6,v=new W,g=.5/o;for(let f=0,b=0;f<h.length;f+=3,b+=2)switch(l.fromArray(h,f),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),h[f+0]=u.x*Math.sign(l.x)+c.x*s,h[f+1]=u.y*Math.sign(l.y)+c.y*s,h[f+2]=u.z*Math.sign(l.z)+c.z*s,p[f+0]=c.x,p[f+1]=c.y,p[f+2]=c.z,Math.floor(f/x)){case 0:v.set(1,0,0),d[b+0]=ei(v,c,"z","y",s,n),d[b+1]=1-ei(v,c,"y","z",s,t);break;case 1:v.set(-1,0,0),d[b+0]=1-ei(v,c,"z","y",s,n),d[b+1]=1-ei(v,c,"y","z",s,t);break;case 2:v.set(0,1,0),d[b+0]=1-ei(v,c,"x","z",s,e),d[b+1]=ei(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),d[b+0]=1-ei(v,c,"x","z",s,e),d[b+1]=1-ei(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),d[b+0]=1-ei(v,c,"x","y",s,e),d[b+1]=1-ei(v,c,"y","x",s,t);break;case 5:v.set(0,0,-1),d[b+0]=ei(v,c,"x","y",s,e),d[b+1]=1-ei(v,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var nr=W,vi=8947068,ti=1250583,uo=3290426,Yh=13155755,ba=14062910,Fp=16767614,Np=.866,jc=-.756,Bp=[1.66,1.74,1.58,1.66],qh=new Map,Ma,Zh,Op,zp,kp;function bv(i,e,t){if(!qh.has(t)){let n=i(),r=Bp[t];for(let o of[-1,1]){let a=o*Np;n.box(uo,a,r-.137,jc,.224,.068,.489),n.box(vi,a,r-.177,jc,.209,.024,.472);for(let l of[-1,1]){let c=jc+l*.16;n.bar(uo,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(ti,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(vi,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(ti,a,r-.093,c,.211,.045,.055),n.bar(Yh,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,qh.set(t,s)}return qh.get(t).clone()}function Mv(i,e){if(Ma)return;let t=i(),n=(h,p,d,x,v=12,g=p)=>t.bar(h,p,[0,0,d],[0,0,x],v,g);t.put(new co(.193,.184,.623,1,.023),uo,0,0,-.046),t.box(ti,0,.088,-.059,.118,.043,.532),t.box(vi,0,.111,-.084,.07,.009,.452),t.box(ti,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(ti,0,.011,.268,.139,.12,.045),t.box(vi,0,.015,.292,.11,.087,.012),t.box(ti,0,.013,.301,.073,.049,.008),t.box(ba,0,.009,.306,.05,.013,.005),t.box(vi,.1,0,-.026,.019,.104,.238),t.box(ti,.112,.003,-.029,.01,.081,.19),t.box(ba,.117,-.024,-.026,.006,.013,.139),t.box(uo,-.125,.013,.005,.071,.138,.308);for(let h=0;h<6;h++){let p=h*.051-.123;t.bar(ba,.018,[-.137,.093,p],[-.068,.093,p],6),t.box(ti,-.117,.099,p,.023,.028,.027)}for(let h of[-1,1]){for(let p of[.187,-.252])t.bar(Yh,.014,[h*.099,.025,p],[h*.108,.025,p],6);t.box(vi,h*.098,.063,-.052,.01,.013,.52),t.box(ti,h*.084,-.064,-.099,.037,.051,.448)}n(vi,.083,-.348,-.407),n(ti,.078,-.408,-.869);for(let h=0;h<8;h++)n(h===0?vi:uo,.087,-.429-.054*h,-.46-.054*h,10);n(vi,.087,-.866,-.93,10,.056),n(uo,.044,-.928,-1.361),n(Yh,.049,-1.021,-1.059),n(ti,.066,-1.34,-1.539),n(vi,.07,-1.337,-1.374),n(ba,.071,-1.38,-1.397),n(vi,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let h=0;h<4;h++)t.box(ti,0,0,-1.418-h*.033,.137,.045,.018);Ma=t.finish(e),Ma.castShadow=!0,Ma.name="Riot pod";let r=i();r.bar(ba,.024,[0,-.059,0],[0,.051,0],8),r.bar(Fp,.026,[0,-.063,0],[0,-.055,0],8),r.bar(Fp,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Zh=r.finish(new ct({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let h=0;h<10;h++){let p=2.4*h,d=.135+.21*(h%3)/2;s.bar(h%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(p),d*Math.sin(p),-.31-.13*(h%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),Op=s.finish(new At({vertexColors:!0,transparent:!0,blending:Ln,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[h,p]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(h,p);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new sn(o);c.colorSpace=Mt,zp=new ta(new Ws({map:c,blending:Ln,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),kp=u.finish(new At({vertexColors:!0,transparent:!0,blending:Ln,depthWrite:!1,toneMapped:!1,side:ft}))}function Vp(i,e,t,n,r){Mv(n,r),e.add(bv(n,r,t));let s=[-1,1].map(E=>{let C=new wt,S=Ma.clone(),M=Op.clone(),I=zp.clone();return C.position.set(E*Np,Bp[t],jc),C.rotation.order="YXZ",S.scale.x=E,C.add(S),e.add(C),S.add(M,I),M.position.z=-1.566,I.position.z=-1.82,M.visible=I.visible=!1,{d:E,pivot:C,gun:S,spark:M,glow:I,age:5,gain:1}}),o=Array.from({length:14},()=>({life:0,p:new nr,v:new nr,spin:0})),a=new rn(Zh.geometry,Zh.material,o.length);a.name="Spent brass",a.frustumCulled=!1,a.instanceMatrix.setUsage(Et);let l=kp.clone(),c=new yt,u=new nr(0,1,0);l.visible=a.visible=!1,i.add(a,l);let h=0,p=0,d=1,x=0,v=new kt,g=new nr,f=new nr,b=new nr,T=new nr,m=new nr,y=new nr;function _(E,C){let S=E.round||0,M=S>h&&!E.out&&!E.reboot;if(S<h||E.reboot||E.out){d=1;for(let R of o)R.life=0;for(let R of s)R.age=1}h=S,d+=C,v.copy(i.quaternion).invert(),M&&(d=0,b.set(E.dx,1.91+E.dy,-E.beam).add(i.position),f.copy(b).sub(i.position).applyQuaternion(v).sub(e.position).applyQuaternion(c.quaternion.copy(e.quaternion).invert()));for(let R of s){let{pivot:A,gun:D,d:N,glow:z,spark:J}=R;if(R.age+=C,M){let ue=m.copy(f).sub(A.position),fe=Math.max(3,-ue.z);A.rotation.y=De(-Math.atan2(ue.x,fe),-.2,.2),A.rotation.x=De(Math.atan2(ue.y,fe),-.107,.158)}else if(d>.19){let ue=Math.exp(-C*10);A.rotation.y*=ue,A.rotation.x*=ue}if(M&&N===(S%2?1:-1)){R.age=0,R.gain=.73+Math.random()*.59,J.rotation.z=Math.random()*6.28;let ue=o[p++%o.length];ue.life=1,ue.spin=14+Math.random()*26,ue.p.set(.15*N,.023,-.032).applyQuaternion(A.quaternion).add(A.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),ue.v.set(N*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),ue.v.x+=E.vx,ue.v.z-=E.v*Math.cos(E.yaw),ue.v.y+=E.vy,T.set(0,0,-1.49).applyQuaternion(A.quaternion).add(A.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),g.copy(b).sub(T),x=g.length(),g.normalize()}D.position.z=.081*Math.exp(-R.age*26);let K=Math.max(0,1-R.age*16)*R.gain;J.visible=z.visible=K>0,K>0&&(J.scale.setScalar(K),z.scale.setScalar(1.32*K))}let I=De(d/.078,0,1);if(l.visible=I<1&&x>.3,l.visible){let R=Math.min(x,.5+I*x),A=Math.max(0,R-Math.min(4.15,x*.32));l.position.copy(T).addScaledVector(g,(R+A)*.5).sub(i.position).applyQuaternion(v),l.scale.set(1,R-A,1),l.quaternion.setFromUnitVectors(u,y.copy(g).applyQuaternion(v))}a.count=0;for(let R of o)if(R.life>0){let A=M&&R===o[(p-1)%o.length]?0:C;if(R.life-=A,R.p.addScaledVector(R.v,A),R.v.multiplyScalar(Math.exp(-.44*A)),R.v.y-=9.81*A,R.p.y<=ye(R.p.x,-R.p.z)){R.life=0;continue}c.position.copy(R.p).sub(i.position).applyQuaternion(v),c.rotation.set(R.life*R.spin,R.life*17,R.life*9),c.scale.setScalar(Math.min(1,Math.max(0,5*R.life))),c.updateMatrix(),a.setMatrixAt(a.count++,c.matrix)}a.visible=a.count>0,a.visible&&(a.instanceMatrix.needsUpdate=!0)}return{update:_,dispose(){a.dispose()}}}var{PI:eu,sin:Sa,cos:mo,sqrt:Hp,abs:Sv,min:Wp,max:tu}=Math,ho=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function go(i,e){let t=0;for(;t<ho.length-2&&ho[t+1][0]<i;)t++;let n=ho[t],r=ho[t+1],s=ho[t-1]||n,o=ho[t+2]||r,a=r[0]-n[0],l=tu(0,Wp(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function Gp(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new Qe;return o.setAttribute("position",new Xe(n,3)),o.setAttribute("uv",new Xe(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Fn(i,e,t,n=0){let r=go(e,2),s=go(e,3),o=t>0?s*(1-.112*t)*Hp(tu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?go(e,1)-r:.746),e]}function wa(i,e,t=0){let n=mo(e*eu/2),r=go(i,2);return[Math.sign(e)*go(i,3)*(1-.112*n)*Hp(tu(0,1-n**5)),r+(go(i,1)-r)*n+t,i]}function Wn(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function Yt(i,e,t,n,r=6){let s=new Gn(n.map(o=>new W(...o)));i.put(new Mr(s,r,t,6,!1),e,0,0,0)}function ir(i,e,t,n,r,s,o,a,l=0){i.put(new Xt(1,18,10).scale(s,o,a),e,t,n,r,l)}function fo(i,e,t,n,r,s,o,a,l=0){let c=new mt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var on=12630706,rr=14868958,An=921619,po=2303272,yi=4802631,wv=[13555164,1053466,10790828,14248740,1255760],Tv=[47103,16721184,16763648,16759884,16773071],Av=["526","71","13","27","88"];function Xp(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new wt,c=e(),u=e(),h=e(),p=e(),d=e(),x=e(),v=wv[i],g=Tv[i],f=i===1||i===4,b=i===1||i===3?1.37:1.327,T=(M,I,R,A,D)=>M.put(Gp(R,A,D),I,0,0,0);T(c,v,32,54,(M,I)=>wa(-1.84+3.37*I,2*M-1));function m(M,I,R){T(d,1582127,I,R,M);for(let A of[D=>M(D,0),D=>M(D,1),D=>M(0,D),D=>M(1,D)]){let D=Wn(12,A);Yt(h,An,.016,D,12),Yt(u,i===1?yi:on,.007,D.map(([N,z,J])=>[N*1.01,z+.011,J*1.007]),12)}}for(let M of[-1,1]){let I=M>0;m((R,A)=>{let D=2*R-1,N=2*A-1,z=I?1.164+.191*N*(1-.23*D**6)-.077*D*D:-.578+.171*N*(1-.14*D**8)+.108*D*D;return wa(z,D*(I?.367:.418)*(1-.068*N**6),.014)},24,10)}for(let M=-16;M<=16;M++){let I=M/16;Yt(h,An,.009,Wn(4,R=>wa(1.391-.063*I*I+.095*R,I*.37,.009)),4)}Yt(u,on,.009,Wn(14,M=>wa(-1.836+1.03*M,0,.007)),18),h.box(An,0,.606,-.071,1.08,.347,2.95),h.box(po,0,.993,.012,1.02,.477,2.87),u.box(yi,0,.419,-.12,.91,.053,2.86),T(c,v,20,6,(M,I)=>{let R=2*M-1;return[R*(.253+.112*I),.908-.068*I+.036*(1-R*R),-1.843+.048*R*R-.026*I]}),h.box(An,0,.869,-1.691,.73,.154,.281),u.bar(on,.057,[0,.993,-1.828],[0,.996,-1.86],24),h.bar(An,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(rr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),T(c,v,18,5,(M,I)=>{let R=wa(1.53,2*M-1);return[R[0],R[1]*(1-I)+I*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let _=y.getContext("2d");_.fillStyle=f?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(Av[i],0,13,972);let E=new sn(y);E.colorSpace=Mt,E.anisotropy=8;let C=new ct({map:E,side:ft,alphaTest:.47,roughness:.41,metalness:.31});for(let M of[-1,1]){if(T(c,v,40,10,(D,N)=>{let z=-1.84+3.37*D,J=Wp(1,tu(0,(Sv(z)-.61)/.48)),K=Fn(M,z,-N*(1-.74*J));return K[0]-=M*J*N*.116,K}),h.box(po,M*.548,.773,-.126,.065,.504,2.456),Yt(h,po,.022,Wn(10,D=>Fn(M,-.587+1.15*D,-.97,.003)),11),Yt(u,on,.009,Wn(10,D=>Fn(M,-.587+1.15*D,-.915,.003)),11),i===2||i===3||i===4)for(let D=0;D<4;D++){let N=.054*D;Yt(h,An,.021,Wn(5,z=>Fn(M,.409+N+(.338-N)*z,-.083-1.66*N,.024)),7),Yt(u,yi,.008,Wn(5,z=>Fn(M,.409+N+(.338-N)*z,-.055-1.66*N,.025)),7)}m((D,N)=>{let z=.045*(2*N-1)**6,J=-.675+.882*D+(.319*N+z)*(1-D)-z*D;return Fn(M,J,.064+.768*N-.025*(2*D-1)**8*(2*N-1),.013)},16,9),m((D,N)=>{let z=.067*(2*N-1)**6,J=.276+.698*D+(.048*N+z)*(1-D)-(.212*N*N+z)*D;return Fn(M,J,.069+.734*N-.07*D*D*N,.013)},16,9);let I=(D,N,z,J,K,ue,fe)=>T(p,D,24,2,(Q,q)=>Fn(M,N+z*Q,J+(K-J)*Q+ue*(q-.5)*(.2+.8*Q),fe));I(f?12501951:An,-.61,1.42,-.895,-.122,.29,.006),I(g,-.62,1.465,-.94,-.31,.067,.009),I(f?yi:po,-.448,1.221,-.944,-.458,.086,.006);let R=new $e(Gp(14,7,(D,N)=>Fn(M,-.21-M*(D-.5)*.63,-.525+N*.453,.012)),C);R.receiveShadow=!0,l.add(R);for(let D of[-.66,.236])Yt(h,1512730,.006,Wn(9,N=>Fn(M,D,-.964*N,.012)),9);Yt(u,f?yi:on,.009,Wn(22,D=>Fn(M,-1.35+2.537*D,0,.005)),22),u.bar(rr,.018,Fn(M,.067,-.102,.034),Fn(M,.19,-.102,.04)),u.bar(on,.014,Fn(M,-.51,.122),[.945*M,1.464,-.527]),ir(u,v,.971*M,1.48,-.527,.078,.061,.043),ir(d,7506578,.971*M,1.48,-.494,.066,.051,.012),u.bar(on,.043,[M*.73,.512,-.757],[M*.73,.512,.757],12);for(let D of[-1,1]){let N=(z,J)=>{let K=(z-.5)*2.52,ue=.455+.523*J-.083*(2*z-1)**4;return[M*ue,.665+(.646-.082*J**4-.055*(1-J)**4)*mo(K),D*(b+.628*Sa(K))]};T(c,v,26,10,N),Yt(u,f?yi:on,.012,Wn(26,z=>N(z,1)),26),T(p,An,21,5,(z,J)=>{let K=N(z,J);return K[1]-=.021,K}),Yt(u,yi,.014,Wn(18,z=>N(z,.993)).map(([z,J,K])=>[z,J-.017,K]),18),Yt(h,An,.023,Wn(26,z=>N(z,.02)),26);for(let z of[0,1])Yt(u,yi,.014,Wn(10,J=>N(z,J)),10);u.bar(yi,.032,[M*.5,.785,D*b],[M*.62,D<0?1.073:1.178,D*(b+.119)])}let A=.737*M;ir(h,An,A,1.015,-1.718,.14,.133,.158),ir(c,v,A,1.045,-1.802,.193,.193,.193),ir(u,rr,A,1.05,-1.916,.181,.181,.094,.18),ir(d,1382174,A,1.057,-1.955,.153,.153,.071,.18),fo(u,on,A,1.051,-1.98,.165,.165,.013,.18),fo(x,16775393,A,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[A-.096,1.07,-2.028],[A+.096,1.07,-2.028]),ir(h,An,A,1.017,1.722,.129,.126,.154,-.45),ir(c,v,A,1.037,1.806,.141,.182,.149,-.45),ir(h,3671045,A,1.059,1.948,.103,.166,.046,-.45),fo(x,16717576,A,1.077,1.987,.072,.117,.012,-.45),fo(x,16740676,A,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let M=-2;M<=2;M++)h.bar(An,.045,[M*.152,.727,-1.942],[M*.152,.762,-2.001],14),u.bar(on,.012,[M*.152,.586,-1.837],[M*.152,.586,-1.886],6);Yt(u,on,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let M of[-1,1])Yt(u,on,.034,[[M*.413,.472,-1.314],[M*.448,.497,-1.759],[M*.474,.813,-2.01],[M*.46,1.005,-2.01]],13);h.box(po,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let M=-5;M<=5;M++)u.box(on,M*.047,.632,1.751,.012,.305,.042);let S=(M,I,R,A,D,N=24)=>M.bar(I,R,[0,.99,A],[0,.99,A+D],N);S(u,yi,.284,1.47,.236),S(h,An,.257,1.694,.018),fo(u,rr,0,.99,1.71,.27,.27,.014);for(let M=0;M<13;M++){let I=2*eu*M/13;u.box(M%3?10392969:on,.157*mo(I),.99+.157*Sa(I),1.725,.19,.018,.055,.61,0,I+.165)}S(u,8749176,.094,1.705,.077),S(h,po,.068,1.776,.011),S(u,rr,.041,1.78,.03,8);for(let M of[-1,1]){let I=M*.389;for(let R=0;R<4;R++){let A=eu*(R+.5)/4;u.bar(rr,.013,[M*.269*Sa(A),.99+.269*mo(A),1.707],[M*.269*Sa(A),.99+.269*mo(A),1.734],6)}for(let R=0;R<2;R++){let A=I+M*.038*R;Yt(h,1315348,.013,[[A,.698,1.731],[M*.501,.812,1.668],[M*.509,1.036,1.535],[M*.291,1.091+.025*R,1.511]],10)}for(let R=0;R<5;R++)u.box(9997182,.077*M,.427+R*.037,1.748,.138,.012,.088);u.box(5854548,I,.731,1.595,.226,.245,.22);for(let R=0;R<6;R++)u.box(on,I,.624+R*.041,1.606,.262,.013,.236);h.bar(An,.104,[I,1.034,1.564],[I,1.211,1.564],16);for(let R=0;R<16;R++){let A=R*eu/8,D=I+.102*Sa(A),N=1.564+.102*mo(A);u.bar(7893092,.008,[D,1.039,N],[D,1.215,N],5)}for(let R of[1.038,1.215])u.bar(rr,.115,[I,R,1.564],[I,R+.021,1.564],18);for(let R=0;R<2;R++){let A=M*(.427-.114*R);Yt(u,R?10583896:9926753,.04,[[A,.661,1.523],[A,.48,1.715],[A*.39,.453+.083*R,1.85],[A*.37,.645+.081*R,1.861],[I,.79,1.702],[I,.917,1.65]],22)}u.bar(7563614,.098,[I,.938,1.532],[M*.377,.937,1.877],20),fo(u,rr,M*.377,.937,1.877,.092,.092,.012),h.bar(An,.084,[M*.377,.937,1.86],[M*.377,.937,1.881],20),Yt(u,on,.034,[[M*.565,.795,1.345],[M*.531,.684,1.7],[M*.391,.463,1.941],[M*.27,.441,1.958],[0,.441,1.954]],13),u.bar(on,.035,[M*.48,.503,1.341],[M*.34,.442,1.944]),Yt(u,rr,.028,[[M*.475,.588,1.822],[M*.362,.767,1.913],[M*.281,.79,1.925],[0,.79,1.932]],12),u.bar(yi,.023,[M*.32,.791,1.925],[M*.359,.44,1.944]);for(let R=0;R<3;R++)u.bar(on,.013,[M*.44,.505+R*.11,1.681],[M*.44,.515+R*.11,1.71],6)}for(let[M,I]of[[c,i===0?s:r],[u,t],[h,n],[p,r],[d,a],[x,o]]){let R=M.finish(I);R.castShadow=M!==x&&M!==p,l.add(R)}return l}function qp(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new wt,u=e(),h=e(),p=e(),d=e(),x=e(),v=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],f=4472891,b=9733752,T=1053207,m=461068,y=1976886,_=i===1||i===3?1.37:1.327,{cos:E,sin:C,PI:S,abs:M}=Math,I=(le,Z,Y)=>le+(Z-le)*Y,R=(le,Z,Y)=>le.map((ce,ee)=>I(ce,Z[ee],Y));function A(le,Z,Y,ce,ee=7){for(let oe=1;oe<ce.length;oe++)le.bar(Z,Y,ce[oe-1],ce[oe],ee)}function D(le,Z,Y,ce=!1){let ee=Y[0].length,oe=[];for(let re=1;re<Y.length;re++)for(let O=1;O<ee;O++){let Ie=re*ee+O,Te=Ie-ee;oe.push(Te-1,Ie-1,Ie,Te-1,Ie,Te)}let xe=new Qe;xe.setAttribute("position",new Xe(Y.flat(2),3)),xe.setIndex(ce?oe.reverse():oe),xe.computeVertexNormals(),le.put(xe,Z,0,0,0)}function N(le,Z,...Y){let ce=new Qe,ee=[];for(let oe=2;oe<Y.length;oe++)ee.push(...Y[0],...Y[oe-1],...Y[oe]);ce.setAttribute("position",new Xe(ee,3)),ce.computeVertexNormals(),le.put(ce,Z,0,0,0)}function z(le,Z,Y,ce,ee=!1){let oe=Y[0].map((re,O)=>new Gn(Y.map(Ie=>new W(...Ie[O])),!1,"catmullrom",.37)),xe=Array.from({length:ce+1},(re,O)=>oe.map(Ie=>Ie.getPoint(O/ce).toArray()));return D(le,Z,xe,ee),xe}function J(le,Z,Y,ce,ee,oe=14){le.bar(Z,ee,Y,ce,oe)}function K(le,Z,Y,ce,ee,oe,xe=8){J(le,Z,[Y,ce,ee],[Y,ce,ee+Math.sign(ee)*.009],oe,xe)}p.box(T,0,.696,.048,1.31,.418,3.38),p.box(2500394,0,.47,.015,1.19,.079,3.16),p.box(m,0,.975,.08,1.45,.31,1.88);let ue=le=>1.984-.119*le*le,fe=le=>le<.22?.931:le<.43?.931-(le-.22)*.46:.835+(le-.43)*.24,Q=le=>1.218+.047*Math.exp(-110*(le-.71)**2)-.126*Math.max(0,le-.8)*3.8,q=e();for(let le=-15;le<=15;le++){let Z=le*.059;for(let Y=0;Y<7;Y++){let ce=.825+.051*Y,ee=Z+.0295*(Y%2);if(M(ee)>.949||ce<fe(M(ee))+.023||ce>Q(M(ee))-.018)continue;let oe=Array.from({length:7},(xe,re)=>{let O=(re+.5)*S/3,Ie=ee+.033*E(O);return[Ie,ce+.032*C(O),ue(Ie)-.008]});A(q,5460307,.0029,oe.slice(0,4),4)}}let j=.133;for(let le of[-1,1]){let xe=function(G,$,X,me,ge,Se){return z(G,$,oe.slice(X,me+1).map(Ge=>Ge.slice(ge,Se+1)),(me-X)*5,le<0)},Z=(G,$,X)=>[le*G,$,X],Y=(G,$,...X)=>N(G,$,...X.map(([me,ge,Se])=>Z(me,ge,Se))),ce=(G,$,X,me)=>z(G,$,X.map(ge=>ge.map(Se=>Z(...Se))),me,le<0),ee=(G,$,X,...me)=>A(G,$,X,me.map(ge=>Z(...ge))),oe=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([G,$,X,me,ge,Se],Ge)=>{let te=Ge===0?.18:Ge===14?-.06:0,Me=Z(0,$,G),Ae=Z(X,me,G+te*.48),Ne=Z(ge,Se,G+te),be=R(Me,Ae,.61);be[1]+=.008;let ve=R(Ae,Ne,.43);return ve[1]+=Ge>4&&Ge<12?.038:.008,[Me,be,Ae,ve,Ne]});xe(u,v,0,4,0,2),xe(u,v,0,4,2,4);let re=xe(x,y,4,7,0,4);xe(u,v,7,10,0,2);let O=xe(x,y,7,10,2,4);xe(u,v,10,14,0,4),A(h,f,.011,[...re,...O.slice(1)].map(G=>G.at(-1))),A(h,T,.018,oe[7].slice(2)),A(h,T,.025,oe.slice(7,11).map(G=>G[2])),A(h,g,.009,oe.slice(7,11).map(G=>G[2].map(($,X)=>X===1?$+.019:$)));for(let G=0;G<3;G++){let $=1.087+G*.026,X=-1.47+G*.111;ee(p,T,.014,[.111,$,X],[.288,$+.005,X])}Y(x,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let G=0;G<8;G++){let $=.823+G*.101,X=1.506-($-.823)*.259;ee(h,f,.014,[.126,X,$],[.343+G*.019,X-.01,$+.02])}let Ie=ce(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);D(u,v,Ie.map(([G])=>{let $=G[2],X=oe.findIndex(Ge=>Ge[4][2]>=$),me=X<0?oe.length-1:Math.max(1,X),ge=oe[me-1][4],Se=oe[me][4];return[R(ge,Se,($-ge[2])/(Se[2]-ge[2])),G]}),le>0);let Te=Ie.map(G=>G[2]);A(h,g,.009,Te),D(u,2499361,Te.map(([G,$,X])=>[[G,$,X],[G-le*.032,$-.028,X],[G-le*.106,$-.036,X]]),le<0);for(let G of[-1,1]){p.box(T,le*.53,.748,G*_,.16,.363,.771),ee(h,f,.021,[.584,.87,G*_-.33],[.59,1.065,G*_],[.582,.87,G*_+.33]),ee(h,9010019,.021,[.597,.999,G*_],[.595,1.196,G*_]);for(let $=0;$<3;$++)ee(h,i===2?b:14127647,.013,[.527,1.036+$*.043,G*_],[.604,1.042+$*.043,G*_+.059],[.665,1.05+$*.043,G*_])}let Ce=[.953,1.078,-.643],we=[.964,1.144,.02],Pe=[.996,1.191,.677],Re=[.885,.626,-.713],_e=[.929,.689,.526],Ze=[.891,.572,.726],k=[.938,1.068,.24],P=[.922,.728,-.21];Y(u,v,Ce,we,k,P,Re),Y(u,v,we,Pe,k),Y(u,v,Pe,Ze,_e),Y(u,2434086,Re,P,_e,Ze),Y(u,v,Ce,Re,[.698,.615,-.729],[.679,1.101,-.714]),Y(u,v,Pe,[.664,1.157,.745],[.644,.596,.698],Ze);let w=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],B=[k,Pe,_e,P];for(let G=0;G<4;G++)Y(u,G===3?3749945:2368553,B[G],B[(G+1)%4],w[(G+1)%4],w[G]);Y(x,m,...w);for(let G=0;G<4;G++)ee(h,f,.009,[.777,.819+G*.048,.23+G*.023],[.775,.819+G*.048,.495+G*.021]);Y(u,T,Re,Ze,[.923,.45,.68],[.921,.458,-.692]),Y(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ee(h,f,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),h.box(b,le*.876,.494,0,.114,.091,1.346);for(let G=0;G<8;G++)h.bar(f,.014,Z(.932,.498,-.611+G*.17),Z(.946,.498,-.611+G*.17),6);ee(h,f,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let L=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let G=0;G<2;G++){let $=G?i+1:0;for(let X of["012345","12","01643","01623","5612","05623"][$]){let[me,ge,Se,Ge]=L[X],te=(Me,Ae)=>[.941+Ae*.026,.833+.179*Ae,-.425-le*((G-.5)*.121+(Me-.5)*.078+.026*Ae)];ee(p,i===1?16770232:m,.018,te(me,ge),te(Se,Ge))}}let V=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let G=0;G<3;G++){let $=V[G],X=V[G+1];Y(u,G===0?v:2368293,$,X,[X[0],.668,X[2]+.063],[$[0],.668,$[2]+.063]),ee(h,g,.008,$,X)}let F=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];Y(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ee(p,T,.024,...F);for(let G=0;G<3;G++){let $=R(F[0],F[1],G/3+.025),X=R(F[0],F[1],(G+1)/3-.006);ee(d,16774623,.013,[$[0],$[1],$[2]-.032],[X[0],X[1],X[2]-.032])}ee(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),Y(u,T,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),Y(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ee(h,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let G=0;G<4;G++)ee(h,f,.012,[G*.081,.553,-1.953],[G*.081,.692,-2.046]);Y(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),Y(u,T,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let H=[];for(let G=0;G<=24;G++){let $=G*.04,X=ue($);H.push([Z($,Q($),X-.021),Z($,fe($),X-.021)])}D(x,m,H,le<0),A(h,f,.022,H.map(G=>G[1])),A(h,g,.009,H.map(G=>G[0]));let ne=Array.from({length:17},(G,$)=>Z(.052*$,1.154+.003*C($*.18),ue(.052*$)+.016));A(p,4196359,.029,ne),A(d,16718603,.014,ne.map(([G,$,X])=>[G,$,X+.022])),A(d,16738387,.005,ne.map(([G,$,X])=>[G,$,X+.033]));let ie=Z(.851,1.063,1.942);J(h,T,Z(.851,1.063,1.84),ie,.105,28),d.put(new mt(.073,.009,7,32),16717830,ie[0],ie[1],ie[2]+.006),h.put(new mt(.095,.009,7,32),f,...ie),K(p,m,ie[0],ie[1],ie[2],.063,28),Y(u,T,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),Y(u,f,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),Y(u,T,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),J(h,f,Z(j,.805,1.813),Z(j,.805,2.088),.104,28),J(p,m,Z(j,.805,2.088),Z(j,.805,2.102),.091,28),h.put(new mt(.097,.008,7,32),b,le*j,.805,2.1),Y(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ee(h,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),Y(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let G of[.286,.476,.612]){let $=1.981-G*.081;Y(u,f,[G,.682,$],[G,.417,$-.12],[G,.408,1.486],[G,.612,1.65]),ee(h,b,.011,[G,.674,$],[G,.412,$-.127])}for(let G=0;G<3;G++)K(h,T,le*(.079+G*.207),.687,1.999-.013*G,.012);Y(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),K(h,f,le*.205,.594,1.98,.019)}let he=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let le of[-1,1])z(u,v,he.map(([Z,Y,ce,ee])=>[[0,ee,Z],[le*(ce-.028),ee-.005,Z],[le*ce,ee-.024,Z],[le*(ce+.022),Y,Z]]),12,le<0),N(x,m,[0,1.581,0],[0,1.655,0],[le*.14,1.65,0],[le*.17,1.629,0],[le*.188,1.581,0]);for(let le=-4;le<=4;le++)h.box(f,le*.029,1.61,-.003,.006,.037,.018);for(let[le,Z]of[[u,i===2?s:r],[h,t],[p,o],[q,n],[x,l],[d,a]]){let Y=le.finish(Z);Y.castShadow=Z!==a&&le!==q,c.add(Y)}return c}var Jh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function Yp(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new wt,u=i===1||i===4,h=i===0,p=i===2,d=e(),x=e(),v=e(),g=e(),f=e(),b=e(),T=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,_=1250841,E=4277066,C=395531,S=12105130,M=1253930,I=Jh(i),{sin:R,cos:A,PI:D}=Math,N=(q,j,he)=>q.map((le,Z)=>le+(j[Z]-le)*he);function z(q,j,he,...le){for(let Z=1;Z<le.length;Z++)q.bar(j,he,le[Z-1],le[Z],7)}function J(q,j,he,le=!1){let Z=[],Y=he[0].length;for(let ee=1;ee<he.length;ee++)for(let oe=1;oe<Y;oe++){let xe=ee*Y+oe;Z.push(xe-Y-1,xe-1,xe,xe-Y-1,xe,xe-Y)}let ce=new Qe;ce.setAttribute("position",new Xe(he.flat(2),3)),ce.setIndex(le?Z.reverse():Z),ce.computeVertexNormals(),q.put(ce,j,0,0,0)}function K(q,j,he,le=!1,Z=4){let Y=he[0].map((oe,xe)=>new Gn(he.map(re=>new W(...re[xe])),!1,"catmullrom",.42)),ce=Z*(he.length-1),ee=Array.from({length:ce+1},(oe,xe)=>Y.map(re=>re.getPoint(xe/ce).toArray()));return J(q,j,ee,le),ee}let ue=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(_,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(C,0,.937,.01,1.349,.344,1.676);let fe=ue[0][0],Q=ue[11][0];g.box(_,0,.851,fe+.123,1.507,.45,.293),g.box(_,0,.91,Q-.117,1.484,.572,.254),g.box(E,0,.582,fe+.18,1.126,.088,.544,.18);for(let q of[-1,1]){let j=(L,V,F)=>[L*q,V,F],he=(L,V,F,...H)=>z(L,V,F,...H.map(ne=>j(...ne))),le=(L,V,F,H,ne,ie)=>J(L,V,[[j(...F),j(...H)],[j(...ie),j(...ne)]],q<0),Z=ue.map(([L,V,F,H,ne,ie],G)=>{let $=G===0?.031:G===11?-.043:0;return[j(0,V,L),j(F*.59,V*.72+H*.28+.006,L),j(F,H,L+$*.46),j(F*.43+ne*.57,H*.51+ie*.49+.015,L+$*.76),j(ne,ie,L+$)]}),Y=(L,V,F,H,ne=0,ie=4)=>K(L,V,Z.slice(F,H+1).map(G=>G.slice(ne,ie+1)),q<0),ce=Y(d,T,0,3),ee=Y(v,M,3,5),oe=Y(d,u?_:T,5,8,0,2),xe=Y(v,659737,5,8,2,4),re=Y(v,M,8,10,0,2);Y(d,u?_:T,8,10,2,4),Y(d,T,10,11),z(g,_,.013,...Z[3]),z(g,_,.016,...Z[5].slice(0,3)),z(g,_,.012,...Z[8].slice(0,3)),z(g,_,.012,...re.map(L=>L[2])),z(g,_,.02,...ee.map(L=>L[2])),z(g,_,.02,...oe.map(L=>L[2])),z(g,_,.021,...xe[xe.length-1]),z(g,_,.016,...xe[8]),z(g,_,.016,...xe.map(L=>L[2])),z(g,E,.007,...ce.map(L=>L[2]));let O=(L,V,F)=>J(d,T,[L,L.map(([H,ne,ie])=>[H,F,V])]);if(O(Z[0],fe-.013,1.016),O(Z[11],Q+.012,u?1.12:1.057),u){let L=[...ee,...oe.slice(1),...re.slice(1)].map(V=>V[2]);z(g,E,.025,...L),z(b,m,.008,...L.map(([V,F,H])=>[V+q*.012,F+.02,H])),he(g,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(_,q*.933,1.517,-.482,.117,.062,.101)}else he(g,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new Xt(1,12,7).scale(.1,.056,.057),p?_:T,q*.905,1.349,-.19),x.box(S,q*.91,1.35,-.143,.136,.066,.012,0,-q*.16);let Ie=u?.931:.847,Te=u?1.32:1.17,we=Z.map(L=>L[4]).map(([L,V,F])=>{let H=Math.abs(F)<.793?Ie:.635;return[[L,V,F],j(H,V-.06,F),j(H,.675,F),j(H-.054,.548,F)]});K(d,T,we,q<0,3);for(let L of[-1,1]){let V=[],F=[],H=[],ne=u?1.62:1.45;for(let ie=0;ie<=26;ie++){let G=ne*(2*ie/26-1),$=I*L+(.647+Math.max(0,1.327-I)*Math.max(0,L*R(G)))*R(G),X=.62+.657*A(G),me=1.116+.046*A(G),ge=.642+.179*A(G),Se=.702+(u?.706:.604)*A(G);V.push([j(ge-.043,Se-.046,$),j(ge+.015,Se,$),j(.946,X+.055,$),j(me-.027,X+.007,$),j(me,X-.024,$)]),F.push([j(me,X-.023,$),j(me-.007,X-.06,$),j(me-.066,X-.065,$),j(.694,X-.088,$)]),H.push(j(me,X-.024,$))}if(J(d,p?L<0?T:m:u?T:2106408,V,q<0),p&&L<0){let ie=V.slice(1,12).map((G,$)=>{let X=N(G[3],G[4],.11),me=N(G[2],G[3],.43+$*.048);return[X,me].map(([ge,Se,Ge])=>[ge+.005*q,Se+.006,Ge-.005])});J(b,m,ie,q<0)}J(d,C,F,q<0),z(g,_,.011,...H);for(let ie=3;ie<25;ie+=5){let[G,$,X]=H[ie];x.bar(S,.009,[G-.01*q,$,X],[G+.005*q,$,X],6)}}let Pe=(L,V,F=0)=>[Ie+F+.025*(V-.646),V,L];le(d,T,Pe(-.764,.645),Pe(.763,.645),Pe(.763,Te),Pe(-.764,Te));let Re=(L,V,F,H,ne,ie)=>{le(b,L,Pe(V,F,.006),Pe(V+ie,F,.006),Pe(H+ie,ne,.006),Pe(H,ne,.006))};if(u){for(let L=0;L<3;L++){let V=-.353+.088*L;Re(L===2?y:m,V,.686,V+.192,1.244,.057),Re(L===0?y:m,V+.539,.774,V+.67,1.112,.054)}le(b,m,Pe(-.255,.757,.009),Pe(.217,.907,.009),Pe(.245,1.007,.009),Pe(-.214,.866,.009)),le(b,y,Pe(.218,1.013,.009),Pe(.742,1.187,.009),Pe(.742,1.234,.009),Pe(.216,1.068,.009)),he(g,C,.013,Pe(-.524,1.304,.015),Pe(-.476,.671,.015),Pe(.614,.671,.015),Pe(.567,1.323,.015))}else if(p){le(b,m,Pe(-.71,.658,.01),Pe(.72,.658,.01),Pe(.72,.974,.01),Pe(-.71,.775,.01)),Re(m,.301,.793,.609,1.169,.149),Re(6471423,.236,.819,.526,1.169,.022),he(g,C,.007,Pe(.59,1.17,.013),Pe(.58,.676,.013),Pe(-.517,.676,.013),Pe(-.52,1.163,.013));for(let L=0;L<2;L++){let V=(H,ne)=>Pe(-.23-q*(H+(L-.5)*.169+.024*ne),1.003+ne*.106,.018),F=(H,ne)=>[[-H,-ne*.67],[-H,ne*.67],[-H*.53,ne],[H*.53,ne],[H,ne*.67],[H,-ne*.67],[H*.53,-ne],[-H*.53,-ne],[-H,-ne*.67]].map(([ie,G])=>V(ie,L?.395+.606*G:G));J(b,C,[F(.071,1),F(.04,L?.55:.734)].map(H=>H.map(ne=>j(...ne)))),L&&le(b,C,V(.035,.171),V(.071,.171),V(.017,-1),V(-.022,-1))}g.box(C,q*.486,1.715,.176,.044,.121,.16),le(b,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),le(b,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Re(m,-.394,.659,-.067,1.172,.198),Re(y,-.172,.659,.155,1.172,.039);for(let L=0;L<4;L++)Re(C,-.702+L*.056,.73,-.643+L*.056,1.071,.036);he(g,C,.01,Pe(.616,1.2,.014),Pe(.615,.67,.014),Pe(-.504,.67,.014))}g.box(_,q*(Ie+.018),Te-.063,.47,.026,.034,.153),he(g,_,.049,[Ie,.58,-.708],[Ie,.58,.707]),he(x,S,.014,[Ie+.04,.574,-.695],[Ie+.04,.574,.695]);let _e=fe-.047,Ze=u?1.102:1.056,k=u?.626:.884,P=u?.178:.135,B=(u?[[.042,Ze-.055],[.124,Ze],[.323,Ze-.013],[.388,Ze-.096],[.319,k+.054],[.226,k],[.078,k+.036]]:[[.028,Ze-.023],[.088,Ze],[.281,Ze-.014],[.294,Ze-.06],[.266,k+.016],[.106,k],[.031,k+.037]]).map(([L,V])=>j(L,V,_e));B.push(B[0]),J(d,C,[B,B.map(()=>j(P,(Ze+k)/2,_e-.002))]),z(p?b:x,p?m:u?E:S,u||p?.02:.011,...B);for(let L=0;L<7;L++){let V=.07+L*(u?.041:.032);he(g,u?_:E,.007,[V,k+.036,_e-.006],[V,Ze-.025,_e-.006])}if(u){he(f,12124159,.016,[.433,1.092,_e],[.78,1.122,fe-.017],[.88,1.165,-1.886]),he(f,m,.008,[.462,1.063,_e],[.781,1.09,fe-.017]),he(g,_,.027,[.39,.668,_e],[.725,.737,_e],[.864,1.044,-1.928]);for(let L=0;L<3;L++)he(g,E,.013,[.473,.766+L*.052,_e],[.689,.824+L*.052,_e])}else if(p){le(b,C,[.313,.917,_e-.012],[.715,.924,_e+.006],[.796,1.084,_e+.052],[.34,1.047,_e-.01]),g.box(C,q*.529,.985,_e,.378,.118,.036);for(let F of[.428,.588])x.bar(E,.043,j(F,.997,_e-.022),j(F,.997,_e-.027),20),g.bar(M,.032,j(F,.997,_e-.028),j(F,.997,_e-.031),16),f.bar(16773066,.012,j(F,.997,_e-.032),j(F,.997,_e-.033),12);for(let F of[.354,.515])he(f,16755466,.014,[F,1.005,_e-.036],[F+.04,.956,_e-.036],[F+.112,.961,_e-.036],[F+.166,1.024,_e-.036]);he(f,16759066,.009,[.34,1.017,_e-.036],[.569,1.027,_e-.036],[.732,1.041,_e-.036]);let L=[[0,_e-.056,.83,.584],[.46,_e-.053,.849,.584],[.74,_e-.029,.884,.598],[.87,_e+.008,.922,.605],[1.013,_e+.061,.979,.639],[1.12,_e+.134,1.015,.703]],V=L.map(([F,H,ne,ie])=>[j(F,ne+.023,H+.084),j(F,ne,H),j(F,ne-.057,H-.016),j(F,ne-.079,H+.014)]);K(d,T,V,q<0),K(d,T,L.slice(3).map(([F,H,ne,ie])=>[j(F,ne-.05,H-.006),j(F,ie+.041,H-.008),j(F,ie,H-.025)]),q<0),K(g,C,L.map(([F,H,ne,ie])=>[j(F,ie+.035,H+.074),j(F,ie+.031,H-.056),j(F,ie,H-.055),j(F,ie,H+.13)]),q<0),le(b,C,[.514,.6,_e-.021],[.873,.628,_e+.001],[.867,.865,_e+.015],[.548,.796,_e-.02]);for(let F=0;F<8;F++)g.box(_,q*(.589+.027*F),.713,_e-.022,.01,.15,.012);he(b,m,.017,[0,1.085,fe-.012],[.29,1.084,fe-.012],[.714,1.102,fe+.028],[.88,1.149,fe+.147]);for(let F of[.278,.578])x.bar(S,.017,j(F,1.161,-1.811),j(F,1.177,-1.811),14);d.box(T,q*.516,.701,fe-.057,.058,.23,.099,0,0,q*.126),d.box(T,q*.851,.718,fe-.057,.065,.246,.108,0,-q*.22,-q*.09),g.box(C,q*.245,.712,fe-.051,.489,.166,.02);for(let F=0;F<4;F++)g.box(E,q*.249,.65+.033*F,fe-.067,.391,.01,.014);he(b,m,.024,[.713,.868,_e-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{K(d,T,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([L,V])=>{let F=fe+.317-V;return[j(L,.903,F+.031),j(L,.88,F),j(L,.853,F+.01),j(L,.848,F+.067)]}),q<0),g.box(C,q*.525,.985,fe-.036,.395,.157,.073);for(let L of[.444,.596])g.bar(E,.067,j(L,.989,_e),j(L,.989,_e-.034),18),f.put(new mt(.048,.008,5,22),16773070,q*L,.989,_e-.037),f.bar(16774374,.022,j(L,.989,_e-.034),j(L,.989,_e-.039),12);f.box(16756524,q*.697,.984,_e-.027,.025,.082,.014),he(g,_,.024,[.133,.675,_e],[.733,.7,_e]);for(let L=0;L<3;L++)he(g,E,.008,[.13,.75+L*.036,_e],[.666,.75+L*.036,_e])}if(p||he(x,S,.023,[.498,.533,fe+.386],[.599,.634,fe-.044],[.764,.684,fe-.038]),u){g.box(C,q*.558,.704,2.006,.228,.109,.065);for(let L of[.684,.715])he(x,S,.006,[.47,L,2.041],[.646,L,2.041]);f.box(11726591,q*.558,.739,2.041,.17,.008,.007)}else if(p)for(let L of[.487,.629])g.bar(C,.069,j(L,.714,1.858),j(L,.714,2.016),24),x.bar(S,.065,j(L,.714,2.015),j(L,.714,2.035),24),g.bar(C,.052,j(L,.714,2.035),j(L,.714,2.041),24);else he(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),he(x,S,.088,[.558,.714,1.931],[.558,.714,2.035]),he(g,C,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new mt(.052,.014,6,14),16007439,q*.331,.55,1.974);for(let L of[.074,.224,.369])g.box(_,L*q,.528,1.819,.027,.133,.342,-.15);if(u){let L=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];he(g,_,.066,...L),he(f,16720392,.019,...L.map(([V,F,H])=>[V,F,H+.065])),he(f,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let V=0;V<5;V++)he(g,E,.015,[.084,.792+V*.063,2.014],[.603,.815+V*.063,2.014]);he(x,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),he(g,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(p)g.box(C,q*.566,1.081,1.93,.468,.159,.037),le(b,C,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),he(f,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),he(f,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),he(f,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),he(d,T,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),he(f,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(_,q*.422,1.707,.107,.052,.112,.094);else if(g.bar(C,.121,j(.63,1.075,1.83),j(.63,1.075,1.934),24),f.put(new mt(.088,.019,6,24),16718089,q*.63,1.075,1.943),f.box(16760183,q*.63,1.074,1.947,.104,.017,.013),!h){for(let V=0;V<4;V++)g.box(E,q*.214,.809+.046*V,1.924,.419,.012,.021);he(d,T,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(he(g,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(_,q*.913,1.554,1.881,.032,.145,.21,-.095),he(g,E,.031,[.73,.602,1.652],[.71,.658,h?2.286:1.995],[0,.658,h?2.286:1.995]),h){he(g,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),he(g,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let V of[.189,.784])he(g,E,.031,[.467,1.659,V],[.467,1.795,V]);for(let V of[1.79,1.931])he(g,_,.02,[.642,V,.061],[.642,V,.944]);for(let V of[.061,.33,.65,.944])he(g,_,.017,[.642,1.794,V],[.642,1.932,V]);g.box(6119492,.295*q,1.977,.521,.542,.342,.664),g.box(3159597,.295*q,2.086,.521,.558,.035,.688);for(let V of[.103,.263,.423])g.box(_,V*q,1.972,.521,.04,.367,.682);for(let V of[.241,.74])g.box(_,.298*q,1.974,V,.555,.37,.038);for(let V of[.324,.63])g.box(S,.581*q,2.078,V,.017,.074,.051)}}}if(p){g.box(C,0,1.79,.108,1.198,.114,.139);for(let q=-6;q<=6;q++)x.bar(S,.042,[q*.086,1.79,.03],[q*.086,1.79,.041],10),f.bar(14809087,.033,[q*.086,1.79,.021],[q*.086,1.79,.031],10);g.box(_,0,1.256,-.86,.667,.095,.611,.127),g.box(C,0,1.308,-1.168,.59,.065,.022),d.box(m,0,1.007,1.908,.683,.267,.058),g.box(C,0,.995,1.956,.598,.164,.034);for(let q=-1;q<=1;q++)x.box(E,0,.995+q*.041,1.978,.559,.009,.009)}if(u||(g.box(_,0,1.564,1.886,1.821,.045,.202,-.1),d.box(p?m:T,0,1.568,1.98,1.808,.042,.027),f.box(16718856,0,1.539,1.981,.515,.016,.013)),h){let q=l(3355444,!1,1,0);q.rotation.y=-D/2,q.position.set(0,1.004,2.028),c.add(q);for(let j of[1.79,1.931])for(let he of[.061,.944])g.bar(_,.019,[-.649,j,he],[.649,j,he]);g.box(_,0,1.853,.027,1.236,.098,.059);for(let j=-10;j<=10;j++)f.box(16772286,j*.054,1.858,-.004,.041,.053,.014)}for(let[q,j]of[[g,n],[d,r],[x,t],[v,a],[f,o],[b,r]]){let he=q.finish(j);he.castShadow=j!==o,he.receiveShadow=j!==o,p&&(he.scale.y=.927),c.add(he)}return c}var{sin:as,cos:nu,PI:Zp,min:jb,max:Li}=Math,iu=W,Ev=new iu(0,1,0);function Cv(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(Ev,n.normalize())}var Jp=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function $p(i,e,t){let n=new iu,r=new iu,s=new iu,o=0,a=0,l=0,c=0,u=0,h=0,p,d=0,x=0,v=0;return(g,f)=>{if(!f&&p!==void 0)return;let b=Jp[g.suspension]||Jp[0],T=p===void 0||g.s<p-4||g.s>p+22;T&&(o=a=l=c=u=h=v=0,d=g.v,x=g.vy);let m=De(f,0,.075),y=as(g.yaw),_=nu(g.yaw),E=as(g.pitch),C=nu(g.pitch),S=as(g.roll),M=nu(g.roll),I=De((g.v-d)/Math.max(.001,m),-29,23),R=De((g.vy-x)/Li(.001,m),-10,24);d=g.v,x=g.vy,p=g.s;let A=M*_-S*E*y,D=-S*E*_-M*y,N=S*C,z=-S*_-M*E*y,J=-M*E*_+S*y,K=M*C,ue=0,fe=0,Q=0;for(let re of e){let O=re.d*.931,Ie=re.z;re.baseX=g.x-Ie*C*y,re.baseS=g.s-Ie*C*_;let Te=re.baseX+O*A+t*z,Ce=re.baseS+O*D+t*J,we=(ye(Te+.22,Ce)-ye(Te-.22,Ce))/.44,Pe=(ye(Te,Ce+.22)-ye(Te,Ce-.22))/.44;re.radiusY=t/Math.sqrt(1+we*we+Pe*Pe),re.baseX+=we*re.radiusY,re.baseS+=Pe*re.radiusY;let Re=ye(Te+we*re.radiusY,Ce+Pe*re.radiusY);re.axisY=Li(.55,K-we*z-Pe*J),re.axisX=N-we*A-Pe*D,re.ground=(Re-g.y+re.radiusY+Ie*E-O*N-t*K)/re.axisY,re.bump=Ie<0?b.front:b.rear,re.contact??={x:0,s:0,y:0,gap:0,load:0};let _e=De(g.v/14,0,1)*(.019*as(Ce*.438+Te*.63)+.012*as(Ce*.882-Te*1.27)),Ze=re.ground+_e;Ie<0?ue+=Ze*.5:fe+=Ze*.5,Q+=Ze*re.d*.25}let q=De(1-g.air*9,0,1),he=De((ue-fe)*.32,-.155,.155)*q+I*.00164*q,le=De(Q*.8+g.steer*De(g.v*.003,0,.103),-.16,.16)*q,Z=De((ue+fe)*.47-R*.00275,-.071,.105)*q;!T&&g.land>v+.06&&(a-=g.land*(5.25+7*b.ride),c+=De(ue-fe,-.3,.3)*g.land*3),v=g.land;let Y=Math.max(1,Math.ceil(m*180)),ce=m/Y;for(let re=0;re<Y;re++)a+=((Z-o)*b.rate-a*b.damping)*ce,o+=a*ce,c+=((he-l)*205-c*(14+b.damping*.42))*ce,l+=c*ce,h+=((le-u)*146-h*(10+b.damping*.39))*ce,u+=h*ce;let ee=-.3,oe=-.3;for(let re of e){re.bias=re.d*.93*as(u)*nu(l)-re.z*as(l);let O=re.ground-re.bias-re.bump;re.z<0?ee=Li(ee,O):oe=Li(oe,O)}let xe=Li(ee,oe);if(o<xe&&(o=Math.min(.33,xe),a<0)){let re=De((oe-ee)/.14,-1,1);c+=a*re*.56/Math.abs(e[0].z),a*=.62*Math.abs(re)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let re of e){let{w:O,d:Ie,z:Te,lower:Ce,upper:we,spring:Pe,sleeve:Re,blade:_e}=re,Ze=o+re.bias,k=De(re.ground-Ze,-b.drop,re.bump)-b.ride,P=Math.sqrt(Li(.18,.682**2+.068**2-(k-.068)**2)),w=Ie*(P-.682)*re.axisX/re.axisY,B=De(re.ground-Ze-w,-b.drop,re.bump);T&&(re.stroke=B,re.rate=0,re.spin=0);let L=re.stroke;for(let ge=0;ge<Y;ge++)if(re.rate+=((-b.drop-re.stroke)*404-re.rate*b.shock)*ce,re.stroke+=ce*re.rate,re.stroke<=B){re.stroke=B,re.rate=De((B-L)/Li(.001,m),-3,0);break}let V=re.stroke-b.ride,F=Ie*(.931+Math.sqrt(Li(.18,.682**2+.068**2-(V-.068)**2))-.682),H=t+Ze+re.stroke,ne=re.contact;ne.x=re.baseX+F*A+H*z,ne.s=re.baseS+F*D+H*J,ne.y=ye(ne.x,ne.s),ne.gap=Li(0,g.y+F*N+H*K-Te*E-re.radiusY-ne.y);let ie=(re.stroke-L)/Li(.001,m),G=1+re.stroke*2.6+ie*.124;ne.load=De(G,.03,2.15)*De(1-ne.gap/.018,0,1),re.spin=(re.spin-Ie*g.v*m/t)%(2*Zp),O.position.set(F,H,Te),O.rotation.set(re.spin,(Ie<0?Zp:0)+(Te<0?-g.steer*.37:0),Ie*V*.196,"ZYX");let $=(ge,Se,Ge,te,Me,Ae,Ne,be=!1)=>{n.set(Ie*Se,Ge,te).applyMatrix4(i.matrix),r.set(F-Ie*Me,H+Ae,Te+Ne),Cv(ge,n,r,s,be)};$(Ce,.159,.462,Te,.09,-.054,0),$(we,.291,.646,Te,.128,.083,0),_e&&$(_e,.555,.497,.417,.119,-.066,.048);let X=Te<0?-1:1,me=Te<0?1.043:1.167;$(Pe,.596,me,Te+X*.136,.194,-.036,X*.114),$(Re,.596,me,Te+X*.136,.194,-.036,X*.114,!0)}}}function xo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Qe,c=0;for(let u=0;u<i.length;++u){let h=i[u],p=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in h.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(h.morphAttributes[d])}if(e){let d;if(t)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,h=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let x=0;x<d.count;++x)h.push(d.getX(x)+u);u+=i[p].attributes.position.count}l.setIndex(h)}for(let u in s){let h=Kp(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(let u in o){let h=o[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){let d=[];for(let v=0;v<o[u].length;++v)d.push(o[u][v][p]);let x=Kp(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function Kp(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let h=l/t;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<t;x++){let v=u.getComponent(p,x);a.setComponent(p+h,x,v)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var it=2106155,Ct=1053979,Ta=10266030,Tr=16774607,Ar=W,Aa=new ct({vertexColors:!0,roughness:.58,metalness:.13}),ru=new At({vertexColors:!0});function Ut(){let i=[];function e(s,o,a,l,c,u=0,h=0,p=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(h).rotateZ(p),s.translate(a,l,c);let d=new ke(o),x=new Float32Array(s.attributes.position.count*3);for(let v=0;v<x.length;v+=3)d.toArray(x,v);s.setAttribute("color",new tt(x,3)),i.push(s)}function t(s,o,a,l,c,u,h,...p){e(new tn(c,u,h),s,o,a,l,...p)}function n(s,o,a,l,c=7,u=o){let h=new Ar(...l).sub(new Ar(...a));e(new Ri(u,o,h.length(),c),s,...a.map((p,d)=>(p+l[d])/2),new kt().setFromUnitVectors(new Ar(0,1,0),h.normalize()))}function r(s=Aa){let o=new $e(xo(i),s);return o.castShadow=s===Aa,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var $h=new Map,Kh=new Map,e0=["07","21","46","13","88"],Ui=new ct({vertexColors:!0,metalness:.72,roughness:.243}),t0=new ct({vertexColors:!0,side:ft,roughness:.208,metalness:.28}),nf=new ct({vertexColors:!0,roughness:.94});var Qt=2369322,He=4933961,yo=1184535,Rt=12105391,{PI:lt,sin:It,cos:an}=Math,vo={value:null};function Rv(i){if(vo.value&&(!i||vo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=su(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,h=r.createRadialGradient(l,c,0,l,c,u);h.addColorStop(0,"#9628008a"),h.addColorStop(1,"#3c200000"),r.fillStyle=h,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=Ai,n.colorSpace=pi,vo.value?.dispose(),vo.value=n}function _o(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Ui.onBeforeCompile=i=>_o(i,".95");function Ca(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=vo,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===t0||i===Ui||i===Aa)&&_o(n,(i===Aa?".39":i===Ui?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var rf=Ca(Aa,.76),n0=Ca(Ui,.58),i0=Ca(t0,.69),Iv=Ca(Ui,.93),Ea=Ca(new ct({vertexColors:!0,side:ft,metalness:.83,roughness:.187}),.24),Pv=Ea.onBeforeCompile;Ea.onBeforeCompile=i=>{Pv(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var tf=new ct({vertexColors:!0,metalness:.21,roughness:.24});tf.onBeforeCompile=i=>{_o(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function ls(i,e,t){let n=e.finish(t);return n.castShadow=t!==ru,i.add(n),n}function at(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new Qe;r.setAttribute("position",new Xe(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function su(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new sn(n);return r.colorSpace=Mt,r.anisotropy=4,r}function Qp(i,e,t,n,r,s,o,a=0,l=0){let c=new $e(new Lt(s,o),new ct({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>_o(u,".51"),a){let u=c.geometry.attributes.position;for(let h=0;h<u.count;h++)u.setY(h,u.getY(h)-u.getX(h)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Dv(i,e){let t="#"+e.toString(16).padStart(6,"0");return su(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,h,p,d,x,v,g=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(h,p),n.lineTo(h+d,p-x),n.lineTo(h+d+g,p-x),n.lineTo(h+v,p),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(e0[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(os[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let h of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,h,11,0,2*lt),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,h-1,8,0,2*lt),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let h=a()*r,p=a()*s;n.beginPath(),n.moveTo(h,p),n.lineTo(h+a()**4*133,p-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let h=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,h,h*.6)}})}var Qh,r0=nf.clone();r0.onBeforeCompile=i=>{Qh||(Qh=su(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(lt)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(lt/36)})),i.uniforms.tireArtwork={value:Qh},i.uniforms.raidWearMap=vo,i.vertexShader=`varying vec3 vTire;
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
 `)};function Lv(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,g)=>i.put(new br(g.map(([f,b])=>new Fe(b,f)),o),v,0,0,0,0,0,-lt/2),h=(v,g,f,b,T=0,m=0,y=8)=>{let _=m*an(T),E=m*It(T);i.bar(v,g,[f,_,E],[b,_,E],y)};h(c,r-.006,-.128,.049,0,0,o),h(7827819,s*.88,.049,.061,0,0,o),h(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let p=e?5:t?12:8,d=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<p;v++){let g=v*lt*2/p,f=an(g),b=It(g),T=(m,y,_)=>[y,m*f-_*b,m*b+_*f];for(let m=1;m<x.length;m++){let[y,_,E]=x[m-1],[C,S,M]=x[m];if(at(i,d,T(y,_,-E),T(C,S,-M),T(C,S,M),T(y,_,E)),!!n)for(let I of[-1,1]){let R=[T(y,_,E*I),T(C,S,M*I),T(C,S-.008,(M+.006)*I),T(y,_-.008,(E+.006)*I)],A=[R[3],R[2],T(C,S-.039,M*I),T(y,_-.039,E*I)];at(i,e?a:t?13420997:l,...I>0?R:R.reverse()),at(i,l,...I>0?A:A.reverse())}}n&&e&&at(i,l,T(.094,.114,-.005),T(.18,.146,-.004),T(.219,.147,0),T(.18,.146,.004),T(.094,.114,.005))}if(h(d,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),h(l,.039,.108,.141,0,0,n?20:10),h(t?a:c,.031,.14,.148,0,0,n?20:10),n){let v=e?5:6;for(let g=0;g<v;g++){let f=(g+.5)*2*lt/v;h(c,.012,.108,.128,f,.053,8),h(a,.008,.128,.139,f,.053,6)}for(let g=0;g<24;g++){let f=g*lt/12;h(c,.005,.061,.062,f,s*.785,6)}}if(!e)for(let v=0;v<(n?24:12);v++){let g=v*2*lt/(n?24:12);h(l,.008,.151,.156,g,.19,6),n&&h(a,.0055,.156,.161,g,.19,6)}}function sf(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if($h.has(o))return $h.get(o).clone();let a=new wt,l=Ut(),c=Ut(),u=Ut(),h=r?.244:.196,p=[[h,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[h,.128],[h,-.128]];l.put(new br(p.map(y=>new Fe(...y)),e?48:24),2697001,0,0,0,0,0,-lt/2);let d=(y,_,E)=>{let C=[],S=y.length;for(let A of[0,1])for(let[D,N]of y){let z=A?.87:1.04;D=_+(D-_)*z,N=E+(N-E)*z;let J=.448-.86*Math.max(0,Math.abs(D)-.027)**2-5*Math.max(0,D-.109)**2-.041*(1-A);C.push(D,J*an(N/.44),J*It(N/.44))}let M=new Qe,I=[];for(let A=0;A<S;A++){let D=(A+1)%S;I.push(A,D,S+D,A,S+D,S+A),A>1&&I.push(S,S+A-1,S+A)}M.setAttribute("position",new Xe(C,3)),M.setIndex(I);let R=M.toNonIndexed();return R.computeVertexNormals(),R},x=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),f=r?e?32:23:t===1?e?28:20:e?30:21;for(let y=0;y<f;y++){let _=y*2*lt/f;for(let E of[-1,1]){let C=_+(E===1?0:lt/f),S=(M,I,R)=>{let A=new kt().setFromEuler(new xn(R,E<0?lt:0,0));u.put(M.clone(),I,0,0,0,A)};S(x,y%4===1?5260859:4340791,C),S(v,4209462,C+.058*E),e&&!(y%2)&&S(g,3617325,C-.035*E),(e||!(y%3))&&u.box(3552047,.153*E,.362*an(C),.362*It(C),.018,t===1?.092:.068,t===1?.046:.032,C)}}if(t)Lv(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new mt(.161,.009,6,36),1578777,.122,0,0,0,lt/2),c.put(new mt(.183,.013,6,36),3486258,.138,0,0,0,lt/2),c.put(new mt(.202,.006,6,44),Rt,.152,0,0,0,lt/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(yo,.094,[.096,0,0],[.125,0,0],16),c.bar(Rt,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let _=y*lt/5;if(c.box(4472376,.124,.13*an(_),.13*It(_),.043,.134,.033,_),!!e){c.box(10062969,.147,.12*an(_),.12*It(_),.007,.111,.009,_),c.bar(yo,.01,[.097,.121*an(_+.29),.121*It(_+.29)],[.102,.121*an(_+.29),.121*It(_+.29)],7);for(let E of[0,.5]){let C=_+E*lt/5;c.bar(14931911,.007,[.151,.196*an(C),.196*It(C)],[.164,.196*an(C),.196*It(C)],5)}}}if(c.put(new mt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,lt/2),e){l.put(new mt(.26,.006,4,36),6641740,.149,0,0,0,lt/2),l.put(new mt(.32,.005,4,36),5984840,.155,0,0,0,lt/2);for(let y=0;y<6;y++){let _=y*lt/3;c.bar(14538185,.011,[.126,.071*an(_),.071*It(_)],[.151,.071*an(_),.071*It(_)],6)}}}let b=ls(a,l,r0),T=u.finish(nf),m=b.geometry;return b.geometry=xo([m,T.geometry]),m.dispose(),T.geometry.dispose(),ls(a,c,Ui),$h.set(o,a),a.clone()}function jp(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],h;for(let[x,v,g,f,b,T]of u){let m=(M,I)=>[M*r,I,x],y=l?(x-.574)/1.153:-x-.753,_=(M,I)=>m(f+(v-f)*M,b+(g-b)*M+I),E=.27+.32*y,C=.11-.083*y,S=[m(f,b),_(E-C,.023),_(E,.028),_(E+.036,.033),_(.721,.033),m(v-.044,g+.008),m(v-.016,g-.006),m(v+.002,g-.033),m(v+.006,T+.036),m(v+.003,T),m(v-.036,T-.012),m(f-.015,T-.014)];if(h){let M=[s,it,o===2?He:16378313,s,s,s,s,Qt,Ct,it,Ct,it];for(let I=0;I<S.length;I++){let R=(I+1)%S.length;at(i,M[I],h[I],S[I],S[R],h[R])}e.bar(He,.011,h[9],S[9],6),e.bar(o===2?Rt:16444624,.005,h[7],S[7],5),(l||y<.87)&&e.bar(He,.007,h[4],S[4],6)}else at(i,Qt,...S);if(e.bar(Rt,.01,m(v-.006,T+.032),m(v+.012,T+.032),6),y>.16&&y<.94){let[M,I,R]=S[4];e.bar(yo,.016,[M,I-.004,R],[M,I+.003,R],9),e.bar(Rt,.009,[M,I+.002,R],[M,I+.009,R],6)}h=S}if(at(i,s,...h),!l){at(i,Ct,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let p=1.754;at(i,it,[r*.462,1.209,p],[r*.77,1.253,p],[r*.961,1.231,p],[r*.922,1.092,p],[r*.682,1.029,p],[r*.46,1.107,p]),t.box(Ct,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(x,v,g,f,b=.014,T=16720138)=>n.bar(T,b,[x*r,v,p+.01],[g*r,f,p+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)d(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,p+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(He,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(He,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function s0(i){if(Kh.has(i))return Kh.get(i).clone();let e=new wt,t=Ut(),n=Ut(),r=Ut(),s=Ut(),o=i===2?15857147:os[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,h=a?.64:.55,p=a?.774:.752,d=Dv(i,o);t.box(Ct,0,.56,-.127,1.13,.25,2.64),t.box(He,0,.424,-.12,.94,.04,2.74),t.box(Qt,0,.823,.14,1.39,.446,1.53),t.box(it,0,.965,-.713,1.32,.22,.39),t.box(yo,0,.837,.985,.891,.498,.83),t.bar(He,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(He,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(He,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(He,0,.579,1.447,.53,.367,.43),t.box(yo,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let y=m*p,_=m*c;jp(r,n,t,s,m,o,i,a,!1),i!==2&&jp(r,n,t,s,m,o,i,a,!0),at(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Rt,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let A=0;A<3;A++){let D=m*(.056+.112*A);n.bar(He,.014,[D,.597,-1.85],[D,.59,-1.871],6),n.bar(Ta,.01,[D,.59,-1.87],[D,.582,-1.879],6),t.bar(Ct,.02,[D,.568,-1.785],[D,.506,-1.642],7)}for(let A=0;A<7;A++)n.box(7829881,m*(.021+A*.045),.798,-1.794,.008,.226,.008);at(r,He,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),at(r,Qt,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),at(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let A=0;A<3;A++){let D=m*(.047+A*.081);n.bar(Ct,.024,[D,.541,1.811],[D,.548,1.832],8),n.bar(14538690,.012,[D,.541,1.832],[D,.545,1.838],6)}n.bar(He,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar(He,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(yo,m*.217,.601,1.85,.089,.097,.072),n.bar(Rt,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new mt(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let A=0;A<3;A++)t.box(Ct,.111*m,.677+.021*A,1.809,.195,.012,.023);n.bar(He,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let A of[-.737,.737])n.bar(He,.031,[.802*m,.503,A],[.613*m,.527,A*1.103],8);t.bar(it,.045,[y*.77,.52,-.882],[y,.53,.869]),t.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),t.bar(it,.035,[y,1.09,-.957],[_,l,u]),t.bar(it,.033,[_,l,u],[_,l,h]),t.bar(it,.035,[_,l,h],[y,.78,.76]),t.bar(it,.032,[_,l,h],[y*.84,1.11,1.415]),t.bar(it,.026,[_,l,h],[-_,1.017,.582]),t.bar(it,.021,[y,1.017,-.76],[y,1.15,.602]),t.bar(it,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),at(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),at(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),at(r,it,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),at(r,Qt,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),Qp(e,d,y+m*.004,.876,-.029,1.129,.469,m*lt/2);for(let A=0;A<4;A++)n.bar(Ta,.012,[y,.623,A*.335-.58],[y+m*.018,.623,A*.335-.58],6);let E=(A,D)=>{let N=c+(p-c)*D,z=u+(h-u)*A;return[N*m,l-.006-(l-1.071-A*.123)*D,z+(A*.732+(1-A)*-.915-z)*D]};for(let A=1;A<8;A++)t.bar(2500136,.01,E(A/8,0),E(A/8,1),5);for(let A=1;A<5;A++)t.bar(2434087,.011,E(0,A/5),E(1,A/5),5);t.bar(it,.025,[y,1.204,.713],[y*.896,l-.018,h]),t.bar(it,.032,[y,1.07,-.92],[y,1.084,-.756]),t.bar(it,.023,[y*.862,.869,1.152],[y,1.193,.591]),at(r,Qt,[y,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let A=0;A<4;A++)n.bar(He,.015,[m*(.776+A*.006),.919+A*.065,.638],[m*(.812+A*.021),.983+A*.065,.841],5);let C=a?.882:1.002;at(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,C+.036,-1.72],[0,C,-1.79]),at(r,o,[y*.85,1.152,-.898],[y*.91,C+.036,-1.72],[.594*m,C+.055,-1.709],[.595*m,1.17,-.911]),at(r,it,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,C+.033,-1.71],[0,C+.022,-1.8]),at(r,it,[y*.91,C+.036,-1.72],[0,C,-1.79],[0,C-.158,-1.783],[y*.91,C-.121,-1.741]),t.bar(it,.023,[0,1.103,-.909],[y,1.132,-.9]),at(r,Qt,[y*.845,1.152,-.898],[m,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),at(r,Qt,[y*.92,C+.036,-1.72],[m*.36,C,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let S=(A,D)=>[A*m,C+D,-1.855+.095*A];at(r,Ct,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar(He,.015,S(.368,-.046),S(.81,.069),7),t.box(Ct,.591*m,C-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar(He,.018,[.396*m,C-.139,-1.825],[.793*m,C-.037,-1.786],9);for(let A=0;A<3;A++){let D=.555+A*.084;t.bar(6314326,.03,[m*D,C-.073+A*.022,-1.764],[m*D,C-.073+A*.022,-1.803+.009*A],10),s.bar(16774874,.019,[m*D,C-.072+A*.022,-1.803+.009*A],[m*D,C-.072+A*.022,-1.812+.009*A],9)}let M=Math.atan((1.113-C)/.896),I=(A,D,N)=>[m*A,1.112-(1.113-C)*D+N,-.896-.894*D];t.bar(He,.014,I(.572,.03,.042),I(.591,.936,.037),7);for(let A of[.13,.802])n.bar(Rt,.028,I(.498,A,.027),I(.498,A,.037),12),t.bar(Ct,.017,I(.498,A,.036),I(.498,A,.042),10);t.box(it,...I(.372,.456,.025),.184,.029,.319,-M);for(let A=0;A<5;A++)n.box(He,...I(.372,.323+.066*A,.048),.16,.012,.041,-M-.358);if(s.bar(Tr,.011,S(.41,-.05),S(.758,.04),7),s.bar(Tr,.009,S(.759,.04),S(.724,-.027),7),s.bar(Tr,.009,S(.424,-.056),S(.489,-.124),7),at(r,it,I(.537,.1,.057),I(.554,.83,.055),I(.272,.96,.045)),at(r,Tr,I(.497,.742,.057),I(.527,.794,.058),I(.281,.96,.047)),t.bar(He,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?Tr:He,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?Tr:He,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new mt(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let A=0;A<5;A++){let D=.425+.077*A;n.bar(He,.014,[m*D,C-.186+.027*A,-1.846],[m*(D+.05),C+.012+.026*A,-1.838],5)}i===3&&(at(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,C+.049,-1.71],[m*.033,C+.034,-1.791]),n.bar(Rt,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),t.bar(Ct,.021,[0,1.148,-.913],[p*m,1.148,-.913]),n.bar(He,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(Ct,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(it,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),t.box(Ct,y*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(Ta,y*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(it,.365*m,1.131,.047,.42,.423,.311),t.put(new Xt(.166,16,12),m>0?He:Qt,.345*m,1.407,.031),t.put(new Xt(.168,16,3,0,lt*2,.89,.184),o,.345*m,1.407,.031),n.put(new Xt(.169,16,3,0,lt*2,1.87,.087),Rt,.345*m,1.407,.031),t.box(Qt,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new Xt(.17,16,5,-.16,lt+.32,1.12,.67),2699835,.345*m,1.407,.031,0,lt,0);for(let A of[-1,1])t.bar(A===1?o:Qt,.048,[m*.347+A*.16,1.274,.017],[m*.347+A*.137,1.141,-.382]);let R=new Gn([new Ar(m*.321,.773,1.633),new Ar(m*.539,.811,1.691),new Ar(m*.62,1.16,1.412),new Ar(m*.568,1.321,1.104)]);t.put(new Mr(R,14,.017,5,!1),2632493,0,0,0);for(let A=0;A<3;A++){let D=R.getPoint(A*.27+.24),N=R.getTangent(A*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,D.clone().sub(N).toArray(),D.clone().add(N).toArray(),6)}t.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let A of[-.64,.59]){n.box(He,y+m*.008,.813,A,.032,.171,.073);for(let D of[.762,.867])n.bar(Rt,.011,[y,D,A],[y+.029*m,D,A],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*m,1.121,.568],14),t.bar(1645596,.043,[y+.016*m,1.121,.568],[y+.022*m,1.121,.568],12),n.box(8750212,y+.026*m,1.121,.568,.018,.013,.058);for(let A=0;A<6;A++){let D=A*.052;n.bar(A%2?11707281:7362629,.083,[m*(.336+D*.1),.87+D*.155,1.445+D],[m*(.338+D*.1),.873+D*.155,1.464+D],12)}for(let A=0;A<4;A++){let D=A*lt/2+.785;n.bar(15720647,.007,[m*.375+.078*an(D),.931+.077*It(D),1.856],[m*.377+.078*an(D),.934+.077*It(D),1.883],5)}n.bar(He,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(Rt,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let A of[-1,1]){let D=A*(a?1.37:1.327),N=D+A*.136,z=A<0?1.043:1.167;t.bar(it,.053,[m*.424,.666,D],[m*.538,z,N],8),n.bar(He,.036,[m*.53,z,N],[m*.675,z,N],9),n.bar(Rt,.022,[m*.676,z,N],[m*.703,z,N],6);for(let J of[-1,1])n.bar(He,.041,[m*.177,.462,D+.173*J],[m*.378,.685,D+.174*J],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let A of[.965,1.35])t.box(it,.558*m,A,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(it,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar(He,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(Ta,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new mt(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let x=Ut();at(x,7574687,[-p,1.135,-.928],[p,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=x.finish(new ct({vertexColors:!0,side:ft,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=m=>{_o(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(v),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(Ct,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new mt(.156,.017,7,24),He,-.356,1.184,-.39,-.395),t.bar(He,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(Qt,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(it,m*.259,.661,-1.902,.047,.022,.031);t.box(Ct,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box(He,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(it,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(it,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(it,.035,[-c,l,u],[c,l,u]),t.bar(it,.032,[-c,l,h],[c,l,h]),t.bar(it,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(it,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new mt(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let y=0;y<8;y++){let _=y*lt/4;t.box(He,m*.245+.105*an(_),1.365+.105*It(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(Qt,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box(He,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(Ct,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(it,0,l-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(it,.026,[c*m,l,h],[.593*m,l-.106,.701]),n.bar(He,.016,[c*m,l,h],[.591*m,l-.233,.692]);t.box(Qt,0,l-.044,(h+.701)/2,1.238,.115,.712-h);for(let m=-8;m<=8;m++)n.box(He,.065*m,l-.043,.715,.049,.014,.026);if(i===2&&t.box(it,0,l-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,l-.11,.737,.214,.065,.021),s.box(16759393,.283*m,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,l-.121,.752,.042,.017,.009)}let g=sf(o),f=a?.521:.239,b=a?1.51:1.659;g.rotation.set(f,0,lt/2),g.position.set(0,1.363,b),e.add(g);for(let m of[-1,1]){let y=i===0?14907172:i===2?15247927:o,_=(S,M,I)=>[S*m,1.363+M*an(f)-I*It(f),b+M*It(f)+I*an(f)],E=[m*.188,1.197,b-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[M,I,R]=E,[A,D,N]=S;n.box(y,M,(I+D)*.5,(R+N)*.5,.053,.012,Math.hypot(D-I,N-R)+.005,Math.atan2(I-D,N-R)),t.box(2631204,M+m*.013,(I+D)*.5,(R+N)*.5,.006,.014,Math.hypot(D-I,N-R)+.005,Math.atan2(I-D,N-R)),E=S}let C=_(.183,.183,.221);n.box(He,...C,.077,.028,.097,f);for(let S of[.179,.255])n.box(Rt,..._(.183,.208,S),.087,.015,.019,f);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,f),n.bar(He,.026,[.277*m,1.151,b-.217],[.277*m,1.171,b+.221],8),n.bar(He,.022,[.277*m,1.171,b+.221],[m*.144,.942,1.791],8)}let T=su(512,214,(m,y,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,y,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+e0[i],y/2,178,459);let E=m.createLinearGradient(0,37,0,_);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),m.fillStyle=E,m.fillRect(0,0,y,_),m.fillStyle="#dfab6c80";let C=191;for(let S=0;S<1985;S++)C=C*16807%2147483647,m.fillRect(C%y,_-(C%186)**2/187,1+S%4,2);for(let S of[17,y-17])for(let M of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(S,M,8,0,2*lt),m.fill()});t.box(it,0,.853,1.787,.495,.223,.085),Qp(e,T,0,.857,1.834,.472,.197),t.box(Ct,0,l+.004,(u+h)/2,c*2+.055,.035,h-u+.14),t.box(o,0,l+.035,(u+h)/2,c*2+.033,.029,h-u+.148);for(let m of[-1,1]){let y=[m*(c+.016),l+.049,u-.074],_=[m*(c+.016),l+.049,h+.074],E=[m*(c+.045),l+.011,u-.068],C=[m*(c+.045),l+.011,h+.068];at(r,o,y,_,C,E),n.bar(He,.01,E,C,7);for(let S=0;S<4;S++){let M=u+S*(h-u)/3;n.bar(Rt,.01,[m*(c-.014),l+.049,M],[m*(c-.014),l+.055,M],6)}}for(let m of[-1,1])t.box(Qt,m*(c-.072),l+.051,(u+h)/2,.087,.009,h-u+.145),t.box(16181710,m*(c-.133),l+.051,(u+h)/2,.015,.006,h-u+.145),at(r,it,[m*.41,l+.053,.453],[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[m*.385,l+.054,-.341]),at(r,He,[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(Ct,m*.49,l-.141,.71,.262,.153,.044);t.box(Ct,0,l+.064,.161,.58,.083,.744),t.box(Ct,0,l+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box(He,0,l+.061+m*.023,.598,.506,.011,.023,.412);t.box(it,0,l+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar(He,.043,[m*.122,l+.124,.038],[m*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(Rt,.048,[m*.122,l+.124,y],[m*.122,l+.124,y+.031],8);t.bar(Ct,.033,[m*.122,l+.124,-.635],[m*.122,l+.124,-.641],8)}t.box(Ct,0,l-.042,u-.114,1.083,.123,.127),n.bar(He,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let m=0;m<6;m++){let y=(m-2.5)*.176;n.box(He,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:Tr,y+_*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(Ct,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let E=(_-1.5)*.268;t.bar(Ct,.131,[E,l+.149,u+.048],[E,l+.149,u-.128],16),n.bar(Tr,.129,[E,l+.149,u-.129],[E,l+.149,u-.148],16),s.bar(16772036,.108,[E,l+.149,u-.148],[E,l+.149,u-.157],16)}let m=Ut(),y=15199730;for(let _ of[-1,1]){at(m,y,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),at(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),at(m,y,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),at(m,Rt,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Ct,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let E=-3;E<=3;E++){let C=.699+.043*E;s.box(16738120,_*C,1.216-.0044*E,1.795,.033,.037,.011,0,0,-_*.103)}for(let E of[1.078,1.337,1.587])n.bar(He,.012,[_*.937,1.196,E],[_*.991,1.196,E],6);m.bar(y,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(y,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(y,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(y,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),m.bar(y,.034,[_*.692,l+.024,u],[_*.66,l+.036,h+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])m.bar(y,.021,[_*.809,.561,E*.698],[_*.798,1.071,E*.718],8)}m.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),m.box(y,0,l+.018,.649,1.379,.061,.161),ls(e,m,Ea)}if(i===4){for(let m of[-1,1])n.bar(He,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar(He,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(Qt,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(Qt,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return ls(e,t,rf),ls(e,n,n0),ls(e,r,i===2?Ea:i0),ls(e,s,ru),Kh.set(i,e),e.clone()}var jh=new Map;function Uv(i,e){let t=i+(e?16777216:0);if(jh.has(t))return jh.get(t);let n=Ut(),r=Ut(),s=Ut(),o=Ut(),a=Ut(),l=[],c=e?144:72,u=9;for(let x=0;x<=c;x++){let v=x/c,g=v+.036*It(v*lt)-.012*It(2*lt*v),f=v*u*2*lt;l.push(new Ar(.069*an(f),.117+.737*g,.069*It(f)))}let h=new ke(i).multiplyScalar(1.47);n.put(new Mr(new Gn(l),c,.0165,e?7:5,!1),h,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Rt,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let p=(x,v,g,f)=>a.bar(f,g,[.12,x,0],[.12,x+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),p(.038,.293,.038,h),p(.072,.036,.041,Qt),p(.131,.124,.0395,15984335),p(.173,.019,.041,Rt),p(.292,.034,.042,Qt),p(.331,.014,.031,Rt),p(.345,.021,.015,i),a.bar(Rt,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Rt,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(h,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Rt,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(He,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Rt,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Rt,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(He,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(h,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(He,.064,[-.056,x,0],[.056,x,0],8);let d=[r.finish(Ui),s.finish(Ui),n.finish(tf),a.finish(tf),o.finish(n0)];for(let x of d)x.castShadow=!0;return jh.set(t,d),d}function Fv(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Ri(.282,.282,2.52,16).rotateX(lt/2).translate(c*t,n,r+1.11),h=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new tt(h,1)),u}),o=xo(s);for(let c of s)c.dispose();let a=new pt({transparent:!0,side:hi,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new $e(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Nv(){let e=new Float32Array(57),t=new Float32Array(19),n=new Qe;n.setAttribute("position",new tt(e,3).setUsage(Et)),n.setAttribute("phase",new tt(t,1).setUsage(Et));let r=new pt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new qr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=De((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let h=0;h<19;h++){let p=t[h]=(o*1.12+h/19)%1,d=.39+It(12.39*h)*(.021+p*.35);e[h*3]=d+It(o*3)*p*.25,e[h*3+1]=1.08+p*(1.67+.48*It(h*35.81)),e[h*3+2]=1.85+p*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var of=new ct({vertexColors:!0,metalness:.4,roughness:.136,side:ft});of.onBeforeCompile=i=>_o(i,".65");var Bv=[s0,Xp,qp,Yp],ef=new Map;function Ov(i,e){if(!i)return s0(e);let t=i*5+e;if(!ef.has(t)){let n=Bv[i](e,{kit:Ut,metal:Ui,paint:rf,lacquer:i0,nickel:Ea,rubber:nf,bulb:ru,glass:of,tire:sf});ef.set(t,n)}return ef.get(t).clone()}function o0(i,e=!1,t=null,n=0,r=!1){let s=ro.includes(t)?t:ro[Zc[n][i]];Rv(e);let o=new wt,a=Ov(n,i),l=[],c=[],u=.448,h=i===2?15857147:os[i].color,p=n===3?Jh(i):i===1||i===3?1.37:1.327;o.add(a);let d=Up(a,n,i,Ut,of,ru);for(let S of[-1,1]){for(let D of[-p,p]){let N=sf(h,e,n,i),z=Uv(s,e),[J,K,ue,fe,Q]=z.slice(0,D<0?4:5).map(q=>q.clone());fe.scale.x=S,N.position.set(S*.93,u,D),N.rotation.y=S<0?lt:0,N.name=(D<0?"front":"rear")+(S<0?"-left":"-right"),ue.name=N.name+"-spring",l.push({w:N,d:S,z:D,lower:J,upper:K,spring:ue,sleeve:fe,blade:Q}),o.add(N,J,K,ue,fe),Q&&o.add(Q)}let M=Ut();M.box(6579558,0,0,0,.082,.137,1.199),M.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let D of[-1,1])for(let N of[.16,.35,.547])M.bar(Rt,.012,[.053*S,.048,D*N],[.071*S,.048,D*N],6);for(let D=-1;D<=1;D++)M.box(He,.035*S,0,D*.508,.054,.139,.086);M.box(n?s:h,.051*S,0,0,.027,.037,.85);let I=M.finish(Iv),R=Ut();I.castShadow=!0;for(let D of[-1,1])R.bar(Ta,.027,[0,0,.38*D],[S,0,.38*D]);let A=R.finish(Ui);I.position.set(S*.791,.633,0),A.position.set(S*.544,.635,0),A.scale.x=.25,c.push({head:I,shaft:A,d:S}),a.add(I,A)}let x=r?{update(){},dispose(){}}:Vp(o,a,n,Ut,rf),v=Fv(e,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let g=Nv();o.add(g.points);let f=i===1||i===3?1.697:i===2?1.894:1.783,b=Ut();for(let S of[-1,1])b.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),b.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,f-.038,.605]),b.box(16777215,.859*S,.62,0,.011,.025,1.002);b.box(16777215,0,f-.028,.728,1.305,.033,.016);let T=b.finish(new At({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Ln}));n===2&&T.scale.set(1.1,.88,1.12),T.visible=!1,a.add(T);let m=$p(a,l,u),y=0,_=!1,E=1.8,C=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:M}of c)S.geometry.dispose(),M.geometry.dispose();x.dispose();for(let S of[v,g.points,T])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,M){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),y+=M,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>C+.01&&(E=S.fury?.72:1.8),C=S.ram,T.visible=!!(_||S.fury||S.hit>.28)&&!S.out,T.visible&&(T.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||It(y*5)>0)?16724e3:2018047),T.material.opacity=.76+.21*It(y*9.5)),d(S.hp,y,S.v),g.update(S,M),m(S,M);for(let{head:I,shaft:R,d:A}of c){let D=S.dir===A&&S.ram>E-.46?2.6*It((E-S.ram)*6.82):0;I.position.x=A*(.791+D),R.scale.x=.251+D}if(v.visible=!!S.boost&&!S.out,v.visible){let I=v.material.uniforms;I.time.value=y,I.thrust.value=.86+.26*De(S.v/78,0,1)+(S.nitro>0?.12:0)}x.update(S,M)}}}var{sin:Er,cos:cs,PI:af,max:xM,min:zv}=Math,ou=2*af;function kv(i){let e=Ut(),t=2499110,n=16747275,r=9865850;e.put(new Xt(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new mt(.198,.023,6,16),n,0,a*.155,0,af/2);for(let l=0;l<10;l++){let c=l*ou/10;e.box(l%2?n:13127692,.235*Er(c),.069*a,.235*cs(c),.126,.113,.039,0,c,0)}}e.put(new mt(.248,.012,6,16),16771968,0,0,0,af/2);let s=new ct({vertexColors:!0,roughness:.36,metalness:.32}),o=new rn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Et),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function Vv(i){let e=new jn().copy(new Lt(2,2)),t=2600,n=p=>{let d=new nn(new Float32Array(t*4),4);return d.setUsage(Et),e.setAttribute(p,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new pt({transparent:!0,depthWrite:!1,side:ft,vertexShader:`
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
   }`}),l=new $e(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(p,d,x,v,g,f,b,T,m){c>=t||T<.01||(r.setXYZW(c,p,d,x,b),s.setXYZW(c,v,g,f,T),o.setXYZW(c++,m.r,m.g,m.b,1))}function h(){if(l.visible=c>0,e.instanceCount=c,c)for(let p of[r,s,o])p.clearUpdateRanges(),p.addUpdateRange(0,c*4),p.needsUpdate=!0;c=0}return{segment:u,flush:h}}function a0(i){let e=kv(i),t=new yt,{segment:n,flush:r}=Vv(i),s=new ke(16738568),o=new ke(16760103),a=new ke(8659455),l=new ke(11953663);function c(x,v){let g=x.tx-x.ox,f=x.ty-x.oy,b=x.ts-x.os,T=x.ox+v*g,m=x.oy+v*f+20*v*(1-v),y=-x.os-v*b;t.position.set(T,m,y),t.rotation.set(13*v,7*v+x.i,9*v),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=T,E=m,C=y;for(let M=1;M<=15;M++){let I=v-M*.009;if(I<0)break;let R=x.ox+I*g,A=x.oy+I*f+20*I*(1-I),D=-x.os-I*b;if(n(_,E,C,R,A,D,.25-.009*M,1-M/16,M<5?o:s),M%2===0){let N=I*54+x.i;n(R,A,D,R+Er(N)*.2,A+.22*cs(N),D+.27,.048,1-M/16,o)}_=R,E=A,C=D}let S=1.24+2*(1-v);for(let M=0;M<=36;M++){let I=ou*(M/36+v*.19),R=x.tx+S*Er(I),A=-x.ts+S*cs(I),D=ye(R,-A)+.13;M%9>0&&n(_,E,C,R,D,A,.12,.66+.24*Er(v*35),s),_=R,E=D,C=A}}function u(x,v){let g=25*(1-(1-v)**2),f=1-v*v,b,T,m;for(let y=0;y<=88;y++){let _=ou*y/88,E=x.ox+g*Er(_),C=-x.os+g*cs(_),S=ye(E,-C)+.43+.21*cs(23*_+v*39)+.12*Er(33*_-v*27);y&&(n(b,T,m,E,S,C,.44,f,a),n(b,T+.18,m,E,S+.18,C,1.79,f*.21,l)),b=E,T=S,m=C}}function h(x,v,g){let f=Math.floor(v*21)+x.i*107;for(let b=0;b<3;b++){let T,m,y;for(let _=0;_<=10;_++){let E=f*19+_*9+b*8,C=1.37+.21*cs(E*5.54),S=_/10*2.74+b*ou/3+f,M=x.x+Er(S)*C,I=-x.s+cs(S)*C*1.46,R=x.y+1.27+.69*Er(E*4.31);_&&n(T,m,y,M,R,I,.116,g,b===2?l:a),T=M,m=R,y=I}}}function p(){e.visible=!1,e.count=0,r()}function d(x,v,g){e.count=0;for(let f of x.list){if(f.jam>0&&!f.out&&!f.reboot&&h(f,x.t,zv(1,f.jam*4)),!f.used)continue;let b=x.t-f.useT;b>=0&&b<.8&&(f.used===1&&e.count<10&&c(f,De(b/.8,0,1)),f.used===2&&b<.6&&u(f,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return p(),{update:d,reset:p}}var{sin:Ra,cos:lf,max:l0,min:Gv,exp:Hv}=Math;function Wv(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+l0(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*Ra(c),.55*lf(c)-.36+l,a+(o===12?Ra(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,h]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),h)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*Ra(a*.92);e.push(...l,0,-.06*s,0,...c);for(let h=0;h<3;h++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new Qe;return r.setAttribute("position",new Xe(e,3)),r.setAttribute("color",new Xe(t,3)),r.computeVertexNormals(),r}function c0(i){let e=new ct({vertexColors:!0,side:ft,metalness:.65,roughness:.38}),t=[1,2,10,14].map((p,d)=>{let x=new rn(Wv(d),e,p*6);x.instanceMatrix.setUsage(Et),x.frustumCulled=!1,x.visible=!1,x.castShadow=d<2,i.add(x);let v=Array.from({length:x.count},()=>({life:0,axis:new W,quat:new kt,color:new ke}));return{mesh:x,pool:v,count:p,kind:d}}),n=new kt,r=new W(0,1,0),s=new W,o=new W,a=new yt,l=0;function c(){l=0;for(let{mesh:p,pool:d}of t){p.visible=!1,p.count=0;for(let x of d)x.life=0}}function u(p,d,x,v,g,f,b){let T=b|0,m=0,y=()=>((T=Math.imul(T,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,E=y()*6.28;for(let{kind:C,count:S,pool:M}of t)for(let I=0;I<S;I++){let R=M[_*S+I],A=C<2,D=E+m++*2.4+y()*.35,N=(A?7+4*y():6+17*y())*g;R.x=p+lf(D)*.82*g,R.z=x+Ra(D)*.82*g,R.y=d+y()*.57,R.dx=N*lf(D),R.dz=N*Ra(D)-v*(A?.58:.2+.57*y()),R.dy=(A?7.5+y()*5:1.6+y()*17)*g,R.span=g*(C===0?1:C===1?.79+.38*y():C===2?.24+.28*y():.072+.17*y()),R.drag=A?.49:.87+y()*.68,R.spin=A?6+y()*6:10+24*y(),R.quat.setFromAxisAngle(r,D),R.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),R.age=0,R.life=(A?5:3)+y()*1.2,R.rest=!1,R.color.setHex(C===0?6511958:m%3===0?f:[3552313,6445651,10065554,2498332][I%4])}}function h(p){for(let{kind:d,mesh:x,pool:v}of t){let g=0;for(let f of v){if(!f.life||(f.age+=p)>=f.life)continue;if(!f.rest&&p>0){let T=Hv(-f.drag*p),m=(1-T)/f.drag;f.x+=f.dx*m,f.z+=f.dz*m,f.y+=f.dy*m-4.905*p*p,f.dx*=T,f.dz*=T,f.dy=f.dy*T-9.81*p,f.quat.premultiply(n.setFromAxisAngle(f.axis,f.spin*p));let y=ye(f.x,-f.z);if(f.y<y+.61*f.span){s.set(ye(f.x-.5,-f.z)-ye(f.x+.5,-f.z),1,ye(f.x,-f.z+.5)-ye(f.x,-f.z-.5)).normalize(),o.copy(r).applyQuaternion(f.quat);let _=s.dot(o),E=d===1?.205:d===0?.049:.069,C=y+f.span*(E+.38*Math.sqrt(l0(0,1-_*_)));if(f.y<=C){f.y=C;let S=f.dx*s.x+f.dy*s.y+f.dz*s.z;S<0&&(f.dx=(f.dx-1.39*S*s.x)*.56,f.dz=(f.dz-1.39*S*s.z)*.56,f.dy=(f.dy-1.39*S*s.y)*.65,f.spin*=-.52,S>-1.55&&(_<0&&o.negate(),f.quat.premultiply(n.setFromUnitVectors(o,s)),f.y=y+f.span*E,f.rest=!0))}}}let b=f.span*Gv(1,3*(f.life-f.age));a.position.set(f.x,f.y,f.z),a.scale.setScalar(b),a.quaternion.copy(f.quat),a.updateMatrix(),x.setMatrixAt(g,a.matrix),x.setColorAt(g++,f.color)}x.count=g,x.visible=g>0,g&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:h,reset:c}}var{sin:sr,cos:or,exp:cf,min:Cr,max:Ia,PI:uf}=Math;function Xv(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,h=Math.floor(c/512)*o/512,p=u|0,d=h|0,x=(p+1)%o,v=(d+1)%o;u-=p,h-=d,u=u*u*(3-2*u),h=h*h*(3-2*h),e[c]+=a*((1-h)*((1-u)*l[o*d+p]+u*l[o*d+x])+h*((1-u)*l[o*v+p]+u*l[o*v+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=Cr(255,e[o]*255),t[4*o+1]=Cr(255,Ia(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=Cr(255,Ia(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=Cr(255,Ia(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new Vn(t,512,512);return s.wrapS=s.wrapT=wn,s.generateMipmaps=!0,s.magFilter=Wt,s.minFilter=un,s.needsUpdate=!0,s}function qv(i){let t=new jn().copy(new Lt(2,2)),n=new nn(new Float32Array(640*4),4).setUsage(Et),r=new nn(new Float32Array(640*4),4).setUsage(Et);t.setAttribute("place",n),t.setAttribute("state",r);let s=new pt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new $e(t,s),position:n,data:r,capacity:640}}function Yv(){let e=new jn().copy(new Lt(1,1)),t=new nn(new Float32Array(1500*4),4).setUsage(Et),n=new nn(new Float32Array(1500*4),4).setUsage(Et);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new pt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Ln,vertexShader:`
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
   }`});return{mesh:new $e(e,s),capacity:1500,start:t,velocity:n,clock:r}}function u0(i){let e=Xv(),t=qv(e),n=Yv(),r=t.mesh,s=n.mesh,o=c0(i),a=new rn(new Lt(1,1).rotateX(-uf/2),new pt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(t.capacity),h=c(16),p=[],d=new ke,x=new ot,v=0,g=0,f=0,b=0,T=0,m=!1,y=0;function _(){o.reset(),v=g=f=b=T=y=0,m=!1;for(let S of[u,h])for(let M of S)M.life=0;for(let S of l)S.visible=!1}_();function E(S,M,I,R=0,A="wreck",D=1,N=6645609){let z=-I,J=A==="wreck",K=J||A==="drum",ue=A==="sand",fe=A==="crash",Q=J?1:K?.66:fe?.51:.21,q=D*93211+S*91+I*357|0,j=()=>((q=Math.imul(q,1664525)+1013904223|0)>>>0)/4294967296,he=Cr(72,Ia(0,R));function le(Z,Y,ce,ee,oe,xe,re,O,Ie,Te=0,Ce=0){let we=u[Ie===4?480+T++%160:g++%480];we.x=Z,we.y=Y,we.z=ce,we.dx=ee,we.dy=oe,we.dz=xe,we.r=re,we.life=O,we.jet=Ce,we.heat=Ie,we.t=v+Te,we.seed=j()}if(A==="smoke"){for(let Z=0;Z<16;Z++){let Y=Z*2.4,ce=Z<5?.32:1.53,ee=Z<8?0:(Z-7)*.155;le(S+or(Y)*ce,M+j()*1.52,z+sr(Y)*ce,or(Y)*5.3,.26+j()*.44,sr(Y)*4,2.25+j()*.83,4-ee,4,ee)}return}if(K){let Z=ye(S,I),Y=h[b++%h.length];Y.x=S,Y.y=Z+.047,Y.z=z,Y.t=v,Y.life=10,Y.size=Q*13,Y.dx=ye(S+.5,I)-ye(S-.5,I),Y.dz=ye(S,I-.5)-ye(S,I+.5),o.burst(S,M,z,he,Q,N,D);for(let ce=0;ce<17;ce++){let ee=ce*2*uf/17,oe=Q*(18+j()*13);le(S,Z+.3,z,or(ee)*oe,j()*1.69,sr(ee)*oe,1.62+j()*1.59,1.24+j()*.74,-1)}for(let ce=0;ce<19;ce++){let ee=ce*2.4,oe=ce>6,xe=Q*(oe?.68:.28),re=2.2+j()*5,O=(oe?6:2)+j()*4;le(S+or(ee)*xe,M+j()*.37,z+sr(ee)*xe,or(ee)*O*Q,re,sr(ee)*O*Q-he*.26,Q*(1.83+1.36*j()),3.2+j()*1.84,(oe?.99:1.51)+j()*.54-.084*re,j()*.131)}for(let ce=0;ce<(J?9:5);ce++){let ee=ce*2.4,oe=Q*(13+j()*16),xe=7+j()*15;for(let re=0;re<9;re++){let O=.5+re*.069,Ie=oe*O;le(S,M,z,or(ee)*Ie,xe*O,sr(ee)*Ie-he*.32,Q*(1.12-.085*re+j()*.19),.81+j()*.96,.18+j()*.63,.018+j()*.016,1)}}for(let ce=0;ce<13;ce++){let ee=ce*2.4;le(S+or(ee)*Q,Z+.27,z+sr(ee)*Q,or(ee)*3,1.97+j()*2,sr(ee)*3-1,Q*(.87+.77*j()),2.2,.88+.49*j(),.125*ce)}le(S,M,z,0,1,-he*.28,8.9*Q,.36,3)}else{for(let Z=0;Z<(fe?4:2);Z++)le(S,M,z,(j()-.5)*6,1+j()*2,(j()-.5)*6-he*.28,Q*(1.9+j()),.38+j()*.34,ue?-.1:fe?.43:.19);ue||le(S,M,z,0,0,-he*.54,fe?1.6:.77,.104,3)}for(let Z=0;Z<(K?176:fe?40:ue?0:10);Z++){let Y=j()*2*uf,ce=(K?9:3)+j()*(K?29:13),ee=f++%n.capacity;n.start.setXYZW(ee,S,M,z,v);let oe=K&&Z%4===0;n.velocity.setXYZW(ee,or(Y)*ce*(oe?.31:1),(j()-.13)*(oe?10:K?24:10),(sr(Y)*ce-he*.44)*(oe?.31:1),oe?1.5+j()*1.4:(K?.37:.14)+j()*(K?.93:.27)),m=!0,y=Ia(y,v+(K?2.91:.42))}}function C(S,M){v+=S,n.clock.value=v;let I=M.position;p.length=0;for(let A of u){let D=v-A.t;if(!A.life||D<0||D>=A.life)continue;let N=(1-cf(-3.6*D))*.278;A.px=A.x+A.dx*N+D*D*(A.heat===4?.047:.42),A.pz=A.z+A.dz*N,A.py=A.y+A.dy*(A.heat<0||A.jet?N:D*.71+.29*N),A.jet&&(A.py+=.51*D-.24*D*D),A.distance=(I.x-A.px)**2+(I.y-A.py)**2+(I.z-A.pz)**2,p.push(A)}p.sort((A,D)=>D.distance-A.distance);let R=0;for(let A of p){let D=v-A.t,N=D/A.life,z=A.heat===3,J=A.r*(z?.82+N:.21+.66*(1-cf(-12*D))+.54*N),K=z?(1-N)**2:A.heat===4?.86*(1-N**6):.96*(1-N*N)*(A.heat<0?.79:1),ue=A.heat>=3||A.heat<0?A.heat:A.heat*(1-Cr(1,D*(A.jet?1.71:.827)))**1.15;t.position.setXYZW(R,A.px,A.py,A.pz,J),t.data.setXYZW(R++,ue,D,A.seed,K)}r.geometry.instanceCount=R,r.visible=R>0,R&&(t.position.needsUpdate=t.data.needsUpdate=!0),m&&(s.geometry.instanceCount=Cr(n.capacity,f),n.velocity.needsUpdate=n.start.needsUpdate=!0,m=!1),s.visible=v<y,R=0,o.update(S);for(let A of h){let D=v-A.t;if(!A.life||D>=A.life)continue;let N=A.size;x.set(N,0,0,A.x,N*A.dx,1,N*A.dz,A.y,0,0,N,A.z,0,0,0,1),a.setMatrixAt(R,x),a.setColorAt(R++,d.setRGB(cf(-D*3.4),Cr(1,A.life-D),0))}a.count=R,a.visible=R>0,R&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:E,update:C}}var yn=W,Da=1/120,bo=2567477,ni=1053206,Mo=1841945,au=12039341,us=5264481,Fi=16737552,hf=16772038,Zv=332580,d0=[];function pf(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new ke(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new tt(a,3)),d0.push(s)}function Vt(i,e,t,n,r,s,o){pf(new Xt(1,12,8).scale(r,s,o),i,e,t,n)}function Ni(i,e,t,n,r,s,o,a=0){pf(new tn(r,s,o).rotateZ(a),i,e,t,n)}function jt(i,e,t,n,r,s=1,o=1){pf(new Ri(t,n,r,12).scale(s,1,o),i,0,e,0)}function So(){return xo(d0.splice(0))}function Jv(){jt(bo,.05,.221,.162,.48,1,.755),Vt(bo,0,.211,0,.223,.139,.158),Vt(ni,0,-.185,0,.192,.146,.139),jt(Mo,-.11,.187,.194,.088,1,.78),jt(us,.276,.186,.219,.083,1,.75),jt(ni,.343,.116,.154,.105,1,.94),Ni(Mo,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Ni(us,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Vt(Fi,.202*o,.256,.006,.114,.101,.127),Vt(ni,.208*o,.231,.012,.114,.085,.128),Ni(Fi,o*.105,.1,-.147,.056,.41,.031,-o*.257),Ni(Fi,o*.102,.117,.151,.053,.396,.036,-o*.275),Ni(au,o*.106,.067,-.17,.072,.055,.014),Ni(au,o*.145,.26,.168,.044,.038,.011),Ni(ni,o*.169,-.131,0,.065,.12,.158);Ni(au,0,-.107,-.145,.083,.075,.025);let i=So();Vt(hf,0,.005,0,.156,.173,.17),Vt(ni,0,-.112,0,.131,.056,.148),Vt(Fi,0,-.081,-.046,.156,.07,.167),Vt(Zv,0,.012,-.066,.164,.088,.147),Vt(4093333,0,.048,-.109,.138,.018,.101),Vt(ni,0,.064,-.056,.171,.028,.163),Ni(ni,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Vt(ni,o*.151,.008,-.035,.025,.044,.041),Vt(au,o*.164,.008,-.035,.018,.025,.023),Vt(Fi,o*.069,.011,.071,.043,.16,.094);let e=So();jt(bo,0,.093,.074,.304),jt(Fi,.082,.099,.096,.095),jt(hf,.02,.089,.087,.021),Vt(Mo,0,-.15,0,.087,.086,.085);let t=So();jt(bo,0,.081,.058,.294),jt(us,.038,.086,.076,.149),jt(Fi,-.063,.076,.073,.038),jt(ni,-.105,.069,.071,.05),Vt(ni,0,-.196,0,.071,.096,.067),Vt(Fi,0,-.178,.036,.063,.066,.036),Vt(ni,0,-.197,-.053,.05,.049,.039);let n=So();jt(bo,0,.119,.092,.43,1,1.055),jt(us,.038,.12,.109,.143),jt(Fi,-.063,.108,.105,.031),Vt(Mo,0,-.206,0,.1,.108,.106),Vt(us,0,-.203,-.067,.096,.107,.065);let r=So();jt(bo,0,.093,.065,.42),jt(Mo,-.061,.096,.071,.302),jt(hf,.081,.101,.099,.029),jt(Fi,.042,.099,.098,.035);for(let o of[-.02,-.092])jt(us,o,.092,.088,.023);Vt(Mo,0,-.215,-.053,.087,.082,.155),Ni(ni,0,-.265,-.053,.157,.046,.284),Vt(us,0,-.211,-.152,.082,.054,.069);let s=So();return[i,e,t,n,r,s,t,n,r,s]}var lr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],p0=[];function Xn(i,e,t,n=t){p0.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)Xn(i,e,new yn(...lr[i]).distanceTo(new yn(...lr[e])));for(let i=0;i<2;i++){Xn(i,4,.312,.325),Xn(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new yn(s,o,a).setLength(l).add(new yn(...lr[r]));Xn(r,lr.length,l),lr.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),Xn(i,t+1,.235,.586),Xn(i+2,t+3,.33,.849),Xn(1-i,t,.398,.751),Xn(i,t+2,.537,.918),Xn(3-i,t+2,.36,.687),Xn(4,t+1,.219,2),Xn(4,t,.218,2)}Xn(7,11,.211,1.19);Xn(8,12,.196,1.91);var $v=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],lu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],fn=new yn,wo=new yn,To=new yn;function Kv(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];fn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(fn),r.y-=18.8*Da*Da}for(let n=0;n<6;n++){for(let[r,s,o,a]of p0){let l=e[r],c=e[s],u=fn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let h=(De(u,o,a)/u-1)/(lu[r]+lu[s]);l.addScaledVector(fn,h*lu[r]),c.addScaledVector(fn,-h*lu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=ye(o,a),c=l+$v[r]-s.y;if(c<=0)continue;To.set(l-ye(o+.08,a),.08,l-ye(o,a-.08)).normalize(),fn.subVectors(s,t[r]);let u=Math.min(0,fn.dot(To));s.addScaledVector(To,Math.min(c,.24)*To.y),fn.addScaledVector(To,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(fn).addScaledVector(To,u*.24)}}}var Pa=new yn,ar=new yn,cu=new yn,ff=new yn,df=new yn,h0=new ot;function f0(i){let{p:e,group:t}=i,n=t.children;ff.lerpVectors(e[0],e[1],.5),df.lerpVectors(e[2],e[3],.5),Pa.subVectors(e[1],e[0]).normalize(),ar.subVectors(ff,df).normalize(),cu.crossVectors(Pa,ar).normalize(),Pa.crossVectors(ar,cu).normalize(),n[0].position.lerpVectors(ff,df,.542),n[0].quaternion.setFromRotationMatrix(h0.makeBasis(Pa,ar,cu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){ar.subVectors(e[o],e[a]).normalize(),wo.crossVectors(ar,cu),wo.lengthSq()<.01&&wo.crossVectors(ar,Pa),wo.normalize(),fn.crossVectors(wo,ar),n[s].quaternion.setFromRotationMatrix(h0.makeBasis(wo,ar,fn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function m0(i){let e,t=[];function n(){e??=Jv();let a=new wt;a.name="Rally driver";let l=new ct({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new $e(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:lr.map(()=>new yn),old:lr.map(()=>new yn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,h,p,d){let x=t.find(b=>!b.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((b,T)=>b.age>T.age?b:T)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(d??16777215).lerp(new ke(16777215),.81);let v=p&1?1:-1,g=new yn((p&4?-1:1)*(5.8+p%11*.127),v*2.9,-v*4.71),f=new yn(v*9.4+De(h,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<lr.length;b++){let T=x.p[b].fromArray(lr[b]);fn.crossVectors(g,T).add(f),(b===6||b===10)&&(fn.y+=3,fn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(fn.y-=1.33,fn.z+=b===8?-2:2),T.x+=a+v*.426,T.y+=l+1.65,T.z-=c,x.old[b].copy(T).addScaledVector(fn,-Da)}f0(x)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=De((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=Da;)Kv(l),l.acc-=Da;f0(l)}}}return{launch:s,update:o,reset:r}}function g0(i){let e=u0(i),t=m0(i),n=a0(i),r=new $r(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new kt,u=new W;function h(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function p(f,b,T,m,y){let _=y/(1+.05*m);_>r.intensity&&(r.position.set(f,b,-T),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+m*.06))}function d(f,b,T,m){for(s=f,r.intensity*=Math.exp(-m*6),l*=Math.exp(-m*6.5);a<f.spent.length;a++){let y=Un[f.spent[a]],_=Math.hypot(y.x-b.x,y.s-b.s);if(_>112)continue;let E=ye(y.x,y.s)+.74;e.burst(y.x,E,y.s,0,"drum",y.id+207,14498067),p(y.x,E+1.1,y.s,_,224)}for(let y of f.list){let _=o[y.i]??={round:0,wreck:0,hit:0},E=T[y.i],C=Math.hypot(y.x-b.x,y.s-b.s),S=Dp[f.series||0][y.model].color;if(y.det&&(_.det||0)<y.det&&Math.hypot(y.tx-b.x,y.ts-b.s)<115&&(e.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),p(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-b.x,y.ts-b.s),346)),_.det=y.det,y.fogT>=0&&y.fogT!==_.fog&&C<110&&f.t-y.fogT<4&&e.burst(y.fx,ye(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),_.fog=y.fogT,_.round<y.round&&C<100){let M=y.target>=0?f.list[y.target]:null;if(M){let I=M.x+Math.sin(y.round*14)*.56,R=M.s-1.82;e.burst(I,M.y+1.07+.23*Math.sin(y.round*2),R,M.v,"hit",y.round,S)}else if(y.target===-1){let I=y.x+y.dx,R=y.s+y.beam,A=ye(I,R);y.y+1.91+y.dy<A+.25&&e.burst(I,A+.08,R,0,"sand",y.round,S)}C<18&&p(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,C,7)}if(_.wreck<y.wreck&&C<160&&(y.reboot||y.out)){let M=113*y.i+244*y.wreck+Math.round(y.s*3);E.update(y,0);let I=M&1?1:-1;_.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:I,base:E.group.quaternion.clone()},e.burst(y.x,y.y+1,y.s,y.launchV,"wreck",M,S),t.launch(y.x,y.y,y.s,y.launchV,y.launchX,M,S),p(y.x,y.y+1.85,y.s,C,462)}else y.hit>_.hit+.22&&C<80&&!y.out&&!y.reboot&&y.event!==3&&e.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(f.t*16),S);_.hit=y.hit,_.wreck=y.wreck,_.round=y.round,!y.out&&!y.reboot&&(_.toss=null)}}function x(f,b,T){let m=o[f.i].toss;if(!m||m.age>=3.5)return!1;let y=m.age=Math.min(3.5,m.age+T),_=(1-Math.exp(-y*1.78))*.39,E=m.x+_*(m.vx-9*m.sign),C=m.s+_*m.v,S=ye(E,C),M=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,I=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),R=S+Math.max(0,m.y-S)*(1-De(y*2,0,1))+M+.92+.27*Math.abs(Math.sin(I));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-m.sign*_*2,m.sign*I,"YXZ")),b.group.quaternion.copy(m.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(E,R,-C).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(E,S+.06,-C),b.shade.material.opacity=.63/(1+M),y>=1.16&&!m.contact&&(m.contact=!0,e.burst(E,S+.42,C,0,"crash",f.i,7957847)),m.cx=E,m.cy=R,m.cs=C,!0}function v(f,b,T){let m=o[f.i]?.toss;if(!m)return!1;let y=m.age,_=De(y*1.6,0,1),E=m.cx+m.sign*(6.5+_*8.5),C=m.cs-12.8+_*17+Math.min(y,1.9)*2.6;return b.position.set(E,Math.max(ye(E,C)+1.4,m.cy+3.4),-C),T.set(m.cx+m.sign*Math.min(y*5,3.5),m.cy+.94,-m.cs-1.4),!0}function g(f,b){n.update(s,f,b),e.update(f,b),t.update(f)}return{reset:h,step:d,tumble:x,follow:v,update:g,get shake(){return l}}}function Qv(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new br(e.map(s=>new Fe(...s)),32),n=new pt({uniforms:i,vertexShader:`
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
   }`}),r=new rn(t,n,48);return r.castShadow=!0,r}function jv(i){let e=new jn().copy(new Lt(1,1)),t=1392;e.setAttribute("source",new nn(new Float32Array(t*4),4)),e.setAttribute("kind",new nn(new Float32Array(t),1));let n=new pt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new $e(e,n);return r.renderOrder=3,r}function ey(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,h=l|0,p=u+1&c-1,d=h+1&c-1,x=a-u,v=l-h;return x*=x*(3-2*x),v*=v*(3-2*v),(n[h*t+u]*(1-x)+n[h*t+p]*x)*(1-v)+(n[d*t+u]*(1-x)+n[d*t+p]*x)*v}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Vn(r,t,t);return o.wrapS=o.wrapT=wn,o.generateMipmaps=!0,o.magFilter=Wt,o.minFilter=un,o.needsUpdate=!0,o}function ty(i){let e=new pt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new rn(new Lt(4,4).rotateX(-Math.PI/2),e,48)}function x0(i){let e={clock:{value:0},noiseMap:{value:ey()}},t=Qv(e),n=jv(e),r=ty(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let h=0;h<u;h++){let p=l+(h===2?-.82:h===1?.91:0),d=gt(p)+c*(Ot(p)+.5+(h===1?.37:h===2?.72:0)),x=ye(d,p),v=3.85*Math.sin(d*17.3+p*.8),g=new ot().makeRotationY(v).setPosition(d,x,-p),f=ye(d+.5,p)-ye(d-.5,p),b=ye(d,p-.5)-ye(d,p+.5),T=new ot().set(1,0,0,d,f,1,b,x+.055,0,0,1,-p,0,0,0,1);s.push({x:d,y:x,s:p,seed:v,drum:g,spill:T})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<hn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=hn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let h=0,p=0,{source:d,kind:x}=n.geometry.attributes;for(let v of s){let{x:g,y:f,s:b,seed:T,drum:m,spill:y}=v;if(!(b<c.s-46)){if(b>c.s+168)break;t.setMatrixAt(h,m),r.setMatrixAt(h,y),h++;for(let _=-12;_<=16;_++)d.setXYZW(p,g,f+.99,-b,T),x.setX(p++,_)}}t.count=r.count=h,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=p,d.needsUpdate=x.needsUpdate=!0}}var{sin:ur,cos:Rr,PI:ri,abs:ny,max:NM,min:v0}=Math,ii={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},iy={4:ii.nitro,5:ii.repair,6:ii.shield,7:ii.fury,11:ii.bomb,12:ii.emp,13:ii.smoke},_n=1712163,ry=2301983,sy=3222569,cr=9407875,hs=4999235,La=8799273,uu=16759316;function hu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new sn(n);return r.colorSpace=Mt,r.anisotropy=4,r}function oy(){let i=hu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,ri*2),e.fill())}});return i.wrapS=i.wrapT=wn,new ct({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function ay(i,e){let t=Ut(),{box:n,bar:r,put:s}=t;function o(h,p,d,x){n(_n,h,p,d,x,.22,.046);for(let v=0;v<5;v++)n(uu,h+x*(v-2)*.188,p,d+.027,x*.091,.236,.013,0,0,-.48)}function a(h,p,d,x,v,g,f=0,b=0){s(new mt(x,v,6,24),g,h,p,d,f,b)}if(i==="tires"){for(let h=0;h<3;h++){let p=h===2?.07:h===0?-.52:.53,d=h===2?.83:.23,x=h===2?.04:-.11,v=h===2?.57:ri*.5;a(p,d,x,.374,.156,ry,v);for(let g=0;g<20;g++){let f=2*ri*g/20,b=Rr(f)*.52,T=ur(f)*.52,m=new kt().setFromEuler(new xn(v,0,f));s(new tn(.057,.111,.225),sy,p+b,d+T*Rr(v),x+T*ur(v),m)}a(p,d-.102*ur(v),x+.102*Rr(v),.295,.019,hs,v)}o(0,.29,.473,1.86);for(let h of[-1,1])n(La,.76*h,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let h=0;h<2;h++){let p=h===0?-.48:.46,d=h===0?-.17:.09,x=h===0?1.23:1.07;r(h===0?12334876:13976593,.419,[p,0,d],[p,x,d],24);for(let v of[.04,x*.31,x*.68,x-.02])a(p,v,d,.42,.023,hs,ri*.5);r(16768925,.422,[p,x*.38,d],[p,x*.61,d],24),r(_n,.083,[p+.21,x,d],[p+.21,x+.036,d],10),n(_n,p,.49*x,d+.428,.212,.212,.02,0,0,ri*.25),n(uu,p,.49*x,d+.442,.162,.162,.015,0,0,ri*.25),n(_n,p,.51*x,d+.455,.042,.11,.012),n(_n,p,.423*x,d+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?La:hs,p+.36*ur(v*.21),x*.21+.024*v,d+.415*Rr(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(La,0,.46,0,1.48,.71,1.02,.04,0,.03),n(_n,0,.19,.04,1.78,.23,1.13),n(hs,0,.77,0,1.61,.18,1.12);for(let h of[-1,1]){n(_n,.52*h,.92,0,.56,.29,1.11,0,0,-.34*h);for(let p=0;p<4;p++){let d=p*.25-.39;r(cr,.074,[.57*h,1.03,d],[.96*h,.69,d],8),r(hs,.077,[.96*h,.69,d],[.92*h,.41,d],8),r(_n,.053,[.34*h,.78,d],[.34*h,1.18,d],8),r(La,.109,[.34*h,1.18,d],[.34*h,1.21,d],8)}for(let p=0;p<6;p++)n(p%2?cr:_n,.52*h,.75+p*.045,.578,.49,.027,.14,0,0,-.34*h)}for(let[h,p,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[h,p,.51],[h,p,.646],16),a(h,p,.655,d-.021,.018,cr),r(cr,d*.32,[h,p,.66],[h,p,.705],8);r(La,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(hs,0,2,0,.08,4.28,.083),n(_n,0,.27,0,.18,.61,.18),n(uu,0,.55,0,.19,.102,.19),n(cr,0,4.17,0,1.23,.045,.075);else{let h=ii[i],p=i==="smoke"||i==="emp"||i==="bomb";if(n(_n,0,.54,0,1.48,.94,1.11),p){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(cr,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let x=0;x<3;x++)n(h,.66*d,.429+x*.093,.627,.134,.05,.025,0,0,d*.25);for(let x of[.253,.848])n(h,0,x,.614*d,1.068,.039,.026)}r(_n,.04,[-.37,1.237,0],[.37,1.237,0])}n(h,0,.58,0,1.55,.71,1.165),n(hs,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(_n,0,.55,.586*d,.94,.538,.042),n(_n,.767*d,.548,0,.09,.56,.68);for(let x of[-1,1])n(_n,.65*d,.556,.5*x,.242,1.11,.24),n(cr,.65*d,.873,.607*x,.146,.21,.054),r(cr,.039,[d*.637,.238,.6*x],[d*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(cr,.627*d,1.15,x*.17,.165,.068,.112);n(_n,0,.545+.484*d,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let h=0;h<c.count;h++)u[2*h]=c.getX(h)+c.getZ(h)*.43,u[2*h+1]=c.getY(h)+c.getZ(h)*.69;return l.setAttribute("uv",new tt(u,2)),l}function ly(i){let e="#"+(ii[i]??uu).toString(16).padStart(6,"0");return hu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*ri),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*ri),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?ri:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*ri),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function cy(i,e,t,n=!1){let r=new rn(e,t,64);return r.instanceMatrix.setUsage(Et),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function uy(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new Qe;o.setAttribute("position",new tt(t,3)),o.setAttribute("color",new tt(n,3));let a=new na(o,new qs({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Ln}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,h)=>{c!==l&&(l=c,r.length=0,s.clear());for(let d of c.list){let x=s.get(d.i)||[0,0],v=d.flash||0,g=d.hit||0;if(!c.test&&ny(d.s-u.s)<70&&(v>x[0]+.15||g>x[1]+.08)){let f=v>x[0]&&iy[d.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let T=b%2?1:-1,m=Math.random;r.push({x:d.x+T*.92,y:d.y+.47+m()*.8,z:-d.s-.53,dx:T*(1+m()*10)+d.vx,dy:1+m()*9,dz:-d.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new ke(b%4?f:16776416)})}}s.set(d.i,[v,g])}let p=0;for(let d=0;d<r.length;d++){let x=r[d];if(x.life-=h,x.dy-=h*20,x.life<=0)continue;r[p]=x;let v=.006+.009*v0(1,x.life*5);x.x+=x.dx*h,x.y+=x.dy*h,x.z+=x.dz*h;let g=v0(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*v,x.y-x.dy*v,x.z-x.dz*v],p*6),n.set([x.c.r*g*3,x.c.g*g*3,x.c.b*g*3,x.c.r*g*.1,x.c.g*g*.1,x.c.b*g*.1],p*6),p++}r.length=p,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function y0(i){let e={},t={},n=[],r=oy(),s=new Lt(1,1),o=(f,b,T=!1)=>{let m=cy(i,f,b,T);return n.push(m),m};for(let f of["tires","barrel","wreck","jump",...Object.keys(ii)])e[f]=o(ay(f,r),r,!0);for(let f of["jump","danger",...Object.keys(ii)])t[f]=o(s,new At({map:ly(f),alphaTest:.37,side:ft}));let a=hu((f,b)=>{let T=f.createLinearGradient(0,0,b,0);for(let[y,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(y,"rgba(255,255,255,"+_+")");f.fillStyle=T,f.fillRect(0,0,b,b),f.globalCompositeOperation="destination-in";let m=f.createLinearGradient(0,0,0,b);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),f.fillStyle=m,f.fillRect(0,0,b,b)}),l=hu((f,b)=>{let T=f.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),f.fillStyle=T,f.fillRect(0,0,b,b)});function c(f,b){return o(s,new At({map:f,transparent:!0,opacity:b,blending:Ln,depthWrite:!1}))}let u=c(l,.85),h=c(a,.91),p=o(s,new At({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new yt,x=new ke,v=uy(i);function g(f,b,T,m,y,_=1,E=1,C=0,S=0,M){d.position.set(b,T,m),d.rotation.set(C,y,S,"YXZ"),d.scale.set(_,E,1),d.updateMatrix(),M!==void 0&&f.setColorAt(f.count,x.setHex(M)),f.setMatrixAt(f.count++,d.matrix)}return(f,b,T)=>{for(let m of n)m.count=0;if(v(f,b,T),!f.test){for(let m=b.cursor||0;m<Un.length;m++){let{x:y,s:_,kind:E}=Un[m],C=_-b.s;if(C>196)break;if(C<0||E==="barrel"&&f.spent.includes(m))continue;let S=ye(y,_),M=-Math.atan(xi(_)),I=ii[E],R=-_,A=Rr(M),D=ur(M),N=Math.atan(ye(y-D*.5,_+A*.5)-ye(y+D*.5,_-A*.5)),z=Math.atan(ye(y+A*.5,_+D*.5)-ye(y-A*.5,_-D*.5));g(e[E],y,S,R,M,1,1,N,z),g(p,y,S+.048,R,M,3.65,2.72,-ri*.5+N,z);let J=Math.atan2(b.x-y,C+9),K=De((C-30)/95,0,1),ue=De(C/9,.035,1);if(I){let fe=1+.09*ur(f.t*6.3+m),Q=2.61+K*1.16,q=(1.44+K*1.5)*ue;g(h,y,S+1.05+3.6*ue,R,J,1.62*fe*ue,7.2*ue,0,0,I),g(u,y,S+Q,R,J,q*2.9*fe,q*2.9*fe,0,0,I),g(t[E],y+.15*ur(J),S+Q,R+.15*Rr(J),J,q,q),g(u,y,S+.075,R,M,4.5,4,-ri*.5+N,z,I),g(t[E],y+.654*ur(M),S+.547,R+.654*Rr(M),M,.522,.522)}else{let fe=(.92+1.32*K)*ue;g(t.danger,y,S+1.98+K*.78,R,J,fe,fe)}}for(let[m,,y]of mi){let _=m-y*.57;if(!(_<b.s-12||_>b.s+212))for(let E of[-1,1]){let C=gt(_)+E*(Ot(_)+.38),S=ye(C,_),M=-Math.atan(xi(_-27))-.18*E;g(e.jump,C,S,-_,M),g(t.jump,C+.068*ur(M),S+2.82,-_+.068*Rr(M),M,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}var{min:hy,max:Co,abs:qn,sin:zt,cos:bi,PI:du}=Math,si=i=>(i=De(i,0,1),i*i*(3-2*i)),Ao=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function fy(){let e=Ao(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,h=si(o-c),p=si(a-u),d=l-1,x=c&d,v=c+1&d,g=(u&d)*32,f=(u+1&d)*32;return(n[g+x]*(1-h)+n[g+v]*h)*(1-p)+(n[f+x]*(1-h)+n[f+v]*h)*p}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),h=r(a,o,32),p=(o*22+a*4)*du*2/512+c*14+u*1.3+h*.62,d=(o*19+a*7)*du*2/512+c*11+u*2.2,x=p+.31*bi(p)+.33*zt(d-p);t[l]=e()*255,t[l+1]=De(125+zt(x)*83+bi(2*x+.7)*25+zt(d)*27,0,255),t[l+2]=(c*.57+u*.31+h*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let h=-4;h<=4;h++)h*h+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+h&511))+3]=h+u>.35*c?234:45+90*e())}let s=new Vn(t,512,512,Tn);return s.wrapT=s.wrapS=wn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Wt,s.minFilter=un,s.needsUpdate=!0,s}var dy=[.963,.963,1.036,.906,.897];function py(i){let e=1.42*zt(.039*i)+.47*zt(.102*i);return[-2.65+e+.84*zt(.061*i),2.65+e-.76*zt(.084*i),-6.02+1.82*zt(.026*i+.9)+.63*zt(.124*i+.21),6.13+1.78*zt(.043*i+2.45)+.74*bi(.112*i),3.6*zt(.031*i+.17)+.56*bi(.106*i)]}function my(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>De(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),h=4*(a*e+(l+1&r)),p=4*((a-1&r)*e+l),d=4*((a+1&r)*e+l);n[c]=s(h,u,1,1.43),n[c+1]=s(d,p,1,1.43),n[c+2]=s(h,u,3,.72),n[c+3]=s(d,p,3,.72)}let o=new Vn(n,e,e,Tn);return o.wrapS=o.wrapT=wn,o.anisotropy=4,o.minFilter=un,o.magFilter=Wt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function gy(i){let e=new ct({roughness:.97,vertexColors:!0}),t={value:0},n=my(i),r=new Jr().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=Ai,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function _0(){let i=[],e=[],t=[],n=new Map;function r(c,u,h,p,d=1){let x=i.length/3,v=n.get(p);return v||(v=new ke(p),n.set(p,v)),i.push(c,u,h),e.push(v.r*d,v.g*d,v.b*d),x}function s(c,u,h,p){t.push(c,u,h,c,h,p)}function o(c,u,h,p,d,x=1,v=1){s(r(...c,d,x),r(...u,d,x),r(...h,d,v),r(...p,d,v))}function a(c,u,h,p,d,x,v){let g=c-p/2,f=c+p/2,b=h-x/2,T=h+x/2,m=u+d;o([g,u,T],[f,u,T],[f,m,T],[g,m,T],v,.77),o([f,u,T],[f,u,b],[f,m,b],[f,m,T],v,.77),o([f,u,b],[g,u,b],[g,m,b],[f,m,b],v,.77),o([g,u,b],[g,u,T],[g,m,T],[g,m,b],v,.77),o([g,m,T],[f,m,T],[f,m,b],[g,m,b],v)}function l(c){let u=new Qe;u.setAttribute("position",new Xe(i,3)),u.setAttribute("color",new Xe(e,3)),u.setIndex(t),u.computeVertexNormals();let h=new $e(u,c);return h.castShadow=h.receiveShadow=!0,h}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,h)=>t.push(c,u,h)}}var Oi=[0];for(let i=1;i<=40;i++)Oi.push(i*.3);for(let i=1;i<=7;i++)Oi.push(12+i*6/7);for(let i=1;i<=72;i++)Oi.push(18+i*1.75);for(let i=1;i<=31;i++)Oi.push(144+i*2.4);for(let i=1;i<=6;i++)Oi.push(218.4+i*3.6);for(let i=1;i<=12;i++)Oi.push(240+8*2**i);Oi.unshift(...Oi.slice(1).reverse().map(i=>-i));function*xy(i,e,t){let n=Oi.length,r=e/2,s=new Qe,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),h=new Float32Array(o*3),p=new Uint16Array(r*(n-1)*6),d=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let f=i+g*2,b=gt(f),T=Ot(f),m=gi(f),y=py(f),_=f<500?46:1e3*Math.round(f/1e3),E=qn(f-_)<2.5&&_<=hn;for(let C=0;C<n;C++){let S=Oi[C],M=qn(S),I=b+S,R=ye(I,f);if(M<T){let N=0;for(let z=0;z<5;z++){let J=qn(qn(S-y[z])-dy[z]);N=Co(N,si(1-J/.48)*(z<2?1:.66))}R-=.019*N*si(T-M)}let A=g*n+C;for(let N=0;N<4;N++)c[A*4+N]=y[N];u[A]=y[4],a[3*A]=I,a[3*A+1]=R,a[3*A+2]=-f,l[2*A]=S,l[2*A+1]=T;let D=.962+(1-si((M-156)/84))*(.052*bi(I*.19+f*.1)+.079*zt(R*.32+I*.04));if(M>16&&M<178&&m<.95){let N=0;for(let z of[7,17,29]){let J=I+z*.786,K=f+z*.618,ue=ye(J,K)-R;N=Co(N,si((ue/z-.411)/.215))}D*=1-.44*N*si((M-16)/12)*si((178-M)/60)}if(E){let N=qn(I-gt(_))-Ot(_)-1.38;D*=1-.64*si(1-Math.hypot(N*.57,(f-_)*.48))}if(h[3*A]=(.887-.076*m)*D,h[3*A+1]=(.484+.226*m)*D,h[3*A+2]=(.219+.328*m)*D,g&&C){let N=A-n-1,z=A-n,J=A-1,K=!1;if(M>13&&M<240){let ue=a[N*3+1]+R,fe=a[z*3+1]+a[J*3+1];if(qn(ue-fe)>.01){let Q=2*ye((I+a[N*3])*.5,f-1);K=qn(ue-Q)>qn(fe-Q)}}K?(p[d++]=N,p[d++]=z,p[d++]=J,p[d++]=z,p[d++]=A,p[d++]=J):(p[d++]=N,p[d++]=z,p[d++]=A,p[d++]=N,p[d++]=A,p[d++]=J)}}}yield,s.setAttribute("position",new tt(a,3)),s.setAttribute("uv",new tt(l,2)),s.setAttribute("color",new tt(h,3)),s.setAttribute("grooves",new tt(c,4)),s.setAttribute("skid",new tt(u,1)),s.setIndex(new tt(p,1)),s.computeVertexNormals();for(let g of[0,r]){let f=i+g*2;for(let b=0;b<n;b++){let T=g*n+b,m=a[T*3],y=ye(m-.65,f)-ye(m+.65,f),_=ye(m,f+.65)-ye(m,f-.65),E=1/Math.hypot(y,1.3,_);s.attributes.normal.setXYZ(T,E*y,E*1.3,E*_)}}let x=s.attributes.normal.array;for(let g=0;g<x.length;g+=3){let f=.69*x[g]+.48*x[g+1]-.54*x[g+2],b=si((.43-f)/.48);h[g]*=1-.42*b,h[g+1]*=1-.43*b,h[g+2]*=1-.21*b}let v=new $e(s,t);return v.receiveShadow=!0,v}function vy(i){let e=new aa({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function yy(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),h=e()*.42;for(let f=0;f<34;f++){let b=a+2*du*(f+.34*e())/34,T=e()**4,m=.93+.078*zt(5*b)+.058*bi(7*b)+e()*.1-.17*T,y=.012*zt(b*3)+.03*e()-.08*T-h*si((.46+zt(b))*.9);l.push([bi(b)*m,zt(b)*m*u,y,.91+.15*e()-.51*T])}let p=.43+.19*e(),d=Ao(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[p-.11,.9,10703669],[p-.05,.8,8404528],[p,.81,11757121],[p+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],v;for(let f=0;f<x.length;f++){let[b,T,m]=x[f],y=[],_=f>=2&&f<=6?d:e;for(let E=0;E<34;E++){let[C,S,M,I]=l[E],R=T*(1+Co(0,b)*(c-.66))*(.96+.08*_())*s,A=r*(b+Co(0,b)**2*M)+.34*(d()-.5);y.push(i.pt(t+C*R,A,n+S*R,m,I*(.84+d()*.32)))}if(f)for(let E=0;E<34;E++){let C=(E+1)%34;i.quad(v[C],v[E],y[E],y[C])}v=y}let g=i.pt(t,r*(.998-h*.2),n,13074515);for(let f=0;f<34;f++)i.tri(v[f],g,v[(f+1)%34])}function b0(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),h;for(let p=0;p<5;p++){let d=l+p*2*du/5,x=s*(.69+e()*.52),v=bi(d)*x,g=zt(d)*x,f=i.pt(t+v,n-.31*s,r+g,o,.39);p||(h=f),i.pt(t+.61*v,n+c*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let p=0;p<5;p++){let d=h+p*2,x=h+(p+1)%5*2;i.quad(x,d,d+1,x+1),i.tri(x+1,d+1,u)}}function _y(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),h=bi(a)*c,p=zt(a)*c,d=o%3?12162891:8943681;i.tri(i.pt(t+h*.16-u,n-.09,r+p*.16,d,.3),i.pt(t+h*.16+u,n-.09,r+p*.16+u,d,.42),i.pt(t+h+.18*l,n+l,r+p,d,1.55))}}var _i=1384744,Eo=16774104,Bi=16733964,fu=6709849;function by(i,e,t){let n=gt(e)+t*(Ot(e)+.3),r=ye(n,e),s=-e,o=(xi(e+16)-xi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,Eo),i.post(n,r+.79,s,.118,.31,.103,Bi),i.post(n,r+.68,s,.111,.11,.105,_i),qn(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,fu);let a=Math.atan(xi(e-16))+.22*t,l=(c,u,h=0)=>[n+c*bi(a)-h*zt(a),r+u,s+c*zt(a)+h*bi(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),Eo),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),_i);for(let c of[-.52,.52]){let u=c+t*.49,h=c+t*.06;i.panel(l(u,1.17,.023),l(h,1.17,.023),l(h-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(h-t*.57,1.71,.023),l(h,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,_i);let a=(u,h)=>{let p=De((u-3.52)*1.42,0,1),d=De((u-1.21)/3,0,1);return[n+t*(h?.85-p*p*.8:.018),r+u,s+.11*zt(4*d+e)*h]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[_i,Eo,_i,Bi,Eo,Bi,Bi,Bi,Bi,Bi];for(let u=1;u<l.length;u++){let h=l[u-1],p=l[u];i.panel(a(h,0),a(h,1),a(p,1),a(p,0),c[u-1])}}}function My(i,e,t){let n=gt(e),r=ye(n,e),s=Ot(e)+1.38,o=Co(r,ye(n-s,e),ye(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,h=ye(u,e)-.13;i.post(u,h-.94,a,1.04,o-h+2.32,.81,_i),i.post(u,h-.94,a,1.39,1.19,1.19,_i),i.post(u,h-.94,a,1.13,1.38,.86,fu),i.post(u,h+.44,a,1.11,.84,.85,Bi);for(let p=0;p<3;p++){let d=h+1.54+p*.66;i.panel([u-.51,d,a+.41],[u+.51,d+.41,a+.41],[u+.51,d+.72,a+.41],[u-.51,d+.31,a+.41],Eo)}for(let p of[-1,1])i.post(u+p*.507,h,a+.394,.072,o-h+1.28,.068,10263968);for(let p of[-1,1]){let d=u+c*p*1.39;i.post(d,ye(d,e)-.7,a,.056,o-ye(d,e)+3.4,.056,fu),i.post(d,ye(d,e)-.7,a,.161,.884,.161,_i),i.panel([d,o+1.41,a],[d+c*1.53,o+1.16,a-.43],[d+c*1.53,o+2.11,a-.43],[d,o+2.7,a],p>0?Bi:_i)}}i.post(n,o,a,2*s+1.05,1.91,1.04,_i),i.post(n,o-.11,a,2*s+1.05,.12,1.04,Bi),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,fu),i.post(n,o-.17,a,2*s+.25,.07,.77,_i);for(let c of[-1,1])for(let u=0;u<7;u++)for(let h=0;h<5;h++)(u+h)%2===0&&i.post(n+c*(s-u*.36),o+.05+h*.36,a+.546,.36,.36,.04,Eo);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===hn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let h=new sn(c);h.colorSpace=Mt,h.anisotropy=4,t.set(e,new At({map:h}))}let l=new $e(new Lt(hy(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function mf(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,h=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],p;for(let d=0;d<=o;d++){let x=e+d*s,v=Ot(x)+r+.48*zt(d*.87),g=gt(x)+t*v,f=-x,b=ye(g,x),T=d===u||d===o,m=.92-.36*n()-(T?.83:0),y=t*(.21*n()+(T?.57:0)),_=h.map(([E,C])=>[g+y*C-t*(E+.08),b+m+C,f+.18*C]);if(T||(i.post(g,b-.81,f,.143,m+1.23,.171,a),i.post(g,b+m+.306,f,.167,.095,.197,c),i.post(g-t*.134,b+m-.034,f,.142,.068,.072,2696997)),d&&d!==u+1){let E=n()>.5;for(let C=1;C<_.length;C++){let S=C===9||C===4?a:E&&C>5?c:l;i.panel(p[C-1],_[C-1],_[C],p[C],S,.64+.31*n(),.75+.33*n())}}p=_}}function Sy(i){let e=new ct({vertexColors:!0,roughness:.92,side:ft});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*wy(i,e,t,n,r){let s=_0(),o=Ao(38708+i),a=!1,l=_0(),c=Ao(i+9476),u=Ao(8517+i),h=[],p=gi(i),d=i<2e3||i>5900&&i<8100,x=Ao(11689+i*23);i>=0&&i<hn&&p<.65&&(i===0?(mf(l,19,1,x),mf(l,74,-1,x)):x()<(d?.67:.32)&&mf(l,i+7+x()*67,x()>.5?1:-1,x));for(let v of[-1,1]){for(let g=0;g<e;g+=12){let f=i+g;f>=0&&f<=hn&&qn(f-46)>4&&qn(f-1e3*Math.round(f/1e3))>3&&by(l,f,v)}if(yield,p<.5&&o()<(d?.81:.24)){let g=i+o()*e,f=gt(g)+v*(d?164+o()*51:184+o()*65),b=d?41+o()*44:22+o()*26,T=d?2+Math.floor(o()*3):2;for(let m=0;m<T;m++){let y=f+v*o()*25,_=-g+o()*90-45,E=m===0?34+o()*19:14+o()*19;yy(s,o,y,_,b*(1-m*.17)+o()*3,E),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let f=i+c()*e,b=Ot(f)+.78+c()**2*19,T=gt(f)+b*v,m=.11+c()**2*(b<Ot(f)+4?.29:.76);if(g%3===0&&p<.8){let y=2+c()*3;for(let _=0;_<y;_++){let E=T+c()-.5,C=f+c()-.5;_y(l,c,E,ye(E,C)-.045,-C,.15+c()*.77)}}else if(p<.5||c()>.57){let y=1+c()*2.3;for(let _=0;_<y;_++){let E=T+c()-.5,C=f+c()-.5;b0(l,c,E,ye(E,C)-m*.21,-C,m,c()>.42?10049332:12748883),m*=.47}}}}if(p<.7)for(let v=0;v<28;v++){v===14&&(yield);let g=i+u()*e,f=(u()>.5?-1:1)*(Ot(g)-1.73+u()*5.26),b=.047+u()**2*.102,T=5+u()*12;for(let m=0;m<T;m++){let y=g+(u()-.5)*4.3,_=gt(y)+f+u()+u()-1,E=b*(.21+.81*u()**2);b0(l,u,_,ye(_,y)-E*.34,-y,E,u()>.41?9133888:11501914)}}for(let v=Math.ceil(i/1e3)*1e3;v<i+e;v+=1e3)v>=0&&v<=hn&&h.push(My(l,v===0?46:v,n));if(yield,a){let v=s.finish(r);v.castShadow=v.receiveShadow=!1,h.push(v),yield}return h.push(l.finish(t)),h}function M0(i){let e=fy(),t=gy(e),n=vy(e),r=Sy(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let h=u*s,p=yield*xy(h,s,t),d=yield*wy(h,s,r,a,n);return[p,...d]}return(u,h=gt(u))=>{let p=Math.floor(u/s);for(let[v,g]of o)if(v<p-1||v>p+5){for(let f of g)i.remove(f),f.geometry.dispose();o.delete(v)}for(let v of l.keys())(v<p-1||v>p+5)&&l.delete(v);for(let v=p-1;v<=p+5;v++)if(!o.has(v)){l.has(v)||l.set(v,c(v));let g=l.get(v),f=g.next();if(v<=p+2)for(;!f.done;)f=g.next();if(f.done&&(o.set(v,f.value),i.add(...f.value),l.delete(v)),v>p+2)break}let d=h-gt(u),x=Math.sign(d)*Co(0,qn(d)-20)*si((qn(d)-20)/20);for(let v of o.values())for(let g of v)g.material===n&&(g.position.x=x)}}var{min:Ua,max:Ty,abs:gf,sin:pu,cos:Ay,hypot:Ey,random:Nn}=Math;function Cy(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),h=Math.floor(c),p=l-u,d=c-h;p=p*p*(3-2*p),d=d*d*(3-2*d);let x=u&255,v=u+1&255,g=(h&255)*256,f=(h+1&255)*256;return(s[g+x]*(1-p)+s[g+v]*p)*(1-d)+(s[f+x]*(1-p)+s[f+v]*p)*d}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,h=(l-128)/128,p=0,d=.77,x=2*u+o(u*3,h*3)*.62,v=2*h+o(h*3,u*3)*.62;for(let b=0;b<6;b++){p+=d*(o(x+23,v+16)-.5),d*=.57;let T=x;x=x*1.61-v*1.23,v=T*1.23+v*1.61}let g=u*u+h*h,f=Ty(0,1-g);t[l*256+c]=De((f+p*.92-.19)*f*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,h=u*4;e[h]=De(128+(t[u-1]-t[u+1])*860,0,255),e[h+1]=De(128+(t[u-256]-t[u+256])*860,0,255),e[h+2]=r()*255,e[h+3]=t[u]*255}let a=new Vn(e,256,256);return a.magFilter=Wt,a.minFilter=un,a.generateMipmaps=!0,a.needsUpdate=!0,a}function S0(i,e,t){let n=t?9e3:1900,r=t?new Qe:new jn,s=t?tt:nn,o=new s(new Float32Array(n*4),4).setUsage(Et),a=new s(new Float32Array(n*4),4).setUsage(Et),l=new s(new Float32Array(n*4),4).setUsage(Et);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new tt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new Xe([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new pt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new qr(r,c):new $e(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let h=0,p=0;return{add(d,x,v,g,f,b,T,m,y,_,E){let C=h++%n;o.setXYZW(C,d,x,-v,e.clock.value-E),a.setXYZW(C,g,f,b,T),l.setXYZW(C,t?Nn()**.68:Nn(),m,y,_),p++},update(){if(!p)return;let d=Ua(n,h);t?r.setDrawRange(0,d):r.instanceCount=d;for(let x of[o,a,l])x.needsUpdate=!0;p=0},clear(){h=p=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function Ry(i,e){let n=new Qe,r=new Uint16Array(2200*6),s=new tt(new Float32Array(2200*12),3).setUsage(Et),o=new tt(new Float32Array(2200*16),4).setUsage(Et);for(let p=0;p<2200;p++){let d=p*4;r.set([d,d+1,d+2,d+2,d+1,d+3],p*6)}n.setIndex(new tt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new pt({transparent:!0,uniforms:e,depthWrite:!1,side:ft,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new $e(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function h(p,d,x,v){let g=d.x+x*.302*d.cy,f=d.s-x*.302*d.sy;s.setXYZ(p,g,ye(g,f)+.023,-f),o.setXYZW(p,x,d.travel,e.clock.value,v)}return{add(p,d,x){let v=c++%2200*4;h(v,p,-1,x),h(v+1,p,1,x),h(v+2,d,-1,x),h(v+3,d,1,x),u=!0},update(){u&&(n.setDrawRange(0,Ua(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function w0(i){let e={cloud:{value:Cy()},clock:{value:0},px:{value:720},pace:{value:new W},sun:{value:new W(42,29,-33).normalize()}},t=S0(i,e,!1),n=S0(i,e,!0),r=Ry(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(h,p,d,x,v=h.i===0){if(p<=0)return;let g=h.land>.16&&h.land>(o[h.i]||0)+.055;o[h.i]=h.land;let f=pu(h.yaw),b=Ay(h.yaw),T=h.model===1||h.model===3?1.37:1.327;v&&e.pace.value.set(h.vx,h.vy,-h.v*b);let m=De((gf(h.x-gt(h.s))-Ot(h.s)+2)/4,0,1),y=De((h.vx-h.v*f)/6,-1,1),_=De(gf(y)+gf(h.steer)*.42,0,1.35),C=De(h.v/46,0,1.19)*(.86+m*.64+h.boost*.33+_*.44)*(1-gi(h.s)*.66);for(let S=0;S<4;S++){let M=x?.[S],I=h.i*4+S,R=M?.d??(S<2?-1:1),A=M?.z??(S%2?T:-T),D=A>0,N=M?.contact,z=N?.x??h.x+R*.93*b-A*f,J=N?.s??h.s-A*b-R*.93*f,K=N?.y??ye(z,J),ue=N?.load??1;if((N?N.gap>.052||ue<=0:h.y-A*pu(h.pitch)+R*.93*pu(h.roll)-K>.237)||h.v<1.6&&!g){s[I]=null;continue}let Q=s[I],q=Q?Ey(J-Q.s,z-Q.x):0;(q>9||Q&&J<Q.s)&&(Q=null);let j=Q?Q.travel+q:0,he=(g||!Q&&(h.land>.135||ue>1.48))&&e.clock.value-(a[I]??-1)>.16;he&&(a[I]=e.clock.value);let le=s[I]={x:z,s:J,sy:f,cy:b,travel:j,y:K},Z=De(.42+.58*ue+.21*R*y,.33,1.38);Q&&q>.002&&r.add(Q,le,(D?.84:.34)*(.78+m*.29+_*.21)*Z);let Y=(Q?q:Ua(h.v*p,.6))*Z,ce=Ua(1.65,(D?1:.56)*C*Z),ee=Math.floor(Nn()+Y*(v?7.6:d?2.9:1.17)*(D?1:.42)+(he?v?18:d?9:4:0)),oe=d?Math.floor(Nn()+Y*(v?68:7)*(D?1:.24)*(1+_*.33)+(he?v?138:39:0)):0;for(let xe=0;xe<ee+oe;xe++){let re=xe>=ee,O=re||Nn()<(v?.71:D?.52:.37),Ie=Q&&!he?Nn():0,Te=(Nn()-.5)*.36,Ce=z+(Q?(Q.x-z)*Ie:0)+Te*b,we=J+(Q?(Q.s-J)*Ie:0)-Te*f,Pe=K+(Q?(Q.y-K)*Ie:0),Re=Nn(),_e=(he?1.85:.5+ce)*(.32+.68*Re),Ze=O?(.17+.38*Re)*h.v:0,k=(R*(D?3.2:3.85)+(Nn()-.5)*4.2+y*2.9)*_e,P=(D?Nn()*6:Nn()*4-6)*_e-Ze,w=k*b-P*f,B=k*f+P*b,L=(re?5.14:O?4.2:3.25)*_e+Ze*pu(h.pitch),V=re?.23+.39*Re:O?.29+.31*Re:1.28+Nn()*.84,F=re?.007+.025*Nn()**3:(O?.62:1.27)*(.64+Nn()*.66)*(he?1.38:1),H=re?.91:(O?.81:v?.263:.323)*Ua(1.2,ce+.14)*(d?1:1.18);(re?n:t).add(Ce,Pe+.095,we,w,L,B,V,F,H,+O,(he?0:Ie-1)*p)}}}return{emit:u,clear:c,update(h,p){l||(l=i.children.find(d=>d.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=h,e.px.value=p,t.update(),n.update(),r.update()}}}var{PI:xf,sin:Ir,cos:Fa,abs:Ro,random:Iy,max:zi,min:fs}=Math,T0=W;function Py(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new sn(t);return n.colorSpace=Mt,n}function Dy(i){let e=new Jr().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new sn(s);c.mapping=Js,c.colorSpace=Mt,i.environmentIntensity=.24,i.environment=c});e.colorSpace=Mt,e.wrapS=Ai;let t=new pt({side:cn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new $e(new Xt(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function Ly(i){let e=new Yr(1,1,Pi),t=new $n(1,1,{depthTexture:e,samples:0,colorSpace:Mt}),n=new Gs,r=new Kr(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Fe},focal:{value:0},motion:{value:0},seed:{value:0}},o=new pt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new $e(new Lt(2,2),o)),(a,l,c,u)=>{let{width:h,height:p}=i.domElement,d=h*p>36e5?0:fs(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(h,p),s.px.value.set(1/h,1/p),s.focal.value=.5*p*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function A0(i,e,t=null){let n=new Gs,r=new ln(63,1,.14,1500),s=Dy(n),o=M0(n),a=y0(n),l=w0(n),c=x0(n);n.fog=new jo(16766629,.00345);let u=new ua(16771271,3.2);n.add(u,u.target,new ca(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=ha,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let h=Py(64,R=>{let A=R.createRadialGradient(32,32,1,32,32,32);A.addColorStop(0,"#fff"),A.addColorStop(.55,"#ffffffb0"),A.addColorStop(1,"#ffffff00"),R.fillStyle=A,R.fillRect(0,0,64,64)}),p=new rn(new Lt(1,1).rotateX(-xf/2),new At({map:h,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),d=new yt;p.frustumCulled=!1,p.instanceMatrix.setUsage(Et),p.renderOrder=-1,n.add(p);let x=Ly(e),v=g0(n),g=[],f=0,b=0,T=0,m=0,y=1,_=!1,E=0;function C(R,A=0,D=!1){y=1,m=0,E=0,D!==_&&(_=D,u.shadow.mapSize.setScalar(fs(e.capabilities.maxTextureSize,D?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null);for(let N of g)n.remove(N.group,N.shade),N.shade.geometry.dispose(),N.shade.material.dispose(),N.dispose?.();v.reset(),l.clear(),T=b=f=0,g=R.list.map(N=>{let z=o0(N.model,N.i===A,N.i===A?N.shockColor:null,R.series||0,!!t&&N.i===A);return z.shade=new $e(new Lt(3.8,5.85,5,8).rotateX(-xf/2),new At({color:4661526,map:h,depthWrite:!1,transparent:!0})),n.add(z.group,z.shade),z})}let S=new T0,M=new T0;function I(R,A,D,N,z=null){let J=innerWidth,K=innerHeight,ue=fs(3840/J,2160/K,(e.capabilities.maxTextureSize||4096)/zi(J,K)),fe=_||z?.capture?ue:fs(zi(1,devicePixelRatio),ue)*y;(e.domElement.width!==Math.floor(J*fe)||e.domElement.height!==Math.floor(K*fe))&&e.setDrawingBufferSize(J,K,fe),o(A.s,A.x),t||a(R,A,D),c(R,A,D);let Q=A.y,q=A.s,j=A.x;u.position.set(j+42,Q+29,-q-33),u.target.position.set(j,Q,-q),v.step(R,A,g,D),p.count=0;for(let ee of R.list){let oe=g[ee.i];if(oe.group.visible=oe.shade.visible=!ee.out&&Ro(ee.s-q)<290&&Ro(ee.x-j)<290&&(!ee.done||ee===A),ee.reboot||ee.out){oe.group.visible=oe.shade.visible=!1,v.tumble(ee,oe,D);continue}if(!oe.group.visible)continue;oe.update(ee,D);let xe=ye(ee.x,ee.s),re=oe.shade.geometry.attributes.position,O=Ir(ee.yaw),Ie=Fa(ee.yaw);for(let Te=0;Te<re.count;Te++){let Ce=re.getX(Te),we=re.getZ(Te);re.setY(Te,ye(ee.x+Ce*Ie-we*O,ee.s-Ce*O-we*Ie)-xe)}if(re.needsUpdate=!0,oe.shade.position.set(ee.x,xe+.048,-ee.s),oe.shade.rotation.y=-ee.yaw,oe.shade.material.opacity=.73/(1+zi(0,ee.y-xe)*2.5),Ro(ee.s-q)<50)for(let Te of oe.tires){let Ce=Te.contact;if(!Ce||Ce.gap>.22)continue;let we=Math.sqrt(1-Ce.gap/.22)*(.86+.14*fs(Ce.load,1.6));d.position.set(Ce.x,Ce.y+.035,-Ce.s);let Pe=Math.atan2(ye(Ce.x,Ce.s+.38)-ye(Ce.x,Ce.s-.38),.76),Re=Math.atan2(ye(Ce.x+.27,Ce.s)-ye(Ce.x-.27,Ce.s),.54);d.rotation.set(Pe,-ee.yaw-(Te.z<0?ee.steer*.37:0),Re,"XZY"),d.scale.set(.69*we,1,.91*we),d.updateMatrix(),p.setMatrixAt(p.count++,d.matrix)}Ro(ee.s-q)<130&&Ro(ee.x-j)<130&&l.emit(ee,D,Ro(ee.s-q)<24,oe.tires,ee===A)}p.instanceMatrix.needsUpdate=!0,l.update(D,K*fe*.89);let he=1-Math.exp(-D*7);T+=(A.yaw*.78+Math.atan2(A.vx,Math.max(A.v,4))*.13-T)*he;let le=De((A.v-10)/55,0,1);f+=(A.boost-f)*he;let Z=N===1?13.1:N===4?7.35+.49*le+.4*f:10.36+.48*le+.29*f,Y=N===1?6.07:N===4?2.83+.25*le:3.98+.32*le,ce=.091*v.shake+.049*A.hit+.034*A.land;if(z){let ee=z.angle-A.yaw,oe=z.dist*Math.cos(z.elev),xe=j+oe*Ir(ee),re=q-oe*Fa(ee);r.position.set(xe,zi(Q+1.05+z.dist*Ir(z.elev),ye(xe,re)+.22),-re),S.set(j,Q+1.03,-q)}else if(N===2)r.position.set(j+8.93,Q+1.33,-q+3.2+2.8*Ir(R.t*1.12)),r.position.y=zi(r.position.y,ye(r.position.x,-r.position.z)+.32),S.set(j,Q+1.03,-q+.55);else if(N===3){let ee=De(R.t/5.8,0,1),oe=12+Ir(xf*ee)*4;r.position.set(j-oe,zi(ye(j-oe,q+18-35*ee)+1.5,Q+1.45),-q-18+35*ee),S.set(j,Q+1.02,-q-.47)}else{let ee=j-Z*Ir(T),oe=q-Z*Fa(T),xe=zi(Q+Y+.16*f,ye(ee,oe)+1.34);for(let O=2;O<6;O++){let Ie=O/6,Te=ye(j+Ie*(ee-j),q+Ie*(oe-q));xe=zi(xe,Q+1+(Te+.48-Q-1)/Ie)}r.position.set(ee,xe,-oe);let re=ye(j+Ir(T)*14,q+14*Fa(T))-ye(j,q);b+=(De(re*.52,-1.12,1.07)-b)*he,S.set(j+Ir(T)*11,Q+1.28+b-zi(0,xe-Q-Y-.16*f)*11/Z,-q-11*Fa(T))}z||v.follow(A,r,S),z||(r.position.y+=ce*(Iy()-.5)*4),r.fov=z?34:N===3?23:N===2?40:(N===1?64:N===4?54:58)+le*8.5+f*5.5,t&&(r.aspect=J/K,t.view(r,S,g[0].group,D)),r.aspect=J/K,r.updateProjectionMatrix(),r.lookAt(S),!z&&!t&&r.rotateZ(-A.steer*.022),s.position.copy(r.position),v.update(D,r),z||y>.72?x(n,r,z||N===2||N===3?0:le*le*.009+f*.024,R.t):e.render(n,r),!_&&!z&&D>.001&&(m=m*.95+fs(.08,D)*.05,E++,E>42&&m>.031&&y>.53&&(y=zi(.53,y*.84),E=0,m=.019),E>220&&m<.018&&y<1&&(y=fs(1,y/.84),E=0,m=.021))}return{quality:!0,reset:C,replay(){T=b=f=0,v.reset(),l.clear()},draw:I,project(R){return M.set(R.x,R.y+3,-R.s).project(r),M.z<1&&M.z>0?[(M.x+1)*innerWidth/2,(1-M.y)*innerHeight/2]:null}}}var{abs:ds,cos:Uy,sin:Cn,min:Mi,max:Pr,PI:Na,random:oi,floor:Rn}=Math,et="#10171d",En="#37404a",dn="#a6b0ac",ki="#fff4d4",Dr="#ff4917",E0=os.map(i=>"#"+i.color.toString(16).padStart(6,"0")),Vi=i=>{let e=Cn(i*834.127)*6173.54;return e-Rn(e)},C0=["07","21","46","13","88"];function R0(i){let e=new Image,t=0,n=!1;e.onload=()=>{n=!0},e.src="rigs.webp";let r=k=>"#"+(k.shockColor??ro[Zc[t][k.model]]).toString(16).padStart(6,"0");function s(k,P){let w=P?1.06:1.23;a.drawImage(e,480*(t-1),280*(k.model+(P?5:0)),480,280,-2.4*w,-2.65*w,4.8*w,2.8*w)}let o=document.createElement("canvas"),a=o.getContext("2d",{alpha:!1});i.replaceChildren(o);let l,c,u,h,p,d,x,v=0,g=!1,f,b,T,m=(k,P,w,B,L)=>{a.fillStyle=k,a.fillRect(P,w,B,L)};function y(k,...P){a.beginPath(),a.moveTo(P[0],P[1]);for(let w=2;w<P.length;w+=2)a.lineTo(P[w],P[w+1]);a.closePath(),a.fillStyle=k,a.fill()}function _(k,P,...w){a.beginPath(),a.moveTo(w[0],w[1]);for(let B=2;B<w.length;B+=2)a.lineTo(w[B],w[B+1]);a.lineWidth=P,a.strokeStyle=k,a.stroke()}function E(k,P,w,B,L=B){a.fillStyle=k,a.beginPath(),a.ellipse(P,w,B,L,0,0,2*Na),a.fill()}function C(k,P,w,B,L){a.save(),a.translate(P,w),a.scale(B/64,B/64),a.fillStyle=L,a.font="italic 900 64px Arial",a.textAlign="center",a.fillText(k,0,0),a.restore()}function S(k,P,...w){let B=a.createLinearGradient(0,k,0,P);return w.forEach((L,V)=>B.addColorStop(V/(w.length-1),L)),B}function M(){let k=document.createElement("canvas");k.width=k.height=96;let P=k.getContext("2d");for(let w=0;w<44;w++){let B=27+oi()*42,L=27+oi()*42,V=6+oi()*21,F=P.createRadialGradient(B,L,0,B,L,V);F.addColorStop(0,"#ffedc048"),F.addColorStop(.6,"#ffcf8a20"),F.addColorStop(1,"#ee994400"),P.fillStyle=F,P.fillRect(B-V,L-V,V*2,V*2)}return k}let I=M(),R=new Image;R.src="sky.webp";let A=new Image,D;A.onload=()=>{let k=document.createElement("canvas");k.width=k.height=512;let P=k.getContext("2d");P.drawImage(A,0,0,512,512);let w=P.getImageData(0,0,512,512);for(let B=0;B<w.data.length;B+=4){let L=127+(w.data[B+1]-174)*2;w.data[B]=w.data[B+1]=w.data[B+2]=L}P.putImageData(w,0,0),D=a.createPattern(k,"repeat")},A.src="sand.webp";function N(){if(m(S(-c*.07,x+c*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,l,c),R.naturalWidth){let k=Pr(l*1.62,c*2.9),P=k*R.naturalHeight/R.naturalWidth,w=g?.1+.04*Cn(f.s*.007):De(.08+v*.32,-.46,.46);a.drawImage(R,(l-k)*(.5+w),x-.844*P,k,P)}for(let k=0;k<3;k++){a.beginPath(),a.moveTo(0,c);for(let P=0;P<l+32;P+=32){let w=P/c+v*.83+(g?f.s*.007:f.x*.003);a.lineTo(P,x+c*(.024*k+.023+.023*Cn(w*6+k*5)+.013*Cn(w*17+1.3*k)))}a.lineTo(l,c),a.fillStyle=["#da985e","#c18149","#e6a35c"][k],a.fill()}m(S(x-.13*c,x+.1*c,"#ffcc8c00","#ffd19a38","#ffc67500"),0,x-.13*c,l,.23*c)}function z(k,P,w){if(g)return[l*.51+(w-f.s)*b,T+(f.y-P)*b,b];let B=w-p;if(B<=.28)return null;let L=u/B;return[l*.5+(k-h)*L-u*v,x+(d-P)*L,L]}function J(k){return!f||k.s<f.s-2||k.s>f.s+240?null:z(k.x,k.y+2.91,k.s)?.slice(0,2)||null}function K(k){let P=gt(k),w=Ot(k);for(let B of[-1,1]){let L=P+B*w,[V,F,H]=z(L,ye(L,k),k);V<-H||V>l+H||(m(et,V-.072*H,F-1.8*H,.144*H,1.8*H),m(ki,V-.085*H,F-1.56*H,.17*H,.38*H),m(Dr,V-.085*H,F-1.84*H,.17*H,.31*H),k%48===0&&(m(et,V-.04*H,F-4.9*H,.08*H,3.46*H),y(Dr,V,F-4.9*H,V+B*H,F-4.75*H,V+B*H,F-2.5*H,V,F-2.72*H),y(ki,V,F-4.26*H,V+B*H,F-4.11*H,V+B*H,F-3.46*H,V,F-3.61*H)))}}function ue(k){let P=gt(k),w=Ot(k)+1,[B,L,V]=z(P,ye(P,k),k);a.save(),a.translate(B,L),a.scale(V,V),m(et,-w-.48,-9.8,w*2+.96,2.19),m(Dr,-w-.48,-7.76,w*2+.96,.18);for(let F of[-1,1]){m(et,F*w-.48,-9.8,.96,11);for(let H=0;H<5;H++)m(Dr,F*w-.48,-7+H*1.54,.96,.66);for(let H=0;H<7;H++)for(let ne=0;ne<4;ne++)(H+ne)%2&&m(ki,F*(w-.5*H)-.25,-9.8+ne*.51,.51,.51)}C(k===46?"DUST  RIOT":k===hn?"FINISH":k/1e3+" KM",0,-8.12,1.71,ki),a.restore()}let fe=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],Q=!1;function q(k){let P=gt(k),w=Ot(k),B=[],L=ds(f.x-P);for(let V of fe){let F=ds(V)<=16?V*w/16:V+Math.sign(V)*(w-16),H=P+(ds(V)===450?Math.sign(V)*Pr(450,L+460):F);B.push(z(H,ye(H,k),k))}if(Q){let V=B[22],F=B[0],H=[];for(let ne of[-1,1]){let ie=[B[11+ne*5]];for(let G=14;G<=246;G+=8){let $=P+ne*G;ie.push(z($,ye($,k),k))}ie.push(ne<0?F:V),H.push(ie)}B.bands=H}return B}function j(k,P,w,B,L,V){let[F,H,ne]=k[w],[ie,G,$]=P[w];y(V,F+ne*B,H,F+ne*(B+L),H,ie+$*(B+L),G+.65,ie+$*B,G+.65)}function he(k,P,w){let B=gi(k),L=gt(k),V=ye(L,k+1)-ye(L,k),F=De((k-f.s)/270,0,.79);for(let H of P.bands?[-1,0,1]:[-1]){let ne=H<0?P:P.bands[H],ie=H<0?w:w.bands[H];for(let G=H<0&&P.bands?6:0;G<(H<0&&P.bands?16:ne.length-1);G++){let[$,X]=ne[G],[me,ge]=ne[G+1],[Se,Ge]=ie[G],[te,Me]=ie[G+1];if(Pr($,me,Se,te)<0||Mi($,me,Se,te)>l||Mi(X,ge,Ge,Me)>c)continue;let Ae=H<0&&G>=6&&G<16,Ne=me===$?0:(ge-X)/(me-$),be=De(V*-.54+Ne*.31+(Ae?-.135:.003)+.032*Cn(G*.83+k*.034)+.03*Vi(k),-.3,.17),ve="rgb("+Rn(236+be*121+B*3)+","+Rn(166+be*144+B*51+F*24)+","+Rn(93+be*106+B*84+F*40)+")";y(ve,$-.75,X-.35,me+.75,ge-.35,te+.75,Me+1,Se-.75,Ge+1)}}if(D&&k-f.s<28&&P[11][1]<c&&w[11][1]>0){let H=(P[11][2]+w[11][2])*.5,ne=Pr(.2,w[11][1]-P[11][1]);a.save(),a.beginPath();for(let[me,ge]of P)a.lineTo(me,ge);for(let me=w.length-1;me>=0;me--)a.lineTo(w[me][0],w[me][1]);a.clip(),a.globalCompositeOperation="overlay",a.globalAlpha=.52*(1-De((k-f.s)/28,0,1));let ie=l*.5-u*v-h%7*H,G=w[11][1]+k%7*ne,$=H*7/512,X=ne*7/512;a.translate(ie,G),a.scale($,X),m(D,-ie/$,-G/X,l/$,c/X),a.restore()}if(k-f.s<95){for(let H of[8,11,14])for(let ne of[-1,1]){let ie=1.02*ne+Cn(k*.023+H*.61)*.54;j(P,w,H,ie,.42,"#64371f37"),j(P,w,H,ie+.42,.081,"#ffe4a33f")}for(let H=0;H<(k-f.s<25?18:2);H++){let ne=7+Rn(Vi(k*3+H)*9),[ie,G,$]=P[ne],X=Vi(k+11*H)*3-.6;m(H%2?"#793c2833":"#ffe1a659",ie+X*$,G,.11*$+.1,.022*$+.35)}}if(k%5===0){let H=Vi(k+3)>.5?1:-1,ne=L+H*(Ot(k)+1+Vi(k+2)*18),[ie,G,$]=z(ne,ye(ne,k),k),X=$*(.22+Vi(k)*1.25);ie>-X&&ie<l+X&&(E("#9f542a8c",ie-X*.5,G,X*1.29,X*.18),y("#794736",ie-X,G,ie-.5*X,G-X*.71,ie+X*.4,G-X*.82,ie+X,G-.11*X,ie+.47*X,G+X*.09),y("#c77d4f",ie-.5*X,G-X*.71,ie+.41*X,G-X*.83,ie+X,G-.1*X,ie-.03*X,G-.29*X))}k%16===0&&K(k),(k===46||k>0&&k<=hn&&k%1e3===0)&&ue(k)}let le=[],Z=[],Y=0;function ce(k){let P=k.round%2?1:-1,w=z(k.x+P*.98,k.y+1.77,k.s+1.26),B=z(k.x+k.dx,k.y+1.91+k.dy,k.s+k.beam);!w||!B||(_("#ff9424af",4,w[0],w[1],B[0],B[1]),_("#fff9b4",1.6,w[0],w[1],B[0],B[1]),E("#ffe05a",w[0],w[1],w[2]*.22),E(ki,w[0],w[1],w[2]*.13))}function ee(k,P){for(;Y<k.spent.length;){let w=Un[k.spent[Y++]];Z.push({x:w.x,s:w.s,y:ye(w.x,w.s),t:0})}for(let w of k.list){let B=le[w.i]??={};if(w.wreck&&B.wreck!==w.wreck&&Z.push({x:w.x,s:w.s,y:w.y,t:0,driver:!0}),w.det&&B.det!==w.det&&Z.push({x:w.tx,s:w.ts,y:w.ty,t:0}),w.use&&B.use!==w.use&&w.used!==1&&Z.push({x:w.ox,s:w.os,y:w.oy,t:0,kind:w.used}),w.used===1&&k.t-w.useT<.8){let L=De((k.t-w.useT)/.8,0,1),V=z(w.ox+L*(w.tx-w.ox),w.oy+L*(w.ty-w.oy)+20*L*(1-L),w.os+L*(w.ts-w.os));V&&(E(et,V[0],V[1],V[2]*.24),E("#ff7821",V[0],V[1],V[2]*.17))}B.wreck=w.wreck,B.det=w.det,B.use=w.use}for(let w=Z.length-1;w>=0;w--){let B=Z[w],L=B.t+=P,V=B.kind===3?4:B.kind===2?.65:2.2;if(L>V){Z.splice(w,1);continue}let F=z(B.x,B.y,B.s);if(!F)continue;let[H,ne,ie]=F;if(a.save(),a.translate(H,ne),a.scale(ie,ie),a.globalAlpha=De((V-L)*1.7,0,1),B.kind===2)a.beginPath(),a.ellipse(0,0,22*L,4*L,0,0,Na*2),a.lineWidth=.145,a.strokeStyle="#de92ff",a.stroke();else{for(let G=0;G<16;G++){let $=(1+Vi(23*G))*Mi(1,.2+4*L),X=Uy(G*2.4)*$*1.2,me=-$*(1+.6*Cn(G))-L*2,ge=a.createRadialGradient(X,me,0,X,me,$*1.8);!B.kind&&L<.5+.18*Vi(G)?(ge.addColorStop(0,"#fffadc"),ge.addColorStop(.38,"#ffb911"),ge.addColorStop(.72,"#fc4300bd")):(ge.addColorStop(0,"#26242bd9"),ge.addColorStop(.51,"#504b49b3")),ge.addColorStop(1,"#52453700"),E(ge,X,me,$*1.8)}if(B.driver){a.translate(6*L,-1.3-Pr(0,L*(10-6*L))),a.rotate(L*6),_(et,.36,0,-.3,0,.37),E(dn,0,-.57,.22);for(let G of[-1,1])_(et,.145,0,-.21,G*.52,-.36,G*.73,.06),_(En,.18,0,.27,G*.32,.61,G*.46,1.02)}}a.restore()}}function oe(k){let[P,w,B]=z(k.x,k.y,k.s),L=E0[k.model],V=ye(k.x,k.s),F=z(k.x,V,k.s);if(P<-4*B||P>l+4*B||w<0||w>c+4*B)return;k.round&&(k.shot>.047&&k.ammo||!k.ammo&&k.shot>(k.fury?.68:1.58))&&ce(k),a.save(),a.translate(...F.slice(0,2)),a.scale(B,B),a.globalAlpha=De(.71-(k.y-V)*.11,.1,.7),E("#51291e",-.17,.015,1.87,.28),a.restore(),a.save(),a.translate(P,w),a.scale(B,B);let H=De(k.roll,-.28,.28),ne=k.model===2?.21:k.model===1||k.model===3?-.12:0,ie=De((k.vx/Pr(8,k.v)-v)*.58,-.33,.33),G=.27*k.land*Cn(k.land*14)+.025*Cn(k.s*1.9)-Mi(.13,k.air*.7);for(let X of[-1,1]){a.save(),a.translate(X*1.24,-.53-H*X),a.rotate(-H*.55),m(et,-.34,-.45,.68,.96),m(En,-.24,-.47,.49,.95);for(let me=0;me<10;me++){let ge=-.46+(k.s*.78+me*.1)%.98;y("#1a1a1e",-.35,ge,0,ge+.06,.35,ge,.35,ge+.064,0,ge+.117,-.35,ge+.064),_("#5f554a",.012,-.3,ge,0,ge+.06,.3,ge)}m("#c8995d6b",.26,-.41,.035,.82),a.restore(),_(et,.083,X*.35,-.45,X*1.29,-.51-H*X,X*.67,-1.05),_(dn,.033,X*.35,-.47,X*1.29,-.53-H*X),_(et,.118,X*1.2,-.58-H*X,X*.76,-1.25+G);for(let me=0;me<7;me++){let ge=me/7;_(me%3?r(k):dn,.044,X*(1.14-.44*ge),-.58-H*X*(1-ge)-ge*(.65-G),X*(1.25-.44*ge),-.65-H*X*(1-ge)-ge*(.65-G))}}a.translate(0,G),a.rotate(-H);for(let X of[-1,1])m(et,X*1.04-.115,-1.91,.23,.59),m(dn,X*1.04-.089,-1.87,.178,.08),m("#cf8e27",X*1.04-.035,-1.7,.07,.037);if(t&&n){s(k,!1);for(let X of[-1,1]){let me=X*(t===1?.46:t===2?.164:.68);if(k.boost&&(y("#51e9ff",me-.09,-.81,me,.04+Cn(k.s)*.08,me+.09,-.81),y(ki,me-.05,-.81,me,-.32,me+.05,-.81)),k.ram>1.34&&k.dir===X){let ge=X*(1+2.6*Cn((1.8-k.ram)*6.82));m(En,0,-.89,ge,.16),m(L,ge-.19,-1.1,.38,.62)}}a.restore();return}let $=-1.88-ne;m(et,-.88,-1.17,1.76,.74),y(L,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),y("#112934",-.83,-1.27,ie-.69,$,ie+.69,$,.83,-1.27),y("#275063",ie-.67,$,ie+.4,$,-.78,-1.28);for(let X of[-1,1])if(_(et,.1,.86*X,-1.13,ie+X*.68,$),_(et,.065,-.66*X,-1.25,ie+X*.62,$),_(dn,.019,.89*X,-1.21,ie+.71*X,$),m(et,X*.83-.2,-1.15,.4,.22),m("#ff2312",X*.83-.16,-1.11,.32,.105),m("#ffc477",X*.83-.14,-1.1,.25,.026),E(dn,X*.6,-.71,.133),E(et,X*.6,-.71,.097),k.boost&&(y("#51e9ff",X*.69,-.7,X*.6,-.12+Cn(k.s)*.08,X*.49,-.7),y(ki,X*.65,-.7,X*.6,-.32,X*.55,-.7)),k.ram>1.34&&k.dir===X){let me=X*(1+2.6*Cn((1.8-k.ram)*6.82));m(En,0,-.89,me,.16),m(L,me-.19,-1.1,.38,.62)}m(et,-.54,-1.23,1.08,.39);for(let X=-4;X<=4;X++)m(dn,X*.107-.014,-1.17,.029,.27);if(m(En,-.84,-.61,1.68,.102),m(dn,-.84,-.62,1.68,.028),m(et,ie-.82,$-.12,1.64,.17),m(L,ie-.8,$-.099,1.6,.084),m(En,ie-.28,$-.36,.56,.27),m(et,ie-.21,$-.31,.42,.17),m(k.ammo?"#51e6f2":Dr,ie-.12,$-.24,.24,.061),[1,3,4].includes(k.model)){for(let X of[-1,1])m(X===1?En:et,X*.72,-1.64,.084,.33);m(et,-1.18,-1.76,2.36,.17),m(L,-1.16,-1.75,2.32,.064)}m("#142535",-.28,-1.62,.56,.34),C(C0[k.model],0,-1.33,.33,ki),_(dn,.018,-.86,-1.37,-.22,-1.37),_("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let X of[-1,1]){_(et,.032,X*.49,-.48,X*.79,-.78,X*1.11,-.78),_(dn,.025,X*.53,-.48,X*.83,-.78),m("#e13a09",X*.84-.15,-1.04,.29,.032),m(En,ie+X*.72-.06,$-.17,.12,.088);for(let me=0;me<4;me++)E(dn,X*(.31+.08*me),-.53,.017)}if(_(et,.022,.82,-1.29,.97,-2.72),y(Dr,.97,-2.72,1.51+Cn(k.s*.54)*.07,-2.49,.94,-2.38),k.model===0||k.model===2){a.save(),a.translate(0,-1.03),a.scale(1,.67);let X=S(-.5,.46,"#4f4842","#18181c","#352f2b");E(X,0,0,.49);for(let me=0;me<24;me++)a.rotate(Na/12),m(me%2?"#242429":"#393736",-.047,-.507,.093,.075);E(En,0,0,.31),E(et,0,0,.253);for(let me=0;me<8;me++)a.rotate(Na/4),_(dn,.023,0,0,0,.227);E("#676157",0,0,.112),E(et,0,0,.059);for(let me of[-1,1])_("#a0804e",.04,-.42,me*.41,.42,-me*.41);a.restore()}k.hit>.29&&(a.globalAlpha=.3,m("#ff5d0a",-.91,-1.26,1.82,.61)),a.restore()}function xe(k){let[P,w,B]=z(k.x,k.y,k.s),L=E0[k.model];a.save(),a.translate(P,w),a.scale(B,B),a.rotate(-k.pitch);let V=.42*k.land*Cn(k.land*14);for(let F of[-1,1]){let H=1.45*F;_(et,.12,H,-.58,F*.62,-1.29+V);for(let ne=0;ne<7;ne++)_(ne%3?r(k):dn,.06,H-F*(ne*.11),-.66-ne*(.1-V/7),H-F*(ne*.11+.11),-.51-ne*(.1-V/7))}a.save(),a.translate(0,V),t&&n?s(k,!0):(y(et,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),y("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),_(et,.07,-.59,-1.96,.24,-1.34),y(L,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),y(et,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),_(dn,.06,-.91,-.69,.83,-.69),m(L,-.86,-2.09,1.38,.092),m(En,-.42,-2.31,.59,.23),m(et,0,-2.29,1.05,.126),m(ki,1.93,-1.2,.209,.122),m(Dr,-1.91,-1.28,.14,.12),_(et,.026,-1.41,-1.14,-1.55,-2.93),y(Dr,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),C(C0[k.model],-.21,-.94,.41,ki)),a.restore();for(let F of[-1,1]){a.save(),a.translate(F*1.45,-.56+Mi(.1,k.air)),a.rotate(k.s*1.7),E(et,0,0,.58),E(En,0,0,.47),E(et,0,0,.41),E(L,0,0,.32),E(et,0,0,.27);for(let H=0;H<18;H++)a.rotate(Na/9),m("#363338",-.079,-.61,.164,.08),H%2===0&&_(dn,.028,0,0,0,.26);E(L,0,0,.088),a.restore()}a.restore()}let re=[],O=[];function Ie(k,P){let w=k.land>.19&&k.land>(O[k.i]||0)+.035;if(O[k.i]=k.land,!P||k.v<2||k.air>.06)return;let B=ds(k.s-f.s)<16,L=(1-gi(k.s)*.52)*(.23+k.v/43+ds(k.steer)*.6),V=w?B?95:13:Rn(oi()+P*(B?122:25)*L);for(let F=0;F<V;F++){let H=oi()>.5?1:-1,ne=B&&oi()<.69,ie=(w?8.8:4.2*L)*oi(),G=k.x+H*1.23,$=k.s-1.38+oi()*.39;re.push({x:G,s:$,y:ye(G,$)+.15,vx:k.vx*.37+H*(1+ie),vy:ie*(ne?1:.38),vs:g?k.v*(w?.54:.34)-oi()*5:-oi()*3,t:0,r:ne?.014+oi()*.045:.72+oi()*.66,grit:ne})}}function Te(k){let P=[];for(let w of re){if(w.t+=k,w.t>1.24||w.s<f.s-36||w.grit&&w.y<ye(w.x,w.s))continue;w.x+=w.vx*k,w.y+=w.vy*k,w.s+=w.vs*k,w.vy-=k*(w.grit?9.81:1.25);let B=z(w.x,w.y,w.s);if(!B||w.s>f.s+164)continue;P.push(w);let[L,V,F]=B,H=F*(w.r+(w.grit?0:w.t*2.51));V-H>c||L+H<0||L-H>l||(w.grit?(a.globalAlpha=.8*(1-w.t/1.24),E("#8a441e",L,V,Mi(2.2,H*.47),Mi(1.5,H*.3))):(a.globalAlpha=(1-w.t/1.24)**2*(g?.57:.42),a.drawImage(I,L-H,V-H,2*H,2*H)))}re=P,a.globalAlpha=1}function Ce(k){let P=Pr(0,k.y-ye(k.x,k.s));b=Mi(l/10.6,c/(7.25+.8*P)),T=c*(.68-.36*De(P/8,0,1)),x=c*.49-P*b*.29,N();let w=l/b;for(let B=Rn(k.s-w);B<=k.s+w;B++){let L=z(k.x,ye(k.x,B),B),V=z(k.x,ye(k.x,B+1),B+1),F=(L[1]-V[1])/b,H=De(F*1.9,-.75,.75);y("rgb("+Rn(232+22*H)+","+Rn(156+38*H)+","+Rn(75+31*H)+")",L[0]-.6,L[1],V[0]+.6,V[1],V[0]+.6,c,L[0]-.6,c),_("#ffdb8d",2,L[0],L[1],V[0],V[1]);for(let ne=1;ne<16;ne++){let ie=Vi(B+ne*2.16);m(ne%2?"#893d272c":"#ffcd7888",L[0]+ie*b,L[1]+(V[1]-L[1])*ie+Vi(B*ne*.06)*c*.44,b*.062,1.6)}}if(D){a.save(),a.globalCompositeOperation="overlay",a.globalAlpha=.5;let B=b*8/512,L=k.s%8*b;a.translate(-L,T),a.scale(B,B*.43),m(D,L/B,0,l/B,(c-T)/(B*.43)),a.restore()}E("#59311d6e",l*.51,T+P*b,b*2.4,b*.092),xe(k)}function we(k){let P=z(k.x,ye(k.x,k.s),k.s);if(!P)return;let[w,B,L]=P;if(w<-L*3||w>l+L*3||B<-L*4)return;let V={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[k.kind],F=De((k.s-f.s)*.014,1,2.5);if(a.save(),a.translate(w,B),a.scale(L,L),E("#491c1088",0,.04,1.45,.22),V){m(V+"33",-.49,-6,.98,5),m(et,-.8,-1.35,1.6,1.35);for(let H of[-1,1])m(En,H*.66-.07,-1.33,.14,1.28),m(V,H*.49-.035,-1.27,.07,1.16);m(V,-.81,-1.3,1.62,.14),E(et,0,-2.4*F,.75*F),E(V,0,-2.4*F,.68*F),C({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[k.kind],0,-2.09*F,.87*F,et)}else{if(k.kind==="tires")for(let H=0;H<3;H++)m(H===1?"#38373a":et,-.85,-.36*(H+1),1.7,.33),E(En,0,-.36*(H+1),.85,.079);else if(k.kind==="barrel"){m("#a44129",-.56,-1.24,1.12,1.24),E(En,0,-1.24,.56,.1);for(let H of[.3,.93])m(dn,-.58,-H,1.16,.09)}else{m("#42342f",-1,-.94,2,.94),m(En,-.66,-1.22,1,.42);for(let H=-3;H<=3;H++)m(dn,H*.19,-.87,.06,.74)}y("#ffc756",0,-2.83*F,.73*F,-1.53*F,-.73*F,-1.53*F),C("!",0,-1.71*F,.91*F,et)}a.restore()}function Pe(k){for(let P of[-1,1]){let w=gt(k.s)+P*Ot(k.s),B=z(w,ye(w,k.s),k.s);if(!B)continue;let[L,V,F]=B;m(et,L-.12*F,V-4*F,.24*F,4*F),m("#ffbb26",L-.65*F,V-4*F,1.3*F,2.3*F);for(let H of[3.8,3])_(et,F*.24,L-.54*F,V-(H-.52)*F,L,V-H*F),_(et,F*.24,L,V-H*F,L+.54*F,V-(H-.52)*F)}}function Re(k,P,w){let B=w===3?18:w===1?13.8:w===4?7.8:10.25,L=w===3?2.68:w===1?6.18:w===4?3.13:4.15;u=w===3?Mi(l*1.66,c*2.18):Mi(l*.89,c*.93)*(1-P.v*.00155-P.boost*.041),h=P.x-B*v,p=P.s-B;let V=De(P.pitch,-.25,.24)*.56;d=Pr(P.y+L-V*B,ye(h,p)+1.6),x=c*(w===3?.75:.787)-(d-P.y)*u/B,N();let F=k.list.filter(ie=>!ie.out&&!ie.reboot&&ie.s>p+2.4&&ie.s<f.s+278&&(!ie.done||ie===P)).sort((ie,G)=>ie.s-G.s);if(!k.test){for(let ie=P.cursor;ie<Un.length&&Un[ie].s-P.s<210;ie++)k.spent.includes(ie)||F.push(Un[ie]);for(let[ie,,G]of mi){let $=ie-G*.57;$>P.s-5&&$<P.s+212&&F.push({kind:"jump",s:$})}F.sort((ie,G)=>ie.s-G.s)}Q=ds(P.x-gt(P.s))>12;let H=Rn(P.s+280),ne=q(H);for(let ie=H-1;ie>p+.29;ie--){let G=ie-P.s,$=G>130?8:G>60?4:G>24?2:1;if(ie%$&&ie!==46)continue;let X=q(ie);for(he(ie,ne,X),ne=X;F.length&&F[F.length-1].s>=ie;){let me=F.pop();me.kind==="jump"?Pe(me):me.kind?we(me):oe(me)}}}function _e(k,P,w,B){t=k.series||0,l=innerWidth,c=innerHeight;let L=Mi(devicePixelRatio,1.6,2048/l);(o.width!==Rn(l*L)||o.height!==Rn(c*L))&&(o.width=Rn(l*L),o.height=Rn(c*L)),a.setTransform(L,0,0,L,0,0),f=P,g=B===2,v+=(Math.tan(P.yaw*.89)-v)*(1-Math.exp(-w*7.2)),u=c*.91,a.save(),g?Ce(P):Re(k,P,B);for(let F of k.list)!F.out&&!F.reboot&&(!g||F===P)&&ds(F.s-P.s)<125&&Ie(F,w);Te(w),g||ee(k,w);let V=a.createRadialGradient(l*.5,c*.48,c*.25,l*.5,c*.48,Math.hypot(l,c)*.55);V.addColorStop(0,"#06101d00"),V.addColorStop(1,"#07101c55"),m(V,0,0,l,c),a.restore()}function Ze(){le.length=Z.length=Y=0,v=0,re=[],O=[],f=null}return{draw:_e,project:J,reset:Ze}}var vf={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function I0(i,e){let t=R0(i),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let u of Object.keys(vf)){let h=s[u]=new Image;h.src=u+".webp"}let o=e.sim.list.slice(1),a=null,l=1;function c(u,h,p){let d=r.mode==="eyes",x=r.mode==="drive";if(t.draw({...u,test:!0,list:x?u.list:o},h,p,x?0:4),x){r.marks=[],a=null;return}let v=(d?"visor":"unit")+r.idx,g=s[v],f=innerWidth,b=innerHeight,T=Math.max(b,f*9/16),m=T*16/9,y=(f-m)*.5-(d?r.turn*f*.1:0),_=(b-T)*.5+Math.sin(h.s*.47)*b*.003+(d?r.look*b*.9:0);if(r.marks=vf[v].map(([C,S,M])=>[(y+m*C*.01)*100/f,(_+T*S*.01)*100/b,M]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/f,0,0,n.canvas.height/b,0,0),!g.naturalWidth){n.fillStyle="#101820",n.fillRect(f*.34,b*.4,f*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",f/2,b*.4+29),n.restore();return}let E=Math.round(r.hit*5);a!==v&&(l=0,a=v),l=Math.min(1,l+p*9),n.drawImage(g,E%2*800,Math.floor(E/2)*450,800,450,y,_+b*(1-l)*.028,m,T);for(let[C,[S,M]]of r.marks.entries())r.fix[C]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(S*f/100,M*b/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",S*f/100,M*b/100+6));n.restore()}return{draw:c,replay:t.reset,reset:t.reset}}function P0(){let i,e,t,n,r,s=!1,o=0,a=1;function l(x){s=!!x,e&&e.gain.setTargetAtTime(s?0:.69,i.currentTime,.012)}function c(){let x=globalThis.AudioContext||globalThis.webkitAudioContext;if(x){if(!i)try{i=new x({latencyHint:"interactive"});let v=i.createDynamicsCompressor();v.threshold.value=-13,v.knee.value=7,v.ratio.value=7,v.attack.value=.002,v.release.value=.095,e=i.createGain(),e.gain.value=0,e.connect(v).connect(i.destination);let g=(b,T)=>{let m=i.createBuffer(1,Math.round(b*i.sampleRate),i.sampleRate),y=m.getChannelData(0);for(let _=0;_<y.length;_++)y[_]=T(_/y.length);return m};r=g(2,()=>2*Math.random()-1);let f=(b,T)=>{let m=i.createBufferSource(),y=i.createBiquadFilter(),_=i.createGain();return _.gain.value=0,y.frequency.value=T,m.buffer=b,m.loop=!0,m.connect(y).connect(_).connect(e),m.start(),{gain:_.gain,rate:m.playbackRate,cut:y.frequency}};t=f(g(.32,b=>{let T=2*Math.PI*32*b+.105*Math.sin(b*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),n=f(r,830),l(s)}catch{i?.close().catch(()=>{}),i=e=null;return}i.state!=="running"&&i.resume().catch(()=>{})}}function u(x,v,g,f,b,T=0,m=0){if(!i||s||i.state!=="running")return;let y=i.currentTime+m,_=x==="bandpass",E=_?i.createBufferSource():i.createOscillator(),C=_?i.createBiquadFilter():E;_&&(E.buffer=r,E.connect(C)),C.type=x,C.frequency.setValueAtTime(v,y),C.frequency.exponentialRampToValueAtTime(g,y+b);let S=i.createGain(),M=i.createStereoPanner();M.pan.value=T,S.gain.setValueAtTime(0,y),S.gain.linearRampToValueAtTime(f,y+.002),S.gain.exponentialRampToValueAtTime(1e-4,y+b),C.connect(S).connect(M).connect(e),_?E.start(y,Math.random()):E.start(y),E.stop(y+b+.005)}function h(x=0,v=0){if(!i||i.state!=="running")return;let g=i.currentTime,f=Math.min(1,Math.abs(x)/54),b=.54+1.29*f+.014*Math.sin(21*g)+.009*Math.sin(13*g);if(t.rate.setTargetAtTime(b,g,.06),t.cut.setTargetAtTime(205+f*610,g,.08),t.gain.setTargetAtTime(.069+.066*f,g,.05),n.cut.setTargetAtTime(460+f*1250,g,.12),n.gain.setTargetAtTime(.019+.245*f,g,.1),v>.025&&g>=o){o=g+.28-.12*v,a*=-1;let T=.32*a,m=.38+.62*v;u("triangle",380+42*a,1130,.034*m,.175,T),u("bandpass",1220,3300,.094*m,.136,T),u("sine",413,191,.078*m,.088,T,.098),u("bandpass",3800,1840,.17*m,.074,T,.098)}}function p(){let x=.95+.1*Math.random();u("sine",199*x,66,.39,.206),u("bandpass",954,260,.48,.135),u("bandpass",7190,2740,.42,.081,.15);for(let[v,g,f,b]of[[378,.156,.325,-.12],[824,.128,.43,.18],[1397,.096,.57,-.2],[2341,.078,.34,.23],[3907,.057,.225,-.14]])u("sine",v*x,v*x*.987,g,f,b);u("bandpass",3900,1560,.18,.079,-.22,.045)}function d(){u("sine",980,1560,.119,.105,.1),u("sine",1410,2120,.1,.16,-.1,.067)}return{start:c,update:h,hammer:p,success:d,mute:l}}var mu=W,{sin:Gi,cos:Ba,PI:D0}=Math,L0=new mu(0,1,0);function U0(){let i=new wt;i.name="Pit mechanic";function e(Q,q=.55,j=.34){return new ct({color:Q,metalness:q,roughness:j})}let t=e(16755721,.29,.28),n=e(16767064,.26,.26),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new At({color:5303551}),h=new At({color:16121855}),p=new At({color:16731672}),d=new Map;function x(Q,q=0,j=0,he=0){let le=new wt;return le.position.set(q,j,he),Q.add(le),le}function v(Q,q,j,he,le,Z){let Y=new $e(q,j);return Y.position.set(he,le,Z),Q.add(Y),Y.castShadow=!j.isMeshBasicMaterial,Y.receiveShadow=!0,Y}function g(Q,q){return d.has(Q)||d.set(Q,q()),d.get(Q)}function f(Q,q,j,he,le,Z,Y,ce,ee=0){let oe=ee?g([Z,Y,ce,ee].join(),()=>new co(Z,Y,ce,2,ee)):g("cube",()=>new tn),xe=v(Q,oe,q,j,he,le);return ee||xe.scale.set(Z,Y,ce),xe}function b(Q,q,j,he,le,Z,Y,ce="y",ee=16){let oe=v(Q,g("tube"+ee,()=>new Ri(1,1,1,ee)),q,j,he,le);return oe.scale.set(Z,Y,Z),ce==="x"&&(oe.rotation.z=D0/2),ce==="z"&&(oe.rotation.x=D0/2),oe}function T(Q,q,j,he,le,Z){let Y=v(Q,g("sphere",()=>new Xt(1,18,12)),q,j,he,le);return Y.scale.setScalar(Z),Y}function m(Q,q,j){Q.position.copy(q),Q.scale.y=Q.position.distanceTo(j),Q.quaternion.setFromUnitVectors(L0,y.subVectors(j,q).normalize())}let y=new mu;function _(Q,q,j=t){let he=x(Q);return b(he,s,0,.5,0,q*.65,1),b(he,r,0,.42,0,q,.67),b(he,j,0,.36,0,q*1.08,.42),b(he,l,0,.68,0,q*1.09,.065),he}let E=x(i),C=x(E),S=x(C,0,.148,-.028);b(C,r,0,-.101,0,.077,.081),b(C,s,0,-.114,0,.083,.015),f(C,o,0,0,0,.202,.185,.161,.042),f(C,t,0,.009,-.027,.211,.153,.148,.035),f(C,r,0,-.014,-.099,.092,.061,.016,.009);for(let Q=0;Q<4;Q++)f(C,Q===3?n:u,-.029+.019*Q,-.014,-.109,.011,.022,.003);f(C,r,0,.015,.081,.16,.14,.056,.012);for(let Q=-2;Q<=2;Q++)f(C,s,0,.019+Q*.018,.109,.113,.007,.013);for(let Q of[-1,1])b(C,l,Q*.076,.01,.084,.019,.143),b(C,o,Q*.076,.054,.084,.022,.019),b(C,s,Q*.112,.025,0,.039,.048,"x"),b(C,r,Q*.14,.025,0,.035,.012,"x");b(C,r,0,.102,-.025,.058,.071),b(C,l,0,.105,-.025,.062,.016),f(S,r,0,.035,0,.291,.145,.143,.036),f(S,t,0,.059,.013,.31,.141,.142,.038),f(S,n,0,.108,-.041,.311,.026,.114,.012),f(S,r,0,.074,.083,.195,.052,.012,.005);for(let Q=-3;Q<=3;Q++)f(S,Q===-3?p:Q===3?u:o,Q*.023,.073,.09,.012,.026,.004);let M=[];for(let Q of[-1,1]){let q=x(S,Q*.073,.032,-.066);b(q,r,0,0,0,.072,.065,"z",32),b(q,s,0,0,-.028,.065,.018,"z",32),b(q,o,0,0,-.039,.059,.009,"z",32),b(q,c,0,0,-.044,.053,.009,"z",32);let j=x(q,0,0,-.049);M.push(j),b(j,u,0,0,0,.034,.006,"z",32),b(j,r,0,0,-.004,.026,.005,"z",32),b(j,c,0,0,-.007,.018,.005,"z"),T(j,h,-.011,.014,-.011,.008),T(j,h,.007,-.004,-.011,.003),f(q,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=Q*.089,b(S,o,Q*.155,.038,.009,.042,.025,"x"),b(S,s,Q*.17,.038,.009,.028,.013,"x"),b(S,r,Q*.18,.038,.009,.012,.013,"x",6)}let I=x(S,-.109,.127,.04);b(I,o,0,.011,0,.014,.024),b(I,s,0,.065,0,.004,.105),T(I,p,0,.117,0,.014);let R=[];for(let Q of[-1,1])for(let q of[-1,1]){let j=x(E);f(j,a,0,.011,0,.083,.022,.103,.008),f(j,t,0,.027,0,.08,.028,.091,.009);for(let le of[-1,1])f(j,s,.023*le,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;T(j,r,0,.049,0,.023);let he=x(E);b(he,o,0,0,0,.033,.054,"x"),b(he,s,Q*.028,0,0,.022,.013,"x"),b(he,r,Q*.037,0,0,.011,.006,"x",6),R.push({s:Q,front:q,foot:j,knee:he,upper:_(E,.019,o),lower:_(E,.021)})}let A=x(i);f(A,o,0,0,0,.061,.081,.082,.009);for(let Q of[-1,1])b(A,s,0,Q*.044,0,.047,.025,"y",8),b(A,r,0,Q*.04,0,.048,.006,"y",8),b(A,s,Q*.031,0,0,.013,.008,"x",6);b(A,t,0,0,.128,.017,.196,"z"),b(A,r,0,0,.067,.021,.039,"z"),b(A,a,0,0,.219,.022,.113,"z"),b(A,l,0,0,.277,.025,.011,"z");let D=[];for(let Q of[-1,1]){let q=x(i),j=x(i);b(j,o,0,0,0,.032,.054,"x"),b(j,l,Q*.03,0,0,.024,.012,"x"),f(q,r,0,0,0,.069,.054,.061,.014);for(let he=-1;he<=1;he++)f(q,s,-Q*.014,.011,he*.023,.056,.031,.019,.005),f(q,o,-Q*.041,-.004,he*.023,.018,.027,.019,.005);f(q,t,Q*.029,0,0,.025,.05,.06,.009),D.push({hand:q,elbow:j,s:Q,upper:_(i,.022,o),fore:_(i,.024)})}let N=[];for(let Q=0;Q<18;Q++){let q=f(i,Q%3?n:h,0,0,0,.003,.025,.003);q.material=Q%3?p:h,q.castShadow=!1,N.push(q)}let z=new $r(16752949,0,.73,2);z.position.set(.037,.075,-.36),i.add(z);let J=new mu,K=new mu;function ue(Q,q,j,he){let le=Q*15,Z=Gi(le),Y=Z*he;E.visible=!j,C.position.set(.014*Y,.342-.044*q+.012*he*Ba(le*2)+.003*Gi(Q*4),-.05*q),C.rotation.set(-.13*q-.08*he,.12*Y,.058*Y),S.rotation.set(-.18-.24*q+.038*Gi(Q*5),.16*Gi(Q*3.4),-.07*Y+.047*Gi(Q*3)),I.rotation.set(.22+.21*he+.16*Gi(Q*17),0,.15*Gi(Q*12));for(let ee of M)ee.position.x=.009*Gi(Q*3.4),ee.position.y=-.005-.006*q,ee.scale.y=1-.92*Math.pow(Math.max(0,Ba(Q*2.6)),170);for(let{s:ee,front:oe,foot:xe,knee:re,upper:O,lower:Ie}of R){let Te=ee*oe*he,Ce=.057*fe(Z*Te);xe.position.set(.153*ee,Ce,.117*oe+.061*Ba(le)*Te),re.position.set(.195*ee,.169+.51*Ce-.023*q,.092*oe+.042*Ba(le)*Te),J.set(.048*ee,-.105,.05*oe).applyQuaternion(C.quaternion).add(C.position),m(O,J,re.position),K.copy(xe.position),K.y+=.049,m(Ie,re.position,K)}A.position.set(.038+.087*(1-q),.058+.332*(1-q)+.008*Y,-.364+.089*(1-q)),A.rotation.set(.96-1.29*q,.41,0,"YXZ");for(let{s:ee,elbow:oe,hand:xe,upper:re,fore:O}of D)J.set(ee*.126,.025,0).applyQuaternion(C.quaternion).add(C.position),ee===1?(xe.position.set(.013,0,.215).applyQuaternion(A.quaternion).add(A.position),xe.quaternion.copy(A.quaternion),oe.position.set(.231,.239-.091*q,-.039+.024*Y)):(xe.position.set(-.148,.058+.054*(1-q)+.023*Y,-.241+.048*Y),xe.rotation.set(-.24+.09*Y,.4,.76),oe.position.set(-.235,.216-.057*q,-.071+.025*Y)),m(re,J,oe.position),m(O,oe.position,xe.position);let ce=Math.max(0,q*10-9);z.intensity=.19*ce;for(let ee=0;ee<N.length;ee++){let oe=N[ee],xe=(Q*7+.378*ee)%1,re=ee*2.4;oe.visible=ce>.005,oe.visible&&(y.set(Ba(re),.5+Gi(ee*21)*.4,Gi(re)),oe.position.copy(y).multiplyScalar(xe*.19).add(J.set(.038,.018-.049*xe*xe,-.365)),oe.quaternion.setFromUnitVectors(L0,y.normalize()),oe.scale.set(.003,.028,.003).multiplyScalar(ce*(1-xe)))}}function fe(Q){return Math.max(0,Q)}return ue(0,0,!1,0),{group:i,update:ue}}var{sin:Lr,cos:Ny,atan:yf,hypot:By,exp:gu,max:F0,min:_f}=Math,Hi=i=>i<=0?0:i>=1?1:i*i*(3-2*i),bf=W,Oa=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]];function Oy(i){let e=new wt,[t,n]=Oa[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,h,p,d,x,v,g){let f=new $e(new tn(h,p,d),new ct({color:u,metalness:.62,roughness:.38}));return f.position.set(x,v,g),f.castShadow=f.receiveShadow=!0,e.add(f),f}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let h of[-.079,.079])r(13814716,.021,.014,.021,u,.048,h);let a=new At({color:16740373,transparent:!0,depthWrite:!1}),l=new $e(new oa(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,h,p){l.visible=p&&h<3,l.scale.setScalar(1+.056*Lr(u*7)),a.color.setHex(h===3?5701083:p?16757270:16726018),a.opacity=p?.88+.12*Ny(u*6):.85,s.rotation.z=(3-h)*.093,s.position.y=.032+.008*(3-h),s.material.color.setHex(h===3?8958140:7360580),o.forEach((d,x)=>{d.rotation.y=Lr(x*4)*(3-h)*.067,d.position.y=.047+.007*(3-h)})}}}function N0(i){let e=Lp([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=U0(),r=Oa.map((J,K)=>Oy(K)),s=new wt;s.add(n.group,...r.map(J=>J.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,h=0,p=0,d=0,x=0,v=-1,g=0,f=0,b=0,T=!1,m=0,y=0,_=0,E=0,C=[0,2,1];function S(J=!0){m=0,a=e.t=0,l=c=-10,v=-1,u=h=f=g=E=b=0,T=!1,Object.assign(o,{demo:J,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),y=-.11,_=-.675,t.s=38,t.hp=19,t.v=25,M(0)}function M(J){J<0||J>2||(m=0,v=-1,o.idx=J,d=y,x=_,p=a,h=.32+By(Oa[J][0]-.11-y,Oa[J][1]+.36-_)*.71,g=a+h,o.turn=o.look=0)}function I(J){if(J==="demo"){S(!0);return}if(J==="restart"){S(!1);return}if(J==="strike"||J==="repair"){if(o.demo&&o.done&&S(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let ue=o.fix.findIndex(fe=>fe<3);if(ue<0)return;M(ue)}m=_f(3-o.fix[o.idx],J==="repair"?3:m+1);return}if(J==="drive"){m=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let K=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}K&&J!=="camera"&&(o.mode="eyes"),J==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(J==="left"||J==="right")&&M((o.idx+(J==="left"?2:1))%3),typeof J=="number"&&o.idx!==J&&M(J)}S();function R(J,K={}){a+=J,e.t=a,t.s>=938?(o.demo||o.done?S(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=Hi((a-4.15)/.6)*(1-Hi((a-5.25)/.6)),(E===0&&a>5.72||E===1&&a>8.64)&&(E++,M(C[E]))):b=0,o.look+=((K.look||b||0)-o.look)*(1-gu(-J*9)),o.turn+=((K.turn||0)-o.turn)*(1-gu(-J*8));let ue=o.mode==="drive";u=De(u+(ue?-J:J)*1.38,0,1);let fe=Oa[o.idx],Q=Hi((a-p)/h);y=d+(fe[0]-.038-d)*Q,_=x+(fe[1]+.36-x)*Q;let q=!ue&&Q===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,j=o.demo?a>1.79&&a>g+.24:K.hit||m>0;q||(v=-1),q&&j&&a-l>.354&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),m=F0(0,m-1),o.fix[o.idx]++,t.hp=_f(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(T=!0));let he=v>=0?.88*Hi((a-v)/.127):1-Hi((a-c)/.276);o.busy=m>0||v>=0,o.hit=he,o.done=T,o.moving=Q<1||u<1,o.label=fe[2];let le=o.moving?1:0,Z=Hi(u),Y=-.31+(_+.31)*Z,ce=.102*(1-Hi((Math.abs(y)-.26)/.13))*(1-Hi((-Y-1.03)/.22));n.group.position.set(y*Z,1.133+.063*(Y+1.5)+ce+.012*le*Lr(24*a),Y),n.group.visible=u>.015,n.group.scale.setScalar(F0(.01,Z)),n.update(a,he,o.mode==="eyes"&&u>.8,le),r.forEach((re,O)=>re.update(a,o.fix[O],O===o.idx)),o.speed=t.v,o.time=a,ue&&!o.demo?(f=De(f+(K.steer||0)*J*7,-6.3,6.3),t.v=De(t.v+(K.gas?10:K.brake?-14:0)*J,12,39)):(f*=gu(-J*1.5),t.v+=(25+2*Lr(a*.85)-t.v)*(1-gu(-J*1.5))),t.s+=J*t.v,o.distance=_f(900,t.s-38);let ee=a%36,oe=[f,-4.8,4.8,-4.4],xe=[0,-35+ee*6,46-ee*4,28+ee*2];for(let re of e.list){let O=re.i;re.s=t.s+xe[O],O&&(re.v=t.v+[0,6,-4,2][O]),re.x=gt(re.s)+oe[O]+(O?.36*Lr(a+O):0),re.y=ye(re.x,re.s),re.yaw=yf(xi(re.s))+(O||!ue?0:(K.steer||0)*.113),re.pitch=yf((ye(re.x,re.s+1)-ye(re.x,re.s-1))*.5),re.roll=yf((ye(re.x+.9,re.s)-ye(re.x-.9,re.s))*.556),re.vx=re.v*Lr(re.yaw),re.steer=De(xi(re.s+6)-xi(re.s-6),-.5,.5)}i.update(t.v,le*(ue?0:1))}let A=new bf,D=new bf,N=new bf;function z(J,K,ue){let fe=ue.children[0];if(s.parent!==fe&&fe.add(s),fe.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let q=n.group.position;A.set(q.x,q.y+.51+.004*Lr(a*19),q.z+.065),D.set(q.x+.032+.6*o.turn,q.y+.113+.455*o.look,q.z-.382),J.fov=70,J.near=.026}else if(o.mode==="drive")A.set(0,3.54,7.4),D.set(0,1.16,-7.8),J.fov=57,J.near=.14;else{let q=o.demo?1-Hi((a-.22)/2.04)+Hi((a-12.1)/2.6):.105,j=Lr(a*.43)*.27;A.set(-1.71-1.7*q+j,2.03+.58*q,-3.33-2.72*q),D.set(-.075,1.395-.32*q,-1.03+.96*q),J.fov=37,J.near=.074}J.position.copy(fe.localToWorld(A)),K.copy(fe.localToWorld(D)),J.lookAt(K),J.updateProjectionMatrix(),J.updateMatrixWorld(),o.marks=r.map(({part:q})=>(N.set(0,.104,0),q.localToWorld(N).project(J),[(1+N.x)*50,(1-N.y)*50,N.z]))}return{sim:e,p:t,state:o,view:z,update:R,act:I}}var Gt=i=>document.getElementById(i),z0=[...document.querySelectorAll(".mark")],k0=[...document.querySelectorAll(".panelButton")],za=new Set,hr=i=>za.has(i),Mu=P0(),Zt=N0(Mu),Oe=Zt.state,vu=["Left intake","Nose plate","Right intake"],Ur=!1,Sf=!1,B0=[],wf=!1,O0=0,Tf=!1,Fr=!1,ms,yu,bu=!1,Mf=0,_u=0,bn=(i,e)=>{Gt(i).textContent!==String(e)&&(Gt(i).textContent=e)};function Su(){if(!Sf){Sf=!0,Ur=!0;try{Mu.start()}catch{Ur=!1}bn("sound",Ur?"Sound on":"Sound off")}}function ps(){bu||(bu=!0,ms=I0(Gt("road"),Zt),ms.reset(),yu?.dispose(),Gt("quality").hidden=!0,bn("renderer","Lite"))}function zy(){if(new URLSearchParams(location.search).has("lite"))return ps();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return ps();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return ps();i.addEventListener("webglcontextlost",ps),yu=new ya({canvas:i,context:e,antialias:!1,alpha:!1}),yu.setSize(innerWidth,innerHeight,!1),ms=A0(Gt("road"),yu,Zt),ms.reset(Zt.sim)}catch{ps()}}function In(i){Su(),Fr=!1,i==="try"||i==="reset"?(Zt.act("restart"),Zt.act("camera"),i==="try"&&Zt.act("repair")):i==="cycle"?Zt.act(Oe.mode==="drive"?"camera":"drive"):typeof i=="number"?(Oe.mode==="drive"&&Zt.act("camera"),Zt.act(i),Zt.act("repair")):Zt.act(i),bn("status",i==="demo"?"Replaying demo":i==="cycle"&&Oe.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+vu[Oe.idx]:"Switching view")}Gt("sound").onclick=()=>{if(!Sf){Su();return}Ur=!Ur,Mu.mute(!Ur),bn("sound",Ur?"Sound on":"Sound off")};Gt("replay").onclick=()=>In("demo");Gt("reset").onclick=()=>In("reset");Gt("eye").onclick=()=>In("camera");Gt("exit").onclick=()=>In("cycle");Gt("look").onclick=()=>{Su(),Fr=!Fr};Gt("primary").onclick=()=>{Oe.demo||Oe.mode==="drive"&&Oe.done?In("try"):Oe.mode==="drive"?In("camera"):Oe.done?In("drive"):In("repair")};for(let i of[z0,k0])i.forEach((e,t)=>e.onclick=()=>In(t));Gt("road").onclick=i=>{if(Oe.demo){In("try");return}if(Oe.mode==="drive"||Oe.done)return;if(Fr){Fr=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Oe.idx;for(let[s,[o,a,l]]of(Oe.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?In(r):In("strike")};var xu={KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;!xu[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e)||e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible")||(i.preventDefault(),!i.repeat&&(za.add(e),Su(),!(Oe.mode==="drive"&&["left","right"].includes(xu[e]))&&xu[e]&&In(xu[e])))});addEventListener("keyup",i=>za.delete(i.code));addEventListener("blur",()=>za.clear());document.addEventListener("visibilitychange",()=>{wf=document.hidden,Mu.mute(wf||!Ur),za.clear(),_u=0});function ky(){let i;try{i=Array.from(navigator.getGamepads?.()||[]).find(s=>s?.connected)}catch{}let e=i?.buttons.map(s=>s.pressed)||[],t=i?.axes[0]||0;Tf=!!i;let n=t<-.65?-1:t>.65?1:0;n&&O0===0&&Oe.mode!=="drive"&&In(n<0?"left":"right"),O0=n;for(let[s,o]of[[0,"strike"],[1,"cycle"],[3,"camera"],[9,"try"],[14,"left"],[15,"right"]])e[s]&&!B0[s]&&!(Oe.mode==="drive"&&s>=14)&&In(o);B0=e;let r=hr("KeyW")||hr("ArrowUp")||e[12];return{hit:hr("Space")||e[0],look:r||Fr?1:Math.max(0,-(i?.axes[3]||0)),turn:Math.abs(i?.axes[2]||0)>.14?i.axes[2]:0,steer:hr("KeyA")||hr("ArrowLeft")||e[14]?-1:hr("KeyD")||hr("ArrowRight")||e[15]?1:Math.abs(t)>.12?t:0,gas:r||e[7],brake:hr("KeyS")||hr("ArrowDown")||e[6]}}function Vy(){let i=Oe.mode==="drive",e=Oe.mode==="eyes",t=Oe.fix.filter(r=>r===3).length,n=Oe.fix[Oe.idx]<3?Oe.idx:Oe.fix.findIndex(r=>r<3);bn("mode",Oe.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),bn("view",e?"Unit 07   /   Optics":i?"Atlas 09   /   Chase":"Unit 07   /   Exterior"),bn("hp",Zt.p.hp),bn("repaired",t+" / 3 repaired"),Gt("bar").firstElementChild.style.cssText="width:"+Zt.p.hp+"%;background:"+(Oe.done?"var(--mint)":"var(--orange)"),bn("mph",Math.round(Zt.p.v*2.237)),bn("lap","Loop "+String(Oe.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Oe.distance)+" / 900 m"),bn("status",Oe.done?"Armor restored":i?"You have the wheel":Oe.look>.55?"Road ahead":Oe.label+"   /   "+(Oe.moving?"Moving":Oe.fix[Oe.idx]===3?"Repaired":Oe.fix[Oe.idx]+" of 3 strikes")),bn("help",Oe.demo?"Click Start repair to fix the first panel.":i?Tf?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Oe.done?"All panels repaired. Take the wheel or reset.":Tf?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),bn("primary",Oe.demo||i&&Oe.done?"Start repair":i?"Deploy bot":Oe.done?"Drive":Oe.busy?"Repairing\u2026":"Repair "+vu[n]),Gt("primary").disabled=!!(Oe.busy&&!Oe.demo&&!i&&!Oe.done),Gt("eye").hidden=i||Oe.demo,Gt("look").hidden=!e||Oe.demo,Gt("exit").hidden=i||Oe.done||Oe.demo,Gt("reset").hidden=Oe.demo,Gt("stations").hidden=Oe.demo||i||Oe.done,bn("look",Fr?"Look down":"Look up"),bn("eye",e?"Exterior":"Bot view"),bn("exit","Drive"),k0.forEach((r,s)=>{r.textContent=vu[s]+"  "+(Oe.fix[s]===3?"\u2713":Oe.fix[s]+"/3"),r.className="panelButton "+(Oe.fix[s]===3?"fixed":s===Oe.idx?"active":""),r.disabled=Oe.fix[s]===3}),z0.forEach((r,s)=>{let[o,a,l]=Oe.marks?.[s]||[0,0,2];r.hidden=i||Oe.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Oe.fix[s]===3||Oe.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Oe.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Oe.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+vu[s]))})}function V0(i){let e=_u?(i-_u)*.001:.016;if(_u=i,!wf){bu||(Mf=e>.18?Mf+1:0,(Mf>=3||e>1.5)&&ps());let t=ky(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);Zt.update(r,t),n-=r,(Oe.wrapped||Oe.time<.07)&&(Fr=!1,ms.replay())}while(n>1e-5);try{ms.draw(Zt.sim,Zt.p,Math.min(e,.064),0)}catch(r){if(bu)throw r;ps(),ms.draw(Zt.sim,Zt.p,.016,0)}Vy(),Gt("load").hidden=!0}requestAnimationFrame(V0)}zy();requestAnimationFrame(V0);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
